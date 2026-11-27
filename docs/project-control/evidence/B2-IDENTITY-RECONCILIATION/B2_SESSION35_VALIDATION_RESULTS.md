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
