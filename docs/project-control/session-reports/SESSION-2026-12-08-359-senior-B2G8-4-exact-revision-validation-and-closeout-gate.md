# Senior Session 359 — B2G-8.4 exact-revision validation and closeout gate

**Date:** 2026-12-08  
**Workstream:** M5 / B2G-G / B2G-8.4  
**Status:** IN PROGRESS — FOCUSED TESTS + TYPECHECK + PRODUCTION BUILD PASS; NOT SEALED  
**Branch:** `senior/b2g84-network-status-live-region-2026-12-08`  
**Exact tested HEAD:** `3178e68ad9be74158419083d721540b61eec22b2`  
**PR:** #23 OPEN / DRAFT / UNMERGED; base is Session 356 branch `senior/b2g85-device-accessibility-validation-2026-12-08`

## 1. Validation workflow added

Added `.github/workflows/b2g84-network-ux.yml` to run on PR/push/dispatch with locked dependency install, focused B2G-8.4 tests, TypeScript no-emit check and repository production build. Workflow uses read-only contents permission and no secrets, paid services, deployment or DB operations.

## 2. Exact-head validation evidence

GitHub Actions workflow run: [48114157476](https://github.com/eduapexia-hub/apexia/actions/runs/48114157476), run number 6, event `pull_request`, tested head SHA `3178e68ad9be74158419083d721540b61eec22b2`.

- `npm ci`: PASS.
- `npm run test:b2g84-network-ux`: PASS, 9/9.
- `npx tsc --noEmit`: PASS.
- `npm run build`: PASS.
- Workflow run conclusion: SUCCESS; all seven job steps completed successfully.
- The tested code SHA `3178e68` is six commits behind current branch HEAD `c19d0a1`; compare confirms all six later commits are documentation-only. No application/workflow/test source changed after the tested SHA.
- A prior run at SHA `78b4345d819fc7d80d42cb6c4e236862711fede8` failed 8/9 because the syllabus test expected nonexistent hard-coded setters (`setPrimary(1)`, etc.). This was a test defect. Replaced it with assertions that check actual useState-controlled selections, retry-effect dependency, absence of selection/filter resets in that effect, and explicit retry action. The corrected exact-head run passes 9/9.
- No browser, Android, screen-reader, keyboard, 200% zoom/reflow, reduced-motion, offline/reconnect or performance validation was performed.

## 3. Scope still blocking 8.4 seal

The governing contract `docs/b2g/B2G-8.4_OFFLINE_POOR_NETWORK_AND_LIFECYCLE_UX_CONTRACT_SESSION355_2026-12-08.md` includes a broader request-state and lifecycle acceptance scope than the first implementation slice. The following remain incomplete:

1. `DbLearnLibrary`, `DbPyqList`, `DbTestsSection`, `DbCurrentAffairs` and `DbExamExtras` still have catch-and-hide behavior in at least some request paths; shared `fetchDbQuestions`, `fetchDbLearnTree` and `fetchExamHubData` helpers swallow errors. Preserve legacy seed/fallback behavior; introduce strict contracts only after auditing all consumers.
2. `LiveStrips.tsx` notice/exam database reads catch errors silently; empty and unavailable remain indistinguishable.
3. `LearnJourney.tsx` exposes a status but has no user-initiated retry.
4. `LiveBoard.tsx` falls back to SYSTEM_ITEMS after live DB/feed failure without a clear distinction between live success and fallback; its 60-second sessionStorage is not an offline cache.
5. Onboarding local profile save vs remote sync failure and push subscription/heartbeat failure need truthful, operation-specific status; do not conflate push with page connectivity.
6. Service-worker update lifecycle UX (actual waiting-worker detection, update-ready prompt, activation failure handling, multi-tab behavior and safe reload) is not implemented. Do not add skipWaiting/client claim or cache reads/writes.
7. The nested child/form and mutation/retry inventory remains incomplete. Existing source assertions do not replace component-level behavior tests.
8. Native Bengali/Hindi copy review and all manual 8.5 device/browser/accessibility gates remain outstanding.

## 4. Safety and disposition

No PR merge, production deployment, Cloudflare control, worker/cache behavior, new persistence, DB/Supabase schema/RLS/auth, push secrets, billing or paid service changes. Worker remains network-only and B2-F G-11 remains deferred.

**B2G-8.4 NOT SEALED.** Focused static tests and TypeScript pass on exact SHA `3178e68ad9be74158419083d721540b61eec22b2`; production build passed. Broader contract requirements above are not implemented/validated. PR #23 remains draft/unmerged. B2G-8 overall NOT SEALED; M5 NOT ACCEPTED; M6 ineligible.

## 5. Next steps

1. Retrieve final result/logs for workflow run 48114157476. If build fails, fix the specific cause and rerun on a new exact SHA.
2. Implement explicit unavailable/empty/retry handling for the remaining shared live data components using strict helper paths that preserve existing non-8.4 consumers.
3. Add LearnJourney retry and LiveBoard fallback provenance; keep sessionStorage distinct from Cache Storage.
4. Review onboarding and push statuses separately from connectivity.
5. Implement only safe, browser-confirmed service-worker waiting/update UX; do not force activation or enable cache.
6. Expand deterministic tests, run exact-head tests/typecheck/build, then prepare a separate manual validation matrix. Only after all 8.4 acceptance cases pass should PR #23 be marked ready and merged into the 8.5 work branch under the relay's merge gate.
