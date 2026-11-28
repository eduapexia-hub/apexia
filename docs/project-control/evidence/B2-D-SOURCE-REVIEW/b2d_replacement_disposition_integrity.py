#!/usr/bin/env python3
"""Validate B2-D replacement recovery-disposition cases; never infer original dispute content."""
from __future__ import annotations
import csv
import sys
from pathlib import Path

REGISTER = Path(__file__).with_name("B2D_REPLACEMENT_RECOVERY_DISPOSITIONS.csv")
FAMILY_IDS = {f"B2D-RF-{i:03d}" for i in range(1, 14)}
LISTING_IDS = {f"B2D-RL-{i:03d}" for i in range(1, 3)}
REQUIRED_UNKNOWN = {
    "original_case_id": "NOT_RECOVERED",
    "original_dispute_definition": "NOT_RECOVERED",
    "compared_value_a": "UNKNOWN",
    "compared_value_b": "UNKNOWN",
    "original_source_pointer": "NOT_RECOVERED",
    "individual_historical_decision": "NOT_RECOVERED",
}
PROHIBITED = ("19", "44", "214", "62", "54", "268")


def validate(path: Path = REGISTER) -> dict[str, int]:
    with path.open("r", encoding="utf-8-sig", newline="") as handle:
        rows = list(csv.DictReader(handle))
    ids = [row.get("case_id", "") for row in rows]
    if len(rows) != 15 or len(set(ids)) != 15:
        raise ValueError(f"Expected 15 unique replacement cases; got {len(rows)} rows / {len(set(ids))} IDs")
    family = [r for r in rows if r.get("population") == "HISTORICAL_FAMILY_DISPUTE"]
    listing = [r for r in rows if r.get("population") == "HISTORICAL_LISTING_DISPUTE"]
    if {r["case_id"] for r in family} != FAMILY_IDS or {r["case_id"] for r in listing} != LISTING_IDS:
        raise ValueError("Replacement IDs/population split must be exactly 13 family + 2 listing")
    for row in rows:
        for field, expected in REQUIRED_UNKNOWN.items():
            if row.get(field) != expected:
                raise ValueError(f"{row.get('case_id')}: {field} must remain {expected}")
        if row.get("replacement_disposition") != "SOURCE_UNRECOVERABLE_WITHIN_PRESERVED_EVIDENCE":
            raise ValueError(f"{row.get('case_id')}: unsupported replacement disposition")
        if not row.get("basis", "").strip() or not row.get("reopen_trigger", "").strip():
            raise ValueError(f"{row.get('case_id')}: missing evidence basis or reopen trigger")
        if not row.get("prohibited_substitution", "").strip() or not row.get("current_effect", "").strip():
            raise ValueError(f"{row.get('case_id')}: missing non-substitution/current-effect guard")
        if "No " not in row["current_effect"]:
            raise ValueError(f"{row.get('case_id')}: current-effect guard must affirm no project-data change")
    return {"total": len(rows), "family": len(family), "listing": len(listing)}


if __name__ == "__main__":
    try:
        result = validate()
    except (OSError, csv.Error, ValueError) as exc:
        print(f"B2-D replacement disposition validation FAIL: {exc}", file=sys.stderr)
        raise SystemExit(1)
    print(f"B2-D replacement disposition validation PASS: {result}")
