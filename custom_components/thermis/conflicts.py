"""Read-only ownership analysis of action targets, scripts, groups and declared external controllers."""

import hashlib
import json
import re

from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er


def _list(value):
    return value if isinstance(value, list) else [value] if value else []


def _dynamic(value):
    return isinstance(value, str) and any(mark in value for mark in ("{{", "{%"))


async def ownership_report(hass, entity_id, zone=None, reviews=None):
    if not entity_id:
        return {"owners": [], "uncertain": [], "external": "observation_only", "reviewed": True, "blocked": False}
    entry = er.async_get(hass).async_get(entity_id)
    device = dr.async_get(hass).async_get(entry.device_id) if entry and entry.device_id else None
    area_id = entry.area_id if entry and entry.area_id else device.area_id if device else None
    area = ar.async_get(hass).async_get_area(area_id) if area_id else None
    labels = (
        set(getattr(entry, "labels", set()) or ()) | set(getattr(device, "labels", set()) or ()) | set(getattr(area, "labels", set()) or ())
    )
    configs, enabled = {}, []
    for domain in ("automation", "script"):
        component = hass.data.get(domain)
        for state in hass.states.async_all(domain):
            obj = component.get_entity(state.entity_id) if component and hasattr(component, "get_entity") else None
            configs[state.entity_id] = getattr(obj, "raw_config", None)
            if domain == "script" or state.state == "on":
                enabled.append(state.entity_id)

    def expands(target, seen=None):
        seen = seen or set()
        if target == entity_id:
            return True
        if target in seen:
            return False
        seen.add(target)
        state = hass.states.get(target)
        return bool(state and any(expands(child, seen) for child in _list(state.attributes.get("entity_id"))))

    def scan(value, seen):
        found = uncertain = False
        if isinstance(value, list):
            for item in value:
                a, b = scan(item, seen)
                found, uncertain = found or a, uncertain or b
        elif isinstance(value, dict):
            service = value.get("action", value.get("service"))
            if value.get("device_id") and value.get("type") and not service:
                found = bool(entry and value["device_id"] == entry.device_id)
                uncertain = _dynamic(value["device_id"])
            if isinstance(service, str):
                if _dynamic(service):
                    # A strictly literal domain concatenated with one variable cannot control another domain.
                    scoped = re.fullmatch(
                        r"\{\{\s*(['\"])([a-z_]+)\.\1\s*~\s*[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)?\s*\}\}", service
                    )
                    uncertain = not scoped or scoped.group(2) in (entity_id.split(".")[0], "homeassistant", "script", "scene")
                elif service.startswith("script.") and service not in ("script.turn_on", "script.turn_off", "script.toggle"):
                    if service in seen or configs.get(service) is None:
                        uncertain = True
                    else:
                        found, uncertain = scan(configs[service], seen | {service})
                else:
                    target = value.get("target", {})
                    data = value.get("data", value.get("service_data", {}))
                    target = target if isinstance(target, dict) else {}
                    data = data if isinstance(data, dict) else {}
                    if service.split(".")[0] in (entity_id.split(".")[0], "homeassistant", "script", "scene"):
                        ids = _list(target.get("entity_id", data.get("entity_id")))
                        for item in ids:
                            if _dynamic(item):
                                uncertain = True
                            elif item == "all" or isinstance(item, str) and expands(item):
                                found = True
                            elif isinstance(item, str) and item.startswith("script."):
                                a, b = scan(configs.get(item), seen | {item}) if item not in seen and configs.get(item) else (False, True)
                                found, uncertain = found or a, uncertain or b
                            elif isinstance(item, str) and item.startswith("scene."):
                                state = hass.states.get(item)
                                found = found or bool(state and entity_id in _list(state.attributes.get("entity_id")))
                        for key, actual in (
                            ("device_id", getattr(entry, "device_id", None)),
                            ("area_id", area_id),
                            ("floor_id", getattr(area, "floor_id", None)),
                        ):
                            selected = _list(target.get(key))
                            uncertain = uncertain or any(_dynamic(item) for item in selected)
                            found = found or bool(actual and actual in selected)
                        selected_labels = _list(target.get("label_id"))
                        found = found or bool(labels & set(item for item in selected_labels if isinstance(item, str)))
                        uncertain = uncertain or any(_dynamic(item) for item in selected_labels)
                        if not ids and not target and not data:
                            uncertain = True
            for key, nested in value.items():
                if key in ("actions", "sequence", "choose", "default", "then", "else", "parallel", "repeat"):
                    a, b = scan(nested, seen)
                    found, uncertain = found or a, uncertain or b
        return found, uncertain

    owners, uncertain = [], []
    for controller in enabled:
        config = configs[controller]
        if config is None:
            uncertain.append(controller)
            continue
        found, maybe = scan(config, {controller})
        if found:
            owners.append(controller)
        elif maybe:
            uncertain.append(controller)
    zone = zone or {}
    # Include referenced scripts/scenes and target metadata. Missing raw configs cannot be approved.
    signatures = {}
    if uncertain:
        dependencies = {k: v for k, v in configs.items() if k.startswith("script.")}
        dependencies.update({s.entity_id: dict(s.attributes) for s in hass.states.async_all("scene")})
        scope = [entity_id, getattr(entry, "device_id", None), area_id, sorted(labels), dependencies]
        for controller in uncertain:
            if configs.get(controller):
                signatures[controller] = hashlib.sha256(
                    json.dumps([scope, controller, configs[controller]], sort_keys=True, default=str).encode()
                ).hexdigest()
    accepted = {k: v for k, v in (reviews or {}).items() if k in signatures and signatures[k] == v.get("signature")}
    uncertain = [k for k in uncertain if k not in accepted]
    external, reviewed = zone.get("external_controller", "unknown"), zone.get("ownership_reviewed", False)
    return {
        "owners": sorted(set(owners)),
        "uncertain": sorted(set(uncertain)),
        "signatures": signatures,
        "assessed": {k: v["choice"] for k, v in accepted.items()},
        "external": external,
        "external_source": "user_declaration",
        "reviewed": reviewed,
        "blocked": bool(owners or uncertain or external != "none" or not reviewed),
    }


async def conflicting_controllers(hass, entity_id, zone=None, reviews=None):
    report = await ownership_report(hass, entity_id, zone, reviews)
    return (
        report["owners"]
        + report["uncertain"]
        + (["external_owner_or_unreviewed"] if report["external"] != "none" or not report["reviewed"] else [])
    )
