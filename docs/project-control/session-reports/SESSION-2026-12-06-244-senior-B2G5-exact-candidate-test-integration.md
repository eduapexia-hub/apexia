# Senior Session 244 — B2G-5 exact-candidate test integration

**Date:** 2026-12-06  
**Disposition:** B2G-5 OFFLINE TESTS PASS IN ACTIONS; EXISTING FULL ACCEPTANCE CHECKS PASS; GENERATED-OUTPUT PUSH FAILED NON-FAST-FORWARD.

## Continuity
Repository control records confirm B2G-4.6 technical PASS and overall B2G-4 owner-accepted / sealed with qualifications (Sessions 238–239). No 4.6 reopen or duplicate acceptance work. B2F G-11 remains deferred/open/not sealed. B2G-5 is active in offline transport/diff prototypes; live runtime still blocked by unresolved Worker/Cron vs M5 v2/M6 scope and unestablished zero-cost headroom.

## Work
Updated `.github/workflows/b2g42-acceptance.yml` to run:
`python -m unittest app.jobs._tests.m5.test_transport_policy app.jobs._tests.m5.test_snapshot_diff -v`
as a first exact-candidate check before existing locked Node/generator acceptance stages. Workflow uses existing Python 3 setup and does not add dependencies or live resource actions.

## Exact Actions evidence
- Workflow integration commit: `18ef99a4ecf3e3d895815214880e0ac9aaa04358`
- Actions run: **47567825180**, run #42, exact candidate push.
- Python 3.12 setup and new B2G-5 offline unittest step: **COMPLETED / SUCCESS**.
- Full existing acceptance checks through syntax, B2G-4.2–4.6, component/layout/Life, frozen snapshot, Jobs then Life generation, domain/accessibility, vacancy/feed, 13,843 link checks, 688 route reconciliation, protected-input and diff-check: **COMPLETED / SUCCESS**.
- Artifact `b2g46-cross-route-integration-acceptance`, ID **15953091620**, uploaded.
- Final generated-output commit/push step failed because remote branch advanced concurrently (`fetch first` / non-fast-forward). The runner generated three Life Engine output diffs (`build-report.json`, `catalogue.json`, `sw.js`) and Python `__pycache__` plus route audit temp output. The action did not update remote generated artifacts; no force push or merge performed.
- Overall workflow conclusion: **FAIL at generated-output push only**; test and validation steps preceding it completed successfully. Reconcile exact generated-output diff and branch HEAD before any follow-up commit.

## Next
1. Recheck Actions for workflow commit; inspect first Python test step logs.
2. If run does not trigger, owner-run the exact command in disposable Termux checkout or dispatch the existing workflow explicitly.
3. Fix failures, rerun full acceptance, then proceed with source identity model and batch persistence/recovery design.
4. Resolve Worker/Cron scope and free-tier feasibility before any live runtime.
