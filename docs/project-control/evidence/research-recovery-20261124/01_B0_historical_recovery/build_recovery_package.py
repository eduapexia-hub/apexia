from pathlib import Path
from collections import Counter, defaultdict
from difflib import SequenceMatcher
import csv, json, hashlib, re, zipfile
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.table import Table, TableStyleInfo

BASE=Path('/home/user/B0_Historical_Recovery')
SNAP=BASE/'recovered_snapshot'
OLD_DATA=SNAP/'apexia_synthesis/data'
OLD_CORPUS=SNAP/'apexia_synthesis/corpus'
CURRENT=Path('/home/user/Drive_B0_materials')
M5_FILE=BASE/'comparison/current_M5_reconstruction/M5_FAMILY_ASSIGNMENTS.csv'
OUT_XLSX=BASE/'B0_214_Parser_Recovery_Evidence.xlsx'
OUT_MD=BASE/'B0_Historical_Recovery_Handoff.md'

old=json.loads((OLD_DATA/'authorities.json').read_text())
old_rows=old['authorities']; old_by={r['host']:r for r in old_rows}
p4=json.loads((OLD_DATA/'p4_parse.json').read_text())
route=json.loads((OLD_DATA/'source-routing.json').read_text())
state=json.loads((OLD_DATA/'state_table.json').read_text())
current_rows=json.loads((Path('/var/tmp/apexia_scratch/junior-J-SOURCE-003/public/data/jobs/authorities.json')).read_text())
current_corpus=[r for r in current_rows if r.get('origin')=='corpus']
current_by={r.get('host'):r for r in current_corpus}
m5=list(csv.DictReader(M5_FILE.open(encoding='utf-8-sig',newline='')))
m5_by={r['host_normalized']:r for r in m5}
manifest=json.loads((OLD_CORPUS/'manifest.json').read_text())
new_manifest=json.loads((CURRENT/'raw_sources/source_manifest.json').read_text())
new_by_id={r.get('drive_id'):r for r in new_manifest if r.get('drive_id')}

# Cross-snapshot source comparison; exact old raw bytes are preserved under recovered_snapshot.
text_pairs={
 '1stSearch|WebsiteLists':('1stSearch__WebsiteLists.txt','1stSearch/WebsiteLists.txt'),
 '2search|CSV':('2search__CSV.txt','2search/CSV.txt'),
 'Test+recruitment|A':('Test_recruitment__A.txt','Test+recruitment/A.txt'),
 'WebsitesTotalJobs|BestOne':('WebsitesTotalJobs__BestOne.txt','WebsitesTotalJobs/BestOne.txt'),
 'WebsitesTotalJobs|Nice':('WebsitesTotalJobs__Nice.txt','WebsitesTotalJobs/Nice.txt'),
}

def norm_text(s):return re.sub(r'\s+',' ',s).strip().casefold()
sim_by_id={}
for key,(oldtxt,newtxt) in text_pairs.items():
 a=(OLD_CORPUS/'txt'/oldtxt).read_text(errors='replace')
 b=(CURRENT/'source_text'/newtxt).read_text(errors='replace')
 sim_by_id[key]=SequenceMatcher(None,norm_text(a),norm_text(b),autojunk=False).ratio()

source_rows=[]
for f in manifest['files']:
 n=new_by_id.get(f['id'])
 exact=bool(n and n.get('sha256')==f.get('sha256'))
 key=f['folder']+'|'+f['name']
 source_rows.append([f.get('folder'),f.get('name'),f.get('kind'),f.get('id'),f.get('bytes'),f.get('sha256'),f.get('txt'),n.get('name') if n else None,n.get('bytes') if n else None,n.get('sha256') if n else None,exact,round(sim_by_id[key],6) if key in sim_by_id else ('exact raw bytes' if exact else 'not text-compared'),'20-file historical corpus input; source Drive ID retained'])
