# B2 Conflict 001 — MAKAUT vs Murshidabad University Host Identity

**Severity:** HIGH  
**Status:** OPEN — high-confidence identity mismatch corroborated by current official sources; formal row/alias adjudication and all canonical changes remain pending  
**Discovered:** 2026-11-26 (Asia/Kolkata)  
**Affected assignment:** `M5-FA-023`  
**Primary evidence report:** `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-02-DEPARTMENT-UNIVERSITIES.md`

## 1. Current canonical records

The current `public/data/jobs/authorities.json` contains three distinct rows:

| Slug | Name | Category | Host | Source URL |
|---|---|---|---|---|
| `makaut` | MAKAUT | state university | null | null |
| `murshidabad-university` | Murshidabad University | state university | null | null |
| `msduniv-ac-in` | Maulana Abul Kalam Azad University of Technology (formerly WBUT) | education | `msduniv.ac.in` | `https://msduniv.ac.in/` |

## 2. P4 assignment mapping

The current `docs/m5/M5_FAMILY_ASSIGNMENTS.csv` contains:
- `assignment_id = M5-FA-023`;
- `authority_slug = msduniv-ac-in`;
- `authority_name = Maulana Abul Kalam Azad University of Technology (formerly WBUT)`;
- `host_normalized = msduniv.ac.in`;
- `p4_listing_url = https://msduniv.ac.in/Results-notice.aspx`;
- `family_p4 = custom-asp-jsp`;
- `decision_status = RECONSTRUCTED_PROFILE_OPEN`.

## 3. Official-source evidence

1. WBSCHE's State University directory lists MAKAUT at https://www.makautwb.ac.in/ and separately lists Murshidabad University at https://www.murshidabaduniversity.ac.in/.
2. MAKAUT's first-party site https://www.makautwb.ac.in/ identifies Maulana Abul Kalam Azad University of Technology, West Bengal (formerly West Bengal University of Technology) and publishes recruitment notices, including a Training Placement Officer notice with a listed last date of 04.12.2026.
3. An official PDF hosted on `msduniv.ac.in`, “Murshidabad University” revised notice dated 04.09.2024, identifies Murshidabad University, gives its Berhampore address and lists `www.msduniv.ac.in` as its website: https://msduniv.ac.in/Pdf/Admission/Important%20Dates2.pdf.
4. The current 268-row authority JSON has a separate `murshidabad-university` identity row with no host/source URL, and a separate `makaut` identity row with no host/source URL.

## 4. Senior assessment

**HIGH-CONFIDENCE IDENTITY/HOST MISMATCH CANDIDATE:** the host `msduniv.ac.in` is evidenced as Murshidabad University, not MAKAUT. The P4 assignment M5-FA-023 is therefore linked to an authority row whose name appears inconsistent with the first-party domain evidence. The actual MAKAUT site `makautwb.ac.in` is not populated in the current canonical MAKAUT row.

Potential impact:
- Murshidabad University notices may be attributed to MAKAUT;
- MAKAUT's own recruitment notices may be missed;
- the 62-row register's slug match to the 268-row corpus is not sufficient proof of entity identity.

The source-family observation (custom ASP.NET) may still be correct for `msduniv.ac.in`; the disputed dimension is the authority identity/host assignment. Do not conflate parser family with authority identity.

## 5. Required adjudication

B2 must:
1. Preserve the original P4 row and current canonical values as historical evidence.
2. Establish whether `msduniv.ac.in` and `murshidabaduniversity.ac.in` are aliases/old and current domains for Murshidabad University, or whether a more complex hosting relationship exists.
3. Confirm MAKAUT's primary recruitment/source URL from its first-party website.
4. Decide the correct mapping for M5-FA-023 with a dated evidence-backed decision and reversal path.
5. Keep the 268/145/62 populations separate until the complete crosswalk and all other conflicts are adjudicated.

**Prohibited now:** do not edit `authorities.json`, `M5_FAMILY_ASSIGNMENTS.csv`, source-family assignments, host profiles or application code. B0 remains BLOCKED; B2 remains OPEN.


