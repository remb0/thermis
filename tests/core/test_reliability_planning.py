import math
from datetime import UTC, datetime, timedelta
from zoneinfo import ZoneInfo

import pytest
from thermis_core.drying_model import Episodes, humidity_forecast, tail_model
from thermis_core.environment_model import fit_environment
from thermis_core.forecast_validation import capture, evaluate
from thermis_core.history import local_day_bounds
from thermis_core.planning import anticipate, scheduled, validate_schedule
from thermis_core.quality import Quality, assess
from thermis_core.reference import daily_rows, reference_report, ventilation_reference
from thermis_core.settings import InvalidSettings, defaults, validate

NOW = datetime(2026, 12, 7, 12, tzinfo=UTC)


def test_quality_duplicate_reports_flatline_and_jump():
    q = Quality()
    q.observe("sensor.a", "temperature", 20, 1, 1, 2)
    assert q.observe("sensor.a", "temperature", 30, 61, 61, 2) == ["source_jump"]
    assert q.observe("sensor.a", "temperature", 30, 61, 62, 2) == ["source_jump"]
    assert "source_flatline_suspected" in q.observe("sensor.a", "temperature", 30, 61, 8000, 2)
    q.observe("sensor.a", "temperature", None, 61, 8001, 2)
    assert q.tracks["sensor.a"]["missing_since"] == 8001
    q.observe("sensor.a", "temperature", 30, 8002, 8002, 2)
    assert q.tracks["sensor.a"]["missing_since"] is None


def test_outlier_requires_two_agreeing_peers_and_preserves_input():
    def source(value):
        return {"value": value, "included": True, "flags": [], "age_seconds": 0, "maximum_age_seconds": 900}

    rows = [source(20), source(20.1), source(30)]
    info = assess(rows, "temperature")
    assert rows[2]["included"] is False and rows[2]["value"] == 30
    assert info["spread"] > 4
    two = [source(20), source(30)]
    assess(two, "temperature")
    assert all(r["included"] for r in two)


@pytest.mark.parametrize(
    "bad",
    [
        [{"days": [0], "start": "08:00", "end": "08:00", "target": 20}],
        [{"days": [7], "start": "08:00", "end": "10:00", "target": 20}],
        [{"days": [0], "start": "08:00", "end": "10:00", "target": 20}, {"days": [0], "start": "09:00", "end": "11:00", "target": 20}],
        [{"days": [6], "start": "23:00", "end": "03:00", "target": 20}, {"days": [0], "start": "01:00", "end": "04:00", "target": 20}],
    ],
)
def test_invalid_or_overlapping_weekly_program(bad):
    with pytest.raises(ValueError):
        validate_schedule(bad)


def test_weekly_overnight_and_sunday_wrap():
    zone = {"schedule": [{"days": [6], "start": "23:00", "end": "03:00", "target": 18}]}
    validate_schedule(zone["schedule"])
    assert scheduled(zone, datetime(2026, 12, 7, 1, tzinfo=UTC)) == 18
    assert scheduled(zone, datetime(2026, 12, 7, 4, tzinfo=UTC)) is None


def test_predictive_start_requires_qualified_model_and_preserves_vacation():
    settings = defaults()
    if "predictive_start" not in settings:
        return
    rates = {"heating": {"ready": True, "value": 1, "spread": 0.05}, "cooling": {"ready": True, "value": 0.3, "spread": 0.05}}
    decision = {"desired": 17, "reason": "night"}
    event = {"at": (NOW + timedelta(minutes=90)).isoformat(), "target": 20, "source": "planned_return"}
    result = anticipate(decision, {"id": "a"}, settings, NOW, 18, rates, event, False, False)
    assert result["ready"] and decision["desired"] == 20
    vacation = {"desired": 12, "reason": "vacation"}
    anticipate(vacation, {}, settings, NOW, 18, rates, event, False, True)
    assert vacation["desired"] == 12
    rates["heating"]["ready"] = False
    untouched = {"desired": 17, "reason": "night"}
    anticipate(untouched, {}, settings, NOW, 18, rates, event, True, False)
    assert untouched["desired"] == 17


def test_drying_forecast_requires_stable_measured_fan_and_returns_bands():
    rows = [{"at": i * 60, "humidity": 50 + 35 * math.exp(-0.06 * i), "actual": 75, "shower": False} for i in range(12)]
    model = tail_model(rows, 50)
    assert model["ready"] and model["decay"] == pytest.approx(0.06)
    forecast = humidity_forecast(660, rows[-1]["humidity"], 50, 60, model)
    assert forecast and forecast[-1]["humidity"] < forecast[0]["humidity"]
    assert all(r["low"] <= r["humidity"] <= r["high"] for r in forecast)
    rows[-1]["actual"] = 25
    assert not tail_model(rows, 50)["ready"]


def test_three_completed_episodes_learn_drying_time_and_unknown_gap_does_not():
    settings = {"humidity_low": 60, "humidity_high": 70, "humidity_rise": 1, "dry_confirm_minutes": 2}
    episodes = Episodes()
    for episode in range(3):
        start = episode * 10800
        previous = [{"humidity": 50, "shower": False}] * 20
        for i in range(80):
            row = {"at": start + i * 60, "humidity": 50 + 35 * math.exp(-0.1 * i), "actual": 75, "shower": i == 0, "gradient": -1}
            result = episodes.update("bath", row, settings, previous)
            previous.append(row)
    assert len([e for e in episodes.completed if e["complete"]]) == 3
    result = episodes.update("bath", {"at": 40000, "humidity": 50, "actual": 25, "shower": False, "gradient": 0}, settings, [])
    assert result["learned_minutes"] is not None and result["completed_samples"] == 3


