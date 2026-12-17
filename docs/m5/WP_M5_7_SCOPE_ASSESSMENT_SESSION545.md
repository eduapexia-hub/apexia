# WP-M5.7 / O6 — frozen P4 host-scope assessment (Session545)

**Status:** EVIDENCE-BASED SCOPE PROPOSAL ONLY — OWNER DECISION REQUIRED — NOT IMPLEMENTED  
**Date:** 17 December 2026 (Asia/Kolkata)  
**Work ID:** `M5-R7-WP-M5-7-SCOPE-ASSESSMENT-545`  
**Branch / PR:** `senior/m5-r10-current-head-reconciliation-2026-12-15` / PR #35  
**Starting HEAD:** `6b7a8c046c5b1dca969cf44e957acf071ae8012e`  
**Source baseline:** `docs/m5/evidence/register_source/P4_PARSE_READINESS.md`  
**P4 Git blob SHA:** `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f`

## 1. Purpose and authority

Owner-approved M5 criterion O6 requires an archive reader for its listed hosts and a recorded decision about browser-only hosts. WP-M5.7 is the corresponding work package. The baseline describes it as an archive reader for hosts no server-side client can reach, with NEEDS-BROWSER and NO-ANSWER-HERE included as an explicit scope question.

This assessment uses only the already-pinned P4 readiness snapshot. It performs no live request, capture, route retry or source acquisition. It is a proposal for an explicit owner scope decision; it is not a host adjudication, browser-only classification, reader implementation or O6 pass.

## 2. Frozen population reconciliation

The P4 source lists 145 hosts. A bounded parser independently counted the exact state totals:

| P4 state | Rows | Meaning retained |
|---|---:|---|
| LIST-PARSEABLE | 62 | P4 marked a listing route parseable; not blanket reader or identity acceptance |
| NEEDS-BROWSER | 16 | Browser-assisted review candidate; not proof the host is truly browser-only |
| NO-ANSWER-HERE | 46 | No route, family or sample item recorded in P4 |
| LIST-NOT-FOUND | 21 | Host answered in P4, but no listing route or sample item was found |
| **Total** | **145** | Exact P4 denominator |

The 83 non-parseable rows are not interchangeable. NO-ANSWER-HERE and LIST-NOT-FOUND must not be merged into the browser candidate set.

## 3. Proposed WP-M5.7 review set — 16 NEEDS-BROWSER rows

Every row below has P4 `sample_items = 0`. The route-shape column is derived only from the literal P4 URL string; it does not assert that the route is live, public, recruitment-bearing, accessible or appropriate for archiving.

