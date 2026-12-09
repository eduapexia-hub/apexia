# Senior Session 375 — B2G-8.5 source reconciliation and remaining manual acceptance (2026-12-09)

## Scope
Continued from Session 374 on PR #25. Reviewed current PWA component, global styles, B2G-8.5 source regression suite, Session 356 manual checklist, current control records, and latest PR head. No application changes made; this session closes checklist/source evidence inconsistencies and isolates real execution gates.

## Current repo / PR state
- PR #25: OPEN / DRAFT / UNMERGED; branch `senior/b2g85-device-accessibility-validation-2026-12-09`.
- Latest observed PR head: `278751155832514f68bc6503610aaae0405f1850`.
- Exact app candidate with successful CI: `e7b5b53f8c6a7900fc6d0724ec75482529a738e1`; run `48158453887` SUCCESS.
- Later commits are project-control/report updates only; no app/test/package/workflow source changed after the tested candidate.
- No production deploy, merge, billing, DB/auth/RLS/secrets, cache implementation or data mutation.

## Source reconciliation findings
The older Session 356 checklist contained findings that are now resolved in source and covered by B2G-8.5 assertions:
1. Offline notice now uses `role="status"`, `aria-live="polite"`, and `aria-atomic="true"`; notice remains truthful and explicitly does not guarantee offline content.
2. Install prompt is viewport-bounded, wraps text/buttons, uses `overflowWrap:anywhere`, respects bottom safe-area inset, has 44px minimum controls and labelled group/dismiss control.
3. Install foreground/border color changed to `#654000`; regression assertions cover foreground and control boundaries.
4. Global focus-visible outline is present (3px, 2px offset).
5. Global reduced-motion CSS disables listed decorative ticker/mega animations.

These are SOURCE-CONTRACT ASSERTIONS only, not computed/rendered browser evidence. The checklist must no longer present the offline live-region absence or nowrap install label as current source gaps. The fixed-position notification stack and responsive behavior still need rendered viewport execution.

## Exact automated gate
Run `48158453887` SUCCESS at exact candidate `e7b5b53f8c6a7900fc6d0724ec75482529a738e1`: 8 B2G-8.5 source tests; inherited network UX 28/28; AdminEditors 16/16; TypeScript; production build; repository assertions all PASS. No need to rerun because current PR updates are control documents only.

## Remaining real acceptance — NOT RUN (no device/browser execution available)
Record explicitly as NOT RUN, not PASS:
- Android OS/device + browser/version: install availability, install flow, app icon/title/splash, standalone launch/back/reopen, update lifecycle and deep-link handling.
- Supported desktop/mobile browser installability and browser-specific differences.
- Rendered UI at 320 CSS px/narrow portrait, landscape, large text, 200% zoom, safe-area/gesture areas, reflow and no overlap/clipping/horizontal page scroll. Specifically inspect fixed top notice stacking (offline/registration/update states) and bottom install prompt together.
- Keyboard-only route navigation: logical tab sequence, visible focus, focus obscuration by fixed notices, Enter/Space activation, no focus steal on connectivity transitions.
- TalkBack and desktop screen-reader/browser pairing: offline/update/retry statuses announced once without spam; all labels/controls and error states audible; no unexpected focus change.
- Rendered text contrast and non-text/focus border contrast under actual gradients, opacity, browser theme and states; source hex/gradient arithmetic is not a rendered measurement.
- Airplane mode after loaded page; cold offline visit expected network-required behavior; online-but-origin/API failure; reconnect; explicit retry; request-specific failure persists until success; input/route/query preserved.
- Browser storage pressure/eviction in disposable profile, clear data, reinstall, local-state and push-permission behavior; worker exact legacy-cache cleanup behavior already has separate source/mock evidence.
- Service worker waiting/activation and multi-tab lifecycle; update retry while origin fails; current tab messaging and reload prompt.
- Push permission/delivery/notification click/deep link in a configured supported environment; separate from offline route support.
- No-JavaScript navigation and truthful network-required disclosure.

## Manual evidence packet instructions
For each row of Session 356 matrix, enter exact UTC/local timestamp, tester, final app SHA/deployment type/preview URL, device model/OS, browser/version, screen dimensions/orientation/zoom, assistive-tech version, network method, exact steps, expected/observed, PASS/FAIL/BLOCKED/NOT RUN, screenshot/video/log, defect ID/severity, and retest SHA. Never aggregate a result from one device/browser to all supported platforms. Preview-only test must be labeled preview, not production.

## Disposition
B2G-8.5 source/accessibility regression gate remains PASS; manual browser/device/rendered acceptance NOT RUN. B2G-8.5 IN PROGRESS / NOT SEALED; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible. No owner acceptance inferred, no self-seal.

## Next
Continue actual Session 356 manual matrix on available devices/browser profiles, capture exact evidence and fix any critical/high defects in a new app commit followed by exact-head CI. If runtime access is not available, produce owner-facing qualified acceptance matrix with all NOT RUN items visible; only owner can accept named residuals.
