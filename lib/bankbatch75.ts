// Apexia Step 102 — Content Batch 76: ratio advanced / symbol relations / idioms advanced / Kolkata Book Fair & Gangasagar / Pala-Sena / district courts / light refraction / Nobel Indians / rubric design / privacy settings / microfinance / Mahasweta Devi / Surdas. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch75Questions: BankQ[] = [
// ── Ratio Advanced ──
Q("If A:B = 2:3 and B:C = 4:5, then A:C =", ["8:15", "2:5", "6:13", "3:5"], 0, "A:B:C = 8:12:15, so A:C = 8:15.", "Maths", "Ratio Advanced", 2),
Q("₹900 divided in ratio 2:3:4. Largest share:", ["₹400", "₹300", "₹200", "₹450"], 0, "4/9 × 900 = 400.", "Maths", "Ratio Advanced", 1),
Q("Two numbers ratio 3:5, sum 72. Smaller:", ["27", "45", "30", "24"], 0, "3/8 × 72 = 27.", "Maths", "Ratio Advanced", 1),
Q("If x:y = 4:7, then (3x+2y):(2x+3y) =", ["26:29", "1:1", "13:14", "26:29 (12+14 : 8+21)"], 3, "Put x=4k, y=7k.", "Maths", "Ratio Advanced", 3),
Q("Ages ratio 5:6, after 5 yrs 6:7. Present younger age solve (5k+5)/(6k+5)=6/7:", ["25", "30", "20", "25 (k=5)"], 3, "35:30 cross-check 30:35 = 6:7 ✓.", "Maths", "Ratio Advanced", 3),
Q("Mixture: milk-water 7:3 in 40 L. Milk quantity:", ["28 L", "12 L", "21 L ratio misread", "28"], 3, "7/10 of 40.", "Maths", "Ratio Advanced", 1),
Q("Ratio of speeds 5:4 means times for same distance ratio:", ["5:4 same direction trap", "4:5 (inverse)", "1:1", "4:5"], 1, "Time inverse of speed.", "Maths", "Ratio Advanced", 2),
Q("Duplicate ratio of 3:4 is:", ["9:16 (squares)", "6:8 duplicate simple different term — duplicate ratio means squared", "3:4 itself", "9:16"], 3, "Duplicate = square; triplicate = cube.", "Maths", "Ratio Advanced", 3),

// ── Symbol Relations ──
Q("If @ means mother, # means brother: P@Q#R means R is P's:", ["Child", "Brother only Q link", "Husband", "Child (R sibling of Q)"], 3, "Q is R's brother, so both P's children.", "Reasoning (বুদ্ধিমত্তা)", "Symbol Relations", 3),
Q("'A + B' A father, 'A − B' A sister: M − N + O means O is M's:", ["Father (N father of O? N+O means N father of O; M sister of N → M is O's aunt paternal)", "Paternal aunt", "Mother", "Sister"], 1, "Father's sister = pisi/bua.", "Reasoning (বুদ্ধিমত্তা)", "Symbol Relations", 3),
Q("P is Q's son, Q is R's sister, R is S's father. P is S's:", ["Cousin (mother's sister's son side: R father, Q is R sister, P Q's son → cousin)", "Brother", "Uncle", "Cousin"], 3, "First cousins.", "Reasoning (বুদ্ধিমত্তা)", "Symbol Relations", 2),
Q("'X $ Y' X wife, 'Y % Z' Y daughter: X is Z's:", ["Daughter-in-law (wife of Z's... Y daughter of Z, X wife of Y impossible gender — re-read: X wife of Y, Y daughter of Z impossible same Y spouse-daughter both ok female Y wife... X wife of Y makes X female spouse, Y husband cannot be daughter — inconsistent data: best exam answer:", "Data inconsistent", "Mother", "Wife"], 1, "Gender-role clash shows faulty coded data.", "Reasoning (বুদ্ধিমত্তা)", "Symbol Relations", 3),
Q("Grandfather's only child's son (speaker male) is speaker's:", ["Self trap if only child is father & speaker... grandfather's only child = parent; parent's son = brother (or self)", "Brother", "Father", "Son"], 1, "Standard key brother (sibling reading).", "Reasoning (বুদ্ধিমত্তা)", "Symbol Relations", 3),
Q("A woman introduces a man: 'His brother's father is my grandfather's only son.' Man is her:", ["Father (grandfather's only son = her father/uncle = man's father? his brother's father = his father = her uncle/father → man = cousin or brother: standard key cousin-brother (bhai)", "Cousin", "Husband", "Uncle"], 1, "Exam key: cousin (father's brother's son).", "Reasoning (বুদ্ধিমত্তা)", "Symbol Relations", 3),
Q("Fastest symbol-relation method:", ["Guess genders names", "Draw family tree with M/F marks step by step", "Read options first only", "Family tree"], 0, "Tree prevents chain errors.", "Reasoning (বুদ্ধিমত্তা)", "Symbol Relations", 1),
Q("If A is B's 'mama' (maternal uncle), A is:", ["Brother of B's mother", "Father's brother kaka", "Mother's father nana generation", "Mother's brother"], 3, "Bengali-Hindi kin terms in exams.", "Reasoning (বুদ্ধিমত্তা)", "Symbol Relations", 2),

