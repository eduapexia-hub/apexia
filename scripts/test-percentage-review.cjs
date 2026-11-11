/* Focused checks of three Percentage lessons; not independent approval. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),ts=require('typescript');
function load(file,req){const js=ts.transpile(fs.readFileSync(file,'utf8'),{module:ts.ModuleKind.CommonJS});const exports={};vm.runInNewContext(js,{exports,require:req});return exports;}
const pilot=load('lib/deepLessons.ts',()=>({})).DEEP_LESSONS['mathematics/percentage-world/percentage-change-population-growth-1'];
const ext=load('lib/deepLessonsMaths5.ts',require).DEEP_MATHS_PCT;
const election=ext['mathematics/percentage-world/election-marks-expenditure-patterns-2'];
const advanced=ext['mathematics/percentage-world/percentage-wbcs-level-patterns-3'];
for(const [lesson,answers] of [[pilot,['25%','₹242','₹800','₹99','No, many positive originals give the same final value','Undefined because the original is zero','20%']],[election,['1,000 votes','500','20%','1,000']],[advanced,['20%','28%','₹20,000','9 1/11%']]]) answers.forEach((v,i)=>assert.equal(lesson.checks[i].options[lesson.checks[i].answer],v));
assert.equal((100-80)/80*100,25);assert.ok(Math.abs(200*1.1*1.1-242)<1e-9);assert.equal(640/0.8,800);
assert.equal((55-45)*10000/100,1000);assert.equal((55-45)*9000/100,900);assert.equal((50-40)*10000/100,1000);
assert.equal((40-30)*300/100,30);assert.equal(100*25/125,20);assert.equal(100*20/120,100/6);
assert.equal(100*25/125,20);assert.equal(100*10/110,100/11);assert.equal(100*20/80,25);
assert.ok(Math.abs((1-.2)*(1-.1)-.72)<1e-9);assert.ok(Math.abs(16200/(.9*.9)-20000)<1e-9);assert.equal(2000/.25,8000);
assert.match(advanced.steps[0].body,/100x\/\(100 \+ x\)/);assert.match(advanced.steps[0].body,/undefined/);
assert.match(election.steps[0].body,/votes cast, valid votes/);assert.match(election.steps[1].body,/not itself a number of marks/);
assert.match(pilot.foundation,/zero cannot/);assert.match(pilot.steps[4].body,/multiplier is zero/);
assert.match(fs.readFileSync('lib/lessons.ts','utf8'),/1\/6 = 16⅔% \(approximately 16\.67%\)/);
// Integer arithmetic verifies the algebra over positive original values and signed changes.
let cases=0;for(let original=1;original<=20;original++)for(let a=-100;a<=100;a+=5)for(let b=-100;b<=100;b+=5){
 const finalScaled=original*(100+a)*(100+b); // final × 10,000
 const deltaScaled=original*(10000+100*a+100*b+a*b);
 assert.equal(finalScaled,deltaScaled);cases++;
}
for(let original=1;original<=100;original++)assert.equal(original*0,0);
assert.match(pilot.misconceptions[2],/when one change is zero/);
assert.match(pilot.examLens,/psc\.wb\.gov\.in/);
console.log(`PASS: 15 answer keys, ${cases} successive-change integer cases, sampled bases and zero/rounding safeguards`);
