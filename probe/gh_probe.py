#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
APEXIA · GitHub Actions probe — amendment C4, third egress.

Runs on a GitHub-hosted runner (Microsoft Azure address space, usually US or EU)
and measures the same five layers the build sandbox measures. The point is not
the number: it is that a host which answers from one network and not another is
recorded as a routing fact about that network, never as a claim about the site.

Inputs   probe/hosts.txt      one host per line
Outputs  probe/out/results.json and probe/out/results.csv
         (uploaded as the workflow artefact `apexia-probe-results`)

Stdlib only. No secrets. Nothing is written back to any server.
"""
import csv
import json
import os
import platform
import socket
import ssl
import sys
import time
import urllib.error
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "out")
UA = "Mozilla/5.0 (compatible; ApexiaProbe/1.0; +https://apexiawb.pages.dev/jobs)"
TCP_T, HTTP_T = 5, 8


def dns(host):
    t0 = time.time()
    try:
        return {"ok": True, "a": socket.gethostbyname(host), "ms": int((time.time() - t0) * 1000)}
    except Exception as e:  # noqa: BLE001
        return {"ok": False, "err": type(e).__name__, "ms": int((time.time() - t0) * 1000)}


def tcp(host, port):
    t0 = time.time()
    try:
        s = socket.create_connection((host, port), timeout=TCP_T)
        s.close()
        return {"ok": True, "ms": int((time.time() - t0) * 1000)}
    except Exception as e:  # noqa: BLE001
        return {"ok": False, "err": type(e).__name__, "ms": int((time.time() - t0) * 1000)}


def tls(host):
    t0 = time.time()
    try:
        ctx = ssl.create_default_context()
        with socket.create_connection((host, 443), timeout=TCP_T) as raw:
            with ctx.wrap_socket(raw, server_hostname=host) as s:
                cert = s.getpeercert() or {}
                return {"ok": True, "notAfter": cert.get("notAfter"),
                        "ms": int((time.time() - t0) * 1000)}
    except Exception as e:  # noqa: BLE001
        return {"ok": False, "err": type(e).__name__, "ms": int((time.time() - t0) * 1000)}


def http(host, scheme):
    url = f"{scheme}://{host}/"
    t0 = time.time()
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/html,*/*"})
    try:
        with urllib.request.urlopen(req, timeout=HTTP_T) as r:
            body = r.read(200000)
            title = ""
            try:
                import re
                m = re.search(rb"<title[^>]*>(.{0,200}?)</title>", body, re.I | re.S)
                title = m.group(1).decode("utf-8", "replace").strip() if m else ""
            except Exception:  # noqa: BLE001
                pass
            return {"ok": True, "status": r.status, "finalUrl": str(r.url),
                    "bytes": len(body), "title": title[:160], "ms": int((time.time() - t0) * 1000)}
    except urllib.error.HTTPError as e:
        return {"ok": False, "status": e.code, "err": f"HTTP_{e.code}",
                "ms": int((time.time() - t0) * 1000)}
    except Exception as e:  # noqa: BLE001
        return {"ok": False, "err": type(e).__name__, "ms": int((time.time() - t0) * 1000)}


def main():
    path = os.path.join(HERE, "hosts.txt")
    hosts = [l.strip() for l in open(path, encoding="utf-8")
             if l.strip() and not l.startswith("#")]
    os.makedirs(OUT, exist_ok=True)
    print(f"egress: github-actions · {platform.platform()} · {len(hosts)} hosts")
    from concurrent.futures import ThreadPoolExecutor, as_completed
    results = [None] * len(hosts)

    def one(i, h):
        r = {"host": h, "egress": "github-actions",
             "at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())}
        r["dns"] = dns(h)
        r["tcp443"] = tcp(h, 443)
        r["tcp80"] = tcp(h, 80)
        r["tls"] = tls(h) if r["tcp443"]["ok"] else {"ok": False, "err": "NO_TCP"}
        r["http"] = http(h, "https")
        r["http80"] = http(h, "http") if not r["http"]["ok"] else {"ok": False, "skipped": True}
        if r["http"]["ok"]:
            r["result"] = "OK"
        elif r["http80"].get("ok"):
            r["result"] = "OK_HTTP_ONLY"
        elif not r["dns"]["ok"]:
            r["result"] = "NO_DNS"
        elif not r["tcp443"]["ok"] and not r["tcp80"]["ok"]:
            r["result"] = "NO_TCP"
        elif not r["tls"]["ok"]:
            r["result"] = "TLS_PROBLEM"
        else:
            r["result"] = "HTTP_PROBLEM"
        return i, r

    done = 0
    with ThreadPoolExecutor(max_workers=8) as ex:
        futs = [ex.submit(one, i, h) for i, h in enumerate(hosts)]
        for f in as_completed(futs):
            i, r = f.result()
            results[i] = r
            done += 1
            print(f"{done:>4}/{len(hosts)}  {r['host']:<40} {r['result']}", flush=True)
            if done % 10 == 0:            # partial evidence survives a hard timeout
                keep = [x for x in results if x]
                json.dump({"egress": "github-actions", "partial": True, "count_done": len(keep),
                           "count": len(hosts), "results": keep},
                          open(os.path.join(OUT, "results.json"), "w"), indent=1)
    results = [r for r in results if r]

    json.dump({"egress": "github-actions", "runner": platform.platform(),
               "at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
               "count": len(results), "results": results},
              open(os.path.join(OUT, "results.json"), "w"), indent=1)
    with open(os.path.join(OUT, "results.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["host", "result", "dns", "tcp443", "tcp80", "tls", "http_status",
                    "http_ms", "final", "title"])
        for r in results:
            w.writerow([r["host"], r["result"], r["dns"].get("a", r["dns"].get("err")),
                        r["tcp443"].get("ok"), r["tcp80"].get("ok"), r["tls"].get("ok"),
                        r["http"].get("status", r["http"].get("err")),
                        r["http"].get("ms"), r["http"].get("finalUrl", ""),
                        r["http"].get("title", "")])
    from collections import Counter
    print("\nSUMMARY", Counter(r["result"] for r in results).most_common())
    return 0


if __name__ == "__main__":
    sys.exit(main())