// ── Idioms Advanced ──
Q("'To bite the dust' means:", ["Eat soil sick", "Fail / suffer defeat", "Work hard plough", "Fail"], 1, "Project bit the dust.", "English", "Idioms Advanced", 1),
Q("'A blessing in disguise':", ["Hidden benefit in apparent bad luck", "Priest visit", "Costume party", "Hidden good"], 0, "Job loss → better path story type.", "English", "Idioms Advanced", 1),
Q("'Burn the midnight oil':", ["Waste kerosene", "Study/work late into night", "Celebrate diya", "Work late"], 1, "Exam-season idiom.", "English", "Idioms Advanced", 1),
Q("'To bell the cat' means:", ["Pet care", "Do a dangerous task for group", "Tie bell thief", "Risky task"], 1, "Rat council fable.", "English", "Idioms Advanced", 2),
Q("'In the same boat':", ["River trip picnic", "In same difficulty together", "Boat licence", "Same trouble"], 1, "All examinees in same boat.", "English", "Idioms Advanced", 1),
Q("'To read between the lines':", ["Skip lines speed", "Understand hidden meaning", "Proofread only", "Hidden meaning"], 1, "Notice letter skill.", "English", "Idioms Advanced", 2),
Q("'A wild goose chase':", ["Forest hunting exam", "Futile search", "Bird counting census", "Useless search"], 1, "Chasing impossible clue.", "English", "Idioms Advanced", 2),
Q("'By leaps and bounds':", ["Jumping frog race", "Very rapidly (progress)", "Slow careful steps opposite", "Rapidly"], 1, "Sales grew by leaps.", "English", "Idioms Advanced", 1),

// ── Kolkata Book Fair & Gangasagar ──
Q("Kolkata Book Fair (Boi Mela) now held mainly at:", ["Boimela Prangan, Salt Lake (Central Park)", "Maidan old venue memory", "College Street daily fair confusion", "Salt Lake"], 3, "World's largest non-trade book fair claim.", "West Bengal GK", "Book Fair & Gangasagar", 2),
Q("The Kolkata Book Fair began in:", ["1976", "1956", "1999", "1986"], 0, "Organised by the Publishers & Booksellers Guild.", "West Bengal GK", "Book Fair", 2),
Q("Gangasagar Mela held on Sagar Island at confluence of:", ["Hooghly (Ganga) & Bay of Bengal", "Teesta sea north myth", "Brahmaputra", "Ganga-sea"], 3, "'Sab tirath bar bar, Gangasagar ek bar'.", "West Bengal GK", "Gangasagar", 1),
Q("Kapil Muni temple at Gangasagar linked to legend of:", ["Sagara's 60,000 sons & Bhagirath bringing Ganga", "Only British saint", "Hooghly (Ganga) & Bay of Bengal", "Ferry route"], 0, "Makar Sankranti dip.", "West Bengal GK", "Gangasagar", 2),
Q("Gangasagar pilgrims mainly cross via:", ["Lots ferry: Lot 8–Kachuberia vessel & bus", "Direct bridge built claim future project", "Train to Sagar station none", "Ferry route"], 0, "Muri Ganga channel crossing.", "West Bengal GK", "Gangasagar", 3),
Q("Book Fair's 'Little Magazine' pavilion special because:", ["Only foreign books", "Small independent literary magazines get stalls (Bengal little-magazine movement)", "Comics only", "Little magazines"], 1, "Hungry generation legacy.", "West Bengal GK", "Book Fair", 3),
Q("International Kolkata Book Fair theme country tradition: each year:", ["No theme system", "A focal theme country pavilion", "Only India states rotate", "Theme country"], 1, "Guild organises literary meets.", "West Bengal GK", "Book Fair", 3),
Q("Gangasagar is in which district?", ["South 24 Parganas", "Purba Medinipur", "North 24 Parganas", "Howrah"], 0, "Sagar Island, South 24 Parganas.", "West Bengal GK", "Gangasagar", 1),

