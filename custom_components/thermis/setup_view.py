"""Read-only setup candidates and validated settings impact; no device configuration writes."""

import re
from typing import Any

from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er

from .const import DOMAIN
from .core.settings import context_key, validate
from .dates import normalize_dates


def settings_impact(current, draft):
    settings = validate(normalize_dates(draft), current)
    changes = [{"key": key, "before": current.get(key), "after": value} for key, value in settings.items() if current.get(key) != value]
    return {
        "valid": True,
        "changes": changes,
        "zone_count": len(settings["zones"]),
        "effects": ["authority_revoked", "existing_controllers_retained", "recorded_history_retained"]
        + (
            ["learning_context_changed"]
            if context_key(current, ignore_thermostat=True) != context_key(settings, ignore_thermostat=True)
            else []
        ),
        "physical_commands": 0,
    }


def discover(hass):
    areas, devices, entities = ar.async_get(hass), dr.async_get(hass), er.async_get(hass)
    candidates: dict[str, Any] = {}
    for entity in entities.entities.values():
        if entity.disabled_by:
            continue
        state = hass.states.get(entity.entity_id)
        if state is None:
            continue
        device = devices.async_get(entity.device_id) if entity.device_id else None
        area_id = entity.area_id or (device.area_id if device else None)
        area = areas.async_get_area(area_id) if area_id else None
        if area is None:
            continue
        candidate = candidates.setdefault(
            str(area_id),
            {
                "id": re.sub(r"[^a-z0-9_]", "_", str(area_id).lower())[:48],
                "name": area.name,
                "area": area_id,
                "floor_id": area.floor_id,
                "temperature_sources": [],
                "humidity_sources": [],
                "co2_sources": [],
                "voc_sources": [],
                "actuators": [],
            },
        )
        dc = state.attributes.get("device_class")
        role = {"temperature": "temperature", "humidity": "humidity", "carbon_dioxide": "co2", "volatile_organic_compounds": "voc"}.get(dc)
        if state.domain == "sensor" and role:
            candidate[role + "_sources"].append(entity.entity_id)
        if state.domain in (("climate",) if DOMAIN == "thermis" else ("fan", "select", "number")):
            candidate["actuators"].append(entity.entity_id)
    return {
        "candidates": [c for c in candidates.values() if any(c[r + "_sources"] for r in ("temperature", "humidity", "co2", "voc"))],
        "writes": 0,
        "meaning": "suggestions_require_selection",
    }
