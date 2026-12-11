from datetime import UTC, datetime, timedelta

import pytest
from thermis_core.settings import InvalidSettings, validate
from thermis_core.zephyr_prices import from_plan

NOW = datetime(2026, 12, 7, 12, tzinfo=UTC)


def test_zephyr_all_in_slots_negative_prices_and_indicative_exclusion():
    slots = from_plan(
        {
            "quarters": [
                {"start": NOW.isoformat(), "buy": -0.1, "market": -0.3, "indicative": False},
                {"start": (NOW + timedelta(minutes=15)).isoformat(), "buy": 0.4, "indicative": True},
                {"start": (NOW + timedelta(minutes=30)).isoformat(), "buy": None, "indicative": False},
            ]
        }
    )
    assert len(slots) == 1
    assert slots[0].end == NOW + timedelta(minutes=15)
    assert slots[0].unit_price == -0.1  # already includes all ZEPHYR components


@pytest.mark.parametrize(
    "rows",
    [
        [{"start": "2026-12-07T12:00", "buy": 0.3, "indicative": False}],
        [{"start": NOW.isoformat(), "buy": float("nan"), "indicative": False}],
        [{"start": NOW.isoformat(), "buy": 0.3, "indicative": False}] * 2,
    ],
)
def test_invalid_zephyr_slots_rejected(rows):
    with pytest.raises(ValueError):
        from_plan({"quarters": rows})


@pytest.mark.parametrize(
    "change",
    [
        {"humidity_sources": ["sensor.a", "sensor.a"]},
        {"temperature_sources": ["climate.a"]},
        {"minimum_sources": True},
        {"minimum_sources": 0},
        {"source_max_age": {"sensor.a": 10}},
        {"control_enabled": "yes"},
        {"control_zones": ["missing"]},
        {"aggregation": "sum"},
        {"floor": "outside"},
    ],
)
def test_reject_invalid_aggregation_and_control_configuration(change):
    with pytest.raises(InvalidSettings):
        validate({"zones": [{"id": "room", **change}]})


def test_legacy_config_and_multi_source_config_coexist():
    result = validate(
        {
            "zones": [
                {
                    "id": "room",
                    "temperature": "sensor.legacy",
                    "humidity_sources": ["sensor.a", "sensor.b", "sensor.c"],
                    "minimum_sources": 2,
                    "floor": "eerste_verdieping",
                    "source_max_age": {"sensor.c": 7200},
                }
            ]
        }
    )
    assert result["zones"][0]["temperature"] == "sensor.legacy"
    assert result["mode"] == "shadow"
