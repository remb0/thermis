from datetime import timedelta
from unittest.mock import AsyncMock, patch

import pytest
from homeassistant.setup import async_setup_component
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.thermis.const import DOMAIN
from custom_components.thermis.core.settings import defaults


@pytest.fixture(autouse=True)
def custom(enable_custom_integrations):
    pass


async def setup(hass):
    await async_setup_component(hass, "websocket_api", {})
    options = defaults()
    options["zones"] = [
        {
            "id": "living",
            "name": "Example",
            "external_controller": "none",
            "ownership_reviewed": True,
            "temperature": "sensor.example_temperature",
            "humidity": "sensor.example_humidity",
            "actuator": "climate.example" if DOMAIN == "thermis" else "fan.example",
        }
    ]
    hass.states.async_set("sensor.example_temperature", "19", {"unit_of_measurement": "°C"})
    hass.states.async_set("sensor.example_humidity", "55", {"unit_of_measurement": "%"})
    hass.states.async_set(
        "climate.example", "heat", {"temperature": 20, "current_temperature": 19, "min_temp": 7, "max_temp": 30, "hvac_action": "heating"}
    )
    hass.states.async_set("fan.example", "on", {"percentage": 30})
    entry = MockConfigEntry(domain=DOMAIN, title=DOMAIN.upper(), unique_id=DOMAIN, data={}, options=options, version=1)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


