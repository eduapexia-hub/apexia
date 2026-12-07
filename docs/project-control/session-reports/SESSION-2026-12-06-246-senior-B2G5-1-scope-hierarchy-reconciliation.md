# Senior Session 246 — B2G-5.1 scope hierarchy reconciliation (2026-12-06)

**Role:** Sole Senior Project Controller / Developer  
**Task:** Resume after Session 245; verify repository continuity, reconcile B2G-5.1 scope and architecture boundary, record findings.

## Bootstrap

Read Library `ApexJobMasterGPT.md` in full and followed its senior operating loop. Recovered Session 245 report, B2G-5 delivery plan, current state, roadmap/control records, B2G-5 architecture review, B2G-0 adoption/reconciliation, M5 v2 baseline, persistence proposal and decision history.

Verified live PR #15 metadata: OPEN / DRAFT / UNMERGED; base `senior/b2g-0-blueprint-reconciliation-2026-12-01`; head branch `senior/b2g-1-data-foundation-2026-12-01`; starting head `0e5fbad348f026791a2a4e8c3784d2fb4b9d8123`. Session 245 commit and its eight-gate plan/control-centre diff were retrieved from GitHub and confirmed.

## Findings

- M5 v2 baseline says M5 is the reader workstream and expressly places scheduling/runtime/Worker/Cron outside M5 in M6/M7; older M5 Worker/Cron wording is marked superseded.
- B2G-0 adopts the Jobs product blueprint and describes Tier 1 Worker/Cron + diff + append-only store + publication gate as a proposal; it also prohibits runtime/resources/schema/write changes under B2G-0 and requires mapping existing watcher/persistence first.
- M5 Stage 1/2 persistence approval is isolated validation-project scope only; it does not authorize production schema/write or scheduling/lifecycle/publication.
- Existing `app/jobs/_watch/` includes contract, capture, family reader, discovery, table/WordPress/custom readers, capture probes and persistence. Reuse is required; no duplicate reader stack.
- `persistence.py` sequentially issues REST requests; per-key readback/retry does not prove atomic whole-poll persistence. Existing source capture safeguards are uneven; policy helper is not actual connection-bound transport or production SSRF defense.
- Free-tier published quotas and account-specific workload headroom remain NOT ESTABLISHED. No account provisioning or billing verification was done.

## Change

Created `docs/b2g/B2G-5.1_SCOPE_HIERARCHY_RECONCILIATION_2026-12-06.md`, detailing authority hierarchy, source inventory, safe interim scope, proposed dependency interpretation, and the unresolved owner choice. Linked it in `docs/b2g/B2G-5_SUBMILESTONE_DELIVERY_PLAN.md`.

**Recommendation:** keep B2G-5 under M5 offline/design/contracts/prototypes only; scheduled Worker/Cron remains M6/M7 unless the owner explicitly amends the scope hierarchy. This is a recommendation, not owner approval or runtime authorization. B2G-5.1 remains IN PROGRESS / runtime BLOCKED pending direction. Continue safe offline B2G-5.2/5.4 work.

## Offline implementation added

Added `app/jobs/_watch/identity_contract.py` with conservative URL canonicalization, registry-key+host source IDs, source-scoped detail-URL/listing-key item IDs, explicit provisional title/date fallback quality, JSON revision hashes, capture-observation IDs and strict complete/incomplete poll validation. Added `app/jobs/_tests/m5/test_identity_contract.py` covering determinism, query preservation, source separation, weak identity disclosure, payload hashing, capture timestamp/hash, and malformed/incomplete poll states. Updated `.github/workflows/b2g42-acceptance.yml` so its existing Python offline test step includes this new suite alongside transport-policy and snapshot-diff tests.

## Tests and limitations

GitHub Actions run **47570362874 (run 45)** was observed QUEUED for push commit `f8609902b8a68af2c56fcd67ae545345ac712430`; it had not completed at the last check. Therefore the new identity tests are **NOT YET CONFIRMED PASS**. No local runtime tests, network fetching, Worker/Cron, DB/schema/write, secrets, deployment, paid resource or billing action was performed in this session. No runtime acceptance claim. Session 244 Actions run 47567825180 remains historical evidence: offline Python tests and checks through generated output passed; final push failed non-fast-forward; three Life output files differed in runner; remote generated output unchanged. Do not force-push; reconcile before any rerun/push.

## Status and boundaries

B2G-4 remains OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS, all five qualifications retained. B2G-5 IN PROGRESS. B2F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED. G6/M6 not started. PR #15 remains OPEN/DRAFT/UNMERGED at bootstrap. No main/production/canonical data/DB/schema/secret/deploy/merge mutation.

## Next action

Proceed with offline B2G-5.2 stable identity/provenance/poll-completeness contract and adversarial fixtures, plus 5.4 integration refinement. Keep runtime blocked until scope, security, atomicity and zero-cost gates are resolved and any necessary owner approval recorded. Reconcile Session 244 generated-output drift before workflow rerun/push.

---
End Session 246.


## Acceptance workflow failure and correction — exact evidence

Actions run `47570362874` / run 45 on commit `f8609902b8a68af2c56fcd67ae545345ac712430` completed **FAIL** at the new combined offline Python unittest step. Existing transport-policy and snapshot-diff cases passed; identity suite had one failure: test expected `FETCH_ERROR` with zero items to raise, but zero items is a valid incomplete/error poll state and should be recorded as failed, not converted into a complete-empty state. This was a fixture expectation defect, not a contract code defect. Corrected `test_identity_contract.py` to accept empty `FETCH_ERROR`/`BLOCKED_ROBOTS` states and keep malformed state/item combinations rejected; correction commit `8ed6721d0722e1eeaab74f311872a6b7322c3f56`. A new Actions run for that exact commit was not returned at last lookup; rerun/test confirmation remains pending. Do not claim suite PASS yet.

Latest verified PR #15 head at this report update: `8ed6721d0722e1eeaab74f311872a6b7322c3f56`; OPEN/DRAFT/UNMERGED. No generated-output or production changes claimed.


## Session 247 follow-up — corrected exact acceptance evidence

The corrected identity contract and subsequent 5.5/5.6 offline suites were validated in Actions run `47571371947` on candidate `55f535642b3e2f1a36b3d07e8b1d96417a91d220`: 37/37 Python tests PASS and the complete acceptance workflow PASS. This supersedes the Session 246 report's last-known pending rerun note. Final generated-output commit `7a84a2a12c317e074977495ec3c86be061c2669f`. See Session 247 report for exact scope and limitations.
