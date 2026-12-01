# B2G-1 F07 — KPS 2016 original authority and successor audit (Session 125)

**Date:** 2026-12-01  
**Scope:** F07 edges #30–31 — `kps` ↔ PSC current / PSC legacy host.  
**Disposition:** ORIGINAL WB STAFF SELECTION COMMISSION AND PSC SUCCESSOR ROLE CONFIRMED BY FIRST-PARTY RECORDS; CANONICAL AUTHORITY IDENTITY/ROLE MODEL STILL OPEN.  
**Canonical changes:** none.

## Executive finding

The 2016 Krishi Prayukti Sahayak (KPS) recruitment was conducted by the **West Bengal Staff Selection Commission** (the former Staff Selection Commission), and the recruitment was later finalized by the **Public Service Commission, West Bengal**. These are two distinct institutions.

Do not confuse the former West Bengal Staff Selection Commission with the present **West Bengal Central School Service Commission**, whose current host is `westbengalssc.com`. Both names have commonly been abbreviated “WBSSC”, but they are not the same authority. The present canonical authority record `westbengalssc-com` is explicitly the Central School Service Commission and must not be reused as the former Staff Selection Commission for KPS 2016.

## First-party evidence

### 1. West Bengal Administrative Tribunal — O.A. 536 of 2018, judgment 07-09-2018

Official tribunal PDF:
https://wbat.wb.gov.in/judgement/OA-536%20%20of%202018_070918%20JUDGMENT.pdf

Inspected text:
- Lines 92–110 (printed judgment page 2): identifies the West Bengal Staff Selection Commission, Advertisement No. 04/WBSSC/2016 for Krishi Prayukti Sahayak, and its written scheme (Part I 120 + Part II 30).
- Lines 119–127 (printed judgment page 2): written examination held 18-12-2016; records that the West Bengal Staff Selection Commission was repealed by Gazette Notification dated 16-06-2017 and that PSC West Bengal subsequently took charge of recruitment by notification dated 09-04-2018.
- Lines 188–198: PSC counsel states answer scripts had been evaluated by the SSC earlier.
- Lines 232–244 and 268–290: PSC's later handling of cut-off/Part-II and continuation of the same recruitment process are described.

Web inspection: `turn973227view0`. Direct PDF opening was initially slow, but the official tribunal PDF was subsequently opened and the relevant text inspected.

### 2. Public Service Commission, West Bengal — KPS Recruitment Examination 2016 recommendation result, 06-10-2018

Official PSC-hosted result:
https://pscwbapplication.in/pdf18/RECOMMENDED-CANDIDATES-RESULTS-OF-KRISHI-PRAYUKTI-SAHAYAK-RECTT-EXAM16.pdf

The PSC result's first page states that the candidates were recommended on the basis of KPS Recruitment Examination 2016, **“conducted by erstwhile WBSSC & finalized by WBPSC”**. It is direct first-party confirmation of the two-stage institutional history.

Web inspection: `turn853272view1` lines 0–10 / page 1; also `turn982387search5`.

## Existing graph and identity collision

- Current `kps` edges:
  - `psc-wb-gov-in` — role `conducting`.
  - `wbpsc-gov-in` — role `conducting` (legacy PSC host).
- The authority table has no distinct former West Bengal Staff Selection Commission identity.
- Existing `westbengalssc-com` and `old-westbengalssc-com` are expressly named **West Bengal Central School Service Commission**, not the former Staff Selection Commission.
- The official PSC result is hosted at `pscwbapplication.in`; that does not make the PSC's legacy `wbpsc.gov.in` domain a second authority.

## Evidence-backed conceptual disposition (not a canonical diff)

For the 2016 KPS cycle:
1. Former West Bengal Staff Selection Commission — original recruitment advertisement / examination-conducting body.
2. Public Service Commission, West Bengal — successor authority that took charge after repeal and finalized the recruitment / recommendation result.
3. PSC legacy domain — host provenance only; not a separate conducting body.
4. Current West Bengal Central School Service Commission — unrelated to this KPS recruitment; do not use its authority identity.

The source material supports the roles for this particular 2016 cycle. It does not by itself prove that every later KPS cycle shares the same institutional path.

## Remaining closure requirements

1. Recover the Gazette notification dated 16-06-2017 and the PSC notification dated 09-04-2018 as primary attachments, to capture exact instrument identifiers and scope; the Tribunal judgment currently quotes/describes them.
2. Locate the original 2016 Advertisement 04/WBSSC/2016 on an official archive if available. The Tribunal judgment and PSC result are first-party evidence of its identity and lifecycle, but the original ad itself is not yet byte-inspected from its issuing archive.
3. Design a separate former Staff Selection Commission authority identity with unambiguous display name and status/repeal dates; do not reuse `westbengalssc-com`.
4. Define cycle-scoped roles for original conductor and successor/finalizer, including effective dates and evidence references.
5. Prepare exact before/after relation and authority diff, source ledger, consumer impact and rollback; obtain explicit owner approval before any canonical mutation.

## Safety and status

No authority or relation row was added, removed or edited. No canonical JSON/CSV, generated export, application code, database/Supabase, production, secret, Actions, billing or deployment changed. No tests or Termux validation were run.

**F07 HIGH / OPEN. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED.**
