# B2G-1 F07 — WBHRB official domain and health-cycle scope audit (Session 128)

**Date:** 2026-12-01  
**Scope:** F07 edges #23–24 — `hrb-services` ↔ `hrb-wb-gov-in` / `wbhrb-in`; authority population contains `wbhealthprotal-org`.  
**Disposition:** WBHRB IDENTITY / MANDATE CONFIRMED; CURRENT FIRST-PARTY WEBSITE SELF-IDENTIFIES AS `wbhealthprotal.org`; TWO ALTERNATE DOMAIN IDENTITIES UNVERIFIED; COMPOSITE EXAM FAMILY INVALID AS ONE SCHEME.  
**Canonical changes:** none.

## Executive finding

The West Bengal Health Recruitment Board's current site is `https://www.wbhealthprotal.org/` (unusual spelling: **protal**, not portal). Its homepage and About page label it the **“Only Official Website”** of WBHRB. The About page states that the Department of Health & Family Welfare constituted WBHRB and that the Board selects and recommends candidates for direct recruitment to posts for which the appointing authority is the State Government in the Health & Family Welfare Department or subordinate authority.

The current authority table contains a `wbhealthprotal-org` identity, but `hrb-services` does not link to it. Instead, the exam row links to:
- `hrb-wb-gov-in` — `hrb.wb.gov.in`;
- `wbhrb-in` — `wbhrb.in`.

This session found no first-party evidence establishing either alternate domain as a current official WBHRB host, and no official redirect/migration notice linking either to `wbhealthprotal.org`. The official site's “Only Official Website” declaration makes those alternate-domain links unsafe to treat as official or as separate conducting entities. However, it does not alone prove that either domain was never used historically. Therefore retain both as UNVERIFIED historical/domain candidates pending first-party proof; do not merge/delete or claim they are fraudulent.

The `hrb-services` exam row also collapses unrelated posts and years into one generic scheme: Staff Nurse Grade II, Pharmacist Grade III, Medical Officer, Homoeopathic Medical Officer and Physiotherapist. The Board's own archive lists distinct advertisements for these post families and years. This supports splitting by advertisement/cycle; it does not provide enough information to inherit a common selection scheme or syllabus.

## First-party identity / mandate evidence

### 1. WBHRB homepage

https://www.wbhealthprotal.org/

The current homepage names West Bengal Health Recruitment Board and prominently states “Only Official Website”. It provides Online Application, Interview Call Letter, Notices and links to specific advertisement notices, including GDMO Advertisement R/GDMO/43/2022 and HMO Advertisement R/Homoeopathic Medical Officer/5/2024. Web references: `turn862319search0`, `turn862319search1`, `turn505343search3`.

### 2. WBHRB About Us

https://www.wbhealthprotal.org/about-us

It states that the Health & Family Welfare Department constituted WBHRB and that WBHRB is responsible for selecting and recommending candidates for direct recruitment to permanent or temporary posts where the appointing authority is the State Government in the H&FW Department or subordinate to the Governor. Web reference: `turn862319search2`.

### 3. WBHRB first-party archive

https://www.wbhealthprotal.org/archive

The Board's own archive lists, among others:
- Homoeopathic Medical Officer under WBHHS — Advertisement R/Homoeopathic Medical Officer/5/2024, dated 29-02-2024;
- Physiotherapist Grade III — Advertisement R/Physio/03/2021;
- Medical Officer (General Duty), special drive — Advertisement R/GDMO/43/2022, dated 02-12-2022;
- Medical Officer (Specialist), special drive — Advertisement R/MO(Specialist)/44/2022;
- Pharmacist Grade III — advertisements in 2019, 2021 and R/Pharmacist Grade III/10/2023;
- Staff Nurse Grade II — separate GNM and Basic/Post Basic B.Sc. advertisements R/46/2022 and R/45/2022.

The archive entries prove the Board listed distinct advertisement cycles, but the HMO and Physiotherapist advertisement PDF links returned 404 during this session. Do not infer their exact scheme, marks, syllabus or dates beyond the archive metadata. Web references: `turn158333view0` lines 2–6, 9–16, 44, 66–70, 85, 91–100; `turn226364view0` and `turn226364view1` record the failed PDF retrievals.

