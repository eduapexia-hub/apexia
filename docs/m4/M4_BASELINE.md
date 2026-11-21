# M4 execution baseline — "The Jobs section, built"

Status: **IN PROGRESS** (authorised by the owner on 2026-11-19 after the M3 owner-acceptance record, `docs/m3/OWNER_ACCEPTANCE.md`).
Canonical checkpoint: `docs/m4/NEXT_RUN.md`. Carry-forward register: `docs/m4/M4_CARRY_FORWARD.md`.

Each statement below is tagged with its source:
- **[BP]** Blueprint requirement (`/home/user/apexia_synthesis/MASTER_BLUEPRINT_JOBS_v2.md`, section 3, M4 at line 140, and sections 2, 6, 7).
- **[OWN]** Owner-defined overall objective (owner order of 2026-11-19, Part 5).
- **[REC]** Engineering recommendation. Not a requirement. Each one can be rejected by the owner.

Nothing is added to scope silently.

---

## A. Objective and scope

**[BP]** M4 builds the Jobs section on the M2 components over the M1 data: home (shelves and judge-strip), A–Z directory, authority page, exam page, post page, vacancy card and detail, search, CSV downloads, sitemap and RSS. It is a static export. Every page works with JavaScript disabled for reading, and is enhanced when JavaScript is available.

**[BP]** M4 belongs to Pillar 1 (Jobs). Blueprint section 1: "this programme builds Pillar 1 in full".

**[OWN]** The overall objective is a comprehensive, trustworthy West Bengal government-examination preparation platform. M4 advances it through the Jobs pillar only.

**Out of M4 scope** (section N).

## B. Functional deliverables (BP list, with verified status)

Verification was done from the built output in `public/jobs/`, on the current build (2026-11-19).

| # | Deliverable [BP] | Status | Evidence |
|---|---|---|---|
| D1 | Home: shelves and judge-strip | Present | `public/jobs/index.html` (no script in the page body) |
| D2 | A–Z directory | Present for bodies: `/jobs/sites/` (268 bodies, A–Z rail). Posts index is grouped by group and department, not A–Z | `public/jobs/sites/index.html`; `public/jobs/posts/index.html` |
| D3 | Authority page | Present: 268 pages | `public/jobs/authority/<slug>/` |
| D4 | Exam page | Present: 35 pages | `public/jobs/exam/<slug>/` |
| D5 | Post page | Present: 321 pages | `public/jobs/post/<slug>/` |
| D6 | Vacancy card and detail | **PASS (P1, 2026-11-19).** 7 detail pages at `/jobs/vacancy/<slug>/`; each notice card links to its detail page. [SUPERSEDED, see docs/m4/M4_EXIT_REPORT.md §2: this defect was not reproduced in current code or output; no code change was made] Originally recorded as fixed in the same package: home Recent notices showed "Starts: Not published" for all 7 (read from the vacancy record, which has no start date) | `app/jobs/_tests/m4/vacancy_detail.test.mjs` (7/7, break-it included); `docs/m4/evidence/` |
| D7 | Search | Present: `/jobs/search/` with `search.json` and `search.js` | `public/jobs/search/index.html`; `public/jobs/search.json` |
| D8 | CSV downloads | Partial: 5 CSVs (authorities, exams, notices, posts, registers). **No vacancies CSV** | `public/data/jobs/*.csv`; `/jobs/downloads/` |
| D9 | Sitemap | Present as `public/sitemap.xml`, but it lists the Next.js app routes. **Jobs pages not verified in it** | `public/sitemap.xml` (134 URLs) |
| D10 | RSS | **Absent** | No RSS or feed file in `public/` |

## C. User journeys and expected behaviour

- **J1 — Find a body.** Home → A–Z directory → authority page → its notices and posts. Expected: every name appears under its letter; empty letters are muted, not tappable.
- **J2 — Find an exam.** Home or search → exam page → stages, subjects, bodies, posts, notices. Expected: a missing stage or post is shown as "not stated", never filled in.
- **J3 — Check a window.** Home "Application windows open now" → notice card → **vacancy detail (D6)**. Expected: deadline, status, authority, notice reference, and the official source, all from the record. The status is derived from the build date (Asia/Kolkata); it is not stored.
- **J4 — Follow updates.** RSS (D10) or the vacancies CSV (D8). Expected: each item is a record that exists in the database, with its date and source.
- **J5 — Read without JavaScript.** Every page renders its content with scripts disabled; scripts only add search and the bottom sheet.

