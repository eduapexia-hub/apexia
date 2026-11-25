// Apexia Step 92 — Content Batch 66: election percentage / letter-shift codes / irregular verbs / WB universities / temple architecture / Finance Commission / carbon fuels / flagship schemes / slow learners / website evaluation / stock basics / Rabindra Sangeet paryay / Hindi muhavare. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch65Questions: BankQ[] = [
// ── Election & Marks Percentages ──
Q("A candidate got 55% of valid votes and won by 4,000 votes. Total valid votes?", ["40,000", "20,000", "80,000", "44,000"], 0, "Margin = 10% of votes = 4,000 → total 40,000.", "Maths", "Election Percentage", 2),
Q("In an election, winner 62%, loser got 38% of 50,000 votes polled (all valid). Loser's votes?", ["19,000", "31,000", "12,000", "38,000"], 0, "38% of 50,000 = 19,000.", "Maths", "Election Percentage", 1),
Q("A student needs 40% to pass. He got 180 marks and failed by 20. Maximum marks?", ["400", "500", "450", "600"], 1, "Pass mark = 200 = 40% → total 500.", "Maths", "Marks Percentage", 2),
Q("Price rises 25% then falls 20%. Net change?", ["5% rise", "0% (back to same)", "5% fall", "2% rise"], 1, "100 → 125 → 100. Net zero.", "Maths", "Percentage Change", 2),
Q("Salary first increased 10%, then new salary increased 20%. Overall increase?", ["30%", "32%", "28%", "31%"], 1, "100 → 110 → 132.", "Maths", "Percentage Change", 2),
Q("If 30% of a number is 45, the number is:", ["135", "150", "90", "120"], 1, "45 / 0.30 = 150.", "Maths", "Percentage Basics", 1),
Q("Population grows 5% yearly. 20,000 now; after 2 years (compound)?", ["22,000", "22,050", "21,500", "22,500"], 1, "20,000 × 1.05² = 22,050.", "Maths", "Population Percentage", 2),
Q("Exam: A scored 75% of B, B scored 60% of C (=900 marks basis C total?) If C's marks are 600 actual, A's marks on same total?", ["270 (75% of B's 360)", "450", "360", "405"], 0, "B = 60% of 600 = 360; A = 75% of 360 = 270.", "Maths", "Marks Percentage", 3),

// ── Letter-Shift Code Patterns ──
Q("If A→C, B→D, C→E (shift +2), word DOG codes to:", ["FQI", "EQH", "FPH", "GRJ"], 0, "D+2=F, O+2=Q, G+2=I.", "Reasoning (বুদ্ধিমত্তা)", "Letter Shift Codes", 1),
Q("In a code, CAT→DBU (+1), then TIGER→", ["UJHFS", "SHFDS", "UJIFS", "THGER"], 0, "Each letter +1.", "Reasoning (বুদ্ধিমত্তা)", "Letter Shift Codes", 1),
Q("Alternating shift: A(+1)B, C(+2)E, E(+3)H — next pair pattern for G is:", ["G+4=K", "G+3=J", "G+5=L", "H+4"], 0, "Shift grows by 1 each step.", "Reasoning (বুদ্ধিমত্তা)", "Letter Shift Codes", 3),
Q("If Z=1, Y=2, X=3 code (reverse), then A codes to:", ["26", "1", "25", "0"], 0, "Reverse position value.", "Reasoning (বুদ্ধিমত্তা)", "Letter Shift Codes", 2),
Q("WORD coded as APNE by shifting each letter by pattern −? W→A is +4 (wrap), O→P +1... inconsistent — in exam such item must have single rule; therefore this code sample is:", ["Invalid without uniform rule", "Always +2", "Vowel rule only guessed never", "Reverse alphabet"], 0, "Check consistency before applying a guessed rule.", "Reasoning (বুদ্ধিমত্তা)", "Letter Shift Codes", 3),
Q("Atbash code (A↔Z, B↔Y): B codes to:", ["Y", "A", "X", "C"], 0, "Mirror alphabet pairs sum to 27.", "Reasoning (বুদ্ধিমত্তা)", "Letter Shift Codes", 2),
Q("If PEN = 16-5-14 joined, BOOK position-sum code is:", ["43", "34", "41", "44"], 0, "2+15+15+11 = 43.", "Reasoning (বুদ্ধিমত্তা)", "Letter Shift Codes", 2),
Q("Series code: D4, G7, J10, M13 — next:", ["P16", "N14", "P15", "O16"], 0, "Letters +3, numbers +3 (letter position).", "Reasoning (বুদ্ধিমত্তা)", "Letter Shift Codes", 2),

