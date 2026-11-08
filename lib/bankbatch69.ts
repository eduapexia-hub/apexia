// Apexia Step 96 — Content Batch 70: compound interest advanced / ranking puzzles / synonyms / Bengal rivers / Gupta age / Panchayat scenarios / cell organelles / women freedom fighters / NEP classroom / cloud storage / employment schemes / Sarat Chandra / Premchand deep. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch69Questions: BankQ[] = [
// ── Compound Interest Advanced ──
Q("CI on ₹10,000 at 10% p.a. for 2 years is:", ["₹2,000", "₹2,100", "₹2,200", "₹1,900"], 1, "10,000 × 1.1² = 12,100; interest = 2,100.", "Maths", "Compound Interest", 1),
Q("Difference between CI and SI on ₹8,000 at 10% for 2 years:", ["₹80", "₹0", "₹160", "₹800"], 0, "For 2 years, diff = P(r/100)² = 8,000 × 0.01 = ₹80.", "Maths", "Compound Interest", 2),
Q("A sum doubles in 5 years at CI. In how many years will it become 8 times?", ["10 years", "15 years", "20 years", "40 years"], 1, "8 = 2³, so 3 doubling periods = 15 years.", "Maths", "Compound Interest", 3),
Q("₹5,000 at 20% p.a. compounded half-yearly for 1 year gives CI:", ["₹1,000", "₹1,050", "₹1,100", "₹1,200"], 1, "Rate 10% per half-year: 5,000 × 1.1² = 6,050; CI = 1,050.", "Maths", "Compound Interest", 3),
Q("CI for 3rd year alone on ₹10,000 at 10% is:", ["₹1,000", "₹1,100", "₹1,210", "₹1,331"], 2, "Amount after 2 yrs 12,100; 10% of that = ₹1,210.", "Maths", "Compound Interest", 3),
Q("If CI (2 yrs, 10%) is ₹420, principal is:", ["₹2,000", "₹1,800", "₹2,100", "₹4,200"], 0, "420 = P × 0.21 → P = 2,000.", "Maths", "Compound Interest", 2),
Q("Population 50,000 grows 4% yearly. After 2 years:", ["54,000", "54,080", "53,900", "54,500"], 1, "50,000 × 1.04² = 54,080.", "Maths", "Compound Interest", 2),
Q("Amount ₹12,100 in 2 yrs at 10% CI. Principal was:", ["₹10,000", "₹11,000", "₹10,500", "₹9,800"], 0, "12,100 / 1.21 = 10,000.", "Maths", "Compound Interest", 2),

// ── Ranking Puzzles ──
Q("In a class of 40, Rina is 15th from top. Her rank from bottom is:", ["25th", "26th", "24th", "15th"], 1, "40 − 15 + 1 = 26th.", "Reasoning (বুদ্ধিমত্তা)", "Ranking", 1),
Q("A is 7th from left and 12th from right in a row. Total persons:", ["19", "18", "17", "20"], 1, "7 + 12 − 1 = 18.", "Reasoning (বুদ্ধিমত্তা)", "Ranking", 1),
Q("In a queue, M is 9th from front and 14th from back. Total:", ["23", "22", "21", "24"], 1, "9 + 14 − 1 = 22.", "Reasoning (বুদ্ধিমত্তা)", "Ranking", 1),
Q("Rahul is 20th from top in 35 students. From bottom he is:", ["15th", "16th", "14th", "17th"], 1, "35 − 20 + 1 = 16th.", "Reasoning (বুদ্ধিমত্তা)", "Ranking", 2),
Q("Two boys swap seats: A was 8th from left, after swap takes B's seat which was 20th from right. New position of A from left in 30-row (B was... if B sat 11th from left):", ["11th from left", "20th", "8th", "Cannot say"], 0, "After swap A sits where B sat = 11th from left (consistent: 11+20−1=30).", "Reasoning (বুদ্ধিমত্তা)", "Ranking", 3),
Q("Sita ranks 10th in a class of 50 girls. Percentage of girls below her roughly:", ["80%", "20%", "10%", "90%"], 0, "40 of 50 below = 80%.", "Reasoning (বুদ্ধিমত্তা)", "Ranking", 2),
Q("In a 52-card merit list... A tree is 5th from either end of an avenue row. Total trees:", ["10", "9", "11", "5"], 1, "5 + 5 − 1 = 9.", "Reasoning (বুদ্ধিমত্তা)", "Ranking", 1),
Q("Mohan is 17th from left and 25th from right. If 8 more join at the back (right side), his right rank becomes:", ["25th", "33rd", "17th", "31st"], 1, "Right-side count grows by 8 → 33rd from right.", "Reasoning (বুদ্ধিমত্তা)", "Ranking", 3),

