"""Operating mode selection never grants actuator authority."""

from homeassistant.components.select import SelectEntity

from .core.safety import MODES
from .entity import Entity


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities([Mode(entry.runtime_data, "operating_mode", "Operating mode")])


class Mode(Entity, SelectEntity):
    _attr_options = list(MODES)

    @property
    def current_option(self):
        return self.coordinator.mode

    async def async_select_option(self, option):
        if option not in MODES:
            raise ValueError("invalid_mode")
        self.coordinator.mode = option
        self.coordinator.gate.armed = False
        self.coordinator.note("mode_changed", mode=option)
        await self.coordinator.async_request_refresh()
