## Session 260 — owner-approved B2G-5 qualified seal (2026-12-06)

**Owner decision:** Option A approved; D-B2G-019 recorded. B2G-5 is **OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS** for offline-only contracts, prototypes, tests and feasibility documentation. Scheduled Worker/Cron/network runtime is explicitly excluded and remains under the M5 v2 M6/M7 boundary.

| ID | Final disposition |
|---|---|
| 5.1 Scope/source inventory/architecture | **CLOSED — OWNER-APPROVED OFFLINE-ONLY BOUNDARY** |
| 5.2 Identity/provenance/completeness | **PASS — OFFLINE CONTRACT** |
| 5.3 Secure source transport | **QUALIFIED — POLICY/THREAT MODEL ONLY; NOT PRODUCTION SAFE** |
| 5.4 Snapshot diff/candidate events | **PASS — OFFLINE CONTRACT** |
| 5.5 Batch manifest/idempotency/recovery | **QUALIFIED — OFFLINE MODEL; LIVE DB ATOMICITY/RECOVERY UNPROVEN** |
| 5.6 Review/correction/publication lifecycle | **QUALIFIED — OFFLINE MODEL; AUTH/DURABLE AUDIT/PUBLISH INTEGRATION ABSENT** |
| 5.7 Security/zero-cost feasibility | **QUALIFIED — PUBLISHED LIMITS MATRIX; ACCOUNT/WORKLOAD HEADROOM NOT ESTABLISHED** |
| 5.8 End-to-end integration/exact-head acceptance | **OWNER-ACCEPTED — SEALED WITH QUALIFICATIONS** |

Exact tested candidate `21ec9003344850449e4404916c446fd9609caae4`; Actions run 47633450799 / run 112 SUCCESS; 77/77 Python tests and configured full acceptance workflow PASS. The complete post-test diff was inspected: changes are limited to project-control/session documentation and the expected generated Life static outputs; no application source, canonical data or protected snapshot input changed. See Session 260 report and D-B2G-019.

Carry-forward qualifications: no production-safe transport; no live whole-batch DB atomicity/durable recovery; no actor authentication/durable audit/publication integration; account/workload headroom unverified; no scheduled runtime; no independent senior reviewer. No qualification is waived as a fact.

**Next:** B2G-6 Watchdog Tier 2 — walled-host and corroboration strategy (distinct from M6). Read-only inventory/design only; GitHub Actions remains prohibited unless the owner separately changes the budget stop. M5 remains NOT ACCEPTED; separate M6 remains CLOSED until explicit M5 owner acceptance. B2F G-11 remains deferred.

---

## Session 259 — latest exact-head sub-milestone status (2026-12-06)

Latest exact candidate `21ec9003344850449e4404916c446fd9609caae4`; GitHub Actions run 47633450799 / run 112 **SUCCESS**; 77/77 B2G-5 offline Python tests and configured full acceptance workflow PASS. Generated output `e392d16c78b32fd992b85df31c332db44a3fb42c`; artifact 15981016179 (SHA-256 `f10cd0662ba537e243bd3188051fd86ab6559f5a22547c3aed83bc96ca14bb0a`).

- **5.1:** scope reconciliation memo complete; owner direction still required. No scheduled runtime authority inferred.
- **5.2:** offline identity/provenance/completeness contract PASS.
- **5.3:** offline policy hardening + threat model recorded; NOT PRODUCTION SAFE; no real transport.
- **5.4:** deterministic snapshot diff prototype PASS; incomplete polls fail closed and missing is candidate-only.
- **5.5:** in-memory batch model and fake-REST partial-write/retry tests PASS; live whole-batch DB atomicity/durable recovery remain blocked.
- **5.6:** offline lifecycle PASS for canonical initial/correction SHA-256, no-op correction rejection, pending-state preservation and revision-bound approval/publication. Authentication, durable audit/evidence and publishing integration remain absent.
- **5.7:** published limits matrix recorded; owner account/workload headroom NOT ESTABLISHED.
- **5.8:** offline vertical slice PASS; broader integration, bounded review and owner acceptance remain open.

No source network polling, DNS/socket/HTTP, Worker/Cron, live DB/schema/write, secrets, deployment, billing, paid service or merge occurred. B2G-5 remains IN PROGRESS / OFFLINE-ONLY / NOT SEALED. B2F G-11 remains deferred; M5 is not accepted; B2G-6/M6 have not started.