def response_rows():
    rows = []
    temperature = 19.0
    for i in range(110):
        outside = 5 + 3 * math.sin(i / 17)
        heating = i % 16 < 8
        wind = 2 + math.sin(i / 7)
        solar = (1 + math.sin(i / 11)) / 2
        rows.append(
            {
                "at": NOW.timestamp() + i * 300,
                "temperature": temperature,
                "outside": outside,
                "heating": heating,
                "wind_ms": wind,
                "solar_proxy": solar,
            }
        )
        delta = temperature - outside
        temperature += (3 * heating - 0.08 * delta - 0.005 * delta * wind + 0.2 * solar) / 12
    return rows


def test_environment_model_learns_physical_coefficients_not_future_values():
    model = fit_environment(response_rows())
    assert model["ready"]
    assert model["coefficients"]["heating"] == pytest.approx(3, rel=1e-5)
    assert model["coefficients"]["wind_loss"] == pytest.approx(0.005, rel=1e-5)
    assert model["solar_method"] == "cloud_cover_proxy"
    learning = fit_environment(response_rows()[:8])
    assert not learning["ready"]
    assert learning["progress"]["intervals"] == {"observed": 7, "required": 60}
    assert learning["progress"]["heating"]["observed"] + learning["progress"]["idle"]["observed"] == 7
    assert learning["progress"]["hours"]["observed"] == pytest.approx(7 / 12)


def test_environment_falls_back_when_optional_weather_effect_is_implausible():
    rows = response_rows()
    for row in rows:
        row["solar_proxy"] = 1 - row["solar_proxy"]
    model = fit_environment(rows)
    assert model["ready"]
    assert "cloud_solar_proxy" not in model["features"]


@pytest.mark.parametrize("day,hours", [("2026-03-29", 23), ("2026-10-25", 25)])
def test_daily_coverage_respects_dst_and_does_not_turn_partial_days_complete(day, hours):
    a, b = local_day_bounds(day, "Europe/Amsterdam")
    records = [
        {
            "start": (a + timedelta(minutes=15 * i)).isoformat(),
            "end": (a + timedelta(minutes=15 * (i + 1))).isoformat(),
            "amount": 0.1,
            "cost": 0.1,
            "quality": "measured",
        }
        for i in range(hours * 4)
    ]
    points = [
        {"at": a.timestamp() + i * 300, "zone": "a", "outside": 8, "presence": True, "desired": 20, "learning_context": "same"}
        for i in range(hours * 12 + 1)
    ]
    now = (b + timedelta(hours=1)).astimezone(ZoneInfo("Europe/Amsterdam"))
    result = daily_rows(records, points, "Europe/Amsterdam", now)
    assert result[0]["complete"] and result[0]["meter_coverage"] == 1
    assert not daily_rows(records[:4], points, "Europe/Amsterdam", now)[0]["complete"]


def test_reference_uses_earlier_comparable_days_and_makes_no_euro_claim():
    rows = [
        {
            "day": (NOW - timedelta(days=15 - i)).date().isoformat(),
            "dd": 2 + i % 8,
            "gas": 0.5 + 2 * (2 + i % 8),
            "complete": True,
            "presence_fraction": 0.8,
            "comfort_target": 20,
            "learning_context": "same",
        }
        for i in range(15)
    ]
    rows[-1]["gas"] -= 1
    report = reference_report(rows)
    assert report["ready"] and report["comparison"]["training_days"] == 14
    assert report["comparison"]["difference"] == pytest.approx(1)
    assert report["comparison"]["euro_difference"] is None and report["savings_claim"] is False
    rows[-1]["presence_fraction"] = 0.1
    assert not reference_report(rows)["ready"]


def test_issued_forecasts_are_scored_only_after_the_observation_time():
    predictions = []
    capture(
        predictions,
        [{"at": (NOW + timedelta(hours=1)).isoformat(), "temperature": 20, "low": 19, "high": 21}],
        "a",
        "temperature",
        NOW.timestamp(),
    )
    assert evaluate(predictions, [], "a", "temperature", NOW.timestamp())["samples"] == 0
    actual = [{"at": NOW.timestamp() + 3600, "zone": "a", "temperature": 20.5}]
    report = evaluate(predictions, actual, "a", "temperature", NOW.timestamp() + 3600)
    assert report["samples"] == 1 and report["mae"] == 0.5 and report["band_coverage"] == 1


def test_ventilation_reference_trains_before_today_and_waits_for_coverage():
    midnight = NOW.replace(hour=0, minute=0, second=0, microsecond=0).timestamp()
    training = [{"at": midnight - 7200 + i * 60, "zone": "a", "actual": 25, "power": 10, "desired": 25} for i in range(61)]
    observed = [{"at": midnight + i * 60, "zone": "a", "actual": 50, "power": 20, "desired": 25} for i in range(61)]
    result = ventilation_reference(training + observed, NOW)
    assert result["ready"] and result["comparison"]["reference"] < result["comparison"]["observed"]
    assert not ventilation_reference(observed, NOW)["ready"]


def test_new_zone_settings_reject_unbounded_return_and_invalid_ownership():
    for zone in (
        {"id": "a", "return_target": float("nan")},
        {"id": "a", "calendar": "sensor.no"},
        {"id": "a", "ownership_reviewed": "yes"},
    ):
        with pytest.raises(InvalidSettings):
            validate({"zones": [zone]})
