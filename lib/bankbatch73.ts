// Apexia Step 100 — Content Batch 74: discount-profit combos / calendar / prepositions advanced / WB festivals deep / Maratha detailed / Governor scenarios / indicators / Indian awards / portfolio assessment / cyberbullying / bank accounts / Madhusudan / Chhayavad. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch73Questions: BankQ[] = [
// ── Discount & Profit Combos ──
Q("Marked price ₹1,000, discount 20%, then GST-style extra 10% tax on discounted price. Final price:", ["₹880", "₹900", "₹800", "₹920"], 0, "800 × 1.1 = ₹880.", "Maths", "Discount Combos", 2),
Q("Two successive discounts of 10% and 10% equal a single discount of:", ["20%", "19%", "21%", "10%"], 1, "100 → 90 → 81.", "Maths", "Discount Combos", 2),
Q("Cost ₹800, marked 25% above cost, sold at 10% discount. Profit %:", ["15%", "12.5%", "10%", "25%"], 1, "MRP 1,000; SP 900; profit 100/800 = 12.5%.", "Maths", "Discount Combos", 3),
Q("Shopkeeper gives 15% discount and still gains 10%. If cost is ₹680, marked price is:", ["₹800", "₹880", "₹748", "₹850"], 1, "SP = 748; MRP = 748/0.85 = ₹880.", "Maths", "Discount Combos", 3),
Q("Article sold at ₹720 after 20% discount. Marked price:", ["₹900", "₹864", "₹800", "₹950"], 0, "720 / 0.8 = 900.", "Maths", "Discount Combos", 2),
Q("Buy 3 get 1 free is effectively a discount of:", ["33.3%", "25%", "20%", "30%"], 1, "Pay for 3, get 4 → 1/4 free = 25%.", "Maths", "Discount Combos", 2),
Q("Trader marks goods 40% above cost but sells at cost due to discount. Discount % given:", ["40%", "28.57%", "30%", "25%"], 1, "Discount = 40/140 = 28.57%.", "Maths", "Discount Combos", 3),
Q("Loss when SP ₹950, CP ₹1,000, plus ₹50 repair cost added to CP:", ["10% approx (50/1050 = 4.76% loss? SP-CP total = 950−1050 = −100 → 9.52%)", "9.52% loss", "5% loss", "No loss"], 1, "Effective CP ₹1,050; loss ₹100 = 9.52%.", "Maths", "Discount Combos", 3),

// ── Calendar Problems ──
Q("If today is Monday, what day will it be after 100 days?", ["Wednesday", "Tuesday", "Thursday", "Monday"], 0, "100 mod 7 = 2; Monday+2 = Wednesday.", "Reasoning (বুদ্ধিমত্তা)", "Calendar", 2),
Q("2024 is a leap year. How many odd days in a leap year?", ["1", "2", "0", "3"], 1, "366 mod 7 = 2.", "Reasoning (বুদ্ধিমত্তা)", "Calendar", 1),
Q("15 August 2023 was a Tuesday. 15 August 2024 (leap crossing Feb) shifts by:", ["1 day (Wednesday)", "2 days (Thursday, because Feb 29 falls in between)", "0", "Thursday"], 3, "Leap Feb crossed → +2.", "Reasoning (বুদ্ধিমত্তা)", "Calendar", 3),
Q("January has 31 days. If Jan 1 is Friday, Jan 31 is:", ["Saturday", "Sunday", "Monday", "Friday"], 1, "30 days later: 30 mod 7 = 2 → Sunday.", "Reasoning (বুদ্ধিমত্তা)", "Calendar", 2),
Q("Which year is NOT a leap year?", ["2000", "1900", "2024", "2400"], 1, "Century years need divisibility by 400; 1900 fails.", "Reasoning (বুদ্ধিমত্তা)", "Calendar", 2),
Q("A clock day: Republic Day 26 Jan 2025 is Sunday. Gandhi Jayanti 2 Oct 2025 day gap method gives (days between 249):", ["Thursday (249 mod 7 = 4; Sunday+4)", "Friday", "Thursday", "Tuesday"], 2, "Jan26→Oct2 = 249 days ahead.", "Reasoning (বুদ্ধিমত্তা)", "Calendar", 3),
Q("If 1st of a month is Wednesday, the 3rd Saturday falls on:", ["17th", "18th", "19th", "20th"], 1, "First Saturday 4th; third = 18th.", "Reasoning (বুদ্ধিমত্তা)", "Calendar", 2),
Q("How many leap years between 2001 and 2100 (excluding 2100 non-leap)?", ["25", "24", "23", "26"], 1, "2004…2096 = 24 (2100 not leap).", "Reasoning (বুদ্ধিমত্তা)", "Calendar", 3),

