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
from urllib.parse import urlsplit

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
P4 = os.path.join(REPO, "docs/m5/evidence/register_source/P4_PARSE_READINESS.md")
AUTH = os.path.join(REPO, "public/data/jobs/authorities.json")
OUT = os.path.join(REPO, "docs/m5/M5_FAMILY_ASSIGNMENTS.csv")
OVERLAY = os.path.join(os.path.dirname(__file__), "M5_ASSIGNMENT_OVERLAYS.json")
OVERLAY_SCHEMA = "m5-assignment-overlays/1"
P4_SHA256 = "4e5d635dac4311aca2e9d22db6c272fefb5af721f195f6fca0eb3587f0ec8ab8"
BATCH_SIZES = {1: 25, 2: 25, 3: 12}
TRUNC_LEN = 90
FAMILY_MAP = {"s3waas": "s3waas", "wordpress": "wordpress-rest", "custom-html": "custom", "custom-asp-jsp": "custom", "nic-portal": "nic"}
COLUMNS = ["assignment_id", "authority_slug", "authority_name", "origin", "host_original", "host_normalized",
           "shared_host", "family_p4", "family", "profile_id", "source_disposition", "listing_url", "p4_listing_url_raw",
           "listing_url_status", "evidence_kind", "evidence_path", "capture_sha256", "evidence_date",
           "pagination_observed", "item_layout_observed", "p4_sample_items", "decision_status", "notes"]


def p4_rows():
    with open(P4, encoding="utf-8") as handle:
        text = handle.read()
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


OVERLAY_ALLOWED_FIELDS = {
    "profile_id", "source_disposition", "listing_url", "listing_url_status", "evidence_kind", "evidence_path",
    "capture_sha256", "evidence_date", "pagination_observed", "item_layout_observed",
    "decision_status", "notes",
}


