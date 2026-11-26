#!/usr/bin/env python3
"""
APEXIA · state_table.py — amendment C2 (and the evidence half of C3).

ONE table. One row per host. Every row sums to the universe count, and the
vertical totals must equal the horizontal total or this script fails.

It merges three things that used to be reported separately and therefore never
reconciled:
  * what the corpus says about the host  (status, public label, files)
  * what the host answered              (the layered diagnosis, latest pass)
  * what a second egress saw            (the Cloudflare Worker, then GitHub Actions)

Nothing here is a judgement about a website. "Did not answer" is a routing fact.
"""
import json
import os
from collections import Counter, defaultdict

DATA = "/home/user/apexia_synthesis/data"
OUT_MD = "/home/user/apexia_synthesis/STATE_TABLE.md"
OUT_JSON = f"{DATA}/state_table.json"

# Public vocabulary. One sentence, never a verdict on the site (U7).
PUBLIC_WORD = {
    "OK": "Reading now",
    "SLOW": "Reading now (slow today)",
    "TLS_PROBLEM": "Apexia could not read this portal today",
    "HTTP_PROBLEM": "Apexia could not read this portal today",
    "GEO_IP_BLOCK": "Apexia could not read this portal today",
    "DNS_PROBLEM": "Apexia could not read this portal today",
    "NXDOMAIN": "Apexia could not read this portal today",
    "NO_ADDRESS": "Apexia could not read this portal today",
    "DNS_REFUSED": "Apexia could not read this portal today",
    "NO_HTTP_SERVICE": "Apexia could not read this portal today",
    "UNKNOWN": "Not yet measured",
}


def load(p, default=None):
    try:
        return json.load(open(p))
    except Exception:  # noqa: BLE001
        return default


def layer_state(r):
    """Which layers of THIS host answered — the honest five-column summary."""
    dns = any(x.get("a") for x in (r.get("dns") or []))
    tcp443 = bool((r.get("tcp443") or {}).get("ok"))
    tcp80 = bool((r.get("tcp80") or {}).get("ok"))
    tls = bool((r.get("tls") or {}).get("ok"))
    http = bool((r.get("http") or {}).get("ok")) or bool((r.get("http80") or {}).get("ok"))
    return {"dns": dns, "tcp443": tcp443, "tcp80": tcp80, "tls": tls, "http": http}


