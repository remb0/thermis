"""Observed wet episodes and qualified exponential drying, never invented training data."""

import math
from statistics import median


def tail_model(rows, baseline, minimum=5):
    good = [
        r
        for r in rows[-60:]
        if r.get("humidity") is not None and r.get("actual") is not None and r.get("shower") is False and r["humidity"] > baseline + 1
    ]
    empty = {"ready": False, "samples": len(good), "reason": "insufficient_drying_samples", "decay": None, "sigma": None}
    if len(good) < minimum or good[-1]["at"] - good[0]["at"] < 300:
        return empty
    if any(b["at"] - a["at"] > 180 for a, b in zip(good, good[1:])) or max(r["actual"] for r in good) - min(r["actual"] for r in good) > 10:
        return {**empty, "reason": "drying_conditions_changed"}
    x = [(r["at"] - good[0]["at"]) / 60 for r in good]
    y = [math.log(r["humidity"] - baseline) for r in good]
    mx, my = sum(x) / len(x), sum(y) / len(y)
    xx = sum((v - mx) ** 2 for v in x)
    slope = sum((a - mx) * (b - my) for a, b in zip(x, y)) / xx if xx else 0
    decay = -slope
    residual = sum((b - (my + slope * (a - mx))) ** 2 for a, b in zip(x, y))
    variance = sum((b - my) ** 2 for b in y)
    r2 = 1 - residual / variance if variance else 0
    if not 0.002 <= decay <= 1 or r2 < 0.5:
        return {**empty, "reason": "drying_trend_unreliable", "r2": r2}
    return {
        "ready": True,
        "samples": len(good),
        "reason": "ready",
        "decay": decay,
        "sigma": max(0.03, (residual / max(1, len(good) - 2)) ** 0.5),
        "r2": r2,
        "fan_percentage": good[-1]["actual"],
    }


def humidity_forecast(now, humidity, baseline, target, model):
    if humidity is None or not model.get("ready") or humidity <= baseline:
        return []
    from datetime import UTC, datetime

    out = []
    for minutes in (1, 3, 5, 10, 15, 20, 30, 45, 60):
        excess = (humidity - baseline) * math.exp(-model["decay"] * minutes)
        width = 1.96 * model["sigma"] * math.sqrt(1 + minutes / 60)
        out.append(
            {
                "at": datetime.fromtimestamp(now + minutes * 60, UTC).isoformat(),
                "humidity": round(baseline + excess, 2),
                "low": max(0, round(baseline + excess * math.exp(-width), 2)),
                "high": min(100, round(baseline + excess * math.exp(width), 2)),
                "target": target,
                "kind": "predicted",
                "reason": "observed_drying",
                "method": "constant_observed_fan_exponential",
            }
        )
    return out


class Episodes:
    def __init__(self):
        self.active = {}
        self.completed = []

    def update(self, zone, row, settings, previous):
        rh, now = row.get("humidity"), row["at"]
        episode = self.active.get(zone)
        if episode and now - episode["last_at"] > 600:
            episode.update(ended=episode["last_at"], complete=False, reason="observation_gap")
            self.completed.append(episode)
            self.active.pop(zone)
            episode = None
        wet = (
            row.get("shower") is True
            or rh is not None
            and (rh >= settings["humidity_high"] or (row.get("gradient") or 0) >= settings["humidity_rise"])
        )
        if episode is None and wet and rh is not None:
            before = [r["humidity"] for r in previous[-30:] if r.get("humidity") is not None and not r.get("shower")]
            baseline = min(settings["humidity_low"] - 2, median(before) if before else settings["humidity_low"] - 5)
            episode = {
                "id": f"{zone}:{int(now)}",
                "zone": zone,
                "started": now,
                "peak": rh,
                "baseline": baseline,
                "wet_end": None,
                "ended": None,
                "last_at": now,
                "complete": False,
                "dry_since": None,
                "learning_context": row.get("learning_context"),
                "origin": "shower_sensor" if row.get("shower") is True else "humidity_inferred",
                "rows": [],
            }
            self.active[zone] = episode
        if episode is None:
            learned = [
                e["dry_minutes"]
                for e in self.completed
                if e["zone"] == zone
                and e.get("learning_context") == row.get("learning_context")
                and e.get("complete")
                and 1 <= e.get("dry_minutes", 0) <= 180
            ]
            return {
                "active": None,
                "model": {"ready": False, "reason": "no_drying_episode", "samples": 0},
                "forecast": [],
                "learned_minutes": median(learned[-20:]) if len(learned) >= 3 else None,
                "completed_samples": len(learned),
            }
        episode["last_at"] = now
        if rh is not None:
            episode["peak"] = max(episode["peak"], rh)
        if row.get("shower") is False and episode["wet_end"] is None and rh is not None and (row.get("gradient") or 0) <= 0:
            episode["wet_end"] = now
        episode["rows"] = (episode["rows"] + [row])[-180:]
        tail = [r for r in episode["rows"] if episode["wet_end"] is not None and r["at"] >= episode["wet_end"]]
        model = tail_model(tail, episode["baseline"])
        dry = rh is not None and rh <= min(settings["humidity_low"], episode["baseline"] + 2) and row.get("shower") is False
        episode["dry_since"] = (episode["dry_since"] or now) if dry else None
        if episode["dry_since"] is not None and now - episode["dry_since"] >= settings["dry_confirm_minutes"] * 60:
            episode.update(
                ended=now, complete=episode["wet_end"] is not None, reason="dry", dry_minutes=(now - (episode["wet_end"] or now)) / 60
            )
            self.completed.append(episode)
            self.active.pop(zone)
        elif now - episode["started"] > 4 * 3600:
            episode.update(ended=now, complete=False, reason="episode_timeout")
            self.completed.append(episode)
            self.active.pop(zone)
        self.completed = self.completed[-100:]
        learned = [
            e["dry_minutes"]
            for e in self.completed
            if e["zone"] == zone
            and e.get("learning_context") == row.get("learning_context")
            and e.get("complete")
            and 1 <= e.get("dry_minutes", 0) <= 180
        ]
        estimate = median(learned[-20:]) if len(learned) >= 3 else None
        forecast = humidity_forecast(now, rh, episode["baseline"], settings["humidity_low"], model) if zone in self.active else []
        return {
            "active": {k: v for k, v in episode.items() if k != "rows"} if zone in self.active else None,
            "model": model,
            "forecast": forecast,
            "learned_minutes": estimate,
            "completed_samples": len(learned),
        }

    def public_history(self):
        return [{k: v for k, v in e.items() if k != "rows"} for e in self.completed[-50:]]
