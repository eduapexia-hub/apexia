"""F2 (presentation) export: relation and classification data from the jobs schema into
public/data/jobs/relations.json. Public-safe columns only (no source_file, no snapshot_at,
no evidence_file/evidence_line, no read_url, no notes). Read-only SQL. Counts are printed so
they can be compared with docs/NUMBERS.json."""
import json, sys, os, datetime
sys.path.insert(0, '/home/user/apexia_kit/tools')
import sys as _s; _s.path.insert(0,'/home/user/apexia_kit/tools')
from q import q

OUT = sys.argv[1] if len(sys.argv) > 1 else '/home/user/work/apexia/public/data/jobs/relations.json'

data = {
    'meta': {
        'source': 'jobs schema (read-only); columns limited to public-safe fields',
        'exported_on': datetime.date.today().isoformat(),
        'note': 'Relations and classifications only. Counts are checked against docs/NUMBERS.json at build time.',
    },
    'departments': q("select slug, name, parent_slug, origin, source_url from jobs.department order by slug"),
    'post_department': q("select post_slug, department_slug from jobs.post_department order by 1,2"),
    'authority_post': q("select authority_slug, post_slug from jobs.authority_post order by 1,2"),
    'exam_post': q("select exam_slug, post_slug from jobs.exam_post order by 1,2"),
    'exam_authority': q("select exam_slug, authority_slug, role from jobs.exam_authority order by 1,2"),
    'register_member': q("select register_key, authority_slug, ordinal from jobs.register_member order by 1,3"),
    'vacancy': q("select slug, title, authority_slug, posts, notice_ref, posted_on, deadline, kind, source_url, selection_method from jobs.vacancy order by slug"),
    'notices': q("select slug, kind, title, memo, href, start_date, end_date, deadline, public_state from jobs.job_notices order by slug"),
    'notice_vacancy': q("select notice_slug, vacancy_slug from jobs.notice_vacancy order by 1,2"),
    'vacancy_post': q("select vacancy_slug, post_slug from jobs.vacancy_post order by 1,2"),
    'authority_contact': q("select slug, contact_state from jobs.authority order by slug"),
    'research_added_evidence': q("select slug, evidence_url from jobs.authority where origin='research-added' order by slug"),
}

# RL1 (owner-ruled): UNTRACED posts stay in the database but are not published in the public files.
import csv as _csv
# M4 correction (directive 2026-11-22): all canonical posts are public, the 27 UNTRACED included.
_UNTRACED = set()
db_counts = {k: len(v) for k, v in data.items() if k != 'meta'}
data['post_department'] = [r for r in data['post_department'] if r['post_slug'] not in _UNTRACED]
data['authority_post'] = [r for r in data['authority_post'] if r['post_slug'] not in _UNTRACED]
data['exam_post'] = [r for r in data['exam_post'] if r['post_slug'] not in _UNTRACED]
data['vacancy_post'] = [r for r in data['vacancy_post'] if r['post_slug'] not in _UNTRACED]
# Departments are WITHHELD from the public export until their count is reconciled (owner ruling).
data['departments'] = []
data['post_department'] = []
# --- Purulia fix (2026-11-19): unique, deterministic notice identity -------------------------------
# Two notices share one 80-character slug, so a slug cannot identify a notice. Each notice gets a
# notice_key: its slug when the slug is unique, otherwise slug + "-" + 8 hex of sha1(memo or title).
# Vacancy -> notice is the EXACT normalised memo (same rule as the build); a title match only when the
# notice has no memo. Any ambiguity aborts the export (no partial file is written).
import hashlib, re as _re
def _norm(x): return _re.sub(r'\s+', ' ', str(x or '')).strip().lower()
_slug_count = {}
for n in data['notices']: _slug_count[n['slug']] = _slug_count.get(n['slug'], 0) + 1
for n in data['notices']:
    if _slug_count[n['slug']] == 1:
        n['notice_key'] = n['slug']
    else:
        n['notice_key'] = n['slug'] + '-' + hashlib.sha1(_norm(n['memo'] or n['title']).encode()).hexdigest()[:8]
_keys = [n['notice_key'] for n in data['notices']]
assert len(_keys) == len(set(_keys)), 'notice_key not unique'
_nv = []
_fail = []
for v in data['vacancy']:
    hits = [n for n in data['notices'] if _norm(n['memo']) and _norm(n['memo']) == _norm(v['notice_ref'])]
    if not hits:
        hits = [n for n in data['notices'] if not n['memo'] and _norm(n['title']) == _norm(v['title'])]
    if len(hits) == 0:
        continue  # vacancy without a notice: no row (as before)
    if len(hits) != 1:
        _fail.append(f"vacancy {v['slug']} matches {len(hits)} notices")
        continue
    _nv.append({'notice_key': hits[0]['notice_key'], 'notice_slug': hits[0]['slug'], 'vacancy_slug': v['slug']})
if _fail:
    raise SystemExit('export aborted: ambiguous vacancy->notice link: ' + '; '.join(_fail))
_db_pairs = {(r['notice_slug'], r['vacancy_slug']) for r in data['notice_vacancy']}
_new_pairs = {(r['notice_slug'], r['vacancy_slug']) for r in _nv}
if _db_pairs != _new_pairs:
    raise SystemExit(f'export aborted: memo join disagrees with jobs.notice_vacancy: only_db={sorted(_db_pairs-_new_pairs)} only_memo={sorted(_new_pairs-_db_pairs)}')
data['notice_vacancy'] = sorted(_nv, key=lambda r: (r['notice_key'], r['vacancy_slug']))
public_counts = {k: len(v) for k, v in data.items() if k != 'meta'}
data['meta']['withheld_from_public'] = ['departments', 'post_department']
data['meta']['db_counts'] = db_counts
data['meta']['public_counts'] = public_counts
data['meta']['internal_only_posts_excluded'] = 0
data['meta']['rule'] = 'Every canonical post (348) is published, including posts whose source line is not traced. Provenance fields are not published.'

with open(OUT, 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=1)

counts = {k: len(v) for k, v in data.items() if k != 'meta'}
print(json.dumps(counts))
print('wrote', OUT)
