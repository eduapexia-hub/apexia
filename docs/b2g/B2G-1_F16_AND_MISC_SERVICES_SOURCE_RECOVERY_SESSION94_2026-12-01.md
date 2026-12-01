# B2G-1 Session 94 — F16 corrigendum route and PSC Miscellaneous syllabus source recovery

**Review date:** 2026-12-01  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `3c8fda6ca28c84cf83bba3a3a429ff1cf68694dd`  
**Disposition:** Evidence-only. No canonical data, code, generated CSV, database, Supabase, production, secret, Actions, billing, deployment, merge or base-branch changes.

## 1. F16 — official Purulia corrigendum link recovered; PDF remains inaccessible

The official Purulia district notice page was opened and inspected:
- Page: https://purulia.gov.in/notice/recruitment-notification-under-department-of-health-family-welfare-office-of-the-chief-medical-officer-of-health-purulia/
- The row for Memo CMOH/Samiti/990 dated 02.11.2026 shows the original attachment and a distinct `CORRIGENDUM ORDER` attachment. It retains the listed application dates 05/11/2026–19/11/2026.
- The page's corrigendum link resolves to this exact first-party attachment URL: https://cdn.s3waas.gov.in/s343ec517d68b6edd3015b3edc9a11367b/uploads/2026/11/17945590181881.pdf

The direct attachment was attempted twice (official page link-follow and direct open). Both attempts timed out before returning PDF bytes. Therefore:
- the primary document's contents, memo number, corrected wording and any deadline effect remain **NOT INSPECTED**;
- the secondary report claiming Memo CMOH/Samiti/1018 dated 06.11.2026 changes BAMS to BHMS in the mode-of-selection wording remains a discovery lead only;
- do not update eligibility, selection wording, dates, deadline or `public_state` from that secondary claim.

The original Health Department Memo 990 PDF remains the primary support for the original application dates and its BHMS/BAMS wording discrepancy. At export date 2026-11-22, end_date 2026-11-19 had passed while stored `public_state` remained `closing-soon`. Memo 1039 is a separate recruitment notice and is not an extension of Memo 990.

**F16 remains PARTIALLY RESOLVED / OPEN.** The exact official corrigendum URL is now known, but the required primary bytes are still unavailable. The stale-state proposal remains un-applied pending full source inspection, contract decision and exact owner approval.

## 2. F03 — official PSC Miscellaneous Services 13/2024 scheme pointer recovered

PSC's official syllabus index was opened:
- https://psc.wb.gov.in/syllabus.jsp
- The index explicitly lists Advertisement 13/2024, “Scheme and Syllabus for Miscellaneous Services Recruitment Examination, 2024”, uploaded 25-04-2026.
- Exact linked PDF URL: https://psc.wb.gov.in/Download?param1=20260425210212_SCHEME_SYLLABUS_13_2024.pdf&param2=advertisement

Following the PDF link timed out before its bytes were returned. This establishes an official first-party syllabus artifact and exact retrieval route, but **does not** establish the paper contents or justify a canonical subjects/stages update without inspecting the PDF.

The current `misc-services` exam row is an undated umbrella record. Its older/generalised stages and seven listed post categories must not be silently conflated with the distinct 2024 cycle: the official 2024 detailed advertisement had already established 19 post categories and Preliminary Objective → Final Conventional Written → Personality Test. The 2024 scheme PDF is now a concrete primary-source retrieval target for the cycle-specific syllabus. Keep the existing row unchanged until cycle identity/normalisation and consumer contract are resolved.

## 3. MVI Technical 18/2024 — index coverage check

The PSC syllabus index currently exposes its list of uploaded schemes and syllabi. The visible index includes the Miscellaneous 13/2024 scheme and other 2024/2025 entries but no MVI Technical Advertisement 18/2024 entry. The official indicative MVI Technical advertisement confirms the post and cycle, but it is not a detailed recruitment advertisement or technical syllabus. This is a bounded negative observation about the inspected index only—not proof that no detailed MVI source exists elsewhere.

MVI Technical eligibility, detailed scheme and syllabus remain **OPEN / UNVERIFIED**. Do not merge Technical 18/2024 with Non-Technical 17/2024.

## 4. Current acceptance implications

- F16 remains open; no `public_state` change is applied.
- F03 gains an exact official syllabus URL for Miscellaneous 13/2024, but PDF content inspection remains outstanding.
- No canonical JSON/CSV/relations/posts/vacancy/authority rows changed.
- B2G-1 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**. B2G-2 remains blocked. B2F G-11 remains deferred/open/not sealed.

## 5. Next actions

1. Retry the official Purulia corrigendum URL from a working browser/download path; preserve the PDF and hash, then inspect every page before disposition.
2. Retrieve and inspect the PSC Miscellaneous 13/2024 scheme PDF; record page-level paper/stage evidence and keep the 2024 cycle separate from prior cycles.
3. Continue the 35-exam first-party source audit and MVI Technical source hunt.
4. Resolve F07 cycle-scoped role contract and every one of the 59 current edges; do not bulk-convert roles.
5. Continue post provenance, WB-DA evidence_url, vacancy/post joins, unreadable attachments, department reconciliation, public contract, compatibility, trust/evidence and rollback reviews.
6. Obtain owner-run final pinned Termux validation and exporter --check on the exact final candidate SHA. Prior Session 86/79 PASS results do not apply automatically to the current candidate.

