#!/usr/bin/env node
import fs from 'node:fs';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {report,crosswalk,lookup,exportGate} from '../lib/syllabus-intelligence/staged.mjs';
import {compareEditorialSets} from '../lib/syllabus-intelligence/overlap-engine.mjs';
const [cmd,...args]=process.argv.slice(2);
try{
 let out;
 if(cmd==='coverage'&&args.length===0)out=report();
 else if(cmd==='crosswalk'&&args.length>=1&&args.length<=2)out=crosswalk(args[0],args[1]??null);
 else if(cmd==='search'&&args.length)out=lookup(args.join(' '));
 else if(cmd==='export'&&args.length===0){out=exportGate();console.log(JSON.stringify(out,null,2));process.exit(3)}
 else if(cmd==='overlap'&&args.length===2){
   const b=JSON.parse(fs.readFileSync(new URL('../lib/syllabus-intelligence/canonical-curriculum-blueprint.json',import.meta.url)));
   const find=x=>b.profiles.find(p=>String(p.rank)===x||p.priorityEntryId===x||p.underlyingRouteIds.includes(x));
   // Ambiguous route IDs (e.g. broad teacher route) must not silently choose a portfolio.
   for(const x of args){if(b.profiles.filter(p=>p.underlyingRouteIds.includes(x)).length>1)throw Error('Route is linked to multiple portfolios; select a priority rank instead')}
   const first=find(args[0]),second=find(args[1]);out={primaryRank:first?.rank,secondaryRank:second?.rank,...compareEditorialSets(first,second,b)};
 }
 else if(cmd==='export-blueprint'&&args.length===0){
   const root=new URL('../',import.meta.url),pre=spawnSync(process.execPath,[new URL('./verify-full-syllabus-engine.mjs',import.meta.url).pathname,'--pre-export'],{encoding:'utf8'});
   if(pre.status!==0){console.error('Export blocked: editorial pre-export checks failed.\n'+pre.stdout+pre.stderr);process.exit(3)}
   const dir=new URL('lib/syllabus-intelligence/',root),read=n=>JSON.parse(fs.readFileSync(new URL(n+'.json',dir))),hash=n=>crypto.createHash('sha256').update(fs.readFileSync(new URL(n+'.json',dir))).digest('hex');
   const b=read('canonical-curriculum-blueprint'),q=read('priority-queue'),r=read('registry'),matrix=[];
   for(const a of b.profiles)for(const target of b.profiles){const v=compareEditorialSets(a,target,b);matrix.push({primaryRank:a.rank,secondaryRank:target.rank,editorialBlueprintOverlapPct:v.editorialBlueprintOverlapPct,overlapPct:v.overlapPct,fullMasteryOverlapPct:v.fullMasteryOverlapPct,fullDepthSharedCount:v.fullDepthSharedCount,fullDepthTargetCount:v.fullDepthTargetCount,officialEvidenceOverlapPct:null,sharedSubConceptCount:v.sharedTopics.length,deltaSubConceptCount:v.deltaWrittenTopics.length});}
   const bundle={status:'EDITORIAL_PROTOTYPE_NOT_OFFICIAL',disclaimer:b.disclaimer+' Numbers measure overlap of the authored editorial IDs only; not exam coverage, approved stages, mastery, employment eligibility or current syllabus. Human review and route-specific verification remain open.',inputHashes:{queue:hash('priority-queue'),blueprint:hash('canonical-curriculum-blueprint'),registry:hash('registry')},priorityQueue:q,ownerScopeRoutes:r.ownerScopeRoutes,ownerSourceReferences:r.ownerSourceReferences,subjectClusters:b.subjectClusters,microTopics:b.microTopics,profiles:b.profiles,overlapMatrix:matrix};
   const data=JSON.stringify(bundle,null,2)+'\n';for(const path of ['exports/syllabus-intelligence-blueprint-v1.json','dist/syllabus-intelligence-blueprint-v1.json']){const dest=new URL(path,root);fs.mkdirSync(new URL('.',dest),{recursive:true});fs.writeFileSync(dest,data);}
   const post=spawnSync(process.execPath,[new URL('./verify-full-syllabus-engine.mjs',import.meta.url).pathname,'--prototype'],{encoding:'utf8'});if(post.status!==0){console.error('Bundle written but post-export verification failed.\n'+post.stdout+post.stderr);process.exit(3)}
   out={status:'LOCAL_EDITORIAL_PROTOTYPE_EXPORTED',path:'exports/syllabus-intelligence-blueprint-v1.json',convenienceMirror:'dist/syllabus-intelligence-blueprint-v1.json',sha256:crypto.createHash('sha256').update(data).digest('hex'),note:'Not a production deployment or verification of official applicability.'};
 }
 else throw Error('Usage: staged-workflow.mjs coverage | crosswalk CYCLE [STAGE] | search TEXT | export | overlap RANK RANK | export-blueprint');
 console.log(JSON.stringify(out,null,2));
}catch(e){console.error(e.message);process.exit(2)}
