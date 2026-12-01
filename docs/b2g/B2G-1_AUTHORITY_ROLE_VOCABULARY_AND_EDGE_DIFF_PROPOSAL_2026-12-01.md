## Session 93 — KPS exact-cycle authority disposition (2026-12-01)

KPS 2016 succession is now primary-source supported by the 2017 Repealing Act, WBAT O.A. 536/2018 and PSC final result dated 06-10-2018. Candidate cycle-aware rows are: (1) new distinct historical West Bengal Staff Selection Commission entity wb-staff-selection-commission-2011 as recruiting_authority and exam_conducting_body; (2) canonical PSC psc-wb-gov-in as successor_finalising_authority; (3) remove wbpsc-gov-in duplicate-domain edge. The historical WB Staff Selection Commission must not be confused with the West Bengal Central School Service Commission represented by westbengalssc.com / wbsschelpdesk.com. Full evidence and exact proposed before/after rows: docs/b2g/B2G-1_KPS_2016_AUTHORITY_SUCCESSION_SESSION93_2026-12-01.md. This remains an unapproved proposal pending cycle-aware contract/role vocabulary and exact owner approval; current relations.json remains untouched.

# B2G-1 — Authority role vocabulary and 59-edge disposition proposal

**Prepared:** 2026-12-01  
**Status:** PROPOSAL ONLY — NOT OWNER-APPROVED FOR CANONICAL MUTATION  
**Branch reviewed:** `senior/b2g-1-data-foundation-2026-12-01`  
**Input snapshot:** `public/data/jobs/relations.json` and `public/data/jobs/authorities.json` at the branch head reviewed for Senior Session 91  
**Scope:** All current `exam_authority` relationships (59 edges across 35 exam records)

## 1. Executive finding

A fresh read-only parse found exactly **59** `exam_authority` edges across **35** exam rows. All **59/59** currently have `role: "conducting"`. This is not semantically safe: the relation set includes legacy-domain duplicates, application portals, a regulator, legal-services bodies and employer/recruiter cycles that must not be collapsed into a generic conductor role.

This proposal records a role vocabulary and an edge-by-edge triage disposition. It does **not** change `relations.json`, `authorities.json`, exam records, generated CSVs, database rows or public output. A proposed role is not a canonical fact until the exact recruitment cycle/notice and first-party evidence support it.

## 2. Recommended controlled role vocabulary

Use stable machine values (lower snake case) with the following meanings:

| Role value | Meaning | Minimum evidence |
|---|---|---|
| `exam_conducting_body` | Body that actually arranges/administers the examination or assessment | Notice, rules or official result explicitly assigning conduct |
| `recruiting_authority` | Body that owns the recruitment process / issues the recruitment advertisement | Exact cycle advertisement or governing recruitment rule |
| `appointing_authority` | Body legally empowered to make the appointment | Advertisement, service rule or appointment instrument |
| `employer` | Organisation to whose establishment the post belongs | Exact vacancy notice / establishment record |
| `issuing_department` | Department that issues or sponsors the notice / establishes recruitment framework | Signed order, notice or department instruction |
| `selection_committee` | Committee formally constituted to shortlist/select for the specified cycle | Constitution order naming committee and scope |
| `application_portal` | Website/vendor used to receive applications or publish candidate workflow | Link from the exact official notice and verified workflow |
| `oversight_regulator` | Statutory regulator with oversight, not a recruiter unless separately evidenced | Statute / regulator's official functions; never infer recruitment |
| `successor_finalising_authority` | Body that takes over or finalises a predecessor body's recruitment cycle | Official transfer/succession order or final result |
| `notice_publisher` | Official host that publishes the notice but is not otherwise the recruiter | Official publication record |
| `historical_authority` | Predecessor authority retained only to explain a historical cycle | Original notice / official succession record |

**Do not use** `conducting` as a catch-all. Do not create a generic `authority` role. A single organisation may have multiple roles, but each role must be separately supported and cycle-scoped. A domain alias is not a second authority role.

## 3. Relationship record / contract requirements

Before implementing the vocabulary, review all consumers of `exam_authority` and define a backwards-compatible contract. The target logical relationship should include:

- `exam_slug` — existing exam family identifier;
- `cycle_id` — mandatory stable identifier for a specific recruitment/exam cycle (or an explicitly documented legacy-cycle identifier);
- `authority_slug` — canonical authority identity, not a duplicate domain alias;
- `role` — one value from the controlled vocabulary above;
- `notice_id` and/or `advertisement_no` — exact notice/cycle reference where available;
- `source_url` — first-party evidence supporting this exact relationship, not merely the authority homepage;
- `evidence_grade` — controlled evidence status (e.g. `primary_exact`, `primary_framework`, `secondary_lead`, `unverified`);
- `valid_from` / `valid_to` — optional effective period where the relationship changes over time;
- `scope_note` — concise statement of what this edge does and does not claim.

