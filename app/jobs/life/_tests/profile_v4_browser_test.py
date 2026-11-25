"""Browser checks for profile v4 and cycle-aware exam pages (Bengali, Nepali exemption, attempts,
Food SI historical cycle and court record, Judicial window not verified). Local, no network beyond the app.
Usage: python3 profile_v4_browser_test.py http://127.0.0.1:8790"""
import json, sys
from playwright.sync_api import sync_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8790").rstrip("/")
fails = []
def check(name, cond, detail=""):
    print(("PASS " if cond else "FAIL ") + name + (f" :: {detail}" if detail and not cond else ""))
    if not cond: fails.append(name)

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(accept_downloads=True); page = ctx.new_page()
    errors = []; page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(f"{BASE}/jobs/life/profile/"); page.wait_for_selector("#profile-form")
    for n in ["bengali_ability", "nepali_mother_tongue", "attempts_judicial"]:
        check(f"form has {n}", page.locator(f'[name="{n}"]').count() == 1)
    page.fill('input[name="dob"]', "1990-01-01")
    page.select_option('select[name="category"]', "general")
    page.select_option('select[name="bengali_ability"]', "false")
    page.select_option('select[name="nepali_mother_tongue"]', "true")
    page.fill('input[name="attempts_judicial"]', "2")
    page.click('#profile-form button[type="submit"]'); page.wait_for_timeout(300)
    s = json.loads(page.evaluate("localStorage.getItem('apexia.life.profile.v1')") or "null")
    check("stored: nepali exemption true, bengali false", s and s.get("nepali_mother_tongue") is True and s.get("bengali_ability") is False, str(s))
    check("stored: judicial attempts 2 under exam_attempts", s and s.get("exam_attempts", {}).get("judicial-service") == 2, str(s and s.get("exam_attempts")))
    check("stored: schema v4", s and s.get("schema_version") == 4)

    # another exam's attempts must survive a form save
    page.evaluate("""() => { const p = JSON.parse(localStorage.getItem('apexia.life.profile.v1'));
       p.exam_attempts = {'judicial-service': 2, 'wbcs': 1}; localStorage.setItem('apexia.life.profile.v1', JSON.stringify(p)); }""")
    page.reload(); page.wait_for_selector("#profile-form")
    page.fill('input[name="attempts_judicial"]', "3")
    page.click('#profile-form button[type="submit"]'); page.wait_for_timeout(300)
    s2 = json.loads(page.evaluate("localStorage.getItem('apexia.life.profile.v1')") or "null")
    check("saving keeps other exams' attempts (wbcs 1 preserved)", s2 and s2["exam_attempts"].get("wbcs") == 1 and s2["exam_attempts"].get("judicial-service") == 3, str(s2 and s2.get("exam_attempts")))
    page.fill('input[name="attempts_judicial"]', "")
    page.click('#profile-form button[type="submit"]'); page.wait_for_timeout(300)
    s3 = json.loads(page.evaluate("localStorage.getItem('apexia.life.profile.v1')") or "null")
    check("clearing the judicial field removes only that entry", s3 and "judicial-service" not in s3["exam_attempts"] and s3["exam_attempts"].get("wbcs") == 1, str(s3 and s3.get("exam_attempts")))

    # Food SI: historical cycle and court record shown, no open window
    page.goto(f"{BASE}/jobs/life/exam/food-si/"); page.wait_for_selector("#your-verdict")
    verdict = page.inner_text("#your-verdict")
    check("food-si: recruitment cycle stated (closed, not an application today)", "Closed recruitment cycle" in verdict and "not an application today" in verdict, verdict[:300])
    check("food-si: court order recorded with its case number", "WPA 9071/2024" in verdict, verdict[:300])
    check("food-si: court status stated as not established", "NOT ESTABLISHED" in verdict, verdict[:300])
    check("food-si: no statement that the stay is active or lifted", "stay is active" not in verdict.lower() and "stay has been lifted" not in verdict.lower())
    check("food-si: Apply shows the closed window, not open", "Applications closed on 2023-09-20" in page.inner_text("#journey"))

    # Judicial: rules recorded, window not verified
    page.goto(f"{BASE}/jobs/life/exam/judicial-service/"); page.wait_for_selector("#your-verdict")
    jv = page.inner_text("#your-verdict")
    check("judicial: cycle shows window not verified", "application window not verified" in jv.lower() or "Advertisement rules recorded" in jv, jv[:300])

    # Clerkship: criteria unconfirmed, not a determination
    page.goto(f"{BASE}/jobs/life/exam/clerkship/"); page.wait_for_selector("#your-verdict")
    cv = page.inner_text("#your-verdict")
    check("clerkship: shows indicative advertisement caveat via unconfirmed criteria", "not confirmed" in cv.lower(), cv[:300])
    check("no uncaught page errors", not errors, "; ".join(errors))
    b.close()
print(f"{len(fails)} failure(s)")
sys.exit(1 if fails else 0)
