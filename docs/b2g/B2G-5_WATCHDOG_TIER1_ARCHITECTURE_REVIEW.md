# B2G-5 — Watchdog Tier 1 architecture, security and zero-cost feasibility review

**Date:** 2026-12-06  
**Status:** DRAFT — ARCHITECTURE REVIEW ONLY; RUNTIME / DATABASE / RESOURCE IMPLEMENTATION BLOCKED  
**Workstream:** B2G-5 Watchdog Tier 1  
**Repository branch at review:** `senior/b2g-1-data-foundation-2026-12-01`  
**Reviewed PR head:** `be8239c42041f6205b85fdbaa7171041b3122080`

## 1. Executive disposition

B2G-5 is open for a source-led architecture, threat-model and free-tier feasibility review. It is **not yet safe to implement or provision a scheduled watchdog**.

The adopted B2G-0 blueprint proposes a Cloudflare Worker Cron Trigger, source diffing, a Supabase append-only notice store and a publication gate. It also explicitly requires mapping the existing `app/jobs/_watch/` and M5 persistence work first, avoiding duplicate infrastructure, and withholding live resources until separately approved.

A material scope-hierarchy conflict must be resolved before runtime work: the checked-in M5 v2 baseline expressly treats the old Worker/Cron watchdog wording as superseded and places scheduling, Worker and Cron outside M5 (M6/M7). The B2G-0 additive B2G track separately lists B2G-5 as Watchdog Tier 1. This review does not silently override either record. Current safe interpretation: design the Tier 1 capability and boundaries, but do not activate scheduling or runtime infrastructure; any scope reconciliation or implementation requiring consequential changes must be recorded and separately approved.

**No Worker, Cron Trigger, Supabase resource, table, migration, write, secret, deployment, paid service or GitHub Actions dispatch is authorised by this document.**

## 2. Authority and scope reconciliation

Relevant repository records:
- `docs/b2g/B2G-0_BLUEPRINT_ADOPTION_AND_REPOSITORY_RECONCILIATION.md`: Tier 1 proposal and requirement to map existing watcher/persistence; no live resource creation under B2G-0.
- `docs/m5/M5_BASELINE.md`: M5 v2 readers scope; scheduling, runtime, Worker and Cron are not in M5 and are placed in M6/M7. The old v1 Tier 1 runtime wording is marked superseded.
- `docs/m5/M5_STAGE1_STAGE2_PERSISTENCE_PROPOSAL.md`: owner approved Option A for isolated validation-project Stage 1/2 storage only; lifecycle, scheduling, deduplication, correction/supersession, publication and production migration remain outside that approval.
- `docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md`: production/deployed catalog and migration state are not established by repository SQL.
- `docs/m5/M6_FREE_TIER_FEASIBILITY.md`: earlier M6 feasibility verdict is NOT ESTABLISHED; its measured/unmeasured boundaries remain relevant.
- `docs/m5/M5_DECISIONS.md`: do not infer M5 storage from legacy tables; do not publish partial ASP.NET first-page data.

B2G-5 design may define a future Tier 1 architecture, but it must not redefine M5 v2 or make M6 scheduling operational by implication. Tier 2/B2G-6 remains separate; the GitHub Actions execution prohibition for that workstream is unchanged.

## 3. Existing implementation inventory

The exact source files below exist at the reviewed PR head. This is repository source inspection only; it is not a runtime, deployment or live Supabase verification.

