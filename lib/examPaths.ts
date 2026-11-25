/* 🧭 Exam → Syllabus Path (Step 537, owner mandate).
   The Learn library holds EVERYTHING (260+ Maths topics). No student should
   have to guess which parts THEIR exam needs. Each exam maps to a syllabus
   profile; profiles assign every Maths unit a priority:
   🔴 MUST DO (core of the paper) · 🟡 IMPORTANT (regular marks) ·
   🟢 IF TIME PERMITS (merit/boost). Units not listed are NOT in that exam's
   path — hidden here, still open in the full library for the curious.
   Profiles are syllabus-shape data (which topics an exam tests), never
   official dates/vacancies — those stay source-verified as always. */

import { mathsUnits } from "./mathsUniverse";
import { reasoningUnits } from "./reasoningUniverse";
import { scienceUnits } from "./scienceUniverse";
import { englishUnits } from "./englishUniverse";
import { gkUnits } from "./gkUniverse";
import type { Exam } from "./exams";
import { exportedPriority } from "./syllabusExport";

export type Priority = "must" | "important" | "advanced";
export const PRIORITY_META: Record<Priority, { chip: string; label: string }> = {
  must: { chip: "🔴 MUST DO", label: "Must Do — the heart of your paper" },
  important: { chip: "🟡 IMPORTANT", label: "Important — regular marks here" },
  advanced: { chip: "🟢 IF TIME PERMITS", label: "If Time Permits — merit boosters" },
};

type Profile = { id: string; label: string; maths: Partial<Record<string, Priority>>; reasoning: Partial<Record<string, Priority>> };

/* Highest priority always wins: buildProfile applies must → important →
   advanced, and a unit already claimed by a higher tier is never downgraded
   (flaw-sweep Step 538: duplicates previously demoted 🔴 units to 🟡). */
const M = (units: string[], p: Priority, into: Partial<Record<string, Priority>>) => units.forEach((u) => { if (!(u in into)) into[u] = p; });

function buildProfile(id: string, label: string, must: string[], important: string[], advanced: string[], rMust: string[] = [], rImportant: string[] = [], rAdvanced: string[] = []): Profile {
  const maths: Partial<Record<string, Priority>> = {};
  M(must, "must", maths); M(important, "important", maths); M(advanced, "advanced", maths);
  const reasoning: Partial<Record<string, Priority>> = {};
  M(rMust, "must", reasoning); M(rImportant, "important", reasoning); M(rAdvanced, "advanced", reasoning);
  return { id, label, maths, reasoning };
}

const R_CORE = ["rx-number-series", "rx-letter-series", "rx-coding", "rx-blood-direction", "rx-order-seating", "rx-analogy-class"];
const R_PLUS = ["rx-alpha-series", "rx-syllogism", "rx-nonverbal", "rx-verbal-misc", "rx-arith-reason", "rx-clock-calendar-r"];

const ARITH_CORE = ["number-system", "fractions-deep", "hcf-lcm", "percentage-world", "split-percentage", "ratio-mixture", "profit-world", "interest-world", "time-work-speed", "average-data", "split-arith"];
const ARITH_PLUS = ["vedic-speed", "arith-drills", "age-clock-calendar", "word-vault", "di-vault", "arith-vault-2"];
const SHAPES_CORE = ["mensuration-2d", "mensuration-3d", "split-geo-trig"];
const ALGEBRA_CORE = ["algebra", "split-algebra"];

