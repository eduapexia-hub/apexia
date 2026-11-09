// Batch 201 (Step 228) GRAND REVISION 11 + PWA-equal v6: all-subject grand packs, WB total, phone-first PWA promise.
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch200Questions: BankQ[] = [
Q("G11: A train at 20 m/s in km/h is:", ["72 km/h", "20 km/h", "36 km/h", "200 km/h"], 0, "m/s × 18/5 = km/h; 20 × 3.6 = 72.", "Maths", "G11 Ms To Kmh 72 A201", 1),
Q("G11: Profit % is always calculated on:", ["Cost Price", "Selling Price", "Marked Price", "Discount"], 0, "Profit/loss % base is CP unless stated.", "Maths", "G11 Profit Percent On CP A201", 1),
Q("G11: Ram is brother of Shyam. Shyam is son of Mohan. Ram is Mohan's:", ["Son", "Father", "Nephew", "Uncle"], 0, "Brother of Mohan's son is also his son.", "Reasoning (বুদ্ধিমত্তা)", "G11 Brother Of Son Is Son A201", 1),
Q("G11: Facing centre in a circle, the person to your left is seated:", ["Clockwise from you (from above)", "Opposite you", "Outside circle", "Same seat"], 0, "Facing centre: left = clockwise viewed from above.", "Reasoning (বুদ্ধিমত্তা)", "G11 Circle Left Clockwise A201", 2),
Q("G11: 'He said that he was ill' — direct speech:", ["He said, 'I am ill.'", "He says I ill", "He said, 'He is ill'", "He told ill"], 0, "Was → am, he → I in direct.", "English", "G11 Narration He Was Ill Direct A201", 1),
Q("G11: Passive of 'Open the door':", ["Let the door be opened", "Door opens you", "You opened door be", "The door is open you"], 0, "Imperative passive: Let + object + be + V3.", "English", "G11 Imperative Passive Let Door A201", 2),
Q("G11: Uttar & Dakshin Dinajpur together remind us WB districts were:", ["Split from West Dinajpur (1992)", "Always two since 1947", "Part of Assam", "Created in 2017"], 0, "West Dinajpur split into Uttar/Dakshin in 1992.", "West Bengal (পশ্চিমবঙ্গ)", "G11 Dinajpur Split 1992 A201", 1),
Q("G11: Raiganj–Balurghat–Cooch Behar belt is in which WB region?", ["North Bengal", "Jangalmahal", "Sundarbans", "Darjeeling hills only"], 0, "These are North Bengal plains districts.", "West Bengal (পশ্চিমবঙ্গ)", "G11 North Bengal Plains Belt A201", 1),
Q("G11: Akbar–Sher Shah–Pratap teach us 16th century India was shaped by:", ["Empire building, reforms & Rajput resistance", "British rule", "Only religious wars", "Democracy"], 0, "Mughal expansion, Sur reforms, Rajput resistance coexist.", "History (ভারতের ইতিহাস)", "G11 Sixteenth Century Trio A201", 2),
Q("G11: The Zabt system measured land & fixed revenue on:", ["Average produce & prices (Dahsala)", " King's dream", "One year's guess", "Temple donations"], 0, "Dahsala used 10-year averages.", "History (ভারতের ইতihাস)", "G11 Dahsala Average Revenue A201", 2),
Q("G11: Articles 19 (freedoms) + IV (DPSP) + 73rd (Panchayat) together show Constitution is:", ["Rights + welfare goals + village democracy", "Only court rules", "Only Delhi power", "A British copy"], 0, "Constitution balances rights, welfare & local rule.", "Polity (সংবিধান)", "G11 Rights DPSP Panchayat Trio A201", 2),
Q("G11: Gram Sabha + Panchayat election every 5 years is by:", ["State Election Commission", "ECI Delhi only", "District Magistrate alone", "Sarpanch himself"], 0, "State EC conducts Panchayat polls.", "Polity (সংবিধান)", "G11 Panchayat Polls State EC A201", 2),
Q("G11: Stomata + photosynthesis + vitamins tell plant & human bodies both need:", ["Right gas, light & nutrients balance", "Only medicines", "Only water", "No sunlight"], 0, "Living bodies thrive on balanced inputs.", "Science (বিজ্ঞান)", "G11 Gas Light Nutrients Balance A201", 1),
Q("G11: Deficiency diseases are prevented best by:", ["Balanced diet", "More antibiotics daily", "Skipping meals", "Only supplements forever"], 0, "Varied balanced food prevents deficiencies.", "Science (বিজ্ঞান)", "G11 Balanced Diet Prevents Deficiency A201", 1),
Q("G11: Olympics + UN + WHO remind: the world connects through:", ["Sport, peace & health bodies", "Only wars", "Only trade", "One language"], 0, "Global institutions link nations peacefully.", "General Knowledge", "G11 Olympics UN WHO World Link A201", 1),
Q("G11: UNESCO heritage tag for a WB site means:", ["World recognises & protects its value", "Site becomes foreign land", "Entry becomes free forever sure", "State loses ownership"], 0, "Heritage listing = global value + protection duty.", "General Knowledge", "G11 UNESCO Heritage Meaning A201", 1),
Q("G11: RTE 25% + dyslexia support + Bloom teaching together mean school must:", ["Include every child & teach at right level", "Select only toppers", "Punish slow readers", "Teach only for exams"], 0, "Inclusion + level-wise teaching is modern pedagogy.", "Pedagogy (शिक्षাশাস্ত्र)", "G11 Include Every Child Right Level A201", 2),
Q("G11: A teacher asks 'create a poster' — Bloom level:", ["Create", "Remember", "Understand only", "Apply formula only"], 0, "Making something new = Create.", "Pedagogy (शिक्षাশাস্ত्र)", "G11 Bloom Poster Create A201", 1),
Q("G11: PWA v6 promise — Apexia app on your home screen updates:", ["Automatically with every new step, equal to website", "Never, reinstall each time by paying", "Only on laptops", "Only in Kolkata"], 0, "PWA parity: installed app refreshes to v6 content like the site.", "Computer & ICT", "G11 PWA v6 Equal Update Promise A201", 2),
Q("G11: Email CC + strong password + fraud-SMS caution = the golden trio of:", ["Safe digital life", "Fast typing", "Free internet", "Online shopping"], 0, "These three habits protect every aspirant online.", "Computer & ICT", "G11 Safe Digital Golden Trio A201", 1),
Q("G11: RBI (notes/repo) + SEBI (shares) + NABARD (farms) together cover:", ["Money, markets & rural credit of India", "Only Delhi banks", "Only foreign trade", "School finance"], 0, "Three regulators/bodies, three financial worlds.", "Economy (অর্থনীতি)", "G11 RBI SEBI NABARD Trio A201", 2),
Q("G11: MSME + Udyam tell a WB youth: a small business can:", ["Register, get credit & grow legally", "Never get bank help", "Avoid all records", "Only run from big cities"], 0, "Udyam opens schemes & easier loans for small units.", "Economy (অর্থনীতি)", "G11 MSME Udyam Youth Business A201", 1),
Q("G11: বনফুলের ছোটগল্প, সত্যেন্দ্রের ছন্দ, সুনীলের নীরা—বাংলা সাহিত্যের এই তিন রঙ মনে রাখার সেরা উপায়:", ["লেখক-সৃষ্টি জোড়া কার্ড রোজ পড়া", "শুধু বড় বই মুখস্থ", "শুধু কবিতা ছাড়া গল্প বাদ", "শুধু পরীক্ষার আগের রাত"], 0, "লেখক-কাজের জোড়া মনে রাখলেই সাহিত্যের ইতিহাস সহজ।", "Bengali (বাংলা)", "G11 Bengali Tin Rong Lekhak Jora A201", 2),
Q("G11: কাকাবাবু কার সৃষ্টি মনে রাখবে (ফেলুদার সঙ্গে গুলিয়ে নয়)?", ["সুনীল গঙ্গোপাধ্যায়", "সত্যজিৎ রায়", "শরদিন্দু বন্দ্যোপাধ্যায়", "নারায়ণ গঙ্গোপাধ্যায়"], 0, "কাকাবাবু = সুনীল; ফেলুদা = সত্যজিৎ।", "Bengali (বাংলা)", "G11 Kakababu Feluda Alada Mone A201", 1),
Q("G11: प्रेमचंद (गोदान), निराला (शक्तिपूजा), महादेवी (यामा)—तीनों को जोड़ने वाली डोर:", ["हिंदी साहित्य की आत्मा: किसान, वीरता, करुणा", "केवल फिल्मी गीत", "केवल राजदरबार", "केवल विदेश यात्रा"], 0, "तीन स्वर—गाँव, शक्ति और करुणा—हिंदी की पहचान हैं।", "Hindi / हिन्दी", "G11 Premchand Nirala Mahadevi Dor A201", 2),
Q("G11: छायावाद के चार स्तंभ याद करने का सूत्र (प्र-पं-नि-म):", ["प्रसाद, पंत, निराला, महादेवी", "प्रेमचंद, पंत, नागार्जुन, मुक्तिबोध", "प्रसाद, प्रेमचंद, निराला, मैथिलीशरण", "पंत, प्रसाद, पांडेय, महादेवी"], 0, "प्र-पं-नि-म = छायावाद के चार स्तंभ।", "Hindi / हिन्दी", "G11 Chhayavad Char Stambh Sutra A201", 1),
Q("G11R: 36 km/h in m/s:", ["10 m/s", "36 m/s", "3.6 m/s", "100 m/s"], 0, "36 × 5/18 = 10 m/s.", "Maths", "G11R 36 Kmh 10 Ms A201", 1),

Q("G11R: Loss % is calculated on:", ["Cost Price", "Marked Price", "Selling Price always", "Discount amount"], 0, "Loss % base is CP.", "Maths", "G11R Loss Percent CP Base A201", 1),

Q("G11R: Discount 25% on ₹800 gives SP:", ["₹600", "₹200 discount amount price confusion", "₹775", "₹1000"], 0, "800 − 200 = ₹600.", "Maths", "G11R Discount 800 SP 600 A201", 1),

Q("G11R: Mother's brother's daughter is your:", ["Cousin (maternal)", "Sister sure", "Aunt", "Niece"], 0, "Uncle's daughter = cousin.", "Reasoning (বুদ্ধিমত্তা)", "G11R Mama Daughter Cousin A201", 1),

Q("G11R: In row, 'between' in linear seating means:", ["Immediate neighbours on both sides (usually)", "Opposite ends", "Same position", "Outside row"], 0, "Seating puzzles treat between as neighbours unless clues say gap.", "Reasoning (বুদ্ধিমত্তা)", "G11R Row Between Neighbours A201", 1),

Q("G11R: Opposite in 10-person circle is how many steps?", ["5 steps", "2 steps", "10 steps", "No opposite in circles in any puzzle"], 0, "Half of 10 = 5 steps away.", "Reasoning (বুদ্ধিমত্তা)", "G11R Circle 10 Opposite 5 A201", 1),

Q("G11R: 'Let the work be finished' is passive of:", ["Finish the work (imperative)", "Work finished yesterday report", "You finish work daily habit", "The work is fine"], 0, "Let + be + V3 for imperative passive.", "English", "G11R Let Work Be Finished A201", 2),

Q("G11R: 'He asked me where I lived' direct:", ["He said to me, 'Where do you live?'", "He asked where live I", "He said where I live now", "He told where lived"], 0, "Wh-question direct restores do you live.", "English", "G11R Where Do You Live Direct A201", 2),

Q("G11R: Synonym pair 'Happy — Joyful', antonym pair is:", ["Happy — Sad", "Happy — Glad synonym", "Joyful — Merry synonym", "Sad — Sorrow synonym"], 0, "Happy's opposite is sad.", "English", "G11R Happy Sad Antonym A201", 1),

Q("G11R: West Dinajpur split year both Dinajpurs remember:", ["1992", "1972 Bangladesh war year", "2002", "2012"], 0, "Uttar/Dakshin Dinajpur formed 1992.", "West Bengal (পশ্চিমবঙ্গ)", "G11R Dinajpur Split Year Revision A201", 1),

Q("G11R: North Bengal districts in WBPSC maps cluster includes:", ["Darjeeling, Jalpaiguri, Cooch Behar, Dinajpurs, Malda side", "Only Purulia Bankura", "Only Kolkata Hooghly", "Sundarbans only"], 0, "North Bengal is the northern district cluster.", "West Bengal (পশ্চিমবঙ্গ)", "G11R North Bengal Cluster Districts A201", 1),

Q("G11R: Atrai, Kulik, Hooghly — WB rivers teach:", ["District sits on river banks (Balurghat-Atrai, Raiganj-Kulik)", "All rivers from WB soil only", "No town on rivers", "Only Ganga matters"], 0, "Towns grow on river banks; recall pairs.", "West Bengal (পশ্চিমবঙ্গ)", "G11R River Town Pairs WB A201", 2),

Q("G11R: Sher Shah's rupiya is ancestor of today's:", ["Rupee", "Dollar note", "Paisa only coin name origin Greek", "Taka word only"], 0, "Modern rupee traces to Sher Shah's rupiya.", "History (ভারতের ইতihাস)", "G11R Rupiya Rupee Ancestor A201", 1),

Q("G11R: Akbar's Fatehpur Sikri + Ibadat Khana + Din-i-Ilahi show his court was:", ["Experimenting with tolerance & ideas", "Closed to all debate", "Only war camp", "Democratic parliament"], 0, "Sulh-i-kul spirit marked Akbar's rule.", "History (ভারতের ইতihাস)", "G11R Akbar Sulh I Kul Tolerance A201", 2),

Q("G11R: Pratap (resistance) + Akbar (alliance) together teach Rajput-Mughal relation was:", ["Mixed: alliance by many, resistance by Mewar", "Only friendship all", "Only war all states daily same", "No relation"], 0, "History is mixed, not one-colour—exams test this nuance.", "History (ভারতের ইতihাস)", "G11R Rajput Mughal Mixed Relation A201", 2),

Q("G11R: Part IV DPSP + Part III rights: courts enforce mainly:", ["Part III rights (DPSP guides policy)", "DPSP as FIR case directly", "Both never read", "Only DPSP over rights always"], 0, "FR enforceable; DPSP guides governance.", "Polity (সংবিধান)", "G11R Part III Enforce DPSP Guide A201", 2),

Q("G11R: 73rd + 74th both passed in year:", ["1992", "1950", "2002 education", "2017 GST"], 0, "Local self-government amendments, 1992.", "Polity (সংবিধান)", "G11R 73 74 Year 1992 A201", 1),

Q("G11R: Women's reservation in Panchayats minimum (Constitution):", ["One-third seats", "Half in all states originally centre rule verbatim", "10%", "No provision myth"], 0, "73rd mandates not less than 1/3 for women.", "Polity (সংবিধান)", "G11R Panchayat Women One Third A201", 1),

Q("G11R: Photosynthesis + respiration are opposite in gas exchange mainly:", ["One releases O2, other uses O2 (school level)", "Both release CO2 only", "Both need darkness", "No link"], 0, "Plant-animal gas balance is a favourite pair.", "Science (বিজ্ঞান)", "G11R Photosynthesis Respiration Pair A201", 1),

Q("G11R: Vitamin chart (A-night, C-scurvy, D-rickets, iodine-goitre) is:", ["One-table revision gold for WB exams", "Never asked myth", "Only for doctors", "Only in English medium"], 0, "Deficiency table repeats in every WB exam.", "Science (বিজ্ঞান)", "G11R Deficiency Chart Gold Table A201", 1),

Q("G11R: Mosquito diseases pair:", ["Malaria (Anopheles) + Dengue (Aedes)", "Both by housefly", "Both by water drinking only", "Both deficiency"], 0, "Vector pairs are GK favourites.", "Science (বিজ্ঞান)", "G11R Malaria Dengue Mosquito Pair A201", 1),

Q("G11R: UN family (UNICEF children, WHO health, UNESCO culture, UNHCR refugees) recall by:", ["Work-word matching", "HQ city only rote", "Flag colours", "Year only"], 0, "Match agency to its work-word first.", "General Knowledge", "G11R UN Agency Work Match A201", 1),

Q("G11R: Olympic five rings + motto + 4-year cycle is GK's:", ["Evergreen sports cluster", "One-time 2024 only fact", "Only cricket boards ask", "Only for athletes"], 0, "Olympics cluster repeats across exams.", "General Knowledge", "G11R Olympics Evergreen Cluster A201", 1),

Q("G11R: UNESCO sites in WB (Sundarbans, Darjeeling Railway, Santiniketan, Bishnupur watch) teach:", ["WB heritage is world-class (verify current list)", "Only Kolkata sites matter", "Tags never change static forever blind", "Heritage means no tourism"], 0, "Heritage list grows; verify current status.", "General Knowledge", "G11R WB UNESCO Heritage Verify A201", 2),

Q("G11R: Bloom verbs (define, explain, solve, judge, create) tell question's:", ["Thinking level demanded", "Marks always same", "Chapter number", "Language only"], 0, "Verb reveals Bloom level instantly.", "Pedagogy (शिक्षাশাস্ত्र)", "G11R Bloom Verb Level Instant A201", 1),

Q("G11R: Dyslexia (reading), dyscalculia (maths), ADHD (attention) — teacher's first duty:", ["Identify support need, never label/shame child", "Announce disease in assembly", "Remove from class", "Blame parents in front"], 0, "Support first; dignity always.", "Pedagogy (शिक्षাশাস্ত्र)", "G11R Identify Support Never Shame A201", 2),

Q("G11R: RTE + inclusion + CCE together build school where:", ["Every child stays, learns & is assessed fairly", "Only toppers stay", "Exams alone decide worth", "Disabled children wait"], 0, "This trio is TET/SLST pedagogy backbone.", "Pedagogy (शिक्षाशাস্ত्र)", "G11R RTE Inclusion CCE Backbone A201", 2),

Q("G11R: Apexia PWA on student phone helps revision because:", ["Visited lessons open fast, even with weak network", "It needs costly laptop", "It works only with 5G metro", "It deletes website need for teachers only"], 0, "PWA = app-like, light & offline-visited pages.", "Computer & ICT", "G11R PWA Weak Network Revision A201", 1),

Q("G11R: Word trio (Ctrl+B bold, Ctrl+S save, Ctrl+Z undo) is:", ["Teacher's daily computer survival kit", "Only for engineers", "Outdated in phone era totally no exam", "Gaming keys"], 0, "These shortcuts appear in every ICT paper.", "Computer & ICT", "G11R Word Shortcut Survival Kit A201", 1),

Q("G11R: OTP rule + https lock + official-number verify protects your:", ["Money, marks data & Apexia account all", "Only game coins", "Only photos", "Only rich people need safety myth"], 0, "Digital safety is for every aspirant family.", "Computer & ICT", "G11R Digital Safety Every Family A201", 1),

Q("G11R: RBI repo up usually aims to:", ["Make loans costlier to fight inflation", "Make money free forever", "Help share prices only", "Stop all farming loans"], 0, "Costlier credit cools price rise.", "Economy (অর্থনীতি)", "G11R Repo Up Fight Inflation A201", 2),

Q("G11R: GST + Jan Dhan + MUDRA + Udyam together push India towards:", ["Formal, banked & small-business economy", "Cash-black only economy", "Only big corporates", "No tax nation"], 0, "Inclusion + formalisation is the theme.", "Economy (অর্থনীতি)", "G11R GST Jandhan Mudra Formal A201", 2),

Q("G11R: Sensex (BSE) & Nifty (NSE) are:", ["Share market temperature meters", "Bank interest rates", "Crop prices MSP", "Train numbers"], 0, "Indices show market mood, not one shop's price.", "Economy (অর্থনীতি)", "G11R Sensex Nifty Market Meters A201", 1),

Q("G11R: বনফুল (ব্যঙ্গ গল্প), সত্যেন্দ্রনাথ (ছন্দ), সুনীল (নীরা/কাকাবাবু)—তিন যুগের তিন স্বাদ:", ["গল্প-ছন্দ-আধুনিক কবিতা একসাথে পড়লে বাংলা পূর্ণ", "শুধু একজনের বই যথেষ্ট পরীক্ষায়", "কেবল উপন্যাস পড়া", "শুধু রবীন্দ্র পরবর্তী কেউ নয় মিথ"], 0, "তিনজন মিলে আধুনিক বাংলার বড় ছবি।", "Bengali (বাংলা)", "G11R Bonoful Satyen Sunil Tin Swad A201", 2),

Q("G11R: লেখক-সৃষ্টি ভুল জোড়া শয়তানি অপশনে থাকে—যেমন কাকাবাবুকে সত্যজিতের বলা:", ["এমন ফাঁদ চেনা মানেই সাহিত্যে পাস", "সব গোয়েন্দা একজনের", "নাম মুখস্থ বৃথা", "শুধু ছবি দেখা"], 0, "WBPSC সাহিত্যে ভুল-জোড়া ফাঁদ বিখ্যাত।", "Bengali (বাংলা)", "G11R Bhul Jora Fand Sahitya A201", 2),

Q("G11R: 'ছন্দের যাদুকর' উপাধি শুনলেই মনে আসবে:", ["সত্যেন্দ্রনাথ দত্ত", "মাইকেল মধুসূদন অমিত্রাক্ষর trap", "কাজী নজরুল বিদ্রোহী trap", "জসীমউদ্দীন পল্লি trap"], 0, "উপাধি-কবি জোড়া সাহিত্যের সোনার চাবি।", "Bengali (বাংলা)", "G11R Upadhi Kabi Jora Sonar Chabi A201", 1),

Q("G11R: प्रेमचंद का होरी, निराला की पत्थर तोड़ती, महादेवी की बदली—तीनों चित्र:", ["आम आदमी के दुख की तीन अमर तस्वीरें", "राजमहल की शान", "विदेशी यात्रा", "केवल बचपन खेल"], 0, "हिंदी साहित्य जनता के दुख से महान बना।", "Hindi / हिन्दी", "G11R Hori Patthar Badli Aam Dukh A201", 2),

Q("G11R: छायावाद (प्रसाद-पंत-निराला-महादेवी) की पहचान भाव:", ["प्रकृति, प्रेम, वेदना व कल्पना", "केवल युद्ध घोषणा", "केवल राजनीति नारा", "केवल हास्य"], 0, "छायावाद भाव-कल्पना का युग है।", "Hindi / हिन्दी", "G11R Chhayavad Prakriti Prem Vedna A201", 1),

Q("G11R: 'आधुनिक मीरा' (महादेवी) + 'निराला' (सूर्यकांत) नाम-उपाधि जोड़े:", ["परीक्षा में साहित्य के सबसे आसान अंक", "कभी नहीं पूछे जाते मिथक", "केवल शोध छात्रों के लिए", "केवल हिंदी वालों को ही नहीं WB में भी आते"], 0, "नाम-उपाधि-कृति त्रिकोण याद रखो।", "Hindi / हिन्दी", "G11R Naam Upadhi Kriti Trikon A201", 1),

Q("G11F: Exam hall maths mantra—units first (m/s vs km/h) saves:", ["Silly conversion losses", "No marks effect myth", "Only topper errors", "Time waste checking habit bad"], 0, "Half of train errors are unit errors.", "Maths", "G11F Units First Train Mantra A201f", 1),

Q("G11F: Blood relation puzzles solve fastest by:", ["Drawing a quick family tree", "Guessing from names", "Reading options first only", "Skipping all"], 0, "A 10-second tree kills confusion.", "Reasoning (বুদ্ধিমত্তা)", "G11F Family Tree Drawing Fast A201f", 1),

Q("G11F: Voice change golden rule: tense never changes, only:", ["Subject-object swap + be + V3 form", "Meaning changes", "Verb becomes noun", "Time words change"], 0, "Keep tense; rebuild with be+V3.", "English", "G11F Voice Tense Never Changes A201f", 2),

Q("G11F: WB district revision trick—HQ + river + one fame =:", ["Three-point district card, never forgotten", "Only HQ rote", "Only map colour", "Only population rank"], 0, "HQ-river-fame cards crack WB GK.", "West Bengal (পশ্চিমবঙ্গ)", "G11F District Card HQ River Fame A201f", 1),

Q("G11F: 1526-1556-1576 (Panipat I, II, Haldighati) chain teaches:", ["Babur→Akbar→Pratap thirty-year story", "Random dates rote", "British entry", "Only battles no kings"], 0, "Three dates, one Mughal story arc.", "History (ভারতের ইতihাস)", "G11F 1526 1556 1576 Chain A201f", 2),

Q("G11F: Constitution revision: match article to family (19 rights, 40 panchayat, 44 UCC, 51 peace):", ["Family-group articles stick in memory", "Number-by-number rote only", "Articles never asked myth", "Only Preamble suffices"], 0, "Grouped articles beat blind rote.", "Polity (সংবিধান)", "G11F Article Family Grouping A201f", 1),

Q("G11F: Science one-table (vitamins, gases, mosquitoes) night-before revision:", ["Tables beat paragraphs for science GK", "Only long notes work", "Tables are cheating myth", "Only diagrams matter"], 0, "Make tables; exams ask from tables.", "Science (বিজ্ঞান)", "G11F Science Tables Beat Paragraphs A201f", 1),

Q("G11F: GK agency matching (UNICEF=child) strategy in options:", ["Eliminate by work-word first", "Pick longest option", "Pick foreign city first", "Skip all agency Qs"], 0, "Work-word elimination is fastest GK skill.", "General Knowledge", "G11F GK Work Word Elimination A201f", 1),

Q("G11F: TET pedagogy option rule: choose the option that:", ["Helps the child learn with dignity", "Punishes fastest", "Looks most technical English", "Removes weak child"], 0, "Child-centred kind option is usually right.", "Pedagogy (शिक्षাশাস্ত्र)", "G11F Child Dignity Option Rule A201f", 1),

Q("G11F: Weak network study rule—download/open key Apexia pages on Wi-Fi, then:", ["Revise them offline anytime", "They vanish if net drops", "Only games open offline", "Print everything costly"], 0, "Visited/precached pages open offline in PWA.", "Computer & ICT", "G11F Open On Wifi Revise Offline A201f", 1),

Q("G11F: Economy GK: regulator matching (RBI-bank, SEBI-share, NABARD-farm) is:", ["Three-line permanent score", "Only for CA students", "Changes daily myth", "Only Hindi papers"], 0, "Regulator triad repeats in all exams.", "Economy (অর্থনীতি)", "G11F Regulator Triad Permanent A201f", 1),

Q("G11F: বাংলা সাহিত্য রিভিশন: উপাধি (যাদুকর/বিদ্রোহী/রূপসী) শুনে কবি:", ["উপাধি-কবি ঝটপট মেলানোই নম্বর", "উপাধি কখনো আসে না", "শুধু জন্মস্থান", "শুধু কাব্যের নাম দীর্ঘ তালিকা"], 0, "উপাধি মেলালেই অর্ধেক সাহিত্য শেষ।", "Bengali (বাংলা)", "G11F Upadhi Kabi Jhatpat Melao A201f", 1),

Q("G11F: हिंदी साहित्य में कवि-कृति जोड़ी कार्ड (गोदान-प्रेमचंद) रोज़ पाँच:", ["तीन महीने में साहित्य का पूरा नक्शा", "केवल एक हफ्ता क्रैम", "केवल व्याकरण", "केवल फिल्मी गाने"], 0, "रोज़ पाँच जोड़े = साहित्य सरल।", "Hindi / हिन्दी", "G11F Kavi Kriti Roz Panch Naksha A201f", 1),

Q("G11X1: 45 km/h = ___ m/s:", ["12.5 m/s", "45 m/s", "4.5 m/s", "125 m/s"], 0, "45 × 5/18 = 12.5 m/s.", "Maths", "G11X 45 Kmh 125 Ms A201x", 1),

Q("G11X2: Father's father is:", ["Paternal grandfather", "Maternal uncle", "Father-in-law fixed", "Elder brother"], 0, "Father's father = dadaji.", "Reasoning (বুদ্ধিমত্তা)", "G11X Fathers Father Grandfather A201x", 1),

Q("G11X3: Passive of 'She has written a poem':", ["A poem has been written by her", "A poem is write her", "Poem has wrote she", "She has been written poem"], 0, "Has been + V3 for present perfect passive.", "English", "G11X Has Written Poem Passive A201x", 2),

Q("G11X4: The northernmost district HQ side of WB plains Dinajpur touches:", ["Bangladesh & Bihar neighbourhood", "Sea coast", "Odisha", "Sikkim peak town"], 0, "Dinajpurs sit between Bihar & Bangladesh.", "West Bengal (পশ্চিমবঙ্গ)", "G11X Dinajpur Bihar Bangladesh Side A201x", 1),

Q("G11X5: Humayun regained Delhi in year (after Sher Shah era):", ["1555", "1540 exile start", "1556 his death year confusion next Akbar", "1572"], 0, "Humayun returned 1555, died 1556.", "History (ভারতের ইতihাস)", "G11X Humayun Regained 1555 A201x", 2),

Q("G11X6: Article 21A free education age group:", ["6–14 years", "0–6 only", "14–18 only", "6–18 in original text trap 86th wording"], 0, "21A covers 6–14 like RTE.", "Polity (সংবিধান)", "G11X 21A Age 6 14 A201x", 1),

Q("G11X7: Beri-beri + scurvy + rickets vitamin order:", ["B1, C, D", "A, B, C only rote", "D, C, B reverse trap", "K, A, D"], 0, "Beri-beri B1, scurvy C, rickets D.", "Science (বিজ্ঞান)", "G11X Beri Scurvy Rickets B1 C D A201x", 1),

Q("G11X8: Santiniketan UNESCO World Heritage listing year:", ["2023", "1999 train", "1987 Sundarbans", "2010"], 0, "Tagore's Santiniketan listed in 2023.", "General Knowledge", "G11X Santiniketan UNESCO 2023 A201x", 1),

Q("G11X9: Formative feedback should be:", ["Quick, specific & kind so child improves", "Only marks no comment", "Public comparison", "After year ends"], 0, "Good feedback guides next step.", "Pedagogy (शिक्षাশাস্ত्र)", "G11X Feedback Quick Specific Kind A201x", 1),

Q("G11X10: Keeping Apexia installed & updated is like:", ["Carrying a free library in your pocket", "Needing a computer lab", "Paying monthly surely premium on myth", "Only English medium tool"], 0, "PWA puts revision in every pocket free.", "Computer & ICT", "G11X PWA Free Library Pocket A201x", 1),

Q("G11X11: When RBI cuts repo rate, home loans usually become:", ["Cheaper (EMIs may fall)", "Costlier sure", "Banned", "Fixed by SEBI"], 0, "Cheaper bank borrowing can lower loan rates.", "Economy (অর্থনীতি)", "G11X Repo Cut Loans Cheaper A201x", 1),

Q("G11X12: 'বিদ্রোহী' কবিতা শুনলে কবি (উপাধি মেলাও ফাঁদে নয়):", ["কাজী নজরুল ইসলাম", "সত্যেন্দ্রনাথ ছন্দ trap", "জীবনানন্দ রূপসী trap", "সুনীল নীরা trap"], 0, "বিদ্রোহী মানেই নজরুল।", "Bengali (বাংলা)", "G11X Bidrohi Nazrul Upadhi A201x", 1),

Q("G11X13: 'गोदान के होरी' को देखते ही लेखक:", ["प्रेमचंद", "निराला कवि trap उपन्यास भी लिखे", "महादेवी गद्य trap", "प्रसाद कामायनी trap"], 0, "होरी = प्रेमचंद का किसान नायक।", "Hindi / हिन्दी", "G11X Godan Hori Premchand A201x", 1),

Q("G11Y1: CP ₹500 profit 10% SP:", ["₹550", "₹510", "₹450", "₹50 price"], 0, "550 = 500 + 50 profit.", "Maths", "G11Y CP500 Profit SP550 A201y", 1),

Q("G11Y2: Your mother's daughter (not you) is your:", ["Sister", "Aunt", "Cousin", "Niece"], 0, "Mother's other daughter = sister.", "Reasoning (বুদ্ধিমত্তা)", "G11Y Mother Daughter Sister A201y", 1),

Q("G11Y3: 'Do not insult the poor' passive:", ["Let the poor not be insulted", "Poor not insult you do", "The poor is not insult", "Insult not poor be"], 0, "Negative imperative passive with let.", "English", "G11Y Dont Insult Poor Passive A201y", 2),

Q("G11Y4: Raiganj (Kulik) + Balurghat (Atrai) HQ-river pair set belongs to:", ["Uttar & Dakshin Dinajpur respectively", "Both Malda", "Both Cooch", "Both Siliguri"], 0, "Dinajpur twin HQ-river cards.", "West Bengal (পশ্চিমবঙ্গ)", "G11Y Raiganj Balurghat River Pair A201y", 1),

Q("G11Y5: Babur founder of Mughal rule in India came from:", ["Central Asia (Fergana/Kabul side)", "Persia capital throne direct", "Arabia", "Turkey Sultan employee"], 0, "Babur was a Timurid from Central Asia.", "History (ভারতের ইতihাস)", "G11Y Babur Central Asia Fergana A201y", 1),

Q("G11Y6: Right against exploitation (child labour) Articles:", ["23–24", "19 freedoms", "25 religion", "29 culture"], 0, "Art 23 bans trafficking/forced labour; 24 child labour.", "Polity (সংবিধান)", "G11Y Articles 23 24 Exploitation A201y", 1),

Q("G11Y7: Dengue platelets fall—hospital sign danger, but prevention is:", ["Stop mosquito breeding in stored water", "More sweets", "Only antibiotics self", "Ignore fever weeks"], 0, "Clean stored water weekly breaks Aedes breeding.", "Science (বিজ্ঞান)", "G11Y Dengue Prevent Stored Water A201y", 1),

Q("G11Y8: First Indian woman Olympic medalist (2000 weightlifting):", ["Karnam Malleswari", "P.T. Usha 1984 near miss", "Mary Kom 2012", "Sindhu 2016"], 0, "Malleswari won bronze at Sydney 2000.", "General Knowledge", "G11Y Karnam First Woman Medal A201y", 2),

Q("G11Y9: Multigrade village class one teacher many classes best uses:", ["Peer learning & group tasks", "Teach only Class 5 ignore rest", "No group work ever", "Only homework"], 0, "Groups & peer help run multigrade classes.", "Pedagogy (शिक्षাশাস্ত्र)", "G11Y Multigrade Peer Group Tasks A201y", 2),

Q("G11Y10: A student forgets Apexia password—safest step:", ["Use official reset/OTP on own number, never share OTP", "Tell friend OTP to reset for him", "Write password on book cover", "Create fake account with other's number"], 0, "Reset yourself; OTP stays secret.", "Computer & ICT", "G11Y Password Reset OTP Secret A201y", 1),

Q("G11Y11: MSP (Minimum Support Price) is announced for:", ["Farm crops so farmers get assured floor price", "Shares Sensex", "Petrol daily", "School fees"], 0, "MSP protects farmers on key crops.", "Economy (অর্থনীতি)", "G11Y MSP Farm Crops Floor Price A201y", 1),

Q("G11Y12: রবীন্দ্রনাথের 'সোনার তরী' ও সুনীলের কবিতা এক নয়—যুগ মেলানো শেখায়:", ["প্রজন্মভেদে কবিতার স্বাদ বদলায়", "সব কবিতা একজনের", "শুধু নাম বড় হলেই", "কেবল ছন্দ"], 0, "যুগ বুঝলেই কবি-কাব্য জোড়া সহজ।", "Bengali (বাংলা)", "G11Y Jug Bhede Kabita Swad A201y", 2),

Q("G11Y13: कामायनी के रचयिता (छायावाद महाकाव्य):", ["जयशंकर प्रसाद", "निराला शक्तिपूजा trap लंबी कविता", "पंत ग्राम्या trap", "महादेवी यामा trap"], 0, "कामायनी प्रसाद का महाकाव्य है।", "Hindi / हिन्दी", "G11Y Kamayani Jaishankar Prasad A201y", 1),

];
