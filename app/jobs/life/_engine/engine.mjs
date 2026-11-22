// APEXIA · M3 Life Engine — pure logic (no DOM, no network, no storage).
// Used by the browser (copied to /jobs/assets/life-engine.mjs) and by node:test.
//
// Verdicts (per exam, for one profile):
//   not_eligible        a verified rule is failed by a value the candidate has given
//   eligible            every evaluable criterion passes; nothing unknown, missing or unverified
//   potentially_eligible no criterion fails, but some are missing from the profile, unknown
//                       to Apexia, or unverified. Never "not eligible" for missing data.
//   undetermined        no evaluable official criterion exists for this exam
//
// Rule evidence states come from docs/m3/rules/rules.json verbatim:
//   VERIFIED | PARTIALLY VERIFIED | CONFLICTING | NOT PUBLISHED | NOT ACCESSIBLE | CANNOT BE DETERMINED
// A rule with CANNOT BE DETERMINED, or with no structured payload, is 'unknown', never pass or fail.

export const PROFILE_SCHEMA = "apexia.life.profile";
export const PROFILE_VERSION = 4;
export const VERDICTS = ["eligible", "potentially_eligible", "not_eligible", "undetermined"];
export const QUAL_LEVELS = ["below_madhyamik", "madhyamik", "higher_secondary", "graduate", "post_graduate", "phd"];
export const CATEGORIES = ["general", "ews", "sc", "st", "obc_ncl", "pwbd", "transgender"];
// Declared gender. Stored for future rules; no rule reads it yet (a published gender condition is needed first).
export const GENDERS = ["female", "male", "other"];
export const DISTRICT_MAX = 60;
// The three outcomes the candidate sees. Derived from the four internal verdicts; never invented.
export const OUTCOMES = ["ELIGIBLE", "NOT ELIGIBLE", "CANNOT BE DETERMINED"];
export function outcomeOf(verdict) {
  if (verdict === "eligible") return "ELIGIBLE";
  if (verdict === "not_eligible") return "NOT ELIGIBLE";
  return "CANNOT BE DETERMINED";
}
const QUAL_RANK = Object.fromEntries(QUAL_LEVELS.map((q, i) => [q, i]));
const DOMICILES = ["wb", "other"];
const TODAY_FALLBACK = "1970-01-01";

export function isValidISODate(s) { return isISODate(s); }
// Strict calendar date: YYYY-MM-DD and a real day of that month (rejects 2026-02-30, 2026-13-01).
const isISODate = (s) => {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
};
const toNum = (v) => (typeof v === "number" && Number.isFinite(v) ? v : null);

// ---------------------------------------------------------------- profile
export function emptyProfile(now = new Date()) {
  return {
    schema: PROFILE_SCHEMA,
    schema_version: PROFILE_VERSION,
    updated_at: now.toISOString(),
    dob: null,
    domicile: null,
    category: null,
    highest_qualification: null,
    graduation_percent: null,
    masters_percent: null,
    has_masters: null,
    pursuing_post_graduate: null,
    pg_subject: "",
    has_bed: null,
    has_baed_or_bsced: null,
    gender: null,
    district: null,
    ex_serviceman: null,
    ph_pwd: null,
    law_degree: null,
    bar_enrolment_date: null,
    govt_service_years: null,
    bengali_ability: null,
    nepali_mother_tongue: null,
    exam_attempts: {},
    preferences: [],
    milestones: {},
  };
}

// Schema migration. v1 -> v2 adds the four v2 fields; v2 -> v3 adds the three legal/service fields (all null,
// meaning "not stated"). Nothing else is changed. Unknown versions are left alone so validateProfile can reject them.
export function migrateProfile(input) {
  const isObj = (x) => x && typeof x === "object" && !Array.isArray(x) && x.schema === PROFILE_SCHEMA;
  let x = input;
  if (isObj(x) && x.schema_version === 1) x = { gender: null, district: null, ex_serviceman: null, ph_pwd: null, ...x, schema_version: 2 };
  if (isObj(x) && x.schema_version === 2) x = { law_degree: null, bar_enrolment_date: null, govt_service_years: null, ...x, schema_version: 3 };
  if (isObj(x) && x.schema_version === 3) x = { bengali_ability: null, nepali_mother_tongue: null, exam_attempts: {}, ...x, schema_version: 4 };
  return x;
}

const MILESTONE_KEYS = ["applied_on", "admit_card_on", "exam_on", "result_on"];

