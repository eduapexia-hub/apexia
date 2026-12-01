# Senior Session 82 — B2G-1 special-education source adjudication

**Date:** 2026-12-01  
**Role:** Senior / sole developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Starting HEAD:** `65a2aa4dc24424fc82b87338038122b7cc1617f8`  
**Ending work HEAD before final report metadata commit:** `8ab30453f80d0e22ae2ba1f69b57b8de2c1aac6a`  
**Documentation change:** `docs/b2g/B2G-1_POST_REMAINDER_TRIAGE_2026-12-01.md` updated in commit `dfcfb76a88c86fed76ed63316503fb436a9c27ec`

## 1. Scope and recovered state

Continued B2G-1 from Session 81. Read the remaining-post triage, Session 81 report, project-control state, archive and PR #15. The 11 internally untraced posts remain without an accepted external source record. This session focused on the generic Special Education Teacher row, which the triage had identified as conflating school-level streams.

B2G-1 remains IN PROGRESS / NOT ACCEPTED. B2G-2 remains blocked. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. B2F and M5 remain unaccepted.

## 2. First-party source findings

### WBBPE primary-school stream
The official West Bengal Board of Primary Education notice index lists:
- 15-09-2025: recruitment notification for direct recruitment of Special Education Teachers in Primary Schools;
- 12-03-2026: verification, interview and classroom-teaching demonstration notice for Special Education Teachers in Primary Schools;
- 09-03-2026: TET result under the West Bengal Primary School Special Education Recruitment Rules, 2025.

Official source: https://wbbpe.wb.gov.in/pages/notice.aspx

### WBCSSC school-recruitment stream
The official West Bengal Central School Service Commission follow-up notice dated 30-10-2026, Memo No. 1956/L-11110/CSSC/ESTT/2026, confirms a separate 1st SLST, 2025 Special Education Teachers recruitment and cites the original notification Memo No. 1702/7002/CSSC/ESTT/2025 dated 09-09-2025.

Official follow-up PDF: https://old.westbengalssc.com/sscorg/wbssc/download/notice/Notice_Special_Education_Teacher_2_November_2026.pdf

Qualification: the original 09-09-2025 recruitment advertisement was not independently retrieved in this session. The follow-up notice establishes a separate WBCSSC recruitment stream, but the exact level breakdown and post-to-cycle mapping were not independently established from the original advertisement.

## 3. Adjudication

The generic `special-education-teacher-school` row cannot safely be treated as one exact, single-authority recruitment identity. First-party evidence establishes at least a WBBPE primary-school stream and a separate WBCSSC 1st SLST 2025 stream. The generic row remains UNVERIFIED for canonical provenance until the original WBCSSC notice is inspected and the canonical taxonomy/identity split is decided.

No canonical post was added, removed, renamed, merged or assigned a source_url. No ledger status was promoted. No relationship, database or production change was made.

The remaining ten rows in the no-external-source triage retain their prior dispositions; in particular WEBCSC and WBPDCL primary websites timed out during direct retrieval, so secondary mirrors were not accepted as official evidence.

## 4. Tests and operational status

No Node runtime was available in the GitHub repository connector. No local Termux command was run in this session. Session 79's PASS (14 checks, 4 warnings, 0 failures) applies only to the earlier validator version. The enhanced Session 80/81 validator and guarded static CSV exporter still require owner-run Termux verification using the corrected four-file handover.

No build, GitHub Actions, database, Supabase, billing, paid resource, deployment or merge was used.

## 5. Next actions

1. Owner-run the corrected four-file Termux handover: static CSV `--check`, syntax checks, fixtures-only validator and full enhanced validator. Preserve all five exit codes and output.
2. Inspect the original WBCSSC 09-09-2025 special-education recruitment notice to determine exact levels and whether the generic post needs a primary/WBCSSC split.
3. Continue official-source retrieval for the six cooperative posts and WBPDCL Senior Machine Learning Engineer; direct official hosts timed out and secondary mirrors remain discovery-only.
4. Keep the other no-source rows unverified until exact primary-source identity and cycle scope are proven.
5. Continue the outstanding F03/F07/F10/F15/F16, vacancy/post, contract, compatibility, trust and rollback acceptance work. No canonical edits without the specific owner-approved patch and evidence.

**Disposition:** B2G-1 remains IN PROGRESS / NOT ACCEPTED. B2G-2 must not start until B2G-1 acceptance gates are closed and the formal decision is recorded.
