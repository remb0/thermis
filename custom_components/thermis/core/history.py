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


GAS_RECORD_LIMIT = 50000


def plan_gas_backfill(records, rows, now):
    """Validate an entire admin batch before changing any historical record."""
    if not isinstance(rows, list) or not 1 <= len(rows) <= 1000:
        raise ValueError("invalid_batch_size")

    def parse(value):
        if not isinstance(value, str):
            raise ValueError("timestamp_required")
        at = datetime.fromisoformat(value)
        if at.tzinfo is None:
            raise ValueError("timezone_required")
        return at.astimezone(UTC)

    by_id = {row["id"]: row for row in records}
    spans = [(parse(row["start"]), parse(row["end"])) for row in records]
    additions = []
    for row in rows:
        if not isinstance(row, dict):
            raise ValueError("invalid_record")
        restored = row.get("quality") == "restored_export"
        keys = {"start", "end", "amount", "quality"}
        if restored:
            keys.add("cost")
        if set(row) != keys:
            raise ValueError("invalid_record")
        start, end = parse(row["start"]), parse(row["end"])
        amount = finite(row["amount"], 0)
        if (
            not start < end <= now
            or amount is None
            or row["quality"] not in ("reconstructed_meter", "reconstructed_hourly", "restored_export")
        ):
            raise ValueError("invalid_gas_interval")
        price = finite(row.get("cost"))
        if row.get("cost") is not None and price is None:
            raise ValueError("invalid_cost")
        key = start.isoformat()
        candidate = {
            "id": key,
            "start": key,
            "end": end.isoformat(),
            "amount": amount,
            "quality": row["quality"],
            "cost": price,
            "allocation_estimated": None,
        }
        if key in by_id:
            if by_id[key] != candidate:
                raise ValueError("record_conflict")
            continue
        additions.append(candidate)
        by_id[key] = candidate
        spans.append((start, end))
    if len(records) + len(additions) > GAS_RECORD_LIMIT:
        raise ValueError("would_evict_history")
    spans.sort()
    if any(b > c for (_, b), (c, _) in zip(spans, spans[1:])):
        raise ValueError("interval_overlap")
    return additions
