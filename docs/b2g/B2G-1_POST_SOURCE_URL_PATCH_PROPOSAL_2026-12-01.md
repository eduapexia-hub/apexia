## Session 142 — owner approval, application and exact-SHA validation (2026-12-01)

Owner explicitly approved the exact 12-row `posts.json.source_url` patch and the field semantics described in Session 141. Applied on PR #15 in data commit `54399477938b8fad95a826f5813cdffc1f35efaf`; the only changed paths in that commit are `public/data/jobs/posts.json` and `public/data/jobs/posts.csv`, with 12 additions/12 deletions each. Only the 12 approved JSON `source_url` values changed; all other fields were preserved. The CSV projection was regenerated and exact-SHA checked. The 12 proposal rows are now `OWNER_APPROVED_APPLIED_PR15`.

At the candidate: 348 post records; each of the 12 approved slugs occurs once with its approved URL; the other 336 records retain `source_url: null`. The CSV has the expected `slug,name,group_code,source_url` header and 348 data rows. Field meaning is one first-party source supporting post identity/scope (including a clearly labelled governing rule where appropriate); it does not assert a currently open vacancy, live monitoring or complete coverage of every recruitment cycle. Upper Primary is explicitly supported by statutory Rules 2025, not a current recruitment notice. Session 141's WBBPE direct-PDF retrieval timeout remains disclosed; official indexed PDF text was the evidence recorded there.

Owner-run isolated Termux validation at exact SHA `54399477938b8fad95a826f5813cdffc1f35efaf`, Node `v24.22.3`: syntax checks passed for static-csv.mjs, assert-b2g1-data-foundation.mjs and assert-b2g1-freshness.mjs; all five static CSV projections were byte-identical (44,915; 13,298; 19,938; 2,614; 2,469 bytes respectively); enhanced offline validator returned **18 checks passed, 6 warnings, 0 failures**. The focused freshness regression command was not included in this Session 142 run; Session 140's separate focused PASS remains evidence for the unchanged freshness implementation/test.

The six warnings remain open: 13/13 research-added WB-DA register rows have null canonical evidence_url; six PSC-linked exam records need cycle/content review; 59/59 exam_authority edges still use role=conducting; 35/35 exams lack first-party public source_url; 336/348 posts lack public source_url; vacancy_post remains zero. Snapshot counts: 268 authorities, 35 exams, 348 posts, 4 registers, 7 notices, 7 vacancies.

GitHub compare from parent `f8176876cc88edc3356f1d43775a7f1e43f8bc6b` confirms exactly two changed paths, posts.json and posts.csv. Live PR #15 head at validation: `54399477938b8fad95a826f5813cdffc1f35efaf`, OPEN / DRAFT / UNMERGED. No merge, deployment, Cloudflare change, production/database/Supabase write, Actions run, billing change or secret operation occurred.

**Disposition:** B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED. Remaining 336 post provenance rows and all other acceptance gates remain open.

## Session 141 — first-party URL revalidation (2026-12-01)

Rechecked all 12 exact proposal rows against current first-party endpoints. DCRT Memo 1273/CRT PDF, WBSSC recruitment page, WBCSC Ads 1/2026, 2/2024 and 1/2024, WBSETCL REC/2026/04 and WBHIDCO Memo 2396/HIDCO/Admn-4185/2023 were directly inspected (WBHIDCO PDF visually). WBBPE Memo 2141/WBBPE/2025/59R-09/2024 is confirmed by official indexed PDF text; direct PDF retrieval timed out during this recheck. Upper Primary remains supported by the Rules 2025 PDF as a statutory category source, not a current recruitment notice. Exact URLs and scope are in Session 141 report: docs/project-control/session-reports/SESSION-2026-12-01-141-senior-B2G-1-post-source-proposal-revalidation.md.

**Disposition:** 12 rows remain in the proposal; no row added/removed and no canonical source_url changed. All rows remain AWAITING_OWNER_APPROVAL. Owner must approve both (a) exact 12-field patch and (b) source_url semantics: one first-party source supporting post identity/scope (including a clearly labelled governing rule where appropriate), not a current vacancy/live-monitoring claim or full cycle coverage. If not approved, keep canonical nulls. Session 141 does not authorise a canonical write.

# B2G-1 — Proposed post source_url additions (owner approval required)

**Status at Session 141 (superseded):** PROPOSAL ONLY / NOT APPLIED  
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
