/* Server-side practice picker (Step 535): chooses explained bank questions
   matching a lesson's topic keywords. Runs only at build/prerender on the
   server, so the bank chunk never enters the client lesson bundle. */
import { bankUnique, type BankQ } from "./questionbank";
import type { PracticeQ } from "./lessons";

export function bankPractice(keywords: string[], seedText: string, count = 8): PracticeQ[] {
  const kws = (keywords.length ? keywords : ["maths"]).map((k) => k.toLowerCase());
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
    pool = bankUnique.filter((q: BankQ) => /maths|mathematics|arithmetic|quant/i.test(q.subject));
  }
  if (!pool.length) return [];
  let h = 0;
  for (const c of seedText) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const off = h % pool.length;
  const out: PracticeQ[] = [];
  for (let i = 0; i < Math.min(count, pool.length); i++) {
    const q = pool[(off + i * 7) % pool.length];
    out.push({ q: q.q, options: [...q.options], answer: q.answer, why: q.why });
  }
  return out;
}