// ── Synonyms Advanced ──
Q("Synonym of CANDID:", ["Frank", "Cunning", "Sweet", "Timid"], 0, "Candid = open and honest.", "English", "Synonyms", 1),
Q("Synonym of ABANDON:", ["Keep", "Leave", "Build", "Praise"], 1, "Abandon = give up completely.", "English", "Synonyms", 1),
Q("Synonym of TRANSPARENT:", ["Opaque", "Clear", "Costly", "Fragile"], 1, "Transparent = see-through; also honest in usage.", "English", "Synonyms", 2),
Q("Synonym of HOSTILE:", ["Friendly", "Unfriendly", "Neutral", "Curious"], 1, "Hostile = showing opposition.", "English", "Synonyms", 1),
Q("Synonym of ADEQUATE:", ["Insufficient", "Sufficient", "Excellent always", "Scarce"], 1, "Adequate = enough for the need.", "English", "Synonyms", 2),
Q("Synonym of COMMENCE:", ["End", "Begin", "Delay", "Repeat"], 1, "Commence = start (formal).", "English", "Synonyms", 1),
Q("Synonym of VIGILANT:", ["Careless", "Watchful", "Sleepy", "Weak"], 1, "Vigilant = alert to danger.", "English", "Synonyms", 2),
Q("Synonym of HAZARD:", ["Safety", "Danger", "Prize", "Health"], 1, "Hazard = risk or danger.", "English", "Synonyms", 2),

// ── Bengal Rivers Detailed ──
Q("The Bhagirathi river originates at:", ["Devprayag", "Gaumukh (Gangotri glacier)", "Yamunotri", "Mana"], 1, "Gaumukh is the Ganga source; Bhagirathi name continues to Devprayag.", "West Bengal GK", "Bengal Rivers", 1),
Q("Farakka Barrage (1975) mainly diverts Ganga water into:", ["Damodar", "Bhagirathi-Hooghly", "Teesta", "Mahananda"], 1, "To flush Kolkata port silt — Bangladesh water-sharing followed (1996 treaty).", "West Bengal GK", "Bengal Rivers", 2),
Q("Damodar Valley Corporation (1948) was modelled on:", ["TVA of USA", "Nile authority", "Danube commission", "Murray plan"], 0, "First river-valley corporation of India ('Sorrow of Bengal' tamed).", "West Bengal GK", "Bengal Rivers", 2),
Q("Teesta river dispute is between India and:", ["Nepal", "Bangladesh", "Bhutan", "China only origin"], 1, "Sharing of Teesta waters (WB-Bangladesh) unresolved politically.", "West Bengal GK", "Bengal Rivers", 2),
Q("The Jalangi and Mathabhanga are distributaries in which delta district landscape?", ["Nadia-Murshidabad", "Darjeeling", "Purulia", "Bankura"], 0, "Moribund delta rivers of Nadia.", "West Bengal GK", "Bengal Rivers", 3),
Q("Kangsabati (Kansai) reservoir at Mukutmanipur serves:", ["Kolkata drinking only", "Bankura-Purulia irrigation (largest earthen dam area)", "Siliguri", "Port"], 1, "Second-largest earthen dam of India claim at Mukutmanipur.", "West Bengal GK", "Bengal Rivers", 3),
Q("Subarnarekha river rises in Chotanagpur and flows through WB into:", ["Bay of Bengal (Odisha coast)", "Hooghly", "Brahmaputra", "Damodar merge"], 0, "Tri-state river: Jharkhand, WB, Odisha.", "West Bengal GK", "Bengal Rivers", 3),
Q("North Bengal's 'Terai-Duars' rivers (Torsa, Jaldhaka, Raidak) flow from:", ["Himalayas/Bhutan hills", "Chotanagpur", "Meghalaya", "Vindhya"], 0, "Flash-flood prone Himalayan foothill rivers.", "West Bengal GK", "Bengal Rivers", 2),

