"""Person identity, household occupancy and a non-authoritative office expectation."""

from datetime import datetime

DAYS = ("mon", "tue", "wed", "thu", "fri", "sat", "sun")


def presence_report(now, settings, person, motions, observed):
    known = person not in (None, "unknown", "unavailable", "")
    person_home = person == "home" if known else None
    recent = []
    for entity, row in motions.items():
        if row.get("state") == "on":
            at = row.get("changed")
            if isinstance(at, (float, int)) and 0 <= now.timestamp() - at <= settings["presence_motion_minutes"] * 60:
                observed[entity] = at
        at = observed.get(entity)
        if at is not None and 0 <= now.timestamp() - at <= settings["presence_motion_minutes"] * 60:
            recent.append(entity)
    observed = {k: v for k, v in observed.items() if k in motions and 0 <= now.timestamp() - v <= settings["presence_motion_minutes"] * 60}
    motion = bool(recent)
    occupied = True if person_home is True or motion else False if person_home is False else None
    clock = now.strftime("%H:%M")
    office = (
        settings["office_schedule_enabled"]
        and DAYS[now.weekday()] in settings["office_days"]
        and settings["office_start"] <= clock < settings["office_end"]
    )
    end = datetime.fromisoformat(now.date().isoformat() + "T" + settings["office_end"]).replace(tzinfo=now.tzinfo) if office else None
    return {
        "person_home": person_home,
        "occupied": occupied,
        "motion_recent": motion,
        "motion_sources": recent,
        "office_expected_away": office,
        "office_expected_return": end.isoformat() if end else None,
        "basis": "person_home"
        if person_home is True
        else "motion_someone_home"
        if motion
        else "person_away"
        if person_home is False
        else "unknown",
        "office_is_assumption": True,
    }, observed
