# Senior Session 248 — B2G-5 offline transport/recovery hardening (2026-12-06)

**Role:** Sole Senior Project Controller / Developer  
**Scope:** Continue B2G-5 offline-only work; harden transport-policy input validation, batch recovery and review audit validation; add a cross-contract vertical slice; synchronize durable handover.

## Verified repository state

- PR #15: **OPEN / DRAFT / UNMERGED**.
- Branch: `senior/b2g-1-data-foundation-2026-12-01`.
- Tested exact code/test candidate: `30747f7ecdb753b28ff7d0a393a1c6a6fea4b120`.
- Actions run **47572825137**, run 69: **COMPLETED / SUCCESS**.
- Generated Jobs/Life output commit: `b583a8c6a5e20ba7c35223ad2a2dad555f170d88`.
- Live PR head at final verification: `b583a8c6a5e20ba7c35223ad2a2dad555f170d88`.
- Artifact: `15954822626`, 1.49 MB, SHA-256 `5e8516681bc25db518ac245cc2ffe66fe54f6a898ebd1161c6990cb787bab34d`.

## Implementation

### B2G-5.3 — offline transport policy and threat model

Hardened `app/jobs/_watch/transport_policy.py`:
- Canonical IDNA hostname allowlist; reject malformed hostnames, IP-literal allowlist entries, URL syntax, whitespace and port-like host input.
- HTTPS exact-host policy; reject userinfo, fragments, encoded authority, backslashes and non-default ports.
- Reject source path prefixes with dot-segment traversal; reject decoded dot segments and encoded slash/backslash before path-scope checks.
- Require DNS-answer input to be a nonempty ordered list/tuple; reject any non-global address.
- Require ordered redirect hops; enforce configured hop count and reject loops.
- Reject invalid body types, already-buffered over-limit bodies, MIME types outside allowlist and control characters in Content-Type.

Added adversarial fixtures for malformed policies, IDNA/default-port canonicalization, path traversal, encoded separators, private/mixed DNS, invalid DNS argument shape, redirect loops/limits, body bounds and MIME/header controls.

Added `docs/b2g/B2G-5.3_SOURCE_TRANSPORT_THREAT_MODEL_2026-12-06.md`, which explicitly lists production enforcement gaps and required gates.

**Qualification:** no actual HTTP client, DNS resolution, socket, peer validation, DNS pinning, proxy policy, timeouts, streamed/decompressed body caps, robots/rate control or credential isolation exists. Helper checks supplied values only. 5.3 remains POLICY PROTOTYPE ONLY / NOT PRODUCTION SAFE.

### B2G-5.5 — batch manifest and recovery

Hardened `batch_manifest.py`:
- Reject malformed source/poll IDs, noncanonical identity/revision values, bool-as-record-count, invalid digest format and inconsistent manifest fields.
- Defensive copies returned from the in-memory ledger prevent callers mutating committed internal records.
- Added deterministic multi-batch recovery interruption injection; retry resumes still-prepared batches.

Added tests for manifest tampering, boolean counts, noncanonical revision, interrupted recovery and defensive read isolation.

**Qualification:** still an in-memory, single-process simulation. No DB transaction, external atomicity, durable journal, inter-process concurrency or production persistence proof.

### B2G-5.6 — review lifecycle

- Audit timestamps must parse as ISO-8601 and include explicit timezone/offset.
- Candidate/source/item/revision IDs must be nonempty and canonical (no surrounding whitespace).
- Supplied evidence references must be nonempty strings.
- Added invalid timestamp, evidence type and identity tests.

**Qualification:** pure state machine only; no authentication, identity provider, reviewer permission enforcement, durable audit store or publication UI/API.

### B2G-5.8 — offline vertical integration