# Current additional file not in old 20-file corpus.
old_ids={f['id'] for f in manifest['files']}
for n in new_manifest:
 if n.get('drive_id') not in old_ids:
  source_rows.append([n.get('folder'),n.get('name'),n.get('type'),n.get('drive_id'),None,None,None,n.get('name'),n.get('bytes'),n.get('sha256'),False,None,'Visible in later 21-item Drive snapshot; not part of historical 20-file corpus manifest'])

parser_counts=Counter(r.get('parser') for r in old_rows)
watch_count=sum(bool(r.get('watch')) for r in old_rows)
cat_counts=Counter(r.get('category') for r in old_rows)
conf_counts=Counter(r.get('conf') for r in old_rows)
role_counts=Counter(role for r in old_rows for role in r.get('roles',[]))
p4_states=Counter(r.get('state') for r in p4.values())
p4_fams=Counter(r.get('family') for r in p4.values() if r.get('state')=='LIST-PARSEABLE')
m5_family=Counter(r.get('family') for r in m5)
m5_disp=Counter(r.get('source_disposition') for r in m5)
m5_decision=Counter(r.get('decision_status') for r in m5)
parser_x_m5=Counter((old_by[r['host_normalized']]['parser'],r['family']) for r in m5)
assert len(old_rows)==214 and len(old_by)==214
assert len(current_corpus)==214 and set(old_by)==set(current_by)
assert len(p4)==145 and set(p4).issubset(old_by)
assert len(m5)==62 and set(m5_by).issubset(old_by)

# CSV is a convenient review view; JSON remains the exact original recovered artifact.
fields=['slug','host','site','name','provenance','nameFromCorpus','nameSource','nameEvidence','nameEvidenceText','category','roles','conf','confAuthored','corpusFiles','corpusFileCount','status','publicLabel','corpusTier','parentDepartment','entry','watch','cadence','parser','contact','note','urlsFromCorpus','pathsFromCorpus','wrapAliases']
csv_path=BASE/'historical_214_parser_register.csv'
with csv_path.open('w',encoding='utf-8-sig',newline='') as f:
 w=csv.DictWriter(f,fieldnames=fields);w.writeheader()
 for r in old_rows:
  w.writerow({k:json.dumps(r.get(k),ensure_ascii=False) if isinstance(r.get(k),(list,dict)) else r.get(k) for k in fields})

# Evidence workbook.
wb=Workbook();s=wb.active;s.title='Read me'
readme=[
 ['Topic','Finding / how to use this workbook'],
 ['Recovery result','A historical 214-row authorities register with a parser field has been recovered from a preserved workspace archive. It is the same exact 214-host set as current origin=corpus rows.'],
 ['Strength of provenance','The archive contains the exact 20-file corpus raw inputs, their manifest/Drive IDs/hashes, the generator plus seed files, and the generated authorities JSON. An isolated copy of the generator reproduced the JSON byte-for-byte (SHA-256 14cafd6566535cfb0bb5aa563c4328b8c502407d9f79ed65ec4a0c7ac8ff3c27).'],
 ['Important qualification','This is strong recovery of the historical register and its coarse parser assignments. Whether it satisfies the senior’s precise “B0 parser/family crosswalk” acceptance criterion still needs senior confirmation: historical parser labels are only custom/nic/s3waas, while later P4/M5 family labels are more detailed and not identical.'],
 ['Never merge these layers','Historical 214 authority/parser register; later P4 145-host page-readiness/family snapshot; later M5 62-row family-assignment reconstruction. They are aligned by exact host where possible but are different artifacts with different semantics/date/provenance.'],
 ['Current code comparison','Current canonical JSON has 268 authority rows, of which 214 origin=corpus rows have exactly the same host set; all current corpus rows lack the historical parser field. This cohort equality supports lineage but does not prove every current row’s other fields are identical to the historical snapshot.'],
 ['Source snapshot note','Historical corpus manifest has 20 source files. The later public Drive folder has 21 visible files; all 20 historical Drive IDs are still present. 15 raw files match byte-for-byte; five Google Doc exports differ in bytes but their normalized extracted text is ≥0.9999 similar. One later official-websites DOCX was not in the old 20-file manifest.'],
 ['Recovery source','The full 443,860,271-byte workspace archive is not copied into this evidence package (it also contains unrelated/private files). Only relevant, hash-manifested files were selectively extracted. No credential PDFs or secrets were extracted.'],
 ['No project changes','This recovery package is evidence-only. No Apexia project code, database, branch, deployment, or source-of-truth files were modified. The generator reproduction was performed on a redirected isolated copy in /tmp.'],
 ['Exact JSON','`recovered_snapshot/apexia_synthesis/data/authorities.json` is the preserved historical JSON. `historical_214_parser_register.csv` is a derived review view; use the JSON as the exact recovered source.'],
 ['Current M5 file','The separately labelled `comparison/current_M5_reconstruction/M5_FAMILY_ASSIGNMENTS.csv` is a later P4-derived reconstruction, not part of the original 214 artifact.'],
]
for r in readme:s.append(r)