**Next:** continue only offline work. Obtain the explicit owner choice in B2G-5.1 (offline-only G5 boundary versus an amended scheduled-runtime scope) before any runtime proposal or implementation. Do not start M6 before M5 owner acceptance.

---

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
| **B2G-5.2** | Stable source/item identity, provenance and poll-completeness contract | OFFLINE CONTRACT IMPLEMENTED; combined suite PASS | 5.1 contract direction | Deterministic source/item/revision/capture IDs; canonical URL rules; content hashes; COMPLETE_ITEMS, COMPLETE_EMPTY, INCOMPLETE, BLOCKED, FAILED states; provenance/event contract; duplicate/URL change/correction/same-content/uncertain-identity fixtures. |
| **B2G-5.3** | Secure bounded source transport | OFFLINE POLICY HARDENED + THREAT MODEL RECORDED; NOT PRODUCTION SAFE | 5.1–5.2 | Actual client with HTTPS/exact allowlist, redirect revalidation, DNS resolve+pin and peer validation against private/reserved ranges and rebinding, timeouts, streamed/decompressed size caps, MIME, TLS/proxy, robots/rate and credential-destination isolation. Adversarial tests include redirect chains, DNS rebinding, IPv4/IPv6 special ranges, oversized/chunked/compressed bodies and hostile headers. Current `transport_policy.py` alone does not pass. |
| **B2G-5.4** | Deterministic snapshot diff and candidate event generation | HARDENED OFFLINE PROTOTYPE; combined suite PASS; integration open | 5.2 | Baseline, unchanged, changed, first-seen and missing-from-complete candidates; incomplete poll produces no item events; first complete after incomplete establishes baseline; duplicate/invalid identity fails closed. Exact SHA tests. Missing never means deletion. |
| **B2G-5.5** | Batch manifest, persistence atomicity, idempotency and recovery | OFFLINE MODEL + FAKE-REST PARTIAL-WRITE/RETRY TESTS PASS; LIVE ATOMICITY BLOCKED | 5.2–5.4; scope gate 5.1 | Whole-poll commit visibility, append-only observations, idempotent retry keys, staged/committed manifests, transaction or safe commit protocol, partial-write quarantine, crash/replay/rollback and concurrent poll semantics. Offline adapter/failure-injection proof. No live schema/write without approved plan. |
| **B2G-5.6** | Human review, correction/supersession and publication lifecycle | OFFLINE MODEL PASS — CANONICAL INITIAL/CORRECTION SHA-256, NO-OP REJECTION + STATE PRESERVATION; RUN 112 77/77 PASS; auth/durable audit/publication integration OPEN | 5.2, 5.4, 5.5 | State machine discovered→candidate→reviewed→approved/rejected→published; reviewer/time/reason, evidence, correction/supersession/withdrawal review, audit and duplicate prevention. No auto-publish/delete; safely render untrusted source text. |
| **B2G-5.7** | Security, operational and zero-cost feasibility | PUBLISHED-LIMITS MATRIX RECORDED; ACCOUNT HEADROOM BLOCKED / NOT ESTABLISHED | 5.1–5.6 design | Threat review and workload matrix (sources/polls/items/bytes/CPU/subrequests/storage/egress/retention/retries); verify official free tiers and account headroom without provisioning/billing. If infeasible, propose an owner-compliant alternative. |
| **B2G-5.8** | End-to-end offline integration, exact-SHA acceptance and qualified seal | OFFLINE VERTICAL SLICE PASS — RUN 112 EXACT-SHA SUCCESS; BROADER INTEGRATION / BOUNDED REVIEW / OWNER ACCEPTANCE OPEN | Prior gates and any required approvals | Integration tests for completeness, transport, diff, idempotency, recovery, review/publication, provenance and stale/withdrawn semantics; full regressions on exact SHA; complete diff/protected-input check; bounded review; control-centre update and explicit owner acceptance. |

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


## Session 247 — offline contract integration and acceptance (2026-12-06)

