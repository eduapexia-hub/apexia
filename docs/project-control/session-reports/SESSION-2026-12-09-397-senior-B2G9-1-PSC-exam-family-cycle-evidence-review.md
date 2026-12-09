# Senior Session 397 — B2G-9.1 PSC exam-family cycle evidence review (2026-12-09)

## Scope and guardrails
Read-only first-party evidence review for eight unbound PSC edges in the 59-edge F07 ledger: #1 Audit and Accounts, #3 Clerkship, #7 Fire Operator, #25 ICDS Supervisor, #28 Judicial Service, #32 Miscellaneous Services, #38 Motor Vehicles Inspector, #55 WBCS. No canonical relationship or database change is authorized.

## Primary sources inspected

1. **Audit and Accounts — Advertisement 12/2021**
   - Detailed official advertisement and scheme:
     https://psc.wb.gov.in/Download?param1=An_20220207123607_ADVT_12-2021_AACC_advt_Syllabus.pdf&param2=advertisement
   - Official examination programme:
     https://psc.wb.gov.in/Download?param1=An_20230922164312_ProgramWBAAS2021.pdf&param2=advertisement
   - The advertisement states PSC will hold the 2021 recruitment examination; identifies Finance Department as the department for the cadre; and states the personality test will be held at the PSC office (Web refs turn363769view0, turn144298search16).
2. **Clerkship — Advertisement 12/2024**
   - Indicative notice:
     https://psc.wb.gov.in/Download?param1=An_20241223111215_Indicative_Clerkship.pdf&param2=advertisement
   - PSC states it will hold the Clerkship Examination 2024 and recruitment will be made to certain Government of West Bengal posts (turn363769view1).
3. **Fire Operator — Advertisement 15/2018**
   - Official PSC candidate-document notice:
     https://psc.wb.gov.in/Download?param1=An_20230303182912_List_compressed.pdf&param2=advertisement
   - Official PSC recommendation page:
     https://psc.wb.gov.in/recommendation.jsp
   - The notice names the Fire Operator Recruitment Exam 15/2018; the recommendation page describes candidates recommended for West Bengal Fire Services under the Department of Fire and Emergency Services (turn363769view2, turn439767search2).
4. **ICDS Supervisor — Advertisement 08/2019**
   - Official PSC final-result announcement:
     https://psc.wb.gov.in/Download?param1=An_20230127165609_ICDS.pdf&param2=advertisement
   - Official residual-panel extension:
     https://psc.wb.gov.in/Download?param1=An_20240821144114_ICDS_19.pdf&param2=advertisement
   - PSC's announcement identifies the 2019 recruitment exam and its final result; the later notice identifies the Women & Child Development and Social Welfare Department (turn363769view3, turn439767search12).
5. **Judicial Service — Advertisement 9/2024**
   - Indicative notice:
     https://psc.wb.gov.in/Download?param1=An_20241209115217_Indicative_jud_9_2024.pdf&param2=advertisement
   - Scheme/syllabus locator:
     https://psc.wb.gov.in/Download?param1=20250813164846_SS_WBJS_2024.pdf&param2=advertisement
   - PSC states it will hold the 2024 examination for recruitment to Civil Judge (Junior Division); the official syllabus index and linked scheme identify Ad 9/2024 (turn363769view5, turn837189view2).
6. **Miscellaneous Services — Advertisement 13/2024**
   - Detailed advertisement:
     https://psc.wb.gov.in/Download?param1=Cur_20260425130515_DetailedAdvt132024.pdf&param2=advertisement
   - Scheme/syllabus:
     https://psc.wb.gov.in/Download?param1=20260425210212_SCHEME_SYLLABUS_13_2024.pdf&param2=advertisement
   - The detailed notice states PSC will hold the examination and lists posts across multiple Government departments; it describes the preliminary, final written and personality-test stages (turn363769view4, turn914218view4).