### 4. WBHRB notice hub / official follow-up

https://www.wbhealthprotal.org/

The homepage lists H&FW Department follow-up Memo 1162/HFW-25017(11)/3/2022-MA dated 10-07-2024 for GDMO Advertisement R/GDMO/43/2022 and Memo 1120/HFW-53024/11/2024-HRB SEC dated 05-07-2024 for Homoeopathic Medical Officer Advertisement R/HMO/5/2024. These are Board-published follow-up notices, not evidence that the original PDF is still downloadable. Web reference: `turn505343search3`.

## Domain identity disposition

| Domain / canonical identity | Evidence found | Safe disposition |
|---|---|---|
| `wbhealthprotal.org` / `wbhealthprotal-org` | Current WBHRB homepage and About page; self-labelled “Only Official Website”; mandate and live notices. | CURRENT FIRST-PARTY OFFICIAL HOST SUPPORTED |
| `hrb.wb.gov.in` / `hrb-wb-gov-in` | No current first-party link/redirect/official migration record recovered in this session; prior retrieval timeout is not proof of status. | UNVERIFIED; do not count as separate conductor or current official host |
| `wbhrb.in` / `wbhrb-in` | No current first-party link/redirect/official migration record recovered; direct retrieval previously failed; current site self-identifies another only official host. | UNVERIFIED; do not count as separate conductor or current official host |

A third-party reproduction of an alleged 2023 WBHRB memo was previously noted in Session 122, but the original memo was not recovered. It is not accepted as proof that `wbhrb.in` is fraudulent or historically unauthorized.

## Exam-family scope disposition

Current `hrb-services` is too broad to carry a single stage/syllabus profile. At minimum, separate:
- Staff Nurse Grade II GNM vs Basic/Post Basic B.Sc. (2022 advertisement), and the later GNM 2025 cycle already reviewed in Session 116;
- Pharmacist Grade III (2019, 2021, 2023) cycles;
- GDMO special drive 2022;
- Medical Officer Specialist special drive 2022;
- Homoeopathic Medical Officer under WBHHS 2024;
- Physiotherapist Grade III 2021.

The Board is a supported recruiting/selection/recommendation authority for the cited Health Department recruitment advertisements. The employing/appointing authority remains the State Government / H&FW Department or subordinate authority per the Board's mandate; do not assume WBHRB is the employer for every post. Any portal role should point to the Board's actual application service for the specific cycle.

## F07 edge disposition

- Edge #23 `hrb-services` → `hrb-wb-gov-in`: BOARD IDENTITY CORRECT, DOMAIN / CYCLE LINK UNVERIFIED. It cannot be accepted as the current official host solely from the authority name.
- Edge #24 `hrb-services` → `wbhrb-in`: ALTERNATE DOMAIN UNVERIFIED; no basis to count as a second conducting body.
- Missing relationship: `wbhealthprotal-org` is the current first-party official host identity and should be considered for the exact cycle-scoped Board relationship under approved contract.
- No relation edge should be removed/added until owner-approved exact diff and domain evidence policy are established.

## Required closure work

1. Recover first-party historical migration/redirect evidence for `hrb.wb.gov.in` and `wbhrb.in`, or formally retain them as unresolved legacy candidates with no official status.
2. Restore the missing HMO and Physiotherapist original PDFs from a first-party archive or official notice attachment; record exact URL, issue date, scheme, and any corrigenda.
3. Split the `hrb-services` family into advertisement/post/cycle records and bind each to its exact WBHRB notice.
4. Separate WBHRB selection/recommendation role from appointing employer and portal roles.
5. Prepare exact authority/edge diff, source ledger, consumer review and rollback; obtain explicit owner approval before canonical changes.

## Safety and status

No canonical JSON/CSV, generated exports, application code, database/Supabase, production, secrets, Actions, billing or deployment changed. No tests or Termux validation were run.

**F07 HIGH / OPEN. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED.**
