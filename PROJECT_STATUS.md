# Project status

Updated: 2026-12-07. The full approved assignment is **not complete**. This repository contains an implemented shadow-observation beta, not a fully calibrated autonomous controller.

## Implemented

- Independent HA integration, UI config/options, stable installation entities, versioned local Store and unload.
- Canonical settings catalogue with validation and NL/EN help; panel configuration export/import forces shadow.
- Five-tab Lit/TypeScript/Vite panel and dashboard card; history chart, thermal forecast only with sufficient observations and weather coverage, explicit missing-data states.
- Central final actuator gate, locked physical authority in this beta, restart/reload resets to shadow, common WS/native proposal action path.
- Explicit tariff intervals, all-in tax protection, unknown cost for unqualified interval pricing, meter reset/gap handling and conservative allocation.
- Degree-day mathematics reused under MIT, validated regression and walk-forward backtest engine; Recorder reconstruction does not write to existing statistics.
- Ventilation humidity physics, thresholds, base ventilation, bounded drying state machine, CO2/VOC priorities and manual override.
- Authenticated WebSocket reads, admin mutation/settings/config-export, allowlisted anonymous diagnostics and bounded audit log.

## Validation evidence

- First local run: 76 Python tests per repository passed, including 5 real HA fixture tests on Home Assistant 2026.2.3. Subsequent changes require rerun before a release.
- Frontend: 4 Vitest tests per repository; TypeScript check and ESLint passed; Vite production bundles built.
- Python Ruff and mypy passed before the subsequent native-service enhancement; rerun required.
- Live household runs, current 2026.12 compatibility, HACS/Hassfest CI and visual matrix are not yet established here. See later validation entries and GitHub Actions for actual outcomes.

## Decisions and limitations

- No arming endpoint is exposed. Automatic/advice mode names do not grant physical authority. This deliberate safety restriction must be lifted only in a separately tested feature after explicit activation approval.
- Existing household automations, templates, helpers, dashboards, statistics, Sheets exports and journals are retained. The private 274-row migration matrix is local, never committed here.
- Source validity is conservative; absent tariff interval metadata produces unknown cost, not a guessed historic rate.
- Reconstructed LTS daily means cannot prove original source coverage; those days are not silently admitted as complete training data.
- Warm-water allocation is an estimate, unknown consumers never receive invented volume. Observed totals are not full-day bills.

## Remaining work from the full assignment

- Complete source/config impact analysis including complete ESPHome source, calendar semantics, all external exports and historical source coverage; turn private entity inventory into tested migration adapters.
- Expand setup wizard with zone/device/area discovery; per-zone schedules, planned return, arbitrary weekly periods and conditional advanced settings.
- Persist and validate learned heat-loss, wind/solar effects, calibrated uncertainty, predictive start/stop, budgets and reference winters; wire qualified gas model/backtest results to savings views.
- Boiler efficiency, gas/electric/airco strategy comparisons with measured COP/efficiency and qualified baselines.
- Rich shower-period history, water-meter correlation and allocated per-session costs; learned ventilation dry times and forecasts, night/summer/winter optimization, condensate/mold risk, maintenance/power anomalies.
- Interactive mobile notifications with expiring proposal IDs, end-to-end authorization and the same final gate; live actuator commissioning remains blocked.
- Full historical imports (helpers, day journal, degree-day external statistics, showers), provenance-aware period reporting and an idempotent Sheets delivery design.
- Climate proxy entity where useful; full subscription API, per-zone permission checks and deeper controller conflict analysis (templates/dynamic targets/Node-RED cannot be proved absent by a string scan).
- Complete UI localization of diagnosis/reason/group codes, accessibility and desktop/tablet/mobile light/dark screenshots of installed panels.
- More HA integration, migration, multizone/cooperation, malformed storage and performance tests; CI validators and exact installed HA version.
- Public issues/milestones, publish tested HACS beta, backup and shadow-only installation, practical comparison and calibration report.

## Recovery

Disable/unload only the new config entry. It revokes authority, removes the panel and releases entity listeners; no physical shutdown commands are sent. Existing controllers retain ownership. Keep local history/export; do not restore a full database to remove an integration.

## Validation update

77 Python tests per repository passed after native-service and meter timestamp fixes. Ruff/mypy and frontend lint/typecheck/build pass. Twelve local Chromium UI scenarios passed across both integrations; screenshots use clearly labelled fictitious test data. See docs/VALIDATION.md. No live installation or full feature completion claimed.

## Release candidate validation

78 local Python tests pass after supplier-interval coverage and schema compatibility fixes; native Home Assistant 2026.12.0 smoke checks pass. Earlier green HACS/Hassfest/Python/frontend main runs preceded these final fixes and must be repeated on the release commit. Marketplace repositories were added after a verified pre-install config backup; installation and practical validation are still pending. Seven scoped follow-up issues are registered (issues #12–#18) across milestones 0.1, 0.2 and 0.3.
