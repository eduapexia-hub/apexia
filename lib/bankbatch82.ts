// Apexia Step 109 — Content Batch 83: averages-marks combos / word formation / WB musical legends / Ashoka deep / Panchayati finance / reproduction plants / Asian Para heroes / learning styles myth-bust / screen time / land records WB / Shakti Chattopadhyay / Doordarshan era TV / idiom clinic. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch82Questions: BankQ[] = [
// ── Marks-Average Combos ──
Q("Average of 6 subjects is 75. Five subjects total 380. Sixth subject marks:", ["70", "75 avg flat", "70 (450−380)", "80"], 2, "Total needed 450.", "Maths", "Marks Average Combos", 2),
Q("Class average 60 (30 students). Topper 100 removed, new average falls to (total 1800−100)/29:", ["58.6 approx", "60 same one boy", "₹240 (780×4/13)", "55"], 0, "1700/29 ≈ 58.6.", "Maths", "Marks Average Combos", 3),
Q("A needs 40% pass (max 600). Scored 180+190 in two papers of 300 each — overall %:", ["61.7% pass", "Only second paper 63 separate", "Choose 780 base", "50"], 0, "370/600.", "Maths", "Marks Average Combos", 2),
Q("Average runs first 9 matches 30; 10th match to avg 32 needs:", ["50 (320−270)", "32 flat increment", "50", "40"], 2, "Target total method.", "Maths", "Marks Average Combos", 3),
Q("Two sections avg 50 (20 kids) & 60 (30 kids). School average:", ["55 mean of avg", "56 weighted", "56", "58"], 2, "(1000+1800)/50.", "Maths", "Marks Average Combos", 2),
Q("Marks increase 10% then decrease 10% (grace then moderation): net:", ["Same original", "1% less", "56", "2% less"], 1, "Base shifts second time.", "Maths", "Marks Average Combos", 2),
Q("Out of 50, average 42. If 5 zeros added (absent marked 0), average becomes:", ["42 same count", "42×50/55 = 38.18", "38.2", "40"], 2, "Same total, more heads.", "Maths", "Marks Average Combos", 3),
Q("Best 5 of 6 papers counted; marks 70,80,60,90,50,80. Counted average:", ["76 (drop 50: 380/5)", "71.7 all six", "76", "80 mode"], 0, "Drop lowest rule board style.", "Maths", "Marks Average Combos", 3),

// ── Word Formation ──
Q("From letters of 'TEACHER' which word can be made?", ["HEART", "TRAIN extra N no", "ENVY", "DART (S,T,A,N,D,A,R,D letters)"], 0, "Check each letter count.", "Reasoning (বুদ্ধিমত্তা)", "Word Formation", 3),
Q("Which cannot be formed from 'ENVIRONMENT'?", ["MENTOR needs O absent", "ENVY", "MENTOR (no O)", "IRON"], 2, "Letter inventory method.", "Reasoning (বুদ্ধিমত্তা)", "Word Formation", 2),
Q("Unscramble: 'NGSIEH' (language)? letters E G H I N S:", ["4 holes symmetric pattern", "HINGES", "ENGLISH missing L", "Left-right"], 1, "Use all letters test.", "Reasoning (বুদ্ধিমত্তা)", "Word Formation", 3),
Q("From 'DEMOCRACY' longest sensible: 'COMRADE' check letters:", ["COMRADE (C,O,M,R,A,D,E all present, Y left)", "DEMOCRACY itself repeat allowed question usually other word", "Brother", "Same 3 all flips claim"], 0, "Y unused allowed if rule not 'all letters'.", "Reasoning (বুদ্ধিমত্তা)", "Word Formation", 3),
Q("Anagram of 'LISTEN':", ["SILENT", "TINSEL both valid (two answers in bank key choose classic)", "South-west opposite 180", "Daughter/son-in-law (child-in-law)"], 0, "Also tinsel/enlist family.", "Reasoning (বুদ্ধিমত্তা)", "Word Formation", 1),
Q("Which word uses letter 'K' twice from 'BOOKKEEPER'?", ["BOOK (K once counts)", "BOOKKEEPER has K? B-O-O-K-K-E-E-P-E-R yes K×2", "KEEPER K once", "BOOKKEEPER K twice"], 3, "Inventory K=2, E=3, O=2.", "Reasoning (বুদ্ধিমত্তা)", "Word Formation", 3),
Q("Word formation speed tip:", ["Only guess longest first", "Fix rare letters (Q,X,Z,J) & count vowels", "3 same digital brain", "DART"], 1, "J/Q words eliminate fast.", "Reasoning (বুদ্ধিমত্তা)", "Word Formation", 2),
Q("From 'STANDARD' can make:", ["DART (S,T,A,N,D,A,R,D letters)", "STANDS needs S×2 absent (only one S)", "Daughter/son-in-law (child-in-law)", "HEART"], 0, "S count trap.", "Reasoning (বুদ্ধিমত্তা)", "Word Formation", 3),

