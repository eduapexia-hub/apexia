# Session 36 — bounded structural validation receipt

- Date: 2026-11-28 (Asia/Kolkata)
- Branch: `senior/m5-b2-identity-reconciliation-2026-11-27`
- Session 36 evidence CSV commit: `763a334d42c57149c63590bb1173ece84b838350`
- Session 36 validator update commit: `06f6342b1f8f5caf40d8189e6951cfba5c8313db`
- Method: fetched current branch files from GitHub and parsed the CSV contents with a quote-aware structural parser in the orchestration session. This is a bounded structural check, not the repository's Python CI run.

## Checks

| Check | Result |
|---|---:|
| Non-corpus reconciliation population | 54 rows / 54 unique slugs |
| Independent 54-row audit | 54 rows / 54 unique slugs |
| Crosswalk and audit key sets | Exact equality |
| Sessions 31–34 source-review rows | 14 + 6 + 6 + 6 = 32 |
| Session 32 Kalyani key mapping | `kalyani-university` → `university-of-kalyani`; exact display-name/category match retained |
| Session 35 additions | 6 unique rows |
| Session 36 additions | 6 unique rows |
| Cumulative unique canonical identities reviewed | 44 / 54 |
| Remaining non-corpus identities | 10 |
| Session 36 CSV schema | 13 columns; all six rows have valid width |
| Session 36 source/action fields | Present on all six rows |
| Session 36 canonical/assignment changes | 0; all six `NONE` |
| Residual register | 24 rows / 24 unique IDs |
| Work register B2 status | `IN_PROGRESS` |

The cumulative 44 is computed after applying the single Kalyani session-key mapping; it does not count Kalyani twice. The six Session 36 slugs are in the 54-row population and do not overlap the 38 prior canonical-key reviews.

## Not run / not established

- The GitHub Actions workflow run for the modified Python validator was not visible through the available GitHub run lookup in this session; no new CI PASS is claimed.
- The 215-test M5 offline suite was not rerun in this session. Session 35's prior PASS remains historical evidence for its earlier SHA only.
- No application build, live pagination crawl, full notice-document audit, reader/runtime test, database/schema, security, deployment or production test was run.
- These structural checks do not establish legal identity for all 268 authorities, route completeness, or B2/M5 acceptance.

## Disposition

B2 remains `IN_PROGRESS / NOT ACCEPTED`. R-001/R-002 remain blocked; R-003 remains open/not adjudicated. G-02 and CF-M5-07 remain FAIL/OPEN. M5 is NOT ACCEPTED. B3 remains NOT READY / NOT STARTED; M6 remains CLOSED.
