# Apexia Jobs — Senior Session 356

**Date:** 2026-12-08  
**Workstream:** M5 → B2 → B2G-8.5 device, installability and accessibility validation  
**Disposition:** VALIDATION PLAN + SOURCE-LEVEL PRECHECK COMPLETE WITH QUALIFICATIONS; MANUAL DEVICE/BROWSER VALIDATION NOT EXECUTED; 8.5 NOT SEALED  
**Repository:** eduapexia-hub/apexia  
**Branch:** `senior/b2g85-device-accessibility-validation-2026-12-08`  
**Base:** B2G-8.4 design branch `senior/b2g84-offline-lifecycle-ux-2026-12-08`  
**Scope:** Exact-source review, validation matrix, issue/qualification record and handoff only. No production/runtime/device claims.

## 1. Relay and dependency

Recovered `ApexjobmasterGPT.md` relay process and B2G-7-to-9 blueprint §5. Current upstream state:
- B2G-8.3 safety interlock/containment: CLOSED WITH QUALIFICATIONS — owner accepted; offline-cache delivery NOT COMPLETE / NOT SEALED; Cache Storage reads/writes disabled.
- B2G-8.4: design baseline only; NOT IMPLEMENTED. Route-level retry/input-preservation inventory remains incomplete.
- 8.5 is the Android/browser install, offline/reconnect, storage, keyboard/screen-reader, contrast, 200% zoom/reflow and reduced-motion validation gate.
- 8.6 performance/integrity/regression and qualified close remain downstream.
- B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

**Important dependency:** 8.5 cannot validate the proposed 8.4 recovery UX because it has not been implemented. It can assess the currently published PWA/install/offline banner source and establish an exact manual test packet. This session does not claim an end-to-end 8.5 pass.

## 2. Exact source reviewed

At B2G-8.4 branch tip before this session:
- `components/PwaSetup.tsx`: source reviewed. Uses browser online/offline events and initial `navigator.onLine`; has no endpoint reachability probe, no explicit `role=status` / `aria-live` / `aria-atomic` on offline notice, no service-worker update/waiting/activation failure UX. Install prompt button exists only when `beforeinstallprompt` fires. Inline styling and fixed-position pills need keyboard/zoom/contrast/viewport testing.
- `public/manifest.json`: standalone display, start URL `/`, 192x192 icon and 512x512 icon declared as `any maskable`. Manifest syntax/source was inspected; actual install prompt, installed launch, icon maskable safe-zone rendering and platform behavior were NOT tested.
- `public/sw.js`: network-only worker; no fetch interception or Cache Storage reads/writes. Activation deletes only the exact known legacy cache. Push/deep-link behavior remains separate. No offline page/asset availability guarantee exists.
- `app/layout.tsx`: global PWA setup and push setup are mounted for the full app; document language is `en`; viewport metadata is width=device-width / initialScale=1.
- `package.json`: includes prior B2G-2 accessibility/responsive tests, but no PWA-specific device/browser test suite. Standard build invokes generators and has known side effects; not run.

## 3. Source-level precheck disposition

| Requirement | Source-level disposition | Runtime/manual result |
|---|---|---|
| Manifest and icon declarations | Inspected; declarations present | NOT RUN — install prompt/platform icon rendering |
| Android install, launch, standalone navigation | Not inferable from source | NOT RUN — Android device/browser required |
| Browser installability where supported | Manifest/registration source inspected | NOT RUN — browser/version-specific |
| Airplane-mode after page load | Worker network-only; copy does not promise saved content | NOT RUN — device/browser required |
| Cold first visit in airplane mode | No offline shell/route guarantee | NOT RUN; expected network-required behavior must be confirmed |
| Reconnect and retry | Browser event only; endpoint success not proven by online event | NOT RUN; 8.4 retry UX not implemented |
| Storage pressure/clear site data/uninstall-reinstall | No app cache persistence path except existing browser/local state and exact legacy cleanup | NOT RUN — browser/device storage lifecycle required |
| Keyboard-only focus/order/visibility | Install button and dismiss button exist in source | NOT RUN — rendered page and full route navigation needed |
| Screen-reader status announcement | Offline notice lacks explicit live-region semantics | SOURCE GAP; assistive tech test NOT RUN |
| Contrast | Inline foreground/background values identified but no measured contrast audit performed | NOT RUN — computed colors/rendered contexts needed |
| 200% zoom/reflow/viewport clipping | Fixed-position install/offline pills and nowrap install label present | RISK IDENTIFIED; NOT RUN |
| Reduced motion | PWA setup itself has no animation; full app CSS/components may animate | NOT RUN — full app inspection/device preference needed |
| Push notification and deep link | Source handlers retained; push separate from offline page availability | NOT RUN — permission, delivery and launch require device/browser service |

