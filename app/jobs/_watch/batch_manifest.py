"""Offline batch manifest and atomic-visibility simulation for B2G-5.5.

This module models a safe commit protocol in memory for deterministic tests only.
It is not a database adapter, transaction guarantee, persistence implementation or authorization
to write to Supabase/production. Only complete polls can be staged for publication.
"""
from dataclasses import dataclass
from enum import Enum
from hashlib import sha256
import json
import re
import threading


SHA256_RE = re.compile(r"^[0-9a-f]{64}$")


class BatchError(ValueError):
    """Manifest, idempotency or commit protocol invariant failed."""


class BatchState(str, Enum):
    PREPARED = "PREPARED"
    COMMITTED = "COMMITTED"


class SimulatedCrash(RuntimeError):
    """Failure injected before the atomic visibility point."""


@dataclass(frozen=True)
class BatchManifest:
    batch_id: str
    source_id: str
    poll_id: str
    poll_state: str
    record_count: int
    records_sha256: str


def _canonical(value):
    try:
        return json.dumps(value, ensure_ascii=False, sort_keys=True,
                          separators=(",", ":"), allow_nan=False)
    except (TypeError, ValueError) as exc:
        raise BatchError("batch records must contain finite JSON values only") from exc


def _digest(text):
    return sha256(text.encode("utf-8")).hexdigest()


def _require_batch_id(batch_id):
    """Reject malformed lookup keys before they reach internal dictionaries."""
    if not isinstance(batch_id, str) or not batch_id.strip() or batch_id != batch_id.strip():
        raise BatchError("batch_id must be a stable nonempty string")


def _validated_records(records):
    if not isinstance(records, (list, tuple)):
        raise BatchError("records must be a list or tuple")
    copied = []
    seen = set()
    for record in records:
        if not isinstance(record, dict):
            raise BatchError("each record must be a JSON object")
        identity = record.get("identity")
        revision = record.get("revision_hash")
        if (not isinstance(identity, str) or not identity.strip()
                or identity != identity.strip()
                or not isinstance(revision, str) or not SHA256_RE.fullmatch(revision)):
            raise BatchError("each record requires a stable identity and canonical SHA-256 revision_hash")
        if identity in seen:
            raise BatchError("duplicate identity in batch")
        seen.add(identity)
        copied.append(json.loads(_canonical(record)))
    return tuple(sorted(copied, key=lambda item: item["identity"]))


def build_batch_manifest(source_id, poll_id, poll_state, records):
    """Build a deterministic manifest; incomplete/blocked polls cannot enter persistence staging."""
    if not isinstance(source_id, str) or not source_id.strip():
        raise BatchError("source_id required")
    if not isinstance(poll_id, str) or not poll_id.strip():
        raise BatchError("stable poll_id required")
    if poll_state not in ("COMPLETE_ITEMS", "COMPLETE_EMPTY"):
        raise BatchError("only complete poll states can be staged")
    normalized = _validated_records(records)
    if poll_state == "COMPLETE_ITEMS" and not normalized:
        raise BatchError("COMPLETE_ITEMS requires records")
    if poll_state == "COMPLETE_EMPTY" and normalized:
        raise BatchError("COMPLETE_EMPTY must have zero records")
    source_id, poll_id = source_id.strip(), poll_id.strip()
    record_text = _canonical(normalized)
    batch_id = "batch_" + _digest(_canonical({"source_id": source_id, "poll_id": poll_id}))
    manifest = BatchManifest(
        batch_id=batch_id,
        source_id=source_id,
        poll_id=poll_id,
        poll_state=poll_state,
        record_count=len(normalized),
        records_sha256=_digest(record_text),
    )
    return manifest, normalized


