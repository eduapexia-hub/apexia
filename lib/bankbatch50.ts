// Apexia Step 77 — Content Batch 51: 2D mensuration advanced / dice-cubes / synonyms / WB tea-jute industry / Harsha-medieval / Governor / chemical reactions / books-authors / Maslow motivation / operating systems / GST deep / Manik Bandopadhyay / Hindi sandhi-samas. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch50Questions: BankQ[] = [
// ── 2D Mensuration Advanced ──
Q("A path 2 m wide runs inside a 30×20 m garden. Path area?", ["184 m²", "200 m²", "176 m²", "160 m²"], 0, "Inner 26×16=416; outer 600; path = 184 m².", "Maths", "Mensuration 2D", 3),
Q("Wheel radius 35 cm makes how many revolutions in 1.1 km?", ["400", "500", "450", "550"], 1, "Circumference 2.2 m; 1100/2.2 = 500.", "Maths", "Mensuration 2D", 2),
Q("A square & circle have same perimeter 44 cm. Which has larger area?", ["Square", "Circle", "Equal", "Data missing"], 1, "Circle area ≈154 cm² vs square 121 — circle always larger for same perimeter.", "Maths", "Mensuration 2D", 3),
Q("Area of an equilateral triangle of side 4 cm:", ["8√3", "4√3 cm²", "16 cm²", "2√3"], 1, "(√3/4)×16 = 4√3 cm².", "Maths", "Mensuration 2D", 2),
Q("A rhombus has diagonals 10 & 24 cm. Its side?", ["13 cm", "12 cm", "14 cm", "17 cm"], 0, "Half-diagonals 5,12 → side √(25+144)=13.", "Maths", "Mensuration 2D", 3),
Q("Cost of flooring 12×9 m room at ₹25/m²:", ["₹2,500", "₹2,700", "₹2,800", "₹2,400"], 1, "108×25 = ₹2,700.", "Maths", "Mensuration 2D", 1),
Q("If radius of a circle is doubled, area becomes:", ["Double", "4 times", "8 times", "√2 times"], 1, "Area ∝ r² → 4×.", "Maths", "Mensuration 2D", 1),
Q("A sector of 90° in circle radius 7 cm has area:", ["38.5 cm²", "49 cm²", "35 cm²", "42 cm²"], 0, "(90/360)×(22/7)×49 = 38.5 cm².", "Maths", "Mensuration 2D", 2),

// ── Dice & Cubes ──
Q("A die has 1 opposite 5, 2 opposite 4. Number opposite 3?", ["6", "1", "2", "Cannot say without third pair"], 0, "Remaining pair: 3 opposite 6.", "Reasoning (বুদ্ধিমত্তা)", "Dice", 1),
Q("In a standard dice, sum of opposite faces is:", ["6", "7", "8", "9"], 1, "1-6, 2-5, 3-4 → each pair sums 7 (standard dice rule).", "Reasoning (বুদ্ধিমত্তা)", "Dice", 1),
Q("A 4 cm cube painted & cut into 1 cm cubes: how many small cubes?", ["16", "64", "32", "48"], 1, "4³ = 64.", "Reasoning (বুদ্ধিমত্তা)", "Cubes", 1),
Q("Of those 64 cubes, how many have paint on exactly 3 faces?", ["12", "8 (corners)", "24", "6"], 1, "Only 8 corner cubes have 3 painted faces.", "Reasoning (বুদ্ধিমত্তা)", "Cubes", 2),
Q("Cubes with exactly 2 painted faces (4×4×4):", ["16", "24 (12 edges × 2)", "12", "36"], 1, "Edge-middle cubes: 12 edges × (4−2) = 24.", "Reasoning (বুদ্ধিমত্তা)", "Cubes", 3),
Q("Cubes with NO paint (4×4×4 painted cube)?", ["4", "8 (inner 2×2×2)", "16", "0"], 1, "(n−2)³ = 2³ = 8 fully inner cubes.", "Reasoning (বুদ্ধিমত্তা)", "Cubes", 3),
Q("Two dice thrown: probability both show same number (doubles)?", ["1/6", "1/36", "5/36", "1/3"], 0, "6 favourable of 36 = 1/6.", "Reasoning (বুদ্ধিমত্তা)", "Dice", 2),
Q("A cube net shows cross shape with centre 'A', top 'B'. When folded, B is opposite:", ["A", "The bottom flap opposite the top in the cross", "Left flap", "Right flap"], 1, "In cross nets, flaps across the centre are opposite pairs.", "Reasoning (বুদ্ধিমত্তা)", "Cubes", 3),

