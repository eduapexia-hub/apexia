# Senior Session 413 — B2G-9.1 WBHRB current-host and domain-boundary reverification (2026-12-09)

## Scope
Reopen F07 edges #23–24 to verify the current West Bengal Health Recruitment Board (WBHRB) host, distinguish the Department of Health & Family Welfare's application portal, and preserve unresolved legacy-domain provenance. This is a read-only evidence review; no authority merge or cycle binding is authorised.

## First-party evidence inspected
1. WBHRB current homepage: https://www.wbhealthprotal.org/
   - The live homepage identifies itself as the West Bengal Health Recruitment Board and explicitly labels itself the Board's "Only Official Website".
   - It exposes Online Application, Download Interview Call Letter, Notices and Tenders sections.
   - Its notice list contains post-specific advertisements and follow-up notices, including R/FSO/48/2022, R/Homoeopathic Medical Officer/5/2024, R/Professor GCoN-Direct/23/2023, and multiple memo references ending HRB SEC / Department of H&FW.
   - Web evidence: turn134270view0, lines 2–16 and 21–30, 33–52.
2. Department of Health & Family Welfare applicant portal: https://hr.wbhealth.gov.in/ApplicantLogin/
   - The live page labels itself Department of Health and Family Welfare, Government of West Bengal, and presents an online application system for multiple district/programme posts.
   - The inspected page does not identify itself as WBHRB, nor provide a first-party redirect or domain-ownership statement linking it to hrb.wb.gov.in or wbhrb.in.
   - Web evidence: turn134270view1, lines 4–15 and 28–43, 56–74.
3. Prior Session 399 first-party WBHRB About/archive evidence remains in the Session 399 report. It described the Board's selection/recommendation remit for direct recruitment where the appointing authority is Government in H&FW or a subordinate authority. This session does not broaden that remit or infer a universal employer.

## Findings
- F07 #23, `hrb-services` → `hrb-wb-gov-in`: the current WBHRB identity and the official `wbhealthprotal.org` host are reconfirmed. The Board publishes post-specific recruitment advertisements and follow-up notices. The candidate host `hrb.wb.gov.in` remains unverified as a current or historical official domain; no migration, redirect, DNS/ownership, archive or historic authorisation proof was recovered.
- F07 #24, `hrb-services` → `wbhrb-in`: `wbhrb.in` remains an unresolved alternate-domain observation. The Board's current "Only Official Website" statement does not prove that the alternate domain was never historically authorised.
- The separate `hr.wbhealth.gov.in/ApplicantLogin` portal is Department-branded and cannot be used as proof that either alternate WBHRB domain belongs to the Board.
- Keep the WBHRB selection/recommendation function distinct from appointing employers and post-specific cycles. `hrb-services` remains a composite family, not a single universal examination cycle.
- No cycle IDs, alias identities, authority merges, or canonical relations were created or changed. Both edges remain unbound to exact cycle/notice.

## Ledger update and integrity
Appended four Session 413 columns to `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv` and annotated only edges #23 and #24:
- `session413_source_status`
- `session413_first_party_locators`
- `session413_verified_authority_and_portal_scope`
- `session413_remaining_gap`

Verified by local CSV parsing before write: 59 data rows, 92 columns on every row, zero row-width drift. The 37 exact-cycle/notice-unbound rows remain unbound; this session creates no cycle binding. Other 57 rows are explicitly marked not reverified in Session 413. Prior evidence columns are retained unchanged.

Ledger commit: `c209c3c2576b869eea859b0358e7535d32481284`.

## Non-actions and next work
No canonical JSON, authority identity, cycle ID, graph relation, database/schema, application code, test/Action, build/runtime, deployment, secrets, billing, PR merge or PR closure changed. No production or live external tests were run.

Next: continue remaining F07 evidence gaps (municipal, police, Primary TET, power-sector and SAE boundaries), then review the 380 authority-post and 145 exam-post relation inventories and notice-vacancy lineage. B2G-9.1 remains IN PROGRESS; PR #28 remains draft/unmerged. Do not reopen the qualified B2G-9.0 seal.
