# Senior Session 206 — B2G-2.4 shared layout and navigation

**Date:** 2026-12-02  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Session start:** `167bbe3c40d97ac2518abc43e41d098de42bac26` (Session 205 control head)  
**Layout source-validation candidate:** `ae171d7c3bfb4d10648f50d662ea5dbc78fd7552`  
**Contract/report head:** `66e92fedf1ba2be3d1ed0573af74212afaabca1f`  
**PR #15:** OPEN / DRAFT / UNMERGED.

## 1. Scope and outcome

Completed B2G-2.4 shared Jobs page shell, navigation and responsive source normalization. The existing static generator's single `layout(...)` function remains the source of truth. No Next/React navigation migration, no hamburger dependency and no new runtime package.

**B2G-2.4 COMPLETE WITH VALIDATION QUALIFICATION.** Source and representative generated-route checks pass. Node execution and real-device/browser overflow validation were not performed in this remote-only session. The generated public HTML/CSS remains unchanged until B2G-2.7.

## 2. Findings and implementation

### Shared shell

- All in-scope static Jobs pages use `app/jobs/_gen/build.mjs` `layout(...)`.
- The shell has a skip link to `#main`, a common header, labelled Jobs section navigation, main content, optional breadcrumbs and a shared footer.
- **Semantic correction:** the site footer was nested inside `<main>`, preventing it from acting as the page-level contentinfo landmark. The source template now closes `</main>` before rendering `<footer class="jb-foot">`.
- Footer contents now use an inner `.jb-wrap`, keeping the same 1120px container and gutter while allowing the footer border to span the page.
- Home brand now receives `aria-current="page"` on `/jobs/`; footer links (Jobs home, Departments when published, Registers, Downloads and About) receive current-page state for their matching route.
- Downloads and About layout calls now pass their current route explicitly.
- Breadcrumb structure remains labelled `Breadcrumb`, with the last plain-text list item marked `aria-current="page"`.

### Mobile navigation and layout

- Header wrapper, nav, breadcrumb list and footer nav remain flex-wrapping.
- Below 560px, the section nav becomes a full-width row beneath the brand; links distribute and wrap naturally.
- Navigation remains visible without JavaScript. No hamburger/menu toggle is added because the six destinations fit across wrapped rows and the static/no-JS contract is preferable.
- Header/nav/footer/breadcrumb touch targets continue to use `--tap: 44px`.
- Header and shelf switcher remain normal-flow; no sticky/fixed/scroll-linked behavior (AD-M2B-9).
- Active brand/footer links use the gold underline treatment.

## 3. Source-level validation

At candidate SHA `ae171d7c3bfb4d10648f50d662ea5dbc78fd7552`, source checks passed:
- Footer is after `</main>` and before `</body>`.
- Header, six nav destinations, skip target, main and footer landmarks are present.
- Home and footer current-page logic is present; Downloads/About call sites supply current routes.
- Representative committed home/sites/exams/posts/notices/registers pages contain all six destinations and expected active section links.
- Responsive wrapping, full-width mobile nav, 44px target tokens, 560/768px breakpoints and non-sticky header/switcher are present.
- New `shared-layout.test.mjs` contains six Node tests; `npm run test:b2g2-layout` is registered.

The Node command was not executed via Node in a local checkout. No browser, physical Android, zoom, screen-reader or actual no-horizontal-overflow test was performed. These remain B2G-2.6/2.8 checks.

## 4. Generated-output boundary

- `public/jobs/**` and `public/jobs/assets/jobs.css` were not regenerated. Existing generated pages still show the prior shell until B2G-2.7 integration.
- This is deliberate: the full Jobs generator rewrites a large static route set and can change date-derived display. At 2.7, regenerate in a clean candidate, inspect all route/data/output diffs, and re-run no-JS/link/route checks.
- No route destination, canonical JSON/CSV/NUMBERS, database, secrets, Cloudflare, Actions, billing, deployment, PR merge or production state changed.

## 5. Exact diff boundary

Comparing Session 205 control head `167bbe3c40d97ac2518abc43e41d098de42bac26` to layout candidate `ae171d7c3bfb4d10648f50d662ea5dbc78fd7552` shows only:
- `app/jobs/_gen/build.mjs`
- `app/jobs/pages/jobs.css`
- `app/jobs/_tests/b2g2/shared-layout.test.mjs`
- `package.json`

The contract document is added after the source candidate. No generated public output or canonical data files changed.

## 6. Next action

Proceed to **B2G-2.5 — Jobs-domain component layer**. Reconcile existing authority/exam/post/vacancy/notice factories, filters, counts, source links, status/deadline semantics and search/load-more behavior against the frozen B2G-1 contracts. Reuse existing components; add only evidence-backed gaps and fixtures for populated, missing, null and empty states. Preserve the distinction between a post listing and an open vacancy. Do not regenerate public pages until B2G-2.7.