// ── Synonyms Advanced ──
Q("Synonym of 'Candid':", ["Secretive", "Frank & honest", "Rude", "Clever"], 1, "Candid = open, truthful.", "English", "Synonyms", 1),
Q("'Abandon' best matches:", ["Keep", "Give up completely", "Build", "Search"], 1, "Abandon = desert/leave forever.", "English", "Synonyms", 1),
Q("'Vast' is closest to:", ["Tiny", "Immense", "Narrow", "Distant only"], 1, "Vast = extremely large.", "English", "Synonyms", 1),
Q("Synonym of 'Reluctant':", ["Eager", "Unwilling", "Ready", "Happy"], 1, "Reluctant = hesitant, unwilling.", "English", "Synonyms", 2),
Q("'Transparent' (of a process) means:", ["Invisible glass", "Open & clear, nothing hidden", "Slow", "Costly"], 1, "Transparent working = accountable openness.", "English", "Synonyms", 2),
Q("Closest synonym of 'Vigorous':", ["Weak", "Energetic & strong", "Lazy", "Silent"], 1, "Vigorous = full of vigour.", "English", "Synonyms", 2),
Q("'Obsolete' means:", ["Modern", "Out of use / outdated", "Popular", "Expensive"], 1, "Obsolete technology = no longer used.", "English", "Synonyms", 2),
Q("Synonym of 'Frugal' (spending habit):", ["Wasteful", "Economical/thrifty", "Generous always", "Rich"], 1, "Frugal = careful with money/resources.", "English", "Synonyms", 3),

// ── WB Industry: Tea, Jute & More ──
Q("Darjeeling tea got India's first GI tag in year:", ["2004", "2010", "2000", "2017"], 0, "Darjeeling Tea (word & logo) — first GI, 2004-05.", "West Bengal GK", "WB Industry", 2),
Q("India's jute industry is concentrated along river:", ["Teesta", "Hooghly (Kolkata belt)", "Damodar", "Subarnarekha"], 1, "Jute mills line the Hooghly — 'golden fibre' belt.", "West Bengal GK", "WB Industry", 1),
Q("Terai-Dooars tea region lies in:", ["South Bengal", "North Bengal foothills (Jalpaiguri-Alipurduar)", "Purulia", "Medinipur coast"], 1, "Dooars gardens produce strong CTC teas.", "West Bengal GK", "WB Industry", 2),
Q("Durgapur is called the 'Steel City of Bengal' mainly due to:", ["SAIL Durgapur Steel Plant & Alloy Steels Plant", "Coal only", "Jute mills", "Tea auctions"], 0, "SAIL plants + industrial belt in Paschim Bardhaman.", "West Bengal GK", "WB Industry", 2),
Q("Haldia is famous for:", ["Tea gardens", "Port & petrochemical complex", "Handloom only", "Ski resort"], 1, "Haldia Dock + IOC/Haldia Petrochemicals.", "West Bengal GK", "WB Industry", 1),
Q("Kolkata's Salt Lake Sector V is known as:", ["Garment hub", "IT hub (electronics complex)", "Steel market", "Wholesale spice market"], 1, "Sector V — Bengal's IT corridor seed.", "West Bengal GK", "WB Industry", 1),
Q("'Petrapole' land port (North 24 Parganas) handles trade with:", ["Nepal", "Bangladesh (Benapole opposite)", "Bhutan", "Myanmar"], 1, "Petrapole-Benapole — major India-Bangladesh trade gate.", "West Bengal GK", "WB Industry", 3),
Q("Bengal's famous handloom 'tant' saree clusters include:", ["Shantipur & Fulia (Nadia)", "Darjeeling", "Siliguri only", "Digha"], 0, "Shantipur, Fulia, Dhaniakhali — GI-linked tant traditions.", "West Bengal GK", "WB Industry", 2),

