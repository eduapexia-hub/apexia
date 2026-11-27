# B2 Session 27 — Independent CSV Integrity Audit and Historical-Recovery Reconciliation

**Date:** 27 November 2026 (Asia/Kolkata)  
**Reviewer:** Senior lead (owner-authorised B2 continuation)  
**Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`  
**Starting verified SHA:** `8819c7edd625d9356a8e4d1f142995c296710495  
**Scope:** Evidence/control/data-integrity audit only; no canonical/application/reader/database/production edits.

## 1. Audit method

The reviewer fetched the named CSV evidence files directly from the B2 branch through the GitHub integration and independently parsed them as CSV with quoted-field handling. Checks covered non-empty data-row counts, primary-key uniqueness for registers where a key is declared, and field-level reconciliation values. This was a session-level independent recheck; no repository-local validator was executed in this session and this report does not claim a CI run.

## 2. Shape and key-integrity results

| File | Rows | Key checked | Unique | Duplicates |
|---|---:|---|---:|---:|
| B2_CANONICAL_268_STRUCTURAL_AUDIT.csv | 268 | slug | 268 | 0 |
| B2_INDEPENDENT_214_HISTORICAL_VALIDATION.csv | 214 | slug | 214 | 0 |
| B2_INDEPENDENT_54_NONCORPUS_AUDIT.csv | 54 | slug | 54 | 0 |
| B2_INDEPENDENT_145_P4_HOST_RECHECK.csv | 145 | p4_host | 145 | 0 |
| B2_INDEPENDENT_62_ASSIGNMENT_AUDIT.csv | 62 | assignment_id | 62 | 0 |
| B2_INDEPENDENT_44_ROUTE_DIFF_RECHECK.csv | 44 | discrepancy_id | 44 | 0 |
| B2_DISCREPANCY_REGISTER.csv | 70 | discrepancy_id | 70 | 0 |
| B2_HOSTLESS_50_RECONCILIATION.csv | 50 | slug | 50 | 0 |
| B2_24_ALIAS_HOST_REVIEW.csv | 24 | group_id | 24 | 0 |
| B2_5_MULTIMATCH_CANDIDATE_DISPOSITIONS.csv | 5 | candidate_id | 5 | 0 |

The tested key columns contain no duplicates. These checks do not establish uniqueness of names, hosts, aliases, URLs or legal entities; those dimensions have their own relationship rules and registers.

## 3. Independent field-level reconciliation

| Comparison | Independent result |
|---|---:|
| Historic host match | 214/214 |
| Historic name match | 214/214 |
| Historic URL normalized match | 214/214 |
| Historic status match | 214/214 |
| Historic public-label exact match | 207/214 |
| P4 host match to canonical | 145/145 |
| M5 assignment slug match | 62/62 |
| M5 assignment host match | 62/62 |
| M5 assignment name match | 62/62 |
| Route discrepancy status matches existing register | 44/44 |

The seven public-label differences remain a distinct adjudication population and are not folded into identity or route comparisons.

## 4. Discrepancy denominators independently confirmed

The 70-row discrepancy register contains:

- **19** `PARSER_TAXONOMY_DIFFERENCE`;
- **44** `LISTING_ROUTE_LITERAL_DIFFERENCE`;
- **7** `PUBLIC_LABEL_DIFFERENCE`.

The 44 independent route rechecks classify as **36 normalized-different**, **1 normalized-equivalent**, and **7 no-current-route**. This supersedes earlier Session 24 wording that stated 43 normalized differences. The 13-family + 2-listing historic dispute is a separate population and is not represented by these totals.

## 5. Hostless crosswalk partition

The 50-row hostless register independently parsed as 50 unique slugs. Its relationship fields partition as follows:

- 28 WBSCHE directory-linked university host candidates;
- 20 B1 name/candidate associations;
- 2 rows with neither of those mapping fields populated.

The 28 and 20 groups are **not additive unique entities or verified individual hosts**; candidate links may represent different evidence types and do not promote canonical host/source URL fields. The two unmapped rows remain explicitly carried forward.

## 6. Historical recovery package: availability correction

The current B2 branch contains a preserved historical recovery package under `docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/`, including `historical_214_parser_register.csv`, `B0_Historical_Recovery_Handoff.md`, the recovered snapshot, and its generator/input evidence. The handoff records 214 unique hosts, historical parser values `custom` 101 / `nic` 91 / `s3waas` 22, byte-identical generator reproduction, and historical/current corpus-host set equality.

Earlier project-control notes that the package/source was unavailable are **superseded for availability** by the material found in the current branch. This discovery does not change the B0/B2 acceptance boundary: coarse historical parser labels are not the operational M5 reader taxonomy, and the original 13 family + 2 listing dispute IDs/definitions have not been recovered in the material inspected during Session 27. They remain open, separate, and must not be inferred from the 19 or 44 rows.

## 7. Audit disposition

**PASS — structural CSV key/row checks for the ten listed files.**  
**PASS WITH QUALIFICATIONS — field reconciliation values listed in §3 independently match the fetched rows.**  
**OPEN — original 13 + 2 dispute recovery and identity/route adjudication.**  
**NOT RUN — repository-local validation script, app/unit/integration suite, reader runtime, pagination, build, deployment or production checks.**

No canonical data, assignment family/host/URL, application code, reader code, database/schema/migration, Cloudflare or production change was made. B3 was not started. M6 remains closed.


## 8. Supplemental CSV-width and disposition-status checks

A second quote-aware parse of seven high-value registers checked row-width consistency and counted disposition values:

| Register | Columns | Rows | Width errors | Status distribution |
|---|---:|---:|---:|---|
| Canonical 268 audit | 26 | 268 | 0 | 268 NOT INDEPENDENTLY ADJUDICATED |
| B1 crosswalk | 40 | 268 | 0 | 213 historical matches with qualifications; 54 non-corpus host/route unverified; 1 high-priority identity conflict |
| Historical 214 validation | 22 | 214 | 0 | 214 exact 5-field matches (blank/null normalized) |
| Alias review | 16 | 24 | 0 | 18 evidence carried forward/no new capture; 6 distinct source-recheck dispositions |
| Multi-match | 12 | 5 | 0 | 3 qualified entity relationship; 1 strong link with portal authorization qualified; 1 open domain/route relationship |
| Public-label register | 13 | 7 | 0 | 4 VERIFIED; 2 PARTIALLY VERIFIED; 1 UNVERIFIED |
| Hostless 50 register | 22 | 50 | 0 | 20 B1 name-match/individual host not established; 28 university host candidates/recheck pending; 2 route candidates/direct capture open |

The crosswalk status distribution does not upgrade legal identity: the 213 historical continuity matches are qualified structural matches; 54 non-corpus rows retain host/route uncertainty; one high-priority conflict is singled out. The canonical structural audit explicitly marks all 268 records NOT INDEPENDENTLY ADJUDICATED for legal identity/source relationship.