// ── Irregular Verb Forms ──
Q("V3 (past participle) of 'begin':", ["began only V2 confusion", "begun", "beginning", "began is V3 too in exams false"], 1, "begin–began–begun.", "English", "Irregular Verbs", 1),
Q("Correct set for 'sing':", ["sing–sang–sung", "sing–singed–singed regular false", "sang–sang–sang", "sing–sung–sang swap"], 0, "sing, sang, sung.", "English", "Irregular Verbs", 1),
Q("'The bell has ___ (ring)' :", ["rang V2", "rung", "ringed always bells defence ringed acceptable ships; standard list rung", "rung is only correct in list"], 1, "ring–rang–rung (has + V3).", "English", "Irregular Verbs", 2),
Q("V2 of 'choose' & V3:", ["choosed; choosed", "chose; chosen", "chosen; chose swap", "choose; chose"], 1, "choose–chose–chosen.", "English", "Irregular Verbs", 1),
Q("Which verb stays same in all three forms?", ["put", "go went gone differs", "take", "write"], 0, "put–put–put (also cut, set, shut).", "English", "Irregular Verbs", 1),
Q("'He has ___ his homework.' (do)", ["did V2 with has wrong", "done", "do", "does"], 1, "Has + done.", "English", "Irregular Verbs", 1),
Q("'Swim' forms:", ["swim–swam–swum", "swim–swimmed", "swam–swam–swim", "swum–swam–swim title"], 0, "swim, swam, swum.", "English", "Irregular Verbs", 2),
Q("'Lie (to recline)' vs 'Lay (to put)': Yesterday he ___ down to rest. Correct:", ["laid (needs object)", "lay (past of lie-recline)", "lain participle alone no has", "lied false statement meaning)"], 1, "lie–lay–lain (recline); lay–laid–laid (put).", "English", "Irregular Verbs", 3),

// ── WB Universities Deep ──
Q("Jadavpur University grew out of which institution?", ["National Council of Education (1906, Swadeshi era)", "Presidency College", "BESU only renamed direct", "ITI"], 0, "Bengal Technical Institute line → Jadavpur (1955 university).", "West Bengal GK", "WB Universities", 2),
Q("University of Burdwan established (1960) in:", ["Bardhaman town", "Asansol only campus", "Durgapur", "Kolkata"], 0, "Uday Chand Mahtab's palace estate link.", "West Bengal GK", "WB Universities", 2),
Q("University of Kalyani (1960) was founded with a focus including:", ["Agriculture & rural university pattern", "Only law", "Marine only", "Film"], 0, "Bidhan Chandra Roy-era university in Nadia.", "West Bengal GK", "WB Universities", 3),
Q("North Bengal University (1962) is located at:", ["Raja Rammohunpur near Siliguri", "Darjeeling town", "Cooch Behar", "Malda"], 0, "Serves entire North Bengal region.", "West Bengal GK", "WB Universities", 2),
Q("Bidhan Chandra Shiksha? — West Bengal State University is at:", ["Barasat", "Kalyani", "Rajarhat only campus", "Howrah"], 0, "WBSU Barasat (2008).", "West Bengal GK", "WB Universities", 3),
Q("Aliah University of Kolkata originated from:", ["Madrasa-i-Aliah (Calcutta Madrasa, 1780 line)", "Aligarh branch", "New private trust 2000 rootless", "Jamia campus"], 0, "Asia's early madrasa modernised as university (2008 status).", "West Bengal GK", "WB Universities", 3),
Q("Presidency University got university status in:", ["2010", "1857 Hindu College day", "1993", "2020"], 0, "Presidency College (1817 roots) became university 2010.", "West Bengal GK", "WB Universities", 2),
Q("Rabindra Bharati University (1962) specialises in:", ["Engineering", "Fine/performing arts & Tagore studies (Jorasanko campus)", "Agriculture", "Medicine"], 1, "Tagore's ancestral home campus.", "West Bengal GK", "WB Universities", 2),

