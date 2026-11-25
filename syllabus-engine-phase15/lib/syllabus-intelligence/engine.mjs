// Phase 1 candidate registry. Does not modify or publish the existing syllabus_map.
const groups=['authorities','organisations','postFamilies','posts','routes','cycles','stages','schemeVersions','sources','officialItems','subjects','topics','learningUnits','requirementMappings','lessonMappings','prerequisites','changeEvents','reviewDecisions','exceptions'];
const refs={organisations:{authorityId:'authorities',sourceId:'sources'},postFamilies:{organisationId:'organisations',sourceId:'sources'},posts:{familyId:'postFamilies',sourceId:'sources'},routes:{authorityId:'authorities',postFamilyId:'postFamilies',sourceId:'sources'},cycles:{routeId:'routes',sourceId:'sources'},stages:{cycleId:'cycles',sourceId:'sources'},sources:{authorityId:'authorities'},schemeVersions:{cycleId:'cycles',sourceId:'sources'},officialItems:{schemeId:'schemeVersions',stageId:'stages',sourceId:'sources'},topics:{subjectId:'subjects'},learningUnits:{topicId:'topics'},requirementMappings:{officialItemId:'officialItems',topicId:'topics'},lessonMappings:{topicId:'topics'},prerequisites:{topicId:'topics',requiresTopicId:'topics'}};
const evidence=new Set(['OFFICIAL-EXPLICIT','OFFICIAL-SCHEME','OFFICIAL-PAPER-EVIDENCED','DERIVED-INTERPRETATION','EDITORIAL-ENRICHMENT','UNVERIFIED']);
const authorityStatus=new Set(['DISCOVERED','VERIFIED_IN_SCOPE','VERIFIED_OUT_OF_SCOPE','ROUTE_REVIEWED_NO_RELEVANT_RECRUITMENT_FOUND','SOURCE_UNAVAILABLE','CONFLICTING_EVIDENCE','NEEDS_OWNER_SCOPE_DECISION']);
const schemeStatus=new Set(['CURRENT_OFFICIAL_SCHEME_VERIFIED','HISTORICAL_SCHEME_VERIFIED','SUPERSEDED_SCHEME','OFFICIAL_SYLLABUS_NOT_PUBLISHED_OR_NOT_LOCATED','NOTICE_AVAILABLE_SYLLABUS_PENDING','NO_WRITTEN_SYLLABUS_STAGE','SOURCE_UNAVAILABLE','CONFLICTING_SCHEME_EVIDENCE','REVIEW_REQUIRED']);
const dispositions=new Set(['MAPPED_TO_EXISTING_CONTENT','GAP_REQUIRES_FUTURE_LESSON','NON_LESSON_SELECTION_STAGE','NO_TOPIC_DETAIL_PUBLISHED','NOT_APPLICABLE_TO_THIS_EXAM_STAGE','UNRESOLVED_EVIDENCE']);
export function validate(data){
 const errors=[],seen=new Map(),idx={};if(data.schemaVersion!==1)errors.push('Unsupported schemaVersion');if(!/^\d{4}-\d{2}-\d{2}$/.test(data.snapshotDate||''))errors.push('Invalid snapshotDate');if(!data.scope)errors.push('Missing scope');
 for(const g of groups){if(!Array.isArray(data[g])){errors.push(`Missing array ${g}`);idx[g]=new Set();continue}idx[g]=new Set();for(const r of data[g]){if(!r.id||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.id)){errors.push(`Invalid ID in ${g}`);continue}if(seen.has(r.id))errors.push(`Duplicate ID ${r.id}`);seen.set(r.id,g);idx[g].add(r.id)}}
 for(const [group,fields] of Object.entries(refs)) for(const r of data[group]||[])for(const [key,target] of Object.entries(fields))if(!idx[target]?.has(r[key]))errors.push(`${group}:${r.id} invalid ${key}: ${r[key]}`);
 for(const a of data.authorities||[]){if(!authorityStatus.has(a.status))errors.push(`Invalid authority status ${a.id}`);if(!a.searchBoundary||!a.sourceIds?.length)errors.push(`Authority ${a.id} missing boundary/source`);for(const id of a.sourceIds||[])if(!idx.sources?.has(id))errors.push(`Authority ${a.id} missing source ${id}`)}
 for(const s of data.sources||[]){try{if(new URL(s.url).protocol!=='https:')throw 0}catch{errors.push(`Invalid source URL ${s.id}`)}if(!/^\d{4}-\d{2}-\d{2}$/.test(s.checkedAt||'')||!s.extraction||!s.access)errors.push(`Incomplete source ${s.id}`)}
 for(const c of data.cycles||[])if(!schemeStatus.has(c.status))errors.push(`Invalid cycle status ${c.id}`);
 for(const st of data.stages||[])if(!schemeStatus.has(st.status)||!st.sourceLocation)errors.push(`Invalid stage ${st.id}`);
 for(const r of data.routes||[]){const f=(data.postFamilies||[]).find(x=>x.id===r.postFamilyId),o=(data.organisations||[]).find(x=>x.id===f?.organisationId);if(o&&o.authorityId!==r.authorityId)errors.push(`Route ${r.id} authority/family mismatch`)}
 for(const s of data.schemeVersions||[]){if(!s.name||!schemeStatus.has(s.status))errors.push(`Incomplete scheme ${s.id}`);if(s.supersedesId&&(!idx.schemeVersions.has(s.supersedesId)||s.supersedesId===s.id))errors.push(`Invalid supersession ${s.id}`)}
 for(const p of data.prerequisites||[])if(p.topicId===p.requiresTopicId||!p.rationale)errors.push(`Invalid prerequisite ${p.id}`);
 const graph=new Map();for(const p of data.prerequisites||[]){if(!graph.has(p.topicId))graph.set(p.topicId,[]);graph.get(p.topicId).push(p.requiresTopicId)}
 const active=new Set(),done=new Set();let cyclic=false;function visit(id){if(active.has(id)){cyclic=true;return}if(done.has(id))return;active.add(id);for(const v of graph.get(id)||[])visit(v);active.delete(id);done.add(id)}for(const id of graph.keys())visit(id);if(cyclic)errors.push('Prerequisite graph contains a cycle');
 for(const m of data.lessonMappings||[])if(!m.lessonKey||!m.status)errors.push(`Incomplete lesson mapping ${m.id}`);
 for(const e of data.changeEvents||[])if(!e.sourceId||!idx.sources.has(e.sourceId)||!e.classification||!e.reviewStatus)errors.push(`Incomplete change event ${e.id}`);
 for(const x of data.officialItems||[])if(!x.exactWording||!x.location||x.evidence!=='OFFICIAL-EXPLICIT'||!dispositions.has(x.disposition))errors.push(`Incomplete official item ${x.id}`);
 for(const x of data.officialItems||[]){const sc=(data.schemeVersions||[]).find(v=>v.id===x.schemeId),st=(data.stages||[]).find(v=>v.id===x.stageId);if(sc&&st&&sc.cycleId!==st.cycleId)errors.push(`Item ${x.id} stage/scheme cycle mismatch`)}
 for(const x of data.requirementMappings||[])if(!evidence.has(x.evidence)||!x.rationale)errors.push(`Invalid mapping evidence ${x.id}`);
 for(const x of data.exceptions||[])if(!seen.has(x.entityId)||!x.status||!x.description)errors.push(`Orphan exception ${x.id}`);
 const uniqueness=[['routes',x=>`${x.authorityId}|${x.name.toLowerCase()}`],['cycles',x=>`${x.routeId}|${x.year}|${x.sourceId}`],['requirementMappings',x=>`${x.officialItemId}|${x.topicId}`],['lessonMappings',x=>`${x.topicId}|${x.lessonKey}`]];
 for(const [g,key] of uniqueness){const values=new Set();for(const x of data[g]||[]){const k=key(x);if(values.has(k))errors.push(`Duplicate relationship in ${g}: ${k}`);values.add(k)}}
 return errors;
}
export function counts(data){return Object.fromEntries(groups.map(g=>[g,(data[g]||[]).length]))}
export function search(data,query=''){const q=query.trim().toLowerCase();return groups.flatMap(group=>(data[group]||[]).filter(row=>!q||JSON.stringify(row).toLowerCase().includes(q)).map(row=>({group,...row})))}
export function assertValid(data){const errors=validate(data);if(errors.length)throw new Error(errors.join('\n'));return data}
