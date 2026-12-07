# Senior Session 207 — B2G-2.5 Jobs-domain components

**Date:** 2026-12-02  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Session start:** `672e10fa69630ece071041159891d027d90933f8` (Session 206 control-record head)  
**Domain source/test candidate:** `7a552e1ce2b1e7a58b466fdde05746b08447a346`  
**Final documentation head:** `b57a04ad63701cbdd9a481cadd6fc770bec7e7d0`  
**PR #15:** OPEN / DRAFT / UNMERGED.

## 1. Scope and disposition

Completed B2G-2.5 reuse-first reconciliation of authority, examination, post, notice, vacancy, contact, source, filter, count, search and progressive-loading components against the frozen Jobs fixtures.

**B2G-2.5 COMPLETE WITH VALIDATION QUALIFICATION.** Existing factories are sufficient; one material examination-count label was corrected and eight fixture-based Node tests were added. Source/data equivalence checks passed in the tool runtime. The Node test command was not executed in a local checkout.

## 2. Evidence-backed implementation correction

The existing `examRow({slug,name,bodies})` receives the count of verified cycle-scoped conducting bodies, not the number of every historical/legacy authority association. Its previous visible label was “0 bodies”, which could be misunderstood as a claim that no organisation has ever been associated with an examination.

Changed the visible label to **“Verified conducting bodies: N”**. Zero remains zero; null remains “Not published”. No legacy association is promoted into verified evidence.

Current frozen data facts:
- 35 exam records; no exam-level first-party `source_url`.
- `relations.exam_cycles` = 0 and `relations.exam_cycle_authority` = 0.
- 59 `exam_authority` compatibility edges remain legacy and non-verified.
- 268 authorities: 226 with a supplied source URL, 42 without.
- 348 post records.
- Seven notice records and seven vacancy relations; every vacancy joins exactly one notice by normalized memo/reference, or by title only when memo is absent. All seven joined notice URLs equal their relation source URLs.
- All four accepted X7 contact states occur in the committed authority-contact relation.

## 3. Domain behavior confirmed

- Authority external links appear only when a source URL is supplied; they use `target="_blank"`, `rel="noopener noreferrer"` and an accessible new-tab notice. No missing domain is guessed.
- “Official site” is the corpus's designation, not an independent Apexia verification claim. The About page discloses that sites have not been individually checked; the sites page tells users to verify each notice with the issuing body.
- Posts remain listings, not vacancies. They do not acquire inferred deadlines, open/closed state or verification claims.
- Notice status is derived from the current build date and relation deadline; stored `public_state` is ignored. Only application windows have deadlines. Panels and cancellations do not.
- With a fixed test clock of 2026-12-02, the frozen fixture yields: 2 Panel published, 2 Closing soon, 1 Cancelled and 2 Closed. One expired window still has stored `public_state="open"`; the date-derived status correctly becomes Closed.
- Search uses local static JSON and optional local search-term expansion; it lazy-loads on focus/input, ranks exact word/title prefix/title substring, tie-breaks by type/title, and caps at 80 results.
- Existing filters, A–Z rails, shelf links, count snapshots, alphabetical grouping and the posts load-more control are reused. There is no separate sort dropdown or numbered pagination contract; none was added.

## 4. Tests and source-level validation

Added `app/jobs/_tests/b2g2/domain-components.test.mjs` with eight Node built-in tests:
1. Authority links only when a source URL exists.
2. Exam count is explicitly verified cycle-scoped.
3. Posts remain listings, not vacancies.
4. Seven notice/vacancy records join one-to-one by memo/title.
5. Build-date status and deadline rules; stale stored public state cannot override expiry.
6. Actual contact states match X7.
7. Source/verification language remains qualified and external links are safe.
8. Search, facets, A–Z, counts, ranking and load-more contracts remain present.

Added opt-in command `npm run test:b2g2-domain`. The existing core component test also now asserts the “Verified conducting bodies” label. Source/data inspection at candidate SHA `7a552e1ce2b1e7a58b466fdde05746b08447a346` confirmed:
- All test component calls map to real exports.
- 7/7 notice/vacancy joins are unique and source URLs match.
- Date-derived status distribution is 2/2/1/2 as above.
- All four X7 contact states exist.
- All eight tests, required scripts and disclosure copy are present.

Node execution was not performed. No browser, visual, screen-reader or Android result is claimed.

## 5. Critical generated-output drift carried to B2G-2.7

The current committed generated pages are stale relative to the frozen data and current generator source:

1. `public/jobs/sites/index.html` still reports 28 bodies conducting examinations and 240 publishing jobs. Current `relations.json` has zero verified cycle-authority edges, and current `build.mjs` derives conducting-body classification only from verified cycle-scoped evidence. The old page also says classification may come from legacy database/corpus roles. Do not treat this generated count or classification as current.
2. `public/jobs/notices/index.html` says it was built on 2026-11-23 and still labels the 2026-11-26 deadline “Closing soon”. The current build clock is Asia/Kolkata build date; on 2026-12-02 this deadline derives as Closed.
3. The generated HTML still has the previous footer nested inside `<main>`; the corrected B2G-2.4 source shell has not yet been generated.
4. The generated CSS does not yet contain the new neutral unknown status pill or active/mobile layout styles.

These are **not** to be fixed by editing generated HTML/CSS or by promoting legacy data. They are a required B2G-2.7 regeneration and full-output reconciliation gate. Regenerate only in the planned clean candidate; review every route/count/status/source/canonical/search/RSS/static-asset diff; preserve all B2G-1 JSON/CSV/NUMBERS/relations unchanged; re-run no-JS/link/accessibility checks.

## 6. Exact diff boundary

Comparing Session 206 control head `672e10fa69630ece071041159891d027d90933f8` to domain candidate `7a552e1ce2b1e7a58b466fdde05746b08447a346` changes only:
- `app/jobs/_gen/composites.mjs`
- `app/jobs/_tests/b2g2/core-components.test.mjs`
- `app/jobs/_tests/b2g2/domain-components.test.mjs`
- `package.json`

The component contract and Session 207 report are documentation additions. No canonical JSON/CSV/NUMBERS, generated public HTML/CSS, database, secrets, Cloudflare, Actions, billing, deployment, merge or PR state changed.

## 7. Next action

Proceed to **B2G-2.6 — Accessibility and responsive hardening**. Use the current source templates and CSS, not stale generated HTML, as the correction baseline. Audit keyboard order, visible focus, accessible names, landmarks, status shape/colour in greyscale, contrast, reduced motion, zoom/reflow and 320/360/390/560/768/1024/1280px behavior. Keep no-JS baseline and Android-first constraints. Record browser/device execution honestly; if no browser runtime is available, mark those checks pending for B2G-2.8 rather than claiming success.
