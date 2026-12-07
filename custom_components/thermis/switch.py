"""Pause switch affects this integration only, retaining the existing controller."""

from homeassistant.components.switch import SwitchEntity

from .entity import Entity


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities([Pause(entry.runtime_data, "pause", "Pause proposals")])


class Pause(Entity, SwitchEntity):
    @property
    def is_on(self):
        return self.coordinator.settings["pause_enabled"] or self.coordinator.mode == "paused"

    async def async_turn_on(self, **kwargs):
        await self.coordinator.set_settings({"pause_enabled": True})
        self.coordinator.mode = "paused"
        self.coordinator.disarm()
        await self.coordinator.async_request_refresh()

    async def async_turn_off(self, **kwargs):
        await self.coordinator.set_settings({"pause_enabled": False})
        self.coordinator.mode = "shadow"
        self.coordinator.disarm()
        await self.coordinator.async_request_refresh()
