// Apexia Step 97 — Content Batch 71: boats-streams / dictionary order / antonyms / Kolkata transport history / Delhi Sultanate / Fundamental Duties scenarios / magnets-household electricity / Indian space programme / assessment accommodations / password managers-2FA / RBI functions / Bankim Chandra / Jaishankar deep. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch70Questions: BankQ[] = [
// ── Boats & Streams ──
Q("Boat speed in still water 10 km/h, stream 2 km/h. Downstream speed:", ["8", "12", "10", "20"], 1, "Downstream = boat + stream.", "Maths", "Boats & Streams", 1),
Q("Downstream 15 km/h, upstream 9 km/h. Stream speed:", ["3 km/h", "6 km/h", "12 km/h", "24 km/h"], 0, "Stream = (15−9)/2 = 3.", "Maths", "Boats & Streams", 2),
Q("A man rows 12 km downstream in 2 h and back in 3 h. Still-water speed:", ["5 km/h", "2.5 km/h", "6 km/h", "4 km/h"], 0, "Down 6, up 4 → boat = (6+4)/2 = 5.", "Maths", "Boats & Streams", 2),
Q("Swimmer's still speed 8, stream 3. Time for 22 km downstream:", ["2 h", "2.75 h", "4.4 h", "1.5 h"], 0, "22/11 = 2 hours.", "Maths", "Boats & Streams", 2),
Q("If upstream time is double downstream time for same distance, boat:stream ratio method — speeds ratio up:down = 1:2, boat speed is ___ of stream:", ["3 times", "Equal", "Half", "2 times ((2+1)/(2−1)=3)"], 0, "Boat = (down+up)/2 parts = 3 units vs stream 1.", "Maths", "Boats & Streams", 3),
Q("Boat covers 24 km up & 24 km down in 5 h total; stream 2 km/h. Still speed approx solve (24/(x−2)+24/(x+2)=5):", ["10 km/h", "8 km/h", "9.8≈10 (check: 24/8+24/12=3+2=5 ✓)", "12 km/h"], 2, "x=10 verifies equation exactly.", "Maths", "Boats & Streams", 3),
Q("Round trip average speed when down 12 & up 8 (same distance):", ["10 (simple mean trap)", "9.6 (harmonic)", "20", "9"], 1, "Average = 2×12×8/(12+8) = 9.6.", "Maths", "Boats & Streams", 3),
Q("A boat goes 5 km/h in still water; river flows 5 km/h. Upstream progress:", ["10 km/h", "Zero (stays in place)", "5 km/h ground", "2.5"], 1, "Upstream speed = 5−5 = 0.", "Maths", "Boats & Streams", 2),

// ── Dictionary Order ──
Q("Which comes first in a dictionary?", ["Apple", "Apply", "Application", "Apricot"], 0, "Compare letter by letter: Appl-e comes before Appl-i and Appl-y.", "Reasoning (বুদ্ধিমত্তা)", "Dictionary Order", 2),
Q("Arrange: Zebra, Yak, Xenon, Wolf — dictionary order first is:", ["Wolf (W < X < Y < Z)", "Xenon", "Yak", "Zebra"], 0, "Plain alphabetical.", "Reasoning (বুদ্ধিমত্তা)", "Dictionary Order", 1),
Q("Which comes last in a dictionary?", ["Mango", "Man", "Manage", "Manual"], 3, "Order: Man, Manage, Mango, Manual — Manu- comes last.", "Reasoning (বুদ্ধিমত্তা)", "Dictionary Order", 3),
Q("Dictionary: 'Knowledge' comes after:", ["Knee (Kn-e < Kn-o)", "Know equal stem then... Knee first ✓", "Knife (Kn-i < Kn-o)", "Kite (Ki < Kn) all these before"], 0, "Ki < Kne < Kno sequence.", "Reasoning (বুদ্ধিমত্তা)", "Dictionary Order", 3),
Q("Which is the second word in dictionary order?", ["Pencil", "Pen", "People", "Pepper"], 0, "Order: Pen, Pencil, Pepper, People (Pen- < Penc- < Pep- < Peo-).", "Reasoning (বুদ্ধিমত্তা)", "Dictionary Order", 3),
Q("Which comes first in a dictionary?", ["Tram", "Train", "Trap", "Travel"], 1, "After Tra-, the next letters order i < m < p < v, so Train is first.", "Reasoning (বুদ্ধিমত্তা)", "Dictionary Order", 3),
Q("Dictionary order uses letters ignoring:", ["Spaces & case usually in puzzles", "First letter only", "Word length sure", "Meaning"], 0, "Letter-by-letter, shorter-first at prefix.", "Reasoning (বুদ্ধিমত্তা)", "Dictionary Order", 2),
Q("Which comes last in a dictionary?", ["School", "Science", "Scooter", "Scarf"], 2, "After Sc-: a < h < i < o, so Scooter is last.", "Reasoning (বুদ্ধিমত্তা)", "Dictionary Order", 3),

