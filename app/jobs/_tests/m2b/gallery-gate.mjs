// M2b gallery production gate (LD5/LD6). Called after `next build` by scripts/assert-r18.mjs
// (package.json is left unchanged so the M2-T5 dependency check stays exact).
// Fails if the development gallery or any labelled fixture reaches the production output.
// CLI: node gallery-gate.mjs [outDir]   |   node gallery-gate.mjs --selftest
import { readdirSync, readFileSync, statSync, existsSync, mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join, resolve, extname } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

const TEXT = new Set([".html", ".htm", ".js", ".mjs", ".css", ".json", ".xml", ".txt", ".map", ".csv", ".webmanifest"]);
const MARKERS = ["__fixture", "jb-fixture-label", "data-fixture=", "jobs/_gallery", "Jobs component gallery"];

export function scan(out) {
  const problems = [];
  if (existsSync(join(out, "jobs", "_gallery"))) problems.push("out/jobs/_gallery exists (gallery shipped)");
  const walk = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (TEXT.has(extname(e.name).toLowerCase())) {
        const s = readFileSync(p, "utf8");
        for (const m of MARKERS) if (s.includes(m)) problems.push(`${p.slice(out.length + 1)} contains "${m}"`);
      }
    }
  };
  walk(out);
  const sm = join(out, "sitemap.xml");
  if (existsSync(sm) && readFileSync(sm, "utf8").includes("_gallery")) problems.push("sitemap.xml lists the gallery");
  return problems;
}

/** Returns the list of problems (empty = pass). Prints the verdict. */
export function runGate(outArg = "out") {
  const out = resolve(outArg);
  if (!existsSync(out) || !statSync(out).isDirectory()) { console.error(`gallery-gate: no output directory at ${out}`); return ["no output directory"]; }
  const problems = scan(out);
  if (problems.length) console.error("gallery-gate: FAIL — development gallery or fixture leaked into production output:\n  " + problems.join("\n  "));
  else console.log("gallery-gate: PASS — no gallery route, fixture marker or sitemap entry in " + out);
  return problems;
}

export function selftest() {
  // Break-it test: a planted fixture must be caught, and a clean tree must pass.
  const dir = mkdtempSync(join(tmpdir(), "gallery-gate-"));
  mkdirSync(join(dir, "jobs"), { recursive: true });
  writeFileSync(join(dir, "jobs", "index.html"), "<html><body>clean</body></html>");
  const clean = scan(dir).length === 0;
  writeFileSync(join(dir, "jobs", "leak.html"), '<div class="__fixture">x</div>');
  const caught = scan(dir).some((x) => x.includes("__fixture"));
  rmSync(dir, { recursive: true, force: true });
  return { clean, caught, ok: clean && caught };
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1]);
if (isMain) {
  if (process.argv[2] === "--selftest") {
    const r = selftest();
    if (!r.ok) { console.error(`gallery-gate selftest FAIL clean=${r.clean} caught=${r.caught}`); process.exit(1); }
    console.log("gallery-gate selftest PASS: clean tree passes; planted fixture caught");
  } else {
    process.exit(runGate(process.argv[2]).length ? 1 : 0);
  }
}
