"""M4 C3: route reconciliation. Expected = canonical entity routes from public/jobs/search.json (the canonical identity
index built from the M1 data) plus the Jobs section routes in docs/m4/sitemap_audit/route_classification.json (INCLUDE).
Generated = every Jobs index.html. Sitemap = /jobs/ <loc> entries. Responses = HTTP status fetched from BASE.
Unknown Jobs URLs must return 404. Usage: python3 route_reconcile.py BASE PUBLIC OUT_JSON [--no-fetch]"""
import json, os, re, sys, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor

# Browser-style User-Agent: the edge answers the default Python agent with 403 (a client identification, not a page defect).
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131 Safari/537.36 apexia-m4-check"}
base, pub, out = sys.argv[1].rstrip("/"), sys.argv[2], sys.argv[3]
fetch = "--no-fetch" not in sys.argv

search = json.load(open(os.path.join(pub, "jobs/search.json"), encoding="utf-8"))
# D6: notice entries are fragments (#vac-00N) on /jobs/notices/. They are NOT routes; their canonical route is /jobs/vacancy/vac-00N/.
fragments = sorted({e["u"] for e in search if "#" in e["u"]})
notices_html = open(os.path.join(pub, "jobs/notices/index.html"), encoding="utf-8").read()
decisions = json.load(open("docs/m4/sitemap_audit/route_decisions_m4.json", encoding="utf-8"))
expected = {e["u"] for e in search if "#" not in e["u"]}
expected |= set(decisions["section_routes_D5"]) | set(decisions["vacancy_routes_D6"])
expected |= set(decisions["notice_fragment_map_D6"].values())
cls = json.load(open("docs/m4/sitemap_audit/route_classification.json", encoding="utf-8"))
include = [r["route"] if isinstance(r, dict) and "route" in r else r for r in cls["routes"] if isinstance(r, dict) and r.get("decision") == "INCLUDE"]
expected |= {r for r in include if str(r).startswith("/jobs")}
expected = {u if u.endswith("/") or "." in u.split("/")[-1] else u + "/" for u in expected}

generated = set()
for d, _, fs in os.walk(os.path.join(pub, "jobs")):
    if "index.html" in fs:
        rel = "/" + os.path.relpath(d, pub).replace(os.sep, "/") + "/"
        if not (rel.startswith("/jobs/life/") or rel.startswith("/jobs/_gallery/")):
            generated.add(rel)

sm = open(os.path.join(pub, "sitemap.xml"), encoding="utf-8").read()
sitemap_jobs = {re.sub(r"^https?://[^/]+", "", l) for l in re.findall(r"<loc>([^<]+)</loc>", sm)}
sitemap_jobs = {u for u in sitemap_jobs if u.startswith("/jobs/")}

def status(path):
    try:
        with urllib.request.urlopen(urllib.request.Request(base + path, method="GET", headers=UA), timeout=30) as r:
            return r.status
    except urllib.error.HTTPError as e:
        return e.code
    except Exception as e:
        return f"error: {e}"

unknown = ["/jobs/does-not-exist/", "/jobs/exam/no-such-exam/", "/jobs/authority/no-such-body/", "/jobs/post/no-such-post/", "/jobs/vacancy/vac-999/", "/jobs/nope"]
res = {}
if fetch:
    targets = sorted(expected | sitemap_jobs)
    with ThreadPoolExecutor(max_workers=8) as ex:
        for path, st in zip(targets, ex.map(status, targets)):
            res[path] = st
    unknown_res = {u: status(u) for u in unknown}
else:
    unknown_res = {}

report = {
    "expected_routes": len(expected),
    "notice_fragments_checked": len(fragments),
    "notice_fragments_missing_anchor": [f for f in fragments if ('id="%s"' % f.split("#")[1]) not in notices_html],
    "generated_routes": len(generated),
    "sitemap_jobs_routes": len(sitemap_jobs),
    "expected_missing_from_generated": sorted(expected - generated),
    "generated_not_expected": sorted(generated - expected),
    "expected_not_in_sitemap": sorted(expected - sitemap_jobs),
    "sitemap_not_generated": sorted(sitemap_jobs - generated),
    "responses_not_200": {p: s for p, s in res.items() if s != 200 and p in expected},
    "sitemap_responses_not_200": {p: s for p, s in res.items() if s != 200 and p in sitemap_jobs},
    "unknown_urls": unknown_res,
    "unknown_not_404": {u: s for u, s in unknown_res.items() if s != 404},
    "fetched": fetch,
}
json.dump(report, open(out, "w"), ensure_ascii=False, indent=1)
print(json.dumps({k: (len(v) if isinstance(v, (list, dict)) else v) for k, v in report.items()}, indent=0))
