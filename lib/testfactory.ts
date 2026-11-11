/* Apexia Test Factory — STEP 17 bulk mock-test engine.
   GOAL (owner roadmap): 300+ mock tests per subject/segment, the scale of
   big rival sites. METHOD, honestly: papers are auto-generated from the
   explained question bank — every paper is a fresh deterministic mix
   (seeded shuffle of questions AND options, answers re-mapped), so Series #n
   is always the same paper for every student, yet no two series repeat the
   same mix. As the bank grows (Admin editors + CSV bulk import), the same
   engine yields ever-richer papers. Nothing here invents questions. */
import type { BankQ } from "@/lib/questionbank";
/* Step 578: NO runtime bank import — pools are passed in by callers, loaded
   on demand from static JSON shards (lib/bankClient). Keeps the whole bank
   out of every client JS bundle. */
import type { MockTest, TestQ } from "@/lib/tests";

export const SERIES_TARGET = 300; // per-subject series ceiling (owner roadmap)
export const PER_TEST = 10;        // questions per subject-series paper
export const FULL_PER_TEST = 20;   // questions per full mock

function hashStr(s: string): number { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed: number) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function shuffled<T>(arr: T[], seed: number): T[] { const r = rng(seed); const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function toTestQ(q: BankQ, seed: number): TestQ {
  const order = shuffled([0, 1, 2, 3].slice(0, q.options.length), seed);
  const options = order.map((i) => q.options[i]);
  return { q: q.q, options, answer: order.indexOf(q.answer), why: q.why, subject: q.subject, topic: q.topic };
}

export type Pool = BankQ[];
export function mergePool(extra: BankQ[], base: Pool): Pool {
  const seen = new Set(base.map((x) => x.q));
  return [...base, ...extra.filter((x) => !seen.has(x.q))];
}
export function subjectsOf(pool: Pool): { subject: string; count: number }[] {
  const m = new Map<string, number>();
  for (const q of pool) m.set(q.subject, (m.get(q.subject) ?? 0) + 1);
  return [...m.entries()].map(([subject, count]) => ({ subject, count })).sort((a, b) => b.count - a.count);
}
/** How many series a subject can honestly offer right now. */
export function seriesAvailable(poolSize: number, perTest = PER_TEST): number {
  if (poolSize < 5) return 0;
  if (poolSize < perTest) return 1;
  return SERIES_TARGET;
}

export function makeSubjectTest(subject: string, n: number, pool: Pool): MockTest | null {
  const qs = pool.filter((q) => q.subject === subject);
  if (qs.length < 5) return null;
  const seed = hashStr(`subject:${subject}`) + n * 7919;
  const picked = shuffled(qs, seed).slice(0, Math.min(PER_TEST, qs.length));
  return {
    slug: `auto-${subject.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${n}`,
    title: `${subject} — Auto Mock Series #${n}`, exam: `${subject} Series · Auto-generated`,
    free: true, minutes: picked.length, marksPerQ: 1, negative: 0.25,
    questions: picked.map((q, i) => toTestQ(q, seed + i * 131)),
  };
}

/* STEP 30 — Exam-wise mega mocks. Blueprints are Apexia PRACTICE mixes in the
   spirit of each exam's general syllabus areas — NOT claimed as official
   patterns (official patterns live on each exam hub, verified with sources). */
export const EXAM_BLUEPRINTS: Record<string, { label: string; examSlug: string; parts: [string, number][] }> = {
  "wb-police-constable": { label: "WB Police Constable Mega Mock", examSlug: "wb-police-constable", parts: [["GK & WB Special", 8], ["Mathematics", 6], ["Reasoning", 6], ["English", 5]] },
  "wb-police-si": { label: "WB Police SI Mega Mock", examSlug: "wb-police-si", parts: [["GK & WB Special", 7], ["Indian Polity", 5], ["Mathematics", 6], ["Reasoning", 7]] },
  "wbpsc-clerkship": { label: "WBPSC Clerkship Mega Mock", examSlug: "wbpsc-clerkship", parts: [["English", 7], ["GK & WB Special", 6], ["Mathematics", 6], ["Reasoning", 6]] },
  "wbcs": { label: "WBCS Prelims Mega Mock", examSlug: "wbcs", parts: [["History", 5], ["Indian Polity", 5], ["Geography", 4], ["GK & WB Special", 4], ["General Science", 4], ["Indian Economy", 3]] },
  "primary-tet": { label: "Primary TET Mega Mock", examSlug: "primary-tet", parts: [["Child Pedagogy (TET)", 8], ["Bengali / বাংলা", 6], ["English", 5], ["Mathematics", 6]] },
  "food-si": { label: "Food SI Mega Mock", examSlug: "food-si", parts: [["GK & WB Special", 8], ["Mathematics", 7], ["General Science", 5], ["Reasoning", 5]] },
  "slst": { label: "SLST (School Teacher) Mega Mock", examSlug: "slst-ix-x", parts: [["Child Pedagogy (TET)", 7], ["English", 6], ["Bengali / বাংলা", 6], ["GK & WB Special", 6]] },
  "staff-nurse": { label: "Health (Staff Nurse / ANM-GNM) Mega Mock", examSlug: "anm-gnm", parts: [["General Science", 10], ["GK & WB Special", 6], ["English", 4], ["Mathematics", 5]] },
  "panchayat": { label: "Panchayat & Rural Posts Mega Mock", examSlug: "gram-panchayat-karmee", parts: [["GK & WB Special", 7], ["Indian Polity", 6], ["Mathematics", 6], ["Bengali / বাংলা", 6]] },
  "district-court": { label: "District Court (LDC) Mega Mock", examSlug: "district-court-ldc", parts: [["English", 8], ["GK & WB Special", 7], ["Computer Basics", 5], ["Mathematics", 5]] },
  "mscwb": { label: "WBMSC Municipal Mega Mock", examSlug: "mscwb-clerk", parts: [["GK & WB Special", 7], ["English", 6], ["Mathematics", 6], ["Computer Basics", 6]] },
};
export function makeExamMock(examKey: string, n: number, pool: Pool): MockTest | null {
  const bp = EXAM_BLUEPRINTS[examKey]; if (!bp || pool.length < 15) return null;
  const seedBase = hashStr(`exam:${examKey}`) + n * 15485863;
  const picked: BankQ[] = []; const used = new Set<string>();
  bp.parts.forEach(([subject, count], pi) => {
    const qs = pool.filter((q) => q.subject === subject && !used.has(q.q));
    shuffled(qs, seedBase + pi * 977).slice(0, count).forEach((q) => { picked.push(q); used.add(q.q); });
  });
  if (picked.length < 15) shuffled(pool.filter((q) => !used.has(q.q)), seedBase + 31).slice(0, 25 - picked.length).forEach((q) => picked.push(q));
  const finalQs = shuffled(picked, seedBase + 77);
  return {
    slug: `exam-${examKey}-${n}`, title: `${bp.label} #${n}`, exam: `${bp.label} · Apexia practice blueprint`,
    free: true, minutes: finalQs.length, marksPerQ: 1, negative: 0.25,
    questions: finalQs.map((q, i) => toTestQ(q, seedBase + i * 149)),
  };
}

export function makeFullMock(n: number, pool: Pool): MockTest | null {
  if (pool.length < 10) return null;
  const seed = hashStr("full-mock") + n * 104729;
  const picked = shuffled(pool, seed).slice(0, Math.min(FULL_PER_TEST, pool.length));
  return {
    slug: `auto-full-mock-${n}`, title: `Full Syllabus Mock — Series #${n}`, exam: "All Subjects · Auto-generated",
    free: true, minutes: picked.length, marksPerQ: 1, negative: 0.25,
    questions: picked.map((q, i) => toTestQ(q, seed + i * 137)),
  };
}