// ── Gupta Age ──
Q("The 'Golden Age' Gupta emperor with Allahabad (Prayaga) Prashasti by Harisena:", ["Samudragupta", "Chandragupta I", "Kumaragupta", "Skandagupta"], 0, "'Napoleon of India' (V.A. Smith) — prashasti lists conquests.", "History (ভারতের ইতিহাস)", "Gupta Age", 1),
Q("Zero & decimal system flourished; 'Aryabhatiya' (499 CE) written by:", ["Aryabhata (Gupta era)", "Brahmagupta 7th c later", "Bhaskara II", "Varahamihira court pair"], 0, "Aryabhata I under Gupta age.", "History (ভারতের ইতিহাস)", "Gupta Age", 2),
Q("Fa-Hien visited India during reign of:", ["Chandragupta II Vikramaditya", "Harsha later Hiuen Tsang pair", "Ashoka", "Kanishka"], 0, "Chinese pilgrim Fa-Hien (399-414 CE).", "History (ভারতের ইতিহাস)", "Gupta Age", 1),
Q("Nalanda University was founded under patronage of:", ["Kumaragupta I", "Pushyamitra", "British", "Pala only revival confusion"], 0, "Kumaragupta I (5th c.) founded Nalanda Mahavihara.", "History (ভারতের ইতিহাস)", "Gupta Age", 2),
Q("Gupta land revenue standard rate often cited as:", ["1/6 of produce (shadbhaga)", "Half", "1/2 plus", "No tax"], 0, "Bhaga = one-sixth king's share.", "History (ভারতের ইতিহাস)", "Gupta Age", 3),
Q("Iron Pillar of Delhi (rust-resistant) belongs to era of:", ["Chandragupta II (Chandra inscription)", "Ashoka iron no", "Akbar", "Qutbuddin casting claim"], 0, "Metallurgy marvel at Mehrauli.", "History (ভারতের ইতিহাস)", "Gupta Age", 2),
Q("Kalidasa's 'Abhijnanashakuntalam' — Gupta court tradition links him to:", ["Vikramaditya's nine gems (Navaratna)", "Harsha court Bana separate", "Akbar court", "No court"], 0, "Navaratna legend of Chandragupta II.", "History (ভারতের ইতিহাস)", "Gupta Age", 1),
Q("Gupta administration: 'Kumaramatya' were:", ["High officials (cumulative offices)", "Village heads only", "Army elephants", "Tax-free lands term brahmadeya pair"], 0, "Hereditary tendencies grew in offices.", "History (ভারতের ইতিহাস)", "Gupta Age", 3),