| Existing component | Current responsibility | B2G-5 assessment |
|---|---|---|
| `contract.py` | Immutable Stage 1 source card, canonical SHA-256 verification, deterministic additive Stage 2 classification | Reuse contract; do not fork schema or mutate Stage 1 |
| `source_capture.py` | Response metadata, safe-header allowlist, body length/hash and capture clock; does not retain body bytes | Useful provenance primitive; define whether raw evidence retention is needed separately |
| `family_reader.py` | Complete reader/pagination gate; rejects malformed items as an entire in-memory batch | Reuse; this is not a database transaction |
| `discovery.py` | Follows listing next links with page bound and same-netloc check | Review scheme/host/IP/redirect enforcement at the fetch boundary; injected fetcher owns transport |
| `reader_table.py`, `wp_html.py`, `wp_rest.py` | S3WaaS/table and WordPress HTML/REST extraction, pagination and attachment resolution | Reuse reader semantics; preserve PARTIAL/UNRECOGNISED states |
| `wp_capture_probe.py` | Fixed host assignments, robots checks, 20s timeout, 2 MiB body cap, 1.05s pacing, safe headers and same-origin redirect handler; disables environment proxies | Stronger capture controls exist here, but they are not a shared enforced transport contract for every reader |
| `custom_host_capture_probe.py`, `custom_fa005_capture.py` | Fixed custom-host capture assignments; same-origin route validation and bounded public GET capture | Reconcile policy across custom and WordPress paths |
| `custom_wbcsc_reader.py`, `wp_profiles.py`, `wp_dispatch.py` | Host-specific reader and verified WordPress profile/dispatch logic | Keep host identity and family assignment evidence-backed |
| `persistence.py` | Server-only Supabase REST adapter using service-role key; sequential Stage 1 insert/read-back then Stage 2 insert/read-back | Not an atomic whole-batch transaction; partial committed rows can remain after later request failure |
| `test_persistence.py`, `test_family_reader.py`, other `app/jobs/_tests/m5/` suites | Fake/offline contract and reader tests | Test files exist; current exact-HEAD runtime execution was not performed in this review |

### Persistence and schema facts

The repository contains `supabase/migrations/20261129125309_m5_stage1_stage2_persistence.sql`. The corresponding M5 proposal records that it was applied only to the isolated `apexia-b2f-validation` project. It defines immutable Stage 1 and append-only Stage 2 tables, RLS, no anon/authenticated table privileges, service_role SELECT/INSERT only and mutation-rejecting triggers. This does not establish that the migration exists in production or authorise production access.

The Python adapter has a 15-second request timeout and exact read-back conflict checks. Its `persist_batch` performs separate HTTP requests for each Stage 1 and Stage 2 row. The source explicitly describes retry after partial Stage 2 failure. Therefore:
- in-memory batch rejection is all-or-nothing before persistence;
- database persistence is retryable/idempotent per key but **not atomic as one whole batch**;
- a later failure can leave a partially persisted set;
- Stage 1 checksum is a content-integrity key, not a business-level notice identity;
- lifecycle, dedupe, correction/supersession, publication status and retention are not implemented by this contract.

The M5 proposal says the new adapter tests were authored but not yet executed in a project runtime and calls for PostgREST HTTP tests, including partial Stage 2 failure. Session 240 did not run those tests.

## 4. Initial threat model and required controls

| Threat / failure | Existing evidence or gap | Required design control before runtime |
|---|---|---|
| SSRF, DNS rebinding, private/link-local targets | Some probes use fixed assignments and same-origin checks; `discovery.py` accepts a caller-provided start URL and fetch callback | Server-owned source allowlist; HTTPS-only; resolve/deny private, loopback, link-local and metadata IPs; validate every redirect and resolved address; prevent DNS rebinding; no user-supplied arbitrary fetch URL |
| Cross-origin redirect escape | WordPress capture probe blocks cross-origin redirects; REST media path checks redirect chain; other paths rely on final URL or injected fetcher | One shared transport policy that rejects any off-origin hop, scheme downgrade and host/port change |
| Resource exhaustion / hostile response | Some probes cap body at 2 MiB and use timeouts; persistence response read has no explicit body cap | Per-host and global request budgets, response byte cap, content-type allowlist, decompression cap, page/item/attachment bounds, hard deadlines and bounded concurrency |
| Robots/rate-limit violations | Capture probes implement robots checks and pacing; shared reader transport policy is not uniform | Respect robots and Retry-After; host-level concurrency=1 initially; conservative pacing; explicit backoff/circuit breaker; no bypass of CAPTCHA/login/anti-bot |
| Untrusted HTML/JSON/PDF | Parsers process public source content | Parse as untrusted data; never execute scripts, office macros or embedded content; isolate PDF extraction; size/type limits; escape all rendered text |
| Secret exposure | Persistence uses service-role credential in server-only adapter | Secret only in approved server runtime secret store; never in Worker bundle, client, logs, test fixtures or Git; rotate/revoke on exposure |
| Over-privileged database access | Validation migration grants service_role SELECT/INSERT; service_role bypasses RLS by design | Dedicated narrowly scoped write boundary; no client access; project/environment pinning; avoid a general-purpose service-role token in a broad Worker |
| Partial batch / replay | Adapter writes Stage 1 and Stage 2 through separate REST requests | Explicit transaction boundary or durable batch manifest/state machine; deterministic idempotency; replay-safe state transitions; reconcile orphaned Stage 1 rows |
| False diff / duplicate notice | Current contract does not define business dedupe or correction/supersession | Separate source-content hash, item identity, semantic comparison and business duplicate policy; preserve corrections as new events; never dedupe solely by SHA |
| False positive auto-publication | Existing classifier is rule-based and has no approved automatic publication lifecycle | Human review required; no auto-publish; explicit source provenance and confidence; publish only through a separately approved contract |
| Source drift / missing polls | No scheduler or persisted poll lifecycle in current M5 reader contract | Record last attempt, success, completeness and failure separately; missing/blocked/unrecognised must never be reported as empty |

