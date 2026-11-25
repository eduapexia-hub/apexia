/* Focused builder checks; not an independent subject, device or learner audit. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),ts=require('typescript');
const ctx={exports:{}};vm.runInNewContext(ts.transpile(fs.readFileSync('lib/deepLessonsMaths13.ts','utf8'),{module:ts.ModuleKind.CommonJS}),ctx);const lessons=ctx.exports.DEEP_MATHS_PROBABILITY;const l=Object.values(lessons)[0];
['1/3','3/4','1/6','2/3','25/51','1/2'].forEach((a,i)=>assert.equal(l.checks[i].options[l.checks[i].answer],a));
const dice=Array.from({length:36},(_,i)=>[Math.floor(i/6)+1,i%6+1]);assert.equal(dice.filter(([a,b])=>a+b===7).length,6);const known=dice.filter(([a,b])=>a===6||b===6);assert.equal(known.length,11);assert.equal(known.filter(([a,b])=>a+b>=10).length,5);assert.equal(dice.filter(([a,b])=>a===6&&a+b>=10).length,3);
const toss=['HH','HT','TH','TT'];assert.equal(toss.filter(x=>x.includes('H')).length,3);assert.equal([1,2,3,4,5,6].filter(x=>x%2===0||x>3).length,4);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-12);near((26/52)*(25/51)+(26/52)*(26/51),1/2);near(5/9*4/8,5/18);near((1-(5/6)**2),11/36);assert.notEqual(25/51,1/2);
assert.match(l.foundation,/independence.*further assumption/);assert.match(l.steps[4].body,/Before seeing the first card/);assert.match(l.examLens,/optional Botany Paper II/);const legacy=fs.readFileSync('lib/mathsUniverse.ts','utf8');assert.match(legacy,/given at least one die shows 6/);assert.match(legacy,/first die is specified as 6/);assert.match(legacy,/provided P\(B\) > 0/);assert.match(legacy,/SD by \|k\|/);
console.log('PASS: 6 selected answers, exhaustive two-die and coin outcome counts, conditional versus unconditional cards, complement and domain assumptions');
