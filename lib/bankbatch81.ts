// Apexia Step 108 — Content Batch 82: train-platform combos / blood-relation chain / articles advanced / WB folk art Patachitra / Chola empire / Right to Equality scenarios / human heart / Olympics India medals / memory techniques / exam-day cyber checklists / FEMA-forex basics / Atin / Kedarnath Singh. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch81Questions: BankQ[] = [
// ── Train-Platform Combos ──
Q("A 180 m train at 54 km/h crosses a 270 m platform in:", ["30 s", "25 s", "20 s", "35 s"], 0, "450 m at 15 m/s.", "Maths", "Train Platform Combos", 2),
Q("Train crosses a pole in 9 s and a 180 m platform in 24 s. Train length:", ["108 m", "120 m", "90 m", "150 m"], 0, "Speed = 180/(24−9) = 12 m/s; length = 108 m.", "Maths", "Train Platform Combos", 3),
Q("Two trains 120 m and 180 m run opposite at 40 and 50 km/h. Cross time:", ["12 s", "10 s", "15 s", "8 s"], 0, "300 m at 25 m/s.", "Maths", "Train Platform Combos", 3),
Q("A train at 72 km/h crosses a man walking same direction at 4 km/h... man ignored length; train 200 m crosses him in:", ["10.5 s approx (200/18.9)", "10 s (rel 68 km/h = 18.9 m/s → 10.58)", "9 s", "12 s"], 1, "Relative speed subtract same direction.", "Maths", "Train Platform Combos", 3),
Q("Train A speed 60, B speed 40 same direction, A 100 m behind catches B front in (gap+lens ignore B length point):", ["3/2 impossible >1 flag", "10 s", "18 s", "36 s"], 2, "Relative 20 km/h = 5.56 m/s.", "Maths", "Train Platform Combos", 3),
Q("Express takes 1 s to pass each km stone... it passes 61 stones in 1 minute starting count at first stone — speed:", ["60 km/h (60 intervals in 60 s)", "61 km/h count", "60 same one boy", "59"], 0, "61 stones = 60 gaps.", "Maths", "Train Platform Combos", 3),
Q("Train halts: runs 45 km/h but stops make average 36 km/h. Stoppage per hour:", ["60", "9 min run way", "12 min (9 km short ÷ 45 = 12 min)", "15 min"], 2, "Distance lost method.", "Maths", "Train Platform Combos", 3),
Q("Rahul in train sees 30 poles/min, poles 60 m apart. Train speed:", ["108 km/h (30×60=1800 m/min=30 m/s)", "90 km/h", "108", "72"], 0, "Pole frequency speed trick.", "Maths", "Train Platform Combos", 3),

// ── Blood Relation Chains ──
Q("A's father is B's son. C is B's father. A is C's:", ["Grandson", "Great-grandson", "Nephew", "Cousin"], 1, "C to B is one generation, B to his son is the second, and that son to A is the third, so A is C's great-grandson.", "Reasoning (বুদ্ধিমত্তা)", "Relation Chains", 3),
Q("My son's wife's brother is my:", ["Son-in-law's brother (no blood term: brother-in-law extended)", "Nephew blood", "East", "Son"], 0, "Relation by marriage chain.", "Reasoning (বুদ্ধিমত্তা)", "Relation Chains", 2),
Q("Woman: 'He is the only son of my mother.' (speaker is daughter) He is her:", ["Brother", "Himself male", "HEART", "Step-sister"], 0, "Mother's only son = brother (she is daughter).", "Reasoning (বুদ্ধিমত্তা)", "Relation Chains", 2),
Q("'भतीजा' in Hindi is:", ["Brother's son", "Sister's son भांजा pair", "MOM", "Top-bottom water rule"], 0, "Bhatija vs bhanja classic.", "Reasoning (বুদ্ধিমত্তা)", "Relation Chains", 1),
Q("Bengali 'মামা' vs 'কাকা': mama is:", ["Mother's brother", "Father's elder brother জেঠা pair", "3 km", "Same"], 0, "Kaka father's younger brother.", "Reasoning (বুদ্ধিমত্তা)", "Relation Chains", 1),
Q("A introduces B: 'She is my father's wife's daughter.' If father's wife is not A's mother (step), B is A's:", ["Step-sister", "Real sister assume mother", "3 km", "Daughter/son-in-law (child-in-law)"], 0, "Wording decides step relation.", "Reasoning (বুদ্ধিমত্তা)", "Relation Chains", 3),
Q("Family tree: P couple Q; children R, S; R marries T. T is P's:", ["Daughter/son-in-law (child-in-law)", "Own child blood", "COMRADE", "HEART (all letters inside)"], 0, "In-law link.", "Reasoning (বুদ্ধিমত্তা)", "Relation Chains", 2),
Q("Generation puzzle: 3 generations, 2 fathers & 2 sons travelling — minimum persons (grandfather-father-son):", ["3", "4 counted roles double", "MENTOR needs O absent", "Step-sister"], 0, "Roles overlap trick.", "Reasoning (বুদ্ধিমত্তা)", "Relation Chains", 2),

