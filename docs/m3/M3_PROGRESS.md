# M3 — Life Engine: persistent progress record

Single source of progress. Update after each step. Never restart a completed step.
Authority: owner order "MILESTONE 3 AUTHORISED" (2026-11-21). Scope: M3 only. No M4–M8.

Baseline before M3: branch `jobs/m0-skeleton`, commit `963848c` (M2a + M2b accepted, deployed `3d6038df`).
Working repo re-cloned from GitHub after environment restore; restored copy kept at `/home/user/work/apexia_snapshot_restored` (moved, not deleted).

| Step | Name | Status | Evidence |
|---|---|---|---|
| 1 | Architecture and data-source mapping | DONE (draft) | docs/m3/ARCHITECTURE.md; commit 3b4203f |
| 2 | Structured eligibility rules and coverage | PARTIAL (criterion 3 OPEN) | rules.json v2, coverage.json; commit 6b79c99 + 81c37e9 |
| 3 | Local candidate profile and privacy | DONE | commit 81c37e9; browser_test.py 27/27 |
| 4 | Eligibility evaluation engine | DONE | commit 81c37e9; engine.test.mjs 38/38 |
| 5 | Ranked opportunities dashboard | DONE | commit 81c37e9; browser tests |
| 6 | Candidate journey | DONE | commit 81c37e9; 35/35 exam pages |
| 7 | Calendar and timeline | DONE (5 published windows) | commit 81c37e9 |
| 8 | Syllabus / preparation hooks | DONE (placeholder; 0 topics published) | commit 81c37e9 |
| 9 | Integration and responsive polish | PARTIAL | offline_test.py OK; a11y_perf_test.py OK; manual a11y OPEN |
| 10 | Full M3 testing and release | OPEN | docs/m3/EXIT_REPORT.md: acceptance OPEN |

## Step 1 status (updated)

- `docs/m3/ARCHITECTURE.md`: written (draft).
- `docs/m3/RULE_GAPS.md`: written; 6 directory-pattern exams, 1 conflict, 29 gaps, 0 notification-level rules.
- `docs/m3/source/`: verbatim excerpt of the directory pages with SHA-256 record.
- Not committed. Not pushed. No application code yet.

## Latest status (this run)
- M3 NOT ACCEPTED. Matrix (provisional, 12 rows): PASS 6 · PARTIAL 6 · FAIL 0. See docs/m3/EXIT_REPORT.md.
- Done: personal timeline (row 8, PASS with stated limits); per-stage official links (row 6, PARTIAL); el() flatten fix.
- Tests on final build: node 57/57; browser 31/31; offline PASS; keyboard PASS; axe 0; T12-Life p95 1.00 ms; pooled max 84.79 ms (recurring tail, unresolved).
- Next: docs/m3/NEXT_RUN.md.

## Latest status (commit 3acadd0)
- Finalisation steps 0 (deployment inspection, read-only) and 1 (Asia/Kolkata dates) complete. Matrix unchanged: PASS 6, PARTIAL 6, FAIL 0. M3 NOT ACCEPTED.
- Gates: node 65/65; browser 31/31; offline PASS; keyboard PASS; axe 0 on 38 pages; T12-Life pooled max 117.79 ms (p95 1.29 ms, within the gate).
- Next: step 2, stage-specific official links (`docs/m3/NEXT_RUN.md`).

## Latest status (remaining-tasks run)
- Completed: date verification (closed); stage-link inventory (closed); 35-exam audit (complete); composite break-it (16/16 killed); performance attribution (tooling confirmed, application source not confirmed); screen-reader status (NOT TESTED, reason recorded); matrix reconciled; final regression.
- Matrix: PASS 6, PARTIAL 6, FAIL 0, BLOCKED 0, NOT TESTED 2 (sub-items of row 12). M3 NOT ACCEPTED.
- Next: R13 live check, one fetch (`docs/m3/NEXT_RUN.md` section F).
