# Senior Session 151 — F03/F07 exact-HEAD validation and gate reconciliation

**Date:** 2026-12-01  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Application/data candidate:** `1ce43c36d8c7b52f312878b82c28c1714cb535ab`  
**Latest PR branch head at review:** `532963fba8a7952658130e26e37f77b7bb81aece` (later commits are documentation/control records only)  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Owner-run validation:** PASS, exact candidate SHA.

## 1. Owner-run evidence recorded

The owner supplied the completed Termux output for the exact detached candidate SHA. Confirmed:
- Four Node syntax checks passed: `exam-contract.mjs`, `build.mjs`, `assert-b2g1-exam-cycle-contract.mjs`, and `assert-b2g1-data-foundation.mjs`.
- Focused F03/F07 contract regression: PASS.
- `static-csv.mjs --check`: all five projections byte-identical (authorities 44,915 B; exams 13,298 B; posts 19,938 B; notices 2,614 B; registers 2,469 B).
- Freshness regression: PASS.
- Full offline data-foundation validator: **20 checks passed, 6 warnings, 0 failures**.
- Static site build: **688 pages**, counts match `docs/NUMBERS.json`, no dangling relation slugs.
- All five generated HTML assertions passed; owner printed `SESSION 150 EXACT-HEAD F03/F07 VALIDATION FINISHED`.

This closes the F03/F07 implementation runtime/consumer validation gate for the pinned candidate. It also provides exact-candidate runtime evidence for the read-only static CSV check and freshness regression. It is owner-run evidence, not GitHub Actions CI.

## 2. Remaining warning/evidence boundary

The six validator warnings remain substantive and are not waived:
1. UDMA source wording does not establish an unqualified statewide denominator or operational status.
2. Six PSC-linked exam content records still require cycle/title/stage/subject/post review.
3. The 59 legacy `exam_authority` edges remain compatibility-only; zero exact verified cycle-scoped role edges are populated.
4. All 35 exam-family `source_url` values remain null; historical corpus lineage is not first-party verification.
5. 336/348 post `source_url` values remain null; 321 have internal traces, 12 external sources are exact-verified, 8 require identity/scope review, 1 is candidate-only, and 6/27 internally untraced posts have no external source record.
6. No `vacancy_post` edges are populated; this is an unresolved relationship population, not a resolved mapping.

Other mandatory gates remain open: 238 withheld `post_department` relationships; non-atomic relations/NUMBERS snapshot provenance; external consumer and trust inventory; rollback/recovery evidence; a successful current Cloudflare Pages preview; independent review; and explicit owner acceptance.

## 3. Live PR / automation observations

At review, PR #15 was OPEN, DRAFT, UNMERGED, based on `senior/b2g-0-blueprint-reconciliation-2026-12-01`, with head `532963fba8a7952658130e26e37f77b7bb81aece`. No combined commit statuses and no PR-triggered workflow runs were returned for that head. No independent PR reviews were recorded. The latest available Cloudflare bot comment in the PR discussion reported a build failure for older commit `55ff70b`; it does not establish the result for the current head. Current preview success is therefore NOT VERIFIED.

## 4. Safety and verdict

No application/data changes, production writes, database/Supabase actions, Actions runs, billing changes, secrets, Cloudflare configuration, deployment, merge or PR closure were performed in this session. The repository control records were stale and are being reconciled to the owner-provided validation evidence.

**F03/F07 implementation and exact-candidate local validation: PASS.**  
**B2G-1: IN PROGRESS / NOT ACCEPTED / NOT SEALED.**  
**B2G-2: BLOCKED. B2F G-11: DEFERRED / OPEN / NOT SEALED. M5: NOT ACCEPTED.**

## 5. Next bounded work

1. Correct the project-control record chronology and register this exact-HEAD result.
2. In the next bounded review, prioritise the remaining gates that can be closed without inventing evidence: validate the existing exporter read-only/write safeguards and document a tested, non-production rollback/recovery procedure. Keep snapshot atomicity, unknown external consumers, Cloudflare preview and independent review explicitly open unless direct evidence is obtained.
