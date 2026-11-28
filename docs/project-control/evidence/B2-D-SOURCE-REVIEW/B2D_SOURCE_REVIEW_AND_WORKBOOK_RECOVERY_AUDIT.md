# B2-D — Source-review and historical evidence-integrity audit

Scope: read-only audit of 54 non-corpus source reviews, the recovered historical 214 parser register, and four preserved standalone B0 workbooks.
Execution time and exact candidate SHA are recorded by the linked GitHub Actions run and session report.

## 1. 54-row non-corpus source-review reconciliation

- Canonical non-corpus population: 54/54.
- Coverage register: 54/54 unique canonical slugs.
- B0 reconciliation crosswalk: 54/54 unique canonical slugs.
- Session row-level evidence: 54/54 unique source-review slugs.
- Key joins: 53 exact plus 1 explicit Kalyani mapping.
- Source-review session counts: {31: 14, 32: 6, 33: 6, 34: 6, 35: 6, 36: 6, 37: 10}.
- Source URL references: 183 across 72 distinct URL hosts.
- Rows with URL, explicit check date, primary evidence, next action and confidence: 54/54, 54/54, 54/54, 54/54, 54/54.
- Malformed evidence URLs: 0.
- Canonical/assignment changes recorded: 0.
- Missing evidence-source references: 0.
- Source-file pointer errors: 0.

### Explicit row-key/display qualifications

- chandannagore-municipal-corporation: canonical name/category Chandannagore Municipal Corporation / register member (WB-MUN); session evidence row uses Chandannagore Municipal Corporation / municipal corporation (source key chandannagore-municipal-corporation). Preserve as an explicit display/taxonomy variation; do not rewrite prior session evidence.
- university-of-burdwan: canonical name/category University of Burdwan / state university; session evidence row uses The University of Burdwan / state university (source key university-of-burdwan). Preserve as an explicit display/taxonomy variation; do not rewrite prior session evidence.

The 54/54 result establishes source-review record coverage and provenance linkage only. It does not establish 54 standalone hosts, 54 complete recruitment feeds, 268 legal-identity adjudications, or route/pagination acceptance. The 183 URLs are references recorded by Sessions 31–37, not 183 new live checks in this B2-D run.

## 2. Historical 214-authority parser register — recovered, but distinct

- Preserved historical JSON: 214 rows; SHA-256 14cafd6566535cfb0bb5aa563c4328b8c502407d9f79ed65ec4a0c7ac8ff3c27.
- Derived review CSV: 214 rows; 214 unique slugs; 214 unique hosts.
- Historical JSON/CSV key-field agreement (slug, host, name, parser): 214/214.
- Current origin=corpus cohort: 214 rows; exact slug match 214/214; exact host match 214/214.
- B2-B historical comparison: host/name/source-URL matches 214/214, 214/214, 214/214.
- B2-B current legal-identity evidence statuses: {'UNVERIFIED': 214}.
- Historical coarse parser distribution: {'custom': 101, 'nic': 91, 's3waas': 22}.

This is a recovered historical 214-authority register with coarse parser labels. It supersedes the older statement that no historical 214 register was available. It does not establish current legal identity, a detailed P4/M5 family crosswalk, a runnable reader, or a source universe. The current 268 authority corpus still has 214 origin=corpus plus 54 non-corpus records; the 145-host P4 readiness snapshot and 62-row M5 assignment reconstruction remain separate populations. No parser/family assignment or canonical data is changed by this audit.

### Chronology and supersession of earlier recovery notes

- The older Prior_Apexia B0 Recovery Bible (Recovery Ledger rows 2–3 and START HERE rows 3–4) and Prior_FullWebsiteJobEngine workbook (Read me row 3 and Reconciliation summary row 19) state that the historical 214 parser register was not recovered. Those statements predate the targeted B0_214_Parser_Recovery_Evidence workbook and are superseded only for the existence/provenance of the coarse 214 parser register.
- The later B0_214 workbook's Read me rows 2–10 and Recovery disposition rows 2, 4–6, and 10 record the recovered 214 JSON, its reproduction hash, the 20-file source-corpus provenance and the exact current 214-host cohort. This B2-D run independently checked the JSON hash, 214 JSON/CSV key fields, exact current slug/host sets and B2-B continuity matches.
- The older recovery ledger's row 4 remains current for the separate family_reconciliation.json, adjudication_register.json, db_watch_config.json and host_profiles.json artifacts: these remain absent. The 214 parser register is not those dispute/adjudication artifacts.
- Senior disposition: the historical 214 parser-register recovery is accepted as a source-recovery fact with qualifications; the detailed P4/M5 family mapping and original 13+2 dispute adjudications remain open. The immutable audit dossier and historical records are not edited.

