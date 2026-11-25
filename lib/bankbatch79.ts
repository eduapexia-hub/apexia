// Apexia Step 106 — Content Batch 80: circle geometry / sentence coding / grammar error spotting / Baul music / independent Bengal Sultanate / Article 19 scenarios / chemical equations / WB railway zones / test blueprint / UPI limits / Permanent Settlement / Leela Majumdar / Bachchan. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch79Questions: BankQ[] = [
// ── Circle Geometry ──
Q("Angle in a semicircle is:", ["45°", "90°", "180°", "60°"], 1, "Thales theorem.", "Maths", "Circle Geometry", 1),
Q("Radius 7 cm circle circumference (π=22/7):", ["44 cm", "22 cm", "154 cm area trap", "38 cm"], 0, "2πr = 44.", "Maths", "Circle Geometry", 1),
Q("Chord length with radius 5 and distance from centre 3:", ["8 cm (half chord 4 by Pythagoras)", "6 cm", "10 cm diameter", "4 cm"], 0, "Half chord = √(25−9) = 4.", "Maths", "Circle Geometry", 3),
Q("Central angle is ___ the inscribed angle on same chord:", ["Equal", "Double", "Half reverse", "Triple"], 1, "Centre angle = 2 × circumference angle.", "Maths", "Circle Geometry", 2),
Q("Tangent at a point is ___ to radius at that point:", ["Parallel", "Perpendicular", "Equal length", "45°"], 1, "Radius ⟂ tangent.", "Maths", "Circle Geometry", 1),
Q("Two tangents from external point to circle are:", ["Always unequal", "Equal in length", "Diameter long", "Zero"], 1, "Classic tangent theorem.", "Maths", "Circle Geometry", 2),
Q("Cyclic quadrilateral opposite angles sum:", ["90°", "180°", "360° total all four confusion", "270°"], 1, "Supplementary pairs.", "Maths", "Circle Geometry", 2),
Q("Sector area with angle 90°, radius 14 (π=22/7):", ["154 cm² (quarter of 616)", "308 half trap", "616 full", "77"], 0, "¼ × 22/7 × 196.", "Maths", "Circle Geometry", 3),

// ── Sentence Coding ──
Q("'Ram is taller than Shyam' coded by comparative degree. Positive degree form:", ["No other boy... sentence: Shyam is not as tall as Ram", "Shyam is taller none", "Ram is tallest group of 2 misuse", "Shyam less tall"], 0, "Degree transformation basics for coded grammar drills.", "English", "Degree Transformation", 2),
Q("Change to superlative: 'Kolkata is bigger than most other cities in India.'", ["Kolkata is the bigger city grammar", "Kolkata is one of the biggest cities in India", "Kolkata biggest of two", "Most big"], 1, "'One of the + superlative + plural'.", "English", "Degree Transformation", 2),
Q("'He is too weak to walk' → remove 'too':", ["He is so weak that he cannot walk", "He is weak and walk", "He is not weak walk", "Weak cannot"], 0, "Too...to = so...that cannot.", "English", "Degree Transformation", 2),
Q("'As soon as he came, we left' → use 'No sooner':", ["No sooner did he come than we left", "No sooner he came when", "Hardly...than pair mismatch when", "No sooner...than"], 0, "Inversion after No sooner/Hardly.", "English", "Degree Transformation", 3),
Q("Exclamatory to assertive: 'What a beautiful place!'", ["It is a very beautiful place", "Is it beautiful question tag", "Beautiful place is", "Very beautiful"], 0, "What/How exclamations flatten to very.", "English", "Degree Transformation", 1),
Q("'Only students can enter' negative form:", ["None but students can enter", "No students can enter opposite", "Only no students", "None but"], 0, "Only → none but.", "English", "Degree Transformation", 3),
Q("Assertive to interrogative: 'Everyone loves freedom.'", ["Who does not love freedom?", "Does everyone not love Kolkata shift", "a each", "c a"], 0, "Rhetorical negative question.", "English", "Degree Transformation", 2),
Q("'He is greater than I' — formal grammar 'I/me':", ["than I (am) formal", "than me only everywhere board formal keys use I", "a (saw with yesterday)", "a gave"], 0, "Than as conjunction takes nominative.", "English", "Degree Transformation", 3),

