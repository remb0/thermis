"""Owned daily accounting, conservative gas allocation and immutable imported records.

This derived journal never changes source meters or Recorder statistics. Legacy records
retain their original fields and status; a final imported record cannot be overwritten.
"""

from __future__ import annotations

import calendar
import copy
import hashlib
import json
from datetime import UTC, date, datetime
from zoneinfo import ZoneInfo

from .history import local_day_bounds, meter_delta
from .models import finite
from .thermal_model import weighted_degree_days

CLASSES = ("verwarming", "douche", "tapwater_overig", "onbekend")
MEANS = ("outside", "inside", "humidity", "solar", "wind", "target")


def allocation(previous, current, valid):
    if not valid or previous.get("heat") is None or current.get("heat") is None or current.get("shower") is None:
        return "onbekend"
    wet = current["shower"] or previous.get("shower") or current.get("shower_changed", False)
    a, b = finite(previous.get("hot")), finite(current.get("hot"))
    if current["heat"] == "heating" or previous["heat"] == "heating":
        return (
            "verwarming"
            if current["heat"] == previous["heat"] == "heating" and not wet and a is not None and b is not None and max(a, b) < 40
            else "onbekend"
        )
    if wet:
        return "douche"
    return "tapwater_overig" if a is not None and b is not None and b >= 45 and b - a >= 5 else "onbekend"


def model_values(day, parameters, fraction=1):
    def average(key):
        count = day.get(key + "_seconds", 0)
        return day.get(key + "_sum", 0) / count if count else None

    outside, target, inside, solar = (average(k) for k in ("outside", "target", "inside", "solar"))
    reference = simulated = check = None
    if parameters.get("enabled") and outside is not None:
        reference = (
            max(
                parameters["reference_floor"],
                parameters["reference_intercept"] + parameters["reference_slope"] * max(0, parameters["degree_day_base"] - outside),
            )
            * fraction
        )
        if target is not None and solar is not None:
            delta = day.get("target_last", target) - day.get("target_first", target)
            simulated = (
                parameters["hot_water"]
                + max(
                    0,
                    parameters["loss"] * max(0, target - outside)
                    + parameters["storage"] * delta
                    + parameters["solar"] * solar / 100
                    + parameters["intercept"],
                )
            ) * fraction
        if inside is not None and solar is not None:
            check = (
                parameters["hot_water"]
                + max(0, parameters["loss"] * max(0, inside - outside) + parameters["solar"] * solar / 100 + parameters["intercept"])
            ) * fraction
    return {
        "reference": reference,
        "simulated": simulated,
        "actual_temperature_model": check,
        "causal_savings": False,
        "method": "imported_fixed_model_provisional",
    }


def new_day(day, timezone):
    start, end = local_day_bounds(day, timezone)
    return {
        "day": day,
        "start": start.timestamp(),
        "end": end.timestamp(),
        "amount": 0.0,
        "cost": 0.0,
        "cost_missing": 0.0,
        "observed_seconds": 0.0,
        "meter_seconds": 0.0,
        "estimated_amount": 0.0,
        "classes": dict.fromkeys(CLASSES, 0.0),
        "comfort_degree_hours": 0.0,
        "under_comfort_minutes": 0.0,
        "heat_minutes": 0.0,
        "heat_cycles": 0,
        "short_cycles": 0,
        "cycle_minutes": 0.0,
        "max_cycle_minutes": 0.0,
        "flags": [],
        "provenance": "thermis_observed",
    }


def segments(start, end, timezone):
    cursor = start
    while cursor < end:
        day = datetime.fromtimestamp(cursor, UTC).astimezone(ZoneInfo(timezone)).date().isoformat()
        _, boundary = local_day_bounds(day, timezone)
        stop = min(end, boundary.timestamp())
        yield day, stop - cursor
        cursor = stop


