# Senior Session 142 — approved 12-row post source_url patch and exact-SHA validation

**Date:** 2026-12-01  
**Role:** Sole Senior / project controller  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Data candidate:** `54399477938b8fad95a826f5813cdffc1f35efaf`  
**Parent:** `f8176876cc88edc3356f1d43775a7f1e43f8bc6b`  
**PR:** [#15](https://github.com/eduapexia-hub/apexia/pull/15), OPEN / DRAFT / UNMERGED

## Owner approval and implementation
The owner explicitly approved the exact 12-row `posts.json.source_url` patch and the field semantics described in Session 141. One atomic data commit, `54399477938b8fad95a826f5813cdffc1f35efaf`, applies only those 12 values and regenerates the CSV projection:
- `public/data/jobs/posts.json` — blob `bd99acaf4fae5c03b448df3c0c6951c5c90119df`
- `public/data/jobs/posts.csv` — blob `a3d76b0701412543891bbb6b098d6dc5c2cfc701`

GitHub compare from parent `f8176876cc88edc3356f1d43775a7f1e43f8bc6b` reports exactly two changed paths, each 12 additions / 12 deletions. Only the 12 approved JSON `source_url` fields changed; all other post fields were preserved. At the candidate: 348 posts, 12 exact approved URLs, 336 remaining null. Proposal CSV now records the 12 rows as `OWNER_APPROVED_APPLIED_PR15`.

The approved field semantics are one first-party source supporting post identity/scope, including a clearly labelled governing rule where appropriate; it does not claim a current-open vacancy, live monitoring or full cycle coverage. Upper Primary is supported by statutory Rules 2025, not a current recruitment notice. Session 141's WBBPE direct PDF timeout remains disclosed; the official indexed PDF text was the recorded evidence.

## Owner-run exact-SHA validation
The owner fetched the exact commit and used an isolated archive checkout `~/apexia-b2g1-verify-5439947`, preserving the original checkout. Environment: Node `v24.22.3`.
- Syntax checks passed: `static-csv.mjs`, `assert-b2g1-data-foundation.mjs`, `assert-b2g1-freshness.mjs`.
- Read-only static exporter: all five projections byte-identical — authorities.csv 44,915 bytes; exams.csv 13,298; posts.csv 19,938; notices.csv 2,614; registers.csv 2,469.
- Exporter: `PASS: all five static CSV projections are byte-identical`.
- Enhanced offline validator: **18 checks passed, 6 warnings, 0 failures**.
- The focused `assert-b2g1-freshness.mjs` regression command was not run in Session 142. Session 140's separate focused regression PASS remains applicable evidence for the unchanged freshness implementation/test; no new run at this candidate is claimed.

The six warnings remain open: 13/13 research-added WB-DA rows have null canonical evidence_url; six PSC-linked exam records need cycle/content review; 59/59 exam_authority edges remain `role=conducting`; 35/35 exams lack public first-party source_url; 336/348 posts lack public first-party source_url; vacancy_post remains zero. Snapshot counts: 268 authorities, 35 exams, 348 posts, 4 registers, 7 notices, 7 vacancies.

## Safety and acceptance
PR #15 head at validation was `54399477938b8fad95a826f5813cdffc1f35efaf`, OPEN / DRAFT / UNMERGED. No merge, deployment, Cloudflare change, production/database/Supabase write, Actions run, billing change or secret operation occurred.

**B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 remains BLOCKED. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 remains NOT ACCEPTED.** The 12-row subtask is applied and validated; 336 post source gaps and other B2G-1 gates remain open.