// ── Grammar Error Spotting ──
Q("Spot error: 'One of my friend (a)/ is a doctor (b)/ in Kolkata (c).'", ["a (one of my friends)", "b verb", "c place", "No error"], 0, "One of + plural noun.", "English", "Error Spotting", 2),
Q("Spot error: 'He did not (a)/ went (b)/ to school (c).'", ["b (go after did not)", "a did", "c to", "No error yesterday style"], 1, "Did + base verb.", "English", "Error Spotting", 1),
Q("Spot error: 'The news (a)/ are (b)/ good (c).'", ["b (news is singular)", "a article", "c adjective", "No error plural look"], 1, "News, physics, measles singular.", "English", "Error Spotting", 2),
Q("Spot error: 'Each of the boys (a)/ have (b)/ a book (c).'", ["b (has)", "a each", "c a", "No error boys plural trap"], 1, "Each = singular.", "English", "Error Spotting", 2),
Q("Spot error: 'She is senior (a)/ than me (b)/ by two years (c).'", ["b (senior to)", "a is", "c by", "No error common speech"], 1, "Senior/junior/prefer take 'to'.", "English", "Error Spotting", 3),
Q("Spot error: 'I have seen (a)/ him yesterday (b)/ at the fair (c).'", ["a (saw with yesterday)", "b him", "c at", "No error spoken"], 0, "Past time adverb needs past simple.", "English", "Error Spotting", 3),
Q("Spot error: 'The teacher gave (a)/ a test to we (b)/ students (c).'", ["b (to us)", "a gave", "c students", "No error we subject look"], 1, "Preposition + object pronoun.", "English", "Error Spotting", 2),
Q("Spot error: 'Hardly had he (a)/ entered when (b)/ the phone rang (c) — is pairing right?'", ["Yes correct", "No — hardly...when is correct pair, 'no sooner...than' differs", "Error in a inversion no", "Both pairs mix"], 1, "Hardly/Scarcely + when; No sooner + than.", "English", "Error Spotting", 3),

// ── Baul Music of Bengal ──
Q("Baul songs philosophically centre on:", ["Dehatattva (God within body, 'moner manush')", "Only court ragas", "2008", "Only British officer Seal"], 0, "Lalon Fakir's 'maner manush'.", "West Bengal GK", "Baul Music", 2),
Q("Lalon Shah's akhra & cheuria festival at:", ["Kushtia (now Bangladesh) & WB Baul melas Kenduli-Poush", "Only Santiniketan fair trade", "Three (Eastern, South Eastern & Metro Railway)", "Ektara set"], 0, "Joydeb Kenduli Baul fair (Makar).", "West Bengal GK", "Baul Music", 2),
Q("Baul instruments signature:", ["Ektara, dotara, khamak & kartal", "Only piano band", "SER Kharagpur", "Ektara set"], 3, "Gopi-yantra (ektara) symbol.", "West Bengal GK", "Baul Music", 1),
Q("Purna Das Baul took Baul to world stage with:", ["Only village fairs no record myth", "International tours & Bob Dylan-era world music links", "World tours", "Only British officer Seal"], 1, "Baul Samrat (Mick Jagger connection lore).", "West Bengal GK", "Baul Music", 3),
Q("Baul & Fakir difference broad:", ["Same word language only", "Baul Hindu-Vaishnav-Sufi mix seekers; Fakir Muslim Sufi line — both syncretic Bengal", "Baul-Fakir syncretic", "Only toy train hills narrow"], 1, "Lalon himself beyond labels.", "West Bengal GK", "Baul Music", 3),
Q("UNESCO inscribed 'Baul songs' heritage in:", ["2008 (Masterpiece proclaimed 2005, list 2008 Bangladesh)", "Never listed folk", "Kushtia (now Bangladesh) & WB Baul melas Kenduli-Poush", "2008"], 3, "Bangladesh nomination; shared Bengal soul.", "West Bengal GK", "Baul Music", 3),
Q("Tagore's Baul influence visible in:", ["Rabindra Sangeet tunes & 'Religion of Man' philosophy", "Only dance drama costumes", "Tagore-Baul", "2008"], 1, "Kshitimohan Sen research link.", "West Bengal GK", "Baul Music", 3),
Q("Kenduli (Jaydev) Baul mela held on:", ["Makar Sankranti (Ajay river bank, Birbhum)", "Durga Puja week", "Fairlie Place, Kolkata (Howrah station across river)", "Makar"], 3, "Bauls gather at Kendubillo.", "West Bengal GK", "Baul Music", 2),

