// Synthetic-only fixture factory. Values are invented test tokens, not production rows.
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TABLE_KEYS, NUMBERS_REQUIRED_COLUMNS, SCHEMA_REFERENCE, computeSnapshotId } from "../../assert-b2g1-source-bundle.mjs";
import { EXPECTED_SCHEMA_DESCRIPTOR_ID, EXPECTED_SCHEMA_DESCRIPTOR_VERSION, EXPECTED_SCHEMA_FINGERPRINT } from "../../b2g1-source-schema-contract.mjs";
const canon=(v)=>{if(v===null||typeof v!=="object")return JSON.stringify(v);if(Array.isArray(v))return "["+v.map(canon).join(",")+"]";return "{"+Object.keys(v).sort().map(k=>JSON.stringify(k)+":"+canon(v[k])).join(",")+"}";};
const digest=(b)=>createHash("sha256").update(b).digest("hex");
export function createFixtureBundle(root){
mkdirSync(join(root,"tables"),{recursive:true});const tables=[];
for(const [name,pk] of Object.entries(TABLE_KEYS)){
const columns=[...new Set([...pk,...(NUMBERS_REQUIRED_COLUMNS[name]||[])])].sort();
const rows=["fixture-a","fixture-b"].map(s=>{const r={};for(const k of pk)r[k]=name.replaceAll(".","-")+"-"+k+"-"+s;for(const k of (NUMBERS_REQUIRED_COLUMNS[name]||[]))r[k]="fixture-"+k+"-"+s;return r;});
rows.sort((a,b)=>{const x=JSON.stringify(pk.map(k=>a[k])),y=JSON.stringify(pk.map(k=>b[k]));return x<y?-1:x>y?1:0;});
const bytes=Buffer.from(rows.map(canon).join("\n")+"\n","utf8"),file="tables/"+name+".jsonl";writeFileSync(join(root,file),bytes);
tables.push({name,file,columns,primary_key:pk,row_count:rows.length,byte_count:bytes.length,sha256:digest(bytes)});
}
const m={contract_id:"apexia.b2g1.private-source-bundle",contract_version:1,status:"fixture-only",
source_schema_reference:{...SCHEMA_REFERENCE,descriptor_id:EXPECTED_SCHEMA_DESCRIPTOR_ID,descriptor_version:EXPECTED_SCHEMA_DESCRIPTOR_VERSION,reference_schema_fingerprint:EXPECTED_SCHEMA_FINGERPRINT,live_schema_fingerprint:EXPECTED_SCHEMA_FINGERPRINT},source_repository_commit:"f".repeat(40),
exporter:{name:"synthetic-fixture-factory",version:"1.0.0",commit:"e".repeat(40)},capture_started_at:"2026-12-02T00:00:00Z",
capture_transaction_timestamp:"2026-12-02T00:00:01Z",transaction_isolation:"REPEATABLE READ",read_only:true,
same_connection:true,single_transaction:true,database_id:"synthetic-fixture-database",snapshot_id:"",tables};
m.snapshot_id=computeSnapshotId(m);
writeFileSync(join(root,"manifest.json"),JSON.stringify(m,null,2)+"\n");return m;
}