// Apexia Step 88 — Content Batch 62: quadratic algebra / statement-arguments / comparison degrees / WB Census 2011 / Chaitanya-Bengal Bhakti / DPSP scenarios / solar system / national symbols / formative techniques / spreadsheet functions / labour codes / Tagore novels / rekhachitra-sansmaran. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch61Questions: BankQ[] = [
// ── Quadratic Equations & Factorisation ──
Q("Factorise: x² + 5x + 6 =", ["(x+2)(x+3)", "(x+1)(x+6)", "(x−2)(x−3)", "(x+5)(x+1)"], 0, "2 & 3 multiply to 6, add to 5.", "Maths", "Quadratic Basics", 1),
Q("Roots of x² − 7x + 12 = 0 are:", ["3 & 4", "2 & 6", "−3 & −4", "12 & 1"], 0, "(x−3)(x−4) = 0.", "Maths", "Quadratic Basics", 1),
Q("If x + 1/x = 3, then x² + 1/x² =", ["9", "7", "11", "5"], 1, "Square: x²+1/x² = 9 − 2 = 7.", "Maths", "Quadratic Basics", 2),
Q("(a+b)² − (a−b)² equals:", ["2a²", "4ab", "0", "a²−b²"], 1, "Expansion difference leaves 4ab.", "Maths", "Algebra Identities", 2),
Q("Solve: 2x² = 50 (x positive):", ["4", "5", "6", "25"], 1, "x² = 25 → x = 5.", "Maths", "Quadratic Basics", 1),
Q("Discriminant of x² + 4x + 4 = 0 is:", ["16", "0 (equal roots)", "−8", "4"], 1, "b²−4ac = 16−16 = 0; root −2 twice.", "Maths", "Quadratic Basics", 3),
Q("Simplify using identity: 102 × 98 =", ["9,996 (100²−2²)", "10,000", "9,900", "10,096"], 0, "(100+2)(100−2) = 10,000 − 4.", "Maths", "Algebra Identities", 2),
Q("If a+b = 10 and ab = 21, then a² + b² =", ["79", "100", "58", "121"], 2, "a²+b² = (a+b)² − 2ab = 100 − 42 = 58.", "Maths", "Algebra Identities", 3),

// ── Statement & Arguments ──
Q("Statement: Should plastic carry bags be banned? Arg I: Yes, they choke drains & animals. Arg II: No, shopkeepers find them cheap. Strong argument?", ["Only I", "Only II", "Both equal", "Neither"], 0, "Public-environment harm outweighs mere convenience — I is strong.", "Reasoning (বুদ্ধিমত্তা)", "Statement & Arguments", 2),
Q("Statement: Should school homework be abolished? Arg I: Yes, children get tired. (weak/general feeling alone) Arg II: No, practice at home consolidates class learning.", ["Only II strong (reason-based)", "Only I", "Both strong equal", "Neither"], 0, "II gives learning reason; I is vague emotion without balance.", "Reasoning (বুদ্ধিমত্তা)", "Statement & Arguments", 3),
Q("Statement: Should India have one national language for administration? Arg I: Yes, unity in diversity cited in Constitution via Hindi promotion with states' languages too — strong arguments in exams avoid one-sided identity claims. Choose generally strong pattern: an argument citing constitutional provision is:", ["Weak emotional", "Stronger (fact-based)", "Irrelevant always", "Abusive"], 1, "Fact/constitutional backing strengthens arguments.", "Reasoning (বুদ্ধিমত্তা)", "Statement & Arguments", 3),
Q("Weak argument marker: 'Yes, because everyone in foreign countries does it' is weak because:", ["It is short", "Blind imitation without Indian context/reason", "It says yes", "Countries named"], 1, "Copycat logic is classically weak.", "Reasoning (বুদ্ধিমত্তা)", "Statement & Arguments", 2),
Q("Statement: Should exams be online only? Arg I: Yes, results faster & paper saved. Arg II: No, rural students lack devices/net. Judgement in balanced keys:", ["Both are strong (real opposing concerns)", "Only I", "Neither", "Only II weak"], 0, "Both raise substantive access/efficiency issues.", "Reasoning (বুদ্ধিমত্তা)", "Statement & Arguments", 3),
Q("Argument 'No, because my uncle failed due to this policy' is weak as:", ["It quotes law", "Anecdote/personal example, not general proof", "Too long", "Uses 'no'"], 1, "Single cases don't decide policy strength.", "Reasoning (বুদ্ধিমত্তা)", "Statement & Arguments", 2),
Q("Strong arguments usually appeal to:", ["Threats", "Facts, public welfare, constitution, proven outcomes", "Slogans", "Famous names only"], 1, "Reason + evidence standard.", "Reasoning (বুদ্ধিমত্তা)", "Statement & Arguments", 1),
Q("Statement: Should children use smartphones in class? Arg: 'No, distraction harms attention & eye health, though guided educational use may be allowed.' This is:", ["Strong (balanced, reason-based)", "Weak slogan", "Irrelevant", "Personal attack"], 0, "Nuanced welfare reason.", "Reasoning (বুদ্ধিমত্তা)", "Statement & Arguments", 2),

