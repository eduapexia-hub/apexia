# B2G-1 F07 — Power utility recruitment authority and employer split (Session 127)

**Date:** 2026-12-01  
**Scope:** F07 edges #40–43 — `power-je`, `power-oe` against WBERC and WBSEDCL; missing WBSETCL exam edges.  
**Disposition:** WBERC REGULATOR ROLE CONFIRMED; WBSEDCL AND WBSETCL ARE DISTINCT EMPLOYER/RECRUITING COMPANIES; CURRENT EXAM FAMILIES OVERBROAD AND WBSETCL EDGE OMITTED.  
**Canonical changes:** none.

## Executive finding

The current `power-je` and `power-oe` exam records combine recruitment by two separate companies:
- West Bengal State Electricity Distribution Company Limited (WBSEDCL);
- West Bengal State Electricity Transmission Company Limited (WBSETCL).

First-party recruitment notices demonstrate that each company directly recruits to its own posts:
- WBSEDCL Notification MPP/2025/04 dated 24-11-2025 recruits Assistant Managers and Junior Engineer (Electrical) Grade-II under WBSEDCL.
- WBSETCL Employment Notification REC/2026/04 dated 25-11-2026 recruits Junior Engineer (Electrical) Grade-II and Office Executive (among other posts) under WBSETCL.

WBERC is the West Bengal Electricity Regulatory Commission. Its official statutory functions under section 86 of the Electricity Act, 2003 are regulatory: tariff determination, regulating power procurement, transmission/wheeling facilitation, licensing, dispute adjudication, grid code and service standards. These functions do not make WBERC the employer or recruiting body for WBSEDCL/WBSETCL vacancies.

Thus:
- WBERC is contradicted as conducting authority for these company recruitment cycles.
- WBSEDCL is valid only for its own exact cycles.
- WBSETCL is missing from the exam-authority relationships and must be added only to exact cycles it issued.
- The two broad exam families should be split by company, post, and recruitment notification; do not merge syllabi or stages across employers.

## First-party evidence

### 1. WBSEDCL Notification MPP/2025/04 — 24-11-2025

Official company PDF:
https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/pdf/Careers/Website%20Notification%20w.r.t%20Notification%20No.%20MPP-2025-04%20Dt.%2024.11.2025_27_11.pdf

The first page identifies Notification MPP/2025/04, dated 24-11-2025, as recruitment for Assistant Manager (HR&A), Assistant Manager (F&A) and Junior Engineer (Electrical) Grade-II **under WBSEDCL**. Lines 31–35 identify WBSEDCL as the issuing company and official company website. Lines 131–149 describe regular recruitment to WBSEDCL posts, including 401 JE Electrical Grade-II vacancies. Lines 25–26 describe the recruitment stages in the company's own notice. Web reference: `turn240152view2`.

### 2. WBSETCL Employment Notification REC/2026/04 — 25-11-2026

Official company career listing:
https://www.wbsetcl.in/career.php

The career page identifies WBSETCL as a Government of West Bengal Enterprise and lists REC/2026/04 dated 25-11-2026 under its own career/recruitment notices. Web reference: `turn152110search0`.

Official notification PDF:
https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf

The notification identifies WBSETCL as the issuer (lines 0–15), states that the company invites applications through direct recruitment from the open market (lines 32–35), and lists Junior Engineer (Electrical) Grade-II (100 vacancies) and Office Executive (20 vacancies) (lines 55–76). Web reference: `turn240152view1`.

### 3. WBERC statutory role

Official WBERC “Functions of the Commission” page:
https://wberc.gov.in/objectives_and_functions

The Commission describes its functions under section 86 of the Electricity Act, 2003: tariff determination, regulating electricity purchase/procurement, transmission/wheeling facilitation, issuing licences, dispute adjudication, State Grid Code and quality/continuity/reliability standards. Web reference: `turn152110search4`.

Official WBERC RTI page:
https://www.wberc.gov.in/rti

It states that WBERC was constituted by the Government of West Bengal under the Electricity Regulatory Commissions Act, 1998 and became the State Commission under the Electricity Act, 2003. Web reference: `turn152110search8`.

## Current graph and authority population

- `power-je` and `power-oe` each currently have `wberc-gov-in` and `wbsedcl-in` edges, both assigned `conducting`.
- The authority table includes `wbsetcl-in` (WBSETCL) as a separate company identity, but neither exam row includes it.
- The authority table describes WBERC as a regulator in its name/category but the `roles` metadata says `employer`; that metadata is also inconsistent with the regulator's statutory function.
- WBSEDCL and WBSETCL are separate Government of West Bengal enterprises with distinct company identifiers and recruitment notifications.

## Evidence-backed conceptual disposition (not a canonical diff)

| Cycle / scope | Employer / issuing recruiter | Role disposition |
|---|---|---|
| WBSEDCL MPP/2025/04 JE Electrical Grade-II | WBSEDCL | WBSEDCL is employer and recruiting/issuing company; cycle-specific exam record |
| WBSETCL REC/2026/04 JE Electrical Grade-II | WBSETCL | WBSETCL is employer and recruiting/issuing company; cycle-specific exam record |
| WBSETCL REC/2026/04 Office Executive | WBSETCL | WBSETCL is employer and recruiting/issuing company; cycle-specific exam record |
| WBERC | State electricity regulator | Regulatory authority only; no recruitment relationship for these utility company cycles established |

This does not prove WBSEDCL/WBSETCL have no shared application vendor or any common State-level oversight; those would require separate source evidence and separate role fields. It only establishes the company issuing/recruiting for the cited cycles.

## Evidence grade and closure boundary

| Question | Finding | Grade |
|---|---|---|
| Is WBERC the conductor for the cited utility recruitment cycles? | No; statutory role is regulation, not recruitment for the utility companies. | CONTRADICTED |
| Is WBSEDCL a conductor/employer for MPP/2025/04? | Yes, its official notice identifies the recruitment as under WBSEDCL. | FIRST-PARTY CONFIRMED |
| Is WBSETCL a conductor/employer for REC/2026/04 JE/OE? | Yes, its official notice identifies direct recruitment by WBSETCL. | FIRST-PARTY CONFIRMED |
| Are current `power-je` / `power-oe` records sufficiently scoped? | No; they merge distinct companies and cycles. | OVERBROAD |
| Can the canonical graph be edited now? | No; cycle split, role contract, exact diff, consumer review and explicit owner approval remain required. | NOT AUTHORIZED |

## Required closure work

1. Split `power-je` and `power-oe` into WBSEDCL and WBSETCL cycle-specific records, preserving separate notification numbers, dates, posts, schemes and source URLs.
2. Add `wbsetcl-in` as authority relationship only for cycles supported by its exact recruitment notices.
3. Remove WBERC from the recruitment conductor graph only after an owner-approved exact diff; preserve WBERC as a regulator entity with correct role metadata under approved vocabulary.
4. Correct WBSEDCL and WBSETCL roles to distinguish employer, recruiting/issuing body, and any separate portal/vendor role.
5. Inspect earlier cycles (WBSEDCL JE 2025/2022; WBSETCL JE/OE 2026 and prior) individually; do not assume the 2026 WBSETCL scheme applies to earlier cycles.
6. Prepare source ledger, exact relation and authority diff, consumer impact and rollback; obtain explicit owner approval before canonical mutation.

## Safety and status

No canonical JSON/CSV, generated exports, application code, database/Supabase, production, secrets, Actions, billing or deployment changed. No tests or Termux validation were run.

**F07 HIGH / OPEN. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED.**