// ── Independent Bengal Sultanate ──
Q("Independent Bengal Sultanate began (1338-42) with:", ["Fakhruddin Mubarak Shah & Ilyas Shah (Shamsuddin Ilyas Shah united Bengal 1352)", "Only Delhi direct rule till 1576 Akbar annex", "Hafez link", "Only protected custom forever"], 0, "Sonargaon & Satgaon-Pandua unification.", "History (ভারতের ইতিহাস)", "Bengal Sultanate", 3),
Q("Ghiyasuddin Azam Shah's literary court & Bengal's link to poet:", ["Hafez of Persia correspondence (invited via letters)", "Only local no world", "Hafez link", "Isa Khan"], 1, "Embassy to China (Ming) too.", "History (ভারতের ইতিহাস)", "Bengal Sultanate", 3),
Q("Adina Mosque at Pandua built by Sikandar Shah was:", ["Largest mosque of subcontinent then (Damascus model)", "Small village mosque", "Rent squeeze", "Adina"], 3, "Bengal Sultanate capital Pandua-Gaur.", "History (ভারতের ইতিহাস)", "Bengal Sultanate", 3),
Q("Husain Shahi dynasty founder Alauddin Husain Shah (1494-1519) era called:", ["Golden age of Bengali literature (Chaitanya, Mangalkavya flowering)", "Only war decline", "Rent squeeze", "Husain Shahi golden"], 3, "Hindu officials (Rupa-Sanatana) rose.", "History (ভারতের ইতিহাস)", "Bengal Sultanate", 2),
Q("Bengal Sultanate coin & language policy notable:", ["Bengali (Bangla) patronage at court (Yusuf-Zulekha by Shah Muhammad Sagir)", "Only Persian ban local opposite", "Bangla patronage", "Rights after 12 years continuous holding & rent limits"], 1, "First Bengali Muslim poet Sagir.", "History (ভারতের ইতিহাস)", "Bengal Sultanate", 3),
Q("Eklakhi Mausoleum at Pandua is tomb of:", ["Jalaluddin Muhammad Shah (converted son of Ganesh) tradition", "Only Mughal prince", "Only Delhi direct rule till 1576 Akbar annex", "Jalaluddin"], 3, "Raja Ganesh episode (Hindu interlude).", "History (ভারতের ইতিহাস)", "Bengal Sultanate", 3),
Q("Bengal Sultanate ended by Mughal conquest (1576) last Sultan Daud Khan fell to:", ["Akbar's forces (Rajmahal battle)", "Sher Shah final 1540 only Sur interlude earlier annex incomplete", "Adina", "Akbar 1576"], 3, "Baro Bhuiyans resisted after.", "History (ভারতের ইতিহাস)", "Bengal Sultanate", 2),
Q("Baro Bhuiyans (twelve landlords) resistance hero:", ["Isa Khan of Sonargaon (Masnad-e-Ala)", "Only Pratapgarh Assam", "Only protected custom forever", "Isa Khan"], 3, "Pratapaditya of Jessore among Bhuiyans.", "History (ভারতের ইতিহাস)", "Bengal Sultanate", 3),

