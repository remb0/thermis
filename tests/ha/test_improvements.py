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


async def test_shadow_advice_sends_once_and_requires_explicit_one_shot_approval(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    notify = AsyncMock()
    hass.services.async_register("notify", "mobile_app_test", notify)
    c.settings.update(shadow_notifications=True, notification_service="notify.mobile_app_test")
    zone = {**c.data["zones"][0], "decision": {"actual": 19, "desired": 20, "blocked": "competing_controller"}}
    data = {**c.data, "zones": [zone]}

    with patch.object(
        c, "_request_locked", new_callable=AsyncMock, return_value={"sent": False, "blocked": "competing_controller"}
    ) as request:
        await c.process_control(data)
        await c.process_control({**data, "timestamp": data["timestamp"] + 3600})
        notify.assert_awaited_once()
        proposal = next(iter(c.proposals.values()))
        assert proposal["delivery"] == "phone_service_accepted"
        assert not c.practice
        actions = notify.call_args.args[0].data["data"]["actions"]
        assert [action["title"] for action in actions] == ["Negeren", "Toepassen"]
        assert "Huidige instelling: 19" in notify.call_args.args[0].data["message"]
        with patch.object(c, "async_request_refresh", new_callable=AsyncMock):
            c.data = data
            assert (await c.respond(proposal["id"], "accept"))["blocked"] == "competing_controller"
        request.assert_awaited_once_with("living", 20, approved=True, one_shot=True)
        assert c.gate.armed is False


async def test_shadow_apply_sends_once_without_arming_and_skip_never_sends(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    hass.states.async_set("climate.example", "heat", {"temperature": 17, "min_temp": 7, "max_temp": 30})
    await hass.async_block_till_done()
    c.manual_holds.clear()
    await c.async_refresh()
    calls = []

    async def physical(call):
        calls.append(call.data)

    hass.services.async_register("climate", "set_temperature", physical)
    proposal = await c.create_proposal("living", simulation=True, automatic_preview=True)
    assert (await c.respond(proposal["id"], "skip"))["blocked"] == "skipped"
    assert not calls
    proposal = await c.create_proposal("living", simulation=True, automatic_preview=True)
    assert (await c.respond(proposal["id"], "accept", via="phone"))["sent"]
    assert len(calls) == 1
    assert c.mode == c.control == "shadow" and not c.gate.armed
    with pytest.raises(HomeAssistantError, match="proposal_expired"):
        await c.respond(proposal["id"], "accept")
    assert len(calls) == 1
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.parametrize("blocker", ["expired", "changed", "missing_source", "excluded", "conflict", "interval", "window"])
async def test_shadow_apply_rechecks_safety_before_sending(hass, blocker):
    entry = await setup(hass)
    c = entry.runtime_data
    await hass.async_block_till_done()
    c.manual_holds.clear()
    await c.async_refresh()
    proposal = await c.create_proposal("living", simulation=True, automatic_preview=True)
    if blocker == "expired":
        proposal["expires"] = 0
    elif blocker == "changed":
        proposal["value"] += 1
    elif blocker == "missing_source":
        hass.states.async_set("sensor.example_temperature", "unavailable")
    elif blocker == "excluded":
        c.settings["ignored_zones"] = ["living"]
    elif blocker == "conflict":
        c.settings["zones"][0]["external_controller"] = "other"
    elif blocker == "interval":
        c.last_actions["living"] = dt_util.utcnow()
    elif blocker == "window":
        c.settings["zones"][0]["window"] = "binary_sensor.window"
        hass.states.async_set("binary_sensor.window", "on")
    with patch("homeassistant.core.ServiceRegistry.async_call", new_callable=AsyncMock) as physical:
        try:
            result = await c.respond(proposal["id"], "accept", via="phone")
            assert result["sent"] is False
        except HomeAssistantError as err:
            assert str(err) in ("proposal_expired", "proposal_changed")
        physical.assert_not_awaited()
    assert c.mode == c.control == "shadow" and not c.gate.armed
    await hass.config_entries.async_unload(entry.entry_id)


async def test_phone_action_requires_admin_and_reports_result(hass):
    from homeassistant.core import Context

    entry = await setup(hass)
    c = entry.runtime_data
    notify = AsyncMock()
    hass.services.async_register("notify", "mobile_app_test", notify)
    c.settings["notification_service"] = "notify.mobile_app_test"
    proposal = await c.create_proposal("living", simulation=True, automatic_preview=True)
    action = f"thermis:{entry.entry_id}:{proposal['id']}:accept"
    with patch.object(c, "respond", new_callable=AsyncMock, return_value={"sent": True, "blocked": None}) as respond:
        hass.bus.async_fire("mobile_app_notification_action", {"action": action})
        await hass.async_block_till_done()
        respond.assert_not_awaited()
        assert proposal["id"] in c.proposals
        user = SimpleNamespace(is_admin=True)
        with patch.object(hass.auth, "async_get_user", new_callable=AsyncMock, return_value=user):
            hass.bus.async_fire("mobile_app_notification_action", {"action": action}, context=Context(user_id="admin"))
            await hass.async_block_till_done()
        respond.assert_awaited_once_with(proposal["id"], "accept", via="phone")
        feedback = notify.call_args.args[0].data
        assert "Opdracht verstuurd" in feedback["message"]
        assert "Thermis blijft in simulatie" in feedback["message"]
        assert "actions" not in feedback["data"]
    await hass.config_entries.async_unload(entry.entry_id)
