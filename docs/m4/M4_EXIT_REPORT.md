# M4 exit report — the Jobs section

**Status: IMPLEMENTATION COMPLETE AND PUSHED (897c6a4), NOT CLOSED.** One item blocks formal closure, and it is outside the code:

1. **Git history restored and pushed.** The original sandbox had no `.git`. With owner approval the repository was cloned to `/home/user/work/apexia_repo`. The earlier local commit `aa8e05d` was never pushed and is not on the remote. Its content was re-applied on top of the remote branch and pushed as `897c6a4` (branch `jobs/m0-skeleton`, verified with `git ls-remote`). `/home/user/work/apexia` is the older working copy and is no longer canonical.
2. **No deployment verification.** Baseline P8 and completion condition 6 require one deployment check after the final commit. The commit `897c6a4` is pushed, but the deployment check has not been run, so no MATCH or MISMATCH is recorded. Nothing here describes a deployment as successful.

Completion condition 6 of `M4_BASELINE.md` is therefore not met. M4 is not declared closed.

## 1. Scope

The authoritative scope is the Blueprint "Jobs section, built" (Blueprint line 140), as itemised in `docs/m4/M4_BASELINE.md`:

- Deliverables D1–D10 (the Jobs pages and their data).
- Packages P1–P8.
- Completion conditions P (baseline section P).

Out of scope, per baseline section N and owner decisions: Pillar 2 (syllabus), Pillar 3 (learning), offline Jobs (CF-11), the A–Z index for posts (CF-12), M5–M8, eligibility expansion (CF-01/CF-02), hosting and credentials.

**Naming note.** The directive calls the no-JavaScript audit "P5/P6". The baseline numbers it P6. The baseline's P5 is the A–Z index for posts, which the owner deferred as CF-12. This report keeps the baseline numbering and does not rename any package:

| Package (baseline) | Content | Disposition |
|---|---|---|
| P1 | Vacancy cards and detail pages | Complete (accepted, not rebuilt) |
| P2 | Vacancies CSV | Complete |
| P3 | RSS feed | Complete |
| P4 | Sitemap for the Jobs section | Complete (corrected this run, see §4) |
| P5 | A–Z for posts | **DEFERRED BY OWNER (CF-12)** |
| P6 | JavaScript-off reading audit | Complete |
| P7 | Search fallback | Complete (defect fixed this run) |
| P8 | Closure regression | Run; deployment verification not run (blocked) |

## 2. Work packages completed this run

- **P4 correction (sitemap and robots.txt).** The baseline requires the Jobs URLs to be added to the existing sitemap. The previous run wrote a separate `public/jobs/sitemap.xml` instead, and `robots.txt` declares only the root sitemap, which did not contain the Jobs URLs. The generator now writes one `public/sitemap.xml`: existing app entries, minus any path robots.txt disallows, plus one URL per generated Jobs page. The separate file is retired. `/admin` was removed because `robots.txt` disallows it.
- **P6 no-JavaScript audit.** All 661 generated Jobs pages were loaded with scripts disabled. Each page must return 200, have one non-empty heading, render its first content list, and show substantial text. Result: 661 of 661 pass. Six required resources also return 200 (see §3).
- **P7 search fallback defect (fixed).** With scripts disabled, `/jobs/search/` showed a search form that could not work on a static host. The form is now hidden without scripts via a `noscript` style in the page head. The static message and browse links remain. With scripts enabled, the form is visible and a query returns linked results.
- **Home "Recent notices" defect (not reproduced).** The earlier "Starts: Not published" ×7 defect appeared only in a stale pre-run backup. It is not reproduced in current code or output. No code change was made for it. Regression test: `app/jobs/_tests/m4/feeds.test.mjs`, and the P1 test `app/jobs/_tests/m4/vacancy_detail.test.mjs` also passes.

## 3. Verification

