# M3 EXECUTION QUEUE — CLOSED (2026-11-19)

M3 is **OWNER-ACCEPTED WITH DOCUMENTED EXCEPTIONS** (`docs/m3/OWNER_ACCEPTANCE.md`). The M3 execution queue is closed. The sections below are historical checkpoints for M3 and are kept unchanged.

Do not run M3 continuation work. Any new M3 defect requires new evidence and an owner request. The current checkpoint is `docs/m4/NEXT_RUN.md`.

# M3 — handover for the next run

## Actual state (verify at the start of the next run)
- Branch `jobs/m0-skeleton`. The run commit is recorded in the run report; a commit cannot contain its own hash.
- M3 acceptance: **NOT ACCEPTED**. Matrix (provisional, 12 rows): PASS 6 · PARTIAL 6 · FAIL 0 (`docs/m3/EXIT_REPORT.md`).
- Authoritative scope: `apexia_synthesis/MASTER_BLUEPRINT_JOBS_v2.md` §M3. No formal 12-criterion list was found.
- Service worker on the final build: `apexia-life-80f72ea0d2b6`.
- Tests on the final build: node 57/57; browser 31/31; offline PASS; keyboard PASS (native date stops = LIMITATION); axe 0 violations on 38 pages; T12-Life p95 1.00 ms.

## Done in the last run
- Row 8 (timeline): `personalTimeline()` with inclusive boundaries; dashboard section "Your timeline"; 13 boundary tests.
- Row 6 (official links): per-stage links from recorded data only. Prepare has none (says so). Legacy WBPSC http host labelled.
- `el()` now flattens nested arrays fully (a nested link list was silently rendering as text).

## Not done, in priority order
1. **Row 6, stage-specific pages.** Admit, Result and Next step link to the authority home page. Only real stage-level official pages may replace them, and only when sourced. Prepare needs an official source or stays empty.
2. **Parts 6–7: source retrieval and date handling.** Read `docs/m3/SOURCE_LOG.md` first; use only new hypotheses. The build still uses a hard-coded 2026-11-19 date while the sandbox clock reads 2026-11-21. Make "today" derive from Asia/Kolkata at build time, with an override for tests.
3. **Rows 3–4 coverage.** Only 3 of 35 exams have notification rules. Retrieve official notifications for the rest, or record each as CANNOT BE DETERMINED with the reason.
4. **Composite break-it tests and the R13 batch review.** Not started.
5. **Performance attribution.** Record child events per long task in `a11y_perf_test.py`, and run a fresh-context trace alongside the existing one. Do not change the existing harness to get a lower number. The pooled max has recurred at 84–100 ms in four runs.
6. **Deployment (first task).** Preview serves `apexia-life-a2e759dbd10b` (build of commit `4172d56`). Commits `cfcdd8a`, `583129a` and `91ce8e2` (final, expected `apexia-life-80f72ea0d2b6`) are not deployed. The preview has been at `4172d56` since the previous run, so it has stopped following the branch, not just lagged. I cannot see the deploy pipeline from the sandbox and I am not permitted to change hosting settings. Next run: read the repository's deployment configuration (read-only) and record the cause; check once; do not poll.
7. **Manual accessibility.** A real screen-reader pass; visual check of the native date focus ring; 200% zoom and 320 px reflow.
8. **Android physical device:** NOT TESTED (inherited). No device is available.

## Standing constraints (unchanged)
Departments withheld (`DEPTS_PUBLISHED=false`). No paid services, webfonts or external libraries. Zero third-party requests. TET eligibility is not recruitment eligibility. Undetermined results are never shown as eligible or ineligible. No force-push or tag retargeting. Credentials are never printed. M4–M8, the watch engine, and the Learning and Syllabus pillars are out of scope.

## Handover after the Asia/Kolkata date run (commit 3acadd0)

Done this run:
- Deployment read-only inspection (step 0): `wrangler.toml` sets `pages_build_output_dir = "out"`, and the stated build command is `npm run build`. The Pages build settings are held in the Cloudflare dashboard, not the repo, so the trigger and build config could not be verified from here. Hosting cause still unverified. Not polled.
- Asia/Kolkata date handling (step 1): fixed impossible-date acceptance, month-end overflow, UTC-based DOB check, and the hard-coded build date. Build now records `built_at` separately from `built_for`. 65/65 engine and date tests pass.

Exact next task (step 2, stage-specific official links):
1. For each exam, find an official admit-card, result, and next-step page. Retrieve only from recorded authority hosts in `public/data/jobs/authorities.json`, within bounded retrieval. Record each URL and fetch result in `docs/m3/SOURCE_LOG.md`.
2. Add a link only if it is verified. Otherwise keep the existing "no official page recorded" state. Do not infer URLs.
3. Add tests asserting that every stage link is https (or an explicitly labelled legacy host) and appears in the source log.

Still open: performance tail (117.79 ms max this run); screen-reader pass (NOT TESTED, no environment); the sandbox clock (2026-11-21) differs from the session date (2026-11-19); the build pins `APEXIA_TODAY=2026-11-19`.

