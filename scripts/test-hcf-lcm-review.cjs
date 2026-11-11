/* Focused regression; does not certify the complete lessons or syllabus. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),ts=require('typescript');
const source=fs.readFileSync('lib/deepLessonsMaths4.ts','utf8');const code=ts.transpile(source,{module:ts.ModuleKind.CommonJS});const ctx={exports:{}};vm.runInNewContext(code,ctx);
const lessons=ctx.exports.DEEP_MATHS_HCFLCM;const by=n=>lessons[Object.keys(lessons).find(k=>k.endsWith('-'+n))];
for(const [n,answers] of [[1,['24','21','6 m','6']],[2,['36','24 s','48','12']],[3,['2 m','300 min','65']]]) answers.forEach((a,i)=>assert.equal(by(n).checks[i].options[by(n).checks[i].answer],a));
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a/gcd(a,b)*b;
assert.equal(gcd(48,72),24);assert.equal(gcd(84,105),21);assert.equal(lcm(12,18),36);assert.equal(lcm(lcm(15,20),25),300);
const remOk=n=>[12,15,20].every(d=>n%d===5);assert(remOk(5));assert(remOk(65));for(let n=21;n<65;n++)assert(!remOk(n));
for(const [d,r] of [[12,8],[15,11],[18,14]])assert.equal(176%d,r);
assert.equal(2/3/(2/15),5);assert.equal(4/5/(2/15),6);assert.equal(4/(2/3),6);assert.equal(4/(4/5),5);
assert.equal(gcd(2,gcd(4,6))*lcm(2,lcm(4,6)),24);assert.notEqual(24,2*4*6);
assert.match(by(3).checks[2].q,/greater than 20/);assert.match(by(3).steps[2].body,/5 itself works/);assert.match(by(3).misconceptions.join(' '),/impossible/);
assert.doesNotMatch(source,/never three|r ≥ a divisor\), add another LCM|guaranteed.mark/);
const legacy=fs.readFileSync('lib/mathsUniverse.ts','utf8');assert.doesNotMatch(legacy,/Reducing fractions FIRST changes LCM\/HCF-of-fractions answers/);
assert.match(by(1).misconceptions.join(' '),/may equal it/);assert.match(by(2).misconceptions.join(' '),/can equal the largest/);for(const n of [1,2])assert.match(by(n).examLens,/An_20231204154303_Clerkship/);
let pairs=0;for(let a=1;a<=60;a++)for(let b=1;b<=60;b++){let g=gcd(a,b),l=lcm(a,b);assert.equal(g*l,a*b);assert.ok(g<=Math.min(a,b));assert.ok(l>=Math.max(a,b));assert.equal(l%a,0);assert.equal(l%b,0);pairs++}assert.equal(gcd(6,12),6);assert.equal(lcm(6,12),12);
console.log(`PASS: 11 answer keys, ${pairs} positive pairs, remainder bounds, fractions and equality safeguards`);
