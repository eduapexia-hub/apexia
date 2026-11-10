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
import type { Exam } from "./exams";

export type Priority = "must" | "important" | "advanced";
export const PRIORITY_META: Record<Priority, { chip: string; label: string }> = {
  must: { chip: "🔴 MUST DO", label: "Must Do — the heart of your paper" },
  important: { chip: "🟡 IMPORTANT", label: "Important — regular marks here" },
  advanced: { chip: "🟢 IF TIME PERMITS", label: "If Time Permits — merit boosters" },
};

type Profile = { id: string; label: string; maths: Partial<Record<string, Priority>> };

const M = (units: string[], p: Priority, into: Partial<Record<string, Priority>>) => units.forEach((u) => { into[u] = p; });

function buildProfile(id: string, label: string, must: string[], important: string[], advanced: string[]): Profile {
  const maths: Partial<Record<string, Priority>> = {};
  M(must, "must", maths); M(important, "important", maths); M(advanced, "advanced", maths);
  return { id, label, maths };
}

const ARITH_CORE = ["number-system", "fractions-deep", "hcf-lcm", "percentage-world", "split-percentage", "ratio-mixture", "profit-world", "interest-world", "time-work-speed", "average-data", "split-arith"];
const ARITH_PLUS = ["vedic-speed", "arith-drills", "age-clock-calendar", "word-vault", "di-vault", "arith-vault-2"];
const SHAPES_CORE = ["mensuration-2d", "mensuration-3d", "split-geo-trig"];
const ALGEBRA_CORE = ["algebra", "split-algebra"];

export const PROFILES: Profile[] = [
  buildProfile("foundation", "Foundation Exams (Group D · Constable · Fire · Ward/Attendant level)",
    [...ARITH_CORE],
    [...ARITH_PLUS, "mensuration-2d", "data", "average-data"],
    ["mensuration-3d", "algebra"]),
  buildProfile("clerkship", "PSC Clerkship / Miscellaneous / Food & Office Exams",
    [...ARITH_CORE, ...SHAPES_CORE, ...ALGEBRA_CORE],
    [...ARITH_PLUS, "geometry", "stats-adv", "advanced-arith", "marathon-arith", "algebra-drills"],
    ["geometry-drills", "number-theory-adv", "geo-proof", "wbcs-final-maths", "tax-banking-maths"]),
  buildProfile("wbcs", "WBCS (Executive) & Top PSC Exams",
    [...ARITH_CORE, ...SHAPES_CORE, ...ALGEBRA_CORE, "geometry", "algebra-drills", "geometry-drills", "advanced-arith", "stats-adv", "number-theory-adv", "num-adv-2"],
    [...ARITH_PLUS, "marathon-arith", "marathon-geo", "geo-proof", "algebra-3", "algebra-vault-2", "geo-vault-2", "tax-banking-maths", "split-geo-trig"],
    ["wbcs-final-maths", "formula-vault"]),
  buildProfile("tet", "Primary / Upper-Primary TET",
    ["tet-maths", "number-system", "fractions-deep", "hcf-lcm", "percentage-world", "split-percentage"],
    ["ratio-mixture", "average-data", "mensuration-2d", "split-arith", "word-vault", "age-clock-calendar"],
    ["profit-world", "interest-world", "time-work-speed", "vedic-speed"]),
  buildProfile("slst", "SSC / SLST & School Service Exams",
    [...ARITH_CORE, ...SHAPES_CORE, ...ALGEBRA_CORE, "geometry", "algebra-drills", "geometry-drills"],
    [...ARITH_PLUS, "advanced-arith", "stats-adv", "marathon-arith", "marathon-geo", "algebra-3"],
    ["number-theory-adv", "geo-proof", "wbcs-final-maths", "formula-vault"]),
  buildProfile("health-municipal", "Health / Municipal / Technical-Support Exams",
    [...ARITH_CORE],
    [...ARITH_PLUS, "mensuration-2d", "stats-adv", "di-vault"],
    ["mensuration-3d", "algebra", "tax-banking-maths"]),
];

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
  const units: PathUnit[] = [];
  for (const u of mathsUnits) {
    const priority = profile.maths[u.slug];
    if (!priority) continue;
    units.push({ slug: u.slug, title: u.title, icon: u.icon, level: u.level, topics: u.lessons.length, priority, firstLesson: "" });
  }
  const order: Record<Priority, number> = { must: 0, important: 1, advanced: 2 };
  units.sort((a, b) => order[a.priority] - order[b.priority]);
  return { profileLabel: profile.label, units, totalTopics: units.reduce((n, u) => n + u.topics, 0) };
}

/* Deployed as part of Step 537 (50-question sets + exam paths). */
