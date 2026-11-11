/* Step 578 bundle gate: no client JS chunk may quietly regrow into a
   whole-bank bundle again. Threshold from actual Step 578 build output:
   largest non-admin chunk ~200 KB raw; gate fails above 750 KB raw.
   The Admin Desk chunk is reported as a warning (owner-only, lazy panels),
   not a failure — recorded in KNOWN_ISSUES for later splitting. */
import fs from "node:fs";
import path from "node:path";
const dir = path.join(process.cwd(), "out/_next/static/chunks");
const files = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith(".js")) files.push(p); } };
walk(dir);
files.sort((a, b) => fs.statSync(b).size - fs.statSync(a).size);
let fail = false;
for (const f of files.slice(0, 8)) {
  const kb = Math.round(fs.statSync(f).size / 1024);
  const rel = path.relative(process.cwd(), f);
  const isAdmin = rel.includes("/admin/");
  if (kb > 750 && !isAdmin) { console.log(`FAIL ${kb} KB ${rel}`); fail = true; }
  else console.log(`${isAdmin && kb > 750 ? "WARN(admin)" : "ok"} ${kb} KB ${rel}`);
}
const practiceHtml = fs.readFileSync(path.join(process.cwd(), "out/practice.html"), "utf8");
if (practiceHtml.length > 200 * 1024) { console.log(`FAIL practice.html ${practiceHtml.length} B (bank data inlined?)`); fail = true; }
else console.log(`ok practice.html ${practiceHtml.length} B`);
process.exit(fail ? 1 : 0);