### Original 13+2 dispute artifacts

- family_reconciliation.json: NOT FOUND in the preserved B0 recovery package
- adjudication_register.json: NOT FOUND in the preserved B0 recovery package
- db_watch_config.json: NOT FOUND in the preserved B0 recovery package
- host_profiles.json: NOT FOUND in the preserved B0 recovery package

The B0 workbook recovery ledger identifies the four artifacts above as not found. The 443,860,271-byte original workspace archive was not copied into the evidence package because it also contained unrelated/private files; only selected hash-manifested files were extracted. The original 13 family and 2 listing dispute IDs, definitions, compared values and row-level decisions therefore remain unrecovered. The recovered 214 JSON/CSV and the 54 source reviews are not substitutes.

## 3. Standalone B0 workbook scan

All four separately preserved XLSX files were opened and worksheet XML/cell values scanned read-only. The Session40 recursive ZIP scan is a separate prior result; these standalone workbook scans are not represented as new ZIP scans.

- docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/B0_214_Parser_Recovery_Evidence.xlsx: 139421 bytes; SHA-256 5aca4b75d0851f0841367fdbbc9ed9b352802e5cf2c7a48c34137d0852b93aa1; 10 worksheets; candidate rows: 32.
  - Read me: 11 rows
  - Historical 214: 215 rows
  - 214 exact-host join: 215 rows
  - P4 145 snapshot: 146 rows
  - M5 62 later reconstructed: 63 rows
  - Counts and distributions: 43 rows
  - Historical vs M5 parser: 9 rows
  - Original corpus 20: 22 rows
  - Evidence file hashes: 90 rows
  - Recovery disposition: 10 rows
- docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/B0_54_NonCorpus_Senior_Review.xlsx: 16042 bytes; SHA-256 bd8ed59d3af486838214d300104d182b5692f661c463de55d526476c1cac56c9; 3 worksheets; candidate rows: 4.
  - Row-by-row audit: 55 rows
  - Summary: 13 rows
  - Source register: 14 rows
- docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/reference/Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx: 256821 bytes; SHA-256 ac6d6c9524495c465dcabf1fc8a8c000f652262b0ca9f7a79fe0141e3428b045; 16 worksheets; candidate rows: 52.
  - START HERE: 18 rows
  - Repo Authorities 268: 269 rows
  - P4 Hosts 145: 146 rows
  - Reconstructed Assignments 62: 63 rows
  - BB0 Source Leads 179: 180 rows
  - AB0 Source Leads 157: 158 rows
  - AB0 Exams 38: 39 rows
  - BB0 Exam Families 12: 13 rows
  - Reviewed Discoveries 92: 93 rows
  - University Discovery 37: 38 rows
  - BB0 Conflicts 10: 11 rows
  - BB0 Fetch Log: 25 rows
  - Recovery Ledger: 12 rows
  - Repo Evidence Inventory: 243 rows
  - Recovered Bundle Contents: 24 rows
  - Population Comparison: 11 rows
- docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/reference/Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx: 124247 bytes; SHA-256 5cbaa0a9fcd12595552eba7fea71c5a360e0cf748e13adb0b2f6233bd0f395dc; 9 worksheets; candidate rows: 22.
  - Read me: 13 rows
  - Source inventory: 22 rows
  - Domain rollup: 213 rows
  - Domain mentions: 752 rows
  - Official sources 223: 224 rows
  - Seed jobs 63: 64 rows
  - Extracted project files: 130 rows
  - Static scan 129: 130 rows
  - Reconciliation summary: 19 rows

### Recovery-ledger/disposition candidate rows

