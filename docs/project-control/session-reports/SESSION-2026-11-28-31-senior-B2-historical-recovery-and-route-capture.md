# Senior Session 31 — B2 historical recovery, route capture and validation

- Date/timezone: 28 November 2026, Asia/Kolkata
- Role: Senior lead developer / project controller / evidence reviewer
- Owner authorization: Continue B2 only; no junior execution; no B3 or M6.
- Repository: eduapexia-hub/apexia
- Branch: senior/m5-b2-identity-reconciliation-2026-11-27
- Starting SHA: c1a346f182b6bd3bf3533a326240dd7c08bc47b5
- Initial validation candidate SHA: 15f552c4f965bee57b980b6faeb1ac7edc566987 (run 46058300898). Final validation candidate SHA: 3ce66a3a01296463946b324ea51fe101eccbf23d (run 46060170354); validation receipt commit: 06d89a4b09a04f0811d98683bd0fabf6dbe3e852. Later report/archive edits are documentation-only.
- PR #10: open, draft, unmerged; its head matched the B2 branch at the final validation checkpoint.

## 1. Scope and continuity

Read ApexjobmasterGPT.md, the session archive instructions, latest B2 session reports, CURRENT_STATE.md, WORK_REGISTER.csv, SESSION_LOG.md, EVIDENCE_INDEX.md, ACCEPTANCE_GATES.md, B2 README, Session 30 row-level registers, B0 recovery records and existing B2 residual/conflict registers. Continued on the existing B2 branch. No competing branch, PR or junior task was created.

Work order: inspect preserved B0 binary evidence; capture the 28 unfetched P4 route candidates under the existing robots-aware capture engine; create row-level evidence dispositions; run reproducible B2 and M5 offline validation.

## 2. Historical 13-family + 2-listing recovery

### Binary artifacts actually inspected

Four Excel workbooks were parsed with a read-only ZIP/XML scanner:

- B0_214_Parser_Recovery_Evidence.xlsx — 10 worksheets, including Historical 214 (215 rows including header), 214 exact-host join (215), P4 145 snapshot (146), M5 62 later reconstructed (63), Historical vs M5 parser (9), and evidence hashes (90).
- B0_54_NonCorpus_Senior_Review.xlsx — 3 worksheets.
- Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx — 16 worksheets, including Recovery Ledger and Recovered Bundle Contents.
- Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx — 9 worksheets.

Three ZIP archives were inspected without modifying their source bytes: B0_Historical_Recovery_Package.zip (97 entries), AB0.zip (74 entries) and BB0.zip (99 entries). The exact SHA-256 values, sizes, worksheet counts and search hits are in B2_SESSION31_B0_BINARY_RECOVERY_SCAN.md.

### What was recovered — and what was not

The B0 WAVE_STATE checkpoint records:
- 13 family disagreements and 2 P4-versus-DB listing URL disagreements.
- A later continuation summary says 8 family rows were AGENT_DECISION, 5 family rows remained OPEN, and 2 listing rows were AGENT_DECISION.
- It references family_reconciliation*.json, adjudication_register.json and host_profiles.json.

The Prior Apexia workbook Recovery Ledger explicitly marks family_reconciliation.json, adjudication_register.json, db_watch_config.json and host_profiles.json as NOT FOUND. The B0 ZIP contains WAVE_STATE.md but not those referenced row-level source artifacts. The current B2 branch tree has no matching artifact paths; commit search for family_reconciliation returned no source commit; the jobs/m5-readers branch was not present in the branch search.

Therefore the aggregate checkpoint and decision counts are recovered, but the original 13 family and 2 listing row IDs, definitions, old/new values, source pointers and original decisions are NOT RECOVERED. The two populations remain separate from the 19 parser-family and 44 route-literal discrepancy registers. No substitute IDs or inferred mappings were created.

Updated B2-CONFLICT-010 / 011 and residual R-001 / R-002 with the recovered summary while retaining BLOCKED / OWNER_DECISION_REQUIRED. B2-CONFLICT-010 / 011 remain open because row-level provenance is missing.

## 3. Robots-first capture of 28 P4 route candidates

Added a B2-only capture wrapper that reuses app/jobs/_watch/wp_capture_probe.py CaptureRunner. It:
- Reads exactly the 28 rows whose Session 30 route state is OPEN_P4_ROUTE_CANDIDATE_NOT_FETCHED.
- Uses the exact P4 candidate URL and derives the robots origin from that route URL, preserving canonical host and route host separately.
- Checks robots.txt before route GET; fails closed on unavailable/denied robots and disallowed paths.
- Uses verified TLS, disables environment proxies, one attempt per URL, 20-second timeout, 1.05-second minimum request interval, 2 MiB response cap and same-origin redirects only.
- Disables WordPress REST/API probing.
- Does not classify notices, crawl pagination, accept a reader, promote a route or modify canonical/assignment data.