- **5.2:** hardened source host/URL normalization (IPv4/IPv6/IDNA/default and non-default ports), strict registry/item identity inputs, explicit provisional fallback, revision/capture hashing and poll-count validation.
- **5.4:** unknown prior states and orphan prior item sets now fail closed; incomplete polls emit no events; complete-after-incomplete establishes a new baseline; missing remains candidate-only.
- **5.5:** added `app/jobs/_watch/batch_manifest.py` and failure/replay tests. Deterministic source+poll idempotency, content digest, invisible PREPARED staging, one in-memory commit visibility point, conflict rejection and pre-commit crash recovery. **Simulation only; no DB transaction or live atomicity proof.**
- **5.6:** added `review_lifecycle.py` and tests for explicit review/approval/publication, correction, withdrawal and supersession. Actor/reason/time/evidence required; no auto-publish. **Simulation only; no auth, durable audit or publishing integration.**
- Workflow Python suite expanded to five modules; Actions run **47571371947** on tested candidate `55f535642b3e2f1a36b3d07e8b1d96417a91d220` completed **SUCCESS**, 37/37 Python tests PASS and all full acceptance steps PASS. Generated output push succeeded at `7a84a2a12c317e074977495ec3c86be061c2669f`; artifact `15953593006`.
- Previous Session 244 non-fast-forward generated-output push blocker is resolved for this acceptance sequence; no force-push. Independent cross-run generated-output determinism remains unproven.
- PR #15 remains OPEN/DRAFT/UNMERGED. 5.1 scope direction unresolved; 5.3 transport policy only; 5.7 zero-cost/account headroom NOT ESTABLISHED; 5.8 not started. No network fetch, Worker/Cron, live DB/schema/write, secret, deployment, billing or paid resource.
- Full session report: `docs/project-control/session-reports/SESSION-2026-12-06-247-senior-B2G5-offline-contract-integration.md`.


### Session 247 — B2G-5.7 documentary capacity baseline

Created `docs/b2g/B2G-5.7_ZERO_COST_CAPACITY_AND_WORKLOAD_MATRIX_2026-12-06.md` using official Cloudflare, Supabase and GitHub published documentation. It records Workers Free request/CPU/subrequest/Cron ceilings; Supabase Free project/database/storage/function/egress/pause constraints; GitHub Actions public/private runner allowances; the distinct 268-authority/145-host/62-assignment denominators; workload formulas; and owner-accessible evidence required before any runtime proposal.

**Disposition unchanged:** 5.7 remains BLOCKED / NOT ESTABLISHED. Published limits are not owner account headroom; actual source pagination, polling cadence, retries, payload sizes, retention, existing usage and applicable egress meter remain unknown. No account access, usage query, setting change, provisioning, billing or runtime action occurred.


## Session 248 — offline transport, recovery and vertical-slice hardening (2026-12-06)

- **5.3:** hardened the offline transport policy helper against malformed/ambiguous host inputs, IP literals, non-IDNA canonical hosts, encoded authority, backslashes, path traversal and encoded separators; added redirect-loop, DNS input-shape, MIME/control-character and IDNA/default-port adversarial tests. Added the source transport threat model and explicit production enforcement gaps. **No DNS lookup, socket, peer pinning, HTTP client or real source request.**
- **5.5:** batch manifests now reject malformed metadata, boolean record counts, noncanonical IDs and malformed digests; ledger reads return defensive copies; recovery supports an injected interruption between prepared batches and retry. Tests cover metadata tampering, partial recovery and mutation isolation. Still an in-memory single-process simulation, not transaction or concurrency proof.
- **5.6:** audit timestamps now require ISO-8601 with explicit timezone; candidate identities must be nonempty and canonical; evidence reference types are checked. Tests cover invalid timestamps and evidence inputs.
- **5.8:** added app/jobs/_tests/m5/test_offline_pipeline.py to exercise identity → complete-snapshot baseline → batch prepare/commit → explicit human approval/publication, plus incomplete-poll no-event/no-batch behavior. Added this module to the existing acceptance workflow.
- Initial exact-SHA Actions run 47572584873 failed in the expanded 48-test suite: missing datetime import and empty candidate validation. Both defects were corrected. Intermediate run 47572697494 passed the Python gate but its generated-output push raced with control-record commits and failed non-fast-forward; no force-push. Final exact-SHA run 47572825137 on 30747f7ecdb753b28ff7d0a393a1c6a6fea4b120 completed SUCCESS: 50/50 Python tests, all full B2G-4.6 acceptance steps, and generated-output fast-forward push at b583a8c6a5e20ba7c35223ad2a2dad555f170d88. Artifact 15954822626.
- B2G-5.8 remains in progress; 5.3 remains policy-only; 5.5 simulation-only; 5.6 in-memory only; 5.7 account headroom unproven; 5.1 scope direction unresolved. PR #15 OPEN/DRAFT/UNMERGED. No runtime, network, live DB/schema/write, secrets, deployment, billing or paid resource.
- Threat model: docs/b2g/B2G-5.3_SOURCE_TRANSPORT_THREAT_MODEL_2026-12-06.md.
- Full session report: docs/project-control/session-reports/SESSION-2026-12-06-248-senior-B2G5-offline-transport-recovery-hardening.md.


