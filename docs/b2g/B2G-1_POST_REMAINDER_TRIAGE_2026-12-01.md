# B2G-1 — Remaining post provenance triage (2026-12-01)

**Current counts:** 321/348 internally traced; 27/348 internally untraced. A separate external-source ledger contains 16/27 internal-untraced rows: **12 exact VERIFIED and four REVIEW_REQUIRED for identity/title normalization; 11 remain without an external source record**. All 348 public `posts.json.source_url` fields remain null. This triage preserves the difference between internal corpus lineage, external role evidence and canonical source_url.

## Remaining 11 rows

| Post slug | Current raw designation | Triage | Required disposition |
|---|---|---|---|
| `assistant-manager-co-operative-co-operative` | Assistant Manager (Co-operative) | Exact official recruitment notice not recovered. WEBCSC is the supported statutory authority for applicable non-Group-D/reportable cooperative posts, but the exact post/society notice is not verified. A secondary mirror of WEBCSC Ad 03/2021 exists; not accepted as first-party evidence. | Obtain original WEBCSC notice and confirm society, post group and whether reportable under Rule 105. |
| `bank-assistant-co-operative` | Bank Assistant Co-operative | Same WEBCSC archive gap; exact first-party post notice not recovered. | Obtain original notice and verify exact title/society. |
| `clerk-co-operative-co-operative` | Clerk (Co-operative) | Same WEBCSC archive gap; may overlap with Bank Assistant/Junior Assistant/Clerk designations. | Do not merge without exact advertisement and employer. |
| `junior-assistant-co-operative-co-operative` | Junior Assistant (Co-operative) | Same WEBCSC archive gap; exact first-party notice not recovered. | Obtain original notice and verify society/grade. |
| `manager-co-operative-bank-co-operative` | Manager (Co-operative Bank) | Same WEBCSC archive gap; could be a distinct society-level managerial role. | Obtain original notice and verify whether WEBCSC or society-direct recruitment. |
| `officer-cadre-in-central-co-operative-banks-state-co-operative-bank` | Officer cadre in Central Co-operative Banks and State Co-operative Bank | Internal corpus match was alias-only; Rule 105 and the 2011 Rules provide authority context, not the exact advertisement. | Obtain exact WEBCSC/Bank notice; determine the covered bank and group. |
| `assistant-teacher-for-secondary-ix-x-and-higher-secondary-xi-xii` | Assistant Teacher for Secondary (IX-X) and Higher Secondary (XI-XII) | Composite umbrella alias; separate `assistant-teacher-secondary-school` and `assistant-teacher-higher-secondary-school` rows now have official source evidence. | Decide whether to remove as duplicate, retain as an umbrella category, or split; do not count as a distinct recruitment post without a cycle. |
| `clerk-lower-division-clerk` | Clerk / Lower Division Clerk | Alias-only internal trace and overlaps existing `lower-division-clerk-ldc`. | Resolve canonical alias/duplicate mapping; preserve one stable identity and historical aliases. |
| `machine-learning-engineer` | Machine Learning Engineer | Likely discovery lead: WBPDCL recruited one **Senior Machine Learning Engineer** on contract for a 12-03-2026 walk-in; secondary mirrors reproduce the notice and point to the official WBPDCL careers page, but the official page timed out and no first-party PDF was retrievable. Current row omits “Senior” and the employer. | Keep UNVERIFIED; obtain the original WBPDCL notice from the official careers archive and confirm exact title/employer before matching or updating. |
| `special-education-teacher-school` | Special Education Teacher School | Official WBBPE and WBSSC sources show different school-level streams (primary vs secondary/higher secondary); current generic slug conflates levels. | Split into level/cycle-specific post identities and link the matching official notice; do not use one generic source. |
| `sub-divisional-officer-various` | Sub-Divisional Officer (various) | Appears to be a WBCS Executive posting/assignment rather than a distinct direct-entry recruitment post. No separate advertisement found. | Model as a service posting/role attribute under WBCS, or provide a distinct direct-entry source if one exists. |

## Evidence boundary

- WEBCSC: the official Co-operation Department Rules 2011 establish the Co-operative Service Commission's role and Rule 105's exceptions; a 2026 Calcutta High Court judgment clarifies Commission selection for covered posts other than Group D. These sources support the authority correction for `coop-bank`, but do not prove each of the six post titles above. See `B2G-1_EXAM_AUTHORITY_SEMANTIC_REVIEW_2026-12-01.md`.
- School teaching: official WBBPE/WBSSC pages support primary, secondary, higher-secondary and upper-primary roles. The combined IX-X/XI-XII row is a composite; the generic special-education row spans separate levels.
- The 16-row external source ledger (12 VERIFIED, four REVIEW_REQUIRED) is `B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv`.

## Disposition

All 11 remain UNVERIFIED / REVIEW REQUIRED for canonical provenance purposes. No post row was added, removed, merged or rewritten. Do not populate `posts.json.source_url` or alter the post catalogue until exact cycle/employer scope is established and owner approval is obtained.
