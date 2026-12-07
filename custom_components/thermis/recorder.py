"""Read long-term statistics through HA's executor; no database mutations."""

from __future__ import annotations

from datetime import datetime, timedelta

from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .core.models import finite
from .core.thermal_model import backtest, fit, weighted_degree_days


async def reconstruct(coordinator, days: int) -> dict:
    if DOMAIN != "thermis":
        return {"supported": False, "reason": "gas_model_only"}
    from homeassistant.components.recorder import get_instance
    from homeassistant.components.recorder.statistics import statistics_during_period

    settings = coordinator.settings
    entities = {settings.get("gas_meter", ""), settings.get("outdoor_temperature", "")} - {""}
    if len(entities) != 2:
        return {"supported": True, "days": 0, "reason": "select_meter_and_outdoor"}
    # Today is incomplete. Native day period uses the HA timezone and handles DST.
    end = dt_util.start_of_local_day()
    start = end - timedelta(days=days)
    rows = await get_instance(coordinator.hass).async_add_executor_job(
        statistics_during_period, coordinator.hass, start, end, entities, "day", None, {"change", "mean"}
    )

    def date_key(value):
        at = value if isinstance(value, datetime) else dt_util.utc_from_timestamp(float(value))
        return dt_util.as_local(at).date().isoformat()

    gas = {date_key(r["start"]): r for r in rows.get(settings["gas_meter"], [])}
    outside = {date_key(r["start"]): r for r in rows.get(settings["outdoor_temperature"], [])}
    # LTS day means do not establish original sensor coverage: retain estimated quality.
    # Only explicit coverage may mark a day complete for fitting.
    output = []
    for day in sorted(gas.keys() & outside.keys()):
        amount = finite(gas[day].get("change"), 0, 1000)
        temperature = finite(outside[day].get("mean"), -60, 60)
        if amount is None or temperature is None:
            continue
        dd, weighted = weighted_degree_days(temperature, settings["degree_day_base"], int(day[5:7]))
        output.append(
            {
                "day": day,
                "gas": amount,
                "temperature": temperature,
                "dd": dd,
                "weighted_dd": weighted,
                "complete": False,
                "quality": "reconstructed_LTS_coverage_unverified",
                "cost": None,
            }
        )
    coordinator.model_days = output
    coordinator.note("history_reconstructed", days=len(output))
    await coordinator.save()
    return {
        "supported": True,
        "days": len(output),
        "model": fit(output, int(settings["minimum_model_days"]), int(settings["learning_days"])).__dict__,
        "backtest": backtest(output, int(settings["minimum_model_days"]), int(settings["learning_days"])),
        "note": "Historical tariffs and coverage are not inferred.",
    }
