"""Allowlisted aggregate diagnostics; no entity IDs, names or private calendars."""

from .const import DOMAIN, VERSION


async def async_get_config_entry_diagnostics(hass, entry):
    c = entry.runtime_data
    data = c.data or {}
    return {
        "domain": DOMAIN,
        "version": VERSION,
        "mode": c.mode,
        "armed": c.gate.armed,
        "zones": len(c.settings["zones"]),
        "observations": len(c.observations),
        "intervals": len(c.records),
        "issues": [{"code": i["code"], "role": i.get("role")} for i in data.get("issues", [])],
        "blocked_actions": sum(1 for e in c.events if e["code"] == "action_blocked"),
        "sent_actions": sum(1 for e in c.events if e["code"] == "action_sent"),
        "model_days": len(c.model_days),
        "tariff_available": data.get("price") is not None,
    }
