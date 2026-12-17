# Senior Session 504 — M5 B2 / CF-M5-07 route corroboration and raw-capture boundary

**Date:** 16 December 2026 (Asia/Kolkata) · **Role:** Senior developer · **Work ID:** M5-B2-CF-M5-07-MSDUNIV-ROUTE-EVIDENCE-504

Repository: eduapexia-hub/apexia · Branch: senior/m5-r10-current-head-reconciliation-2026-12-15 · PR #35 OPEN / DRAFT / UNMERGED, child of PR #32  
Starting PR #35 HEAD: bac47fb51627c9f1a6eb52329877435f19eb2369 · PR #32 head / PR #35 base SHA: 0dcd939d3db6d1c286cfcd75b111690963c330db  
Reused application/workflow candidate: ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7

## 1. Purpose and scope

Continue the existing B2 / CF-M5-07 / Conflict001 / M5-FA-023 evidence work only. Recheck both current official Murshidabad notice routes, inspect a linked Registrar selection notice, compare Government directory entries with earlier first-party institutional evidence, and attempt a policy-compliant raw-capture preflight.

This session is evidence/control documentation only. It does not change canonical authority/assignment/profile mappings, create a reader profile, change app/workflow code, or alter production.

## 2. GitHub checkpoint and reused baseline

PR #35 was re-fetched and verified OPEN / DRAFT / UNMERGED on the existing R10 branch, starting at bac47fb51627c9f1a6eb52329877435f19eb2369 and based on PR #32 exact head 0dcd939d3db6d1c286cfcd75b111690963c330db. PR #32 remains OPEN / DRAFT / UNMERGED. The existing stacked relationship is unchanged.

The exact compare from tested candidate ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7 to the starting head reported 34 commits ahead, 0 behind, 23 changed paths, all documentation/control. No app source, tests, workflow, fixtures, dependencies, schema or runtime inputs changed.

The exact candidate's integrated Actions run [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) has six completed successful jobs: web regression; clean PostgreSQL 17 migration contract; read-only anonymous Data API; B2G-7.3 synthetic adapter tests; M5 Python readers/offline contracts; and mail lifecycle. Standalone row-free probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) also completed successfully. These results belong to ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7, not this documentation head. No workflow was dispatched or rerun.

Reused distinct source populations: 214 historical authorities; 268 current authority records; 145 P4 readiness hosts; 62 parseable assignments. Within the 62, 50 source dispositions remain NOT_ASSESSED and 58 profile IDs remain UNRESOLVED; four named/verified profiles still have assignment reconciliation open. No full source audit was repeated.

## 3. Exact P4 Results Notice route

Official route: https://msduniv.ac.in/Results-notice.aspx

The rendered page is titled Results Notice. Visible entries include 25 November 2026 UG results publication, 19 November review-result distribution, 18 November hardcopy marksheet distribution, 5 November PG results and further results/review/marksheet notices. Navigation lists General Notice, Examination Notice, Results Notice, Tender Notice, Government Notice, Office Order, Event and Archive as separate surfaces.

**Finding:** the exact P4-assigned route is a results/review/marksheet surface, not the recruitment-listing surface sought for the historical assignment. This is a high-confidence route-scope observation from rendered content, not a raw capture, parser test, full-history proof or canonical source-disposition decision.

## 4. Separate General Notice route

Official route: https://msduniv.ac.in/General-notice.aspx

The rendered General Notice is mixed-purpose. Current rows include a 15 December 2026 selected Guest Teachers list for Geography, Philosophy and Bengali; an 11 December interview-schedule corrigendum; a 9 December Guest Teacher walk-in interview; and further selection/engagement notices.

The 15 December item links to an official Registrar notification: https://www.msduniv.ac.in/Notice/34168c8ffa0f4e0ea9a2110f6fbc4437.pdf

The one-page PDF is headed Murshidabad Maharaja Krishnanath University, Office of the Registrar; reference MU(R)/21/D/1357/26; dated 15 December 2026. It records selected Guest Teachers in Geography, Philosophy and Bengali, includes interview dates and a seven-working-day reporting instruction. PDF text and page image were inspected.

**Finding:** General Notice is a mixed-purpose, recruitment-bearing candidate surface and merits separate reader assessment. It must not be conflated with the P4 Results Notice route. The linked selection notice is not proof of a currently open vacancy. No reader/pagination/coverage test was executed.

## 5. Identity and domain-history evidence

