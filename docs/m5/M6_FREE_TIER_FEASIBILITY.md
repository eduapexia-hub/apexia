# M6 free-tier feasibility — REPORT ONLY (no scheduler is activated in M5)

Status: DRAFT for gate G8/G9 evidence. Branch `jobs/m5-readers`. Base `main` 39f0929b5b389dfee6036e9c20e69b67d5449327.
Nothing in this report creates a cron, worker, scheduler or deployment. Conclusion in §6: **NOT ESTABLISHED** (see reasons).

## 1. Counting basis (never mixed)

Every number below is labelled as one of: **HTTP requests to source origins**, **Worker invocations**, or **subrequests per invocation**. Source-origin fetches are not Worker invocations, and worker limits are not source limits.

## 2. Base polls per day (Blueprint v2 cadence targets)

Formula (directive §11): base polls/day = 96 × HOT + 24 × WARM + 4 × COOL + 1 × COLD.

Input: `docs/NUMBERS.json`, key `tables/cadence_table` (generated_at `2026-11-21T06:45:56Z`, generator `apexia_kit/tools/gen_numbers.py`, recorded repo_commit `f6844f1`; this differs from the current `main` 39f0929 and is recorded as a provenance note, not a silent change).

| cadence | hosts (cadence_table) | polls per host per day | polls/day |
|---|---:|---:|---:|
| HOT | 6 | 96 | 576 |
| WARM | 41 | 24 | 984 |
| COOL | 123 | 4 | 492 |
| COLD | 4 | 1 | 4 |
| none (unscheduled, NOT polled) | 44 | 0 | 0 |
| **total watch rows** | **218** | | **2,056** |

Arithmetic: 576 + 984 + 492 + 4 = **2,056 base polls/day**. Check: 6 + 41 + 123 + 4 + 44 = 218 (matches `watch rows`). The 44 unscheduled rows are not scheduled by assumption. The old "12-HOT" assumption is not used.

Unit: **HTTP requests to source origins, listing page 1 only**, per day, for the 218-row watch set.

## 3. Multipliers that are NOT yet measured (OPEN)

Base polls exclude the following. Each needs a measured or source-backed value before M6 can be sized:

| multiplier | unit | status |
|---|---|---|
| extra listing pages per poll (pagination) | source requests/day | OPEN — per-host page counts not measured for all 218 rows |
| detail pages followed | source requests/day | OPEN — not measured |
| attachment metadata requests | source requests/day | OPEN — not measured; directive forbids unbounded attachment fetches |
| archive API calls (Wayback availability/CDX) | archive requests/day | OPEN — only used for source-limited hosts; count not established |
| archive replay bodies | archive requests/day | OPEN |
| retry policy | requests | none by design (no hidden retries; R5), so 0 retries is a design statement, not a measurement |
| redirects | requests | OPEN — not measured |

## 4. Free-tier limits (checked at official pages)

Sources checked in this session (fetch date 2026-11-24):

- Cloudflare Workers limits — https://developers.cloudflare.com/workers/platform/limits/ . **Verified** on the page: Workers Free: **100,000 requests/day**; **CPU 10 ms per HTTP request**; memory **128 MB** per isolate; **subrequests 50 per request**; **6 simultaneous outgoing connections per request**; **5 Cron Triggers per account**; cron CPU 10 ms per Cron Trigger invocation.
- Supabase pricing — https://supabase.com/pricing . **Verified** on the page: Free plan **5 GB egress** and **5 GB cached egress**; **500 MB database size**; **1 GB file storage**; "Free projects are paused after 1 week of inactivity"; limit of 2 active projects.
- Supabase Edge Functions **500,000 invocations** (Free): directive-cited, **NOT re-verified** this session (the platform page returned did not show it). Recorded as UNVERIFIED.
- GitHub Actions billing — https://docs.github.com/en/billing/concepts/product-billing/github-actions . **Verified** on the page: for **private repositories**, standard runner compute draws from the account's monthly **included compute usage**; storage has separate allowances; the public-repository free rule does **not** apply to this private repo. The **2,000 included minutes/month** and **500 MB artifact** figures in the directive are **NOT re-verified** this session (not shown in the fetched chunk).
- GitHub account plan and included balance: **OPEN**. Not inspected from this sandbox (no billing read access in this session). Per directive §11, the quota is marked OPEN and the public-plan bound is shown.

## 5. Per-invocation boundaries (what an M6 design must respect)

- **50 subrequests per inbound request** (Cloudflare Free). A single host run with 1 listing + P pages + D details + A attachment checks must satisfy 1 + P + D + A ≤ 50, or be split into multiple invocations. P, D and A are not yet measured (§3), so this boundary cannot be met or refuted.
- **10 ms CPU per request** (Cloudflare Free). The M5 reader is standard-library Python. Its CPU cost per listing page has **not been measured** in any Worker-equivalent runtime. This is a **RISK**, not a result.
- **5 Cron Triggers per account** (Cloudflare Free). M6 cadence classes (HOT/WARM/COOL/COLD) = 4 classes, so the count fits, but only if no additional triggers are added. No trigger is created in M5.
- **100,000 requests/day** (Cloudflare Free). Base listing polls alone are 2,056 per day = **2.06 %** of the 100,000 requests/day limit (numerator 2,056 base polls; denominator 100,000 requests/day; period 1 day; source: Cloudflare limits page above). This does not include §3 multipliers.
- **Supabase Free**: 500 MB database and 5 GB + 5 GB egress; projects **pause after 1 week of inactivity**. A free project cannot be relied on for continuous M6 runtime; this is a design constraint for M6.

## 6. Conclusion for M6

Verdict: **NOT ESTABLISHED.**

- The base listing-poll count (2,056/day) fits the Cloudflare Free 100,000 requests/day limit with large headroom, **on the base count alone**.
- It is not established that a full M6 cadence fits free tiers, because: (a) the per-host page, detail and attachment multipliers are unmeasured (§3); (b) the 50-subrequest and 10 ms CPU per-invocation limits are unmeasured for real host runs (§5); (c) the GitHub plan and included balance are not inspected (OPEN); (d) the Supabase Edge invocation figure is unverified.
- A reduced-frequency or batched design is the likely route to feasibility, but that is a decision for M6 with measurements, not a claim in M5.

## 7. AGENT DECISIONS

- AD-M5-Q1: base-poll formula uses the NUMBERS.json cadence_table (218 rows; 44 unscheduled excluded). Reason: directive §11. Reversal: if the watch config changes, recompute from the file.
- AD-M5-Q2: the 2,056 figure is a **HTTP-request** count for listing page 1 only, never a worker-invocation count. Reason: §11 requires no mixing. Reversal: when per-invocation measurements exist, add a separate invocation table.
- AD-M5-Q3: the Supabase Edge 500,000 figure and the GitHub 2,000-minute figure are recorded as UNVERIFIED rather than dropped. Reversal: verify on the official pages or in the account.

## 8. Sources

- https://developers.cloudflare.com/workers/platform/limits/
- https://supabase.com/pricing
- https://docs.github.com/en/billing/concepts/product-billing/github-actions
- Local: `docs/NUMBERS.json` (`tables/cadence_table`), `docs/m5/evidence/register_source/P4_PARSE_READINESS.md`