## 5. Proposed logical flow (design only)

1. **Governed source registry** — stable source ID, authority identity, exact origin and permitted path scope, reader family/profile version, robots policy, rate budget, last review and enabled/disabled disposition.
2. **Bounded fetch/capture** — only registry-selected targets; safe GET; capture response metadata/hash; retain explicit HTTP, redirect, timeout, too-large, robots and parser states.
3. **Completeness gate** — reuse family-reader contract; only complete listings produce candidate cards. PARTIAL/UNRECOGNISED never become empty or publishable.
4. **Change detector** — compare prior successful complete snapshot to current successful complete snapshot. Distinguish list-level changes, item-level content changes, additions, removals, corrections and unchanged records. Incomplete fetches do not create deletion/removal events.
5. **Append-only observation log** — append capture and change events; never overwrite prior evidence. Stage 1 remains immutable; Stage 2 enrichment is versioned and additive.
6. **Review queue** — candidate state is pending review by default. Reviewer sees original source, exact capture time, hash, parser limitations, before/after evidence and reason for change.
7. **Publication gate** — human approval only; no automatic publication or public API in this phase. Any future publication must use the existing approved Jobs projection and explicit owner acceptance of the lifecycle contract.

This is a logical design, not an approved physical deployment diagram. The data model, event retention and publication lifecycle still require detailed review.

## 6. Zero-cost feasibility — current public documentation

Official documentation checked 2026-12-06:

- Cloudflare Workers Free documents 100,000 requests/day, 10 ms CPU per request/Cron invocation, 128 MB memory, 50 subrequests per request, six simultaneous outgoing connections and five Cron Triggers per account. These quotas do not establish that the actual source workload fits; CPU and subrequest use have not been benchmarked in a Worker-compatible runtime.  
  https://developers.cloudflare.com/workers/platform/limits/
- Cloudflare Cron Triggers execute on UTC time.  
  https://developers.cloudflare.com/workers/configuration/cron-triggers/
- Supabase Free lists two active projects, 500 MB database size, 5 GB uncached + 5 GB cached egress, 1 GB file storage; Free projects may pause after a week of low activity.  
  https://supabase.com/pricing  
  https://supabase.com/docs/guides/platform/free-project-pausing
- Supabase Free over-quota egress is not billed, but after the grace period API requests may be restricted with HTTP 402 until quota resets.  
  https://supabase.com/kb/faqs/platform/exceed-egress-quota

**Feasibility verdict: NOT ESTABLISHED.** The source workload's page/detail/attachment fan-out, Worker CPU time, Cron invocation budget, retained event growth, Supabase database/egress use, current account project allocation and account-specific quota headroom have not been measured or verified. Free quotas are ceilings, not an availability guarantee. A design that silently upgrades, requires a payment method, activates paid add-ons or incurs overage is unacceptable.

## 7. Required architecture decisions before implementation

1. Resolve B2G-5 vs M5 v2/M6 scheduling scope without silently moving the M5 boundary.
2. Decide whether B2G-5 delivers only offline change-detection and review contracts, or includes a future scheduled runtime proposal; no runtime is activated now.
3. Define stable source and notice identity separately from Stage 1 content hash.
4. Define append-only capture/change event schema, retention and correction/supersession semantics.
5. Define an atomic batch persistence mechanism and recovery/replay protocol; the current REST adapter is insufficient for whole-batch atomicity.
6. Define the human review/publication contract and ensure no automatic publish path exists.
7. Benchmark a representative workload against Cloudflare Free CPU/subrequest limits and calculate Supabase storage/egress from measured source samples.
8. Verify current account plan/project/quota without exposing credentials or changing billing; if not verifiable, keep cost status UNKNOWN and runtime BLOCKED.
9. Complete shared transport/SSRF/redirect/size/rate controls and offline adversarial fixtures.
10. Obtain separate explicit owner approval before any Worker/Cron creation, Supabase resource/schema/write, secret provisioning, deployment or other consequential operation.

