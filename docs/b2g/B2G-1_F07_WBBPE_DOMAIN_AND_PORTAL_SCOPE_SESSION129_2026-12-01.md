# B2G-1 F07 — WBBPE alternate-domain and recruitment-portal audit (Session 129)

**Date:** 2026-12-01  
**Scope:** F07 edges #46–47 — `primary-tet` ↔ `wbbeprimary-org` / `wbbpe-wb-gov-in`; related authority identities `wbbpe-org`, `wbbprimaryeducation-org`, `wbbpeonline-com`.  
**Disposition:** `wbbpe.wb.gov.in` CONFIRMED CURRENT BOARD DOMAIN; `wbbeprimary.org` NOT CONFIRMED AS OFFICIAL; CURRENT PRIMARY RECRUITMENT PORTAL `wbbpeonline.com` CONFIRMED FOR 2025 RECRUITMENT ONLY.  
**Canonical changes:** none.

## Executive finding

The West Bengal Board of Primary Education's first-party website migration notice No. 1082/WBBPE/2025 dated 23-05-2025 explicitly states that the Board's existing websites `wbbpe.org` and `wbbprimaryeducation.org` were to be discontinued from 26-05-2025 and replaced by `https://wbbpe.wb.gov.in`. The notice does **not** name `wbbeprimary.org` (different spelling) as either a predecessor or successor.

The exact domain `wbbeprimary.org` currently displays WBBPE-branded material and older TET/recruitment content, but no first-party WBBPE notice recovered in this session links to or authenticates that host. The old pages/PDFs using WBBPE letterhead and email do not themselves prove that the host is an official Board domain; they may be copies or mirrors. Therefore its current authority classification `public_label=Official` / `status=legacy` is not sufficiently evidenced. Retain as an unverified domain observation, not an accepted official alias. Do not assert fraud or delete without stronger evidence.

Separately, the current WBBPE authority record `wbbpe-wb-gov-in` is confirmed as the Board's official current website. For Primary Teacher Recruitment 2025, an official Board notice dated 19-01-2026 explicitly directs candidates to the dedicated portal `https://www.wbbpeonline.com/dashboard`. The authority population already contains `wbbpeonline-com` as an application portal. This is a cycle-specific portal relationship, not the conductor of Primary TET 2022.

## First-party evidence

### 1. WBBPE website migration Notice No. 1082/WBBPE/2025 — 23-05-2025

Official PDF:
https://wbbpe.wb.gov.in/file/Notice_change_website_23052025.pdf

The notice says:
- the existing websites `www.wbbpe.org` and `www.wbbprimaryeducation.org` would be discontinued from 26-05-2025;
- they would be replaced with `https://wbbpe.wb.gov.in`;
- information from the existing websites would be transferred to the new website.

The notice is issued by the WBBPE Secretary. It names neither `wbbeprimary.org` nor `wbbpeonline.com` as a Board website replacement. Web reference: `turn567639search24`.

### 2. Current official WBBPE website

https://wbbpe.wb.gov.in/

The site identifies the West Bengal Board of Primary Education as an autonomous body under the Government of West Bengal, Department of School Education, and provides official About Us, Office Desk, Act & Rules, Notice and RTI sections. Web reference: `turn567639search3`.

The official notice listing is on the same domain and includes the 23-05-2025 change-of-website notice and subsequent 2025/2026 Board notifications. Web references: `turn567639search0`, `turn567639search1`.

### 3. Primary Teacher Recruitment 2025 portal — official WBBPE notice

Official WBBPE Notification No. 121/WBBPE/2026/59R-09/2024 dated 19-01-2026:
https://wbbpe.wb.gov.in/file/6663e309-f2ff-4347-af91-b4b537c57f9e.pdf

The notice concerns Interview/Viva-Voce and Aptitude Test for Primary Teacher Recruitment 2025 and explicitly says the interview call letter can be downloaded using the Primary Teacher Recruitment 2025 portal:
`https://www.wbbpeonline.com/dashboard`.

Web reference: `turn534695search1`.

### 4. Historical Board archive content on the disputed `wbbeprimary.org` host

The disputed host:
https://wbbeprimary.org/

Its current page displays WBBPE-branded historical content and recruitment labels, including Primary Teacher Recruitment 2022/2023/2025 and TET 2022/2023. Web references: `turn567639search2`, `turn567639search4`, `turn567639search5`.

A 2021 Board PDF on that host uses WBBPE letterhead and says the official websites were `www.wbbpe.org` and `www.wbbprimaryeducation.org`, not `wbbeprimary.org`. Web reference: `turn567639search25`. A 2021 Board notification on the host references `wbbpe.org` and `wbbprimaryeducation.org` as portals, not the disputed host. Web reference: `turn567639search0` (official PDF No. 1693/BPE/2021) and `turn247905search0`.

No first-party link from the current WBBPE domain to `wbbeprimary.org` was found. The 2025 official migration notice does not list it as an official predecessor. These facts justify UNVERIFIED status, not a definitive fraud conclusion.

## Authority and relationship population

The exact committed authority snapshot contains:
- `wbbpe-wb-gov-in` — West Bengal Board of Primary Education, active, official current domain.
- `wbbpeonline-com` — WBBPE online application portal, declared, roles apply.
- `wbbpe-org` — old Board domain, legacy.
- `wbbprimaryeducation-org` — old Board domain, legacy.
- `wbbeprimary-org` — differently spelled alternate domain, currently labelled official/legacy without first-party proof.

The current `primary-tet` exam row contains `wbbpe-wb-gov-in` and `wbbeprimary-org`. It does not include `wbbpeonline-com`; this is correct for the TET 2022 eligibility-test cycle unless an exact TET notice proves that portal. The 2025 Primary Teacher Recruitment is a separate recruitment cycle and must not be folded into `primary-tet` merely because both concern primary teaching.

## F07 edge disposition

- Edge #46 `primary-tet` → `wbbeprimary-org`: NOT CONFIRMED AS OFFICIAL; retain as an unverified historical/mirror observation only. Current “Official” public label is unsupported by evidence recovered here.
- Edge #47 `primary-tet` → `wbbpe-wb-gov-in`: CURRENT BOARD IDENTITY SUPPORTED; TET 2022 cycle still needs exact exam notice binding. TET is an eligibility test, not appointment recruitment.
- Related 2025 recruitment: `wbbpe-wb-gov-in` is the issuing Board; `wbbpeonline-com` is the application/call-letter portal, based on the Board's 19-01-2026 notice. Do not attach this portal to TET 2022 without evidence.

## Required closure work

1. Find any official WBBPE link/redirect/history proving whether `wbbeprimary.org` was ever an authorized mirror or portal. Until then retain it as unverified, not official.
2. Correct the authority metadata proposal for `wbbeprimary-org` only after the identity evidence policy and exact owner-approved diff are ready.
3. Bind the TET 2022 cycle to the exact official Board notification/syllabus and separate eligibility-test role from teacher recruitment.
4. Create or validate a separate Primary Teacher Recruitment 2025 cycle with WBBPE as Board/recruiting authority and `wbbpeonline.com` as application portal, using its original 25-09-2025 and 19-11-2025 notices.
5. Prepare exact authority/edge diff, source ledger, consumer impact and rollback; obtain explicit owner approval before canonical mutation.

## Safety and status

No canonical JSON/CSV, generated exports, application code, database/Supabase, production, secrets, Actions, billing or deployment changed. No tests or Termux validation were run.

**F07 HIGH / OPEN. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED.**
