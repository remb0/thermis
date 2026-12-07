"""Opt-in 24-hour empty-home vacation, following the ZEPHYR VacationManager pattern.

Unknown location data never starts an automatic vacation. An established automatic
vacation is retained until somebody is positively home again. No GPS is persisted.
"""

from .models import finite


class Absence:
    def __init__(self, data=None):
        data = data if isinstance(data, dict) else {}
        self.since = finite(data.get("since"), 0)
        self.checked = finite(data.get("checked"), 0)
        self.active = data.get("active") is True

    def update(self, now, count, enabled, changed=None):
        count = finite(count, 0, 1000)
        count = int(count) if count is not None and count.is_integer() else None
        if not enabled:
            self.since = None
            self.active = False
        elif count is not None and count > 0:
            self.since = None
            self.active = False
        elif count == 0:
            # A long unobserved interruption cannot establish a fresh 24-hour absence.
            if self.checked is not None and (now - self.checked > 600 or now < self.checked) and not self.active:
                self.since = None
            if self.since is None:
                self.since = max(0, min(now, changed)) if changed is not None and self.checked is None else now
            if now - self.since >= 86400:
                self.active = True
        elif not self.active:
            self.since = None
        self.checked = now
        return {
            "enabled": enabled,
            "active": self.active,
            "people": count,
            "since": self.since,
            "hours": max(0, (now - self.since) / 3600) if self.since is not None else 0,
            "quality": "known" if count is not None else "location_unknown",
        }

    def dump(self):
        return {"since": self.since, "checked": self.checked, "active": self.active}