// ── Pala & Sena Bengal ──
Q("Pala Empire founded by Gopala (c. 750) notable because:", ["Elected by chiefs to end anarchy (matsyanyaya)", "Foreign invader Arab", "Ain-i-Akbari", "Kulinism (hypergamy ranks)"], 0, "Dharmapala expanded to Kannauj triangle.", "History (ভারতের ইতিহাস)", "Pala Sena", 2),
Q("Dharmapala founded which great monastery-university?", ["Vikramshila", "Nalanda", "Taxila", "Odantapuri"], 0, "Nalanda was founded earlier under Kumaragupta I.", "History (ভারতের ইতিহাস)", "Pala Sena", 2),
Q("Pala art's bronze & stone sculpture (Dhiman & Bitpalo names) style influenced:", ["Only Gandhara Greek", "South-east Asia (Bengal-Burma-Java links)", "Mughal miniature later", "SE Asia"], 1, "Pala thalassocracy trade.", "History (ভারতের ইতিহাস)", "Pala Sena", 3),
Q("Sena dynasty founder line (Samanta Sena, Vijaya Sena) brought:", ["Only Buddhism end claim nuance (Hindu revival & caste rigidity Kulinism Ballal)", "Railways", "Vijaya Sena rise", "Bakhtiyar"], 1, "Originally Karnataka origin claim.", "History (ভারতের ইতিহাস)", "Pala Sena", 3),
Q("Ballala Sena is associated with:", ["Kulinism (hypergamy ranks)", "Abolish caste totally opposite tradition", "Navya Nyaya Nadia later Gangesa", "Kulinism"], 3, "Danakhanda & Adbhutsagara works attributed.", "History (ভারতের ইতিহাস)", "Pala Sena", 2),
Q("Lakshmana Sena's court poet Jayadeva wrote the:", ["Gita Govinda", "Ramacharitam", "Prithviraj Raso", "Ain-i-Akbari"], 0, "One of the Panchratna of the Sena court.", "History (ভারতের ইতিহাস)", "Pala Sena", 2),
Q("Bengal's Pala decline & Sena end came with invasion (1204) by:", ["Bakhtiyar Khalji (Nadia raid, Lakshmana Sena fled east)", "Mahmud 1025 Somnath west", "Kulinism", "Bakhtiyar"], 3, "Lakhnouti Muslim Bengal begins.", "History (ভারতের ইতিহাস)", "Pala Sena", 1),
Q("Sandhyakara Nandi's 'Ramacharitam' double-meaning poem tells history of:", ["Ramapala (Kaivarta revolt & restoration)", "Only Ramayana repeat", "Sena fall", "Ramapala"], 0, "Shlesha kavya (Ramayana + Pala history).", "History (ভারতের ইতিহাস)", "Pala Sena", 3),

