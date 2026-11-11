/* Component simulation only; this does not replace a browser/offline/device test. */
const fs=require('fs'),ts=require('typescript'),vm=require('vm'),assert=require('node:assert/strict');
const React=require('react'), Renderer=require('react-test-renderer');
globalThis.IS_REACT_ACT_ENVIRONMENT=true;
const store=new Map();
const localStorage={getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),key:i=>[...store.keys()][i]??null,get length(){return store.size}};
let fetcher;
function compile(file,resolve){const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,jsx:ts.JsxEmit.ReactJSX}}).outputText;const mod={exports:{}};vm.runInNewContext(code,{module:mod,exports:mod.exports,require:resolve,localStorage,Date,JSON,Math,Set,Number,Error,Promise,console,fetch:(...a)=>fetcher(...a)},{filename:file});return mod.exports}
const progress=compile('lib/learnProgress.ts',require);
const resolve=name=>name==='@/lib/learnProgress'?progress:name==='next/link'?{__esModule:true,default:({children,href})=>React.createElement('a',{href},children)}:require(name);
const Journey=compile('components/LearnJourney.tsx',resolve).default;
const starter={key:'s-c-first',href:'/learn/s/c/first',title:'First',subject:'Subject',reason:'Early library lesson'};
const later={key:'s-c-later',href:'/learn/s/c/later',title:'Later lesson',subject:'Subject'};
const text=root=>JSON.stringify(root.toJSON());
(async()=>{
 let calls=0, root;
 fetcher=async()=>{calls++;return {ok:true,json:async()=>[starter,later]}};
 await React.act(async()=>{root=Renderer.create(React.createElement(Journey,{items:[starter]}))});
 assert.equal(calls,0);assert.match(text(root),/SUGGESTED STARTING POINT/);await React.act(async()=>root.unmount());
 progress.recordOpen(later.key); progress.recordResult(later.key,0,3);
 await React.act(async()=>{root=Renderer.create(React.createElement(Journey,{items:[starter]})); await new Promise(r=>setTimeout(r,0));});
 assert.equal(calls,1);assert.match(text(root),/Later lesson/);assert.match(text(root),/REVISION AND REINFORCEMENT/);assert.match(text(root),/1.*need reinforcement/);
 await React.act(async()=>root.unmount());
 fetcher=async()=>{throw new Error('offline')};
 await React.act(async()=>{root=Renderer.create(React.createElement(Journey,{items:[starter]})); await new Promise(r=>setTimeout(r,0));});
 assert.match(text(root),/full lesson lookup is unavailable/);assert.equal(progress.getState(later.key),'needs-reinforcement');await React.act(async()=>root.unmount());
 console.log('PASS: lazy index, later-lesson continue/reinforcement, zero-passed summary and failed-fetch preservation');
})().catch(e=>{console.error(e);process.exitCode=1});
