# Senior Session 252 — batch-ledger API boundary hardening (2026-12-06)

**Scope:** Continue the B2G-5.5 recovery/persistence-boundary review after Session 251. Add offline fail-closed validation for public batch-ledger operation arguments and adversarial regressions. No live persistence or runtime integration.

## Recovered state and constraints

- Read the complete Library operating agreement `ApexJobMasterGPT.md`.
- Recovered B2G-5 delivery plan, current-state register, session archive and Session 251 report from the canonical GitHub repository.
- B2G-4 OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS; all five qualifications remain.
- B2G-5 remains IN PROGRESS; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; G6/M6 NOT STARTED.
- PR #15 remains OPEN / DRAFT / UNMERGED.
- Preserve strict zero-cost boundaries; no live source requests, DNS/socket/HTTP, Worker/Cron, DB/schema/SQL/migration/write, secrets, deployment, billing or paid resources.

## Independent review finding

The in-memory `InMemoryBatchLedger` public `commit()` and `batch_state()` methods used caller-supplied lookup keys directly against dictionaries. Malformed/unhashable values could escape as raw Python `TypeError` rather than the contract's domain-specific `BatchError`. The recovery fault-injection parameter and pre-visibility crash flag were also not type-validated.

## Changes made

- Added a shared stable-string batch-ID validator.
- `commit()` and `batch_state()` now reject empty, padded, non-string and unhashable identifiers before dictionary lookup.
- `recover(fail_before_batch_id=...)` validates the optional injected interruption key.
- `commit(..., fail_before_visibility=...)` requires a strict boolean flag.
- Added adversarial tests covering malformed keys, recovery injection and invalid crash flags; tests verify the prepared batch remains invisible after rejected calls.

Files:
- `app/jobs/_watch/batch_manifest.py`
- `app/jobs/_tests/m5/test_batch_manifest.py`

Code commit: `f2120129f54d1c2d846c849c4c7b27d42589472c`
Test commit / current exact PR head at report creation: `88deeb2111ca65832f079fe5b2693c0550307f91`
Starting known successful generated-output head: `dc66e9a65fec5ab5bad2ef1ac21ad165ff06f48f`

## Validation

- Source retrieved from the exact PR branch before editing; GitHub content blob SHAs were verified for both files.
- No local Python runtime is available through the GitHub source connector; container checkout/network access was not used.
- Actions run lookup for push event at test commit `88deeb2111ca65832f079fe5b2693c0550307f91` returned no workflow runs at the time of checking.
- **New tests: NOT YET RUN / NOT VERIFIED.** Prior Session 251 75/75 and run 98 acceptance do not validate this new patch.
- Full diff, exact-head Actions run, generated output and workflow result remain required before acceptance.

## Current gates and next action

B2G-5.5 remains offline model/test work; real DB transaction, durable batch visibility, partial-write quarantine and recovery semantics remain unproven. B2G-5.1 scope direction, B2G-5.3 actual transport security, B2G-5.6 authentication/durable audit/publishing and B2G-5.7 account/workload headroom remain blockers. B2G-5.8 is not sealed.

**Next:** verify the Actions run on exact head `88deeb2111ca65832f079fe5b2693c0550307f91`; inspect Python test logs and the full acceptance workflow, repair any failure, then continue the independent review of durable batch commit/replay and source-to-review integration. Do not infer production safety or milestone acceptance from offline tests.
