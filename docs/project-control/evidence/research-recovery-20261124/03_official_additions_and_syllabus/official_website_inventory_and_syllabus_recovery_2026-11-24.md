# West Bengal official website inventory: evidence-recovery update

**Research cut-off:** 24 November 2026 (Asia/Kolkata)  
**Scope:** Primary-source discovery and reconciliation against `/var/tmp/apexia_scratch/junior-J-SOURCE-003/public/data/jobs/authorities.json` (268 authority rows). This is research only; no Apexia/project files were changed.

## Executive finding

This pass establishes **25 distinct official website additions outside the 268-row comparison file**:

- **24 district/special-court sites** individually linked from the official eCourts West Bengal selector. The selector reports 25 sites; one, City Civil Court Calcutta, already appears in the 268-row file.
- **1 statutory board site:** West Bengal Khadi & Village Industries Board at `wbkvib.org.in`, whose live site states it is a statutory body established by West Bengal Act XIV of 1959 and an organisation under the state MSME & Textiles department.

For the court batch, the selector’s 25 entries are 25 different site hostnames. Each was checked against all 268 JSON `host` values, normalizing only case and a leading `www.`; 24 were absent. `citycivilcourtcalcutta.dcourts.gov.in` is already in the current file as the active “City Civil Court, Calcutta” authority, so it is excluded from additions. The same exact-host check found `wbkvib.org.in` absent. The official eCourts selector and each live court site establish the site identities; live page inspection was also successful on Birbhum, City Civil Court Calcutta, Purulia, Uttar Dinajpur and Paschim Bardhaman. The court-site list is sourced from the official eCourts directory, not a third-party compilation.

**This is not a complete additions census.** The result is 25 established additions from this pass, not a claim that the full West Bengal inventory is 294, 350, or any other total. The underlying 268 is a row count, not necessarily a normalized distinct-site count; aliases, multi-site authorities, scope edges and other candidate populations still need reconciliation. Additional department, police, university, corporation, municipal and service-portal candidates remain below as leads, not additions.

## Method and decision rules

1. Comparison boundary: all 268 rows in the current `authorities.json`; compare normalized hostname against each row’s `host` (lowercase, remove only leading `www.`). No path-only variants are counted as new sites.
2. Verified addition requires (a) hostname outside that boundary, (b) primary-source official listing or institution-controlled page establishing the entity/site, (c) evidence that the site is a distinct institutional or unit website rather than merely an alias or third-party service, and (d) recorded evidence URL.
3. Leads remain uncounted if the official status, canonical/alias relationship, host comparison, or distinct-site status is unresolved. Search snippets and prior workbooks help discovery but are not by themselves final proof.
4. Syllabus material is recorded as public research evidence only. Hierarchy is represented as published (e.g. subject → semester → unit → topic/subtopic → chapter), not restructured into an Apexia/Milestone 6 schema.

## Verified additions outside the 268 rows

### District judiciary / special courts — 24 additions (25 directory sites)

The official eCourts West Bengal selector states “Total 25 site(s) available for selection (District Courts & Special Courts / Tribunals)” and links all 25 sites. The 25 entries have different hostnames. Twenty-four are absent from all 268 `authorities.json` host fields after the normalization above; City Civil Court Calcutta is already present and is not listed below as an addition.

