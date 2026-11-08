// Apexia Step 76 — Content Batch 50: averages advanced / clocks / idioms / WB fairs / 1857 deep / Supreme Court deep / human eye / defence / multiple intelligences / AI basics / poverty-unemployment / Tarashankar / Nagarjun. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch49Questions: BankQ[] = [
// ── Averages Advanced ──
Q("Average of first 20 even numbers is:", ["20", "21", "19", "22"], 1, "First n even numbers average = n+1 = 21.", "Maths", "Averages Advanced", 1),
Q("Average age of 30 students is 15. Including the teacher it becomes 16. Teacher's age?", ["45", "46", "31", "47"], 1, "31×16 − 30×15 = 496−450 = 46 years.", "Maths", "Averages Advanced", 2),
Q("A batsman's average after 11 innings is 40; after 12th it rises to 42. His 12th innings score?", ["64", "60", "66", "62"], 0, "12×42 − 11×40 = 504−440 = 64.", "Maths", "Averages Advanced", 2),
Q("Average of 5 numbers is 27. If one number (37) is removed, new average?", ["24", "24.5", "25", "26"], 1, "Total 135; remaining 98 over 4 = 24.5.", "Maths", "Averages Advanced", 2),
Q("Average temperature Mon–Thu is 38°, Tue–Fri is 40°, Monday is 30°. Friday's temperature?", ["38°", "40°", "36°", "42°"], 0, "Fri = 4×40 − (4×38 − 30) = 160−122 = 38°.", "Maths", "Averages Advanced", 3),
Q("Replacing a 50 kg man raises group average (8 men) by 2 kg. New man's weight?", ["66 kg", "64 kg", "52 kg", "68 kg"], 0, "Increase total 8×2=16; new = 50+16 = 66 kg.", "Maths", "Averages Advanced", 3),
Q("Average of squares of first 5 natural numbers:", ["11", "15", "9", "13"], 0, "(1+4+9+16+25)/5 = 55/5 = 11.", "Maths", "Averages Advanced", 2),
Q("Nine numbers average 50; first five average 54, last three average 52. Sixth number?", ["24", "42", "36", "50"], 0, "450 − 270 − 156 = 24.", "Maths", "Averages Advanced", 3),

// ── Clock Reasoning ──
Q("Angle between clock hands at 3:00:", ["180°", "90°", "0°", "120°"], 1, "3 hours × 30° = 90°.", "Reasoning (বুদ্ধিমত্তা)", "Clocks", 1),
Q("Angle at 6:30 (smaller angle):", ["0°", "15°", "30°", "45°"], 1, "Hour hand past 6 by 15°, minute at 6 → angle 15°.", "Reasoning (বুদ্ধিমত্তা)", "Clocks", 2),
Q("At what time between 4 & 5 do hands coincide (approx)?", ["4:20", "4:21 9/11 min", "4:25", "4:15"], 1, "t = 60×4/11 = 21 9/11 min past 4.", "Reasoning (বুদ্ধিমত্তা)", "Clocks", 3),
Q("In 24 hours, clock hands coincide how many times?", ["24", "22", "12", "44"], 1, "11 times per 12 hours → 22 per day.", "Reasoning (বুদ্ধিমত্তা)", "Clocks", 2),
Q("A clock gaining 5 minutes per hour shows 7 AM correct time Monday; what will it show at 7 AM next day (actual)?", ["7 AM", "9 AM", "5 AM", "8 PM"], 1, "Gain 24×5 = 120 min = 2 hours → shows 9 AM.", "Reasoning (বুদ্ধিমত্তা)", "Clocks", 2),
Q("Mirror image of a clock showing 3:15 reads:", ["8:45", "9:45", "8:15", "3:45"], 0, "Mirror time = 11:60 − 3:15 = 8:45.", "Reasoning (বুদ্ধিমত্তা)", "Clocks", 2),
Q("Hands are opposite (180°) how many times in 12 hours?", ["12", "11", "10", "6"], 1, "Opposition occurs 11 times per 12-hour cycle.", "Reasoning (বুদ্ধিমত্তা)", "Clocks", 3),
Q("If a watch shows 10:10 in a mirror, actual time?", ["1:50", "2:50", "10:50", "1:10"], 0, "11:60 − 10:10 = 1:50.", "Reasoning (বুদ্ধিমত্তা)", "Clocks", 2),

