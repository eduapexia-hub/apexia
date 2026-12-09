# Senior Session 377 — B2G-8.5 responsive status-stack remediation and exact CI (2026-12-09)

## Continuation / governing boundary
Continued outstanding B2G-8.5 work from Session 376 and re-read current PWA source/checklist and project control. Preserved B2G-8.4 SEALED WITH QUALIFICATIONS (D-B2G-028), B2G-8.5 IN PROGRESS / NOT SEALED, B2G-8 NOT SEALED, B2-F G-11 DEFERRED, M5 NOT ACCEPTED, M6 ineligible. No merge, production deployment, DB/schema/auth/RLS/secrets/billing or offline-cache feature action.

## Implementation: status banner layout
Changed `components/PwaSetup.tsx` to address the Session 376 source-derived stacking risk:
- Offline, registration-error, update-ready, update-failed and update-active notices are rendered inside one fixed, responsive vertical stack with spacing.
- Removed per-banner hard-coded 8/64/120px top offsets and individual horizontal transforms.
- Container observes actual content size with ResizeObserver and measures bounding-box height; it remeasures on resize, zoom/reflow changes that trigger layout, and state changes.
- Notices wrap against available viewport width and allow arbitrary long text to wrap.
- Container ignores pointer events except notice surfaces themselves, so the stack does not create an unnecessarily broad click-blocking overlay.
- Bottom install prompt now moves below the measured stack when status messages coexist, while retaining safe-area bottom inset. This is source-level behavior; browser proof remains pending.

## Regression coverage
Added ninth B2G-8.5 source-contract test for measured responsive stack, ResizeObserver/height measurement, vertical gap, pointer-event boundary and removal of fixed offsets. No test is claimed PASS until Actions completes.

## Workflow review and correction
Found existing workflow `.github/workflows/b2g85-installability.yml` PR trigger had the wrong base branch (B2G-8.4 AdminEditors feature branch). Corrected it to the actual B2G-8.5 PR base `senior/b2g85-device-accessibility-validation-2026-12-09`, so PR validation can trigger for this workstream. Push trigger remains scoped to the feature branch; read-only contents permission and concurrency preserved.

## CI status
New exact-head Actions run `48231321251` for commit `dffc36bab1f71d913bfae869a93b2036da72b440` observed PENDING at checkpoint; no job result available yet. It is NOT PASS yet. Prior exact candidate `e7b5b53f8c6a7900fc6d0724ec75482529a738e1` run `48158453887` remains successful but does not validate this new source change. Must wait for / retrieve this exact run's completed result before reporting source/build gate.

## Still outstanding
No interactive browser or device runtime available; actual Android installability/standalone launch, narrow/landscape/large-text/200% zoom/safe-area, focus/keyboard, TalkBack/desktop screen reader, rendered contrast, network/API failure/reconnect/retry/input preservation, storage/clear/reinstall, worker multi-tab lifecycle, push/deep-link and no-JS remain NOT RUN. The stack change is source remediation, not rendered acceptance. Validate simultaneous notices, install banner co-existence and focus obscuration on named device/browser and capture screenshots.

## Disposition / next
After exact Actions run completes, inspect failed logs and correct only reproducible issues, then exact-head rerun. If CI PASS, automated source/build gate can be marked PASS for this candidate only. B2G-8.5 remains IN PROGRESS / NOT SEALED until manual evidence or explicit owner-qualified acceptance. See Session 356 checklist. No self-seal.