| # | Official court/site label in eCourts directory | Host | Evidence |
|---:|---|---|---|
| 1 | Bankura | `bankura.dcourts.gov.in` | eCourts selector + live district site |
| 2 | Purba Bardhaman | `purbabardhaman.dcourts.gov.in` | eCourts selector |
| 3 | Birbhum | `birbhum.dcourts.gov.in` | eCourts selector + live district site |
| 4 | Cooch Behar | `coochbehar.dcourts.gov.in` | eCourts selector |
| 5 | Darjeeling | `darjeeling.dcourts.gov.in` | eCourts selector |
| 6 | East Medinipur (site identifies Purba Medinipur) | `purbamedinipur.dcourts.gov.in` | eCourts selector + live district site |
| 7 | Hooghly | `hooghly.dcourts.gov.in` | eCourts selector |
| 8 | Howrah | `howrah.dcourts.gov.in` | eCourts selector |
| 9 | Jalpaiguri | `jalpaiguri.dcourts.gov.in` | eCourts selector |
| 10 | Malda | `malda.dcourts.gov.in` | eCourts selector |
| 11 | Murshidabad | `murshidabad.dcourts.gov.in` | eCourts selector |
| 12 | Nadia | `nadia.dcourts.gov.in` | eCourts selector |
| 13 | North 24 Parganas | `north24parganas.dcourts.gov.in` | eCourts selector |
| 14 | North Dinajpur (Uttar Dinajpur) | `northdinajpur.dcourts.gov.in` | eCourts selector + live district site |
| 15 | Purulia | `purulia.dcourts.gov.in` | eCourts selector + live district site |
| 16 | South 24 Parganas | `south24parganas.dcourts.gov.in` | eCourts selector |
| 17 | South Dinajpur (Dakshin Dinajpur) | `dakshindinajpur.dcourts.gov.in` | eCourts selector |
| 18 | West Medinipur (Paschim Medinipur) | `paschimmedinipur.dcourts.gov.in` | eCourts selector |
| 19 | Kolkata-City Sessions Court | `citysessions.dcourts.gov.in` | eCourts selector |
| 20 | Kolkata-Presidency Small Causes Court | `psccourt.dcourts.gov.in` | eCourts selector |
| 21 | Kalimpong | `kalimpong.dcourts.gov.in` | eCourts selector |
| 22 | Paschim Bardhaman | `paschimbardhaman.dcourts.gov.in` | eCourts selector + live district site |
| 23 | Jhargram | `jhargram.dcourts.gov.in` | eCourts selector |
| 24 | Alipurduar | `alipurduar.dcourts.gov.in` | eCourts selector |