// ── Idioms & Phrases ──
Q("Idiom: 'To bite the dust' means:", ["Eat quickly", "To fail or be defeated", "To work hard", "To hide"], 1, "Bite the dust = fall/fail.", "English", "Idioms", 1),
Q("'A blessing in disguise' means:", ["A hidden curse", "A hidden benefit in apparent bad luck", "A religious gift", "A secret plan"], 1, "Good outcome hidden inside misfortune.", "English", "Idioms", 1),
Q("'To burn the midnight oil' means:", ["Waste oil", "Work/study late into the night", "Celebrate Diwali", "Cook at night"], 1, "Study till late night — exam-favourite idiom!", "English", "Idioms", 1),
Q("'Red tape' refers to:", ["Decoration", "Excessive official rules & delay", "Danger sign", "Communist party"], 1, "Red tape = bureaucratic delay (files tied in red ribbon).", "English", "Idioms", 2),
Q("'To bell the cat' means:", ["Train a pet", "Do a dangerous/risky task for others", "Ring a bell", "Chase mice"], 1, "From fable: mice planned, none dared bell the cat.", "English", "Idioms", 2),
Q("'His argument doesn't hold water' means:", ["Argument is logical/sound? No — it is not reasonable or convincing", "Argument is wet", "Argument about rivers", "Argument is emotional"], 0, "Doesn't hold water = cannot stand scrutiny.", "English", "Idioms", 2),
Q("'To add fuel to the fire' means:", ["Cook food", "Make a bad situation worse", "Light a lamp", "Save energy"], 1, "Provoking anger further.", "English", "Idioms", 1),
Q("'A man of letters' is:", ["Postman", "A scholar/writer", "Letter writer by job", "Calligrapher only"], 1, "Man of letters = literary scholar.", "English", "Idioms", 2),

// ── West Bengal Fairs & Festivals Deep ──
Q("Gangasagar Mela is held at Sagar Island on:", ["Durga Puja", "Makar Sankranti (mid-January)", "Poila Boishakh", "Rath Yatra"], 1, "Lakhs bathe at Ganga-Bay confluence on Makar Sankranti.", "West Bengal GK", "Fairs of Bengal", 1),
Q("The famous 'Poush Mela' was started at Santiniketan by:", ["Rabindranath", "Debendranath Tagore", "Rathindranath", "Kshitimohan Sen"], 1, "Debendranath started Poush Mela (1894) for Brahmo fair & rural crafts.", "West Bengal GK", "Fairs of Bengal", 2),
Q("Kenduli Mela (Birbhum) celebrates Baul culture at the birthplace of poet:", ["Lalon", "Jaydev (Gitagovindam author)", "Chandidas", "Hason Raja"], 1, "Kenduli — Jaydev's village; Bauls gather on Makar Sankranti.", "West Bengal GK", "Fairs of Bengal", 3),
Q("Tusu festival is mainly celebrated by tribal communities of:", ["Darjeeling hills", "Purulia-Jhargram (western WB)", "Sundarbans", "Kolkata"], 1, "Tusu — harvest goddess songs in Manbhum region, Makar time.", "West Bengal GK", "Fairs of Bengal", 2),
Q("Charak Mela (Gajan) is dedicated to:", ["Shiva (end of Chaitra)", "Durga", "Krishna", "Manasa"], 0, "Chaitra Sankranti Charak — Shiva devotees' austerity festival.", "West Bengal GK", "Fairs of Bengal", 2),
Q("Jhapan festival in Bankura-Purulia is linked to:", ["Manasa (snake goddess) with snake charmers", "Tusu", "Karam", "Bhadu"], 0, "Jhapan — Manasa worship in snake-prone Rarh Bengal.", "West Bengal GK", "Fairs of Bengal", 3),
Q("Bera festival at Murshidabad, floating lamps on Bhagirathi, honours:", ["Khwaja Khizr (water saint)", "Shiva", "Durga", "Tusu"], 0, "Bera Bhasan — syncretic river festival of Murshidabad.", "West Bengal GK", "Fairs of Bengal", 3),
Q("Kolkata Book Fair (Boi Mela) is the world's largest:", ["Trade fair", "Non-trade (public attendance) book fair", "Children's fair", "Online fair"], 1, "Among the world's largest attended book fairs (since 1976).", "West Bengal GK", "Fairs of Bengal", 2),