## D. Architecture to be preserved

- **Generator:** `app/jobs/_gen/build.mjs` (746 lines) writes `public/jobs/**`. It reads only committed data (`public/data/jobs/*.json`, `relations.json`, `docs/NUMBERS.json`). It fails the build on any count mismatch, dangling relation or unexpected script.
- **Components:** `app/jobs/_gen/composites.mjs` (composite functions; break-it tested in `app/jobs/_tests/m2b/composites.mjs`).
- **Tests:** `app/jobs/_tests/assert-numbers.mjs`, `assert-perf.mjs`, `m2b/*`.
- **Generated output is tracked in git** (703 tracked files under `public/jobs`). A rebuild changes tracked files; the commit records them.
- **Life Engine (M3)** is separate: `app/jobs/life/**` and `public/jobs/life/**`. M4 must not change its behaviour.
- **Static export:** `next.config.ts` sets `output: "export"`.
- **Headers:** `public/_headers` (cache rules; `sw.js` no-store).
- Departments remain WITHHELD (`DEPTS_PUBLISHED = false`) until the owner reconciles the count.

## E. Data structures and source-provenance standards

- **[BP] Records:** `authorities`, `exams`, `posts`, `registers`, `vacancy`, `notices`, and the relations (`exam_authority`, `exam_post`, `authority_post`, `notice_vacancy`, `vacancy_post`). Read from `public/data/jobs/relations.json`.
- **[BP] Provenance:** every shown organisation is an official body as the corpus declares it (U1, U5). Corpus-stated flags survive.
- **[BP] Counts:** "N from the corpus + M added by Apexia". Counts are read from `docs/NUMBERS.json` and checked at build time (R2).
- **[BP] Never:** an invented vacancy, date, fee, "last updated" stamp, confidence badge, or dark pattern.
- **[REC]** Each new page type reads only fields that exist in the record. A missing field prints "not stated" or "not published", never a guess.
- **[REC]** Any external link must be `https://` and labelled as opening a new tab. Non-https source URLs are shown as text, not as links.

## F. Official-source retrieval and verification policy

- **[BP] U7:** "cannot read it from here" is never doubt. The only public sentence: *"Apexia could not read this source from here."*
- **[OWN] M3 owner acceptance:** do not retry blocked hosts endlessly; do not invent URLs, dates or criteria.
- **[REC]** Source additions follow U4-R (official domain, content test, relevance) and are logged with the evidence URL and test result. M4 adds no new sources unless a package says so.
- **[REC]** Coverage improvements for the 35 exams are a separate, owner-tracked workstream (CF-01, CF-02), not an M4 gate.

## G. UI and UX requirements

- **[BP] Section 6:** no colour-only status (pills carry text and shape); no badge that implies doubt about a corpus site; no "last updated" stamp; no "verified/unverified" wording; no empty state that looks like a bug; no modal without Esc; no text under 12 px on mobile; no tap target under 44 px; no webfont, icon library, animation library or CSS-in-JS.
- **[BP] Bengali:** no Bengali-only essential information.
- **[REC]** New pages use the existing `layout()` shell, the existing pill and tag styles, and the existing composite components. No new visual language.

## H. Offline and local-data considerations

- **[BP]** The Jobs section is a static export. It needs no server at read time.
- **[REC]** M4 does not add a service worker to the Jobs section (none exists today). Offline reading of Jobs is not a current requirement; it is recorded as CF-11 for owner decision.
- The Life Engine's local profile is not touched by M4.

## I. Accessibility and performance requirements

- **[BP] M2-T1…T12** (contrast, greyscale, keyboard, axe at two widths, bytes, CLS, reduced motion, Bengali, touch targets, reflow 320 px/200 %, print, list performance) apply to the Jobs pages. M4 must keep them passing.
- **[BP] M2-T12:** p95 frame time under 4× throttle ≤ 16 ms (`NUMBERS.json`).
- **[REC]** Every M4 package runs axe on the pages it changes and the Jobs byte budget check (`assert-perf.mjs`).
- Screen-reader testing is NOT TESTED (environment). Same status as M3; see CF-06.

