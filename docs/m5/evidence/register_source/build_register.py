#!/usr/bin/env python3
"""Build docs/m5/M5_FAMILY_ASSIGNMENTS.csv in 25 / 25 / 12 batches (directive section 5, R6).

Sources (read-only):
  - docs/m5/evidence/register_source/P4_PARSE_READINESS.md  (sha256 4e5d635d...ab8)
  - public/data/jobs/authorities.json                        (repo, checked-in, 268 rows)

Every row is labelled RECONSTRUCTED_FROM_P4. Reader profile, listing route state, pagination and
the four counts are NOT measured here; they are recorded as OPEN until the per-host capture work runs.
Standard library only. Deterministic output.

usage: build_register.py <batch>   where batch is 1, 2 or 3
"""
import csv
import hashlib
import json
import os
import sys
from collections import Counter

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
P4 = os.path.join(REPO, "docs/m5/evidence/register_source/P4_PARSE_READINESS.md")
AUTH = os.path.join(REPO, "public/data/jobs/authorities.json")
OUT = os.path.join(REPO, "docs/m5/M5_FAMILY_ASSIGNMENTS.csv")
P4_SHA256 = "4e5d635dac4311aca2e9d22db6c272fefb5af721f195f6fca0eb3587f0ec8ab8"
BATCH_SIZES = {1: 25, 2: 25, 3: 12}
TRUNC_LEN = 90
FAMILY_MAP = {"s3waas": "s3waas", "wordpress": "wordpress-rest", "custom-html": "custom", "custom-asp-jsp": "custom", "nic-portal": "nic"}
COLUMNS = ["assignment_id", "authority_slug", "authority_name", "origin", "host_original", "host_normalized",
           "shared_host", "family_p4", "family", "profile_id", "listing_url", "listing_url_status",
           "evidence_kind", "evidence_path", "capture_sha256", "evidence_date", "pagination_observed",
           "item_layout_observed", "p4_sample_items", "decision_status", "notes"]


def p4_rows():
    text = open(P4, encoding="utf-8").read()
    got = hashlib.sha256(text.encode("utf-8")).hexdigest()
    rows = []
    for line in text.splitlines():
        if not line.startswith("| `"):
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) == 5 and cells[1] == "LIST-PARSEABLE":
            rows.append({"host": cells[0].strip("`").lower(), "family_p4": cells[2],
                         "listing": cells[3], "sample": int(cells[4])})
    return rows, got


def build():
    rows, p4_hash = p4_rows()
    if p4_hash != P4_SHA256:
        # The sha256 above is over the UTF-8 text; a different hash means the source changed.
        sys.exit(f"P4 source hash mismatch: {p4_hash}")
    auth = json.load(open(AUTH, encoding="utf-8"))
    by_host = {}
    for a in auth:
        h = (a.get("host") or "").strip().lower()
        if h:
            by_host.setdefault(h, []).append(a)
    out = []
    for i, r in enumerate(rows, start=1):
        m = by_host.get(r["host"], [])
        if len(m) != 1:
            sys.exit(f"host {r['host']} maps to {len(m)} authority rows; stop")
        a = m[0]
        listing = r["listing"]
        truncated = len(listing) >= TRUNC_LEN
        out.append({
            "assignment_id": f"M5-FA-{i:03d}",
            "authority_slug": a["slug"],
            "authority_name": a["name"],
            "origin": a["origin"],
            "host_original": r["host"],
            "host_normalized": r["host"],
            "shared_host": "False",
            "family_p4": r["family_p4"],
            "family": FAMILY_MAP[r["family_p4"]],
            "profile_id": "UNRESOLVED",
            "listing_url": "" if truncated else listing,
            "listing_url_status": "REJECTED_TRUNCATED_90_CHARS" if truncated else "P4_LISTED_NOT_YET_FETCHED",
            "evidence_kind": "P4_PARSE_READINESS LIST-PARSEABLE row (RECONSTRUCTED)",
            "evidence_path": "docs/m5/evidence/register_source/P4_PARSE_READINESS.md",
            "capture_sha256": "",
            "evidence_date": "UNDATED_IN_P4",
            "pagination_observed": "NOT_MEASURED",
            "item_layout_observed": "NOT_MEASURED",
            "p4_sample_items": r["sample"],
            "decision_status": "RECONSTRUCTED_PROFILE_OPEN",
            "notes": ("P4 listing URL is a 90-char truncated token; not canonical; full URL OPEN"
                      if truncated else ""),
        })
    return out


def main():
    if len(sys.argv) != 2 or sys.argv[1] not in ("1", "2", "3"):
        sys.exit("usage: build_register.py 1|2|3")
    batch = int(sys.argv[1])
    all_rows = build()
    if len(all_rows) != 62:
        sys.exit(f"expected 62 rows, got {len(all_rows)}")
    start = {1: 0, 2: 25, 3: 50}[batch]
    chunk = all_rows[start:start + BATCH_SIZES[batch]]
    if len(chunk) != BATCH_SIZES[batch]:
        sys.exit("batch size mismatch")
    # Write rows cumulatively: batches 1..N
    upto = all_rows[: start + BATCH_SIZES[batch]]
    with open(OUT, "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=COLUMNS, lineterminator="\n")
        w.writeheader()
        w.writerows(upto)
    # Checks on the cumulative file
    hosts = [r["host_normalized"] for r in upto]
    slugs = [r["authority_slug"] for r in upto]
    ids = [r["assignment_id"] for r in upto]
    assert len(set(hosts)) == len(hosts), "duplicate normalized host"
    assert len(set(slugs)) == len(slugs), "duplicate slug"
    assert len(set(ids)) == len(ids), "duplicate assignment id"
    fam = Counter(r["family"] for r in upto)
    print(f"batch={batch} rows_written={len(upto)} batch_rows={len(chunk)}")
    print("family_counts_cumulative=" + json.dumps(dict(sorted(fam.items()))))
    print("uniqueness: host OK, slug OK, id OK")
    if batch == 3:
        final = Counter(r["family"] for r in all_rows)
        expect = {"s3waas": 25, "wordpress-rest": 7, "custom": 28, "nic": 2}
        print("final_family_counts=" + json.dumps(dict(sorted(final.items()))))
        print("final_total=" + str(len(all_rows)))
        assert dict(final) == expect, f"family totals {dict(final)} != {expect}"
        assert len(all_rows) == 62
        print("FINAL TARGET CHECK PASS: 25/7/28/2 = 62")


if __name__ == "__main__":
    main()
