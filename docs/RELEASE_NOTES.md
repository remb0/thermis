# v0.6.0-beta.1

Independent Airco page, planning, settings, Shadow notifications, conditional forecasts and electric-energy journal on a separate worksheet. Thermostat and AC authority are independent and restart disarmed. Cooling/drying has temperature, ownership, manual-priority, exclusion and heating interlocks.

Both panels follow ZEPHYR header, navigation, help affordance and chart colours. Zone/floor exclusions retain observations but block commands and shared demand. Spreadsheet devices use friendly names with a separate entity ID. Automatic authority is distinct from approval per proposal; owner summaries contain only direct controllers. Presence shows configured indoor motion source health. See [current specification](CURRENT_STATUS.md), [open points](OPEN_POINTS.md) and validation evidence.

Rollback: export current configuration first; disable optional AC logging and restore prior settings on this version before installing an earlier release. Reconfiguration/restart disarms physical control; existing worksheet rows remain intact.
