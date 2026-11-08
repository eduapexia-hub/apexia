// Apexia Step 82 — Content Batch 56: permutations-basics / water images / cloze set / WB crafts / Mughal architecture / federal features / heat / UDL inclusion / blockchain / UPI economics / Samaresh Majumdar / prayojanmulak Hindi. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch55Questions: BankQ[] = [
// ── Permutation & Combination Basics ──
Q("Ways to arrange 4 different books in a row:", ["16", "24 (4!)", "12", "8"], 1, "4! = 24.", "Maths", "Permutation Basics", 1),
Q("Choose a captain & vice-captain from 10 players (order matters):", ["45", "90 (10×9)", "100", "20"], 1, "P(10,2) = 90 — posts differ.", "Maths", "Permutation Basics", 2),
Q("Choose any 2 students from 10 (team, no posts):", ["90", "45 (C(10,2))", "20", "55"], 1, "Combination ignores order.", "Maths", "Permutation Basics", 2),
Q("3-digit numbers from digits 1,2,3 without repetition:", ["9", "6", "3", "27"], 1, "3! = 6.", "Maths", "Permutation Basics", 1),
Q("A lock of 3 rings each 0-9: total combinations (exams call them):", ["30", "1,000", "300", "90"], 1, "10³ = 1000.", "Maths", "Permutation Basics", 1),
Q("5 people sit round a table: distinct circular arrangements (rotations same):", ["120", "24 ((5−1)!)", "25", "60"], 1, "Circular permutations (n−1)!.", "Maths", "Permutation Basics", 3),
Q("Handshakes among 8 people (each pair once):", ["56", "28 (C(8,2))", "16", "64"], 1, "Pairs count.", "Maths", "Permutation Basics", 2),
Q("Form a committee of 3 from 5 men & 4 women (any):", ["27", "84 (C(9,3))", "60", "120"], 1, "C(9,3) = 84.", "Maths", "Permutation Basics", 3),

// ── Water & Mirror Images Practice ──
Q("Water image problem is solved by:", ["Left-right flip", "Top-bottom flip (mirror kept below)", "Rotate 90°", "Reverse letters right-left only"], 1, "Water = horizontal mirror below the figure.", "Reasoning (বুদ্ধিমত্তা)", "Water Images", 1),
Q("Which digit's water image is most similar to itself in simple font: 0, 3, 5, 7?", ["3", "0", "7", "5"], 1, "0 & 8 stay near-identical top-bottom (font dependent).", "Reasoning (বুদ্ধিমত্তা)", "Water Images", 2),
Q("Mirror image of clock 9:20 appears as:", ["2:40", "3:40", "2:20", "9:40"], 0, "11:60 − 9:20 = 2:40.", "Reasoning (বুদ্ধিমত্তা)", "Mirror Images", 2),
Q("Word 'AMBULANCE' is written reversed on vehicles so that:", ["Style", "Drivers ahead read it correctly in rear-view mirror", "Police order fancy", "It looks modern"], 1, "Mirror of reversed text reads normal.", "Reasoning (বুদ্ধিমত্তা)", "Mirror Images", 1),
Q("Letters having same mirror image among options:", ["b", "p", "O", "q"], 2, "O is symmetric both ways in capitals.", "Reasoning (বুদ্ধিমত্তা)", "Mirror Images", 1),
Q("Water image of capital 'B' in typical exam font:", ["Remains B-like top heavy flipped (loops swap positions)", "Becomes D", "Becomes E exactly", "No change ever in any font"], 0, "Top-bottom flip swaps lobe positions.", "Reasoning (বুদ্ধিমত্তা)", "Water Images", 3),
Q("If mirror is placed on the right side of figure, the image flips:", ["Top-bottom only", "Left-right (right side becomes left)", "No flip", "Both diagonals"], 1, "Mirror position decides axis.", "Reasoning (বুদ্ধিমত্তা)", "Mirror Images", 2),
Q("Best trick for mirror word questions:", ["Guess first letter", "Write word, hold to mirror logic: reverse order + flip each letter", "Only reverse order mentally once", "Skip all such"], 1, "Two-step method never fails.", "Reasoning (বুদ্ধিমত্তা)", "Mirror Images", 2),