| Host | P4 family label | P4 route-shape observation | Sample items | Proposed disposition |
|---|---|---|---:|---|
| `durgapurmunicipalcorporation.org` | custom-asp-jsp (P4 label only) | NOTICE_OR_CAREER_PATH | 0 | REVIEW_CANDIDATE_ONLY |
| `icdswbportal.org` | nic-portal (P4 label only) | LOGIN_PATH | 0 | REVIEW_CANDIDATE_ONLY |
| `igod.gov.in` | nic-portal (P4 label only) | DIRECTORY_PATH | 0 | REVIEW_CANDIDATE_ONLY |
| `mscwb.org` | custom-html (P4 label only) | NOTICE_OR_CAREER_PATH | 0 | REVIEW_CANDIDATE_ONLY |
| `nbstc.in` | custom-html (P4 label only) | NOTICE_OR_CAREER_PATH | 0 | REVIEW_CANDIDATE_ONLY |
| `north24parganashealth.org` | nic-portal (P4 label only) | DIRECT_PDF_PATH | 0 | REVIEW_CANDIDATE_ONLY |
| `sundarbanaffairswb.in` | custom-html (P4 label only) | NOTICE_OR_CAREER_PATH | 0 | REVIEW_CANDIDATE_ONLY |
| `wbbeprimary.org` | custom-html (P4 label only) | NOTICE_OR_CAREER_PATH | 0 | REVIEW_CANDIDATE_ONLY |
| `wbbme.org` | wordpress (P4 label only) | NOTICE_OR_CAREER_PATH | 0 | REVIEW_CANDIDATE_ONLY |
| `wbbpeonline.com` | custom-html (P4 label only) | OTHER_PATH | 0 | REVIEW_CANDIDATE_ONLY |
| `wbhidcoltd.com` | custom-html (P4 label only) | DIRECT_PDF_PATH | 0 | REVIEW_CANDIDATE_ONLY |
| `wbldc.in` | custom-html (P4 label only) | NOTICE_OR_CAREER_PATH | 0 | REVIEW_CANDIDATE_ONLY |
| `wbmsc.com` | custom-asp-jsp (P4 label only) | OTHER_PATH | 0 | REVIEW_CANDIDATE_ONLY |
| `wbprms.in` | custom-html (P4 label only) | NOTICE_OR_CAREER_PATH | 0 | REVIEW_CANDIDATE_ONLY |
| `webscte.co.in` | custom-html (P4 label only) | NOTICE_OR_CAREER_PATH | 0 | REVIEW_CANDIDATE_ONLY |
| `wsmscsl.com` | custom-html (P4 label only) | NOTICE_OR_CAREER_PATH | 0 | REVIEW_CANDIDATE_ONLY |

P4 family labels are historical observations, not accepted current implementation families. The route-shape notes are triage hints only. Direct PDF paths, login routes, government directories, examination-result pages and general notice routes need individual eligibility review. None may be admitted to a recruitment reader merely because its P4 state says NEEDS-BROWSER.

## 4. Explicit held populations

### 46 NO-ANSWER-HERE rows

P4 records no family, listing URL or sample item for:

`anandadhara.wb.gov.in`, `calcuttahighcourt.gov.in`, `chc.formflix.org`, `chdsw.gov.in`, `coochbeharwb.in`, `dakshindinajpur.gov.in`, `dcourts.gov.in`, `employmentbankwb.gov.in`, `food.wb.gov.in`, `hda.gov.in`, `hmcgov.in`, `housing.wb.gov.in`, `hrb.wb.gov.in`, `icdspsbdn.in`, `kmcgov.in`, `kolkata.gov.in`, `labour.wb.gov.in`, `msme.gov.in`, `myhmc.in`, `par.wb.gov.in`, `textilesdirectorate.wb.gov.in`, `wb.gov.in`, `wbbpe.org`, `wbbprimaryeducation.org`, `wbcadb.com`, `wbcdwdsw.gov.in`, `wbceo.in`, `wbchse.ac.in`, `wbconsumers.gov.in`, `wberc.gov.in`, `wbhealth.gov.in`, `wbhrb.in`, `wbhrc.wb.gov.in`, `wbpcb.gov.in`, `wbpdcl.co.in`, `wbpspm.gov.in`, `wbpwd.gov.in`, `wbspmg.wb.gov.in`, `wbsschelpdesk.com`, `wbswc.in`, `wbtdcl.com`, `webcsc.org`, `webcsc.org.in`, `webel-india.com`, `webeltechnology.co.in`, `wtl.co.in`

**Proposal:** retain these as NO-ANSWER-HERE / NOT_ASSESSED. Do not nominate them for WP-M5.7 implementation until an exact permitted first-party source route or owner-provided source archive exists. No route may be guessed from a hostname.

### 21 LIST-NOT-FOUND rows

P4 records a responding host but no listing route or sample item for:

