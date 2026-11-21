> **FINAL ACCEPTED VERSION (2026-11-19):** M3 is **OWNER-ACCEPTED WITH DOCUMENTED EXCEPTIONS**. The authoritative record is `docs/m3/OWNER_ACCEPTANCE.md`. The authoritative matrix is the **RECONCILED MATRIX** below (search for "RECONCILED MATRIX"). Criterion statuses are unchanged by owner acceptance: PASS 6, PARTIAL 6, FAIL 0, BLOCKED 0, NOT TESTED 2.
>
> **Criterion 9 (resolved):** the requirement is syllabus and preparation *hooks* on the exam record (integration infrastructure). Status PASS, scoped to infrastructure. Populated syllabus content is not an M3 criterion; it is carry-forward CF-04/CF-05 in `docs/m4/M4_CARRY_FORWARD.md`.
>
> Everything below this note is history and is kept as recorded. Where an older section disagrees with the reconciled matrix, the reconciled matrix governs.

# M3 Life Engine — exit report

**M3 acceptance: NOT ACCEPTED (OPEN).**

Matrix totals (12 rows, reconciled): **PASS 6 · PARTIAL 6 · FAIL 0 · BLOCKED 0 · NOT TESTED 0 · total 12.**

No row fails outright. Two blueprint requirements remain only partly met: stage-specific official pages are not recorded for most stages (row 6), and only 3 of 35 exams have an official notification rule (rows 3–4). The 7-day personal timeline is now built and tested (row 8).

## 0. Provenance of the criteria, stated plainly
- **Authoritative text:** `apexia_synthesis/MASTER_BLUEPRINT_JOBS_v2.md`, section "M3 — The Life Engine" (scope bullets 1–5, and the "Life Engine exit" bullet). The same six items appear in `docs/m3/M3_START_HANDOVER.md`, "Scope" 1–6, plus its "Constraints" line.
- **Owner order** "MILESTONE 3 AUTHORISED" (2026-11-21), as summarised in `docs/m3/M3_PROGRESS.md`, adds accessibility and performance budgets.
- **Not found:** a formal numbered list of 12 M3 exit criteria. Earlier reports used 12 criteria. They were my own derivation, not an approved list.
- **Therefore:** the 12-row matrix below is an **owner-scope-derived provisional assessment**. It is not an officially approved acceptance list. Every blueprint scope item and the exit bullet are covered by at least one row.

## 1. Acceptance matrix (provisional) — SUPERSEDED
> **Superseded.** This earlier table is kept for history only. The authoritative 12-row matrix is the **RECONCILED MATRIX** in the section headed "RECONCILED MATRIX — controlled-completion run" below. Where the two differ, use the reconciled matrix.

Statuses: PASS, PARTIAL, FAIL, BLOCKED, NOT TESTED.