export const PROFILES: Profile[] = [
  buildProfile("foundation", "Foundation Exams (Group D · Constable · Fire · Ward/Attendant level)",
    [...ARITH_CORE],
    [...ARITH_PLUS, "mensuration-2d"],
    ["mensuration-3d", "algebra"],
    [...R_CORE, "rx-alpha-series", "rx-arith-reason"], [...R_PLUS], ["rx-inequalities", "rx-input-output", "rx-venn-eligibility"]),
  buildProfile("clerkship", "PSC Clerkship / Miscellaneous / Food & Office Exams",
    [...ARITH_CORE, ...SHAPES_CORE, ...ALGEBRA_CORE],
    [...ARITH_PLUS, "geometry", "stats-adv", "advanced-arith", "marathon-arith", "algebra-drills"],
    ["geometry-drills", "number-theory-adv", "geo-proof", "wbcs-final-maths", "tax-banking-maths"],
    [...R_CORE, ...R_PLUS], ["rx-inequalities", "rx-venn-eligibility"], ["rx-input-output"]),
  buildProfile("wbcs", "WBCS (Executive) & Top PSC Exams",
    [...ARITH_CORE, ...SHAPES_CORE, ...ALGEBRA_CORE, "geometry", "algebra-drills", "geometry-drills", "advanced-arith", "stats-adv", "number-theory-adv", "num-adv-2"],
    [...ARITH_PLUS, "marathon-arith", "marathon-geo", "geo-proof", "algebra-3", "algebra-vault-2", "geo-vault-2", "tax-banking-maths", "split-geo-trig"],
    ["wbcs-final-maths", "formula-vault"],
    [...R_CORE, ...R_PLUS, "rx-inequalities", "rx-venn-eligibility"], ["rx-input-output"], []),
  buildProfile("tet", "Primary / Upper-Primary TET",
    ["tet-maths", "number-system", "fractions-deep", "hcf-lcm", "percentage-world", "split-percentage"],
    ["ratio-mixture", "average-data", "mensuration-2d", "split-arith", "word-vault", "age-clock-calendar"],
    ["profit-world", "interest-world", "time-work-speed", "vedic-speed"],
    ["rx-number-series", "rx-letter-series", "rx-analogy-class", "rx-order-seating", "rx-blood-direction"], ["rx-coding", "rx-alpha-series", "rx-nonverbal", "rx-arith-reason"], ["rx-syllogism", "rx-clock-calendar-r", "rx-inequalities", "rx-input-output", "rx-venn-eligibility", "rx-verbal-misc"]),
  buildProfile("slst", "SSC / SLST & School Service Exams",
    [...ARITH_CORE, ...SHAPES_CORE, ...ALGEBRA_CORE, "geometry", "algebra-drills", "geometry-drills"],
    [...ARITH_PLUS, "advanced-arith", "stats-adv", "marathon-arith", "marathon-geo", "algebra-3"],
    ["number-theory-adv", "geo-proof", "wbcs-final-maths", "formula-vault"],
    [...R_CORE, ...R_PLUS], ["rx-inequalities", "rx-venn-eligibility"], ["rx-input-output"]),
  buildProfile("health-municipal", "Health / Municipal / Technical-Support Exams",
    [...ARITH_CORE],
    [...ARITH_PLUS, "mensuration-2d", "stats-adv", "di-vault"],
    ["mensuration-3d", "algebra", "tax-banking-maths"],
    [...R_CORE], [...R_PLUS], ["rx-inequalities", "rx-input-output", "rx-venn-eligibility"]),
];

/* Step 538 expansion: the 10 Reasoning split-lab units join every profile's
   path (highest-priority-wins, applied only where not already claimed). */
const R_LABS_CORE = ["rx-series-lab", "rx-coding-lab", "rx-blood-lab", "rx-direction-lab", "rx-seating-lab", "rx-verbal-lab"];
const R_LABS_DEEP = ["rx-logic-lab", "rx-syllogism-lab", "rx-nonverbal-lab", "rx-judgement-lab", "rx-critical-lab"];
{
  const add = (id: string, list: string[], pr: Priority) => {
    const prof = PROFILES.find((x) => x.id === id); if (!prof) return;
    for (const u of list) if (!(u in prof.reasoning)) prof.reasoning[u] = pr;
  };
  for (const id of ["foundation", "health-municipal"]) { add(id, R_LABS_CORE, "important"); add(id, R_LABS_DEEP, "advanced"); }
  for (const id of ["clerkship", "slst"]) { add(id, R_LABS_CORE, "must"); add(id, R_LABS_DEEP, "important"); }
  add("wbcs", R_LABS_CORE, "must"); add("wbcs", R_LABS_DEEP, "must");
  add("tet", ["rx-nonverbal-lab", "rx-verbal-lab", "rx-series-lab"], "important");
  add("tet", ["rx-coding-lab", "rx-blood-lab", "rx-direction-lab", "rx-seating-lab", "rx-logic-lab", "rx-syllogism-lab", "rx-judgement-lab"], "advanced");
}

