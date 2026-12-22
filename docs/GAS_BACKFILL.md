# Gas interval recovery

Read the current CSV with thermis/read and view csv. Save it before recovery. Use the same physical cumulative gas meter in m³ throughout. Reconcile meter advances across each missing span, excluding any consumption already recorded. For hourly data, check adjacent hour boundaries and leave ambiguous gaps open. Do not divide a residual across several gaps.

An administrator can send the following WebSocket request with the current entry and meter IDs.

```json
{
  "id": 1,
  "type": "thermis/mutate",
  "entry_id": "ENTRY_ID",
  "action": "gas_backfill",
  "data": {
    "meter": "sensor.example_gas",
    "apply": false,
    "rows": [
      {
        "start": "2025-01-01T10:00:00Z",
        "end": "2025-01-01T11:00:00Z",
        "amount": 0.04,
        "quality": "reconstructed_hourly"
      }
    ]
  }
}
```

Use reconstructed_meter for direct readings and reconstructed_hourly for unambiguous statistics. Both leave cost and allocation unknown. For an original CSV row that has rolled out of the list, use restored_export and supply cost as the original numeric value or null. Use timezone-aware dates. The batch limit is 1,000 intervals.

Review additions and m3 before sending the same request with a new ID and apply set to true. The operation rejects conflicts and overlaps, validates capacity and skips identical rows. Check the exported CSV and repeat the preview to verify zero additions. Recovered rows do not count as measured model coverage. This operation is separate from reconstruct, which replaces daily model data. Normal retention applies as new readings arrive.