// ── Revolt of 1857 Deep ──
Q("The immediate spark of 1857 was:", ["Rowlatt Act", "Greased cartridges (Enfield rifle)", "Salt tax", "Doctrine of Lapse only"], 1, "Cow/pig fat cartridge rumour at Barrackpore-Meerut.", "History (ভারতের ইতিহাস)", "Revolt 1857", 1),
Q("Mangal Pandey's Barrackpore incident occurred on:", ["10 May 1857", "29 March 1857", "15 Aug 1857", "1 Jan 1858"], 1, "Mangal Pandey attacked British officers; hanged 8 April.", "History (ভারতের ইতিহাস)", "Revolt 1857", 2),
Q("Rani Lakshmibai died fighting at:", ["Lucknow", "Gwalior (June 1858)", "Jhansi fort", "Kanpur"], 1, "Died near Gwalior; Hugh Rose called her the most dangerous rebel leader.", "History (ভারতের ইতিহাস)", "Revolt 1857", 2),
Q("Tantia Tope was the brilliant guerrilla commander of:", ["Nana Saheb (Kanpur)", "Bahadur Shah", "Kunwar Singh", "Begum Hazrat Mahal"], 0, "Tantia Tope — Nana Saheb's commander, betrayed & hanged 1859.", "History (ভারতের ইতিহাস)", "Revolt 1857", 2),
Q("Kunwar Singh (80-year-old hero) led the revolt in:", ["Awadh", "Bihar (Arrah/Jagdishpur)", "Bengal", "Delhi"], 1, "Rajput zamindar of Jagdishpur, Bihar.", "History (ভারতের ইতিহাস)", "Revolt 1857", 2),
Q("After 1857, the British Crown's rule began with Queen Victoria's Proclamation at:", ["Delhi", "Allahabad (1 Nov 1858)", "Calcutta", "Bombay"], 1, "Also promised no further annexation & religious non-interference.", "History (ভারতের ইতিহাস)", "Revolt 1857", 2),
Q("Which region largely did NOT join the revolt, supplying troops to British?", ["Awadh", "Punjab & Gorkha (Nepal) regiments supported British", "Rohilkhand", "Jhansi"], 1, "Punjab, Sindh & Madras-Bombay armies mostly loyal — a reason it failed.", "History (ভারতের ইতিহাস)", "Revolt 1857", 3),
Q("'The First War of Independence' phrase for 1857 was popularised by:", ["R.C. Majumdar", "V.D. Savarkar (1909 book)", "Karl Marx only", "S.N. Sen"], 1, "Savarkar's banned book 'The Indian War of Independence'.", "History (ভারতের ইতিহাস)", "Revolt 1857", 3),

