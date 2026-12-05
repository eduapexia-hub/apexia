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
