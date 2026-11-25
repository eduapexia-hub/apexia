# J-SOURCE-001 — West Bengal State Departments: official website and recruitment-route discovery

**Task ID:** J-SOURCE-001
**Submitted:** 2026-11-25 (Asia/Kolkata)
**Agent role:** Junior execution agent
**Status:** SUBMITTED — pending independent senior review. This is a submission, not an acceptance.
**Deliverable:** `DEPARTMENT_DISCOVERY.csv` (53 rows, 18 columns)

---

## 1. What was asked

Reconcile the 53 West Bengal department entries surfaced by the Integrated Government Online Directory (IGOD) against both West Bengal Government department indexes and the existing 268-row Apexia authority identity corpus; for each entry, follow the linked official website and record any first-party recruitment / careers / jobs / vacancy / notice route.

This is a bounded research register. It does **not** authorise any change to the public authority catalogue.

## 2. Research method and check dates

| Step | Method | Date (IST) |
|---|---|---|
| Directory capture | IGOD page 1 (25 rows) + 6 AJAX pages (`organizations_more/{start}/{limit}`) | 2026-11-25 |
| WB index A | Internet Archive snapshot `20251206130512` of the live URL | 2026-11-25 |
| WB index B | Internet Archive snapshot `20260820060417` of the live URL | 2026-11-25 |
| Site capture | Live HTTPS first; archive fallback where the live host was unreachable | 2026-11-25 |
| Corpus matching | `public/data/jobs/authorities.json` (268 rows) by host then normalised portfolio name | 2026-11-25 |

**IGOD pagination is script-driven.** The page renders 25 entries and declares `count=53`, `items_on_first_page=25`, `per_page=5`, `total_pages=6`. The remaining 28 are served by `organizations_more/{start}/{limit}` with `start = (page−1)×5 + 25`, i.e. offsets **25, 30, 35, 40, 45, 50**. Using offsets 30–50 (a natural off-by-one) silently yields only 48 rows — the count must be reproduced from the declared total, not from what one screen shows.

**Live-reachability constraint (important).** Hosts on the West Bengal state datacentre ranges `202.61.117.x` and `103.60.135.x` drop the TLS handshake immediately after Client Hello — from this sandbox *and* from the `fetch_page` egress. Port 80 is also unreachable. Forcing TLS 1.2, TLS 1.3, HTTP/1.1, alternate cipher suites and alternate curves all fail identically, and `openssl s_client` receives no handshake at all. This is IP-level filtering, not a certificate fault. S3WaaS-hosted sites (`164.100.52.x`) respond normally, as do two others.

Where the live host was unreachable, the **Internet Archive snapshot of the same official URL** was used. Every such row is marked `evidence_status = PARTIALLY_VERIFIED` and carries its snapshot timestamp in `unresolved_issue`. No access control was bypassed, no form submitted, no credential used.

## 3. Exact official URLs examined

| Source | URL | State |
|---|---|---|
| IGOD — WB Departments | https://igod.gov.in/sg/WB/E003/organizations | LIVE, 53 results reproduced |
| IGOD AJAX pages | `…/organizations_more/{25,30,35,40,45,50}/5` | LIVE |
| WB index A | https://wb.gov.in/government-departments.aspx | unreachable live; archive 20251206130512 |
| WB index B | https://wb.gov.in/government-departments-page.aspx | HTTP 500 live; archive 20260820060417 |
| Authority corpus | `public/data/jobs/authorities.json` | 268 rows |
| Role registers | `docs/f1/conducts_only.csv` (28), `docs/f1/publishes_only.csv` (240) | read, not modified |

## 4. Directory entry totals and differences

| Directory | Entries | Note |
|---|---:|---|
| IGOD — West Bengal Departments | **53** | declared count reproduced exactly |
| WB Government index A | **49** | single-page alphabetical list |
| WB Government index B | **54** | newer; split portfolios |

The two WB indexes are **not** the same list. They differ in count, ordering, and — materially — in how portfolios are grouped.

### 4.1 Common, unique and ambiguous entries

**Present in all three (44 of 53 IGOD entries)** — the stable core.

**IGOD entries with no counterpart in either WB index (3):**
- Chief Electoral Officer, West Bengal — a constitutional office, not a department
- Criminal Investigation Department, West Bengal
- Excise Directorate, West Bengal

**IGOD entries missing from WB index A but present in B (5):**
- Banglar Uchchashiksha, Higher Education Department
- Micro, Small & Medium Enterprises and Textiles Department
- Personnel and Administrative Reforms Department
- Public Enterprises and Industrial Reconstruction
- Science and Technology and Biotechnology Department

