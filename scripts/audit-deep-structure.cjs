/* Structural audit only: does not prove mathematical correctness or syllabus coverage. */
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const ts = require('typescript');
const files = fs.readdirSync('lib').filter(f => /^deepLessonsMaths\d+\.ts$/.test(f)).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
let total=0, checks=0; const issues=[]; const keys=new Set();
for(const file of files){
 const source=fs.readFileSync(path.join('lib',file),'utf8');
 const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
 const box={exports:{}};vm.runInNewContext(js,box,{filename:file});
 for(const lessons of Object.values(box.exports)) for(const [key,lesson] of Object.entries(lessons)){
  total++;if(keys.has(key)) issues.push(`${file}: duplicate key ${key}`);keys.add(key);
  if(key!==lesson.key) issues.push(`${key}: embedded key differs`);
  for(const field of ['objectives','steps','examples','checks','misconceptions','recap'])if(!Array.isArray(lesson[field])||!lesson[field].length)issues.push(`${key}: missing ${field}`);
  if(!lesson.visual||!lesson.visual.head?.length||!lesson.visual.rows?.length)issues.push(`${key}: missing visual`);
  if(lesson.visual?.rows?.some(r=>r.length!==lesson.visual.head.length))issues.push(`${key}: uneven visual row`);
  for(const [i,q] of (lesson.checks||[]).entries()){
   checks++;if(!q.q||!q.why||!Array.isArray(q.options)||q.options.length!==4||new Set(q.options).size!==4||!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options.length)issues.push(`${key}: malformed check ${i+1}`);
  }
 }
}
console.log(JSON.stringify({mathsModuleFiles:files.length, deepLessons:total,checks,structuralIssues:issues},null,2));
if(issues.length)process.exitCode=1;
