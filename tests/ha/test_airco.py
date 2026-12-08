from unittest.mock import AsyncMock, patch

import pytest
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from .test_integration import setup


@pytest.fixture(autouse=True)
def custom(enable_custom_integrations):
    pass


async def configured(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    hass.states.async_set(
        "climate.ac",
        "off",
        {
            "friendly_name": "Example air conditioner",
            "hvac_modes": ["cool", "dry", "off"],
            "temperature": 24,
            "min_temp": 16,
            "max_temp": 30,
        },
    )
    hass.states.async_set("climate.example", "off", {"temperature": 20, "min_temp": 7, "max_temp": 30})
    hass.states.async_set("sensor.example_temperature", "27", {"unit_of_measurement": "°C"})
    hass.states.async_set("person.example", "home")
    await c.set_settings(
        {
            "presence": "person.example",
            "airco_enabled": True,
            "airco_units": [
                {
                    "id": "example",
                    "name": "AC",
                    "zone": "living",
                    "actuator": "climate.ac",
                    "external_controller": "none",
                    "ownership_reviewed": True,
                }
            ],
        }
    )
    c.airco_saved["last"]["example"] = dt_util.utcnow().timestamp() - 3600
    await c.async_refresh()
    return entry, c


@pytest.mark.asyncio
async def test_airco_shadow_notification_simulation_and_independent_authority(hass):
    entry, c = await configured(hass)
    with patch("homeassistant.core.ServiceRegistry.async_call", new_callable=AsyncMock) as send:
        p = await c.airco_propose(c.data["airco"]["units"][0], simulation=True)
        assert (await c.airco_respond(p["id"], "accept"))["blocked"] == "simulation"
        send.assert_not_awaited()
    await c.set_control("without_notifications")
    assert c.airco_control == "shadow" and c.gate.armed
    c.disarm()
    c.mode = "shadow"
    await c.set_airco_control("with_notifications")
    assert not c.gate.armed and c.airco_control == "with_notifications"
    p = await c.airco_propose(c.data["airco"]["units"][0], simulation=False)
    await c.set_settings({"airco_cool_target": 23})
    with pytest.raises(HomeAssistantError):
        await c.airco_respond(p["id"], "accept")
    assert c.airco_control == "shadow"
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_exclusion_blocks_airco_and_thermostat_even_with_runtime_authority(hass):
    entry, c = await configured(hass)
    await c.set_settings({"ignored_zones": ["living"]})
    assert c.data["zones"][0]["decision"]["blocked"] == "analysis_only"
    assert c.data["airco"]["units"][0]["decision"]["blocked"] == "airco_excluded"
    with patch("homeassistant.core.ServiceRegistry.async_call", new_callable=AsyncMock) as send:
        await c.set_airco_control("without_notifications")
        send.assert_not_awaited()
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_cooling_uses_own_target_mode_and_never_thermostat(hass):
    entry, c = await configured(hass)
    calls = []

    async def command(call):
        calls.append(call.data)

    hass.services.async_register("climate", "set_temperature", command)
    await c.set_airco_control("without_notifications")
    assert len(calls) == 1 and calls[0]["entity_id"] == "climate.ac"
    assert calls[0]["hvac_mode"] == "cool" and calls[0]["temperature"] == 24
    assert c.airco_saved["audit"][0]["status"] == "service_accepted_not_verified"
    assert not c.gate.armed
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_heating_interlock_unknown_window_and_restart_disarm(hass):
    entry, c = await configured(hass)
    hass.states.async_set("climate.example", "heat", {"temperature": 28, "hvac_action": "heating"})
    await c.async_refresh()
    assert c.data["airco"]["units"][0]["decision"]["blocked"] == "airco_heating_conflict"
    c.airco_control = "without_notifications"
    await c.flush_on_stop()
    from custom_components.thermis.coordinator import Coordinator

    restored = Coordinator(hass, entry)
    await restored.restore()
    assert restored.airco_control == "shadow" and not restored.gate.armed
    assert restored.airco_saved["history"]
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_dry_dispatch_never_sets_temperature_and_shadow_energy_is_observed(hass, freezer):
    from datetime import timedelta

    freezer.move_to("2026-12-08T12:00:00Z")
    entry, c = await configured(hass)
    hass.states.async_set("sensor.example_temperature", "23", {"unit_of_measurement": "°C"})
    hass.states.async_set("sensor.example_humidity", "75", {"unit_of_measurement": "%"})
    calls = []

    async def command(call):
        calls.append(call.data)

    hass.services.async_register("climate", "set_hvac_mode", command)
    await c.set_airco_control("without_notifications")
    assert calls == [{"entity_id": "climate.ac", "hvac_mode": "dry"}]
    assert not c.gate.armed
    unit = {"id": "example", "energy": "sensor.example_energy"}
    now = dt_util.utcnow()
    hass.states.async_set("sensor.example_energy", "1000", {"unit_of_measurement": "Wh"})
    assert c.airco_energy(unit, now, 0.2)["observed_today_kwh"] is None
    hass.states.async_set("sensor.example_energy", "1100", {"unit_of_measurement": "Wh"})
    value = c.airco_energy(unit, now + timedelta(seconds=60), 0.3)
    assert value["observed_today_kwh"] == pytest.approx(0.1)
    assert value["observed_cost_eur"] == pytest.approx(0.03)
    hass.states.async_set("sensor.example_energy", "0", {"unit_of_measurement": "Wh"})
    reset = c.airco_energy(unit, now + timedelta(seconds=120), 0.3)
    assert reset["observed_today_kwh"] == pytest.approx(0.1)
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_airco_log_routes_to_own_tab_when_thermostat_logging_is_off(hass):
    from types import SimpleNamespace

    entry, c = await configured(hass)
    c.settings.update(airco_log_enabled=True, airco_sheets_entry="example", airco_sheet_tab="Example_AC")
    c.decision_checked = 10**20
    await c.async_refresh()
    record = c.decision_log.data["rows"][0]
    assert record["target"] == {"entry": "example", "tab": "Example_AC"}
    assert record["row"]["apparaat"] == "Example air conditioner"
    assert record["row"]["systeem"] == "THERMIS_AIRCO"
    assert record["row"]["fysieke_opdracht_door_dit_log"] is False
    target = SimpleNamespace(domain="google_sheets", runtime_data=SimpleNamespace(async_ensure_token_valid=AsyncMock()))
    with (
        patch.object(hass.config_entries, "async_get_entry", return_value=target),
        patch.object(
            hass, "async_add_executor_job", new_callable=AsyncMock, return_value="https://docs.google.com/spreadsheets/d/example/edit#gid=1"
        ),
        patch("homeassistant.core.ServiceRegistry.has_service", return_value=True),
        patch(
            "homeassistant.core.ServiceRegistry.async_call",
            new_callable=AsyncMock,
            side_effect=[{"range": []}, None, {"range": [[record["row"]["record_id"]]]}],
        ) as send,
    ):
        await c.deliver_decisions()
        append = [call for call in send.await_args_list if call.args[:2] == ("google_sheets", "append_sheet")]
        assert len(append) == 1 and append[0].args[2]["worksheet"] == "Example_AC"
        assert record["status"] == "sent"
    await hass.config_entries.async_unload(entry.entry_id)