// ── Articles Advanced ──
Q("___ Ganga is sacred; use article:", ["The", "A one of many rivers", "The (rivers take the)", "An"], 2, "The Ganga, the Himalayas rule.", "English", "Articles Advanced", 1),
Q("He is ___ honest man.", ["an (silent h)", "a hour rule pair", "an", "Zero article"], 0, "Honest starts vowel sound.", "English", "Articles Advanced", 1),
Q("___ sun rises in ___ east.", ["The / the", "A / an new sun daily", "The/the", "Who was written poem agent"], 0, "Unique things & directions take the.", "English", "Articles Advanced", 1),
Q("She plays ___ tabla & studies at ___ university (a university):", ["the / a (yoo sound consonant)", "an university spoken exam", "the/a", "asked if"], 0, "Play the instrument; a university (consonant sound).", "English", "Articles Advanced", 2),
Q("No article: '___ man is mortal' generic:", ["Man is mortal (zero article generic)", "The man all", "Man", "and (both...and)"], 0, "Generic mankind sense.", "English", "Articles Advanced", 2),
Q("___ Mount Everest & ___ Lake Chilika articles:", ["He says fine picture is order", "No article / no article", "The/the mountains plural range", "None"], 1, "The Himalayas (range) but Mount Everest bare.", "English", "Articles Advanced", 3),
Q("'He is in ___ hospital' British (as patient) vs American:", ["In hospital (BrE patient, zero article)", "In the hospital BrE visitor", "Passive", "The man all"], 0, "Purpose-visit zero article (school, jail, bed).", "English", "Articles Advanced", 3),
Q("___ French (people) vs ___ French (language):", ["The French people; French language zero article", "A French language person", "The/zero", "an (silent h)"], 0, "Nationality people take the; language none.", "English", "Articles Advanced", 3),

// ── Patachitra & Folk Art WB ──
Q("Patachitra painters (patuas) of Naya village, Pingla are in district:", ["Paschim Medinipur", "Only Raghurajpur Odisha twin fame", "Pingla Medinipur", "Albert Hall"], 0, "Patachitra gram mela.", "West Bengal GK", "Folk Art WB", 2),
Q("Patuas traditionally sing while:", ["Unscrolling the painted scroll (pater gaan)", "Only selling frames silent", "Scroll singing", "Only Tata takeover claim"], 0, "Story + song + scroll triple art.", "West Bengal GK", "Folk Art WB", 2),
Q("Chitrakar community's famous woman patua who reached global stage:", ["Swarn Chitrakar (Pingla)", "Only male guild ever", "Dokra centres", "Only oil canvas"], 1, "Pingla women patuas' rise.", "West Bengal GK", "Folk Art WB", 3),
Q("Dokra metal craft (lost-wax) clusters in WB:", ["Bikna (Bankura) & Dariyapur", "Only brass Howrah factory", "Dokra centres", "Hemant Kumar"], 3, "Tribal metal casting 4000-year line.", "West Bengal GK", "Folk Art WB", 2),
Q("Bengal's terracotta horse of Panchmura symbol of:", ["Bankura (Manasa & village shrines, now GI)", "Only race trophy sport", "Bankura horse", "Only Tata takeover claim"], 3, "Long-neck stylised horse.", "West Bengal GK", "Folk Art WB", 1),
Q("Chhau masks made at:", ["Charida village, Purulia", "Only Kolkata Kumartuli clay same", "Only Assam", "Albert Hall"], 3, "Gambhir Singh Mura tradition.", "West Bengal GK", "Folk Art WB", 1),
Q("Alpana folk painting drawn with:", ["Rice paste (chaaler guri) on floor/courtyard", "Only oil canvas", "Wholesale book printing", "Only Tolly studio canteen"], 3, "Women's ritual art (Santiniketan Alpan style).", "West Bengal GK", "Folk Art WB", 2),
Q("Wooden painted owl & dolls of Natungram (Bardhaman) belong to:", ["Owl dolls (Lakshmi's bahon) wooden craft", "Only plastic China import bazaar", "Natungram owl", "Cultural circuit"], 3, "GI craft family.", "West Bengal GK", "Folk Art WB", 3),

