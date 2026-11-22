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

## Checkpoint C-R2 additions (append-only)

### AGENT DECISION D4 — not-found inside app/jobs/** (owner directed agent decision, not a question)
- Fact: next.config.ts sets `output: "export"`. Static export cannot render a per-request not-found for an unknown dynamic path. The only not-found component is the shared `app/not-found.tsx`, which must not change.
- Decision: no `app/jobs/not-found.tsx` is added. Unknown `/jobs/...` URLs fall through to the shared 404 served by the static host. Jobs routes are the prebuilt HTML under public/jobs.
- Evidence: route_reconcile.py returns HTTP 404 for all 6 unknown Jobs URLs on the local server (`/tmp/route_recheck.json`, unknown_not_404 = 0).
- Limit: the local server (python http.server, port 8790) is not the production renderer, so the shared 404 page body is verified only on the Cloudflare preview at release (open, to be verified in stage 8).

### Visual and small-target result (re-run in this checkpoint)
- visual_check.py: 12 viewport checks at 360/390/768/1280 px, 0 horizontal overflow (`docs/m4/evidence/visual/visual_results.json`).
- Undersized (<24 px) interactive targets: 9 distinct occurrences across 6 pages, all inline links in running text (p, li, td or dd). They are covered by the WCAG 2.5.8 inline exemption. Any standalone control under 24 px: 0.
- Exemption record: `/jobs/` "All notices, panels and cancellations", "All 7 notices"; `/jobs/sites/` "28 conduct examinations"; `/jobs/exam/wbcs/` "Check your eligibility for WBCS…", "the notices page"; `/jobs/posts/` "the notices page".

### AGENT DECISION D5 — 36 section and category routes
- Routes: /jobs/, /jobs/about/, /jobs/category/ and its 19 category pages, /jobs/departments/, /jobs/downloads/, /jobs/exams/, /jobs/notices/, /jobs/posts/, /jobs/search/, /jobs/sites/, /jobs/sites/conducts/, /jobs/vacancy/vac-001 to vac-007.
- Evidence: each returns HTTP 200 with rendered Jobs content (checked on the current tree), and each is in the sitemap (661 entries).
- Decision: INCLUDED as canonical Jobs routes. The expected list in route_reconcile.py was incomplete. It is corrected, not the output.

### AGENT DECISION D6 — notice anchors
- The 7 entries `/jobs/notices/#vac-00N/` are fragment identifiers, not routes. They are not separate pages and were wrongly placed in the expected route list.
- Evidence: `/jobs/notices/` contains `id="vac-001"` through `vac-007` (7 anchors). Canonical detail routes `/jobs/vacancy/vac-00N/` return 200.
- Policy: each notice fragment is an in-page anchor on /jobs/notices/. Its canonical page is /jobs/vacancy/vac-00N/. Fragments are verified as existing anchors, not as separate routes.

## R7 — final status of this completion pass (append-only, 2026-11-22)

Status: **M4 NOT CLOSED.** M2-T12 is BLOCKED (see docs/m4/evidence/t12/T12_BLOCKED_RECORD.md). No waiver. No M5 work.

| ID | Requirement | Status | Evidence (final build, out/) |
|---|---|---|---|
| R-REPO | Canonical repo and Git history restored | PASS | docs/m4/PROGRESS_CHECKPOINT.md R1; clone of origin jobs/m0-skeleton, e653fb1 ancestor |
| R-BUILD | Full production build, no memory cap weakening, Learning input present | PASS | build5.log (BUILD_EXIT=0) with NODE_OPTIONS=--max-old-space-size=1200 |
| D1 | JS-disabled reading, 661 pages | PASS | docs/m4/evidence/final_2026-11-22/nojs_all_661_FINAL.json (661/661, 0 failed) |
| D2 | Golden search 17/17 | PASS | golden_search_FINAL.json (17/17); break-it golden_search_BREAKIT_no_aliases.json (exactly 6 fail) |
| D3 | Route enumeration and 404 | PASS | route_reconciliation_FINAL.json: expected 661 = generated 661 = sitemap 661; 0 non-200; 6/6 unknown 404; 7/7 fragment anchors; break-it: removing one decision route is reported |
| D4 | Visual 360/390/768/1280, overflow, focus, reduced motion | PASS (overflow, focus, reduced motion) | final_2026-11-22/visual/visual_results.json: 20 screenshots, 0 right-side overflow; skip link measured separately; break-it overflow_breakit (scrollWidth 1216 caught) |
| D4-T9 | 44 px targets (T9 criterion) | PASS for controls, row links, rail; running-text links exempt per T9 | tap_target_44_audit_final.json: 0 standalone undersized; 381 running-text links in p/dd remain (exempt by T9 text) |
| D5 | Bengali (T8 automated) | PASS (automated, test fixture, Noto Sans Bengali face) with OWNER-ACCEPTED LIMITATION (physical Android not performed) | final_2026-11-22/T8-BENGALI-rerun.json; accepted record docs/m2b/T8-BENGALI.json untouched |
| D5-font | Production bundled Bengali font | NOT PRESENT: CSS names platform faces only; no font file tracked; bundling would break the M2 gzip budget | docs/m4/PROGRESS_CHECKPOINT.md R4 |
| D5-data | Real Bengali corpus names | OPEN: name_bn is 0 of 268 authorities in M1 data; no Bengali names invented | DISPLAY_READY record |
| F-COUNT | Authorities 268, exams 35, notices 7, registers 4, public posts 321 | PASS (CSV, JSON, RSS agree) | out/data/jobs/*.csv row counts; posts.csv 321 = posts.json 321 |
| F-NUM | NUMBERS.json exports.posts_csv = 348 | DISCREPANCY: generated posts CSV has 321 rows; the 348 value is the database export count. Not edited (generator-owned). | docs/NUMBERS.json |
| F-DB | 348 database posts, 27 not in the public export | PASS (not deleted, filter unchanged) | NUMBERS posts.total 348, files.posts_json 321 |
| F-FEED | Vacancy feed 23/23, vacancy detail 7/7 | PASS | node app/jobs/_tests/m4/feeds.test.mjs; vacancy_detail.test.mjs |
| F-SITEMAP | Sitemap 705 entries = live production; 661 Jobs; 0 Life; 3 /tests/ | PASS (matches live baseline) | out/sitemap.xml vs https://apexiawb.pages.dev/sitemap.xml |
| F-M3 | 38 Life pages byte-identical to live production | PASS | 38 compared, 0 differing |
| M2B | composites 31/31; roles regression 6/6 | PASS | node app/jobs/_tests/m2b/composites.mjs; roles_regression.mjs |
| SEARCH-DATA | Alias source | Accepted M2 X8 table copied verbatim; file records 10 aliases while the M2 wave text says 123 (discrepancy recorded in app/jobs/_data/README.md) | app/jobs/_data/ |
| T12 | p95 ≤ 16 ms | **BLOCKED** (host floor: plain control 16.47 ms on this host; no suitable host available) | T12_BLOCKED_RECORD.md |
| PREVIEW / RELEASE | Fresh preview verified; main fast-forward; production verified | NOT DONE for release (M4 not closed). Preview is run only after push. | see R8 below if recorded |
| M5 | Watch Engine Part 1 | NOT STARTED | — |

AGENT DECISIONS in this pass: D7 (use the accepted X8 alias table as the only alias source; it contains no new translations); D8 (T9 running-text exemption applied to inline links in `p` and `dd` only; row links and rail letters are not exempt).