## 6. Session 502 evidence addendum — current official identity cross-check (16 December 2026)

**Recheck scope:** identity and first-party recruitment-domain distinction only. This does not validate the P4 listing route, reader profile, or parser family, and it does not change any canonical file.

### 6.1 Government university directory cross-check

The West Bengal State Council of Higher Education (WBSCHE), a statutory body under the Department of Higher Education, Government of West Bengal, separately lists:
- **Maulana Abul Kalam Azad University of Technology** (State University entry 18) with website `www.makautwb.ac.in`.
- **Murshidabad University** (State University entry 25) with website `www.murshidabaduniversity.ac.in`.

Source: WBSCHE, Universities directory, https://wbsche.wb.gov.in/universities (checked 16 December 2026; see distinct rows 18 and 25).

The Department of Higher Education's Banglar Uchchashiksha university-campuses listing has also been indexed with a separate **Murshidabad University** entry, registrar contact details and website `https://msduniv.ac.in/`. Source: https://banglaruchchashiksha.wb.gov.in/university_campuses (search-index extraction checked 16 December 2026). This Government listing and the current WBSCHE directory point to different Murshidabad University domains; the difference is retained as an unresolved domain-history/alias issue, not silently normalised.

### 6.2 First-party domain evidence for Murshidabad

1. An official Registrar-signed PDF hosted at `msduniv.ac.in`, dated **04 September 2024**, identifies the institution as **Murshidabad University**, lists `www.msduniv.ac.in` as its website and gives its Berhampore address and registrar contact. Source: https://msduniv.ac.in/Pdf/Admission/Important%20Dates2.pdf.
2. A later Registrar notification hosted at `www.msduniv.ac.in`, dated **19 November 2026**, is headed **Murshidabad Maharaja Krishnath University, Berhampore**; its letterhead repeats `www.msduniv.ac.in`, `registrar@msduniv.ac.in` and the university's Berhampore location. It is a notice for Guest Teacher engagement and is signed/issued by the Registrar's office. Source: https://www.msduniv.ac.in/Notice/b16d99fa83ea42968f193cb2479a6efc.pdf.
3. The current official notice index on `msduniv.ac.in` is indexed under Murshidabad Maharaja Krishnath University and includes institutional notices. Its exact live HTML route could not be independently opened in this inspection; the registrar PDF above is the direct first-party artifact.

Together, the first-party registrar records establish with high confidence that `msduniv.ac.in` is/was used by the Murshidabad University institution, not by MAKAUT. The current institution name used in the November 2026 notice is recorded verbatim; no legal name-change instrument was reviewed.

### 6.3 First-party domain evidence for MAKAUT

- WBSCHE's official directory links MAKAUT separately to `www.makautwb.ac.in`.
- MAKAUT's own homepage identifies the full name **Maulana Abul Kalam Azad University of Technology, West Bengal (formerly West Bengal University of Technology)** and presents its own Vacancies section. Source: https://www.makautwb.ac.in/.
- Its first-party Career at MAKAUT page, https://www.makautwb.ac.in/page.php?id=211, lists institution-specific recruitment notices, including the Training Placement Officer advertisement with a stated last date of 04 December 2026 and a Project Associate-I notice. The TPO date is past as of this recheck; it is cited as domain/issuer identity evidence, not as an open vacancy.

### 6.4 Bounded finding

**HIGH CONFIDENCE — IDENTITY/HOST MISMATCH:** `msduniv.ac.in` is associated by the university's own Registrar records with Murshidabad University / Murshidabad Maharaja Krishnath University, while MAKAUT's official Government directory and first-party recruitment surface use `makautwb.ac.in`. The existing M5-FA-023 attribution of `msduniv.ac.in` to the MAKAUT-named `msduniv-ac-in` authority row is not supportable by the sources reviewed and must not be treated as verified.