## 8. Acceptance gates for B2G-5

- [ ] Existing M5 reader/persistence and B2F security boundaries mapped and reviewed.
- [ ] B2G-5 / M5 v2 / M6 scope conflict resolved and recorded.
- [ ] Threat model and shared fetch boundary accepted.
- [ ] Stable source/event/notice identity and append-only data contract reviewed.
- [ ] Atomic batch/retry/recovery behaviour specified and tested offline.
- [ ] Human review and no-auto-publish rule specified.
- [ ] Representative workload benchmarked; free-tier cost model demonstrated with headroom.
- [ ] Account-specific free-tier constraints verified without billing changes.
- [ ] Offline unit/fixture/security tests pass on exact candidate SHA.
- [ ] Separate owner approval obtained before any live resource, database, secret, cron or deployment action.

**Current verdict:** B2G-5 architecture review IN PROGRESS; runtime implementation BLOCKED pending scope, security and zero-cost gates. B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

---


## 9. Deeper exact-source security review (Session 241)

Reviewed the following exact files at PR #15 head `1abaaca91114347efa98ec366846281831b83490`: `discovery.py`, `wp_capture_probe.py`, `wp_rest.py`, `custom_host_capture_probe.py`, `source_capture.py`, `persistence.py`, `contract.py`, `family_reader.py`, and existing M5 tests.

### Confirmed strengths

- `custom_host_capture_probe.validate_assignments` validates configured route IDs, duplicate assignments, register host/root host equality and same-origin route equality before capture.
- The shared WordPress `CaptureRunner` is public-GET-only, uses default TLS verification, disables environment proxies, checks robots before listed routes, limits timeout to 20 seconds, caps stored body at 2 MiB, uses one attempt and minimum 1.05-second pacing. Its redirect handler rejects cross-origin hops.
- `wp_rest._resolve_one_media_relation` validates API-root/relation/next-link origin, validates any reported final URL and every reported redirect hop, checks page/record totals, and retains partial outcomes.
- `source_capture.py` allowlists response headers and truncates individual values to 4,096 characters; it records exact byte hashes when the fetcher supplies bytes and labels text re-encoding separately.
- `family_reader.py` refuses to emit cards for partial or malformed results; `contract.py` verifies immutable Stage 1 checksums and deterministic additive Stage 2.

### Security gaps and boundaries (do not overstate the protections)

1. **SSRF / destination policy:** `wp_capture_probe.origin_key` accepts both HTTP and HTTPS and validates syntax/origin only; it does not resolve and reject loopback, private, link-local, multicast, reserved or cloud metadata addresses. Fixed checked-in assignments reduce arbitrary-target exposure for this probe but are not a complete network egress boundary. DNS rebinding is not prevented.
2. **Redirect DNS policy:** same-origin redirect checking constrains URL origin but does not pin DNS answers or re-check the resolved peer address at connection time. Same hostname can resolve to a prohibited IP.
3. **Transport not universal:** `discovery.py` receives an injected `fetch(url)`; same-netloc next-link validation is not a substitute for a secure transport. WordPress REST readers also receive injected fetchers. Their protections depend on the caller and are not enforced by the pure reader contract.
4. **Protocol policy:** `origin_key` accepts HTTP as well as HTTPS. The custom assignment list is HTTPS today, but generic helper acceptance is broader than a production watchdog should permit.
5. **Response bounds / content types:** the capture probe caps body bytes but stores an unknown content type as `.bin`; it does not reject an unexpected MIME type. Pure injected readers cannot establish byte limits or decompression limits. Persistence `_request` reads the full response body without a byte cap before JSON parsing.
6. **Redirect metadata contract:** `source_capture.unpack_fetch_response` accepts optional final URL/redirect chain, but 2-/3-field fetcher forms provide no redirect evidence. The media resolver checks only evidence the fetcher supplies; absent redirect metadata is not proof that no redirect occurred.
7. **Error-data minimisation:** `discovery.py` records exception text in a page reason. The capture probe sanitises/bounds error detail to 300 characters; the pure REST reader records exception class only. A future common boundary should not persist arbitrary exception text or remote response bodies in logs.
8. **Credential destination pinning:** `persistence.py` requires HTTPS except localhost, but accepts any HTTPS `SUPABASE_URL` and sends the service-role key to that host. There is no hard project-ref/environment allowlist in the adapter. A misconfigured environment can therefore send the secret to an unintended HTTPS endpoint. The response body is unbounded on success; HTTP error detail is capped at 2,048 characters.
9. **Secret privilege:** service-role access is server-only by convention, but service_role is a high-privilege credential that bypasses RLS. The current adapter requires broad table-level INSERT/SELECT for its flow; it is not a narrow per-operation security boundary.
10. **Concurrency and global rate:** the capture runner paces requests within one process, not across multiple workers/processes. It has no shared host-level concurrency lease or global request budget. It is a research capture tool, not a distributed scheduler.

