import fs from 'node:fs';
const bundle=JSON.parse(fs.readFileSync('public/data/syllabus-intelligence-blueprint-v1.json','utf8'));
const index=JSON.parse(fs.readFileSync('app/learning-engine/topic-index.json','utf8'));
const expected=bundle.microTopics.map(({topicCode,clusterId,title,subConceptRecords,levelSubConceptSets})=>({topicCode,clusterId,title,subConceptRecords,levelSubConceptSets}));
if(JSON.stringify(index)!==JSON.stringify(expected))throw Error('Learning topic index does not match the current editorial bundle; refuse to build stale routes.');
const ids=new Set();for(const t of index){if(ids.has(t.topicCode))throw Error('Duplicate topic ID');ids.add(t.topicCode);for(const x of t.subConceptRecords)if(!x.subConceptId||!x.en||!x.bn)throw Error('Missing bilingual concept');}
console.log(`Learning topic index verified: ${index.length} topics, ${index.reduce((n,t)=>n+t.subConceptRecords.length,0)} concepts; lesson authoring status is separate.`);
