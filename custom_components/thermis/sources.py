"""Independent multi-source observations with quorum, health, provenance and safety peaks."""

from statistics import mean, median
from typing import Any

from homeassistant.helpers import entity_registry as er

from .core.quality import assess


class Sources:
    settings: Any
    read: Any
    hass: Any
    issues: Any
    quality: Any

    def zone_sample(self, zone, now, role):
        entities = zone.get(role + "_sources") or ([zone[role]] if zone.get(role) else [])
        details, origins, raw_values = [], set(), []
        registry = er.async_get(self.hass)
        for entity in entities:
            maximum = zone.get("source_max_age", {}).get(entity, self.settings["stale_seconds"])
            value = self.read(entity, now, role, maximum)
            st = self.hass.states.get(entity)
            at = (getattr(st, "last_reported", None) or getattr(st, "last_updated", None)) if st else None
            flags = self.quality.observe(
                entity, role, value, at.timestamp() if at else None, now.timestamp(), self.settings["sensor_flatline_hours"]
            )
            entry = registry.async_get(entity)
            origin = entry.device_id if entry and entry.device_id else entity
            duplicate = origin in origins
            if value is not None:
                origins.add(origin)
            if duplicate:
                flags.append("shared_physical_source")
            details.append(
                {
                    "entity": entity,
                    "name": st.attributes.get("friendly_name", entity) if st else entity,
                    "value": value,
                    "age_seconds": max(0, (now - at).total_seconds()) if at else None,
                    "maximum_age_seconds": maximum,
                    "included": value is not None and not duplicate,
                    "flags": flags,
                    "identity_quality": "device" if entry and entry.device_id else "entity_only",
                }
            )
            if value is not None and not duplicate:
                raw_values.append(value)
        health = assess(details, role)
        values = [s["value"] for s in details if s["included"]]
        required = min(zone.get("minimum_sources", 1), len(entities)) if entities else 1
        result = (median(values) if zone.get("aggregation") == "median" else mean(values)) if len(values) >= required else None
        if entities and result is None:
            self.issues.append(
                {
                    "code": "insufficient_sources",
                    "role": role,
                    "zone": zone["id"],
                    "valid_sources": len(values),
                    "required_sources": required,
                }
            )
        return {
            "value": result,
            "peak": max(raw_values) if raw_values else None,
            "valid_sources": len(values),
            "required_sources": required,
            "sources": details,
            **health,
        }
