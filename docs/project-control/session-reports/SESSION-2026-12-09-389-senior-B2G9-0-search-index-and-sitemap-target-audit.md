# Senior Session 389 — B2G-9.0 Jobs search-index and sitemap target audit (2026-12-09)

## Scope
Read-only reconciliation of the committed `public/jobs/search.json` index and `public/sitemap.xml` against the exact Git tree on PR #27 branch. No application/canonical/generated data was changed; the audit CSV is a new documentation/evidence artifact.

## Exact results
### Jobs search index
- 662 rows across five kinds: authority 268, exam 35, post 348, register 4, notice 7.
- 659 distinct URL strings; all 662 rows resolve to an existing generated HTML target in the exact Git tree (0 missing targets).
- The three excess row occurrences are not a defect: all four register entries intentionally share `/jobs/registers/`, differentiated by their labels/volumes. They are a multi-entry shared route, not four separate route files.
- Seven notice rows use fragment URLs. M4 decision D6 maps each fragment to the corresponding canonical vacancy detail route; fragments are not independent routes.
- Created `docs/b2g/B2G-9.0_SEARCH_INDEX_TARGET_AUDIT_SESSION389_2026-12-09.csv`, preserving all 662 rows, expected target file, target-exists result, URL occurrence count and classification note.

### Sitemap
- 732 total committed sitemap URLs; 688 are Jobs URLs and 44 are non-Jobs app routes.
- All 688 Jobs sitemap URLs resolve to existing generated `public/jobs/**/index.html` files in the exact Git tree (0 missing Jobs targets).
- Sitemap contains zero duplicate URL strings.
- The 44 non-Jobs URLs are Next app routes, not expected to exist under `public/jobs/**`; their generated Next export targets need a separate build-output reconciliation. This source-tree check does not claim those 44 rendered pages were built or served successfully.

## Evidence and interpretation
- Search index source: `public/jobs/search.json`.
- Sitemap source: `public/sitemap.xml`.
- Fragment/route policy: `docs/m4/sitemap_audit/route_decisions_m4.json`, D6.
- Route-to-file mapping was deterministic: strip fragment/query, prepend `public`, and resolve directory routes to `index.html`. This validates committed file existence only, not HTTP status, browser rendering, page semantics or official-source correctness.
- Search index entity counts (authority/exam/post/register/notice) must not be treated as route counts, completeness certification or source-verification counts.

## Remaining B2G-9.0 work
- Build-output reconciliation for the 44 non-Jobs sitemap URLs and all dynamic concrete page params.
- Inspect actual UI controls/consumers for every index kind and verify result label/target semantics, aliases and duplicate identity policy.
- Complete detail/source/freshness/learning/syllabus link traceability and shared component inventory.
- Map saved/progress/notification/admin state storage and account boundaries.
- List orphaned/unlinked generated pages and undocumented consumers; assign contract and test owner to every visible surface.
- Independent review and complete 9.0 exit matrix remain pending.

## Disposition
B2G-9.0 remains **IN PROGRESS — PARTIAL SOURCE/STATIC-TREE RECONCILIATION**. Search target and Jobs sitemap target subchecks pass at source-tree level; the overall surface inventory gate is not met. B2G-9.1 remains gated. B2G-8.6 qualified seal D-B2G-030 is unchanged; B2G-8 overall and M5 remain NOT ACCEPTED; B2-F G-11 DEFERRED; M6 ineligible.