### Mandatory shared transport contract before any scheduled runtime

- Source ID and exact origin/path scope must come from a senior-adjudicated registry; callers cannot submit arbitrary URLs.
- HTTPS only; reject URL userinfo, fragments where not meaningful, invalid ports, IP-literal hosts unless explicitly approved, non-allowlisted host/path, scheme downgrade and cross-origin redirects.
- Resolve all A/AAAA answers before connection and reject any prohibited address range; connect to the validated address while preserving TLS SNI/Host, and verify peer address to mitigate DNS rebinding. Revalidate each redirect target and DNS answer.
- No environment proxy; verified TLS only; bounded redirect count; per-request deadline; bounded compressed and decompressed bytes; MIME allowlist by reader; bounded JSON depth/item count/page count/attachment count.
- One request in flight per host initially; global and per-host budgets; obey robots and Retry-After; exponential backoff with jitter only for explicitly retryable transient states; circuit-break repeated failures. No CAPTCHA, login, anti-bot or robots bypass.
- Transport returns a typed result including requested/final URL, every redirect hop, resolved/peer address metadata (not secrets), status, safe headers, byte count, exact body hash, MIME, timing, and explicit failure state. Pure reader functions consume only this result and cannot make network calls.
- Never parse/emit a body when size, content encoding, MIME, redirect or peer validation fails. Failure is PARTIAL/BLOCKED, never EMPTY.

## 10. Change detection and identity contract (design proposal)

The existing `card_sha256` is a content-integrity hash for one immutable Stage 1 card. It is **not** a stable notice identity, source identity, lifecycle ID or deduplication key. Do not overload it.

### Identity layers

- **Source identity:** existing adjudicated assignment/source-route identity. A source route must distinguish separate notice, career, result and tender lists; a host alone is not enough.
- **Native item identity:** publisher-provided stable ID when present, namespaced by source-route ID and publisher/platform. Example: `source_route_id + native_type + native_id`.
- **Fallback item identity:** only when no native ID exists, use a canonicalised publisher detail URL scoped to source-route ID. Preserve original URL and observed redirects; canonicalisation rules must be explicit, reversible and conservative. Do not merge www/bare host, query variants, aliases or paths merely because they look similar.
- **Content revision identity:** immutable Stage 1 `card_sha256`; a changed hash means content differs, not necessarily a new business notice.
- **Capture identity:** unique poll/capture attempt ID plus a deterministic idempotency key derived from source-route ID, run ID and response/evidence digest. Retries of the same run must not create duplicate observation events.

### Snapshot state and diff rules

Every source poll ends in an explicit state: `COMPLETE_ITEMS`, `COMPLETE_EMPTY`, `PARTIAL`, `BLOCKED_ROBOTS`, `BLOCKED_POLICY`, `FETCH_ERROR`, `RATE_LIMITED`, `UNRECOGNISED`, or `MALFORMED`. Only complete states can become a baseline for comparison.

- First complete poll: emit baseline observations; do not claim new notices without prior baseline semantics.
- Same item identity + same card hash: `UNCHANGED` observation.
- Same item identity + changed card hash: append a new revision and `CONTENT_CHANGED_CANDIDATE`; never overwrite the prior Stage 1 card.
- New identity in a complete snapshot: `FIRST_SEEN_CANDIDATE`; human review before publication.
- Identity absent from a later complete snapshot: `MISSING_FROM_COMPLETE_SNAPSHOT` candidate only. Do not call it withdrawn, cancelled or deleted. Require a second consecutive complete snapshot or direct authoritative withdrawal evidence before escalation; keep it reviewable.
- Identity absent from PARTIAL/BLOCKED/ERROR/UNRECOGNISED/MALFORMED poll: emit no disappearance/removal event. Preserve the failed poll separately.
- Duplicate identity within one snapshot, conflicting native IDs, unstable URLs, parser drift or incomplete pagination: fail the snapshot as PARTIAL or QUARANTINED; do not choose a winner silently.
- Similar title, same PDF bytes, memo number, or content hash alone never proves business-level identity or correction/supersession.

