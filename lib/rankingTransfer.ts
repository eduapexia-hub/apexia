/* Original ranking applications. A tiny formative sample, not an exam score. */
export const TRANSFER_KEY = "apexia-ranking-application-v1";
export const TRANSFER = [
 { skill: "Unstated order", q: "In one row, A is 6th from the left and B is 3rd from the right. Exactly one person is between them. A and B are distinct. No left-to-right order is given. Which totals are possible?", options: ["Only 6", "Only 10", "Either 6 or 10", "Only 8"], answer: 2, why: "B can be at left position 4 or 8. Using B’s right rank 3 gives totals 4+3−1=6 and 8+3−1=10. Both fit, so the order cannot be assumed.", next: "Draw both possible orders: B two places left of A, then B two places right of A. Check whether each row is possible." },
 { skill: "After a swap", q: "In a fixed row, A is 3rd from the left and B is 11th from the left. They swap places. A is now 5th from the right. How many people are in the row?", options: ["13", "14", "15", "16"], answer: 2, why: "After the swap A is at B’s former position, 11th from the left. The same person is now 5th from the right, so 11+5−1=15.", next: "Mark A’s new position first. Only then combine A’s two ranks from the same arrangement." }
] as const;
export type TransferRecord = { version: 1; at: number; answers: number[] };
export function parseTransfer(raw: string | null): TransferRecord | null {
 try { if (!raw) return null; const x = JSON.parse(raw); return x && x.version === 1 && Number.isSafeInteger(x.at) && x.at > 0 && Array.isArray(x.answers) && x.answers.length === TRANSFER.length && x.answers.every((v: unknown) => Number.isInteger(v) && (v as number) >= 0 && (v as number) < 4) ? x : null; } catch { return null; }
}
