// Apexia Step 101 — Content Batch 75: simple interest advanced / linear seating / tense advanced / WB handloom / Vijayanagara / President scenarios / metals-nonmetals / Commonwealth Games / classroom questioning / mobile banking safety / GST rates logic / Muktibodh / Rahim. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch74Questions: BankQ[] = [
// ── Simple Interest Advanced ──
Q("SI on ₹12,000 at 8% for 2.5 years:", ["₹2,400", "₹2,880", "₹2,000", "₹960"], 0, "12000×8×2.5/100 = 2,400.", "Maths", "Simple Interest Advanced", 1),
Q("A sum becomes ₹9,680 in 4 yrs at 8% SI. Principal:", ["₹7,333", "₹7,400", "₹7,250", "₹7,333 (9680/1.32)"], 3, "P × 1.32 = 9,680 → ₹7,333.", "Maths", "Simple Interest Advanced", 2),
Q("Rate at which ₹5,000 earns ₹1,200 SI in 3 years:", ["8%", "6%", "10%", "7.5%"], 0, "1200×100/(5000×3) = 8%.", "Maths", "Simple Interest Advanced", 2),
Q("Money doubles at SI in 8 years. Rate:", ["10%", "12.5%", "8%", "25%"], 1, "Interest = P → rate = 100/8 = 12.5%.", "Maths", "Simple Interest Advanced", 2),
Q("SI for 146 days on ₹7,300 at 10% (ordinary year):", ["₹292", "₹146", "₹365", "₹300"], 0, "7300 × 10% × 146/365 = ₹292.", "Maths", "Simple Interest Advanced", 3),
Q("Difference of SI at 6% vs 5% for ₹9,000 for 2 yrs:", ["₹90", "₹180", "₹270", "₹45"], 1, "1% × 9000 × 2 = 180.", "Maths", "Simple Interest Advanced", 2),
Q("₹4,000 lent partly? Equal sums at 5% & 6% earn total ₹440 in 2 yrs — each half ₹2,000 check: total SI:", ["₹440 ✓", "₹400", "₹480", "₹220"], 0, "2000×11%×2/... per sum: 200+240 = 440.", "Maths", "Simple Interest Advanced", 3),
Q("Amount after 3 yrs SI at 7% is ₹6,050. Principal approx:", ["₹5,000", "₹4,950", "₹5,200", "₹5,000 (6050/1.21)"], 3, "P = 6050/1.21 = 5,000.", "Maths", "Simple Interest Advanced", 3),

// ── Linear Seating ──
Q("Five friends in a row facing north: A at left end, B next to A, C middle. Order left→right starts:", ["A-B-C-...", "B-A-C", "C-A-B", "A-B-C fixed start"], 0, "Direct placement.", "Reasoning (বুদ্ধিমত্তা)", "Linear Seating", 1),
Q("In a row of 7 facing north, P is 3rd from the left and Q is 2nd from the right. How many sit between P and Q?", ["1", "2", "3", "4"], 1, "Q is 6th from the left; positions 4 and 5 sit between.", "Reasoning (বুদ্ধিমত্তা)", "Linear Seating", 2),
Q("Row facing south: left-right mirror — person at extreme left of viewer is actually:", ["Their own right end (south-facing person's left is east)", "Left end self", "Middle", "Viewer-left = east side"], 0, "Facing direction flips ends.", "Reasoning (বুদ্ধিমত্তা)", "Linear Seating", 3),
Q("Six students stand in a row: C-B-A-D-F-E. Who stands immediately left of D?", ["B", "F", "A", "C"], 2, "Read the chain: A is just left of D.", "Reasoning (বুদ্ধিমত্তা)", "Linear Seating", 2),
Q("Two rows facing each other: boy opposite girl. If A (row1) faces B (row2), B sits:", ["Behind A", "In front facing A", "Left only", "Facing A"], 1, "Face-to-face rows logic.", "Reasoning (বুদ্ধিমত্তা)", "Linear Seating", 1),
Q("Cinema row: 'two seats between X & Y' means persons count between:", ["2 persons (seats)", "3 gap seats reading confusion: seats between = 2 seats", "X Y adjacent", "2 seats"], 3, "Count seats strictly between.", "Reasoning (বুদ্ধিমত্তা)", "Linear Seating", 2),
Q("Fastest check in seating puzzle after drawing:", ["Ignore clues left", "Verify every clue one by one on final order", "Trust first draw", "Verify all"], 1, "One missed clue = wrong answer.", "Reasoning (বুদ্ধিমত্তা)", "Linear Seating", 1),
Q("Exchange seats: M was 5th from left in 12-row, swaps with N who was 9th from left. M now:", ["5th", "9th from left", "4th from right (12−9+1)", "9th"], 1, "Swap = take other's position.", "Reasoning (বুদ্ধিমত্তা)", "Linear Seating", 2),

