# Session 483 — M5 R10 crosswalk v0.1 and Supabase configuration gate

**Date:** 12 December 2026  
**Role:** Senior developer / project-control relay  
**Work items:** `M5-R10-CROSSWALK-482`, `M5-SUPABASE-RECONFIG-483`  
**Repository:** `eduapexia-hub/apexia`  
**PR #32 branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10`  
**Starting/current source and control head:** `8722e9f050851005c2b1db7ea7c75d58338e0393`  
**PR #32:** OPEN / DRAFT / UNMERGED.  
**PR #34:** OPEN / DRAFT / UNMERGED; public `.env.example` placeholder correction remains awaiting review.

## 1. R10 progress

Created/expanded `docs/project-control/M5_R10_CROSS_PACKAGE_ACCEPTANCE_MATRIX_SESSION482.md` into a working revision 0.1 with:
- R0–R11 status crosswalk;
- B0–B8 recorded dispositions;
- B2G-5 through B2G-9 sub-milestone dispositions;
- supported G-01, G-02 and G-11 statuses, with G-03…10 and G-12…13 explicitly left unreconciled pending their authoritative definitions;
- legacy A–P obligations explicitly retained but not individually mapped because the authoritative 23-Nov definitions have not yet been recovered in this bounded pass;
- specific carry-forward and release blockers;
- exact-candidate validation ledger;
- R10 completion and non-authorization rules.

This is a meaningful R10 start, **not a complete matrix or M5 acceptance**. The evidence source for each row and the historical A–P / G definitions still need to be joined into final rows. No old status was silently converted to PASS.

## 2. Supabase key removal and fail-closed application behaviour

The owner reports the exposed Supabase keys were deleted/revoked. The changed candidate no longer uses a committed publishable-key fallback:
- `lib/supabase.ts` now requires explicit `NEXT_PUBLIC_SUPABASE_URL` and a modern `sb_publishable_` browser key, validates the HTTPS Supabase URL and returns no client when configuration is absent.
- `app/login/page.tsx` now reads `supabaseConfigured()` instead of always claiming Supabase is ready.
- Local study profiles remain local; database-backed login/admin/data flows remain unavailable without valid configuration.
- The anonymous Jobs API workflow now reads only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from GitHub repository Variables. The probe script no longer falls back to a key embedded in `lib/supabase.ts`; it validates a modern key prefix and stops before HTTP when configuration is absent.

The latest API job log explicitly states: `BLOCKED: Configure NEXT_PUBLIC_SUPABASE_URL and a current sb_publishable_ key as GitHub Actions repository Variables; no request sent.` It exited with code 2. This is a configuration blocker, not a fresh security result, and not a 401 route response. Earlier invalid-key 401 results are not to be reinterpreted as proof of a secure API boundary.

The repository Variables were not set by the available GitHub connector. Supabase modern publishable key provisioning and setting deployment variables must be done by the owner through the provider interfaces. No key value was read into a report, committed, or sent through chat.

## 3. Exact candidate validation

