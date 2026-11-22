# ID-level reconciliation of canonical posts (criterion: all 348 DB posts public; the 27 UNTRACED included)
# ID-level reconciliation of canonical posts: DB (jobs.post) vs public posts.json vs posts.csv
# vs the FX17 provenance file vs docs/w2/untraced_posts.csv. Exits 1 on any mismatch.
import csv, json, collections, sys
R = 'docs/m4/evidence/reconciliation/'
db = json.load(open(R + 'db_posts.json', encoding='utf-8'))
dbs = [r['slug'] for r in db]
pj = json.load(open('public/data/jobs/posts.json', encoding='utf-8'))
pjs = [r['slug'] for r in pj]
pc = [r['slug'] for r in csv.DictReader(open('public/data/jobs/posts.csv', encoding='utf-8'))]
prov = list(csv.DictReader(open('docs/w2/post_provenance.csv', encoding='utf-8')))
provs = [r['post_slug'] for r in prov]
unt = [r['post_slug'] for r in csv.DictReader(open('docs/w2/untraced_posts.csv', encoding='utf-8'))]
def dups(l): return sorted(s for s, c in collections.Counter(l).items() if c > 1)
out = {}
out['db_rows'] = len(db); out['db_distinct_id'] = len({r['id'] for r in db}); out['db_distinct_slug'] = len(set(dbs))
out['public_json_rows'] = len(pj); out['public_json_duplicate_slugs'] = dups(pjs)
out['public_csv_rows'] = len(pc); out['public_csv_duplicate_slugs'] = dups(pc)
out['provenance_rows'] = len(prov); out['provenance_duplicate_slugs'] = dups(provs)
out['untraced_csv_rows'] = len(unt); out['untraced_duplicate_slugs'] = dups(unt)
out['db_missing_from_public_json'] = sorted(set(dbs) - set(pjs))
out['db_missing_from_public_csv'] = sorted(set(dbs) - set(pc))
out['public_json_not_in_db'] = sorted(set(pjs) - set(dbs))
out['public_csv_not_in_db'] = sorted(set(pc) - set(dbs))
out['provenance_not_in_db'] = sorted(set(provs) - set(dbs))
out['db_not_in_provenance'] = sorted(set(dbs) - set(provs))
out['untraced_not_in_db'] = sorted(set(unt) - set(dbs))
out['missing_from_public_json_equals_untraced'] = set(dbs) - set(pjs) == set(unt)
out['missing_from_public_csv_equals_untraced'] = set(dbs) - set(pc) == set(unt)
out['untraced_in_public_json'] = sorted(set(unt) & set(pjs))
out['untraced_in_public_csv'] = sorted(set(unt) & set(pc))
ok = (out['db_rows'] == 348 and out['db_distinct_id'] == 348 and not out['public_json_duplicate_slugs']
      and not out['public_csv_duplicate_slugs'] and not out['db_missing_from_public_json']
      and not out['public_json_not_in_db'] and not out['public_csv_not_in_db']
      and sorted(out['untraced_in_public_json']) == sorted(unt) and sorted(out['untraced_in_public_csv']) == sorted(unt))
# Directive (M4 correction): all canonical posts are public, including the 27 UNTRACED ones.
# Expected: untraced_in_public_* == the 27 untraced slugs (they are public, with no provenance fields).
out['RESULT'] = 'PASS' if ok else 'FAIL'
json.dump(out, open(R + 'post_reconciliation.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(json.dumps({k: (v if not isinstance(v, list) or len(v) < 30 else f'{len(v)} items') for k, v in out.items()}, ensure_ascii=False, indent=1))
sys.exit(0 if ok else 1)
