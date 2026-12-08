> Historisch document. Voor de huidige werking en beperkingen: [CURRENT_STATUS](CURRENT_STATUS.md) en [openstaande punten](OPEN_POINTS.md).

# ZEPHYR source analysis

Inspected source: cardinal808/ZEPHYR, commit 5010aed44103b2b03e040fb21baf89a81bd729c2, 2026-12-07. Integration manifest 0.8.353; frontend package version differs (0.8.23).

| Area | Source | Findings and implementation decision |
|---|---|---|
| Repository | custom_components/zephyr, frontend, tests/core, tests/ha, tests/scenarios, sim, tools | Separate framework-independent models from HA lifecycle and presentation. Retain independent repositories and builds. |
| Lifecycle | __init__.py, coordinator.py, entity.py | ConfigEntry runtime_data, async forwarding/unloading and DataUpdateCoordinator; stable entry/zone-based unique IDs. Avoid copying Zendure-specific runtime. |
| Configuration | config_flow.py, settings_schema.py, core/settings.py | One canonical settings catalogue shared with flows, backend validation and searchable frontend. Subentries in ZEPHYR represent battery sets, not HVAC zones. Use explicit zones and adapters instead. |
| Frontend | frontend/src/zephyr-panel.ts, theme.ts, plan.ts, prices-plan.ts | Lit reactive properties, HA hass injection, panel_custom, bundled ES module, SVG charts, past/future styling, uncertainty bands, responsive cards. Orange/blue tokens replace battery action colours. Inter and Space Grotesk assets are self-hosted. |
| Navigation | zephyr-panel.ts | ZEPHYR has Plan, Stroom, Sets, Besparing, Instellingen, Diagnose. New integrations use the specified five tabs. Battery flows and house pictures are not applicable. |
| Settings/help | settings.ts, settings-edit.ts, pick.ts, locales | Typed fields, conditional visibility, searchable selectors, translated short/long explanations; reuse decimal parsing and entity choice helpers with original MIT attribution. |
| WebSocket | websocket_api.py | Authenticated HA connection, require_admin for writes, bounded/throttled subscriptions. New handlers must check entry identity, authorization, schema and the same actuator gate as services. |
| Models | core/degree_days.py, temperature_use.py | Effective temperature 0.7 current + 0.3 preceding 24-hour mean. Linear energy=a*DD+b, 30 days, >=10 cold days, >=2 DD spread, one 3-sigma removal pass, intercept >=0. Reuse mathematics with attribution. Original daily reconstruction pads/truncates to 24 samples; do not use that path for 23/25-hour local days. |
| Predictions | core/forecast_plan.py, price_forecast.py, forecast_quality.py, calibration.py | Distinguish published and indicative data, qualify source age, evaluate errors and band coverage. Battery arbitrage is not a gas controller and must not be copied as one. No fabricated future prices. |
| Savings/costs | core/costs.py, cost_recorder.py, core/backfill.py, core/cost_checks.py | Measured vs counterfactual baselines, coverage and provenance, interval records, idempotent replacement on reconstruction. Electricity tax/net-metering rules do not apply to gas. Separate period-valid gas tariffs and fixed charges. |
| History | energy_recorder.py, temperature_use.py, planner_runner.py | Recorder reads in executor, statistics change and mean, state history for outdoor/weather data. Preserve existing Recorder rows and statistic IDs; never import a second gas consumption stream into Energy preferences. |
| Shadow | control.py, writer.py, core/twin.py, shadow_store.py | Twin simulates; controller routes commands away from writer in shadow. Writer itself has no shadow guard and some test/control paths are specialized. Do not copy writer; enforce a final centralized gate immediately before every physical service call. No stale queued proposals on restart. |
| Persistence | shadow_store.py, log_file.py | Versioned Store, wall-clock timestamps for restart, bounded histories and periodic/final saves. Never persist monotonic times or live consent. |
| Conflicts | foreign.py, elsewhere.py | Battery-specific ownership heuristics. HVAC requires scanning automation/script entity references and exclusive actuator assignment; absence of a match is not proof of no competing controller. |
| Diagnostics | diagnostics.py, core/health.py | Missing/stale data, offline hysteresis, event reasons, model state and redaction. New export uses an allowlist to avoid leaking entity names, personal schedules and IDs. |
| Localization | translations/{nl,en}.json, frontend/src/{i18n,format}.ts | Separate flow and panel locales, locale-sensitive numbers and explicit HA timezone. Reuse i18n implementation and font assets under original notices. |
| Packaging | panel.py, hacs.json, manifest.json, frontend/vite*.ts | Built JS/fonts must be inside custom_components, versioned static URL, no npm installation on HA. One domain per repository. |
| CI/releases | .github/workflows/tests.yaml, hassfest.yaml, release.yaml, promote.yaml | Ruff, mypy, core/scenario/HA pytest, TS check, Vitest, build drift; release notes drive version tags. New releases require green tests; do not copy auto-promotion that could imply tested production. Add HACS and security/dependency jobs. |
| Tests | tests/core, tests/ha, tests/scenarios, frontend/test | Pure model assertions and HA fixture simulations, service spying and restart behavior are separate layers. Frontend snapshot alone does not establish safety. |

MIT copyright: Copyright (c) 2026 cardinal808 and ZEPHYR contributors. Keep upstream LICENSE and relevant font license in both redistributions. Reused files and adaptations are listed in THIRD_PARTY_NOTICES.md.
