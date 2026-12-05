# B2G-5 Watchdog Tier 1 — Sub-milestone Delivery Plan

**Status:** IN PROGRESS — architecture, offline contracts and test prototypes only; runtime implementation BLOCKED until scope/security/zero-cost gates are resolved.  
**Entry:** B2G-4 OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS (Session 239); all five qualifications remain.  
**Purpose:** provide dependency-aware work packages for a new senior session to resume from GitHub.

## Scope and invariants

Reuse existing `app/jobs/_watch/` and M5 contracts; do not build duplicate readers or silently redefine canonical data. An incomplete, blocked, malformed, timed-out or unsuccessful poll must never be treated as an empty complete snapshot or imply notice deletion/withdrawal. Missing from a *complete* snapshot is a review candidate only. No automatic public publication.

Runtime blockers: B2G-0 Worker/Cron Tier 1 proposal conflicts with M5 v2 M6/M7 scheduling boundary; current Supabase adapter uses separate REST requests without whole-batch atomicity proof; free-tier account/workload headroom NOT ESTABLISHED; offline transport helper is not a real HTTP client or production SSRF defense. No live DB/schema/write, secrets, Worker/Cron, network crawling, deployment or paid resources without separate explicit owner approval.

## Ordered sub-milestones

| ID | Name | Status | Dependencies | Output / exit gate |
|---|---|---|---|---|
| **B2G-5.1** | Scope, source inventory and architecture reconciliation | IN PROGRESS / runtime BLOCKED | B2G-4 seal; B2G-5 entry | Reconcile B2G-0 vs M5 v2/M6/M7 scheduling; map existing watchers/readers/capture/persistence/tests; record Tier 1 scope, non-goals and owner decision before scheduled runtime. |
| **B2G-5.2** | Stable source/item identity, provenance and poll-completeness contract | PLANNED; offline work allowed | 5.1 contract direction | Deterministic source/item/revision/capture IDs; canonical URL rules; content hashes; COMPLETE_ITEMS, COMPLETE_EMPTY, INCOMPLETE, BLOCKED, FAILED states; provenance/event contract; duplicate/URL change/correction/same-content/uncertain-identity fixtures. |
| **B2G-5.3** | Secure bounded source transport | POLICY PROTOTYPE ONLY; NOT PRODUCTION SAFE | 5.1–5.2 | Actual client with HTTPS/exact allowlist, redirect revalidation, DNS resolve+pin and peer validation against private/reserved ranges and rebinding, timeouts, streamed/decompressed size caps, MIME, TLS/proxy, robots/rate and credential-destination isolation. Adversarial tests include redirect chains, DNS rebinding, IPv4/IPv6 special ranges, oversized/chunked/compressed bodies and hostile headers. Current `transport_policy.py` alone does not pass. |
| **B2G-5.4** | Deterministic snapshot diff and candidate event generation | OFFLINE PROTOTYPE + TEST PASS; integration open | 5.2 | Baseline, unchanged, changed, first-seen and missing-from-complete candidates; incomplete poll produces no item events; first complete after incomplete establishes baseline; duplicate/invalid identity fails closed. Exact SHA tests. Missing never means deletion. |
| **B2G-5.5** | Batch manifest, persistence atomicity, idempotency and recovery | PLANNED / LIVE WRITE BLOCKED | 5.2–5.4; scope gate 5.1 | Whole-poll commit visibility, append-only observations, idempotent retry keys, staged/committed manifests, transaction or safe commit protocol, partial-write quarantine, crash/replay/rollback and concurrent poll semantics. Offline adapter/failure-injection proof. No live schema/write without approved plan. |
| **B2G-5.6** | Human review, correction/supersession and publication lifecycle | PLANNED | 5.2, 5.4, 5.5 | State machine discovered→candidate→reviewed→approved/rejected→published; reviewer/time/reason, evidence, correction/supersession/withdrawal review, audit and duplicate prevention. No auto-publish/delete; safely render untrusted source text. |
| **B2G-5.7** | Security, operational and zero-cost feasibility | BLOCKED / NOT ESTABLISHED | 5.1–5.6 design | Threat review and workload matrix (sources/polls/items/bytes/CPU/subrequests/storage/egress/retention/retries); verify official free tiers and account headroom without provisioning/billing. If infeasible, propose an owner-compliant alternative. |
| **B2G-5.8** | End-to-end offline integration, exact-SHA acceptance and qualified seal | NOT STARTED | Prior gates and any required approvals | Integration tests for completeness, transport, diff, idempotency, recovery, review/publication, provenance and stale/withdrawn semantics; full regressions on exact SHA; complete diff/protected-input check; bounded review; control-centre update and explicit owner acceptance. |

## Existing evidence

- Session 241: source-level architecture/security review and transport, identity/diff, review/publication, batch recovery contracts; static review only.
- Session 242: `app/jobs/_watch/transport_policy.py` and adversarial fixtures; policy helper only, no actual transport. Commits `813ee01...`, `f7000e...`, `f7e222d...`.
- Session 243: `app/jobs/_watch/snapshot_diff.py` and fixtures; incomplete polls fail closed; missing-from-complete is candidate only. Commits `71ff8a0...`, `2b9e631...`, `8161422...`.
- Session 244: workflow Python unittest integration `18ef99a...`; Actions run `47567825180` Python tests PASS and validation steps through generated output passed; overall failed only final generated-output push non-fast-forward. Artifact `15953091620`. Three Life Engine generated files differed in runner; remote outputs not updated. Never force-push; reconcile current head/build date/determinism first.
- PR #15 at Session 245 bootstrap: OPEN/DRAFT/UNMERGED; head `cdd92e5439d471f525b8b439a3c65d03d48a6fa6`.

## Next-session handover

Read `ApexJobMasterGPT.md`, control-centre README/current state/roadmap/work register/decisions/blockers/evidence/acceptance, this plan, architecture review and latest report. Verify live PR #15 head/branch before editing.

**Next:** finish B2G-5.1 reconciliation/decision memo; proceed with offline 5.2 identity/completeness contract and 5.4 fixture refinement. Reconcile Session 244 generated-output drift before workflow rerun/push. No live runtime, persistence, Worker/Cron or source network fetch while blockers remain.

## Global acceptance

No incomplete poll can infer deletion/withdrawal; source content is untrusted; identity/provenance is reproducible; whole batch atomic or tested recovery/visibility protocol; human approval before publication/correction/withdrawal; free-tier feasibility demonstrated rather than assumed; exact SHA/full diff/tests/review/control records and owner acceptance recorded. B2G-5 seal does not imply M5 acceptance or authorize M6.


## Session 246 — B2G-5.1 reconciliation checkpoint

Scope hierarchy and source inventory are recorded in `docs/b2g/B2G-5.1_SCOPE_HIERARCHY_RECONCILIATION_2026-12-06.md`. Existing M5 v2 explicitly places scheduling/Worker/Cron in M6/M7, while B2G-0 describes Tier 1 runtime as a proposal and forbids runtime resource changes under its own adoption. Recommendation: continue offline reusable contracts/prototypes under B2G-5; do not silently activate scheduled runtime. This is not an owner-approved scope amendment. **5.1 remains IN PROGRESS / runtime BLOCKED pending owner direction.** Offline 5.2/5.4 work may proceed. No tests or runtime executed in Session 246.