// ── Antonyms Advanced ──
Q("Antonym of EXPAND:", ["Contract", "Extend", "Enlarge", "Spread"], 0, "Expand ↔ contract/shrink.", "English", "Antonyms", 1),
Q("Antonym of ANCIENT:", ["Old", "Modern", "Antique", "Past"], 1, "Ancient ↔ modern/new.", "English", "Antonyms", 1),
Q("Antonym of VICTORY:", ["Triumph", "Defeat", "Glory", "Win"], 1, "Victory ↔ defeat.", "English", "Antonyms", 1),
Q("Antonym of PERMANENT:", ["Stable", "Temporary", "Eternal", "Fixed"], 1, "Permanent ↔ temporary.", "English", "Antonyms", 1),
Q("Antonym of GENEROUS:", ["Kind", "Stingy", "Noble", "Rich"], 1, "Generous ↔ mean/stingy.", "English", "Antonyms", 2),
Q("Antonym of TRANSPARENT:", ["Clear", "Opaque", "Thin", "Bright"], 1, "Opaque does not let light pass.", "English", "Antonyms", 2),
Q("Antonym of ARRIVE:", ["Reach", "Depart", "Enter", "Return"], 1, "Arrive ↔ depart/leave.", "English", "Antonyms", 1),
Q("Antonym of BRAVE:", ["Bold", "Cowardly", "Heroic", "Strong"], 1, "Brave ↔ cowardly/timid.", "English", "Antonyms", 1),

// ── Kolkata Transport History ──
Q("Kolkata's tram (1873 horse-drawn, electric 1902) is India's:", ["Newest tram", "Oldest operating tram system in Asia (Kolkata tram legacy)", "Only airport link", "British gift 1947"], 1, "Now heritage & select routes after cutbacks.", "West Bengal GK", "Kolkata Transport", 2),
Q("First metro of India (1984) ran between:", ["Delhi CP", "Kolkata Esplanade–Bhowanipore", "Chennai beach", "Mumbai Andheri"], 1, "Metro Railway Kolkata, Dumdum-Tollygunge completed later.", "West Bengal GK", "Kolkata Transport", 1),
Q("Howrah Bridge (1943) engineering type:", ["Suspension with towers NYC style", "Cantilever (no nuts-bolts, riveted steel)", "Wooden", "Cable-stayed Vidyasagar Setu pair"], 1, "Rabindra Setu — 705 m cantilever icon.", "West Bengal GK", "Kolkata Transport", 2),
Q("Second Hooghly Bridge (Vidyasagar Setu, 1992) is type:", ["Cantilever same copy", "Cable-stayed", "Arch stone", "Floating"], 1, "Fan-shaped cables landmark.", "West Bengal GK", "Kolkata Transport", 2),
Q("Kolkata's hand-pulled rickshaws debate centres on:", ["Speed records", "Human dignity vs livelihood & heritage (phase-out attempts)", "Export", "Pollution engine"], 1, "Only city in India retaining them visibly.", "West Bengal GK", "Kolkata Transport", 3),
Q("East-West Metro Kolkata special engineering:", ["Desert tunnel", "Tunnel under Hooghly river (India's first underwater metro river tunnel)", "Hill tunnel Darj", "Sea link"], 1, "Howrah Maidan–Esplanade under-river stretch.", "West Bengal GK", "Kolkata Transport", 2),
Q("Kolkata airport earlier name & location:", ["Dum Dum Airport (now NSCBI)", "Behala only flying club first", "Kalyani", "Bagdogra"], 0, "Netaji Subhas Chandra Bose International.", "West Bengal GK", "Kolkata Transport", 1),
Q("Circular Railway of Kolkata runs around:", ["Salt Lake only", "City along Hooghly (Dum Dum–Majerhat loop)", "Airport cargo", "Haldia"], 1, "Scenic suburban loop including Prinsep Ghat.", "West Bengal GK", "Kolkata Transport", 3),