// ── Cloze Test Practice ──
Q("Cloze: 'The Ganga is ___ holy river for millions. It rises ___ the Himalayas.' Fill:", ["a; in", "the; from", "a; from (a holy river; rises from)", "an; at"], 2, "'A holy river' generic; rise from origin.", "English", "Cloze Test", 2),
Q("Cloze: 'Honesty is ___ best policy, but it requires courage ___ speak truth always.'", ["a; for", "the; to", "an; to (the best policy; to speak)", "the; for"], 2, "Superlative takes 'the'; courage to do.", "English", "Cloze Test", 2),
Q("Cloze: 'He has been ill ___ Monday and is ___ complete rest.'", ["since; taking", "for; taking", "since; take", "from; took"], 0, "Monday is a point of time, so 'since'; 'taking rest' is the correct verb form.", "English", "Cloze Test", 3),
Q("Cloze: '___ knowledge is a dangerous thing; we must keep ___ daily.'", ["A little; learning", "Little; learn", "The little; learnt only", "Few; learns"], 0, "Proverb 'A little knowledge…'; keep learning (gerund).", "English", "Cloze Test", 2),
Q("Cloze: 'The committee ___ divided and gave ___ reports.' (plural sense)", ["was; its", "were; their", "is; his", "has; its"], 1, "Divided members = plural verb/pronoun.", "English", "Cloze Test", 3),
Q("Cloze: 'She is good ___ mathematics and fond ___ music.'", ["at; of", "in; in", "at; at", "for; for"], 0, "'Good at' a subject/skill and 'fond of' are fixed pairs.", "English", "Cloze Test", 2),
Q("Cloze: '___ I had known, I ___ helped you.'", ["If; would have", "If; will", "When; would has", "As; would have yesterday"], 0, "Third conditional: If + past perfect, would have + V3.", "English", "Cloze Test", 2),
Q("Cloze strategy for exams: first read whole passage to get:", ["First blank answer", "Overall theme & tense before filling", "Last line", "Options only"], 1, "Context first prevents local traps.", "English", "Cloze Test", 1),

// ── WB Crafts & Handloom ──
Q("Darjeeling & Kalimpong hill crafts famous for:", ["Terracotta only", "Woollen carpets, Lepcha weaving & woodcraft", "Jute bags", "Shell work"], 1, "Hill crafts of Lepcha-Bhutanese tradition.", "West Bengal GK", "WB Crafts", 2),
Q("Bankura 'Baluchari' saree woven stories depict:", ["Only flowers", "Ramayana-Mahabharata & court scenes in borders/pallu", "Animals only", "Geometrics no figures"], 1, "Bishnupur Baluchari — narrative weaving (GI).", "West Bengal GK", "WB Crafts", 2),
Q("'Kantha' stitch's soul is:", ["Gold thread", "Running stitch storytelling on old cloth layers (recycling art)", "Machine embroidery", "Mirror work"], 1, "Nakshi Kantha of rural women.", "West Bengal GK", "WB Crafts", 1),
Q("'Sitalpati' cool mats of Cooch Behar made from:", ["Cane only", "Murta plant (Maranta) strips", "Jute", "Bamboo only"], 1, "Sitalpati — UNESCO-recognised craft practice (Ghughumari).", "West Bengal GK", "WB Crafts", 3),
Q("Dokra metal craft of Bankura-Burdwan uses:", ["Sand casting modern", "Lost-wax (cire perdue) casting by tribal artisans", "Electroplating", "3D printing"], 1, "Dokra Damar tribe's ancient technique.", "West Bengal GK", "WB Crafts", 2),
Q("'Patachitra' scroll painting with songs (Patua) strong in:", ["Naya village, Pingla (Paschim Medinipur)", "Darjeeling", "Siliguri", "Durgapur"], 0, "Pingla's Naya — Patachitra village, GI-tagged art.", "West Bengal GK", "WB Crafts", 2),
Q("Shola (Indian cork) craft ornaments Durga crowns made in:", ["Murshidabad-Bardhaman belts (sholapith)", "Himalayas", "Coastal nets", "Tea gardens"], 0, "Sholapith mukut for idols & weddings.", "West Bengal GK", "WB Crafts", 3),
Q("Bengal's 'Madurkathi' mats woven mainly in:", ["Medinipur (Sabang-Pingla)", "Malda silk", "North Dinajpur jute", "Kolkata leather"], 0, "Madur mats — GI-listed Medinipur craft.", "West Bengal GK", "WB Crafts", 2),

