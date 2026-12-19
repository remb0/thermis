"""Bounded source-quality observations; unchanged reports are not independent samples."""

from statistics import median, pstdev

LIMITS = {"temperature": (2.0, 3.0), "humidity": (12.0, 25.0), "co2": (500.0, 1500.0), "voc": (300.0, 1500.0)}


class Quality:
    def __init__(self):
        self.tracks = {}

    def observe(self, entity, role, value, reported, now, flatline_hours=24):
        flags: list[str] = []
        old = self.tracks.get(entity)
        if value is None:
            if old is None:
                self.tracks[entity] = {"value": None, "reported": reported, "changed": now, "missing_since": now, "jump": False}
            if old is not None and old.get("missing_since") is None:
                old["missing_since"] = now
            return flags
        if old and old.get("missing_since") is not None:
            old.update(outage_start=old["missing_since"], recovered=now, missing_since=None)
        if old is None:
            old = {"value": value, "reported": reported, "changed": now, "missing_since": None, "jump": False}
            self.tracks[entity] = old
        elif reported != old.get("reported"):
            elapsed = reported - old["reported"] if reported is not None and old.get("reported") is not None else 0
            old["jump"] = bool(
                old.get("value") is not None and 0 < elapsed <= 600 and abs(value - old["value"]) / max(elapsed / 60, 1) > LIMITS[role][1]
            )
            if value != old["value"]:
                old["changed"] = now
            old.update(value=value, reported=reported, missing_since=None)
        if old.get("jump"):
            flags.append("source_jump")
        if now - old.get("changed", now) >= flatline_hours * 3600:
            flags.append("source_flatline_suspected")  # stability alone does not establish a fault
        if len(self.tracks) > 500:
            self.tracks.pop(next(iter(self.tracks)))
        return flags


def assess(details, role):
    """Reject an isolated outlier only when two distinct peers agree; retain safety peaks."""
    good = [s for s in details if s["value"] is not None and s.get("included", True)]
    spread = pstdev(s["value"] for s in good) if len(good) > 1 else 0.0
    tolerance = LIMITS[role][0]
    center = median(s["value"] for s in good) if good else None
    for source in good:
        peers = [s["value"] for s in good if s is not source]
        if len(peers) >= 2 and max(peers) - min(peers) <= tolerance and abs(source["value"] - median(peers)) > tolerance:
            source["flags"].append("source_outlier")
            source["included"] = False
        elif center is not None and abs(source["value"] - center) > tolerance:
            source["flags"].append("source_disagreement")
    used = [s for s in good if s["included"]]
    ages = [max(0, 1 - s["age_seconds"] / s["maximum_age_seconds"]) for s in used if s["age_seconds"] is not None]
    coverage = len(used) / len(details) if details else 0
    confidence = coverage * (0.5 + 0.5 * (sum(ages) / len(ages) if ages else 0))
    if any(s["flags"] for s in used):
        confidence *= 0.75
    return {
        "spread": round(spread, 3),
        "confidence": round(confidence, 3),
        "quality": "good" if confidence >= 0.75 else "limited" if used else "unavailable",
    }
