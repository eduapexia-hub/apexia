# Senior Session 391 — B2G-9.0 complete product-surface and traceability inventory (2026-12-09)

## Instruction and authority
Owner instruction: continue and finish B2G-9.0. Scope remains the read-only inventory/traceability gate released by D-B2G-030. No application implementation, canonical data edits, source acquisition, external production testing, Actions dispatch, database/auth/RLS/secrets, deployment, billing or PR merge was authorised or performed.

## Bootstrap and repository state
- Read the complete Library copy of `ApexJobMasterGPT.md` (v2.0, 136 lines), archive README and Sessions 386–390, current project-control records, B2G-7-to-9 blueprint, current work register and PR #27.
- Repository: `eduapexia-hub/apexia`.
- Start branch: `senior/b2g90-product-surface-inventory-2026-12-09`.
- Starting branch SHA: `a6f993265bef58f46ee06342ca149315e5080185`.
- PR #27: OPEN / DRAFT / UNMERGED; base `senior/b2g86-performance-regression-2026-12-09` (the B2G-8.6 PR #26 branch). No merge or deployment.
- Sole senior execution. No junior task was assigned or used; no independent reviewer was available in this session.

## Exact inventory results

### 1. Sitemap and generated Jobs route reconciliation
- Committed `public/sitemap.xml`: 732 unique URLs; zero duplicate URL strings.
- 688 Jobs URLs and 44 non-Jobs app URLs.
- The 44 non-Jobs URLs exactly equal the 44 entries in `app/jobs/_gen/app_sitemap_allowlist.json` (zero missing and zero extra).
- The 688 Jobs sitemap URLs exactly equal the committed generated Jobs `index.html` route set when the separate Life Engine subtree is excluded. Set reconciliation: 688/688 sitemap targets present, zero sitemap-only missing targets and zero generated Jobs route orphans.
- The route inventory CSV has 732 rows. Each row maps route family, target artifact, generator/source, canonical input/contract, existing test evidence lead, assigned Senior test owner and planned test contract.
- Jobs HTML inventory: 726 files in `public/jobs`: 688 sitemap-listed Jobs pages plus 38 Life Engine pages. The 38 Life Engine pages are intentionally excluded by `feeds.mjs` (`EXCLUDE_TOP = ['life', ...]`) and carry `noindex, nofollow, noarchive`; they remain a separate M3-owned product surface, not missing sitemap pages.
- Generated Jobs families mapped to the generator source blocks: home/about/sites/categories/authority details/exams/exam details/posts/post details/departments/notices/vacancies/registers/downloads/search. Each generated route is mapped to the relevant committed Jobs JSON/relations/source contract and its existing regression lead.
- Search index: 662 records / 659 distinct URL strings / zero missing generated target files. Four register records intentionally share `/jobs/registers/`; seven notice records use fragment URLs on `/jobs/notices/`. These are shared-route/fragment semantics, not seven additional route files.

### 2. Next app source routes and concrete sitemap URLs
- Exact source tree: 37 `app/**/page.tsx` entries plus one JSON route handler (`app/learn-journey-index.json/route.ts`).
- All 44 public app sitemap URLs map to a concrete static route source or dynamic source pattern. Dynamic families are exams, learning subjects, learning lesson details and test details; source data owners and existing test leads are carried into the traceability CSV.
- `next.config.ts` confirms `output: 'export'`. The 44 expected `out/**` targets are recorded. Qualification: the per-path Next export inventory from the B2G-8.6 exact CI audit is not retained as a repository artifact. Session 385 records 2,024 generated HTML files on exact candidate `7b0470bccd369ee39c94a87cedd1973391d5e787`, but aggregate count does not prove each app route's rendered/HTTP behavior. No per-path success is claimed.
- All 38 source entries now have a source/route contract, expected artifact, sitemap disposition, existing test evidence lead, assigned Senior test owner and planned test-contract ID.
- `/desk` is an intentionally unlinked, non-sitemap owner shortcut that redirects to `/admin`; this is documented as an intentional private navigation entry, not an orphan.
- `/learn-journey-index.json` is consumed by `components/LearnJourney.tsx` only when device-local progress exists; its payload is a lesson lookup, not a syllabus or readiness assessment.

### 3. Shared component consumer map
- All 40 component source files are inventoried with direct or nested consumer routes, data/state contracts, existing test evidence, assigned Senior test owner and qualifications.
- Dynamic admin panels are mapped to `app/admin/page.tsx`; nested lesson components (DeepLesson → RankingEvidence → RankingTransfer / NonverbalDiagrams) are mapped to the lesson-detail route.
- No confirmed unreferenced component was found in the 40-file inventory. This is a source import/consumer map, not runtime lazy-load verification.
- Existing test leads are distinguished from dedicated coverage. Several components have only adjacent B2G-2/B2G-8.4 source tests or no dedicated component test.

### 4. Client state and persistence
Expanded the prior 12-row inventory to 22 surfaces, including profile/follows/study days/lesson progress and legacy keys/backups/mistakes/test history/in-progress answers/language/site settings/since-visit/ranking activities/push dismissal and subscription/PWA dismissal/admin PIN and unlock/LiveBoard session snapshot/Jobs search memory and URL state/service-worker registration.
- Local browser data is not cross-device persistence. Profile sync is conditional; no sync was identified for most student progress/history/preferences.
- LiveBoard's 60-second `sessionStorage` snapshot is not service-worker Cache Storage or offline content.
- PushManager subscription is sent to the Supabase push-lifeline endpoint; backend retention, unsubscribe/delete and account association were not reviewed.
- Admin's local PIN is separate from the Supabase-backed OwnerGate; it is not treated as server-side authorization.
- Onboarding requests `ipapi.co/json` city/region data in the profile flow; privacy/consent disclosure crosswalk remains for B2G-9.3.
- TestPlayer in-progress answers are component state in the inspected component; result history is written after submit. Its “answers auto-save as you tap” copy remains a candidate truthfulness discrepancy for B2G-9.2.
- The current worker remains network-only; no Cache Storage content reads/writes were enabled.