**Primary directory:** [eCourts — West Bengal district-court selector](https://ecourts.gov.in/ecourts2.0/?p=dist_court/wb). It supplies the 25 count and direct links to each listed hostname.  
**Site samples inspected:** [Birbhum](https://birbhum.dcourts.gov.in/) (district court history, judge, notifications, court-specific content), [City Civil Court Calcutta](https://citycivilcourtcalcutta.dcourts.gov.in/) (court history, recruitment, current notices), [Purulia](https://purulia.dcourts.gov.in/) (district judiciary content and services), [Uttar Dinajpur](https://northdinajpur.dcourts.gov.in/) (judgeship content and recruitment), [Paschim Bardhaman](https://paschimbardhaman.dcourts.gov.in/) (district court content and employment notices). These are hosted on distinct site subdomains and present court-specific material. The official selector is the primary evidence for the other 20 URLs and official status.

### Statutory board — 1 site

| Entity | Host | Official-status and distinctness evidence | Comparison |
|---|---|---|---|
| West Bengal Khadi & Village Industries Board | `wbkvib.org.in` | [Board home page](https://www.wbkvib.org.in/khadi/index.html) directly states it is a statutory body established by the Government of West Bengal under Act XIV of 1959 and an organisation under the Department of Micro & Small Scale Enterprises & Textiles, Government of West Bengal. The same page carries board projects, district profiles and board information. | Host absent from all 268 `authorities.json` rows. |

The home page links to `wbkhadi.com` as an e-commerce marketplace; that separate commercial/marketplace host is **not** counted as another Board website on this evidence.

## Official candidate leads — excluded from the 25

These are promising but remain unverified additions until the specific issue shown is resolved. Several are from the prior discovery workbook and recent official-source search results; no uncertain candidate is silently counted.

| Candidate host / entity | Lead evidence already found | Why not counted yet |
|---|---|---|
| `matirkatha.wb.gov.in` — Matir Katha/Agriculture portal | State-government scheme/department pages describe Matir Katha and Agriculture linkage. | Need direct portal evidence and site-vs-service/alias adjudication. |
| `cid.wb.gov.in` — Criminal Investigation Department | Official-source search result identifies CID West Bengal and the host. | Live page fetch failed; direct primary capture and distinctness comparison still needed. |
| `wbmsmet.gov.in` — MSME & Textiles | Official department source result identifies the department. | Direct retrieval failed; page/content and overlap check needed. |
| `shgsewb.gov.in` — Self-Help Group & Self-Employment | A department identity page exists on the state portal. | The department page does not independently prove the candidate host/site. |
| `wbiidc.wb.gov.in` — WBIIDC | Official-source result identifies the corporation; workbook flags ambiguous/blocked. | Need accessible primary corporate page and resolve ambiguity. |
| `wbhdcl.gov.in` — WBHDCL | Official-source result describes it as a wholly state-owned company. | Direct retrieval failed; need current primary evidence. |
| `wbbb.wb.gov.in` — West Bengal Biodiversity Board | Prior workbook lists host but flags blocked. | Need primary live evidence and entity/site confirmation. |
| `wbsldc.in` — State Load Despatch Centre | Prior workbook lists host but flags blocked. | Need current official linkage/primary evidence. |
| `wbtt.wb.gov.in` — West Bengal Taxation Tribunal | Finance Department documents establish the Tribunal, not the candidate website. | No primary evidence yet that this host is the Tribunal’s official site. |
| `castcertificatewb.gov.in` — caste certificate application | State-hosted PDF gives the online portal URL. | Could be a service portal; test accessibility, official branding, and whether in-scope as distinct site. |
| `wbboilers.gov.in`, `wbfactories.gov.in`, `lc.wb.gov.in`, `wbshopsonline.gov.in` | Silpasathi related-links search results surfaced these directorate/service links. | Silpasathi page retrieval failed; direct official-site proof and scope/portal distinction needed. |
| `excise.wb.gov.in` | Official Excise portal search-result extract describes Directorate services. | Host is already present in authorities JSON, so not an addition. |
| `wbuafs.ac.in` | Live university site fetched, with official university history/faculties. | Alias/canonical relationship to `wbuafscl.ac.in` is unresolved; latter was in earlier directory/workbook discovery. Do not double-count until reconciled. |
| `aliah.ac.in` | Live official university home page fetched; states Aliah University is an autonomous university under a West Bengal department. | No final exact alias/institution-row adjudication against all relevant authority records in this pass. |
| `bckv.edu.in`, `ubkv.ac.in`, `nujs.edu`, `wbuhs.ac.in` | Official site or syllabus/recruitment content surfaced through direct fetches/searches. | Need full host/alias reconciliation and institution identity adjudication before counting. |
| West Bengal Police district/commissionerate sites | WB Police official directory search result lists links; samples such as Bankura, Barasat, Darjeeling and Siliguri have official-looking site content. | Row-by-row current-host reconciliation, alias/canonical checks and accessible page capture are incomplete. The central directory’s listing alone is not yet an addition register. |
| Universities, boards, department portals, district/municipal sites | WBSCHE/UGC, state departments, UDMA and district portals surfaced numerous domains and institutional directories. | Candidate lists differ in scope; current 268-row overlap, aliases and official website identity have not been adjudicated comprehensively. |

## Public syllabus evidence recovery register

The following primary-source pages or documents expose syllabus material publicly. They demonstrate recoverable hierarchy at different granularities. This is a sample recovery inventory, **not** a comprehensive syllabus corpus or a count of every syllabus document.

| Issuing body / site | Source (primary) | Recoverable hierarchy and scope evidenced | Notes / next extraction |
|---|---|---|---|
| WBCHSE | [Agriculture syllabus download on official WBCHSE](https://wbchse.wb.gov.in/?jet_download=22878) | Class XI/XII → Semesters I–IV → subject/AGRI → units → topics/subtopics; theory/practical and hours/marks are exposed. Examples include soil profile/soils of India, soil water/moisture conservation, genetics and plant breeding, crop varieties; practical seed-bed, sowing, seed treatment and calculations. | Good high-detail sample; extract each semester and distinguish theory from practical/project work. |
| WBCHSE | [History PDF](https://wbchse.wb.gov.in/wp-content/uploads/2024/04/HIST_PDF.pdf) | Class XI/XII → semesters → unit → topic/subtopic, contact hours and marks. | 2024 document; verify applicable academic year before use. |
| WBCHSE | [Business Studies PDF](https://wbchse.wb.gov.in/wp-content/uploads/2026/07/BSTD.pdf) | Class XI/XII → semester → unit → topics/subtopics; hours/marks. 2026 content includes management, business organisation, services, marketing, consumer protection, finance and trade. | Recent source and clear topic hierarchy. |
| WBCHSE | [Mathematics PDF](https://wbchse.wb.gov.in/wp-content/uploads/2024/03/MATH_FINAL.pdf) | Class XI/XII → semester → unit → numbered topics/subtopics. | Year/context must be preserved. |
| WBCHSE | [Chemistry PDF](https://wbchse.wb.gov.in/wp-content/uploads/2024/03/CHEM_FINAL.pdf) | Class XI/XII → semester → unit → topic/subtopic. | Year/context must be preserved. |
| WBCHSE | [Philosophy PDF](https://wbchse.wb.gov.in/wp-content/uploads/2024/05/PHIL_syll.pdf) | Class XI/XII → semester → unit → topics; includes school/contact-hour and marks fields. | Year/context must be preserved. |
| WBCHSE | [Computer Applications syllabus](https://wbchse.wb.gov.in/?jet_download=37629) | Class XI/XII → semester → course code/theory → units → topic/subtopic; contact hours, theory/practical and assessments are present. | Strong nested topic sample; confirm academic version. |
| WBCHSE | [Revisions notice / affected subjects](https://wbchse.wb.gov.in/?jet_download=37602) | Subject-specific revised portions, semester and unit/topic changes across subjects. | This is a change notice, not a substitute for the full base syllabus. Store as delta evidence. |
| BCKV | [B.Sc. (Hons.) Agriculture 1st semester syllabus PDF](http://bckv.edu.in/images/students/Syllabus-1st-Sem.pdf) | Programme → semester → course code/title/credits → theory/practical topics. | Official university domain. Other semesters/programmes are available in BCKV-hosted search extracts. |
| BCKV | [Undergraduate Agronomy syllabus](https://bckv.edu.in/images/syllabus/Agronomy_ug.pdf) and [Agronomy PG syllabus](https://bckv.edu.in/images/syllabus/Agronomy_pg.pdf) | Programme/level → course code → semester → theory/practical → unit or topic/subtopic. | Broad and detailed hierarchies; preserve version/date. |
| UBKV | [B.Sc. Agriculture programme](https://www.ubkv.ac.in/bsc-agriculture/) and [B.Sc. Horticulture](https://www.ubkv.ac.in/bsc-horticulture/) | Programme → semester → course number/title/credits/department. | Course lists are public. Detailed syllabus documents also surfaced, including horticulture and PG subjects; extract only from official UBKV files. |
| WBUAFS | [Aquatic Animal Health department](https://wbuafs.ac.in/aquatic-animal-health/) and [course-offer directory](https://wbuafs.ac.in/course-offer/) | Faculty/department → UG/PG/doctoral programme → course code/title; some department pages publish UNIT-numbered course topics. | Direct university site evidence; available syllabus depth varies by department. |
| WBUHS | [B.Sc. Medical Microbiology syllabus PDF](https://wbuhs.ac.in/wp-content/uploads/2021/09/Syllabus-for-B.Sc-Medical-Microbiology_after-correction-2.pdf) and [PhD course-work guideline](https://wbuhs.ac.in/phd/phd-course-work-guideline) | Programme/course → paper/course code → topic, numbered subtopic and practical content; some documents include units and hours. | Official source. Search results also surfaced MBBS and hospital-administration syllabi; preserve their dates/status separately. |
| WB State Council of Technical & Vocational Education and Skill Development | [Official syllabus PDF on council domain](https://sctvesd.wb.gov.in/syllabus/syllabus/download_uploaded_pdf/s5/a1d0c6e83f027327d8461063f4ac58a6) | Diploma/branch/semester → course → unit → numbered topic/subtopic; hours/marks and practical/project elements. | Strong primary source. Avoid third-party copies when council-hosted files exist. |
| NUJS | [Undergraduate programme curriculum](https://www.nujs.edu/home/academics/undergraduate-programme5-year-b-a-ll-bhons/) | Programme → year → semester → required/elective/clinic course names; some official regulations add course outline requirements. | Detailed subtopics may require course-specific syllabi/regulations. |
| Aliah University | [Bengali UG syllabus page](https://www.aliah.ac.in/department/cms-page.php?key=bengali&page_key=ug2), [Statistics syllabus PDF](https://aliah.ac.in/upload/media/06-03-24_1709748239.pdf) | Degree/programme → semester → course code → unit/topic/subtopic, objectives and practicals in detailed PDFs. | Numerous departments publish downloadable syllabus files; crawl and inventory by department/programme, retaining session validity. |

### Syllabus extraction quality and caveats

- The most structured, machine-readable syllabus hierarchy in this pass is from WBCHSE PDFs/downloads and the technical-education council’s official PDF system; university sources range from semester course lists to full unit/topic syllabi.
- Do not conflate an **official institution website** with the **officialness/currentness of every linked syllabus file**. Record issuing body, file URL, programme, academic session/effective date, retrieval date, document type, and whether it is a base syllabus or a revision notice.
- The reports above demonstrate subjects, topics, subtopics and in some cases chapters recoverable from public pages; no full statewide syllabus tree has been compiled yet.

## Provenance, source log and known gaps

### Primary sources used in this update

- eCourts selector: `https://ecourts.gov.in/ecourts2.0/?p=dist_court/wb` — fetched page reports 25 sites and supplies all 25 direct links.
- Sample eCourts site pages fetched: Birbhum, City Civil Court Calcutta, Purulia, Uttar Dinajpur and Paschim Bardhaman (URLs above). The pages contain court-specific history/leadership/notices/recruitment and current site navigation.
- WBKVIB: `https://www.wbkvib.org.in/khadi/index.html` — fetched page explicitly states statutory status and department affiliation; contains Board-specific projects, district profiles and board details.
- Syllabus issuing authorities: WBCHSE (`wbchse.wb.gov.in`), BCKV (`bckv.edu.in`), UBKV (`ubkv.ac.in`), WBUAFS (`wbuafs.ac.in`), WBUHS (`wbuhs.ac.in`), WB State Technical/Vocational Council (`sctvesd.wb.gov.in`), NUJS (`nujs.edu`) and Aliah University (`aliah.ac.in`). Links are retained in the syllabus register.
- Comparison source: the 268-row JSON at `/var/tmp/apexia_scratch/junior-J-SOURCE-003/public/data/jobs/authorities.json`. The comparison was a hostname comparison, not a semantic alias graph.

### Limits / unresolved

- The exact-host test detected and excluded one existing court authority (City Civil Court Calcutta); it detects exact hostname overlap only after stripping `www.`. It does not automatically identify brand aliases, redirected domains, multiple URLs for one entity or one hostname serving multiple official units.
- The court list is an official judiciary website population (25 site entries); it does not imply 25 recruiting authorities. Recruitment relevance is a separate downstream decision.
- Prior evidence workbooks have heterogeneous dates/status labels and some blocked/ambiguous cases. They were used for candidate discovery, not added to verified totals unless fresh primary-source proof and comparison were available.
- Direct captures failed for many WB Government, police and department portals during this session. Failed fetches are not negative evidence and not confirmation.
- Syllabus evidence is a starter set of public documents, not exhaustive and not normalized to a production schema.
- No authenticated Google Drive API retrieval is claimed. No project implementation or Apexia modification occurred.

## Recommended next research pass

1. Mine the prior FullWebsiteJobEngine reconciliation workbook sheet-by-sheet, then normalize candidate entity, hostname, aliases, source population, and status.
2. Reconcile all remaining official police, university, corporation, department, district and municipal leads against every current authority row; capture official directory and institution-controlled evidence where accessible.
3. Separate verified official additions, verified aliases, uncertain leads, blocked pages, and out-of-scope service endpoints; retain conflicting official sources verbatim with dates.
4. Expand syllabus extraction from authoritative curriculum catalogs, prioritize complete public subject → unit/topic/subtopic trees, and capture the source PDF/page, academic session, effective date, course codes and page references.
5. Publish a new count only after the row-by-row reconciliation and the site/entity counting rule are documented. Do not use a target count as a stopping criterion.
