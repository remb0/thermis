"""Timestamped observations and conservative numerical utilities."""

from __future__ import annotations

import math
from dataclasses import dataclass
from datetime import datetime
from typing import Any


def finite(value: Any, minimum: float = -1e12, maximum: float = 1e12) -> float | None:
    if isinstance(value, bool):
        return None
    try:
        result = float(value)
    except (ValueError, TypeError, OverflowError):
        return None
    return result if math.isfinite(result) and minimum <= result <= maximum else None


@dataclass(frozen=True)
class Sample:
    value: float | None
    at: datetime | None
    unit: str = ""

    def valid(self, now: datetime, max_age: float) -> bool:
        return (
            self.value is not None
            and self.at is not None
            and self.at.tzinfo is not None
            and 0 <= (now - self.at).total_seconds() <= max_age
        )


@dataclass(frozen=True)
class Decision:
    zone: str
    desired: float | None
    actual: float | None
    reason: str
    kind: str = "calculated"
    blocked: str | None = None
