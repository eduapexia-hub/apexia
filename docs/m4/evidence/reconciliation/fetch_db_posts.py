# Read-only export of jobs.post from the canonical database (service key read from the
# workspace kit; never written to disk). Writes db_posts.json with every row, all columns.
import json, os, urllib.request, sys
env = {}
for line in open('/home/user/apexia_kit/secrets.env', encoding='utf-8'):
    if '=' in line and not line.startswith('#'):
        k, v = line.rstrip('\n').split('=', 1); env[k] = v
url, key = env['SUPABASE_URL'].rstrip('/'), env['SUPABASE_SERVICE_ROLE_KEY']
rows, off, page = [], 0, 1000
while True:
    req = urllib.request.Request(f"{url}/rest/v1/post?select=*&order=id.asc&offset={off}&limit={page}",
        headers={"apikey": key, "Authorization": f"Bearer {key}", "Accept-Profile": "jobs",
                 "User-Agent": "Mozilla/5.0 apexia-m4-recon"})
    with urllib.request.urlopen(req, timeout=60) as r:
        batch = json.load(r)
    rows += batch
    if len(batch) < page: break
    off += page
json.dump(rows, open(sys.argv[1], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('db post rows:', len(rows), '| distinct id:', len({r['id'] for r in rows}), '| distinct slug:', len({r['slug'] for r in rows}))
print('columns:', sorted(rows[0].keys()))