At current source/control head `8722e9f050851005c2b1db7ea7c75d58338e0393`:
- Actions [48984222318](https://github.com/eduapexia-hub/apexia/actions/runs/48984222318): **5/6 jobs passed**. Mail lifecycle SUCCESS; web regression SUCCESS; M5 Python readers SUCCESS; B2G-7.3 network-disabled synthetic adapters SUCCESS; clean synthetic PostgreSQL 17 migration contract SUCCESS. The read-only anonymous Data API job failed closed before any request because variables were absent.
- Actions [48984222267](https://github.com/eduapexia-hub/apexia/actions/runs/48984222267): B2G-7.3 isolated suite SUCCESS.
- Actions [48984222236](https://github.com/eduapexia-hub/apexia/actions/runs/48984222236): API probe BLOCKED before HTTP; log confirms no request sent.

Do not claim current head has 6/6 integration pass. The historical B2G-9.4 exact source `0e2e94e…` remains a genuine 6/6 pass under Actions 48974218163.

## 4. Public credential cleanup and remaining owner configuration

PR #34 proposes placeholders in tracked `.env.example`. The owner reports the old exposed key was deleted/revoked. Git history is not rewritten and the old key must remain revoked. PR #34 is not merged. No new credentials were generated or read by this session.

To restore database-backed runtime safely:
- create a new modern publishable key in Supabase;
- place the URL and publishable key in GitHub Actions repository Variables and the Cloudflare Pages environment (public/browser configuration only);
- enter `SUPABASE_SERVICE_ROLE_KEY`, `APEXIA_FEED_KEY` and `BREVO_API_KEY` into the Supabase Edge Function secret store, not source, chat, public variables or logs.
No secret values should be sent to the assistant.

## 5. Email continuity

Read-only source and deployed-function inspections continue to confirm Brevo, `BREVO_API_KEY`, `APEXIA_FEED_KEY`, owner cap 275/day and the Apexia yellow/gold template. Production mail-lifeline v4 and push v3 remain active. The current branch's atomic reservation/retry changes are not deployed. No Brevo request or email was sent. Live delivery/Outlook rendering and post-rotation secrets remain unverified.

## 6. Non-actions and next step

No production DB/schema/ACL/RPC write, Edge Function deployment, Cron change, provider request, mail/push send, key creation, secret write, paid resource, data deletion, PR merge/close, branch rewrite, M5 acceptance or M6 kickoff occurred.

**Next:** owner creates the modern publishable key and adds the required GitHub Actions / Cloudflare public configuration. Then re-run the read-only API probe and the exact-candidate integrated workflow. Meanwhile continue R10 by joining the recovered A–P definitions to exact artifacts/evidence and resolving CF-M5-13 O1–O7 owner confirmation, then join each to its exact evidence and residual. M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE.


## Session 483 addendum — G-01…G-13 legacy gate reconciliation

A later bounded read of `docs/project-control/ACCEPTANCE_GATES.md` lines 2290–2345 recovered the full legacy gate table. Matrix revision 0.2 now records the original definitions and scope-limited status for all thirteen gates:
- G-01 PARTIAL / FAIL FOR COMPLETENESS CLAIM; G-02 FAIL / OPEN; G-03 FAIL; G-04 PARTIAL; G-05 PARTIAL / FAIL FOR GLOBAL COMPLETENESS; G-06 FAIL; G-07 and G-08 FAIL (legacy snapshot denominator).
- G-09 PASS — validation scope only; G-10 PASS — older B2F candidate regression/build scope only. Neither is a current production or current PR #32 final-candidate pass.
- G-11 DEFERRED / OPEN / NOT SEALED under D-B2F-G11-014, retaining earlier PARTIAL / OPEN / BLOCKED technical evidence and every backup/restore criterion.
- G-12 PARTIAL; owner-only policy D-B2G-037 is not independent certification. G-13 NOT ACCEPTED; B2G-9.5/9.6 decisions do not constitute M5 acceptance.

The A–P definitions were recovered from `docs/m5/M5_BASELINE.md` and mapped into R10 matrix v0.2; exact row-level evidence joins remain incomplete. O1–O7 are still [ENG] proposals pending owner confirmation under CF-M5-13. R10 remains IN PROGRESS.


## Session 483 addendum — A–P and G gate definitions recovered

The complete A–P baseline definitions have been fetched from `docs/m5/M5_BASELINE.md` and transcribed into R10 matrix v0.2. Each letter A–P now has its original requirement, current evidence-backed disposition and next action. A–P row-level evidence joins remain to be completed. The baseline labels O1–O7 as [ENG] proposals pending owner confirmation; the Session 482 9.5 approval did not confirm those as final M5 exit tests. CF-M5-13 remains OPEN.

The G-01…G-13 legacy definitions and statuses have also been transcribed from `docs/project-control/ACCEPTANCE_GATES.md`. The matrix retains their exact scope limits, including G-09/G-10 historical validation-only passes and G-11 owner deferral. This is R10 working revision 0.2, not M5 acceptance.