// ── Panchayat Scenarios Detailed ──
Q("A Gram Sabha meeting has no quorum. The Sarpanch should:", ["Decide alone at home", "Adjourn & re-convene meeting per rules", "Cancel panchayat year", "Fine all villagers"], 1, "Quorum protects collective decisions (state rules specify).", "Polity (সংবিধান)", "Panchayat Scenarios", 2),
Q("Social audit of MGNREGA works is conducted by:", ["Contractor", "Gram Sabha", "BDO alone at desk", "Bank"], 1, "Community verifies muster rolls & works.", "Polity (সংবিধান)", "Panchayat Scenarios", 2),
Q("If Panchayat Secretary refuses to record a birth, citizen can approach:", ["Only CM house", "BDO / Registrar hierarchy & grievance portal (birth registration is legal right)", "Police FIR always first", "Give up"], 1, "Registration of Births & Deaths Act duty.", "Polity (সংবিধান)", "Panchayat Scenarios", 3),
Q("Women's reservation in WB Panchayats is:", ["33% union norm", "50% in West Bengal", "10%", "None"], 1, "WB raised it to 50% (2010 amendment).", "Polity (সংবিধান)", "Panchayat Scenarios", 2),
Q("Panchayat funds come from (correct combo):", ["Only own taxes small", "State/Central Finance Commission grants + own revenue + scheme funds", "Foreign loans direct", "MLA salary"], 1, "15th FC tied grants for water-sanitation.", "Polity (সংবিধান)", "Panchayat Scenarios", 2),
Q("'Gram Panchayat Development Plan' (GPDP) is prepared with:", ["Only engineers", "People's Plan campaign — Gram Sabha priorities (Sabki Yojana Sabka Vikas)", "DM alone", "Contractor survey"], 1, "Bottom-up planning ideal.", "Polity (সংবিধান)", "Panchayat Scenarios", 3),
Q("Panchayat Samiti works at level of:", ["District (ZP)", "Block", "Village only GP", "State"], 1, "Middle tier of three-tier system.", "Polity (সংবিধান)", "Panchayat Scenarios", 1),
Q("No-confidence motion against Pradhan requires:", ["One member wish", "Special majority & procedure under state Panchayat Act", "Governor order", "Court case always"], 1, "Democratic removal with safeguards.", "Polity (সংবিধান)", "Panchayat Scenarios", 3),

// ── Cell Organelles ──
Q("Mitochondria is called powerhouse because it produces:", ["DNA only", "ATP energy", "Proteins ribosome pair", "Cell wall"], 1, "Cellular respiration site.", "Science (বিজ্ঞান)", "Cell Biology", 1),
Q("Ribosomes are the site of:", ["Protein synthesis", "Photosynthesis", "Digestion waste lysosome", "Storage vacuole"], 0, "Found free & on rough ER.", "Science (বিজ্ঞান)", "Cell Biology", 1),
Q("Control centre of cell containing DNA:", ["Nucleus", "Mitochondria power", "Golgi", "Lysosome"], 0, "Nucleus directs all activities.", "Science (বিজ্ঞান)", "Cell Biology", 1),
Q("'Suicidal bags' of cell:", ["Lysosomes", "Ribosomes", "Chloroplast", "Vacuole"], 0, "Digestive enzymes can digest own cell.", "Science (বিজ্ঞান)", "Cell Biology", 1),
Q("Chlorophyll in chloroplast helps plant to:", ["Respire only night", "Photosynthesise", "Absorb water root hair", "Reproduce"], 1, "Green pigment traps sunlight.", "Science (বিজ্ঞান)", "Cell Biology", 1),
Q("Cell wall in plants is mainly made of:", ["Protein", "Cellulose", "Fat", "Chitin fungi pair"], 1, "Rigid protective layer (absent in animals).", "Science (বিজ্ঞান)", "Cell Biology", 2),
Q("Golgi apparatus function:", ["Packaging & dispatch of proteins", "Energy ATP", "DNA store", "Suicide"], 0, "Post office of the cell.", "Science (বিজ্ঞান)", "Cell Biology", 2),
Q("Selectively permeable barrier of cell:", ["Cell membrane (plasma membrane)", "Cell wall fully open pores plant", "Nucleus pore only", "Cytoplasm jelly"], 0, "Controls entry & exit.", "Science (বিজ্ঞান)", "Cell Biology", 2),

