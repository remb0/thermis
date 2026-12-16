"""Coverage-qualified daily observations and contextual reference differences, not causal savings."""

from datetime import datetime
from statistics import mean, median
from zoneinfo import ZoneInfo

from .history import local_day_bounds
from .models import finite
from .thermal_model import backtest, fit, weighted_degree_days


def daily_rows(records, observations, timezone, now, base=18):
    days = {datetime.fromisoformat(r["start"]).astimezone(ZoneInfo(timezone)).date().isoformat() for r in records}
    output = []
    # Outside/presence are repeated per zone: deduplicate by timestamp.
    points = sorted({r["at"]: r for r in observations}.values(), key=lambda r: r["at"])
    targets: dict[float, list[float]] = {}
    for r in observations:
        if r.get("desired") is not None:
            targets.setdefault(r["at"], []).append(r["desired"])
    for day in sorted(days)[-90:]:
        start, end = local_day_bounds(day, timezone)
        seconds = (end - start).total_seconds()
        relevant = [
            r
            for r in records
            if r.get("quality") == "measured"
            and finite(r.get("amount"), 0) is not None
            and start <= datetime.fromisoformat(r["start"]) < datetime.fromisoformat(r["end"]) <= end
        ]
        intervals = sorted((datetime.fromisoformat(r["start"]), datetime.fromisoformat(r["end"])) for r in relevant)
        # Reject overlapping meter deltas rather than double-counting them.
        if any(a[1] > b[0] for a, b in zip(intervals, intervals[1:])):
            continue
        covered = sum((b - a).total_seconds() for a, b in intervals)
        # Keep the longest actual gap per channel. Never count future hours as missing.
        cursors = [start.timestamp()] * 4
        gaps: dict[int, dict] = {}

        def mark(index, lo, hi):
            cursor = cursors[index]
            if lo - cursor > gaps.get(index, {}).get("duration", 0):
                gaps[index] = {"index": index, "start": cursor, "end": lo, "duration": lo - cursor}
            cursors[index] = max(cursor, hi)

        for left, right in intervals:
            mark(0, left.timestamp(), right.timestamp())
        temperature_sum = temperature_seconds = context_seconds = occupied_seconds = comfort_sum = comfort_seconds = 0.0
        for a, b in zip(points, points[1:]):
            lo, hi = max(start.timestamp(), a["at"]), min(end.timestamp(), b["at"])
            elapsed = hi - lo
            if not 0 < elapsed <= 300 or b["at"] - a["at"] > 300:
                continue
            if a.get("outside") is not None and b.get("outside") is not None:
                temperature_sum += (a["outside"] + b["outside"]) / 2 * elapsed
                mark(1, lo, hi)
                temperature_seconds += elapsed
            if a.get("home_presence", a.get("presence")) is not None:
                mark(2, lo, hi)
                context_seconds += elapsed
                occupied_seconds += elapsed if a.get("home_presence", a.get("presence")) else 0
            if targets.get(a["at"]):
                comfort_sum += mean(targets[a["at"]]) * elapsed
                mark(3, lo, hi)
                comfort_seconds += elapsed
        temperature = temperature_sum / temperature_seconds if temperature_seconds else None
        closed = end <= now
        until = min(end, now).timestamp()
        for index in range(4):
            mark(index, until, until)
        complete = (
            closed
            and covered / seconds >= 0.95
            and temperature_seconds / seconds >= 0.9
            and context_seconds / seconds >= 0.9
            and comfort_seconds / seconds >= 0.9
        )
        contexts = {r.get("learning_context") for r in points if start.timestamp() <= r["at"] < end.timestamp()}
        complete = complete and len(contexts) == 1 and None not in contexts
        dd, weighted = weighted_degree_days(temperature, base, int(day[5:7])) if temperature is not None else (None, None)
        priced = [r for r in relevant if r.get("cost") is not None]
        output.append(
            {
                "learning_context": next(iter(contexts)) if len(contexts) == 1 else None,
                "day": day,
                "gas": sum(r["amount"] for r in relevant),
                "temperature": temperature,
                "dd": dd,
                "weighted_dd": weighted,
                "closed": closed,
                "gaps": [g for g in gaps.values() if g["duration"] >= 300],
                "context_stable": len(contexts) == 1 and None not in contexts,
                "comfort_coverage": min(1, comfort_seconds / seconds),
                "complete": complete,
                "quality": "observed_coverage_checked",
                "meter_coverage": min(1, covered / seconds),
                "weather_coverage": min(1, temperature_seconds / seconds),
                "presence_fraction": occupied_seconds / context_seconds if context_seconds else None,
                "comfort_target": comfort_sum / comfort_seconds if comfort_seconds else None,
                "context_coverage": min(1, context_seconds / seconds),
                "cost": sum(r["cost"] for r in priced) if len(priced) == len(relevant) and relevant else None,
            }
        )
    return output


