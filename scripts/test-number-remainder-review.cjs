/* Builder-led focused accuracy check; not independent subject approval. */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),ts=require('typescript'),crypto=require('crypto');
function load(path){const box={exports:{}};vm.runInNewContext(ts.transpile(fs.readFileSync(path,'utf8'),{module:ts.ModuleKind.CommonJS}),box);return JSON.parse(JSON.stringify(box.exports.mathsUniverseChapters()));}
const after=load('lib/mathsUniverse.ts');
const get=x=>x.find(c=>c.slug==='num-adv-2').lessons.find(l=>l.title==='Remainder Theorem (Numbers)');
const lesson=get(after);assert.ok(lesson);assert.equal(lesson.slug,'remainder-theorem-numbers-2');
assert.match(JSON.stringify(lesson),/98 = 9×10 \+ 8/);assert.match(JSON.stringify(lesson),/26 = 9×2 \+ 8/);assert.match(JSON.stringify(lesson),/negative congruent representative/);assert.doesNotMatch(JSON.stringify(lesson),/98 mod 9 = −1|26 mod 9 = 8 = −1/);
const unit=after.find(c=>c.slug==='num-adv-2');unit.lessons=unit.lessons.filter(l=>l.title!=='Remainder Theorem (Numbers)');assert.equal(crypto.createHash('sha256').update(JSON.stringify(after)).digest('hex'),'e9764d0a6cb304760e1898fbbd59131c4de69274963bb6e4f9d07d2643fc222f','unrelated generated fields or routes changed');
const rem=(a,m)=>((a%m)+m)%m;let cases=0;for(let m=1;m<=30;m++)for(let a=-100;a<=100;a++)for(let k=-2;k<=2;k++){const b=a+k*m;assert.equal(rem(a,m),rem(b,m));for(let n=0;n<=8;n++){let x=rem(1,m),y=rem(1,m);for(let i=0;i<n;i++){x=rem(x*a,m);y=rem(y*b,m)}assert.equal(x,y)}cases++}
assert.equal(rem(98,9),8);assert.equal(rem(26,9),8);let v=1;for(let i=0;i<100;i++)v=rem(v*7,9);assert.equal(v,7);
console.log(`PASS: ${cases} congruent base pairs, powers 0–8; examples, route and all unrelated generated lesson fields`);
