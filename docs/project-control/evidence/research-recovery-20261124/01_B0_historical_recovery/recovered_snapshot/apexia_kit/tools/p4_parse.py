#!/usr/bin/env python3
"""
APEXIA · p4_parse.py — P4: "the site answered" is not "we can read notices".

For every host that answers, this finds the recruitment/notice listing and proves
it by extracting sample items:

  LIST-PARSEABLE   a listing was found and items came out of it
  LIST-NOT-FOUND   the site answers but no notice/recruitment listing is linked
  NEEDS-BROWSER    a listing is linked but its content is rendered by JavaScript

Family detection: s3waas (the WB district platform), NIC / Liferay, WordPress,
custom (php/asp), js-rendered.

Outputs data/p4_parse.json and apexia_synthesis/P4_PARSE_READINESS.md
"""
import asyncio
import json
import re
import ssl
import sys
import time
from collections import Counter
from urllib.parse import urljoin, urlparse

import aiohttp

DATA = "/home/user/apexia_synthesis/data"
OUT = f"{DATA}/p4_parse.json"
MD = "/home/user/apexia_synthesis/P4_PARSE_READINESS.md"
UA = "Mozilla/5.0 (compatible; ApexiaReader/1.0; +https://jobs.apexiawb.pages.dev)"
KEYWORDS = ("recruit", "notice", "career", "vacanc", "employment", "advertis",
            "notification", "result", "appointment", "job")
CONC = 8
T = 20


def family_of(html, url):
    h = html.lower()
    if "s3waas" in h or "/notice_category/" in h or "/uploads/sites/" in h:
        return "s3waas"
    if "wp-content" in h or "wp-json" in h or "/wp-includes/" in h:
        return "wordpress"
    if "liferay" in h or "/wps/portal" in h or "nic.in" in h and "portal" in h:
        return "nic-portal"
    if re.search(r'<div id="(root|app)">', h) or h.count("<script") > 12 and len(re.sub(r"<script.*?</script>", "", h, flags=re.S)) < 3000:
        return "js-rendered"
    if url.endswith((".aspx", ".jsp", ".php")) or ".aspx" in h or ".jsp" in h:
        return "custom-asp-jsp"
    return "custom-html"


def links(html, base):
    out = []
    for m in re.finditer(r'<a[^>]+href="([^"#]+)"[^>]*>(.*?)</a>', html, re.I | re.S):
        href, text = m.group(1), re.sub(r"<[^>]+>", " ", m.group(2))
        text = re.sub(r"\s+", " ", text).strip()
        low = (href + " " + text).lower()
        score = sum(3 if k in text.lower() else 1 for k in KEYWORDS if k in low)
        if score:
            out.append({"href": urljoin(base, href), "text": text[:120], "score": score})
    out.sort(key=lambda x: -x["score"])
    seen, uniq = set(), []
    for l in out:
        if l["href"] not in seen:
            seen.add(l["href"])
            uniq.append(l)
    return uniq[:12]


def items(html, base):
    """Rows of a listing: an anchor with a date near it, or a table row."""
    got = []
    for m in re.finditer(r'<a[^>]+href="([^"#]+)"[^>]*>(.*?)</a>', html, re.I | re.S):
        text = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", m.group(2))).strip()
        if not text or len(text) < 8:
            continue
        window = html[max(0, m.start() - 300):m.end() + 300]
        dm = re.search(r"(\d{1,2}[./-]\d{1,2}[./-]\d{2,4}|\d{1,2}\s+\w{3,9},?\s+\d{4})", window)
        if dm or re.search(r"notice|recruit|advertis|vacanc", text, re.I):
            got.append({"title": text[:140], "href": urljoin(base, m.group(1)),
                        "dateText": dm.group(1) if dm else ""})
        if len(got) >= 5:
            break
    return got


async def fetch(session, url):
    try:
        async with session.get(url, timeout=aiohttp.ClientTimeout(total=T),
                               headers={"User-Agent": UA}, ssl=False) as r:
            return r.status, await r.text(errors="replace")
    except Exception as e:  # noqa: BLE001
        return 0, f"__ERROR__{type(e).__name__}"


