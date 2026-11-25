/* Learn progress: device-local evidence, never page views as mastery.
   Legacy <lesson>-deepcheck records remain untouched and are read alongside
   canonical records. This compatibility view avoids deleting student data. */
export type LearnState = "not-started" | "started" | "completed" | "needs-reinforcement" | "understood" | "revision-due" | "mastery";

export interface LessonProgress {
  openedAt: number; finishedAt?: number; lastAt: number;
  best: number; lastScore: number; total: number; attempts: number;
}

const KEY = (k: string) => "apexia-learn-" + k;
const LAST = "apexia-learn-last";
const canonical = (k: string) => k.endsWith("-deepcheck") ? k.slice(0, -"-deepcheck".length) : k;

function readRaw(k: string): LessonProgress | null {
  try { const r = localStorage.getItem(KEY(k)); return r ? (JSON.parse(r) as LessonProgress) : null; } catch { return null; }
}
/* The latest finished result is used; an opening alone never replaces a result.
   Keep old records in place. A later actual action writes a canonical record. */
function read(k: string): LessonProgress | null {
  const base = canonical(k);
  const regular = readRaw(base), legacyCheck = readRaw(base + "-deepcheck");
  if (!regular) return legacyCheck;
  if (!legacyCheck) return regular;
  const regularFinished = regular.finishedAt ?? 0, checkFinished = legacyCheck.finishedAt ?? 0;
  if (regularFinished || checkFinished) return checkFinished > regularFinished ? legacyCheck : regular;
  return legacyCheck.lastAt > regular.lastAt ? legacyCheck : regular;
}
function write(k: string, p: LessonProgress, rememberLast: boolean) {
  try {
    const base = canonical(k);
    const previous = localStorage.getItem(KEY(base));
    const backupKey = "apexia-progress-legacy-backup-" + base;
    if (previous !== null && localStorage.getItem(backupKey) === null) localStorage.setItem(backupKey, previous);
    localStorage.setItem(KEY(base), JSON.stringify(p));
    if (rememberLast) localStorage.setItem(LAST, base);
  } catch { /* browser storage can be unavailable */ }
}

export function recordOpen(k: string) {
  const now = Date.now();
  const p = read(k) ?? { openedAt: now, lastAt: now, best: -1, lastScore: -1, total: 0, attempts: 0 };
  p.lastAt = now; write(k, p, true);
}

export function recordResult(k: string, score: number, total: number) {
  if (!Number.isInteger(score) || !Number.isInteger(total) || total <= 0 || score < 0 || score > total) throw new Error("Invalid check result");
  const now = Date.now();
  const p = read(k) ?? { openedAt: now, lastAt: now, best: -1, lastScore: -1, total: 0, attempts: 0 };
  p.attempts += 1; p.lastAt = now; p.finishedAt = now;
  p.lastScore = score; p.total = total;
  const pct = Math.round((score / total) * 100);
  if (pct > p.best) p.best = pct;
  write(k, p, false);
  try { localStorage.setItem("apexia-done-" + canonical(k), "1"); } catch { /* compatibility only */ }
  return p;
}

export function stateOf(p: LessonProgress | null): LearnState {
  if (!p) return "not-started";
  if (p.finishedAt) {
    const pct = p.total ? Math.round((p.lastScore / p.total) * 100) : 0;
    // The same questions reveal answers immediately; repeat scores alone cannot establish mastery.
    if (pct < 50) return "needs-reinforcement";
    if (pct >= 70) return Date.now() - p.finishedAt > 3 * 86400000 ? "revision-due" : "understood";
    return "completed";
  }
  return "started";
}

export function getState(k: string): LearnState { return stateOf(read(k)); }
export function getProgress(k: string): LessonProgress | null { return read(k); }
export function lastOpenedKey(): string | null { try { const k = localStorage.getItem(LAST); return k ? canonical(k) : null; } catch { return null; } }

export function allProgress(): { key: string; state: LearnState; p: LessonProgress }[] {
  const out: { key: string; state: LearnState; p: LessonProgress }[] = [];
  try {
    const keys = new Set<string>();
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith("apexia-learn-") && k !== LAST) {
        const key = canonical(k.slice("apexia-learn-".length));
        // General bank and daily quiz sessions are not lesson-progress entries.
        if (!key.startsWith("bank-") && !key.startsWith("daily-")) keys.add(key);
      }
    }
    for (const key of keys) { const p = read(key); if (p) out.push({ key, state: stateOf(p), p }); }
  } catch { /* storage can be unavailable */ }
  return out;
}

export const STATE_META: Record<LearnState, { chip: string; label: string }> = {
  "not-started": { chip: "⚪", label: "Not started" },
  "started": { chip: "⏳", label: "Started" },
  "completed": { chip: "🟡", label: "Check completed — more practice recommended" },
  "needs-reinforcement": { chip: "🟠", label: "Needs reinforcement" },
  "understood": { chip: "🟢", label: "Latest check passed — keep practising" },
  "revision-due": { chip: "🔁", label: "Revision due" },
  "mastery": { chip: "🏆", label: "Mastery not yet independently assessed" },
};