// ── Chola Empire ──
Q("Chola imperial rise (10th c.) under:", ["Vijayalaya & Aditya, peak Rajaraja I", "Only Pallava clerks", "Only Lanka win father", "Gold dinars"], 0, "Thanjavur capital.", "History (ভারতের ইতিহাস)", "Chola Empire", 1),
Q("Brihadishvara (Rajarajeshwara) temple Thanjavur built by:", ["Rajaraja I (1010)", "Only Rajendra Gangaikonda", "Proto-Bengali", "Only Chinese Hiuen inbound reverse"], 3, "Vimana 66m UNESCO.", "History (ভারতের ইতিহাস)", "Chola Empire", 1),
Q("Rajendra Chola's title 'Gangaikondachola' after:", ["Northern campaign reaching Ganga & SE Asia Srivijaya naval raid", "Only Lanka win father", "Ganga campaign", "Only Chinese Hiuen inbound reverse"], 3, "Gangaikonda Cholapuram new capital.", "History (ভারতের ইতিহাস)", "Chola Empire", 2),
Q("Chola village self-government (Uttaramerur inscriptions) shows:", ["Sabha/Ur assemblies with kudavolai (pot-ballot) election", "Only king direct all", "Only Maldives tax", "Only temple gold guess"], 3, "Parantaka I era rules.", "History (ভারতের ইতিহাস)", "Chola Empire", 2),
Q("Chola bronze sculpture peak icon:", ["Nataraja (Shiva cosmic dance, Chidambaram)", "Only stone Buddha Sarnath", "Fa-Hien account", "Only marble Agra Mughal"], 3, "Lost-wax bronzes world-famed.", "History (ভারতের ইতিহাস)", "Chola Empire", 1),
Q("Cholas' overseas trade guilds (Ainnurruvar) reached:", ["SE Asia & China (Kedah, Canton links)", "Only Arabia camels west", "SE Asia trade", "Sri Lanka"], 1, "Nagapattinam port & Chudamani vihara (Srivijaya).", "History (ভারতের ইতিহাস)", "Chola Empire", 3),
Q("Chola navy conquered:", ["Northern Sri Lanka (Anuradhapura fall)", "Only Maldives tax", "Only Chinese Hiuen inbound reverse", "Rajaraja I (1010)"], 3, "Rajendra completed island rule.", "History (ভারতের ইতিহাস)", "Chola Empire", 2),
Q("Chola land survey & revenue (puravuvari department) based on:", ["Detailed land measurement & classification", "Only temple gold guess", "Land survey", "Vakataka (Gupta-age Deccan allies)"], 1, "Rajaraja's survey 1000 CE.", "History (ভারতের ইতিহাস)", "Chola Empire", 3),