## J. Security and privacy

- **[BP] Section 6 and the laws:** no personal data on the server; no analytics that track a person (M8 requirement, not M4).
- **[REC]** No third-party script, font or request is added. `grep` for external `src`, `href` to fonts, and `<script` on new pages before each commit.
- Credentials are never printed. The Supabase anon key classification is recorded in `docs/m2b`; M4 does not touch it.

## K. Dependencies and prerequisites

- Node available; `npm ci` already run in the repo (`node_modules` present).
- `public/data/jobs/relations.json` and `docs/NUMBERS.json` are committed.
- The M2B finish board lists the M4 batch record as **OPEN** (process item, owner decision). See CF-10. It is not a technical prerequisite.
- The M3 closure (`docs/m3/OWNER_ACCEPTANCE.md`) is accepted; M3 code is not a dependency for M4 Jobs pages.

## L. Test and acceptance strategy

For each package:
1. **Generator assertions** in `build.mjs` for every count and relation the package reads (fail the build on mismatch).
2. **Node tests** for any new pure function (e.g. the vacancy detail row builder), with at least one test that can fail.
3. **Build** via the jobs generator, then `assert-numbers` and `assert-perf`.
4. **Static checks:** no script on pages that must read without JS; no external request; all new links resolve to generated files.
5. **Browser check** (only for interactive changes): Playwright on port 8790 with the existing `browser_test.py` pattern.
6. **Break-it:** at least one deliberate fault per new component must fail a test (R-rule; `BP` section 7, item 4).
7. **Evidence file** under `docs/m4/evidence/` with the actual command output.

## M. Work packages (logical order)

Each package has: objective; files; functional acceptance; tests; dependency; completion definition.

**P1 — Vacancy card and detail (D6). COMPLETE 2026-11-19.** Evidence: `docs/m4/evidence/node_m4_p1.txt` (7/7), `docs/m4/evidence/axe_m4_p1.txt` (12 page-width checks, 0 violations). Old-code check: 7 wrong home dates and 0 of 7 detail links before the fix.
- Objective: one detail page per vacancy record (7 records) at `/jobs/vacancy/<slug>/`; each notice card links to its detail page.
- Files: `app/jobs/_gen/build.mjs` (new `vacancy/` pages; link from `vacCard`); tests in `app/jobs/_tests/m4/`.
- Functional acceptance: the page shows title, kind, authority (linked), posted date, deadline or "not stated", notice reference and memo when linked, the status derived from the build date for application windows, the posts linked in the database (or "none linked in the database"), and an https official source link when the record has one. The page is noindex like the other Jobs pages. It has no script.
- Tests: count = 7 (matches `REL.vacancy.length`); each page contains its title; no page has a script; every notice card on `/jobs/notices/` links to an existing detail page; status is absent for panels and cancellations; break-it: remove the detail link from a card → test fails.
- Dependency: none beyond existing data.
- Completion: P1 test suite passes; build passes; evidence file recorded; committed and pushed.

**P2 — Vacancies CSV (D8).** Add `public/data/jobs/vacancies.csv` from `relations.json` and list it on `/jobs/downloads/`. Test: row count = 7; header matches; no field invented. Depends on P1 only for the link text.

**P3 — RSS feed (D10).** `/jobs/rss.xml` listing the 7 notices/vacancies, newest first by start date, each item linked to its detail page (P1). Test: XML well-formed; item count = 7; every link resolves to a generated file. Depends on P1.

**P4 — Sitemap for the Jobs section (D9).** Add the generated `/jobs/` URLs to the sitemap without removing existing entries. Test: each generated Jobs HTML file has an entry; no entry points to a missing file. Depends on P1–P3 for complete URL list.

**P5 — A–Z for posts (D2 gap).** Verify or add a letter rail to `/jobs/posts/`. Decision on whether this is required: the Blueprint lists "A–Z directory" without naming posts. Recorded as an owner question (CF-12) before implementation.

**P6 — JS-off reading audit (J5).** Test every generated Jobs page with scripts disabled: the main heading and the first list render. Test count = number of generated pages.

**P7 — Search fallback check (D7).** Verify `/jobs/search/` shows a usable form and a static message with JS off. Test on the page.

