from datetime import timedelta
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

import pytest
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from custom_components.thermis.const import DOMAIN
from custom_components.thermis.dates import normalize_dates

from .test_integration import setup


@pytest.fixture(autouse=True)
def custom(enable_custom_integrations):
    pass


async def test_three_sources_quorum_age_and_recovery(hass, freezer):
    entry = await setup(hass)
    c = entry.runtime_data
    now = dt_util.utcnow()
    zone = {"id": "bath", "temperature_sources": ["sensor.a", "sensor.b", "sensor.c"], "minimum_sources": 2}
    for name, value in [("a", 19), ("b", 20), ("c", 24)]:
        hass.states.async_set("sensor." + name, str(value), {"unit_of_measurement": "°C"})
    sample = c.zone_sample(zone, now, "temperature")
    assert sample["value"] == 19.5
    assert sample["peak"] == 24 and sample["valid_sources"] == 2
    assert "source_outlier" in sample["sources"][2]["flags"]
    freezer.move_to(now + timedelta(minutes=31))
    for name, value in [("a", 19), ("b", 21)]:
        hass.states.async_set("sensor." + name, str(value), {"unit_of_measurement": "°C"})
    sample = c.zone_sample(zone, dt_util.utcnow(), "temperature")
    assert sample["value"] == 20 and sample["valid_sources"] == 2
    assert sample["sources"][2]["included"] is False
    assert any(i["code"] == "source_stale" and i["age_seconds"] >= 1860 for i in c.issues)
    hass.states.async_set("sensor.b", "unavailable", {"unit_of_measurement": "°C"})
    assert c.zone_sample(zone, dt_util.utcnow(), "temperature")["value"] is None
    zone["source_max_age"] = {"sensor.c": 3600}
    assert c.zone_sample(zone, dt_util.utcnow(), "temperature")["value"] == 21.5
    await hass.config_entries.async_unload(entry.entry_id)