// ── Right to Equality Scenarios ──
Q("A government job ad says 'only men may apply' for office clerk post — test under:", ["Art 14-16 (sex discrimination; special provisions 15(3) differ)", "Only Art 19 profession", "Only govt schools act text", "Only struck 2019 stay"], 3, "Air India v Nergesh Meerza crew rules scrutiny.", "Polity (সংবিধান)", "Equality Scenarios", 3),
Q("Art 15(4) enables state to make:", ["Special provisions for SEBC/SC/ST advancement", "Only general merit ban reservation", "15(4)", "SC-ST promotion"], 3, "First Amendment after Champakam (1951).", "Polity (সংবিধান)", "Equality Scenarios", 2),
Q("Creamy layer exclusion in OBC reservation from:", ["Indra Sawhney (1992) 27% OBC, 50% cap", "Only Mandal report govt", "Both same office Delhi", "Only teachers staff room"], 3, "No reservation in promotions for OBC (SC/ST differs).", "Polity (সংবিধান)", "Equality Scenarios", 2),
Q("Art 17 abolishes:", ["Untouchability (practice punishable)", "Only titles 18 neighbour", "Banned", "Water-sanitation"], 3, "Protection of Civil Rights Act.", "Polity (সংবিধান)", "Equality Scenarios", 1),
Q("EWS 10% reservation (103rd) upheld in:", ["Janhit Abhiyan (2022) 3-2 verdict", "Only struck 2019 stay", "Janhit 2022", "75% parents"], 3, "Income 8 lakh criterion debate.", "Polity (সংবিধান)", "Equality Scenarios", 3),
Q("Art 16(4A/4B) promotion reservation & carry-forward relates:", ["SC/ST promotion reservation (77th/81st amendments)", "Only OBC direct", "SC-ST promotion", "19-22 freedoms"], 3, "Nagaraj conditions (2006).", "Polity (সংবিধান)", "Equality Scenarios", 3),
Q("Triple talaq judgment (Shayara Bano 2017) used Art 14 test:", ["Manifest arbitrariness to strike practice (3-2, set aside)", "Only personal law immune claim denied", "Shayara Bano", "Untouchability (practice punishable)"], 3, "2019 Act criminalised.", "Polity (সংবিধান)", "Equality Scenarios", 3),
Q("Equality code Articles range:", ["No expulsion", "19-22 freedoms", "14-18", "Local taxes"], 3, "18 abolishes titles.", "Polity (সংবিধান)", "Equality Scenarios", 1),

// ── Human Heart & Circulation ──
Q("Heart's natural pacemaker:", ["Only contraction muscle", "Only brain stem outside", "SA node", "Covering"], 3, "Right atrium impulse.", "Science (বিজ্ঞান)", "Human Heart", 1),
Q("Blood vessel carrying oxygenated blood from lungs to heart:", ["Pulmonary vein (exception artery rule)", "Pulmonary artery lungs to", "Xylem", "20% home"], 3, "Vein can carry O2 blood.", "Science (বিজ্ঞান)", "Human Heart", 2),
Q("Valve between left atrium & ventricle:", ["Mitral (bicuspid)", "Tricuspid right pair", "20% home", "Only brain stem outside"], 3, "Right is tricuspid.", "Science (বিজ্ঞান)", "Human Heart", 2),
Q("Normal adult resting heart rate range:", ["72/min avg (60-100 range)", "120 exercise rest confusion", "72 avg", "Only spores fern"], 3, "Athletes lower resting.", "Science (বিজ্ঞান)", "Human Heart", 1),
Q("ECG records:", ["Electrical activity of heart", "Only sound valve stetho", "ECG", "Double"], 3, "P-QRS-T waves.", "Science (বিজ্ঞান)", "Human Heart", 2),
Q("Double circulation means blood passes heart twice via:", ["Pulmonary + systemic circuits", "Only fish single", "Double", "Mitral (bicuspid)"], 3, "4-chamber separation.", "Science (বিজ্ঞান)", "Human Heart", 2),
Q("Coronary arteries supply:", ["Heart muscle itself (blockage → heart attack)", "Only lungs pulmonary", "Pulmonary artery lungs to", "Double fert"], 3, "Angioplasty stent opens.", "Science (বিজ্ঞান)", "Human Heart", 2),
Q("RBC life span & graveyard (spleen):", ["Covering", "Only 12 days platelet 10 confusion", "120 days", "Only food store parenchyma"], 3, "Made in bone marrow.", "Science (বিজ্ঞান)", "Human Heart", 1),

