// Apexia Step 94 — Content Batch 68: alligation / circular seating / relative clauses / Bengal cinema masters / British education / MCC scenarios / AQI / harvest festivals / ABCD objectives / phishing deep / Murshidabad silk / Kiriti detective / Dinkar Rashmirathi. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch67Questions: BankQ[] = [
// ── Alligation & Mixtures Advanced ──
Q("Milk ₹60/L mixed with water (₹0) to get mixture ₹45/L. Ratio milk:water?", ["3:1", "2:1", "1:1", "4:1"], 0, "Alligation: water part = 60−45=15, milk part 45−0=45 → 45:15? Wait rule: quantity cheap:dear = (dear−mean):(mean−cheap) = (60−45):(45−0)=15:45=1:3 water:milk → milk:water 3:1.", "Maths", "Alligation", 3),
Q("Two vessels have milk fractions 3/5 and 4/7. Mixing them equally, the milk fraction of the result is:", ["29/70", "41/70", "1/2", "7/12"], 1, "Equal mix: (3/5 + 4/7)/2 = 41/70 milk.", "Maths", "Alligation", 3),
Q("A 80 L mixture has milk:water 7:3. How much water to add for 1:1?", ["20 L", "32 L (milk 56 fixed, water needs 56 → add 32)", "24 L", "40 L"], 1, "Milk 56 L; make water 56 from 24 → add 32.", "Maths", "Mixtures", 3),
Q("Tea ₹240/kg mixed with ₹320/kg in ratio 3:1. Mean price?", ["₹280", "₹260", "₹300", "₹250"], 1, "(720+320)/4 = ₹260.", "Maths", "Alligation", 2),
Q("Remove 10 L from 50 L pure milk, add water; repeat once. Milk left fraction:", ["64% ((40/50)²)", "60%", "80%", "36%"], 0, "Each step retains 4/5; twice → 16/25 = 64%.", "Maths", "Mixtures", 3),
Q("Profit by mixing: cost ₹40 & ₹50 rice sold ₹48 avg cost of mix equal parts ₹45 — profit % on cost:", ["6.67%", "5%", "10%", "8% sell 48 means gain 3/45"], 0, "Gain ₹3 on ₹45 = 6.67%.", "Maths", "Alligation", 2),
Q("A container has milk:water = 5:1. Adding 6 L of water makes it 5:2. How much milk is there?", ["25 L", "30 L", "20 L", "15 L"], 1, "Let parts be 5k and k; k+6 = 2k gives k=6, so milk = 5×6 = 30 L.", "Maths", "Mixtures", 3),
Q("Alligation cross gives ratio of quantities inversely to:", ["Prices themselves", "Differences from mean (opposite arms)", "Volume total", "Profit"], 1, "Cross-subtraction rule.", "Maths", "Alligation", 2),

// ── Circular Seating ──
Q("6 people sit in circle facing centre. A opposite B, C to right of A, D between B & C... in circular order A-C-B-D, opposite pairs (6 seats): remaining two are opposite:", ["Each other", "A", "C", "No opposites circle even"], 0, "In 6-seat circle seat1 opposite seat4 pattern — left pair face each other.", "Reasoning (বুদ্ধিমত্তা)", "Circular Seating", 3),
Q("Facing centre, 'left' of a person in circular seating is taken clockwise or anticlockwise (facing centre convention)?", ["Clockwise is left when facing centre (mirror of outside view) — exam key: person facing centre, their left hand points clockwise direction around table", "Anticlockwise always", "Depends on north", "No rule"], 0, "Draw arrows: centre-facing left = clockwise travel.", "Reasoning (বুদ্ধিমত্তা)", "Circular Seating", 3),
Q("If all face outward (away from centre), left-right senses:", ["Same as centre", "Reverse compared to centre-facing", "Left becomes opposite seat", "No effect"], 1, "Outward facing flips directions.", "Reasoning (বুদ্ধিমত্তা)", "Circular Seating", 2),
Q("P is 3rd to left of Q in 8-person centre-facing circle. P relative opposite-wise:", ["Opposite if 4th; 3rd left means not opposite (opposite is 4th in 8)", "Opposite", "Immediate", "Same"], 0, "Opposition distance = total/2 = 4 seats.", "Reasoning (বুদ্ধিমত্তা)", "Circular Seating", 2),
Q("Linear row facing north: A is left of B means A is:", ["West of B (on viewer's left when facing north? When persons face north, their left is west)", "East", "Front", "Behind"], 0, "North-facing person's left hand = west.", "Reasoning (বুদ্ধিমত্তা)", "Seating Revision", 2),
Q("Two persons between A & B in 10-circle: possible seat gaps counted:", ["Only one side count given ambiguity — exams specify 'two between' can be either arc unless order fixed; definite arrangements need more clues", "Always opposite", "Adjacent", "Same seat"], 0, "Circular puzzles need direction clues to fix arcs.", "Reasoning (বুদ্ধিমত্তা)", "Circular Seating", 3),
Q("Square table seating, corners vs sides: 8 persons — persons at corners face:", ["Centre typically, corners diagonal directions", "Outside must law", "North all", "Each other pairs only"], 0, "Corner sitters face centre diagonally in standard puzzles.", "Reasoning (বুদ্ধিমত্তা)", "Circular Seating", 2),
Q("Fastest way to solve circular puzzle:", ["Guess one", "Fix one person as reference & place definite pairs first", "Start from options all full draw 4 times", "Skip always"], 1, "Anchor + definite clues method.", "Reasoning (বুদ্ধিমত্তা)", "Circular Seating", 1),

