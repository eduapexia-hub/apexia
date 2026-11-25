// Evidence-aware deterministic comparison. This module never infers source coverage
// from a broad title, a higher numeric level, or an owner-proposed topic catalogue.
// Consumers supply explicit same-topic depth coverage relations and reviewed records.
export function calculateExamOverlap(primaryExamId, secondaryExamId, data) {
  if (!data || !Array.isArray(data.exams) || !Array.isArray(data.depthCoverage)) throw new Error('Explicit data.exams and data.depthCoverage are required');
  const a=data.exams.find(e=>e.id===primaryExamId), b=data.exams.find(e=>e.id===secondaryExamId);
  if(!a || !b) throw new Error('Unknown exam ID');
  for(const e of [a,b]) {
    if(!Array.isArray(e.writtenTopics) || !Array.isArray(e.nonWrittenStages)) throw new Error('Missing exam arrays');
    const keys=e.writtenTopics.map(t=>`${t.topicId}::${t.depth}`);
    if(keys.some(k=>k.startsWith('undefined::')||k.endsWith('::undefined')) || new Set(keys).size!==keys.length) throw new Error('Invalid or duplicate topic-depth records');
  }
  const eligible=t=>t.evidenceStatus==='REVIEWED_FOR_COMPARISON' && t.provenanceTier && t.topicId && t.depth;
  const validA=a.writtenTopics.filter(eligible), validB=b.writtenTopics.filter(eligible);
  const covers=(x,y)=>x.topicId===y.topicId && (x.depth===y.depth || data.depthCoverage.some(r=>r.topicId===y.topicId && r.fromDepth===x.depth && r.toDepth===y.depth && r.status==='REVIEWED_FOR_COMPARISON'));
  const shared=validB.filter(y=>validA.some(x=>covers(x,y)));
  const delta=validB.filter(y=>!validA.some(x=>covers(x,y)));
  // Partial records only permit a provisional subset comparison, never a complete %.
  const complete=a.comparisonComplete===true && b.comparisonComplete===true && validA.length===a.writtenTopics.length && validB.length===b.writtenTopics.length && validB.length>0;
  return {primaryExamId,secondaryExamId,overlapPercentage:complete ? 100*shared.length/validB.length : null,
    calculationStatus:complete?'REVIEWED_INPUT_COMPARISON':'UNKNOWN_INCOMPLETE_EVIDENCE',
    autoCoveredTopics:shared,deltaWrittenTopics:delta,deltaNonWrittenStages:b.nonWrittenStages,
    note:'Percent is an unweighted topic-depth count, not exam score, study time, learner mastery or verified syllabus completeness. Unknown entries are excluded from the subset, not treated as absent. Non-written stages are target requirements, not inferred primary-stage coverage.'};
}
export function getFullOverlapMatrix(primaryExamId,data){return data.exams.map(e=>calculateExamOverlap(primaryExamId,e.id,data));}

// Compare portfolio profiles only against actually recorded editorial assignments.
// Missing profiles are not treated as complete, and absence of a mapping is not a negative fact.
export function compareBlueprintProfiles(primary,secondary){
 if(!primary||!secondary) throw Error('Unknown priority portfolio');
 const a=primary.curriculumBlueprintLayer,b=secondary.curriculumBlueprintLayer;
 if(!a||!b)throw Error('Missing curriculum layer');
 const records=p=>p.mappedCurriculumTopics.map(t=>({topicId:t.topicCode,depth:String(t.requiredDepthLevel),provenanceTier:'TIER_3_EDITORIAL_CURRICULUM_BLUEPRINT',evidenceStatus:t.comparisonStatus}));
 const data={exams:[{id:'a',comparisonComplete:a.comparisonComplete,writtenTopics:records(a),nonWrittenStages:a.nonWrittenStages},{id:'b',comparisonComplete:b.comparisonComplete,writtenTopics:records(b),nonWrittenStages:b.nonWrittenStages}],depthCoverage:[]};
 const r=calculateExamOverlap('a','b',data);
 return {primaryRank:primary.rank,secondaryRank:secondary.rank,officialEvidenceOverlap:null,officialEvidenceStatus:'NOT_COMPUTED: source and route applicability need comparison review',curriculumBlueprintOverlap:r.overlapPercentage,calculationStatus:r.calculationStatus,sharedTopics:r.autoCoveredTopics,deltaWrittenTopics:r.deltaWrittenTopics,deltaNonWrittenStages:r.deltaNonWrittenStages,caution:r.note};
}

