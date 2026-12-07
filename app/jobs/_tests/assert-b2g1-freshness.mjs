// B2G-1 deterministic freshness semantics regression checks.
// Run: node app/jobs/_tests/assert-b2g1-freshness.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { snapshotState, windowStatus } from "../_gen/composites.mjs";

const rendered = snapshotState({
  relationsExportedOn: "2026-11-22",
  numbersGeneratedAt: "2026-11-21T06:45:56Z",
  buildDate: "2026-12-01",
});
assert.match(rendered, /relations exported: 2026-11-22/);
assert.match(rendered, /counts generated: 2026-11-21T06:45:56Z/);
assert.match(rendered, /Static site built: 2026-12-01/);
assert.match(rendered, /does not monitor source sites live/);
assert.match(rendered, /A new build does not refresh these snapshots/);

const build = readFileSync(resolve("app/jobs/_gen/build.mjs"), "utf8");
assert.match(build, /C\.snapshotState\(\{ relationsExportedOn: REL\.meta\.exported_on/);
assert.match(build, /windowStatus\(v, TODAY\)/);
assert.match(build, /Snapshot metadata — relations exported:/);
assert.match(build, /counts generated:.*meta\.generated_at/s);
assert.doesNotMatch(build, /records as stored in the database when the site was built/);
assert.doesNotMatch(build, /staleState\(TODAY\)/);

// Window state remains a build-date calculation, independent of snapshot metadata.
assert.equal(windowStatus({ kind: "application-window", deadline: "2026-12-01" }, "2026-12-01").label, "Closing soon");
assert.equal(windowStatus({ kind: "application-window", deadline: "2026-12-09" }, "2026-12-01").label, "Open");
console.log("B2G-1 freshness semantics: PASS");
