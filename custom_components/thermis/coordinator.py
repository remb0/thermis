"""Observe existing sources, persist qualified records, and audit every actuator request."""

from __future__ import annotations

import asyncio
import copy
import logging
import math
from collections import deque
from dataclasses import asdict
from datetime import datetime, timedelta
from typing import Any

from homeassistant.core import Context
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.storage import Store
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator
from homeassistant.util import dt as dt_util

from .airco import Airco
from .conflicts import ownership_report
from .const import DOMAIN, VERSION
from .control import Control
from .core.absence import Absence
from .core.arrival import advice_estimate, estimated_arrival, thermostat_program
from .core.decision_log import DecisionLog
from .core.drying_model import Episodes
from .core.environment_model import fit_environment, predict_environment
from .core.exclusions import control_allowed, zone_excluded
from .core.forecast_validation import capture, evaluate
from .core.heating import forecast, learned_rates, target
from .core.history import GAS_RECORD_LIMIT, merge_records, meter_delta
from .core.models import Sample, finite
from .core.planning import anticipate, next_change, scheduled
from .core.quality import Quality
from .core.reference import daily_rows, reference_report, stage_models, ventilation_reference
from .core.safety import Gate
from .core.settings import context_key, overrides, validate
from .core.tariffs import Tariff, allocate, cost
from .core.ventilation import Drying, heat_loss, psychrometrics
from .core.zephyr_prices import from_plan
from .core.zonneplan import GAS, POWER, slots
from .dates import normalize_dates
from .decision_services import DecisionServices
from .external_control import device_report
from .journaling import Journaling
from .observability import Observability, actual_value
from .sources import Sources

LOGGER = logging.getLogger(__name__)


