# Senior Session 35 — B2 identity-key reconciliation and six university adjudications

- Date: 2026-11-28 (Asia/Kolkata)
- Branch: `senior/m5-b2-identity-reconciliation-2026-11-27`; existing PR #10 remains open, draft and unmerged.
- Starting SHA: `e74cf4fdc928d1c1f7f75da01e247d152c864c8b`; repair commit: `e74cf4fdc928d1c1f7f75da01e247d152c864c8b`.
- Scope: B2 only; senior-owned execution; no junior agents; B3 not started; M6 closed.

## 1. Historical archive scan repair

Repaired the malformed contextual-excerpt join in `scripts/b2_historical_deep_scan.py`. GitHub Actions run [46065625731](https://github.com/eduapexia-hub/apexia/actions/runs/46065625731) completed SUCCESS on the exact repair SHA using Python 3.13: 3 preserved archive layers, 33 candidate paths, 403 matching lines, 5 contextual excerpts and 0 scan errors. Generated report SHA-256: `81dec11ccee08cfa2f68eb086f3af8476b4664b3fc8ac780941463d886443b35`.

The original `family_reconciliation.json`, `adjudication_register.json`, `db_watch_config.json` and `host_profiles.json` remain absent. Original 13 family + 2 listing dispute IDs, compared values and source pointers remain unrecovered. R-001/R-002 remain BLOCKED; no substitute IDs or decisions were invented.

## 2. Kalyani key reconciliation

A quote-aware comparison of the 54-row crosswalk and Sessions 31–34 found 14 + 6 + 6 + 6 = 32 source-review rows and 32 unique raw keys. One Session 32 row uses `kalyani-university`; the canonical crosswalk uses `university-of-kalyani`. Display name and category match exactly. The prior row cites the first-party Kalyani recruitment page and WBSCHE directory. This is a historical session-key alias, not a second institution.

Added `B2_SESSION35_NONCORPUS_IDENTITY_KEY_RECONCILIATION.csv`; the Session 32 evidence and canonical slug are unchanged. Corrected interpretation: 32/54 identities were reviewed and 22 were genuinely open; exact-string matching had overstated open work by one.

## 3. Six source-first identity/route reviews

Added `B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION35.csv` for University of Gour Banga, Vidyasagar University, Raiganj University, West Bengal State University, Rani Rashmoni Green University and Sidho-Kanho-Birsha University.

- **University of Gour Banga:** WBSCHE and WBHED support identity and ugb.ac.in website lead; direct fetch returned HTTP 403. Recruitment content remains unverified.
- **Vidyasagar University:** first-party Career/Job Openings category confirmed. The university employment notice dated 01-Oct-2026 expired 27-Oct-2026. An IIIDEM deputation notice is for an external employer, not a university vacancy.
- **Raiganj University:** first-party raiganjuniversity.ac.in identity and Recruitment filter confirmed. WBHED still lists raiganjcollege.ac.in; no alias/redirect proven. Project Assistant and 2026 roster are listed, but notice bodies and pagination remain open.
- **West Bengal State University:** first-party wbsu.ac.in identity and All Notices route confirmed, including Guest Teacher walk-in notices dated 17/18-Nov-2026 and a 23-Nov result. WBHED still lists wbsubregistration.org; no alias proven. The mixed archive exposes 86 pages; full pagination was not audited.
- **Rani Rashmoni Green University:** rrgu.in notice page identifies the university and lists contractual-post and 2026 re-employment notices; registrar email uses the .ac.in domain; WBSCHE points to rrgu.org, whose direct fetch returned 403. Domain relationships remain unresolved.
- **Sidho-Kanho-Birsha University:** first-party skbu.ac.in, WBSCHE and Purulia District Government establish identity/host; Act XII of 2010 is available from the state government. The inspected notice board did not establish a recruitment-specific route; placement services and third-party vacancy pages were not accepted as staff recruitment evidence.

All six rows include source URLs, confidence qualifications and next actions. Each records `canonical_or_assignment_change=NONE`.

## 4. Cumulative non-corpus review status

Prior unique canonical-key reviews: 32/54. Session 35 additions: 6. Cumulative: 38/54. Remaining: 16/54. This is an evidence-review count, not proof that every reviewed identity, host or route is fully adjudicated. All 268 canonical identities remain under R-003.

## 5. Validation and disposition

A separate quote-aware structural receipt is recorded in `B2_SESSION35_VALIDATION_RESULTS.md`. It checks the 54-row populations, historical batch counts, Kalyani key mapping, six new unique keys, evidence fields and the no-canonical-change boundary. It is not a global milestone acceptance test.

- B2: IN_PROGRESS / NOT ACCEPTED.
- R-001/R-002: BLOCKED; original 13+2 historical rows unrecovered.
- R-003: OPEN / NOT ADJUDICATED; 38/54 reviewed, 16 open; 268 legal identities not all adjudicated.
- R-010/R-011: OPEN; family and route evidence remains qualified.
- G-02 / CF-M5-07: FAIL / OPEN.
- M5: NOT ACCEPTED.
- B3: NOT READY / NOT STARTED.
- M6: CLOSED.

Next senior work: continue the remaining 16 identities; continue 19 family and 44 route adjudications; recover the original 13+2 evidence or request an explicit owner decision on replacement scope. No canonical corrections or acceptance exceptions are made.


## 6. Full B2 integrity and offline regression checkpoint

The existing GitHub Actions workflow was extended to validate Sessions 31–35, including the Kalyani key alias and six new Session 35 rows. Run [46066194768](https://github.com/eduapexia-hub/apexia/actions/runs/46066194768) completed SUCCESS on candidate SHA `4f93275ff153d2c2b1e0565698f4d3b0ca7fccdf`. The workflow's evidence commit is `d80c2a2ea69dc285e04d31cb49f67c14f66be996`.

Results:
- B2 CSV integrity validator: PASS (20 CSV files, 1,756 data rows, no failures).
- B2 final integrity validator: PASS (20 CSV files, 1,756 data rows, no failures).
- M5 offline unit suite: PASS (215 tests).
- 28-row route-capture integrity: PASS (9 fetched HTTP 200; 19 robots-policy skips; no boundary violations).
- Project-control register integrity: PASS (24 residual rows; 17 work-register rows; B2 IN_PROGRESS).
- Four WordPress HTML reader profiles: PASS; 1, 8, 26 and 4 parsed items respectively, complete pagination, zero row errors.
- 15-row family/reader addendum: PASS (4 verified HTML profiles, 11 P4-only rows; one captured P4 route remains family-unresolved).
- Session 31–35 non-corpus identity continuity: PASS (54/54 reconciliation/audit keys; 32 prior unique canonical keys after Kalyani mapping; six new unique Session 35 rows; 38 reviewed, 16 remaining; zero canonical/assignment changes).

The run's overall result is PASS. This is structural, route-capture and offline regression evidence only; it does not resolve the original 13+2 historical disputes, adjudicate all 268 legal identities, prove complete route pagination/classifier accuracy or satisfy M5 acceptance. End-of-session control/evidence checkpoint before this final report refresh: `d80c2a2ea69dc285e04d31cb49f67c14f66be996`.
