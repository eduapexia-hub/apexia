# 05 — Source Coverage and Authority Audit

## 1. Scope and verdict

The source coverage record is not an exhaustive official recruitment-source universe. It is a reconciliation of the source populations present in the audited branch. The 62-row CSV is preserved row-for-row in COVERAGE_REGISTER.csv. The larger 268-record authority corpus and 145-host P4 readiness snapshot remain separate datasets.

**Verdict:** The 62-row M5 assignment register is useful as a reconstructed engineering worklist. It is not an authoritative source universe and must not be used to claim comprehensive West Bengal government recruitment coverage.

## 2. Three populations that must not be conflated

| Dataset | Count | Source | What it represents | What it does not prove |
|---|---:|---|---|---|
| Current authority identity corpus | 268 | public/data/jobs/authorities.json | Identity, category, roles, source URL and contact metadata | Recruitment listing exists; technical family; reader works |
| P4 parse-readiness snapshot | 145 | docs/m5/evidence/register_source/P4_PARSE_READINESS.md | Hosts with historical reachability/readiness assessment | All official recruitment sources; current availability |
| M5 assignment register | 62 | docs/m5/M5_FAMILY_ASSIGNMENTS.csv | P4 LIST-PARSEABLE rows reconstructed as M5 assignments | Original 214 crosswalk; exhaustive universe; 62 complete readers |

The current authority JSON has 268 records and fields: slug, name, name_bn, host, category, roles, public_label, status, origin, source_url, phone, email, address and contact_source. No record has a parser field. The F1 split records 28 CONDUCTS and 240 PUBLISHES_ONLY (268 total); 37 rows are flagged named_no_url. This is a role classification of authority records, not an exhaustive recruitment-route list or proof that each PUBLISHES_ONLY authority publishes recruitment notices.

The P4 snapshot reports:
- 62 LIST-PARSEABLE.
- 46 NO-ANSWER-HERE.
- 21 LIST-NOT-FOUND.
- 16 NEEDS-BROWSER.
- Total 145.

The 62 M5 rows have family labels:
- S3WaaS: 25.
- WordPress: 7.
- Custom ASP/JSP: 14.
- Custom HTML: 14.
- NIC: 2.
- Total: 62.

The split 14 + 14 is the P4 custom subtype split; the M5 baseline groups the two custom subtypes into a 28-source custom family.

## 3.1 Existing F1 authority-role split

docs/f1/F1_VERIFICATION.md records 28 conducting authorities and 240 publishes-only authorities, with conducts_only.csv (28 rows), publishes_only.csv (240 rows) and conducts_split.csv (268 rows). The split includes 37 named-no-URL records labelled “named; official site not provided”. This is a useful F1 identity/role classification, but it is not equivalent to the M5 reader-family assignment. A conducting authority can use an external application portal; a publishes-only authority may publish notices without conducting an examination; neither role alone proves a recruitment listing route.

## 3. Original crosswalk and reconstruction

CF-M5-07 records that an earlier 214-authority data/authorities.json had parser assignments: custom 101, NIC 91, S3WaaS 22. This historical mapping conflicts with the P4 family totals (25 S3WaaS, 7 WordPress, 28 custom, 2 NIC). The original file is not present in the audited branch tree.

M5_DECISIONS.md records that the current assignment register was reconstructed from P4_PARSE_READINESS.md and overlays. The register's 62 rows are not the original authority crosswalk. It records 13 family and 2 listing adjudications as open. The M5 progress record also says 58 rows remain open after four WordPress profiles were verified; profile verification does not resolve family/authority mapping.

No family assignment should be inferred from expected target totals.

## 4. Evidence disposition summary of the 62 current assignment rows

The current CSV source_disposition field has the following values:

| Disposition | Rows | Interpretation |
|---|---:|---|
| NOT_ASSESSED | 50 | No source disposition in the overlay |
| VERIFIED_HTML_PROFILE | 4 | Four evidence-backed WordPress HTML profiles |
| BLOCKED_ROBOTS_UNAVAILABLE | 1 | Anagraha robots retrieval timed out; route skipped |
| P4_ROUTE_CONTENT_SCOPE_MISMATCH | 2 | P4 routes do not establish recruitment listings |
| HISTORICAL_RECRUITMENT_ARCHIVE_ONLY | 1 | SHG/WBSCL visible notices are historical |
| BLOCKED_CROSS_ORIGIN_ROBOTS_REDIRECT | 1 | Siliguri robots redirect was blocked |
| SOURCE_CAPTURED_PARTIAL_PAGINATION | 1 | WBCSC page 1 captured; DataPager incomplete |
| DOCUMENT_ARCHIVE_NOT_RECRUITMENT_FEED | 1 | WBLLROA is an association document archive |
| BLOCKED_ROBOTS_FETCH_TIMEOUT | 1 | WBMSC robots request timed out |
| **Total** | **62** | **Dispositions are not equivalent to readers** |

The count 50 NOT_ASSESSED plus 12 other dispositions totals 62. Only four are explicitly VERIFIED_HTML_PROFILE. WBCSC is partial, and the other seven non-VERIFIED_HTML_PROFILE dispositions are not complete reader profiles.

## 5. WordPress source family

The WordPress disposition register records seven P4-labelled rows:

