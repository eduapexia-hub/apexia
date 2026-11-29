"""Server-only persistence adapter for M5 Stage 1 / Stage 2 records.

This module is deliberately separate from the pure reader/contract modules.
It must only run in a trusted server process with SUPABASE_SERVICE_ROLE_KEY.
Never import it into browser/client code or expose the service-role key.
"""
import json
import os
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, quote
from urllib.request import Request, urlopen

from contract import CardError, build_stage2, verify_stage1


class PersistenceError(RuntimeError):
    """Base error for M5 persistence failures."""


class PersistenceConflict(PersistenceError):
    """An immutable key already exists with a different stored payload."""


class M5SupabasePersister:
    def __init__(self, supabase_url, service_role_key, *, timeout=15):
        url = (supabase_url or "").strip().rstrip("/")
        key = (service_role_key or "").strip()
        if not url or not key:
            raise PersistenceError("SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required")
        if not url.startswith("https://") and not url.startswith("http://localhost"):
            raise PersistenceError("Supabase URL must use HTTPS (localhost is allowed for tests)")
        self.base_url = url
        self.service_role_key = key
        self.timeout = timeout

    @classmethod
    def from_environment(cls):
        return cls(os.environ.get("SUPABASE_URL", ""),
                   os.environ.get("SUPABASE_SERVICE_ROLE_KEY", ""))

    def _request(self, method, table, *, params=None, payload=None, prefer=None):
        query = "?" + urlencode(params or {}, quote_via=quote) if params else ""
        url = f"{self.base_url}/rest/v1/{table}{query}"
        headers = {
            "apikey": self.service_role_key,
            "Authorization": f"Bearer {self.service_role_key}",
            "Accept": "application/json",
        }
        data = None
        if payload is not None:
            headers["Content-Type"] = "application/json"
            data = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
        if prefer:
            headers["Prefer"] = prefer
        request = Request(url, data=data, headers=headers, method=method)
        try:
            with urlopen(request, timeout=self.timeout) as response:
                raw = response.read()
                return json.loads(raw.decode("utf-8")) if raw else None
        except HTTPError as exc:
            # Do not echo request headers or credentials into logs/errors.
            detail = exc.read(2048).decode("utf-8", errors="replace")
            raise PersistenceError(f"Supabase {method} {table} failed ({exc.code}): {detail}") from None
        except URLError as exc:
            raise PersistenceError(f"Supabase {method} {table} transport failed: {exc.reason}") from None

    @staticmethod
    def _stage1_row(card):
        verify_stage1(card)
        return {
            "card_sha256": card["card_sha256"],
            "schema_version": card["schema_version"],
            "authority_slug": card["authority_slug"],
            "host": card["host"],
            "source_url": card["source_url"],
            "listing_url": card["listing_url"],
            "origin": card["origin"],
            "card_json": card,
        }

    def _insert_or_verify(self, table, row, key_filters, conflict_columns):
        self._request(
            "POST", table,
            params={"on_conflict": conflict_columns},
            payload=row,
            prefer="resolution=ignore-duplicates,return=minimal",
        )
        existing = self._request("GET", table, params={
            "select": "*", **key_filters, "limit": "1"
        })
        if not isinstance(existing, list) or len(existing) != 1:
            raise PersistenceError(f"{table} write/read-back did not return exactly one row")
        stored = existing[0]
        for key, value in row.items():
            if stored.get(key) != value:
                raise PersistenceConflict(
                    f"{table} immutable key already exists with different value in {key}"
                )
        return stored

    def persist_batch(self, result, *, enrichment_version="ruleset-1"):
        """Persist one complete family-reader result; retries are safe and verified.

        Stage 1 rows are inserted/read back before their Stage 2 enrichments. If a later
        request fails, already inserted Stage 1 rows remain immutable and a retry resumes
        idempotently. PARTIAL or malformed batches are never written.
        """
        if not isinstance(result, dict):
            raise PersistenceError("reader result must be an object")
        state = result.get("state")
        if state == "EMPTY" and result.get("reason_code") == "COMPLETE_EMPTY_LISTING":
            return {"state": "EMPTY", "stage1_inserted_or_verified": 0,
                    "stage2_inserted_or_verified": 0}
        if state != "ITEMS" or result.get("reason_code") != "COMPLETE_BATCH_EMITTED":
            raise PersistenceError("only a complete ITEMS family-reader batch may be persisted")
        cards = result.get("stage1_cards")
        enrichments = result.get("stage2_records")
        if not isinstance(cards, list) or not isinstance(enrichments, list) or not cards:
            raise PersistenceError("complete ITEMS batch must contain Stage 1 and Stage 2 arrays")
        if len(cards) != len(enrichments):
            raise PersistenceError("Stage 1 / Stage 2 batch lengths do not match")
        if not isinstance(enrichment_version, str) or not enrichment_version.strip():
            raise PersistenceError("enrichment_version must be a non-empty string")

        verified_cards = []
        for card, enrichment in zip(cards, enrichments):
            row = self._stage1_row(card)
            expected = build_stage2(card)
            if enrichment != expected:
                raise CardError("Stage 2 record does not match deterministic enrichment of Stage 1")
            verified_cards.append((row, enrichment))

        for row, _ in verified_cards:
            self._insert_or_verify(
                "m5_stage1_cards", row,
                {"card_sha256": f"eq.{row['card_sha256']}"},
                "card_sha256",
            )

        for row, enrichment in verified_cards:
            stage2_row = {
                "stage1_card_sha256": row["card_sha256"],
                "schema_version": enrichment["schema_version"],
                "enrichment_version": enrichment_version,
                "enrichment_json": enrichment,
            }
            self._insert_or_verify(
                "m5_stage2_enrichments", stage2_row,
                {
                    "stage1_card_sha256": f"eq.{row['card_sha256']}",
                    "enrichment_version": f"eq.{enrichment_version}",
                },
                "stage1_card_sha256,enrichment_version",
            )

        return {
            "state": "PERSISTED",
            "stage1_inserted_or_verified": len(verified_cards),
            "stage2_inserted_or_verified": len(verified_cards),
            "enrichment_version": enrichment_version,
        }


def persist_reader_result(result, *, enrichment_version="ruleset-1"):
    """Convenience entry point for a trusted server process."""
    return M5SupabasePersister.from_environment().persist_batch(
        result, enrichment_version=enrichment_version
    )
