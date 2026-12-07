"""Pause switch affects this integration only, retaining the existing controller."""

from homeassistant.components.switch import SwitchEntity

from .entity import Entity


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities([Pause(entry.runtime_data, "pause", "Pause proposals")])


class Pause(Entity, SwitchEntity):
    @property
    def is_on(self):
        return self.coordinator.mode == "paused"

    async def async_turn_on(self, **kwargs):
        self.coordinator.mode = "paused"
        self.coordinator.gate.armed = False
        await self.coordinator.async_request_refresh()

    async def async_turn_off(self, **kwargs):
        self.coordinator.mode = "shadow"
        self.coordinator.gate.armed = False
        await self.coordinator.async_request_refresh()
