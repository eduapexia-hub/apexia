# M4 rendered-route check for the INCLUDE set. Requests each route from a running server (BASE, default http://127.0.0.1:3100)
# and records HTTP status, title, h1 count, canonical link, visible text size, placeholder wording, auth redirects, and
# the status of each unique internal link found on the included pages. Writes render_check.json next to this file.
import json, re, sys, html, urllib.request, urllib.error, pathlib, time
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:3100"
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
SITE = "https://apexiawb.pages.dev"
cls = json.loads((HERE/"route_classification.json").read_text())
routes = [r["route"] for r in cls["routes"] if r["decision"] == "INCLUDE"]
PLACEHOLDER = re.compile(r"coming soon|being built|being written|format sample|in preparation|will appear here|will be published here|placeholder|under construction", re.I)
AUTH = re.compile(r"sign in|log in|login", re.I)

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k): return None
opener = urllib.request.build_opener(NoRedirect)

def fetch(path, timeout=240):
    req = urllib.request.Request(BASE + path, headers={"User-Agent": "apexia-m4-render-check"})
    try:
        with opener.open(req, timeout=timeout) as r:
            return r.status, r.headers.get("Location"), r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        loc = e.headers.get("Location") if e.headers else None
        body = e.read().decode("utf-8", "replace") if e.fp else ""
        return e.code, loc, body
    except Exception as e:
        return None, None, f"ERROR {type(e).__name__}: {e}"

def visible_text(doc):
    doc = re.sub(r"(?is)<(script|style|noscript|svg)\b.*?</\1>", " ", doc)
    doc = re.sub(r"(?s)<[^>]+>", " ", doc)
    return re.sub(r"\s+", " ", html.unescape(doc)).strip()

pages, link_cache = [], {}
for route in routes:
    t0 = time.time()
    status, loc, doc = fetch(route)
    rec = {"route": route, "expected_canonical": SITE + ("/" if route == "/" else route), "http_status": status, "redirect": loc, "seconds": round(time.time()-t0, 1)}
    if status == 200:
        title = re.search(r"(?is)<title[^>]*>(.*?)</title>", doc)
        h1s = re.findall(r"(?is)<h1[\s>].*?</h1>", doc)
        canon = re.search(r"""(?is)<link[^>]+rel=["']canonical["'][^>]*>""", doc)
        canon_href = re.search(r"""href=["']([^"']+)""", canon.group(0)).group(1) if canon else None
        text = visible_text(doc)
        main = re.search(r"(?is)<main[\s>].*?</main>", doc)
        main_text = visible_text(main.group(0)) if main else ""
        ph = sorted(set(m.group(0).lower() for m in PLACEHOLDER.finditer(text)))
        rec.update({
            "title": html.unescape(title.group(1)).strip() if title else "",
            "h1_count": len(h1s),
            "h1": visible_text(h1s[0])[:120] if h1s else "",
            "canonical_href": canon_href,
            "canonical_matches": canon_href == rec["expected_canonical"] if canon_href else False,
            "visible_chars": len(text), "main_chars": len(main_text), "has_main_element": bool(main),
            "placeholder_hits": ph,
            "auth_wall_text": bool(AUTH.search(text[:400])) and "sign in" in text.lower()[:400],
        })
        internal = sorted(set(h.split("#")[0].split("?")[0] for h in re.findall(r"""href=["'](/[^"'#?\s][^"']*)""", doc)))
        rec["internal_links"] = len(internal)
        for ln in internal:
            if ln not in link_cache:
                s, l2, _ = fetch(ln, timeout=240)
                link_cache[ln] = {"status": s, "redirect": l2}
        rec["broken_internal_links"] = [ln for ln in internal if link_cache[ln]["status"] not in (200,)]
    pages.append(rec)
    print(route, status, rec.get("h1_count"), rec.get("visible_chars"), flush=True)

out = {"base": BASE, "method": "next dev server (source-rendered, NOT a production build)", "routes_checked": len(pages),
       "unique_internal_links_checked": len(link_cache), "link_status": link_cache, "pages": pages}
(HERE/"render_check.json").write_text(json.dumps(out, indent=2)+"\n")
print("written", len(pages), "pages;", len(link_cache), "unique links")
