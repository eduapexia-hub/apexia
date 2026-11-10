/* Server-side practice picker (Step 535): chooses explained bank questions
   matching a lesson's topic keywords. Runs only at build/prerender on the
   server, so the bank chunk never enters the client lesson bundle. */
import { bankUnique, type BankQ } from "./questionbank";
import type { PracticeQ } from "./lessons";

export function bankPractice(keywords: string[], seedText: string, count = 8, subjectHint = "", topicTitle = ""): PracticeQ[] {
  const kws = (keywords.length ? keywords : ["maths"]).map((k) => k.toLowerCase());
  // Bank 2.0 (Step 563): dedicated topic-verified set for this exact lesson wins first.
  if (topicTitle) {
    const exact = bankUnique.filter((q: BankQ) => q.topic === topicTitle);
    if (exact.length) {
      let h = 2166136261 >>> 0;
      for (const c of seedText) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
      let state = (h || 2654435769) >>> 0;
      const rnd = () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; };
      const idx = exact.map((_, i) => i);
      for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      return idx.slice(0, Math.min(count, exact.length)).map((i) => { const q = exact[i]; return { q: q.q, options: [...q.options], answer: q.answer, why: q.why }; });
    }
  }
  let pool = bankUnique.filter((q: BankQ) => {
    const hay = `${q.topic} ${q.subject}`.toLowerCase();
    return kws.some((k) => hay.includes(k));
  });
  // Fallback ladder: single strong word from any keyword, then the whole
  // Maths subject pool — a lesson must never open with an empty practice set.
  if (pool.length < count) {
    const words = kws.flatMap((k) => k.split(/[^a-z]+/)).filter((w) => w.length > 4);
    const wide = bankUnique.filter((q: BankQ) => {
      const hay = `${q.topic} ${q.subject}`.toLowerCase();
      return words.some((w) => hay.includes(w));
    });
    if (wide.length > pool.length) pool = wide;
  }
  if (pool.length < count) {
    // Subject-aware fallback (Step 538): never serve another subject's pool.
    const hint = subjectHint.toLowerCase();
    const rx = hint.includes("reason") ? /reason|logic|aptitude/i
      : hint.includes("math") ? /maths|mathematics|arithmetic|quant/i
      : hint ? new RegExp(hint.split(/[^a-z]+/).filter((w) => w.length > 3).join("|") || "$^", "i")
      : /maths|mathematics|arithmetic|quant/i;
    pool = bankUnique.filter((q: BankQ) => rx.test(q.subject));
  }
  if (!pool.length) return [];
  // Deterministic seeded shuffle (LCG + Fisher–Yates) — guarantees UNIQUE
  // picks. (Old stride picker repeated questions when pool size shared a
  // factor with the stride — flaw-sweep Step 538.)
  let h = 2166136261 >>> 0;
  for (const c of seedText) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  const idx = pool.map((_, i) => i);
  let state = (h || 2654435769) >>> 0;
  const rnd = () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; };
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx.slice(0, Math.min(count, pool.length)).map((i) => {
    const q = pool[i];
    return { q: q.q, options: [...q.options], answer: q.answer, why: q.why };
  });
}
