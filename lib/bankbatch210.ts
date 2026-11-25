// Batch 211 (Step 238): average speed, strong-weak arguments, articles clinic, Sundarban-Sagar, Bhakti-Sufi, PM Council, refraction, Nobel Indians, Pavlov, search-email, GNP per capita, Ashapurna, Maithili Sharan Gupt.
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch210Questions: BankQ[] = [
Q("A car goes 60 km at 30 km/h & returns 60 km at 60 km/h. Average speed:", ["40 km/h", "45 simple mean trap harmonic needed equal distance", "50 km/h", "90 total"], 0, "Equal distance: harmonic mean = 40.", "Maths", "Avg Speed Equal Distance 40 A211", 2),
Q("Walk 3 km/h for 2h then 6 km total distance is:", ["6 km in second? stem: first leg distance 3×2=6 km", "9 km speeds add", "12 km", "1.5 km"], 0, "Distance = speed × time = 6 km.", "Maths", "Walk 3Kmh 2h Distance 6 A211", 1),
Q("Argument: 'Ban plastic bags.' I: They choke drains & cattle. II: Shopkeepers like free bags profit.", ["Only I strong", "Only II strong (weak selfish)", "Both equally strong", "None relevant"], 0, "Harm argument is strong; convenience is weak.", "Reasoning (বুদ্ধিমত্তা)", "Argument Plastic Only I Strong A211", 2),
Q("Argument: 'Free laptops for all Class 1 children.' I: Tiny kids need play, not screens. II: Companies will earn crores.", ["I strong, II weak/irrelevant motive", "II strong proof education", "Both sentimental equal", "Neither"], 0, "Development concern strong; profit point irrelevant.", "Reasoning (বুদ্ধিমত্তা)", "Argument Laptop Class1 I Strong A211", 2),
Q("Choose article: 'He is ___ honest man with ___ golden heart.' (idiom care: heart phrase no — standard test)", ["an, a", "a, an vowel sound swap", "the, the specific no", "no, no abstract"], 0, "Honest (vowel sound) an; a golden heart.", "English", "An Honest A Golden Heart A211", 1),
Q("'___ Ganga is sacred; he bathed in ___ Ganga at Varanasi.' standard article:", ["The, the (river names take The)", "A, a one river segment", "No article both name", "An, an vowel G no"], 0, "Rivers take 'the'.", "English", "The Ganga River Article A211", 1),
Q("Gangasagar fair is held on which island (Sagar)?", ["Sagar Island (South 24)", "Ghoramara sinking neighbour", "Mousuni sea beach", "Bakkhali mainland"], 0, "Gangasagar Mela on Sagar Island at Makar Sankranti.", "West Bengal (পশ্চিমবঙ্গ)", "Gangasagar Sagar Island South24 A211", 1),
Q("Sundarbans is world famous largest:", ["Mangrove delta forest", "Pine hill forest", "Desert thorn", "Tea garden valley"], 0, "Sundarbans = largest mangrove delta (Ganga-Brahmaputra).", "West Bengal (পশ্চিমবঙ্গ)", "Sundarbans Largest Mangrove Delta A211", 1),
Q("Mirabai was devotee of which deity?", ["Krishna", "Rama Tulsi line", "Shiva Somnath", "Durga Kali Bengal"], 0, "Meera sang for Giridhar Krishna.", "History (ভারতের ইতihাস)", "Mirabai Krishna Devotee A211", 1),
Q("Sufi silsila famous in India (Khwaja Moinuddin) is:", ["Chishti order", "Suhrawardi Multan second big", "Qadri Baghdad root", "Naqshbandi later Delhi"], 0, "Chishti silsila, Ajmer, spread Sufism in India.", "History (ভারতের ইতihাস)", "Chishti Sufi Moinuddin Ajmer A211", 1),
Q("Prime Minister is appointed by:", ["President (leader of majority)", "Chief Justice oath taker diff", "Lok Sabha Speaker elected chair", "ECI counting officer"], 0, "President appoints PM under Article 75.", "Polity (সংবিধান)", "PM Appointed President 75 A211", 1),
Q("Council of Ministers is collectively responsible to:", ["Lok Sabha", "Rajya Sabha only", "President pleasure mention both house confusion Art75(3) Lok Sabha", "Supreme Court bench"], 0, "Article 75(3): responsible to Lok Sabha.", "Polity (সংবিধান)", "Council Responsible Lok Sabha 75 A211", 2),
Q("Pencil in water looks bent due to:", ["Refraction of light", "Reflection mirror law", "Shadow eclipse", "Magnet poles"], 0, "Light bends at water surface.", "Science (বিজ্ঞান)", "Pencil Bent Refraction Water A211", 1),
Q("Twinkling of stars is due to atmospheric:", ["Refraction", "Reflection total internal diamond", "Absorption day blue", "Echo sound"], 0, "Air layers bend starlight unevenly.", "Science (বিজ্ঞান)", "Stars Twinkle Refraction Air A211", 1),
Q("First Indian Nobel laureate (1913):", ["Rabindranath Tagore (Literature)", "C.V. Raman Physics 1930", "Hargobind Khorana 1968", "Amartya Sen 1998"], 0, "Tagore won Literature Nobel 1913.", "General Knowledge", "First Indian Nobel Tagore 1913 A211", 1),
Q("Mother Teresa's Nobel was in which category (1979)?", ["Peace", "Literature speeches", "Medicine charity heal word", "Economics poverty Sen 1998 swap"], 0, "Mother Teresa: Peace Nobel 1979.", "General Knowledge", "Mother Teresa Peace Nobel A211", 1),
Q("Pavlov's dogs salivated at bell by:", ["Classical conditioning", "Operant lever Skinner", "Insight sudden Kohler", "Imitation Bandura doll"], 0, "Bell paired with food creates conditioned response.", "Pedagogy (शिक्षाशাস্ত्र)", "Pavlov Dogs Bell Classical A211", 1),
Q("Unconditioned stimulus in Pavlov experiment is:", ["Food (natural salivation cause)", "Bell learned later", "Room light neutral", "Experimenter coat"], 0, "Food naturally causes salivation.", "Pedagogy (शिक्षাশাস্ত्र)", "Pavlov Food Unconditioned A211", 2),
Q("Adding attachment (paperclip) to email lets you send:", ["Files/photos/documents with mail", "Only text body hack", "Delete receiver inbox", "Free internet data"], 0, "Attachments carry files with email.", "Computer & ICT", "Email Attachment Paperclip Files A211", 1),
Q("Searching 'WBPSC syllabus filetype:pdf' — filetype is a:", ["Search operator to filter result type", "Virus command", "Only YouTube trick", "Browser name"], 0, "Operators narrow Google results smartly.", "Computer & ICT", "Filetype Search Operator PDF A211", 2),
Q("Per capita income means income:", ["Per person (average)", "Per family joint", "Per company profit", "Per state budget"], 0, "National income divided by population.", "Economy (অর্থনীতি)", "Per Capita Per Person Income A211", 1),
Q("GNP differs from GDP mainly by including:", ["Net income from abroad (Indians abroad minus foreigners here)", "Only goods no services", "Only govt taxes", "Only farm output"], 0, "GNP = GDP + net factor income abroad.", "Economy (অর্থনীতি)", "GNP GDP Net Abroad Income A211", 2),
Q("আশাপূর্ণা দেবীর বিখ্যাত ত্রয়ী উপন্যাসের প্রথম (প্রথম প্রতিশ্রুতি):", ["প্রথম প্রতিশ্রুতি", "সুবর্ণলতা second part", "বকুলকথা third", "মিত্তির বাড়ি story"], 0, "আশাপূর্ণার ত্রয়ী: প্রতিশ্রুতি-সুবর্ণলতা-বকুলকথা।", "Bengali (বাংলা)", "Ashapurna Prothom Pratisruti Trayi A211", 1),
Q("আশাপূর্ণা দেবী জ্ঞানপীঠ পান (প্রথম প্রতিশ্রুতি ত্রয়ীর জন্য সারসংক্ষেপ):", ["প্রথম প্রতিশ্রুতি (Jnanpith 1976 overall work citation)", "কেবল ছোটগল্প পত্র", "কেবল শিশু বই", "কোনো পুরস্কার পাননি তথ্য ভুল"], 0, "আশাপূর্ণা প্রথম বাঙালি নারী জ্ঞানপীঠ জয়ী।", "Bengali (বাংলা)", "Ashapurna Jnanpith Prothom A211", 2),
Q("मैथिलीशरण गुप्त को 'राष्ट्रकवि' की उपाधि लोकमान्यता में क्यों मिली?", ["भारत भारती जैसी राष्ट्रीय कविताओं से", "केवल भक्ति दोहा", "केवल उपन्यास गोदान काल", "केवल नाटक भारतेंदु"], 0, "गुप्त जी की कविता राष्ट्रीय जागरण की आवाज़ थी।", "Hindi / हिन्दी", "Maithili Sharan Rashtrakavi Bharat Bharti A211", 1),
Q("गुप्त जी की प्रसिद्ध कृति 'साकेत' किस पर आधारित है?", ["रामायण (उर्मिला केंद्रित)", "महाभारत द्रौपदी केवल", "कृष्ण लीला सूर", "शिव कथा"], 0, "साकेत उर्मिला के त्याग का महाकाव्य है।", "Hindi / हिन्दी", "Gupt Saket Urmila Ramayan A211", 2),
Q("Go 120 km in 3h, return same in 2h: round average speed:", ["48 km/h", "50 (40+60)/2", "60 faster leg", "72"], 0, "240 km / 5h = 48.", "Maths", "Round Trip 120 Avg 48 B211", 2),

Q("Man walks first half distance at 4, second half at 6: avg:", ["4.8 km/h harmonic", "5 arithmetic", "10 sum", "24 product"], 0, "2×4×6/10 = 4.8.", "Maths", "Half Distance 4 6 Avg 48 B211", 2),

Q("Time to cover 270 km at 45 km/h:", ["6 hours", "45/270 reverse tiny", "12 hours", "3 hours"], 0, "270/45 = 6.", "Maths", "270 At 45 Six Hours B211", 1),

Q("Strong argument means it should be (relevant & important):", ["Directly related & forceful", "Emotional loud abuse", "Copied from toppers all time", "Longest sentence English"], 0, "Strong = relevant + significant.", "Reasoning (বুদ্ধিমত্তা)", "Strong Argument Relevant Forceful B211", 1),

Q("Argument 'Yes, because it happened in Ramayan age' for modern policy is:", ["Weak (ancient example alone no logic today)", "Strongest mythology certificate", "Strong if speaker famous only fallacy", "Both I and II"], 0, "Appeals to old tales alone are weak.", "Reasoning (বুদ্ধিমত্তা)", "Ancient Example Weak Argument B211", 2),

Q("'Should India go cashless?' Strong point:", ["Digital payments leave record & ease (with access care)", "Notes are dirty look only weak hygiene alone mid", "My cousin likes UPI anecdote", "Foreign countries do it blind copy argument alone weak-mid"], 0, "Record & convenience is substantive point.", "Reasoning (বুদ্ধিমত্তা)", "Cashless Record Strong Point B211", 2),

Q("'___ university is a place of learning' generic first mention:", ["A university", "The Sun type", "An vowel letter u-you sound", "No article institution school pattern confusion primary purpose rule school etc"], 0, "Generic count noun takes a (yoo sound).", "English", "A University Generic A211", 1),

Q("'He is ___ best boy in class' superlative needs:", ["the best", "a best one among", "an best vowel boy", "no art topper no"], 0, "Superlatives take 'the'.", "English", "The Best Boy Superlative A211", 1),

Q("'___ honesty is the best policy' abstract quality proverb:", ["No article (Honesty abstract)", "The honesty specific thief", "An honesty vowel letter h silent trap proverb abstract first", "A honesty policy"], 0, "Abstract nouns in proverbs take no article.", "English", "Honesty No Article Proverb A211", 2),

Q("Sagar Island's Kapil Muni Temple is linked mainly with fair:", ["Gangasagar Mela (Makar Sankranti)", "Rash Mela Cooch", "Durga Puja Kumartuli", "Rath Jatra Puri Odisha"], 0, "Kapil Muni temple hosts Gangasagar pilgrims.", "West Bengal (পশ্চিমবঙ্গ)", "Kapil Muni Gangasagar Sagar B211", 1),

Q("Sundarban tiger reserve core includes famous watchtower (Sajnekhali) in:", ["South 24 Parganas side tourism zone", "Darjeeling Singalila", "Jaldapara north core rhino", "Buxa Jayanti"], 0, "Sajnekhali is Sundarbans tourist gateway.", "West Bengal (পশ্চিমবঙ্গ)", "Sajnekhali Sundarban South24 B211", 2),

Q("Bonbibi is worshipped in Sundarbans as:", ["Protector goddess of forest folk (tiger land)", "Sea trade goddess port", "Only Muslim pir no Hindu mix", "Only fisher caste Calcutta myth"], 0, "Bonbibi protects honey collectors & woodcutters.", "West Bengal (পশ্চিমবঙ্গ)", "Bonbibi Sundarban Protector B211", 1),

Q("Nayanmar & Alvar saints belong to (Tamil Bhakti):", ["South India (Shiva & Vishnu devotees)", "Punjab Sikh", "Bengal Baul", "Kashmir only"], 0, "Alvars (Vishnu) & Nayanmars (Shiva) in Tamil land.", "History (ভারতের ইতihাস)", "Alvar Nayanmar Tamil Bhakti B211", 2),

Q("Sufi hospices where disciples gathered called:", ["Khanqah", "Math Hindu parallel", "Vihara Buddhist", "Gurudwara Sikh langar place"], 0, "Sufi khanqahs spread love & langar service.", "History (ভারতের ইতিহাস)", "Sufi Khanqah Hospice B211", 2),

Q("Bhakti movement's biggest social message (school level):", ["Devotion over caste & ritual barriers", "Only king worship", "Only Sanskrit pandits", "Only temple gold"], 0, "Bhakti opened God to common people.", "History (ভারতের ইতিহাস)", "Bhakti Caste Barrier Message B211", 1),

Q("No-confidence motion is moved only in:", ["Lok Sabha", "Rajya Sabha elder debate only", "State assembly for centre cabinet", "Supreme Court bench"], 0, "LS alone can remove Council (Art 75).", "Polity (সংবিধান)", "No Confidence Only Lok Sabha B211", 1),

Q("Leader of Opposition & cabinet rank—PM chairs meetings of:", ["Council of Ministers / Cabinet", "Election Commissioners selection by act committee member now", "Judges collegium", "CAG audit office"], 0, "PM heads the cabinet system.", "Polity (সংবিধান)", "PM Chairs Cabinet Meetings B211", 1),

Q("Collective responsibility article is (75(3)) & individual to President is:", ["Ministers hold office at pleasure (75(2)) on PM advice", "Judges tenure security", "Governor 5 year pleasure parallel Custom House", "ECI 6 year"], 0, "75(2) pleasure works through PM advice.", "Polity (সংবিধান)", "Ministers Pleasure 75 On Advice B211", 3),

Q("Speed of light in vacuum is approx:", ["3 × 10^8 m/s", "340 m/s sound air confusion classic", "3 km/s train scale", "Infinite instant Newton old"], 0, "Light speed is universe speed limit.", "Science (বিজ্ঞান)", "Speed Light 3e8 Vacuum B211", 1),

Q("Refractive index higher means light in medium travels:", ["Slower & bends more", "Faster than vacuum impossible claim", "Stops photo", "Turns sound"], 0, "Denser medium slows light more.", "Science (বিজ্ঞান)", "Refractive Index Slower Light B211", 2),

Q("Apparent depth of pool (looks shallower) is due to:", ["Refraction raising bottom image", "Reflection mirror pool tiles", "Shadow sun noon", "Dispersion rainbow oil"], 0, "Refraction makes pools look shallow—safety lesson.", "Science (বিজ্ঞান)", "Pool Apparent Depth Refraction B211", 1),

Q("Amartya Sen's Nobel category (1998) & field welfare:", ["Economics", "Peace poor relief charity Teresa", "Literature poverty writing", "Medicine famine drug"], 0, "Sen won Economics Nobel, welfare economics.", "General Knowledge", "Amartya Sen Economics Nobel B211", 1),

Q("Kailash Satyarthi Nobel (2014) category with Malala:", ["Peace (child rights)", "Literature children books", "Physics laser kids toy", "Chemistry"], 0, "Satyarthi: Peace for child labour fight.", "General Knowledge", "Kailash Satyarthi Peace 2014 B211", 1),

Q("Venkatraman Ramakrishnan Nobel (2009 Chemistry) work (ribosome) made him:", ["Indian-born Nobel laureate (US/UK citizen nuance GK accepts Indian-origin)", "Only Indian citizen resident lab list trap concept Indian laureate origin", "Peace activist", "Only writer"], 0, "Ribosome structure won Chemistry Nobel.", "General Knowledge", "Venki Ramakrishnan Chemistry Nobel B211", 3),

Q("Conditioned stimulus in Pavlov after pairing becomes:", ["Bell (learned signal for food)", "Food itself natural", "Saliva response itself label swap", "Dog cage place only context may cue nuance school bell"], 0, "Bell becomes conditioned stimulus.", "Pedagogy (शिक्षাশাস্ত्र)", "Bell Conditioned Stimulus Pavlov B211", 2),

Q("Extinction in classical conditioning: ringing bell without food repeatedly makes salivation:", ["Gradually stop", "Double forever", "Become hunger hormone", "Turn operant lever"], 0, "Conditioned response fades without pairing.", "Pedagogy (शिक्षাশাস্ত्र)", "Classical Extinction Bell No Food B211", 2),

Q("Spontaneous recovery after extinction means response:", ["Returns weakly after rest without new training", "Never returns law forever", "Becomes punishment", "Turns into IQ"], 0, "Old learning can reappear briefly.", "Pedagogy (शिक्षাশাস্ত्र)", "Spontaneous Recovery Pavlov Weak B211", 3),

Q("Email subject line should be:", ["Short & clear summary of mail", "Entire letter pasted", "Only 'hi' always official", "Full of emojis to pass exam"], 0, "Subject tells purpose at a glance.", "Computer & ICT", "Email Subject Short Clear B211", 1),

Q("CC vs BCC: to keep receivers' emails private in group notice use:", ["BCC", "CC show all", "Reply all chain", "Forward chain screenshots"], 0, "BCC hides addresses from each other.", "Computer & ICT", "BCC Private Group Notice B211", 1),

Q("Search in quotes \"exact phrase\" will:", ["Find that exact word order", "Search pictures only", "Delete other pages", "Translate to Hindi auto"], 0, "Quotes lock exact phrase in results.", "Computer & ICT", "Quotes Exact Phrase Search B211", 1),

Q("Real GDP vs Nominal GDP: Real adjusts for (inflation):", ["Price changes (constant prices)", "Only Sensex returns", "Only exports dollars", "Only population count per capita other adjustment"], 0, "Real GDP shows true volume growth.", "Economy (অর্থনীতি)", "Real GDP Inflation Adjusted B211", 2),

Q("India's service sector share in economy is roughly:", ["Largest share (over half GVA)", "Only 5 percent quarry", "Smallest always primary biggest modern India opposite textbook change", "Zero exports link"], 0, "Services contribute India's largest share.", "Economy (অর্থনীতি)", "Services Largest Share India B211", 1),

Q("NITI Aayog releases (health/education state index type reports)—GDP data primary source official is:", ["NSO (MoSPI)", "NITI Twitter", "RBI printed bank notes value sum myth", "SEBI market cap equals GDP trap"], 0, "Official GDP comes from NSO.", "Economy (অর্থনীতি)", "GDP Source NSO Not NITI B211", 2),

Q("আশাপূর্ণার 'সুবর্ণলতা' ত্রয়ীর কোন খণ্ড (মধ্য)?", ["দ্বিতীয় খণ্ড", "প্রথম প্রতিশ্রুতি", "বকুলকথা শেষ", "মিত্তির বাড়ি স্বতন্ত্র"], 0, "সুবর্ণলতা ত্রয়ীর মাঝের বই।", "Bengali (বাংলা)", "Ashapurna Subarnalata Second B211", 1),

Q("আশাপূর্ণা দেবীর জন্মশতবার্ষিকী সাহিত্য জগৎ মনে রাখে তাঁর:", ["গৃহবধূ থেকে জ্ঞানপীঠ পথ—নারী লেখক শক্তি", "শুধু রান্নাঘর রেসিপি লেখিকা অপমান কুপ্রথা", "শুধু শিশু গল্পকার", "শুধু নাট্য অভিনেত্রী"], 0, "তিনি বাঙালি নারীর মনের কথাশিল্পী।", "Bengali (বাংলা)", "Ashapurna Irish B211", 2),

Q("আশাপূর্ণার ছোটগল্পে প্রধান শক্তি:", ["মধ্যবিত্ত নারীর মনের বিদ্রোহ ও বেদনা", "শুধু রাজবাড়ির ঐশ্বর্য", "শুধু ভূত ভয়", "শুধু যুদ্ধ বর্ণনা"], 0, "তাঁর গল্পে ঘরের নারী বড় হয়ে ওঠেন।", "Bengali (বাংলা)", "Ashapurna Nari Mon Bidroho B211", 1),

Q("गुप्त जी की 'यशोधरा' कृति किस पर केंद्रित है?", ["बुद्ध की पत्नी यशोधरा के त्याग पर", "राम उर्मिला साकेत पात्र", "कृष्ण राधा सूर", "झाँसी रानी युद्ध"], 0, "यशोधरा गुप्त का प्रसिद्ध काव्य है।", "Hindi / हिन्दी", "Gupt Yashodhara Buddh Patni B211", 2),

Q("मैथिलीशरण गुप्त की भाषा मुख्यतः:", ["खड़ी बोली (संस्कृतनिष्ठ)", "केवल अवधी", "केवल ब्रज", "केवल उर्दू"], 0, "गुप्त जी खड़ी बोली के राष्ट्रकवि हैं।", "Hindi / हिन्दी", "Gupt Khadi Boli Sanskrit Nishth B211", 1),

Q("'भारत-भारती' का प्रकाशन वर्ष (1912) भारतेंदु बाद राष्ट्रीय चेतना पंक्ति में:", ["1912", "1947 आजादी वर्ष", "1857 विद्रोह वर्ष", "2000"], 0, "भारत-भारती 1912 में छपी।", "Hindi / हिन्दी", "Bharat Bharti Year 1912 B211", 3),

Q("Speed 90 km 2 hours distance:", ["180 km", "45 km divide reverse", "90 only", "92 add"], 0, "Speed×time final B211.", "Maths", "90 Into 2 Distance 180 Final211", 1),

Q("Weak argument: 'My uncle is minister, so policy is good' flaw:", ["Personal connection, no merit logic (appeal to authority/relation)", "Strong data evidence", "Strong majority votes proof", "Strong cost maths"], 0, "Relation isn't proof of policy merit.", "Reasoning (বুদ্ধিমত্তা)", "Uncle Minister Weak Argument Final211", 2),

Q("'___ Taj Mahal is in Agra' famous unique monument article:", ["The", "A many Taj hotels trap", "An vowel T no", "No article Agra city pattern"], 0, "Unique monuments take The.", "English", "The Taj Mahal Article Final211", 1),

Q("Patharpratima & Kultali Sundarbans blocks are in:", ["South 24 Parganas", "North 24 salt lake urban", "Purulia uplands", "Malda mango"], 0, "Both deep Sundarban blocks of S24.", "West Bengal (পশ্চিমবঙ্গ)", "Patharpratima Kultali South24 Final211", 1),

Q("Guru Nanak's langar teaches (social Bhakti lesson):", ["All eat together beyond caste", "Only kings feast court", "Only priests first law temple old critiqued", "Only rich donors names plate"], 0, "Langar is equality in practice.", "History (ভারতের ইতihাস)", "Guru Nanak Langar Equality Final211", 1),

Q("Zero hour & Question hour already polity: cabinet survival vote in LS called:", ["Confidence/no-confidence vote by Lok Sabha", "Governor speech vote Rajya", "ECI count booth", "SC bench parliament"], 0, "Lok Sabha confidence decides cabinet life.", "Polity (সংবিধান)", "Confidence Vote LS Cabinet Final211", 2),

Q("Critical angle & total internal reflection light condition uses medium pair:", ["Denser to rarer beyond critical angle (fibre)", "Vacuum to steel any", "Sound in water only", "Magnet poles"], 0, "TIR needs denser→rarer at big angle.", "Science (বিজ্ঞান)", "TIR Denser Rarer Critical Final211", 2),

Q("Subrahmanyan Chandrasekhar Nobel Physics 1983 (stars/Chandrasekhar limit kin of CV Raman nephew):", ["Chandrasekhar limit (white dwarf mass)", "Raman effect uncle work", "Bose stats Satyen namesake statistics", "Saha ionization Meghnad"], 0, "Stellar limit bears his name.", "General Knowledge", "Chandrasekhar Limit Nobel Final211", 3),

Q("Generalisation: dog salivates to similar bell tones means response:", ["Spreads to similar stimuli", "Only exact bell physics no transfer", "Becomes extinct same moment opposite", "Becomes operant bar press"], 0, "Similar stimuli trigger learned response.", "Pedagogy (शिक्षাশাস্ত्र)", "Generalisation Similar Bell Pavlov Final211", 2),

Q("Phishing link hover/address preview lesson (Step 211 ICT):", ["Check real domain before login (not logo)", "Logo is proof stamped", "Fastest finger gets prize OTP", "Teacher mail all holy by DP photo"], 0, "Domain checking defeats fake pages.", "Computer & ICT", "Hover Domain Phishing Lesson Final211", 1),

Q("Per capita income rises only when income grows faster than:", ["Population", "Prices in nominal statement trick pair real vs capita both adjustments", "Exports gold only", "sensex points"], 0, "Per-person income needs income > population growth.", "Economy (অর্থনীতি)", "Per Capita Faster Than Population Final211", 2),

Q("আশাপূর্ণার গল্প 'পতাকা'/'ছিন্ন' নয়, তাঁর বিখ্যাত বড় উপন্যাস জগতের প্রাণ নারী নাম (Satyabati): ত্রয়ীর নায়িকা ধারা শুরু:", ["সত্যবতী (Prothom Pratisruti)", "বকুল শেষ প্রজন্ম only", "সুবর্ণ মাঝ প্রজন্ম skip order", "অপু বিভূতি পুরুষ"], 0, "সত্যবতী থেকে তিন প্রজন্মের নারী গল্প।", "Bengali (বাংলা)", "Ashapurna Satyabati Nayika Dharaa Final211", 2),

Q("गुप्त जी के 'पंचवटी' काव्य का आधार:", ["रामकथा (पंचवटी प्रसंग)", "कृष्ण जन्म मथुरा", "बुद्ध जातक", "झाँसी युद्ध 1857"], 0, "पंचवटी राम वनवास की भूमि है।", "Hindi / हिन्दी", "Gupt Panchvati Ramkatha Final211", 2),

Q("Train covers 180 km in 4h at speed:", ["45 km/h", "720", "40 round guess", "36 five hour"], 0, "180/4=45.", "Maths", "180 In 4 Speed 45 Top211", 1),

Q("Argument 'Everyone is doing it, so it's right' is:", ["Weak (bandwagon, no merit)", "Strong statistics rule", "Strong constitution article", "Strong science test"], 0, "Popularity doesn't prove right.", "Reasoning (বুদ্ধিমত্তা)", "Everyone Doing Weak Bandwagon Top211", 1),

Q("'He is ___ MLA from Malda.' (vowel sound em)", ["an", "a em consonant letter name sound vowel", "the seat one known maybe", "no article posts always"], 0, "MLA begins vowel-sound 'em' → an.", "English", "An MLA Vowel Sound Top211", 2),

Q("Lothian & Sajnekhali islands tourism belt district Sundarbans part:", ["South 24 Parganas", "Jalpaiguri forest", "Nadia river", "Darjeeling"], 0, "Sajnekhali side is South 24 Sundarbans.", "West Bengal (পশ্চিমবঙ্গ)", "Sajnekhali Lothian South24 Top211", 2),

Q("Baul songs of Bengal (Lalon) carry Bhakti-Sufi blended message of:", ["Human love beyond caste/creed labels", "Only court king praise", "Only war drums", "Only Sanskrit ritual"], 0, "Baul sings the man within (maner manush).", "History (ভারতের ইতিহাস)", "Baul Lalon Human Love Top211", 2),

Q("Question Hour first hour is for (cabinet accountability daily):", ["MPs asking ministers questions", "Only oath new members daily year", "Only budget vote final", "President speech annual"], 0, "Question Hour grills government daily.", "Polity (সংবিধান)", "Question Hour Ministers Daily Top211", 1),

Q("Pool looks shallow but deep—signboards near pools warn swimmers because:", ["Refraction deceives depth judgement", "Reflection enlarges water volume", "Echo sound deep", "Magnet tiles deep"], 0, "Real depth > apparent depth.", "Science (বিজ্ঞান)", "Pool Real Deeper Apparent Top211", 1),

Q("Abdus Salam (Physics 1979) worked in country link often in GK South Asia—but Indian Nobel list exam (Homi Bhabha no Nobel):", ["Bhabha never won Nobel (atomic father not laureate)", "Bhabha Physics 1945 invented prize year", "Bhabha Peace 1963", "Bhabha chem"], 0, "Bhabha is not a Nobel winner—trap tested.", "General Knowledge", "Bhabha Not Nobel Winner Trap Top211", 3),

Q("Discrimination in conditioning: dog responds only to exact bell, not other tones means:", ["Learned to distinguish stimuli", "Extinct fully no response any", "Generalised all sounds opposite", "Operant shaping food"], 0, "Discrimination narrows response.", "Pedagogy (शिक्षাশাস্ত्र)", "Discrimination Exact Bell Pavlov Top211", 2),

Q("Email written in ALL CAPS is read as:", ["Shouting/rude tone", "Official gazette format", "Secret code best", "Polite greeting Bengali"], 0, "Caps lock equals shouting online.", "Computer & ICT", "All Caps Shouting Email Top211", 1),

Q("Nominal GDP ₹ grows 10% & inflation 10% means real growth approx:", ["0% ", "20%", "10% real too money illusion trap", "100%"], 0, "Prices ate the whole rise.", "Economy (অর্থনীতি)", "Nominal 10 Inflation 10 Real 0 Top211", 2),

Q("আশাপূর্ণা দেবীর 'বলয়গ্রাস' ও 'যোগবিয়োগ' পরিচিত:", ["তাঁর উপন্যাস/গল্প জগৎ বিস্তৃত বহুগ্রন্থী লেখিকা", "কেবল একটি শিশু বই একমাত্র রচনা", "কেবল কবিতা সঙ্কলন", "কেবল নাটক"], 0, "আশাপূর্ণা বহু শত গল্প-উপন্যাসের স্রষ্টা।", "Bengali (বাংলা)", "Ashapurna Balaygras Bahu Grantha Top211", 3),

Q("मैथिलीशरण गुप्त की 'किसान' व ग्रामीण संवेदना उन्हें जोड़ती है:", ["गाँव व राष्ट्रीय भावना दोनों से", "केवल दरबार राजसी", "केवल शहर कलकत्ता", "केवल पौराणिक युद्ध"], 0, "गुप्त गाँव और राष्ट्र दोनों के कवि हैं।", "Hindi / हिन्दी", "Gupt Kisan Gramin Rashtriya Top211", 2),

Q("Average of speeds 30 & 30 equal distance:", ["30", "60", "0", "45 default"], 0, "Same speed both ways = 30.", "Maths", "Same Speed Average 30 Top211b", 1),

Q("Strong/weak check first question: 'Is argument talking about the topic itself?' Weak often:", ["Changes topic / personal attack", "Gives data cause", "Shows real harm public", "Quotes law article policy"], 0, "Off-topic points are weak.", "Reasoning (বুদ্ধিমত্তা)", "Weak Argument Changes Topic Top211b", 1),

Q("'Play ___ flute' instrument article:", ["the", "a one instrument type object class name actually the for instrument skill", "an vowel f no", "no art music general abstract"], 0, "Musical instruments take 'the'.", "English", "Play The Flute Instrument Top211b", 1),

Q("Henry Island & Frezarganj Bakkhali belt in:", ["South 24 Parganas coast", "Purba Digha strip", "Nadia river bank", "Siliguri foothill"], 0, "Bakkhali cluster is S24 coast.", "West Bengal (পশ্চিমবঙ্গ)", "Henry Island Bakkhali South24 Top211b", 1),

Q("Raja Yoga? Bhakti saint-poet Andal was:", ["Only woman among 12 Alvars (Tamil)", "Sikh Guru tenth", "Baul Lalon male river", "Marathi Tukaram"], 0, "Andal is the woman Alvar saint.", "History (ভারতের ইতihাস)", "Andal Woman Alvar Saint Top211b", 2),

Q("Starred question in Question Hour gets:", ["Oral answer in House (with supplementaries)", "Only written tabled lay", "No answer file closed", "President personal letter"], 0, "Starred = oral + follow-ups.", "Polity (সংবিধান)", "Starred Question Oral House Top211b", 2),

Q("Rainbow after rain order top colour (VIBGYOR from top red):", ["Red on top arc outer", "Violet outer top", "Only yellow middle count all 7 visible", "Green center band position 4"], 0, "Rainbow outer edge is red.", "Science (বিজ্ঞান)", "Rainbow Red Top Outer Top211b", 1),

Q("Har Gobind Khorana Nobel (1968 Medicine) for work on:", ["Genetic code", "Ribosome Venki chem 2009 protein factory pair differs code vs structure", "Peace child", "Economics welfare"], 0, "Khorana cracked genetic code reading.", "General Knowledge", "Khorana Genetic Code Nobel Top211b", 3),

Q("Bell-only pairing fails: pairing must be (contiguity in time close):", ["Food close after bell repeatedly", "Bell once a year", "Food before birth", "No food ever bell god"], 0, "Close pairing builds conditioning.", "Pedagogy (शिक्षাশাস্ত्र)", "Pairing Close In Time Pavlov Top211b", 2),

Q("Before downloading attachment from unknown mail safest:", ["Scan/verify sender & expect file (avoid opening surprise EXE)", "Open fastest prize", "Forward 10 friends virus party", "Disable antivirus blocker nuisance"], 0, "Attachments are malware's favourite vehicle.", "Computer & ICT", "Unknown Attachment Verify Scan Top211b", 2),

Q("Sector shares change: as country develops services share generally:", ["Rises (with income stage)", "Falls to zero law", "Primary always 90", "Secondary bans service"], 0, "Development moves work to services.", "Economy (অর্থনীতি)", "Services Share Rises Development Top211b", 2),

Q("আশাপূর্ণা দেবীর মৃত্যু সাল (২০০৫) ও জ্ঞানপীঠ (১৯৭৬) জোড়া ইতিহাস:", ["জ্ঞানপীঠ প্রথম বাঙালি মহিলা হিসেবে স্মরণীয়", "জ্ঞানপীঠ পাননি কেবল পদ্ম", "মৃত্যু জন্ম একই ১৯০৯", "কেবল চলচ্চিত্র পুরস্কার"], 0, "১৯৭৬ আশাপূর্ণার ইতিহাস গড়া বছর।", "Bengali (বাংলা)", "Ashapurna Jnanpith 1976 Itihas Top211b", 2),

Q("गुप्त जी की कविता में 'नर हो, न निराश करो मन को' प्रेरणा किस भाव की है?", ["आत्मविश्वास व कर्म", "हार मान लेना", "केवल भक्ति रोना", "केवल युद्ध"], 0, "गुप्त की पंक्तियाँ कर्म का साहस देती हैं।", "Hindi / हिन्दी", "Gupt Nar Ho Nirash Karam Top211b", 1),

];
