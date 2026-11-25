/* Focused builder tests only; not independent subject approval. */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),ts=require('typescript');
function load(p){let c={exports:{}};vm.runInNewContext(ts.transpile(fs.readFileSync(p,'utf8'),{module:ts.ModuleKind.CommonJS}),c);return c.exports}
const key='mathematics/interest-world/continuous-compounding-and-annuity-values-5',l=load('lib/deepLessonsMaths21.ts').DEEP_MATHS_CONTINUOUS[key];
['e^0.1','10.5171%','₹904.84 approximately','₹2,105.17','nR','Interest is modelled continuously; payments can still be yearly','₹2,000'].forEach((x,i)=>assert.equal(l.checks[i].options[l.checks[i].answer],x));
const near=(a,b,t=1e-9)=>assert.ok(Math.abs(a-b)<=t*Math.max(1,Math.abs(b)),`${a} vs ${b}`);let ncases=0;
for(const d of [0,0.01,0.1,0.3])for(const h of [.25,1,2])for(let n=1;n<=8;n++){
 let q=Math.exp(d*h),pv=0,fv=0,pvd=0,fvd=0;
 for(let k=1;k<=n;k++){pv+=100*Math.exp(-d*h*k);fv+=100*Math.exp(d*h*(n-k));pvd+=100*Math.exp(-d*h*(k-1));fvd+=100*Math.exp(d*h*(n-k+1));}
 near(pv,d?100*(1-q**(-n))/(q-1):100*n);near(fv,d?100*(q**n-1)/(q-1):100*n);near(pvd,pv*q);near(fvd,fv*q);near(pv*Math.exp(d*h*n),fv);ncases++;
}
for(const d of [0,.01,.1,.3]) for(const T of [1,2,4]){let sum=0,N=20000,dt=T/N;for(let k=0;k<N;k++)sum+=1000*Math.exp(d*(T-(k+.5)*dt))*dt;near(sum,d?1000*Math.expm1(d*T)/d:1000*T,1e-8);}
near(1000*Math.exp(.1),1105.1709180756);near(1000*Math.exp(-.1),904.837418036);near(1000*(Math.exp(-.1)+Math.exp(-.2)),1723.568171114);near((Math.exp(.1)-1)*100,10.5170918076);
const after=load('lib/mathsUniverse.ts').mathsUniverseChapters().find(c=>c.slug==='interest-world');const hash=require('crypto').createHash('sha256').update(JSON.stringify(after.lessons.slice(0,4))).digest('hex');assert.equal(hash,'9999068eeafcff29b484150f5420ff4e3ba5a5a4048504142900af299ec0ffda');assert.equal(after.lessons[4].slug,'continuous-compounding-and-annuity-values-5');assert.match(l.steps[5].body,/δ = 0/);assert.match(l.examLens,/part of that item only/);
console.log(`PASS: 7 answer keys; ${ncases} discrete force/period/count cases vs sums including zero and due; 12 continuous-stream midpoint integrations; examples and unchanged prior lesson objects`);