// ── Degrees of Comparison ──
Q("Choose correct: 'Kolkata is ___ than Darjeeling in summer.'", ["hot", "hotter", "hottest", "more hot"], 1, "Two places compared → comparative.", "English", "Comparison", 1),
Q("'He is the ___ student in class.'", ["intelligent", "more intelligent", "most intelligent", "intelligenter"], 2, "The + superlative for class-wide rank.", "English", "Comparison", 1),
Q("Error spot: 'This is the most unique building.'", ["'most' wrong — unique is absolute; say 'unique' / 'most distinctive'", "building wrong", "this wrong", "No error in SSC keys they accept most unique never"], 0, "Unique, perfect, dead etc. take no degrees.", "English", "Comparison", 2),
Q("'She is senior ___ me but junior ___ my brother' correct pair again for mastery:", ["than; than", "to; to", "from; from", "with; to"], 1, "Latin comparatives take 'to'.", "English", "Comparison", 2),
Q("'No other metal is as costly as gold' → superlative form:", ["Gold is costlier than any metal.", "Gold is the costliest metal.", "Gold is costly metal all.", "No metal costly like gold super."], 1, "No other + as…as ⇒ the superlative.", "English", "Comparison", 2),
Q("'Very few cities are as big as Delhi' comparative:", ["Delhi is bigger than most other cities.", "Delhi is biggest than cities.", "Delhi big than few.", "Delhi is the bigger city."], 0, "Very few as…as ⇒ bigger than most.", "English", "Comparison", 3),
Q("'He is as wise as Solomon' — degree:", ["Comparative", "Positive (as…as)", "Superlative", "No degree"], 1, "Equal comparison = positive degree.", "English", "Comparison", 1),
Q("'Better' is comparative of:", ["Good", "Bad worse pair", "Well health both good/well", "Best"], 0, "Good–better–best; bad–worse–worst.", "English", "Comparison", 1),

// ── West Bengal Census 2011 Facts ──
Q("West Bengal's population rank in India (Census 2011):", ["2nd", "4th (after UP, Maharashtra, Bihar)", "6th", "3rd"], 1, "~9.13 crore, 4th most populous.", "West Bengal GK", "WB Census 2011", 2),
Q("WB literacy rate (2011, age 7+):", ["68%", "~76% (76.26%)", "82%", "71%"], 1, "Above national 74% average.", "West Bengal GK", "WB Census 2011", 2),
Q("Most densely populated district belt of WB is around:", ["Darjeeling hills", "Kolkata & neighbouring Howrah-North 24 Parganas", "Purulia", "Bankura"], 1, "Kolkata among India's densest districts.", "West Bengal GK", "WB Census 2011", 2),
Q("Sex ratio of WB (2011) females per 1000 males:", ["940 approx (950 exact WB 950)", "890", "1000+", "920"], 0, "WB 950 — above India's 943.", "West Bengal GK", "WB Census 2011", 3),
Q("WB's decadal growth 2001-11 was roughly:", ["25%", "~13.8% (slowing trend)", "30%", "5%"], 1, "Fertility transition visible.", "West Bengal GK", "WB Census 2011", 3),
Q("Most populous district of WB (2011):", ["North 24 Parganas", "Murshidabad second line", "South 24", "Bardhaman"], 0, "North 24 Parganas ~1 crore then.", "West Bengal GK", "WB Census 2011", 2),
Q("WB's rural population share (2011) approx:", ["Half", "~68% rural (still majority rural)", "40%", "80%"], 1, "About 68% rural, 32% urban (2011).", "West Bengal GK", "WB Census 2011", 3),
Q("Kolkata city's literacy (2011) was high at about:", ["76%", "~86-87%", "95%", "70%"], 1, "Among India's most literate metros.", "West Bengal GK", "WB Census 2011", 3),

