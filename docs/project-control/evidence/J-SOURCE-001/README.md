# J-SOURCE-001 — West Bengal State Departments: official website and recruitment-route discovery

**Task ID:** J-SOURCE-001
**Revision:** 3 — junior resubmission corrected after the second senior review (PR #3, comment `7170111227`)
**Senior adjudication overlay:** 2026-11-26 — accepted for bounded department-source discovery, with two evidence-wording corrections and residual limits recorded below.
**Submitted:** 2026-11-25 (Asia/Kolkata)
**Junior submission status:** SUBMITTED — 2026-11-25. This records the junior's submission state only.  
**Senior disposition:** ACCEPTED WITH QUALIFICATIONS — 2026-11-26. PR #3 is CLOSED / MERGED at `1fdfea7d01810e5997fbd1e62b682f4d7ab80dae`; residual limitations are listed below.
**Deliverable:** `DEPARTMENT_DISCOVERY.csv` (53 rows, 18 columns)

> **What changed in revision 3.**
> 1. **Food Processing Industries and Horticulture is present in the 268-row corpus** as `wbfpih-gov-in` (`Department of Food Processing Industries and Horticulture`, host `wbfpih.gov.in`). Every statement to the contrary is corrected. It is absent from **IGOD** only.
> 2. The A↔B crosswalk is now a **complete 49-row table**. Every one of the 54 B entries occurs exactly once; the 36 exact correspondences are enumerated, not summarised.
> 3. All nine ALIAS classifications were re-examined against first-party evidence: **seven are supported** with an explicit evidence pointer, **two are downgraded to `AMBIGUOUS`** because IGOD supplies no hyperlink at all, and **one is reclassified `EXACT`** because its IGOD host is identical to the corpus host.
> 4. Assembling that evidence exposed **five rows falsely coded `BLOCKED`** (Animal Resources Development, Technical Education, School Education, Science & Technology and Biotechnology, Self Help Group) and **one falsely coded `UNVERIFIED`** (Land and Land Reforms). Usable archived captures exist for all six. All six are recoded and their recruitment content re-read; three of them turn out to carry recruitment findings.
> 5. **Youth Services and Sports was falsely reported as a corpus gap.** The corpus holds it as `wbyouthservices-gov-in`.
> 6. The PR #3 description is rewritten to the current numbers. Stale first-submission counts are removed.

Full change log in §0.

---

## 0. Revision 3 change log

| # | Row / claim | Revision 2 said | Revision 3 says | Evidence that forced the change |
|---:|---|---|---|---|
| 1 | Food Processing Industries and Horticulture | "absent from the 268-row authority corpus" | **present** as `wbfpih-gov-in`; absent from IGOD only | `public/data/jobs/authorities.json` at base `0239c14c`: slug `wbfpih-gov-in`, name "Department of Food Processing Industries and Horticulture", host `wbfpih.gov.in` |
| 2 | A↔B crosswalk | totals only (36 exact not enumerated) | **49-row table**, all 54 B entries used exactly once | §4.1; verified by the validator in §8.3 |
| 3 | Animal Resources Development | `BLOCKED` / `ROLE_UNVERIFIED` | `PARTIALLY_VERIFIED` / `NO_EVIDENCE_IN_REVIEWED_PATHS` | archive `20250423200356` of `darahwb.org`, real department site |
| 4 | Technical Education, Training and Skill Development | `BLOCKED` / `ROLE_UNVERIFIED` | `PARTIALLY_VERIFIED` / `PUBLISHES_RECRUITMENT_NOTICE` | archive `20250502063820` of `www.wbtetsd.gov.in`; "Recruitment" → PBSSD |
| 5 | School Education | `BLOCKED` / `ROLE_UNVERIFIED` | `PARTIALLY_VERIFIED` / `DIRECT_RECRUITMENT` | archive `20250615020827` of `banglarshiksha.gov.in` + notice PDF `job_adv.pdf` |
| 6 | Science and Technology and Biotechnology | `BLOCKED` / `ROLE_UNVERIFIED` | `PARTIALLY_VERIFIED` / `PUBLISHES_RECRUITMENT_NOTICE` | archive `20260820060339` of `dstbt.bangla.gov.in` + JRF/SRF notice PDF |
| 7 | Self Help Group and Self Employment | `BLOCKED` / `ROLE_UNVERIFIED` | `PARTIALLY_VERIFIED` / `NO_EVIDENCE_IN_REVIEWED_PATHS` | archive `20260713023711` of `shgsewb.gov.in`, real department site |
| 8 | Youth Services and Sports | `NO_MATCH` / `BLOCKED` / `ROLE_UNVERIFIED` | `ALIAS` / `PARTIALLY_VERIFIED` / `NO_EVIDENCE_IN_REVIEWED_PATHS` | corpus `wbyouthservices-gov-in`; its archive `20251121065923` is titled "Department of Youth Services & Sports, Govt. of West Bengal" |
| 9 | Land and Land Reforms | `UNVERIFIED` / `ROLE_UNVERIFIED` | `PARTIALLY_VERIFIED` / `NO_EVIDENCE_IN_REVIEWED_PATHS` | root capture is a meta-refresh to `BanglarBhumi/Home.action`, archived `20260831160322` with full content |
| 10 | Housing — evidence description | "Wayback wrapper stub; no page content" | a **migration notice** proving the alias | archive `20260505231138`: "THE HOUSING DEPARTMENT'S WEBSITE HAS BEEN MOVED TO HTTPS://HOUSING.WB.GOV.IN" |
| 11 | Personnel and Administrative Reforms — evidence description and status | `BLOCKED`, "no usable live or archived department content" | `UNVERIFIED`; a **migration notice** proving the alias | archive `20260306165903`: "New Website Link : https://par.wb.gov.in/" |
| 12 | Women and Child Development — evidence description | "no usable live or archived department content" | archive is a **hosting-provider default page** | archive `20240820065010` meta-refreshes to `/cgi-sys/defaultwebpage.cgi` |
| 13 | Public Health Engineering — evidence description | "no usable live or archived department content" | the only capture is an **OpenCMS default template** | archive `20171124103659` |
| 14 | Urban Development & Municipal Affairs | `ALIAS` | `EXACT` | IGOD host `udma.wb.gov.in` **equals** the corpus host `udma.wb.gov.in` |
| 15 | Disaster Management and Civil Defence | `ALIAS` | `AMBIGUOUS` (downgraded) | IGOD entry carries **no hyperlink**, so no host relationship can be established |
| 16 | Planning, Statistics and Programme Monitoring | `ALIAS` | `AMBIGUOUS` (downgraded) | IGOD entry carries **no hyperlink**, so no host relationship can be established |
| 17 | PR #3 description | first-submission SHA and counts | rewritten to the current head and counts | §6, §8 |
| 18 | **Every quoted string re-verified byte-for-byte** | 4 quoted notice titles and 1 quoted route did not match the captures | each quote now reproduces the capture exactly; 5 quotes replaced, 2 withdrawn | re-read of the raw captures: `h_dstbt.html`, `health_career.html`, `ica_notice.html`, `udma_rec.html`, `transport_home.html`, `ceo_home.html` |
| 19 | **Criminal Investigation Department — route** | `https://cid.wb.gov.in/notice` (never captured) | `https://cid.wb.gov.in/` — the homepage NOTICE tab; notice links are `/notice/show/<encrypted-id>` | no `/notice` listing page exists in the capture; the bare URL was an inference, not evidence |
| 20 | **Science and Technology and Biotechnology — route and quotes** | route `dstbt-recruitment/index.php`; quotes "Recruitment Notice : Junior Research Fellow…" and "Advertisement for Recruitment of JRF under TFRA…" | route is the **rendered** marquee link `Project%20Fellow%20recruitment_14.08.2026.pdf`; the two quoted titles and the old route exist **only inside HTML comments** | comment-span analysis of `h_dstbt.html`: those anchors sit inside `<!-- … -->` and never render |
| 21 | **Transport — route and issuer claim** | route was a slug that does not exist; "the detail page is not archived, so the issuer could not be confirmed" | route `https://transport.wb.gov.in/nog/241-ddr-20-wbtidc-2021-22/`; WBTIDCL is named **in the notice text** | archived homepage `20260815170933` prints both the notice text and its URL |
| 22 | **Urban Development & Municipal Affairs — quotes** | quoted text "Application are invited for the posts of (i) Accountant, (ii) Sanitary Inspector …" and a "Namaste" PDF | three exact titles from `/recruitment`; the **Namaste claim is withdrawn** | `/recruitment` archive `20260613001929`; the SUDA PDF fails TLS live and has no archive capture |
| 23 | **School Education — route caveat** | route presented as a live page | recorded as a **document URL**; the homepage anchor is commented out (04.03.2021) | `h_school.html` comment span around the `job_adv.pdf` anchor |
| 24 | **CID current-status wording** | "live recruitment notice board" | archival finding only; current live availability unverified | homepage capture `20260911180444` shows the NOTICE tab and notices dated 2025-09 to 2026-09; live host could not be reached in this review |
| 25 | **S&T&BT issuer attribution** | readable 2023 JRF/SRF notice used to identify issuer for the 2026 Project Fellow link | issuer/employer of the image-only 2026 Project Fellow PDF marked **UNVERIFIED**; the 2023 JRF/SRF notice is explicitly separate and not used to attribute it | 2026 homepage capture `20260820060339` links to image-only PDF; readable JRF/SRF notice is a different 2023 artefact |

---

## 1. What was asked

Reconcile the 53 West Bengal department entries surfaced by IGOD against both WB Government department indexes and the 268-row Apexia authority corpus; for each, follow the linked official website and record any first-party recruitment route.

Bounded research register only. **No** change to the public authority catalogue is authorised.

## 2. Research method and check dates

| Step | Method | Date (IST) |
|---|---|---|
| Directory capture | IGOD page 1 (25 rows) + 6 AJAX pages (`organizations_more/{start}/{limit}`) | 2026-11-25 |
| WB index A | Internet Archive snapshot `20251206130512` | 2026-11-25 |
| WB index B | Internet Archive snapshot `20260820060417` | 2026-11-25 |
| Site capture | Live HTTPS first; archive fallback where the live host was unreachable | 2026-11-25 |
| **Capture-existence audit** | CDX query per BLOCKED host: `…/cdx/search/cdx?url=<host>&output=json&filter=statuscode:200&limit=-2` | 2026-11-25 |
| Notice verification | Exact first-party notice/route pages fetched and read; PDFs converted with `pdftotext` | 2026-11-25 |
| **Quotation audit** | Every string inside quotation marks in the CSV and in this README was matched byte-for-byte against the raw capture; a quote that appears only inside an HTML comment is treated as **not rendered** and is withdrawn | 2026-11-25 |
| Corpus matching | `public/data/jobs/authorities.json` (268 rows) at base `0239c14c`; read from the git object because the current base `7ba45ffb` does not carry the file | 2026-11-25 |

**IGOD pagination is script-driven.** The page renders 25 entries and declares `count=53`, `items_on_first_page=25`, `per_page=5`, `total_pages=6`. The remaining 28 come from `organizations_more/{start}/{limit}` at offsets **25, 30, 35, 40, 45, 50**. Starting at 30 instead of 25 silently yields 48 rows — the count is reproducible only from the declared total.

**Live-reachability constraint.** Hosts on the WB state datacentre ranges `202.61.117.x` and `103.60.135.x` drop the TLS handshake immediately after Client Hello — from this sandbox *and* from the `fetch_page` egress. Port 80 is unreachable. TLS 1.2, TLS 1.3, HTTP/1.1, alternate cipher suites and curves all fail identically; `openssl s_client` receives no handshake at all. This is IP-level filtering, not a certificate fault. S3WaaS hosts (`164.100.52.x`) respond normally.

Where the live host was unreachable the **Internet Archive snapshot of the same official URL** was used. Every such row is `PARTIALLY_VERIFIED` and its exact snapshot URL is preserved in `reviewed_paths`. No access control was bypassed, no form submitted, no credential used.

**New in this revision — the BLOCKED test.** A row may be coded `BLOCKED — no usable archived content` **only if** a CDX query for its host returns no HTTP 200 capture at all, or returns a capture that is a migration notice, a hosting-provider default page, or a vendor template page. Revision 2 asserted "no usable content" for nine hosts; CDX shows that four of them have full department captures. Those four are corrected here.

## 3. Exact official URLs examined

| Source | URL | State |
|---|---|---|
| IGOD — WB Departments | https://igod.gov.in/sg/WB/E003/organizations | LIVE, 53 reproduced |
| IGOD AJAX pages | `…/organizations_more/{25,30,35,40,45,50}/5` | LIVE |
| WB index A | https://wb.gov.in/government-departments.aspx | unreachable live; archive `20251206130512` |
| WB index B | https://wb.gov.in/government-departments-page.aspx | HTTP 500 live; archive `20260820060417` |
| WB portal — department pages (first-party "Know more" links) | `wb.gov.in/departments-*.aspx` | archive `2020-09-21` … `2020-10-28` |
| ARD site | https://darahwb.org/ | archive `20250423200356` |
| BCWD service portal | https://castcertificatewb.gov.in/ | archive `20260812105404` |
| Housing site | http://www.wbhousing.gov.in/ | archive `20260505231138` (migration notice) |
| P&AR site | http://wbpar.gov.in/ | archive `20260306165903` (migration notice) |
| TETSD site | https://www.wbtetsd.gov.in/ | archive `20250502063820` |
| PBSSD recruitment results | https://pbssd.gov.in/result | archive `20260209164608` |
| School Education site | https://banglarshiksha.gov.in/ | archive `20250615020827` |
| School Education notice | https://banglarshiksha.gov.in/readwrite/job_adv.pdf | archive `20240713224055` |
| S&T&BT site | https://dstbt.bangla.gov.in/ | archive `20260820060339` |
| S&T&BT JRF/SRF notice | `…/news_notification/Recruitment_Notice.pdf` | archive `20230325083842` |
| SHG site | https://www.shgsewb.gov.in/ | archive `20260713023711` |
| BanglarBhumi home | https://www.banglarbhumi.gov.in/BanglarBhumi/Home.action | archive `20260831160322` |
| Youth Services site | https://www.wbyouthservices.gov.in/ | archive `20251121065923` |
| WCD site | http://wbcdwdsw.gov.in/ | archive `20240820065010` (hosting default page) |
| PHE site | http://wbphed.gov.in/ | archive `20171124103659` (OpenCMS template) |
| Authority corpus | `public/data/jobs/authorities.json` | 268 rows at base `0239c14c`. **Not present on the current base branch** `7ba45ffb`; read from the git object. |
| Role registers | `docs/f1/conducts_only.csv` (28), `publishes_only.csv` (240) | read at base `0239c14c`, unmodified. **No longer present on the current base branch** `7ba45ffb`, which contains only `docs/project-control/**`. |

## 4. Directory totals

| Directory | Entries |
|---|---:|
| IGOD — West Bengal Departments | **53** |
| WB Government index A | **49** |
| WB Government index B | **54** |

### 4.1 Complete row-level A ↔ B crosswalk (49 rows)

> **Terminology warning.** The word **ALIAS** appears in two unrelated places in this document. In **§4.1** it means a *label variant between the two WB indexes* (9 rows). In **§5.3** it means a *corpus match type* (7 rows). The two sets are different rows and the near-identical counts are a coincidence. Do not read one as the other.

Every A row appears exactly once. Every B row is accounted for exactly once — either as the target of an A row, or as a B-only row. Nothing is double-counted.

**Arithmetic: 49 A rows → 52 B rows (three 1→2 splits add one each) + 2 B-only rows = 54 B rows.**

| Relation | Count | Explanation |
|---|---:|---|
| EXACT | 36 | same portfolio, same label |
| ALIAS (label variant) | 9 | same portfolio, wording variant |
| SPLIT 1-to-2 | 3 | one A entry becomes two B entries |
| LABEL/SCOPE DIFFERENCE | 1 | one entry, differing label and scope |
| **Total A rows** | **49** | |
| B-only | 2 | present in B, absent from A |
| **Total B rows** | **54** | |

| # | WB index A (exact label) | WB index B (exact label) | Relation | Note |
|---:|---|---|---|---|
| 1 | Agriculture | Agriculture | EXACT |  |
| 2 | Agriculture Marketing | Agricultural Marketing | ALIAS | A drops the trailing 'al'; 'Agriculture Marketing' vs 'Agricultural Marketing'. |
| 3 | Animal Resources Development | Animal Resources Development | EXACT |  |
| 4 | Backward Classes Welfare | Backward Classes Welfare | EXACT |  |
| 5 | Consumer Affairs | Consumer Affairs | EXACT |  |
| 6 | Co-operation | Co-operation | EXACT |  |
| 7 | Correctional Administration | Correctional Administration | EXACT |  |
| 8 | Disaster Management and Civil Defence | Disaster Management and Civil Defence | EXACT |  |
| 9 | Environment | Environment | EXACT |  |
| 10 | Finance | Finance | EXACT |  |
| 11 | Fire and Emergency Services | Fire and Emergency Services | EXACT |  |
| 12 | Fisheries | Fisheries | EXACT |  |
| 13 | Food and Supplies | Food and Supplies | EXACT |  |
| 14 | Food Processing Industries and Horticulture | Food Processing Industries and Horticulture | EXACT | Present in both indexes. Absent from IGOD. Already present in the 268-row corpus as wbfpih-gov-in. |
| 15 | Forest | Forests | ALIAS | Singular vs plural. |
| 16 | Health and Family Welfare | Health and Family Welfare | EXACT |  |
| 17 | Higher Education, Science and Technology and Biotechnology | Higher Education + Science and Technology and Biotechnology | SPLIT | One A entry carries two portfolios; B separates them. |
| 18 | Home and Hill Affairs | Home and Hill Affairs | EXACT |  |
| 19 | Housing | Housing | EXACT |  |
| 20 | Information and Cultural Affairs | Information & Cultural Affairs | ALIAS | 'and' vs '&'. |
| 21 | Information Technology & Electronics | Information Technology and Electronics | ALIAS | '&' vs 'and'. |
| 22 | Irrigation and Waterways | Irrigation and Waterways | EXACT |  |
| 23 | Judicial | Judicial | EXACT |  |
| 24 | Labour | Labour | EXACT |  |
| 25 | Land and Land Reforms & Refugee Relief and Rehabilitation | Land and Land Reforms and Refugee Relief and Rehabilitation | ALIAS | '&' vs 'and'. |
| 26 | Industry Commerce and Enterprises | Industry, Commerce and Enterprises | ALIAS | Missing commas in A. |
| 27 | Law | Law | EXACT |  |
| 28 | Mass Education Extension and Library Services | Mass Education Extension and Library Services | EXACT |  |
| 29 | Minorities Affairs and Madrasah Education | Minority Affairs and Madrasah Education | ALIAS | 'Minorities' vs 'Minority'. |
| 30 | North Bengal Development | North Bengal Development | EXACT |  |
| 31 | Panchayat and Rural Development | Panchayats and Rural Development | ALIAS | 'Panchayat' vs 'Panchayats'. |
| 32 | Parliamentary Affairs | Parliamentary Affairs | EXACT |  |
| 33 | Paschimanchal Unnayan Affairs | Paschimanchal Unnayan Affairs | EXACT |  |
| 34 | Personnel and Administrative Reforms and e-Governance | Personnel and Administrative Reforms | LABEL/SCOPE DIFFERENCE | Same single department. A appends 'and e-Governance'; B does not. One A row maps to one B row - NOT a split. |
| 35 | Planning, Statistics & Programme Monitoring | Planning and Statistics + Programme Monitoring | SPLIT | One A entry carries two portfolios; B separates them. |
| 36 | Power and Non-Conventional Energy Sources | Power + Non-Conventional and Renewable Energy Sources | SPLIT | One A entry carries two portfolios; B separates them. |
| 37 | Public Health Engineering | Public Health Engineering | EXACT |  |
| 38 | Public Works | Public Works | EXACT |  |
| 39 | School Education | School Education | EXACT |  |
| 40 | Self Help Group and Self Employment | Self Help Group and Self Employment | EXACT |  |
| 41 | Sundarban Affairs | Sundarban Affairs | EXACT |  |
| 42 | Technical Education, Training & Skill Development | Technical Education, Training & Skill Development | EXACT |  |
| 43 | Tourism | Tourism | EXACT |  |
| 44 | Transport | Transport | EXACT |  |
| 45 | Tribal Development | Tribal Development | EXACT |  |
| 46 | Urban Development and Municipal Affairs | Urban Development and Municipal Affairs | EXACT |  |
| 47 | Water Investigation and Development | Water resources Investigation and Development | ALIAS | 'Water' vs 'Water resources'. |
| 48 | Women and Child Development and Social Welfare | Women and Child Development and Social Welfare | EXACT |  |
| 49 | Youth Services and Sports | Youth Services and Sports | EXACT |  |

#### The three genuine portfolio splits (do not force one-to-one)

| WB index A (1 row) | WB index B (2 rows) |
|---|---|
| Higher Education, Science and Technology and Biotechnology | Higher Education · Science and Technology and Biotechnology |
| Planning, Statistics & Programme Monitoring | Planning and Statistics · Programme Monitoring |
| Power and Non-Conventional Energy Sources | Power · Non-Conventional and Renewable Energy Sources |

#### The label/scope difference (not a split)

| WB index A | WB index B | Nature |
|---|---|---|
| Personnel and Administrative Reforms **and e-Governance** | Personnel and Administrative Reforms | Same single department. A appends "and e-Governance" to the name; B does not. One A row maps to one B row — this is a naming/scope difference, **not** a portfolio split. |

#### B-only entries (2)

- Micro, Small and Medium Enterprises and Textiles
- Public Enterprises and Industrial Reconstruction

#### A-only entries (0)

All 49 A rows have a B counterpart.

### 4.2 Food Processing Industries and Horticulture — corrected

**This body is already in the 268-row Apexia authority corpus.** At the assigned base `0239c14c597f840345b99c860277a2b4395ecb97` the corpus contains:

| Slug | Name | Host |
|---|---|---|
| `wbfpih-gov-in` | Department of Food Processing Industries and Horticulture | wbfpih.gov.in |

The correct three-part distinction is:

- **Present in both WB indexes** (index A row 14, index B row 14 — an exact match).
- **Absent from IGOD.** IGOD's 53 entries do not include it.
- **Already present in the 268-row authority corpus.** It is **not** a corpus gap and must not be recommended for addition.

### 4.3 IGOD against the two WB indexes

**Present in all three as a single same-scope entry:** 44 of 53 IGOD entries.

**IGOD entries with no counterpart in either WB index (3):**
- Chief Electoral Officer — a constitutional office, not a department
- Criminal Investigation Department
- Excise Directorate

**IGOD entries missing from A but present in B (5):**
- Banglar Uchchashiksha, Higher Education Department
- Micro, Small & Medium Enterprises and Textiles
- Personnel and Administrative Reforms
- Public Enterprises and Industrial Reconstruction
- Science and Technology and Biotechnology

**IGOD entry present in A but split across two B rows (1):**
Planning, Statistics and Programme Monitoring — A has the combined form; B splits it into Planning and Statistics + Programme Monitoring. It is counted here, not among the 44, because no single B entry carries the same scope.

### 4.4 IGOD directory-quality defects

- **2 entries carry no hyperlink at all:** Disaster Management and Civil Defence; Planning, Statistics and Programme Monitoring. Both are recorded `AMBIGUOUS` — a match type, not a host claim.
- **5 entries link to a `wb.gov.in/departments-details.aspx?id=…` portal description page**, not to a department website: Correctional Administration (Jails), Environment, Judicial, Law, Paschimanchal Unnayan Affairs. Recorded `AMBIGUOUS` — the host match is to the portal row, not the department.
- **4 cross-listed non-WB items** appear in the page body but are *not* part of the 53 (sidebar "In Focus"): HUNAR Punjab, Odisha OTIIMS, Unified eLearning Management System (Kerala), LBS Centre for Science and Technology (Thiruvananthapuram).

## 5. Authority corpus matching — corrected

Matched against `public/data/jobs/authorities.json` (268 rows) **at the assigned base `0239c14c597f840345b99c860277a2b4395ecb97`**, exactly as the review specifies. The current base branch `7ba45ffb` no longer carries that file, so §8.4 reads it from the git object rather than from the working tree.

| Match type | Count | Meaning |
|---|---:|---|
| EXACT | 35 | IGOD's own linked host equals the corpus host, **or** identity is confirmed first-party |
| ALIAS | 7 | a different IGOD host, **proven first-party** to belong to the same department as the corpus row |
| AMBIGUOUS | 7 | IGOD gives no department-level host that can be tied to the record (portal page or no hyperlink) |
| NO_MATCH | 4 | absent from the 268-row corpus |
| **Total** | **53** | |

**Classification rule used in this revision (stated so it can be audited):**

- **EXACT** — the IGOD entry's own linked host equals the corpus host, or the IGOD entry names an office whose identity at the corpus host is confirmed by a live first-party source.
- **ALIAS** — the IGOD entry links a host that differs from the corpus host, **and** a first-party source (that host's own archived page, a migration notice on it, or the WB Government portal) proves the host belongs to the department the corpus record represents.
- **AMBIGUOUS** — IGOD supplies no department-level host (a portal-description page, or no hyperlink at all), so no host relationship can be established and none is asserted.
- **NO_MATCH** — no corpus record exists for the department.

### 5.1 Chief Electoral Officer — correction retained

The corpus at the assigned base contains:

| Slug | Name | Host |
|---|---|---|
| `wbceo-in` | Chief Electoral Officer, West Bengal | wbceo.in |
| `ceowestbengal-wb-gov-in` | Chief Electoral Officer, West Bengal — application portal | ceowestbengal.wb.gov.in |

The same office is visible at `https://ceowestbengal.wb.gov.in/` and `https://wbceo.in/WB-CEO/`.

The IGOD-listed host `ceowestbengal.nic.in` being moved or unresolved **does not make the authority absent**. Classified `EXACT` by identity to `wbceo-in`. The stale host is recorded separately as a link issue.

### 5.2 The 4 genuine gaps in the authority corpus

| IGOD department | Official site | Note |
|---|---|---|
| Agriculture Department | matirkatha.wb.gov.in | Not in corpus. Corpus holds `wbagrimarketingboard-gov-in` — the Agricultural Marketing Board, a different body. |
| Criminal Investigation Department | cid.wb.gov.in | Not in corpus. The 2026-09-11 archived homepage shows a NOTICE tab with recruitment-related notices dated 2025-09 to 2026-09; current live availability is unverified — high-value gap. |
| Micro, Small & Medium Enterprises and Textiles | wbmsmet.gov.in | Not in corpus. Corpus holds `msme-gov-in` (Ministry of MSME, **Government of India**) and `textilesdirectorate-wb-gov-in` (a directorate under the Department) — neither is the Department. |
| Self Help Group and Self Employment | shgsewb.gov.in | Not in corpus. Corpus holds `shg-wbscl-in` (Self-Help Group / Swanirbhar, **WBSCL**), a corporation and not the Department. |

### 5.3 The 7 alias matches — each with first-party evidence

A matching slug alone was **not** accepted as proof. Each row below carries the first-party artefact that establishes the association.

| IGOD department | Corpus slug | Corpus host | First-party evidence establishing the relationship |
|---|---|---|---|
| Animal Resources Development | `ard-wb-gov-in` | ard.wb.gov.in | Archive `20250423200356` of the **IGOD host** `darahwb.org` is titled **"Welcome to the Official Website of Animal Resources and Animal Health, Govt. Of West Bengal"** — the department's own site. |
| Backward Classes Welfare | `anagrasarkalyan-gov-in` | anagrasarkalyan.gov.in | Archive `20260812105404` of the **IGOD host** `castcertificatewb.gov.in` is titled **"Backward Classes Welfare Department ,WB"** and describes OSCAR (Online Submission of Caste-Certificate Application Request), Government of West Bengal — a department-run service portal. |
| Housing | `housing-wb-gov-in` | housing.wb.gov.in | **Migration notice on the IGOD host** (archive `20260505231138`): "THE HOUSING DEPARTMENT'S WEBSITE HAS BEEN MOVED TO HTTPS://HOUSING.WB.GOV.IN". |
| Minorities Affairs and Madrasah Education | `wbminorityaffairs-in` | wbminorityaffairs.in | **WB Government portal** page for the department (archive `20200924104945`) carries a "Know more" link to `http://wbminorityaffairs.gov.in/` — first-party confirmation that this host is the department's site. The corpus record uses the `.in` domain for the same department. |
| Personnel and Administrative Reforms | `par-wb-gov-in` | par.wb.gov.in | **Migration notice on the IGOD host** (archive `20260306165903`): "New Website Link : https://par.wb.gov.in/ Click Here OR Automatic New Website Transfer…". |
| Technical Education, Training and Skill Development | `tetsd-wb-gov-in` | tetsd.wb.gov.in | Archive `20250502063820` of the **IGOD host** `www.wbtetsd.gov.in` is titled **"Welcome to Department of Technical Education Training and Skill Development"**. |
| Youth Services and Sports | `wbyouthservices-gov-in` | wbyouthservices.gov.in | Archive `20251121065923` of the **corpus host** is titled **"Department of Youth Services & Sports, Govt. of West Bengal"**; the IGOD host's capture `20260510084406` is a migration notice to `sportsandyouth.wb.gov.in`, proving the IGOD link is a stale domain of the same department. |

### 5.4 Two aliases downgraded to `AMBIGUOUS`

| IGOD department | Candidate slug | Why downgraded |
|---|---|---|
| Disaster Management and Civil Defence | `wbdmd-gov-in` | **IGOD provides no hyperlink at all.** There is no host on the IGOD side, so no host-level alias can be established and none is asserted. The corpus host `wbdmd.gov.in` is independently confirmed by its own archived page (`20180924141943`, title "West Bengal Disaster Management Department") — the uncertainty is in the IGOD entry, not in the corpus record. |
| Planning, Statistics and Programme Monitoring | `wbpspm-gov-in` | **IGOD provides no hyperlink at all.** Same reasoning. The corpus host `wbpspm.gov.in` is independently confirmed by its own archived page (`20240527022104`, title "Department of Planning, Statistics and Programme Monitoring"). |

### 5.5 Urban Development & Municipal Affairs reclassified `EXACT`

Revision 2 called this an alias. It is not: the IGOD host **`udma.wb.gov.in` is identical** to the corpus host `udma.wb.gov.in`. It is a host match, so it is `EXACT`. This raises `EXACT` by one and lowers `ALIAS` by one; it is a correction, not a downgrade.

## 6. Recruitment roles — corrected

| Role | Count |
|---|---:|
| NO_EVIDENCE_IN_REVIEWED_PATHS | 30 |
| ROLE_UNVERIFIED | 15 |
| PUBLISHES_RECRUITMENT_NOTICE | 5 |
| DIRECT_RECRUITMENT | 3 |
| **CONDUCTS_COMPETITIVE_EXAM** | **0** |
| APPLICATION_HOST_ONLY | 0 |
| **Total** | **53** |

### 6.1 The eight retained recruitment findings — issuer, route, date, excerpt

Only these eight are supported by evidence at notice level.

| Department | Role | Issuing / employing entity | Exact first-party route | Date |
|---|---|---|---|---|
| **Criminal Investigation Department** | DIRECT_RECRUITMENT | CID West Bengal itself | `https://cid.wb.gov.in/` — the homepage **NOTICE** tab; each notice links to `/notice/show/<encrypted-id>`. No standalone `/notice` listing page was captured, so that URL is **not** asserted. | archived homepage `20260911180444`; the listed notices carry 2025-09 → 2026-09 dates |
| **Information and Cultural Affairs** | DIRECT_RECRUITMENT | I & CA Deptt. — the notice text names itself as employer | `https://icad.wb.gov.in/notice.php` | 08-05-2025; 28-10-2024; 24-11-2024 |
| **School Education** | DIRECT_RECRUITMENT | **School Education Department itself** — the notice names the Department as the requiring entity and applications go to departmental e-mail | `https://banglarshiksha.gov.in/readwrite/job_adv.pdf` | notice captured 2024-07-13 (undated in the document) |
| **Health and Family Welfare** | PUBLISHES_RECRUITMENT_NOTICE | **Multiple**: WB Health Recruitment Board (`wbhrb.in`), NHM, CMOH offices, SPMU/DPMU, medical colleges | `https://www.wbhealth.gov.in/pages/career` | page captured 2023-08-30 |
| **Urban Development & Municipal Affairs** | PUBLISHES_RECRUITMENT_NOTICE | **Municipalities** (Champdany, Kalna, Suri, Ghatal, Garulia, Santipur, Dhuliyan among ~74 named) and SUDA | `https://udma.wb.gov.in/recruitment` | notices dated 2016 → 2026 on the page |
| **Transport** | PUBLISHES_RECRUITMENT_NOTICE | **WBTIDCL** — named in the notice text as the engaging body | `https://transport.wb.gov.in/nog/241-ddr-20-wbtidc-2021-22/` | notice dated 15-07-2021; closed 30-07-2021 |
| **Technical Education, Training and Skill Development** | PUBLISHES_RECRUITMENT_NOTICE | **PBSSD** (Paschim Banga Society for Skill Development), a society under the Department | `https://www.pbssd.gov.in/result` | page captured 2026-02-09 |
| **Science and Technology and Biotechnology** | PUBLISHES_RECRUITMENT_NOTICE | Department homepage publishes the recruitment-labelled link; **issuer/employer of the 2026 Project Fellow PDF is unverified** because the PDF is image-only | `https://dstbt.bangla.gov.in/news_notification/Project%20Fellow%20recruitment_14.08.2026.pdf` | marquee notice, last date of submission 07-09-2026 |

**Supporting page text:**

- **CID** — "Interview Schedule for the Recruitment of Karmabandhu in CID West Bengal"; "List of selected and reserved candidates for the recruitment"; "List of Successful candidates - selected for appointment". All three are rendered on the archived homepage NOTICE tab. The notices link to `/notice/show/<encrypted-id>`; a bare `/notice` listing page was **not** captured and is therefore not asserted as the route.
- **I&CA** — "Walk-in-interview for the post of Advisor ( Public Relations & Media initiatives) **under I & CA Deptt.**" (08-05-2025, PDF `…/uploads/notice/2421687545231746773287.pdf`); "Notice for recruitment of retired government drivers" (28-10-2024 and 24-11-2024). The space after the opening parenthesis is present in the source.
- **School Education** — "**There is an urgent requirement of software professionals in various eGovernance projects of School Education Department**": Software Developer (Mobile App), Senior Software Developer (PHP), Software Developer (PHP); contractual; "Interested candidates may send the CV in the email id egov.sedwb@gmail.com within 7 days from the date of publishing". A second notice (`Manpower-Advt-Notice-2.pdf`) is the same recruitment addressed to `udisewb@gmail.com`. **Caveat recorded:** the anchor to that PDF on the archived homepage is wrapped in an HTML comment dated 04.03.2021, so it is recorded as a document URL, not as a standing recruitment page.
- **Health** — the career page section is titled "Recruitment for various posts under NHM" and lists "Recruitment Notice for the position of Engineer-In-Charge"; the homepage lists "Recruitment Notification for contractual staff of SPMU & DPMU" and links to the **Health Recruitment Board** (`wbhrb.in`) and an "Online Recruitment" portal (`hr.wbhealth.gov.in`).
- **UDMA** — "Advertisement for Recruitment for the post of Accountant."; "Engagement of one Sanitary Inspector under Raghunathpur Municipality on contrac basis."; "Application are invited from the eligible candidates for engagement of Accountant, Dealing Assistant - cum Data Entry Operator and Community Organizer?under NULM?in?Champdany Municipality, Hooghly on contract basis." The page names Kalna, Suri, Ghatal, Garulia, Santipur and Dhuliyan Municipalities among ~74. A further SUDA recruitment PDF linked from the homepage on `wburbanservices.gov.in` could **not** be retrieved — live TLS is blocked from this sandbox and there is no archive capture — so no conclusion is drawn from it and it is **not** cited.
- **Transport** — homepage carries "Notice inviting applications for contractual engagement in different posts/positions under WBTIDCL. No.241/DDR-20/WBTIDC/2021-22 Date - 15-07-2021", with applications "within 5 p.m of 30.07.2021", and prints the notice URL `https://transport.wb.gov.in/nog/241-ddr-20-wbtidc-2021-22/`. **WBTIDCL is named in the notice text itself**, so the issuer is evidenced from the capture, not inferred.
- **TETSD** — the homepage header carries a "Recruitment" link to `https://www.pbssd.gov.in/result`. That page is titled "Result | Paschim Banga Society for Skill Development" and lists "Recruitment Advertisement for engagement of trade apprentice in Government Polytechnics/ ITIs and offices under DIT/DTET in West Bengal" and merit lists for Borough Level Staff and State Project Manager posts.
- **S&T&BT** — the **only recruitment link rendered** on the archived homepage is "Recruitment of Research Fellow in the RGA and RFA scheme.(Last date of Submission: 07.09.2026)" → `news_notification/Project Fellow recruitment_14.08.2026.pdf`, an **image-only scan with no text layer**. This rendered recruitment-labelled link supports `PUBLISHES_RECRUITMENT_NOTICE`, but the **issuer/employer of this 2026 Project Fellow notice is not established** from the scan. A separate JRF/SRF notice at `news_notification/Recruitment_Notice.pdf` (archived 2023-03-25) names the West Bengal State Council of Science and Technology / DSTBT Geoinformatics and Remote Sensing Cell for externally sponsored projects; it is a different notice and cannot be used to attribute the 2026 Project Fellow notice. **The link `dstbt-recruitment/index.php` and two further notice titles appear only inside HTML comments** on that page; they are quoted nowhere in this revision.

**Trap recorded, not fallen into:** School Education's `/Frontend/career/` link is labelled **"Career Portal"** but is **student career guidance** ("Understand Self and your Career Path… Career guidance and counselling solutions for students of classes VIII to XII"), **not** staff recruitment. It is deliberately **not** recorded as a recruitment route. The recruitment route is the departmental notice PDF.

### 6.2 Claims withdrawn, downgraded or newly established

| Department | Previous | Corrected | Reason |
|---|---|---|---|
| **Mass Education Extension and Library Services** | PUBLISHES_RECRUITMENT_NOTICE | **NO_EVIDENCE_IN_REVIEWED_PATHS** | Its Advertisements page lists an **Adult Literacy Programme**, a **State Level Essay Competition** and the **SAHANUBHUTI Scholarship** — programme and scholarship notices, **not staff recruitment**. An Advertisements section alone does not establish a recruitment role. |
| **Transport** | DIRECT_RECRUITMENT | **PUBLISHES_RECRUITMENT_NOTICE** | The notice is issued by **WBTIDCL**, a separate corporation under the Department, and closed on 30 July 2021. Not Department recruitment. |
| **Panchayat and Rural Development** | DIRECT_RECRUITMENT | **ROLE_UNVERIFIED** | The "Recruitment" link resolves to `wbprd.wb.gov.in/ProtectedPage/Recruitment.aspx`, which is **login-protected**; "Registration in Panchayat Recruitment Portal" resolves to `wbprms.in/authentication/login`, also login-protected. No issuer or employer can be established from public pages. **WBSRLM is a society under the Department** and must not be conflated with it. |
| **Health and Family Welfare** | DIRECT_RECRUITMENT | **PUBLISHES_RECRUITMENT_NOTICE** | Employer varies per notice (WBHRB, NHM, CMOH, SPMU/DPMU, medical colleges). The Department is not uniformly the employer. |
| **Urban Development & Municipal Affairs** | DIRECT_RECRUITMENT | **PUBLISHES_RECRUITMENT_NOTICE** | The notices are issued **by municipalities**; UDMA aggregates and publishes them. |
| **Science and Technology and Biotechnology** | (not previously assessed — coded `BLOCKED`) | **PUBLISHES_RECRUITMENT_NOTICE** | The JRF/SRF notice is issued by the WB State Council of Science and Technology / DSTBT cell for externally sponsored projects; the Department publishes, it is not the employer. |
| **Technical Education, Training and Skill Development** | (not previously assessed — coded `BLOCKED`) | **PUBLISHES_RECRUITMENT_NOTICE** | The Department links to **PBSSD's** recruitment results; PBSSD, a society under the Department, is the employer. |

### 6.3 Evidence status totals

| Evidence status | Count | Rows |
|---|---:|---|
| PARTIALLY_VERIFIED | 37 | archive or live capture reviewed; every snapshot URL and date is in `reviewed_paths` |
| BLOCKED | 10 | see §7.1 |
| UNVERIFIED | 3 | Housing · Personnel and Administrative Reforms (migration notices only) · CEO ("Site Moved") |
| VERIFIED | 2 | Mass Education Extension and Library Services · Sundarban Affairs |
| CONTRADICTED | 1 | Minorities Affairs (compromised 2024 capture) |
| **Total** | **53** | |

### 6.4 Zero CONDUCTS_COMPETITIVE_EXAM

**No department page reviewed carries first-party evidence that the department itself conducts a competitive examination.** Recruitment is done by separate bodies — which is exactly why authority, website and exam route must remain separate records.

## 7. Inaccessible, unverified and disputed cases — reconciled to the CSV

### 7.1 The 10 BLOCKED rows, by exact cause

| Cause | Count | Rows |
|---|---:|---|
| No usable live or archived department content | **3** | Finance · Public Health Engineering · Women and Child Development |
| IGOD links a WB portal-description page, not a department website | **5** | Correctional Administration (Jails) · Environment · Judicial · Law · Paschimanchal Unnayan Affairs |
| Directory entry carries no hyperlink | **2** | Disaster Management and Civil Defence · Planning, Statistics and Programme Monitoring |
| **Total BLOCKED** | **10** | |

**These are NOT all TLS failures, and they are not all "no archive".** What the three "no usable content" captures actually are:

| Department | What CDX returns for the host |
|---|---|
| Finance | **no HTTP 200 capture at all** |
| Public Health Engineering | an **OpenCMS default template page** (`20171124103659`) — vendor demo text, no department content |
| Women and Child Development | a meta-refresh to **`/cgi-sys/defaultwebpage.cgi`** (`20240820065010`) — a hosting-provider default page |

**The 5 portal-description links:** all `wb.gov.in/departments-details.aspx?id=…`. Wayback has no snapshot for query-string URLs, so these are permanently unresolvable per-department.

**The 2 with no hyperlink:** Disaster Management and Civil Defence · Planning, Statistics and Programme Monitoring.

### 7.2 Kept separate from the 10 (not BLOCKED)

| Case | Rows | Status | Why separate |
|---|---|---:|---|
| Migration notice only | 2 | `UNVERIFIED` | Housing (`wbhousing.gov.in`) — archive `20260505231138` moves to `housing.wb.gov.in`. Personnel and Administrative Reforms (`wbpar.gov.in`) — archive `20260306165903` moves to `par.wb.gov.in`. Neither capture contains department content. |
| "Site Moved" archive | 1 | `UNVERIFIED` | `ceowestbengal.nic.in` archived page is titled "Site Moved"; no department page was reviewed. This is a stale/moved link, not a corpus gap. |

### 7.3 Blocked means role unverified, not "no recruitment"

The 10 BLOCKED rows, the two migration-notice rows (Housing, P&AR) and the CEO "Site Moved" row (13), plus 2 rows whose recruitment route could not be attributed to an employer — Panchayat and Rural Development (login-protected route) and Minorities Affairs (compromised capture) — are coded **`ROLE_UNVERIFIED`. Total `ROLE_UNVERIFIED` = 15.**

`NO_EVIDENCE_IN_REVIEWED_PATHS` is used only where a real department page **was** reviewed and no recruitment surface was found — 30 rows. This includes Agriculture (archived "Matir Katha", `2026-06-09`), Animal Resources Development, Self Help Group, Land and Land Reforms and Youth Services, all of whose archived pages were genuinely read. It never means "this department does not recruit".

### 7.4 Minorities Affairs — time-bounded security finding

An Internet Archive capture **dated 2024-06-09** of `wbminorityaffairs.gov.in` contains injected gambling text ("AHTOTO : Keluaran Macau, Data Macau, Result Toto Macau, Live Draw").

**The current live status of the site and any remediation have NOT been verified.** This revision does not assert that the live site is currently serving spam — only that a 2024 archive capture contains it. No recruitment conclusion can be drawn from that capture. Recorded `CONTRADICTED`.

### 7.5 Conflicts between official sources

- The two WB indexes disagree on **49 vs 54** entries and on four groupings (§4.1). Index B is the newer capture and the more granular split; neither is "more correct" on its face.
- IGOD declares 53 but its own pagination arithmetic can only surface 48; the count is reproducible only via the correct AJAX offsets.
- 5 IGOD entries point at portal pages rather than department websites, and 2 carry no hyperlink at all.
- `ceowestbengal.nic.in` is stale; the office currently resolves at `wbceo.in` and `ceowestbengal.wb.gov.in`.
- `wbsportsandyouth.gov.in` is stale; it serves a migration notice to `sportsandyouth.wb.gov.in`.
- `wbhousing.gov.in` and `wbpar.gov.in` are stale; both serve migration notices to the `wb.gov.in` domains held in the corpus.
- `wbphed.gov.in`'s only capture is a vendor template; the department's real site is not evidenced either live or archived.

## 8. Validation — reproducible

**Validator path:** `docs/project-control/evidence/J-SOURCE-001/README.md` §8 (this section). The validators are **not** a fourth file — the task allowlist permits only the CSV, this README and the task-status fields, so every command is reproduced here and is self-contained. §8.1–§8.3 need only the CSV and this README; §8.4 also needs `git`, because the corpus file exists only in the history of the assigned base.

### 8.1 Self-contained CSV validator (no repo files other than the CSV)

```bash
python3 - <<'PY'
import csv, collections
P="docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY.csv"
H=["directory_source","directory_category","directory_entry_name","directory_entry_url",
   "listed_official_site_url","observed_canonical_url","observed_host","authority_slug_match",
   "match_type","official_recruitment_route_url","observed_role","evidence_status",
   "evidence_capture_date","evidence_page_or_section","evidence_excerpt","reviewed_paths",
   "unresolved_issue","reviewer_notes"]
MT={"EXACT","ALIAS","POSSIBLE","NO_MATCH","AMBIGUOUS"}
RL={"CONDUCTS_COMPETITIVE_EXAM","DIRECT_RECRUITMENT","PUBLISHES_RECRUITMENT_NOTICE",
    "APPLICATION_HOST_ONLY","NO_EVIDENCE_IN_REVIEWED_PATHS","ROLE_UNVERIFIED"}
ST={"VERIFIED","PARTIALLY_VERIFIED","UNVERIFIED","CONTRADICTED","BLOCKED","NOT_APPLICABLE"}
raw=list(csv.reader(open(P,newline="",encoding="utf-8")))
hdr,data=raw[0],raw[1:]
ok=True
def chk(c,m):
    global ok
    print(("PASS  " if c else "FAIL  ")+m); ok = ok and c
chk(hdr==H, "header exactly matches the 18-column schema")
chk(all(len(r)==18 for r in data), "every row has exactly 18 columns")
chk(len(data)==53, f"row count = 53 (got {len(data)})")
chk(len(set(map(tuple,data)))==len(data), "no duplicate identical rows")
chk(len({r[2] for r in data})==53, "one row per IGOD entry (53 unique names)")
chk(all(r[8] in MT for r in data), "match_type values all in allowed set")
chk(all(r[10] in RL for r in data), "observed_role values all in allowed set")
chk(all(r[11] in ST for r in data), "evidence_status values all in allowed set")
chk(all(r[12] for r in data), "capture date present on every row")
chk(all(r[2].strip() for r in data), "entry name never blank")
chk(not any("web.archive.org" in r[5] for r in data),
    "observed_canonical_url contains no Wayback replay URL")
chk(not any(r[9] and r[10] not in ("DIRECT_RECRUITMENT","PUBLISHES_RECRUITMENT_NOTICE")
        for r in data), "no recruitment route on a row without a recruitment role")
chk(not any(r[10] in ("DIRECT_RECRUITMENT","PUBLISHES_RECRUITMENT_NOTICE") and not r[9]
        for r in data), "every recruitment role carries a route")
chk(all(r[8]!="ALIAS" or "ALIAS EVIDENCE" in r[17] for r in data),
    "every ALIAS row carries an explicit first-party evidence pointer")
chk(all(r[8]!="NO_MATCH" or not r[7] for r in data),
    "no NO_MATCH row carries an authority slug")
chk(all(r[8]!="AMBIGUOUS" or r[7] for r in data),
    "every AMBIGUOUS row records its candidate slug")
chk(not any("..." in r[14] or "\u2026" in r[14] for r in data),
    "no evidence_excerpt carries an ellipsis (a paraphrase cannot hide inside a quotation)")
chk(all(r[9].startswith("https://") and " " not in r[9] for r in data if r[9]),
    "every recruitment route is an absolute https URL with no space")
import hashlib
fp=hashlib.sha256(open(P,"rb").read()).hexdigest()
print()
print("match_type     ", dict(collections.Counter(r[8] for r in data)))
print("observed_role  ", dict(collections.Counter(r[10] for r in data)))
print("evidence_status", dict(collections.Counter(r[11] for r in data)))
print("routes         ", sum(1 for r in data if r[9]))
print("sha256         ", fp)
print("OVERALL:", "PASS" if ok else "FAIL")
PY
```

**Actual output on the submitted CSV:**

```
PASS  header exactly matches the 18-column schema
PASS  every row has exactly 18 columns
PASS  row count = 53 (got 53)
PASS  no duplicate identical rows
PASS  one row per IGOD entry (53 unique names)
PASS  match_type values all in allowed set
PASS  observed_role values all in allowed set
PASS  evidence_status values all in allowed set
PASS  capture date present on every row
PASS  entry name never blank
PASS  observed_canonical_url contains no Wayback replay URL
PASS  no recruitment route on a row without a recruitment role
PASS  every recruitment role carries a route
PASS  every ALIAS row carries an explicit first-party evidence pointer
PASS  no NO_MATCH row carries an authority slug
PASS  every AMBIGUOUS row records its candidate slug
PASS  no evidence_excerpt carries an ellipsis (a paraphrase cannot hide inside a quotation)
PASS  every recruitment route is an absolute https URL with no space

match_type      {'NO_MATCH': 4, 'EXACT': 35, 'ALIAS': 7, 'AMBIGUOUS': 7}
observed_role   {'NO_EVIDENCE_IN_REVIEWED_PATHS': 30, 'ROLE_UNVERIFIED': 15, 'DIRECT_RECRUITMENT': 3, 'PUBLISHES_RECRUITMENT_NOTICE': 5}
evidence_status {'PARTIALLY_VERIFIED': 37, 'UNVERIFIED': 3, 'BLOCKED': 10, 'VERIFIED': 2, 'CONTRADICTED': 1}
routes          8
sha256          60dc985ae6e2f333f459a97ea79c98818690915d6dc558dbf4c7877c2d864ea9
OVERALL: PASS
```

### 8.2 README ↔ CSV numeric reconciliation

```bash
python3 - <<'PY'
import csv, collections, re
P="docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY.csv"
R="docs/project-control/evidence/J-SOURCE-001/README.md"
data=list(csv.reader(open(P,newline="",encoding="utf-8")))[1:]
readme=open(R,encoding="utf-8").read()
EXP={
 ("EXACT",):35, ("ALIAS",):7, ("AMBIGUOUS",):7, ("NO_MATCH",):4,
 ("NO_EVIDENCE_IN_REVIEWED_PATHS",):30, ("ROLE_UNVERIFIED",):15,
 ("PUBLISHES_RECRUITMENT_NOTICE",):5, ("DIRECT_RECRUITMENT",):3,
 ("PARTIALLY_VERIFIED",):37, ("BLOCKED",):10, ("UNVERIFIED",):3,
 ("VERIFIED",):2, ("CONTRADICTED",):1,
}
ok=True
def chk(c,m):
    global ok
    print(("PASS  " if c else "FAIL  ")+m); ok = ok and c
mt=collections.Counter(r[8] for r in data)
rl=collections.Counter(r[10] for r in data)
st=collections.Counter(r[11] for r in data)
for (k,),v in EXP.items():
    got=mt.get(k,0)+rl.get(k,0)+st.get(k,0)
    chk(got==v, f"CSV count for {k} = {v} (got {got})")
    chk(re.search(rf"\b{re.escape(k)}\s*\|?\s*\**{v}\b", readme) is not None,
        f"README states {k} = {v}")
chk(len(data)==53 and sum(mt.values())==53 and sum(rl.values())==53 and sum(st.values())==53,
    "all three partitions sum to 53")
chk(mt["EXACT"]+mt["ALIAS"]+mt["AMBIGUOUS"]+mt["NO_MATCH"]==53, "match partition sums to 53")
chk(rl["NO_EVIDENCE_IN_REVIEWED_PATHS"]+rl["ROLE_UNVERIFIED"]+rl["PUBLISHES_RECRUITMENT_NOTICE"]+rl["DIRECT_RECRUITMENT"]==53, "role partition sums to 53")
chk(sum(1 for r in data if r[9])==8, "exactly 8 rows carry a recruitment route (got %d)"%sum(1 for r in data if r[9]))
chk(all("ALIAS EVIDENCE" in r[17] for r in data if r[8]=="ALIAS"), "7 ALIAS rows all carry evidence")
chk(not any(r[8]=="NO_MATCH" and r[7] for r in data), "no NO_MATCH row has a slug")
print("OVERALL:", "PASS" if ok else "FAIL")
PY
```

**Actual output:**

```
PASS  CSV count for EXACT = 35 (got 35)
PASS  README states EXACT = 35
PASS  CSV count for ALIAS = 7 (got 7)
PASS  README states ALIAS = 7
PASS  CSV count for AMBIGUOUS = 7 (got 7)
PASS  README states AMBIGUOUS = 7
PASS  CSV count for NO_MATCH = 4 (got 4)
PASS  README states NO_MATCH = 4
PASS  CSV count for NO_EVIDENCE_IN_REVIEWED_PATHS = 30 (got 30)
PASS  README states NO_EVIDENCE_IN_REVIEWED_PATHS = 30
PASS  CSV count for ROLE_UNVERIFIED = 15 (got 15)
PASS  README states ROLE_UNVERIFIED = 15
PASS  CSV count for PUBLISHES_RECRUITMENT_NOTICE = 5 (got 5)
PASS  README states PUBLISHES_RECRUITMENT_NOTICE = 5
PASS  CSV count for DIRECT_RECRUITMENT = 3 (got 3)
PASS  README states DIRECT_RECRUITMENT = 3
PASS  CSV count for PARTIALLY_VERIFIED = 37 (got 37)
PASS  README states PARTIALLY_VERIFIED = 37
PASS  CSV count for BLOCKED = 10 (got 10)
PASS  README states BLOCKED = 10
PASS  CSV count for UNVERIFIED = 3 (got 3)
PASS  README states UNVERIFIED = 3
PASS  CSV count for VERIFIED = 2 (got 2)
PASS  README states VERIFIED = 2
PASS  CSV count for CONTRADICTED = 1 (got 1)
PASS  README states CONTRADICTED = 1
PASS  all three partitions sum to 53
PASS  match partition sums to 53
PASS  role partition sums to 53
PASS  exactly 8 rows carry a recruitment route (got 8)
PASS  7 ALIAS rows all carry evidence
PASS  no NO_MATCH row has a slug
OVERALL: PASS
```

### 8.3 Crosswalk validator — 49 A rows, 54 B rows, every B used exactly once

```bash
python3 - <<'PY'
A=[
    'Agriculture',
    'Agriculture Marketing',
    'Animal Resources Development',
    'Backward Classes Welfare',
    'Consumer Affairs',
    'Co-operation',
    'Correctional Administration',
    'Disaster Management and Civil Defence',
    'Environment',
    'Finance',
    'Fire and Emergency Services',
    'Fisheries',
    'Food and Supplies',
    'Food Processing Industries and Horticulture',
    'Forest',
    'Health and Family Welfare',
    'Higher Education, Science and Technology and Biotechnology',
    'Home and Hill Affairs',
    'Housing',
    'Information and Cultural Affairs',
    'Information Technology & Electronics',
    'Irrigation and Waterways',
    'Judicial',
    'Labour',
    'Land and Land Reforms & Refugee Relief and Rehabilitation',
    'Industry Commerce and Enterprises',
    'Law',
    'Mass Education Extension and Library Services',
    'Minorities Affairs and Madrasah Education',
    'North Bengal Development',
    'Panchayat and Rural Development',
    'Parliamentary Affairs',
    'Paschimanchal Unnayan Affairs',
    'Personnel and Administrative Reforms and e-Governance',
    'Planning, Statistics & Programme Monitoring',
    'Power and Non-Conventional Energy Sources',
    'Public Health Engineering',
    'Public Works',
    'School Education',
    'Self Help Group and Self Employment',
    'Sundarban Affairs',
    'Technical Education, Training & Skill Development',
    'Tourism',
    'Transport',
    'Tribal Development',
    'Urban Development and Municipal Affairs',
    'Water Investigation and Development',
    'Women and Child Development and Social Welfare',
    'Youth Services and Sports',
]
B=[
    'Agricultural Marketing',
    'Agriculture',
    'Animal Resources Development',
    'Backward Classes Welfare',
    'Consumer Affairs',
    'Co-operation',
    'Correctional Administration',
    'Disaster Management and Civil Defence',
    'Environment',
    'Finance',
    'Fire and Emergency Services',
    'Fisheries',
    'Food and Supplies',
    'Food Processing Industries and Horticulture',
    'Forests',
    'Health and Family Welfare',
    'Higher Education',
    'Home and Hill Affairs',
    'Housing',
    'Industry, Commerce and Enterprises',
    'Information & Cultural Affairs',
    'Information Technology and Electronics',
    'Irrigation and Waterways',
    'Judicial',
    'Labour',
    'Land and Land Reforms and Refugee Relief and Rehabilitation',
    'Law',
    'Mass Education Extension and Library Services',
    'Micro, Small and Medium Enterprises and Textiles',
    'Minority Affairs and Madrasah Education',
    'Non-Conventional and Renewable Energy Sources',
    'North Bengal Development',
    'Panchayats and Rural Development',
    'Parliamentary Affairs',
    'Paschimanchal Unnayan Affairs',
    'Personnel and Administrative Reforms',
    'Planning and Statistics',
    'Power',
    'Programme Monitoring',
    'Public Enterprises and Industrial Reconstruction',
    'Public Health Engineering',
    'Public Works',
    'School Education',
    'Science and Technology and Biotechnology',
    'Self Help Group and Self Employment',
    'Sundarban Affairs',
    'Technical Education, Training & Skill Development',
    'Tourism',
    'Transport',
    'Tribal Development',
    'Urban Development and Municipal Affairs',
    'Water resources Investigation and Development',
    'Women and Child Development and Social Welfare',
    'Youth Services and Sports',
]
M={  # A label -> (relation, [B labels])
    'Agriculture': ('EXACT', ['Agriculture']),
    'Agriculture Marketing': ('ALIAS', ['Agricultural Marketing']),
    'Animal Resources Development': ('EXACT', ['Animal Resources Development']),
    'Backward Classes Welfare': ('EXACT', ['Backward Classes Welfare']),
    'Consumer Affairs': ('EXACT', ['Consumer Affairs']),
    'Co-operation': ('EXACT', ['Co-operation']),
    'Correctional Administration': ('EXACT', ['Correctional Administration']),
    'Disaster Management and Civil Defence': ('EXACT', ['Disaster Management and Civil Defence']),
    'Environment': ('EXACT', ['Environment']),
    'Finance': ('EXACT', ['Finance']),
    'Fire and Emergency Services': ('EXACT', ['Fire and Emergency Services']),
    'Fisheries': ('EXACT', ['Fisheries']),
    'Food and Supplies': ('EXACT', ['Food and Supplies']),
    'Food Processing Industries and Horticulture': ('EXACT', ['Food Processing Industries and Horticulture']),
    'Forest': ('ALIAS', ['Forests']),
    'Health and Family Welfare': ('EXACT', ['Health and Family Welfare']),
    'Higher Education, Science and Technology and Biotechnology': ('SPLIT', ['Higher Education', 'Science and Technology and Biotechnology']),
    'Home and Hill Affairs': ('EXACT', ['Home and Hill Affairs']),
    'Housing': ('EXACT', ['Housing']),
    'Information and Cultural Affairs': ('ALIAS', ['Information & Cultural Affairs']),
    'Information Technology & Electronics': ('ALIAS', ['Information Technology and Electronics']),
    'Irrigation and Waterways': ('EXACT', ['Irrigation and Waterways']),
    'Judicial': ('EXACT', ['Judicial']),
    'Labour': ('EXACT', ['Labour']),
    'Land and Land Reforms & Refugee Relief and Rehabilitation': ('ALIAS', ['Land and Land Reforms and Refugee Relief and Rehabilitation']),
    'Industry Commerce and Enterprises': ('ALIAS', ['Industry, Commerce and Enterprises']),
    'Law': ('EXACT', ['Law']),
    'Mass Education Extension and Library Services': ('EXACT', ['Mass Education Extension and Library Services']),
    'Minorities Affairs and Madrasah Education': ('ALIAS', ['Minority Affairs and Madrasah Education']),
    'North Bengal Development': ('EXACT', ['North Bengal Development']),
    'Panchayat and Rural Development': ('ALIAS', ['Panchayats and Rural Development']),
    'Parliamentary Affairs': ('EXACT', ['Parliamentary Affairs']),
    'Paschimanchal Unnayan Affairs': ('EXACT', ['Paschimanchal Unnayan Affairs']),
    'Personnel and Administrative Reforms and e-Governance': ('LABEL/SCOPE DIFFERENCE', ['Personnel and Administrative Reforms']),
    'Planning, Statistics & Programme Monitoring': ('SPLIT', ['Planning and Statistics', 'Programme Monitoring']),
    'Power and Non-Conventional Energy Sources': ('SPLIT', ['Power', 'Non-Conventional and Renewable Energy Sources']),
    'Public Health Engineering': ('EXACT', ['Public Health Engineering']),
    'Public Works': ('EXACT', ['Public Works']),
    'School Education': ('EXACT', ['School Education']),
    'Self Help Group and Self Employment': ('EXACT', ['Self Help Group and Self Employment']),
    'Sundarban Affairs': ('EXACT', ['Sundarban Affairs']),
    'Technical Education, Training & Skill Development': ('EXACT', ['Technical Education, Training & Skill Development']),
    'Tourism': ('EXACT', ['Tourism']),
    'Transport': ('EXACT', ['Transport']),
    'Tribal Development': ('EXACT', ['Tribal Development']),
    'Urban Development and Municipal Affairs': ('EXACT', ['Urban Development and Municipal Affairs']),
    'Water Investigation and Development': ('ALIAS', ['Water resources Investigation and Development']),
    'Women and Child Development and Social Welfare': ('EXACT', ['Women and Child Development and Social Welfare']),
    'Youth Services and Sports': ('EXACT', ['Youth Services and Sports']),
}
REL={"EXACT","ALIAS","SPLIT","LABEL/SCOPE DIFFERENCE"}
bad=[]
ok=True
def chk(c,m):
    global ok
    print(("PASS  " if c else "FAIL  ")+m); ok = ok and c
def q(c,m):
    global ok
    if not c: bad.append(m); ok=False
chk(len(A)==49 and len(set(A))==49, f"Index A has 49 unique entries (got {len(A)}/{len(set(A))})")
chk(len(B)==54 and len(set(B))==54, f"Index B has 54 unique entries (got {len(B)}/{len(set(B))})")
chk(set(M)==set(A), "every A entry has exactly one mapping row")
used={}
for a in A:
    rel,bs=M[a]
    q(rel in REL, f"relation of {a!r} not in the allowed set")
    q(bool(bs), f"{a!r} maps to no B entry")
    for b in bs:
        q(b in B, f"B label {b!r} not in index B")
        used[b]=used.get(b,0)+1
chk(not bad, f"every mapping row is well-formed ({len(bad)} defects)")
chk(len(used)==52, f"52 B entries consumed (got {len(used)})")
chk(all(v==1 for v in used.values()), "every consumed B entry is used exactly once")
bonly=[b for b in B if b not in used]
chk(len(bonly)==2, f"exactly 2 B-only entries (got {len(bonly)})")
cnt={}
for a in A:
    rel=M[a][0]; cnt[rel]=cnt.get(rel,0)+1
chk(cnt.get("EXACT")==36, f"EXACT = 36 (got {cnt.get('EXACT')})")
chk(cnt.get("ALIAS")==9, f"ALIAS (label variant) = 9 (got {cnt.get('ALIAS')})")
chk(cnt.get("SPLIT")==3, f"SPLIT = 3 (got {cnt.get('SPLIT')})")
chk(cnt.get("LABEL/SCOPE DIFFERENCE")==1, f"LABEL/SCOPE DIFFERENCE = 1 (got {cnt.get('LABEL/SCOPE DIFFERENCE')})")
chk(sum(cnt.values())==49, f"49 A rows mapped (got {sum(cnt.values())})")
chk(len(used)+len(bonly)==54, f"52 mapped B + 2 B-only = 54 (got {len(used)}+{len(bonly)})")
print("B-only:", bonly)
print("OVERALL:", "PASS" if ok else "FAIL")
PY
```

**Actual output:**

```
PASS  Index A has 49 unique entries (got 49/49)
PASS  Index B has 54 unique entries (got 54/54)
PASS  every A entry has exactly one mapping row
PASS  every mapping row is well-formed (0 defects)
PASS  52 B entries consumed (got 52)
PASS  every consumed B entry is used exactly once
PASS  exactly 2 B-only entries (got 2)
PASS  EXACT = 36 (got 36)
PASS  ALIAS (label variant) = 9 (got 9)
PASS  SPLIT = 3 (got 3)
PASS  LABEL/SCOPE DIFFERENCE = 1 (got 1)
PASS  49 A rows mapped (got 49)
PASS  52 mapped B + 2 B-only = 54 (got 52+2)
B-only: ['Micro, Small and Medium Enterprises and Textiles', 'Public Enterprises and Industrial Reconstruction']
OVERALL: PASS
```

### 8.4 Corpus validator — slugs exist, gaps are real, Food Processing is present

```bash
python3 - <<'PY'
import csv, json, subprocess
P="docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY.csv"
BASE="0239c14c597f840345b99c860277a2b4395ecb97"
CORPUS="public/data/jobs/authorities.json"
rows=list(csv.DictReader(open(P,encoding="utf-8")))
try:
    corpus=json.load(open(CORPUS,encoding="utf-8")); src="working tree"
except FileNotFoundError:
    blob=subprocess.run(["git","show",f"{BASE}:{CORPUS}"],capture_output=True,text=True,check=True).stdout
    corpus=json.loads(blob); src="git object "+BASE
idx={r["slug"]:r for r in corpus}
hosts={r["host"] for r in corpus if r.get("host")}
ok=True
def chk(c,m):
    global ok
    print(("PASS  " if c else "FAIL  ")+m); ok = ok and c
chk(len(corpus)==268, f"corpus has 268 rows (got {len(corpus)}; source: {src})")
slugs=[r["authority_slug_match"] for r in rows if r["authority_slug_match"]]
chk(all(s in idx for s in slugs), f"all {len(slugs)} EXACT/ALIAS/AMBIGUOUS slugs exist in the corpus")
missing=[s for s in slugs if s not in idx]
if missing: print("     missing slugs:", missing)
nomatch=[r for r in rows if r["match_type"]=="NO_MATCH"]
chk(len(nomatch)==4, f"NO_MATCH = 4 (got {len(nomatch)})")
chk(all(not r["authority_slug_match"] for r in nomatch), "no NO_MATCH row carries a slug")
absent=[r["observed_host"] for r in nomatch if r["observed_host"] and r["observed_host"] in hosts]
chk(not absent, f"no NO_MATCH host is present in the corpus (offenders: {absent})")
f=idx.get("wbfpih-gov-in")
chk(f is not None, "Food Processing slug wbfpih-gov-in exists in the corpus")
if f:
    chk(f.get("name")=="Department of Food Processing Industries and Horticulture",
        f"Food Processing name matches (got {f.get('name')!r})")
    chk(f.get("host")=="wbfpih.gov.in", f"Food Processing host matches (got {f.get('host')!r})")
chk(not any("Food Processing" in r["directory_entry_name"] for r in rows),
    "Food Processing is absent from the 53 IGOD rows (an IGOD gap, not a corpus gap)")
print("OVERALL:", "PASS" if ok else "FAIL")
PY
```
**Actual output:**

```
PASS  corpus has 268 rows (got 268; source: git object 0239c14c597f840345b99c860277a2b4395ecb97)
PASS  all 49 EXACT/ALIAS/AMBIGUOUS slugs exist in the corpus
PASS  NO_MATCH = 4 (got 4)
PASS  no NO_MATCH row carries a slug
PASS  no NO_MATCH host is present in the corpus (offenders: [])
PASS  Food Processing slug wbfpih-gov-in exists in the corpus
PASS  Food Processing name matches (got 'Department of Food Processing Industries and Horticulture')
PASS  Food Processing host matches (got 'wbfpih.gov.in')
PASS  Food Processing is absent from the 53 IGOD rows (an IGOD gap, not a corpus gap)
OVERALL: PASS
```

## 9. Limitations

1. **Live reachability.** 10 rows are BLOCKED and 3 are UNVERIFIED. They are not negative findings; three BLOCKED rows rest on a capture that is a hosting-provider default page or a vendor template, and the three UNVERIFIED rows are stale-domain migration notices.
2. **Archive dating.** 37 rows rest on snapshots from 2017 to 2026. A snapshot proves what the page said *then*. Snapshot URLs and dates are recorded per row.
3. **Bounded depth.** Homepages plus the specific notice routes named in §6.1 were reviewed. `NO_EVIDENCE_IN_REVIEWED_PATHS` means "not in reviewed paths", never "does not recruit".
4. **One linked document could not be read.** The only recruitment link rendered on the archived S&T&BT homepage points to `Project Fellow recruitment_14.08.2026.pdf`, an **image-only scan with no text layer**. The rendered recruitment-labelled link supports the `PUBLISHES_RECRUITMENT_NOTICE` classification, but the notice's issuer/employer is unverified. A separate readable 2023 JRF/SRF notice does not establish the issuer of the 2026 Project Fellow notice.
5. **Two homepage links exist only inside HTML comments.** On the archived S&T&BT page, `dstbt-recruitment/index.php` and two notice titles are commented out; on the archived School Education page the `job_adv.pdf` anchor is commented out (dated 04.03.2021). Neither is treated as a live link in this revision: S&T&BT's route is the rendered marquee link, School Education's is recorded as a document URL.
6. **One linked PDF could not be retrieved.** The SUDA recruitment PDF on `wburbanservices.gov.in`, linked from the archived UDMA homepage, fails TLS from this sandbox and has no archive capture. It is not cited and no conclusion is drawn from it.
7. **Single capture date** 2026-11-25 (IST); no freshness monitoring.
8. **No exam adjudication.** Whether any department conducts a competitive examination is workstream B, not this task.
9. **The 4 NO_MATCH entries are gaps in the 268-row corpus, not errors in it.** Adding them is a senior/owner decision.
10. **Two AMBIGUOUS rows cannot be resolved from IGOD.** Disaster Management and Planning carry no hyperlink; resolving them needs the WB portal's department page or a directory fix.
11. **The CSV is the deliverable, not its generator.** `rebuild.py` predates three rounds of hand correction; a guard now renders to memory, diffs against the committed file and **refuses to write** unless `--force` is passed (it currently reports 80 differing diff lines and exits 2). §8.1 prints the SHA-256 of the committed CSV so any silent regeneration is detectable.
12. **Raw capture bundle.** The junior reports checking 60 local HTML/PDF captures and byte-matching 39 quoted strings. Those local raw files are not included in the PR evidence directory; the durable pointers available to a later reviewer are the live URLs and Internet Archive snapshot URLs recorded in the CSV/README. The senior independently checked the submitted structure, counts, crosswalk logic and selected source relationships, but did not byte-verify all 39 quoted strings against the junior's uncommitted local capture set.

## 10. Recommended next checks

1. Re-capture the 4 unreachable-and-unarchived sites (Finance, P&AR, PHE, WCD) from a network that can reach the WB state datacentre range, or obtain first-party confirmation. Re-read the SUDA/Namaste PDF on `wburbanservices.gov.in` from such a network before any UDMA finding is widened.
2. Verify the **current live status** of `wbminorityaffairs.gov.in` and whether remediation occurred.
3. Resolve the **2 no-hyperlink rows** (Disaster Management, Planning) through the WB portal department page or a directory correction.
4. Decide the **4 NO_MATCH** entries — especially **Criminal Investigation Department**, whose archived homepage carries a live recruitment notice board and which is entirely absent from the corpus.
5. Resolve the **3 portfolio splits** in §4.1 into a single canonical grouping before any authority/exam linking.
6. Confirm whether **Food Processing** (`wbfpih-gov-in`) needs an IGOD-side directory entry — it is a gap in IGOD, not in the corpus.
7. Do **not** promote any row here into `authorities.json` without senior adjudication.

## 11. Confirmation of scope

No file outside the three permitted paths was modified by this submission. The current base branch `7ba45ffb` contains only `docs/project-control/**`; `public/data/jobs/authorities.json`, `authorities.csv`, `exams.json`, `relations.json`, `docs/m5/**`, `docs/f1/**` and all reader/parser code, contracts and build scripts were removed by the senior's base commit, **not** by this submission. They were read at base `0239c14c` and are untouched there. No canonical identity decision was made beyond reading existing records, no source family assigned, no exam record created, and the 28/240 split was not altered.


## Senior Session 23 — CSV normalization correction (2026-11-27)

An independent RFC4180 parse of the currently committed `DEPARTMENT_DISCOVERY.csv` found **53 data rows but one malformed 19-field row** (CSV row 44, Science and Technology and Biotechnology Department) against the declared 18-column schema. The unquoted comma in the final unresolved-issue sentence split the text between `unresolved_issue` and `reviewer_notes`. The Section 8.1 “Actual output” above is therefore stale relative to the currently committed raw CSV blob and is not reproducible against that blob.

The original `DEPARTMENT_DISCOVERY.csv` is preserved unchanged as historical source evidence. A corrected working copy, `DEPARTMENT_DISCOVERY_NORMALIZED.csv`, now has 53 data rows and exactly 18 fields per row. Only the affected row was normalized: the split sentence was rejoined in `unresolved_issue`, and the original `PUBLISHES` reviewer note was restored to `reviewer_notes`. No source observation, role, match, route, evidence excerpt or disposition was added or removed. Downstream structured B1 ledgers use the normalized copy; the raw source path remains retained in the B1.1 provenance ledger.
