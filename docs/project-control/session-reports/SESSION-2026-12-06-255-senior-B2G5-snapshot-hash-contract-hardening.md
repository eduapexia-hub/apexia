# Senior Session 255 — B2G-5 snapshot hash contract hardening (2026-12-06)

## Relay and scope
Continued offline source-to-review integration audit after Session 254. B2G-5 remains IN PROGRESS. B2G-4 owner-accepted/sealed with qualifications; B2F G-11 deferred/open/not sealed; M5 not accepted; G6/M6 not started. PR #15 remains open/draft/unmerged. No live source transport, Worker/Cron, DB/schema/write, secrets, deployment, billing, paid resources, merge or force-push.

## Defect and implementation
Snapshot diff accepted any nonempty string as a `card_sha256`, including malformed values such as `h1`. These values can incorrectly participate in changed/unchanged decisions and be carried into batch/review records despite the contract representing content hashes as SHA-256. Hardened the complete-snapshot entry validator to require exactly 64 lowercase hexadecimal characters. Updated test fixtures to use real deterministic SHA-256 digests and added a malformed-hash rejection case.

## Exact candidate and Actions status
- Policy implementation commit: `07e009942e509c5b48e45d2e514134f32ad568f0`
- Test commit / exact candidate: `81ac4a370ce7e355575247a2f38d9d193d89164e`
- Actions run `47628509444` (run 105) was queued/in progress when this report was created. Do not mark tests PASS until exact run completes and logs are inspected.
- A preceding run for the implementation-only SHA was cancelled by workflow concurrency; run 105 is the candidate with the test update.

## Existing blockers
Strict snapshot hash syntax is an offline data contract only; it does not prove identity semantics or real fetch security. Authentication, durable evidence/audit, publication integration, whole-batch DB atomicity, scope hierarchy, actual transport and account-specific zero-cost headroom remain open. No B2G-5 seal.
