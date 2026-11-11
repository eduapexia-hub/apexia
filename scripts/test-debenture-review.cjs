/* Builder-focused numerical and preservation checks, not independent audit. */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),ts=require('typescript'),crypto=require('crypto');
function load(p){let c={exports:{}};vm.runInNewContext(ts.transpile(fs.readFileSync(p,'utf8'),{module:ts.ModuleKind.CommonJS}),c);return c.exports}
const key='mathematics/interest-world/debenture-valuation-cash-flow-foundations-7',l=load('lib/deepLessonsMaths23.ts').DEEP_MATHS_DEBENTURE[key];
['₹100','₹1,000','₹1,100','₹1,000','₹1,200','Below face','6%','No, actual terms and risks may differ'].forEach((a,i)=>assert.equal(l.checks[i].options[l.checks[i].answer],a));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9*Math.max(1,Math.abs(b)),`${a} != ${b}`);let cases=0;
for(const face of [100,1000])for(const coupon of [0,.05,.1,.2])for(const discount of [0,.05,.1,.2])for(let n=1;n<=8;n++){
 const C=face*coupon,q=1+discount;let sum=face/q**n;for(let k=1;k<=n;k++)sum+=C/q**k;
 const formula=discount?C*(1-q**(-n))/discount+face/q**n:n*C+face;near(sum,formula);
 if(coupon===discount)near(sum,face);else if(coupon>discount)assert.ok(sum>face);else assert.ok(sum<face);cases++;
}
near(100/1.1+1100/1.21,1000);near(1210/1.21,1000);near(100/1.2+1100/1.44,847.2222222222);near(100/1+1100/1,1200);
// Counterexample: coupon rate equals discount, but premium redemption makes value exceed face.
assert.ok(100/1.1+1200/1.21>1000);
const c=load('lib/mathsUniverse.ts').mathsUniverseChapters().find(c=>c.slug==='interest-world');assert.equal(crypto.createHash('sha256').update(JSON.stringify(c.lessons.slice(0,6))).digest('hex'),'c5561e0c1f0c089e13531827f586c27877a8a9d96374bfaef1554560c7c492bc');assert.equal(c.lessons[6].slug,'debenture-valuation-cash-flow-foundations-7');assert.match(l.steps[4].body,/redemption differs/);assert.match(l.steps[6].body,/accrued interest/);assert.match(l.examLens,/historical/);
console.log(`PASS: 8 answer keys, ${cases} explicit cash-flow sums versus formulas with zero rate/coupon and premium/par/discount conditions; examples, redemption counterexample, six prior lesson snapshots`);
