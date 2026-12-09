# Senior Session 444 — B2G-9.3 push-delivery truthfulness remediation (2026-12-10)

**Disposition:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED  
**B2G-9.2:** narrowly reopened for the concrete push-delivery overclaim; prior D-B2G-035 qualified seal otherwise preserved  
**Branch:** `senior/b2g92-truthfulness-audit-2026-12-10`  
**PR:** #30 OPEN / DRAFT / UNMERGED  
**Starting observed head:** `4500d630208731e222afcb3461cd0fe5c5f1fabd`  
**Application commits in this session:** `746e4b7c0f9cdfbca0d07262703480bf2e397fee`, `f12a618919a36812abccde9c6d32c74ef5ac4c39`

## Scope and reason

Continued B2G-9.3 from Session 443. F9.3-005 was a confirmed source contradiction: PushSetup advertised free exam alerts and said “Never miss your exam’s news”, while the inspected push Edge Function disables news/reengage/test delivery with `push_delivery_disabled`. Session 443 explicitly identified this as a concrete defect eligible for a narrow B2G-9.2 reopen under its existing qualifications.

## Changes made

1. `components/PushSetup.tsx`
   - Replaced “Never miss your exam’s news” with “Register this browser for future exam alerts”.
   - Replaced the free/live alert promise with explicit disclosure that exam-alert delivery is currently disabled and registration will not send exam updates.
   - Changed the action label from “Turn On — Free” to “Register browser”.
   - Changed success state to report only that the browser subscription registered and delivery remains disabled.
   - No service behavior, subscription payload, permissions, database, schema or Edge Function behavior changed.

2. `scripts/assert-b2g92-truthfulness.mjs`
   - Added five assertions for the accurate PushSetup wording and absence of the previous overclaims.
   - Updated the script’s output label/count to 17 assertions across the 9.2/9.3 truthfulness copy scope.
   - The existing package command `npm run check:b2g92-truthfulness` already invokes this script; package.json was not changed.

## Validation and limitations

- GitHub contents API accepted both sequential source updates; returned commits above.
- No Node execution, TypeScript, build, browser, device, screen-reader, responsive, no-JS or live push test was run in this session. Do not claim the 17 assertions executed; they are authored only.
- No Actions workflow was dispatched.
- No DB/schema/auth/RLS/Edge Function, secret, billing, production, deployment, merge, PR close or branch rewrite action.
- F9.3-005 is **SOURCE-COPY REMEDIATED / AUTOMATED ASSERTIONS AUTHORED / RUNTIME NOT RUN**. It should not be called fully validated until exact-candidate tests run.
- B2G-9.3 remains open: F9.3-001 IP-derived location disclosure/purpose/retention; F9.3-002 client-side Admin PIN boundary/copy; F9.3-003 push subscription management/retention/deletion; F9.3-004 data sync/export/delete policy alignment; F9.3-006 responsive/accessibility/manual checks; F9.3-007 deployed security/runtime configuration remain unresolved or unverified.

## Next actions

1. Continue read-only inventory of account/profile/localStorage data, export/delete paths, push subscription removal UI and privacy-policy claims.
2. Prepare owner-safe options for IPAPI location collection and Admin PIN handling; do not change privacy-sensitive collection, authentication, RLS, retention or schema without explicit scoped approval.
3. Add focused source assertions for each accepted remediation; then run the repository Node guard, TypeScript/build and relevant regressions on an exact candidate in a zero-cost environment when available.
4. Complete responsive/keyboard/screen-reader/contrast/200% zoom/no-JS/device checks with reproducible evidence.
5. Preserve B2G-9.3 as IN PROGRESS until all P1 findings are fixed or explicitly dispositioned and the required acceptance evidence is reviewed.


## 4. Post-edit source-content verification

Fetched the exact branch contents of TestPlayer, OnboardingWizard, Tests page and PushSetup and evaluated the 17 expected source predicates in the tool runtime: **17/17 PASS**. This is an exact-source content/meta-check, not execution of `node scripts/assert-b2g92-truthfulness.mjs`, not a full checkout test, and not TypeScript/build/browser/runtime evidence. The repository Node command remains NOT RUN.