// ── Indian Temple Architecture ──
Q("Nagara style of temple architecture belongs to:", ["North India (curvilinear shikhara)", "South only gopuram", "Deccan flat", "Odisha separate from north broad Nagara family"], 0, "Shikhara rises like mountain peak.", "History (ভারতের ইতিহাস)", "Art & Architecture", 1),
Q("Dravida style's towering gateway is called:", ["Shikhara", "Gopuram", "Vimana is tower over sanctum — gateway gopuram", "Stupa"], 2, "Vimana (sanctum tower) stepped pyramid; gopuram gate tower.", "History (ভারতের ইতিহাস)", "Art & Architecture", 2),
Q("Vesara style is:", ["Pure north", "Deccan blend of Nagara & Dravida (Chalukya-Hoysala belt)", "Only Bengal terracotta", "Islamic dome"], 1, "Hybrid Deccan style.", "History (ভারতের ইতিহাস)", "Art & Architecture", 2),
Q("Bengal's 'Chala' temple roof imitates:", ["Mountain", "Thatched hut (do-chala/char-chala sloping roofs)", "Dome", "Pyramid"], 1, "Vishnu temples of Bishnupur line.", "History (ভারতের ইতিহাস)", "Art & Architecture", 2),
Q("Kandariya Mahadev Temple (Khajuraho) is classic:", ["Dravida", "Nagara", "Vesara", "Odisha Kalinga sub-style of Nagara broadly"], 1, "Chandela Nagara peak.", "History (ভারতের ইতিহাস)", "Art & Architecture", 2),
Q("Sun Temple Konark is built as:", ["Ship", "Giant chariot of Surya (24 wheels)", "Fort", "Pyramid step"], 1, "Narasimhadeva I, 13th century.", "History (ভারতের ইতিহাস)", "Art & Architecture", 1),
Q("'Ratna' style (with small turrets) temples famous in:", ["Bishnupur Bengal (Ek-ratna, Pancha-ratna)", "Khajuraho", "Madurai", "Ellora caves"], 0, "Terracotta ratna temples of Malla era.", "History (ভারতের ইতিহাস)", "Art & Architecture", 3),
Q("Ellora's Kailasa temple special because:", ["Built top-down rock-cut monolith", "Pure wood", "British era", "Underwater"], 0, "Rashtrakuta Krishna I marvel.", "History (ভারতের ইতিহাস)", "Art & Architecture", 2),

// ── Finance Commission Deep ──
Q("Finance Commission is constituted every 5 years under Article:", ["280", "263", "368", "148"], 0, "Recommends tax devolution Centre-States.", "Polity (সংবিধান)", "Finance Commission", 1),
Q("15th Finance Commission (NK Singh) recommended states' share in central taxes at:", ["42%", "41%", "39%", "45%"], 1, "Reduced 1% for J&K/Ladakh UT funding adjustment.", "Polity (সংবিধান)", "Finance Commission", 2),
Q("Horizontal devolution criteria include population, area, forest & ecology and:", ["Only income", "Income distance (equalisation) & demographic performance", "Party in power", "Capital city"], 1, "Need-based sharing formula.", "Polity (সংবিধান)", "Finance Commission", 3),
Q("Who appoints Finance Commission members?", ["PM directly name", "President", "Parliament vote each", "CAG"], 1, "Chairman + 4 members.", "Polity (সংবিধান)", "Finance Commission", 1),
Q("Finance Commission recommendations are:", ["Binding law auto courts", "Advisory (laid before Parliament with action report; by convention core devolution accepted)", "Secret", "State law"], 1, "Art 281 procedure.", "Polity (সংবিধান)", "Finance Commission", 2),
Q("16th Finance Commission (2023 chaired) by:", ["Arvind Panagariya", "NK Singh again", "Rangarajan", "YV Reddy"], 0, "For 2026-31 award period.", "Polity (সংবিধান)", "Finance Commission", 2),
Q("Local bodies' grants are recommended by FC after which amendments empowered link?", ["73rd/74th (State FC + Union FC supplement role Art 280(3)(bb,c))", "GST only", "42nd", "No link"], 0, "FC suggests measures to augment state funds for PRIs/ULBs based on SFC.", "Polity (সংবিধান)", "Finance Commission", 3),
Q("GST compensation to states (2017-22) was guaranteed growth rate:", ["10%", "14% per annum for 5 years", "5%", "No compensation"], 1, "GST Compensation Act design.", "Polity (সংবিধান)", "Finance Commission", 3),

