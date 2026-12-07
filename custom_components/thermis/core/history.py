"""Idempotent local reconstruction. Existing recorder tables are never modified."""

from __future__ import annotations

from datetime import UTC, datetime, timedelta
from zoneinfo import ZoneInfo

from .models import finite


def local_day_bounds(day: str, timezone: str) -> tuple[datetime, datetime]:
    start = datetime.fromisoformat(day).replace(tzinfo=ZoneInfo(timezone))
    return start.astimezone(UTC), (start + timedelta(days=1)).astimezone(UTC)


def merge_records(old: list[dict], new: list[dict], limit: int = 20000) -> list[dict]:
    rows = {r["id"]: r for r in old if isinstance(r, dict) and isinstance(r.get("id"), str)}
    for r in new:
        if not isinstance(r, dict) or not isinstance(r.get("id"), str):
            raise ValueError("record_id")
        rows[r["id"]] = r
    return sorted(rows.values(), key=lambda r: r["id"])[-limit:]


def meter_delta(previous: float | None, current: float | None, elapsed: float, max_gap: float) -> tuple[float | None, str]:
    if previous is None or current is None or finite(previous, 0) is None or finite(current, 0) is None:
        return None, "missing"
    if elapsed <= 0 or elapsed > max_gap:
        return None, "gap"
    if current < previous:
        return None, "reset"
    return current - previous, "measured"