A deterministic `edge_id` should be derived from the stable cycle, authority and role tuple if downstream tooling requires identity. Do not assign arbitrary row numbers as permanent IDs. Do not add fields until schema validation, exporter serialization, public contract, and all consumers have been audited. Existing 59 rows have no cycle or notice key; that is a material limitation, not a reason to invent them.

## 4. Complete current 59-edge inventory and proposed disposition

The following inventory reproduces the current relationship membership. Every current row has role `conducting`; the disposition column is a review direction, not an approved mutation.

| Exam slug | Current authority edge(s) | Count | Proposed disposition |
|---|---|---:|---|
| `audit-accounts` | PSC West Bengal; PSC legacy domain | 2 | Retain one canonical PSC identity for the exact cycle; treat `wbpsc.gov.in` as legacy domain metadata, not a second conducting edge. Verify the relevant advertisement. |
| `clerkship` | PSC West Bengal; PSC legacy domain | 2 | Same PSC identity/legacy-domain treatment; cycle-specific PSC role(s) require exact notice. |
| `coop-bank` | West Bengal Municipal Service Commission (MSCWB) | 1 | **Do not trust as conducting.** Current exam scope is co-operative recruitment; MSCWB's remit is urban local bodies. Do not globally substitute WEBCSC: employer, CCE/Chapter XIIIA status, Group-D exceptions and cycle must be established first. |
| `excise-constable` | West Bengal Police Recruitment Board (WBPRB) | 1 | Plausible recruiting/exam authority; verify exact recruitment advertisement and role split before assigning. |
| `fire-operator` | PSC West Bengal; PSC legacy domain | 2 | Consolidate duplicate domain identity; exact PSC advertisement must establish recruiting and/or conducting role. |
| `food-si` | PSC West Bengal; PSC legacy domain | 2 | Consolidate duplicate domain identity; exact cycle notice needed. |
| `forest-service` | PSC West Bengal; PSC legacy domain | 2 | Consolidate duplicate domain identity; ensure exam scope includes both West Bengal Forest Service and Sub-Ordinate Forest Service where applicable. |
| `gp-ps` | DLSA South 24 Parganas; WBSLSA | 2 | **Do not trust either as conducting.** P&RD order identifies district-level selection committees. Consider notice/district-specific committee relationships and P&RD issuing/oversight role; portal only if notice confirms. |
| `hc-clerical` | High Court at Calcutta; Formflix recruitment portal | 2 | Keep High Court as notice/recruiting authority where supported; classify Formflix only as `application_portal` after exact notice link verification. |
| `hc-groupd` | High Court at Calcutta; Formflix recruitment portal | 2 | Same distinction; do not call the portal a conducting body. |
| `hc-ldc` | High Court at Calcutta; Formflix recruitment portal | 2 | Same distinction; notice scope may be district-court-specific. |
| `hc-steno` | High Court at Calcutta; Formflix recruitment portal | 2 | Same distinction; exact cycle/notice required. |
| `hrb-services` | WB Health Recruitment Board; alternate domain | 2 | Consolidate only if alternate host is proven to be an alias; do not create two authority edges for one body. Exact HRB notice determines role. |
| `icds-supervisor` | PSC West Bengal; PSC legacy domain | 2 | Consolidate duplicate PSC domain identity. Preserve the exact Female Only / AWW-CW cycle scope; do not broaden. |
| `jail-warder` | WBPRB | 1 | Plausible recruiting/exam authority; verify exact advertisement and cycle. |
| `judicial-service` | PSC West Bengal; PSC legacy domain | 2 | Consolidate duplicate PSC domain identity; preserve any consultation/constitutional role distinction if the source makes it relevant. |
| `kps` | PSC West Bengal; PSC legacy domain | 2 | **Current relationship set incomplete/misleading.** Historical 2016 recruitment was originally WBSSC-conducted and later finalised by PSC. Model original body and successor/finalising authority by cycle; legacy PSC domain is not a separate body. |
| `misc-services` | PSC West Bengal; PSC legacy domain | 2 | Consolidate duplicate PSC domain identity; exact Advt. 13/2024 supports PSC cycle, but do not imply one generic cycle for all years. |
| `municipal-fso` | MSCWB | 1 | Plausible MSCWB recruitment role for municipal cycle; verify exact advertisement and distinguish recruiter from exam conductor. |
| `municipal-ja` | MSCWB | 1 | Same; exact cycle evidence required. |
| `municipal-mazdoor` | MSCWB | 1 | Same; confirm municipal employer/cadre and notice-specific remit. |
| `municipal-sae` | MSCWB | 1 | Same; exact cycle/employer and role evidence required. |
| `mvi` | PSC West Bengal; PSC legacy domain | 2 | Consolidate duplicate PSC identity. Split Technical Advt. 18/2024 from Non-Technical Advt. 17/2024; do not combine cycles or infer the detailed technical scheme. |
| `power-je` | WBERC; WBSEDCL | 2 | **WBERC edge unsupported as recruiter/conductor** (regulator). Split WBSETCL 2026 JE cycle from WBSEDCL's separate JE cycle; add only notice-proven employer/recruiter relationships. WBSETCL is currently missing. |
| `power-oe` | WBERC; WBSEDCL | 2 | **WBERC edge unsupported as recruiter/conductor.** Official WBSETCL 2026 notice includes Office Executive; reviewed evidence does not establish a WBSEDCL Office Executive cycle. Split by employer/cycle. |
| `prb-constable` | WBPRB | 1 | Plausible recruiting/exam authority; verify exact advertisement and whether KP/WBP cycles share the same committee. |
| `prb-si` | WBPRB | 1 | Plausible recruiting/exam authority; exact cycle evidence required. |
| `primary-tet` | WBBPE; alternate WBBPE domain | 2 | Confirm canonical identity and treat the second host as alias only if first-party ownership/redirect evidence supports it. One authority edge per cycle, not per hostname. |
| `sae-psc` | PSC West Bengal; PSC legacy domain | 2 | Consolidate PSC domain identity; disambiguate the exact SAE recruitment cycle/post title before role assignment. |
| `set` | West Bengal College Service Commission | 1 | Plausible statutory SET authority; verify exact cycle notice and role. |
| `slst` | WBSSC old site; WBSSC current site | 2 | Same commission / historical and current site distinction likely; model one canonical body and cycle-specific notice publisher/portal metadata, not two conducting bodies. Verify current legal identity and cycle. |
| `upper-primary-tet` | WBSSC old site; WBSSC current site | 2 | Consolidate site identity only after exact historical cycle/authority check; do not merge with WBBPE Primary TET. |
| `wbcs` | PSC West Bengal; PSC legacy domain | 2 | Consolidate PSC domain identity; cycle-specific rules/notifications can supersede prior scheme, so scope every edge to the applicable advertisement. |
| `wbmsc-services` | MSCWB | 1 | Plausible MSCWB recruitment role; verify exact service/municipal scope and advertisement. |
| `wssc-group-cd` | WBSSC old site; WBSSC current site | 2 | Consolidate canonical body/alias only after exact cycle check; distinguish old portal from present authority and preserve original notice chronology. |

