from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

import pytest
from homeassistant.exceptions import HomeAssistantError

from custom_components.thermis.core.decision_log import DecisionLog

from .test_integration import setup


@pytest.fixture(autouse=True)
def custom(enable_custom_integrations):
    pass


@pytest.mark.asyncio
async def test_audit_preflight_never_sends_or_changes_authority(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    value = c.data["zones"][0]["decision"]["desired"]
    with patch("homeassistant.core.ServiceRegistry.async_call", new_callable=AsyncMock) as send:
        result = await c._request_locked("living", value, snapshot=c.data, dry_run=True)
        assert result["sent"] is False and result["would_send"] is True
        send.assert_not_awaited()
    assert not c.gate.armed and c.mode == "shadow" and c.action_audit == []
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_shadow_row_is_durable_and_includes_unmasked_policy_and_sources(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    c.settings.update(decision_log_enabled=True, decision_sheets_entry="example", decision_sheet_tab="Evidence")
    c.decision_checked = 10**20
    await c.async_refresh()
    row = c.decision_log.data["rows"][0]["row"]
    assert row["modus"] == "shadow" and row["fysieke_opdracht_door_dit_log"] is False
    assert row["regeladvies"] != "" and "sensor.example" in row["bronmetingen"]
    await c.flush_on_stop()
    from custom_components.thermis.coordinator import Coordinator

    restored = Coordinator(hass, entry)
    await restored.restore()
    assert restored.decision_log.data["rows"][0]["row"]["record_id"] == row["record_id"]
    assert not restored.gate.armed
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_ambiguous_sheet_append_is_reconciled_without_resending(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    c.settings.update(decision_log_enabled=True, decision_sheets_entry="example", decision_sheet_tab="Evidence")
    c.decision_log = DecisionLog()
    c.decision_log.add({"record_id": "row-example"}, {"entry": "example", "tab": "Evidence"}, "living", "hash", 1000)
    target = SimpleNamespace(domain="google_sheets", runtime_data=SimpleNamespace(async_ensure_token_valid=AsyncMock()))

    async def executor(func, *args):
        return "https://docs.google.com/spreadsheets/d/example/edit#gid=1"

    with (
        patch.object(hass.config_entries, "async_get_entry", return_value=target),
        patch.object(hass, "async_add_executor_job", new_callable=AsyncMock, side_effect=executor),
        patch("homeassistant.core.ServiceRegistry.has_service", return_value=True),
        patch(
            "homeassistant.core.ServiceRegistry.async_call",
            new_callable=AsyncMock,
            side_effect=[{"range": []}, HomeAssistantError("unknown append result"), {"range": [["row-example"]]}],
        ) as send,
    ):
        await c.deliver_decisions()
        assert c.decision_log.data["rows"][0]["status"] == "inflight"
        await c.deliver_decisions()
        assert c.decision_log.data["rows"][0]["status"] == "sent"
        assert sum(call.args[:2] == ("google_sheets", "append_sheet") for call in send.await_args_list) == 1
    assert not c.gate.armed
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_person_motion_and_office_expectation_appear_separately(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    hass.states.async_set("person.example", "Office")
    hass.states.async_set("binary_sensor.indoor", "on")
    await c.set_settings(
        {
            "presence": "person.example",
            "presence_strategy": "person_with_motion",
            "presence_motion_sources": ["binary_sensor.indoor"],
            "office_schedule_enabled": True,
        }
    )
    assert c.data["presence_status"]["person_home"] is False and c.data["presence"] is True
    assert c.settings["office_days"] == ["tue", "thu"]
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_manual_hold_does_not_hide_underlying_policy(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    from homeassistant.util import dt as dt_util

    held = 10
    c.manual_holds["living"] = {"value": held, "until": dt_util.utcnow().timestamp() + 3600}
    hass.states.async_set("sensor.example_humidity", "85", {"unit_of_measurement": "%"})
    await c.async_refresh()
    zone = c.data["zones"][0]
    assert zone["decision"]["desired"] == held
    assert zone["policy_decision"]["desired"] != held
    assert not c.gate.armed and c.action_audit == []
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_floor_exclusion_keeps_observations_and_blocks_dispatch(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    await c.set_settings({"zones": [{**c.settings["zones"][0], "floor": "zolder"}], "ignored_floors": ["zolder"]})
    assert c.data["zones"][0]["temperature"] is not None
    assert c.data["zones"][0]["excluded"] is True
    assert list(c.local_decision_rows(c.data)) == []
    with pytest.raises(HomeAssistantError, match="no_proposal"):
        await c.create_proposal("living", simulation=True)
    assert c.data["zones"][0]["control_enabled"] is False
    assert c.data["zones"][0]["decision"]["blocked"] == "analysis_only"
    with patch("homeassistant.core.ServiceRegistry.async_call", new_callable=AsyncMock) as send:
        value = c.data["zones"][0]["decision"]["desired"]
        assert not (await c._request_locked("living", value, snapshot=c.data, dry_run=True))["would_send"]
        send.assert_not_awaited()
    await hass.config_entries.async_unload(entry.entry_id)
