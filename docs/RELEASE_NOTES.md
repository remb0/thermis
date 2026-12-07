# v0.2.0-beta.1 — reliable sources, planning and observed outcomes

- Independent-device sensor aggregation, quorum, peer outliers, jump/flatline warnings, spread and confidence. Safety peaks remain decisive.
- Room discovery wizard, floor/source overview, Dutch setting groups and read-only settings impact preview.
- Per-zone weekly programs, explicit calendar policy and timezone-aware planned return. THERMIS learns bounded predictive start/stop and qualified heat/loss/wind/cloud-proxy response, with forecast error/coverage scoring.
- AERIS tracks wet/drying episodes, qualified learned tails, humidity forecasts and slow-drying maintenance signals. New observations are required before models qualify.
- Manual actuator changes temporarily suspend automatic proposals; an expiry and resume action are visible. Read-only ownership analysis resolves HA device/area/floor/label/group/script targets, flags dynamic uncertainty and requires a separate external-controller declaration/review.
- Proposed-versus-actual action audit, confirmed/timeout status, actionable simulation test matrix, source failures and observed fan power anomalies.
- Daily meter/weather/presence/comfort coverage gates a prior-day reference comparison. Stage-power references use earlier observations. Differences are not causal savings; no unsupported euro claim.
- AERIS displays existing household water totals, daily consumption and flow, with binary shower detection and textual shower status on graph lanes. Household water is not assigned exclusively to showers.
- THERMIS includes an existing-entity thermostat card for explicit human changes. It sends nothing on load; automatic authority is separate and starts disarmed.

## Installation impact and rollback

Export settings before updating. Restart loads the new code; automatic mode always starts Shadow, unarmed. Existing automations, helpers, thermostats, meters and Recorder history are retained. The local Store remains version 1 with additional optional fields; source/model context changes invalidate current predictions and incomplete drying episodes rather than mixing training.

To return to v0.1.0-beta.3, import the pre-update settings **while v0.2 is still loaded**, then select/download v0.1.0-beta.3 in Marketplace and restart. This removes new zone keys before the older validator sees them. Keep the existing controllers active and retain exported derived data. No Recorder restoration is required.

The new model/reference features are implemented, but calibration requires qualified real observations. Node-RED flow discovery is not claimed: external ownership is explicitly declared by the administrator. Phone service acceptance is not proof of receipt; the practice matrix records the responding route. Original full-assignment migration and long-term physical commissioning remain open.
