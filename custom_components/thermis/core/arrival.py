"""Opt-in estimated arrival and recognisable legacy advice, without retaining GPS or titles."""

import math
from datetime import datetime, timedelta

from .heating import in_window
from .models import finite


def estimated_arrival(now, settings, person, calendar, home):
    result = {"minutes": None, "at": None, "source": "unknown", "away_calendar": False}
    if not settings["arrival_enabled"]:
        return {**result, "source": "disabled"}
    if person and person.get("state") == "home":
        return {**result, "minutes": 0, "at": now.isoformat(), "source": "home"}
    if calendar and calendar.get("state") == "on":
        attrs = calendar.get("attributes", {})
        location = str(attrs.get("location") or "").casefold()
        title = str(attrs.get("message") or "").casefold()
        terms = [s.strip().casefold() for s in settings["arrival_home_terms"].split(",") if s.strip()]
        words = [s.strip().casefold() for s in settings["arrival_away_words"].split(",") if s.strip()]
        away = bool(location and not any(s in location for s in terms)) or any(s in title for s in words)
        end = attrs.get("end_time")
        try:
            end = datetime.fromisoformat(end) if isinstance(end, str) else None
        except ValueError:
            end = None
        if away and end and end.tzinfo:
            minutes = max(0, (end - now).total_seconds() / 60) + settings["arrival_travel_minutes"]
            return {
                **result,
                "minutes": minutes,
                "at": (now + timedelta(minutes=minutes)).isoformat(),
                "source": "calendar",
                "away_calendar": True,
            }
    if (
        person
        and person.get("state") not in ("unknown", "unavailable", "home")
        and now.timestamp() - person.get("reported", 0) <= settings["arrival_location_max_age"]
    ):
        attrs = person.get("attributes", {})
        coordinates = [
            finite(attrs.get("latitude"), -90, 90),
            finite(attrs.get("longitude"), -180, 180),
            finite(home[0], -90, 90),
            finite(home[1], -180, 180),
        ]
        if all(v is not None for v in coordinates):
            lat, lon, home_lat, home_lon = (math.radians(v) for v in coordinates if v is not None)
            a = math.sin((lat - home_lat) / 2) ** 2 + math.cos(lat) * math.cos(home_lat) * math.sin((lon - home_lon) / 2) ** 2
            distance = 6371 * 2 * math.asin(min(1, math.sqrt(a)))
            minutes = max(5, distance / settings["arrival_speed_kmh"] * 60)
            return {
                **result,
                "minutes": minutes,
                "at": (now + timedelta(minutes=minutes)).isoformat(),
                "source": "distance",
                "distance_km": round(distance, 1),
            }
    return result


def advice_estimate(now, settings, inside, outside, rates, price, arrival, heat_rate=None):
    at = datetime.fromisoformat(arrival["at"]) if arrival.get("at") else now
    target = (
        settings["comfort_temperature"]
        if in_window(at, settings["comfort_start"], settings["comfort_end"])
        else settings["night_temperature"]
    )
    delta = max(0, target - inside) if inside is not None else None
    learned = rates.get("heating", {})
    speed = learned.get("value") if learned.get("ready") else None
    source = "qualified_learned_rate"
    if speed is None and settings["previous_model_enabled"] and outside is not None:
        heat_rate = heat_rate if finite(heat_rate, 0.2, 2.5) is not None else 0.6
        loss = settings["previous_model_loss"] * max(0, 19 - outside) / 24 * settings["arrival_heat_k_per_m3"]
        speed = max(0.2, heat_rate * settings["arrival_heat_k_per_m3"] - loss)
        source = "previous_fixed_model_provisional"
    minutes = delta / speed * 60 + 10 if delta is not None and speed else None
    gas = settings["previous_model_storage"] * delta if settings["previous_model_enabled"] and delta is not None else None
    return {
        "target": target,
        "deficit": delta,
        "warming_minutes": minutes,
        "warming_source": source if speed else "learning",
        "gas_m3": gas,
        "cost_eur": gas * price if gas is not None and price is not None else None,
        "arrival_minutes": arrival.get("minutes"),
        "start_at": (at - timedelta(minutes=minutes)).isoformat() if minutes is not None and arrival.get("at") else None,
        "kind": "provisional_estimate_not_measured",
        "causal_savings": False,
    }


def thermostat_program(zone, settings, now, decision):
    if not zone.get("hvac_program_enabled"):
        return
    if decision.get("reason") == "frost":
        decision["hvac_mode"] = "heat"
        return
    active = in_window(now, zone.get("hvac_on_time", "06:30"), zone.get("hvac_off_time", "21:00"))
    decision["hvac_mode"] = "heat" if active else "off"
    if active and decision["reason"] in ("comfort", "night", "weekly_schedule"):
        decision.update(
            desired=max(settings["min_temperature"], min(settings["max_temperature"], zone.get("hvac_program_temperature", 19))),
            reason="thermostat_program",
        )
    elif not active:
        decision["reason"] = "thermostat_program_off"
