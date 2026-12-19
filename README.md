# THERMIS — Intelligent Heating Management

Zie [actuele werking en status](docs/CURRENT_STATUS.md) voor airco, aanwezigheid, uitsluitingen, spreadsheetkolommen en de ZEPHYR-interface. De uitgebreide [openstaande punten](docs/OPEN_POINTS.md) maken onderscheid tussen implementatie en praktijkvalidatie.

An independent Home Assistant custom integration inspired by [ZEPHYR](https://github.com/cardinal808/ZEPHYR), with licensed reuse of its degree-day utilities, settings helpers, typography and theme.

**Shadow observation beta. The full assignment is still in progress. Starts disarmed in Shadow Mode. Administrators can explicitly grant session-only physical authority, with actionable approval or without notifications. Savings and prediction quality require calibration.** See [project status](PROJECT_STATUS.md), [specification](docs/SPECIFICATION.md) and [source analysis](docs/ZEPHYR_ANALYSIS.md).

Provides a five-tab panel, observations, source checks, validated settings, proposal history, CSV export and anonymous diagnostics. Prediction curves appear only when prerequisites are met; missing measurements remain unknown. The repository contains no household-specific configuration.

## Learning status and timeline

**Plan → Learning status** shows the usable measurements for each room, the home model requirements and how many forecasts were compared with later observations. **Outstanding items** links to settings when a source needs attention and explains when more observations are needed. A source change can start a new learning period. Previous observations remain visible in history.

The timeline shows measured room temperature, the observed thermostat setting, when heating was active and what Thermis advised. Move over the chart to see the recorded reason and any blocker at that time.

## Decision log

**Calculated advice** comes from the rules. **Proposed target** is the outcome after applying active constraints. **Observed state** is what the device reported. When advice and target match, they appear on one line. Any blocker appears next to the decision. **Simulation (Shadow)** does not control automatically. Live heating notifications show measured temperature, the current thermostat target, the recommended target and the reason. **Negeren** dismisses the proposal; **Advies volgen** executes that valid proposal once after rechecking safety conditions, while keeping Shadow mode enabled. Dedicated Shadow tests remain non-physical. Select **automatic control without notifications** explicitly when ready for autonomous control; session authority must be re-enabled after a restart.

## Show only the rooms in use

Use **Settings → Exclusions** to exclude unused rooms or entire floors. An exclusion hides the room from Plan, Thermostat and the decision log and suppresses new proposals and notifications. Measurements are available in Diagnostics. The room returns after you clear the applicable exclusions. For a living-room-only setup, select **Simulation (Shadow)**, exclude the other rooms or floors and turn off **Calculate AC plan**.

**Diagnostics** and **Thermostat** show how many sources are usable and the minimum Thermis needs. Multiple readings from the same device count as one source. Thermis shows spread when at least two usable, independent sources are available.

## HACS installation

1. In HACS/Marketplace, add `https://github.com/remb0/thermis` as a custom **integration** repository.
2. Enable beta releases and download a published beta tag. Restart Home Assistant when required by HACS.
3. Add **THERMIS** in Settings → Devices & services. Setup starts in Shadow Mode.
4. Open **THERMIS** in the sidebar, select sources and add zones in Settings. Use a climate entity for THERMIS, or fan/select/number for AERIS. Select stage ordering explicitly; never use the ventilation power switch for energy saving.
5. Keep existing controllers and helpers. Confirm units, freshness, tariff validity and diagnostics before drawing conclusions.

Frontend JavaScript and fonts ship in `custom_components/thermis/frontend`; no Node runtime is needed on Home Assistant. For manual installation copy `custom_components/thermis` into the HA config directory's `custom_components` folder.

## Sources, zones and control (beta 2)

- Pick entities by their Home Assistant friendly names. For each measured quantity, select one or several sources and choose mean or median, minimum valid source count, and optional source-specific maximum age. Unknown, invalid and stale readings are excluded; the panel shows inclusion, age and quorum. A Min/Max helper can still be selected as a single source.
- Assign rooms to Ground floor, First floor or Attic. Use the floor display filter to browse; use the separate control toggle to include or exclude a zone from decisions. AERIS actuators can select which zones determine their demand. A local high humidity/CO₂/VOC reading retains safety priority over an average.
- Select ZEPHYR for all-in contractual electricity quarters. It is optional and read-only; no battery or ZEPHYR setting is changed. Indicative quarters are excluded. If ZEPHYR is absent or incompatible, prices remain unknown until the user selects a different source. THERMIS gas prices keep their independent source.
- Vacation start/end use Home Assistant's timezone, independent of browser timezone. DST gaps and repeated wall times are rejected; end must follow start.
- The Control tab offers Shadow, physical control without notifications, and physical control with actionable notifications. Only an administrator can grant authority; restart, unload, mode or settings changes revoke it. Existing controller conflicts, source freshness and device limits still block dispatch. Existing household controllers are never disabled automatically.
- Test a proposal in Shadow with **Simulate / Skip**. Live approval uses an opaque single-use ID and expiry, re-evaluates the desired target and sources, and cannot be replayed. Optional `notify.mobile_app_*` delivery contains the same choices; the panel always remains available. Mobile action events require an administrator user context; clients omitting that context must use the panel. Phone destination is selected in Settings.
- Installed/latest versions and release notes are displayed using Marketplace's existing `update` entity; no independent polling or automatic installation is added.

## Dashboard card

The panel bundle registers `custom:thermis-card`. Add a manual Lovelace card:

```yaml
type: custom:thermis-card
# Optional: entry_id and zone (stable zone ID)
```

If the card loader is not already registered, add the JavaScript module `/thermis_static/thermis-panel.js` to dashboard resources after loading the integration.

## Data and recovery

Existing entities/statistics are never renamed or deleted. Observed consumption is not automatically added to Energy, avoiding duplicate meters. Historical reconstruction reads Recorder and stores local derived records only. Current prices are not applied retroactively to unknown historical tariffs. Diagnostics export contains aggregate allowlisted data; configuration exports contain private entity mappings and should be kept private.

To roll back, disable the new config entry and unload its panel. Keep existing automations enabled. Do not restore or edit the database. Take and verify a suitable HA backup before installation or migration.

## Development

Python 3.13: `pip install -r requirements_test.txt`, `pytest`, `ruff check .`, `ruff format --check .`, `mypy custom_components/thermis`.

Frontend: `cd frontend`, `npm ci`, `npm run lint`, `npm run check`, `npm test`, `npm run build`. Commit the built bundle. CI adds Hassfest/HACS, CodeQL and dependency updates. A `v*` tag runs tests/build and publishes a prerelease with an installation ZIP.

[Dutch README](README.nl.md) · [MIT license](LICENSE) · [third-party notices](THIRD_PARTY_NOTICES.md)

## Panel preview

Actual panel bundle rendered with fictitious test observations, not the live household instance.

![Local panel preview](docs/screenshots/desktop-light.png)

[Validation evidence](docs/VALIDATION.md)


## Interpreting learning and control

Plan shows a dry run of the current proposal separately from control authority and forecast quality. The integration checks actual commands again. Re-arm after restarting Home Assistant.

The response model integrates heating time over 10–15 minute windows. It compares immediate output with exponential heating and cooling responses of 5 and 10 minutes, requiring a reduction of more than 5% in residual error to replace a valid simpler fit. Rejected coefficients retain their values and limits. Forecasts are scored separately against later observations. Thirty comparisons indicate coverage only. Historical forecasts without model labels are excluded from both scores.
