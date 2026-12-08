# v0.5.0-beta.1

Optional durable decision evidence exports to a dedicated worksheet in an existing Home Assistant Google Sheets integration, including in Shadow Mode. Policy advice, the effective proposal after manual priority, observed operation, source measurements, presence evidence and execution blockers are separate columns. The read-only dispatch preflight uses a separate gate and a fixed no-op callback; it never arms or dispatches the real controller. A log record is not an actuator command or a measured counterfactual outcome.

Changed decisions and periodic observations are queued locally with persistent unique row IDs. The writer creates only the chosen missing worksheet, retains other tabs, and refuses an existing tab containing unrelated headers. Delivery is read back by ID. Interrupted or uncertain appends are reconciled and never blindly retried; administrator resolution remains available after checking the sheet. Pending delivery is bounded and overflow is reported. Logging is off until configured, and remains independent of gas day/month journal export.

Optional person-plus-motion presence distinguishes the selected person's location from household occupancy. Positive recent indoor motion can establish that someone is home without identifying that person. OFF transitions and stale ON transitions are not new movement. Named away zones are accepted. An optional weekday office interval is an expectation only: it never overrides a person who is home or converts unknown location into proven absence. Office times use the Home Assistant timezone.

The settings UI offers native spreadsheet selection, weekday choices and presence evidence. Besparing shows spreadsheet delivery status and an evidence download. Existing settings and histories are retained; automatic authority is not restored after an update/restart. Validate real observations before physical commissioning; a decision log alone does not establish optimal operation.

Dependencies: Google Sheets is optional and uses its existing authorized config entry and runtime token refresh. No credentials enter exports or diagnostics. Exported evidence includes household sensor identifiers and presence categories, never GPS coordinates or calendar titles.

Before rollback, import the pre-update configuration while v0.5 is still loaded, then reinstall the preceding release and restart. Keep exported evidence; older versions ignore the optional store fields but cannot deliver its pending queue.
