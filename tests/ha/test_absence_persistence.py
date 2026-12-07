import pytest
from homeassistant.util import dt as dt_util

from .test_integration import setup


@pytest.fixture(autouse=True)
def custom(enable_custom_integrations):
    pass


@pytest.mark.asyncio
async def test_auto_vacation_reaches_actual_decisions_and_survives_reload(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    await c.set_settings({"vacation_when_away": True, "pause_enabled": True})
    hass.states.async_set("zone.home", "0")
    now = dt_util.utcnow()
    c.absence.since = now.timestamp() - 86401
    c.absence.checked = now.timestamp() - 60
    assert c.vacation(now) is True
    assert c.absence_status["active"] is True
    await c.flush_on_stop()
    await hass.config_entries.async_unload(entry.entry_id)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    restored = entry.runtime_data
    assert restored.settings["pause_enabled"] and restored.data["vacation"]
    assert restored.mode == "shadow" and not restored.gate.armed
    hass.states.async_set("zone.home", "1")
    assert restored.vacation(dt_util.utcnow()) is False
    await restored.set_settings({"vacation_when_away": False})
    assert "vacation_when_away" not in entry.options
    assert restored.settings["pause_enabled"]
    await hass.config_entries.async_unload(entry.entry_id)