Note: this environment has no git identity. Commits use `Apexia Agent <agent@apexia.invalid>` set per command, matching the repository's existing authorship.

## CANONICAL CHECKPOINT (A–G) — updated after the controlled-completion run

A. Completed tasks
- Asia/Kolkata date handling: VERIFIED, CLOSED. Browser-level check in Chromium with timezone set to Los Angeles, Tokyo and UTC, and a fixed clock: `istDate` returned the India date in all 4 cases, including the 31 Dec → 1 Jan rollover. A date of birth equal to the India date was accepted. Do not reopen without a new defect.
- Step 2, stage-specific official links: INVENTORY COMPLETE, CLOSED. Each link carries `kind` (`stage` or `authority`). Admit, Result and Next step show general authority pages only, labelled as such. Inventory: `docs/m3/stage_links.json`. Do not repeat unless a specific broken link or new official notice is found.
- Retrieval (Step 2): wberc, hrb, wbslsa attempted once each (failed); dlsasouth24pgns fetched (general only). Logged in `docs/m3/SOURCE_LOG.md`.

B. In progress
- None.

C. Awaiting verification
- Deployment: the live preview has not been re-checked in this run. The expected service-worker version is `apexia-life-6dcc27c07de2` (latest build); the last observed live version was `a2e759dbd10b`.

D. Blocked by external limitations
- Official host access: prb, calcuttahighcourt, wbpsc (legacy), wbbpe, hrb, wbslsa, wberc (see SOURCE_LOG). Not retried without new evidence.
- Screen-reader testing: no assistive-technology environment has been set up in the sandbox. NOT TESTED.
- Physical Android device test: inherited, owner-accepted limitation. NOT TESTED.

E. Evidence and commits
- `3acadd0` date handling; `29b1408` handover. This run's changes are not yet committed (see F).
- Gates on build `apexia-life-6dcc27c07de2`: node 74/74; browser 31/31 (port 8790); offline PASS; axe 0 violations on 38 pages; T12-Life pooled n=7108, p95 1.15 ms, max 50.60 ms.

F. Next single unfinished task
- Step 3: 35-exam source audit. Reconcile each exam's authority, advertisement number and date, cycle, and classification (VERIFIED, PARTIALLY VERIFIED, CONFLICTING, NOT PUBLISHED, NOT ACCESSIBLE, CANNOT BE DETERMINED), extending `rules.json`, `SOURCE_LOG.md` and `RULE_GAPS.md`. Do not reopen Step 2.

G. Exact action to finish F
- Start from `docs/m3/stage_links.json` and `docs/m3/rules/coverage.json`. For each exam, write one row with the classification and the reason for uncertainty. Use only sources already recorded in `SOURCE_LOG.md`. Do not retry blocked hosts. Commit the table as `docs/m3/AUDIT_35.md` and update `coverage.json` only where a classification changes with evidence.

Remaining after F, in order: composite break-it tests (locate the Blueprint definitions first); R13 (locate the definition first, record as unresolved if not found); performance attribution (interaction-only, audit-only, combined; p50/p95/max and counts over 16 and 50 ms); screen-reader pass (NOT TESTED unless an environment exists); matrix reconciliation; final regression; one deployment check.

## CANONICAL CHECKPOINT (A–G) — after the remaining-tasks run

A. Completed tasks (do not repeat)
- Date handling (Asia/Kolkata): VERIFIED, CLOSED. Browser check in Chromium with timezone set to Los Angeles, Tokyo and UTC, with a fixed clock (`docs/m3/EXIT_REPORT.md`).
- Step 2, stage-specific official links: INVENTORY CLOSED. `docs/m3/stage_links.json`.
- Step 3, 35-exam source audit: COMPLETE. `docs/m3/AUDIT_35.md`, `docs/m3/audit_35.json`. Distribution: VERIFIED 0; PARTIALLY VERIFIED 4; CONFLICTING 1; NOT PUBLISHED 2; NOT ACCESSIBLE 8; CANNOT BE DETERMINED 20.
- Step 4, composite break-it tests: COMPLETE. `docs/m3/BREAK_IT.md`. 16 of 16 seeded faults killed (`docs/m3/perf/mutation_results.json`). Two survivors fixed (M13, M16). `break_it.test.mjs` (13 tests).
- Step 5 (R13 definition located): `LEAD_ORDERS.md` line 163. Review recorded in `EXIT_REPORT.md`. Live check PENDING (see F).
- Step 6, performance attribution: COMPLETE as an attribution. `docs/m3/perf/PERF_ATTRIBUTION.md`. Tooling confirmed as the source of audit-mode long tasks. Application source NOT confirmed. No code change made.
- Step 7, screen-reader pass: NOT TESTED (no assistive technology in the environment). `docs/m3/a11y/SCREEN_READER.md`. Accessibility-tree check PASS, validation messages PASS.
- Step 8, matrix reconciliation: COMPLETE. `EXIT_REPORT.md` reconciled section. PASS 6, PARTIAL 6, FAIL 0, BLOCKED 0, NOT TESTED 2 (sub-items of row 12).
- Step 9, final regression: COMPLETE on build `apexia-life-d8c72b8b2086`. node 88/88; browser 31/31; offline PASS; keyboard PASS; axe 0 violations on 38 pages; tree check PASS; validation messages PASS; security greps clean; T12-Life pooled p95 1.18 ms, max 106.44 ms.