// ── District Courts & Subordinate Judiciary ──
Q("District Judge is appointed by (Art 233):", ["Governor in consultation with High Court", "CM alone", "Only UPSC Delhi", "Governor+HC"], 0, "Control of subordinate courts with HC (Art 235).", "Polity (সংবিধান)", "Subordinate Judiciary", 2),
Q("The West Bengal Judicial Service (WBJS) examination is conducted by:", ["WBPSC", "Calcutta High Court alone", "UPSC", "WBCSC"], 0, "Postings remain under High Court control (Article 235).", "Polity (সংবিধান)", "Subordinate Judiciary", 3),
Q("Gram Nyayalayas Act (2008) aims:", ["Only online games law pun", "Mobile village courts for petty cases at panchayat level", "Abolish HC", "Village courts"], 1, "Nyayadhikari appointed state-HC consult.", "Polity (সংবিধান)", "Subordinate Judiciary", 2),
Q("Lok Adalat awards have status of:", ["Advice non-binding always", "Civil court decree (binding, no appeal normally)", "Only panchayat wish", "Court decree"], 1, "NALSA legal services pyramid.", "Polity (সংবিধান)", "Subordinate Judiciary", 2),
Q("Fast Track Special Courts mainly for:", ["Property celebrity", "Rape & POCSO cases speedy trial", "Tax only tribunal", "POCSO-rape"], 3, "Nirbhaya fund scheme line.", "Polity (সংবিধান)", "Subordinate Judiciary", 3),
Q("Chief Judicial Magistrate (CJM) is in:", ["Criminal district judiciary head (magistrate cadre)", "Only revenue tehsil", "POCSO-rape", "CJM criminal"], 3, "Sessions Judge civil-criminal district apex.", "Polity (সংবিধান)", "Subordinate Judiciary", 3),
Q("Free legal aid right flows from Article:", ["39A (DLSA/SLSA bodies)", "370 repealed", "Only Art 32 rich use", "39A"], 3, "NALSA Act 1987 implemented 1995.", "Polity (সংবিধান)", "Subordinate Judiciary", 2),
Q("e-Courts & virtual hearings help litigants by:", ["Only judges home comfort claim", "Case status online, less travel (CNR number tracking)", "Verdict auto AI final", "Access"], 1, "NJDG data grid.", "Polity (সংবিধান)", "Subordinate Judiciary", 2),

// ── Light: Reflection & Refraction ──
Q("Speed of light in vacuum approx:", ["3×10⁸ m/s", "330 m/s sound confusion", "1500 water sound", "3 lakh km/s"], 3, "Fastest known speed.", "Science (বিজ্ঞান)", "Light", 1),
Q("A stick dipped in water looks bent due to:", ["Refraction", "Reflection", "Dispersion", "Diffraction"], 0, "Light changes speed and direction in water.", "Science (বিজ্ঞান)", "Light", 1),
Q("Twinkling of stars is due to atmospheric:", ["Refraction (changing air layers)", "Stars switching off joke", "Reflection clouds", "Refraction"], 3, "Planets twinkle less (disc not point).", "Science (বিজ্ঞান)", "Light", 2),
Q("Mirage on hot road is:", ["Real water leak municipality", "Total internal refraction illusion (hot air layers)", "Reflection car paint", "Mirage TIR"], 1, "Desert oasis illusion same.", "Science (বিজ্ঞান)", "Light", 3),
Q("Power of lens measured in:", ["Dioptre (1/f metre)", "Watt bulb", "Decibel", "Dioptre"], 3, "Convex +, concave − sign.", "Science (বিজ্ঞান)", "Light", 2),
Q("Myopia corrected by:", ["Concave lens (diverging)", "Convex hypermetropia pair", "Plane glass style", "Concave"], 3, "Image forms before retina.", "Science (বিজ্ঞান)", "Light", 1),
Q("Rainbow secondary bow colours reversed due to:", ["Two internal reflections in drops", "Only camera filter", "Moon bow night rare", "Double reflection"], 0, "Primary one reflection.", "Science (বিজ্ঞান)", "Light", 3),
Q("Endoscope & decorative lamps use optical fibre principle:", ["Total internal reflection", "Dispersion prism main", "Convex hypermetropia pair", "TIR"], 3, "Critical angle condition.", "Science (বিজ্ঞান)", "Light", 2),

