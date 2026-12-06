# Senior Session 256 — B2G-5 batch revision hash contract hardening (2026-12-06)

## Scope and relay
Continued B2G-5.4/5.5 offline integration hardening after Session 255. No production/runtime scope. PR #15 remains OPEN/DRAFT/UNMERGED. B2G-4 accepted/sealed with qualifications; B2F G-11 deferred; M5 not accepted; G6/M6 not started. No live transport, Worker/Cron, DB/schema/write, secrets, deployment, billing, paid service, merge or force-push.

## Finding and patch
Snapshot diff now checks canonical lowercase SHA-256, but the batch manifest builder still accepted arbitrary nonempty `revision_hash` values (e.g. `rev-1`). This meant malformed revision IDs could be staged and committed in the offline ledger despite the hash contract in adjacent modules.

Hardened `batch_manifest._validated_records` to require exactly 64 lowercase hexadecimal characters for every revision hash. Updated test fixtures to deterministic SHA-256 values and added malformed-value cases (short, uppercase, whitespace, non-hex) while preserving idempotency/conflict coverage.

## Exact candidate / workflow
- Implementation commit: `946702647df1ab8aaeb652710f0c7ea857ab4400`
- Test commit / exact candidate: `37189e4491dd8bb0781daac8e6f96967a5576eb6`
- Actions run `47628914840` (run 107) is IN_PROGRESS at report creation; exact result pending.
- Prior implementation-only run 106 was cancelled by concurrency. Run 107 is attached to the test commit. Do not mark PASS until run completion and log inspection.

## Sub-milestone disposition
B2G-5.4/5.5 offline model hardening continues; no live DB transaction proof. The batch ledger remains an in-memory simulation, not durable atomic persistence. Reader visibility, real transactional implementation, recovery persistence, authenticated review and owner acceptance remain open. B2G-5 is not sealed.

## Next
Poll run 107, update exact test evidence/control records, continue integration audit for hash-contract consistency and offline source→snapshot→manifest→review lifecycle. Keep production boundaries intact.
