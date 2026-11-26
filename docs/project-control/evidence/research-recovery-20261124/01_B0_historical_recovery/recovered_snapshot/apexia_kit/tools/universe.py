#!/usr/bin/env python3
"""
APEXIA · universe.py  (v2) — build the A→Z universe from the 20 corpus files.

Every host mentioned anywhere in the corpus becomes exactly ONE row. All counts
in every document are derived from this data structure; nothing is typed by hand.

The hard problem this solves: the corpus is PDF text and markdown, so URLs are
WRAPPED MID-TOKEN across lines ("https://www.westbe" / "ngalssc.com",
"psc.wb.gov" / "in"). A naive regex turns those into 40 phantom hosts. We re-join
wrapped tokens first, then extract, then reject structural artifacts.

Normalisation policy (amendment A1)
  * lowercase; drop scheme, port, path, query
  * drop a leading www./www2./m.  (same site)
  * KEEP meaningful subdomains: psc.wb.gov.in != prb.wb.gov.in, different bodies
  * strip stray punctuation the prose left attached
  * "site" = registrable domain, used only for grouping, never to merge rows

Output: apexia_synthesis/data/universe.json
"""
import json
import os
import re
from collections import Counter, defaultdict

CORPUS = "/home/user/apexia_synthesis/corpus/txt"
OUT = "/home/user/apexia_synthesis/data/universe.json"

VALID_TLD = (
    "gov.in|nic.in|org.in|co.in|ac.in|edu.in|res.in|net.in|firm.in|ind.in"
    "|gov|nic|org|com|net|in|info|io|edu|co"
)
TLD_FULL = re.compile(r"\.(?:" + VALID_TLD + r")$", re.I)
HOST_RE = re.compile(
    r"(?<![\w@.-])((?:[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?\.)+(?:" + VALID_TLD + r"))(?![\w-])",
    re.I,
)
URL_RE = re.compile(r"https?://[^\s\"'<>\)\]\}\`]+", re.I)

SKIP_HOSTS = {
    "google.com", "gmail.com", "youtube.com", "facebook.com", "twitter.com",
    "instagram.com", "whatsapp.com", "apple.com", "microsoft.com", "example.com",
}
# a bare suffix is not a host
BARE_SUFFIXES = {"gov.in", "nic.in", "org.in", "co.in", "in", "com", "org", "net",
                 "gov", "nic", "ov.in"}


def join_wrapped(text):
    """Re-join URLs / hostnames that a PDF or markdown table wrapped mid-token."""
    lines = text.split("\n")
    out = []
    for ln in lines:
        if out:
            prev = out[-1]
            # does prev end with something that is clearly a truncated URL/host?
            m = re.search(r"(https?://\S*|[a-z0-9][a-z0-9.\-]*\.[a-z]{2,10}(?:\.[a-z]{2,10})*)$",
                          prev.rstrip(), re.I)
            if m and ln[:1].isalnum() and " " not in ln[:1]:
                frag = m.group(1)
                has_scheme = frag.lower().startswith("http")
                # a URL that already ends in a real TLD is COMPLETE: consecutive
                # URL lines (a list of sites, one per line) must never be fused.
                frag_clean = frag.rstrip("/.,;:).\u2019\"'`")
                ends_ok = bool(TLD_FULL.search(frag_clean)) and not frag_clean.lower().endswith((".gov", ".nic"))
                if ln.strip().lower().startswith(("http://", "https://", "www.")):
                    ends_ok = True
                if has_scheme and not ends_ok:
                    out[-1] = prev.rstrip() + ln.strip()
                    continue
                # bare host fragment: only join if the fragment itself has a dot and
                # the next line is a plausible TLD tail (short, lowercase, no space)
                if not has_scheme and "." in frag and not TLD_FULL.search(frag):
                    tail = re.match(r"[a-z]{1,6}\b", ln.strip(), re.I)
                    if tail:
                        out[-1] = prev.rstrip() + ln.strip()
                        continue
        out.append(ln)
    return "\n".join(out)


def norm_host(h):
    h = h.strip().strip(".,;:)]}\"'`|*<>").lower()
    h = re.sub(r"^https?://", "", h)
    h = re.split(r"[/?#]", h)[0]
    h = h.split("@")[-1]
    h = re.sub(r":\d+$", "", h)
    h = h.rstrip(".")
    for pre in ("www2.", "www.", "m."):
        if h.startswith(pre):
            h = h[len(pre):]
            break
    return h