// ── Mughal Art & Architecture ──
Q("The Taj Mahal's chief architect is commonly credited to:", ["Ustad Ahmad Lahauri", "Babur's court engineer", "A European traveller", "Shah Jahan himself"], 0, "Exam keys credit Ustad Ahmad Lahauri; pietra-dura inlay and the charbagh perfect the design at Agra.", "History (ভারতের ইতিহাস)", "Mughal Architecture", 2),
Q("Fatehpur Sikri's Buland Darwaza commemorates Akbar's victory in:", ["Bengal", "Gujarat (1573)", "Kabul", "Deccan"], 1, "Tallest gateway of India (1575-76 approx).", "History (ভারতের ইতিহাস)", "Mughal Architecture", 2),
Q("Humayun's Tomb (Delhi) is precursor of Taj because:", ["Later date", "First grand charbagh-tomb with dome on high terrace", "Made of wood", "No garden"], 1, "Built by Haji Begum (1569-70).", "History (ভারতের ইতিহাস)", "Mughal Architecture", 2),
Q("Mughal miniature painting flourished under Akbar's atelier influenced by:", ["Chinese", "Persian masters (Mir Sayyid Ali, Abdus Samad)", "Greek", "Japanese"], 1, "Hamzanama project; later Jahangir's naturalism peak.", "History (ভারতের ইতিহাস)", "Mughal Architecture", 2),
Q("Red Fort Delhi built by Shah Jahan on bank of:", ["Ganga", "Yamuna", "Saraswati mythic only", "Ravi"], 1, "Shahjahanabad palace-fort (1638-48).", "History (ভারতের ইতিহাস)", "Mughal Architecture", 1),
Q("'Pietra dura' means:", ["Painting walls", "Inlay of semi-precious stones into marble", "Gold plating", "Mirror work"], 1, "Parchin kari in Taj/Itimad-ud-Daulah.", "History (ভারতের ইতিহাস)", "Mughal Architecture", 2),
Q("Itimad-ud-Daulah's tomb at Agra called 'Baby Taj' commissioned by:", ["Noor Jahan (for her father)", "Mumtaz", "Jahanara", "Aurangzeb"], 0, "First Mughal tomb of pure white marble with fine pietra dura.", "History (ভারতের ইতিহাস)", "Mughal Architecture", 3),
Q("Akbar's tomb at Sikandra noted for:", ["Pure marble", "Five-storey pyramidal structure mixing styles", "Underground only", "No gateway"], 1, "Begun by Akbar, completed by Jahangir.", "History (ভারতের ইতিহাস)", "Mughal Architecture", 3),

