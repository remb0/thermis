"""Resolve wall-clock picker values in Home Assistant's timezone, without guessing DST."""

from datetime import UTC, datetime

from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util


def normalize_dates(changes):
    changes = dict(changes)
    for key in ("vacation_start", "vacation_end", "planned_return"):
        value = changes.get(key)
        if not value:
            continue
        try:
            wall = datetime.fromisoformat(value)
            if wall.tzinfo is not None:
                continue
            tz = dt_util.get_default_time_zone()
            candidates = {
                wall.replace(tzinfo=tz, fold=fold).astimezone(UTC)
                for fold in (0, 1)
                if wall.replace(tzinfo=tz, fold=fold).astimezone(UTC).astimezone(tz).replace(tzinfo=None) == wall
            }
            if len(candidates) != 1:
                raise ValueError("ambiguous_or_nonexistent")
            changes[key] = candidates.pop().isoformat()
        except (ValueError, TypeError) as err:
            raise HomeAssistantError("invalid_local_datetime:" + key) from err
    for key in ("comfort_start", "comfort_end", "weekend_start", "weekend_end"):
        value = changes.get(key)
        if isinstance(value, str) and len(value) == 8 and value.endswith(":00"):
            changes[key] = value[:5]
    if isinstance(changes.get("zones"), list):
        changes["zones"] = [normalize_dates(z) if isinstance(z, dict) else z for z in changes["zones"]]
    return changes
