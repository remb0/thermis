"""Validated gas-degree-day model and walk-forward comparison; no savings promises."""

from __future__ import annotations

import math
from dataclasses import dataclass
from statistics import mean, pstdev

from .degree_days import _line
from .models import finite


def weighted_degree_days(temperature: float, base: float, month: int) -> tuple[float, float]:
    if finite(temperature, -80, 80) is None or finite(base, 10, 22) is None or month not in range(1, 13):
        raise ValueError("degree_day_input")
    dd = max(0, base - temperature)
    return dd, dd * (1.1 if month in (11, 12, 1, 2) else 0.8 if 4 <= month <= 9 else 1)


@dataclass(frozen=True)
class Model:
    slope: float | None
    baseline: float | None
    residual_sigma: float | None
    samples: int
    removed: int
    ready: bool
    reason: str

    def predict(self, dd: float) -> dict:
        if not self.ready or self.slope is None or self.baseline is None or self.residual_sigma is None or finite(dd, 0, 100) is None:
            return {"value": None, "low": None, "high": None, "kind": "predicted", "reason": self.reason}
        value = max(0, self.slope * dd + self.baseline)
        # Empirical residual band, explicitly not a certified probability interval.
        width = 1.96 * self.residual_sigma
        return {
            "value": value,
            "low": max(0, value - width),
            "high": value + width,
            "kind": "predicted",
            "method": "linear_DD_plus_hot_water",
            "uncertainty": "empirical_1.96_residual_sigma",
        }


def fit(rows: list[dict], minimum: int = 14, window: int = 30) -> Model:
    good = [
        r
        for r in sorted(rows, key=lambda r: r["day"])[-window:]
        if finite(r.get("dd"), 0, 100) is not None and finite(r.get("gas"), 0, 1000) is not None and r.get("complete") is True
    ]
    if len(good) < minimum:
        return Model(None, None, None, len(good), 0, False, "insufficient_complete_days")
    if max(r["dd"] for r in good) - min(r["dd"] for r in good) < 2:
        return Model(None, None, None, len(good), 0, False, "insufficient_temperature_spread")
    line = _line([(r["dd"], r["gas"]) for r in good])
    if line is None:
        return Model(None, None, None, len(good), 0, False, "no_fit")
    slope, baseline = line
    residuals = [r["gas"] - (slope * r["dd"] + baseline) for r in good]
    sigma = pstdev(residuals)
    before = len(good)
    if sigma > 1e-10:
        good = [r for r, e in zip(good, residuals) if abs(e) <= 3 * sigma]
    if len(good) < minimum:
        return Model(None, None, None, len(good), before - len(good), False, "outliers_reduce_coverage")
    slope, baseline = _line([(r["dd"], r["gas"]) for r in good]) or (0, 0)
    if baseline < 0:
        baseline = 0
        slope = sum(r["dd"] * r["gas"] for r in good) / sum(r["dd"] ** 2 for r in good)
    sigma = pstdev([r["gas"] - (slope * r["dd"] + baseline) for r in good])
    if slope <= 0 or not math.isfinite(slope):
        return Model(None, None, None, len(good), before - len(good), False, "nonpositive_slope")
    return Model(slope, baseline, sigma, len(good), before - len(good), True, "ready")


def backtest(rows: list[dict], minimum: int = 14, window: int = 30) -> dict:
    ordered = sorted(rows, key=lambda r: r["day"])
    results = []
    for i, r in enumerate(ordered):
        model = fit(ordered[:i], minimum, window)
        if model.ready and r.get("complete") and finite(r.get("dd"), 0, 100) is not None and finite(r.get("gas"), 0, 1000) is not None:
            prediction = model.predict(r["dd"])
            results.append({"day": r["day"], "actual": r["gas"], "predicted": prediction["value"], "error": r["gas"] - prediction["value"]})
    return {
        "method": "walk_forward_no_future_training",
        "days": len(results),
        "mae": mean(abs(r["error"]) for r in results) if results else None,
        "rows": results,
        "savings_claim": False,
    }
