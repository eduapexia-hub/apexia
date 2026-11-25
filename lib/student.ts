/* Student device store — single source for profile, progress, history, streak.
   Keys are versioned (apexia-v1-*) and merge into Supabase after login (Step: Auth sync). */
export type Profile = {
  name: string; targetExam: string; qualification: string; lang: "en" | "bn" | "hi";
  // Sprint S5 onboarding (all optional — older profiles keep working):
  targets?: string[]; category?: string; email?: string;
  emailAlerts?: boolean; emailDigest?: boolean; onboarded?: boolean;
};
export const profileTargets = (p: Profile | null): string[] =>
  p?.targets?.length ? p.targets : p?.targetExam ? [p.targetExam] : [];
export type TestRecord = { slug: string; title: string; score: number; max: number; date: string; subjects?: Record<string, { t: number; c: number }>; topics?: Record<string, { t: number; c: number }> };

const K = { profile: "apexia-v1-profile", days: "apexia-v1-study-days", follows: "apexia-v1-follows" };
export const getProfile = (): Profile | null => { try { const r = localStorage.getItem(K.profile); return r ? JSON.parse(r) : null; } catch { return null; } };
export const saveProfile = (p: Profile) => localStorage.setItem(K.profile, JSON.stringify(p));
export const getFollows = (): string[] => { try { return JSON.parse(localStorage.getItem(K.follows) ?? "[]"); } catch { return []; } };
export const saveFollows = (f: string[]) => localStorage.setItem(K.follows, JSON.stringify(f));

export function logStudyDay() {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const days: string[] = JSON.parse(localStorage.getItem(K.days) ?? "[]");
    if (!days.includes(today)) { days.push(today); localStorage.setItem(K.days, JSON.stringify(days.slice(-400))); }
  } catch {}
}
export function getStreak(): { streak: number; totalDays: number; studiedToday: boolean } {
  try {
    const days: string[] = JSON.parse(localStorage.getItem(K.days) ?? "[]");
    const set = new Set(days);
    const today = new Date(); const iso = (d: Date) => d.toISOString().slice(0, 10);
    let streak = 0; const cursor = new Date(today);
    if (!set.has(iso(cursor))) cursor.setDate(cursor.getDate() - 1); // streak alive if studied yesterday
    while (set.has(iso(cursor))) { streak++; cursor.setDate(cursor.getDate() - 1); }
    return { streak, totalDays: days.length, studiedToday: set.has(iso(today)) };
  } catch { return { streak: 0, totalDays: 0, studiedToday: false }; }
}
export function getLessonProgress(): { key: string; doneAt: string | null }[] {
  const out: { key: string; doneAt: string | null }[] = [];
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k?.startsWith("apexia-done-")) out.push({ key: k.replace("apexia-done-", ""), doneAt: null }); } } catch {}
  return out;
}
export function getTestHistory(): TestRecord[] {
  try {
    const legacy = JSON.parse(localStorage.getItem("apexia-test-history") ?? "[]");
    const v1 = JSON.parse(localStorage.getItem("apexia-v1-test-history") ?? "[]");
    return [...v1, ...legacy].slice(0, 30);
  } catch { return []; }
}
/* STEP 23 — Mistake Notebook: every wrong lesson-practice answer is saved so
   the student can revise exactly what went wrong (the highest-yield revision). */
export type Mistake = { q: string; correct: string; lessonKey: string; date: string };
const MK = "apexia-v1-mistakes";
export function logMistake(q: string, correct: string, lessonKey: string) {
  try {
    const list: Mistake[] = JSON.parse(localStorage.getItem(MK) ?? "[]");
    if (list.some((m) => m.q === q)) return;
    list.unshift({ q, correct, lessonKey, date: new Date().toISOString() });
    localStorage.setItem(MK, JSON.stringify(list.slice(0, 100)));
  } catch {}
}
export function getMistakes(): Mistake[] { try { return JSON.parse(localStorage.getItem(MK) ?? "[]"); } catch { return []; } }
export function clearMistake(q: string) {
  try { localStorage.setItem(MK, JSON.stringify(getMistakes().filter((m) => m.q !== q))); } catch {}
}
/* STEP 23 — Smart revision plan: weakest topics first, with one clear action. */
export function revisionPlan(history: TestRecord[]): { topic: string; pct: number; t: number; action: string }[] {
  return weakAreas(history).filter((w) => w.pct < 75).slice(0, 5).map((w) => ({
    ...w,
    action: w.pct < 35 ? "Re-study the lesson, then practise 10 questions" : w.pct < 60 ? "Practise 10 questions on this topic today" : "One quick revision set will push this above 75%",
  }));
}

export function weakAreas(history: TestRecord[]): { topic: string; pct: number; t: number }[] {
  const agg: Record<string, { t: number; c: number }> = {};
  history.forEach((h) => Object.entries(h.topics ?? {}).forEach(([t, v]) => { agg[t] ??= { t: 0, c: 0 }; agg[t].t += v.t; agg[t].c += v.c; }));
  return Object.entries(agg).map(([topic, v]) => ({ topic, pct: v.t ? Math.round(v.c / v.t * 100) : 0, t: v.t })).sort((a, b) => a.pct - b.pct);
}