GitHub Actions run 46057763348 completed successfully. It made 37 requests: 28 robots checks and 9 route GETs.

Robots/route results:
- 17 robots responses were HTTP 204 and treated as unavailable; route GET skipped.
- 1 robots response was HTTP 403; route GET skipped.
- 1 route was disallowed by a successfully fetched robots policy; route GET skipped.
- 4 robots responses were HTTP 404 (no published rules); the corresponding route GETs completed.
- 6 robots responses were HTTP 200; five route GETs completed and one route was disallowed.
- Total route GETs: 9 HTTP 200.
- Total fail-closed robots skips: 19.

Nine captured content observations:
- M5-FA-017: Paschim Bardhaman ICDS notifications page explicitly says the portal is in trial mode and submitted applications are testing only. Not accepted as a live recruitment source.
- M5-FA-035: SUDA employment notices page lists 12 current-year 2026 employment notices; last-updated footer is 27-Nov-2026. Recruitment-listing candidate; individual notice links and pagination still need review.
- M5-FA-040: WBFDCL notifications page shows corporate/product/GI-registration items, not recruitment.
- M5-FA-046: WBIWD Recruitment Rules reference page on a vendor host; not a vacancy listing, and vendor-host identity remains qualified.
- M5-FA-055: WBSETCL Career page lists REC/2026/04 dated 25-Nov-2026 and multiple 2026 recruitment notices. Recruitment-listing candidate; host www.wbsetcl.in differs from canonical register host wbsetcl.in.
- M5-FA-057: WBSIDCL Notice/Circular page shows tenders, quotations and RFPs; page 1 of 3 controls are visible, but later pages were not crawled.
- M5-FA-058: WBSTCB audited-financial-results page; not recruitment.
- M5-FA-059: WBTDCC mixed Notice Board includes tenders and a cancelled contractual Junior Engineer engagement; no current open vacancy was established.
- M5-FA-062: WBSSC teacher/non-teacher recruitment landing page shows 2025 exam-cycle notices, application links and an old-site referral for 2nd SLST(AT) 2025. Recruitment landing-page candidate; current and cycle-specific routes remain distinct.

The other 19 candidates have no route-body evidence. Their robots outcomes are retained individually; no bypass or negative inference about route retirement was made. The row-level 28-record addendum is B2_ROW_LEVEL_ROUTE_CAPTURE_ADJUDICATION_SESSION31.csv. Raw response bodies, robots responses, hashes and manifest are under route-captures/run-46057763348/.

## 4. Identity/root adjudication status

The 268-row structural audit still marks all 268 canonical_identity_status values NOT INDEPENDENTLY ADJUDICATED. The independent crosswalk separates 213 historical-row matches with qualifications, 54 non-corpus records and one high-priority identity conflict. Session 31 completed two evidence batches for 14 of the 54 non-corpus records; 40 remain open. Current hosts are strongly evidenced for Alipurduar, Bankura, BBB, CBPBU, DHU, DSDA and SSDA; KNU and MAKAUT have current-site vs historical-directory domain transitions; BSAEU's current host and former-name/domain link are qualified; Sanskrit's current candidate returned 403 while UGC preserves a historical .org.in domain; Dakshin Dinajpur's active dduniv.ac.in conflicts with the WBHED-listed dduniversity.in. A historical row match is not legal-identity or current-domain ownership proof.

The 186 unresolved primary B1 observations remain a separate candidate population, not 186 new canonical authorities. All 186 have candidate_role_status NOT_ADJUDICATED. Categories: 121 municipalities/notified area authorities, 20 Zilla/Mahakuma Parishad, 17 PSU Finance, 11 PSU/PEIR, 12 directorates/commissionerates, 2 commissions/committees and 3 attached/subordinated offices. No canonical additions or merges were made.

The 19-row family register remains distinct. Four WordPress HTML reader profiles were revalidated against latest capture run 45691273663: CTC 1 item, SCERTWB 8, WBSWC 26 and WBTIDCL 4; all returned ITEMS, complete pagination and zero row errors. Public WP v2 types exposed no job-specific custom type; generic posts/pages may still contain content, so no REST job-feed reader is claimed. Of the 11 P4-label-only rows, only M5-FA-055 overlaps the 28-route capture; its Career page was captured, but platform family remains unresolved. The other ten P4-only rows remain without direct family captures.

## 5. Fourteen-row non-corpus identity/host adjudication

Two source-first batches were completed for 14 of the 54 non-corpus records; 40 remain open. Detailed row-level outcomes and source URLs are in B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION31.csv and B2_SESSION31_NONCORPUS_IDENTITY_REVIEW.md.

**Batch 1 — six records:** Baba Saheb Ambedkar Education University, Biswa Bangla Biswabidyalay, Darjeeling Hills University, Digha Sankarpur Development Authority, Sanskrit College & University and Sriniketan Santiniketan Development Authority.