Added `app/jobs/_tests/m5/test_offline_pipeline.py` and integrated it into the existing acceptance workflow:
- Source/item identity → complete snapshot baseline → deterministic batch manifest → PREPARED invisibility → COMMITTED visibility → explicit review/approval → publication state.
- Incomplete poll produces no item events and cannot create a batch.
- Missing-from-complete produces a review candidate only; it does not withdraw or mutate review lifecycle automatically.
- Changed content produces a correction candidate; republication requires correction review and approval.

This is an offline vertical slice, not a deployed pipeline. 5.8 remains IN PROGRESS.

## Exact acceptance and correction chronology

1. Initial expanded candidate run **47572584873** failed in 48 Python tests due to a missing `datetime` import and empty candidate IDs passing validation. Both defects were corrected.
2. Corrected candidate run **47572697494** passed the Python gate and downstream regression/generation checks, but its final generated-output push was rejected because control-record commits had advanced the branch while the job was running. No force-push.
3. Added explicit missing/changed snapshot integration tests and triggered the final exact candidate.
4. Run **47572825137** on `30747f7ecdb753b28ff7d0a393a1c6a6fea4b120` completed **SUCCESS**:
   - Offline Python suites: **50/50 PASS**.
   - npm locked install and syntax checks PASS.
   - B2G-2 design-token, component, layout, domain and accessibility regressions PASS.
   - B2G-4.2 fixture and B2G-4.3/4.4/4.5/4.6 route contracts PASS.
   - Life Engine unit tests and Jobs→Life generation PASS.
   - Frozen snapshot input checks PASS.
   - Vacancy detail/feed tests PASS.
   - Internal links, route/sitemap reconciliation and whitespace checks PASS.
   - Generated Jobs/Life output push **SUCCESS**, commit `b583a8c6a5e20ba7c35223ad2a2dad555f170d88`.
   - Artifact `15954822626`.

The previous Session 244/Session 248 non-fast-forward push blocker is resolved for this exact acceptance run. Cross-run generated-output reproducibility is not independently proven; retain as a qualification.

## Updated B2G-5 status

| Sub-milestone | Session 248 status |
|---|---|
| 5.1 Scope/architecture | IN PROGRESS; owner direction unresolved; scheduled runtime BLOCKED |
| 5.2 Identity/provenance/completeness | OFFLINE CONTRACT IMPLEMENTED; combined suite PASS |
| 5.3 Secure transport | Offline policy hardened + threat model; NOT PRODUCTION SAFE |
| 5.4 Snapshot diff | Hardened offline prototype; combined suite PASS |
| 5.5 Batch manifest/recovery | In-memory prototype + failure/recovery tests PASS; live persistence blocked |
| 5.6 Human review lifecycle | In-memory prototype + audit-input validation tests PASS; auth/storage/publishing integration open |
| 5.7 Zero-cost feasibility | Published-limits matrix recorded; account-specific headroom NOT ESTABLISHED |
| 5.8 End-to-end integration | Offline vertical slice added; 50-test exact-SHA acceptance PASS; full workflow PASS; broader integration/seal open |

## Safety and scope

No source network fetch, DNS lookup, HTTP request, Worker/Cron activation, live database/Supabase schema/write, secret access, deployment, billing/payment method, paid resource or PR merge occurred. Existing M5 v2 vs B2G-0 scope conflict remains unresolved. Published free-tier quotas do not prove account headroom. PR #15 remains OPEN/DRAFT/UNMERGED.

B2G-4 remains owner-accepted SEALED WITH QUALIFICATIONS (all five retained). B2F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 remains NOT ACCEPTED. G6/M6 not started.

## Next senior actions

1. Review transport policy implementation against the threat model; add local fake-DNS/HTTP fixtures only if they can remain entirely offline and do not imply real transport security.
2. Extend 5.8 with correction/recovery replay and complete-empty integration scenarios; keep all external effects mocked.
3. Reconcile source identity/provenance and review evidence fields with existing M5 contracts without changing canonical source data.
4. Keep 5.1 scope and 5.7 account headroom blocked pending owner direction/evidence.
5. Finish the control-centre synchronization and prepare a concise next-session handover. No G5 seal without all gates and explicit owner acceptance.

