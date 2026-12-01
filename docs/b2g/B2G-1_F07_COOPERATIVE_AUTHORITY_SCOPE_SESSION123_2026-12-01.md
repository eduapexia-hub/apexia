# B2G-1 F07 — Co-operative recruitment authority scope audit (Session 123)

**Date:** 2026-12-01  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Scope:** F07 edge #5 — `coop-bank` ↔ `mscwb-org`; legal-route evidence only.  
**Disposition:** PRIMARY-STATUTE SCOPE CLARIFIED; EXACT CYCLE / EMPLOYER / COMMISSION REPORTABILITY STILL OPEN.  
**Canonical changes:** none.

## Executive finding

The existing `mscwb-org` (West Bengal Municipal Service Commission) relationship is not supported as a co-operative recruitment authority. The correct replacement cannot be selected globally from the generic `coop-bank` row: the West Bengal Co-operative Societies Rules, 2011 distinguish (a) vacancies required to be reported to the Co-operative Service Commission, (b) society-notified vacancies, (c) Co-operative Credit Structure Entities with their own recruitment policy, and (d) Group-D selection governed by the society's Board. The actual employer, post/group, CCE status and applicable statutory/contractual regime must be known for each recruitment cycle.

This strengthens the prior contradiction finding but does **not** establish that every `coop-bank` post belongs to WEBCSC, nor does it authorize deleting/replacing the canonical edge.

## First-party statutory evidence

Official consolidated Rules PDF (West Bengal Co-operation Department):  
https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf

The inspected provisions are:

| Provision | First-party text/effect | F07 consequence |
|---|---|---|
| Rule 104A(1)–(2) | Society Board may create posts with General Body approval; Board appoints subject to section 94(5). | Employer/society and its statutory status are essential. |
| Rule 104A(3) | Rule does not apply to a Co-operative Credit Structure Entity (CCE), which has freedom to make its own policy on recruitment, posting and compensation. | Do not infer WEBCSC merely from a co-operative bank label; determine CCE status first. |
| Rule 105(1) | Society vacancies **other than those required to be reported to the Co-operative Service Commission** are notified by the society through prescribed advertisement/employment-exchange route. | The rule itself distinguishes Commission-reportable and society-run routes; exact reportability needs employer/post-specific proof. |
| Rule 105(2) | Selection committee for staff other than Group D may hold tests/interview/viva as considered expedient. | No universal common test/scheme may be inferred. |
| Rule 105A | Provides society selection committee composition for societies other than Fifth Schedule societies, with specific exclusions for MD/CEO selection at WB State Co-operative Bank and all Central Co-operative Banks. | Selection-committee route is not one universal committee; Fifth Schedule and named senior bank posts have separate treatment. |
| Rule 106 | Appendix recruitment/service conditions apply to societies **other than CCEs**, subject to enforceable specific contracts and other law. | CCEs cannot inherit the general appendix by default. |
| Appendix, clauses 1 and 6–7 | Defines Groups A–D; Board is appointing authority; direct recruitment generally written exam + interview, while Group D is selected as Board decides. | Group/post group matters; Group-D cannot be represented by a universal WEBCSC/written-exam assumption. |

Evidence location in the official PDF: printed pages 39–44 (PDF pages 40–45), especially lines corresponding to Rules 104A–106 and Appendix clauses 1, 6 and 7. Web inspection references: `turn372339view0` (Rules 104A–106 and Appendix), `turn780605view1` (Rule 105), `turn780605view2` (Rule 105A), `turn780605view3` (Rule 106).

The Co-operation Department's official consolidated Rules also appear in the India Code search result; the department-hosted PDF remains the preferred source. Search reference: `turn693170search9`.

## Current graph relationship

- Exam: `coop-bank` (generic composite label; underlying posts include Clerk-cum-Typist, Assistant Manager, Supervisor and Field Officer).
- Current authority: `mscwb-org` — role `conducting`.
- Candidate authority identity already present in `authorities.json`: `webcsc-org` (West Bengal Co-operative Service Commission).
- Existing semantic review already establishes MSCWB's ULB/UDMA recruitment remit, not a general co-operative recruitment remit.
- No exact employer/ad/cycle was available for the six internally untraced co-operative posts in the current source ledger; no source URL can safely bind this composite row.

## Evidence-grade and disposition

| Question | Finding | Grade |
|---|---|---|
| Is MSCWB supported as the co-operative recruiting/conducting body? | No. Existing municipal remit does not support this co-operative relationship. | CONTRADICTED for the stated co-operative scope |
| Is WEBCSC a plausible authority for some co-operative cycles? | Yes; Rules expressly distinguish vacancies reported to it. | STATUTORY ROUTE CONFIRMED; cycle linkage unproven |
| Is WEBCSC the universal authority for all co-operative jobs? | No. Rule 105 society route, CCE autonomy, Group-D Board selection and specific contracts preclude this inference. | REJECTED |
| Can the current edge now be replaced/deleted? | No. Composite exam row and exact employer/cycle/reportability are unresolved; no owner-approved role contract or exact diff. | NOT AUTHORIZED |

## Required evidence to close this F07 slice

1. Recover first-party advertisements/appointment notices for each of the six co-operative post rows with no external source record.
2. Identify exact employer society/bank, post, group, recruitment year/cycle and vacancy notice for every cycle.
3. Verify whether the employer is a CCE under section 134B and identify the applicable Chapter XIIIA regime, or whether the general Rules/contract applies.
4. For non-CCE cases, inspect the Fifth Schedule / section 94(5) reportability and the exact notice/Commission record to prove whether WEBCSC handled the selection.
5. For Group D and other society-run cases, capture the Board/selection committee/notice as appropriate; do not assign WEBCSC absent evidence.
6. Split the generic `coop-bank` exam family into cycle/employer/post scopes before proposing any edge.
7. Only then prepare exact relation diff, source ledger, consumer review, rollback and owner approval.

## Safety and status

No `relations.json`, `exams.json`, `authorities.json`, posts, CSV, generated output, app code, database/Supabase, production, secrets, Actions, billing or deployment was changed. No tests or Termux validation were run. This closes only the statutory-scope research slice, not F07.

**F07 HIGH / OPEN. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED.**
