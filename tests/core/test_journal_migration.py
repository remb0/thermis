from datetime import UTC, datetime, timedelta

import pytest
from thermis_core.arrival import advice_estimate, estimated_arrival, thermostat_program
from thermis_core.journal import DayJournal, allocation, new_day
from thermis_core.settings import defaults

NOW = datetime(2026, 12, 7, 12, tzinfo=UTC)
PARAMETERS = {
    "enabled": True,
    "reference_floor": 0.165,
    "reference_intercept": -0.011,
    "reference_slope": 0.138374,
    "hot_water": 0.176,
    "loss": 0.1789,
    "storage": 0.7043,
    "solar": -0.527,
    "intercept": -0.5476,
    "degree_day_base": 18,
}


def sample(at, **extra):
    return {
        "at": at.timestamp(),
        "source": "sensor.meter",
        "meter": 100.0,
        "heat": "idle",
        "hot": 25.0,
        "shower": False,
        "outside": 5.0,
        "inside": 19.0,
        "target": 20.0,
        "humidity": 60.0,
        "solar": 50.0,
        "wind": 2.0,
        "price": 1.5,
        **extra,
    }


@pytest.mark.parametrize(
    ("old", "new", "valid", "expected"),
    [
        ({"heat": "heating", "shower": False, "hot": 30}, {"heat": "heating", "shower": False, "hot": 30}, True, "verwarming"),
        ({"heat": "heating", "hot": 30}, {"heat": "idle", "shower": False, "hot": 30}, True, "onbekend"),
        ({"heat": "idle", "hot": 30}, {"heat": "idle", "shower": True, "hot": 35}, True, "douche"),
        ({"heat": "idle", "hot": 30}, {"heat": "idle", "shower": False, "hot": 50}, True, "tapwater_overig"),
        ({"heat": "idle", "hot": 30}, {"heat": "idle", "shower": False, "hot": 50}, False, "onbekend"),
    ],
)
def test_conservative_classification(old, new, valid, expected):
    assert allocation(old, new, valid) == expected


def test_journal_accounts_once_and_preserves_partial_coverage():
    journal = DayJournal()
    journal.observe(sample(NOW), "Europe/Amsterdam", PARAMETERS)
    journal.observe(sample(NOW + timedelta(minutes=5), meter=100.25), "Europe/Amsterdam", PARAMETERS)
    journal.observe(sample(NOW + timedelta(minutes=5), meter=100.25), "Europe/Amsterdam", PARAMETERS)
    row = journal.public((NOW + timedelta(minutes=5)).timestamp(), "Europe/Amsterdam", PARAMETERS)["today"]
    assert row["verbruik_m3"] == 0.25 and row["kosten_variabel_eur"] == 0.375
    assert row["onbekend_m3"] == 0.25 and row["classificatie_verschil_m3"] == 0
    assert row["comfort_graaduren"] == pytest.approx(5 / 60)
    assert row["status"] == "Voorlopig" and row["meetdekking"] < 1


@pytest.mark.parametrize(("day", "hours"), [("2026-03-29", 23), ("2026-10-25", 25)])
def test_journal_days_observe_dst_bounds(day, hours):
    row = new_day(day, "Europe/Amsterdam")
    assert row["end"] - row["start"] == hours * 3600


def test_import_is_idempotent_and_final_records_stay_immutable():
    journal = DayJournal()
    row = {"record_id": "gas-dag-2026-12-06", "recordtype": "dag", "datum": "2026-12-06", "status": "Definitief", "verbruik_m3": 2.144}
    document = {"records": [{"record": row, "exported": True}], "counters": {"proposals": 10}}
    assert journal.seed(document, "Europe/Amsterdam")["imported"] == 1
    assert journal.seed(document, "Europe/Amsterdam")["unchanged"]
    journal.data["days"]["2026-12-06"] = new_day("2026-12-06", "Europe/Amsterdam")
    journal.close_day("2026-12-06", PARAMETERS)
    assert journal.data["records"][row["record_id"]] == row
    assert journal.data["delivery"][row["record_id"]]["status"] == "exported"
    with pytest.raises(ValueError):
        journal.seed({"records": []}, "Europe/Amsterdam")


def test_partial_month_is_not_a_complete_month_or_savings_claim():
    journal = DayJournal()
    journal.seed(
        {
            "records": [
                {
                    "record": {
                        "record_id": "gas-dag-2026-11-30",
                        "recordtype": "dag",
                        "datum": "2026-11-30",
                        "status": "Definitief",
                        "verbruik_m3": 2.0,
                    }
                }
            ]
        },
        "Europe/Amsterdam",
    )
    month = journal.monthly()[0]
    assert month["status"] == "Voorlopig" and month["dagen"] == 1 and month["dagen_in_maand"] == 30
    assert month["verbruik_m3"] == 2 and month["causal_savings"] is False


def test_missing_price_does_not_become_free_gas_and_reset_does_not_become_negative():
    journal = DayJournal()
    journal.observe(sample(NOW, price=None), "Europe/Amsterdam", PARAMETERS)
    journal.observe(sample(NOW + timedelta(minutes=5), meter=100.2), "Europe/Amsterdam", PARAMETERS)
    journal.observe(sample(NOW + timedelta(minutes=10), meter=1.0), "Europe/Amsterdam", PARAMETERS)
    row = journal.public((NOW + timedelta(minutes=10)).timestamp(), "Europe/Amsterdam", PARAMETERS)["today"]
    assert row["verbruik_m3"] == pytest.approx(0.2)
    assert row["kosten_variabel_eur"] is None
    assert "meter_reset_or_changed" in row["redenen"]


def test_arrival_is_opt_in_stale_gps_is_not_an_eta_and_calendar_titles_are_not_retained():
    settings = defaults()
    person = {"state": "not_home", "reported": NOW.timestamp() - 7200, "attributes": {"latitude": 51.9, "longitude": 4.5}}
    assert estimated_arrival(NOW, settings, person, None, (52, 4.5))["source"] == "disabled"
    settings["arrival_enabled"] = True
    assert estimated_arrival(NOW, settings, person, None, (52, 4.5))["minutes"] is None
    event = {
        "state": "on",
        "attributes": {"location": "office", "message": "private title", "end_time": (NOW + timedelta(hours=1)).isoformat()},
    }
    result = estimated_arrival(NOW, settings, person, event, (52, 4.5))
    assert result["minutes"] == 90 and result["source"] == "calendar"
    assert "private" not in str(result) and "office" not in str(result)


def test_advice_labels_fallback_model_and_keeps_frost_above_optional_off_program():
    settings = defaults()
    settings["previous_model_enabled"] = True
    arrival = {"at": (NOW + timedelta(hours=1)).isoformat(), "minutes": 60}
    result = advice_estimate(NOW, settings, 18, 5, {}, 1.5, arrival)
    assert result["warming_source"] == "previous_fixed_model_provisional"
    assert result["warming_minutes"] > 0 and result["cost_eur"] > 0 and result["causal_savings"] is False
    zone = {"hvac_program_enabled": True, "hvac_on_time": "06:30", "hvac_off_time": "21:00", "hvac_program_temperature": 19}
    decision = {"desired": 7, "reason": "frost"}
    thermostat_program(zone, settings, NOW.replace(hour=23), decision)
    assert decision["desired"] == 7 and decision["hvac_mode"] == "heat"