// ── Olympic India ──
Q("India's first Olympic hockey gold (1928 Amsterdam) captain legend:", ["Jaipal Singh Munda (Dhyan Chand star)", "Only British team India claim", "Jaipal-Dhyan", "'Kabaddi' cant (one breath rule core)"], 3, "8 hockey golds total (1928-1980).", "General Knowledge", "Olympic India", 2),
Q("First Indian individual Olympic medal (independent India, 1952):", ["K.D. Jadhav wrestling bronze, Helsinki", "Leander tennis 1996 later line", "Grandmaster", "Only cricket blind"], 3, "Norman Pritchard 1900 earlier colonial debate.", "General Knowledge", "Olympic India", 3),
Q("Abhinav Bindra Beijing 2008 gold in:", ["10m air rifle (India's first individual gold)", "Gilli-danda", "Bindra rifle", "Only British team India claim"], 3, "Tone of Indian shooting rise.", "General Knowledge", "Olympic India", 1),
Q("PV Sindhu's Olympic feats:", ["Silver Rio 2016 + bronze Tokyo 2020 (2 medals, badminton)", "Only Worlds gold 2019", "Sindhu two", "Only Neeraj silver javelin repeat"], 3, "First Indian woman 2 Olympic medals (Manu joined 2024).", "General Knowledge", "Olympic India", 2),
Q("Paris 2024 India tally: 6 medals star double bronze:", ["Manu Bhaker (10m air pistol + mixed team)", "Only Neeraj silver javelin repeat", "Manu double", "Jaipal-Dhyan"], 3, "First Indian twin medals one Games (post-independence).", "General Knowledge", "Olympic India", 3),
Q("Indian men's hockey Paris 2024:", ["Bronze (back-to-back Tokyo-Paris)", "Only 8th league", "Alternate", "Only nationals school"], 3, "Harmanpreet Singh captain, Sreejesh farewell.", "General Knowledge", "Olympic India", 2),
Q("Milkha Singh Rome 1960 400m placed:", ["4th (photo finish heartbreak 45.6 NR)", "Gold claim poster", "4th", "Alternate"], 3, "'Flying Sikh' (Pakistan race honour).", "General Knowledge", "Olympic India", 2),
Q("India's Olympic contingent sports science body IOA president (2022-):", ["PT Usha (first woman IOA president)", "Only BCCI cricket", "Double gold (men & women teams)", "111 medals (29 gold)"], 0, "Athletes' commission era.", "General Knowledge", "Olympic India", 3),

// ── Memory Techniques ──
Q("Memory palace (method of loci) works by:", ["Placing items along a familiar route/house", "Only cramming loud", "Loci", "Only memory loud"], 3, "Ancient orator trick.", "Pedagogy (शिक्षाशास्त्र)", "Memory Techniques", 2),
Q("Chunking helps because short-term memory holds about:", ["7±2 chunks (Miller)", "Only 2 phone digits", "7±2", "Interleaving"], 3, "Group digits 98-765-432-10.", "Pedagogy (शिक्षাশাস্ত্র)", "Memory Techniques", 3),
Q("Mnemonic 'VIBGYOR' uses:", ["Acrostic first letters", "Only rhyme song", "First 24 hours (revise next day)", "24h drop"], 3, "Make own Bengali mnemonics too.", "Pedagogy (शিক্ষাশাস্ত্র)", "Memory Techniques", 1),
Q("Dual coding (words + picture) improves memory via:", ["Paivio: verbal + visual two traces", "Only colour ink costly", "Dual coding", "Streak"], 0, "Draw tiny icons in notes.", "Pedagogy (शिक्षাশাস্ত্র)", "Memory Techniques", 3),
Q("Sleep after study helps memory by:", ["Consolidation (brain replays, hippocampus to cortex)", "Only rest eyes screen", "Only watch again 5th time", "Adjust"], 3, "All-night pull weakens recall.", "Pedagogy (शिक्षাশাস্ত্র)", "Memory Techniques", 2),
Q("Interleaving (mixing problem types) vs blocked practice:", ["Harder but better exam transfer (maths mixing)", "Only confusion ban beginners absolute start blocked then mix", "Interleaving", "Meaningful encoding over rote sound"], 1, "Mock tests are interleaved.", "Pedagogy (शिक्षাশাস্ত্র)", "Memory Techniques", 3),
Q("Elaboration: linking new fact to hook ('Bhagirathi = Calcutta river') uses:", ["Meaningful encoding over rote sound", "Only underline twice", "Elaboration", "Adjust plan (not self-hate)"], 3, "Teach as mini-stories Apexia whys.", "Pedagogy (शिक्षাশাস্ত্র)", "Memory Techniques", 2),
Q("Forgetting curve steepest:", ["First 24 hours (revise next day)", "Only after year slow start", "24h drop", "Scaffold"], 3, "Day-1 revision golden.", "Pedagogy (शিক্ষাশাস্ত্র)", "Memory Techniques", 2),