| Check | Command | Result | Evidence |
|---|---|---|---|
| Jobs build (661 pages, feeds hook) | `node app/jobs/_gen/build.mjs` | PASS: 661 pages; feeds: 7 vacancy rows, 794 sitemap URLs (661 Jobs) | build output |
| Feeds, CSV, RSS, sitemap, robots, links | `node --test app/jobs/_tests/m4/feeds.test.mjs` | 22/22 | — |
| P1 vacancy pages | `node --test app/jobs/_tests/m4/vacancy_detail.test.mjs` | 7/7 | `docs/m4/evidence/p1_vacancy_detail_tests.out` |
| Internal links, all Jobs pages | `python3 app/jobs/_tests/m4/links_check.py public` | 661 pages, 13,111 internal links, 0 broken, 0 missing fragments | — |
| No-JavaScript audit, all pages | `python3 app/jobs/_tests/m4/nojs_audit.py` | 661/661 pages; 366 pages have a content list; 1 closed native disclosure (`/jobs/registers/`, summary visible) | `docs/m4/NOJS_AUDIT.json`, `docs/m4/evidence/p6_nojs_audit.out` |
| No-JavaScript content and resources | `python3 app/jobs/_tests/m4/nojs_content.py` | 28/28 | — |
| Search fallback | `python3 app/jobs/_tests/m4/search_fallback.py` | PASS (JS off and JS on) | — |
| Accessibility, changed Jobs pages | `python3 app/jobs/_tests/m4/axe_jobs.py` (axe-core 4, WCAG 2.2 AA tags) | 22 page-width checks at 360 and 1280 px; 0 serious or critical | `docs/m4/AXE_JOBS.json` |
| Vacancy visual review | `python3 app/jobs/_tests/m4/vacancy_review.py` | 14/14 (earlier run) | `docs/m4/screenshots/` |
| Numbers | `node app/jobs/_tests/assert-numbers.mjs` | PASS: 138 numbers, 11 identities | — |
| Performance and byte budget | `node app/jobs/_tests/assert-perf.mjs` | PASS: Jobs chunk 1,084 B gz; M2 total 6,453 B gz; 0 third-party | `docs/m4/evidence/assert_perf.out` |
| M2B composite break-its | `node app/jobs/_tests/m2b/composites.mjs` | 31/31 | `docs/m4/evidence/m2b_composites.out` |
| M2B roles regression | `node app/jobs/_tests/m2b/roles_regression.mjs` | 6/6 | `docs/m4/evidence/m2b_roles_regression.out` |
| Life unit tests | `node --test app/jobs/life/_tests/` | 88/88 | `docs/m4/evidence/life_unit_tests.out` |
| Life browser | `python3 app/jobs/life/_tests/browser_test.py http://127.0.0.1:8790` | 31/31 | `docs/m4/evidence/life_browser_test.out` |
| Life offline | `python3 app/jobs/life/_tests/offline_test.py` | OFFLINE PASS | `docs/m4/evidence/life_offline_test.out` |
| Life accessibility tree | `python3 app/jobs/life/_tests/a11y_tree_check.py` | PASS | `docs/m4/evidence/life_a11y_tree_check.out` |

**NOT RUN (unavailable environment; not claimed as passed):** `app/jobs/_tests/m2b/gallery-gate.mjs`, `ld15.mjs`, `m2t.mjs`, `t8_bengali.mjs`, `t12_work.mjs`. These stay NOT RUN until a suitable environment is available.

**Tooling note.** Playwright (Python) and axe-core were installed into the sandbox only, for testing. The project's `package.json` and dependencies are unchanged.

## 4. Sitemap and robots.txt

- `public/robots.txt` already declares one absolute Sitemap line: `https://apexiawb.pages.dev/sitemap.xml`. That is the correct host and path. It is unchanged. The earlier note that robots.txt lacked a Sitemap line was wrong.
- The declared file now lists 794 unique URLs on the canonical origin: 133 app entries and 661 Jobs pages. Every Jobs entry corresponds to a generated page, and every app entry corresponds to an app route. There are no duplicates.
- `/admin` was removed because robots.txt disallows it.
- Not changed, flagged for the owner: the app entries include routes such as `/login`, `/dashboard`, `/notifications`, `/onboarding`, `/daily`, and many `/learn/*/coming-soon` placeholder pages. This report does not judge their eligibility. The baseline requires sitemap entries to be eligible public pages, so the owner should confirm which app routes belong in a public sitemap.

## 5. Acceptance matrix (baseline D1–D10)

