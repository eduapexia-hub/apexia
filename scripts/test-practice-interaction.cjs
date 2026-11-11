/* Component-level interactions, not a real browser/device test.
   Requires temporary react-test-renderer@19.0.0 alongside installed dependencies. */
const fs=require('fs'),ts=require('typescript'),vm=require('vm'),assert=require('assert');
const React=require('react'), TestRenderer=require('react-test-renderer');
globalThis.IS_REACT_ACT_ENVIRONMENT=true;
const store=new Map(), localStorage={getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),key:i=>[...store.keys()][i]??null,get length(){return store.size}};
function compile(file,resolve){const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,jsx:ts.JsxEmit.ReactJSX}}).outputText;const mod={exports:{}};vm.runInNewContext(code,{module:mod,exports:mod.exports,require:resolve,localStorage,Date,JSON,Math,Set,Number,Error,Promise,console},{filename:file});return mod.exports}
const progress=compile('lib/learnProgress.ts',require);
const resolve=(name)=>{if(name==='@/lib/learnProgress')return progress;if(name==='@/lib/student')return {logStudyDay:()=>{},logMistake:()=>{}};return require(name)};
const Practice=compile('components/Practice.tsx',resolve).default;
const {act}=React;
const questions=[{q:'Two plus two?',options:['4','2','3','5'],answer:0,why:'Two plus two is four.'}];
let root;
(async()=>{
 await act(async()=>{root=TestRenderer.create(React.createElement(Practice,{questions,lessonKey:'lesson-deepcheck',progressKey:'lesson'}))});
 const btn=(fragment)=>root.root.findAllByType('button').find(x=>typeof x.children[0]==='string' && x.children.join('').includes(fragment));
 await act(async()=>{btn('A.').props.onClick()});
 await act(async()=>{btn('Finish this check').props.onClick()});
 assert.equal(progress.getState('lesson'),'understood');assert.equal(progress.allProgress().length,1);assert(btn('Try this check again'));
 await act(async()=>{btn('Try this check again').props.onClick()});
 await act(async()=>{btn('B.').props.onClick()});
 await act(async()=>{btn('Finish this check').props.onClick()});
 assert.equal(progress.getState('lesson'),'needs-reinforcement');
 await act(async()=>root.unmount());
 await act(async()=>{root=TestRenderer.create(React.createElement(Practice,{questions,lessonKey:'lesson-deepcheck',progressKey:'lesson'}))});
 assert(!btn('Try this check again'));assert(btn('A.'));assert.equal(progress.getState('lesson'),'needs-reinforcement');
 await act(async()=>root.unmount());console.log('PASS: component answer, submit, retry, lower score, reload and canonical lesson progress');
})().catch(e=>{console.error(e);process.exitCode=1});
