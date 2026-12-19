from datetime import UTC, datetime, timedelta
from types import SimpleNamespace

import pytest
from thermis_core.environment_model import fit_environment
from thermis_core.heating import learned_rates
from thermis_core.zonneplan import slots


def test_half_degree_sensor_learns_with_plateaus_and_rejects_gaps():
    rows = [dict(at=i * 60, temperature=19 + 0.5 * ((i // 24) % 2), heating=i % 48 < 24, outside=5 + i % 7) for i in range(961)]
    model = fit_environment(rows)
    assert model["ready"] and model["samples"] == 80
    rates = learned_rates(rows, 20)
    assert rates["heating"]["value"] == pytest.approx(1.25)
    assert rates["cooling"]["samples"] == 20
    assert not learned_rates(rows[::30], 1)["heating"]["ready"]
    assert not fit_environment([{**r, "temperature": 20} for r in rows])["ready"]


@pytest.mark.parametrize("price,unit", [(1.55, "€/m³"), (-0.05, "€/kWh")])
def test_contract_price_is_bounded_and_matches_sensor(price, unit):
    now = datetime.now(UTC)
    row = {"start_date": now, "end_date": now + timedelta(minutes=15), "price_tax_included": {"amount": round(price * 10000000)}}
    state = SimpleNamespace(state=str(price), attributes={"forecast": [row], "unit_of_measurement": unit})
    assert slots(state, now, unit)[0].unit_price == price
    assert not slots(state, row["end_date"], unit)
    state.state = "1"
    assert not slots(state, now, unit)
    state.state = str(price)
    state.attributes["forecast"].append(row)
    assert not slots(state, now, unit)