// ── Relative Clauses ──
Q("'The boy ___ broke the window is my cousin.'", ["which", "who", "whom object needed", "whose"], 1, "Who for person-subject.", "English", "Relative Clauses", 1),
Q("'The book ___ I bought yesterday is lost.'", ["who person", "which/that (can be omitted)", "whom", "whose"], 1, "Object relative can drop: The book I bought...", "English", "Relative Clauses", 2),
Q("'Mr. Roy, ___ house is big, is rich.'", ["who", "whose", "whom", "which"], 1, "Whose = possession.", "English", "Relative Clauses", 1),
Q("'This is the place ___ we met.'", ["which object place noun trap", "where", "who", "when time"], 1, "Where for place adverb.", "English", "Relative Clauses", 2),
Q("Error: 'The man whom I think is honest...' — 'whom' here should be:", ["who (subject of 'is honest'; 'I think' inserted)", "whose", "which", "that whom standard formal"], 0, "Remove insertion to test.", "English", "Relative Clauses", 3),
Q("'The reason ___ he left is unknown' standard:", ["why / for which (that)", "who", "whom", "whose"], 0, "Reason why / reason that.", "English", "Relative Clauses", 2),
Q("Non-defining clause needs commas: 'My father, ___ is a teacher, lives in Kolkata.'", ["that never in non-defining", "who", "no pronoun drop", "which father"], 1, "'That' avoided after comma in formal keys.", "English", "Relative Clauses", 3),
Q("'All ___ glitters is not gold' fixed phrase:", ["which", "that", "who", "what no antecedent would be 'What glitters...' change head"], 1, "All that glitters...", "English", "Relative Clauses", 1),

