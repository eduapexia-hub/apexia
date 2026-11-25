// Step 609 focused regression: selected mathematical facts and content safeguards,
// not independent certification of the entire lesson or exam relevance.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const vm = require('node:vm');
const source = fs.readFileSync('lib/deepLessonsMaths3.ts', 'utf8');
const js = ts.transpile(source, { module: ts.ModuleKind.CommonJS });
const ctx = { exports: {} }; vm.runInNewContext(js, ctx);
const data = ctx.exports.DEEP_MATHS_NS3;
function lesson(suffix) { const key = Object.keys(data).find(k => k.endsWith(suffix)); assert.ok(key); return data[key]; }
function check(l, i, answer) { const c = l.checks[i]; assert.equal(c.options[c.answer], answer); }
const decimal = lesson('-9'), fractions = lesson('-10'), recurring = lesson('-11'), drill = lesson('-12');
['24.00', '0.705', '50', '−0.7', '2.4', 'Undefined'].forEach((x, i) => check(decimal, i, x));
['7/12', '2/5', '7/3', '−7/3', 'Undefined', '−2/3'].forEach((x, i) => check(fractions, i, x));
['1/3', '4/33', '1/6', 'Exactly 1', '3/8', '1/2'].forEach((x, i) => check(recurring, i, x));
['9,996', '3', '144'].forEach((x, i) => check(drill, i, x));
assert.equal(1506+894,2400); assert.equal(250/5,50);
assert.ok(705>700 && 700>699 && 699>690);
assert.equal(5*12/6-1*12/4,7); assert.ok(2*7<3*5 && 2*9<4*5);
assert.equal(12*33,4*99); assert.equal((16-1)*6,90);
assert.equal(9996%6,0); for(let n=9997;n<=9999;n++) assert.notEqual(n%6,0);
assert.equal((7**3*3**2-4)%10,3); assert.equal(720%144,0);
for(let n=145;n<=720;n++) if (Number.isInteger(Math.sqrt(n))) assert.notEqual(720%n,0);
for(let n=0;n<100;n++) if(n%3===2 && n%5===2) assert.equal((n-2)%15,0);
assert.equal(63-36,27); assert.equal(63+36,11*(6+3));
assert.match(fractions.foundation,/b ≠ 0/); assert.match(fractions.steps[3].body,/positive denominators/);
assert.match(recurring.foundation,/integers p and q/); assert.match(recurring.steps[3].body,/Denominator 1/);
assert.match(drill.steps.map(s=>s.body).join(' '),/0 ≤ r < d/);
assert.doesNotMatch(source,/guaranteed-mark|usually one or two questions|Brackets → of → pairs/);
assert.equal(120*2,240);assert.equal(240/100,2.4);assert.ok(-.7<-.69);assert.ok((-2/3)>(-3/4));assert.equal(-(2+1/3),-7/3);assert.equal(3/8,.375);assert.equal((49-4)/90,.5); // mixed repeating 0.4 followed by 9s
assert.equal(9/9,1);assert.match(recurring.steps[4].body,/x = 1 exactly/);assert.match(fractions.steps[4].body,/zero has no reciprocal/i);assert.match(decimal.steps[1].body,/Trailing zeros/);for(const l of [decimal,fractions,recurring])assert.match(l.examLens,/An_20231204154303_Clerkship/);
let cases=0;for(let a=-5;a<=5;a++)for(let b=1;b<=9;b++)for(let c=-5;c<=5;c++)for(let d=1;d<=9;d++){const cross=a*d-c*b,delta=a/b-c/d;if(cross===0)assert.ok(Math.abs(delta)<1e-12);else assert.equal(Math.sign(cross),Math.sign(delta));cases++}
console.log(`PASS: 21 answer keys across lessons 9–12; ${cases} signed fraction comparisons, decimal and recurring edge cases, domains and source links`);
