/* Builder-led focused test, not an independent audit or financial advice. */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),ts=require('typescript');
const load=p=>{const c={exports:{}};vm.runInNewContext(ts.transpile(fs.readFileSync(p,'utf8'),{module:ts.ModuleKind.CommonJS}),c);return c.exports};
const key='mathematics/interest-world/annuities-regular-payments-and-time-value-4',l=load('lib/deepLessonsMaths20.ts').DEEP_MATHS_ANNUITY[key];
['1, 2, 3','₹3,310','₹100','₹3,000','Multiply by 1+i','₹121','1%'].forEach((a,i)=>assert.equal(l.checks[i].options[l.checks[i].answer],a));
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8*Math.max(1,Math.abs(y)),`${x} != ${y}`);let cases=0;
for(const i of [0,0.01,0.05,0.1,0.25]) for(let n=1;n<=12;n++){
 const q=1+i,R=100, fv=Array.from({length:n},(_,k)=>R*q**(n-1-k)).reduce((a,b)=>a+b,0), pv=Array.from({length:n},(_,k)=>R/q**(k+1)).reduce((a,b)=>a+b,0);
 const fvDue=Array.from({length:n},(_,k)=>R*q**(n-k)).reduce((a,b)=>a+b,0), pvDue=Array.from({length:n},(_,k)=>R/q**k).reduce((a,b)=>a+b,0);
 near(fv,i?R*(q**n-1)/i:n*R);near(pv,i?R*(1-q**-n)/i:n*R);near(fvDue,fv*q);near(pvDue,pv*q);near(pv*q**n,fv);cases++;
}
near(121/1.1+121/1.21,210);near(3310*1.1,3641);near((1.01**12-1)*100,12.682503013196972);
const old=load('../backups/step628-pre/mathsUniverse.ts').mathsUniverseChapters().find(c=>c.slug==='interest-world'), now=load('lib/mathsUniverse.ts').mathsUniverseChapters().find(c=>c.slug==='interest-world');
assert.equal(old.lessons.length,3);assert.equal(now.lessons.length,4);assert.equal(JSON.stringify(now.lessons.slice(0,3)),JSON.stringify(old.lessons));assert.equal(now.lessons[3].slug,'annuities-regular-payments-and-time-value-4');
assert.match(l.examLens,/not the whole item/);assert.match(l.steps[6].body,/Continuous compounding/);assert.match(l.steps[2].body,/i = 0/);
console.log(`PASS: 7 answer keys, ${cases} rate/count cases independently summed vs PV/FV formulas including due and zero, loan/rate examples and unchanged three existing lesson objects`);
