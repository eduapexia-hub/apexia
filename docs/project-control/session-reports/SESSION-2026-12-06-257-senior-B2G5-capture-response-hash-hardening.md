# Senior Session 257 — B2G-5 capture response hash contract hardening (2026-12-06)

## Scope
Continued offline identity/provenance contract completion. PR #15 remains OPEN/DRAFT/UNMERGED. No live runtime, source transport, Worker/Cron, DB/schema/write, secrets, deployment, billing, paid service, merge or force-push. B2G-5 remains open.

## Finding and patch
`capture_identity_from_record` checked the existing M5 capture record body digest as canonical lowercase SHA-256, but the lower-level public `capture_identity` helper only required a nonempty string. Direct callers could thus create observation identities with malformed response digest values and bypass the record adapter's stricter validation.

Hardened `capture_identity` to require exactly 64 lowercase hexadecimal characters. Updated tests to use deterministic SHA-256 body digests, preserve timestamp/digest identity distinctions, and reject malformed digest strings.

## Exact candidate and workflow
- Implementation commit: `1f96b99cd31a9735c6672fb826245fd67f07b402`
- Test commit / candidate: `b673766edd51b823ceeba2acb3dfd2a288bdfbab`
- Actions run `47629021062` (run 109) was pending at report creation. Exact test result not yet confirmed; wait for completion/log review before PASS disposition.

## Current sub-milestone state
Offline source/capture identity, snapshot hash, batch revision hash and review revision binding are becoming consistently SHA-256 typed. These are still deterministic offline primitives, not trusted source validation or durable review. B2G-5.4/5.5 remain offline-model/test scope; live DB atomicity and reader visibility are unproven. B2G-5.6 auth/durable audit/publication integration and zero-cost runtime feasibility remain blockers.

## Next
Poll run 109, update records with exact result, continue source-to-manifest/review integration review and close only offline deliverables with explicitly recorded limitations.