{
  const addM = (ids: string[], pr: Priority) => { for (const id of ids) { const prof = PROFILES.find((x) => x.id === id); if (prof && !("commercial-maths-2" in prof.maths)) prof.maths["commercial-maths-2"] = pr; } };
  addM(["clerkship", "slst", "wbcs"], "important"); addM(["foundation", "health-municipal"], "advanced");
}

export function profileForExam(exam: Exam): Profile {
  const s = `${exam.slug} ${exam.family} ${exam.name}`.toLowerCase();
  if (/wbcs|civil service/.test(s)) return PROFILES.find((p) => p.id === "wbcs")!;
  if (/tet|primary|para.?teacher|upper primary/.test(s)) return PROFILES.find((p) => p.id === "tet")!;
  if (/slst|school service|ssc|madhyamik siksha|teacher/.test(s) && !/tet/.test(s)) return PROFILES.find((p) => p.id === "slst")!;
  if (/police|constable|fire|excise|prison|forest guard|group d|group-d|attendant|ward/.test(s)) return PROFILES.find((p) => p.id === "foundation")!;
  if (/health|nurse|medical|municipal|kmc|panchayat|clerk|ldc|uda/.test(s) && /health|nurse|medical|municipal|kmc/.test(s)) return PROFILES.find((p) => p.id === "health-municipal")!;
  return PROFILES.find((p) => p.id === "clerkship")!;
}

export interface PathUnit { slug: string; title: string; icon: string; level: string; topics: number; priority: Priority; firstLesson: string }

export function mathsPathForExam(exam: Exam): { profileLabel: string; units: PathUnit[]; totalTopics: number } {
  const profile = profileForExam(exam);
  const overlay = (slug: string): Priority | undefined => exportedPriority(profile.id, "mathematics", slug) ?? profile.maths[slug];
  const units: PathUnit[] = [];
  for (const u of mathsUnits) {
    const priority = overlay(u.slug);
    if (!priority) continue;
    units.push({ slug: u.slug, title: u.title, icon: u.icon, level: u.level, topics: u.lessons.length, priority, firstLesson: "" });
  }
  const order: Record<Priority, number> = { must: 0, important: 1, advanced: 2 };
  units.sort((a, b) => order[a.priority] - order[b.priority]);
  return { profileLabel: profile.label, units, totalTopics: units.reduce((n, u) => n + u.topics, 0) };
}

export interface RPathUnit { slug: string; title: string; icon: string; level: string; topics: number; priority: Priority }

export function reasoningPathForExam(exam: Exam): { profileLabel: string; units: RPathUnit[]; totalTopics: number } {
  const profile = profileForExam(exam);
  const units: RPathUnit[] = [];
  for (const u of reasoningUnits) {
    const priority = exportedPriority(profile.id, "reasoning", u.slug) ?? profile.reasoning[u.slug];
    if (!priority) continue;
    units.push({ slug: u.slug, title: u.title, icon: u.icon, level: u.level, topics: u.lessons.length, priority });
  }
  const order: Record<Priority, number> = { must: 0, important: 1, advanced: 2 };
  units.sort((a, b) => order[a.priority] - order[b.priority]);
  return { profileLabel: profile.label, units, totalTopics: units.reduce((n, u) => n + u.topics, 0) };
}

/* STEP 540 — Science path per exam profile (same 🔴🟡🟢 law). Units not
   listed are not in that exam's Science path; library stays open. */
