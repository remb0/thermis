# v0.1.0-beta.3 — sources, zones and actionable choices

- Read contractual all-in electricity quarter prices from optional ZEPHYR; keep gas separate and never apply taxes twice or charge indicative forecasts.
- Fix native select rendering so saved modes, ZEPHYR source, phone, floor and aggregation are shown on first render; live verification found beta 2 could display the first option instead. Backend settings were unaffected.
- Native HA entity pickers show friendly names and accept multiple sources per quantity. Mean/median readings exclude stale or invalid sources and require a configured quorum; the panel shows source ages and exclusions.
- Floor grouping and display filter, per-zone control participation and AERIS per-actuator source-zone selection. High local humidity/CO₂/VOC remains decisive.
- Vacation date/time pickers in HA timezone with start/end and DST validation.
- Administrator-only temporary physical authority, with or without actionable notifications. Authority is revoked on restart, unload, mode or configuration changes. Existing controller conflicts remain blocking.
- Single-use expiring proposals, phone notification target selection and panel fallback. Simulate/skip proposals safely in Shadow. Device limits, source freshness, proposal changes, minimum switching interval and manual controls are checked before dispatch.
- Installed/latest Marketplace version and release notes in each panel; clearer source diagnostics.

This remains a beta. Installation starts in Shadow. Physical control was tested on fictitious services only; household devices were not activated for these checks. Full original-assignment models, migration and calibrated savings remain in progress; see PROJECT_STATUS.md.