// ── Prepositions Advanced ──
Q("She has been suffering ___ fever since Monday.", ["from", "with", "by", "for duration trap since"], 0, "Suffer from an illness.", "English", "Prepositions", 1),
Q("He is good ___ mathematics but weak ___ English.", ["in / in", "at / in", "in / at", "at / at"], 1, "Good at a subject; weak in a subject.", "English", "Prepositions", 2),
Q("The train arrived ___ the station; passengers got ___ the train.", ["in / into", "at / on", "at / in", "in / on"], 1, "Arrive at a station; get on a train.", "English", "Prepositions", 2),
Q("She insisted ___ going with us.", ["for", "on", "to", "with"], 1, "Insist on + verb-ing.", "English", "Prepositions", 2),
Q("He was accused ___ theft and convicted ___ the court.", ["of / by (convicted by court agency)", "for / in place", "of / by", "with / at"], 2, "Accused of; convicted by/of offence distinction.", "English", "Prepositions", 3),
Q("I prefer tea ___ coffee.", ["than", "to", "over than", "from"], 1, "Prefer X to Y.", "English", "Prepositions", 1),
Q("The meeting is ___ 5 pm ___ Friday.", ["at / on", "in / at", "on / in", "at / in"], 0, "At for clock time; on for days.", "English", "Prepositions", 1),
Q("He has lived here ___ 2015 and ___ ten years.", ["for / since", "since / for", "from / since", "since / since"], 1, "Since + point of time; for + duration.", "English", "Prepositions", 1),

// ── WB Festivals Deep ──
Q("Jhulan & Janmashtami celebrations at Nabadwip-Mayapur are tied to:", ["Vaishnav tradition (ISKCON Mayapur world HQ)", "Only Shaiva", "Tribal only", "Vaishnav"], 0, "Chaitanya birthplace pilgrimage.", "West Bengal GK", "WB Festivals", 2),
Q("'Charak' festival (end Chaitra) is dedicated to:", ["Shiva (Gajan-Charak with hooks ritual history)", "Vishnu boat", "Manasa snake mid-monsoon", "Shiva"], 3, "Neel Puja day before.", "West Bengal GK", "WB Festivals", 2),
Q("Manasa Puja & Behula-Lakhindar legend strong in:", ["Monsoon Bengal (snake goddess)", "Winter hills", "Only Assam Bihu", "Manasa"], 3, "Mangalkavya Manasa tradition.", "West Bengal GK", "WB Festivals", 2),
Q("'Poush Mela' at Santiniketan started by:", ["Debendranath Tagore (1894 fair line)", "British collector", "Rabindranath's father tradition continued by Tagore", "Debendranath"], 3, "Baul & crafts fair near Visva-Bharati.", "West Bengal GK", "WB Festivals", 2),
Q("Tusu festival (Makar) of Jangalmahal worships:", ["Tusu goddess (folk maiden deity) by Kudmi & tribal communities", "Durga royal", "Floating lamps for Khwaja Khizr (pir of waters)", "Vaishnav"], 0, "Chhau region harvest songs.", "West Bengal GK", "WB Festivals", 2),
Q("Rash Mela of Cooch Behar & Nabadwip differs: Cooch Behar Rash (Madhan Mohan) started by:", ["Maharaja Nripendra Narayan era tradition (Rash Chakra fair)", "Only ISKCON", "Manasa snake mid-monsoon", "Debendranath"], 0, "200-year fair with giant Rash chakra.", "West Bengal GK", "WB Festivals", 3),
Q("Id-ul-Fitr's biggest Kolkata congregation at:", ["Red Road / Park Circus Maidan area prayers", "Only homes no public", "Eden match", "Red Road"], 3, "Tipu Sultan mosque Nakhoda nearby.", "West Bengal GK", "WB Festivals", 3),
Q("'Bera Bhasan' festival of Murshidabad on Bhagirathi celebrates:", ["Floating lamps for Khwaja Khizr (pir of waters)", "Boat race PT", "Monsoon Bengal (snake goddess)", "Winter hills"], 0, "Nawabi-era syncretic river rite.", "West Bengal GK", "WB Festivals", 3),

