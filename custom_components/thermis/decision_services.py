"""Observation evidence and persistent Google Sheets delivery. No actuator services."""

import asyncio
import copy
from collections import deque
from typing import Any

from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from .const import DOMAIN, VERSION
from .core.decision_log import DecisionLog, fingerprint, row_for
from .core.presence import presence_report


def ensure_worksheet(entry, name, columns):
    # Use the already-authorized Google Sheets integration, never new credentials.
    from google.oauth2.credentials import Credentials
    from gspread import Client, WorksheetNotFound
    from homeassistant.const import CONF_ACCESS_TOKEN, CONF_TOKEN

    sheet = Client(Credentials(entry.data[CONF_TOKEN][CONF_ACCESS_TOKEN])).open_by_key(entry.unique_id)
    try:
        worksheet = sheet.worksheet(name)
        headers = worksheet.row_values(1)
        if headers and not {"record_id", "tijdstip", "systeem", "regeladvies"}.issubset(headers):
            raise HomeAssistantError("worksheet_contains_other_data")
        if not headers:
            worksheet.append_row(columns, value_input_option="RAW")
            worksheet.freeze(rows=1)
    except WorksheetNotFound:
        worksheet = sheet.add_worksheet(title=name, rows=1000, cols=max(40, len(columns)))
        worksheet.append_row(columns, value_input_option="RAW")
        worksheet.freeze(rows=1)
    return f"https://docs.google.com/spreadsheets/d/{entry.unique_id}/edit#gid={worksheet.id}"