**P8 — M4 closure regression.** Full Jobs build, assertions, axe on changed pages, byte budget, one deployment verification after the final commit (no polling). Closure record `docs/m4/M4_CLOSURE.md` (written at the end, not before).

## N. Explicit exclusions and out of scope

- **Pillar 2 (Syllabus) content:** populated syllabus topics, subject-wise syllabus documents, and syllabus ingestion. Owner-tracked (CF-04, CF-05). Not built in M4.
- **Pillar 3 (Learning):** subject-wise learning content, previous-year questions and explanations, mock tests and assessments, current affairs and practice, candidate progress. Not built in M4.
- **Existing Next.js routes** under `app/` (for example `learn`, `pyq`, `tests`, `practice`, `daily-quiz`, `current-affairs`, `syllabus-prototype`): they exist in the repository from earlier work. M4 does not change them. Their status against the Blueprint is a mapping task (section O), not M4 work.
- **M5–M8:** watch engine, readers, machine, hardening, scale-out and launch. Not started.
- **Eligibility source expansion** (CF-01, CF-02): owner-tracked; it does not block M4 Jobs pages.
- **Hosting, Cloudflare, credentials:** not changed.
- **New sources or crawling:** not in M4 packages unless a package states it.
- **Departments:** withheld; not in M4.

## O. Mapping of the owner's overall objectives to the roadmap

The owner's Part 5 list is an overall product objective. Each item is mapped below to where it belongs in the Blueprint. None is assumed to be M4.

| Owner objective | Blueprint location | Status in repo | Placement |
|---|---|---|---|
| Broad examination coverage | Pillar 1, M1 data, M5 readers | 35 exams, 268 bodies, 321 posts | M4 presentation; coverage growth CF-01/CF-02 |
| Reliable official notifications | M5 watch engine | 7 vacancy records; no live watcher | M5–M7; not M4 |
| Recruitment and eligibility information | M3 (Life Engine) and M1 data | 3 exams with verified rules | Accepted M3 exception; CF-01 |
| Comprehensive syllabus coverage | Pillar 2 (Syllabus), attached to the exam object (M3 hook) | Hook present; 0 of 35 topics | Pillar 2; CF-04/CF-05 |
| Subject-wise educational material | Pillar 3 (Learning) | Learn routes exist in `app/` | Pillar 3; mapping only |
| Previous-year questions and explanations | Pillar 3 (Learning) | `pyq` route exists in `app/` | Pillar 3; mapping only |
| Current affairs and practice | Not defined in the Blueprint as a pillar | Routes exist in `app/` | Owner decision on placement (CF-13) |
| Examination preparation | Pillar 2 and Pillar 3 | Preparation hook on the exam page | Pillars 2/3 |
| Mock tests and assessments | Pillar 3 (Learning) | `tests` route exists in `app/` | Pillar 3; mapping only |
| Candidate progress | Life Engine profile (M3) and Pillar 3 | Local profile only | Pillar 3 for progress tracking; not M4 |
| Recruitment-stage tracking | M3 journey spine | Seven stages present | M3 (done); stage links CF-03 |
| Useful resources and guidance | Pillar 1 (about, contact, disclaimer) and Pillar 2/3 | `about` present | Pillar 1 maintenance; resources beyond that: CF-13 |

**Recommendation [REC]:** the owner should decide whether Pillars 2 and 3 are the next milestones after M4 (CF-13). Until then, the existing non-Jobs routes are not part of any accepted milestone and are not extended.

## P. Final M4 completion conditions

M4 is complete only when all of the following hold, with evidence:
1. D1–D10 each have a status of PASS, PARTIAL, or NOT TESTED, with evidence. None is marked PASS without a test.
2. P1–P7 are implemented and tested, or explicitly deferred by the owner.
3. The final build passes all generator assertions, `assert-numbers`, `assert-perf`, and the Jobs tests.
4. Every changed page is axe-checked at two widths, with zero serious or critical violations.
5. Every generated Jobs page reads with JavaScript disabled (P6).
6. One deployment verification after the final commit, recorded as MATCH or MISMATCH. No polling.
7. The M4 closure record states the owner-accepted exceptions. The status is never "complete" while a Blueprint deliverable is missing without an owner decision.
