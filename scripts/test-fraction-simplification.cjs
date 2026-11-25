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
const stats=chapters.find(c=>c.slug==='stats-adv');assert.deepEqual(Array.from(stats.lessons.slice(-2),l=>l.slug),['partition-values-quartiles-deciles-percentiles-5','finite-differences-and-interpolation-6']);stats.lessons=stats.lessons.slice(0,-2);
const grouped=chapters.find(c=>c.slug==='stats-adv').lessons.find(l=>l.slug==='median-mode-by-formula-grouped-2');assert.equal(grouped.learn[2].body,'Modal class = highest frequency. Median and mode use L and h; the assumed-mean formula uses class marks and step width, not L.');grouped.learn[2].body='Modal class = highest frequency. All three formulas need L (lower true limit), h (class width).';
const omit=new Set(['approximation-the-nearest-answer-wins-2','digit-sum-casting-out-nines-checks-3','lcm-hcf-drill-patterns-remainder-family-4','bodmas-the-rule-of-order-6','simplification-fractions-brackets-mixed-1']);let norm=chapters.map(x=>({...x,lessons:x.lessons.filter(l=>!omit.has(l.slug))}));assert.equal(crypto.createHash('sha256').update(JSON.stringify(norm)).digest('hex'),'48002ead532e12c54ed69ca14d41599759c8f5772ca6ce205a43bc7d69384875');
console.log(`PASS: 8 answer keys, ${n} signed rational operand cases, grouping and zero safeguards; unrelated lesson snapshot`);