// ── Supreme Court Deep ──
Q("Supreme Court judges retire at age:", ["62", "65", "60", "70"], 1, "SC 65; High Court 62.", "Polity (সংবিধান)", "Supreme Court", 1),
Q("The 'Collegium' system appoints judges based on:", ["Constitution Article 124 text word", "Supreme Court judgments (Three Judges Cases)", "Parliament Act", "President's rule"], 1, "Evolved via 1981-1998 Judges Cases; NJAC (99th Amdt) struck down 2015.", "Polity (সংবিধান)", "Supreme Court", 3),
Q("Original jurisdiction (Centre-State disputes) of SC is Article:", ["131", "32", "136", "143"], 0, "Art 131; Art 32 for FR writs.", "Polity (সংবিধান)", "Supreme Court", 2),
Q("Article 136 gives SC the discretionary power of:", ["Advisory opinion", "Special leave to appeal (SLP)", "Original suits", "Election disputes"], 1, "SLP from any court/tribunal (except military).", "Polity (সংবিধান)", "Supreme Court", 2),
Q("The President seeks SC's advisory opinion under Article:", ["143", "141", "137", "134"], 0, "Advisory jurisdiction — opinion not binding per precedent pattern.", "Polity (সংবিধান)", "Supreme Court", 2),
Q("'Law declared by SC is binding on all courts' — Article:", ["141", "144", "142", "139"], 0, "Art 141; Art 142 = complete justice power.", "Polity (সংবিধান)", "Supreme Court", 2),
Q("First woman judge of Supreme Court of India:", ["Leila Seth", "M. Fathima Beevi (1989)", "Indira Banerjee", "Ruma Pal (HC)"], 1, "Justice Fathima Beevi (1989); Leila Seth was first woman HC Chief Justice.", "Polity (সংবিধান)", "Supreme Court", 3),
Q("Public Interest Litigation (PIL) in India was pioneered under Chief Justice:", ["Y.V. Chandrachud", "P.N. Bhagwati", "H.J. Kania", "Earl Warren"], 1, "Bhagwati era expanded locus standi (Hussainara Khatoon etc.).", "Polity (সংবিধান)", "Supreme Court", 3),

// ── Human Eye & Vision ──
Q("The image formed on the retina of the human eye is:", ["Virtual & erect", "Real & inverted", "Virtual & inverted", "Real & erect"], 1, "Brain interprets it upright; lens makes real inverted image.", "Science (বিজ্ঞান)", "Human Eye", 1),
Q("Myopia (short sight) is corrected by:", ["Convex lens", "Concave (diverging) lens", "Cylindrical lens", "Bifocal only"], 1, "Myopia: image before retina; concave lens diverges rays.", "Science (বিজ্ঞান)", "Human Eye", 1),
Q("The part controlling the amount of light entering the eye:", ["Cornea", "Iris (pupil size)", "Lens", "Retina"], 1, "Iris adjusts pupil like camera aperture.", "Science (বিজ্ঞান)", "Human Eye", 1),
Q("Colour vision is detected by retinal cells called:", ["Rods", "Cones", "Bipolar cells", "Ganglion"], 1, "Cones (colour, bright light); rods (dim light).", "Science (বিজ্ঞান)", "Human Eye", 2),
Q("Least distance of distinct vision for a normal young eye:", ["10 cm", "25 cm", "50 cm", "Infinite"], 1, "Near point ≈ 25 cm.", "Science (বিজ্ঞান)", "Human Eye", 1),
Q("Presbyopia (old-age far problem) is corrected by:", ["Concave lens", "Bifocal lenses", "Plane glass", "Convex only single"], 1, "Bifocals handle both near & far defects.", "Science (বিজ্ঞান)", "Human Eye", 2),
Q("Astigmatism is corrected using:", ["Spherical lens", "Cylindrical lens", "Prism", "Concave mirror"], 1, "Unequal corneal curvature → cylindrical correction.", "Science (বিজ্ঞান)", "Human Eye", 2),
Q("Persistence of vision in human eye is about:", ["1 second", "1/16 second (basis of cinema)", "1 minute", "Half second"], 1, "24 frames/sec films appear continuous.", "Science (বিজ্ঞান)", "Human Eye", 3),