async def probe(session, host, known_watch):
    rec = {"host": host, "at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())}
    if known_watch:
        status, html = await fetch(session, known_watch)
        if status and status < 400:
            rec["listingUrl"] = known_watch
            rec["via"] = "corpus watch URL"
            rec["family"] = family_of(html, known_watch)
            rec["samples"] = items(html, known_watch)
            rec["state"] = "LIST-PARSEABLE" if rec["samples"] else "NEEDS-BROWSER"
            return rec
    for scheme in ("https", "http"):
        status, html = await fetch(session, f"{scheme}://{host}/")
        if status and status < 400 and "__ERROR__" not in html:
            rec["homeStatus"] = status
            rec["family"] = family_of(html, f"{scheme}://{host}/")
            cands = links(html, f"{scheme}://{host}/")
            rec["candidates"] = [{"href": c["href"], "text": c["text"]} for c in cands[:5]]
            for c in cands[:4]:
                st2, h2 = await fetch(session, c["href"])
                if st2 and st2 < 400:
                    got = items(h2, c["href"])
                    if got:
                        rec["listingUrl"] = c["href"]
                        rec["via"] = "home page navigation"
                        rec["samples"] = got
                        rec["family"] = family_of(h2, c["href"])
                        rec["state"] = "LIST-PARSEABLE"
                        return rec
                    if not rec.get("listingUrl"):
                        rec["listingUrl"] = c["href"]
                        rec["via"] = "home page navigation (no items extracted)"
            if rec.get("listingUrl"):
                rec["state"] = "NEEDS-BROWSER"
                rec["samples"] = []
                return rec
            rec["state"] = "LIST-NOT-FOUND"
            return rec
    rec["state"] = "NO-ANSWER-HERE"
    return rec


async def main():
    auth = json.load(open(f"{DATA}/authorities.json"))["authorities"]
    p3 = json.load(open(f"{DATA}/p3_tls.json"))
    india = json.load(open(f"{DATA}/p3_india.json"))
    # every host that answered somewhere
    answering = []
    for a in auth:
        h = a["host"]
        if p3.get(h, {}).get("status", "").startswith("READ-OK"):
            answering.append(h)
        elif india.get(h, {}).get("verdict") in ("INDIA-OK", "INDIA-OK-PLAIN-HTTP"):
            answering.append(h)
        elif h not in p3:
            answering.append(h)          # answered in the C3 passes
    known = {a["host"]: (a["watch"][0] if a["watch"] else None) for a in auth}

    try:
        store = json.load(open(OUT))
    except Exception:  # noqa: BLE001
        store = {}
    todo = [h for h in answering if h not in store]
    print(f"P4: {len(answering)} answering hosts, {len(todo)} to check")

    conn = aiohttp.TCPConnector(limit=CONC, force_close=True)
    async with aiohttp.ClientSession(connector=conn) as s:
        sem = asyncio.Semaphore(CONC)

        async def run(h):
            async with sem:
                r = await probe(s, h, known.get(h))
                store[h] = r
                print(f"  {h:<38}{r['state']:<18}{r.get('family','')}", flush=True)
                return r

        for chunk in [todo[i:i + 25] for i in range(0, len(todo), 25)]:
            await asyncio.gather(*[run(h) for h in chunk])
            json.dump(store, open(OUT, "w"), indent=1)
            print(f"  checkpoint: {len(store)} hosts stored")

    c = Counter(v["state"] for v in store.values())
    fam = Counter(v.get("family") for v in store.values() if v.get("state") == "LIST-PARSEABLE")
    L = ["# P4 — PARSE READINESS: what 'readable now' actually means", "",
         f"Checked **{len(store)}** hosts that answer from somewhere. A site that answers but",
         "publishes nothing we can find is not readable, whatever the status code said.", "",
         "| state | hosts |", "|---|---:|"]
    for k, n in c.most_common():
        L.append(f"| {k} | {n} |")
    L.append(f"| **total checked** | **{sum(c.values())}** |")
    L += ["", "| family (of the LIST-PARSEABLE ones) | hosts |", "|---|---:|"]
    for k, n in fam.most_common():
        L.append(f"| {k} | {n} |")
    L += ["", "## Per host", "", "| host | state | family | listing URL | sample items |",
          "|---|---|---|---|--:|"]
    for h, v in sorted(store.items(), key=lambda x: (x[1]["state"], x[0])):
        L.append(f"| `{h}` | {v['state']} | {v.get('family', '—')} | "
                 f"{(v.get('listingUrl') or '—')[:90]} | {len(v.get('samples') or [])} |")
    L += ["", "## Sample items extracted (proof a listing is machine-readable)", ""]
    for h, v in sorted(store.items()):
        if v.get("samples"):
            L.append(f"**`{h}`** — {v.get('listingUrl')}")
            L.append("")
            for s in v["samples"][:5]:
                L.append(f"* {s['title'][:110]} `{s['dateText'] or 'no date text'}`")
            L.append("")
    open(MD, "w").write("\n".join(L) + "\n")
    print("\n" + json.dumps(dict(c), indent=1))
    print(f"wrote {MD}")


if __name__ == "__main__":
    asyncio.run(main())