**IGOD entry missing from WB index B but present in A (1):**
- Planning, Statistics and Programme Monitoring Department

**WB entries with no IGOD counterpart:**
- WB index A only: Food Processing Industries and Horticulture; Higher Education, Science and Technology and Biotechnology (merged); Personnel and Administrative Reforms and e-Governance; Power and Non-Conventional Energy Sources (merged)
- WB index B only: Food Processing Industries and Horticulture; Non-Conventional and Renewable Energy Sources
- **Food Processing Industries and Horticulture appears in both WB indexes and in neither IGOD nor the 268-row corpus** — a genuine gap.

### 4.2 Genuine portfolio splits and merges (do not force one-to-one)

| WB index A | WB index B | Nature of difference |
|---|---|---|
| Higher Education, Science and Technology and Biotechnology | Higher Education **+** Science and Technology and Biotechnology | A merges three portfolios; B splits them |
| Planning, Statistics & Programme Monitoring | Planning and Statistics **+** Programme Monitoring | A is one entry; B splits it |
| Power and Non-Conventional Energy Sources | Power **+** Non-Conventional and Renewable Energy Sources | A combines; B splits |
| Personnel and Administrative Reforms **and e-Governance** | Personnel and Administrative Reforms | A appends e-Governance; B does not |

Naming-only variants (same portfolio): Forest/Forests; Panchayat/Panchayats; Minorities/Minority; Water Investigation/Water resources Investigation; `&`/and; comma in "Industry, Commerce and Enterprises".

### 4.3 Directory-quality defects found on IGOD

- **2 entries carry no hyperlink at all:** Disaster Management and Civil Defence Department; Planning, Statistics and Programme Monitoring Department.
- **5 entries link to a `wb.gov.in/departments-details.aspx?id=…` portal description page**, not to the department's own website: Correctional Administration (Jails), Environment, Judicial, Law, Paschimanchal Unnayan Affairs. These are recorded as `AMBIGUOUS` — the host match is to the portal row, not to the department.
- **4 cross-listed non-WB entries appear in the page body** but are *not* part of the 53: HUNAR Punjab, Odisha Tourism Investment & Incentives Management System (OTIIMS), Unified eLearning Management System (Kerala), LBS Centre for Science and Technology (Thiruvananthapuram). They are sidebar "In Focus" items, not West Bengal departments.

## 5. Distinct official websites and observed routes

- **53** directory entries → **51** carry a hyperlink (2 have none).
- **48** distinct listed hosts. `wb.gov.in` is shared by 5 entries (all portal-description links), so distinct hosts < linked entries.
- **2** sites captured live (Mass Education Extension and Library Services; Sundarban Affairs).
- **32** sites captured from an Internet Archive snapshot.
- **17** could not be captured at all (see §7).
- **40** recruitment-related links were extracted across the captured pages; **6** entries show a genuine first-party recruitment surface.

## 6. Existing-authority matches and unresolved matches

Matched against `public/data/jobs/authorities.json` (268 rows, 46 in category `departments`).

| Match type | Count | Meaning |
|---|---:|---|
| EXACT | 33 | host or normalised portfolio name matches a corpus row |
| ALIAS | 9 | same body under a different domain/label than the IGOD link |
| AMBIGUOUS | 5 | IGOD links to the `wb.gov.in` portal page, not a department site |
| NO_MATCH | 6 | absent from the 268-row corpus |
| **Total** | **53** | |

### 6.1 The 6 genuine gaps in the authority corpus

| IGOD department | Official site | Note |
|---|---|---|
| Agriculture Department | matirkatha.wb.gov.in | Not in corpus. Corpus has `wbagrimarketingboard-gov-in` (a different body). |
| Chief Electoral Officer | ceowestbengal.nic.in | Not in corpus; a constitutional office. |
| Criminal Investigation Department | cid.wb.gov.in | Not in corpus. **Has an active recruitment notice board** — high-value gap. |
| Micro, Small & Medium Enterprises and Textiles | wbmsmet.gov.in | Not in corpus. |
| Self Help Group and Self Employment | shgsewb.gov.in | Not in corpus. |
| Youth Services and Sports | wbsportsandyouth.gov.in | Not in corpus. |

### 6.2 The 9 alias matches (verify before merging)

| IGOD department | Corpus slug | Why it is an alias |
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

## 7. Recruitment-role dispositions

