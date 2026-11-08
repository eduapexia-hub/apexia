// Apexia Step 86 — Content Batch 60: circle theorems / syllogism only-few / narration-voice mixed / Bengal newspapers history / Ashtapradhan / landmark amendments / metals-nonmetals / world literature / guidance-counselling / AI classroom / MGNREGA scenarios / Sukumar Ray / Bachchan. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch59Questions: BankQ[] = [
// ── Circle Theorems ──
Q("Angle in a semicircle is:", ["Acute", "Right angle (90°)", "Obtuse", "180°"], 1, "Thales theorem.", "Maths", "Circle Theorems", 1),
Q("Central angle is ___ the angle at circumference on same chord.", ["Equal", "Double", "Half", "Triple"], 1, "Centre = 2 × circumference angle.", "Maths", "Circle Theorems", 1),
Q("Opposite angles of cyclic quadrilateral sum to:", ["90°", "180°", "270°", "360°"], 1, "Supplementary pair.", "Maths", "Circle Theorems", 1),
Q("Tangent at a point is perpendicular to:", ["Chord", "Radius through point of contact", "Diameter only other", "Secant"], 1, "Radius ⟂ tangent.", "Maths", "Circle Theorems", 2),
Q("Two tangents from external point to circle are:", ["Unequal always", "Equal in length", "Perpendicular always", "Parallel"], 1, "Equal tangents theorem.", "Maths", "Circle Theorems", 2),
Q("If chord length equals radius, angle at centre is:", ["30°", "60° (equilateral triangle formed)", "90°", "120°"], 1, "Two radii + chord make equilateral.", "Maths", "Circle Theorems", 2),
Q("Alternate segment theorem: angle between tangent & chord equals angle in:", ["Centre", "Alternate segment", "Same segment only", "Opposite arc zero"], 1, "Key tangent theorem.", "Maths", "Circle Theorems", 3),
Q("Area of sector 60° radius 6 cm:", ["18.84 cm² approx (60/360×π×36)", "37.7", "113", "12"], 0, "(1/6)×3.1416×36 ≈ 18.85 cm².", "Maths", "Circle Theorems", 2),

// ── Syllogism: Only a Few Cases ──
Q("Statements: All pens are books. Some books are chairs. Conclusion: Some pens are chairs.", ["Follows", "Does not follow (no link pen-chair)", "Definite always", "Reverse"], 1, "Middle term undistributed — classic trap.", "Reasoning (বুদ্ধিমত্তা)", "Syllogism Advanced", 2),
Q("'Only a few A are B' in modern syllogism language means:", ["All A are B", "Some A are B AND some A are NOT B", "No A is B", "Only B are A"], 1, "Banking-pattern modern logic.", "Reasoning (বুদ্ধিমত্তা)", "Syllogism Advanced", 2),
Q("All cats are animals. Some animals are black. Conclusion: Some cats are black.", ["Sure", "Possible but not definite (doesn't follow as definite)", "Never possible", "All black are cats"], 1, "Exams: does not follow (definite).", "Reasoning (বুদ্ধিমত্তা)", "Syllogism Advanced", 2),
Q("No A is B. All B are C. Conclusion: Some C are not A.", ["Follows (the B part of C cannot be A)", "Fails", "All C not A", "Some A are C sure"], 0, "Definite via B⊂C but B∩A empty.", "Reasoning (বুদ্ধিমত্তা)", "Syllogism Advanced", 3),
Q("Some A are B. All B are C. Conclusion: Some A are C.", ["Follows", "Fails", "No A are C", "All A are C"], 0, "Chain works through B.", "Reasoning (বুদ্ধিমত্তা)", "Syllogism Advanced", 1),
Q("'Only A are B' converts to:", ["All B are A", "All A are B", "Some A are B only", "No B is A"], 0, "'Only' reverses in conversion.", "Reasoning (বুদ্ধিমত্তা)", "Syllogism Advanced", 3),
Q("Statements: All cups are plates. No plate is spoon. Conclusion: No cup is spoon.", ["Follows", "Fails", "Some cups are spoons", "All spoons are cups"], 0, "Cup⊂plate, plate∩spoon=∅.", "Reasoning (বুদ্ধিমত্তা)", "Syllogism Advanced", 2),
Q("Possibility conclusions in syllogism are accepted when:", ["Directly contradicted", "Not contradicted & not definite (possibility holds)", "Anything imagined", "Only negative given"], 1, "Modern exam convention.", "Reasoning (বুদ্ধিমত্তা)", "Syllogism Advanced", 3),