// ── Harsha & Early Medieval India ──
Q("Harshavardhana's capital was:", ["Pataliputra", "Kannauj", "Ujjain", "Thanesar only"], 1, "Harsha shifted from Thanesar to Kannauj (7th century).", "History (ভারতের ইতিহাস)", "Early Medieval", 1),
Q("Chinese pilgrim Xuanzang (Hiuen Tsang) visited India during:", ["Ashoka", "Harsha's reign", "Akbar", "Kanishka"], 1, "Xuanzang attended Harsha's Kannauj assembly (643 CE).", "History (ভারতের ইতিহাস)", "Early Medieval", 1),
Q("Harsha was stopped from Deccan expansion by Chalukya king:", ["Pulakesin II (on Narmada bank)", "Krishna I", "Vikramaditya VI", "Narasimhavarman"], 0, "Pulakesin II defeated Harsha (c. 618-619 CE).", "History (ভারতের ইতিহাস)", "Early Medieval", 2),
Q("Banabhatta wrote 'Harshacharita' & which classic novel?", ["Kadambari", "Dashakumaracharita", "Mrichchhakatika", "Ratnavali (Harsha's own)"], 0, "Kadambari by Bana; Ratnavali is attributed to Harsha himself.", "History (ভারতের ইতিহাস)", "Early Medieval", 3),
Q("The tripartite struggle (8th-10th c.) for Kannauj was among:", ["Gupta-Mughal-Maratha", "Palas, Pratiharas & Rashtrakutas", "Chola-Chera-Pandya", "Sultanate states"], 1, "Three-cornered fight weakened all three empires.", "History (ভারতের ইতিহাস)", "Early Medieval", 2),
Q("Pala empire's founder (750 CE) in Bengal:", ["Dharmapala", "Gopala (elected by people)", "Devapala", "Mahipala"], 1, "Gopala chosen by chieftains to end Matsya-nyaya (anarchy).", "History (ভারতের ইতিহাস)", "Early Medieval", 2),
Q("Vikramshila University was founded by Pala king:", ["Gopala", "Dharmapala", "Devapala", "Rampala"], 1, "Dharmapala founded Vikramshila (Bhagalpur region).", "History (ভারতের ইতিহাস)", "Early Medieval", 2),
Q("Sena dynasty of Bengal (Ballal Sen, Lakshman Sen) is remembered for:", ["Nalanda founding", "Kulinism system & last Hindu rule before Bakhtiyar Khalji (1204)", "Mughal alliance", "Sea trade only"], 1, "Lakshman Sen's Nadia fell to Bakhtiyar's surprise raid.", "History (ভারতের ইতিহাস)", "Early Medieval", 3),

// ── The Governor ──
Q("Governor of a state is appointed by:", ["Chief Minister", "President (Art 155)", "Legislative Assembly", "Chief Justice"], 1, "Appointed by President, holds office during pleasure (Art 156).", "Polity (সংবিধান)", "Governor", 1),
Q("Minimum age for a Governor:", ["25", "35 years", "30", "40"], 1, "Indian citizen, 35+ (Art 157).", "Polity (সংবিধান)", "Governor", 1),
Q("Governor's power to issue ordinances lies in Article:", ["213", "123 centre", "368", "356"], 0, "Art 213 (State); Art 123 is President's ordinance power.", "Polity (সংবিধান)", "Governor", 2),
Q("A Governor can reserve a state bill for President under Article:", ["200", "201 effect", "254", "356"], 0, "Art 200 — assent, withhold, or reserve for President.", "Polity (সংবিধান)", "Governor", 2),
Q("The Governor's address to state legislature at the year's first session is under:", ["Art 176", "Art 87 centre", "Art 200", "Art 163"], 0, "Special address (like President's Art 87).", "Polity (সংবিধান)", "Governor", 3),
Q("Sarkaria Commission mainly recommended on:", ["Tax reforms", "Centre-State relations & Governor's role", "Election funding", "Banking"], 1, "1983 Sarkaria — restrained use of Art 356 & Governor neutrality.", "Polity (সংবিধান)", "Governor", 3),
Q("Governor is Chancellor of:", ["Private universities only", "State universities (by convention/statute)", "IITs", "CBSE"], 1, "Governor as Chancellor of state universities.", "Polity (সংবিধান)", "Governor", 2),
Q("Who administers oath to the Governor?", ["President", "Chief Justice of the High Court", "CM", "Speaker"], 1, "Art 159 — HC Chief Justice (or senior-most judge).", "Polity (সংবিধান)", "Governor", 2),

