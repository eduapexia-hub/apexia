// Batch 234 (Step 261): number system, antonyms, Hooghly, Tughlaq, Vice-President, metals revision, athletics, Ausubel, formatting, RBI functions, Leela Majumdar, Pant.
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch233Questions: BankQ[] = [
Q("Divisible by 3 test: sum of digits divisible by:", ["3", "Only 9 for 9 rule cousin both digit tests read 3", "Only 2 last digit", "Only 11"], 0, "Digit-sum test for 3 & 9.", "Maths", "Divisible By 3 Digit Sum A234", 1),
Q("Smallest prime number:", ["2", "1 not prime trap", "3 odd first guess", "0"], 0, "2 is smallest & only even prime.", "Maths", "Smallest Prime Two A234", 1),
Q("LCM × HCF of two numbers equals:", ["Product of the numbers", "Only sum", "Only difference", "Only square always"], 0, "Golden number-system identity.", "Maths", "LCM HCF Product Numbers A234", 2),
Q("Next in 4, 9, 19, 39 (×2+1):", ["79", "49 add 10", "78", "59"], 0, "Double plus one.", "Reasoning (বুদ্ধিমত্তা)", "Series 4 9 19 39 79 A234", 2),
Q("If day after tomorrow is Sunday, today:", ["Friday", "Saturday tomorrow", "Thursday", "Monday"], 0, "Step back two days.", "Reasoning (বুদ্ধিমত্তা)", "After Tomorrow Sunday Friday A234", 1),
Q("Odd one: 121, 144, 169, 200:", ["200", "121 11sq", "144 12sq", "169 13sq"], 0, "200 not a perfect square.", "Reasoning (বুদ্ধিমত্তা)", "Odd 200 Not Square A234", 1),
Q("Antonym of 'Include':", ["Exclude", "Add", "Contain", "Insert"], 0, "Out vs in.", "English", "Antonym Include Exclude A234", 1),
Q("Antonym of 'Transparent':", ["Opaque", "Clear glass", "Crystal", "Plain meaning"], 0, "Opaque blocks light/view.", "English", "Antonym Transparent Opaque A234", 1),
Q("Antonym of 'Artificial':", ["Natural", "Synthetic same", "Man-made same", "Plastic"], 0, "Natural opposes artificial.", "English", "Antonym Artificial Natural A234", 1),
Q("Hooghly district HQ (Chinsurah):", ["Chinsurah", "Serampore town", "Bandel church town", "Chandannagar"], 0, "Chinsurah heads Hooghly district.", "West Bengal (পশ্চিমবঙ্গ)", "Hooghly HQ Chinsurah A234", 1),
Q("Bandel Church (1599 Portuguese) is in:", ["Hooghly district", "Kolkata", "Howrah", "Nadia"], 0, "Bandel on Hooghly riverbank.", "West Bengal (পশ্চিমবঙ্গ)", "Bandel Church Hooghly A234", 1),
Q("Serampore (Danish/Fredricknagar + mission press) in:", ["Hooghly district", "Howrah Bally side across", "Kolkata", "North 24"], 0, "Serampore across from Barrackpore.", "West Bengal (পশ্চিমবঙ্গ)", "Serampore Hooghly District A234", 2),
Q("Ghiyasuddin Tughlaq founded Tughlaq dynasty after (Khilji end 1320):", ["1320 founding", "Only 1296 Alauddin accession", "Only 1351 Firoz", "Only 1414 Sayyid"], 0, "Tughlaqs rose 1320.", "History (ভারতের ইতihাস)", "Tughlaq Dynasty 1320 Founded A234", 2),
Q("Firoz Shah Tughlaq's public works include (canals & Firozabad):", ["Canals, towns, hospitals & employment exchange idea", "Only token coins father experiment", "Only Daulatabad shift", "Only market price son Alauddin"], 0, "Firoz the builder-administrator.", "History (ভারতের ইতihাস)", "Firoz Public Works Canals A234", 2),
Q("Lodi dynasty last sultan defeated 1526:", ["Ibrahim Lodi", "Bahlol founder", "Sikandar poet", "Daulat Khan governor Punjab invited Babur distinction"], 0, "Babur defeated Ibrahim at Panipat.", "History (ভারতের ইতihাস)", "Ibrahim Lodi Last 1526 A234", 1),
Q("Vice-President term of office:", ["5 years", "6 RS membership term confusion office VP 5", "4", "Life"], 0, "VP serves 5 years.", "Polity (সংবিধান)", "VP Term Five Years A234", 1),
Q("Vice-President can be removed by resolution of:", ["Rajya Sabha agreed by Lok Sabha (Art 67)", "Only President pleasure Governor style", "Only SC", "Only EC"], 0, "RS initiates VP removal.", "Polity (সংবিধান)", "VP Removal Rajya Sabha 67 A234", 3),
Q("If President & VP both offices vacant, who acts (Chief Justice India per law):", ["Chief Justice of India", "Only Speaker", "Only PM cabinet", "Only senior Governor"], 0, "CJI discharges President's functions.", "Polity (সংবিধান)", "CJI Acts President Vacant A234", 3),
Q("Iron symbol & common ore haematite is oxide of:", ["Iron (Fe)", "Only aluminium bauxite", "Only copper pyrite", "Only zinc"], 0, "Haematite is iron ore.", "Science (বিজ্ঞান)", "Haematite Iron Ore A234", 1),
Q("Bauxite is ore of:", ["Aluminium", "Iron red earth colour trap laterite", "Copper", "Gold"], 0, "Aluminium from bauxite.", "Science (বিজ্ঞান)", "Bauxite Aluminium Ore A234", 1),
Q("Metal used in galvanisation (zinc coat recap as ore/metal pair question): zinc protects iron by:", ["Sacrificial protection (zinc corrodes first)", "Only shine paint", "Only magnet", "Only heaviness lead"], 0, "Zinc sacrifices for iron.", "Science (বিজ্ঞান)", "Zinc Sacrificial Protection A234", 2),
Q("100m sprint world athletics star Usain Bolt country:", ["Jamaica", "USA flag sprint many", "Kenya distance", "Ethiopia"], 0, "Bolt: Jamaican lightning.", "General Knowledge", "Usain Bolt Jamaica A234", 1),
Q("Marathon distance approx standard:", ["42.195 km (42 km)", "Only 26 km miles number 26.2 confusion", "Only 10 km", "Only 100 km ultra"], 0, "Marathon 42.195 km.", "General Knowledge", "Marathon 42 Km Distance A234", 2),
Q("First modern Olympics women's participation began (1900 Paris limited):", ["1900 Paris", "Only 1896 Athens all men", "Only 1984 marathon women LA event key first women 1900", "Only 2012 all sports women London milestone"], 0, "Women entered Olympics 1900.", "General Knowledge", "Women Olympics 1900 Paris A234", 3),
Q("Ausubel's meaningful verbal learning stresses:", ["Advance organisers & prior knowledge links", "Only discovery play Bruner rival both structure, Ausubel reception", "Only rote list opposite meaningful", "Only punishment"], 0, "New learning hooks to old.", "Pedagogy (शिक्षাশাস্ত्र)", "Ausubel Meaningful Prior Links A234", 2),
Q("Reception learning (teacher presents organised content) in Ausubel can be meaningful if:", ["Linked to learner's knowledge (not rote)", "Only passive copy always rote trap Ausubel defends meaningful reception", "Only no questions", "Only memorise dates"], 0, "Reception ≠ rote when linked.", "Pedagogy (शिक्षাশাস্ত्र)", "Ausubel Reception Not Rote A234", 3),
Q("To change page orientation in Word (portrait to landscape):", ["Layout → Orientation", "Only print rotate paper manually printer", "Only zoom", "Only font"], 0, "Landscape for wide tables/certificates.", "Computer & ICT", "Word Landscape Orientation A234", 1),
Q("Which is divisible by 9: digit sum of 729:", ["27 → divisible by 9", "Only 7+2+9=18 both 3 and 9 yes answer 9 included in text exact option says divisible 9", "Only 729 odd prime myth", "Only even rules"], 0, "Digit sum decides 3 & 9.", "Maths", "729 Divisible By Nine B234", 2),

Q("HCF 48, 180 (48=16×3, gcd):", ["12", "6 low", "720 LCM", "24 not in 180? 180/24 no"], 0, "Greatest common divisor 12.", "Maths", "HCF 48 180 Twelve B234", 2),

Q("Prime between 20 and 30 are (23, 29) count:", ["2 primes", "Only 21 25 composite included all odd trap", "5 odds", "1"], 0, "23 and 29 only.", "Maths", "Primes Between 20 30 Two B234", 2),

Q("Series: 2, 6, 7, 21, 22, __ pattern ×3, +1:", ["66", "23 +1 phase shift", "44 ×2", "67"], 0, "Alternate ×3 and +1.", "Reasoning (বুদ্ধিমত্তা)", "Series Times3 Plus1 66 B234", 3),

Q("If 15 Aug was Friday (year puzzle simple) 15 Sep same year weekday shift (+3 for Aug 31 days):", ["Monday", "Friday same date illusion months shift", "Sunday +2 only 30d miscount Aug has 31", "Saturday"], 0, "31 days shift 3 weekdays.", "Reasoning (বুদ্ধিমত্তা)", "Aug15 Friday Sep15 Monday B234", 3),

Q("Statement: No pen is pencil. All pens are books. So no book is pencil (conclusion):", ["Does not follow (some books non-pen pencil possible)", "Sure all books pen only premise all pens books reverse", "Only some pencils books sure given no data link books wide", "Opposite all"], 0, "Books are bigger set than pens.", "Reasoning (বুদ্ধিমত্তা)", "No Pen Pencil Books Careful B234", 3),

Q("Antonym of 'Bravery':", ["Cowardice", "Valour synonym", "Heroism", "Boldness"], 0, "Cowardice opposes bravery.", "English", "Antonym Bravery Cowardice B234", 1),

Q("'A white elephant' idiom possession is:", ["Costly but useless possession", "Rare albino zoo only literal idiom king Siam gift story", "Only holy always useful temple", "Only cheap"], 0, "White elephant drains money.", "English", "White Elephant Useless Costly B234", 2),

Q("Antonym of 'Victory' in war report (defeat) alternative formal word:", ["Reverse/Defeat (military reverse)", "Only triumph", "Only success", "Only win"], 0, "Formal reports say suffered a reverse.", "English", "Antonym Victory Reverse Formal B234", 2),

Q("Chandernagore (French colonial past) now in:", ["Hooghly district", "Howrah", "Kolkata", "North 24 Barrackpore British across"], 0, "Chandannagar under Hooghly district.", "West Bengal (পশ্চিমবঙ্গ)", "Chandernagore Hooghly French B234", 1),

Q("Uttarpara & Konnagar library/industrial side district:", ["Hooghly", "Howrah Bally across Hooghly river west Hooghly town east bank Uttarpara Hooghly dist", "Kolkata", "Nadia"], 0, "Uttarpara is Hooghly district town.", "West Bengal (পশ্চিমবঙ্গ)", "Uttarpara Konnagar Hooghly B234", 2),

Q("Tarakeswar Shiva temple pilgrimage town in:", ["Hooghly", "Birbhum Tarapith pair Tarak Hooghly", "Bankura", "Nadia"], 0, "Tarakeswar Dham in Hooghly.", "West Bengal (পশ্চিমবঙ্গ)", "Tarakeswar Hooghly Shiva B234", 1),

Q("Sayyid dynasty founder (Khizr Khan after Tughlaq/Timur): period followed by Lodis; Sayyid rule start:", ["1414", "Only 1320 Tughlaq", "Only 1526 Lodi end", "Only 1192"], 0, "Sayyids ruled 1414–51.", "History (ভারতের ইতihাস)", "Sayyid Dynasty 1414 Khizr B234", 3),

Q("Timur invaded Delhi in:", ["1398", "Only 1526 Babur Mughal", "Only 1739 Nadir Persian after Mughal weak both invasions Delhi read Timur 1398", "Only 1191"], 0, "Timur sacked Delhi 1398.", "History (ভারতের ইতihাস)", "Timur Invaded Delhi 1398 B234", 2),

Q("Vijayanagara & Bahmani kingdoms were contemporaries in (Deccan rivalry): Bahmani capital first (Gulbarga):", ["Gulbarga (later Bidar)", "Only Delhi Sultan", "Only Goa Portuguese", "Only Golconda Qutb separate successor"], 0, "Bahmani began at Gulbarga.", "History (ভারতের ইতihাস)", "Bahmani Capital Gulbarga B234", 3),

Q("President nominates to Rajya Sabha persons with special knowledge in (literature, science, art &):", ["Social service", "Only sports quota separate honours nomination field fourth social service", "Only army", "Only cinema sole"], 0, "Fourth field completes Article 80 list.", "Polity (সংবিধান)", "RS Nomination Social Service B234", 2),

Q("Council of Ministers size limit (91st Amendment cap): max:", ["15% of Lok Sabha strength", "Only no limit coalition era abuse cap", "Only 10% state assemblies state rule 15 also 12 min nuance centre 15 key", "Only 25%"], 0, "Cabinet capped at 15%.", "Polity (সংবিধান)", "CoM Cap 15 Percent 91st B234", 3),

Q("Anti-defection law is in Schedule:", ["Tenth Schedule", "Only 9th land laws", "Only 11th panchayat", "Only 7th lists"], 0, "Tenth Schedule stops floor-crossing.", "Polity (সংবিধান)", "Anti Defection Tenth Schedule B234", 2),

Q("Copper ore chalcopyrite but metal extraction electrolysis: most reactive metal in list K/Na/Ca is:", ["Potassium (K top reactivity)", "Only Na middle", "Only Ca", "Only copper bottom"], 0, "Reactivity series K highest here.", "Science (বিজ্ঞান)", "Potassium Most Reactive List B234", 2),

Q("Sodium kept in kerosene because sodium reacts violently with:", ["Water & air moisture", "Only kerosene itself store medium safe", "Only glass", "Only light"], 0, "Sodium catches fire in water.", "Science (বিজ্ঞান)", "Sodium Kerosene Water Fire B234", 2),

Q("Gold does not react easily (noble metal) aqua regia dissolves gold mix HCl +:", ["Nitric acid (aqua regia)", "Only vinegar", "Only sulphur powder", "Only water royal name trick"], 0, "Royal water dissolves gold king of metals.", "Science (বিজ্ঞান)", "Aqua Regia Nitric Gold B234", 3),

Q("First Indian woman Everest (Bachendri) year repeated anchor: she climbed in:", ["1984", "Only 1993 Santosh second woman double", "Only 2014", "Only 1953 Hillary first all"], 0, "Bachendri Pal summited 1984.", "General Knowledge", "Bachendri Everest 1984 B234", 1),

Q("Olympic 100m champion title phrase (fastest man) Bolt world record 9.58 set in:", ["2009 Berlin", "Only 2008 Beijing 9.69 previous", "Only 2012 London final 9.63 OR", "Only 2016"], 0, "9.58s Berlin 2009 stands.", "General Knowledge", "Bolt 9.58 Berlin 2009 B234", 3),

Q("Winter Olympics sports include (skiing/ice): figure skating is winter; beach volleyball is:", ["Summer Olympics sport", "Only winter snow beach name irony sand summer", "Only non Olympic local", "Only Asian indoor"], 0, "Beach volleyball in summer games.", "General Knowledge", "Beach Volleyball Summer B234", 1),

Q("Subsumption in Ausubel (new idea fits under broader known concept): derivative learning adds:", ["Examples under existing concept", "Only brand new unrelated rote", "Only forgetting oblitative opposite", "Only punishment"], 0, "New cases join old umbrella.", "Pedagogy (शिक्षাশাস্ত्र)", "Ausubel Subsumption Examples B234", 3),

Q("Advance organiser is NOT (not summary of lesson itself): organiser presented at higher abstraction to:", ["Bridge known & unknown", "Only copy chapter summary last page first key difference bridge frame", "Only test paper", "Only homework"], 0, "Organiser is bridge, not summary.", "Pedagogy (शिक्षাশাস্ত्र)", "Organiser Bridge Not Summary B234", 3),

Q("Word: page break shortcut (Ctrl+Enter) inserts:", ["New page break", "Only Enter line x2 space", "Only delete", "Only print queue"], 0, "Ctrl+Enter jumps to new page.", "Computer & ICT", "Ctrl Enter Page Break B234", 1),

Q("RBI's lender of last resort role means banks in crisis can:", ["Borrow emergency funds from RBI", "Only print notes themselves bank licence myth RBI sole", "Only close forever first", "Only SEBI loans"], 0, "RBI rescues banking system liquidity.", "Economy (অর্থনীতি)", "RBI Lender Last Resort B234", 2),

Q("CRR & SLR: SLR banks keep in (liquid assets gold/cash/approved securities):", ["Liquid assets themselves", "Only RBI vault CRR cash pair SLR with bank approved assets", "Only loans public risky opposite", "Only shares any startup"], 0, "SLR is bank's liquid cushion.", "Economy (অর্থনীতি)", "SLR Liquid Assets Bank B234", 3),

Q("লীলা মজুমদারের 'হলদে পাখির পালক' কোন সাহিত্য ধারার?", ["শিশু-কিশোর সাহিত্য", "শুধু প্রাপ্তবয়স্ক থ্রিলার", "শুধু ইতিহাস", "শুধু রাজনৈতিক"], 0, "লীলা শিশুদের প্রিয় লেখক।", "Bengali (বাংলা)", "Leela Holde Pakhir Palok Shishu B234", 1),

Q("লীলা মজুমদারের সম্পাদনা (সন্দেশ পত্রিকার সঙ্গে দীর্ঘ যোগ):", ["সন্দেশ পত্রিকা সম্পাদনা", "শুধু দেশ", "শুধু ভারতী বঙ্কিম যুগ", "শুধু প্রবাসী"], 0, "সন্দেশে লীলা মজুমদারের অবদান গভীর।", "Bengali (বাংলা)", "Leela Sandesh Sampadana B234", 2),

Q("লীলা মজুমদারের আত্মজীবনী 'পাকদণ্ডী':", ["তাঁর স্মৃতিকথা", "শুধু উপন্যাস অন্যের", "শুধু ছড়া সংকলন", "শুধু নাটক"], 0, "পাকদণ্ডী তাঁর জীবন-স্মৃতি।", "Bengali (বাংলা)", "Leela Pakdandi Atmojiboni B234", 2),

Q("सुमित्रानंदन पंत की 'ग्राम्या' कविता किस ओर झुकाव दिखाती है (गाँव जीवन/प्रगति भाव):", ["ग्रामीण जीवन की ओर", "केवल प्रकृति छायावाद पल्लव चरण बाद ग्राम्या", "केवल नगर", "केवल युद्ध"], 0, "पंत प्रकृति से गाँव तक गए।", "Hindi / हिन्दी", "Pant Gramya Gramin B234", 2),

Q("पंत को ज्ञानपीठ 'चिदंबरा' पर किस वर्ष (1968):", ["1968", "केवल 1982 महादेवी", "केवल 1974 Dinkar उर्वशी पद्म पहले 1972 check years Gyanpith Pant first Hindi 1968", "केवल 2000"], 0, "पंत पहले हिंदी ज्ञानपीठ विजेता हैं।", "Hindi / हिन्दी", "Pant Jnanpith 1968 Chidambara B234", 3),

Q("पंत की प्रसिद्ध पंक्ति 'द्रुत झरो जगत के जीर्ण पत्र' किस भाव की है (परिवर्तन)?", ["नव-निर्माण/परिवर्तन का आह्वान", "केवल शोक अंत", "केवल प्रेम", "केवल भक्ति"], 0, "पंत परिवर्तन के कवि भी हैं।", "Hindi / हिन्दी", "Pant Drut Jharo Parivartan B234", 3),

Q("Coprime numbers HCF always:", ["1", "Only product LCM equal both same for coprime companion memory", "Only 0", "Only sum"], 0, "No common factor except 1.", "Maths", "Coprime HCF One Final234", 1),

Q("Clock angle at 6:00:", ["180°", "90 3", "0 12", "270 reflex smaller standard straight"], 0, "Hands opposite at six.", "Reasoning (বুদ্ধিমত্তা)", "Clock Six Angle 180 Final234", 1),

Q("'Look forward to' + verb form (I look forward to ___ you):", ["meeting", "meet only phrase preposition to + ing advanced trap", "met", "meets"], 0, "To here takes -ing.", "English", "Look Forward Meeting Final234", 2),

Q("Arambagh & Khanakul side district (Hooghly rural):", ["Hooghly", "Paschim Medinipur Ghatal across, Arambagh Hooghly subdiv", "Bankura", "Birbhum"], 0, "Arambagh in Hooghly.", "West Bengal (পশ্চিমবঙ্গ)", "Arambagh Khanakul Hooghly Final234", 1),

Q("Bahmani kingdom founded by (Hasan Gangu / Alauddin Bahman Shah 1347):", ["Alauddin Hasan Bahman Shah", "Only Muhammad Tughlaq governor rebel founder himself courtier", "Only Nizam later Hyderabad Asaf 18c", "Only Adil Bijapur"], 0, "Bahmani Sultanate 1347 Deccan.", "History (ভারতের ইতihাস)", "Bahmani Founded 1347 Hasan Final234", 3),

Q("President Rule maximum extension with conditions can go up to (3 years with strict EC/parliament conditions):", ["3 years (with conditions)", "Only 6 months no extension state instability prolong rules read max", "Only forever Governor", "Only 1 month"], 0, "Art 356 has outer limit 3 years.", "Polity (সংবিধান)", "President Rule Max 3 Years Final234", 3),

Q("Carbon monoxide poisonous because binds haemoglobin (carboxyhaemoglobin) stronger than:", ["Oxygen", "Only CO2 lungs", "Only N2 air major inert", "Only water"], 0, "CO blocks oxygen transport.", "Science (বিজ্ঞান)", "CO Binds Haemoglobin Oxygen Final234", 2),

Q("Anju Bobby George? first Indian woman to win (World Championships athletics medal long jump 2003):", ["Anju Bobby George (long jump bronze)", "Only Usha no world medal 84 hurdles fourth LA", "Only Shiny", "Only Karnam lifting"], 0, "Anju jumped to world bronze 2003.", "General Knowledge", "Anju Bobby Long Jump 2003 Final234", 3),

Q("Meaningful learning opposite (rote) Ausubel: rote is:", ["Arbitrary memorisation without links", "Only learning by heart with understanding linked meaningful opposite rote facts network", "Only slow reading", "Only group work"], 0, "Rote floats unconnected.", "Pedagogy (शिक्षাশাস্ত्र)", "Rote No Links Ausubel Final234", 2),

Q("Find & Replace in Word (Ctrl+H) does:", ["Replace text throughout document", "Only find Ctrl+F pair H replace", "Only header page", "Only help"], 0, "Ctrl+H swaps words in bulk.", "Computer & ICT", "Ctrl H Replace Word Final234", 1),

Q("Open market operation buying securities by RBI puts money:", ["Into market (liquidity rises)", "Only out sell reverse", "Only burn notes vault show", "Only tax govt account"], 0, "RBI buying injects cash.", "Economy (অর্থনীতি)", "RBI Buy Securities Inject Final234", 3),

Q("লীলা মজুমদারের বাবা (প্রমদারঞ্জন রায়, উপেন্দ্রকিশোরের ছোট ভাই পরিবার): সাহিত্য বংশ পরিচয়:", ["রায়চৌধুরী সাহিত্য পরিবারের কন্যা", "শুধু ঠাকুরবাড়ি জন্ম জোড়াসাঁকো surname Majumdar married side", "শুধু বঙ্কিম বংশ", "শুধু বিদেশী"], 0, "সন্দেশ পরিবারেই লীলার শৈশব।", "Bengali (বাংলা)", "Leela Raychaudhuri Paribar Final234", 3),

Q("पंत का जन्म स्थान (कौसानी, अल्मोड़ा उत्तराखंड पहाड़):", ["कौसानी (पहाड़ी)", "केवल प्रयाग Bachchan नगर", "केवल काशी", "केवल दिल्ली"], 0, "कौसानी की प्रकृति पंत की गुरु है।", "Hindi / हिन्दी", "Pant Janm Kausani Pahad Final234", 2),

Q("Unit digit concept: 7² ends:", ["9", "7", "1 square cycle", "3"], 0, "7×7=49.", "Maths", "Unit Digit 7 Square 9 Top234b", 1),

Q("Co-prime pair check (8, 15):", ["Co-prime (HCF 1)", "Only both even myth 15 odd", "Only prime both composite co-prime possible", "Only twins"], 0, "Co-prime need not be prime.", "Reasoning (বুদ্ধিমত্তা)", "8 15 Coprime Composite Top234b", 2),

Q("'Give me a hand' means:", ["Help me", "Hand surgery", "Only clap", "Only handwriting"], 0, "Helping hand idiom.", "English", "Give Me Hand Help Top234b", 1),

Q("Singur factory land & Arambagh: Singur is in:", ["Hooghly district", "Paschim Medinipur debate geography both WB Singur Hooghly NH", "Howrah Uluberia industrial", "North 24"], 0, "Singur is Hooghly's famous block.", "West Bengal (পশ্চিমবঙ্গ)", "Singur Hooghly District Top234b", 2),

Q("Deccan Sultanates successor (Golconda Qutb Shahi Hyderabad founder) Qutb Shahi capital:", ["Golconda/Hyderabad", "Only Bidar Bahmani later capital", "Only Bijapur Adil", "Only Ahmadnagar Nizam"], 0, "Qutb Shahis ruled Golconda.", "History (ভারতের ইতihাস)", "Qutb Shahi Golconda Top234b", 3),

Q("Official Languages in 8th schedule original 14 now:", ["22 languages", "Only 14 never changed additions Sindhi Konkani etc", "Only 18 intermediate count after 1992", "Only 24 states"], 0, "Schedule grew 14 → 22.", "Polity (সংবিধান)", "Eighth Schedule 22 Languages Top234b", 2),

Q("Steel is alloy iron +:", ["Carbon (small %)", "Only copper brass", "Only tin", "Only plastic"], 0, "Carbon hardens iron to steel.", "Science (বিজ্ঞান)", "Steel Iron Carbon Top234b", 1),

Q("Neeraj Chopra's second Olympic medal Paris (silver) colour sequence Tokyo gold then:", ["Silver Paris 2024", "Only gold again Nadeem 92.97 winner Neeraj silver", "Only bronze", "Only none injury out"], 0, "Neeraj silver in Paris.", "General Knowledge", "Neeraj Silver Paris Top234b", 2),

Q("Comparative advance organiser (compare new topic with familiar analogy): Ausubel organiser for unfamiliar:", ["Comparative organiser (analogy bridge)", "Only expository own family known expository new material bridge pair ask bridge unfamiliar comparative", "Only rote list", "Only test"], 0, "Analogies bridge new ideas.", "Pedagogy (शिक्षাশাস্ত्र)", "Comparative Organiser Analogy Top234b", 3),

Q("Track changes in Word does:", ["Records edits for review", "Only train track", "Only delete comments always", "Only spell"], 0, "Reviewers track revisions.", "Computer & ICT", "Track Changes Word Edits Top234b", 1),

Q("Bank Rate vs Repo: Bank Rate is for (long term RBI lending/MSF alignment):", ["Long-term lending rate", "Only overnight repo exact current alignment bank rate = MSF knowledge pair repo policy rate main", "Only CRR", "Only savings interest SBI"], 0, "Bank Rate long-term signal.", "Economy (অर्थনীতি)", "Bank Rate Long Term Top234b", 3),

Q("লীলা মজুমদারের 'টং লিং' গল্প জগৎ শিশুর কল্পনা:", ["শিশু-কল্পনার মজার গল্প", "শুধু রাজনীতি", "শুধু ঐতিহাসিক", "শুধু প্রবন্ধ"], 0, "টং লিং শিশুদের প্রিয় জগৎ।", "Bengali (বাংলা)", "Leela Tong Ling Shishu Top234b", 1),

Q("पंत की कविता 'नौका विहार' गंगा/प्रकृति चित्र किस संग्रह भाव (गुंजन)?", ["प्रकृति-सौंदर्य गीत", "केवल युद्ध", "केवल शहर गैंग", "केवल नीति"], 0, "नौका विहार प्रकृति का गीत है।", "Hindi / हिन्दी", "Pant Nauka Vihar Prakriti Top234b", 2),

Q("Remainder theorem gist: number divided by 9 remainder equals:", ["Digit sum remainder", "Only last digit 2/5 tests", "Only first digit", "Only even"], 0, "9-test with remainder.", "Maths", "Remainder 9 Digit Sum Top234c", 2),

Q("Word MILK letters rearranged meaning relative (KLIM nonsense; use letter count M once): word 'KILM' is:", ["Not an English word (options tests validity)", "Only milkman", "Only silk swap S start available no—letters MILK silk needs S absent clarity validity", "Only limb B absent"], 0, "Check real word & letters.", "Reasoning (বুদ্ধিমত্তা)", "Milk Rearrange Validity Top234c", 2),

Q("'Neither here ___ there' (nor):", ["nor", "or choice pair either", "and", "but"], 0, "Neither-nor twins.", "English", "Neither Here Nor There Top234c", 1),

Q("Jangipur & Dhuliyan Ganga towns but district test: Dhuliyan is in:", ["Murshidabad", "Malda Pakur side Jharkhand across, Dhuliyan Murshidabad", "Hooghly", "Nadia"], 0, "Dhuliyan-Murshidabad Ganga belt.", "West Bengal (পশ্চিমবঙ্গ)", "Dhuliyan Jangipur Murshidabad Top234c", 2),

Q("Adil Shahi Bijapur Gol Gumbaz of (Mohammad Adil Shah Bijapur sultanate south): region modern Karnataka/Mah border Bijapur is in:", ["Karnataka (Vijayapura)", "Only AP Hyderabad Qutb", "Only Goa", "Only Delhi"], 0, "Gol Gumbaz at Vijayapura.", "History (ভারতের ইতihাস)", "Adil Shahi Bijapur Karnataka Top234c", 3),

Q("Languages added 21st Amendment (Sindhi) year 1967: first addition to schedule:", ["Sindhi (1967)", "Only Konkani 1992 batch", "Only Maithili 2003", "Only Dogri"], 0, "Sindhi joined in 1967.", "Polity (সংবিধান)", "Sindhi Added 1967 Schedule Top234c", 3),

Q("Tungsten filament bulb metal property (very high melting):", ["High melting point", "Only liquid mercury", "Only low fuse opposite", "Only plastic"], 0, "Tungsten survives white heat.", "Science (বিজ্ঞান)", "Tungsten High Melting Top234c", 1),

Q("Vinesh Phogat Paris 2024 final disqualification issue weight (100g over news literacy): lesson sports GK athlete is wrestler:", ["Wrestling", "Only boxing", "Only weightlifting same scale word differ sport wrestling", "Only Judo"], 0, "Vinesh: Indian wrestling star.", "General Knowledge", "Vinesh Wrestling Paris Top234c", 2),

Q("Expository organiser best when material is:", ["Totally new/unfamiliar (gives framework)", "Only familiar revision analogy comparative", "Only poem recitation", "Only punishment"], 0, "New topics need framework first.", "Pedagogy (शिक्षাশাস্ত्र)", "Expository Organiser New Topic Top234c", 3),

Q("Comments in Word (review balloons) purpose:", ["Feedback/questions on document parts", "Only final marks examiner secrecy", "Only delete file", "Only advertisements"], 0, "Comments guide revision.", "Computer & ICT", "Word Comments Feedback Top234c", 1),

Q("Marginal Standing Facility & Bank Rate relation (MSF aligned bank rate):", ["Bank Rate moves with MSF/policy alignment", "Only fixed British era forever modern RBI aligns", "Only savings", "Only SLR"], 0, "Rates move as corridor family.", "Economy (অर्थনীতি)", "MSF Bank Rate Align Top234c", 3),

Q("লীলা মজুমদারের পদ্মশ্রী (সাহিত্য সম্মান):", ["পদ্মশ্রী প্রাপক", "শুধু জ্ঞানপীঠ তালিকা নেই বিভ্রম না", "শুধু শিশু পুরস্কার নামমাত্র", "কোনো রাষ্ট্রীয় নয়"], 0, "লীলা মজুমদার পদ্মশ্রী সম্মানিত।", "Bengali (বাংলা)", "Leela Padma Shri Top234c", 2),

Q("पंत की 'परिवर्तन' कविता किस बोध की है?", ["परिवर्तन ही जीवन सत्य", "केवल स्थिर प्रकृति पूजा", "केवल प्रेम हार", "केवल मृत्यु शोक अंत"], 0, "पंत परिवर्तन को सत्य मानते हैं।", "Hindi / हिन्दी", "Pant Parivartan Satya Top234c", 2),

Q("Test divisibility by 11: difference between alternate digit sums:", ["0 or multiple of 11", "Only sum all 9", "Only last 2 4", "Only even"], 0, "11-test alternating sums.", "Maths", "Divisible 11 Alternate Top234d", 3),

Q("Leap day baby birthday concept: Feb 29 comes every:", ["4 years usually", "Only every year cake", "Only century", "Only 2"], 0, "Leap day quadrennial.", "Reasoning (বুদ্ধিমত্তা)", "Leap Day Every Four Top234d", 1),

Q("'Hard nut to crack' person/problem means:", ["Difficult problem/person to deal", "Only walnut food", "Only easy child play", "Only exam topper"], 0, "Tough nut idiom.", "English", "Hard Nut To Crack Top234d", 1),

];