// ── WB Musical Legends ──
Q("Hemanta Mukhopadhyay's Hindi name fame:", ["Hemant Kumar (composer-singer Bombay)", "Only Bengali playback", "Only film awards list", "Open board"], 0, "'Ei path jodi na sesh hoy' duet era.", "West Bengal GK", "WB Music Legends", 1),
Q("Manna Dey's classical-base playback & Coffee House song:", ["'Coffee House-er shei addata' (Suparnakanti Ghosh song)", "Only Hindi qawwali", "Adda salon", "Only plastic China import bazaar"], 3, "Prabodh Chandra Dey = Manna.", "West Bengal GK", "WB Music Legends", 2),
Q("Sandhya Mukhopadhyay (Geetashree) duet golden pair with:", ["Hemanta (countless duets)", "Only Kishore Bombay pair", "Hemanta pair", "Hemant Kumar"], 3, "Padma Shri refused 2022 news line.", "West Bengal GK", "WB Music Legends", 3),
Q("Salil Chowdhury revolutionised Bengali modern song with:", ["Western harmony & choir ('Runner' IPTA to Bombay 'Do Bigha')", "Only folk copy", "Salil", "Only rich poor binary"], 3, "Mass songs (ganasangeet) roots.", "West Bengal GK", "WB Music Legends", 3),
Q("Nachiketa Ghosh & Gauriprasanna Majumdar's era:", ["Composer-lyricist golden team (50s-70s adhunik)", "Only rock band 90s", "Albert Hall", "Swarn Chitrakar (Pingla)"], 3, "Supriti Ghosh songs jewel.", "West Bengal GK", "WB Music Legends", 3),
Q("Kishore Kumar's Bengali roots & Puja songs:", ["Only Raghurajpur Odisha twin fame", "Only Assam", "Bengali roots", "Only male guild ever"], 3, "'Amar pujar phul' evergreen.", "West Bengal GK", "WB Music Legends", 3),
Q("Bhupen Hazarika's WB-Bangladesh-Assam bridge song:", ["'Manush manush er jonno' humanity anthem", "Only film awards list", "Albert Hall", "Golden team"], 3, "Bard of Brahmaputra.", "West Bengal GK", "WB Music Legends", 2),
Q("Modern Bengali band era pioneer (Mohiner Ghoraguli 1970s):", ["First Bengali rock band (Gautam Chattopadhyay)", "Only folk jhumur troupe", "Mohin", "Only A+ CBSE term mix"], 3, "'Prithibi ta naki' later Kabir Suman wave too.", "West Bengal GK", "WB Music Legends", 3),