def add(title,headers,rows):
 sh=wb.create_sheet(title);sh.append(headers)
 for r in rows:sh.append(r)
 sh.freeze_panes='A2';sh.auto_filter.ref=sh.dimensions
 if sh.max_row>1:
  t=Table(displayName='T'+re.sub('[^A-Za-z0-9]','',title)[:22],ref=f'A1:{get_column_letter(sh.max_column)}{sh.max_row}')
  t.tableStyleInfo=TableStyleInfo(name='TableStyleMedium2',showFirstColumn=False,showLastColumn=False,showRowStripes=True,showColumnStripes=False);sh.add_table(t)
 return sh

hist_rows=[]
for r in old_rows:
 hist_rows.append([r.get(k) if not isinstance(r.get(k),(list,dict)) else json.dumps(r.get(k),ensure_ascii=False) for k in fields])
add('Historical 214',['Historical JSON field: '+k for k in fields],hist_rows)
# Host-level evidence join; derived only by exact normalized host string.
joined=[]
for h in sorted(old_by):
 r=old_by[h];cur=current_by.get(h,{});q=p4.get(h,{});mr=m5_by.get(h,{})
 joined.append([h,r.get('slug'),r.get('name'),r.get('parser'),json.dumps(r.get('watch',[]),ensure_ascii=False),','.join(r.get('corpusFiles',[])),cur.get('name'),cur.get('parser'),q.get('state'),q.get('family'),q.get('listingUrl'),mr.get('assignment_id'),mr.get('family'),mr.get('family_p4'),mr.get('source_disposition'),mr.get('decision_status'),mr.get('evidence_path'),mr.get('capture_sha256'),'EXACT_HOST_JOIN; later M5 fields are not the original assignment'])
add('214 exact-host join',['Host','Historical slug','Historical name','Historical parser','Historical watch URLs','Historical corpus files','Current 268 name','Current parser field','P4 state','P4 detailed family','P4 listing URL','M5 assignment ID','M5 family','M5 family_p4','M5 source disposition','M5 decision status','M5 evidence path','M5 capture SHA-256','Join/status note'],joined)
# P4 full evidence 145
p4rows=[]
for h,v in sorted(p4.items()):
 p4rows.append([h,old_by[h].get('parser'),v.get('at'),v.get('state'),v.get('family'),v.get('listingUrl'),v.get('via'),v.get('homeStatus'),json.dumps(v.get('candidates'),ensure_ascii=False),json.dumps(v.get('samples'),ensure_ascii=False)])
add('P4 145 snapshot',['Host','Historical parser','Observed at','P4 state','P4 detailed family','Listing URL','Via','Home status','Candidates JSON','Samples JSON'],p4rows)
# Full M5 later reconstruction
m5_headers=list(m5[0].keys())
add('M5 62 later reconstructed',m5_headers,[[r.get(k) for k in m5_headers] for r in m5])
# Hist parser counts
counts=[]
for key,c in [('parser',parser_counts),('category',cat_counts),('confidence',conf_counts),('role',role_counts),('cadence',Counter(r.get('cadence') for r in old_rows)),('status',Counter(r.get('status') for r in old_rows))]:
 for name,n in sorted(c.items(),key=lambda z:(str(z[0]))):counts.append([key,name,n])