def reference_report(rows, minimum=14, window=30):
    ordered = sorted(rows, key=lambda r: r["day"])
    context = ordered[-1].get("learning_context") if ordered else None
    qualified = [r for r in ordered if r.get("complete") and r.get("learning_context") == context]
    latest = qualified[-1] if qualified else None
    result = {
        "ready": False,
        "reason": "insufficient_complete_days",
        "qualified_days": len(qualified),
        "required_days": minimum + 1,
        "comparison": None,
        "rows": ordered[-30:],
        "savings_claim": False,
        "method": "weather_model_matched_presence_and_comfort",
        "backtest": backtest(qualified, minimum, window),
    }
    if latest is None:
        return result
    prior = [
        r
        for r in qualified[:-1]
        if r.get("presence_fraction") is not None
        and latest.get("presence_fraction") is not None
        and abs(r["presence_fraction"] - latest["presence_fraction"]) <= 0.15
        and r.get("comfort_target") is not None
        and latest.get("comfort_target") is not None
        and abs(r["comfort_target"] - latest["comfort_target"]) <= 0.75
    ]
    model = fit(prior, minimum, window)
    result.update(model=model.__dict__, reason=model.reason)
    if not model.ready:
        return result
    predicted = model.predict(latest["dd"])
    result.update(
        ready=True,
        comparison={
            "day": latest["day"],
            "observed": latest["gas"],
            "reference": predicted["value"],
            "difference": predicted["value"] - latest["gas"],
            "low": predicted["low"],
            "high": predicted["high"],
            "euro_difference": None,
            "causal": False,
            "training_days": len(prior),
            "reference_before": latest["day"],
        },
    )
    return result


def stage_models(observations, minimum=30):
    groups: dict[int, list[tuple[float, float]]] = {}
    for r in observations:
        power, actual = finite(r.get("power"), 0, 10000), finite(r.get("actual"), 0, 100)
        if power is not None and actual is not None:
            groups.setdefault(round(actual), []).append((r["at"], power))
    result = {}
    for stage, values in groups.items():
        unique = sorted(dict(values).items())
        center = median(p for _, p in unique)
        deviations = median(abs(p - center) for _, p in unique)
        covered = sum(min(120, b[0] - a[0]) for a, b in zip(unique, unique[1:]) if 0 < b[0] - a[0] <= 180)
        result[str(stage)] = {
            "samples": len(unique),
            "covered_minutes": covered / 60,
            "watts": round(center, 3),
            "spread": round(deviations, 3),
            "ready": len(unique) >= minimum and covered >= 1800 and deviations <= max(1, center * 0.3),
        }
    return result


def ventilation_reference(observations, now):
    """Same observed intervals and context, with stage models trained before today's period."""
    midnight = now.replace(hour=0, minute=0, second=0, microsecond=0).timestamp()
    models = stage_models([r for r in observations if r["at"] < midnight])
    by_zone: dict[str, list[dict]] = {}
    for row in observations:
        if row.get("power") is not None and row.get("actual") is not None:
            by_zone.setdefault(row["zone"], []).append(row)
    observed_wh = proposed_wh = covered = 0.0
    result = {
        "ready": False,
        "reason": "learn_stage_power_first",
        "savings_claim": False,
        "method": "same_intervals_prior_day_stage_models",
        "comparison": None,
    }
    for rows in by_zone.values():
        for a, b in zip(rows, rows[1:]):
            seconds = b["at"] - a["at"]
            if a["at"] < midnight or not 0 < seconds <= 180 or a.get("desired") is None:
                continue
            model = models.get(str(round(a.get("desired_stage", a["desired"]))), {})
            if not model.get("ready"):
                continue
            observed_wh += a["power"] * seconds / 3600
            proposed_wh += model["watts"] * seconds / 3600
            covered += seconds
    if covered >= 1800:
        result.update(
            ready=True,
            reason="ready",
            comparison={
                "day": now.date().isoformat(),
                "observed": observed_wh / 1000,
                "reference": proposed_wh / 1000,
                "difference": (proposed_wh - observed_wh) / 1000,
                "low": None,
                "high": None,
                "unit": "kWh",
                "reference_before": now.date().isoformat(),
                "covered_minutes": covered / 60,
                "causal": False,
                "euro_difference": None,
            },
        )
    return result