// ── Ashoka Deep ──
Q("Ashoka's edicts language mostly:", ["Prakrit (Brahmi script; Greek-Aramaic NW)", "Only Sanskrit court", "Basalt", "Only king direct all"], 3, "Deciphered by James Prinsep (1837).", "History (ভারতের ইতিহাস)", "Ashoka", 1),
Q("Kalinga war turning point (c. 261 BCE) in Ashoka's:", ["Rock Edict XIII remorse & Dhamma turn", "Only Greek sources silent Indian", "Sri Lanka", "Sarnath (first sermon site)"], 3, "1 lakh killed account.", "History (ভারতের ইতিহাস)", "Ashoka", 2),
Q("Dhamma Mahamatras created (14th regnal year class):", ["Officers for Dhamma welfare & tolerance", "Only tax army spies Arthashastra pair", "Mahamatras", "Ganga campaign"], 3, "Also for women (Ithijhaka).", "History (ভারতের ইতিহাস)", "Ashoka", 3),
Q("Lion Capital found at:", ["Sarnath (first sermon site)", "Only Delhi iron court", "Only Devanagari unchanged direct", "Brihat Samhita"], 3, "National emblem adopted 26 Jan 1950.", "History (ভারতের ইতিহাস)", "Ashoka", 1),
Q("Ashoka sent missions: son Mahinda & daughter Sanghamitta tradition to:", ["Sri Lanka (Bodhi sapling)", "Only Kashmir census", "Vakataka (Gupta-age Deccan allies)", "Only Manu Maurya date debate"], 3, "Sri Lankan chronicles Mahavamsa.", "History (ভারতের ইতিহাস)", "Ashoka", 2),
Q("Rummindei pillar marks:", ["Lumbini Buddha birthplace (tax relief visit)", "Only capital Pataliputra court", "Piyadasi", "Hunas"], 3, "Nepal Terai today.", "History (ভারতের ইতিহাস)", "Ashoka", 3),
Q("Ashoka's name in edicts mostly as:", ["Devanampiya Piyadasi", "Only Ashoka name Maski edict key proof", "Only copper punch Muryan carry", "Prakrit"], 3, "Maski edict connects names.", "History (ভারতের ইতিহাস)", "Ashoka", 3),
Q("Barabar caves donated by Ashoka to:", ["Ajivika sect (tolerance beyond Buddhism)", "Only Jain Digambar later caves Udayagiri", "Ajivikas", "Only stone Buddha Sarnath"], 3, "Sudama cave polished granite.", "History (ভারতের ইতিহাস)", "Ashoka", 3),

// ── Panchayat Finance ──
Q("15th Finance Commission tied grants to local bodies stress:", ["Drinking water & sanitation (60% tied)", "Only salary MLAs", "Water-sanitation", "No expulsion"], 3, "60% tied, 40% untied pattern PRIs.", "Polity (সংবিধান)", "Panchayat Finance", 3),
Q("Panchayat own revenue sources include:", ["Property/house tax, fees, market & ferry ghat leases", "Income tax salary centre", "Local taxes", "Audit"], 3, "WB panchayat tax collection low challenge.", "Polity (সংবিধান)", "Panchayat Finance", 2),
Q("State Finance Commission (Art 243-I) constituted every:", ["5 years", "Only election year centre", "5 yrs", "Only govt schools act text"], 3, "Governor constitutes; action report to legislature.", "Polity (সংবিধান)", "Panchayat Finance", 2),
Q("MGNREGA wage & material ratio norm at district:", ["60:40 wage-material", "Only material contractor 80", "Only struck 2019 stay", "14-18"], 3, "Labour-intensive design.", "Polity (সংবিধান)", "Panchayat Finance", 3),
Q("Panchayat accounts audit by (WB):", ["Local audit (Examiner of Local Accounts) & CAG oversight", "Only pradhan self certify", "Only 5% token state order", "25% at entry level"], 3, "eGramSwaraj PFMS payments.", "Polity (সংবিধান)", "Panchayat Finance", 3),
Q("Gram Panchayat can borrow mainly:", ["Only with state approval (limited borrowing powers)", "Foreign banks direct dollars", "State approved", "14-18"], 3, "Municipal bonds urban side (KMC history).", "Polity (সংবিধান)", "Panchayat Finance", 3),
Q("SFC vs CFC difference:", ["Minority exempt", "Both same office Delhi", "SFC vs CFC", "Local taxes"], 3, "Art 280 CFC, 243-I SFC.", "Polity (সংবিধান)", "Panchayat Finance", 2),
Q("Social audit unit in WB MGNREGA under:", ["State rural development (independent society SAU)", "Only contractor association", "SAU", "14-18"], 1, "Public hearing jan sunwai.", "Polity (সংবিধান)", "Panchayat Finance", 3),

