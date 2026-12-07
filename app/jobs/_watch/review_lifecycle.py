"""Offline human-review lifecycle contract for B2G-5.6.

Pure state machine only: no user accounts, persistence, publication endpoint or automatic actions.
Every transition is explicit and carries actor, reason, timestamp and relevant evidence reference.
"""
from dataclasses import dataclass
from enum import Enum
from datetime import datetime
import re


SHA256_RE = re.compile(r"[0-9a-f]{64}")


class ReviewError(ValueError):
    """Invalid lifecycle transition or missing audit evidence."""


class ReviewState(str, Enum):
    DISCOVERED = "DISCOVERED"
    READY_FOR_REVIEW = "READY_FOR_REVIEW"
    IN_REVIEW = "IN_REVIEW"
    APPROVED = "APPROVED"
    REJECTED = "REJECTED"
    PUBLISHED = "PUBLISHED"
    CORRECTION_REVIEW = "CORRECTION_REVIEW"
    CORRECTION_APPROVED = "CORRECTION_APPROVED"
    CORRECTION_REJECTED = "CORRECTION_REJECTED"
    WITHDRAWAL_REVIEW = "WITHDRAWAL_REVIEW"
    WITHDRAWN = "WITHDRAWN"
    SUPERSESSION_REVIEW = "SUPERSESSION_REVIEW"
    SUPERSEDED = "SUPERSEDED"


TRANSITIONS = {
    ReviewState.DISCOVERED: {ReviewState.READY_FOR_REVIEW},
    ReviewState.READY_FOR_REVIEW: {ReviewState.IN_REVIEW},
    ReviewState.IN_REVIEW: {ReviewState.APPROVED, ReviewState.REJECTED},
    ReviewState.REJECTED: {ReviewState.READY_FOR_REVIEW},
    ReviewState.APPROVED: {ReviewState.PUBLISHED},
    ReviewState.PUBLISHED: {
        ReviewState.CORRECTION_REVIEW,
        ReviewState.WITHDRAWAL_REVIEW,
        ReviewState.SUPERSESSION_REVIEW,
    },
    ReviewState.CORRECTION_REVIEW: {ReviewState.CORRECTION_APPROVED, ReviewState.CORRECTION_REJECTED},
    ReviewState.CORRECTION_REJECTED: {ReviewState.CORRECTION_REVIEW},
    ReviewState.CORRECTION_APPROVED: {ReviewState.PUBLISHED},
    ReviewState.WITHDRAWAL_REVIEW: {ReviewState.WITHDRAWN, ReviewState.REJECTED},
    ReviewState.SUPERSESSION_REVIEW: {ReviewState.SUPERSEDED, ReviewState.REJECTED},
    ReviewState.WITHDRAWN: set(),
    ReviewState.SUPERSEDED: set(),
}


@dataclass(frozen=True)
class ReviewEvent:
    from_state: str
    to_state: str
    actor: str
    reason: str
    occurred_at: str
    evidence_ref: str | None = None
    revision_hash: str | None = None
    replacement_id: str | None = None


