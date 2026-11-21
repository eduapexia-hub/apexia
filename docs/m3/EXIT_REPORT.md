# M3 Life Engine — exit report

**M3 acceptance: NOT ACCEPTED (OPEN).**

Matrix totals (12 rows, reconciled): **PASS 5 · PARTIAL 5 · FAIL 2 · BLOCKED 0 · NOT TESTED 0 · total 12.**

Two blueprint requirements fail outright: each journey stage must link to its official page (row 6), and the personal timeline of "closes in 7 days / opened / result awaited" is not built (row 8). Source coverage is also incomplete: only 3 of 35 exams have an official notification rule (row 3).

## 0. Provenance of the criteria, stated plainly
- **Authoritative text:** `apexia_synthesis/MASTER_BLUEPRINT_JOBS_v2.md`, section "M3 — The Life Engine" (scope bullets 1–5, and the "Life Engine exit" bullet). The same six items appear in `docs/m3/M3_START_HANDOVER.md`, "Scope" 1–6, plus its "Constraints" line.
- **Owner order** "MILESTONE 3 AUTHORISED" (2026-11-21), as summarised in `docs/m3/M3_PROGRESS.md`, adds accessibility and performance budgets.
- **Not found:** a formal numbered list of 12 M3 exit criteria. Earlier reports used 12 criteria. They were my own derivation, not an approved list.
- **Therefore:** the 12-row matrix below is an **owner-scope-derived provisional assessment**. It is not an officially approved acceptance list. Every blueprint scope item and the exit bullet are covered by at least one row.

## 1. Acceptance matrix (provisional)
Statuses: PASS, PARTIAL, FAIL, BLOCKED, NOT TESTED.

| # | Exact criterion | Original source | Status | Implementation evidence | Test evidence | Outstanding limitation |
|---|---|---|---|---|---|---|
| 1 | Candidate profile stored locally, no account, login, email, password, or server PII; no third-party requests | Blueprint M3 scope 1; M3 constraints | PASS | Profile in `localStorage` only (`apexia.life.profile.v1`); no auth or write path in `life.js` | `browser_test.py` 27/27, including the privacy check that no request leaves the origin and no console errors | The privacy check covers the tested sessions and pages, not every possible path. The absence of a server write path was confirmed by code review, not by a test |
| 2 | Profile exportable and importable as JSON, with schema versioning | Blueprint M3 scope 1 | PASS | Export and import in `life.js`; `schema_version: 1` | `browser_test.py`: export downloads a valid file; round-trip import; invalid JSON, wrong schema and future DOB rejected with the saved profile unchanged | Only schema v1 exists; no migration path for a future version is tested |
| 3 | For each examination, the engine answers "can this candidate apply" (eligible / not eligible / cannot be determined) | Blueprint M3 scope 2 | PARTIAL | All 35 exams receive a three-way answer; `evaluateExam` in `engine.mjs` | `engine.test.mjs` 39/39 | A meaningful answer exists for 3 exams only (misc-services, set, slst). The other 32 are undetermined, directory-only, or not accessible (`docs/m3/rules/coverage.json`) |
| 4 | Each answer cites the corpus rule (with locator) and prints the reason | Blueprint M3 scope 2 | PARTIAL | Each criterion carries a `reason`; each rule carries publisher, document, URL, locator and SHA-256 (`docs/m3/rules/rules.json`) | Engine tests cover reasons for pass, fail and missing | Rules exist for 3 exams. `upper-primary-tet` has only a recruitment prerequisite, reclassified to CANNOT BE DETERMINED. The slst XI–XII criterion is also CANNOT BE DETERMINED |
| 5 | Journey spine: Discover → Qualify → Prepare → Apply → Admit → Result → Next step, on each exam | Blueprint M3 scope 3 | PASS | Seven stages in `journey()` (`engine.mjs`), rendered on each exam page | `browser_test.py` journey check; grep confirms all 35 exam pages contain the seven stages; keyboard check: stages exposed as a list | "Card" is implemented as the exam page. The dashboard lists exams as rows |
| 6 | Each journey stage links to the official page | Blueprint M3 scope 3 | **FAIL** | Only the Apply stage carries a source link, and only when a window source exists. Discover, Qualify, Prepare, Admit, Result and Next step have no link | None. No test asserts stage links, so this was not caught by the suite | Official per-exam page URLs are not recorded (`exams.json` `source_url` is null for most exams). Needs sourcing before this can pass |
| 7 | Calendar: every published date becomes an event | Blueprint M3 scope 4 | PARTIAL | `calendarEvents()` builds events from published windows | `engine.test.mjs` calendar tests; `browser_test.py` shows a published deadline (2026-12-03) | Only the 5 published application windows are events. Other published dates in the corpus are not yet events |
| 8 | Personal timeline: what closes in 7 days, what opened, what result is awaited | Blueprint M3 scope 4 | **FAIL** | Not built. No code path produces a 7-day view or a "result awaited" list | None | Needs a timeline view, plus user-entered milestones as the source for "awaited" |
| 9 | Syllabus and preparation hooks attached to the same exam record | Blueprint M3 scope 5 | PASS | Syllabus object per exam; hook on the exam page and in the journey Prepare stage. Topic count read by column name (corrected this run) | `build-life.mjs` validation; manual check of syllabus text | **Only infrastructure (state A).** Official syllabus data (B) and learning content (C) are not present: 0 of 35 exams have published topics |
| 10 | Life Engine exit: ranked, explained list of exams the candidate can apply for today, each with the official link and the justifying sentence | Blueprint Life Engine exit | PARTIAL | `applyToday` (eligible AND open window), ranked by closing date; each item shows an official link and a justifying sentence (`justification()`, added this run) | `engine.test.mjs`: positive path (eligible + open window → listed, with sentence and https link) using a clearly labelled **fixture** window. Closed exams are excluded | The positive path has never been shown with real data: no exam is currently both eligible and open, so the live list is empty by design. Official link depends on the window having a recorded URL |
| 11 | 12-month calendar built only from published dates | Blueprint Life Engine exit | PASS | `calendarEvents()` filters to [today, today + 12 months) using published windows only | `engine.test.mjs`; `browser_test.py` checks that no past date appears | Sparse: 5 published windows in the data |
| 12 | Offline-first; accessibility; performance budgets | Blueprint M3 constraints (offline-first; M2 byte budgets); owner order 2026-11-21 (accessibility, performance) | PARTIAL | Service worker precaches 43 URLs (`apexia-life-…`); Life JS + CSS 12,965 B gzip (final build), under the 90 KB Jobs budget | Offline: `offline_test.py` PASS. Accessibility: axe 0 violations on 38 pages; `manual_keyboard_test.py` PASS. Performance: T12-Life p95 1.01–1.17 ms (see `docs/m3/perf/PERF_INVESTIGATION.md`) | No real screen-reader test. Native date-control focus not measurable from the DOM (LIMITATION). Cold-load long tasks up to 34 ms. The 96 ms task is not confirmed as the same as the 87.90 ms pooled pause. Physical Android not tested (inherited, NOT TESTED) |

