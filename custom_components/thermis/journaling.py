"""Derived journal, explicit legacy import and single-writer external delivery."""

import asyncio
import json
from datetime import timedelta
from typing import Any

from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from .core.journal import DayJournal
from .core.models import finite


class Journaling:
    settings: Any
    hass: Any
    entry: Any
    data: Any
    read: Any
    state: Any
    boolean: Any
    note: Any
    save: Any
    manual_holds: Any

    def init_journal(self):
        self.journal = DayJournal()
        self.journal_task = None
        self.journal_lock = asyncio.Lock()
        self.journal_checked = 0.0
        self.journal_queue = {}
        self.journal_weather = None
        self.journal_weather_at = 0.0

    def journal_parameters(self):
        return {
            key: self.settings["previous_model_" + key]
            for key in (
                "enabled",
                "reference_floor",
                "reference_intercept",
                "reference_slope",
                "hot_water",
                "loss",
                "storage",
                "solar",
                "intercept",
            )
        } | {"degree_day_base": self.settings["degree_day_base"]}

    def writer_conflicts(self):
        return [
            entity
            for entity in self.settings["journal_external_writers"]
            if (state := self.hass.states.get(entity)) is None or state.state != "off"
        ]

    async def get_journal_weather(self, now):
        entity = self.settings["weather"]
        if not entity or now.timestamp() - self.journal_weather_at < 3600:
            return
        self.journal_weather_at = now.timestamp()
        self.journal_weather = None
        try:
            response = await self.hass.services.async_call(
                "weather", "get_forecasts", {"entity_id": entity, "type": "daily"}, blocking=True, return_response=True
            )
            tomorrow = (dt_util.as_local(now).date() + timedelta(days=1)).isoformat()
            for row in response.get(entity, {}).get("forecast", []):
                at = dt_util.parse_datetime(str(row.get("datetime", "")))
                if at is None:
                    continue
                at = at if at.tzinfo else at.replace(tzinfo=dt_util.get_default_time_zone())
                if dt_util.as_local(at).date().isoformat() != tomorrow:
                    continue
                high, low = finite(row.get("temperature"), -60, 60), finite(row.get("templow"), -60, 60)
                mean = (high + low) / 2 if high is not None and low is not None else None
                p = self.journal_parameters()
                reference = (
                    max(p["reference_floor"], p["reference_intercept"] + p["reference_slope"] * max(0, p["degree_day_base"] - mean))
                    if mean is not None and p["enabled"]
                    else None
                )
                self.journal_weather = {
                    "day": tomorrow,
                    "mean": mean,
                    "reference_m3": reference,
                    "kind": "weather_forecast_high_low_midpoint",
                    "cost_eur": None,
                    "causal_savings": False,
                }
                break
        except (HomeAssistantError, TypeError, KeyError, ValueError):
            pass

    async def journal_maintenance(self):
        await self.sync_journal()
        if self.writer_conflicts():
            return
        local = dt_util.as_local(dt_util.utcnow())
        if (
            local.hour * 60 + local.minute >= 40
            and self.settings["degree_day_statistic"]
            and self.settings["weighted_degree_day_statistic"]
            and self.journal.data.get("degree_day_checked") != local.date().isoformat()
        ):
            from .journal_recorder import fill_degree_days

            try:
                await fill_degree_days(self, (local.date() - timedelta(days=7)).isoformat())
            except (HomeAssistantError, ValueError, TypeError):
                self.note("degree_day_update_failed")
                self.journal.data["degree_day_checked"] = local.date().isoformat()
        if (
            self.settings["journal_alerts"]
            and local.hour * 60 + local.minute >= 20
            and self.journal.data.get("validation_day") != local.date().isoformat()
        ):
            self.journal.data["validation_day"] = local.date().isoformat()
            report = self.journal.public(local.timestamp(), str(dt_util.get_default_time_zone()), self.journal_parameters())
            report["external_writers"] = self.writer_conflicts()
            issues = self.journal_validation(local, report)["issues"]
            if issues and self.hass.services.has_service("persistent_notification", "create"):
                await self.hass.services.async_call(
                    "persistent_notification",
                    "create",
                    {
                        "notification_id": "thermis_journal_validation",
                        "title": "THERMIS · gasdagboek",
                        "message": "Aandachtspunten: " + ", ".join(issues) + ". Zie Besparing en Diagnose. Geen verwarmingsopdrachten.",
                    },
                    blocking=True,
                )
        await self.save()

    def update_journal(self, now, zones, outside, price, shower):
        primary = next((z for z in zones if z["id"] == self.settings["journal_zone"]), None)
        if self.settings["journal_enabled"] and primary:
            actuator = self.hass.states.get(primary.get("actuator", ""))
            meter = self.read(self.settings["gas_meter"], now, "gas_meter", 420)
            sample = {
                "at": now.timestamp(),
                "source": self.settings["gas_meter"],
                "meter": meter,
                "heat": actuator.attributes.get("hvac_action") if actuator else None,
                "hot": self.read(self.settings["warm_water"], now, "temperature"),
                "return": self.read(self.settings["return_temperature"], now, "temperature"),
                "shower": shower,
                "shower_changed": False,
                "outside": outside,
                "inside": primary.get("temperature"),
                "humidity": primary.get("humidity"),
                "target": primary["decision"].get("desired"),
                "solar": self.read(self.settings["solar_source"], now, "context"),
                "wind": self.read(self.settings["wind_source"], now, "context"),
                "price": price,
            }
            self.journal.observe(sample, str(dt_util.get_default_time_zone()), self.journal_parameters())
        report = self.journal.public(now.timestamp(), str(dt_util.get_default_time_zone()), self.journal_parameters())
        report.update(
            enabled=self.settings["journal_enabled"],
            export_enabled=self.settings["export_enabled"],
            external_writers=self.writer_conflicts(),
            dataset=self.settings["journal_entity"],
            export_target_configured=bool(self.settings["sheets_entry"]),
        )
        report["validation"] = self.journal_validation(now, report)
        report["tomorrow"] = self.journal_weather
        if (
            self.settings["journal_enabled"]
            and not report["external_writers"]
            and self.settings["journal_entity"]
            and now.timestamp() - self.journal_checked >= 60
            and (self.journal_task is None or self.journal_task.done())
        ):
            self.journal_task = self.entry.async_create_background_task(self.hass, self.journal_maintenance(), "thermis journal delivery")
        return report

    def journal_validation(self, now, report):
        issues = []
        today = report.get("today")
        if today and today["classificatie_verschil_m3"] > 0.01:
            issues.append("classification_difference")
        if report["external_writers"]:
            issues.append("external_journal_writer")
        if any(row.get("status") in ("uncertain", "inflight") for row in report["delivery"].values()):
            issues.append("export_outcome_uncertain")
        if today and now.timestamp() - self.journal.data["days"][today["datum"]]["start"] > 7200:
            elapsed = now.timestamp() - self.journal.data["days"][today["datum"]]["start"]
            if self.journal.data["days"][today["datum"]]["meter_seconds"] < elapsed * 0.95:
                issues.append("journal_meter_coverage_low")
            if today.get("kosten_variabel_eur") is None:
                issues.append("journal_tariff_missing")
        if report.get("last_error"):
            issues.append("export_error")
        return {"at": now.isoformat(), "issues": issues, "status": "attention" if issues else "ok", "method": "native_no_physical_actions"}

    async def import_journal(self, document, commit):
        async with self.journal_lock:
            candidate = DayJournal(self.journal.data)
            result = candidate.seed(document, str(dt_util.get_default_time_zone()))
            if commit:
                self.journal = candidate
                await self.save()
                self.note("legacy_journal_imported", records=result["imported"])
            return {**result, "committed": commit, "physical_commands": 0}

    async def sync_journal(self):
        async with self.journal_lock:
            self.journal_checked = dt_util.utcnow().timestamp()
            if self.writer_conflicts():
                return
            entity = self.settings["journal_entity"]
            try:
                response = await self.hass.services.async_call(
                    "todo", "get_items", {"entity_id": entity, "status": ["needs_action", "completed"]}, blocking=True, return_response=True
                )
                items = response[entity]["items"]
                byid: dict[str, list[tuple[dict, dict]]] = {}
                for item in items:
                    try:
                        record = json.loads(item.get("description", ""))
                    except (TypeError, ValueError):
                        continue
                    rid = record.get("record_id") if isinstance(record, dict) else None
                    if rid:
                        byid.setdefault(rid, []).append((item, record))
                # Preserve published final records and completed exports without re-sending.
                for rid, matches in byid.items():
                    if len(matches) > 1:
                        self.journal.data["delivery"][rid] = {"status": "uncertain", "attempts": 0, "reason": "duplicate_record_id"}
                        continue
                    item, record = matches[0]
                    if record.get("status") == "Definitief":
                        self.journal.data["records"][rid] = record
                    delivery = self.journal.data["delivery"].setdefault(
                        rid, {"status": "pending", "attempts": int(finite(record.get("export_pogingen"), 0, 10000) or 0)}
                    )
                    if item.get("status") == "completed":
                        delivery["status"] = "exported"
                    elif delivery["status"] == "exported":
                        await self.hass.services.async_call(
                            "todo", "update_item", {"entity_id": entity, "item": item["uid"], "status": "completed"}, blocking=True
                        )
                for record in list(self.journal.data["records"].values()):
                    rid = record["record_id"]
                    matches = byid.get(rid, [])
                    if len(matches) > 1:
                        continue
                    if matches and matches[0][1].get("status") == "Definitief":
                        continue
                    if matches:
                        item, old_record = matches[0]
                        if old_record == record:
                            continue
                        if item.get("status") == "completed":
                            continue
                        await self.hass.services.async_call(
                            "todo",
                            "update_item",
                            {
                                "entity_id": entity,
                                "item": item["uid"],
                                "rename": rid + " | " + record.get("status", "Voorlopig"),
                                "description": json.dumps(record, allow_nan=False),
                            },
                            blocking=True,
                        )
                    else:
                        await self.hass.services.async_call(
                            "todo",
                            "add_item",
                            {
                                "entity_id": entity,
                                "item": rid + " | " + record.get("status", "Voorlopig"),
                                "description": json.dumps(record, allow_nan=False),
                            },
                            blocking=True,
                        )
                self.journal_queue = byid
                await self.save()
                if self.settings["export_enabled"] and self.settings["sheets_entry"]:
                    await self.export_queue(byid, entity)
            except (HomeAssistantError, KeyError, TypeError, ValueError) as err:
                self.journal.data["last_error"] = str(err)[:255]
                self.note("journal_sync_failed")
                await self.save()

    async def export_queue(self, byid, entity):
        now = dt_util.utcnow().timestamp()
        if now - self.journal.data.get("export_checked", 0) < 3600:
            return
        self.journal.data["export_checked"] = now
        count = 0
        for rid, matches in sorted(byid.items()):
            if self.writer_conflicts():
                break
            if count >= 10 or len(matches) != 1:
                continue
            item, record = matches[0]
            delivery = self.journal.data["delivery"].setdefault(rid, {"status": "pending", "attempts": 0})
            if (
                item.get("status") == "completed"
                or delivery["status"] in ("exported", "uncertain", "inflight")
                or delivery.get("attempts", 0) >= 48
            ):
                continue
            if not self.hass.services.has_service("google_sheets", "append_sheet"):
                self.journal.data["last_error"] = "google_sheets_service_unavailable"
                continue
            count += 1
            delivery.update(status="inflight", attempts=delivery.get("attempts", 0) + 1, started=now)
            await self.save()  # A crash after dispatch cannot silently re-send an append.
            payload = {
                k: ("" if v is None else json.dumps(v) if isinstance(v, (list, dict)) else v)
                for k, v in record.items()
                if k not in ("friendly_name", "export_pogingen", "afgesloten_op")
            }
            try:
                await self.hass.services.async_call(
                    "google_sheets",
                    "append_sheet",
                    {
                        "config_entry": self.settings["sheets_entry"],
                        "worksheet": self.settings["sheets_month_tab"]
                        if record.get("recordtype") == "maand"
                        else self.settings["sheets_day_tab"],
                        "data": payload,
                    },
                    blocking=True,
                )
            except (HomeAssistantError, asyncio.TimeoutError):
                delivery.update(status="uncertain", reason="append_result_unknown_verify_sheet_before_retry")
                self.journal.data["last_error"] = "export_outcome_uncertain"
                await self.save()
                continue
            delivery.update(status="exported", completed=dt_util.utcnow().isoformat())
            self.journal.data.update(last_success=dt_util.utcnow().isoformat(), last_error=None)
            await self.save()  # Mark sent before updating the separate queue service.
            await self.hass.services.async_call(
                "todo", "update_item", {"entity_id": entity, "item": item["uid"], "status": "completed"}, blocking=True
            )

    async def resolve_delivery(self, rid, choice):
        if choice not in ("already_exported", "retry_after_verification"):
            raise HomeAssistantError("invalid_delivery_resolution")
        async with self.journal_lock:
            row = self.journal.data["delivery"].get(rid)
            if not row or row.get("status") not in ("uncertain", "inflight"):
                raise HomeAssistantError("delivery_not_uncertain")
            row.update(status="exported" if choice == "already_exported" else "pending", resolved_at=dt_util.utcnow().isoformat())
            self.journal.data["export_checked"] = 0
            await self.save()
        return {"resolved": True, "physical_commands": 0}