// ── Women Freedom Fighters of India ──
Q("Rani Lakshmibai's original name & Jhansi connection:", ["Manikarnika (Manu), queen of Jhansi", "Ahilyabai Holkar Indore pair", "Begum Hazrat Lucknow", "Matangini Bengal"], 0, "1857 icon 'Khub ladi mardani'.", "History (ভারতের ইতিহাস)", "Women Freedom Fighters", 1),
Q("Sarojini Naidu was first Indian woman to:", ["Become Governor (UP) & Congress president (1925 Kanpur)", "Fly plane", "Win Nobel", "Vote London"], 0, "'Nightingale of India' (Bharat Kokila).", "History (ভারতের ইতিহাস)", "Women Freedom Fighters", 2),
Q("Kasturba Gandhi's role remembered in:", ["Only home symbol silencing", "Satyagrahas (South Africa to Quit India) & constructive work", "Army", "Business"], 1, "'Ba' pillar beside Bapu.", "History (ভারতের ইতিহাস)", "Women Freedom Fighters", 2),
Q("Bhikaiji Cama hoisted early Indian flag abroad at:", ["Stuttgart, Germany (1907)", "London 1857", "Tokyo", "New York UN 1947 Vijayalakshmi pair"], 0, "'Mother of Indian Revolution' (based Paris).", "History (ভারতের ইতিহাস)", "Women Freedom Fighters", 2),
Q("Kamaladevi Chattopadhyay pioneered revival of:", ["Only dance abroad", "Handicrafts & cooperatives (post-freedom) + Salt Satyagraha participant", "Film", "Railways"], 1, "Padma Vibhushan craft revivalist.", "History (ভারতের ইতিহাস)", "Women Freedom Fighters", 3),
Q("Usha Mehta ran underground:", ["Navy radio ship", "Congress Radio (1942 Quit India)", "Newspaper press only legal", "Rail signal"], 1, "Secret broadcasts from Bombay.", "History (ভারতের ইতিহাস)", "Women Freedom Fighters", 3),
Q("Sucheta Kripalani became first woman Chief Minister of:", ["Uttar Pradesh (1963)", "Delhi Sushma later", "WB no woman CM yet", "Assam Anwara acting pair trap"], 0, "Also sang Vande Mataram in Constituent Assembly 14 Aug 1947.", "History (ভারতের ইতিহাস)", "Women Freedom Fighters", 3),
Q("Lakshmi Sahgal commanded INA's:", ["Jhansi Regiment (women's regiment)", "Navy wing none", "Air wing", "Medical only separate INA had"], 0, "Captain Lakshmi of Azad Hind Fauj.", "History (ভারতের ইতিহাস)", "Women Freedom Fighters", 1),

// ── NEP in Classroom ──
Q("NEP 2020 school structure replaces 10+2 with:", ["5+3+3+4", "8+4", "6+4+2", "Only boards"], 0, "Foundational 5 (3-8 yrs) to Secondary 4.", "Pedagogy (शिक्षाशास्त्र)", "NEP Classroom", 1),
Q("Mother tongue/home language as medium recommended till at least:", ["Class 1", "Grade 5 (preferably 8)", "Class 12 English must law opposite", "Never"], 1, "Three-language formula continues flexibly.", "Pedagogy (शिक्षाशास्त्र)", "NEP Classroom", 1),
Q("'Bagless days' & vocational exposure from class:", ["6 (internship with local artisans idea)", "12 only job end", "1 toddler tools danger", "Never in NEP"], 0, "Bagless days in grades 6-8.", "Pedagogy (शिक्षाशास्त्र)", "NEP Classroom", 2),
Q("PARAKH under NEP/NCERT is:", ["Exam fear centre", "National assessment centre for standard-setting & holistic report cards", "Private board", "Sports body"], 1, "360-degree holistic progress card.", "Pedagogy (शिक्षाशास्त्र)", "NEP Classroom", 2),
Q("NEP target GER in higher education by 2035:", ["26%", "50%", "35% school", "100% promise law"], 1, "From ~27% toward 50%.", "Pedagogy (शिक्षाशास्त्र)", "NEP Classroom", 3),
Q("Foundational literacy mission NIPUN Bharat targets Class 3 children to achieve:", ["Coding apps", "Reading with understanding & numeracy (FLN by 2026-27 mission)", "English only", "Cursive only"], 1, "Lakshya per grade defined.", "Pedagogy (शिक्षाशास्त्र)", "NEP Classroom", 2),
Q("Multidisciplinary higher education: NEP phases out:", ["All colleges", "Single-stream institutions toward large multidisciplinary universities", "Degrees", "Exams forever"], 1, "4-year UG with multiple entry-exit & ABC credits.", "Pedagogy (शिक्षाशास्त्र)", "NEP Classroom", 3),
Q("Teacher education minimum by 2030 per NEP:", ["6-month cert", "4-year integrated B.Ed", "Only MA", "No training direct"], 1, "ITEP in multidisciplinary institutions.", "Pedagogy (शिक्षाशास्त्र)", "NEP Classroom", 2),