// ── Federal Features of India ──
Q("The Indian Constitution is described as 'quasi-federal' by:", ["K.C. Wheare", "A.V. Dicey", "Granville Austin only", "B.R. Ambedkar only"], 0, "Wheare called India quasi-federal — federal in form, unitary in several features.", "Polity (সংবিধান)", "Federal System", 3),
Q("Which is a FEDERAL feature of India?", ["Single citizenship", "Written constitution & division of powers", "All-India Services", "Emergency converting to unitary"], 1, "Division of powers (7th Schedule) is federal.", "Polity (সংবিধান)", "Federal System", 2),
Q("Which is a UNITARY feature?", ["Dual polity", "Single citizenship & integrated judiciary", "State constitutions (J&K past)", "Rigidity only"], 1, "India: single citizenship unlike USA.", "Polity (সংবিধান)", "Federal System", 2),
Q("Residuary powers in India lie with:", ["States", "Centre (Art 248)", "Both", "Supreme Court"], 1, "Opposite of USA (states hold residue).", "Polity (সংবিধান)", "Federal System", 2),
Q("Inter-State Council is set up under Article:", ["263", "280", "356", "312"], 0, "Art 263 — coordination body (constituted 1990).", "Polity (সংবিধান)", "Federal System", 2),
Q("Zonal Councils are:", ["Constitutional", "Statutory (States Reorganisation Act 1956)", "Judicial", "Private"], 1, "Five zonal councils + NEC for North-East.", "Polity (সংবিধান)", "Federal System", 3),
Q("During national emergency, distribution of powers becomes:", ["More federal", "Effectively unitary", "Dissolved states", "Unchanged at all"], 1, "Parliament can legislate on state subjects.", "Polity (সংবিধান)", "Federal System", 1),
Q("'All India Services' strengthen:", ["Separatism", "Union control via common services in states (Art 312)", "Panchayats only", "Judiciary"], 1, "IAS/IPS serve states but recruited centrally.", "Polity (সংবিধান)", "Federal System", 2),

// ── Heat & Temperature ──
Q("Clinical thermometer range is about:", ["0-100°C", "35°C to 42°C", "10-50°C", "−10 to 110°C"], 1, "Human body range with constriction (kink).", "Science (বিজ্ঞান)", "Heat", 1),
Q("Convert 37°C (body temp) to Fahrenheit:", ["98.6°F approx", "100°F", "95°F", "37°F"], 0, "F = 9/5C + 32 = 98.6.", "Science (বিজ্ঞান)", "Heat", 1),
Q("Heat transfer without medium (Sun to Earth):", ["Conduction", "Radiation", "Convection", "Evaporation"], 1, "Infrared radiation crosses vacuum.", "Science (বিজ্ঞান)", "Heat", 1),
Q("Sea breeze blows during day because:", ["Sea heats faster", "Land heats faster → air rises, sea air moves in", "Moon pulls air", "Rain"], 1, "Convection cycle of coasts.", "Science (বিজ্ঞান)", "Heat", 2),
Q("Black clothes feel hotter in sun because black:", ["Reflects all", "Absorbs more radiation", "Is heavier", "Blocks wind"], 1, "Good absorbers are also good radiators (Kirchhoff idea level).", "Science (বিজ্ঞান)", "Heat", 1),
Q("Water's specific heat is high, so coastal climate is:", ["Extreme", "Moderate (sea stores heat)", "Always cold", "Dry"], 1, "Water heats/cools slowly.", "Science (বিজ্ঞান)", "Heat", 2),
Q("A thermos flask reduces heat loss by vacuum between walls stopping:", ["Radiation fully only", "Conduction & convection (silvering cuts radiation)", "Evaporation of lid only", "Gravity"], 1, "Three defences in one flask.", "Science (বিজ্ঞান)", "Heat", 2),
Q("'Latent heat' during melting ice at 0°C:", ["Raises temperature", "Changes state without temperature rise", "Is zero", "Cools ice further"], 1, "Heat used to break bonds (fusion).", "Science (বিজ্ঞান)", "Heat", 3),

