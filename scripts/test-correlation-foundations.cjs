/* Targeted builder verification, not independent certification. */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),ts=require('typescript'),crypto=require('crypto');
function load(p){let c={exports:{}};vm.runInNewContext(ts.transpile(fs.readFileSync(p,'utf8'),{module:ts.ModuleKind.CommonJS}),c);return c.exports}
const key='mathematics/average-data/scatterplots-and-correlation-foundations-5',l=load('lib/deepLessonsMaths25.ts').DEEP_MATHS_CORRELATION[key];
['One paired observation','0.5','−1 to 1 inclusive','Undefined','The observed linear correlation is zero','Neither causal direction by itself','1'].forEach((a,i)=>assert.equal(l.checks[i].options[l.checks[i].answer],a));
function corr(x,y){let mx=x.reduce((a,b)=>a+b)/x.length,my=y.reduce((a,b)=>a+b)/y.length,xy=0,xx=0,yy=0;for(let i=0;i<x.length;i++){let a=x[i]-mx,b=y[i]-my;xy+=a*b;xx+=a*a;yy+=b*b}return xx&&yy?xy/Math.sqrt(xx*yy):null}
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`);near(corr([1,2,3],[1,3,2]),.5);near(corr([1,2,3],[2,4,6]),1);near(corr([-1,0,1],[1,0,1]),0);assert.equal(corr([2,2,2],[1,3,5]),null);
let n=0;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++){const x=[-1,0,1],y=[a,b,c],r=corr(x,y);if(r!==null){assert.ok(r>=-1-1e-12&&r<=1+1e-12);near(corr(x.map(v=>v+3),y.map(v=>v*2+7)),r);near(corr(x,y.map(v=>-v)),-r);n++}}
assert.notEqual(corr([1,2,3],[1,3,2]),corr([1,2,3],[3,2,1]));
const c=load('lib/mathsUniverse.ts').mathsUniverseChapters().find(c=>c.slug==='average-data');assert.equal(crypto.createHash('sha256').update(JSON.stringify(c.lessons.slice(0,4))).digest('hex'),'e2ac3ffaa06936f1cd8fe39ee1a66eff3e647807ed1022d68a3987f359ced510');assert.equal(c.lessons[4].slug,'scatterplots-and-correlation-foundations-5');assert.match(l.steps[5].body,/undefined/);assert.match(l.steps[6].body,/does not prove/);assert.match(l.examLens,/does not cover the whole item/);
console.log(`PASS: 7 answer keys; ${n} nonconstant triples checked for range, location/scale and sign properties; zero nonlinear, constant, pairing and preserved prior routes`);