---
End Session 248.


## Session 248 addendum — recovery replay included in the end-to-end slice

A further integration test now injects a crash before batch visibility, verifies no rows are visible while the batch remains PREPARED, recovers the batch, and verifies repeated prepare/commit is idempotent before the explicit review/publication path proceeds.

- Final tested candidate SHA: `656a1a0eda6a5bfb8f35d49150cad5d596974f63`.
- GitHub Actions run **47573230257** / run 70: **SUCCESS**.
- Python offline suite: **50/50 PASS**.
- Full B2G-4.6 acceptance workflow: all steps PASS.
- Generated output fast-forward push: `785a632d10f74b4f75aa9b75e1af5066405f96d4`.
- Artifact: `15953914632` (1.49 MB), SHA-256 `b49e1f43a370cca83cc10f2f16f24956600fcb92fa74010c6bfca7825b8dacb4`.
- PR #15 rechecked OPEN/DRAFT/UNMERGED; live head at this verification: `785a632d10f74b4f75aa9b75e1af5066405f96d4`.

This is a second successful exact-SHA run, now explicitly exercising crash recovery and idempotent replay inside the identity→snapshot→batch→review vertical slice. It remains entirely offline/in-memory; it does not prove external DB atomicity, concurrency, authentication, transport security or account capacity.


## Session 248 addendum — capture provenance included in the vertical slice

Extended the offline pipeline test to validate a complete poll, derive a deterministic capture identity from source/requested URL/timestamp/response hash, include the capture reference in the committed record, and verify that an incomplete FETCH_ERROR poll with items is rejected.

- Final tested candidate SHA: `bb6b9e8b157adfeb1e19a43fe1272a6886c3560c`.
- Actions run **47573556142** / run 71: **SUCCESS**.
- Python offline suite: **50/50 PASS**.
- Full B2G-4.6 acceptance workflow: all steps PASS.
- Generated output fast-forward push: `e185fbc946b15e3c19ebc19649c72fd98a29b82d`.
- Artifact: `15954968070` (1.49 MB), SHA-256 `6379549d6d46881c7a6d29b33120972c1f99c6a0ce3e55a105cb7ab029b89118`.
- PR #15 rechecked OPEN/DRAFT/UNMERGED; live head at this verification: `e185fbc946b15e3c19ebc19649c72fd98a29b82d`.

The vertical slice now exercises source identity, item identity, poll completeness, capture provenance, complete snapshot baseline/diff, batch manifest, injected crash/recovery/idempotent replay, explicit review/correction and publication-state transitions. Still offline/in-memory only; no real network, DB, authentication or production publication.


## Session 248 addendum — review decisions linked to capture provenance

The vertical-slice approval and correction-approval events now reference the deterministic capture identity that supports the reviewed revision (rather than generic fixture evidence). Assertions verify that the exact capture reference is retained in the immutable review audit events.

- Final tested candidate SHA: `61e6bbaf704e2a02206dceac791e574476c26263`.
- Actions run **47573804016** / run 72: **SUCCESS**.
- Python offline suite: **50/50 PASS**.
- Full B2G-4.6 acceptance workflow: all steps PASS.
- Generated output fast-forward push: `397c5e2607f7ca5900ed7fbc68d18bbf088af6e9`.
- Artifact: `15955028291` (1.49 MB), SHA-256 `437f471dd55f8de03d74893b9727748c4f6233803ea79434e88e65d759eb6614`.
- PR #15 rechecked OPEN/DRAFT/UNMERGED; live head at this verification: `397c5e2607f7ca5900ed7fbc68d18bbf088af6e9`.

The review/audit vertical slice now connects approval and correction evidence to the exact capture identity. This remains a pure in-memory test model: the evidence URI is a reference string, not proof that a durable evidence object exists or that reviewer permissions are enforced.


