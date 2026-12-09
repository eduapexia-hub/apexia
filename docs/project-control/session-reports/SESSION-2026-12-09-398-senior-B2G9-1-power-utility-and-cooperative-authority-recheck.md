# Senior Session 398 — B2G-9.1 power utility and cooperative authority recheck (2026-12-09)

## Scope
Read-only primary-source recheck for F07 edge #5 (co-operative recruitment), #40 and #42 (WBERC power-utility assignments), and #43 (WBSEDCL assignment to the composite Office Executive family). No canonical data or database changes.

## First-party sources reopened

1. **West Bengal Electricity Regulatory Commission — Functions under section 86, Electricity Act 2003**
   https://www.wberc.gov.in/objectives_and_functions
   - The page identifies WBERC and describes tariff determination, regulation of distribution-licensee procurement, intra-state transmission/wheeling, licensing, dispute adjudication, grid code, service standards and related regulatory functions.
   - Web evidence: turn767174view0, lines 22–23 and 98–130.
   - Source integrity caveat: the currently served page also contained an unrelated third-party spam link in its navigation (line 18). The relevant statutory-function section is coherent with section 86 and the prior Session 127 official-source review, but the site should receive an independent integrity review before relying on unrelated content or treating it as pristine.
2. **WBSETCL Employment Notification REC/2026/04**
   https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf
   - The PDF identifies WBSETCL as a Government of West Bengal Enterprise and REC/2026/04 as its recruitment notification (lines 0–15).
   - It says WBSETCL invites applications for vacancies at its offices through direct recruitment (lines 32–34), and lists Junior Engineer (Electrical) Grade-II and Office Executive (20 vacancies) (lines 55–76).
   - It directs applicants to apply through WBSETCL's Career page (line 142 onward; full application instructions continue in the notice).
   - Web evidence: turn767174view1.
3. **WBSEDCL Notification MPP/2025/04**
   https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/pdf/Careers/Website%20Notification%20w.r.t%20Notification%20No.%20MPP-2025-04%20Dt.%2024.11.2025_27_11.pdf
   - The official notice identifies recruitment for Assistant Manager (HR&A), Assistant Manager (F&A) and Junior Engineer (Electrical) Grade-II under WBSEDCL; it does not list Office Executive.
   - Web evidence: turn767174view3, lines 0–3 and 31–35.
4. **West Bengal Co-operative Societies Rules, 2011**
   https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf
   - Rule 104A: a society's Board may create posts with General Body approval and appoint employees; Co-operative Credit Structure Entities are excluded and have freedom to set recruitment policy.
   - Rule 105: society-notified vacancies exclude those required to be reported to the Co-operative Service Commission; selection committees may hold tests/interviews.
   - Rule 105A: selection committee composition differs by society category and exclusions.
   - Rule 106 and Appendix: general service conditions exclude CCEs; Board is appointing authority; Group D has a separate Board-determined route.
   - Web evidence: turn333830view0, lines 1099–1116; turn333830view2, lines 1156–1215.

## Row-level outcomes

- **#40 — `power-je` → WBERC:** first-party function page confirms WBERC's regulatory mandate, not recruitment. WBSEDCL MPP/2025/04 and WBSETCL REC/2026/04 are separate company-issued recruitment notices. The WBERC conducting edge is contradicted for these cited company cycles; keep WBERC as a regulator entity, not a recruitment actor. Earlier cycles still require their own review.
- **#42 — `power-oe` → WBERC:** same regulator/recruiter distinction. WBSETCL REC/2026/04 directly recruits Office Executives; WBERC has no supported role in that cycle. No universal family-level claim is made.
- **#43 — `power-oe` → WBSEDCL:** MPP/2025/04 covers two Assistant Manager roles and JE Electrical Grade-II, not Office Executive. WBSETCL REC/2026/04 does recruit Office Executives. This makes the current WBSEDCL edge unsupported for the cited Office Executive cycle; it does not prove WBSEDCL never recruited Office Executives in a different cycle. Split by employer and notice before any canonical edit.
- **#5 — `coop-bank` → MSCWB:** the Co-operative Societies Rules confirm several distinct routes. Society Boards create/appoint employees, ordinary society vacancies may be advertised and selected by society committees, Commission-reportable vacancies are a separate route, CCEs have independent recruitment policy, and Group D follows a separate Board route. MSCWB remains unsupported for this co-operative family, but the exact employer, post group, CCE/Fifth Schedule status and Commission-reportability are not known. WEBCSC is not a universal replacement.

## CSV update
Appended four Session 398 columns to `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv`:
- `session398_source_status`
- `session398_first_party_locators`
- `session398_verified_claim_scope`
- `session398_remaining_gap`

Edges #5, #40, #42 and #43 are annotated with the bounded source findings. Other 55 rows are explicitly marked not reverified in Session 398. All Session 394–397 columns and prior dispositions remain intact.

## Binding and safety decisions
- No new cycle IDs or event IDs were created.
- No public relation or authority row was changed. No WBERC edge was removed; no WBSETCL edge was inserted.
- No generic WEBCSC replacement was made for co-operative jobs.
- No canonical JSON, application code, database, schema, auth/RLS, secrets, production, Actions, deployment or billing changed.
- No tests or runtime validation were run.

## Next action
Continue with Primary TET / WBBPE domain and eligibility-vs-recruitment distinction, and WBHRB alternate-domain status. Then review remaining police, municipal, SET and SLST cycle edges. Preserve unresolved domains as unverified; do not infer authority from similar domain strings. B2G-9.1 remains IN PROGRESS.