// ── Bengal Cinema Masters ──
Q("Ritwik Ghatak's partition trilogy includes 'Meghe Dhaka Tara', 'Komal Gandhar' &:", ["Subarnarekha", "Charulata Ray", "Devi Ray", "Jukti Ghatak later"], 0, "Refugee Bengal's epic lament.", "West Bengal GK", "Bengal Cinema", 2),
Q("Mrinal Sen's 'Bhuvan Shome' (1969) landmark because:", ["First Bengali colour", "Sparked Indian New Wave (Hindi film by Bengali master)", "Only documentary", "Ray's debut assistant"], 1, "Mrinal Sen & New Indian Cinema pioneer (with Satyajit Ray parallel earlier).", "West Bengal GK", "Bengal Cinema", 2),
Q("Tapan Sinha's 'Kabuliwala' (1957) is based on a story by:", ["Rabindranath Tagore", "Premchand", "Bibhutibhushan Bandopadhyay", "Sarat Chandra Chattopadhyay"], 0, "Tagore's beloved tale of the Kabul fruit-seller and Mini.", "West Bengal GK", "Bengal Cinema", 3),
Q("The Uttam Kumar–Suchitra Sen pair's iconic film is:", ["Saptapadi (1961)", "Pather Panchali", "Meghe Dhaka Tara", "Devi"], 0, "Saptapadi is their signature romance; also Harano Sur and Sharey Chuattor.", "West Bengal GK", "Bengal Cinema", 2),
Q("Satyajit Ray's music for his later films:", ["Always Ravi Shankar all films myth", "Ray composed himself for many later films (from Teen Kanya onward largely)", "Only western band", "Ustad Vilayat all"], 1, "Early: Ravi Shankar, Vilayat Khan, Ali Akbar; later own scores.", "West Bengal GK", "Bengal Cinema", 3),
Q("'Goopy Gyne Bagha Byne' (1969) director & source:", ["Satyajit Ray from Upendrakishore's tale", "Mrinal Sen folk", "Ghatak", "Tapan Sinha"], 0, "Satayjit's grandfather's story filmed.", "West Bengal GK", "Bengal Cinema", 1),
Q("Rituparno Ghosh's 'Chokher Bali' (2003) adapted:", ["Tagore novel", "Sarat Sarat", "Bankim", "Original teleplay"], 0, "Aishwarya Rai as Binodini.", "West Bengal GK", "Bengal Cinema", 3),
Q("The first Bengali talkie (1931) was:", ["Jamai Shashthi", "Billwamangal", "Pather Panchali", "Dena Paona (silent)"], 0, "Amar Chowdhury's Jamai Shashthi (April 1931) was the first Bengali talkie (short).", "West Bengal GK", "Bengal Cinema", 3),

// ── Education Under British Rule ──
Q("Wood's Despatch (1854) is called:", ["Magna Carta of English education in India", "Macaulay minute itself", "Hunter report", "Charter 1813"], 0, "Universities of Calcutta-Bombay-Madras 1857 fruit.", "History (ভারতের ইতিহাস)", "Colonial Education", 1),
Q("Macaulay's Minute (1835) decided medium of higher education:", ["Persian", "English (Anglicist victory)", "Sanskrit", "Vernacular only all levels"], 1, "'Downward filtration' theory era.", "History (ভারতের ইতিহাস)", "Colonial Education", 1),
Q("Hunter Commission (1882) focused mainly on:", ["University PG", "Primary & secondary education state withdrawal debate", "Technical only", "Women university only"], 1, "W.W. Hunter; primary education to local bodies.", "History (ভারতের ইতিহাস)", "Colonial Education", 2),
Q("Wardha Scheme (1937) of Gandhi proposed:", ["English elite schools", "Basic education (Nai Talim) through craft, mother tongue, free 7 years", "Only religious schools", "Exam-only rote"], 1, "Zakir Husain committee shaped it.", "History (ভারতের ইতিহাস)", "Colonial Education", 2),
Q("Saddler Commission (1917) was for:", ["Calcutta University reforms (intermediate & unitary universities ideas)", "Primary only", "Army education", "Press"], 0, "Michael Sadler; Dhaka University outcome line.", "History (ভারতের ইতিহাস)", "Colonial Education", 3),
Q("First women's university in India (1916) by Karve:", ["SNDT Women's University, Bombay/Pune", "Bethune college upgraded claim degree", "Delhi Lady Hardinge medical separate", "SNDT"], 0, "Dhondo Keshav Karve founded in Pune.", "History (ভারতের ইতিহাস)", "Colonial Education", 2),
Q("Charter Act 1813 education clause allotted per year:", ["₹1 lakh", "₹10 lakh modern value trap", "₹1 crore", "Nothing"], 0, "First state education grant in India.", "History (ভারতের ইতিহাস)", "Colonial Education", 2),
Q("Raleigh Commission & Indian Universities Act 1904 under Curzon led to:", ["More autonomy loved all", "Tighter government control over universities ( criticised as control act)", "Free education all", "Universities closed"], 1, "Gokhale opposed in Imperial Council.", "History (ভারতের ইতিহাস)", "Colonial Education", 3),

