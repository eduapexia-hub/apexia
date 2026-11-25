// Phase 1.5 validation prototype. No fixed 8-subconcept cap; it verifies set
// structure only, not syllabus completeness, translations or class standards.
export function validateVariableDepth(topic) {
 const errors=[]; const nodes=topic?.subConceptRecords;
 if(!Array.isArray(nodes)||nodes.length<1)return ['at least one sub-concept required'];
 const ids=new Set();for(const [i,n] of nodes.entries()){
  if(!n||typeof n.subConceptId!=='string'||!n.subConceptId.trim())errors.push(`item ${i}: missing id`);
  else if(ids.has(n.subConceptId))errors.push(`item ${i}: duplicate id`);else ids.add(n.subConceptId);
  if(!n?.en?.trim()||!n?.bn?.trim())errors.push(`item ${i}: bilingual text required`);
 }
 const levels=['LEVEL_1_CLASS_VIII','LEVEL_2_CLASS_X','LEVEL_3_CLASS_XII','LEVEL_4_GRADUATE'];let prev=new Set();
 for(const level of levels){const array=topic.levelSubConceptSets?.[level];if(!Array.isArray(array)){errors.push(`${level}: explicit assignment required`);continue}const curr=new Set(array);if(!curr.size)errors.push(`${level}: empty set`);if(curr.size!==array.length)errors.push(`${level}: duplicate ids`);for(const id of curr)if(!ids.has(id))errors.push(`${level}: foreign id ${id}`);for(const id of prev)if(!curr.has(id))errors.push(`${level}: missing previous id ${id}`);prev=curr}
 if(prev.size!==ids.size||[...ids].some(id=>!prev.has(id)))errors.push('highest level must include all declared sub-concepts');
 return errors;
}
