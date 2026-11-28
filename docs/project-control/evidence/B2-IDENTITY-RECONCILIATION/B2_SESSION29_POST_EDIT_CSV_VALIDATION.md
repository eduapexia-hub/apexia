# B2 Session 29 — Post-edit CSV integrity validation receipt

**Audit date:** 2026-11-28 (Asia/Kolkata)  
**Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`  
**Exact audited SHA:** `e9c72a784c3cae8829d0afd47705a3e57cfa3d6e`  
**Method:** independent quote-aware CSV parsing of files fetched from the exact GitHub branch state, executed in the connected tool environment.  
**Scope:** B2 evidence-register integrity and cross-register checks only.

## Result: PASS — zero failures

- 20 CSV registers; 1,756 data rows.
- Expected row counts matched for all files.
- Row widths consistent within each file.
- Designated primary-key fields present, nonblank and unique.
- Cross-register comparisons and status partitions matched expected values.

## Register row counts and key uniqueness

| Register | Rows | Unique key |
|---|---:|---|
| B2_CANONICAL_268_STRUCTURAL_AUDIT.csv | 268 | slug |
| B2_P4_145_HOST_RECONCILIATION.csv | 145 | p4_host |
| B2_P4_62_ASSIGNMENT_CROSSWALK.csv | 62 | assignment_id |
| B2_INDEPENDENT_214_HISTORICAL_VALIDATION.csv | 214 | slug |
| B2_INDEPENDENT_54_NONCORPUS_AUDIT.csv | 54 | slug |
| B2_INDEPENDENT_62_ASSIGNMENT_AUDIT.csv | 62 | assignment_id |
| B2_INDEPENDENT_44_ROUTE_DIFF_RECHECK.csv | 44 | discrepancy_id |
| B2_INDEPENDENT_268_B1_CANDIDATE_CROSSWALK.csv | 268 | authority_slug |
| B2_UNRESOLVED_186_PRIMARY_CANDIDATES.csv | 186 | candidate_id |
| B2_5_MULTIMATCH_CANDIDATE_DISPOSITIONS.csv | 5 | candidate_id |
| B2_24_ALIAS_HOST_REVIEW.csv | 24 | group_id |
| B2_HOSTLESS_50_RECONCILIATION.csv | 50 | slug |
| B2_HOSTLESS_28_UNIVERSITY_HOST_MAP.csv | 28 | canonical_slug |
| B2_SHARED_MUNICIPAL_ROUTE_22.csv | 22 | canonical_slug |
| B2_UNIVERSITY_RECRUITMENT_ROUTE_REGISTER.csv | 28 | slug |
| B2_DISCREPANCY_REGISTER.csv | 70 | discrepancy_id |
| B2_PUBLIC_LABEL_ADJUDICATION.csv | 7 | slug |
| B2_CONFLICT_REGISTER_INDEPENDENT.csv | 20 | conflict_id |
| B2_INDEPENDENT_145_P4_HOST_RECHECK.csv | 145 | p4_host |
| B2_NONCORPUS_54_RECONCILIATION.csv | 54 | slug |
| **Total** | **1,756** | **All unique** |

## Cross-register results

- Historical host/name/normalized URL/status: 214/214 each; public-label comparison: 207/214.
- Independent P4 host comparison: 145/145.
- Assignment slug/host/name: 62/62 each.
- Route recheck/register status: 44/44.
- Discrepancy categories: 19 parser taxonomy + 44 listing route + 7 public label.
- Route normalization: 36 normalized different + 1 equivalent + 7 no current route.
- Hostless partition: 28 university-directory candidates + 20 B1 candidate associations + 2 neither; **zero overlap** between the two candidate groups.
- Alias confidence: 19 HIGH / 4 MEDIUM / 1 LOW.
- Public-label evidence: 4 VERIFIED / 2 PARTIALLY_VERIFIED / 1 UNVERIFIED.

## Additional canonical and P4 population checks

- Canonical audit: 268 rows = 214 corpus + 40 named-no-URL + 14 research-added.
- 50 canonical rows have no host; 42 have no source URL.
- No duplicate normalized host in the 268-row canonical audit.
- One duplicate normalized-name group: two “West Bengal Board of Primary Education (legacy domain)” rows.
- P4 readiness: 145 hosts = 62 LIST-PARSEABLE + 46 NO-ANSWER-HERE + 21 LIST-NOT-FOUND + 16 NEEDS-BROWSER; all 145 host rows structurally matched; 62 have assignment-present=YES.

## Method and limitations

The parser handled quoted fields, escaped double quotes, commas within quoted values and record boundaries. It checked expected data-row counts, consistent row widths, required key columns, blank keys and duplicate keys. Cross-register checks recomputed the metrics above. The hostless partition was additionally checked for overlap.

This audit supersedes the earlier Session 28 and first Session 29 validation receipts for the current edited CSV population.

**Not claimed:** execution of the committed Python validator, application build, reader runtime, live pagination/archive completeness, CI, database/schema validation, deployment, production validation or the full M5 regression suite. The earlier 211-test result remains tied to its historical SHA and is not attributed to this B2 candidate.

This is a data-integrity PASS only. It does not establish legal identity, recruitment-route acceptance, reader-family acceptance, G-02 closure, B2 milestone acceptance or M5 acceptance. The original 13-family + 2-listing dispute population remains blocked and separate from the 19/44 discrepancy populations. B2 remains IN_PROGRESS / NOT ACCEPTED; B3 has not started.