// ── Chaitanya & Bengal Bhakti ──
Q("Chaitanya Mahaprabhu was born (1486) at:", ["Nabadwip (Nadia)", "Puri", "Vrindavan", "Shantipur"], 0, "Vishvambhar Mishra, Nim-ai of Nabadwip.", "History (ভারতের ইতিহাস)", "Bengal Bhakti", 1),
Q("Chaitanya's devotion centred on God as:", ["Shiva", "Krishna (Gaudiya Vaishnavism)", "Durga", "Rama only"], 1, "Hare Krishna kirtan movement.", "History (ভারতের ইতিহাস)", "Bengal Bhakti", 1),
Q("'Hari Bol' sankirtan (congregational chanting) in Bengal was popularised by:", ["Chaitanya & Nityananda", "Rammohan", "Vidyasagar", "Keshab military"], 0, "Nagar-sankirtan through Nabadwip streets.", "History (ভারতের ইতিহাস)", "Bengal Bhakti", 2),
Q("Chaitanya's famous debate-conversion of logician Sarvabhauma was at:", ["Puri (Jagannath temple town)", "Kashi", "Nabadwip", "Vrindavan"], 0, "Odisha became his final field (Nilachal).", "History (ভারতের ইতিহাস)", "Bengal Bhakti", 3),
Q("'Chaitanya Charitamrita' (Bengali biography) authored by:", ["Krishnadas Kaviraj", "Brindaban Das (Chaitanya Bhagavata)", "Jaydev", "Narottam"], 0, "Krishnadas's philosophical biography (also Chaitanya Mangal by Jayananda/Lochana line).", "History (ভারতের ইতিহাস)", "Bengal Bhakti", 3),
Q("Haridas Thakur, born in a Muslim family, was honoured by Chaitanya as:", ["Namacharya (saint of the holy name)", "Outcaste rejected", "Only cook", "Debater defeated"], 0, "Bhakti broke caste-birth barriers in practice.", "History (ভারতের ইতিহাস)", "Bengal Bhakti", 2),
Q("Six Goswamis of Vrindavan (Rupa, Sanatan etc.) were disciples sent by:", ["Chaitanya", "Vallabha only independent", "Mira", "Tulsidas"], 0, "They codified Gaudiya theology in Sanskrit.", "History (ভারতের ইতিহাস)", "Bengal Bhakti", 3),
Q("Jiva Goswami & Rupa Goswami works are in language:", ["Bengali only", "Sanskrit (theology) while Chaitanya songs in Bengali/kirtan", "Persian", "Odia only"], 1, "Bhakti's bilingual flowering.", "History (ভারতের ইতিহাস)", "Bengal Bhakti", 3),

