from datetime import UTC, datetime

import pytest
from thermis_core.environment_model import fit_environment, heat_response
from thermis_core.forecast_validation import capture, evaluate
from thermis_core.heating import thermal_windows


def test_precision_change_and_gap_do_not_leak_into_minute_rates():
    rows = [dict(at=i * 60, temperature=20.012 if i == 3 else 20.0, heating=i % 6 == 0) for i in range(49)]
    windows = list(thermal_windows(rows, mixed=True))
    assert len(windows) == 4
    assert all(600 <= b["at"] - a["at"] <= 900 for a, b in windows)
    assert not list(thermal_windows(rows))
    rows[8]["temperature"] = None
    assert all(a["at"] > 480 for a, b in thermal_windows(rows, mixed=True))
    assert not list(thermal_windows(rows[::17], mixed=True))


def test_thermal_inertia_detected_and_used_for_short_cycles():
    output = 0.0
    temp = 20.0
    rows = []
    for i in range(1441):
        heat = 24 <= i % 48 < 32
        outside = 8 + i % 120 / 20
        rows.append(dict(at=i * 60, temperature=temp, outside=outside, heating=heat))
        mean, output = heat_response(output, heat, 60, 300)
        if i == 24:
            assert 0 < mean < output < 1
        if i == 32:
            assert 0 < output < mean < 1
        if i % 12 == 0:
            loss = 0.035 * max(0, temp - outside)
        temp += (mean * 2.5 - loss) / 60
    result = fit_environment(rows)
    assert result["ready"] and result["tau_seconds"] == 300
    assert result["coefficients"]["heating"] == pytest.approx(2.5)
    assert result["progress"]["heating"]["observed"] == 30


def test_zero_loss_or_heat_cannot_be_approved():
    result = fit_environment([dict(at=i * 60, temperature=20, outside=5 + i % 13, heating=i % 36 < 12) for i in range(1000)])
    assert not result["ready"]
    assert {v["feature"] for v in result["violations"]} == {"heating", "loss"}
    assert {v["tau_minutes"] for v in result["violations"]} == {0, 5, 10}


def test_parallel_predictions_do_not_share_counts_or_errors():
    predictions = []
    for method, v in (("simple", 18), ("environment", 19.5), ("simple", 18)):
        capture(
            predictions,
            [dict(at=datetime.fromtimestamp(3600, UTC).isoformat(), temperature=v, low=17, high=21)],
            "room",
            "temperature",
            0,
            method,
        )
    assert len(predictions) == 2
    for method, error in (("simple", 2), ("environment", 0.5)):
        records = [r for r in predictions if r["model"] == method]
        score = evaluate(records, [dict(at=3600, zone="room", temperature=20)], "room", "temperature", 3600)
        assert score["samples"] == 1 and score["mae"] == error