// ── Tense Advanced ──
Q("'She has been reading since morning' — the tense is:", ["Present perfect continuous", "Past perfect", "Present perfect", "Past continuous"], 0, "Has been + verb-ing + since a point of time.", "English", "Tense Advanced", 1),
Q("By 2030, humans ___ on Mars base? Future perfect:'will have built' — correct sentence frame:", ["By 2030, they will have built a base", "They will building", "They have build yesterday mismatch", "Will have built"], 0, "Will have + V3 for by-future.", "English", "Tense Advanced", 3),
Q("Error: 'I am knowing the answer.' Correct:", ["I know the answer (stative verbs not continuous)", "I knowing", "I am know", "I know"], 0, "Know, believe, love avoid -ing normally.", "English", "Tense Advanced", 2),
Q("'If I had studied, I ___ passed' (past unreal):", ["would pass now present", "would have passed", "will pass", "Would have passed"], 3, "Third conditional.", "English", "Tense Advanced", 3),
Q("He said, 'I am busy.' In indirect speech: He said that he ___ busy.", ["is", "was", "will be", "am"], 1, "Backshift in reported speech.", "English", "Tense Advanced", 2),
Q("'The train leaves at 6 tomorrow' present simple because:", ["Timetable/schedule future", "Habit daily only", "Past fact", "Scheduled future"], 0, "Fixed programme uses present simple.", "English", "Tense Advanced", 2),
Q("'He used to smoke' means:", ["Past habit now stopped", "Present habit daily", "Future plan", "Past habit"], 3, "Used to = discontinued past.", "English", "Tense Advanced", 1),
Q("Sequence: 'When I reached, the film ___ already started.'", ["has", "had", "will", "had (past perfect for earlier past)"], 3, "Two past actions order.", "English", "Tense Advanced", 2),

// ── WB Handloom ──
Q("Baluchari saree of Bishnupur is famous for:", ["Only zari plain", "Woven Ramayana-Mahabharata scenes on pallu (silk)", "Bandhani dots Gujarat pair", "Epic panels"], 1, "Resham silk narrative weaving.", "West Bengal GK", "WB Handloom", 2),
Q("Tangail & Shantipuri sarees handloom clusters of:", ["Nadia (Shantipur-Fulia)", "Darjeeling wool", "Purulia silk tasar wild", "Shantipur-Fulia"], 3, "Fulia also refugee weaver rehabilitation history.", "West Bengal GK", "WB Handloom", 2),
Q("Jamdani technique from Bengal (now Bangladesh origin shared) means:", ["Printed block fast", "Hand-woven motifs (discontinuous weft) on loom", "Machine embroidery", "Hand jamdani"], 1, "Dhakai jamdani GI across delta heritage.", "West Bengal GK", "WB Handloom", 2),
Q("Bengal muslin history: 'woven air' muslin famed from:", ["Dhaka (Mughal-Roman trade legends)", "Only Manchester mills copy era end", "Kashmir shawl pair", "Dhaka muslin"], 3, "Colonial decline story of Dhaka muslin.", "West Bengal GK", "WB Handloom", 3),
Q("WB government handloom brand & outlets:", ["Tantuja (state handloom cooperative brand)", "Only private malls", "Khadi only centre KVIC separate", "Tantuja"], 0, "Tantirhat & Biswa Bangla outlets too.", "West Bengal GK", "WB Handloom", 3),
Q("Kantha stitch work done mainly by rural women on:", ["New silk only court", "Layered old cloth (recycling art)", "Leather", "Old cloth layers"], 1, "GI-tagged Nakshi Kantha.", "West Bengal GK", "WB Handloom", 1),
Q("Powerloom vs handloom debate for weavers centres on:", ["Fashion only", "Cheap powerloom copies undercutting hand weavers (Handloom Reservation Act protects items)", "Export ban desire", "Livelihood"], 1, "Handloom mark certifies genuine.", "West Bengal GK", "WB Handloom", 3),
Q("Murshidabad silk Baluchari's GI & silk weaving centre Bankura side:", ["Bishnupur (Bankura district)", "Only Kolkata shops origin claim", "Malda mango pair district silk separate", "Bishnupur"], 3, "Baluchari GI registered.", "West Bengal GK", "WB Handloom", 2),

