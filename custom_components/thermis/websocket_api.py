"""Authenticated HA WebSocket interface; all mutations require an administrator."""

from __future__ import annotations

import csv
import io

from homeassistant.components import websocket_api
from homeassistant.core import callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from .compat import vol
from .const import DOMAIN
from .core.fields import FIELDS
from .core.history import GAS_RECORD_LIMIT, merge_records, plan_gas_backfill
from .core.models import finite
from .core.settings import InvalidSettings, import_config
from .dates import normalize_dates
from .setup_view import discover, settings_impact


@callback
def register_commands(hass):
    websocket_api.async_register_command(hass, read)
    websocket_api.async_register_command(hass, mutate)
    websocket_api.async_register_command(hass, preview)


def coordinator(hass, entry_id):
    entry = hass.config_entries.async_get_entry(entry_id)
    if entry is None or entry.domain != DOMAIN or not getattr(entry, "runtime_data", None):
        raise HomeAssistantError("integration_not_loaded")
    return entry.runtime_data


def notification_example(hass):
    from .core.notifications import proposal_message

    example = {
        "id": "example",
        "name": "Woonkamer · voorbeeld",
        "temperature": 19.2,
        "actuator_state": "heat",
        "decision": {"actual": 18, "reason": "comfort"},
    }
    return {"title": "THERMIS · Shadow-test", "message": proposal_message(example, {"value": 20, "simulation": True})}


@websocket_api.websocket_command(
    {
        vol.Required("type"): DOMAIN + "/read",
        vol.Optional("entry_id"): str,
        vol.Optional("view", default="snapshot"): vol.In(
            ["snapshot", "settings", "csv", "diagnostics", "setup", "decision_log", "journal_csv", "status"]
        ),
    }
)
@websocket_api.async_response
async def read(hass, connection, msg):
    try:
        if "entry_id" not in msg:
            entries = hass.config_entries.async_loaded_entries(DOMAIN)
            connection.send_result(msg["id"], {"entries": [{"id": e.entry_id, "title": e.title} for e in entries]})
            return
        c = coordinator(hass, msg["entry_id"])
        if msg["view"] == "decision_log":
            if not connection.user.is_admin:
                connection.send_error(msg["id"], "unauthorized", "Administrator required")
                return
            result = {"status": c.decision_log_status(), "rows": c.decision_log.data["rows"]}
        elif msg["view"] == "status":
            data = c.data or {}
            zone_keys = (
                "id",
                "excluded",
                "control_enabled",
                "temperature",
                "samples",
                "decision",
                "forecast_status",
                "environment_model",
                "learning_start",
                "forecast_validation",
                "owners",
            )
            result = {
                "version": data.get("version"),
                "mode": data.get("mode"),
                "armed": data.get("armed"),
                "electricity_price": data.get("electricity_price"),
                "heating_notifications": data.get("heating_notifications"),
                "zones": [
                    {**{key: zone.get(key) for key in zone_keys}, "forecast_points": len(zone["forecast"])}
                    for zone in data.get("zones", [])
                ],
                "airco": [
                    {"id": unit["id"], "decision": unit["decision"], "owners": unit["owners"]}
                    for unit in data.get("airco", {}).get("units", [])
                ],
                "issues": data.get("issues", []),
            }
        elif msg["view"] == "setup":
            if not connection.user.is_admin:
                connection.send_error(msg["id"], "unauthorized", "Administrator required")
                return
            result = discover(hass)
        elif msg["view"] == "settings":
            if not connection.user.is_admin:
                connection.send_error(msg["id"], "unauthorized", "Administrator required")
                return
            result = {
                "fields": FIELDS,
                "settings": c.settings,
                "timezone": str(dt_util.get_default_time_zone()),
                "notification_example": notification_example(hass),
                "notification_services": [
                    "notify." + s for s in hass.services.async_services().get("notify", {}) if s.startswith("mobile_app_")
                ],
                "config": {"domain": DOMAIN, "version": 1, "settings": c.settings},
            }
        elif msg["view"] == "diagnostics":
            from .diagnostics import async_get_config_entry_diagnostics

            result = await async_get_config_entry_diagnostics(hass, c.entry)
        elif msg["view"] == "journal_csv":
            if not connection.user.is_admin:
                connection.send_error(msg["id"], "unauthorized", "Administrator required")
                return
            out = io.StringIO()
            rows = list(c.journal.data["records"].values())
            keys = sorted({key for row in rows for key in row})
            writer = csv.DictWriter(out, fieldnames=keys, extrasaction="ignore")
            writer.writeheader()
            writer.writerows(rows)
            result = {"csv": out.getvalue()}
        elif msg["view"] == "csv":
            if not connection.user.is_admin:
                connection.send_error(msg["id"], "unauthorized", "Administrator required")
                return
            out = io.StringIO()
            keys = ["id", "start", "end", "amount", "cost", "quality"]
            writer = csv.DictWriter(out, fieldnames=keys, extrasaction="ignore")
            writer.writeheader()
            writer.writerows(c.records)
            result = {"csv": out.getvalue()}
        else:
            result = {**(c.data or {}), "proposals": c.proposal_list(dt_util.utcnow()), "decision_log": c.decision_log_status()}
        connection.send_result(msg["id"], result)
    except HomeAssistantError as err:
        connection.send_error(msg["id"], "not_loaded", str(err))


