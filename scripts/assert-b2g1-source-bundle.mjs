// Offline mechanics validator for the proposed private B2G-1 JSONL bundle.
// It never connects to a database and cannot prove transaction claims.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { basename, join, resolve, sep } from "node:path";
import { EXPECTED_SCHEMA_DESCRIPTOR_ID, EXPECTED_SCHEMA_DESCRIPTOR_VERSION, EXPECTED_SCHEMA_FINGERPRINT } from "./b2g1-source-schema-contract.mjs";
export const SCHEMA_REFERENCE = Object.freeze({path:"supabase/migrations/20261128183255_b2f_schema_only_reconstruction_20261128.sql",blob_sha1:"b5cf29aae63cc21d15372d62198e318718a2d7b0"});
export const TABLE_KEYS = Object.freeze({
"jobs.authority":["id"],"jobs.authority_post":["authority_slug","post_slug"],"jobs.department":["id"],"jobs.exam":["id"],
"jobs.exam_authority":["exam_slug","authority_slug","role"],"jobs.exam_post":["exam_slug","post_slug"],"jobs.job_notices":["id"],
"jobs.notice_vacancy":["notice_slug","vacancy_slug"],"jobs.post":["id"],"jobs.post_department":["post_slug","department_slug"],
"jobs.register":["key"],"jobs.register_member":["register_key","authority_slug"],"jobs.vacancy":["id"],"jobs.watch_config":["authority_slug"]});
// Minimum source projection required to recompute the 90 DB-labelled NUMBERS SQL metrics.
// Primary-key columns are independently mandatory through TABLE_KEYS. This is not the
// complete transformation/publication projection; those requirements need separate review.
export const NUMBERS_REQUIRED_COLUMNS = Object.freeze({
"jobs.authority":["category","confidence","contact_state","host","origin","read_url","roles","slug","url_found_by"],
"jobs.authority_post":[],
"jobs.department":[],
"jobs.exam":["variants"],
"jobs.exam_authority":[],
"jobs.exam_post":["evidence_file"],
"jobs.job_notices":[],
"jobs.notice_vacancy":[],
"jobs.post":["exam_link_state","slug","source_file"],
"jobs.post_department":[],
"jobs.register":[],
"jobs.register_member":[],
"jobs.vacancy":["kind"],
"jobs.watch_config":["cadence","listing_url","methods"]
});
export const TABLE_COLUMNS = Object.freeze({
"jobs.authority":["id","slug","corpus_id","name","name_bn","host","category","roles","public_label","status","origin","confidence","contact","notes","source_file","source_url","snapshot_at","contact_state","url_found_by","evidence_url","read_url"],
"jobs.authority_post":["authority_slug","post_slug"],
"jobs.department":["id","slug","corpus_id","name","name_bn","parent_slug","origin","source_file","source_url","snapshot_at"],
"jobs.exam":["id","slug","corpus_id","name","name_bn","authority_slugs","stages","subjects","posts_covered","origin","source_file","source_url","snapshot_at","variants"],
"jobs.exam_authority":["exam_slug","authority_slug","role"],
"jobs.exam_post":["exam_slug","post_slug","evidence_file","evidence_line","evidence_text"],
"jobs.job_notices":["id","host","item_key","kind","title","memo","href","start_date","end_date","state","stage","payload","signature","first_seen","last_seen","kind_family","deadline","validity_end","parent_key","date_flags","public_state","corpus_id","slug","origin","source_file","source_url","snapshot_at","authority_slug","parent_state"],
"jobs.notice_vacancy":["notice_slug","vacancy_slug"],
"jobs.post":["id","slug","corpus_id","name","name_bn","group_code","department_slug","origin","source_file","source_url","snapshot_at","qualification","selection","exam_hint","authority_label","group_source","exam_link_state"],
"jobs.post_department":["post_slug","department_slug"],
"jobs.register":["key","title","total","named","source"],
"jobs.register_member":["register_key","authority_slug","ordinal"],
"jobs.vacancy":["id","slug","corpus_id","title","authority_slug","posts","notice_ref","posted_on","deadline","selection_method","origin","source_file","source_url","snapshot_at","kind"],
"jobs.watch_config":["authority_slug","host","cadence","listing_url","parser_family","methods","tls_profile","deep_links","district_path","requests_per_day","enabled","verified_by","verified_at","route_note"]
});
const fail=(m)=>{throw new Error(m)}, obj=(v)=>v!==null&&typeof v==="object"&&!Array.isArray(v), hash=(b)=>createHash("sha256").update(b).digest("hex");
function canon(v){if(v===null||typeof v!=="object")return JSON.stringify(v);if(Array.isArray(v))return "["+v.map(canon).join(",")+"]";return "{"+Object.keys(v).sort().map(k=>JSON.stringify(k)+":"+canon(v[k])).join(",")+"}";}
export function computeSnapshotId(m){
const p={contract_id:m.contract_id,contract_version:m.contract_version,status:m.status,source_schema_reference:m.source_schema_reference,
source_repository_commit:m.source_repository_commit,exporter:m.exporter,capture_started_at:m.capture_started_at,
capture_transaction_timestamp:m.capture_transaction_timestamp,transaction_isolation:m.transaction_isolation,read_only:m.read_only,
same_connection:m.same_connection,single_transaction:m.single_transaction,database_id:m.database_id,
tables:m.tables.map(t=>({name:t.name,file:t.file,columns:t.columns,primary_key:t.primary_key,row_count:t.row_count,byte_count:t.byte_count,sha256:t.sha256})).sort((a,b)=>a.name<b.name?-1:a.name>b.name?1:0)};
return "sha256:"+hash(Buffer.from(canon(p),"utf8"));
}
function cmp(a,b,pk){for(const k of pk){const x=a[k],y=b[k],t=typeof x;if(!["string","number","boolean"].includes(t)||t!==typeof y||(t==="number"&&(!Number.isFinite(x)||!Number.isFinite(y))))fail("invalid primary-key value type: "+k);if(x<y)return -1;if(x>y)return 1;}return 0;}
export function validateBundle(dir){
const root=resolve(dir);let m;try{m=JSON.parse(readFileSync(join(root,"manifest.json"),"utf8"));}catch(e){fail("manifest missing or malformed: "+e.message);}
if(!obj(m))fail("manifest must be a JSON object");
const req=["contract_id","contract_version","status","source_schema_reference","source_repository_commit","exporter","capture_started_at","capture_transaction_timestamp","transaction_isolation","read_only","same_connection","single_transaction","database_id","snapshot_id","tables"];
for(const k of req)if(!(k in m))fail("manifest missing required field: "+k);
if(m.contract_id!=="apexia.b2g1.private-source-bundle"||m.contract_version!==1||m.status!=="fixture-only")fail("fixture validator accepts fixture-only bundles only; captured status requires a separate approved capture verifier");
if(!obj(m.source_schema_reference)||m.source_schema_reference.path!==SCHEMA_REFERENCE.path||m.source_schema_reference.blob_sha1!==SCHEMA_REFERENCE.blob_sha1)fail("schema reference pin mismatch");
if(m.source_schema_reference.descriptor_id!==EXPECTED_SCHEMA_DESCRIPTOR_ID||m.source_schema_reference.descriptor_version!==EXPECTED_SCHEMA_DESCRIPTOR_VERSION)fail("schema descriptor identity/version mismatch");
if(!/^[a-f0-9]{64}$/.test(m.source_schema_reference.reference_schema_fingerprint||"")||!/^[a-f0-9]{64}$/.test(m.source_schema_reference.live_schema_fingerprint||""))fail("invalid schema fingerprint metadata");
if(m.source_schema_reference.reference_schema_fingerprint!==EXPECTED_SCHEMA_FINGERPRINT||m.source_schema_reference.live_schema_fingerprint!==EXPECTED_SCHEMA_FINGERPRINT)fail("schema fingerprint mismatch: manifest values do not match the independently pinned 14-table descriptor");
if(!/^[a-f0-9]{40}$/.test(m.source_repository_commit||""))fail("invalid source repository commit");
if(!obj(m.exporter)||typeof m.exporter.name!=="string"||!m.exporter.name.trim()||typeof m.exporter.version!=="string"||!m.exporter.version.trim())fail("invalid exporter identity");
if(!/^[a-f0-9]{40}$/.test(m.exporter.commit||""))fail("invalid exporter commit");
const iso=v=>typeof v==="string"&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?Z$/.test(v)&&Number.isFinite(Date.parse(v));
if(!iso(m.capture_started_at)||!iso(m.capture_transaction_timestamp))fail("capture timestamps must be valid UTC ISO timestamps");
if(m.transaction_isolation!=="REPEATABLE READ"||m.read_only!==true||m.same_connection!==true||m.single_transaction!==true)fail("declared capture claims do not meet read-only repeatable-read contract");
if(typeof m.database_id!=="string"||!m.database_id.trim()||/password|token|secret|postgres(?:ql)?:\/\//i.test(m.database_id))fail("database_id must be a non-secret identifier");
if(typeof m.snapshot_id!=="string"||!m.snapshot_id.trim())fail("snapshot_id is required");
if(!Array.isArray(m.tables)||m.tables.length!==Object.keys(TABLE_KEYS).length)fail("manifest must contain exactly the expected 14 tables");
const names=new Set(),files=new Set(),expected=new Set();let total=0;
for(const t of m.tables){
if(!obj(t)||typeof t.name!=="string"||!Object.hasOwn(TABLE_KEYS,t.name))fail("unexpected or malformed table entry");
if(names.has(t.name))fail("duplicate table entry: "+t.name);names.add(t.name);
const expectedPath="tables/"+t.name+".jsonl";if(t.file!==expectedPath||t.file.startsWith("/")||t.file.split("/").includes(".."))fail("invalid bundle path for "+t.name);
if(files.has(t.file))fail("duplicate table file: "+t.file);files.add(t.file);expected.add(basename(t.file));
if(!Array.isArray(t.columns)||!t.columns.length||t.columns.some(c=>typeof c!=="string"||!c.trim())||new Set(t.columns).size!==t.columns.length)fail(t.name+": invalid declared columns");
if(t.columns.some(c=>!TABLE_COLUMNS[t.name].includes(c)))fail(t.name+": unapproved source column: "+t.columns.find(c=>!TABLE_COLUMNS[t.name].includes(c)));
const requiredColumns=NUMBERS_REQUIRED_COLUMNS[t.name]||[];if(requiredColumns.some(c=>!t.columns.includes(c)))fail(t.name+": missing NUMBERS-required source column: "+requiredColumns.find(c=>!t.columns.includes(c)));
const pk=TABLE_KEYS[t.name];if(!Array.isArray(t.primary_key)||JSON.stringify(t.primary_key)!==JSON.stringify(pk)||pk.some(c=>!t.columns.includes(c)))fail(t.name+": primary key declaration mismatch");
if(!Number.isSafeInteger(t.row_count)||t.row_count<0||!Number.isSafeInteger(t.byte_count)||t.byte_count<0)fail(t.name+": invalid row/byte count");
if(!/^[a-f0-9]{64}$/.test(t.sha256||""))fail(t.name+": invalid SHA-256");
const p=resolve(root,t.file);if(!p.startsWith(root+sep))fail(t.name+": path escapes bundle root");let bytes;try{bytes=readFileSync(p);}catch{fail(t.name+": table file missing");}
if(bytes.length!==t.byte_count)fail(t.name+": byte count mismatch");if(hash(bytes)!==t.sha256)fail(t.name+": SHA-256 mismatch");
if(bytes.length&&bytes[bytes.length-1]!==10)fail(t.name+": JSONL must end with newline");
const raw=bytes.toString("utf8"),lines=raw===""?[]:raw.slice(0,-1).split("\n");if(lines.length!==t.row_count)fail(t.name+": row count mismatch");
const seen=new Set();let previous=null;
for(let i=0;i<lines.length;i++){let row;try{row=JSON.parse(lines[i]);}catch{fail(t.name+": malformed JSONL at row "+(i+1));}
if(!obj(row))fail(t.name+": row "+(i+1)+" must be an object");const keys=Object.keys(row);
if(canon(row)!==lines[i])fail(t.name+": row "+(i+1)+" is not canonical JSON");
if(keys.length!==t.columns.length||keys.some(k=>!t.columns.includes(k)))fail(t.name+": row "+(i+1)+" does not match declared columns");
if(pk.some(k=>row[k]===null||row[k]===undefined))fail(t.name+": null/missing primary key at row "+(i+1));
const token=JSON.stringify(pk.map(k=>row[k]));if(seen.has(token))fail(t.name+": duplicate primary key at row "+(i+1));seen.add(token);
if(previous&&cmp(previous,row,pk)>=0)fail(t.name+": primary-key order is not strictly increasing");previous=row;}
total+=lines.length;}
if(names.size!==Object.keys(TABLE_KEYS).length||Object.keys(TABLE_KEYS).some(n=>!names.has(n)))fail("incomplete table inventory");
let actual;try{actual=readdirSync(join(root,"tables")).filter(n=>n.endsWith(".jsonl"));}catch{fail("tables directory missing");}
if(actual.length!==expected.size||actual.some(n=>!expected.has(n)))fail("unexpected or missing JSONL table file");
if(m.snapshot_id!==computeSnapshotId(m))fail("snapshot ID does not match immutable metadata and table hashes");
return {tables:names.size,rows:total,snapshot_id:m.snapshot_id};}
if(process.argv[1]&&resolve(process.argv[1])===resolve(new URL(import.meta.url).pathname)){try{const r=validateBundle(process.argv[2]||fail("usage: node scripts/assert-b2g1-source-bundle.mjs <bundle-directory>"));console.log("PASS B2G-1 source bundle fixture mechanics: "+r.tables+" tables / "+r.rows+" rows ("+r.snapshot_id+")");console.log("LIMITATION: transaction fields are metadata claims only; no database capture was performed or verified");}catch(e){console.error("FAIL B2G-1 source bundle: "+e.message);process.exitCode=1;}}