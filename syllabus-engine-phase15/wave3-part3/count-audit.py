import json,pathlib
R=pathlib.Path('/home/user');b=json.loads((R/'APEXIA_WAVE3P3_WORK/syllabus-engine-phase15/canonical-curriculum-blueprint.json').read_text());topics={t['topicCode']:t for t in b['microTopics']}
def cs(c,end):return {f'SUB_{c}-{i:03}' for i in range(1,end+1)}
fund={}
for c,n in [('MATH_ARITH',27),('GI_REASONING',20),('ENG_LANG',21),('BENG_LANG',22),('GK_STATIC_CA',12),('HIST_INDIA_WB',16),('GEO_INDIA_WB',16),('POLITY_CONST',16),('ECON_PLANNING',15),('SCI_EVS',22),('COMP_IT',13)]:fund|=dict.fromkeys(cs(c,n))
foundation=set(fund)|{'SUB_RURAL_PANCHAYAT-011','SUB_RURAL_PANCHAYAT-012','SUB_TECH_DOMAIN-011','SUB_TECH_DOMAIN-012'};assert len(foundation)==204 and foundation<=topics.keys()
need={r:set(foundation) for r in range(1,51)}
def add(ranks, *clusters):
 for r in ranks:
  for c in clusters:need[r]|=cs(c,12)
P='RURAL_PANCHAYAT';L='LAW_POLICE_CRIME';T='TECH_DOMAIN';C='CDP_PEDAGOGY';H='HEALTH_NURSING_ICDS'
add([1],P,L,T);add([2],P);add([3],P,L);add([4],P,H);add([5,6,7],P)
for r in [5,6,7]:need[r].add('SUB_CDP_PEDAGOGY-012')
add([8],H,C,P);add([9,10],T,P);add([11,12,13,14,15,16],L);add([17],L,T);add([18],L,P);add(list(range(19,27)),C,T);add(list(range(27,34)),P,T);add([34],P,H,T);add([35,36,38,39],H,T);add([37],H,C,P);add([40],H,P,T);add(list(range(41,46)),T);add([46,47,48],L,T);add([49],P,T);add([50],L,P,T)
expected={1:(234,1873),2:(214,1713),3:(226,1809),4:(226,1809),5:(215,1721),6:(215,1721),7:(215,1721),8:(238,1905),9:(224,1793),10:(224,1793),**{r:(216,1729) for r in range(11,17)},17:(226,1809),18:(226,1809),**{r:(226,1809) for r in range(19,27)},**{r:(224,1793) for r in range(27,34)},34:(236,1889),**{r:(226,1809) for r in [35,36,38,39]},37:(238,1905),40:(236,1889),**{r:(214,1713) for r in range(41,46)},**{r:(226,1809) for r in [46,47,48]},49:(224,1793),50:(236,1889)}
rows=[]
for p in b['profiles']:
 rank=p['rank'];prev={m['topicCode'] for m in p['curriculumBlueprintLayer']['mappedCurriculumTopics']};un=prev|need[rank];sub=sum(len(topics[c]['subConceptRecords']) for c in un);direct=sum(len(topics[c]['subConceptRecords']) for c in need[rank]);ex=expected[rank];rows.append({'rank':rank,'requiredTopics':len(need[rank]),'requiredConcepts':direct,'priorExtraTopics':sorted(prev-need[rank]),'actualAdditiveTopics':len(un),'actualAdditiveConcepts':sub,'userExpectedTopics':ex[0],'userExpectedConcepts':ex[1],'matchesRequestedTotals':(len(un),sub)==ex})
out={'foundationTopics':len(foundation),'foundationConcepts':sum(len(topics[c]['subConceptRecords']) for c in foundation),'ranks':rows,'matches':sum(x['matchesRequestedTotals'] for x in rows),'preservePriorMappings':True};(R/'APEXIA_WAVE3_P3_REQUESTED_COUNT_AUDIT.json').write_text(json.dumps(out,indent=2)+'\n');print('foundation',out['foundationTopics'],out['foundationConcepts'],'exact matches',out['matches']);print('discrepancies:');
for x in rows:
 if not x['matchesRequestedTotals']:print(x['rank'],'requested',x['userExpectedTopics'],x['userExpectedConcepts'],'preserving existing',x['actualAdditiveTopics'],x['actualAdditiveConcepts'],'prior extras',len(x['priorExtraTopics']))
