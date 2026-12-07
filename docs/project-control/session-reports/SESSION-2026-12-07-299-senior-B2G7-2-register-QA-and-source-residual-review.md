# Senior Session 299 — B2G-7.2-E register QA and source residual review

**Date:** 2026-12-07  
**Role:** Senior project controller / evidence QA  
**Task:** Perform bounded repository-only QA of Session 298's approved 17-group source check register and reconcile source status/custody/extraction claims against the acquisition report, contract, prior evidence and project-control records.

## Starting state and scope

Session 298 source inspection was published under the exact owner-approved Session 297 17-group manual/read-only/$0 scope. No new external checks, source retries, downloads, alternate hosts or source expansion were performed in Session 299. The development branch remains senior/b2g-1-data-foundation-2026-12-01; PR #15 OPEN/DRAFT/UNMERGED. No canonical, DB, app, runtime, Actions, deployment, billing, main, merge or PR lifecycle action.

## QA performed

Fetched the 17-group CSV from GitHub and parsed it with a CSV-aware parser. Checks:
- 15 header columns;
- exactly 17 data rows;
- ACQ-01 through ACQ-17 exactly once, ordered;
- all row widths consistent; no CSV parse/quote defects;
- raw_bytes_retained false in all rows;
- SHA-256 fields blank in all rows;
- extraction statuses NOT_EXTRACTED / NO NEW EXTRACTION in all rows;
- all seven no-overlay residual candidate IDs are represented and remain unadjudicated.

Cross-reconciled all 17 group dispositions against the Session 298 acquisition report, approved proposal, source register/custody manifest, 7.1 residual review, 7.2-A candidate gap matrix and contract. No scope, candidate inventory, cycle denominator or status promotion discrepancy identified. The report preserves portal/index observations separately from document authenticity, exact cycle/post fit, raw-byte custody, extraction completeness and review status.

## QA result and limits

**Structural and cross-artifact QA PASS WITH QUALIFICATIONS.** No fabricated hashes, page counts, MIME, byte custody or syllabus clauses were found in the 17-row register. The one-page City Civil Court exam notice was text-inspected in web view; this is not retained-byte custody. Prior source inspections remain historical evidence, not new acquisitions. Third-party copies remain discovery-only.

This QA is not an independent reviewer assessment, not a source-authenticity/freshness certification, not a recruitment-cycle denominator freeze and not syllabus coverage acceptance.

## Deliverable and gate

Published docs/b2g/B2G-7.2-E_SENIOR_QA_AND_SOURCE_PASS_RESIDUAL_REVIEW_2026-12-07.md. 7.2-A/B/C deliverables remain complete with their stated qualifications; 7.2-D bounded inspection complete with qualifications; 7.2-E QA complete with qualifications. **B2G-7.2 overall remains IN PROGRESS / NOT SEALED** because original source-byte custody and page-level official syllabus/scheme extraction remain partial/open, exact source/cycle gaps remain, and independent review is outstanding.

## Next

Prepare the owner-facing 7.2 residual/scope decision packet from existing records only. Any additional source retry, alternate host, wider index search or issuer host-control verification requires a new exact owner approval. Keep cycle/syllabus denominators NOT FROZEN, B2G-7.1 SEALED WITH QUALIFICATIONS, B2-F G-11 DEFERRED, M5 NOT ACCEPTED and M6 GATED.

No code/runtime tests applicable; exact structural QA above is reproducible from the published CSV. Starting HEAD before Session 298 source check was 3daa8a1c0b9f3214d4f7c053517accbca28c3d0e; Session 298 source register/report/session report commits and Session 299 QA deliverable are tracked in project-control records.


## Session 300 post-QA follow-through

Session 299's QA snapshot preceded the official HRB GNM direct-link follow-through. Session 300 found and extracted 12 official issuer-hosted syllabus headings from PDF page 1, corrected ACQ-09 in the register, and revalidated the current 17-row/15-column CSV: all group IDs unique/complete, row widths valid, raw-byte false and SHA blank across all rows; one extraction-complete ACQ-09, 16 others unextracted or notice-only. The 12-clause CSV has one header and 12 ordered rows. Updated QA report now contains this addendum. Session 299's earlier snapshot remains historically accurate.
