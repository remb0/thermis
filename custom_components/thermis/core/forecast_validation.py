"""Score previously issued forecasts against later observations without future training."""

from bisect import bisect_left
from datetime import datetime
from statistics import mean


def evaluate(predictions, observations, zone, metric, now):
    rows = [o for o in observations if o.get("zone") == zone and o.get(metric) is not None]
    rows = sorted(rows, key=lambda r: r["at"])
    times = [r["at"] for r in rows]
    scores = []
    for prediction in predictions:
        if prediction["zone"] != zone or prediction["metric"] != metric or prediction["at"] > now:
            continue
        position = bisect_left(times, prediction["at"])
        nearby = [
            r
            for r in rows[max(0, position - 1) : position + 2]
            if abs(r["at"] - prediction["at"]) <= 180 and r["at"] > prediction["issued"]
        ]
        if not nearby:
            continue
        actual = min(nearby, key=lambda o: abs(o["at"] - prediction["at"]))[metric]
        scores.append(
            {
                "actual": actual,
                "predicted": prediction["value"],
                "error": actual - prediction["value"],
                "covered": prediction["low"] <= actual <= prediction["high"],
            }
        )
    minimum = 30
    return {
        "samples": len(scores),
        "minimum": minimum,
        "mae": mean(abs(r["error"]) for r in scores) if scores else None,
        "band_coverage": mean(r["covered"] for r in scores) if scores else None,
        "ready": len(scores) >= minimum,
        "method": "issued_before_observation",
        "unit": "°C" if metric == "temperature" else "%",
    }


def capture(predictions, forecasts, zone, metric, now, model="legacy"):
    if any(
        p.get("model", "legacy") == model and p["zone"] == zone and p["metric"] == metric and now - p["issued"] < 3600 for p in predictions
    ):
        return
    for row in forecasts:
        at = datetime.fromisoformat(row["at"]).timestamp()
        # Bound retained horizons and avoid persisting a complete long-range forecast every minute.
        if row.get(metric) is not None and 0 < at - now <= 6 * 3600:
            predictions.append(
                {
                    "model": model,
                    "zone": zone,
                    "metric": metric,
                    "issued": now,
                    "at": at,
                    "value": row[metric],
                    "low": row["low"],
                    "high": row["high"],
                }
            )
    predictions[:] = [p for p in predictions if now - p["issued"] <= 72 * 3600][-4000:]
