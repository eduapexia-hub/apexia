# Senior Session 414 — B2G-9.1 WBMSC 2026 advertisement and employer boundary (2026-12-09)

## Scope
Reverify F07 edge #57 (`wbmsc-services` → `mscwb-org`) with a current, exact WBMSC advertisement and distinguish the Municipal Service Commission from its employer establishments and from the similarly named West Bengal Medical Services Corporation Ltd. No canonical relation or cycle binding is authorised.

## First-party evidence
1. WBMSC Advertisement 02 of 2026, dated 11-03-2026:
   https://mscwbonline.applythrunet.co.in/ApplicationDoc/02of2026.pdf
   - The issuer is named West Bengal Municipal Service Commission; the document identifies "Recruitment Examination, 2026" for Computer Assistant under 13 Development Authorities.
   - It invites applications through the Commission's stated official website, www.mscwb.org, and cites UDMA approvals dated 24-04-2025 and 24-02-2026.
   - It names 13 distinct Development Authorities with one Computer Assistant vacancy each. The method/scheme was to be notified later.
   - Web evidence: turn134270view2, lines 0–12, 21–34, 69–80.
2. UDMA Recruitment and Promotional Rules 2019:
   https://udma.wb.gov.in/public/uploads/act_rules_pdf/recruitment_and_promotional_rules_2019.pdf
   - The rules state Computer Assistant direct recruitment is to be conducted by the Municipal Service Commission.
   - Web evidence: turn546543search7.
3. UDMA Order 127(Law), 03-03-2025:
   https://udma.wb.gov.in/public/uploads/circular_pdf/127%28Law%29-UDMA-3_Mar_25.pdf
   - The order reiterates recruitment for ULB and Development Authority establishments through the West Bengal Municipal Service Commission, with distinct requisition paths for municipalities/notified area authorities and municipal corporations/Development Authorities.
   - Web evidence: turn546543search8.
4. Acronym-collision check: https://wbmsc.gov.in/recruitment-notice.php
   - This site identifies its organisation as West Bengal Medical Services Corporation Ltd., wholly owned by the Government of West Bengal; it is not the West Bengal Municipal Service Commission.
   - Web evidence: turn464243view0, lines 0–3 and 15–22.

## Findings
- F07 #57: WBMSC is a recruitment/selection commission for relevant urban-local-body and Development Authority establishments, not the universal employer.
- Advertisement 02/2026 is an exact candidate cycle for Computer Assistant under 13 Development Authorities, but the broad `wbmsc-services` family edge remains unbound to a single cycle. Do not create a universal cycle or employer edge from this one advertisement.
- The 13 Development Authorities are separately named employing establishments for the advertised posts. Exact appointing-authority details and post-level links remain open.
- Do not conflate `mscwb.org` (Municipal Service Commission) with `wbmsc.gov.in` (Medical Services Corporation Ltd.). Similar acronym text is not evidence of shared identity.
- No cycle IDs, aliases, canonical authority identities, or graph relations were created or changed.

## Ledger update and integrity
Appended four Session 414 columns to the F07 ledger and annotated only edge #57:
- `session414_source_status`
- `session414_first_party_locators`
- `session414_verified_authority_and_cycle_scope`
- `session414_remaining_gap`

Ledger commit: `d9ed6955aa37375d411cf0287ff08b127020d734`. The ledger retains all 59 rows and prior evidence; all other rows are explicitly marked not reverified in Session 414.

## Non-actions and next work
No canonical JSON, database/schema, application code, test/Action, build/runtime, deployment, secrets, billing, PR merge or closure changed. No live external application/test activity was performed.

Next: continue the remaining F07 exact-cycle and role gaps, then reconcile 380 authority-post and 145 exam-post relations and notice-vacancy lineage. B2G-9.1 remains IN PROGRESS; PR #28 remains draft/unmerged. The qualified B2G-9.0 seal remains untouched.