// ── Chemical Reactions ──
Q("Burning of magnesium in air is a:", ["Displacement", "Combination reaction (Mg + O₂ → MgO)", "Decomposition", "Neutralisation"], 1, "Two reactants combine into one product.", "Science (বিজ্ঞান)", "Chemical Reactions", 1),
Q("Electrolysis of water is an example of:", ["Combination", "Decomposition reaction", "Displacement", "Precipitation"], 1, "Electricity splits 2H₂O → 2H₂ + O₂.", "Science (বিজ্ঞান)", "Chemical Reactions", 1),
Q("Zinc + copper sulphate → zinc sulphate + copper is:", ["Displacement reaction", "Combination", "Double displacement", "Oxidation of zinc only naming"], 0, "More reactive Zn displaces Cu — solution turns colourless.", "Science (বিজ্ঞান)", "Chemical Reactions", 2),
Q("Mixing barium chloride & sodium sulphate gives white precipitate by:", ["Displacement", "Double displacement (precipitation)", "Combination", "Decomposition"], 1, "Ions exchange partners; BaSO₄ precipitates.", "Science (বিজ্ঞান)", "Chemical Reactions", 2),
Q("Rusting of iron is chemically:", ["Reduction", "Slow oxidation forming hydrated iron oxide", "Evaporation", "Sublimation"], 1, "Needs oxygen + moisture; prevented by paint/galvanisation.", "Science (বিজ্ঞান)", "Chemical Reactions", 1),
Q("In reaction Zn + H₂SO₄ → ZnSO₄ + H₂, the oxidised substance is:", ["H₂SO₄", "Zinc (loses electrons)", "Hydrogen", "Sulphate"], 1, "Zn → Zn²⁺ oxidation; hydrogen reduced.", "Science (বিজ্ঞান)", "Chemical Reactions", 3),
Q("Respiration is a type of ___ reaction releasing energy.", ["Endothermic only", "Exothermic oxidation of glucose", "Photochemical", "Displacement"], 1, "C₆H₁₂O₆ + 6O₂ → CO₂ + water + energy (ATP).", "Science (বিজ্ঞান)", "Chemical Reactions", 2),
Q("Quick lime + water → slaked lime + heat: this is:", ["Endothermic", "Exothermic combination", "Decomposition", "Neutralisation acid-base only"], 1, "CaO + H₂O → Ca(OH)₂ + heat — hisses & steams.", "Science (বিজ্ঞান)", "Chemical Reactions", 2),

// ── Books & Authors (World + India) ──
Q("'Guide' and 'The Guide' author R.K. Narayan created fictional town:", ["Malgudi", "Wessex", "Yoknapatawpha", "Derry"], 0, "Malgudi Days — Narayan's immortal south-Indian town.", "General Knowledge", "Books & Authors", 1),
Q("'Wings of Fire' is the autobiography of:", ["Kalam's co-author only", "Dr. A.P.J. Abdul Kalam", "Vikram Sarabhai", "Homi Bhabha"], 1, "Kalam's life from Rameswaram to Rashtrapati Bhavan.", "General Knowledge", "Books & Authors", 1),
Q("'The Discovery of India' was written by Nehru during:", ["London stay", "Ahmednagar Fort prison (1944-46)", "PM tenure", "Student days"], 1, "His civilisational history from prison.", "General Knowledge", "Books & Authors", 2),
Q("'Alice's Adventures in Wonderland' author:", ["Lewis Carroll", "Charles Dickens", "J.K. Rowling", "Ruskin Bond"], 0, "Lewis Carroll (Charles Dodgson), 1865.", "General Knowledge", "Books & Authors", 2),
Q("'Long Walk to Freedom' is autobiography of:", ["Gandhi", "Nelson Mandela", "Lincoln", "Churchill"], 1, "Mandela's anti-apartheid journey (1994).", "General Knowledge", "Books & Authors", 2),
Q("Homer's epics are:", ["Iliad & Odyssey", "Aeneid (Vergil's)", "Divine Comedy", "Beowulf"], 0, "Iliad (Troy war) & Odyssey (Odysseus' return).", "General Knowledge", "Books & Authors", 3),
Q("'Exam Warriors' book for students is authored by:", ["Narendra Modi", "Abdul Kalam in 1999", "Pranab Mukherjee", "Anita Desai"], 0, "PM Modi's stress-free exam guidance book.", "General Knowledge", "Books & Authors", 2),
Q("'Saket' poet Maithilisharan Gupt belonged to era:", ["Chhayavad trio", "Dwivedi Yug (nationalist era)", "Bhakti", "Pragativad only"], 1, "Dwivedi-era Khari Boli shaper & Rashtrakavi.", "General Knowledge", "Books & Authors", 3),

