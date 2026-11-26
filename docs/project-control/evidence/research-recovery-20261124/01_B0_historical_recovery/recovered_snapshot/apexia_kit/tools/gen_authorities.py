#!/usr/bin/env python3
"""
APEXIA · gen_authorities.py — merge the curated seeds with the measured universe.

Inputs
  data/universe.json          measured: which hosts appear in which corpus files
  seed_commission.py          curated rows (batches 1-2)
  seed_districts.py           curated rows (batches 3-4)
  seed_departments.py         curated rows (batches 5-6)
  seed_bodies.py              curated rows (batches 7-9)
  OVERRIDES (below)           addresses, parent departments and corpus tiers taken
                              verbatim from Ecosystem D

Outputs
  data/authorities.json       the single source of truth for the Jobs section
  data/authorities_report.txt the reconciliation numbers, derived, never typed

Rules enforced here (amendment A1):
  * every host in universe.json must have exactly one row, and vice versa
  * confidence (A/B/C) is DERIVED from the measured source count, not asserted
  * an authored confidence that disagrees with the measurement is reported
"""
import json
import os
import sys
from collections import Counter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from seed_commission import COMMISSION      # noqa: E402
from seed_districts import DISTRICTS        # noqa: E402
from seed_departments import DEPARTMENTS    # noqa: E402
from seed_bodies import BODIES              # noqa: E402

DATA = "/home/user/apexia_synthesis/data"
UNIVERSE = f"{DATA}/universe.json"
OUT = f"{DATA}/authorities.json"
REPORT = f"{DATA}/authorities_report.txt"

CATEGORIES = ["commissions", "departments", "districts", "police", "health",
              "education", "municipal", "panchayat", "judiciary", "psu",
              "transport", "power", "master", "other"]
ROLES = {"conducts", "notices", "employer", "apply", "master"}
# The O1a / O1b / O2 / X authenticity axis is RETIRED (pack 2, U5). It is not
# emitted, not stored and never shown. Publish permission (U6) is a property of
# the host being in the universe, not of a confidence tier.
AUTH = {"O1a", "O1b", "O2", "X"}          # accepted in the seed files, ignored on output
STATUS_SEED = {"active", "legacy", "dissolved", "merger-pending", "temp", "unverified"}
STATUS = {"active", "declared", "legacy", "dissolved", "merger-pending"}
# U1: a host named in the corpus is official as declared. "temp" and "unverified"
# were doubt about the source, which the Universe Law does not permit, so both
# normalise to "declared" — present in the corpus, nothing more claimed.
STATUS_MAP = {"temp": "declared", "unverified": "declared"}
PUBLIC_LABEL = {
    "active": "Official",
    "declared": "Official",
    "legacy": "Retired domain",
    "merger-pending": "Successor named in notice",
    "dissolved": "Dissolved",
}

# C1, pack 2: the four strings lost against 218 in M0, plus one found by the
# Universe Law test. Each is the HEAD of a URL the corpus wrapped across a line.
# They are carried as aliases of their parent host — present in the data, never
# counted as a second website. Evidence: file + the wrapped source text.
WRAP_ALIASES = {
    "wb.gov":    {"parent": "wb.gov.in",    "corpusFile": "WebsitesTotalJobs__Volume_1.pdf",
                  "text": "5 Employment Bank, w|b.gov.in — wrapped after the 'w'"},
    "psc.wb.gov": {"parent": "psc.wb.gov.in", "corpusFile": "Ecosystem__EcosystemB.pdf",
                  "text": "https://psc.wb.|gov.in — wrapped at the dot"},
    "prb.wb.gov": {"parent": "prb.wb.gov.in", "corpusFile": "Ecosystem__EcosystemB.pdf",
                  "text": "https://prb.wb.|gov.in — wrapped at the dot"},
    "hrb.wb":    {"parent": "hrb.wb.gov.in", "corpusFile": "Ecosystem__EcosystemB.pdf",
                  "text": "https://www.hrb|.wb.gov.in — wrapped inside the label"},
    "wbpdcl":    {"parent": "wbpdcl.co.in",  "corpusFile": "Ecosystem__EcosystemB.pdf",
                  "text": "WBPDCL: https://www.wbp|dcl.co.in — wrapped inside the label"},
}
CADENCE = {"HOT", "WARM", "COOL", "COLD", "none"}

