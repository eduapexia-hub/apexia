/* Step 578: client-side question-bank loader.
   The bank is served as build-generated static JSON shards (public/bank/,
   scripts/gen-bank-json.mjs). A page fetches ONLY the slice it needs:
   manifest (tiny) -> one subject shard -> questions. The full bank is never
   bundled into JS and never downloaded eagerly. Shards are runtime-cached
   by the service worker (see public/sw.js, /bank/ rule). */
import type { BankQ } from "./questionbank";

export type ShardQ = BankQ & { id: string };
export interface BankManifest {
  v: number; total: number; totalRaw: number; hash: string;
  subjects: { name: string; file: string; count: number }[];
  sampler: { file: string; count: number };
}

let manifestP: Promise<BankManifest> | null = null;
const shardCache = new Map<string, Promise<ShardQ[]>>();

export function fetchBankManifest(): Promise<BankManifest> {
  if (!manifestP) manifestP = fetch("/bank/manifest.json").then((r) => { if (!r.ok) throw new Error("manifest " + r.status); return r.json(); });
  return manifestP;
}

export function fetchSubjectShard(subject: string): Promise<ShardQ[]> {
  if (!shardCache.has(subject)) {
    shardCache.set(subject, fetchBankManifest().then((m) => {
      const s = m.subjects.find((x) => x.name === subject);
      if (!s) return [] as ShardQ[];
      return fetch("/bank/" + s.file).then((r) => { if (!r.ok) throw new Error("shard " + r.status); return r.json(); });
    }));
  }
  return shardCache.get(subject)!;
}

/* Daily Quiz pool: one small stratified sampler file, not the whole bank. */
export function fetchSampler(): Promise<ShardQ[]> {
  return fetch("/bank/sampler.json").then((r) => { if (!r.ok) throw new Error("sampler " + r.status); return r.json(); });
}

/* Full-bank load — ONLY for full mocks, and only when a paper is started.
   Loads shards in parallel; every shard is SW-cached for reuse. */
export async function fetchAllShards(): Promise<ShardQ[]> {
  const m = await fetchBankManifest();
  const all = await Promise.all(m.subjects.map((s) => fetchSubjectShard(s.name)));
  return all.flat();
}
