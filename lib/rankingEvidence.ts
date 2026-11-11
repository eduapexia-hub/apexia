/* A bounded voluntary learning-evidence pilot; not a mastery/readiness score. */
export type EvidenceQuestion = { tier: string; q: string; options: string[]; answer: number; why: string };
export const WAIT_MS = 24 * 60 * 60 * 1000;
export const KEY = "apexia-quality-ranking-pilot-v1";
export const FIRST: EvidenceQuestion[] = [
  { tier: "Foundation", q: "In one row, a person is 4th from the left and 6th from the right. How many people are there?", options: ["9", "10", "11", "24"], answer: 0, why: "The person is in both counts: 4+6−1=9." },
  { tier: "Application", q: "In a row of 18, a person is 7th from the left. What is their rank from the right?", options: ["10th", "11th", "12th", "13th"], answer: 2, why: "18−7+1=12th. The two ranks add to 19." },
  { tier: "More demanding", q: "A is 6th from the left. B is 5th from the right. There are two people between them. A is to B’s left. How many people are in the row?", options: ["12", "13", "14", "15"], answer: 1, why: "B is at position 9 from the left (6+3). The total is 9+5−1=13." }
];
export const REVISION: EvidenceQuestion[] = [
  { tier: "Foundation", q: "In one row, a person is 5th from the left and 8th from the right. How many people are there?", options: ["11", "12", "13", "40"], answer: 1, why: "Count the common person once: 5+8−1=12." },
  { tier: "Application", q: "In a row of 23, a person is 9th from the left. What is their rank from the right?", options: ["13th", "14th", "15th", "16th"], answer: 2, why: "23−9+1=15th; 9+15−1=23." },
  { tier: "More demanding", q: "A is 4th from the left. B is 7th from the right. There are three people between them. A is to B’s left. How many people are in the row?", options: ["13", "14", "15", "16"], answer: 1, why: "B is 8th from the left (4+4). The total is 8+7−1=14." }
];
export type Attempt = { at: number; answers: number[] };
export type Evidence = { version: 1; first: Attempt; revision?: Attempt };
export function validAttempt(a: unknown): a is Attempt {
  if (!a || typeof a !== "object") return false;
  const x = a as Attempt;
  return Number.isSafeInteger(x.at) && x.at > 0 && Array.isArray(x.answers) && x.answers.length === 3 && x.answers.every(n => Number.isInteger(n) && n >= 0 && n < 4);
}
export function readEvidence(raw: string | null): Evidence | null {
  try { if (!raw) return null; const e: Evidence = JSON.parse(raw); if (e.version !== 1 || !validAttempt(e.first) || (e.revision !== undefined && (!validAttempt(e.revision) || e.revision.at - e.first.at < WAIT_MS))) return null; return e; } catch { return null; }
}
export function score(answers: number[], questions: EvidenceQuestion[]): number { return answers.reduce((n, v, i) => n + (v === questions[i]?.answer ? 1 : 0), 0); }
export function compare(first: number[], revision: number[]): string {
  const a = score(first, FIRST), b = score(revision, REVISION);
  return b > a ? "Higher on this later set" : b < a ? "Lower on this later set" : "Same score on these two sets";
}