`hr.wbhealth.gov.in`, `mscwbonline.applythrunet.co.in`, `old.westbengalssc.com`, `portal.wbme.org`, `portal.wbsec.org`, `s24pgs.in`, `sbstconline.co.in`, `srlmmis.in`, `wbfdc.net`, `wbgdrb.applythrunet.co.in`, `wbmdfc.org`, `wbmsc.co.in`, `wbphed.gov.in`, `wbsapcs.wbhealth.gov.in`, `wbtconline.in`, `wbtdcl.wbtourismgov.in`, `wbtenders.gov.in`, `wburbanservices.org`, `wbxpress.com`, `westbengal.s3waas.gov.in`, `westbengalssc.org`

**Proposal:** retain these as LIST-NOT-FOUND / NOT_ASSESSED for listing-reader purposes. Do not automatically convert them to browser-only or archive-reader scope. A host response is not evidence of a recruitment listing.

### 62 LIST-PARSEABLE rows

Keep these outside the WP-M5.7 archive-reader proposal. They belong to the existing server-side reader workstream and retain their individual family, identity, source-disposition and reader-acceptance states. P4 parseability is not reader admission or completeness.

## 5. Recommended staged scope

**Stage A — host-scope disposition (proposal only).**
- Use the 16 NEEDS-BROWSER rows as a finite review-candidate set.
- Keep all 46 NO-ANSWER-HERE and 21 LIST-NOT-FOUND rows explicitly outside the implementation set until evidence changes.
- Record for each candidate whether the route is a public recruitment listing, non-recruitment page/document, login/controlled page, unavailable, or unresolved.
- Do not state that all 16 are truly browser-only until source-backed per-host evidence proves that conclusion.

**Stage B — capture contract (owner decision required before implementation).**  
If Stage A identifies eligible public sources, approve a finite capture method and archive-input contract first. The proposal should retain host/route, source provenance, capture timestamp, capture method/tool version, response/content type, body byte count, SHA-256, redirect/origin evidence, pagination/page identity and human-reviewed recruitment-scope disposition. Incomplete provenance or integrity metadata keeps a capture on hold.

**Stage C — offline archive reader (not authorised by this assessment).**  
Only after Stage A/B decisions, implement a deterministic offline reader against approved captured files and fixtures. Tests must not browse the live web. Unknown, incomplete, duplicate, malformed, unauthenticated or unproven-terminal inputs must fail closed. No Stage 1 cards are published until all applicable reader, pagination and publication gates are independently satisfied.

## 6. Safety and implementation boundaries

- No login, account, password, session cookie, personal document, CAPTCHA bypass, access-control bypass or robots bypass.
- No automated browser session, network retry, live capture, PDF fetch or off-origin traversal under this proposal.
- A P4 URL containing a PDF or login path is not permission to fetch it.
- Do not infer recruitment authority, host ownership, legal identity, parser family, pagination completeness or currentness from URL shape or P4 label.
- Any future external acquisition needs its own exact finite approval and policy review. This proposal grants no acquisition authority.
- Keep CF-M5-07's formal 13+2 issue identities separate. This O6 assessment resolves none of those rows and does not touch M5-FA-023 / Conflict001.
- B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

## 7. O6 disposition and decision still required

**Current status:** O6 / WP-M5.7 OPEN / NOT IMPLEMENTED.  
**Session545 contribution:** frozen-P4 denominator reconciled; 16 browser-review candidates enumerated; 67 other non-parseable rows held outside implementation; preconditions and safety boundary recorded.  
**Not claimed:** browser-only classification, exact owner-approved host scope, archive-reader implementation, host handling tests, source capture or O6 PASS.

**Recommended owner decision:** approve or amend the staged boundary (16 review candidates; 46 NO-ANSWER-HERE and 21 LIST-NOT-FOUND held outside implementation) and separately decide whether permitted capture should be manual browser export or another explicitly bounded method. If no capture mode is approved, retain WP-M5.7 as proposal-only rather than beginning an untestable reader.

**Next action:** obtain the owner's explicit disposition of this exact host-scope and capture-mode proposal; then proceed only with the approved bounded stage. This is not a request for the owner to search for files or reconstruct historical identities.
