"""Explainable zone targets and qualified thermal rate learning."""

from __future__ import annotations

from datetime import datetime, timedelta
from statistics import pstdev

from .models import Decision


def in_window(moment: datetime, start: str, end: str) -> bool:
    current = moment.strftime("%H:%M")
    return start <= current < end if start < end else current >= start or current < end


def target(
    zone: dict,
    settings: dict,
    now: datetime,
    *,
    present: bool | None,
    vacation: bool,
    window: bool | None,
    temperature: float | None,
    actual: float | None,
    override: dict | None = None,
    workday: bool | None = None,
) -> Decision:
    if temperature is None:
        return Decision(zone["id"], None, actual, "missing_temperature", blocked="sensor_unavailable_or_stale")
    frost = max(5.0, settings["frost_temperature"])
    weekend = now.weekday() >= 5 if workday is None else not workday
    begin = settings["weekend_start"] if weekend else settings["comfort_start"]
    end = settings["weekend_end"] if weekend else settings["comfort_end"]
    reason = "comfort" if in_window(now, begin, end) else "night"
    value = settings[reason + "_temperature"]
    from .planning import scheduled

    planned = scheduled(zone, now)
    if planned is not None:
        value, reason = planned, "weekly_schedule"
    if present is False:
        value = settings["away_temperature"]
        reason = "away"
    if vacation:
        value = settings["vacation_temperature"]
        reason = "vacation"
    if override and now.timestamp() < override.get("until", 0):
        value = override["value"]
        reason = "manual_override"
    if settings["summer_mode"]:
        value = frost
        reason = "summer"
    if window is True:
        value = frost
        reason = "open_window"
    if temperature < frost:
        value = frost
        reason = "frost"
    value = max(frost, settings["min_temperature"], min(settings["max_temperature"], value))
    return Decision(zone["id"], round(value, 2), actual, reason)


def thermal_windows(rows, *, mixed=False):
    """Non-overlapping 10–15 minute windows, independent of sensor precision."""
    anchor = None
    for i, (previous, b) in enumerate(zip(rows, rows[1:])):
        gap = b["at"] - previous["at"]
        if previous.get("heating") is None or previous.get("temperature") is None or b.get("temperature") is None or not 0 < gap <= 900:
            anchor = None
            continue
        if anchor is None or (not mixed and anchor["heating"] != previous["heating"]) or b["at"] - anchor["at"] > 900:
            anchor = previous
            start = i
        duration = b["at"] - anchor["at"]
        if duration >= 720 or (duration >= 600 and (i + 2 == len(rows) or rows[i + 2]["at"] - anchor["at"] > 900)):
            yield ({**anchor, "steps": rows[start : i + 2]} if mixed else anchor), b
            anchor = None


def learned_rates(rows: list[dict], min_samples: int) -> dict:
    heating: list[tuple[float, float]] = []
    cooling: list[tuple[float, float]] = []
    for a, b in thermal_windows(rows):
        elapsed = (b["at"] - a["at"]) / 3600
        if not 1 / 60 <= elapsed <= 0.5 or a.get("temperature") is None or b.get("temperature") is None:
            continue
        rate = (b["temperature"] - a["temperature"]) / elapsed
        if not -3 <= rate <= 5:
            continue
        if a.get("heating"):
            heating.append((rate, elapsed))
        elif a.get("heating") is False:
            cooling.append((-rate, elapsed))

    def result(windows, threshold):
        # Count independent changes, weight by all observed time including plateaus.
        count = sum(rate >= threshold for rate, _ in windows)
        hours = sum(duration for _, duration in windows)
        value = sum(rate * duration for rate, duration in windows) / hours if hours else 0
        ready = count >= min_samples and value >= threshold
        return {
            "value": value if ready else None,
            "samples": count,
            "minimum": min_samples,
            "ready": ready,
            "spread": pstdev(rate for rate, _ in windows) if ready else None,
            "unit": "°C/h",
        }

    return {"heating": result(heating, 0.02), "cooling": result(cooling, 0.01)}


def forecast(
    now: datetime,
    inside: float,
    outdoor: list[dict],
    rate: dict,
    settings: dict,
    zone: dict,
    present: bool | None,
    vacation: bool,
    override: dict | None,
) -> list[dict]:
    """Forecast only supplied weather intervals; do not extend a forecast to fill a horizon."""
    if not rate["heating"]["ready"] or not rate["cooling"]["ready"]:
        return []
    rows = []
    previous = now
    value = inside
    for item in sorted(outdoor, key=lambda r: r["at"]):
        at = datetime.fromisoformat(item["at"])
        if at <= now or at > now + timedelta(hours=settings["forecast_hours"]):
            continue
        hours = (at - previous).total_seconds() / 3600
        if hours > 2:
            break
        decision = target(
            zone,
            settings,
            at.astimezone(now.tzinfo),
            present=present,
            vacation=vacation,
            window=False,
            temperature=value,
            actual=None,
            override=override,
        )
        heat = value < decision.desired - settings["hysteresis"]
        outdoor_temp = item["temperature"]
        loss = rate["cooling"]["value"] * max(0, value - outdoor_temp) / 20
        change = (rate["heating"]["value"] if heat else -loss) * hours
        value += change
        uncertainty = max(0.15, rate["heating"]["spread"] + rate["cooling"]["spread"] + 0.1) * (
            max(0, (at - now).total_seconds() / 3600) ** 0.5
        )
        rows.append(
            {
                "at": at.isoformat(),
                "temperature": round(value, 2),
                "low": round(value - 1.96 * uncertainty, 2),
                "high": round(value + 1.96 * uncertainty, 2),
                "target": decision.desired,
                "heating": heat,
                "reason": decision.reason,
                "kind": "predicted",
                "outdoor": outdoor_temp,
            }
        )
        previous = at
    return rows
