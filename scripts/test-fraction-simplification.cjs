/* Builder-led focused mathematical checks, not independent subject approval. */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),ts=require('typescript'),crypto=require('crypto');
function load(p){let c={exports:{}};vm.runInNewContext(ts.transpile(fs.readFileSync(p,'utf8'),{module:ts.ModuleKind.CommonJS}),c);return c.exports}
const key='mathematics/arith-drills/simplification-fractions-brackets-mixed-1',l=load('lib/deepLessonsMaths27.ts').DEEP_MATHS_SIMPLIFY[key];
['5/6','7/12','8/9','−5/6','4','5/3','Undefined','1'].forEach((a,i)=>assert.equal(l.checks[i].options[l.checks[i].answer],a));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);let n=0;
for(let a=-5;a<=5;a++)for(let b=1;b<=7;b++)for(let c=-5;c<=5;c++)for(let d=1;d<=7;d++){
 near(a/b+c/d,(a*d+c*b)/(b*d));near(a/b-c/d,(a*d-c*b)/(b*d));near((a/b)*(c/d),(a*c)/(b*d));if(c!==0)near((a/b)/(c/d),(a*d)/(b*c));n++;
}
near(1/2+1/3,5/6);near(3/4-1/6,7/12);near((-2/3)/(4/5),-5/6);near((1/2)/(1/4)*2,4);near((1/2)/((1/4)*2),1);near((3/5)*(25/9)/(5/3),1);near((2+3)/3,5/3);
const chapters=load('lib/mathsUniverse.ts').mathsUniverseChapters(),unit=chapters.find(x=>x.slug==='arith-drills'),bod=chapters.find(x=>x.slug==='number-system').lessons.find(x=>x.slug==='bodmas-the-rule-of-order-6');assert.equal(unit.lessons[0].slug,'simplification-fractions-brackets-mixed-1');assert.match(bod.learn[4].body,/ambiguous/);assert.match(l.steps[2].body,/division by 0 is undefined/);assert.match(l.steps[3].body,/cannot cancel individual terms/);
const omit=new Set(['approximation-the-nearest-answer-wins-2','digit-sum-casting-out-nines-checks-3','lcm-hcf-drill-patterns-remainder-family-4','bodmas-the-rule-of-order-6','simplification-fractions-brackets-mixed-1']);let norm=chapters.map(x=>({...x,lessons:x.lessons.filter(l=>!omit.has(l.slug))}));assert.equal(crypto.createHash('sha256').update(JSON.stringify(norm)).digest('hex'),'c9cf548f2c67263af891df13c487267b2b8b2b62d1f656157428951a4ab83f2b');
console.log(`PASS: 8 answer keys, ${n} signed rational operand cases, grouping and zero safeguards; unrelated lesson snapshot`);