// ── Delhi Sultanate ──
Q("Delhi Sultanate founded (1206) by:", ["Qutbuddin Aibak", "Babur 1526 Mughal pair", "Alauddin", "Balban slave later"], 0, "Mamluk/Slave dynasty after Ghurid.", "History (ভারতের ইতিহাস)", "Delhi Sultanate", 1),
Q("Qutub Minar (Delhi) begun by Aibak & completed by:", ["Iltutmish", "Babur", "Firoz only repair higher storeys", "Alauddin gate Alai Darwaza pair"], 0, "1199 started; Iltutmish finished.", "History (ভারতের ইতিহাস)", "Delhi Sultanate", 1),
Q("Razia Sultan (1236-40) significance:", ["Only woman ruler of Delhi Sultanate", "Mughal queen consort", "Maratha", "Kashmir queen Kota pair"], 0, "Iltutmish's daughter.", "History (ভারতের ইতিহাস)", "Delhi Sultanate", 1),
Q("Alauddin Khalji's market control & land (Doab) reforms aimed:", ["Art promotion main", "Cheap supplies for big standing army & revenue", "Free trade no tax", "Only coins"], 1, "Measured land (masahat) & price control.", "History (ভারতের ইতিহাস)", "Delhi Sultanate", 2),
Q("Ibn Battuta visited India under:", ["Muhammad bin Qutbuddin? No — Muhammad bin Tughlaq", "Aibak", "Lodi", "Muhammad bin Tughlaq"], 3, "Moroccan traveller, Delhi qazi.", "History (ভারতের ইতিহাস)", "Delhi Sultanate", 2),
Q("Muhammad bin Tughlaq's failed experiments include:", ["Only wells", "Capital shift to Daulatabad & token currency", "No tax change", "Sea navy"], 1, "Visionary but impractical execution.", "History (ভারতের ইতিহাস)", "Delhi Sultanate", 2),
Q("Firoz Shah Qutbuddin is remembered for:", ["Cruel wars south", "Canals, towns (Firozabad) & public works", "Market control Alauddin", "First gun"], 1, "Irrigation canals to Hisar region.", "History (ভারতের ইতিহাস)", "Delhi Sultanate", 3),
Q("Sultanate ended with Ibrahim Lodi falling at:", ["First Battle of Panipat (1526) to Babur", "Talikota 1565 Deccan", "Plassey", "Khanwa Rajput Babur next year"], 0, "Mughal era begins.", "History (ভারতের ইতিহাস)", "Delhi Sultanate", 1),