async def test_simulation_skip_expiry_and_replay_never_send(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    with patch("homeassistant.core.ServiceRegistry.async_call", new_callable=AsyncMock) as physical:
        proposal = await c.create_proposal("living", simulation=True)
        assert (await c.respond(proposal["id"], "accept"))["blocked"] == "simulation"
        with pytest.raises(HomeAssistantError, match="proposal_expired"):
            await c.respond(proposal["id"], "accept")
        proposal = await c.create_proposal("living", simulation=True)
        assert (await c.respond(proposal["id"], "skip"))["blocked"] == "skipped"
        proposal = await c.create_proposal("living", simulation=True)
        proposal["expires"] = 0
        with pytest.raises(HomeAssistantError, match="proposal_expired"):
            await c.respond(proposal["id"], "accept")
        physical.assert_not_awaited()
    await hass.config_entries.async_unload(entry.entry_id)


async def test_actionable_control_requires_choice_and_rechecks_sources(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    hass.states.async_set("climate.example", "heat", {"temperature": 17, "min_temp": 7, "max_temp": 30})
    hass.states.async_set("sensor.example_humidity", "85", {"unit_of_measurement": "%"})
    await hass.async_block_till_done()
    c.manual_holds.clear()  # Fixture setup complete; deliberate manual changes are covered separately.
    await c.async_refresh()
    calls = []

    async def physical(call):
        calls.append(call.data)

    await hass.async_block_till_done()
    c.manual_holds.clear()
    hass.services.async_register(
        "climate" if DOMAIN == "thermis" else "fan", "set_temperature" if DOMAIN == "thermis" else "set_percentage", physical
    )
    await c.set_control("with_notifications")
    assert calls == []
    proposal = await c.create_proposal("living")
    result = await c.respond(proposal["id"], "accept")
    assert result["sent"] and len(calls) == 1
    with pytest.raises(HomeAssistantError, match="proposal_expired"):
        await c.respond(proposal["id"], "accept")
    # A different proposal must not use a source that became unavailable.
    c.last_actions.clear()
    proposal = await c.create_proposal("living")
    hass.states.async_set("sensor.example_temperature", "unavailable", {"unit_of_measurement": "°C"})
    hass.states.async_set("sensor.example_humidity", "unavailable", {"unit_of_measurement": "%"})
    try:
        result = await c.respond(proposal["id"], "accept")
        assert result["sent"] is False
    except HomeAssistantError as err:
        assert str(err) in ("proposal_changed", "proposal_expired")
    assert len(calls) == 1
    await c.set_settings({"mode": "automatic"})
    assert not c.gate.armed and c.control == "shadow" and not c.proposals
    await hass.config_entries.async_unload(entry.entry_id)


async def test_automatic_control_and_revocation(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    hass.states.async_set("climate.example", "heat", {"temperature": 10, "min_temp": 7, "max_temp": 30})
    hass.states.async_set("sensor.example_humidity", "85", {"unit_of_measurement": "%"})
    calls = []

    async def physical(call):
        calls.append(call.data)

    await hass.async_block_till_done()
    c.manual_holds.clear()
    hass.services.async_register(
        "climate" if DOMAIN == "thermis" else "fan", "set_temperature" if DOMAIN == "thermis" else "set_percentage", physical
    )
    await c.set_control("without_notifications")
    assert len(calls) == 1, (c.data["zones"][0]["decision"], c.mode, c.gate.armed, list(c.events)[-5:])
    await c.async_refresh()
    assert len(calls) == 1  # minimum switching interval
    await c.set_control("shadow")
    c.last_actions.clear()
    await c.async_refresh()
    assert len(calls) == 1 and not c.gate.armed
    await hass.config_entries.async_unload(entry.entry_id)


async def test_zephyr_in_process_view_and_missing_source(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    c.settings["electricity_price_source"] = "zephyr"
    now = dt_util.utcnow()
    start = now - timedelta(minutes=1)
    view = {"quarters": [{"start": start.isoformat(), "buy": 0.45678, "indicative": False}]}
    loaded = SimpleNamespace(runtime_data=SimpleNamespace(planner=SimpleNamespace(view=lambda: view)))
    with patch.object(hass.config_entries, "async_loaded_entries", return_value=[loaded]):
        c.read_zephyr_prices(now)
    assert c.electricity_tariffs[0].unit_price == 0.45678
    if DOMAIN == "aeris":
        assert c.tariff(now)[0].unit_price == 0.45678
    with patch.object(hass.config_entries, "async_loaded_entries", return_value=[]):
        c.read_zephyr_prices(now)
    assert c.electricity_tariffs == []
    assert any(i["code"] == "zephyr_not_loaded_or_ambiguous" for i in c.issues)
    await hass.config_entries.async_unload(entry.entry_id)


async def test_phone_notification_contains_single_use_actions(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    calls = []

    async def notify(call):
        calls.append(call.data)

    hass.services.async_register("notify", "mobile_app_example", notify)
    c.settings["notification_service"] = "notify.mobile_app_example"
    proposal = await c.create_proposal("living", simulation=True)
    assert len(calls) == 1
    assert calls[0]["data"]["actions"][1]["action"].endswith(proposal["id"] + ":accept")
    assert calls[0]["data"]["actions"][1]["title"] == "Simuleren"
    await hass.config_entries.async_unload(entry.entry_id)


def test_datetime_ha_zone_dst_and_clear():
    from zoneinfo import ZoneInfo

    with patch.object(dt_util, "get_default_time_zone", return_value=ZoneInfo("Europe/Amsterdam")):
        assert normalize_dates({"vacation_start": "2026-12-20T08:00"})["vacation_start"] == "2026-12-20T07:00:00+00:00"
        for wall in ("2026-03-29T02:30", "2026-10-25T02:30"):
            with pytest.raises(HomeAssistantError, match="invalid_local_datetime"):
                normalize_dates({"vacation_start": wall})
        assert normalize_dates({"vacation_start": ""})["vacation_start"] == ""


async def test_shadow_advice_sends_once_and_rejects_changed_target(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    notify = AsyncMock()
    hass.services.async_register("notify", "mobile_app_test", notify)
    c.settings.update(shadow_notifications=True, notification_service="notify.mobile_app_test")
    zone = {**c.data["zones"][0], "decision": {"actual": 19, "desired": 20, "blocked": "competing_controller"}}
    data = {**c.data, "zones": [zone]}

    with patch.object(c, "_request_locked", new_callable=AsyncMock) as request:
        await c.process_control(data)
        await c.process_control({**data, "timestamp": data["timestamp"] + 3600})
        notify.assert_awaited_once()
        proposal = next(iter(c.proposals.values()))
        assert proposal["delivery"] == "phone_service_accepted"
        assert not c.practice

        async def changed():
            fresh = {**zone, "decision": {**zone["decision"], "desired": proposal["value"] + 1}}
            c.data = {**data, "zones": [fresh]}

        with patch.object(c, "async_request_refresh", side_effect=changed), pytest.raises(HomeAssistantError, match="proposal_changed"):
            await c.respond(proposal["id"], "accept")
        request.assert_not_awaited()
        assert c.gate.armed is False


async def test_shadow_advice_accept_sends_once_without_arming(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    await c.async_refresh()
    calls = []

    async def physical(call):
        calls.append(call.data)

    hass.services.async_register("climate", "set_temperature", physical)
    proposal = await c.create_proposal("living", simulation=True, automatic_preview=True)
    result = await c.respond(proposal["id"], "accept", via="phone")
    assert result["sent"], result
    assert len(calls) == 1
    assert calls[0]["temperature"] == proposal["value"]
    assert c.control == "shadow" and c.mode == "shadow" and not c.gate.armed
    with pytest.raises(HomeAssistantError, match="proposal_expired"):
        await c.respond(proposal["id"], "accept", via="phone")
    assert not (await c.request("living", proposal["value"]))["sent"]
    assert len(calls) == 1
    await hass.config_entries.async_unload(entry.entry_id)


async def test_shadow_advice_skip_never_dispatches(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    proposal = await c.create_proposal("living", simulation=True, automatic_preview=True)
    with patch.object(c, "_request_locked", new_callable=AsyncMock) as send:
        assert (await c.respond(proposal["id"], "skip"))["blocked"] == "skipped"
        send.assert_not_awaited()
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.parametrize("blocker", ["open_window", "manual_control", "competing_controller", "sensor_unavailable_or_stale"])
async def test_manual_shadow_keeps_safety_blockers(hass, blocker):
    entry = await setup(hass)
    c = entry.runtime_data
    with patch.object(c, "async_request_refresh", new_callable=AsyncMock):
        c.data["zones"][0]["decision"]["blocked"] = blocker
        proposal = await c.create_proposal("living", simulation=True, automatic_preview=True)
        with patch("homeassistant.core.ServiceRegistry.async_call", new_callable=AsyncMock) as send:
            result = await c.respond(proposal["id"], "accept")
            assert not result["sent"]
            send.assert_not_awaited()
    assert not c.gate.armed and c.control == "shadow"
    await hass.config_entries.async_unload(entry.entry_id)


async def test_phone_advice_payload_and_execution_receipt(hass):
    from homeassistant.core import Context
    from pytest_homeassistant_custom_component.common import MockUser

    entry = await setup(hass)
    c = entry.runtime_data
    notifications, commands = [], []

    async def notify(call):
        notifications.append(call.data)

    async def physical(call):
        commands.append(call.data)

    hass.services.async_register("notify", "mobile_app_test", notify)
    hass.services.async_register("climate", "set_temperature", physical)
    c.settings["notification_service"] = "notify.mobile_app_test"
    await c.create_proposal("living", simulation=True, automatic_preview=True)
    message = notifications[0]["message"]
    assert all(
        label in message
        for label in ("Gemeten temperatuur:", "Thermostaat ingesteld:", "Advies Thermis:", "Simulatiemodus blijft aan", "Geldig tot:")
    )
    actions = notifications[0]["data"]["actions"]
    assert [a["title"] for a in actions] == ["Negeren", "Advies volgen"]
    non_admin = MockUser(is_owner=False).add_to_hass(hass)
    hass.bus.async_fire("mobile_app_notification_action", {"action": actions[1]["action"]}, context=Context(user_id=non_admin.id))
    await hass.async_block_till_done()
    assert not commands and len(notifications) == 1
    user = MockUser(is_owner=True).add_to_hass(hass)
    hass.bus.async_fire("mobile_app_notification_action", {"action": actions[1]["action"]}, context=Context(user_id=user.id))
    await hass.async_block_till_done()
    assert len(commands) == 1
    assert notifications[-1]["message"] == "✅ Advies naar de thermostaat verstuurd."
    assert not c.gate.armed and c.control == "shadow"
    await hass.config_entries.async_unload(entry.entry_id)
