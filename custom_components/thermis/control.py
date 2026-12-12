"""Temporary authority and single-use expiring proposals; restart always disarms."""

import asyncio
import secrets
from typing import Any

from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util


class Control:
    # Host attributes provided by Coordinator (runtime mixin contract).
    airco_respond: Any
    settings: Any
    hass: Any
    issues: Any
    entry: Any
    gate: Any
    data: Any
    note: Any
    async_request_refresh: Any
    async_update_listeners: Any
    request: Any
    dispatch_lock: Any
    _request_locked: Any
    practice: Any

    def init_control(self):
        self.control = "shadow"
        self.proposals = {}
        self.proposal_recent = {}
        self.practice = {}
        self.shadow_advice = {}
        self.shadow_last_sent = {}
        self.control_lock = asyncio.Lock()
        self.control_epoch = 0
        self.unsub_notification = None

    def disarm(self):
        self.control_epoch += 1
        self.gate.armed = False
        self.control = "shadow"
        self.proposals.clear()

    async def set_control(self, control):
        if control not in ("shadow", "with_notifications", "without_notifications"):
            raise HomeAssistantError("invalid_control")
        async with self.control_lock:
            self.disarm()
            self.control = control
            self.mode = {"shadow": "shadow", "with_notifications": "advice", "without_notifications": "automatic"}[control]
            self.gate.armed = control != "shadow"
            self.note("control_changed", control=control)
        await self.async_request_refresh()

    def proposal_list(self, now):
        expired = [p for p in self.proposals.values() if p["expires"] <= now.timestamp()]
        for proposal in expired:
            self.note("proposal_expired", zone=proposal["zone"], simulation=proposal["simulation"])
            if proposal["simulation"] and not proposal.get("automatic_preview"):
                self.practice["expired"] = {"at": now.isoformat(), "verified": True}
        self.proposals = {k: p for k, p in self.proposals.items() if p["expires"] > now.timestamp()}
        return list(self.proposals.values())

    async def create_proposal(self, zone_id, *, simulation=False, automatic_preview=False):
        data = self.data or {}
        zone = next((z for z in data.get("zones", []) if z["id"] == zone_id), None)
        if zone is None or zone.get("excluded") or zone["decision"].get("desired") is None:
            raise HomeAssistantError("no_proposal")
        now = dt_util.utcnow()
        for p in self.proposal_list(now):
            if (
                p["zone"] == zone_id
                and p["simulation"] == simulation
                and p.get("automatic_preview", False) == automatic_preview
                and p["value"] == zone["decision"]["desired"]
                and p.get("hvac_mode") == zone["decision"].get("hvac_mode")
            ):
                return p
        # A newer target invalidates previous choices for this zone.
        self.proposals = {k: p for k, p in self.proposals.items() if p["zone"] != zone_id}
        token = secrets.token_hex(16)
        proposal = {
            "id": token,
            "zone": zone_id,
            "name": zone.get("name", zone_id),
            "value": zone["decision"]["desired"],
            "expires": now.timestamp() + self.settings["proposal_seconds"],
            "simulation": simulation,
            "automatic_preview": automatic_preview,
            "epoch": self.control_epoch,
            "delivery": "panel_only",
            "hvac_mode": zone["decision"].get("hvac_mode"),
        }
        self.proposals[token] = proposal
        if not simulation:
            self.proposal_recent[zone_id] = (proposal["value"], now.timestamp())
        self.note("proposal_created", zone=zone_id, simulation=simulation)
        service = self.settings["notification_service"]
        if service:
            domain, _, name = service.partition(".")
            if domain != "notify" or not name.startswith("mobile_app_") or not self.hass.services.has_service(domain, name):
                self.issues.append({"code": "notification_service_unavailable"})
            else:
                from .const import DOMAIN

                prefix = f"{DOMAIN}:{self.entry.entry_id}:{token}:"
                try:
                    await self.hass.services.async_call(
                        domain,
                        name,
                        {
                            "title": DOMAIN.upper()
                            + (" · Simulatieadvies" if automatic_preview else " · Shadow-test" if simulation else " · Voorstel"),
                            "message": self.proposal_message(zone, proposal),
                            "data": {
                                "tag": DOMAIN + "_" + zone_id,
                                "actions": [
                                    {"action": prefix + "skip", "title": "Negeren"},
                                    {
                                        "action": prefix + "accept",
                                        "title": "Toepassen" if automatic_preview or not simulation else "Simuleren",
                                    },
                                ],
                            },
                        },
                        blocking=True,
                    )
                    proposal["delivery"] = "phone_service_accepted"
                    if simulation and not automatic_preview:
                        self.practice["sent"] = {"at": now.isoformat(), "verified": True, "meaning": "notify_service_accepted_not_receipt"}
                except HomeAssistantError:
                    proposal["delivery"] = "failed"
                    self.issues.append({"code": "notification_delivery_failed"})
        return proposal

    def proposal_message(self, zone, proposal):
        from .const import DOMAIN

        unit = "°C" if DOMAIN == "thermis" else "%"

        def value(number):
            return "onbekend" if number is None else f"{number:g} {unit}"

        reasons = {
            "predictive_start": "Eerder opwarmen om op tijd de geplande temperatuur te bereiken.",
            "predictive_stop": "Eerder terugschakelen omdat de kamer nog warmte vasthoudt.",
            "comfort": "Het comfortprogramma is actief.",
            "night": "Het nachtprogramma is actief.",
            "weekly_schedule": "Dit is de instelling volgens het weekschema.",
            "away": "Er is niemand thuis.",
            "vacation": "De vakantiestand is actief.",
            "summer": "De zomerstand is actief.",
            "frost": "Vorstbeveiliging is nodig.",
            "open_window": "Er staat een raam open.",
            "manual_override": "Er geldt een tijdelijke handmatige instelling.",
        }
        reason = reasons.get(zone["decision"].get("reason"), "Op basis van het actuele advies voor deze ruimte.")
        lines = [proposal["name"]]
        if DOMAIN == "thermis":
            lines.append(f"Nu: {value(zone.get('temperature'))}")
        lines.extend(
            [
                f"Huidige instelling: {value(zone['decision'].get('actual'))}",
                f"Thermis wil: {value(proposal['value'])}",
                f"Waarom: {reason}",
            ]
        )
        if proposal.get("hvac_mode"):
            lines.append("Verwarming: " + {"heat": "verwarmen", "off": "uit"}.get(proposal["hvac_mode"], proposal["hvac_mode"]))
        if proposal.get("automatic_preview"):
            lines.append(
                "Simulatie: Toepassen voert alleen dit advies eenmalig uit. Thermis blijft in simulatie. Blokkades blijven gelden."
            )
        elif proposal["simulation"]:
            lines.append("Testmelding: Simuleren verandert geen apparaten.")
        else:
            lines.append("Wacht op jouw keuze: Toepassen of Negeren.")
        lines.append("Geldig tot: " + dt_util.as_local(dt_util.utc_from_timestamp(proposal["expires"])).strftime("%H:%M"))
        return "\n".join(lines)

    async def respond(self, token, choice, *, via="panel"):
        if choice not in ("accept", "skip"):
            raise HomeAssistantError("invalid_choice")
        async with self.control_lock:
            proposal = self.proposals.pop(token, None)  # consume before awaiting: replay cannot execute
            now = dt_util.utcnow()
            if proposal is None or proposal["expires"] <= now.timestamp() or proposal["epoch"] != self.control_epoch:
                raise HomeAssistantError("proposal_expired")
            if proposal["simulation"] and not proposal.get("automatic_preview"):
                self.practice["accepted" if choice == "accept" else "skipped"] = {"at": now.isoformat(), "verified": True, "via": via}
            one_shot = proposal["simulation"] and proposal.get("automatic_preview", False)
            if one_shot and (self.mode != "shadow" or self.control != "shadow"):
                raise HomeAssistantError("authority_changed")
            if choice == "skip" or proposal["simulation"] and not one_shot:
                self.note(
                    "proposal_skipped" if choice == "skip" else "proposal_simulated",
                    zone=proposal["zone"],
                    via=via,
                    simulation=proposal["simulation"],
                )
                self.async_update_listeners()
                return {"sent": False, "blocked": "skipped" if choice == "skip" else "simulation"}
            if not one_shot and (self.control != "with_notifications" or not self.gate.armed):
                raise HomeAssistantError("not_armed")
            # Refresh every source and re-evaluate the exact proposal immediately before dispatch.
            self.proposal_recent[proposal["zone"]] = (proposal["value"], now.timestamp())
            await self.async_request_refresh()
            zone = next((z for z in (self.data or {}).get("zones", []) if z["id"] == proposal["zone"]), None)
            if proposal["expires"] <= dt_util.utcnow().timestamp() or proposal["epoch"] != self.control_epoch:
                raise HomeAssistantError("proposal_expired")
            if (
                zone is None
                or zone["decision"].get("desired") != proposal["value"]
                or zone["decision"].get("hvac_mode") != proposal.get("hvac_mode")
            ):
                raise HomeAssistantError("proposal_changed")
            self.note("proposal_accepted", zone=proposal["zone"], via=via, simulation=False)
            if one_shot:
                # Local authority for this consumed proposal only; never arm the coordinator.
                async with self.dispatch_lock:
                    return await self._request_locked(proposal["zone"], proposal["value"], approved=True, one_shot=True)
            return await self.request(proposal["zone"], proposal["value"], approved=True)

    async def process_control(self, data):
        if not self.gate.armed:
            await self.process_shadow_advice(data)
            return
        for zone in data["zones"]:
            decision = zone["decision"]
            if not zone.get("actuator") or not zone.get("control_enabled", True) or decision.get("desired") is None:
                continue
            state = self.hass.states.get(zone["actuator"])
            mode_matches = not decision.get("hvac_mode") or state is not None and state.state == decision["hvac_mode"]
            if decision.get("blocked") not in (None, "approval_required") or decision["desired"] == decision.get("actual") and mode_matches:
                continue
            if self.control == "without_notifications":
                try:
                    result = await self.request(zone["id"], decision["desired"], snapshot=data)
                    if result["blocked"]:
                        decision["blocked"] = result["blocked"]
                except HomeAssistantError:
                    self.disarm()
                    self.mode = "shadow"
                    data.update(mode="shadow", armed=False, control="shadow")
                    decision["blocked"] = "service_failed"
                    self.note("action_failed", zone=zone["id"], reason="service_failed")
                    break
            elif self.control == "with_notifications":
                recent = self.proposal_recent.get(zone["id"])
                if recent is None or recent[0] != decision["desired"] or data["timestamp"] - recent[1] >= 1800:
                    old_data = self.data
                    self.data = data
                    try:
                        await self.create_proposal(zone["id"])
                    finally:
                        self.data = old_data

    async def process_shadow_advice(self, data):
        if self.mode != "shadow" or not self.settings["shadow_notifications"] or not self.settings["notification_service"]:
            return
        for zone in data["zones"]:
            decision = zone["decision"]
            desired, actual = decision.get("desired"), decision.get("actual")
            zone_id = zone["id"]
            mode = decision.get("hvac_mode")
            if (
                not zone.get("actuator")
                or not zone.get("control_enabled", True)
                or zone.get("temperature") is None
                or decision.get("blocked") not in ("shadow", "competing_controller")
                or desired is None
                or actual is None
                or (desired == actual and (not mode or mode == zone.get("actuator_state")))
            ):
                self.shadow_advice.pop(zone_id, None)
                continue
            advice = (desired, mode)
            now = data["timestamp"]
            if self.shadow_advice.get(zone_id) == advice or now - self.shadow_last_sent.get(zone_id, -1800) < 1800:
                continue
            self.shadow_last_sent[zone_id] = now
            old_data = self.data
            self.data = data
            try:
                proposal = await self.create_proposal(zone_id, simulation=True, automatic_preview=True)
            finally:
                self.data = old_data
            if proposal["delivery"] == "phone_service_accepted":
                self.shadow_advice[zone_id] = advice
            self.note("shadow_advice_delivery", zone=zone_id, delivery=proposal["delivery"])

    async def notify_proposal_result(self, proposal, reason):
        """Report dispatch, without claiming the device has already reached its target."""
        service = self.settings.get("notification_service", "")
        domain, _, name = service.partition(".")
        if domain != "notify" or not name.startswith("mobile_app_") or not self.hass.services.has_service(domain, name):
            return
        reasons = {
            "competing_controller": "Een andere regeling bestuurt deze thermostaat.",
            "sensor_unavailable_or_stale": "Een meting is niet bruikbaar of een veiligheidsblokkade is actief.",
            "minimum_switch_interval": "De minimale tijd tussen twee opdrachten is nog niet verstreken.",
            "device_limit": "De instelling valt buiten de apparaatgrenzen.",
            "proposal_expired": "Het advies is verlopen of al afgehandeld.",
            "proposal_changed": "De situatie is veranderd; bekijk het nieuwe advies.",
            "authority_changed": "De instellingen of bevoegdheid zijn gewijzigd.",
            "simulation": "Dit was alleen een test; er is niets uitgevoerd.",
        }
        message = (
            f"Opdracht verstuurd: {proposal['name']} naar {proposal['value']:g} °C."
            if reason is None
            else "Niet toegepast: " + reasons.get(reason, "De opdracht kon niet worden uitgevoerd.")
        )
        if proposal.get("automatic_preview"):
            message += " Thermis blijft in simulatie."
        try:
            await self.hass.services.async_call(
                domain,
                name,
                {
                    "title": "Thermis · " + ("Opdracht verstuurd" if reason is None else "Niet toegepast"),
                    "message": message,
                    "data": {"tag": "thermis_" + proposal["zone"]},
                },
                blocking=True,
            )
        except HomeAssistantError:
            self.note("notification_delivery_failed", zone=proposal["zone"])

    def listen_notifications(self):
        from .const import DOMAIN

        async def receive(event):
            action = event.data.get("action", "")
            prefix = f"{DOMAIN}:{self.entry.entry_id}:"
            if not isinstance(action, str) or not action.startswith(prefix):
                return
            # Bus events are callable by authenticated clients: require a real administrator context.
            user = await self.hass.auth.async_get_user(event.context.user_id) if event.context.user_id else None
            if user is None or not user.is_admin:
                self.note("notification_unauthorized")
                return
            suffix = action[len(prefix) :]
            if suffix.startswith("airco:"):
                parts = suffix.split(":")
                if len(parts) == 3:
                    try:
                        await self.airco_respond(parts[1], parts[2])
                    except HomeAssistantError:
                        self.note("airco_proposal_rejected")
                return
            parts = suffix.split(":")
            if len(parts) != 2:
                return
            proposal = self.proposals.get(parts[0])
            try:
                result = await self.respond(*parts, via="phone")
                reason = result.get("blocked")
            except HomeAssistantError as err:
                reason = str(err)
                self.note("proposal_rejected", reason=reason)
            if parts[1] == "accept" and proposal:
                await self.notify_proposal_result(proposal, reason)

        self.unsub_notification = self.hass.bus.async_listen("mobile_app_notification_action", receive)
