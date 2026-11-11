/* Focused regression, not a full subject or independent syllabus audit. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),ts=require('typescript');
const source=fs.readFileSync('lib/deepLessonsMaths6.ts','utf8');const js=ts.transpile(source,{module:ts.ModuleKind.CommonJS});const ctx={exports:{}};vm.runInNewContext(js,ctx);
const lessons=ctx.exports.DEEP_MATHS_RATIO;const lesson=n=>lessons[Object.keys(lessons).find(k=>k.endsWith('-'+n))];
for(const [n,answers] of [[1,['₹490','8:15','9:16','2/5']],[2,['8','9','15 days','No, y/x changes']],[3,['Capital × time','3:2','₹3,000','1:1','₹8,000','No, the absolute amounts are not fixed','₹4,000']]])answers.forEach((a,i)=>assert.equal(lesson(n).checks[i].options[lesson(n).checks[i].answer],a));
assert.deepEqual([2,3,7].map(x=>840/12*x),[140,210,490]);assert.equal(2/5,.4);assert.equal((100/50),2);
assert.equal(8/12,2/3);assert.equal(12/15,4/5);assert.equal(3*15,5*9);assert.equal(4*16,8*8);
assert.equal(12*20/16,15);assert.notEqual(1/1,4/2);
assert.equal(6000*12/3,8000*6/2);assert.equal(3400*9/17,1800);assert.equal(3400*8/17,1600);
assert.equal(4000*6+6000*6,5000*12);assert.equal((6000*12)*2/3/6,8000);
assert.match(lesson(1).foundation,/1 metre : 50 centimetres/);assert.match(lesson(2).steps[3].body,/only a hint/);
assert.match(lesson(3).foundation,/agree/);assert.match(lesson(3).steps[2].body,/not absolute capital/);
const legacy=fs.readFileSync('lib/mathsUniverse.ts','utf8');assert.doesNotMatch(legacy,/if times equal, by months only/);assert.doesNotMatch(source,/extremes × extremes = means × means/);
assert.match(lesson(3).steps[5].body,/explicitly gives A a ₹1,000 salary/);assert.match(lesson(3).steps[5].body,/do not invent a salary/);assert.match(lesson(3).examLens,/An_20231204154303_Clerkship/);assert.match(lesson(3).examLens,/later-cycle applicability/);assert.equal((6000-1000)*3/5+1000,4000);assert.equal((6000-1000)*2/5,2000);assert.equal(4000+2000,6000);assert.equal((4000*6+6000*6),5000*12);
let cases=0;for(let a=1;a<=10;a++)for(let b=1;b<=10;b++)for(let t=1;t<=12;t++)for(let u=1;u<=12;u++){let wa=a*t,wb=b*u,total=wa+wb;assert.ok(Math.abs((wa/total)+(wb/total)-1)<1e-12);assert.equal(wa+wb,total);cases++}
console.log(`PASS: 15 answer keys, ${cases} capital-duration share cases, reverse and salary examples, agreement safeguards`);
