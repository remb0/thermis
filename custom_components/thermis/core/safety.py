"""Final actuator boundary: every UI, API and approval path uses this gate."""

from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime
from typing import Awaitable, Callable

from .models import finite

MODES = ("monitoring", "shadow", "advice", "automatic", "paused")


@dataclass
class Gate:
    # Deliberately never persisted. Loading a config cannot grant authority.
    armed: bool = False

    async def dispatch(
        self,
        *,
        mode: str,
        approved: bool,
        target: str,
        value: float,
        minimum: float,
        maximum: float,
        fresh: bool,
        conflict: bool,
        last_action: datetime | None,
        now: datetime,
        minimum_interval: float,
        send: Callable[[str, float], Awaitable[None]],
    ) -> str | None:
        if mode not in ("advice", "automatic"):
            return mode if mode in MODES else "invalid_mode"
        if not self.armed:
            return "not_armed"
        if mode == "advice" and not approved:
            return "approval_required"
        if not fresh:
            return "sensor_unavailable_or_stale"
        if conflict:
            return "competing_controller"
        if finite(value, minimum, maximum) is None:
            return "device_limit"
        if last_action is not None and (now - last_action).total_seconds() < minimum_interval:
            return "minimum_switch_interval"
        await send(target, value)
        return None
