# Senior Session 241 — B2G-5 fetch security, source diff and review contract

**Date:** 2026-12-06  
**Disposition:** B2G-5 ARCHITECTURE SPECIFICATION ADVANCED; DESIGN REVIEW CONTINUES; RUNTIME BLOCKED.

## 1. Starting state and continuity

- Repository: `eduapexia-hub/apexia`
- Branch: `senior/b2g-1-data-foundation-2026-12-01`
- Exact PR #15 head at session start: `1abaaca91114347efa98ec366846281831b83490`.
- PR #15: OPEN / DRAFT / UNMERGED; base `senior/b2g-0-blueprint-reconciliation-2026-12-01`.
- Master operating agreement `ApexJobMasterGPT.md` reread from Library in full. Followed evidence-first, exact-SHA, no-unapproved-side-effect, durable-control-centre and new-session-report requirements.
- Session 240 source inventory and architecture draft recovered; Session 239 owner acceptance of B2G-4 remains authoritative.
- B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

## 2. Exact source files reviewed

At exact starting SHA `1abaaca...`, reviewed:
- `app/jobs/_watch/discovery.py`
- `app/jobs/_watch/wp_capture_probe.py`
- `app/jobs/_watch/wp_rest.py`
- `app/jobs/_watch/custom_host_capture_probe.py`
- `app/jobs/_watch/source_capture.py`
- `app/jobs/_watch/persistence.py`
- `app/jobs/_watch/contract.py`
- `app/jobs/_watch/family_reader.py`
- `app/jobs/_tests/m5/test_persistence.py`
- `app/jobs/_tests/m5/test_family_reader.py`

This was a static source review; no Python tests, network probes or live database calls were run.

## 3. Security findings

Strengths confirmed:
- Fixed custom-host assignments are validated for duplicate identity, host/root equality and same-origin route before capture.
- WordPress capture uses public GET, robots checks, verified default TLS, disabled environment proxies, 20-second timeout, 2 MiB saved-body cap, single attempt, 1.05-second minimum pacing and same-origin redirect rejection.
- WP media resolution checks relation/next-link origin, reported final URL and reported redirect hops; it retains incomplete page/record outcomes.
- Capture metadata allowlists safe headers and hashes exact bytes when supplied as bytes.
- Family reader rejects partial/malformed batches; Stage 1 checksum and Stage 2 deterministic enrichment are verified.

Gaps confirmed:
- Capture `origin_key` permits HTTP and does not resolve/reject private, loopback, link-local, multicast, reserved or metadata IP addresses. Same-origin redirect policy does not prevent DNS rebinding or a hostname resolving to a prohibited address.
- Fixed assignments reduce arbitrary target input but do not constitute an egress firewall. `discovery.py` and WP REST readers rely on injected fetchers; transport security is caller-dependent.
- Generic injected fetcher forms may omit final URL/redirect-chain evidence. A missing redirect chain is not proof no redirect occurred.
- Capture stores unknown MIME as binary rather than rejecting it. Reader functions cannot enforce compressed/decompressed byte limits. Persistence success path reads the entire response without a size cap.
- Capture pacing is process-local, not a distributed per-host/global rate limit.
- `persistence.py` accepts any HTTPS Supabase URL and sends the service-role key to it; no project-ref/environment destination allowlist exists in the adapter. Service role is high privilege and bypasses RLS.
- `persistence.py` performs sequential row-level REST calls; it is not an atomic whole-batch transaction. This is already recorded in Session 240 and remains open.

## 4. Architecture specification added

Updated `docs/b2g/B2G-5_WATCHDOG_TIER1_ARCHITECTURE_REVIEW.md` with:
- Mandatory shared HTTPS-only, allowlisted, SSRF/DNS-rebinding-resistant transport contract.
- Redirect, peer-address, body/decompression, MIME, parser, timeout, concurrency and rate-budget controls.
- Stable identity layers separating source route, publisher-native item ID, conservative URL fallback, immutable Stage 1 content revision hash and capture idempotency.
- Explicit poll states and snapshot diff rules. Incomplete/blocked/unrecognised polls cannot create disappearance events. Absence from complete snapshots is only a review candidate, never automatic withdrawal.
- Append-only logical observation/revision/review/publication entities, without claiming those tables exist.
- Transactional batch manifest/commit boundary, replay/idempotency and crash/failure-injection test contract.
- Human review decisions and a separate publication event; no auto-approval or auto-publication.
- Revised B2G-5 acceptance checklist.

## 5. Scope, cost and authority boundaries

The B2G-0 Worker/Cron Tier 1 proposal vs M5 v2 M6/M7 scheduling boundary remains unresolved. The review remains design-only. Free-tier workload and account-specific quota headroom remain NOT ESTABLISHED.

No code/runtime, tests, source network requests, Worker, Cron, Supabase project/schema/migration/write, secret, deployment, Actions dispatch, billing or paid service was touched. No junior task was assigned; no independent reviewer participated.

## 6. Exact changes and next actions

- Updated: `docs/b2g/B2G-5_WATCHDOG_TIER1_ARCHITECTURE_REVIEW.md`.
- Created: this Session 241 report.
- Updated: session archive README and project-control status/evidence/acceptance/work-register records.
- No application source or canonical data changed.

Next:
1. Reconcile B2G-0 vs M5 v2/M6 scheduling authority.
2. Build a separate, offline-only transport-policy prototype and adversarial tests before wiring any reader.
3. Build a pure deterministic snapshot-diff prototype with fixtures for complete/partial/empty/error/duplicate/changed/removed records.
4. Review stable source/item identity per reader family and no-guess fallback.
5. Design a transaction/commit-marker implementation and offline failure injection.
6. Measure workload and verify free-tier headroom without changing account/billing.
7. Only then request any separate live resource/database/secret/cron/deployment approval.

**End-of-session state:** B2G-5 architecture design advanced; not technically complete, not runtime-enabled, not zero-cost-proven. B2F G-11 deferred.

## 7. End-of-session repository verification

- All new/updated Session 241 files and project-control records were fetched back successfully from GitHub after commit.
- The final GitHub commit that writes this report is the session's end-of-session commit; the live PR head is independently checked in the accompanying owner handover.
- PR #15 remains OPEN / DRAFT / UNMERGED. No deployment or merge occurred.
