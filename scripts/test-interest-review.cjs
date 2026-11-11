/* Focused tests only; not independent curriculum approval. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),ts=require('typescript');
const source=fs.readFileSync('lib/deepLessonsMaths9.ts','utf8');const js=ts.transpile(source,{module:ts.ModuleKind.CommonJS});const ctx={exports:{}};vm.runInNewContext(js,ctx);
const data=ctx.exports.DEEP_MATHS_INT;const lesson=n=>data[Object.keys(data).find(k=>k.endsWith('-'+n))];
for(const [n,answers] of [[1,['₹1,200','12.5 years','₹400','No, interest remains zero']],[2,['₹2,100','₹100','₹11,025','₹1,025']],[3,['₹12,100','24,200','₹2,200','₹10,500']]])answers.forEach((a,i)=>assert.equal(lesson(n).checks[i].options[lesson(n).checks[i].answer],a));
assert.equal(5000*8*3/100,1200);assert.equal(6000*10*8/12/100,400);assert.equal(100/8,12.5);
assert.equal(10000*121/100-10000,2100);assert.equal(10000*102/100-10000,200);assert.equal(10000*10201/10000,10201);
assert.equal(10000*11025/10000,11025);assert.equal(10000*1331/1000-10000-3000,310);
assert.equal(12100*10/11+12100*100/121,21000);assert.equal(2200*11/10+2200,4620);assert.equal(21000/2,10500);
assert.match(lesson(1).steps[1].body,/day-count convention/);assert.match(lesson(2).steps[1].body,/effective annual rate/);assert.match(lesson(3).visual.note,/SAME face value/);assert.match(lesson(3).steps[2].body,/not a universal formula/);
const legacy=fs.readFileSync('lib/mathsUniverse.ts','utf8');assert.doesNotMatch(legacy,/8\.33% = 1\/12|₹12,105|use 365 \(bank\)/);
console.log('PASS: 12 selected checks, SI/CI, zero rates, payment models and legacy safeguards');