### Append-only observation model (logical, not migration)

Reuse current Stage 1 and Stage 2 records where their approved contract fits. Any new lifecycle persistence requires a separately reviewed schema and owner approval. The logical entities are:
1. `source_poll`: source-route, attempt/run ID, start/end, poll state, completeness evidence, safe error code.
2. `source_snapshot_member`: poll ID, stable item identity, Stage 1 hash, ordinal/source page evidence.
3. `notice_revision`: identity, Stage 1 hash, first/last observed timestamps, provenance links; immutable.
4. `notice_observation_event`: FIRST_SEEN, UNCHANGED, CONTENT_CHANGED_CANDIDATE, MISSING_FROM_COMPLETE_SNAPSHOT, and explicit source withdrawal evidence; append-only and idempotent.
5. `review_decision`: reviewer, decision, reason, evidence, timestamp and target event/revision; append-only.
6. `publication_event`: only after explicit human approval; append-only record of publication/unpublication and the approved revision. No automatic publisher in Tier 1.

This is a logical contract proposal, not a claim that these tables exist.

## 11. Batch atomicity and recovery contract (design proposal)

The current adapter validates all card/enrichment pairs in memory, then makes separate Stage 1 and Stage 2 REST calls. That is **preflight batch validation plus per-row idempotency**, not atomic persistence.

Preferred future boundary, subject to approved schema/runtime design:
- A complete poll is assigned a stable `batch_id` and stored with expected item count, manifest digest and source-poll state `PREPARING`.
- Every row is staged idempotently under `batch_id`; each Stage 1 hash and Stage 2 enrichment version is checked against its immutable key.
- A single database transaction validates expected counts, unique identities, all Stage 1/2 references, source poll completeness and manifest digest, then changes the batch state to `COMMITTED`.
- Consumers can read only batches whose commit state is `COMMITTED`; staged or failed batches remain invisible to publication.
- If the database cannot provide a transaction boundary, use an explicit append-only batch manifest/commit marker and ensure every consumer filters strictly to committed manifests. This is weaker operationally and must be tested against concurrent readers/retries.
- On failure, preserve the batch as `INCOMPLETE`; retry the same batch idempotently or abandon it with a recorded reason. Never delete or mutate immutable source evidence to simulate rollback.
- A retry must verify identical payload for every reused idempotency key; conflicting content is a hard conflict/quarantine, never overwrite.
- Failure-injection tests must cover crash after any individual insert, duplicate delivery, retry after partial Stage 1, retry after partial Stage 2, concurrent retry, missing Stage 2, manifest count/hash mismatch, and consumer reads during PREPARING/INCOMPLETE.

No SQL, RPC, table, migration, live write or production access is authorised or performed by this proposal.

## 12. Human review and publication lifecycle (design proposal)

Default state is `PENDING_REVIEW`. Review decisions are separate immutable events:
- `APPROVE_CANDIDATE`: accept a specific candidate revision for public use.
- `REJECT_CANDIDATE`: retain evidence and reason; do not erase it.
- `NEEDS_MORE_EVIDENCE`: retain pending status and explicit missing evidence.
- `DEFER`: do not publish; specify review trigger/date.
- `MARK_CORRECTION_OF` / `MARK_SUPERSEDES`: require direct source evidence and reviewer; create a relationship event, never mutate the earlier notice.
- `MARK_WITHDRAWN`: require direct authoritative withdrawal/cancellation evidence; absence from a listing is insufficient.

Publication is a separate action and a separate append-only event. Only an explicitly approved revision may be published. A correction/supersession does not automatically unpublish or replace its predecessor until the reviewer makes that decision. No confidence score, classifier output, source diff or absence check can auto-approve or auto-publish.

Every reviewer decision retains reviewer identity, timestamp, reason, evidence reference, source poll, item identity and Stage 1 hash. Public projections must be derived from approved publication events only.

## 13. Revised B2G-5 gates and current disposition

