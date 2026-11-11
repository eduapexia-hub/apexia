/* Reproducible observation audit, not a certification test.
   Runs the actual TypeScript learning-state module against isolated in-memory storage.
   No production data or network access; never clears a real student's data. */
const fs = require('fs');
const ts = require('typescript');
const vm = require('vm');
const assert = require('assert');
const src = fs.readFileSync('lib/learnProgress.ts', 'utf8');
const js = ts.transpileModule(src, {compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020}}).outputText;
const m = new Map();
const storage = {getItem(k) {return m.has(k) ? m.get(k) : null}, setItem(k,v) {m.set(k,String(v))}, key(i) {return [...m.keys()][i] ?? null}, get length(){return m.size}};
const sandbox = {exports: {}, localStorage: storage, Date, JSON, Math};
vm.runInNewContext(js, sandbox, {filename:'learnProgress.js'});
const p = sandbox.exports;
assert.equal(p.getState('lesson'), 'not-started');
p.recordOpen('lesson');
assert.equal(p.getState('lesson'), 'started');
p.recordResult('lesson-deepcheck', 3, 3);
assert.equal(p.getState('lesson-deepcheck'), 'understood');
assert.equal(p.getState('lesson'), 'started');
console.log('OBSERVED: deepcheck success is recorded under a separate key; base lesson stays started.');
p.recordResult('lesson-deepcheck', 0, 3);
assert.equal(p.getState('lesson-deepcheck'), 'mastery');
console.log('OBSERVED: first attempt 3/3 followed by 0/3 is labelled mastery.');
assert.equal(p.allProgress().length, 2);
console.log('OBSERVED: one opened lesson and its deepcheck appear as two progress entries.');
console.log('These are reproduced defects, not passing acceptance criteria.');
