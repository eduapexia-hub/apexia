# Senior Session 387 — B2G-9.0 product surface inventory kickoff (2026-12-09)

## Authorization and boundaries
B2G-9.0 is released by owner decision D-B2G-030 after B2G-8.6's qualified seal. This session begins the blueprint-defined **Product Surface Inventory and Traceability** phase. Work is read-only inventory and source inspection only. No canonical data, generated outputs, app code, DB/schema/auth/RLS/secrets, production, external live services, deployment, paid services, billing or Actions were changed/dispatched.

## Canonical scope and exit gate
Blueprint: `docs/b2g/B2G-7_TO_B2G-9_M5R0_SUBMILESTONE_BLUEPRINT_2026-12-06.md`.
Inventory:
- Jobs hub, search and filters.
- Authority, exam, post, vacancy and notice detail surfaces.
- Syllabus and learning links.
- Source/capture evidence and freshness.
- Saved states and navigation.
- PWA/offline and error surfaces.
Map each visible surface to canonical data, generated artifact, source contract, route and owning milestone; identify orphan/undocumented consumers.
Exit: every visible surface has a contract and test owner; orphan/undocumented consumers are listed. B2G-9.1 identity/cycle/route reconciliation remains gated.

## Verified first-pass repository surface map
Exact base is the B2G-8.6 PR branch head at Session 386 close; new branch `senior/b2g90-product-surface-inventory-2026-12-09` was created from that head. This is a path/source inventory, not rendered/runtime proof.

| Surface | Source entry / implementation | Evidence / ownership lead |
|---|---|---|
| Main landing / Jobs discovery | `app/page.tsx` | Home imports Header, BottomNav, exam family data, LiveBoard and SinceVisit; includes prominent search entry and Jobs discovery cards. |
| Static Jobs hub | `app/jobs/_gen/build.mjs`; `app/jobs/pages/jobs.js`; generated `public/jobs/**` | Deterministic static generator reads committed public Jobs data and relations; recreates generated output. Do not run generator in a dirty/non-disposable checkout. Native details/dialog and copy enhancement are designed to work with JS off. |
| Jobs search | `app/jobs/pages/search.js`; generated search index and `app/jobs/_data/x8-search-aliases.json` | Lazy-loads index on first input; results link to static entity pages. Kinds include authority, exam, post, department, register and notice. |
| Jobs detail contracts | `app/jobs/_gen/authority-profile.mjs`, `exam-contract.mjs`, `detail-state.mjs`, `vacancy-notice-detail.mjs` | B2G-4.2–4.5 contracts preserve source/provenance, family-vs-cycle distinctions, neutral missing/conflict states and recorded-not-live notice state. |
| Jobs cross-route integration | `app/jobs/_tests/assert-b2g46-cross-route-integration.mjs`; `app/jobs/_tests/m4/route_reconcile.py` | Existing tests cover generated detail navigation, route/sitemap reconciliation and notice fragment mapping; these are inventory/test leads, not proof of every current user-facing consumer. |
| Exam hub | `app/exams/page.tsx`, `app/exams/[slug]/page.tsx` | Exam family listing and static exam detail; detail consumes `lib/exams` and learning components. |
| Tests | `app/tests/page.tsx`, `app/tests/[slug]/page.tsx`, plus `/tests/auto`, `/tests/exam`, `/tests/live`, `/tests/series` | Test listing/detail/player and live/database-backed surfaces; distinguish static vs live dependencies. |
| Learning | `app/learn/page.tsx`, `app/learn/[subject]/page.tsx`, nested chapter/lesson routes | Uses `lib/lessons`, DbLearnLibrary and LearnJourney; route-to-exam/syllabus relationships need explicit mapping. |
| Practice / daily quiz | `app/practice/page.tsx`, `app/daily-quiz/page.tsx` | Static question-bank manifest/shards and livepool path; current code has distinct error/retry semantics from B2G-8.4. |
| Resources / syllabus | `app/resources/page.tsx`, `app/syllabus-prototype/page.tsx` | Curated official resource links and syllabus prototype; record canonical-data/source ownership and whether each is production-facing or prototype. |
| PWA / offline | `components/PwaSetup.tsx`, `public/sw.js`, manifest/assets | Network-only service worker; no Cache Storage content reads/writes. Offline status is connectivity hint, not proof of live endpoint success. Manual device/runtime qualifications from B2G-8.5/8.6 carry forward. |

## Important constraints discovered
1. Static Jobs output under `public/jobs/**` is generated. Never hand-edit it; generator deletes/recreates the tree. Any future regeneration requires a verified clean/disposable checkout and frozen-input parity checks.
2. Search results and generated Jobs details are driven by committed data; route existence is not proof of source verification or current vacancy status.
3. Authority profile and exam-family detail are not interchangeable with cycle-scoped recruiting/appointing/employer roles. B2G-1 contract helpers explicitly preserve this distinction.
4. Notice fragments are not independent routes; M4 reconciliation maps fragments to canonical vacancy detail routes.
5. PWA worker is network-only. Do not imply offline content availability or enable Cache Storage.
6. The 37 source entry-file inventory and 2,024 generated HTML export count have different denominators; do not conflate app routes, generated files, sitemap routes or search-index entities.

## Open inventory work (not yet complete)
- Enumerate all 37 app route/page entry points against the sitemap and public/generated Jobs route families, including aliases, dynamic params and redirects.
- Map every search/filter control to its data/index contract, query normalization, result types, fallback and tests.
- Map every detail route and source-link component to canonical input records, generated artifacts, relation contract and owning B2G milestone.
- Inventory saved/favourite/progress state by storage location (component state, localStorage/sessionStorage, account-backed state); do not claim persistence without evidence.
- Map learning/syllabus routes to official source evidence, family/cycle/stage boundaries and current B2G-7 deliverables; do not infer topic completeness.
- Inventory all PWA/offline/error/update surfaces and cross-link 8.4–8.6 qualifications.
- Identify orphaned routes/components, duplicate surfaces, undocumented consumers and test gaps; distinguish source inspection from rendered/runtime evidence.
- Produce a traceability matrix with stable IDs, exact source paths, route pattern, data inputs, generated outputs, contracts, tests, owning milestone, evidence status and unresolved question.

## State and next action
B2G-9.0 remains **IN PROGRESS**. This is an initial inventory only; no gate is claimed passed. Continue with a complete app route/page inventory and sitemap reconciliation, then trace search, detail, learning, saved-state and PWA/error surfaces. Do not begin 9.1 or canonical identity/cycle adjudication before the 9.0 gate is met and reviewed.
B2G-8.6 remains SEALED WITH QUALIFICATIONS under D-B2G-030. B2G-8 overall and M5 remain NOT ACCEPTED; B2-F G-11 DEFERRED; M6 ineligible.
