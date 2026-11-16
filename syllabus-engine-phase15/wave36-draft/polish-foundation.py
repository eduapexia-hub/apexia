import json,pathlib,copy,re
R=pathlib.Path('/home/user');W=R/'APEXIA_WAVE36_WORK';rp=W/'syllabus-engine-phase15/lib/syllabus-intelligence/registry.json';cp=W/'syllabus-engine-phase15/lib/syllabus-intelligence/canonical-curriculum-blueprint.json';r=json.loads(rp.read_text());b=json.loads(cp.read_text());topics=r['ownerEditorialCurriculum']['topics'];idx={s['subConceptId']:(t,i,s) for t in topics for i,s in enumerate(t['subConceptRecords'])}
# Targeted editorial rewrites, not an independent textbook-grade certification.
fix={
'SUB_MATH_ARITH-010-SC09':('Compound Interest: principal, amount and compounding intervals','চক্রবৃদ্ধি সুদ: আসল, মিশ্রধন ও সুদ গণনার নির্দিষ্ট সময়কাল'),
'SUB_MATH_ARITH-011-SC09':('Time and Work: individual work rates and combined completion time','সময় ও কাজ: একক কাজের হার এবং যৌথভাবে কাজ শেষ করার সময়'),
'SUB_MATH_ARITH-012-SC09':('Pipes and Cisterns: filling and emptying rates and net filling time','নল ও চৌবাচ্চা: জল ভর্তি ও খালি হওয়ার হার এবং চৌবাচ্চা পূরণের মোট সময়'),
'SUB_MATH_ARITH-013-SC09':('Time Speed and Distance: the relationship between speed, distance and travel time','সময়, গতিবেগ ও দূরত্ব: গতি, দূরত্ব ও যাত্রার সময়ের পারস্পরিক সম্পর্ক'),
'SUB_MATH_ARITH-014-SC09':('Problems on Trains: passing a person, platform or another train','ট্রেন সংক্রান্ত সমস্যা: ব্যক্তি, প্ল্যাটফর্ম বা অন্য ট্রেন অতিক্রমের সময়'),
'SUB_MATH_ARITH-015-SC09':('Boats and Streams: upstream and downstream speeds and travel time','নৌকা ও স্রোত: অনুকূল ও প্রতিকূল স্রোতে গতি এবং যাত্রার সময়'),
'SUB_MATH_ARITH-019-SC09':('Problems on Ages: translating present, past and future age relationships into equations','বয়স সংক্রান্ত সমস্যা: বর্তমান, অতীত ও ভবিষ্যৎ বয়সের সম্পর্ক থেকে সমীকরণ গঠন'),
'SUB_MATH_ARITH-023-SC12':('Circles: radius, diameter, circumference and area','বৃত্ত: ব্যাসার্ধ, ব্যাস, পরিধি ও ক্ষেত্রফল'),
'SUB_MATH_ARITH-024-SC09':('Trigonometry: sine, cosine and tangent in right-angled triangles','ত্রিকোণমিতি: সমকোণী ত্রিভুজে সাইন, কোসাইন ও ট্যানজেন্ট'),
'SUB_MATH_ARITH-025-SC09':('Data Interpretation: read tables and charts and compare numerical information','তথ্য বিশ্লেষণ: সারণি ও লেখচিত্র থেকে সংখ্যাগত তথ্য পাঠ ও তুলনা'),
'SUB_MATH_ARITH-025-SC10':('Bar Graphs: read scales, compare bars and calculate differences','স্তম্ভলেখ: স্কেল পাঠ, স্তম্ভের তুলনা ও পার্থক্য নির্ণয়'),
'SUB_MATH_ARITH-025-SC11':('Pie Graphs: interpret sectors as fractions or percentages of a whole','বৃত্তলেখ: বৃত্তখণ্ডকে সমগ্রের ভগ্নাংশ বা শতাংশ হিসেবে ব্যাখ্যা'),
'SUB_GI_REASONING-002-SC09':('Odd One Out: identify the item that does not share the common rule','বেমানানটি নির্বাচন: সাধারণ নিয়মের সঙ্গে মেলে না এমন উপাদান শনাক্ত'),
'SUB_GI_REASONING-003-SC09':('Number Series: identify the rule and determine the missing or next number','সংখ্যার ধারা: নিয়ম শনাক্ত করে অনুপস্থিত বা পরবর্তী সংখ্যা নির্ণয়'),
'SUB_GI_REASONING-004-SC09':('Letter Series: identify alphabetical patterns and missing letters','বর্ণের ধারা: বর্ণমালার ক্রমের নিয়ম এবং অনুপস্থিত বর্ণ নির্ণয়'),
'SUB_GI_REASONING-005-SC09':('Coding Decoding: infer and apply symbol, letter or number substitution rules','কোডিং ও ডিকোডিং: প্রতীক, বর্ণ বা সংখ্যার প্রতিস্থাপনের নিয়ম নির্ণয় ও প্রয়োগ'),
'SUB_GI_REASONING-006-SC09':('Blood Relations: infer family relationships from given statements','রক্তের সম্পর্ক: প্রদত্ত বিবৃতি থেকে পারিবারিক সম্পর্ক নির্ণয়'),
'SUB_GI_REASONING-008-SC09':('Ranking: determine positions and counts from either end of an ordered group','ক্রম নির্ণয়: সাজানো সারির উভয় দিক থেকে অবস্থান ও সংখ্যা নির্ধারণ'),
'SUB_GI_REASONING-010-SC09':('Syllogism: test whether conclusions necessarily follow from given statements','ন্যায়বাক্য বা সিলোজিজম: প্রদত্ত বিবৃতি থেকে সিদ্ধান্ত অবশ্যই অনুসরণ করে কি না যাচাই'),
'SUB_GI_REASONING-011-SC09':('Venn Diagrams: represent subsets, overlapping sets and disjoint sets','ভেন চিত্র: উপসেট, পরস্পরছেদী ও বিচ্ছিন্ন সেটের চিত্রায়ন'),
'SUB_GI_REASONING-012-SC09':('Clocks: read clock faces and determine angles between the hands','ঘড়ি: সময় পাঠ ও কাঁটার মধ্যবর্তী কোণ নির্ণয়'),
'SUB_GI_REASONING-013-SC09':('Calendar: calculate weekdays using leap years and elapsed days','ক্যালেন্ডার: লিপ ইয়ার ও অতিবাহিত দিনের সাহায্যে বার নির্ণয়'),
'SUB_GI_REASONING-014-SC09':('Mirror Image: identify lateral reversal in reflected figures','দর্পণ প্রতিবিম্ব: প্রতিবিম্বিত চিত্রে ডান-বাম উলট নির্ণয়'),
'SUB_GI_REASONING-015-SC09':('Water Image: identify vertical reversal in water-reflected figures','জল প্রতিবিম্ব: জলে প্রতিফলিত চিত্রে উপর-নিচ উলট নির্ণয়'),
'SUB_GI_REASONING-016-SC09':('Paper Folding: infer the resulting shape after sequential folds','কাগজ ভাঁজ: ধারাবাহিক ভাঁজের পর প্রাপ্ত আকৃতি নির্ণয়'),
'SUB_GI_REASONING-016-SC10':('Paper Cutting: infer the pattern after folded paper is cut and unfolded','কাগজ কাটা: ভাঁজ করা কাগজ কেটে খুললে যে নকশা হয় তা নির্ণয়'),
'SUB_GI_REASONING-017-SC13':('Figure Counting: count specified shapes within a composite figure without duplication','চিত্র গণনা: যৌগিক চিত্রে নির্দিষ্ট আকৃতি পুনরাবৃত্তি ছাড়া গণনা'),
'SUB_ENG_LANG-001-SC09':('Noun: identify nouns and their functions in sentences','বিশেষ্য: বাক্যে বিশেষ্য পদ ও তার ভূমিকা শনাক্ত'),
'SUB_ENG_LANG-001-SC10':('Adverb: identify words modifying verbs, adjectives or other adverbs','ক্রিয়াবিশেষণ: ক্রিয়া, বিশেষণ বা অন্য ক্রিয়াবিশেষণকে বিশেষিত করে এমন পদ শনাক্ত'),
'SUB_ENG_LANG-001-SC11':('Conjunction: connect words, phrases or clauses appropriately','সংযোজক অব্যয়: শব্দ, পদগুচ্ছ বা উপবাক্য যথাযথভাবে সংযুক্ত করা'),
'SUB_ENG_LANG-005-SC09':('Articles: select a, an or the according to grammatical context','আর্টিকল: ব্যাকরণগত প্রসঙ্গ অনুযায়ী a, an বা the নির্বাচন'),
'SUB_ENG_LANG-007-SC09':('Subject Verb Agreement: choose a verb matching the subject in number and person','কর্তা ও ক্রিয়ার সঙ্গতি: কর্তার বচন ও পুরুষ অনুযায়ী ক্রিয়া নির্বাচন'),
'SUB_ENG_LANG-008-SC12':('Error Spotting: identify grammatical errors in a sentence','ভুল শনাক্তকরণ: বাক্যের ব্যাকরণগত ভুল চিহ্নিত করা'),
'SUB_ENG_LANG-010-SC09':('One Word Substitution: choose one word expressing the meaning of a phrase','এক কথায় প্রকাশ: বাক্যাংশের অর্থ প্রকাশ করে এমন একটি শব্দ নির্বাচন'),
'SUB_ENG_LANG-014-SC09':('Sentence Rearrangement: arrange sentences using reference and logical sequence','বাক্য পুনর্বিন্যাস: নির্দেশক শব্দ ও যুক্তিসংগত ক্রম ব্যবহার করে বাক্য সাজানো'),
'SUB_ENG_LANG-015-SC11':('Reading Comprehension: identify main ideas, explicit details and justified inferences','পাঠবোধ: মূল ভাব, সরাসরি তথ্য ও যুক্তিসঙ্গত অনুমান শনাক্ত')}
for id,(en,bn) in fix.items():
 t,i,z=idx[id];z['en']=en;z['bn']=bn;t['subConcepts']['en'][i]=en;t['subConcepts']['bn'][i]=bn
b['microTopics']=copy.deepcopy(topics)
for path,data in [(rp,r),(cp,b),(W/'syllabus-engine-phase15/canonical-curriculum-blueprint.json',b)]:path.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
meta=[z['subConceptId'] for t in topics for z in t['subConceptRecords'] if re.search(r'overview|machine-assisted|checklist|\blabel\b',z['en']+' '+z['bn'],re.I)]
out={'status':'PARTIAL_EDITORIAL_REWRITE_NOT_PUBLISHED','recordsRewritten':len(fix),'metaWordMatchesRemaining':len(meta),'remainingIds':meta,'independentReview':False,'officialVerified':False,'scope':'Targeted human-authored-style editorial revisions; not independently reviewed or certified textbook standard.'};(R/'APEXIA_WAVE36_POLISH_PROGRESS.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:v for k,v in out.items() if k!='remainingIds'},indent=2))