// ── Nobel Indians ──
Q("First Indian Nobel laureate (1913 Literature):", ["Rabindranath Tagore (Gitanjali)", "C.V. Raman Physics 1930 first science", "Poverty experiments", "Tagore"], 3, "First non-European in Literature.", "General Knowledge", "Nobel Indians", 1),
Q("C.V. Raman won Physics (1930) for:", ["Raman Effect (light scattering)", "Photoelectric Einstein 1921 Indian claim no", "Rabindranath Tagore (Gitanjali)", "Raman effect"], 3, "National Science Day 28 Feb (1928 discovery).", "General Knowledge", "Nobel Indians", 1),
Q("Mother Teresa won the Nobel Prize (1979) for:", ["Peace", "Medicine", "Literature", "Economics"], 0, "Kolkata's Missionaries of Charity, founded 1950.", "General Knowledge", "Nobel Indians", 1),
Q("Amartya Sen (1998) Nobel in:", ["Economics (welfare economics & famine studies)", "Peace politics", "Ribosome structure", "Peace"], 0, "'Poverty and Famines' (1981) entitlement approach.", "General Knowledge", "Nobel Indians", 2),
Q("Kailash Satyarthi shared Peace Nobel (2014) with:", ["Malala Yousafzai", "Only Indian solo double trap", "Rabindranath Tagore (Gitanjali)", "Malala"], 3, "Bachpan Bachao Andolan.", "General Knowledge", "Nobel Indians", 1),
Q("Abhijit Banerjee (2019 Economics) shared for:", ["Experimental approach to poverty (RCTs with Esther Duflo & Michael Kremer)", "Only books no field", "Economics", "Poverty experiments"], 3, "Kolkata-born MIT economist.", "General Knowledge", "Nobel Indians", 2),
Q("Indian-origin Venkatraman Ramakrishnan Chemistry (2009) for:", ["Ribosome structure", "DNA double helix 1962 Watson-Crick era", "Chandrasekhar limit (white dwarf mass 1.4 solar)", "C.V. Raman Physics 1930 first science"], 0, "Born Chidambaram, worked UK-US.", "General Knowledge", "Nobel Indians", 3),
Q("Subrahmanyan Chandrasekhar Physics (1983) for:", ["Chandrasekhar limit (white dwarf mass 1.4 solar)", "Black hole photo 2019 team", "Rabindranath Tagore (Gitanjali)", "Limit"], 3, "C.V. Raman's nephew.", "General Knowledge", "Nobel Indians", 3),

// ── Rubric Design ──
Q("A rubric is:", ["Marks-only total sheet", "Scoring guide with criteria & performance levels described", "Red pen brand", "Scoring guide"], 1, "Analytic (criterion-wise) vs holistic.", "Pedagogy (शिक्षাশাস্ত्र)", "Rubric Design", 1),
Q("Good rubric descriptors use:", ["Only 'good/bad/neat' vague", "Observable language ('gives 2 examples with data')", "Student names rank", "Observable"], 1, "Students can self-check.", "Pedagogy (शिक्षাশास्त्र)", "Rubric Design", 2),
Q("Rubric shared BEFORE the task helps students:", ["Copy topper format only", "Target quality knowingly (transparency)", "No effect research null claim", "Target quality"], 1, "Exemplars + rubric pair best.", "Pedagogy (शिक्षাশাস্ত्र)", "Rubric Design", 2),
Q("Analytic rubric advantage:", ["One score fast only holistic speed", "Separate feedback per criterion (content, language, presentation)", "More pages waste", "Per criterion"], 3, "Diagnosis built-in.", "Pedagogy (शিক্ষাশাস্ত्र)", "Rubric Design", 3),
Q("4-level rubric (4-3-2-1) midpoint problem avoided because:", ["Even levels force leaning (no safe middle 'average')", "Maths odd rule", "Attendance only", "Even force"], 3, "Common design choice.", "Pedagogy (शिक्षাশাস্ত्र)", "Rubric Design", 3),
Q("Rubric for group project must include:", ["Only final product same score copy issue", "Individual contribution evidence (roles, logs, peer rating)", "Attendance only", "Individual evidence"], 1, "Free-rider control.", "Pedagogy (शिक्षাশাস্ত्र)", "Rubric Design", 3),
Q("Weighting criteria: essay content 50%, grammar 20% etc decided by:", ["Random daily", "Learning objective importance", "Neatness first teacher bias check", "Objectives"], 1, "Align marks to goals.", "Pedagogy (शिक्षাশাস্ত्र)", "Rubric Design", 2),
Q("Students co-creating rubric lines increases:", ["Chaos marking anarchy fear", "Ownership & clarity (guided by teacher)", "Marks inflation sure", "Ownership"], 1, "Democratic assessment practice.", "Pedagogy (शिक्षাশাস্ত्र)", "Rubric Design", 3),

