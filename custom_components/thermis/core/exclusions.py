"""Exclusions retain observations but remove control authority and shared demand."""


def control_allowed(settings, zone):
    return (
        zone.get("control_enabled", True)
        and zone["id"] not in settings.get("ignored_zones", [])
        and zone.get("floor", "") not in settings.get("ignored_floors", [])
    )
