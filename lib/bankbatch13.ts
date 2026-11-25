/* Apexia · Content Batch 14 — STEP 39. 104 ORIGINAL explained questions
   (13 sections ×8): train-relative speed, fundamental economics of growth,
   soil & agriculture geography, chemical reactions basics, digital payments
   depth, classroom management pedagogy, banking history & NPA. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 39", sourceType: "ORIGINAL", difficulty });

export const batch13Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("Two trains move towards each other at 60 and 40 km/h. Their relative speed is:", ["100 km/h", "20 km/h", "50 km/h", "120 km/h"], 0, "Opposite directions add speeds: 60+40 = 100 km/h.", "Mathematics", "Speed & Distance", 2),
  Q("Same-direction trains at 75 and 50 km/h have relative speed:", ["125 km/h", "25 km/h", "62.5 km/h", "15 km/h"], 1, "Same direction subtracts: 75−50 = 25 km/h.", "Mathematics", "Speed & Distance", 2),
  Q("A 180 m train at 54 km/h crosses a man in:", ["10 sec", "12 sec", "15 sec", "8 sec"], 1, "54 km/h = 15 m/s. Time = 180/15 = 12 sec.", "Mathematics", "Speed & Distance", 3),
  Q("Marked price ₹1,200 with 25% discount sells at:", ["₹900", "₹950", "₹850", "₹1,000"], 0, "1200 × 0.75 = ₹900.", "Mathematics", "Profit & Loss", 1),
  Q("Successive discounts 20% and 10% equal a single discount of:", ["30%", "28%", "25%", "32%"], 1, "Net = 20 + 10 − (20×10/100) = 28%.", "Mathematics", "Profit & Loss", 3),
  Q("If 12 workers build a wall in 15 days, 20 workers will take:", ["9 days", "12 days", "25 days", "6 days"], 0, "Work constant: 12×15 = 180 worker-days; 180/20 = 9 days.", "Mathematics", "Time & Work", 2),
  Q("The mean of first 10 even numbers is:", ["10", "11", "9", "12"], 1, "Even numbers 2..20, mean = (2+20)/2 = 11.", "Mathematics", "Average", 2),
  Q("Value of 3² × 3³ ÷ 3⁴ is:", ["3", "9", "27", "1"], 0, "Exponents: 2+3−4 = 1 → 3¹ = 3.", "Mathematics", "Algebra", 2),

  /* ---------- Reasoning (+8) ---------- */
  Q("If CAT = 24, DOG = 26, then BAT = ?", ["23", "24", "22", "25"], 0, "B2 + A1 + T20 = 23.", "Reasoning", "Coding-Decoding", 2),
  Q("Complete: 10, 100, 200, 310, ?", ["440", "430", "420", "400"], 1, "Gaps: 90, 100, 110 → next gap 120 → 310+120 = 430.", "Reasoning", "Number Series", 3),
  Q("Which word looks exactly the same in a mirror?", ["MOM", "TOP", "BED", "POD"], 0, "M and O are mirror-symmetric and MOM is letter-palindromic, so its mirror image is unchanged. P, B, D and E flip visibly.", "Reasoning", "Mirror Image", 2),
  Q("If 1 Jan was Monday (non-leap), 31 Dec is:", ["Monday", "Tuesday", "Sunday", "Wednesday"], 0, "364 days later = same weekday (52 full weeks).", "Reasoning", "Calendar", 3),
  Q("A boy is 5th from both ends of a queue. Total boys:", ["10", "9", "11", "5"], 1, "5 + 5 − 1 = 9.", "Reasoning", "Ranking", 2),
  Q("South : North :: West : ?", ["East", "South-West", "Left", "Down"], 0, "Opposite directions: West ↔ East.", "Reasoning", "Analogy", 1),
  Q("Statements: All bags are boxes. All boxes are tins. Sure conclusion:", ["All bags are tins", "Some tins are not bags always false", "No bag is tin", "All tins are bags"], 0, "Chain A⊂B⊂C gives All bags are tins.", "Reasoning", "Syllogism", 2),
  Q("Find missing: 2, 6, 12, 20, 30, ?", ["40", "42", "44", "36"], 1, "Gaps 4,6,8,10 → next gap 12 → 42. (Also n²+n pattern.)", "Reasoning", "Number Series", 2),

  /* ---------- English (+8) ---------- */
  Q("Change narration: She said, 'I will help you.'", ["She said that she will help me.", "She said that she would help me.", "She says she would help.", "She said I will help."], 1, "Will → would in indirect speech with past reporting verb.", "English", "Narration", 2),
  Q("Fill in: The train had left before we ___ the station.", ["reach", "reached", "reaching", "have reach"], 1, "Past perfect for earlier action (had left), simple past for later (reached).", "English", "Tenses", 3),
  Q("Synonym of 'Honest' is:", ["Clever", "Truthful", "Rich", "Brave"], 1, "Honest = truthful/sincere.", "English", "Synonyms", 1),
  Q("Idiom: 'To bite the dust' means:", ["Eat soil", "Fail/suffer defeat", "Work hard", "Hide"], 1, "It means to fail or fall (often finally).", "English", "Idioms", 2),
  Q("One word: 'Government by the people, of the people' —", ["Monarchy", "Democracy", "Dictatorship", "Bureaucracy"], 1, "Democracy = rule by the people.", "English", "One Word", 1),
  Q("Correct: 'Each of the students ___ a book.'", ["have", "has", "are having", "were"], 1, "'Each of…' is singular → has.", "English", "Subject-Verb Agreement", 2),
  Q("Fill in article: He is ___ honest man.", ["a", "an", "the", "no article"], 1, "'Honest' starts with a vowel sound (silent h) → an.", "English", "Articles", 2),
  Q("Antonym of 'Victory' is:", ["Win", "Defeat", "Prize", "Glory"], 1, "Victory ↔ defeat.", "English", "Antonyms", 1),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("West Bengal has how many districts after recent reorganisations (approx, as commonly cited in 2024-25)?", ["23", "30", "19", "26"], 0, "23 districts is the standard current figure cited for WB (verify changes officially before exam use).", "GK & WB Special", "WB GK", 2),
  Q("The newest districts like Alipurduar (2014) & Jhargram (2017) show WB's district count:", ["Decreased", "Grew from 19 towards 23", "Stayed 19", "Reached 30"], 1, "Several bifurcations took WB from 19 to 23 districts.", "GK & WB Special", "WB GK", 2),
  Q("Kolkata's 'Tram' first ran (horse-drawn) in:", ["1873", "1902", "1853", "1920"], 0, "Horse trams began 1873; electric trams 1902.", "GK & WB Special", "WB GK", 2),
  Q("The 'Chittaranjan Locomotive Works' is in:", ["Asansol region (Chittaranjan)", "Kharagpur", "Howrah town", "Siliguri"], 0, "CLW at Chittaranjan builds electric locomotives.", "GK & WB Special", "WB GK", 2),
  Q("IISCO Steel Plant is located at:", ["Burnpur (Asansol)", "Durgapur town centre", "Bokaro (Jharkhand)", "Rourkela"], 0, "IISCO (SAIL) is at Burnpur, Asansol.", "GK & WB Special", "Industry", 3),
  Q("'Durgapur' is famed as:", ["Tea city", "Steel City of West Bengal", "Port city", "Silk city"], 1, "Durgapur Steel Plant (SAIL) + alloy steels → 'Steel City'.", "GK & WB Special", "Industry", 2),
  Q("Haldia is famous for:", ["Petrochemicals & port", "Tea auction only", "Coal mining only", "Jute mills only"], 0, "Haldia port + petrochemical complex (Haldia Petrochemicals).", "GK & WB Special", "Industry", 2),
  Q("The 'Farakka Super Thermal Power' plant belongs to:", ["NTPC", "WBPDCL", "DVC", "SAIL"], 0, "Farakka STPS is an NTPC plant in Murshidabad district.", "GK & WB Special", "Industry", 3),

  /* ---------- History (+8) ---------- */
  Q("The 'Lucknow Pact' (1916) united:", ["Congress & Muslim League (joint demands)", "Congress & British", "League & Hindu Mahasabha only", "Princely states"], 0, "Congress-League scheme demanded reforms together; Congress accepted separate electorates.", "History", "Modern India", 3),
  Q("Rowlatt Act (1919) allowed:", ["Free press", "Detention without trial", "Indian judges for all", "Lower taxes"], 1, "It permitted imprisonment without trial — Gandhi called it a 'Black Act'.", "History", "Modern India", 2),
  Q("Jallianwala Bagh massacre happened on:", ["13 April 1919", "15 Aug 1919", "26 Jan 1920", "6 April 1919"], 0, "13 April 1919, Baisakhi day, General Dyer's troops fired on the gathering.", "History", "Modern India", 2),
  Q("The Khilafat Movement was launched to protest treatment of:", ["Turkey's Caliph (Khalifa)", "Egypt king", "Iran Shah", "Afghan Amir"], 0, "Indian Muslims protested the dismantling of the Ottoman Caliphate after WWI.", "History", "Modern India", 3),
  Q("Non-Cooperation Movement began in:", ["1919", "1920", "1922", "1930"], 1, "Launched August 1920 (after Khilafat + Punjab wrongs); withdrawn 1922 after Chauri Chaura.", "History", "Modern India", 2),
  Q("Chauri Chaura incident (1922) led Gandhi to:", ["Start Dandi March", "Withdraw Non-Cooperation Movement", "Call Quit India", "Fast unto death"], 1, "Violence at Chauri Chaura (UP) made Gandhi suspend the movement.", "History", "Modern India", 2),
  Q("The Swaraj Party (1923) was formed by:", ["C. R. Das & Motilal Nehru", "Gandhi & Patel", "Jinnah & Iqbal", "Tilak & Besant"], 0, "'Pro-changers' entered councils to oppose from within.", "History", "Modern India", 3),
  Q("Simon Commission arrived in India in:", ["1927 (appointed) / 1928 (arrived)", "1919", "1935", "1942"], 0, "Appointed Nov 1927, landed Feb 1928 — boycotted for having no Indian member.", "History", "Modern India", 3),

  /* ---------- Indian Polity (+8) ---------- */
  Q("The Union List originally had how many subjects (approx)?", ["97", "66", "47", "100+"], 0, "Originally 97 entries in the Union List (now ~100).", "Indian Polity", "Schedules", 3),
  Q("State List subjects originally numbered:", ["66", "97", "47", "59"], 0, "Originally 66 entries in the State List.", "Indian Polity", "Schedules", 3),
  Q("Concurrent List originally had:", ["47 subjects", "97", "66", "25"], 0, "Originally 47 entries (now 52 after additions).", "Indian Polity", "Schedules", 3),
  Q("Inter-State Council is established under:", ["Art 263", "Art 280", "Art 312", "Art 368"], 0, "Article 263 empowers the President to create it (first set up 1990).", "Indian Polity", "Centre-State", 3),
  Q("Zonal Councils were created by:", ["Constitution", "States Reorganisation Act, 1956", "Finance Act", "Presidential order only"], 1, "Five Zonal Councils are statutory bodies under the 1956 Act.", "Indian Polity", "Centre-State", 3),
  Q("All-India Services can be created under:", ["Art 312", "Art 263", "Art 280", "Art 368"], 0, "Rajya Sabha resolution (2/3) → Parliament creates new AIS (IAS/IPS/IFoS exist).", "Indian Polity", "Services", 3),
  Q("The Sarkaria Commission (1983) examined:", ["Centre-State relations", "Bank reforms", "Election funding", "Police ranks"], 0, "Justice R.S. Sarkaria's commission reviewed federal relations.", "Indian Polity", "Centre-State", 3),
  Q("'Gram Sabha' is defined in:", ["Art 243A", "Art 243G", "Art 243K", "Art 243O"], 0, "Article 243A defines Gram Sabha (village assembly of voters).", "Indian Polity", "Panchayati Raj", 3),

  /* ---------- Geography (+8) ---------- */
  Q("Alluvial soil is most extensively found in:", ["Deccan plateau", "Northern plains & deltas", "Thar desert", "Himalayan rocks"], 1, "River-deposited alluvium covers the Indo-Gangetic plain — India's breadbasket.", "Geography", "Soils", 1),
  Q("Black (regur) soil is best for:", ["Tea", "Cotton", "Jute", "Rice only"], 1, "Self-ploughing black soil of Deccan suits cotton.", "Geography", "Soils", 2),
  Q("Red soil gets its colour from:", ["Iron oxide", "Lime", "Humus", "Salt"], 0, "Iron compounds redden the soil (Tamil Nadu, Karnataka, Odisha parts).", "Geography", "Soils", 2),
  Q("Laterite soil forms due to:", ["Heavy rain & leaching in hot regions", "River floods", "Glaciers", "Volcano ash"], 0, "Intense rainfall washes silica away leaving iron/aluminium-rich laterite.", "Geography", "Soils", 3),
  Q("Soil erosion by wind is severe in:", ["WB delta", "Rajasthan (Thar)", "Kerala coast", "Assam"], 1, "Arid, bare western Rajasthan loses topsoil to wind.", "Geography", "Soils", 2),
  Q("Terrace farming controls erosion in:", ["Plains", "Hilly slopes", "Deserts", "Deltas"], 1, "Steps on slopes slow water flow in hills.", "Geography", "Agriculture", 2),
  Q("'Slash and burn' (jhum) farming is practised in:", ["Punjab", "North-Eastern hill states", "Gujarat", "Delta WB"], 1, "Jhum/shifting cultivation is traditional in NE hills (now discouraged).", "Geography", "Agriculture", 2),
  Q("Zaid crops are sown:", ["June-July", "Between Rabi & Kharif (summer, e.g. watermelon)", "October", "Only winter"], 1, "Short summer season crops (Mar–June): cucumber, watermelon, fodder.", "Geography", "Agriculture", 2),

  /* ---------- General Science (+8) ---------- */
  Q("A chemical change is:", ["Melting ice", "Burning paper (new substances form)", "Cutting wood", "Dissolving salt"], 1, "Burning forms ash/gases — irreversible chemical change; others are physical.", "General Science", "Chemistry", 2),
  Q("Rusting of iron needs:", ["Only water", "Oxygen + moisture", "Only heat", "Nitrogen"], 1, "Iron + O₂ + water → rust (hydrated iron oxide).", "General Science", "Chemistry", 2),
  Q("The chemical formula of common salt is:", ["NaCl", "KCl", "CaCO₃", "NaOH"], 0, "Sodium chloride — NaCl.", "General Science", "Chemistry", 1),
  Q("Baking soda is:", ["Sodium bicarbonate (NaHCO₃)", "Washing soda", "Caustic soda", "Bleaching powder"], 0, "NaHCO₃; washing soda is Na₂CO₃·10H₂O.", "General Science", "Chemistry", 2),
  Q("pH value of pure water is:", ["1", "7 (neutral)", "14", "0"], 1, "pH 7 neutral; below acidic, above basic/alkaline.", "General Science", "Chemistry", 1),
  Q("Litmus turns red in:", ["Base", "Acid", "Neutral salt", "Oil"], 1, "Blue litmus → red in acid; red litmus → blue in base.", "General Science", "Chemistry", 2),
  Q("LPG mainly contains:", ["Methane only", "Propane & butane", "Hydrogen only", "Carbon monoxide"], 1, "Liquefied petroleum gas is propane-butane mix.", "General Science", "Chemistry", 2),
  Q("Dry ice is:", ["Frozen water", "Solid carbon dioxide", "Solid nitrogen", "Ice with salt"], 1, "Solid CO₂ sublimes directly to gas at −78.5°C.", "General Science", "Chemistry", 3),

  /* ---------- Computer Basics (+8) ---------- */
  Q("UPI stands for:", ["United Payment India", "Unified Payments Interface", "Universal Phone Internet", "Union Pay Interface"], 1, "NPCI's UPI enables instant bank-to-bank phone payments.", "Computer Basics", "Technology", 2),
  Q("NPCI is famous for developing:", ["Aadhaar only", "UPI & RuPay", "PAN cards", "Passports"], 1, "National Payments Corporation of India runs UPI, RuPay, IMPS.", "Computer Basics", "Technology", 3),
  Q("A QR payment works without:", ["Phone camera", "Internet cash bundle — QR can be printed paper scanned by phone", "Bank account", "App"], 1, "A printed QR sticker costs nothing; the customer's phone does the work.", "Computer Basics", "Technology", 3),
  Q("'OTP' should be shared with:", ["Bank officer on call", "Nobody — banks never ask OTP", "Delivery agent", "Friend"], 1, "OTP is your digital signature; sharing it authorises fraud.", "Computer Basics", "Cyber Safety", 1),
  Q("The safest place to download apps is:", ["Any APK link on WhatsApp", "Official Play Store/App Store", "Unknown websites", "Bluetooth from strangers"], 1, "Official stores check apps; random APKs often carry malware.", "Computer Basics", "Cyber Safety", 1),
  Q("'Cloud storage' means data stored on:", ["Your phone only", "Remote servers accessed via internet", "Pen drive", "SIM card"], 1, "Cloud = computers in data centres you reach online (Drive, iCloud).", "Computer Basics", "Technology", 2),
  Q("To free phone space safely, first:", ["Delete WhatsApp", "Back up photos to cloud/computer, then delete copies", "Remove system apps", "Format daily"], 1, "Backup-then-delete keeps memories safe while freeing space.", "Computer Basics", "Fundamentals", 2),
  Q("A strong screen lock uses:", ["1234", "Long PIN/biometric + auto-lock", "No lock", "Birthday only"], 1, "Biometrics or long PIN with quick auto-lock protect lost phones.", "Computer Basics", "Cyber Safety", 2),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("Classroom management most improves when:", ["Rules are feared only", "Routines are clear, fair & consistent", "Teacher shouts daily", "No rules"], 1, "Predictable kind routines prevent most discipline problems.", "Child Pedagogy (TET)", "Classroom", 1),
  Q("'Wait time' after asking a question helps because:", ["Wastes time", "More children think & answer better", "Teacher rests", "Only toppers benefit"], 1, "3–5 seconds of silence raises quality & participation (Mary Budd Rowe).", "Child Pedagogy (TET)", "Teaching Methods", 3),
  Q("Asking 'Why do you think so?' is an example of:", ["Closed question", "Probing/open question", "Rote check", "Punishment"], 1, "Probing questions deepen reasoning beyond one-word answers.", "Child Pedagogy (TET)", "Teaching Methods", 2),
  Q("Seating shy children only at the back usually:", ["Helps them", "Reduces their participation further", "Improves marks", "Is RTE rule"], 1, "Inclusive seating (mixed, rotating) draws quiet learners in.", "Child Pedagogy (TET)", "Inclusive Education", 2),
  Q("A lesson plan's first component is usually:", ["Homework", "Learning objectives/outcomes", "Exam marks", "Attendance"], 1, "Objectives decide content, activities & assessment.", "Child Pedagogy (TET)", "Teaching Methods", 2),
  Q("Teaching aids (TLM) are most effective when:", ["Expensive only", "Simple, local & linked to the concept", "Only decorative", "Used yearly once"], 1, "Low-cost local materials make abstract ideas concrete.", "Child Pedagogy (TET)", "Teaching Methods", 1),
  Q("'Blackboard work' quality includes:", ["Tiny writing", "Legible, organised, key points underlined", "Only full-page copying", "No diagrams"], 1, "Clear board organisation becomes students' notes & memory map.", "Child Pedagogy (TET)", "Teaching Methods", 2),
  Q("Homework is most useful when:", ["Very long copying", "Short, purposeful practice with feedback", "Punishment copies", "Only for holidays"], 1, "Brief targeted practice + next-day feedback beats volume.", "Child Pedagogy (TET)", "Assessment", 2),

  /* ---------- Indian Economy (+8) ---------- */
  Q("Bank nationalisation's big phase (14 banks) happened in:", ["1969", "1980 (6 more)", "1991", "1955 SBI"], 0, "1969: 14 major banks nationalised; 1980 added 6.", "Indian Economy", "Banking", 2),
  Q("An NPA (Non-Performing Asset) is a loan:", ["Always profitable", "Not repaid (overdue 90+ days)", "Given to farmers only", "Foreign loan"], 1, "Loans unpaid beyond 90 days turn NPA — bad for bank health.", "Indian Economy", "Banking", 3),
  Q("Priority sector lending targets include:", ["Only big industry", "Agriculture, MSME, weaker sections", "Foreign firms", "Luxury housing"], 1, "Banks must lend a share to priority sectors (agri, small business…).", "Indian Economy", "Banking", 3),
  Q("'Jan Dhan Yojana' (2014) mainly aimed at:", ["Only rich accounts", "Bank account for every household (financial inclusion)", "Only digital gold", "Stock accounts"], 1, "PMJDY opened crores of zero-balance accounts with RuPay & insurance links.", "Indian Economy", "Banking", 2),
  Q("The 'Mudra Yojana' supports:", ["Big corporates only", "Micro/small entrepreneurs' loans (Shishu-Kishore-Tarun)", "Only exporters", "Housing only"], 1, "PMMY refinances micro-enterprise loans up to set limits (categories expanded over time).", "Indian Economy", "Banking", 3),
  Q("ATM stands for:", ["Auto Teller Machine (Automated)", "Any Time Money brand only", "Account Transfer Mode", "Advanced Token Machine"], 0, "Automated Teller Machine — cash without a bank counter.", "Indian Economy", "Banking", 1),
  Q("NEFT/RTGS are used for:", ["Sending money between bank accounts electronically", "Printing notes", "Gold loans", "Only foreign travel"], 0, "NEFT (batch, 24×7 now) & RTGS (large, real-time) move funds.", "Indian Economy", "Banking", 2),
  Q("A 'credit card' differs from debit card because:", ["It is prettier", "Credit card spends bank's money (borrowed); debit spends your balance", "Debit needs no account", "Credit is cash"], 1, "Debit = your money; credit = short loan to repay by due date.", "Indian Economy", "Banking", 2),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'শ্রীকান্ত' উপন্যাসের লেখক:", ["শরৎচন্দ্র চট্টোপাধ্যায়", "বঙ্কিমচন্দ্র", "Rabindranath", "তারাশঙ্কর"], 0, "শরৎচন্দ্রের আত্মজৈবনিক উপন্যাস 'শ্রীকান্ত'।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'দেবদাস' কার রচনা?", ["শরৎচন্দ্র চট্টোপাধ্যায়", "মানিক", "বিভূতিভূষণ", "সুনীল"], 0, "'দেবদাস' (1917) শরৎচন্দ্রের বিখ্যাত উপন্যাস।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("'পল্লীসমাজ' ও 'দত্তা' কার উপন্যাস?", ["শরৎচন্দ্র", "বঙ্কিম", "তারাশঙ্কর", "শরদিন্দু"], 0, "গ্রামবাংলার সমাজচিত্রে শরৎচন্দ্র অদ্বিতীয়।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'অপরাজিত' হলো কোন উপন্যাসের দ্বিতীয় খণ্ড?", ["পথের পাঁচালী", "আরণ্যক", "ইছামতী", "চাঁদের পাহাড়"], 0, "বিভূতিভূষণের অপু-কাহিনি: পথের পাঁচালী → অপরাজিত।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'চাঁদের পাহাড়' কার অভিযান-উপন্যাস?", ["বিভূতিভূষণ বন্দ্যোপাধ্যায়", "শরদিন্দু", "হেমেন্দ্রকুমার রায়", "সুনীল"], 0, "শঙ্করের আফ্রিকা অভিযান — 'চাঁদের পাহাড়' (1937)।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'আরণ্যক' কার রচনা?", ["বিভূতিভূষণ", "তারাশঙ্কর", "মানিক", "সুবোধ ঘোষ"], 0, "ভাগলপুরের জঙ্গল-জীবন নিয়ে 'আরণ্যক'।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'পদ্মানদীর মাঝি' কার উপন্যাস?", ["মানিক বন্দ্যোপাধ্যায়", "তারাশঙ্কর", "শরৎচন্দ্র", "বিভূতিভূষণ"], 0, "কুবের মাঝির জীবন — মানিকের 'পদ্মানদীর মাঝি' (1936)।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'পুতুলনাচের ইতিকথা' কার রচনা?", ["মানিক বন্দ্যোপাধ্যায়", "তারাশঙ্কর", "শরৎচন্দ্র", "জগদীশ গুপ্ত"], 0, "শশী ডাক্তারের গ্রামজীবন — মানিক বন্দ্যোপাধ্যায়ের শ্রেষ্ঠ উপন্যাসগুলির একটি।", "Bengali / বাংলা", "সাহিত্য", 3),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'गोदान' का मुख्य पात्र है:", ["होरी", "धनिया की भूमिका गौण है", "राय साहब ही नायक", "मेहता"], 0, "होरी किसान-जीवन का प्रतिनिधि पात्र है; धनिया उसकी पत्नी।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'गबन' उपन्यास के लेखक:", ["प्रेमचंद", "जैनेंद्र", "यशपाल", "अज्ञेय"], 0, "प्रेमचंद का 'गबन' (1931) रमानाथ की कथा है।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'निर्मला' उपन्यास किस समस्या पर है?", ["दहेज व अनमेल विवाह", "युद्ध", "किसान ऋण केवल", "शिक्षा"], 0, "प्रेमचंद की 'निर्मला' दहेज-प्रथा की त्रासदी दिखाती है।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'सेवासदन' प्रेमचंद का:", ["प्रथम उपन्यासों में एक", "अंतिम नाटक", "काव्य संग्रह", "अनुवाद"], 0, "'सेवासदन' (1918) प्रेमचंद के आरंभिक प्रमुख उपन्यासों में है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'शेखर: एक जीवनी' के लेखक:", ["अज्ञेय", "जैनendra", "इलाचंद्र जोशी", "धर्मवीर भारती"], 0, "अज्ञेय का मनोवैज्ञानिक उपन्यास 'शेखर: एक जीवनी'।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'गुनाहों का देवता' के लेखक:", ["धर्मवीर भारती", "मोहन राकेश", "कमलेश्वर", "राजेंद्र यादव"], 0, "धर्मवीर भारती का प्रसिद्ध उपन्यास (चंदर-सुधा कथा)।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'सारा आकाश' उपन्यास के लेखक:", ["राजेंद्र यादव", "मन्नू भंडारी", "उषा प्रियंवदा", "कृष्णा सोबती"], 0, "राजेंद्र यादव का 'सारा आकाश' मध्यवर्गीय जीवन पर है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'मित्रो मरजानी' की लेखिका:", ["कृष्णा सोबती", "मन्नू भंडारी", "ममता कालिया", "अमृता प्रीतम"], 0, "कृष्णा सोबती की सशक्त नारी-पात्र मित्रो की कथा।", "Hindi / हिन्दी", "साहित्य", 3),
];
