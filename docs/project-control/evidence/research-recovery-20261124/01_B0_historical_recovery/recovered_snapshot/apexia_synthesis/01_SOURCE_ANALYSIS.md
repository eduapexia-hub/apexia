# 01 — PER-SOURCE DEEP ANALYSIS

> Four independent builds, all started from the same scaffold, all asked to build
> the Apexia Job Portal. Judged on merit per idea, not per source. Ratings are
> 1–5. "Constitution fit" is measured against `PROJECT_CONSTITUTION.md`.

---

## A1 — `senior-web-development-architect`

**Concept.** Treat the job portal as a *printed employment gazette*. Every
surface is a register page: paper stock, double rules, ink, a red verification
seal, brass accents, plate numbers ("Plate I — the employment gazette"). One
route, `/jobs`, with two tabs driven by `?tab=directory` / `?tab=jobs`.

**Strengths (with references)**
- **`src/lib/board.ts`** — the single best piece of engineering in the corpus: a
  pure, server-free status model. `jobStatus()` returns
  `awaiting | open | closing | closed`; `STATUS_ORDER` sorts closing→open→awaiting→closed;
  `daysLeft()` drives urgency. No DB, no client coupling. Directly reusable and
  exactly what a static export needs.
- **"Date awaited" instead of a guessed date** (`DATE_LABEL.awaiting`). This is
  the owner's no-invention rule expressed in code.
- **Deterministic header offset**: `--header-h: 57px` / `81px` at `md`, so sticky
  control bars pin at exactly `top-[var(--header-h)]` instead of overlapping.
  Fixes a real bug Apexia has today.
- **Ledger statistics strip** — open-now count · total vacancies · closing in 7
  days · last verified. Four numbers that answer "is anything happening?" instantly.
- **Richest curated vacancy set**: 25 records carrying advertisement numbers,
  memo numbers, pay levels, edit windows and per-record notes; total 12,765
  vacancies. Real editorial work, not scraped noise.
- **A–Z rail** with `presentLetters` computation — letters with no entries are
  disabled rather than dead-ending the user.
- Editorial typography craft: tracked small-caps `.smallcaps`, `double-rule`,
  `tnum` for figures, `prefers-reduced-motion` kill-switch, procedural SVG grain
  with **no runtime fetch**.

**Weaknesses**
- **Fewest sources: 156–185 entries** vs 223–232 elsewhere. Fails the "nothing
  missed" bar on coverage.
- Design language (newsprint/red-seal/brass/navy-indigo/serif) is a *different
  brand*. Beautiful, but it is not Apexia.
- Only one Bengali string in the whole build.
- `/jobs` is a single page holding both tabs — good for the spec, but with 185
  rows it becomes a very long scroll with no per-authority detail page.
- `store.ts` + `/api/seed` imply a DB that isn't reachable under static export.

**Unique ideas nobody else has:** the gazette/"verification seal" metaphor; the
`STATUS_ORDER` ranking; "Date awaited"; the deterministic `--header-h` offset.

---

## A2 — `senior-web-development-architect (1)`

**Concept.** Calm, routed, road-to-a-job guide. Navy + gold + ivory with a serif
display voice and glass cards. IA is *route-per-section*: `/jobs/current`,
`/jobs/websites`, `/jobs/exams`, each its own page.

**Strengths**
- **`src/lib/sync.ts` — the highest-value file in the entire corpus.** It carries
  15 *deep-linked* official recruitment pages, not homepages:
  `psc.wb.gov.in/advertisement.jsp`, `prb.wb.gov.in/recruitments`,
  `wcdsw.wb.gov.in/notice/recruitment_notice`, `udma.wb.gov.in/public/recruitment`,
  `wbprms.in/notice/postlist`, `kmcgov.in/.../KMCRecruitment.jsp`,
  `hrb.wb.gov.in/`, `wbbpe.wb.gov.in/`, `employmentbankwb.gov.in/view_advertisement.php`,
  `calcuttahighcourt.gov.in/Notices/recruiment-notice`, `tetsd.wb.gov.in/tetsd/`,
  `wbspmg.wb.gov.in/.../recruitment`, `power.wb.gov.in/recruitment/`,
  `wbcsc.org.in/wbcsc/Default.aspx`, `mscwb.org/`.
  It also **corrects the domains** other builds got wrong (`hrb.wb.gov.in`, not
  `wbhrb.in`; `wbbpe.wb.gov.in`, not `wbbpe.org`).
- **15 `aria-*` attributes in one component** (`DirectoryExplorer.tsx`) — the
  accessibility leader of the corpus. Prio​ritised live-region result counts.
- **CSV export of the directory** (4 references) — a genuinely useful, free utility.
- **`NoticeBoard.tsx`** — a dedicated notice stream with kind classification
  (`vacancy | admit | result | schedule | interview | notice`). Nobody else
  separated notice *kinds*.
- **Honest failure design in `sync.ts`**: "If a site cannot be reached from the
  server, that is recorded honestly and the website shows a direct link to the
  official page instead." This is the exact behaviour my reachability audit proved
  is necessary.
- `exams.ts` — 24 exams with posts, ordered stages, syllabus summary and a
  qualification level. Bridges to the Syllabus Engine; the only source that did.

**Weaknesses**
- Deep-link list is unreachable from this cloud server for most entries (all
  `*.wb.gov.in`) — heroic data, no working verification path *for the live site*.
- Hero copy is generic ("Your road to a government job in West Bengal").
- No per-vacancy detail page, no canonical vacancy schema with evidence fields.
- DB + sync imports assume a Node runtime and a live DB; incompatible with export.

**Unique ideas:** deep-linked official *recruitment pages*; notice-kind
taxonomy; aria-live result announcements; CSV export; exam↔authority linking.

