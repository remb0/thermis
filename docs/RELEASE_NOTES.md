# v0.6.0-beta.5

- Opt in to phone alerts for changed heating advice in simulation mode. The thermostat stays under its existing controller.
- Show a clear notification status, separate chart labels for measurements, target and forecast, and explain genuine data gaps.
- Distinguish forecast readiness from historic validation. Use a simpler physically valid room model if additional weather effects are unsupported.
- Retain known Zephyr quarter-hour prices when future quarters have no published price.
- Keep a fresh reading from an alternate entity on the same device if the first reading is stale, while counting the device once.