**Inventory reconciliation:** 35 distinct exam slugs; 59 current edges; no edge omitted from the table. The current rows contain (a) 12 PSC/legacy-PSC pairs, (b) four High Court/Formflix pairs, (c) HRB and WBBPE alternate-host pairs, (d) three WBSSC old/current-host pairs, (e) two power rows with WBERC/WBSEDCL, plus the remaining single-authority and special-scope rows. This classification is a review aid, not a substitute for source-by-source edge verification.

## 5. Priority issue groups and evidence already recorded

### 5.1 PSC legacy host duplication

The official PSC announcement dated 01-02-2024 says the Commission's official site migrated to `psc.wb.gov.in` and that `wbpsc.gov.in` no longer exists. Therefore, where `wbpsc-gov-in` is merely the legacy domain of the same Commission, it must not be represented as a second conducting authority. Keep the historical URL/host as alias or provenance metadata, not a duplicate authority relation.

Source: https://psc.wb.gov.in/Download?param1=An_20240201164312_Announcement122024.pdf&param2=advertisement

### 5.2 KPS succession

The existing semantic review records the WBAT judgment and PSC final result: KPS 2016 was originally advertised/conducted by erstwhile WBSSC and later finalised by PSC. The model must retain both historical facts with distinct roles and cycle scope. The current graph has PSC twice (current and legacy domain) and omits WBSSC.

Evidence:
- WBAT O.A. 536/2018 judgment: https://www.wbat.gov.in/judgement/OA-536%20%20of%202018_070918%20JUDGMENT.pdf
- PSC final result: https://pscwbapplication.in/pdf18/RECOMMENDED-CANDIDATES-RESULTS-OF-KRISHI-PRAYUKTI-SAHAYAK-RECTT-EXAM16.pdf

### 5.3 GP/PS committee model

P&RD Order 5198-PN/O/III/2E-12/2012 dated 28-08-2023 reconstitutes District Level Selection Committees for GP/PS/ZP recruitment. Existing DLSA/WBSLSA edges do not match that described committee framework. The data may need district/notice-specific committee records rather than one statewide exam authority pair.

