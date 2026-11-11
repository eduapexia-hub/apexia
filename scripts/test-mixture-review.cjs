/* Focused regression, not independent content/syllabus approval. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),ts=require('typescript');
const source=fs.readFileSync('lib/deepLessonsMaths7.ts','utf8');const js=ts.transpile(source,{module:ts.ModuleKind.CommonJS});const ctx={exports:{}};vm.runInNewContext(js,ctx);
const data=ctx.exports.DEEP_MATHS_MIX;const lesson=n=>data[Object.keys(data).find(k=>k.endsWith('-'+n))];
for(const [n,ans] of [[4,['1:1','2:1','1:1','1:3']],[5,['54 litres','64.8 litres','₹42/kg','7.5 L']]])ans.forEach((a,i)=>assert.equal(lesson(n).checks[i].options[lesson(n).checks[i].answer],a));
assert.equal((40+3*70)/4,62.5);assert.equal((3*40+70)/4,47.5);assert.equal((1*30+3*50)/4,45);
assert.equal((2*60+0)/3,40);assert.equal(60*9/10*9/10,48.6);assert.equal(80*9/10*9/10,64.8);
assert.equal(10*(1-5/20),7.5);assert.equal((2*30+3*50)/5,42);assert.equal(20/(10+10),1);
assert.match(lesson(4).steps[0].body,/CHEAPER ingredient/);assert.match(lesson(4).steps[4].body,/outside/);assert.match(lesson(5).steps[1].body,/n = 0/);assert.match(lesson(5).steps[1].body,/mix thoroughly/i);
assert.doesNotMatch(source,/The number landing beside a price is the quantity of the OTHER ingredient/);
assert.doesNotMatch(fs.readFileSync('lib/mathsUniverse.ts','utf8'),/extremes × extremes = means × means/);
console.log('PASS: 8 answer options, unequal cross, replacement and domain safeguards');
