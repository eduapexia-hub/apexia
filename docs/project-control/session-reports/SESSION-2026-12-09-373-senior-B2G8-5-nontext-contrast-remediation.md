# Senior Session 373 — B2G-8.5 non-text contrast remediation and exact-head revalidation

Date: 2026-12-09 (UTC; repository Actions timestamps are UTC)  
Role: Sole Senior Developer  
Workstream: M5 / B2 / B2G-8.5 installability, responsive layout and accessibility  
Branch: `senior/b2g85-device-accessibility-validation-2026-12-09`  
Starting verified PR head: `e6bb9b4f2bd4618c4ab24c2e79fa302297965688`  
Ending verified PR head: `e7b5b53f8c6a7900fc6d0724ec75482529a738e1`  
PR: [#25](https://github.com/eduapexia-hub/apexia/pull/25), OPEN / DRAFT / UNMERGED; base `senior/b2g84-admineditors-audit-2026-12-08` at `255d09780ff285404044be582b65e4f28a2d97c4`.

## 1. Recovery and governing boundaries

Read Library `ApexJobMasterGPT.md`, current PR #25, Session 372 report, archive README, current state, blockers, acceptance gates, work register and the Session 356 manual validation checklist. Re-fetched exact branch source, source tests, workflow and global CSS from GitHub.

Preserved:
- B2G-8.4: SEALED WITH QUALIFICATIONS under D-B2G-028.
- B2G-8.5: IN PROGRESS / NOT SEALED.
- B2G-8 overall: NOT SEALED.
- B2-F G-11: DEFERRED.
- M5: NOT ACCEPTED; M6 ineligible.
- No merge, deployment, production, database/schema/auth/RLS, secrets, billing or paid-service action.

## 2. Independent contrast review

Recomputed WCAG relative-luminance ratios from the fetched source colors. Session 372's text-contrast correction is sound at source level: Install foreground `#654000` against gradient stop `#FFB300` is approximately 5.12:1; parent text `#6D4C00` against `#FFC400` is approximately 4.90:1.

Found a separate non-text contrast weakness:
- Previous install-button border `#B28700` against darkest button stop `#FFB300`: approximately 1.84:1.
- Previous dismiss-control border `#B28700` against parent panel `#FFC400`: approximately 2.07:1.
These are below the 3:1 non-text contrast target where the boundary is needed to identify the control.

Changed both the 2px Install border and 1px Dismiss border to `#654000`.
- New border against `#FFB300`: approximately 5.12:1.
- New border against `#FFC400`: approximately 5.75:1.
- Existing global focus outline token `#B45309` against panel `#FFC400`: approximately 3.14:1 by source-color calculation.

These are source-color calculations, not rendered browser measurements. Actual composited gradient, browser rendering, focus visibility and surrounding-page behavior remain subject to manual verification.

## 3. Changes committed

1. `810a68b48f286efaf51755aab778ea262635cf7c` — `components/PwaSetup.tsx`: darken Install and Dismiss control borders to `#654000`.
2. `eb825281bd77d311ea9ab18d7f230373ebf8febf` — `tests/b2g85/installability-accessibility-source.test.mjs`: update Install contrast expectation and add a regression for both control borders.
3. `e7b5b53f8c6a7900fc6d0724ec75482529a738e1` — correct formatting in the new regression test after fetching the committed file back and detecting literal escaped newline characters before relying on CI.

Exact fetched-back test file now contains eight source-contract tests. No package, lockfile or workflow change was required. The change is limited to the two controls and their source regression coverage.

## 4. Exact-head automated revalidation

- Intermediate run [48158387324](https://github.com/eduapexia-hub/apexia/actions/runs/48158387324), SHA `eb825281...`: CANCELLED after the test formatting correction superseded that commit. Do not use as acceptance evidence.
- Current exact-head run [48158453887](https://github.com/eduapexia-hub/apexia/actions/runs/48158453887), SHA `e7b5b53f8c6a7900fc6d0724ec75482529a738e1`: IN PROGRESS at this report checkpoint.
  - Dependency installation: PASS.
  - B2G-8.5 source suite (eight tests): PASS.
  - Inherited B2G-8.4 network UX: PASS.
  - Inherited B2G-8.4 AdminEditors safety: PASS.
  - TypeScript: RUNNING / NOT YET VERIFIED.
  - Production build and repository assertions: NOT YET RUN / NOT YET VERIFIED.
- Earlier run [48155821333](https://github.com/eduapexia-hub/apexia/actions/runs/48155821333), exact SHA `7a57d672c09c653b485a71c394f6ea0590855c56`: SUCCESS, including 7/7 prior 8.5 tests, network 28/28, AdminEditors 16/16, TypeScript, production build, 1,300 pages and repository assertions. This validates the prior candidate, not the new border change.

The current PR head is `e7b5b53f8c6a7900fc6d0724ec75482529a738e1`. No claim is made that the current run's TypeScript/build steps have passed until the run completes.

## 5. Manual/runtime gates still open

No browser/device runtime was available to this session. The Session 356 checklist remains authoritative. All of the following remain NOT RUN:
- Android/browser install prompt, standalone launch, maskable icon safe-area and reopen/update.
- Narrow portrait, landscape, enlarged text, 200% zoom, safe-area, reflow and overlap.
- Keyboard order, visible focus, activation and focus obscuration.
- TalkBack and desktop screen-reader announcement/frequency.
- Rendered/computed text and non-text contrast.
- Airplane mode, online-but-origin/API-failure, reconnect and retry/input preservation.
- Storage pressure, clear-data/reinstall, service-worker waiting/activation/multi-tab lifecycle.
- Push/deep-link and no-JavaScript route checks.

The service worker remains network-only. No Cache Storage or offline-content promise was enabled. No junior task or independent second-person review was performed.

## 6. Exact next action

1. Poll Actions run `48158453887` on exact SHA `e7b5b53f8c6a7900fc6d0724ec75482529a738e1` until completed; inspect every step. If TypeScript/build fails, fix only the evidenced defect and re-run the latest exact head.
2. Verify PR #25's current head and compare against the successful candidate; preserve the draft/unmerged PR.
3. Obtain reproducible manual evidence against the exact resulting application SHA using named Android/browser/OS and desktop browser/screen-reader combinations. Do not infer device acceptance from source assertions or Actions.
4. Keep B2G-8.5 IN PROGRESS / NOT SEALED until manual evidence is reviewed or the owner explicitly accepts a documented qualified disposition.

## Final exact-head Actions result and relay verification

Run [48158453887](https://github.com/eduapexia-hub/apexia/actions/runs/48158453887) completed **SUCCESS** on exact application candidate `e7b5b53f8c6a7900fc6d0724ec75482529a738e1`. The job and all steps succeeded: locked dependency installation; B2G-8.5 source suite (eight tests); inherited B2G-8.4 network UX; inherited AdminEditors safety; TypeScript validation; production build and repository assertions. The cancelled intermediate run 48158387324 on `eb82528...` is not acceptance evidence.

At final relay verification PR #25 remains OPEN / DRAFT / UNMERGED at head `4432875a631a8f1c1e2153e8a55b44de25772029`. GitHub compare from tested application candidate `e7b5b53...` reports six commits ahead, with changes limited to project-control/session-report documents; no application source, tests, package manifest/lockfile or workflow changed after the successful run. Run 48158453887 therefore remains exact application-candidate evidence for the current PR head.

**Automated source/build gate: PASS at exact application candidate.** This does not establish rendered accessibility or device installability. All manual/device/network/storage/push/no-JS items in the Session 356 checklist remain NOT RUN. B2G-8.5 remains IN PROGRESS / NOT SEALED. No merge or deployment was performed.