// ── Voice & Narration Mixed Test ──
Q("Narration: She said to me, 'I shall help you.' →", ["She told me that she would help me.", "She said me she will help.", "She told that I would help.", "She asked help."], 0, "Shall→would in reported speech.", "English", "Mixed Grammar", 2),
Q("Voice: 'The letter was written by him.' Active:", ["He wrote the letter.", "He writes letter by him.", "The letter wrote him.", "He has write letter."], 0, "Simple past active.", "English", "Mixed Grammar", 1),
Q("Narration: 'Let us go for a walk,' said he. Best reported:", ["He proposed that they should go for a walk.", "He said let us walk yesterday.", "He told go walk.", "He asked walk us."], 0, "Let us → proposed/suggested + should.", "English", "Mixed Grammar", 3),
Q("Voice: 'Close the window.' Passive:", ["Let the window be closed.", "Window closed you.", "The window is close.", "Let closed window be."], 0, "Imperative passive with Let.", "English", "Mixed Grammar", 2),
Q("Narration: He said, 'What a beautiful flower!' →", ["He exclaimed with joy that it was a very beautiful flower.", "He said what flower beautiful.", "He asked flower.", "He told a flower."], 0, "Exclamatory → exclaimed + statement form.", "English", "Mixed Grammar", 3),
Q("Voice: 'They are building a bridge.' →", ["A bridge is being built by them.", "A bridge built by them.", "Bridge is build by them.", "A bridge is built them now."], 0, "Present continuous passive: is being + V3.", "English", "Mixed Grammar", 2),
Q("Narration universal truth: He said, 'The sun rises in the east.' → tense:", ["Changed to rose", "Remains 'rises'", "Will rise", "Had risen"], 1, "Universal truths not backshifted.", "English", "Mixed Grammar", 1),
Q("Voice: 'One cannot please everybody.' best passive:", ["Everybody cannot be pleased (by one).", "Everybody cannot please.", "One cannot be pleased everybody.", "Please cannot everybody."], 0, "Object 'everybody' becomes subject.", "English", "Mixed Grammar", 3),

