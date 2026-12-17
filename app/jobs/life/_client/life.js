// APEXIA · M3 Life Engine — browser behaviour. Same-origin only; no network request except
// loading /jobs/life/data/catalogue.json and /jobs/assets/life-engine.mjs. Profile lives in localStorage.
import * as E from "/jobs/assets/life-engine.mjs";

const KEY = "apexia.life.profile.v1";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
// The three outcomes the candidate sees (E.outcomeOf). Internal verdicts stay in the engine and tests.
const OUTCOME_TEXT = { "ELIGIBLE": "ELIGIBLE", "NOT ELIGIBLE": "NOT ELIGIBLE", "CANNOT BE DETERMINED": "CANNOT BE DETERMINED" };
// Filter keys (data-filter in the page) and the outcome each one shows.
const FILTER_OUTCOME = { eligible: "ELIGIBLE", not_eligible: "NOT ELIGIBLE", cannot: "CANNOT BE DETERMINED" };
const STATE_TEXT = { verified: "Verified", partial: "Partial", unknown: "Unknown", blocked: "Blocked", closed: "Closed", info: "Info", recorded: "Recorded by you" };

function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") n.className = v;
    else if (k.includes("-") || k === "for" || k === "type" || k === "href" || k === "id" || k === "name" || k === "value" || k === "datetime" || k === "rel" || k === "aria-label" || k === "aria-pressed" || k === "role" || k === "aria-labelledby" || k === "aria-live") n.setAttribute(k, String(v));
    else n[k] = v;
  }
  for (const k of kids.flat(Infinity)) if (k != null && k !== false) n.append(k instanceof Node ? k : document.createTextNode(String(k)));
  return n;
}
const status = (msg) => { const s = $("#life-status"); if (s) s.textContent = msg; };

// ---------------------------------------------------------------- storage (local only)
function loadStored() {
  let raw;
  try { raw = localStorage.getItem(KEY); } catch { return { state: "unavailable" }; }
  if (!raw) return { state: "none" };
  try {
    const parsed = JSON.parse(raw);
    const v = E.validateProfile(parsed, CAT.exams.map((e) => e.slug));
    if (!v.ok) return { state: "invalid", errors: v.errors, raw };
    return { state: "ok", profile: v.value, warnings: v.warnings };
  } catch (err) {
    return { state: "invalid", errors: ["stored profile is not valid JSON"], raw };
  }
}
function saveProfile(p) {
  const v = E.validateProfile({ ...p, updated_at: new Date().toISOString() }, CAT.exams.map((e) => e.slug));
  if (!v.ok) return { ok: false, errors: v.errors };
  try { localStorage.setItem(KEY, JSON.stringify(v.value)); } catch { return { ok: false, errors: ["This browser does not allow local storage; the profile cannot be kept."] }; }
  return { ok: true, value: v.value, warnings: v.warnings };
}

let CAT = null;
// The visitor's runtime clock. Tests inject a fixed instant through window.__APEXIA_NOW__ (set before page load).
function clockNow() { return window.__APEXIA_NOW__ ? new Date(window.__APEXIA_NOW__) : new Date(); }
const ctx = () => ({ rules: CAT.rules, windows: CAT.windows, coverage: CAT.coverage, today: E.istDate(clockNow()) });
const resultsFor = (profile) => CAT.exams.map((e) => E.evaluateExam(e, profile || E.emptyProfile(), ctx()));

// ---------------------------------------------------------------- shared renderers
function verdictChip(v) {
  const outcome = E.outcomeOf(v);
  return el("span", { class: `life-chip life-chip--${outcome === "ELIGIBLE" ? "eligible" : outcome === "NOT ELIGIBLE" ? "not-eligible" : "undetermined"}` }, OUTCOME_TEXT[outcome]);
}
function windowLine(w) {
  if (w.state === "OPEN") return `Open until ${w.close}${w.openPublished ? "" : " (opening date not published)"}`;
  if (w.state === "CLOSED") return `Closed on ${w.close}`;
  if (w.state === "UPCOMING") return `Opens ${w.open}; closes ${w.close}`;
  return "No application window published";
}
function criterionLine(c) {
  const label = { pass: "Met", fail: "Not met", missing: "Needs your entry", unknown: "Not checkable", notice: "Notice" }[c.result] || c.result;
  return el("li", { class: `life-crit life-crit--${c.result}` },
    el("strong", {}, `${label}: `), c.reason, " ",
    el("span", { class: "life-note" }, `Rule ${c.id} · ${c.verification} · `, el("a", { href: c.source?.url || "#", rel: "noopener" }, c.source?.document || "source")));
}

