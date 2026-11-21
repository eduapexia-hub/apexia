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