// ── Carbon Compounds & Fuels ──
Q("Main component of LPG:", ["Methane only", "Butane & propane", "Hydrogen", "Carbon monoxide"], 1, "Liquefied petroleum gas cylinders.", "Science (বিজ্ঞান)", "Carbon & Fuels", 1),
Q("CNG mainly is:", ["Butane", "Compressed natural gas (mostly methane)", "Coal gas always", "Petrol vapour"], 1, "Cleaner vehicle fuel.", "Science (বিজ্ঞান)", "Carbon & Fuels", 1),
Q("Incomplete combustion of fuels gives poisonous gas:", ["Oxygen", "Carbon monoxide", "Nitrogen", "Argon"], 1, "CO binds haemoglobin 200x oxygen affinity danger.", "Science (বিজ্ঞান)", "Carbon & Fuels", 2),
Q("Calorific value highest among common options:", ["Wood", "Petrol/diesel class fuels > coal > wood pattern; hydrogen highest per mass overall", "Cow dung cake", "Hydrogen tops per kg"], 3, "Hydrogen ~150,000 kJ/kg school table tops.", "Science (বিজ্ঞান)", "Carbon & Fuels", 3),
Q("Ethanol blended petrol programme aims:", ["Import more oil", "Cut oil imports & support farmers (E20 goal)", "Ban petrol vehicles overnight India", "Only racing fuel"], 1, "Sugarcane/grain ethanol blending.", "Science (বিজ্ঞান)", "Carbon & Fuels", 2),
Q("'Knocking' in petrol engines reduced historically by octane rating; cleaner modern additive concerns replaced lead (TEL) banned due:", ["Colour", "Lead poisoning pollution", "Smell only", "Price wars"], 1, "Unleaded petrol era.", "Science (বিজ্ঞান)", "Carbon & Fuels", 3),
Q("Biogas from gobar mainly contains:", ["Methane ~60% + CO₂", "Pure oxygen", "Hydrogen only", "Smoke"], 0, "Gobar gas plants rural energy.", "Science (বিজ্ঞান)", "Carbon & Fuels", 1),
Q("Coal type with highest carbon content:", ["Peat", "Anthracite", "Lignite", "Bituminous mid"], 1, "Peat < lignite < bituminous < anthracite.", "Science (বিজ্ঞান)", "Carbon & Fuels", 2),

// ── Flagship National Schemes ──
Q("Ayushman Bharat (PM-JAY) gives health cover per family per year:", ["₹1 lakh", "₹5 lakh (hospitalisation, cashless)", "₹10 lakh all family unlimited OPD", "₹50,000"], 1, "World's largest health assurance scheme claim.", "General Knowledge", "Flagship Schemes", 1),
Q("PM Ujjwala Yojana provides:", ["Free mobiles", "Free LPG connections to poor households' women", "Free stoves market price only no connection support design deposited-free connection", "Kerosene"], 1, "Clean cooking fuel revolution 2016.", "General Knowledge", "Flagship Schemes", 1),
Q("PM Awas Yojana (Gramin) aims housing with:", ["Only flats cities", "Pucca house with toilet, LPG, electricity convergence ('Housing for All')", "Rent free forever metro", "Hostels"], 1, "Gramin & Urban two arms.", "General Knowledge", "Flagship Schemes", 1),
Q("Jal Jeevan Mission target:", ["Irrigation dams only", "Tap water to rural households (Har Ghar Jal)", "Bottled water free", "Swimming pools"], 1, "Functional Household Tap Connections.", "General Knowledge", "Flagship Schemes", 2),
Q("PM Mudra Yojana loans categories Shishu, Kishore &:", ["Tarun (up to ₹10 lakh, later Tarun Plus 20)", "Vriddha", "Balak", "Yuva only"], 0, "Micro-unit refinancing via MUDRA bank.", "General Knowledge", "Flagship Schemes", 2),
Q("Swachh Bharat Mission (2014) iconic goal:", ["Clean rivers only year 1", "Open defecation free India & waste management phases", "Only toilets offices", "Clean cars"], 1, "Gandhi Jayanti 2019 ODF declaration phase.", "General Knowledge", "Flagship Schemes", 1),
Q("PM Vishwakarma (2023) supports:", ["IT coders", "Traditional artisans/craftspeople (loans, training, toolkit)", "Farmers only", "Students abroad"], 1, "18 traditional trades covered initially.", "General Knowledge", "Flagship Schemes", 3),
Q("Stand-Up India gives bank loans to SC/ST & women for:", ["Only education", "Greenfield enterprises", "Used cars", "Gold purchase"], 1, "₹10 lakh-1 crore enterprise loans.", "General Knowledge", "Flagship Schemes", 3),