// ── Maratha Detailed ──
Q("Shivaji was crowned Chhatrapati in 1674 at:", ["Raigad", "Torna", "Shivneri", "Surat"], 0, "Coronation at Raigad by Gaga Bhatt.", "History (ভারতের ইতিহাস)", "Maratha History", 1),
Q("'Chauth' collected by Marathas was:", ["1/4 of revenue from neighbouring territories for protection", "Religious tax temple", "1/10 sardeshmukhi extra claim pair", "One-fourth"], 0, "Sardeshmukhi extra 10% as deshmukh claim.", "History (ভারতের ইতিহাস)", "Maratha History", 2),
Q("Shivaji's navy bases (Sindhudurg, Vijaydurg) fought mainly:", ["Only British ships 1857 later", "Siddis of Janjira & Portuguese", "French only", "Siddis-Portuguese"], 1, "'Father of Indian Navy' honorific.", "History (ভারতের ইতিহাস)", "Maratha History", 2),
Q("Peshwa system began when Balaji Vishwanath was appointed Peshwa by:", ["Shahu (Chhatrapati at Satara)", "Aurangzeb grant", "British", "Shahu"], 3, "Bhat family hereditary Peshwaship followed.", "History (ভারতের ইতিহাস)", "Maratha History", 2),
Q("Third Battle of Panipat (1761) Marathas fought:", ["Ahmad Shah Abdali", "Babur 1526 first", "British Clive era parallel Bengal", "Abdali"], 3, "Sadashivrao Bhau & Vishwasrao fell.", "History (ভারতের ইতিহাস)", "Maratha History", 1),
Q("Maratha confederacy houses (Scindia, Holkar, Gaekwad, Bhonsle) centred:", ["Only Pune Peshwa direct all", "Gwalior, Indore, Baroda, Nagpur", "Delhi court", "Four houses"], 1, "Peshwa at Pune — pentarchy.", "History (ভারতের ইতিহাস)", "Maratha History", 3),
Q("Treaty of Salbai (1782) between British & Marathas followed:", ["First Anglo-Maratha War", "Third war end 1818", "Plassey", "First war"], 0, "Status quo; Salbai by Mahadji Scindia diplomacy.", "History (ভারতের ইতিহাস)", "Maratha History", 3),
Q("Shivaji's guerrilla warfare in the Sahyadris was called:", ["Ganimi Kava", "Blitzkrieg", "Trench warfare", "Scorched earth"], 0, "Mavala infantry mobility in hill terrain.", "History (ভারতের ইতিহাস)", "Maratha History", 3),