// ── Article 19 Scenarios ──
Q("A peaceful protest march blocked only because ruling party dislikes slogans — issue under:", ["Art 19(1)(a)-(b) (speech & assembly, reasonable restrictions only on listed grounds)", "No right roads public property absolute state", "Citizens", "Art 19"], 3, "Public order ground needs proximate link (Romesh Thappar).", "Polity (সংবিধান)", "Article 19 Scenarios", 3),
Q("Ban on a newspaper pre-publication (prior restraint) viewed:", ["Freely allowed 19 no press clause separate (freedom includes press, Romesh Thappar)", "Strict suspicion (near prior restraint invalid unless law grounds)", "Strict", "Listed grounds"], 1, "Press under 19(1)(a).", "Polity (সংবিধান)", "Article 19 Scenarios", 3),
Q("19(1)(g) trade freedom vs selling liquor: SC says liquor trade is:", ["Fundamental right full", "Res extra commercium (no FR to trade in intoxicants)", "State ban impossible", "No FR liquor"], 1, "Prohibition policy allowed.", "Polity (সংবিধান)", "Article 19 Scenarios", 3),
Q("Strike by government employees claimed as FR:", ["Art 19 gives no fundamental right to strike (T.K. Rangarajan 2003)", "Always legal duty", "Art 19", "No FR strike"], 3, "Banding together ≠ strike right.", "Polity (সংবিধান)", "Article 19 Scenarios", 3),
Q("Internet shutdown review (Anuradha Bhasin 2020) held:", ["19 freedoms apply online; shutdowns need necessity-proportionality & orders published", "Only offline print 19", "No FR strike", "Online 19"], 3, "Faheema Shirin mobile internet case too.", "Polity (সংবিধান)", "Article 19 Scenarios", 3),
Q("19 rights are available to:", ["Citizens only (not foreigners/companies as such, though shareholders can in cases)", "All persons like Art 14/21", "No right roads public property absolute state", "Citizens"], 3, "Art 14, 20, 21 to all persons.", "Polity (সংবিধান)", "Article 19 Scenarios", 2),
Q("Compelled speech: forcing students to sing anthem against faith — Bijoe Emmanuel (1986):", ["Expulsion upheld nationalism any means", "SC protected respectful non-singing (Jehovah's Witness kids)", "Protected", "Always legal duty"], 1, "Standing respectfully was enough.", "Polity (সংবিধান)", "Article 19 Scenarios", 3),
Q("19(2) restriction grounds include:", ["Only 'government dislike'", "Sovereignty-integrity, public order, decency-morality, contempt, defamation, incitement", "Listed grounds", "Protected"], 1, "First Amendment 1951 added public order after (1950 cases).", "Polity (সংবিধান)", "Article 19 Scenarios", 2),

// ── Chemical Reactions & Equations ──
Q("Zn + CuSO4 → ZnSO4 + Cu is type:", ["Displacement (Zn more reactive)", "Combination two join", "Iron + oxygen + water (moist air)", "Displacement"], 3, "Blue colour fades.", "Science (বিজ্ঞান)", "Chemical Reactions", 1),
Q("Burning magnesium ribbon gives:", ["White ash MgO + bright white light", "Only smoke black soot", "Combination two join", "MgO"], 3, "Combination with oxygen.", "Science (বিজ্ঞান)", "Chemical Reactions", 1),
Q("Electrolysis of water gives hydrogen and oxygen in the volume ratio:", ["2:1", "1:2", "1:1", "3:1"], 0, "Hydrogen collects double at the negative electrode.", "Science (বিজ্ঞান)", "Chemical Reactions", 2),
Q("Balancing: __CH4 + 2O2 → CO2 + 2H2O. The coefficient of CH4 is:", ["1", "2", "3", "4"], 0, "One methane molecule balances both sides.", "Science (বিজ্ঞান)", "Chemical Reactions", 1),
Q("Iron nail in copper sulphate: nail becomes:", ["Copper-coated (brown) & solution turns green (FeSO4)", "Only rust air", "Only smoke black soot", "Cu coat"], 3, "School displacement lab.", "Science (বিজ্ঞান)", "Chemical Reactions", 2),
Q("Acid + base → salt + water is called:", ["Neutralisation", "Oxidation", "Displacement", "Decomposition"], 0, "An antacid working in the stomach is the body example.", "Science (বিজ্ঞান)", "Chemical Reactions", 1),
Q("Rusting formula needs:", ["Iron + oxygen + water (moist air)", "Only dry oxygen slow no", "Displacement (Zn more reactive)", "Both O2+H2O"], 3, "Painting/galvanisation prevent.", "Science (বিজ্ঞান)", "Chemical Reactions", 2),
Q("Exothermic reaction example:", ["Burning & respiration (heat released)", "Only melting ice endothermic confusion (heat taken)", "1:2 mass confusion", "Burning"], 3, "Photosynthesis endothermic (energy stored).", "Science (বিজ্ঞান)", "Chemical Reactions", 2),