| # | Exact criterion | Original source | Status | Implementation evidence | Test evidence | Outstanding limitation |
|---|---|---|---|---|---|---|
| 1 | Candidate profile stored locally, no account, login, email, password, or server PII; no third-party requests | Blueprint M3 scope 1; M3 constraints | PASS | Profile in `localStorage` only (`apexia.life.profile.v1`); no auth or write path in `life.js` | `browser_test.py` 27/27, including the privacy check that no request leaves the origin and no console errors | The privacy check covers the tested sessions and pages, not every possible path. The absence of a server write path was confirmed by code review, not by a test |
| 2 | Profile exportable and importable as JSON, with schema versioning | Blueprint M3 scope 1 | PASS | Export and import in `life.js`; `schema_version: 1` | `browser_test.py`: export downloads a valid file; round-trip import; invalid JSON, wrong schema and future DOB rejected with the saved profile unchanged | Only schema v1 exists; no migration path for a future version is tested |
| 3 | For each examination, the engine answers "can this candidate apply" (eligible / not eligible / cannot be determined) | Blueprint M3 scope 2 | PARTIAL | All 35 exams receive a three-way answer; `evaluateExam` in `engine.mjs` | `engine.test.mjs` 39/39 | A meaningful answer exists for 3 exams only (misc-services, set, slst). The other 32 are undetermined, directory-only, or not accessible (`docs/m3/rules/coverage.json`) |
| 4 | Each answer cites the corpus rule (with locator) and prints the reason | Blueprint M3 scope 2 | PARTIAL | Each criterion carries a `reason`; each rule carries publisher, document, URL, locator and SHA-256 (`docs/m3/rules/rules.json`) | Engine tests cover reasons for pass, fail and missing | Rules exist for 3 exams. `upper-primary-tet` has only a recruitment prerequisite, reclassified to CANNOT BE DETERMINED. The slst XI–XII criterion is also CANNOT BE DETERMINED |
| 5 | Journey spine: Discover → Qualify → Prepare → Apply → Admit → Result → Next step, on each exam | Blueprint M3 scope 3 | PASS | Seven stages in `journey()` (`engine.mjs`), rendered on each exam page | `browser_test.py` journey check; grep confirms all 35 exam pages contain the seven stages; keyboard check: stages exposed as a list | "Card" is implemented as the exam page. The dashboard lists exams as rows |
| 6 | Each journey stage links to the official page | Blueprint M3 scope 3 | PARTIAL | Links now attached per stage from recorded official data only (`officialLinks`, `journey()`): Discover, Admit, Result and Next step link to the authority's official home page; Qualify links to the rule's official notification (3 exams); Apply links to the window source; Prepare has none, and says so. | `engine.test.mjs`: every real exam's Discover has an https or labelled-legacy link; Prepare never links; Qualify link present for misc-services; every stage has a note. `browser_test.py`: stage links present, all https or labelled legacy. | Stage-specific pages (admit card, result, syllabus, next notice) are not in the corpus, so those stages link to the home page and say so. Prepare has no official page. One authority (WBPSC) is a legacy http host, shown as such |
| 7 | Calendar: every published date becomes an event | Blueprint M3 scope 4 | PARTIAL | `calendarEvents()` builds events from published windows | `engine.test.mjs` calendar tests; `browser_test.py` shows a published deadline (2026-12-03) | Only the 5 published application windows are events. Other published dates in the corpus are not yet events |
| 8 | Personal timeline: what closes in 7 days, what opened, what result is awaited | Blueprint M3 scope 4 | PASS | `personalTimeline()` in `engine.mjs`: closes (today ≤ close ≤ today+7), opened (today−7 ≤ open ≤ today), awaited (from the candidate's own application or exam date, with no result date). Shown in the dashboard section "Your timeline". Nothing is guessed | `engine.test.mjs`: 13 boundary tests with fixed dates (today, +7, +8, −1, −7, −8, year-end crossing, future open, no close date, sorting, unknown slug, no invented result date) plus a real-data rule check. `browser_test.py`: three sections present; awaited misc-services from the user's own date | "Result awaited" can only come from the candidate's entries: no published result dates exist in the corpus. Closes/opened depend on the 5 published windows. Timeline is built at the device's date (Asia/Kolkata) |
| 9 | Syllabus and preparation hooks attached to the same exam record | Blueprint M3 scope 5 | PASS | Syllabus object per exam; hook on the exam page and in the journey Prepare stage. Topic count read by column name (corrected this run) | `build-life.mjs` validation; manual check of syllabus text | **Only infrastructure (state A).** Official syllabus data (B) and learning content (C) are not present: 0 of 35 exams have published topics |
| 10 | Life Engine exit: ranked, explained list of exams the candidate can apply for today, each with the official link and the justifying sentence | Blueprint Life Engine exit | PARTIAL | `applyToday` (eligible AND open window), ranked by closing date; each item shows an official link and a justifying sentence (`justification()`, added this run) | `engine.test.mjs`: positive path (eligible + open window → listed, with sentence and https link) using a clearly labelled **fixture** window. Closed exams are excluded | The positive path has never been shown with real data: no exam is currently both eligible and open, so the live list is empty by design. Official link depends on the window having a recorded URL |
| 11 | 12-month calendar built only from published dates | Blueprint Life Engine exit | PASS | `calendarEvents()` filters to [today, today + 12 months) using published windows only | `engine.test.mjs`; `browser_test.py` checks that no past date appears | Sparse: 5 published windows in the data |
| 12 | Offline-first; accessibility; performance budgets | Blueprint M3 constraints (offline-first; M2 byte budgets); owner order 2026-11-21 (accessibility, performance) | PARTIAL | Service worker precaches 43 URLs (`apexia-life-…`); Life JS + CSS 12,965 B gzip (final build), under the 90 KB Jobs budget | Offline: `offline_test.py` PASS. Accessibility: axe 0 violations on 38 pages; `manual_keyboard_test.py` PASS. Performance: T12-Life p95 1.01–1.17 ms (see `docs/m3/perf/PERF_INVESTIGATION.md`) | No real screen-reader test. Native date-control focus not measurable from the DOM (LIMITATION). Cold-load long tasks up to 34 ms. The pooled maximum recurs at 84–100 ms in this harness (4 runs: 96.21, 87.90, 100.41, 84.79 ms). It is not confirmed as application code; see `PERF_INVESTIGATION.md`. Physical Android not tested (inherited, NOT TESTED) |

## 2. Reconciliation
- PASS: rows 1, 2, 5, 8, 9, 11 → 6
- PARTIAL: rows 3, 4, 6, 7, 10, 12 → 6
- FAIL: none → 0
- BLOCKED: 0. NOT TESTED: 0 (the physical Android test is inherited, NOT TESTED, and is not part of any row's PASS)
- Total: 12. This matches the table.

## 3. Test results (this run, final build)
- `node --test app/jobs/life/_tests/` → 57 pass, 0 fail (38 earlier; +1 apply-today positive path; +13 timeline; +5 official links)
- `browser_test.py` → 31/31
- `offline_test.py` → OFFLINE PASS
- `manual_keyboard_test.py` → KEYBOARD PASS (native date stops reported as LIMITATION)
- `a11y_perf_test.py` → axe 0 violations on 38 pages; harness control ≥30 ms; T12-Life p95 1.00 ms (pooled n=7015), but pooled max 84.79 ms (see row 12 and `docs/m3/perf/PERF_INVESTIGATION.md`)
- `offline_test.py` → OFFLINE PASS; `manual_keyboard_test.py` → KEYBOARD PASS
- `build-life.mjs` → validation passed; service worker `apexia-life-80f72ea0d2b6`  _(historical, superseded: current build is `apexia-life-d8c72b8b2086`)_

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

- Deployment: - **Deployment (checked once this run): NOT VERIFIED — stale.** Preview serves `apexia-life-a2e759dbd10b` (build of commit `4172d56`). Commits `cfcdd8a`, `583129a` and `91ce8e2` (final, expected `apexia-life-80f72ea0d2b6`) are not deployed. The preview has been at `4172d56` since the previous run, so it has stopped following the branch, not just lagged. I cannot see the deploy pipeline from the sandbox and I am not permitted to change hosting settings. Next run: read the repository's deployment configuration (read-only) and record the cause; check once; do not poll.

## Run record: Asia/Kolkata date handling (step 1 of finalisation)

Provisional. Matrix grades are unchanged by this run; it supports rows 7 and 11 with deterministic tests.

Defects found and fixed in `engine.mjs` and `build-life.mjs`:
- `isISODate` accepted impossible dates (`Date.parse("2026-02-30")` is valid in V8). Now a strict calendar check (`isValidISODate` exported).
- `addMonths` overflowed (31 Jan + 1 month gave 3 Mar). Now clamps to the target month's last day. `addDays` now uses UTC components explicitly.
- Date-of-birth "future" check used the UTC date. Now uses the India date from an injected clock (`validateProfile(input, slugs, now)`).
- Build default date was hard-coded to 2026-11-19. Now the India date from the build clock, overridable by `APEXIA_TODAY`; `built_at` (ISO instant) recorded separately from `built_for` (India date).

New tests: `app/jobs/life/_tests/date.test.mjs`, 8 deterministic controlled-clock tests (midnight, month and year end, leap day, invalid dates, DOB boundary, UTC-versus-IST case). `node --test app/jobs/life/_tests/` = 65/65.

Limitation: the sandbox clock reads 2026-11-21 IST, which disagrees with the session date 2026-11-19. This build pins `APEXIA_TODAY=2026-11-19` for its static snapshot. Browsers recompute all dates from the visitor's clock at runtime.

Gates on build `apexia-life-994734cd4df3`: node 65/65; browser 31/31; offline PASS; keyboard PASS (5 native date-control stops, LIMITATION); axe 0 violations on 38 pages; T12-Life pooled n=6530, p95 1.29 ms, max 117.79 ms (recurring tail, unresolved; gate is p95 ≤ 16 ms).

## Run record: stage-specific official links (Step 2, closed)
Each link now carries `kind`: `stage` (dedicated official notice for the exam) or `authority` (general authority home page, not a dedicated page). Admit, Result and Next step only ever show `authority` links, labelled "General authority page (not a dedicated page)". Non-http(s) URLs are never emitted.
Inventory (35 exams, `docs/m3/stage_links.json`): Discover 35 GENERAL_AUTHORITY; Qualify 3 STAGE_SPECIFIC, 32 NO_VERIFIED_PAGE; Prepare 35 NO_VERIFIED_PAGE; Apply 1 STAGE_SPECIFIC (misc-services, closed window), 34 NO_VERIFIED_PAGE; Admit 35 GENERAL_AUTHORITY; Result 35 GENERAL_AUTHORITY; Next step 35 GENERAL_AUTHORITY.
Criterion 6 remains PARTIAL: no verified stage-specific admit-card, result or next-step page exists for any exam, and Prepare has none. Not converted to PASS.
Tests: `stage_links.test.mjs` (9 tests). `node --test` 74/74. Browser 31/31 on port 8790. Offline PASS. axe 0 violations on 38 pages; T12-Life pooled n=7108, p95 1.15 ms, max 50.60 ms.

---
## RECONCILED MATRIX — controlled-completion run (Step 9). PROVISIONAL.

Final grades: **PASS 6 · PARTIAL 6 · FAIL 0 · BLOCKED 0 · NOT TESTED 2 (sub-items of row 12).**
**M3 status: NOT ACCEPTED.** Six criteria are PARTIAL and two checks are NOT TESTED. The owner must accept these limitations explicitly before M3 can close.

Changes from the previous matrix: no status changed by progress alone. Row 11 gained boundary evidence (date tests, CALENDAR_MONTHS, mutation M13 and M16 killed). Row 6 gained explicit kinds (stage vs general authority) but remains PARTIAL. Row 12 gained the accessibility-tree and validation checks, but a screen-reader pass was NOT performed.

| # | Requirement | Implementation evidence | Test evidence | Status | Outstanding limitation / exception |
|---|---|---|---|---|---|
| 1 | Profile stored locally; no account, login, email, password or server PII; no third-party requests | `localStorage` only (`apexia.life.profile.v1`); the only storage write is the profile key (grep). No page loads external script, style, image or frame (grep) | `browser_run.txt` 31/31 incl. privacy (no request leaves the origin) and console; security greps clean | PASS | The absence of a server write path is confirmed by code review and grep, not by a network test across all sessions |
| 2 | Profile exportable and importable as JSON, schema versioned | Export and import in `life.js`; `schema_version: 1` | Browser: export valid; round-trip; corrupted JSON, wrong schema and future DOB rejected with saved profile unchanged. `break_it`: unsupported version rejected (M14, M15 killed). `validation_messages_run.txt` | PASS | Only v1 exists; no migration path for a future version is tested |
| 3 | For each exam, a three-way answer (eligible / not eligible / cannot be determined) | All 35 exams receive a verdict from `evaluateExam` | `node --test` 88/88; `break_it` sweep: no not-eligible verdict without a verified rule, for all 35 exams | PARTIAL | A meaningful verdict exists for 3 exams only (misc-services, set, slst). The other 32 are CANNOT BE DETERMINED, NOT ACCESSIBLE, NOT PUBLISHED or CONFLICTING (`AUDIT_35.md`). VERIFIED 0 |
| 4 | Each answer cites the corpus rule (locator) and prints the reason | Each criterion has a `reason`; each rule carries publisher, document, URL, locator, SHA-256 where retained | Engine tests for pass, fail and missing reasons | PARTIAL | Rules exist for 3 exams only. Four exam-level classifications are PARTIALLY VERIFIED (rule text verified, cycle applicability not). Two rule records labelled VERIFIED are downgraded at exam level in `AUDIT_35.md` |
| 5 | Journey spine: Discover → Qualify → Prepare → Apply → Admit → Result → Next step | Seven stages in `journey()`; rendered on each exam page | Browser journey check; grep: all 35 exam pages carry the seven stages; keyboard: stages exposed as a list; `stage_links.test.mjs` | PASS | 'Card' is the exam page; the dashboard lists rows |
| 6 | Each journey stage links to the official page | `kind` on every link: `stage` (dedicated official notice) or `authority` (general home page). Admit, Result and Next step show general authority pages only, labelled as such. Inventory: `docs/m3/stage_links.json` | `stage_links.test.mjs` (9): no stage link on Admit/Result/Next step; https only; legacy labelled; no third-party host. Browser: stage links present; Prepare states no page recorded | PARTIAL | Inventory of 35 exams: Discover 35 general; Qualify 3 stage-specific; Prepare 0; Apply 1 (closed window); Admit 0 stage-specific; Result 0; Next step 0. No verified stage-specific admit-card, result or next-step page exists. WBPSC is a legacy http host shown as such. gp-ps authority mapping flagged for review |
| 7 | Calendar: every published date becomes an event | `calendarEvents()` from published windows and rule test dates | `engine.test.mjs`; `break_it` calendar boundaries; browser shows a published deadline (2026-12-03) | PARTIAL | Only the published windows and rule test dates are events. Other published dates in the corpus are not yet events |
| 8 | Personal timeline: closes in 7 days, opened, result awaited | `personalTimeline()`; dashboard section "Your timeline" | 13 boundary tests; `break_it`: awaited only from the candidate's own application; browser timeline checks (3 sections; awaited lists misc-services from the user's own date) | PASS | Result-awaited only from the candidate's entries; no published result dates exist in the corpus |
| 9 | Syllabus and preparation hooks on the same exam record | Syllabus object per exam; hook on the exam page and in the journey Prepare stage | Build validation; browser Prepare check | PASS (hooks only) | **Infrastructure only.** Syllabus topics (state B) and learning content (state C) are NOT PRESENT. 0 of 35 exams have published topics. The three completion states stay distinct |
| 10 | Ranked, explained list of exams the candidate can apply for today, with official link and justifying sentence | `applyToday` (eligible AND open window), ranked by closing date; `justification()` | Engine positive path uses a labelled FIXTURE window; `break_it` ranking and expired-window tests; browser apply-today (closed exam not listed; empty state explains) | PARTIAL | Positive path has never been shown with real data: no exam is currently eligible and open, so the live list is empty by design |
| 11 | 12-month calendar built only from published dates | `calendarEvents()` over `[today, today + CALENDAR_MONTHS)`; constant shared by browser and build | Boundary tests: today included, 12 months ahead excluded, default horizon; M13 killed; date tests for month-end and year-end (`date.test.mjs`) | PASS | Sparse: 5 published windows and a few test dates |
| 12 | Offline-first; accessibility; performance budgets | Service worker precaches 43 URLs; Life JS+CSS within the 90 KB budget. SW version is a build hash | Offline PASS; axe 0 violations on 38 pages; keyboard PASS; accessibility-tree check PASS; validation messages PASS; T12-Life pooled p95 1.18 ms (gate ≤ 16 ms) | PARTIAL | See sub-items 12a and 12b and the performance tail below |
| 12a | *Sub-item, NOT TESTED:* screen-reader pass with real assistive technology | None | None. No screen reader, speech output or display server is installed (`SCREEN_READER.md`) | NOT TESTED | Environment limitation; not claimed |
| 12b | *Sub-item, NOT TESTED:* physical Android device test (inherited M2 T8) | None | None | NOT TESTED | Owner-accepted M2 limitation. Must remain NOT TESTED. Not performed |
| 12c | *Sub-item, limitation:* performance tail | `PERF_ATTRIBUTION.md`: tooling (axe) confirmed as the source of audit-mode long tasks. Interaction-only: 1 task > 16 ms in 5,892 observations (78.18 ms, GC-dominated) | `attribution.json`; T12 pooled max this run 106.44 ms | (within row 12) | Application-side source NOT confirmed. Candidate fix identified and not made. The recurring pooled maximum (50–118 ms) is unresolved. The p95 gate passes |

### Acceptance matrix totals (reconciled)
- PASS: 1, 2, 5, 8, 9, 11 = **6**
- PARTIAL: 3, 4, 6, 7, 10, 12 = **6**
- FAIL: **0**
- BLOCKED: **0**
- NOT TESTED: **2** (12a screen reader; 12b physical Android). Both are sub-items of row 12, which is PARTIAL. Neither is converted to PASS.

### Owner acceptance required before M3 closes
1. Syllabus content is not present (row 9 limitation).
2. No verified stage-specific admit-card, result or next-step page exists (row 6).
3. Only 3 exams carry a verdict; the rest are not determined (rows 3, 4).
4. Screen-reader pass NOT TESTED (12a). Physical Android NOT TESTED (12b).
5. Performance tail unresolved (12c).

---
## R13 review (deployment truth), per LEAD_ORDERS.md line 163

**Requirement (verbatim):** "after any push that matters, report the deployment id, the commit SHA it built, and a live-bytes check (curl size + a grep for the new content). A green push is not a deployed page."

**Method:** report the deployment id; report the commit SHA the build came from; fetch the live `sw.js` once after the final push; grep for the expected build version.

**Evidence before final push:** the build version is `apexia-life-d8c72b8b2086` (from the final regression build). Commit SHA: to be recorded at the final push. The deployment id is not obtainable from the sandbox (hosting dashboard, no connected app).

**Findings so far:** the last live observation (earlier run) was `apexia-life-a2e759dbd10b`, which does not match any recent commit. Cause not established from the repository. The R13 check is performed once in the final step of this run.

**Live check (single fetch, this run, no polling):** `https://jobs-m0-skeleton.apexiawb.pages.dev/jobs/life/sw.js` serves `apexia-life-6dcc27c07de2`.
- That is the build of commit `5a5b14c` (verified with `git show 5a5b14c:public/jobs/life/sw.js`), the commit before this run's final work.
- Expected for the final commit `d73566f`: `apexia-life-d8c72b8b2086`. **Mismatch.** Commits `29b1408` (`apexia-life-994734cd4df3`) and `d73566f` are not live.
- Deployment ID: NOT OBTAINABLE from the sandbox (hosting dashboard, no connected app). Not guessed.
- Cause: NOT ESTABLISHED from the repository. The wrangler configuration sets `pages_build_output_dir = out`; the build trigger and settings are held outside the repo.
- Previous observation: `a2e759dbd10b` (older). The live build has moved forward since then, but is still behind the final commit.

**Status:** R13 for `d73566f` = **NOT PROVEN (FAIL for this check)**. Deployment verification = **UNRESOLVED**. Recorded exactly; not polled; no hosting or credential change made.

---

## Run record: final-completion run (2026-11-19, Asia/Kolkata)

**Scope:** continuation only. Checkpoint reconciled against the repo, then: audit host closure, audit header correction, documentation alignment, one final regression on the committed build. No product code changed.

**Repo state at start:** HEAD and `origin/jobs/m0-skeleton` at `b6a641b`; working tree clean; committed SW `apexia-life-d8c72b8b2086`.

**Audit reconciliation (mechanical):** 35 exams in `audit_35.json` match the 35 in `exams.json`. Every rule ID resolves. Notice hashes verified: `set-27-advt-2025.pdf` OK, `wbssc-rules-2025-appointment.pdf` OK. Four unrecorded host citations were found. Two were closed with a single attempt each:
- `old.westbengalssc.com`: FETCHED. Official WBSSC host. Procedural notices only, no eligibility criteria. No classification change.
- `wbhrb.in`: FAILED (single attempt). Not retried. `hrb-services` stays NOT ACCESSIBLE.

**Audit header correction:** done. The Step 3 audit made no network requests. Its host statements are now sourced to Step 2 or to this run, and carry-forward reasons are marked.

**Tests on the committed build (`apexia-life-d8c72b8b2086`):**
- `node --test app/jobs/life/_tests/`: 88/88 PASS.
- `browser_test.py` on 8790: 31/31 PASS.
- `offline_test.py`: OFFLINE PASS.
- `a11y_tree_check.py http://127.0.0.1:8790`: PASS.
- axe and keyboard were NOT re-run in this run. No app code changed since `d73566f`, where both passed (axe 0 violations on 38 pages; keyboard PASS).

**Screen reader:** NOT TESTED — ASSISTIVE TECHNOLOGY UNAVAILABLE (no screen reader, speech output or display server). Row 12a.

**Physical Android:** NOT TESTED (inherited M2 T8, owner-accepted limitation). Row 12b.

**Deployment:** one verification was already used in this run and recorded in `b6a641b`. Live `sw.js` served `apexia-life-6dcc27c07de2`. Expected `apexia-life-d8c72b8b2086`. MISMATCH, UNRESOLVED. No second fetch, no polling. The commit made in this run is docs-only, so the expected SW is unchanged.

**Matrix status:** the reconciled matrix (PASS 6, PARTIAL 6, FAIL 0, BLOCKED 0, NOT TESTED 2) stands. No status changed by progress alone.

**Owner decisions needed before M3 can close** (listed in the reconciled matrix, unchanged): syllabus content absent (row 9); no verified stage-specific admit-card, result or next-step page (row 6); verdicts for only 3 exams (rows 3–4); screen reader NOT TESTED (12a); physical Android NOT TESTED (12b); performance tail unresolved (12c); live deployment MISMATCH (R13).

**M3 status: NOT ACCEPTED.**