// ── Fundamental Duties Scenarios ──
Q("A citizen burns the national flag for protest. It violates:", ["Only etiquette no law", "Fundamental Duty to respect Constitution & its symbols (51A(a)) + Prevention of Insults Act", "FR free speech absolute for flag burning India settled differently US", "No duty exists non-enforceable = no wrong argument"], 1, "FD non-justiciable but laws can punish dishonour.", "Polity (সংবিধান)", "Fundamental Duties", 2),
Q("Protecting public property & abjuring violence (51A(i)) — stone-pelting at buses violates:", ["This duty", "Only IPC no duty line", "FR 19 absolute", "Duty of govt only"], 0, "Also IPC/BNS offence separately.", "Polity (সংবিধান)", "Fundamental Duties", 2),
Q("Duty to develop scientific temper (51A(h)) means citizen should:", ["Believe all forwards", "Question superstition & seek evidence", "Reject science labs", "Only scientists bound"], 1, "Humanism & spirit of inquiry.", "Polity (সংবিধান)", "Fundamental Duties", 2),
Q("Parent duty (51A(k)) added by 86th Amendment: provide education opportunities to child aged:", ["0-3", "6-14", "15-18", "College"], 1, "Pairs with Art 21A right.", "Polity (সংবিধান)", "Fundamental Duties", 1),
Q("Safeguarding natural environment (51A(g)) includes:", ["Only forests dept job", "Forests, lakes, rivers & wildlife + compassion for living creatures", "Hunting sport", "Pollution as right"], 1, "Basis of many env judgments with Arts 21/48A.", "Polity (সংবিধান)", "Fundamental Duties", 2),
Q("Which is NOT a Fundamental Duty?", ["Strive for excellence (i is public property; excellence is (j))", "Pay income tax as listed FD (tax is legal duty, not in 51A list)", "Cherish freedom struggle ideals", "Preserve composite culture"], 1, "Tax-paying not among 11 FDs.", "Polity (সংবিধান)", "Fundamental Duties", 3),
Q("Fundamental Duties were added on recommendation of:", ["Swaran Singh Committee", "Sarkaria", "Kothari", "Mandal"], 0, "42nd Amendment 1976 (10; 11th in 2002).", "Polity (সংবিধান)", "Fundamental Duties", 1),
Q("Duty to strive towards excellence is 51A:", ["(a)", "(j)", "(k) parent education pair", "(g) environment"], 1, "Institutions & groups included.", "Polity (সংবিধান)", "Fundamental Duties", 3),

// ── Magnets & Household Electricity ──
Q("MCB in home wiring works on:", ["Only heat thread", "Electromagnetic + thermal trip on overload/short circuit", "Sound", "Water"], 1, "Modern fuse replacement, reusable.", "Science (বিজ্ঞান)", "Electricity Safety", 1),
Q("Earthing (green wire) protects by:", ["Decor colour", "Giving fault current a safe path to ground", "Increasing voltage", "Saving bill"], 1, "Prevents shock from metal bodies.", "Science (বিজ্ঞান)", "Electricity Safety", 1),
Q("Unit of electricity bill '1 unit' equals:", ["1 watt", "1 kWh", "1 volt", "1000 kW"], 1, "1,000 W for 1 hour.", "Science (বিজ্ঞান)", "Electricity Safety", 1),
Q("A 100 W bulb used 10 hours consumes:", ["1 unit", "10 units", "0.1 unit", "100 units"], 0, "100×10/1000 = 1 kWh.", "Science (বিজ্ঞান)", "Electricity Safety", 2),
Q("Magnet loses power (demagnetised) by:", ["Keeping in iron box keeper", "Heating & hammering/dropping", "Painting", "Storing N-S together properly keeper opposite"], 1, "Domains disturbed.", "Science (বিজ্ঞান)", "Electricity Safety", 2),
Q("Compass needle always points north-south because:", ["Sun", "Earth acts as giant magnet", "Wind", "Stars pull"], 1, "Magnetic north near geographic south pole logic.", "Science (বিজ্ঞান)", "Electricity Safety", 2),
Q("Fuse wire is made of alloy with:", ["High melting point thick copper", "Low melting point (melts & breaks circuit)", "Iron steel strong", "Plastic"], 1, "Sacrificial safety link.", "Science (বিজ্ঞান)", "Electricity Safety", 1),
Q("LED bulb saves energy vs incandescent mainly because less energy wasted as:", ["Light extra no use", "Heat", "Sound hum", "Magnetism"], 1, "~80-90% less power for same light.", "Science (বিজ্ঞান)", "Electricity Safety", 2),

