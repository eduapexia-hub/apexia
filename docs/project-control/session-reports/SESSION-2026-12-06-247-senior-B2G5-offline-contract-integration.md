# Senior Session 247 — B2G-5 offline contract integration (2026-12-06)

**Role:** Sole Senior Project Controller / Developer  
**Task:** Continue B2G-5 after Session 246; harden identity and snapshot contracts, add offline batch/recovery and human-review lifecycle models, run exact-branch acceptance and synchronize handover records.

## Bootstrap and branch evidence

Continued from Session 246. Branch: `senior/b2g-1-data-foundation-2026-12-01`; PR #15 remains **OPEN / DRAFT / UNMERGED**. The final verified branch head after the acceptance workflow's generated-output commit is `7a84a2a12c317e074977495ec3c86be061c2669f`. The tested code/workflow candidate was `55f535642b3e2f1a36b3d07e8b1d96417a91d220`; workflow-generated output commit `7a84a2a...` follows it.

## Implementation

### B2G-5.2 — identity, provenance and completeness

Hardened `app/jobs/_watch/identity_contract.py` and `app/jobs/_tests/m5/test_identity_contract.py`:
- Registry-key + normalized host source identity; rejects URL paths, credentials and ports in the host field.
- Conservative HTTP(S) URL canonicalization; preserves query semantics and non-default ports, handles IPv4/IPv6 and IDNA hostnames, strips fragments and default ports.
- Source-scoped detail URL/listing-key item identity; title/date fallback is explicitly `provisional`.
- Deterministic JSON revision and capture-observation hashes.
- Strict complete/incomplete poll-state validation; rejects unknown states, contradictory item counts and booleans as counts. Empty FETCH_ERROR/BLOCKED states remain valid incomplete polls, never COMPLETE_EMPTY.

### B2G-5.4 — snapshot diff

Hardened `snapshot_diff.py` and fixtures:
- Unknown current **or previous** poll states now fail closed.
- A prior item set cannot exist without a prior poll state.
- Incomplete current polls emit no item events; an incomplete previous poll followed by a complete poll establishes a fresh baseline.
- Duplicate/invalid complete entries and COMPLETE_ITEMS/COMPLETE_EMPTY count contradictions are rejected.
- Missing-from-complete remains a review candidate only; no deletion, withdrawal or publication is inferred.

### B2G-5.5 — batch manifest and recovery prototype

Added `app/jobs/_watch/batch_manifest.py` and `app/jobs/_tests/m5/test_batch_manifest.py`:
- Stable source+poll idempotency key, deterministic sorted record digest and manifest.
- Only complete polls may be staged; duplicate item identity and manifest/count/digest mismatches fail closed.
- Private PREPARED staging is invisible to readers; one explicit commit is the in-memory visibility point.
- Idempotent replay, conflicting reuse rejection, injected pre-commit crash and recovery are covered.
- Empty complete polls can be recorded as explicit empty manifests.

**Qualification:** this is an in-memory protocol simulation, not a database transaction, Supabase adapter, cross-process lock, or proof of production atomicity. Live persistence remains blocked.

### B2G-5.6 — human review lifecycle prototype

Added `app/jobs/_watch/review_lifecycle.py` and `app/jobs/_tests/m5/test_review_lifecycle.py`:
- Explicit discovered → review → approval/rejection → publication path.
- Publication requires a prior recorded human approval and an explicit publish transition.
- Correction review requires a distinct proposed revision and approval before republishing.
- Withdrawal and supersession require explicit review and evidence; supersession retains the reviewed replacement candidate in the audit event.
- Every transition requires actor, reason and timestamp; approval/terminal decisions require an evidence reference; terminal withdrawal/supersession cannot reopen.

**Qualification:** this is a pure in-memory state machine. Authentication, durable audit storage, reviewer separation, publication API/UI and source evidence resolution remain unimplemented.

### Workflow integration

Updated `.github/workflows/b2g42-acceptance.yml` so the existing offline Python gate runs transport-policy, snapshot-diff, identity, batch-manifest and review-lifecycle suites together.

## Exact acceptance evidence