## Session 248 addendum — existing M5 Stage 1 and capture contract integration

The B2G-5 identity helper now adapts the existing M5 source-capture record shape through `capture_identity_from_record`, requiring the record's requested URL, timestamp and lowercase SHA-256 body digest. The offline vertical slice now builds and verifies a real M5 Stage 1 card with `build_stage1` / `verify_stage1`, derives Stage 2 enrichment with `build_stage2`, uses the Stage 1 revision hash in snapshot diff and batch staging, and ties review evidence references to the capture identity. The existing `test_source_capture` suite is now included in the workflow.

- Final tested candidate SHA: `2a8a9102b11c5487e8b3c9dcaa0133410e756105`.
- Actions run **47574165059** / run 76: **SUCCESS**.
- Python offline suite: **58/58 PASS**, including existing source-capture tests and the new vertical slice.
- Full B2G-4.6 acceptance workflow: all steps PASS.
- Generated output fast-forward push: `8dc0a816cee3807a6032c1314fe3d9f30891956d`.
- Artifact: `15954994251` (1.49 MB), SHA-256 `18e403f782791a7e76c2057fbecf90b6216d1c7ba0946f503881bd18fda10161`.
- PR #15 rechecked OPEN/DRAFT/UNMERGED; live head at this verification: `8dc0a816cee3807a6032c1314fe3d9f30891956d`.

This improves reuse of the existing M5 source-capture and Stage 1/Stage 2 contract rather than creating a parallel capture/card format. It remains an offline fixture; no actual source request, persistence, DB transaction, reviewer authorization or public publication occurred.


## Session 248 addendum — existing M5 family-reader publication gate integration

The offline vertical slice now invokes the existing `family_reader.build_cards` publication gate rather than constructing Stage 1/Stage 2 directly. The fixture asserts a complete, paginated reader result emits one verified Stage 1 card and Stage 2 enrichment; a result with incomplete pagination remains PARTIAL and emits no cards. The workflow now includes the existing `test_family_reader` regression suite as well as `test_source_capture`.

- Final tested candidate SHA: `1a81b4507cf524015fb9d85248b63d22ae34f941`.
- Actions run **47574501264** / run 78: **SUCCESS**.
- Python offline suite: **68/68 PASS** (transport, diff, identity, batch, review, pipeline, existing source_capture and family_reader suites).
- Full B2G-4.6 acceptance workflow: all steps PASS.
- Generated output fast-forward push: `a67066350231f79dd71fd87a6be5814c872c3fcd`.
- Artifact: `15955079694` (1.49 MB), SHA-256 `a002496fcb0507c4bc44e6046d9ce3d608972b445d8148c3fff7d8c90adca6fc`.
- PR #15 rechecked OPEN/DRAFT/UNMERGED; live head at this verification: `a67066350231f79dd71fd87a6be5814c872c3fcd`.

This confirms the B2G-5 offline model is reusing the existing M5 family-reader gate and its completeness rule. It does not establish scheduled transport, durable persistence, authentication or publication API integration.


## Session 248 addendum — same-process batch concurrency hardening

The in-memory batch ledger now serializes prepare, commit, recovery, visibility reads and state reads with a re-entrant lock. Added a 32-worker same-process prepare/commit replay test; all callers converge on one committed batch and exactly one visible record set. This is strictly a thread-level test of the in-memory model, not cross-process or database concurrency proof.

- Final tested candidate SHA: `21550c7bba8f33f6f34f15b39afe77f56828eab8`.
- Actions run **47574816241** / run 80: **SUCCESS**.
- Python offline suite: **69/69 PASS** (includes 32-worker same-process batch replay plus existing M5 source_capture and family_reader suites).
- Full B2G-4.6 acceptance workflow: all steps PASS.
- Generated output fast-forward push: `2e0eaf5003c706de0ec9993dee89c314702ee41d`.
- Artifact: `15955298730` (1.49 MB), SHA-256 `06a6029b2a0a79a39ff249e4d36da34538e9305ed5431d242d5d98333b1cea7a`.
- PR #15 rechecked OPEN/DRAFT/UNMERGED; live head at this verification: `2e0eaf5003c706de0ec9993dee89c314702ee41d`.

