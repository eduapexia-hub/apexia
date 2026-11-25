/* Builder-led checks: independently recompute worked values, keys and route identities. */
const fs=require('fs'),vm=require('vm'),ts=require('typescript'),assert=require('assert/strict');
function load(f){const js=ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;const box={exports:{}};vm.runInNewContext(js,box);return box.exports}
const lessons=load('lib/deepLessonsMaths29.ts').DEEP_MATHS_STATISTICS,units=load('lib/mathsUniverse.ts').mathsUnits;
for(const [key,l] of Object.entries(lessons)){const [,chapter,slug]=key.split('/');const u=units.find(x=>x.slug===chapter);assert(u);assert(u.lessons.some((t,i)=>t[0].toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)+'-'+(i+1)===slug),key);assert.equal(l.key,key)}
const near=(a,b)=>assert(Math.abs(a-b)<1e-9,`${a} != ${b}`);
const get=(suffix)=>Object.values(lessons).find(l=>l.key.includes(suffix));
const check=(l,answers)=>{assert.equal(l.checks.length,answers.length);l.checks.forEach((q,i)=>assert.equal(q.options[q.answer],answers[i],q.q))};
check(get('partition-values'),['D5','4','6.4','12.5','Values spread uniformly inside the selected class']);
check(get('dispersion-basics'),['4','2.4','8','10%','Is multiplied by 3']);
check(get('data-drill'),['25%','110','106.96','132','₹1,000','An overlap can rescale compatible series']);
check(get('finite-differences'),['1,3,5','2','1.25','7.25','Lagrange','A model-based estimate between listed inputs']);
const sum=a=>a.reduce((s,x)=>s+x,0),dot=(a,b)=>sum(a.map((x,i)=>x*b[i]));
const p0=[10,20],p1=[12,20],q0=[2,1],q1=[1,2],a=dot(p0,q0),b=dot(p1,q0),c=dot(p0,q1),d=dot(p1,q1);
near(a,40);near(b,44);near(c,50);near(d,52);const f=Math.sqrt((b/a)*(d/c)),q=Math.sqrt((c/a)*(d/b));near(f*q,d/a);near(f*Math.sqrt((c/d)*(a/b)),1);near(Math.sqrt(110*104),106.9579356569);
for(let a=1;a<=20;a++)for(let b=1;b<=20;b++){near((b/a*100)*(a/b*100),10000);near((a*b/100)*100/a,b)}
let ar=[2,4,6,8,10];near(sum(ar.map(x=>Math.abs(x-6)))/5,2.4);near(sum(ar.map(x=>(x-6)**2))/5,8);near(Math.sqrt(8)/6*100,47.1404520791);near((12-4)/2,4);
function lagrange(x,xs,ys){return sum(xs.map((xi,i)=>ys[i]*xs.reduce((p,xj,j)=>j===i?p:p*(x-xj)/(xi-xj),1)))}
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++){const fn=x=>a*x*x+b*x+c, xs=[0,1,3],ys=xs.map(fn);for(const x of [0,0.5,1,1.5,2,2.5,3])near(lagrange(x,xs,ys),fn(x));}
near(lagrange(2,[0,1,3],[1,2,10]),5);near(1+.5*1+.5*(-.5)/2*2,1.25);near(10-.5*5+(-.5)*.5/2*2,7.25);
near(0+(2.5-0)/4*10,6.25);near(10+(5-4)/4*10,12.5);near(20+(9-8)/2*10,25);
// Cross-check historic full-universe snapshot after normalizing only the two explicit route additions and one corrected field.
const crypto=require('crypto'), chapters=JSON.parse(JSON.stringify(load('lib/mathsUniverse.ts').mathsUniverseChapters()));const stats=chapters.find(c=>c.slug==='stats-adv');assert.deepEqual(stats.lessons.slice(-2).map(l=>l.slug),['partition-values-quartiles-deciles-percentiles-5','finite-differences-and-interpolation-6']);stats.lessons=stats.lessons.slice(0,-2);let g=stats.lessons.find(l=>l.slug==='median-mode-by-formula-grouped-2');assert.equal(g.learn[2].body,'Modal class = highest frequency. Median and mode use L and h; the assumed-mean formula uses class marks and step width, not L.');g.learn[2].body='Modal class = highest frequency. All three formulas need L (lower true limit), h (class width).';assert.equal(crypto.createHash('sha256').update(JSON.stringify(chapters)).digest('hex'),'c80f6328969a62e97e0f1b679d37b2256657b159b6337e8b1386586441417e26');
console.log('PASS: 4 lesson routes, 22 answer keys, preserved prior tuples except the verified grouped-mean correction, index tests, quantile/dispersion examples and 2,401 quadratic interpolations');