export const SCIENCE_PATHS: Record<string, { must: string[]; important: string[]; advanced: string[] }> = {
  foundation: { must: ["sci-measurement-motion", "sci-heat-light-sound", "sci-cell-nutrition", "sci-human-body", "sci-health-ecology", "sci-everyday-chem"], important: ["sci-electricity", "sci-chemistry-matter", "sci-biology-lab"], advanced: ["sci-physics-lab", "sci-chemistry-lab", "sci-tet-modern"] },
  clerkship: { must: ["sci-measurement-motion", "sci-heat-light-sound", "sci-electricity", "sci-chemistry-matter", "sci-everyday-chem", "sci-cell-nutrition", "sci-human-body", "sci-health-ecology"], important: ["sci-physics-lab", "sci-chemistry-lab", "sci-biology-lab"], advanced: ["sci-tet-modern"] },
  wbcs: { must: ["sci-measurement-motion", "sci-electricity", "sci-chemistry-matter", "sci-chemistry-lab", "sci-cell-nutrition", "sci-human-body", "sci-health-ecology", "sci-biology-lab"], important: ["sci-heat-light-sound", "sci-everyday-chem", "sci-physics-lab"], advanced: ["sci-tet-modern"] },
  tet: { must: ["sci-tet-modern", "sci-cell-nutrition", "sci-health-ecology", "sci-everyday-chem"], important: ["sci-measurement-motion", "sci-heat-light-sound", "sci-human-body"], advanced: ["sci-electricity", "sci-chemistry-matter", "sci-physics-lab", "sci-chemistry-lab", "sci-biology-lab"] },
  slst: { must: ["sci-measurement-motion", "sci-heat-light-sound", "sci-electricity", "sci-chemistry-matter", "sci-everyday-chem", "sci-cell-nutrition", "sci-human-body", "sci-health-ecology"], important: ["sci-physics-lab", "sci-chemistry-lab", "sci-biology-lab"], advanced: ["sci-tet-modern"] },
  "health-municipal": { must: ["sci-human-body", "sci-health-ecology", "sci-cell-nutrition"], important: ["sci-chemistry-matter", "sci-everyday-chem", "sci-biology-lab", "sci-measurement-motion"], advanced: ["sci-heat-light-sound", "sci-electricity", "sci-physics-lab", "sci-chemistry-lab", "sci-tet-modern"] },
};
{
  const addS = (id: string, slug: string, pr: Priority) => {
    const map = SCIENCE_PATHS[id]; if (!map) return;
    if (map.must.includes(slug) || map.important.includes(slug) || map.advanced.includes(slug)) return;
    map[pr].push(slug);
  };
  addS("health-municipal", "sci-human-deep", "must");
  addS("tet", "sci-life-deep", "important");
  const DEEP = ["sci-thermal-optics", "sci-electricity-2", "sci-chemistry-2", "sci-human-deep", "sci-life-deep"];
  for (const u of DEEP) { addS("wbcs", u, "must"); addS("clerkship", u, "important"); addS("slst", u, "important"); addS("foundation", u, "advanced"); addS("health-municipal", u, "advanced"); addS("tet", u, "advanced"); }
}

export interface SPathUnit { slug: string; title: string; icon: string; level: string; topics: number; priority: Priority }
{
  const addS2 = (id: string, slug: string, pr: Priority) => {
    const map = SCIENCE_PATHS[id]; if (!map) return;
    if (map.must.includes(slug) || map.important.includes(slug) || map.advanced.includes(slug)) return;
    map[pr].push(slug);
  };
  for (const u of ["sci-physics-numlab", "sci-env-deep"]) { addS2("wbcs", u, "must"); addS2("clerkship", u, "important"); addS2("slst", u, "important"); addS2("foundation", u, "important"); addS2("health-municipal", u, "important"); addS2("tet", u, "important"); }
  for (const u of ["sci-wb-gk", "sci-space-defence"]) { addS2("wbcs", u, "important"); addS2("clerkship", u, "important"); addS2("slst", u, "important"); addS2("foundation", u, "advanced"); addS2("health-municipal", u, "advanced"); addS2("tet", u, "advanced"); }
  addS2("tet", "sci-pedagogy", "must"); addS2("slst", "sci-pedagogy", "important");
  for (const id of ["wbcs", "clerkship", "foundation", "health-municipal"]) addS2(id, "sci-pedagogy", "advanced");
}

