# Senior Session 205 — B2G-2.3 core reusable components

**Date:** 2026-12-02  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Session start:** `379cc2023e6db8c13d4cbc0cf48a584595bc53b4` (Session 204 control-record head)  
**Component candidate:** `fc0a96eec06b6ff4c8bfbeaf5b518b2065532e12`  
**Final report head:** `6f83f71d13f7f3214d65af550b44cb476e662759`  
**PR #15:** OPEN / DRAFT / UNMERGED; PR head matches final branch head.

## 1. Scope and disposition

Completed B2G-2.3 core reusable component API/state inventory, reuse-first source normalization, a focused Node test suite, and correction of one stale M2b test reference. No UI framework or dependency was added.

**B2G-2.3 COMPLETE WITH VALIDATION QUALIFICATION.** Source/test contract checks pass. The new Node tests and existing break-it runner were not executed by Node in this remote-only session; exact commands are committed for the next available local checkout.

## 2. Existing component architecture

- CSS primitives: `app/jobs/_shared/primitives.css`.
- Jobs page/layout composites: `app/jobs/pages/jobs.css`.
- Pure HTML factories: `app/jobs/_gen/composites.mjs` (29 exports).
- Progressive enhancement: `app/jobs/pages/jobs.js`.
- No React component runtime, component library, icon package, CSS-in-JS or new dependency is needed.

The source contract records the CSS primitive variants/states, all 29 HTML factory exports/signatures, null/zero behavior, trusted HTML slots, status semantics and X7 contact states in `docs/b2g/B2G-2.3_CORE_COMPONENTS_CONTRACT.md`.

## 3. Focused implementation corrections

1. **Unknown/not-published status semantics:** `statusPill` previously styled an unknown label and `Not published` as `pill--closed`. This could imply a known Closed state. It now uses a neutral `pill--unknown` class with a dashed-ring shape and neutral semantic tokens. Known ten source statuses retain their existing classes and shapes.
2. **Stale switcher comment:** corrected to reflect owner ruling AD-M2B-9: the shelf switcher is normal-flow navigation, not sticky.
3. **Contact block comment:** aligned to the accepted X7 four-state contract, removing contradictory RL5 wording.
4. **Greyscale claim:** status-shape CSS comment now describes intended distinct shapes and points to B2G-2.6 for rendered proof; it no longer claims an untracked proof was completed.
5. **Stale test API:** `app/jobs/_tests/m2b/composites.mjs` referred to removed `staleState`, while the actual export is `snapshotState`. Corrected the test and mutation anchor to the current timestamp contract.

No source data or business logic was changed.

## 4. Tests and source-level checks

- Added `app/jobs/_tests/b2g2/core-components.test.mjs`: 12 Node built-in tests for escaping, null/zero semantics, known/unknown status labels, native disclosure/dialog, authority/exam/post rows, window-only deadlines, X7 contact states, loading/empty/error/offline/snapshot states and CSS selector contracts.
- Extended `app/jobs/_tests/m2b/composites.mjs` to 33 break-it cases, including neutral unknown and not-published status styling.
- Added opt-in command `npm run test:b2g2-components`, which runs the new 12-test suite and existing 33 break-it cases. Main production `build` script remains unchanged.
- Source-level static check at component candidate SHA `fc0a96eec06b6ff4c8bfbeaf5b518b2065532e12`:
  - 29 exports found.
  - All component test calls resolve to exports.
  - 33/33 existing break-it mutation anchors are present in the actual source.
  - No stale `staleState` test remains; `snapshotState` test matches the export.
  - Neutral unknown status mapping and CSS shape are present.
  - 12 focused core component tests and npm command are present.
- Node execution of `npm run test:b2g2-components` was not performed. No browser, visual, keyboard, screen-reader or physical Android check is claimed.

## 5. Security and API boundaries

Most scalar values are escaped. Trusted-markup slots are limited to `folder.body`, `bottomSheet.body` and generator-owned `authorityRow.officialLinkHtml`. These must never receive untrusted user or remote HTML. The contact component preserves the accepted four-state X7 contract; unknown states throw rather than silently inventing a result. Null/undefined/empty values remain explicit; numeric zero is preserved.

## 6. Exact diff boundary and preserved work

Comparing Session 204 control head `379cc2023e6db8c13d4cbc0cf48a584595bc53b4` to Session 205 head `6f83f71d13f7f3214d65af550b44cb476e662759` shows only:
- `app/jobs/_gen/composites.mjs`
- `app/jobs/_shared/primitives.css`
- `app/jobs/_tests/b2g2/core-components.test.mjs`
- `app/jobs/_tests/m2b/composites.mjs`
- `docs/b2g/B2G-2.3_CORE_COMPONENTS_CONTRACT.md`
- `package.json`

Generated `public/jobs/assets/jobs.css`, generated HTML, frozen B2G-1 JSON/CSV/NUMBERS, database, secrets, Cloudflare, Actions, billing, deployment and PR merge state remain unchanged. The generated public CSS will receive the new neutral status style only in B2G-2.7 integration after controlled generation and route/data diff review.

## 7. Next action

Proceed to **B2G-2.4 — Shared layout and navigation**. Inventory and normalize the existing static Jobs header, section navigation, breadcrumb, wrapper/container, mobile wrapping, footer and navigation semantics. Preserve route destinations and normal-flow shelf-switcher ruling. Do not replace static navigation with root-app React navigation, and do not regenerate public output before B2G-2.7.