// ── Vijayanagara ──
Q("Vijayanagara Empire founded 1336 by:", ["Harihara & Bukka (Sangama)", "Krishnadevaraya peak later", "Achyuta", "Harihara-Bukka"], 3, "Vidyaranya guidance tradition.", "History (ভারতের ইতিহাস)", "Vijayanagara", 1),
Q("Krishnadevaraya belonged to which dynasty?", ["Tuluva", "Sangama", "Saluva", "Aravidu"], 0, "The Tuluva dynasty's greatest ruler (1509-29).", "History (ভারতের ইতিহাস)", "Vijayanagara", 1),
Q("'Amuktamalyada' Telugu work by Krishnadevaraya is:", ["Only war diary Persian", "Poem on Andal & statecraft advice", "Grammar", "Andal poem"], 1, "Emperor-poet ('Andhra Bhoja').", "History (ভারতের ইতিহাস)", "Vijayanagara", 2),
Q("Hampi, with the Virupaksha and Vittala temples, stands on the river:", ["Tungabhadra", "Godavari", "Kaveri", "Krishna"], 0, "UNESCO World Heritage site (1986).", "History (ভারতের ইতিহাস)", "Vijayanagara", 1),
Q("Battle of Talikota (1565) — Vijayanagara defeated by:", ["Babur", "Combined Deccan Sultanates", "Portuguese Goa naval", "Deccan alliance"], 1, "Aliya Rama Raya fell; city sacked.", "History (ভারতের ইতিহাস)", "Vijayanagara", 2),
Q("Ashtadiggajas were:", ["Eight Telugu poets of Krishnadevaraya court (Allasani Peddana chief)", "War elephants unit pun trap", "Ministers council Mughal navaratna copy claim", "Eight poets"], 3, "Tenali Ramakrishna among them (folk wit).", "History (ভারতের ইতিহাস)", "Vijayanagara", 3),
Q("Foreign traveller Domingo Paes & Nuniz accounts from:", ["Portuguese (Krishnadevaraya & later era)", "Chinese Hiuen 7c Harsha", "Arab 8c", "Portuguese"], 3, "Rich Hampi descriptions.", "History (ভারতের ইতিহাস)", "Vijayanagara", 3),
Q("Vijayanagara nayankara system gave military chiefs (nayakas):", ["Only temple priest posts", "Land (amaram) for maintaining troops", "Sea ports free", "Nayaka land"], 1, "Later nayaka kingdoms (Madurai, Thanjavur).", "History (ভারতের ইতিহাস)", "Vijayanagara", 3),