### Session 248 final verification and handover

- Actions run `47572825137` SUCCESS; 50/50 offline Python tests; full B2G-4.6 acceptance PASS; generated-output push `b583a8c6a5e20ba7c35223ad2a2dad555f170d88`; artifact `15954822626`.
- Tested candidate SHA `30747f7ecdb753b28ff7d0a393a1c6a6fea4b120`; PR #15 live head after generated output `b583a8c6a5e20ba7c35223ad2a2dad555f170d88`.
- Session report and control-centre records synchronized; PR remains OPEN/DRAFT/UNMERGED.
- 5.8 has an offline vertical slice but is not sealed; 5.1 and 5.7 remain blocked; 5.3 is not production safe; 5.5/5.6 remain simulation-only.


### Session 248 addendum — recovery replay vertical slice exact acceptance

Extended the B2G-5.8 offline pipeline to inject a pre-visibility crash, verify PREPARED/no visible rows, recover, then verify idempotent prepare/commit before human review/publication. Final exact candidate `656a1a0eda6a5bfb8f35d49150cad5d596974f63`; Actions run `47573230257` / run 70 **SUCCESS**, 50/50 Python tests and full B2G-4.6 acceptance PASS. Generated-output commit `785a632d10f74b4f75aa9b75e1af5066405f96d4`; artifact `15953914632`. PR #15 remains OPEN/DRAFT/UNMERGED. Offline/in-memory only; no live transaction, transport, auth, publication API, Worker/Cron or account headroom proof.


### Session 248 addendum — capture provenance vertical slice exact acceptance

The B2G-5.8 offline pipeline now also validates complete/incomplete poll states and derives a deterministic capture identity from source ID, requested URL, timestamp and response hash; the capture ID is included in the committed record. FETCH_ERROR with a publishable item count is rejected. Exact candidate `bb6b9e8b157adfeb1e19a43fe1272a6886c3560c`; Actions run `47573556142` / run 71 **SUCCESS**, 50/50 Python tests and full B2G-4.6 acceptance PASS. Generated-output commit `e185fbc946b15e3c19ebc19649c72fd98a29b82d`; artifact `15954968070`. PR #15 remains OPEN/DRAFT/UNMERGED. Offline/in-memory only.


### Session 248 addendum — capture-linked review audit exact acceptance

Approval and correction-approval events in the offline vertical slice now reference the exact deterministic capture identity supporting the reviewed revision; assertions verify that the evidence reference is preserved in the audit event. Exact candidate `61e6bbaf704e2a02206dceac791e574476c26263`; Actions run `47573804016` / run 72 **SUCCESS**, 50/50 Python tests and full B2G-4.6 acceptance PASS. Generated-output commit `397c5e2607f7ca5900ed7fbc68d18bbf088af6e9`; artifact `15955028291`. This is still a pure in-memory model; evidence URIs do not prove durable evidence storage or reviewer authorization.


### Session 248 addendum — reuse existing M5 capture and Stage 1/2 contracts

Added capture_identity_from_record adapter for the existing source_capture record shape, requiring requested URL, capture timestamp and lowercase SHA-256 body digest. The vertical slice now builds/verifies a Stage 1 card with the existing contract, derives Stage 2 enrichment, uses the Stage 1 card revision hash in snapshot diff and batch staging, and links approval/correction evidence references to capture IDs. Existing test_source_capture suite added to the workflow.