// ── Exam-Day Cyber Checklist ──
Q("Exam admit card download safest source:", ["Official exam portal link from notice (check URL domain)", "Any Telegram PDF forward", "Official portal", "Only smile emoji slang"], 3, "Fake admit sites harvest data.", "Computer & ICT", "Exam Cyber Safety", 1),
Q("Cyber café printing admit card — after print:", ["Leave login open helpful next", "Log out, clear downloads & don't save password", "Logout clear", "Only 20 hr sleep marathon"], 1, "Delete file from café PC if possible.", "Computer & ICT", "Exam Cyber Safety", 2),
Q("'Pay ₹500 to confirm exam slot' SMS from board-like ID:", ["Only 20 hr sleep marathon", "Pay fast seat loss fear", "Verify first", "Admit address"], 3, "Sender ID spoofed easily.", "Computer & ICT", "Exam Cyber Safety", 2),
Q("Result day traffic fake result sites ask:", ["Only roll view free govt", "Roll + DOB + payment/card (data theft) — use official result link", "Fake result", "Logout clear"], 1, "Result is free on board sites.", "Computer & ICT", "Exam Cyber Safety", 2),
Q("Storing admit & ID scans in phone gallery risk & better:", ["Gallery safe lock none — use locked folder/cloud with 2FA", "Only paper enough phone theft day", "Locked storage", "Only light colour fun"], 3, "Carry print + original ID anyway.", "Computer & ICT", "Exam Cyber Safety", 3),
Q("Social media post of your admit card (roll no. visible):", ["Fame flex fine", "Avoid (misuse for fake logins & targeting)", "Avoid posting", "Fake link"], 1, "Hide roll/barcode if sharing joy.", "Computer & ICT", "Exam Cyber Safety", 2),
Q("Exam centre Google Maps fake listing with phone 'help desk ₹':", ["Call pay route", "Use centre address from admit & official maps listing", "Admit address", "Only light colour fun"], 3, "Visit centre a day early (Apexia rule).", "Computer & ICT", "Exam Cyber Safety", 3),
Q("Public Wi-Fi result login at station:", ["Fast free best", "Avoid entering credentials; use mobile data", "Leave login open helpful next", "Only spy apps secret war"], 1, "Session hijack risk.", "Computer & ICT", "Exam Cyber Safety", 2),

