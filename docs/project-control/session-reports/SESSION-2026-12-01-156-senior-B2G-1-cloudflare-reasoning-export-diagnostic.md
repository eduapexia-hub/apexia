# Senior Session 156 — Cloudflare reasoning export parity diagnosis

**Date:** 2026-12-01  
**Role:** Sole Senior Developer  
**Starting PR head:** `e8051f712fae78fb3f33bfb20b5d51d67f8cf6b4`  
**Latest diagnostic head:** `b6159d7964e489567a5eab0fe3a38f960e14febb`  
**PR #15:** OPEN / DRAFT / UNMERGED

## 1. Exact Cloudflare result

Owner supplied the Cloudflare Pages log for `e8051f7`. Dependency installation completed (npm reported 8 advisories: 1 moderate, 7 high); Next.js 15.5.29 compiled, lint/type checks passed, all 1,300 static pages generated and exported, R18 passed, and the gallery gate passed. The build failed only in `scripts/assert-editable-reasoning-export.mjs` for `/learn/reasoning.html`.

The enhanced assertion reported:
- Archived first `<main>`: 81,760 characters.
- Generated first `<main>`: 360 characters.
- First difference at character 13.
- Generated first `<main>` begins with the gold spinner and “Loading…” shell.

This is not a Cloudflare infrastructure, quota, billing, dependency-install or Next.js compile failure. The npm audit advisories were not the build-stopping error.

## 2. Source-level finding

Inspected `app/loading.tsx` at the exact candidate. It returns the exact 360-character-style `<main aria-busy="true">` loading shell reported by Cloudflare. The assertion helper `mainMarkup()` currently selects the **first** `<main>` in the generated HTML.

Therefore, the log establishes that the first main is the global loading fallback; it does **not yet establish** whether the actual 81,760-character page main is absent from the complete generated HTML or appears later after the streamed fallback. Do not change the application route or weaken parity based on the first-main excerpt alone.

The editable route `app/learn/[subject]/page.tsx` is a server component with `generateStaticParams()`; it renders the reasoning subject content and uses the source-owned mobile header. No source content or route was changed in this session.

## 3. Diagnostic-only implementation

Commit `b6159d7964e489567a5eab0fe3a38f960e14febb` changes only `scripts/assert-editable-reasoning-export.mjs`. It retains the exact content-equality requirement and adds failure diagnostics:
- complete generated document length;
- count and lengths of all rendered `<main>` elements;
- whether the archived main occurs verbatim anywhere in the full generated document;
- opening snippets for all generated main elements;
- existing first-difference context.

This is diagnostic instrumentation only. It does not bypass, relax or mark the parity gate passed. It changes no app content, lesson data, archived baseline, canonical Jobs data, production or database state.

## 4. Preview and validation status

Cloudflare bot comment for `e8051f7` reports **BUILD FAILED**. The new diagnostic commit `b6159d7` is the verified current PR head; at the time of this report no Cloudflare bot result for it was returned. GitHub combined status contains no reported status checks. No GitHub Actions run was initiated. No local full Next.js build is claimed.

Next action: wait for the Cloudflare preview on exact head `b6159d7964e489567a5eab0fe3a38f960e14febb` and inspect the expanded diagnostic. If the full document contains the exact archived main as a later main element, correct the assertion to identify the rendered content main while retaining byte-exact equality. If the full document does not contain it, trace the route's static rendering/suspense behavior and fix the application source. Do not infer which case applies until the full-document diagnostic is available.

## 5. Scope, safety and acceptance

PR #15 remains OPEN / DRAFT / UNMERGED. Strict zero-cost boundary preserved. No production deployment, database/Supabase operation, secret change, billing change, GitHub Actions run, merge, or canonical data edit occurred.

All prior B2G-1 data/evidence, snapshot, consumer, rollback/recovery, independent review and owner-acceptance gates remain open. B2G-1 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**; B2G-2 **BLOCKED**; B2F G-11 **DEFERRED / OPEN / NOT SEALED**; M5 **NOT ACCEPTED**.