// ── Remediation for Slow Learners ──
Q("First principle for slow learners:", ["Cover syllabus faster", "Diagnose exact gap (prerequisite missing) then bridge", "Give same harder homework more", "Label permanently"], 1, "Missing foundation, not laziness mostly.", "Pedagogy (शिक्षाशास्त्र)", "Remedial Teaching", 1),
Q("Chunking a long lesson into 10-minute segments + practice helps weak learners by:", ["Reducing memory load", "Tiring more", "Skipping content", "Only entertainment"], 0, "Small wins build momentum.", "Pedagogy (शिक्षाशास्त्र)", "Remedial Teaching", 1),
Q("Multisensory revision (trace letter while saying sound) is strong for:", ["Only toppers", "Reading difficulties (VAKT)", "Maths algebra only abstract", "No evidence"], 1, "See-hear-touch memory channels.", "Pedagogy (शिक्षाशास्त्र)", "Remedial Teaching", 2),
Q("Remedial group should ideally remain:", ["Fixed for whole year lowest label", "Flexible — exit as soon as gap closes, enter by need", "Public lowest section naming", "Punishment group"], 1, "Dynamic groups avoid stigma.", "Pedagogy (शिक्षाशास्त्र)", "Remedial Teaching", 2),
Q("'Worked examples' before independent sums reduce:", ["Thinking fully bad always", "Cognitive load for beginners (study solution steps first)", "Practice need zero later fading needed", "Teacher work only"], 1, "Example → faded steps → independent.", "Pedagogy (शिक्षाशास्त्र)", "Remedial Teaching", 3),
Q("Apexia Mistake Notebook method child version:", ["Copy wrong answers 10 times", "Note error type + correct rule + one fresh try next day", "Hide mistakes from teacher", "Only parent signature"], 1, "Error analysis, not copying punishment.", "Pedagogy (शिक्षाशास्त्र)", "Remedial Teaching", 2),
Q("Peer buddy for weak student should be:", ["Topper forced servant whole year", "Trained kind peer, rotated & supervised", "Same weak friend cluster isolated", "No peers ever"], 1, "Buddy benefits both academically.", "Pedagogy (शिक्षाशास्त्र)", "Remedial Teaching", 2),
Q("Celebrating small progress publicly for slow learner works if:", ["Compared to topper", "Genuine specific praise of effort/strategy without pity labels", "Fake all correct praise", "Marks gifted"], 1, "Growth mindset fuel.", "Pedagogy (शिक्षाशास्त्र)", "Remedial Teaching", 1),

