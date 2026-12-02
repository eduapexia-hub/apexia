# Senior Session 204 — B2G-2.2 design foundations and tokens

**Date:** 2026-12-02  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Session start:** `fe7da1382da3e9e450eb907674ed15b6f939a5a6` (Session 203 documentation head)  
**Token-validation candidate:** `ad06935e98f6f7e13815924a5da1db75d28b9448`  
**Final documentation head:** `5d718ae4d35d970d5cb7987ea6065979f2419aa0`  
**PR #15:** OPEN / DRAFT / UNMERGED; PR head matches final branch head.

## 1. Scope and outcome

Executed B2G-2.2 only: normalize the existing Jobs design-token source, document semantic roles and usage, add focused dependency-free validation, and correct stale colour-provenance references. This is additive to the existing M2a/F2 system; no greenfield palette or framework was introduced.

**Disposition: B2G-2.2 COMPLETE WITH VALIDATION QUALIFICATION.** Source-level focused validation passed at the exact candidate SHA below. The committed Node validator was not executed by Node in a local checkout because this session has remote GitHub access only. The generated public CSS bundle is intentionally unchanged; output integration is reserved for B2G-2.7.

## 2. Source changes

- `app/jobs/_shared/tokens.css`:
  - Preserved locked anchors exactly: gold `#FFC400`, cream `#FFFDF5`, ink `#451A03`, amber800 `#92400E`.
  - Added `--surface-input: #FFFFFF` to centralize the existing neutral form-field surface.
  - Added weight tokens: `--fw-regular` 400, `--fw-medium` 500, `--fw-semibold` 600, `--fw-demibold` 650, `--fw-bold` 700.
  - Corrected misleading comments: white/gold is 1.60:1 (prohibited); ink/gold is 9.38:1; secondary/tertiary ink ratios; rule-strong is a neutral border, not the focus ring.
  - Replaced obsolete `M2A_DESIGN_SYSTEM.md` pointer with the current B2G-2.2 contract.
  - Clarified actual CSS breakpoints (560px, 768px) separately from viewport test sizes.
- `app/jobs/_shared/primitives.css`:
  - Mapped font shorthand/weights to weight tokens.
  - Mapped existing white input surfaces to `--surface-input`.
  - Changed hover/active blends from literal white/black to existing cream/ink tokens.
- `app/jobs/pages/jobs.css`:
  - Mapped numeric font weights to weight tokens.
  - Mapped existing white form/print surfaces to `--surface-input`.
- `docs/COLOUR_PROVENANCE.md`: corrected stale source/tool paths, documented current neutral and status roles, measured ratios, and explicitly retained missing greyscale/derivation evidence rather than claiming it exists.
- Added `docs/b2g/B2G-2.2_DESIGN_TOKENS_CONTRACT.md` with semantic colour, typography, weights, spacing, sizing, radii, borders, shadows, motion, focus, breakpoints and usage rules.
- Added `scripts/assert-b2g2-design-tokens.mjs`, a dependency-free focused source validator.
- Added opt-in `npm run check:b2g2-tokens` in `package.json`. The existing `build` command is unchanged.

## 3. Focused source validation

At exact candidate SHA `ad06935e98f6f7e13815924a5da1db75d28b9448`, executed focused validation against the fetched source contents in the tool runtime:

| Check | Result |
|---|---:|
| Required semantic/layout/type tokens present | 65 / 65 |
| Status pairs match exact source token values | 10 / 10 |
| Lowest status text contrast (own background / cream) | 8.45:1 / 8.95:1 |
| Primary ink on cream | 14.71:1 |
| Primary ink on gold | 9.38:1 |
| Raw colour literals in component/page CSS | 0 |
| Numeric font-weight literals in component/page CSS | 0 |
| Reduced-motion and print support | Present |
| Visible focus support | Present |
| Responsive breakpoints | 560px and 768px |
| Opt-in npm check registration | Present |

The equivalent source checks were executed in the tool runtime; `npm run check:b2g2-tokens` itself was **not** executed via Node in a local repository checkout. The validator is committed for repeatable execution in the next available local/runtime validation.

## 4. Deliberately unchanged

- `public/jobs/assets/jobs.css` remains at its pre-2.2 blob SHA `a1ce33ba328beb605dbf21696f85530b153914eb`. It was not regenerated because the Jobs generator also rewrites a large static page set and could affect date-derived display. Source token work is separate from B2G-2.7 integration.
- No generated Jobs HTML, frozen B2G-1 JSON/CSV, NUMBERS, public artifact contracts, sitemap, RSS, vacancy data, database, schema, secrets, Cloudflare, Actions, deployment, billing, merge or PR state changed.
- No new dependencies, external fonts, analytics, remote scripts or paid services.
- No browser screenshots, visual regression, screen-reader or physical Android tests were run.
- No local worktree status is available from this remote-only session.

## 5. Known qualifications carried forward

- The current repository does not contain the old `M2A_DESIGN_SYSTEM.md`, `m2a_checks.py`, `apexia_kit/tools/colour_provenance.py` or old `app/jobs/design/tokens.css` paths cited by historical colour notes. The current source is `app/jobs/_shared/tokens.css`.
- Exact historical blend recipes for all neutral values are not recoverable from current tracked files; values were preserved and no recipe was invented.
- The former W4 greyscale pill proof was not found; shape/label differentiation remains a B2G-2.6 follow-up.
- Generated CSS is not yet synchronized to source; this is an explicit 2.7 integration task, not a claim that the live site has already adopted these source changes.

## 6. Exact diff boundary

Comparing Session 203 documentation head `fe7da1382da3e9e450eb907674ed15b6f939a5a6` to final Session 204 head `5d718ae4d35d970d5cb7987ea6065979f2419aa0` shows only:
- `app/jobs/_shared/primitives.css`
- `app/jobs/_shared/tokens.css`
- `app/jobs/pages/jobs.css`
- `docs/COLOUR_PROVENANCE.md`
- `docs/b2g/B2G-2.2_DESIGN_TOKENS_CONTRACT.md`
- `package.json`
- `scripts/assert-b2g2-design-tokens.mjs`

No generated public artifact or canonical data file is in this B2G-2.2 diff.

## 7. Next task

Proceed to **B2G-2.3 — Core reusable components**. Reuse the existing `app/jobs/_gen/composites.mjs` and `app/jobs/_shared/primitives.css`; inventory actual component APIs, variants and states before adding anything. Define focused tests/evidence and avoid duplicate abstractions. Preserve the static route/no-JS contract and do not regenerate public output until the planned 2.7 integration.
