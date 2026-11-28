# B2 Session 35 — structural validation receipt

- Date: 2026-11-28 (Asia/Kolkata)
- Branch checkpoint: `e74cf4fdc928d1c1f7f75da01e247d152c864c8b`
- Method: quote-aware CSV parse of the GitHub-fetched source registers and Session 31–35 evidence.
- Scope: row structure, unique keys, population membership, Kalyani key mapping, evidence presence and no-canonical-change boundary.

| Check | Result |
|---|---|
| 54-row reconciliation population | 54 rows; unique canonical slugs |
| Independent 54-row audit population | 54 rows; key set matches reconciliation |
| Sessions 31–34 | 14 + 6 + 6 + 6 = 32 rows; 32 unique raw keys |
| Kalyani alias | `kalyani-university` → `university-of-kalyani`; exact name/category plus first-party/WBSCHE evidence |
| Session 35 new rows | 6 unique rows; all keys belong to 54-row population |
| Cumulative canonical-key reviews | 38/54 |
| Remaining non-corpus rows | 16 |
| Session 35 canonical/assignment changes | 0; all six values `NONE` |
| Evidence and next-action fields | Present for all six new rows |

This validates CSV structure, source-population membership and the documented key mapping only. It does not establish legal identity for all 268 authorities, route completeness, pagination completeness, classifier accuracy or M5 acceptance. Original 13 family + 2 listing row-level historical disputes remain unrecovered. G-02/CF-M5-07 remains FAIL/OPEN; B2 remains IN_PROGRESS / NOT ACCEPTED.


## Extended GitHub Actions regression checkpoint

- Workflow: [B2 Session 31 checks — run 46066194768](https://github.com/eduapexia-hub/apexia/actions/runs/46066194768)
- Candidate SHA tested: `4f93275ff153d2c2b1e0565698f4d3b0ca7fccdf`
- Workflow result: **SUCCESS / overall PASS**; evidence commit `d80c2a2ea69dc285e04d31cb49f67c14f66be996`.
- CSV integrity: PASS — 20 files / 1,756 rows.
- Final integrity: PASS — 20 files / 1,756 rows.
- M5 offline unit tests: PASS — 215 tests.
- 28-row route capture integrity: PASS — 9 fetched HTTP 200; 19 robots-policy skips.
- Project-control integrity: PASS — 24 residual rows; B2 remains IN_PROGRESS.
- Four WordPress HTML profiles: PASS — 1, 8, 26 and 4 items; complete pagination; zero row errors.
- 15-row family/reader addendum: PASS — 4 HTML profiles; 11 P4-only; one route remains family-unresolved.
- Session 31–35 identity continuity: PASS — 54/54 crosswalk/audit keys; 32 prior unique canonical keys after Kalyani mapping; 6 new Session 35 rows; 38/54 reviewed; 16 remaining; zero canonical/assignment changes.

The PASS is bounded to reproducible structural checks and offline regression. It does not pass G-02/CF-M5-07 or M5 acceptance, does not recover the original 13+2 dispute records, and does not prove all 268 legal identities or all routes complete.