// ── Bengal Newspapers & Press History ──
Q("India's first newspaper (1780, Kolkata) 'Bengal Gazette' by:", ["James Augustus Hicky", "Rammohan Roy", "Marshman", "Derozio"], 0, "Hicky's Bengal Gazette — press era begins.", "West Bengal GK", "Press History", 1),
Q("Rammohan Roy's Persian journal (1822) was:", ["Sambad Kaumudi (Bengali)", "Mirat-ul-Akhbar (Persian)", "Amrita Bazar", "Som Prakash"], 1, "Sambad Kaumudi was his Bengali weekly.", "West Bengal GK", "Press History", 2),
Q("'Amrita Bazar Patrika' was founded (1868) by:", ["Sisir Kumar Ghosh & brothers", "Surendranath Banerjee", "Ananda Mohan", "Motilal"], 0, "From Jessore village paper to Kolkata daily legend (later English).", "West Bengal GK", "Press History", 3),
Q("'Som Prakash' (1858) linked with Vidyasagar & edited by:", ["Dwarakanath Vidyabhushan", "Bankim", "Akshay Datta directly editor", "Peary Chand"], 0, "Reformist Bengali weekly.", "West Bengal GK", "Press History", 3),
Q("First Bengali newspaper (1818) is considered:", ["Samachar Darpan (Serampore Mission)", "Sambad Pravakar later daily", "Bengal Gazette English", "Digdarshan magazine first Bengali periodical same year"], 0, "Samachar Darpan, Serampore Baptist Mission.", "West Bengal GK", "Press History", 2),
Q("'Bande Mataram' English paper in freedom movement was edited by:", ["Aurobindo Ghosh (with Bipin Pal founder line)", "Gandhi", "Tilak Kesari English", "Nehru"], 0, "Extremist voice from Kolkata (1906).", "West Bengal GK", "Press History", 2),
Q("'Anandabazar Patrika' founded in 1922 by:", ["Ashok Kumar Sarkar later editor line; founded by Suresh Chandra Majumdar & Prafulla Sarkar tradition", "ABP founded 1870 claim", "Tagore", "Vivekananda"], 0, "Started 1922 Holi day; grew Bengal's largest daily house.", "West Bengal GK", "Press History", 3),
Q("Vernacular Press Act (1878) by Lord Lytton targeted:", ["English papers", "Indian-language newspapers ( gagging act, repealed by Ripon)", "Only books", "Radio"], 1, "Amrita Bazar turned English overnight to escape it!", "West Bengal GK", "Press History", 2),

// ── Maratha Administration ──
Q("Shivaji's council of eight ministers called:", ["Navaratna", "Ashtapradhan", "Panchayat", "Sabha 9"], 1, "Peshwa chief among Ashtapradhan.", "History (ভারতের ইতিহাস)", "Maratha Administration", 1),
Q("'Chauth' tax claimed by Marathas was:", ["1/10", "One-fourth (25%) of revenue", "Half", "1/6"], 1, "Plus Sardeshmukhi extra 10%.", "History (ভারতের ইতিহাস)", "Maratha Administration", 2),
Q("Shivaji's coronation (1674) was at:", ["Raigad", "Pratapgad", "Sinhagad", "Pune"], 0, "Chhatrapati title at Raigad fort.", "History (ভারতের ইতিহাস)", "Maratha Administration", 1),
Q("The Peshwa who expanded Maratha power to North India (Bajirao I) famous for:", ["Losing Delhi", "Guerrilla speed & 'Hindu Pad Padshahi' drive, Battle of Palkhed", "Navy only", "Defeat at Panipat himself"], 1, "Never lost a battle (in popular count).", "History (ভারতের ইতিহাস)", "Maratha Administration", 2),
Q("Third Battle of Panipat (1761) Marathas fought against:", ["British", "Ahmad Shah Abdali (Durrani)", "Tipu", "Nizam alone only"], 1, "Sadashivrao Bhau led; catastrophe for Marathas.", "History (ভারতের ইতিহাস)", "Maratha Administration", 1),
Q("Shivaji's naval base/fleet recognition:", ["No navy", "Founder of Maratha navy (Sindhudurg sea fort)", "Only land forts", "British built for him"], 1, "'Father of Indian Navy' epithet in Maharashtra tradition.", "History (ভারতের ইতিহাস)", "Maratha Administration", 2),
Q("Balaji Vishwanath is credited as:", ["Last Peshwa", "Founder of Peshwa dominance (first powerful Peshwa)", "Enemy of Marathas", "Mughal diwan only"], 1, "Hereditary Peshwaship begins with his line.", "History (ভারতের ইতিহাস)", "Maratha Administration", 3),
Q("'Swarajya' in Shivaji's idea meant:", ["Foreign rule", "Self-rule of the land/people", "Only tax-free villages", "Temple rule"], 1, "'Hindavi Swarajya' founding ideal.", "History (ভারতের ইতিহাস)", "Maratha Administration", 1),