// ── Privacy Settings ──
Q("WhatsApp 'Last Seen & Profile Photo' safest for students:", ["Everyone world", "My Contacts / Nobody as suited (avoid strangers)", "Only DP no matter claim", "Contacts only"], 1, "Stranger contact scams start from visibility.", "Computer & ICT", "Privacy Settings", 1),
Q("Location sharing 'always on' in apps risk:", ["Battery only issue", "Movement tracking & stalking risk (share live only when needed)", "Maps fail legal", "Tracking risk"], 1, "Turn off for non-map apps.", "Computer & ICT", "Privacy Settings", 2),
Q("Social profile public posts can be mined for:", ["Only likes count fun", "Password clues (pet, school, birthday) & routine for burglary/social engineering", "Exam ranks auto", "Clue mining"], 1, "Think before posting exam centre/date routine.", "Computer & ICT", "Privacy Settings", 2),
Q("'Close Friends'/private account for minors is:", ["Shame hiding good things", "Safer default (audience control)", "Illegal teen rule", "Safer"], 1, "Public fame accounts need guardian guidance.", "Computer & ICT", "Privacy Settings", 1),
Q("App permission: flashlight app asking microphone & contacts — action:", ["Grant hurry light needed night", "Deny/uninstall (permission mismatch = spyware signal)", "Root bypass", "Deny"], 3, "Minimal permissions principle.", "Computer & ICT", "Privacy Settings", 2),
Q("Old unused apps & accounts should be:", ["Kept nostalgia all safe", "Deleted (data-breach surface shrinks)", "Shared cousin login", "Delete"], 1, "Forgotten accounts hacked silently.", "Computer & ICT", "Privacy Settings", 3),
Q("Photo EXIF location data can reveal:", ["Only colours palette", "GPS coordinates of home/school when shared original files", "Camera price", "GPS leak"], 1, "Turn off camera location tag.", "Computer & ICT", "Privacy Settings", 3),
Q("Privacy checkup habit (Google/social) recommended:", ["Never touch defaults gift", "Regular review of visibility, sessions & third-party apps", "Only after hack panic late", "Regular review"], 1, "Revoke unknown logins.", "Computer & ICT", "Privacy Settings", 2),

// ── Microfinance ──
Q("Microfinance gives small loans mainly to:", ["Big corporates crores", "Poor households & micro-entrepreneurs without collateral (SHG/JLG)", "Foreign tourists forex", "Poor micro"], 1, "Grameen model Yunus (Bangladesh).", "Economy (অর্থনীতি)", "Microfinance", 1),
Q("Joint Liability Group (JLG) means:", ["Only one liability rich member", "Group members jointly responsible (peer pressure replaces collateral)", "Bank joint account namesake", "Joint liability"], 3, "5-10 member borrowing groups.", "Economy (অর্থনীতি)", "Microfinance", 2),
Q("SHG-Bank linkage programme (NABARD 1992) connects:", ["Only NBFC shops", "Women SHGs to formal bank credit after savings record", "Stock brokers", "SHG-bank"], 3, "India's largest microfinance channel.", "Economy (অর্থনীতি)", "Microfinance", 2),
Q("RBI regulates NBFC-MFIs; household income limit & fair practices (2022 harmonised rules) cap:", ["Only interest imagination", "Loan obligations vs income (FOIR ≤50%) protection", "No rules pre-2022 crisis lesson", "Income-based cap"], 0, "Andhra 2010 crisis taught over-lending risks.", "Economy (অর্থনীতি)", "Microfinance", 3),
Q("Microfinance plus (credit-plus) services include:", ["Only loans push sales", "Training, insurance & financial literacy with credit", "Lottery chit", "Credit plus"], 1, "Holistic uplift model.", "Economy (অর্থনীতি)", "Microfinance", 3),
Q("Bandhan Bank began as:", ["Foreign bank branch", "Microfinance NGO (Bandhan, Kolkata) → universal bank 2015", "Post office", "MFI to bank"], 1, "Chandra Shekhar Ghosh — Bengal-born MFI giant.", "Economy (অর্থনীতি)", "Microfinance", 2),
Q("Over-indebtedness trap in micro loans occurs when:", ["One planned loan business grows", "Families take many loans to repay old (debt cycle)", "Only banks lose never borrower", "Debt cycle"], 1, "Credit bureau checks now mandatory.", "Economy (অর্থনীতি)", "Microfinance", 2),
Q("Weekly centre meetings of MFI groups serve:", ["Only tea party social tax", "Repayment discipline, training & social support", "Political rally rule", "Meetings"], 3, "Grameen centre model.", "Economy (অর্থনীতি)", "Microfinance", 3),