// ── UDL & Inclusive Strategies ──
Q("UDL stands for:", ["Universal Design for Learning", "Unit Design Lesson", "Unified Digital Learning", "Universal Day Learning"], 0, "Multiple means of representation, action & engagement.", "Pedagogy (शिक्षाशास्त्र)", "UDL", 2),
Q("Giving a lesson as story, diagram AND hands-on activity follows UDL's:", ["Single textbook", "Multiple means of representation", "Only assessment choice", "Seating rule"], 1, "Same concept, many doors.", "Pedagogy (शिक्षाशास्त्र)", "UDL", 2),
Q("Allowing students to answer by speaking, drawing or writing is UDL's:", ["Multiple means of action & expression", "Free periods", "No assessment", "Only gifts"], 0, "Expression choices reveal true learning.", "Pedagogy (शिक्षाशास्त्र)", "UDL", 2),
Q("Flexible seating & choice in topics mainly raise UDL's:", ["Engagement (multiple means)", "Silence", "Uniformity", "Cost"], 0, "Interest & autonomy fuel persistence.", "Pedagogy (शिक्षाशास्त्र)", "UDL", 3),
Q("Captioned videos help:", ["Only deaf students", "Deaf learners + language learners + noisy class — everyone (universal benefit)", "No one", "Only teachers"], 1, "Design for margins benefits all.", "Pedagogy (शिक्षाशास्त्र)", "UDL", 1),
Q("IEP (Individualised Education Plan) is made for:", ["Whole class same plan", "A specific child with special needs (goals, supports, review)", "Teachers transfer", "Toppers only"], 1, "Team plan with parents & specialists.", "Pedagogy (शिक्षाशास्त्र)", "UDL", 2),
Q("'Scaffolded worksheet' (hints in Q1-2, independent later) shows:", ["Cheating aid", "Gradual release of responsibility", "Easy paper leak", "Copying"], 1, "Support fades as skill grows.", "Pedagogy (शिक्षाशास्त्र)", "UDL", 2),
Q("Peer tutoring benefits:", ["Only weak student", "Both — tutor consolidates by teaching (protégé effect)", "None", "Teacher rest mainly"], 1, "Teaching is the deepest learning.", "Pedagogy (शिक्षाशास्त्र)", "UDL", 3),

// ── Blockchain Basics ──
Q("Blockchain is best imagined as:", ["A bank vault", "A shared digital ledger copied on many computers, entries linked in blocks", "A crypto coin only", "Wi-Fi router"], 1, "Distributed ledger — tamper-evident.", "Computer & ICT", "Blockchain", 1),
Q("'Decentralised' means blockchain data is controlled by:", ["One office", "No single owner — network of nodes verifies", "Government only", "One bank"], 1, " consensus among nodes replaces central record-keeper.", "Computer & ICT", "Blockchain", 2),
Q("Cryptocurrency like bitcoin uses blockchain mainly to:", ["Print notes", "Record transfers transparently & prevent double-spending", "Store photos", "Mine gold"], 1, "Public ledger of transactions.", "Computer & ICT", "Blockchain", 2),
Q("A major caution about crypto investments in India:", ["Guaranteed by RBI", "Highly volatile & risky; not legal tender", "Tax-free always", "Bank insured"], 1, "RBI repeatedly warns; VDA tax rules apply.", "Computer & ICT", "Blockchain", 2),
Q("'Smart contract' is:", ["Paper agreement", "Self-executing code on blockchain when conditions meet", "Lawyer's app", "E-mail"], 1, "Automatic escrow-like execution.", "Computer & ICT", "Blockchain", 3),
Q("Blockchain beyond coins can record:", ["Only games", "Land records, certificates, supply chains", "Nothing provable", "Only photos"], 1, "Andhra/telangana land pilots & certificate chains exist.", "Computer & ICT", "Blockchain", 2),
Q("Why is changing old blockchain records hard?", ["Password lost", "Each block links by cryptographic hash to next — tampering breaks the chain", "Internet slow", "Coins melt"], 1, "Hash chaining = tamper evidence.", "Computer & ICT", "Blockchain", 3),
Q("Digital rupee (CBDC) differs from crypto as it is:", ["Anonymous coin", "Issued by RBI as legal tender in digital form", "Mined by public", "Foreign currency"], 1, "e₹ pilots by RBI (2022).", "Computer & ICT", "Blockchain", 2),