Evidence:
- P&RD order: https://prd.wb.gov.in/services/resources/orders/5198_0002_638290708229250744.pdf
- GP recruitment rules: https://dppg.wb.gov.in/GovOrder/PNRD/NIRMAN_SAHYEK_RECRUITMENT.pdf

### 5.4 Co-operative recruitment

The existing semantic review records the Co-operative Service Commission rules and the 09-07-2026 Calcutta High Court decision concerning a Co-operative Credit Structure Entity. The correct authority cannot be determined from the broad `coop-bank` label alone. Confirm actual employer, entity classification, Group-D status, cycle and applicable statutory route before adding/removing an edge.

Evidence:
- Co-operation Department: https://cooperation.wb.gov.in/organizational-structure
- Official Rules: https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf
- Judgment: https://indiankanoon.org/doc/123413187/

### 5.5 Power utility recruitment

WBERC is a regulator, not the employer for WBSEDCL/WBSETCL vacancies. The existing review records the separate WBSETCL 2026 recruitment notification and WBSEDCL 2025 JE notification. The combined exam rows must be split by actual employer and notification; do not map one employer's post to another's cycle.

Evidence:
- WBERC functions: https://wberc.gov.in/objectives_and_functions
- WBSETCL careers: https://www.wbsetcl.in/career.php
- WBSETCL notification: https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf
- WBSEDCL careers: https://portal.wbsedcl.in/irj/go/km/docs/internet/new_website/careers.html

### 5.6 High Court application portal

The authority catalogue itself names `chc-formflix-org` as “Calcutta High Court Recruitment Cell — application portal”. Its current `conducting` role is semantically wrong. Verify the portal link on each exact official notice, then retain the portal as a portal relationship only if the target schema supports it. The High Court remains the substantive authority where its notice says so.

## 6. Safe implementation sequence (not yet authorised)

1. Finish the full 35-exam source audit and capture exact notice/cycle IDs for all 59 edges.
2. Confirm canonical authority identity and alias mapping for PSC, HRB, WBBPE and WBSSC host pairs.
3. Create the cycle-level schema proposal and consumer impact map; do not silently change the existing public contract.
4. Prepare a machine-readable proposed diff with one row per exact relationship, source URL, evidence grade and rationale.
5. Obtain owner approval for the exact diff, schema changes and affected consumers.
6. Apply only approved rows on the development branch; preserve a pre-change copy and produce deterministic rollback.
7. Run syntax checks, static CSV parity, fixtures, full validator, targeted semantic assertions and consumer compatibility checks on the exact commit.
8. Independently inspect generated output and compare the final 59-edge disposition against the approved ledger.
9. Keep B2G-1 open until runtime, data-contract, provenance, vacancy/department, trust and rollback gates all pass.

## 7. Explicit non-actions and acceptance boundary

- No canonical edge, authority, exam, post, notice or source URL was changed.
- No generated CSV was rewritten.
- No database, Supabase, production, secret, GitHub Actions, billing, deployment, PR merge or base-branch change was performed.
- No role is promoted from a proposal to a trusted public claim solely on this document.
- No assumption is made that the PSC legacy domain, Formflix portal, WBERC or legal-services authorities are independent exam conductors.
- F07 remains HIGH / OPEN. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 remains BLOCKED. B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

**Owner approval required:** exact canonical edge removals/additions/role changes, schema evolution, authority alias changes, and public consumer changes each require explicit approval after the exact proposed diff is presented.


## Session 143 — consumer compatibility audit (2026-12-01)

The role vocabulary proposal has now been checked against its actual repository consumers. `app/jobs/_gen/build.mjs` uses all `REL.exam_authority` edges as conducting links: the conducting directory set, authority profile “Examinations run”, exam index body counts and exam detail “Run by” list all ignore `edge.role`. The data-foundation validator checks only the legacy triple/endpoints and exact parity with `exams.authority_slugs`; it does not enforce a role enum, cycle/notice scope or evidence. Therefore changing role strings alone will not correct public output, and removing an edge requires a coordinated `exams.authority_slugs` crosswalk. See `docs/b2g/B2G-1_F07_CONSUMER_COMPATIBILITY_AUDIT_SESSION143_2026-12-01.md`.

Recommended design: additive `exam_cycles[]` and `exam_cycle_authority[]`, role-aware UI/validator, preserve v1 legacy graph during transition, separate authority aliases from authority identities, and do not count recruiting authority/employer/portal/regulator as exam conductor. This is still a design proposal. No owner approval, canonical change or code change is implied. F07 remains HIGH / OPEN.
