# Senior Session 243 — B2G-5 pure snapshot-diff engine prototype

**Date:** 2026-12-06  
**Disposition:** PURE OFFLINE DIFF ENGINE AND FIXTURES COMMITTED; TEST EXECUTION NOT RUN.

## Recovered state and scope
Continued from Sessions 241–242 and the full ApexjobmasterGPT.md operating agreement. B2G-4 remains owner-accepted/sealed with qualifications; B2F G-11 deferred/open/not sealed; M5 not accepted; PR #15 draft/unmerged. Worker/Cron scope conflict unresolved and free-tier/account headroom NOT ESTABLISHED.

## Implementation
- Added `app/jobs/_watch/snapshot_diff.py`: explicit complete/incomplete poll state handling; deterministic identity/hash comparison; baseline, unchanged, changed candidate, first-seen candidate and missing-from-complete candidate events; duplicate/invalid identity and state/item consistency rejection.
- Added `app/jobs/_tests/m5/test_snapshot_diff.py`: baseline, all item transition types, incomplete current and previous snapshots, duplicate/invalid keys, empty-state mismatch and unknown-state tests.
- Updated B2G-5 architecture with implementation scope and limitations.

## Commits
- Engine: `71ff8a0719819cbebff3758f66eb28ea97bb3f53`
- Initial tests: `2b9e631f22c10c9bec327eed11e9929db5783c98`
- Test fixture correction: `816142205ca3ae00086b1a07ff3b44ac9474aff9`
- Architecture update: `d5d89e3ad8f6fedc5abafbe2edd5cc8797107583`

## Limitations / validation
- Tests NOT RUN; GitHub connector can author and fetch source but did not execute Python.
- This is a pure comparison function over caller-supplied identity/hash items; it does not establish source completeness, resolve item identity, persist history, or write observation events.
- A missing item in a complete snapshot is a candidate only, never automatic withdrawal/deletion. Incomplete polls produce no disappearance events.
- No network, database/schema/write, secrets, Worker/Cron, deployment, Actions dispatch, billing or paid resource touched; no junior or independent review.

## Next
1. Run combined exact-candidate tests: `python -m unittest app.jobs._tests.m5.test_snapshot_diff app.jobs._tests.m5.test_transport_policy -v`.
2. Inspect exact branch diff, fix defects and extend failure/retry fixtures as needed.
3. Reconcile B2G-0 scheduling vs M5 v2/M6 scope and define measured free-tier workload/account headroom before any runtime proposal.
4. Continue identity mapping and transactional batch/recovery design; keep live implementation blocked.