// ── President Scenarios ──
Q("President can return a non-money bill once under Article:", ["111 (suspensive veto)", "368 amend self", "356 state", "111"], 3, "If repassed, must assent.", "Polity (সংবিধান)", "President Scenarios", 1),
Q("Pocket veto example famed: Zail Singh sitting on Postal Bill (1986) used power of:", ["Delaying assent indefinitely (no time limit in Art 111)", "Court stay", "Ordinance", "Pocket veto"], 3, "Indian pocket veto possibility.", "Polity (সংবিধান)", "President Scenarios", 3),
Q("President's election disputes decided by:", ["Supreme Court (Art 71)", "Parliament committee", "ECI final court also role conduct separate", "SC"], 3, "Election held per 1952 Act.", "Polity (সংবিধান)", "President Scenarios", 2),
Q("When both President & VP offices vacant, who acts as President (by 1969 Act line)?", ["PM", "Chief Justice of India", "Speaker LS first in line official (Speaker is for LS chair vacancy chain different)", "CJI"], 1, "Mohammad Hidayatullah acted 1969.", "Polity (সংবিধান)", "President Scenarios", 3),
Q("President nominates to Rajya Sabha (Art 80) members:", ["12 from literature, science, art & social service", " Anglo-Indian LS 331 removed 2020", "Either House with 2/3 of total membership at stages", "12 RS"], 3, "Sachin & Rekha examples (2012).", "Polity (সংবিধান)", "President Scenarios", 2),
Q("President's address to Parliament (Art 87) happens:", ["Budget only FM", "First session after general election & first session each year", "Daily zero hour", "Special address"], 1, "Motion of Thanks debate follows.", "Polity (সংবিধান)", "President Scenarios", 2),
Q("President can grant pardon in:", ["Only state law Union list no", "Union law offences, court martial & death sentences (Art 72)", "State HC contempt only", "Art 72 scope"], 3, "Mercy petitions via Home Ministry advice.", "Polity (সংবিধান)", "President Scenarios", 2),
Q("Impeachment of President (Art 61) needs charge by:", ["Either House with 2/3 of total membership at stages", "Only SC", "PM cabinet", "2/3 Parliament"], 0, "Quasi-judicial process; never used.", "Polity (সংবিধান)", "President Scenarios", 3),

// ── Metals & Non-metals ──
Q("Which metal is liquid at room temperature?", ["Mercury", "Lead", "Sodium", "Tin"], 0, "Mercury — toxic; digital thermometers replaced it.", "Science (বিজ্ঞান)", "Metals & Non-metals", 1),
Q("The most abundant metal in the Earth's crust is:", ["Iron", "Aluminium", "Copper", "Silicon"], 1, "Oxygen is the top element overall, but among metals it is aluminium.", "Science (বিজ্ঞান)", "Metals & Non-metals", 2),
Q("Which non-metal is used to kill germs in drinking water?", ["Chlorine", "Sulphur", "Carbon", "Phosphorus"], 0, "Also present in bleaching powder.", "Science (বিজ্ঞান)", "Metals & Non-metals", 1),
Q("Sodium kept in kerosene because:", ["It reacts violently with air/water", "It dissolves water oil opposite", "It shines dull quickly only", "Reactive"], 3, "Cut with knife — soft metal.", "Science (বিজ্ঞান)", "Metals & Non-metals", 2),
Q("Graphite (non-metal) conducts electricity, used as:", ["Electrode & pencil lead", "Insulator rubber class trap", "Mercury", "Electrode"], 3, "Diamond same element, opposite properties (allotropes).", "Science (বিজ্ঞান)", "Metals & Non-metals", 2),
Q("Metal best conductor of electricity:", ["Silver (copper second, used wiring cost)", "Iron", "Aluminium lines overhead", "Silver"], 3, "Copper practical choice.", "Science (বিজ্ঞান)", "Metals & Non-metals", 2),
Q("Galvanisation coats iron with zinc to prevent:", ["Shine only permanent", "Rusting (zinc sacrificial)", "Magnetism", "Rust"], 0, "Bucket & roof sheets.", "Science (বিজ্ঞান)", "Metals & Non-metals", 1),
Q("Brass is alloy of:", ["Copper + zinc", "Copper + tin bronze pair", "Iron carbon steel", "Cu+Zn"], 3, "Bronze = Cu+Sn memory pair.", "Science (বিজ্ঞান)", "Metals & Non-metals", 1),