// ── Landmark Amendments Timeline ──
Q("First Amendment (1951) is famous for:", ["Right to property delete", "Ninth Schedule & reasonable restrictions additions", "Voting age", "GST"], 1, "Land reform laws shielded; Art 19 clauses widened.", "Polity (সংবিধান)", "Landmark Amendments", 2),
Q("24th Amendment (1971) asserted Parliament can:", ["Nothing", "Amend any part including Fundamental Rights (response to Golaknath)", "Dissolve SC", "Ban states"], 1, "Set stage for Kesavananda review.", "Polity (সংবিধান)", "Landmark Amendments", 3),
Q("42nd Amendment called 'Mini-Constitution' because:", ["Shortest", "Vast changes: Preamble words Socialist-Secular, duties, DPSP expansion", "Only one line", "State list only"], 1, "1976 Indira Gandhi era.", "Polity (সংবিধান)", "Landmark Amendments", 1),
Q("44th Amendment (1978) mainly:", ["Added duties", "Undid Emergency excesses; property to legal right; Art 20-21 non-suspendable", "Created GST", "Panchayats"], 1, "Janata government's rollback.", "Polity (সংবিধান)", "Landmark Amendments", 2),
Q("52nd Amendment (1985) relates to:", ["Panchayat", "Anti-defection (Tenth Schedule)", "GST", "Women reservation"], 1, "Rajiv Gandhi era reform.", "Polity (সংবিধান)", "Landmark Amendments", 1),
Q("86th Amendment gave:", ["Free food", "Art 21A free education 6-14", "Voting 18", "Right to property"], 1, "2002 — RTE Act 2009 followed.", "Polity (সংবিধান)", "Landmark Amendments", 1),
Q("97th Amendment (2011) gave constitutional status to:", ["Cooperative societies (Part IXB)", "Municipalities", "Tribunals", "Languages"], 0, "Cooperatives as right to form under Art 19.", "Polity (সংবিধান)", "Landmark Amendments", 3),
Q("106th Amendment (2023) is:", ["GST 2.0", "Nari Shakti Vandan — women's reservation in LS/Assemblies", "EWS", "One nation election implemented"], 1, "After census/delimitation effect.", "Polity (সংবিধান)", "Landmark Amendments", 2),

// ── Metals & Non-Metals ──
Q("Which non-metal is a good conductor of electricity?", ["Sulphur", "Graphite (carbon)", "Phosphorus", "Iodine"], 1, "Graphite's layered free electrons.", "Science (বিজ্ঞান)", "Metals & Non-Metals", 1),
Q("Metals are generally malleable meaning:", ["Break to powder", "Can be beaten into sheets", "Dissolve in water", "No shine"], 1, "Gold most malleable; ductile = wires.", "Science (বিজ্ঞান)", "Metals & Non-Metals", 1),
Q("Sodium is stored in kerosene because it:", ["Dissolves in kerosene", "Reacts violently with air & water", "Needs cold", "Evaporates in air light"], 1, "Alkali metal reactivity.", "Science (বিজ্ঞান)", "Metals & Non-Metals", 2),
Q("Galvanisation protects iron by coating with:", ["Copper", "Zinc", "Tin food cans only", "Lead paint"], 1, "Zinc sacrifices itself (sacrificial protection).", "Science (বিজ্ঞান)", "Metals & Non-Metals", 2),
Q("Aluminium is used for aircraft mainly for:", ["Heaviness", "Light yet strong alloys (duralumin)", "Cheap iron", "Magnetism"], 1, "Low density + corrosion resistance.", "Science (বিজ্ঞান)", "Metals & Non-Metals", 1),
Q("Non-metals generally form ___ oxides.", ["Basic", "Acidic (CO₂, SO₂)", "Neutral always", "No oxides"], 1, "Metals form basic oxides.", "Science (বিজ্ঞান)", "Metals & Non-Metals", 2),
Q("'Aqua regia' dissolves gold; it is mixture of:", ["H₂SO₄+HNO₃", "Conc. HCl & HNO₃ (3:1)", "Water+acid", "Vinegar+salt"], 1, "Royal water for noble metals.", "Science (বিজ্ঞান)", "Metals & Non-Metals", 3),
Q("Reactivity series top metal among options:", ["Copper", "Potassium", "Gold", "Silver"], 1, "K > Na > Ca > Mg > Al > Zn > Fe > Cu > Ag > Au.", "Science (বিজ্ঞান)", "Metals & Non-Metals", 2),

