# Senior Session 342 — B2G-8.0 first-pass existing PWA inventory (2026-12-08)

**Workstream:** M5 → B2 → B2G-8 → 8.0 existing implementation and claims inventory  
**Status:** IN PROGRESS — FIRST-PASS REPOSITORY INVENTORY RECORDED; NOT ACCEPTED / NOT SEALED  
**Scope:** Read-only GitHub source/tree inspection and documentation only  
**No implementation, build, test, deployment, billing or production action**

## 1. Starting repository state

- Repository: `eduapexia-hub/apexia`
- Branch: `senior/b2g73-integrated-design-2026-12-07`
- Starting HEAD for B2G-8.0 inspection: `c37d2006f00bd9226890c5a6a267d79bbbf85f62` (PR #18 head after Session 341 control updates).
- PR #18 remains OPEN / DRAFT / UNMERGED; no merge was performed.
- Recursive Git tree: 4,530 entries, `truncated=false`.
- App route inventory: 37 Next app route/page entry files (including dynamic routes and one JSON route).
- Existing planned sequence and gate definitions: `docs/b2g/B2G-7_TO_B2G-9_M5R0_SUBMILESTONE_BLUEPRINT_2026-12-06.md`, §5 (B2G-8.0–8.6).

## 2. Existing PWA implementation located

| Artifact | Current path | Blob SHA |
|---|---|---|
| Web app manifest | `public/manifest.json` | `9a63db483080c9d694cb0fab09864cd8628d803f` |
| Service worker | `public/sw.js` | `3cb1ad81d0d096dae32c0517cd534795de415e02` |
| PWA registration/install/offline UI | `components/PwaSetup.tsx` | `d1407166aa4feeddf8cc57a06402a350d3714dcb` |
| Push permission/subscription UI | `components/PushSetup.tsx` | `dac74674d8a0d0910fe33e5bc0f873223297124e` |
| Root integration | `app/layout.tsx` | `77a6e23d120d02ec8321f5b8c2543401775948d6` |
| Next export config | `next.config.ts` | `51e0561bfd13c0b2d03f2ae99c009a5937002587` |
| Build scripts | `package.json` | `549ae989f5a4dedbfe0bc80155a7325069570c7a` |

Manifest declares:
- name `Apexia — WB Govt Job Preparation`, short name `Apexia`;
- `start_url: /`, `display: standalone`;
- warm gold theme/background colors;
- icon declarations `/brand/icon-192.png` and `/brand/icon-512.png`, with the 512 icon marked `any maskable`.

Both icon paths exist in the tree. Recorded file sizes: 33,123 bytes (192 icon) and 166,469 bytes (512 icon). PNG dimensions, safe-zone/maskable artwork and rendered install appearance were not inspected in this pass.

Root layout declares the manifest, theme color, icon metadata, imports PwaSetup and PushSetup, and renders both globally. It also includes a Supabase preconnect/dns-prefetch. No PWA runtime behaviour was executed.

## 3. Service-worker source observations

The current worker:
- Uses fixed cache name `apexia-v253-2026-11-06-wave36-editorial`.
- Pre-caches a fixed core list including home, practice/tests/learn/current affairs/daily quiz/PYQ/exams/syllabus prototype/eligibility/notifications/onboarding/formulas, manifest and brand icons.
- During install, reads the cached `/syllabus-prototype` HTML, extracts same-origin hashed Next static JS/CSS paths and pre-caches them; installation fails if the page or assets are absent.
- On activation, deletes every cache except the current fixed cache and claims clients.
- Uses cache-first for `/bank/*` opened question-bank shards, and for `/_next/static/*`, `/brand/*` and `/manifest.json`.
- Uses network-first for all other same-origin GET requests, caching the response and falling back to the matching cached request or `/` when fetch rejects.
- Bypasses cross-origin requests and paths matching `/api`, `/admin` or `/auth`.
- Handles push notifications and notification clicks, navigating/focusing the target URL.

### Candidate risks / design questions (not yet adjudicated)

1. The page caching rule is broad: it is not limited to the declared CORE route list. Every same-origin GET outside the three excluded prefixes can enter the runtime cache. The exact route/data allowlist needs explicit review before any B2G-8.2 design acceptance.
2. `/login`, `/dashboard` and `/desk` are not excluded by the worker's current path regex. Dashboard source reads profile/progress/history/follows/mistakes from client-side student storage; desk redirects to admin. This does not by itself prove private server data is cached, but it makes route classification and static-shell vs user-data separation a mandatory review item.
3. Runtime page caching has no visible max-age/entry cap, freshness metadata, stale disclosure, status/content-type/cache-control validation, or quota/eviction recovery in the inspected worker.
4. A failed page fetch falls back to cached same-path content or the home page. No explicit offline-unavailable response or route-specific fallback is implemented in this worker.
5. `caches.open(...).then(cache.put...)` writes are not awaited in the fetch response path; cache-write failure handling was not evident.
6. `skipWaiting()` is called at install and activation deletes all older caches. No user-mediated update prompt or staged old/new cache migration is visible in the inspected worker.
7. The fixed cache identifier contains a November 2026 label. Whether it is current, whether deployment asset versions match, and whether old clients update safely were not tested.

These are source-review observations and candidate risks, not runtime exploit findings or final severity ratings.

## 4. PWA setup and user-facing claims

`components/PwaSetup.tsx`:
- registers `/sw.js` on mount and silently swallows registration errors;
- captures `beforeinstallprompt`, shows an install pill, calls `prompt()` and clears the deferred event after userChoice;
- stores dismissal in localStorage key `apexia-pwa-dismiss`;
- listens to online/offline events and shows a banner: “You are offline — saved Apexia pages & lessons still work!”

Candidate qualifications:
- Install fallback for browsers that do not fire `beforeinstallprompt` is not visible.
- No service-worker update lifecycle UI, waiting-worker state, update failure or refresh guidance is visible.
- Offline banner does not expose cache age or identify which pages were actually visited/cached; the wording may overstate availability because only core resources and successfully visited pages are cached.
- Banner has no explicit live-region/alert role in the inspected component.
- Registration failure is silent; no user-visible degraded state is present.

`components/PushSetup.tsx` is a separate globally mounted push-notification opt-in flow. It is permission-gated, uses a delayed prompt, localStorage dismissal and network POST/heartbeat calls. The service worker also handles push events. Push subscription/notification lifecycle is not the same as offline caching and must remain a separately identified concern in the 8.0 inventory.

## 5. Route and integration boundary

The recursive tree contains 37 Next app route/page entry files, including:
- public learning/exam/practice/test/current-affairs/PYQ/formula/eligibility pages;
- login, dashboard, onboarding and notifications;
- admin and desk routes;
- dynamic exam, test and lesson routes;
- one JSON route.

This is a route-file inventory, not a complete runtime route map or authentication classification. `app/layout.tsx` mounts PWA and push setup for the whole app. Route-by-route classification, dynamic path coverage, data sensitivity and server/client rendering boundaries remain to be mapped before 8.0 exit.

## 6. Build/runtime caution

`next.config.ts` sets `output: "export"`. The `package.json` build script invokes snapshot assertions, NUMBERS/performance checks, learning-topic index checks, `scripts/gen-syllabus-map.mjs`, `scripts/gen-bank-json.mjs`, Jobs skeleton generation, `next build`, and export assertions. Prior repository records identify generator/network/write hazards in this build path. No build or generator was run in this session; the standard build must not be used as a shortcut for PWA inspection without a separate safe disposable-root plan and explicit gate.

## 7. Existing upstream contracts

The B2G-7-to-9 blueprint §5 requires:
- 8.0 actual manifest/service-worker/cache/route/install/update inventory and current claims;
- 8.1 explicit offline resource scope, freshness, private-data exclusions and network-required actions;
- 8.2 versioned cache namespace, atomic update/rollback, integrity, quota/eviction, corrupt/partial cache, concurrent tabs, no-JS fallback and route allowlist;
- 8.3 reuse-first implementation only after inventory/contracts/security review and separate approvals;
- 8.4 deterministic offline/poor-network failure and recovery UX;
- 8.5 Android/browser install, airplane-mode, reconnect, storage, keyboard, screen-reader, contrast, 200% zoom and reduced-motion validation;
- 8.6 exact-SHA performance/integrity/regression and qualified close.

The existing B2G-1 offline source snapshot contract is explicitly a proposal and does not authorize database access, credentials, SQL, canonical data changes or production action. B2G-8 must also respect the B2G-5 offline-only boundary and B2G-6 documentary/manual evidence intake direction. No upstream contract was modified.

## 8. Tests and actions

- No Node tests, browser tests, Lighthouse, build, generator, install, service-worker registration, network/offline simulation, device check, GitHub Actions dispatch, deployment or DB action was run.
- No code or runtime files were modified.
- No production or billing action occurred.

## 9. B2G-8.0 first-pass disposition

**FIRST-PASS INVENTORY RECORDED — NOT COMPLETE / NOT ACCEPTED / NOT SEALED.**

Outstanding 8.0 inventory tasks:
1. Map all 37 route entries into public-static, user-local/personalized, authentication/admin, network-dependent and unknown classes.
2. Trace data sources and client/server rendering for routes and identify whether the worker can cache responses containing user-specific or sensitive data.
3. Inventory every asset/route in CORE against actual exported output and exact dynamic route generation; inspect HTTP status/cache headers only under a separately approved safe environment.
4. Inspect service-worker registration scope, update lifecycle, cache versioning, push interactions and deployment asset consistency.
5. Inspect actual PNG dimensions/maskable safe zone, installability criteria and browser-specific prompt/fallback behaviour.
6. Record explicit product claims and map each claim to verified behaviour or correction.
7. Prepare 8.0 gap/risk matrix and handoff to 8.1; do not implement in 8.0.

## 10. Next action

Continue read-only repository inspection for route/data classification and source-level cache safety. Then publish the complete 8.0 inventory and propose the 8.1 offline/freshness contract. Do not modify the service worker, manifest, PWA UI, cache policy or deployment until the applicable design/security gates and explicit approval are satisfied.