class InMemoryBatchLedger:
    """A test double proving visibility semantics within one process, not external atomicity."""

    def __init__(self):
        self._prepared = {}
        self._committed = {}
        self._lock = threading.RLock()

    @staticmethod
    def _verify(manifest, records):
        if not isinstance(manifest, BatchManifest):
            raise BatchError("BatchManifest required")
        if (not isinstance(manifest.source_id, str) or not manifest.source_id.strip()
                or manifest.source_id != manifest.source_id.strip()
                or not isinstance(manifest.poll_id, str) or not manifest.poll_id.strip()
                or manifest.poll_id != manifest.poll_id.strip()):
            raise BatchError("manifest source and poll IDs must be stable nonempty strings")
        if (not isinstance(manifest.batch_id, str) or not manifest.batch_id
                or isinstance(manifest.record_count, bool)
                or not isinstance(manifest.record_count, int) or manifest.record_count < 0
                or not isinstance(manifest.records_sha256, str)
                or len(manifest.records_sha256) != 64
                or any(ch not in "0123456789abcdef" for ch in manifest.records_sha256)):
            raise BatchError("manifest fields are malformed")
        normalized = _validated_records(records)
        expected_id = "batch_" + _digest(_canonical({
            "source_id": manifest.source_id, "poll_id": manifest.poll_id
        }))
        if manifest.batch_id != expected_id:
            raise BatchError("batch id does not match source/poll idempotency key")
        if manifest.poll_state not in ("COMPLETE_ITEMS", "COMPLETE_EMPTY"):
            raise BatchError("incomplete poll cannot be committed")
        if manifest.record_count != len(normalized):
            raise BatchError("manifest record count mismatch")
        if manifest.poll_state == "COMPLETE_ITEMS" and not normalized:
            raise BatchError("COMPLETE_ITEMS manifest cannot be empty")
        if manifest.poll_state == "COMPLETE_EMPTY" and normalized:
            raise BatchError("COMPLETE_EMPTY manifest cannot contain records")
        if manifest.records_sha256 != _digest(_canonical(normalized)):
            raise BatchError("manifest content digest mismatch")
        return normalized

    def prepare(self, manifest, records):
        """Stage privately; serialize same-process callers under a re-entrant lock."""
        with self._lock:
            normalized = self._verify(manifest, records)
            existing = self._committed.get(manifest.batch_id)
            if existing is not None:
                if existing[0] != manifest:
                    raise BatchError("idempotency conflict: committed poll has different content")
                return BatchState.COMMITTED
            staged = self._prepared.get(manifest.batch_id)
            if staged is not None:
                if staged[0] != manifest:
                    raise BatchError("idempotency conflict: prepared poll has different content")
                return BatchState.PREPARED
            self._prepared[manifest.batch_id] = (manifest, normalized)
            return BatchState.PREPARED

    def commit(self, batch_id, *, fail_before_visibility=False):
        """Publish one batch at a serialized in-memory visibility point (simulation only)."""
        with self._lock:
            _require_batch_id(batch_id)
            if not isinstance(fail_before_visibility, bool):
                raise BatchError("fail_before_visibility must be boolean")
            if batch_id in self._committed:
                return BatchState.COMMITTED
            staged = self._prepared.get(batch_id)
            if staged is None:
                raise BatchError("no prepared batch for commit")
            if fail_before_visibility:
                raise SimulatedCrash("injected crash before commit visibility point")
            # Single assignment is the model's visibility point; no partial rows are exposed.
            self._committed[batch_id] = staged
            del self._prepared[batch_id]
            return BatchState.COMMITTED

    def recover(self, *, fail_before_batch_id=None):
        """Idempotently finish prepared batches; fault injection models interrupted recovery."""
        with self._lock:
            if fail_before_batch_id is not None:
                _require_batch_id(fail_before_batch_id)
            recovered = []
            for batch_id in sorted(tuple(self._prepared)):
                if batch_id == fail_before_batch_id:
                    raise SimulatedCrash("injected recovery interruption before selected batch")
                self.commit(batch_id)
                recovered.append(batch_id)
            return tuple(recovered)

    def visible_records(self, source_id=None):
        """Return defensive copies from committed batches only."""
        with self._lock:
            rows = []
            for manifest, records in self._committed.values():
                if source_id is None or manifest.source_id == source_id:
                    rows.extend(records)
            ordered = sorted(rows, key=lambda item: (item.get("identity", ""), item.get("revision_hash", "")))
            return tuple(json.loads(_canonical(row)) for row in ordered)

    def batch_state(self, batch_id):
        with self._lock:
            _require_batch_id(batch_id)
            if batch_id in self._committed:
                return BatchState.COMMITTED
            if batch_id in self._prepared:
                return BatchState.PREPARED
            return None