// ── MCC Enforcement Scenarios ──
Q("Scenario: After election announcement, a minister announces new free laptops for voters of poll-bound state. ECI may:", ["Ignore model period", "Stop/ review announcement violating MCC (no new schemes to influence voters)", "ECI orders votes", "Court martial"], 1, "MCC bars new policy carrots after schedule.", "Polity (সংবিধান)", "MCC Scenarios", 2),
Q("Official car & staff used for party campaign during elections:", ["Normal perk", "MCC violation (official machinery misuse)", "Only if CM", "ECI pays fuel"], 1, "Level playing field rule.", "Polity (সংবিধান)", "MCC Scenarios", 1),
Q("Campaigning must stop (silence period) generally ___ before poll close (per law 48h ending).", ["Campaign ends 48 hours before hour fixed for conclusion of poll", "On voting morning ok rallies", "No silence rule", "Week before"], 0, "Sec 126 RP Act prohibition window.", "Polity (সংবিধান)", "MCC Scenarios", 2),
Q("Hate speech / appeal on religion in campaign can attract:", ["Only warning always no law", "MCC action + RP Act corrupt practice & IPC sections", "Bonus votes", "ECI promotion"], 1, "Abhiram Singh judgment widened 'his religion' reading.", "Polity (সংবিধান)", "MCC Scenarios", 3),
Q("Paid news (news disguised as ads for candidate) is treated:", ["Free speech absolute", "MCC/election expense violation concern (media certification committees)", "Duty of media", "ECI writes it"], 1, "MCMC pre-certifies political ads.", "Polity (সংবিধান)", "MCC Scenarios", 3),
Q("Freebies promise in manifesto: SC (Subramaniam Balaji case) held manifesto promises:", ["Always corrupt practice bribery court cancels", "Not corrupt practice per se; ECI to frame manifesto guidelines (distinguish from individual bribe)", "Illegal all", "Parties banned"], 1, "Later freebies debate continues (2022+ pleas).", "Polity (সংবিধান)", "MCC Scenarios", 3),
Q("Transfer of election-area officers during poll process needs:", ["Minister order daily", "ECI consultation/approval for key officers (DM/SP)", "Governor gift", "No check"], 1, "ECI controls poll machinery once announced.", "Polity (সংবিধান)", "MCC Scenarios", 2),
Q("Booth capturing & rigging countered historically by T.N. Seshan-era strictness under ECI powers Art:", ["324 reservoir of power", "356", "19 only speech", "368"], 0, "Seshan (CEC 1990-96) MCC enforcement icon.", "Polity (সংবিধান)", "MCC Scenarios", 2),

// ── Air Pollution & AQI ──
Q("AQI means:", ["Air Quality Index (0-500 scale India categories)", "Airport code", "Water purity", "Noise scale dB same"], 0, "Good ≤50; severe >400 band top.", "Science (বিজ্ঞান)", "Air Pollution", 1),
Q("PM2.5 particles danger because:", ["Too big enter nose only no depth", "Tiny — reach deep lungs & blood", "Visible smoke only", "Harmless dust"], 1, "2.5 micrometre killers.", "Science (বিজ্ঞান)", "Air Pollution", 1),
Q("Stubble burning contribution debate region:", ["WB delta winter smog main Punjab-Haryana-Delhi NCR smog factor among many", "Kerala coast", "NE hills only", "Goa"], 0, "Multi-source: vehicles, dust, industry, firecrackers too.", "Science (বিজ্ঞান)", "Air Pollution", 2),
Q("Odd-even car scheme & GRAP in Delhi are:", ["Permanent law of physics", "Emergency graded response to severe AQI", "Tax schemes", "Only publicity no rule basis CAQM"], 1, "GRAP stages by CAQM.", "Science (বিজ্ঞান)", "Air Pollution", 2),
Q("Catalytic converters in vehicles reduce:", ["All CO2 zero", "CO, HC & NOx toxic emissions (not CO2)", "Noise", "Fuel use sure half"], 1, "BS-VI fuel/vehicle standards tightened.", "Science (বিজ্ঞান)", "Air Pollution", 3),
Q("Indoor air pollution in rural homes mainly from:", ["AC", "Chulha smoke (biomass) harming women/children", "TV", "Mobile"], 1, "Ujjwala LPG answer to it.", "Science (বিজ্ঞান)", "Air Pollution", 1),
Q("Acid rain gases:", ["O2 & N2 innocent bulk", "SO2 & NOx → sulphuric/nitric acids", "Argon", "Methane direct acid gas in school simplification no"], 1, "Taj Mahal yellowing concern (Mathura refinery case).", "Science (বিজ্ঞান)", "Air Pollution", 2),
Q("Best personal protection on severe AQI day:", ["Run marathon morning", "N95 fit mask, limit outdoor exertion, indoor purifier if possible", "Cotton hanky equals N95 claim false", "Ignore children fine"], 1, "Vulnerable groups extra care.", "Science (বিজ্ঞান)", "Air Pollution", 1),