// ── Indian Defence Forces ──
Q("Supreme Commander of Indian Armed Forces:", ["Defence Minister", "President of India", "Chief of Defence Staff", "Army Chief"], 1, "Art 53 — President; CDS is principal military adviser.", "General Knowledge", "Defence", 1),
Q("India's first Chief of Defence Staff (CDS, 2020):", ["Bipin Rawat", "M.M. Naravane", "Karambir Singh", "R.K.S. Bhadauria"], 0, "Gen. Bipin Rawat (2020-2021).", "General Knowledge", "Defence", 2),
Q("Indian Navy Day (4 December) marks:", ["Navy's founding", "1971 attack on Karachi harbour (Operation Trident)", "First ship launch", "Kargil victory"], 1, "4 Dec 1971 — missile boats struck Karachi.", "General Knowledge", "Defence", 2),
Q("'Tejas' is India's:", ["Tank", "Indigenous light combat aircraft", "Submarine", "Missile ship"], 1, "HAL Tejas — single-engine multirole fighter.", "General Knowledge", "Defence", 2),
Q("Agni, Prithvi, BrahMos are:", ["Ships", "Indian missiles (BrahMos = India-Russia supersonic cruise)", "Tanks", "Rifles"], 1, "IGMDP built Agni/Prithvi series.", "General Knowledge", "Defence", 1),
Q("BSF mainly guards borders with:", ["China only", "Pakistan & Bangladesh", "Nepal only", "Myanmar only"], 1, "BSF (1965); ITBP guards China border; SSB Nepal-Bhutan.", "General Knowledge", "Defence", 2),
Q("INS Vikrant (IAC-1) significance:", ["First submarine", "First indigenously built aircraft carrier", "First destroyer", "Hospital ship"], 1, "Commissioned 2022, built at Cochin Shipyard.", "General Knowledge", "Defence", 3),
Q("'Kargil Vijay Diwas' is observed on:", ["26 July", "15 August", "3 December", "16 December"], 0, "26 July 1999 — Operation Vijay success.", "General Knowledge", "Defence", 1),

// ── Multiple Intelligences ──
Q("Howard Gardner proposed the theory of:", ["Conditioning", "Multiple Intelligences (1983)", "Two factors", "Hierarchy of needs"], 1, "'Frames of Mind' — linguistic, musical, bodily-kinaesthetic, interpersonal etc.", "Pedagogy (शिक्षाशास्त्र)", "Multiple Intelligences", 1),
Q("A child learns best by dancing/acting (learning through movement) shows strong:", ["Logical intelligence", "Bodily-kinaesthetic intelligence", "Intrapersonal only", "Naturalistic"], 1, "Teach such children with action, role-play, models.", "Pedagogy (शिक्षाशास्त्र)", "Multiple Intelligences", 2),
Q("'Interpersonal' intelligence means skill in:", ["Self-knowledge", "Understanding & working with others", "Numbers", "Plants"], 1, "Group work suits interpersonally strong learners.", "Pedagogy (शिक्षाशास्त्र)", "Multiple Intelligences", 1),
Q("Gardner's theory mainly challenges the idea that:", ["Intelligence grows", "Intelligence is a single fixed IQ score", "Practice helps", "Tests exist"], 1, "Plural view of abilities — important for inclusive classrooms.", "Pedagogy (शिक्षाशास्त्र)", "Multiple Intelligences", 2),
Q("A student strong in 'naturalistic' intelligence enjoys:", ["Algebra", "Classifying plants, animals, outdoor study", "Debates", "Music"], 1, "Nature walks, collections, gardens for such learners.", "Pedagogy (शिक्षाशास्त्र)", "Multiple Intelligences", 2),
Q("'Intrapersonal' intelligence helps a learner to:", ["Lead teams", "Know own strengths, feelings & goals (self-study, journals)", "Sing", "Draw maps"], 1, "Reflection diaries build intrapersonal skill.", "Pedagogy (शिक्षाशास्त्र)", "Multiple Intelligences", 3),
Q("Best activity set for mixed-intelligence classroom on 'seasons':", ["Only lecture", "Song, chart, nature walk, group skit & quiz together", "Only dictation", "Only copying"], 1, "Varied entry points reach every intelligence.", "Pedagogy (शिक्षाशास्त्र)", "Multiple Intelligences", 3),
Q("VAK learning styles refer to:", ["Visual, Auditory, Kinaesthetic", "Verbal, Abstract, Known", "Video, Audio, Keyboard", "None of these"], 0, "Multi-sensory teaching covers all three.", "Pedagogy (शिक्षाशास्त्र)", "Multiple Intelligences", 1),

