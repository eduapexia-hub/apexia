import pathlib,json,copy,hashlib,collections
R=pathlib.Path('/home/user');W=R/'APEXIA_WAVE36_WORK';rp=W/'syllabus-engine-phase15/lib/syllabus-intelligence/registry.json';cp=W/'syllabus-engine-phase15/lib/syllabus-intelligence/canonical-curriculum-blueprint.json';reg=json.loads(rp.read_text());b=json.loads(cp.read_text());old=json.loads((R/'APEXIA_WAVE36_BASE_WAVE3_REGISTRY.json').read_text());oldids={x['subConceptId'] for t in old['ownerEditorialCurriculum']['topics'] for x in t['subConceptRecords']};topics=reg['ownerEditorialCurriculum']['topics'];allids=[x['subConceptId'] for t in topics for x in t['subConceptRecords']];diff=set(allids)-oldids;assert len(oldids)==2081 and len(allids)==2304 and len(diff)==223
levels=['LEVEL_1_CLASS_VIII','LEVEL_2_CLASS_X','LEVEL_3_CLASS_XII','LEVEL_4_GRADUATE'];assign=[]
def choose(t,x):
 c=t['clusterId'];s=(x['en']+' '+t['title']['en']).lower();e=x['en'].lower()
 if c=='SUB_CDP_PEDAGOGY':return 3,'Pedagogy, provisional HS editorial tier'
 if c=='SUB_HEALTH_NURSING_ICDS':return 3,'Health/pedagogy provisional HS tier; specialist review required'
 if c=='SUB_TECH_DOMAIN':return 3,'Technology provisional HS tier; specialist review required'
 if c=='SUB_LAW_POLICE_CRIME':return (1,'Civic basics provisional foundation tier') if 'civic' in e else (3,'Legal/policing topic provisional HS tier; official application unverified')
 if c in ('SUB_POLITY_CONST','SUB_ECON_PLANNING'):return 2,'Polity/economy provisional Class X editorial tier'
 if c=='SUB_COMP_IT':return 2,'Computer literacy provisional Class X editorial tier'
 if c=='SUB_GEO_INDIA_WB':return 1,'Geography provisional foundation tier'
 if c=='SUB_HIST_INDIA_WB':return 2,'History provisional Class X editorial tier'
 if c=='SUB_GK_STATIC_CA':return 1,'General awareness provisional foundation tier'
 if c=='SUB_BENG_LANG':return 1,'Bengali language provisional foundation tier'
 if c=='SUB_ENG_LANG':return (3,'Descriptive composition provisional HS tier') if any(w in e for w in ['formal report','precis writing','letter writing','application writing']) else ((2,'Cloze provisional Class X tier') if 'cloze' in e else (1,'English language provisional foundation tier'))
 if c=='SUB_GI_REASONING':return (2,'Inequalities provisional Class X tier') if 'inequalit' in e else (1,'Reasoning provisional foundation tier')
 if c=='SUB_MATH_ARITH':return (3,'Advanced maths provisional HS tier') if any(w in e for w in ['permutation','probability','calculus','logarithm','function']) else ((2,'Intermediate mathematics provisional Class X tier') if any(w in e for w in ['trigonom','polynomial','compound interest','rhombus','hemisphere','pyramid','prism','polygon']) else (1,'Arithmetic provisional foundation tier'))
 if c=='SUB_SCI_EVS':return (3,'Advanced science provisional HS tier') if any(w in e for w in ['nuclear','thermodynamic','organic chemistry','genetics']) else (1,'Everyday science provisional foundation tier')
 raise ValueError(c)
for t in topics:
 for x in t['subConceptRecords']:
  id=x['subConceptId']
  if id not in diff:continue
  tier,reason=choose(t,x);assert id in t['levelSubConceptSets'][levels[3]]
  for i in range(tier-1,3):
   if id not in t['levelSubConceptSets'][levels[i]]:t['levelSubConceptSets'][levels[i]].append(id)
  assign.append({'subConceptId':id,'topicId':t['topicCode'],'en':x['en'],'bn':x['bn'],'proposedStartingTier':levels[tier-1],'basis':reason,'status':'EDITORIAL_RULE_PROPOSAL_REVIEW_REQUIRED','officialVerified':False,'independentReview':False})
assert len(assign)==223
t=next(t for t in topics if t['topicCode']=='SUB_MATH_ARITH-026');extra=[('Clocks: angle between hour and minute hands, coincidence, opposite hands, and time gain or loss in faulty clocks','ঘড়ি সংক্রান্ত অঙ্ক: ঘণ্টা ও মিনিটের কাঁটার কোণ, সমাপতন, বিপরীত অবস্থান এবং ভুল ঘড়িতে সময় লাভ ও ক্ষতি'),('Calendar: odd-day calculation, leap-year rules and determination of the day of the week','ক্যালেন্ডার ও দিন গণনার অঙ্ক: অতিরিক্ত দিন পদ্ধতি, লিপ ইয়ারের নিয়ম এবং বার নির্ণয়')];newids=[]
for en,bn in extra:
 id=f"{t['topicCode']}-SC{len(t['subConceptRecords'])+1:02}";assert id not in allids;t['subConceptRecords'].append({'subConceptId':id,'en':en,'bn':bn});t['subConcepts']['en'].append(en);t['subConcepts']['bn'].append(bn)
 for level in levels:t['levelSubConceptSets'][level].append(id)
 newids.append(id)
for t in topics:
 sets=[set(t['levelSubConceptSets'][k]) for k in levels];assert all(sets[i]<sets[i+1] for i in range(3)) and sets[-1]=={z['subConceptId'] for z in t['subConceptRecords']}
b['microTopics']=copy.deepcopy(topics);idx={t['topicCode']:t for t in topics};rank=[]
for p in b['profiles']:
 maps=p['curriculumBlueprintLayer']['mappedCurriculumTopics'];before=len({x for m in maps for x in m['stageWeightedSubConceptIds']})
 for m in maps:
  topic=idx[m['topicCode']];m['subConceptIds']=copy.deepcopy(topic['levelSubConceptSets'][levels[m['requiredDepthLevel']-1]]);m['stageWeightedSubConceptIds']=copy.deepcopy(m['subConceptIds']);m['fullMasterySubConceptIds']=[x['subConceptId'] for x in topic['subConceptRecords']]
 after=len({x for m in maps for x in m['stageWeightedSubConceptIds']});rank.append({'rank':p['rank'],'before':before,'after':after})
for path,data in [(rp,reg),(cp,b),(W/'syllabus-engine-phase15/canonical-curriculum-blueprint.json',b)]:path.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
counts={k:sum(len(t['levelSubConceptSets'][k]) for t in topics) for k in levels};out={'status':'RULE_BASED_CANDIDATE_NOT_PUBLISHED','wave35Classified':len(assign),'addedArithmeticIds':newids,'catalogueConcepts':sum(len(t['subConceptRecords']) for t in topics),'depthCounts':counts,'rankStageCounts':rank,'tierCounts':dict(collections.Counter(x['proposedStartingTier'] for x in assign)),'independentReview':False,'officialVerified':False,'limitation':'Rule-based editorial tier suggestions, not demonstrated WBBSE/WBCHSE grade standards. Bengali text, 133 route sequences and full 448 semantic crosswalk remain under review; do not publish as sealed.','assignments':assign};(R/'APEXIA_WAVE36_DEPTH_CANDIDATE.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:v for k,v in out.items() if k!='assignments' and k!='rankStageCounts'},indent=2));print('selected rank stage counts', [x for x in rank if x['rank'] in [2,4,6,11,19,28,37]])