// ── WB Railway Zones ──
Q("Kolkata is unique HQ city for how many railway zones:", ["Three (Eastern, South Eastern & Metro Railway)", "Only Eastern colonial", "Baul deha", "Three zones"], 3, "Plus East Coast? No — Kolkata hosts ER, SER, Metro.", "West Bengal GK", "Railway Zones WB", 3),
Q("Eastern Railway HQ & iconic station:", ["Fairlie Place, Kolkata (Howrah station across river)", "Only Sealdah division", "Only village fairs no record myth", "ER Fairlie"], 3, "Howrah among India's oldest (1854 to Hooghly).", "West Bengal GK", "Railway Zones", 2),
Q("South Eastern Railway serves WB's:", ["Junglemahal-Medinipur-Kharagpur belt to Odisha/Jharkhand", "Only Darjeeling hills NG", "Ektara, dotara, khamak & kartal", "SER Kharagpur"], 3, "Kharagpur longest platform fame (1072m, now among longest).", "West Bengal GK", "Railway Zones", 3),
Q("Northeast Frontier Railway HQ (covers North Bengal):", ["Guwahati (Maligaon)", "Only WB Siliguri office divisional", "Only Eastern colonial", "Maligaon"], 3, "Alipurduar & Katihar divisions touch WB.", "West Bengal GK", "Railway Zones", 3),
Q("First train in India (1853) ran:", ["Bombay-Thane (34 km)", "Howrah-Hooghly 1854 second year east", "Guwahati (Maligaon)", "Bori Bunder-Thane"], 3, "East India's first Howrah-Hooghly 1854.", "West Bengal GK", "Railways India", 1),
Q("Sealdah station name origin:", ["Sealdah court/area of old Kolkata (Eastern Bengal Railway terminus)", "Only British officer Seal", "ER Fairlie", "Sealdah"], 3, "1862 Sealdah line to Ranaghat.", "West Bengal GK", "Railway Zones", 3),
Q("Kolkata Suburban Railway network special:", ["Among India's busiest suburban systems (Sealdah-Howrah divisions, lakhs daily)", "Only toy train hills narrow", "Howrah-Hooghly 1854 second year east", "Busiest suburban"], 3, "EMAT local lifeline.", "West Bengal GK", "Railway Zones", 2),
Q("New Jalpaiguri (NJP) station importance:", ["Gateway to North Bengal, Sikkim & Northeast (broad gauge hub)", "Only goods oil siding", "Only court ragas", "NJP gateway"], 3, "Tourist Darjeeling connection (DHR at NJP/Siliguri).", "West Bengal GK", "Railway Zones", 2),

// ── Test Blueprint ──
Q("A table of specifications (blueprint) maps:", ["Questions × content × objectives (marks weight)", "Only seating roll order", "Only spelling", "Blueprint"], 3, "Prevents one-chapter-heavy paper.", "Pedagogy (शिक्षাশাস্ত्र)", "Test Blueprint", 2),
Q("In blueprint, weightage to objectives usually highest for:", ["Knowledge + Understanding combined (school pattern)", "Only creation PhD", "Uniform", "K-U base"], 3, "Application grows higher classes.", "Pedagogy (शिक्षাশাস্ত्र)", "Test Blueprint", 3),
Q("Difficulty mix healthy school paper approx:", ["All tough topper only", "Easy-moderate-difficult spread (~30-50-20 spirit)", "All easy pass 100 show", "Balanced"], 1, "Every child attempts start.", "Pedagogy (शिक्षাশাস্ত्र)", "Test Blueprint", 2),
Q("Blueprint prevents question paper flaw:", ["Only spelling", "Topic repetition & syllabus gaps", "Gaps", "Easy-moderate-difficult spread (~30-50-20 spirit)"], 1, "Three-dimensional chart (content-skill-form).", "Pedagogy (शिक्षাশাস্ত्र)", "Test Blueprint", 2),
Q("Internal choice in long questions blueprint effect:", ["Only marks free", "Ensure choices from same objectives/difficulty (comparability)", "Uniform scoring & partial credit steps", "Comparability"], 3, "Else two papers in one.", "Pedagogy (शिक्षাশাস্ত्र)", "Test Blueprint", 3),
Q("Marking scheme prepared alongside paper to:", ["Only topper copy secret", "Uniform scoring & partial credit steps", "Questions × content × objectives (marks weight)", "Uniform"], 3, "Moderation meetings follow.", "Pedagogy (शिक्षাশাস্ত्र)", "Test Blueprint", 2),
Q("Question-wise analysis after exam finds:", ["Only rank toppers list", "Too-hard/ambiguous items & untaught outcomes (item analysis)", "All tough topper only", "Analysis"], 3, "Feeds next blueprint.", "Pedagogy (शिक्षাশাস্ত्र)", "Test Blueprint", 3),
Q("Open book test blueprint shifts weight to:", ["Memory recall speed", "Application & reasoning with resources", "Copy neatness", "Application"], 0, "Design questions accordingly.", "Pedagogy (शिक्षাশাস্ত्र)", "Test Blueprint", 3),

