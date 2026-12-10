# Senior Session 455 — B2G-9.3 source lifecycle reconciliation and guard correction

**Date:** 10 December 2026 (IST)  
**Role:** Sole Senior / project controller  
**Workstream:** M5 → B2 → B2G-9.3  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g92-truthfulness-audit-2026-12-10`  
**Starting PR head:** `d78ebb47a910d3a0e774ef83993866e84e5240ff`  
**Final verified PR head before this report-finalization commit:** `7166f49db4d4a1197a6cc459b633901b61ad87dc`  
**PR #30:** OPEN / DRAFT / UNMERGED  
**Status:** IN PROGRESS / NOT ACCEPTED / NOT SEALED

## Owner instruction and scope

Continue B2G-9.3 toward evidence-based closure, following `ApexJobMasterGPT.md` and the Session 454 handover. Preserve the B2-F G-11 deferral and do not seal while mandatory operational, deployed and validation gates remain open.

## Context recovered

- Read Library `ApexJobMasterGPT.md` v2.0, including bootstrap, GitHub control-centre, append-only session archive, safety/approval, acceptance and end-of-session requirements.
- Re-fetched live PR #30 metadata: OPEN / DRAFT / UNMERGED; base `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`; head at start `d78ebb47a910d3a0e774ef83993866e84e5240ff`.
- Read Session 454 report, Session 454 extended lifecycle map, latest archive index and current project-control records on the PR branch.
- Rechecked exact candidate workflow runs and combined status: zero pull_request workflow runs and zero status records returned. These are absent results, not passes.

## Investigation and findings

1. Reconciled the detailed browser-local lifecycle. `lib/learnProgress.ts` writes a first-value backup key family `apexia-progress-legacy-backup-*` when replacing an existing canonical progress record. This key family was not explicitly enumerated in Session 454 and must be included in any later local export/erase scope.
2. Clarified local retention semantics:
   - Study-day history is truncated to the latest 400 dates on write.
   - TestPlayer writes up to 30 records to `apexia-v1-test-history` and up to 20 to legacy `apexia-test-history`.
   - Read/display aggregation returns at most 30, which is not proof of storage deletion.
   - Mistake history is capped at 100; single-item clear does not constitute full export/delete.
3. Reconciled the onboarding profile upsert with repository schema artifacts. Current onboarding writes a broader field set than the older `supabase/schema.sql` profile declaration. The B2F schema-only reconstruction migration contains extended fields including `signup_city` and `signup_region`, even though current onboarding no longer collects/writes those values. This is source-history evidence only; it does not establish which migrations or columns are deployed, whether historical values exist, or whether provider logs/backups retain anything.
4. Reconfirmed that the push registry source has no auth-user ownership field, push-log retention is unspecified, and current Edge Function source supports subscription lifecycle only while delivery modes remain disabled. R-018 24-hour cleanup is validation-only rate-limit state, not a push retention policy.
5. Found a stale source comment in `lib/student.ts` claiming the local versioned stores “merge into Supabase after login,” inconsistent with the inspected module and current app flow. Corrected the comment to explicitly state that the module is browser-local and does not sync these stores to Supabase.
6. Expanded `scripts/assert-b2g92-truthfulness.mjs` to include the student store and three assertions guarding local-only lifecycle wording, absence of the stale merge claim, and the test-history key. Updated the script's printed assertion count from 54 to 57.

## Changes committed

- `lib/student.ts` — local-store lifecycle comment correction; commit `b9243f86fd663f7d3c1e45f1ab9cc6402703d124`.
- `scripts/assert-b2g92-truthfulness.mjs` — three local-data lifecycle assertions and corrected guard summary; commit `73e49f9a8807b0e49f2f101d3c95f9864cd9666a`.
- New source reconciliation addendum: `docs/b2g/B2G-9.3_SESSION455_SOURCE_LIFECYCLE_RECONCILIATION_2026-12-10.md`.

No application behavior, database, schema, RLS, Auth, Edge Function, secrets, production, deployment, mailbox or user data was changed.

## Validation

- Exact-branch source inspection: PASS for the specific paths and blobs enumerated in the addendum.
- Exact-branch source assertion logic was authored but the repository Node guard was NOT executed.
- TypeScript, full build, regression tests, Actions/CI, browser/device/accessibility, deployed DB/RLS/Auth/Edge Function, provider retention and mailbox delivery tests: NOT RUN.
- No workflow was dispatched. No production or deployed state was inferred from repository source.

## Remaining acceptance gates

- Complete app writer/reader/deleter inventory and provider/service data-flow inventory.
- Verify deployed schema/migrations/RLS/Auth/function versions and actual lifecycle using approved read-only access.
- Owner disposition of push-retention purpose and interim posture; no period or auto-pruning invented.
- Approve and operationalize data-rights SOP: mailbox test, named backup, restricted case store, identity verification, escalation and secure fulfilment.
- Define/test account export and deletion across supported systems, with separate browser/device-local instructions; production deletion requires separate explicit authorization.
- Run repository guard, TypeScript/build/relevant tests and exact-head CI; complete browser/device/accessibility/manual gates.
- Reconcile every gate at final exact HEAD and obtain explicit owner acceptance before seal.

## Project status and handover

B2G-9.3 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**. PR #30 remains OPEN / DRAFT / UNMERGED. B2G-8.3 remains separately OPEN. B2-F G-11 remains DEFERRED. M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE.

Next senior action: continue source-level inventory of all personal-data writers/readers/deleters and compare every referenced schema/migration with current app writes, while preparing a precise owner decision packet for retention and the operational request workflow. Do not perform production deletion, publish a request channel or claim account-wide fulfilment.