// ── Forex & FEMA Basics ──
Q("FEMA (1999) replaced FERA shifting focus:", ["Management (civil, facilitate) vs Regulation (criminal control)", "Only forex ban travel", "Managed float", "Scientific storage"], 3, "Foreign Exchange Management Act.", "Economy (অর্থনীতি)", "Forex Basics", 3),
Q("India's forex reserves mainly held by RBI include:", ["Foreign currency assets, gold, SDR, IMF reserve", "Only dollars cash chest", "Forex basket", "UN proposal"], 3, "Covers months of imports metric.", "Economy (অর্থনীতি)", "Forex Basics", 2),
Q("LRS lets resident individuals remit per year:", ["USD 2,50,000 (education, travel, medical etc.)", "Only $10k student", "2.5 lakh USD", "Cash dollars from market uncle rate"], 3, "TCS above 10 lakh (Budget changes — verify).", "Economy (অর্থনীতি)", "Forex Basics", 3),
Q("Hawala is:", ["Illegal informal transfer (bypasses banks, FEMA crime)", "Only legal NRI app", "UN proposal", "Cash courier family"], 3, "ED enforces FEMA/PMLA.", "Economy (অর্থনীতি)", "Forex Basics", 2),
Q("Student going abroad forex safest:", ["Forex card + account transfer via AD bank (FEMA docs)", "Cash dollars from market uncle rate", "AD bank route", "eNWR loan"], 3, "Carry limited cash legally.", "Economy (অর্থনীতি)", "Forex Basics", 2),
Q("Exchange rate in India determined by:", ["Market demand-supply with RBI smoothing (managed float)", "Only IMF fix daily", "Only market price daily", "Potato belt"], 3, "No fixed peg since 1993.", "Economy (অর্থনীতি)", "Forex Basics", 2),
Q("NRI repatriation of India rental income route:", ["NRO account with bank docs & CA certificate", "Cash courier family", "NRO route", "Only loan paper bank"], 3, "USD 1 million/year limit rule.", "Economy (অর্থনীতি)", "Forex Basics", 3),
Q("Forex market 'rupee depreciation' helps:", ["Exporters earn more rupees; imports costlier", "Only importers gain reverse", "Patta deed", "Ceiling"], 3, "Oil import bill pain point.", "Economy (অর্থনীতি)", "Forex Basics", 2),

// ── Atin Bandopadhyay ──
Q("'নীলকণ্ঠ পাখির খোঁজে' উপন্যাসের লেখক:", ["অতীন বন্দ্যোপাধ্যায়", "সমরেশ অনিমেষ ত্রয়ী", "শুধু জমিদার খেতাব", "অপর্ণা"], 3, "দেশভাগ-পূর্ববঙ্গ মহাকাব্যিক উপন্যাস।", "Bengali (বাংলা)", "Atin Bandopadhyay", 3),
Q("অতীনের 'মানুষের ঘরবাড়ি' ও 'অলৌকিক জলযান' কোন জগৎ?", ["জাহাজ-সমুদ্র জীবন (নাবিক অভিজ্ঞতা)", "শুধু কলেজ ক্যাম্পাস", "জাহাজ জীবন", "স্বীকৃতি"], 3, "নিজে জাহাজে কাজের অভিজ্ঞতা।", "Bengali (বাংলা)", "Atin Bandopadhyay", 3),
Q("'ঈশ্বরের বাগান' অতীনের কোন ধারার উপন্যাস?", ["আত্মজৈবনিক ধারাবাহিক (চার খণ্ডের সাগা)", "শুধু গোয়েন্দা কিশোর", "শক্তি", "অরণ্যের দিনরাত্রি"], 3, "পূর্ববঙ্গ শৈশব থেকে কলকাতা।", "Bengali (বাংলা)", "Atin Bandopadhyay", 3),
Q("অতীনের সাহিত্য অকাদেমি (2001) পান কোন রচনায়?", ["'দুই ভারত' ভ্রমণ?", "তাঁর গল্পগ্রন্থ/উপন্যাস সমগ্র কাজের স্বীকৃতি ধারায়", "অরণ্যের দিনরাত্রি", "শুধু জমিদার খেতাব"], 1, "বঙ্কিম পুরস্কারও (1998) পান।", "Bengali (বাংলা)", "Atin Bandopadhyay", 3),
Q("'ফেরারী ফৌজ' অতীনের উপন্যাসে:", ["মুক্তিযুদ্ধ 1971 পটভূমি", "শুধু মহাভারত পুনঃ", "Himalayan mountaineering", "শুধু লীলা খেলাধুলা গ্রাম শেষ"], 3, "ঢাকা-কলকাতা যুদ্ধ স্মৃতি।", "Bengali (বাংলা)", "Atin Bandopadhyay", 3),
Q("অতীন কোন পত্রিকার সম্পাদনায় যুক্ত থেকে বহু লেখক গড়েন?", ["'ভ্রমণ' পত্রিকা ও আনন্দবাজার গোষ্ঠী সম্পাদনা", "শুধু নিজ বই ছাপা", "দার্জিলিং পাহাড়", "শুধু দার্জিলিং চা"], 3, "ভ্রমণ সাহিত্য সম্পাদক রূপে খ্যাত।", "Bengali (বাংলা)", "Atin Bandopadhyay", 3),
Q("'নদীর মানুষ'? অতীনের গল্পবিশ্বের প্রাণ:", ["পূর্ববঙ্গের নদী-চর মানুষ ও হারানো ভিটে", "শুধু পাহাড় ডুয়ার্স", "নদী মানুষ", "শুধু জিম করবেট শিকারি সত্য"], 3, "দেশভাগ বেদনার শ্রেষ্ঠ কথাকার।", "Bengali (বাংলা)", "Atin Bandopadhyay", 2),

