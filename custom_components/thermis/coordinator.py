"""Observe existing sources, persist qualified records, and audit every actuator request."""

from __future__ import annotations

import logging
import math
from collections import deque
from dataclasses import asdict
from datetime import datetime, timedelta
from typing import Any

from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.storage import Store
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator
from homeassistant.util import dt as dt_util

from .const import DOMAIN, VERSION
from .control import Control
from .core.heating import forecast, learned_rates, target
from .core.history import merge_records, meter_delta
from .core.models import Sample, finite
from .core.safety import Gate
from .core.settings import validate
from .core.tariffs import Tariff, allocate, cost
from .core.ventilation import Drying, heat_loss, psychrometrics
from .core.zephyr_prices import from_plan
from .dates import normalize_dates
from .sources import Sources

LOGGER = logging.getLogger(__name__)


class Coordinator(Control, Sources, DataUpdateCoordinator):
    def __init__(self, hass, entry):
        super().__init__(hass, LOGGER, name=DOMAIN, update_interval=timedelta(minutes=1), config_entry=entry)
        self.entry = entry
        self.settings = validate(dict(entry.options))
        self.gate = Gate()
        self.init_control()
        self.electricity_tariffs = []
        self.mode = "shadow"  # restart/reload always disarms, regardless of persisted requested mode
        self.records = []
        self.observations: deque[dict[str, Any]] = deque(maxlen=20000)
        self.events: deque[dict[str, Any]] = deque(maxlen=500)
        self.overrides = {}
        self.drying = {}
        self.last_actions = {}
        self.previous_meter = None
        self.weather = []
        self.weather_at = None
        self.issues = []
        self.model_days = []
        self.store = Store(hass, 1, f"{DOMAIN}.{entry.entry_id}.history")

    async def restore(self):
        try:
            saved = await self.store.async_load() or {}
            self.records = merge_records([], saved.get("records", []))
            self.observations.extend(saved.get("observations", [])[-20000:])
            self.events.extend(saved.get("events", [])[-500:])
            self.model_days = saved.get("model_days", [])[-365:]
            now = dt_util.utcnow().timestamp()
            self.overrides = {
                k: v
                for k, v in saved.get("overrides", {}).items()
                if isinstance(v, dict)
                and finite(v.get("until")) is not None
                and v["until"] > now
                and finite(v.get("value"), 0, 100) is not None
            }
        except (ValueError, TypeError, KeyError, HomeAssistantError):
            LOGGER.warning("%s local history could not be restored", DOMAIN)
            self.events.append({"code": "storage_restore_failed", "at": dt_util.utcnow().isoformat()})
        self.gate.armed = False
        self.mode = "shadow"

    def snapshot(self):
        return {
            "records": self.records,
            "observations": list(self.observations),
            "events": list(self.events),
            "overrides": self.overrides,
            "model_days": self.model_days,
        }

    async def save(self):
        await self.store.async_save(self.snapshot())

    def state(self, key):
        entity = self.settings.get(key, "")
        return self.hass.states.get(entity) if entity else None

    def read(self, entity, now, role, maximum_age=None):
        st = self.hass.states.get(entity) if entity else None
        value = finite(st.state) if st is not None else None
        unit = st.attributes.get("unit_of_measurement", "") if st is not None else ""
        if role == "temperature":
            if unit in ("°F", "F") and value is not None:
                value = (value - 32) * 5 / 9
            elif unit not in ("°C", "C"):
                value = None
            if finite(value, -40, 70) is None:
                value = None
        elif role == "humidity":
            if unit != "%" or finite(value, 0, 100) is None:
                value = None
        elif role == "co2":
            if unit != "ppm" or finite(value, 0, 100000) is None:
                value = None
        elif role == "voc":
            if unit not in ("µg/m³", "μg/m³", "µg/m3") or finite(value, 0, 100000) is None:
                value = None
        elif role == "gas_meter":
            if unit not in ("m³", "m3") or finite(value, 0) is None:
                value = None
        elif role == "energy_meter":
            if unit == "Wh" and value is not None:
                value /= 1000
            elif unit != "kWh":
                value = None
        elif role == "power":
            if unit == "kW" and value is not None:
                value *= 1000
            elif unit != "W":
                value = None
        at = getattr(st, "last_reported", None) or getattr(st, "last_updated", None)
        sample = Sample(value, at, unit)
        maximum_age = maximum_age if maximum_age is not None else self.settings["stale_seconds"]
        valid = sample.valid(now, maximum_age)
        if entity and not valid:
            age = (now - at).total_seconds() if at and at.tzinfo else None
            reason = (
                "source_missing"
                if st is None
                else "source_unavailable"
                if st.state in ("unknown", "unavailable")
                else "source_invalid"
                if value is None
                else "source_timestamp_invalid"
                if age is None or age < 0
                else "source_stale"
            )
            self.issues.append({"code": reason, "role": role, "entity": entity, "age_seconds": age, "maximum_age_seconds": maximum_age})
        return value if valid else None

    def boolean(self, entity):
        st = self.hass.states.get(entity) if entity else None
        if st is None:
            return None
        if st.state in ("on", "home", "active", "occupied"):
            return True
        if st.state in ("off", "not_home", "idle", "clear"):
            return False
        return None

    def vacation(self, now):
        start = self.settings["vacation_start"]
        end = self.settings["vacation_end"]
        return self.boolean(self.settings["vacation"]) is True or bool(
            start and end and datetime.fromisoformat(start) <= now < datetime.fromisoformat(end)
        )

    def actual(self, zone):
        st = self.hass.states.get(zone.get("actuator", ""))
        if st is None or st.state in ("unavailable", "unknown"):
            return None
        domain = st.domain
        if domain == "climate":
            return finite(st.attributes.get("temperature"))
        if domain == "fan":
            return finite(st.attributes.get("percentage"), 0, 100)
        if domain == "number":
            value = finite(st.state)
            lo = zone.get("number_min", 0)
            hi = zone.get("number_max", 100)
            return (value - lo) / (hi - lo) * 100 if value is not None and hi > lo else None
        if domain == "select":
            options = zone.get("select_options", [])
            return 100 * (options.index(st.state) + 1) / len(options) if st.state in options else None
        return None

    async def get_weather(self, now):
        entity = self.settings["weather"]
        if not entity or self.weather_at is not None and (now - self.weather_at).total_seconds() < 1800:
            return
        self.weather_at = now
        try:
            response = await self.hass.services.async_call(
                "weather", "get_forecasts", {"entity_id": entity, "type": "hourly"}, blocking=True, return_response=True
            )
            st = self.hass.states.get(entity)
            unit = st.attributes.get("temperature_unit") if st else None
            self.weather = []
            for item in (response or {}).get(entity, {}).get("forecast", [])[:96]:
                at = dt_util.parse_datetime(str(item.get("datetime")))
                temp = finite(item.get("temperature"), -80, 80)
                if at is None or at.tzinfo is None or temp is None:
                    continue
                if unit == "°F":
                    temp = (temp - 32) * 5 / 9
                elif unit != "°C":
                    continue
                self.weather.append(
                    {
                        "at": dt_util.as_utc(at).isoformat(),
                        "temperature": temp,
                        "wind": item.get("wind_speed"),
                        "sun": item.get("cloud_coverage"),
                    }
                )
        except HomeAssistantError:
            self.issues.append({"code": "weather_forecast_unavailable"})

    def read_zephyr_prices(self, now):
        self.electricity_tariffs = []
        if self.settings["electricity_price_source"] != "zephyr":
            return
        # This is the same read-only planner.view() used by zephyr/plan. No ZEPHYR settings or controls are changed.
        entries = self.hass.config_entries.async_loaded_entries("zephyr")
        if len(entries) != 1:
            self.issues.append({"code": "zephyr_not_loaded_or_ambiguous"})
            return
        planner = getattr(getattr(entries[0], "runtime_data", None), "planner", None)
        try:
            self.electricity_tariffs = from_plan(planner.view()) if planner else []
        except (ValueError, TypeError, KeyError, AttributeError, AssertionError):
            self.issues.append({"code": "zephyr_prices_invalid"})
        if not any(t.start <= now < t.end for t in self.electricity_tariffs):
            self.issues.append({"code": "zephyr_current_price_missing"})

    def tariff(self, now):
        if DOMAIN == "thermis":
            key = "gas_price"
            price = self.settings["manual_gas_price"]
            unit = "€/m³"
        else:
            if self.settings["electricity_price_source"] == "zephyr":
                return self.electricity_tariffs
            key = "electricity_price"
            price = self.settings["manual_electricity_price"]
            unit = "€/kWh"
        entity = self.settings.get(key, "")
        start = now - timedelta(days=365)
        end = now + timedelta(days=1)
        if entity:
            st = self.state(key)
            if st is None or st.attributes.get("unit_of_measurement") != unit:
                return []
            price = self.read(entity, now, "price")
            if price is None:
                return []
            # Only trust explicit validity. An unbounded current entity is observation-only.
            found = False
            forecast_rows = st.attributes.get("forecast", [])
            for index, row in enumerate(forecast_rows):
                if not isinstance(row, dict):
                    continue
                a = dt_util.parse_datetime(str(row.get("start_date", row.get("start", ""))))
                b = dt_util.parse_datetime(str(row.get("end_date", row.get("end", ""))))
                # Zonneplan electricity entries are contract slots; next published start closes this slot.
                # Never infer the final slot's end, or reuse electricity logic for daily gas.
                if key == "electricity_price" and b is None and "electricity_price" in row and index + 1 < len(forecast_rows):
                    next_row = forecast_rows[index + 1]
                    if isinstance(next_row, dict):
                        candidate = dt_util.parse_datetime(str(next_row.get("start_date", "")))
                        if a and candidate and a.tzinfo and candidate.tzinfo and (candidate - a).total_seconds() in (900, 1800, 3600):
                            b = candidate
                if a and b and a.tzinfo and b.tzinfo and a <= now < b:
                    start = a
                    end = b
                    found = True
                    break
            if not found:
                a = dt_util.parse_datetime(str(st.attributes.get("valid_from", "")))
                b = dt_util.parse_datetime(str(st.attributes.get("valid_to", "")))
                if a and b and a.tzinfo and b.tzinfo and a <= now < b:
                    start = a
                    end = b
                else:
                    self.issues.append({"code": "tariff_validity_unknown"})
                    return []
        try:
            return [
                Tariff(
                    start,
                    end,
                    price,
                    self.settings.get("gas_price_all_in", True),
                    self.settings.get("energy_tax", 0),
                    self.settings.get("supplier_markup", 0),
                    self.settings.get("vat", 0),
                )
            ]
        except ValueError:
            self.issues.append({"code": "invalid_tariff"})
            return []

    async def _async_update_data(self):
        now = dt_util.utcnow()
        local = dt_util.as_local(now)
        self.issues = []
        await self.get_weather(now)
        now = dt_util.utcnow()
        local = dt_util.as_local(now)
        presence = self.boolean(self.settings["presence"])
        vacation = self.vacation(now)
        outside = self.read(self.settings["outdoor_temperature"], now, "temperature")
        outside_rh = self.read(self.settings["outdoor_humidity"], now, "humidity")
        outside_abs = psychrometrics(outside, outside_rh)["absolute_humidity"]
        shower = self.boolean(self.settings["shower"])
        pause = self.boolean(self.settings["manual_pause"])
        paused = bool(self.settings["manual_pause"]) and pause is not False
        self.read_zephyr_prices(now)
        zones = []
        for z in self.settings["zones"]:
            samples = {role: self.zone_sample(z, now, role) for role in ("temperature", "humidity", "co2", "voc")}
            temperature, humidity, co2, voc = [samples[role]["value"] for role in ("temperature", "humidity", "co2", "voc")]
            actual = self.actual(z)
            override = self.overrides.get(z["id"])
            window = self.boolean(z.get("window", ""))
            psych = psychrometrics(temperature, humidity)
            previous = [o for o in self.observations if o.get("zone") == z["id"]][-3000:]
            gradient = None
            if previous and humidity is not None and previous[-1].get("humidity") is not None:
                elapsed = (now.timestamp() - previous[-1]["at"]) / 60
                if 0 < elapsed <= 10:
                    gradient = (humidity - previous[-1]["humidity"]) / elapsed
            if DOMAIN == "thermis":
                workday = self.boolean(self.settings["workday"])
                decision = asdict(
                    target(
                        z,
                        self.settings,
                        local,
                        present=presence,
                        vacation=vacation,
                        window=window,
                        temperature=temperature,
                        actual=actual,
                        override=override,
                        workday=workday,
                    )
                )
                rates = learned_rates(previous, self.settings["learning_samples"])
                prediction = (
                    forecast(local, temperature, self.weather, rates, self.settings, z, presence, vacation, override)
                    if temperature is not None
                    else []
                )
            else:
                dry = self.drying.setdefault(z["id"], Drying())
                decision = dry.evaluate(
                    self.settings,
                    now.timestamp(),
                    rh=samples["humidity"]["peak"]
                    if samples["humidity"]["peak"] is not None and samples["humidity"]["peak"] >= self.settings["humidity_high"]
                    else humidity,
                    gradient=gradient,
                    shower=shower,
                    co2=samples["co2"]["peak"],
                    voc=samples["voc"]["peak"],
                    cooking=self.boolean(self.settings["cooking"]),
                    manual=paused or bool(override and now.timestamp() < override["until"]),
                    actual=actual,
                    outside_absolute=outside_abs,
                    inside_absolute=psych["absolute_humidity"],
                )
                if override and now.timestamp() < override["until"]:
                    decision["desired"] = max(self.settings["base_percentage"], override["value"])
                decision.update(zone=z["id"], actual=actual, kind="calculated")
                rates = {}
                prediction = []
            st = self.hass.states.get(z.get("actuator", ""))
            heating = st.attributes.get("hvac_action") == "heating" if st else None
            if paused:
                decision["blocked"] = "manual_override"
            self.observations.append(
                {
                    "at": now.timestamp(),
                    "zone": z["id"],
                    "temperature": temperature,
                    "humidity": humidity,
                    "co2": co2,
                    "voc": voc,
                    "heating": heating,
                    "actual": actual,
                    "desired": decision["desired"],
                    "shower": shower,
                    "presence": presence,
                    "outside": outside,
                    "reason": decision["reason"],
                }
            )
            decision["blocked"] = decision.get("blocked") or (
                None
                if self.gate.armed and self.mode == "automatic"
                else "approval_required"
                if self.gate.armed and self.mode == "advice"
                else "not_armed"
                if self.mode in ("automatic", "advice")
                else self.mode
            )
            if not z.get("control_enabled", True):
                decision["blocked"] = "analysis_only"
            zones.append(
                {
                    **z,
                    "temperature": temperature,
                    "humidity": humidity,
                    "co2": co2,
                    "voc": voc,
                    **psych,
                    "samples": samples,
                    "humidity_gradient": gradient,
                    "decision": decision,
                    "rates": rates,
                    "shower_source": "configured_sensor" if self.settings["shower"] else "not_configured",
                    "forecast": prediction,
                    "heat_loss_w_estimated": heat_loss(self.settings["airflow"], temperature, outside, self.settings["heat_recovery"])
                    if DOMAIN == "aeris" and temperature is not None and outside is not None
                    else None,
                }
            )
        tariffs = self.tariff(now)
        price = next((t.unit_price for t in tariffs if t.start <= now < t.end), None)
        meter_key = "gas_meter" if DOMAIN == "thermis" else "energy_meter"
        meter_entity = self.settings.get(meter_key, "")
        meter = self.read(meter_entity, now, meter_key)
        meter_state = self.hass.states.get(meter_entity) if meter_entity else None
        meter_at = (getattr(meter_state, "last_reported", None) or getattr(meter_state, "last_updated", None)) if meter_state else None
        if self.previous_meter is not None and meter is not None and meter_at is not None and meter_at > self.previous_meter[0]:
            at, old = self.previous_meter
            delta, quality = meter_delta(old, meter, (meter_at - at).total_seconds(), self.settings["stale_seconds"])
            amount_cost = cost(at, meter_at, delta, tariffs) if delta is not None else None
            warm = self.read(self.settings.get("warm_water", ""), now, "temperature") if DOMAIN == "thermis" else None
            heating = (
                any(
                    z["decision"].get("actual") is not None
                    and self.hass.states.get(z.get("actuator", ""))
                    and self.hass.states.get(z["actuator"]).attributes.get("hvac_action") == "heating"
                    for z in zones
                )
                if zones
                else None
            )
            allocation = (
                allocate(delta, heating, shower, None if warm is None else warm >= self.settings.get("hot_water_threshold", 29))
                if DOMAIN == "thermis" and delta is not None
                else None
            )
            record = {
                "id": at.isoformat(),
                "start": at.isoformat(),
                "end": meter_at.isoformat(),
                "amount": delta,
                "cost": amount_cost,
                "quality": quality,
                "allocation_estimated": allocation,
            }
            self.records = merge_records(self.records, [record])
        if meter is not None and meter_at is not None:
            self.previous_meter = (meter_at, meter)
        elif meter is None:
            self.previous_meter = None
        cutoff = (now - timedelta(hours=72)).timestamp()
        while self.observations and self.observations[0].get("at", 0) < cutoff:
            self.observations.popleft()
        today = [r for r in self.records if dt_util.as_local(datetime.fromisoformat(r["start"])).date() == local.date()]
        measured = sum(r["amount"] for r in today if r.get("amount") is not None)
        priced = [r for r in today if r.get("cost") is not None]
        totals = {
            "amount_observed_today": measured,
            "cost_observed_today": sum(r["cost"] for r in priced) if priced else None,
            "priced_intervals": len(priced),
            "observed_intervals": len(today),
            "period": "since_installation_observations",
            "fixed_daily": self.settings.get("fixed_daily", 0),
            "savings": None,
            "reference_method": "not_yet_calibrated",
        }
        data = {
            "domain": DOMAIN,
            "timestamp": now.timestamp(),
            "timezone": str(dt_util.get_default_time_zone()),
            "control": self.control,
            "proposals": self.proposal_list(now),
            "electricity_source": self.settings["electricity_price_source"],
            "electricity_price": next((t.unit_price for t in self.electricity_tariffs if t.start <= now < t.end), None),
            "electricity_tariffs": [
                {"start": t.start.isoformat(), "end": t.end.isoformat(), "price": t.unit_price} for t in self.electricity_tariffs
            ],
            "version": VERSION,
            "at": now.isoformat(),
            "mode": self.mode,
            "armed": self.gate.armed,
            "outside": outside,
            "presence": presence,
            "vacation": vacation,
            "shower": shower,
            "price": price,
            "tariffs": [{"start": t.start.isoformat(), "end": t.end.isoformat(), "price": t.unit_price} for t in tariffs],
            "zones": zones,
            "totals": totals,
            "issues": self.issues.copy(),
            "events": list(self.events),
            "weather": self.weather,
            "history": list(self.observations),
            "model_days": self.model_days,
        }
        await self.process_control(data)
        data["proposals"] = self.proposal_list(now)
        self.store.async_delay_save(self.snapshot, 60)
        return data

    def note(self, code, **data):
        self.events.append({"at": dt_util.utcnow().isoformat(), "code": code, **data})
        self.store.async_delay_save(self.snapshot, 1)

    async def set_settings(self, changes):
        settings = validate(normalize_dates(changes), self.settings)
        for zone in settings["zones"]:
            actuator = zone.get("actuator", "")
            allowed = ("climate",) if DOMAIN == "thermis" else ("fan", "select", "number")
            if actuator and actuator.split(".")[0] not in allowed:
                raise HomeAssistantError("unsupported_actuator")
        # Panel updates do not grant physical authority. Runtime mode is still explicit.
        self.settings = settings
        self.disarm()
        self.mode = "shadow"
        self.hass.config_entries.async_update_entry(self.entry, options=settings)
        self.note("settings_updated_shadow")
        await self.async_request_refresh()

    async def request(self, zone_id, value, *, approved=False, snapshot=None):
        """The only physical path; no service names accepted from the caller."""
        zone = next((z for z in self.settings["zones"] if z["id"] == zone_id), None)
        if zone is None:
            raise HomeAssistantError("unknown_zone")
        now = dt_util.utcnow()
        actuator = zone.get("actuator", "")
        state = self.hass.states.get(actuator)
        fresh = (
            state is not None
            and state.state not in ("unavailable", "unknown")
            and 0 <= (now - (getattr(state, "last_reported", None) or state.last_updated)).total_seconds() <= self.settings["stale_seconds"]
        )
        epoch = self.control_epoch
        current = next((z for z in (snapshot or self.data or {}).get("zones", []) if z["id"] == zone_id), None)
        source_id = current["decision"].get("source_zone", zone_id) if current else zone_id
        source = next((z for z in self.settings["zones"] if z["id"] == source_id), zone)
        roles = ("temperature",) if DOMAIN == "thermis" else ("humidity", "co2", "voc")
        fresh = fresh and any(self.zone_sample(source, now, role)["value"] is not None for role in roles)
        fresh = fresh and zone.get("control_enabled", True) and source.get("control_enabled", True)
        if (
            current is None
            or current["decision"].get("desired") != value
            or current["decision"].get("blocked") not in (None, "shadow", "not_armed", "approval_required")
        ):
            fresh = False
        if zone.get("window") and self.boolean(zone["window"]) is not False:
            fresh = False
        if self.settings["manual_pause"] and self.boolean(self.settings["manual_pause"]) is not False:
            fresh = False
        if zone_id in self.overrides and self.overrides[zone_id]["until"] > now.timestamp():
            fresh = False
        minimum = (
            max(5, self.settings.get("frost_temperature", 5), self.settings.get("min_temperature", 5))
            if DOMAIN == "thermis"
            else self.settings["base_percentage"]
        )
        maximum = self.settings.get("max_temperature", 100)
        if state is not None and DOMAIN == "thermis":
            minimum = max(minimum, state.attributes.get("min_temp", minimum))
            maximum = min(maximum, state.attributes.get("max_temp", maximum))
        # Any enabled automation mentioning this target is conservatively considered an owner.
        from .conflicts import conflicting_controllers

        conflicts = await conflicting_controllers(self.hass, actuator)

        async def send(target_entity, desired):
            if epoch != self.control_epoch or not self.gate.armed:
                raise HomeAssistantError("authority_changed")
            domain = target_entity.split(".")[0]
            if DOMAIN == "thermis" and domain == "climate":
                service = "set_temperature"
                payload = {"temperature": desired}
            elif DOMAIN == "aeris" and domain == "fan":
                service = "set_percentage"
                payload = {"percentage": max(self.settings["base_percentage"], desired)}
            elif DOMAIN == "aeris" and domain == "select":
                options = zone.get("select_options", [])
                if not options:
                    raise HomeAssistantError("configure_select_options")
                option = options[min(len(options) - 1, max(0, math.ceil(desired / 100 * len(options)) - 1))]
                if state is None or option not in state.attributes.get("options", []):
                    raise HomeAssistantError("unsupported_option")
                service = "select_option"
                payload = {"option": option}
            elif DOMAIN == "aeris" and domain == "number":
                lo = zone.get("number_min", 0)
                hi = zone.get("number_max", 100)
                number_value = lo + (hi - lo) * desired / 100
                if state is None or not state.attributes.get("min", lo) <= number_value <= state.attributes.get("max", hi):
                    raise HomeAssistantError("device_limit")
                service = "set_value"
                payload = {"value": number_value}
            else:
                raise HomeAssistantError("unsupported_actuator")
            await self.hass.services.async_call(domain, service, {"entity_id": target_entity, **payload}, blocking=True)
            self.last_actions[zone_id] = now

        reason = await self.gate.dispatch(
            mode=self.mode,
            approved=approved,
            target=actuator,
            value=value,
            minimum=minimum,
            maximum=maximum,
            fresh=fresh,
            conflict=bool(conflicts),
            last_action=self.last_actions.get(zone_id),
            now=now,
            minimum_interval=self.settings["min_switch_seconds"],
            send=send,
        )
        self.note("action_blocked" if reason else "action_sent", zone=zone_id, value=value, reason=reason)
        return {"sent": reason is None, "blocked": reason}