{
  const addS3 = (id: string, slug: string, pr: Priority) => {
    const map = SCIENCE_PATHS[id]; if (!map) return;
    if (map.must.includes(slug) || map.important.includes(slug) || map.advanced.includes(slug)) return;
    map[pr].push(slug);
  };
  for (const id of ["wbcs", "clerkship", "slst", "foundation", "health-municipal", "tet"]) addS3(id, "sci-vault", "important");
  addS3("wbcs", "sci-genetics-lab", "must"); addS3("wbcs", "sci-wbcs-deep", "must");
  addS3("slst", "sci-genetics-lab", "important"); addS3("slst", "sci-wbcs-deep", "important");
  addS3("clerkship", "sci-genetics-lab", "important"); addS3("clerkship", "sci-wbcs-deep", "advanced");
  addS3("foundation", "sci-genetics-lab", "advanced"); addS3("foundation", "sci-wbcs-deep", "advanced");
  addS3("health-municipal", "sci-genetics-lab", "important"); addS3("health-municipal", "sci-wbcs-deep", "advanced");
  addS3("tet", "sci-genetics-lab", "advanced"); addS3("tet", "sci-wbcs-deep", "advanced");
}

{
  const addS4 = (id: string, slug: string, pr: Priority) => {
    const map = SCIENCE_PATHS[id]; if (!map) return;
    if (map.must.includes(slug) || map.important.includes(slug) || map.advanced.includes(slug)) return;
    map[pr].push(slug);
  };
  for (const u of ["sci-phy-motion-lab", "sci-phy-force-lab", "sci-phy-heat-lab", "sci-phy-wave-lab", "sci-phy-light-lab", "sci-phy-electric-lab"]) {
    addS4("wbcs", u, "must"); addS4("clerkship", u, "important"); addS4("slst", u, "must");
    addS4("foundation", u, "important"); addS4("health-municipal", u, "advanced"); addS4("tet", u, "advanced");
  }
}

{
  const addS5 = (id: string, slug: string, pr: Priority) => {
    const map = SCIENCE_PATHS[id]; if (!map) return;
    if (map.must.includes(slug) || map.important.includes(slug) || map.advanced.includes(slug)) return;
    map[pr].push(slug);
  };
  for (const u of ["sci-chem-matter-lab", "sci-chem-atom-lab", "sci-chem-reaction-lab", "sci-chem-acid-lab", "sci-chem-metal-lab"]) {
    addS5("wbcs", u, "must"); addS5("clerkship", u, "important"); addS5("slst", u, "must");
    addS5("foundation", u, "important"); addS5("tet", u, "advanced");
    addS5("health-municipal", u, u === "sci-chem-acid-lab" ? "must" : "important");
  }
}

{
  const addS6 = (id: string, slug: string, pr: Priority) => {
    const map = SCIENCE_PATHS[id]; if (!map) return;
    if (map.must.includes(slug) || map.important.includes(slug) || map.advanced.includes(slug)) return;
    map[pr].push(slug);
  };
  for (const u of ["sci-bio-cell-lab", "sci-bio-plant-lab", "sci-bio-human-lab", "sci-bio-health-lab", "sci-bio-animal-lab", "sci-bio-eco-lab"]) {
    addS6("wbcs", u, "must"); addS6("clerkship", u, "important"); addS6("slst", u, "must");
    addS6("foundation", u, "important"); addS6("tet", u, "important");
    addS6("health-municipal", u, (u === "sci-bio-human-lab" || u === "sci-bio-health-lab") ? "must" : "important");
  }
}

{
  const addS7 = (id: string, slug: string, pr: Priority) => {
    const map = SCIENCE_PATHS[id]; if (!map) return;
    if (map.must.includes(slug) || map.important.includes(slug) || map.advanced.includes(slug)) return;
    map[pr].push(slug);
  };
  for (const u of ["sci-chem-electro-lab", "sci-chem-equilibrium-lab", "sci-chem-organic2-lab", "sci-chem-materials-lab", "sci-chem-numerical-lab"]) {
    addS7("wbcs", u, "must"); addS7("slst", u, "must"); addS7("clerkship", u, "important");
    addS7("foundation", u, "advanced"); addS7("health-municipal", u, "advanced"); addS7("tet", u, "advanced");
  }
  addS7("health-municipal", "sci-chem-equilibrium-lab", "important");
}