// ── Indian Space Programme ──
Q("Chandrayaan-3 landed near Moon's south pole in:", ["2023 (23 August)", "2019 success claim Vikram lost contact actual", "2008 impact probe Chandrayaan-1 MIP", "2025"], 0, "India first at south polar region; Pragyan rover.", "Science (বিজ্ঞান)", "Indian Space", 1),
Q("ISRO was founded in 1969. Its first chairman was:", ["A. P. J. Abdul Kalam", "Vikram Sarabhai", "Satish Dhawan", "K. Sivan"], 1, "Vikram Sarabhai, father of the Indian space programme, founded and led ISRO.", "Science (বিজ্ঞান)", "Indian Space", 1),
Q("First Indian in space (1984):", ["Rakesh Sharma (Soyuz T-11)", "Kalpana NASA later tragic Columbia", "Ravish Malhotra backup", "Shubhanshu ISS 2025 second line"], 0, "'Saare Jahan Se Achha' from space.", "Science (বিজ্ঞান)", "Indian Space", 2),
Q("Mangalyaan (MOM) made India first Asian nation to:", ["Land moon", "Reach Mars orbit (2014) in first attempt", "Send human Mars", "Venus"], 1, "PSLV-C25 low-cost mission.", "Science (বিজ্ঞান)", "Indian Space", 1),
Q("Gaganyaan is India's:", ["Moon rover", "Human spaceflight programme (G-series tests)", "Weather sat only", "Submarine"], 1, "Vyommitra robot & crew capsule tests.", "Science (বিজ্ঞান)", "Indian Space", 2),
Q("Aditya-L1 studies:", ["Mars dust", "Sun from L1 point", "Ocean", "Moon far side"], 1, "Solar observatory at Lagrange 1 (2023-24).", "Science (বিজ্ঞান)", "Indian Space", 2),
Q("PSLV's workhorse fame: launching many satellites incl. record 104 satellites (2017) by:", ["GSLV heavy cryo pair", "PSLV-C37", "SSLV first 2022", "Ariane India booked"], 1, "Cartosat mission record then.", "Science (বিজ্ঞান)", "Indian Space", 3),
Q("Sriharikota launch centre (SHAR) in state:", ["Andhra Pradesh", "Kerala Thumba sounding rockets first", "Odisha test range Chandipur missiles", "AP coast"], 0, "Satish Dhawan Space Centre.", "Science (বিজ্ঞান)", "Indian Space", 2),

// ── Assessment Accommodations ──
Q("A dyslexic student getting extra time & reader in board exam is called:", ["Cheating aid", "Reasonable accommodation (RPwD & board provisions)", "Marks gift", "Exemption from syllabus all"], 1, "Level field, not advantage.", "Pedagogy (शिक्षाशास्त्र)", "Inclusive Assessment", 2),
Q("Scribe (writer) facility allowed for students with:", ["Any wish faster", "Locomotor/visual disabilities per certificate rules", "Rich parents", "Last bench"], 1, "Boards like CBSE/WBBSE notify norms.", "Pedagogy (शिक्षाशাস্ত্র)", "Inclusive Assessment", 2),
Q("Large-print paper / Braille for visually impaired is an example of:", ["Same rigid paper justice no", "Accessible assessment format", "Lower standard", "Oral only"], 1, "Content same, format accessible.", "Pedagogy (शिक्षাশাস্ত্র)", "Inclusive Assessment", 1),
Q("Internal assessment flexibility (project instead of long written test) helps assess:", ["Only handwriting speed bias", "Same competency through multiple modes (UDL)", "Copy skills", "Nothing valid ever"], 1, "Multiple means of expression.", "Pedagogy (शिक्षাশাস্ত্র)", "Inclusive Assessment", 3),
Q("Accommodation must NOT change:", ["Room", "The construct/standard being measured (extra time, not answers)", "Font", "Breaks"], 1, "Support access, keep competency.", "Pedagogy (शिक्षাশাস্ত্র)", "Inclusive Assessment", 3),
Q("Frequent short breaks in exam for ADHD student is:", ["Punishment leave", "Documented accommodation plan support", "Disqualification", "Teacher mood gift daily"], 1, "IEP-based supports.", "Pedagogy (शिक्षাশাস্ত্র)", "Inclusive Assessment", 3),
Q("Home-based exam / hospital exam provisions exist for:", ["Any travel plan", "Severe disability/illness certified cases", "VIP", "Repeaters"], 1, "Boards have special provisions.", "Pedagogy (शিক্ষাশাস্ত্র)", "Inclusive Assessment", 3),
Q("Teacher's first step for a struggling new student suspected disability:", ["Label permanently class hear", "Observe, support, refer for assessment via guardian & school process (no self-diagnosis)", "Ignore year", "Remove school"], 1, "Screen-refer-support chain.", "Pedagogy (शিক্ষাশাস্ত্র)", "Inclusive Assessment", 2),

