# Senior Session 37 — B2F candidate CI enablement and regression verification

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior developer / project controller
- **Task/milestone:** Continue B2F in the isolated validation/candidate environment; improve reproducible candidate testing without Codespaces or paid resources.
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2f-acceptance-2026-11-29`
- **Starting verified branch SHA:** `46bbaf84084e87089b1efc86a88921f2c86a82c6`
- **PR:** [#12](https://github.com/eduapexia-hub/apexia/pull/12), OPEN / DRAFT / UNMERGED; base `senior/m5-b2f-supabase-audit-2026-11-29`.
- **Validation Supabase:** `apexia-b2f-validation` (`pvrkpqtajiitmogvorwz`).
- **Production Supabase:** `grpljrehqhauydoxvgwx`; untouched.

## 1. Owner direction and scope

Owner instructed the incoming senior to continue B2F development using `apexia-b2f-validation`, complete the remaining B2F gates, keep owner intervention nominal, and not move to B2G until B2F is sealed. Existing owner approval covers the narrow `resources_public_read` policy correction in validation only. No new database/security/production approval was requested or used in this session.

## 2. Recovery and source-of-truth review

Read `ApexJobMasterGPT.md` and followed its bootstrap, evidence, exact-SHA testing and append-only session archive requirements. Reviewed the archive README, Session 36 report, current state, acceptance gates, blockers, migration recovery archive, production security compatibility plan, B2F backup/restore runbook, persistence adapter, persistence tests and migration SQL.

Reconfirmed:
- PR #12 is OPEN / DRAFT / UNMERGED; it remains a candidate stack, not an integration or production approval.
- PR #12 head at session start was `46bbaf84084e87089b1efc86a88921f2c86a82c6`.
- Validation migration ledger contains ten entries, including persistence migration `20261129125309` and resources policy split `20261129132705`.
- Both persistence tables have RLS enabled; anon/authenticated SELECT are denied; service_role SELECT/INSERT are allowed, UPDATE/DELETE denied.
- Production remains separate and was not queried for writes or modified.

## 3. Candidate CI gap and change

The existing `.github/workflows/m5-reader-tests.yml` ran on the canonical `jobs/m5-primary-recovery` branch and PRs targeting `main`, but did not include the active B2F candidate branch. This explained why a candidate-specific GitHub Actions run was absent.

Updated the workflow to:
- run on pushes to `senior/m5-b2f-acceptance-2026-11-29` as well as the canonical development branch;
- include `supabase/migrations/**` among relevant path filters so migration/evidence changes can trigger the regression suite.

Commits:
- Workflow candidate-branch trigger: `86a387a0a4159d9f78b510200e022f1da847b269`.
- Migration README newline repair: `db9bee764b55ac04a83906ac9b8cf2606b29356f`.
- Workflow migration-path trigger refinement: `9b923df127406cd7ddc31a7ef08c36164301354a`.

Also repaired one literal escaped newline (`\\n`) in `supabase/migrations/README-B2F-RECOVERY.md` so the owner-write test evidence is displayed as a separate bullet rather than inline text.

## 4. Automated test evidence

GitHub Actions run [#46 / 46268700643](https://github.com/eduapexia-hub/apexia/actions/runs/46268700643):
- Workflow: M5 reader tests.
- Event: push.
- Tested commit: `86a387a0a4159d9f78b510200e022f1da847b269`.
- Conclusion: **SUCCESS**.
- Compile step: `python -m compileall -q app/jobs/_watch app/jobs/_tests/m5` — PASS.
- Full offline suite: `python -m unittest discover -s app/jobs/_tests/m5 -p 'test_*.py' -v` — **220 tests passed, 0 failures, 0 errors**.
- Persistence-specific tests are included in the suite; the nine persistence adapter tests passed.
- Raw output artifact: `m5-reader-tests-86a387a0a4159d9f78b510200e022f1da847b269`, artifact ID `15313391373`, SHA-256 `9aad4d7eac53e219122a5e298173d45534076cc70dac90d14c99a93787ee1b37`.

The run is real GitHub-hosted Actions evidence, not a local simulation. It tested commit `86a387a`; later commits `db9bee7` and `9b923df` were documentation/workflow-only. The workflow path filter was refined afterward, but no successful run on the latest branch SHA has yet been observed. Therefore this result is **not represented as exact-final-HEAD regression acceptance**.

## 5. Remaining technical limitations and blockers

1. Real Auth-issued JWT + HTTP PostgREST integration for anon/student/owner remains OPEN. SQL role-impersonation tests are not a substitute.
2. Stage 1 / Stage 2 real PostgREST write/read-back and application runtime wiring remain OPEN. Offline fake-adapter tests do not prove deployed REST integration.
3. Backup/off-site retention and isolated PostgreSQL 17 restore/rollback drill remain NOT VERIFIED. Free-plan backups are not automatic; the runbook excludes managed Auth/Storage and platform assets unless separately handled.
4. Production security findings and external/legacy API consumer inventory remain OPEN. No production SQL, grants, RLS, Auth, settings or deployment changes were made.
5. Exact final candidate SHA regression must be rerun after the final candidate checkpoint; this session's 220-test result is pinned to `86a387a`.
6. Full B2F independent acceptance remains outstanding.

## 6. Actual changes

- Updated `.github/workflows/m5-reader-tests.yml` to enable candidate-branch regression.
- Repaired formatting in `supabase/migrations/README-B2F-RECOVERY.md`.
- No application runtime code or database migration was changed.
- No Supabase SQL was executed in this session.
- No Auth users, resource fixtures or persistence records were created.
- No production change, merge, deployment, paid service or Codespace was used.
- No junior task was assigned; the owner-directed workflow keeps senior execution accountable.

## 7. Disposition

- B2F: **IN PROGRESS — NOT SEALED**.
- B2G: **BLOCKED**.
- M5: **NOT ACCEPTED**.
- M6: **CLOSED**.
- Production: **UNCHANGED**.
- Validation: prior approved state retained; no DB changes this session.
- PR #12: OPEN / DRAFT / UNMERGED.

## 8. Next actions

1. Verify the latest candidate branch HEAD and whether the refined workflow triggers a run on the latest commit; capture the exact result/artifact.
2. Establish a trusted, no-secret-leak route for Auth-issued JWT/PostgREST tests against validation. Do not request or commit keys; do not claim SQL role tests are HTTP tests.
3. Complete REST persistence write/read-back and runtime wiring proof, with synthetic data cleanup.
4. Continue backup/restore evidence and production compatibility/consumer inventory.
5. Reconcile all B2F gates and request only genuinely owner-only approvals.
6. Keep B2G blocked until independent B2F acceptance is complete.

## 9. Fresh-agent handover

Start from the live PR #12 head, not a remembered SHA. Read this report, archive README, current state, blockers, acceptance gates and latest validation evidence. Production must remain untouched. The 220-test result is verified on `86a387a`, not yet on the latest candidate head. Continue from the candidate branch and preserve the owner-approved validation-only boundary.


## 10. Follow-up exact candidate regression — run #47

After the workflow path-filter refinement, GitHub Actions run [#47 / 46268752787](https://github.com/eduapexia-hub/apexia/actions/runs/46268752787) completed successfully:
- Tested candidate implementation SHA: `9b923df127406cd7ddc31a7ef08c36164301354a`.
- Compile all reader/test modules: PASS.
- Full offline M5 suite: **220 passed, 0 failures, 0 errors**.
- Runtime: 0.260 seconds (from preserved raw output).
- Persistence adapter tests are included; all nine passed.
- Artifact ID: `15313162137`; SHA-256: `fa4333709375d134f5daf67eb653c6e7c78bde2b4008ca2b09a559e8a76b6e68`.
- The subsequent commit `17606f05efe4d1a447f55f2de4322dace0155a24` changes only workflow path-filter configuration. No application code or tests changed after the tested SHA.

This gives an exact-SHA full offline suite result for the candidate application/test tree at `9b923df`. It does not pass the broader G-10 gate by itself: required M4 regressions/build checks and the remaining integration/operational acceptance evidence still need reconciliation.


## 11. Final candidate-head CI confirmation — run #48

GitHub Actions run [#48 / 46268947176](https://github.com/eduapexia-hub/apexia/actions/runs/46268947176) completed SUCCESS on branch HEAD `e8b6cfcce3aa0907f79597f4883eaccfb32befc0`:
- Compile step: PASS.
- Full offline M5 suite: **220 passed, 0 failed, 0 errors**.
- Persistence adapter tests: included in the full suite; 9/9 pass.
- Raw artifact ID: `15313780241`; SHA-256: `d4ccc6d3e63deaff2afd0b5b47acc309ad0accc6cddad16ea045ddeb05da3d09`.

This confirms the offline reader/persistence suite on the then-current candidate branch HEAD. It does not close the complete G-10 gate: relevant M4 regression/build checks and the broader M5 acceptance matrix remain outstanding.