// ── Cloud Storage Scenarios ──
Q("Photos auto-backed to cloud & phone lost — photos are:", ["Gone always", "Safe in cloud account (login restores)", "In SIM", "Shop returns"], 0, "Sync account is key — remember password.", "Computer & ICT", "Cloud Storage", 1),
Q("Free cloud storage (Google/OneDrive free tiers) is typically:", ["Unlimited forever", "Limited GB (e.g. 15 GB Google) then paid", "1 GB only law", "Offline"], 1, "Manage space; delete WhatsApp videos.", "Computer & ICT", "Cloud Storage", 2),
Q("Sharing a cloud folder link 'anyone with link can edit' risk:", ["None", "Strangers can alter/delete files — use view-only & specific people", "Faster", "Virus free sure"], 1, "Permission settings matter.", "Computer & ICT", "Cloud Storage", 2),
Q("Cloud file deleted from phone trash sync means:", ["Kept forever all clouds", "May delete everywhere (trash recovery window ~30 days in many services)", "Prints copy", "Only icon gone file local safe always confusion"], 1, "Check bin quickly.", "Computer & ICT", "Cloud Storage", 3),
Q("Best exam-document backup combo:", ["One pen drive home", "Cloud + one offline copy (3-2-1 spirit)", "Screenshot only", "Friend phone"], 1, "Admit cards in two places.", "Computer & ICT", "Cloud Storage", 1),
Q("Public computer cloud login safety:", ["Stay logged in", "Incognito, logout, don't save password", "Share OTP assistant", "Download all"], 1, "Cyber café rule.", "Computer & ICT", "Cloud Storage", 1),
Q("Cloud works only when:", ["No internet after first sync for new files", "Internet to sync; offline copies can be marked available in apps", "Free WiFi always", "SIM removed"], 1, "Sync needs net; plan offline pins.", "Computer & ICT", "Cloud Storage", 2),
Q("Two-factor on cloud account protects because:", ["Password leak alone can't enter (OTP/device needed)", "Files bigger", "Free GB doubles", "No password needed"], 0, "Your documents' vault lock.", "Computer & ICT", "Cloud Storage", 2),

