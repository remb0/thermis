"""Weekly wall-time schedules and data-qualified predictive start/stop."""

import re
from datetime import datetime, timedelta


def minute(value):
    if not isinstance(value, str) or re.fullmatch(r"(?:[01]\d|2[0-3]):[0-5]\d", value) is None:
        raise ValueError("schedule_time")
    return int(value[:2]) * 60 + int(value[3:])


def validate_schedule(rows):
    if not isinstance(rows, list) or len(rows) > 40:
        raise ValueError("schedule_rows")
    intervals = []
    for row in rows:
        if not isinstance(row, dict) or set(row) != {"days", "start", "end", "target"}:
            raise ValueError("schedule_row")
        days = row["days"]
        if (
            not isinstance(days, list)
            or not days
            or any(type(d) is not int or d not in range(7) for d in days)
            or len(set(days)) != len(days)
        ):
            raise ValueError("schedule_days")
        a, b = minute(row["start"]), minute(row["end"])
        if a == b or type(row["target"]) not in (int, float) or not 5 <= row["target"] <= 100:
            raise ValueError("schedule_target")
        for day in days:
            start = day * 1440 + a
            end = day * 1440 + b + (1440 if b < a else 0)
            intervals.append((start, end))
    # Wrap Sunday-night intervals onto Monday for overlap validation.
    expanded = sorted(intervals + [(a - 10080, b - 10080) for a, b in intervals if b > 10080])
    if any(a[1] > b[0] for a, b in zip(expanded, expanded[1:])):
        raise ValueError("schedule_overlap")


def scheduled(zone, now):
    current = now.weekday() * 1440 + now.hour * 60 + now.minute
    for row in zone.get("schedule", []):
        a, b = minute(row["start"]), minute(row["end"])
        for day in row["days"]:
            start, end = day * 1440 + a, day * 1440 + b + (1440 if b < a else 0)
            if any(start <= point < end for point in (current, current + 10080)):
                return row["target"]
    return None


def next_change(zone, settings, now, current, *, calendar_events=()):
    candidates = []
    for offset in range(8):
        day = now.date() + timedelta(days=offset)
        for row in zone.get("schedule", []):
            if day.weekday() in row["days"]:
                at = datetime.combine(day, datetime.min.time(), now.tzinfo) + timedelta(minutes=minute(row["start"]))
                if at > now:
                    candidates.append({"at": at.isoformat(), "target": row["target"], "source": "weekly_schedule"})
        if not zone.get("schedule") and "comfort_temperature" in settings:
            prefix = "weekend" if day.weekday() >= 5 else "comfort"
            for key, target in [(prefix + "_start", settings["comfort_temperature"]), (prefix + "_end", settings["night_temperature"])]:
                at = datetime.combine(day, datetime.min.time(), now.tzinfo) + timedelta(minutes=minute(settings[key]))
                if at > now:
                    candidates.append({"at": at.isoformat(), "target": target, "source": "default_schedule"})
    if zone.get("planned_return"):
        at = datetime.fromisoformat(zone["planned_return"])
        if at > now:
            candidates.append(
                {
                    "at": at.isoformat(),
                    "target": zone.get("return_target", settings.get("comfort_temperature", settings.get("base_percentage", 25))),
                    "source": "planned_return",
                }
            )
    if zone.get("calendar_policy") == "comfort":
        for event in calendar_events:
            if event["start"] > now:
                candidates.append(
                    {
                        "at": event["start"].isoformat(),
                        "target": zone.get("return_target", settings.get("comfort_temperature", 25)),
                        "source": "calendar",
                    }
                )
    candidates = [c for c in candidates if c["target"] != current]
    return min(candidates, key=lambda c: datetime.fromisoformat(c["at"])) if candidates else None


def anticipate(decision, zone, settings, now, temperature, rates, next_event, present, vacation):
    result = {"next": next_event, "ready": False, "lead_minutes": None, "reason": "learning"}
    if (
        not next_event
        or temperature is None
        or vacation
        or decision.get("reason") in ("manual_override", "open_window", "summer", "frost", "missing_temperature")
    ):
        return result
    if present is False and next_event["source"] not in ("planned_return", "calendar"):
        return result
    heating, cooling = rates["heating"], rates["cooling"]
    if not heating["ready"] or not cooling["ready"]:
        return result
    result.update(ready=True, reason="ready")
    minutes = (datetime.fromisoformat(next_event["at"]) - now).total_seconds() / 60
    future = min(settings["max_temperature"], max(settings["min_temperature"], next_event["target"]))
    slow = max(0.05, heating["value"] - 1.96 * heating["spread"])
    lead = min(settings["preheat_max_minutes"], max(0, (future - temperature) / slow * 60 + 10))
    result["lead_minutes"] = round(lead)
    if settings["predictive_start"] and future > decision["desired"] and 0 < minutes <= lead and temperature < future:
        decision.update(desired=future, reason="predictive_start")
    elif settings["predictive_stop"] and future < decision["desired"] and 0 < minutes <= 15:
        conservative = cooling["value"] + 1.96 * cooling["spread"]
        if temperature - conservative * minutes / 60 >= decision["desired"]:
            decision.update(desired=future, reason="predictive_stop")
    return result
