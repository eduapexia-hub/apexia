/* Builder checks, not independent certification. */
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),ts=require('typescript');
const load=p=>{let c={exports:{}};vm.runInNewContext(ts.transpile(fs.readFileSync(p,'utf8'),{module:ts.ModuleKind.CommonJS}),c);return c.exports};
const key='mathematics/advanced-arith/permutation-combination-basics-10',l=load('lib/deepLessonsMaths19.ts').DEEP_MATHS_COUNTING[key];
['3','6','1','56','8','60','12','1'].forEach((a,i)=>assert.equal(l.checks[i].options[l.checks[i].answer],a));
const fact=n=>n? n*fact(n-1):1, perm=(n,r)=>fact(n)/fact(n-r),comb=(n,r)=>perm(n,r)/fact(r);
for(let n=0;n<=9;n++)for(let r=0;r<=n;r++){assert.equal(comb(n,r),comb(n,n-r));if(r>0&&r<n)assert.equal(comb(n,r),comb(n-1,r)+comb(n-1,r-1));}
const arrangements=a=>a.length?a.flatMap((x,i)=>arrangements(a.filter((_,j)=>i!==j)).map(t=>x+t)):[''];
assert.equal(new Set(arrangements(['A','P','P','L','E'])).size,60);assert.equal(arrangements(['A','B','C','D']).filter(s=>s.includes('AB')||s.includes('BA')).length,12);
assert.equal(2**3,8);assert.equal(comb(8,3),56);assert.equal(fact(0),1);
const c=load('lib/mathsUniverse.ts').mathsUniverseChapters().find(x=>x.slug==='advanced-arith');assert.equal(c.lessons.find(x=>x.title==='Permutation & Combination Basics').slug,'permutation-combination-basics-10');
assert.match(l.examLens,/2022/);assert.match(l.examLens,/historical/);assert.match(l.steps[6].body,/Reflections/);assert.match(l.steps[1].body,/overlap/);
console.log('PASS: eight selected answers, 55 n/r identity cases, enumerated APPLE and adjacent-pair restrictions, retained route');
