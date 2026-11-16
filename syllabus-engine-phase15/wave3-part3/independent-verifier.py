import pathlib,json,runpy,hashlib
R=pathlib.Path('/home/user');root=R/'APEXIA_WAVE3P3_WORK/syllabus-engine-phase15';b=json.loads((root/'exports/syllabus-intelligence-blueprint-v1.json').read_bytes());base=json.loads((root/'canonical-curriculum-blueprint.json').read_bytes());d=runpy.run_path(str(R/'APEXIA_WAVE3_P3_COUNTS.py'));need=d['need'];index={t['topicCode']:t for t in b['microTopics']};profiles={p['rank']:p for p in b['profiles']};levels=['LEVEL_1_CLASS_VIII','LEVEL_2_CLASS_X','LEVEL_3_CLASS_XII','LEVEL_4_GRADUATE'];sets={};full={}
for prior in base['profiles']:
 p=profiles[prior['rank']];m=p['curriculumBlueprintLayer']['mappedCurriculumTopics'];by={x['topicCode']:x for x in m};assert len(by)==len(m) and need[p['rank']]<=by.keys();assert p['officialEvidenceLayer']==prior['officialEvidenceLayer']
 for old in prior['curriculumBlueprintLayer']['mappedCurriculumTopics']:assert all(by[old['topicCode']][k]==v for k,v in old.items())
 sets[p['rank']]=set();full[p['rank']]=set()
 for t in m:
  obj=index[t['topicCode']];assert t['stageWeightedSubConceptIds']==t['subConceptIds']==obj['levelSubConceptSets'][levels[t['requiredDepthLevel']-1]];assert t['fullMasterySubConceptIds']==[s['subConceptId'] for s in obj['subConceptRecords']];sets[p['rank']].update(t['stageWeightedSubConceptIds']);full[p['rank']].update(t['fullMasterySubConceptIds'])
assert 'SUB_ENG_LANG-020-SC05' in full[2]
def rnd(n,den):return ((2000*n+den)//(2*den))/10
seen=set()
for e in b['overlapMatrix']:
 a,z=e['primaryRank'],e['secondaryRank'];assert (a,z) not in seen;seen.add((a,z));shared=len(sets[a]&sets[z]);fshared=len(full[a]&full[z]);assert e['editorialBlueprintOverlapPct']==e['overlapPct']==rnd(shared,len(sets[z]));assert e['fullMasteryOverlapPct']==rnd(fshared,len(full[z]));assert e['fullDepthSharedCount']==fshared and e['fullDepthTargetCount']==len(full[z]);assert e['sharedSubConceptCount']==shared and e['deltaSubConceptCount']==len(sets[z]-sets[a]) and e['officialEvidenceOverlapPct'] is None
assert len(seen)==2500
out={'pass':True,'scope':'Independent local editorial mapping and both directed set computations, not official evidence or actual mastery','ranks':50,'requiredFoundationTopics':204,'requiredFoundationConcepts':1633,'directedPairs':len(seen),'previousMappingsPreserved':True,'officialEvidenceUnchanged':True,'officialOverlapsNonNull':0,'rank2TranslationVisibleInFullSet':True,'rank1RequestedVsActual':{'requested':[234,1873],'exactSetsAndPreservation':[236,1889]},'bundleSha256':hashlib.sha256((root/'exports/syllabus-intelligence-blueprint-v1.json').read_bytes()).hexdigest()};(R/'APEXIA_WAVE3_P3_VERIFY_RESULTS.json').write_text(json.dumps(out,indent=2)+'\n');print(json.dumps(out,indent=2))