// ── Governor Scenarios ──
Q("The Governor reserves a State bill for the President under Article:", ["200", "201", "213", "356"], 0, "Article 200 covers assent, withholding and reservation.", "Polity (সংবিধান)", "Governor Scenarios", 2),
Q("Governor's ordinance power (Art 213) needs re-approval by state legislature within:", ["6 weeks of reassembly (max life ~6 months+6 weeks)", "1 year auto", "No approval ordinance permanent trap", "6 weeks"], 3, "D.C. Wadhwa re-promulgation condemned.", "Polity (সংবিধান)", "Governor Scenarios", 2),
Q("If no party has majority, Governor invites:", ["Own relative discretion abuse", "Leader most likely to command majority (conventions & floor test)", "Largest single party always binding rule Sarkaria nuance", "Most likely majority"], 1, "Floor test is final arbiter (S.R. Bommai).", "Polity (সংবিধান)", "Governor Scenarios", 3),
Q("Governor nominates to Legislative Council (where exists) from fields (Art 171):", ["Literature, science, art, co-operative movement & social service", "Only film stars quota slang", "Sports quota assembly pair", "Five fields"], 0, "1/6 of LC members nominated.", "Polity (সংবিধান)", "Governor Scenarios", 3),
Q("Governor is chancellor of:", ["Private deemed only by UGC act varies", "State universities (by state laws)", "IITs President visitor pair", "State universities"], 1, "WB university bills debate this role.", "Polity (সংবিধান)", "Governor Scenarios", 2),
Q("The Governor's report recommending President's Rule goes to the:", ["President", "Chief Minister", "Chief Justice", "Vice President"], 0, "Article 356 action is by the President.", "Polity (সংবিধান)", "Governor Scenarios", 1),
Q("Governor can pardon (Art 161) but cannot pardon:", ["State law offences court-martial? Governor cannot pardon death sentence fully (can suspend/commute; only President pardons death (Art 72))", "Any fine", "Death sentence pardon", "Only court martial central"], 2, "Key Art 72 vs 161 difference.", "Polity (সংবিধান)", "Governor Scenarios", 3),
Q("Governor's salary & conditions charged on:", ["Consolidated Fund of State (not voted)", "CM fund", "Governor's home state other", "State CF"], 0, "Art 202 list; emoluments by Art 158 & 2nd Schedule law.", "Polity (সংবিধান)", "Governor Scenarios", 3),

// ── Acids, Bases & Indicators ──
Q("Litmus turns red in:", ["Basic solution blue", "Acidic solution", "Neutral water no change either paper dry confusion", "Acid"], 1, "Blue litmus → red in acid.", "Science (বিজ্ঞান)", "Acids & Bases", 1),
Q("Turmeric solution turns reddish-brown with:", ["Acid lemon", "Base (soap solution)", "Salt water neutral", "Base"], 1, "Natural indicator from kitchen.", "Science (বিজ্ঞান)", "Acids & Bases", 1),
Q("Tooth decay starts when the mouth pH falls below about:", ["7.5", "5.5", "10", "8.5"], 1, "Bacterial acid below pH 5.5 erodes enamel.", "Science (বিজ্ঞান)", "Acids & Bases", 2),
Q("Antacid (milk of magnesia) cures acidity because it is:", ["Strong acid more burn trap", "Mild base Mg(OH)2 neutralising HCl", "Salt", "Base"], 1, "Neutralisation in stomach.", "Science (বিজ্ঞান)", "Acids & Bases", 1),
Q("Farmer treats acidic soil with:", ["Vinegar more acid", "Quicklime/slaked lime (base)", "Common salt neutral no effect useful", "Lime"], 1, "Factory waste acidic effluent also limed.", "Science (বিজ্ঞান)", "Acids & Bases", 2),
Q("Phenolphthalein in a basic solution turns:", ["Colourless", "Pink", "Blue", "Green"], 1, "It stays colourless in acid.", "Science (বিজ্ঞান)", "Acids & Bases", 2),
Q("Acid rain & excess fertiliser acidify soil; China rose indicator turns green in:", ["Base", "Acid magenta pair (dark pink in acid, green in base)", "Base green", "Neutral yellow"], 2, "NCERT activity indicator.", "Science (বিজ্ঞান)", "Acids & Bases", 3),
Q("Baking soda solution nature & use on bee sting (formic acid):", ["Acidic worsens", "Basic mild — soothes (wasp sting acidic vinegar opposite pair in school texts)", "Neutral", "Basic"], 3, "Bee sting acid treated with mild base.", "Science (বিজ্ঞান)", "Acids & Bases", 3),