@pytest.mark.asyncio
async def test_setup_shadow_requests_and_unload(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    assert c.mode == "shadow"
    assert c.gate.armed is False
    assert len(c.data["zones"]) == 1
    with patch("homeassistant.core.ServiceRegistry.async_call", new_callable=AsyncMock) as send:
        assert (await c.request("living", 20 if DOMAIN == "thermis" else 60))["blocked"] == "shadow"
        assert (await c.request("living", 20 if DOMAIN == "thermis" else 60, approved=True))["sent"] is False
        send.assert_not_awaited()
    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()


@pytest.mark.asyncio
async def test_missing_sensor_no_zero_and_read_units(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    hass.states.async_set("sensor.example_temperature", "unavailable", {"unit_of_measurement": "°C"})
    await c.async_refresh()
    assert c.data["zones"][0]["temperature"] is None
    assert any(i["role"] == "temperature" for i in c.data["issues"])
    hass.states.async_set("sensor.example_temperature", "68", {"unit_of_measurement": "°F"})
    assert c.read("sensor.example_temperature", dt_util.utcnow(), "temperature") == 20
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_restart_reconfiguration_cannot_arm(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    c.mode = "automatic"
    c.gate.armed = True
    await c.set_settings({"mode": "automatic"})
    assert c.mode == "shadow"
    assert not c.gate.armed
    await hass.config_entries.async_unload(entry.entry_id)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.runtime_data.mode == "shadow"
    assert not entry.runtime_data.gate.armed
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_config_flow_forces_shadow(hass):
    await async_setup_component(hass, "websocket_api", {})
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": "user"}, data={"mode": "automatic"})
    assert result["type"] == "create_entry"
    assert result["options"].get("mode", "shadow") == "shadow"
    await hass.async_block_till_done()
    await hass.config_entries.async_unload(result["result"].entry_id)


@pytest.mark.asyncio
async def test_websocket_authorization_and_rejected_approval(hass, hass_ws_client, hass_access_token, hass_read_only_access_token):
    entry = await setup(hass)
    client = await hass_ws_client(hass, hass_read_only_access_token)
    await client.send_json({"id": 1, "type": DOMAIN + "/mutate", "entry_id": entry.entry_id, "action": "settings", "data": {}})
    result = await client.receive_json()
    assert result["success"] is False
    await client.send_json({"id": 2, "type": DOMAIN + "/read", "entry_id": entry.entry_id, "view": "settings"})
    result = await client.receive_json()
    assert result["success"] is False
    admin = await hass_ws_client(hass, hass_access_token)
    with patch("homeassistant.core.ServiceRegistry.async_call", new_callable=AsyncMock) as send:
        await admin.send_json(
            {
                "id": 1,
                "type": DOMAIN + "/mutate",
                "entry_id": entry.entry_id,
                "action": "approve",
                "data": {"zone": "living", "value": 20 if DOMAIN == "thermis" else 60},
            }
        )
        result = await admin.receive_json()
        assert result["success"]
        assert result["result"]["sent"] is False
        send.assert_not_awaited()
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_native_service_proposal_uses_same_shadow_gate(hass):
    entry = await setup(hass)
    calls = []

    async def physical(call):
        calls.append(call)

    physical_domain = "climate" if DOMAIN == "thermis" else "fan"
    service = "set_temperature" if DOMAIN == "thermis" else "set_percentage"
    hass.services.async_register(physical_domain, service, physical)
    result = await hass.services.async_call(
        DOMAIN,
        "propose",
        {"entry_id": entry.entry_id, "zone": "living", "value": 20 if DOMAIN == "thermis" else 60},
        blocking=True,
        return_response=True,
    )
    assert result == {"sent": False, "blocked": "shadow"}
    assert calls == []
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_supplier_tariff_interval_and_unbounded_price(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    now = dt_util.utcnow()
    key = "gas_price" if DOMAIN == "thermis" else "electricity_price"
    c.settings[key] = "sensor.example_price"
    unit = "€/m³" if DOMAIN == "thermis" else "€/kWh"
    begin = now - timedelta(minutes=10)
    end = begin + timedelta(hours=1)
    forecast = (
        [{"start_date": begin.isoformat(), "end_date": end.isoformat()}]
        if DOMAIN == "thermis"
        else [
            {"start_date": begin.isoformat(), "electricity_price": 4000000},
            {"start_date": end.isoformat(), "electricity_price": 5000000},
        ]
    )
    hass.states.async_set("sensor.example_price", "0.4", {"unit_of_measurement": unit, "forecast": forecast})
    tariff = c.tariff(dt_util.utcnow())
    assert len(tariff) == 1
    assert tariff[0].start == begin and tariff[0].end == end
    assert tariff[0].unit_price == 0.4
    hass.states.async_set("sensor.example_price", "0.4", {"unit_of_measurement": unit})
    assert c.tariff(now) == []
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_notification_preview_and_delivery(hass, hass_ws_client, hass_access_token, hass_read_only_access_token):
    entry = await setup(hass)
    calls = []

    async def notify(call):
        calls.append(call.data)

    hass.services.async_register("notify", "mobile_app_example", notify)
    admin = await hass_ws_client(hass, hass_access_token)
    read = {"id": 1, "type": DOMAIN + "/read", "entry_id": entry.entry_id, "view": "settings"}
    await admin.send_json(read)
    settings = (await admin.receive_json())["result"]
    send = {**read, "type": DOMAIN + "/mutate"}
    del send["view"]
    send.update(id=2, action="test_notification", data={"service": "notify.mobile_app_example"})

    viewer = await hass_ws_client(hass, hass_read_only_access_token)
    await viewer.send_json(send)
    assert not (await viewer.receive_json())["success"]
    assert calls == []

    await admin.send_json(send)
    assert (await admin.receive_json())["success"]
    assert calls == [settings["notification_example"]]
    for line in ("Gemeten temperatuur", "Thermostaat ingesteld", "Advies Thermis", "Reden", "Simulatie"):
        assert line in calls[0]["message"]

    await admin.send_json({**send, "id": 3, "data": {"service": "notify.mobile_app_missing"}})
    assert not (await admin.receive_json())["success"]
    await admin.send_json({**read, "id": 4})
    assert (await admin.receive_json())["result"]["settings"] == settings["settings"]
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_local_decision_log_records_changes_without_export(hass):
    entry = await setup(hass)
    coordinator = entry.runtime_data
    history = coordinator.decision_history
    history.clear()
    zone = {
        "id": "test",
        "decision": {"actual": 10, "desired": 10, "reason": "shadow", "blocked": "shadow"},
        "policy_decision": {"desired": 20, "reason": "comfort"},
    }
    data = {"zones": [zone], "mode": "shadow"}
    now = dt_util.utcnow()
    assert not coordinator.settings["decision_log_enabled"]
    coordinator.record_local_decisions(data, now)
    coordinator.record_local_decisions(data, now)
    assert len(history) == 1
    assert history[0]["advice"] == 20
    assert history[0]["proposed"] == 10
    zone["decision"]["blocked"] = "manual_hold"
    coordinator.record_local_decisions(data, now)
    assert len(history) == 2
    assert coordinator.snapshot()["decision_history"][-1]["blocked"] == "manual_hold"
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_learning_period_survives_reload_after_source_change(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    before = len(c.observations)
    hass.states.async_set("sensor.other_temperature", "20", {"unit_of_measurement": "°C"})
    await c.set_settings({"zones": [{**c.settings["zones"][0], "temperature": "sensor.other_temperature"}]})
    start = c.data["zones"][0]["learning_start"]
    assert start["reason"] == "sources_changed"
    assert c.data["zones"][0]["temperature"] == 20
    assert len(c.observations) > before
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert await hass.config_entries.async_setup(entry.entry_id)
    assert entry.runtime_data.data["zones"][0]["learning_start"] == start
    assert await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_accept_in_shadow_cannot_change_thermostat(hass, hass_ws_client, hass_access_token):
    entry = await setup(hass)
    c = entry.runtime_data
    before = hass.states.get("climate.example")
    client = await hass_ws_client(hass, hass_access_token)
    action = {
        "id": 1,
        "type": DOMAIN + "/mutate",
        "entry_id": entry.entry_id,
        "action": "simulate_advice",
        "data": {"zone": "living", "value": c.data["zones"][0]["decision"]["desired"]},
    }
    await client.send_json(action)
    result = await client.receive_json()
    assert result["result"] == {"sent": False, "blocked": "simulation"}
    assert hass.states.get("climate.example") == before and not c.overrides and not c.gate.armed
    await client.send_json({**action, "id": 2, "data": {"zone": "living", "value": 99}})
    assert not (await client.receive_json())["success"]
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_maintenance_tracks_only_configured_sources_and_recovery(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    now = dt_util.utcnow()
    entity = "sensor.example_temperature"
    then = now.timestamp() - 86400
    c.quality.observe(entity, "temperature", None, then, then)
    c.quality.tracks[entity]["missing_since"] = then
    c.quality.tracks["sensor.retired"] = {"missing_since": then}
    alerts = c.maintenance_report(c.data["zones"], now, {})
    assert [a["entity"] for a in alerts if a["code"] == "sustained_source_outage"] == [entity]
    c.quality.observe(entity, "temperature", 19, now.timestamp(), now.timestamp())
    assert any(a.get("recovered") == now.timestamp() for a in c.maintenance_report(c.data["zones"], now, {}))
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_external_note_is_separate_from_authority_and_learning(hass, hass_ws_client, hass_access_token, hass_read_only_access_token):
    entry = await setup(hass)
    c = entry.runtime_data
    before = c.learning_context
    client = await hass_ws_client(hass, hass_access_token)
    viewer = await hass_ws_client(hass, hass_read_only_access_token)
    action = {
        "id": 1,
        "type": DOMAIN + "/mutate",
        "entry_id": entry.entry_id,
        "action": "external_note",
        "data": {"actuator": "climate.example", "note": "Example"},
    }
    await viewer.send_json(action)
    assert not (await viewer.receive_json())["success"]
    assert c.external_notes == {}
    await client.send_json(action)
    assert (await client.receive_json())["success"]
    assert c.snapshot()["external_notes"]["climate.example"]["text"] == "Example"
    assert c.mode == "shadow" and not c.gate.armed and c.learning_context == before
    assert not c.action_audit
    await hass.config_entries.async_unload(entry.entry_id)


def test_empty_week_needs_all_days():
    from types import SimpleNamespace

    from custom_components.thermis.external_control import DAYS, schedule_status

    state = SimpleNamespace(state="0", attributes={k: [] for k in DAYS})
    assert schedule_status(state) == "empty"
    del state.attributes["mon"]
    assert schedule_status(state) == "unknown"
    state.attributes["mon"] = [{"time": "10:00"}]
    assert schedule_status(state) == "active"
    state.state = "unavailable"
    assert schedule_status(state) == "unknown"


@pytest.mark.asyncio
async def test_device_report_uses_same_nest_and_fails_closed_offline(hass):
    from homeassistant.helpers import device_registry as dr
    from homeassistant.helpers import entity_registry as er

    from custom_components.thermis.external_control import DAYS, device_report

    entry = await setup(hass)
    registry = er.async_get(hass)
    device = dr.async_get(hass).async_get_or_create(config_entry_id=entry.entry_id, identifiers={("mqtt", "test_device")})
    for domain, key in (("climate", "thermostat"), ("switch", "auto_away_enable"), ("sensor", "heating_times")):
        registry.async_get_or_create(domain, "mqtt", "sample_" + key, suggested_object_id="nestlocal_example_" + key, device_id=device.id)
    target = "climate.nestlocal_example_thermostat"
    registry.async_update_entity_options(target, "conversation", {"should_expose": True})
    hass.states.async_set(target, "off", {"preset_mode": "none"})
    hass.states.async_set("switch.nestlocal_example_auto_away_enable", "off")
    hass.states.async_set("sensor.nestlocal_example_heating_times", "0", {key: [] for key in DAYS})
    hass.states.async_set("sensor.nestlocal_retired_heating_times", "1", {"mon": [120]})
    report = device_report(hass, target)
    assert report["nest"]["schedule"] == "empty"
    assert report["nest"]["flags"]["auto_away_enable"] == "off"
    assert report["nest"]["flags"]["learning_mode"] == "unknown"
    assert report["exposed"] == ["conversation"]
    hass.states.async_set(target, "unavailable")
    assert device_report(hass, target)["nest"]["schedule"] == "unknown"
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_thermostat_swap_keeps_training_and_forecasts_across_reload(hass):
    from custom_components.thermis.setup_view import settings_impact

    entry = await setup(hass)
    c = entry.runtime_data
    original = c.learning_context
    first = dict(c.observations[0])
    now = dt_util.utcnow().timestamp()
    prediction = {"zone": "living", "metric": "temperature", "issued": now, "at": now + 3600, "value": 21, "low": 20, "high": 22}
    c.forecast_records.append(prediction)
    hass.states.async_set("climate.new", "heat", {"temperature": 19, "current_temperature": 18})
    change = {"zones": [{**c.settings["zones"][0], "actuator": "climate.new"}]}
    assert "learning_context_changed" not in settings_impact(c.settings, change)["effects"]
    await c.set_settings(change)
    assert c.learning_context == original and prediction in c.forecast_records and first in c.observations
    assert c.mode == "shadow" and not c.gate.armed
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert await hass.config_entries.async_setup(entry.entry_id)
    c = entry.runtime_data
    assert c.settings["zones"][0]["actuator"] == "climate.new"
    await c.set_settings({"mode": "shadow"})
    assert c.learning_context == original and prediction in c.forecast_records and first in c.observations
    change = {"zones": [{**c.settings["zones"][0], "temperature": "sensor.other_temperature", "actuator": "climate.example"}]}
    assert "learning_context_changed" in settings_impact(c.settings, change)["effects"]
    await c.set_settings(change)
    assert c.learning_context != original and prediction not in c.forecast_records
    assert await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_backfill_preview_commit_and_reload(hass, hass_ws_client, hass_access_token, hass_read_only_access_token):
    entry = await setup(hass)
    c = entry.runtime_data
    await c.set_settings({"gas_meter": "sensor.gas"})
    row = {"start": "2024-01-01T00:00:00Z", "end": "2024-01-01T01:00:00Z", "amount": 0.01, "quality": "reconstructed_hourly"}
    payload = {"meter": "sensor.gas", "rows": [row]}
    request = {"type": DOMAIN + "/mutate", "entry_id": entry.entry_id, "action": "gas_backfill"}
    reader = await hass_ws_client(hass, hass_read_only_access_token)
    await reader.send_json({**request, "id": 1, "data": {**payload, "apply": True}})
    assert not (await reader.receive_json())["success"]
    admin = await hass_ws_client(hass, hass_access_token)
    await admin.send_json({**request, "id": 1, "data": payload})
    assert (await admin.receive_json())["result"]["additions"] == 1
    assert not c.records
    await admin.send_json({**request, "id": 2, "data": {**payload, "apply": True}})
    assert (await admin.receive_json())["result"]["total_records"] == 1
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert await hass.config_entries.async_setup(entry.entry_id)
    assert entry.runtime_data.records[0]["amount"] == 0.01
    assert await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_gas_history_survives_reload_above_old_capacity(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    anchor = dt_util.utcnow() - timedelta(days=100)
    for index in range(20001):
        at = anchor + timedelta(minutes=index)
        start = at.isoformat()
        end = (at + timedelta(minutes=1)).isoformat()
        c.records.append({"id": start, "start": start, "end": end, "amount": 0.0, "cost": None, "quality": "measured"})
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert await hass.config_entries.async_setup(entry.entry_id)
    assert entry.runtime_data.records == c.records
    assert len(entry.runtime_data.records) == 20001
    assert await hass.config_entries.async_unload(entry.entry_id)