// ── AI Basics ──
Q("AI 'machine learning' means computers improve by:", ["Magic", "Learning patterns from data/examples", "Being repaired", "More electricity"], 1, "ML = data-driven improvement without explicit rules for every case.", "Computer & ICT", "AI Basics", 1),
Q("Chatbots like voice assistants understand language using:", ["Typewriters", "Natural Language Processing (NLP)", "Paint software", "Calculators"], 1, "NLP powers speech/text understanding.", "Computer & ICT", "AI Basics", 1),
Q("'Training data' bias can make an AI:", ["Perfect", "Unfair/biased in decisions", "Faster always", "Smaller"], 1, "Biased data → biased outputs; human checking stays essential.", "Computer & ICT", "AI Basics", 2),
Q("Which is an everyday AI example?", ["Hammer", "Phone face-unlock & spam filter", "Paper map", "Bicycle bell"], 1, "Face unlock, spam filters, recommendations use AI.", "Computer & ICT", "AI Basics", 1),
Q("Deepfake danger refers to:", ["Deep sea photos", "AI-made fake videos/audio impersonating people", "Slow internet", "Fake currency only"], 1, "Verify shocking videos from official sources before sharing.", "Computer & ICT", "AI Basics", 2),
Q("'Generative AI' can create:", ["Only numbers", "New text, images, music from prompts", "Physical goods", "Weather"], 1, "ChatGPT/image generators; output may contain errors — verify facts.", "Computer & ICT", "AI Basics", 2),
Q("Turing Test checks whether a machine can:", ["Run fast", "Converse indistinguishably from a human", "Lift weights", "Store data"], 1, "Proposed by Alan Turing (1950).", "Computer & ICT", "AI Basics", 3),
Q("For students, the safest AI-use rule:", ["Copy blindly for homework", "Use as helper, verify facts, write in own words", "Share personal data", "Never use any tech"], 1, "AI assists learning; original thinking earns marks.", "Computer & ICT", "AI Basics", 1),

// ── Poverty & Unemployment ──
Q("The most used poverty concept in India earlier was based on:", ["Income tax paid", "Calorie intake norms (2400 rural/2100 urban kcal)", "House size", "Mobile ownership"], 1, "Planning Commission expert groups used calorie anchor.", "Economy (অর্থনীতি)", "Poverty Measures", 2),
Q("Tendulkar Committee changed poverty estimation by:", ["Ending poverty line", "Including health/education spending with broader basket", "Counting only food", "Using dollar only"], 1, "Shifted from pure calorie norm (2009 report).", "Economy (অর্থনীতি)", "Poverty Measures", 3),
Q("'Disguised unemployment' is common in Indian agriculture where:", ["No one works", "More people work than needed; removing some won't reduce output", "Work is seasonal only", "Machines idle"], 1, "Zero marginal productivity of extra workers.", "Economy (অর্থনীতি)", "Unemployment", 2),
Q("'Frictional unemployment' occurs when:", ["Factories close forever", "Workers are between jobs/searching", "Seasons change", "Skills obsolete"], 1, "Short-term job-search gap — normal in healthy economies.", "Economy (অর্থনীতি)", "Unemployment", 2),
Q("MGNREGA guarantees rural households ___ days of wage employment per year:", ["50", "100", "180", "365"], 1, "100 days per rural household (adult unskilled work).", "Economy (অর্থনীতি)", "Poverty Measures", 1),
Q("Multidimensional Poverty Index (MPI) measures poverty through:", ["Income only", "Health, education & living standards together", "Exports", "Gold prices"], 1, "NITI Aayog's National MPI uses 12 indicators.", "Economy (অর্থনীতি)", "Poverty Measures", 2),
Q("'Structural unemployment' arises from:", ["Job search delays", "Mismatch of skills with changing technology/industry", "Festivals", "Weather"], 1, "Retraining is its main remedy.", "Economy (অর্থনীতি)", "Unemployment", 3),
Q("Head Count Ratio (HCR) measures:", ["Total population", "Proportion of people below poverty line", "Average income", "Literacy rate"], 1, "Simplest poverty incidence measure.", "Economy (অর্থনীতি)", "Poverty Measures", 2),

