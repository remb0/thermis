"""Safety and optional shower sharing entities."""

from homeassistant.components.binary_sensor import BinarySensorEntity

from .entity import Entity


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities(
        [
            Binary(entry.runtime_data, key, name)
            for key, name in [
                ("shadow", "Shadow mode"),
                ("shower", "Shower activity"),
                ("problem", "Source problem"),
                ("vacation", "Extended absence"),
            ]
        ]
    )


class Binary(Entity, BinarySensorEntity):
    @property
    def is_on(self):
        d = self.coordinator.data or {}
        if self.key == "vacation":
            return d.get("vacation")
        return (d.get("mode") == "shadow") if self.key == "shadow" else bool(d.get("issues")) if self.key == "problem" else d.get("shower")
