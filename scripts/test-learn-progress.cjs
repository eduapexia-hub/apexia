/* Regression tests of the actual TS progress module with isolated storage. */
const fs=require('fs'), ts=require('typescript'), vm=require('vm'), assert=require('assert');
const js=ts.transpileModule(fs.readFileSync('lib/learnProgress.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
const m=new Map(); let now=1700000000000;
const storage={getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),key:i=>[...m.keys()][i]??null,get length(){return m.size}};
class FakeDate extends Date {static now(){return now}}
const box={exports:{},localStorage:storage,Date:FakeDate,JSON,Math,Set,Number,Error};vm.runInNewContext(js,box);const p=box.exports;
assert.equal(p.getState('lesson'),'not-started');p.recordOpen('lesson');assert.equal(p.getState('lesson'),'started');
now+=100;p.recordResult('lesson-deepcheck',3,3);assert.equal(p.getState('lesson'),'understood');assert.equal(p.lastOpenedKey(),'lesson');assert.equal(p.allProgress().length,1);
now+=100;p.recordResult('lesson',0,3);assert.equal(p.getState('lesson'),'needs-reinforcement');assert.equal(p.getProgress('lesson').lastScore,0);
now+=100;p.recordResult('lesson',3,3);assert.equal(p.getState('lesson'),'understood');now+=100;p.recordResult('lesson',3,3);assert.equal(p.getState('lesson'),'understood');
now+=4*86400000;assert.equal(p.getState('lesson'),'revision-due');
assert.throws(()=>p.recordResult('lesson',4,3));assert.throws(()=>p.recordResult('lesson',0,0));
// Existing old-key record is visible without deleting it, and newer results win.
const old={openedAt:now-1000,lastAt:now-500,finishedAt:now-500,best:100,lastScore:3,total:3,attempts:1};
m.set('apexia-learn-oldlesson-deepcheck',JSON.stringify(old));m.set('apexia-learn-oldlesson',JSON.stringify({openedAt:now-1000,lastAt:now-1000,best:-1,lastScore:-1,total:0,attempts:0}));
assert.equal(p.getState('oldlesson'),'understood');assert.equal(p.allProgress().filter(x=>x.key==='oldlesson').length,1);const snapshot=m.get('apexia-learn-oldlesson-deepcheck');
p.recordResult('bank-maths-any',1,1);p.recordResult('daily-2026-11-06',1,1);assert.equal(p.allProgress().length,2);assert.equal(p.lastOpenedKey(),'lesson');
const priorCanonical=m.get('apexia-learn-oldlesson');
now+=100;p.recordResult('oldlesson',0,3);assert.equal(p.getState('oldlesson'),'needs-reinforcement');assert.equal(m.get('apexia-learn-oldlesson-deepcheck'),snapshot);assert.equal(m.get('apexia-progress-legacy-backup-oldlesson'),priorCanonical);
console.log('PASS: started, canonical deep result, latest-score reinforcement, no repeat-only mastery, revision, input validation, legacy preservation and deduplication');
