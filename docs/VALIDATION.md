> Historisch document. Voor de huidige werking en beperkingen: [CURRENT_STATUS](CURRENT_STATUS.md) en [openstaande punten](OPEN_POINTS.md).

# Validation evidence — 2026-12-07
+
+- 78 pytest cases passed per integration: pure models plus 7 Home Assistant fixture cases, including native services and admin/non-admin WebSocket behavior. Tested HA dependency: 2026.2.3, Python 3.13.14.
+- TypeScript check, ESLint, 4 Vitest tests and production Vite build passed.
+- Twelve local Chromium visual scenarios passed: both integrations at desktop 1440×1000, tablet 820×1180 and mobile 390×844, light and dark. Checked tab navigation, settings search, zone creation, page errors and horizontal overflow. A Lit reactivity fault and unreadable mobile chart scale were corrected during this process.
+- Screenshots under screenshots/ render the actual bundled panel with **fictitious test observations**, explicitly labelled. They are **not screenshots of the installed household instance** and do not prove live sensor/model behavior.
+- Reproduce UI scenarios with `npm run build`, `npx playwright install chromium` and `npm run test:visual` in frontend. Tests require local browser/server permissions. Example fixtures are non-personal.
+- Household HA is 2026.12.0. Exact-version compatibility and live practical validation remain to be established; do not infer them from fixture tests on 2026.2.3.
+
+CI validator outcomes and installation results are tracked in PROJECT_STATUS.md and GitHub Actions.
+
## Exact HA version check

Home Assistant 2026.12.0 with Python 3.14.6: native coordinator, settings schema, persistence and blocked approval path passed for both integrations. A compatibility import selects HA's current Probatio schema library and falls back to Voluptuous on supported older versions. This smoke check complements, and does not replace, the 77 fixture tests. Reproduce with tools/current_smoke.py in an environment containing exact HA 2026.12.0.

## Installed runtime

Both v0.1.0-beta.1 prereleases were installed via Marketplace on HA 2026.12.0, configured through native flows and their admin WebSocket settings API, and verified loaded/healthy in shadow with zero sent physical actions. Authenticated browser views confirmed the installed panels. Twelve relevant existing automation definitions retained identical hashes. Private screenshots and entity-level evidence remain outside public repositories.
