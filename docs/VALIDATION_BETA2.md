> Historisch document. Voor de huidige werking en beperkingen: [CURRENT_STATUS](CURRENT_STATUS.md) en [openstaande punten](OPEN_POINTS.md).

# Beta 2 validation

The test fixtures contain fictitious entities and never connect to household devices.

- Full Python suite: typed settings, legacy singular sources, invalid multiple-source configuration, all-in ZEPHYR quarter validity, negative prices, indicative exclusion, invalid/overlapping intervals, three-source mean, stale exclusion, quorum loss and source-age recovery.
- Runtime control: Shadow, simulated acceptance/skip/expiry/replay, explicit actionable acceptance, source loss before acceptance, automatic dispatch, switching interval and authority revocation. Mobile notification payload carries only opaque proposal actions.
- AERIS: selected control zones and analysis-only exclusions; local humidity peak survives averaging.
- Dutch/English frontend tests, TypeScript, lint and reproducible bundled build. Date presentation follows HA timezone for winter and summer; ambiguous wall values are preserved for backend rejection.
- Six Chromium scenarios per integration: desktop/tablet/mobile, light/dark, navigation, settings search, zone creation, actual date edits, multi-source selector value-change handling, saved payload inspection and overflow on every tab.
- Exact-current HA 2026.12.0 constructor/schema/storage/shadow smoke.

No live physical commissioning or telephone delivery is implied by these automated checks. Native HA selector rendering and actual live price/multi-source snapshots are checked separately after installation. No calibrated savings claim is made.