No production DB transaction, distributed lock, cross-process concurrency or live write is claimed.


## Session 248 addendum — complete-empty family-reader and batch integration

Added a vertical-slice scenario for a complete EMPTY result from the existing family_reader gate. It verifies the explicit COMPLETE_EMPTY_LISTING state, validates zero-item completeness, stages/commits an empty batch manifest and confirms no item rows become visible. This distinguishes a verified complete-empty poll from PARTIAL/FETCH_ERROR and does not infer notice withdrawal.

- Final tested candidate SHA: `93f7bbc18a6b8b8ad7777ef496a71bb91b0414c4`.
- Actions run **47575104888** / run 81: **SUCCESS**.
- Python offline suite: **70/70 PASS**.
- Full B2G-4.6 acceptance workflow: all steps PASS.
- Generated output fast-forward push: `45975b7a9a23e85790b32a057e119db218ff76c1`.
- Artifact: `15955183555` (1.49 MB), SHA-256 `2510de783cb942ed0bcfb7ab7c9aeec11ec9d19141682c9a9bf433bb1cd7326f`.
- PR #15 rechecked OPEN/DRAFT/UNMERGED; live head at this verification: `45975b7a9a23e85790b32a057e119db218ff76c1`.

The offline vertical slice now distinguishes complete-empty from incomplete and proves that a complete-empty poll is recorded as an empty batch without publishing rows or auto-withdrawing existing notices.


## Session 248 addendum — family-reader to poll-state adapter

Added `poll_state_from_family_reader` so only verified M5 family-reader terminal results map to complete poll states:
- ITEMS requires COMPLETE_BATCH_EMITTED, matching positive integer emitted count, Stage 1 cards and Stage 2 records.
- EMPTY requires COMPLETE_EMPTY_LISTING, integer zero count and empty Stage 1/Stage 2 arrays.
- PARTIAL remains PARTIAL; unknown or structurally inconsistent reader results become MALFORMED.
- Boolean counts are explicitly rejected rather than accepted as integers.

The offline vertical slice now derives poll state from the real family-reader result instead of manually asserting a state. The first run (47575409114) exposed a test fixture-scope NameError; the fixture assertion was moved to the correct test, and a boolean empty-count adversarial case was added.

- Final tested candidate SHA: `83073c2edb2c0ac3f232d8fff245c4eb31d699f7`.
- Actions run **47575522035** / run 86: **SUCCESS**.
- Python offline suite: **70/70 PASS**.
- Full B2G-4.6 acceptance workflow: all steps PASS.
- Generated output fast-forward push: `8d4ed98476423b016ad5b467e5fe315d211b9e6d`.
- Artifact: `15955278342` (1.49 MB), SHA-256 `b055a64cf992cde03c7acfce343f4631c53b149ac62c426ad54709a1197b6510`.
- PR #15 rechecked OPEN/DRAFT/UNMERGED; live head at this verification: `8d4ed98476423b016ad5b467e5fe315d211b9e6d`.

This keeps complete ITEMS, complete EMPTY, PARTIAL and malformed-reader states distinct before snapshot or batch processing.


## Session 248 addendum — existing sequential M5 persistence failure simulation

Added `app/jobs/_tests/m5/test_persistence_offline.py`, which exercises the real `M5SupabasePersister.persist_batch` logic with an in-memory fake REST transport and no network. The test injects response loss after a Stage 2 row is accepted for a two-card batch:
- Both Stage 1 rows are already present.
- Only one of two Stage 2 rows is present.
- The operation raises a transport error.
- Replaying the same batch verifies existing immutable rows, inserts the missing Stage 2 row and returns PERSISTED.

