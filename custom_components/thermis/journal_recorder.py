"""Explicit, additive recovery of missing records and degree-day statistics."""

import re
from datetime import datetime

from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from .core.history import local_day_bounds
from .core.models import finite
from .core.thermal_model import weighted_degree_days


def moment(value):
    result = (
        value
        if isinstance(value, datetime)
        else dt_util.parse_datetime(value)
        if isinstance(value, str)
        else dt_util.utc_from_timestamp(value)
    )
    if result is None:
        raise HomeAssistantError("invalid_statistic_timestamp")
    return result if result.tzinfo else result.replace(tzinfo=dt_util.get_default_time_zone())


async def fetch(hass, ids, start, end, types):
    from homeassistant.components.recorder import get_instance
    from homeassistant.components.recorder.statistics import statistics_during_period

    return await get_instance(hass).async_add_executor_job(statistics_during_period, hass, start, end, ids, "day", None, types)


async def repair_day(c, value):
    try:
        day = datetime.strptime(value, "%Y-%m-%d").date().isoformat()
    except (ValueError, TypeError):
        raise HomeAssistantError("invalid_day") from None
    if day >= dt_util.as_local(dt_util.utcnow()).date().isoformat():
        raise HomeAssistantError("closed_days_only")
    rid = "gas-dag-" + day
    async with c.journal_lock:
        if rid in c.journal.data["records"]:
            raise HomeAssistantError("journal_record_already_exists")
        start, end = local_day_bounds(day, str(dt_util.get_default_time_zone()))
        ids = {c.settings["gas_meter"], c.settings["outdoor_temperature"]} - {""}
        rows = await fetch(c.hass, ids, start, end, {"change", "mean"})
        gas: dict = next(iter(rows.get(c.settings["gas_meter"], [])), {})
        outside: dict = next(iter(rows.get(c.settings["outdoor_temperature"], [])), {})
        amount = finite(gas.get("change"), 0, 1000)
        temperature = finite(outside.get("mean"), -60, 60)
        if amount is None:
            raise HomeAssistantError("gas_statistics_unavailable")
        dd, weighted = (
            weighted_degree_days(temperature, c.settings["degree_day_base"], int(day[5:7])) if temperature is not None else (None, None)
        )
        parameters = c.journal_parameters()
        ref = (
            max(parameters["reference_floor"], parameters["reference_intercept"] + parameters["reference_slope"] * dd)
            if parameters["enabled"] and dd is not None
            else None
        )
        record = {
            "record_id": rid,
            "recordtype": "dag",
            "datum": day,
            "status": "Hersteld (LTS)",
            "redenen": ["reconstructed_LTS_coverage_unverified"],
            "verbruik_m3": amount,
            "kosten_variabel_eur": None,
            "verwarming_m3": None,
            "douche_m3": None,
            "tapwater_overig_m3": None,
            "onbekend_m3": amount,
            "buiten_gemiddelde": temperature,
            "graaddagen": dd,
            "gewogen_graaddagen": weighted,
            "referentie_m3": ref,
            "gesimuleerd_m3": None,
            "comfort_graaduren": None,
            "warmtevraag_min": None,
            "warmtevraag_cycli": None,
            "meetdekking": None,
            "modelversie": "thermis-native-LTS-1",
            "causal_savings": False,
        }
        c.journal.data["records"][rid] = record
        c.journal.data["delivery"][rid] = {"status": "pending", "attempts": 0}
        await c.save()
        c.note("journal_record_reconstructed", day=day)
        return {"created": True, "record": record, "recorder_changes": 0, "physical_commands": 0}


async def fill_degree_days(c, value):
    try:
        start = dt_util.start_of_local_day(datetime.strptime(value, "%Y-%m-%d").replace(tzinfo=dt_util.get_default_time_zone()))
    except (TypeError, ValueError):
        raise HomeAssistantError("invalid_day") from None
    end = dt_util.start_of_local_day()
    if not 0 < (end - start).days <= 3650:
        raise HomeAssistantError("degree_day_range")
    ids = [c.settings["degree_day_statistic"], c.settings["weighted_degree_day_statistic"]]
    if any(re.fullmatch(r"[a-z0-9_]+:[a-z0-9_]+", str(s)) is None for s in ids) or ids[0] == ids[1]:
        raise HomeAssistantError("select_existing_degree_day_statistic_ids")
    source = c.settings["outdoor_temperature"]
    if not source or not c.hass.services.has_service("recorder", "import_statistics"):
        raise HomeAssistantError("degree_day_import_unavailable")
    async with c.journal_lock:
        temperatures = await fetch(c.hass, {source}, start, end, {"mean"})
        existing = await fetch(c.hass, set(ids), datetime(2000, 1, 1, tzinfo=dt_util.get_default_time_zone()), end, {"sum", "state"})
        generated: list[list[dict]] = [[], []]
        for index, sid in enumerate(ids):
            records = sorted(existing.get(sid, []), key=lambda row: moment(row["start"]))
            byday = {dt_util.as_local(moment(row["start"])).date().isoformat(): row for row in records}
            before = [row for row in records if moment(row["start"]) < start and finite(row.get("sum")) is not None]
            total = before[-1]["sum"] if before else 0.0
            for row in sorted(temperatures.get(source, []), key=lambda row: moment(row["start"])):
                at = dt_util.as_local(moment(row["start"]))
                key = at.date().isoformat()
                if key in byday:
                    total = finite(byday[key].get("sum")) if finite(byday[key].get("sum")) is not None else total
                    continue
                temperature = finite(row.get("mean"), -60, 60)
                if temperature is None or at >= end:
                    continue
                amount = weighted_degree_days(temperature, c.settings["degree_day_base"], at.month)[index]
                total += amount
                generated[index].append({"start": at.isoformat(), "state": round(amount, 4), "sum": round(total, 4)})
            if generated[index]:
                await c.hass.services.async_call(
                    "recorder",
                    "import_statistics",
                    {
                        "statistic_id": sid,
                        "name": "Local degree days" if index == 0 else "Weighted local degree days",
                        "source": sid.split(":")[0],
                        "unit_of_measurement": "K·d",
                        "has_mean": False,
                        "has_sum": True,
                        "stats": generated[index],
                    },
                    blocking=True,
                )
        c.journal.data["degree_day_checked"] = end.date().isoformat()
        await c.save()
        return {"added": sum(map(len, generated)), "existing_statistics_overwritten": 0, "physical_commands": 0}
