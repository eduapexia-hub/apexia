/* Focused check: not an independent curriculum or browser/device audit. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),ts=require('typescript');
const source=fs.readFileSync('lib/deepLessonsMaths10.ts','utf8');const js=ts.transpile(source,{module:ts.ModuleKind.CommonJS});const ctx={exports:{}};vm.runInNewContext(js,ctx);
const data=ctx.exports.DEEP_MATHS_TWS;const lesson=n=>data[Object.keys(data).find(k=>k.endsWith('-'+n))];
for(const [n,ans] of [[1,['7.2 days','12 days','7/12','2:3']],[2,['24 hours','2.4 hours','15 days','It stays unchanged']],[3,['20 m/s','48 km/h','60 km/h','It grows at 20 km/h']]])ans.forEach((a,i)=>assert.equal(lesson(n).checks[i].options[lesson(n).checks[i].answer],a));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
near(1/(1/12+1/18),7.2);near(1/(1/12+1/15),20/3);near(1-5*(1/20+1/30),7/12);near((1-5*(1/20+1/30))/(1/30),17.5);
assert.equal(2*2/6,2/3);near(1/(1/6-1/8),24);near(1/(1/4+1/6),2.4);assert.equal(1/8-1/8,0);
assert.equal(72*5/18,20);assert.equal(150/2.5,60);assert.equal(2*40*60/(40+60),48);assert.equal(60-40,20);
assert.match(lesson(1).steps[2].body,/rate × time/);assert.match(lesson(2).steps[2].body,/boundary/);assert.match(lesson(3).steps[3].body,/pulling away/);
const legacy=fs.readFileSync('lib/mathsUniverse.ts','utf8');assert.doesNotMatch(legacy,/Arithmetic mean for average speed is wrong whenever times differ/);
console.log('PASS: 12 selected answers, rates, unequal wage time, pipes and relative/average speed');
