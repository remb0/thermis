import json
from unittest.mock import AsyncMock, patch

import pytest
from homeassistant.exceptions import HomeAssistantError

from .test_integration import setup


@pytest.fixture(autouse=True)
def custom_integration(enable_custom_integrations):
    pass


@pytest.mark.asyncio
async def test_single_writer_blocks_sync_and_import_is_atomic(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    c.settings.update(journal_external_writers=["automation.old_writer"], journal_entity="todo.example")
    hass.states.async_set("automation.old_writer", "on")
    with patch("homeassistant.core.ServiceRegistry.async_call", new_callable=AsyncMock) as send:
        await c.sync_journal()
        send.assert_not_awaited()
    with pytest.raises(ValueError):
        await c.import_journal({"current": {"day": "2026-12-07", "attributes": {}}, "counters": {"bad": "invalid"}}, True)
    assert c.journal.data["days"] == {}
    result = await c.import_journal({"records": [], "counters": {"proposals": 5}}, False)
    assert result["committed"] is False and c.journal.data["counters"] == {}


@pytest.mark.asyncio
async def test_uncertain_append_is_persisted_and_never_blindly_retried(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    c.settings["sheets_entry"] = "example"
    record = {"record_id": "gas-dag-2026-12-06", "recordtype": "dag", "status": "Definitief", "verbruik_m3": 2}
    item = {"uid": "uid", "status": "needs_action", "description": json.dumps(record)}
    queue = {record["record_id"]: [(item, record)]}
    c.journal.data["delivery"][record["record_id"]] = {"status": "pending", "attempts": 0}
    with (
        patch("homeassistant.core.ServiceRegistry.has_service", return_value=True),
        patch(
            "homeassistant.core.ServiceRegistry.async_call", new_callable=AsyncMock, side_effect=HomeAssistantError("unknown result")
        ) as send,
    ):
        await c.export_queue(queue, "todo.example")
        assert c.journal.data["delivery"][record["record_id"]]["status"] == "uncertain"
        c.journal.data["export_checked"] = 0
        await c.export_queue(queue, "todo.example")
        assert send.await_count == 1 and send.await_args.args[:2] == ("google_sheets", "append_sheet")


@pytest.mark.asyncio
async def test_confirmed_export_does_not_append_again_if_completing_todo_fails(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    c.settings["sheets_entry"] = "example"
    record = {"record_id": "gas-dag-2026-12-06", "recordtype": "dag", "status": "Definitief", "verbruik_m3": 2}
    item = {"uid": "uid", "status": "needs_action", "description": json.dumps(record)}
    queue = {record["record_id"]: [(item, record)]}
    with (
        patch("homeassistant.core.ServiceRegistry.has_service", return_value=True),
        patch(
            "homeassistant.core.ServiceRegistry.async_call", new_callable=AsyncMock, side_effect=[None, HomeAssistantError("todo failed")]
        ) as send,
    ):
        with pytest.raises(HomeAssistantError):
            await c.export_queue(queue, "todo.example")
        assert c.journal.data["delivery"][record["record_id"]]["status"] == "exported"
        c.journal.data["export_checked"] = 0
        await c.export_queue(queue, "todo.example")
        assert send.await_count == 2


@pytest.mark.asyncio
async def test_degree_day_fill_keeps_existing_days_unchanged(hass):
    from homeassistant.util import dt as dt_util

    dt_util.set_default_time_zone(dt_util.get_time_zone("Europe/Amsterdam"))
    from custom_components.thermis import journal_recorder as module

    entry = await setup(hass)
    c = entry.runtime_data
    c.settings.update(
        outdoor_temperature="sensor.outside", degree_day_statistic="legacy:dd", weighted_degree_day_statistic="legacy:weighted"
    )
    temperatures = {
        "sensor.outside": [{"start": "2026-01-01T00:00:00+00:00", "mean": 10}, {"start": "2026-01-02T00:00:00+00:00", "mean": 9}]
    }
    existing = {sid: [{"start": "2026-01-01T00:00:00+00:00", "state": 99, "sum": 100}] for sid in ("legacy:dd", "legacy:weighted")}
    with (
        patch.object(module, "fetch", new_callable=AsyncMock, side_effect=[temperatures, existing]),
        patch("homeassistant.core.ServiceRegistry.has_service", return_value=True),
        patch("homeassistant.core.ServiceRegistry.async_call", new_callable=AsyncMock) as send,
    ):
        result = await module.fill_degree_days(c, "2026-01-01")
    assert result["added"] == 2 and result["existing_statistics_overwritten"] == 0
    assert send.await_count == 2
    for call in send.await_args_list:
        stats = call.args[2]["stats"]
        assert len(stats) == 1 and stats[0]["start"].startswith("2026-01-02")
        assert stats[0]["sum"] > 100