// Returns { ok, errors, warnings, value }. Unknown keys are dropped and reported, never silently kept.
export function validateProfile(rawInput, knownSlugs = null, now = new Date()) {
  const input = migrateProfile(rawInput);
  const errors = [];
  const warnings = [];
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: ["profile must be a JSON object"], warnings, value: null };
  }
  if (input.schema !== PROFILE_SCHEMA) errors.push(`schema must be "${PROFILE_SCHEMA}"`);
  if (input.schema_version !== PROFILE_VERSION) errors.push(`unsupported schema_version ${JSON.stringify(input.schema_version)} (this build reads ${PROFILE_VERSION})`);
  const base = emptyProfile();
  const v = { ...base, updated_at: typeof input.updated_at === "string" ? input.updated_at : base.updated_at };
  if (input.dob !== null && input.dob !== undefined) {
    if (!isISODate(input.dob)) errors.push("dob must be YYYY-MM-DD");
    else if (input.dob > istDate(now)) errors.push("dob cannot be in the future (India date)");
    else v.dob = input.dob;
  }
  if (input.domicile != null) { if (DOMICILES.includes(input.domicile)) v.domicile = input.domicile; else errors.push("domicile must be wb or other"); }
  if (input.category != null) { if (CATEGORIES.includes(input.category)) v.category = input.category; else errors.push("category is not recognised"); }
  if (input.highest_qualification != null) { if (QUAL_LEVELS.includes(input.highest_qualification)) v.highest_qualification = input.highest_qualification; else errors.push("highest_qualification is not recognised"); }
  for (const k of ["graduation_percent", "masters_percent"]) {
    if (input[k] != null) {
      const n = toNum(input[k]);
      if (n === null || n < 0 || n > 100) errors.push(`${k} must be a number from 0 to 100`); else v[k] = n;
    }
  }
  if (input.gender != null) { if (GENDERS.includes(input.gender)) v.gender = input.gender; else errors.push("gender must be female, male or other"); }
  if (input.district != null) {
    if (typeof input.district === "string" && input.district.trim().length <= DISTRICT_MAX) v.district = input.district.trim() || null;
    else errors.push(`district must be text up to ${DISTRICT_MAX} characters`);
  }
  for (const k of ["ex_serviceman", "ph_pwd", "has_masters", "pursuing_post_graduate", "has_bed", "has_baed_or_bsced", "law_degree", "bengali_ability", "nepali_mother_tongue"]) {
    if (input[k] != null) { if (typeof input[k] === "boolean") v[k] = input[k]; else errors.push(`${k} must be true or false`); }
  }
  if (input.bar_enrolment_date != null) {
    if (isISODate(input.bar_enrolment_date)) v.bar_enrolment_date = input.bar_enrolment_date;
    else errors.push("bar_enrolment_date must be YYYY-MM-DD");
  }
  if (input.exam_attempts != null) {
    if (typeof input.exam_attempts !== "object" || Array.isArray(input.exam_attempts)) errors.push("exam_attempts must be an object of exam id to a number of attempts");
    else {
      const out = {};
      for (const [slug, n] of Object.entries(input.exam_attempts)) {
        if (!/^[a-z0-9-]{1,60}$/.test(slug)) errors.push("exam_attempts has an invalid exam id");
        else if (!Number.isInteger(n) || n < 0 || n > 20) errors.push(`exam_attempts.${slug} must be a whole number from 0 to 20`);
        else out[slug] = n;
      }
      v.exam_attempts = out;
    }
  }
  if (input.govt_service_years != null) {
    const n = toNum(input.govt_service_years);
    if (n === null || n < 0 || n > 60) errors.push("govt_service_years must be a number from 0 to 60");
    else v.govt_service_years = n;
  }
  if (input.pg_subject != null) {
    if (typeof input.pg_subject === "string" && input.pg_subject.length <= 80) v.pg_subject = input.pg_subject.trim();
    else errors.push("pg_subject must be text up to 80 characters");
  }
  if (input.preferences != null) {
    if (!Array.isArray(input.preferences) || input.preferences.some((s) => typeof s !== "string")) errors.push("preferences must be a list of exam slugs");
    else {
      const uniq = [...new Set(input.preferences)];
      const unknown = knownSlugs ? uniq.filter((s) => !knownSlugs.includes(s)) : [];
      if (unknown.length) warnings.push(`preferences not in this catalogue (kept, not shown): ${unknown.join(", ")}`);
      v.preferences = uniq.slice(0, 100);
    }
  }
  if (input.milestones != null) {
    if (typeof input.milestones !== "object" || Array.isArray(input.milestones)) errors.push("milestones must be an object keyed by exam slug");
    else {
      for (const [slug, m] of Object.entries(input.milestones)) {
        if (!m || typeof m !== "object") { errors.push(`milestones.${slug} must be an object`); continue; }
        const clean = {};
        for (const k of MILESTONE_KEYS) {
          if (m[k] == null) continue;
          if (isISODate(m[k])) clean[k] = m[k]; else errors.push(`milestones.${slug}.${k} must be YYYY-MM-DD`);
        }
        if (m.note && typeof m.note === "string") clean.note = m.note.slice(0, 200);
        v.milestones[slug] = clean;
      }
    }
  }
  const extra = Object.keys(input).filter((k) => !(k in base) && !["schema", "schema_version"].includes(k));
  if (extra.length) warnings.push(`unknown fields ignored: ${extra.join(", ")}`);
  return { ok: errors.length === 0, errors, warnings, value: errors.length ? null : v };
}

// ---------------------------------------------------------------- dates
export function ageOn(dob, refISO) {
  if (!isISODate(dob) || !isISODate(refISO)) return null;
  const [y1, m1, d1] = dob.split("-").map(Number);
  const [y2, m2, d2] = refISO.split("-").map(Number);
  let age = y2 - y1;
  if (m2 < m1 || (m2 === m1 && d2 < d1)) age -= 1;
  return age;
}