// ── World Literature Classics ──
Q("'Don Quixote' author:", ["Cervantes (Spain)", "Dante", "Homer", "Tolstoy"], 0, "First modern European novel (1605).", "General Knowledge", "World Literature", 2),
Q("Dante's epic describing hell-purgatory-heaven:", ["Divine Comedy", "Paradise Lost Milton", "Faust", "Iliad"], 0, "Italian masterpiece (Inferno most famous).", "General Knowledge", "World Literature", 2),
Q("'War and Peace' & 'Anna Karenina' by:", ["Dostoevsky", "Leo Tolstoy", "Chekhov stories fame", "Pushkin"], 1, "Russian giants — Crime & Punishment is Dostoevsky.", "General Knowledge", "World Literature", 2),
Q("Shakespeare's tragedy of the Moor of Venice:", ["Othello", "Hamlet Denmark", "Macbeth Scotland", "King Lear"], 0, "Iago the villain ensign.", "General Knowledge", "World Literature", 1),
Q("'Pride and Prejudice' author:", ["Jane Austen", "Bronte Emily (Wuthering)", "Dickens", "George Eliot Mary Ann"], 0, "Elizabeth Bennet & Mr. Darcy.", "General Knowledge", "World Literature", 2),
Q("'Les Misérables' by Victor Hugo is set in:", ["France (Jean Valjean)", "Italy", "Spain", "Russia"], 0, "Bread-stealing convict's redemption.", "General Knowledge", "World Literature", 3),
Q("Arabian Nights' frame storyteller:", ["Sinbad sailor only", "Scheherazade (Shahrazad)", "Ali Baba", "Aladdin"], 1, "1001 nights of cliffhanger tales.", "General Knowledge", "World Literature", 3),
Q("'The Little Prince' author:", ["Antoine de Saint-Exupéry (French)", "Jules Verne", "Hugo", "Camus"], 0, "Philosophical tale beloved worldwide.", "General Knowledge", "World Literature", 3),

// ── Guidance & Counselling ──
Q("Guidance differs from counselling as guidance is broader & counselling is:", ["Punishment", "Face-to-face helping relationship for personal problems", "Teaching subject", "Career only slogan"], 1, "Counselling is heart of guidance services.", "Pedagogy (शिक्षाशास्त्र)", "Guidance & Counselling", 2),
Q("Educational guidance helps students mainly:", ["Only jobs at 18", "Choose subjects/stream & study habits & solve learning problems", "Get gifts", "Change schools often"], 1, "Right stream after Class 10 choice support.", "Pedagogy (शिक्षाशास्त्र)", "Guidance & Counselling", 1),
Q("Vocational guidance considers student's:", ["Only marks rank", "Interest, aptitude, personality + job market", "Parents' dream only", "Height"], 1, "Tests like interest inventories help.", "Pedagogy (शिक्षाशास्त्र)", "Guidance & Counselling", 2),
Q("Non-directive counselling (Carl Rogers) core is:", ["Counsellor lectures", "Client-centred — counselee finds own solution with empathy", "Advice commands", "Hypnosis"], 1, "Unconditional positive regard.", "Pedagogy (शिक्षाशास्त्र)", "Guidance & Counselling", 3),
Q("Aptitude test measures:", ["Past learning only", "Potential ability to learn/do specific tasks", "Honesty", "Height IQ fixed only"], 1, "Vs achievement (already learned).", "Pedagogy (शिक्षাশাস্ত্র)", "Guidance & Counselling", 2),
Q("Group guidance technique best for common issues (exam stress talk) is:", ["Individual therapy", "Class talks, career conferences & orientation sessions", "Punishment", "Silence"], 1, "Economical for shared needs.", "Pedagogy (शिक्षाशास्त्र)", "Guidance & Counselling", 3),
Q("Confidentiality exception in school counselling:", ["Never break", "Risk of harm to self/others (safety overrides)", "Teacher curiosity", "Parent demand only gossip"], 1, "Child safety duty prevails.", "Pedagogy (शिक्षाशास्त्र)", "Guidance & Counselling", 3),
Q("Cumulative record card in guidance stores:", ["Only final marks", "Long-term profile: health, achievement, interests, behaviour", "Fees only", "Punishments list only"], 1, "Holistic student understanding.", "Pedagogy (शिक्षাশাস্ত্র)", "Guidance & Counselling", 2),