## 4. Required manual execution matrix

The exact checklist is in `docs/b2g/B2G-8.5_DEVICE_INSTALLABILITY_ACCESSIBILITY_VALIDATION_SESSION356_2026-12-08.md`. It records environment fields, reproducible steps, evidence capture, defect severity, and expected truthful outcomes for:
1. Android browser install prompt → install → standalone launch → route/navigation → update/relaunch.
2. Cold first visit offline and loaded-page airplane mode; confirm no false offline cache promise and no unexpected empty-as-success data.
3. Reconnect; online event alone must not imply API/feed refresh; explicit retry must preserve route/query/form state (8.4 implementation still pending).
4. Browser storage pressure/clear data, uninstall/reinstall, worker/cache namespace safety; no broad-cache deletion or cache claims.
5. Keyboard-only operation, visible focus, button accessible names, no connectivity-driven focus theft.
6. Screen-reader announcement and deduplication of offline/reconnect state.
7. Contrast for banners/buttons/text and icon/non-text controls.
8. 200% zoom, text resizing, narrow viewport and pill clipping/overlap.
9. Reduced-motion setting and full-page motion behavior.
10. Push permission/notification/deep-link behavior separately from offline page support.
11. Supported desktop/mobile browsers and exact version/device matrix.
12. No-JS route fallback and network-required live content disclosure.

No device, emulator, browser automation, screen-reader, Lighthouse, real airplane mode, storage-pressure or live installability test was available/executed in this session. No screenshots/logs were fabricated.

## 5. Acceptance and defect gates

- Do not label installability PASS from manifest presence alone.
- Do not label Android coverage PASS without named Android OS/device/browser and step evidence.
- Do not label screen-reader/keyboard/contrast/zoom/reduced-motion PASS from source review alone.
- Keep Cache Storage offline saving, stale/partial/quota states explicitly NOT IMPLEMENTED while the worker is network-only.
- Treat the missing offline banner live-region semantics and fixed/nowrap responsive UI as actionable findings for the 8.4 implementation; do not patch them in this validation-only session.
- B2G-8.5 remains NOT SEALED until manual validation is actually run or the owner explicitly accepts named, visible qualifications under the blueprint gate. Even with qualified close, no unrun test is described as PASS.

## 6. Safety / change log

No application code, service worker, manifest, data, DB/Supabase, auth/RLS, secret, build, generator, Actions run, browser/device runtime, production deployment, billing or PR merge was performed. This branch adds only the validation checklist/report and project-control relay records.

## 7. Next

1. Complete 8.4 nested component/form retry and input-preservation audit and implement bounded UX fixes with deterministic tests.
2. Obtain preview/build/test evidence for the exact implementation SHA through the free GitHub workflow/preview path; avoid standard side-effecting build unless isolated and approved.
3. Execute this 8.5 checklist on real Android and supported browsers, including assistive technology and zoom/reduced-motion; attach exact evidence.
4. Resolve critical/high accessibility or truthfulness defects; rerun tests at exact final SHA.
5. Record qualified disposition, owner-visible unrun items and independent review before 8.6.

**Final disposition:** B2G-8.5 source precheck and manual validation packet COMPLETE WITH QUALIFICATIONS; real device/browser/accessibility execution NOT RUN; 8.5 NOT SEALED; B2G-8 NOT SEALED.