// ── Tarashankar Bandopadhyay ──
Q("'গণদেবতা' ও 'পঞ্চগ্রাম' এর লেখক:", ["বিভূতিভূষণ", "তারাশঙ্কর বন্দ্যোপাধ্যায়", "মানিক", "সতীনাথ"], 1, "রাঢ় বাংলার মাটি ও মানুষ — তারাশঙ্করের ক্ষেত্র।", "Bengali (বাংলা)", "Tarashankar", 1),
Q("তারাশঙ্করের 'হাঁসুলী বাঁকের উপকথা' কোন অঞ্চলের জীবন?", ["সুন্দরবন", "বীরভূমের কাহার সম্প্রদায়", "দার্জিলিং চা-বাগান", "কলকাতা"], 1, "কাহারদের জীবন-সংগ্রাম ও পরিবর্তনের উপকথা।", "Bengali (বাংলা)", "Tarashankar", 2),
Q("'ধাত্রীদেবতা' উপন্যাসটি তারাশঙ্করের:", ["আত্মজৈবনিক ধাঁচের প্রথম উপন্যাস", "নাটক", "শিশুসাহিত্য", "ভ্রমণকাহিনি"], 0, "ধাত্রীদেবতা-কালিন্দী-গণদেবতা ত্রয়ী বিখ্যাত।", "Bengali (বাংলা)", "Tarashankar", 3),
Q("তারাশঙ্কর কোন পুরস্কারে সম্মানিত হন 'গণদেবতা'-র জন্য?", ["জ্ঞানপীঠ (1966)", "রবীন্দ্র পুরস্কার শুধু", "সাহিত্য অকাদেমি (আরোগ্য নিকেতন)", "পদ্মশ্রী মাত্র"], 0, "গণদেবতা — জ্ঞানপীঠ 1966; 'আরোগ্য নিকেতন' সাহিত্য অকাদেমি।", "Bengali (বাংলা)", "Tarashankar", 3),
Q("'আরোগ্য নিকেতন' এর কেন্দ্রীয় চরিত্র জীবনমশাই হলেন:", ["ডাক্তার (কবিরাজ বনাম আধুনিক চিকিৎসার দ্বন্দ্ব)", "জমিদার", "শিক্ষক", "ডাকাত"], 0, "বনবিহারী কবিরাজ বনাম নতুন ডাক্তার — যুগ-সংঘাত।", "Bengali (বাংলা)", "Tarashankar", 2),
Q("তারাশঙ্করের ছোটগল্প 'না' ও 'ডাইনী' খ্যাত কারণ:", ["হাস্যরস", "রাঢ়ের লোকজীবন ও নারী-মনস্তত্ত্বের জীবন্ত চিত্র", "রাজনীতি", "বিজ্ঞান-কল্পনা"], 1, "তাঁর গল্পে মাটির গন্ধ ও মানুষের জটিল মন।", "Bengali (বাংলা)", "Tarashankar", 2),
Q("'কালিন্দী' উপন্যাসে প্রধান দ্বন্দ্ব:", ["নদী বনাম সভ্যতা/জমিদার-প্রজা সংঘাত (চর দখল)", "প্রেম বনাম ধর্ম", "শহর বনাম গ্রাম শুধু", "ভাইয়ে ভাইয়ে"], 0, "কালিন্দী নদীর চর নিয়ে ক্ষমতা-সংগ্রামের কাহিনি।", "Bengali (বাংলা)", "Tarashankar", 3),
Q("তারাশঙ্করের জন্মভূমি:", ["লাভপুর, বীরভূম", "শিমুলপুর", "কাঁথি", "চব্বিশ পরগনা"], 0, "লাভপুর — তাঁর সাহিত্যের রাঢ়ভূমি।", "Bengali (বাংলা)", "Tarashankar", 3),