// ── Commonwealth Games & India ──
Q("India hosted Commonwealth Games in:", ["2010 Delhi", "1982 Brisbane Aus host India medal memory", "10th", "2010"], 3, "Jawaharlal Nehru Stadium; CWG since 1930 (India debut 1934).", "General Knowledge", "Commonwealth Games", 1),
Q("Birmingham 2022 CWG: India finished medals table approx place:", ["4th (61 medals)", "1st Australia usual top", "10th", "4th"], 3, "Wrestling & weightlifting strength.", "General Knowledge", "Commonwealth Games", 3),
Q("First Indian woman to win CWG gold in weightlifting 2022?", ["Mirabai Chanu won gold 49kg (2022) star", "Karnam 2000 Olympics first woman medal pair", "War of nations slogan Olympics motto Latin", "Mirabai"], 3, "Also Jeremy Lalrinnunga gold men.", "General Knowledge", "Commonwealth Games", 3),
Q("CWG para sports integration special:", ["Separate years always Paralympics model", "Para events integrated in same Games medal table", "No para before 2030", "Integrated"], 1, "Bhavina Patel para TT gold 2022.", "General Knowledge", "Commonwealth Games", 3),
Q("India's lawn bowls women's fours historic gold 2022 nicknamed:", ["Only luck story", "'Lovely Choubey & team' beat South Africa final", "Junior debut team age myth amplified", "Women fours gold"], 1, "New sport limelight India.", "General Knowledge", "Commonwealth Games", 3),
Q("Commonwealth Games Federation motto spirit: Games called:", ["Friendly Games", "War of nations slogan Olympics motto Latin", "Para events integrated in same Games medal table", "Friendly"], 3, "71 nations & territories (not all sovereign).", "General Knowledge", "Commonwealth Games", 2),

// ── Classroom Questioning ──
Q("Wait time after asking a question should ideally be:", ["0 second fastest hand marks", "3-5 seconds (Mary Budd Rowe research) for thinking", "1 hour", "3-5 sec"], 1, "More hands & deeper answers.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Questioning", 2),
Q("'Why do you think so?' after an answer is:", ["Probing question", "Only scold", "Rhetorical", "Probing"], 3, "Asks reasoning evidence.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Questioning", 1),
Q("Funnel questioning goes:", ["One hard direct final first", "Broad → narrow specific", "Only yes-no chain bad habit all lesson", "Broad to narrow"], 1, "Guides to concept.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Questioning", 3),
Q("No-hands-up (cold call with lollipop sticks) strategy aims:", ["Punish shy forever no support", "All students ready to think (equity of participation)", "Speed fastest only opposite", "All think"], 1, "Warm calling with notice helps shy.", "Pedagogy (शिक्षাশাস্ত্র)", "Classroom Questioning", 3),
Q("Divergent questions have:", ["One fixed word answer", "Many acceptable answers (opinion, prediction)", "Only MCQ key", "Many answers"], 1, "'What if...' opens minds.", "Pedagogy (शिक्षাশাস্ত্র)", "Classroom Questioning", 1),
Q("Teacher asks & answers own question instantly — flaw:", ["Time save good always", "Students stop thinking (no wait/participation)", "Discipline best", "Kills thinking"], 1, "Let silence work.", "Pedagogy (शिक्षাশাস্ত্র)", "Classroom Questioning", 2),
Q("Hinge question in middle of lesson checks:", ["Only attendance", "Whether class understood enough to proceed (branch decision)", "Final marks record", "Mid-lesson check"], 1, "If wrong, reteach now.", "Pedagogy (शিক্ষাশাস্ত্র)", "Classroom Questioning", 3),