// India-time calendar date (yyyy-mm-dd) for an instant.
export function istDate(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

// ---------------------------------------------------------------- rules
function upperLimitFor(structured, profile) {
  let upper = structured.max;
  const notes = [];
  let relaxationUnknown = false;
  const unknownNeeds = [];
  for (const r of structured.relaxation || []) {
    const catMatch = r.categories ? (profile.category ? r.categories.includes(profile.category) : null) : true;
    const domMatch = r.domicile ? (profile.domicile ? profile.domicile === r.domicile : null) : true;
    const govtMatch = r.govt_service_min_years ? (profile.govt_service_years == null ? null : profile.govt_service_years >= r.govt_service_min_years) : true;
    if (catMatch === null || domMatch === null || govtMatch === null) {
      relaxationUnknown = true;
      if (catMatch === null) unknownNeeds.push("category");
      if (domMatch === null) unknownNeeds.push("domicile");
      if (govtMatch === null) unknownNeeds.push("govt_service_years");
      continue;
    }
    if (catMatch && domMatch && govtMatch) {
      if (r.govt_service_min_years) notes.push(`+${r.extra_upper} years for ${r.govt_service_min_years}+ years of government service`);
      if (typeof r.extra_upper === "number") { upper = Math.max(upper, structured.max + r.extra_upper); notes.push(`+${r.extra_upper} years relaxation for ${profile.category}`); }
      if (typeof r.hard_upper === "number") { upper = Math.max(upper, r.hard_upper); notes.push(`upper limit ${r.hard_upper} for ${profile.category}`); }
    }
  }
  return { upper, notes, relaxationUnknown, unknownNeeds: [...new Set(unknownNeeds)] };
}

function evalAge(rule, profile) {
  const s = rule.structured;
  const ref = s.reference_date || rule.cycle?.reference_date || null;
  if (s.min == null && s.max == null) return { result: "unknown", reason: `No age limit is stated for this recruitment (${s.recruitment_age || "not stated"}).` };
  if (!ref) return { result: "unknown", reason: `The age reference date for this cycle is not established (rule: ${s.reference}). Apexia will not assume the advertisement year.` };
  if (!profile.dob) return { result: "missing", reason: "Add your date of birth to check this." , needs: "dob" };
  const age = ageOn(profile.dob, ref);
  const { upper, notes, relaxationUnknown, unknownNeeds } = upperLimitFor(s, profile);
  const lower = s.min ?? 0;
  const basis = `age ${age} on ${ref}; allowed ${lower}–${upper}`;
  if (age >= lower && age <= upper) return { result: "pass", reason: `You are ${age} on ${ref}; the limit is ${lower}–${upper}. ${notes.join("; ")}`.trim() };
  if (age > upper && !profile.category && s.relaxation?.length) return { result: "missing", reason: `${basis}. Add your category: relaxation may apply.`, needs: "category" };
  if (relaxationUnknown && age > upper) return { result: "missing", reason: `${basis}. Add ${unknownNeeds.join(" and ") || "your details"} to check relaxation.`, needs: unknownNeeds[0] || "domicile" };
  if (age < lower) return { result: "fail", reason: `You are ${age} on ${ref}; the minimum is ${lower}.` };
  return { result: "fail", reason: `You are ${age} on ${ref}; the upper limit is ${upper}.` };
}

// Age with explicit readings (M3 directive: never choose between conflicting readings of a notice).
// Each reading is evaluated separately for the candidate's exact age on the reference date.
//   every reading passes  -> pass (the conflict cannot change this result)
//   every reading fails   -> fail
//   readings disagree     -> unknown (CANNOT BE DETERMINED for this age band only)
// Relaxation is applied to each reading's upper limit as the notice states it. A relaxation the candidate
// may need but cannot be checked (category or domicile missing) gives 'missing', never a verdict.
function evalAgeReadings(rule, profile) {
  const s = rule.structured;
  const ref = s.reference_date || rule.cycle?.reference_date || null;
  if (!ref) return { result: "unknown", reason: `The age reference date for this cycle is not established (rule: ${s.reference}). Apexia will not assume the advertisement year.` };
  if (!profile.dob) return { result: "missing", reason: "Add your date of birth to check this.", needs: "dob" };
  const age = ageOn(profile.dob, ref);
  const readings = Object.entries(s.readings);
  const summary = readings.map(([, r]) => readingText(r)).join(" ; ");
  let relaxNeeds = null;
  const per = readings.map(([name, r]) => {
    if (age < r.min) return { name, verdict: "fail", upper: r.max, notes: [] };      // relaxation never lowers the minimum
    if (age <= r.max) return { name, verdict: "pass", upper: r.max, notes: [] };
    const { upper, notes, relaxationUnknown } = upperLimitFor({ max: r.max, relaxation: s.relaxation || [] }, profile);
    if (relaxationUnknown) relaxNeeds = relaxNeeds || (profile.category ? "domicile" : "category");
    if (relaxationUnknown) return { name, verdict: "pending", upper: r.max, notes };
    return { name, verdict: age <= upper ? "pass" : "fail", upper, notes };
  });
  if (relaxNeeds) return { result: "missing", reason: `You are ${age} on ${ref}. Add your ${relaxNeeds}: a relaxation of the upper age limit may apply.`, needs: relaxNeeds };
  const passes = per.filter((p) => p.verdict === "pass");
  const relNotes = [...new Set(per.flatMap((p) => p.notes))].join("; ");
  if (passes.length === per.length) {
    return { result: "pass", reason: `You are ${age} on ${ref}. Every reading of the notice allows this (${summary}).${relNotes ? " " + relNotes + "." : ""}` };
  }
  if (passes.length === 0) {
    return { result: "fail", reason: `You are ${age} on ${ref}. No reading of the notice allows this (${summary}).` };
  }
  const passing = per.filter((p) => p.verdict === "pass").map((p) => p.name).join(", ");
  return { result: "unknown", reason: `You are ${age} on ${ref}. The notice has two readings that differ for this age: ${summary}. Under the reading(s) ${passing} you are within the limit; under the other you are not. Apexia does not choose between them, so this is CANNOT BE DETERMINED until the official notice is clarified.` };
}
const readingText = (r) => {
  const lim = `${r.min}–${r.max} years as on the reference date`;
  if (r.born_from && r.born_to) return `${r.label}: ${lim}, i.e. born ${r.born_from} to ${r.born_to}`;
  return `${r.label}: ${lim}`;
};

function evalPercent(rule, profile) {
  const s = rule.structured;
  const pgRank = QUAL_RANK.post_graduate;
  // A Master's percentage or an explicit Master's flag is itself evidence of a Master's degree.
  const hasPG = profile.has_masters === true || profile.masters_percent != null;
  if (!profile.highest_qualification && !hasPG) return { result: "missing", reason: "Add your highest qualification to check this.", needs: "highest_qualification" };
  const rank = hasPG ? Math.max(pgRank, QUAL_RANK[profile.highest_qualification] ?? 0) : QUAL_RANK[profile.highest_qualification];
  if (rank < pgRank) {
    if (profile.pursuing_post_graduate === true) return { result: "unknown", reason: "You are pursuing a Master's degree. Official rule: eligible only after passing at the required percentage within two years of the result." };
    if (profile.has_masters === false) return { result: "fail", reason: "This requires a Master's degree or equivalent." };
    if (profile.pursuing_post_graduate == null && profile.has_masters == null) return { result: "missing", reason: "Tell Apexia whether you hold or are pursuing a Master's degree.", needs: "has_masters" };
    return { result: "fail", reason: "This requires a Master's degree or equivalent." };
  }
  if (profile.masters_percent == null) return { result: "missing", reason: "Add your Master's percentage to check this.", needs: "masters_percent" };
  if (!profile.category) return { result: "missing", reason: "Add your category: the minimum percentage depends on it.", needs: "category" };
  const level = s.levels.find((l) => l.categories.includes(profile.category));
  if (!level) return { result: "unknown", reason: `No percentage threshold is stated for category ${profile.category}.` };
  if (profile.masters_percent >= level.min_percent) return { result: "pass", reason: `Master's ${profile.masters_percent}% meets the ${level.min_percent}% minimum for ${profile.category}.` };
  return { result: "fail", reason: `Master's ${profile.masters_percent}% is below the ${level.min_percent}% minimum for ${profile.category}.` };
}

function evalQualification(rule, profile) {
  const s = rule.structured;
  if (s.kind === "qualification" && s.min_level) {
    if (!profile.highest_qualification) return { result: "missing", reason: "Add your highest qualification to check this.", needs: "highest_qualification" };
    const ok = QUAL_RANK[profile.highest_qualification] >= QUAL_RANK[s.min_level];
    return ok
      ? { result: "pass", reason: `Your qualification (${profile.highest_qualification}) meets the minimum (${s.min_level} or equivalent).` }
      : { result: "fail", reason: `Your highest qualification (${profile.highest_qualification}) is below the required ${s.min_level}.` };
  }
  if (s.kind === "qualification_any") {
    const optA = [];
    const needsA = [];
    const pct = Math.max(profile.graduation_percent ?? -1, profile.masters_percent ?? -1);
    const hasGrad = profile.highest_qualification && QUAL_RANK[profile.highest_qualification] >= QUAL_RANK.graduate;
    if (!profile.highest_qualification) needsA.push("highest_qualification");
    if (pct < 0) needsA.push("graduation_percent");
    if (profile.has_bed == null) needsA.push("has_bed");
    const aMet = hasGrad && pct >= 50 && profile.has_bed === true;
    const aFalse = (profile.highest_qualification && !hasGrad) || (pct >= 0 && pct < 50) || profile.has_bed === false;
    const bKnown = profile.has_baed_or_bsced != null;
    const bMet = profile.has_baed_or_bsced === true;
    if (aMet || bMet) return { result: "pass", reason: "You meet one of the stated routes: graduate/PG at 50% with B.Ed, or B.A.Ed/B.Sc.Ed." };
    if (aFalse && bKnown && !bMet) return { result: "fail", reason: "You do not meet either stated route (graduate/PG at 50% with B.Ed, or B.A.Ed/B.Sc.Ed)." };
    const need = [...needsA, ...(bKnown ? [] : ["has_baed_or_bsced"])];
    return { result: "missing", reason: `Add ${need.join(", ")} to check this.`, needs: need[0] };
  }
  return { result: "unknown", reason: "This qualification rule has no structured form yet." };
}

// A yes/no fact the candidate states (e.g. holds a law degree). Null = not stated.
// Bengali reading, writing and speaking. Nepali mother-tongue candidates are exempt from it.
function evalLanguage(rule, profile) {
  const s = rule.structured;
  if (profile.nepali_mother_tongue === true) return { result: "pass", reason: `${s.label}: exempt, as a Nepali mother-tongue candidate.` };
  if (profile.bengali_ability === true) return { result: "pass", reason: `${s.label}: yes.` };
  if (profile.bengali_ability === false && profile.nepali_mother_tongue === false) return { result: "fail", reason: `${s.label}: no, and you are not a Nepali mother-tongue candidate. This is required.` };
  if (profile.bengali_ability == null) return { result: "missing", reason: `Tell Apexia: ${s.label}.`, needs: "bengali_ability" };
  return { result: "missing", reason: "Tell Apexia whether your mother tongue is Nepali. Nepali mother-tongue candidates are exempt from the Bengali requirement.", needs: "nepali_mother_tongue" };
}

// Attempt limits, counted per examination. General candidates: general_max. Reserved categories: reserved_max,
// but which categories those are is not named in the reviewed source, so beyond general_max they are unknown.
function evalAttempts(rule, profile) {
  const s = rule.structured;
  const n = profile.exam_attempts?.[s.exam_slug];
  if (n == null) return { result: "missing", reason: "Tell Apexia how many times you have already appeared for this examination (0 if none).", needs: `exam_attempts.${s.exam_slug}` };
  if (n < s.general_max) return { result: "pass", reason: `You have used ${n} attempt(s), fewer than the ${s.general_max} allowed for every category.` };
  if (profile.category == null) return { result: "missing", reason: "Tell Apexia your category: the attempt limit depends on it.", needs: "category" };
  if (profile.category === "general") return { result: "fail", reason: `You have used ${n} attempt(s). General candidates may attempt this examination ${s.general_max} times.` };
  return { result: "unknown", reason: `You have used ${n} attempt(s). Whether your category may attempt ${s.reserved_max} times is not named in the reviewed source. ${s.reserved_note}` };
}

function evalFlag(rule, profile) {
  const s = rule.structured;
  const v = profile[s.field];
  if (v == null) return { result: "missing", reason: `Tell Apexia: ${s.label}.`, needs: s.field };
  return v === true ? { result: "pass", reason: `${s.label}: yes.` } : { result: "fail", reason: `${s.label}: no. This is required.` };
}

// A date the candidate states must be on or before a published cutoff (e.g. enrolment as advocate on a date).
function evalDateBefore(rule, profile) {
  const s = rule.structured;
  const d = profile[s.field];
  if (!d) return { result: "missing", reason: `Add ${s.label} to check this.`, needs: s.field };
  return d <= s.cutoff
    ? { result: "pass", reason: `${s.label} ${d} is on or before ${s.cutoff}.` }
    : { result: "fail", reason: `${s.label} ${d} is after ${s.cutoff}. This is required on ${s.cutoff}.` };
}

// Evaluate one rule for one profile. Output keeps provenance so every line can cite its source.
export function evaluateRule(rule, profile) {
  const base = { id: rule.id, criterion: rule.criterion, verification: rule.verification, source: rule.source, cycle: rule.cycle?.label || null, advert_no: rule.cycle?.advert_no || null, unverified: [] };
  if (rule.verification === "CANNOT BE DETERMINED" || rule.verification === "NOT PUBLISHED" || rule.verification === "NOT ACCESSIBLE" || !rule.structured) {
    return { ...base, result: "unknown", reason: rule.reason || "No verified structured criterion is available for this rule." };
  }
  if (rule.verification === "CONFLICTING" && !rule.structured.readings) return { ...base, result: "unknown", reason: "Sources conflict on this criterion; both values are shown in the record." };
  if (rule.structured.kind === "notice") return { ...base, result: "notice", reason: "Notice, not a criterion." };
  let out;
  if (rule.structured.kind === "profile_flag") out = evalFlag(rule, profile);
  else if (rule.structured.kind === "date_before") out = evalDateBefore(rule, profile);
  else if (rule.structured.kind === "physical") out = { result: "unknown", reason: `${rule.structured.label}: not checked by Apexia. Judged by the Commission.` };
  else if (rule.structured.kind === "age" && rule.structured.readings) out = evalAgeReadings(rule, profile);
  else if (rule.structured.kind === "age") out = evalAge(rule, profile);
  else if (rule.structured.kind === "percent_qualification") out = evalPercent(rule, profile);
  else if (rule.structured.kind === "language") out = evalLanguage(rule, profile);
  else if (rule.structured.kind === "attempt_limit") out = evalAttempts(rule, profile);
  else if (rule.structured.kind === "qualification" || rule.structured.kind === "qualification_any") out = evalQualification(rule, profile);
  else out = { result: "unknown", reason: `Unsupported rule kind ${rule.structured.kind}.` };
  if (rule.structured.unmodelled?.length) base.unverified.push(...rule.structured.unmodelled.map((u) => `Not checked by Apexia: ${u}`));
  if (rule.structured.kind === "percent_qualification") base.unverified.push("Subject: must match the candidate's post-graduation subject (subject list not modelled).");
  return { ...base, ...out };
}

// ---------------------------------------------------------------- exam verdict
// The recruitment cycle (advertisement) whose rules govern an examination's result. Rules belong to one cycle; a
// published (OPEN or UPCOMING) window governs only through its own cycle_id. A live window with no cycle_id governs
// nothing ("__unbound__"), so no older cycle's conditions are applied to a new advertisement.
// With no live window, the latest recorded cycle is evaluated and labelled as a closed or historical cycle.
export function governingCycle(slug, rules, windows, today) {
  const w = windowState(slug, windows, today);
  const win = w.id ? windows.find((x) => x.id === w.id) : null;
  if (w.state === "OPEN" || w.state === "UPCOMING") return { id: win?.cycle_id || "__unbound__", fromWindow: true };
  if (win?.cycle_id) return { id: win.cycle_id, fromWindow: true };
  const recs = rules.filter((r) => r.exam_slug === slug && r.cycle?.id && r.scope !== "recruitment")
    .sort((a, b) => (b.cycle.issued_on || "").localeCompare(a.cycle.issued_on || ""));
  return { id: recs[0]?.cycle.id || null, fromWindow: false };
}

// Recruitment-cycle state for an examination, derived from its published windows and recorded rule cycles.
// OPEN: a published window is open today. UPCOMING: published, opens later. CLOSED: the window closed (historical
// for new applications). WINDOW_NOT_VERIFIED: rules exist for a cycle but no window is verified.
// NO_VERIFIED_CYCLE: no advertisement is recorded. Eligibility for a non-OPEN cycle is never an application today.
export function cycleState(slug, rules, windows, today) {
  const w = windowState(slug, windows, today);
  const gov = governingCycle(slug, rules, windows, today);
  const rec = gov.id && gov.id !== "__unbound__" ? rules.find((r) => r.exam_slug === slug && r.cycle?.id === gov.id) : null;
  const cycle = rec ? { id: rec.cycle.id, label: rec.cycle.label, advert_no: rec.cycle.advert_no || null } : null;
  if ((w.state === "OPEN" || w.state === "UPCOMING") && !cycle) {
    return { state: "RULES_NOT_RECORDED", label: "Published advertisement with no verified rules yet. Earlier advertisements' rules are not applied.", cycle: gov.id === "__unbound__" ? null : { id: gov.id, label: null, advert_no: null } };
  }
  if (w.state === "OPEN") return { state: "OPEN", label: "Current application window open (published)", cycle };
  if (w.state === "UPCOMING") return { state: "UPCOMING", label: "Officially published cycle: window opens later", cycle };
  if (w.state === "CLOSED") return { state: "CLOSED", label: "Closed recruitment cycle (not an application today)", cycle };
  if (cycle) return { state: "WINDOW_NOT_VERIFIED", label: "Advertisement rules recorded; application window not verified", cycle };
  return { state: "NO_VERIFIED_CYCLE", label: "No verified new advertisement", cycle: null };
}

export function evaluateExam(exam, profile, ctx) {
  const { rules, windows, today, coverage } = ctx;
  // Only the rules of the governing cycle apply. Rules of other advertisements never apply to this result.
  const gov = governingCycle(exam.slug, rules, windows, today);
  const mine = rules.filter((r) => r.exam_slug === exam.slug && (gov.id === null ? false : r.cycle?.id === gov.id));
  // 'recruitment'-scope rules (e.g. a TET pass for a post) are context, not the exam's own eligibility.
  // 'notice' records (dates, amendments) are not criteria.
  const examRules = mine.filter((r) => r.scope !== "recruitment" && r.structured?.kind !== "notice");
  // Rules with `choice: { set, option }` are alternatives. A candidate may qualify under any option
  // (e.g. WBCS Group A, B, C or D, each with its own age). The set passes if one option passes completely;
  // it fails only if every option fails; otherwise it is missing or unknown. Never a silent choice.
  const plainRules = examRules.filter((r) => !r.choice);
  const choiceRules = examRules.filter((r) => r.choice);
  const criteria = plainRules.map((r) => evaluateRule(r, profile));
  for (const set of [...new Set(choiceRules.map((r) => r.choice.set))]) {
    const options = [...new Set(choiceRules.filter((r) => r.choice.set === set).map((r) => r.choice.option))].map((opt) => {
      const rs = choiceRules.filter((r) => r.choice.set === set && r.choice.option === opt).map((r) => evaluateRule(r, profile));
      const res = rs.some((c) => c.result === "fail") ? "fail" : rs.every((c) => c.result === "pass") ? "pass" : rs.some((c) => c.result === "missing") ? "missing" : "unknown";
      return { option: opt, result: res, criteria: rs, needs: rs.find((c) => c.needs)?.needs || null };
    });
    const res = options.some((o) => o.result === "pass") ? "pass" : options.every((o) => o.result === "fail") ? "fail" : options.some((o) => o.result === "missing") ? "missing" : "unknown";
    const passing = options.filter((o) => o.result === "pass").map((o) => o.option);
    const text = options.map((o) => `${o.option}: ${o.result}`).join("; ");
    criteria.push({
      id: `choice:${set}`, criterion: set, verification: null, source: null, cycle: null, advert_no: null,
      result: res, needs: options.find((o) => o.needs)?.needs || null,
      reason: res === "pass" ? `Eligible under option(s) ${passing.join(", ")} (${text}).` : `No option is fully met (${text}).`,
      unverified: options.flatMap((o) => o.criteria.flatMap((c) => c.unverified)),
      options,
    });
  }
  const evaluable = criteria.filter((c) => ["pass", "fail", "missing"].includes(c.result));
  const fails = criteria.filter((c) => c.result === "fail");
  const missing = criteria.filter((c) => c.result === "missing");
  const unknown = criteria.filter((c) => c.result === "unknown");
  const unverified = criteria.flatMap((c) => c.unverified);
  let verdict;
  if (fails.length) verdict = "not_eligible";
  else if (evaluable.length === 0) verdict = "undetermined";
  else if (criteria.every((c) => c.result === "pass") && unknown.length === 0 && unverified.length === 0) verdict = "eligible";
  else verdict = "potentially_eligible";
  const window = windowState(exam.slug, windows, today);
  const cov = coverage.find((c) => c.exam_slug === exam.slug) || null;
  const context = mine.filter((r) => r.scope === "recruitment" || r.scope === "post").map((r) => ({ id: r.id, text: r.text, source: r.source }));
  return {
    slug: exam.slug,
    name: exam.name,
    verdict,
    outcome: outcomeOf(verdict),
    criteria,
    missing: [...new Set(missing.map((m) => m.needs).filter(Boolean))],
    unknown: unknown.map((u) => ({ id: u.id, reason: u.reason })),
    unverified,
    window,
    cycle: cycleState(exam.slug, rules, windows, today),
    coverage: cov?.coverage || "CANNOT BE DETERMINED",
    context,
    rule_sources: [...new Map(examRules.filter((r) => r.source?.url).map((r) => [r.source.url, { label: `${r.source.publisher}: ${r.source.document}`, url: r.source.url }])).values()],
  };
}

// ---------------------------------------------------------------- windows
export function windowState(slug, windows, today) {
  const ws = windows.filter((w) => w.exam_slug === slug);
  if (!ws.length) return { state: "NOT PUBLISHED", close: null, open: null, sources: [], legal: [] };
  // earliest upcoming or open window first; if all closed, the latest closed
  const sorted = [...ws].sort((a, b) => (a.close || "9999").localeCompare(b.close || "9999"));
  const live = sorted.find((w) => w.close && w.close >= today);
  const w = live || sorted[sorted.length - 1];
  if (!w.close) return { state: "NOT PUBLISHED", close: null, open: w.open, sources: [w.source], legal: w.legal || [] };
  if (w.close < today) return { state: "CLOSED", close: w.close, open: w.open, sources: [w.source], id: w.id, legal: w.legal || [] };
  if (w.open && today < w.open) return { state: "UPCOMING", close: w.close, open: w.open, sources: [w.source], id: w.id, legal: w.legal || [] };
  return { state: "OPEN", close: w.close, open: w.open, openPublished: !!w.open, sources: [w.source], id: w.id, legal: w.legal || [] };
}

// ---------------------------------------------------------------- lists
// Apply today: eligible AND an open published window. Nothing else.
export function applyToday(results) {
  return results
    .filter((r) => r.verdict === "eligible" && r.window.state === "OPEN")
    .sort((a, b) => a.window.close.localeCompare(b.window.close) || a.name.localeCompare(b.name));
}

// Dashboard sections (AGENT DECISION: closing soon = open window closing within CLOSING_SOON_DAYS).
// The four OUTCOME sections partition the exams: each exam is in exactly one of
//   open (ELIGIBLE and window OPEN), eligibleNoWindow (ELIGIBLE, any other window state),
//   ineligible (NOT ELIGIBLE), cannot (CANNOT BE DETERMINED).
// The two DATE sections (upcoming, closingSoon) are views of published windows and may repeat an exam;
// every row in them still shows its outcome.
export const CLOSING_SOON_DAYS = 7;  // M3 directive: closing within seven days
export function dashboardSections(results, today, closingDays = CLOSING_SOON_DAYS) {
  const byName = (a, b) => a.name.localeCompare(b.name);
  const byClose = (a, b) => (a.window.close || "9999").localeCompare(b.window.close || "9999") || byName(a, b);
  const out = (r) => outcomeOf(r.verdict);
  const soonLimit = addDays(today, closingDays);
  return {
    open: results.filter((r) => out(r) === "ELIGIBLE" && r.window.state === "OPEN").sort(byClose),
    eligibleNoWindow: results.filter((r) => out(r) === "ELIGIBLE" && r.window.state !== "OPEN").sort(byName),
    upcoming: results.filter((r) => r.window.state === "UPCOMING").sort((a, b) => (a.window.open || "9999").localeCompare(b.window.open || "9999") || byName(a, b)),
    closingSoon: results.filter((r) => r.window.state === "OPEN" && r.window.close && r.window.close <= soonLimit).sort(byClose),
    ineligible: results.filter((r) => out(r) === "NOT ELIGIBLE").sort(byName),
    cannot: results.filter((r) => out(r) === "CANNOT BE DETERMINED").sort(byName),
  };
}

const VERDICT_ORDER = { eligible: 0, potentially_eligible: 1, undetermined: 2, not_eligible: 3 };
export function rankAll(results) {
  return [...results].sort((a, b) =>
    VERDICT_ORDER[a.verdict] - VERDICT_ORDER[b.verdict] ||
    (a.window.close || "9999").localeCompare(b.window.close || "9999") ||
    a.name.localeCompare(b.name));
}

// The sentence shown beside each apply-today item. Built only from the rule reasons that passed
// and the published window close date; nothing is inferred.
export function justification(r) {
  const passes = r.criteria.filter((c) => c.result === "pass").map((c) => c.reason).filter(Boolean);
  const basis = passes.length ? passes.join(" ") : "Every criterion Apexia holds for this exam is met.";
  return `Eligible on the rules you entered: ${basis} The published application window closes on ${r.window.close}.`;
}

// Calendar: published dates only, within [today, today + months).
// The calendar horizon. Both the browser and the build use this constant; change it here only.
export const CALENDAR_MONTHS = 12;
export function calendarEvents(windows, rules, today, months = CALENDAR_MONTHS) {
  const end = addMonths(today, months);
  const ev = [];
  for (const w of windows) {
    if (w.open) ev.push({ date: w.open, kind: "window opens", label: w.label, exam_slug: w.exam_slug, source: w.source });
    if (w.close) ev.push({ date: w.close, kind: "closes", label: w.label, exam_slug: w.exam_slug, source: w.source });
  }
  for (const r of rules) {
    if (r.cycle?.test_date) ev.push({ date: r.cycle.test_date, kind: "examination date", label: r.cycle.label, exam_slug: r.exam_slug, source: r.source });
  }
  return ev.filter((e) => e.date >= today && e.date < end).sort((a, b) => a.date.localeCompare(b.date) || a.label.localeCompare(b.label));
}

// Calendar arithmetic on YYYY-MM-DD strings, done in UTC so no local timezone can shift the result.
export function addDays(iso, n) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + n));
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, "0")}-${String(dt.getUTCDate()).padStart(2, "0")}`;
}

// Personal timeline (blueprint M3 scope 4): what closes within `days`, what opened within the last `days`,
// and which results are awaited. Only published window dates and the candidate's own entries are used.
// Boundaries are inclusive and compared as YYYY-MM-DD strings:
//   closes:  today <= close <= today + days      (a close before today is past; not listed)
//   opened:  today - days <= open <= today        (a future open date is not "opened" yet)
//   awaited: the candidate recorded an application or exam date and no result date. Never a guessed result date.
export function personalTimeline(exams, windows, milestones, today, days = 7) {
  const horizon = addDays(today, days);
  const back = addDays(today, -days);
  const closes = [];
  const opened = [];
  for (const w of windows) {
    const exam = exams.find((e) => e.slug === w.exam_slug);
    if (!exam) continue;
    if (w.close && w.close >= today && w.close <= horizon) closes.push({ slug: w.exam_slug, name: exam.name, date: w.close, label: w.label, source: w.source });
    if (w.open && w.open >= back && w.open <= today) opened.push({ slug: w.exam_slug, name: exam.name, date: w.open, label: w.label, source: w.source });
  }
  const awaited = [];
  for (const exam of exams) {
    const m = milestones?.[exam.slug] || {};
    if ((m.applied_on || m.exam_on) && !m.result_on) {
      awaited.push({ slug: exam.slug, name: exam.name, applied_on: m.applied_on || null, exam_on: m.exam_on || null });
    }
  }
  const byDate = (a, b) => a.date.localeCompare(b.date) || a.name.localeCompare(b.name);
  return { closes: closes.sort(byDate), opened: opened.sort(byDate), awaited: awaited.sort((a, b) => a.name.localeCompare(b.name)) };
}

// Adds calendar months and clamps the day to the target month's length (31 Jan + 1 month = 28/29 Feb, not 3 Mar).
export function addMonths(iso, n) {
  const [y, m, d] = iso.split("-").map(Number);
  const target = new Date(Date.UTC(y, m - 1 + n, 1));
  const ty = target.getUTCFullYear(), tm = target.getUTCMonth();
  const lastDay = new Date(Date.UTC(ty, tm + 1, 0)).getUTCDate();
  const day = Math.min(d, lastDay);
  return `${ty}-${String(tm + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

// ---------------------------------------------------------------- journey
// Seven stages per exam. Each stage states what is known and its source; nothing is inferred.
export const STAGES = ["Discover", "Qualify", "Prepare", "Apply", "Admit", "Result", "Next step"];
// Official preparation documents recorded for an exam (scheme/syllabus PDFs). Each entry carries its source.
// Only entries with a retained or senior-reviewed official URL are listed. Topic-level syllabus is NOT modelled.
export const PREP_REFERENCES = {
  "misc-services": [{
    label: "Miscellaneous Services Recruitment Examination 13/2024: Scheme and Syllabus (West Bengal Public Service Commission)",
    url: "https://psc.wb.gov.in/Download?param1=20260425210212_SCHEME_SYLLABUS_13_2024.pdf&param2=advertisement",
    note: "Official scheme and syllabus document (senior-developer review). Topic-level syllabus is not modelled by Apexia.",
    kind: "stage",
  }],
  wbcs: [{
    label: "WBCS (Exe.) etc. Examination, 2024: Scheme and Syllabus (West Bengal Public Service Commission)",
    url: "https://psc.wb.gov.in/Download?param1=20251114121739_SCHEME_SYLLABUS-2024_Final.pdf&param2=advertisement",
    note: "Official scheme and syllabus document (senior-developer review; 59 pages). Topic-level syllabus is not modelled by Apexia.",
    kind: "stage",
  }],
};

export function journey(exam, result, syllabus, milestones, today) {
  const m = milestones?.[exam.slug] || {};
  const stages = [];
  stages.push({ stage: "Discover", state: "verified", text: `${exam.name}. Listed in the official Jobs data.` });
  const qv = result.verdict;
  stages.push({
    stage: "Qualify",
    state: qv === "eligible" ? "verified" : qv === "not_eligible" ? "blocked" : qv === "potentially_eligible" ? "partial" : "unknown",
    text: { eligible: "Every checked criterion is met by your profile.", potentially_eligible: "Some criteria need your details or an official rule Apexia does not yet hold.", not_eligible: "A verified criterion is not met. See the explanation.", undetermined: "No verified eligibility rule is available for this exam yet." }[qv],
  });
  stages.push({ stage: "Prepare", state: syllabus?.topics ? "verified" : "unknown", text: syllabus?.topics ? `${syllabus.topics} topics published.` : "No topic-level syllabus is published in this record. Preparation hooks will attach here when topics are verified." });
  const w = result.window;
  stages.push({ stage: "Apply", state: w.state === "OPEN" ? "verified" : w.state === "NOT PUBLISHED" ? "unknown" : "closed", text: w.state === "NOT PUBLISHED" ? "No application window is published for this exam." : w.state === "CLOSED" ? `Applications closed on ${w.close}.` : w.state === "UPCOMING" ? `Opens ${w.open}; closes ${w.close}.` : `Open until ${w.close}${w.openPublished ? "" : " (opening date not published)"}.`, source: w.sources?.[0] || null });
  stages.push({ stage: "Admit", state: m.admit_card_on ? "recorded" : "unknown", text: m.admit_card_on ? `Admit card recorded by you on ${m.admit_card_on}.` : "No admit-card date is published for this exam." });
  stages.push({ stage: "Result", state: m.result_on ? "recorded" : "unknown", text: m.result_on ? `Result recorded by you on ${m.result_on}.` : "No result date is published for this exam." });
  const next = nextStep(result, m, today);
  stages.push({ stage: "Next step", state: "info", text: next });
  // Official links per stage. Only URLs recorded in the corpus or the retained notices are used.
  // Stages with no recorded page say so, rather than pointing somewhere else.
  const auth = officialLinks(exam);
  const wl = w.sources?.[0]?.url ? [{ label: `${w.sources[0].publisher}: ${w.sources[0].document || "notice"}`, url: w.sources[0].url, kind: "stage" }] : [];
  // kind "stage": a dedicated official notice for this exam. kind "authority": the authority's general home page,
  // which is NOT an admit-card, result or application page. A stage with neither has no verified official page.
  const ruleLinks = (result.rule_sources || []).map((l) => ({ ...l, kind: "stage" }));
  const map = {
    Discover:    { links: auth, note: auth.length ? "General authority home page. No exam-specific page is recorded." : "No official page is recorded for this authority." },
    Qualify:     { links: ruleLinks, note: ruleLinks.length ? "Official notification the rule came from." : "No official notification rule is recorded for this exam." },
    Prepare:     PREP_REFERENCES[exam.slug]?.length
      ? { links: PREP_REFERENCES[exam.slug].map((p) => ({ label: p.label, url: p.url, kind: p.kind })), note: PREP_REFERENCES[exam.slug][0].note }
      : { links: [], note: "No official preparation or syllabus page is recorded for this exam." },
    Apply:       { links: wl, note: wl.length ? "Official notice for the published window." : "No official notice is recorded for the application window." },
    Admit:       { links: auth, note: auth.length ? "General authority home page. It is not an admit-card page; none is recorded." : "No official admit-card page is recorded." },
    Result:      { links: auth, note: auth.length ? "General authority home page. It is not a result page; none is recorded." : "No official result page is recorded." },
    "Next step": { links: auth, note: auth.length ? "General authority home page. Check the official notices for the next stage." : "No official next-step page is recorded." },
  };
  for (const st of stages) Object.assign(st, map[st.stage] || { links: [], note: "" });
  return stages;
}

// Official URLs for an exam: its authorities' recorded homepages, active https hosts first. A legacy host is kept
// but labelled, so it is never presented as current.
export function officialLinks(exam) {
  return (exam.authorities || [])
    .filter((a) => typeof a.url === "string" && /^https?:\/\//.test(a.url))
    .sort((x, y) => (x.status === "active" ? 0 : 1) - (y.status === "active" ? 0 : 1))
    .slice(0, 2)
    .map((a) => ({ label: `${a.name}${a.status === "active" ? "" : " (legacy host)"}`, url: a.url, kind: "authority" }));
}

export function nextStep(result, m, today) {
  if (m.result_on) return "Result recorded. Check the official notice for the next stage.";
  if (m.admit_card_on) return "Admit card recorded. Keep it for the examination date once published.";
  if (m.applied_on) return "Application recorded. Watch for the admit card; nothing more is published yet.";
  if (result.verdict === "eligible" && result.window.state === "OPEN") return `Apply before ${result.window.close} on the official site.`;
  if (result.verdict === "eligible") return "Eligible on the rules you have. Apply when a window is published.";
  if (result.verdict === "potentially_eligible") return result.missing.length ? `Add ${result.missing.join(", ")} to your profile to check eligibility.` : "Check the official notice for criteria Apexia does not yet hold.";
  if (result.verdict === "not_eligible") return "Not eligible on the rule shown. Other exams may fit your profile.";
  return "No verified eligibility rule yet. Check the official notice.";
}

// ---------------------------------------------------------------- calendar grid (M3 scope 7)
// Month cells for one calendar month. Weeks start on Sunday. null marks a day outside the month.
export function monthCells(year, month) {
  const lead = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(`${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`);
  while (cells.length % 7) cells.push(null);
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

// First day of the month containing an ISO date.
export function monthStart(iso) { return `${iso.slice(0, 7)}-01`; }

const MILESTONE_KIND = { applied_on: "you applied", admit_card_on: "your admit card", exam_on: "your exam", result_on: "your result" };

// Every dated item in the grid window [monthStart(today), monthStart(today) + months).
// Official dates come only from published windows and rule test dates. The candidate's own milestones are
// marked personal and are never presented as official dates. Each event is classified against `today`:
//   state: "completed" (before today), "today", "upcoming"
//   closingSoon: a close date from today up to today + closingDays (inclusive)
export function gridEvents(exams, windows, rules, milestones, today, months = CALENDAR_MONTHS, closingDays = CLOSING_SOON_DAYS) {
  const from = monthStart(today);
  const to = addMonths(from, months);
  const horizon = addDays(today, closingDays);
  const nameOf = (slug) => exams.find((e) => e.slug === slug)?.name || slug;
  const ev = [];
  for (const w of windows) {
    if (w.open) ev.push({ date: w.open, kind: "window opens", label: w.label, exam_slug: w.exam_slug, source: w.source, personal: false });
    if (w.close) ev.push({ date: w.close, kind: "closes", label: w.label, exam_slug: w.exam_slug, source: w.source, personal: false });
  }
  for (const r of rules) {
    if (r.cycle?.test_date) ev.push({ date: r.cycle.test_date, kind: "examination date", label: r.cycle.label, exam_slug: r.exam_slug, source: r.source, personal: false });
  }
  for (const exam of exams) {
    const m = milestones?.[exam.slug] || {};
    for (const key of MILESTONE_KEYS) {
      if (m[key]) ev.push({ date: m[key], kind: MILESTONE_KIND[key], label: nameOf(exam.slug), exam_slug: exam.slug, source: null, personal: true });
    }
  }
  return ev
    .filter((e) => e.date >= from && e.date < to)
    .map((e) => ({
      ...e,
      state: e.date < today ? "completed" : e.date === today ? "today" : "upcoming",
      closingSoon: e.kind === "closes" && e.date >= today && e.date <= horizon,
    }))
    .sort((a, b) => a.date.localeCompare(b.date) || a.label.localeCompare(b.label) || a.kind.localeCompare(b.kind));
}
