# Apexia Jobs — Senior Session 355

**Date:** 2026-12-08  
**Task:** B2G-8.4 — offline/poor-network and lifecycle UX source inventory and contract  
**Role:** Sole Senior — project controller, architect and reviewer  
**Repository:** eduapexia-hub/apexia  
**Branch:** senior/b2g84-offline-lifecycle-ux-2026-12-08  
**Starting SHA:** 84afba456d307809edb77d96f62ff8af0dcfb2de  
**Parent:** PR #20 branch senior/b2g83-cache-safety-baseline-2026-12-08  
**Scope:** Read-only source inspection and UX contract documentation; no application implementation

## 1. Context and authority

Continued from Session 354 and the published B2G-7-to-9 blueprint. B2G-8.3 safety interlock is CLOSED WITH QUALIFICATIONS — OWNER ACCEPTED; offline-cache delivery is NOT COMPLETE / NOT SEALED. Cache Storage reads/writes remain disabled. B2G-8.4 is the next planned workstream: offline/poor-network states and lifecycle UX.

## 2. Source inspected

At branch start SHA 84afba456d307809edb77d96f62ff8af0dcfb2de:
- public/sw.js — blob f3884875244cd4ba56a4869c7f59fe63d2e0bab3
- components/PwaSetup.tsx — blob e04fa127e780cb94740d0310e5c07cb5284d2ecd
- components/PushSetup.tsx — blob dac74674d8a0d0910fe33e5bc0f873223297124e
- app/layout.tsx — blob 77a6e23d120d02ec8321f5b8c2543401775948d6
- app/not-found.tsx — blob bc02b649007ed76b2b01300435186300d38269b7
- B2G-8.1 offline/freshness contract and B2G-8.2 security/update design.
- Components directory listing (40 files) and full repository tree (4,555 paths); no dedicated reusable offline/retry/network component was found by filename. app/error.tsx and app/global-error.tsx are absent at this tree.

## 3. Findings

1. PwaSetup uses navigator.onLine and online/offline browser events; online does not prove origin/API/Supabase reachability.
2. Current passive offline notice is a fixed div without explicit role=status/aria-live/aria-atomic.
3. PwaSetup registers the service worker but does not handle updatefound, waiting, controllerchange, registration.update, update-ready UI or rollback.
4. Current worker has no fetch handler and no Cache Storage reads/writes. Cache-dependent states (saved, stale, partial, expired, corrupt, quota recovery) are not active product states.
5. not-found is a generic navigation fallback, not a network failure/retry screen. app-level error boundary files are absent; local route behavior remains to be inventoried.
6. Push subscription/heartbeat are network POSTs and remain a separate feature from offline page availability.
7. B2G-8.1 contract remains binding: no private/account/admin/personal/Supabase/live data caching; no stale fallback for official notices/deadlines/current affairs/live boards/database responses; no local student state migration.

## 4. Deliverable

Published B2G-8.4 UX contract with:
- state/transition matrix for first visit offline, offline after load, browser-online-but-service-unreachable, search/detail failure, retry, update available/failure, no-JS, device-local input and push;
- explicit NOT APPLICABLE/NOT IMPLEMENTED handling for cache states while worker remains network-only;
- truthful copy recommendations and status announcement/focus/input-preservation requirements;
- lifecycle rules against forced activation, unsafe reload and unsupported rollback claims;
- deterministic test matrix for a later separately authorized implementation.

## 5. Limitations and acceptance

This is source inventory/design only. Route-level component retry/loading/empty-state inventory is incomplete; Bengali/Hindi copy needs native-language review; no code, test, build, Actions, browser, Android, accessibility, performance or runtime validation was performed. No Cache Storage, keys/secrets, database/auth, production, deployment, billing or paid service was changed.

**B2G-8.4: DESIGN BASELINE COMPLETE WITH QUALIFICATIONS — NOT IMPLEMENTED.** B2G-8.5 device/accessibility and B2G-8.6 performance/regression/qualified close remain downstream. B2G-8 overall remains IN PROGRESS / NOT SEALED. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

## 6. Next action

Complete route/component-level retry and input-preservation inventory against the exact current source, then prepare an implementation packet and tests. Do not add cache reads/writes or promise offline content. Any cache-enabling scope requires separate security/owner approval.


## 7. Publication addendum

Created draft PR #21: https://github.com/eduapexia-hub/apexia/pull/21. It targets PR #20's B2G-8.3 branch as its base, preserving the intended stacked sequence. At PR creation, head SHA was 07618a8e433681dc03538ed06fee51d6cb6b9347; PR #21 is OPEN / DRAFT / UNMERGED. GitHub reported mergeable=false at creation, which is not treated as a defect or a merge request because the base PR #20 remains open. The PR contains the B2G-8.4 contract, Session 355 report and project-control synchronization only. No application code changed.


## 8. Focused shared-component failure/retry audit addendum

Inspected LiveBoard, DbPublic, LiveStrips, LearnJourney, BlueprintInspector and OnboardingWizard at the exact branch source. Findings and blob SHAs are recorded in the B2G-8.4 UX contract §8. Important risks:
- LiveBoard uses a 60-second sessionStorage entry (not SW Cache Storage); when live DB/feed requests fail it sets dbItems=[] and still merges SYSTEM_ITEMS. The UI must distinguish static/system fallback from fresh live feed data.
- DbPublic and LiveStrips silently swallow several database read errors and render nothing, conflating unavailable with genuinely empty/no published content.
- LearnJourney surfaces a role=status error and preserves device-local progress, but has no retry button.
- BlueprintInspector shows loading/error but no retry.
- OnboardingWizard treats remote profile sync as best-effort while local profile is retained; future UX must distinguish local save from remote sync.
- PushSetup network failures are separate from page connectivity and must not imply subscription success.

This is a focused shared-component pass, not exhaustive route-level coverage. It improves the 8.4 contract/test matrix; implementation and exact route inventory remain open.


## 9. Route-entry and request-failure inventory addendum

Enumerated all 37 current Next.js route page entry points and inspected the high-risk network-dependent route/page surfaces. The B2G-8.4 contract §9 records the route-group matrix and exact acceptance cases. Key findings:
- /exams/live and /tests/live map request rejection to “missing/unpublished” with no retry.
- /daily-quiz maps sampler failure to an empty array and renders Practice without a distinct error/retry state.
- /practice has an explicit retry control but its error copy says offline availability depends on device cache, which conflicts with the current network-only service-worker guarantee.
- /resources' DbResources fetch has no catch and renders nothing for empty rows.
- /syllabus-prototype has an error state but no retry.
- Home/daily/calendar LiveBoard fallback, and the mixed seed/live surfaces described in §8, need explicit source freshness/failure distinction.

37/37 route entry files have been enumerated; nested child/form retry semantics and all route-specific empty/error states remain open. No application code or tests changed/run.
