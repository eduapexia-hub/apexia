# Independent check, derived from the canonical database (jobs.post), not from the generated files:
# every canonical post has (a) a built page under out/ whose HTML contains the post name,
# (b) a sitemap entry, (c) a row in public posts.json and posts.csv.
# Usage: db_post_routes.py <db_posts.json> [--break]   (--break drops one post; must exit 1)
import csv, html, json, re, sys, os
from urllib.parse import urlparse
db_path = sys.argv[1]
brk = '--break' in sys.argv
db = json.load(open(db_path, encoding='utf-8'))
slugs = [r['slug'] for r in db]
sitemap = {urlparse(u).path for u in re.findall(r'<loc>([^<]+)</loc>', open('public/sitemap.xml', encoding='utf-8').read())}
pj = {r['slug'] for r in json.load(open('public/data/jobs/posts.json', encoding='utf-8'))}
pc = {r['slug'] for r in csv.DictReader(open('public/data/jobs/posts.csv', encoding='utf-8'))}
if brk:  # simulate a dropped route in the sitemap
    sitemap.discard(f"/jobs/post/{slugs[0]}/")
fails = []
for r in db:
    s = r['slug']
    page = f"out/jobs/post/{s}/index.html"
    if not os.path.exists(page):
        fails.append(('no page', s)); continue
    txt = html.unescape(open(page, encoding='utf-8').read())
    if r['name'] not in txt and html.escape(r['name']) not in open(page, encoding='utf-8').read():
        fails.append(('name not on page', s))
    if f"/jobs/post/{s}/" not in sitemap:
        fails.append(('not in sitemap', s))
    if s not in pj: fails.append(('not in posts.json', s))
    if s not in pc: fails.append(('not in posts.csv', s))
print(f"db posts={len(slugs)} checked={len(slugs)} failures={len(fails)}" + ("  [BREAK-IT MODE]" if brk else ""))
for f in fails[:10]: print('  FAIL', f)
sys.exit(1 if fails else 0)
