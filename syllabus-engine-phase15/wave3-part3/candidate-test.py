import pathlib,json,hashlib,runpy
R=pathlib.Path('/home/user');W=R/'APEXIA_WAVE3P3_WORK';b=json.loads((W/'public/data/syllabus-intelligence-blueprint-v1.json').read_bytes());prior=json.loads((W/'syllabus-engine-phase15/canonical-curriculum-blueprint.json').read_bytes());d=runpy.run_path(str(R/'APEXIA_WAVE3_P3_COUNTS.py'));need=d['need'];tests=[]
def test(n,fn):
 try: assert fn();tests.append({'name':n,'pass':True})
 except Exception as e:tests.append({'name':n,'pass':False,'error':str(e)})
topics={t['topicCode']:t for t in b['microTopics']};ps={p['rank']:p for p in b['profiles']};
test('260 unique topics and 2081 bilingual concepts in 16 clusters',lambda:len(topics)==260 and len(b['subjectClusters'])==16 and sum(len(t['subConceptRecords']) for t in topics.values())==2081 and all(s['en'] and s['bn'] for t in topics.values() for s in t['subConceptRecords']))
test('50 ranked profiles and 204 topic foundation',lambda:set(ps)==set(range(1,51)) and all(len(need[r])>=204 and need[r]<={x['topicCode'] for x in p['curriculumBlueprintLayer']['mappedCurriculumTopics']} for r,p in ps.items()))
test('domain additions for all 50 exact required sets',lambda:all(need[r]<={x['topicCode'] for x in p['curriculumBlueprintLayer']['mappedCurriculumTopics']} for r,p in ps.items()))
test('old assigned fields preserved',lambda:all(all(all(next(y for y in ps[p['rank']]['curriculumBlueprintLayer']['mappedCurriculumTopics'] if y['topicCode']==x['topicCode'])[k]==v for k,v in x.items()) for x in p['curriculumBlueprintLayer']['mappedCurriculumTopics']) for p in prior['profiles']))
test('stage and full-depth arrays complete',lambda:all(m['stageWeightedSubConceptIds']==m['subConceptIds'] and m['fullMasterySubConceptIds']==[x['subConceptId'] for x in topics[m['topicCode']]['subConceptRecords']] for p in ps.values() for m in p['curriculumBlueprintLayer']['mappedCurriculumTopics']))
test('Clerkship translation in complete-depth set',lambda:'SUB_ENG_LANG-020-SC05' in next(m for m in ps[2]['curriculumBlueprintLayer']['mappedCurriculumTopics'] if m['topicCode']=='SUB_ENG_LANG-020')['fullMasterySubConceptIds'])
test('all 2500 directed overlaps independently verified',lambda:json.loads((R/'APEXIA_WAVE3_P3_VERIFY_RESULTS.json').read_text())['pass'])
test('official evidence untouched and official overlap null',lambda:all(ps[p['rank']]['officialEvidenceLayer']==p['officialEvidenceLayer'] for p in prior['profiles']) and all(e['officialEvidenceOverlapPct'] is None for e in b['overlapMatrix']))
test('index and 260 HTML paths tested',lambda:json.loads((R/'APEXIA_WAVE3_P3_LOCAL_ROUTE_TEST.json').read_text())['pass'] and json.loads((R/'APEXIA_WAVE3_P3_BUILD_PROOF.json').read_text())['topicRoutePairs']==260)
test('preservation overlay matches all 243 artifacts',lambda:json.loads((R/'APEXIA_WAVE3_P3_BUILD_PROOF.json').read_text())['preservedArtifacts']==243 and json.loads((R/'APEXIA_WAVE3_P3_BUILD_PROOF.json').read_text())['preservedAssetMismatches']==0)
out={'scope':'Wave 3 candidate-specific structural checks, not educational, official or source-parity certification','passed':sum(t['pass'] for t in tests),'total':len(tests),'checks':tests};(R/'APEXIA_WAVE3_P3_CANDIDATE_TEST.json').write_text(json.dumps(out,indent=2)+'\n');print(json.dumps(out,indent=2));assert out['passed']==out['total']==10