// ── Mobile Banking Safety ──
Q("Banking app should be downloaded only from:", ["Official Play Store/App Store via bank link", "APK file forwarded groups", "Ad banner install", "Official store"], 3, "Fake banking apps steal credentials.", "Computer & ICT", "Mobile Banking Safety", 1),
Q("Phone screen lock for banking phone best:", ["None quick", "Fingerprint/PIN with auto-lock short", "Pattern visible paper write", "Biometric+PIN"], 1, "Lock SIM with PIN too.", "Computer & ICT", "Mobile Banking Safety", 1),
Q("Public Wi-Fi in station for urgent bank transfer:", ["Safest fast", "Avoid banking on open Wi-Fi (use mobile data)", "VPN paid must court", "Use mobile data"], 1, "Captive portals can be fake.", "Computer & ICT", "Mobile Banking Safety", 2),
Q("Bank SMS sender IDs & links: official banks advise:", ["Click SMS link update KYC", "Banks don't send login links (visit app/branch)", "SMS link safe logo", "No login links"], 3, "Sender ID spoofing happens.", "Computer & ICT", "Mobile Banking Safety", 2),
Q("App permissions: banking app asking contacts/SMS access need:", ["Grant all fast", "Check necessity (SMS may be for device binding in India; contacts rarely)", "Root phone first", "Check purpose"], 1, "Review in settings.", "Computer & ICT", "Mobile Banking Safety", 3),
Q("Lost phone with banking apps — first calls:", ["Post social", "Bank to block channels + SIM block & 1930 if misuse", "Buy new only data gone fine", "Block bank+SIM"], 3, "Remote wipe Android/iOS.", "Computer & ICT", "Mobile Banking Safety", 1),
Q("Transaction alerts ON help:", ["Waste battery only", "Instant fraud detection (report unknowns fast)", "Bank charges alert free trap", "Detect fraud"], 0, "Check mini statements weekly.", "Computer & ICT", "Mobile Banking Safety", 2),

// ── GST Rate Logic ──
Q("GST's input tax credit chain breaks when a seller:", ["Issues invoice no tax deposit (buyer ITC at risk — check GSTR-2B)", "Gives discount", "Sells interstate IGST pair", "Unpaid tax risk"], 3, "Buy from compliant sellers.", "Economy (অর্থনীতি)", "GST Logic", 3),
Q("IGST applies on:", ["Inter-state supply & imports", "Intra-state CGST+SGST pair", "Only exports zero rated confusion set", "Inter-state"], 3, "Destination-based tax.", "Economy (অর্থনীতি)", "GST Logic", 1),
Q("Exports under GST are:", ["Taxed highest", "Zero-rated (refund/LUT route)", "Banned registered", "Zero rated"], 1, "Make in India competitiveness.", "Economy (অর্থনীতি)", "GST Logic", 2),
Q("GST compensation cess applies on:", ["All vegetables", "Demerit/luxury goods (tobacco, aerated drinks, cars)", "Books exempt pair", "Demerit goods"], 3, "States compensated 5 yrs (2017-22) then loan servicing extended.", "Economy (অর্থনীতি)", "GST Logic", 3),
Q("Place of supply for services (B2C online) generally:", ["Seller state always", "Location of recipient", "Delhi GSTN HQ", "Recipient"], 1, "OIDAR rules for foreign apps.", "Economy (অর্থনীতি)", "GST Logic", 3),
Q("GST registration mandatory threshold (goods, normal states) generally:", ["₹40 lakh turnover (services ₹20 lakh, special states lower)", "₹1 lakh all", "₹1 crore only", "40 lakh goods"], 3, "Limits revised over years.", "Economy (অর্থনীতি)", "GST Logic", 3),

