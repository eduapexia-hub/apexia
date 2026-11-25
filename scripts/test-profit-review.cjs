/* Focused regression, not an independent curriculum/content audit. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),ts=require('typescript');
const source=fs.readFileSync('lib/deepLessonsMaths8.ts','utf8');const js=ts.transpile(source,{module:ts.ModuleKind.CommonJS});const ctx={exports:{}};vm.runInNewContext(js,ctx);
const data=ctx.exports.DEEP_MATHS_PL;const lesson=n=>data[Object.keys(data).find(k=>k.endsWith('-'+n))];
for(const [n,ans] of [[1,['15%','₹400','4% loss','No, many positive costs give the same zero sale price']],[2,['₹720','Marked price','12%','10%']],[3,['25%','≈ 11.11%','33⅓%','33⅓%']]])ans.forEach((a,i)=>assert.equal(lesson(n).checks[i].options[lesson(n).checks[i].answer],a));
assert.equal((460-400)/400*100,15);assert.equal(500/1.25,400);assert.equal((1000*8/10*9/10),720);
// Exact rational comparison: same-SP pair costs 2500/3 and 1250; loss 250/3 on total 6250/3.
assert.equal(250/6250*100,4);assert.equal((140*.8-100)/100*100,12);assert.equal((1000-800)/800*100,25);
assert.ok(Math.abs((1100/900-1)*100-200/9)<1e-9);assert.ok(Math.abs((120-90)/90*100-100/3)<1e-9);
assert.match(lesson(1).steps[3].body,/0 < x < 100/);assert.match(lesson(1).steps[1].body,/100% loss/);assert.match(lesson(2).steps[0].body,/100% discount/);assert.match(lesson(3).steps[3].body,/₹120/);
assert.doesNotMatch(source,/adjusted\.\.\. simplest/);assert.match(fs.readFileSync('lib/mathsUniverse.ts','utf8'),/0 < x < 100/);
console.log('PASS: 12 selected check answers, exact equal-SP derivation, discounts, false weights and edge cases');