**NOT YET RESOLVED:** WBSCHE's current directory links Murshidabad University to `murshidabaduniversity.ac.in`, whereas the Department of Higher Education listing and 19 November 2026 Registrar notification use `msduniv.ac.in`. No official alias notice, domain-transition instrument or verifiable HTTP redirect between these domains was established. The exact P4 route `https://msduniv.ac.in/Results-notice.aspx` is now search-indexed as a **Results Notice** page, with indexed exam-result and marksheet-distribution items, not as a recruitment feed. The exact live page could not be opened for a direct capture; see §6.6 for the bounded index evidence.

### 6.5 Required next B2 actions

1. Preserve the historical M5-FA-023 row and authority JSON exactly as currently recorded until a separately approved, reversible B2 adjudication is written.
2. Establish the formal relationship (current domain, previous domain, alias, or separate site) between `msduniv.ac.in` and `murshidabaduniversity.ac.in` using an official Government/university order, a first-party cross-link/notice, or an independently verifiable redirect/ownership record.
3. Prepare a separate candidate mapping for Murshidabad University's institutional identity and MAKAUT's `makautwb.ac.in` source; do not combine the two universities or silently move the host between rows.
4. Independently capture and classify the exact P4 `Results-notice.aspx` route, with dated source URL and checksum, before assigning a reader profile or asserting ITEMS/EMPTY behavior.
5. Keep P4 family `custom-asp-jsp` as a historical P4 observation only; no live technical family/profile validation has been completed by this addendum.

**No canonical changes:** `public/data/jobs/authorities.json`, `docs/m5/M5_FAMILY_ASSIGNMENTS.csv`, source-family assignments, host profiles and application code are unchanged. B2 remains OPEN; this addendum raises the evidential confidence of Conflict001 but does not close it.


### 6.6 Exact P4 route and alternate notice-surface index check (16 December 2026)

The exact historical P4 URL `https://msduniv.ac.in/Results-notice.aspx` is returned by the search index under the page title **Results Notice**. Its extracted rows include 19 November 2026 UG 1st Semester review-result distribution, 18 November 2026 PG 2nd Semester marksheet distribution, 05 November 2026 PG 2nd Semester results published, 03 November 2026 UG 1st Semester review results, and 12 October 2026 PG 4th Semester review results.

Source: https://msduniv.ac.in/Results-notice.aspx (search-index extraction checked 16 December 2026; direct HTML page open was unavailable).

The separate `https://msduniv.ac.in/General-notice.aspx` page is indexed as **General Notice**. Its extracted recent rows include the 19 November 2026 Walk-in-Interview for Engagement of Guest Teachers, 17 November 2026 selected Guest Teachers lists in several departments, and other October/November 2026 guest-teacher engagement notices.

Source: https://msduniv.ac.in/General-notice.aspx (search-index extraction checked 16 December 2026; direct HTML page open was unavailable).

**Updated route-scope finding:** the P4-assigned `Results-notice.aspx` route is a high-confidence **non-recruitment/results surface** based on its indexed title and sample rows. The separate General Notice page is a candidate mixed-purpose recruitment-bearing surface, but it is not yet directly captured or validated for a reader. This is a source-disposition / route-scope issue separate from authority identity.

**Required next check:** obtain a policy-compliant direct capture of the P4 Results Notice route and the General Notice route with retrieval date, response status and SHA-256; confirm whether the P4 route is a historical stale assignment. Assess General Notice recruitment extraction coverage and pagination separately. Until then, do not set a verified reader profile or claim ITEMS/EMPTY behavior, and do not make canonical changes.

### 6.7 Session503 direct page review and legal-identity evidence (16 December 2026)

#### Legal identity and official website

1. The West Bengal Gazette published West Bengal Act VI of 2026, the Murshidabad University (Amendment) Act, on 01 April 2026. The Act substitutes “Murshidabad Maharaja Krishnanath University, Berhampore” for “Murshidabad University” in the principal Act and states that it comes into force at once. Official source: https://ccmshed.wb.gov.in/act_download_pdf?actName=MURSHIDABAD_UNIVERSITY_AMENDMENT_2026.pdf
2. The Department of Higher Education's current university-campuses directory lists “Murshidabad Maharaja Krishnanath University” and gives https://msduniv.ac.in/ as its website: https://banglaruchchashiksha.wb.gov.in/university_campuses
3. WBSCHE's current state-university directory still presents an entry named “Murshidabad University” with https://www.murshidabaduniversity.ac.in/ and separately lists MAKAUT with https://www.makautwb.ac.in/: https://wbsche.wb.gov.in/universities

