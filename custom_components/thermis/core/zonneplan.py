"""Contract prices with explicit validity, converted from Zonneplan fixed-point EUR."""

from datetime import UTC, datetime

from .models import finite
from .tariffs import Tariff, validate_tariffs

GAS = "sensor.zonneplan_current_gas_tariff"
POWER = "sensor.zonneplan_current_quarter_hourly_electricity_tariff"


def slots(state, now, unit):
    if not state or state.attributes.get("unit_of_measurement") != unit:
        return []
    current = finite(state.state, -100, 100)
    if current is None:
        return []
    result = []
    try:
        for row in state.attributes.get("forecast") or []:
            a, b = (datetime.fromisoformat(str(row[k])) for k in ("start_date", "end_date"))
            if not a.tzinfo or not b.tzinfo:
                return []
            value = row["price_tax_included"]["amount"]
            if type(value) is not int:
                return []
            result.append(Tariff(a.astimezone(UTC), b.astimezone(UTC), value / 10000000))
        result = validate_tariffs(result)
    except (TypeError, KeyError, ValueError, OverflowError):
        return []
    return result if any(t.start <= now < t.end and abs(t.price - current) < 1e-6 for t in result) else []