// ── Muktibodh ──
Q("'ब्रह्मराक्षस' किसकी प्रसिद्ध लंबी कविता?", ["गजानन माधव मुक्तिबोध", "अज्ञेय असाध्य वीणा", "दिनकर", "मुक्तिबोध"], 3, "मध्यवर्गीय बौद्धिक की आत्म-संघर्ष गाथा।", "Hindi / हिन्दी", "मुक्तिबोध", 3),
Q("'अंधेरे में' मुक्तिबोध की:", ["आत्मपरक लंबी कविता (मनु-रूपक विवाद)", "मंच नाटक", "बाल कथा", "लंबी कविता"], 3, "'भूल गलती' भी उनकी प्रमुख कविता।", "Hindi / हिन्दी", "मुक्तिबोध", 3),
Q("मुक्तिबोध का गद्य-संग्रह 'विपात्र' व डायरी 'एक साहित्यिक की डायरी' — वे किस आंदोलन से गहरे जुड़े अंत में?", ["प्रगतिवादी-नई कविता सेतु (मार्क्सवादी चेतना + मनोविश्लेषण)", "रीति दरबार", "केवल भक्ति", "प्रगति-नई कविता"], 3, "नई कविता के पुरोधा आलोचक भी।", "Hindi / हिन्दी", "मुक्तिबोध", 3),
Q("मुक्तिबोध की कविता-भाषा की पहचान:", ["केवल मीठी गीतमयता पंत भ्रम", "जटिल बिंब, लंबी वाक्य-धारा व आत्मसंघर्ष (दुर्गम कवि)", "सरल दोहा संत", "जटिल बिंब"], 1, "मरणोत्तर प्रतिष्ठा पाई।", "Hindi / हिन्दी", "मुक्तिबोध", 3),

