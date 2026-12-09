# Senior Session 447 — B2G-9.3 Admin PIN, push lifecycle and privacy-policy corrections (2026-12-10)

**Status:** F9.3-002 and the user-removal portion of F9.3-003 SOURCE-CORRECTED / SOURCE-IMPLEMENTED; F9.3-004 policy text SOURCE-CORRECTED but data-rights process remains OPEN. Exact fetched-source meta-check PASS. Repository Node guard, TypeScript/build, Actions, browser/device, deployed DB/RLS/function checks NOT RUN. B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.

## Work performed

### F9.3-002 — Admin PIN boundary
- Changed first-use and existing PIN labels to describe a local convenience PIN, not an owner authentication credential.
- Removed the claim that the PIN protects the Admin desk and removed the unsupported future email-recovery claim.
- Copy now explains that the PIN is browser-local and is not a security boundary; authenticated owner access and server-side authorization are the intended privileged-operation boundary.
- No PIN storage/hash implementation, OwnerGate/auth, database policy, RLS or API authorization changes were made. Plaintext localStorage PIN remains a convenience-only UI gate; deployed security enforcement remains unverified.

### F9.3-003 — browser push subscription removal
- Added a visible “Manage browser alerts” control when the browser has an active subscription. The component is mounted globally in the root layout.
- Removal calls the existing Edge Function unsubscribe mode with the browser endpoint and subscription keys, then calls browser PushSubscription.unsubscribe().
- Server-side registry deletion is attempted first; if it fails, the browser subscription is retained where possible so the user can retry.
- After removal, UI offers “Register again”. Successful registration also exposes the management control without requiring a reload.
- Delivery remains explicitly disabled. This is subscription removal for the current browser only; it is not account-wide deletion or proof that every historical/stale registry row is removed.
- No Edge Function, SQL, table, retention, account linkage, database or deployed provider changes. No age-based pruning/retention period was invented or applied.

### F9.3-004 — privacy policy truthfulness
- Replaced unsupported claims that email sign-in syncs all progress and that users can self-serve export/delete through Dashboard/Settings.
- Policy now distinguishes limited onboarding profile fields from device-local lesson/test/study activity; clarifies push registration stores endpoint/keys/targets/timestamps while delivery is disabled; explains the local PIN boundary; and states that complete export/deletion controls and a verified monitored data-rights channel are not currently available.
- Removed an unverified “bookmarks are local” claim after inspecting the actual local-store modules; policy now limits its examples to source-verified activity.
- This corrects policy text only. It does not create a data-rights contact channel, export/deletion workflow, retention schedule, or legal compliance determination.

## Exact-source evidence

Fetched the exact branch sources after all changes and evaluated **41 source-meta checks: 39 repository guard assertions plus two guard/harness checks**. All 41 PASS. The guard contains 39 assert.match / assert.doesNotMatch statements and reports PASS (39 assertions); package.json still registers npm run check:b2g92-truthfulness.

Key source blobs:
- components/PushSetup.tsx: 156f3a7299ea11ab9b41df9c9da49143831f5c21
- app/admin/page.tsx: e4d1e8fd4cb350e9de317f978e8dcda428fc9f63
- app/privacy/page.tsx: 86e9da8d4296a97354b81a1d984de9643e2221cc
- scripts/assert-b2g92-truthfulness.mjs: ecee1592eca9062c6e7700595f16aba6191ee3e2
- components/OnboardingWizard.tsx retained Session 446 blob: 6a1b7581425e84aa8f7ad9399567b4a7b53d79f8
- package.json: e8ef1a879cced3340cc4f6c181d51e150ede008b

This is a source-content meta-check against fetched branch files, not execution of the repository Node script.

## Validation not performed

- npm run check:b2g92-truthfulness was NOT executed.
- TypeScript, lint, full build and wider regression suites NOT RUN.
- No GitHub Actions run was returned for the candidate commit; no workflow was dispatched.
- Browser/device behavior, push permission revocation, service-worker lifecycle, keyboard/screen-reader/responsive/200% zoom and production checks NOT RUN.
- No live Supabase query, RLS/function verification, endpoint registry inspection, stale-row test or retention audit was performed.
- No database, schema, auth, RLS, Edge Function, secrets, production, deployment, billing, merge or PR-close action.

## Remaining B2G-9.3 work

- F9.3-001: prospective source path no longer collects IP-derived city/region; existing columns/rows, alternate paths and deployed version remain unverified.
- F9.3-002: source copy correction complete; actual PIN remains plaintext browser-local convenience UI lock. Server-side enforcement/deployment verification open.
- F9.3-003: current-browser unsubscribe UX source implemented; no approved retention period/pruning, account linkage, account-wide cleanup or historical/stale-row proof.
- F9.3-004: policy copy corrected; operational monitored data-rights request channel and verified export/deletion process remain open.
- F9.3-005: delivery-disabled copy remains corrected; runtime behavior and registered guard execution open.
- F9.3-006/007: responsive/accessibility/manual and deployed security/runtime acceptance remain NOT RUN / UNVERIFIED.

B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. PR #30 remains OPEN / DRAFT / UNMERGED. B2-F G-11 remains deferred; M5 not accepted; M6 closed.

## Next safe sequence

1. Complete read-only inventory of every push registry write/delete path and determine whether any server-side retention rule already exists in deployed configuration; no live DB access or destructive action without separate authorization.
2. Prepare a decision packet for a minimal retention policy and an operational privacy/data-rights contact workflow; do not invent retention periods or contact details.
3. Use an existing no-cost GitHub Actions workflow if available to execute the registered guard and build/type checks. Do not dispatch paid resources or enable billing.
4. Keep account deletion and any schema/RLS changes separately gated by a complete data inventory and explicit owner approval.