def apply_overlays(rows):
    with open(OVERLAY, encoding="utf-8") as handle:
        data = json.load(handle)
    if not isinstance(data, dict) or data.get("schema_version") != OVERLAY_SCHEMA:
        sys.exit("assignment overlay schema mismatch")
    if data.get("source_p4_sha256") != P4_SHA256:
        sys.exit("assignment overlay is pinned to a different P4 source")
    entries = data.get("assignments")
    if not isinstance(entries, list):
        sys.exit("assignment overlay 'assignments' must be a list")

    by_id = {row["assignment_id"]: row for row in rows}
    seen_ids, seen_profiles = set(), set()
    for entry in entries:
        if not isinstance(entry, dict):
            sys.exit("invalid assignment overlay entry")
        if set(entry) != {"assignment_id", "expected_host_normalized", "expected_family", "field_updates"}:
            sys.exit("assignment overlay entry has missing or unexpected keys")
        assignment_id = entry["assignment_id"]
        if assignment_id in seen_ids:
            sys.exit("duplicate assignment overlay: " + str(assignment_id))
        seen_ids.add(assignment_id)
        row = by_id.get(assignment_id)
        if row is None:
            sys.exit("overlay references unknown assignment: " + str(assignment_id))
        if row["host_normalized"] != entry["expected_host_normalized"]:
            sys.exit("overlay host mismatch for " + assignment_id)
        if row["family"] != entry["expected_family"]:
            sys.exit("overlay family mismatch for " + assignment_id)

        updates = entry["field_updates"]
        if not isinstance(updates, dict) or not updates:
            sys.exit("empty or invalid field_updates for " + assignment_id)
        unexpected = set(updates) - OVERLAY_ALLOWED_FIELDS
        if unexpected:
            sys.exit("overlay attempts to change protected fields for " + assignment_id +
                     ": " + ", ".join(sorted(unexpected)))
        profile_id = updates.get("profile_id")
        if not isinstance(profile_id, str) or not profile_id or profile_id == "UNRESOLVED":
            sys.exit("overlay profile_id is invalid for " + assignment_id)
        if profile_id in seen_profiles:
            sys.exit("duplicate overlay profile_id: " + profile_id)
        seen_profiles.add(profile_id)
        if updates.get("source_disposition") != "VERIFIED_HTML_PROFILE":
            sys.exit("verified reader overlay must declare VERIFIED_HTML_PROFILE: " + assignment_id)
        if updates.get("decision_status") != "PROFILE_VERIFIED_ASSIGNMENT_RECON_OPEN":
            sys.exit("verified profile must leave assignment reconciliation open: " + assignment_id)
        if updates.get("evidence_kind") != "DIRECT_GET_CAPTURE":
            sys.exit("verified profile must cite a direct GET capture: " + assignment_id)
        route = updates.get("listing_url")
        if not isinstance(route, str) or not route.startswith("https://"):
            sys.exit("verified listing_url must be HTTPS: " + assignment_id)
        route_host = (urlsplit(route).hostname or "").lower()
        if route_host.startswith("www."):
            route_host = route_host[4:]
        if route_host != row["host_normalized"]:
            sys.exit("verified listing_url host mismatch: " + assignment_id)
        if not isinstance(updates.get("evidence_path"), str) or not updates["evidence_path"]:
            sys.exit("verified capture path missing: " + assignment_id)
        digest = updates.get("capture_sha256")
        if (not isinstance(digest, str) or len(digest) != 64
                or any(char not in "0123456789abcdef" for char in digest)):
            sys.exit("verified capture SHA-256 missing or malformed: " + assignment_id)
        for required in ("listing_url_status", "evidence_date", "pagination_observed",
                         "item_layout_observed", "notes"):
            if not isinstance(updates.get(required), str) or not updates[required]:
                sys.exit("verified profile field missing: " + required + " for " + assignment_id)
        row.update(updates)
    host_entries = data.get("host_dispositions", [])
    if not isinstance(host_entries, list):
        sys.exit("assignment overlay host_dispositions must be a list")
    allowed_states = {
        "BLOCKED_ROBOTS_UNAVAILABLE",
        "BLOCKED_CROSS_ORIGIN_ROBOTS_REDIRECT",
        "BLOCKED_ROBOTS_FETCH_TIMEOUT",
        "P4_ROUTE_CONTENT_SCOPE_MISMATCH",
        "DOCUMENT_ARCHIVE_NOT_RECRUITMENT_FEED",
        "HISTORICAL_RECRUITMENT_ARCHIVE_ONLY",
        "SOURCE_CAPTURED_PARTIAL_PAGINATION",
        "SOURCE_CAPTURED_REVIEW_PENDING",
    }
    host_seen = set()
    host_allowed_fields = {
        "source_disposition", "listing_url", "listing_url_status", "evidence_kind",
        "evidence_path", "capture_sha256", "evidence_date", "pagination_observed",
        "item_layout_observed", "decision_status", "notes",
    }
    for entry in host_entries:
        if not isinstance(entry, dict):
            sys.exit("invalid host disposition entry")
        if set(entry) != {"assignment_id", "expected_host_normalized", "expected_family", "field_updates"}:
            sys.exit("host disposition entry has missing or unexpected keys")
        assignment_id = entry["assignment_id"]
        if assignment_id in host_seen or assignment_id in seen_ids:
            sys.exit("duplicate or conflicting host disposition: " + str(assignment_id))
        host_seen.add(assignment_id)
        row = by_id.get(assignment_id)
        if row is None:
            sys.exit("host disposition references unknown assignment: " + str(assignment_id))
        if row["host_normalized"] != entry["expected_host_normalized"]:
            sys.exit("host disposition identity mismatch for " + assignment_id)
        if row["family"] != entry["expected_family"]:
            sys.exit("host disposition family mismatch for " + assignment_id)
        if row["profile_id"] != "UNRESOLVED":
            sys.exit("host disposition cannot overwrite a verified profile: " + assignment_id)
        updates = entry["field_updates"]
        if not isinstance(updates, dict) or not updates:
            sys.exit("empty or invalid host disposition for " + assignment_id)
        unexpected = set(updates) - host_allowed_fields
        if unexpected:
            sys.exit("host disposition attempts to change protected fields for " + assignment_id +
                     ": " + ", ".join(sorted(unexpected)))
        if updates.get("source_disposition") not in allowed_states:
            sys.exit("unrecognised explicit host disposition for " + assignment_id)
        if updates.get("decision_status") != "RECONSTRUCTED_PROFILE_OPEN":
            sys.exit("host disposition must leave assignment reconstruction open: " + assignment_id)
        disposition = updates.get("source_disposition")
        route = updates.get("listing_url", "")
        no_reader_route_states = {
            "BLOCKED_ROBOTS_UNAVAILABLE",
            "BLOCKED_CROSS_ORIGIN_ROBOTS_REDIRECT",
            "BLOCKED_ROBOTS_FETCH_TIMEOUT",
            "P4_ROUTE_CONTENT_SCOPE_MISMATCH",
            "DOCUMENT_ARCHIVE_NOT_RECRUITMENT_FEED",
            "HISTORICAL_RECRUITMENT_ARCHIVE_ONLY",
        }
        if disposition in no_reader_route_states:
            if route != "":
                sys.exit("non-reader disposition must not retain an effective listing route: " + assignment_id)
        elif disposition in {"SOURCE_CAPTURED_PARTIAL_PAGINATION", "SOURCE_CAPTURED_REVIEW_PENDING"}:
            if not isinstance(route, str) or not route.startswith("https://"):
                sys.exit("captured source must retain its HTTPS route: " + assignment_id)
            route_host = (urlsplit(route).hostname or "").lower()
            if route_host.startswith("www."):
                route_host = route_host[4:]
            if route_host != row["host_normalized"]:
                sys.exit("captured source route host mismatch: " + assignment_id)
            if disposition == "SOURCE_CAPTURED_REVIEW_PENDING":
                status = updates.get("listing_url_status", "")
                if updates.get("pagination_observed") != "NOT_ASSESSED":
                    sys.exit("review-pending capture must leave pagination unassessed: " + assignment_id)
                required_status = ("CAPTURED_GET_200", "ROBOTS_HTTP_404_NO_RULES",
                                   "PROFILE_NOT_ASSESSED", "NO_STAGE1_CARDS")
                if not isinstance(status, str) or any(token not in status for token in required_status):
                    sys.exit("review-pending capture status must preserve its non-reader limits: " + assignment_id)
                if updates.get("evidence_kind") != "CAPTURED_PUBLIC_GET_HTML_PENDING_PROFILE_REVIEW":
                    sys.exit("review-pending capture must identify unapproved HTML evidence: " + assignment_id)
                captured_digest = updates.get("capture_sha256", "")
                if not isinstance(captured_digest, str) or len(captured_digest) != 64:
                    sys.exit("review-pending capture must pin its raw body SHA-256: " + assignment_id)
                capture_path = os.path.abspath(os.path.join(REPO, updates["evidence_path"]))
                if os.path.commonpath((REPO, capture_path)) != REPO:
                    sys.exit("review-pending capture evidence path escapes repository: " + assignment_id)
                try:
                    with open(capture_path, "rb") as capture_handle:
                        actual_digest = hashlib.sha256(capture_handle.read()).hexdigest()
                except OSError:
                    sys.exit("review-pending capture evidence file is missing: " + assignment_id)
                if actual_digest != captured_digest:
                    sys.exit("review-pending capture body SHA-256 mismatch: " + assignment_id)
        else:
            sys.exit("unsupported host disposition route semantics: " + assignment_id)
        if not isinstance(updates.get("evidence_path"), str) or not updates["evidence_path"]:
            sys.exit("host disposition evidence path missing: " + assignment_id)
        digest = updates.get("capture_sha256", "")
        if digest and (not isinstance(digest, str) or len(digest) != 64
                       or any(char not in "0123456789abcdef" for char in digest)):
            sys.exit("host disposition SHA-256 malformed: " + assignment_id)
        if disposition in {"BLOCKED_ROBOTS_UNAVAILABLE", "BLOCKED_ROBOTS_FETCH_TIMEOUT"} and digest:
            sys.exit("robots fetch failure cannot claim a response body hash: " + assignment_id)
        if disposition == "BLOCKED_CROSS_ORIGIN_ROBOTS_REDIRECT":
            if not digest:
                sys.exit("captured cross-origin robots redirect must pin its response body SHA-256: " + assignment_id)
            if "CROSS_ORIGIN_REDIRECT_BLOCKED" not in updates.get("listing_url_status", ""):
                sys.exit("cross-origin robots redirect state is not explicit: " + assignment_id)
            if "ROBOTS_REDIRECT" not in updates.get("evidence_kind", ""):
                sys.exit("cross-origin redirect hash must identify robots response evidence: " + assignment_id)
        if disposition == "HISTORICAL_RECRUITMENT_ARCHIVE_ONLY":
            if not digest:
                sys.exit("historical recruitment archive must pin its captured source body SHA-256: " + assignment_id)
            if "HISTORICAL" not in updates.get("listing_url_status", "") or "HISTORICAL" not in updates.get("evidence_kind", ""):
                sys.exit("historical-only disposition must identify historical source evidence: " + assignment_id)
        if disposition == "SOURCE_CAPTURED_PARTIAL_PAGINATION" and not digest:
            sys.exit("partial source capture must pin its raw body SHA-256: " + assignment_id)
        if updates["source_disposition"] == "SOURCE_CAPTURED_PARTIAL_PAGINATION":
            if "FORM_POSTBACK_REQUIRED" not in updates.get("pagination_observed", ""):
                sys.exit("partial source pagination state is not explicit: " + assignment_id)
        for required in ("listing_url_status", "evidence_kind", "evidence_date",
                         "pagination_observed", "item_layout_observed", "notes"):
            if not isinstance(updates.get(required), str) or not updates[required]:
                sys.exit("host disposition field missing: " + required + " for " + assignment_id)
        row.update(updates)
    return rows



def build():
    rows, p4_hash = p4_rows()
    if p4_hash != P4_SHA256:
        # The sha256 above is over the UTF-8 text; a different hash means the source changed.
        sys.exit(f"P4 source hash mismatch: {p4_hash}")
    with open(AUTH, encoding="utf-8") as handle:
        auth = json.load(handle)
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
            "source_disposition": "NOT_ASSESSED",
            "listing_url": "" if truncated else listing,
            "p4_listing_url_raw": listing,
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
    return apply_overlays(out)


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