7. **Motor Vehicles Inspector — Advertisements 17/2024 and 18/2024**
   - Non-Technical:
     https://psc.wb.gov.in/Download?param1=An_20241227154903_Ind17-2024.pdf&param2=advertisement
   - Technical:
     https://psc.wb.gov.in/Download?param1=An_20241231185107_18_24_Indicative-MVI%28Tech%29.pdf&param2=advertisement
   - Both are PSC-issued indicative advertisements for direct recruitment under the Transport Department, but they are distinct post/cycle notices (turn439767search9, turn363769view7).
8. **WBCS — Advertisement 08/2024**
   - Official scheme/syllabus:
     https://psc.wb.gov.in/Download?param1=20251114121739_SCHEME_SYLLABUS-2024_Final.pdf&param2=advertisement
   - The PSC document identifies the 2024 WBCS examination and its preliminary, main and personality-test scheme (turn363769view6).

## Row-level outcomes

- #1 Audit and Accounts: PSC's 12/2021 advertisement and programme establish one exact candidate cycle and PSC examination administration. Finance Department is identified as the department for the cadre. The generic exam-family row remains unbound because other Audit & Accounts cycles exist (including 2022).
- #3 Clerkship: 12/2024 indicative advertisement establishes PSC as the holder of the 2024 examination and identifies recruitment to Government posts. Post/dept breakdown and detailed notice still needed.
- #7 Fire Operator: 15/2018 notice and recommendation establish PSC involvement in that recruitment and Fire Services / Fire & Emergency Services Department context. These later records do not independently establish the full original exam-conducting instrument or every cycle.
- #25 ICDS Supervisor: 08/2019 result announcement and residual-panel notice establish PSC administration of the 2019 recruitment examination/result and identify the Women & Child Development and Social Welfare Department. Do not generalize across AWW/CW or other recruitment routes.
- #28 Judicial Service: 9/2024 indicative notice establishes PSC holding the 2024 examination for Civil Judge (Junior Division). Judicial appointment/recommendation and High Court/Governor functions remain distinct and unresolved in this edge.
- #32 Miscellaneous Services: 13/2024 detailed advertisement establishes PSC holding the examination, with posts across numerous Government departments. It confirms a multi-employer family, not one employer.
- #38 MVI: 17/2024 Non-Technical and 18/2024 Technical are separate PSC-issued notices for Transport Department posts. Do not treat these as one cycle.
- #55 WBCS: 08/2024 scheme establishes PSC examination administration for the 2024 WBCS cycle. The family contains multiple annual cycles and group/service appointments remain post-specific.

## CSV update
Appended four Session 397 columns to `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv`:
- `session397_exact_advertisement_candidates`
- `session397_first_party_evidence`
- `session397_role_and_scope_finding`
- `session397_remaining_gap`

Eight rows (#1, #3, #7, #25, #28, #32, #38, #55) carry exact advertisement candidate evidence. The remaining 51 rows are explicitly marked not reverified in Session 397. All previous session columns and dispositions were retained.

## Binding and safety decisions
- No canonical `cycle_id` or `notice_or_advertisement_id` field was populated: the public exam rows are family-level abstractions and several have multiple candidate cycles or distinct subtypes. The new CSV columns are evidence candidates only, not approved graph bindings.
- No public `exam_authority` edge, canonical JSON, database, schema, authority identity or application code changed.
- No role was silently changed from `conducting`; the report preserves the need to distinguish exam administration, recruiting recommendation, employer, and appointment authority.

## Non-actions and next step
No tests, Actions, builds, HTTP/browser/runtime/device checks, DB operations, deployment, billing, merge or PR closure.

Continue with non-PSC edge families and the remaining 37 unbound rows. Prioritise contradictory or unresolved role edges: MSCWB cooperative bank/municipal recruitment, WBERC power-service edges, alternate WBHRB and Primary TET domains, and WBBPE test vs appointment distinction. Reopen exact primary notices before proposing any edge/cycle change. B2G-9.1 remains IN PROGRESS.
