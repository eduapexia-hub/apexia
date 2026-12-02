# Senior Session 213 — B2G-3.1 source audit and UX contract

**Date:** 2026-12-03  
**Scope:** B2G-3.1 only.  
**Status:** COMPLETE WITH QUALIFICATIONS — source/repository audit only.  
**Audit base:** `e7ff35b6bf371b3b468fc3f407cca7de4db1f0ea`.

## Owner direction
Continue B2G-3.1, report its completion, and wait for owner direction before B2G-3.2.

## Work performed
Read-only inspection of current GitHub repository tree, Jobs generator, templates/composites, Jobs scripts, committed static pages, static search index/terms, public-safe data/relations, NUMBERS register, package scripts, M4 tests, Session 203 audit and B2G-0 adoption record. No local Termux checkout was available to this agent; no test/build/browser run or local worktree assertion is claimed.

Full evidence-linked audit:
`docs/b2g/B2G-3.1_EXISTING_JOBS_HUB_SEARCH_AUDIT_SESSION213_2026-12-03.md`

## Main findings
1. Jobs is an existing generated-static HTML product: `app/jobs/_gen/build.mjs` writes `public/jobs/**`. Preserve this architecture and canonical URLs; no parallel Next router or React hub.
2. Existing route families include Jobs home, authority A–Z/category/conducts and authority detail, exam index/detail, post index/detail, notices/vacancy detail, registers, downloads, about and search.
3. Current homepage is not the target final three-shelf layout: three cards are conducting bodies, all job websites and exams; open windows/recent notices are separate sections; posts are separate links.
4. Current source generator counts only exact first-party cycle-scoped `exam_conducting_body` edges accepted by `isVerifiedCycleAuthority`. The current relations snapshot has 0 exam cycles and 0 cycle-authority edges, versus 59 legacy `exam_authority` edges.
5. **Critical source/output mismatch:** committed generated `public/jobs/index.html` and `sites/index.html` still show the old “28” conducting bodies. Current generator source would derive 0. The old count must not be restored from historical `NUMBERS.json`. Reconcile only by controlled generation in a disposable checkout; never hand-edit generated HTML.
6. Static search index has 662 rows: 268 authorities, 35 exams, 348 posts, 4 registers, 7 notices. It currently has no separate vacancy type; notice rows point to notice-page fragments. Departments are withheld. Runtime JS groups results by type, supports aliases and Bengali/query expansions, loads index lazily, and shows up to 80 results.
7. No-JS search is intentionally browse-only: form hidden and explanatory browse links visible. Static shelves/navigation must remain useful without JS.
8. Existing M4 scripts cover no-JS whole-site, search fallback, golden queries, route reconciliation, internal links/fragments, axe and 320px long-name wrapping. Historical reports are not fresh validation.
9. Jobs generator deletes/recreates `public/jobs`; standard `npm run build` does not explicitly invoke it. Future generation must use a verified clean/disposable checkout and inspect all output. Frozen B2G-1 data/NUMBERS stay unchanged.

## Repository records updated
- Added `docs/b2g/B2G-3.1_EXISTING_JOBS_HUB_SEARCH_AUDIT_SESSION213_2026-12-03.md`.
- Updated canonical plan `docs/b2g/B2G-3_TO_B2G-4_MULTI_SESSION_DELIVERY_PLAN.md` with Session 213 disposition and next step.
- Updated `docs/project-control/CURRENT_STATE.md`.
- Updated `docs/project-control/MASTER_ROADMAP.md`.
- Updated `docs/project-control/ACCEPTANCE_GATES.md`.

## Validation and limits
- Documentation updates published on the existing senior branch only.
- No application source, generated output, canonical JSON/CSV, NUMBERS, schema, database, secrets, Cloudflare, Actions, deployment, billing or production content was modified.
- No test/build/browser/axe/device/screen-reader/network check was run.
- No claim is made about live production output or local Termux worktree status.
- No push/merge/PR state change or application commit reconciliation was performed.

## Disposition
**B2G-3.1 COMPLETE WITH QUALIFICATIONS.** Its exit deliverables are documented: route/source audit, architecture/reuse map, shelf/search contract, provenance boundaries, no-JS behavior, test/evidence inventory, acceptance matrix, open issues and B2G-3.2 change allowlist.

**Next: B2G-3.2 — Shelf data contracts and view-model boundary.** Owner approval is requested before starting it. Do not begin B2G-3.3 UI implementation until B2G-3.2 has been completed and documented.
