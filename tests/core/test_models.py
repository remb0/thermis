from datetime import UTC, datetime, timedelta
from unittest.mock import AsyncMock

import pytest
from thermis_core.degree_days import degree_days, effective
from thermis_core.heating import in_window, target
from thermis_core.history import local_day_bounds, merge_records, meter_delta
from thermis_core.models import Sample, finite
from thermis_core.safety import MODES, Gate
from thermis_core.settings import InvalidSettings, defaults, import_config, validate
from thermis_core.tariffs import Tariff, allocate, cost, validate_tariffs
from thermis_core.thermal_model import backtest, fit, weighted_degree_days
from thermis_core.ventilation import Drying, heat_loss, psychrometrics

NOW = datetime(2026, 12, 7, 12, tzinfo=UTC)


@pytest.mark.parametrize("bad", [None, "unavailable", "nan", "inf", float("nan"), True, {}, ""])
def test_invalid_numbers(bad):
    assert finite(bad) is None


@pytest.mark.parametrize("mode", MODES)
@pytest.mark.parametrize("approved", [True, False])
@pytest.mark.asyncio
async def test_default_gate_never_sends(mode, approved):
    send = AsyncMock()
    gate = Gate()
    reason = await gate.dispatch(
        mode=mode,
        approved=approved,
        target="climate.example",
        value=20,
        minimum=5,
        maximum=30,
        fresh=True,
        conflict=False,
        last_action=None,
        now=NOW,
        minimum_interval=300,
        send=send,
    )
    assert reason
    send.assert_not_awaited()


@pytest.mark.parametrize("mode", ["shadow", "monitoring", "paused", "invalid"])
@pytest.mark.asyncio
async def test_even_armed_shadow_never_sends(mode):
    send = AsyncMock()
    result = await Gate(True).dispatch(
        mode=mode,
        approved=True,
        target="fan.example",
        value=60,
        minimum=30,
        maximum=100,
        fresh=True,
        conflict=False,
        last_action=None,
        now=NOW,
        minimum_interval=300,
        send=send,
    )
    assert result
    send.assert_not_awaited()


@pytest.mark.parametrize(
    "changes,expected",
    [
        ({"fresh": False}, "sensor_unavailable_or_stale"),
        ({"conflict": True}, "competing_controller"),
        ({"value": 101}, "device_limit"),
        ({"value": float("nan")}, "device_limit"),
        ({"last_action": NOW}, "minimum_switch_interval"),
        ({"mode": "advice", "approved": False}, "approval_required"),
    ],
)
@pytest.mark.asyncio
async def test_gate_safety_conditions(changes, expected):
    send = AsyncMock()
    kwargs = dict(
        mode="automatic",
        approved=True,
        target="fan.example",
        value=60,
        minimum=30,
        maximum=100,
        fresh=True,
        conflict=False,
        last_action=None,
        now=NOW,
        minimum_interval=300,
        send=send,
    )
    kwargs.update(changes)
    assert await Gate(True).dispatch(**kwargs) == expected
    send.assert_not_awaited()


@pytest.mark.asyncio
async def test_final_gate_authorized_send_once():
    send = AsyncMock()
    assert (
        await Gate(True).dispatch(
            mode="automatic",
            approved=False,
            target="fan.example",
            value=60,
            minimum=30,
            maximum=100,
            fresh=True,
            conflict=False,
            last_action=None,
            now=NOW,
            minimum_interval=300,
            send=send,
        )
        is None
    )
    send.assert_awaited_once_with("fan.example", 60)


def test_all_in_never_taxes_twice():
    t = Tariff(NOW, NOW + timedelta(days=1), 1.5, True, 0.6, 0.1, 0.21)
    assert t.unit_price == 1.5
    assert cost(NOW, NOW + timedelta(hours=1), 2, [t]) == 3
    assert Tariff(NOW, NOW + timedelta(days=1), 1, False, 0.5, 0.1, 0.21).unit_price == pytest.approx(1.936)


def test_daily_gas_no_intraday_price_gain():
    t = Tariff(NOW, NOW + timedelta(days=1), 1.5)
    assert cost(NOW, NOW + timedelta(hours=1), 2, [t]) == cost(NOW + timedelta(hours=10), NOW + timedelta(hours=11), 2, [t])


def test_tariff_gap_boundary_and_unknown_distribution():
    a = Tariff(NOW, NOW + timedelta(hours=1), 1)
    b = Tariff(NOW + timedelta(hours=1), NOW + timedelta(hours=2), 2)
    assert cost(NOW, NOW + timedelta(hours=2), 1, [a, b]) is None
    assert cost(NOW, NOW + timedelta(minutes=30), 1, []) is None
    assert cost(b.start, b.end, 1, [a, b]) == 2
    with pytest.raises(ValueError):
        validate_tariffs([a, a])
    with pytest.raises(ValueError):
        Tariff(NOW, NOW, float("nan"))


@pytest.mark.parametrize("heat", [True, False, None])
@pytest.mark.parametrize("shower", [True, False, None])
@pytest.mark.parametrize("hot", [True, False, None])
def test_allocation_conserves_and_never_duplicates(heat, shower, hot):
    result = allocate(1.7, heat, shower, hot)
    assert sum(result.values()) == pytest.approx(1.7)
    assert sum(v > 0 for v in result.values()) == 1


def test_idempotent_history_and_meter_reset():
    assert merge_records([{"id": "a", "amount": 2}], [{"id": "a", "amount": 3}]) == [{"id": "a", "amount": 3}]
    assert meter_delta(10, 9, 60, 900) == (None, "reset")
    assert meter_delta(10, 12, 3600, 900) == (None, "gap")
    assert meter_delta(10, 12, 60, 900) == (2, "measured")