// ── UPI Limits & Safety Net ──
Q("UPI per-transaction/day limits are set by:", ["Bank & NPCI category (vary; education/hospital higher)", "Fixed ₹10 all India law myth", "Abroad corridors", "Bank/NPCI"], 3, "Check your bank app limit.", "Computer & ICT", "UPI Limits", 3),
Q("UPI Lite purpose:", ["Small offline-ish quick payments without PIN for tiny amounts (on-device balance)", "Only crore RTGS", "Only KYC Aadhaar one time confusion", "UPI Lite small"], 3, "Feature phone UPI 123PAY too.", "Computer & ICT", "UPI Limits", 3),
Q("International UPI acceptance growing in:", ["France, Singapore, UAE etc. tourist corridors", "Nowhere outside India ever claim outdated", "Only logo colour", "Abroad corridors"], 3, "NIPL global links.", "Computer & ICT", "UPI Limits", 3),
Q("Two-factor for UPI: device binding + UPI PIN serves as:", ["Possession + knowledge factors", "Only KYC Aadhaar one time confusion", "France, Singapore, UAE etc. tourist corridors", "2FA"], 3, "SIM-device binding matters.", "Computer & ICT", "UPI Limits", 2),
Q("Raise UPI limit request by unknown app link:", ["Click raise free", "Scam (limits only in official bank/UPI app settings)", "Scam", "Formal cheap cross-border transfers"], 1, "Never APK 'limit increase'.", "Computer & ICT", "UPI Limits", 2),
Q("Indo-Nepal/Bhutan remittance UPI links aim:", ["Only hawala grey", "Formal cheap cross-border transfers", "Formal", "Dynamic amount"], 1, "Project Nexus fast payment links.", "Computer & ICT", "UPI Limits", 3),
Q("UPI payment pending long: first check:", ["Pay again instantly double risk", "Status in app & wait auto reversal window before retry", "Status", "Nowhere outside India ever claim outdated"], 1, "Note UTR for complaint.", "Computer & ICT", "UPI Limits", 2),
Q("Merchant QR static vs dynamic: dynamic QR includes:", ["Amount pre-filled (less wrong-amount errors)", "Only logo colour", "Scam", "Dynamic amount"], 3, "Verify name in both.", "Computer & ICT", "UPI Limits", 2),