// ---------------------------------------------------------------- dashboard
function renderDashboard(profileState) {
  const summary = $("#profile-summary");
  const stored = profileState;
  if (stored.state === "none" || stored.state === "unavailable") {
    summary.replaceChildren(el("p", {}, stored.state === "unavailable" ? "This browser does not allow local storage. You can still browse; you cannot save a profile." : "No profile yet. Create one to see what fits you. Nothing is sent anywhere."));
  } else if (stored.state === "invalid") {
    summary.replaceChildren(el("p", { role: "alert" }, "Your saved profile has errors and was not used: ", stored.errors.join("; "), ". Fix it on the profile page or import a valid file."));
  } else {
    const p = stored.profile;
    const fields = ["dob", "domicile", "category", "highest_qualification"].filter((k) => p[k] == null).length;
    summary.replaceChildren(el("p", {}, `Saved on this device. ${fields ? `${fields} key field${fields > 1 ? "s" : ""} not stated, so some verdicts are potentially eligible.` : "Key fields are filled in."}`));
  }
  const profile = stored.state === "ok" ? stored.profile : null;
  const results = resultsFor(profile);
  renderSections(results, profile);
  renderList(results, profile);
  renderTimeline(profile);
}

// Dashboard sections. Partition and date rules live in E.dashboardSections (tested in dashboard.test.mjs).
function sourceLine(src) {
  return src?.url ? el("span", { class: "life-note" }, "Official source: ", el("a", { href: src.url, rel: "noopener" }, src.publisher ? `${src.publisher}: ${src.document || "notice"}` : src.url))
    : el("span", { class: "life-note" }, "Official source link not recorded for this window.");
}
function examLink(r) { return el("a", { href: `/jobs/life/exam/${r.slug}/` }, r.name); }
function sectionBody(id, rows, emptyText, mk) {
  const host = document.getElementById(id);
  if (!host) return;
  host.replaceChildren(rows.length
    ? el("ul", { class: "life-list" }, rows.map(mk))
    : el("p", { class: "life-note" }, emptyText));
}
function renderSections(results, profile) {
  const S = E.dashboardSections(results, ctx().today);
  // Open and eligible
  const openBody = $("#apply-today-body");
  if (!profile) openBody.replaceChildren(el("p", {}, "Create a profile to see which examinations you can apply for today."));
  else if (S.open.length) {
    openBody.replaceChildren(el("ol", { class: "life-list" }, S.open.map((r) => el("li", { class: "life-row" },
      el("div", {}, examLink(r), " ", verdictChip(r.verdict), " · closes ", r.window.close),
      el("div", { class: "life-note" }, E.justification(r)),
      el("div", {}, sourceLine(r.window.sources?.[0])),
    ))));
  } else {
    openBody.replaceChildren(el("p", {}, `None today. ${S.eligibleNoWindow.length} examination(s) are ELIGIBLE on the rules you entered but have no open published window. Apexia lists an exam here only when both are true.`));
  }
  // Eligible, no open window
  sectionBody("sec-elig-nowin-body", profile ? S.eligibleNoWindow : [], profile ? "No examination is ELIGIBLE without an open window." : "Create a profile to see this section.", (r) => el("li", { class: "life-row" },
    el("div", {}, examLink(r), " ", verdictChip(r.verdict)), el("div", { class: "life-note" }, windowLine(r.window))));
  // Upcoming dates
  sectionBody("sec-upcoming-body", S.upcoming, "No published window opens in the future.", (r) => el("li", { class: "life-row" },
    el("div", {}, examLink(r), " ", verdictChip(r.verdict), ` · opens ${r.window.open || "date not published"}; closes ${r.window.close}`),
    el("div", { class: "life-note" }, sourceLine(r.window.sources?.[0]))));
  // Closing soon
  sectionBody("sec-closing-body", S.closingSoon, `No open published window closes between ${ctx().today} and ${E.addDays(ctx().today, E.CLOSING_SOON_DAYS)}.`, (r) => el("li", { class: "life-row" },
    el("div", {}, examLink(r), " ", verdictChip(r.verdict), ` · closes ${r.window.close}`),
    el("div", { class: "life-note" }, sourceLine(r.window.sources?.[0]))));
  // Not eligible, with reasons (only exams whose verdict is not_eligible)
  sectionBody("sec-inelig-body", S.ineligible, "No examination is NOT ELIGIBLE on your entries.", (r) => el("li", { class: "life-row" },
    el("div", {}, examLink(r), " ", verdictChip(r.verdict)),
    el("ul", { class: "life-note" }, r.criteria.filter((c) => c.result === "fail").map((c) => el("li", {}, c.reason, " ", el("a", { href: c.source?.url || "#", rel: "noopener" }, c.source?.document || "source"))))));
  // Cannot be determined
  sectionBody("sec-cannot-body", S.cannot, "Every examination has an outcome.", (r) => el("li", { class: "life-row" },
    el("div", {}, examLink(r), " ", verdictChip(r.verdict)),
    el("div", { class: "life-note" }, r.missing.length ? `Add to check: ${r.missing.join(", ")}.` : (r.coverage !== "RULE-BACKED" ? `No verified official rule yet (coverage: ${r.coverage}).` : "A criterion could not be checked; see the exam page."))));
}

