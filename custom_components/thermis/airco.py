"""Independent air conditioner control; no thermostat authority is inherited."""

import asyncio
import hashlib
import json
import secrets
from typing import Any

from homeassistant.core import Context
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from .conflicts import ownership_report
from .core.airco import forecast, plan
from .core.decision_log import safe_text
from .core.exclusions import control_allowed
from .core.models import finite

LABELS = {
    "airco_comfort": "Eigen aircobeleid",
    "airco_too_warm": "Koelen wegens te hoge temperatuur",
    "airco_too_humid": "Ontvochtigen wegens hoge luchtvochtigheid",
    "airco_target_reached": "Doel bereikt",
    "airco_outside_schedule": "Buiten aircotijdvak",
    "airco_temporary_plan": "Tijdelijk aircoplan",
    "airco_away": "Afwezig of vakantie",
    "airco_presence_unknown": "Aanwezigheid onbekend",
    "airco_missing_measurement": "Onvoldoende geldige meetbronnen",
    "airco_too_cold_to_dry": "Te koud om te ontvochtigen",
    "airco_excluded": "Zone of verdieping uitgesloten",
    "airco_window": "Raam open of onbekend",
    "airco_heating_conflict": "Verwarming actief of status onbekend in dezelfde zone",
    "airco_owner": "Andere regelaar of eigenaarschap nog niet beoordeeld",
    "airco_device": "Apparaat of modus niet beschikbaar",
    "airco_manual_hold": "Handmatige wijziging: airco tijdelijk vrijgelaten",
    "airco_minimum_interval": "Minimale schakeltijd",
    "airco_paused": "Aircoregeling uitgeschakeld",
    "airco_forecast_conditional": "Schatting bij gelijkblijvende omstandigheden",
    "airco_learning": "Nog onvoldoende gemeten koel- of ontvochtigingscycli",
    "shadow": "Shadow: geen fysieke opdracht",
    "approval_required": "Wacht op toestemming",
    "airco_no_change": "Gelijk aan huidige stand",
}