// ── Plant Reproduction ──
Q("Pollination by wind called (grass, rice):", ["Anemophily (light pollen, feathery stigma)", "Only bee entomophily", "Only sea Bay floating port", "Connective"], 3, "Rice self-pollination mostly.", "Science (বিজ্ঞান)", "Plant Reproduction", 2),
Q("Double fertilisation unique to flowering plants gives:", ["Zygote + triploid endosperm (food tissue)", "Only two seeds", "Double fert", "Water-air-temp"], 3, "One male gamete egg, other two polar nuclei.", "Science (বিজ্ঞান)", "Plant Reproduction", 3),
Q("Vegetative propagation by stem (sugarcane, potato eye):", ["New plant from vegetative parts (clone)", "Only seed genetic mix", "Purulia-Bankura", "Heart muscle"], 3, "Potato is stem tuber (eyes buds).", "Science (বিজ্ঞান)", "Plant Reproduction", 2),
Q("Bryophyllum reproduces by:", ["Leaf margin buds (plantlets)", "Only spores fern", "Leaf buds", "Pulmonary vein (exception artery rule)"], 3, "'Mother of thousands' home plant.", "Science (বিজ্ঞান)", "Plant Reproduction", 2),
Q("Seed dispersal by explosion (balsam, pea pods):", ["Autochory (mechanical)", "Only water coconut hydro", "Strength", "Only coal forever no storage tech"], 3, "Xanthium hooks animals (zoochory).", "Science (বিজ্ঞান)", "Plant Reproduction", 3),
Q("Mango flower pollination mainly:", ["Insects (entomophily)", "Only wind grass pattern", "Covering", "Root & shoot tips (growth zones)"], 3, "Sticky pollen, scent cues.", "Science (বিজ্ঞান)", "Plant Reproduction", 2),
Q("Parthenocarpy means fruit without:", ["Fertilisation (seedless banana, grapes treatment)", "Only water dry fruit", "Electrical activity of heart", "Only lungs pulmonary"], 3, "Gibberellin induced in grapes.", "Science (বিজ্ঞান)", "Plant Reproduction", 3),
Q("Germination needs generally:", ["Water, air (oxygen) & suitable temperature; light varies", "Only sunlight all seeds (lettuce light exception)", "Water-air-temp", "Only spores fern"], 3, "Seed soaks & swells (imbibition).", "Science (বিজ্ঞান)", "Plant Reproduction", 1),

// ── Asian Para Heroes ──
Q("Mariappan? India's first Asian Para Games? Deepa Malik won medals in:", ["Shot put & javelin (Rio Paralympic shot silver too)", "Only swimming", "Deepa field", "Double gold (men & women teams)"], 3, "Padma Shri para pioneer administrator.", "General Knowledge", "Para Sports Asia", 3),
Q("Para Asian Games 2023 Hangzhou India tally record:", ["111 medals (29 gold)", "Only 20 Rio scale", "111", "Deepa field"], 3, "Sheetal Devi golds archery.", "General Knowledge", "Para Sports Asia", 3),
Q("Ajeet Singh & Sundar Singh Gurjar para javelin Worlds-Paris line:", ["Madhya Pradesh (declared)", "Only cricket blind", "Javelin pair", "Ekta club"], 3, "Neeraj effect in para too.", "General Knowledge", "Para Sports Asia", 3),
Q("Blind cricket India team's global record:", ["Multiple World Cup titles (T20 & ODI blind)", "Only one friendly", "Blind cricket champs", "Only 25 Carlsen debut"], 3, "CABI under BCCI support now.", "General Knowledge", "Para Sports Asia", 3),
Q("Para powerlifting vs weightlifting difference:", ["Only bench press (powerlifting = bench in para)", "Full snatch clean Olympic", "Bench only", "Only wheelchair track"], 3, "Sakina Khatun CWG para powerlifter.", "General Knowledge", "Para Sports Asia", 3),
Q("Ekta Bhyan (club throw) represented India at:", ["Para Athletics Worlds & Tokyo/Paris (HR manager athlete)", "Only nationals school", "Ekta club", "MP"], 3, "Haryana civil servant athlete.", "General Knowledge", "Para Sports Asia", 3),
Q("High jump T64 blade runners use:", ["Carbon prosthetic blades (running blades)", "Only wheelchair track", "111 medals (29 gold)", "Double gold (men & women teams)"], 3, "Praveen Kumar T64 gold Paris 2024.", "General Knowledge", "Para Sports Asia", 3),

