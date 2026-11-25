/* Selected checks only: not independent subject, learner or device certification. */
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict'),ts=require('typescript');
const source=fs.readFileSync('lib/deepLessonsMaths11.ts','utf8'),ctx={exports:{}};
vm.runInNewContext(ts.transpile(source,{module:ts.ModuleKind.CommonJS}),ctx);
const data=ctx.exports.DEEP_MATHS_TWS2, lesson=n=>data[Object.keys(data).find(k=>k.endsWith('-'+n))];
for(const [n,ans] of [[4,['9 s','20 s','8 s','No, the gap stays constant']],[5,['8 km/h','2 km/h','9 m/s','Zero']]]) ans.forEach((a,i)=>assert.equal(lesson(n).checks[i].options[lesson(n).checks[i].answer],a));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);near(180/(72*5/18),9);near((200+300)/(90*5/18),20);near(400/(30+20),8);near((120+180)/((90-72)*5/18),60);assert.equal(6-6,0);
near(24/12+24/8,5);near(48/10,4.8);assert.ok(5>4.8);near(24/10+24/10,48/10);near((12+8)/2,10);near((12-8)/2,2);near(360/(400/10),9);
near((54-45)/54*60,10);near((60-10),50);near(10/50*60,12);
assert.match(lesson(4).foundation,/front first reaches/);assert.match(lesson(4).steps[2].body,/gap exists before the crossing/i);assert.match(lesson(5).foundation,/drifts downstream/);assert.match(lesson(5).steps[2].body,/whole-trip average/);assert.match(lesson(5).steps[3].body,/start together and run at constant speeds/);
const legacy=fs.readFileSync('lib/mathsUniverse.ts','utf8');assert.match(legacy,/minutes per hour of total elapsed time, not per running hour/);assert.doesNotMatch(legacy,/Round trips always take longer than the still-water estimate/);assert.match(legacy,/relative speed uses the velocities of both trains/);
console.log('PASS: 8 selected answers, train crossing, zero relative speed, current boundaries, race and stoppage arithmetic');
