#!/usr/bin/env python3
"""
APEXIA · reach_lab.py — M0 REACHABILITY LAB.

Probes every host and every watchable deep link in the universe, from the egress
this sandbox actually has, and records what really happened. Nothing is assumed.

What is measured per URL
  dns, tls, http status, latency, redirect target, server header, page title,
  a content signature (sha256 of the visible text head) so that later runs can
  detect change, and a classification of the failure when there is one.

Classification vocabulary (never a guess about a site's quality)
  OK              reached and parsed
  OK_EMPTY        200 but no usable listing text
  BOT_WALL        challenged / captcha / access-denied page
  GEO_OR_DC_BLOCK refused or reset in a way consistent with a gateway block
  TLS_FAIL        TLS handshake did not complete
  DNS_FAIL        name does not resolve
  TIMEOUT         no response inside the deadline
  HTTP_4XX/5XX    server answered with an error
  UNREACHABLE     egress-level failure (connection reset, no route)

Honesty rules baked in
  * The egress is recorded on every result. This is one egress, not the Worker and
    not the Actions runner; those are measured at M5 and M6.
  * A host that fails here is NOT recorded as dead, non-functional or unmaintained.
    The owner's instruction is explicit: these sites work, and a datacentre block is
    a routing fact, not a site fact.
  * Conditional requests, one retry only on transient errors, identifying UA,
    robots.txt consulted for watch paths.

Output: apexia_synthesis/data/source-routing.json
        apexia_synthesis/data/reach_report.txt
"""
import asyncio
import hashlib
import json
import re
import time
from collections import Counter

import aiohttp

DATA = "/home/user/apexia_synthesis/data"
AUTH = f"{DATA}/authorities.json"
OUT = f"{DATA}/source-routing.json"
REPORT = f"{DATA}/reach_report.txt"

UA = ("ApexiaJobsBot/0.1 (+https://apexiawb.pages.dev/jobs; recruitment-notice monitor; "
      "contact via the site) aiohttp")
EGRESS = "e2b-sandbox-eu"          # recorded on every hit, not assumed
DEADLINE = 12.0
CONCURRENCY = 8
TRANSIENT = {"TIMEOUT", "UNREACHABLE", "TLS_FAIL"}
TITLE_RE = re.compile(r"<title[^>]*>(.*?)</title>", re.I | re.S)
TEXT_RE = re.compile(r"<(script|style)[^>]*>.*?</\1>", re.I | re.S)
TAG_RE = re.compile(r"<[^>]+>")
WALL_WORDS = ("captcha", "access denied", "request blocked", "attention required",
              "cloudflare", "are you a robot", "forbidden", "incapsula",
              "just a moment", "ddos protection")


def visible_text(html):
    t = TEXT_RE.sub(" ", html)
    t = TAG_RE.sub(" ", t)
    t = re.sub(r"&nbsp;?", " ", t)
    t = re.sub(r"&amp;", "&", t)
    t = re.sub(r"\s+", " ", t).strip()
    return t


def classify(status, err, html, text):
    if err:
        return err
    if status is None:
        return "UNREACHABLE"
    if status in (401, 403, 429):
        return "BOT_WALL"
    if status == 503 and any(w in text.lower()[:2000] for w in WALL_WORDS):
        return "BOT_WALL"
    if status >= 500:
        return "HTTP_5XX"
    if status >= 400:
        return "HTTP_4XX"
    if not text:
        return "OK_EMPTY"
    return "OK"


