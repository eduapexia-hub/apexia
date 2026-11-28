import pathlib
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "app/jobs/_watch"))
from b2_session44_wbsidcl_pagination_capture import build_assignment, run

class B2Session44WBSIDCLCaptureTests(unittest.TestCase):
    def test_pages_one_to_three_are_exact_same_origin_routes(self):
        assignment = build_assignment()
        self.assertEqual(assignment["id"], "M5-FA-057")
        self.assertEqual(len(assignment["routes"]), 13)
        self.assertEqual([r["url"] for r in assignment["routes"]], [
            "https://www.wbsidcl.in/index.php/others/downloads/notice-circular",
            "https://www.wbsidcl.in/index.php/others/downloads/notice-circular?start=10",
            "https://www.wbsidcl.in/index.php/others/downloads/notice-circular?start=20",
            "https://www.wbsidcl.in/index.php/others/downloads/notice-circular/169-applications-are-hereby-invited-for-the-position-of-consultant-task-force-in-the-msme-t-department-government-of-west-bengal",
            "https://www.wbsidcl.in/attachments/article/169/MSMET%20Website.pdf",
            "https://www.wbsidcl.in/index.php/others/downloads/notice-circular/150-corrigendum-on-02-03-2025",
            "https://www.wbsidcl.in/index.php/others/downloads/notice-circular/112-technical-advisor-electrical",
            "https://www.wbsidcl.in/attachments/article/112/Technical%20Advisor%20%28Electrical%29.pdf",
            "https://www.wbsidcl.in/attachments/article/150/Corrigendum%20dated%2002.04.25.pdf",
            "https://www.wbsidcl.in/index.php/recruitment",
            "https://www.wbsidcl.in/index.php/others/downloads/recruitment",
            "https://www.wbsidcl.in/index.php/recruitment/421-sb2-4098b-26-27",
            "https://www.wbsidcl.in/attachments/article/421/WBSIDCL_Advertisement_Notice_F.pdf",
        ])
        self.assertTrue(all(r["url"].startswith("https://www.wbsidcl.in/") for r in assignment["routes"]))

    def test_capture_keeps_robots_first_and_probes_disabled(self):
        class FakeRunner:
            def __init__(self, output_dir): self.calls=[]
            def capture_host(self, assignment, *, probe_wordpress=True):
                self.calls.append((assignment, probe_wordpress))
                return {"assignment_id":assignment["id"],"robots":{"http_status":404},
                        "routes":[{"route_id":r["id"],"state":"FETCHED","http_status":200} for r in assignment["routes"]],
                        "wordpress_api_index":None,"wordpress_rest_types":None}
        with tempfile.TemporaryDirectory() as directory:
            holder={}
            def factory(output_dir):
                holder["runner"]=FakeRunner(output_dir)
                return holder["runner"]
            doc=run(pathlib.Path(directory),runner_class=factory)
            self.assertIs(holder["runner"].calls[0][1],False)
            self.assertEqual(len(doc["capture"]["routes"]),13)
            self.assertEqual(doc["canonical_or_assignment_changes"],"NONE")

if __name__ == "__main__":
    unittest.main(verbosity=2)
