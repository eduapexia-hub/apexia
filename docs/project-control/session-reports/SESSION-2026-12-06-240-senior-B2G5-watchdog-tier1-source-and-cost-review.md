# Senior Session 240 — B2G-5 Watchdog Tier 1 source, security and zero-cost review

**Date:** 2026-12-06  
**Disposition:** B2G-5 ARCHITECTURE REVIEW IN PROGRESS; RUNTIME IMPLEMENTATION BLOCKED.

## 1. Repository continuity

- Repository: `eduapexia-hub/apexia`
- Branch: `senior/b2g-1-data-foundation-2026-12-01`
- Starting PR #15 head: `be8239c42041f6205b85fdbaa7171041b3122080`
- PR #15 remains OPEN / DRAFT / UNMERGED; base `senior/b2g-0-blueprint-reconciliation-2026-12-01`.
- Session 239 records the explicit owner acceptance of B2G-4 as SEALED WITH QUALIFICATIONS and release to B2G-5.
- B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

## 2. Source review

Inspected the B2G-0 blueprint, M5 baseline, M5 persistence proposal, Stage 2 schema reconciliation, M5 decisions/progress/carry-forward, M6 free-tier feasibility report, the validation-only migration, and all 14 modules under `app/jobs/_watch/` plus key M5 tests.

Key findings:
- The existing reader stack is substantial and should be reused; do not build a parallel reader/discovery layer.
- `family_reader.py` rejects incomplete/malformed batches before emitting cards, but this is an in-memory gate, not a database transaction.
- `persistence.py` uses service-role REST and separate Stage 1 / Stage 2 requests. It is idempotent per key with exact read-back checks, but it cannot guarantee all-or-nothing persistence across a complete batch; partial rows can remain after a later request failure.
- The Stage 1/Stage 2 migration is documented as applied only to `apexia-b2f-validation`. Production migration state is not verified. The M5 proposal says persistence adapter tests were authored but not executed in a project runtime; actual PostgREST HTTP tests and partial-failure/retry tests remain.
- Some capture probes have useful safeguards (fixed assignments, robots, same-origin redirects, timeouts, 2 MiB body cap, safe headers and pacing). These controls are not yet one uniform shared transport boundary across all readers. `discovery.py` accepts a caller-provided start URL/fetcher and checks next-link netloc; redirect/IP/egress enforcement must be centralised.
- No scheduler, source-diff lifecycle, business-level dedupe, correction/supersession model, review queue or publication gate is established by the current M5 Stage 1/2 contract.

## 3. Material scope conflict

B2G-0 describes a proposed Worker Cron + source-diff + Supabase append-only store + publication gate for B2G-5. However, `docs/m5/M5_BASELINE.md` says the old Worker/Cron M5 definition is superseded by M5 v2 and places scheduling/Worker/Cron outside M5 (M6/M7). The M5 persistence proposal also explicitly excludes scheduling, lifecycle, dedupe, correction/supersession and automatic publishing. Do not silently override these boundaries. B2G-5 remains design-only until the scope hierarchy is reconciled.

## 4. Current public free-tier evidence

Official Cloudflare documentation (checked 2026-12-06) lists Workers Free limits of 100,000 requests/day, 10 ms CPU per request/Cron invocation, 128 MB memory, 50 subrequests/request, six simultaneous outgoing connections and five Cron Triggers/account. No representative Worker-compatible benchmark or full source fan-out measurement exists.

Official Supabase documentation lists Free plan limits of two active projects, 500 MB database, 5 GB uncached + 5 GB cached egress and 1 GB storage; low-activity Free projects may pause after a week. Over-quota egress can eventually restrict API calls with HTTP 402, not charge the Free plan. Account-specific project allocation and quota headroom were not inspected.

References:
- https://developers.cloudflare.com/workers/platform/limits/
- https://developers.cloudflare.com/workers/configuration/cron-triggers/
- https://supabase.com/pricing
- https://supabase.com/docs/guides/platform/free-project-pausing
- https://supabase.com/kb/faqs/platform/exceed-egress-quota

**Verdict: NOT ESTABLISHED.** Free tier may be possible for a constrained workload, but there is no evidence yet that the full proposed watcher fits CPU/subrequest/database/egress/availability limits. No billing or account setting was inspected or changed.

## 5. Work completed and not completed

- Created `docs/b2g/B2G-5_WATCHDOG_TIER1_ARCHITECTURE_REVIEW.md` as a draft design/threat-model/acceptance contract.
- No source code, tests, database, schema, secrets, Workers, Cron Triggers, GitHub Actions, deployment or billing configuration changed.
- No tests or runtime benchmarks were run.
- No live Supabase project was queried.
- No junior task was assigned.

## 6. Next actions

1. Reconcile the B2G-5 versus M5 v2/M6 scheduling boundary.
2. Complete a line-by-line fetch-boundary review and define a single allowlisted, SSRF-resistant transport contract.
3. Specify stable source/item identity, immutable observation events, diff semantics and human review lifecycle.
4. Design atomic batch persistence and recovery/replay without modifying the validation or production database.
5. Measure representative source workloads and calculate Cloudflare/Supabase resource use.
6. Keep all live runtime work blocked until design gates and separate owner approvals are satisfied.

---
End of Session 240.