// Personal timeline section (7-day view). Published dates are listed for everyone; "awaited" uses only the
// candidate's own entries, so it is empty until a profile and a milestone exist.
function renderTimeline(profile) {
  const body = $("#timeline-body");
  if (!body) return;
  const t = E.personalTimeline(CAT.exams, ctx().windows, profile?.milestones || {}, ctx().today, 7);
  const parts = [];
  parts.push(el("h3", {}, "Closes in the next 7 days"), t.closes.length
    ? el("ul", { class: "life-list" }, t.closes.map((c) => el("li", {}, el("a", { href: `/jobs/life/exam/${c.slug}/` }, c.name), ` · closes ${c.date} · ${c.label} · `, c.source?.url ? el("a", { href: c.source.url, rel: "noopener" }, c.source.publisher ? `${c.source.publisher}: ${c.source.document || "notice"}` : c.source.url) : "source link not recorded")))
    : el("p", { class: "life-note" }, `No published application window closes between ${ctx().today} and ${E.addDays(ctx().today, 7)}.`));
  parts.push(el("h3", {}, "Opened in the last 7 days"), t.opened.length
    ? el("ul", { class: "life-list" }, t.opened.map((o) => el("li", {}, el("a", { href: `/jobs/life/exam/${o.slug}/` }, o.name), ` · opened ${o.date} · ${o.label}`)))
    : el("p", { class: "life-note" }, "No published window opened in the last 7 days."));
  parts.push(el("h3", {}, "Results awaited (from your entries)"), t.awaited.length
    ? el("ul", { class: "life-list" }, t.awaited.map((a) => el("li", {}, el("a", { href: `/jobs/life/exam/${a.slug}/` }, a.name), a.applied_on ? ` · applied on ${a.applied_on}` : "", a.exam_on ? ` · exam on ${a.exam_on}` : "", " · no result recorded")))
    : el("p", { class: "life-note" }, profile ? "No application or exam date recorded with a missing result." : "Create a profile and record your application dates to see awaited results."));
  body.replaceChildren(...parts);
}

let FILTER = "all";
// Recruitment-cycle state shown on every examination: what kind of advertisement the rules come from.
function cycleText(r) {
  const c = r.cycle;
  if (!c) return "";
  const adv = c.cycle?.advert_no ? ` (advertisement ${c.cycle.advert_no})` : "";
  return `${c.label}${adv}`;
}
function renderList(results, profile) {
  const host = $("#exam-list");
  const rows = E.rankAll(results).filter((r) => FILTER === "all" || E.outcomeOf(r.verdict) === FILTER_OUTCOME[FILTER]);
  host.replaceChildren(...(profile ? [] : [el("p", { class: "life-note" }, "No profile yet: these are general rule statuses, not your verdicts.")]), el("ul", { class: "life-list" }, rows.map((r) => el("li", { class: "life-row" },
    el("div", {}, el("a", { href: `/jobs/life/exam/${r.slug}/` }, r.name), " ", verdictChip(r.verdict)),
    el("div", { class: "life-note" }, windowLine(r.window), r.coverage !== "RULE-BACKED" ? ` · Coverage: ${r.coverage}` : ""),
    el("div", { class: "life-note" }, cycleText(r)),
    profile && r.missing.length ? el("div", { class: "life-note" }, `Add to check: ${r.missing.join(", ")}`) : null,
  ))));
  if (!rows.length) host.replaceChildren(el("p", {}, "No examination matches this filter."));
}