// ── AI in the Classroom ──
Q("Best teacher use of generative AI:", ["Let it teach alone", "Draft quizzes/explanations then teacher verifies & adapts", "Copy answers blindly", "Ban all tech forever realistic"], 1, "AI drafts, teacher decides.", "Computer & ICT", "AI in Education", 1),
Q("AI 'hallucination' means:", ["Robot dreaming", "Model confidently generates false facts/references", "System crash", "Slow net"], 1, "Always cross-check AI facts.", "Computer & ICT", "AI in Education", 2),
Q("Personalised learning apps mainly adjust:", ["Only colours", "Difficulty & pace by student responses (adaptive learning)", "Teacher salary", "Exam dates"], 1, "Mastery-based progression.", "Computer & ICT", "AI in Education", 1),
Q("Student data privacy rule for edtech apps:", ["Share all contacts ok", "Collect minimum, consent, no selling children's data", "Public marks", "No passwords"], 1, "DPDP & child safety norms.", "Computer & ICT", "AI in Education", 2),
Q("Speech-to-text & text-to-speech in class chiefly help:", ["Only toppers", "Learners with reading/writing disabilities (accessibility)", "No one", "Examiners"], 1, "Assistive tech per RPwD.", "Computer & ICT", "AI in Education", 1),
Q("Detecting AI-written homework fairly, teacher should prefer:", ["Accusing by gut", "Process evidence: drafts, oral follow-up & in-class writing", "Ban homework", "AI detector as sole proof"], 1, "Detectors err; viva reveals understanding.", "Computer & ICT", "AI in Education", 3),
Q("Smart classroom tools (DIKSHA, e-Pathshala) are:", ["Paid only foreign", "Government digital content platforms for school learning", "Games", "Bank apps"], 1, "NCERT's DIKSHA with WB content too.", "Computer & ICT", "AI in Education", 2),
Q("The irreplaceable teacher role vs AI:", ["Dictating notes", "Mentorship, values, motivation & human judgement", "Checking attendance fastest", "Printing"], 1, "Technology assists, teachers inspire.", "Computer & ICT", "AI in Education", 1),

