# Alias inventory reconciliation: counts alias RECORDS (authority groups) and individual alias TERMS
# from every source that exists in the workspace, and checks the generated search index against them.
import json, os, sys
R = 'docs/m4/evidence/reconciliation/'
out = {}
src = json.load(open('/home/user/apexia_synthesis/data/x8_aliases.json', encoding='utf-8'))
repo = json.load(open('app/jobs/_data/x8-search-aliases.json', encoding='utf-8'))
out['source_file_identical_to_repo_copy'] = open('/home/user/apexia_synthesis/data/x8_aliases.json','rb').read() == open('app/jobs/_data/x8-search-aliases.json','rb').read()
al = repo['aliases']
out['alias_records_authority_groups'] = len(al)
out['alias_terms_individual'] = sum(len(v) for v in al.values())
out['alias_records_per_key'] = {k: len(v) for k, v in al.items()}
qe = repo['query_expansion']; be = repo['bengali_expansion']
out['query_expansion_keys'] = len(qe); out['query_expansion_terms'] = sum(len(v) for v in qe.values())
out['bengali_expansion_terms'] = len(be)
S = json.load(open('public/jobs/search.json', encoding='utf-8'))
q_entries = [e for e in S if e.get('q')]
out['search_index_entries_with_alias_field'] = len(q_entries)
# every alias term must appear in its entry's q field
miss = []
by_slug = {e['t']: e for e in q_entries}
auth = {a['slug']: a for a in json.load(open('public/data/jobs/authorities.json', encoding='utf-8'))}
present = 0
for slug, terms in al.items():
    name = auth[slug]['name']
    e = next((x for x in q_entries if x['t'] == name), None)
    if e is None: miss.append((slug, 'no index entry')); continue
    for t in terms:
        if t.lower() in e['q'].lower(): present += 1
        else: miss.append((slug, t))
out['search_index_alias_terms_present'] = present
out['alias_terms_missing_from_index'] = miss
out['old_claim_123_reproducible'] = False
out['search_sources_searched_for_>10_alias_keys'] = 'workspace repos, snapshot, apexia_synthesis, apexia_kit: only table = 10 keys / 31 terms'
out['RESULT'] = 'PASS' if (out['alias_records_authority_groups'] == 10 and out['alias_terms_individual'] == 31 and not miss and out['source_file_identical_to_repo_copy']) else 'FAIL'
json.dump(out, open(R + 'alias_reconciliation.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(json.dumps({k: v for k, v in out.items() if k != 'alias_records_per_key'}, ensure_ascii=False, indent=1))
sys.exit(0 if out['RESULT'] == 'PASS' else 1)