// ── Evaluating Websites (CRAAP) ──
Q("To judge a website's truth, first check:", ["Design beauty", "Author, date, sources & purpose (Currency, Relevance, Authority, Accuracy, Purpose)", "Font size", "Ads quality"], 1, "CRAAP test for students.", "Computer & ICT", "Web Evaluation", 1),
Q("Wikipedia for exam facts should be:", ["Final authority blind copy", "Starting point; verify from textbooks/official sources (anyone can edit)", "Banned knowledge", "Only source needed PhD"], 1, "Check references at page bottom.", "Computer & ICT", "Web Evaluation", 2),
Q("URL ending '.gov.in' suggests:", ["Any company", "Indian government site", "Gaming", "Foreign NGO"], 0, "Official notices only from such domains.", "Computer & ICT", "Web Evaluation", 1),
Q("A news photo viral without date/location is risky because:", ["Photos never lie rule false", "Old/unrelated photos are recycled as current (reverse image search verifies)", "All photos fake", "Only videos lie"], 1, "Google Lens/TinEye check origin.", "Computer & ICT", "Web Evaluation", 2),
Q("'Sponsored' label on search result means:", ["Best quality rank", "Paid advertisement", "Government verified", "No bias"], 1, "Ads above organic results.", "Computer & ICT", "Web Evaluation", 1),
Q("Website asking 'pay ₹499 to download your admit card' when board gives free:", ["Normal fee", "Fraud — admit cards free on official site", "Fast service legit all", "Bank partner"], 1, "Exam season scam pattern.", "Computer & ICT", "Web Evaluation", 1),
Q("Checking the same news in 3 independent trusted outlets is called:", ["Triangulation of sources", "Copying", "Tripling data bill", "Bias"], 0, "Cross-verification habit.", "Computer & ICT", "Web Evaluation", 2),
Q("Padlock HTTPS icon guarantees content truth?", ["Yes", "No — only encrypted connection; fake sites also get padlocks", "Means govt site", "Means free"], 1, "Security ≠ truth.", "Computer & ICT", "Web Evaluation", 2),

// ── Stock Market Basics ──
Q("Sensex tracks 30 companies of exchange:", ["BSE", "NSE Nifty 50", "MCX commodity", "RBI list"], 0, "Nifty = NSE's 50.", "Economy (অর্থনীতি)", "Stock Market Basics", 1),
Q("SEBI's main role:", ["Print shares", "Regulate securities market & protect investors", "Give loans", "Fix share prices daily"], 1, "Securities & Exchange Board (1992 statutory).", "Economy (অর্থনীতি)", "Stock Market Basics", 1),
Q("Demat account holds:", ["Cash only bank locker", "Shares/securities in electronic form", "Gold jewellery physical", "Cheque books"], 1, "CDSL/NSDL depositories.", "Economy (অর্থনীতি)", "Stock Market Basics", 2),
Q("IPO means:", ["Internal price offer insider", "Initial Public Offering — first share sale to public", "Instant payment order", "Insurance plan"], 1, "Listing on exchange follows.", "Economy (অর্থনীতি)", "Stock Market Basics", 1),
Q("'Bull market' means prices generally:", ["Falling", "Rising", "Closed", "Only gold rising"], 1, "Bear = falling (mnemonic animals attack style).", "Economy (অর্থনীতি)", "Stock Market Basics", 1),
Q("Mutual fund's core safety idea:", ["Guaranteed return by law all funds", "Diversification & professional management (still market risk)", "Bank deposit insured equal", "No charges ever"], 1, "'Mutual funds are subject to market risks' disclaimer.", "Economy (অর্থনীতি)", "Stock Market Basics", 2),
Q("Dividend from shares is:", ["Salary", "Share of company profit paid to shareholders", "Loan interest bank", "Tax refund auto"], 1, "Not guaranteed every year.", "Economy (অর্থনীতি)", "Stock Market Basics", 2),
Q("Biggest beginner stock mistake:", ["Learning basics first", "Borrowing money/panic decisions & tips-chasing (FOMO)", "Diversifying", "Long term patience"], 1, "Invest only surplus, never loans.", "Economy (অর্থনীতি)", "Stock Market Basics", 2),

