# B2 Final Reproducible Validation Results — Session 28

**Date:** 2026-11-27  
**Branch:** senior/m5-b2-identity-reconciliation-2026-11-27  
**Starting SHA:** 06ed8369fb1e853208bf752b20f061204b8e32f0  
**Scope:** B2 evidence CSV integrity only

## Executed audit

Twenty CSV registers were retrieved from the branch and independently quote-aware parsed in the connected tool execution environment. Checks covered declared row count, consistent row width, nonblank designated keys, uniqueness of designated keys, and cross-register comparisons/status partitions.

**Result: PASS — 20 files / 1,756 data rows / 0 failures.**

The file-by-file counts and keys are reproducible with the committed validate_b2_final_integrity.py script, run from a repository checkout.

| Register | Expected rows |
|---|---:|
| Canonical structural audit | 268 |
| P4 145 host reconciliation | 145 |
| P4 62 assignment crosswalk | 62 |
| Independent historical 214 validation | 214 |
| Independent non-corpus 54 audit | 54 |
| Independent assignment 62 audit | 62 |
| Independent route 44 recheck | 44 |
| Independent B1 candidate 268 crosswalk | 268 |
| Unresolved primary candidates | 186 |
| Five multi-match dispositions | 5 |
| Alias host review | 24 |
| Hostless reconciliation | 50 |
| Hostless university host map | 28 |
| Shared municipal route register | 22 |
| University recruitment route register | 28 |
| Discrepancy register | 70 |
| Public-label adjudication | 7 |
| Independent conflict register | 20 |
| Independent P4 145-host recheck | 145 |
| Non-corpus 54 reconciliation | 54 |
| **Total** | **1,756** |

## Cross-register results

- Historic 214: host 214/214, name 214/214, normalized entry/source URL 214/214, status 214/214, public-label 207/214.
- P4 host recheck: 145/145.
- Assignment recheck: slug 62/62, host 62/62, name 62/62.
- Route recheck: register status 44/44.
- Discrepancy categories: parser/family 19, listing route 44, public label 7.
- Route normalization: 36 normalized-different, 1 equivalent, 7 no current route.
- Hostless partition: 28 university-directory candidates, 20 B1 candidate links, 2 neither.
- Alias confidence: 19 HIGH, 4 MEDIUM, 1 LOW.
- Public-label evidence: 4 VERIFIED, 2 PARTIALLY_VERIFIED, 1 UNVERIFIED.

## Reproduction script and limitation

The new standard-library Python script performs these checks against the CSVs in this directory. It has not been executed in this environment because the GitHub repository checkout/filesystem was not available to the local execution runtime. The PASS above is from the independently executed quote-aware JavaScript audit—not from Python, CI or application tests.

No application build, reader/runtime, live pagination/archive completeness, deployment preview, production test, or full M5 regression suite was executed. The prior 211-test run is on an older commit and must not be attributed to this final candidate.

The CSV integrity PASS does not close identity, recruitment-route, reader-family or M5 acceptance gates.
