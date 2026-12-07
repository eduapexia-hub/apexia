# Senior Session 90 — B2G-1 F03/F07/F16 follow-up

**Date:** 2026-12-01  
**Role:** Sole Senior Developer  
**Repository:** eduapexia-hub/apexia  
**Branch:** senior/b2g-1-data-foundation-2026-12-01  
**Starting HEAD:** 023b202dcbef2472cbfc09f7a80bf6c5e8a1c96b  
**PR #15:** independently rechecked OPEN / DRAFT / UNMERGED; base remains senior/b2g-0-blueprint-reconciliation-2026-12-01.  
**Scope:** targeted official PSC source rechecks, F07 edge-model review, F16 corrigendum retrieval attempt, read-only repository verification and documentation-only updates.

## 1. Boundaries

Strict ₹0 budget. No production/Supabase/database changes, no paid resources, no Actions/deployment, no PR merge/base retarget, no canonical data mutation without exact owner approval. B2F G-11 remains deferred. B2G-2 remains blocked until B2G-1 acceptance.

## 2. F16 — official corrigendum retrieval remains blocked

Rechecked the official Purulia notice page and recruitment category. They continue to list Memo CMOH/Samiti/990 with dates 05-11-2026 through 19-11-2026 and a separate “CORRIGENDUM ORDER” attachment. The original Memo 990 PDF remains available from the official Health Department host and confirms application dates 05-11-2026–19-11-2026 and registration deadline 18-11-2026.

Further exact searches for Memo CMOH/Samiti/1018, its 06-11-2026 date and a PDF did not expose a primary-hosted copy. The official notice page itself returns a cache miss when opened through the available web retrieval path; direct container network retrieval is unavailable in this session. Secondary JobAlertCentral reporting continues to identify Memo 1018 and says it changes BAMS to BHMS in the Ayush Doctor selection wording. This remains secondary-only evidence.

**Disposition:** F16 PARTIALLY RESOLVED / OPEN. The actual corrigendum content is not independently inspected; no deadline extension or non-extension conclusion is certified from the corrigendum. Do not change Memo 990 `public_state` or any dates until primary corrigendum inspection, field-contract confirmation and exact owner approval.

## 3. F03 — official PSC source rechecks

New/reconfirmed official PSC evidence:
- JE cycle: detailed Advertisement 09/2022 is explicitly titled “Junior Engineers (Civil/Mechanical/Electrical) Recruitment Examination, 2022”; it describes the Combined Competitive Examination, service cadre and Civil/Mechanical/Electrical branches. The current `sae-psc` generic title and GK/English subject string remain inconsistent with this cycle's own PSC scheme.
- Miscellaneous Services: detailed Advertisement 13/2024 enumerates 19 post categories and defines three successive stages: Preliminary Objective, Final Conventional Written and Personality Test. Existing review's concern about partial post coverage is confirmed.
- Forest Service: PSC recommendation page confirms the exact combined title “West Bengal Forest Service and West Bengal Sub-Ordinate Forest Service Examination, 2018” (Advt. 14/2018). Current record title omits the Sub-Ordinate Forest Service component; direct-entry post coverage still needs the original advertisement.
- ICDS Supervisor: current review's 2019 Female Only AWW/CW scope remains material; do not generalize to all ICDS supervisors.
- MVI Technical 18/2024 vs Non-Technical 17/2024 remains two distinct cycles. Detailed Technical scheme still not recovered.
- KPS original WBSSC 2016 recruitment and PSC succession/finalisation remains supported by prior official/judicial evidence.

No canonical exam rows, source_url fields or authority edges changed. F03 remains HIGH / OPEN. The six identified PSC rows remain review-required; the entire 35-exam population is not source-complete.

## 4. F07 — exact current edge population and role-model blocker

Read-only re-parsing of the branch's public `relations.json` confirms 59 `exam_authority` edges across 35 exam records and **59/59 role values equal `conducting`**. The current authority catalogue mixes commissions, district legal-services bodies, regulators, employer entities and application portals. The existing semantic review documents concrete misclassification risks:
- KPS: original WBSSC recruiting/conducting cycle and PSC successor/finalising role are collapsed; legacy PSC application domain is incorrectly treated as a conducting authority.
- GP/PS: DLSA and WBSLSA are unsupported by the Panchayat & Rural Development district-level selection framework.
- Power JE/OE: WBERC is a regulator, not recruiting employer; WBSETCL and WBSEDCL require employer/cycle-scoped links.
- High Court: Formflix is an application portal, not a conducting body.
- Co-operative recruitment: composite exam and CCE/Group-D statutory exceptions prevent a safe global MSCWB→WEBCSC replacement without exact employer/cycle scope.

**F07 disposition:** HIGH / OPEN. Before canonical patch, define and approve a role vocabulary and cycle/notice-scoped relation model; prepare exact edge diff with source evidence. No bulk role change.

## 5. PR and branch state

PR #15 verified OPEN / DRAFT / UNMERGED; base unchanged. Head at session start: 023b202dcbef2472cbfc09f7a80bf6c5e8a1c96b. No PR actions performed.

## 6. Changes and non-changes

This session adds official PSC source confirmation and current F03/F07/F16 disposition to project-control and review documentation only.

No canonical JSON/CSV, generated output, app code, DB/Supabase, secrets, Actions, billing, deployment, production or PR merge changes. No runtime tests were run; no runtime PASS is claimed.

## 7. Next actions

1. Obtain the official Purulia Corrigendum Order bytes via the official notice attachment or CMOH/Health Department source; inspect full order.
2. If no date extension is shown, confirm `public_state` contract semantics and request exact owner approval before a two-projection Memo 990 state correction.
3. Continue PSC source completeness for all 35 exam rows; resolve detailed MVI Technical scheme and original Forest Service advertisement.
4. Build a role-vocabulary proposal and exact F07 edge diff, preserving employer/cycle granularity and portal/regulator distinction.
5. Continue 348-post source provenance, WB-DA evidence links, 238 withheld post_department rows, zero vacancy_post links, attachment review, public contract/consumer compatibility/trust/rollback gates.
6. Preserve pinned Termux runtime validation; rerun on exact final code SHA after any code/data changes.

**Status:** B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED.