**Identity conclusion:** the statutory rename and current Department listing strongly establish that msduniv.ac.in is used by the Murshidabad University institution under its renamed legal identity, not MAKAUT. MAKAUT's Government directory destination remains makautwb.ac.in. The Gazette proves the legal name change, not the transfer or aliasing of web domains. The relationship between msduniv.ac.in and murshidabaduniversity.ac.in remains OPEN; no redirect, domain-transfer record or official alias notice was established.

#### Exact P4 Results Notice route

The exact P4 URL https://msduniv.ac.in/Results-notice.aspx was opened and its rendered content reviewed. The page heading is “Results Notice”; the navigation presents General Notice, Examination Notice, Results Notice, Tender Notice, Govt. Notice, Office Order, Event and Archive as separate surfaces. The displayed entries are results publication, review results and marksheet-distribution items dated October–November 2026.

**Route-scope assessment:** high confidence that the historical P4 Results Notice route is a results/marksheet surface, not a recruitment-listing route. This is a candidate rejection of the old reader assignment, not a reader test or a recorded canonical source-disposition change.

#### Separate General Notice route

The separate URL https://msduniv.ac.in/General-notice.aspx was opened and its rendered content reviewed. It contains a mixed stream of administrative/student notices and recruitment-bearing Guest Teacher items, including selection lists, an interview-schedule corrigendum and a Walk-in Interview for Guest Teacher engagement. The same rendered page includes older entries extending into 2024.

**Route-scope assessment:** General Notice is a mixed-purpose recruitment-bearing candidate surface for a separate reader assessment. No pagination interaction, full listing denominator, ITEMS/EMPTY semantics or reader coverage test was completed.

#### Evidence class and boundaries

These two page findings are **SOURCE REVIEWED** using rendered page retrieval, not raw-byte captures. The retrieval view did not expose HTTP status/headers or original HTML bytes; local raw HTTP retrieval failed because this execution environment could not resolve msduniv.ac.in. No response-body SHA-256, redirect-chain capture, byte-custody manifest or pagination test exists. No checksum is claimed.

The formal M5-FA-023 assignment remains unchanged: source disposition NOT_ASSESSED, profile UNRESOLVED, P4 URL retained, and decision status RECONSTRUCTED_PROFILE_OPEN. The high-confidence source observations must be converted into a dated reversible adjudication before canonical data is changed. Keep the historic P4 family label separate from a measured live reader/platform result.

**Next:** capture both routes with a policy-compliant network-enabled mechanism and body checksums; establish the two Murshidabad domains' legal/technical relationship; then prepare a reversible authority/route decision for M5-FA-023. Continue the other B2 rows. Conflict001 and B2 remain OPEN.


### 6.8 Session504 live-route corroboration and raw-capture boundary (16 December 2026)

The current rendered https://msduniv.ac.in/Results-notice.aspx page is titled Results Notice. Its visible recent entries include UG/PG results publication, review-result distribution and hardcopy marksheet distribution. Its menu separately lists General Notice, Examination Notice, Results Notice, Tender Notice, Government Notice, Office Order, Event and Archive. The exact historical P4 route is therefore a high-confidence results/review/marksheet surface, not a recruitment listing route. This remains SOURCE REVIEWED and does not change the formal M5-FA-023 source disposition.

The rendered https://msduniv.ac.in/General-notice.aspx page is mixed-purpose. Its current table includes the 15 December 2026 Guest Teacher selected list for Geography, Philosophy and Bengali, an 11 December interview-schedule corrigendum and a 9 December Guest Teacher walk-in interview. The linked Registrar PDF https://www.msduniv.ac.in/Notice/34168c8ffa0f4e0ea9a2110f6fbc4437.pdf is dated 15 December 2026 (Ref. MU(R)/21/D/1357/26), headed Murshidabad Maharaja Krishnanath University, Office of the Registrar; it records selected Guest Teachers, interview dates and a seven-working-day reporting instruction. General Notice is a mixed-purpose recruitment-bearing candidate surface, not a validated reader or proof of an open vacancy.

