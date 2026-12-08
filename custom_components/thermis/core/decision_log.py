"""Durable bounded decision evidence; spreadsheet exports never operate actuators."""

import copy
import hashlib
import json
import uuid

from .reason_labels import REASONS


def safe_text(value):
    text = str(value)
    return "'" + text if text.lstrip().startswith(("=", "+", "-", "@")) else text


def row_for(domain, version, data, zone, source, preflight, now, trigger):
    policy = zone.get("policy_decision", zone["decision"])
    actual = zone["decision"].get("actual")
    desired = policy.get("desired")
    state = zone.get("actuator_state")
    options = zone.get("select_options", [])

    def display(value):
        if value is None:
            return ""
        return options[min(len(options) - 1, max(0, __import__("math").ceil(value / 100 * len(options)) - 1))] if options else value

    differs = actual is not None and desired is not None and abs(actual - desired) > 0.01
    mode = policy.get("hvac_mode")
    if mode and state and state != mode:
        differs = True
    presence = data.get("presence_status", {})
    row = {
        "record_id": uuid.uuid4().hex,
        "tijdstip": now.isoformat(),
        "systeem": domain.upper(),
        "versie": version,
        "aanleiding": trigger,
        "ruimte": zone.get("name", zone["id"]),
        "meetruimte": source.get("name", source["id"]),
        "apparaat": zone.get("actuator", ""),
        "modus": data.get("mode"),
        "automatisch_bevoegd": bool(data.get("armed")) and data.get("control") == "without_notifications",
        "fysieke_bevoegdheid": "Automatisch"
        if data.get("control") == "without_notifications" and data.get("armed")
        else "Toestemming per voorstel"
        if data.get("armed")
        else "Geen (Shadow)",
        "werkelijk": display(actual),
        "regeladvies": display(desired),
        "effectief_voorstel": display(zone["decision"].get("desired")),
        "regelcode": policy.get("reason"),
        "regelreden": REASONS.get(policy.get("reason"), policy.get("reason")),
        "effectieve_reden": REASONS.get(zone["decision"].get("reason"), zone["decision"].get("reason")),
        "blokkade": REASONS.get(zone["decision"].get("blocked"), zone["decision"].get("blocked")) or "",
        "advies_wil_wijzigen": differs,
        "uitvoerbaar_zonder_shadow": preflight.get("would_send", False) if differs else False,
        "controle_uitvoering": REASONS.get(zone["decision"].get("blocked"), zone["decision"].get("blocked"))
        if zone["decision"].get("blocked") not in (None, "shadow", "not_armed", "approval_required")
        else REASONS.get(preflight.get("blocked"), preflight.get("blocked")) or ("gelijk_aan_werkelijk" if not differs else "ok"),
        "temperatuur_C": source.get("temperature"),
        "vocht_pct": source.get("humidity"),
        "co2_ppm": source.get("co2"),
        "voc": source.get("voc"),
        "buiten_C": data.get("outside"),
        "tarief": data.get("price"),
        "tariefeenheid": "€/m³" if domain == "thermis" else "€/kWh",
        "doeleenheid": "°C" if domain == "thermis" else "ventilatiestand of %",
        "vocht_piek_pct": source.get("samples", {}).get("humidity", {}).get("peak"),
        "vochtstijging_pct_min": source.get("humidity_gradient"),
        "effect_niet_uitgevoerde_opdracht": "Niet gemeten",
        "douche": data.get("shower"),
        "douche_reden": data.get("shower_detection", {}).get("reason"),
        "persoon_thuis": presence.get("person_home"),
        "woning_bezet": data.get("presence"),
        "aanwezigheidsbasis": presence.get("basis", "configured_source"),
        "recente_beweging": presence.get("motion_recent"),
        "kantoor_verwacht_afwezig": presence.get("office_expected_away"),
        "verwachte_terugkomst": presence.get("office_expected_return"),
        "bronmetingen": json.dumps(source.get("samples", {}), ensure_ascii=False, allow_nan=False),
        "beweging_bronnen": json.dumps(presence.get("motion_sources", [])),
        "eigenaren": json.dumps(zone.get("owners", {}), ensure_ascii=False),
        "fysieke_opdracht_door_dit_log": False,
    }
    return {k: "" if v is None else safe_text(v) if isinstance(v, str) else v for k, v in row.items()}


def fingerprint(data, zone):
    p = zone.get("policy_decision", zone["decision"])
    d = zone["decision"]
    presence = data.get("presence_status", {})
    values = {
        "actual": d.get("actual"),
        "policy": p.get("desired"),
        "mode": p.get("hvac_mode"),
        "desired": d.get("desired"),
        "reason": p.get("reason"),
        "effective_reason": d.get("reason"),
        "blocked": d.get("blocked"),
        "control": data.get("control"),
        "shower": data.get("shower"),
        "person": presence.get("person_home"),
        "occupied": data.get("presence"),
        "office": presence.get("office_expected_away"),
        "motion": presence.get("motion_recent"),
        "sources": {
            role: [(s["entity"], s.get("included"), s.get("flags", [])) for s in group.get("sources", [])]
            for role, group in zone.get("samples", {}).items()
        },
    }
    return hashlib.sha256(json.dumps(values, sort_keys=True).encode()).hexdigest()


class DecisionLog:
    def __init__(self, data=None):
        self.data = copy.deepcopy(data or {})
        self.data.setdefault("rows", [])
        self.data.setdefault("last", {})
        self.data.setdefault("overflow", 0)

    def due(self, key, digest, now, interval):
        old = self.data["last"].get(key, {})
        return (
            "beslissing_gewijzigd" if old.get("digest") != digest else "periodieke_meting" if now - old.get("at", 0) >= interval else None
        )

    def add(self, row, target, key, digest, now):
        pending = sum(r["status"] != "sent" for r in self.data["rows"])
        if pending >= 1000:
            self.data["overflow"] += 1
            return False
        self.data["rows"].append({"row": row, "target": target, "status": "pending"})
        self.data["rows"] = [r for r in self.data["rows"] if r["status"] != "sent"] + [
            r for r in self.data["rows"] if r["status"] == "sent"
        ][-1000:]
        self.data["last"][key] = {"digest": digest, "at": now}
        return True

    def status(self):
        return {
            "pending": sum(r["status"] == "pending" for r in self.data["rows"]),
            "uncertain": sum(r["status"] in ("inflight", "uncertain") for r in self.data["rows"]),
            "sent": sum(r["status"] == "sent" for r in self.data["rows"]),
            "overflow": self.data["overflow"],
            "last_success": self.data.get("last_success"),
            "last_error": self.data.get("last_error"),
            "spreadsheet_url": self.data.get("spreadsheet_url"),
            "worksheet": self.data.get("worksheet"),
        }
