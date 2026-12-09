# Senior Session 378 — B2G-8.5 follow-through, bounded install prompt and CI polling (2026-12-09)

## Continued scope
Followed Session 377 remediation, checked live PR #25, current component and tests, and polled exact Actions evidence. Kept B2G-8.4 sealed with qualifications, B2G-8.5 in progress/not sealed, B2G-8 not sealed, B2-F G-11 deferred, M5 not accepted, M6 ineligible.

## Follow-up layout hardening
The install prompt was moved below the measured status stack when any notice is present. A source review identified a fixed-position top+bottom constraint could stretch the prompt container unexpectedly; amended it to content height, bounded max height (`calc(100vh - 24px)`) and internal vertical overflow, while retaining bottom safe-area positioning when no status stack exists. Added source assertions for bounded prompt behavior and dynamic top offset. These are source contracts, not browser proof.

## Current repository
- PR #25 OPEN/DRAFT/UNMERGED.
- Latest observed head: `a76d588648c43c80849f8ea5f5d27226301ef4fe`.
- App change commit: `0a868c984ccf29607fd8c74ee12b82e295d06239`.
- Test follow-up commit: `a76d588648c43c80849f8ea5f5d27226301ef4fe`.
- Prior Actions run `48231321251` for earlier test candidate `dffc36bab1f71d913bfae869a93b2036da72b440` remains PENDING with empty jobs list at polling. It does not validate the follow-up prompt sizing edits or test update.
- No workflow run surfaced for latest head when queried. Current-source exact CI remains NOT VERIFIED. Don't claim test/build pass.

## Outstanding acceptance
Actual browser/device runtime still unavailable in this session. Manual gates NOT RUN: Android install UI and standalone launch; narrow/landscape/large text/200% zoom/safe area; concurrent notices/install prompt/focus visibility; keyboard and screen-reader; computed contrast; offline/API failure/reconnect/retry/input preservation; storage/clear/reinstall; service worker lifecycle/multi-tab; push/deep-link and no-JS routes.

## Next
Obtain an Actions run for exact latest head and inspect every job/log, then exact-head test/build. On CI PASS, conduct named browser/device manual matrix or hand over a qualified owner acceptance matrix. Do not merge/deploy or seal without required evidence and owner acceptance. No app runtime test was fabricated.