- B0_214_Parser_Recovery_Evidence.xlsx / Counts and distributions row 4: parser | s3waas | 22
- B0_214_Parser_Recovery_Evidence.xlsx / Counts and distributions row 7: category | districts | 29
- B0_214_Parser_Recovery_Evidence.xlsx / Counts and distributions row 8: category | education | 27
- B0_214_Parser_Recovery_Evidence.xlsx / Counts and distributions row 17: category | psu | 20
- B0_214_Parser_Recovery_Evidence.xlsx / Counts and distributions row 19: confidence | A | 62
- B0_214_Parser_Recovery_Evidence.xlsx / Counts and distributions row 30: cadence | HOT | 12
- B0_214_Parser_Recovery_Evidence.xlsx / Counts and distributions row 38: watch URL coverage | rows with empty watch[] | 134
- B0_214_Parser_Recovery_Evidence.xlsx / Counts and distributions row 39: Current host comparison | historical hosts matched to current origin=corpus | 214
- B0_214_Parser_Recovery_Evidence.xlsx / Counts and distributions row 42: M5 overlap | historical hosts with M5 reconstruction row | 62
- B0_214_Parser_Recovery_Evidence.xlsx / Counts and distributions row 43: M5 overlap | historical hosts absent from M5 reconstruction | 152
- B0_214_Parser_Recovery_Evidence.xlsx / Historical vs M5 parser row 1: Historical parser label | Later M5 family label | Exact-host joined rows
- B0_214_Parser_Recovery_Evidence.xlsx / Historical vs M5 parser row 2: custom | custom | 27
- B0_214_Parser_Recovery_Evidence.xlsx / Historical vs M5 parser row 3: custom | nic | 2
- B0_214_Parser_Recovery_Evidence.xlsx / Historical vs M5 parser row 4: custom | s3waas | 2
- B0_214_Parser_Recovery_Evidence.xlsx / Read me row 2: Recovery result | A historical 214-row authorities register with a parser field has been recovered from a preserved workspace archive. It is the same exact 214-host set as current origin=corpus rows.
- B0_214_Parser_Recovery_Evidence.xlsx / Read me row 3: Strength of provenance | The archive contains the exact 20-file corpus raw inputs, their manifest/Drive IDs/hashes, the generator plus seed files, and the generated authorities JSON. An isolated copy of the generator reproduced the JSON byte-for-byte (SHA-256 14cafd6566535cfb0bb5aa563c4328b8c502407d9f79ed65ec4a0c7ac8ff3c27).
- B0_214_Parser_Recovery_Evidence.xlsx / Read me row 4: Important qualification | This is strong recovery of the historical register and its coarse parser assignments. Whether it satisfies the senior’s precise “B0 parser/family crosswalk” acceptance criterion still needs senior confirmation: historical parser labels are only custom/nic/s3waas, while later P4/M5 family labels are more detailed and not identical.
- B0_214_Parser_Recovery_Evidence.xlsx / Read me row 5: Never merge these layers | Historical 214 authority/parser register; later P4 145-host page-readiness/family snapshot; later M5 62-row family-assignment reconstruction. They are aligned by exact host where possible but are different artifacts with different semantics/date/provenance.
- B0_214_Parser_Recovery_Evidence.xlsx / Read me row 6: Current code comparison | Current canonical JSON has 268 authority rows, of which 214 origin=corpus rows have exactly the same host set; all current corpus rows lack the historical parser field. This cohort equality supports lineage but does not prove every current row’s other fields are identical to the historical snapshot.
- B0_214_Parser_Recovery_Evidence.xlsx / Read me row 7: Source snapshot note | Historical corpus manifest has 20 source files. The later public Drive folder has 21 visible files; all 20 historical Drive IDs are still present. 15 raw files match byte-for-byte; five Google Doc exports differ in bytes but their normalized extracted text is ≥0.9999 similar. One later official-websites DOCX was not in the old 20-file manifest.
- B0_214_Parser_Recovery_Evidence.xlsx / Read me row 8: Recovery source | The full 443,860,271-byte workspace archive is not copied into this evidence package (it also contains unrelated/private files). Only relevant, hash-manifested files were selectively extracted. No credential PDFs or secrets were extracted.
- B0_214_Parser_Recovery_Evidence.xlsx / Read me row 9: No project changes | This recovery package is evidence-only. No Apexia project code, database, branch, deployment, or source-of-truth files were modified. The generator reproduction was performed on a redirected isolated copy in /tmp.
- B0_214_Parser_Recovery_Evidence.xlsx / Read me row 10: Exact JSON | 'recovered_snapshot/apexia_synthesis/data/authorities.json' is the preserved historical JSON. 'historical_214_parser_register.csv' is a derived review view; use the JSON as the exact recovered source.
- B0_214_Parser_Recovery_Evidence.xlsx / Read me row 11: Current M5 file | The separately labelled 'comparison/current_M5_reconstruction/M5_FAMILY_ASSIGNMENTS.csv' is a later P4-derived reconstruction, not part of the original 214 artifact.
- B0_214_Parser_Recovery_Evidence.xlsx / Recovery disposition row 2: Historical authority register | FOUND | 214 records; unique hosts and slugs; parser field values custom/nic/s3waas. Exact JSON SHA and generation code in evidence sheet. | Does this satisfy B0 gate wording for parser/family mapping? Senior decision.
- B0_214_Parser_Recovery_Evidence.xlsx / Recovery disposition row 4: Original source corpus | 20/20 SOURCE FILES VERIFIED | All exact historical raw files match their own archived manifest hashes; all 20 Drive IDs match the later public folder. | Five Google Doc exports are byte-different; old bytes preserved; extracted text similarity ≥0.9999.
- B0_214_Parser_Recovery_Evidence.xlsx / Recovery disposition row 5: Same 214 host cohort | EXACT SET MATCH | Historical 214 host set equals current origin=corpus 214 host set; current parser field is absent for all 214. | Set identity is strong lineage evidence; does not prove other row fields/semantics are unchanged.
- B0_214_Parser_Recovery_Evidence.xlsx / Recovery disposition row 6: Historical parser semantics | COARSE ASSIGNMENTS | custom 101; nic 91; s3waas 22. 80 records have watch URLs; 134 do not. | Do not treat these as equivalent to P4/M5 detailed families or runnable reader profiles.
- B0_214_Parser_Recovery_Evidence.xlsx / Recovery disposition row 7: P4 page-readiness snapshot | 145 / 214 HOSTS | 62 LIST-PARSEABLE; 46 NO-ANSWER-HERE; 21 LIST-NOT-FOUND; 16 NEEDS-BROWSER. The 62 detailed family counts are 25/14/14/7/2. | Historical snapshot (Nov 19, 2026); not current reachability.
- B0_214_Parser_Recovery_Evidence.xlsx / Recovery disposition row 8: M5 family assignments | 62 ROWS, LATER RECONSTRUCTION | Exact host subset of the 214; 25 s3waas, 7 wordpress-rest, 28 custom, 2 nic. 58 recon profiles open; four profile verified but assignment reconciliation still open. | Not the original crosswalk; no canonical copy or deployment.
- B0_214_Parser_Recovery_Evidence.xlsx / Recovery disposition row 9: Additional Drive website document | ONE FILE OUTSIDE HISTORICAL CORPUS | Later Drive folder contains a 21st “Official West Bengal Government job-recruitment-related websites” document absent from old 20-file corpus manifest. | Do not silently add it to original 214 cohort.
- B0_214_Parser_Recovery_Evidence.xlsx / Recovery disposition row 10: B0 acceptance | SENIOR REVIEW REQUIRED | This evidence materially changes “not recovered”: the 214-row historical JSON with parser assignments is now present and reproducible. | Do not change M5/B0 acceptance status until the senior confirms that the recovered coarse parser field satisfies the required gate and decides how to treat detailed P4/M5 mapping.
- B0_54_NonCorpus_Senior_Review.xlsx / Summary row 2: Current overall authority rows | 268
- B0_54_NonCorpus_Senior_Review.xlsx / Summary row 3: Corpus rows | 214
- B0_54_NonCorpus_Senior_Review.xlsx / Summary row 9: Historical WB-REC entries | 2
- B0_54_NonCorpus_Senior_Review.xlsx / Summary row 13: Legal / project boundary | Public lawful sources only. No changes to Apexia; dossier stays in recovery folder.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Population Comparison row 2: Apexia canonical authority JSON | 268 | 218 | 226 | Authority identity rows in canonical snapshot. Not 268 proven sites.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Population Comparison row 3: Apexia origin=corpus subset | 214 |  |  | 214 current rows labelled corpus; not the missing original 214 parser mapping.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Population Comparison row 5: Apexia M5 assignment reconstruction | 62 | 62 | 54 | 62 P4-derived reconstructed assignments; not original crosswalk.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Population Comparison row 7: BB0 source register | 179 | 124 | 125 | Mixed lanes/exclusions/vendors/hazards; only some are official sources.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Population Comparison row 9: Exact normalized host overlap: repo ∩ AB0 | 62 | 62 |  | String-normalized host overlap only; not legal-identity adjudication.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 2: Commit | 9909f8ec55fe9febf44c6d9124bc6760d9760caf | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 Pass A+B1: baseline evidence and assignment register batch 1 of 3 (25 rows, RECONSTRUCTED_FROM_P4) |  | Part of recovered local five-commit M5 delta bundle; not original 214 crosswalk.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 3: Commit | 0d1edb64a2d4229b77a3d1e08b14ab1d923ea4f6 | 9909f8ec55fe9febf44c6d9124bc6760d9760caf | M5 Pass B2: assignment register batch 2 of 3 (rows 26-50) |  | Part of recovered local five-commit M5 delta bundle; not original 214 crosswalk.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 4: Commit | 2885814dcfdb0ae6d24b5e2e1cc19ac2f00d1b58 | 0d1edb64a2d4229b77a3d1e08b14ab1d923ea4f6 | M5 Pass B3: assignment register batch 3 of 3 (rows 51-62); family totals 25/7/28/2 |  | Part of recovered local five-commit M5 delta bundle; not original 214 crosswalk.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 5: Commit | 86d3436fd875cf44d55f16b7ca92f73857eb6fef | 2885814dcfdb0ae6d24b5e2e1cc19ac2f00d1b58 | M5 Pass C slice: shared contract (Stage1/Stage2, six kinds), all-attachment reader, tender guard, offline tests (63 pass), break-it proof |  | Part of recovered local five-commit M5 delta bundle; not original 214 crosswalk.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 6: Commit | 1c7276b78b12c27570519dab64507440c9820939 | 86d3436fd875cf44d55f16b7ca92f73857eb6fef | M5 docs: decisions AD-M5-01..11, M6 free-tier feasibility (report only, NOT ESTABLISHED), progress log |  | Part of recovered local five-commit M5 delta bundle; not original 214 crosswalk.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 7: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A app/jobs/_tests/m5/test_classification_cases.py | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 8: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A app/jobs/_tests/m5/test_contract.py | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 9: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A app/jobs/_tests/m5/test_register.py | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 10: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A app/jobs/_watch/contract.py | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 11: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | M app/jobs/_watch/reader_table.py | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 12: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A docs/m5/M5_DECISIONS.md | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 13: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A docs/m5/M5_FAMILY_ASSIGNMENTS.csv | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 14: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A docs/m5/M5_PROGRESS.md | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 15: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A docs/m5/M6_FREE_TIER_FEASIBILITY.md | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 16: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A docs/m5/evidence/breakit/breakit_results.txt | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 17: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A docs/m5/evidence/breakit/run_breakit.py | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 18: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A docs/m5/evidence/final_pass_c/compile_raw.txt | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 19: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A docs/m5/evidence/final_pass_c/unittest_exit.txt | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 20: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A docs/m5/evidence/final_pass_c/unittest_raw.txt | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 21: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A docs/m5/evidence/recovery_A/baseline_raw.txt | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 22: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A docs/m5/evidence/recovery_A/unittest_baseline_raw.txt | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 23: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A docs/m5/evidence/register_source/P4_PARSE_READINESS.md | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovered Bundle Contents row 24: Changed path | 1c7276b78b12c27570519dab64507440c9820939 (aggregate range) | 39f0929b5b389dfee6036e9c20e69b67d5449327 | M5 recovery bundle path inventory | A docs/m5/evidence/register_source/build_register.py | File is present in recovered branch/bundle range; not evidence of the missing original parser map unless explicitly stated, which none are.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovery Ledger row 2: Historical data/authorities.json — 214 rows with parser/family provenance | NOT RECOVERED | Current public/data/jobs/authorities.json has 268 rows; 214 carry origin=corpus, but the historical parser field and source provenance are absent. | Identity cohort cannot establish original parser/family mapping. | Senior B0 recovery audit; current branch tree; M5 carry-forward CF-M5-07.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovery Ledger row 3: crosswalk_v2 JSON/CSV | NOT FOUND | No copy in reachable repo refs or preserved local bundle. | No row-level provenance joins to reader families. | Senior recovery report says 19 GitHub refs recursively inspected; path history returned zero for target paths.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovery Ledger row 4: family_reconciliation.json; adjudication_register.json; db_watch_config.json; host_profiles.json | NOT FOUND | Only current P4/readiness report, 62-row P4 assignment reconstruction and later evidence captures. | Not original artifacts; family disputes remain. | B0 Recovery Audit artifact search list.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovery Ledger row 5: Original '.git' directory / Git object archive / local branch jobs/m5-readers | NOT RECOVERED; PARTIAL RELATED BUNDLE AVAILABLE | 37 KB M5 delta bundle 1c7276b...; 5 commits, reader contract and 62-row reconstruction. | Bundle contents do not include 214-row source/crosswalk and do not include old local branch checkpoint 54ea50b. | Bundle verify and commit/path inspection; reconciliation README.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovery Ledger row 6: Three older full bundles (2680db5, 614a32e, 04341c24) | HASH SIDECARS ONLY IN SAVED WORKSPACE | Three SHA-256 text files; README records bundles about 159MB did not survive snapshot cap. | Cryptographic hashes verify bytes if found; cannot restore bytes or source content. | /home/user/m5_exports/README.txt; no corresponding bundle files in /home/user/m5_exports/evidence.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovery Ledger row 8: M5_FAMILY_ASSIGNMENTS.csv (62 rows) | RECOVERED AS A RECONSTRUCTION | 62 slugs/hosts and P4 family/readiness info; 62 rows match current 268 by slug. | Explicitly reconstructed from P4; no original IDs; not substitute for 214 crosswalk. | jobs/m5-readers delta bundle / current development branch.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovery Ledger row 9: P4_PARSE_READINESS.md (145 hosts) | RECOVERED HISTORICAL SNAPSHOT | 145 status rows, 62 parseable, 83 other dispositions; routes/sample counts for parseable rows. | Undated historical snapshot; not source universe, current health, or original family map. | docs/m5/evidence/register_source/P4_PARSE_READINESS.md.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / Recovery Ledger row 11: BB0 archive | AVAILABLE; LABELLED NEW DISCOVERY SET | 179 source records, 12 exam families, 10 conflicts, fetch observations and static views. | No original crosswalk; only 8 populated recruitment URLs; many low/secondary evidence dispositions; no owner-approved replacement. | BB0.zip and prior review.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / START HERE row 2: Purpose | Standalone evidence ledger compiled from the supplied Apexia repository snapshot, recovered local M5 bundle, AB0.zip and BB0.zip. It is not installed in Apexia, not a canonical dataset, and not a recovered copy of the historical 214-row crosswalk.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / START HERE row 3: Plain conclusion | The original 214-row parser/family provenance map remains missing in the inspected materials. The available repository contains a different 268-row authority directory, a 145-host historical P4 readiness snapshot and a 62-row P4-derived assignment reconstruction. Their counts and meanings are not interchangeable.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / START HERE row 4: What the 214 means | In the current 268-row catalogue, exactly 214 rows carry origin=corpus (per the senior recovery audit). This is a useful surviving identity cohort, but it does NOT restore the lost historical data/authorities.json parser field or its crosswalk.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / START HERE row 5: Current repo basis | origin/jobs/m5-primary-recovery at ebd789039da8d156bdf23fa5004d9aef6dc35b05; tree in the provided read-only checkout. Working checkout is work/junior-m5-J-SOURCE-003 at ce08d9326e0c5654d41ce9b4e6109ac0bec96e70; its tree matches the development remote-tracking ref in that checkout. This is not a live GitHub refresh.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / START HERE row 6: Date warning | The governing review date is 2026-11-24 (Asia/Kolkata). Several repository documents and AB0 claims are dated 2026-11-26 / 2026-12, later than the governing date. They are preserved as claims from the supplied snapshot, not validated as events that had occurred by review date. Refresh current GitHub refs and dates before operational use.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / START HERE row 7: Current catalogue counts | 268 authority records; 214 origin=corpus; 40 named-no-URL; 14 research-added; 218 distinct non-null hosts; 50 null hosts; 42 null source_url values. These counts describe the canonical JSON snapshot, not 268 verified websites.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / START HERE row 8: P4 counts | 145 host rows in the historical P4 report: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER. P4 family labels are historical/reconstructed and not a current health check.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / START HERE row 9: M5 family assignment | 62 rows in M5_FAMILY_ASSIGNMENTS.csv are explicitly P4-derived reconstruction. They have no authority_id/corpus_id/source_authority_id columns; slug matches alone do not restore original provenance. Keep all 62 marked reconstructed/open.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / START HERE row 10: AB0 / BB0 additions | AB0 supplies 157 typed source records and 38 exam records. BB0 supplies 179 mixed-lane source records, 12 exam-family rows, 10 conflicts and fetch observations. These are separate package data, with overlap and contradictions. They are not added into canonical totals.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / START HERE row 11: BB0 reliability note | The six JSON data checksums in BB0 placement manifest match the included payload; duplicated preview JSON copies match. BB0 reports 125 homepage URLs and 8 recruitment URLs across 179 mixed records. The HTML/page files are not all covered by checksums; the package data is not fully independently sourced.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / START HERE row 12: AB0 reliability note | AB0 source registry and exam entries were extracted statically from code without executing it. The package claims a 2026-11-26 baseline probe for 157 records; timestamp is future-dated vs review date, and raw response captures/test logs were not included. Treat probes and “official” claims as package assertions only.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / START HERE row 13: Recovered bundle | /home/user/m5_exports/apexia-m5-recovery-1c7276b78b12.bundle; SHA-256 132e29afb83f2397f861c847249b477bc4f89186af8a3e4f8635b7038ecd6fdf; verified as a delta bundle with 5 commits on top of main M4 commit 39f0929b5b389dfee6036e9c20e69b67d5449327. It contains M5 reader/contract/P4 reconstruction work, not the original 214 crosswalk.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / START HERE row 14: Unreachable local Git object check | A read-only 'git fsck --full --no-reflogs --unreachable' found several unreachable trees and one blob but no unreachable commits. The largest tree was the intact pre-truncation project snapshot; its paths contain the 268 catalogue, 62-row assignments and P4/evidence captures, but no historical 'data/authorities.json', crosswalk_v2, family_reconciliation, adjudication register, db_watch_config or host_profiles. This recovered no original parser map.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / START HERE row 16: Do not infer | Do not merge by similar names/slugs; do not fill a missing family from host suffix or current website technology; do not count exact host matches as legal identity; do not call a fetch failure a dead site; do not claim original 214 crosswalk recovered; do not overwrite authorities.json.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / START HERE row 17: Review status | This workbook is a research index and recovery audit only. It does not authorize replacing B0 source of truth, changing reader assignments, canonical data, site UI, database or deployment. B0 remains recorded BLOCKED in supplied project-control records.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx / START HERE row 18: Sheet guide | Repo Authorities: 268 canonical rows. P4 Hosts: 145 historical host statuses. Reconstructed Assignments: 62 P4-derived rows. AB0 Source Leads / BB0 Source Leads: all package records. AB0 Exams / BB0 Exams: pattern/exam claims. Reviewed Discoveries: J-SOURCE-001/002/003 CSVs. University Discovery: B1 evidence records. BB0 Conflicts / BB0 Fetch Log: package evidence. Recovery Ledger: missing/recovered items and boundaries. Package Comparison: safe, non-additive counts.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Read me row 2: Purpose | Evidence-led reconciliation of the public Drive folder “FullWebsite&job Engine” and its five nested source folders against the four downloaded project snapshots and prior B0 recovery records.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Read me row 3: Important boundary | This is a research artifact only. It does not modify Apexia, assert live system state, or recover the missing 214-row B0 parser/family crosswalk.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Read me row 4: Primary source folder | https://drive.google.com/drive/folders/1puLKe7Dy3rJMVS5X6kknq4UxqVkxagsm (public listing/direct exports; not authenticated Drive API).
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Read me row 5: Nested research subfolders | 1stSearch; 2search; Ecosystem; Test+recruitment; WebsitesTotalJobs. 21 visible child files downloaded, SHA-256 recorded.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Read me row 10: Official sources dataset | 223 records, unique slugs/URLs/normalized domains; this is a code-embedded prototype dataset, not B0 parser/family mapping.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Read me row 11: Seed jobs | 63 code-embedded jobs, all stamped verifiedOn=2026-11-18 in their source. 60 originate from official-health-feed; 3 curated official notices. As-of claim is source text, not independent validation.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Read me row 12: Prior B0 comparison | Workbook: /home/user/Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx. Its original 214-row parser/family crosswalk remains unrecovered.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Read me row 13: Reproduction / sources | Build script: /home/user/Drive_B0_materials/build_reconciliation.py. Original downloads + SHA-256: raw_sources/source_manifest.json. Project archive downloads + SHA-256: download_manifest.json.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Reconciliation summary row 2: Drive root dataset: official-sources.ts | 223 records / 223 unique slug, URL, and normalized domain values | Direct JSON-like extraction from TS array; do not conflate with B0 parser map.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Reconciliation summary row 3: Official sources trust buckets | official 120; official-reference 58; cross-check 17; legacy 16; application 12 | Counts from 223-entry array.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Reconciliation summary row 4: Official sources categories | Department 62; PSU & corporation 34; District portal 28; Supplementary 17; Municipal & urban 15; Application portal 13; Education board 13; Exam authority 13; State portal 11; Health & ICDS 11; Judiciary 6 | Counts from 223-entry array.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Reconciliation summary row 5: Official sources exam conductors | 13 records marked as conducting exams | A prototype flag, not a taxonomy parity test.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Reconciliation summary row 7: Architect_1 snapshot DIRECTORY | 164 tuple rows + 23 generated districts = 187 entries / 182 unique primary domains | Generated district rows make row counts exceed source tuples.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Reconciliation summary row 8: Lead_1 snapshot DIRECTORY_SEED | 117 records / 113 unique primary domains | Role categories and alternate URLs differ from the other lists.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Reconciliation summary row 9: Lead snapshot seedJobs | 63 records / 63 unique slugs; 55 open, 6 upcoming, 2 notice | All records state verifiedOn 2026-11-18; 60 health-feed + 3 curated notices.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Reconciliation summary row 10: Architect_1 exam guide | 24 exam-family entries | Guide content, not parser/family website assignment map.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Reconciliation summary row 11: Architect_1 live notice collector | 15 hard-coded source IDs; modes generic (13), mscwb (1), wbssc (1) | Fetches public HTML, extracts anchors, keyword filters, title dedupe, max 60 notices/source; date/classification heuristics; DB upsert. No generalized per-host parser/family registry observed in reviewed source.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Reconciliation summary row 14: Lead official-sources ↔ M5 current corpus | 213 of 223 normalized source domains matched corpus host set; ten not matched; corpus-only westbengalssc.org | Overlap only; input fields differ and domain absence is not omission proof. Ten listed in report.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Reconciliation summary row 15: Lead official-sources ↔ AB0 | 62 shared primary domains; AB0 registry parsed 157 records / 157 domains | Approximate normalized-domain match only.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Reconciliation summary row 16: Lead official-sources ↔ BB0 | 71 shared primary domains; BB0 source register 179 URL rows / 125 distinct normalized domains | Approximate comparison of different URL/domain fields.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Reconciliation summary row 18: Search corpus text extraction | 21 source files downloaded, 2,336,094 bytes; 751 URL/domain mentions across 212 normalized hosts after conservative filtering | Detected mention count reflects extraction quality; PDF line wrapping can yield false fragments.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx / Reconciliation summary row 19: Missing B0 relation | No recovered original 214-row parser/family crosswalk and no source file/code relation explicitly mapping the Drive lists into that table was found. | Absence statement bounded to inspected workspace/Drive materials, not proof no other copy exists.