// ── Indian Awards ──
Q("The highest civilian award of India is the:", ["Padma Vibhushan", "Bharat Ratna", "Padma Bhushan", "Padma Shri"], 1, "Instituted in 1954.", "General Knowledge", "Indian Awards", 1),
Q("Padma awards are announced every year on:", ["Republic Day eve", "Independence Day only gallantry", "2 Oct", "Republic Day"], 3, "Padma Vibhushan > Bhushan > Shri hierarchy.", "General Knowledge", "Indian Awards", 1),
Q("The highest peacetime gallantry award is the:", ["Ashoka Chakra", "Param Vir Chakra", "Kirti Chakra", "Vir Chakra"], 0, "Param Vir Chakra is the wartime equivalent.", "General Knowledge", "Indian Awards", 2),
Q("Dadasaheb Phalke Award is for:", ["Cinema lifetime contribution", "Literature Jnanpith pair", "Sports Khel Ratna", "Cinema"], 3, "First to Devika Rani (1969).", "General Knowledge", "Indian Awards", 1),
Q("The Major Dhyan Chand Khel Ratna is the highest award in:", ["Sports", "Science", "Bravery", "Literature"], 0, "Renamed from Rajiv Gandhi Khel Ratna in 2021.", "General Knowledge", "Indian Awards", 2),
Q("The Jnanpith Award honours excellence in:", ["Literature", "Cinema", "Music", "Painting"], 0, "First winner (1965): G. Sankara Kurup; first Bengali winner Ashapurna Devi (1976).", "General Knowledge", "Indian Awards", 3),
Q("Arjuna Award recognises:", ["Outstanding sportspersons (last years performance)", "Lifetime only Dronacharya coaches", "Journalism", "Sports persons"], 0, "Dronacharya for coaches.", "General Knowledge", "Indian Awards", 2),
Q("Shanti Swarup Bhatnagar Prize is for:", ["Science & technology (CSIR, up to age 45)", "Village panchayat", "Films", "Science"], 0, "India's top science prize.", "General Knowledge", "Indian Awards", 3),

// ── Portfolio Assessment ──
Q("A portfolio in school assessment is:", ["Only marks register", "Purposeful collection of student work showing growth over time", "Bag brand", "Collection of work"], 1, "Best-work + reflection selection.", "Pedagogy (शिक्षाशास्त्र)", "Portfolio Assessment", 1),
Q("Portfolio beats single exam for assessing:", ["Only handwriting speed", "Writing process, art, projects & progress (multiple evidence)", "Nothing valid", "Process skills"], 1, "Authentic assessment tool.", "Pedagogy (शिक्षाशास्त्र)", "Portfolio Assessment", 2),
Q("Student selecting own best work & writing why builds:", ["Copy habit", "Self-assessment & ownership (metacognition)", "Teacher free day no review", "Self reflection"], 1, "Reflection sheet attached.", "Pedagogy (शिक्षाशास्त्र)", "Portfolio Assessment", 2),
Q("Portfolio marking needs:", ["Mood", "Pre-set criteria/rubric shared with students", "Only neat cover marks", "Rubric"], 1, "Avoids decoration bias.", "Pedagogy (शिक्षाशास्त्र)", "Portfolio Assessment", 2),
Q("Digital e-portfolio advantage:", ["Only cost pendrive village no", "Multimedia evidence (audio reading, photos of models) & easy sharing", "No teacher check", "Multimedia"], 1, "Apexia dashboard spirit.", "Pedagogy (शिक्षाशास्त्र)", "Portfolio Assessment", 3),
Q("Anecdotal records by teacher note:", ["Annual marks", "Observed incidents of behaviour/learning with date & context", "Rumours home", "Observations"], 1, "Supports holistic report.", "Pedagogy (शिक्षाशास्त्र)", "Portfolio Assessment", 2),
Q("Checklist vs rating scale: rating scale adds:", ["Only yes-no tick (checklist)", "Degree levels (always-sometimes-never)", "Long essays", "Levels"], 3, "Observation tools family.", "Pedagogy (शिक्षाशास्त्र)", "Portfolio Assessment", 3),
Q("Portfolio conference with parents shows:", ["Only failures", "Child's journey with evidence — parent partnership", "Rank vs others", "Growth evidence"], 1, "Student-led conference model.", "Pedagogy (शिक्षाशास्त्र)", "Portfolio Assessment", 3),

