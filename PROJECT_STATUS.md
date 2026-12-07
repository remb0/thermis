# Project status

Updated: 2026-12-07. **The full approved assignment is not complete.** An installed, tested shadow-observation beta is delivered; advanced control, comprehensive migration and calibrated savings remain in progress.

## Beta 3 follow-up — 2026-12-07

Released and installed through Marketplace: **v0.1.0-beta.3**. After restart the live runtime reports this version, `mode=shadow`, `armed=false`, no source issues and `sent_actions=0`. Both use ZEPHYR electricity prices and the configured bathroom source aggregate. Private household configuration and live evidence stay outside the public repositories.

Live HA verification confirmed native friendly-name selector rendering and timezone date pickers. It also exposed initial select-option display mismatch, fixed with explicit selected options and two render regression tests. Beta 3 supersedes beta 2.

## Beta 2 improvements — 2026-12-07

Implemented: read-only ZEPHYR electricity adapter; friendly-name native entity selectors; HA-timezone vacation pickers and DST validation; three floor categories with separate display and control participation; mean/median multi-source readings with quorum, peak protection, age limits and detailed diagnostics; explicit session-only authority, expiring single-use actionable proposals and Shadow simulations; Marketplace version display.

The beta 1 locked-control restriction below is historical. Beta 2 exposes an administrator-only authority choice; installation/reload still starts disarmed. Physical paths were tested with fictitious services, not commissioned on household hardware. Keep existing controllers and remain in Shadow until practical commissioning is explicitly approved. The full original assignment remains incomplete.

Verification: complete Python/HA tests (THERMIS 99, AERIS 102), mypy, Ruff, frontend lint/TypeScript, 6 frontend unit tests each, exact HA 2026.12 smoke, and 12 Chromium scenarios including mobile settings overflow, date edits and native multi-source selector events. Release/install state must be verified separately.

## Beta 1 released and installed (historical)


