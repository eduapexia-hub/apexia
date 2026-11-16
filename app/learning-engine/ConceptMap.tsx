'use client';
import {useEffect,useState} from 'react';
type Concept={subConceptId:string;en:string;bn:string};
type Props={topicId:string;items:Concept[];selected:string;setSelected:(id:string)=>void;bn:boolean;level:number};
export default function ConceptMap({topicId,items,selected,setSelected,bn,level}:Props){
 const [viewed,setViewed]=useState<string[]>([]),[ready,setReady]=useState(false);
 useEffect(()=>{try{const x=JSON.parse(localStorage.getItem('apexia-concept-views-v1:'+topicId)||'[]');setViewed(Array.isArray(x)?x.filter(y=>typeof y==='string'):[])}catch{setViewed([])}setReady(true)},[topicId]);
 useEffect(()=>{if(!ready||!selected)return;setViewed(old=>{const next=old.includes(selected)?old:[...old,selected];try{localStorage.setItem('apexia-concept-views-v1:'+topicId,JSON.stringify(next))}catch{}return next})},[selected,ready,topicId]);
 const chosen=items.find(c=>c.subConceptId===selected);
 return <div><h3>{bn?'বিষয় মানচিত্র':'Visual concept map'}</h3><p>{bn?'প্রতিটি বৃত্তে চাপুন। শুধু নাম দেখা মানে বিষয় শেখা বা দক্ষতা অর্জন নয়।':'Select a circle to inspect a concept. Viewing a label is not instruction or evidence of mastery.'}</p><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{items.map((c,i)=><button type="button" aria-label={`${i+1}. ${bn?c.bn:c.en}`} aria-pressed={selected===c.subConceptId} key={c.subConceptId} onClick={()=>{setSelected(c.subConceptId);const u=new URL(window.location.href);u.searchParams.set('level',String(level));u.searchParams.set('concept',c.subConceptId);history.replaceState(null,'',u)}} style={{width:46,height:46,borderRadius:'50%',border:'2px solid #a97812',background:selected===c.subConceptId?'#dda315':'#fff2ba',color:'#513810',fontWeight:800,cursor:'pointer'}}>{i+1}</button>)}</div>{chosen&&<p role="status"><strong>{bn?chosen.bn:chosen.en}</strong><br/><small>{chosen.subConceptId}</small></p>}<p><small>{bn?`এই ডিভাইসে ${viewed.length}টি উপ-বিষয়ের নাম দেখা হয়েছে।`:`${viewed.length} concept labels viewed on this device.`}</small></p></div>
}