### 5. Findings and orphan/undocumented consumer register
Created a 16-item disposition register. It explicitly lists: the missing per-path Next export artifact qualification; intentional Life sitemap exclusion; intentional `/desk` private shortcut; LearnJourney JSON consumer; register shared-target and notice-fragment semantics; department search being withheld; TestPlayer autosave copy discrepancy; onboarding IP lookup; admin local-PIN boundary; push lifecycle retention; local-only progress; static Jobs freshness semantics; Jobs search no-JS limitation; component orphan review; and future test-owner coverage.
No finding was deleted or silently waived. Later milestone owners and actions are assigned.

## New repository artifacts
1. `docs/b2g/B2G-9.0_COMPLETE_SITEMAP_ROUTE_TRACEABILITY_SESSION391_2026-12-09.csv` — 732 route rows (688 Jobs + 44 app).
2. `docs/b2g/B2G-9.0_APP_ROUTE_SOURCE_AND_TEST_OWNER_MATRIX_SESSION391_2026-12-09.csv` — 38 app source entries (37 pages + one route handler).
3. `docs/b2g/B2G-9.0_LIFE_ENGINE_NON_SITEMAP_ROUTE_INVENTORY_SESSION391_2026-12-09.csv` — 38 separate M3 Life Engine HTML routes.
4. `docs/b2g/B2G-9.0_SHARED_COMPONENT_CONSUMER_AND_TEST_OWNER_SESSION391_2026-12-09.csv` — 40 component rows.
5. `docs/b2g/B2G-9.0_COMPLETE_CLIENT_STATE_PERSISTENCE_INVENTORY_SESSION391_2026-12-09.csv` — 22 state/persistence rows.
6. `docs/b2g/B2G-9.0_FINDINGS_ORPHANS_AND_FOLLOWUP_DISPOSITION_SESSION391_2026-12-09.csv` — 16 findings/dispositions.

Previous Sessions 388–390 route, search-index and initial persistence artifacts are retained unchanged.

## Test and verification record
- No application or test source changed. No 9.0 test suite was executed; this session's checks are deterministic repository-tree/sitemap/search-index/source mapping reconciliations.
- Exact static-tree checks performed: 688 Jobs sitemap URLs ↔ 688 committed generated Jobs route targets (set equality); 44 non-Jobs sitemap URLs ↔ 44 allowlist URLs (set equality); sitemap duplicate count 0; search target missing count 0.
- Existing test suites are mapped as evidence leads, not re-labelled as passes. Every surface has a named Senior B2G-9.4 test owner and planned contract ID; actual route/component integration tests remain downstream.
- Prior B2G-8.6 Actions run 48237461428 is inherited B2G-8.6 evidence only, not a B2G-9.0 test run.
- No browser, device, HTTP, live source, backend, push, privacy or accessibility runtime checks were performed.

## B2G-9.0 gate assessment
| Exit requirement | Result | Evidence / qualification |
|---|---|---|
| Every visible surface mapped to route and generated artifact | PASS WITH QUALIFICATION | 732 sitemap routes plus 38 Life routes and 38 app source entries mapped; Next per-path export inventory is not retained. |
| Canonical data/source contract and upstream milestone mapped | PASS — INVENTORY | Route and component matrices carry canonical inputs, source/generator contracts and upstream ownership; claim-level provenance correctness belongs to 9.1/9.2. |
| Every surface has a test owner | PASS — OWNER ASSIGNED | Senior B2G-9.4 assigned to route/component/state rows; this is not a test pass. |
| Orphan/undocumented consumers listed | PASS — DISPOSITIONED | 16 findings; no confirmed orphan component; intentional /desk and Life Engine exclusions documented. |
| Runtime/HTTP/browser/accessibility/security verification | NOT RUN — OUT OF 9.0 INVENTORY GATE | Carried into B2G-9.2/9.3/9.4 as applicable. |

**Recommendation:** B2G-9.0 inventory/traceability technical gate is **COMPLETE WITH QUALIFICATIONS — READY FOR OWNER ACCEPTANCE**. The qualification does not waive any later identity, source, truthfulness, privacy, security, accessibility or runtime gate. B2G-9.1 remains gated pending the owner's 9.0 disposition.

## Unchanged project boundaries
- B2G-8.6 qualified seal D-B2G-030 remains unchanged.
- B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- PR #27 and PR #26 remain OPEN / DRAFT / UNMERGED. No merge/close/deploy/production, database/schema/RLS/auth/secrets, Cache Storage, paid service or billing action.
- No junior tasks assigned; no independent review claimed.

## Next action
Obtain owner disposition of the qualified B2G-9.0 technical exit. If accepted, release B2G-9.1 Identity, Cycle, Route and Relation Reconciliation on a new isolated branch; keep all B2G-9.0 qualifications and B2G-8 residuals visible. Do not start B2G-9.2 or M6 early.

## Session identifiers
- Branch: `senior/b2g90-product-surface-inventory-2026-12-09`.
- Starting SHA: `a6f993265bef58f46ee06342ca149315e5080185`.
- End-of-work SHA after all inventory artifacts and project-control updates: `9d8bd1976a1774d90daaa25abae10462a9b1c1a3` (PR #27 head at that checkpoint). The report publication itself is a documentation-only commit; final PR #27 head is verified in the handoff message.
- PR: https://github.com/eduapexia-hub/apexia/pull/27.