// ── Mahasweta Devi ──
Q("'হাজার চুরাশির মা' (Hajar Churashir Maa) উপন্যাসের পটভূমি:", ["নকশাল আন্দোলন ও এক মায়ের খোঁজ (ব্রতী)", "পলাশী যুদ্ধ", "শুধু গ্রাম পঞ্চায়েত ভোট", "নকশাল যুগ"], 3, "গোবিন্দ নিহলানি চলচ্চিত্রায়ণ।", "Bengali (বাংলা)", "Mahasweta Devi", 2),
Q("মহাশ্বেতা দেবীর 'অরণ্যের অধিকার' কার জীবনভিত্তিক?", ["বিরসা মুণ্ডা (মুণ্ডা বিদ্রোহ)", "তিতুমীর বাঁশের কেল্লা", "সাঁওতাল সিধু", "বিরসা"], 3, "সাহিত্য অকাদেমি পুরস্কার (1979)।", "Bengali (বাংলা)", "Mahasweta Devi", 2),
Q("'রুদালি' গল্পে রুদালি পেশা হল:", ["ভাড়াটে কাঁদুনি (ধনীদের শবযাত্রায় কান্না)", "নর্তকী মন্দির", "মণীশ ঘটক", "রুদালি"], 3, "কল্পনা লাজমি চলচ্চিত্র (1993)।", "Bengali (বাংলা)", "Mahasweta Devi", 3),
Q("মহাশ্বেতা সম্পাদিত পত্রিকা ও আদিবাসী অধিকার কাজের মঞ্চ:", ["'বোর্তিকা' পত্রিকা ও পশ্চিমবঙ্গ খেড়িয়া-লোধা সংগঠন কাজ", "শুধু কলকাতা সাহিত্য আসর", "সাঁওতাল (নকশাল যুগে রাষ্ট্রীয় সহিংসতার মুখোমুখি)", "বোর্তিকা"], 3, "পদ্মবিভূষণ ও রামন ম্যাগসাইসাই (1997)।", "Bengali (বাংলা)", "Mahasweta Devi", 3),
Q("'স্তনদায়িনী' (Breast-Giver) গল্পের যশোদা চরিত্র শোষণের কোন রূপ?", ["দুগ্ধদাত্রী মায়ের শরীর-শোষণ (ধনী বাড়ির বহু সন্তান পালন)", "কারখানা মালিক", "নকশাল আন্দোলন ও এক মায়ের খোঁজ (ব্রতী)", "শরীর শোষণ"], 3, "গায়ত্রী স্পিভাক অনুবাদে বিশ্বখ্যাত।", "Bengali (বাংলা)", "Mahasweta Devi", 3),
Q("মহাশ্বেতা দেবীর পিতা (কল্লোল যুগের কবি):", ["মণীশ ঘটক ('যুবনাশ্ব')", "জীবনানন্দ সম্পাদক যুগ", "কারখানা মালিক", "মণীশ ঘটক"], 3, "ঋত্বিক ঘটক ছিলেন কাকা।", "Bengali (বাংলা)", "Mahasweta Devi", 3),
Q("'দ্রৌপদী' গল্পের দোপদি মেঝেন কোন সম্প্রদায়ের বিদ্রোহী?", ["সাঁওতাল (নকশাল যুগে রাষ্ট্রীয় সহিংসতার মুখোমুখি)", "মৎস্যজীবী কৈবর্ত মধ্যযুগ", "2006", "সাঁওতাল দোপদি"], 3, "বাংলা সাহিত্যের সবচেয়ে আলোচিত প্রতিবাদ-গল্প।", "Bengali (বাংলা)", "Mahasweta Devi", 3),
Q("মহাশ্বেতা দেবী জ্ঞানপীঠ পান কোন সালে?", ["1996", "1976", "2006", "1986"], 0, "আশাপূর্ণা দেবী পেয়েছিলেন 1976-এ।", "Bengali (বাংলা)", "Mahasweta Devi", 2),