| Assignment | Host | State | Evidence and limitation |
|---|---|---|---|
| M5-FA-006 | calcuttatramways.com | VERIFIED_HTML_PROFILE | Career page with historical link group and related PDFs; no dates shown |
| M5-FA-032 | scertwb.org | VERIFIED_HTML_PROFILE | Notifications table; source-published date retained as metadata |
| M5-FA-037 | warehousingwb.com | VERIFIED_HTML_PROFILE | Exact route /documents/job-opportunities/; P4 /vacancy/ route rejected as demo/test material |
| M5-FA-060 | wbtidcl.com | VERIFIED_HTML_PROFILE | Careers table; invalid/reversed dates remain raw and ISO null |
| M5-FA-002 | anagrasarkalyan.gov.in | BLOCKED_ROBOTS_UNAVAILABLE | robots GET timed out twice; route/API skipped fail-closed |
| M5-FA-041 | wbgdrb.in | P4_ROUTE_CONTENT_SCOPE_MISMATCH | P4 route served unrelated RRB NTPC article; career category mixed third-party content |
| M5-FA-049 | wbllroa.in | DOCUMENT_ARCHIVE_NOT_RECRUITMENT_FEED | Association document archive; no recruitment-specific REST type established |

These are host-route evidence outcomes, not proof that every WordPress source in the product has been discovered.

## 6. Custom HTML / ASP/JSP source family

The custom-host disposition ledger has five of 28 reconstructed assignments with evidence:

| Assignment | Host | Disposition | Meaning |
|---|---|---|---|
| M5-FA-038 | wbcsc.org.in | SOURCE_CAPTURED_PARTIAL_PAGINATION | 15 first-page items; ASP.NET Next/Last and pages 2–4; no complete traversal |
| M5-FA-033 | shg.wbscl.in | HISTORICAL_RECRUITMENT_ARCHIVE_ONLY | 14 visible employment-notice rows; latest visible vacancy closing date 2020-03-24 |
| M5-FA-034 | siligurismc.in | BLOCKED_CROSS_ORIGIN_ROBOTS_REDIRECT | robots request redirected to www host; redirect not followed under same-origin policy |
| M5-FA-051 | wbmsc.gov.in | BLOCKED_ROBOTS_FETCH_TIMEOUT | robots request timed out; recruitment route not requested |
| M5-FA-005 | bmcwbgov.in | P4_ROUTE_CONTENT_SCOPE_MISMATCH | Captured route is a civic/property-tax notice article; separate Notice navigation link remains unverified |

Twenty-three reconstructed custom assignments have no source disposition in the current ledger. None of the five rows is a complete custom reader profile.

## 6.1 Examination record provenance finding

The current public/data/jobs/exams.json contains 35 records. All 35 have a null source_url, although all have authority_slugs. This confirms the earlier audit observation that the examination records lack record-level official source URLs. The F1 verification also records 17 PASS and 18 PARTIAL for per-stage subject checks and topics missing for all 35. See finding F-023 and the syllabus section in 01_EXECUTIVE_AUDIT_REPORT.md.

## 7. S3WaaS

The P4 snapshot lists 25 S3WaaS assignments. The audited M5 tree contains Alipurduar and Bankura fixtures. Alipurduar's P4 sample count is five but the captured fixture contains no matching table/items. Bankura's first page declares 42 pages, while the captured page two is empty and has no next link. The other S3WaaS hosts have not been individually demonstrated as complete by the evidence inspected here.

## 8. NIC

Two NIC-labelled rows are in the reconstructed assignment register. No NIC-specific reader was found in the audited M5 reader directory. Both require endpoint inspection or explicit non-reader dispositions.

## 9. Non-parseable P4 hosts

The 83 non-parseable rows are:
- 46 NO-ANSWER-HERE.
- 21 LIST-NOT-FOUND.
- 16 NEEDS-BROWSER.

These are historical P4 states. They do not prove that a host has no recruitment content. A later decision may be direct-link-only, browser-assisted, archive-only, temporarily blocked or excluded. The decision must be explicit and dated.

## 10. Row-level coverage register

COVERAGE_REGISTER.csv contains all 62 assignment rows from the audited M5 CSV. It preserves the P4 family label, effective listing URL (blank when rejected or unverified), source disposition, evidence path, capture hash, pagination observation, extraction/disposition state and decision status.

It intentionally does not synthesize 268 rows or 145 rows into the 62-row assignment matrix. The 268-record identity corpus and 145-host readiness snapshot need their own independently adjudicated crosswalk before a combined master source inventory can be claimed.

## 11. Required reconciliation

1. Recover original 214-authority source and parser crosswalk or record a formal owner-approved replacement.
2. Compare each of the 62 P4 assignments with the 268 current authority records and any historical source data.
3. Resolve shared domains, aliases, subdomains and authority relationships without treating a domain as an authority.
4. Independently discover additional official sources not in the corpus.
5. Record official recruitment URL separately from authority homepage and generic notice pages.
6. Give every candidate source a dated disposition and evidence reference.
7. Keep non-recruitment, archive-only, blocked and browser-only sources visible rather than deleting them.

## 12. Source coverage conclusion

The existing 62-row M5 register is not complete enough to serve as the product's final source universe. It is a reconstructed, partially dispositioned technical worklist. No 100% source coverage claim is supported.
