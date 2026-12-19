"""Read the current device without changing its schedule or control authority."""

from collections.abc import Mapping
from typing import Any

from homeassistant.helpers import entity_registry as er

DAYS = ("mon", "tue", "wed", "thu", "fri", "sat", "sun")
FLAGS = (
    "learning_mode",
    "auto_away_enable",
    "preconditioning_enabled",
    "heat_control",
    "act_as_thermostat",
    "away_temperature_low_enabled",
)


def schedule_status(state):
    if not state or state.state in ("unknown", "unavailable"):
        return "unknown"
    days = [state.attributes.get(day) for day in DAYS]
    if any(isinstance(v, list) and v for v in days):
        return "active"
    if all(v == [] for v in days) and state.state == "0":
        return "empty"
    return "unknown"


def device_report(hass, entity_id):
    if not entity_id.startswith("climate."):
        return None
    registry = er.async_get(hass)
    entry = registry.async_get(entity_id)
    if not entry or not entry.device_id:
        return None
    siblings = er.async_entries_for_device(registry, entry.device_id)

    def sibling(domain, key):
        matches = [e.entity_id for e in siblings if e.entity_id.startswith(domain + ".") and e.entity_id.endswith("_" + key)]
        return hass.states.get(matches[0]) if len(matches) == 1 else None

    exposed = [key for key, options in entry.options.items() if isinstance(options, Mapping) and options.get("should_expose") is True]
    result: dict[str, Any] = {"exposed": exposed, "nest": None}
    if not any(e.entity_id.startswith("sensor.nestlocal_") and e.entity_id.endswith("_heating_times") for e in siblings):
        return result
    thermostat = hass.states.get(entity_id)
    online = bool(thermostat and thermostat.state not in ("unknown", "unavailable"))
    flags = {}
    for key in FLAGS:
        state = sibling("switch", key)
        flags[key] = state.state if online and state and state.state in ("on", "off") else "unknown"
    result["nest"] = {
        "online": online,
        "schedule": schedule_status(sibling("sensor", "heating_times")) if online else "unknown",
        "preset": thermostat.attributes.get("preset_mode") if online else None,
        "flags": flags,
    }
    return result
