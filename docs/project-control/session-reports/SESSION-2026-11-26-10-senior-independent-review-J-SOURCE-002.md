# Senior Session 10 — Independent J-SOURCE-002 Review, Adjudication and Integration

**Date:** 2026-11-26  
**Agent role:** Senior Project Controller  
**Repository:** `eduapexia-hub/apexia`  
**Development branch:** `jobs/m5-primary-recovery`  
**Starting development SHA:** `59eb99052120d5fd9cf8aacbb11376bb45b88cb2`  
**Junior task branch:** `work/junior-m5-J-SOURCE-002`  
**Junior starting SHA:** `8943cfb4f375066f7242d681bbcf06dee228958b`  
**Junior final PR head:** `ff782d6e5697e03a50f07d6ae75e19c516b416ee`  
**PR #4 merge commit:** `ddfc33119c7bf4c5dc5d22316a4944a926067172`  
**Last substantive project-control commit before this report file:** `3bb7f112ed24f8a894b7269272c01a126f07efc4`

## 1. Instructions and objective

The owner asked the senior to recover the complete Apexia Jobs context from GitHub, project-control records, session reports, prior context and Library material; independently review junior submission J-SOURCE-002 / PR #4; decide whether junior rework was necessary; perform senior-owned corrections where appropriate; and continue the M5 plan without unnecessary audit loops or unsupported milestone closure.

The controlling Version 84173 master protocol and the permanent session-report archive requirement were applied. The senior-only Junior Assignment Protocol remained in force.

## 2. Prior context recovered

Read the project-control centre, current state, roadmap, work register, blockers, decisions, junior task register, acceptance gates, evidence index, session log, session archive README and the latest prior senior session reports.

Read the Library's `APEXIA_M5_FINAL_EXECUTION_DIRECTIVE.md` and `M5_PROGRESS_REPORT.pdf`. The legacy directive contains A–P closure requirements that must remain mapped to R2/R6/R7/R8/R9 until individually evidenced or owner-approved as exceptions. It is not silently replaced by the current B0–B11 decomposition.

Prior Session 09 recorded B0 BLOCKED because the original 214-authority parser/family crosswalk and its cited archive/Git bundle were not found. A targeted personal-context recovery confirmed that no owner-approved replacement-crosswalk method exists. The 268 authority records, 145 historical P4 hosts and 62 reconstructed assignments remain separate populations. J-SOURCE-002 was explicitly independent of B0.

## 3. Repository and PR investigation

- Verified PR #4 targeted `jobs/m5-primary-recovery` at `59eb99052120d5fd9cf8aacbb11376bb45b88cb2`.
- Junior branch final head was `ff782d6e5697e03a50f07d6ae75e19c516b416ee`; its exact starting SHA was `8943cfb4f375066f7242d681bbcf06dee228958b`.
- PR #4 contained 19 changed paths: 2 primary evidence files, 16 capture/manifest files and one dated junior report. No canonical data, application, reader/parser, database, migration or production configuration was changed.
- PR #4 was merged at `ddfc33119c7bf4c5dc5d22316a4944a926067172`.
- The formal GitHub APPROVE action was rejected because the connected GitHub identity was also the PR author. A transparent senior review comment was posted on PR #4; no separate GitHub approval is claimed.
- Cloudflare's PR comment reported a successful branch preview for `ff782d6...`: https://work-junior-m5-j-source-002.apexiawb.pages.dev. The merged commit had no status checks/workflow runs returned by the connector at review time. This is not production deployment evidence.

## 4. Independent submission checks

- Parsed `BOARD_UNDERTAKING_DISCOVERY.csv`: exact 18-column header, 21 data rows, every row 18 fields.
- Parsed `igod_entries_extracted.json`: 21 entries; all 21 labels match the CSV labels.
- Inspected the raw IGOD category page and relevant first-party pages for SJDA, WBDFC, WBHIDCO, WBJEEB, WBKVIB, WBSAPCS and WBTC.
- Inspected the junior README, manifest, report, changed-path list and PR body.
- Junior reports its RFC 4180 validator passed, including all 15 manifest file hashes. The senior did not rerun the complete Python/hash validator in a local checkout; that result remains attributed to the junior.
- No application tests were required or run because the PR was evidence/documentation only.

## 5. Findings and senior adjudications

### 5.1 WBIDC / WBIIDC

