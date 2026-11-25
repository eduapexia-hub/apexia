#!/usr/bin/env python3
"""Owner-directed editorial migration into an isolated candidate. Never deploys or touches live data."""
import json,hashlib,pathlib,copy,collections,sys
R=pathlib.Path(__file__).resolve().parents[1]; D=R/'phase15'; assert len(sys.argv)==2, 'Usage: build-owner-expansion.py OUTPUT_DIRECTORY'; O=pathlib.Path(sys.argv[1]).resolve(); O.mkdir(parents=True,exist_ok=True); base=D/'baseline-blueprint.json'; raw=base.read_bytes()
assert hashlib.sha256(raw).hexdigest()=='853a8f3b611e975c7c5effb4ffec0f18340aea9f0eb14b39dc6dce51325f205e'
b=json.loads(raw); prior=copy.deepcopy(b); draft=json.loads((D/'owner-proposals.json').read_text()); extra=json.loads((D/'owner-supplements.json').read_text()); assert len(b['microTopics'])==231 and len(draft['topics'])==7 and sum(len(t['subConcepts']) for t in draft['topics'])==41
levels=['LEVEL_1_CLASS_VIII','LEVEL_2_CLASS_X','LEVEL_3_CLASS_XII','LEVEL_4_GRADUATE'];created=[]
for t in draft['topics']:
 cluster=t['proposedCluster'];serial=max(int(x['topicCode'].split('-')[-1]) for x in b['microTopics'] if x['clusterId']==cluster)+1;code=f'{cluster}-{serial:03}'
 terms=[(x['en'],x['bn']) for x in t['subConcepts']]+[tuple(x) for x in extra[t['id']]];assert len(terms)>=8 and len(set(x[0] for x in terms))==len(terms) and all(a.strip() and z.strip() for a,z in terms)
 nodes=[{'subConceptId':f'{code}-SC{i:02}', 'en':a, 'bn':z} for i,(a,z) in enumerate(terms,1)];sets={k:[n['subConceptId'] for n in nodes[:nmax]] for k,nmax in zip(levels,[2,4,6,len(nodes)])};proof=[{'from':levels[i],'to':levels[i+1],'subset':True,'strict':True,'reviewStatus':'MACHINE_VERIFIED_SUBCONCEPT_SUPERSET'} for i in range(3)]
 topic={'topicCode':code,'clusterId':cluster,'title':t['title'],'subConcepts':{'en':[n['en'] for n in nodes],'bn':[n['bn'] for n in nodes]},'status':'OWNER_REVIEWED_41_ORIGINALS_ADDITIONAL_PADDING_EDITORIAL_NOT_INDEPENDENTLY_REVIEWED','subConceptRecords':nodes,'levelSubConceptSets':sets,'depthSubsumptionProof':proof,'depthSubsumptionGraph':proof,'depthCaveat':'Owner-directed editorial set assignments; class appropriateness and official route applicability unverified.','phase15Provenance':{'proposalId':t['id'],'ownerApprovedOriginalCount':len(t['subConcepts']),'newEditorialSupplementCount':len(extra[t['id']]),'officialSourceVerified':False}}
 b['microTopics'].append(topic);created.append(code)
