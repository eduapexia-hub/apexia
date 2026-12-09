# Senior Session 408 — B2G-9.1 ICDS Supervisor and Miscellaneous Services cycle reconciliation (2026-12-09)

## Instruction and recovered context
Continued the owner's standing instruction to advance the active B2G-9.1 workstream. Recovered `ApexJobMasterGPT.md`, the session archive index, current state, Session 406/407 reports, PR #28 and the 59-edge F07 reconciliation ledger. The work remained read-only source reconciliation with append-only evidence annotations. No canonical identity, cycle, notice, employer or relation IDs were created or changed.

## Repository checkpoint
- Repository: `eduapexia-hub/apexia`
- Branch: `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`
- Starting PR head: `629cad3d9cdd033acd5a18527babbf03cdd76e06`
- Session 408 evidence-ledger commit: `dc7189388798aa4bf1f8a17b832b53b3f91eeeb3`
- PR #28: OPEN / DRAFT / UNMERGED.
- B2G-9.1 remains IN PROGRESS.

## First-party evidence checked 2026-12-09

### F07 edge #25 — ICDS Supervisor
- PSC issuer-authored detailed Advertisement 8/2019 identifies direct recruitment to Supervisor (Female only) of ICDS under the Department of Women & Child Development and Social Welfare, Government of West Bengal:
  https://psc.wb.gov.in/Download?param1=Ad_20190904171139_8-2019.pdf&param2=advertisement
- PSC-hosted scheme/announcement names the same 2019 examination and confirms preliminary, mains and viva-voce stages:
  https://psc.wb.gov.in/Download?param1=syl_20190905130058_2707006_2019.pdf&param2=advertisement
- The detailed advertisement states 2,954 vacancies and the direct-recruitment scope. PSC is the conducting/selection body; the department is the named service/department context, not PSC.
- Existing Session 397 official final-result and residual-panel evidence is retained as earlier evidence; this session does not overstate it as proof of a new cycle.
- Disposition: strong evidence for the 2019 candidate cycle; generic family edge remains UNBOUND_TO_EXACT_CYCLE_OR_NOTICE. Appointment chain and later independent cycles remain open.

### F07 edge #32 — Miscellaneous Services
- PSC detailed Miscellaneous Services Recruitment Examination 2023, Advertisement 11/2023, dated 03-10-2023:
  https://www.psc.wb.gov.in/Download?param1=An_20231009112256_DetailedAdvtMisc2023Updated.pdf&param2=advertisement
- PSC detailed Miscellaneous Services Recruitment Examination 2024, Advertisement 13/2024:
  https://psc.wb.gov.in/Download?param1=Cur_20260425130515_DetailedAdvt132024.pdf&param2=advertisement
- PSC indicative 2024 notice dated 23-12-2024:
  https://psc.wb.gov.in/Download?param1=An_20241223111338_Indicative_Misc.pdf&param2=advertisement
- The detailed issuer-authored notices confirm separate 2023/Advt. 11/2023 and 2024/Advt. 13/2024 examination cycles. Both describe a multi-department set of posts and preliminary, final written and personality-test stages. The 2024 detailed notice expressly continues its 23-12-2024 indicative advertisement.
- PSC is the conducting/examination body. The listed posts span multiple government departments; PSC must not be treated as a universal employer.
- Disposition: preserve both annual cycles as distinct candidate cycles. The generic family edge remains unbound pending post-specific employer/requisition/appointment mapping and approved canonical cycle modelling.

## F07 ledger and integrity
- Appended four Session 408 evidence columns: `session408_source_status`, `session408_first_party_locators`, `session408_verified_role_and_cycle_scope`, `session408_remaining_gap`.
- Annotated exactly two rows: #25 ICDS Supervisor and #32 Miscellaneous Services.
- All other 57 rows explicitly carry `NOT_REVERIFIED_SESSION408`.
- The 59-row denominator and all prior session columns/dispositions are retained. No canonical IDs, relation arrays, JSON, application data or database were changed.
- The exact-cycle-unbound count remains 37; this session does not reduce it by treating candidate-cycle evidence as canonical binding.

## Tests, actions and non-actions
- No application tests, builds or GitHub Actions were run; no test pass is claimed.
- No application code, canonical JSON/data, DB/schema/migrations, auth/RLS/secrets, live writes, deployment, billing, merge or PR closure.
- No independent human review or browser/device/runtime check was performed.

## Next action
Continue the remaining F07 source/identity rows, prioritising the High Court authority/portal identity and unresolved PSC/MSCWB rows with exact issuer evidence. Preserve contradictions and unresolved roles. Once the 59-edge pass is complete, begin separate denominator-backed reconciliation of the 380 authority-post and 145 exam-post legacy edges. Keep B2G-9.1 IN PROGRESS; do not infer cycle-specific joins.
