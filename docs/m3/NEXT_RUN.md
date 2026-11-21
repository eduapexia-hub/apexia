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
