# Senior Session 446 — B2G-9.3 IP-derived signup location removal (2026-12-10)

**Status:** F9.3-001 SOURCE REMEDIATION COMPLETE; exact-source meta-check PASS; repository runtime guard/build/Actions/manual validation NOT RUN. B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.

## Owner authorization and bounded scope

The owner explicitly approved removing the IPAPI city/region lookup and its profile writes while retaining the optional district selected by the user. This session implements only that approved scope on PR #30's existing branch. The approval does not authorize historical-data deletion, schema/migration changes, auth/RLS changes, push lifecycle work, privacy-policy redesign, production operations or deployment.

## Changes

- Removed the signed-in onboarding request to `https://ipapi.co/json/` and its optional timeout/fetch handling.
- Removed `signup_city` and `signup_region` from the onboarding profile upsert.
- Preserved the optional user-selected `district` field and all other onboarding profile fields.
- Added three assertions to `scripts/assert-b2g92-truthfulness.mjs`: no IPAPI request, no city/region profile writes, and continued district write. The registered package command remains `check:b2g92-truthfulness`; its expected output count is now 20.

## Exact-source evidence

Fetched the candidate branch files after the changes and independently evaluated all 20 expected source assertions: **20/20 PASS**. This is a source-content meta-check against exact-branch fetched text, not execution of the repository Node script.

- Onboarding source blob: `6a1b7581425e84aa8f7ad9399567b4a7b53d79f8`
- Assertion script blob: `3294ddde16fece9d7aec5321b83e1d7fff7fa227`
- TestPlayer blob: `93aa0776b2a9a713f9df4555396d165c9b1ec71d`
- Tests page blob: `1d2d75cdabc9c9a63abc89f7073b091e079deb1f`
- PushSetup blob: `1670bd26298625cfb26374e9ec6e51af3568c7e2`
- package.json blob: `e8ef1a879cced3340cc4f6c181d51e150ede008b`

The 20 checks cover the existing 17 truthfulness checks plus three location-minimization checks. Package command registration was confirmed by source inspection.

## Data and security boundaries

- Existing Supabase columns and historical `signup_city` / `signup_region` values, if any, are untouched. No database connection or deployed data inspection occurred.
- No schema or SQL migration was created or applied.
- No auth, RLS, Admin PIN, push subscription, Edge Function, secret, production or deployment changes.
- Optional user-selected district remains in the upsert.
- The code change prevents future onboarding writes from this code path; it does not prove other code paths, deployed versions, or historical rows contain no location values.

## Validation not performed

Repository Node guard `npm run check:b2g92-truthfulness`, TypeScript, full build, other regressions, GitHub Actions, browser/device, responsive/accessibility, live Supabase/RLS and production checks were NOT RUN. No claims of runtime validation or deployed behavior are made.

## Milestone disposition

- F9.3-001: **SOURCE REMEDIATED / EXACT-SOURCE CHECK PASS / RUNTIME AND HISTORICAL DATA UNVERIFIED**.
- F9.3-002 through F9.3-004 remain open (Admin PIN boundary, push subscription removal/retention, privacy policy/data-rights workflow).
- F9.3-005 remains source-copy corrected with runtime validation open.
- F9.3-006/007 responsive/accessibility and deployed security/runtime gates remain NOT RUN / UNVERIFIED.
- B2G-9.3 remains IN PROGRESS / NOT SEALED. B2G-9.2's narrow F9.3-005 reopening remains distinct; no broad seal or acceptance is implied.
- PR #30 remains OPEN / DRAFT / UNMERGED. No merge, close, production deployment, billing or paid resource action.

## Next safe work

Continue F9.3 with the already inventoried Admin PIN boundary and push subscription lifecycle. Keep data deletion, schema/RLS and production changes separately gated. Run the repository guard and broader validation only through an already-authorized, no-cost GitHub-native workflow; do not dispatch paid or billing-enabled resources.