### Other historical-dispute keyword candidates


Candidate keyword hits are discovery leads, not recovered original disputes. A recovered original row must preserve its original stable ID, dispute definition, both compared values, exact source pointer and recorded decision. Aggregate counts, current B2 reconstructions and later discrepancy registers are not substitutes.

## 4. Separate unresolved populations

| Population | Denominator | Current disposition |
|---|---:|---|
| Historical authority/parser register | 214 | Recovered and key-field/hash checked; coarse historical parser labels only; current legal identity remains UNVERIFIED |
| Non-corpus source reviews | 54 | 54/54 source-review coverage with qualifications; not legal-identity closure |
| Original historical family disputes | 13 | BLOCKED; original row-level IDs/definitions/values/source pointers not recovered |
| Original historical listing disputes | 2 | BLOCKED; original rows/URLs/values/source pointers not recovered |
| Later parser/M5 family differences | 19 | Separate population; not a replacement for the original 13 |
| Later route-literal differences | 44 | Separate population; not a replacement for the original 2 |
| Canonical identity universe | 268 | R-003 NOT_ADJUDICATED; 54 source reviews and historical 214 register do not close the 268-wide gate |

## 5. Current control boundaries

- R-001 and R-002 remain BLOCKED; R-003 remains NOT_ADJUDICATED; R-005 remains SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS.
- No canonical identity, host, source URL, alias, assignment, family, reader, route, database, security, deployment or production changes are made by this audit.
- No exception, replacement methodology, B2 acceptance, G-02 pass, CF-M5-07 closure, B2-G audit, B2-H seal or M5 acceptance is implied.
- Any replacement-scope methodology for the missing 13+2 source artifacts remains an explicit owner decision.

## 6. Reproduction

    python docs/project-control/evidence/B2-D-SOURCE-REVIEW/b2d_source_review_integrity.py
    python docs/project-control/evidence/B2-D-SOURCE-REVIEW/test_b2d_source_review_integrity.py

The workflow runs on the exact PR #10 head after synchronization. Its run URL and resulting commit SHA are recorded in the session report and validation receipt.
