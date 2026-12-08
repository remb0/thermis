from datetime import datetime
from zoneinfo import ZoneInfo

import pytest
from thermis_core.airco import forecast, plan, validate_units
from thermis_core.settings import InvalidSettings, defaults, validate

NOW = datetime(2026, 12, 8, 12, tzinfo=ZoneInfo("Europe/Amsterdam"))


def unit():
    return {"id": "example", "name": "Example AC", "actuator": "climate.ac", "zone": "living", "schedule": []}


def test_cooling_and_drying_are_separate_from_heating_and_require_safe_temperature():
    s = defaults()
    assert plan(unit(), s, NOW, {"temperature": 27, "humidity": 50}, "off", True, False)["mode"] == "cool"
    assert plan(unit(), s, NOW, {"temperature": 23, "humidity": 75}, "off", True, False)["mode"] == "dry"
    cold = plan(unit(), s, NOW, {"temperature": 17, "humidity": 75}, "off", True, False)
    assert cold["mode"] == "off" and cold["reason"] == "airco_too_cold_to_dry"
    assert plan(unit(), s, NOW, {"temperature": 27, "humidity": 75}, "off", False, False)["mode"] == "off"
    assert plan(unit(), s, NOW, {"temperature": 27, "humidity": 75}, "off", None, False)["blocked"] == "airco_presence_unknown"


def test_own_schedule_and_duplicate_target_rejection():
    u = unit()
    u["schedule"] = [{"days": [1], "start": "09:00", "end": "13:00", "target": 22, "mode": "cool"}]
    validate_units([u], [{"id": "living"}])
    assert plan(u, defaults(), NOW, {"temperature": 27, "humidity": 50}, "off", True, False)["target"] == 22
    u["schedule"].append(dict(u["schedule"][0]))
    with pytest.raises(ValueError):
        validate_units([u], [{"id": "living"}])
    with pytest.raises(ValueError):
        validate_units([unit()], [{"id": "living", "actuator": "climate.ac"}])
    with pytest.raises(InvalidSettings):
        validate(
            {
                "airco_log_enabled": True,
                "airco_sheets_entry": "example",
                "airco_sheet_tab": "same",
                "decision_log_enabled": True,
                "decision_sheets_entry": "example",
                "decision_sheet_tab": "same",
            }
        )


def test_forecast_needs_actual_stable_operation_and_rejects_gaps_and_other_context():
    rows = [
        {"unit": "example", "at": i * 60, "actual_mode": "cool", "temperature": 28 - i * 0.05, "humidity": 60, "context": "same"}
        for i in range(41)
    ]
    f = forecast(rows, "example", "cool", 26, 24, "same")
    assert f["ready"] and f["minutes"] == 40
    assert not forecast(rows, "example", "cool", 26, 24, "changed")["ready"]
    assert not forecast([{**r, "actual_mode": "off"} for r in rows], "example", "cool", 26, 24, "same")["ready"]
    assert not forecast(rows[::5], "example", "cool", 26, 24, "same")["ready"]