// ── Harvest Festivals of India ──
Q("Makar Sankranti harvest sun festival names in WB & Assam:", ["Poila & Bohag only new year different season", "Poush Parbon (WB) & Magh Bihu (Assam)", "Onam", "Pongal TN"], 1, "Mid-January harvest gratitude.", "General Knowledge", "Festivals of India", 1),
Q("Pongal's main dish & Surya worship state:", ["Tamil Nadu", "Punjab Lohri pair north", "Kerala Onam sadhya swap", "TN"], 0, "Sweet pongal in new clay pot.", "General Knowledge", "Festivals of India", 1),
Q("Lohri bonfire & rewari belongs to:", ["Punjab (day before Sankranti)", "Odisha", "Manipur", "Goa"], 0, "Rabi harvest warmth.", "General Knowledge", "Festivals of India", 1),
Q("Onam celebrates harvest & King Mahabali in:", ["Kerala", "TN", "AP", "Karnataka"], 0, "Pookalam & Vallamkali boat races.", "General Knowledge", "Festivals of India", 1),
Q("Nuakhai (new rice eating) major agrarian festival of:", ["Western Odisha", "Sundarbans", "Darjeeling", "Tripura"], 0, "Sambalpur region pride.", "General Knowledge", "Festivals of India", 2),
Q("Baisakhi marks the harvest season and the founding of the Khalsa Panth (1699) in:", ["Punjab", "West Bengal", "Haryana", "Himachal Pradesh"], 0, "Guru Gobind Singh founded the Khalsa on Baisakhi 1699.", "General Knowledge", "Festivals of India", 2),
Q("Wangala (100 drums) harvest festival of Garo tribe state:", ["Meghalaya", "Mizoram", "Nagaland Hornbill umbrella", "Sikkim"], 0, "Sun god Misi Saljong thanks.", "General Knowledge", "Festivals of India", 3),
Q("Karam festival of tree worship in Jharkhand-WB tribal belt celebrates:", ["Karam tree & youth fertility of crops monsoon end", "Sea god", "Snow", "Industry"], 0, "Jangalmahal Karam Parab.", "General Knowledge", "Festivals of India", 3),

// ── ABCD Objectives ──
Q("In ABCD objective model, 'A' stands for:", ["Activity", "Audience (learners)", "Aim author", "Assessment"], 1, "Audience-Behaviour-Condition-Degree.", "Pedagogy (शिक्षाशास्त्र)", "Lesson Objectives", 2),
Q("'Students will solve 8 of 10 fraction sums correctly in 15 minutes' — Degree part is:", ["Solve", "8 of 10 correctly (criterion) & time condition overlaps — degree = accuracy standard", "Students audience", "Fraction topic content"], 1, "Measurable mastery bar.", "Pedagogy (शিক্ষाशास्त्र)", "Lesson Objectives", 3),
Q("Weak objective: 'Teacher will teach nouns well' flaw:", ["Too short only length", "Teacher-centred & unmeasurable ('well' vague, no learner behaviour)", "Noun topic bad", "No date"], 1, "Objectives state learner outcomes.", "Pedagogy (शिक्षाशास्त्र)", "Lesson Objectives", 1),
Q("Best observable verb for 'understand' level conversion:", ["Know inside head", "Explain in own words / give example", "Feel", "Appreciate silently"], 1, "Observable evidence verbs.", "Pedagogy (शिक्षाशास्त्र)", "Lesson Objectives", 2),
Q("Condition in objective example: 'Given a map of India...' specifies:", ["Degree marks", "Tools/situation allowed during performance", "Audience class", "Verb"], 1, "Given X, learner will do Y.", "Pedagogy (शिक्षाशास्त्र)", "Lesson Objectives", 3),
Q("Bloom verb for creating level in writing task:", ["List", "Compose/design an original poem-plan", "Define", "Copy"], 1, "Create is pyramid top (revised).", "Pedagogy (शिक्षाशास्त्र)", "Lesson Objectives", 1),
Q("Objective alignment triangle: objectives, activities & ___ must match.", ["Decor", "Assessment", "Seating colour", "Bell timing"], 1, "Teach what you test, test what you taught.", "Pedagogy (शिक्षाशास्त्र)", "Lesson Objectives", 2),
Q("For weak learners, objective broken into sub-objectives example:", ["One giant essay day-1", "Identify verb → choose verb → use verb in own sentence (steps)", "Only final exam", "Copy essay"], 1, "Successive mastery stairs Apexia style.", "Pedagogy (शिक्षाशास्त्र)", "Lesson Objectives", 2),

