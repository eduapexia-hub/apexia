/* Targeted builder verification, not independent subject approval. */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),ts=require('typescript'),crypto=require('crypto');
function load(p){let c={exports:{}};vm.runInNewContext(ts.transpile(fs.readFileSync(p,'utf8'),{module:ts.ModuleKind.CommonJS}),c);return c.exports}
const key='mathematics/arith-drills/lcm-hcf-drill-patterns-remainder-family-4',l=load('lib/deepLessonsMaths28.ts').DEEP_MATHS_REMAINDERS[key];
['5','1','13','120','There is no greatest divisor','11','No solution','No, the remainder must be smaller than the divisor'].forEach((a,i)=>assert.equal(l.checks[i].options[l.checks[i].answer],a));
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;let same=0,comp=0;
for(let a=1;a<=12;a++)for(let b=1;b<=12;b++)for(let r=0;r<Math.min(a,b);r++){
 let L=lcm(a,b);for(let n=0;n<=2*L+r;n++){let actual=n%a===r&&n%b===r, expected=n>=r&&(n-r)%L===0;assert.equal(actual,expected)}same++;
}
for(let a=1;a<=12;a++)for(let b=1;b<=12;b++)for(let k=1;k<=Math.min(a,b);k++){let N=lcm(a,b)-k;assert.equal(N%a,a-k);assert.equal(N%b,b-k);for(let n=0;n<N;n++)assert.ok(!(n%a===a-k&&n%b===b-k));comp++}
for(const n of [200,320,440])assert.equal(n%120,80);for(let d=8;d<=100;d++)assert.equal(7%d,7);for(let n=0;n<60;n++)assert.ok(!(n%4===1&&n%6===2));assert.equal([1,5,9,13].find(n=>n%6===3),9);
const ch=load('lib/mathsUniverse.ts').mathsUniverseChapters();const stats=ch.find(c=>c.slug==='stats-adv');assert.deepEqual(Array.from(stats.lessons.slice(-2),l=>l.slug),['partition-values-quartiles-deciles-percentiles-5','finite-differences-and-interpolation-6']);stats.lessons=stats.lessons.slice(0,-2);const grouped=ch.find(c=>c.slug==='stats-adv').lessons.find(l=>l.slug==='median-mode-by-formula-grouped-2');assert.equal(grouped.learn[2].body,'Modal class = highest frequency. Median and mode use L and h; the assumed-mean formula uses class marks and step width, not L.');grouped.learn[2].body='Modal class = highest frequency. All three formulas need L (lower true limit), h (class width).';
assert.equal(crypto.createHash('sha256').update(JSON.stringify(ch)).digest('hex'),'c80f6328969a62e97e0f1b679d37b2256657b159b6337e8b1386586441417e26');assert.ok(ch.find(x=>x.slug==='arith-drills').lessons.some(x=>x.slug==='lcm-hcf-drill-patterns-remainder-family-4'));assert.match(l.examLens,/does not separately list every remainder pattern/);assert.match(l.steps[3].body,/no greatest positive divisor/);
console.log(`PASS: 8 answer keys; ${same} common-remainder sets and ${comp} complementary-remainder cases checked by enumeration, incompatibility/equal inputs and updated legacy universe snapshot (see step 640 targeted comparison)`);
