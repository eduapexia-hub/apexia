"""M4 P6 support: every internal link (href beginning with /) on every generated Jobs page resolves to a file
or directory index under public/. Also checks that every same-page fragment (#id) exists on its page.
Usage: python3 app/jobs/_tests/m4/links_check.py public
"""
import sys, os, re, html
from html.parser import HTMLParser
pub = sys.argv[1]
class P(HTMLParser):
    def __init__(s): super().__init__(); s.hrefs=[]; s.ids=set()
    def handle_starttag(s, tag, a):
        d=dict(a)
        if "id" in d and d["id"]: s.ids.add(d["id"])
        if "name" in d and tag=="a" and d["name"]: s.ids.add(d["name"])
        if tag in ("a","link") and d.get("href"): s.hrefs.append(d["href"])
        if tag=="link" and d.get("rel") and "alternate" in d.get("rel","") : pass
pages=[]
for root,dirs,files in os.walk(os.path.join(pub,"jobs")):
    rel=os.path.relpath(root,pub).replace(os.sep,"/")
    if rel.startswith("jobs/life") or rel.startswith("jobs/assets"): dirs[:]=[]; continue
    if "index.html" in files: pages.append(os.path.join(root,"index.html"))
def target_ok(path):
    path=path.split("?")[0]
    f=os.path.join(pub,path.lstrip("/"))
    return os.path.isfile(f) or os.path.isfile(os.path.join(f,"index.html")) or os.path.isfile(f+".html")
broken=[]; frag=[]; n=0
ids_cache={}
for pg in pages:
    text=open(pg,encoding="utf-8").read()
    p=P(); p.feed(text); ids_cache[pg]=p.ids
    for h in p.hrefs:
        h=html.unescape(h)
        if h.startswith("/") and not h.startswith("//"):
            n+=1
            tgt,_,fr=h.partition("#")
            if tgt and not target_ok(tgt): broken.append((os.path.relpath(pg,pub),h))
for pg in pages:
    text=open(pg,encoding="utf-8").read(); p=P(); p.feed(text)
    for h in p.hrefs:
        h=html.unescape(h)
        if h.startswith("#") and h[1:] and h[1:] not in ids_cache[pg]: frag.append((os.path.relpath(pg,pub),h))
print(f"LINKS pages={len(pages)} internal_links={n} broken={len(broken)} missing_fragments={len(frag)}")
for b in broken[:20]: print("  BROKEN", b)
for f in frag[:20]: print("  FRAG", f)
sys.exit(1 if broken or frag else 0)
