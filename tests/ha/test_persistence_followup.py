from datetime import timedelta

import pytest
from homeassistant.core import State
from homeassistant.util import dt as dt_util

from .test_integration import setup


@pytest.fixture(autouse=True)
def custom_integration(enable_custom_integrations):
    pass


@pytest.mark.asyncio
async def test_settings_and_absence_restore_without_restoring_physical_authority(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    await c.set_settings({"vacation_when_away": True, "pause_enabled": True, "comfort_temperature": 21})
    c.absence.active = True
    await c.flush_on_stop()
    from custom_components.thermis.coordinator import Coordinator

    restored = Coordinator(hass, entry)
    await restored.restore()
    assert restored.settings["comfort_temperature"] == 21 and restored.settings["vacation_when_away"]
    assert restored.settings["pause_enabled"] and restored.absence.active
    assert restored.mode == "shadow" and restored.gate.armed is False
    assert "manual_gas_price" not in entry.options


@pytest.mark.asyncio
async def test_a_contract_tariff_stays_usable_until_its_explicit_end_without_repeated_identical_reports(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    now = dt_util.utcnow()
    hass.states._states["sensor.contract_price"] = State(
        "sensor.contract_price",
        "1.75",
        {
            "unit_of_measurement": "€/m³",
            "valid_from": (now - timedelta(hours=8)).isoformat(),
            "valid_to": (now + timedelta(hours=16)).isoformat(),
        },
        last_changed=now - timedelta(hours=8),
        last_updated=now - timedelta(hours=8),
        last_reported=now - timedelta(hours=8),
    )
    c.settings["gas_price"] = "sensor.contract_price"
    tariffs = c.tariff(now)
    assert len(tariffs) == 1 and tariffs[0].unit_price == 1.75
    assert c.tariff(now + timedelta(hours=17)) == []
