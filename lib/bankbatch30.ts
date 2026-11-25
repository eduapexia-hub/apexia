/* Apexia · Content Batch 31 — STEP 57. 104 ORIGINAL explained questions
   (13 sections ×8): profit-loss finale, analogies, active-passive voice,
   WB industry & transport, ancient Bengal, Panchayat depth, ecology,
   Indian books & authors, operating systems, motivation & intelligence,
   WTO-IMF-world trade, Sarat Chandra, Chhayavad. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 57", sourceType: "ORIGINAL", difficulty });

export const batch30Questions: BankQ[] = [
  /* ---------- Mathematics: Profit & Loss (+8) ---------- */
  Q("An article bought for ₹400 is sold for ₹500. Profit % is:", ["25%", "20%", "10%", "30%"], 0, "Profit ₹100 on CP 400 → 25%. Always on CP unless stated.", "Mathematics", "Profit & Loss", 1),
  Q("Selling at ₹360 causes 10% loss. Cost price was:", ["₹400", "₹396", "₹324", "₹380"], 0, "SP = 90% of CP → CP = 360/0.9 = ₹400.", "Mathematics", "Profit & Loss", 2),
  Q("If CP = ₹800 and profit is 12.5%, selling price:", ["₹900", "₹812.50", "₹880", "₹1,000"], 0, "12.5% = 1/8 → profit ₹100 → SP ₹900.", "Mathematics", "Profit & Loss", 2),
  Q("A shopkeeper gives 10% discount on MRP ₹2,000. Selling price:", ["₹1,800", "₹1,900", "₹2,200", "₹1,980"], 0, "2000 − 200 = ₹1,800.", "Mathematics", "Profit & Loss", 1),
  Q("Selling two articles at same price, one at 20% profit & one at 20% loss always results in:", ["Loss of 4%", "No profit no loss trap", "Profit 4%", "Loss 20%"], 0, "Classic rule: always loss = (x/10)² % = 4% for 20.", "Mathematics", "Profit & Loss", 3),
  Q("Marked price ₹500, discount 20%, then profit 25% on cost. Cost price:", ["₹320", "₹400 SP mistaken", "₹375", "₹300"], 0, "SP = 400; SP = 125% of CP → CP = 400/1.25 = ₹320.", "Mathematics", "Profit & Loss", 3),
  Q("An article is sold for ₹720, making a profit of ₹120. The profit percentage is:", ["20%", "16.67%", "25%", "12%"], 0, "CP = 720 − 120 = ₹600; profit% = 120/600 × 100 = 20%. (16.67% is the trap of dividing by SP.)", "Mathematics", "Profit & Loss", 2),
  Q("Dishonest dealer uses 900 g weight for 1 kg while selling at CP price. His gain %:", ["11⅑% (100/900)", "10%", "9%", "12.5%"], 0, "Gain = error/(short weight) = 100/900 = 11.11%.", "Mathematics", "Profit & Loss", 3),

  /* ---------- Reasoning: Analogies (+8) ---------- */
  Q("'Book : Pages' :: 'Wall : ?'", ["Bricks", "Room", "House", "Roof"], 0, "Whole is made of repeated units (pages/bricks).", "Reasoning", "Analogy", 1),
  Q("'Doctor : Hospital' :: 'Teacher : ?'", ["School", "Student person", "Book tool", "Class only room"], 0, "Workplace relation.", "Reasoning", "Analogy", 1),
  Q("'Water : Thirst' :: 'Food : ?'", ["Hunger", "Taste", "Cook", "Plate"], 0, "Need satisfied by the item.", "Reasoning", "Analogy", 1),
  Q("'Lion : Roar' :: 'Snake : ?'", ["Hiss", "Bark dog", "Moo cow", "Trumpet elephant"], 0, "Animal-sound relation.", "Reasoning", "Analogy", 1),
  Q("'3 : 27' :: '5 : ?' (cubes)", ["125", "25 square", "15", "75"], 0, "3³=27 → 5³=125.", "Reasoning", "Analogy", 2),
  Q("'India : Rupee' :: 'Japan : ?'", ["Yen", "Yuan China", "Won Korea", "Ringgit Malaysia"], 0, "Country-currency pairs.", "Reasoning", "Analogy", 1),
  Q("'Kindle : Book' relation is like:", ["Smartphone : Landline", "Pen : Pencil", "Hot : Cold", "Big : Small"], 0, "Modern digital successor vs older form of the same function.", "Reasoning", "Analogy", 3),
  Q("'Odometer : Distance' :: 'Barometer : ?'", ["Pressure", "Temperature thermometer", "Speed speedometer", "Wind anemometer"], 0, "Instrument-measures relation.", "Reasoning", "Analogy", 2),

  /* ---------- English: Active-Passive Voice (+8) ---------- */
  Q("Passive of 'She writes a letter':", ["A letter is written by her", "A letter wrote", "A letter is writing", "Letter written yesterday"], 0, "Present simple passive: is + V3.", "English", "Voice", 1),
  Q("Active of 'The work was done by Ravi':", ["Ravi did the work", "Ravi does yesterday", "Ravi is doing now", "Work did Ravi"], 0, "Past simple active: Ravi did.", "English", "Voice", 1),
  Q("Passive of 'They are playing football':", ["Football is being played by them", "Football plays", "Football was played yesterday", "Football is play"], 0, "Present continuous passive: is being + V3.", "English", "Voice", 2),
  Q("'Open the door' (imperative) passive begins:", ["Let the door be opened", "Door is open state", "You are open", "The door opened itself"], 0, "Imperative passive: Let + object + be + V3.", "English", "Voice", 2),
  Q("Passive of 'He has completed the task':", ["The task has been completed by him", "Task completed yesterday", "Task is complete state", "Task has complete"], 0, "Present perfect passive: has been + V3.", "English", "Voice", 2),
  Q("Which sentence is already passive?", ["The bridge was built in 1943", "Workers built the bridge", "They build bridges", "Build the bridge order"], 0, "was + built (V3) with doer hidden — typical passive use.", "English", "Voice", 1),
  Q("Passive of 'Who taught you English?'", ["By whom were you taught English?", "Who you taught", "Whom taught you passive guess", "You taught by who"], 0, "Who → By whom in passive questions.", "English", "Voice", 3),
  Q("Modal passive: 'You must finish it' →", ["It must be finished by you", "It must finish itself", "It is must finish", "It must finished"], 0, "Modal + be + V3.", "English", "Voice", 2),

  /* ---------- WB Geography: Industry & Transport (+8) ---------- */
  Q("Durgapur is called the 'Steel City of India' (Bengal) due to:", ["Durgapur Steel Plant (SAIL) & alloy steels", "Only coal mines Raniganj nearby", "Tea factories", "Ship building"], 0, "DSP set up with British collaboration in the Damodar valley.", "Geography (WB)", "Industry & Transport", 1),
  Q("Chittaranjan town in WB is famous for:", ["Chittaranjan Locomotive Works (CLW)", "Jute mills river", "Tea auction", "Salt pans"], 0, "CLW (1950) — electric locomotives for Indian Railways.", "Geography (WB)", "Industry & Transport", 2),
  Q("Most of Bengal's jute mills are located along:", ["Banks of the Hooghly", "Damodar only inland", "Teesta north", "Sundarbans creeks"], 0, "Hooghly-side mill towns (Titagarh, Kankinara...) since the 19th century.", "Geography (WB)", "Industry & Transport", 1),
  Q("Kazi Nazrul Islam Airport is at:", ["Andal (near Durgapur, Paschim Bardhaman)", "Bagdogra Siliguri", "Cooch Behar old field", "Malda strip"], 0, "West Bengal's greenfield airport at Andal (Bengal Aerotropolis).", "Geography (WB)", "Industry & Transport", 2),
  Q("The 'Chicken's Neck' corridor near Siliguri connects:", ["Mainland India to the North-East", "Kolkata to Dhaka only", "Bhutan to Bangladesh trade only", "Nepal Terai towns"], 0, "~22 km wide Siliguri Corridor — strategically vital.", "Geography (WB)", "Industry & Transport", 2),
  Q("Haldia is developed mainly as:", ["Petrochemical & port industrial hub", "Tea processing town", "Hill station", "Textile-only city"], 0, "Haldia Petrochemicals + dock complex on the Haldi river.", "Geography (WB)", "Industry & Transport", 1),
  Q("Farakka Super Thermal Power Station belongs to:", ["NTPC", "State WBPDCL only", "DVC Damodar valley", "Private mill"], 0, "NTPC Farakka (Murshidabad) — coal from Rajmahal fields.", "Geography (WB)", "Industry & Transport", 3),
  Q("Bandel–Katwa–Azimganj lines belong to which railway zones in Bengal context — Howrah division is under:", ["Eastern Railway", "South Eastern HQ Garden Reach too Bengal zone pair", "North-East Frontier Siliguri side", "Metro Railway own zone"], 0, "Howrah & Sealdah divisions = Eastern Railway (Fairlie Place HQ Kolkata).", "Geography (WB)", "Industry & Transport", 3),

  /* ---------- History: Ancient Bengal (+8) ---------- */
  Q("The first historically important independent king of Bengal (Gauda) was:", ["Sasanka (early 7th century)", "Gopala elected 750", "Dharmapala Pala", "Ballala Sen"], 0, "Sasanka of Gauda — rival of Harsha & Bhaskaravarman.", "History", "Ancient Bengal", 3),
  Q("The Pala dynasty was founded by Gopala in a unique way:", ["He was elected/chosen by the people-chiefs to end anarchy (matsya-nyaya)", "Hereditary Gupta heir", "Foreign invader", "Priest-appointed monk"], 0, "c. 750 CE — rare 'elected king' tradition in Indian history.", "History", "Ancient Bengal", 3),
  Q("Vikramshila university-monastery was founded by:", ["Dharmapala (Pala king)", "Nalanda's Kumaragupta Gupta era", "Ballal Sen", "Bakhtiyar invader"], 0, "Dharmapala also revived Nalanda patronage; Vikramshila rivalled Nalanda.", "History", "Ancient Bengal", 2),
  Q("Somapura Mahavihara is at:", ["Paharpur (now in Bangladesh, Pala period)", "Nalanda Bihar", "Sarnath UP", "Taxila Pakistan"], 0, "UNESCO site built under Dharmapala-Devapala — Bengal's Buddhist glory.", "History", "Ancient Bengal", 3),
  Q("The Sena dynasty's famous king associated with Kulinism & 'Dan Sagar' patronage:", ["Ballala Sen", "Vijaya Sen founder", "Lakshmana Sena last", "Hemanta Sen early"], 0, "Ballala Sen — social Kulin system & scholarly court.", "History", "Ancient Bengal", 3),
  Q("Bengal under Lakshmana Sena was invaded (1204) by:", ["Ikhtiyar al-Din Muhammad Bakhtiyar Khalji", "Alauddin Khalji Delhi later 1300s", "Babur 1526 Panipat", "Sher Shah 1540"], 0, "Nadia raid 1204 — Turkish rule begins in Bengal.", "History", "Ancient Bengal", 3),
  Q("The Pala kings were patrons mainly of:", ["Buddhism (Mahayana-Vajrayana)", "Only Shaktism", "Jainism mainly Gujarat side", "Zoroastrian"], 0, "Pala era: Nalanda-Vikramshila & Bengal school of art flourished.", "History", "Ancient Bengal", 2),
  Q("'Matsya Nyaya' in the context of Gopala means:", ["Law of the fish — big devour small (anarchy before his election)", "Fishing tax rule", "River law code", "Naval battle name"], 0, "Chaos where the mighty preyed on the weak — ended by choosing Gopala.", "History", "Ancient Bengal", 3),

  /* ---------- Polity: Panchayat & Local Bodies (+8) ---------- */
  Q("The 73rd Amendment (1992) gave constitutional status to:", ["Panchayati Raj (rural local bodies, Part IX)", "Municipalities 74th pair urban", "Tribunals", "Finance Commission 280 other"], 0, "Part IX + Eleventh Schedule (29 subjects).", "Polity (Indian)", "Local Self Government", 1),
  Q("Eleventh Schedule lists how many functional subjects for Panchayats?", ["29", "18 municipalities 12th", "47 state list", "97 union"], 0, "29 subjects (agriculture, water, primary education...).", "Polity (Indian)", "Local Self Government", 2),
  Q("'Gram Sabha' means:", ["Assembly of all registered voters of a village/panchayat area", "Only sarpanches meet", "Block officials", "MLA constituency meet"], 0, "Foundation of direct democracy at village level.", "Polity (Indian)", "Local Self Government", 1),
  Q("State Election Commission conducts elections of:", ["Panchayats & Municipalities", "Lok Sabha ECI does", "Only Rajya Sabha", "President"], 0, "Art 243K: SEC for local bodies; ECI (Art 324) for Parliament/Assemblies.", "Polity (Indian)", "Local Self Government", 2),
  Q("West Bengal reserves what share of Panchayat seats/offices for women (state law)?", ["One-half (50%)", "One-third constitutional floor", "One-fourth", "10%"], 0, "WB raised women's reservation in PRIs to 50% (among leading states).", "Polity (Indian)", "Local Self Government", 3),
  Q("PESA Act 1996 extends Panchayat provisions to:", ["Fifth Schedule (Scheduled/tribal) Areas", "Only cities", "Union Territories only", "Cantonments"], 0, "Panchayats (Extension to Scheduled Areas) — Gram Sabha powers over resources.", "Polity (Indian)", "Local Self Government", 3),
  Q("The three tiers of Panchayati Raj in WB are:", ["Gram Panchayat, Panchayat Samiti, Zilla Parishad", "Only GP & ZP", "GP, Municipality, Corporation mix", "Block, District, Division officials"], 0, "Village-Block-District elected chain.", "Polity (Indian)", "Local Self Government", 1),
  Q("Balwant Rai Mehta Committee (1957) is associated with:", ["Democratic decentralisation — 3-tier Panchayati Raj recommendation", "Police reforms", "Official language", "Bank nationalisation"], 0, "Its report seeded PRIs (first inaugurated in Rajasthan 1959).", "Polity (Indian)", "Local Self Government", 2),

  /* ---------- General Science: Ecology (+8) ---------- */
  Q("The 10% law of energy transfer in food chains was given by:", ["Lindeman", "Darwin evolution", "Haeckel coined ecology word", "Odum textbook"], 0, "Only ~10% energy passes to the next trophic level; rest is lost as heat.", "General Science", "Ecology", 2),
  Q("In a pond ecosystem, phytoplankton are:", ["Producers", "Primary consumers zooplankton next", "Decomposers bacteria", "Top carnivores fish"], 0, "Microscopic algae photosynthesise — pond's producers.", "General Science", "Ecology", 1),
  Q("'Biomagnification' is highest in (DDT case):", ["Top predator (e.g., fish-eating birds)", "Water lowest", "Algae base", "Zooplankton"], 0, "Toxins concentrate up the chain — eggshell-thinning in raptors case.", "General Science", "Ecology", 3),
  Q("Lichens are the best natural indicators of:", ["Air pollution (SO₂ sensitivity)", "Water salinity only", "Soil nitrogen", "Noise pollution"], 0, "Lichens vanish where sulphur dioxide is high.", "General Science", "Ecology", 2),
  Q("The term 'ecosystem' was coined by:", ["Lindeman", "Haeckel", "Arthur Tansley", "Charles Darwin"], 2, "Arthur Tansley coined 'ecosystem' in 1935. (Haeckel coined 'ecology' in 1866.)", "General Science", "Ecology", 3),
  Q("Primary succession on bare rock begins with:", ["Pioneer species like lichens & mosses", "Big trees first", "Grasses only mid stage", "Animals first"], 0, "Lichens weather rock → soil → mosses → herbs → forest.", "General Science", "Ecology", 2),
  Q("Earth's 'lungs' nickname is given (popularly) to:", ["Amazon rainforest", "Sundarbans mangrove largest delta", "Taiga Siberia bigger belt", "Coral reefs"], 0, "Amazon produces huge oxygen & stores carbon (popular phrase).", "General Science", "Ecology", 1),
  Q("Chipko movement (1973, Garhwal) was for:", ["Protecting trees/forests from felling", "River dam only later Tehri", "Wildlife hunting ban", "Mineral mining"], 0, "Villagers (Gaura Devi famous) hugged trees — forest conservation icon.", "General Science", "Ecology", 2),

  /* ---------- General Awareness: Books & Authors (+8) ---------- */
  Q("'The Discovery of India' was written by:", ["Jawaharlal Nehru (in jail, 1944-46)", "Gandhi Hind Swaraj 1909", "Tagore", "Ambedkar"], 0, "Nehru's classic, Ahmednagar fort prison writings.", "General Awareness", "Books & Authors", 1),
  Q("'Guide' and 'Swami and Friends' are by:", ["R. K. Narayan (Maludi creator)", "Raja Rao Kanthapura", "Mulk Raj Anand Untouchable", "Khushwant Singh"], 0, "Narayan's fictional Malgudi — Indian English fiction pillar.", "General Awareness", "Books & Authors", 2),
  Q("'Wings of Fire' is the autobiography of:", ["Dr. A. P. J. Abdul Kalam", "Vikram Sarabhai bio by others", "Homi Bhabha", "Satish Dhawan"], 0, "Missile Man's life story with Arun Tiwari.", "General Awareness", "Books & Authors", 1),
  Q("'Sare Jahan Se Achha' was penned by:", ["Muhammad Iqbal", "Bankim Vande Mataram", "Tagore anthem", "Sarojini Naidu English poet"], 0, "Iqbal (1904) — Tarana-e-Hind.", "General Awareness", "Books & Authors", 2),
  Q("'Annihilation of Caste' (1936) is a work of:", ["Dr. B. R. Ambedkar", "Phule Gulamgiri earlier 1873", "Periyar Self-respect", "Gandhi Harijan editor"], 0, "Undelivered speech turned landmark anti-caste text.", "General Awareness", "Books & Authors", 2),
  Q("'Poverty and Un-British Rule in India' (Drain of Wealth) by:", ["Dadabhai Naoroji", "R. C. Dutt Economic History pair", "M. G. Ranade", "Gokhale"], 0, "Naoroji's drain theory (1901).", "General Awareness", "Books & Authors", 2),
  Q("'My Experiments with Truth' was originally written in:", ["Gujarati (Satya Na Prayogo)", "English directly", "Hindi", "Marathi"], 0, "Gandhi's autobiography, translated by Mahadev Desai.", "General Awareness", "Books & Authors", 2),
  Q("'Malgudi Days' by R. K. Narayan is a:", ["Collection of short stories", "Historical novel", "Poetry collection", "Autobiography"], 0, "Short stories set in Malgudi — later the beloved TV serial by Shankar Nag.", "General Awareness", "Books & Authors", 2),

  /* ---------- Computer: Operating Systems & Files (+8) ---------- */
  Q("The brain/software that manages a computer's hardware is:", ["Operating System (OS)", "Browser", "Compiler only translator", "Antivirus"], 0, "Windows/Linux/Android — the OS runs everything else.", "Computer & IT", "Operating Systems", 1),
  Q("Which is an open-source operating system?", ["Linux", "Windows paid licence", "macOS Apple only", "iOS"], 0, "Linux kernel — free, powers Android & most servers.", "Computer & IT", "Operating Systems", 1),
  Q("File extension '.pdf' opens best in:", ["PDF reader (Acrobat/browser)", "Paint image editor", "Notepad loses format", "Calculator"], 0, "Portable Document Format keeps layout everywhere.", "Computer & IT", "Operating Systems", 1),
  Q("'Booting' means:", ["Starting the computer & loading the OS", "Deleting files", "Connecting printer", "Shutting down"], 0, "Boot process: POST → OS loads into RAM.", "Computer & IT", "Operating Systems", 1),
  Q("Deleted files in Windows first go to:", ["Recycle Bin (recoverable till emptied)", "RAM volatile", "Cloud always auto", "Printer spool"], 0, "Shift+Delete bypasses Bin (permanent delete shortcut).", "Computer & IT", "Operating Systems", 2),
  Q("1 GB equals (in exam convention):", ["1024 MB", "1000 MB exact decimal storage marketing", "512 MB", "100 KB"], 0, "Binary: 1 KB=1024 B, MB=1024 KB, GB=1024 MB.", "Computer & IT", "Operating Systems", 2),
  Q("Which storage is fastest & has no moving parts?", ["SSD", "HDD spinning disks", "CD-ROM optical", "Floppy history"], 0, "Solid State Drive — flash memory speed.", "Computer & IT", "Operating Systems", 2),
  Q("'GUI' stands for:", ["Graphical User Interface", "General User Internet", "Global Utility Index", "Graph Unit Interface"], 0, "Icons/windows/mouse — vs CUI text commands.", "Computer & IT", "Operating Systems", 1),

  /* ---------- Pedagogy: Motivation & Intelligence (+8) ---------- */
  Q("Maslow placed which need at the base of his pyramid?", ["Physiological (food, water, sleep)", "Self-actualisation top", "Esteem stage 4", "Safety second"], 0, "Basic survival first; self-actualisation crowns the hierarchy.", "Pedagogy (Child Dev & Teaching)", "Motivation & Intelligence", 1),
  Q("IQ formula (classic Stern-Terman) is:", ["MA/CA × 100", "CA/MA × 100", "MA + CA", "MA − CA × 10"], 0, "Mental Age ÷ Chronological Age × 100 (average = 100).", "Pedagogy (Child Dev & Teaching)", "Motivation & Intelligence", 2),
  Q("Gardner's theory proposes:", ["Multiple Intelligences (linguistic, spatial, musical...)", "Single g factor only Spearman rival", "Two-factor only", "IQ fixed forever"], 0, "Children can be smart in many different ways — class gold.", "Pedagogy (Child Dev & Teaching)", "Motivation & Intelligence", 2),
  Q("Intrinsic motivation means doing a task:", ["For interest/joy in itself", "Only for prize/money extrinsic", "Out of fear", "For marks only"], 0, "Curiosity-driven learning lasts longest.", "Pedagogy (Child Dev & Teaching)", "Motivation & Intelligence", 1),
  Q("Bandura's 'self-efficacy' is:", ["Belief in one's own capability to succeed at a task", "Actual IQ score", "Teacher's belief only Pygmalion other", "Group marks"], 0, "High self-efficacy → effort & persistence (modelling builds it).", "Pedagogy (Child Dev & Teaching)", "Motivation & Intelligence", 3),
  Q("A child scoring IQ 130 is classed (classic range) as:", ["Very Superior / gifted range", "Average 90-110", "Borderline 70-79", "Below average"], 0, "130+ ≈ top 2% (gifted identification threshold in many systems).", "Pedagogy (Child Dev & Teaching)", "Motivation & Intelligence", 3),
  Q("Sternberg's triarchic theory includes analytical, creative and:", ["Practical intelligence", "Musical Gardner list", "Emotional Goleman", "Spiritual"], 0, "Analytical + Creative + Practical ('street-smart').", "Pedagogy (Child Dev & Teaching)", "Motivation & Intelligence", 3),
  Q("Achievement motivation (n-Ach) concept is linked to:", ["McClelland", "Maslow needs", "Skinner boxes", "Pavlov dogs"], 0, "Need for Achievement — goal-setting, moderate risks, feedback-seeking.", "Pedagogy (Child Dev & Teaching)", "Motivation & Intelligence", 2),

  /* ---------- Economy: World Trade & Bodies (+8) ---------- */
  Q("WTO headquarters is in:", ["Geneva (Switzerland)", "Washington IMF/WB city", "New York UN HQ", "Manila ADB"], 0, "World Trade Organization, Geneva (est. 1995).", "Economy (India)", "World Trade", 1),
  Q("IMF and World Bank were created at:", ["Bretton Woods Conference (1944)", "Geneva WTO round 1995", "Rio Earth Summit 1992", "Bandung 1955"], 0, "1944 twins: IMF (stability) + IBRD/World Bank (development).", "Economy (India)", "World Trade", 2),
  Q("Asian Development Bank (ADB) HQ is at:", ["Manila (Philippines, est. 1966)", "Tokyo Japan funder trap", "Beijing AIIB city", "Delhi"], 0, "ADB Manila; AIIB (2016) is Beijing — pair-trap.", "Economy (India)", "World Trade", 3),
  Q("GATT was replaced by WTO in:", ["1995 (Uruguay Round, Marrakesh)", "1947 GATT born", "2001 Doha round started", "2008 crisis"], 0, "1 Jan 1995 — WTO succeeded GATT 1947.", "Economy (India)", "World Trade", 2),
  Q("'Balance of Payments' records:", ["All economic transactions of a country with the rest of the world", "Only exports of goods", "Government budget", "Bank deposits"], 0, "Current + capital account with the outside world.", "Economy (India)", "World Trade", 2),
  Q("Devaluation of a currency tends to:", ["Make exports cheaper & imports costlier", "Exports costlier reverse", "No trade effect", "Only tourism effect"], 0, "Weaker currency → export competitiveness up, import bill up.", "Economy (India)", "World Trade", 2),
  Q("India's foreign exchange reserves are held and managed by:", ["Reserve Bank of India", "SEBI", "Finance Ministry directly in cash", "NITI Aayog"], 0, "RBI is custodian of India's forex reserves under the RBI Act.", "Economy (India)", "World Trade", 2),
  Q("Special Economic Zones (SEZ) primarily aim to:", ["Boost exports with duty/tax concessions in demarcated enclaves", "Import substitution only", "Farm land banks", "Tourism only"], 0, "India's SEZ Act 2005 (Kandla EPZ 1965 was Asia's early zone).", "Economy (India)", "World Trade", 2),

  /* ---------- Bengali Literature: Sarat Chandra (+8) ---------- */
  Q("‘দেবদাস’ উপন্যাসের রচয়িতা:", ["শরৎচন্দ্র চট্টোপাধ্যায়", "বঙ্কিম বিষবৃক্ষ লেখক", "তারাশঙ্কর", "মানিক"], 0, "দেবদাস (লেখা ১৯০১, প্রকাশ ১৯১৭)—বাংলার চিরায়ত ব্যর্থ-প্রেম আখ্যান।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("‘পথের দাবী’ উপন্যাস নিষিদ্ধ করেছিল ব্রিটিশ সরকার; এর নায়ক:", ["সব্যসাচী", "অপূর্ব কথক", "ভারতী চরিত্র", "গহর"], 0, "পথের দাবী (১৯২৬) বিপ্লবী সব্যসাচীকে নিয়ে—সরকার ১৯২৭-এ নিষিদ্ধ করে।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("‘শ্রীকান্ত’ কোন ধরনের উপন্যাস?", ["আত্মজৈবনিক ধাঁচের ভ্রমণ-কাহিনি (চার পর্ব)", "ঐতিহাসিক রাজকাহিনি", "গোয়েন্দা সিরিজ", "শুধু শিশুসাহিত্য"], 0, "শ্রীকান্ত ও রাজলক্ষ্মী—শরৎচন্দ্রের জীবন-ছাপ উপন্যাস।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("‘মহেশ’ গল্পের কেন্দ্রীয় প্রাণী:", ["গফুরের ষাঁড় মহেশ", "কুকুর ভুলু অন্য গল্প", "ঘোড়া", "হাতি"], 0, "মহেশ—দরিদ্র চাষি গফুর ও তার ষাঁড়ের মর্মস্পর্শী গল্প।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("‘পরিণীতা’ (১৯১৪) উপন্যাসের নায়িকা:", ["ললিতা", "পারো দেবদাশের", "বিনোদিনী চোখের বালি", "কাদম্বিনী"], 0, "ললিতা ও শেখর—পরিণীতা পরে চলচ্চিত্রে বিখ্যাত।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("শরৎচন্দ্রকে জনপ্রিয়ভাবে বলা হয়:", ["কথাশিল্পী / অমর কথাশিল্পী", "সাহিত্যসম্রাট বঙ্কিম", "কবিগুরু", "বিদ্রোহী কবি নজরুল"], 0, "সাধারণ মানুষের জীবন-কথার জাদুকর—‘অমর কথাশিল্পী’।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("‘চরিত্রহীন’ উপন্যাস প্রকাশিত হয়:", ["১৯১৭ সালে", "১৮৮২ আনন্দমঠ", "১৯৩৬ গোদান হিন্দি", "১৯৫৫ পথের পাঁচালী ছবি"], 0, "চরিত্রহীন (১৯১৭)—কিরণময়ী-সাবিত্রীদের নিয়ে বিতর্কিত উপন্যাস।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("‘রামের সুমতি’ শরৎচন্দ্রের কোন ধরনের রচনা?", ["ছোটগল্প (শিশুমনস্তত্ত্ব)", "মহাকাব্য", "নাটক", "প্রবন্ধ"], 0, "রাম ও তার ‘সুমতি’ ছাগল—শিশুমনের স্নেহময় ছবি।", "Bengali / বাংলা", "সাহিত্য", 2),

  /* ---------- Hindi Literature: Chhayavad (+8) ---------- */
  Q("छायावाद के चार स्तंभ माने जाते हैं:", ["प्रसाद, पंत, निराला, महादेवी", "प्रेमचंद कथा सम्राट अलग विधा", "दिनकर राष्ट्रकवि बाद", "बच्चन हालावाद"], 0, "छायावाद (लग. 1920-36) के ये चार महाकवि।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'कामायनी' (1936) के रचयिता:", ["जयशंकर प्रसाद", "पंत के पल्लव अन्य", "निराला", "महादेवी नीरजा"], 0, "कामायनी — छायावाद का महाकाव्य, मनु-श्रद्धा-इड़ा प्रतीक।", "Hindi / हिन्दी", "साहित्य", 1),
  Q("'राम की शक्तिपूजा' किसकी लंबी कविता है?", ["सूर्यकांत त्रिपाठी 'निराला'", "प्रसाद आंसू", "पंत गुंजन", "दिनकर कुरुक्षेत्र अन्य विधा"], 0, "निराला की ओजस्वी महाकाव्यात्मक कविता।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("महादेवी वर्मा के काव्य-संग्रह 'यामा' को मिला:", ["ज्ञानपीठ (1982, हिंदी की प्रथम महिला ज्ञानपीठ विजेता)", "साहित्य अकादेमी केवल", "पद्मश्री केवल", "नोबेल नामांकन लोककथा"], 0, "महादेवी — आधुनिक मीरा; यामा उनका संकलित काव्य।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'झरना' व 'आंसू' किसके काव्य हैं?", ["जयशंकर प्रसाद", "पंत प्रकृति कवि", "निराला", "महादेवी"], 0, "प्रसाद के प्रारंभिक छायावादी काव्य-संग्रह।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("सुमित्रानंदन पंत को 'प्रकृति का सुकुमार कवि' कहा जाता है; उनका संग्रह है:", ["पल्लव", "कामायनी प्रसाद", "सरोज-स्मृति निराला आत्मकथा", "नीरजा महादेवी"], 0, "पल्लव (1928) — छायावाद की घोषणा-पत्र सरीखी भूमिका सहित।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("निराला की 'सरोज-स्मृति' किस पर लिखी शोक-कविता है?", ["अपनी पुत्री सरोज की मृत्यु पर", "पत्नी मनोहरा स्मृति अलग भाव", "मित्र प्रसाद", "गांधी"], 0, "हिंदी की सर्वश्रेष्ठ शोकगीतियों में एक (1935)।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'छायावाद' नाम की व्युत्पत्ति आलोचक मुकुटधर पांडेय के 1920 लेख से जुड़ी मानी जाती है; इस युग की प्रमुख प्रवृत्ति:", ["आत्मानुभूति, प्रकृति-मानवीकरण व गेयता", "केवल युद्धवीरता", "शुद्ध राजनीति नारा", "वैज्ञानिक निबंध"], 0, "छाया-सा सूक्ष्म भाव — छायावाद की आत्मा यही है।", "Hindi / हिन्दी", "साहित्य", 3),
];