// ── Password Managers & 2FA ──
Q("Password manager helps by:", ["One master password remembering all strong unique passwords", "Sharing passwords friends", "Writing diary", "Same password safe"], 0, "Bitwarden etc. (free tiers exist).", "Computer & ICT", "Password Safety", 2),
Q("Authenticator app codes change every:", ["Year", "~30 seconds (TOTP)", "Never same code OTP sms confusion", "Day"], 1, "Time-based one-time passwords.", "Computer & ICT", "Password Safety", 2),
Q("Recovery codes of 2FA should be:", ["Posted story", "Saved offline safely (lost phone rescue)", "Shared group", "Tattoo public"], 1, "Print & lock away.", "Computer & ICT", "Password Safety", 3),
Q("SIM-swap fraud defeats mainly:", ["App TOTP hardware bound no", "SMS OTP (number hijacked)", "Password length only", "Nothing"], 1, "Prefer app/passkey 2FA.", "Computer & ICT", "Password Safety", 3),
Q("Passkeys (fingerprint/face unlock login) resist phishing because:", ["No password to type on fake site (device-bound keys)", "Faster only", "Free GB", "Banks force all today"], 0, "New login standard growing.", "Computer & ICT", "Password Safety", 3),
Q("Master password of manager must be:", ["Pet name", "Long unique passphrase never reused", "Same as email", "123456 fast"], 1, "One key to rule vault.", "Computer & ICT", "Password Safety", 2),
Q("Browser 'save password' on shared family computer risk:", ["None auto lock strong always", "Others can open saved sites — use profiles/locks or manager", "Virus sure", "Only speed"], 1, "Shared device caution.", "Computer & ICT", "Password Safety", 2),
Q("If authenticator phone lost, account entry via:", ["Recovery codes / backup device enrolled earlier", "Guessing OTP", "New SIM same hour sure all", "Hacking try"], 0, "Enrol backup before loss.", "Computer & ICT", "Password Safety", 3),

// ── RBI Functions Scenarios ──
Q("When prices rise too fast, RBI may raise repo rate to:", ["Make loans cheaper flood", "Cool demand (costlier loans)", "Print notes gift", "Ban banks"], 1, "Inflation targeting 4% ±2%.", "Economy (অর্থনীতি)", "RBI Functions", 2),
Q("CRR is cash banks must keep with RBI; raising CRR:", ["More lendable cash", "Less lendable cash (tightens liquidity)", "No effect", "Only NBFC"], 1, "Cash Reserve Ratio tool.", "Economy (অর্থনীতি)", "RBI Functions", 3),
Q("RBI's 'banker to government' role means:", ["PM salary account only", "Manages govt borrowings & payments (Ways & Means Advances)", "Votes budget", "Runs railways treasury"], 1, "Public debt manager.", "Economy (অর্থনীতি)", "RBI Functions", 3),
Q("DICGC (RBI subsidiary) insures bank deposits up to per depositor per bank:", ["₹1 lakh old", "₹5 lakh", "₹50 lakh", "Unlimited"], 1, "Raised in Budget 2020.", "Economy (অর্থনীতি)", "RBI Functions", 2),
Q("RBI issues currency under which Act/section logic (sole right, ₹1 note exception by Govt):", ["RBI Act 1934", "Banking Regulation only licences", "Coinage only all notes GOI then", "SEBI Act"], 0, "One-rupee note bears Finance Secretary sign.", "Economy (অর্থনীতি)", "RBI Functions", 3),
Q("Monetary Policy Committee (MPC) has members:", ["Only RBI 3", "6 (3 RBI + 3 Govt-appointed), Governor chairs", "15 MPs", "Finance Minister chairs vote"], 1, "2016 amendment, inflation target set by Govt.", "Economy (অর্থনীতি)", "RBI Functions", 3),
Q("If a bank fails licence norms, RBI can:", ["Only tweet", "Impose PCA restrictions, moratorium & recommend merger/liquidation process", "Nothing cooperative registrar all banks", "Print depositors cash home delivery"], 1, "Prompt Corrective Action shield.", "Economy (অর্থনীতি)", "RBI Functions", 3),
Q("RBI's forex reserves role during rupee fall:", ["Watch silent law", "Sell dollars to smooth volatility (not fix fixed rate)", "Ban imports all", "Set MRP"], 1, "Managed float system.", "Economy (অর্থনীতি)", "RBI Functions", 3),