// ── DPSP in Action (Scenarios) ──
Q("A state enacts free legal aid cells for poor litigants. Which Article inspires it?", ["39A (free legal aid DPSP)", "370 repealed", "356", "19"], 0, "Inserted by 42nd Amendment.", "Polity (সংবিধান)", "DPSP Scenarios", 2),
Q("Village panchayat elections held regularly — Article 40's spirit realised via:", ["73rd Amendment", "Only custom", "President rule", "Governor order once"], 0, "Constitutionalised panchayats.", "Polity (সংবিধান)", "DPSP Scenarios", 1),
Q("A law prohibits cow slaughter in a state citing Article 48 — its nature:", ["FR violation automatic void rule", "DPSP-based agriculture/animal husbandry directive (courts balanced with rights)", "Governor law", "Tax law"], 1, "Art 48 organisation of agriculture & animal husbandry.", "Polity (সংবিধান)", "DPSP Scenarios", 3),
Q("State raises minimum wages & maternity benefits — DPSP Articles echo:", ["42 (just & humane work, maternity relief)", "44 only UCC", "49 monuments", "51 war"], 0, "Art 42 & 43 living wage family.", "Polity (সংবিধান)", "DPSP Scenarios", 2),
Q("India signs environment treaties & hosts climate action per DPSP:", ["51 (international peace) & 48A environment (state duty)", "40", "39 only wealth", "47 is health/raising nutrition — env is 48A"], 0, "48A added with 42nd Amendment; citizen duty 51A(g).", "Polity (সংবিধান)", "DPSP Scenarios", 3),
Q("Early childhood care (below 6) as DPSP is in which article after 86th Amendment reshaped?", ["45 (ECCE below 6)", "21A covers below 6 false", "41", "46"], 0, "21A took 6-14 as FR; Art 45 now early childhood.", "Polity (সংবিধান)", "DPSP Scenarios", 2),
Q("SC reads 'right to clean environment' into Art 21 though DPSP 48A is non-justiciable — technique:", ["Direct enforcement of DPSP alone", "Harmonious reading: DPSP guides FR interpretation", "Ignoring FR", "Amendment by court"], 1, "DPSP as interpretive light, FR as enforceable sword.", "Polity (সংবিধান)", "DPSP Scenarios", 3),
Q("Uniform Civil Code debate: which side invokes Art 44 & which invokes 25-29 rights?", ["Both sides policy/religion freedom balance debate", "Only tax", "Language", "Elections"], 0, "Classic DPSP-FR tension case-study.", "Polity (সংবিধান)", "DPSP Scenarios", 2),

// ── Solar System ──
Q("The planet called Earth's 'twin' for size:", ["Mars", "Venus", "Mercury", "Neptune"], 1, "Venus similar size/mass but hellish greenhouse heat.", "Science (বিজ্ঞান)", "Solar System", 1),
Q("Great Red Spot storm is on:", ["Saturn", "Jupiter", "Mars dust", "Venus"], 1, "Centuries-old giant storm.", "Science (বিজ্ঞান)", "Solar System", 1),
Q("Planet with rings most prominent:", ["Jupiter faint", "Saturn", "Uranus only visible star", "Mars"], 1, "Icy particle rings.", "Science (বিজ্ঞান)", "Solar System", 1),
Q("One day longer than its year (slow retrograde spin) describes:", ["Mercury", "Venus", "Mars", "Pluto dwarf"], 1, "Venus rotates backwards very slowly.", "Science (বিজ্ঞান)", "Solar System", 3),
Q("The asteroid belt lies between:", ["Earth-Mars", "Mars & Jupiter", "Venus-Mercury", "Saturn-Uranus"], 1, "Failed planet debris ring.", "Science (বিজ্ঞান)", "Solar System", 2),
Q("Sun's energy source:", ["Burning coal", "Nuclear fusion (H → He)", "Fission uranium", "Friction"], 1, "E=mc² in the core.", "Science (বিজ্ঞান)", "Solar System", 1),
Q("Halley's Comet returns every about:", ["10 years", "76 years", "100", "1000"], 1, "Next due ~2061.", "Science (বিজ্ঞান)", "Solar System", 2),
Q("Moon's light reaching Earth is:", ["Its own light", "Reflected sunlight", "Earth glow primary", "Starlight"], 1, "Moon shines by reflection (~1.3 sec light time).", "Science (বিজ্ঞান)", "Solar System", 1),