// ── Rabindra Sangeet Paryay ──
Q("Rabindra Sangeet songs are classified by Tagore himself into paryays (phases/themes). 'Puja' paryay songs are:", ["Love songs", "Devotional/spiritual songs", "Season songs", "Patriotic only"], 1, "Gitabitan arranged by Puja, Prem, Prakriti, Swadesh, Anushthanik, Bichitra.", "Bengali (বাংলা)", "Rabindra Sangeet", 2),
Q("'আমার সোনার বাংলা' belongs to which parjay in spirit:", ["Swadesh (patriotic) — written 1905 partition protest", "Prem", "Puja only temple", "Bichitra humour"], 0, "Bangladesh anthem first 10 lines.", "Bengali (বাংলা)", "Rabindra Sangeet", 1),
Q("Prakriti paryay celebrates:", ["Seasons of Bengal (Barsha, Basanta songs)", "War", "City life", "Exams"], 0, "'এসো হে বৈশাখ' nature cycle.", "Bengali (বাংলা)", "Rabindra Sangeet", 1),
Q("Gitabitan is:", ["One poem", "Complete collection of Tagore's ~2,232 songs", "Novel trilogy", "Drama list"], 1, "Organised by paryay & sub-theme.", "Bengali (বাংলা)", "Rabindra Sangeet", 2),
Q("'একলা চলো রে' (যদি তোর ডাক শুনে) is categorised spiritually as:", ["Swadesh/self-reliance anthem", "Prem love duet", "Puja arti", "Children rhyme"], 0, "Gandhi's beloved call for solitary courage.", "Bengali (বাংলা)", "Rabindra Sangeet", 1),
Q("Rabindranath created new ragas/tal experiments; his songs' notation system publication 'Swarabitan' has volumes:", ["Only 1", "60+ volumes of notation", "No notation preserved claim false — Debabrata line", "Only film songs"], 1, "Swarabitan preserves authorised notations.", "Bengali (বাংলা)", "Rabindra Sangeet", 3),
Q("'Bhanusingher Padabali' songs are in language:", ["Sanskrit pure", "Brajabuli (artificial Vaishnav literary tongue)", "Urdu", "English"], 1, "Teen Tagore's Vaishnav pastiche fooled scholars.", "Bengali (বাংলা)", "Rabindra Sangeet", 3),
Q("Which legendary Rabindra Sangeet singer was closely associated with Dakshinee as a teacher?", ["Suchitra Mitra", "Rajeswari Datta", "Rezwana Chowdhury Bannya", "Indrani Sen"], 0, "Suchitra Mitra taught at Dakshinee (founded 1948) and shaped generations of Rabindra Sangeet singers.", "Bengali (বাংলা)", "Rabindra Sangeet", 3),

// ── Hindi Muhavare Advanced ──
Q("'आँखों का तारा होना' मुहावरे का अर्थ:", ["आँख में चोट", "बहुत प्यारा होना", "तारा देखना", "नींद आना"], 1, "प्रिय व्यक्ति के लिए।", "Hindi / हिन्दी", "मुहावरे", 1),
Q("'नौ दो ग्यारह होना' अर्थ:", ["गिनती सीखना", "चुपके से भाग जाना", "नौकरी पाना", "दोस्ती होना"], 1, "रफू चक्कर होना।", "Hindi / हिन्दी", "मुहावरे", 1),
Q("'ईद का चाँद होना':", ["ईद मनाना", "बहुत दिन बाद दिखाई देना", "चाँद देखना धार्मिक", "रात जागना"], 1, "दुर्लभ दर्शन।", "Hindi / हिन्दी", "मुहावरे", 1),
Q("'दाँतों तले उँगली दबाना':", ["दाँत दर्द", "आश्चर्यचकित होना", "भूख लगना", "डरकर भागना"], 1, "हैरानी का भाव।", "Hindi / हिन्दी", "मुहावरे", 2),
Q("'घी के दीये जलाना':", ["पूजा करना केवल", "खुशियाँ मनाना/समृद्धि का उल्लास", "घी बेचना", "अंधेरा करना"], 1, "सफलता पर आनंद।", "Hindi / हिन्दी", "मुहावरे", 1),
Q("'आसमान से बातें करना' (इमारत के लिए):", ["बहुत ऊँचा होना", "बातचीत करना", "तूफान आना", "गर्व करना व्यक्ति के लिए घमंड अलग प्रयोग"], 0, "ऊँचाई का अतिशयोक्तिपूर्ण वर्णन।", "Hindi / हिन्दी", "मुहावरे", 2),
Q("'पेट में चूहे कूदना':", ["बीमारी", "बहुत भूख लगना", "डर लगना", "खुशी"], 1, "भूख की तीव्रता।", "Hindi / हिन्दी", "मुहावरे", 1),
Q("'अपने मुँह मियाँ मिट्ठू बनना':", ["मिठाई खाना", "अपनी प्रशंसा स्वयं करना", "मिट्ठू पालना", "मौन रहना"], 1, "आत्म-प्रशंसा की आदत।", "Hindi / हिन्दी", "मुहावरे", 1),
];
