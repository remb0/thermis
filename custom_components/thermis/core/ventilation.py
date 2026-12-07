"""Humidity physics and stateful hysteretic drying, never below base airflow."""

from __future__ import annotations

import math
from dataclasses import dataclass

from .models import finite


def psychrometrics(temperature: float | None, rh: float | None) -> dict:
    temperature = finite(temperature, -40, 70)
    rh = finite(rh, 0, 100)
    if temperature is None or rh is None:
        return {"absolute_humidity": None, "dew_point": None}
    vapor = rh / 100 * 6.112 * math.exp(17.62 * temperature / (243.12 + temperature))
    absolute = 216.7 * vapor / (273.15 + temperature)
    log = math.log(max(vapor / 6.112, 1e-12))
    return {"absolute_humidity": round(absolute, 3), "dew_point": round(243.12 * log / (17.62 - log), 3) if rh > 0 else None}


@dataclass
class Drying:
    boosted_at: float | None = None
    dry_since: float | None = None
    last_percentage: float = 0
    last_change: float | None = None

    def evaluate(
        self,
        settings: dict,
        now: float,
        *,
        rh: float | None,
        gradient: float | None,
        shower: bool | None,
        co2: float | None,
        voc: float | None,
        cooking: bool | None,
        manual: bool,
        actual: float | None,
        outside_absolute: float | None,
        inside_absolute: float | None,
    ) -> dict:
        base = max(10, settings["base_percentage"])
        high = max(base, settings["boost_percentage"])
        # Manual override never sends a physical change, including in otherwise automatic mode.
        if manual:
            return {"desired": max(base, actual or base), "reason": "manual_override", "blocked": "manual_override"}
        if rh is None and co2 is None and voc is None and shower is None:
            desired = max(base, settings["fallback_percentage"])
            reason = "missing_sensors"
        else:
            air_bad = (co2 is not None and co2 >= settings["co2_high"]) or (voc is not None and voc >= settings["voc_high"])
            wet = (
                shower is True
                or cooking is True
                or (rh is not None and rh >= settings["humidity_high"])
                or (gradient is not None and gradient >= settings["humidity_rise"])
            )
            if wet or air_bad:
                if self.boosted_at is None:
                    self.boosted_at = now
                self.dry_since = None
                desired = high
                reason = "air_quality" if air_bad else "shower_or_humidity"
            elif self.boosted_at is not None:
                elapsed = now - self.boosted_at
                dry = rh is not None and rh <= settings["humidity_low"] and shower is False
                dry = dry and (co2 is None or co2 <= settings["co2_low"]) and (voc is None or voc <= settings["voc_low"])
                if dry and self.dry_since is None:
                    self.dry_since = now
                if not dry:
                    self.dry_since = None
                if (
                    elapsed >= settings["boost_min_minutes"] * 60
                    and self.dry_since is not None
                    and now - self.dry_since >= settings["dry_confirm_minutes"] * 60
                ):
                    self.boosted_at = None
                    self.dry_since = None
                    desired = base
                    reason = "dry"
                elif elapsed >= settings["boost_max_minutes"] * 60:
                    # Exhausted timed boost cannot suppress ongoing unhealthy air.
                    desired = max(base, settings["fallback_percentage"])
                    reason = "boost_limit_check_sensors"
                else:
                    desired = high
                    reason = "drying"
            else:
                desired = base
                reason = "base_ventilation"
        if self.last_change is not None and now - self.last_change < settings["min_switch_seconds"] and desired < self.last_percentage:
            desired = self.last_percentage
            reason = "minimum_switch_interval"
        if desired != self.last_percentage:
            self.last_change = now
            self.last_percentage = desired
        return {
            "desired": desired,
            "reason": reason,
            "blocked": None,
            "outdoor_dries": None if outside_absolute is None or inside_absolute is None else outside_absolute < inside_absolute,
            "boost_seconds": None if self.boosted_at is None else max(0, now - self.boosted_at),
        }


def heat_loss(airflow_m3_h: float, inside: float, outside: float, recovery: float) -> float:
    """Sensible ventilation heat loss W; excludes latent load and infiltration."""
    if finite(airflow_m3_h, 0, 5000) is None or finite(recovery, 0, 1) is None:
        raise ValueError("airflow")
    return 0.34 * airflow_m3_h * max(0, inside - outside) * (1 - recovery)