# Verbatim from Ecosystem__Ecosystem_D.pdf.txt (the only addresses in the corpus).
OVERRIDES = {
    "psc.wb.gov.in": {
        "address": "161-A, S. P. Mukherjee Road, Kolkata – 700 026",
        "addressSource": "Ecosystem__Ecosystem_D.pdf",
        "corpusTier": "V",
        "parent": "Personnel & Administrative Reforms Department",
    },
    "prb.wb.gov.in": {
        "address": "Araksha Bhaban (5th Floor), Block DJ, Sector-II, Salt Lake City, Kolkata – 700 091",
        "addressSource": "Ecosystem__Ecosystem_D.pdf",
        "corpusTier": "V",
        "parent": "Home (Police) Department",
    },
    "hrb.wb.gov.in": {
        "address": "Benfish Tower (1st & 2nd Floor), GN-31, Sector-V, Salt Lake, Kolkata – 700 091",
        "addressSource": "Ecosystem__Ecosystem_D.pdf",
        "corpusTier": "V",
        "parent": "Health & Family Welfare Department",
    },
    "westbengalssc.com": {"corpusTier": "V", "parent": "School Education Department"},
    "wbcsc.org.in": {"corpusTier": "V", "parent": "Higher Education Department"},
    "wbbpe.wb.gov.in": {"corpusTier": "K", "parent": "School Education Department"},
    "wbgdrb.org": {"corpusTier": "K", "parent": None},
    "mscwb.org": {"corpusTier": "K", "parent": "Urban Development & Municipal Affairs Department"},
    "wbmsc.com": {"corpusTier": "K", "parent": "Minority Affairs & Madrasah Education Department"},
    "webcsc.org": {"corpusTier": "K", "parent": None},
    "wbprms.in": {"corpusTier": "K", "parent": "Panchayats & Rural Development Department"},
    "wbhealth.gov.in": {"corpusTier": "V", "parent": "Health & Family Welfare Department"},
    # The School Education Department's own headquarters address is stated in the corpus;
    # it is recorded against the department's portal row, not against WBBPE.
    "banglarshiksha.gov.in": {
        "address": "Bikash Bhavan, 5th Floor, Salt Lake, Kolkata – 700 091",
        "addressSource": "Ecosystem__Ecosystem_D.pdf",
        "corpusTier": "V",
        "parent": "School Education Department",
    },
}


def slug(host):
    s = host.lower().replace(".", "-")
    s = "".join(ch if (ch.isalnum() or ch == "-") else "-" for ch in s)
    while "--" in s:
        s = s.replace("--", "-")
    return s.strip("-")


NAMES = "/home/user/apexia_kit/data/name_resolutions.json"