1. West Bengal Gazette, West Bengal Act VI of 2026, published 1 April 2026: renames Murshidabad University as Murshidabad Maharaja Krishnanath University, Berhampore, effective at once. https://ccmshed.wb.gov.in/act_download_pdf?actName=MURSHIDABAD_UNIVERSITY_AMENDMENT_2026.pdf
2. Department of Higher Education lists the renamed institution and website https://msduniv.ac.in/ : https://banglaruchchashiksha.wb.gov.in/university_campuses
3. WBSCHE's current list still presents Murshidabad University with https://www.murshidabaduniversity.ac.in/ and separately lists MAKAUT with https://www.makautwb.ac.in/: https://wbsche.wb.gov.in/universities
4. A 4 September 2024 Registrar notice hosted on msduniv.ac.in uses the former name Murshidabad University and identifies www.msduniv.ac.in as its website: https://msduniv.ac.in/Pdf/Admission/Important%20Dates2.pdf

The legal rename and current Government directory establish the renamed institution's use of msduniv.ac.in. The 2024 Registrar notice shows this domain was already being used by the same institution before the statutory rename. MAKAUT remains separately listed with makautwb.ac.in.

**Still unresolved:** no official alias/domain-transfer statement, first-party cross-link between the two Murshidabad domains, verified redirect chain, or domain-ownership history was obtained. The evidence supports institutional continuity but does not prove whether murshidabaduniversity.ac.in redirects, aliases, remains separately controlled, or is an outdated listing. Do not infer a technical relationship from the legal rename.

## 6. Raw-capture preflight — environment blocker, not a host finding

The local raw retrieval attempt used the robots.txt URL as a policy preflight:
- https://msduniv.ac.in/robots.txt
- https://murshidabaduniversity.ac.in/robots.txt

For both hosts, curl returned exit code 6: “Could not resolve host”. Resolution failed before an HTTP request, so no origin response, status, response headers, robots.txt body, redirect chain, raw bytes or content hash exists. No checksum is claimed. The rendered-page tool also could not open the legacy domain; that is not proof the host is down or redirects.

This runtime cannot perform the required raw capture or establish robots policy. The next attempt must be made in a network-enabled, approved environment after checking and respecting site access policy. Do not bypass any denial.

## 7. Canonical disposition — unchanged

M5-FA-023 remains: authority slug msduniv-ac-in; current authority row MAKAUT-named; host msduniv.ac.in; historical P4 URL /Results-notice.aspx; source_disposition NOT_ASSESSED; profile UNRESOLVED; decision RECONSTRUCTED_PROFILE_OPEN.

No edits were made to authorities.json, M5_FAMILY_ASSIGNMENTS.csv, source-family assignments, reader/host profiles or app code. Conflict001, B2 and CF-M5-07 remain OPEN. A dated reversible adjudication and reversal path are still required before canonical data changes.

## 8. Validation and non-actions

Evidence class: SOURCE REVIEWED (rendered HTML pages and a linked official PDF), not raw-byte capture, parser/reader verification, manual reader pass or DEPLOYED VERIFIED.

Existing integrated Actions evidence remains 6/6 at ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7; standalone row-free probe remains successful at that exact candidate. No new CI was run because this session changed documentation/control records only.

No canonical authority/assignment mutation; no app/test/workflow/schema/runtime change; no database, API setting, privilege, migration, deployment, provider, secret, billing or data mutation; no workflow dispatch; no PR merge, close, rebase, retarget, ready-for-review transition or history rewrite; no M6 start.

M5 remains NOT ACCEPTED. M6 remains CLOSED / NOT ELIGIBLE. O1/O2 PARTIAL; O3 representative accuracy OPEN; O4 bounded source meta-check; O5 PARTIAL with real database/persistence validation open; O6 NOT IMPLEMENTED; O7 automated candidate evidence only. F9.3-007/011 OPEN; F9.3-010 remains the production DDL/ACL/RPC/migration hard blocker. B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.

## 9. Single next action and stop condition

Obtain policy-compliant raw captures for both exact routes from a network-enabled approved environment, including retrieval timestamp, robots/access-policy check, HTTP status, redirects, headers, original body bytes and SHA-256. In parallel obtain formal first-party evidence of the relationship (if any) between the two Murshidabad domains. Then prepare a dated reversible M5-FA-023 identity/route adjudication, keeping Results Notice and General Notice separate. Do not edit canonical authority, assignment or profile rows until that decision and its reversal path are recorded. Continue the remaining B2 conflicts after this bounded case is dispositioned.

Stop condition: until raw route custody and a defensible domain/mapping disposition exist, keep the formal reader/source-disposition fields unresolved. Do not claim B2 or CF-M5-07 complete.