@pytest.mark.parametrize("date,hours", [("2026-03-29", 23), ("2026-10-25", 25), ("2026-12-07", 24)])
def test_local_day_dst(date, hours):
    start, end = local_day_bounds(date, "Europe/Amsterdam")
    assert (end - start).total_seconds() == hours * 3600


def test_schema_atomic_unknown_finite_and_config_import():
    initial = defaults()
    with pytest.raises(InvalidSettings):
        validate({"stale_seconds": float("nan")}, initial)
    with pytest.raises(InvalidSettings):
        validate({"private_unrecognized": 1}, initial)
    assert initial == defaults()
    doc = {"domain": "thermis", "version": 1, "settings": {"mode": "automatic"}}
    assert import_config(doc, "thermis")["mode"] == "shadow"
    with pytest.raises(InvalidSettings):
        import_config({**doc, "version": 9}, "thermis")
    with pytest.raises(InvalidSettings):
        validate({"zones": [{"id": "same", "actuator": "fan.a"}, {"id": "same", "actuator": "fan.b"}]})
    with pytest.raises(InvalidSettings):
        validate({"zones": [{"id": "a", "actuator": "fan.a"}, {"id": "b", "actuator": "fan.a"}]})


def test_sample_stale_future_or_missing():
    assert Sample(1, NOW).valid(NOW, 900)
    assert not Sample(1, NOW - timedelta(hours=1)).valid(NOW, 900)
    assert not Sample(1, NOW + timedelta(seconds=1)).valid(NOW, 900)
    assert not Sample(None, NOW).valid(NOW, 900)


def test_degree_days_and_no_data():
    assert degree_days([10] * 24, 18) == 8
    assert degree_days([None] * 24, 18) is None
    assert effective([10, 20])[1] == 17
    assert weighted_degree_days(10, 18, 12) == pytest.approx((8, 8.8))


def rows():
    return [{"day": f"2026-11-{i + 1:02d}", "dd": i, "gas": 0.2 + 0.15 * i, "complete": True} for i in range(25)]


def test_regression_and_walk_forward_no_future_leakage():
    model = fit(rows())
    assert model.ready
    assert model.slope == pytest.approx(0.15)
    assert model.predict(10)["value"] == pytest.approx(1.7)
    result = backtest(rows())
    assert result["days"] > 0
    assert result["mae"] == pytest.approx(0, abs=1e-10)
    assert fit([{**r, "complete": False} for r in rows()]).ready is False
    assert fit(rows()[:3]).ready is False


def test_humidity_physics_and_units():
    result = psychrometrics(20, 50)
    assert result["absolute_humidity"] == pytest.approx(8.62, abs=0.05)
    assert result["dew_point"] == pytest.approx(9.26, abs=0.05)
    assert psychrometrics(20, 101)["absolute_humidity"] is None
    assert heat_loss(150, 20, 0, 0.8) == pytest.approx(204)


def vent_settings():
    return dict(
        base_percentage=30,
        boost_percentage=100,
        fallback_percentage=60,
        co2_high=1200,
        co2_low=900,
        voc_high=500,
        voc_low=250,
        humidity_high=70,
        humidity_low=60,
        humidity_rise=1,
        boost_min_minutes=5,
        boost_max_minutes=60,
        dry_confirm_minutes=5,
        min_switch_seconds=30,
    )


def evaluate(dry, now, **kw):
    args = dict(
        rh=50, gradient=0, shower=False, co2=600, voc=50, cooking=False, manual=False, actual=30, outside_absolute=6, inside_absolute=9
    )
    args.update(kw)
    return dry.evaluate(vent_settings(), now, **args)


def test_shower_drying_hysteresis_manual_and_failure():
    dry = Drying()
    assert evaluate(dry, 0, shower=True)["desired"] == 100
    assert evaluate(dry, 120, shower=False)["desired"] == 100
    assert evaluate(dry, 500, shower=False)["desired"] == 30
    assert evaluate(dry, 600, manual=True)["blocked"] == "manual_override"
    assert evaluate(Drying(), 0, rh=None, co2=None, voc=None, shower=None)["desired"] >= 30


def test_air_quality_wins_after_max_boost_time():
    dry = Drying()
    evaluate(dry, 0, co2=2000)
    assert evaluate(dry, 10000, co2=2000)["desired"] == 100
    assert evaluate(dry, 10001, rh=80)["desired"] == 100


def test_schedules_override_vacation_window_and_frost():
    s = dict(
        comfort_start="06:30",
        comfort_end="21:00",
        weekend_start="08:00",
        weekend_end="22:00",
        comfort_temperature=20,
        night_temperature=17,
        away_temperature=16,
        vacation_temperature=12,
        frost_temperature=7,
        min_temperature=7,
        max_temperature=25,
        summer_mode=False,
    )
    z = {"id": "zone_a"}
    kw = dict(present=True, vacation=False, window=False, temperature=19, actual=19)
    assert target(z, s, NOW, **kw).desired == 20
    assert target(z, s, NOW, **{**kw, "present": False}).desired == 16
    assert target(z, s, NOW, **{**kw, "vacation": True}).desired == 12
    assert target(z, s, NOW, **{**kw, "window": True}).desired == 7
    assert target(z, s, NOW, override={"value": 22, "until": NOW.timestamp() + 60}, **kw).desired == 22
    assert target(z, s, NOW, override={"value": 22, "until": NOW.timestamp() - 1}, **kw).desired == 20
    assert target(z, s, NOW, **{**kw, "temperature": None}).desired is None
    assert in_window(NOW.replace(hour=23), "22:00", "06:00")