counts.extend([['watch URL coverage','rows with nonempty watch[]',watch_count],['watch URL coverage','rows with empty watch[]',214-watch_count],['Current host comparison','historical hosts matched to current origin=corpus',len(set(old_by)&set(current_by))],['P4 overlap','historical hosts with P4 record',len(p4)],['P4 overlap','historical hosts absent from P4 snapshot',214-len(p4)],['M5 overlap','historical hosts with M5 reconstruction row',len(m5)],['M5 overlap','historical hosts absent from M5 reconstruction',214-len(m5)]])
add('Counts and distributions',['Dimension','Value','Rows / count'],counts)
# Pair crosswalk
pair_rows=[]
for (a,b),n in sorted(parser_x_m5.items()):pair_rows.append([a,b,n])
add('Historical vs M5 parser',['Historical parser label','Later M5 family label','Exact-host joined rows'],pair_rows)
# Sources
add('Original corpus 20',['Historical folder','Name','Kind','Drive ID','Historical bytes','Historical raw SHA-256','Historical extracted text path','Later visible file name','Later bytes','Later SHA-256','Raw bytes match?','Normalized text similarity','Interpretation'],source_rows)
# Evidence register + checksum list
recovery_manifest=json.loads((BASE/'recovery_source_manifest.json').read_text())
evid=[]
for f in recovery_manifest['files']:
 evid.append([f['archive_member'],f['bytes'],f['sha256'],f.get('evidence_note',''),f['restored_path']])
add('Evidence file hashes',['Source archive member','Bytes','SHA-256','Note','Recovered path'],evid)
# Summary of top-level evidence and cautions.
recs=[
 ['Historical authority register','FOUND','214 records; unique hosts and slugs; parser field values custom/nic/s3waas. Exact JSON SHA and generation code in evidence sheet.','Does this satisfy B0 gate wording for parser/family mapping? Senior decision.'],
 ['Generator provenance','REPRODUCED BYTE-FOR-BYTE','Isolated archived generator + seeds + universe + name resolutions output exactly matched recovered authorities.json SHA.','The archived workspace is not accompanied by an original source Git commit for this file.'],
 ['Original source corpus','20/20 SOURCE FILES VERIFIED','All exact historical raw files match their own archived manifest hashes; all 20 Drive IDs match the later public folder.','Five Google Doc exports are byte-different; old bytes preserved; extracted text similarity ≥0.9999.'],
 ['Same 214 host cohort','EXACT SET MATCH','Historical 214 host set equals current origin=corpus 214 host set; current parser field is absent for all 214.','Set identity is strong lineage evidence; does not prove other row fields/semantics are unchanged.'],
 ['Historical parser semantics','COARSE ASSIGNMENTS','custom 101; nic 91; s3waas 22. 80 records have watch URLs; 134 do not.','Do not treat these as equivalent to P4/M5 detailed families or runnable reader profiles.'],
 ['P4 page-readiness snapshot','145 / 214 HOSTS','62 LIST-PARSEABLE; 46 NO-ANSWER-HERE; 21 LIST-NOT-FOUND; 16 NEEDS-BROWSER. The 62 detailed family counts are 25/14/14/7/2.','Historical snapshot (Nov 19, 2026); not current reachability.'],
 ['M5 family assignments','62 ROWS, LATER RECONSTRUCTION','Exact host subset of the 214; 25 s3waas, 7 wordpress-rest, 28 custom, 2 nic. 58 recon profiles open; four profile verified but assignment reconciliation still open.','Not the original crosswalk; no canonical copy or deployment.'],
 ['Additional Drive website document','ONE FILE OUTSIDE HISTORICAL CORPUS','Later Drive folder contains a 21st “Official West Bengal Government job-recruitment-related websites” document absent from old 20-file corpus manifest.','Do not silently add it to original 214 cohort.'],
 ['B0 acceptance','SENIOR REVIEW REQUIRED','This evidence materially changes “not recovered”: the 214-row historical JSON with parser assignments is now present and reproducible.','Do not change M5/B0 acceptance status until the senior confirms that the recovered coarse parser field satisfies the required gate and decides how to treat detailed P4/M5 mapping.'],
]
add('Recovery disposition',['Artifact / question','Status','Evidence','Caveat / senior decision'],recs)
# Styling
for sh in wb.worksheets:
 sh.sheet_view.showGridLines=False;sh.row_dimensions[1].height=30
 for cell in sh[1]:cell.font=Font(bold=True,color='FFFFFF',size=10);cell.fill=PatternFill('solid',fgColor='173B4D');cell.alignment=Alignment(wrap_text=True,vertical='center')
 for row in sh.iter_rows(min_row=2):
  for c in row:c.alignment=Alignment(vertical='top',wrap_text=True)
 for col in range(1,sh.max_column+1):
  vals=[str(sh.cell(row=r,column=col).value or '') for r in range(1,min(sh.max_row,250)+1)]
  width=min(max(max((len(x) for x in vals),default=10)+2,12),48)
  if sh.title in ('Historical 214','214 exact-host join','Original corpus 20','Evidence file hashes','Recovery disposition','M5 62 later reconstructed') and col>=4:width=max(width,26)
  if sh.title=='Historical 214' and col in (9,10,21,22,24,25,26,27,28):width=44
  if sh.title in ('214 exact-host join','M5 62 later reconstructed') and col>=15:width=44
  if sh.title=='Original corpus 20' and col in (6,10,13):width=54
  if sh.title=='Evidence file hashes' and col in (1,5):width=70
  sh.column_dimensions[get_column_letter(col)].width=width
