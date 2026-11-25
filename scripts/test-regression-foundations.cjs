/* Focused builder checks, not independent subject approval. */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),ts=require('typescript'),crypto=require('crypto');
function load(p){let c={exports:{}};vm.runInNewContext(ts.transpile(fs.readFileSync(p,'utf8'),{module:ts.ModuleKind.CommonJS}),c);return c.exports}
const key='mathematics/average-data/simple-regression-lines-foundations-6',l=load('lib/deepLessonsMaths26.ts').DEEP_MATHS_REGRESSION[key];
['Observed y minus fitted y','ŷ = 1 + 0.5x','2','1','(x̄,ȳ)','No, Sxx = 0','They minimise different directional residuals','No'].forEach((a,i)=>assert.equal(l.checks[i].options[l.checks[i].answer],a));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`), x=[1,2,3], mean=a=>a.reduce((u,v)=>u+v,0)/a.length;let n=0;
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++){
 let y=[a,b,c],mx=mean(x),my=mean(y),sxx=2,syy=y.reduce((s,v)=>s+(v-my)**2,0),sxy=x.reduce((s,v,j)=>s+(v-mx)*(y[j]-my),0),slope=sxy/sxx,intercept=my-slope*mx,errors=x.map((v,j)=>y[j]-(intercept+slope*v)),sse=errors.reduce((s,v)=>s+v*v,0);
 near(errors.reduce((u,v)=>u+v,0),0);near(intercept+slope*mx,my);for(const [da,db] of [[1,0],[0,1],[-1,.5],[.5,-1]]){let other=x.reduce((s,v,j)=>s+(y[j]-(intercept+da+(slope+db)*v))**2,0);assert.ok(other>=sse-1e-9)}
 if(syy){let r=sxy/Math.sqrt(sxx*syy);near(slope*(sxy/syy),r*r)}n++;
}
near((1/2),.5);near((1-.5)**2+(3-2)**2+(2-2.5)**2,1.5);
const c=load('lib/mathsUniverse.ts').mathsUniverseChapters().find(c=>c.slug==='average-data');assert.equal(crypto.createHash('sha256').update(JSON.stringify(c.lessons.slice(0,5))).digest('hex'),'21afc08eb2cf3280506d75c9de2d82d0a9b01f19ad3dbe745e872c2d4c2f1c15');assert.equal(c.lessons[5].slug,'simple-regression-lines-foundations-6');assert.match(l.steps[5].body,/Syy = 0/);assert.match(l.examLens,/not evidence of current-cycle relevance/);
console.log(`PASS: 8 answer keys, ${n} triples for mean point, residual sums, nearby SSE and slope/r² identity; preserved five lessons`);