// ── Cyberbullying Response ──
Q("A student is mocked in class WhatsApp group with edited photo. First right step:", ["Forward laugh react", "Don't forward; save evidence, tell teacher/parent, report & block", "Edit teacher photo revenge", "Report & preserve"], 1, "Bystander support matters.", "Computer & ICT", "Cyberbullying", 1),
Q("Cyberbullying complaint can be filed at:", ["cybercrime.gov.in & school/parent & 1930 if fraud linked", "Only foreign HQ mail", "Nowhere law none IT Act sections", "Portal 1930"], 3, "IT Act & IPC/BNS provisions apply.", "Computer & ICT", "Cyberbullying", 2),
Q("If bullied student seems withdrawn, teacher should:", ["Ignore drama teens", "Private supportive talk, involve counsellor/parents, watch safety", "Announce class names instantly no inquiry", "Support & refer"], 1, "Mental-health first.", "Computer & ICT", "Cyberbullying", 2),
Q("Creating fake profile of a classmate is:", ["Prank no harm", "Impersonation — punishable & harmful", "Compliment", "Impersonation offence"], 1, "Identity misuse online.", "Computer & ICT", "Cyberbullying", 1),
Q("Group admin of abusive student group chat can:", ["Claim zero role always any time", "Remove abusive members/posts & is expected to act (admins have responsibility in group rules)", "Sell data", "Admin responsibility"], 2, "Screenshot before deleting for evidence.", "Computer & ICT", "Cyberbullying", 3),
Q("'Block + report + tell' formula fails if victim:", ["Does all fast", "Deletes evidence first in panic (screenshot/record first if safe)", "Tells adult", "Preserve evidence"], 1, "Evidence helps action.", "Computer & ICT", "Cyberbullying", 2),
Q("School cyber-wellness teaching should include:", ["Only coding", "Digital citizenship: empathy, privacy, consent before posting photos", "Hacking tricks cool", "Digital citizenship"], 1, "Consent for photos is core.", "Computer & ICT", "Cyberbullying", 2),
Q("Anonymous confession pages targeting students — healthy peer response:", ["Add gossip", "Refuse participation, report page, support targets", "Guess names fun", "Report & support"], 1, "Starve cruelty of audience.", "Computer & ICT", "Cyberbullying", 3),

// ── Bank Account Types ──
Q("Current account is mainly for:", ["Business daily transactions (no/little interest)", "Students savings interest", "Fixed lock FD", "Business"], 0, "Overdraft facility common.", "Economy (অর্থনীতি)", "Bank Accounts", 1),
Q("Recurring Deposit (RD) suits:", ["One-time lump invest only FD pair", "Monthly small savings building a sum", "Daily business crores", "Monthly RD"], 1, "Salary earners' discipline tool.", "Economy (অর্থনীতি)", "Bank Accounts", 1),
Q("BSBD 'Jan Dhan' account features:", ["Zero-balance basic savings with RuPay card & insurance links", "Only crore balance", "No ATM ever", "Zero balance"], 3, "Financial inclusion backbone (2014).", "Economy (অর্থনীতি)", "Bank Accounts", 2),
Q("NRE vs NRO accounts for NRIs: NRE is for:", ["Foreign earnings (repatriable)", "Indian rental income (NRO)", "Only students India", "Foreign earnings"], 3, "Tax & repatriation rules differ.", "Economy (অর্থনীতি)", "Bank Accounts", 3),
Q("Sweep-in FD linked savings gives:", ["Only locker", "Excess balance auto-earns FD interest with liquidity", "Shares direct", "Auto sweep"], 1, "Best of both for idle cash.", "Economy (অর্থনীতি)", "Bank Accounts", 3),
Q("Joint account 'either or survivor' means:", ["Only first holder forever alive pair", "Any one can operate; survivor continues after death", "Bank owns after", "Either operates"], 1, "Nomination still advised separately.", "Economy (অর্থনীতি)", "Bank Accounts", 2),
Q("Minor account operated by guardian can convert at:", ["Age 10 any type no", "Majority (18) to regular account", "Marriage rule state", "18 years"], 1, "Banks allow minors 10+ limited self-operated accounts.", "Economy (অর্থনীতি)", "Bank Accounts", 3),
Q("Demat account holds:", ["Cash notes vault", "Shares & securities electronically", "Gold physical locker", "Securities"], 0, "Trading account + bank + demat trio.", "Economy (অর্থনীতি)", "Bank Accounts", 2),

