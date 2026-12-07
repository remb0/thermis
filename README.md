# THERMIS — Intelligent Heating Management

An independent Home Assistant custom integration inspired by [ZEPHYR](https://github.com/cardinal808/ZEPHYR), with licensed reuse of its degree-day utilities, settings helpers, typography and theme.

**Shadow observation beta. The full assignment is still in progress. Physical control is locked; savings and prediction quality require calibration.** See [project status](PROJECT_STATUS.md), [specification](docs/SPECIFICATION.md) and [source analysis](docs/ZEPHYR_ANALYSIS.md).

Provides a five-tab panel, observations, source checks, validated settings, proposal history, CSV export and anonymous diagnostics. Prediction curves appear only when prerequisites are met; missing measurements remain unknown. The repository contains no household-specific configuration.

## HACS installation

1. In HACS/Marketplace, add `https://github.com/remb0/thermis` as a custom **integration** repository.
2. Enable beta releases and download a published beta tag. Restart Home Assistant when required by HACS.
3. Add **THERMIS** in Settings → Devices & services. Setup starts in Shadow Mode.
4. Open **THERMIS** in the sidebar, select sources and add zones in Settings. Use a climate entity for THERMIS, or fan/select/number for AERIS. Select stage ordering explicitly; never use the ventilation power switch for energy saving.
5. Keep existing controllers and helpers. Confirm units, freshness, tariff validity and diagnostics before drawing conclusions.

Frontend JavaScript and fonts ship in `custom_components/thermis/frontend`; no Node runtime is needed on Home Assistant. For manual installation copy `custom_components/thermis` into the HA config directory's `custom_components` folder.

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
