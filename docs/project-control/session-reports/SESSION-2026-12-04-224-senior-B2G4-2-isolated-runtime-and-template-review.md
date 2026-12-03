# Session 224 — B2G-4.2 isolated runtime recheck and template safety review

**Date:** 2026-12-04  
**Workstream:** B2G-4.2 — Vacancy and notice detail experience  
**Status:** IN PROGRESS / NOT TECHNICALLY ACCEPTED / NOT SEALED  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Candidate source inspected:** `79be8ac22d2d3a67b57bdd90f2cd071aab16c09d`  
**PR #15:** OPEN / DRAFT / UNMERGED

## Objective
Advance the B2G-4.2 acceptance work without disturbing the preserved recovery archive or claiming full-repository validation when only an isolated runtime is available.

## Exact-source runtime recheck (bounded)
Fetched helper and focused fixture test source from the recorded GitHub candidate and copied those exact contents into a temporary isolated runtime directory. No repository checkout, branch worktree, generated output or canonical data was changed.

Environment: Node v22.16.0.

Commands:
- `node --check vacancy-notice-detail.mjs` — PASS
- `node --check assert-b2g42-vacancy-notice-details.mjs` — PASS
- `node assert-b2g42-vacancy-notice-details.mjs` — PASS, **10 assertions**

This supersedes Session 222's earlier isolated syntax/fixture run with a separately repeated local runtime result. It remains bounded to the helper/test files; it does not prove the full checkout or generator integration.

## Generator template inspection
Inspected the vacancy-detail generation block and verified source-level behavior:
- Existing vacancy→notice pairing remains memo/reference based; no slug collision is silently collapsed.
- Source URLs are rendered through the shared escaped URL/link helper; the helper admits HTTPS only and rejects malformed links, credentials-in-URL and non-HTTPS protocols.
- Duplicate vacancy/notice URLs are deduplicated.
- Recorded notice `public_state` is separately labelled and HTML-escaped via the existing text projection.
- Build-date-derived application-window status remains separate from recorded notice state.
- Page copy discloses committed snapshots and explicitly says the site does not check recruitment sites live.
- Page says “Source documents” / “recorded” rather than claiming every link or field has been independently verified.

This is source inspection, not rendered HTML, browser or PDF-content validation.

## Acceptance status
| Gate | Status |
|---|---|
| Helper + focused fixture Node syntax/runtime | PASS (isolated exact-file scope) |
| Fixture assertions | PASS (10) |
| Generator syntax/full repo import graph | NOT RUN |
| Existing Jobs regression suites | NOT RUN |
| Jobs generator | NOT RUN |
| Life Engine generator immediately after Jobs | NOT RUN |
| Generated route/sitemap/link/output verification | NOT RUN |
| Frozen JSON/CSV/relations/NUMBERS parity | NOT RUN |
| All seven rendered vacancy pages / notice aliases | NOT RUN |
| Browser/Playwright/Android/accessibility/zoom | NOT RUN |
| Cloudflare preview/live HTTP/unknown routes | NOT VERIFIED |
| Exact clean checkout + full diff | NOT AVAILABLE in this runtime |

## Next work
1. Establish a safe exact-candidate checkout/runtime, preferably owner-run Termux overlay or another already-available free environment; do not reset, delete, integrate or overwrite the dirty recovery archive.
2. Run the helper/test/build syntax and focused plus existing Jobs regression suites against the full exact candidate.
3. In a disposable clean checkout, run Jobs generator and immediately Life Engine generator, then review all generated diffs and routes.
4. Check all 658 detail routes and 7 notice-fragment aliases, canonical metadata/hrefs, sitemap policy, internal/external links and representative generated page HTML.
5. Verify frozen authorities/exams/posts/registers/relations JSON+CSV and `docs/NUMBERS.json` remain unchanged by generation.
6. Review all seven vacancy pages for escaping, source-link dedupe, recorded state vs date-derived status, and snapshot/non-live disclosure; inspect source PDFs only if content claims require it.
7. Record exact SHA, commands, output, worktree cleanliness and remaining browser/device qualifications. Do not seal until required gates pass and owner acceptance is obtained.

## Safety and verdict
No main/production change, canonical data edit, DB/schema/auth/secrets change, paid service, billing, Actions dispatch, deployment, PR merge/closure or recovery archive mutation occurred.

**B2G-4.2 remains IN PROGRESS / NOT TECHNICALLY ACCEPTED / NOT SEALED.** The new isolated 10-assertion PASS is useful bounded evidence but does not close the full candidate/runtime/output acceptance gates.


## Documentation publication addendum
Session 224 report and relay records were committed in this sequence: report `6a3418c9848b4caa71312219d33263b51e2b6c98`; report index `b9613a6e72285459c3364628c2f50c6d8a51eed5`; CURRENT_STATE `6110b3e4b0003e8e4b3046365219d1f87cdef914`; SESSION_LOG `ef49e10638829bc4ab88a5357267c4358b8205f4`; EVIDENCE_INDEX `7ffd8f6558fa7683a5b300f4dc5ef011db22ae31`; BLOCKERS `87b5c14539ab7c310de8c127d98ee3363dd5e4f1`. Latest documentation HEAD at this checkpoint: `87b5c14539ab7c310de8c127d98ee3363dd5e4f1`. All commits are project-control documentation only; no application/data changes.