class DayJournal:
    def __init__(self, data=None):
        self.data = copy.deepcopy(data or {})
        self.data.setdefault("days", {})
        self.data.setdefault("records", {})
        self.data.setdefault("delivery", {})
        self.data.setdefault("counters", {})

    def seed(self, document, timezone):
        """Explicit, idempotent administrator import; no implicit read of old helpers."""
        if not isinstance(document, dict) or set(document) - {
            "records",
            "current",
            "sample",
            "counters",
            "imported_at",
            "annual",
            "metadata",
        }:
            raise ValueError("migration_document")
        rows = document.get("records", [])
        if not isinstance(rows, list) or len(rows) > 5000 or len(json.dumps(document, allow_nan=False)) > 2_000_000:
            raise ValueError("migration_size")
        digest = hashlib.sha256(json.dumps(document, sort_keys=True, allow_nan=False).encode()).hexdigest()
        if self.data.get("import_digest") == digest:
            return {"imported": 0, "unchanged": True}
        if self.data.get("import_digest"):
            raise ValueError("migration_already_imported")
        incoming = []
        for item in rows:
            row = item.get("record") if isinstance(item, dict) else None
            if not isinstance(row, dict) or not isinstance(row.get("record_id"), str):
                raise ValueError("migration_record")
            rid = row["record_id"]
            if not (rid.startswith("gas-dag-") or rid.startswith("gas-maand-")) or len(rid) > 32:
                raise ValueError("migration_record_id")
            date.fromisoformat(rid[8:] if rid.startswith("gas-dag-") else rid[10:] + "-01")
            incoming.append((rid, copy.deepcopy(row), bool(item.get("exported"))))
        current = document.get("current")
        if current:
            day = date.fromisoformat(current["day"]).isoformat()
            if not isinstance(current.get("attributes"), dict):
                raise ValueError("migration_day")
            a, day_row = current["attributes"], new_day(day, timezone)
            for name in CLASSES:
                value = finite(a.get("dag_" + name), 0)
                day_row["classes"][name] = value or 0
            day_row["amount"] = sum(day_row["classes"].values())
            day_row.update(
                cost=finite(a.get("dag_kosten"), 0) or 0,
                cost_missing=finite(a.get("kosten_ontbrekend"), 0) or 0,
                observed_seconds=(finite(a.get("vensters"), 0) or 0) * 300,
                meter_seconds=(finite(a.get("geldige_vensters"), 0) or 0) * 300,
                comfort_degree_hours=finite(a.get("comfort_graaduren"), 0) or 0,
                under_comfort_minutes=finite(a.get("comfort_minuten_onder"), 0) or 0,
                heat_minutes=finite(a.get("warmtevraag_min"), 0) or 0,
                heat_cycles=int(finite(a.get("warmtevraag_cycli"), 0) or 0),
                short_cycles=int(finite(a.get("korte_cycli"), 0) or 0),
                cycle_minutes=finite(a.get("cyclus_lopend_min"), 0) or 0,
                max_cycle_minutes=finite(a.get("max_cyclus_min"), 0) or 0,
                target_first=finite(a.get("doel_begin")),
                target_last=finite(a.get("doel_eind")),
                provenance="legacy_cutover_plus_native",
            )
            for key, old in zip(MEANS, ("buiten", "binnen", "vocht", "zon", "wind", "doel")):
                day_row[key + "_sum"] = (finite(a.get(old + "_som")) or 0) * 300
                day_row[key + "_seconds"] = (finite(a.get(old + "_aantal"), 0) or 0) * 300
            if not a.get("volledig") or not a.get("accumulatie_volledig"):
                day_row["flags"].append("imported_partial_day")
            self.data["days"][day] = day_row
        sample = document.get("sample")
        if sample:
            if finite(sample.get("at"), 0) is None or finite(sample.get("meter"), 0) is None:
                raise ValueError("migration_sample")
            self.data["previous"] = copy.deepcopy(sample)
        for rid, row, exported in incoming:
            if self.data["records"].get(rid, {}).get("status") != "Definitief":
                self.data["records"][rid] = row
            self.data["delivery"][rid] = {
                "status": "exported" if exported else "pending",
                "attempts": int(finite(row.get("export_pogingen"), 0, 10000) or 0),
                "provenance": "legacy_queue",
            }
        counters = document.get("counters", {})
        if not isinstance(counters, dict) or len(counters) > 100 or any(finite(v, 0) is None for v in counters.values()):
            raise ValueError("migration_counters")
        self.data["counters"].update(counters)
        annual = document.get("annual")
        if annual is not None:
            if (
                not isinstance(annual, dict)
                or type(annual.get("year")) is not int
                or not 1990 <= annual["year"] <= 2200
                or finite(annual.get("gas"), 0) is None
            ):
                raise ValueError("migration_annual")
            self.data["annual"] = {
                "year": annual["year"],
                "gas": annual["gas"],
                "provenance": "imported_counter_then_observed",
                "coverage": "legacy_counter_coverage_unverified",
            }
        self.data["import_digest"] = digest
        self.data["imported_at"] = document.get("imported_at")
        metadata = document.get("metadata", {})
        if (
            not isinstance(metadata, dict)
            or set(metadata) - {"last_success", "last_error", "last_proposal", "validation"}
            or any(v is not None and (not isinstance(v, str) or len(v) > 255) for v in metadata.values())
        ):
            raise ValueError("migration_metadata")
        self.data["migration_metadata"] = metadata
        self.data["last_success"] = metadata.get("last_success")
        self.data["last_error"] = metadata.get("last_error")
        return {"imported": len(incoming), "unchanged": False}

    def observe(self, sample, timezone, parameters):
        now = sample["at"]
        previous = self.data.get("previous")
        if previous and now - previous["at"] < 30:
            return
        self.data["previous"] = copy.deepcopy(sample)
        if previous:
            elapsed = now - previous["at"]
            delta, quality = meter_delta(previous.get("meter"), sample.get("meter"), elapsed, 420)
            valid = quality == "measured" and delta is not None and delta <= 5 and previous.get("source") == sample.get("source")
            if not valid and delta is not None:
                delta = None
            kind = allocation(previous, sample, valid)
            chunks = list(segments(previous["at"], now, timezone)) if elapsed > 0 else []
            for day, seconds in chunks:
                row = self.data["days"].setdefault(day, new_day(day, timezone))
                if 0 < elapsed <= 420:
                    row["observed_seconds"] += seconds
                    for key in MEANS:
                        value = finite(previous.get(key))
                        if value is not None:
                            row[key + "_sum"] = row.get(key + "_sum", 0) + value * seconds
                            row[key + "_seconds"] = row.get(key + "_seconds", 0) + seconds
                    target, inside = finite(previous.get("target")), finite(previous.get("inside"))
                    if target is not None:
                        if row.get("target_first") is None:
                            row["target_first"] = target
                        row["target_last"] = target
                    if target is not None and inside is not None:
                        deficit = max(0, target - inside)
                        row["comfort_degree_hours"] += deficit * seconds / 3600
                        row["under_comfort_minutes"] += seconds / 60 if deficit > 0.05 else 0
                    if previous.get("heat") == "heating":
                        row["heat_minutes"] += seconds / 60
                        row["cycle_minutes"] += seconds / 60
                        row["max_cycle_minutes"] = max(row["max_cycle_minutes"], row["cycle_minutes"])
                    if previous.get("heat") != "heating" and sample.get("heat") == "heating":
                        row["heat_cycles"] += 1
                    if previous.get("heat") == "heating" and sample.get("heat") != "heating":
                        row["short_cycles"] += int(row["cycle_minutes"] <= 10)
                        row["cycle_minutes"] = 0
                    if previous.get("heat") == "heating" and finite(previous.get("return")) is not None:
                        row["return_sum"] = row.get("return_sum", 0) + previous["return"] * seconds
                        row["return_seconds"] = row.get("return_seconds", 0) + seconds
                if valid and delta is not None:
                    amount = delta * seconds / elapsed
                    annual = self.data.get("annual")
                    year = int(day[:4])
                    if annual is None or annual["year"] != year:
                        if annual:
                            self.data.setdefault("past_years", {})[str(annual["year"])] = copy.deepcopy(annual)
                        annual = self.data["annual"] = {
                            "year": year,
                            "gas": 0.0,
                            "provenance": "observed_counter",
                            "coverage": "observed_intervals_only",
                        }
                    annual["gas"] += amount
                    row["meter_seconds"] += seconds
                    row["amount"] += amount
                    row["classes"][kind] += amount
                    if len(chunks) > 1:
                        row["estimated_amount"] += amount
                    price = finite(previous.get("price"), 0)
                    if price is not None:
                        row["cost"] += amount * price
                    elif amount > 0:
                        row["cost_missing"] += amount
                elif quality == "reset" or sample.get("source") != previous.get("source"):
                    if "meter_reset_or_changed" not in row["flags"]:
                        row["flags"].append("meter_reset_or_changed")
        today = datetime.fromtimestamp(now, UTC).astimezone(ZoneInfo(timezone)).date().isoformat()
        self.data["days"].setdefault(today, new_day(today, timezone))
        for day, row in self.data["days"].items():
            if day < today and not row.get("closed"):
                self.close_day(day, parameters)
        for record in self.monthly():
            rid = record["record_id"]
            if record["maand"] < today[:7] and rid not in self.data["records"]:
                self.data["records"][rid] = record
                self.data["delivery"][rid] = {"status": "pending", "attempts": 0}
        self.data["days"] = dict(sorted(self.data["days"].items())[-800:])

    def report_day(self, day, parameters, until=None):
        row = self.data["days"][day]
        duration = min(until or row["end"], row["end"]) - row["start"]
        full = row["end"] - row["start"]
        means = {k: row.get(k + "_sum", 0) / row[k + "_seconds"] if row.get(k + "_seconds") else None for k in MEANS}
        coverage = min(100.0, row["meter_seconds"] / full * 100)
        reasons = list(row["flags"])
        if row["meter_seconds"] < full * 0.95 or row.get("outside_seconds", 0) < full * 0.9 or row["observed_seconds"] < full * 0.95:
            reasons.append("coverage_insufficient")
        if row["cost_missing"] > 0:
            reasons.append("tariff_missing")
        if row["estimated_amount"] > 0.001:
            reasons.append("midnight_allocation_estimated")
        dd, weighted = (
            weighted_degree_days(means["outside"], parameters.get("degree_day_base", 18), int(day[5:7]))
            if means["outside"] is not None
            else (None, None)
        )
        models = model_values(row, parameters, min(1.0, max(0, duration / full)))
        amount = row["amount"]
        return {
            "record_id": "gas-dag-" + day,
            "recordtype": "dag",
            "datum": day,
            "status": "Voorlopig" if reasons or until is not None else "Definitief",
            "redenen": reasons,
            "verbruik_m3": amount,
            "kosten_variabel_eur": row["cost"] if not row["cost_missing"] else None,
            **{k + "_m3": row["classes"][k] for k in CLASSES},
            "classificatie_verschil_m3": amount - sum(row["classes"].values()),
            "buiten_gemiddelde": means["outside"],
            "binnen_gemiddelde": means["inside"],
            "vocht_gemiddelde": means["humidity"],
            "zon_gemiddelde": means["solar"],
            "wind_gemiddelde": means["wind"],
            "doel_gemiddelde": means["target"],
            "graaddagen": dd,
            "gewogen_graaddagen": weighted,
            "referentie_m3": models["reference"],
            "gesimuleerd_m3": models["simulated"],
            "model_bij_werkelijke_binnentemp_m3": models["actual_temperature_model"],
            "referentie_min_simulatie_m3": models["reference"] - models["simulated"]
            if models["reference"] is not None and models["simulated"] is not None
            else None,
            "comfort_graaduren": row["comfort_degree_hours"],
            "minuten_onder_comfort": row["under_comfort_minutes"],
            "warmtevraag_min": row["heat_minutes"],
            "warmtevraag_cycli": row["heat_cycles"],
            "korte_cycli": row["short_cycles"],
            "max_cyclus_min": row["max_cycle_minutes"],
            "retour_gem_verwarming": row.get("return_sum", 0) / row["return_seconds"] if row.get("return_seconds") else None,
            "meetdekking": coverage,
            "modelversie": "thermis-native-journal-1",
            "classificatieversie": "conservative-v2",
            "woningmodelversie": "imported-fixed-provisional" if parameters.get("enabled") else "disabled",
            "gesimuleerd_status": "Provisional fixed model; not causal savings",
            "causal_savings": False,
            "provenance": row["provenance"],
        }

    def close_day(self, day, parameters):
        record = self.report_day(day, parameters)
        rid = record["record_id"]
        if self.data["records"].get(rid, {}).get("status") != "Definitief":
            self.data["records"][rid] = record
            self.data["delivery"].setdefault(rid, {"status": "pending", "attempts": 0})
        self.data["days"][day]["closed"] = True

    def monthly(self):
        groups: dict[str, list[dict]] = {}
        for row in self.data["records"].values():
            if row.get("recordtype") == "dag" and isinstance(row.get("datum"), str):
                groups.setdefault(row["datum"][:7], []).append(row)
        result = []
        for month, rows in sorted(groups.items()):
            expected = calendar.monthrange(int(month[:4]), int(month[5:]))[1]
            complete = len(rows) == expected and all(r.get("status") == "Definitief" for r in rows)
            record = {
                "record_id": "gas-maand-" + month,
                "recordtype": "maand",
                "maand": month,
                "dagen": len(rows),
                "dagen_in_maand": expected,
                "status": "Definitief" if complete else "Voorlopig",
                "redenen": [] if complete else ["incomplete_month"],
                "causal_savings": False,
            }
            for key in (
                "verbruik_m3",
                "kosten_variabel_eur",
                "verwarming_m3",
                "douche_m3",
                "tapwater_overig_m3",
                "onbekend_m3",
                "referentie_m3",
                "gesimuleerd_m3",
                "graaddagen",
                "gewogen_graaddagen",
                "comfort_graaduren",
            ):
                values = [finite(r.get(key)) for r in rows]
                record[key] = sum(v for v in values if v is not None) if all(v is not None for v in values) else None
            result.append(record)
        return result

    def public(self, now, timezone, parameters):
        today = datetime.fromtimestamp(now, UTC).astimezone(ZoneInfo(timezone)).date().isoformat()
        records = sorted(self.data["records"].values(), key=lambda r: r["record_id"])
        return {
            "today": self.report_day(today, parameters, now) if today in self.data["days"] else None,
            "records": records[-800:],
            "months": [r for r in self.monthly() if r["record_id"] not in self.data["records"]],
            "delivery": self.data["delivery"],
            "counters": self.data["counters"],
            "annual": self.data.get("annual"),
            "migration_metadata": self.data.get("migration_metadata", {}),
            "imported_at": self.data.get("imported_at"),
            "last_success": self.data.get("last_success"),
            "last_error": self.data.get("last_error"),
            "causal_savings": False,
        }
