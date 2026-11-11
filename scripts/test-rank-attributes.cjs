const assert=require('node:assert/strict');
function pearson(x,y){const n=x.length,m=x.reduce((a,b)=>a+b,0)/n,k=y.reduce((a,b)=>a+b,0)/n;let a=0,b=0,c=0;for(let i=0;i<n;i++){a+=(x[i]-m)*(y[i]-k);b+=(x[i]-m)**2;c+=(y[i]-k)**2}return a/Math.sqrt(b*c)}
function perm(a){if(a.length===0)return [[]];return a.flatMap((v,i)=>perm(a.filter((_,j)=>i!==j)).map(t=>[v,...t]))}
let cases=0;for(let n=2;n<=7;n++){const x=Array.from({length:n},(_,i)=>i+1);for(const y of perm(x)){const d=x.reduce((v,r,i)=>v+(r-y[i])**2,0);assert(Math.abs(pearson(x,y)-(1-6*d/(n*(n*n-1))))<1e-12);cases++}}
assert(Math.abs(pearson([1,2.5,2.5],[1,2,3])-Math.sqrt(3)/2)<1e-12);assert.equal((30*40-10*20)/(30*40+10*20),5/7);assert.equal(40*50/100,20);
console.log(`PASS: ${cases} permutations compare Spearman shortcut with Pearson ranks; tied-rank and 2×2 worked examples`);
