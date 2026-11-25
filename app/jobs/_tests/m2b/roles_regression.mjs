// Regression for the roles 18-versus-28 report (AD-M2B-11). Compares the PUBLIC authorities.json `roles`
// with the database snapshot (docs/m2b/roles_db_snapshot.json, read-only query of jobs.authority.roles).
// Public form is the array joined with ", ". Conducts = roles token "conducts" OR exam-linked (CONDUCTS_RULE).
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const pub = JSON.parse(readFileSync(join(REPO, "public/data/jobs/authorities.json"), "utf8"));
const snap = JSON.parse(readFileSync(join(REPO, "docs/m2b/roles_db_snapshot.json"), "utf8"));
const numbers = JSON.parse(readFileSync(join(REPO, "docs/NUMBERS.json"), "utf8")).numbers;
const pubBy = Object.fromEntries(pub.map((r) => [r.slug, r]));
const checks = [];
const ok = (name, pass, detail = "") => checks.push({ name, pass, detail });
ok("row count equals database (268)", pub.length === snap.rows.length, `${pub.length} vs ${snap.rows.length}`);
const mismatch = snap.rows.filter((r) => !pubBy[r.slug] || pubBy[r.slug].roles !== r.roles.join(", "));
ok("every public roles string equals the database array joined with ', '", mismatch.length === 0, `${mismatch.length} mismatches`);
const tokenConducts = snap.rows.filter((r) => r.roles.includes("conducts")).length;
const union = snap.rows.filter((r) => r.roles.includes("conducts") || r.exam_linked).length;
ok("roles token 'conducts' count from database = 18", tokenConducts === 18, String(tokenConducts));
ok("conducts union (roles token OR exam link) = 28", union === 28, String(union));
const pubUnion = pub.filter((r) => r.roles.split(",").map((t) => t.trim()).includes("conducts")).length;
ok("public roles-token count equals database roles-token count", pubUnion === tokenConducts, `${pubUnion} vs ${tokenConducts}`);
const n = numbers.find((x) => x.id === "authorities.conducts");
ok("NUMBERS authorities.conducts equals the union (28)", !!n && n.value === union, n ? String(n.value) : "missing");
const bad = checks.filter((c) => !c.pass);
for (const c of checks) console.log(`${c.pass ? "PASS" : "FAIL"}  ${c.name}${c.detail ? "  [" + c.detail + "]" : ""}`);
console.log(`roles regression: ${checks.length - bad.length}/${checks.length} checks passed`);
process.exit(bad.length ? 1 : 0);