// ── Learning Styles Myth-Bust ──
Q("'Visual learner only' fixed-style theory research status:", ["Error taxonomy", "Proven by NCERT final", "Myth", "Only birth month stars"], 3, "Teach all channels, vary by content.", "Pedagogy (शिक्षাশাস্ত्र)", "Learning Styles", 3),
Q("Why read-aloud + diagram + practice beats only listening:", ["Multiple encodings & retrieval, not 'style match'", "Only toppers style", "Multi encoding", "Only rest eyes screen"], 3, "Dual coding evidence.", "Pedagogy (शिक्षাশাস্ত্র)", "Learning Styles", 2),
Q("Student saying 'I can't learn by reading' best teacher response:", ["Accept & never give text adult illiteracy risk", "Teach reading strategies & levels (scaffold text)", "Acrostic first letters", "Only free run break subject"], 1, "Preference ≠ fixed ability.", "Pedagogy (शিক্ষাশাস্ত্র)", "Learning Styles", 3),
Q("Kinesthetic learning truly helps when:", ["Activity embodies concept (measuring angles walking)", "Only free run break subject", "Embodied", "Acrostic first letters"], 3, "Movement with meaning.", "Pedagogy (शিক্ষাশাস্ত্র)", "Learning Styles", 3),
Q("Left brain/right brain learner labels:", ["Error taxonomy", "Only art right disable maths", "Neuromyth", "Only birth month stars"], 3, "Avoid labelling children.", "Pedagogy (शिक्षাশাস্ত्र)", "Learning Styles", 2),
Q("'Slow learner' as fixed identity label danger:", ["Low expectations self-fulfilling (Rosenthal effect)", "Only accurate science tag lifelong", "Label danger", "Proven by NCERT final"], 3, "Say 'needs more time now' (growth).", "Pedagogy (शिक्षাশাস্ত्र)", "Learning Styles", 3),
Q("Best differentiation basis among:", ["Observed readiness in this topic (data), not style sticker", "Only birth month stars", "Vague and unlimited", "Calibration"], 1, "Formative data groups.", "Pedagogy (शिक्षাশাস্ত्र)", "Learning Styles", 3),

// ── Screen Time & Health ──
Q("20-20-20 eye rule:", ["Every 20 min, look 20 feet away for 20 seconds", "Only 20 hr sleep marathon", "20-20-20", "Leave login open helpful next"], 0, "Digital eye strain relief.", "Computer & ICT", "Screen Health", 1),
Q("Blue-light glasses exam claim — better proven habits:", ["~30-60 min move", "Only costly lens must", "Habits", "Fast free best"], 3, "Dry eye from less blinking.", "Computer & ICT", "Screen Health", 3),
Q("Phone at bed harm:", ["Delays sleep (light + scrolling brain alert)", "Only battery life", "Sleep delay", "Official portal"], 3, "Charge outside bedroom trick.", "Computer & ICT", "Screen Health", 2),
Q("Text neck posture fix:", ["Raise screen to eye level, breaks & stretch", "Only new chair brand", "Ergonomics", "Fast free best"], 3, "Students study slouch pain.", "Computer & ICT", "Screen Health", 2),
Q("WHO sedentary warning: break sitting every:", ["~30-60 min move", "Only weekly gym enough all sitting week", "Move hourly", "Only blur image"], 3, "Pomodoro break = health.", "Computer & ICT", "Screen Health", 2),
Q("Gaming addiction signs needing help:", ["Only high score rank proud", "Loss of control, studies/sleep collapse, lies", "Gaming disorder", "Any Telegram PDF forward"], 1, "Family counsellor route.", "Computer & ICT", "Screen Health", 3),
Q("Parental screen control best model:", ["Only spy apps secret war", "Co-use, rules together, no-phone zones (meals, study)", "Together rules", "Only light colour fun"], 1, "Modelling by parents matters.", "Computer & ICT", "Screen Health", 2),

