# B2 Family taxonomy reconciliation — P4 platform vs historic parser vs M5 reader

**Status:** EVIDENCE ANALYSIS COMPLETE FOR CURRENT 145-HOST SNAPSHOT; taxonomy mapping review remains open  
**Date:** 2026-11-27 (Asia/Kolkata)  
**Source:** P4 readiness snapshot, recovered 214-row historical parser register, current 62-row M5 assignment register  
**Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`

## 1. Do not compare these labels as one taxonomy
Three separate fields are present:
- **P4 family:** platform/site family (examples: `custom-html`, `custom-asp-jsp`, `nic-portal`, `wordpress`, `s3waas`).
- **Historical parser:** older, broader parser enum (examples: `custom`, `nic`, `wordpress`, `s3waas`).
- **M5 reader family:** reader implementation/processing family (examples: `custom`, `wordpress-rest`, `nic`, `s3waas`).

A literal mismatch between fields is not by itself a defect. The P4 and M5 labels describe different dimensions; the historic parser enum is broader and sometimes lacks a usable host-family detail.

## 2. Complete 145-host structural/taxonomy counts
- P4 population: **145 unique hosts**.
- Host match: **145/145** exactly match one canonical host and one historic host.
- P4 family vs historical parser: **17 exact**, **82 nonblank taxonomy differences**, **46 P4 family missing**.
- The 46 missing family labels are not inferred or filled in by B2.
- Parseable/assignment population: **62**; assignment `family_p4` exactly matches the P4 readiness family **62/62**.
- M5 reader family vs historical parser among assignments: **43 exact, 19 literal differences**.
- M5 reader family vs P4 platform family among assignments: **25 literal exact, 37 literal differences**. This is a cross-dimension comparison and must not be used as a defect count.

## 3. Historical parser → P4 platform family pairs (145 rows)
| Historical parser | P4 family | Count |
|---|---|---:|
| custom | custom-asp-jsp | 18 |
| custom | custom-html | 33 |
| custom | nic-portal | 7 |
| custom | wordpress | 8 |
| custom | s3waas | 2 |
| custom | missing (—) | 25 |
| nic | nic-portal | 2 |
| nic | wordpress | 2 |
| nic | custom-html | 2 |
| nic | s3waas | 7 |
| nic | custom-asp-jsp | 1 |
| nic | missing (—) | 21 |
| s3waas | s3waas | 17 |

The counts sum to 145. The 82 nonblank differences represent taxonomy refinement or taxonomy disagreement to be investigated, not a bulk remapping instruction. The 46 missing family values correspond to the no-answer P4 state in this snapshot and remain missing.

## 4. M5 vs historical parser (62 assignments)
| Historical parser | M5 reader family | Count |
|---|---|---:|
| s3waas | s3waas | 16 |
| nic | wordpress-rest | 1 |
| custom | custom | 27 |
| custom | wordpress-rest | 6 |
| custom | s3waas | 2 |
| nic | s3waas | 7 |
| custom | nic | 2 |
| nic | custom | 1 |

The 19 non-exact literal pairs are retained in `B2_DISCREPANCY_REGISTER.csv`. Review them against source captures and reader contract before proposing changes.

## 5. P4 platform family vs M5 reader family (62 assignments)
| M5 reader family | P4 platform family | Count |
|---|---|---:|
| s3waas | s3waas | 25 |
| wordpress-rest | wordpress | 7 |
| custom | custom-asp-jsp | 14 |
| custom | custom-html | 14 |
| nic | nic-portal | 2 |

The 37 non-exact pairs are not automatically wrong: a platform label and reader implementation label need a documented mapping. The `family_p4` field matches the readiness snapshot 62/62; this structural consistency is verified.

## 6. Recommended taxonomy treatment
- Keep P4 platform family and M5 reader family as separate fields.
- Keep historical parser labels immutable as legacy evidence.
- Maintain an explicit, versioned mapping table if a downstream system requires conversion.
- Do not infer P4 family for the 46 blank rows from host or historical parser.
- Reassess nonblank family differences with actual page captures and parser/reader tests.
- Do not change canonical records or parser/reader configuration from this report.

## 7. Verification
The expanded 145-row crosswalk `B2_P4_145_HOST_RECONCILIATION.csv` contains both source values and comparison fields for every host. The 145/145 host joins and all comparison counts were independently computed from the recovered CSV/Markdown sources. This report does not claim app tests or runtime reader behavior.

**B2 remains open.** No canonical/application change; no B3.
