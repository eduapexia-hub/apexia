# Senior Session 489 — M5 R7 captured-title classifier calibration

**Date:** 12 December 2026  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10`  
**Starting PR #32 HEAD:** `d57d46868d117a623a7ff9a2701df0a79545579f`  
**PR #32 status:** OPEN / DRAFT / UNMERGED; base `b4f50c6ab5716a1365645298347e6cc46e63145b`.  
**PR #33:** OPEN / DRAFT / UNMERGED; untouched.  
**Work ID:** `M5-R7-CLASSIFIER-CALIBRATION-489`  
**Implementation code SHA:** `d10399b925d945111ac7536a4794c29f3b57ba99`  
**Disposition:** BOUNDED CAPTURED-TITLE REGRESSION ADDED; CLASSIFIER REFINED; CF-M5-12/R7 REMAINS PARTIAL / OPEN.

## 1. Source-bound scope

Only already-committed issuer HTML captures and offline fixtures were used. No external network fetch, new crawl, API poll, form submission, fresh source acquisition, or scope expansion occurred. The earlier Session276 source approval applies only to its 29 B4C candidates and was not reused for this M5 work.

## 2. Frozen sample

`app/jobs/_tests/m5/fixtures/m5_classifier_ground_truth_2026-12-12.csv` contains 71 exact captured title/subject-cell records from six hosts:

| Host | Provisional P4 label | Rows | Limitation |
|---|---|---:|---|
| bankura.gov.in | s3waas | 4 | Fixture README exposes only a 16-character source SHA-256 prefix; checked-in Git blob SHA-1 is recorded. |
| warehousingwb.com | wordpress | 26 | Existing verified HTML job-opportunities profile. |
| wbtidcl.com | wordpress | 4 | Subject-cell titles; three document-verification entries remain Unclassified. |
| scertwb.org | wordpress | 8 | Procurement/administrative negative examples. |
| wbcsc.org.in | custom-asp-jsp | 15 | One-page-only capture, Next/Last pagination incomplete; zero Stage 1 cards. |
| shg.wbscl.in | custom-html | 14 | Historical employment archive (2015–2020), not a current feed. |

All four family labels remain `RECONSTRUCTED_CF_M5_07_OPEN`. The sample does not settle CF-M5-07, family denominators, or assignment identity. It also does not cover NIC.

## 3. Provisional manual labels

| Label | Rows |
|---|---:|
| Application | 24 |
| Cancellation | 2 |
| Corrigendum | 2 |
| Panel | 2 |
| Result | 15 |
| Unclassified | 26 |
| **Total** | **71** |

The new offline test matched 71/71 fixed sample labels after the correction commit. These are provisional single-pass technical labels derived from the title and captured listing context—not owner-approved truth, representative population accuracy, per-family performance or an inter-rater study. There are no real Admit card examples in this sample; synthetic contract tests do not fill that evidence gap. Small classes have only two examples each.

## 4. Rule work

- Result patterns now include waiting lists, selected/finally selected candidates, passed candidates, eligible/shortlisted/called candidates for named selection tests and appointment-in-post outcomes. Result rules precede generic recruitment wording.
- Application signals include clear recruitment invitations, walk-in interviews, contractual-post notices and engagement notices.
- Requisition, vacancy-status feedback/list and interview-schedule titles fail closed as Unclassified.
- `revised` alone no longer yields Corrigendum; explicit corrigendum/addendum/amendment/modification language remains.
- Existing generic Cancellation behavior is preserved after regression testing exposed an over-broad new guard. Existing tender exclusions, category-only exclusions, Panel/Pannel handling and six-kind taxonomy remain.

The test checks corpus dimensions, unique IDs, repository evidence paths, SHA provenance fields, frozen label match, no real Admit card coverage, and explicit partial/historical-source disclosures.

## 5. Exact-candidate CI

Initial run `48996409602` at code commit `43298d70a9f6bcde6d53e4664729fb9c92eead0d` exposed three test failures (two old generic-cancellation contract cases and one WBCSC scope-word assertion). Those were inspected from the job log and corrected in `d10399b925d945111ac7536a4794c29f3b57ba99`. The replacement exact-push run is `48996545912`; it was pending at this report’s publication and must be checked before making any CI-pass claim.

The API job in run `48996409602` failed closed before HTTP: it reported missing `NEXT_PUBLIC_SUPABASE_URL` and a current `sb_publishable_` repository Variable, and explicitly sent no request. Do not re-use revoked keys. The clean PostgreSQL contract and integrated tests remain distinct from a production database check.

## 6. Remaining acceptance position

- R7/B7/G-06/CF-M5-12: PARTIAL / OPEN. Wider non-cherry-picked holdout, broader positive classes and real Admit card title are outstanding.
- CF-M5-07: family/identity crosswalk remains reconstructed.
- CF-M5-13: O1–O7 are unadopted [ENG] proposals awaiting explicit owner decision.
- R8/WP-M5.6: production Stage 1/Stage 2 tables absent; production writes remain blocked.
- R9: API probe still requires owner-provisioned modern public configuration; no secret reuse.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.

## 7. Non-actions

No canonical application data, authority/family assignment, Stage 1/Stage 2 schema, Supabase relation, migration, production/validation DB, grants, RLS, policies, Auth, secrets, deployment, provider configuration, paid resource, scheduled job, PR lifecycle or branch stack changed. No new source acquisition or second reviewer was used; the owner remains the sole reviewer.

**Publication verification and final exact-candidate CI result:** recorded in the follow-up Session489 verification addendum.


---

## Session 489 verification addendum — exact-candidate fetch-back and Actions

**Implementation commit:** `d10399b925d945111ac7536a4794c29f3b57ba99`.  
**Exact Actions push run:** [48996545912](https://github.com/eduapexia-hub/apexia/actions/runs/48996545912), head SHA `d10399b925d945111ac7536a4794c29f3b57ba99`, completed with overall conclusion **FAILURE (5/6 jobs)**.

Five jobs passed:
- M5 Python readers/offline contracts: **292 tests, 292 passed**, raw log ended `OK`.
- Web regression: PASS.
- Mail lifecycle: PASS.
- Clean PostgreSQL 17 migration/concurrency contract: PASS (disposable service, not production DB).
- B2G-7.3 network-disabled synthetic adapter tests: PASS.

The one failed job was `read-only-anonymous-Data-API`. Its log explicitly states: `BLOCKED: Configure NEXT_PUBLIC_SUPABASE_URL and a current sb_publishable_ key as GitHub Actions repository Variables; no request sent.` This is a configuration precondition, not a failed HTTP security assertion. No request was sent. No old/revoked key was reused and no secret or repository variable was modified.

Initial code run `48996409602` at `43298d70a9f6bcde6d53e4664729fb9c92eead0d` failed three M5 assertions (two existing generic-cancellation compatibility tests and one WBCSC scope-word assertion). The raw job log was inspected. Commit `d10399b…` restored generic Cancellation behavior and corrected the WBCSC source limitation. The replacement M5 suite passed 292/292.

Fetch-back verified the Session489 CSV (71 rows), test, classifier source, report, carry-forward, decision record, row-ledger addendum, work-register entry and control-centre references. The 71/71 figure is fixed-sample regression agreement only—not representative population accuracy or an inter-rater result.

**Final Session489 disposition:** implementation/regression work published; M5 Python gate PASS; integrated CI 5/6, not all-green; anonymous API probe remains BLOCKED before HTTP pending owner-configured modern public Variables; R7/CF-M5-12 PARTIAL / OPEN; M5 NOT ACCEPTED.


**Final relay refetch:** report, work register, row-level ledger, carry-forward, decision record, evidence index, acceptance gates, blockers and session log were fetched back. Final PR #32 branch HEAD is `af0c6f9a8cf1ddaa6ea192ce6d716a5568fc3f48`. The Session489 Work Register entry is unique; the 245 populated rows parse to exactly 11 columns each. Session489 evidence files and 71 CSV rows were fetched back at their recorded blob SHAs.
