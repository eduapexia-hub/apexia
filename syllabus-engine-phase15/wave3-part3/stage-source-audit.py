import json,pathlib,re,hashlib,collections
R=pathlib.Path('/home/user');W=R/'APEXIA_WAVE3_CONTINUE_WORK';b=json.loads((W/'public/data/syllabus-intelligence-blueprint-v1.json').read_bytes());r=json.loads((W/'syllabus-engine-phase15/lib/syllabus-intelligence/registry.json').read_bytes());profs={p['rank']:p for p in b['profiles']};canonical={x['id']:x for x in r['routes']};cycles=collections.defaultdict(list);stages=collections.defaultdict(list);sources={x['id']:x for x in r['sources']}
for x in r['cycles']:cycles[x['routeId']].append(x)
for x in r['stages']:stages[x['cycleId']].append(x)
categories=['Prelims/Screening','Mains Objective/Descriptive','Computer/Typing Skill Test','PMT/PET','Interview/Demo','Document Verification']
def classify(name):
 s=name.casefold();v=[]
 if any(x in s for x in ['prelim','screening']):v.append(categories[0])
 if any(x in s for x in ['main examination','mains','part ii descriptive']):v.append(categories[1])
 if any(x in s for x in ['computer','typing','skill test']):v.append(categories[2])
 if any(x in s for x in ['physical measurement','physical efficiency','pmt','pet']):v.append(categories[3])
 if any(x in s for x in ['interview','personality','demonstration']):v.append(categories[4])
 if 'document verification' in s:v.append(categories[5])
 return v
portfolios=[]
for rank,p in profs.items():
 raw=p.get('indicativeStages',[]);cats={c:[] for c in categories}
 for stage in raw:
  for c in classify(stage.get('name','')):cats[c].append({'stageId':stage['id'],'label':stage['name'],'evidenceBacked':stage.get('evidenceBacked',False),'officialVerified':False,'status':'PORTFOLIO_LEVEL_HISTORICAL_OR_OWNER_INDICATIVE_ONLY'})
 portfolios.append({'rank':rank,'officialVerified':False,'categories':cats,'uncategorized':[s for s in raw if not classify(s.get('name',''))],'caution':'Empty means unknown, not absent; portfolio-level stages are not automatically atomic route stages.'})
routes=[]
for x in b['ownerScopeRoutes']:
 canonicalLinks=[]
 for cid in x.get('canonicalRouteIds',[]):
  cr=canonical.get(cid)
  if cr is None:canonicalLinks.append({'canonicalRouteId':cid,'status':'DANGLING_REFERENCE_REVIEW_REQUIRED'});continue
  cycleList=[]
  for cy in cycles[cid]:
   relevant=[]
   for st in stages[cy['id']]:
    relevant.append({'stageId':st['id'],'name':st['name'],'categories':classify(st['name']),'sourceId':st.get('sourceId'),'sourceLocation':st.get('sourceLocation'),'sourceTitle':sources.get(st.get('sourceId'),{}).get('title'),'stageStatus':st.get('status'),'officialVerified':False,'caution':'Recorded historic source reference, not verification of current cycle or route applicability.'})
   cycleList.append({'cycleId':cy['id'],'year':cy.get('year'),'cycleStatus':cy.get('status'),'sourceId':cy.get('sourceId'),'stages':relevant})
  canonicalLinks.append({'canonicalRouteId':cid,'name':cr.get('name'),'recordedCycles':cycleList,'status':'LINKED_RECORD_NOT_CURRENT_OFFICIAL_CERTIFICATION'})
 routes.append({'scopeRouteId':x['id'],'name':x['name'],'portfolioRank':x['portfolioRank'],'routeType':x['routeType'],'recordType':x['recordType'],'officialVerified':False,'canonicalLinks':canonicalLinks,'unverifiedPortfolioStageCandidates':portfolios[x['portfolioRank']-1]['categories'],'caution':'Portfolio stage candidates are context only; they are not asserted as stages of this scope route. Eligibility tests are distinct from recruitment; employers and cycles remain separate.'})
counts={'portfolios':len(portfolios),'scopeRoutes':len(routes),'scopeRoutesWithCanonicalLinks':sum(bool(x['canonicalLinks']) for x in routes),'scopeRoutesWithLinkedCycleStages':sum(any(c['stages'] for l in x['canonicalLinks'] for c in l.get('recordedCycles',[])) for x in routes),'scopeRoutesOfficialVerified':sum(x['officialVerified'] for x in routes)};assert counts['portfolios']==50 and counts['scopeRoutes']==133
out={'status':'PARTIAL_SOURCE_LINKED_STAGE_AUDIT_UNVERIFIED','scope':'Read-only provenance from recorded canonical route/cycle/stage links. No new official verification and no inferred recruitment stages.','bundleSha256':hashlib.sha256((W/'public/data/syllabus-intelligence-blueprint-v1.json').read_bytes()).hexdigest(),'counts':counts,'portfolioStageMatrix':portfolios,'scopeRouteMatrix':routes};(R/'APEXIA_WAVE3_ALL50_STAGE_AND_ROUTE_MATRIX.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n');print(json.dumps(counts,indent=2))
