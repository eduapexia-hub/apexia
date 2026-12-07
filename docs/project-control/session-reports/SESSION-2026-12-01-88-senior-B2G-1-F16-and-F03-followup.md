# Senior Session 88 — B2G-1 F16 disposition and F03 source follow-up

**Date:** 2026-12-01  
**Role:** Sole Senior Developer  
**Repository:** eduapexia-hub/apexia  
**Branch:** senior/b2g-1-data-foundation-2026-12-01  
**Starting branch commit:** c36e7e59cb713632cf129bfe38c1ebd563b1aca0  
**PR #15:** OPEN / DRAFT / UNMERGED (latest repository handover; no merge action)  
**Scope:** F16 Purulia notice-state review, consumer-path inspection, targeted F03 MVI primary-source follow-up, and continuity records. Read-only with respect to canonical application data.

## 1. Recovery and operating constraints

Read the Library master prompt ApexJobMasterGPT.md in full (136 lines), the session archive index, current state, roadmap, work register, blockers, acceptance gates, decisions, junior queue and B2G-1 supporting artifacts. Confirmed sole-senior workflow, zero-cost constraint, no production/Supabase mutation, no merge/deploy/Actions, and B2F G-11 remains deferred. No junior task is assigned for this work; no junior work was initiated.

Current task branch confirmed as senior/b2g-1-data-foundation-2026-12-01. Latest recorded commit at start was c36e7e59cb713632cf129bfe38c1ebd563b1aca0. PR #15 is identified by its GitHub URL and issue number 15; connector search did not expose authoritative state fields, so status is retained from repository control records and not independently re-certified in this session.

## 2. F16 — Purulia Memo CMOH/Samiti/990

Reopened the official Purulia recruitment category and its indexed notice record. It identifies Memo 990, dated 02-11-2026, with application dates 05-11-2026 to 19-11-2026 and a separate Corrigendum Order attachment. The same official listing separately identifies Memo 1039 (19-11-2026 to 03-12-2026). This confirms that Memo 1039 is a separate cycle, not an extension of Memo 990.

Repository record:
- vac-007 / notice_key recruitment-notification-under-department-of-health-family-welfare-office-of-the-98584f30.
- end_date=deadline=2026-11-19; relations.meta.exported_on=2026-11-22.
- Both internal and public notice rows retain public_state=closing-soon.

Consumer inspection:
- app/jobs/_gen/build.mjs derives current application-window state using C.windowStatus(v, TODAY); its comments explicitly say the stored public_state is not used for generated page status.
- The static notices.csv projection does expose the stored state.
- The offline validator flags the snapshot mismatch because 2026-11-19 precedes the 2026-11-22 export date.

The official district page and PDF were not retrievable as bytes in the browser path. The page's indexed result does establish the dates and the existence of the corrigendum link, but not its complete contents. Secondary reporting suggests a BAMS→BHMS wording correction only; not treated as primary evidence.

**Disposition:** F16 PARTIALLY RESOLVED / OPEN. Narrow proposal: retain dates and change only Memo 990 public_state to closed in both canonical projections, but only after inspecting the official corrigendum and receiving specific approval for the canonical correction. No mutation applied. Detailed memo: docs/b2g/B2G-1_F16_NOTICE_STATE_DISPOSITION_2026-12-01.md.

## 3. F03 — MVI Technical source follow-up

Recovered the official PSC indicative Advertisement 18/2024 PDF. It explicitly identifies direct recruitment to Motor Vehicle Inspector (Technical) in the Transport Department, dated 31-12-2024. PSC's official 2025 recruitment calendar separately lists MVI (Non-Technical), Advertisement 17/2024 and MVI (Technical), Advertisement 18/2024, with distinct screening-test dates. This strengthens the existing conclusion that the current generic mvi record conflates two recruitment cycles.

Sources:
- https://psc.wb.gov.in/Download?param1=An_20241231185107_18_24_Indicative-MVI%28Tech%29.pdf&param2=advertisement
- https://www.psc.wb.gov.in/notification_announcement.jsp
- https://www.psc.wb.gov.in/Download?param1=An_20250116121053_WBPSC_Calender_2025_updated.pdf&param2=advertisement

The indicative advertisement does not contain the full detailed eligibility/scheme; it proves the distinct cycle/post identity only. No canonical exam row was changed. F03 remains HIGH / OPEN.

## 4. Repository changes and verification

Planned documentation-only additions:
- docs/b2g/B2G-1_F16_NOTICE_STATE_DISPOSITION_2026-12-01.md
- This Session 88 report.
- Update archive README, SESSION_LOG, CURRENT_STATE, BLOCKERS, EVIDENCE_INDEX and B2G-1 work-register row to reflect the verified findings and exact remaining gates.

No application code, canonical JSON/CSV, generated output, database, Supabase, secrets, Actions, billing, deployment or merge changes. No runtime tests were run because no code changed and no local Termux execution was performed in this session.

## 5. Remaining work and next action

1. Obtain and inspect the original Purulia Corrigendum Order PDF; do not rely on secondary summaries.
2. If the deadline is unchanged, request owner approval for the exact Memo 990 two-projection public_state: closing-soon → closed patch, then update the canonical source and regenerate/check the static CSV using the guarded exporter.
3. Continue F03 across all 35 exam rows; complete cycle-specific evidence for six PSC rows and obtain full detailed MVI Technical scheme/advertisement if published.
4. Continue F07 role vocabulary/edge modelling, WB-DA evidence pointers, exam/post provenance, departments and vacancy relations.
5. Complete data-contract, compatibility, trust/evidence and rollback gates; rerun exact-SHA validation and obtain owner acceptance.

**Status:** B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED.

## 6. Ending repository checkpoint

After the Session 88 report, F16 memo, exam semantic addendum and project-control updates were committed, the branch was independently re-read from GitHub. The verified checkpoint HEAD was `16ad5c92bfd353d7b00daa049fc57d1fcac4f32a`. Comparing this checkpoint with the tested application-code SHA `695eda0cca629964ad060b9a8d5fad247f004c83` showed 38 commits ahead, zero behind, and only documentation/project-control paths changed (16 paths; no application-code or canonical-data path). This comparison is repository evidence, not a rerun of the Termux validators. The report-index and session-report finalization commit follows this checkpoint.
