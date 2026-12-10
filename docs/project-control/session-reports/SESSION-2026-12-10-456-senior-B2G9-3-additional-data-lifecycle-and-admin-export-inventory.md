# Senior Session 456 — B2G-9.3 additional data lifecycle and admin export inventory

**Date:** 10 December 2026  
**Workstream:** M5 → B2 → B2G-9.3  
**Branch:** `senior/b2g92-truthfulness-audit-2026-12-10`  
**Starting / inspected HEAD:** `fe17ee4c138e8d4dd5a350e6fc5b28f8f0bc9033`  
**PR #30:** OPEN / DRAFT / UNMERGED  
**Status:** SOURCE INVENTORY EXPANDED; B2G-9.3 NOT ACCEPTED / NOT SEALED

## Objective

Continue from Session 455 by expanding the application-wide data lifecycle inventory, focusing on additional browser-local user activity, admin-facing profile export, and server-side recipient/audit records.

## Work performed

- Reconciled PR #30 metadata and exact candidate HEAD before source inspection.
- Reviewed app routes and targeted client components/shared modules, including RankingEvidence, RankingTransfer, SinceVisit, LiveBoard, Admin Students, Admin PIN/session unlock, PWA/push setup, site settings, OwnerGate, mail-lifeline, feed-fetcher and content editor mutations.
- Identified two previously unlisted local learning-activity stores: `apexia-quality-ranking-pilot-v1` (answer arrays + timestamps) and `apexia-ranking-application-v1` (answer arrays + timestamp).
- Added local visit timestamp, admin PIN/session flag, site settings, PWA dismissal, push prompt dismissal and public LiveBoard session cache to the inventory with their distinct data classes.
- Identified Admin Students' client-generated CSV export of a subset of profile data, including historical signup_city/signup_region columns, even though current onboarding no longer writes those fields.
- Identified `mail_log.to_email` recipient storage for test/instant/digest email sends; no retention/deletion mechanism is visible in the inspected Edge Function.
- Distinguished content-editor CRUD on tests/test_questions and feed-fetcher operational records from student-account deletion.
- Created `docs/b2g/B2G-9.3_SESSION456_ADDITIONAL_DATA_LIFECYCLE_AND_ADMIN_EXPORT_INVENTORY_2026-12-10.md`.

## Evidence boundary

All findings are exact-branch source observations. No live Supabase rows, schema deployment, Auth metadata, RLS behavior, mail provider logs, hosting logs, backups, mailbox, browser/device data, or external provider retention was queried. No repository Node guard, TypeScript, build, tests, Actions, browser/device or accessibility validation was run. The reviewed source subset is not a proof of exhaustive absence elsewhere.

## Decisions and safety

No retention period or pruning behavior was invented. No export/delete functionality was claimed beyond the observed owner-facing subset CSV. No production data, browser records, secrets, database/schema/RLS/Auth, Edge Function, deployment or mailbox was changed. No merge or PR close action occurred.

## Updated closure assessment

- Source inventory: EXPANDED / STILL PARTIAL.
- Admin profile export: SUBSET CSV SOURCE-OBSERVED; completeness, access/runtime and safe handling unverified.
- Local activity records: TWO ADDITIONAL STUDY STORES IDENTIFIED; no complete local export/erase path found in inspected components.
- Mail recipient log: `mail_log` recipient address persistence source-observed; retention/deletion unverified.
- Operational data-rights SOP and mailbox test: OPEN.
- Push retention/account-wide cleanup: OPEN.
- Deployed provider, Auth, DB/RLS, log/backup and historical data: UNVERIFIED.
- Runtime/build/CI/browser/device/a11y: NOT RUN.

**B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.** B2G-8.3 remains separately open; B2-F G-11 remains deferred; M5 remains not accepted; M6 remains closed.
