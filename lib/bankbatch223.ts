// Batch 224 (Step 251): mixtures, direction sense, narration, Purulia, Mughal Akbar, Judiciary, metals, awards, Gardner, databases, unemployment, Bibhutibhushan, Yashpal.
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch223Questions: BankQ[] = [
Q("Milk:water 4:1 in 25 L: water is:", ["5 L", "20 L", "4 L", "10 L"], 0, "1 of 5 parts.", "Maths", "Mixture 4to1 Water 5L A224", 1),
Q("20 L mixture, milk 60%: milk litres:", ["12 L", "8 L", "60 L", "14 L"], 0, "60% of 20.", "Maths", "Mixture Milk 60pct 12L A224", 1),
Q("Alligation mainly finds:", ["Ratio to mix two ingredients at desired price/strength", "Only profit", "Only average speed", "Only interest"], 0, "Cross method for mixtures.", "Maths", "Alligation Mix Ratio Purpose A224", 2),
Q("Man walks 3 km North, 4 km East: distance from start:", ["5 km", "7 km path", "1 km", "12 km"], 0, "3-4-5 triangle.", "Reasoning (বুদ্ধিমত্তা)", "Direction 3N 4E Distance5 A224", 1),
Q("Facing South, turn left: now faces:", ["East", "West right side south", "North", "South same"], 0, "Left of South is East (morning logic).", "Reasoning (বুদ্ধিমত্তা)", "Facing South Left East A224", 2),
Q("Sun rises East; morning shadow falls:", ["West", "East", "North always", "South always"], 0, "Shadows point opposite the sun.", "Reasoning (বুদ্ধিমত্তা)", "Morning Shadow West A224", 1),
Q("Narration: He said, 'I am busy today.' → He said that ___:", ["he was busy that day", "I am busy today copy", "he is busy today tense shift ignored", "he was busy today that-day rule"], 0, "Backshift + today→that day.", "English", "Narration Busy That Day A224", 2),
Q("Narration: She said to me, 'Please help me.' → She requested me ___:", ["to help her", "help me order", "that help me", "helped her yesterday"], 0, "Request + to-infinitive.", "English", "Narration Requested To Help A224", 2),
Q("Direct: Ram said, 'I will go tomorrow.' Indirect 'tomorrow' becomes:", ["the next day", "tomorrow copy", "yesterday", "today"], 0, "Tomorrow shifts to next day.", "English", "Narration Tomorrow Next Day A224", 1),
Q("Purulia district is known for (dance with masks):", ["Chhau dance & masks (Charida)", "Only Kathak court", "Only Manipuri", "Only Bihu"], 0, "Charida masks, Purulia Chhau.", "West Bengal (পশ্চিমবঙ্গ)", "Purulia Chhau Charida Masks A224", 1),
Q("Ayodhya hills & Baghmundi side is in:", ["Purulia", "Bankura Bishnupur plains temple", "Darjeeling", "Cooch"], 0, "Ayodhya hills crown Purulia.", "West Bengal (পশ্চিমবঙ্গ)", "Ayodhya Hills Purulia A224", 1),
Q("Purulia's red laterite soil & sal forests give it (plateau fringe of):", ["Chota Nagpur plateau fringe", "Only delta silt", "Only Himalaya snow", "Only coastal sand"], 0, "Purulia is Bengal's plateau edge.", "West Bengal (পশ্চিমবঙ্গ)", "Purulia Chota Nagpur Fringe A224", 2),
Q("Akbar's revenue system was systematised by:", ["Raja Todar Mal", "Birbal wit court", "Abul Fazl chronicler", "Tansen music"], 0, "Todar Mal: Zabt system.", "History (ভারতের ইতihাস)", "Todar Mal Revenue Akbar A224", 1),
Q("Din-i-Ilahi was promulgated by:", ["Akbar", "Aurangzeb reverse image", "Babur founder", "Sher Shah"], 0, "Akbar's syncretic order (1582).", "History (ভারতের ইতihাস)", "Din I Ilahi Akbar A224", 1),
Q("Fatehpur Sikri was built by:", ["Akbar", "Shah Jahan Taj builder son", "Humayun tomb Delhi", "Lodi"], 0, "Akbar built his capital-city.", "History (ভারতের ইতihাস)", "Fatehpur Sikri Akbar Built A224", 1),
Q("District courts in a state work under supervision of:", ["High Court", "Supreme Court direct daily", "Collector", "Governor office"], 0, "HC controls subordinate judiciary.", "Polity (সংবিধান)", "District Courts Under HC A224", 1),
Q("Public Interest Litigation (PIL) can be filed in:", ["SC (32) & HC (226)", "Only district court", "Only Panchayat", "Only ECI"], 0, "PIL rides writ jurisdiction.", "Polity (সংবিধান)", "PIL SC HC Writ A224", 2),
Q("Lok Adalat means:", ["People's court for speedy settlement", "Only criminal jail court", "Only tax office", "Only election booth"], 0, "Lok Adalats settle disputes fast & free.", "Polity (সংবিধান)", "Lok Adalat Peoples Court A224", 1),
Q("Most abundant metal in Earth's crust:", ["Aluminium", "Iron second", "Copper wires fame", "Gold rare"], 0, "Aluminium tops crust metals.", "Science (বিজ্ঞান)", "Aluminium Most Abundant Metal A224", 2),
Q("Best conductor of electricity among common metals:", ["Silver (copper practical second)", "Iron", "Aluminium wires light", "Lead"], 0, "Silver conducts best; copper is economical.", "Science (বিজ্ঞান)", "Silver Best Conductor A224", 2),
Q("Mercury is unique metal because at room temperature it is:", ["Liquid", "Gas", "Soft solid wax", "Only powder"], 0, "Mercury flows liquid.", "Science (বিজ্ঞান)", "Mercury Liquid Metal A224", 1),
Q("Padma Vibhushan is India's (civilian rank):", ["Second-highest civilian award", "Highest Bharat Ratna", "Third Padma Bhushan", "Gallantry war"], 0, "Bharat Ratna > Padma Vibhushan.", "General Knowledge", "Padma Vibhushan Second Civilian A224", 1),
Q("Param Vir Chakra is awarded for:", ["Gallantry in war (highest)", "Only sports", "Only literature", "Only science labs"], 0, "PVC: highest wartime gallantry.", "General Knowledge", "Param Vir Chakra Gallantry A224", 1),
Q("Jnanpith Award is for:", ["Literature", "Only films", "Only sports", "Only painting one"], 0, "India's top literary honour.", "General Knowledge", "Jnanpith Literature Award A224", 1),
Q("Gardner theory says intelligence is:", ["Multiple (many kinds)", "Single IQ only", "Only maths marks", "Only memory"], 0, "Gardner: linguistic, musical, bodily… many.", "Pedagogy (शिक्षাশাস্ত्र)", "Gardner Multiple Intelligences A224", 1),
Q("A musical child strong in Gardner's:", ["Musical intelligence", "Only logical sums", "Only bodily games", "Only spatial maps"], 0, "Talent type varies by child.", "Pedagogy (शिक्षাশাস্ত्र)", "Gardner Musical Intelligence A224", 1),
Q("Database table's primary key must be:", ["Unique for each record", "Same for all", "Only empty", "Only long text"], 0, "Primary key identifies each row.", "Computer & ICT", "Primary Key Unique Record A224", 1),
Q("Add 5 L water to 20 L (milk 80%): new milk % (milk 16 L/25):", ["64%", "80% same dilution myth", "75%", "60%"], 0, "Only water grew, milk fixed.", "Maths", "Add Water Milk64 B224", 2),

Q("Replace mixture logic first read: pure milk price ₹60, water ₹0 target ₹45: ratio milk:water by alligation:", ["3:1", "1:3 reverse", "1:1 mid 30", "45:60 direct"], 0, "Cross differences 45:15.", "Maths", "Alligation Milk Water 3to1 B224", 3),

Q("Two vessels A (1:2) B (2:3) mixed equally: final milk fraction depends on (amounts equal assumed parts method):", ["Compute per litre fractions then average", "Only add ratios heads 3:5 direct trap common", "Only vessel bigger unknown if equal given", "Only colour"], 0, "Convert ratios to fractions first.", "Maths", "Mixture Fraction Average Method B224", 3),

Q("Facing West, turn right: faces:", ["North", "South left", "East behind", "West"], 0, "Right of West is North.", "Reasoning (বুদ্ধিমত্তা)", "Facing West Right North B224", 1),

Q("A man faces East, turns 90° anticlockwise: faces:", ["North", "South clock", "West 180", "East"], 0, "Anti-clock from East is North.", "Reasoning (বুদ্ধিমত্তা)", "East Anticlock North B224", 1),

Q("Shadow at sunset falls:", ["East", "West sun side", "North", "No shadow"], 0, "Evening shadow opposite homecoming sun.", "Science (বিজ্ঞান)", "Shadow Sunset East Dir B224", 1),

Q("Narration: 'He said, I have done it.' indirect (reporting past anchor):", ["He said that he had done it", "He says I have", "He said he has today", "He told done by him"], 0, "Have done → had done backshift.", "English", "Narration Had Done It B224", 2),

Q("Narration question: She asked me, 'Are you ill?' → She asked me ___:", ["if I was ill", "that are you ill", "if am I ill order", "to be ill"], 0, "Yes/no question uses if/whether.", "English", "Narration Asked If Ill B224", 2),

Q("Exclamatory narration: 'What a beautiful flower!' → He exclaimed that:", ["it was a very beautiful flower", "what flower question", "to bring flower", "flower is yesterday"], 0, "Exclaim converts to statement.", "English", "Narration Exclaimed Flower B224", 2),

Q("Charida village mask craft district:", ["Purulia", "Bankura horse village pair crafts separate", "Nadia clay", "Darjeeling wood hills"], 0, "Charida masks = Purulia.", "West Bengal (পশ্চিমবঙ্গ)", "Charida Masks Purulia B224", 1),

Q("Subarnarekha river flows through (Purulia-Jhargram belt to Odisha):", ["Jangalmahal/Purulia region", "Only Kolkata Hooghly", "Only Darjeeling Teesta", "Only Sundarban"], 0, "Subarnarekha drains the plateau belt.", "West Bengal (পশ্চিমবঙ্গ)", "Subarnarekha Jangalmahal River B224", 2),

Q("Ajodhya hills highest peak side name (Gorgaburu Purulia):", ["Gorgaburu (Purulia)", "Sandakphu WB highest Darjeeling", "Susunia Bankura", "Tiger Hill"], 0, "Gorgaburu crowns Ayodhya range.", "West Bengal (পশ্চিমবঙ্গ)", "Gorgaburu Purulia Peak B224", 3),

Q("Akbar's land revenue 'Zabt' based on:", ["Measurement & fixed cash rates (dahsala)", "Only guess by eye harvest share always", "Only temple charity", "Only jagir no record"], 0, "Measured land, averaged rates.", "History (ভারতের ইতihাস)", "Zabt Measurement Dahsala B224", 2),

Q("Mansabdari system organised (rank zat/sawar) by:", ["Akbar", "Sher Shah roads before", "Aurangzeb son era start", "Babur one battle"], 0, "Mansabs ranked Mughal officers.", "History (ভারতের ইতিহাস)", "Mansabdari Akbar Rank B224", 2),

Q("Second Battle of Panipat (1556) Akbar's guardian commander:", ["Bairam Khan", "Hemu victor opposite actually defeated", "Todar revenue", "Man Singh later"], 0, "Bairam Khan defeated Hemu in 1556.", "History (ভারতের ইতihাস)", "Panipat II Bairam Khan B224", 2),

Q("Gram Nyayalaya concept aims:", ["Village-level speedy justice", "Only online games court", "Only tax", "Only election"], 0, "Justice at doorstep villages.", "Polity (সংবিধান)", "Gram Nyayalaya Village Justice B224", 2),

Q("Family Courts mainly settle:", ["Family/matrimonial disputes", "Only murder trials sessions", "Only tax appeals", "Only land ceiling"], 0, "Family courts soften family justice.", "Polity (সংবিধান)", "Family Courts Matrimonial B224", 1),

Q("Consumer Courts (commissions) protect:", ["Consumer rights against unfair trade", "Only shopkeepers union", "Only bank loans NPA tribunal separate", "Only students"], 0, "Consumer commissions guard buyers.", "Polity (সংবিধান)", "Consumer Courts Rights B224", 1),

Q("Brass is alloy of:", ["Copper + Zinc", "Copper + Tin bronze pair", "Iron + Carbon steel", "Only lead tin solder"], 0, "Brass: Cu-Zn.", "Science (বিজ্ঞান)", "Brass Copper Zinc Alloy B224", 1),

Q("Bronze is alloy of:", ["Copper + Tin", "Copper Zinc brass", "Only iron", "Only aluminium"], 0, "Bronze Age metal Cu-Sn.", "Science (বিজ্ঞান)", "Bronze Copper Tin Alloy B224", 1),

Q("Stainless steel resists rust due to:", ["Chromium content", "Only paint film always", "Only zinc coat galvanise different", "Only plastic"], 0, "Chromium layer shields steel.", "Science (বিজ্ঞান)", "Stainless Chromium Rust B224", 2),

Q("Dadasaheb Phalke Award is for:", ["Cinema (lifetime)", "Only literature Jnanpith", "Only sports", "Only science"], 0, "Top film honour of India.", "General Knowledge", "Phalke Award Cinema B224", 1),

Q("Sahitya Akademi Award given for:", ["Literary works in Indian languages", "Only Hindi films songs", "Only English UK books", "Only children comics"], 0, "Akademi honours literature.", "General Knowledge", "Sahitya Akademi Literature B224", 1),

Q("Arjuna Award is for:", ["Outstanding sports performance", "Only war gallantry Ashoka peacetime cousin", "Only teachers", "Only farmers"], 0, "Arjuna honours sportspersons.", "General Knowledge", "Arjuna Award Sports B224", 1),

Q("Bodily-kinesthetic intelligence child shines in:", ["Sports/dance/hands-on work", "Only silent reading", "Only sums", "Only maps spatial cousin"], 0, "Body learners learn by moving.", "Pedagogy (शिक्षाशास्त्र)", "Gardner Bodily Sports Dance B224", 1),

Q("Interpersonal intelligence means strong at:", ["Understanding & working with people", "Only alone nature", "Only music", "Only self diary intra swap"], 0, "People-smart intelligence.", "Pedagogy (शिक्षাশাস্ত्र)", "Interpersonal People Smart B224", 2),

Q("Rows & columns together in database form:", ["Table (records)", "Only chart pie", "Only query answer set one view", "Only form screen"], 0, "Tables store structured data.", "Computer & ICT", "Database Table Rows Columns B224", 1),

Q("Structural unemployment arises from:", ["Skill/technology mismatch", "Only festival season seasonal", "Only business cycle cyclical", "Only job switching frictional"], 0, "Jobs change, skills lag.", "Economy (অর্থনীতি)", "Structural Unemployment Mismatch B224", 2),

Q("Frictional unemployment is:", ["Short gap between jobs", "Only 10y no jobs economy", "Only farm disguised", "Only seasonal harvest"], 0, "Normal job-change gap.", "Economy (অর্থনীতি)", "Frictional Between Jobs B224", 1),

Q("বিভূতিভূষণের 'ইছামতী' উপন্যাস নদীর কোন অঞ্চল (বনগ্রাম ইছামতী):", ["বনগ্রাম-ইছামতী তীরের জনজীবন", "শুধু কলকাতা", "শুধু সুন্দরবন", "শুধু পাহাড়"], 0, "ইছামতী তাঁর নদী-উপন্যাস।", "Bengali (বাংলা)", "Bibhuti Ichhamati Banagram B224", 2),

Q("বিভূতিভূষণের 'আরণ্যক' পটভূমি (বিহারের জঙ্গল সার্ভে জীবন):", ["বিহারের অরণ্য ও সার্ভে জীবন", "শুধু কলকাতা অফিস", "শুধু বর্ধমান গ্রাম পথের", "শুধু নদীয়া"], 0, "আরণ্যক বনের দিনলিপি।", "Bengali (বাংলা)", "Bibhuti Aranyak Bihar Jungle B224", 2),

Q("অপু চরিত্রের স্রষ্টা:", ["বিভূতিভূষণ বন্দ্যোপাধ্যায়", "তারাশঙ্কর গণদেবতা", "মানিক পদ্মা", "সমরেশ কালবেলা"], 0, "অপু মানেই বিভূতিভূষণ।", "Bengali (বাংলা)", "Apu Srashta Bibhutibhushan B224", 1),

Q("यशपाल का उपन्यास 'देशद्रोही/दिव्या'—दिव्या का युग:", ["प्राचीन बौद्ध कालीन समाज", "केवल आधुनिक दिल्ली फ्लैट", "केवल मुगल दरबार", "केवल अंग्रेजी हुकूमत 1942"], 0, "दिव्या इतिहास में मन खोजती है।", "Hindi / हिन्दी", "Yashpal Divya Baudha Yug B224", 3),

Q("यशपाल किस आंदोलन से जुड़े थे (क्रांतिकारी HSRA साथ जेल साहित्य)?", ["क्रांतिकारी आंदोलन", "केवल दरबारी कवि सभा", "केवल फिल्म संघ", "केवल पाठशाला"], 0, "यशपाल क्रांतिकारी से लेखक बने।", "Hindi / हिन्दी", "Yashpal Krantikari Andolan B224", 2),

Q("यशपाल की आत्मकथा 'सिंहावलोकन' कितने खंडों के लिए प्रसिद्ध है?", ["तीन खंड", "केवल एक पन्ना", "केवल दस खंड", "केवल पत्र"], 0, "सिंहावलोकन तीन खंडों में है।", "Hindi / हिन्दी", "Yashpal Sinhavlokan Teen Khanda B224", 3),

Q("Initial mixture 30 L ratio 7:3 milk: milk L then add water trick retained milk:", ["21 L", "9 water sought", "30", "15 half"], 0, "Milk part fixed 7/10.", "Maths", "Mixture 30L Milk21 Final224", 1),

Q("Point (shadow sunrise) man facing shadow direction morning: shadow front means facing:", ["West (shadow itself west, face toward it)", "East sun behind confusion", "South", "North"], 0, "Face your morning shadow = West.", "Reasoning (বুদ্ধিমত্তা)", "Face Morning Shadow West Final224", 2),

Q("'She asked if I was ready' direct speech likely:", ["She said to me, 'Are you ready?'", "She ordered ready gun army", "She told ready yesterday", "She exclaimed ready"], 0, "If-clause comes from yes/no Q.", "English", "Asked If Ready Direct Final224", 2),

Q("Kangsabati river & Mukutmanipur lie in (Bankura water tourism): Kangsabati dam district:", ["Bankura", "Purulia Ayodhya", "Birbhum Kopai", "Nadia"], 0, "Kangsabati dam is Bankura pride.", "West Bengal (পশ্চিমবঙ্গ)", "Kangsabati Dam Bankura Final224", 1),

Q("Hemu was defeated in Panipat II while serving (Adil Shah Suri side title Vikramaditya):", ["Suri Afghan side (Adil Shah)", "Only Mughal Akbar court self enemy internal", "Only Rajput Mewar", "Only Maratha"], 0, "Hemu fought for Suri claim.", "History (ভারতের ইতihাস)", "Hemu Suri Side Panipat Final224", 3),

Q("Fast-track courts aim:", ["Speedy trial of cases", "Only tax", "Only village feasts panchayat social not court", "Only exam appeals"], 0, "Fast tracks cut pendency.", "Polity (সংবিধান)", "Fast Track Speedy Trial Final224", 1),

Q("Solder alloy is (tin+lead joining wires):", ["Tin + Lead", "Only copper zinc", "Only iron carbon", "Only gold silver"], 0, "Solder melts low to join.", "Science (বিজ্ঞান)", "Solder Tin Lead Final224", 1),

Q("Major Dhyan Chand award earlier name (Rajiv Gandhi Khel Ratna renamed): lifetime sports award now is:", ["Major Dhyan Chand Khel Ratna (renamed 2021)", "Only Arjuna yearly performance", "Only Dronacharya coach", "Only Padma Shri"], 0, "Khel Ratna renamed for Dhyan Chand.", "General Knowledge", "Khel Ratna Renamed Dhyan Chand Final224", 2),

Q("Naturalist intelligence (Gardner) shines in:", ["Nature/farming/environment learners", "Only stage actors", "Only debaters", "Only bankers logic"], 0, "Nature-smart children notice living world.", "Pedagogy (शिक्षাশাস্ত्र)", "Naturalist Intelligence Nature Final224", 2),

Q("SQL is used to:", ["Query/manage databases", "Only draw cartoons", "Only type letters Word", "Only edit videos"], 0, "SQL talks to databases.", "Computer & ICT", "SQL Query Database Final224", 1),

Q("Disguised unemployment (farm more hands than needed) output if some leave:", ["Stays same", "Falls half", "Doubles magic", "Zero"], 0, "Extra hands add nothing.", "Economy (অর্থনীতি)", "Disguised Unemployment Output Same Final224", 2),

Q("বিভূতিভূষণের জন্ম বারাকপুরের কাছে (ঘোষপাড়া-মুরতিপুর পানিহাটি বিতর্ক এড়াতে— জন্মস্থান উত্তর ২৪ পরগণা অঞ্চল):", ["উত্তর ২৪ পরগণা অঞ্চলে", "শুধু বীরভূম লাভপুর তারাশঙ্কর", "শুধু বাঁকুড়া", "শুধু দার্জিলিং"], 0, "তিনি ব্যারাকপুর অঞ্চলের মানুষ।", "Bengali (বাংলা)", "Bibhuti Barrackpore Anchal Final224", 3),

Q("यशपाल को साहित्य अकादेमी पुरस्कार किस पर मिला ('मेरी तेरी उसकी बात')?", ["'मेरी तेरी उसकी बात' उपन्यास पर", "केवल कहानी एक", "केवल नाटक", "केवल आत्मकथा खंड एक"], 0, "यशपाल अकादेमी से सम्मानित हैं।", "Hindi / हिन्दी", "Yashpal Akademi Meri Teri Final224", 3),

Q("Milkman adds water: 10 L pure milk + 2 L water milk%:", ["83.33%", "80 mix simple 10/12 confusion 83 is exact read % options, 80 close trap school key 83.3", "100", "20 water%"], 0, "10 of 12 litres is milk.", "Maths", "Milk 10 Water2 Percent Top224b", 2),

Q("Desired price via alligation two prices ₹40 & ₹60 target ₹50 kg ratio:", ["1:1", "2:1 cross 10:20", "1:2", "50:50 sum"], 0, "Equal gaps meet middle.", "Maths", "Alligation 40 60 Target50 Top224b", 2),

Q("North-east direction between (North & East compass):", ["North-East (NE)", "South-West opposite", "North-West left", "South-East down"], 0, "Diagonal compass points.", "Reasoning (বুদ্ধিমত্তা)", "NE Direction Compass Top224b", 1),

Q("If South-East becomes North (direction rotation puzzles), reasoning base is (turn counting):", ["Count 135°/steps turns carefully on compass wheel", "Only guess home state", "Only sun noon", "Only map colour"], 0, "Direction coded turns need wheel.", "Reasoning (বুদ্ধিমত্তা)", "Direction Rotation Wheel Top224b", 3),

Q("Narration imperative: He said to me, 'Go away.' → He ordered me:", ["to go away", "that go away", "gone away", "to went"], 0, "Order + to infinitive.", "English", "Narration Ordered To Go Top224b", 2),

Q("'Let us play' suggestion narration verb:", ["He suggested that we should play / proposed playing", "He ordered war", "He exclaimed goal", "He asked score only question change"], 0, "Let us = suggestion.", "English", "Narration Let Us Suggested Top224b", 2),

Q("Panchet & Maithon dams BV belt but Chhau heart district:", ["Purulia", "Bankura HQ", "Nadia", "Kolkata"], 0, "Dance heart is Purulia.", "West Bengal (পশ্চিমবঙ্গ)", "Chhau Heart Purulia Top224b", 1),

Q("Damodar Valley Corporation HQ city & river project states WB &:", ["Jharkhand", "Only Odisha Mahanadi", "Only Bihar Ganga north", "Only Assam"], 0, "DVC spans WB-Jharkhand valley.", "West Bengal (পশ্চিমবঙ্গ)", "DVC WB Jharkhand Valley Top224b", 2),

Q("Rajmahal? Akbar shifted capital Agra→Fatehpur→Lahore→Agra reading: Fatehpur Sikri water issue/strategic shift lesson (capital shifts show):", ["Capitals moved for strategy & resources", "Only fixed Delhi always Mughal myth", "Only Calcutta British first", "Only one palace no city"], 0, "Capitals follow power needs.", "History (ভারতের ইতihাস)", "Mughal Capitals Strategy Shift Top224b", 3),

Q("Abul Fazl wrote (Akbarnama & Ain-i-Akbari):", ["Ain-i-Akbari (administration gazetteer)", "Only Baburnama father memoir Turkish", "Only Humayunnama Gulbadan sister", "Only Tuzuk Jahangir self"], 0, "Ain records Akbar's empire system.", "History (ভারতের ইতihাস)", "Abul Fazl Ain I Akbari Top224b", 2),

Q("E-District courts digital: e-Courts project aims (computerisation of courts):", ["Faster, transparent court services online", "Only online shopping judgements auction", "Only video games", "Only exam form"], 0, "e-Courts digitise justice delivery.", "Polity (সংবিধান)", "ECourts Digital Justice Top224b", 1),

Q("Right to Information (RTI 2005) empowers citizens to:", ["Seek information from public authorities", "Only file FIR free crime", "Only vote twice", "Only inspect private diaries neighbours limit public authority"], 0, "RTI opens governance.", "Polity (সংবিধান)", "RTI Public Authority Info Top224b", 2),

Q("Galvanisation coats iron with:", ["Zinc (prevents rust)", "Only copper red look", "Only tin cans food other use also zinc roof", "Only chromium steel alloy internal"], 0, "Zinc sacrifices itself for iron.", "Science (বিজ্ঞান)", "Galvanisation Zinc Coat Top224b", 2),

Q("Carbon forms: diamond & graphite are (allotropes of carbon):", ["Allotropes", "Only compounds CO2", "Only isotopes nuclei", "Only alloys metals"], 0, "Same element, different structures.", "Science (বিজ্ঞান)", "Diamond Graphite Allotropes Top224b", 2),

Q("Dronacharya Award honours:", ["Sports coaches", "Only players Arjuna", "Only umpires", "Only journalists"], 0, "Gurus of sport get Dronacharya.", "General Knowledge", "Dronacharya Coaches Award Top224b", 1),

Q("National Sports Day (29 Aug) marks birthday of:", ["Major Dhyan Chand", "Milkha Singh", "Kapil Dev cricket", "Dhyan Chand hockey same name full trap none other option"], 0, "29 August honours hockey wizard.", "General Knowledge", "Sports Day Dhyan Chand Birthday Top224b", 2),

Q("Spatial intelligence child loves (maps/models visual):", ["Maps, drawing, models", "Only debates verbal", "Only music beats", "Only group feelings inter"], 0, "Picture-smart learners.", "Pedagogy (शिक्षাশাস্ত्र)", "Spatial Maps Models Gardner Top224b", 1),

Q("Intrapersonal intelligence is:", ["Knowing oneself (self-smart)", "Only people inter swap", "Only body dance", "Only nature trees"], 0, "Self-awareness intelligence.", "Pedagogy (शिक्षাশাস্ত्र)", "Intrapersonal Self Smart Top224b", 2),

Q("Form in database is used to:", ["Enter/view records easily", "Only store raw tables backend name", "Only print money", "Only delete all"], 0, "Forms make data entry friendly.", "Computer & ICT", "Database Form Enter Records Top224b", 1),

Q("Seasonal unemployment common in:", ["Agriculture (between crop seasons)", "Only IT permanent", "Only army", "Only courts"], 0, "Farm work follows seasons.", "Economy (অর্থনীতি)", "Seasonal Unemployment Farms Top224b", 1),

Q("Educated unemployment in WB exams context (degrees but no matching jobs) issue relates:", ["Job-skill & vacancy mismatch", "Only illiteracy", "Only harvest seasons", "Only disguised farm hands"], 0, "Degrees need job pathways.", "Economy (অর্থনীতি)", "Educated Unemployment Mismatch Top224b", 2),

Q("বিভূতিভূষণের স্ত্রী (রমা দেবী) স্মৃতি 'স্মৃতির রেখা' না— তাঁর আত্মজীবনীমূলক ছোঁয়া 'তৃণাঙ্কুর':", ["তাঁর দিনলিপি-স্মৃতির বই", "শুধু অপু উপন্যাস খণ্ড", "শুধু গোয়েন্দা", "শুধু প্রবন্ধ সংকলন সম্পাদনা"], 0, "তৃণাঙ্কুরে বিভূতির মন।", "Bengali (বাংলা)", "Bibhuti Trinankur Diary Top224b", 3),

Q("यशपाल की कहानी 'परदा' किस भाव को खोलती है?", ["गरीब की इज़्ज़त व परदे की सच्चाई", "केवल राजमहल पर्दा रानी", "केवल हास्य", "केवल युद्ध"], 0, "परदा यशपाल की प्रसिद्ध कहानी है।", "Hindi / हिन्दी", "Yashpal Parda Kahani Top224b", 2),

Q("Salary mixture replaced water concept: 40 L milk-water 3:1 milk:", ["30 L", "10 L both sought swap", "13.3", "20"], 0, "3 of 4 parts.", "Maths", "Mixture 40L Milk30 Top224c", 1),

Q("At noon sun overhead-ish shadow is (shortest direction key):", ["Shortest (direction unreliable at noon)", "Only West fixed morning rule copy", "Only East evening", "Mile long"], 0, "Noon shadows shrink—exam caution.", "Reasoning (বুদ্ধিমত্তা)", "Noon Shadow Shortest Top224c", 2),

Q("'He said, God save the king!' narration (wish):", ["He prayed that God might save the king", "He ordered king army", "He asked God post", "He tells king saved yesterday"], 0, "Optative sentences use prayed/wished.", "English", "Narration Prayed God Save Top224c", 3),

Q("Bamni/Baghmundi waterfalls belt (Purulia tourism): Baghmundi is in:", ["Purulia", "Bankura", "Darjeeling", "Malda mango"], 0, "Baghmundi at Ayodhya foothills.", "West Bengal (পশ্চিমবঙ্গ)", "Baghmundi Purulia Falls Top224c", 1),

Q("Jahangir's autobiography (Tuzuk-i-Jahangiri) language origin (Persian):", ["Persian court memoir", "Only Turkish Babur father", "Only Sanskrit", "Only Bengali"], 0, "Mughal memoirs flowed in Persian.", "History (ভারতের ইতিহাস)", "Tuzuk Jahangiri Persian Memoir Top224c", 2),

Q("National Legal Services Day/NALSA free legal aid apex body under (Legal Services Authorities Act):", ["NALSA (free legal services)", "Only bar council exams enrolled lawyers cousin body", "Only law university", "Only police legal cell"], 0, "NALSA leads legal aid nationwide.", "Polity (সংবিধান)", "NALSA Free Legal Aid Top224c", 2),

];