class DecisionServices:
    hass: Any
    entry: Any
    settings: Any
    save: Any
    boolean: Any
    _request_locked: Any

    def init_decision_services(self):
        self.decision_history: deque[dict[str, Any]] = deque(maxlen=100)
        self.decision_log = DecisionLog()
        self.presence_motion = {}
        self.presence_status = {}
        self.decision_task = None
        self.decision_checked = 0.0
        self.decision_lock = asyncio.Lock()

    def effective_presence(self, now):
        if self.settings["presence_strategy"] != "person_with_motion":
            value = self.boolean(self.settings["presence"])
            self.presence_status = {
                "occupied": value,
                "person_home": value if self.settings["presence"].startswith("person.") else None,
                "basis": "configured_source",
            }
            return value
        person = self.hass.states.get(self.settings["presence"])
        motions = {}
        for entity in self.settings["presence_motion_sources"]:
            state = self.hass.states.get(entity)
            motions[entity] = {"state": state.state if state else None, "changed": state.last_changed.timestamp() if state else None}
        self.presence_status, self.presence_motion = presence_report(
            dt_util.as_local(now), self.settings, person.state if person else None, motions, self.presence_motion
        )
        self.presence_status["motion_details"] = [
            {
                "entity": entity,
                "name": self.hass.states.get(entity).attributes.get("friendly_name", entity) if self.hass.states.get(entity) else entity,
                "state": row["state"] or "unavailable",
                "available": row["state"] in ("on", "off"),
                "recent": entity in self.presence_status["motion_sources"],
            }
            for entity, row in motions.items()
        ]
        self.presence_status["person_entity"] = self.settings["presence"]
        self.presence_status["person_state"] = person.state if person else "unavailable"
        self.presence_status["person_source"] = person.attributes.get("source") if person else None
        return self.presence_status["occupied"]

    def record_local_decisions(self, data, now):
        """Keep recent decision changes independently of spreadsheet delivery."""
        previous = {row.get("zone_id"): row for row in self.decision_history}
        for current in self.local_decision_rows(data):
            last = previous.get(current["zone_id"], {})
            if any(last.get(key) != value for key, value in current.items()):
                self.decision_history.append({**current, "at": now.isoformat()})

    def local_decision_rows(self, data):
        for zone in data["zones"]:
            if zone.get("excluded"):
                continue
            decision = zone["decision"]
            policy = zone.get("policy_decision", decision)
            yield {
                "zone_id": zone["id"],
                "name": zone.get("name", zone["id"]),
                "mode": data["mode"],
                "reason": decision.get("reason"),
                "policy_reason": policy.get("reason"),
                "blocked": decision.get("blocked"),
                "advice": policy.get("desired"),
                "actual": decision.get("actual"),
                "proposed": decision.get("desired"),
            }
        airco = data.get("airco") or {}
        if not airco.get("enabled"):
            return
        for unit in airco["units"]:
            decision = unit["decision"]
            if decision.get("blocked") in ("airco_paused", "airco_excluded"):
                continue
            policy = unit["policy"]
            shadow = airco["control"] == "shadow"
            blocked = decision.get("blocked") or ("shadow" if shadow else None)
            yield {
                "zone_id": "airco:" + unit["id"],
                "name": unit["name"],
                "mode": airco["control"],
                "reason": decision.get("reason"),
                "policy_reason": policy.get("reason"),
                "blocked": blocked,
                "advice": policy.get("target"),
                "advice_mode": policy.get("mode"),
                "actual": unit.get("actual_target"),
                "actual_mode": unit.get("actual_mode"),
                "proposed": decision.get("target") if not blocked else None,
                "proposed_mode": decision.get("mode") if not blocked else None,
            }

    async def record_decisions(self, data, now):
        if not self.settings["decision_log_enabled"]:
            return self.decision_log_status()
        target = {"entry": self.settings["decision_sheets_entry"], "tab": self.settings["decision_sheet_tab"]}
        added = False
        for zone in data["zones"]:
            if zone.get("excluded") or not zone.get("actuator"):
                continue
            digest = fingerprint(data, zone)
            key = zone["id"] + ":" + target["entry"] + ":" + target["tab"]
            trigger = self.decision_log.due(key, digest, now.timestamp(), self.settings["decision_log_interval"] * 60)
            if not trigger:
                continue
            policy = zone.get("policy_decision", zone["decision"])
            source = next((z for z in data["zones"] if z["id"] == policy.get("source_zone", zone["id"])), zone)
            value = zone["decision"].get("desired")
            check = (
                await self._request_locked(zone["id"], value, snapshot=data, dry_run=True)
                if value is not None
                else {"blocked": "no_proposal"}
            )
            row = row_for(DOMAIN, VERSION, data, zone, source, check, dt_util.as_local(now), trigger)
            state = self.hass.states.get(zone["actuator"])
            from .core.decision_log import safe_text

            row["apparaat"] = safe_text(state.attributes.get("friendly_name", zone["actuator"]) if state else zone["actuator"])
            row["apparaat_entity_id"] = zone["actuator"]
            owners = zone.get("owners", {}).get("owners", [])
            row["eigenaren"] = safe_text(
                ", ".join(self.hass.states.get(e).attributes.get("friendly_name", e) if self.hass.states.get(e) else e for e in owners)
                or "Geen directe regelaar gevonden"
            )
            row["eigenaarschap_gecontroleerd"] = zone.get("owners", {}).get("reviewed", False)
            row["persoon_bron"] = safe_text(data.get("presence_status", {}).get("person_source") or "")
            added = self.decision_log.add(row, copy.deepcopy(target), key, digest, now.timestamp()) or added
        if added:
            await self.save()
        self.schedule_decision_delivery(now)
        return self.decision_log_status()

    def decision_targets(self):
        targets = []
        for enabled, entry, tab in [
            ("decision_log_enabled", "decision_sheets_entry", "decision_sheet_tab"),
            ("airco_log_enabled", "airco_sheets_entry", "airco_sheet_tab"),
        ]:
            if self.settings.get(enabled):
                targets.append({"entry": self.settings[entry], "tab": self.settings[tab]})
        return targets

    def schedule_decision_delivery(self, now):
        if (
            any(r["status"] != "sent" and r["target"] in self.decision_targets() for r in self.decision_log.data["rows"])
            and now.timestamp() - self.decision_checked >= 60
            and (self.decision_task is None or self.decision_task.done())
        ):
            self.decision_task = self.entry.async_create_background_task(self.hass, self.deliver_decisions(), DOMAIN + " decision export")

    def decision_log_status(self):
        return {
            **self.decision_log.status(),
            "enabled": self.settings["decision_log_enabled"],
            "worksheet": self.settings["decision_sheet_tab"],
        }

    async def deliver_decisions(self):
        async with self.decision_lock:
            self.decision_checked = dt_util.utcnow().timestamp()
            for target in self.decision_targets():
                await self.deliver_decision_target(target)

    async def deliver_decision_target(self, target):
        rows = [r for r in self.decision_log.data["rows"] if r["target"] == target and r["status"] != "sent"]
        if not rows:
            return
        try:
            entry = self.hass.config_entries.async_get_entry(target["entry"])
            if entry is None or entry.domain != "google_sheets" or not self.hass.services.has_service("google_sheets", "append_sheet"):
                raise HomeAssistantError("google_sheets_not_loaded")
            await entry.runtime_data.async_ensure_token_valid()
            url = await self.hass.async_add_executor_job(ensure_worksheet, entry, target["tab"], list(rows[0]["row"]))
            self.decision_log.data.setdefault("urls", {})[target["entry"] + ":" + target["tab"]] = url
            if target == {"entry": self.settings["decision_sheets_entry"], "tab": self.settings["decision_sheet_tab"]}:
                self.decision_log.data.update(spreadsheet_url=url, worksheet=target["tab"])
            response = await self.hass.services.async_call(
                "google_sheets",
                "get_sheet",
                {"config_entry": target["entry"], "worksheet": target["tab"], "rows": 200},
                blocking=True,
                return_response=True,
            )
            seen = {str(v) for row in response.get("range", []) for v in row}
            for record in rows:
                if record["row"]["record_id"] in seen:
                    record["status"] = "sent"
                    self.decision_log.data.update(last_success=dt_util.utcnow().isoformat(), last_error=None)
                elif record["status"] == "inflight":
                    record["status"] = "uncertain"
            batch = [r for r in rows if r["status"] == "pending"][:20]
            # Never redirect an old queue or dispatch after logging was disabled.
            if not batch or target not in self.decision_targets():
                await self.save()
                return
            for record in batch:
                record["status"] = "inflight"
            await self.save()
            await self.hass.services.async_call(
                "google_sheets",
                "append_sheet",
                {
                    "config_entry": target["entry"],
                    "worksheet": target["tab"],
                    "add_created_column": False,
                    "data": [r["row"] for r in batch],
                },
                blocking=True,
            )
            for record in batch:
                record["status"] = "uncertain"
            await self.save()
            response = await self.hass.services.async_call(
                "google_sheets",
                "get_sheet",
                {"config_entry": target["entry"], "worksheet": target["tab"], "rows": 200},
                blocking=True,
                return_response=True,
            )
            seen = {str(v) for row in response.get("range", []) for v in row}
            for record in batch:
                if record["row"]["record_id"] in seen:
                    record["status"] = "sent"
            self.decision_log.data.update(
                last_success=dt_util.utcnow().isoformat()
                if any(r["status"] == "sent" for r in batch)
                else self.decision_log.data.get("last_success"),
                last_error=None if all(r["status"] == "sent" for r in batch) else "export_readback_unconfirmed",
            )
        except Exception as error:
            # Inflight/uncertain rows are reconciled on the next pass, never blindly retried.
            self.decision_log.data["last_error"] = type(error).__name__
        await self.save()

    async def resolve_decision_delivery(self, record_id, choice):
        if choice not in ("already_exported", "retry_after_verification"):
            raise HomeAssistantError("invalid_delivery_resolution")
        async with self.decision_lock:
            record = next((r for r in self.decision_log.data["rows"] if r["row"]["record_id"] == record_id), None)
            if not record or record["status"] not in ("inflight", "uncertain"):
                raise HomeAssistantError("delivery_not_uncertain")
            record["status"] = "sent" if choice == "already_exported" else "pending"
            self.decision_checked = 0
            await self.save()
        return {"resolved": True, "physical_commands": 0}

    async def stop_decision_delivery(self):
        if self.decision_task and not self.decision_task.done():
            self.decision_task.cancel()
            try:
                await self.decision_task
            except asyncio.CancelledError:
                pass