{
  const addS8 = (id: string, slug: string, pr: Priority) => {
    const map = SCIENCE_PATHS[id]; if (!map) return;
    if (map.must.includes(slug) || map.important.includes(slug) || map.advanced.includes(slug)) return;
    map[pr].push(slug);
  };
  for (const u of ["sci-phy-measure-lab", "sci-phy-mechanics2-lab", "sci-phy-thermo-lab", "sci-phy-modern-lab", "sci-phy-numerical2-lab"]) {
    addS8("wbcs", u, "must"); addS8("slst", u, "must"); addS8("clerkship", u, "important");
    addS8("foundation", u, "important"); addS8("health-municipal", u, "advanced"); addS8("tet", u, "advanced");
  }
}

{
  const addS9 = (id: string, slug: string, pr: Priority) => {
    const map = SCIENCE_PATHS[id]; if (!map) return;
    if (map.must.includes(slug) || map.important.includes(slug) || map.advanced.includes(slug)) return;
    map[pr].push(slug);
  };
  for (const u of ["sci-bio-genetics2-lab", "sci-bio-plant2-lab", "sci-bio-microbe2-lab", "sci-bio-human2-lab", "sci-bio-exam-lab"]) {
    addS9("wbcs", u, "must"); addS9("slst", u, "must"); addS9("clerkship", u, "important");
    addS9("foundation", u, "important"); addS9("tet", u, "important");
    addS9("health-municipal", u, (u === "sci-bio-human2-lab" || u === "sci-bio-microbe2-lab") ? "must" : "important");
  }
}

{
  const addSC = (id: string, slug: string, pr: Priority) => {
    const map = SCIENCE_PATHS[id]; if (!map) return;
    if (map.must.includes(slug) || map.important.includes(slug) || map.advanced.includes(slug)) return;
    map[pr].push(slug);
  };
  addSC("wbcs", "sci-closure-lab", "must"); addSC("slst", "sci-closure-lab", "must");
  addSC("clerkship", "sci-closure-lab", "important"); addSC("foundation", "sci-closure-lab", "advanced");
  addSC("health-municipal", "sci-closure-lab", "advanced"); addSC("tet", "sci-closure-lab", "advanced");
}

export function sciencePathForExam(exam: Exam): { profileLabel: string; units: SPathUnit[]; totalTopics: number } {
  const profile = profileForExam(exam);
  const map = SCIENCE_PATHS[profile.id] ?? SCIENCE_PATHS.clerkship;
  const units: SPathUnit[] = [];
  for (const u of scienceUnits) {
    const priority: Priority | undefined = exportedPriority(profile.id, "science", u.slug) ?? (map.must.includes(u.slug) ? "must" : map.important.includes(u.slug) ? "important" : map.advanced.includes(u.slug) ? "advanced" : undefined);
    if (!priority) continue;
    units.push({ slug: u.slug, title: u.title, icon: u.icon, level: u.level, topics: u.lessons.length, priority });
  }
  const order: Record<Priority, number> = { must: 0, important: 1, advanced: 2 };
  units.sort((a, b) => order[a.priority] - order[b.priority]);
  return { profileLabel: profile.label, units, totalTopics: units.reduce((n, u) => n + u.topics, 0) };
}

