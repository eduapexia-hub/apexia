# M4 acceptance register (owner order, M4 only)

Status: **M4 NOT CLOSED.** This register replaces the closure status in `OWNER_ACCEPTANCE.md`, `M4_CLOSURE.md` and `NEXT_RUN.md` for the purpose of this order. Those files are left unchanged as history. Counts come from `docs/NUMBERS.json`, which is generated from the database. Nothing here is typed by hand.

Branch: `jobs/m0-skeleton`. Base commit: `d23094b` (M3 release). Production `main` is not changed by this work.

## Changes in this pass

| # | Change | Where | Reason |
|---|---|---|---|
| C1 | Exam pages link to the Life Engine (`/jobs/life/exam/<slug>/`) and show an "Eligibility and preparation" section | `app/jobs/_gen/build.mjs` | Gap 1: 0 of 35 exam pages linked to the Life Engine |
| C2 | Exam pages show a "Recruitment notices and application windows" section, driven only by `exam_post` and `vacancy_post` database links | `build.mjs` | Gap 1: no notices section on exam pages |
| C3 | Post pages link each linked examination to its Life Engine page; the no-exam wording now says no eligibility check is offered | `build.mjs` | M3 cross-link |
| C4 | The exam A–Z index is grouped by letter with the shared rail (empty letters muted, not linked); a letter with no records is not shown as a link | `build.mjs` | A–Z requirement for exams |
| C5 | Status vocabulary follows the ten-state list: Open, Closing soon, Date awaited, Closed, Cancelled, Panel published, Reported, Extended, Corrigendum, Postponed. A window with no closing date reads "Date awaited" and never "Open" | `composites.mjs`, `build.mjs` | Gap 2 and the "only genuine windows are open" rule |
| C6 | Contact block for the two states that rendered nothing now renders the X7 contract wording: PAGE-READ-NONE-FOUND shows "Not published on the page."; NAMED-NO-URL names the body and makes no address claim | `composites.mjs`, `build.mjs` | Gap 3, see decision D1 |
| C7 | Gallery lists the full status vocabulary | `gallery.mjs` | Keeps the design gallery in step with the vocabulary |
| C8 | M2B composite tests updated to the new labels and contract; the break-it mutations now target the new source (31 of 31 caught) | `app/jobs/_tests/m2b/composites.mjs` | Tests encoded the old labels |
| C9 | M2-T8 test copies `public/robots.txt` into its temp build (the build reads it) | `app/jobs/_tests/m2b/t8_bengali.mjs` | Harness bug, not a product change |

Rejected during this pass: a UTF-8 byte-order mark on the CSVs. It broke the accepted M4 feeds test, which asserts no BOM, and UTF-8 Bengali is already correct without it. Reverted.

## Decisions

- **D1. Contact states (X7 versus database).** `docs/NUMBERS.json` (from the database) gives NOT-YET-READ 121, PUBLISHED 72, PAGE-READ-NONE-FOUND 25, NAMED-NO-URL 50, total 268, which equals the authority total. The X7 table in `M2_WAVE_X1_X13.md` gives 108, 72, 36, 62, total 278, which cannot be right for 268 authorities. The database values are used. X7 is a stale planning table and is not used by any page. The RL5 ruling cited in earlier notes could not be found in `LEAD_ORDERS*.md` or `M2_WAVE_X1_X13.md`, so it is not relied on. The change in C6 follows the X7 wording that the owner brief quotes ("the four defined states"). The owner should confirm this.
- **D2. Notices are linked only through the database.** `vacancy_post` has 0 rows. So no notice is attached to any post or exam, and every exam page says so. Nothing is guessed. Ambiguous vacancy-to-notice links are still rejected by the build validation.
- **D3. Status states.** Reported, Extended, Corrigendum and Postponed have CSS but no source field in the data. They appear only when the data states them. None does today, so none appears.

## Acceptance rows

