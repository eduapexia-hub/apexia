/* Focused builder verification; not independent approval. */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),ts=require('typescript'),crypto=require('crypto');
function load(p){let c={exports:{}};vm.runInNewContext(ts.transpile(fs.readFileSync(p,'utf8'),{module:ts.ModuleKind.CommonJS}),c);return c.exports}
const key='mathematics/interest-world/deferred-annuities-and-perpetuities-8',l=load('lib/deepLessonsMaths24.ts').DEEP_MATHS_DELAYED[key];
['2','₹173.55','₹1,000','₹1,100','₹300','No finite value','₹826.45'].forEach((a,i)=>assert.equal(l.checks[i].options[l.checks[i].answer],a));
const near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t*Math.max(1,Math.abs(b)),`${a} vs ${b}`);let cases=0;
for(const i of [0,.01,.05,.1,.25])for(let m=0;m<=4;m++)for(let n=1;n<=12;n++){
 const q=1+i,R=121;let sum=0;for(let k=1;k<=n;k++)sum+=R/q**(m+k);
 near(sum,i?R*(1-q**-n)/i/q**m:n*R);cases++;
}
for(const i of [.01,.05,.1,.25])for(let m=0;m<=4;m++){
 const R=100,q=1+i,target=R/i/q**m;let sum=0,N=5000;for(let k=1;k<=N;k++)sum+=R/q**(m+k);near(sum,target,1e-7);near(target+R/q**m,(R/i)*q/q**m);
}
near(210/1.21,173.5537190083);near(121/1.1**3+121/1.1**4,210/1.21);near(1000/1.21,826.4462809917);assert.ok(100*1000>100*100);
const c=load('lib/mathsUniverse.ts').mathsUniverseChapters().find(c=>c.slug==='interest-world');assert.equal(crypto.createHash('sha256').update(JSON.stringify(c.lessons.slice(0,7))).digest('hex'),'26f8bc2537105a547e65155cf7eafd0ba00756b26daaec34ec9df001505d6fe5');assert.equal(c.lessons[7].slug,'deferred-annuities-and-perpetuities-8');assert.match(l.examLens,/does not separately list/);assert.match(l.steps[5].body,/no finite present value/);
console.log(`PASS: 7 answer keys, ${cases} finite deferred-sum cases incl zero rate, 20 sampled perpetuity limits and beginning-payment cases, example and preserved seven lesson snapshots`);
