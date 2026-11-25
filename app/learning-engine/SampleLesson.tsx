'use client';
import {useState} from 'react';
import type {Sample} from './authored-samples';

type Props={sample:Sample;bn:boolean;onHint:()=>void;onResult:(correct:boolean,assisted:boolean)=>void};
const box:React.CSSProperties={background:'#fff9db',border:'1px solid #d8ae42',borderRadius:16,padding:16,margin:'14px 0'};
const btn:React.CSSProperties={background:'#f3c64a',color:'#503609',padding:'10px 14px',border:'1px solid #9d7225',borderRadius:10,fontWeight:700,cursor:'pointer',minHeight:44,margin:4};
export default function SampleLesson({sample:s,bn,onHint,onResult}:Props){
 const [v,setV]=useState(s.initial),[hint,setHint]=useState(false),[shownAnswer,setShownAnswer]=useState(false),[answer,setAnswer]=useState<string|null>(null);
 const text=(x:{en:string;bn:string})=>bn?x.bn:x.en;
 let a=0,b=0,result='';
 switch(s.simulation){
  case 'fraction':a=v;b=8;result=`${v} / 8`;break;
  case 'ratio':a=v;b=2*v;result=bn?`ঘন মিশ্রণ ${v} কাপ : জল ${2*v} কাপ = 1 : 2`:`Concentrate ${v} cups : water ${2*v} cups = 1 : 2`;break;
  case 'average':a=v;b=v+2;result=bn?`${v} এবং ${v+2} এর গড় = ${v+1}`:`Average of ${v} and ${v+2} = ${v+1}`;break;
  case 'hcf':a=2*v;b=3*v;result=`2 × ${v} = ${a}  ·  3 × ${v} = ${b}  ·  HCF ${v}  ·  LCM ${6*v}`;break;
  case 'interest':a=100;b=10*v;result=bn?`${v} বছর · সুদ ₹${b} · মোট ₹${100+b}`:`${v} years · interest ₹${b} · amount ₹${100+b}`;break;
  case 'series':a=2*v-1;b=v;result=bn?`ধাপ ${v} → পদ ${a}`:`Position ${v} → term ${a}`;break;
 }
 const max=Math.max(a,b,1);
 function pick(x:string){if(answer!==null)return;const correct=x===s.answer;setAnswer(x);onResult(correct,hint||shownAnswer);if(!correct)setShownAnswer(true)}
 return <>
 <section role="note" style={box}>{bn?'এটি একটি প্রাথমিক নমুনা পাঠ, এবং নতুন বিষয়বস্তু স্বতন্ত্রভাবে পর্যালোচিত নয়। তালিকার সব উপ-বিষয় এখনও শেখানো হয়নি।':'This introductory sample has not received independent content or translation review. It does not yet teach every listed sub-concept.'}</section>
 <section style={box}><h2>{bn?'১ · বাংলার জীবনের গল্প':'1 · A Bengal life story'}</h2><p>{text(s.story)}</p></section>
 <section style={box}><h2>{bn?'২ · ছবিতে দেখুন':'2 · Explore the picture'}</h2><p>{text(s.visual)}</p><label htmlFor="sample-slider">{bn?'মান':'Value'}: {v}</label><input id="sample-slider" type="range" min={s.simulation==='fraction'||s.simulation==='interest'?0:1} max={s.max} value={v} onChange={e=>setV(Number(e.target.value))} style={{width:'100%',accentColor:'#ae790c'}}/><svg viewBox="0 0 100 24" role="img" aria-label={result} style={{width:'100%',height:80}}><rect x="0" y="2" width="100" height="8" rx="3" fill="#ead9a3"/><rect x="0" y="2" width={100*a/max} height="8" rx="3" fill="#c4870e"/><rect x="0" y="14" width="100" height="8" rx="3" fill="#ead9a3"/><rect x="0" y="14" width={100*b/max} height="8" rx="3" fill="#99700d"/></svg><p aria-live="polite">{result}</p></section>
 <section style={box}><h2>{bn?'৩ · মনে রাখার কৌশল':'3 · A memory shortcut'}</h2><p>{text(s.shortcut)}</p></section>
 <section style={box}><h2>{bn?'৪ · ধাপে ধাপে উদাহরণ':'4 · Worked examples'}</h2><p><strong>{bn?'শুরু: ':'Basic: '}</strong>{text(s.basic)}</p><p><strong>{bn?'পরীক্ষার স্তর: ':'Exam level: '}</strong>{text(s.exam)}</p><p><strong>{bn?'ভুল এড়ান: ':'Misconception: '}</strong>{text(s.trap)}</p></section>
 <section style={box}><h2>{bn?'৫ · নিজে চেষ্টা করুন':'5 · Check your understanding'}</h2><p>{text(s.question)}</p>{s.choices.map(x=><button key={x} type="button" disabled={answer!==null} onClick={()=>pick(x)} style={btn}>{x}</button>)}<p><button type="button" onClick={()=>{setHint(true);onHint()}} disabled={answer!==null} style={btn}>{bn?'ইঙ্গিত দেখুন':'Show hint'}</button></p>{hint&&<p>{text(s.hint)}</p>}{answer!==null&&<p role="status">{answer===s.answer?(bn?'ঠিক! ':'Correct! '):(bn?'আবার ভাবুন। ':'Not quite. ')}{text(s.explanation)} <button type="button" style={btn} onClick={()=>{setAnswer(null);setHint(false)}}>{bn?'আবার চেষ্টা':'Try again'}</button></p>}</section>
 </>
}
