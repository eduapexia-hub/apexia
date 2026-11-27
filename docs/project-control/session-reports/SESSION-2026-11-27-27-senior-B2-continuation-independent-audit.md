# Apexia Jobs — Senior Session 27: B2 Continuation and Independent CSV Audit

- **Session:** 27
- **Date:** 27 November 2026 (Asia/Kolkata)
- **Role:** Senior lead developer / reviewer / project-control owner
- **Authorization:** Owner explicitly authorized continuation/completion of B2
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`
- **Starting verified SHA:** `8819c7edd625d9356a8e4d1f142995c296710495`
- **Existing PR:** #10, open draft; no new PR opened
- **Scope boundary:** B2 only. No B3, M6, junior tasks or junior agents.

## 1. Handover revalidated
Confirmed existing B2 branch and draft PR #10. Recovered B2 evidence tree and project-control records: B2 README, Session 24–26 reports, current state, work register, acceptance gates, blockers, evidence index, canonical structural crosswalk, family taxonomy, route/public-label discrepancies, alias review, hostless records, multi-match dispositions and conflict reports. No existing work was restarted or discarded.

## 2. Significant historical recovery availability correction
A fresh recursive branch-tree inspection identified the historical recovery package at `docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/`, including:
- `historical_214_parser_register.csv`;
- `B0_Historical_Recovery_Handoff.md`;
- recovered `authorities.json` and merged register;
- archived generator/input/source manifests and recovered snapshot.

The B0 handoff records 214 unique historic hosts, parser distribution custom=101, nic=91, s3waas=22, and byte-identical reproduction from the recovered generator. Older notes stating the material could not be found are superseded for current branch availability. The historical package is preserved; no current canonical record was changed.

This availability correction does **not** resolve the exact original 13-family + 2-listing dispute IDs/definitions. The relevant recovered files inspected did not expose that original row-level dispute population; keep it separate from 19 parser-family and 44 route discrepancy rows.

## 3. Independent CSV audit
Fetched and independently parsed ten B2 registers with quote-aware CSV handling. Row counts and key uniqueness:

| Register | Rows | Unique primary key | Duplicate key |
|---|---:|---:|---:|
| canonical 268 audit | 268 | 268 slugs | 0 |
| historical 214 audit | 214 | 214 slugs | 0 |
| non-corpus 54 audit | 54 | 54 slugs | 0 |
| P4 145 recheck | 145 | 145 hosts | 0 |
| M5 62 assignment audit | 62 | 62 assignment IDs | 0 |
| 44 route recheck | 44 | 44 discrepancy IDs | 0 |
| 70 discrepancy register | 70 | 70 discrepancy IDs | 0 |
| hostless 50 register | 50 | 50 slugs | 0 |
| alias review | 24 | 24 group IDs | 0 |
| five multi-match dispositions | 5 | 5 candidate IDs | 0 |

Field reconciliation: historic host/name/normalized URL/status = 214/214 each; historic public label = 207/214; P4 host match = 145/145; assignment slug/host/name = 62/62 each; route recheck/register status agreement = 44/44.

Discrepancy counts: 19 parser taxonomy differences; 44 listing-route literal differences; 7 public-label differences. Route normalization: 36 different, 1 equivalent, 7 no-current-route. Hostless partition: 28 university-directory candidates, 20 B1 candidate/name associations, 2 neither. These are structural/evidence findings, not legal identity adjudications or host promotions.

The audit is recorded in `evidence/B2-IDENTITY-RECONCILIATION/B2_SESSION27_INDEPENDENT_CSV_INTEGRITY_AUDIT.md`. The audit was performed from fetched branch CSVs during this session. No repo-local audit script was executed, and no application/reader tests or build are claimed.

## 4. Audit boundary and safety
No canonical `authorities.json`, M5 assignment, family, host, URL, role, reader/parser, app, database/schema/migration, security, Cloudflare, deployment or production changes. No junior task or agent. No B3.

## 5. Session 27 work completed
- Owner authorization acknowledged and work initiated.
- Existing branch/PR and handover recovered.
- Historical recovery material availability rechecked and correction documented.
- Independent row-count/key-uniqueness audit across ten CSVs completed.
- Independent field reconciliation values and route status totals verified.
- Audit report committed to branch.

## 6. Remaining B2 completion work
1. Continue evidence-led recovery/adjudication of original 13 family + 2 listing dispute IDs/definitions; no substitute denominators.
2. Complete final identity/host/source URL and recruitment-route dispositions, including unresolved candidates/hostless/URL-less cases.
3. Reconcile alias/shared-host/portal relationship and multi-match dispositions, preserving qualified exceptions.
4. Complete taxonomy and reader/family evidence disposition without treating literal mismatches as defects.
5. Independently inspect CSV integrity and control records at the eventual final candidate SHA.
6. Complete B2 Senior Acceptance Report, uncertainty/exception register, reproducible validation result, work register, current state, evidence index, session archive and B3 readiness/entry criteria.
7. Stop after B2 closeout. Do not start B3.

**Status at end of Session 27:** B2 IN_PROGRESS. This is a continuation/audit checkpoint, not milestone closeout. M5 acceptance remains separate; M6 remains CLOSED.


### Session 27 supplement — disposition/shape validation

A supplemental quote-aware parse found zero row-width errors in the 268 crosswalk (40 columns), 214 historical audit (22), 24 alias review (16), 5 multi-match register (12), 7 public-label register (13) and 50 hostless register (22). B1 crosswalk disposition counts: 213 historical matches with qualifications; 54 non-corpus host/route unverified; 1 high-priority identity conflict. Canonical audit still marks 268/268 legal identity NOT independently adjudicated. Public-label statuses: 4 VERIFIED, 2 PARTIALLY_VERIFIED, 1 UNVERIFIED. Hostless status partition: 20 B1 name links, 28 university directory host candidates, 2 candidate-route rows awaiting direct capture. No inference/promotion.

## Session 27 source recheck — WBBPE extra hosts

The official WBBPE migration notice names `wbbpe.org` and `wbbprimaryeducation.org` as discontinued from 26 May 2025 and replaced by `wbbpe.wb.gov.in`. Additional indexed/opened pages on `wbbeprimary.org` and `wbbprimary.org` show WBBPE naming/contact and old notices but neither is named in the notice or independently linked from the current official .gov.in host. These are recorded as unverified duplicate-content/lookalike candidates; possible stale mirror/impersonation risk is noted without alleging fraud. Alias group B1-ALIAS-001 was updated; no canonical host/URL/recruitment route/public label changed. Detailed note: `B2_WBBPE_LOOKALIKE_HOST_RECHECK_SESSION27.md`.


Session 27 source recheck: Howrah District official links and HMC-issued 2025 recruitment corrigendum support current `myhmc.in` host/recruitment route; old `hmcgov.in` lifecycle/redirect remains unverified. Qualified public-label row updated and evidence note committed.


Session 27 university route rechecks: Jadavpur recruitment archive, DHU notices and SRMUJ recruitment evidence verified; Sanskrit College first-party recruitment items partial; DDU direct route remains open. Updated 28-university route register now 16 direct verified (one host-qualified), 2 partial, 9 open, 1 integrity concern. SRMUJ `srcmuj.org` directory host versus first-party `srcmujhargram.ac.in` recruitment host remains alias unresolved. Source note committed.