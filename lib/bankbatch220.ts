import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}

export const batch220Questions: BankQ[] = [
Q("G16 Maths closer: 15% of 300:", ["45", "30", "60", "15"], 0, "10% 30 + 5% 15 = 45.", "Maths", "G16 15pct Of 300 Closer A221", 1),
Q("G16 Series closer: 1, 4, 9, 16, 25, __:", ["36", "30", "32", "49"], 0, "Squares continue.", "Reasoning (বুদ্ধিমত্তা)", "G16 Squares 36 Closer A221", 1),
Q("G16 English closer: Antonym of 'Victory':", ["Defeat", "Triumph", "Success", "Glory"], 0, "Victory's opposite is defeat.", "English", "G16 Victory Defeat Closer A221", 1),
Q("G16 WB closer: West Bengal's state animal:", ["Fishing cat", "Bengal tiger national", "Elephant", "Red panda north"], 0, "Fishing cat is WB's state animal.", "West Bengal (পশ্চিমবঙ্গ)", "G16 WB State Animal Fishing Cat A221", 2),
Q("G16 History closer: Quit India Movement year:", ["1942", "1920", "1930", "1919"], 0, "August 1942, Quit India.", "History (ভারতের ইতihাস)", "G16 Quit India 1942 Closer A221", 1),
Q("G16 Polity closer: Fundamental Rights are in Part:", ["III", "IV DPSP", "II citizenship", "V Union"], 0, "Part III lists Fundamental Rights.", "Polity (সংবিধান)", "G16 Part III FR Closer A221", 1),
Q("G16 Science closer: Chemical symbol of gold:", ["Au", "Ag silver", "Gd gadolinium", "Go"], 0, "Au from Latin aurum.", "Science (বিজ্ঞান)", "G16 Gold Au Symbol Closer A221", 1),
Q("G16 GK closer: National song of India:", ["Vande Mataram", "Jana Gana Mana anthem", "Sare Jahan song", "Amar Shonar"], 0, "Vande Mataram is the national song.", "General Knowledge", "G16 National Song Vande Mataram A221", 1),
Q("G16 Pedagogy closer: Weak student's first step in Apexia:", ["Start easy, small wins, then level up", "Hardest mock first", "Compare with topper", "Skip basics"], 0, "Small wins build confidence.", "Pedagogy (शिक्षাশাস্ত्र)", "G16 Small Wins First Step Closer A221", 1),
Q("G16 ICT closer: WWW full form:", ["World Wide Web", "World Web Window", "Wide World Web", "Web World Wide"], 0, "World Wide Web.", "Computer & ICT", "G16 WWW World Wide Web Closer A221", 1),
Q("G16 Economy closer: RBI issues currency under:", ["RBI Act 1934 (Section 22 sole right)", "Only Finance Act yearly budget", "SEBI Act shares", "Companies Act"], 0, "RBI has sole note-issue right.", "Economy (অর্থনীতি)", "G16 RBI Note Issue Act22 Closer A221", 2),
Q("G16 বাংলা closer: রবীন্দ্রনাথের ছোটগল্প 'কাবুলিওয়ালা'-র কন্যা চরিত্র:", ["মিনি", "বিনোদিনী উপন্যাস", "চারুলতা", "মৃণাল"], 0, "মিনি ও কাবুলিওয়ালার স্নেহ গল্পের প্রাণ।", "Bengali (বাংলা)", "G16 Kabuliwala Mini Closer A221", 1),
Q("G16 हिन्दी closer: 'मधुशाला' के रचयिता:", ["Harivansh Rai Bachchan", "Dinkar", "Nirala", "Mahadevi"], 0, "Madhushala made Harivansh Rai Bachchan immortal.", "Hindi / हिन्दी", "G16 Madhushala Harivansh Rai Bachchan Closer A221", 1),
Q("G16 Speed closer: 72 km/h in m/s:", ["20 m/s", "72 m/s", "25 m/s", "15 m/s"], 0, "72 × 5/18 = 20.", "Maths", "G16 72kmh 20ms Closer A221", 1),
Q("G16 Relation closer: My mother's husband is my:", ["Father", "Uncle", "Brother", "Grandfather"], 0, "Direct relation anchor.", "Reasoning (বুদ্ধিমত্তা)", "G16 Mother Husband Father Closer A221", 1),
Q("G16 Cloze closer: 'Slow and steady ___ the race.'", ["wins", "win", "winning only", "won yesterday only"], 0, "Proverb's fixed verb.", "English", "G16 Slow Steady Wins Race A221", 1),
Q("G16 WB closer: Darjeeling Himalayan Railway UNESCO year (1999):", ["1999", "2009", "1989", "2019"], 0, "Toy Train listed in 1999.", "West Bengal (পশ্চিমবঙ্গ)", "G16 DHR UNESCO 1999 Closer A221", 2),
Q("G16 History closer: First Battle of Panipat year:", ["1526", "1556 second", "1761 third", "1192 Tarain"], 0, "Babur beat Lodi in 1526.", "History (ভারতের ইতihাস)", "G16 Panipat First 1526 Closer A221", 1),
Q("G16 Polity closer: Constitution of India came into force:", ["26 January 1950", "15 August 1947", "26 November 1949 adopted", "2 October 1950"], 0, "Republic Day marks enforcement.", "Polity (সংবিধান)", "G16 Constitution 26Jan1950 Closer A221", 1),
Q("G16 Science closer: Photosynthesis releases:", ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen only"], 0, "Plants release oxygen by day.", "Science (বিজ্ঞান)", "G16 Photosynthesis Oxygen Closer A221", 1),
Q("G16 GK closer: First President of India:", ["Dr Rajendra Prasad", "Radhakrishnan second", "Zakir Hussain", "Kalam"], 0, "Rajendra Prasad was first President.", "General Knowledge", "G16 First President Rajendra Prasad A221", 1),
Q("G16 Pedagogy closer: Formative assessment happens:", ["During learning, to improve it", "Only after final exam", "Only once a year", "Only for marks"], 0, "Assessment FOR learning.", "Pedagogy (शिक्षাশास्त्र)", "G16 Formative During Learning Closer A221", 1),
Q("G16 ICT closer: Email symbol @ separates:", ["User name and domain", "Only password", "Only date", "Only subject"], 0, "user@domain structure.", "Computer & ICT", "G16 Email At User Domain Closer A221", 1),
Q("G16 Economy closer: Fiscal deficit means govt:", ["Spends more than it earns (excluding borrowings concept)", "Only saves", "Only exports gold", "Only prints jobs"], 0, "Deficit = spending above revenue.", "Economy (অর্থনীতি)", "G16 Fiscal Deficit Spend Earn A221", 2),
Q("G16 বাংলা closer: 'পথের পাঁচালী' বিভূতিভূষণের যে উপন্যাসের নাম:", ["পথের পাঁচালী নিজেই তাঁর প্রথম বিখ্যাত উপন্যাস", "শুধু আরণ্যক বন", "শুধু ইছামতী নদী", "শুধু দেবযান"], 0, "অপুর গল্প পথের পাঁচালীতেই শুরু।", "Bengali (বাংলা)", "G16 Pather Panchali Bibhuti Closer A221", 1),
Q("G16 हिन्दी closer: प्रेमचंद का अंतिम प्रसिद्ध उपन्यास:", ["गोदान (1936)", "सेवासदन पहला", "रंगभूमि", "कायाकल्प"], 0, "गोदान प्रेमचंद की परिणति है।", "Hindi / हिन्दी", "G16 Godan Antim Premchand Closer A221", 2),
Q("G16 Maths: Cube root of 27:", ["3", "9", "27", "1"], 0, "3×3×3 = 27.", "Maths", "G16 Cube Root 27 B221", 1),

Q("G16 Series: 3, 7, 11, 15, __:", ["19", "18", "21", "23"], 0, "+4 each step.", "Reasoning (বুদ্ধিমত্তা)", "G16 Series Plus4 19 B221", 1),

Q("G16 Synonym: 'Begin' formal synonym:", ["Commence", "End", "Stop", "Close"], 0, "Commence means begin.", "English", "G16 Begin Commence Synonym B221", 1),

Q("G16 WB: WB shares border with how many Indian states (5):", ["5 (Odisha, Jharkhand, Bihar, Sikkim, Assam)", "3", "7", "4"], 0, "Five neighbouring states.", "West Bengal (পশ্চিমবঙ্গ)", "G16 WB Five States Border B221", 2),

Q("G16 History: Battle of Plassey year:", ["1757", "1764 Buxar", "1772", "1857 revolt"], 0, "Clive won Plassey 1757.", "History (ভারতের ইতিহাস)", "G16 Plassey 1757 B221", 1),

Q("G16 Polity: Voting age in India:", ["18 years", "21 old lowered 1989", "16", "25"], 0, "61st Amendment lowered to 18.", "Polity (সংবিধান)", "G16 Voting Age 18 B221", 1),

Q("G16 Science: pH of neutral solution:", ["7", "0", "14", "1"], 0, "Neutral pH is 7.", "Science (বিজ্ঞান)", "G16 Neutral pH7 B221", 1),

Q("G16 GK: Capital of Australia:", ["Canberra", "Sydney biggest", "Melbourne old", "Perth"], 0, "Canberra, not Sydney.", "General Knowledge", "G16 Australia Canberra B221", 1),

Q("G16 Pedagogy: Diagnostic test finds:", ["Learning gaps/weaknesses", "Only final rank", "Only fees", "Only attendance"], 0, "Diagnose before remedy.", "Pedagogy (शिक्षাশাস্ত्र)", "G16 Diagnostic Finds Gaps B221", 1),

Q("G16 ICT: URL full form:", ["Uniform Resource Locator", "Universal Radio Link", "United Resource List", "User Remote Login"], 0, "Web address full form.", "Computer & ICT", "G16 URL Full Form B221", 1),

Q("G16 Economy: Sensex belongs to:", ["BSE (Bombay Stock Exchange)", "NSE Nifty pair", "RBI", "SEBI itself index"], 0, "Sensex is BSE's index.", "Economy (অর্থনীতি)", "G16 Sensex BSE B221", 1),

Q("G16 বাংলা: মাইকেল মধুসূদনের মহাকাব্য:", ["মেঘনাদবধ কাব্য", "কপালকুণ্ডলা বঙ্কিম", "পদ্মাবতী", "চর্যাপদ"], 0, "মেঘনাদবধ বাংলা মহাকাব্যের শিখর।", "Bengali (বাংলা)", "G16 Madhusudan Meghnadbadh B221", 1),

Q("G16 हिन्दी: 'रामचरितमानस' के रचयिता:", ["तुलसीदास", "सूरदास कृष्ण", "कबीर", "मीरा"], 0, "तुलसीदास ने मानस रचा।", "Hindi / हिन्दी", "G16 Ramcharitmanas Tulsidas B221", 1),

Q("G16 Train: 90 km/h = ? m/s:", ["25 m/s", "90", "30", "20"], 0, "90 × 5/18 = 25.", "Maths", "G16 90kmh 25ms B221", 1),

Q("G16 Code: If A=1, B=2, CAT sum:", ["24", "3 letters count", "20", "27"], 0, "3+1+20 = 24.", "Reasoning (বুদ্ধিমত্তা)", "G16 CAT Sum24 B221", 1),

Q("G16 Tense: 'She ___ to school daily' (goes):", ["goes", "go yesterday", "going only", "gone"], 0, "Daily habit, third person -es.", "English", "G16 She Goes Daily B221", 1),

Q("G16 WB: Kolkata was capital of British India till:", ["1911 (Delhi 1912)", "1947", "1858", "1905"], 0, "Capital shifted to Delhi 1911 announcement.", "West Bengal (পশ্চিমবঙ্গ)", "G16 Kolkata Capital Till 1911 B221", 2),

Q("G16 History: Sepoy Mutiny/First War year:", ["1857", "1757", "1885 Congress", "1905"], 0, "1857 revolt shook Company raj.", "History (ভারতের ইতিহাস)", "G16 1857 Revolt Year B221", 1),

Q("G16 Polity: Supreme Court judges retire at:", ["65 years", "62 HC", "60", "70"], 0, "SC 65, HC 62.", "Polity (সংবিধান)", "G16 SC Retire 65 B221", 1),

Q("G16 Science: Gas in balloons (helium) property:", ["Light & non-flammable", "Burns H2 risk old", "Heaviest", "Poison chlorine"], 0, "Helium floats safely.", "Science (বিজ্ঞান)", "G16 Helium Balloon Safe B221", 1),

Q("G16 GK: Taj Mahal city:", ["Agra", "Delhi Red Fort same builder area", "Jaipur", "Lucknow"], 0, "Taj stands in Agra.", "General Knowledge", "G16 Taj Mahal Agra B221", 1),

Q("G16 Pedagogy: Revision just before exam should be:", ["Short notes & weak topics first", "New huge book day before", "No sleep binge", "Only guess papers leak"], 0, "Smart revision targets weak spots.", "Pedagogy (शिक्षাশাস্ত्र)", "G16 Revision Weak First B221", 1),

Q("G16 ICT: Hard disk is:", ["Permanent storage", "Only RAM temporary", "Only cloud internet", "Only printer"], 0, "Files stay after shutdown.", "Computer & ICT", "G16 Hard Disk Permanent B221", 1),

Q("G16 Economy: NITI Aayog formed year:", ["2015", "2014 election year", "2017 GST", "1950 Planning Commission replace sense opposite"], 0, "NITI replaced Planning Commission 2015.", "Economy (অর্থনীতি)", "G16 NITI 2015 Formed B221", 2),

Q("G16 বাংলা: 'আলালের ঘরের দুলাল' লেখক:", ["প্যারীচাঁদ মিত্র (টেকচাঁদ ঠাকুর)", "বঙ্কিম", "ঈশ্বরচন্দ্র বিদ্যাসাগর বর্ণমালা", "মধুসূদন"], 0, "প্রথম বাংলা উপন্যাস-স্বাদ গদ্য।", "Bengali (বাংলা)", "G16 Alaler Gharer Dulal B221", 2),

Q("G16 हिन्दी: कबीर के दोहे किस भाषा/बोली रंग में हैं (सधुक्कड़ी/पंचमेल)?", ["सधुक्कड़ी (पंचमेल खिचड़ी)", "केवल शुद्ध संस्कृत", "केवल फारसी", "केवल अंग्रेजी"], 0, "कबीर की वाणी सबकी भाषा है।", "Hindi / हिन्दी", "G16 Kabir Sadhukkadi Boli B221", 2),

Q("G16 HCF: HCF of 9, 15:", ["3", "45 LCM", "9", "5"], 0, "3 divides both.", "Maths", "G16 HCF 9 15 Top221", 1),

Q("G16 Alphabet: 5th from left in reverse alphabet Z→A starts (Z Y X W V): 5th:", ["V", "E normal", "W", "U"], 0, "Count backwards carefully.", "Reasoning (বুদ্ধিমত্তা)", "G16 Reverse Alpha V Top221", 2),

Q("G16 Idiom: 'To bite the dust' means:", ["Fail/suffer defeat", "Eat soil", "Win gold", "Sleep"], 0, "Idiom of defeat.", "English", "G16 Bite Dust Fail Top221", 1),

Q("G16 WB: Sundarbans famous animal:", ["Royal Bengal Tiger (swimming)", "Only deer park", "Only rhino north", "Only snow leopard"], 0, "Mangrove tiger land.", "West Bengal (পশ্চিমবঙ্গ)", "G16 Sundarban Tiger Top221", 1),

Q("G16 History: Ashoka's edicts script mostly:", ["Brahmi", "Only Greek west edicts also Greek/Aramaic edge nuance main Brahmi", "Devanagari later", "Roman"], 0, "Brahmi read by Prinsep.", "History (ভারতের ইতihাস)", "G16 Ashoka Brahmi Edicts Top221", 2),

Q("G16 Polity: Article 21 gives:", ["Right to Life & Personal Liberty", "Only vote 326", "Only religion 25", "Only equality 14"], 0, "Article 21 is the golden right.", "Polity (সংবিধান)", "G16 Article21 Life Liberty Top221", 1),

Q("G16 Science: Vitamin D source best natural:", ["Sunlight on skin", "Only rice", "Only water", "Only salt"], 0, "Sunshine vitamin.", "Science (বিজ্ঞান)", "G16 Vitamin D Sunlight Top221", 1),

Q("G16 GK: First man on moon:", ["Neil Armstrong (1969)", "Yuri Gagarin space first", "Aldrin second step", "Rakesh Sharma India"], 0, "Apollo 11, 1969.", "General Knowledge", "G16 Neil Armstrong Moon Top221", 1),

Q("G16 Pedagogy: Homework best purpose:", ["Practice & feedback loop", "Only punishment volume", "Only copy book", "Only parent work"], 0, "Practice with correction teaches.", "Pedagogy (शिक्षাশাস্ত्र)", "G16 Homework Practice Loop Top221", 1),

Q("G16 ICT: Monitor is (output device):", ["Output", "Input key", "Storage disk", "Only CPU"], 0, "Monitor shows output.", "Computer & ICT", "G16 Monitor Output Top221", 1),

Q("G16 Economy: Export minus import concept (trade balance):", ["Trade balance", "Only fiscal", "Only revenue", "Only primary"], 0, "Trade gap basic term.", "Economy (অর্থনীতি)", "G16 Trade Balance Top221", 1),

Q("G16 বাংলা: বিদ্যাসাগরের 'বর্ণপরিচয়' প্রকাশ:", ["বাংলা শেখার ভিত (শিশুপাঠ)", "শুধু উপন্যাস", "শুধু কবিতা", "শুধু নাটক"], 0, "বর্ণপরিচয়ে প্রজন্মের অক্ষরজ্ঞান।", "Bengali (বাংলা)", "G16 Vidyasagar Barnaparichay Top221", 1),

Q("G16 हिन्दी: सूरदास का प्रमुख ग्रंथ:", ["सूरसागर", "रामायण वाल्मीकि", "पद्मावत जायसी", "बीजक कबीर"], 0, "सूरसागर कृष्ण-भक्ति सागर है।", "Hindi / हिन्दी", "G16 Surdas Sursagar Top221", 1),

Q("G16 Percent: 50% of 50% of 200:", ["50", "100 half one level", "25", "75"], 0, "Quarter of 200.", "Maths", "G16 50of50 200 Top221", 2),

Q("G16 Relation: Uncle's daughter is:", ["Cousin", "Sister always same house", "Aunt", "Mother"], 0, "Cousin relation.", "Reasoning (বুদ্ধিমত্তা)", "G16 Uncle Daughter Cousin Top221", 1),

Q("G16 Voice: 'She writes a letter' passive:", ["A letter is written by her", "A letter writes her", "Letter wrote", "She is written letter"], 0, "Object becomes subject.", "English", "G16 Passive Letter Written Top221", 1),

Q("G16 WB: East Kolkata Wetlands are (Ramsar site nature):", ["Ramsar-listed wetlands", "Only dumping desert", "Only airport land", "Only port"], 0, "Kolkata's natural kidneys.", "West Bengal (পশ্চিমবঙ্গ)", "G16 East Kolkata Wetlands Ramsar Top221", 2),

Q("G16 History: Gupta golden age king for Ajanta-side & Kalidas tradition (Chandragupta II court navratna lore):", ["Chandragupta II", "Ashoka stones", "Harsha prose", "Babur"], 0, "Vikramaditya era culture peak.", "History (ভারতের ইতিহাস)", "G16 Chandragupta II Culture Top221", 2),

Q("G16 Polity: Election Commission Article:", ["324", "352", "368", "226"], 0, "324 empowers ECI.", "Polity (সংবিধান)", "G16 ECI Article324 Top221", 1),

Q("G16 Science: Iron rust formula side: rust is:", ["Hydrated iron oxide", "Only pure Fe", "Only FeS black", "Only paint"], 0, "Rust is iron oxide with water.", "Science (বিজ্ঞান)", "G16 Rust Iron Oxide Top221", 1),

Q("G16 GK: Olympic torch relay ends with:", ["Lighting the main cauldron/flame", "Only flag march", "Only medal", "Only anthem"], 0, "Flame opens the Games.", "General Knowledge", "G16 Olympic Flame Cauldron Top221", 1),

Q("G16 Pedagogy: MCQ guessing weak student strategy:", ["Eliminate wrong options first", "Always A", "Leave all blank fear -ve read test rules Apexia tests teach marking first", "Copy neighbour"], 0, "Elimination raises odds honestly.", "Pedagogy (शिक्षাশাস্ত्र)", "G16 Eliminate Options Strategy Top221", 1),

Q("G16 ICT: Search engine example function:", ["Find web information by keywords", "Only store photos device", "Only print", "Only chatting friends"], 0, "Search indexes the web.", "Computer & ICT", "G16 Search Engine Keywords Top221", 1),

Q("G16 Economy: Black money means:", ["Unaccounted illegal income", "Only notes colour in wallet", "Only coal money mining", "Only foreign dollars legal NRI"], 0, "Hidden from tax record.", "Economy (অর্থনীতি)", "G16 Black Money Unaccounted Top221", 1),

Q("G16 বাংলা: ঈশ্বরচন্দ্র গুপ্ত কোন যুগের কবি (আধুনিক পূর্ব সংবাদ-প্রভাকর)?", ["আধুনিক যুগের পূর্বসূরি ব্যঙ্গ কবি", "শুধু মধ্যযুগ মঙ্গল", "শুধু আধুনিক জীবনানন্দ পর", "শুধু চর্যাপদ"], 0, "সংবাদ প্রভাকর সম্পাদক-কবি।", "Bengali (বাংলা)", "G16 Ishwar Gupta Byanga Kobi Top221", 2),

Q("G16 हिन्दी: मीरा के पदों की भाषा मुख्यतः:", ["राजस्थानी/ब्रज रंग की भक्ति भाषा", "केवल फारसी दरबार", "केवल अंग्रेजी", "केवल संस्कृत श्लोक"], 0, "मीरा की वाणी भक्ति-लोक भाषा है।", "Hindi / हिन्दी", "G16 Mira Bhasha Bhakti Top221", 2),

Q("G16 SI: ₹1000 at 5% for 2y SI:", ["₹100", "₹102.5 CI", "₹50 yr only miss 2", "₹200"], 0, "1000×5×2/100.", "Maths", "G16 SI 1000 5pct 2y Top221b", 1),

Q("G16 Mirror letters: which looks same in mirror (AHIMOTA choice one)", ["A (from given set AHIMOTA all vertical symmetry read as group; choose A)", "B", "C", "E"], 0, "Capital A is mirror-symmetric.", "Reasoning (বুদ্ধিমত্তা)", "G16 Mirror A Symmetric Top221b", 1),

Q("G16 Preposition: 'proud ___ his son'", ["of", "for reason", "with crowd", "at skill"], 0, "Proud of someone.", "English", "G16 Proud Of Son Top221b", 1),

Q("G16 WB: Kolkata Book Fair (Boi Mela) season:", ["Winter (Jan-Feb)", "Only monsoon July", "Only summer May", "Only Puja Oct fixed"], 0, "Boi Mela is winter's festival.", "West Bengal (পশ্চিমবঙ্গ)", "G16 Boi Mela Winter Top221b", 1),

Q("G16 History: Delhi became capital announcement year (Durbar):", ["1911", "1905 partition", "1858 crown", "1947"], 0, "George V announced 1911 Durbar.", "History (ভারতের ইতিহাস)", "G16 Delhi Capital 1911 Top221b", 1),

Q("G16 Polity: Rajya Sabha maximum strength:", ["250", "245 current actual vs max trap", "543 LS", "238 only elected max component"], 0, "Constitutional max is 250.", "Polity (সংবিধান)", "G16 Rajya Sabha Max250 Top221b", 2),

Q("G16 Science: Dry ice is solid:", ["Carbon dioxide", "Only water ice cubes", "Nitrogen liquid boil", "Oxygen"], 0, "Solid CO2 smokes without melting.", "Science (বিজ্ঞান)", "G16 Dry Ice Solid CO2 Top221b", 1),

Q("G16 GK: World Environment Day:", ["5 June", "22 April Earth Day pair", "5 Sept teachers", "14 Nov"], 0, "5 June green day.", "General Knowledge", "G16 Environment Day 5June Top221b", 1),

Q("G16 Pedagogy: Previous knowledge link (Ausubel meaningful learning): new lesson should connect to:", ["What learners already know", "Only future syllabus fear", "Only marks", "Only homework copy"], 0, "Anchors make learning meaningful.", "Pedagogy (शिक्षাশাস্ত्र)", "G16 Link Prior Knowledge Top221b", 1),

Q("G16 ICT: RAM full form:", ["Random Access Memory", "Read And Make", "Rapid Action Machine", "Remote Access Mail"], 0, "RAM temporary fast memory.", "Computer & ICT", "G16 RAM Full Form Top221b", 1),

Q("G16 Economy: Per capita income = national income divided by:", ["Population", "Only workers file", "Only exports", "Only states"], 0, "Average income per person.", "Economy (অর্থনীতি)", "G16 Per Capita Population Top221b", 1),

Q("G16 বাংলা: বঙ্কিমের 'কপালকুণ্ডলা' চরিত্র নবকুমার-এর জগৎ:", ["উপন্যাসের নায়ক-জগৎ", "শুধু ছড়া শিশু", "শুধু প্রবন্ধ", "শুধু নাটক চরিত্র"], 0, "কপালকুণ্ডলা বঙ্কিমের রহস্য উপন্যাস।", "Bengali (বাংলা)", "G16 Kapalkundala Bankim Top221b", 1),

Q("G16 हिन्दी: 'पद्मावत' के रचयिता:", ["मलिक मुहम्मद जायसी", "तुलसी मानस", "सूर सागर", "कबीर बीजक"], 0, "जायसी का प्रेमाख्यान काव्य।", "Hindi / हिन्दी", "G16 Padmavat Raghuvansh Kumar Top221b", 1),

Q("G16 LCM 4,5:", ["20", "9 sum", "1", "45"], 0, "Coprime-ish LCM.", "Maths", "G16 LCM 4 5 Top221c", 1),

Q("G16 Odd: 2,3,5,8 prime run (8 breaks):", ["8", "2 even prime special", "3", "5"], 0, "8 is not prime.", "Reasoning (বুদ্ধিমত্তা)", "G16 Odd 8 Not Prime Top221c", 1),

Q("G16 Word: '___ is well that ends well' (All's):", ["All's", "Every capital thing", "God", "Time"], 0, "Shakespeare title proverb.", "English", "G16 Alls Well Ends Well Top221c", 1),

Q("G16 WB: Jorasanko Thakurbari is in:", ["Kolkata", "Shantiniketan campus Birbhum", "Howrah station", "Darjeeling"], 0, "Tagore family home, Kolkata.", "West Bengal (পশ্চিমবঙ্গ)", "G16 Jorasanko Kolkata Top221c", 1),

Q("G16 History: Gandhi returned to India (1915) from:", ["South Africa", "Only England barrister 1888 earlier leg", "Only USA", "Only Burma"], 0, "1915 Gokhale-guided return.", "History (ভারতের ইতihাস)", "G16 Gandhi Return 1915 SA Top221c", 2),

Q("G16 Polity: Finance Commission Article:", ["280", "324 ECI", "368 amend", "352"], 0, "280 every 5 years.", "Polity (সংবিধান)", "G16 Finance Commission 280 Top221c", 1),

Q("G16 Science: Lactometer measures:", ["Purity/density of milk", "Only blood sugar gluco", "Only rain gauge", "Only wind"], 0, "Milk density checker.", "Science (বিজ্ঞান)", "G16 Lactometer Milk Top221c", 1),

Q("G16 GK: Bharat Ratna first recipients year (1954 trio):", ["1954", "1947", "1962", "1971"], 0, "Award began 1954.", "General Knowledge", "G16 Bharat Ratna 1954 Top221c", 2),

Q("G16 Pedagogy: Peer assessment benefit:", ["Students learn criteria by judging work", "Only teacher rest laziness", "Only friendship marks guarantee fairness rubric guards", "Only rank shame"], 0, "Criteria become visible.", "Pedagogy (शिक्षাশাস্ত्र)", "G16 Peer Assessment Criteria Top221c", 1),

Q("G16 ICT: Mouse is:", ["Input device", "Output monitor pair", "Only storage", "Only CPU chip"], 0, "Mouse gives input.", "Computer & ICT", "G16 Mouse Input Top221c", 1),

Q("G16 Economy: White revolution father:", ["Verghese Kurien", "M.S. Swaminathan green", "Norman Borlaug global wheat", "Hiralal dairy local"], 0, "Kurien built Amul model.", "Economy (অর্থনীতি)", "G16 Verghese Kurien White Top221c", 1),

Q("G16 বাংলা: 'দেবদাস' শরৎচন্দ্রের কোন ধরনের উপন্যাস:", ["প্রেম-বেদনার উপন্যাস", "শুধু হাস্য ছড়া", "শুধু ঐতিহাসিক যুদ্ধ", "শুধু শিশু"], 0, "দেবদাস বাংলা আবেগের অমর নাম।", "Bengali (বাংলা)", "G16 Devdas Sharat Prem Top221c", 1),

Q("G16 हिन्दी: रहीम किसके दरबारी कवि थे (अकबर)?", ["अकबर के नवरत्नों से जुड़े रहीम", "केवल बाबर हमलावर", "केवल शिवाजी", "केवल अंग्रेज"], 0, "रहीम अकबर युग के कवि-सेनापति।", "Hindi / हिन्दी", "G16 Rahim Akbar Darbar Top221c", 2),

];