// ── Phishing Deep Dive ──
Q("Email 'From' name shows bank but address is bank-secure@mail.ru — this is:", ["Bank foreign branch", "Display-name spoofing (check full address)", "Official all banks use .ru", "Promotion"], 1, "Hover/tap sender to reveal real address.", "Computer & ICT", "Phishing Defence", 2),
Q("Urgent threat + secrecy + payment link trio is classic:", ["Bank policy style", "Social engineering pressure pattern of phishing", "Festival offer", "Update norm"], 1, "Pause is protection.", "Computer & ICT", "Phishing Defence", 1),
Q("QR code pasted over shop's payment code can:", ["Discount", "Divert your payment to fraudster's account (check name on screen before paying)", "Double balance", "Nothing sticker harmless"], 1, "Verify payee name every scan.", "Computer & ICT", "Phishing Defence", 2),
Q("'Screen sharing app' asked by fake KYC caller allows:", ["Speed repair only", "Fraudster to see OTP & control phone (bank never asks AnyDesk/TeamViewer)", "Free net", "Antivirus"], 1, "Never install remote-access on bank caller's say-so.", "Computer & ICT", "Phishing Defence", 1),
Q("Typo-squatting domains example:", ["apexiawb.pages.dev official", "apexia-wb-exam.xyz lookalike selling forms", "wbpsc.gov.in", "ssc.gov.in"], 1, "One letter off = fake site.", "Computer & ICT", "Phishing Defence", 2),
Q("If you entered password on fake site, immediate order:", ["Wait & watch", "Change real password from official app, enable 2FA, alert bank if financial", "Post story", "Delete browser history only enough"], 1, "Minutes matter.", "Computer & ICT", "Phishing Defence", 2),
Q("Voice phishing (vishing) 'digital arrest' fear call: real police/CBI:", ["Arrests on video call & demands money transfer", "Never demand money by call nor 'digital arrest' you online — cut & report 1930", "WhatsApp court summons valid service alone enough pay", "Ask gift cards"], 1, "Government advisory repeats this.", "Computer & ICT", "Phishing Defence", 1),
Q("Attachment 'double extension' file.pdf.exe is:", ["PDF", "Executable disguised as PDF (show file extensions)", "Safe zip", "Image"], 1, "Windows hides extensions by default — turn on view.", "Computer & ICT", "Phishing Defence", 3),