// ── Maslow & Motivation ──
Q("Maslow's hierarchy starts from the base of:", ["Esteem", "Physiological needs (food, water, rest)", "Self-actualisation", "Safety"], 1, "Basic needs first — hungry child cannot focus on esteem.", "Pedagogy (शिक्षाशास्त्र)", "Motivation", 1),
Q("According to Maslow, after physiological comes:", ["Love/belonging", "Safety needs", "Esteem", "Self-actualisation"], 1, "Safety → Love → Esteem → Self-actualisation.", "Pedagogy (शिक्षाशास्त्र)", "Motivation", 1),
Q("Intrinsic motivation means learning for:", ["Prizes", "Its own joy/interest", "Fear of punishment", "Marks only"], 1, "Internal drive lasts longest.", "Pedagogy (शिक्षाशास्त्र)", "Motivation", 1),
Q("A teacher gives specific praise 'Your method is new!' rather than only marks. This builds:", ["Extrinsic only", "Intrinsic motivation & growth mindset", "Fear", "Competition only"], 1, "Process praise motivates deeper than person labels.", "Pedagogy (शिक्षाशास्त्र)", "Motivation", 2),
Q("'Self-actualisation' at Maslow's top means:", ["Wealth", "Realising one's full potential", "Fame", "Power"], 1, "Becoming what one is capable of becoming.", "Pedagogy (शिक्षाशास्त्र)", "Motivation", 2),
Q("Achievement motivation (McClelland) drives students who:", ["Avoid tasks", "Set challenging-but-reachable goals & seek feedback", "Only easy tasks", "Never try"], 1, "Need for achievement (n-Ach).", "Pedagogy (शिक्षाशास्त्र)", "Motivation", 3),
Q("Which classroom practice KILLS motivation?", ["Choices in tasks", "Constant comparison & sarcasm before class", "Clear goals", "Celebrating effort"], 1, "Public humiliation destroys willingness to try.", "Pedagogy (शिक्षाशास्त्र)", "Motivation", 2),
Q("Weiner's attribution theory: a healthy learner attributes success to:", ["Luck", "Effort & strategy (controllable causes)", "Teacher's mood", "Easy paper only"], 1, "'I prepared well' → tries harder next time.", "Pedagogy (शिक्षाशास्त्र)", "Motivation", 3),

// ── Operating Systems ──
Q("An Operating System is best described as:", ["A game", "Software managing hardware & running applications (Windows, Android, Linux)", "Antivirus only", "A browser"], 1, "OS = manager between user, apps & hardware.", "Computer & ICT", "Operating Systems", 1),
Q("Android is based on which kernel?", ["Windows NT", "Linux", "DOS", "Unix System V only"], 1, "Android uses modified Linux kernel.", "Computer & ICT", "Operating Systems", 1),
Q("Which is NOT an operating system?", ["Ubuntu", "Microsoft Excel", "macOS", "iOS"], 1, "Excel is application software.", "Computer & ICT", "Operating Systems", 1),
Q("'Booting' means:", ["Kicking the computer", "Starting up & loading the OS into memory", "Shutting down", "Installing games"], 1, "From power-on self-test to desktop ready.", "Computer & ICT", "Operating Systems", 2),
Q("RAM differs from hard disk because RAM:", ["Stores permanently", "Loses data when power goes off (volatile)", "Is slower", "Is a printer"], 1, "RAM = temporary working memory.", "Computer & ICT", "Operating Systems", 1),
Q("A file system (NTFS, FAT32) mainly:", ["Designs photos", "Organises how files are stored & retrieved on disk", "Connects internet", "Types letters"], 1, "Filing-cabinet logic of the computer.", "Computer & ICT", "Operating Systems", 2),
Q("Open-source OS example:", ["Windows 11", "Linux (Ubuntu)", "macOS", "iOS"], 1, "Linux code is free & modifiable.", "Computer & ICT", "Operating Systems", 1),
Q("'Multitasking' in OS means:", ["Many users typing", "Running multiple programs seemingly at once", "Many computers", "Printing fast"], 1, "CPU switches tasks rapidly.", "Computer & ICT", "Operating Systems", 2),

