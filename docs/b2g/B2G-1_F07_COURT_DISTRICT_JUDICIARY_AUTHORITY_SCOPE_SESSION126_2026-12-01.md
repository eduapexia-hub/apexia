# B2G-1 F07 — Court and district judiciary recruitment authority scope (Session 126)

**Date:** 2026-12-01  
**Scope:** F07 edges #15–22 — `hc-clerical`, `hc-groupd`, `hc-ldc`, `hc-steno` against High Court at Calcutta and `chc-formflix-org`.  
**Disposition:** OVERBROAD EXAM FAMILIES CONFIRMED; DISTRICT RECRUITMENT COMMITTEES / CITY CIVIL COURT / HIGH COURT ESTABLISHMENT MUST BE SEPARATED BY CYCLE; FORMLIX ROLE NARROWED.  
**Canonical changes:** none.

## Executive finding

The four exam records combine High Court at Calcutta recruitment with district judiciary recruitment. First-party notices show these are not one universal recruiting authority:
- High Court Appellate/Original Side establishments recruit through High Court notifications and Registrar (Recruitment & Management).
- District Judgeships publish their own employment notifications under a District Recruitment Committee chaired by the District Judge; the committee conducts the recruitment for that judgeship.
- City Civil Court recruitment notices can be issued by the Registrar, City Civil Court, and should not automatically be attributed to the High Court establishment.
- Calcutta High Court's Recruitment (District Judiciary) page is a central notice index / publication channel, not proof that the High Court is the conducting committee for every district cycle.

The existing `calcuttahighcourt-gov-in` edges are valid only for High Court Appellate/Original Side recruitment cycles, not as universal conductors for district courts. The existing `chc-formflix-org` identity is a portal, not a conductor. First-party High Court records establish Formflix use for the 2024 Lower Division Assistant recruitment on the High Court's Appellate and Original Side establishments; that does not support using Formflix as the generic portal for all district judiciary clerical, Group-D and stenographer recruitment cycles.

## First-party evidence

### 1. Bankura Judgeship Staff Recruitment 2024 — Employment Notification No. 01-2024, 22-05-2024

Official Calcutta High Court-hosted PDF:
https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/11482

Inspected lines 0–8: the notice is issued by the Office of the District Judge, Bankura for vacancies in the Judgeship of Bankura; applications are invited for posts in that judgeship. Lines 45–63 set post-specific examinations and expressly say the District Recruitment Committee fixes qualifying marks. Lines 153–172 give the District Judge-cum-Chairman, District Recruitment Committee, Judgeship of Bankura as signatory. Lines 166–177 point applicants to the Bankura District Court website and its application links. Web reference: `turn803241view0`.

The 07-10-2024 continuation notice is headed Office of the Chairman, District Recruitment Committee & District Judge, Bankura and routes applicant representations to that committee: https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/12568. Web reference: `turn803241view1`.

The 05-02-2025 examination schedule is again signed by the Chairman, District Recruitment Committee & District Judge, Bankura: https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/13395. Web reference: `turn803241view2`.

### 2. City Civil Court recruitment — Registrar-issued notice, 18-06-2024

Official Calcutta High Court-hosted notice:
https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/12343

The notice identifies Employment Notification No. 01-2024 dated Kolkata 18-06-2024, for Stenographer and Group-D posts in the Judgeship of City Civil Court; it is issued “By order” by the Registrar, City Civil Court, Calcutta. Web reference: `turn292095search9`.

The 21-09-2024 follow-up identifies the City Civil Court's recruitment application route and states the Stenographer and Group-D examination dates/venue; it is signed by the Registrar, City Civil Court: https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/12397. Web reference: `turn292095search8`.

### 3. Dakshin Dinajpur District Recruitment Committee notice, 19-02-2026

Official High Court-hosted notice:
https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/16454

Lines 0–16 identify the Chairman, District Recruitment Committee, Dakshin Dinajpur District Judiciary-cum-District Judge and the specific Fast Track Court engagement. Lines 59–67 assign discretion and selection to the District Recruitment Committee; lines 89–92 identify the Chairman. Web reference: `turn354787view1`.

### 4. Calcutta High Court Appellate/Original Side LDA — Formflix portal evidence

