from unittest.mock import AsyncMock, patch

import pytest

from .test_integration import setup


@pytest.fixture(autouse=True)
def custom(enable_custom_integrations):
    pass


@pytest.mark.asyncio
async def test_heat_off_programme_requires_authority_and_supported_modes(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    c.data["zones"][0]["decision"].update(desired=20, hvac_mode="off")
    hass.states.async_set("climate.example", "heat", {"temperature": 20, "min_temp": 7, "max_temp": 30, "hvac_modes": ["heat", "off"]})
    with patch("homeassistant.core.ServiceRegistry.async_call", new_callable=AsyncMock) as send:
        assert not (await c.request("living", 20))["sent"]
        send.assert_not_awaited()
        c.mode = "automatic"
        c.gate.armed = True
        c.control = "without_notifications"
        assert (await c.request("living", 20))["sent"]
        assert send.await_args.args[2]["hvac_mode"] == "off"
        assert send.await_args.args[2]["entity_id"] == "climate.example"
    await hass.config_entries.async_unload(entry.entry_id)
