# Senior Session 388 — B2G-9.0 route and generated Jobs inventory reconciliation (2026-12-09)

## Scope and method
Continued owner-authorized B2G-9.0 read-only inventory on `senior/b2g90-product-surface-inventory-2026-12-09` / PR #27. Queried the exact Git tree and fetched the committed sitemap, Jobs search index, route-classification artefacts, generator, route reconciler and detail contracts. No app source, canonical data, generated output, production or runtime state was changed.

## Exact current source/artifact denominators
1. **App route entry files:** 38 total in the exact Git tree: 37 `page.tsx/js/ts/jsx` entries plus one `route.ts` data endpoint (`/learn-journey-index.json`). This is a source-file count, not a concrete route URL count.
2. **Committed public sitemap:** 732 `<loc>` entries; 688 URLs under `/jobs/`. This is the committed sitemap artifact, not a fresh HTTP/production crawl.
3. **Jobs search index:** 662 rows: 268 authority, 35 exam, 348 post, 4 register, 7 notice. There are 659 distinct URL strings and seven notice-fragment entries; 3 repeated URL occurrences remain to adjudicate. The seven notice fragments map to canonical vacancy detail routes under M4 decision D6; fragments are not independent routes.
4. **Legacy M4 route-classification artefact:** `docs/m4/sitemap_audit/route_classification.json` states 133 pre-policy app entries, 44 included and 89 excluded; its method is source-level and explicitly says rendered HTML was not obtained because the Next build was killed by a memory limit. Treat this as historical policy evidence, not a replacement for the exact current 38-file tree or 732 sitemap count.
5. **M4 route decisions:** D5 lists 29 Jobs section/category routes; D6 lists seven vacancy detail routes and maps seven notice fragments to those vacancy routes.

Denominators are intentionally distinct: source entry files, sitemap URLs, search-index rows, unique search URL strings, notice fragments and generated HTML export files are not interchangeable.

## Durable inventory artifact
Created `docs/b2g/B2G-9.0_PRODUCT_SURFACE_ROUTE_INVENTORY_SESSION388_2026-12-09.csv` with 38 source-entry rows and fields for source path, route pattern, entry type, surface group, owning-milestone lead, data/contract lead, existing test lead, evidence status and notes.
The inventory records the current owner/test/contract mappings as leads, not completed acceptance. Unresolved areas remain explicitly marked pending.

## Key source findings and risks
- `app/jobs/_gen/build.mjs` regenerates `public/jobs/**`; it removes/recreates generated output. Never hand-edit it or run it in a non-disposable/dirty checkout.
- `app/jobs/pages/search.js` lazily fetches the committed Jobs search index on first input and links results to static pages. Index row count is not the same as route count.
- `public/jobs/search.json` contains 662 rows and seven notice fragments; duplicate URL strings need item-level review before declaring duplicate content or route collision.
- M4 D6 explicitly maps notice fragments to vacancy details; don't count fragments as separate route endpoints.
- Authority, exam, post, vacancy and notice surfaces depend on different data and relation contracts. B2G-1 cycle-role semantics and B2G-4 detail contracts must be linked per consumer; a rendered association is not automatically a verified cycle-level fact.
- Current PWA worker remains network-only with no Cache Storage content reads/writes. This route inventory does not prove offline behavior.
- Existing M4 inventory/classification is a legacy source-level snapshot with a documented rendered-build limitation; reconcile changes rather than silently treating it as current runtime truth.

## Still open for B2G-9.0
- Enumerate all concrete page URLs emitted from dynamic params and reconcile them against sitemap and route owner.
- Audit all 662 search rows: duplicates, aliases, URL fragments, kind-specific target existence and missing/orphan result targets.
- Map all Jobs section/category/entity/vacancy routes and their generated artifacts; identify orphaned output pages and pages not discoverable through navigation/search.
- Map source-link/freshness disclosures and their underlying data records for all detail types.
- Trace every learning/syllabus entry and exam/post link to B2G-7 evidence and family/cycle semantics.
- Inspect storage reads/writes and persistence ownership for dashboard, desk, onboarding, saved/favourite, notification and progress states; no unsupported persistence claims.
- Identify every visible component/consumer not represented by a page entry file (shared header/nav, shelves, live strips, admin editors, modal/dialogs, error/retry components, PWA banners).
- Assign each surface a verified contract, test owner and evidence status; list orphan/undocumented consumers and test gaps.

## Disposition
B2G-9.0 remains **IN PROGRESS — INVENTORY PARTIAL**. The 38-row CSV is a durable initial route-source register, not a completed surface/consumer traceability matrix. No B2G-9.0 gate is passed and B2G-9.1 remains gated.
B2G-8.6 remains SEALED WITH QUALIFICATIONS under D-B2G-030; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.