Official High Court Notification No. 6785-RG dated 01-08-2024 (recruitment instructions):
https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/11994

The notification's application instructions identify `https://chc.formflix.org/` as the online application portal. Web reference: `turn390252search0`.

Official High Court Notification No. 8310-R(R&M), dated 13-09-2024:
https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/12338

It expressly identifies recruitment to Lower Division Assistant posts on the Appellate Side and Original Side establishments of the High Court and instructs candidates to use Formflix to download e-admit cards. Web reference: `turn390252search1`.

Thus Formflix is verified as a portal for this specific High Court LDA cycle. It is not the recruiting authority and is not established as the universal portal for district judiciary cycles.

### 5. Central district recruitment notice index

Official High Court Recruitment (District Judiciary) listing:
https://www.calcuttahighcourt.gov.in/Notices/district-recruiment-notice

The index lists separate district notices, including Bankura, Jhargram, Purba Medinipur, City Civil Court and other judgeships. Web references: `turn292095search0`, `turn292095search1`, `turn292095search2`, `turn292095search3`. The index is useful discovery/publishing evidence, but the issuing district notice remains the authority evidence.

## Current graph / proposed conceptual roles

The four exam families currently carry both `calcuttahighcourt-gov-in` and `chc-formflix-org` as `conducting`. This is semantically inaccurate and overbroad.

Provisional cycle-scoped role distinctions (not a canonical diff):
- High Court Appellate/Original Side: High Court at Calcutta / Registrar (Recruitment & Management) — issuing/recruiting authority for the exact High Court cycle; Formflix — application/admit-card portal only where the notice specifies it.
- District Judgeship: named District Recruitment Committee / District Judge — selection and recruitment committee for the named judgeship; relevant court/judgeship — employing establishment as notice states; district court website — notice/application channel only where verified.
- City Civil Court: Registrar / City Civil Court recruitment process — separate City Civil Court cycle authority; use its own notice and portal, not assumed Formflix.
- High Court central district-recruitment page: index/discovery/publishing channel, not universal conductor.

Do not create one generic “District Recruitment Committee of West Bengal” authority identity. DRC is district/cycle-specific; some notices use separate committee or Registrar roles. The current `high-court-district-judiciary-route` placeholder should not be promoted to a universal conductor without a cycle contract.

## Evidence grade and disposition

| Question | Finding | Grade |
|---|---|---|
| Does Calcutta High Court conduct every district judiciary clerical/Group-D/stenographer cycle? | No. Bankura and Dakshin Dinajpur notices identify local DRC / District Judge as responsible authority; City Civil Court notice is Registrar-issued. | CONTRADICTED AS UNIVERSAL CLAIM |
| Are the four exam families overbroad? | Yes; they mix High Court, district judgeships and City Civil Court, and posts vary by cycle. | CONFIRMED |
| Is Formflix an authority/conductor? | No; it is an application/admit-card portal for the verified High Court LDA 2024 cycle. | ROLE MISCLASSIFIED |
| Is Formflix the universal portal for district courts? | No evidence; Bankura notice uses district-court site and other application routes. | NOT PROVEN |
| Can the graph be edited now? | No; cycle split, DRC identities, employer mapping, role vocabulary and owner-approved diff are still required. | NOT AUTHORIZED |

## Required closure work

1. Split each generic exam family into exact High Court Appellate/Original Side, named district judgeship, City Civil Court, Commercial Court and other relevant establishment/cycle records.
2. For each district cycle, bind the named District Recruitment Committee / District Judge, employer/judgeship, notice number/date, post list and official notice URL.
3. For City Civil Court and Commercial Court, bind the Registrar / relevant court authority from each exact notice.
4. Retain Formflix as a portal only for notices that explicitly direct candidates to it; do not attach it to every district court cycle.
5. Determine whether the Calcutta High Court central district-recruitment index deserves a separate `publishes/indexes` role in the approved role vocabulary.
6. Prepare exact edge and authority diff, role/cycle schema, source ledger, consumer impact and rollback; obtain explicit approval before canonical mutation.

## Safety and status

No canonical JSON/CSV, generated exports, application code, database/Supabase, production, secrets, Actions, billing or deployment changed. No tests or Termux validation were run.

**F07 HIGH / OPEN. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED.**