// ── Murshidabad Silk & Sericulture ──
Q("Murshidabad silk (Baluchar & Gorad) historically patronised by:", ["Nawabs of Bengal (Murshidabad court)", "Only British officers personal", "Mughal Delhi direct daily wear supply main", "Tea planters"], 0, "Nawabi silk glory of Bengal.", "Economy (অর্থনীতি)", "Sericulture Bengal", 2),
Q("Sericulture means rearing:", ["Bees apiculture pair", "Silkworms on mulberry for silk", "Fish", "Lac insects only shellac line (lac culture separate)"], 1, "Bombyx mori feeds mulberry.", "Economy (অর্থনীতি)", "Sericulture Bengal", 1),
Q("Bengal's raw silk production districts cluster:", ["Murshidabad, Malda, Birbhum", "Darjeeling only tea", "Sundarbans", "Kolkata urban"], 0, "Mulberry belt of central Bengal.", "Economy (অর্থনীতি)", "Sericulture Bengal", 2),
Q("Tasar silk comes from silkworms feeding on:", ["Mulberry only all silk same myth", "Arjun/Asan trees (wild tasar in Jangalmahal-Chotanagpur)", "Tea leaves", "Bamboo"], 1, "Tribal tasar of Purulia-Bankura forests.", "Economy (অর্থনীতি)", "Sericulture Bengal", 3),
Q("Central Silk Board HQ & research for eastern region: Berhampore institute is:", ["Central Sericultural Research & Training Institute, Berhampore", "Only Delhi", "Bangalore CSR&TI Mysore main pair", "Berhampore WB node"], 0, "CSRTI Berhampore serves eastern sericulture.", "Economy (অর্থনীতি)", "Sericulture Bengal", 3),
Q("Silk cocoon to yarn process called:", ["Spinning cotton term", "Reeling (filature)", "Ginning cotton pair", "Tanning"], 1, "Hot water softens sericin to reel filament.", "Economy (অর্থনীতি)", "Sericulture Bengal", 2),
Q("Women's role in Bengal sericulture:", ["Marginal", "Central (rearing, reeling, weaving household industry)", "Only trading export", "Banned tradition"], 1, "Home-based women-led production.", "Economy (অর্থনীতি)", "Sericulture Bengal", 2),
Q("'Reshme'/silk mark (Silk Mark) certifies:", ["Colour fashion", "Pure natural silk authenticity", "Price fixed govt", "Export only"], 1, "Silk Mark Organisation tag.", "Economy (অর্থনীতি)", "Sericulture Bengal", 3),

// ── Kiriti Roy Detective ──
Q("কিরীটী রায় গোয়েন্দার স্রষ্টা:", ["নীহাররঞ্জন গুপ্ত", "শরদিন্দু ব্যোমকেশ তাঁর", "হেমেন্দ্রকুমার জয়ন্ত-মাণিক", "সত্যজিৎ ফেলুদা"], 0, "কিরীটী ও সুব্রত জুটি।", "Bengali (বাংলা)", "Kiriti Roy", 2),
Q("নীহাররঞ্জন গুপ্ত পেশায় ছিলেন:", ["চিকিৎসক (ডাক্তার) ও সাহিত্যিক", "পুলিশ", "অধ্যাপক শুধু", "সাংবাদিক"], 0, "দ্বিতীয় বিশ্বযুদ্ধে সেনাবাহিনীর ডাক্তার অভিজ্ঞতা।", "Bengali (বাংলা)", "Kiriti Roy", 3),
Q("হেমেন্দ্রকুমার রায়ের গোয়েন্দা জুটি:", ["জয়ন্ত ও মাণিক (সহকারী)", "কিরীটী-সুব্রত নীহার", "ফেলু-তোপসে", "ব্যোমকেশ-অজিত"], 0, "'যকের ধন' অভিযান-রহস্যে বিখ্যাত।", "Bengali (বাংলা)", "Bengali Detective", 2),
Q("ষষ্ঠীপদ চট্টোপাধ্যায়ের কিশোর গোয়েন্দা দল:", ["পাণ্ডব গোয়েন্দা (বাবলু, বিলু, ভোম্বোল, বাচ্চু, বিচ্ছু + কুকুর পঞ্চু)", "কাকাবাবু জুটি", "অর্জুন একক", "ঋজুদা বুদ্ধদেব"], 0, "পাণ্ডব গোয়েন্দা প্রজন্মের প্রিয়।", "Bengali (বাংলা)", "Bengali Detective", 2),
Q("বুদ্ধদেব গুহের 'ঋজুদা' চরিত্র ঘোরে:", ["কলকাতা অফিস", "জঙ্গল-শিকার ও প্রকৃতি অভিযানে (সঙ্গী রুদ্র)", "বিদেশ only", "ঐতিহাসিক যুগ"], 0, "ঋজুদা সমগ্র কিশোর অভিযান।", "Bengali (বাংলা)", "Bengali Detective", 3),
Q("'মিতিন মাসি' গোয়েন্দা স্রষ্টা (মহিলা গোয়েন্দা):", ["সুচিত্রা ভট্টাচার্য", "লীলা মজুমদার স্রষ্টা নন", "আশাপূর্ণা", "কবিতা সিংহ"], 0, "প্রজ্ঞাপারমিতা 'মিতিন' মুখার্জি।", "Bengali (বাংলা)", "Bengali Detective", 2),
Q("নারায়ণ সান্যালের 'কাঁটা' সিরিজ গোয়েন্দা/আইনজীবী নায়ক:", ["ব্যারিস্টার পি. কে. বাসু", "কিরীটী", "জয়ন্ত", "ফেলুদা"], 0, "কোর্টরুম-রহস্যে 'বিশুপাল বধ কাব্য' ধারাবাহিক।", "Bengali (বাংলা)", "Bengali Detective", 3),
Q("প্রেমেন্দ্র মিত্রের ঘনাদার গল্পের প্রাণ:", ["বৈজ্ঞানিক সত্য খাঁটি lecture", "আষাঢ়ে গল্পের অতিরঞ্জনে লুকানো আশ্চর্য যুক্তি-বিজ্ঞান", "ভূত", "প্রেম"], 1, "ঘনশ্যাম দাসের মেসবাড়ির গল্প-বাজি।", "Bengali (বাংলা)", "Bengali Detective", 2),