// ── Madhusudan Dutt ──
Q("'মেঘনাদবধ কাব্য' (1861) রচয়িতা:", ["মাইকেল মধুসূদন দত্ত", "বঙ্কিম গদ্য", "রবীন্দ্রনাথ বালক বয়স পাঠক", "মধুসূদন"], 3, "অমিত্রাক্ষর ছন্দে রাবণ-পুত্র মহাকাব্য।", "Bengali (বাংলা)", "Madhusudan Dutt", 1),
Q("অমিত্রাক্ষর ছন্দ (Blank verse) বাংলায় প্রবর্তক:", ["মাইকেল মধুসূদন দত্ত", "ঈশ্বরগুপ্ত পূর্ব যুগ", "সুকুমার ছড়া ছন্দ খেলা", "মধুসূদন"], 3, "মিল্টনের আদর্শে তিলোত্তমাসম্ভব।", "Bengali (বাংলা)", "Madhusudan Dutt", 1),
Q("মধুসূদনের সনেট সংকলন 'চতুর্দশপদী কবিতাবলী' লেখা:", ["ভার্সাই, ফ্রান্সে প্রবাসে", "কলকাতা কলেজ ছাত্রাবস্থা", "খ্রিস্টান হয়ে মাদ্রাজ", "ফ্রান্সে"], 3, "বাংলায় সনেটের জনক (পেত্রার্কীয় ধারা)।", "Bengali (বাংলা)", "Madhusudan Dutt", 3),
Q("'বুড় সালিকের ঘাড়ে রোঁ' ও 'একেই কি বলে সভ্যতা' মধুসূদনের কোন ধারার রচনা?", ["প্রহসন", "মহাকাব্য", "উপন্যাস", "গীতিনাট্য"], 0, "সমাজ-ব্যঙ্গের প্রহসন — বাংলা নাটকের প্রথম যুগ।", "Bengali (বাংলা)", "Madhusudan Dutt", 2),
Q("মধুসূদনের প্রথম বাংলা নাটক:", ["শর্মিষ্ঠা (1859)", "কৃষ্ণকুমারী ঐতিহাসিক পরে", "পদ্মাবতী পৌরাণিক", "শর্মিষ্ঠা"], 3, "রত্নাবলী অনুবাদ আগে ইংরেজি মঞ্চে।", "Bengali (বাংলা)", "Madhusudan Dutt", 3),
Q("'বীরাঙ্গনা কাব্য' পত্রকাব্যে মধুসূদন কণ্ঠ দিয়েছেন:", ["পৌরাণিক নারীদের (দুঃশলা, জনা ইত্যাদি বীরাঙ্গনা পত্র)", "শুধু ইংরেজ রানী", "শুধু সীতা একক", "পৌরাণিক নারী"], 0, "ওভিদের হেরোইদস আদর্শে।", "Bengali (বাংলা)", "Madhusudan Dutt", 3),
Q("মধুসূদনের বিখ্যাত আত্মবিলাপ পঙক্তি 'আশার ছলনে ভুলি' কোন কবিতায়?", ["আত্মবিলাপ (চতুর্দশপদী)", "কপোতাক্ষ নদ সনেট জন্মভূমি", "বঙ্গভাষা", "আত্মবিলাপ"], 3, "'কি ফল লভিনু হায়' আক্ষেপ।", "Bengali (বাংলা)", "Madhusudan Dutt", 3),
Q("'কপোতাক্ষ নদ' সনেটে কবির:", ["যশোর জন্মভূমি সাগরদাঁড়ির প্রতি টান", "শুধু নদীবিজ্ঞান", "বিদ্রোহ ঘোষণা রুদ্র", "জন্মভূমি প্রেম"], 0, "'সতত হে নদ, তুমি পড় মোর মনে'।", "Bengali (বাংলা)", "Madhusudan Dutt", 1),

