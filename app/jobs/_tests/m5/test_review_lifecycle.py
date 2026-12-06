"""Adversarial tests for the offline B2G-5.6 human-review lifecycle contract."""
import hashlib
import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "_watch"))
from review_lifecycle import ReviewError, ReviewLifecycle, ReviewState


def digest(label):
    return hashlib.sha256(label.encode("utf-8")).hexdigest()


def lifecycle():
    return ReviewLifecycle("candidate-1", "source-1", "item-1", digest("revision-a"))


def move(flow, target, **kwargs):
    defaults = {"actor": "reviewer-1", "reason": "evidence reviewed",
                "occurred_at": "2026-12-06T00:00:00Z"}
    defaults.update(kwargs)
    return flow.transition(target, **defaults)


def approve_for_publish(flow):
    move(flow, ReviewState.READY_FOR_REVIEW)
    move(flow, ReviewState.IN_REVIEW)
    move(flow, ReviewState.APPROVED, evidence_ref="evidence://approval/1")


class ReviewLifecycleTests(unittest.TestCase):
    def test_publication_requires_explicit_review_and_approval(self):
        flow = lifecycle()
        with self.assertRaises(ReviewError):
            move(flow, ReviewState.PUBLISHED)
        approve_for_publish(flow)
        self.assertEqual(flow.state, ReviewState.APPROVED)
        move(flow, ReviewState.PUBLISHED, actor="publisher-1", reason="publish approved revision")
        self.assertEqual(flow.state, ReviewState.PUBLISHED)
        self.assertEqual(len(flow.audit_trail()), 4)

    def test_approval_and_publication_audit_bind_exact_revision(self):
        flow = lifecycle()
        move(flow, ReviewState.READY_FOR_REVIEW)
        move(flow, ReviewState.IN_REVIEW)
        approval = move(flow, ReviewState.APPROVED, evidence_ref="evidence://approval/1")
        publication = move(flow, ReviewState.PUBLISHED, actor="publisher-1")
        self.assertEqual(approval.revision_hash, digest("revision-a"))
        self.assertEqual(publication.revision_hash, digest("revision-a"))

    def test_missing_actor_reason_or_timestamp_rejected(self):
        flow = lifecycle()
        for kwargs in ({"actor": "", "reason": "ok", "occurred_at": "t"},
                       {"actor": "r", "reason": " ", "occurred_at": "t"},
                       {"actor": "r", "reason": "ok", "occurred_at": ""}):
            with self.subTest(kwargs=kwargs), self.assertRaises(ReviewError):
                move(flow, ReviewState.READY_FOR_REVIEW, **kwargs)

    def test_correction_revision_hash_must_be_canonical(self):
        flow = lifecycle()
        move(flow, ReviewState.READY_FOR_REVIEW)
        move(flow, ReviewState.IN_REVIEW)
        move(flow, ReviewState.APPROVED, evidence_ref="evidence://approval/1")
        move(flow, ReviewState.PUBLISHED)
        invalid_hashes = ("revision-b", " " + "a" * 64, "A" * 64, "a" * 63,
                          "a" * 65, "g" * 64, "a" * 64 + " ",
                          flow.original_revision_hash)
        for invalid in invalid_hashes:
            with self.subTest(revision_hash=invalid), self.assertRaises(ReviewError):
                move(flow, ReviewState.CORRECTION_REVIEW, revision_hash=invalid)
            self.assertIsNone(flow.pending_revision_hash)
        self.assertEqual(flow.state, ReviewState.PUBLISHED)
        valid = digest("correction-valid")
        move(flow, ReviewState.CORRECTION_REVIEW, revision_hash=valid)
        self.assertEqual(flow.pending_revision_hash, valid)

    def test_timestamp_requires_iso8601_timezone_and_evidence_is_typed(self):
        flow = lifecycle()
        for timestamp in ("not-a-time", "2026-12-06T00:00:00"):
            with self.subTest(timestamp=timestamp), self.assertRaises(ReviewError):
                move(flow, ReviewState.READY_FOR_REVIEW, occurred_at=timestamp)
        with self.assertRaises(ReviewError):
            move(flow, ReviewState.READY_FOR_REVIEW, evidence_ref=123)
        self.assertEqual(flow.audit_trail(), ())

    def test_candidate_identity_must_be_canonical(self):
        with self.assertRaises(ReviewError):
            ReviewLifecycle(" candidate-1", "source-1", "item-1", digest("revision-a"))

    def test_initial_revision_hash_must_be_canonical(self):
        for invalid in ("revision-a", "A" * 64, "a" * 63, "g" * 64, "a" * 65):
            with self.subTest(revision_hash=invalid), self.assertRaises(ReviewError):
                ReviewLifecycle("candidate-1", "source-1", "item-1", invalid)

    def test_invalid_transition_and_terminal_reopen_rejected(self):
        flow = lifecycle()
        with self.assertRaises(ReviewError):
            move(flow, ReviewState.PUBLISHED)
        approve_for_publish(flow)
        move(flow, ReviewState.PUBLISHED)
        move(flow, ReviewState.WITHDRAWAL_REVIEW, reason="source withdrawal candidate")
        move(flow, ReviewState.WITHDRAWN, evidence_ref="evidence://withdrawal/1")
        with self.assertRaises(ReviewError):
            move(flow, ReviewState.READY_FOR_REVIEW)

    def test_correction_requires_new_revision_and_human_approval(self):
        flow = lifecycle()
        approve_for_publish(flow)
        move(flow, ReviewState.PUBLISHED)
        with self.assertRaises(ReviewError):
            move(flow, ReviewState.CORRECTION_REVIEW)
        revision_b = digest("revision-b")
        move(flow, ReviewState.CORRECTION_REVIEW, revision_hash=revision_b)
        correction_approval = move(flow, ReviewState.CORRECTION_APPROVED,
                                   evidence_ref="evidence://correction/1")
        correction_publication = move(flow, ReviewState.PUBLISHED,
                                      reason="publish reviewed correction")
        self.assertEqual(correction_approval.revision_hash, revision_b)
        self.assertEqual(correction_publication.revision_hash, revision_b)
        self.assertEqual(flow.original_revision_hash, revision_b)
        self.assertEqual(flow.state, ReviewState.PUBLISHED)

    def test_supersession_requires_replacement_and_evidence(self):
        flow = lifecycle()
        approve_for_publish(flow)
        move(flow, ReviewState.PUBLISHED)
        with self.assertRaises(ReviewError):
            move(flow, ReviewState.SUPERSESSION_REVIEW)
        move(flow, ReviewState.SUPERSESSION_REVIEW, replacement_id="candidate-2")
        with self.assertRaises(ReviewError):
            move(flow, ReviewState.SUPERSEDED)
        move(flow, ReviewState.SUPERSEDED, evidence_ref="evidence://supersession/1")
        self.assertEqual(flow.state, ReviewState.SUPERSEDED)
        self.assertEqual(flow.audit_trail()[-1].replacement_id, "candidate-2")

    def test_rejection_requires_resubmission_path(self):
        flow = lifecycle()
        move(flow, ReviewState.READY_FOR_REVIEW)
        move(flow, ReviewState.IN_REVIEW)
        move(flow, ReviewState.REJECTED, reason="identity evidence insufficient")
        self.assertEqual(flow.state, ReviewState.REJECTED)
        move(flow, ReviewState.READY_FOR_REVIEW, reason="additional evidence added")
        self.assertEqual(flow.state, ReviewState.READY_FOR_REVIEW)

    def test_correction_rejection_does_not_replace_published_revision(self):
        flow = lifecycle()
        approve_for_publish(flow)
        move(flow, ReviewState.PUBLISHED)
        revision_b = digest("revision-b")
        move(flow, ReviewState.CORRECTION_REVIEW, revision_hash=revision_b)
        rejection = move(flow, ReviewState.CORRECTION_REJECTED, reason="correction unsupported")
        self.assertEqual(rejection.revision_hash, revision_b)
        self.assertEqual(flow.original_revision_hash, digest("revision-a"))
        self.assertEqual(flow.pending_revision_hash, None)
        self.assertEqual(flow.state, ReviewState.CORRECTION_REJECTED)
        # The old publication remains current; a later correction must be reviewed afresh.
        revision_c = digest("revision-c")
        move(flow, ReviewState.CORRECTION_REVIEW, revision_hash=revision_c)
        self.assertEqual(flow.original_revision_hash, digest("revision-a"))
        self.assertEqual(flow.pending_revision_hash, revision_c)

    def test_candidate_identity_is_required(self):
        with self.assertRaises(ReviewError):
            ReviewLifecycle("", "source-1", "item-1", "revision-a")


if __name__ == "__main__":
    unittest.main()
