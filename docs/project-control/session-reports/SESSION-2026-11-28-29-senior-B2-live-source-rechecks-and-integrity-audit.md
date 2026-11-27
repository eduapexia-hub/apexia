# Apexia Jobs — Senior Session 29: B2 Live Source Rechecks and Integrity Follow-up

- **Session:** 29
- **Date:** 28 November 2026 (Asia/Kolkata)
- **Role:** Senior lead developer / project controller / evidence reviewer
- **Authorization:** Owner explicitly approved continuation of remaining B2 work on 2026-11-28
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`
- **Starting verified SHA:** `73a4816da1ccc1292a04d53c3ace4d1adf69dbc6`
- **Evidence commit:** `57b3bb96fd6f2442a45dc0694b0fa3baebf9ef36`
- **Existing PR:** #10 — open, draft, unmerged
- **Scope:** B2 only. No B3, M6 or junior agents/tasks.

## 1. Continuity recovered

Read the complete ApexJobMasterGPT.md v2.0 attachment. Recovered the B2 branch, PR #10, project-control centre, archive README, Session 27 and 28 reports, B2 README, residual register, validation script/results, alias review, multi-match register, Conflict 001/002 and immutable M5 audit dossier. Session 28 remains the prior closeout disposition and is not overwritten.

## 2. Current official-source checks

### Conflict 001 — MAKAUT / Murshidabad
- WBSCHE separately lists MAKAUT at `makautwb.ac.in` and Murshidabad University at `murshidabaduniversity.ac.in`: https://wbsche.wb.gov.in/universities.
- MAKAUT first-party Career page identifies the university and displays recruitment notices, including a TPO notice with 04-12-2026 deadline: https://makautwb.ac.in/page.php?id=211.
- Murshidabad General Notice page lists a 19-11-2026 Guest Teacher walk-in: https://msduniv.ac.in/General-notice.aspx.
- This confirms `msduniv.ac.in` is a Murshidabad University host, not MAKAUT; General Notice is the recruitment-relevant route. M5-FA-023's Results Notice route is separate.

**Disposition:** evidence-level identity/host/route adjudication complete. Canonical and assignment changes remain prohibited until separate explicit owner approval; preserve old values and rollback history. Keep both Murshidabad host observations until redirect/canonical alias evidence is captured.

### Alias checks
| Group | Current observation | Disposition |
|---|---|---|
| B1-ALIAS-005 — WBTDCL | Official Department of Tourism page lists wbtdcl.com as WBTDCL website/online booking; direct HTTPS returned 404. wbtdcl.wbtourismgov.in is WBTDCL-branded booking/service content. | Entity attribution supported; exact alias/canonical relationship and recruitment role unverified. |
| B1-ALIAS-008 — Co-operative Service Commission | webcsc.org is a live Commission site with 2025 recruitment notices; webcsc.org.in direct access unavailable and no first-party linkage found. | .org current host evidenced; .org.in unverified. |
| B1-ALIAS-009 — Madrasah Service Commission | Official 10-03-2026 PDF identifies wbmsc.com as official website. wbmsc.com and wbmsc.co.in root pages currently show generic server test pages; a Commission document is hosted on srv1.wbmsc.co.in. | Identity/document-host association supported; current root availability exception; .co.in alias unverified. |
| B1-ALIAS-012 — State Election Commission | portal.wbsec.org exposes GEMS; portal.wbme.org exposes election results/candidate services. Both identify the same Commission and contact details. | Same-body attribution supported; distinct service endpoints, not proven aliases. |

Detailed source URLs, check dates and limitations are in `B2_SESSION29_SOURCE_RECHECK.md`.

## 3. Repository changes

Evidence commit `57b3bb96fd6f2442a45dc0694b0fa3baebf9ef36` updates:
- `B2_24_ALIAS_HOST_REVIEW.csv` (four alias groups);
- residual register R-014, R-015, R-018 and R-019;
- Conflict 001 and Conflict 002 reports;
- B2 README;
- new `B2_SESSION29_SOURCE_RECHECK.md`.

No canonical authority rows, host/source URLs, recruitment roles, assignments, parser-family mappings, reader profiles, exam/syllabus records, application code, database/schema/migrations, security, Cloudflare settings, deployment or production data changed.

## 4. Validation limitations

The Session 28 20-register CSV PASS is not silently reused after CSV edits. A fresh audit must run against the resulting candidate SHA. The committed Python validator has not been executed locally in this session. No app build, reader runtime, pagination/live archive test, CI workflow, database query, migration, deployment or production test is claimed.

## 5. Remaining B2 blockers

1. Original 13-family + 2-listing dispute identifiers, definitions and source artifacts remain unrecovered. They are distinct from 19 family and 44 route discrepancy populations.
2. Full legal identity/host/route adjudication for all 268 canonical records remains incomplete.
3. The 50 hostless and 42 source-URL-less records, 54 non-corpus source leads, 186 primary and 44 secondary unmatched observations, and remaining multi-match/alias cases need dispositions.
4. Historical parser, P4 platform family and operational reader-family taxonomy remain separate; no bulk mapping.
5. Reader/runtime, pagination, NIC/custom coverage and final M5 regression obligations remain.
6. No residual exception has been owner-accepted; canonical changes require separate explicit approval.

## 6. End-of-session disposition

- B2: IN_PROGRESS / NOT ACCEPTED.
- G-02 / CF-M5-07: FAIL / OPEN.
- M5: NOT ACCEPTED.
- B3: NOT READY / NOT STARTED.
- M6: CLOSED.
- Junior involvement: none.
- PR #10: open, draft, unmerged.

This session advances the evidence record but does not seal B2 or authorise B3.


### Session 29 post-edit validation supplement

After the alias/residual CSV edits were committed, I fetched all 20 B2 registers from the branch and independently re-ran the quote-aware row-count, width, key-presence, nonblank-key, key-uniqueness and cross-register checks. Exact audited SHA: `a816ec055fc4503321784de80240a43f15cc49cb`. Result: **PASS — 20 files / 1,756 rows / zero failures**. Receipt: `B2_SESSION29_POST_EDIT_CSV_VALIDATION.md`. This is a JavaScript-based connected-tool audit, not execution of the Python reproduction script. No app/reader/CI/database/deployment/full M5 regression test was run. The subsequent control-record commit is documentation-only; the CSV files were not changed by it.


### Final checkpoint and validation

Ending branch SHA: `59dca746bdb1b1588f28ad8f9ed3b78ab79d46b9`. PR #10 remains open/draft/unmerged. Post-edit independent CSV audit passed 20 registers / 1,756 rows / zero failures at SHA `a816ec055fc4503321784de80240a43f15cc49cb`; subsequent commits updated documentation only and did not change CSV registers. Python reproduction script, application/reader/CI/database/deployment/production/full M5 regression checks were not run. B2 remains IN_PROGRESS / NOT ACCEPTED; B3 not started.


### Latest post-edit audit supplement

The WBMSC public-label row was refined after the first Session 29 audit, so the full 20-register validation was run again at exact SHA `e9c72a784c3cae8829d0afd47705a3e57cfa3d6e`. It passed 20 CSVs / 1,756 rows / zero failures, including cross-register comparisons and an additional hostless-candidate non-overlap check. Canonical population checks: 268 = 214 corpus + 40 named-no-URL + 14 research-added; 50 hostless; 42 source-URL-less; no duplicate normalized hosts; one duplicate normalized-name group. P4: 145 hosts = 62 LIST-PARSEABLE + 46 NO-ANSWER-HERE + 21 LIST-NOT-FOUND + 16 NEEDS-BROWSER; 62 assignment-present. See the validation receipt. Python reproduction script, app/reader/CI/DB/deployment/full M5 regression remain unexecuted.


### Final ending checkpoint

Ending verified branch SHA: `08552e1e5c1ebc103fcbe488688516382c067967`. PR #10 remains open/draft/unmerged. Latest full CSV audit passed at data SHA `e9c72a784c3cae8829d0afd47705a3e57cfa3d6e` (20 registers / 1,756 rows / zero failures); later commits are documentation-only. B2 remains IN_PROGRESS / NOT ACCEPTED; B3 not started; M6 closed. No junior involvement or canonical changes.
