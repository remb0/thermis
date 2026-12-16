# v0.6.0-beta.10

- Learn from coarse thermostat readings over non-overlapping intervals. Retain up to 14 days of observations within the existing 20,000 sample limit. Forecast validation remains separate.
- Show room model blockers, heating and passive cooling progress, active outages and last recovery. Ignore retired sensor tracks.
- Allow administrators in Shadow mode to review uncertain controller references individually. A direct match always blocks. Configuration changes invalidate matching reviews.
- Show a compact daily coverage breakdown, the longest observed gaps and corrective guidance. Keep the gas journal expandable.
- Offer Zonneplan gas and quarter-hour electricity through the tariff selector. Only verified all-in slots are used. Standard Zonneplan entity names are required.
- Use the proposal formatter for notification previews and delivery tests. Accept advice next to the target. Shadow acceptance only logs a simulation. Live approval still requires a valid, current proposal and all dispatch checks.

Setup and restart begin disarmed. Review external schedules and compare issued predictions with measured outcomes before any commissioning.