Exact candidate `2a8a9102b11c5487e8b3c9dcaa0133410e756105`; Actions run `47574165059` / run 76 **SUCCESS**, 58/58 Python tests (including existing source_capture tests) and full B2G-4.6 acceptance PASS. Generated-output commit `8dc0a816cee3807a6032c1314fe3d9f30891956d`; artifact `15954994251`. Offline fixture only; no network or persistence.


### Session 248 addendum — existing M5 family-reader publication gate

The B2G-5.8 vertical slice now uses existing `family_reader.build_cards` to create Stage 1/Stage 2 output. A complete paginated reader fixture emits one verified card/enrichment; an incomplete-pagination fixture remains PARTIAL with zero emitted cards. The workflow includes existing `test_family_reader` and `test_source_capture` suites.

Exact candidate `1a81b4507cf524015fb9d85248b63d22ae34f941`; Actions run `47574501264` / run 78 **SUCCESS**, 68/68 Python tests and full B2G-4.6 acceptance PASS. Generated-output commit `a67066350231f79dd71fd87a6be5814c872c3fcd`; artifact `15955079694`. This is offline reuse of the existing M5 publication gate, not scheduled transport, persistence or public publishing.


### Session 248 addendum — same-process batch concurrency test

The in-memory ledger now serializes prepare/commit/recover/visibility/state operations with a re-entrant lock. A 32-worker same-process prepare/commit replay test verifies convergence to one committed batch and one visible record set. This is not cross-process or DB concurrency proof.

Exact candidate `21550c7bba8f33f6f34f15b39afe77f56828eab8`; Actions run `47574816241` / run 80 **SUCCESS**, 69/69 Python tests and full B2G-4.6 acceptance PASS. Generated-output commit `2e0eaf5003c706de0ec9993dee89c314702ee41d`; artifact `15955298730`. PR #15 remains OPEN/DRAFT/UNMERGED.


### Session 248 addendum — complete-empty reader/batch scenario

Added a B2G-5.8 offline scenario using existing family_reader.build_cards for a complete EMPTY result, validating COMPLETE_EMPTY poll semantics, staging/committing an explicit empty batch manifest and confirming no item rows become visible. This is distinct from partial/error polls and does not infer withdrawal.

Exact candidate `93f7bbc18a6b8b8ad7777ef496a71bb91b0414c4`; Actions run `47575104888` / run 81 **SUCCESS**, 70/70 Python tests and full B2G-4.6 acceptance PASS. Generated-output commit `45975b7a9a23e85790b32a057e119db218ff76c1`; artifact `15955183555`. PR #15 remains OPEN/DRAFT/UNMERGED.


### Session 248 addendum — family-reader terminal state to poll completeness

Added poll_state_from_family_reader: only consistent ITEMS/COMPLETE_BATCH_EMITTED and EMPTY/COMPLETE_EMPTY_LISTING results become complete poll states; PARTIAL stays partial; unknown/inconsistent reader output becomes MALFORMED; bool counts are rejected. The offline pipeline derives poll state from the actual family_reader result.

A first run (47575409114) found a test fixture-scope NameError; fixed before final acceptance. Exact candidate `83073c2edb2c0ac3f232d8fff245c4eb31d699f7`; Actions run `47575522035` / run 86 **SUCCESS**, 70/70 Python tests and full B2G-4.6 acceptance PASS. Generated-output commit `8d4ed98476423b016ad5b467e5fe315d211b9e6d`; artifact `15955278342`.


### Session 248 addendum — existing M5 persistence failure characterization

Added an offline fake-REST suite around the existing M5SupabasePersister. Injected response loss after the first Stage 2 insert proves the existing adapter can leave all Stage 1 rows and a partial Stage 2 set stored; replay completes missing rows idempotently. PARTIAL/malformed input is rejected before writes; COMPLETE_EMPTY is currently a no-op without a durable empty-poll record.

Analysis: `docs/b2g/B2G-5.5_EXISTING_PERSISTENCE_FAILURE_ANALYSIS_2026-12-06.md`.

Exact candidate `e632c808bde641c1e61bf0665cb7aa883ddc3294`; Actions run `47575898265` / run 88 **SUCCESS**, 73/73 Python tests and full B2G-4.6 acceptance PASS. Generated-output commit `d6cf8c68e28c52abba916a1cbddc505a4af3c5dd`; artifact `15955618233`. This confirms per-row retry safety but not batch atomicity. No network, DB, SQL, schema, migration, credential or live write.


