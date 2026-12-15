# Session 485 — M5 R10 A–P evidence joins and latest B2G-8.3 reconciliation

**Date:** 12 December 2026  
**Work items:** M5-R10-CROSSWALK-482; M5-R10-EVIDENCE-JOIN-485  
**Repository:** eduapexia-hub/apexia  
**PR #32:** OPEN / DRAFT / UNMERGED; branch senior/b2g93-alert-runtime-truthfulness-2026-12-10  
**PR #32 starting documentation head:** afc22b9178674cff190d099964c5794a5bee8a0e  
**Session 485 grouped evidence/control commit:** `b011e1e25023c298186f6f8f916e7f09e9499c27`  
**Latest tested application candidate:** 8722e9f050851005c2b1db7ea7c75d58338e0393  
**Result:** A–P first-pass evidence joins recorded; R10 remains IN PROGRESS / NOT OWNER-ACCEPTED.

## 1. Frozen scope

Continue R10 only. The 9.5 owner outcome under D-B2G-038 and the 9.6 technical disposition are preserved. No new 9.3, 9.4, 9.5 or 9.6 audit was started. No accepted sub-milestone was reopened.

The objective was to turn the existing A–P definitions and prior evidence into direct, SHA-pinned joins. This is traceability work; it does not promote any failed, partial, blocked, unknown, deferred or unverified requirement to PASS.

## 2. Repository and PR verification

- PR #32 remains OPEN / DRAFT / UNMERGED. Its current docs head is afc22b9178674cff190d099964c5794a5bee8a0e.
- Compare from the exact tested source candidate 8722e9f050851005c2b1db7ea7c75d58338e0393 to current PR #32 head shows documentation/control-only descendants. No application/workflow changes were made after that candidate.
- Actions 48984222318 completed five of six jobs successfully on 8722e9f: web/build regression, mail lifecycle, M5 Python readers, B2G-7.3 synthetic suite and disposable PostgreSQL 17 contract. M5 Python logs show 287 tests, zero failures.
- The anonymous Jobs API job failed closed before HTTP because NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY were absent from repository Variables. The log states no request was sent. No current live API result is inferred.
- PR #29 was re-fetched separately. It remains OPEN / DRAFT / UNMERGED at live head dce3809140a7c990ffa41402282fbc29d9b529a1. Actions 48986698214 succeeded on that exact head. The PR #29 change since the earlier e098ad2… checkpoint is five documentation-only commits; the current workflow includes the source regression/build suite.

## 3. Work completed

Created docs/project-control/M5_R10_EVIDENCE_JOIN_LEDGER_SESSION485.md. It maps all sixteen A–P baseline rows to:
- the controlling definition in M5_BASELINE.md;
- exact repository artifact paths and Git blob SHAs;
- test/workflow evidence where present;
- current denominators and evidence type;
- explicit residuals and disposition.

Updated the R10 working matrix to revision 0.3 and added the current PR #29/B2G-8.3 evidence. The updated matrix distinguishes “evidence joined” from “criterion passed.”

## 4. Material denominator reconciliation

P4 is a dated historical snapshot, not a current live-source inventory: 145 checked hosts; 62 LIST-PARSEABLE and 83 non-parseable (46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER).

The 62-row assignment CSV currently records 25 S3WaaS, 7 WordPress, 28 custom (14 custom-ASP/JSP + 14 custom-HTML) and 2 NIC. Four rows have VERIFIED_HTML_PROFILE, but their assignment reconciliation remains open. Fifty rows are still NOT_ASSESSED; 58/62 remain RECONSTRUCTED_PROFILE_OPEN. The seven WP dispositions and five custom candidate outcomes are preserved individually in their evidence JSON files. No reader-completeness claim is made from a source capture or profile registration alone.

## 5. B2G-8.3 cross-branch refresh

Session 484 on PR #29 added the read-back-verified release-state pointer, per-resource body/marker read-back and bounded owned-cache LRU. Exact live PR #29 head dce3809… passed Actions 48986698214. Session 484's 21/21 offline integration and 7/7 worker-safety results are recorded in the report and are inherited by the current exact-head validation.

B2G-8.3 remains OPEN / NOT SEALED. The build is UNSIGNED_NETWORK_ONLY (1,327 eligible resources / 81,678,878 decoded bytes), snapshot consistency remains NOT_PROVEN_NON_ATOMIC, and owner-controlled production signing-key custody, supported-device quota/rollback/offline tests, release-wide all-resource transaction, production cache activation and deployment remain open. B2G-8.4, 8.5 and 8.6 qualified seals are unchanged.

## 6. Remaining R10 work

The A–P first-pass evidence joins are complete as a traceability index, not as criteria acceptance. Exact row-level joins remain outstanding for R0–R9, B0–B8, B2G-5…9 and G-01…G-13. Existing work-register states and owner decisions remain controlling; no legacy task is silently closed by this session.

O1–O7 remain [ENG] proposals pending explicit owner confirmation under CF-M5-13. Session 482 / D-B2G-038 approved 9.5 with qualifications and progression through 9.6/R10; it did not approve O1–O7. No owner decision was inferred.

Open material residuals still include CF-M5-07 (13 family / 2 listing disputes), CF-M5-08, CF-M5-10…13, CF-M5-15, CF-M5-20…22; incomplete host reader coverage, WP-M5.6 production persistence boundary, WP-M5.7/.8 acceptance; B2G-8.3; B2-F G-11 deferred; Supabase public-variable configuration; production migration provenance; Jobs API least privilege; manual/device/accessibility/data-rights/provider checks. M5 is not accepted and M6 remains closed/not eligible.

## 7. Non-actions

No application source, test, fixture, canonical data, database/schema/RLS/ACL/RPC, Supabase/GitHub/Cloudflare secret or variable, provider, mail/push send, deployment, paid resource, PR state or Git history was changed. No production migration or API request was made. No merge, close, rebase, force-push, M5 acceptance or M6 kickoff occurred.

## 8. Next action

Continue the remaining R10 joins in dependency order: R0–R9, B0–B8, B2G-5…9 and G-01…G-13, mapping each active work-register item to its controlling decision/report/artifact, denominator, exact tested SHA, result type and unresolved residual. Reuse accepted baselines; do not repeat source/semantic research without a concrete trigger. The Supabase probe is not eligible to run until the owner has securely configured the required public Variables.