// ── MGNREGA Deep Scenarios ──
Q("MGNREGA wage payment must be made within:", ["1 year", "15 days of work (delay compensation rule)", "6 months", "No timeline"], 1, "Timely wage is legal right; delay compensation applies.", "Economy (অর্থনীতি)", "MGNREGA", 2),
Q("MGNREGA works must be approved by:", ["Contractor", "Gram Sabha recommendation & Gram Panchayat plan", "District collector alone secretly", "MP alone"], 1, "Bottom-up shelf of works.", "Economy (অর্থনীতি)", "MGNREGA", 2),
Q("At least what fraction of MGNREGA workers should be women (statutory design)?", ["10%", "One-third", "Half law exact", "No provision"], 1, "Actual women's share often above 50%.", "Economy (অর্থনীতি)", "MGNREGA", 2),
Q("MGNREGA unemployment allowance payable if work not given within 15 days of demand:", ["No such rule", "At least 1/4 wages first 30 days (then 1/2)", "Full year salary", "₹10 total"], 1, "Right to work enforceability.", "Economy (অর্থনীতি)", "MGNREGA", 3),
Q("Social audit in MGNREGA means:", ["Bank audit only", "Public verification of works & records by Gram Sabha", "CAG only Delhi", "Contractor self check enough"], 1, "Jan Sunwai transparency.", "Economy (অর্থনীতি)", "MGNREGA", 3),
Q("Permissible MGNREGA works focus mainly on:", ["Office buildings", "Water conservation, rural connectivity, land development (assets)", "Metro rail", "Airports"], 1, "Durable rural assets & drought proofing.", "Economy (অর্থনীতি)", "MGNREGA", 1),
Q("Job card in MGNREGA is issued to:", ["Only men head", "Household (adult members listed, photo) free of cost", "Contractor", "Bank"], 1, "Legal work entitlement document.", "Economy (অর্থনীতি)", "MGNREGA", 1),
Q("Wage : material ratio norm at district level MGNREGA:", ["50:50", "60:40 (labour : material)", "90:10", "Only wages no material"], 1, "Labour-intensive design check.", "Economy (অর্থনীতি)", "MGNREGA", 3),

// ── Sukumar Ray ──
Q("'আবোল তাবোল' (1923) এর রচয়িতা:", ["সুকুমার রায়", "উপেন্দ্রকিশোর", "সত্যজিৎ রায়", "লীলা মজুমদার"], 0, "বাংলা ননসেন্স ছড়ার শিখর — মরণোত্তর প্রকাশ।", "Bengali (বাংলা)", "Sukumar Ray", 1),
Q("'হযবরল' কোন প্রাণীর বিচিত্র সভা-সংলাপ কেন্দ্রিক?", ["বিড়াল-কাক-বুড়োদের উদ্ভট জগৎ (ননসেন্স গদ্য)", "সিংহ", "হাতি", "কচ্ছপ"], 0, "হযবরল — বাংলা সাহিত্যের অ্যালিস-ধাঁচের বিস্ময়।", "Bengali (বাংলা)", "Sukumar Ray", 2),
Q("সুকুমার রায়ের পিতা:", ["উপেন্দ্রকিশোর রায়চৌধুরী ('টুনটুনির বই', সন্দেশ পত্রিকা)", "সত্যজিৎ", "রবীন্দ্রনাথ", "দ্বিজেন্দ্রলাল"], 0, "সন্দেশ পত্রিকা (1913) উপেন্দ্রকিশোরের সৃষ্টি।", "Bengali (বাংলা)", "Sukumar Ray", 1),
Q("'পাগলা দাশু' চরিত্রের স্রষ্টা:", ["সুকুমার রায়", "শিবরাম", "নারায়ণ গঙ্গোপাধ্যায় টেনিদা তাঁর", "প্রেমেন্দ্র মিত্র ঘনাদা"], 0, "স্কুলজীবনের দুষ্টু-মিষ্টি দাশু।", "Bengali (বাংলা)", "Sukumar Ray", 1),
Q("সন্দেশ পত্রিকা পুনরুজ্জীবিত করেন পরে:", ["সত্যজিৎ রায় (1961)", "সুকুমার নিজে 1930", "লীলা একা মালিক", "কেউ না"], 0, "সত্যজিৎ-সুভাষ মুখোপাধ্যায় সম্পাদনায় নবজীবন।", "Bengali (বাংলা)", "Sukumar Ray", 2),
Q("সুকুমার রায়ের বিখ্যাত ছড়া-চরিত্র 'কাঠবুড়ো', 'হুঁকোমুখো হ্যাংলা' কোন বইয়ের?", ["আবোল তাবোল", "লক্ষ্মণের শক্তিশেল নাটক তাঁর", "খাই খাই তাঁরই সংকলন", "সব কটি আবোল তাবোল যুগের আবহ"], 0, "আবোল তাবোলের অদ্ভুত গ্যালারি।", "Bengali (বাংলা)", "Sukumar Ray", 3),
Q("সুকুমার রায় পেশাগতভাবে ছিলেন:", ["ডাক্তার", "মুদ্রণ-প্রযুক্তিবিদ ও আলোকচিত্রী (ইংল্যান্ডে প্রশিক্ষণ)", "শিক্ষক শুধু", "উকিল"], 1, "হাফটোন মুদ্রণে গবেষণা-খ্যাতি।", "Bengali (বাংলা)", "Sukumar Ray", 3),
Q("'লক্ষ্মণের শক্তিশেল' সুকুমার রায়ের:", ["পৌরাণিক নাটক-প্যারোডি (শিশু নাট্য)", "উপন্যাস", "ভ্রমণ", "প্রবন্ধ"], 0, "রামায়ণের হাস্য-পুনর্লিখন শিশুদের জন্য।", "Bengali (বাংলা)", "Sukumar Ray", 2),

