# J-SOURCE-002 — West Bengal IGOD Boards / Undertakings

**State:** senior reviewed and accepted with qualifications for the bounded 21-entry discovery batch. The original junior submission snapshot is preserved; see [Senior Review Addendum](SENIOR_REVIEW.md) for controlling adjudications.  
**Base branch:** `jobs/m5-primary-recovery` @ `59eb99052120d5fd9cf8aacbb11376bb45b88cb2`  
**Working branch:** `work/junior-m5-J-SOURCE-002`, starting SHA `8943cfb4f375066f7242d681bbcf06dee228958b`  
**Scope:** the IGOD West Bengal Boards / Undertakings page, the Corporations/Boards section of the WB Government Directories page, the 268-row authority identity corpus for comparison only, and the accepted J-SOURCE-001 53-row department register for overlap comparison only. This is **not** a claim that the West Bengal source universe is complete.

## 1. Executive result

The live IGOD page displayed **21 Results**. I extracted **21 direct parent organization cards exactly once**, including the three entries with no official-site hyperlink. **18** cards contain a linked destination; **7** of those linked destinations yielded a first-party page in this sandbox and **11** did not (8 TLS timeouts, 2 DNS failures, and one observed redirect to a 404). The 21-row CSV denominator is therefore reproducible from the live page.

A subordinate `Others (1)` expansion under the SC/ST & OBC Development and Finance Corporation exposes one additional child listing, **Sabooj Sathi (Bi-cycle Distribution Scheme)**. It is not one of the page's 21 direct organization results and does not appear as a direct Boards / Undertakings card. I captured it separately and have **not** silently added it to the 21-row denominator; see §8 for the senior's scope decision.

The latest WB Government directories archive capture available from CDX is dated **2026-08-20**, but the page itself says it was last updated **30 April 2022**. The current live WB page timed out by HTTPS and HTTP and failed in the page fetch tool; consequently the WB comparison is explicitly an **archived, stale cross-check**, not a current live count. Its Corporations/Boards section has **18 links**.

Comparison results: **4 confirmed name/identity overlaps**, **1 unresolved potential match**, **13 WB-directory entries with no identified IGOD pair**, and **16 IGOD entries with no confirmed WB-directory counterpart**. If the unresolved WBIIDC/directory item is later paired, the union is 34 identities; while it remains unresolved, preserve 35 listing identities. Do not collapse the two lists to their counts.

CSV comparison totals: **EXACT 11 / POSSIBLE 1 / AMBIGUOUS 3 / NO_MATCH 6**. Primary `observed_role` values: **DIRECT_RECRUITMENT 1 / PUBLISHES_RECRUITMENT_NOTICE 2 / NO_EVIDENCE_IN_REVIEWED_PATHS 4 / ROLE_UNVERIFIED 14**. Evidence status: **VERIFIED 3 / PARTIALLY_VERIFIED 4 / BLOCKED 11 / UNVERIFIED 3**. Three official recruitment/notice routes are recorded; none is evidence that an application is currently open.

## 2. Repository and task preflight

Before editing, I verified:

- Repository remote: `https://github.com/eduapexia-hub/apexia.git` (`eduapexia-hub/apexia`).
- Live development ref at preflight: `jobs/m5-primary-recovery` = `59eb99052120d5fd9cf8aacbb11376bb45b88cb2`.
- Existing assigned remote branch: `work/junior-m5-J-SOURCE-002` = **exactly** `8943cfb4f375066f7242d681bbcf06dee228958b`.
- The J-SOURCE-002 packet on the development branch states the same task ID, allowlist, exact starting SHA, scope, enum values and one-row-per-direct-IGOD-entry rule as the assignment. No material mismatch found.
- The local working branch was created from that exact remote ref; its initial tree was clean. No rebase, reset, force-push, base change or development-branch write was made.
- The development branch records J-SOURCE-001 as accepted with qualifications for its bounded 53-department register only. Its CSV and README were read from the task base for overlap comparison; neither was edited.
- Corpus comparison input: `public/data/jobs/authorities.json` at task base, **268 rows**, SHA-256 `407be7d487d8b5c9a79b0ebdce258dd8968c2bc20b74bfcbf13f6b8e03f692b1`.
- J-SOURCE-001 comparison input: `docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY.csv` at task base, **53 rows**, SHA-256 `60dc985ae6e2f333f459a97ea79c98818690915d6dc558dbf4c7877c2d864ea9`.