class Airco:
    hass: Any
    electricity_tariffs: Any
    entry: Any
    settings: Any
    save: Any
    note: Any
    effective_presence: Any
    vacation: Any
    boolean: Any
    zone_sample: Any
    decision_log: Any
    schedule_decision_delivery: Any
    async_request_refresh: Any
    data: Any

    def init_airco(self):
        self.airco_control = "shadow"
        self.airco_epoch = 0
        self.airco_lock = asyncio.Lock()
        self.airco_proposals = {}
        self.airco_recent = {}
        self.airco_saved: dict[str, Any] = {
            "history": [],
            "overrides": {},
            "holds": {},
            "last": {},
            "observed": {},
            "audit": [],
            "previous_energy": {},
            "energy_intervals": [],
        }

    def disarm_airco(self):
        self.airco_control = "shadow"
        self.airco_epoch += 1
        self.airco_proposals.clear()

    async def set_airco_control(self, control):
        if control not in ("shadow", "with_notifications", "without_notifications"):
            raise HomeAssistantError("invalid_control")
        async with self.airco_lock:
            self.disarm_airco()
            self.airco_control = control
        await self.async_request_refresh()

    def airco_number(self, entity, now, kind):
        state = self.hass.states.get(entity)
        if state is None or state.state in ("unknown", "unavailable"):
            return None
        age = (now - (getattr(state, "last_reported", None) or state.last_updated)).total_seconds()
        if not 0 <= age <= self.settings["stale_seconds"]:
            return None
        value = finite(state.state, 0, 1e9)
        unit = state.attributes.get("unit_of_measurement")
        factor = {"kWh": 1, "Wh": 0.001}.get(unit) if kind == "energy" else {"W": 1, "kW": 1000}.get(unit)
        return value * factor if value is not None and factor is not None else None

    def airco_energy(self, unit, now, price):
        energy = self.airco_number(unit.get("energy", ""), now, "energy")
        previous = self.airco_saved["previous_energy"].get(unit["id"])
        if energy is not None:
            current = {
                "at": now.timestamp(),
                "value": energy,
                "day": dt_util.as_local(now).date().isoformat(),
                "source": unit.get("energy"),
            }
            if previous and previous.get("source") == current["source"] and 0 < current["at"] - previous["at"] <= 180:
                # Reset across midnight is never attributed to either day without endpoint data.
                if current["day"] == previous["day"] and energy >= previous["value"]:
                    delta = energy - previous["value"]
                    if self.settings.get("electricity_price_source") == "zonneplan":
                        price = next(
                            (
                                slot.unit_price
                                for slot in self.electricity_tariffs
                                if slot.start.timestamp() <= previous["at"] and now <= slot.end
                            ),
                            None,
                        )
                    self.airco_saved["energy_intervals"].append(
                        {"unit": unit["id"], "day": current["day"], "kwh": delta, "cost": delta * price if price is not None else None}
                    )
            self.airco_saved["previous_energy"][unit["id"]] = current
        today = dt_util.as_local(now).date().isoformat()
        rows = [r for r in self.airco_saved["energy_intervals"] if r["unit"] == unit["id"] and r["day"] == today]
        return {
            "meter_kwh": energy,
            "observed_today_kwh": sum(r["kwh"] for r in rows) if rows else None,
            "observed_cost_eur": sum(r["cost"] for r in rows) if rows and all(r["cost"] is not None for r in rows) else None,
            "power_w": self.airco_number(unit.get("power", ""), now, "power"),
            "scope": "observed_intervals_only",
        }

    async def airco_snapshot(self, data, now):
        self.airco_proposals = {k: p for k, p in self.airco_proposals.items() if p["expires"] > now.timestamp()}
        result = {
            "enabled": self.settings["airco_enabled"],
            "control": self.airco_control,
            "armed": self.airco_control != "shadow",
            "units": [],
            "proposals": list(self.airco_proposals.values()),
            "history": [],
            "audit": self.airco_saved["audit"][-50:],
            "labels": LABELS,
        }
        for unit in self.settings["airco_units"]:
            zone = next((z for z in data["zones"] if z["id"] == unit["zone"]), None)
            if zone is None:
                continue
            source_zone = next(z for z in self.settings["zones"] if z["id"] == unit["zone"])
            zone = dict(zone)
            zone["samples"] = {role: self.zone_sample(source_zone, now, role) for role in ("temperature", "humidity")}
            for role in ("temperature", "humidity"):
                zone[role] = zone["samples"][role]["value"]
            state = self.hass.states.get(unit["actuator"])
            actual = state.state if state else None
            current_target = finite(state.attributes.get("temperature")) if state else None
            context = hashlib.sha256(json.dumps({"unit": unit, "zone": source_zone}, sort_keys=True).encode()).hexdigest()
            for audit in self.airco_saved["audit"]:
                if audit["unit"] == unit["id"] and audit["status"] in ("pending", "service_accepted_not_verified"):
                    if audit["mode"] == actual and (actual != "cool" or audit["target"] == current_target):
                        audit["status"] = "state_verified"
                    elif now.timestamp() - audit["at"] > 120:
                        audit["status"] = "state_unconfirmed"
            # Detect external changes, retain the hold over restart; do not renew it every poll.
            observed = self.airco_saved["observed"].get(unit["id"])
            if observed and (observed["mode"], observed["target"]) != (actual, current_target):
                own = any(
                    a["unit"] == unit["id"]
                    and now.timestamp() - a["at"] < 120
                    and a["mode"] == actual
                    and (actual != "cool" or a["target"] == current_target)
                    for a in self.airco_saved["audit"]
                )
                if not own:
                    self.airco_saved["holds"][unit["id"]] = now.timestamp() + 3600
            self.airco_saved["observed"][unit["id"]] = {"mode": actual, "target": current_target}
            override = self.airco_saved["overrides"].get(unit["id"])
            if override and override["until"] <= now.timestamp():
                self.airco_saved["overrides"].pop(unit["id"])
                override = None
            decision = plan(
                unit, self.settings, dt_util.as_local(now), zone, actual, self.effective_presence(now), self.vacation(now), override
            )
            policy = dict(decision)
            owners = await ownership_report(self.hass, unit["actuator"], unit)
            blocked = decision["blocked"]
            if not self.settings["airco_enabled"] or not unit.get("enabled", True):
                blocked = "airco_paused"
            elif not control_allowed(self.settings, zone):
                blocked = "airco_excluded"
            elif self.airco_saved["holds"].get(unit["id"], 0) > now.timestamp():
                blocked = "airco_manual_hold"
            elif owners["blocked"]:
                blocked = "airco_owner"
            elif (
                state is None
                or actual in ("unknown", "unavailable")
                or decision["mode"] not in state.attributes.get("hvac_modes", [])
                or not 0
                <= (now - (getattr(state, "last_reported", None) or state.last_updated)).total_seconds()
                <= self.settings["stale_seconds"]
            ):
                blocked = "airco_device"
            if decision["mode"] != "off":
                window = unit.get("window") or zone.get("window")
                if window and self.boolean(window) is not False:
                    blocked = "airco_window"
                heater = self.hass.states.get(zone.get("actuator", ""))
                if zone.get("actuator") and (
                    heater is None
                    or heater.state in ("unknown", "unavailable")
                    or heater.attributes.get("hvac_action") == "heating"
                    or heater.state == "heat"
                    and heater.attributes.get("hvac_action") not in ("idle", "off")
                ):
                    blocked = "airco_heating_conflict"
            last = self.airco_saved["last"].get(unit["id"], now.timestamp())
            self.airco_saved["last"].setdefault(unit["id"], last)
            if now.timestamp() - last < self.settings["airco_min_switch_minutes"] * 60:
                blocked = blocked or "airco_minimum_interval"
            if decision["target"] is not None and state:
                lo, hi = state.attributes.get("min_temp", 16), state.attributes.get("max_temp", 30)
                step = finite(state.attributes.get("target_temp_step", 0.5), 0.01, 5) or 0.5
                aligned = abs((decision["target"] - lo) / step - round((decision["target"] - lo) / step)) < 0.001
                if not lo <= decision["target"] <= hi or not aligned:
                    blocked = "airco_device"
            changed = actual != decision["mode"] or decision["mode"] == "cool" and current_target != decision["target"]
            decision.update(blocked=blocked, needs_change=changed)
            energy = self.airco_energy(unit, now, data.get("electricity_price"))
            history = self.airco_saved["history"]
            row = {
                "unit": unit["id"],
                "at": now.timestamp(),
                "actual_mode": actual,
                "temperature": zone.get("temperature"),
                "humidity": zone.get("humidity"),
                "context": context,
                **energy,
            }
            recent = next((r for r in reversed(history) if r["unit"] == unit["id"]), None)
            if recent is None or now.timestamp() - recent["at"] >= 45:
                history.append(row)
            prediction = forecast(
                history,
                unit["id"],
                decision["mode"],
                zone.get("temperature") if decision["mode"] == "cool" else zone.get("humidity"),
                decision["target"] if decision["mode"] == "cool" else decision["humidity_target"],
                context,
            )
            result["units"].append(
                {
                    **unit,
                    "floor": zone.get("floor"),
                    "actual_mode": actual,
                    "actual_target": current_target,
                    "temperature": zone.get("temperature"),
                    "humidity": zone.get("humidity"),
                    "samples": zone.get("samples"),
                    "decision": decision,
                    "policy": policy,
                    "energy": energy,
                    "forecast": prediction,
                    "owners": owners,
                    "manual_hold_until": self.airco_saved["holds"].get(unit["id"]),
                    "override": override,
                }
            )
        self.airco_saved["history"] = [r for r in self.airco_saved["history"] if now.timestamp() - r["at"] <= 7 * 86400][-20000:]
        self.airco_saved["energy_intervals"] = self.airco_saved["energy_intervals"][-20000:]
        result["history"] = self.airco_saved["history"][-500:]
        target = {"entry": self.settings["airco_sheets_entry"], "tab": self.settings["airco_sheet_tab"]}
        rows = [r for r in self.decision_log.data["rows"] if r["target"] == target]
        result["log"] = {
            "enabled": self.settings["airco_log_enabled"],
            "worksheet": target["tab"],
            "sent": sum(r["status"] == "sent" for r in rows),
            "pending": sum(r["status"] != "sent" for r in rows),
            "url": self.decision_log.data.get("urls", {}).get(target["entry"] + ":" + target["tab"]),
        }
        return result

    async def process_airco(self, data, now):
        airco = data["airco"]
        for unit in airco["units"]:
            decision = unit["decision"]
            if not decision["needs_change"] or decision["blocked"] in ("airco_paused", "airco_excluded"):
                continue
            if self.airco_control == "without_notifications":
                if not decision["blocked"]:
                    await self.airco_request(unit["id"], decision, data)
            elif self.airco_control == "with_notifications" or self.settings["airco_shadow_notifications"]:
                if self.airco_control != "shadow" and decision["blocked"]:
                    continue
                last = self.airco_recent.get(unit["id"], 0)
                if now.timestamp() - last >= 1800:
                    await self.airco_propose(unit, simulation=self.airco_control == "shadow")
        airco["proposals"] = list(self.airco_proposals.values())

    async def airco_propose(self, unit, *, simulation):
        if unit["decision"].get("blocked") in ("airco_paused", "airco_excluded"):
            raise HomeAssistantError(unit["decision"]["blocked"])
        token = secrets.token_hex(16)
        # A proposal records exact mode+target and never survives reconfiguration/restart.
        proposal = {
            "id": token,
            "unit": unit["id"],
            "name": unit["name"],
            "decision": dict(unit["decision"]),
            "expires": dt_util.utcnow().timestamp() + self.settings["proposal_seconds"],
            "epoch": self.airco_epoch,
            "simulation": simulation,
            "delivery": "panel_only",
        }
        self.airco_proposals = {k: p for k, p in self.airco_proposals.items() if p["unit"] != unit["id"]}
        self.airco_proposals[token] = proposal
        self.airco_recent[unit["id"]] = dt_util.utcnow().timestamp()
        service = self.settings["airco_notification_service"]
        if service:
            domain, _, name = service.partition(".")
            prefix = f"thermis:{self.entry.entry_id}:airco:{token}:"
            try:
                await self.hass.services.async_call(
                    domain,
                    name,
                    {
                        "title": "THERMIS · Airco · " + ("Shadow" if simulation else "Voorstel"),
                        "message": f"{unit['name']}: {proposal['decision']['mode']} · {LABELS.get(proposal['decision']['reason'], proposal['decision']['reason'])}",
                        "data": {
                            "tag": "thermis_airco_" + unit["id"],
                            "actions": [
                                {"action": prefix + "accept", "title": "Simuleren" if simulation else "Uitvoeren"},
                                {"action": prefix + "skip", "title": "Overslaan"},
                            ],
                        },
                    },
                    blocking=True,
                )
                proposal["delivery"] = "phone_service_accepted_not_receipt"
            except HomeAssistantError:
                proposal["delivery"] = "failed"
        return proposal

    async def airco_respond(self, token, choice):
        async with self.airco_lock:
            proposal = self.airco_proposals.pop(token, None)
            if (
                choice not in ("accept", "skip")
                or proposal is None
                or proposal["expires"] <= dt_util.utcnow().timestamp()
                or proposal["epoch"] != self.airco_epoch
            ):
                raise HomeAssistantError("proposal_expired")
            if choice == "skip" or proposal["simulation"]:
                self.note("airco_simulated" if choice == "accept" else "airco_skipped", zone=proposal["unit"])
                return {"sent": False, "blocked": "simulation" if choice == "accept" else "skipped"}
            if self.airco_control != "with_notifications":
                raise HomeAssistantError("not_armed")
            await self.async_request_refresh()
            return await self.airco_request(proposal["unit"], proposal["decision"], self.data, approved=True)

    async def airco_request(self, uid, expected, data, *, approved=False):
        # Called after a fresh coordinator calculation; serialized independently from CV.
        unit = next((u for u in data["airco"]["units"] if u["id"] == uid), None)
        if self.airco_control == "shadow":
            return {"sent": False, "blocked": "shadow"}
        if self.airco_control == "with_notifications" and not approved:
            return {"sent": False, "blocked": "approval_required"}
        if unit is None or any(unit["decision"][k] != expected[k] for k in ("mode", "target")):
            return {"sent": False, "blocked": "proposal_changed"}
        if unit["decision"]["blocked"] or not unit["decision"]["needs_change"]:
            return {"sent": False, "blocked": unit["decision"]["blocked"] or "airco_no_change"}
        epoch = self.airco_epoch
        decision = unit["decision"]
        # Re-read physical inputs after all awaits; no caller-provided entity/service accepted.
        now = dt_util.utcnow()
        original = next(u for u in self.settings["airco_units"] if u["id"] == uid)
        zone = next(z for z in self.settings["zones"] if z["id"] == original["zone"])
        if not self.settings["airco_enabled"] or not control_allowed(self.settings, zone) or not original.get("enabled", True):
            return {"sent": False, "blocked": "airco_excluded"}
        checked = await ownership_report(self.hass, original["actuator"], original)
        if checked["blocked"]:
            return {"sent": False, "blocked": "airco_owner"}
        live = await self.airco_snapshot(data, now)
        current = next(u for u in live["units"] if u["id"] == uid)
        if (
            epoch != self.airco_epoch
            or self.airco_control == "shadow"
            or current["decision"]["blocked"]
            or any(current["decision"][k] != decision[k] for k in ("mode", "target"))
        ):
            return {"sent": False, "blocked": current["decision"]["blocked"] or "authority_changed"}
        payload = {"entity_id": original["actuator"], "hvac_mode": decision["mode"]}
        service = "set_temperature" if decision["mode"] == "cool" else "set_hvac_mode"
        if decision["mode"] == "cool":
            payload["temperature"] = decision["target"]
        audit = {"unit": uid, "at": now.timestamp(), "mode": decision["mode"], "target": decision["target"], "status": "pending"}
        self.airco_saved["audit"].append(audit)
        self.airco_saved["last"][uid] = now.timestamp()
        await self.save()
        if epoch != self.airco_epoch or self.airco_control == "shadow":
            audit["status"] = "cancelled"
            return {"sent": False, "blocked": "authority_changed"}
        try:
            await self.hass.services.async_call("climate", service, payload, blocking=True, context=Context())
            audit["status"] = "service_accepted_not_verified"
        except HomeAssistantError:
            audit["status"] = "failed"
            self.disarm_airco()
        await self.save()
        return {"sent": audit["status"] != "failed", "blocked": None if audit["status"] != "failed" else "service_failed"}

    async def airco_override(self, uid, mode, target, clear=False):
        if uid not in {u["id"] for u in self.settings["airco_units"]}:
            raise HomeAssistantError("unknown_unit")
        if clear:
            self.airco_saved["overrides"].pop(uid, None)
        else:
            if mode not in ("auto", "cool", "dry", "off") or finite(target, 16, 30) is None:
                raise HomeAssistantError("invalid_airco_plan")
            self.airco_saved["overrides"][uid] = {"mode": mode, "target": target, "until": dt_util.utcnow().timestamp() + 3600}
        self.airco_proposals.clear()
        await self.save()
        await self.async_request_refresh()

    async def log_airco(self, data, now):
        if not self.settings["airco_enabled"] or not self.settings["airco_log_enabled"]:
            return
        target = {"entry": self.settings["airco_sheets_entry"], "tab": self.settings["airco_sheet_tab"]}
        for unit in data["airco"]["units"]:
            decision = unit["decision"]
            if decision.get("blocked") in ("airco_paused", "airco_excluded"):
                continue
            fingerprint = hashlib.sha256(
                json.dumps(
                    {
                        "policy": unit["policy"],
                        "decision": decision,
                        "actual": unit["actual_mode"],
                        "target": unit["actual_target"],
                        "person": data["presence_status"],
                        "control": self.airco_control,
                    },
                    sort_keys=True,
                ).encode()
            ).hexdigest()
            key = "airco:" + unit["id"] + ":" + target["entry"] + ":" + target["tab"]
            trigger = self.decision_log.due(key, fingerprint, now.timestamp(), self.settings["decision_log_interval"] * 60)
            if not trigger:
                continue
            row = {
                "record_id": secrets.token_hex(16),
                "tijdstip": dt_util.as_local(now).isoformat(),
                "systeem": "THERMIS_AIRCO",
                "versie": data["version"],
                "aanleiding": trigger,
                "ruimte": unit["name"],
                "meetzone": unit["zone"],
                "apparaat": self.hass.states.get(unit["actuator"]).attributes.get("friendly_name", unit["actuator"])
                if self.hass.states.get(unit["actuator"])
                else unit["actuator"],
                "apparaat_entity_id": unit["actuator"],
                "modus": "shadow" if self.airco_control == "shadow" else self.airco_control,
                "automatisch_bevoegd": self.airco_control == "without_notifications",
                "fysieke_bevoegdheid": "Geen (Shadow)"
                if self.airco_control == "shadow"
                else "Automatisch"
                if self.airco_control == "without_notifications"
                else "Toestemming per voorstel",
                "werkelijk": unit["actual_mode"],
                "regeladvies": decision["mode"],
                "koeldoel_C": decision["target"],
                "vochtdoel_pct": decision["humidity_target"],
                "regelreden": LABELS.get(decision["reason"], decision["reason"]),
                "blokkade": LABELS.get(decision["blocked"], decision["blocked"]) or ("Shadow" if self.airco_control == "shadow" else ""),
                "temperatuur_C": unit["temperature"],
                "vocht_pct": unit["humidity"],
                "meter_kwh": unit["energy"]["meter_kwh"],
                "waargenomen_kwh_vandaag": unit["energy"]["observed_today_kwh"],
                "gemeten_kosten_eur": unit["energy"]["observed_cost_eur"],
                "vermogen_W": unit["energy"]["power_w"],
                "elektriciteitsprijs_eur_kwh": data.get("electricity_price"),
                "persoon_thuis": data["presence_status"].get("person_home"),
                "woning_bezet": data["presence"],
                "voorspelling": json.dumps(unit["forecast"], ensure_ascii=False),
                "bronmetingen": json.dumps(unit["samples"], ensure_ascii=False),
                "fysieke_opdracht_door_dit_log": False,
                "effect_niet_uitgevoerde_opdracht": "Niet gemeten",
            }
            row = {k: "" if v is None else safe_text(v) if isinstance(v, str) else v for k, v in row.items()}
            self.decision_log.add(row, target, key, fingerprint, now.timestamp())
        await self.save()
        self.schedule_decision_delivery(now)