// ── Harivansh Rai Bachchan ──
Q("'मधुशाला' की प्रतीक-त्रयी:", ["हाला (मदिरा), प्याला, साकी", "केवल शराब", "नदी-नाव-नाविक", "दीप-बाती-तेल"], 0, "रुबाई छंद में जीवन-दर्शन का रूपक।", "Hindi / हिन्दी", "बच्चन", 1),
Q("बच्चन की आत्मकथा के खंडों में पहला:", ["'क्या भूलूँ क्या याद करूँ'", "नीड़ का निर्माण फिर", "बसेरे से दूर", "दशद्वार से सोपान तक"], 0, "चार खंडों की प्रसिद्ध आत्मकथा-श्रृंखला।", "Hindi / हिन्दी", "बच्चन", 2),
Q("'अग्निपथ' कविता का आह्वान:", ["हार मानने", "कठिन पथ पर अडिग चलने (तू न थकेगा कभी...)", "विश्राम", "धन"], 1, "'अग्निपथ! अग्निपथ! अग्निपथ!' — संघर्ष-ज्योति।", "Hindi / हिन्दी", "बच्चन", 1),
Q("बच्चन किस विश्वविद्यालय में अंग्रेजी के प्राध्यापक रहे?", ["दिल्ली", "इलाहाबाद विश्वविद्यालय", "काशी", "लखनऊ"], 1, "कैम्ब्रिज से येats पर पीएचडी भी की।", "Hindi / हिन्दी", "बच्चन", 3),
Q("'मधुबाला', 'मधुकलश' किस काव्य-श्रृंखला के साथ जुड़े?", ["मधुशाला-त्रयी (मधु-श्रृंखला)", "कामायनी त्रयी", "यामा", "तार सप्तक"], 0, "मधु-त्रयी: मधुशाला, मधुबाला, मधुकलश।", "Hindi / हिन्दी", "बच्चन", 2),
Q("बच्चन ने विदेश मंत्रालय में कार्य किया — किस पद-क्षेत्र में?", ["राजदूत", "हिंदी विशेषज्ञ/राजभाषा अधिकारी रूप में", "सैनिक", "वैज्ञानिक"], 1, "नेहरू के आग्रह पर राजभाषा सेवा।", "Hindi / हिन्दी", "बच्चन", 3),
Q("'जो बीत गई सो बात गई' किसकी पंक्तियाँ?", ["बच्चन", "दिनकर", "निराला", "पंत"], 0, "अतीत से मुक्ति का संदेश गीत।", "Hindi / हिन्दी", "बच्चन", 2),
Q("हरिवंश राय बच्चन को साहित्य अकादमी पुरस्कार (1968) किस कृति पर मिला?", ["मधुशाला", "दो चट्टानें", "यामा", "कामायनी"], 1, "'दो चट्टानें' (1965) काव्य-संग्रह पर साहित्य अकादमी पुरस्कार मिला।", "Hindi / हिन्दी", "बच्चन", 3),
];
