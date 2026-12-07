# Senior Session 89 — B2G-1 official notice and MVI source follow-up

**Date:** 2026-12-01  
**Role:** Sole Senior Developer  
**Repository:** eduapexia-hub/apexia  
**Branch:** senior/b2g-1-data-foundation-2026-12-01  
**Starting HEAD:** 40dbde6291763e18505a3e863f60ef957e36ce96  
**PR #15:** independently rechecked OPEN / DRAFT / UNMERGED; base remains senior/b2g-0-blueprint-reconciliation-2026-12-01.  
**Scope:** F16 official attachment recovery attempt, F03 MVI Technical source search, GitHub branch/PR verification, documentation-only continuity updates.

## 1. Operating boundaries

Continued under the ApexJobMasterGPT workflow: sole senior developer, strict zero-cost budget, no production or Supabase access, no billing/paid resources, no Actions/deployment, no PR merge/base retarget, no canonical-data mutation without exact owner approval. B2F G-11 remains deferred. B2G-2 remains blocked pending B2G-1 acceptance.

## 2. F16 — Memo CMOH/Samiti/990 source recovery

Recovered the original Memo 990 recruitment notice from the West Bengal Health & Family Welfare Department's official file host:
- https://hr.wbhealth.gov.in/Files/Recruitment%20Notice%20AYUSH%201%202026.pdf
- The document identifies Memo CMOH/Samiti/990 dated 02-11-2026.
- It explicitly gives the online application period as 05-11-2026 through 19-11-2026 and last date of registration as 18-11-2026.
- The original notice contains an internal qualification/selection wording discrepancy: the Ayush Doctor eligibility requires BHMS, while one selection-score line refers to BAMS.

The official Purulia district notice index continues to list Memo 990 as 05-11-2026–19-11-2026 and shows a separate “CORRIGENDUM ORDER” attachment:
- https://purulia.gov.in/notice_category/recruitment/
- https://purulia.gov.in/notice/recruitment-notification-under-department-of-health-family-welfare-office-of-the-chief-medical-officer-of-health-purulia/

Memo 1039 remains a distinct later notice, 19-11-2026–03-12-2026; it is not an extension of Memo 990.

The corrigendum's own bytes/content were not retrieved from the official district link. Secondary reporting identifies it as Memo CMOH/Samiti/1018 dated 06-11-2026 and says it corrects BAMS to BHMS in the selection wording, but this remains a discovery lead only. No primary evidence has yet shown that the corrigendum leaves the application deadline unchanged. Do not mark the corrigendum as inspected.

**F16 disposition:** PARTIALLY RESOLVED / OPEN. The base notice and original dates are now supported by the official Health Department file; the correction order is still missing. Keep the proposed narrow state correction unapplied until primary corrigendum inspection, public_state contract semantics confirmation and exact owner approval.

## 3. F03 — MVI Technical

Rechecked official PSC sources for a detailed MVI Technical advertisement/scheme:
- Indicative Advertisement 18/2024 confirms direct recruitment to Motor Vehicle Inspector (Technical) in the Transport Department.
- The official 2025 recruitment calendar separately lists MVI Non-Technical Advt. 17/2024 and MVI Technical Advt. 18/2024 with distinct screening dates.
- Targeted searches of the PSC official download/archive did not recover a detailed Technical advertisement or scheme. The official notification archive currently exposes the indicative advertisement entry; absence from search results is not proof that no detailed notice exists.

**F03 disposition:** MVI cycle separation is confirmed; detailed eligibility/scheme remains unverified. No canonical exam row changed.

## 4. Repository and runtime status

PR #15 was independently checked using GitHub metadata: OPEN, DRAFT, UNMERGED; base unchanged; head SHA remains 40dbde6291763e18505a3e863f60ef957e36ce96 at the start of this session. No PR action was taken.

No local Termux runtime was available in this session. No syntax checks, exporter checks or validator runs were claimed. Documentation-only changes do not supersede the owner-reported Session 86/87 runtime evidence or close any acceptance gate.

## 5. Changes and non-changes

This session records the official original notice recovery, corrigendum retrieval limitation, MVI detailed-ad search limitation and refreshed GitHub PR state in project documentation.

No canonical JSON/CSV, generated output, application code, database, Supabase, secrets, Actions, billing, deployment, production or merge changes were made.

## 6. Next actions

1. Obtain the original official Memo 1018 Corrigendum Order PDF from the Purulia district attachment or an official Health Department source; inspect the entire document and confirm whether any dates are amended.
2. If no deadline amendment is found, confirm public_state semantics and request owner approval for the exact two-projection Memo 990 `closing-soon` → `closed` correction before changing canonical records.
3. Continue the six PSC exam records and full 35-exam field-source review; specifically seek a full detailed MVI Technical advertisement/scheme from PSC.
4. Continue F07, WB-DA evidence pointers, source_url provenance, departments, vacancy/post relations, public contract, consumer compatibility, trust/evidence and rollback gates.
5. Preserve the pinned Termux validation procedure and rerun only on the exact final code SHA after any code/data changes.

**Status:** B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED.