// ── UPI & Digital Economy ──
Q("UPI transactions grew huge mainly because they are:", ["Costly & slow", "Instant, free/cheap & work 24×7 between banks", "Only for rich", "Cheque based"], 1, "NPCI's UPI (2016) — global case study.", "Economy (অর্থনীতি)", "Digital Economy", 1),
Q("A 'payment aggregator' (Razorpay/PhonePe business side) helps shops:", ["Avoid banks fully illegal", "Accept many payment modes via one integration", "Print currency", "Skip tax legal"], 1, "RBI-regulated gateways.", "Economy (অর্থনীতি)", "Digital Economy", 3),
Q("Digital payments reduce economy's:", ["Transparency", "Cash handling cost & black money trails", "Bank jobs only concern", "Tax base forever"], 1, "Traceable money flow aids tax & credit.", "Economy (অর্থনীতি)", "Digital Economy", 2),
Q("Small shops accepting QR codes is example of:", ["Barter", "Financial digitisation at grassroots (low-cost acceptance infra)", "Only urban trend", "Illegal practice"], 1, "Soundbox era kirana digitisation.", "Economy (অর্থনীতি)", "Digital Economy", 1),
Q("'Gig economy' workers (delivery, ride apps) concern policy due to:", ["No issues", "Lack of social security — Code on Social Security & state welfare boards rising", "Excess salary", "Only holidays"], 1, "e-Shram registration for unorganised workers.", "Economy (অর্থনীতি)", "Digital Economy", 3),
Q("India Stack refers to:", ["Steel plants", "Open digital infra layers (Aadhaar, UPI, DigiLocker APIs)", "Book stack", "Railway stack"], 1, "Digital public infrastructure model exported globally.", "Economy (অর্থনীতি)", "Digital Economy", 2),
Q("E-commerce's 'dark pattern' means:", ["Black theme design illegal alone", "Deceptive UI tricks pushing users to buy/share (govt guidelines 2023)", "Night delivery", "Discount code"], 1, "Consumer protection against manipulative design.", "Economy (অর্থনীতি)", "Digital Economy", 3),
Q("Rupay-UPI credit line & CBDC aim to deepen:", ["Cash printing", "Formal digital credit & payment choice", "Imports", "Tourism only"], 1, "Credit on UPI expands small-ticket formal loans.", "Economy (অর্থনীতি)", "Digital Economy", 3),

// ── Samaresh Majumdar ──
Q("'উত্তরাধিকার–কালবেলা–কালপুরুষ' ত্রয়ীর লেখক:", ["সমরেশ মজুমদার", "সুনীল গঙ্গোপাধ্যায়", "অতীন বন্দ্যোপাধ্যায়", "শীর্ষেন্দু"], 0, "অনিমেষের জীবনে রাজনৈতিক যুগের দলিল।", "Bengali (বাংলা)", "Samaresh Majumdar", 1),
Q("সমরেশের 'গর্ভধারিণী' উপন্যাসের পটভূমি:", ["নকশাল-পরবর্তী উত্তরবঙ্গের চা-বাগান ও যুবসমাজ", "মুঘল দরবার", "কলকাতা 1850", "বিদেশ"], 0, "চা-বাগান অঞ্চলের বেকার যুবকের গল্প।", "Bengali (বাংলা)", "Samaresh Majumdar", 2),
Q("'সাতকাহন' কার রচনা (দীপাবলি)?", ["সমরেশ মজুমদার এর 'সাতকাহন' নারী-সংগ্রামের উপন্যাস", "আশাপূর্ণা", "মহাশ্বেতা", "লীলা"], 0, "দীপাবলির লড়াই — জনপ্রিয় ধারাবাহিক উপন্যাস।", "Bengali (বাংলা)", "Samaresh Majumdar", 2),
Q("সমরেশের গোয়েন্দা চরিত্র:", ["অর্জুন (কিশোর গোয়েন্দা)", "ব্যোমকেশ তাঁর সৃষ্টি নয়", "ফেলুদা", "কিরীটী"], 0, "অর্জুন সিরিজ কিশোর পাঠকের প্রিয়।", "Bengali (বাংলা)", "Samaresh Majumdar", 2),
Q("'কালবেলা' তে অনিমেষ জড়িয়ে পড়ে:", ["নকশাল আন্দোলনে", "ব্যবসায়", "খেলায়", "তীর্থে"], 0, "সত্তরের দশকের রাজনৈতিক উত্তাপের প্রত্যক্ষ চিত্র।", "Bengali (বাংলা)", "Samaresh Majumdar", 1),
Q("সমরেশের জন্ম ও বেড়ে ওঠা:", ["জলপাইগুড়ি (উত্তরবঙ্গ)", "কলকাতা খাঁটি", "ঢাকা", "শিলং"], 0, "চা-বাগান-ঘেরা উত্তরবঙ্গ তাঁর চির-পটভূমি।", "Bengali (বাংলা)", "Samaresh Majumdar", 3),
Q("'বন্দুক, রাইফেল...' নকশাল গল্প-ধারায় সমরেশের অবস্থান:", ["শুধু রোমান্স", "প্রত্যক্ষ অভিজ্ঞতা-ভিত্তিক রাজনৈতিক যুগ-দলিলকার", "বিজ্ঞান কল্পকাহিনি", "রূপকথা"], 1, "যুগের সাক্ষী হিসেবে তাঁর ত্রয়ী অনন্য।", "Bengali (বাংলা)", "Samaresh Majumdar", 3),
Q("'মৌসুমী' থেকে 'দৌড়' — সমরেশের ছোটগল্পের প্রিয় ভূখণ্ড:", ["উত্তরবঙ্গের মানুষ-প্রকৃতি", "দিল্লি", "বোম্বে ফিল্ম", "লন্ডন"], 0, "ডুয়ার্সের মাটি তাঁর গদ্যের প্রাণ।", "Bengali (বাংলা)", "Samaresh Majumdar", 2),

