# Junior Session — J-SOURCE-003 West Bengal Statutory / Autonomous Bodies

**Session ID:** 2026-11-24-01
**Date/timezone:** 2026-11-24, Asia/Kolkata per governing system date; exact fetch-tool wall-clock is unavailable. The sandbox clock returned 2026-11-26 during the session; this discrepancy is disclosed below.
**Agent role:** Junior research / evidence submission; senior acceptance authority retained
**Repository:** `eduapexia-hub/apexia`
**Task branch:** `work/junior-m5-J-SOURCE-003`
**Exact starting SHA:** `6278e65f4ea61181cd89db4b814994b060aa8af4` (verified clean before edits)
**Evidence/result commit SHA:** `e1b45f9063790684382dc5ffdd64e23a384cd5ee`
**PR:** [#5 — J-SOURCE-003: West Bengal statutory/autonomous discovery](https://github.com/eduapexia-hub/apexia/pull/5), targets `jobs/m5-primary-recovery`; open and unmerged when opened.
**Junior status:** SUBMITTED for senior review only; not accepted.

## 1. User request and scope

Execute only J-SOURCE-003: reopen the IGOD West Bengal Statutory / Autonomous Bodies category at https://igod.gov.in/sg/WB/E051/organizations; reproduce the live count; capture each direct result exactly once; follow each listed destination safely; review shallow first-party recruitment/notice routes where accessible; compare with the exact-base 268-row authority corpus and the accepted J-SOURCE-001 and J-SOURCE-002 registers; create the task CSV, README, capture manifest/material captures and dated junior report; validate offline; submit a PR to `jobs/m5-primary-recovery` without merging.

No other category was researched. No canonical data, accepted task register, shared contracts, application/reader/parser code, database/migrations, deployment settings or senior-owned project-control records were edited.

## 2. Context recovered before editing

Read the current master governance prompt at `/home/user/uploads/APEXIA_JOBS_UNIVERSAL_MASTER_PROMPT_v84173(1).txt`; project-control `README.md`, `CURRENT_STATE.md`, `MASTER_ROADMAP.md`, `WORK_REGISTER.csv`, `BLOCKERS.md`, `DECISIONS.md`, `JUNIOR_TASKS.md`, `ACCEPTANCE_GATES.md`, `EVIDENCE_INDEX.md`, `FOUNDATION_AUDIT.md`, `SESSION_LOG.md`; `session-reports/README.md`; the latest senior reports Sessions 10 and 11; J-SOURCE-001 README/register; J-SOURCE-002 register and `SENIOR_REVIEW.md`.

The authoritative task packet allows only the J-SOURCE-003 CSV, README, captures/manifest and one dated junior session report. It limits work to E051, prohibits canonical changes and assigns senior review/acceptance. J-SOURCE-001 and J-SOURCE-002 were treated as overlap sources only. The senior J-SOURCE-002 WBIDC/WBIIDC distinction was preserved; no such identity was conflated with these E051 records.

## 3. Repository and branch verification

The J-SOURCE-003 task branch was freshly cloned to avoid unrelated staged state in an older J-SOURCE-002 workspace. Before editing:

- Repository remote: `https://github.com/eduapexia-hub/apexia.git`.
- Branch: `work/junior-m5-J-SOURCE-003`.
- HEAD: `6278e65f4ea61181cd89db4b814994b060aa8af4`.
- Working tree: clean.
- Remote branch tip was rechecked immediately before the evidence push and still equaled the exact assigned start SHA.
- Evidence commit parent is the exact assigned starting SHA; no rebase or history rewrite occurred.

Evidence commit `e1b45f9063790684382dc5ffdd64e23a384cd5ee` added the initial J-SOURCE-003 evidence bundle using only allowlisted paths. Subsequent allowlisted follow-up commits converted the retained material captures from Markdown notes to JSON capture records (to comply with the task packet's HTML/JSON capture constraint), finalized the dated report and normalized report whitespace. The evidence/result SHA remains the evidence commit above; the final PR head is verified separately in the final handover.

## 4. Live directory and denominator

The official IGOD page was reopened using Arena `fetch_page`, which returned **18 Results** and 18 direct cards. All 18 appear exactly once, in page order, in the CSV and the retained JSON rendered-text capture `docs/project-control/evidence/J-SOURCE-003/captures/igod-e051-organizations.json`. The sixteenth card, “Veterinary Council, West Bengal”, has no linked destination. No nested child category was displayed in the returned content.

Direct listed destinations and current fetch outcome:

| # | IGOD result | Listed destination | Outcome |
|---:|---|---|---|
| 1 | ASANSOL Durgapur Development Authority | https://addaonline.in/ | Content returned; spam-like page integrity concern. |
| 2 | Bankura District Police | https://bankurapolice.wb.gov.in/ | `Failed to fetch page (HTTP 500)` |
| 3 | Barasat Police District | https://barasatpolice.wb.gov.in/ | `Failed to fetch page (HTTP 500)` |
| 4 | Bidhannagar City Police | https://bidhannagarcitypolice.gov.in/ | `Failed to fetch page (HTTP 500)` |
| 5 | IPGME&R | https://www.ipgmer.gov.in/ | Content returned at `https://ipgmer.gov.in/`; redirect chain/headers not exposed. |
| 6 | Jalpaiguri Police | https://jalpaiguripolice.wb.gov.in/ | `Failed to fetch page (HTTP 500)` |
| 7 | Kolkata Metropolitan Development Authority | https://kmda.wb.gov.in/ | `Failed to fetch page (HTTP 500)` |
| 8 | Kolkata Police | https://www.kolkatapolice.gov.in/ | `Failed to fetch page` |
| 9 | Kolkata Traffic Police | https://kolkatatrafficpolice.gov.in/ | `Failed to fetch page (HTTP 500)` |
| 10 | M. R. Bangur Hospital | https://www.mrbangurhospital.org/ | Content returned. |
| 11 | Murshidabad Police | https://murshidabadpolice.wb.gov.in/ | `Failed to fetch page (HTTP 500)` |
| 12 | New Town Kolkata Development Authority | https://www.nkdamar.org/ | Content returned at `https://nkdamar.org/`; redirect chain/headers not exposed. |
| 13 | Purba Medinipur District Police | https://www.purbamedinipurpolice.gov.in/ | Content returned. |
| 14 | Purulia District Police | https://purulia.wb.gov.in/ | `Failed to fetch page` |
| 15 | Service Record Monitoring System | https://wbaasprofile.gov.in/ | `Failed to fetch page` |
| 16 | Veterinary Council | No link displayed | Not attempted; no alternate URL guessed. |
| 17 | West Bengal Police | https://wbpolice.gov.in/ | `Failed to fetch page (HTTP 500)` |
| 18 | West Bengal State Council of Higher Education | https://wbsche.wb.gov.in/ | `Failed to fetch page (HTTP 500)` |

The 12 failures are fetch-tool outcomes, not verified origin HTTP results, and remain unresolved/non-negative. No request was repeated. Three first-party notice routes were additionally inspected: ADDA's linked 2025 interview page, IPGME&R `/notice_tender`, and M. R. Bangur Hospital `/notice.php`. No PDF was opened or OCRed.

## 5. Identity comparison and role findings

### Authority identity

Against `public/data/jobs/authorities.json` (268 rows at the exact task base):

- **EXACT — 4:** ADDA (`asansol-durgapur-development-authority`; the core authority name is exact after removing IGOD's appended `, West Bengal` jurisdiction suffix, and no host is assigned); KMDA (`kmda-wb-gov-in`, exact name and IGOD-linked host); Kolkata Police (`kolkatapolice-gov-in`, exact name and linked host); West Bengal Police (`wbpolice-gov-in`, exact name and linked host).
- **POSSIBLE — 1:** NKDA may correspond to `newtown-kolkata-development-authority`; “New Town” vs “Newtown” differs and the corpus record has no host. No exact alias is asserted.
- **NO_MATCH — 13:** no exact name, explicit alias or evidenced host match established for the remaining rows. This is not a claim of non-existence.

No place-name-only merge was made: district police entries were kept distinct from district records; Bidhannagar City Police was not merged with Bidhannagar Municipal Corporation; Kolkata Traffic Police was not merged with Kolkata Police. The Service Record Monitoring System may be a system rather than an authority; its purpose/owner remain unverified. No new canonical slug, host, alias or family assignment was proposed.

Comparison with accepted bounded registers found zero exact normalized-name and zero exact listed-host overlap against J-SOURCE-001 (53 rows) and zero against J-SOURCE-002 (21 rows). This is not a completeness claim about either batch or the source universe.

### Recruitment roles

- **DIRECT_RECRUITMENT — 1:** ADDA's first-party notice advertises a contractual walk-in interview for two Junior Assistant Planners. It was dated 13 April 2025 and scheduled the interview for 30 April 2025; this is historical, not an open vacancy. Notice publication is documented as a secondary role.
- **PUBLISHES_RECRUITMENT_NOTICE — 3:** IPGME&R (Notice/Tender route with application/advertisement and result entries); M. R. Bangur Hospital (first-party Recruitment category and historical notices); Purba Medinipur District Police (first-party homepage lists recruitment/interview notices, but linked PDFs reside on an off-origin DigitalOcean object-storage host and were not followed).
- **NO_EVIDENCE_IN_REVIEWED_PATHS — 1:** NKDA, first returned homepage chunk only. This is not an absence claim.
- **ROLE_UNVERIFIED — 13:** inaccessible pages or no destination; no negative role inference.
- No competitive-exam-conducting or application-host-only role was established.

### Evidence status

`VERIFIED` 3 (IPGME&R, M. R. Bangur Hospital, Purba Medinipur District Police); `PARTIALLY_VERIFIED` 2 (ADDA due spam-like content, NKDA due limited chunk/possible identity); `UNVERIFIED` 13. No row is `BLOCKED`, `CONTRADICTED` or `NOT_APPLICABLE`.

## 6. Sources and capture method

Official source URLs reviewed:

- IGOD category: https://igod.gov.in/sg/WB/E051/organizations
- ADDA homepage: https://addaonline.in/
- ADDA interview notice: https://addaonline.in/memo-no-addadgpestt1102199302025495-dated-13-04-2025/
- IPGME&R IGOD-linked URL: https://www.ipgmer.gov.in/ (tool returned `https://ipgmer.gov.in/`)
- IPGME&R notice route: https://ipgmer.gov.in/notice_tender
- M. R. Bangur Hospital: https://www.mrbangurhospital.org/
- M. R. Bangur Hospital notices route: https://www.mrbangurhospital.org/notice.php
- NKDA IGOD-linked URL: https://www.nkdamar.org/ (tool returned `https://nkdamar.org/`)
- Purba Medinipur District Police: https://www.purbamedinipurpolice.gov.in/

Arena `fetch_page` supplies rendered Markdown and does not disclose HTTP response headers/status or precise timestamps. Those excerpts are stored in JSON capture records with SHA-256 values for the retained local JSON files, not as byte-for-byte raw HTML hashes. A local Python `requests` GET to the IGOD URL with `verify=True`, timeout `(5,8)`, redirects disabled and one attempt failed with `SSLCertVerificationError: certificate verify failed: unable to get local issuer certificate`. No TLS bypass, proxy or retry was used; the exact error is recorded in the manifest.

The manifest has 23 records: the directory fetch, all 18 direct results (5 content returns, 12 tool errors, one no-link), three first-party route fetches, and the local TLS-verification failure. It records source/request/final URLs where exposed, method, tool/error status, path, timestamp limitation and SHA-256.

## 7. Date/time qualification

The governing system date is 2026-11-24, so the report filename and evidence capture-date fields use 2026-11-24 (Asia/Kolkata). The sandbox clock returned `2026-11-26T15:02:44+05:30` during the TLS-verified local request; Arena `fetch_page` does not expose the exact time of its separate retrievals. To avoid inventing or silently backdating a time, `capture_time_asia_kolkata` is null with the discrepancy reason in the manifest. This is a material caveat for senior review; a refreshed dated capture may be requested.

## 8. Work performed and changed files

The final PR tree contains the following allowlisted deliverables. Evidence commit `e1b45f9063790684382dc5ffdd64e23a384cd5ee` created the CSV, README and initial capture bundle; follow-up commits converted the material page captures to JSON and added this dated report.

- `docs/project-control/evidence/J-SOURCE-003/STATUTORY_AUTONOMOUS_DISCOVERY.csv`
- `docs/project-control/evidence/J-SOURCE-003/README.md`
- `docs/project-control/evidence/J-SOURCE-003/captures/manifest.json`
- `docs/project-control/evidence/J-SOURCE-003/captures/igod-e051-organizations.json`
- `docs/project-control/evidence/J-SOURCE-003/captures/destination-01-adda-home.json`
- `docs/project-control/evidence/J-SOURCE-003/captures/destination-05-ipgmer-home.json`
- `docs/project-control/evidence/J-SOURCE-003/captures/destination-05-ipgmer-notice-tender.json`
- `docs/project-control/evidence/J-SOURCE-003/captures/destination-10-mr-bangur-notice.json`
- `docs/project-control/evidence/J-SOURCE-003/captures/destination-12-nkda-home.json`
- `docs/project-control/evidence/J-SOURCE-003/captures/destination-13-purba-medinipur-police-home.json`
- `docs/project-control/evidence/J-SOURCE-003/captures/route-01-adda-recruitment.json`

This dated report is the sole additional allowed path. No senior-owned archive index or project-control register was edited.

## 9. Validation

The exact offline validator was run against the final evidence files before the evidence commit. Full command:

```bash
python3 - <<'PY'
import csv,json,hashlib,re
from pathlib import Path
from urllib.parse import urlparse
from collections import Counter
root=Path('docs/project-control/evidence/J-SOURCE-003')
expected='directory_source,directory_category,directory_entry_name,directory_entry_url,listed_official_site_url,observed_canonical_url,observed_host,authority_slug_match,match_type,official_recruitment_route_url,observed_role,evidence_status,evidence_capture_date,evidence_page_or_section,evidence_excerpt,reviewed_paths,unresolved_issue,reviewer_notes'.split(',')
allowed={'match_type':{'EXACT','ALIAS','POSSIBLE','NO_MATCH','AMBIGUOUS'},'observed_role':{'CONDUCTS_COMPETITIVE_EXAM','DIRECT_RECRUITMENT','PUBLISHES_RECRUITMENT_NOTICE','APPLICATION_HOST_ONLY','NO_EVIDENCE_IN_REVIEWED_PATHS','ROLE_UNVERIFIED'},'evidence_status':{'VERIFIED','PARTIALLY_VERIFIED','UNVERIFIED','CONTRADICTED','BLOCKED','NOT_APPLICABLE'}}
with (root/'STATUTORY_AUTONOMOUS_DISCOVERY.csv').open(encoding='utf-8-sig',newline='') as f:
 d=csv.DictReader(f); header=d.fieldnames; rows=list(d)
assert header==expected and len(rows)==18 and all(len(r)==18 for r in rows)
assert len({tuple(r[c] for c in expected) for r in rows})==18 and len({r['directory_entry_name'] for r in rows})==18
assert all(r[k] in allowed[k] for r in rows for k in allowed)
cap=json.loads((root/'captures/igod-e051-organizations.json').read_text())['rendered_text']
listed=[]
for line in cap.splitlines():
 m=re.match(r'^\d+\. (.+?) — (.+)$',line)
 if m: listed.append((m.group(1),None if m.group(2)=='**no linked destination displayed**' else m.group(2)))
assert len(listed)==18 and [(r['directory_entry_name'],r['listed_official_site_url'] or None) for r in rows]==listed
m=json.loads((root/'captures/manifest.json').read_text())
assert m['live_result_count']==18 and m['direct_result_count']==18 and len(m['entries'])==18
assert [(e['name'],e['listed_official_site_url']) for e in m['entries']]==[(r['directory_entry_name'],r['listed_official_site_url'] or None) for r in rows]
assert len({r['record_id'] for r in m['records']})==len(m['records'])
for r in m['records']:
 if r.get('file_path'):
  p=Path(r['file_path']); assert p.is_file() and p.is_relative_to(root/'captures') and p.suffix=='.json'
  assert hashlib.sha256(p.read_bytes()).hexdigest()==r['sha256']
  if p.name!='manifest.json': assert 'rendered_text' in json.loads(p.read_text())
assert not list((root/'captures').glob('*.md'))
assert m['entry_destination_attempt_counts']=={'successful_fetches':5,'tool_fetch_errors':12,'no_link_not_attempted':1}
assert m['tool_fetch_error_breakdown']=={'Failed to fetch page (HTTP 500)':9,'Failed to fetch page':3}
assert Counter(r['match_type'] for r in rows)==Counter({'NO_MATCH':13,'EXACT':4,'POSSIBLE':1})
assert Counter(r['observed_role'] for r in rows)==Counter({'ROLE_UNVERIFIED':13,'DIRECT_RECRUITMENT':1,'PUBLISHES_RECRUITMENT_NOTICE':3,'NO_EVIDENCE_IN_REVIEWED_PATHS':1})
assert Counter(r['evidence_status'] for r in rows)==Counter({'UNVERIFIED':13,'VERIFIED':3,'PARTIALLY_VERIFIED':2})
authority_rows=json.loads(Path('public/data/jobs/authorities.json').read_text()); assert len(authority_rows)==268

def nn(s): return re.sub(r'[^a-z0-9]','',s.casefold())
def core(s):
 s=re.sub(r',?\s*west bengal\s*$','',s.strip(),flags=re.I)
 return ' '.join(re.sub(r'[^a-z0-9]+',' ',s.casefold()).split())
def h(s):
 if not s:return ''
 if '://' not in s:s='https://'+s
 return (urlparse(s).hostname or '').lower().removeprefix('www.')
by_slug={x['slug']:x for x in authority_rows}
by_core={core(x['name']):x for x in authority_rows}
by_host={}
for x in authority_rows:
 for key in ('host','source_url'):
  host=h(x.get(key,''))
  if host: by_host.setdefault(host,set()).add(x['slug'])
for r in rows:
 host=h(r['listed_official_site_url']); core_match=by_core.get(core(r['directory_entry_name']))
 host_matches=by_host.get(host,set()) if host else set()
 if r['match_type']=='EXACT':
  assert r['authority_slug_match'] in by_slug
  assert (core_match and core_match['slug']==r['authority_slug_match']) or r['authority_slug_match'] in host_matches
 elif r['match_type']=='NO_MATCH':
  assert not core_match and not host_matches
 elif r['match_type']=='POSSIBLE':
  assert r['authority_slug_match'] in by_slug
  assert not (core_match and core_match['slug']==r['authority_slug_match']) and r['authority_slug_match'] not in host_matches
print('PASS: corpus identity match decisions independently checked; EXACT core-name/host evidence, NO_MATCH exclusions, and NKDA POSSIBLE disposition reconcile.')
for path,n in [('docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY.csv',53),('docs/project-control/evidence/J-SOURCE-002/BOARD_UNDERTAKING_DISCOVERY.csv',21)]:
 prior=list(csv.DictReader(Path(path).open(encoding='utf-8-sig',newline=''))); assert len(prior)==n
 names={nn(x['directory_entry_name']) for x in prior}; hosts={h(x.get(k,'')) for x in prior for k in ('listed_official_site_url','observed_canonical_url','observed_host')} - {''}
 assert not [r for r in rows if nn(r['directory_entry_name']) in names]
 assert not [r for r in rows if h(r['listed_official_site_url']) and h(r['listed_official_site_url']) in hosts]
print('PASS: RFC 4180 parse; exact 18-column header/order; 18 rows; all row widths 18; no exact duplicate rows.')
print('PASS: 18 unique direct result labels and exact listed URLs match retained IGOD result capture; no missing/extra rows.')
print('PASS: match_type, observed_role, evidence_status enums valid; counts reconcile to README.')
print('PASS: manifest lists 18 direct results; direct URL/label mapping agrees with CSV; destination outcomes = 5 success, 12 tool errors, 1 no-link.')
print(f'PASS: SHA-256 verified for {sum(bool(r.get("file_path")) for r in m["records"])} retained capture references; files remain inside captures/.')
print('PASS: comparison source shapes = authority corpus 268, J-SOURCE-001 53, J-SOURCE-002 21; zero exact normalized-name/listed-host overlap with either accepted register.')
PY
```

Full output:

```text
PASS: corpus identity match decisions independently checked; EXACT core-name/host evidence, NO_MATCH exclusions, and NKDA POSSIBLE disposition reconcile.
PASS: RFC 4180 parse; exact 18-column header/order; 18 rows; all row widths 18; no exact duplicate rows.
PASS: 18 unique direct result labels and exact listed URLs match retained IGOD result capture; no missing/extra rows.
PASS: match_type, observed_role, evidence_status enums valid; counts reconcile to README.
PASS: manifest lists 18 direct results; direct URL/label mapping agrees with CSV; destination outcomes = 5 success, 12 tool errors, 1 no-link.
PASS: SHA-256 verified for 9 retained JSON capture references; files remain inside captures/.
PASS: comparison source shapes = authority corpus 268, J-SOURCE-001 53, J-SOURCE-002 21; zero exact normalized-name/listed-host overlap with either accepted register.
```

A supplemental evidence-text check confirmed the cited role/identity excerpts are present in the seven retained JSON page/route captures for ADDA, IPGME&R, M. R. Bangur Hospital, NKDA and Purba Medinipur Police; it also confirmed the off-origin link uses `digitaloceanspaces.com`. No linked PDF was opened.

For this second-pass review, the live IGOD page was reopened once and again returned the same 18 cards in the same order. The exact validator above was rerun on the final task worktree based on PR head `1103cda68da13812ede4e8d137da06c3c3afb5d8`, after adding an explicit identity-match check that strips the directory's trailing `, West Bengal` jurisdiction label while preserving internal word spacing. It returned the seven PASS lines above. This resolves a strict-name-check false alarm for ADDA: the corpus core name is exact; no host was assigned. NKDA remains POSSIBLE because “New Town” vs “Newtown” is a distinct spelling form and its corpus row has no host. No evidence files changed after that validator run; only report verification text may advance the branch. The final follow-up diff also passed `git -c core.whitespace=cr-at-eol diff 6278e65f4ea61181cd89db4b814994b060aa8af4..HEAD --check`, treating RFC 4180 CRLF as line endings. No application tests were required or run because no code changed.

## 10. Risks, blockers and senior review checklist

- Twelve destination attempts could not return content; they are unresolved, not negative recruitment evidence.
- The Veterinary Council card has no linked site; no URL was guessed.
- The NKDA corpus spelling candidate remains POSSIBLE and needs senior adjudication.
- ADDA's retrieved page contains spam-like injected text; senior should review whether PARTIALLY_VERIFIED is appropriate.
- Purba Medinipur's first-party page links files hosted on a third-party object-storage hostname. Those files were not followed or treated as first-party evidence.
- Exact capture wall-clock is unavailable and platform/system dates conflict. Senior should decide whether a refreshed capture is needed before acceptance.
- Tool-rendered Markdown text is retained inside JSON captures instead of raw HTML because local TLS-verified retrieval failed. No bypass was attempted.

Senior checklist: independently confirm the 18-card denominator; inspect CSV/manifest and hashes; review 4 exact corpus matches and NKDA possible match; review ADDA direct-recruitment status and source integrity; review three notice-publication rows; keep all 12 failures and the unlinked card unresolved; confirm only allowlisted files changed; record a separate senior disposition.

## 11. Handover

PR #5 is open to `jobs/m5-primary-recovery` and is not merged. No task acceptance is claimed. The senior should review the bounded evidence and date caveat; only the senior can accept, request rework or qualify the submission. M5/B1 remain open and this task does not establish source-universe completeness.