## 2. Reconciliation
- PASS: rows 1, 2, 5, 9, 11 → 5
- PARTIAL: rows 3, 4, 7, 10, 12 → 5
- FAIL: rows 6, 8 → 2
- BLOCKED: 0. NOT TESTED: 0 (the physical Android test is inherited, NOT TESTED, and is not part of any row's PASS)
- Total: 12. This matches the table.

## 3. Test results (this run, final build)
- `node --test app/jobs/life/_tests/` → 39 pass, 0 fail (38 prior + 1 positive-path)
- `browser_test.py` → 27/27
- `offline_test.py` → OFFLINE PASS
- `manual_keyboard_test.py` → KEYBOARD PASS (native date stops reported as LIMITATION)
- `a11y_perf_test.py` → axe 0 violations on 38 pages; harness control ≥30 ms; T12-Life p95 1.01 ms (pooled n=6941)
- `build-life.mjs` → validation passed; service worker `apexia-life-c28b2468c195`

## 4. Source coverage
- Rule-backed: misc-services, set, slst. `upper-primary-tet` reclassified to CANNOT BE DETERMINED.
- Directory-pattern only: 6 exams. Never a verdict.
- Cannot be determined: 17. Not accessible: 7. Not published: 2.
- Blocked official hosts remain (HTTP 500 / timeout): see `docs/m3/SOURCE_LOG.md`. Not retried this run.

## 5. Limitations
- Accessibility is automated plus scripted checks, not complete WCAG 2.2 AA conformance. No real screen reader was used.
- The syllabus pillar is out of scope for M3. Only hooks exist.
- The sandbox clock reads 2026-11-21; the build uses 2026-11-19 (see the date-discrepancy item in the handover). Not yet resolved.
- **Deployment (checked once, this run): NOT VERIFIED — mismatch.** Preview `jobs-m0-skeleton.apexiawb.pages.dev` serves `apexia-life-a2e759dbd10b`, which is the build of commit `4172d56`. Final code commit `cfcdd8a` builds `apexia-life-c28b2468c195`. History: at `d96c4d0` the preview served `6a8000dea713` (commit `81c37e9`); it has since advanced one build to `4172d56`'s, so it is lagging, not stuck. Re-check once in the next run; if still stale, record it as the mismatch and do not poll.
