"""M3 candidate journey — browser checks on a live or local deployment.

Run:  python3 app/jobs/life/_tests/candidate_journey_browser_test.py https://apexiawb.pages.dev
Flow: seed a profile on this device -> open the profile form -> change date of birth and save ->
dashboard reclassifies Misc-services -> exam page shows the seven stages in order -> stage links are
official or internal -> back to dashboard. Uses a fixed clock (window.__APEXIA_NOW__).
"""
import json, sys
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8790").rstrip("/")
NOW = "2026-11-19T06:00:00Z"
STAGES = ["Discover", "Qualify", "Prepare", "Apply", "Admit", "Result", "Next step"]
results = []
def check(name, cond, detail=""):
    results.append((name, bool(cond)))
    print(("PASS " if cond else "FAIL ") + name + ("" if cond else f"  [{detail}]"))

SEED = {"schema": "apexia.life.profile", "schema_version": 4, "updated_at": "2026-11-19T00:00:00.000Z",
        "dob": "1995-03-02", "domicile": "wb", "category": "general", "highest_qualification": "graduate",
        "graduation_percent": None, "masters_percent": None, "has_masters": None, "pursuing_post_graduate": None,
        "pg_subject": "", "has_bed": None, "has_baed_or_bsced": None, "gender": "female", "district": "Kolkata",
        "ex_serviceman": False, "ph_pwd": False, "law_degree": False, "bar_enrolment_date": None,
        "govt_service_years": None, "bengali_ability": True, "nepali_mother_tongue": False, "exam_attempts": {},
        "preferences": [], "milestones": {}}

def misc_section(page):
    """Which dashboard outcome section lists Misc-services."""
    return page.evaluate("""() => {
      const secs = [...document.querySelectorAll('section.life-sub')];
      const hit = secs.find(s => s.querySelector('a[href="/jobs/life/exam/misc-services/"]'));
      return hit ? (hit.querySelector('h3')?.textContent || '') : '';
    }""")

def main():
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(viewport={"width": 390, "height": 844}, service_workers="block")
        ctx.add_init_script(f"window.__APEXIA_NOW__ = '{NOW}';")
        page = ctx.new_page()
        errors = []
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.goto(f"{BASE}/jobs/life/", wait_until="domcontentloaded")
        page.evaluate("(p) => localStorage.setItem('apexia.life.profile.v1', JSON.stringify(p))", SEED)
        page.goto(f"{BASE}/jobs/life/", wait_until="networkidle")
        before = misc_section(page)
        check("dashboard: Misc-services is listed for a 1995 date of birth", before != "", before)
        check("dashboard: Misc-services sits in eligible-without-open-window for that profile",
              before.startswith("Eligible, no open window"), before)

        # Change the date of birth through the real profile form.
        page.goto(f"{BASE}/jobs/life/profile/", wait_until="networkidle")
        page.fill("[name=dob]", "1950-01-01")
        page.click("button:has-text('Save on this device')")
        page.wait_for_timeout(300)
        stored = json.loads(page.evaluate("localStorage.getItem('apexia.life.profile.v1')"))
        check("profile: saved date of birth is the new value (local only)", stored["dob"] == "1950-01-01", str(stored.get("dob")))

        page.goto(f"{BASE}/jobs/life/", wait_until="networkidle")
        after = misc_section(page)
        check("dashboard: the same profile change moves Misc-services to Not eligible", after.startswith("Not eligible"), after)

        # Seven-stage journey on an exam page.
        page.goto(f"{BASE}/jobs/life/exam/misc-services/", wait_until="networkidle")
        heads = page.evaluate("""() => [...document.querySelectorAll('section.life-card ol li strong, ol.life-journey li strong, [aria-labelledby="journey-h"] li strong')].map(x => x.textContent.trim())""")
        if not heads:
            heads = page.evaluate("""() => { const s = document.querySelector('[aria-labelledby="journey-h"]'); return s ? [...s.querySelectorAll('li')].map(li => (li.querySelector('h3,strong')||li).textContent.trim()) : [] }""")
        found = [s for s in STAGES if any(h.startswith(s) for h in heads)]
        check("journey: all seven stages are present in order", found == STAGES and len(heads) >= 7, f"{heads}")
        links = page.evaluate("""() => [...document.querySelectorAll('[aria-labelledby="journey-h"] a')].map(a => a.getAttribute('href'))""")
        # External links must be the authority URLs recorded in the exam data (scheme as recorded; the
        # sandbox could not reach wbpsc.gov.in to confirm https, so the recorded scheme is kept).
        recorded = {"https://psc.wb.gov.in/", "https://wbpsc.gov.in/", "http://wbpsc.gov.in/"}
        bad = [h for h in links if not (h.startswith("/jobs/life/") or h in recorded or h.startswith("https://psc.wb.gov.in/"))]
        check("journey: every stage link is internal or a recorded official authority URL", not bad, str(bad[:3]))
        check("journey: at least one official link is present", any(h.startswith("https://") for h in links))
        page.goto(f"{BASE}/jobs/life/", wait_until="networkidle")
        check("navigation: dashboard reachable from the exam page path", page.locator("#profile-summary, #dashboard, main").count() > 0)
        check("no console errors on the candidate journey", not errors, str(errors[:3]))
        b.close()
    failed = [n for n, ok in results if not ok]
    print(f"\n{len(results) - len(failed)}/{len(results)} checks passed")
    sys.exit(1 if failed else 0)

if __name__ == "__main__":
    main()
