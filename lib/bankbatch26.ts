/* Apexia · Content Batch 27 — STEP 53. 104 ORIGINAL explained questions
   (13 sections ×8): algebra mastery, WB rivers & projects, 1857 & after,
   everyday chemistry, English vocabulary in context, reasoning mastery,
   WB GK depth, Bengali grammar, Hindi grammar, ICT pedagogy, banking &
   RBI economy, Fundamental Rights depth, sports & awards (static). */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 53", sourceType: "ORIGINAL", difficulty });

export const batch26Questions: BankQ[] = [
  /* ---------- Mathematics: Algebra (+8) ---------- */
  Q("If x + 1/x = 5, then x² + 1/x² =", ["23", "25", "27", "20"], 0, "Square both sides: x² + 2 + 1/x² = 25 → x² + 1/x² = 23.", "Mathematics", "Algebra", 3),
  Q("Solve: 3x − 7 = 2x + 5", ["x = 12", "x = 2", "x = −2", "x = 10"], 0, "3x − 2x = 5 + 7 → x = 12.", "Mathematics", "Algebra", 1),
  Q("(a + b)² − (a − b)² equals:", ["4ab", "2ab", "a² + b²", "0"], 0, "Expand: (a²+2ab+b²) − (a²−2ab+b²) = 4ab.", "Mathematics", "Algebra", 2),
  Q("If 2ˣ = 32, then x =", ["5", "4", "6", "16"], 0, "32 = 2⁵, so x = 5.", "Mathematics", "Algebra", 1),
  Q("Factorise: x² − 9", ["(x−3)(x+3)", "(x−9)(x+1)", "(x−3)²", "(x+3)²"], 0, "Difference of squares: a² − b² = (a−b)(a+b).", "Mathematics", "Algebra", 2),
  Q("The sum of two numbers is 40 and their difference is 10. The larger number is:", ["25", "30", "20", "15"], 0, "Larger = (40 + 10)/2 = 25. Shortcut worth memorising!", "Mathematics", "Algebra", 2),
  Q("If y = 3x and x = 4, then y² =", ["144", "12", "36", "81"], 0, "y = 12, so y² = 144.", "Mathematics", "Algebra", 1),
  Q("Which is a linear equation in one variable?", ["2x + 3 = 7", "x² + 1 = 5", "xy = 6", "x + y = 9"], 0, "One variable, power 1 — that is linear in one variable.", "Mathematics", "Algebra", 2),

  /* ---------- Reasoning (+8) ---------- */
  Q("Series: 3, 9, 27, 81, ?", ["243", "162", "108", "324"], 0, "Multiply by 3 each time (powers of 3).", "Reasoning", "Number Series", 1),
  Q("If CAT = 3120 (A=1…Z=26 positions joined), then DOG =", ["4157", "4167", "4158", "5147"], 0, "D=4, O=15, G=7 → 4-15-7. Read 4157.", "Reasoning", "Coding-Decoding", 3),
  Q("Odd one out: Apple, Mango, Banana, Potato", ["Potato", "Apple", "Mango", "Banana"], 0, "Potato is a vegetable (and grows underground); the rest are fruits.", "Reasoning", "Odd One Out", 1),
  Q("A man walks 5 km East, then 5 km North, then 5 km West. How far from start?", ["5 km", "15 km", "10 km", "0 km"], 0, "East and West cancel; he is 5 km North of start.", "Reasoning", "Direction Sense", 2),
  Q("Statement: All pens are books. All books are chairs. Conclusion: All pens are chairs.", ["True", "False", "Uncertain", "Opposite"], 0, "Pens ⊂ Books ⊂ Chairs — the chain holds.", "Reasoning", "Syllogism", 2),
  Q("If yesterday was Friday, what day is it after tomorrow?", ["Monday", "Tuesday", "Sunday", "Wednesday"], 0, "Today = Saturday; tomorrow Sunday; day after = Monday.", "Reasoning", "Calendar Logic", 2),
  Q("Find the missing number: 2, 6, 12, 20, 30, ?", ["42", "40", "36", "44"], 0, "Differences 4, 6, 8, 10 → next difference 12 → 42. Also n² + n pattern.", "Reasoning", "Number Series", 3),
  Q("Mirror image of 'APEX' (mirror on right side) will have the letters in order:", ["Reversed order, each letter laterally inverted", "Same order", "Upside down only", "Only colours change"], 0, "A vertical mirror reverses left–right order and flips each letter.", "Reasoning", "Mirror Image", 2),

  /* ---------- West Bengal Geography: Rivers & Projects (+8) ---------- */
  Q("The Farakka Barrage is built on which river?", ["Ganga", "Brahmaputra", "Damodar", "Teesta"], 0, "Farakka diverts Ganga water into the Bhagirathi-Hooghly via feeder canal.", "Geography (WB)", "Rivers & Projects", 2),
  Q("Mayurakshi, Ajay and Damodar are tributaries flowing through which plateau fringe region of WB?", ["Rarh region", "Sundarbans", "Dooars", "Barind"], 0, "These Chota Nagpur streams drain the Rarh western fringe.", "Geography (WB)", "Rivers & Projects", 2),
  Q("The Teesta rises from which glacier region?", ["Sikkim Himalaya", "Kangchenjunga ice cap", "Bhutan hills", "Tibet plateau"], 0, "Teesta originates in Sikkim near Tso Lhamo, draining to Brahmaputra.", "Geography (WB)", "Rivers & Projects", 3),
  Q("Bakreshwar is famous in WB for:", ["Hot springs & a thermal power plant", "Tea gardens", "A seaport", "Coal washeries"], 0, "Bakreshwar (Birbhum): hot springs + BkTPP thermal station.", "Geography (WB)", "Rivers & Projects", 2),
  Q("The 'Dangling' port city built on reclaimed Hooghly silt at the estuary is:", ["Haldia", "Digha", "Kakdwip town", "Sagar Island HQ"], 0, "Haldia Dock Complex grew as Kolkata's downstream satellite port.", "Geography (WB)", "Rivers & Projects", 2),
  Q("Bandel, Kolkata and Diamond Harbour stand on which river bank stretch?", ["Hooghly", "Ichhamati", "Mahananda", "Balason"], 0, "All are Hooghly-bank settlements.", "Geography (WB)", "Rivers & Projects", 1),
  Q("Which river forms much of the Bengal–Bangladesh border in Nadia/Murshidabad belt?", ["Padma & Ichhamati-Mathabhanga", "Teesta", "Subarnarekha", "Damodar"], 0, "The eastern border follows Padma and distributary border rivers.", "Geography (WB)", "Rivers & Projects", 3),
  Q("Irrigation in the 'Barind' tract (Malda/Dakshin Dinajpur) mainly depends on:", ["Mahananda river & groundwater/tanks", "Sea water", "Snowmelt canals", "Damodar canal only"], 0, "Barind's old alluvium upland uses Mahananda water, tanks and groundwater.", "Geography (WB)", "Rivers & Projects", 3),

  /* ---------- History: 1857 & After (+8) ---------- */
  Q("The Revolt of 1857 began at Meerut on:", ["10 May 1857", "29 March 1857", "1 January 1858", "23 June 1757"], 0, "Meerut sepoys rose on 10 May 1857 and marched to Delhi.", "History", "1857 & After", 2),
  Q("Mangal Pandey belonged to which regiment at Barrackpore?", ["34th Bengal Native Infantry", "19th Bengal Native Infantry", "Madras Regiment", "Gorkha Rifles"], 0, "Mangal Pandey of the 34th BNI attacked officers on 29 March 1857.", "History", "1857 & After", 3),
  Q("After 1857, by the Government of India Act 1858, India was governed by:", ["The British Crown via Secretary of State", "East India Company Board only", "Indian Councils alone", "The Mughal emperor"], 0, "Company rule ended; Crown rule began in 1858.", "History", "1857 & After", 2),
  Q("Rani Lakshmibai fought the British at:", ["Jhansi & Gwalior", "Only Delhi", "Only Kanpur", "Only Lucknow"], 0, "The Rani of Jhansi died fighting near Gwalior in June 1858.", "History", "1857 & After", 2),
  Q("The 'Doctrine of Lapse', a cause of 1857 resentment, was aggressively used by:", ["Lord Dalhousie", "Lord Canning", "Lord Ripon", "Lord Curzon"], 0, "Dalhousie's annexations (Satara, Jhansi, Nagpur...) angered princes.", "History", "1857 & After", 2),
  Q("Bahadur Shah Zafar, proclaimed emperor by 1857 rebels, was exiled to:", ["Rangoon (Yangon), Burma", "Andaman", "Cape Town", "Kabul"], 0, "Zafar was deported to Rangoon where he died in 1862.", "History", "1857 & After", 2),
  Q("The Indian Councils Act 1861 is remembered for:", ["Starting legislative councils' association of Indians (nominated)", "Full Indian Parliament", "Separate electorates", "Provincial autonomy"], 0, "1861 began (limited, nominated) Indian participation in law-making.", "History", "1857 & After", 3),
  Q("'Sepoy Mutiny' vs 'First War of Independence' debate is associated with which historian's 1909 book?", ["V. D. Savarkar ('The Indian War of Independence')", "R. C. Majumdar's sole official history", "Dadabhai Naoroji", "Surendranath Banerjee"], 0, "Savarkar's 1909 work popularised the 'First War of Independence' view.", "History", "1857 & After", 3),

  /* ---------- Polity: Fundamental Rights (+8) ---------- */
  Q("Fundamental Rights are contained in which Part of the Constitution?", ["Part III (Articles 12–35)", "Part IV", "Part II", "Part V"], 0, "Part III, Articles 12–35 — the 'Magna Carta' of India.", "Polity (Indian)", "Fundamental Rights", 1),
  Q("Article 14 guarantees:", ["Equality before law", "Freedom of religion", "Abolition of untouchability", "Right to education"], 0, "Article 14: equality before the law & equal protection of laws.", "Polity (Indian)", "Fundamental Rights", 1),
  Q("Untouchability is abolished by which Article?", ["Article 17", "Article 15", "Article 23", "Article 29"], 0, "Article 17 abolishes untouchability and forbids its practice.", "Polity (Indian)", "Fundamental Rights", 2),
  Q("The Right to Education (Article 21A) covers children of ages:", ["6–14 years", "0–6 years", "14–18 years", "6–18 years"], 0, "Free & compulsory education for 6–14 (86th Amendment, 2002).", "Polity (Indian)", "Fundamental Rights", 2),
  Q("Which writ is issued to release a person from unlawful detention?", ["Habeas Corpus", "Mandamus", "Quo Warranto", "Certiorari"], 0, "'Produce the body' — Habeas Corpus protects personal liberty (Art 32/226).", "Polity (Indian)", "Fundamental Rights", 2),
  Q("Fundamental Rights can be enforced directly in the Supreme Court under:", ["Article 32", "Article 226 only", "Article 368", "Article 51A"], 0, "Ambedkar called Article 32 the 'heart and soul' of the Constitution.", "Polity (Indian)", "Fundamental Rights", 2),
  Q("Which Fundamental Right was removed by the 44th Amendment (1978)?", ["Right to Property", "Right to Equality", "Right to Freedom", "Cultural Rights"], 0, "Property became a constitutional/legal right under Article 300A.", "Polity (Indian)", "Fundamental Rights", 3),
  Q("Article 19 freedoms are available to:", ["Citizens only", "All persons including foreigners", "Only government servants", "Only residents of UTs"], 0, "Articles 15, 16, 19, 29, 30 are citizen-specific; 14 & 21 cover all persons.", "Polity (Indian)", "Fundamental Rights", 3),

  /* ---------- Science: Everyday Chemistry (+8) ---------- */
  Q("The chemical name of common salt is:", ["Sodium chloride (NaCl)", "Sodium carbonate", "Calcium chloride", "Potassium nitrate"], 0, "Table salt = NaCl.", "General Science", "Everyday Chemistry", 1),
  Q("Washing soda is chemically:", ["Sodium carbonate (Na₂CO₃·10H₂O)", "Sodium bicarbonate", "Caustic soda NaOH", "Bleaching powder"], 0, "Washing soda = sodium carbonate decahydrate; baking soda is the bicarbonate.", "General Science", "Everyday Chemistry", 2),
  Q("Which gas is filled in balloons to make them rise (non-flammable choice)?", ["Helium", "Hydrogen (flammable)", "Oxygen", "Carbon dioxide"], 0, "Helium: light and inert — safe for balloons.", "General Science", "Everyday Chemistry", 1),
  Q("Vinegar used in pickles contains:", ["Acetic acid", "Citric acid only", "Hydrochloric acid", "Sulphuric acid"], 0, "Vinegar ≈ 5–8% acetic acid in water.", "General Science", "Everyday Chemistry", 1),
  Q("The pH of pure water at 25°C is:", ["7 (neutral)", "0", "14", "1"], 0, "Neutral pH = 7; below 7 acidic, above basic.", "General Science", "Everyday Chemistry", 1),
  Q("Rust on iron is chemically:", ["Hydrated iron(III) oxide (Fe₂O₃·xH₂O)", "Pure iron metal", "Iron sulphide always", "Iron carbonate only"], 0, "Rusting needs oxygen + moisture, forming hydrated ferric oxide.", "General Science", "Everyday Chemistry", 2),
  Q("Which metal is liquid at room temperature?", ["Mercury", "Lead", "Tin", "Aluminium"], 0, "Mercury (Hg) is the liquid metal of thermometers.", "General Science", "Everyday Chemistry", 2),
  Q("Dry ice is:", ["Solid carbon dioxide", "Frozen nitrogen", "Solid oxygen", "Ice with salt"], 0, "Dry ice sublimates directly to CO₂ gas at −78.5°C.", "General Science", "Everyday Chemistry", 2),

  /* ---------- English: Vocabulary in Context (+8) ---------- */
  Q("Choose the word closest in meaning to 'CANDID':", ["Frank", "Secretive", "Rude", "Clever"], 0, "Candid = truthful and straightforward; frank.", "English", "Vocabulary", 1),
  Q("Antonym of 'ANCIENT':", ["Modern", "Old", "Antique", "Primitive"], 0, "Ancient ↔ modern.", "English", "Vocabulary", 1),
  Q("'To bite the dust' means:", ["To fail or die", "To eat quickly", "To work in a field", "To hide"], 0, "Idiom: suffer defeat/failure (or die).", "English", "Idioms", 2),
  Q("One word: 'A person who speaks many languages'", ["Polyglot", "Bilingual", "Linguist", "Orator"], 0, "Polyglot = speaker of many languages.", "English", "One Word", 2),
  Q("Correct spelling:", ["Occurrence", "Occurance", "Ocurrence", "Occurrance"], 0, "O-c-c-u-r-r-e-n-c-e — double c, double r.", "English", "Spelling", 2),
  Q("Choose the correct sentence:", ["She has been reading since morning.", "She is reading since morning.", "She reads since morning.", "She have read since morning."], 0, "Duration from past → present perfect continuous 'has been reading'.", "English", "Grammar", 2),
  Q("'He is ___ honest man.' Correct article:", ["an", "a", "the", "no article"], 0, "'Honest' begins with a vowel sound (silent h) → 'an'.", "English", "Articles", 1),
  Q("Synonym of 'ABANDON':", ["Leave", "Keep", "Build", "Praise"], 0, "Abandon = give up/leave completely.", "English", "Vocabulary", 1),

  /* ---------- WB GK Depth (+8) ---------- */
  Q("The West Bengal State Animal is:", ["Fishing Cat (baghrol)", "Bengal Tiger", "Elephant", "Red Panda"], 0, "Fishing cat — also on Kolkata Police's old emblem; tiger is India's national animal.", "WB GK", "State Symbols", 3),
  Q("West Bengal's State Flower is:", ["Night-flowering Jasmine (Shefali / Shiuli)", "Marigold", "Lotus (national flower)", "Hibiscus"], 0, "Shefali (shiuli), the autumn Durga Puja-season flower.", "WB GK", "State Symbols", 2),
  Q("The West Bengal Legislative Assembly has how many elected seats (post-delimitation)?", ["294", "295", "288", "234"], 0, "294 elected seats; the nominated Anglo-Indian seat ended in 2020.", "WB GK", "Polity & Admin", 2),
  Q("How many districts are there in West Bengal (after the 2022 reorganisation announcements, commonly counted)?", ["23", "19", "20", "30"], 0, "23 districts has been the standard exam count; newer creations are being operationalised — check current official list in exams.", "WB GK", "Polity & Admin", 3),
  Q("The Kolkata Metro's first run (1984) was between:", ["Esplanade–Bhowanipore", "Dum Dum–Tollygunge", "Sealdah–Salt Lake", "Howrah–Esplanade"], 0, "India's first metro ran Esplanade–Bhowanipore in October 1984.", "WB GK", "Transport", 2),
  Q("'Pather Panchali' (1955) was Satyajit Ray's:", ["First feature film", "Last film", "Only documentary", "Colour remake"], 0, "Adaptation of Bibhutibhushan's novel — Ray's debut feature.", "WB GK", "Culture", 1),
  Q("Jorasanko Thakurbari is associated with which family?", ["Tagore family", "Ray family", "Sen family", "Ghosh family"], 0, "Jorasanko: the Tagore family home, now Rabindra Bharati University museum.", "WB GK", "Culture", 1),
  Q("The 'Battle of Plassey' (Palashi) was fought in which modern WB district?", ["Nadia", "Murshidabad district HQ at Berhampore separate", "Birbhum", "Hooghly"], 0, "Palashi (Plassey) lies in Nadia district on the Bhagirathi.", "WB GK", "History Places", 2),

  /* ---------- Bengali Grammar (+8) ---------- */
  Q("‘বিদ্যালয়’ শব্দটির সন্ধি বিচ্ছেদ:", ["বিদ্যা + আলয়", "বিদ্য + আলয়", "বিদ্যা + লয়", "বিদি + আলয়"], 0, "বিদ্যা + আলয় = বিদ্যালয় (স্বরসন্ধি)।", "Bengali / বাংলা", "ব্যাকরণ", 1),
  Q("‘মহাত্মা’ শব্দের সমাস:", ["বহুব্রীহি (মহান আত্মা যাঁর)", "দ্বন্দ্ব", "তৎপুরুষ মাত্র", "অব্যয়ীভাব"], 0, "‘মহান আত্মা যাঁর’—অন্য পদ প্রধান, তাই বহুব্রীহি।", "Bengali / বাংলা", "ব্যাকরণ", 2),
  Q("নিচের কোনটি তৎসম শব্দ?", ["চন্দ্র", "চাঁদ", "হাত", "কাজ"], 0, "চন্দ্র সরাসরি সংস্কৃত রূপে গৃহীত তৎসম; চাঁদ তার তদ্ভব।", "Bengali / বাংলা", "ব্যাকরণ", 2),
  Q("‘অগ্নি’ শব্দের প্রতিশব্দ নয় কোনটি?", ["জল", "অনল", "বহ্নি", "পাবক"], 0, "জল অগ্নির বিপরীত তত্ত্ব; বাকিগুলি অগ্নির প্রতিশব্দ।", "Bengali / বাংলা", "ব্যাকরণ", 1),
  Q("বাংলা বর্ণমালায় স্বরবর্ণ মোট:", ["১১টি", "১০টি", "১২টি", "৯টি"], 0, "অ থেকে ঔ পর্যন্ত ১১টি স্বরবর্ণ।", "Bengali / বাংলা", "ব্যাকরণ", 1),
  Q("‘সে বই পড়ছে’—এখানে ‘পড়ছে’ কোন কাল?", ["ঘটমান বর্তমান", "সাধারণ অতীত", "ভবিষ্যৎ", "পুরাঘটিত অতীত"], 0, "কাজ চলছে—ঘটমান বর্তমান কাল।", "Bengali / বাংলা", "ব্যাকরণ", 2),
  Q("‘মেঘনাদবধ কাব্য’-এর রচয়িতা:", ["মাইকেল মধুসূদন দত্ত", "হেমচন্দ্র বন্দ্যোপাধ্যায়", "নবীনচন্দ্র সেন", "রঙ্গলাল বন্দ্যোপাধ্যায়"], 0, "মধুসূদন দত্তের অমিত্রাক্ষর মহাকাব্য (১৮৬১)।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("বিপরীত শব্দ: ‘উদার’ → ?", ["সংকীর্ণ", "মহান", "দয়ালু", "বিশাল"], 0, "উদার × সংকীর্ণ (মনে/দৃষ্টিতে)।", "Bengali / বাংলা", "ব্যাকরণ", 1),

  /* ---------- Hindi Grammar (+8) ---------- */
  Q("'विद्या + आलय' का संधि-रूप:", ["विद्यालय", "विद्यआलय", "विदालय", "विद्यालाय"], 0, "दीर्घ स्वर संधि: आ + आ = आ।", "Hindi / हिन्दी", "व्याकरण", 1),
  Q("'राजपुत्र' में समास:", ["तत्पुरुष (राजा का पुत्र)", "द्वंद्व", "बहुव्रीहि", "अव्ययीभाव"], 0, "‘राजा का पुत्र’ — षष्ठी तत्पुरुष।", "Hindi / हिन्दी", "व्याकरण", 2),
  Q("क्रिया का मूल रूप कहलाता है:", ["धातु", "संज्ञा", "कारक", "सर्वनाम"], 0, "पढ़, लिख, जा — क्रिया की धातु।", "Hindi / हिन्दी", "व्याकरण", 1),
  Q("'कमल' का पर्यायवाची नहीं है:", ["मेघ", "पंकज", "नीरज", "सरोज"], 0, "मेघ = बादल; शेष कमल के पर्याय हैं (पंक/नीर/सर में जन्म)।", "Hindi / हिन्दी", "व्याकरण", 2),
  Q("विलोम शब्द: 'उन्नति' → ?", ["अवनति", "प्रगति", "विकास", "उत्थान"], 0, "उन्नति × अवनति।", "Hindi / हिन्दी", "व्याकरण", 1),
  Q("हिन्दी वर्णमाला में स्वर वर्ण:", ["11", "10", "13", "9"], 0, "अ से औ तक 11 स्वर (अं, अः अयोगवाह अलग)।", "Hindi / हिन्दी", "व्याकरण", 2),
  Q("'मोहन ने रोटी खाई' में 'ने' किसका चिह्न है?", ["कर्ता कारक (सकर्मक भूतकाल में)", "कर्म", "करण", "संप्रदान"], 0, "सकर्मक क्रिया के भूतकाल में कर्ता के साथ 'ने' आता है।", "Hindi / हिन्दी", "व्याकरण", 3),
  Q("तत्सम शब्द पहचानिए:", ["अग्नि", "आग", "कान", "खेत"], 0, "अग्नि संस्कृत रूप में यथावत गृहीत तत्सम है।", "Hindi / हिन्दी", "व्याकरण", 2),

  /* ---------- Pedagogy: ICT in Classroom (+8) ---------- */
  Q("In ICT pedagogy, 'flipped classroom' means:", ["Concepts at home via video, practice & doubt-work in class", "Chairs flipped daily", "Only online exams", "No teacher present"], 0, "Content delivery moves home; class time becomes active problem-solving.", "Pedagogy (Child Dev & Teaching)", "ICT Pedagogy", 2),
  Q("A smart class tool used to ask instant MCQs to the whole class mainly serves:", ["Real-time formative feedback", "Final certification", "Admission ranking", "Only entertainment"], 0, "Live polls reveal misconceptions instantly so teaching can adjust.", "Pedagogy (Child Dev & Teaching)", "ICT Pedagogy", 2),
  Q("'Multimedia learning' works best when:", ["Words + relevant visuals combined without clutter", "Maximum animations everywhere", "Only text walls", "Random sound effects"], 0, "Paivio dual coding: verbal + visual channels, minus distraction.", "Pedagogy (Child Dev & Teaching)", "ICT Pedagogy", 3),
  Q("For a first-generation learner with no home internet, the school-first digital strategy:", ["School device/lab based guided use, offline content packs", "Assume home Wi-Fi", "Skip digital entirely", "Only smartphone homework"], 0, "Equity-first: provide access at school, don't punish home poverty.", "Pedagogy (Child Dev & Teaching)", "ICT Pedagogy", 3),
  Q("An 'e-portfolio' of a student mainly stores:", ["Collection of student's works showing growth over time", "Only final marks", "Attendance only", "Parent biodata"], 0, "Works + reflections document learning journeys.", "Pedagogy (Child Dev & Teaching)", "ICT Pedagogy", 2),
  Q("Which is an open free resource type for teachers in India?", ["DIKSHA / SWAYAM open content", "Pirated PDFs", "Paid leaked papers", "Private group forwards"], 0, "Use official open platforms; avoid piracy & leaks.", "Pedagogy (Child Dev & Teaching)", "ICT Pedagogy", 2),
  Q("Password hygiene taught to children should stress:", ["Never share OTP/password; unique passwords", "Share with best friends", "Write on desk", "One password everywhere incl. bank"], 0, "Digital safety basics from primary classes.", "Pedagogy (Child Dev & Teaching)", "ICT Pedagogy", 1),
  Q("Screen-time guidance for young children emphasises:", ["Balanced, purposeful use with breaks & offline play", "Unlimited gaming", "Screens during meals always", "No books if tablet exists"], 0, "Quality + balance, not screen maximalism.", "Pedagogy (Child Dev & Teaching)", "ICT Pedagogy", 1),

  /* ---------- Economy: Banking & RBI (+8) ---------- */
  Q("The Reserve Bank of India was established in:", ["1935", "1947", "1950", "1936"], 0, "RBI Act 1934; RBI began operations 1 April 1935; nationalised 1949.", "Economy (India)", "Banking & RBI", 2),
  Q("'Repo rate' is the rate at which:", ["RBI lends to commercial banks against securities", "Banks lend to RBI (reverse repo)", "Public borrows from post office", "RBI buys gold"], 0, "Repo = RBI's lending rate to banks; key policy signal.", "Economy (India)", "Banking & RBI", 2),
  Q("CRR (Cash Reserve Ratio) requires banks to keep a share of deposits with:", ["RBI as cash balance", "Their own vault only", "Finance Ministry", "SEBI"], 0, "CRR balances sit with RBI; SLR is liquid assets held by banks.", "Economy (India)", "Banking & RBI", 3),
  Q("The Monetary Policy Committee (MPC) has how many members?", ["6 (3 RBI + 3 Govt nominees)", "5", "7 RBI only", "10"], 0, "Six-member MPC (since 2016) votes on the policy rate.", "Economy (India)", "Banking & RBI", 3),
  Q("'Jan Dhan' accounts primarily targeted:", ["Financial inclusion — zero-balance basic accounts", "Only corporate banking", "Foreign exchange trade", "Share market demat"], 0, "PMJDY (2014): bank account for every household.", "Economy (India)", "Banking & RBI", 1),
  Q("NABARD mainly refinances:", ["Agriculture & rural development credit", "Urban housing only", "Defence purchases", "Film finance"], 0, "NABARD (1982): apex refinance body for agriculture/rural sector.", "Economy (India)", "Banking & RBI", 2),
  Q("Which body insures bank deposits in India?", ["DICGC (RBI subsidiary, up to ₹5 lakh per depositor per bank)", "SEBI", "IRDAI for bank FDs", "NITI Aayog"], 0, "Deposit insurance limit ₹5 lakh since Feb 2020.", "Economy (India)", "Banking & RBI", 3),
  Q("'UPI' (Unified Payments Interface) was developed by:", ["NPCI", "RBI directly codes apps", "SEBI", "Indian Banks' Association alone"], 0, "NPCI built UPI (2016) for instant inter-bank mobile payments.", "Economy (India)", "Banking & RBI", 2),

  /* ---------- Sports & Awards (Static GK) (+8) ---------- */
  Q("How many players of a football team are on the field at once (per team)?", ["11", "9", "10", "12"], 0, "11 including the goalkeeper.", "General Awareness", "Sports & Awards", 1),
  Q("The first Indian woman to win an Olympic medal was:", ["Karnam Malleswari", "P. T. Usha", "Mary Kom", "Saina Nehwal"], 0, "Malleswari's bronze, Sydney 2000 — India's first female Olympic medallist.", "General Awareness", "Sports & Awards", 3),
  Q("'Dronacharya Award' is given to:", ["Outstanding coaches", "Players only", "Referees only", "Sports journalists"], 0, "Dronacharya honours coaches; Arjuna honours players.", "General Awareness", "Sports & Awards", 1),
  Q("India's highest sporting honour is now named:", ["Major Dhyan Chand Khel Ratna", "Arjuna Award", "Dronacharya Award", "Dhyan Chand Award"], 0, "Renamed in 2021 after hockey legend Dhyan Chand.", "General Awareness", "Sports & Awards", 2),
  Q("A cricket 'duck' means:", ["Batter out without scoring", "A century missed by 1", "Rain stopped play", "Free hit"], 0, "Zero runs on dismissal = duck (golden duck = first ball).", "General Awareness", "Sports & Awards", 1),
  Q("The 'Sourav Ganguly' era landmark — India's 2003 World Cup final was lost to:", ["Australia", "Pakistan", "Sri Lanka", "England"], 0, "Australia won the 2003 Johannesburg final.", "General Awareness", "Sports & Awards", 2),
  Q("Mohun Bagan's IFA Shield win over East Yorkshire Regiment was in:", ["1911", "1923", "1905", "1947"], 0, "1911: first Indian team to win the IFA Shield — nationalist icon moment.", "General Awareness", "Sports & Awards", 2),
  Q("'Bharat Ratna' was first awarded in the year:", ["1954", "1947", "1950", "1962"], 0, "Instituted 1954; first recipients included C. Rajagopalachari, Radhakrishnan, C. V. Raman.", "General Awareness", "Sports & Awards", 3),
];