// ── Permanent Settlement Deep ──
Q("Permanent Settlement (1793) by Cornwallis fixed:", ["Land revenue permanently with zamindars (Bengal, Bihar, Odisha)", "Only 10 year ryot direct", "Largest mosque of subcontinent then (Damascus model)", "Zamindari fixed"], 3, "Sunset law auction on default.", "History (ভারতের ইতিহাস)", "Permanent Settlement", 1),
Q("Zamindars had to pay by sunset or:", ["Estate auctioned (sunset law)", "Only warning letter British soft myth", "Zamindar Bengal same copy", "Auction"], 3, "Many old zamindaris sold 1790s.", "History (ভারতের ইতিহাস)", "Permanent Settlement", 2),
Q("Ryots suffered because zamindars:", ["Fixed state demand pushed rents & illegal cesses (abwabs) on peasants", "Only protected custom forever", "Only 10 year ryot direct", "Rent squeeze"], 3, "Tenancy Acts 1859/1885 relief later.", "History (ভারতের ইতিহাস)", "Permanent Settlement", 2),
Q("Company liked Permanent Settlement as it:", ["Assured fixed income & loyal landlord class", "Only charity Cornwallis farm love", "Largest mosque of subcontinent then (Damascus model)", "Fixed income"], 3, "But lost future revenue growth.", "History (ভারতের ইতিহাস)", "Permanent Settlement", 2),
Q("Ryotwari system (Munro, Madras-Bombay) settled with:", ["Cultivator directly (revised periodically)", "Zamindar Bengal same copy", "Only Mughal prince", "Ryot direct"], 3, "Mahalwari village body north-west.", "History (ভারতের ইতিহাস)", "Land Systems", 2),
Q("Bengal Tenancy Act 1885 gave occupancy ryots:", ["Rights after 12 years continuous holding & rent limits", "Only zamindar army", "Only 10 year ryot direct", "Occupancy rights"], 3, "Rent suits & record of rights.", "History (ভারতের ইতিহাস)", "Permanent Settlement", 3),
Q("Post-independence zamindari abolition in WB (1953-55 laws) led to:", ["Land reforms, bargadar recording later (Operation Barga 1978)", "Only zamindar return 1960s", "Only Persian ban local opposite", "Land reform"], 3, "WB Estates Acquisition Act 1953.", "History (ভারতের ইতিহাস)", "Land Reforms Bengal", 3),
Q("Operation Barga (1978) recorded:", ["Sharecroppers (bargadars) securing crop share & heritable right", "Only factory workers city", "Only Pratapgarh Assam", "Bargadars"], 3, "Left Front's signature reform (~15 lakh).", "History (ভারতের ইতিহাস)", "Land Reforms Bengal", 2),

// ── Leela Majumdar ──
Q("'পদি পিসির বর্মী বাক্স' কার লেখা শিশুকাহিনি?", ["লীলা মজুমদার", "শীর্ষেন্দু অদ্ভুত পরে", "ননসেন্স-মমতা", "লীলা"], 3, "বর্মী বাক্স রহস্য শিশু ক্লাসিক।", "Bengali (বাংলা)", "Leela Majumdar", 2),
Q("লীলা মজুমদার সম্পাদিত পত্রিকা (সুকুমার পুত্র সত্যজিতের সঙ্গেও যুক্ত):", ["'সন্দেশ' পুনরুজ্জীবন সম্পাদনা (1961 থেকে সত্যজিতের সঙ্গে)", "শুধু বড়দের দেশ", "অনুবাদ", "সন্দেশ"], 3, "উপেন্দ্রকিশোরের পত্রিকা পুনর্জন্ম।", "Bengali (বাংলা)", "Leela Majumdar", 3),
Q("'সব ভূতুড়ে' ও 'ভূতের বাড়ি' — লীলা মজুমদারের ভূত:", ["ভয়ের বদলে হাসি-মমতার ভূত (শিশুবান্ধব)", "শুধু রক্ত হরর প্রাপ্ত", "বোন", "মমতার ভূত"], 3, "বাংলা শিশু ভূতের নতুন ধারা।", "Bengali (বাংলা)", "Leela Majumdar", 2),
Q("লীলা মজুমদারের আত্মজীবনী:", ["'পাকদণ্ডী'", "শুধু অন্যের জীবনী সুকুমার", "সহজ চলিত বাংলা, শিশুর মুখের ভাষা", "পাকদণ্ডী"], 3, "ঠাকুরবাড়ি-রায় পরিবার স্মৃতি।", "Bengali (বাংলা)", "Leela Majumdar", 3),
Q("তিনি ছিলেন সুকুমার রায়ের:", ["বোন (উপেন্দ্রকিশোরের কন্যা)", "শুধু পাঠিকা প্রজন্ম", "সন্দেশ", "বোন"], 3, "সত্যজিতের পিসি।", "Bengali (বাংলা)", "Leela Majumdar", 2),
Q("'হলদে পাখি'? লীলার অনুবাদ কাজে শিশু বিশ্বসাহিত্য:", ["হান্স অ্যান্ডারসন প্রভৃতি অনুবাদ শিশুদের জন্য", "শুধু ইংরেজি ব্যাকরণ বই", "বোন (উপেন্দ্রকিশোরের কন্যা)", "অনুবাদ"], 3, "অনুবাদেও শিশুকণ্ঠ নিখুঁত।", "Bengali (বাংলা)", "Leela Majumdar", 3),
Q("লীলার 'মাধু'?? তাঁর বিখ্যাত বেড়াল-ছড়া ও ননসেন্স ধাঁচ উত্তরাধিকার:", ["সুকুমারীয় ননসেন্সকে গল্প-মমতায় প্রসার", "শুধু কঠিন উপন্যাস বড়", "শুধু সাধু গুরুগম্ভীর", "ননসেন্স-মমতা"], 3, "পশু চরিত্রে মানবিক হাসি।", "Bengali (বাংলা)", "Leela Majumdar", 3),
Q("'চিনে পটকা' ও 'গঙ্গা'? লীলা মজুমদারের শিশুসাহিত্যে ভাষা:", ["সহজ চলিত বাংলা, শিশুর মুখের ভাষা", "শুধু সাধু গুরুগম্ভীর", "ভয়ের বদলে হাসি-মমতার ভূত (শিশুবান্ধব)", "চলিত শিশুভাষা"], 3, "শিশুমন পড়ায় পথিকৃৎ।", "Bengali (বাংলা)", "Leela Majumdar", 2),

