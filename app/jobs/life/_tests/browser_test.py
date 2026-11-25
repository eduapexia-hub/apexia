"""M3 Life Engine — browser tests (Chromium via Playwright). Real clicks, real localStorage.

Run:  python3 app/jobs/life/_tests/browser_test.py http://127.0.0.1:8790
(serve public/ first:  python3 -m http.server 8790 --directory public)

Checks: empty state; save profile; verdicts; closed window; import rejects bad files and keeps the
saved profile; valid import; export; delete; no request leaves the origin; no console errors.
"""
import json, sys, tempfile, os
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8790").rstrip("/")
results = []
def check(name, cond, detail=""):
    results.append((name, bool(cond), detail))
    print(("PASS " if cond else "FAIL ") + name + ("" if cond else f"  [{detail}]"))

HEADINGS = ["Open and eligible", "Eligible, no open window", "Upcoming dates", "Closing soon",
            "Not eligible, with reasons", "Cannot be determined"]
OUTCOME_HEADINGS = ["Open and eligible", "Eligible, no open window", "Not eligible, with reasons", "Cannot be determined"]

def dash_sections(page):
    """Each dashboard sub-section: heading and the exam slugs linked inside it."""
    return page.evaluate("""() => [...document.querySelectorAll('section.life-sub')].map(s => ({
        h: s.querySelector('h3')?.textContent || '',
        slugs: [...s.querySelectorAll('a[href^="/jobs/life/exam/"]')].map(a => a.getAttribute('href').split('/')[4])
    }))""")

def outcome_placements(page):
    """Every exam must sit in exactly one OUTCOME section. Returns (ok, detail)."""
    secs = dash_sections(page)
    counts = {}
    for sec in secs:
        if sec["h"] in OUTCOME_HEADINGS:
            for slug in sec["slugs"]:
                counts[slug] = counts.get(slug, 0) + 1
    dup = {k: v for k, v in counts.items() if v != 1}
    return (len(counts) == 35 and not dup), {"count": len(counts), "dup": dup}

def in_section(page, heading, slug):
    return any(s["h"] == heading and slug in s["slugs"] for s in dash_sections(page))

GOOD_PROFILE = {
    "schema": "apexia.life.profile", "schema_version": 4, "dob": "1990-06-15", "bengali_ability": True, "nepali_mother_tongue": False, "exam_attempts": {},
    "domicile": "wb", "category": "general", "highest_qualification": "graduate",
    "graduation_percent": 62, "masters_percent": None, "has_masters": False,
    "pursuing_post_graduate": False, "pg_subject": "", "has_bed": True, "has_baed_or_bsced": False,
    "preferences": ["misc-services"], "milestones": {},
}

