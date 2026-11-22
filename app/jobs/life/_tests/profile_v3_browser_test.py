"""Browser checks for the profile v3 fields (law degree, enrolment date, government service).
Usage: python3 profile_v3_browser_test.py http://127.0.0.1:8790
Each check prints PASS/FAIL; exit code 1 on any failure."""
import json, sys
from playwright.sync_api import sync_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8790").rstrip("/")
fails = []

def check(name, cond, detail=""):
    print(("PASS " if cond else "FAIL ") + name + (f" :: {detail}" if detail and not cond else ""))
    if not cond:
        fails.append(name)

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(accept_downloads=True)
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(f"{BASE}/jobs/life/profile/")
    page.wait_for_selector("#profile-form")
    check("form has law_degree select", page.locator('select[name="law_degree"]').count() == 1)
    check("form has bar_enrolment_date input", page.locator('input[name="bar_enrolment_date"]').count() == 1)
    check("form has govt_service_years input", page.locator('input[name="govt_service_years"]').count() == 1)

    page.fill('input[name="dob"]', "1990-01-01")
    page.select_option('select[name="domicile"]', "wb")
    page.select_option('select[name="category"]', "general")
    page.select_option('select[name="law_degree"]', "true")
    page.fill('input[name="bar_enrolment_date"]', "2024-06-01")
    page.fill('input[name="govt_service_years"]', "3")
    page.click('#profile-form button[type="submit"]')
    page.wait_for_timeout(300)
    stored = json.loads(page.evaluate("localStorage.getItem('apexia.life.profile.v1')") or "null")
    check("saved profile has law_degree true", stored and stored.get("law_degree") is True, str(stored))
    check("saved profile has enrolment date", stored and stored.get("bar_enrolment_date") == "2024-06-01")
    check("saved profile has govt years 3", stored and stored.get("govt_service_years") == 3)
    check("schema_version is 3", stored and stored.get("schema_version") == 3)

    page.reload(); page.wait_for_selector("#profile-form")
    check("values survive reload (law_degree)", page.input_value('select[name="law_degree"]') == "true")
    check("values survive reload (enrolment)", page.input_value('input[name="bar_enrolment_date"]') == "2024-06-01")
    check("values survive reload (govt years)", page.input_value('input[name="govt_service_years"]') == "3")

    page.fill('input[name="govt_service_years"]', "61")
    page.click('#profile-form button[type="submit"]')
    page.wait_for_timeout(300)
    msgs = page.locator("#io-messages").inner_text()
    check("govt years 61 rejected with message", "0 to 60" in msgs, msgs)
    stored2 = json.loads(page.evaluate("localStorage.getItem('apexia.life.profile.v1')") or "null")
    check("rejected value not stored (still 3)", stored2 and stored2.get("govt_service_years") == 3)

    page.fill('input[name="govt_service_years"]', "")
    page.fill('input[name="bar_enrolment_date"]', "2024-02-30")
    page.click('#profile-form button[type="submit"]')
    page.wait_for_timeout(300)
    # The browser's date input clears an impossible date, so it must not be stored as a date.
    check("impossible date is not stored", page.input_value('input[name="bar_enrolment_date"]') in ("", None))

    page.fill('input[name="bar_enrolment_date"]', "2024-06-01")
    page.fill('input[name="govt_service_years"]', "")
    page.click('#profile-form button[type="submit"]')
    page.wait_for_timeout(300)
    stored3 = json.loads(page.evaluate("localStorage.getItem('apexia.life.profile.v1')") or "null")
    check("blank govt years saves as null", stored3 and stored3.get("govt_service_years") is None)

    with page.expect_download() as dl:
        page.click("#export-btn")
    d = dl.value
    check("export filename is v3", d.suggested_filename == "apexia-life-profile-v3.json", d.suggested_filename)
    exported = json.loads(open(d.path(), encoding="utf8").read())
    check("export contains law_degree", exported.get("law_degree") is True)

    check("no uncaught page errors", not errors, "; ".join(errors))
    b.close()

print(f"{len(fails)} failure(s)")
sys.exit(1 if fails else 0)
