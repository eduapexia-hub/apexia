// Cycle 27: read-only adapter over canonical registry; no second registry and no writes.
import {check,load,candidateCrosswalk,preview} from './integrated.mjs';
import {search} from './engine.mjs';
export function guard(d){const errors=check(d);if(errors.length)throw Error('Registry invalid; operation refused: '+errors.join('; '));return d}
export function report(d=load()){
 guard(d);const categories={verified:[],partiallyVerified:[],draft:[],candidate:[],unavailable:[],conflicting:[],superseded:[],unmapped:[],notApplicable:[]};
 // No automatic promotion: explicit verification and supersession are not established by this adapter.
 for(const s of d.sources){if(!s.artifactId)categories.unavailable.push({id:s.id,reason:'No retained source artifact; portal/index may still be accessible'});else categories.partiallyVerified.push({id:s.id,reason:'Artifact exists; full source/version/completeness gate not independently established'});}
 for(const m of d.requirementMappings)categories.draft.push({id:m.id,status:m.status});
 for(const c of d.lessonCandidates)categories.candidate.push({id:c.id,status:c.status});
 for(const i of d.officialItems)if(!d.requirementMappings.some(m=>m.officialItemId===i.id))categories.unmapped.push({id:i.id,disposition:i.disposition});
 for(const e of d.exceptions){let t=JSON.stringify(e).toLowerCase();if(/conflict|contradict/.test(t))categories.conflicting.push({id:e.id,description:e.description});}
 return {mode:'READ_ONLY_DRAFT_NOT_PUBLISHABLE',denominators:{sources:d.sources.length,recordedItems:d.officialItems.length,requirementMappings:d.requirementMappings.length,lessonCandidates:d.lessonCandidates.length},denominatorLimit:'Only registered records; unknown total authorities, routes, documents and requirements. Categories overlap and are conservative; zero is not proof of absence.',categories,counts:Object.fromEntries(Object.entries(categories).map(([k,v])=>[k,v.length])),exceptions:d.exceptions};
}
export function crosswalk(cycle,stage=null,d=load()){guard(d);return candidateCrosswalk(d,cycle,stage)}
export function lookup(q,d=load()){guard(d);if(typeof q!=='string'||q.trim().length<2||q.length>100)throw Error('Search must be 2–100 characters');return search(d,q).slice(0,100)}
export function exportGate(d=load()){guard(d);const p=preview(d);return {allowed:false,mode:'FAIL_CLOSED',publishable:[],blocked:p.blocked,reason:'No production data export: source identity, complete document review, version, independent review and mapping gates have not been established.'}}