- [x] Existing watcher/persistence source inventory.
- [x] Detailed source-level fetch/security review (Session 241); controls and gaps are explicitly separated.
- [x] Stable source/item/revision/capture identity proposal and safe snapshot diff semantics.
- [x] Append-only observation, review and publication logical lifecycle proposal.
- [x] Batch atomicity and crash/retry/visibility contract proposal.
- [ ] Resolve B2G-0 Worker/Cron vs M5 v2 M6/M7 scope hierarchy.
- [ ] Implement and adversarially test one shared SSRF-safe transport boundary (offline tests first; no live runtime).
- [ ] Implement and test pure source-snapshot diff engine against deterministic fixtures, after scope/contract review.
- [ ] Design stable item identity mapping for each reader family and explicit fallback handling.
- [ ] Design transaction/commit-marker mechanism and failure-injection tests.
- [ ] Define reviewer identity/permissions and public projection boundary.
- [ ] Measure representative source fan-out, body sizes, CPU, subrequests, storage growth and egress.
- [ ] Verify account-specific free-tier headroom without billing changes.
- [ ] Obtain separate approval before any live resource, database/schema/write, secret, cron or deployment action.

**Session 241 verdict:** architecture specification materially advanced; B2G-5 remains IN PROGRESS / DESIGN REVIEW. No runtime implementation or external side effect. Zero-cost feasibility remains NOT ESTABLISHED. B2F G-11 remains DEFERRED / OPEN / NOT SEALED.


## 14. Session 242 — offline transport-policy prototype (2026-12-06)

Added a deliberately network-free policy layer and adversarial unittest fixtures:
- `app/jobs/_watch/transport_policy.py`: source-ID/host/path allowlist policy, HTTPS-only URL validation, URL userinfo/fragment/nonstandard-port/IP-literal rejection, explicit redirect-chain validation, public-address validation using Python's `ipaddress`, response byte cap and MIME allowlist.
- `app/jobs/_tests/m5/test_transport_policy.py`: fixtures for valid scoped URL, HTTP/private/IP literal/userinfo/port/fragment/wrong-host/out-of-scope path rejection, mixed/private/empty DNS answer rejection, valid public DNS answers, off-host/excess redirects, byte cap, MIME rejection and non-bytes input.
- This is **policy validation over inputs/metadata**, not an HTTP client. It does not resolve DNS, pin a connection to validated addresses, inspect actual peer IP, stream-cap a response, or enforce proxy/TLS/robots/rate behavior. It must not be represented as production SSRF protection or wired into runtime until a real transport adapter and connection-boundary tests exist.
- Test source was committed, but execution was unavailable in this session: **NOT RUN; no PASS claim**. Next owner-run check: `python -m unittest app.jobs._tests.m5.test_transport_policy -v` from repo root (or run from the app/jobs tree with the project’s established test conventions).

B2G-5 remains IN PROGRESS / DESIGN REVIEW; scope conflict and free-tier feasibility remain unresolved. No network requests, live database, Worker/Cron, secrets, deployment, Actions dispatch or billing changes.


## 15. Session 243 — pure snapshot-diff engine prototype (2026-12-06)

Added:
- `app/jobs/_watch/snapshot_diff.py`: deterministic, side-effect-free comparison over explicit poll states and supplied identity/hash items. Complete snapshots distinguish `BASELINE_OBSERVED`, `UNCHANGED`, `CONTENT_CHANGED_CANDIDATE`, `FIRST_SEEN_CANDIDATE` and `MISSING_FROM_COMPLETE_SNAPSHOT`. Incomplete current polls return no item events; an incomplete previous poll followed by a complete poll establishes a new baseline rather than making unsupported change claims. Duplicate/empty identity or hash and COMPLETE_ITEMS/COMPLETE_EMPTY mismatches are rejected.
- `app/jobs/_tests/m5/test_snapshot_diff.py`: fixtures for first baseline, unchanged/changed/new/missing item events, incomplete current/previous polls, duplicate/invalid identities, complete-state consistency and unknown states.

The engine is a prototype over already-identified items and hashes. It does not derive publisher identity, read persisted history, validate capture completeness, or write events. Missing-from-complete is only a review candidate, not withdrawal/deletion. Python execution remains **NOT RUN**; no PASS claim. Exact test command: `python -m unittest app.jobs._tests.m5.test_snapshot_diff app.jobs._tests.m5.test_transport_policy -v` from repository root in a verified disposable checkout.


## 16. Session 244 — exact-candidate test integration (2026-12-06)

Confirmed the B2G-4.6 historical technical PASS and overall B2G-4 owner-accepted qualified seal from Sessions 238–239; this work does not reopen 4.6.