// ── Harivansh Rai Bachchan ──
Q("'मधुशाला' (1935) के कवि:", ["हरिवंश राय बच्चन", "दिनकर हुंकार समकाल", "हौसला", "बच्चन"], 3, "रुबाई शैली में हाला-प्याला दर्शन।", "Hindi / हिन्दी", "बच्चन", 1),
Q("'जो बीत गई सो बात गई' किसकी पंक्ति?", ["बच्चन (मधुकलश भावधारा)", "केवल लोकगीत", "युद्ध वीर हुंकार", "बच्चन"], 3, "आगे बढ़ने का जीवन-दर्शन।", "Hindi / हिन्दी", "बच्चन", 2),
Q("बच्चन की आत्मकथा चार खंडों में पहला:", ["'क्या भूलूँ क्या याद करूँ'", "नीड़ का निर्माण शेष बाद", "बच्चन", "क्या भूलूँ"], 3, "साहित्य अकादेमी (1969) आत्मकथा पर।", "Hindi / हिन्दी", "बच्चन", 3),
Q("'अग्निपथ' कविता (तू न थकेगा कभी...) बच्चन की किस भावभूमि?", ["संघर्ष हौसला (युवा प्रेरणा)", "केवल श्रृंगार मधु", "प्रयाग", "हौसला"], 3, "फिल्मी नाम से अलग मूल कविता 1940s।", "Hindi / हिन्दी", "बच्चन", 3),
Q("बच्चन के पिता प्रताप नारायण से जुड़ा क्षेत्र:", ["प्रयाग साहित्य-शिक्षा परिवेश (इलाहाबाद विश्वविद्यालय अंग्रेजी अध्यापक बच्चन)", "केवल कैम्ब्रिज नौकरी अंत", "हरिवंश राय बच्चन", "प्रयाग"], 3, "कैम्ब्रिज से Yeats पर पीएचडी।", "Hindi / हिन्दी", "बच्चन", 3),
Q("'मधुबाला' व 'मधुकलश' किस क्रम में?", ["मधुशाला के बाद की बच्चन त्रयी-धारा", "अनुवाद रुबैयात अलग (उमर खैयाम)", "केवल लोकगीत", "मधुत्रयी"], 3, "खैयाम रुबैयात अनुवाद भी प्रसिद्ध।", "Hindi / हिन्दी", "बच्चन", 3),
Q("बच्चन की 'निशा निमंत्रण' का स्वर:", ["विरह-वेदना गीत", "युद्ध वीर हुंकार", "केवल कैम्ब्रिज नौकरी अंत", "निशा विरह"], 3, "प्रथम पत्नी श्यामा के निधन पृष्ठभूमि।", "Hindi / हिन्दी", "बच्चन", 3),
Q("'दो चट्टानें' पर बच्चन को मिला:", ["साहित्य अकादेमी (1968 काव्य)", "केवल पद्मश्री सम्मान सूची", "निशा विरह", "अकादेमी काव्य"], 3, "पद्म भूषण 1976।", "Hindi / हिन्दी", "बच्चन", 3),
];
