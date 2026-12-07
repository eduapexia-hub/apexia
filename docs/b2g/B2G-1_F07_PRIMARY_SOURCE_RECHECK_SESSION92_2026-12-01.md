# B2G-1 F07 — primary-source recheck (Senior Session 92)

Date: 2026-12-01
Status: Evidence addendum only; no canonical relation or contract change
Reviewed branch: senior/b2g-1-data-foundation-2026-12-01
Reviewed HEAD at session start: 3406e2198baadfc55e4f0c48696d9872dbab0fee

## Scope and method

Re-opened first-party public sources for the highest-risk F07 relationship groups identified in the Session 91 59-edge inventory. This was a targeted source recheck, not a complete cycle-level adjudication of all 59 edges.

## Findings

### PSC legacy-domain identity

The official PSC announcement dated 01-02-2024 states that the Commission's official website migrated to psc.wb.gov.in and that the previous wbpsc.gov.in URL no longer exists. This supports treating the legacy host as URL history for the same Commission, not as a second authority identity or conducting relationship.

Primary source: https://www.psc.wb.gov.in/Download?param1=An_20240201164312_Announcement122024.pdf&param2=advertisement

Disposition: one PSC identity with legacy host metadata is supported. The exact current exam-cycle role still requires the relevant advertisement; no relation row is changed.

### GP / PS / ZP recruitment committee framework

P&RD Order No. 5198-PN/O/III/2E-12/2012, dated 28-08-2023, was opened and inspected (official 3-page PDF). At PDF page 1, lines 6–12, the order invokes section 212 of the West Bengal Panchayat Act, 1973 and reconstitutes District Level Selection Committees for recruitment to Gram Panchayat, Panchayat Samiti and Zilla Parishad/Mahakuma Parishad establishments. Lines 21–31 identify district-level membership, including the District Magistrate as Chairperson and District Panchayat & Rural Development Officer as Member Secretary. A separate hill-area committee is described at lines 41–58.

Primary source: https://prd.wb.gov.in/services/resources/orders/5198_0002_638290708229250744.pdf

Disposition: direct framework evidence supports district-scoped committees and does not support the current DLSA South 24 Parganas / WBSLSA conducting edges. Exact district/cycle notices and portal workflow remain necessary. Do not substitute a generic statewide authority.

### Power utility employer/cycle split

The official WBSETCL career page lists Employment Notification REC/2026/04 dated 25-11-2026. Its detailed 14-page official PDF was opened: page 1 lines 9–13 identifies WBSETCL's direct recruitment; page 2 lines 38–52 and 64–76 lists Junior Engineer (Electrical) Grade-II and Office Executive; pages 8 and 12 describe WBSETCL selection and CBT arrangements.

Primary sources: https://www.wbsetcl.in/career.php
https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf

WBERC's official functions page identifies section 86 Electricity Act functions including tariff determination, regulation of electricity procurement, transmission/wheeling facilitation, licensing and dispute adjudication (lines 89–111). Those are regulatory functions, not evidence of recruitment for WBSEDCL or WBSETCL.

Primary source: https://www.wberc.gov.in/objectives_and_functions

Disposition: WBERC's current conducting/recruiting role is unsupported. WBSETCL is directly evidenced as recruiter and selection administrator for its own REC/2026/04 cycle, including JE Electrical Grade-II and Office Executive. WBSEDCL's own JE cycle remains separate. No relation or exam record is changed.

### KPS succession — still incomplete

The existing proposal cites the WBAT O.A. 536/2018 judgment and a PSC-hosted final result for Krishi Prayukti Sahayak Recruitment Examination 2016. The WBAT PDF timed out during direct open in this session. The original WBSSC advertisement and PSC final result still require direct document inspection and reconciliation to the exact 2016 cycle.

Primary-source leads:
https://www.wbat.gov.in/judgement/OA-536%20%20of%202018_070918%20JUDGMENT.pdf
https://pscwbapplication.in/pdf18/RECOMMENDED-CANDIDATES-RESULTS-OF-KRISHI-PRAYUKTI-SAHAYAK-RECTT-EXAM16.pdf

Disposition: retain KPS as HIGH-RISK / UNRESOLVED. Do not add WBSSC or relabel PSC until the original advertisement, transfer/succession evidence and PSC final result are inspected together.

## Limits and decisions

- This recheck supports PSC host alias treatment, district-level GP/PS committee framework and a WBSETCL-specific 2026 recruitment cycle distinct from WBERC regulation and WBSEDCL recruitment.
- It does not resolve all 59 edges, KPS succession, co-operative employer scope, Formflix portal linkage, HRB/WBBPE/WBSSC aliases or the 35-exam primary-source audit.
- No canonical relations.json, authorities.json, exam/post records, CSV, generated output, schema, database, Supabase, production, deployment, secrets, billing, Actions or PR merge was changed.
- No runtime test was run. Earlier runtime results remain tied to their respective historical tested snapshots.

## Next actions

1. Recover and inspect the original KPS WBSSC advertisement, WBAT judgment and PSC final result; reconcile all three to the same 2016 cycle.
2. Continue exact-cycle evidence capture for co-operative recruitment, Formflix portal links and remaining authority aliases.
3. Continue F03/F16, provenance, vacancy, department, public-contract, consumer-compatibility, trust/evidence and rollback gates.
4. Prepare exact canonical diffs only after evidence and contract review; obtain owner approval before mutation.
5. Run final pinned Termux validation and independently review every acceptance gate before recommending B2G-1 acceptance.