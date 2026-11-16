#!/usr/bin/env python3
"""Deterministic additive owner-certified editorial Wave 2; no official claims or deployment."""
import sys,json,pathlib,hashlib,copy
assert len(sys.argv)==3, 'usage: python APEXIA_WAVE2_GENERATE.py PRIOR_CANONICAL OUTPUT_DIRECTORY'
src=pathlib.Path(sys.argv[1]); out=pathlib.Path(sys.argv[2]); out.mkdir(parents=True,exist_ok=True);raw=src.read_bytes();assert hashlib.sha256(raw).hexdigest()=='4956736b5b3ce791db1127c9548eba947e995c21757089d47ea3a00105395499';b=json.loads(raw);prior=copy.deepcopy(b);topics={t['topicCode']:t for t in b['microTopics']};assert len(topics)==238
new=['SUB_ENG_LANG-020','SUB_BENG_LANG-020','SUB_RURAL_PANCHAYAT-011','SUB_HEALTH_NURSING_ICDS-011','SUB_GEO_INDIA_WB-015','SUB_CDP_PEDAGOGY-011','SUB_LAW_POLICE_CRIME-011']
for code in new:
 t=topics[code]; t['status']='OWNER_CERTIFIED_BILINGUAL_CONCEPTS_AND_LEVEL_SLICES_NOT_OFFICIAL';t['phase15Provenance'].update({'ownerCertifiedOriginals':True,'ownerCertifiedSupplements':True,'ownerCertifiedBilingualTranslations':True,'ownerCertifiedCumulativeLevelSlices':True,'independentSubjectAndTranslationReview':False,'officialSourceVerified':False});t['depthCaveat']='Owner-certified editorial level assignments; official route and cycle applicability remain unverified.'
b['disclaimer']='Owner-certified bilingual concepts and level slices; owner-directed editorial study sets, not official syllabus coverage, verified eligibility or proof of each underlying route.'
# Each directive maps explicitly numbered existing IDs. All sets stay additive.
def ids(prefix,end,start=1):return [f'SUB_{prefix}-{i:03}' for i in range(start,end+1)]
clusters={'B':ids('BENG_LANG',20),'E':ids('ENG_LANG',20),'H':ids('HIST_INDIA_WB',15),'G':ids('GEO_INDIA_WB',15),'P':ids('POLITY_CONST',15),'C':ids('ECON_PLANNING',14),'S':ids('SCI_EVS',20),'I':ids('COMP_IT',12),'R':ids('GI_REASONING',18),'M':ids('MATH_ARITH',25),'L':ids('LAW_POLICE_CRIME',11),'K':ids('GK_STATIC_CA',10)}
requirements={r:set() for r in range(1,51)}
def apply(rs,cs):
 for rank in rs:
  for c in cs:requirements[rank].update(clusters[c])
apply([4],'R');apply([6,7,29],'BE');apply([9],'BHGSI');apply([10],'BHPCI');apply([11,13],'BL');apply([12,14],'CI');apply([15,16,18],'BE');apply([15,16],'S');apply([18],'HGP');apply([17],'BH GPCI'.replace(' ',''));apply([19,20],'RC');apply([21,22],'PCK');apply([23,24],'MRSHGPC');apply([25],'MISP B'.replace(' ',''));apply([26],'MRHGPS');apply([35,36,38,39],'HGPCI');requirements[39].update(ids('MATH_ARITH',21));apply([39],'B');apply([37],'ERSHGPC');apply([42,43,44,45],'BIHGPC');apply([43],'E');apply([40,41],'B');apply([47],'EI')
assert all(code in topics for codes in requirements.values() for code in codes)
levels=['LEVEL_1_CLASS_VIII','LEVEL_2_CLASS_X','LEVEL_3_CLASS_XII','LEVEL_4_GRADUATE'];changes={}
for p in b['profiles']:
 rank=p['rank'];layer=p['curriculumBlueprintLayer'];old={m['topicCode']:m for m in layer['mappedCurriculumTopics']};added=[]
 for code in sorted(requirements[rank]):
  if code not in old:
   t=topics[code];depth=p['editorialDepth'];layer['mappedCurriculumTopics'].append({'topicCode':code,'requiredDepthLevel':depth,'subConceptIds':t['levelSubConceptSets'][levels[depth-1]],'weightageCategory':'EDITORIAL_NOT_EXAM_WEIGHT'});added.append(code)
 layer['clusterIds']=list(dict.fromkeys(layer['clusterIds']+[topics[c]['clusterId'] for c in added]));layer['comparisonScope']='OWNER_DIRECTED_EXPANDED_EDITORIAL_SET_NOT_OFFICIAL_COMPLETENESS';changes[str(rank)]=added
 assert requirements[rank]<={m['topicCode'] for m in layer['mappedCurriculumTopics']}
for p,old in zip(b['profiles'],prior['profiles']):
 assert p['rank']==old['rank'];newm={m['topicCode']:m for m in p['curriculumBlueprintLayer']['mappedCurriculumTopics']};assert all(newm.get(m['topicCode'])==m for m in old['curriculumBlueprintLayer']['mappedCurriculumTopics'])
assert len(b['profiles'])==50 and sum(len(t['subConceptRecords']) for t in b['microTopics'])==1905
b['status']='OWNER_CERTIFIED_WAVE2_EDITORIAL_CANDIDATE_NOT_RELEASED';target=out/'canonical-curriculum-blueprint.json';target.write_text(json.dumps(b,ensure_ascii=False,indent=2)+'\n');sha=hashlib.sha256(target.read_bytes()).hexdigest();m={'status':'OWNER_CERTIFIED_WAVE2_STAGED_NOT_LIVE','priorCanonicalSha256':hashlib.sha256(raw).hexdigest(),'candidateSha256':sha,'certification':'Owner certified seven bilingual topics, all 41 originals and 16 supplements, translations and cumulative level slices; not independent review or official syllabus verification.','topics':238,'subConcepts':1905,'wave2RequiredByRank':{str(k):sorted(v) for k,v in requirements.items() if v},'wave2AddedByRank':changes,'officialCoverageClaim':False};(out/'wave2-manifest.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n');print(json.dumps({'sha256':sha,'topics':238,'concepts':1905,'added':sum(map(len,changes.values())),'ranks':sum(bool(v) for v in changes.values())},indent=2))
