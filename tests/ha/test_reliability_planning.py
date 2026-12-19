import asyncio
from datetime import timedelta
from types import SimpleNamespace

import pytest
from homeassistant.core import Context
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockUser

from custom_components.thermis.conflicts import ownership_report
from custom_components.thermis.const import DOMAIN
from custom_components.thermis.setup_view import settings_impact

from .test_integration import setup


@pytest.fixture(autouse=True)
def custom(enable_custom_integrations):
    pass


async def test_manual_changes_hold_the_zone_and_expire_without_writing(hass, freezer):
    entry = await setup(hass)
    c = entry.runtime_data
    entity = "climate.example" if DOMAIN == "thermis" else "fan.example"
    state = "heat" if DOMAIN == "thermis" else "on"
    attributes = {"temperature": 22, "min_temp": 7, "max_temp": 30} if DOMAIN == "thermis" else {"percentage": 60}
    hass.states.async_set(entity, state, attributes, context=Context(user_id="example_user"))
    await hass.async_block_till_done()
    hold = c.manual_holds["living"]
    assert hold["source"] == "manual_user"
    await c.async_refresh()
    assert c.data["zones"][0]["decision"]["blocked"] == "manual_control"
    assert not (await c.request("living", hold["value"]))["sent"]
    freezer.move_to(dt_util.utcnow() + timedelta(minutes=121))
    assert c.hold_for("living", dt_util.utcnow()) is None
    await hass.config_entries.async_unload(entry.entry_id)


async def test_own_service_context_confirms_command_without_manual_pause(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    calls = []
    entity = "climate.example" if DOMAIN == "thermis" else "fan.example"

    async def physical(call):
        calls.append(call)
        attrs = (
            {"temperature": call.data["temperature"], "min_temp": 7, "max_temp": 30}
            if DOMAIN == "thermis"
            else {"percentage": call.data["percentage"]}
        )
        hass.states.async_set(entity, "heat" if DOMAIN == "thermis" else "on", attrs, context=call.context)

    hass.services.async_register(
        "climate" if DOMAIN == "thermis" else "fan", "set_temperature" if DOMAIN == "thermis" else "set_percentage", physical
    )
    c.mode = "automatic"
    c.control = "without_notifications"
    c.gate.armed = True
    value = c.data["zones"][0]["decision"]["desired"]
    result = await asyncio.gather(c.request("living", value), c.request("living", value))
    await hass.async_block_till_done()
    c.confirm_actions(dt_util.utcnow())
    assert sum(r["sent"] for r in result) == 1 and len(calls) == 1
    assert not c.manual_holds and c.action_audit[-1]["status"] == "confirmed"
    await hass.config_entries.async_unload(entry.entry_id)


async def test_dynamic_targets_and_groups_show_owners_but_read_only_mentions_do_not(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    zone = c.settings["zones"][0]
    target = zone["actuator"]
    config = {"triggers": [{"entity_id": target}], "actions": [{"action": "notify.example", "data": {"message": target}}]}
    hass.data["automation"] = SimpleNamespace(get_entity=lambda _: SimpleNamespace(raw_config=config))
    hass.states.async_set("automation.example", "on")
    assert not (await ownership_report(hass, target, zone))["owners"]
    config["actions"] = [{"action": "{{ 'notify.' ~ notify_target }}", "data": {"message": target}}]
    assert not (await ownership_report(hass, target, zone))["uncertain"]
    config["actions"] = [{"action": "{{ chosen_service }}", "data": {"entity_id": target}}]
    assert "automation.example" in (await ownership_report(hass, target, zone))["uncertain"]
    report = await ownership_report(hass, target, zone)
    reviews = {"automation.example": {"signature": report["signatures"]["automation.example"], "choice": "read"}}
    assert not (await ownership_report(hass, target, zone, reviews))["uncertain"]
    config["actions"] = [{"action": target.split(".")[0] + ".turn_on", "target": {"entity_id": "{{ states('input_text.target') }}"}}]
    assert "automation.example" in (await ownership_report(hass, target, zone))["uncertain"]
    assert (await ownership_report(hass, target, zone, reviews))["uncertain"]
    hass.states.async_set("group.room", "on", {"entity_id": [target]})
    config["actions"] = [{"action": "homeassistant.turn_on", "target": {"entity_id": "group.room"}}]
    assert "automation.example" in (await ownership_report(hass, target, zone))["owners"]
    assert (await ownership_report(hass, target, {**zone, "external_controller": "node_red"}))["blocked"]
    await hass.config_entries.async_unload(entry.entry_id)


async def test_settings_preview_is_read_only_and_marks_relearning(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    before = dict(c.settings)
    result = settings_impact(c.settings, {"zones": [{**c.settings["zones"][0], "name": "New display name"}]})
    assert result["physical_commands"] == 0 and "authority_revoked" in result["effects"]
    assert c.settings == before and not c.gate.armed
    await hass.config_entries.async_unload(entry.entry_id)


async def test_phone_simulation_requires_admin_context_and_records_phone_response(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    proposal = await c.create_proposal("living", simulation=True)
    action = f"{DOMAIN}:{entry.entry_id}:{proposal['id']}:accept"
    hass.bus.async_fire("mobile_app_notification_action", {"action": action}, context=Context())
    await hass.async_block_till_done()
    assert proposal["id"] in c.proposals
    user = MockUser(is_owner=True).add_to_hass(hass)
    hass.bus.async_fire("mobile_app_notification_action", {"action": action}, context=Context(user_id=user.id))
    await hass.async_block_till_done()
    assert c.practice["accepted"]["via"] == "phone" and not c.gate.armed
    assert not any(e["code"] == "action_sent" for e in c.events)
    await hass.config_entries.async_unload(entry.entry_id)


async def test_water_units_shower_status_and_daily_counter_are_read_only(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    hass.states.async_set("sensor.water_test", "1.25", {"unit_of_measurement": "m³"})
    hass.states.async_set("sensor.flow_test", "0.6", {"unit_of_measurement": "m³/h"})
    assert c.read("sensor.water_test", dt_util.utcnow(), "water_meter") == 1250
    assert c.read("sensor.flow_test", dt_util.utcnow(), "water_flow") == 10
    if DOMAIN == "aeris":
        hass.states.async_set("sensor.status_test", "Nadrogen")
        await c.set_settings(
            {
                "water_meter": "sensor.water_test",
                "water_flow": "sensor.flow_test",
                "water_today": "sensor.water_test",
                "shower_status": "sensor.status_test",
            }
        )
        assert c.data["water"]["today_liters"] == 1250 and c.data["water"]["status"] == "Nadrogen"
        assert c.data["history"][-1]["water_flow"] == 10
    await hass.config_entries.async_unload(entry.entry_id)
