"""Identifiable zone response to heating, temperature difference, wind and cloud proxy."""

import math
from datetime import datetime

from .heating import target, thermal_windows


def solve(matrix, vector):
    n = len(vector)
    aug = [list(row) + [value] for row, value in zip(matrix, vector)]
    for column in range(n):
        pivot = max(range(column, n), key=lambda r: abs(aug[r][column]))
        if abs(aug[pivot][column]) < 1e-8:
            return None
        aug[column], aug[pivot] = aug[pivot], aug[column]
        divisor = aug[column][column]
        aug[column] = [v / divisor for v in aug[column]]
        for row in range(n):
            if row != column:
                factor = aug[row][column]
                aug[row] = [a - factor * b for a, b in zip(aug[row], aug[column])]
    return [aug[i][-1] for i in range(n)]


def fit_environment(rows, minimum=60):
    samples = []
    for a, b in thermal_windows(rows):
        hours = (b["at"] - a["at"]) / 3600
        if (
            not 1 / 120 <= hours <= 0.25
            or any(a.get(k) is None for k in ("temperature", "outside", "heating"))
            or b.get("temperature") is None
        ):
            continue
        rate = (b["temperature"] - a["temperature"]) / hours
        if not -5 <= rate <= 8:
            continue
        samples.append(
            {
                "heating": float(a["heating"]),
                "delta": max(0, a["temperature"] - a["outside"]),
                "wind": a.get("wind_ms"),
                "solar": a.get("solar_proxy"),
                "rate": rate,
                "hours": hours,
            }
        )
    heating_count = sum(r["heating"] > 0 for r in samples)
    differences = [r["delta"] for r in samples]
    progress = {
        "intervals": {"observed": len(samples), "required": minimum},
        "heating": {"observed": heating_count, "required": 10},
        "idle": {"observed": len(samples) - heating_count, "required": 10},
        "hours": {"observed": sum(r["hours"] for r in samples), "required": 3},
        "temperature_range": {"observed": max(differences) - min(differences) if differences else 0, "required": 2},
    }
    empty = {"ready": False, "samples": len(samples), "reason": "insufficient_response_samples", "features": [], "progress": progress}
    if any(v["observed"] < v["required"] for key, v in progress.items() if key != "temperature_range"):
        return empty
    if progress["temperature_range"]["observed"] < progress["temperature_range"]["required"]:
        return {**empty, "reason": "insufficient_temperature_spread"}
    base = ["heating", "loss"]
    optional = []
    if all(r["wind"] is not None for r in samples) and max(r["wind"] for r in samples) - min(r["wind"] for r in samples) >= 1:
        optional.append("wind_loss")
    if all(r["solar"] is not None for r in samples) and max(r["solar"] for r in samples) - min(r["solar"] for r in samples) >= 0.2:
        optional.append("cloud_solar_proxy")

    # Retain a simpler physical model if the optional weather effects are collinear or implausible.
    limits = {"heating": 10, "loss": 2, "wind_loss": 0.2, "cloud_solar_proxy": 5}
    best = None
    identifiable = False
    candidates = [[], *([feature] for feature in optional)]
    if len(optional) > 1:
        candidates.append(optional)
    for extra in candidates:
        features = base + extra
        x = [
            [r["heating"], -r["delta"]]
            + ([-r["delta"] * r["wind"]] if "wind_loss" in extra else [])
            + ([r["solar"]] if "cloud_solar_proxy" in extra else [])
            for r in samples
        ]
        n = len(features)
        coefficients = solve(
            [[sum(row[i] * row[j] for row in x) for j in range(n)] for i in range(n)],
            [sum(row[i] * r["rate"] for row, r in zip(x, samples)) for i in range(n)],
        )
        if coefficients is None:
            continue
        identifiable = True
        if (
            any(not math.isfinite(c) or not 0 <= c <= limits[f] for f, c in zip(features, coefficients))
            or coefficients[0] <= 0
            or coefficients[1] <= 0
        ):
            continue
        residuals = [r["rate"] - sum(c * value for c, value in zip(coefficients, row)) for r, row in zip(samples, x)]
        sigma = (sum(r * r for r in residuals) / max(1, len(samples) - n)) ** 0.5
        if best is None or sigma < best[0] * 0.95:
            best = sigma, features, coefficients
    if best is None:
        return {**empty, "reason": "response_coefficients_unphysical" if identifiable else "model_not_identifiable"}
    sigma, features, coefficients = best
    return {
        "ready": True,
        "samples": len(samples),
        "reason": "ready",
        "features": features,
        "progress": progress,
        "coefficients": dict(zip(features, coefficients)),
        "sigma": max(0.1, sigma),
        "solar_method": "cloud_cover_proxy" if "cloud_solar_proxy" in features else "not_fitted",
    }


def predict_environment(now, inside, weather, model, settings, zone, presence, vacation, override):
    if not model.get("ready"):
        return []
    values, value, previous = [], inside, now
    c = model["coefficients"]
    for row in sorted(weather, key=lambda r: r["at"]):
        at = datetime.fromisoformat(row["at"])
        if at <= now or (at - now).total_seconds() > settings["forecast_hours"] * 3600:
            continue
        elapsed = (at - previous).total_seconds() / 3600
        if elapsed > 2 or "wind_loss" in c and row.get("wind_ms") is None or "cloud_solar_proxy" in c and row.get("solar_proxy") is None:
            break
        decision = target(
            zone,
            settings,
            at.astimezone(now.tzinfo),
            present=presence,
            vacation=vacation,
            window=False,
            temperature=value,
            actual=None,
            override=override,
        )
        heating = value < decision.desired - settings["hysteresis"]
        # Small steps keep the learned loss stable for larger forecast intervals.
        steps = max(1, math.ceil(elapsed * 12))
        for _ in range(steps):
            delta = max(0, value - row["temperature"])
            change = c["heating"] * heating - c["loss"] * delta
            change -= c.get("wind_loss", 0) * delta * (row.get("wind_ms") or 0)
            change += c.get("cloud_solar_proxy", 0) * (row.get("solar_proxy") or 0)
            value += change * elapsed / steps
        hours = (at - now).total_seconds() / 3600
        width = 1.96 * model["sigma"] * math.sqrt(hours) + 0.1 * hours
        values.append(
            {
                "at": at.isoformat(),
                "temperature": round(value, 2),
                "low": round(value - width, 2),
                "high": round(value + width, 2),
                "target": decision.desired,
                "heating": heating,
                "reason": decision.reason,
                "kind": "predicted",
                "method": "learned_environment_response",
                "assumptions": ["closed_window", "unchanged_presence", "weather_forecast", "cloud_proxy_not_irradiance"],
            }
        )
        previous = at
    return values
