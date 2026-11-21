"""M4 P4: auditable inventory of the app sitemap entries. For each entry in the original sitemap (git 931b6b4),
map it to the page source that serves it and record signals. Output: docs/m4/sitemap_audit/inventory.json.
Signals are source-level only; they do not prove runtime behaviour (see the exit report).
Usage: python3 app/jobs/_tests/m4/app_route_inventory.py ROUTES_FILE
"""
import sys, os, re, json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[4]
routes = [l.strip() for l in open(sys.argv[1]) if l.strip()]
pages = []
def walk(d, segs):
    for e in sorted(os.listdir(d)):
        p = d / e
        if p.is_dir():
            if e.startswith("_") or e.startswith("."): continue
            walk(p, segs if e.startswith("(") else segs + [e])
        elif re.fullmatch(r"page\.(tsx|ts|jsx|js)", e):
            pages.append((segs, p))
walk(ROOT / "app", [])
def matches(route, segs):
    parts = [] if route == "/" else route.strip("/").split("/")
    def rec(i, j):
        if j == len(segs): return i == len(parts)
        if i >= len(parts): return False
        if segs[j].startswith("["): return rec(i + 1, j + 1)
        return segs[j] == parts[i] and rec(i + 1, j + 1)
    return rec(0, 0)
AUTH = re.compile(r"useAuth|getUser\(|getSession\(|requireAuth|supabase\.auth|redirect\(['\"]/login|router\.push\(['\"]/login|/login\?|signInWith|auth\.uid|currentUser", re.I)
PLACE = re.compile(r"coming soon|coming-soon|comingSoon|under construction|placeholder|not yet available|will be available", re.I)
NOINDEX = re.compile(r"noindex|robots:\s*\{[^}]*index:\s*false", re.I)
out = []
for r in routes:
    cands = [(segs, p) for segs, p in pages if matches(r, segs)]
    # prefer the most specific (fewest dynamic segments)
    cands.sort(key=lambda c: sum(s.startswith("[") for s in c[0]))
    rec = {"route": r, "page": None, "lines": 0, "auth_signals": 0, "placeholder_signals": 0, "noindex": False, "dynamic": False, "notes": []}
    if not cands:
        rec["notes"].append("NO PAGE FILE MATCHES")
    else:
        segs, p = cands[0]
        rec["page"] = str(p.relative_to(ROOT)); rec["dynamic"] = any(s.startswith("[") for s in segs)
        src = p.read_text(encoding="utf-8", errors="replace")
        rec["lines"] = src.count("\n") + 1
        rec["auth_signals"] = len(AUTH.findall(src))
        rec["placeholder_signals"] = len(PLACE.findall(src))
        rec["noindex"] = bool(NOINDEX.search(src))
        # nearest layout that might gate auth
        lay = [q for q in [p.parent / "layout.tsx", p.parent / "layout.jsx", ROOT / "app/layout.tsx"] if q.exists()]
        for q in lay:
            ls = q.read_text(encoding="utf-8", errors="replace")
            if AUTH.search(ls): rec["notes"].append(f"auth in layout {q.relative_to(ROOT)}")
    out.append(rec)
os.makedirs(ROOT / "docs/m4/sitemap_audit", exist_ok=True)
json.dump(out, open(ROOT / "docs/m4/sitemap_audit/inventory.json", "w"), indent=1, ensure_ascii=False)
print(f"inventory {len(out)} routes; no-file {sum('NO PAGE' in ' '.join(o['notes']) for o in out)}; auth-signal {sum(o['auth_signals']>0 for o in out)}; placeholder-signal {sum(o['placeholder_signals']>0 for o in out)}; noindex {sum(o['noindex'] for o in out)}")