def bad_host(h):
    if not h or h in SKIP_HOSTS or h in BARE_SUFFIXES:
        return True
    labels = h.split(".")
    if len(labels) < 2:
        return True
    if any(len(l) == 0 for l in labels):
        return True
    # single-character label in a 2-label host = wrap artifact ("b.com", "l.in")
    if len(labels) == 2 and any(len(l) == 1 for l in labels):
        return True
    # a host that is only a truncated prefix of a known-good one is handled later
    if not re.match(r"^[a-z0-9.-]+$", h):
        return True
    return False


def site_of(h):
    parts = h.split(".")
    if len(parts) >= 4 and parts[-2:] == ["gov", "in"] and parts[-3] == "wb":
        return ".".join(parts[-4:])
    return ".".join(parts[-2:])


def main():
    files = sorted(f for f in os.listdir(CORPUS) if f.endswith(".txt"))
    rows = defaultdict(set)
    urls_by_host = defaultdict(set)
    paths_by_host = defaultdict(Counter)
    per_file = {}
    rejoined = 0

    for fn in files:
        raw = open(os.path.join(CORPUS, fn), errors="replace").read()
        text = join_wrapped(raw)
        rejoined += max(0, raw.count("\n") - text.count("\n"))
        hosts_here = set()

        for m in URL_RE.finditer(text):
            u = m.group(0).strip().strip(".,;:)]}\"'`|*<>")
            h = norm_host(u)
            if bad_host(h):
                continue
            hosts_here.add(h)
            urls_by_host[h].add(re.sub(r"^http://", "https://", u, flags=re.I))
            rest = re.sub(r"^https?://[^/]+", "", u)
            if rest not in ("", "/"):
                paths_by_host[h][rest.split("?")[0][:140]] += 1

        for m in HOST_RE.finditer(text):
            h = norm_host(m.group(1))
            if bad_host(h):
                continue
            hosts_here.add(h)

        per_file[fn] = sorted(hosts_here)
        for h in hosts_here:
            rows[h].add(fn)

    # Drop truncation prefixes ("psc.wb.gov" when "psc.wb.gov.in" also exists).
    # Guard: webcsc.org and webcsc.org.in are BOTH real, so a host is only dropped
    # when it never appears standalone anywhere in the corpus.
    alltext = "\n".join(join_wrapped(open(os.path.join(CORPUS, f), errors="replace").read())
                        for f in files)
    hosts = sorted(rows)
    drop = set()
    for h in hosts:
        cand = [g for g in hosts
                if g != h and g.startswith(h + ".") and len(g[len(h) + 1:]) <= 6]
        if not cand:
            continue
        standalone = len(re.findall(r"(?<![\w.-])" + re.escape(h) + r"(?![\w.-])", alltext, re.I))
        # a bare ".gov"/".nic" ending is never a real WB host: it is the wrap tail
        incomplete = bool(re.search(r"\.(gov|nic)$", h))
        if standalone == 0 or incomplete:
            drop.add(h)
    for h in drop:
        rows.pop(h, None)

    universe = []
    for h, srcs in rows.items():
        urls = sorted(urls_by_host.get(h, []))
        universe.append({
            "host": h,
            "site": site_of(h),
            "sources": sorted(srcs),
            "sourceCount": len(srcs),
            "urls": urls[:5],
            "urlCount": len(urls),
            "paths": [p for p, _ in paths_by_host.get(h, Counter()).most_common(10)],
        })
    universe.sort(key=lambda r: r["host"])

    data = {
        "generated_from": CORPUS,
        "fileCount": len(files),
        "files": {fn: {"hosts": len(v)} for fn, v in per_file.items()},
        "hostCount": len(universe),
        "hosts": universe,
        "droppedArtifacts": sorted(drop),
        "sourceCountHistogram": {str(k): v for k, v in
                                 sorted(Counter(r["sourceCount"] for r in universe).items())},
    }
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump(data, open(OUT, "w"), indent=1)

    print(f"wrapped tokens re-joined : {rejoined}")
    print(f"files scanned            : {len(files)}")
    print(f"unique hosts             : {len(universe)}")
    print(f"  with a real URL        : {sum(1 for r in universe if r['urls'])}")
    print(f"  bare mention only      : {sum(1 for r in universe if not r['urls'])}")
    print(f"artifact prefixes dropped: {len(drop)}  {sorted(drop)[:12]}")
    print("source-count histogram   :", data["sourceCountHistogram"])
    print("\nper file:")
    for fn, v in sorted(per_file.items(), key=lambda kv: -len(kv[1])):
        print(f"  {len(v):4d}  {fn}")


if __name__ == "__main__":
    main()