// ── Chhayavad Features ──
Q("छायावाद का काल मुख्यतः माना जाता है:", ["1918-1936", "1850-1900 भारतेंदु पहले", "1943 बाद प्रयोगवाद", "1918-36"], 3, "महायुद्धोत्तर रोमानी वेदना।", "Hindi / हिन्दी", "छायावाद", 1),
Q("छायावाद की प्रमुख विशेषता:", ["केवल राजदरबार वर्णन रीति", "वैयक्तिकता, प्रकृति-मानवीकरण व रहस्यात्मकता", "शुद्ध युद्ध वीर ही दिनकर बाद", "व्यक्ति-प्रकृति"], 1, "'प्रकृति का मानवीकरण' पहचान।", "Hindi / हिन्दी", "छायावाद", 1),
Q("छायावाद के चार स्तंभ:", ["प्रसाद, पंत, निराला, महादेवी", "दिनकर, बच्चन, नागार्जुन, अज्ञेय (बाद पीढ़ी)", "प्रेमचंद गद्य", "चार छायावादी"], 3, "गद्य में महादेवी रेखाचित्र भी।", "Hindi / हिन्दी", "छायावाद", 2),
Q("'छायावाद' नामकरण की चर्चा में शुक्ल की परिभाषा जुड़ी:", ["केवल छाया चित्र फोटो", "रहस्यवाद की काव्य-शैली (प्रतीक-ध्वनि प्रधान) अर्थ में", "प्रेस नाम", "रहस्यात्मक शैली"], 1, "मुकुटधर पांडे के लेखों से शब्द प्रचार।", "Hindi / हिन्दी", "छायावाद", 3),
Q("पंत की 'पल्लव' व 'गुंजन' किस धारा में?", ["छायावाद (प्रकृति के सुकुमार कवि)", "प्रगतिवाद मार्क्स युग बाद की झुकाव", "रीति", "छायावाद"], 3, "'प्रकृति के सुकुमार कवि' पंत।", "Hindi / हिन्दी", "छायावाद", 2),
Q("महादेवी की 'नीरजा' व 'नीहार' में प्रधान भाव:", ["विरह-वेदना व रहस्य (आधुनिक मीरा)", "युद्ध हुंकार", "हास्य व्यंग्य हरिशंकर बाद", "वेदना"], 0, "'मैं नीर भरी दुख की बदली'।", "Hindi / हिन्दी", "छायावाद", 2),
Q("छायावाद में गीतात्मकता व मुक्त छंद का विद्रोह लाए:", ["निराला (मुक्त छंद)", "द्विवेदी खड़ी बोली स्थापित गुरु पहले", "भारतेंदु", "निराला"], 3, "छंद-मुक्ति आंदोलन।", "Hindi / हिन्दी", "छायावाद", 3),
Q("प्रगतिवाद ने छायावाद की आलोचना की कि वह:", ["अत्यंत युद्धप्रिय", "पलायनवादी/अव्यावहारिक (सामाजिक यथार्थ से दूर)", "अश्लील सर्वथा", "पलायन आरोप"], 1, "1936 प्रगतिवादी लेखक संघ (लखनऊ, प्रेमचंद अध्यक्ष)।", "Hindi / हिन्दी", "छायावाद", 3),
];
