"""THERMIS: shadow-first local management, without modifying existing controllers."""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant, SupportsResponse
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv

from .compat import vol
from .const import DOMAIN
from .coordinator import Coordinator
from .panel import register_panel, remove_panel
from .websocket_api import register_commands

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
PLATFORMS = [Platform.SENSOR, Platform.BINARY_SENSOR, Platform.SELECT, Platform.SWITCH, Platform.NUMBER]


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    register_commands(hass)

    def loaded(call):
        entries = hass.config_entries.async_loaded_entries(DOMAIN)
        entry_id = call.data.get("entry_id")
        entry = next((e for e in entries if entry_id is None or e.entry_id == entry_id), None)
        if entry is None:
            raise HomeAssistantError("integration_not_loaded")
        return entry.runtime_data

    async def recalculate(call):
        await loaded(call).async_request_refresh()

    async def get_plan(call):
        return loaded(call).data or {}

    async def propose(call):
        # Approvals and services share the same final physical boundary.
        c = loaded(call)
        return await c.request(call.data["zone"], call.data["value"], approved=False)

    entry_schema = {vol.Optional("entry_id"): str}
    hass.services.async_register(DOMAIN, "recalculate", recalculate, schema=vol.Schema(entry_schema))
    hass.services.async_register(DOMAIN, "get_plan", get_plan, schema=vol.Schema(entry_schema), supports_response=SupportsResponse.ONLY)
    hass.services.async_register(
        DOMAIN,
        "propose",
        propose,
        schema=vol.Schema(
            {**entry_schema, vol.Required("zone"): str, vol.Required("value"): vol.All(vol.Coerce(float), vol.Range(min=0, max=100))}
        ),
        supports_response=SupportsResponse.ONLY,
    )
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    coordinator = Coordinator(hass, entry)
    entry.runtime_data = coordinator
    await coordinator.restore()
    coordinator.listen_notifications()
    coordinator.start_observing()
    from homeassistant.const import EVENT_HOMEASSISTANT_STOP

    entry.async_on_unload(hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STOP, coordinator.flush_on_stop))
    await coordinator.async_config_entry_first_refresh()
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    await register_panel(hass, entry.entry_id)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    if await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        entry.runtime_data.disarm()
        if entry.runtime_data.unsub_notification:
            entry.runtime_data.unsub_notification()
        if entry.runtime_data.unsub_states:
            entry.runtime_data.unsub_states()
        await entry.runtime_data.flush_on_stop()
        remove_panel(hass, entry.entry_id)
        return True
    return False


async def async_migrate_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    if entry.version > 1:
        return False
    return True