class ReviewLifecycle:
    """Append-only in-memory transition log for one candidate/revision chain."""

    def __init__(self, candidate_id, source_id, item_id, revision_hash):
        values = (candidate_id, source_id, item_id, revision_hash)
        if not all(isinstance(value, str) and value.strip() and value.strip() == value for value in values):
            raise ReviewError("candidate, source, item and revision identity are required and canonical")
        if not SHA256_RE.fullmatch(revision_hash):
            raise ReviewError("initial revision hash must be canonical lowercase SHA-256")
        self.candidate_id = candidate_id
        self.source_id = source_id
        self.item_id = item_id
        self.original_revision_hash = revision_hash
        self.state = ReviewState.DISCOVERED
        self.events = []
        self.pending_revision_hash = None
        self.pending_replacement_id = None
        self.last_approval_event = None

    def transition(self, target, *, actor, reason, occurred_at,
                   evidence_ref=None, revision_hash=None, replacement_id=None):
        try:
            target = ReviewState(target)
        except (ValueError, TypeError) as exc:
            raise ReviewError("unknown target state") from exc
        if target not in TRANSITIONS[self.state]:
            raise ReviewError(f"transition not allowed: {self.state.value} -> {target.value}")
        if not all(isinstance(value, str) and value.strip()
                   for value in (actor, reason, occurred_at)):
            raise ReviewError("actor, reason and timestamp are mandatory for every transition")
        try:
            parsed_time = datetime.fromisoformat(occurred_at.strip().replace("Z", "+00:00"))
        except ValueError as exc:
            raise ReviewError("occurred_at must be an ISO-8601 timestamp") from exc
        if parsed_time.tzinfo is None or parsed_time.utcoffset() is None:
            raise ReviewError("occurred_at must include an explicit timezone")
        if evidence_ref is not None and (
                not isinstance(evidence_ref, str) or not evidence_ref.strip()):
            raise ReviewError("evidence_ref must be a nonempty string when supplied")
        if target == ReviewState.CORRECTION_REVIEW:
            if not isinstance(revision_hash, str) or not SHA256_RE.fullmatch(revision_hash):
                raise ReviewError("correction review requires a canonical lowercase SHA-256 revision hash")
            if revision_hash == self.original_revision_hash:
                raise ReviewError("correction must identify a different revision")
            self.pending_revision_hash = revision_hash
        elif revision_hash is not None:
            raise ReviewError("revision_hash is only valid when opening correction review")
        if target == ReviewState.SUPERSESSION_REVIEW:
            if not isinstance(replacement_id, str) or not replacement_id.strip():
                raise ReviewError("supersession review requires a replacement candidate ID")
            self.pending_replacement_id = replacement_id.strip()
        elif target == ReviewState.SUPERSEDED:
            if not self.pending_replacement_id:
                raise ReviewError("supersession completion requires a reviewed replacement candidate")
            if replacement_id is not None and replacement_id != self.pending_replacement_id:
                raise ReviewError("replacement candidate does not match the reviewed supersession")
            replacement_id = self.pending_replacement_id
        elif replacement_id is not None:
            raise ReviewError("replacement_id is only valid for supersession review/completion")
        if target in (ReviewState.APPROVED, ReviewState.CORRECTION_APPROVED,
                      ReviewState.WITHDRAWN, ReviewState.SUPERSEDED):
            if not isinstance(evidence_ref, str) or not evidence_ref.strip():
                raise ReviewError("approval/terminal decision requires an evidence reference")
        if target == ReviewState.PUBLISHED:
            if self.last_approval_event is None or not self.last_approval_event.revision_hash:
                raise ReviewError("publication requires a recorded approval bound to a revision")
            if self.state == ReviewState.CORRECTION_APPROVED:
                if self.last_approval_event.revision_hash != self.pending_revision_hash:
                    raise ReviewError("correction approval is not bound to the pending revision")
            elif self.last_approval_event.revision_hash != self.original_revision_hash:
                raise ReviewError("approval is not bound to the current published revision")

        audit_revision_hash = self.original_revision_hash
        if target == ReviewState.CORRECTION_REVIEW:
            audit_revision_hash = revision_hash
        elif target == ReviewState.CORRECTION_APPROVED:
            audit_revision_hash = self.pending_revision_hash
        elif target == ReviewState.CORRECTION_REJECTED:
            audit_revision_hash = self.pending_revision_hash
        elif target == ReviewState.PUBLISHED:
            audit_revision_hash = self.last_approval_event.revision_hash

        event = ReviewEvent(
            from_state=self.state.value,
            to_state=target.value,
            actor=actor.strip(),
            reason=reason.strip(),
            occurred_at=occurred_at.strip(),
            evidence_ref=evidence_ref.strip() if isinstance(evidence_ref, str) and evidence_ref.strip() else None,
            revision_hash=audit_revision_hash,
            replacement_id=replacement_id.strip() if isinstance(replacement_id, str) and replacement_id.strip() else None,
        )
        self.events.append(event)
        self.state = target
        if target in (ReviewState.APPROVED, ReviewState.CORRECTION_APPROVED):
            self.last_approval_event = event
        if target == ReviewState.PUBLISHED:
            self.last_approval_event = None
            if event.from_state == ReviewState.CORRECTION_APPROVED.value:
                self.original_revision_hash = self.pending_revision_hash
                self.pending_revision_hash = None
        if target == ReviewState.CORRECTION_REJECTED:
            # The proposed correction is rejected, but the prior published revision remains live.
            self.pending_revision_hash = None
            self.last_approval_event = None
        if target == ReviewState.REJECTED:
            if event.from_state == ReviewState.SUPERSESSION_REVIEW.value:
                self.pending_replacement_id = None
            self.last_approval_event = None
        if target == ReviewState.SUPERSEDED:
            self.pending_replacement_id = None
            self.last_approval_event = None
        if target == ReviewState.WITHDRAWN:
            self.last_approval_event = None
        return event

    def audit_trail(self):
        """Immutable ordered event view; source/item identity remains attached to the candidate."""
        return tuple(self.events)