- Public repository: https://github.com/remb0/thermis
- HACS prerelease: [v0.1.0-beta.1](https://github.com/remb0/thermis/releases/tag/v0.1.0-beta.1), with built JavaScript/fonts and installation ZIP.
- Released source commit: `0fdd9230e3124440291ec5ccb592cba5255b8e3c`.
- [Release candidate CI](https://github.com/remb0/thermis/actions/runs/47837068458): Python, frontend, Hassfest, HACS and exact-current-HA smoke check all passed. Release workflow also passed.
- Installed through Marketplace on Home Assistant 2026.12.0; config entry loaded successfully, health ok, live panel viewed in an authenticated browser. No HA restart was needed.
- Runtime verified `mode=shadow`, `armed=false`, `sent_actions=0`. There is no exposed arming endpoint in this beta.
- Pre-install configuration backup completed. Private entity mappings, backup identifier, migration matrix and live screenshots are held locally and are not published.

## Implemented and tested beta scope

- Independent async HA integration; UI config/options; sensor, binary sensor, select, switch and number entities; stable unique IDs; versioned Store; native observation/proposal actions and unload.
- Typed settings catalogue with validation and NL/EN help; searchable five-tab Lit/TypeScript/Vite panel; structured zone editor; private configuration import/export and CSV; import/reload/restart cannot grant authority.
- Climate observation/proposals, comfort/night/away/vacation/frost/window constraints, temporary override, weekday/weekend and Workday source, qualified learned heat/cool rates and weather-limited thermal prediction engine.
- Explicit tariff periods, all-in tax protection, null costs for unqualified interval pricing, meter timestamps/reset/gap handling and conservative gas allocation. Observed totals are not full-day bills.
- Licensed ZEPHYR degree-day utilities; validated DD regression and walk-forward backtest engine; Recorder reconstruction writes only local derived records, never existing statistics.
- Ventilation humidity physics, hysteresis, necessary base ventilation, bounded drying state machine, CO2/VOC priorities and existing manual override. AERIS arbitrates shared demand across analysis zones; published electricity slots outrank lagging scalar state values.
- Authenticated WebSocket reads, admin settings/mutation/export, final safety gate for all actuator request paths, allowlisted anonymous diagnostics and bounded history/audit.

## Validation evidence and limits

- 78 local Python tests passed, including real HA fixtures on 2026.2.3 and native service/admin/non-admin WebSocket behavior.
- Separate Python 3.14 / HA 2026.12.0 native coordinator/schema/persistence/shadow smoke checks passed in both local and CI environments. Successful live setup provides additional current-version evidence.
- TypeScript, ESLint, 4 Vitest tests and reproducible Vite build passed. Twelve local Chromium visual scenarios passed across the two integrations: desktop/tablet/mobile, light/dark, navigation/settings search/zone creation/overflow checks.
- Public screenshots use **explicitly fictitious test data**. Actual installed panels were separately viewed and their screenshots saved privately.
- Twelve pre-existing relevant automation configurations retained identical before/after hashes. Existing controllers, helpers, dashboards, export queues and Recorder data were retained.
- Live approval mutation was not executed against a physical target. Its shadow refusal was tested in isolated HA fixtures; installed runtime authority remains false. Do not equate this with a live physical commissioning test.

## Phase assessment

| Phase | Current result |
|---|---|
| 1 — Analysis | Broad source analysis and live inventory recorded; complete ESPHome/calendar/export dependency coverage remains open. |
| 2 — Specification | Architecture/data/safety/migration/test specifications recorded; detailed acceptance coverage grows with implementation. |
| 3 — Repositories | Both public repositories, CI, issues, three milestones and release automation created. |
| 4/5 — Integrations | Functional installed shadow beta; full requested feature sets remain incomplete. |
| 6 — Cooperation | Optional entity-based observations without dependencies; rich event contracts and all shared semantics remain open. |
| 7 — Validation | Beta checks passed; comprehensive acceptance/performance/complete UI localization and physical commissioning remain open. |
| 8 — Releases | Installable HACS prereleases published. |
| 9 — Installation | Both installed and configured in shadow with existing controllers retained. |
| 10 — Practice | Initial actual-vs-proposed runtime comparison completed; calibrated long-term validation awaits reliable observations and more implementation. |

## Remaining work

Tracked as issues [#12–#18](https://github.com/remb0/thermis/issues), milestones 0.1 / 0.2 / 0.3:

1. Complete private migration coverage, historical journal/helper/degree-day/shower imports, source coverage and idempotent Sheets delivery design. Existing history is preserved, not fully surfaced in the new charts.
2. Full zone wizard/device/area discovery; independent weekly zone schedules, calendar/planned-return semantics, conditional advanced settings and complete translated diagnostic/group labels.
3. Wire qualified complete-day coverage to gas reference model and savings UI; calibrated heat-loss/wind/solar models, uncertainty, predictive start/stop, budgets, reference winters and source-strategy comparisons.
4. Rich per-shower history/water correlation/costs and boiler efficiency; learned ventilation dry times and forecasts, seasonal/night optimization, condensate/mold risk, maintenance/power anomalies. **AERIS humidity forecast curves are not implemented in this beta.**
5. Deeper ownership analysis (including dynamic targets/Node-RED), optional climate proxy, subscription API and additional migration/storage/multizone/cooperation/Recorder/performance tests.
6. Sensor freshness/placement/calibration review and sustained shadow observation before any activation proposal. No automatic financial savings claim or autonomous-control readiness.

## Recovery and next session

Disable/unload only the new config entry. It revokes authority and removes its panel/listeners; no physical shutdown is sent. Keep existing automations/helpers intact and export derived data before removing new integration files. Do not restore or mutate the Recorder database to uninstall.

Next session: verify current installed/released state, read this status plus local migration evidence, resolve source coverage and complete the 0.2 model/migration issues. Do not enable physical control without explicit user permission and commissioning tests.
