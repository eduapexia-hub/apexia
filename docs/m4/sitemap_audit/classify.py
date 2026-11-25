# M4 sitemap route policy (owner-binding). Source-level classification; see README in this folder.
# Reads the 133 app entries of the pre-policy public/sitemap.xml (kept as docs/m4/sitemap_audit/pre_policy_app_urls.txt),
# writes route_classification.json (all routes, decision + reason) and app/jobs/_gen/app_sitemap_allowlist.json (INCLUDE only).
import json, re, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[3]
SITE = "https://apexiawb.pages.dev"
routes = [l.strip() for l in (ROOT/"docs/m4/sitemap_audit/pre_policy_app_urls.txt").read_text().splitlines() if l.strip()]

INCLUDE = {
 # core public pages (static, substantive)
 "/": "Homepage: canonical entry, public, static content.",
 "/about": "Public static information page.",
 "/privacy": "Public static policy page.",
 "/terms": "Public static terms page.",
 "/disclaimer": "Public static disclaimer page.",
 "/refund": "Public policy page; states current no-payment status.",
 # exams: index plus the two fully modelled exams only
 "/exams": "Exam index: links the two fully modelled exams.",
 "/exams/wb-police-constable": "Fully modelled exam (lib/exams.ts full model).",
 "/exams/wbpsc-clerkship": "Fully modelled exam (lib/exams.ts full model).",
 # learn hubs that contain at least one authored lesson
 "/learn": "Learn index: lists subjects with authored lessons.",
 "/learn/bengali": "Subject hub with authored lesson (chapter 1).",
 "/learn/computer": "Subject hub with authored lesson.",
 "/learn/english": "Subject hub with authored lesson.",
 "/learn/geography": "Subject hub with authored lesson.",
 "/learn/gk-wb-special": "Subject hub with authored lessons.",
 "/learn/history": "Subject hub with authored lesson.",
 "/learn/mathematics": "Subject hub with four authored lessons.",
 "/learn/pedagogy": "Subject hub with authored lesson.",
 "/learn/polity": "Subject hub with authored lesson.",
 "/learn/reasoning": "Subject hub with three authored lessons.",
 "/learn/science": "Subject hub with authored lesson.",
 # authored lessons (16 with authored sections and practice items)
 "/learn/bengali/bengali-chapter-1/sandhi-samas-basics": "Authored lesson (10 sections, 24 practice items).",
 "/learn/computer/computer-fundamentals/computer-fundamentals": "Authored lesson (6 sections, 16 practice items).",
 "/learn/english/grammar-basics/tenses-made-easy": "Authored lesson (10 sections, 30 practice items).",
 "/learn/geography/rivers-climate/rivers-india-wb": "Authored lesson (10 sections, 24 practice items).",
 "/learn/gk-wb-special/wb-introduction/wb-at-a-glance": "Authored lesson (free).",
 "/learn/history/modern-india-freedom-struggle/modern-india-timeline": "Authored lesson (10 sections, 27 practice items).",
 "/learn/mathematics/percentage/percentage-basics": "Authored lesson (4 sections, 10 practice items).",
 "/learn/mathematics/profit-loss/profit-loss-basics": "Authored lesson (10 sections, 24 practice items).",
 "/learn/mathematics/ratio-proportion/ratio-basics": "Authored lesson (10 sections, 24 practice items).",
 "/learn/mathematics/time-work/time-work-basics": "Authored lesson (9 sections, 24 practice items).",
 "/learn/pedagogy/child-development/child-development-basics": "Authored lesson, retained after content review of lib/lessons.ts: growth vs development, Piaget stages with correct age bands, teaching maxims, RTE provisions; matches its title. 3 sections, 8 practice items. Rendered check BLOCKED BY ENVIRONMENT. Content-improvement candidate: vague RTE sentence ('no detention policy context').",
 "/learn/polity/constitution-basics/constitution-basics": "Authored lesson (10 sections, 26 practice items).",
 "/learn/reasoning/blood-relation/blood-relation-basics": "Authored lesson (9 sections, 24 practice items).",
 "/learn/reasoning/coding-decoding/coding-basics": "Authored lesson (9 sections, 24 practice items).",
 "/learn/reasoning/number-series/number-series-basics": "Authored lesson (10 practice items; sections per parser: 3).",
 "/learn/science/biology-human-body/human-body-basics": "Authored lesson (9 sections, 24 practice items).",
 # free mock tests with real questions
 "/tests/wb-police-free-mock-1": "Free mock test with authored questions (lib/tests.ts).",
 "/tests/wb-police-free-mock-2": "Free mock test with authored questions (lib/tests.ts).",
 "/tests/clerkship-free-mock-1": "Free mock test with authored questions (lib/tests.ts).",
 # static tools/reference with substantive content and no backend dependency
 "/formulas": "Static reference content (about 6.6 KB, no data dependency).",
 "/interview": "Static content (about 8.5 KB, no data dependency).",
 "/eligibility": "Public calculator using static age rules (lib/ageRules.ts); empty state before input is normal tool behaviour.",
 "/resources": "Static resource links (about 5.7 KB); DbPublic section is optional extra.",
}