def main():
    auth = load(f"{DATA}/authorities.json")["authorities"]
    diag = load(f"{DATA}/diagnosis.json", {"passes": {}})
    worker = load(f"{DATA}/diagnosis_worker.json", {"results": []})
    dnsd = load(f"{DATA}/dns_detail.json", {})

    latest = {}
    for p in sorted(diag.get("passes", {}), key=int):
        for h, r in diag["passes"][p].items():
            r["pass"] = int(p)
            latest[h] = r

    wmap = {r["host"]: r for r in worker.get("results", [])}

    rows = []
    for a in auth:
        h = a["host"]
        r = latest.get(h, {})
        con = r.get("conclusion", "UNKNOWN")
        if h in dnsd:
            v = dnsd[h]["verdict"]
            con = {"NXDOMAIN": "NXDOMAIN", "NO_ADDRESS": "NO_ADDRESS"}.get(v, con)
        lay = layer_state(r) if r else {"dns": None, "tcp443": None, "tcp80": None,
                                        "tls": None, "http": None}
        w = wmap.get(h, {})
        rows.append({
            "host": h,
            "name": a["name"],
            "category": a["category"],
            "corpusStatus": a["status"],
            "publicLabel": a["publicLabel"],
            "files": a["corpusFileCount"],
            "confidence": a.get("conf"),
            "provenance": a.get("provenance"),
            "conclusion": con,
            "publicWord": PUBLIC_WORD.get(con, PUBLIC_WORD["UNKNOWN"]),
            "pass": r.get("pass"),
            "at": r.get("probedAt"),
            "layers": lay,
            "worker": {"result": w.get("result"), "status": (w.get("tries") or [{}])[-1].get("status")
                       if w.get("tries") else None,
                       "title": w.get("title"), "at": w.get("at")},
            "witness": {"crt": (r.get("witness") or {}).get("crt", {}).get("found"),
                        "wayback": (r.get("witness") or {}).get("wayback", {}).get("timestamp")},
        })

    rows.sort(key=lambda x: ({"answers": 0, "no answer": 1}[
        "answers" if x["layers"]["http"] else "no answer"], x["category"], x["name"].lower()))

    total = len(rows)
    by_con = Counter(r["conclusion"] for r in rows)
    by_pub = Counter(r["publicLabel"] for r in rows)
    by_cat = defaultdict(Counter)
    for r in rows:
        by_cat[r["category"]][r["conclusion"]] += 1
    answering = sum(1 for r in rows if r["layers"]["http"])
    worker_answered = sum(1 for r in rows if str(r["worker"]["result"]).startswith("OK"))

    json.dump({"total": total, "byConclusion": dict(by_con), "byPublicLabel": dict(by_pub),
               "answering": answering, "workerAnswered": worker_answered, "rows": rows},
              open(OUT_JSON, "w"), indent=1, ensure_ascii=False)

    L = ["# STATE TABLE — one row per host, and every total adds up", "",
         f"**{total} hosts.** " + (f"The {answering} that answered are listed first, the "
         f"{total - answering} that did not follow, so a reader can see both without scrolling twice."),
         "", "Generated by `apexia_kit/tools/state_table.py` from `data/authorities.json`, "
         "`data/diagnosis.json`, `data/diagnosis_worker.json` and `data/dns_detail.json`.", "",
         "## Totals", "",
         "| conclusion | hosts |", "|---|---:|"]
    for k, v in by_con.most_common():
        L.append(f"| {k} | {v} |")
    L += [f"| **total** | **{total}** |", ""]
    if sum(by_con.values()) != total:
        L.append(f"**FAIL: conclusions sum to {sum(by_con.values())}, not {total}.**")
    L += ["| public label | hosts |", "|---|---:|"]
    for k, v in by_pub.most_common():
        L.append(f"| {k} | {v} |")
    L.append(f"| **total** | **{sum(by_pub.values())}** |")
    L += ["", "## Per category × conclusion (rows add up to the same total)", "",
          "| category | " + " | ".join(sorted(by_con)) + " | total |",
          "|---|" + "---:|" * (len(by_con) + 1)]
    colsum = Counter()
    for cat in sorted(by_cat):
        c = by_cat[cat]
        colsum.update(c)
        L.append(f"| {cat} | " + " | ".join(str(c.get(k, 0)) for k in sorted(by_con)) +
                 f" | {sum(c.values())} |")
    L.append("| **total** | " + " | ".join(f"**{colsum.get(k, 0)}**" for k in sorted(by_con)) +
             f" | **{sum(colsum.values())}** |")
    L += ["", "## The table", "",
          "Layers: D = DNS answered · 4 = TCP 443 · 8 = TCP 80 · S = TLS handshake · H = HTTP reply. "
          "A dot means that layer did not answer. `w` is the second egress (Cloudflare Worker).", "",
          "| # | host | name | corpus | D | 4 | 8 | S | H | conclusion | w | files |",
          "|---:|---|---|---|:-:|:-:|:-:|:-:|:-:|---|---|--:|"]
    for i, r in enumerate(rows, 1):
        ly = r["layers"]

        def m(v):
            return "●" if v else ("·" if v is False else "?")

        L.append(f"| {i} | `{r['host']}` | {r['name'][:44]} | {r['publicLabel'][:18]} | "
                 f"{m(ly['dns'])} | {m(ly['tcp443'])} | {m(ly['tcp80'])} | {m(ly['tls'])} | "
                 f"{m(ly['http'])} | {r['conclusion']} | "
                 f"{str(r['worker']['result'] or '')[0:10] or '—'} | {r['files']} |")
    L += ["", f"Row count: **{len(rows)}**. Totals row above: **{total}**. "
              f"Second egress answered **{worker_answered}** of the {total - answering} that "
              f"this egress could not read."]
    open(OUT_MD, "w").write("\n".join(L) + "\n")

    ok = (sum(by_con.values()) == total and sum(by_pub.values()) == total
          and sum(colsum.values()) == total)
    print(f"STATE TABLE — {total} hosts")
    for k, v in by_con.most_common():
        print(f"  {k:<16} {v}")
    print(f"  answering           {answering}")
    print(f"  second egress OK    {worker_answered}")
    print(f"  vertical == horizontal == total : {ok}")
    print(f"  wrote {OUT_MD}")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