class Coordinator(Airco, DecisionServices, Control, Sources, Observability, Journaling, DataUpdateCoordinator):
    def __init__(self, hass, entry):
        super().__init__(hass, LOGGER, name=DOMAIN, update_interval=timedelta(minutes=1), config_entry=entry)
        self.entry = entry
        self.settings = validate(dict(entry.options))
        self.learning_context = context_key(self.settings)
        self.learning_change = {}
        self.reviews = {}
        self.external_notes = {}
        self.gate = Gate()
        self.init_control()
        self.init_airco()
        self.init_decision_services()
        self.init_observability()
        self.init_journal()
        self.quality = Quality()
        self.absence = Absence()
        self.absence_status = {}
        self.episodes = Episodes()
        self.forecast_records = []
        self.dispatch_lock = asyncio.Lock()
        self.electricity_tariffs = []
        self.mode = "shadow"  # restart/reload always disarms, regardless of persisted requested mode
        self.records = []
        self.observations: deque[dict[str, Any]] = deque(maxlen=20000)
        self.events: deque[dict[str, Any]] = deque(maxlen=500)
        self.overrides = {}
        self.drying = {}
        self.last_actions = {}
        self.previous_meter = None
        self.previous_water = None
        self.water_records = []
        self.weather = []
        self.weather_at = None
        self.issues = []
        self.model_days = []
        self.store = Store(hass, 1, f"{DOMAIN}.{entry.entry_id}.history")

    @staticmethod
    def learning_sources(settings, zone):
        roles = ("temperature", "humidity")
        return (
            tuple((role, zone.get(role + "_sources") or [zone.get(role)]) for role in roles),
            zone.get("source_max_age", {}),
            *(settings.get(key) for key in ("weather", "outdoor_temperature", "outdoor_humidity")),
        )

    def learning_start(self, zone, previous):
        if self.learning_change.get("context") == self.learning_context:
            return {
                "at": self.learning_change["at"],
                "reason": "sources_changed" if zone in self.learning_change["sources"] else "settings_changed",
            }
        if previous and any(
            row.get("zone") == zone and row.get("learning_context") not in (None, self.learning_context) for row in self.observations
        ):
            return {"at": dt_util.utc_from_timestamp(previous[0]["at"]).isoformat(), "reason": "first_observation"}
        return None

    async def restore(self):
        try:
            saved = await self.store.async_load() or {}
            # Legacy snapshots use the original full settings hash. Retain that
            # identity across thermostat replacements without rewriting samples.
            identity = saved.get("learning_identity")
            if (
                isinstance(identity, dict)
                and identity.get("inputs") == context_key(self.settings, ignore_thermostat=True)
                and isinstance(identity.get("context"), str)
                and len(identity["context"]) == 16
            ):
                self.learning_context = identity["context"]
            change = saved.get("learning_change")
            if isinstance(change, dict) and isinstance(change.get("at"), str) and isinstance(change.get("sources"), list):
                self.learning_change = change
            self.records = merge_records([], saved.get("records", []), GAS_RECORD_LIMIT)
            self.observations.extend(saved.get("observations", [])[-20000:])
            self.events.extend(saved.get("events", [])[-500:])
            self.model_days = saved.get("model_days", [])[-365:]
            self.manual_holds = {
                k: v
                for k, v in saved.get("manual_holds", {}).items()
                if isinstance(v, dict) and finite(v.get("until")) is not None and v["until"] > dt_util.utcnow().timestamp()
            }
            self.reviews = saved.get("reviews", {})
            self.external_notes = saved.get("external_notes", {})
            self.quality.tracks = saved.get("source_quality", {})
            self.episodes.active = saved.get("active_episodes", {})
            self.episodes.completed = saved.get("completed_episodes", [])[-100:]
            self.forecast_records = saved.get("forecast_records", [])[-4000:]
            self.action_audit = saved.get("action_audit", [])[-500:]
            self.water_records = saved.get("water_records", [])[-20000:]
            self.practice = saved.get("practice", {})
            self.decision_log = DecisionLog(saved.get("decision_log"))
            history = saved.get("decision_history")
            if isinstance(history, list):
                self.decision_history.extend(row for row in history[-100:] if isinstance(row, dict))
            self.airco_saved.update(saved.get("airco", {}))
            self.presence_motion = saved.get("presence_motion", {})
            self.absence = Absence(saved.get("absence"))
            from .core.journal import DayJournal

            self.journal = DayJournal(saved.get("journal"))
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
            "learning_identity": {"inputs": context_key(self.settings, ignore_thermostat=True), "context": self.learning_context},
            "learning_change": self.learning_change,
            "manual_holds": self.manual_holds,
            "source_quality": self.quality.tracks,
            "reviews": self.reviews,
            "external_notes": self.external_notes,
            "active_episodes": self.episodes.active,
            "completed_episodes": self.episodes.completed,
            "forecast_records": self.forecast_records,
            "action_audit": self.action_audit,
            "water_records": self.water_records,
            "practice": self.practice,
            "decision_log": self.decision_log.data,
            "decision_history": list(self.decision_history),
            "airco": self.airco_saved,
            "presence_motion": self.presence_motion,
            "absence": self.absence.dump(),
            "journal": self.journal.data,
        }

    async def save(self):
        await self.store.async_save(self.snapshot())

    async def flush_on_stop(self, event=None):
        self.disarm()
        self.disarm_airco()
        await self.stop_decision_delivery()
        task = getattr(self, "journal_task", None)
        if task and not task.done():
            task.cancel()
            try:
                await task
            except asyncio.CancelledError:
                pass
        await self.save()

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
        elif role == "water_meter":
            if unit in ("m³", "m3") and value is not None:
                value *= 1000
            elif unit not in ("L", "l"):
                value = None
            if finite(value, 0) is None:
                value = None
        elif role == "water_flow":
            if unit in ("m³/h", "m3/h") and value is not None:
                value *= 1000 / 60
            elif unit not in ("L/min", "l/min"):
                value = None
            if finite(value, 0, 10000) is None:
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
        zone = self.hass.states.get(self.settings["home_zone"])
        changed = zone.last_changed.timestamp() if zone else None
        self.absence_status = self.absence.update(
            now.timestamp(), zone.state if zone else None, self.settings["vacation_when_away"], changed
        )
        start = self.settings["vacation_start"]
        end = self.settings["vacation_end"]
        return (
            self.absence_status["active"]
            or self.settings.get("vacation_enabled", False)
            or self.boolean(self.settings["vacation"]) is True
            or bool(start and end and datetime.fromisoformat(start) <= now < datetime.fromisoformat(end))
        )

    def actual(self, zone):
        return actual_value(zone, self.hass.states.get(zone.get("actuator", "")))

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
                wind_value = finite(item.get("wind_speed"), 0, 1000)
                cloud_value = finite(item.get("cloud_coverage"), 0, 100)
                self.weather.append(
                    {
                        "at": dt_util.as_utc(at).isoformat(),
                        "temperature": temp,
                        "wind": item.get("wind_speed"),
                        "sun": item.get("cloud_coverage"),
                        "wind_ms": wind_value / (3.6 if st and st.attributes.get("wind_speed_unit") == "km/h" else 1)
                        if wind_value is not None
                        else None,
                        "solar_proxy": 1 - cloud_value / 100 if cloud_value is not None else None,
                    }
                )
        except HomeAssistantError:
            self.issues.append({"code": "weather_forecast_unavailable"})

    def read_zephyr_prices(self, now):
        self.electricity_tariffs = []
        if self.settings["electricity_price_source"] == "zonneplan":
            self.electricity_tariffs = slots(self.hass.states.get(POWER), now, "€/kWh")
            if not self.electricity_tariffs:
                self.issues.append({"code": "tariff_source_unavailable", "entity": POWER})
            return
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
        if self.settings["electricity_price_source"] == "zonneplan":
            rows = slots(self.hass.states.get(GAS), now, "€/m³")
            if not rows:
                self.issues.append({"code": "tariff_source_unavailable", "entity": GAS})
            return rows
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
            if st is None:
                self.issues.append({"code": "tariff_source_missing", "entity": entity})
                return []
            if st.attributes.get("unit_of_measurement") != unit:
                self.issues.append({"code": "tariff_unit_invalid", "entity": entity})
                return []
            if st.state in ("unknown", "unavailable"):
                self.issues.append({"code": "tariff_source_unavailable", "entity": entity})
                return []
            # A bounded contractual tariff stays valid without new identical state reports.
            price = finite(st.state, 0, 100)
            if price is None:
                self.issues.append({"code": "tariff_value_invalid", "entity": entity})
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
        await self.get_journal_weather(now)
        now = dt_util.utcnow()
        local = dt_util.as_local(now)
        presence = self.effective_presence(now)
        vacation = self.vacation(now)
        outside = self.read(self.settings["outdoor_temperature"], now, "temperature")
        outside_rh = self.read(self.settings["outdoor_humidity"], now, "humidity")
        outside_abs = psychrometrics(outside, outside_rh)["absolute_humidity"]
        shower = self.boolean(self.settings["shower"])
        pause = self.boolean(self.settings["manual_pause"])
        paused = self.settings.get("pause_enabled", False) or (bool(self.settings["manual_pause"]) and pause is not False)
        self.read_zephyr_prices(now)
        self.confirm_actions(now)
        weather_state = self.hass.states.get(self.settings["weather"]) if self.settings["weather"] else None
        attrs = weather_state.attributes if weather_state else {}
        wind = finite(attrs.get("wind_speed"), 0, 1000)
        wind = wind / 3.6 if wind is not None and attrs.get("wind_speed_unit") == "km/h" else wind
        cloud = finite(attrs.get("cloud_coverage"), 0, 100)
        solar = 1 - cloud / 100 if cloud is not None else None
        power = self.read(self.settings.get("power", ""), now, "power") if DOMAIN == "aeris" else None
        water_flow = self.read(self.settings.get("water_flow", ""), now, "water_flow") if DOMAIN == "aeris" else None
        water_meter = self.read(self.settings.get("water_meter", ""), now, "water_meter") if DOMAIN == "aeris" else None
        water_today = (
            self.read(
                self.settings.get("water_today", ""),
                now,
                "water_meter",
                maximum_age=(now - local.replace(hour=0, minute=0, second=0, microsecond=0)).total_seconds() + 3600,
            )
            if DOMAIN == "aeris"
            else None
        )
        water_state = self.state("water_meter")
        water_at = (getattr(water_state, "last_reported", None) or water_state.last_updated) if water_state else None
        if water_meter is not None and water_at:
            if self.previous_water and water_at > self.previous_water[0]:
                begin, old = self.previous_water
                delta, quality = meter_delta(old, water_meter, (water_at - begin).total_seconds(), self.settings["stale_seconds"])
                if delta is not None:
                    self.water_records = merge_records(
                        self.water_records,
                        [
                            {
                                "id": begin.isoformat(),
                                "start": begin.isoformat(),
                                "end": water_at.isoformat(),
                                "liters": delta,
                                "quality": quality,
                            }
                        ],
                    )
            self.previous_water = (water_at, water_meter)
        else:
            self.previous_water = None
        status_state = self.state("shower_status")
        shower_status = None
        if status_state and status_state.state not in ("unknown", "unavailable"):
            status_at = getattr(status_state, "last_reported", None) or status_state.last_updated
            if 0 <= (now - status_at).total_seconds() <= self.settings["stale_seconds"]:
                shower_status = str(status_state.state)[:80]
        tariffs = self.tariff(now)
        price = next((t.unit_price for t in tariffs if t.start <= now < t.end), None)
        person_state = self.state("presence")
        calendar_state = self.state("arrival_calendar")
        person_data = (
            {"state": person_state.state, "attributes": person_state.attributes, "reported": person_state.last_updated.timestamp()}
            if person_state
            else None
        )
        calendar_data = {"state": calendar_state.state, "attributes": calendar_state.attributes} if calendar_state else None
        arrival = estimated_arrival(now, self.settings, person_data, calendar_data, (self.hass.config.latitude, self.hass.config.longitude))
        zones = []
        for original_zone in self.settings["zones"]:
            excluded = zone_excluded(self.settings, original_zone)
            z = {**original_zone, "excluded": excluded, "control_enabled": control_allowed(self.settings, original_zone)}
            samples = {role: self.zone_sample(z, now, role) for role in ("temperature", "humidity", "co2", "voc")}
            temperature, humidity, co2, voc = [samples[role]["value"] for role in ("temperature", "humidity", "co2", "voc")]
            actual = self.actual(z)
            hold = self.hold_for(z["id"], now)
            calendar = await self.calendar_for(z, now)
            local_presence = presence
            if calendar["available"] and calendar["active"] and calendar["policy"] != "observe":
                local_presence = calendar["policy"] == "comfort"
            next_event = next_change(z, self.settings, local, actual, calendar_events=calendar["events"])
            owners = await ownership_report(self.hass, z.get("actuator", ""), z, self.reviews.get(z.get("actuator")))
            drying_model = {}
            environment = {}
            planning = {"next": next_event, "ready": True, "reason": "weekly_schedule"}
            override = self.overrides.get(z["id"])
            window = self.boolean(z.get("window", ""))
            psych = psychrometrics(temperature, humidity)
            context_observations = [
                o for o in self.observations if o.get("zone") == z["id"] and o.get("learning_context") == self.learning_context
            ]
            previous = context_observations[-3000:]
            gradient = None
            if previous and humidity is not None and previous[-1].get("humidity") is not None:
                elapsed = (now.timestamp() - previous[-1]["at"]) / 60
                if 0 < elapsed <= 10:
                    gradient = (humidity - previous[-1]["humidity"]) / elapsed
            policy_decision = None
            if DOMAIN == "thermis":
                workday = self.boolean(self.settings["workday"])
                decision = asdict(
                    target(
                        z,
                        self.settings,
                        local,
                        present=local_presence,
                        vacation=vacation,
                        window=window,
                        temperature=temperature,
                        actual=actual,
                        override=override,
                        workday=workday,
                    )
                )
                thermostat_program(z, self.settings, local, decision)
                rates = learned_rates(context_observations, self.settings["learning_samples"])
                arrival_advice = advice_estimate(local, self.settings, temperature, outside, rates, price, arrival)
                next_event = next_change(z, self.settings, local, decision["desired"], calendar_events=calendar["events"])
                if z["id"] == self.settings["journal_zone"] and arrival.get("at") and arrival.get("minutes", 0) > 0:
                    candidate = {
                        "at": arrival["at"],
                        "target": arrival_advice["target"],
                        "source": "planned_return",
                        "estimated": True,
                    }
                    if not next_event or datetime.fromisoformat(candidate["at"]) < datetime.fromisoformat(next_event["at"]):
                        next_event = candidate
                planning = anticipate(decision, z, self.settings, local, temperature, rates, next_event, local_presence, vacation)
                planning["advice_estimate"] = arrival_advice
                environment = fit_environment(context_observations)
                prediction = (
                    forecast(local, temperature, self.weather, rates, self.settings, z, local_presence, vacation, override)
                    if temperature is not None
                    else []
                )
                qualified = (
                    predict_environment(local, temperature, self.weather, environment, self.settings, z, local_presence, vacation, override)
                    if temperature is not None
                    else []
                )
                simple = prediction
                prediction = qualified or simple
            else:
                dry = self.drying.setdefault(z["id"], Drying())
                policy_decision = copy.deepcopy(dry).evaluate(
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
                    manual=False,
                    actual=actual,
                    outside_absolute=outside_abs,
                    inside_absolute=psych["absolute_humidity"],
                )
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
                scheduled_target = scheduled(z, local)
                if scheduled_target is not None and decision["reason"] in ("base_ventilation", "dry"):
                    decision.update(desired=max(self.settings["base_percentage"], scheduled_target), reason="weekly_schedule")
                if not paused and not (override and now.timestamp() < override["until"]):
                    policy_decision = copy.deepcopy(decision)
                drying_model = self.episodes.update(
                    z["id"],
                    {
                        "at": now.timestamp(),
                        "humidity": humidity,
                        "temperature": temperature,
                        "actual": actual,
                        "shower": shower,
                        "gradient": gradient,
                        "outside_absolute": outside_abs,
                        "learning_context": self.learning_context,
                    },
                    self.settings,
                    previous,
                )
                rates = {}
                prediction = drying_model["forecast"]
            policy_decision = policy_decision or copy.deepcopy(decision)
            st = self.hass.states.get(z.get("actuator", ""))
            hvac_action = st.attributes.get("hvac_action") if st and st.state not in ("unknown", "unavailable") else None
            heating = hvac_action == "heating" if hvac_action else None
            if paused:
                decision["blocked"] = "manual_override"
            if hold:
                decision.update(desired=hold["value"], reason="manual_control", blocked="manual_control")
            if owners["blocked"] and z.get("actuator"):
                decision["blocked"] = decision.get("blocked") or "competing_controller"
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
                    "presence": local_presence,
                    "home_presence": presence,
                    "learning_context": self.learning_context,
                    "outside": outside,
                    "wind_ms": wind,
                    "solar_proxy": solar,
                    "power": power if z.get("actuator") else None,
                    "humidity_target": self.settings.get("humidity_low"),
                    "desired_stage": (
                        100 * max(1, math.ceil(decision["desired"] / 100 * len(z["select_options"]))) / len(z["select_options"])
                    )
                    if decision.get("desired") is not None and z.get("select_options")
                    else decision.get("desired"),
                    "water_flow": water_flow,
                    "shower_status": shower_status,
                    "reason": decision["reason"],
                    "blocked": decision["blocked"],
                }
            )
            metric = "temperature" if DOMAIN == "thermis" else "humidity"
            model_scores = {}
            if DOMAIN == "thermis":
                for method, points in (("simple", simple), ("environment", qualified)):
                    records = [r for r in self.forecast_records if r.get("model") == method]
                    model_scores[method] = evaluate(records, self.observations, z["id"], metric, now.timestamp())
                    capture(self.forecast_records, points, z["id"], metric, now.timestamp(), method)
                validation = model_scores["environment" if qualified else "simple"]
            else:
                validation = evaluate(self.forecast_records, self.observations, z["id"], metric, now.timestamp())
                capture(self.forecast_records, prediction, z["id"], metric, now.timestamp())
            zones.append(
                {
                    **z,
                    "temperature": temperature,
                    "humidity": humidity,
                    "co2": co2,
                    "voc": voc,
                    **psych,
                    "samples": samples,
                    "manual_hold": hold,
                    "owners": owners,
                    "external_check": device_report(self.hass, z.get("actuator") or ""),
                    "external_note": self.external_notes.get(z.get("actuator")),
                    "planning": planning,
                    "drying_model": drying_model if DOMAIN == "aeris" else None,
                    "environment_model": environment if DOMAIN == "thermis" else None,
                    "learning_start": self.learning_start(z["id"], context_observations),
                    "forecast_validation": validation,
                    "model_scores": model_scores,
                    "forecast_model": ("environment" if qualified else "simple" if simple else None) if DOMAIN == "thermis" else None,
                    "calendar_status": {"available": calendar["available"], "active": calendar["active"], "policy": calendar["policy"]},
                    "humidity_gradient": gradient,
                    "decision": decision,
                    "policy_decision": policy_decision,
                    "actuator_state": st.state if st else None,
                    "hvac_action": hvac_action,
                    "rates": rates,
                    "shower_source": "configured_sensor" if self.settings["shower"] else "not_configured",
                    "forecast": prediction,
                    "forecast_status": (
                        "available"
                        if prediction
                        else "temperature_missing"
                        if temperature is None
                        else "weather_missing"
                        if not any(0 < (datetime.fromisoformat(row["at"]) - now).total_seconds() <= 7200 for row in self.weather)
                        else environment["reason"]
                    )
                    if DOMAIN == "thermis"
                    else None,
                    "heat_loss_w_estimated": heat_loss(self.settings["airflow"], temperature, outside, self.settings["heat_recovery"])
                    if DOMAIN == "aeris" and temperature is not None and outside is not None
                    else None,
                }
            )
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
            self.records = merge_records(self.records, [record], GAS_RECORD_LIMIT)
        if meter is not None and meter_at is not None:
            self.previous_meter = (meter_at, meter)
        elif meter is None:
            self.previous_meter = None
        cutoff = (now - timedelta(days=14)).timestamp()
        while self.observations and self.observations[0].get("at", 0) < cutoff:
            self.observations.popleft()
        today = [r for r in self.records if dt_util.as_local(datetime.fromisoformat(r["start"])).date() == local.date()]
        measured = sum(r["amount"] for r in today if r.get("amount") is not None)
        priced = [r for r in today if r.get("cost") is not None]
        observed_days = daily_rows(
            self.records, list(self.observations), str(dt_util.get_default_time_zone()), local, self.settings.get("degree_day_base", 18)
        )
        if DOMAIN == "thermis":
            combined = {r["day"]: r for r in self.model_days}
            for row in observed_days:
                old_day = combined.get(row["day"], {})
                if row.get("complete") or (
                    not old_day.get("complete")
                    and (
                        not old_day.get("closed")
                        or row["context_coverage"] >= old_day.get("context_coverage", 0)
                        and row["weather_coverage"] >= old_day.get("weather_coverage", 0)
                        and row["comfort_coverage"] >= old_day.get("comfort_coverage", 0)
                    )
                ):
                    combined[row["day"]] = row
            self.model_days = sorted(combined.values(), key=lambda r: r["day"])[-365:]
        reference = (
            reference_report(self.model_days, int(self.settings.get("minimum_model_days", 14)), int(self.settings.get("learning_days", 30)))
            if DOMAIN == "thermis"
            else ventilation_reference(list(self.observations), local)
        )
        stages = stage_models(list(self.observations)) if DOMAIN == "aeris" else {}
        maintenance = self.maintenance_report(zones, now, stages)
        if power is not None:
            for zone in zones:
                if not zone.get("actuator"):
                    continue
                previous_power = [o for o in self.observations if o.get("zone") == zone["id"] and o["at"] < now.timestamp() - 300]
                baseline = stage_models(previous_power).get(str(round(zone["decision"].get("actual") or 0)), {})
                recent = [
                    o
                    for o in self.observations
                    if o.get("zone") == zone["id"] and now.timestamp() - o["at"] <= 180 and o.get("power") is not None
                ]
                if (
                    baseline.get("ready")
                    and len(recent) >= 3
                    and all(o["power"] > max(baseline["watts"] * 1.5, baseline["watts"] + 3) for o in recent)
                ):
                    maintenance.append(
                        {"code": "ventilator_power_anomaly", "zone": zone["id"], "watts": power, "reference_watts": baseline["watts"]}
                    )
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
        journal = self.update_journal(now, zones, outside, price, shower)
        data = {
            "journal": journal,
            "price_info": {
                "source": GAS if self.settings["electricity_price_source"] == "zonneplan" else self.settings["gas_price"] or "manual",
                "reason": "available"
                if price is not None
                else next((i["code"] for i in reversed(self.issues) if i["code"].startswith("tariff_")), "tariff_unavailable"),
                "valid_to": next((t.end.isoformat() for t in tariffs if t.start <= now < t.end), None),
            },
            "context_sources": [
                self.settings[k]
                for k in ("solar_source", "wind_source", "day_consumption_source", "day_cost_source", "warm_water", "return_temperature")
                if self.settings[k]
            ],
            "cv_comparison_sources": [self.settings[k] for k in ("warm_water", "return_temperature") if self.settings[k]],
            "arrival": arrival,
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
            "presence_status": self.presence_status,
            "vacation": vacation,
            "absence_status": self.absence_status,
            "shower": shower,
            "price": price,
            "tariffs": [{"start": t.start.isoformat(), "end": t.end.isoformat(), "price": t.unit_price} for t in tariffs],
            "zones": zones,
            "totals": totals,
            "issues": self.issues.copy(),
            "events": list(self.events),
            "weather": self.weather,
            "history": [row for row in self.observations if row["at"] >= now.timestamp() - 72 * 3600],
            "model_days": self.model_days,
            "reference": reference,
            "daily_coverage": [r for r in self.model_days if "meter_coverage" in r][-30:],
            "stage_models": stages,
            "water": {
                "flow_l_min": water_flow,
                "today_liters": water_today,
                "total_liters": water_meter,
                "observed_liters": sum(
                    r["liters"] for r in self.water_records if dt_util.as_local(datetime.fromisoformat(r["start"])).date() == local.date()
                ),
                "today_source": "existing_daily_counter" if self.settings.get("water_today") else "observed_only",
                "scope": "whole_house_not_shower_only",
                "status": shower_status,
            },
            "maintenance": maintenance,
            "shower_history": self.episodes.public_history(),
            "action_audit": self.action_audit[-50:],
            "practice": self.practice,
        }
        data["airco"] = await self.airco_snapshot(data, now)
        await self.log_airco(data, now)
        await self.process_airco(data, now)
        for room in zones:
            if DOMAIN != "thermis" or room.get("excluded") or not room.get("actuator"):
                continue
            proposal = room["decision"].get("desired")
            blocked = room["decision"].get("blocked")
            if blocked not in (None, "shadow", "not_armed", "approval_required"):
                room["control_check"] = {"would_send": False, "blocked": blocked}
            elif proposal is not None:
                room["control_check"] = await self._request_locked(room["id"], proposal, snapshot=data, dry_run=True)
        self.record_local_decisions(data, now)
        data["decision_history"] = list(reversed(self.decision_history))
        data["decision_log"] = await self.record_decisions(data, now)
        await self.process_control(data)
        data["proposals"] = self.proposal_list(now)
        service = self.settings["notification_service"]
        data["heating_notifications"] = {
            "enabled": self.settings["shadow_notifications"],
            "service": service,
            "available": bool(service and self.hass.services.has_service(*service.split(".", 1))),
            "last": next((event for event in reversed(self.events) if event["code"] == "shadow_advice_delivery"), None),
        }
        self.store.async_delay_save(self.snapshot, 60)
        return data

    def note(self, code, **data):
        self.events.append({"at": dt_util.utcnow().isoformat(), "code": code, **data})
        if data.get("simulation") is False:
            key = {
                "proposal_created": "proposals",
                "proposal_accepted": "accepted",
                "proposal_skipped": "skipped",
                "proposal_expired": "expired",
            }.get(code)
            if key:
                self.journal.data["counters"][key] = self.journal.data["counters"].get(key, 0) + 1
        if code == "manual_control_detected" and data.get("source") == "manual_user":
            counters = self.journal.data["counters"]
            counters["manual_operations"] = counters.get("manual_operations", 0) + 1
            if data.get("raised"):
                has_advice = any(p["zone"] == data.get("zone") and not p["simulation"] for p in self.proposals.values())
                key = "manual_raised_with_advice" if has_advice else "manual_raised_without_advice"
                counters[key] = counters.get(key, 0) + 1
        self.store.async_delay_save(self.snapshot, 1)

    async def set_settings(self, changes):
        settings = validate(normalize_dates(changes), self.settings)
        for zone in settings["zones"]:
            actuator = zone.get("actuator", "")
            allowed = ("climate",) if DOMAIN == "thermis" else ("fan", "select", "number")
            if actuator and actuator.split(".")[0] not in allowed:
                raise HomeAssistantError("unsupported_actuator")
        # Panel updates do not grant physical authority. Runtime mode is still explicit.
        context = self.learning_context
        if context_key(settings, ignore_thermostat=True) != context_key(self.settings, ignore_thermostat=True):
            context = context_key(settings)
            old_zones = {zone["id"]: zone for zone in self.settings["zones"]}
            self.learning_change = {
                "at": dt_util.utcnow().isoformat(),
                "context": context,
                "sources": [
                    zone["id"]
                    for zone in settings["zones"]
                    if zone["id"] in old_zones
                    and self.learning_sources(self.settings, old_zones[zone["id"]]) != self.learning_sources(settings, zone)
                ],
            }
            self.forecast_records.clear()
            self.previous_meter = None
            for episode in self.episodes.active.values():
                episode.update(ended=episode["last_at"], complete=False, reason="settings_changed")
                self.episodes.completed.append(episode)
            self.episodes.active.clear()
        if settings.get("water_meter") != self.settings.get("water_meter"):
            self.previous_water = None
        self.learning_context = context
        self.disarm_airco()
        self.settings = settings
        self.calendar_cache.clear()
        self.disarm()
        self.mode = "shadow"
        self.hass.config_entries.async_update_entry(self.entry, options=overrides(settings))
        self.note("settings_updated_shadow")
        await self.save()
        await self.async_request_refresh()

    async def request(self, zone_id, value, *, approved=False, snapshot=None):
        async with self.dispatch_lock:
            return await self._request_locked(zone_id, value, approved=approved, snapshot=snapshot)

    async def _request_locked(self, zone_id, value, *, approved=False, snapshot=None, dry_run=False, manual_shadow=False):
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
        desired_mode = current["decision"].get("hvac_mode") if current else None
        if desired_mode != "off":
            for unit in self.settings["airco_units"]:
                if unit["zone"] == zone_id:
                    ac_state = self.hass.states.get(unit["actuator"])
                    if ac_state is None or ac_state.state in ("cool", "dry", "unknown", "unavailable"):
                        fresh = False
        if desired_mode and (
            desired_mode not in ("heat", "off") or state is None or desired_mode not in state.attributes.get("hvac_modes", [])
        ):
            fresh = False
        source_id = current["decision"].get("source_zone", zone_id) if current else zone_id
        source = next((z for z in self.settings["zones"] if z["id"] == source_id), zone)
        roles = ("temperature",) if DOMAIN == "thermis" else ("humidity", "co2", "voc")
        fresh = fresh and any(self.zone_sample(source, now, role)["value"] is not None for role in roles)
        fresh = fresh and control_allowed(self.settings, zone) and control_allowed(self.settings, source)
        if (
            current is None
            or current["decision"].get("desired") != value
            or current["decision"].get("blocked") not in (None, "shadow", "not_armed", "approval_required")
        ):
            fresh = False
        if self.hold_for(zone_id, now):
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

        conflicts = await conflicting_controllers(self.hass, actuator, zone, self.reviews.get(actuator))

        async def send(target_entity, desired):
            if (
                epoch != self.control_epoch
                or not (self.gate.armed or manual_shadow and self.control == "shadow")
                or self.hold_for(zone_id, dt_util.utcnow())
            ):
                raise HomeAssistantError("authority_changed")
            domain = target_entity.split(".")[0]
            if DOMAIN == "thermis" and domain == "climate":
                service = "set_temperature"
                payload = {"temperature": desired}
                if desired_mode:
                    payload["hvac_mode"] = desired_mode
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
            context = Context()
            self.command_contexts[context.id] = now.timestamp()
            expected = desired
            if domain == "select":
                expected = 100 * (options.index(option) + 1) / len(options)
            audit = {
                "id": context.id,
                "zone": zone_id,
                "requested": desired,
                "expected": expected,
                "expected_mode": desired_mode,
                "sent_at": now.timestamp(),
                "status": "pending",
            }
            self.action_audit.append(audit)
            self.last_actions[zone_id] = dt_util.utcnow()
            try:
                await self.hass.services.async_call(
                    domain, service, {"entity_id": target_entity, **payload}, blocking=True, context=context
                )
            except HomeAssistantError:
                audit["status"] = "failed"
                raise

        if dry_run:
            from .core.safety import Gate

            async def no_device_command(target_entity, desired):
                return None

            reason = await Gate(armed=True).dispatch(
                mode="automatic",
                approved=True,
                target=actuator,
                value=value,
                minimum=minimum,
                maximum=maximum,
                fresh=fresh,
                conflict=bool(conflicts),
                last_action=self.last_actions.get(zone_id),
                now=now,
                minimum_interval=self.settings["min_switch_seconds"],
                send=no_device_command,
            )
            return {"sent": False, "would_send": reason is None, "blocked": reason}
        from .core.safety import Gate

        dispatch_gate = Gate(armed=True) if manual_shadow and self.control == "shadow" else self.gate
        reason = await dispatch_gate.dispatch(
            mode="advice" if manual_shadow else self.mode,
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
