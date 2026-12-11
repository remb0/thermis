"""Validate the read-only zephyr/plan view; quarter buy values are already all-in."""

from datetime import datetime, timedelta

from .tariffs import Tariff, validate_tariffs


def from_plan(view):
    rows = view.get("quarters", [])
    if not isinstance(rows, list) or len(rows) > 400:
        raise ValueError("zephyr_format")
    tariffs = []
    for row in rows:
        if not isinstance(row, dict):
            raise ValueError("zephyr_format")
        if row.get("indicative") is not False:
            continue  # indicative prices are never charged as contractual prices
        if row["buy"] is None:
            continue  # The plan also contains quarters whose market price is not published yet.
        start = datetime.fromisoformat(row["start"])
        tariffs.append(Tariff(start, start + timedelta(minutes=15), row["buy"], all_in=True))
    return validate_tariffs(tariffs)
