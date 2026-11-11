/* Step 585 (Learn Directive §10): honest learning-state engine.
   States are earned, never assumed:
   not-started → started (opened) → completed (finished the checks)
   → needs-reinforcement (finished under 50%) / understood (70%+)
   → revision-due (understood, 3+ days ago) → mastery (90%+ on a repeat try).
   Stored per lesson on this device (localStorage); the legacy
   "apexia-done-" tick is kept in sync for older screens. */
export type LearnState = "not-started" | "started" | "completed" | "needs-reinforcement" | "understood" | "revision-due" | "mastery";

export interface LessonProgress {
  openedAt: number; finishedAt?: number; lastAt: number;
  best: number; lastScore: number; total: number; attempts: number;
}

const KEY = (k: string) => "apexia-learn-" + k;
const LAST = "apexia-learn-last";

function read(k: string): LessonProgress | null {
  try { const r = localStorage.getItem(KEY(k)); return r ? (JSON.parse(r) as LessonProgress) : null; } catch { return null; }
}
function write(k: string, p: LessonProgress) {
  try { localStorage.setItem(KEY(k), JSON.stringify(p)); localStorage.setItem(LAST, k); } catch { /* private mode */ }
}

export function recordOpen(k: string) {
  const now = Date.now();
  const p = read(k) ?? { openedAt: now, lastAt: now, best: -1, lastScore: -1, total: 0, attempts: 0 };
  p.lastAt = now; write(k, p);
}

export function recordResult(k: string, score: number, total: number) {
  const now = Date.now();
  const p = read(k) ?? { openedAt: now, lastAt: now, best: -1, lastScore: -1, total: 0, attempts: 0 };
  p.attempts += 1; p.lastAt = now; p.finishedAt = now;
  p.lastScore = score; p.total = total;
  const pct = total ? Math.round((score / total) * 100) : 0;
  if (pct > p.best) p.best = pct;
  write(k, p);
  try { localStorage.setItem("apexia-done-" + k, "1"); } catch { /* keep legacy tick */ }
  return p;
}

export function stateOf(p: LessonProgress | null): LearnState {
  if (!p) return "not-started";
  if (p.finishedAt) {
    const pct = p.total ? Math.round((p.lastScore / p.total) * 100) : 0;
    if (p.best >= 90 && p.attempts >= 2) return "mastery";
    if (pct >= 70 || p.best >= 70) return Date.now() - p.finishedAt > 3 * 86400000 ? "revision-due" : "understood";
    if (pct < 50) return "needs-reinforcement";
    return "completed";
  }
  return "started";
}

export function getState(k: string): LearnState { return stateOf(read(k)); }
export function getProgress(k: string): LessonProgress | null { return read(k); }
export function lastOpenedKey(): string | null { try { return localStorage.getItem(LAST); } catch { return null; } }

export function allProgress(): { key: string; state: LearnState; p: LessonProgress }[] {
  const out: { key: string; state: LearnState; p: LessonProgress }[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith("apexia-learn-") && k !== LAST) {
        const key = k.replace("apexia-learn-", "");
        const p = read(key);
        if (p) out.push({ key, state: stateOf(p), p });
      }
    }
  } catch { /* ignore */ }
  return out;
}

export const STATE_META: Record<LearnState, { chip: string; label: string }> = {
  "not-started": { chip: "⚪", label: "Not started" },
  "started": { chip: "⏳", label: "Started" },
  "completed": { chip: "🟡", label: "Completed — understanding not yet demonstrated" },
  "needs-reinforcement": { chip: "🟠", label: "Needs reinforcement" },
  "understood": { chip: "🟢", label: "Understanding demonstrated" },
  "revision-due": { chip: "🔁", label: "Revision due" },
  "mastery": { chip: "🏆", label: "Mastery demonstrated" },
};