// ---------------------------------------------------------------- profile form
function fillForm(p) {
  const f = $("#profile-form");
  for (const k of ["dob", "domicile", "category", "highest_qualification", "graduation_percent", "masters_percent", "pg_subject", "gender", "district", "bar_enrolment_date", "govt_service_years"]) {
    if (f.elements[k]) f.elements[k].value = p?.[k] ?? "";
  }
  for (const k of ["has_masters", "pursuing_post_graduate", "has_bed", "has_baed_or_bsced", "ex_serviceman", "ph_pwd", "law_degree", "bengali_ability", "nepali_mother_tongue"]) {
    if (f.elements[k]) f.elements[k].value = p?.[k] === true ? "true" : p?.[k] === false ? "false" : "";
  }
  const att = p?.exam_attempts?.["judicial-service"];
  if (f.elements.attempts_judicial) f.elements.attempts_judicial.value = Number.isInteger(att) ? String(att) : "";
  const prefs = $("#pref-list");
  if (prefs && !prefs.childElementCount) {
    prefs.replaceChildren(...CAT.exams.map((e) => el("label", { class: "life-pref" }, el("input", { type: "checkbox", value: e.slug, name: "preferences" }), " ", e.name)));
  }
  for (const cb of $$("#pref-list input")) cb.checked = !!p?.preferences?.includes(cb.value);
}
// Attempts are kept per examination. Only the Judicial Service field is on the form; other stored entries are kept.
function attemptsFromForm(f) {
  const prev = E.validateProfile(JSON.parse(localStorage.getItem(KEY) || "null") ?? {}, null).value?.exam_attempts || {};
  const out = { ...prev };
  const raw = f.elements.attempts_judicial.value;
  if (raw === "") delete out["judicial-service"];
  else out["judicial-service"] = Number(raw);
  return out;
}
function readForm() {
  const f = $("#profile-form");
  const tri = (v) => (v === "true" ? true : v === "false" ? false : null);
  const num = (v) => (v === "" ? null : Number(v));
  const str = (v) => (v === "" ? null : v);
  return {
    schema: E.PROFILE_SCHEMA, schema_version: E.PROFILE_VERSION,
    dob: str(f.elements.dob.value), domicile: str(f.elements.domicile.value), category: str(f.elements.category.value),
    highest_qualification: str(f.elements.highest_qualification.value),
    graduation_percent: num(f.elements.graduation_percent.value), masters_percent: num(f.elements.masters_percent.value),
    has_masters: tri(f.elements.has_masters.value), pursuing_post_graduate: tri(f.elements.pursuing_post_graduate.value),
    pg_subject: f.elements.pg_subject.value, has_bed: tri(f.elements.has_bed.value), has_baed_or_bsced: tri(f.elements.has_baed_or_bsced.value),
    gender: str(f.elements.gender.value), district: str(f.elements.district.value),
    ex_serviceman: tri(f.elements.ex_serviceman.value), ph_pwd: tri(f.elements.ph_pwd.value),
    law_degree: tri(f.elements.law_degree.value), bar_enrolment_date: str(f.elements.bar_enrolment_date.value),
    bengali_ability: tri(f.elements.bengali_ability.value), nepali_mother_tongue: tri(f.elements.nepali_mother_tongue.value),
    exam_attempts: attemptsFromForm(f),
    govt_service_years: num(f.elements.govt_service_years.value),
    preferences: $$("#pref-list input:checked").map((i) => i.value),
    milestones: (E.validateProfile(JSON.parse(localStorage.getItem(KEY) || "null") ?? {}, null).value?.milestones) || {},
  };
}
function showMessages(lines, kind = "info") {
  const box = $("#io-messages");
  box.replaceChildren(...lines.map((l) => el("p", { class: `life-msg life-msg--${kind}` }, l)));
}

