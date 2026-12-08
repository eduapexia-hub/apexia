# Apexia Jobs — Senior Session 345

**Date:** 2026-12-08  
**Task:** Complete and seal B2G-8.1 offline product contract and freshness semantics  
**Role:** Sole Senior — project controller / architect / reviewer  
**Repository:** `eduapexia-hub/apexia`  
**Working branch:** `senior/b2g80-close-b2g81-entry-2026-12-08`  
**Starting branch head:** `a4ef3d62ac44af3a3141949c4487c9589816d5eb`

## 1. Owner instruction and authority

Owner instructed: “Ok then plz start off with 8.1 and seal it off completely.”

This was treated as authorisation to complete and accept a conservative product-contract baseline for 8.1. It does **not** authorise application/service-worker/manifest/UI/server/database changes, implementation, deployment, billing or any production mutation. 8.3 remains separately gated.

## 2. Repository baseline and continuity

Recovered the prior Session 344 work on branch `senior/b2g80-close-b2g81-entry-2026-12-08`, including:
- B2G-8.0 source-level inventory and its 37-route classification.
- B2G-8.1 draft and its unresolved TTL/route/copy/acceptance items.
- PR #19, OPEN / DRAFT / UNMERGED, with no merge or deployment.

B2G-8.0 remains COMPLETE WITH QUALIFICATIONS — SOURCE-LEVEL INVENTORY. The pinned source baseline for its inventory is `ccdaf5d66e9cf169ae2f5db693a37fd061fd43a1`; no runtime behaviour is inferred from that source inspection.

## 3. Work completed in 8.1

Published the governing contract:
`docs/b2g/B2G-8.1_OFFLINE_PRODUCT_CONTRACT_AND_FRESHNESS_SEMANTICS_2026-12-08.md`

It now contains:
1. Explicit offline capability vocabulary and deny-by-default cache principle.
2. Numeric freshness maxima and stale ceilings for build assets, brand assets, legal/editorial pages, lesson/topic content, seed tests, bank manifests and shards.
3. checkedAt vs publishedAt vs contentVersion semantics, including absence/clock caveats.
4. Stale rules that prohibit stale current affairs, official notices, live boards and Supabase/database-published content.
5. Route-by-route offline policy for all 37 Next route/page entry points.
6. Hard exclusions for auth, account, admin, personal, notifications, cross-origin, API, Supabase and mutation responses.
7. Explicit separation of Cache Storage from existing device-local student state.
8. Offline startup, failed-live-request, local-write failure and reconnection rules.
9. Cache-write validation requirements handed to 8.2.
10. Update/activation/rollback product requirements handed to 8.2.
11. Proposed canonical English copy and Bengali/Hindi translations.
12. Acceptance matrix, qualifications, non-goals and 8.2 handoff.

The earlier draft was marked SUPERSEDED and points to the governing final contract.

## 4. Key policy decisions

- Cache only exact, explicitly allowlisted public content; never cache merely because a request is same-origin GET.
- Auth/account/admin/personal/notifications and all Supabase/database/live responses remain network-only and excluded from Cache Storage.
- Legal/editorial pages: 7-day freshness, up to 30-day stale fallback.
- Public lesson/topic payloads: 7-day freshness, up to 30-day stale fallback only with exact identity/integrity validation.
- Seed test content: 24-hour freshness, up to 7-day stale fallback only when versioned and integrity-validated.
- Bank manifest: refresh every 12 hours; maximum 72-hour offline age. Shards must be manifest-bound and integrity-validated; retain current and one previous manifest only.
- Hashed assets are immutable; retain current and one previous known-good build namespace.
- Official notices/current affairs/live boards and DB-published content have no stale Cache Storage fallback under 8.1.
- Local progress/answers/history remain in the existing device-local store; no sync/backup claim.

These are contract maxima. 8.2 must design the actual storage bounds, integrity checks, eviction and safe update lifecycle without relaxing the policy.

## 5. Acceptance and qualifications

**B2G-8.1: COMPLETE WITH QUALIFICATIONS — OWNER-AUTHORISED CONTRACT BASELINE.**

Owner instruction was taken as acceptance of this conservative contract baseline. Independent human review was NOT PERFORMED; no independent sign-off is claimed. The owner-authorised single-reviewer route is explicitly recorded. Bengali/Hindi strings are proposed copy and require native-language product review before release. Runtime, browser, device, accessibility and performance validation were not performed and remain later-gate work.

## 6. Project-control records updated

Updated:
- `docs/project-control/CURRENT_STATE.md`
- `docs/project-control/SESSION_LOG.md`
- `docs/project-control/MASTER_ROADMAP.md`
- `docs/project-control/ACCEPTANCE_GATES.md`
- `docs/project-control/WORK_REGISTER.csv`

The work register records 8.1 as owner-authorised contract baseline, not implementation. The earlier 8.1 draft is explicitly superseded.

## 7. What was not done

No application, service-worker, manifest, UI, server-header, Supabase/RLS, auth, push, database, production or deployment change. No build, test suite, browser, offline simulation, device, accessibility, CI/Actions, network endpoint, billing or paid service action. No private response was asserted to have been cached. No implementation success is claimed.

## 8. Next milestone

B2G-8.2 — Cache integrity, privacy/security and update design — may begin as **design-only**. Required outputs: exact request/response allowlists, threat model, manifest/hash/schema validation, bounded storage/eviction/quota behaviour, staged activation/rollback/multi-tab contract and a route/exclusion test matrix.

B2G-8.3 reuse-first implementation remains NOT AUTHORIZED. Obtain separate explicit owner approval before code changes. B2G-8.4 UX, 8.5 device/accessibility and 8.6 performance/regression/qualified closure remain not started.

## 9. Publication

The work is being recorded on PR #19: https://github.com/eduapexia-hub/apexia/pull/19. It remains OPEN / DRAFT / UNMERGED. No merge or deployment was performed.

