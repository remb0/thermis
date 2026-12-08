> Historisch document. Voor de huidige werking en beperkingen: [CURRENT_STATUS](CURRENT_STATUS.md) en [openstaande punten](OPEN_POINTS.md).

# v0.2 acceptance coverage

| Request | Implementation | Evidence / practical limit |
|---|---|---|
| Sensor reliability | Independent devices, quorum, outliers, jumps, stuck flags, spread | Pure tests and native HA fixtures; placement still matters |
| Bathroom episodes | Wet/dry history, tail fit, humidity forecast | Three qualified episodes needed for learned duration |
| Manual priority | State listener, contextual own-action confirmation, temporary holds | Isolated HA manual/own-action tests |
| Ownership | Recursive action targets, registry expansion, dynamic uncertainty, external declaration | HA fixtures; Node-RED declared, not automatically inspected |
| Notifications | Simulate/skip/expire and audit, authenticated phone response | Isolated route tests; live receipt separately recorded |
| Settings usability | Wizard, friendly sources, floor overview, Dutch groups, preview | Frontend unit tests and Chromium layouts |
| Planning | Weekly zone rows, calendar policy, return, qualified predictive preheat/coast | Overlap, DST and safety regression tests |
| Models | Thermal weather factors and humidity decay, uncertainty, future-only score | Synthetic known-coefficient and no-lookahead tests; no fabricated calibration |
| Qualified references | Closed-day DST coverage, prior comparable days, prior stage watts | Coverage/leakage tests; noncausal differences only |
| Maintenance/recovery | Persistent source failures, drying/power flags, release impact/rollback | Native source tests and documented pre-update export |
| Water/shower chart | Existing daily meter, L/min, separate binary/text status lanes | Unit conversion, read-only HA fixture and browser chart tests |
| Direct thermostat | Native HA thermostat with explicit-input fallback | No render dispatch, bounded fictitious manual service tests |
| Attic four sources | Generic mean aggregation of independently registered devices | Household mapping stays private; verified separately after install |

Automatic physical control remains Shadow. None of the test fixtures operate household actuators. Models may correctly show insufficient evidence until new observations qualify.