---

## B1 — `senior-web-development-lead`

**Concept.** "A clearer road from learning to a public career." Navy/teal/gold
glassmorphism, and the only build that **wrote its own binding directive**
(`docs/SENIOR_DIRECTIVE_JOB_PORTAL.md`) and enforced it.

**Strengths**
- **The directive** is the closest thing in the corpus to the owner's own voice:
  "Never present an undated, invented, or private-aggregator vacancy as live."
  "Never invent a vacancy count when the official feed does not publish one; use
  'See official notice'." "When official sources disagree on a deadline, show the
  official notice and state the discrepancy." Adopt this as house law.
- **Largest directory: 223 records**, each with `conductsExams` (boolean),
  `trust` (`official | official-reference | application | legacy | cross-check`),
  `featured`, `letter`, `summary`, `domain`. Best-structured directory data model.
- **Two tabs, exactly as the owner asked** — `/jobs` and `/jobs/websites`.
- **Per-vacancy detail route** `/jobs/[slug]` that "never loses the official link".
- **18-field vacancy schema** with `verification`, `origin` and `verifiedOn` —
  full provenance per row. Best governance model.
- `SourceDirectory.tsx`: trust legend, "Read the badges", "Child-simple safety
  rule", CSV export (6 refs), "Start here — the principal exam authorities".
- A curator route `/jobs/manage` and `POST /api/jobs/refresh`.

**Weaknesses**
- **Its 63-job board is mostly one feed.** 40+ rows are NHM/H&FW duplicates
  ("Staff Nurse NUHM" ×5, "Medical Officer AYUSH MHT Female" ×3, "Block Data
  Manager" ×3 …). Sum of `vacancies` across all 63 records = **247** — i.e. only
  one record actually carries a number. Presented as a "live board" this
  overstates breadth.
- Navy/teal palette — direct constitutional conflict.
- Feed sync requires a server; unusable as deployed.
- `/jobs/manage` is an owner-only admin form that needs a DB — the owner has only
  a phone and no server, so it is unbuildable in practice.

**Unique ideas:** `conductsExams` as a first-class boolean; the trust taxonomy;
origin/verifiedOn provenance; "Start here" featured-authority block; the
discrepancy rule (show both dates, state the conflict).

---

## B2 — `senior-web-development-lead (1)`

**Concept.** The widest product: navy/ivory/sand, serif display, and **three**
job routes (`/jobs/live`, `/jobs/directory`, `/jobs/exams`) plus `/admin`,
`/learner`, `/syllabus`, `not-found`, alerts API.

**Strengths**
- **Most sources: 232 domains** — coverage leader.
- **Best-organised CSS.** It is the only build with a real component layer:
  `.btn / .btn-primary / .btn-gold / .btn-ghost / .btn-sm`, `.chip / .chip-active`,
  `.tag`, `.input / .select` (with an inline-SVG chevron), `.card / .card-hover`,
  `.line-clamp-2/3`, `.eyebrow`, `.gold-rule`, `.pulse-dot`. Drop-in reusable.
- **`job-card.tsx` is the best single card in the corpus**: status pill, "Dates
  not announced yet" fallback, "See official notice for dates", `DeadlineText`
  urgency, "Posts", "Minimum study", "Featured".
- **`exams-explorer.tsx`** structures an exam the way a student thinks:
  "Posts you can get · Subjects to study · Stages in order · Who can apply ·
  About the body · Syllabus (Phase 2)". Best IA for the exam↔job bridge.
- `role` taxonomy `conducts | notices | employer | apply | directory` — more
  precise than B1's single `conductsExams` boolean.
- A real `not-found.tsx`, and an alerts endpoint (`/api/alerts`).
- Home page states its own provenance honestly: "compiled from 21 independent
  research files… Last verification: 18 Nov 2026".

**Weaknesses**
- **Thinnest vacancy data: 14 records, 0 with a vacancy count.** It cannot carry
  Tab 2 on its own.
- Three job routes fragment the owner's explicit "two tabs" instruction.
- Serif display + navy — constitutional conflict.
- `not-found.tsx` and `/learner` are scaffolds, not products.
- Admin form again assumes a DB.

**Unique ideas:** the reusable `.btn/.chip/.tag/.input` class layer; the six-part
exam anatomy; deadline urgency text; "Dates not announced yet" microcopy.

---

## Scorecard (1–5)

| Dimension | A1 gazette | A2 routed | B1 lead | B2 wide |
|---|---|---|---|---|
| Visual design | **5** | 3 | 4 | 4 |
| UX / IA | 3 | 4 | **5** | 3 |
| Copywriting | 4 | 3 | **5** | 4 |
| Code quality | **5** | 4 | 3 | 4 |
| Architecture | 3 | 3 | 3 | 3 |
| Accessibility | 4 | **5** | 3 | 4 |
| Performance | **5** | 4 | 3 | 4 |
| SEO | 2 | 3 | **4** | 3 |
| Originality | **5** | 3 | 4 | 4 |
| **Constitution fit** | **3** | 2 | 3 | 2 |
| **Directory coverage** | 2 (156) | 4 (210) | 4 (223) | **5** (232) |
| **Vacancy depth** | **5** (25 rec / 12,765 posts) | 3 | 3 (63 rec / 247 posts) | 1 (14 rec / 0 posts) |

**Architecture scores are uniformly low and deliberately so.** All four chose
Next 16 + Drizzle + `pg` + API routes. None can deploy to Cloudflare Pages as a
static export, none is zero-cost at runtime, and all four break Apexia's locked
stack. This is a shared flaw, not a differentiator — and it is the one thing the
master design must not inherit.
