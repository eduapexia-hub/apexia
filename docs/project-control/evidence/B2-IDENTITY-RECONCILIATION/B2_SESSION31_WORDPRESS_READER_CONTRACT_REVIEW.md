# B2 Session 31 — WordPress HTML reader-contract and P4-only family review

## Four WordPress HTML reader contracts

The four previously qualified WordPress HTML profiles were re-run against the latest preserved first-party captures from run 45691273663 using the registered source-specific profiles in app/jobs/_watch/wp_profiles.py and the production HTML reader in app/jobs/_watch/wp_html.py.

| Record | Profile | Latest route HTTP | Parsed items | Pagination | Row errors | Public WP v2 types |
|---|---|---:|---:|---|---:|---:|
| M5-FA-006 — Calcutta Tramways | CTC-CAREER-CONTRACTUAL-BUS-DRIVER-LINK-GROUP-2026-11-25 | 200 | 1 | Complete | 0 | 15 |
| M5-FA-032 — SCERTWB | SCERTWB-NOTIFICATIONS-TABLE-2026-11-25 | 200 | 8 | Complete | 0 | 15 |
| M5-FA-037 — West Bengal State Warehousing Corporation | WBSWC-JOB-OPPORTUNITIES-TABLE-2026-11-25 | 200 | 26 | Complete | 0 | 11 |
| M5-FA-060 — WBTIDCL | WBTIDCL-CAREERS-TABLE-2026-11-25 | 200 | 4 | Complete | 0 | 15 |

All four profiles returned reader state ITEMS and passed the latest-capture parse with zero row errors. The 215-test M5 offline suite also passed, including test_wp_html.py and test_wordpress_dispositions.py.

Public WordPress v2 type discovery exposed no job/career/recruitment/vacancy/employment-specific custom post type on any of the four hosts. This does not exclude recruitment content in generic posts/pages. The verified contract is the source-specific HTML profile; no WordPress REST job-feed reader is claimed.

## Eleven P4-label-only family rows

The 11 Session 30 P4-label-only rows are M5-FA-008, 011, 014, 015, 021, 022, 028, 047, 048, 055 and 061. Session 31's 28-route capture batch overlaps only M5-FA-055. Its exact P4 route returned HTTP 200 and shows a Career page, but this does not establish the P4 NIC label or any platform family. The other ten rows have no direct family capture in Session 31.

Therefore:
- Four WordPress HTML reader contracts are now VERIFIED for their source-specific HTML profiles.
- The historical parser labels remain preserved separately; no blanket historical-custom-to-WordPress mapping is made.
- Ten P4-only family rows remain without direct family capture.
- M5-FA-055 has route-content evidence but its platform family remains unresolved.
- No canonical, assignment, route or family promotion was made.

Detailed row-level outcomes are in B2_ROW_LEVEL_FAMILY_READER_ADJUDICATION_SESSION31.csv. Final validation receipt: B2_SESSION31_VALIDATION_RESULTS.md; GitHub Actions run 46059087967.
