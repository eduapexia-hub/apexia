"""M5 WP-M5.2 tests: listing discovery and pagination. Stdlib only, no network.
Run: python3 -m unittest app/jobs/_tests/m5/test_discovery.py

Expected values come from the recorded fixtures by independent regexes, not from the code under test.
"""
import pathlib, re, sys, unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from discovery import discover, find_next_link, declared_total  # noqa: E402

FIX = ROOT / "app/jobs/_tests/m5/fixtures"
BANKURA = "https://bankura.gov.in/notice_category/recruitment/"
BANKURA_P2 = "https://bankura.gov.in/notice_category/recruitment/page/2/"
ALIPUR = "https://alipurduar.gov.in/notice_category/recruitment/"


def fx(name):
    return (FIX / name).read_text(encoding="utf-8", errors="replace")


P1 = fx("s3waas_bankura_recruitment.html")
P2 = fx("s3waas_bankura_recruitment_page2.html")
ALI = fx("s3waas_alipurduar_recruitment.html")


def fetcher(mapping, calls=None):
    def f(url):
        if calls is not None:
            calls.append(url)
        if url not in mapping:
            raise AssertionError(f"unexpected fetch: {url}")
        return mapping[url]
    return f


class NextLinkTests(unittest.TestCase):
    def test_bankura_page1_next_link_is_the_site_link(self):
        expected = re.search(r'<li><a href="([^"]+/page/2/)"[^>]*>&raquo;</a></li>', P1).group(1)
        self.assertEqual(find_next_link(P1, BANKURA), expected)
        self.assertEqual(expected, BANKURA_P2)

    def test_bankura_page2_has_no_next_link(self):
        self.assertIsNone(find_next_link(P2, BANKURA_P2))

    def test_alipurduar_has_no_next_link(self):
        self.assertIsNone(find_next_link(ALI, ALIPUR))

    def test_rel_next_is_followed_when_inside_pagination(self):
        page = '<nav aria-label="Pagination"><a rel="next" href="?paged=2">Older</a></nav>'
        self.assertEqual(find_next_link(page, BANKURA), BANKURA + "?paged=2")

    def test_link_outside_pagination_block_is_not_followed(self):
        page = '<footer><a href="/page/9/">&raquo;</a></footer>'
        self.assertIsNone(find_next_link(page, BANKURA))

    def test_declared_total_parsed_from_site_text(self):
        self.assertEqual(declared_total(P1), 42)
        self.assertIsNone(declared_total(ALI))


class DiscoveryTests(unittest.TestCase):
    def test_bankura_chain_reads_two_pages_and_stops_at_site_end(self):
        calls = []
        r = discover(BANKURA, fetcher({BANKURA: (200, P1), BANKURA_P2: (200, P2)}, calls))
        self.assertEqual(r["stop_reason"], "NO_NEXT_LINK")
        self.assertEqual([p["url"] for p in r["pages"]], [BANKURA, BANKURA_P2])
        self.assertEqual([p["state"] for p in r["pages"]], ["ITEMS", "EMPTY"])
        self.assertEqual(r["pages"][0]["items"], 4)
        self.assertEqual(len(r["items"]), 4)
        self.assertEqual(r["duplicates"], 0)
        self.assertEqual(calls, [BANKURA, BANKURA_P2])

    def test_declared_total_mismatch_is_reported_not_hidden(self):
        r = discover(BANKURA, fetcher({BANKURA: (200, P1), BANKURA_P2: (200, P2)}))
        self.assertEqual(r["declared_total"], 42)
        self.assertIsNotNone(r["discrepancy"])
        self.assertIn("42", r["discrepancy"])
        self.assertIn("2", r["discrepancy"])

    def test_single_page_listing_has_no_discrepancy_when_no_total_declared(self):
        r = discover(ALI, fetcher({ALI: (200, ALI)}))
        self.assertEqual(r["stop_reason"], "NO_NEXT_LINK")
        self.assertEqual(r["pages_followed"], 1)
        self.assertEqual(r["pages"][0]["state"], "EMPTY")
        self.assertEqual(r["items"], [])
        self.assertIsNone(r["discrepancy"])

    def test_loop_is_detected_and_repeated_items_are_deduplicated(self):
        # page 2 returns page 1's content, which links back to page 2: a loop.
        r = discover(BANKURA, fetcher({BANKURA: (200, P1), BANKURA_P2: (200, P1)}))
        self.assertEqual(r["stop_reason"], "LOOP")
        self.assertEqual(r["pages_followed"], 2)
        self.assertEqual(len(r["items"]), 4)
        self.assertEqual(r["duplicates"], 4)

    def test_bound_stops_discovery_and_says_so(self):
        calls = []
        r = discover(BANKURA, fetcher({BANKURA: (200, P1)}, calls), max_pages=1)
        self.assertEqual(r["stop_reason"], "BOUND")
        self.assertEqual(r["pages_followed"], 1)
        self.assertEqual(calls, [BANKURA])

    def test_fetch_error_keeps_earlier_items_and_is_not_retried(self):
        calls = []
        def f(url):
            calls.append(url)
            if url == BANKURA:
                return (200, P1)
            raise OSError("connection reset")
        r = discover(BANKURA, f)
        self.assertEqual(r["stop_reason"], "FETCH_ERROR")
        self.assertEqual(len(r["items"]), 4)
        self.assertEqual(r["pages"][-1]["state"], "FETCH_ERROR")
        self.assertEqual(calls.count(BANKURA_P2), 1)

    def test_http_error_status_is_fetch_error(self):
        r = discover(BANKURA, fetcher({BANKURA: (200, P1), BANKURA_P2: (404, "")}))
        self.assertEqual(r["stop_reason"], "FETCH_ERROR")
        self.assertEqual(r["pages"][-1]["http_status"], 404)

    def test_cross_host_next_link_is_not_followed(self):
        page = P1.replace(BANKURA_P2, "https://evil.example/notice_category/recruitment/page/2/")
        calls = []
        r = discover(BANKURA, fetcher({BANKURA: (200, page)}, calls))
        self.assertEqual(r["stop_reason"], "CROSS_HOST")
        self.assertEqual(calls, [BANKURA])

    def test_max_pages_is_capped_at_hard_limit(self):
        r = discover(ALI, fetcher({ALI: (200, ALI)}), max_pages=10**6)
        self.assertEqual(r["max_pages"], 200)


if __name__ == "__main__":
    unittest.main()
