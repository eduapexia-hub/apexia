# B2G-1 — Proposed post source_url additions (owner approval required)

**Status:** PROPOSAL ONLY / NOT APPLIED  
**Scope:** Twelve post rows with exact official-source evidence in `B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv`.

## Proposed change

Subject to owner approval and approval of the v1 source_url field semantics, populate `public/data/jobs/posts.json.source_url` for exactly these 12 post slugs using the `proposed_source_url` values in `B2G-1_POST_SOURCE_URL_PATCH_PROPOSAL_2026-12-01.csv`:

- Three Child Helpline roles (Government of West Bengal DCRT/SCPCR Memo 1273/CRT).
- Four school-teaching roles (WBBPE/WBSSC).
- Three college-service roles (WBCSC).
- One WBSETCL Junior Engineer (Electrical) Grade-II.
- One WBHIDCO Senior Accountant.

The proposal CSV includes each slug, exact source URL, source title/date/type and scope note. The values are sourced from the 12 external-ledger rows marked `VERIFIED`.

## Explicit exclusions

Do **not** populate source_url for:
- Eight rows marked `REVIEW_REQUIRED` (service aliases, combined/duplicate roles, scope conflicts).
- One row marked `CANDIDATE_ONLY` (possible WBPDCL Senior Machine Learning Engineer; official notice not retrieved).
- Six co-operative posts with no external source record.
- Any of the other 321 internally traced posts without first-party field-level source evidence.

The internal corpus trace classification remains 321/348 traced and 27/348 untraced. The external source ledger has 12 VERIFIED, eight REVIEW_REQUIRED, one CANDIDATE_ONLY and six without an external source record. All 348 public source_url fields are currently null.

## Preconditions before applying

1. Owner explicitly approves this exact 12-row patch.
2. Owner approves the v1 data contract semantics for `posts.json.source_url` (the current contract proposal remains DESIGN ONLY / NOT OWNER-APPROVED / NOT ENFORCED).
3. Reconfirm each proposed URL still resolves to the same official source and that the source covers the canonical post row's level/employer/cycle.
4. Generate a minimal diff touching only these 12 `source_url` fields; no name, slug, department, trust tier or relation changes.
5. Run the enhanced offline validator and static CSV exporter in `--check` mode on the exact candidate commit; compare all six public downloads and existing consumer compatibility.
6. Keep the patch on the existing draft PR until separate review; do not merge or deploy as part of this approval.

## Safety

No canonical file has been changed. This document and its CSV are review artifacts only. A general instruction to continue B2G-1 is not treated as approval to mutate canonical post data.