// ── GST Deep ──
Q("GST was launched in India on:", ["1 April 2017", "1 July 2017", "15 Aug 2017", "1 Jan 2018"], 1, "101st Amendment; 'One Nation One Tax'.", "Economy (অর্থনীতি)", "GST", 1),
Q("GST Council is chaired by:", ["PM", "Union Finance Minister", "RBI Governor", "CAG"], 1, "Centre + states decide rates jointly (Art 279A).", "Economy (অর্থনীতি)", "GST", 2),
Q("Tax on inter-state supply is called:", ["CGST", "IGST", "SGST", "UTGST"], 1, "Integrated GST collected by Centre, shared later.", "Economy (অর্থনীতি)", "GST", 1),
Q("Input Tax Credit (ITC) means a business can:", ["Avoid all tax", "Claim credit for GST paid on inputs against output tax", "Print invoices", "Skip registration"], 1, "Prevents tax-on-tax (cascading).", "Economy (অর্থনীতি)", "GST", 2),
Q("Which tax was NOT subsumed in GST?", ["Excise duty", "Basic Customs Duty (still separate)", "VAT", "Service tax"], 1, "Customs & taxes on petrol/alcohol (state excise) remain outside GST.", "Economy (অর্থনীতি)", "GST", 3),
Q("GSTIN is a ___ digit alphanumeric ID.", ["10", "15 (2 state + 10 PAN + 3)", "12", "16"], 1, "GSTIN embeds the PAN.", "Economy (অর্থনীতি)", "GST", 2),
Q("Current standard GST slabs generally are:", ["Only 28%", "0%, 5%, 12%, 18%, 28%", "Flat 15%", "1% only"], 1, "Multi-slab structure (rationalisation under discussion).", "Economy (অর্থনীতি)", "GST", 1),
Q("Exports under GST are:", ["Taxed 28%", "Zero-rated (no tax, ITC refund)", "Banned", "Taxed double"], 1, "Zero-rating keeps Indian exports competitive.", "Economy (অর্থনীতি)", "GST", 3),