### Session 248 addendum — 5.5 persistence atomicity finding

Existing M5 persistence failure analysis: `docs/b2g/B2G-5.5_EXISTING_PERSISTENCE_FAILURE_ANALYSIS_2026-12-06.md`. Fake-REST injection against the real persister shows all Stage 1 rows and only a subset of Stage 2 rows can remain after a failed Stage 2 response; retry completes idempotently, but no batch commit marker or transaction exists. COMPLETE_EMPTY currently persists no durable poll record. Live persistence remains blocked pending an explicitly approved transactional RPC or fully integrated committed-manifest/read-visibility protocol.


### Session 248 addendum — correction revision canonicalization

The review lifecycle now rejects proposed correction revision hashes with leading/trailing whitespace so the pending revision cannot diverge from the normalized audit event. Added a regression verifying the invalid transition leaves the published candidate unchanged.

Exact candidate `bd2a5daca723a70e2de4769fa7441b53412c8e31`; Actions run `47576342976` / run 90 **SUCCESS**, 74/74 Python tests and full B2G-4.6 acceptance PASS. Generated-output commit `c54a75d2e24695ee2259aa27ac07db66407e5fcb`; artifact `15956323104`.


### Session 248 addendum — exact revision audit binding

Review approval/publication events now carry the exact approved revision hash. Initial approval/publication bind to the original revision; correction review/approval/publication bind to the proposed revision; correction rejection records the rejected proposed hash while preserving the prior published revision. Exact candidate `71990f4227372f33162af0111cc81643931798d8`; Actions run `47576704621` / run 93 **SUCCESS**, 75/75 Python tests and full B2G-4.6 acceptance PASS. Generated-output commit `02bba010d17fa3087e9bf9f7e3925e8a67db76e1`; artifact `15956239275`. Actor authentication and durable audit/evidence storage remain open.


### Session 251 addendum — multiply encoded transport path traversal

Independent review found that the offline transport policy decoded requested URL paths and configured path prefixes only once, leaving a multi-decoding traversal edge case. The policy now performs bounded repeated decoding and rejects decoded dot segments/backslashes plus residual encoded slash/backslash markers. Adversarial tests cover double-encoded dot segments, separators and backslashes in both requested paths and configured prefixes.

- Implementation commit: `03f4a0219029385f1e115c749cca2d913b107889`.
- Exact test candidate: `f585de57d72af9937770db1b1d6f71b1685db77c`.
- Actions run **47577027460** / run 95: **SUCCESS**, **75/75 Python tests**, full B2G-4.6 acceptance PASS.
- Generated-output commit: `582e1981b127cf71e030394914a12ae8e0c25366`.
- Artifact: `15956651171`.

This is offline policy validation only. It does not provide a real HTTP client, DNS resolution/peer pinning, streaming/decompression caps or production SSRF defense. B2G-5.3 remains NOT PRODUCTION SAFE; 5.1 scope, 5.5 live atomicity, 5.7 account headroom and broader 5.8 closure remain open.


### Session 251 follow-up — reject residual nested path escapes

Extended the repeated-decoding guard to reject any residual percent-encoded octet after the five-round bound, not only encoded slash/backslash. Added a six-layer nested dot-segment regression for destination paths and configured path prefixes.

- Candidate: `4461fa0609b91992b60b987a867d46db3a01f851`.
- Actions run **47577387231** / run 97: Python **75/75 PASS**; all validation steps passed; overall workflow **FAILED only at generated-output push** due concurrent branch advancement. Artifact `15957475265`.
- No force-push; run 95 remains the latest full workflow SUCCESS.



### Session 251 final stabilized exact-head acceptance

After the control-record updates stopped racing with the generated-output push, exact candidate `92b051bbbcbf2899dad7fd1a9c46be78b06568a5` completed Actions run **47577660903** / run 98 **SUCCESS**: **75/75 Python tests**, full B2G-4.6 acceptance workflow PASS, and generated-output push PASS. Generated output `dc66e9a65fec5ab5bad2ef1ac21ad165ff06f48f`; artifact `15956966989`. This candidate includes the six-layer nested-encoding traversal regression. The earlier run 97 non-fast-forward push failure remains recorded as superseded; no force-push was used.