First-party sources checked on 2026-11-26:
- Government of WB Silpa Sathi Help Desk: https://trainingss.wb.gov.in/helpdesk — separate WBIDC and WBIIDC service entries with different officers/emails (lines 302–317 and 334–349).
- WBIIDC profile: https://wbiidc.wb.gov.in/profile — statutory WBIIDC organization (lines 44–51), last updated 18.04.2026.
- WBIDC memorandum: https://www.wbidc.com/assets/doing_business/Memorandum.pdf — identifies www.wbidc.com as West Bengal Industrial Development Corporation Ltd. (lines 0–7 and 27–37).

Decision: WBIDC and WBIIDC are distinct. The `wbidc-com` corpus record is WBIDC, not a WBIIDC alias. The junior CSV's WBIIDC AMBIGUOUS match against the 268-row corpus is superseded for future reconciliation by NO_MATCH against the current corpus snapshot. The original CSV remains unchanged as the submission snapshot; the senior addendum is controlling.

The archived WB Government directory row is labelled WBIIDC but links to www.wbidc.com. It remains an internally conflicted directory record; do not assign it as a canonical host to either entity. The archive replay's own footer says last updated 30 April 2022.

### 5.2 WBTC

https://wbtconline.in/home identifies itself as West Bengal Transport Corporation, a Government of West Bengal undertaking (lines 5–6). This verifies the linked portal identity but does not make `wbtconline.in` interchangeable with the separate `wbtc.co.in` corporate-host record. Keep the distinction pending B2.

### 5.3 Sabooj Sathi

The nested `Others (1)` child is a scheme-level listing, not a direct Boards/Undertakings card. It is correctly excluded from the 21 direct-card denominator and retained as a separate source lead.

### 5.4 Recruitment routes

- WBJEEB: OSD recruitment listing dated 24-01-2025; primary role DIRECT_RECRUITMENT; historical, not currently open.
- WBKVIB: retired-employee contractual selection listing dated 02-03-2026; PUBLISHES_RECRUITMENT_NOTICE. The PDF was not opened, so employer/application details remain unverified.
- WBSAPCS: pCoE & ART MCH recruitment listing dated 02-07-2024 to 15-07-2024; PUBLISHES_RECRUITMENT_NOTICE. Employer/current status remain unverified.

None proves a currently open application.

### 5.5 Unavailable destinations and clock note

The original manifest records 11 direct destination attempts without a successful first-party capture (eight TLS timeouts, two DNS failures and one redirect target returning 404). A separate senior browser check later opened the WBIIDC profile, verifying identity but not recruitment role. The manifest is preserved unchanged. Other failures remain unresolved, not negative findings.

The junior report uses a 2026-11-24 session-date anchor, while the capture timestamps and GitHub commits are dated 2026-11-26. Commit time does not prove the start date of a multi-day session. The report and manifest are not backdated or silently renamed; the date anchor remains explicitly unverified.

## 6. Decision

J-SOURCE-002 is **ACCEPTED_WITH_QUALIFICATIONS** for its bounded 21-entry discovery batch. No junior rework is required. PR #4 is merged. This does not close B1, B0, B2, any other B-package, or M5.

## 7. Changes completed

- Merged PR #4 at `ddfc33119c7bf4c5dc5d22316a4944a926067172`.
- Posted the senior review decision on PR #4, including the GitHub self-approval limitation.
- Added `docs/project-control/evidence/J-SOURCE-002/SENIOR_REVIEW.md`.
- Updated the evidence README to point to the senior addendum.
- Updated JUNIOR_TASKS.md, WORK_REGISTER.csv, MASTER_ROADMAP.md, EVIDENCE_INDEX.md, DECISIONS.md, BLOCKERS.md, CURRENT_STATE.md, SESSION_LOG.md and the session archive index.
- No canonical authority/exam data, source-family assignment, reader/parser, app, database, migration or production deployment changed.

## 8. M5 status and handover

| Package | Status at this checkpoint |
|---|---|
| B0 | BLOCKED |
| B1 | OPEN |
| B2 | OPEN |
| B3 | OPEN |
| B4 | PARTIAL |
| B5 | OPEN |
| B6 | PARTIAL |
| B7 | OPEN |
| B8 | BLOCKED |
| B9 | OPEN; gated by B3–B8 |
| B10 | NOT_STARTED |
| B11 | DEFERRED |

M5 remains IN PROGRESS / NOT ACCEPTED. M6 remains CLOSED. The legacy A–P requirements remain a carry-forward obligation.

**Next action:** continue B1 with a separate bounded official-directory batch. B0 can move only when the original 214-authority crosswalk/sanitized Git bundle is recovered or the owner explicitly approves a separately documented replacement-crosswalk plan. Do not re-audit J-SOURCE-002 except for a specific new contradiction or source change.
