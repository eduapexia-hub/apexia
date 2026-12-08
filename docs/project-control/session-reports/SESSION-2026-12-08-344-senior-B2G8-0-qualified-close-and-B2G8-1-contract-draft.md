# Apexia Jobs — Senior Session 344

**Date:** 2026-12-08  
**Task:** Finish B2G-8.0 and enter B2G-8.1  
**Role:** Sole Senior — project controller / architect / reviewer  
**Repository:** `eduapexia-hub/apexia`  
**Starting branch:** `senior/b2g73-integrated-design-2026-12-07`  
**Starting SHA:** `ccdaf5d66e9cf169ae2f5db693a37fd061fd43a1`  
**Working branch:** `senior/b2g80-close-b2g81-entry-2026-12-08`

## 1. Owner instruction

Owner explicitly requested: “Please finish off with 8.0 and enter 8.1.” This authorizes repository-only inventory completion and 8.1 contract drafting. It does not authorize service-worker implementation, production changes, database changes, CI/build execution, deployment or billing.

## 2. Governance and records recovered

Read the Library copy of `ApexJobMasterGPT.md`, including the mandatory session archive, source-of-truth, end-of-session and no-overclaim requirements. Recovered the current project-control centre, B2G-7→9 blueprint, Sessions 341–343 and exact branch head. B2G-7.3 remains SEALED WITH QUALIFICATIONS — OWNER ACCEPTED under D-B2G-026; independent human review was waived by owner and was not performed. That exception does not transfer to B2G-8. B2-F G-11 remains DEFERRED. M5 remains NOT ACCEPTED; M6 remains gated.

## 3. Investigation performed

- Verified starting branch head `ccdaf5d66e9cf169ae2f5db693a37fd061fd43a1` and recursive Git tree of 4,530 entries.
- Enumerated all 37 `app/**/page.tsx` / route entry points and source-inspected them; 37/37 classified at route-entry level.
- Inspected exact PWA files: `public/sw.js`, `public/manifest.json`, `components/PwaSetup.tsx`, `components/PushSetup.tsx`, `app/layout.tsx`, `next.config.ts`.
- Traced major dependencies: bankClient, student store, livepool, Supabase client, DbPublic, AutoSeries, Practice, OwnerGate, LearnJourney, LearnProgress, bridge, TestPlayer and LessonTracker.
- Reconciled the worker's explicit path exclusions, broad same-origin GET fallback, CORE precache, bank shard cache, immediate skipWaiting, old-cache deletion and generic homepage fallback against route sensitivity.

## 4. Findings

1. Existing PWA stack exists; reuse it. No competing worker is warranted.
2. Service worker excludes only /api, /admin and /auth, then network-first caches other same-origin GETs. /login, /dashboard, /desk and /onboarding are not explicitly excluded. This is a cache-eligibility risk, not proof of private response caching.
3. CORE includes /onboarding and /notifications and several mixed live-data routes.
4. User profile, follows, progress, mistakes and test history live in localStorage; this is distinct from Cache Storage and must remain so.
5. Bank manifest/shards are public static data candidates, but arbitrary /bank paths must not be cacheable without manifest validation.
6. Supabase-backed live content and admin/auth/push operations need explicit network-required semantics.
7. Current offline banner wording overstates demonstrated coverage.
8. No visible max-age, cache-entry/byte limit, LRU/eviction, quota recovery or stale-data policy in the worker.
9. Immediate skipWaiting and deleting all other caches create update/rollback questions.
10. Installability, icons, browser differences, actual offline operation, runtime privacy and accessibility remain unverified.

## 5. B2G-8.0 disposition

**COMPLETE WITH QUALIFICATIONS — SOURCE-LEVEL INVENTORY.**

Exit is met for the inventory/claims-review purpose: all 37 route entry points are enumerated/classified and material PWA/data boundaries are traced. Runtime, browser, device, cache-content and accessibility verification are not part of the source inventory closure and remain explicitly open for later gates. See `docs/b2g/B2G-8.0_EXISTING_PWA_IMPLEMENTATION_AND_CLAIMS_INVENTORY_2026-12-08.md`.

## 6. B2G-8.1 entry

Started `docs/b2g/B2G-8.1_OFFLINE_PRODUCT_CONTRACT_AND_FRESHNESS_SEMANTICS_DRAFT_2026-12-08.md`.

The draft defines capability vocabulary, feature-by-feature offline semantics, privacy exclusions, candidate content classes, response validation, stale/fallback behaviour, update/recovery dependencies and acceptance gates. Numeric TTLs remain OPEN pending evidence and product review. 8.1 is IN PROGRESS / DRAFT / NOT APPROVED / NOT SEALED. 8.2 security/cache/update design is downstream; 8.3 implementation remains separately gated.

## 7. Files changed

- Added B2G-8.0 inventory and claims report.
- Added B2G-8.1 offline product contract/freshness draft.
- Added this Session 344 report.
- Updated CURRENT_STATE, SESSION_LOG, archive README, ACCEPTANCE_GATES, MASTER_ROADMAP and WORK_REGISTER.
- No application code, service worker, manifest, data, schema, database, auth, secrets or production files changed.

## 8. Tests and limitations

No build, test suite, browser, offline simulation, device, accessibility, Actions, network endpoint, Supabase, database, deployment or billing action was performed. All findings are static source observations at the pinned SHA. No claim of exploit, private response caching or offline feature success is made. No junior task was assigned. No independent human reviewer participated; this is a senior-authored source inventory and contract draft, not independent review.

## 9. Next action

Continue B2G-8.1: propose numeric freshness windows per content class, map official/public content checked-at provenance, finalize route-level offline capability matrix and multilingual copy. Obtain review/owner acceptance of the contract before B2G-8.2 is treated as approved. Do not implement until the separate 8.3 gate.

## 10. Publication and PR

Created draft PR #19: https://github.com/eduapexia-hub/apexia/pull/19 — OPEN / DRAFT / UNMERGED, base `senior/b2g73-integrated-design-2026-12-07`, head `senior/b2g80-close-b2g81-entry-2026-12-08`. PR creation head SHA was `77a37196755fd0522a2d6f61c6eeeb492930f428`; this report/control metadata update is subsequently committed on the same PR branch. No merge or deployment.