The Department of Higher Education lists the renamed university and msduniv.ac.in: https://banglaruchchashiksha.wb.gov.in/university_campuses. A Registrar notice dated 4 September 2024, hosted on msduniv.ac.in, uses the former name Murshidabad University and identifies msduniv.ac.in as its website: https://msduniv.ac.in/Pdf/Admission/Important%20Dates2.pdf. WBSCHE still lists Murshidabad University with murshidabaduniversity.ac.in and separately lists MAKAUT with makautwb.ac.in: https://wbsche.wb.gov.in/universities. West Bengal Act VI of 2026, published 1 April 2026, makes the statutory rename immediate: https://ccmshed.wb.gov.in/act_download_pdf?actName=MURSHIDABAD_UNIVERSITY_AMENDMENT_2026.pdf.

This supports institutional continuity for msduniv.ac.in but does not prove a transfer, alias, redirect or ownership continuity for murshidabaduniversity.ac.in. No formal domain-transition notice or redirect trace was captured.

Raw robots.txt preflight for both domains failed at DNS resolution (curl exit 6, “Could not resolve host”) before HTTP. No HTTP status, headers, robots body, redirect chain, original response body or SHA-256 is available. This is an environment limitation, not evidence that either origin is down or its robots policy permits/denies access. The legacy-domain rendered retrieval was also unavailable, which is not a server-state conclusion.

Evidence class: SOURCE REVIEWED via rendered pages and an official linked PDF. Not raw capture, reader verification or DEPLOYED VERIFIED.

M5-FA-023 remains unchanged: source_disposition=NOT_ASSESSED; profile=UNRESOLVED; decision=RECONSTRUCTED_PROFILE_OPEN. Do not modify canonical authority, assignment or host-profile data until raw route custody and a dated reversible mapping decision (including reversal path) are recorded. Conflict001 / B2 / CF-M5-07 remain OPEN.

Next: obtain policy-compliant raw captures from a network-enabled approved environment after checking site access policy; establish the two Murshidabad domains' formal relationship; then prepare the reversible M5-FA-023 identity/route adjudication. Keep Results Notice and General Notice separate.


## Session 506 — owner-approved five-URL acquisition attempt (16 December 2026)

The owner approved one free, read-only attempt for exactly the two domains' `/robots.txt`, `msduniv.ac.in/Results-notice.aspx`, `msduniv.ac.in/General-notice.aspx` and `murshidabaduniversity.ac.in/`.

One raw HTTP attempt per URL failed before HTTP with DNS resolution error `[Errno -3] Temporary failure in name resolution`. No status, headers, redirect chain, original body, body length, robots decision or SHA-256 was obtained. No retry, proxy or bypass was attempted.

Rendered retrieval succeeded for Results Notice and General Notice only. Results Notice visible rows concern results/review/marksheets; General Notice contains mixed notices including Guest Teacher interview/selection notices. The two robots files and legacy-domain root were not accessible via rendered retrieval. This is SOURCE REVIEWED route-scope evidence only, not raw capture, parser/reader verification or pagination coverage.

M5-FA-023 remains NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN. The formal technical relationship between `msduniv.ac.in` and `murshidabaduniversity.ac.in` remains unproven. No canonical authority, assignment, family or host-profile change is made. Conflict001 / B2 / CF-M5-07 remain OPEN.

See Session506 report: `docs/project-control/session-reports/SESSION-2026-12-16-506-senior-M5-FA-023-five-URL-read-only-acquisition-attempt.md`. Next: obtain the same exact raw captures in a network-enabled approved environment after policy check and first-party evidence of the domain relationship; then prepare dated reversible adjudication. Do not retry/bypass from this runtime.