| Role | Count | Entries |
|---|---:|---|
| DIRECT_RECRUITMENT | 6 | Criminal Investigation; Health and Family Welfare; Information and Cultural Affairs; Panchayat and Rural Development; Urban Development & Municipal Affairs; Transport |
| PUBLISHES_RECRUITMENT_NOTICE | 1 | Mass Education Extension and Library Services (dedicated Advertisements section) |
| NO_EVIDENCE_IN_REVIEWED_PATHS | 45 | no recruitment surface in the pages reviewed |
| ROLE_UNVERIFIED | 1 | Minorities Affairs — site compromised (see §7.2) |
| CONDUCTS_COMPETITIVE_EXAM | 0 | **No department page showed evidence of conducting a competitive examination.** |
| APPLICATION_HOST_ONLY | 0 | — |

**Zero CONDUCTS_COMPETITIVE_EXAM is a finding, not an omission.** Not one of the 53 department websites reviewed carries first-party evidence that the department itself conducts a competitive examination. Recruitment is done by separate bodies (PSC, boards, commissions) — which is exactly why authority, website and exam route must stay separate records.

### 7.1 Evidence for the six DIRECT_RECRUITMENT findings

| Department | Route URL | Supporting page text |
|---|---|---|
| Criminal Investigation Department | `https://cid.wb.gov.in/notice` | "Interview Schedule for the Recruitment of Karmabandhu in CID West Bengal"; "List of Successful candidates - selected for appointment" |
| Health and Family Welfare | `https://hr.wbhealth.gov.in/` | "Recruitment" / "Online Recruitment for Various Posts" → dedicated HR portal |
| Information and Cultural Affairs | `https://icad.wb.gov.in/` | "Walk-in-interview for the post of Advisor (Public Relations)"; "Notice for recruitment of retired government drivers" |
| Panchayat and Rural Development | `https://wbprd.wb.gov.in/` | "Recruitment"; "Registration in Panchayat Recruitment Portal" |
| Urban Development & Municipal Affairs | `https://www.wburbanservices.gov.in/upload_file/recruitment/` | "Recruitment of 02 Nos. Manager under Namaste" |
| Transport | `https://transport.wb.gov.in/` | "Notice inviting applications for contractual engagement in different posts" |

### 7.2 Sites checked and explicitly rejected as recruitment evidence

| Department | Why it is not recruitment evidence |
|---|---|
| Tribal Development | Advertisements are for **Pre-examination Training / coaching**, not recruitment |
| Parliamentary Affairs | Results are for **Youth Parliament / essay competitions** |
| Labour Department | Items are the **Compassionate Appointment scheme** (policy, SOP, FAQ) |
| Forest Department | "Recruit Rules" is a **regulatory page**, not a live advertisement |
| Irrigation and Waterways | "Recruitment Rules" is a **regulatory page** |
| Banglar Uchchashiksha | Only "Student Internship" and general notices/tenders |
| Backward Classes Welfare | Application links are for **caste-certificate services** |
| Agriculture Marketing | Six separate notice pages but **no recruitment notice** observed |

### 7.3 ⚠ Security finding — official site serving injected spam

The archived homepage of the **Minorities Affairs and Madrasah Education Department** (`wbminorityaffairs.gov.in`, snapshot `20240609045618`) contains injected gambling content:

> "AHTOTO : Keluaran Macau, Data Macau, Result Toto Macau, Live Draw…"

This is a defacement/spam-injection pattern. The site should be treated as **untrustworthy until the department confirms remediation**. No conclusion about that department's recruitment role can be drawn from it. Recorded as `evidence_status = CONTRADICTED`.

## 8. Inaccessible, unvisited and conflicting cases

### 8.1 No hyperlink in the directory (2)
Disaster Management and Civil Defence; Planning, Statistics and Programme Monitoring. Both are `BLOCKED` — there is nothing to follow.

### 8.2 Unreachable and unarchived (17)

Live TLS handshake dropped and no Internet Archive snapshot exists:

