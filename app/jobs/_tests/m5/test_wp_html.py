"""Synthetic, offline tests for the WordPress HTML fallback page reader."""
import pathlib, sys, unittest
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from wp_html import read_listing, build_stage1_cards
from contract import verify_stage1, build_stage2

FIX = pathlib.Path(__file__).with_name("fixtures")
LISTING = "https://example.gov.in/notices/"
class ArticlePageTests(unittest.TestCase):
    def test_article_titles_permalinks_and_all_relative_attachments(self):
        html = (FIX / "wp_html_articles.html").read_text(encoding="utf-8")
        r = read_listing(html, LISTING)
        self.assertEqual(r["state"], "ITEMS")
        self.assertTrue(r["pagination_complete"])
        self.assertEqual([x["title"] for x in r["items"]],
                         ["Recruitment Notice for Clerk", "Result of Written Examination"])
        self.assertEqual(r["items"][0]["source_url"], "https://example.gov.in/notices/clerk/")
        self.assertEqual([x["url"] for x in r["items"][0]["attachments"]], [
            "https://example.gov.in/wp-content/uploads/notice.pdf",
            "https://example.gov.in/files/corrigendum.docx"])
        self.assertEqual(r["items"][0]["source_fields"]["wordpress_html"]["published_times"][0]["datetime_raw"],
                         "2026-11-20")
    def test_stage1_uses_common_contract_and_does_not_promote_published_date(self):
        html = (FIX / "wp_html_articles.html").read_text(encoding="utf-8")
        r = read_listing(html, LISTING)
        cards = build_stage1_cards(r, authority_slug="example", host="example.gov.in",
                                   capture={"body_sha256": "a" * 64, "http_status": 200})
        self.assertEqual(len(cards), 2)
        self.assertTrue(verify_stage1(cards[0]))
        self.assertIsNone(cards[0]["dates"]["start_label_raw"])
        self.assertIsNone(cards[0]["dates"]["end_label_raw"])
        self.assertEqual(build_stage2(cards[0])["kind"], "application")
    def test_profile_can_target_non_article_card_containers(self):
        html = '<div class="notice-card"><h3 class="card-title">Notice inviting applications</h3><p class="summary">Details</p><a href="/docs/notice.pdf">PDF</a></div><nav class="pagination"><span>1</span></nav>'
        r = read_listing(html, LISTING, item_tag="", item_classes=("notice-card",),
                         title_classes=("card-title",), excerpt_classes=("summary",))
        self.assertEqual(r["state"], "ITEMS")
        self.assertEqual(r["items"][0]["description"], "Details")
        self.assertEqual(r["items"][0]["attachments"][0]["url"], "https://example.gov.in/docs/notice.pdf")
    def test_next_page_makes_single_page_result_partial(self):
        html = '<article><h2 class="entry-title">Notice</h2></article><nav class="pagination"><a href="/page/2/">Next »</a></nav>'
        r = read_listing(html, LISTING)
        self.assertEqual(r["state"], "PARTIAL")
        self.assertEqual(r["next_url"], "https://example.gov.in/page/2/")
        self.assertFalse(r["pagination_complete"])
        self.assertEqual(build_stage1_cards(r, authority_slug="x", host="example.gov.in", capture={}), [])
    def test_cross_origin_next_is_rejected(self):
        html = '<article><h2>Notice</h2></article><a rel="next" href="https://evil.example/page/2/">Next</a>'
        r = read_listing(html, LISTING)
        self.assertEqual(r["state"], "PARTIAL")
        self.assertFalse(r["pagination_complete"])
        self.assertIsNone(r["next_url"])
        self.assertEqual(len(r["items"]), 1)
        self.assertIn("leaves the listing origin", r["reason"])
    def test_titleless_item_makes_page_partial_even_when_other_items_parse(self):
        html = '<article><h2>Readable Notice</h2></article><article><p>Unlabelled content</p></article><nav class="pagination"><span>1</span></nav>'
        r = read_listing(html, LISTING)
        self.assertEqual(len(r["items"]), 1)
        self.assertEqual(len(r["row_errors"]), 1)
        self.assertEqual(r["state"], "PARTIAL")
        self.assertFalse(r["pagination_complete"])
        self.assertEqual(build_stage1_cards(r, authority_slug="x", host="example.gov.in", capture={}), [])

    def test_unknown_is_not_empty(self):
        r = read_listing("<html><body><main><p>Site maintenance</p></main></body></html>", LISTING)
        self.assertEqual(r["state"], "UNRECOGNISED")
    def test_only_explicit_marker_is_empty(self):
        html = (FIX / "wp_html_empty.html").read_text(encoding="utf-8")
        r = read_listing(html, LISTING)
        self.assertEqual(r["state"], "EMPTY")
        self.assertEqual(r["items"], [])
    def test_duplicate_detail_title_pair_counted(self):
        html = '<article><h2><a href="/notice/a/">Same Notice</a></h2></article><article><h2><a href="/notice/a/">Same Notice</a></h2></article><nav class="pagination"></nav>'
        r = read_listing(html, LISTING)
        self.assertEqual(r["duplicates"], 1)
        self.assertEqual(len(r["items"]), 1)

if __name__ == "__main__": unittest.main(verbosity=2)
