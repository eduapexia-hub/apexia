# Senior Session 376 — B2G-8.5 live source lifecycle stacking review (2026-12-09)

## Task and recovered context
Continued B2G-8.5 after Session 375 under `ApexjobmasterGPT.md`. Preserved B2G-8.4 qualified seal (D-B2G-028), B2-F G-11 deferred, M5 not accepted and M6 ineligible. Re-read operating instructions, Session 375 report, Session 356 manual matrix, PR #25 and live source/control files.

## Live repository / evidence
- Repository: `eduapexia-hub/apexia`.
- PR #25: OPEN / DRAFT / UNMERGED; branch `senior/b2g85-device-accessibility-validation-2026-12-09`.
- Latest observed head: `8d287971f694c69c2e5bd529d8ee0e2ab8f76aca`; base SHA `255d09780ff285404044be582b65e4f28a2d97c4`.
- Exact automated candidate: `e7b5b53f8c6a7900fc6d0724ec75482529a738e1`; Actions run `48158453887` SUCCESS (8 B2G-8.5 source tests, inherited network UX 28/28, AdminEditors 16/16, TypeScript, production build and repo assertions).
- GitHub compare shows current head 25 commits ahead of candidate and 0 behind; changed paths since candidate are docs/control/report/work-register only. App/test/package/workflow code is unchanged from the successful tested candidate.
- New queried run `48158471966` is CANCELLED; do not count it as validation.
- No browser/device execution facility was available in this session; no manual item is marked PASS.

## Fresh source review — newly highlighted runtime layout risk
Re-read `components/PwaSetup.tsx` and `app/globals.css`. The offline, registration-error, update-ready, update-failure and update-active notices are individually fixed-position and use hard-coded top offsets (8 / 64 / 120 px) with dynamic text wrapping and variable control heights. Under narrow viewport, 200% zoom, large text, or simultaneous states, these fixed offsets may overlap or obscure content/focus. Source has max-width/wrapping on several panels but does not dynamically measure/stack actual notice heights.

This is a **rendered-layout risk to verify**, not a confirmed browser defect. Do not assert it fails without device/browser observation. It elevates the manual test priority: trigger multiple statuses together at narrow width/200% zoom, record screenshots and keyboard focus visibility. If overlap is reproduced, replace fixed offsets with a single responsive top-stack layout and add focused source/browser regression coverage, then run exact-head Actions.

## Other findings
- Manifest declarations (`display: standalone`, icons) are source prerequisites only; no platform install UI or standalone launch proof.
- Worker is network-only, deletes only exact legacy cache on activation, and retains push; no offline content guarantee.
- Existing source assertions for live-region semantics, install prompt wrap/safe area/44px targets, contrast colors, focus-visible and reduced motion are present; they do not prove rendered contrast, announcement quality or full-page reduced-motion compliance.
- PR #25 changed-file inventory includes the PWA source plus validation workflow and tests and the control/report records; the delta from exact successful candidate is documentation/control only.

## Remaining gate matrix — NOT RUN
Android/browser install and standalone/update/deep-link; portrait/landscape/narrow/large text/200% zoom/safe area; multiple fixed notices stacking and focus obscuration; keyboard tab order/visible focus/Enter/Space; TalkBack and desktop screen reader; rendered text/non-text contrast; airplane/offline/origin/API failure/reconnect/retry/input preservation; storage pressure/clear-data/reinstall; service-worker waiting/activation/multi-tab; push delivery/click; no-JS route behavior.

Manual evidence must name timestamp/tester, SHA/preview, device+OS, browser/version, viewport/orientation/zoom, assistive-tech, network method, exact steps, expected/observed, status, artifact, defect severity and retest SHA. Do not generalize one platform result to others.

## Safety / governance
No app source changed, no DB/schema/RLS/auth/secrets/billing/production/merge/deploy actions, no cache implementation and no owner acceptance inferred. This is a source review and blocker refinement only.

## Disposition and next action
B2G-8.5 automated source/build gate PASS at `e7b5b53f8c6a7900fc6d0724ec75482529a738e1`; manual browser/device/rendered acceptance NOT RUN. B2G-8.5 IN PROGRESS / NOT SEALED; B2G-8 NOT SEALED. Continue actual Session 356 matrix with special focus on simultaneous fixed-status notice stacking, then complete all named browser/device evidence. Fix critical/high reproduced defects on a new app SHA and rerun exact-head CI. If runtime is unavailable, prepare the explicit owner-qualified acceptance matrix; only owner may accept named residuals.
