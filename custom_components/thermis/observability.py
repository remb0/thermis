"""Observation-only manual control, calendar inputs, command confirmation and maintenance."""

from datetime import datetime, timedelta
from typing import Any

from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from .core.models import finite


def actual_value(zone, state):
    if state is None or state.state in ("unknown", "unavailable"):
        return None
    if state.domain == "climate":
        return finite(state.attributes.get("temperature"))
    if state.domain == "fan":
        return finite(state.attributes.get("percentage"), 0, 100)
    if state.domain == "select":
        options = zone.get("select_options", [])
        return 100 * (options.index(state.state) + 1) / len(options) if state.state in options else None
    if state.domain == "number":
        value = finite(state.state)
        lo, hi = zone.get("number_min", 0), zone.get("number_max", 100)
        return (value - lo) / (hi - lo) * 100 if value is not None and hi > lo else None
    return None


class Observability:
    hass: Any
    settings: Any
    entry: Any
    note: Any
    store: Any
    snapshot: Any
    actual: Any
    gate: Any
    proposals: Any
    quality: Any

    def init_observability(self):
        self.manual_holds = {}
        self.command_contexts = {}
        self.action_audit = []
        self.calendar_cache = {}
        self.unsub_states = None

    def start_observing(self):
        async def changed(event):
            entity_id = event.data.get("entity_id")
            zones = [z for z in self.settings["zones"] if z.get("actuator") == entity_id]
            if not zones:
                return
            old, new = event.data.get("old_state"), event.data.get("new_state")
            context = getattr(new, "context", None)
            own = context and (context.id in self.command_contexts or context.parent_id in self.command_contexts)
            for zone in zones:
                before, after = actual_value(zone, old), actual_value(zone, new)
                if own:
                    for action in self.action_audit[-20:]:
                        if (
                            action["zone"] == zone["id"]
                            and action["status"] == "pending"
                            and after is not None
                            and abs(after - action["expected"]) <= 0.51
                            and (not action.get("expected_mode") or new.state == action["expected_mode"])
                        ):
                            action.update(status="confirmed", actual=after, confirmed_at=dt_util.utcnow().timestamp())
                elif (
                    before is not None
                    and after is not None
                    and (
                        abs(before - after) > 0.01
                        or old.state != new.state
                        or old.attributes.get("preset_mode") != new.attributes.get("preset_mode")
                    )
                ):
                    now = dt_util.utcnow().timestamp()
                    self.manual_holds[zone["id"]] = {
                        "value": after,
                        "until": now + self.settings["manual_hold_minutes"] * 60,
                        "source": "manual_user" if context and context.user_id else "external_or_device",
                    }
                    self.proposals = {k: p for k, p in self.proposals.items() if p["zone"] != zone["id"]}
                    self.note(
                        "manual_control_detected",
                        actuator=zone.get("actuator"),
                        before=before,
                        previous_mode=old.state,
                        mode=new.state,
                        zone=zone["id"],
                        value=after,
                        raised=after > before or old.state == "off" and new.state == "heat",
                        source="manual_user" if context and context.user_id else "external_or_device",
                    )

        self.unsub_states = self.hass.bus.async_listen("state_changed", changed)

    def hold_for(self, zone, now):
        hold = self.manual_holds.get(zone)
        if hold and hold["until"] <= now.timestamp():
            self.manual_holds.pop(zone)
            self.note("manual_control_expired", zone=zone)
            return None
        return hold

    def confirm_actions(self, now):
        for action in self.action_audit:
            if action["status"] != "pending":
                continue
            zone = next((z for z in self.settings["zones"] if z["id"] == action["zone"]), None)
            value = self.actual(zone) if zone else None
            if (
                value is not None
                and abs(value - action["expected"]) <= 0.51
                and (
                    not action.get("expected_mode")
                    or zone is not None
                    and self.hass.states.get(zone.get("actuator", "")) is not None
                    and self.hass.states.get(zone["actuator"]).state == action["expected_mode"]
                )
            ):
                action.update(status="confirmed", actual=value, confirmed_at=now.timestamp())
            elif now.timestamp() - action["sent_at"] >= 30:
                action.update(status="unconfirmed", actual=value)
                self.note("action_unconfirmed", zone=action["zone"])
        self.action_audit = self.action_audit[-500:]
        self.command_contexts = {k: v for k, v in self.command_contexts.items() if now.timestamp() - v < 120}

    async def calendar_for(self, zone, now):
        entity = zone.get("calendar", "")
        if not entity:
            return {"available": True, "active": False, "events": [], "policy": "observe"}
        cached = self.calendar_cache.get(entity)
        if cached and now.timestamp() - cached["checked_at"] < 300:
            return {
                **cached,
                "active": any(e["start"] <= now < e["end"] for e in cached["events"]),
                "policy": zone.get("calendar_policy", "observe"),
            }
        state = self.hass.states.get(entity)
        result = {"available": False, "active": False, "events": [], "checked_at": now.timestamp()}
        if state and state.state not in ("unknown", "unavailable"):
            try:
                data = await self.hass.services.async_call(
                    "calendar",
                    "get_events",
                    {"entity_id": entity, "start_date_time": now.isoformat(), "end_date_time": (now + timedelta(days=7)).isoformat()},
                    blocking=True,
                    return_response=True,
                )
                events = []
                for event in (data or {}).get(entity, {}).get("events", [])[:200]:
                    start, end = datetime.fromisoformat(event["start"]), datetime.fromisoformat(event["end"])
                    start = start if start.tzinfo else start.replace(tzinfo=dt_util.get_default_time_zone())
                    end = end if end.tzinfo else end.replace(tzinfo=dt_util.get_default_time_zone())
                    if start < end:
                        events.append({"start": start, "end": end})
                result.update(available=True, events=events, active=any(e["start"] <= now < e["end"] for e in events))
            except (HomeAssistantError, ValueError, TypeError, KeyError):
                pass
        self.calendar_cache[entity] = result
        return {**result, "policy": zone.get("calendar_policy", "observe")}

    def maintenance_report(self, zones, now, stages):
        issues = []
        active_sources = {s["entity"] for zone in zones for sample in zone.get("samples", {}).values() for s in sample["sources"]}
        for entity, state in self.quality.tracks.items():
            if entity not in active_sources:
                continue
            since = state.get("missing_since")
            if since is not None and now.timestamp() - since >= self.settings["maintenance_delay_minutes"] * 60:
                issues.append(
                    {
                        "code": "sustained_source_outage",
                        "entity": entity,
                        "since": since,
                        "last_valid": state.get("reported") if state.get("value") is not None else None,
                        "minutes": round((now.timestamp() - since) / 60),
                    }
                )
            elif (
                since is None
                and state.get("recovered")
                and state["recovered"] - state["outage_start"] >= self.settings["maintenance_delay_minutes"] * 60
            ):
                issues.append(
                    {"code": "source_recovered", "entity": entity, "since": state["outage_start"], "recovered": state["recovered"]}
                )
        for zone in zones:
            dry = zone.get("drying_model") or {}
            active = dry.get("active")
            if active and active.get("wet_end") and dry.get("learned_minutes") and dry.get("completed_samples", 0) >= 3:
                elapsed = (now.timestamp() - active["wet_end"]) / 60
                if elapsed > max(10, dry["learned_minutes"] * 1.5) and zone.get("humidity") is not None:
                    issues.append({"code": "drying_slower_than_reference", "zone": zone["id"], "minutes": round(elapsed)})
            for sample in zone.get("samples", {}).values():
                for source in sample["sources"]:
                    for flag in source.get("flags", []):
                        issues.append({"code": flag, "entity": source["entity"], "zone": zone["id"]})
        return issues