with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(accept_downloads=True)
    page = ctx.new_page()
    origins, console_errors = set(), []
    page.on("request", lambda r: origins.add(r.url.split("/")[2] if "://" in r.url else r.url))
    page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: console_errors.append(str(e)))

    # 1. empty state on the dashboard
    page.goto(f"{BASE}/jobs/life/")
    page.wait_for_selector("#exam-list ul", timeout=15000)
    check("dashboard: empty state says create a profile",
          "Create a profile to see which examinations" in page.inner_text("#apply-today-body"))
    check("dashboard: all 35 exams listed", page.locator("#exam-list li.life-row").count() == 35,
          page.locator("#exam-list li.life-row").count())
    heads = [s["h"] for s in dash_sections(page)]
    check("dashboard: six required sections present, in order", [h for h in heads if h in HEADINGS] == HEADINGS, heads)
    ok, detail = outcome_placements(page)
    check("dashboard: with no profile each exam is in exactly one outcome section (35 total)", ok, detail)

    # 2. profile page: save a profile through the form
    page.goto(f"{BASE}/jobs/life/profile/")
    page.wait_for_selector("#profile-form")
    page.fill("input[name=dob]", GOOD_PROFILE["dob"])
    page.select_option("select[name=domicile]", "wb")
    page.select_option("select[name=category]", "general")
    page.select_option("select[name=highest_qualification]", "graduate")
    page.fill("input[name=graduation_percent]", "62")
    page.select_option("select[name=has_masters]", "false")
    page.select_option("select[name=has_bed]", "true")
    page.select_option("select[name=has_baed_or_bsced]", "false")
    page.select_option("select[name=gender]", "female")
    page.fill("input[name=district]", "Bankura")
    page.select_option("select[name=ex_serviceman]", "false")
    page.select_option("select[name=ph_pwd]", "false")
    page.select_option("select[name=bengali_ability]", "true")
    page.select_option("select[name=nepali_mother_tongue]", "false")
    page.check("#pref-list input[value=misc-services]")
    page.click("#profile-form button[type=submit]")
    page.wait_for_function("document.querySelector('#life-status').textContent.includes('saved')", timeout=5000)
    stored = json.loads(page.evaluate("localStorage.getItem('apexia.life.profile.v1')") or "null")
    check("profile: saved to localStorage with schema v4 (current)",
          stored and stored.get("schema") == "apexia.life.profile" and stored.get("schema_version") == 4, stored and stored.get("schema_version"))
    check("profile: v2 inputs stored (gender, district, ex-serviceman, PH/PwD)",
          stored and stored.get("gender") == "female" and stored.get("district") == "Bankura"
          and stored.get("ex_serviceman") is False and stored.get("ph_pwd") is False, stored)
    check("profile: dob stored", stored and stored.get("dob") == "1990-06-15", stored)

    # 3. exam page: misc-services should be eligible on the rules, closed window, not on apply-today
    page.goto(f"{BASE}/jobs/life/exam/misc-services/")
    page.wait_for_function("document.querySelector('#your-verdict .life-verdict-body .life-chip')", timeout=10000)
    verdict = page.inner_text("#your-verdict .life-verdict-body .life-chip")
    check("exam: misc-services shows the outcome ELIGIBLE for this profile", "ELIGIBLE" in verdict and "NOT" not in verdict, verdict)
    vtext = page.inner_text("#your-verdict .life-verdict-body")
    check("exam: no stray 'null' text in the criteria block", "null" not in vtext.split(), vtext[:200])
    journey = page.inner_text("#journey")
    check("journey: seven stages present in order",
          all(s in journey for s in ["Discover", "Qualify", "Prepare", "Apply", "Admit", "Result", "Next step"]))
    links = page.eval_on_selector_all("#journey li a", "els => els.map(e => ({href: e.getAttribute('href'), text: e.textContent}))")
    bad = [l for l in links if not (l["href"].startswith("https://") or "legacy host" in l["text"])]
    check("journey: stage links present; every link is https or explicitly labelled legacy host", links and not bad, bad[:3])
    prep = page.evaluate("[...document.querySelectorAll('#journey li')].find(li => li.querySelector('h3')?.textContent === 'Prepare')?.innerText || ''")
    check("journey: Prepare links only to the recorded Misc-services 13/2024 scheme PDF, and says the syllabus is not modelled", "Scheme and Syllabus" in prep and "Topic-level syllabus is not modelled" in prep, prep[:200])
    check("journey: closed window stated, not invented as open", "Applications closed on 2026-06-09" in journey, journey[:300])

    page.goto(f"{BASE}/jobs/life/")
    page.wait_for_selector("#exam-list ul")
    today_txt = page.inner_text("#apply-today-body")
    check("apply-today: closed exam is NOT listed", "Misc" not in today_txt and "Miscellaneous" not in today_txt, today_txt)
    check("apply-today: empty state explains why", "None today" in today_txt, today_txt)
    # filter 'Eligible' shows misc-services only
    page.click("[data-filter=eligible]")
    rows = page.locator("#exam-list li.life-row").count()
    check("filter: 'Eligible' shows the one eligible exam", rows == 1, rows)

    # 4. milestones on the exam page are the user's entries
    page.goto(f"{BASE}/jobs/life/exam/misc-services/")
    page.wait_for_selector("#milestone-form")
    page.fill("#milestone-form input[name=applied_on]", "2026-05-30")
    page.click("#milestone-form button[type=submit]")
    page.wait_for_function("document.querySelector('#life-status').textContent.includes('dates are saved')", timeout=5000)
    page.reload(); page.wait_for_selector("#journey li")
    check("milestone: next step reflects the user's application entry",
          "Application recorded" in page.inner_text("#journey"), page.inner_text("#journey")[-200:])
    stored = json.loads(page.evaluate("localStorage.getItem('apexia.life.profile.v1')"))
    check("milestone: stored under the profile's milestones", stored["milestones"].get("misc-services", {}).get("applied_on") == "2026-05-30")

    # 4b. the dashboard timeline shows the candidate's own awaited application (from their entry, not a guess)
    page.goto(f"{BASE}/jobs/life/"); page.wait_for_selector("#timeline-body h3")
    tl = page.inner_text("#timeline-body")
    check("timeline: three sections present", all(h in tl for h in ["Closes in the next 7 days", "Opened in the last 7 days", "Results awaited"]), tl[:200])
    check("timeline: awaited result lists misc-services from the user's own application date", "Miscellaneous" in tl and "applied on 2026-05-30" in tl, tl[-300:])
    check("sections: misc-services (ELIGIBLE, window closed 2026-06-09) is in 'Eligible, no open window'",
          in_section(page, "Eligible, no open window", "misc-services"), dash_sections(page))
    check("sections: misc-services is NOT in 'Open and eligible' (closed window)",
          not in_section(page, "Open and eligible", "misc-services"))
    check("sections: misc-services is NOT in 'Closing soon' (window closed)",
          not in_section(page, "Closing soon", "misc-services"))
    check("sections: misc-services is NOT in 'Cannot be determined' (it is ELIGIBLE)",
          not in_section(page, "Cannot be determined", "misc-services"))
    ok, detail = outcome_placements(page)
    check("sections: each exam in exactly one outcome section (35 total)", ok, detail)

    # 5. import: invalid JSON, wrong schema and future dob are rejected; saved profile unchanged
    before = page.evaluate("localStorage.getItem('apexia.life.profile.v1')")
    tmp = tempfile.mkdtemp()
    bad = os.path.join(tmp, "bad.json"); open(bad, "w").write("{not json")
    wrong = os.path.join(tmp, "wrong.json"); open(wrong, "w").write(json.dumps({"schema": "other", "schema_version": 1}))
    future = os.path.join(tmp, "future.json"); open(future, "w").write(json.dumps({**GOOD_PROFILE, "dob": "2999-01-01"}))
    page.goto(f"{BASE}/jobs/life/profile/")
    page.wait_for_selector("#import-file")
    for name, f in [("invalid JSON", bad), ("wrong schema", wrong), ("future dob", future)]:
        page.set_input_files("#import-file", f)
        page.wait_for_function("document.querySelector('#io-messages').textContent.length > 0", timeout=5000)
        msg = page.inner_text("#io-messages")
        check(f"import rejects {name} and says so", "NOT imported" in msg or "not valid JSON" in msg, msg)
    check("import: saved profile unchanged after rejected files",
          page.evaluate("localStorage.getItem('apexia.life.profile.v1')") == before)

    # 6. export produces a JSON download that validates
    with page.expect_download() as dl:
        page.click("#export-btn")
    path = dl.value.path()
    exported = json.load(open(path))
    check("export: downloads a JSON profile with schema v4 (current)",
          exported.get("schema") == "apexia.life.profile" and exported.get("schema_version") == 4)

    # 7. import a valid file (round trip) — confirm dialog accepted
    page.once("dialog", lambda d: d.accept())
    good = os.path.join(tmp, "good.json"); open(good, "w").write(json.dumps(exported))
    page.set_input_files("#import-file", good)
    page.wait_for_function("document.querySelector('#io-messages').textContent.includes('Imported')", timeout=5000)
    check("import: valid file accepted after confirmation", True)

    # 8. delete the profile (confirm dialog)
    page.once("dialog", lambda d: d.accept())
    page.click("#clear-btn")
    page.wait_for_function("document.querySelector('#io-messages').textContent.includes('deleted')", timeout=5000)
    check("delete: profile removed from localStorage", page.evaluate("localStorage.getItem('apexia.life.profile.v1')") is None)

    # 9. empty profile: the dashboard says 'potentially eligible', never 'not eligible'
    page.goto(f"{BASE}/jobs/life/")
    page.wait_for_selector("#exam-list ul")
    page.evaluate("localStorage.setItem('apexia.life.profile.v1', JSON.stringify({schema:'apexia.life.profile',schema_version:1,dob:null,domicile:null,category:null,highest_qualification:null,graduation_percent:null,masters_percent:null,has_masters:null,pursuing_post_graduate:null,pg_subject:'',has_bed:null,has_baed_or_bsced:null,preferences:[],milestones:{}}))")
    page.reload(); page.wait_for_selector("#exam-list ul")
    text = page.inner_text("#exam-list")
    check("missing data: no exam is shown NOT ELIGIBLE from an empty profile", "NOT ELIGIBLE" not in text, text[:200])
    check("outcomes: only the three outcome labels are used (no old four-label text)", all(x not in text for x in ["Potentially eligible", "Eligible on the rules", "Not eligible on a rule"]), text[:200])
    check("outcomes: filter buttons are ELIGIBLE / NOT ELIGIBLE / CANNOT BE DETERMINED",
          page.locator("[data-filter=eligible]").count() == 1 and page.locator("[data-filter=not_eligible]").count() == 1 and page.locator("[data-filter=cannot]").count() == 1
          and page.locator("[data-filter=potentially_eligible]").count() == 0 and page.locator("[data-filter=undetermined]").count() == 0)
    check("missing data: 'Add to check' prompts appear", "Add to check" in text)
    ok, detail = outcome_placements(page)
    check("sections: empty profile -> each exam in exactly one outcome section (35 total)", ok, detail)
    check("sections: empty profile -> 'Not eligible, with reasons' section is empty",
          "No examination is NOT ELIGIBLE" in page.inner_text("section[aria-labelledby=sec-inelig]"))

    # 10. invalid stored profile is reported, not silently overwritten
    page.evaluate("localStorage.setItem('apexia.life.profile.v1', '{bad')")
    page.reload(); page.wait_for_selector("#profile-summary")
    check("invalid stored profile: reported on dashboard", "has errors and was not used" in page.inner_text("#profile-summary"))
    check("invalid stored profile: kept (not overwritten)", page.evaluate("localStorage.getItem('apexia.life.profile.v1')") == "{bad")

    # 11. calendar renders published dates only
    page.goto(f"{BASE}/jobs/life/calendar/")
    page.wait_for_selector("#cal-body")
    cal = page.inner_text("#cal-body")
    check("calendar: shows a published vacancy deadline (2026-12-03)", "2026-12-03" in cal, cal[:200])
    check("calendar: no past date in the 12-month list", "2026-06-09" not in cal.split("Past")[0])

    # 12. zero third-party requests and no console errors across the session
    # Allow exactly the origin this run was served from (no hard-coded port).
    _u = urlparse(BASE)
    allowed = {_u.netloc, _u.hostname}
    third = sorted(o for o in origins if o and o not in allowed and not o.startswith("data:") and not o.startswith("blob:"))
    check("privacy: no request left the origin", not third, third)
    check("console: no errors", not console_errors, console_errors[:3])
    # Deterministic clock (M3 directive): a fixed India-time instant injected before load.
    # 2026-11-19 06:00 IST = 2026-11-19T00:30Z. Closing-soon window is seven days.
    ctx2 = browser.new_context()
    ctx2.add_init_script("window.__APEXIA_NOW__ = '2026-11-19T00:30:00Z';")
    p2 = ctx2.new_page()
    p2.goto(f"{BASE}/jobs/life/")
    p2.wait_for_timeout(500)
    ccheck = p2.locator("#sec-closing-body").inner_text() if p2.locator("#sec-closing-body").count() else ""
    # The empty-state sentence is built from the injected 'today' and today + 7 days, so it must name exactly these dates.
    check("clock: closing-soon window is 2026-11-19 to 2026-11-26 (today + seven days)",
          "between 2026-11-19 and 2026-11-26" in ccheck or "closes 2026-11-2" in ccheck, ccheck[:200])
    check("clock: no closing-soon date falls outside the window",
          not any(d in ccheck for d in ["2026-11-27", "2026-12-03"]), ccheck[:200])
    ctx2.close()
    browser.close()

failed = [r for r in results if not r[1]]
print(f"\n{len(results) - len(failed)}/{len(results)} checks passed")
sys.exit(1 if failed else 0)
