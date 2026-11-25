"""M3 completion — browser checks for the month calendar, syllabus hook and candidate-data privacy.

Run:  python3 app/jobs/life/_tests/m3_completion_browser_test.py http://127.0.0.1:8790
Uses a fixed clock (window.__APEXIA_NOW__) so results do not depend on the real date.
Privacy: every network request made during the session is recorded; none may carry the candidate's
date of birth, district or name, and no request may be a POST.
"""
import json, sys
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8790").rstrip("/")
ORIGIN = urlparse(BASE).netloc
NOW = "2026-11-19T06:00:00Z"  # 11:30 IST on 19 Nov 2026
DOB = "1995-03-02"
DISTRICT = "Kolkata"
results = []
def check(name, cond, detail=""):
    results.append((name, bool(cond)))
    print(("PASS " if cond else "FAIL ") + name + ("" if cond else f"  [{detail}]"))

PROFILE = {"schema": "apexia.life.profile", "schema_version": 4, "updated_at": "2026-11-19T00:00:00.000Z",
           "dob": DOB, "domicile": "wb", "category": "general", "highest_qualification": "graduate",
           "graduation_percent": None, "masters_percent": None, "has_masters": None, "pursuing_post_graduate": None,
           "pg_subject": "", "has_bed": None, "has_baed_or_bsced": None, "gender": "female", "district": DISTRICT,
           "ex_serviceman": False, "ph_pwd": False, "law_degree": None, "bar_enrolment_date": None,
           "govt_service_years": None, "bengali_ability": True, "nepali_mother_tongue": False, "exam_attempts": {},
           "preferences": [], "milestones": {"wbcs": {"applied_on": "2026-11-20", "admit_card_on": None, "exam_on": None, "result_on": None}}}

def main():
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(viewport={"width": 390, "height": 844}, service_workers="block")
        ctx.add_init_script(f"window.__APEXIA_NOW__ = '{NOW}';")
        page = ctx.new_page()
        requests, errors = [], []
        page.on("request", lambda r: requests.append((r.method, r.url, r.post_data or "")))
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)

        # Seed a profile as the candidate would have saved it (localStorage only; no server write).
        page.goto(f"{BASE}/jobs/life/", wait_until="domcontentloaded")
        page.evaluate("(p) => localStorage.setItem('apexia.life.profile.v1', JSON.stringify(p))", PROFILE)

        # --- calendar: month grid, navigation, today marker, personal entry, official detail
        page.goto(f"{BASE}/jobs/life/calendar/", wait_until="networkidle")
        page.wait_for_selector("table.life-grid")
        title = page.inner_text(".life-cal-title")
        check("calendar: opens on the clock's month (November 2026)", title.strip() == "November 2026", title)
        check("calendar: previous month is disabled at the start of the 12-month view",
              page.is_disabled("button:has-text('Previous month')"))
        check("calendar: today is marked with aria-current=date (exactly one cell)", page.locator("td[aria-current='date']").count() == 1)
        page.locator("button[aria-label^='2026-11-20:']").click()
        detail = page.inner_text("#cal-day")
        check("calendar: personal application on 2026-11-20 is shown as a personal entry",
              "you applied" in detail and "Your own entry" in detail, detail[:200])
        page.click("button:has-text('Next month')")
        check("calendar: next month navigates to December 2026", page.inner_text(".life-cal-title").strip() == "December 2026")
        page.locator("button[aria-label^='2026-12-03:']").click()
        detail = page.inner_text("#cal-day")
        check("calendar: published 2026-12-03 is listed with an official source", "Official source" in detail and "2026-12-03" in detail, detail[:200])
        for _ in range(20):
            if page.is_disabled("button:has-text('Next month')"):
                break
            page.click("button:has-text('Next month')")
        check("calendar: last visible month is October 2027", page.inner_text(".life-cal-title").strip() == "October 2027", page.inner_text(".life-cal-title"))
        check("calendar: next month is disabled at the end of the 12-month view",
              page.is_disabled("button:has-text('Next month')"))
        check("calendar: list of published dates still present (existing contract)", "2026-12-03" in page.inner_text("#cal-body"))

        # --- syllabus hook on an exam page
        page.goto(f"{BASE}/jobs/life/exam/clerkship/", wait_until="networkidle")
        sec = page.inner_text("#prep-h") if page.locator("#prep-h").count() else ""
        body = page.inner_text("section[aria-labelledby='prep-h']")
        check("syllabus: Stages heading and recorded stage text are shown", "Stages" in body and "Part-I" in body, body[:200])
        check("syllabus: Subjects heading and recorded subject text are shown", "Subjects" in body and "English" in body)
        check("syllabus: honest topic empty state (no invented topics)", "No topic-level syllabus is published" in body)
        check("syllabus: canonical identity shown", "clerkship" in page.inner_text("section[aria-labelledby='prep-h']"))

        # --- privacy: navigate the whole candidate flow and inspect every request
        page.goto(f"{BASE}/jobs/life/", wait_until="networkidle")
        page.goto(f"{BASE}/jobs/life/profile/", wait_until="networkidle")
        page.goto(f"{BASE}/jobs/life/exam/wbcs/", wait_until="networkidle")
        page.goto(f"{BASE}/jobs/life/calendar/", wait_until="networkidle")
        blob = " ".join(u + " " + d for _, u, d in requests)
        posts = [m for m, _, _ in requests if m != "GET"]
        check("privacy: no POST or other write request during the candidate flow", not posts, str(posts[:3]))
        check("privacy: no request leaves the origin", all(urlparse(u).netloc in (ORIGIN, "") for _, u, _ in requests),
              str({urlparse(u).netloc for _, u, _ in requests}))
        check("privacy: date of birth does not appear in any request", DOB not in blob)
        check("privacy: district does not appear in any request", DISTRICT not in blob)
        check("privacy: no console errors", not errors, str(errors[:3]))
        b.close()

    failed = [n for n, ok in results if not ok]
    print(f"\n{len(results) - len(failed)}/{len(results)} checks passed")
    sys.exit(1 if failed else 0)

if __name__ == "__main__":
    main()