// ── Employment Schemes in Depth ──
Q("PMEGP helps set up micro-enterprises through:", ["Only salary jobs govt", "Bank loan + government margin-money subsidy (KVIC/KVIB/DIC)", "Free cash no project", "Foreign visa"], 1, "Prime Minister's Employment Generation Programme.", "Economy (অর্থনীতি)", "Employment Schemes", 2),
Q("DAY-NULM focuses on urban poor through:", ["Rural housing", "SHGs, skill training & street-vendor support in cities", "Only pensions", "Farm MSP"], 1, "Deendayal Antyodaya urban mission; PM SVANidhi for vendors separate line.", "Economy (অর্থনীতি)", "Employment Schemes", 3),
Q("Stand-Up India facilitates SC/ST & women entrepreneurs with bank loans range:", ["₹1k-5k", "₹10 lakh–1 crore for greenfield enterprise", "Only grants", "Crop loan"], 1, "Composite loan per bank branch target.", "Economy (অর্থনীতি)", "Employment Schemes", 3),
Q("Skill India / PMKVY provides:", ["Only degrees", "Industry-relevant skill training & certification (RPL too)", "Jobs guaranteed abroad", "Land"], 1, "Recognition of Prior Learning certifies experienced workers.", "Economy (অর্থনীতি)", "Employment Schemes", 2),
Q("MUDRA 'Shishu' loan category limit:", ["₹50,000", "₹5 lakh Kishore pair", "₹10 lakh Tarun", "₹1 cr"], 0, "Shishu ≤50k, Kishore ≤5L, Tarun ≤10L (Tarun Plus later).", "Economy (অর্থনীতি)", "Employment Schemes", 2),
Q("National Apprenticeship (NAPS) idea:", ["Free labour forever rule", "Paid on-the-job training with stipend sharing to earn+learn", "School compulsion", "Loan"], 1, "Apprentices Act framework.", "Economy (অর্থনীতি)", "Employment Schemes", 3),
Q("e-SHRAM portal registers:", ["Only govt staff", "Unorganised workers for social-security database", "Companies MCA", "Voters"], 1, "UAN for gig/migrant workers.", "Economy (অর্থনীতি)", "Employment Schemes", 2),
Q("PM Vishwakarma (2023) supports traditional artisans with:", ["Only award title", "Training, toolkit incentive, cheap collateral-free loans & marketing", "Land free", "Pension all ages"], 1, "18 trades (carpenter, blacksmith, potter...).", "Economy (অর্থনীতি)", "Employment Schemes", 2),

// ── Sarat Chandra ──
Q("'দেবদাস' (Devdas) উপন্যাসের রচয়িতা:", ["শরৎচন্দ্র চট্টোপাধ্যায়", "বঙ্কিম", "রবীন্দ্রনাথ শেষের কবিতা প্রেম উপন্যাস", "তারাশঙ্কর"], 0, "পার্বতী-চন্দ্রমুখী-দেবদাস ত্রিভুজ।", "Bengali (বাংলা)", "Sarat Chandra", 1),
Q("'পথের দাবি' (1926) উপন্যাস নিষিদ্ধ করেছিল ব্রিটিশ কেন?", ["বিপ্লবী সব্যসাচী চরিত্র ও স্বদেশী আগুন", "অশ্লীলতা শুধু", "ধর্ম", "ভাষা কঠিন"], 0, "সরকার বাজেয়াপ্ত করে (1927)।", "Bengali (বাংলা)", "Sarat Chandra", 2),
Q("'শ্রীকান্ত' কে কোন ধারায় ধরা হয়?", ["আত্মজৈবনিক উপন্যাস-চতুষ্টয়াংশ", "ঐতিহাসিক", "গোয়েন্দা", "কবিতা"], 0, "রাজলক্ষ্মী-শ্রীকান্ত-অন্নদা দিদি জগৎ।", "Bengali (বাংলা)", "Sarat Chandra", 2),
Q("'মহেশ' গল্প কিসের উপর?", ["গরিব চাষীর গরুর প্রতি মমতা (গফুর ও মহেশ ষাঁড়)", "শহুরে মোটর", "রাজা", "স্কুল"], 0, "বাংলা ছোটগল্পের অন্যতম শ্রেষ্ঠ।", "Bengali (বাংলা)", "Sarat Chandra", 1),
Q("'চরিত্রহীন' ও 'গৃহদাহ' উপন্যাসে শরতের মূল শক্তি:", ["যুদ্ধ বর্ণনা", "মধ্যবিত্ত মনোবিশ্লেষণ ও নারী চরিত্রের মর্যাদা", "বিজ্ঞান", "শুধু হাসি"], 1, "কিরণময়ী-সাবিত্রী-অচলা জটিল নায়িকা।", "Bengali (বাংলা)", "Sarat Chandra", 3),
Q("'পরিণীতা' (Parineeta) গল্পের ললিতা-শেখর সম্পর্ক ও পরে স্বীকৃতি — লেখক:", ["শরৎচন্দ্র", "নজরুল কবি গল্প", "সত্যজিৎ মূল চিত্রনাট্য", "প্রভাতকুমার"], 0, "বারবার চলচ্চিত্রায়িত প্রেমকাহিনি।", "Bengali (বাংলা)", "Sarat Chandra", 2),
Q("শরৎচন্দ্রকে বলা হয়:", ["কথাশিল্পী", "ছন্দের যাদুকর সত্যেন্দ্রনাথ উপাধি", "সবুজপত্র সম্পাদক প্রমথ", "বিদ্রোহ"], 0, "অপরাজেয় কথাশিল্পী — জনপ্রিয়তার শীর্ষে।", "Bengali (বাংলা)", "Sarat Chandra", 1),
Q("'বিন্দুর ছেলে' ও 'রামের সুমতি' কোন ধারার?", ["কিশোর-পাঠ্য আখ্যান (শরতের)", "ব্যোমকেশ", "ঐতিহাসিক রাজকাহিনী অবনীন্দ্র", "শরতের বাল্যসাহিত্য"], 3, "স্কুলপাঠ্য প্রিয় রচনা।", "Bengali (বাংলা)", "Sarat Chandra", 3),