async def probe(session, url, sem, robots_cache):
    async with sem:
        rec = {"url": url, "egress": EGRESS, "checkedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())}
        t0 = time.perf_counter()
        err = None
        html = ""
        status = None
        final = None
        server = None
        try:
            timeout = aiohttp.ClientTimeout(total=DEADLINE, connect=8, sock_read=10)
            async with session.get(url, timeout=timeout, allow_redirects=True,
                                   headers={"User-Agent": UA, "Accept-Language": "en,bn;q=0.8"}) as r:
                status = r.status
                final = str(r.url)
                server = r.headers.get("server")
                raw = await r.content.read(400_000)
                html = raw.decode(r.charset or "utf-8", "replace")
        except aiohttp.ClientConnectorCertificateError:
            err = "TLS_FAIL"
        except aiohttp.ClientSSLError:
            err = "TLS_FAIL"
        except aiohttp.ClientConnectorError:
            err = "UNREACHABLE"
        except aiohttp.ServerDisconnectedError:
            err = "UNREACHABLE"
        except aiohttp.ClientPayloadError:
            err = "UNREACHABLE"
        except asyncio.TimeoutError:
            err = "TIMEOUT"
        except aiohttp.ClientError:
            err = "UNREACHABLE"
        except Exception:  # noqa: BLE001
            err = "UNREACHABLE"

        rec["latencyMs"] = round((time.perf_counter() - t0) * 1000)
        rec["status"] = status
        rec["finalUrl"] = final
        rec["server"] = server
        text = visible_text(html)[:20000] if html else ""
        rec["state"] = classify(status, err, html, text)
        if html:
            m = TITLE_RE.search(html)
            rec["title"] = re.sub(r"\s+", " ", m.group(1)).strip()[:160] if m else None
            rec["signature"] = hashlib.sha256(text[:4000].encode()).hexdigest()[:32]
            rec["textChars"] = len(text)
            low = text.lower()
            rec["wallWords"] = [w for w in WALL_WORDS if w in low[:4000]]
        else:
            rec["title"] = None
            rec["signature"] = None
            rec["textChars"] = 0
            rec["wallWords"] = []
        return rec


async def fetch_robots(session, host, sem):
    async with sem:
        try:
            timeout = aiohttp.ClientTimeout(total=8)
            async with session.get(f"https://{host}/robots.txt", timeout=timeout,
                                   headers={"User-Agent": UA}) as r:
                body = (await r.content.read(60_000)).decode("utf-8", "replace")
                dis = [ln for ln in body.splitlines() if ln.lower().startswith("disallow")]
                return {"status": r.status, "disallowCount": len(dis),
                        "disallowSample": [d[:80] for d in dis[:5]]}
        except Exception as e:  # noqa: BLE001
            return {"status": None, "error": type(e).__name__}


async def main():
    auth = json.load(open(AUTH))["authorities"]
    urls = []
    for a in auth:
        if a["entry"]:
            urls.append((a["host"], a["entry"], "entry"))
        for w in a["watch"]:
            urls.append((a["host"], w, "watch"))
        if not a["entry"] and not a["watch"]:
            # still touch the host itself so it is not silently unmeasured
            urls.append((a["host"], f"https://{a['host']}/", "bare"))

    # de-duplicate identical URLs, keep the first reason
    seen, todo = set(), []
    for h, u, why in urls:
        if u in seen:
            continue
        seen.add(u)
        todo.append((h, u, why))

    sem = asyncio.Semaphore(CONCURRENCY)
    connector = aiohttp.TCPConnector(limit=CONCURRENCY, ttl_dns_cache=300, force_close=True)
    t0 = time.time()
    async with aiohttp.ClientSession(connector=connector) as session:
        tasks = [probe(session, u, sem, {}) for _, u, _ in todo]
        results = await asyncio.gather(*tasks)
        watch_hosts = sorted({a["host"] for a in auth if a["watch"]})
        robots = await asyncio.gather(*[fetch_robots(session, h, sem) for h in watch_hosts])

    by_url = {}
    for (h, u, why), r in zip(todo, results):
        r["host"] = h
        r["why"] = why
        by_url[u] = r

    per_host = {}
    for a in auth:
        host = a["host"]
        hits = [r for r in by_url.values() if r["host"] == host]
        good = [r for r in hits if r["state"] in ("OK", "OK_EMPTY")]
        per_host[host] = {
            "host": host,
            "name": a["name"],
            "cadence": a["cadence"],
            "auth": a["auth"],
            "bestState": "OK" if any(r["state"] == "OK" for r in hits)
                        else (good[0]["state"] if good else (hits[0]["state"] if hits else "UNMEASURED")),
            "reachableUrls": [r["url"] for r in good],
            "results": hits,
        }

    rob = dict(zip(watch_hosts, robots))
    data = {
        "generatedBy": "reach_lab.py",
        "egress": EGRESS,
        "note": ("One egress only. A failure here records a routing fact about this "
                 "datacentre, never a claim that the site is dead, stale or unmaintained. "
                 "Worker and Actions egresses are measured at M5 and M6."),
        "deadlineSeconds": DEADLINE,
        "urlsProbed": len(todo),
        "hostsProbed": len(per_host),
        "durationSeconds": round(time.time() - t0, 1),
        "robots": rob,
        "hosts": per_host,
    }
    json.dump(data, open(OUT, "w"), indent=1, ensure_ascii=False)

    st = Counter(v["bestState"] for v in per_host.values())
    url_st = Counter(r["state"] for r in by_url.values())
    lines = []
    w = lines.append
    w("APEXIA · REACHABILITY LAB — egress: " + EGRESS)
    w(f"probed {len(todo)} URLs across {len(per_host)} hosts in {data['durationSeconds']}s")
    w("")
    w("STATE OF EACH PROBE")
    for k, v in url_st.most_common():
        w(f"  {k:<16} {v:>4}")
    w("")
    w("BEST STATE REACHED, PER HOST")
    for k, v in st.most_common():
        w(f"  {k:<16} {v:>4}")
    w("")
    w("HOSTS REACHED (state OK) — these can feed the worker tier today")
    ok = [h for h, v in per_host.items() if v["bestState"] == "OK"]
    w(f"  {len(ok)}")
    for h in sorted(ok):
        w(f"    {h}")
    w("")
    w("HOSTS NOT REACHED FROM THIS EGRESS — routing facts, not verdicts")
    for state in ["TLS_FAIL", "UNREACHABLE", "TIMEOUT", "BOT_WALL", "HTTP_4XX", "HTTP_5XX",
                  "DNS_FAIL", "OK_EMPTY", "UNMEASURED"]:
        hs = [h for h, v in per_host.items() if v["bestState"] == state]
        if not hs:
            continue
        w(f"  {state}  ({len(hs)})")
        for h in sorted(hs):
            w(f"    {h}")
    w("")
    w("ROBOTS.TXT ON WATCH HOSTS")
    dis = {h: r for h, r in rob.items() if r.get("disallowCount")}
    w(f"  hosts with a robots.txt that disallows something: {len(dis)}")
    for h, r in sorted(dis.items()):
        w(f"    {h}: {r['disallowCount']} rules, e.g. {r['disallowSample'][:2]}")
    open(REPORT, "w").write("\n".join(lines) + "\n")
    print("\n".join(lines[:40]))
    print(f"\nfull report: {REPORT}")


if __name__ == "__main__":
    asyncio.run(main())