@websocket_api.websocket_command(
    {
        vol.Required("type"): DOMAIN + "/mutate",
        vol.Required("entry_id"): str,
        vol.Required("action"): vol.In(
            [
                "airco_control",
                "airco_override",
                "airco_resume",
                "airco_respond",
                "airco_test",
                "decision_delivery",
                "simulate_advice",
                "external_note",
                "controller_review",
                "settings",
                "import",
                "reset",
                "override",
                "clear_override",
                "request",
                "approve",
                "mode",
                "reconstruct",
                "gas_backfill",
                "control",
                "test_notification",
                "test_proposal",
                "respond",
                "resume_zone",
                "journal_import",
                "journal_delivery",
                "journal_repair",
                "journal_degree_days",
            ]
        ),
        vol.Optional("data", default={}): dict,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def mutate(hass, connection, msg):
    try:
        c = coordinator(hass, msg["entry_id"])
        data = msg["data"]
        action = msg["action"]
        result: dict[str, object] = {"ok": True}
        if action == "airco_control":
            await c.set_airco_control(data.get("control"))
        elif action == "airco_override":
            await c.airco_override(data.get("unit"), data.get("mode"), data.get("target"), data.get("clear") is True)
        elif action == "airco_resume":
            c.airco_saved["holds"].pop(data.get("unit"), None)
            await c.save()
            await c.async_request_refresh()
        elif action == "airco_respond":
            result = await c.airco_respond(data.get("id"), data.get("choice"))
        elif action == "airco_test":
            await c.async_request_refresh()
            unit = next((u for u in c.data["airco"]["units"] if u["id"] == data.get("unit")), None)
            if unit is None:
                raise HomeAssistantError("unknown_unit")
            result = await c.airco_propose(unit, simulation=True)
        elif action == "journal_repair":
            from .journal_recorder import repair_day

            result = await repair_day(c, data.get("day"))
            await c.async_request_refresh()
        elif action == "journal_degree_days":
            from .journal_recorder import fill_degree_days

            result = await fill_degree_days(c, data.get("from_day"))
            await c.async_request_refresh()
        elif action == "journal_import":
            result = await c.import_journal(data.get("document"), data.get("commit") is True)
            await c.async_request_refresh()
        elif action == "journal_delivery":
            result = await c.resolve_delivery(data.get("record_id"), data.get("choice"))
            await c.async_request_refresh()
        elif action == "decision_delivery":
            result = await c.resolve_decision_delivery(data.get("record_id"), data.get("choice"))
        elif action == "resume_zone":
            zone = data.get("zone")
            if not any(z["id"] == zone for z in c.settings["zones"]):
                raise HomeAssistantError("unknown_zone")
            c.manual_holds.pop(zone, None)
            c.note("manual_control_resumed", zone=zone)
            await c.async_request_refresh()
        elif action == "control":
            await c.set_control(data.get("control"))
        elif action == "test_notification":
            service = data.get("service")
            prefix = "notify.mobile_app_"
            if not isinstance(service, str) or not service.startswith(prefix):
                raise HomeAssistantError("notification_service_unavailable")
            name = service.removeprefix("notify.")
            if not hass.services.has_service("notify", name):
                raise HomeAssistantError("notification_service_unavailable")
            await hass.services.async_call(
                "notify",
                name,
                notification_example(hass),
                blocking=True,
                context=connection.context(msg),
            )
        elif action == "test_proposal":
            await c.async_request_refresh()
            result = await c.create_proposal(data.get("zone"), simulation=True)
            c.async_update_listeners()
        elif action == "respond":
            result = await c.respond(data.get("id"), data.get("choice"))
        elif action == "simulate_advice":
            zone = next((z for z in c.data["zones"] if z["id"] == data.get("zone")), None)
            if (
                c.mode != "shadow"
                or c.gate.armed
                or not zone
                or not zone.get("actuator")
                or zone.get("excluded")
                or not zone.get("control_enabled", True)
                or data.get("value") is None
                or zone["decision"].get("desired") != data["value"]
            ):
                raise HomeAssistantError("proposal_changed")
            c.note("proposal_simulated", zone=zone["id"], via="panel", simulation=True, value=data["value"])
            result = {"sent": False, "blocked": "simulation"}
        elif action == "external_note":
            entity = data.get("actuator")
            note = data.get("note")
            if c.mode != "shadow" or c.gate.armed or not entity or not any(z.get("actuator") == entity for z in c.settings["zones"]):
                raise HomeAssistantError("shadow_required")
            if not isinstance(note, str) or len(note) > 1200:
                raise HomeAssistantError("invalid_note")
            if note.strip():
                c.external_notes[entity] = {"at": dt_util.utcnow().isoformat(), "text": note.strip()}
            else:
                c.external_notes.pop(entity, None)
            await c.save()
            await c.async_request_refresh()
        elif action == "controller_review":
            from .conflicts import ownership_report

            async with c.dispatch_lock:
                zone = next((z for z in c.settings["zones"] if z["id"] == data.get("zone")), None)
                if not zone or not zone.get("actuator") or c.mode != "shadow" or c.gate.armed:
                    raise HomeAssistantError("shadow_required")
                actuator = zone["actuator"]
                report = await ownership_report(hass, actuator, zone)
                key = data.get("controller")
                choice = data.get("choice")
                signature = report["signatures"].get(key)
                if not signature or signature != data.get("signature") or choice not in ("read", "display", "unrelated", "reset"):
                    raise HomeAssistantError("review_changed")
                reviews = c.reviews.setdefault(actuator, {})
                if choice == "reset":
                    reviews.pop(key, None)
                else:
                    reviews[key] = {"signature": signature, "choice": choice}
                c.note("controller_review", zone=zone["id"], controller=key, choice=choice)
                await c.save()
            await c.async_request_refresh()
        elif action == "settings":
            await c.set_settings(data)
        elif action == "import":
            document = {**data, "settings": normalize_dates(data.get("settings", {}))}
            await c.set_settings(import_config(document, DOMAIN))
        elif action == "reset":
            from .core.settings import defaults

            await c.set_settings(defaults())
        elif action in ("override", "clear_override"):
            zone = data.get("zone")
            known = any(z["id"] == zone for z in c.settings["zones"])
            if not known:
                raise HomeAssistantError("unknown_zone")
            if action == "override":
                value = finite(
                    data.get("value"),
                    max(5, c.settings.get("min_temperature", 5)) if DOMAIN == "thermis" else c.settings["base_percentage"],
                    c.settings.get("max_temperature", 100),
                )
                duration = finite(data.get("minutes"), 1, 1440)
                if value is None or duration is None:
                    raise HomeAssistantError("invalid_override")
                c.overrides[zone] = {"value": value, "until": dt_util.utcnow().timestamp() + duration * 60}
            else:
                c.overrides.pop(zone, None)
            c.note(action, zone=zone)
            await c.async_request_refresh()
        elif action == "gas_backfill":
            if not data.get("meter") or data["meter"] != c.settings.get("gas_meter"):
                raise ValueError("meter_mismatch")
            rows = data.get("rows")
            additions = plan_gas_backfill(c.records, rows, dt_util.utcnow())
            apply = data.get("apply") is True
            if apply and additions:
                c.records = merge_records(c.records, additions, GAS_RECORD_LIMIT)
                c.note("gas_backfill", count=len(additions))
                await c.save()
            result = {
                "applied": apply,
                "additions": len(additions),
                "m3": round(sum(row["amount"] for row in additions), 9),
                "total_records": len(c.records),
            }
        elif action == "reconstruct":
            from .recorder import reconstruct

            days = finite(data.get("days", 30), 1, 365)
            if days is None:
                raise HomeAssistantError("invalid_days")
            result = await reconstruct(c, int(days))
            await c.async_request_refresh()
        elif action == "mode":
            if data.get("mode") not in ("monitoring", "shadow", "advice", "automatic", "paused"):
                raise HomeAssistantError("invalid_mode")
            # This API does not arm a controller. Shadow cannot be bypassed by selecting automatic.
            c.mode = data["mode"]
            c.disarm()
            c.note("mode_changed", mode=c.mode)
            await c.async_request_refresh()
        else:
            value = finite(data.get("value"), 0, 100)
            if value is None:
                raise HomeAssistantError("invalid_value")
            result = await c.request(data.get("zone"), value, approved=False)
        connection.send_result(msg["id"], result)
    except InvalidSettings as err:
        connection.send_error(msg["id"], "invalid_settings", str(err.errors))
    except (HomeAssistantError, ValueError, TypeError) as err:
        connection.send_error(msg["id"], "invalid_request", str(err))


@websocket_api.websocket_command({vol.Required("type"): DOMAIN + "/preview", vol.Required("entry_id"): str, vol.Required("data"): dict})
@websocket_api.require_admin
@websocket_api.async_response
async def preview(hass, connection, msg):
    try:
        c = coordinator(hass, msg["entry_id"])
        connection.send_result(msg["id"], settings_impact(c.settings, msg["data"]))
    except InvalidSettings as err:
        connection.send_error(msg["id"], "invalid_settings", str(err.errors))
    except (HomeAssistantError, ValueError, TypeError) as err:
        connection.send_error(msg["id"], "invalid_request", str(err))