This confirms per-row idempotent retry but demonstrates that the existing adapter has no whole-batch transaction/commit marker. COMPLETE_EMPTY currently returns a no-op with no durable empty-poll manifest. PARTIAL/malformed results are rejected before writes.

Added `docs/b2g/B2G-5.5_EXISTING_PERSISTENCE_FAILURE_ANALYSIS_2026-12-06.md` with exact behavior, risk, evidence and future design gates (transaction/RPC or committed-manifest visibility protocol; no schema change authorized).

- Final tested candidate SHA: `e632c808bde641c1e61bf0665cb7aa883ddc3294`.
- Actions run **47575898265** / run 88: **SUCCESS**.
- Python offline suite: **73/73 PASS** (including fake-REST persistence failure/retry tests).
- Full B2G-4.6 acceptance workflow: all steps PASS.
- Generated output fast-forward push: `d6cf8c68e28c52abba916a1cbddc505a4af3c5dd`.
- Artifact: `15955618233` (1.49 MB), SHA-256 `2cdf1e956a2130be56c60eb98c412b822e8c6a72ffa41616ed7053ec5c7e19b7`.
- PR #15 rechecked OPEN/DRAFT/UNMERGED; live head at this verification: `d6cf8c68e28c52abba916a1cbddc505a4af3c5dd`.

No Supabase URL was contacted; no database, schema, SQL, migration, credential, secret or live write was used.


## Session 248 addendum — correction revision canonicalization

The review lifecycle now rejects proposed correction revision hashes with leading/trailing whitespace, preventing the pending revision value from diverging from the normalized immutable audit event. Added a regression that proves the invalid correction transition leaves a published candidate unchanged.

- Final tested candidate SHA: `bd2a5daca723a70e2de4769fa7441b53412c8e31`.
- Actions run **47576342976** / run 90: **SUCCESS**.
- Python offline suite: **74/74 PASS**.
- Full B2G-4.6 acceptance workflow: all steps PASS.
- Generated output fast-forward push: `c54a75d2e24695ee2259aa27ac07db66407e5fcb`.
- Artifact: `15956323104` (1.49 MB), SHA-256 `70eef3a7a5e1bdbf90875549301b549cc94d6801f5058d52a895fa8e0a2e3505`.
- PR #15 rechecked OPEN/DRAFT/UNMERGED; live head at this verification: `c54a75d2e24695ee2259aa27ac07db66407e5fcb`.


## Session 248 addendum — approval/publication audit bound to exact revision

Review lifecycle events now carry the exact revision hash they approve or publish:
- Initial APPROVED and PUBLISHED events bind to the original revision.
- CORRECTION_REVIEW and CORRECTION_APPROVED bind to the proposed revision.
- Correction PUBLISHED must match the pending approved revision.
- Rejection of a correction records the rejected proposed revision while leaving the previously published revision unchanged.

Tests assert initial and correction approval/publication revision bindings, and canonical correction hash validation.

- Final tested candidate SHA: `71990f4227372f33162af0111cc81643931798d8`.
- Actions run **47576704621** / run 93: **SUCCESS**.
- Python offline suite: **75/75 PASS**.
- Full B2G-4.6 acceptance workflow: all steps PASS.
- Generated output fast-forward push: `02bba010d17fa3087e9bf9f7e3925e8a67db76e1`.
- Artifact: `15956239275` (1.49 MB), SHA-256 `ccafb9297a345cff3b07f3eb46a21b398cf56f4454d27756185114f6c3a8878d`.
- PR #15 rechecked OPEN/DRAFT/UNMERGED; live head at this verification: `02bba010d17fa3087e9bf9f7e3925e8a67db76e1`.

The in-memory audit now binds human decisions to the exact revision hash, but it still does not authenticate the actor or persist the audit/evidence object.