// ── National & State Symbols ──
Q("India's national aquatic animal:", ["Ganges river dolphin", "Blue whale", "Crocodile", "Turtle"], 0, "Declared 2009 (Platanista gangetica).", "General Knowledge", "National Symbols", 2),
Q("National heritage animal of India:", ["Tiger", "Asian elephant", "Rhino", "Lion"], 1, "Heritage animal (2010); tiger is national animal.", "General Knowledge", "National Symbols", 3),
Q("West Bengal's state animal:", ["Royal Bengal Tiger", "Fishing cat (বাঘরোল)", "Elephant", "Red panda"], 1, "Fishing cat — wetland ambassador; tiger is India's national.", "General Knowledge", "National Symbols", 2),
Q("WB's state bird:", ["White-throated kingfisher (সাদাগলা মাছরাঙা)", "Peacock", "Sparrow", "Eagle"], 0, "State fish Ilish, tree Chhatim, flower Shuli (night jasmine).", "General Knowledge", "National Symbols", 3),
Q("India's national calendar is based on:", ["Gregorian only", "Saka era (from 78 CE, adopted 1957)", "Hijri", "Vikram only official"], 1, "Saka calendar alongside Gregorian.", "General Knowledge", "National Symbols", 2),
Q("National symbol 'Satyameva Jayate' language source script:", ["Sanskrit, Mundaka Upanishad, writ in Devanagari under emblem", "Hindi slogan coined 1950", "Bengali", "Tamil sangam"], 0, "Truth alone triumphs.", "General Knowledge", "National Symbols", 1),
Q("Bengal's state song status: 'Banglar Mati Banglar Jol' is Tagore's song adopted as:", ["WB state song (2023 assembly adoption context)", "Never sung", "Bangladesh anthem part false", "Sports song"], 0, "Written 1905 against Bengal partition.", "General Knowledge", "National Symbols", 3),
Q("India's national microbe (2012 declared for education):", ["Lactobacillus delbrueckii (curd bacterium)", "E. coli", "Yeast only bread", "Plasmodium"], 0, "School students voted Lactobacillus as national microbe.", "General Knowledge", "National Symbols", 3),

// ── Formative Assessment Techniques ──
Q("Exit ticket at lesson end (one question slip) is:", ["Final exam", "Formative assessment — instant learning evidence", "Homework only", "Punishment"], 1, "Next day's teaching adjusts by it.", "Pedagogy (शिक्षाशास्त्र)", "Formative Techniques", 1),
Q("'Thumbs up/side/down' by whole class is a form of:", ["Grading", "Quick self-assessment signal for teacher", "Voting election", "Silence game"], 1, "Zero-cost checking for understanding.", "Pedagogy (शिक्षाशास्त्र)", "Formative Techniques", 1),
Q("Think-Pair-Share technique order:", ["Share first loudly", "Think alone → discuss in pair → share with class", "Teacher pair only", "Write exam"], 1, "Everyone thinks before toppers speak.", "Pedagogy (शिक्षाशास्त्र)", "Formative Techniques", 2),
Q("'Traffic light' self-marking (red/amber/green) by students on topics helps them:", ["Decorate copy", "Metacognition — know what to revise", "Race", "Hide doubts"], 1, "Self-monitoring skill.", "Pedagogy (शिक्षাশাস্ত্র)", "Formative Techniques", 2),
Q("Hinge-point question in middle of lesson is used to:", ["End class", "Decide whether to move on or re-teach", "Rank students", "Fill time"], 1, "Diagnostic checkpoint.", "Pedagogy (शिक्षाशास्त्र)", "Formative Techniques", 3),
Q("Effective feedback should be:", ["Only marks & rank", "Specific, timely & next-step focused ('add reason using because')", "General 'good/bad'", "Public comparison"], 1, "Feed-forward, not just judgement.", "Pedagogy (शिक्षাশাস্ত্র)", "Formative Techniques", 1),
Q("Mini whiteboards with whole class showing answers give teacher:", ["Art show", "Every-student response data in seconds", "Only front row data", "Noise marks"], 1, "No hiding behind toppers.", "Pedagogy (शिक्षাশাস্ত্র)", "Formative Techniques", 2),
Q("'No hands up' (random name sticks) technique ensures:", ["Fear only use careful", "Equity of participation — all stay attentive", "Toppers only", "Silence whole day"], 1, "Cold-call with supportive tone.", "Pedagogy (शिक्षাশাস্ত্র)", "Formative Techniques", 2),

