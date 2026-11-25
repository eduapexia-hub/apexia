# Regenerates the public post files from the canonical table jobs.post (all 348 rows) using the
# same serialisation as apexia_kit/tools/m1c_exports.py (cell(), csv CRLF, json indent=1).
# Step 1 proves the serialiser reproduces the CURRENT 321-row bytes from the database, using the
# current rows as the control. Step 2 writes the 348-row files only if step 1 passes.
# Usage: regen_public_posts.py [--write]
import csv, io, json, sys, urllib.request
ROOT = '/home/user/recovery/canonical-clone/'
env = {}
for line in open('/home/user/apexia_kit/secrets.env', encoding='utf-8'):
    if '=' in line and not line.startswith('#'):
        k, v = line.rstrip('\n').split('=', 1); env[k] = v
url, key = env['SUPABASE_URL'].rstrip('/'), env['SUPABASE_SERVICE_ROLE_KEY']
req = urllib.request.Request(url + '/rest/v1/post?select=slug,name,group_code,department_slug,source_url&order=name.asc&limit=2000',
    headers={"apikey": key, "Authorization": f"Bearer {key}", "Accept-Profile": "jobs", "User-Agent": "Mozilla/5.0 apexia-m4-regen"})
db = json.load(urllib.request.urlopen(req, timeout=60))
assert len(db) == 348, len(db)

def cell(v):  # identical to m1c_exports.cell
    if v is None: return ""
    if isinstance(v, (list, dict)): v = json.dumps(v, ensure_ascii=False)
    return " | ".join(part.strip() for part in str(v).splitlines() if part.strip())

def csv_bytes(rows, cols):
    buf = io.StringIO(newline="")
    w = csv.writer(buf); w.writerow(cols)
    for r in rows: w.writerow([cell(r.get(c)) for c in cols])
    return buf.getvalue().encode('utf-8')

def json_bytes(rows):
    return json.dumps(rows, ensure_ascii=False, indent=1).encode('utf-8')

# ---- step 1: control. Current public files must be reproduced from the DB rows that are public today.
cur_json = open(ROOT + 'public/data/jobs/posts.json', 'rb').read()
cur_csv = open(ROOT + 'public/data/jobs/posts.csv', 'rb').read()
cur_slugs = {r['slug'] for r in json.loads(cur_json)}
control = [r for r in db if r['slug'] in cur_slugs]
ctl_json = json_bytes(control)
ctl_csv = csv_bytes(control, ["slug", "name", "group_code", "source_url"])
ok_json = ctl_json == cur_json; ok_csv = ctl_csv == cur_csv
print(f"control rows={len(control)} json_bytes_identical={ok_json} csv_bytes_identical={ok_csv}")
if not (ok_json and ok_csv):
    print("CONTROL FAILED: serialiser does not reproduce current bytes; nothing written"); sys.exit(1)

# ---- step 2: full 348 rows
full_json = json_bytes(db)
full_csv = csv_bytes(db, ["slug", "name", "group_code", "source_url"])
print(f"full rows={len(db)} json_bytes={len(full_json)} csv_bytes={len(full_csv)}")
if '--write' in sys.argv:
    open(ROOT + 'public/data/jobs/posts.json', 'wb').write(full_json)
    open(ROOT + 'public/data/jobs/posts.csv', 'wb').write(full_csv)
    print('WRITTEN posts.json, posts.csv (348 rows)')

# ---- step 3: search index. Only the "post" entries are replaced; authority/exam/notice entries are
# kept as they are. Post entries use the m1c_exports shape and sit after the exam entries.
if '--write' in sys.argv:
    idx = json.load(open(ROOT + 'public/data/jobs/search-index.json', encoding='utf-8'))
    others = [e for e in idx if e['k'] != 'post']
    last_exam = max(i for i, e in enumerate(others) if e['k'] == 'exam')
    posts_e = [{"k": "post", "s": p["slug"], "t": p["name"], "u": ""} for p in db]
    new = others[:last_exam + 1] + posts_e + others[last_exam + 1:]
    open(ROOT + 'public/data/jobs/search-index.json', 'w', encoding='utf-8').write(
        json.dumps(new, ensure_ascii=False, separators=(",", ":")))
    print('WRITTEN search-index.json entries', len(new))