| Scope item (owner order) | Result | Evidence |
|---|---|---|
| Jobs home: judge strip with genuine counts, shelves, discovery, open versus historical, search entry, empty and error states | PASS (counts) / NOT VERIFIED visually | `assert-numbers` PASS, 138 numbers, 6 files agree at f6844f1. Visual states not re-checked in a browser this pass. |
| A–Z: authorities and exams, empty letters muted, mobile scrubber, desktop nav | PASS in source; visual NOT VERIFIED | Exam index now grouped by letter (14 letters present, others muted). The mobile scrubber and desktop nav are the shared rail. Posts A–Z is deferred by owner (CF-10–13). |
| Authority pages (identity, roles, posts, exams, registers, four-state contacts, notices, sources) | PASS (build) | Build PASS, 661 pages. Four-state wording C6. |
| Exam pages (stages, syllabus, posts, authorities, notices, window status, sources, Life link, cycles kept distinct) | PASS (build) | Life links: 170 internal `/jobs/life/exam/` links, 0 missing. Exam slugs match between Jobs and Life output (35). |
| Post pages (348 kept, 321 public filter, no drop for missing provenance) | PASS (counts) | `assert-numbers`: posts 348 total, 321 public. |
| Vacancy and notice detail (all states; only genuine windows open; ambiguous links fail) | PASS | `vacancy_detail.test.mjs` 7/7. Build validation on `notice_vacancy`. |
| Search over authorities, exams, posts and notices (no invented entries, lazy loading) | PASS | `search_fallback.py` PASS (JS on and off). `search.json` 635 entries: post 321, authority 268, exam 35, notice 7, register 4. |
| CSV downloads (headers, stable IDs, row counts, UTF-8, Bengali, consistent with JSON) | PASS | `feeds.test.mjs` 23/23. Six CSVs, UTF-8, CRLF, no BOM (accepted format). |
| Sitemap (no duplicates, required routes, no gallery or fixtures) | PASS | 705 `<loc>`, 0 duplicates, no gallery or fixture entries (rebuilt). |
| RSS (only real public notices, accurate dates and links) | PASS | `feeds.test.mjs` 23/23. |
| Static export readable with JavaScript disabled | PASS | `nojs_content.py` 28/28 checks. |
| Correct metadata | PASS (build) | Titles and descriptions from the layout function. |
| Proper not-found page | **OPEN, documented exception (E1)** | See E1. |
| No broken internal links | PASS | `links_check.py`: 661 pages, 13,316 internal links, 0 broken, 0 missing fragments. |
| M3 cross-links and shared canonical identities | PASS | 170 Life links resolve. Life tests 11 files, 0 failures. Life build validation passed (38 pages, 30 rules, 8 windows). |
| Accessibility (axe) | PASS | `axe_jobs.py`: 22 page-width checks, 0 serious or critical. axe-core 4.14.1 fetched to `/tmp` for this run only. |
| Performance (M2 budgets) | PASS | `assert-perf` PASS. `ld15` PASS (html 10.8 KB gz max; LCP median 808 ms; CLS 0; 0 third-party). |
| M2B suite | **NOT ALL PASS, see E2 and E3** | `composites` 31/31. `roles_regression` 6/6. `ld15` PASS. `t8_bengali` FAIL (font, E2). `t12_work` / `m2t` FAIL on T12 (E3). |
| Route tests against the generated inventory | PARTIAL | 44 INCLUDE routes render with content with network-idle wait. `app_route_inventory.py` was not re-run, because it writes accepted evidence and the path input did not match. |
| No paid services, no new runtime dependencies | PASS | `package.json` unchanged. Test-only tools are outside the repo. |
| Life Engine (M3) still works | PASS | Life output restored byte-identical to `d23094b` (no change to `public/jobs/life/`). Life tests all pass. |

## Open items (exceptions to be decided by the owner)

- **E1. Not-found page.** The unknown route returns HTTP 404 (verified live). The body is the app-wide "This page took a wrong turn" page (`app/not-found.tsx`), which links to Exams and Quiz, not Jobs. A Jobs-branded 404 needs a change to the shared site-wide not-found page or to the Cloudflare Pages routing. That affects every section, so it was not changed in M4. Owner decision needed.
- **E2. Bengali glyph check (M2-T8) cannot pass in this sandbox.** No Bengali font is installed here (`fc-list` finds none), so Chromium uses Latin fallbacks. The CSS stack is correct (`Noto Sans Bengali`, `Nirmala UI`, `Kohinoor Bangla`). The language attribute, text preservation and overflow checks pass at 360, 390, 768 and 1280 px. The physical-device limitation is already owner-accepted.
- **E3. M2-T12 list performance is OPEN, as already recorded.** `docs/m2b/FINAL_ACCEPTANCE_MATRIX.md` records "M2B NOT COMPLETE — M2-T12 OPEN". This pass measured p95 16.7–18.1 ms per run against 16 ms, the same range as the earlier re-runs. The change is not a regression from this work, but it is still open.
- **E4. Carry-forwards.** Posts A–Z is deferred by owner (CF-10–13).
- **E5. Visual checks not re-run.** The judge strip, the mobile scrubber and the desktop nav were checked in source, not in a browser this pass.
- **E6. Live verification not done.** The preview, the fast-forward to `main`, the deployment and the live route checks are not done. See the report.

## Test provenance

Fresh in this pass: build (Jobs and Life), `assert-numbers`, `assert-perf`, `feeds.test.mjs`, `vacancy_detail.test.mjs`, `m2b/composites`, `m2b/roles_regression`, `m2b/ld15`, `m2b/t8_bengali` (failed on font), `m2b/t12_work` and `m2t` (T12 open), all Life tests, `links_check`, `nojs_content`, `search_fallback`, `axe_jobs`.

Not re-run: `app_route_inventory.py` (would overwrite `docs/m4/sitemap_audit/inventory.json`), `nojs_audit.py` (writes evidence).

Test-run side effects were reverted: `docs/m2b/**` and `docs/m4/sitemap_audit/inventory.json` are back to their committed state.