function bindProfilePage() {
  const stored = loadStored();
  if (stored.state === "ok") fillForm(stored.profile);
  else if (stored.state === "invalid") showMessages([`Your saved profile has errors and was not loaded: ${stored.errors.join("; ")}. Your saved copy is kept until you save a new one.`], "error");
  else fillForm(E.emptyProfile());
  $("#profile-form").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const base = stored.state === "ok" ? stored.profile : E.emptyProfile();
    const r = saveProfile({ ...readForm(), milestones: base.milestones });
    if (r.ok) { status("Profile saved on this device."); showMessages(r.warnings.map((w) => w), "info"); }
    else { status("Profile not saved. See the messages below."); showMessages(r.errors, "error"); }
  });
  $("#export-btn").addEventListener("click", () => {
    const s = loadStored();
    if (s.state !== "ok") { showMessages(["There is no valid profile to export. Save one first."], "error"); return; }
    const blob = new Blob([JSON.stringify(s.profile, null, 2)], { type: "application/json" });
    const a = el("a", { href: URL.createObjectURL(blob), download: "apexia-life-profile-v3.json" });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    showMessages(["Exported. The file is on your device only."]);
  });
  $("#import-file").addEventListener("change", async (ev) => {
    const file = ev.target.files[0];
    if (!file) return;
    if (file.size > 200_000) { showMessages(["That file is too large to be a profile (limit 200 KB)."], "error"); return; }
    let text;
    try { text = await file.text(); } catch { showMessages(["The file could not be read."], "error"); return; }
    let parsed;
    try { parsed = JSON.parse(text); } catch { showMessages(["The file is not valid JSON."], "error"); return; }
    const v = E.validateProfile(parsed, CAT.exams.map((e) => e.slug));
    if (!v.ok) { showMessages(["The file was NOT imported. Errors: " + v.errors.join("; ")], "error"); return; }
    if (!window.confirm("Replace the profile on this device with the imported file?")) { ev.target.value = ""; return; }
    const r = saveProfile(v.value);
    if (r.ok) { fillForm(r.value); showMessages(["Imported and saved. " + (v.warnings.join(" ") || "")]); status("Profile imported."); }
    else showMessages(r.errors, "error");
    ev.target.value = "";
  });
  $("#clear-btn").addEventListener("click", () => {
    if (!window.confirm("Delete your profile from this device? This cannot be undone unless you exported it.")) return;
    try { localStorage.removeItem(KEY); } catch {}
    fillForm(E.emptyProfile());
    showMessages(["Profile deleted from this device."]);
    status("Profile deleted.");
  });
}

// ---------------------------------------------------------------- exam journey
function renderExam(slug) {
  const exam = CAT.exams.find((e) => e.slug === slug);
  if (!exam) return;
  const stored = loadStored();
  const profile = stored.state === "ok" ? stored.profile : null;
  const result = E.evaluateExam(exam, profile || E.emptyProfile(), ctx());
  const syl = CAT.syllabus[slug] || null;
  const milestones = profile?.milestones || {};
  const box = $("#your-verdict .life-verdict-body");
  // Cycle and legal status are shown whatever the profile says: they are facts about the examination, not the candidate.
  const cycleNodes = [
    el("p", { class: "life-note" }, `Recruitment cycle: ${result.cycle?.label || "No verified new advertisement"}${result.cycle?.cycle?.advert_no ? ` (advertisement ${result.cycle.cycle.advert_no})` : ""}. An eligibility result for a closed or unverified cycle is not an application today.`),
    ...(result.window?.legal?.length ? [el("div", { class: "life-note" }, el("p", {}, "Legal proceedings recorded for this examination (not a determination of their current effect):"), el("ul", {}, result.window.legal.map((l) => el("li", {}, `${l.date} · ${l.kind === "court_order" ? `${l.authority}, ${l.case}: ${l.effect}` : l.reported} ${l.current_status}`))))] : []),
  ];
  if (!profile) {
    box.replaceChildren(...cycleNodes,
      el("p", {}, "No profile yet, so nothing about you has been checked. General rule status for this exam: ", verdictChip(result.verdict), "."),
      el("p", { class: "life-note" }, "Add your details on the profile page to see which criteria apply to you."));
  } else {
    // replaceChildren() turns null into the text "null", so empty entries are removed first.
    box.replaceChildren(...[
      ...cycleNodes,
      el("p", {}, verdictChip(result.verdict), " ", el("span", { class: "life-note" }, `Coverage: ${result.coverage}`)),
      result.criteria.length ? el("ul", { class: "life-crits" }, result.criteria.map(criterionLine)) : el("p", {}, "No official eligibility rule is recorded for this exam, so no criterion can be checked."),
      result.missing.length ? el("p", {}, `Add to check: ${result.missing.join(", ")} (your profile page).`) : null,
      result.unknown.length ? el("ul", { class: "life-note" }, result.unknown.map((u) => el("li", {}, u.reason))) : null,
      result.unverified.length ? el("ul", { class: "life-note" }, result.unverified.map((u) => el("li", {}, u))) : null,
      el("p", { class: "life-note" }, "Apexia's reading of the official rule, not a legal opinion. The official notice decides."),
    ].filter((n) => n != null));
  }
  const journey = E.journey(exam, result, syl, milestones, E.istDate(clockNow()));
  $("#journey").replaceChildren(...journey.map((s) => el("li", { class: `life-stage life-stage--${s.state}` },
    el("h3", {}, s.stage), el("span", { class: "life-chip" }, STATE_TEXT[s.state] || s.state), el("p", {}, s.text),
    s.links?.length ? el("p", { class: "life-note" }, s.links[0].kind === "authority" ? "General authority page (not a dedicated page): " : "Official notice: ", s.links.map((l, i) => [i ? " · " : "", el("a", { href: l.url, rel: "noopener" }, l.label)])) : null,
    s.note ? el("p", { class: "life-note" }, s.note) : null)));
  const m = $("#milestone-form");
  if (m) {
    for (const k of ["applied_on", "admit_card_on", "exam_on", "result_on"]) m.elements[k].value = milestones[slug]?.[k] || "";
    m.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const cur = loadStored();
      const base = cur.state === "ok" ? cur.profile : E.emptyProfile();
      const entry = {};
      for (const k of ["applied_on", "admit_card_on", "exam_on", "result_on"]) if (m.elements[k].value) entry[k] = m.elements[k].value;
      base.milestones = { ...base.milestones, [slug]: entry };
      const r = saveProfile(base);
      if (r.ok) { status("Your dates are saved on this device."); renderExam(slug); }
      else { status("Dates not saved."); showMessages(r.errors, "error"); }
    });
  }
}

