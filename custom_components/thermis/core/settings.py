"""One typed schema for config flow, options, panel and configuration imports."""

from __future__ import annotations

import hashlib
import json
import math
import re
from copy import deepcopy
from datetime import datetime

from .fields import FIELDS
from .planning import validate_schedule


def context_key(settings, *, ignore_thermostat=False):
    keys = (
        "zones",
        "presence",
        "weather",
        "outdoor_temperature",
        "outdoor_humidity",
        "degree_day_base",
        "comfort_temperature",
        "night_temperature",
        "away_temperature",
        "summer_mode",
    )
    values = {k: settings.get(k) for k in keys}
    if ignore_thermostat:
        # Keep adding/removing a thermostat distinct from replacing one.
        values["zones"] = [
            {**zone, "actuator": "climate.*"} if (zone.get("actuator") or "").startswith("climate.") else zone for zone in settings["zones"]
        ]
    return hashlib.sha256(json.dumps(values, sort_keys=True).encode()).hexdigest()[:16]


class InvalidSettings(ValueError):
    def __init__(self, errors):
        super().__init__("invalid_settings")
        self.errors = errors


def defaults():
    return {f["key"]: deepcopy(f["default"]) for f in FIELDS}


def validate(raw: dict, existing: dict | None = None) -> dict:
    if not isinstance(raw, dict):
        raise InvalidSettings({"base": "object_required"})
    result = defaults()
    result.update(existing or {})
    errors = {}
    bykey = {f["key"]: f for f in FIELDS}
    for key, value in raw.items():
        f = bykey.get(key)
        if f is None:
            errors[key] = "unknown_key"
            continue
        kind = f["kind"]
        valid = True
        if kind == "number":
            valid = (
                isinstance(value, (int, float))
                and not isinstance(value, bool)
                and math.isfinite(value)
                and f["minimum"] <= value <= f["maximum"]
            )
        elif kind == "boolean":
            valid = type(value) is bool
        elif kind == "sheet_entry":
            valid = isinstance(value, str) and (value == "" or re.fullmatch(r"[A-Za-z0-9_-]{1,128}", value) is not None)
        elif kind in ("weekdays", "choices", "zone_choices"):
            zones = raw.get("zones", result["zones"])
            options = (
                [z.get("id") for z in zones if isinstance(z, dict)]
                if kind == "zone_choices" and isinstance(zones, list)
                else f.get("options", [])
            )
            valid = (
                isinstance(value, list)
                and len(value) <= 40
                and all(isinstance(v, str) and v in options for v in value)
                and len(set(value)) == len(value)
            )
        elif kind == "select":
            valid = value in f["options"]
        elif kind == "entity":
            valid = isinstance(value, str) and (
                value == "" or re.fullmatch(r"[a-z_]+\.[a-z0-9_]+", value) is not None and value.split(".")[0] in f["domains"]
            )
        elif kind == "entities":
            valid = (
                isinstance(value, list)
                and len(value) <= 40
                and all(
                    isinstance(e, str) and re.fullmatch(r"[a-z_]+\.[a-z0-9_]+", e) is not None and e.split(".")[0] in f["domains"]
                    for e in value
                )
                and len(set(value)) == len(value)
            )
        elif kind in ("text", "integration"):
            valid = isinstance(value, str) and len(value) <= 128 and not any(ord(c) < 32 for c in value)
        elif kind == "time":
            valid = isinstance(value, str) and re.fullmatch(r"(?:[01]\d|2[0-3]):[0-5]\d", value) is not None
        elif kind == "datetime":
            try:
                valid = value == "" or isinstance(value, str) and datetime.fromisoformat(value).tzinfo is not None
            except (TypeError, ValueError):
                valid = False
        elif kind == "airco_units":
            valid = isinstance(value, list)
        elif kind == "zones":
            valid = isinstance(value, list) and len(value) <= 30
            if valid:
                ids = set()
                targets = set()
                for z in value:
                    if not isinstance(z, dict) or set(z) - {
                        "id",
                        "name",
                        "temperature",
                        "humidity",
                        "co2",
                        "voc",
                        "actuator",
                        "window",
                        "area",
                        "device",
                        "select_options",
                        "number_min",
                        "number_max",
                        "floor",
                        "control_enabled",
                        "control_zones",
                        "minimum_sources",
                        "aggregation",
                        "source_max_age",
                        "temperature_sources",
                        "humidity_sources",
                        "co2_sources",
                        "voc_sources",
                        "schedule",
                        "calendar",
                        "calendar_policy",
                        "planned_return",
                        "return_target",
                        "external_controller",
                        "ownership_reviewed",
                        "hvac_program_enabled",
                        "hvac_on_time",
                        "hvac_off_time",
                        "hvac_program_temperature",
                    }:
                        valid = False
                        break
                    if (
                        type(z.get("hvac_program_enabled", False)) is not bool
                        or any(
                            re.fullmatch(r"(?:[01]\d|2[0-3]):[0-5]\d", str(z.get(k, "06:30"))) is None
                            for k in ("hvac_on_time", "hvac_off_time")
                        )
                        or type(z.get("hvac_program_temperature", 19)) not in (int, float)
                        or not 5 <= z.get("hvac_program_temperature", 19) <= 32
                    ):
                        valid = False
                    zid = z.get("id")
                    actuator = z.get("actuator", "")
                    if not isinstance(zid, str) or not re.fullmatch(r"[a-z0-9_]{1,48}", zid) or zid in ids:
                        valid = False
                        break
                    ids.add(zid)
                    if not isinstance(z.get("name", ""), str) or len(z.get("name", "")) > 80:
                        valid = False
                        break
                    for role in ["temperature", "humidity", "co2", "voc", "actuator", "window"]:
                        eid = z.get(role, "")
                        if not isinstance(eid, str) or (eid and re.fullmatch(r"[a-z_]+\.[a-z0-9_]+", eid) is None):
                            valid = False
                        if eid and eid.split(".")[0] not in (
                            {"climate", "fan", "select", "number"}
                            if role == "actuator"
                            else {"binary_sensor", "input_boolean"}
                            if role == "window"
                            else {"sensor"}
                        ):
                            valid = False
                    if actuator and actuator in targets:
                        valid = False
                    targets.add(actuator)
                    if z.get("floor", "") not in ("", "begane_grond", "eerste_verdieping", "zolder"):
                        valid = False
                    if type(z.get("control_enabled", True)) is not bool:
                        valid = False
                    if type(z.get("minimum_sources", 1)) is not int or not 1 <= z.get("minimum_sources", 1) <= 20:
                        valid = False
                    if z.get("aggregation", "mean") not in ("mean", "median"):
                        valid = False
                    for role in ("temperature", "humidity", "co2", "voc"):
                        sources = z.get(role + "_sources", [])
                        if (
                            not isinstance(sources, list)
                            or len(sources) > 20
                            or any(not isinstance(e, str) or re.fullmatch(r"sensor\.[a-z0-9_]+", e) is None for e in sources)
                            or len(set(sources)) != len(sources)
                        ):
                            valid = False
                    selected = z.get("control_zones", [])
                    if (
                        not isinstance(selected, list)
                        or any(not isinstance(e, str) for e in selected)
                        or len(set(selected)) != len(selected)
                    ):
                        valid = False
                    ages = z.get("source_max_age", {})
                    if not isinstance(ages, dict) or any(
                        not isinstance(e, str)
                        or re.fullmatch(r"sensor\.[a-z0-9_]+", e) is None
                        or type(age) is not int
                        or not 60 <= age <= 86400
                        for e, age in ages.items()
                    ):
                        valid = False
                    try:
                        validate_schedule(z.get("schedule", []))
                        maximum_target = 32 if "comfort_temperature" in result else 100
                        if any(not 5 <= row["target"] <= maximum_target for row in z.get("schedule", [])):
                            valid = False
                        planned = z.get("planned_return", "")
                        if planned and (not isinstance(planned, str) or datetime.fromisoformat(planned).tzinfo is None):
                            valid = False
                    except (ValueError, TypeError, KeyError):
                        valid = False
                    calendar = z.get("calendar", "")
                    if not isinstance(calendar, str) or calendar and re.fullmatch(r"calendar\.[a-z0-9_]+", calendar) is None:
                        valid = False
                    if z.get("calendar_policy", "observe") not in ("observe", "away", "comfort"):
                        valid = False
                    if (
                        z.get("external_controller", "unknown") not in ("unknown", "none", "node_red", "other")
                        or type(z.get("ownership_reviewed", False)) is not bool
                    ):
                        valid = False
                    return_target = z.get("return_target", 20 if "comfort_temperature" in result else 25)
                    if (
                        type(return_target) not in (int, float)
                        or not math.isfinite(return_target)
                        or not 5 <= return_target <= (32 if "comfort_temperature" in result else 100)
                    ):
                        valid = False
                    options = z.get("select_options", [])
                    if not isinstance(options, list) or len(options) > 10 or any(not isinstance(o, str) or len(o) > 80 for o in options):
                        valid = False
                    for k in ["number_min", "number_max"]:
                        v = z.get(k, 0 if k == "number_min" else 100)
                        if not isinstance(v, (int, float)) or not math.isfinite(v) or not -10000 <= v <= 10000:
                            valid = False
                    if z.get("number_min", 0) >= z.get("number_max", 100):
                        valid = False
                if valid and any(set(z.get("control_zones", [])) - ids for z in value):
                    valid = False
        elif kind == "text":
            valid = isinstance(value, str) and len(value) <= 160
        if not valid:
            errors[key] = "invalid_value"
        else:
            result[key] = deepcopy(value)
    for lower, upper in [
        ("min_temperature", "max_temperature"),
        ("humidity_low", "humidity_high"),
        ("co2_low", "co2_high"),
        ("voc_low", "voc_high"),
        ("boost_min_minutes", "boost_max_minutes"),
        ("base_percentage", "boost_percentage"),
    ]:
        if lower in result and result[lower] >= result[upper]:
            errors[lower] = "must_be_lower"
    if "base_percentage" in result and result["fallback_percentage"] < result["base_percentage"]:
        errors["fallback_percentage"] = "below_base"
    if "frost_temperature" in result and result["frost_temperature"] > result["max_temperature"]:
        errors["frost_temperature"] = "above_maximum"
    if bool(result["vacation_start"]) != bool(result["vacation_end"]):
        errors["vacation_start"] = "both_dates_required"
    if result["vacation_start"] and result["vacation_end"] and not errors:
        if datetime.fromisoformat(result["vacation_start"]) >= datetime.fromisoformat(result["vacation_end"]):
            errors["vacation_end"] = "must_be_later"
    if result["office_start"] >= result["office_end"]:
        errors["office_end"] = "must_be_later"
    if result["presence_strategy"] == "person_with_motion" and not result["presence"].startswith("person."):
        errors["presence"] = "person_required"
    if result["decision_log_enabled"] and (not result["decision_sheets_entry"] or not result["decision_sheet_tab"].strip()):
        errors["decision_sheets_entry"] = "spreadsheet_required"
    if any(c in result["decision_sheet_tab"] for c in "[]:*?/\\"):
        errors["decision_sheet_tab"] = "invalid_tab_name"
    if set(result["ignored_zones"]) - {z["id"] for z in result["zones"]}:
        errors["ignored_zones"] = "unknown_zone"
    from .airco import validate_units

    try:
        validate_units(result["airco_units"], result["zones"])
    except (ValueError, KeyError, TypeError):
        errors["airco_units"] = "invalid_airco_units"
    if result["airco_humidity_low"] >= result["airco_humidity_high"]:
        errors["airco_humidity_low"] = "must_be_lower"
    if result["airco_log_enabled"] and (not result["airco_sheets_entry"] or not result["airco_sheet_tab"].strip()):
        errors["airco_sheets_entry"] = "spreadsheet_required"
    if (
        any(c in result["airco_sheet_tab"] for c in "[]:*?/\\")
        or result["airco_log_enabled"]
        and result["decision_log_enabled"]
        and result["airco_sheets_entry"] == result["decision_sheets_entry"]
        and result["airco_sheet_tab"] == result["decision_sheet_tab"]
    ):
        errors["airco_sheet_tab"] = "separate_tab_required"
    if (
        result["airco_notification_service"]
        and re.fullmatch(r"notify\.mobile_app_[a-z0-9_]+", result["airco_notification_service"]) is None
    ):
        errors["airco_notification_service"] = "mobile_app_service_required"
    service = result["notification_service"]
    if service and re.fullmatch(r"notify\.mobile_app_[a-z0-9_]+", service) is None:
        errors["notification_service"] = "mobile_app_service_required"
    if errors:
        raise InvalidSettings(errors)
    return result


def import_config(document: dict, domain: str) -> dict:
    if set(document) != {"domain", "version", "settings"} or document["domain"] != domain or document["version"] != 1:
        raise InvalidSettings({"base": "configuration_version"})
    result = validate(document["settings"])
    result["mode"] = "shadow"
    return result


def overrides(settings):
    """Store deviations only, so returning to a default really removes an override."""
    base = defaults()
    return {key: value for key, value in settings.items() if key in base and value != base[key]}