Added a Python unittest step to `.github/workflows/b2g42-acceptance.yml` to run both B2G-5 offline suites on the exact branch candidate before the existing Node/generator acceptance sequence:
`python -m unittest app.jobs._tests.m5.test_transport_policy app.jobs._tests.m5.test_snapshot_diff -v`.

Workflow change committed at `18ef99a4ecf3e3d895815214880e0ac9aaa04358`. Exact Actions run **47567825180** completed the Python 3.12 B2G-5 unittest step successfully; transport-policy and snapshot-diff tests **PASS**. Existing full acceptance steps through Jobs/Life generation, route/link/frozen-input checks also succeeded. Overall workflow failed only at generated-output push due remote non-fast-forward; artifact **15953091620** uploaded. Three Life output files differed in runner; remote was not updated by failed push. No force push.



## Session 245 — B2G-5 sub-milestone sequencing
Operational sequencing authority: `docs/b2g/B2G-5_SUBMILESTONE_DELIVERY_PLAN.md` (5.1–5.8). 5.1 scope hierarchy is IN PROGRESS/runtime BLOCKED; 5.3 transport is policy prototype only; 5.4 pure diff + offline tests PASS; 5.2 and 5.5–5.8 open/planned. Session 244 run 47567825180 tests and validation through generated output PASS; final push failed non-fast-forward; artifact 15953091620; three Life generated files differ in runner. Reconcile before rerun/push. Next: 5.1 scope decision memo, offline 5.2/5.4 refinement. No live network, persistence, Worker/Cron or deployment.


## Session 258 — review revision hash consistency addendum (2026-12-06)

The offline B2G-5.6 lifecycle now enforces canonical lowercase 64-hex SHA-256 for both the initial published revision and every proposed correction revision. This aligns its revision identity boundary with the capture, snapshot-diff and batch-manifest contracts. Tests use deterministic digest fixtures and reject short, overlong, uppercase, whitespace-padded and non-hex values. Exact candidate `212b94f206c07c0e47534ce5e5444388c596819f`; Actions run 47632844948 / run 111 SUCCESS with 77/77 Python tests and configured acceptance checks. Generated output commit `b31858bf1ad1d1eb514a2d45fc6f238169889cd5`; artifact 15980696126.

This closes only the offline revision-format consistency gap. No actor authentication, durable audit/evidence storage, publication endpoint, real source transport, Worker/Cron runtime or database transaction was added or proven. B2G-5 remains open; 5.1 scope reconciliation, 5.3 actual transport security, 5.5 whole-batch database atomicity/recovery, 5.7 account headroom and 5.8 broader integration/owner acceptance remain open.



## Session 259 — correction state-preservation regression (2026-12-06)

The B2G-5.6 review lifecycle regression now asserts that a proposed correction whose SHA-256 equals the current published revision is rejected, and that malformed/no-op correction attempts leave `pending_revision_hash` unset. Exact candidate `21ec9003344850449e4404916c446fd9609caae4`; Actions run 47633450799 / run 112 SUCCESS, 77/77 Python tests and configured acceptance workflow PASS. Generated output `e392d16c78b32fd992b85df31c332db44a3fb42c`; artifact 15981016179.

No production code or runtime scope changed. Authentication, durable audit/evidence, publication integration, secure live transport, database atomicity and owner scope reconciliation remain open.



## Session 260 — owner-approved offline-only B2G-5 seal (2026-12-06)

The owner approved Option A. B2G-5 is **SEALED WITH QUALIFICATIONS** for offline-only contracts/prototypes/tests/feasibility; scheduled Worker/Cron/network runtime is excluded from G5 and remains under M5 v2 M6/M7. B2G-5.1 scope conflict is closed for G5. The 5.3 real transport, 5.5 live DB atomicity/durable recovery, 5.6 authentication/durable audit/publication integration, 5.7 account headroom and independent-review gaps remain explicit carry-forward qualifications. 5.2/5.4 offline contracts and 5.8 exact-head vertical slice accepted on run 112. Exact tested candidate `21ec9003344850449e4404916c446fd9609caae4`; Actions 47633450799 SUCCESS, 77/77 tests; generated output e392d16c78b32fd992b85df31c332db44a3fb42c. See D-B2G-019 and Session 260 report.

Next additive B2G package is B2G-6 Watchdog Tier 2: walled-host/corroboration strategy. Read-only inventory/design only. GitHub Actions remains prohibited for Tier 2 unless separately authorized. B2G-6 is distinct from separate M6; M6 remains closed until explicit M5 owner acceptance.