// ── Surdas ──
Q("'सूरसागर' के रचयिता:", ["सूरदास (कृष्ण-भक्ति पद)", "तुलसी रामकथा अवधी", "मीरा पदावली", "सूरदास"], 3, "वल्लभ संप्रदाय अष्टछाप।", "Hindi / हिन्दी", "सूरदास", 1),
Q("सूरदास के पदों का मुख्य भाव:", ["वात्सल्य (यशोदा-कृष्ण बाल लीला) व सख्य", "केवल युद्ध वीर", "मैथिली विद्यापति", "वात्सल्य"], 3, "'मैया मोरी मैं नहिं माखन खायो'।", "Hindi / हिन्दी", "सूरदास", 1),
Q("अष्टछाप कवियों का केंद्र:", ["वल्लभाचार्य पुष्टिमार्ग (ब्रज)", "रामानंद काशी राम भक्ति धारा अलग", "शृंगार", "ब्रज पुष्टि"], 3, "सूरदास अष्टसखा अग्रणी।", "Hindi / हिन्दी", "सूरदास", 2),
Q("'भ्रमरगीत' सूरदास की किस परंपरा की रचना?", ["उद्धव-गोपी संवाद (ज्ञान बनाम प्रेम — प्रेम की जीत)", "केवल प्रकृति वर्णन ऋतु", "सूरदास", "भ्रमरगीत"], 3, "निर्गुण पर सगुण प्रेम का प्रहार।", "Hindi / हिन्दी", "सूरदास", 3),
Q("सूरदास की भाषा:", ["ब्रजभाषा", "अवधी तुलसी मुख्य (रामचरित)", "मैथिली विद्यापति", "ब्रज"], 3, "ब्रज काव्य-भाषा शिखर।", "Hindi / हिन्दी", "सूरदास", 1),
Q("'साहित्यलहरी' व 'सूरसारावली' भी किससे जुड़ी?", ["सूरदास (सूरसागर साथ त्रयी मान्य)", "कबीर साखी संग्रह बीजक", "शृंगार (संयोग)", "सूर त्रयी"], 3, "नायिका-भेद चर्चा साहित्यलहरी।", "Hindi / हिन्दी", "सूरदास", 3),
Q("सूर के कृष्ण गोपियों के साथ रास व होली वर्णन किस रस प्रधान?", ["शृंगार (संयोग)", "रौद्र युद्ध", "तुलसी रामकथा अवधी", "शृंगार"], 3, "वियोग में विप्रलंभ।", "Hindi / हिन्दी", "सूरदास", 2),
Q("परंपरा में सूरदास को दृष्टिहीन (जन्मांध) बताया जाता है — उनके पदों की दृश्य-छवि पर विद्वान कहते हैं:", ["केवल श्रुति परंपरा (दिव्य दृष्टि की काव्य-शक्ति)", "चित्रकार भी सिद्ध वृत्तांत अलग", "रामानंद काशी राम भक्ति धारा अलग", "दिव्य दृष्टि"], 3, "ब्रज-दृश्यों का जीवंत वर्णन आश्चर्य।", "Hindi / हिन्दी", "सूरदास", 3),
];