B. In progress
- None.

C. Awaiting verification
- Deployment (R13 live check). Expected service-worker version: `apexia-life-d8c72b8b2086`. Last observed live version: `apexia-life-a2e759dbd10b` (an older build).

D. Blocked by external limitations
- Screen-reader pass (12a): no assistive technology, speech output or display server in the sandbox.
- Physical Android (12b): inherited, owner-accepted; never PASS.
- Official hosts blocked: PRB, High Court, WBPSC legacy, WBBPE, HRB, WBSLSA, WBERC (not retried without new evidence).
- Stale service-worker upgrade path: not directly tested.

E. Evidence and commits
- See the commit list in `EXIT_REPORT.md` and the final commit message. Evidence files: `docs/m3/a11y/*_run.txt`, `docs/m3/perf/attribution.json`, `docs/m3/perf/mutation_results.json`.

F. Next single unfinished task
- Record the R13 live check for the final commit: fetch `https://jobs-m0-skeleton.apexiawb.pages.dev/jobs/life/sw.js` ONCE, grep for the expected version, and record the deployment ID (or state that it is not obtainable). Do not poll.

G. Exact action to finish F
- Single fetch of the live sw.js. If it shows `apexia-life-d8c72b8b2086`, R13 PASS for that commit. If not, record the exact value, mark R13 as unresolved with that value, and do not change hosting settings or credentials. Then stop.

Open items after F (for the owner, not for another run): 
1. Owner acceptance of the 5 listed limitations (EXIT_REPORT, "Owner acceptance required").
2. A screen-reader environment, if the owner wants 12a closed.
3. Performance: measure GC events per 40-click run over more traces before any application change.
4. Authority mapping for gp-ps (legal-aid bodies) needs review.
5. Stale service-worker upgrade-path test.

## R13 LIVE CHECK RESULT (final step of the remaining-tasks run)
- Single fetch of live `sw.js`: `apexia-life-6dcc27c07de2` = build of `5a5b14c`.
- Expected for `d73566f`: `apexia-life-d8c72b8b2086`. MISMATCH. Deployment verification UNRESOLVED.
- Deployment ID not obtainable from the sandbox. Cause not established. Not polled. No hosting change.
- Next single task: none in M3 engineering. The remaining decision is the owner's: accept the listed limitations, or supply access to the hosting build log so the trigger can be checked. Do not repeat the live check without a new push.

## CANONICAL CHECKPOINT (A–G) — final-completion run (2026-11-19, Asia/Kolkata)
Repo compared before the run: HEAD and origin at `b6a641b`; tree clean; SW `apexia-life-d8c72b8b2086`. Older checkpoints above are history.

A. **Completed this run:** mechanical audit reconciliation (35/35 exams, rule IDs, notice hashes); host closure for `old.westbengalssc.com` (FETCHED, procedural only) and `wbhrb.in` (FAILED once); audit header correction; SOURCE_LOG addendum; machine-record updates in `audit_35.json` and `coverage.json`; EXIT_REPORT superseded labels and final-completion run record.
B. **In progress:** none.
C. **Awaiting verification:** the R13 live-deployment mismatch. The committed build is `d8c72b8b2086`; the live preview was last seen as `6dcc27c07de2`. Verification is not possible from the sandbox.
D. **Blocked:** screen-reader testing (no assistive technology in the environment; NOT TESTED — ASSISTIVE TECHNOLOGY UNAVAILABLE). Physical Android (inherited, owner-accepted, NOT TESTED). `prb.wb.gov.in`, `calcuttahighcourt.gov.in`, `wbpsc.gov.in`, `wbbpe.wb.gov.in`, `wbhrb.in`, `hrb.wb.gov.in`, `wbslsa.bangla.gov.in`, `wberc.gov.in` are unreachable or failing. Not retried.
E. **Evidence and commits:** tests 88/88; browser 31/31; offline PASS; a11y tree PASS (on 8790). Commits: `81c37e9`, `b15cfcb`, `4172d56`, `d96c4d0`, `cfcdd8a`, `583129a`, `91ce8e2`, `0aeae25`, `5a5b14c`, `d73566f` (work), `b6a641b` (R13 record), and the docs commit for this run (see git log).
F. **Next single task:** owner decision on the listed limitations (syllabus content, stage-specific pages, verdict coverage, screen reader, physical Android, performance tail, deployment MISMATCH). No further development loop is recommended unless the owner directs one. M4 is not started.
G. **Exact action:** present the reconciled matrix and the owner-decision list to the owner. Do not change status words without new evidence. Do not begin M4.
