# Senior Session 418 — B2G-9.1 Primary TET cycle and domain identity boundary (2026-12-09)

## Scope
Reverify F07 edges #46 (primary-tet → wbbeprimary.org) and #47 (primary-tet → wbbpe.wb.gov.in). Establish the Board's actual TET-conduct role, distinguish eligibility tests from teacher appointment recruitment, and determine whether the observed alternate host `wbbeprimary.org` is proven to be a WBBPE-owned/official domain. No domain merge or canonical cycle binding is authorised.

## First-party evidence
1. WBBPE current official event/about page:
   https://wbbpe.wb.gov.in/pages/event_details.html
   - Identifies the West Bengal Board of Primary Education as an autonomous body under the Government of West Bengal, Department of School Education, established under the West Bengal Primary Education Act, 1973.
   - Confirms TET-2022 for Classes I–V was held 11-12-2022, result published 10-02-2023, and eligibility certificates issued 29-04-2023.
   - The current government site links Board User Login and Institute User Login to `www.wbbprimaryeducation.org`.
   - Web evidence: turn365742view2, lines 2–3, 14–22.
2. WBBPE issuer notification 1945/WBBPE/2023 dated 13-09-2023:
   https://wbbpe.wb.gov.in/file/notification%20for%20conducting%20TET-2023%20-%20website_0001.pdf
   - Explicitly states WBBPE will conduct Primary TET-2023 under its statutory powers; this is an eligibility test, not an appointment recruitment process.
   - Identifies `www.wbbprimaryeducation.org` as the Board website and the application host.
   - Expressly states TET qualification alone confers no enforceable right to recommendation/appointment as Assistant Teacher.
   - Web evidence: turn365742view0, lines 0–10, 32–38, 50–55.
3. WBBPE issuer rescheduling notification 2259/WBBPE/2023 dated 04-12-2023:
   https://wbbpe.wb.gov.in/file/Notification_Re-scheduling_TET-2023.pdf
   - Confirms the same TET-2023 cycle was rescheduled from 10-12-2023 to 24-12-2023.
   - Web evidence: turn926252search7.
4. WBBPE issuer TET-2022 certificate notification 977/WBBPE/2023 dated 29-04-2023:
   https://wbbpe.wb.gov.in/file/Notification-Pertaining_issuance_TET-2022EligibilityCert_29042023.pdf
   - Confirms WBBPE issued TET-2022 eligibility certificates through its named Board websites, including `wbbprimaryeducation.org`.
   - Web evidence: turn278070search3.
5. WBBPE current official notice index:
   https://wbbpe.wb.gov.in/notice.html
   - Lists distinct notices for TET-2022, Primary Teacher Recruitment-2022, TET-2023 and subsequent recruitment-related actions; this supports keeping eligibility tests separate from appointment recruitment.
   - Web evidence: turn365742view3, lines 14–20 and relevant dated notice entries.
6. Observed alternate domain:
   https://wbbeprimary.org/public/home
   - The site displays WBBPE-labelled TET-2022/TET-2023 and teacher-recruitment portal content.
   - Web evidence: turn365742view4, lines 4–31 and 35–58.
   - However, the reviewed issuer-authored WBBPE notices and current government-site links name `wbbprimaryeducation.org`, not `wbbeprimary.org`. No first-party ownership, migration, redirect, or equivalence evidence was found tying the two different domains together.

## Findings
- F07 #47 (`primary-tet` → `wbbpe.wb.gov.in`): WBBPE's role as the Primary TET conducting body is confirmed for TET-2022 and TET-2023. These are separate eligibility-test cycles. TET qualification is only an eligibility condition for a later teacher-recruitment process, not an appointment or recommendation in itself.
- F07 #46 (`primary-tet` → `wbbeprimary.org`): remains unresolved as an official host identity. First-party WBBPE notices name `wbbprimaryeducation.org` (different spelling/domain), and the current official WBBPE site links to that host for Board/Institute login. The observed `wbbeprimary.org` site presents Board-labelled content, but the evidence reviewed does not prove that it is the same host, an official alias, or a migrated domain. Do not silently correct the spelling or merge the domains.
- Primary Teacher Recruitment-2022/2025 notices are distinct from TET eligibility-test notices. Do not treat the TET authority relation as blanket teacher appointment/recruitment authority for every downstream cycle.
- No cycle IDs, domain aliases, authority identities or canonical graph relations were created/changed.

## Ledger update and integrity
Appended four Session 418 columns to F07 and annotated only edges #46 and #47:
- `session418_source_status`
- `session418_first_party_and_notice_locators`
- `session418_verified_board_test_and_host_scope`
- `session418_remaining_gap`

Ledger commit: `c9a147b720e4103d5335890e1b25024c3c9d9f8a`. The ledger retains 59 data rows and all prior evidence. Other 57 rows are marked not reverified in Session 418. No exact-cycle status was promoted or changed.

## Non-actions and next work
No canonical JSON, database/schema, application code, test/Action, build/runtime, deployment, secrets, billing, PR merge or closure changed. No live external application/test activity was performed.

Next: continue the remaining F07 SAE/PSC and municipal notice provenance gaps; separately resolve the wbbeprimary.org domain ownership question with first-party migration/ownership proof; then reconcile the 380 authority-post and 145 exam-post relation inventories and notice-vacancy lineage. B2G-9.1 remains IN PROGRESS; PR #28 remains draft/unmerged. The qualified B2G-9.0 seal remains untouched.