// ---------------------------------------------------------------- calendar (re-rendered for today's India date)
function renderCalendar() {
  const today = E.istDate(clockNow());
  const ev = E.calendarEvents(CAT.windows, CAT.rules, today, E.CALENDAR_MONTHS);
  const body = $("#cal-body");
  body.replaceChildren(ev.length
    ? el("ol", { class: "life-cal" }, ev.map((e) => el("li", {}, el("time", { datetime: e.date }, e.date), " ", el("strong", {}, e.kind), ` · ${e.label} `, el("span", { class: "life-note" }, "Source: ", el("a", { href: e.source?.url || "#", rel: "noopener" }, e.source?.document || e.source?.publisher || "official source")))))
    : el("p", {}, `No published date falls in the 12 months from ${today}.`));
}

// ---------------------------------------------------------------- /jobs/life/calendar/ month view (M3 scope 7)
// A real 12-month grid built from the same published data as the list. Navigation covers the current
// month and the next eleven. Each day's events are listed on selection with their official source.
let CAL_OFFSET = 0;
function calendarDetail(day, events) {
  const box = $("#cal-day");
  if (!box) return;
  const items = events.filter((e) => e.date === day);
  box.replaceChildren(
    el("h3", {}, `Events on ${day}`),
    items.length ? el("ul", { class: "life-cal-detail" }, items.map((e) => el("li", {},
      el("strong", {}, e.kind), ` · ${e.label} `,
      el("span", { class: "life-chip" }, e.state === "completed" ? "Completed" : e.state === "today" ? "Today" : "Upcoming"),
      e.closingSoon ? el("span", { class: "life-chip life-chip--closing" }, "Closes within 7 days") : null,
      e.personal
        ? el("p", { class: "life-note" }, "Your own entry. This is not an official date.")
        : el("p", { class: "life-note" }, "Official source: ", e.source?.url ? el("a", { href: e.source.url, rel: "noopener" }, `${e.source.publisher}: ${e.source.document}`) : "source not recorded"),
      e.exam_slug ? el("p", { class: "life-note" }, el("a", { href: `/jobs/life/exam/${e.exam_slug}/` }, "Open the examination page")) : null,
    ))) : el("p", {}, "No published or recorded date on this day."),
  );
}
function renderCalendarGrid() {
  const host = $("#cal-grid");
  if (!host) return;
  const today = E.istDate(clockNow());
  const stored = loadStored();
  const events = E.gridEvents(CAT.exams, CAT.windows, CAT.rules, stored.state === "ok" ? stored.profile.milestones || {} : {}, today, E.CALENDAR_MONTHS);
  const shown = E.addMonths(E.monthStart(today), CAL_OFFSET);
  const y = Number(shown.slice(0, 4)), m = Number(shown.slice(5, 7));
  const title = new Date(Date.UTC(y, m - 1, 1)).toLocaleString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
  const byDay = {};
  for (const e of events) (byDay[e.date] ||= []).push(e);
  const go = (delta) => { CAL_OFFSET = Math.min(E.CALENDAR_MONTHS - 1, Math.max(0, CAL_OFFSET + delta)); renderCalendarGrid(); };
  const weeks = E.monthCells(y, m);
  host.replaceChildren(
    el("div", { class: "life-cal-nav" },
      el("button", { type: "button", disabled: CAL_OFFSET <= 0, onclick: () => go(-1) }, "Previous month"),
      el("h3", { "aria-live": "polite", class: "life-cal-title" }, title),
      el("button", { type: "button", disabled: CAL_OFFSET >= E.CALENDAR_MONTHS - 1, onclick: () => go(1) }, "Next month"),
    ),
    el("table", { class: "life-grid" },
      el("caption", { class: "sr-only" }, `Published dates for ${title}. Select a day to see its events.`),
      el("thead", {}, el("tr", {}, ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => el("th", { scope: "col" }, d)))),
      el("tbody", {}, weeks.map((w) => el("tr", {}, w.map((d) => {
        if (!d) return el("td", { class: "life-grid__blank" });
        const evs = byDay[d] || [];
        const isToday = d === today;
        const soon = evs.some((e) => e.closingSoon);
        return el("td", { class: `life-grid__day${isToday ? " life-grid__today" : ""}${soon ? " life-grid__soon" : ""}`, "aria-current": isToday ? "date" : null },
          el("button", { type: "button", "aria-label": `${d}: ${evs.length} event${evs.length === 1 ? "" : "s"}`, onclick: () => calendarDetail(d, events) }, String(Number(d.slice(8)))),
          evs.length ? el("span", { class: "life-grid__count" }, `${evs.length}`) : null,
        );
      })))),
    ),
    el("div", { id: "cal-day", class: "life-cal-day", "aria-live": "polite" }, el("p", {}, "Select a day to see its events.")),
  );
}