/* STEP 551 — English path per exam profile (same priority law). */
export const ENGLISH_PATHS: Record<string, { must: string[]; important: string[]; advanced: string[] }> = {
  foundation: { must: ["eng-parts-of-speech", "eng-tense-lab", "eng-articles-determiners", "eng-vocabulary-core", "eng-idioms-confusables", "eng-comprehension-lab", "eng-writing-skills"], important: ["eng-voice-narration", "eng-clause-sentence", "eng-context-spelling", "eng-exam-mastery"], advanced: ["eng-advanced-grammar", "eng-vocabulary-advanced", "eng-descriptive-lab", "eng-deep-vocab-grammar", "eng-writing-complete"] },
  clerkship: { must: ["eng-parts-of-speech", "eng-articles-determiners", "eng-tense-lab", "eng-voice-narration", "eng-clause-sentence", "eng-vocabulary-core", "eng-idioms-confusables", "eng-comprehension-lab", "eng-exam-mastery"], important: ["eng-context-spelling", "eng-writing-skills"], advanced: ["eng-advanced-grammar", "eng-vocabulary-advanced", "eng-descriptive-lab", "eng-deep-vocab-grammar", "eng-writing-complete"] },
  wbcs: { must: ["eng-parts-of-speech", "eng-articles-determiners", "eng-tense-lab", "eng-voice-narration", "eng-clause-sentence", "eng-vocabulary-core", "eng-idioms-confusables", "eng-context-spelling", "eng-comprehension-lab", "eng-writing-skills", "eng-exam-mastery", "eng-advanced-grammar", "eng-vocabulary-advanced", "eng-descriptive-lab", "eng-closure-lab"], important: [], advanced: [] },
  tet: { must: ["eng-parts-of-speech", "eng-tense-lab", "eng-comprehension-lab", "eng-pedagogy-methods", "eng-tet-core"], important: ["eng-articles-determiners", "eng-clause-sentence", "eng-vocabulary-core", "eng-writing-skills"], advanced: ["eng-voice-narration", "eng-idioms-confusables", "eng-context-spelling", "eng-exam-mastery", "eng-advanced-grammar", "eng-vocabulary-advanced", "eng-descriptive-lab", "eng-closure-lab", "eng-deep-vocab-grammar", "eng-writing-complete", "eng-pedagogy-methods", "eng-tet-core"] },
  slst: { must: ["eng-parts-of-speech", "eng-articles-determiners", "eng-tense-lab", "eng-voice-narration", "eng-clause-sentence", "eng-vocabulary-core", "eng-idioms-confusables", "eng-context-spelling", "eng-comprehension-lab", "eng-writing-skills", "eng-exam-mastery", "eng-advanced-grammar", "eng-vocabulary-advanced", "eng-descriptive-lab", "eng-closure-lab"], important: [], advanced: [] },
  "health-municipal": { must: ["eng-parts-of-speech", "eng-tense-lab", "eng-articles-determiners", "eng-vocabulary-core", "eng-comprehension-lab"], important: ["eng-clause-sentence", "eng-idioms-confusables", "eng-writing-skills"], advanced: ["eng-voice-narration", "eng-context-spelling", "eng-exam-mastery", "eng-advanced-grammar", "eng-vocabulary-advanced", "eng-descriptive-lab", "eng-closure-lab", "eng-deep-vocab-grammar", "eng-writing-complete"] },
};

export interface EPathUnit { slug: string; title: string; icon: string; level: string; topics: number; priority: Priority }

export function englishPathForExam(exam: Exam): { profileLabel: string; units: EPathUnit[]; totalTopics: number } {
  const profile = profileForExam(exam);
  const map = ENGLISH_PATHS[profile.id] ?? ENGLISH_PATHS.clerkship;
  const units: EPathUnit[] = [];
  for (const u of englishUnits) {
    const priority: Priority | undefined = exportedPriority(profile.id, "english", u.slug) ?? (map.must.includes(u.slug) ? "must" : map.important.includes(u.slug) ? "important" : map.advanced.includes(u.slug) ? "advanced" : undefined);
    if (!priority) continue;
    units.push({ slug: u.slug, title: u.title, icon: u.icon, level: u.level, topics: u.lessons.length, priority });
  }
  const order: Record<Priority, number> = { must: 0, important: 1, advanced: 2 };
  units.sort((a, b) => order[a.priority] - order[b.priority]);
  return { profileLabel: profile.label, units, totalTopics: units.reduce((n, u) => n + u.topics, 0) };
}

/* STEP 558 — GK & WB path per exam profile (same priority law).
   GK is tested by EVERY WB exam; WB-first units are 🔴 everywhere. */