// ── Bankim Chandra ──
Q("'দুর্গেশনন্দিনী' (1865) হল:", ["বাংলার প্রথম সার্থক উপন্যাস (বঙ্কিম)", "শরতের প্রথম", "কাব্য", "নাটক গিরিশ"], 0, "ত্রিপুরা-পটভূমি ঐতিহাসিক রোমান্স।", "Bengali (বাংলা)", "Bankim Chandra", 2),
Q("'কপালকুণ্ডলা' উপন্যাসের কাপালিক ও নবকুমার-কপালকুণ্ডলা জগৎ — লেখক:", ["বঙ্কিমচন্দ্র", "মধুসূদন কবি উপন্যাস নয়", "প্যারিচাঁদ", "দীনবন্ধু"], 0, "'পথিক, তুমি পথ হারাইয়াছ' বিখ্যাত উক্তি।", "Bengali (বাংলা)", "Bankim Chandra", 2),
Q("'বিষবৃক্ষ' উপন্যাসে নগেন্দ্রনাথ-কুন্দনন্দিনী-সূর্যমুখীর জটিল সম্পর্ক কোন ধারার নিদর্শন?", ["সামাজিক উপন্যাস", "ঐতিহাসিক উপন্যাস", "গোয়েন্দা উপন্যাস", "রূপকথা"], 0, "বিষবৃক্ষ বঙ্কিমের সামাজিক উপন্যাস — বিধবা-বিবাহ প্রশ্ন ও মনস্তত্ত্ব এর প্রাণ।", "Bengali (বাংলা)", "Bankim Chandra", 3),
Q("'কমলাকান্তের দপ্তর' কোন ধারায়?", ["ব্যঙ্গ-রচনা/প্রবন্ধ ধারাবাহিক", "উপন্যাস 14 খণ্ড", "মহাকাব্য", "ভ্রমণ"], 0, "আফিমখোর কমলাকান্তের মুখে সমাজ-দর্শন।", "Bengali (বাংলা)", "Bankim Chandra", 2),
Q("'বঙ্গদর্শন' পত্রিকা (1872) প্রতিষ্ঠাতা সম্পাদক:", ["বঙ্কিমচন্দ্র", "অক্ষয়কুমার শুধু তত্ত্ববোধিনী", "বিদ্যাসাগর", "রবীন্দ্রনাথ পরে সাধনা"], 0, "বাংলা গদ্য-সাহিত্যের যুগান্তর।", "Bengali (বাংলা)", "Bankim Chandra", 1),
Q("'দেবী চৌধুরানী'র প্রফুল্ল/দেবী চরিত্র কোন পটভূমিতে?", ["সন্ন্যাসী বিদ্রোহের আবহে (আনন্দমঠের ধারা)", "পলাশী যুদ্ধ ক্ষেত্র", "মুঘল দরবার", "চা বাগান"], 0, "ভবানী পাঠক ও রানী ভবানী ছায়া।", "Bengali (বাংলা)", "Bankim Chandra", 3),
Q("বঙ্কিমকে উপাধি দেওয়া হয়:", ["সাহিত্যসম্রাট", "কবিগুরু রবী", "কথাশিল্পী শরৎ", "যুগস্রষ্টা বিভ্রাট মধু ছন্দ"], 0, "বাংলা উপন্যাসের জনক।", "Bengali (বাংলা)", "Bankim Chandra", 1),
Q("'রাজসিংহ' ও 'চন্দ্রশেখর' বঙ্কিমের কোন ধারার উপন্যাস?", ["ঐতিহাসিক", "শুধু পারিবারিক কৃষ্ণকান্তের উইল", "গোয়েন্দা", "বিজ্ঞান"], 0, "মেবার-রাজপুত ও বঙ্গ-ইতিহাস পট।", "Bengali (বাংলা)", "Bankim Chandra", 3),