// ── Spreadsheet Functions ──
Q("In Excel, =AVERAGE(B2:B6) finds:", ["Total", "Mean of B2 to B6", "Largest", "Count"], 1, "AVERAGE ignores empty cells generally.", "Computer & ICT", "Spreadsheet Functions", 1),
Q("VLOOKUP mainly:", ["Draws chart", "Searches a value in first column & returns from another column", "Deletes rows", "Prints"], 1, "Marks lookup from master table.", "Computer & ICT", "Spreadsheet Functions", 3),
Q("=IF(A1>=40,\"Pass\",\"Fail\") shows:", ["Only number", "Text result based on condition", "Chart", "Error always"], 1, "IF condition logic tester.", "Computer & ICT", "Spreadsheet Functions", 2),
Q("COUNT vs COUNTA difference:", ["Same", "COUNT numbers only; COUNTA all non-empty", "Reverse", "COUNTA prints"], 1, "Attendance counting traps removed.", "Computer & ICT", "Spreadsheet Functions", 3),
Q("Freeze panes in sheet helps:", ["Cool computer", "Keep headings visible while scrolling", "Lock marks safe password same thing", "Delete data"], 1, "View > Freeze Panes.", "Computer & ICT", "Spreadsheet Functions", 2),
Q("A pivot table is best for:", ["Typing letters", "Summarising/grouping big data (sales by district)", "Games", "Virus scan"], 1, "Drag-drop data analysis.", "Computer & ICT", "Spreadsheet Functions", 3),
Q("Absolute reference $A$1 means:", ["Money cell", "Cell fixed when formula copied", "Deleted cell", "Text cell"], 1, "Dollar locks row/column.", "Computer & ICT", "Spreadsheet Functions", 3),
Q("Chart best to show parts of a whole:", ["Line", "Pie chart", "Scatter only", "Bar always parts"], 1, "Pie = composition; bar = comparison.", "Computer & ICT", "Spreadsheet Functions", 1),

// ── Labour Codes Basics ──
Q("India consolidated 29 labour laws into how many codes (reform)?", ["2", "4 (Wages, Industrial Relations, Social Security, OSH)", "10", "29 stay separate no codes"], 1, "Labour Codes 2019-20 reforms (implementation phased).", "Economy (অর্থনীতি)", "Labour Codes", 3),
Q("Code on Wages (2019) introduced 'floor wage' set by:", ["Each factory owner", "Central Government (states fix minimum above floor)", "Workers demand", "Courts"], 1, "Universal minimum wage extension to all sectors.", "Economy (অর্থনীতি)", "Labour Codes", 2),
Q("Maternity Benefit in India (2017 amendment) paid leave for first two children:", ["12 weeks", "26 weeks", "8 weeks", "6 months unpaid only"], 1, "Among world's generous maternity leaves.", "Economy (অর্থনীতি)", "Labour Laws", 1),
Q("Child labour: employment below 14 in hazardous/all work prohibited by:", ["Only custom", "Child Labour Act as amended 2016 & RTE spirit (adolescents 14-18 barred hazardous)", "Shops preference", "Factory owner"], 1, "Family enterprise exceptions debated.", "Economy (অর্থনীতি)", "Labour Laws", 2),
Q("Employees' Provident Fund (EPF) is mainly:", ["Tax", "Retirement savings (employee+employer contribution)", "Bonus", "Insurance only life"], 1, "EPFO social security pillar.", "Economy (অর্থনীতি)", "Labour Laws", 1),
Q("Equal Remuneration principle: same work, men & women pay:", ["Man decides", "Equal pay mandated (now in Wage Code)", "Women 80% rule history legal", "No law"], 1, "Gender pay equality law.", "Economy (অর্থনীতি)", "Labour Laws", 2),
Q("Trade union registration in India governed by Act of:", ["1926 Trade Unions Act", "2019 only first law", "1947 factories", "No act"], 0, "Right to form unions under Art 19(1)(c).", "Economy (অর্থনীতি)", "Labour Laws", 2),
Q("Gratuity payable after continuous service of:", ["1 year", "5 years (death/disable exception earlier)", "10", "20"], 1, "Payment of Gratuity Act 1972.", "Economy (অর্থনীতি)", "Labour Laws", 2),

