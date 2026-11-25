# J-SOURCE-001 — West Bengal State Departments: official website and recruitment-route discovery

**Task ID:** J-SOURCE-001
**Revision:** 2 — corrected after senior review (PR #3, comment `7168780934`)
**Submitted:** 2026-11-25 (Asia/Kolkata)
**Status:** SUBMITTED — pending independent senior review. A submission, not an acceptance.
**Deliverable:** `DEPARTMENT_DISCOVERY.csv` (53 rows, 18 columns)

> **What changed in this revision.** CEO reclassified to an existing corpus identity (not a gap).
> MEELS, Transport and Panchayat recruitment claims reassessed against the actual issuer.
> Health, I&CA and UDMA issuer identified. Rows with no reviewed department page recoded
> `ROLE_UNVERIFIED`. `observed_canonical_url` corrected to the department origin. Full A↔B
> row-level crosswalk added. BLOCKED breakdown reconciled to the CSV. Minorities finding
> time-bounded. Validation made self-contained.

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
| Notice verification | Exact first-party notice/route pages fetched and read | 2026-11-25 |
| Corpus matching | `public/data/jobs/authorities.json` (268 rows) | 2026-11-25 |

**IGOD pagination is script-driven.** The page renders 25 entries and declares `count=53`, `items_on_first_page=25`, `per_page=5`, `total_pages=6`. The remaining 28 come from `organizations_more/{start}/{limit}` at offsets **25, 30, 35, 40, 45, 50**. Starting at 30 instead of 25 silently yields 48 rows — the count is reproducible only from the declared total.

**Live-reachability constraint.** Hosts on the WB state datacentre ranges `202.61.117.x` and `103.60.135.x` drop the TLS handshake immediately after Client Hello — from this sandbox *and* from the `fetch_page` egress. Port 80 is unreachable. TLS 1.2, TLS 1.3, HTTP/1.1, alternate cipher suites and curves all fail identically; `openssl s_client` receives no handshake at all. This is IP-level filtering, not a certificate fault. S3WaaS hosts (`164.100.52.x`) respond normally.

Where the live host was unreachable the **Internet Archive snapshot of the same official URL** was used. Every such row is `PARTIALLY_VERIFIED` and its exact snapshot URL is preserved in `reviewed_paths`. No access control was bypassed, no form submitted, no credential used.

## 3. Exact official URLs examined

| Source | URL | State |
|---|---|---|
| IGOD — WB Departments | https://igod.gov.in/sg/WB/E003/organizations | LIVE, 53 reproduced |
| IGOD AJAX pages | `…/organizations_more/{25,30,35,40,45,50}/5` | LIVE |
| WB index A | https://wb.gov.in/government-departments.aspx | unreachable live; archive `20251206130512` |
| WB index B | https://wb.gov.in/government-departments-page.aspx | HTTP 500 live; archive `20260820060417` |
| Authority corpus | `public/data/jobs/authorities.json` | 268 rows |
| Role registers | `docs/f1/conducts_only.csv` (28), `publishes_only.csv` (240) | read, unmodified |

## 4. Directory totals

| Directory | Entries |
|---|---:|
| IGOD — West Bengal Departments | **53** |
| WB Government index A | **49** |
| WB Government index B | **54** |

### 4.1 Row-level A ↔ B crosswalk (non-duplicating)

Every A row appears exactly once. Every B row is accounted for exactly once — either as the target of an A row, or as a B-only row. Nothing is double-counted.

**Arithmetic: 49 A rows → 52 B rows (three 1→2 splits add one each) + 2 B-only rows = 54 B rows.** This reconciles the five-row difference exactly.

| Relation | Count | Explanation |
|---|---:|---|
| exact | 36 | same portfolio, same label |
| alias | 9 | same portfolio, wording variant |
| SPLIT 1-to-2 | 3 | one A entry becomes two B entries |
| LABEL/SCOPE DIFFERENCE | 1 | one entry, differing label and scope |
| **Total A rows** | **49** | |
| B-only | 2 | present in B, absent from A |
| **Total B rows** | **54** | |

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

#### The nine aliases (same portfolio)

| WB index A | WB index B |
|---|---|
| Agriculture Marketing | Agricultural Marketing |
| Forest | Forests |
| Information and Cultural Affairs | Information & Cultural Affairs |
| Information Technology & Electronics | Information Technology and Electronics |
| Land and Land Reforms & Refugee Relief and Rehabilitation | Land and Land Reforms and Refugee Relief and Rehabilitation |
| Industry Commerce and Enterprises | Industry, Commerce and Enterprises |
| Minorities Affairs and Madrasah Education | Minority Affairs and Madrasah Education |
| Panchayat and Rural Development | Panchayats and Rural Development |
| Water Investigation and Development | Water resources Investigation and Development |

#### B-only entries (2)

- Micro, Small and Medium Enterprises and Textiles
- Public Enterprises and Industrial Reconstruction

#### A-only entries (0)

All 49 A rows have a B counterpart.

### 4.2 Food Processing Industries and Horticulture — corrected

The previous revision listed this as both "A only" and "B only", which was wrong. **It is an exact match present in both WB indexes**, and it is absent from **IGOD** and from the **268-row authority corpus**. It is a genuine gap in both, not a difference between A and B.

### 4.3 IGOD against the two WB indexes

**Present in all three:** 44 of 53 IGOD entries.

**IGOD entries with no counterpart in either WB index (3):**
- Chief Electoral Officer — a constitutional office, not a department
- Criminal Investigation Department
- Excise Directorate

**IGOD entries missing from A but present in B (5):**
Banglar Uchchashiksha, Higher Education · Micro, Small & Medium Enterprises and Textiles · Personnel and Administrative Reforms · Public Enterprises and Industrial Reconstruction · Science and Technology and Biotechnology

**IGOD entry missing from B but present in A (1):**
Planning, Statistics and Programme Monitoring (A has the combined form; B splits it)

### 4.4 IGOD directory-quality defects

- **2 entries carry no hyperlink at all:** Disaster Management and Civil Defence; Planning, Statistics and Programme Monitoring.
- **5 entries link to a `wb.gov.in/departments-details.aspx?id=…` portal description page**, not to a department website: Correctional Administration (Jails), Environment, Judicial, Law, Paschimanchal Unnayan Affairs. Recorded `AMBIGUOUS` — the host match is to the portal row, not the department.
- **4 cross-listed non-WB items** appear in the page body but are *not* part of the 53 (sidebar "In Focus"): HUNAR Punjab, Odisha OTIIMS, Unified eLearning Management System (Kerala), LBS Centre for Science and Technology (Thiruvananthapuram).

## 5. Authority corpus matching — corrected

Matched against `public/data/jobs/authorities.json` (268 rows).

| Match type | Count | Meaning |
|---|---:|---|
| EXACT | 34 | host **or identity/name** matches a corpus row |
| ALIAS | 9 | same body under a different domain or label than the IGOD link |
| AMBIGUOUS | 5 | IGOD links to the `wb.gov.in` portal page, not a department site |
| NO_MATCH | 5 | absent from the 268-row corpus |
| **Total** | **53** | |

### 5.1 Chief Electoral Officer — correction applied

**Previously reported as a corpus gap. That was wrong.** The corpus at the assigned base already contains:

| Slug | Name | Host |
|---|---|---|
| `wbceo-in` | Chief Electoral Officer, West Bengal | wbceo.in |
| `ceowestbengal-wb-gov-in` | Chief Electoral Officer, West Bengal — application portal | ceowestbengal.wb.gov.in |

The same office is visible at `https://ceowestbengal.wb.gov.in/` and `https://wbceo.in/WB-CEO/`.

The IGOD-listed host `ceowestbengal.nic.in` being moved or unresolved **does not make the authority absent**. Reclassified `EXACT` by identity/name to `wbceo-in`. The stale host is recorded separately as a link issue.

### 5.2 The 5 genuine gaps in the authority corpus

| IGOD department | Official site | Note |
|---|---|---|
| Agriculture Department | matirkatha.wb.gov.in | Not in corpus. Corpus holds `wbagrimarketingboard-gov-in` (a different body). |
| Criminal Investigation Department | cid.wb.gov.in | Not in corpus. **Has a live recruitment notice board** — high-value gap. |
| Micro, Small & Medium Enterprises and Textiles | wbmsmet.gov.in | Not in corpus. |
| Self Help Group and Self Employment | shgsewb.gov.in | Not in corpus. |
| Youth Services and Sports | wbsportsandyouth.gov.in | Not in corpus. |

### 5.3 The 9 alias matches (verify before merging)

| IGOD department | Corpus slug | Why an alias |
|---|---|---|
| Animal Resources Development | `ard-wb-gov-in` | IGOD links `www.darahwb.org`; corpus holds `ard.wb.gov.in` |
| Backward Classes Welfare | `anagrasarkalyan-gov-in` | IGOD links `castcertificatewb.gov.in` (a service portal) |
| Disaster Management and Civil Defence | `wbdmd-gov-in` | IGOD has no link; corpus holds the department site |
| Housing | `housing-wb-gov-in` | IGOD links `wbhousing.gov.in`; corpus holds `housing.wb.gov.in` |
| Minorities Affairs and Madrasah Education | `wbminorityaffairs-in` | Different TLD (`.in` vs `.gov.in`) — **confirm** |
| Personnel and Administrative Reforms | `par-wb-gov-in` | IGOD links `wbpar.gov.in`; corpus holds `par.wb.gov.in` |
| Planning, Statistics and Programme Monitoring | `wbpspm-gov-in` | IGOD has no link; corpus holds the department site |
| Technical Education, Training and Skill Development | `tetsd-wb-gov-in` | IGOD links `www.wbtetsd.gov.in`; corpus holds `tetsd.wb.gov.in` |
| Urban Development & Municipal Affairs | `udma-wb-gov-in` | Same host, different label form |

## 6. Recruitment roles — corrected

| Role | Count |
|---|---:|
| NO_EVIDENCE_IN_REVIEWED_PATHS | 26 |
| ROLE_UNVERIFIED | 22 |
| PUBLISHES_RECRUITMENT_NOTICE | 3 |
| DIRECT_RECRUITMENT | 2 |
| **CONDUCTS_COMPETITIVE_EXAM** | **0** |
| APPLICATION_HOST_ONLY | 0 |
| **Total** | **53** |

### 6.1 The five retained recruitment findings — issuer, route, date, excerpt

Only these five are supported by evidence at notice level.

| Department | Role | Issuing / employing entity | Exact first-party route | Date |
|---|---|---|---|---|
| **Criminal Investigation Department** | DIRECT_RECRUITMENT | CID West Bengal itself | `https://cid.wb.gov.in/notice` | notices 2025-09 → 2026-09 (evidence: archived **homepage** `20260911180444`, which lists the notices) |
| **Information and Cultural Affairs** | DIRECT_RECRUITMENT | I & CA Deptt. — the notice text names itself as employer | `https://icad.wb.gov.in/notice.php` | 08-05-2025; 28-10-2024; 24-11-2024 |
| **Health and Family Welfare** | PUBLISHES_RECRUITMENT_NOTICE | **Multiple**: WB Health Recruitment Board (`wbhrb.in`), NHM, CMOH offices, SPMU/DPMU, medical colleges | `https://www.wbhealth.gov.in/pages/career` | page captured 2023-08-30 |
| **Urban Development & Municipal Affairs** | PUBLISHES_RECRUITMENT_NOTICE | **Municipalities** (Champdany, Kalna, Suri, Ghatal, Garulia, Santipur, Dhuliyan) and SUDA | `https://udma.wb.gov.in/recruitment` | notices 2018-19; Namaste PDF 26-12-2024 |
| **Transport** | PUBLISHES_RECRUITMENT_NOTICE | **WBTIDCL** — a separate corporation under the Transport Department | `https://transport.wb.gov.in/notice-inviting-applications-for-contractual-engagement-in-different-posts/` | historical / closed — deadline 30 July 2021 |

**Supporting page text:**

- **CID** — "Interview Schedule for the Recruitment of Karmabandhu in CID West Bengal"; "List of selected and reserved candidates for the recruitment"; "List of Successful candidates - selected for appointment".
- **I&CA** — "Walk-in-interview for the post of Advisor (Public Relations & Media initiatives) **under I & CA Deptt.**" (08-05-2025, PDF `…/uploads/notice/2421687545231746773287.pdf`); "Notice for recruitment of retired government drivers" (28-10-2024 and 24-11-2024).
- **Health** — career page lists "Recruitment notification for various posts under NHM", "Recruitment Notice for contractual staff of SPMU & DPMU", "Recruitment Notice for the post of Senior Residents", plus a link to the **Health Recruitment Board** (`wbhrb.in`).
- **UDMA** — "Application are invited for the posts of (i) Accountant, (ii) Sanitary Inspector … **under the Champdany Municipality**"; equivalent notices for Kalna, Suri, Ghatal, Garulia, Santipur and Dhuliyan Municipalities.
- **Transport** — homepage links "Notice inviting applications for contractual engagement in different posts/positions". The **detail page is not archived**, so the issuer could not be independently confirmed from the capture; senior review identifies WBTIDCL with a 30 July 2021 deadline.

### 6.2 Claims withdrawn or downgraded

| Department | Previous | Corrected | Reason |
|---|---|---|---|
| **Mass Education Extension and Library Services** | PUBLISHES_RECRUITMENT_NOTICE | **NO_EVIDENCE_IN_REVIEWED_PATHS** | Its Advertisements page lists an **Adult Literacy Programme**, a **State Level Essay Competition** and the **SAHANUBHUTI Scholarship** — programme and scholarship notices, **not staff recruitment**. An Advertisements section alone does not establish a recruitment role. |
| **Transport** | DIRECT_RECRUITMENT | **PUBLISHES_RECRUITMENT_NOTICE** | The notice is issued by **WBTIDCL**, a separate corporation under the Department, and closed on 30 July 2021. Not Department recruitment. |
| **Panchayat and Rural Development** | DIRECT_RECRUITMENT | **ROLE_UNVERIFIED** | The "Recruitment" link resolves to `wbprd.wb.gov.in/ProtectedPage/Recruitment.aspx`, which is **login-protected**; "Registration in Panchayat Recruitment Portal" resolves to `wbprms.in/authentication/login`, also login-protected. No issuer or employer can be established from public pages. **WBSRLM is a society under the Department** and must not be conflated with it. |
| **Health and Family Welfare** | DIRECT_RECRUITMENT | **PUBLISHES_RECRUITMENT_NOTICE** | Employer varies per notice (WBHRB, NHM, CMOH, SPMU/DPMU, medical colleges). The Department is not uniformly the employer. |
| **Urban Development & Municipal Affairs** | DIRECT_RECRUITMENT | **PUBLISHES_RECRUITMENT_NOTICE** | The notices are issued **by municipalities**; UDMA aggregates and publishes them. |

### 6.3 Zero CONDUCTS_COMPETITIVE_EXAM

**No department page reviewed carries first-party evidence that the department itself conducts a competitive examination.** Recruitment is done by separate bodies — which is exactly why authority, website and exam route must remain separate records.

## 7. Inaccessible, unverified and disputed cases — reconciled to the CSV

### 7.1 The 17 BLOCKED rows, by exact cause

| Cause | Count |
|---|---:|
| No usable live or archived department content | **9** |
| HTTP 403 (access control respected, not bypassed) | **1** |
| IGOD links a WB portal-description page, not a department website | **5** |
| Directory entry carries no hyperlink | **2** |
| **Total BLOCKED** | **17** |

**These are NOT all TLS failures.** Only the 9 fall into the unreachable-and-unarchived class. The other 8 are directory-link defects, an access-control response, or a missing hyperlink.

**The 9 with no usable live or archived department content:**

| # | Department | Host |
|---:|---|---|
| 1 | Finance | `finance.wb.gov.in` |
| 2 | Personnel and Administrative Reforms | `wbpar.gov.in` |
| 3 | Public Health Engineering | `www.wbphed.gov.in` |
| 4 | School Education | `banglarshiksha.gov.in` |
| 5 | Science and Technology and Biotechnology | `dstbt.bangla.gov.in` |
| 6 | Self Help Group and Self Employment | `shgsewb.gov.in` |
| 7 | Technical Education, Training and Skill Development | `www.wbtetsd.gov.in` |
| 8 | Women and Child Development and Social Welfare | `wbcdwdsw.gov.in` |
| 9 | Youth Services and Sports | `wbsportsandyouth.gov.in` |

**Agriculture is NOT in this group.** It has an archive capture of `matirkatha.wb.gov.in` dated `2026-06-09` (page title "Matir Katha | Home"), so it is coded `PARTIALLY_VERIFIED`, not `BLOCKED`. Its capture simply contains no notice or recruitment surface.

**The 1 HTTP 403:** Animal Resources Development (`www.darahwb.org`).

**The 5 portal-description links:** Correctional Administration (Jails) · Environment · Judicial · Law · Paschimanchal Unnayan Affairs — all `wb.gov.in/departments-details.aspx?id=…`.

**The 2 with no hyperlink:** Disaster Management and Civil Defence · Planning, Statistics and Programme Monitoring.

### 7.2 Kept separate from the 17 (not BLOCKED)

| Case | Rows | Status | Why separate |
|---|---|---:|---|---|
| Archive wrapper stubs | 2 | `UNVERIFIED` | Housing (`wbhousing.gov.in`) and Land and Land Reform (`banglarbhumi.gov.in`) returned only a 1.9–2.0 KB Wayback redirect wrapper, not page content. An archive capture exists — it is simply unusable. |
| CEO "Site Moved" archive | 1 | `UNVERIFIED` | `ceowestbengal.nic.in` archived page is titled "Site Moved"; no department page was reviewed. This is a stale/moved link, not a corpus gap. |

### 7.3 Blocked means role unverified, not "no recruitment"

The 17 BLOCKED rows, the 2 archive-wrapper stubs and the CEO "Site Moved" row (20 in total) are coded **`ROLE_UNVERIFIED`**, together with 2 rows whose recruitment route could not be attributed to an employer — Panchayat and Rural Development (login-protected route) and Minorities Affairs (compromised capture). **Total `ROLE_UNVERIFIED` = 22.**

`NO_EVIDENCE_IN_REVIEWED_PATHS` is used only where a real department page **was** reviewed and no recruitment surface was found — 26 rows. This includes Agriculture, whose archived homepage "Matir Katha" (2026-06-09) was genuinely reviewed and carries no recruitment surface. It never means "this department does not recruit".

### 7.4 Minorities Affairs — time-bounded security finding

An Internet Archive capture **dated 2024-06-09** of `wbminorityaffairs.gov.in` contains injected gambling text ("AHTOTO : Keluaran Macau, Data Macau, Result Toto Macau, Live Draw").

**The current live status of the site and any remediation have NOT been verified.** This revision does not assert that the live site is currently serving spam — only that a 2024 archive capture contains it. No recruitment conclusion can be drawn from that capture. Recorded `CONTRADICTED`.

### 7.5 Conflicts between official sources

- The two WB indexes disagree on **49 vs 54** entries and on four groupings (§4.1). Index B is the newer capture and the more granular split; neither is "more correct" on its face.
- IGOD declares 53 but its own pagination arithmetic can only surface 48; the count is reproducible only via the correct AJAX offsets.
- 5 IGOD entries point at portal pages rather than department websites.
- `ceowestbengal.nic.in` is stale; the office currently resolves at `wbceo.in` and `ceowestbengal.wb.gov.in`.

## 8. Validation — reproducible

**Validator path:** `docs/project-control/evidence/J-SOURCE-001/README.md` §8 (this section). The validator is **not** a fourth file — the task allowlist permits only the CSV, this README and the task-status fields, so the exact command is reproduced here and is self-contained (stdlib only, no repo files required beyond the CSV).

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
print()
print("match_type     ", dict(collections.Counter(r[8] for r in data)))
print("observed_role  ", dict(collections.Counter(r[10] for r in data)))
print("evidence_status", dict(collections.Counter(r[11] for r in data)))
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

match_type      {'NO_MATCH': 5, 'EXACT': 34, 'ALIAS': 9, 'AMBIGUOUS': 5}
observed_role   {'NO_EVIDENCE_IN_REVIEWED_PATHS': 26, 'ROLE_UNVERIFIED': 22, 'DIRECT_RECRUITMENT': 2, 'PUBLISHES_RECRUITMENT_NOTICE': 3}
evidence_status {'PARTIALLY_VERIFIED': 30, 'BLOCKED': 17, 'UNVERIFIED': 3, 'VERIFIED': 2, 'CONTRADICTED': 1}
OVERALL: PASS
```

## 9. Limitations

1. **Live reachability.** 17 rows are BLOCKED. They are not negative findings.
2. **Archive dating.** 30 rows rest on snapshots from 2018 to 2026. A snapshot proves what the page said *then*. Snapshot URLs and dates are recorded per row.
3. **Bounded depth.** Homepages plus the specific notice routes named in §6.1 were reviewed. `NO_EVIDENCE_IN_REVIEWED_PATHS` means "not in reviewed paths", never "does not recruit".
4. **One notice detail page is not archived.** Transport's notice could not be independently confirmed as WBTIDCL from the capture; the issuer is taken from senior review.
5. **Single capture date** 2026-11-25 (IST); no freshness monitoring.
6. **No exam adjudication.** Whether any department conducts a competitive examination is workstream B, not this task.
7. **The 5 NO_MATCH entries are gaps in the 268-row corpus, not errors in it.** Adding them is a senior/owner decision.

## 10. Recommended next checks

1. Re-capture the 9 unreachable-and-unarchived sites from a network that can reach the WB state datacentre range, or obtain first-party confirmation.
2. Verify the **current live status** of `wbminorityaffairs.gov.in` and whether remediation occurred.
3. Confirm the 9 ALIAS matches — particularly `wbminorityaffairs-in` (TLD) and `castcertificatewb.gov.in` (service portal).
4. Decide the **5 NO_MATCH** entries — especially **Criminal Investigation Department**, which has a live recruitment board and is entirely absent from the corpus.
5. Add **Food Processing Industries and Horticulture** to the discovery queue — in both WB indexes, in neither IGOD nor the corpus.
6. Resolve the **3 portfolio splits** in §4.1 into a single canonical grouping before any authority/exam linking.
7. Do **not** promote any row here into `authorities.json` without senior adjudication.

## 11. Confirmation of scope

No file outside the three permitted paths was modified. `public/data/jobs/authorities.json`, `authorities.csv`, `exams.json`, `relations.json`, `docs/m5/**`, `docs/f1/**`, all reader/parser code, contracts and build scripts are untouched. No canonical identity decision was made beyond reading existing records, no source family assigned, no exam record created, and the 28/240 split was not altered.