// ── Jaishankar Prasad ──
Q("'कामायनी' (1935) के रचयिता:", ["जयशंकर प्रसाद", "दिनकर रश्मि", "निराला", "पंत"], 0, "मनु-श्रद्धा-इड़ा का महाकाव्य।", "Hindi / हिन्दी", "प्रसाद", 1),
Q("'आँसू' प्रसाद का:", ["विरह-काव्य (स्मृति गीतिकाव्य)", "उपन्यास कंकाल सामाजिक", "नाटक", "कहानी आकाशदीप"], 0, "'इस करुणा कलित हृदय में' — छायावाद नमूना।", "Hindi / हिन्दी", "प्रसाद", 2),
Q("'ध्रुवस्वामिनी' व 'चंद्रगुप्त' प्रसाद के:", ["ऐतिहासिक नाटक", "काव्य संग्रह", "यात्रा", "संस्मरण"], 0, "राष्ट्रगौरव के नाटककार।", "Hindi / हिन्दी", "प्रसाद", 2),
Q("'झरना' व 'लहर' किसकी काव्य-कृतियाँ?", ["प्रसाद (आरंभिक छायावादी गीत)", "महादेवी नीहार अलग", "बच्चन मधुशाला 1935", "प्रसाद"], 3, "झरना 1918 से छायावाद उदय माना।", "Hindi / हिन्दी", "प्रसाद", 3),
Q("'तितली' व 'कंकाल' प्रसाद के:", ["उपन्यास", "काव्य खंड", "नाटक एकांकी", "निबंध संग्रह इन्दु पत्रिका"], 0, "गद्य में भी प्रसाद की गहरी छाप।", "Hindi / हिन्दी", "प्रसाद", 3),
Q("प्रसाद की कहानी 'आकाशदीप' व 'पुरस्कार' प्रसिद्ध हैं; 'मधुआ' कहानी किस भावभूमि पर?", ["शराबी के हृदय-परिवर्तन व करुणा", "युद्ध वीरता ध्रुव", "राजनीति", "विज्ञान"], 0, "मानवीय संवेदना की कथा।", "Hindi / हिन्दी", "प्रसाद", 3),
Q("छायावाद के 'बृहत्त्रयी' (प्रसाद-पंत-निराला) में 'प्रवर्तक' माना जाता:", ["प्रसाद", "पंत सुकुमार भावना प्रधान", "निराला मुक्तछंद", "महादेवी चौथा स्तंभ"], 0, "झरना से छायावाद आरंभ मान्यता।", "Hindi / हिन्दी", "प्रसाद", 2),
Q("'कामायनी' का दार्शनिक आधार (शैवाद्वैत/प्रत्यभिज्ञा छाया) में मनु अंत में पहुँचता है:", ["आनंद व समन्वय (इड़ा-बुद्धि व श्रद्धा-हृदय समन्वय)", "केवल भोग", "युद्ध विजय बाह्य", "संन्यास पलायन घर त्याग अंत नहीं"], 0, "आनंदवाद प्रसाद-दर्शन।", "Hindi / हिन्दी", "प्रसाद", 3),
];
