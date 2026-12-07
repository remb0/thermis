"""Conservative owning-controller discovery using HA entity components."""

import json


async def conflicting_controllers(hass, entity_id):
    found = []
    for domain in ("automation", "script"):
        component = hass.data.get(domain)
        if component is None:
            continue
        for st in hass.states.async_all(domain):
            if domain == "automation" and st.state != "on":
                continue
            entity = component.get_entity(st.entity_id) if hasattr(component, "get_entity") else None
            config = getattr(entity, "raw_config", None)
            if config is None:
                found.append("unverified_controller")
            elif entity_id in json.dumps(config, default=str):
                found.append(st.entity_id)
    return found