// Calculates exact overlap of explicitly supplied editorial content IDs, not
// real-world exam coverage. Only profiles declaring populated baseline may be compared.
export function compareEditorialSets(primary,secondary,catalogue){
 if(!primary||!secondary||!catalogue?.microTopics)throw Error('Missing profile or topic catalogue');
 const index=new Map(catalogue.microTopics.map(t=>[t.topicCode,t]));
 function extract(p){
  const layer=p.curriculumBlueprintLayer;
  if(!layer || p.profileStatus!=='POPULATED_EDITORIAL_BASELINE_V1')return null;
  if(!Array.isArray(layer.mappedCurriculumTopics)||!layer.mappedCurriculumTopics.length)throw Error('Populated profile has no topics');
  const out=new Map();
  for(const t of layer.mappedCurriculumTopics){
   const topic=index.get(t.topicCode);if(!topic||!Array.isArray(t.subConceptIds)||!t.subConceptIds.length)throw Error('Missing topic or sub-concepts: '+t.topicCode);
   const universe=new Set((topic.subConceptRecords||[]).map(s=>s.subConceptId));
   for(const id of t.subConceptIds){if(!universe.has(id))throw Error('Unknown topic sub-concept '+id);if(out.has(id))throw Error('Duplicate sub-concept '+id);out.set(id,{topicCode:t.topicCode,subConceptId:id});}
  }
  return out;
 }
 function extractFull(p){const out=new Set();for(const m of p.curriculumBlueprintLayer.mappedCurriculumTopics){const topic=index.get(m.topicCode);if(!topic||!Array.isArray(m.stageWeightedSubConceptIds)||JSON.stringify(m.stageWeightedSubConceptIds)!==JSON.stringify(m.subConceptIds)||!Array.isArray(m.fullMasterySubConceptIds)||JSON.stringify(m.fullMasterySubConceptIds)!==JSON.stringify(topic.subConceptRecords.map(x=>x.subConceptId)))throw Error('Invalid full-depth/stage assignment: '+m.topicCode);for(const id of m.fullMasterySubConceptIds){if(out.has(id))throw Error('Duplicate full-depth concept '+id);out.add(id)}}return out;}
 const a=extract(primary),b=extract(secondary);
 if(!a||!b)return {officialEvidenceOverlapPct:null,editorialBlueprintOverlapPct:null,calculationStatus:'INCOMPLETE_EDITORIAL_BASELINE',sharedTopics:[],deltaWrittenTopics:[],deltaIndicativeStages:[],caution:'Unknown is not zero; incomplete profiles cannot be compared.'};
 const af=extractFull(primary),bf=extractFull(secondary);const fullShared=[...bf].filter(id=>af.has(id)).length;
 const shared=[...b].filter(([id])=>a.has(id)).map(([,v])=>v),delta=[...b].filter(([id])=>!a.has(id)).map(([,v])=>v);
 const aStages=new Set((primary.indicativeStages||[]).map(s=>s.id));
 const deltaStages=(secondary.indicativeStages||[]).filter(s=>!aStages.has(s.id));
 return {officialEvidenceOverlapPct:null,editorialBlueprintOverlapPct:Math.round(1000*shared.length/b.size)/10,overlapPct:Math.round(1000*shared.length/b.size)/10,fullMasteryOverlapPct:Math.round(1000*fullShared/bf.size)/10,fullDepthSharedCount:fullShared,fullDepthTargetCount:bf.size,calculationStatus:'EDITORIAL_SET_COMPARISON_ONLY',sharedTopics:shared,deltaWrittenTopics:delta,deltaIndicativeStages:deltaStages,denominatorSubConcepts:b.size,caution:'Deterministic overlap of authored editorial IDs only; not official syllabus coverage, exam marks, learner mastery or verification of a class-standard claim. Indicative stage delta depends only on matching stage IDs.'};
}