| ID | Requirement | Implementation evidence | Test evidence | Status | Limitation |
|---|---|---|---|---|---|
| D1 | Home: shelves and judge-strip, no script in body | `public/jobs/index.html`; 0 scripts | No-JS audit: heading and list render | PASS | — |
| D2 | A–Z directory | `/jobs/sites/` A–Z rail (268 bodies) | No-JS audit | PASS for bodies; posts A–Z **DEFERRED BY OWNER (CF-12)** | `/jobs/posts/` is grouped, not A–Z |
| D3 | Authority pages | 268 pages | No-JS audit (all 661) | PASS | — |
| D4 | Exam pages | 35 pages | No-JS audit | PASS | — |
| D5 | Post pages | 321 pages | No-JS audit | PASS | — |
| D6 | Vacancy card and detail | 7 pages at `/jobs/vacancy/<slug>/`; cards link to them | P1 tests 7/7; vacancy review 14/14; nojs content 28/28; axe 22/22 | PASS | The "Not published" defect was not reproduced; the earlier wording in the baseline is superseded (see §7) |
| D7 | Search | `/jobs/search/`; `search.json`, `search.js` | Search fallback PASS (JS on and off) | PASS | Search needs JavaScript; with JS off the form is hidden and browse links are shown. A static host cannot search server-side |
| D8 | CSV downloads incl. vacancies | `public/data/jobs/vacancies.csv` (7 rows, RFC 4180, CRLF); listed on `/jobs/downloads/` | Feeds tests (header, parity, escaping, download link); nojs content (200, `text/csv`) | PASS | — |
| D9 | Sitemap lists Jobs pages | `public/sitemap.xml` (794 URLs) | Feeds tests (P4 set); robots declaration test | PASS | App entries not reviewed for eligibility (see §4) |
| D10 | RSS | `public/jobs/rss.xml` (7 items, dates from `posted_on`); discovery link in Jobs head and downloads page | Feeds tests (well-formed, count, dates, links, discovery); nojs resource 200 | PASS | Feed items come from vacancy records with a stated posting date only |

## 6. Package and completion conditions (baseline P)

| Condition | Status |
|---|---|
| 1. D1–D10 each have a status with evidence | Met (§5) |
| 2. P1–P7 implemented and tested, or deferred by owner | Met: P5 is deferred by owner (CF-12) |
| 3. Final build passes assertions, numbers, perf, Jobs tests | Met (§3) |
| 4. Changed pages axe-checked at two widths, zero serious or critical | Met (§3, 22/22) |
| 5. Every generated Jobs page reads with JavaScript disabled | Met (661/661) |
| 6. One deployment verification after the final commit, MATCH or MISMATCH | **NOT MET: no committed or pushed final build, and no git history in the sandbox** |
| 7. Closure record states owner-accepted exceptions | Met in this report and `M4_CARRY_FORWARD.md` |

## 7. Superseded records

- `docs/m4/M4_BASELINE.md`, D6 row: the statement that the home "Recent notices" defect was "fixed" is superseded. The defect was not reproduced in current code or output (see §2). The baseline is otherwise kept as written.
- `docs/m4/NEXT_RUN.md`: the earlier statements that robots.txt lacked a Sitemap line, and that the sitemap was a separate Jobs file, are superseded by §4.
- `docs/m4/NEXT_RUN.md`: the earlier "quoted multi-line title" note is superseded. The CSV has no embedded line breaks.

## 8. Known limitations

- **Git history:** resolved. Pushed as `897c6a4` on `jobs/m0-skeleton` (follow-up record `d66015e`). The earlier local `aa8e05d` was never pushed and is superseded by `897c6a4`. `/home/user/work/apexia` is an older working copy, not canonical.
- **Deployment:** unverified. The earlier live `sw.js` build-ID mismatch (`apexia-life-6dcc27c07de2`) is unresolved and was not re-investigated.
- **Screen reader and physical Android:** NOT TESTED. Carried forward from M3.
- **Posts A–Z:** deferred by owner (CF-12).
- **Owner decisions still needed:** (a) the app sitemap entries' eligibility (§4); (b) the unresolved conflict between the Blueprint "Jobs section" definition and the LEAD_ORDERS W8–W10 composite batches, recorded in `M4_CARRY_FORWARD.md`.

## 9. Future carry-forward

CF-11 offline Jobs (roadmap stage, owner-deferred); CF-12 A–Z for posts (owner-deferred); CF-13 Pillars 2 and 3 (separate roadmap workstreams); CF-10 historical batch-record gap (named, not fabricated over).

## 10. Files changed

- `app/jobs/_gen/feeds.mjs`: sitemap merged into `public/sitemap.xml`; robots disallow parsing; separate Jobs sitemap retired.
- `app/jobs/_gen/build.mjs`: search page head rule that hides the form without scripts; `layout()` accepts `headExtra`.
- `app/jobs/_tests/m4/`: `feeds.test.mjs` (P4 rewritten), `nojs_audit.py`, `nojs_content.py`, `links_check.py`, `search_fallback.py`, `axe_jobs.py`.
- `public/sitemap.xml`, `public/jobs/search/index.html`, and regenerated Jobs output. `public/jobs/sitemap.xml` removed.
- `docs/m4/`: this report, `M4_CLOSURE.md` (pointer), `NEXT_RUN.md`, `M4_CARRY_FORWARD.md`, `NOJS_AUDIT.json`, `AXE_JOBS.json`, `evidence/`.

The Life tree (`public/jobs/life`, three Life assets) was restored from the pre-run copy after the build, because the build deletes it and the git restore command is not available.