// ── Dinkar: Rashmirathi ──
Q("'रश्मिरथी' (1952) के केंद्र-पात्र:", ["कर्ण (महाभारत का दानवीर)", "अर्जुन", "भीष्म", "दुर्योधन नायक glorify नहीं"], 0, "दिनकर का सप्त-सर्ग खंडकाव्य।", "Hindi / हिन्दी", "दिनकर", 1),
Q("'कुरुक्षेत्र' (1946) की रचना-पृष्ठभूमि:", ["द्वितीय विश्वयुद्ध की हिंसा पर युद्ध-शांति चिंतन", "1857 शताब्दी", "केवल पुराण पुनर्कथन", "चीन युद्ध 62 बाद की तिथि"], 0, "युद्ध की समस्या पर दार्शनिक काव्य।", "Hindi / हिन्दी", "दिनकर", 2),
Q("दिनकर को 'राष्ट्रकवि' के साथ किस काव्य पर ज्ञानपीठ (1972)?", ["उर्वशी (1961 गीतिकाव्य)", "रश्मिरथी पर पद्म भूषण 1959 separate", "कुरुक्षेत्र पर साहित्य अकादेमी 1959 fact weave — ज्ञानपीठ उर्वशी", "उर्वशी"], 3, "उर्वशी — पुरुरवा-उर्वशी प्रेम-दर्शन।", "Hindi / हिन्दी", "दिनकर", 3),
Q("'संस्कृति के चार अध्याय' दिनकर की:", ["गद्य-कृति (भारतीय संस्कृति इतिहास)", "कविता चार खंड नाम भ्रम", "आत्मकथा", "नाटक"], 0, "साहित्य अकादेमी पुरस्कृत गद्य (1959)।", "Hindi / हिन्दी", "दिनकर", 3),
Q("'हुंकार' व 'रेणुका' दिनकर के:", ["आरंभिक वीर-काव्य संग्रह", "अनुवाद", "बाल कविता", "अंतिम रचना"], 0, "राष्ट्रीय चेतना के तरुण कवि।", "Hindi / हिन्दी", "दिनकर", 2),
Q("'परशुराम की प्रतीक्षा' में दिनकर आवाहन करते हैं:", ["चीन-आक्रमण (1962) कालीन राष्ट्रीय जागरण-प्रतिरोध का", "वर्षा", "प्रेम", "विश्राम"], 0, "1962 युद्ध-पृष्ठभूमि कविता संग्रह।", "Hindi / हिन्दी", "दिनकर", 3),
Q("दिनकर का जन्म-स्थल सिमरिया (वेगूसराय) किस राज्य में?", ["बिहार", "UP", "बंगाल", "झारखंड अलग जिला Begusarai बिहार"], 0, "गंगा-किनारे सिमरिया गाँव।", "Hindi / हिन्दी", "दिनकर", 1),
Q("'वीर रस' के आधुनिक सशक्त कवि:", ["दिनकर", "महादेवी करुण प्रधान", "पंत प्रकृति कोमल", "निराला बहुरंगी विद्रोह भी पर दिनकर वीर पर्याय"], 0, "'समर शेष है' की हुंकार।", "Hindi / हिन्दी", "दिनकर", 1),
];
