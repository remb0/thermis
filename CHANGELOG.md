# Changelog

## v0.6.0-beta.15

- Increase local gas interval retention from 20,000 to 50,000 on both load and update. Other histories keep their own retention limits.
- Add an administrator-only preview and append operation for gas history. Reject conflicts, overlapping intervals and batches that would evict records. Repeated imports skip identical rows.
- Keep reconstructed consumption separate from measured training coverage. Existing model days, tariffs and heating permissions are not replaced by the import.

## v0.6.0-beta.14

- Show measured temperature, current thermostat target, recommended target, reason and validity in heating advice notifications.
- Offer Negeren and Advies volgen; accepting a live simulation advice grants single-use authority without enabling automatic control. Keep the dedicated Shadow-test non-physical.
- Recheck the proposal and retain all source, window, manual hold, competing-controller, device-limit and switching-interval checks.

## v0.6.0-beta.13

- Replace a climate actuator in the same zone while keeping the room sensors and thermal settings unchanged. Existing learning, forecast comparisons and model history survive the replacement and restart.
- Changing a measurement source still starts a new learning period. Settings changes return control to Shadow Mode.
- This maintenance release builds on beta.12 and retains its notification behavior.

## v0.6.0-beta.12

- Learn over non-overlapping 10–15 minute windows regardless of sensor precision. Integrate partial heating cycles and compare immediate response with 5 and 10 minute thermal time constants.
- Inspect rejected coefficients, limits and the selected response time in Plan. Compare separate forecast counts and mean absolute errors for both models. Earlier unlabelled predictions remain unattributed.
- Check current control eligibility independently of model coverage. Startup stays disarmed. No authority or schedule is changed.

## Notification clarity

- Show measured room temperature, thermostat target, proposed target and decision reason in automatic shadow advice and test proposals. Explain simulation and execution blocks.

## v0.6.0-beta.8 — 2026-12-12

- Add a room-by-room learning status to Plan with evidence for heating, non-heating intervals, usable hours, temperature variation and forecast validation.
- Show actionable source problems separately from measurements Thermis is still collecting. Explain when changed sources or settings start a new learning period and preserve older observations.
- Compare the observed thermostat setting, heating activity and Thermis advice on one timeline, with the recorded reason and blocker at the cursor.

## v0.6.0-beta.7 — 2026-12-12

- Show the number of usable sources against the required minimum in Diagnostics and Thermostat. Readings from the same device count once. Show spread only when comparing two or more usable sources.

## v0.6.0-beta.6 — 2026-12-11

- Explain calculated advice, proposed target, observed state and blockers in the decision log. Combine matching advice and targets and label missing targets explicitly.
- Show active rooms in Plan, Thermostat and the decision log. Room and floor exclusions suppress notifications and new decision records while retaining observations in Diagnostics.
- Hide the Airco tab while the air-conditioning calculation is switched off.

## v0.6.0-beta.5

- Opt in to phone alerts for changed heating advice in simulation mode. The thermostat stays under its existing controller.
- Show a clear notification status, separate chart labels for measurements, target and forecast, and explain genuine data gaps.
- Distinguish forecast readiness from historic validation. Use a simpler physically valid room model if additional weather effects are unsupported.
- Retain known Zephyr quarter-hour prices when future quarters have no published price.
- Keep a fresh reading from an alternate entity on the same device if the first reading is stale, while counting the device once.

## 0.6.0-beta.4 — 2026-12-10

- Flexible time-range selector on the timeline.
- Settings now show a phone notification preview and allow administrators to test the selected destination.
- A local decision log explains changes in advice, effective proposals and blockers, including in Shadow Mode.

## 0.6.0-beta.3 — 2026-12-08

- Rebuild the bundled panel with Vite 8.4.1 and update frontend test and lint dependencies.
- Pin the updated GitHub Actions to immutable commits.
- No changes to Home Assistant configuration, migrations, physical authority or control behavior.

## 0.1.0-beta.1 — 2026-12-07

Published and installed shadow-observation beta with built frontend. See PROJECT_STATUS.md for implemented scope, validation and substantial remaining work. Physical authority is locked; no calibrated savings claim.
