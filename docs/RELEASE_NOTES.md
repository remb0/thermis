# v0.6.0-beta.15

- Increase local gas interval retention from 20,000 to 50,000 on both load and update. Other histories keep their own retention limits.
- Add an administrator-only preview and append operation for gas history. Reject conflicts, overlapping intervals and batches that would evict records. Repeated imports skip identical rows.
- Keep reconstructed consumption separate from measured training coverage. Existing model days, tariffs and heating permissions are not replaced by the import.