- Actions run **47571371947** (run 59), triggered for tested code/workflow SHA `55f535642b3e2f1a36b3d07e8b1d96417a91d220`: **SUCCESS**.
- Offline Python suite: **37/37 tests PASS** (transport policy, snapshot diff, identity/completeness, batch manifest/recovery, review lifecycle).
- Full existing acceptance job also passed: dependency install, syntax, B2G-2 design tokens, B2G-4.2 regression, component/M2B and layout regressions, Life Engine, frozen snapshot manifest, Jobs→Life generation, B2G-4.3/4.4/4.5/4.6 contracts, domain/accessibility, vacancy/feed, route/sitemap/internal-link checks, frozen canonical-input parity and `git diff --check`.
- The final generated-output commit succeeded: `7a84a2a12c317e074977495ec3c86be061c2669f`; three generated Life Engine files were updated. No force-push. This resolves the prior Session 244 non-fast-forward push failure for this acceptance sequence; repeated-run determinism is not independently established.
- Artifact ID: `15953593006` (Actions run 47571371947).

Earlier successful full workflow runs: `47570981167` on identity/diff hardening candidate `811388ca...` (generated output commit `271106c...`); `47571158454` on batch-manifest candidate `439e81c...` (generated output commit `9f07f66...`). The final 37-test run supersedes these as the latest combined acceptance evidence.

## Status and unresolved boundaries

| Sub-milestone | Session 247 status |
|---|---|
| 5.1 Scope/architecture | IN PROGRESS; owner scope direction unresolved; scheduled runtime BLOCKED |
| 5.2 Identity/provenance/completeness | OFFLINE CONTRACT IMPLEMENTED; 37-test combined suite PASS |
| 5.3 Secure transport | Policy prototype only; real connection-bound transport/SSRF defence NOT implemented |
| 5.4 Snapshot diff | Hardened offline prototype; tests PASS; integration/review workflow open |
| 5.5 Batch manifest/atomicity/recovery | Offline in-memory prototype; tests PASS; live persistence atomicity NOT PROVEN |
| 5.6 Review/correction/supersession/publication | Offline state-machine prototype; tests PASS; no auth/storage/publishing integration |
| 5.7 Security/zero-cost feasibility | BLOCKED / NOT ESTABLISHED |
| 5.8 End-to-end integration/seal | NOT STARTED |

M5 v2 continues to place scheduling/Worker/Cron in M6/M7; B2G-0 Tier 1 runtime is a proposal, not implementation authorization. Continue offline-only work until scope direction and security, atomicity and zero-cost gates are resolved. No network source fetching, Worker/Cron, live database/schema/write, secrets, deployment, paid resource or billing action occurred. PR #15 remains OPEN/DRAFT/UNMERGED. B2G-4 remains owner-accepted SEALED WITH QUALIFICATIONS; all five qualifications retained. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 remains NOT ACCEPTED; G6/M6 not started.

## Next senior actions

1. Continue B2G-5.3 as an offline transport threat/policy design only; do not claim the helper enforces DNS pinning or peer validation.
2. Extend 5.5 offline failure/recovery coverage for concurrent duplicate prepare, conflicting retries, interrupted recovery and manifest tampering; keep it explicitly simulation-only.
3. Extend 5.6 audit/event consistency and source-evidence linkage; no auto-publish or source-triggered withdrawal.
4. Complete a quantified 5.7 workload/quota matrix from published free-tier limits while leaving account-specific headroom NOT ESTABLISHED unless owner-accessible evidence supports it.
5. Build 5.8 exact-SHA offline integration after the above; do not seal G5 without every gate, control-centre evidence and explicit owner acceptance.
6. Verify live PR head before the next edit; keep PR draft/unmerged and preserve the zero-cost boundary.

---
End Session 247.


## Session 247 addendum — B2G-5.7 documentary feasibility review

Created `docs/b2g/B2G-5.7_ZERO_COST_CAPACITY_AND_WORKLOAD_MATRIX_2026-12-06.md` from current official Cloudflare, Supabase and GitHub docs. It records published free-tier ceilings, distinct Apexia source denominators, workload formulas and the owner-accessible evidence needed before runtime. **5.7 remains BLOCKED / NOT ESTABLISHED** because current account usage/headroom, source fetch frequency/pagination/retries, payload/retention and applicable Supabase egress meter are not established. No account access, setting change, billing, provisioning, network polling or runtime action.


## Final control-centre verification

After synchronizing the B2G-5 plan, current state, blockers, acceptance gates, evidence index, session log, archive index and work register, the latest verified branch head is `cb8bbe6c24f8b851ffe92970aa46aa4f22f6425b` (control-record-only commit after tested candidate and generated-output commit). PR #15 was rechecked **OPEN / DRAFT / UNMERGED**. No merge/close/deploy action.
