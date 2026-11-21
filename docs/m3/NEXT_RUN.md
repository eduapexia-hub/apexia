# M3 — handover for the next run (state as of this run)

## Actual state
- Branch `jobs/m0-skeleton`. This run's commit is recorded in the run report (the commit hash cannot appear inside the commit it describes).
- M3 acceptance: **NOT ACCEPTED**. Matrix: PASS 5 · PARTIAL 5 · FAIL 2 (`docs/m3/EXIT_REPORT.md`).
- Authoritative scope: `apexia_synthesis/MASTER_BLUEPRINT_JOBS_v2.md` §M3. No formal 12-criterion list was found; the matrix is provisional.
- Service worker on the final build: `apexia-life-c28b2468c195`.

## Done in this run
- Exit report rebuilt as a 12-row provisional matrix with reconciled totals.
- Apply-today: each item shows the official link and the justifying sentence (was missing: a real FAIL). Positive path unit-tested with a labelled fixture.
- Syllabus parser fixed: it read `variants_n` as topic count, so the app showed "2 topics" for misc-services. Now reads by header name; 0 of 35 exams have topics.
- Journey: user-entered Admit/Result dates now show "Recorded by you", not "Verified".
- Focus indicator added to inputs outside the `.life` wrapper.
- Manual keyboard check written and run (`manual_keyboard_test.py`).
- 96 ms task investigated (`docs/m3/perf/PERF_INVESTIGATION.md`): not reproduced at 96 ms; a 36 ms V8 major-GC task reproduced under a 38-page prelude; no Apexia code inside it. No app fix; harness unchanged.

## Not done (in priority order for the next run)
1. **Row 8: personal timeline** (closes in 7 days, opened, result awaited). FAIL. Build the view from `windows` + user milestones. Add tests for the 7-day boundary and date boundaries.
2. **Row 6: stage links to official pages.** FAIL. Needs official page URLs per exam (sourced, not invented). Where no official page is retained, show "no official page recorded" rather than a link.
3. **Part 7 source retrieval** (bounded): read `docs/m3/SOURCE_LOG.md` first; attempt only new hypotheses (e.g. alternate official domains). Do not repeat logged attempts.
4. **Part 6 date handling.** Sandbox clock 2026-11-21 vs build 2026-11-19. The build should derive "today" from Asia/Kolkata at build time, with an explicit override for tests. Not changed in this run.
5. **Composite break-it tests and R13 batch review.** Not started.
6. **Deployment.** Preview `jobs-m0-skeleton.apexiawb.pages.dev` serves `apexia-life-a2e759dbd10b`, which is the build of commit `4172d56`. Final code commit `cfcdd8a` builds `apexia-life-c28b2468c195`. History: at `d96c4d0` the preview served `6a8000dea713` (commit `81c37e9`); it has since advanced one build to `4172d56`'s, so it is lagging, not stuck. Re-check once in the next run; if still stale, record it as the mismatch and do not poll.
7. **Manual a11y**: real screen-reader pass; native date focus visual check; 200% zoom and reflow.
8. **Performance**: record children per long task in the a11y harness; examine cold-load script evaluation (up to 34 ms).
9. **Android physical device:** NOT TESTED (inherited). No device available.

## Standing constraints (unchanged)
Departments withheld (`DEPTS_PUBLISHED=false`). No paid services; no webfonts or external libraries; zero third-party requests. TET eligibility is not recruitment eligibility. Undetermined results are never shown as eligible or ineligible. No force-push or tag retargeting. Credentials are never printed. M4–M8, the watch engine, the Learning and Syllabus pillars are out of scope.