// ── Premchand Deep ──
Q("'गोदान' का होरी-धनिया किस वर्ग का प्रतीक?", ["जमींदार", "ऋण-दबे किसान (महाजनी शोषण)", "शहरी मजदूर सेवासदन भिन्न", "राजा"], 1, "गाय-दान की अभिलाषा ही विडंबना।", "Hindi / हिन्दी", "प्रेमचंद", 1),
Q("'कफ़न' कहानी के घीसू-माधव किस मनोविज्ञान को उजागर करते हैं?", ["वीरता", "गरीबी से जड़ीभूत संवेदनहीनता (व्यवस्था पर प्रहार)", "हास्य केवल", "जासूसी"], 1, "प्रेमचंद की सर्वाधिक चर्चित-विवादित कहानी।", "Hindi / हिन्दी", "प्रेमचंद", 2),
Q("'ईदगाह' के हामिद ने मेले से खरीदा:", ["मिठाई", "चिमटा (दादी के लिए)", "खिलौना सिपाही", "गेंद"], 1, "बाल-मन की अमर कहानी।", "Hindi / हिन्दी", "प्रेमचंद", 1),
Q("'नमक का दारोगा' के वंशीधर का गुण:", ["रिश्वतखोरी", "ईमानदारी (पंडित अलोपीदीन प्रसंग)", "क्रूरता", "भागना"], 1, "धर्म बनाम धन संघर्ष।", "Hindi / हिन्दी", "प्रेमचंद", 2),
Q("'सेवासदन' प्रेमचंद का पहला प्रमुख उपन्यास किस समस्या पर?", ["कृषक ऋण गोदान पुनरावृत्ति", "वेश्या-जीवन व नगर समाज (सुमन)", "युद्ध", "बाल विवाह केवल"], 1, "उर्दू 'बाज़ार-ए-हुस्न' रूपांतर।", "Hindi / हिन्दी", "प्रेमचंद", 3),
Q("'गबन' के रमानाथ की कमजोरी:", ["नशा जुआ मुख्य (भूल)", "झूठी शान व गहनों की चाह → गबन की राह", "युद्ध भय", "विदेश मोह केवल"], 1, "मध्यवर्गीय दिखावा-मनोविज्ञान।", "Hindi / हिन्दी", "प्रेमचंद", 3),
Q("प्रेमचंद के संपादन से जुड़ी पत्रिका:", ["हंस (व जागरण)", "सरस्वती द्विवेदी की मुख्य पहचान", "चाँद", "माधुरी"], 0, "'हंस' (1930) उनकी साहित्यिक धरोहर।", "Hindi / हिन्दी", "प्रेमचंद", 2),
Q("'पूस की रात' के हल्कू की साथी:", ["बैल मुन्नी (गाय)", "कुत्ता जबरा", "बकरा", "कोई नहीं"], 1, "ठंड, खेत व मानवीय ऊष्मा की कथा।", "Hindi / हिन्दी", "प्रेमचंद", 2),
];
