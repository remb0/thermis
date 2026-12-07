"""Qualified multi-source observations with explicit provenance and quorum."""

from statistics import mean, median
from typing import Any


class Sources:
    # Host attributes provided by Coordinator (runtime mixin contract).
    settings: Any
    read: Any
    hass: Any
    issues: Any

    def zone_sample(self, zone, now, role):
        entities = zone.get(role + "_sources") or ([zone[role]] if zone.get(role) else [])
        values = []
        details = []
        for entity in entities:
            maximum = zone.get("source_max_age", {}).get(entity, self.settings["stale_seconds"])
            value = self.read(entity, now, role, maximum)
            st = self.hass.states.get(entity)
            at = (getattr(st, "last_reported", None) or getattr(st, "last_updated", None)) if st else None
            details.append(
                {
                    "entity": entity,
                    "name": st.attributes.get("friendly_name", entity) if st else entity,
                    "value": value,
                    "age_seconds": max(0, (now - at).total_seconds()) if at else None,
                    "maximum_age_seconds": maximum,
                    "included": value is not None,
                }
            )
            if value is not None:
                values.append(value)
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
            "peak": max(values) if result is not None else None,
            "valid_sources": len(values),
            "required_sources": required,
            "sources": details,
        }