// ── Kedarnath Singh ──
Q("'अकाल में सारस' काव्य के कवि:", ["केवल अनुवाद प्लासी अंग्रेजी", "नागार्जुन अकाल कविता पूर्व भ्रम", "केदारनाथ सिंह", "Only news bulletin DD 1959"], 3, "साहित्य अकादेमी (1989) इसी पर।", "Hindi / हिन्दी", "केदारनाथ सिंह", 3),
Q("केदारनाथ सिंह को ज्ञानपीठ मिला:", ["युग सूर्य", "केवल अकादेमी युवा", "2013", "Only news bulletin DD 1959"], 3, "बनारस-बलिया मिट्टी के कवि।", "Hindi / हिन्दी", "केदारनाथ सिंह", 2),
Q("'ज़मीन पक रही है' व 'यहाँ से देखो' किसके संग्रह?", ["मंथरा", "दिनकर हिमालय गर्जन", "केदारनाथ सिंह (कुंवर, रघुवीर संग)", "खड़ी बोली"], 3, "'बनारस' कविता प्रसिद्ध।", "Hindi / हिन्दी", "केदारनाथ सिंह", 3),
Q("उनकी प्रसिद्ध पंक्ति 'बनारस' कविता शहर को देखती है:", ["मृत्यु-मोक्ष व जीवन के द्वंद्व में", "केवल पर्यटन गाइड छंद", "बनारस द्वंद्व", "2013"], 3, "'यह बनारस है' भाव।", "Hindi / हिन्दी", "केदारनाथ सिंह", 3),
Q("केदारनाथ सिंह का अध्यापन केंद्र:", ["जेएनयू (हिंदी प्रोफेसर, दिल्ली)", "केवल गाँव पाठशाला जीवन", "केवल नाम सूर्य अर्थ", "सिप्पी"], 3, "तीसरा सप्तक के कवि (1959)।", "Hindi / हिन्दी", "केदारनाथ सिंह", 3),
Q("तीसरा सप्तक (अज्ञेय संपादित) के कवियों में:", ["केदारनाथ सिंह (कुंवर, रघुवीर संग)", "केवल छायावाद चार", "तीसरा सप्तक", "रमेश सिप्पी"], 3, "नई कविता पीढ़ी।", "Hindi / हिन्दी", "केदारनाथ सिंह", 3),
Q("'मातृभाषा' कविता में केदारनाथ सिंह का दर्द:", ["हिंदी की उपेक्षा अंग्रेजी दौड़ में (भाषा अस्मिता)", "केवल व्याकरण शुद्धि", "भाषा दर्द", "केवल अनुवाद प्लासी अंग्रेजी"], 3, "'जैसे चींटियाँ लौटती हैं बिलों में' बिंब।", "Hindi / हिन्दी", "केदारनाथ सिंह", 3),
Q("Atin Bandopadhyay's 'Nilkantha Pakhir Khonje' is set against which backdrop?", ["Partition-era East Bengal displacement", "Mughal court intrigue", "Himalayan mountaineering", "Tea-garden labour strike"], 0, "The novel traces a family through Partition turmoil and displacement.", "Bengali (বাংলা)", "Atin Bandopadhyay", 2),
Q("केदारनाथ सिंह की कविता 'बनारस' मुख्यतः किस भाव को छूती है?", ["शहर की जड़ता और बदलाव की पीड़ा", "केवल युद्ध विजय", "बाल हास्य कविता", "खेल-कूद का वर्णन"], 0, "बनारस शहर के ठहराव और आधुनिक बदलाव का दर्द कविता का केंद्र है।", "Hindi / हिन्दी", "केदारनाथ सिंह", 2),
];