// ── Land Records WB ──
Q("WB land record 'Khatian' shows:", ["Owner, plot (dag), area, classification & rent (Record of Rights)", "Only market price daily", "Khatian", "Buy raw jute at MSP when price crashes"], 3, "Banglarbhumi portal online RoR.", "Economy (অর্থনীতি)", "Land Records WB", 2),
Q("'Dag number' refers to:", ["Plot number in mouza map", "Only bank account rural slang", "Plot dag", "Bargadar rights"], 3, "JL number = jurisdiction list village code.", "Economy (অর্থনীতি)", "Land Records WB", 3),
Q("Mutation (নামজারি) after buying land means:", ["Update record in buyer's name at BL&LRO", "Management", "Mutation", "Patta deed"], 3, "Deed registration + mutation pair.", "Economy (অর্থনীতি)", "Land Records WB", 2),
Q("'Bargadar' recorded sharecropper in khatian note protects:", ["Only importers gain reverse", "Only wage daily labour line", "Bargadar rights", "Warehousing"], 3, "Operation Barga records.", "Economy (অর্থনীতি)", "Land Records WB", 3),
Q("Before buying plot in WB, verify (Banglarbhumi):", ["Illegal", "Only broker word handsome", "Verify records", "Only Delhi ministry wing"], 3, "Check classification (Sali vs Bastu).", "Economy (অর্থনীতি)", "Land Records WB", 3),
Q("Land ceiling in WB (approx for family core 1971 reform):", ["~17-25 acres by irrigation class (standard acre ceiling debates)", "Only 1000 acre zamindari continue", "Only market price daily", "Potato belt"], 3, "Vested land redistributed as patta.", "Economy (অর্থনীতি)", "Land Records WB", 3),
Q("'Patta' distribution gives poor:", ["Government vested land deed for homestead/agriculture", "Only loan paper bank", "Patta deed", "Only broker word handsome"], 3, "'Nijo Griha Nijo Bhumi' housing plots 5 decimals.", "Economy (অর্থনীতি)", "Land Records WB", 3),

// ── Shakti Chattopadhyay ──
Q("'যেতে পারি কিন্তু কেন যাব' কাব্যের কবি:", ["শক্তি চট্টোপাধ্যায়", "জীবনানন্দ নগর-পরবর্তী ভিন্ন স্বর", "স্বীকৃতি", "গীতিকার"], 3, "সাহিত্য অকাদেমি (1983 মরণোত্তর)।", "Bengali (বাংলা)", "Shakti Chattopadhyay", 3),
Q("'অবনী বাড়ি আছো' বিখ্যাত ডাক কোন কবিতায়/কবি?", ["শক্তি চট্টোপাধ্যায় ('দুয়ার এঁটে ঘুমিয়ে গেছে পাড়া' আবহ)", "শুধু সুকুমার ছড়া", "দুর্গা", "আত্মজৈবনিক"], 3, "দুঃসময়ের প্রতীক পঙক্তি।", "Bengali (বাংলা)", "Shakti Chattopadhyay", 3),
Q("শক্তির 'হাংরি' আন্দোলন যোগ:", ["হাংরি জেনারেশন (মলয় রায়চৌধুরী) সঙ্গে প্রাথমিক পর্বে যুক্ত", "শুধু কল্লোল 1920s", "আত্মজীবনী", "অরণ্যের দিনরাত্রি"], 3, "পরে নিজস্ব গীতিময় পথ।", "Bengali (বাংলা)", "Shakti Chattopadhyay", 3),
Q("'মানুষ বড় কাঁদছে' — শক্তির কবিতার মূল সুর:", ["নগর একাকিত্ব, প্রেম ও মৃত্যুবোধ", "শুধু গ্রাম উৎসব", "নগর বোধ", "প্রতিদ্বন্দ্বী"], 3, "'জ্বলন্ত রুমাল' কাব্য আগুন।", "Bengali (বাংলা)", "Shakti Chattopadhyay", 1),
Q("শক্তির অনুবাদে বিশ্বকবিতা ও 'চৈতন্য'? তিনি পেশায়:", ["ক্রীড়া সাংবাদিকতাও করেছেন (ক্রিকেট লেখা)", "শুধু ব্যাংক কেরানি সারাজীবন", "গীতিকার", "শুধু কাকাবাবু খণ্ড"], 3, "আনন্দবাজার ক্রীড়া বিভাগ।", "Bengali (বাংলা)", "Shakti Chattopadhyay", 3),
Q("'সে আসে ধীরে' গীতিকার পরিচিতি লাভ শক্তির:", ["চলচ্চিত্র গান ও আধুনিক গীতি কবিতা সেতু", "শুধু রবীন্দ্র গবেষণা", "গীতিকার", "নদী মানুষ"], 3, "কবিতা-গানের সীমানা ভাঙা।", "Bengali (বাংলা)", "Shakti Chattopadhyay", 3),
Q("শক্তির জন্মস্থান বাহারু (জয়নগর) কোন জেলা-স্মৃতি বহন করে?", ["দক্ষিণ ২৪ পরগণার গ্রাম শৈশব", "শুধু দার্জিলিং চা", "দিয়েগো আলভারেজ (পর্তুগিজ অভিযাত্রী)", "শক্তি চট্টোপাধ্যায়"], 3, "পরে কলকাতা নগর কবি।", "Bengali (বাংলা)", "Shakti Chattopadhyay", 2),

