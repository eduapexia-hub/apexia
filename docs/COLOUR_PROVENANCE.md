# APEXIA Jobs colour provenance — current source contract

**Current source of truth:** `app/jobs/_shared/tokens.css`  
**Current usage consumers:** `app/jobs/_shared/primitives.css` and `app/jobs/pages/jobs.css`  
**B2G-2.2 contract:** `docs/b2g/B2G-2.2_DESIGN_TOKENS_CONTRACT.md`

## Locked brand anchors

| Semantic role | Token | Value | Contrast evidence |
|---|---|---|---|
| Brand accent | `--gold` | `#FFC400` | `--ink` on gold = 9.38:1 |
| Page/brand surface | `--cream` | `#FFFDF5` | `--ink` on cream = 14.71:1 |
| Primary ink | `--ink` | `#451A03` | 14.71:1 on cream |
| Strong secondary ink | `--amber800` | `#92400E` | 6.96:1 on cream |

White text on gold is **1.60:1** and must not be used. Use `--ink-on-gold: var(--ink)`.

## Neutral and derived semantic tokens

| Token | Value | Use |
|---|---|---|
| `--paper` | `var(--cream)` | Main page surface |
| `--surface-input` | `#FFFFFF` | Existing neutral form-field surface, now centralized |
| `--paper-2` | `#FFF8E1` | Raised card/shelf surface |
| `--paper-3` | `#FDF1CF` | Pressed/inset surface |
| `--rule` | `#EADFC0` | Subtle border/rule |
| `--rule-strong` | `#D7C48C` | Stronger neutral border |
| `--ink-2` | `#6B3410` | Secondary text; 9.71:1 on cream |
| `--ink-3` | `#8A5A2B` | Tertiary/meta; 5.76:1 on cream |

The four locked brand anchors remain unchanged. The pure-white input surface was already used in the component styles; it is now named as a semantic token rather than repeated as a component literal. The current tracked history does not contain the former `M2A_DESIGN_SYSTEM.md` or a reproducible derivation recipe for every neutral value. The values above are retained exactly; no missing blend formula is invented. `--paper-2` is documented as the existing light gold-tinted surface.

## Ten semantic status pairs

All status colours are explicit named semantic exceptions; they are not represented as derived brand hues. Each text/background pair must maintain at least 4.5:1 contrast, and the status text must also remain at least 4.5:1 against cream.

| Token | Text | Background | On own background | On cream |
|---|---|---|---:|---:|
| `st-open` | `#14532D` | `#ECFDF3` | 8.64:1 | 8.95:1 |
| `st-closing` | `#7C2D12` | `#FFF1E7` | 8.47:1 | 9.20:1 |
| `st-awaited` | `#4B3A12` | `#FDF6DC` | 10.14:1 | 10.78:1 |
| `st-closed` | `#3F3F46` | `#F2F2F0` | 9.32:1 | 10.25:1 |
| `st-cancelled` | `#7F1D1D` | `#FDEDED` | 8.83:1 | 9.84:1 |
| `st-panel` | `#134E4A` | `#E9F7F5` | 8.61:1 | 9.30:1 |
| `st-reported` | `#4C1D95` | `#F3EEFE` | 9.64:1 | 10.76:1 |
| `st-extended` | `#0C4A6E` | `#E8F4FA` | 8.45:1 | 9.29:1 |
| `st-corrigendum` | `#701A75` | `#FBEFFC` | 9.01:1 | 9.85:1 |
| `st-postponed` | `#5C3A00` | `#FBF3DF` | 9.22:1 | 10.01:1 |

Lowest recorded status contrast: 8.45:1 on its own background and 8.95:1 on cream. Both exceed the 4.5:1 AA text threshold.

## Component colour rule

Component/page styles consume semantic variables. Raw hex values and named `white`/`black` colour literals are not permitted in `primitives.css` or `pages/jobs.css`; put a value in the token file, give it a semantic role, document it, then consume it through `var(...)`. Shadows and hover/active blends use the existing ink/cream/gold tokens.

The former document referred to `m2a_checks.py`, `apexia_kit/tools/colour_provenance.py` and `app/jobs/design/tokens.css`. Those paths are not present in the current tracked tree. The source was moved to `app/jobs/_shared/tokens.css`; the current focused validator is `scripts/assert-b2g2-design-tokens.mjs`.

## Remaining evidence

- The former W4 greyscale PNG proof was not found in the current tracked tree. Shape/label distinguishability in greyscale remains a B2G-2.6 accessibility follow-up; colour alone must never communicate a status.
- The exact historical derivation formulas for all neutral tones are not recoverable from current tracked records. Their existing values are retained and centralized; do not claim a formula without evidence.
- This document records source/token contrast. It is not a substitute for browser rendering, actual text-size/zoom testing or the B2G-2.6/2.8 accessibility checks.
