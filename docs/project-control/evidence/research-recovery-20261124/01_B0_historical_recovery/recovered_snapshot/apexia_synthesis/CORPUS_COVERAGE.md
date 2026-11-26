# CORPUS COVERAGE — amendment A2

**20 files in. Zero orphans out.** Every file's contribution is named, and every
artefact can be traced back to the file and line it came from.

Machine-checked with `python3 ~/apexia_kit/tools/coverage_check.py`
(current result: `PASS — zero orphans`).

---

## 1. The twenty files

| # | File | Size | What it actually is | What was extracted from it | Where it lands |
|---|---|---|---|---|---|
| 1 | `1stSearch/Adhoc.pdf` | 1p · 154w | Ad-hoc warning notes | The "always link the official commission on every posting" rule; the legacy-domain warning (`wbpsc.gov.in`, `wbbpe.org`, `wbbprimaryeducation.org`) | Trust rules; the 6 legacy rows; the "apply only on the official site" scam shield |
| 2 | `1stSearch/CSV.pdf` | 2p · 511w | Exam table, 32 rows | **32 exam rows** with body, posts, stages, subjects | 32 of the 56 exam source rows → 35 canonical exams |
| 3 | `1stSearch/WebsiteLists` | 922w | Categorised site list | **58 hosts**; the 23-district list; the daily-tracking checklist | Universe; the 23 district rows; cadence design |
| 4 | `1stSearch/WB Competitive Exams List.md` | 2 139w | Exam list with official portals | 6 hosts; exam families | Exam entities; authority↔exam relations |
| 5 | `2search/CSV` | 882w | Exam table, **24** rows (not 23) | **24 exam rows** with A–Z posts, stages and full subject lists | The other 24 of the 56 rows; the syllabus hand-off copy |
| 6 | `2search/…Examinations Directory.pdf` | 8p · 2 224w | Exam directory prose | 5 hosts; per-exam narratives | Exam descriptions on Shelf 3 |
| 7 | `2search/…Exams Directory.md` | 2 498w | Same directory, markdown | 5 hosts; exam/portal pairings | Cross-check on #6 — where the two disagree, both claims are kept |
| 8 | `Ecosystem/Ecosystem D.pdf` | 3p · 694w | Master directory with verification tiers | **4 postal addresses**, the **[V]/[K] verification tiers**, parent departments for the principal bodies | Q12 contact blocks (4 addresses, 0 phones); `corpusTier` field; `parentDepartment` |
| 9 | `Ecosystem/EcosystemA.pdf` | 6p · 1 741w | Authority → parent → exam modality | 19 hosts; who conducts vs who merely publishes | `roles[]` (conducts / notices / employer / apply) |
| 10 | `Ecosystem/EcosystemB.pdf` | 9p · 2 310w | Sector sweep: departments, PSUs, co-op, power | 31 hosts; the "also check department sites" rule | Universe; COOL cadence group |
| 11 | `Ecosystem/EcosystemC.pdf` | 39p · 7 168w | The deepest file: per-authority field tables | **61 hosts**; each body's official site, application portal, admit-card page, result page, "conducts exams itself: yes/no"; **115 post rows** (15 Group A, 15 Group B, 85 Group C) | Universe; role tags; the Post entity at M1; Shelf 3's By-position view |
| 12 | `Test+recruitment/A` | 2 710w | Route map with WB-REC / WB-EMP IDs | **62 hosts**; the R1/R6 route idea; the **23-district recruitment table with exact paths**; the vendor note (TCS iON / ApplyThruNet) | The 23 WARM district watches; O2 vendor classification; the `roles[]` model |
| 13 | `Test+recruitment/B(Best).pdf` | 9p · 2 443w | Verification pass with evidence | 29 hosts; the "22 district sites share one pattern" finding; discontinuation dates | Confidence; the s3waas parser family; `status: legacy` |
| 14 | `WebsitesTotalJobs/Nice` | 1 551w | Ten-section checklist, widest list | **134 hosts**; the "do not get fooled" notes | Universe (largest single contributor); the scam shield |
| 15 | `WebsitesTotalJobs/BestOne` | 2 143w | Numbered body register (42→129) | **94 hosts**, most with a stated name | 94 display names verified against the corpus |
| 16 | `Volume 1.pdf` | 22p · 5 585w | Audit framework, first pass | The "a website may publish but not examine" rule set; ~50 department URLs | Trust rules; the departments category |
| 17 | `Volume 2.pdf` | 12p · 4 711w | District / local / university / PSU expansion | Five classification conclusions (districts are not examiners; health contractual ≠ board; university ≠ college service; tenders ≠ jobs; WBPRB's delegated role) | The five standing trust rules; categories |
| 18 | `Volume 3.pdf` | 5p · 2 406w | Universities and SPSEs | **31 state universities named** (corpus claims 31 — extraction returns 31); classification corrections | `data/named_bodies.json` |
| 19 | `Volume 4.pdf` | 9p · 3 298w | ULB / development authority / district judiciary | The ULB→WBMSC route; development authorities; the dcourts.gov.in replacement note; RERA/appellate bodies | Municipal category; `dcourts.gov.in` row; district-judiciary watches |
| 20 | `Volume 5.pdf` | 7p · 2 534w | **Consolidated register** | **7 role codes (R1–R7)**; the corpus's own **11 core authorities**; **CUR-001…004** active windows; **UNR-001** unresolved register | `data/registers.json`; the shelf-3 role tags; M5 seed list; the WEBCSC caution |

> Volume 5 ends mid-register in the supplied text. The corpus says so itself and
> invents nothing to fill the gap — `data/registers.json` carries that note verbatim
> in `sourceBoundaryNote`, and no missing row has been invented here either.

---

## 2. Row-level ledgers

### 2.1 Exam rows — 56 in, 35 out, 0 orphans

| Source | Data rows |
|---|---|
| `2search/CSV` | 24 |
| `1stSearch/CSV.pdf` | 32 |
| **total** | **56** |

Merges that the corpus itself implies, each recorded in `data/exams.json`:

- **WBCS** — `2search` lists Groups A, B, C and D as four rows; `1stSearch` lists one.
  These are four *services* of one examination, so they become one Exam with four
  variants. (5 source rows → 1 exam.)
- **WBP / KP SI and WBP / KP Constable** — `2search` fuses the two employers into one
  row each; `1stSearch` splits them. One exam each, with employer variants. (6 rows → 2.)
- **"Upper Primary TET & SLST"** — one corpus row covering two different selections,
  split into two exams. Split recorded.
- **WBMSC**, **Health Services**, **High Court clerical** — umbrella rows in `2search`,
  itemised in `1stSearch`. The umbrella stays as a parent exam and the itemised rows
  become child exams (`parentExam`). Nothing is lost and nothing is double-counted.

The blueprint's figures — 55 rows, 38 exams — were **wrong**. Measured: 56 and 35.

### 2.2 Post rows — 115, deferred to M1 by design

`EcosystemC` §C holds three post tables: **15 Group A**, **15 Group B**, **85 Group C**
(designation → department → recruiting authority → examination → qualification →
selection procedure). These become the `Post` entity and the Shelf 3 *By position*
view at M1. They are counted here so that the coverage claim is not "we will get to
it"; they are simply not needed to open the gate at M0.

### 2.3 Districts — 23 recruitment pages, exact paths

| Pattern | Districts |
|---|---|
| `/notice_category/recruitment/` | 21 (Alipurduar, Bankura, Birbhum, Cooch Behar, Darjeeling, Hooghly, Howrah, Jalpaiguri, Jhargram, Kalimpong, Malda, Murshidabad, Nadia, Paschim Bardhaman, Paschim Medinipur, Purba Bardhaman, Purba Medinipur, Purulia, Uttar Dinajpur, and the .nic.in hosts Dakshin Dinajpur) |
| `/notice/recruitment` | North 24 Parganas |
| `/recruitment` | South 24 Parganas |
| Home → Notices (no path) | Kolkata Collectorate |

### 2.4 Addresses — 4 in the corpus, 0 invented

| Body | Address (verbatim) | Carried on |
|---|---|---|
| WBPSC | 161-A, S. P. Mukherjee Road, Kolkata – 700 026 | `psc.wb.gov.in` |
| WBPRB | Araksha Bhaban (5th Floor), Block DJ, Sector-II, Salt Lake City, Kolkata – 700 091 | `prb.wb.gov.in` |
| WBHRB | Benfish Tower (1st & 2nd Floor), GN-31, Sector-V, Salt Lake, Kolkata – 700 091 | `hrb.wb.gov.in` |
| School Education Dept (HQ) | Bikash Bhavan, 5th Floor, Salt Lake, Kolkata – 700 091 | `banglarshiksha.gov.in` |

**Phones: zero. Emails: zero.** The owner's Q12 answer allows a contact block only
from official pages, and nothing is guessed. Where a field is absent the product
shows the official-page link and no field.

### 2.5 Named bodies with no URL — 31, never counted as reachable

`data/named_bodies.json`. The corpus says the state lists 31 universities; the
extraction returns 31, so the claim is confirmed rather than repeated.

**Also named with no URL, noted here so they are not lost** (full extraction at M1):
`WBPHIDCL` — named in Volume 5's own list of 11 core authorities, but the corpus
gives it no domain. It is a core recruiter that currently has nowhere to be watched,
and that is a fact worth carrying rather than papering over.

### 2.6 Registers — Volume 5, `data/registers.json`

- **R1–R7 role codes** → become the role tag model.
- **11 core authorities** (verbatim) → reconciled against the engine's HOT set in
  `UNIVERSE_RECONCILIATION.md` §1 row 5.
- **CUR-001 … CUR-004** (cut-off 18 Nov 2026) → seed material for M5. **Not
  published.** Each is re-read from its live source and gated before it appears.
- **UNR-001** → the Co-operative Service Commission's open question, now attached to
  the `webcsc.org` row.

---

## 3. What the corpus gave that no earlier build had

1. **`wbgdrb.org`** — the Group-D Recruitment Board, a principal recruiter, absent from
   all four prior AI builds.
2. **The 23-district path pattern** — the actual place where Anganwadi, NHM, ASHA and
   district-court jobs appear.
3. **The vendor distinction** — `applythrunet.co.in` sub-portals are vendors, not
   authorities; TCS iON is a delivery vendor, not a recruiter.
4. **The [V]/[K] verification tiers** — the corpus already graded its own confidence.
5. **CUR/UNR registers** — the corpus already separates "open window" from "unsolved".
6. **The R1–R7 role vocabulary** — so "who conducts" and "who publishes" are data, not
   prose.

---

## 4. Honesty ledger — what is still not known

| Item | State | When it resolves |
|---|---|---|
| 62 authority names | Expanded from the domain, flagged `nameVerified: false` | Owner confirmation, or M1's evidence pass |
| 24 rows with status `unverified` | Listed, described, never auto-published | When a source confirms them |
| 1 unresolved register entry (UNR-001) | Carried as unresolved | When the WEBCSC portal is confirmed live |
| Phones / emails | Zero in the corpus, zero in the product | Never — unless a future source states one |
| 86 of 214 hosts reachable today | Measured from one egress only | Re-measured at M5 (Worker) and M6 (Actions + Indian relay) |
| Volume 5's cut-off register | Seed only | M5, after re-verification |
