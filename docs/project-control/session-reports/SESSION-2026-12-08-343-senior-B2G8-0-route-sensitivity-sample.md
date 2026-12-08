# Senior Session 343 — B2G-8.0 route sensitivity source-sample review (2026-12-08)

**Workstream:** B2G-8.0 existing PWA implementation and claims inventory  
**Status:** PARTIAL ROUTE SOURCE REVIEW — 8.0 NOT COMPLETE / NOT SEALED  
**Scope:** Read-only source inspection of representative public, personalized, auth/admin and dynamic routes  
**No implementation, test, build, runtime, deployment or production action**

## 1. Starting point

Continues Session 342's PWA inventory. Repository `eduapexia-hub/apexia`; branch `senior/b2g73-integrated-design-2026-12-07`; Session 342 checkpoint `e49ccae10134c6dc8cbc61b71d3ea8f9ba387fd5`. PR #18 remains OPEN / DRAFT / UNMERGED.

## 2. Inspected route sources

| Route source | Blob SHA | Source-level observation | Cache classification |
|---|---|---|---|
| `app/login/page.tsx` | `c7cbcee06783fc34af4c0f212522d2459761a887` | Client component; imports Supabase and student profile save function | Auth/personalized; exclude from offline runtime response caching pending explicit static-shell proof |
| `app/onboarding/page.tsx` | `bd386f1523e5ed432e03490ab2754b6af04f0b41` | Server wrapper renders OnboardingWizard; wizard implementation not yet inspected | Unknown/personalized flow; inspect child component |
| `app/notifications/page.tsx` | `dfef3d1c0dab606958492a5d762f3d369667c1d8` | Client component; static notice boards plus DbPublishedNotices component | Mixed static/dynamic; inspect live component and response/data boundary |
| `app/exams/[slug]/page.tsx` | `83594fec6d1631c1069377c60e9fad76c40b9f1c` | Server page uses local exam data and DbExamExtras component | Mixed static/dynamic; inspect component and exact rendered response |
| `app/tests/[slug]/page.tsx` | `cf2350212b4e7da30a73626ab2ed9e2515a0ff18` | Server route wraps TestPlayer client component | Public shell + client interaction candidate; inspect progress persistence and network calls |
| `app/learn/[subject]/[chapter]/[lesson]/page.tsx` | `a6aa2357efb57de9a60683589f7bc57d145ae8be` | Server page uses local lesson catalogue and Practice component | Public content with client interaction; inspect persistence/network boundaries |
| `app/practice/page.tsx` | `f1e2b0bdebfefc0343581acace38823f753f3350` | Client component imports bank manifest/shard/sampler fetch functions | Mixed static shell + network-loaded bank shards; worker caches opened `/bank/*` GET slices |
| `app/syllabus-prototype/page.tsx` | `5e617528463e647e2e2af360ef386938f1f21a76` | Client component contains fetch calls | Dynamic client route; exact endpoints/data sensitivity and offline fallback require inspection |
| `app/dashboard/page.tsx` | `1a8fc5b43a122d0c9e7d3cd18bee25da9b665246` | Reads profile, streak, lesson progress, test history, follows and mistakes from student storage | Personalized/local user data; do not cache user-specific rendered response or persistence payload |
| `app/admin/page.tsx` | `c653480c0621a9885d6f429e1cc4b5f676319f23` | OwnerGate; localStorage PIN and sessionStorage unlock; dynamic admin editors/live bridge | Admin/private; current worker excludes `/admin` path but verify redirects, assets and child routes |
| `app/desk/page.tsx` | `fbb30d0654a8684cc48c5b40e7f63e361dc334d6` | Client redirect to `/admin`; intentionally not linked in public UI | Owner shortcut; not excluded by current service-worker path regex; inspect redirect/cache behaviour and likely exclude |

## 3. Route-cache implications

The current worker bypasses `/api`, `/admin` and `/auth` path prefixes only. It does not explicitly bypass `/login`, `/dashboard`, `/desk` or `/onboarding`. The route sample shows a mix of auth, owner-only, local-personalized, static public and live-data surfaces.

This is not proof that the browser cache currently contains private server-side data. Several pages hydrate personal state client-side from local storage, and admin gating is client-side. However, a broad same-origin GET cache is not an acceptable substitute for an explicit route and response eligibility contract. The route-level server/client boundary, redirect handling, dynamic API calls and actual response bodies must be reviewed before selecting any cache allowlist.

## 4. Priority follow-up

1. Inspect OnboardingWizard, TestPlayer, Practice, DbPublishedNotices, DbExamExtras, OwnerGate, student storage and bank client to determine persistence/network boundaries.
2. Complete the source read for all 37 app route/page entry files; mark uninspected routes explicitly rather than inferring from names.
3. Define cache eligibility at response/data level, not merely URL prefix. Exclude authentication, owner/admin, personal profile/progress and mutable user-specific payloads.
4. Inspect service-worker redirects, HTTP response status/content-type/cache-control handling, request credentials, update lifecycle and cache-write failure behaviour.
5. Keep 8.0 read-only; 8.1 contract and 8.2 security/cache design precede implementation.

## 5. Result

Representative route sensitivity inspection is PARTIAL. It reinforces the need for explicit allowlisting and data-sensitivity review. B2G-8.0 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. No files were changed other than project-control documentation/reporting. No tests, builds, network requests, browser/device/offline simulations, Actions, DB, deployment or billing operations occurred.
