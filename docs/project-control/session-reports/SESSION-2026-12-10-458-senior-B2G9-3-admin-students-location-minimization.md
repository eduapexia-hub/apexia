# Senior Session 458 — B2G-9.3 Admin Students historical-location minimization

**Date:** 10 December 2026  
**Workstream:** M5 → B2 → B2G-9.3  
**Branch:** `senior/b2g92-truthfulness-audit-2026-12-10`  
**Candidate HEAD:** `c3cebd6722793e46f85d6a748210216e8ea0d06e`  
**PR #30:** OPEN / DRAFT / UNMERGED  
**Status:** SOURCE CHANGE AND FETCHED-SOURCE META-CHECK COMPLETE; RUNTIME OPEN

## Objective

Remove unnecessary exposure of legacy IP-derived signup city/region fields from the Admin Students view and CSV, consistent with the previously owner-approved removal of current IP-derived location collection. Preserve all stored historical data.

## Changes committed

- `68cdc6fc63ba75c1b8bc7a1b6d5ff9a1da553cda` — `components/AdminStudents.tsx`: no longer selects, searches, displays or exports `signup_city` / `signup_region`; retains optional user-selected district; explains that this does not delete historical values.
- `c3cebd6722793e46f85d6a748210216e8ea0d06e` — `scripts/assert-b2g92-truthfulness.mjs`: adds four assertions; output label updated to 61 assertions.
- Package script `check:b2g92-truthfulness` remains registered.

## Verification

Fetched exact-branch source meta-check: **8/8 PASS** across Admin Students, guard and package command. This does not mean the Node guard was executed. Repository Node guard, TypeScript, build, relevant tests, browser/device/admin export runtime, accessibility and Actions were NOT RUN.

## Data boundary

No historical values, DB rows or columns were inspected/deleted. No SQL/schema/RLS/Auth/Edge Function, secret, live provider, production, deployment, mailbox, merge or PR-close action occurred. This is a UI/read/export minimization only; Admin Students remains a subset profile CSV, not a full account export.

## Closure status

F9.3-001 current onboarding source path remains remediated; historical/deployed records remain unverified. Admin Students historical-location read/export path is now source-minimized, runtime/deployed verification pending. Mail-log retention and ACL/RLS reconciliation, auth persistence, full data-rights SOP, test-account export/delete, browser-local erase, exact Node/TS/build/tests/CI and manual/deployed checks remain open.

**B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.**
