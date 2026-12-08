"""Independent AC policy, validated schedules and observational forecasts."""

import math
import re
from datetime import datetime
from statistics import median

from .models import finite
from .planning import scheduled, validate_schedule

MODES = ("auto", "cool", "dry", "off")


def validate_units(units, zones):
    if not isinstance(units, list) or len(units) > 20:
        raise ValueError("airco_units")
    ids, targets = set(), {z.get("actuator") for z in zones if z.get("actuator")}
    allowed = {
        "id",
        "name",
        "zone",
        "actuator",
        "energy",
        "power",
        "window",
        "enabled",
        "schedule",
        "external_controller",
        "ownership_reviewed",
    }
    for unit in units:
        if not isinstance(unit, dict) or set(unit) - allowed:
            raise ValueError("airco_unit")
        uid = unit.get("id")
        if not isinstance(uid, str) or not re.fullmatch(r"[a-z0-9_]{1,48}", uid) or uid in ids:
            raise ValueError("airco_id")
        ids.add(uid)
        if unit.get("zone") not in {z["id"] for z in zones}:
            raise ValueError("airco_zone")
        if not isinstance(unit.get("name", ""), str) or len(unit.get("name", "")) > 80:
            raise ValueError("airco_name")
        for key, domains in {
            "actuator": ["climate"],
            "energy": ["sensor"],
            "power": ["sensor"],
            "window": ["binary_sensor", "input_boolean"],
        }.items():
            value = unit.get(key, "")
            if not isinstance(value, str) or (
                value and (not re.fullmatch(r"[a-z_]+\.[a-z0-9_]+", value) or value.split(".")[0] not in domains)
            ):
                raise ValueError("airco_entity")
        if not unit.get("actuator") or unit["actuator"] in targets:
            raise ValueError("airco_duplicate_target")
        targets.add(unit["actuator"])
        if type(unit.get("enabled", True)) is not bool or type(unit.get("ownership_reviewed", False)) is not bool:
            raise ValueError("airco_boolean")
        if unit.get("external_controller", "unknown") not in ("unknown", "none", "node_red", "other"):
            raise ValueError("airco_owner")
        rows = unit.get("schedule", [])
        if not isinstance(rows, list) or any(
            not isinstance(r, dict)
            or set(r) != {"days", "start", "end", "target", "mode"}
            or r["mode"] not in MODES
            or finite(r["target"], 16, 30) is None
            for r in rows
        ):
            raise ValueError("airco_schedule")
        validate_schedule([{k: v for k, v in row.items() if k != "mode"} for row in rows])


def plan(unit, settings, now, zone, actual, presence, vacation, override=None):
    mode, target = settings["airco_policy"], settings["airco_cool_target"]
    schedule_active = not unit.get("schedule")
    for row in unit.get("schedule", []):
        if scheduled({"schedule": [row]}, now) is not None:
            mode, target, schedule_active = row["mode"], row["target"], True
            break
    temperature, humidity = zone.get("temperature"), zone.get("humidity")
    reason = "airco_comfort"
    if override:
        mode, target, schedule_active = override["mode"], override["target"], True
    if not schedule_active:
        mode, reason = "off", "airco_outside_schedule"
    elif mode == "auto":
        if temperature is not None and temperature > target + (0 if actual == "cool" else settings["airco_hysteresis"]):
            mode, reason = "cool", "airco_too_warm"
        elif humidity is not None and humidity >= (settings["airco_humidity_low"] if actual == "dry" else settings["airco_humidity_high"]):
            mode, reason = "dry", "airco_too_humid"
        else:
            mode, reason = "off", "airco_target_reached"
    if override:
        reason = "airco_temporary_plan"
    if vacation or presence is False and not settings["airco_when_away"]:
        mode, reason = "off", "airco_away"
    blocked = None
    if mode != "off":
        if presence is None:
            blocked = "airco_presence_unknown"
        elif temperature is None or mode == "dry" and humidity is None:
            blocked = "airco_missing_measurement"
        elif mode == "dry" and temperature < settings["airco_dry_min_temperature"]:
            mode, reason = "off", "airco_too_cold_to_dry"
    return {
        "mode": mode,
        "target": target if mode == "cool" else None,
        "humidity_target": settings["airco_humidity_low"],
        "reason": reason,
        "blocked": blocked,
    }


def forecast(history, uid, mode, current, target, context):
    metric = "temperature" if mode == "cool" else "humidity"
    result = {
        "ready": False,
        "reason": "airco_learning",
        "points": [],
        "minutes": None,
        "metric": metric,
        "samples": 0,
        "kind": "observed_conditionally_not_causal",
    }
    if mode not in ("cool", "dry") or current is None or target is None:
        return result
    rows = [r for r in history if r["unit"] == uid and r.get("context") == context]
    rates, start, previous = [], None, None
    for row in rows:
        if row.get("actual_mode") != mode or row.get(metric) is None or previous and row["at"] - previous["at"] > 150:
            start = None
        if row.get("actual_mode") != mode or row.get(metric) is None:
            previous = row
            continue
        start = start or row
        if row["at"] - start["at"] >= 600:
            rates.append((row[metric] - start[metric]) / ((row["at"] - start["at"]) / 60))
            start = row
        previous = row
    result["samples"] = len(rates)
    if len(rates) < 3:
        return result
    slope = median(rates)
    spread = median(abs(v - slope) for v in rates)
    if slope >= (-0.005 if mode == "cool" else -0.03) or spread > abs(slope):
        return result
    minutes = (target - current) / slope
    if not 0 < minutes <= 180 or not math.isfinite(minutes):
        return result
    at = rows[-1]["at"]
    result.update(
        ready=True,
        reason="airco_forecast_conditional",
        minutes=round(minutes),
        rate=slope,
        points=[
            {
                "at": datetime.fromtimestamp(at + m * 60, __import__("datetime").timezone.utc).isoformat(),
                "value": current + slope * m,
                "low": current + (slope - spread) * m,
                "high": current + (slope + spread) * m,
            }
            for m in range(0, min(60, math.ceil(minutes)) + 1, 10)
        ],
    )
    return result
