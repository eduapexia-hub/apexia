"""Pure deterministic snapshot comparison for B2G-5; no storage or network effects."""
from dataclasses import dataclass
from typing import Iterable


COMPLETE_STATES = {"COMPLETE_ITEMS", "COMPLETE_EMPTY"}
INCOMPLETE_STATES = {
    "PARTIAL", "BLOCKED_ROBOTS", "BLOCKED_POLICY", "FETCH_ERROR",
    "RATE_LIMITED", "UNRECOGNISED", "MALFORMED",
}


class SnapshotError(ValueError):
    """A supposedly complete snapshot is internally inconsistent."""


@dataclass(frozen=True)
class SnapshotItem:
    identity: str
    card_sha256: str


@dataclass(frozen=True)
class DiffEvent:
    kind: str
    identity: str
    previous_hash: str | None
    current_hash: str | None


@dataclass(frozen=True)
class DiffResult:
    state: str
    baseline: bool
    events: tuple[DiffEvent, ...]
    reason: str | None = None


def _index(items: Iterable[SnapshotItem]) -> dict[str, str]:
    indexed = {}
    for item in items:
        if not item.identity or not item.card_sha256:
            raise SnapshotError("identity and content hash are required")
        if item.identity in indexed:
            raise SnapshotError("duplicate identity in complete snapshot")
        indexed[item.identity] = item.card_sha256
    return indexed


def compare_snapshots(previous_state: str | None,
                      previous_items: Iterable[SnapshotItem],
                      current_state: str,
                      current_items: Iterable[SnapshotItem]) -> DiffResult:
    """Compare only complete snapshots; incomplete current polls emit no item events."""
    if current_state not in COMPLETE_STATES:
        if current_state not in INCOMPLETE_STATES:
            raise SnapshotError("unknown poll state")
        return DiffResult(current_state, False, (), "current poll is not a complete baseline")
    current = _index(current_items)
    if current_state == "COMPLETE_EMPTY" and current:
        raise SnapshotError("COMPLETE_EMPTY snapshot contains items")
    if current_state == "COMPLETE_ITEMS" and not current:
        raise SnapshotError("COMPLETE_ITEMS snapshot is empty")
    if previous_state is None:
        return DiffResult(current_state, True, tuple(
            DiffEvent("BASELINE_OBSERVED", key, None, current[key])
            for key in sorted(current)
        ))
    if previous_state not in COMPLETE_STATES:
        return DiffResult(current_state, True, tuple(
            DiffEvent("BASELINE_OBSERVED", key, None, current[key])
            for key in sorted(current)
        ), "previous poll was incomplete; current complete poll establishes baseline")
    previous = _index(previous_items)
    if previous_state == "COMPLETE_EMPTY" and previous:
        raise SnapshotError("previous COMPLETE_EMPTY snapshot contains items")
    if previous_state == "COMPLETE_ITEMS" and not previous:
        raise SnapshotError("previous COMPLETE_ITEMS snapshot is empty")
    events = []
    for key in sorted(current.keys() | previous.keys()):
        old, new = previous.get(key), current.get(key)
        if old is None:
            events.append(DiffEvent("FIRST_SEEN_CANDIDATE", key, None, new))
        elif new is None:
            events.append(DiffEvent("MISSING_FROM_COMPLETE_SNAPSHOT", key, old, None))
        elif old == new:
            events.append(DiffEvent("UNCHANGED", key, old, new))
        else:
            events.append(DiffEvent("CONTENT_CHANGED_CANDIDATE", key, old, new))
    return DiffResult(current_state, True, tuple(events))