wb.save(OUT_XLSX)

# Report, senior-ready and explicit about layered recovery.
parser_lines='\n'.join(f'| `{k}` | {v} |' for k,v in sorted(parser_counts.items()))
category_lines='\n'.join(f'| {k} | {v} |' for k,v in sorted(cat_counts.items()))
p4_lines='\n'.join(f'| `{k}` | {v} |' for k,v in sorted(p4_states.items()))
p4_family_lines='\n'.join(f'| `{k}` | {v} |' for k,v in sorted(p4_fams.items()))
m5_lines='\n'.join(f'| `{k}` | {v} |' for k,v in sorted(m5_family.items()))
# cross table formatted by old parser, later family
later_fams=sorted(m5_family)
rows_x=[]
for oldlab in sorted(parser_counts):
 cells=[parser_x_m5.get((oldlab,newlab),0) for newlab in later_fams]
 rows_x.append('| `'+oldlab+'` | '+' | '.join(map(str,cells))+' | '+str(sum(cells))+' |')
head='| Historical parser | '+' | '.join('Later `'+x+'`' for x in later_fams)+' | Total |\n|---|'+'|'.join(['---:']*(len(later_fams)+1))+'|'
xy=head+'\n'+'\n'.join(rows_x)
exact_bytes=sum(1 for r in source_rows[:20] if r[10] is True)
text_sim_rows=[r for r in source_rows[:20] if isinstance(r[11],float)]
extra=[r for r in source_rows if r[12].startswith('Visible in later')]
archive=json.loads((BASE/'recovery_source_manifest.json').read_text())
auth_sha=hashlib.sha256((OLD_DATA/'authorities.json').read_bytes()).hexdigest()
gen_sha=hashlib.sha256((OLD_DATA/'authorities.json').read_bytes()).hexdigest()
report=f'''# B0 Historical Recovery Handoff — 214-row Parser Register

**Prepared:** 24 November 2026 (Asia/Calcutta)  
**Audience:** Senior reviewer / B0 owner  
**Classification:** Historical evidence recovery and reconciliation only. **Not** an implementation, deployment, database seed, or owner-approved replacement.

## Executive result

**A substantial B0 recovery has now been made.** A preserved historical workspace ZIP contains `apexia_synthesis/data/authorities.json`, a generated **214-row, 214-unique-host** register with a populated `parser` field. It is not merely an inferred list: its archived generator, seed files, source-universe data, name-resolution data, original 20-file corpus, and per-file source manifest were also recovered. Running an isolated copy of that exact generator with redirected output reproduced `authorities.json` **byte-for-byte**.

The recovered historical host set is **exactly equal** to the 214 rows marked `origin=corpus` in the current 268-authority JSON. The current 214-row cohort no longer has the old `parser` field. This provides strong evidence that the recovered JSON is the historical register underlying that cohort and appears to fill the specific gap previously recorded as “historical 214-row authorities JSON not recovered.”

**Senior decision still required:** whether this recovered coarse parser assignment satisfies the precise B0 acceptance requirement called the “parser/family crosswalk.” In the recovered JSON the old labels are only `custom`, `nic`, and `s3waas`. Later P4 and M5 artifacts use more detailed page-family labels and have different provenance. Do not silently equate or merge them. On the evidence here, the historical 214-row register is recovered; detailed modern-family reconciliation is only partially represented by a later 62-row reconstructed set.

## Recovery result and reproducibility proof

| Evidence | Observed |
|---|---|
| Preserved source archive | `/var/tmp/apexia_scratch/drive_dump/workspace-01a20d08-4441-7443-a9de-306e8309c93b.zip`; 443,860,271 bytes; SHA-256 `{archive['source_archive_sha256']}`; 14,081 entries; `ZipFile.testzip()` returned `None`. |
| Exact recovered output | `recovered_snapshot/apexia_synthesis/data/authorities.json`; 247,614 bytes; SHA-256 `{auth_sha}`; `generatedBy: gen_authorities.py`; `count: 214`. |
| Generator and inputs | Archived `gen_authorities.py`, four seed modules, `universe.json`, `name_resolutions.json`, and 20 raw corpus documents plus 20 extracted text files. |
| Reproduction | Exit code 0. A copy of the generator was placed under `/tmp` and only its hard-coded input/output roots were redirected. The generated output had the same 247,614 bytes and SHA-256 `{auth_sha}` as the archived JSON. Byte equality: **True**. No generator was run against an Apexia project path. |
| Current corpus-host cohort | Current `public/data/jobs/authorities.json`: 268 rows total; 214 rows with `origin=corpus`. The historical 214 host set and current `origin=corpus` host set are exactly equal (214/214); the current corpus records have no parser values populated. |
| Original corpus inputs | 20/20 raw source files match their own archived `corpus/manifest.json` SHA-256 values. All 20 historic Drive IDs match the later public Drive listing. `{exact_bytes}` of 20 raw file bytes are identical to the later direct downloads. |
| Historical vs later Google Docs | The five non-byte-identical exports are preserved in both versions; their normalized text similarity is at least 0.9999 (four round to 1.000000 at six decimals). Exact byte equality is not claimed. |
| Later extra source document | The later public Drive folder includes an additional “Official West Bengal Government job-recruitment-related websites” Google Doc not listed among the historical 20 inputs. It is not silently folded into the 214 baseline. |

The original source archive has ZIP-level CRC validation. The selected recovered files have their own SHA-256 inventory in `recovery_source_manifest.json`. This old workspace snapshot is **not accompanied by the original Git commit/hash for `apexia_synthesis/data/authorities.json`**. The byte-identical regeneration and shared Drive IDs/corpus hashes establish strong internal provenance, but not an original repository commit or proof of senior approval.

## The recovered 214-row parser register

All 214 rows have unique slugs and unique hosts; all carry `provenance: corpus`. The file contains category, roles, corpus filenames/count, status/public label, confidence, entry URL, watch URL list, cadence, parser, notes, and source-derived URL/path fields. Parser labels are:

| Historical `parser` value | Rows |
|---|---:|
{parser_lines}

Other useful fields from the same exact output:

- **Watch URLs:** 80 rows have a non-empty `watch[]`; 134 have no watch URL in that field.
- **Source confidence labels:** {', '.join(f'{k}={v}' for k,v in sorted(conf_counts.items()))}. These are the generator’s source-count/confidence metadata, not parser families.
- **Categories:**

| Category | Rows |
|---|---:|
{category_lines}

- The generator’s seed-file schema explicitly allows `s3waas | nic | wordpress | custom | none`, but the recovered emitted 214-row JSON actually uses only `custom`, `nic`, and `s3waas` (counts above). The recovered `parser` value is the original coarse seed assignment passed through by `gen_authorities.py`; it is not a runtime test result and must not be read as proof that every host had a finished or verified reader implementation.
- The JSON itself is preserved at `recovered_snapshot/apexia_synthesis/data/authorities.json`; `historical_214_parser_register.csv` is a derived, review-friendly export. Use the JSON for exact source fidelity.

## Do not collapse these three related datasets

### A. Historical 214-row authority/parser register — recovered

`apexia_synthesis/data/authorities.json`, generated by `gen_authorities.py` from the historical 20-file corpus and curated seed/name-resolution inputs. This is the newly recovered artifact most likely to resolve the old B0 provenance gap.

### B. P4 page-readiness and detailed family snapshot — 145 hosts

`apexia_synthesis/data/p4_parse.json` and `P4_PARSE_READINESS.md` are a later page-readiness pass. All 145 P4 hosts are exact members of the historical 214. Snapshot counts:

| P4 state | Hosts |
|---|---:|
{p4_lines}

Within the 62 `LIST-PARSEABLE` hosts, the detailed observed page-family counts are:

| Detailed P4 family among `LIST-PARSEABLE` | Hosts |
|---|---:|
{p4_family_lines}

The other 69 historic hosts are not in this 145-host P4 snapshot. P4 is historical evidence (the recorded run is from 19 November 2026), not a fresh reachability or current-source check.

### C. Later M5 family-assignment reconstruction — 62 rows

The current M5 file `/var/tmp/apexia_scratch/junior-J-SOURCE-003/docs/m5/M5_FAMILY_ASSIGNMENTS.csv` contains 62 exact-host matches within the 214. It is explicitly a **P4-derived reconstruction**, not the original 214-row register. The file labels 58 profiles `RECONSTRUCTED_PROFILE_OPEN`; four have `VERIFIED_HTML_PROFILE`, but their decision status remains `PROFILE_VERIFIED_ASSIGNMENT_RECON_OPEN`. Its later `family` counts are:

| Later M5 `family` | Rows |
|---|---:|
{m5_lines}

The cross-tab below is a literal host join only. It demonstrates that old parser labels and later M5 families are related but not interchangeable:

{xy}

An exact string match between two labels is not a semantic approval. In 19 of these 62 rows, the literal old parser label differs from the M5 family label. The detailed P4 labels are another layer again (`custom-html`, `custom-asp-jsp`, `wordpress`, `nic-portal`, `s3waas`). The workbook preserves the per-host values, evidence paths, and capture hashes without selecting a replacement value.

The historical `source-routing.json` supplies a further 214-host routing/egress snapshot (`generatedBy: reach_lab.py`, 274 URLs probed, one stated egress, 214 hosts, 119 alternate-route ladder records; ladder generation timestamp `2026-11-19T15:29:35Z`). It is useful context, but it is a historical network observation—not a parser-family crosswalk or proof a site is dead/current.

## Project direction reconstructed from adjacent historical handoffs

The archived `APEXIA_JOBS_HANDOVER_FULL.md`, `APEXIA_MASTER_HANDOVER.md`, M0/M1/P4 reports, source code and research corpus show this staged direction:

1. **Blueprint before build:** the archived `wb-govt-jobs-portal/00_MASTER_BLUEPRINT.md` is marked “AWAITING OWNER APPROVAL — NO CODE WRITTEN YET” in its own 6 November 2026 header. It describes the wider exam-preparation platform; it is not the 214 mapping.
2. **M0 walking skeleton:** prove a notice route end-to-end—page → parser → database → public card—before populating the corpus.
3. **M1 data foundation:** read and reconcile the 20-file source corpus into a 214-host universe and source-aware authority rows, then expand counts in later work. The exact current 214 corpus-origin host set matches the recovered register.
4. **Source/watch expansion:** separate authority/site identity, watch URLs, cadence, source roles, parser metadata, and reachability. The historical 214-host `source-routing.json` and P4 145/62 data document this evolution.
5. **Later M5 reader work:** build family-specific reader contracts and detailed per-host assignments from the P4 subset. That work is explicitly a reconstruction, not the original 214-row baseline.

These records document historical project direction and data structure; they do not prove the old service remained deployed, that the exact files were on a particular Git commit, or that a senior approved them as the final B0 deliverable.

## Material not recovered / residual gap

- The newly found JSON recovers the full 214-row host register **and its coarse original `parser` field**.
- We have not established that the senior’s exact B0 acceptance criterion meant only that coarse `parser` field, rather than a separate fully detailed route/family map with per-host listing URL, parser implementation, and approval state.
- 134 historical rows have no `watch[]` URL; the file’s `parser` field alone cannot fill those gaps.
- The P4 snapshot has only 145 of the 214 hosts; 69 are absent from P4. The M5 assignments cover only 62 of the 214 and remain reconstructed/open as stated above.
- The complete archive has no verified original Git commit for the recovered JSON. Archive timestamps are not reliable commit chronology; the separate historical reports and byte reproduction are the provenance evidence retained here.

## Proposed senior decision (approval gate; no action taken)

1. **Confirm scope:** Does the recovered 214-row `authorities.json` plus its `parser` field satisfy the missing B0 artifact definition?
2. If yes, **accept it as the recovered historical baseline**, preserve the exact JSON/hash and source bundle, and separately decide how to migrate/compare its coarse labels to current parser families. Do not overwrite current 268 rows by inference.
3. If no, identify the additional required columns/meaning (e.g. one detailed reader family, listing URL, parser module, verification status, evidence source) and decide whether a replacement is permitted. Keep original parser values as a legacy field and log every adjudication.
4. Treat the M5 62 rows as a later reconstruction; keep exact host matches and evidence, but do not rename them “original B0” or silently propagate the 62 values to the remaining 152 hosts.
5. After acceptance, the senior can update the B0 gate/status. **This report itself does not unblock B0 or authorize code/DB writes, migration, seed, branch, PR, merge or deploy.**

## Deliverables in this folder

- `B0_Historical_Recovery_Handoff.md` — this senior-ready report.
- `B0_214_Parser_Recovery_Evidence.xlsx` — 9 audit sheets, including the recovered 214 rows, exact-host join, P4 145, later M5 62, source hashes, and disposition.
- `historical_214_parser_register.csv` — review-friendly CSV view of the exact 214-row recovered JSON.
- `recovered_snapshot/apexia_synthesis/data/authorities.json` — exact recovered output, original path retained.
- `recovered_snapshot/apexia_kit/tools/` — original generator/seed/parser-related source files used to explain/reproduce the output.
- `recovered_snapshot/apexia_synthesis/corpus/` — exact 20 historical raw input files, extracted text and manifest.
- `comparison/current_M5_reconstruction/M5_FAMILY_ASSIGNMENTS.csv` — separate later 62-row reconstruction.
- `recovery_source_manifest.json` — exact paths, sizes and SHA-256 for selectively recovered archive contents.
- `build_recovery_package.py` — workbook/report builder. It reads only the preserved evidence and current read-only source files.

Sensitive/unrelated files from the large source ZIP were not extracted. The source archive itself is not copied into this package.
'''
OUT_MD.write_text(report)
# Copy the previous B0 workbook and the prior Drive recovery analysis as contextual references (not altered).
refs=BASE/'reference';refs.mkdir(exist_ok=True)
import shutil
shutil.copy2('/home/user/Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx',refs/'Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx')
shutil.copy2(CURRENT/'FullWebsiteJobEngine_B0_reconciliation.md',refs/'Prior_FullWebsiteJobEngine_B0_reconciliation.md')
shutil.copy2(CURRENT/'FullWebsiteJobEngine_B0_reconciliation.xlsx',refs/'Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx')
print('Wrote',OUT_MD,'and',OUT_XLSX,'source20',len(manifest['files']),'P4',len(p4),'M5',len(m5),'hostset exact',set(old_by)==set(current_by),'source exact',exact_bytes)