// ---------------------------------------------------------------- start
async function start() {
  const res = await fetch("/jobs/life/data/catalogue.json");
  if (!res.ok) { status("The Life Engine data could not be loaded."); return; }
  CAT = await res.json();
  if (document.getElementById("profile-summary")) {
    renderDashboard(loadStored());
    for (const b of $$("[data-filter]")) {
      b.addEventListener("click", () => {
        FILTER = b.dataset.filter;
        for (const x of $$("[data-filter]")) x.setAttribute("aria-pressed", String(x === b));
        renderDashboard(loadStored());
      });
    }
  }
  if (document.getElementById("profile-form")) bindProfilePage();
  if (document.getElementById("cal-body")) renderCalendar();
  if (document.getElementById("cal-grid")) renderCalendarGrid();
  const ex = document.getElementById("your-verdict");
  if (ex) renderExam(ex.dataset.exam || document.querySelector("#exam-data") && JSON.parse(document.querySelector("#exam-data").textContent).slug);
  status("");
}
start().catch(() => status("The Life Engine could not start. Your saved profile is unchanged."));
// The Life Engine shares the single origin-root PWA worker. Existing installations
// may still have the retired /jobs/life/ registration; request its update so the
// compatibility shim can remove only its own cache namespace and unregister itself.
async function registerSharedPwaWorker() {
  if (!("serviceWorker" in navigator) || !location.protocol.startsWith("http")) return;
  try {
    await navigator.serviceWorker.register("/sw.js", { scope: "/" });
    const legacyScope = new URL("/jobs/life/", location.origin).href;
    const legacy = await navigator.serviceWorker.getRegistration(legacyScope);
    if (legacy && legacy.scope === legacyScope) await legacy.update();
  } catch {
    // Service-worker support is optional; Life Engine remains network-first.
  }
}
registerSharedPwaWorker();
