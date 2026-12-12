/* Step 578: client-side question-bank loader.
   The bank is served as build-generated static JSON shards (public/bank/,
   scripts/gen-bank-json.mjs). A page fetches ONLY the slice it needs:
   manifest (tiny) -> one subject shard -> questions. The full bank is never
   bundled into JS and never downloaded eagerly. In-memory promises avoid repeat
   fetches during this page session. Credential-free exact bank resources are
   eligible for the service worker's signed, integrity-checked offline cache
   when a pinned release key and sufficient device storage are available;
   otherwise they remain network-only. The page itself never writes Cache Storage. */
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
  if (!manifestP) {
    const request = fetch("/bank/manifest.json", { credentials: "omit", cache: "no-store" }).then((r) => { if (!r.ok) throw new Error("manifest " + r.status); return r.json(); });
    manifestP = request;
    // A rejected promise must not poison the module cache: user retry needs a fresh request.
    void request.catch(() => { if (manifestP === request) manifestP = null; });
  }
  return manifestP;
}

export function fetchSubjectShard(subject: string): Promise<ShardQ[]> {
  if (!shardCache.has(subject)) {
    const request = fetchBankManifest().then((m) => {
      const s = m.subjects.find((x) => x.name === subject);
      if (!s) return [] as ShardQ[];
      return fetch("/bank/" + s.file, { credentials: "omit", cache: "no-store" }).then((r) => { if (!r.ok) throw new Error("shard " + r.status); return r.json(); });
    });
    shardCache.set(subject, request);
    // Evict rejected shards so the retry path can actually request them again.
    void request.catch(() => { if (shardCache.get(subject) === request) shardCache.delete(subject); });
  }
  return shardCache.get(subject)!;
}

/* Daily Quiz pool: one small stratified sampler file, not the whole bank. */
export function fetchSampler(): Promise<ShardQ[]> {
  return fetch("/bank/sampler.json", { credentials: "omit", cache: "no-store" }).then((r) => { if (!r.ok) throw new Error("sampler " + r.status); return r.json(); });
}

/* Full-bank load — ONLY for full mocks, and only when a paper is started.
   Loads shards in parallel; each shard is eligible for signed worker caching,
   but may remain network-only when release trust or storage checks fail. */
export async function fetchAllShards(): Promise<ShardQ[]> {
  const m = await fetchBankManifest();
  const all = await Promise.all(m.subjects.map((s) => fetchSubjectShard(s.name)));
  return all.flat();
}