// ── Prayojanmulak Hindi ──
Q("'प्रयोजनमूलक हिंदी' का मुख्य क्षेत्र:", ["कविता रस", "कार्यालय, बैंक, प्रशासन व तकनीकी कार्यों की भाषा", "पौराणिक कथा", "लोकगीत"], 1, "व्यावहारिक/प्रयोग-क्षेत्र की हिंदी।", "Hindi / हिन्दी", "प्रयोजनमूलक हिंदी", 2),
Q("कार्यालयी पत्र में 'संदर्भ' लिखना क्यों आवश्यक?", ["सजावट हेतु", "पूर्व पत्र-व्यवहार से जोड़कर विषय स्पष्ट करने हेतु", "लंबाई बढ़ाने", "नियम नहीं"], 1, "संदर्भ व विषय पत्र की पहचान होते हैं।", "Hindi / हिन्दी", "प्रयोजनमूलक हिंदी", 1),
Q("'अधिसूचना' (Notification) प्रकाशित की जाती है:", ["समाचार-पत्र में केवल विज्ञापन रूप", "राजपत्र (Gazette) में आधिकारिक घोषणा हेतु", "पुस्तक में", "पोस्टर में"], 1, "सरकारी नियम-निर्णय गजट में छपते हैं।", "Hindi / हिन्दी", "प्रयोजनमूलक हिंदी", 2),
Q("'परिपत्र' (Circular) का उद्देश्य:", ["एक व्यक्ति को आदेश", "एक साथ कई कार्यालयों/व्यक्तियों को समान सूचना", "विज्ञापन", "न्यायालय समन"], 1, "सामूहिक सूचनार्थ परिपत्र।", "Hindi / हिन्दी", "प्रयोजनमूलक हिंदी", 1),
Q("टिप्पणी (Noting) कार्यालय में क्यों लिखी जाती है?", ["फाइल सजाने", "प्रस्ताव पर विचार, तथ्य व सुझाव दर्ज करने हेतु", "समय काटने", "केवल हस्ताक्षर हेतु"], 1, "टिप्पणी ही निर्णय की नींव बनती है।", "Hindi / हिन्दी", "प्रयोजनमूलक हिंदी", 2),
Q("'शुद्धिपत्र' (Corrigendum) जारी होता है:", ["नया कानून", "पहले प्रकाशित सूचना की त्रुटि सुधारने", "बधाई संदेश", "विज्ञप्ति रद्द करने का नाम यही है"], 1, "त्रुटि-सुधार हेतु शुद्धिपत्र।", "Hindi / हिन्दी", "प्रयोजनमूलक हिंदी", 2),
Q("राजभाषा नियमों के अनुसार केंद्र सरकार के पत्राचार में हिंदी को:", ["वर्जित", "'क' क्षेत्र में अनिवार्य प्रयोग बढ़ाया गया है", "केवल मौखिक", "कोई नियम नहीं"], 1, "क्षेत्र क (हिंदी भाषी) में हिंदी पत्राचार अनिवार्य सा।", "Hindi / हिन्दी", "प्रयोजनमूलक हिंदी", 3),
Q("'अनुस्मारक' (Reminder) पत्र कब लिखा जाता है?", ["पहले पत्र से पहले", "पूर्व पत्र का उत्तर न मिलने पर स्मरण कराने", "छुट्टी मांगने", "नियुक्ति"], 1, "स्मरण-पत्र ही अनुस्मारक/अनुस्मारक-पत्र है।", "Hindi / हिन्दी", "प्रयोजनमूलक हिंदी", 1),
// ── Indian Rivers & Lakes Revision ──
Q("The river called 'Dakshin Ganga' (Ganga of the South) is:", ["Krishna", "Godavari (largest peninsular river)", "Kaveri", "Mahanadi"], 1, "Godavari (~1,465 km) earns the Dakshin Ganga title.", "Geography (ভারত ও পশ্চিমবঙ্গ)", "Indian Rivers", 1),
Q("Hirakud Dam, among the world's longest earthen dams, is built on:", ["Godavari", "Mahanadi (Odisha)", "Krishna", "Tungabhadra"], 1, "Hirakud near Sambalpur, opened 1957.", "Geography (ভারত ও পশ্চিমবঙ্গ)", "Indian Rivers", 2),
Q("River Kaveri disputes mainly involve states:", ["WB & Odisha", "Karnataka & Tamil Nadu", "AP & Odisha", "Kerala & Goa"], 1, "Century-old Kaveri water-sharing dispute.", "Geography (ভারত ও পশ্চিমবঙ্গ)", "Indian Rivers", 1),
Q("The Narmada flows west into:", ["Bay of Bengal", "Arabian Sea (Gulf of Khambhat)", "Lake Chilika", "Rann only end"], 1, "Rift-valley west-flowing river.", "Geography (ভারত ও পশ্চিমবঙ্গ)", "Indian Rivers", 1),
Q("Wular Lake (J&K), one of Asia's largest freshwater lakes, is fed by river:", ["Beas", "Jhelum", "Chenab", "Ravi"], 1, "Jhelum passes through Wular.", "Geography (ভারত ও পশ্চিমবঙ্গ)", "Indian Rivers", 2),
Q("Jog/Gersoppa Falls (Sharavathi) are in:", ["Karnataka", "Kerala", "Goa border only", "TN"], 0, "Jog Falls among India's tallest plunge waterfalls.", "Geography (ভারত ও পশ্চিমবঙ্গ)", "Indian Rivers", 2),
Q("River Brahmaputra enters India (Arunachal) as:", ["Tsangpo only name", "Siang/Dihang", "Jamuna", "Teesta"], 1, "Yarlung Tsangpo → Siang → Brahmaputra in Assam.", "Geography (ভারত ও পশ্চিমবঙ্গ)", "Indian Rivers", 2),
Q("Chilika Lake (Odisha) is famous as:", ["Salt crater", "India's largest coastal lagoon & Ramsar site (Irrawaddy dolphins)", "Sweetwater well", "Volcanic lake"], 1, "Brackish lagoon, Nalabana bird island.", "Geography (ভারত ও পশ্চিমবঙ্গ)", "Indian Rivers", 2),
];