// ── Tagore Novels: Gora & Ghare Baire ──
Q("'গোরা' উপন্যাসে গোরার জন্ম-রহস্য:", ["তিনি জমিদার পুত্র", "আইরিশ পিতামাতার সিপাহী-বিদ্রোহে অনাথ সন্তান, ব্রাহ্ম পরিবারে বড়া", "মুসলিম পরিবার", "ইংরেজ রাজপুত্র"], 1, "জাতি-ধর্মের ঊর্ধ্বে মানবপরিচয় — উপন্যাসের চরম মোড়।", "Bengali (বাংলা)", "Tagore Novels", 2),
Q("'ঘরে বাইরে' এর তিন বক্তা-চরিত্র:", ["বিমলা, নিখিলেশ, সন্দীপ", "অমিত-লাবণ্য", "গোরা-সুচরিতা", "মহেন্দ্র-বিনোদিনী"], 0, "স্বদেশী যুগে ত্রিভুজ-মনস্তত্ত্ব আত্মকথনে।", "Bengali (বাংলা)", "Tagore Novels", 1),
Q("'চোখের বালি' তে বিনোদিনী চরিত্রটি:", ["সরল ঠাকুরঝি", "বিধবা নারীর আকাঙ্ক্ষা ও বুদ্ধির জটিল চিত্র", "দাসী", "শিশু"], 1, "বাংলা উপন্যাসে মনস্তত্ত্বের যুগান্তর (1903)।", "Bengali (বাংলা)", "Tagore Novels", 2),
Q("রবীন্দ্রনাথের প্রথম উপন্যাস (কৈশোরে লেখা):", ["বৌ-ঠাকুরানীর হাট", "গোরা", "চতুরঙ্গ", "যোগাযোগ"], 0, "করুণা ধারাবাহিক অসমাপ্ত আরও আগে; প্রকাশিত প্রথম পূর্ণাঙ্গ বৌ-ঠাকুরানীর হাট (1883)।", "Bengali (বাংলা)", "Tagore Novels", 3),
Q("'নৌকাডুবি' উপন্যাসের কেন্দ্রীয় ভুল-বোঝাবুঝি:", ["ট্রেন দুর্ঘটনা", "নৌকাডুবিতে স্ত্রী বদলি (রমেশ-কমলা-হেমনলিনী)", "ডাকাতি", "যুদ্ধ"], 1, "কমলা চরিত্রের মর্যাদা উপন্যাসের প্রাণ।", "Bengali (বাংলা)", "Tagore Novels", 3),
Q("'চতুরঙ্গ' এর শ্রীবিলাস-ননীবালা-শচীশ কাঠামোতে রবীন্দ্রনাথ পরীক্ষা করেন:", ["গোয়েন্দা রহস্য", "আধ্যাত্মিকতা বনাম যুক্তি ও প্রেমের চার স্তর", "ঐতিহাসিক যুদ্ধ", "হাস্য"], 1, "দামিনী চরিত্র বাংলা সাহিত্যের বিস্ময়।", "Bengali (বাংলা)", "Tagore Novels", 3),
Q("'যোগাযোগ' এ মধুসূদন-কুমুদিনী দাম্পত্য সংকট দেখায়:", ["অর্থনৈতিক উদারতা", "ক্ষমতা-অহংকার বনাম নারীর আত্মমর্যাদা", "বিদেশ যাত্রা", "রোগ"], 1, "বিপ্রদাস বিপরীত মূল্যবোধের প্রতীক।", "Bengali (বাংলা)", "Tagore Novels", 3),
Q("'শেষের কবিতা'য় অমিত রায়ের বিখ্যাত ভূমিকা-বাক্য 'ফ্যাশানটা হল মুখোশ, স্টাইলটা হল মুখশ্রী' — থিম:", ["পোশাক বিজ্ঞাপন", "বাহ্য আড়ম্বর বনাম প্রকৃত রুচি-ব্যক্তিত্ব", "নাটক", "রাজনীতি"], 1, "অক্সফোর্ড-ফেরত অমিতের ব্যঙ্গ-দর্শন।", "Bengali (বাংলা)", "Tagore Novels", 2),