export const GK_PATHS: Record<string, { must: string[]; important: string[]; advanced: string[] }> = {
  foundation: { must: ["gk-wb-glance", "gk-wb-geo-eco", "gk-india-glance", "gk-wb-districts", "gk-schemes-governance"], important: ["gk-wb-people", "gk-world-static", "gk-wb-history", "gk-static-depth", "gk-static-master"], advanced: ["gk-india-depth", "gk-world-depth"] },
  clerkship: { must: ["gk-wb-glance", "gk-wb-geo-eco", "gk-wb-people", "gk-india-glance", "gk-wb-districts", "gk-schemes-governance"], important: ["gk-world-static", "gk-wb-history", "gk-india-depth", "gk-static-depth", "gk-static-master"], advanced: ["gk-world-depth"] },
  wbcs: { must: ["gk-wb-glance", "gk-wb-geo-eco", "gk-wb-people", "gk-india-glance", "gk-world-static", "gk-wb-districts", "gk-wb-history", "gk-india-depth", "gk-schemes-governance", "gk-static-depth", "gk-static-master"], important: ["gk-world-depth"], advanced: [] },
  tet: { must: ["gk-wb-glance", "gk-india-glance"], important: ["gk-wb-people", "gk-wb-geo-eco", "gk-wb-districts", "gk-schemes-governance"], advanced: ["gk-world-static", "gk-wb-history", "gk-india-depth", "gk-world-depth", "gk-static-depth", "gk-static-master"] },
  slst: { must: ["gk-wb-glance", "gk-wb-geo-eco", "gk-wb-people", "gk-india-glance", "gk-world-static", "gk-wb-districts", "gk-wb-history", "gk-india-depth", "gk-schemes-governance", "gk-static-depth", "gk-static-master"], important: ["gk-world-depth"], advanced: [] },
  "health-municipal": { must: ["gk-wb-glance", "gk-india-glance", "gk-schemes-governance"], important: ["gk-wb-geo-eco", "gk-world-static", "gk-wb-districts"], advanced: ["gk-wb-people", "gk-wb-history", "gk-india-depth", "gk-world-depth", "gk-static-depth", "gk-static-master"] },
};

export interface GkPathUnit { slug: string; title: string; icon: string; level: string; topics: number; priority: Priority }

export function gkPathForExam(exam: Exam): { profileLabel: string; units: GkPathUnit[]; totalTopics: number } {
  const profile = profileForExam(exam);
  const map = GK_PATHS[profile.id] ?? GK_PATHS.clerkship;
  const units: GkPathUnit[] = [];
  for (const u of gkUnits) {
    const priority: Priority | undefined = exportedPriority(profile.id, "gk", u.slug) ?? (map.must.includes(u.slug) ? "must" : map.important.includes(u.slug) ? "important" : map.advanced.includes(u.slug) ? "advanced" : undefined);
    if (!priority) continue;
    units.push({ slug: u.slug, title: u.title, icon: u.icon, level: u.level, topics: u.lessons.length, priority });
  }
  const order: Record<Priority, number> = { must: 0, important: 1, advanced: 2 };
  units.sort((a, b) => order[a.priority] - order[b.priority]);
  return { profileLabel: profile.label, units, totalTopics: units.reduce((n, u) => n + u.topics, 0) };
}

/* Step 579: flattened profile assignments (profile -> subject -> unit slug
   -> priority) — the reconciliation surface for the syllabus_map export.
   Highest tier wins, mirroring the path functions above. */
export function profileAssignments(profileId: string): Record<string, Record<string, Priority>> {
  const out: Record<string, Record<string, Priority>> = { mathematics: {}, reasoning: {}, science: {}, english: {}, gk: {} };
  const prof = PROFILES.find((x) => x.id === profileId);
  if (prof) { out.mathematics = { ...(prof.maths as Record<string, Priority>) }; out.reasoning = { ...(prof.reasoning as Record<string, Priority>) }; }
  const lift = (map: { must: string[]; important: string[]; advanced: string[] } | undefined, key: string) => {
    if (!map) return;
    for (const slug of map.advanced) out[key][slug] = "advanced";
    for (const slug of map.important) out[key][slug] = "important";
    for (const slug of map.must) out[key][slug] = "must";
  };
  lift(SCIENCE_PATHS[profileId], "science"); lift(ENGLISH_PATHS[profileId], "english"); lift(GK_PATHS[profileId], "gk");
  return out;
}