**Batch 2 — eight universities:** Alipurduar University, Bankura University, Kanyashree University, Kazi Nazrul University, MAKAUT, Cooch Behar Panchanan Barma University, Dakshin Dinajpur University and Diamond Harbour Women's University.

Findings:
- Current hosts are strongly evidenced for Alipurduar, Bankura, BBB, CBPBU, DHU, DSDA and SSDA through first-party pages and/or government directory/Act evidence.
- KNU (knu.ac.in vs WBHED-listed knuedu.in) and MAKAUT (makautwb.ac.in vs WBHED-listed wbut.ac.in) show current-site versus historical-directory domain transitions; no redirect/alias was proven.
- BSAEU's current bsaeu.in site identifies its former WBUTTEPA name; UGC 2019-20 lists the former name with wbuttepa.ac.in, but no redirect/alias was proven.
- Sanskrit's current .ac.in site extract identifies the university and a 2026 guest-teacher interview, but direct fetch returned HTTP 403; UGC 2019-20 lists historical .org.in. sansuniv.ac.in remains unverified.
- Dakshin Dinajpur has an active dduniv.ac.in site with Recruitment navigation, while WBHED lists dduniversity.in. No redirect/link was proven; retain as an open host conflict.
- Kanyashree's .ac.in site is supported by current first-party indexed content but direct fetch timed out; its .in alternative remains unverified.
- DHWU's dhwu.ac.in domain is supported by WBSCHE, India Science & Technology, the West Bengal Act and university prospectuses; homepage direct fetch returned 403, treated as an access limitation.
- DSDA's /notice page includes 12-Oct-2026 contractual JE (Civil) and AE (Electrical) walk-in notices; route completeness/pagination remains open.
- SSDA's .org site is the primary authority site; .in is linked for payment services and is not promoted as an alias.
- No canonical host/source URL, assignment, alias or route promotion was made.

## 6. Reproducible validation

Final GitHub Actions run 46060170354 completed successfully on candidate SHA 3ce66a3a01296463946b324ea51fe101eccbf23d (earlier runs 46058300898, 46058600493, 46059254100 and 46059735819 passed earlier validation layers):

- validate_b2_csv_integrity.py — PASS, exit 0.
- validate_b2_final_integrity.py — PASS, 20 CSV files / 1,756 rows / zero failures.
- M5 offline unit suite — PASS, 215 tests / zero failures.
- 28-row route-capture integrity — PASS: exact ID set, 9 response hashes/body paths, 19 skipped, no canonical/assignment change.
- Four WordPress HTML reader profiles — PASS against latest captures: 1 / 8 / 26 / 4 items, complete pagination, zero row errors; no job-specific custom WP v2 types.
- 15-row family/reader addendum — PASS: 4 verified HTML reader profiles and 11 P4-only family rows; M5-FA-055 remains platform-family unresolved.
- Fourteen-row non-corpus identity addendum — PASS: 14 unique rows, 54-row reconciliation and independent audit retained, 40 non-corpus rows remain.

The reproducible receipt is B2_SESSION31_VALIDATION_RESULTS.md. The final run also checked the 24-row residual register, WORK_REGISTER B2 status, 15-row family/reader addendum and fourteen-row non-corpus identity addendum. An initial validation workflow attempt failed before creating jobs; the workflow was simplified and the successful runs above were completed. No application build, live reader runtime, pagination crawl, deployed database/schema test, deployment preview or production test was run.

## 7. Changes and non-changes

Added the read-only B0 binary scan script/workflow, robots-first P4 route capture wrapper/workflow and offline tests, 28-row route capture addendum, historical conflict/residual updates, and validation script/workflow/receipt. Updated continuity records.

No canonical authorities, P4 assignments, reader implementations, app/runtime logic, database/schema/migrations, security/Cloudflare settings, deployment or production state were changed. No junior agent was involved.

## 8. Ending disposition and next work

B2 remains IN_PROGRESS / NOT ACCEPTED. G-02 / CF-M5-07 remains FAIL / OPEN. M5 is NOT ACCEPTED. B3 is NOT READY / NOT STARTED. M6 remains CLOSED.

Next senior actions:
1. Inspect and independently verify the nine captured notice/link sets, exact route ownership and pagination before any route promotion.
2. Find alternative permitted official evidence for the 19 robots-blocked candidates; never bypass robots.
3. Four WordPress HTML reader contracts are verified; preserve them as HTML profiles, do not claim REST job feeds. Continue the 11 P4-only family cases; only M5-FA-055 has a route capture and its platform family remains unresolved.
4. Continue all 268 row-level legal identity, host, alias, shared-host and route adjudications, with the 54 non-corpus records and 186 B1 candidates kept as separate populations.
5. Obtain the original 13+2 row-level source artifact or explicit owner-approved replacement scope; keep R-001/R-002 blocked meanwhile.
6. Run final acceptance review on the exact final candidate SHA before any B2 closure recommendation.

No B3 work is authorised or started.