// ── Manik Bandopadhyay ──
Q("'পুতুলনাচের ইতিকথা' এর লেখক:", ["তারাশঙ্কর", "মানিক বন্দ্যোপাধ্যায়", "বিভূতিভূষণ", "শরৎচন্দ্র"], 1, "শশী ডাক্তার ও কুসুম — মানিকের মনস্তাত্ত্বিক শিখর।", "Bengali (বাংলা)", "Manik Bandopadhyay", 1),
Q("'পদ্মানদীর মাঝি' তে কুবের-কপিলা কোন নদীর মানুষ?", ["গঙ্গা", "পদ্মা (ময়নাদ্বীপ যাত্রা)", "ইছামতী", "মেঘনা নামে উল্লেখ থাকলেও পদ্মাই কেন্দ্র"], 1, "হোসেন মিয়াঁর ময়নাদ্বীপ — উপনিবেশের স্বপ্ন ও শোষণ।", "Bengali (বাংলা)", "Manik Bandopadhyay", 1),
Q("মানিকের প্রথম উপন্যাস:", ["জননী (1935)", "দিবারাত্রির কাব্য", "পুতুলনাচ", "অতসী মামী"], 0, "প্রথম গল্প 'অতসী মামী'; প্রথম উপন্যাস 'জননী'।", "Bengali (বাংলা)", "Manik Bandopadhyay", 3),
Q("মানিকের ছোটগল্প 'প্রাগৈতিহাসিক' এর ভিখু চরিত্রটি:", ["দয়ালু সন্ন্যাসী", "আদিম প্রবৃত্তির প্রতীক ডাকাত-প্রকৃতির মানুষ", "শিক্ষক", "জমিদার"], 1, "ভিখু-পাঁচী — প্রবৃত্তি বনাম সভ্যতার টানাপোড়েন।", "Bengali (বাংলা)", "Manik Bandopadhyay", 3),
Q("'অতসী মামী' গল্পটি প্রকাশিত হয় কোন পত্রিকায়?", ["বিচিত্রা", "প্রবাসী", "কল্লোল", "ভারতী"], 0, "বিচিত্রা পত্রিকায় (1928) প্রথম গল্পেই খ্যাতি।", "Bengali (বাংলা)", "Manik Bandopadhyay", 3),
Q("মানিকের সাহিত্যে ফ্রয়েডীয় প্রভাব দেখা যায়:", ["প্রকৃতি বর্ণনায়", "অবচেতন মন ও যৌন-মনস্তত্ত্বের বিশ্লেষণে", "ঐতিহাসিক তথ্যে", "ছন্দে"], 1, "মনোবিশ্লেষণ তাঁর কথাসাহিত্যের অনন্য মাত্রা।", "Bengali (বাংলা)", "Manik Bandopadhyay", 2),
Q("'দিবারাত্রির কাব্য' উপন্যাসের গঠন:", ["তিনটি চরিত্র-খণ্ড (হেরম্ব-আনন্দ-সুপ্রিয়া)", "একটানা বর্ণনা", "চিঠিপত্র", "নাট্যরূপ"], 0, "অসাধারণ গঠন-পরীক্ষার উপন্যাস।", "Bengali (বাংলা)", "Manik Bandopadhyay", 3),
Q("মানিক বন্দ্যোপাধ্যায়ের আসল নাম:", ["প্রবোধকুমার বন্দ্যোপাধ্যায়", "বিভূতিভূষণ বন্দ্যোপাধ্যায়", "তারাশঙ্কর তাঁরই নাম", "সত্যজিৎ তাঁর নাম"], 0, "ডাকনাম 'মানিক' থেকেই সাহিত্যিক নাম।", "Bengali (বাংলা)", "Manik Bandopadhyay", 2),

// ── Hindi Grammar: Sandhi-Samas ──
Q("'विद्यालय' में संधि है:", ["गुण संधि", "दीर्घ संधि (विद्या+आलय)", "वृद्धि", "यण्"], 1, "आ + आ = आ — दीर्घ स्वर संधि।", "Hindi / हिन्दी", "संधि", 1),
Q("'सूर्योदय' का संधि-विच्छेद:", ["सूर्य+उदय (गुण: अ+उ=ओ)", "सूर्यो+दय", "सूर+योदय", "सूर्या+दय"], 0, "सूर्य + उदय = सूर्योदय।", "Hindi / हिन्दी", "संधि", 1),
Q("'नरेश' में कौन-सी संधि?", ["यण्", "गुण संधि (नर+ईश)", "वृद्धि", "व्यंजन"], 1, "अ + ई = ए — गुण।", "Hindi / हिन्दी", "संधि", 2),
Q("'देवालय' का समास-विग्रह 'देव के लिए आलय' — यह समास है:", ["द्वंद्व", "तत्पुरुष (संप्रदान)", "द्विगु", "बहुव्रीहि"], 1, "के लिए — संप्रदान तत्पुरुष।", "Hindi / हिन्दी", "समास", 2),
Q("'नीलकमल' (नीला है जो कमल) में समास:", ["कर्मधारय", "बहुव्रीहि", "द्वंद्व", "अव्ययीभाव"], 0, "विशेषण+विशेष्य — कर्मधारय।", "Hindi / हिन्दी", "संधि", 2),
Q("'दशानन' (दश आनन हैं जिनके — रावण) समास:", ["द्विगु", "बहुव्रीहि", "तत्पुरुष", "द्वंद्व"], 1, "अन्य पदार्थ प्रधान — बहुव्रीहि।", "Hindi / हिन्दी", "समास", 2),
Q("'प्रतिदिन' में समास:", ["अव्ययीभाव", "द्विगु", "कर्मधारय", "तत्पुरुष"], 0, "प्रति अव्यय पूर्वपद — अव्ययीभाव।", "Hindi / हिन्दी", "समास", 1),
Q("'माता-पिता' में समास:", ["तत्पुरुष", "द्वंद्व", "बहुव्रीहि", "द्विगु"], 1, "दोनों पद प्रधान — इतरेतर द्वंद्व।", "Hindi / हिन्दी", "समास", 1),
];
