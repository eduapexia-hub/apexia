/* Targeted builder checks, not independent auditing or financial advice. */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),ts=require('typescript'),crypto=require('crypto');
const load=p=>{let c={exports:{}};vm.runInNewContext(ts.transpile(fs.readFileSync(p,'utf8'),{module:ts.ModuleKind.CommonJS}),c);return c.exports};
const key='mathematics/interest-world/sinking-funds-saving-for-a-future-target-6',l=load('lib/deepLessonsMaths22.ts').DEEP_MATHS_SINKING[key];
['₹2,000','₹1,000','2 years','3.641','₹121','A fund accumulates assets; amortising payments reduce the loan','1%','The exact target cannot be reached under this model'].forEach((a,i)=>assert.equal(l.checks[i].options[l.checks[i].answer],a));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b)),`${a} vs ${b}`);let cases=0;
for(const i of [0,.01,.05,.1,.25])for(let n=1;n<=12;n++)for(const due of [false,true]){
 let q=1+i, factor=0;for(let k=0;k<n;k++)factor+=q**(n-1-k+(due?1:0));let formula=i?(q**n-1)/i:n;if(due)formula*=q;near(factor,formula);let B=100,F=B*q**n+1000,R=(F-B*q**n)/factor;let balance=B;for(let k=0;k<n;k++){if(due)balance+=R;balance*=q;if(!due)balance+=R}near(balance,F);cases++;
}
near(3310/(1.21+1.1+1),1000);near(3641/(1.1*(1.21+1.1+1)),1000);near((331-100*1.1**2)/2.1,100);
const c=load('lib/mathsUniverse.ts').mathsUniverseChapters().find(c=>c.slug==='interest-world');assert.equal(crypto.createHash('sha256').update(JSON.stringify(c.lessons.slice(0,5))).digest('hex'),'cc13bd9dfd6805c5c00297765079efd833ddcb8de451aaa0fc8bcd594e8bf49d');assert.equal(c.lessons[5].slug,'sinking-funds-saving-for-a-future-target-6');assert.match(l.steps[4].body,/exceeds the target/);assert.match(l.steps[5].body,/not automatically/);assert.match(l.examLens,/historical/);
console.log(`PASS: 8 answer keys; ${cases} timelines vs accumulation formulas and independent balance simulations, examples and prior five lesson snapshot`);
