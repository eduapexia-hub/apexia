# B2 Conflict 001 — MAKAUT vs Murshidabad University Host Identity

**Severity:** HIGH  
**Status:** EVIDENCE-LEVEL IDENTITY/HOST/ROUTE MISMATCH CONFIRMED; canonical correction pending explicit owner approval  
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


## B2 Session 24 evidence addendum — directory host cross-check

**Disposition:** HIGH-CONFIDENCE MISASSIGNMENT CANDIDATE; canonical change deferred/prohibited in this evidence branch.

The official WBSCHE university directory independently lists:
- **MAKAUT:** `makautwb.ac.in` (https://www.makautwb.ac.in/)
- **Murshidabad University:** `murshidabaduniversity.ac.in` (https://www.murshidabaduniversity.ac.in/)

WBSCHE source: https://wbsche.wb.gov.in/universities (state-university entries and their website links). The current first-party MAKAUT careers page is https://makautwb.ac.in/page.php?id=211 and lists recruitment notices, confirming a distinct MAKAUT employment route.

This directory mapping plus the existing first-party evidence preserved in §3/§4 strengthens the conclusion that `msduniv.ac.in` is not MAKAUT's current official host and is associated with Murshidabad University. Direct current retrieval of the Murshidabad host/PDF failed in this session, so that specific domain lifecycle has not been re-captured independently. The P4 listing path `Results-notice.aspx` is not by itself evidence of a recruitment feed.

### Recommended reversible mapping (evidence decision; no canonical edit)
1. Treat `makautwb.ac.in` as MAKAUT's current official host and `/page.php?id=211` as its verified recruitment/careers route.
2. Treat `murshidabaduniversity.ac.in` as Murshidabad University's directory-listed current host.
3. Keep `msduniv.ac.in` as a Murshidabad University historical/alternate-host candidate, not as MAKAUT. Preserve the old `msduniv-ac.in` canonical row and `M5-FA-023` assignment for provenance until the owner-approved canonical reconciliation stage; do not auto-delete or merge.
4. Re-capture the current Murshidabad site and its recruitment/notice route with a permitted method before finalizing lifecycle and reader disposition.

### Evidence state
- WBSCHE directory host linkage: VERIFIED DIRECTORY EVIDENCE.
- MAKAUT first-party website and careers route: VERIFIED FIRST-PARTY EVIDENCE.
- Murshidabad current official host: DIRECTORY-LINKED; direct fetch failed in this session.
- `msduniv.ac.in` historic/current relationship: HIGH-CONFIDENCE candidate, direct re-capture pending.
- Recruitment route on `msduniv.ac.in/Results-notice.aspx`: UNVERIFIED.
- Canonical JSON/assignment changes: NONE.


## Senior Session 25 — first-party current-host and recruitment-route re-capture (27 November 2026)

**Disposition upgraded:** HIGH-CONFIDENCE IDENTITY/HOST MISMATCH CONFIRMED; canonical correction remains deferred.

### Direct current evidence

- WBSCHE's current state-university directory lists **MAKAUT** with `www.makautwb.ac.in` (line 34) and **Murshidabad University** separately with `www.murshidabaduniversity.ac.in` (line 41): https://wbsche.wb.gov.in/universities.
- The current official page `https://msduniv.ac.in/General-notice.aspx` is titled **Murshidabad Maharaja Krishnath University, Berhampore** and exposes a General Notice list. Its 19 November 2026 entry is a walk-in interview for Guest Teachers; the page also lists selected Guest Teachers. The current site is therefore an official Murshidabad notice/recruitment host, not a MAKAUT host. (Browser capture opened 27 November 2026.)
- A 17 November 2026 registrar notice hosted at `msduniv.ac.in` identifies Murshidabad Maharaja Krishnath University, lists the Berhampore address and `www.msduniv.ac.in`, and reports selected Guest Teachers against recruitment advertisements: https://msduniv.ac.in/Notice/677ea436b4414692a9cccd09dc72be7f.pdf.
- A 30 September 2024 official recruitment notice on the same host identifies Murshidabad University and directs applications to `hrd@msduniv.ac.in`: https://msduniv.ac.in/Pop-up/Applications%20are%20invited%20from%20the%20eligible%20candidates%20for%20the%20post%20of%20Guest%20Teachers%20in%20the%20Department.pdf.
- MAKAUT's current first-party `https://makautwb.ac.in/page.php?id=211` is titled **Career at MAKAUT,WB** and publishes multiple vacancy/recruitment notices, including Training Placement Officer with a 4 December 2026 deadline and Project Associate I; the page identifies the university as Maulana Abul Kalam Azad University of Technology, formerly WBUT.

### Senior identity adjudication

1. `msduniv.ac.in` is a **current official host of Murshidabad Maharaja Krishnath University**, and the General Notice route is a verified recruitment-notice candidate. It is not MAKAUT.
2. MAKAUT's current directory-linked official host is `makautwb.ac.in`; its career route is `/page.php?id=211`.
3. Murshidabad's directory-listed host `murshidabaduniversity.ac.in` and its current notice host `msduniv.ac.in` should both be preserved as distinct source/host observations until redirects/canonical headers and official alias status are captured. Do not prematurely select one host or drop the other.
4. M5-FA-023 currently points to `https://msduniv.ac.in/Results-notice.aspx`. The site's navigation separates **Results Notice** from **General Notice**; the latter contains recruitment notices. Recommend replacing the recruitment route candidate with `https://msduniv.ac.in/General-notice.aspx` while preserving the old P4 route as historical evidence. The `custom-asp-jsp` family observation is not adjudicated by this identity finding.
5. Recommended reversible canonical action: reassign the host-based `msduniv-ac-in` record to Murshidabad University identity (or merge into `murshidabad-university` with `msduniv.ac.in` retained as a host alias), and populate MAKAUT's canonical `makaut` row with `makautwb.ac.in`. Preserve old slugs/assignment history and snapshot all affected rows before change.

### Status and boundary

This is now a **high-confidence identity/host and route adjudication** supported by current first-party pages and the official WBSCHE directory. The earlier Session 24 direct-recapture limitation is superseded by the current-page and PDF evidence above. No canonical JSON, assignment CSV, source family, host profile, reader, application, DB, migration, Cloudflare or production change was applied. Implementation remains deferred to the B2 final canonical-change gate and independent review; reversal path is the snapshot restore described in §5.


## Senior Session 29 — current-source identity and route recheck (2026-11-28)

**Evidence disposition:** identity/host/recruitment-route mismatch CONFIRMED; canonical correction remains pending explicit owner approval.

- WBSCHE separately lists MAKAUT at `makautwb.ac.in` and Murshidabad University at `murshidabaduniversity.ac.in`: https://wbsche.wb.gov.in/universities.
- MAKAUT first-party Career page lists recruitment notices, including a TPO notice with 04-12-2026 deadline: https://makautwb.ac.in/page.php?id=211.
- Murshidabad General Notice page lists a 19-11-2026 Guest Teacher walk-in: https://msduniv.ac.in/General-notice.aspx.
- `msduniv.ac.in` is evidenced as Murshidabad University, not MAKAUT; General Notice is the recruitment-relevant route. The P4 Results Notice path is a separate lane.

Preserve canonical and assignment values until owner approval of a reversible correction. Retain both Murshidabad host observations until alias/redirect evidence exists. No source-family change is implied.


## Senior Session 33 — fresh current notice and dual-directory host evidence (28 November 2026)

**Evidence refinement only; no canonical or assignment change.**

- The West Bengal Higher Education directory lists **Murshidabad Maharaja Krishnanath University** with msduniv.ac.in; the WBSCHE directory separately lists **Murshidabad University** with murshidabaduniversity.ac.in. The directories support the same university identity under the short and formal names but do not establish a redirect or alias relationship between the two hosts.
- The current first-party General Notice route remains https://msduniv.ac.in/General-notice.aspx. Its Registrar-issued notification Ref. MU(R)/21/D/1230/26, dated 19-Nov-2026, is hosted at https://msduniv.ac.in/Notice/b16d99fa83ea42968f193cb2479a6efc.pdf. It names Murshidabad Maharaja Krishnanath University, Berhampore; gives the www.msduniv.ac.in website and Registrar contact; and invites Guest Teachers for Bengali, Sociology and Political Science. Walk-in dates: Sociology 01-Dec-2026, Political Science 30-Nov-2026, Bengali 14-Dec-2026. This is direct, current, first-party identity and recruitment-route evidence.
- The notice is for temporary Guest Teacher engagement, not permanent recruitment. Its existence confirms route ownership and content classification, not any future selection outcome.
- MAKAUT remains separately identified at makautwb.ac.in; no evidence in this Session 33 review links msduniv.ac.in to MAKAUT.

### Updated confidence and unresolved boundary

- msduniv.ac.in as a current Murshidabad University host and General Notice recruitment route: **HIGH confidence**.
- MAKAUT's distinct current host makautwb.ac.in: **HIGH confidence**.
- Relationship between msduniv.ac.in and WBSCHE-listed murshidabaduniversity.ac.in: **UNRESOLVED** (same identity is supported by separate government directory entries; redirect/alias status is not).
- M5-FA-023 canonical/assignment correction remains owner-approval gated. Preserve the original msduniv-ac-in row and P4 assignment as historical evidence; no change to authorities.json, M5_FAMILY_ASSIGNMENTS.csv, host profiles, reader routes or runtime.
