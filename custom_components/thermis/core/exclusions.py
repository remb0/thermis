"""Exclusions retain observations but remove control authority and shared demand."""


def zone_excluded(settings, zone):
    return zone["id"] in settings.get("ignored_zones", []) or zone.get("floor", "") in settings.get("ignored_floors", [])


def control_allowed(settings, zone):
    return zone.get("control_enabled", True) and not zone_excluded(settings, zone)
