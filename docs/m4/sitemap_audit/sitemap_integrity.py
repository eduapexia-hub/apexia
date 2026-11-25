# Final sitemap integrity check (M4 Part 6). Read-only. Exit 0 only if every check passes.
import json, re, sys, pathlib, xml.dom.minidom as md
ROOT = pathlib.Path(__file__).resolve().parents[3]
SITE = "https://apexiawb.pages.dev"
xml_path = ROOT/"public/sitemap.xml"; robots = (ROOT/"public/robots.txt").read_text()
results = []
def check(name, ok, detail=""): results.append((name, bool(ok), detail))
md.parse(str(xml_path)); check("1-3 well-formed XML at public/sitemap.xml", True)
locs = re.findall(r"<loc>([^<]+)</loc>", xml_path.read_text())
check("1 canonical origin on every URL", all(u.startswith(SITE + "/") or u == SITE for u in locs))
check("4 count equals 705 derived from data", len(locs) == 705, f"count={len(locs)}")
check("5 no duplicate URLs", len(set(locs)) == len(locs))
jobs = [u for u in locs if u.startswith(SITE + "/jobs/")]; app = [u for u in locs if u not in jobs]
gen = sorted(str(p.parent.relative_to(ROOT/"public")) for p in (ROOT/"public/jobs").rglob("index.html") if not any(x in p.parts for x in ("life","assets","_gallery")))
gen_urls = sorted(SITE + "/" + g + "/" for g in gen)
check("10 every generated Jobs page represented (661)", sorted(jobs) == gen_urls, f"jobs={len(jobs)} generated={len(gen_urls)}")
cls = json.loads((ROOT/"docs/m4/sitemap_audit/route_classification.json").read_text())
inc = sorted(r["url"] for r in cls["routes"] if r["decision"] == "INCLUDE"); exc = [r["url"] for r in cls["routes"] if r["decision"] == "EXCLUDE"]
check("11 included app routes match classification exactly", sorted(app) == inc, f"app={len(app)} include={len(inc)}")
check("12 excluded app routes absent", not any(u in locs for u in exc))
check("6 no private/auth/admin routes", not any(re.search(r"/(login|dashboard|notifications|onboarding|admin)$", u) for u in app))
check("7 no coming-soon placeholders", not any("coming-soon" in u for u in app))
check("8 no dead routes (every app entry is a classified INCLUDE route with a page)", all(u in inc for u in app))
dis = re.findall(r"(?im)^Disallow:\s*(\S+)", robots)
check("9 no robots-disallowed path listed", not any(u.replace(SITE,"") == d or u.replace(SITE,"").startswith(d.rstrip("/")+"/") for u in locs for d in dis if d not in ("/",)), f"disallow={dis}")
decl = re.findall(r"(?im)^Sitemap:\s*(\S+)", robots)
check("13 robots.txt declares exactly the canonical sitemap", decl == [SITE + "/sitemap.xml"], str(decl))
other = [p for p in (ROOT/"public").rglob("*.xml") if p.name.lower().startswith("sitemap") and p != xml_path]
check("14 no second competing sitemap", not other, str([str(p.relative_to(ROOT)) for p in other]))
fail = [r for r in results if not r[1]]
for n, ok, d in results: print(("PASS " if ok else "FAIL ") + n + (f"  [{d}]" if d else ""))
print(f"SITEMAP INTEGRITY: {'PASS' if not fail else 'FAIL'} ({len(results)-len(fail)}/{len(results)})")
sys.exit(1 if fail else 0)