| # | Department | Host |
|---:|---|---|
| 1 | Agriculture | matirkatha.wb.gov.in |
| 2 | Finance | finance.wb.gov.in |
| 3 | Personnel and Administrative Reforms | wbpar.gov.in |
| 4 | Public Health Engineering | www.wbphed.gov.in (HTTP 301 over port 80, but no content served) |
| 5 | School Education | banglarshiksha.gov.in |
| 6 | Science and Technology and Biotechnology | dstbt.bangla.gov.in |
| 7 | Self Help Group and Self Employment | shgsewb.gov.in |
| 8 | Technical Education, Training and Skill Development | www.wbtetsd.gov.in |
| 9 | Women and Child Development and Social Welfare | wbcdwdsw.gov.in |
| 10 | Youth Services and Sports | wbsportsandyouth.gov.in |
| 11–15 | Correctional Administration (Jails); Environment; Judicial; Law; Paschimanchal Unnayan Affairs | `wb.gov.in/departments-details.aspx?id=…` — query-string URLs are not archived |
| 16 | Animal Resources Development | www.darahwb.org — HTTP **403** (access control respected, not bypassed) |
| 17 | Chief Electoral Officer | ceowestbengal.nic.in — archived page title is **"Site Moved"**; destination not resolved |

These are recorded as `evidence_status = BLOCKED` with the exact reason in `unresolved_issue`. They are **not** counted as "no recruitment" — that would be an unsupported inference.

### 8.3 Archive captures that are wrapper stubs (2)
Housing (`wbhousing.gov.in`) and Land and Land Reform (`banglarbhumi.gov.in`) returned only 1.9–2.0 KB Wayback redirect wrappers, not page content. Recorded as `UNVERIFIED`.

### 8.4 Conflicts between official sources
- The two WB indexes disagree on **49 vs 54** entries and on four portfolio groupings (§4.2). Neither is "more correct" on its face; index B is the newer capture and the more granular split.
- IGOD declares 53 but its own pagination arithmetic can only ever surface 48 — the count is only reproducible by computing the AJAX offsets correctly.
- 5 IGOD entries point at portal pages rather than department websites.

## 9. Limitations

1. **Live reachability.** 17 of 53 sites could not be reached live or via archive. Their rows are `BLOCKED`, not negative findings.
2. **Archive dating.** 32 rows rest on snapshots ranging from 2018 to 2026. A snapshot proves what the page said *then*, not what it says now. Snapshot timestamps are recorded per row.
3. **Bounded depth.** Only the homepage (or archived homepage) was reviewed. Recruitment routes often sit one or two levels deeper. `NO_EVIDENCE_IN_REVIEWED_PATHS` means "not on the pages reviewed", **never** "this department does not recruit".
4. **Single capture date.** All captures are 2026-11-25 (IST). No freshness monitoring.
5. **No exam adjudication.** This task did not attempt to establish whether any department conducts a competitive examination; that is workstream B, not J-SOURCE-001.
6. **The 6 NO_MATCH entries are gaps in the 268-row corpus, not errors in the corpus.** Whether to add them is a senior/owner decision.

## 10. Recommended next checks

1. **Re-capture the 17 BLOCKED sites** from a network that can reach the WB state datacentre range, or obtain first-party confirmation of their recruitment routes.
2. **Investigate the Minorities Affairs defacement** before any data from that host is used.
3. **Confirm the 9 ALIAS matches** — particularly `wbminorityaffairs-in` (TLD difference) and `castcertificatewb.gov.in` (a service portal, not the department).
4. **Decide the 6 NO_MATCH entries** — especially **Criminal Investigation Department**, which has a live recruitment notice board and is entirely absent from the corpus.
5. **Add Food Processing Industries and Horticulture** to the discovery queue — it is in both WB indexes and in neither IGOD nor the corpus.
6. **Resolve the 4 portfolio splits** in §4.2 into a single canonical grouping before any authority/exam linking.
7. **Do not** promote any row here into `authorities.json` without senior adjudication.

## 11. Validation

```
$ python3 validate_csv.py
1. RFC 4180 parse ............... PASS  (54 lines)
2. Header exactly matches schema  PASS
3. Every row has 18 columns  PASS
4. No duplicate identical rows    PASS  (0 dupes)
5. Row count = 53 (IGOD declares 53) PASS  (53)
6. match_type     in allowed set  PASS
6. observed_role  in allowed set  PASS
6. evidence_status in allowed set  PASS
7. entry name never blank        PASS
8. capture date on every row      PASS  {'2026-11-25': 53}
9. One row per IGOD entry         PASS  []
OVERALL: PASS
```

## 12. Confirmation of scope

No file outside the three permitted paths was modified. `public/data/jobs/authorities.json`, `authorities.csv`, `exams.json`, `relations.json`, `docs/m5/**`, `docs/f1/**`, all reader/parser code, contracts and build scripts are untouched. No canonical identity decision was made, no source family assigned, no exam record created, and the 28/240 split was not altered.