// ── Doordarshan Era ──
Q("'Hum Log' (1984) importance:", ["India's first TV soap (DD, family drama)", "Only news bulletin DD 1959", "Hum Log", "जेएनयू (हिंदी प्रोफेसर, दिल्ली)"], 3, "Baseer/Bhaskar family.", "Hindi / हिन्दी", "दूरदर्शन", 2),
Q("'রামায়ণ' धारावाहिक (1987) निर्देशक:", ["राही मासूम रज़ा", "केवल B.R. महाभारत अलग", "रामानंद सागर", "जेएनयू (हिंदी प्रोफेसर, दिल्ली)"], 3, "रविवार सुबह सड़कें खाली कथा।", "Hindi / हिन्दी", "दूरदर्शन", 1),
Q("दूरदर्शन की शुरुआत भारत में (1959):", ["दिल्ली प्रायोगिक केंद्र (UNESCO सहायता)", "केवल रंगीन 1982 एशियाड", "दिल्ली 1959", "भाषा दर्द"], 3, "1982 रंगीन प्रसारण एशियाड से।", "Hindi / हिन्दी", "दूरदर्शन", 2),
Q("'महाभारत' (1988) के पटकथा संवाद:", ["राही मासूम रज़ा", "केवल वेदव्यास मूल पठन टीवी", "रमेश सिप्पी", "उर्वशी दर्शन"], 3, "B.R. Chopra निर्माता।", "Hindi / हिन्दी", "दूरदर्शन", 2),
Q("'बुनियाद' (1986) विभाजन धारावाहिक निर्देशक:", ["रमेश सिप्पी", "केवल सत्यजीत अतिथि", "फिल्मी गीतों के कार्यक्रम", "2013"], 3, "लाजो जी (अनीता कंवर) यादगार।", "Hindi / हिन्दी", "दूरदर्शन", 3),
Q("प्रसार भारती (1997) ने दूरदर्शन-आकाशवाणी को दिया:", ["स्वायत्त निगम दर्जा (Prasar Bharati Act 1990, लागू 1997)", "केवल निजीकरण बिक्री", "स्वायत्तता", "केवल बाल गीत पोस्टर"], 3, "DD-AIR लोक प्रसारक।", "Hindi / हिन्दी", "दूरदर्शन", 3),
Q("'चित्रहार' व 'रंगोली' कार्यक्रमों की पहचान:", ["फिल्मी गीतों के कार्यक्रम", "केवल कृषि दर्शन किसान", "युग सूर्य", "गुप्त काव्य"], 3, "कृषि दर्शन किसानों हेतु अलग।", "Hindi / हिन्दी", "दूरदर्शन", 1),