No canonical authority data, other task output, parser, source family, application code, database, migration, deployment or control-centre queue was edited.

## 3. Sources and capture method

| Source | URL / retrieval | Finding and retained evidence |
|---|---|---|
| IGOD Boards / Undertakings | [live page](https://igod.gov.in/sg/WB/E011/organizations) | HTTPS GET returned 200, final URL unchanged, 43,188 bytes; heading `Boards / Undertakings - West Bengal`, page text `21 Results`. Raw response: `captures/igod_wb_boards_organizations.html`. SHA-256 `d2c8b83c598452f687d752929fdce801b694342cad182f52794698b7b25d1f4f`. |
| Parsed IGOD direct cards | Derived only from retained live page | `captures/igod_entries_extracted.json`; 21 direct cards and exact IGOD hrefs; it references the raw page hash. |
| WB Government directories | [live page](https://wb.gov.in/government-directories.aspx) | Direct HTTPS TLS handshake timed out; HTTP attempt timed out without redirect; Arena page fetch failed. No TLS bypass, proxy, alternate origin or credential was used. |
| WB directory archive index | [Internet Archive CDX query](https://web.archive.org/cdx/search/cdx?url=wb.gov.in/government-directories.aspx&output=json&filter=statuscode:200&filter=mimetype:text/html&collapse=digest) | Captured CDX JSON in `captures/wb_government_directories_cdx.json`; latest 200 HTML timestamp in the returned results: `20260820060418`. |
| WB directory archive replay | [2026-08-20 snapshot](https://web.archive.org/web/20260820060418/https://wb.gov.in/government-directories.aspx) | Raw replay HTML: `captures/wb_government_directories_20260820_replay.html`; 112,420 bytes; SHA-256 `09a09fdbd9846e5e6786380e39491f16b7ecc34d6dc31a97c0658b4fa86d622d`. The captured page's own footer says `Last updated on: Saturday, 30th April 2022`. |
| Authority corpus | `public/data/jobs/authorities.json` at base SHA | Comparison only; 268 rows; no additions or edits. |
| Accepted J-SOURCE-001 department register | `docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY.csv` at base SHA | Overlap comparison only; 53 rows; no edits. No exact board/undertaking identity overlap was found; department labels such as Transport are not treated as the separate West Bengal Transport Corporation. |

Requests used standard TLS certificate validation. A public CA bundle was built from the IGOD-served certificate chain because the system chain was incomplete; certificate verification stayed enabled. No passwords, cookies, forms, CAPTCHA, proxy, TLS bypass or aggressive retries were used. Official-site landing pages were requested once (concurrency capped at three); after a connection error, no repeated retry ladder was run. Raw response material, exact time, method, status, redirect chain and SHA-256 where available are catalogued in `captures/manifest.json`.

**Clock note:** the capture process reported an Asia/Kolkata wall-clock date of 2026-11-26 (the manifest preserves those exact returned timestamps). The dated report filename follows the session filing date. Because the runtime clock and session date anchor conflict, the manifest flags this rather than backdating evidence; senior review should reconcile before relying on the calendar day. The capture times themselves are retained verbatim.

## 4. IGOD live denominator and direct rows

The live page contains 21 direct `.search-row` organization cards and separately exposes a child category within the SC/ST & OBC Corporation card. The full exact label and destination for every direct card are in the CSV and raw HTML. Three direct entries have no `a.search-title[href]`: Board of Primary Education; Haldia Petrochemicals Limited; and West Bengal Industrial Development Corporation (WBIDC).

### Direct IGOD results and linked destinations

| # | Exact IGOD label | IGOD-listed official-site destination |
|---:|---|---|
| 1 | Board of Primary Education, West Bengal | — no link on captured card |
| 2 | Haldia Petrochemicals Limited (HPL), Kolkata, West Bengal | — no link on captured card |
| 3 | Siliguri Jalpaiguri Development Authority (SJDA), West Bengal | `https://www.sjda.org` |
| 4 | State Load Despatch Center (SLDC), Howrah, West Bengal | `https://www.wbsldc.in` |
| 5 | The West Bengal Power Development Corporation Limited (WBPDCL), West Bengal | `https://www.wbpdcl.co.in` |
| 6 | West Bengal Biodiversity Board (WBBB), West Bengal | `https://wbbb.wb.gov.in` |
| 7 | West Bengal Board of Secondary Education (WBBSE), West Bengal | `https://wbbse.wb.gov.in` |
| 8 | West Bengal Electronics Industry Development Corporation Limited (WEBEL), West Bengal | `https://www.webel.in` |
| 9 | West Bengal Forest Development Corporation Ltd. (WBDFC), Kolkata, West Bengal | `https://www.wbfdc.com` |
| 10 | West Bengal Highway Development Corporation Limited (WBHDCL), West Bengal | `https://wbhdcl.gov.in` |
| 11 | West Bengal Housing Infrastructure Development Corporation Limited, (WBHIDCO), West Bengal | `https://www.wbhidcoltd.com` |
| 12 | West Bengal Industrial Development Corporation (WBIDC), West Bengal | — no link on captured card |
| 13 | West Bengal Industrial Infrastructure Development Corporation (WBIIDC), West Bengal | `https://wbiidc.wb.gov.in` |
| 14 | West Bengal Joint Entrance Examinations Board, West Bengal | `https://wbjeeb.in` |
| 15 | West Bengal Khadi & Village Industries Board, West Bengal | `https://www.wbkvib.org.in` |
| 16 | West Bengal Pollution Control Board (WBPCB), West Bengal | `https://www.wbpcb.gov.in` |
| 17 | West Bengal SC, ST & OBC Development and Finance Corporation, West Bengal | `https://wbbcdev.gov.in` |
| 18 | West Bengal State AIDS Prevention & Control Society, Kolkata, West Bengal | `https://wbsapcs.wbhealth.gov.in` |
| 19 | West Bengal Taxation Tribunal | `https://wbtt.wb.gov.in` |
| 20 | West Bengal Tourism Development Corporation Ltd., West Bengal | `https://www.wbtdcl.com` |
| 21 | West Bengal Transport Corporation, West Bengal | `https://wbtconline.in/home` |

18 linked site destinations were attempted. Seven yielded a 200 HTML response: SJDA, WBDFC, WBHIDCO, WBJEEB, WBKVIB, WBSAPCS and WBTC. Eleven were not verified: SLDC, WBPDCL, WBBB, WBBSE, WEBEL, WBHDCL, WBIIDC, WBPCB, the SC/ST & OBC Corporation, Taxation Tribunal and WB Tourism Development Corporation. Eight timed out during TLS, two had temporary DNS failures, and the remaining WBTDCL link returned an observed 301 to `https://wbtdcl.wbtourismgov.in/home`; a normal GET to that redirect target returned 404. The 301 target is not treated as a successful final site capture or recruitment page.

## 5. WB Government Corporations/Boards cross-check

The archived page has **18 links** in the exact `Corporations/Boards` section. Four name/identity overlaps with the 21 IGOD entries are supportable from the two directory labels and their first-party listed destinations:

| WB Government directory label | WB directory destination | IGOD counterpart | Basis / limitation |
|---|---|---|---|
| HaldiaPetro Chemicals Ltd. | `http://www.haldiapetrochemicals.com/` | Haldia Petrochemicals Limited (HPL) | Company-name match; the IGOD card itself has no destination. |
| West Bengal Electronic Industry DevelopmentCorporation Limited (WEBEL) | `https://webel.in/` | West Bengal Electronics Industry Development Corporation Limited (WEBEL) | Name and destination domain match; spelling/spacing differ in the WB page label. |
| West Bengal Pollution Control Board (WBPCB) | `https://www.wbpcb.gov.in/` | West Bengal Pollution Control Board (WBPCB) | Name and host match. |
| West Bengal Forest Development Corporation Ltd | `http://www.wbfdc.com/` | West Bengal Forest Development Corporation Ltd. (WBDFC) | Name and host match; WB page uses HTTP. |

**Unresolved potential overlap:** the WB page says **West Bengal Industrial Infrastructure Development Corporation** but links to `https://www.wbidc.com/`. IGOD has two separate results: **West Bengal Industrial Development Corporation (WBIDC)** with no link, and **West Bengal Industrial Infrastructure Development Corporation (WBIIDC)** linked to `wbiidc.wb.gov.in`. The corpus has `wbidc-com` for the *Industrial Development* corporation, but that is not proof that the WB directory's differently named listing points to the same entity as IGOD WBIIDC. The destination/name conflict remains unresolved; no match is forced.

### All 18 archived WB directory entries

The following are the labels and original destinations encoded in the 2026-08-20 archive capture. Four raw `href` attributes end in incidental ASCII whitespace; table URLs below trim only that trailing whitespace for readability. The raw HTML remains authoritative for exact attribute bytes.

| # | WB Government `Corporations/Boards` label | Destination encoded by the archived page |
|---:|---|---|
| 1 | Greater Calcutta Gas Supply Corporation Limited (GCGSCL) | `https://gcgscl.org/` |
| 2 | Haldia Development Authority (HDA) | `https://www.hda.gov.in/` |
| 3 | ICICI West Bengal Infrastructure Development Corporation (IWIN) | `https://www.easyleadz.com/company/icici-west-bengal-infrastructure-development-corporation-iwin` |
| 4 | Kolkata Municipal Corporation | `https://www.kmcgov.in/KMCPortal/jsp/KMCPortalHome1.jsp` |
| 5 | Kolkata Metropolitan Development Authority | `https://kmda.wb.gov.in/` |
| 6 | HaldiaPetro Chemicals Ltd. | `http://www.haldiapetrochemicals.com/` |
| 7 | HUDCO NIWAS | `https://kmda.wb.gov.in/` |
| 8 | West Bengal Electronic Industry DevelopmentCorporation Limited (WEBEL) | `https://webel.in/` |
| 9 | West Bengal Pollution Control Board (WBPCB) | `https://www.wbpcb.gov.in/` |
| 10 | W.B. Minority Development Finance Corporation Ltd. | `http://www.wbmdfc.org/` |
| 11 | Barrackpore Sub-division Official Site | `http://www.barrackpore.gov.in/HTM/index.html` |
| 12 | West Bengal Forest Development Corporation Ltd | `http://www.wbfdc.com/` |
| 13 | West Bengal Industrial Infrastructure Development Corporation | `https://www.wbidc.com/` |
| 14 | West Bengal State Electricity Transmission Company Ltd.: | `http://www.wbsetcl.in/` |
| 15 | CESC Ltd. | `https://www.cesc.co.in/` |
| 16 | DPSC Ltd. | `http://www.indiapower.com/` |
| 17 | West Bengal State Electricity Distribution Company Ltd. | `https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/Home.html` |
| 18 | The Durgapur Projects Limited | `https://dpl.net.in/` |

The 13 definite WB-only labels are GCGSCL; HDA; IWIN; Kolkata Municipal Corporation; Kolkata Metropolitan Development Authority; HUDCO NIWAS; W.B. Minority Development Finance Corporation; Barrackpore Sub-division Official Site; WB State Electricity Transmission Company; CESC; DPSC; WB State Electricity Distribution Company; and Durgapur Projects Limited. IWIN is linked to the third-party EasyLeadz domain; no vendor page was visited. `HUDCO NIWAS` and KMDA share the same destination URL in the WB directory; they are not therefore treated as one identity. The Minority Development Finance Corporation is not equated with IGOD's separate SC/ST & OBC corporation.

The 16 definite IGOD-only labels are Board of Primary Education; SJDA; SLDC; WBPDCL; WBBB; WBBSE; WBHDCL; WBHIDCO; WBIDC; WBJEEB; WBKVIB; SC/ST & OBC Development and Finance Corporation; State AIDS Prevention & Control Society; Taxation Tribunal; Tourism Development Corporation; and Transport Corporation. WBIIDC remains the one unresolved candidate on the IGOD side.

## 6. Identity matches against the 268-row corpus

| Match classification | Rows | Treatment |
|---|---:|---|
| EXACT | 11 | Exact organization name and/or directory-linked host corresponds to one existing corpus identity row; see CSV `authority_slug_match`. |
| POSSIBLE | 1 | WBTC's IGOD target host matches the separate `wbtconline-in` *online portal* record; corpus also has `wbtc-co-in` as the corporation. The authority-to-portal relationship is not collapsed. |
| AMBIGUOUS | 3 | Board of Primary Education (four primary/legacy/alternate corpus entries, no IGOD href); WBIIDC vs the separate WBIDC corpus name/host; SC/ST & OBC corporation vs the differently named Minorities Development & Finance Corporation. |
| NO_MATCH | 6 | Haldia Petrochemicals, SLDC, Biodiversity Board, Highway Development Corporation, Khadi & Village Industries Board, and Taxation Tribunal: no matching corpus identity row found. This is not a claim those bodies do not exist. |

No new slug was invented and no corpus row was added, removed, renamed or reassigned. A corpus route such as the WBPDCL `/careers` URL was not treated as live evidence because the IGOD target could not be fetched; it remains a comparison lead only.

## 7. Recruitment routes and role evidence

The task packet and project-control definitions permit one `observed_role` per CSV row. The single code records the best supported primary recruitment-route classification; other first-party facts stay in reviewer notes and this section. No application portal was submitted to, and no PDF was OCR'd or downloaded.

| IGOD entry | Primary CSV role | First-party route/evidence | Boundary |
|---|---|---|---|
| West Bengal Joint Entrance Examinations Board | `DIRECT_RECRUITMENT` | `https://wbjeeb.in/employment/` lists `RECRUITMENT TO THE POST OF ‘OFFICER-ON-SPECIAL-DUTY’ (OSD) PURELY ON TEMPORARY AND CONTRACTUAL BASIS AT WEST BENGAL JOINT ENTRANCE EXAMINATIONS BOARD`; page lists 24.01.2025. The notice PDF is linked at `https://wbjeeb.in/wp-content/uploads/2025/01/Advt.-for-OSD.pdf` but was not downloaded. | Direct hiring is evidenced historically; no claim the 2025 vacancy remains open. The homepage title also explicitly says the Board conducts joint entrance examinations. That secondary role is recorded in the CSV reviewer note, not assigned as a second enum on the same row. |
| West Bengal Khadi & Village Industries Board | `PUBLISHES_RECRUITMENT_NOTICE` | `https://www.wbkvib.org.in/khadi/index.php/homepage/notices-tenders.html` lists, dated 02.03.2026, `Selection of Retired Employee on Contractual Basis (Group A & Group B) for West Bengal Khadi & Village Industries Board, As per Notification No: 180/ESTB (22)22-23 ,dated: 27.01.2026`. First-party linked PDF route: `https://www.wbkvib.org.in/khadi/download/Notice_pdfs/march_2026/30-A-ORDER%20(G-A%20%26%20B)_0001.pdf`. | PDF was not opened, so employer/issuer, application host and closing status are not independently verified. The role is limited to publishing a recruitment-labelled notice. |
| West Bengal State AIDS Prevention & Control Society | `PUBLISHES_RECRUITMENT_NOTICE` | `https://wbsapcs.wbhealth.gov.in/requirements/` lists `Recruitment for the vacant positions at pCoE & ART MCH`, dated 02/07/2024 to 15/07/2024; page links `https://wbsapcs.wbhealth.gov.in/wp-content/uploads/2024/07/Recruitment_pCoE__ART_MCH_02.07.2024.pdf`. | Historical listing only. Employer for those positions and current vacancy status not independently established; not classified as direct recruitment. |

Four fetched homepages (SJDA, WBDFC, WBHIDCO and WBTC) were checked for an explicit recruitment/career/job/employment surface. None was identified in the paths reviewed. `NO_EVIDENCE_IN_REVIEWED_PATHS` means **only that**; it does not mean the organisation never recruits. WBDFC procurement/tenders and appointment of an internal-audit firm are not staff recruitment. WBKVIB procurement notices are not treated as recruitment except for the explicitly titled retired-employee selection notice. No `APPLICATION_HOST_ONLY` role was established.

Role totals in the CSV are exclusive one-code-per-entry counts: `DIRECT_RECRUITMENT` 1; `PUBLISHES_RECRUITMENT_NOTICE` 2; `NO_EVIDENCE_IN_REVIEWED_PATHS` 4; `ROLE_UNVERIFIED` 14; `CONDUCTS_COMPETITIVE_EXAM` 0 as the primary CSV code; `APPLICATION_HOST_ONLY` 0. Separately, WBJEEB's captured homepage title explicitly states that it conducts joint entrance examinations, so one secondary role is evidenced and documented in its row note. The CSV does not double-count that fact as a second row or a second role value.

## 8. Nested IGOD child and other unresolved items

The captured SC/ST & OBC Corporation result has a nested `Others (1)` entry that links to `https://igod.gov.in/organization/3564/OTHR/list_all`. The raw HTML response (485 bytes; SHA-256 `12bbdbcf17c40a24ac064d4ef140a5b77888c85b04fcd0891fe4c3eba8d8947d`) contains one child listing: `Sabooj Sathi (Bi-cycle Distribution Scheme), West Bengal` → `https://wbsaboojsathi.gov.in`. A single ordinary HTTPS request to the child destination timed out during TLS. Because this is a scheme child inside the parent's nested `Others` category, not one of the 21 direct organization cards, it is **not a CSV row and does not change the 21-result denominator**. Senior should decide whether a follow-on task explicitly includes nested descendants.

Other unresolved decisions for senior:

1. Confirm whether the nested Sabooj Sathi scheme is outside J-SOURCE-002's direct Boards/Undertakings denominator, as treated here.
2. Resolve the WB Government directory's `Industrial Infrastructure` label → `wbidc.com` destination against IGOD's separate WBIDC (no href) and WBIIDC (`wbiidc.wb.gov.in`) entries. No merge is recommended without first-party ownership evidence.
3. Decide whether the four corpus rows for Board of Primary Education are one identity or distinct records; IGOD supplied no destination to select among them.
4. Resolve WBTC corporation identity vs the separately named `wbtconline.in` online portal.
5. Confirm that the SC/ST & OBC Corporation is distinct from the corpus's Minorities Development & Finance Corporation; the similar wording alone was not used as a match.
6. Re-run the WB Government cross-check from the live page when access is available; the archive is old by its own 2022 footer.
7. Review the WB Tourism 301 → `/home` 404 and determine whether any authoritative new route exists; none was guessed.
8. The Sandbox clock conflict is flagged in the manifest; confirm the authoritative capture date before archiving.

## 9. Capture manifest and retained evidence

`captures/manifest.json` records original URL, final URL where reached, redirect chain, retrieval status, Asia/Kolkata timestamp where captured, method, file path, content type/size and SHA-256 for the retained raw files. It also retains failed-request errors where no response body existed. There are **15 retained raw/derived capture files**, **2,356,951 bytes total**, and their hashes were verified by the validation command. The manifest does not hash itself (avoids self-reference). Raw HTML and archive index files remain under `captures/`; no screenshots or personal-data extracts were created.

Key hashes:

| Capture | SHA-256 |
|---|---|
| Live IGOD page | `d2c8b83c598452f687d752929fdce801b694342cad182f52794698b7b25d1f4f` |
| Extracted 21-card JSON | `413359d5821e9b6d8d1efae4eb867a9ea48bce576dc14cbf096328e8ae8e26ab` |
| WB archive replay page | `09a09fdbd9846e5e6786380e39491f16b7ecc34d6dc31a97c0658b4fa86d622d` |
| WB archive CDX response | `52f98c91312ef193820fe67ddcd8b178e5c18714df1c3fe1b05a7f5d8a0cf530` |
| WBJEEB employment page | `ed462c2d2398354e8512ff9890e6c56c37cf03143459f4af1bf5a37ad49412aa` |
| WBKVIB notices/tenders page | `fe40a0869a542828fe498da3b4dcf05a5733c1cb74a9b562379f443a7b54ee3c` |
| WBSAPCS requirements page | `219065436d63997ebf35320f9cdf00a5bbe24b0fe9073719d09ff356590db101` |

## 10. RFC 4180 CSV validation

Run from the repository root. This command checks CRLF record separators, exact header and width, all enums, unique direct IGOD labels/no identical rows, route format, role-route consistency, every evidence excerpt against retained rendered captures, and every capture-manifest hash.

```bash
python3 - <<'PY'
import csv, hashlib, io, json, pathlib, re, unicodedata
from collections import Counter
from html.parser import HTMLParser

CSV = pathlib.Path('docs/project-control/evidence/J-SOURCE-002/BOARD_UNDERTAKING_DISCOVERY.csv')
CAP = pathlib.Path('docs/project-control/evidence/J-SOURCE-002/captures')
EXPECTED = 'directory_source,directory_category,directory_entry_name,directory_entry_url,listed_official_site_url,observed_canonical_url,observed_host,authority_slug_match,match_type,official_recruitment_route_url,observed_role,evidence_status,evidence_capture_date,evidence_page_or_section,evidence_excerpt,reviewed_paths,unresolved_issue,reviewer_notes'.split(',')
MATCH = {'EXACT','ALIAS','POSSIBLE','NO_MATCH','AMBIGUOUS'}
ROLE = {'CONDUCTS_COMPETITIVE_EXAM','DIRECT_RECRUITMENT','PUBLISHES_RECRUITMENT_NOTICE','APPLICATION_HOST_ONLY','NO_EVIDENCE_IN_REVIEWED_PATHS','ROLE_UNVERIFIED'}
STATUS = {'VERIFIED','PARTIALLY_VERIFIED','UNVERIFIED','CONTRADICTED','BLOCKED','NOT_APPLICABLE'}
raw=CSV.read_bytes()
assert raw.endswith(b'\r\n'), 'CSV does not end with RFC 4180 CRLF'
rest=raw.replace(b'\r\n',b'')
assert b'\r' not in rest and b'\n' not in rest, 'bare CR/LF found outside RFC 4180 CRLF record separators'
with CSV.open('r',encoding='utf-8',newline='') as f:
    reader=csv.DictReader(f)
    rows=list(reader)
    assert reader.fieldnames==EXPECTED, f'header mismatch: {reader.fieldnames!r}'
assert len(rows)==21, f'expected 21 direct IGOD entries, got {len(rows)}'
assert all(len(r)==18 and None not in r for r in rows), 'record width mismatch'
tups=[tuple(r[h] for h in EXPECTED) for r in rows]
assert len(set(tups))==len(tups), 'duplicate identical CSV row'
assert len({r['directory_entry_name'] for r in rows})==21, 'duplicate IGOD label'
assert all(r['match_type'] in MATCH for r in rows)
assert all(r['observed_role'] in ROLE for r in rows)
assert all(r['evidence_status'] in STATUS for r in rows)
routes=[r for r in rows if r['official_recruitment_route_url']]
assert len(routes)==3, f'expected 3 evidence-backed route pointers, got {len(routes)}'
assert all(r['official_recruitment_route_url'].startswith('https://') and ' ' not in r['official_recruitment_route_url'] for r in routes)
assert all(r['official_recruitment_route_url'] for r in rows if r['observed_role'] in {'DIRECT_RECRUITMENT','PUBLISHES_RECRUITMENT_NOTICE'})

class VisibleText(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True); self.parts=[]; self.skip=0
    def handle_starttag(self,tag,attrs):
        if tag.lower() in {'script','style'}: self.skip+=1
    def handle_endtag(self,tag):
        if tag.lower() in {'script','style'} and self.skip: self.skip-=1
    def handle_data(self,data):
        if not self.skip: self.parts.append(data)
texts=[]
for p in CAP.glob('*.html'):
    parser=VisibleText(); parser.feed(p.read_bytes().decode('utf-8','replace'))
    texts.append(re.sub(r'\s+',' ',unicodedata.normalize('NFKC',' '.join(parser.parts))).strip())
for r in rows:
    excerpt=re.sub(r'\s+',' ',unicodedata.normalize('NFKC',r['evidence_excerpt'])).strip()
    assert any(excerpt in t for t in texts), f'excerpt not found in retained rendered captures: {r["directory_entry_name"]}'
manifest=json.loads((CAP/'manifest.json').read_text(encoding='utf-8'))
for c in manifest['capture_files']:
    b=(CAP/c['path']).read_bytes()
    assert len(b)==c['bytes'] and hashlib.sha256(b).hexdigest()==c['sha256'], f'capture hash mismatch: {c["path"]}'
assert len(manifest['capture_files'])==15
counts={k:Counter(r[k] for r in rows) for k in ('match_type','observed_role','evidence_status')}
assert counts['match_type']==Counter({'EXACT':11,'POSSIBLE':1,'AMBIGUOUS':3,'NO_MATCH':6})
assert counts['observed_role']==Counter({'ROLE_UNVERIFIED':14,'NO_EVIDENCE_IN_REVIEWED_PATHS':4,'DIRECT_RECRUITMENT':1,'PUBLISHES_RECRUITMENT_NOTICE':2})
assert counts['evidence_status']==Counter({'BLOCKED':11,'PARTIALLY_VERIFIED':4,'UNVERIFIED':3,'VERIFIED':3})
print('PASS RFC 4180: CRLF records; exact 18-column header; 21 data rows.')
print('PASS uniqueness: 21 unique IGOD labels; 0 duplicate identical rows.')
print('PASS enums and totals: match EXACT 11 / POSSIBLE 1 / AMBIGUOUS 3 / NO_MATCH 6.')
print('PASS roles: DIRECT_RECRUITMENT 1 / PUBLISHES_RECRUITMENT_NOTICE 2 / NO_EVIDENCE 4 / ROLE_UNVERIFIED 14.')
print('PASS evidence: VERIFIED 3 / PARTIALLY_VERIFIED 4 / BLOCKED 11 / UNVERIFIED 3.')
print('PASS routes: 3 absolute HTTPS URLs, no spaces; recruitment classifications have routes.')
print(f'PASS excerpts: {len(rows)}/{len(rows)} exact rendered substrings in retained captures.')
print(f'PASS capture manifest: {len(manifest["capture_files"])} file hashes verified.')
print('CSV SHA-256:',hashlib.sha256(raw).hexdigest())
print('OVERALL: PASS')
PY
```

**Actual result:**

```text
PASS RFC 4180: CRLF records; exact 18-column header; 21 data rows.
PASS uniqueness: 21 unique IGOD labels; 0 duplicate identical rows.
PASS enums and totals: match EXACT 11 / POSSIBLE 1 / AMBIGUOUS 3 / NO_MATCH 6.
PASS roles: DIRECT_RECRUITMENT 1 / PUBLISHES_RECRUITMENT_NOTICE 2 / NO_EVIDENCE 4 / ROLE_UNVERIFIED 14.
PASS evidence: VERIFIED 3 / PARTIALLY_VERIFIED 4 / BLOCKED 11 / UNVERIFIED 3.
PASS routes: 3 absolute HTTPS URLs, no spaces; recruitment classifications have routes.
PASS excerpts: 21/21 exact rendered substrings in retained captures.
PASS capture manifest: 15 file hashes verified.
CSV SHA-256: b22f0e7a42254b21706a3105414d9f42fc76ee338204fa33861348919856914e
OVERALL: PASS
```

## 11. Limitations

- WB Government current live page did not return; the comparison is to an August 2026 archive capture whose content states last update April 2022.
- Eleven of 18 IGOD-linked sites could not be inspected beyond the IGOD-listed URL/host. Their role remains `ROLE_UNVERIFIED`; this does not imply no role.
- Three IGOD cards have no link; official host and role are unresolved.
- The WBIDC/WBIIDC label and host conflict remains open; the WBTC online-portal/corporation distinction remains open.
- One nested IGOD child is surfaced outside the direct 21-row denominator pending senior scope decision.
- Three visible recruitment/notice pages establish historical published routes; they do not establish currently open vacancies, current application windows, or that the application is accepted by the same host.
- No first-party applicant form was submitted, no PDF was opened/OCR'd, and no application-host-only role was evidenced.
- This bounded board batch does not establish completeness of any West Bengal source universe and does not authorize canonical identity changes.

## 12. Senior review checklist and submission status

1. Verify the starting SHA and branch lineage; inspect only the four permitted output areas.
2. Re-run the RFC 4180 validation block from repo root and verify CSV and manifest hashes.
3. Confirm 21 direct IGOD cards exactly once, 18 linked targets, three no-link cards, and separately adjudicate the nested `Sabooj Sathi` child.
4. Recheck the archived WB Corporations/Boards list, its 18 link count, four confirmed overlaps, one unresolved candidate and stale 2022 footer; obtain a live capture if accessible.
5. Review all 11 access failures without treating them as negative recruitment findings; inspect WBTDCL redirect/404 and third-party IWIN listing.
6. Independently spot-check WBJEEB, WBKVIB and WBSAPCS route excerpts and the distinction between the publisher, employer, exam-conducting body and application host.
7. Decide identity questions in §8 before any canonical or source-family action; no such action is in this submission.

Junior state is **SUBMITTED only**. This report and PR request review, not merge or acceptance. No file outside the assigned J-SOURCE-002 allowlist was changed.


## Senior review addendum

The bounded submission was accepted with qualifications after PR #4 was merged. The original CSV and capture manifest remain the junior's submission snapshot; senior adjudications that supersede a submitted match label or resolve an identity distinction are recorded separately in [SENIOR_REVIEW.md](SENIOR_REVIEW.md). No canonical authority data or source-family assignment was changed. B1 and M5 remain open.
