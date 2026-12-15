# Session 480 — B2G-9.4 exact-SHA integrated regression completed

**Date:** 12 December 2026  
**Work ID:** `B2G9-4-INTEGRATED-REGRESSION-479` (completion evidence, Session 480)  
**PR:** #32 · branch `senior/b2g93-alert-runtime-truthfulness-2026-12-10`  
**Exact tested source/workflow SHA:** `0e2e94ed49c92b41ae6fcd3894a05116edacc236`  
**Result:** B2G-9.4 **COMPLETED — EXACT-CANDIDATE INTEGRATED CI PASS**. B2G-9.3 remains owner-accepted/sealed with qualifications for development progression only under D-B2G-036.

## 1. Continuity and process correction

Continued from Session 479 and did not reopen the frozen F9.3 findings or repeat the production schema/API/ACL investigations.

The first integrated run exposed two stale test assumptions left behind by the approved additive B2G-9.1 cycle-authority migration:
- B2G-7.3 compatibility tests pinned the entire pre-9.1 `relations.json` file and expected zero cycles.
- B2G-2 domain tests also expected zero cycle records.

Both assertions were corrected without changing application runtime or canonical data:
1. B2G-7.3 now compares every original legacy v1 relation array byte-for-byte against a fixture from the pre-9.1 baseline, while separately asserting the approved 27 cycles, 27 cycle-authority edges and 2 aliases.
2. B2G-2 verifies that the 59 legacy exam-family associations remain distinct from the 27 cycle records and 27 cycle-role edges. Exam-family cards still do not overstate a verified conducting body.

The accepted B2G-9.1 reconciliation validators were added to the active integrated workflow. No underlying production data or generated canonical data was edited.

## 2. Exact-candidate CI result

GitHub Actions [run 48974218163](https://github.com/eduapexia-hub/apexia/actions/runs/48974218163) completed **SUCCESS** on exact SHA `0e2e94ed49c92b41ae6fcd3894a05116edacc236`. All six jobs passed:

| Job | Result | Evidence |
|---|---|---|
| `web-regression` | PASS | TypeScript, production export build, bundle/routes, B2G-1, B2G-9.1, B2G-2, M2B, M3, M4, route/sitemap, protected inputs and B2G-8.3–8.6 |
| `mail-lifecycle` | PASS | Mail/content Deno suite **32/32**; push validation **4/4**; mail/push Edge Function type checks and truthfulness guard |
| `clean-PostgreSQL-17-migration-contract` | PASS | Existing mail/push candidate SQL, selected ACL/RPC, UTC quota, throttle rollover and concurrent-cap checks on clean synthetic PostgreSQL 17 |
| `B2G-7.3 network-disabled synthetic adapter tests` | PASS | **74/74** tests, no network routes, all five static CSV projections byte-identical |
| `M5 Python readers and offline contracts` | PASS | **287** Python unit tests |
| `read-only-anonymous-Data-API` | PASS | Nine HTTP 200 anonymous routes/projections; one restricted negative control HTTP 401; no relation row values returned |

Additional web regression detail:
- B2G-1 snapshot integrity: all 10 committed artifact hashes matched; source/data-foundation validator **24 checks, 6 warnings, 0 failures**. Warnings remain recorded qualifications.
- B2G-2 suites: core components **12/12**, shared layout **6/6**, domain components **8/8**, accessibility/responsive contracts **9/9**.
- M2B role compatibility: PASS.
- M3 Life Engine: **189/189**.
- M4 feeds/vacancy: **31/31**.
- B2G-8.3 service worker **6/6**; B2G-8.4 network UX **28/28** and admin editors **16/16**; B2G-8.5 installability **10/10**; B2G-8.6 audit **2/2**.
- M4 route reconciliation: **688 expected / 688 generated / 688 in the Jobs sitemap**.
- Protected canonical input diff and B2G-1 snapshot hash recheck passed.

The standalone B2G-7.3 test-only workflow [run 48974218146](https://github.com/eduapexia-hub/apexia/actions/runs/48974218146) also passed 74/74 on the same SHA.

## 3. Interpretation and limits

This completes the B2G-9.4 exact-source integrated build/regression gate. It demonstrates the configured repository suites pass together on one exact candidate.

It does **not** mean:
- physical Android/iOS/browser tests or assistive-technology/user testing have been run;
- production mail-lifeline v4 or push-lifeline v3 have been updated;
- the production schema-only migration baseline or historical migration provenance exists;
- production Jobs API/least-privilege exposure is accepted;
- operational data-rights fulfilment, retention or provider delivery has been proven;
- B2G-8.3 offline-cache work is sealed;
- an independent reviewer has completed 9.5;
- M5 or M6 has been accepted/started.

The disposable PostgreSQL 17 fixture is a real database execution but a synthetic schema, not a complete production-schema compatibility test. F9.3-010 remains a hard blocker for production DDL/SQL/migration/ACL/RPC only; it does not block completed source-level 9.4 regression.

## 4. Milestone progression

- B2G-9.3: **OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY** (D-B2G-036).
- B2G-9.4: **COMPLETED — exact-candidate integrated CI pass** at `0e2e94ed49c92b41ae6fcd3894a05116edacc236`.
- B2G-9.5: **NEXT — independent review and defect disposition**. The project owner is the sole reviewer under D-B2G-037; no second reviewer is required. Owner review is not an independent peer review and remains pending until the owner records an explicit outcome.
- B2G-9.6: product-track disposition after 9.5.
- M5: **NOT ACCEPTED**. R10 must reconcile all R0–R9/B2G/legacy packages, residuals and deferrals, then the owner must explicitly accept the exact final candidate.
- B2G-8.3 remains separately OPEN. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.
- M6 remains CLOSED / NOT ELIGIBLE until M5 is owner-accepted and M6 scope/kickoff is separately approved.

## 5. Safety and branch boundary

PR #32 remains OPEN / DRAFT / UNMERGED. PR #33 remains untouched.

No production database/schema/migration/ACL/RLS/API/Auth write, deployment, Edge Function or Cron change, provider call, email/push send, data deletion, secret modification, paid service, merge, PR close, rebase, retarget or force-push occurred. The exact-CI workflows have read-only repository permissions and use ephemeral/synthetic test resources.

## 6. Next action

Proceed to **B2G-9.5 owner-only technical review** under the subsequently-recorded D-B2G-037 using exact candidate `0e2e94ed49c92b41ae6fcd3894a05116edacc236` and this report. Reuse Sessions 477–480. Review only the frozen 9.3 qualifications, exact 9.4 code/test delta and concrete risks. Do not repeat completed regressions without a source change or a specific reviewer finding. Then proceed to 9.6 and the M5 R10 cross-package acceptance matrix.


## Session 481 governance addendum — D-B2G-037

After this report, the project owner explicitly decided that they alone will serve as final reviewer and acceptance authority; no second reviewer is to be added or required. B2G-9.5 is therefore re-scoped from independent review to OWNER-ONLY TECHNICAL REVIEW AND FINDING DISPOSITION. The owner review packet is `docs/project-control/reviews/B2G-9.5_OWNER_REVIEW_PACKET_2026-12-12.md`. Status remains READY FOR OWNER REVIEW / NOT STARTED / NOT PASSED until the owner supplies an explicit outcome. This does not alter any test result or waive manual, deployed, security/privacy or production safeguards. Owner review must not be called independent peer review.