assert len(b['microTopics'])==238 and len(set(t['topicCode'] for t in b['microTopics']))==238
clusters={t['clusterId'] for t in b['microTopics']}; bycluster={c:[t for t in b['microTopics'] if t['clusterId']==c] for c in clusters};byid={t['topicCode']:t for t in b['microTopics']};gs={2,5,6,7,15,16,27,28,29,30,31,32,33,34,40,41,46,47,48,49,50};police={11,13,15,16,18};changed={}
for p in b['profiles']:
 n=p['rank'];old={x['topicCode']:x for x in p['curriculumBlueprintLayer']['mappedCurriculumTopics']};selected={}
 def addcluster(c):
  for t in bycluster[c]:selected[t['topicCode']]=t
 def addid(code):selected[code]=byid[code]
 # New topics extend every already-selected cluster, retaining original route-union semantics.
 for code in created:
  t=byid[code]
  if t['clusterId'] in p['curriculumBlueprintLayer']['clusterIds']:selected[code]=t
 if n in gs:
  for c in ['SUB_HIST_INDIA_WB','SUB_GEO_INDIA_WB','SUB_POLITY_CONST','SUB_ECON_PLANNING','SUB_SCI_EVS']:addcluster(c)
 if n==4:
  for c in ['SUB_MATH_ARITH','SUB_GK_STATIC_CA','SUB_HIST_INDIA_WB','SUB_GEO_INDIA_WB','SUB_POLITY_CONST','SUB_ECON_PLANNING','SUB_SCI_EVS']:addcluster(c)
  for code in ['SUB_GI_REASONING-012','SUB_GI_REASONING-013']:addid(code)
 if n in police:
  for c in ['SUB_ECON_PLANNING','SUB_COMP_IT']:addcluster(c)
 if n in {19,20}:
  for c in ['SUB_HIST_INDIA_WB','SUB_GEO_INDIA_WB','SUB_POLITY_CONST']:addcluster(c)
 if n in {21,22}:addcluster('SUB_GI_REASONING')
 if n in {35,36,38}:
  addcluster('SUB_BENG_LANG')
  for i in range(1,22):addid(f'SUB_MATH_ARITH-{i:03}')
 depth=p['editorialDepth'];added=[]
 for code,t in selected.items():
  if code not in old:
   old[code]={'topicCode':code,'requiredDepthLevel':depth,'subConceptIds':t['levelSubConceptSets'][levels[depth-1]],'weightageCategory':'EDITORIAL_NOT_EXAM_WEIGHT'};added.append(code)
 p['curriculumBlueprintLayer']['mappedCurriculumTopics']=list(old.values());p['curriculumBlueprintLayer']['clusterIds']=list(dict.fromkeys(p['curriculumBlueprintLayer']['clusterIds']+[byid[c]['clusterId'] for c in added]));p['curriculumBlueprintLayer']['comparisonScope']='OWNER_DIRECTED_EXPANDED_EDITORIAL_SET_NOT_OFFICIAL_COMPLETENESS';changed[str(n)]=added
assert [p['rank'] for p in b['profiles']]==list(range(1,51))
for p,old in zip(b['profiles'],prior['profiles']):
 a={x['topicCode']:x for x in p['curriculumBlueprintLayer']['mappedCurriculumTopics']};assert all(a.get(x['topicCode'])==x for x in old['curriculumBlueprintLayer']['mappedCurriculumTopics'])
for n in gs:
 for c in ['SUB_HIST_INDIA_WB','SUB_GEO_INDIA_WB','SUB_POLITY_CONST','SUB_ECON_PLANNING','SUB_SCI_EVS']:assert {t['topicCode'] for t in bycluster[c]} <= {x['topicCode'] for x in b['profiles'][n-1]['curriculumBlueprintLayer']['mappedCurriculumTopics']}
b['status']='OWNER_DIRECTED_PHASE15_EDITORIAL_CANDIDATE_NOT_RELEASED';b['disclaimer']='Owner-directed editorial study sets; not official syllabus coverage or verified eligibility; portfolio unions do not establish each underlying route. New supplemental content and level assignments await review and regression testing.'
out=O/'canonical-curriculum-blueprint.json';out.write_text(json.dumps(b,ensure_ascii=False,indent=2)+'\n');summary={'inputBlueprintSHA256':hashlib.sha256(raw).hexdigest(),'candidateSHA256':hashlib.sha256(out.read_bytes()).hexdigest(),'topics':len(b['microTopics']),'totalSubconcepts':sum(len(t['subConceptRecords']) for t in b['microTopics']),'approvedOriginalNewSubconcepts':41,'newSupplementalSubconcepts':sum(len(x) for x in extra.values()),'createdTopics':created,'addedMappingsByRank':changed,'status':'ISOLATED_NOT_EXPORTED_NOT_DEPLOYED','caveat':'New supplements, level assignments and editorial mapping additions do not prove official current syllabus or eligibility.'};(O/'owner-candidate-manifest.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:v for k,v in summary.items() if k!='addedMappingsByRank'},indent=2))
