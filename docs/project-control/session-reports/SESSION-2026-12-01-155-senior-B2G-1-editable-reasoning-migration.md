# Senior Session 155 — editable reasoning lesson migration

**Date:** 2026-12-01  
**Role:** Sole Senior Developer  
**Starting PR head:** `43a26bcb7b4e128d98d717c436fa0dd8f3f7b5e4`  
**Implementation head:** `d1300889b61513fddc64a885f9b42c506036e40f`  
**PR #15:** OPEN / DRAFT / UNMERGED

## 1. Cloudflare failure diagnosis

The supplied Cloudflare Pages log for `43a26bc` did not report a Cloud credits, quota, or billing failure. Dependency installation completed; the Next.js 15.5.29 compile, type/lint checks, 1,300 static page generation, static export, R18 assertion and gallery gate passed. The build failed only at the final `apply-phase15-lesson-preservation.mjs` step, which invoked `assert-preserved-lesson-source.mjs`.

The fail-closed source lock rejected `components/PushSetup.tsx`. Its recorded SHA-256 matches the file at the lock's declared source commit `c9c2c89705231c5174e8da10f35bf5e9a7bbc2bb`; the current file has a different implementation. The preserved production root-layout bundle still uses the former `apexia-push-sub` local-storage endpoint heartbeat, while current source obtains the subscription from the service worker and sends its subscription object. This is a real source/render mismatch, not a hash bookkeeping error. The npm audit's 8 dependency advisories were not the build-stopping error.

## 2. Editable source coverage audit

The preservation manifest records 88 HTML pages and 243 total historical HTML/RSC/static assets. All 88 page URLs are already represented by editable Next.js routes:

- One reasoning subject landing page: `/learn/reasoning.html`.
- One original seed lesson: `/learn/reasoning/number-series/number-series-basics.html`.
- 86 reasoning-universe lesson pages. All 86 match the current `reasoningUniverse.ts` generated route slugs; 85 also have dedicated `deepLessonsReasoning1.ts` entries. The remaining shadow/clock/facing lesson is generated from the reasoning-universe tuple and uses the generic editable lesson renderer.

The existing dynamic lesson route's `generateStaticParams()` draws from `subjectsFull`, which includes `reasoningUniverseChapters()`. No lesson text or canonical lesson data needed to be reconstructed from HTML.

## 3. Implemented migration

Commit `97aceb8d489f2364c94d786360ac01b727458be2` (then path-safety correction `d1300889b61513fddc64a885f9b42c506036e40f`) changes only the lesson rendering/build path:

- The production build no longer runs the frozen artifact overlay. It runs `scripts/assert-editable-reasoning-export.mjs` after `next build` and the existing R18 gate.
- The new assertion checks all 88 exported HTML routes exist; each generated page's `<main>` markup matches the archived production baseline exactly; each reasoning page uses the source-owned mobile header treatment; each page references a current root-layout bundle that exists in `out`; and the archived root-layout chunk is not referenced.
- The former narrow-screen header fix is now editable source: optional `mobileWrap` on `components/Header.tsx`, enabled only for reasoning subject/lesson pages, plus the equivalent 480px CSS rule in `app/globals.css`.
- `scripts/apply-phase15-lesson-preservation.mjs` is retired and now fails safely if invoked. `preserved-production/site`, its manifest and source lock remain untouched as read-only historical comparison evidence. No archived HTML, RSC sidecars or old chunks are copied into `out`.

## 4. Validation and preview status

- Repository source mapping: **PASS** — 88/88 manifest URLs map to editable route generation.
- New assertion script syntax check (`node --check`): **PASS** in an isolated local Node check.
- New assertion script 88-route fixture test: **PASS** — all pages, main-content comparisons, current layout asset references and mobile CSS checks passed.
- Full application build against the actual repository: **PENDING**.
- Cloudflare Pages preview: the latest returned bot comment reports **BUILD FAILED** for application implementation commit `d1300889b61513fddc64a885f9b42c506036e40f`. Current PR head `ea231ceda232481a79214c192534003d2a26116e` differs only by seven project-control paths; no application/test path changed after d130, so the failed build applies to the current application tree. The exact dashboard log is not accessible through the current connection. Log link: `https://dash.cloudflare.com/?to=/57b2e9329664cf6704da924f0d6eca8c/pages/view/apexiawb/1423c08b-0917-47d0-9d52-4c427667c13b`. No preview success is claimed.
- GitHub combined status checks: none returned. PR-triggered GitHub Actions workflow runs: none returned. Submitted independent PR reviews: none returned.

The fixture test is not a substitute for the actual Next.js build or exact-head Cloudflare preview. If the actual assertion detects any content mismatch, the migration must stop and the affected source page must be reconciled; do not weaken or bypass the assertion.

## 5. Scope, safety and verdict

No lesson text, canonical Jobs JSON/CSV, database, Supabase, production environment, secrets, billing configuration, or deployment target was changed. No GitHub Actions workflow was triggered. The Cloudflare PR preview build is an automated preview check, not a production deployment. PR #15 remains OPEN / DRAFT / UNMERGED.

All prior B2G-1 data/evidence warnings and acceptance gates remain open: six substantive validator warnings, 238 withheld post_department relationships, zero vacancy_post edges, unresolved vacancy/post candidates and attachments, snapshot atomicity/provenance, rollback/recovery, external consumer inventory, independent review and owner acceptance.

**B2G-1: IN PROGRESS / NOT ACCEPTED / NOT SEALED.**  
**B2G-2: BLOCKED.**  
**B2F G-11: DEFERRED / OPEN / NOT SEALED.**  
**M5: NOT ACCEPTED.**

## 6. Next actions

1. Inspect the Cloudflare log/result for exact head `d1300889b61513fddc64a885f9b42c506036e40f`.
2. If build fails, diagnose the exact first failing assertion and correct source only; never reintroduce frozen artifact copying or weaken the content comparison.
3. If build passes, record exact preview success and verify all 88 source-generated URLs plus responsive header treatment.
4. Continue the outstanding B2G-1 evidence, snapshot, consumer, rollback, independent-review and owner-acceptance gates. Do not seal B2G-1 based solely on this build fix.