// ── Nagarjun & Progressive Hindi ──
Q("नागार्जुन का असली नाम:", ["वैद्यनाथ मिश्र", "रामवृक्ष राय", "शिवमंगल सिंह", "गिरिजा कुमार"], 0, "वैद्यनाथ मिश्र 'नागार्जुन' — मैथिली में 'यात्री' भी लिखते थे।", "Hindi / हिन्दी", "नागार्जुन", 2),
Q("नागार्जुन को किस धारा का प्रमुख कवि माना जाता है?", ["छायावाद", "प्रगतिवाद (जनवादी कविता)", "रीतिवाद", "भक्तिवाद"], 1, "'युगधारा', 'सतरंगे पंखों वाली' — जनता की आवाज़।", "Hindi / हिन्दी", "नागार्जुन", 1),
Q("'अकाल और उसके बाद' कविता का विषय:", ["प्रेम", "बिहार के अकाल की विभीषिका", "युद्ध", "प्रकृति-वर्णन मात्र"], 1, "कई दिनों तक चूल्हा रोया — अकाल-चित्रण की प्रसिद्ध पंक्तियाँ।", "Hindi / हिन्दी", "नागार्जुन", 2),
Q("नागार्जुन के उपन्यास 'बलचनमा' की पृष्ठभूमि:", ["राजस्थान", "मिथिला (बिहार) का ग्रामीण शोषण", "कश्मीर", "मुंबई"], 1, "बलचनमा — मैथिल किसान-जीवन का उपन्यास।", "Hindi / हिन्दी", "नागार्जुन", 3),
Q("प्रगतिशील लेखक संघ का पहला सम्मेलन (1936, लखनऊ) अध्यक्ष:", ["प्रेमचंद", "निराला", "अज्ञेय", "दिनकर"], 0, "प्रेमचंद का अध्यक्षीय भाषण 'साहित्य का उद्देश्य' प्रसिद्ध।", "Hindi / हिन्दी", "प्रगतिवाद", 2),
Q("केदारनाथ अग्रवाल व त्रिलोचन किस धारा से जुड़े?", ["प्रयोगवाद", "प्रगतिवाद", "नई कहानी", "अकविता"], 1, "प्रगतिवादी कविता — श्रम, किसान व समाजवाद की ओर झुकाव।", "Hindi / हिन्दी", "प्रगतिवाद", 2),
Q("नागार्जुन की भाषा की विशेषता:", ["केवल संस्कृतनिष्ठ", "लोकभाषा, मुहावरे व व्यंग्य का सजीव प्रयोग", "केवल फारसी शब्दावली", "तुकबंदी मात्र"], 1, "जनता की बोली में जनता की बात — यही उनकी शक्ति।", "Hindi / हिन्दी", "नागार्जुन", 2),
Q("'बाबा नागार्जुन' किसे कहा जाता है?", ["मुक्तिबोध को", "वैद्यनाथ मिश्र को (साधु-सा सरल जनकवि)", "शमशेर को", "त्रिलोचन को"], 1, "फक्कड़ स्वभाव व जन-सरलता के कारण 'बाबा' उपाधि मिली।", "Hindi / हिन्दी", "नागार्जुन", 3),
];