// ── Idiom Clinic 2 ──
Q("'Once bitten, twice shy' means:", ["Bad experience makes one cautious", "Only dog fear clinic", "and (both...and)", "for"], 3, "Exam-fail → careful revision moral.", "English", "Idioms", 1),
Q("'The ball is in your court':", ["Your turn to act", "Only tennis coaching", "as...as", "an"], 3, "Decision now yours.", "English", "Idioms", 2),
Q("'Hit the books' for a student:", ["Start studying seriously", "Throw books angry fail", "Rain lover poet", "Very expensive"], 3, "Slang idiom informal.", "English", "Idioms", 1),
Q("'Costs an arm and a leg':", ["Body injury job", "Very expensive", "He says fine picture is order", "Zero article"], 1, "Coaching fees warning use.", "English", "Idioms", 2),
Q("'Under the weather' feeling:", ["Slightly ill", "Rain lover poet", "Ill", "Although"], 3, "Call in sick phrasing.", "English", "Idioms", 1),
Q("'Break the ice' at interview GD:", ["Start conversation, ease tension", "Only fridge repair", "Ease start", "By whom"], 3, "First question does it.", "English", "Idioms", 2),
Q("'Spill the beans':", ["Reveal secret", "Cook dal spill kitchen literal", "Secret out", "In the hospital BrE visitor"], 3, "Result leak idiom use.", "English", "Idioms", 1),
Q("Indian para-athlete Avani Lekhara is associated with which sport?", ["Shooting", "Javelin throw", "Powerlifting", "Blind cricket"], 0, "Avani Lekhara won Paralympic gold in shooting at Tokyo 2020 and Paris 2024.", "General Knowledge", "Para Sports Asia", 2),
Q("According to learning science, which study method has the strongest evidence?", ["Retrieval practice (self-testing)", "Highlighting only", "Re-reading notes repeatedly", "Matching fixed learning styles"], 0, "Testing yourself strengthens memory far more than passive re-reading.", "Pedagogy (शिक्षाशास्त्र)", "Learning Styles", 2),
Q("For children aged 2-5 years, WHO-recommended maximum recreational screen time per day is:", ["1 hour", "3 hours", "5 hours", "No limit needed"], 0, "WHO advises no more than 1 hour of sedentary screen time for ages 2-5.", "Computer & ICT", "Screen Health", 2),
Q("In West Bengal, 'Banglarbhumi' portal is primarily used for:", ["Online land records (khatian and plot information)", "Booking train tickets", "Paying income tax", "School admissions"], 0, "Banglarbhumi provides online Record of Rights and plot details.", "Economy (অর্থনীতি)", "Land Records WB", 2),
Q("শক্তি চট্টোপাধ্যায়ের বিখ্যাত কাব্যগ্রন্থ 'যেতে পারি কিন্তু কেন যাব'-এর মূল সুর কোনটি?", ["জীবন-মৃত্যু ও যাওয়ার অনীহা", "শুধু প্রকৃতির বর্ণনা", "ঐতিহাসিক যুদ্ধকাহিনি", "শিশুতোষ ছড়া"], 0, "যাওয়া অনিবার্য জেনেও থেকে যাওয়ার টানই এই কাব্যের প্রাণ।", "Bengali (বাংলা)", "Shakti Chattopadhyay", 2),
Q("दूरदर्शन पर 'रामायण' धारावाहिक के निर्देशक कौन थे?", ["रामानंद सागर", "बी.आर. चोपड़ा", "रमेश सिप्पी", "गुलज़ार"], 0, "रामानंद सागर निर्देशित रामायण 1987 में अत्यंत लोकप्रिय हुआ।", "Hindi / हिन्दी", "दूरदर्शन", 1),
Q("The idiom 'to bite the bullet' means:", ["To face a difficult situation bravely", "To eat quickly", "To waste money", "To start a fight"], 0, "It means enduring something unpleasant with courage.", "English", "Idioms", 2),
];