def reason(r):
    if r in INCLUDE: return INCLUDE[r]
    if r in ("/login",): return "EXCLUDE: authentication page (owner policy)."
    if r in ("/dashboard",): return "EXCLUDE: authenticated area (owner policy)."
    if r in ("/notifications",): return "EXCLUDE: authenticated area (owner policy)."
    if r in ("/onboarding",): return "EXCLUDE: onboarding flow (owner policy)."
    if r == "/admin": return "EXCLUDE: admin (owner policy; also disallowed by robots.txt)."
    if r.endswith("/coming-soon"): return "EXCLUDE: coming-soon placeholder (soon() helper in lib/lessons.ts)."
    if r == "/learn/economy": return "EXCLUDE: subject hub whose four lessons are all coming-soon placeholders."
    if r.startswith("/exams/") and r != "/exams/live":
        return "EXCLUDE: generated exam stub with shared syllabus and 'being built' text (placeholder)."
    if r == "/exams/live": return "EXCLUDE: depends on admin-published live exam data; no verified public content in source."
    if r == "/current-affairs": return "EXCLUDE: all items are labelled '[Format Sample]'; no verified published items."
    if r == "/pyq": return "EXCLUDE: every paper archive is 'in preparation' (placeholder)."
    if r == "/calendar": return "EXCLUDE: events appear only when Admin publishes them; placeholder empty state."
    if r == "/contact": return "EXCLUDE: visible placeholder ('Official email will be published here at launch')."
    if r == "/daily": return "EXCLUDE: features listed as 'coming with' later steps; live board dependency."
    if r == "/daily-quiz": return "EXCLUDE: practice engine fetching question bank at runtime; not verifiable as public substantive from source (render blocked)."
    if r == "/practice": return "EXCLUDE: practice engine fetching question bank at runtime; not verifiable from source (render blocked)."
    if r == "/tests": return "EXCLUDE: hub lists features marked 'coming soon' and 'coming in next steps' (placeholder-heavy)."
    if r == "/tests/live": return "EXCLUDE: admin-published tests; page says tests 'may be unpublished or still being built'."
    if r in ("/tests/auto", "/tests/exam", "/tests/series"): return "EXCLUDE: query-driven utility engine (testfactory), not a canonical public page."
    if r.startswith("/learn/"): return "EXCLUDE: placeholder or unclassified learn route."
    return "EXCLUDE: not in the eligible list (unclassified)."

rows = []
for r in routes:
    dec = "INCLUDE" if r in INCLUDE else "EXCLUDE"
    rows.append({"route": r, "url": SITE + r if r != "/" else SITE + "/", "decision": dec, "reason": reason(r)})

assert len(set(routes)) == len(routes), "duplicate pre-policy route"
assert len({r["route"] for r in rows}) == len(rows) == 133, "each source route must be classified exactly once"
assert all(r["reason"] for r in rows), "every decision needs a reason"
missing = [r for r in INCLUDE if r not in routes]
if missing: sys.exit(f"include list names routes not in pre-policy sitemap: {missing}")

out = ROOT/"docs/m4/sitemap_audit"
(out/"route_classification.json").write_text(json.dumps({"policy": "owner-binding M4 sitemap route policy", "method": "source-level; rendered HTML not obtained (next build killed by memory limit)", "pre_policy_app_entries": len(routes), "include": sum(r["decision"]=="INCLUDE" for r in rows), "exclude": sum(r["decision"]=="EXCLUDE" for r in rows), "routes": rows}, indent=2)+"\n")
allow = [SITE + ("/" if r == "/" else r) for r in routes if r in INCLUDE]
allow = [a if a.endswith("/") or a == SITE else a for a in allow]
(ROOT/"app/jobs/_gen/app_sitemap_allowlist.json").write_text(json.dumps({"description": "Eligible non-Jobs sitemap URLs (M4 owner route policy). Generated from docs/m4/sitemap_audit/route_classification.json.", "urls": sorted(set(allow))}, indent=2)+"\n")
print("routes", len(routes), "include", len(allow), "exclude", len(routes)-len(allow))
