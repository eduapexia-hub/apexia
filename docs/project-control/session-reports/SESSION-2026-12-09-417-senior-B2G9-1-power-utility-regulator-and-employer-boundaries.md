# Senior Session 417 — B2G-9.1 Power utility, regulator and employer boundaries (2026-12-09)

## Scope
Reverify F07 edges #40 (power-je → WBERC), #42 (power-oe → WBERC), and #43 (power-oe → WBSEDCL). Resolve the recruiter/employer role contradiction using official Department of Power, WBERC, WBSETCL and WBSEDCL evidence. Preserve separate utility cycles; do not create universal family mappings.

## Official evidence
1. Department of Power, Government of West Bengal:
   https://power.wb.gov.in/
   - Describes WBERC as the State Regulatory Commission; WBSETCL as the transmission company; WBSEDCL as the distribution company; and WBPDCL as the generation entity.
   - Web evidence: turn586091search3.
2. WBERC official careers archive:
   https://wberc.gov.in/archive-careers
   - Archive lists consultant (Finance), consultant/junior consultant (Regulatory Affairs), and project engineer recruitment/engagement items. It does not provide evidence that WBERC conducts the WBSETCL or WBSEDCL utility JE/Office Executive cycles discussed here.
   - Web evidence: turn290586view1, lines 20–21 and 90–111.
3. WBSETCL official career index:
   https://www.wbsetcl.in/career.php
   - Identifies the entity as West Bengal State Electricity Transmission Company Limited, a Government of West Bengal enterprise; lists Employment Notification REC/2026/04 dated 25-11-2026.
   - Web evidence: turn290586view2, lines 17–20, 73–80.
4. WBSETCL Employment Notification REC/2026/04:
   https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf
   - Issuer is WBSETCL; directly recruits for its own offices. Includes Junior Engineer (Electrical) Gr-II (100 vacancies) and Office Executive (20 vacancies).
   - Web evidence: turn290586view3, lines 0–34, 55–61, 71–76.
5. WBSEDCL issuer circular MPP/2017/04:
   https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/pdf/Careers/Office_Executive.pdf
   - WBSEDCL's 02-05-2017 circular says Office Executive recruitment under Notification MPP/2017/04 dated 21-04-2017; the circular records 247 vacancies and applications in favour of WBSEDCL.
   - Web evidence: turn290586view5, lines 0–10 and 21–26.
6. WBSEDCL current career index:
   https://portal.wbsedcl.in/irj/go/km/docs/internet/new_website/careers.html
   - Lists Office Executive actions under Notification MPP/2018/05(ii) and the historic MPP/2017/04 Office Executive recruitment.
   - Web evidence: turn586091search5 and turn212619search7.
7. WBSEDCL Notification MPP/2025/04 official notice:
   https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/pdf/Careers/Website%20Notice%20-%20Revised%20Distribution%20of%20Vacancy_02_12.pdf
   - WBSEDCL's 01-12-2026 notice confirms Junior Engineer (Electrical) Grade-II under MPP/2025/04 dated 24-11-2025 and provides revised vacancy distribution (401 total).
   - Web evidence: turn290586view4, lines 0–10 and 26–37.

## Findings
- F07 #40 (`power-je` → `wberc-gov-in`): contradicted for the identified utility recruitment cycles. WBERC is the state regulator; WBSETCL REC/2026/04 and WBSEDCL MPP/2025/04 independently recruit Junior Engineer (Electrical) for their respective utility establishments. Do not replace the broad family edge with a universal utility mapping.
- F07 #42 (`power-oe` → `wberc-gov-in`): contradicted for the identified Office Executive recruitment cycles. WBSEDCL MPP/2017/04 and WBSETCL REC/2026/04 are utility-specific recruitments; WBERC archive evidence instead shows regulator-oriented consultant and project-engineer roles.
- F07 #43 (`power-oe` → `wbsedcl-in`): supported for the exact WBSEDCL Office Executive MPP/2017/04 cycle and separately MPP/2018/05(ii) career lifecycle entries, but the broad power-oe family is overbroad because WBSETCL has its own REC/2026/04 Office Executive cycle. Preserve the WBSEDCL employer support only within its own notice/cycle.
- The Department of Power's entity descriptions establish distinct generation, transmission, distribution and regulatory functions. Similar sector membership is not a shared employer or recruiting identity.
- No canonical cycle IDs, utility identity merges, universal family links, authority relations or graph edges were created/changed.

## Ledger update and integrity
Appended four Session 417 columns to F07 and annotated only edges #40, #42 and #43:
- `session417_source_status`
- `session417_first_party_and_notice_locators`
- `session417_verified_utility_and_cycle_scope`
- `session417_remaining_gap`

Ledger commit: `1f556b3b50b4b9652596f817d7ba866e404821b8`. The ledger retains 59 data rows and all prior evidence. Other 56 rows are marked not reverified in Session 417. No exact-cycle status was promoted or changed.

## Non-actions and next work
No canonical JSON, database/schema, application code, test/Action, build/runtime, deployment, secrets, billing, PR merge or closure changed. No live external application/test activity was performed.

Next: continue the remaining F07 exact-cycle gaps, especially Primary TET and SAE/municipal notice provenance; then reconcile the 380 authority-post and 145 exam-post relation inventories and notice-vacancy lineage. B2G-9.1 remains IN PROGRESS; PR #28 remains draft/unmerged. The qualified B2G-9.0 seal remains untouched.
