"""Explain current observations separately from thermostat targets."""

REASONS = {
    "comfort": "Comforttemperatuur volgens de huidige regeling.",
    "night": "Nachtverlaging volgens het tijdschema.",
    "weekly_schedule": "Temperatuur volgens het weekschema voor deze ruimte.",
    "away": "Afwezigheid: de afwezigheidstemperatuur is van toepassing.",
    "vacation": "Vakantiestand is actief.",
    "manual_override": "Een tijdelijke handmatige instelling is actief.",
    "summer": "Zomerstand: alleen vorstbeveiliging.",
    "open_window": "Raam of deur staat open: alleen vorstbeveiliging.",
    "frost": "Vorstbeveiliging: de gemeten temperatuur is te laag.",
    "missing_temperature": "Geen bruikbare actuele temperatuur beschikbaar.",
}


def degrees(value):
    return "onbekend" if value is None else f"{value:g} °C".replace(".", ",")


def proposal_message(zone, proposal):
    decision = zone.get("decision", {})
    measured = zone.get("temperature")
    desired = proposal.get("value")
    reason = decision.get("reason", "unknown")
    lines = [
        zone.get("name", zone["id"]),
        f"Gemeten temperatuur: {degrees(measured)}",
        f"Thermostaat ingesteld: {degrees(decision.get('actual'))}",
        "Verwarming: " + {"off": "uit", "heat": "verwarmen ingeschakeld"}.get(zone.get("actuator_state"), "onbekend"),
        f"Advies Thermis: {degrees(desired)}",
        "Reden: " + REASONS.get(reason, f"Regelbesluit: {reason}."),
    ]
    if measured is not None and desired is not None and measured >= desired:
        lines.append("De kamer is al warm genoeg voor dit doel; opwarmen is nu niet nodig.")
    blocked = decision.get("blocked")
    if blocked == "competing_controller":
        lines.append("Uitvoering geblokkeerd: zeggenschap over de thermostaat is nog niet vrijgegeven.")
    elif blocked not in (None, "shadow", "approval_required"):
        lines.append(f"Uitvoering geblokkeerd: {blocked}.")
    if proposal.get("automatic_preview"):
        lines.append("Advies volgen voert dit één keer echt uit. Simulatiemodus blijft aan.")
    elif proposal.get("simulation"):
        lines.append("Simulatie: Simuleren registreert je keuze en verandert de thermostaat niet.")
    else:
        lines.append("Uitvoeren past het advies alleen toe als de veiligheidscontroles slagen.")
    return "\n".join(lines)
