"""Editable comfort/base proposal; every value uses the canonical validator."""

from homeassistant.components.number import NumberEntity, NumberMode

from .const import DOMAIN
from .core.fields import FIELDS
from .entity import Entity


async def async_setup_entry(hass, entry, async_add_entities):
    key = "comfort_temperature" if DOMAIN == "thermis" else "base_percentage"
    async_add_entities([Setting(entry.runtime_data, key, key.replace("_", " ").title())])


class Setting(Entity, NumberEntity):
    _attr_mode = NumberMode.BOX

    def __init__(self, c, key, name):
        super().__init__(c, key, name)
        f = next(f for f in FIELDS if f["key"] == key)
        self._attr_native_min_value = f["minimum"]
        self._attr_native_max_value = f["maximum"]
        self._attr_native_step = 0.5 if DOMAIN == "thermis" else 1
        self._attr_native_unit_of_measurement = f["unit"]

    @property
    def native_value(self):
        return self.coordinator.settings[self.key]

    async def async_set_native_value(self, value):
        await self.coordinator.set_settings({self.key: value})