// ── Rahim ──
Q("'रहिमन धागा प्रेम का, मत तोरो चटकाय' — रहीम के दोहे किस भाषा मिश्रण में?", ["अवधी-ब्रज लोकभाषा", "केवल फारसी दरबारी", "संस्कृत श्लोक मात्र", "लोकभाषा दोहे"], 3, "अकबर के नवरत्न अब्दुल रहीम खानखाना।", "Hindi / हिन्दी", "रहीम", 1),
Q("रहीम ने किस महाकाव्य का फारसी अनुवाद किया (बाबरनामा के साथ उनका अनुवाद कार्य)?", ["रामायण का फारसी अनुवाद रहीम से जुड़ा", "केवल दोहे ही लिखे भ्रम", "महाभारत राज्मनामा दल अनुवाद अकबर युग", "रामायण अनुवाद"], 3, "बहुभाषी दरबारी कवि।", "Hindi / हिन्दी", "रहीम", 3),
Q("'जो रहीम उत्तम प्रकृति, का कर सकत कुसंग' दोहे का भाव:", ["संगति का प्रभाव सीमित (चंदन विष व्यापै नहीं)", "कुसंग सर्वनाश पक्का", "धन ही सब", "सत्संग सीमा"], 3, "लिपटे रहत भुजंग उदाहरण।", "Hindi / हिन्दी", "रहीम", 2),
Q("रहीम के दोहे नीति के साथ किसका समन्वय दिखाते हैं?", ["हिंदू-मुस्लिम सांस्कृतिक समन्वय (कृष्ण भक्ति पद भी)", "केवल युद्ध नीति", "दरबार चापलूसी", "समन्वय"], 3, "नगरशोभा व बरवै भी रचे।", "Hindi / हिन्दी", "रहीम", 2),
Q("Commonwealth Games began in 1930 at:", ["Hamilton, Canada", "London", "Sydney", "Delhi"], 0, "First held as the British Empire Games.", "General Knowledge", "Commonwealth Games", 3),
Q("The Commonwealth Games are held every:", ["4 years", "2 years", "3 years", "5 years"], 0, "Like the Olympics, on a four-year cycle.", "General Knowledge", "Commonwealth Games", 1),
Q("Asking all students to write one line answer on mini-boards is called:", ["Show-me boards (all-student response)", "Only viva", "Dictation", "Reading aloud"], 0, "Every student answers at once — teacher sees all thinking.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Questioning", 2),
Q("Your bank app logged in on a friend's phone. You should:", ["Leave it, friend is trusted", "Log out everywhere and change password", "Share OTP once", "Delete the app only"], 1, "Use the bank's session/device management to sign out all devices.", "Computer & ICT", "Mobile Banking Safety", 2),
Q("GST on most services (standard rate) is:", ["18%", "12%", "28%", "5%"], 0, "18% is the standard services slab.", "Economy (অর্থনীতি)", "GST Logic", 2),
Q("Which item is generally GST-exempt?", ["Fresh unprocessed vegetables", "Packaged branded snacks", "Restaurant meals (taxed)", "Cars"], 0, "Basic fresh food is largely exempt/nil-rated.", "Economy (অর্থনীতি)", "GST Logic", 2),
Q("'अंधेरे में' के रचनाकार मुक्तिबोध का पूरा नाम:", ["गजानन माधव मुक्तिबोध", "सच्चिदानंद वात्स्यायन", "त्रिलोचन शास्त्री", "शमशेर बहादुर Singh"], 0, "नई कविता के प्रमुख कवि-चिंतक।", "Hindi / हिन्दी", "मुक्तिबोध", 2),
Q("मुक्तिबोध की कविता 'भूल गलती' का स्वर:", ["आत्मालोचन व सामाजिक भूल की चेतना", "केवल श्रृंगार", "बाल-मन", "युद्ध-वर्णन"], 0, "भूल को स्वीकार कर सुधार की कविता।", "Hindi / हिन्दी", "मुक्तिबोध", 3),
Q("मुक्तिबोध से जुड़ी पत्रिका/आंदोलनिक परिवेश:", ["प्रगतिवाद से नई कविता का सेतु", "रीतिकालीन दरबार", "छायावाद का आरंभ 1918", "भारतेन्दु मंडल"], 0, "मार्क्सवादी चेतना और मनोविश्लेषण का संगम।", "Hindi / हिन्दी", "मुक्तिबोध", 3),
Q("मुक्तिबोध का निधन हुआ:", ["1964 (अल्पायु में)", "1990", "1947", "2001"], 0, "मुख्य प्रतिष्ठा मरणोत्तर मिली।", "Hindi / हिन्दी", "मुक्तिबोध", 3),
Q("'रहिमन पानी राखिए, बिन पानी सब सून' दोहे में पानी के अर्थ:", ["जल, लज्जा (इज़्ज़त) व चमक — त्रिअर्थी श्लेष", "केवल पीने का पानी", "वर्षा ऋतु", "नदी का नाम"], 0, "मोती, मानुष व चून का उदाहरण प्रसिद्ध है।", "Hindi / हिन्दी", "रहीम", 2),
Q("रहीम अकबर के दरबार में किस पद से जुड़े (खानखाना)?", ["नवरत्नों में एक, सेनापति व कवि", "केवल खजांची", "दरबारी गायक तानसेन-पद", "राजकुमार"], 0, "अब्दुल रहीम खान-ए-खाना बैरम खाँ के पुत्र थे।", "Hindi / हिन्दी", "रहीम", 2),
Q("'बड़े काम ओधे करै, तो न बड़ाई होय' रहीम सिखाते हैं:", ["पद नहीं, कर्म से बड़प्पन", "ऊँचा पद ही सम्मान", "धन ही महानता", "वंश ही सब"], 0, "'रहिमन यों सुख होत है, उपकारी के संग' की नीति-धारा।", "Hindi / हिन्दी", "रहीम", 3),
Q("रहीम के 'बरवै' छंद में प्रसिद्ध प्रेम-वर्णन नायिका:", ["बरवै नायिका (नायिका-भेद परंपरा)", "केवल युद्ध वीरांगना", "ग्राम बालिका आधुनिक", "देवी स्तोत्र"], 0, "बरवै रहीम का प्रिय छंद माना जाता है।", "Hindi / हिन्दी", "रहीम", 3),
];
