## Session 93 additional F03 investigation — ICDS Supervisor 2019

PSC first-party records were opened and inspected:
- Important Announcement No. 95 P.S.C./Con., 12-04-2023: https://psc.wb.gov.in/Download?param1=An_20230413121946_AnnICDSAWW.pdf&param2=advertisement
- Schedule of Viva-Voce Test, 03-03-2023: https://psc.wb.gov.in/Download?param1=20230303124048_SCHEDULE.pdf&param2=advertisement
- Notice A-108-P.S.C.(A), 21-08-2024: https://psc.wb.gov.in/Download?param1=An_20240821144114_ICDS_19.pdf&param2=advertisement

They establish ICDS Supervisor (Female Only) Examination (for AWWs/CWs), 2019 / Advt. 08/2019 and Written Examination -> Viva-Voce. The generic Preliminary/Mains stages in the current exam row are unsupported. Subject/syllabus remains open pending the original detailed notification. Exact evidence: docs/b2g/B2G-1_F03_ICDS_SUPERVISOR_2019_SOURCE_RECHECK_SESSION93_2026-12-01.md. F03 ICDS title/scope/stage evidence resolved; no canonical row or runtime changes.

## Session 93 additional F03 investigation — Forest Service 2018

After the KPS evidence work, a separate first-party source recovery was completed for the flagged forest-service row. PSC detailed Advertisement 14/2018 was opened and inspected:
https://pscwbapplication.in/pdf18/ad-Recruit-WB-FOREST-SERVICE%26WB-SUB-ORDINATE-FOREST-SERVICE-EXAM18.pdf

It establishes the exact combined title “West Bengal Forest Service and West Bengal Sub-ordinate Forest Service Examination, 2018”; recruitment to both WBFS and WBSFS; Preliminary objective MCQ, Main conventional written and Personality Test; and 10 WBFS / 172 WBSFS vacancies. The current “Forest Ranger, Deputy Conservator” post labels do not match the advertisement's service-level scope. Paper-wise subjects are not enumerated in this four-page advertisement and remain unverified. Exact evidence and proposed row correction: docs/b2g/B2G-1_F03_FOREST_SERVICE_2018_SOURCE_RECHECK_SESSION93_2026-12-01.md.

F03 forest-service title/scope/stages evidence is resolved; subject/syllabus remains open. No canonical row or runtime change. F03 overall remains HIGH / OPEN; B2G-1 not accepted.

# Senior Session 93 — B2G-1 KPS 2016 authority succession evidence

Date: 2026-12-01  
Branch: senior/b2g-1-data-foundation-2026-12-01  
Starting HEAD: 9e0bcadaa4ee96b91dc562d9f5cb73997702ece1
Last verified repository/PR checkpoint before report finalization: c43aa9fb2ab640f65ce9bc505204bbbe122e1159  
Evidence document commit: 9292a04da943f152e33b76cf4e060699ff7b8f9b
Substantive documentation/control updates verified through HEAD: 8832de607a1ce956b08ad96594f5e65264f52359

## Work performed

- Re-read live KPS exam row, KPS exam_authority edges and authority catalogue.
- Inspected the 2017 Kolkata Gazette Repealing Act and commencement notification. Section 3 transfers WBSSC selection/appointment processes to PSC West Bengal and requires PSC to execute the remaining process; commencement is 01-09-2017.
- Opened WBAT O.A. 536/2018 judgment. It confirms Advertisement 04/WBSSC/2016, the 150-mark written scheme (120 MCQ + 30 English précis), written exam date 18-12-2016 and PSC's takeover.
- Opened PSC's official final result dated 06-10-2018. It expressly states KPS Recruitment Examination 2016 was conducted by erstwhile WBSSC and finalized by WBPSC.
- Confirmed no distinct historical WB Staff Selection Commission entity exists in authorities.json. Existing WBSSC-like domain records point to the distinct West Bengal Central School Service Commission and must not be reused.
- Found a third-party reproduction of the original detailed KPS advertisement. It corroborates Part I subjects, English précis, document verification and 15-mark interview; these details are explicitly secondary-only.

## Disposition

- F07 KPS evidence subtask: RESOLVED for historical identity, statutory handoff and finalization. Canonical model implementation remains open.
- F03 KPS evidence subtask: PARTIALLY RESOLVED. Exact cycle and written structure are primary-source supported; Part I subject breakdown and document-verification wording remain secondary-source only.
- Proposed cycle-aware relation: WBSSC (new historical entity) recruiting_authority + exam_conducting_body; PSC successor_finalising_authority; remove duplicate legacy wbpsc.gov.in edge.
- Exact evidence and before/after proposal: docs/b2g/B2G-1_KPS_2016_AUTHORITY_SUCCESSION_SESSION93_2026-12-01.md.

## Safety and verification

No canonical JSON/CSV/relations/posts/authority rows, application code, generated files, DB, Supabase, production, deployment, secrets, billing or Actions were changed. No runtime tests were run. The 59 current exam_authority edges remain unchanged. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 remains blocked; B2F G-11 remains deferred.

## Next actions

1. Obtain exact owner approval for role vocabulary and cycle-aware contract before canonical relation edits.
2. Seek first-party archival copy of original 2016 detailed WBSSC advertisement; keep secondary details qualified until found.
3. Continue remaining F07 relationships and F03 exam rows.
4. Continue F16, post provenance, vacancy, department, contract, consumer, trust/evidence and rollback gates.
5. Run final pinned Termux validator and static CSV check on exact candidate SHA; reconcile every gate before acceptance.
