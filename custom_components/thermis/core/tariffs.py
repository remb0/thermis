"""Explicit tariff intervals, taxes once, unknown cost for missing price coverage."""

from __future__ import annotations

from dataclasses import dataclass
from datetime import UTC, datetime

from .models import finite


@dataclass(frozen=True)
class Tariff:
    start: datetime
    end: datetime
    price: float
    all_in: bool = True
    energy_tax: float = 0
    markup: float = 0
    vat: float = 0

    def __post_init__(self):
        if self.start.tzinfo is None or self.end.tzinfo is None or self.start >= self.end:
            raise ValueError("tariff_period")
        for value, lo, hi in [(self.price, -100, 100), (self.energy_tax, 0, 100), (self.markup, -10, 100), (self.vat, 0, 1)]:
            if finite(value, lo, hi) is None:
                raise ValueError("tariff_value")

    @property
    def unit_price(self) -> float:
        return self.price if self.all_in else (self.price + self.energy_tax + self.markup) * (1 + self.vat)


def validate_tariffs(tariffs: list[Tariff]) -> list[Tariff]:
    rows = sorted(tariffs, key=lambda t: t.start)
    if any(a.end > b.start for a, b in zip(rows, rows[1:])):
        raise ValueError("overlapping_tariffs")
    return rows


def cost(start: datetime, end: datetime, amount: float, tariffs: list[Tariff]) -> float | None:
    """One measured delta requires one known price throughout; never invent intra-delta use."""
    if start.tzinfo is None or end.tzinfo is None or start >= end or finite(amount, 0) is None:
        raise ValueError("consumption_interval")
    rows = validate_tariffs(tariffs)
    cursor = start.astimezone(UTC)
    finish = end.astimezone(UTC)
    prices = []
    for row in rows:
        lo = max(cursor, row.start.astimezone(UTC))
        hi = min(finish, row.end.astimezone(UTC))
        if hi <= lo:
            continue
        if lo > cursor:
            return None
        prices.append(row.unit_price)
        cursor = hi
        if cursor >= finish:
            break
    return amount * prices[0] if cursor == finish and prices and max(prices) - min(prices) < 1e-10 else None


def allocate(total: float, heating: bool | None, shower: bool | None, hot_water: bool | None) -> dict[str, float]:
    """Conserve measured volume; simultaneous/unknown consumers stay unallocated."""
    if finite(total, 0) is None:
        raise ValueError("volume")
    result = dict(heating=0.0, shower=0.0, hot_water=0.0, unknown=0.0)
    if heating is None or shower is None or hot_water is None or (heating and (shower or hot_water)):
        key = "unknown"
    elif shower:
        key = "shower"
    elif hot_water:
        key = "hot_water"
    elif heating:
        key = "heating"
    else:
        key = "unknown"
    result[key] = total
    return result
