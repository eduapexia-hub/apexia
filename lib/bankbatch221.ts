// Batch 222 (Step 249): trains, seating, voice, Bankura, Ashoka, freedoms, nutrition, rivers, Dewey, internet, trade, Mahasweta, Amritlal Nagar.
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch221Questions: BankQ[] = [
Q("Train 180 m long crosses pole in 9 s: speed:", ["20 m/s", "10 m/s", "15 m/s", "25 m/s"], 0, "180/9 = 20 m/s.", "Maths", "Train 180m Pole 9s Speed A222", 1),
Q("Two trains opposite direction: relative speed is:", ["Sum of speeds", "Difference", "Product", "Average"], 0, "Opposite speeds add.", "Maths", "Relative Speed Opposite Sum A222", 1),
Q("Train crosses platform: distance = train length +:", ["Platform length", "Only pole", "Only width", "Zero"], 0, "Both lengths must clear.", "Maths", "Train Platform Length Add A222", 2),
Q("A sits between B and C; B is left of A: order left to right:", ["B-A-C", "C-A-B order two possible read 'between' only B left seals BAC", "A-B-C", "B-C-A"], 0, "B left, C right of A.", "Reasoning (বুদ্ধিমত্তা)", "Seating B A C Between A222", 1),
Q("Five friends in row, P in middle (3rd): two on each side concept:", ["Middle position 3 of 5", "First", "Last", "Second"], 0, "Odd row has a centre seat.", "Reasoning (বুদ্ধিমত্তা)", "Middle Of Five Third A222", 1),
Q("Circular seating: all face centre, 'left' means:", ["Clockwise direction (facing centre convention)", "Anti-clockwise always", "Outside", "Random"], 0, "Facing centre, left is clockwise.", "Reasoning (বুদ্ধিমত্তা)", "Circular Left Clockwise Centre A222", 3),
Q("Passive voice: 'The teacher punished the boy.'", ["The boy was punished by the teacher", "The boy punished teacher", "Teacher was boy", "Boy is punish"], 0, "Object becomes subject + was + V3.", "English", "Passive Boy Was Punished A222", 1),
Q("Active: 'A song was sung by her.'", ["She sang a song", "She sings yesterday only", "Song sang her", "Her was song"], 0, "By-agent becomes subject.", "English", "Active She Sang Song A222", 1),
Q("'Let the door be shut' is which voice mood-wise (imperative passive):", ["Passive imperative", "Only question", "Only past story", "Only future"], 0, "Let + object + be + V3.", "English", "Let Door Be Shut Passive A222", 2),
Q("Bankura district is famous for (horse art):", ["Terracotta horses (Panchmura)", "Marble statue", "Tea", "Silk only Murshidabad"], 0, "Bankura horses are Bengal icons.", "West Bengal (পশ্চিমবঙ্গ)", "Bankura Terracotta Horse Panchmura A222", 1),
Q("Bishnupur in Bankura is famed for temples &:", ["Mallabhum terracotta temples", "Only ports", "Only tea", "Only coal"], 0, "Malla kings built terracotta temples.", "West Bengal (পশ্চিমবঙ্গ)", "Bishnupur Malla Terracotta A222", 1),
Q("Susunia hill & Chhatna side district:", ["Bankura", "Purulia garh", "Jhargram", "Birbhum"], 0, "Susunia stands in Bankura.", "West Bengal (পশ্চিমবঙ্গ)", "Susunia Hill Bankura A222", 1),
Q("Ashoka's Dhamma was mainly a code of:", ["Moral & social conduct", "Only war tax", "Only Jain fasting", "Only trade silk"], 0, "Dhamma taught respect & tolerance.", "History (ভারতের ইতিহাস)", "Ashoka Dhamma Moral Code A222", 1),
Q("Ashoka sent Dhamma missions; his son (tradition) to Lanka:", ["Mahinda", "Bindusara father", "Dasharatha grandson later", "Kanishka Kushan"], 0, "Mahinda carried Buddhism to Lanka.", "History (ভারতের ইতihাস)", "Mahinda Lanka Ashoka Son A222", 2),
Q("Kalinga war changed Ashoka towards:", ["Buddhism & non-violence", "Only more wars", "Only Rome trade", "Only caves"], 0, "Kalinga's bloodshed transformed him.", "History (ভারতের ইতihাস)", "Kalinga Changed Ashoka A222", 1),
Q("Article 19 freedoms are available to:", ["Citizens only", "All persons incl foreigners", "Only MPs", "Only voters above 25"], 0, "Art 19 is citizen-specific (Art 14, 21 wider).", "Polity (সংবিধান)", "Article19 Citizens Only A222", 2),
Q("Right to freedom of speech is under:", ["Article 19(1)(a)", "Article 21", "Article 32", "Article 356"], 0, "Speech & expression: 19(1)(a).", "Polity (সংবিধান)", "Speech 19(1)(a) A222", 1),
Q("Fundamental Duties were added by (42nd Amendment 1976):", ["42nd Amendment", "44th emergency fix", "73rd panchayat", "101st GST"], 0, "Duties entered Part IVA in 1976.", "Polity (সংবিধান)", "Duties 42nd Amendment 1976 A222", 2),
Q("Vitamin C deficiency causes:", ["Scurvy", "Rickets D", "Beri-beri B1", "Goitre iodine"], 0, "Scurvy: bleeding gums, weak immunity.", "Science (বিজ্ঞান)", "Vitamin C Scurvy A222", 1),
Q("Iron deficiency in blood causes:", ["Anaemia", "Diabetes sugar", "Goitre", "Night blindness A"], 0, "Low iron, low haemoglobin.", "Science (বিজ্ঞান)", "Iron Deficiency Anaemia A222", 1),
Q("Balanced diet must contain proteins, carbs, fats plus:", ["Vitamins, minerals, water & roughage", "Only protein powder", "Only fried fats", "Only sugar energy"], 0, "All nutrients in right proportion.", "Science (বিজ্ঞান)", "Balanced Diet All Nutrients A222", 1),
Q("Longest river of the world (generally accepted):", ["Nile", "Amazon discharge king", "Yangtze Asia", "Ganga India"], 0, "Nile ~6,650 km, exam standard.", "General Knowledge", "Longest River Nile World A222", 2),
Q("Largest ocean:", ["Pacific", "Atlantic", "Indian", "Arctic"], 0, "Pacific covers a third of Earth.", "General Knowledge", "Largest Ocean Pacific A222", 1),
Q("Sahara is the largest:", ["Hot desert", "Cold desert Antarctica bigger overall read 'hot'", "Only sand sea in Asia", "Grassland"], 0, "Largest hot desert on Earth.", "General Knowledge", "Sahara Largest Hot Desert A222", 1),
Q("John Dewey is linked with:", ["Learning by doing / pragmatism in education", "Only rote Greek", "Only Montessori rival name clash both child-centred differ", "Only Skinner box"], 0, "Dewey: education is life itself.", "Pedagogy (शिक्षাশাস্ত्र)", "Dewey Learning By Doing A222", 2),
Q("Project method in school was systematised by (Kilpatrick, Dewey follower):", ["William Kilpatrick", "Herbart steps", "Pavlov", "Thorndike"], 0, "Kilpatrick built the project method.", "Pedagogy (शिक्षाशাস্ত्र)", "Kilpatrick Project Method A222", 2),
Q("Internet began as (ARPANET defence network):", ["ARPANET", "Only WWW Tim 1989 later layer", "Only email firm", "Only 5G"], 0, "Internet grew from ARPANET.", "Computer & ICT", "Internet ARPANET Origin A222", 2),
Q("Train speed 15 m/s in km/h:", ["54 km/h", "15 km/h", "41.6 only", "60"], 0, "Multiply by 18/5.", "Maths", "15ms To 54kmh B222", 1),

Q("Two trains same direction 60 & 40 km/h: relative:", ["20 km/h", "100 opposite sum", "50 average", "2400 product"], 0, "Same direction subtracts.", "Maths", "Same Direction Relative 20 B222", 1),

Q("Length of train = speed × time to cross pole (formula use): if 25 m/s × 8 s:", ["200 m", "33 m add", "3.1 m divide inverted", "400 double time"], 0, "Distance = speed × time.", "Maths", "Train Length 25x8 200 B222", 1),

Q("In a row, R is 5th from left & 7th from right: total:", ["11", "12 double count R", "35 product", "2 diff"], 0, "5+7−1 = 11.", "Reasoning (বুদ্ধিমত্তা)", "Row 5th 7th Total 11 B222", 2),

Q("Six in circle: opposite seat of 1st in even circle concept (3 apart):", ["4th person", "2nd neighbour", "6th neighbour wrap", "1st self"], 0, "Even circles pair opposites.", "Reasoning (বুদ্ধিমত্তা)", "Circle Opposite 4th Of 6 B222", 2),

Q("Statement-conclusion: All roses are flowers. Conclusion 'All flowers are roses':", ["Invalid reverse", "Valid all-some swap law", "Only some fixed none", "Opposite no flowers"], 0, "All never reverses freely.", "Reasoning (বুদ্ধিমত্তা)", "Roses Flowers Reverse Invalid B222", 1),

Q("Passive: 'Open the window.' (let form):", ["Let the window be opened", "Window opens you", "You are window", "Opened window yesterday"], 0, "Imperative passive pattern.", "English", "Let Window Be Opened B222", 2),

Q("'By whom was this done?' passive question answer active subject is:", ["Who did this? (active form)", "Whom does this", "This was done who", "Done by this"], 0, "By whom flips to Who.", "English", "By Whom Who Did This B222", 2),

Q("Voice change keeps (tense & meaning same): golden check:", ["Tense and meaning must not change", "Only length matters", "Only by-agent must vanish always", "Only past becomes future smart"], 0, "Voice is form, not time travel.", "English", "Voice Keep Tense Meaning B222", 1),

Q("Joychandi & Raghunathpur side district (Bankura or Purulia border care): Joychandi Pahar is in:", ["Purulia district (famous film hill)", "Bankura HQ", "Darjeeling", "Sundarbans"], 0, "Hirak Rajar Deshe hill, Purulia.", "West Bengal (পশ্চিমবঙ্গ)", "Joychandi Pahar Purulia Note B222", 2),

Q("Jhilimili & Mukutmanipur dam side is in:", ["Bankura (Kangsabati dam)", "Purulia Ajodhya hills", "Jhargram forest", "Hooghly"], 0, "Mukutmanipur is Bankura's lake.", "West Bengal (পশ্চিমবঙ্গ)", "Mukutmanipur Bankura Dam B222", 1),

Q("Bankura's district HQ town:", ["Bankura town", "Bishnupur temple town", "Khatra", "Sonamukhi"], 0, "HQ is Bankura town.", "West Bengal (পশ্চিমবঙ্গ)", "Bankura HQ Town B222", 1),

Q("Ashoka's pillars are famous for (polish & lion capital):", ["Mauryan polish craft", "Only wooden posts village", "Only Gupta gold coins", "Only Mughal marble"], 0, "Stone polish shines after 2300 years.", "History (ভারতের ইতিহাস)", "Ashoka Pillars Mauryan Polish B222", 2),

Q("Lion Capital of Ashoka is India's:", ["National Emblem", "Only zoo logo", "Only coin back RBI all notes one rupee past", "Only army cap"], 0, "Sarnath capital = national emblem.", "History (ভারতের ইতihাস)", "Lion Capital National Emblem B222", 1),

Q("Ashoka's edicts were deciphered by:", ["James Prinsep (1837)", "John Marshall excavator later", "Max Muller translator", "Cunningham survey founder ASI role coins"], 0, "Prinsep read Brahmi in 1837.", "History (ভারতের ইতihাস)", "Prinsep Deciphered Brahmi 1837 B222", 3),

Q("Article 19(1)(g) gives freedom of:", ["Profession, trade & business", "Only speech a", "Only move e", "Only religion 25"], 0, "(g) is work freedom (with limits).", "Polity (সংবিধান)", "19(1)(g) Profession Trade B222", 2),

Q("Reasonable restrictions on speech include (public order etc): grounds in:", ["Article 19(2)", "Article 21 life", "Article 32 writ", "No restrictions ever absolute"], 0, "Freedom with responsibility.", "Polity (সংবিধান)", "Speech Restrictions 19(2) B222", 2),

Q("Fundamental Duties count originally (1976):", ["10 (11th added 2002 for parents/education)", "11 from start", "51A single duty one-line illusion article number", "7"], 0, "10 duties in 1976; 11th in 2002.", "Polity (সংবিধান)", "Duties Originally 10 B222", 2),

Q("Goitre is caused by deficiency of:", ["Iodine", "Iron blood", "Calcium bones D pair", "Vitamin A eyes"], 0, "Iodised salt prevents goitre.", "Science (বিজ্ঞান)", "Goitre Iodine Deficiency B222", 1),

Q("Kwashiorkor is severe deficiency of:", ["Protein", "Only water thirst", "Only fats oil", "Only vitamin C"], 0, "Protein starvation disease in children.", "Science (বিজ্ঞান)", "Kwashiorkor Protein Lack B222", 2),

Q("Roughage (fibre) in diet helps:", ["Bowel movement/digestion", "Only energy sugar", "Only bone calcium", "Only blood iron"], 0, "Fibre keeps digestion smooth.", "Science (বিজ্ঞান)", "Roughage Fibre Bowel B222", 1),

Q("River Amazon is famous for (largest discharge/flow):", ["Greatest water flow", "Longest Nile pair", "Only frozen", "Only India plains"], 0, "Amazon carries most water.", "General Knowledge", "Amazon Greatest Flow River B222", 2),

Q("Mount Everest height approx (2020 revised 8848.86 m):", ["8,848.86 m", "8,586 Kanchen 3rd", "9,000 round school old", "7,000"], 0, "Revised joint survey height.", "General Knowledge", "Everest Height 8848.86 B222", 2),

Q("Great Wall is in:", ["China", "Japan islands", "Korea DMZ fence modern", "India border fort line"], 0, "Great Wall of China.", "General Knowledge", "Great Wall China B222", 1),

Q("Dewey's school concept 'school as miniature society' means:", ["School mirrors & improves society life", "Only exam factory", "Only books warehouse", "Only play park no learning"], 0, "Learning through social living.", "Pedagogy (शिक्षাশास्त्र)", "Dewey School Mini Society B222", 2),

Q("Experience curriculum (Dewey) rejects:", ["Book-only rote without experience", "Only doing no thinking balance his point reflective doing", "Only exams quarterly", "Only homework"], 0, "Experience educates, miseducation harms.", "Pedagogy (शिक्षাশাস্ত्र)", "Dewey Rejects Book Rote B222", 2),

Q("Web browser example function: Chrome/Firefox are:", ["Browsers", "Only search engines Google search cousin confusion", "Only OS Windows", "Only virus"], 0, "Browser opens websites.", "Computer & ICT", "Chrome Firefox Browsers B222", 1),

Q("Balance of trade surplus means:", ["Exports > Imports", "Imports > Exports deficit", "Equal always zero growth myth", "Only gold reserve"], 0, "Surplus sells more abroad.", "Economy (অর্থনীতি)", "Trade Surplus Exports More B222", 1),

Q("Invisible exports in trade include (services like IT/tourism):", ["Services earnings", "Only coal ships", "Only jute bales", "Only cars"], 0, "Services are invisible trade.", "Economy (অর্থনীতি)", "Invisible Exports Services B222", 2),

Q("মহাশ্বেতা দেবীর 'অরণ্যের অধিকার' উপন্যাসের নায়ক:", ["বিরসা মুন্ডা", "শুধু তিতুমীর বাঁশ কেল্লা", "শুধু সিধু মুর্মু সাঁওতাল", "শুধু রানী লক্ষ্মী"], 0, "বিরসা মহাশ্বেতার বলিষ্ঠ সৃষ্টি।", "Bengali (বাংলা)", "Mahasweta Aranyer Adhikar Birsa B222", 2),

Q("মহাশ্বেতা দেবীর লেখার কেন্দ্রে থাকে:", ["শোষিত আদিবাসী-দলিত মানুষের সংগ্রাম", "শুধু রাজবাড়ি প্রেম", "শুধু শহুরে মজা", "শুধু শিশু ছড়া"], 0, "প্রান্তিক মানুষই তাঁর নায়ক।", "Bengali (বাংলা)", "Mahasweta Shoshito Manush B222", 1),

Q("মহাশ্বেতা দেবী জ্ঞানপীঠ পান (1996):", ["জ্ঞানপীঠ প্রাপক সাহিত্যিক", "শুধু অকাদেমি ছোট পুরস্কার বড় অস্বীকার নয়", "কোনো নয়", "শুধু শিশু পুরস্কার"], 0, "তিনি জ্ঞানপীঠে সম্মানিত।", "Bengali (বাংলা)", "Mahasweta Jnanpith 1996 B222", 3),

Q("'ब्रह्मराक्षस' मुक्तिबोध की या Amritlal Nagar 'बूँद और समुद्र' विषय शहर (लखनऊ समाज):", ["लखनऊ के समाज का चित्र", "केवल गाँव कुआँ प्रेमचंद शैली", "केवल युद्ध", "केवल नदी कविता"], 0, "नागर शहर के कथाकार हैं।", "Hindi / हिन्दी", "Amritlal Nagar Boond Samudra Lucknow B222", 2),

Q("Amritlal Nagar का 'अमृत और विष' उपन्यास किसके लिए प्रसिद्ध (साहित्य अकादेमी)?", ["अकादेमी पुरस्कृत उपन्यास", "केवल फिल्म गीत", "केवल हँसी", "केवल बाल"], 0, "अमृत और विष नागर की पहचान है।", "Hindi / हिन्दी", "Amritlal Nagar Amrit Vish Akademi B222", 3),

Q("Amritlal Nagar किस शहर के साहित्यिक दस्तावेज़कार माने जाते हैं?", ["लखनऊ", "केवल बनारस घाट", "केवल दिल्ली दरबार", "केवल पटना"], 0, "लखनऊ नागर की आत्मा है।", "Hindi / हिन्दी", "Amritlal Nagar Lucknow Sahitya B222", 2),

Q("Train 72 km/h crosses pole 10s: length (20 m/s):", ["200 m", "72 m", "720 m", "120 m"], 0, "72×5/18×10.", "Maths", "Train 72kmh Pole 200m Final222", 2),

Q("A is 4th from left, B 9th from right in 20 row: persons between anchor (positions convert B=12th from left):", ["7 between", "None data", "19 total recount", "4"], 0, "12−4−1 = 7 between.", "Reasoning (বুদ্ধিমত্তা)", "Row Between 7 Of 20 Final222", 3),

Q("'Who broke the glass?' passive:", ["By whom was the glass broken?", "Glass broke who did", "The glass was break by who", "Who was broken glass"], 0, "Interrogative passive pattern.", "English", "Who Broke Glass Passive Final222", 2),

Q("Bankura's Terracotta art GI-craft town (Panchmura horses) in:", ["Bankura", "Birbhum Bolpur", "Nadia Ghurni clay cousins", "Darjeeling"], 0, "Panchmura is Bankura village.", "West Bengal (পশ্চিমবঙ্গ)", "Panchmura Horses Bankura Final222", 1),

Q("Bindusara was father of:", ["Ashoka", "Chandragupta son reverse Maurya order", "Harsha", "Kanishka"], 0, "Maurya line: Chandra→Bindu→Ashoka.", "History (ভারতের ইতihাস)", "Bindusara Father Ashoka Final222", 1),

Q("Article 19 freedoms can be restricted during (emergency 358 auto-suspend 19):", ["War/external emergency suspends Art 19 (358)", "Never any case", "Only CM order", "Only panchayat"], 0, "358 suspends 19 in external emergency.", "Polity (সংবিধান)", "Art358 Suspends 19 War Final222", 3),

Q("Osteoporosis weakens (bones mineral):", ["Bones (calcium loss)", "Only muscles gym", "Only eyes", "Only skin"], 0, "Bones turn porous & fragile.", "Science (বিজ্ঞান)", "Osteoporosis Bones Calcium Final222", 2),

Q("Dead Sea is famous for (high salinity float):", ["Extreme saltiness", "Only freshwater fish", "Only icebergs", "Only tides moon"], 0, "Swimmers float easily there.", "General Knowledge", "Dead Sea High Salt Final222", 1),

Q("Learning pyramid caution: doing/practice retains more than (only listening lecture):", ["Active practice retains better", "Only hearing is king", "Only colour notes magic", "Only group chat off-task"], 0, "Active beats passive study.", "Pedagogy (शिक्षাশাস্ত्र)", "Active Practice Retains Final222", 1),

Q("ISP means:", ["Internet Service Provider", "Internal Security Police net slang", "International Space Post", "Input Storage Program"], 0, "ISP sells internet access.", "Computer & ICT", "ISP Service Provider Final222", 1),

Q("Current account deficit in trade means country (imports+payments greater):", ["Spends more abroad than earns overall current account", "Only exports gold zero", "Only fiscal budget copy same name trap differs external", "Only profit firms"], 0, "External deficit concept anchor.", "Economy (অর্থনীতি)", "CAD External Deficit Final222", 3),

Q("মহাশ্বেতার 'চোট্টি মুন্ডা এবং তার তীর' মূলত:", ["আদিবাসী জীবন-সংগ্রামের উপন্যাস", "শুধু শহর প্রেম", "শুধু ছড়া", "শুধু পৌরাণিক"], 0, "চোট্টি মুন্ডা তাঁর অমর চরিত্র।", "Bengali (বাংলা)", "Mahasweta Chotti Munda Teer Final222", 2),

Q("Amritlal Nagar की 'मानस का हंस' किस संत-कवि पर आधारित उपन्यास है?", ["तुलसीदास पर", "केवल कबीर बीजक", "केवल सूर", "केवल रहीम"], 0, "मानस का हंस तुलसी की कथा है।", "Hindi / हिन्दी", "Amritlal Nagar Manas Hans Tulsi Final222", 3),

Q("Relative speed same direction trains overtake time uses (length sum ÷ speed difference): core is:", ["Speed difference", "Speed sum opposite", "Only one length", "Only average"], 0, "Same direction: gap closes slowly.", "Maths", "Overtake Speed Difference Top222b", 2),

Q("Average speed full journey (equal distance, harmonic idea): speeds 40 & 60:", ["48 km/h", "50 simple", "24", "100"], 0, "2ab/(a+b) = 48.", "Maths", "Avg Speed 40 60 is 48 Top222b", 2),

Q("If 5 workers sit round table, neighbour concept not (linear ends): circle has:", ["No ends, everyone has 2 neighbours", "Only 2 corners", "Only one middle", "Only left end owner"], 0, "Circles close the row.", "Reasoning (বুদ্ধিমত্তা)", "Circle No Ends Neighbours Top222b", 1),

Q("Coding: A=Z, B=Y (opposite letters) M becomes:", ["N", "M same", "Z start", "A"], 0, "Atbash pairs sum 27.", "Reasoning (বুদ্ধিমত্তা)", "Atbash M To N Top222b", 2),

Q("'He was made ___ captain' (no article post):", ["no article (made captain)", "a captain film one-day", "the only team one may print the in news variation grammar key zero", "an"], 0, "Unique post takes zero article.", "English", "Made Captain No Article Top222b", 2),

Q("Passive of 'Who taught you?' safest:", ["By whom were you taught?", "Who were you taught by whom double", "You taught who", "Taught by you who"], 0, "Formal passive question.", "English", "By Whom Were You Taught Top222b", 2),

Q("Terracotta temple Rashmancha & Jor Bangla are in:", ["Bishnupur, Bankura", "Kalna Purba", "Nabadwip", "Cooch palace"], 0, "Bishnupur temple trio famous.", "West Bengal (পশ্চিমবঙ্গ)", "Rashmancha Jor Bangla Bishnupur Top222b", 2),

Q("Damodar river is called Bengal's (sorrow old flood, now dams):", ["Sorrow of Bengal (historical floods)", "Only lifeline Kolkata Hooghly name", "Only golden river Son", "Only dry channel always"], 0, "DVC tamed Damodar floods.", "West Bengal (পশ্চিমবঙ্গ)", "Damodar Sorrow Of Bengal Top222b", 2),

Q("Ashoka's policy towards religions (edicts preach):", ["Respect all sects/tolerance", "Only Buddhism by sword invented contrary edict XII", "Only Jain ban others", "Only Vedic yajna daily"], 0, "Rock Edict XII honours all faiths.", "History (ভারতের ইতihাস)", "Ashoka Respect All Sects Top222b", 2),

Q("Mauryan capital was:", ["Pataliputra", "Taxila university west province", "Ujjain west viceroy", "Kalinga new war"], 0, "Pataliputra ruled the empire.", "History (ভারতের ইতিহাস)", "Mauryan Capital Pataliputra Top222b", 1),

Q("Article 19(1)(a) restriction reasonable includes (incitement to offence) so freedom is:", ["Not absolute", "Only for press owners", "Only movies CBFC not citizens", "Unlimited abuse shield"], 0, "Rights carry limits.", "Polity (সংবিধান)", "Speech Not Absolute Limits Top222b", 1),

Q("Eleventh Fundamental Duty (2002) concerns:", ["Parent/guardian to provide education to child 6–14", "Only army service", "Only tax honesty slogan tax is duty in 51A spirit read specific 11th school", "Only vote compulsory"], 0, "Duty pairs with Art 21A.", "Polity (সংবিধান)", "11th Duty Child Education Top222b", 2),

Q("PEM/Protein energy malnutrition in children shows:", ["Stunted growth/weak body", "Only height giant genes", "Only teeth colour", "Only hair fashion"], 0, "Nutrition shapes childhood.", "Science (বিজ্ঞান)", "PEM Children Stunted Top222b", 2),

Q("Vitamin B1 deficiency disease:", ["Beri-beri", "Scurvy C", "Rickets D", "Pellagra B3 cousin"], 0, "B1 = thiamine lack beri-beri.", "Science (বিজ্ঞান)", "B1 Beri Beri Top222b", 1),

Q("River Ganga's main source glacier (Gangotri Gaumukh Bhagirathi):", ["Gaumukh (Gangotri glacier)", "Only Yamunotri Yamuna twin", "Only Kailash Mansarovar Brahmaputra side", "Only Kashmir dal"], 0, "Bhagirathi flows from Gaumukh.", "General Knowledge", "Ganga Source Gaumukh Top222b", 2),

Q("Country with most natural lakes/size GK (Canada largest freshwater system claim): Great Lakes lie between Canada &:", ["USA", "Only Mexico", "Only Russia Siberia", "Only UK"], 0, "Great Lakes border USA-Canada.", "General Knowledge", "Great Lakes USA Canada Top222b", 1),

Q("Reflective teaching diary helps teacher:", ["Improve next lesson from self-review", "Only punish students record", "Only copy inspection show", "Only attendance proof"], 0, "Reflection grows teachers.", "Pedagogy (शिक्षাশাস্ত्र)", "Reflective Diary Teacher Top222b", 1),

Q("Modem full job:", ["Modulator-Demodulator (signal converter)", "Only monitor screen", "Only memory chip", "Only mouse"], 0, "Modem converts digital-analogue signals.", "Computer & ICT", "Modem Modulator Demodulator Top222b", 2),

Q("Downloads increase local (data copied from internet to device):", ["Server to your device", "Only upload opposite", "Only delete cloud", "Only print"], 0, "Download pulls data down.", "Economy (অর্থনীতি)", "Trade Data Download ITC Top222b", 1),

Q("মহাশ্বেতা দেবীর সৃষ্ট 'দৌপদী' গল্প কালেকশন (দ্রৌপদী চরিত্র দলিত নারী):", ["প্রতিরোধী নারী চরিত্র", "শুধু রাজবধূ মহাভারত", "শুধু ছড়া", "শুধু বিদেশ"], 0, "দৌপদী তাঁর প্রতিবাদী মূর্তি।", "Bengali (বাংলা)", "Mahasweta Doipodi Dalit Top222b", 2),

Q("Amritlal Nagar का 'सुहाग के नूपुर' किस परिवेश का उपन्यास है?", ["लखनऊ/अवध समाज", "केवल पहाड़ी", "केवल समुद्र मछुआरा", "केवल रेगिस्तान"], 0, "नागर अवध के कथाकार हैं।", "Hindi / हिन्दी", "Amritlal Nagar Suhag Nupur Awadh Top222b", 3),

Q("Train crossing man standing: distance equals:", ["Train length only", "Platform+train", "Only man height", "Station length"], 0, "Point object: train length.", "Maths", "Train Cross Man Length Top222c", 1),

Q("Opposite alphabets: Z pairs with:", ["A", "B second", "Y neighbour", "M middle"], 0, "Atbash ends meet.", "Reasoning (বুদ্ধিমত্তা)", "Atbash Z A Pair Top222c", 1),

Q("'Close the book' passive let-form is odd; instruction voice exams accept:", ["Let the book be closed", "Book closes Sir", "Closed you book", "You are closed"], 0, "Let pattern for imperatives.", "English", "Let Book Be Closed Top222c", 2),

Q("Bankura town is on river (Dwarakeswar):", ["Dwarakeswar river side", "Only Ganga main Kolkata", "Only Teesta", "Only Ajay Birbhum north"], 0, "Bankura sits by Dwarakeswar.", "West Bengal (পশ্চিমবঙ্গ)", "Bankura Dwarakeswar River Top222c", 1),

Q("Chandragupta Maurya founded empire with guide (Chanakya):", ["Chanakya/Kautilya", "Only Ashoka grandson", "Only Bimbisara father Haryanka before", "Only Greek Seleucus guest treaty"], 0, "Arthashastra mind behind Maurya rise.", "History (ভারতের ইতihাস)", "Chanakya Guided Chandragupta Top222c", 2),

Q("Fundamental Duties are in Article:", ["51A", "19 freedoms", "32", "370 removed JK"], 0, "One article holds all duties.", "Polity (সংবিধান)", "Duties Article 51A Top222c", 1),

Q("Night blindness early sign of vitamin:", ["A deficiency", "C gums", "D bone", "Iron blood"], 0, "Vitamin A eyes first warn.", "Science (বিজ্ঞান)", "Night Blind A Deficiency Top222c", 1),

Q("Longest coastline country GK (Canada):", ["Canada", "Only India 7516 big home fact", "Only Australia island continent", "Only Japan"], 0, "Canada's coast is longest.", "General Knowledge", "Longest Coast Canada Top222c", 2),

];