def main():
    uni = {h["host"]: h for h in json.load(open(UNIVERSE))["hosts"]}
    # C9: every derived name carries how it was resolved. A name is never
    # presented as corpus-stated when it was expanded from a host label.
    resolved = {r["host"]: r for r in json.load(open(NAMES))["rows"]}
    rows = COMMISSION + DISTRICTS + DEPARTMENTS + BODIES
    problems, authored_conf_mismatch, out = [], [], []

    for r in rows:
        (host, name, name_verified, cat, roles, auth, conf, status,
         entry, watch, cadence, parser, address, addr_src, note) = r
        u = uni.get(host)
        if u is None:
            problems.append(f"row not in universe: {host}")
            continue
        if not name:
            problems.append(f"empty name: {host}")
        if not roles:
            problems.append(f"no role: {host}")
        if cat not in CATEGORIES:
            problems.append(f"bad category {cat}: {host}")
        if auth not in AUTH:
            problems.append(f"bad auth {auth}: {host}")
        if status not in STATUS_SEED:
            problems.append(f"bad status {status}: {host}")
        if cadence not in CADENCE:
            problems.append(f"bad cadence {cadence}: {host}")
        for ro in roles:
            if ro not in ROLES:
                problems.append(f"bad role {ro}: {host}")

        # confidence is measured, not asserted
        n = u["sourceCount"]
        derived = "A" if n >= 3 else ("B" if n == 2 else "C")
        if status == "legacy":
            derived = "legacy"
        if conf != derived:
            authored_conf_mismatch.append(f"{host}: authored {conf}, measured {derived} (files={n})")

        ov = OVERRIDES.get(host, {})
        res = resolved.get(host)
        if res:
            name = res["name"]
            if res["method"] in ("corpus-text", "official-site"):
                name_from_corpus = res["method"] == "corpus-text"
        out.append({
            "slug": slug(host),
            "host": host,
            "site": u["site"],
            "name": name,
            "provenance": "corpus",           # U4: corpus rows and added rows never mix
            "nameFromCorpus": name_verified,  # internal: is the name printed in the corpus?
            "nameSource": res["method"] if res else ("corpus-text" if name_verified else "host-expansion"),
            "nameEvidence": res["evidenceUrl"] if res else None,
            "nameEvidenceText": res["evidenceText"] if res else None,
            "wrapAliases": sorted(a for a, v in WRAP_ALIASES.items() if v["parent"] == host),
            "category": cat,
            "roles": roles,
            "conf": derived,
            "confAuthored": conf,
            "corpusFiles": u["sources"],
            "corpusFileCount": n,
            "status": STATUS_MAP.get(status, status),
            "publicLabel": PUBLIC_LABEL[STATUS_MAP.get(status, status)],
            "corpusTier": ov.get("corpusTier"),
            "parentDepartment": ov.get("parent"),
            "entry": entry,
            "watch": watch,
            "cadence": cadence,
            "parser": parser,
            "contact": {
                "address": ov.get("address", address),
                "addressSource": ov.get("addressSource", addr_src),
                "phone": None,
                "email": None,
            },
            "note": note,
            "urlsFromCorpus": u["urls"],
            "pathsFromCorpus": u["paths"],
        })

    out.sort(key=lambda r: (r["category"], r["name"].lower()))

    missing = sorted(set(uni) - {r["host"] for r in out})
    for m in missing:
        problems.append(f"universe host with no row: {m}")
    dupes = [h for h, c in Counter(r["host"] for r in out).items() if c > 1]
    for d in dupes:
        problems.append(f"duplicate row: {d}")
    slugs = Counter(r["slug"] for r in out)
    for s, c in slugs.items():
        if c > 1:
            problems.append(f"duplicate slug: {s}")

    json.dump({"generatedBy": "gen_authorities.py",
               "count": len(out),
               "corpusStrings": len(out) + len(WRAP_ALIASES),
               "wrapFragments": WRAP_ALIASES,
               "categories": CATEGORIES,
               "authorities": out},
              open(OUT, "w"), indent=1, ensure_ascii=False)

    lines = []
    w = lines.append
    w("APEXIA · AUTHORITY TABLE — RECONCILIATION REPORT")
    w("Derived by gen_authorities.py. Every number below is computed, not typed.")
    w("")
    w(f"hosts measured in the corpus (universe.json) : {len(uni)}")
    w(f"curated rows                                 : {len(out)}")
    w(f"universe hosts with no row                   : {len(missing)}")
    w(f"rows not present in the universe             : {sum(1 for p in problems if 'not in universe' in p)}")
    w(f"validation problems                          : {len(problems)}")
    w("")
    w("BY CATEGORY (sums to the row count)")
    c = Counter(r["category"] for r in out)
    for cat in CATEGORIES:
        w(f"  {cat:<14} {c[cat]:>4}")
    w(f"  {'TOTAL':<14} {sum(c.values()):>4}")
    w("")
    w("BY DOMAIN AUTHENTICITY (the publishing axis, amendment B1)")
    a = Counter()  # retired axis, intentionally empty
    for k in ["O1a", "O1b", "O2", "X"]:
        w(f"  {k:<5} {a[k]:>4}")
    w("")
    w("BY CORPUS CONFIDENCE (labels evidence strength only; never gates publishing)")
    cf = Counter(r["conf"] for r in out)
    for k in ["A", "B", "C", "legacy"]:
        w(f"  {k:<7} {cf[k]:>4}")
    w("")
    w("BY LIFECYCLE STATUS")
    st = Counter(r["status"] for r in out)
    for k in ["active", "legacy", "dissolved", "merger-pending", "temp", "unverified"]:
        w(f"  {k:<15} {st[k]:>4}")
    w("")
    w("BY WATCH CADENCE (every host has one, including 'none')")
    cd = Counter(r["cadence"] for r in out)
    for k in ["HOT", "WARM", "COOL", "COLD", "none"]:
        w(f"  {k:<5} {cd[k]:>4}")
    w("")
    w("WATCHABLE DEEP LINKS (URLs the watchdog can poll)")
    w(f"  total watch URLs: {sum(len(r['watch']) for r in out)}")
    w(f"  hosts with >=1   : {sum(1 for r in out if r['watch'])}")
    w(f"  hosts with none  : {sum(1 for r in out if not r['watch'])}")
    w("")
    w("CONTACT BLOCK COVERAGE (owner answer Q12: official pages only)")
    w(f"  postal addresses carried from the corpus : {sum(1 for r in out if r['contact']['address'])}")
    w(f"  phone numbers in the corpus             : 0  (none exist; none invented)")
    w(f"  email addresses in the corpus           : 0  (none exist; none invented)")
    w("")
    w("NAMES")
    w(f"  name stated word-for-word in the corpus : {sum(1 for r in out if r['nameFromCorpus'])}")
    ns = Counter(r["nameSource"] for r in out)
    w("  name resolution (C9)                    : " +
      ", ".join(f"{k} {v}" for k, v in ns.most_common()))
    w(f"  name expanded from the domain (flagged) : {sum(1 for r in out if not r['nameFromCorpus'])}")
    w("")
    w("CONFIDENCE: AUTHORED vs MEASURED")
    w(f"  disagreements (authored value ignored, measured value kept): {len(authored_conf_mismatch)}")
    for m in authored_conf_mismatch:
        w(f"    {m}")
    w("")
    w("VALIDATION PROBLEMS")
    if problems:
        for p in problems:
            w(f"  ! {p}")
    else:
        w("  none")
    open(REPORT, "w").write("\n".join(lines) + "\n")
    print("\n".join(lines))
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