// ── Rekhachitra & Sansmaran ──
Q("हिंदी में 'रेखाचित्र' विधा की सिद्धहस्त लेखिका:", ["महादेवी वर्मा (अतीत के चलचित्र)", "सुभद्रा केवल कविता", "अमृता प्रीतम पंजाबी प्रमुख", "इस्मत"], 0, "शब्दों से चित्र खींचना ही रेखाचित्र।", "Hindi / हिन्दी", "रेखाचित्र", 1),
Q("'आवारा मसीहा' (शरच्चंद्र जीवनी) के लेखक:", ["विष्णु प्रभाकर", "अमृतलाल नागर", "रामविलास शर्मा निराला जीवनी", "कमलेश्वर"], 0, "विष्णु प्रभाकर की साहित्य अकादेमी-पुरस्कृत जीवनी।", "Hindi / हिन्दी", "जीवनी साहित्य", 2),
Q("'कलम का सिपाही' (प्रेमचंद जीवनी) किसने लिखी?", ["अमृत राय (प्रेमचंद के पुत्र)", "कमलेश्वर", "मदन गोपाल अंग्रेजी जीवनी भी उनकी", "अमृत राय हिंदी में प्रमुख"], 0, "अमृत राय — प्रेमचंद के सुपुत्र।", "Hindi / हिन्दी", "जीवनी साहित्य", 3),
Q("संस्मरण व यात्रा-वृत्तांत के लिए प्रसिद्ध राहुल सांकृत्यायन की आत्मकथात्मक यात्रा-कृति:", ["'मेरी जीवन यात्रा'", "केवल तिब्बत यात्रा", "वोल्गा से गंगा कहानी संग्रह उनकी", "जीवन यात्रा आत्मकथा स्वरूप"], 0, "महापंडित राहुल — घूमक्कड़ शास्त्र के प्रणेता।", "Hindi / हिन्दी", "संस्मरण", 3),
Q("'वोल्गा से गंगा' किसकी कहानी-यात्रा कृति है?", ["राहुल सांकृत्यायन", "यशपाल झूठा सच उनकी", "नागार्जुन", "अज्ञेय"], 0, "मानव-सभ्यता की यात्रा कहानियों में।", "Hindi / हिन्दी", "रेखाचित्र", 2),
Q("बनारसीदास चतुर्वेदी प्रसिद्ध हैं:", ["केवल कविता", "संस्मरण व पत्रकारिता (विशाल भारत संपादन)", "उपन्यास गोदान उत्तर", "नाटक"], 1, "संस्मरण-विधा के स्तंभ।", "Hindi / हिन्दी", "संस्मरण", 3),
Q("'पथ के साथी' संस्मरण किसका (महादेवी समकालीन कवियों पर)?", ["महादेवी वर्मा", "दिनकर आत्मकथा", "बच्चन क्या भूलूँ", "पंत लोकायतन"], 0, "निराला-पंत आदि के मार्मिक चित्र।", "Hindi / हिन्दी", "संस्मरण", 2),
Q("आत्मकथा व संस्मरण में मुख्य अंतर:", ["कोई नहीं", "आत्मकथा स्वयं के जीवन पर, संस्मरण दूसरों/घटनाओं की स्मृति-केंद्रित", "संस्मरण लंबा सदा", "आत्मकथा काल्पनिक"], 1, "स्मृति-लेखन की विधा-पहचान।", "Hindi / हिन्दी", "रेखाचित्र", 2),
];
