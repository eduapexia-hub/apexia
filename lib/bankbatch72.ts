// Apexia Step 99 — Content Batch 73: weighted averages / hybrid relation-direction / spellings advanced / Darjeeling hills culture / 1857 in Bengal / Election Commission scenarios / deficiency diseases / UN & India / feedback techniques / chargeback-refund rights / cooperative movement Bengal / Jibanananda Das / Agyeya Prayogvad. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch72Questions: BankQ[] = [
// ── Weighted Averages ──
Q("Class A: 20 students avg 60; Class B: 30 students avg 70. Combined average:", ["65", "66", "64", "68"], 1, "(1200+2100)/50 = 66.", "Maths", "Weighted Average", 2),
Q("Average of first 10 natural numbers:", ["5", "5.5", "10", "4.5"], 1, "(1+10)/2 = 5.5.", "Maths", "Averages", 1),
Q("5 numbers average 27. If one number is removed, average of rest is 25. Removed number:", ["35", "25", "30", "27"], 0, "135 − 100 = 35.", "Maths", "Averages", 2),
Q("Batsman averages 40 in 10 innings; next innings to raise average to 42 he must score (11th):", ["62", "42", "60", "82"], 0, "Target 462 − 400 = 62.", "Maths", "Averages", 3),
Q("The average age of 5 family members is 24. The youngest is 4. The average age of the rest is:", ["29", "20", "24", "28"], 0, "Total 120; without youngest 116 over 4 people = 29.", "Maths", "Averages", 2),
Q("Mean of x, x+2, x+4, x+6, x+8 is 11. x =", ["7", "11 middle term direct", "5", "7 (middle x+4=11)"], 0, "Middle term = mean in AP.", "Maths", "Averages", 2),
Q("Average speed for 60 km at 30 km/h & next 60 km at 60 km/h:", ["45 simple mean", "40 (total 120 km / 3 h)", "50", "40"], 3, "Times 2h + 1h = 3h.", "Maths", "Averages", 2),
Q("If average of 9 numbers is 15 & one number 25 replaced by 40, new average:", ["16.67", "15.5", "20", "16.67 (135+15)/9"], 0, "Add difference 15 spread over 9.", "Maths", "Averages", 3),

// ── Hybrid Relation + Direction ──
Q("A is B's mother. B is C's father. A is C's:", ["Paternal grandmother", "Maternal grandmother", "Aunt", "Mother-in-law"], 0, "Father's mother = paternal grandmother (dadi).", "Reasoning (বুদ্ধিমত্তা)", "Relations Hybrid", 1),
Q("X walks 3 km north, turns right, walks 4 km. Distance from start:", ["7 km", "5 km", "1 km", "12 km path"], 1, "3-4-5 triangle.", "Reasoning (বুদ্ধিমত্তা)", "Relations Hybrid", 2),
Q("P is Q's brother. Q is married to R. R is S's sister. P is S's:", ["Brother-in-law (sala relation by Q marriage)", "Father", "Son", "Brother-in-law"], 3, "Sister's spouse's brother.", "Reasoning (বুদ্ধিমত্তা)", "Relations Hybrid", 3),
Q("Facing south, turn left, then left again — final direction:", ["North", "East first left from south", "West", "North (S→E→N left turns)"], 3, "Left of south = east; left of east = north.", "Reasoning (বুদ্ধিমত্তা)", "Relations Hybrid", 2),
Q("Pointing to a girl, a woman says: 'She is my brother's daughter.' The girl is her:", ["Sister", "Niece", "Daughter", "Cousin"], 1, "Brother's daughter is a niece.", "Reasoning (বুদ্ধিমত্তা)", "Relations Hybrid", 1),
Q("Village B is east of A. C is south of B. D is west of C. Without knowing distances, D's exact direction from A is:", ["Due west", "Cannot be fixed exactly", "North", "Due east"], 1, "D is south of B, but its east-west position against A needs distances.", "Reasoning (বুদ্ধিমত্তা)", "Relations Hybrid", 3),
Q("A man walks 5 km east, turns right 3 km, distance & direction from start:", ["√34 km south-east", "8 km path length trap", "√34 SE", "4 km"], 2, "Displacement √(25+9).", "Reasoning (বুদ্ধিমত্তা)", "Relations Hybrid", 2),
Q("Directions are renamed by rotating every direction 135° anticlockwise, so South-East is called North. By the same rule, North-West is called:", ["South", "East", "West", "North-East"], 0, "NW (315°) rotated 135° anticlockwise points to 180°, which is South.", "Reasoning (বুদ্ধিমত্তা)", "Relations Hybrid", 3),

// ── Spellings Advanced ──
Q("Correct spelling:", ["Occassion", "Occasion", "Ocassion", "Occation"], 1, "One c pair s: o-c-c-a-s-i-o-n.", "English", "Spellings", 1),
Q("Correct spelling:", ["Neccessary", "Necessary", "Necessery", "Neccesary"], 1, "One collar (c), two sleeves (ss) trick.", "English", "Spellings", 2),
Q("Correct spelling:", ["Accomodate", "Accommodate", "Acommodate", "Accomadate"], 1, "Double c, double m.", "English", "Spellings", 2),
Q("Correct spelling:", ["Seige", "Siege", "Seigee", "Saege"], 1, "'i before e' here: siege.", "English", "Spellings", 3),
Q("Correct spelling:", ["Questionaire", "Questionnaire", "Questionnair", "Quesionnaire"], 1, "Double n in questionnaire.", "English", "Spellings", 3),
Q("Correct spelling:", ["Millenium", "Millennium", "Milennium", "Milleniumm"], 1, "Double l, double n.", "English", "Spellings", 3),
Q("Correct spelling:", ["Embarass", "Embarrass", "Embarras", "Emmbarrass"], 1, "Double r, double s.", "English", "Spellings", 2),
Q("Correct spelling:", ["Maintanance", "Maintainance", "Maintenance", "Maintenence"], 2, "Maintain → maintenance (drop ai→e).", "English", "Spellings", 2),

// ── Darjeeling & Hills Culture ──
Q("Darjeeling Himalayan Railway (Toy Train) UNESCO status since:", ["1999 World Heritage", "No listing", "2019", "Only state list"], 0, "Mountain Railways of India (with Nilgiri & Kalka-Shimla).", "West Bengal GK", "Darjeeling Culture", 1),
Q("'Queen of Hills' Darjeeling's Mall Road original name & viewpoint:", ["Chowrasta heart", "Only market new", "Tiger hill inside mall confusion", "Chowrasta"], 3, "Sunrise at Tiger Hill over Kanchenjunga.", "West Bengal GK", "Darjeeling Culture", 1),
Q("Gorkha identity movement: Gorkhaland demand region administered (2011) by:", ["GTA (Gorkhaland Territorial Administration)", "DGHC 1988 first accord then GTA replaced", "Only zilla parishad", "GTA"], 3, "Tripartite agreement 2011.", "West Bengal GK", "Darjeeling Culture", 2),
Q("Darjeeling tea gardens mostly planted by British from seeds/plants of:", ["Assam only wild", "China plants (Robert Fortune route) & local trials", "Ceylon leaf", "China"], 3, "Makaibari & Happy Valley (1841 earliest line).", "West Bengal GK", "Darjeeling Culture", 3),
Q("Lepcha script & 'Mayel Lyang' homeland Sikkim-Darjeeling: WB's Lepcha (Rong) board works for:", ["Only tourism stalls", "Language-culture preservation (development boards by WB)", "Tea export", "Language board"], 1, "WB created several development boards (Tamang, Sherpa etc).", "West Bengal GK", "Darjeeling Culture", 3),
Q("Darjeeling's famous boarding schools heritage (St. Paul's 1823) founded in:", ["Kolkata first then shifted hills (St Paul's Darjeeling origin Kolkata 1823 moved 1864)", "London", "Siliguri", "Darjeeling 1823 shifted claim simplified"], 0, "British hill education legacy.", "West Bengal GK", "Darjeeling Culture", 3),
Q("Himalayan Mountaineering Institute (1954) Darjeeling first director:", ["Tenzing Norgay (field director/figure)", "Hillary NZ pair", "Only army colonel names", "Tenzing"], 3, "After 1953 Everest ascent.", "West Bengal GK", "Darjeeling Culture", 2),
Q("Monastery 'Ghoom' (Yiga Choeling) famous for:", ["15-ft Maitreya Buddha statue", "Only school", "Tea factory inside no", "Maitreya"], 3, "Oldest Tibetan monastery of Darjeeling (1850).", "West Bengal GK", "Darjeeling Culture", 2),

// ── 1857 in Bengal ──
Q("Mangal Pandey belonged to which regiment at Barrackpore?", ["34th Native Infantry", "19th NI Berhampore first refusal line", "Bengal cavalry", "34 NI"], 3, "29 March 1857 incident; hanged 8 April.", "History (ভারতের ইতিহাস)", "1857 Bengal", 1),
Q("First signs in Bengal before Barrackpore: 19th NI at Berhampore (Feb 1857):", ["Refused new cartridges parade tensions", "Won medal", "Mutiny Delhi start", "Refusal incident"], 3, "Disbanded regiment.", "History (ভারতের ইতিহাস)", "1857 Bengal", 2),
Q("Why Kolkata (capital) stayed largely out of revolt's fire:", ["No sepoys anywhere Bengal false Barrackpore", "European troops & loyal regiments + rebels moved north (Meerut-Delhi magnet)", "All Bengalis soldiers abroad", "Control kept"], 1, "Panic Sunday fears in city records.", "History (ভারতের ইতিহাস)", "1857 Bengal", 3),
Q("Bengal's educated opinion on 1857 largely:", ["All rebel supporters army", "Many bhadralok feared disorder & supported order (later nationalist reinterpretation heroic)", "Foreign press only", "Complex divided"], 1, "Views evolved in later historiography.", "History (ভারতের ইতিহাস)", "1857 Bengal", 3),
Q("Kunwar Singh's Bengal link: his forces operated towards:", ["Bihar's Shahabad (Jagdishpur) — Bengal presidency region then (Bihar under Bengal Presidency)", "Darjeeling", "Chittagong", "Shahabad Bihar"], 3, "Bengal Presidency covered Bihar-Orissa then.", "History (ভারতের ইতিহাস)", "1857 Bengal", 3),
Q("Post-1857 Bengal army recruitment shift (martial races theory):", ["More Bengali sepoys", "Reduced Bengal/upper-caste recruitment, Punjab-Gurkha rise (Peel Commission)", "Only Europeans disband army no", "Recruitment shift"], 1, "Bengal Army restructured.", "History (ভারতের ইতিহাস)", "1857 Bengal", 3),
Q("1857's Bengal chronicler — 'Seir Mutaquerin' is earlier (18th c). Contemporary Bengali paper reporting included:", ["Hindu Patriot (Harish Chandra Mukherjee editor line)", "Only Persian court", "No press VPA 1878 later", "Hindu Patriot"], 3, "Also indigo reporting fame.", "History (ভারতের ইতিহাস)", "1857 Bengal", 3),
Q("Queen's Proclamation (1858) read at Allahabad by:", ["Canning (first Viceroy)", "Dalhousie ended 1856", "Mayo later", "Canning"], 3, "Company → Crown rule.", "History (ভারতের ইতিহাস)", "1857 Bengal", 1),

// ── Election Commission Scenarios ──
Q("A candidate files nomination but proposer is not voter of constituency (where required) — RO may:", ["Accept gift", "Reject after scrutiny (defect of substantial character / summary inquiry)", "ECI Delhi decides all local papers", "Reject possible"], 1, "Scrutiny is quasi-judicial (Mohindergarh Singh Gill case).", "Polity (সংবিধান)", "EC Scenarios", 3),
Q("Booth presiding officer can order police / close poll in booth for:", ["Low turnout boring", "Violence & disorder in polling station (adjourn poll powers)", "Heat", "Close for violence"], 1, "RP Act provisions & RO report to ECI.", "Polity (সংবিধান)", "EC Scenarios", 3),
Q("Counting dispute of postal ballots by service voters — decided under:", ["Only court first day", "RO per RP Rules & ECI postal ballot SOP (verification of declarations)", "Candidate majority wish", "RO rules"], 1, "ETPBS electronic postal ballot system.", "Polity (সংবিধান)", "EC Scenarios", 3),
Q("Model code comes into force from:", ["Result day backward", "Date election schedule announced by ECI", "Nomination start always", "Announcement day"], 1, "Till process complete.", "Polity (সংবিধান)", "EC Scenarios", 1),
Q("ECI can postpone/countermand election for booth capturing under RP Act:", ["Sec 58A (adjourn/countermand for booth capturing)", "No power only court election petition after", "Art 356", "58A"], 3, "Also fresh poll Sec 58 voids.", "Polity (সংবিধান)", "EC Scenarios", 3),
Q("Election petition challenging result is filed in:", ["Supreme direct always", "High Court (RP Act)", "ECI tribunal self judge result", "HC"], 3, "Trial by HC, appeal to SC.", "Polity (সংবিধান)", "EC Scenarios", 2),
Q("VVPAT slips counted mandatorily in how many booths per assembly segment (SC order practice)?", ["All booths full count mandatory today no", "5 randomly selected polling stations", "Zero trust EVM only old", "5 booths"], 1, "Increased from 1 to 5 (2019 SC).", "Polity (সংবিধান)", "EC Scenarios", 3),
Q("Chief Election Commissioner removal process like:", ["SC judge (Parliament address)", "PM transfer", "President pleasure simple Art 324(5) protection", "SC judge-like"], 3, "Other ECs on CEC recommendation removal.", "Polity (সংবিধান)", "EC Scenarios", 2),

// ── Deficiency Diseases ──
Q("Vitamin A deficiency mainly causes:", ["Night blindness", "Scurvy", "Rickets", "Beriberi"], 0, "Severe cases progress to xerophthalmia.", "Science (বিজ্ঞান)", "Deficiency Diseases", 1),
Q("Vitamin C deficiency causes:", ["Scurvy", "Beriberi", "Pellagra", "Rickets"], 0, "Amla, guava and citrus are rich sources.", "Science (বিজ্ঞান)", "Deficiency Diseases", 1),
Q("Iodine deficiency in children most seriously causes:", ["Only goitre cosmetic", "Cretinism/intellectual impairment (preventable brain damage)", "Anaemia iron", "Brain damage"], 1, "Iodised salt universal programme.", "Science (বিজ্ঞান)", "Deficiency Diseases", 2),
Q("Iron deficiency anaemia signs best lab confirm:", ["Only pale look guess", "Low haemoglobin test", "Weight more", "Hb test"], 1, "WIFS/Anaemia Mukt Bharat supplements adolescents.", "Science (বিজ্ঞান)", "Deficiency Diseases", 2),
Q("Vitamin D deficiency in children causes:", ["Rickets", "Scurvy", "Night blindness", "Beriberi"], 0, "Sunlight and fortified foods help prevent bow legs of rickets.", "Science (বিজ্ঞান)", "Deficiency Diseases", 1),
Q("The severe forms of protein-energy malnutrition are:", ["Kwashiorkor & Marasmus", "Obesity & Diabetes", "Scurvy & Rickets", "Anaemia & Goitre"], 0, "Swelling (edema) marks kwashiorkor.", "Science (বিজ্ঞান)", "Deficiency Diseases", 2),
Q("Vitamin B1 (thiamine) deficiency causes:", ["Beriberi", "Pellagra", "Scurvy", "Night blindness"], 0, "Polished-rice diets raise the risk.", "Science (বিজ্ঞান)", "Deficiency Diseases", 2),
Q("Calcium + vitamin D together needed for:", ["Only teeth enamel fluoride line", "Bone mineralisation", "Blood RBC iron pair", "Bones"], 1, "Osteoporosis risk old age.", "Science (বিজ্ঞান)", "Deficiency Diseases", 2),

// ── UN & India ──
Q("India's bid for a permanent UNSC seat is backed by the group:", ["G4 (India, Brazil, Germany, Japan)", "SAARC", "BRICS as a bloc", "ASEAN"], 0, "The G4 nations support each other's bids; UNSC reform remains stalled.", "General Knowledge", "UN & India", 2),
Q("India's most praised contribution to the UN is:", ["Peacekeeping troops", "Largest funding share", "Veto power", "Hosting the UN HQ"], 0, "India is among the largest peacekeeping contributors; its first all-women unit served in Liberia.", "General Knowledge", "UN & India", 2),
Q("The International Day of Yoga (UN, proposed by India) is on:", ["21 June", "5 June", "21 March", "2 October"], 0, "Adopted in 2014 with a record number of co-sponsors.", "General Knowledge", "UN & India", 1),
Q("India's 2021-22 term on the UN Security Council was its:", ["1st term", "8th term", "5th term", "12th term"], 1, "India has served eight non-permanent terms.", "General Knowledge", "UN & India", 3),
Q("The 'LiFE' (Lifestyle for Environment) concept was presented by India at:", ["Glasgow COP26", "Paris COP21", "Kyoto COP3", "Rio Earth Summit"], 0, "Proposed by the PM at COP26 in 2021.", "General Knowledge", "UN & India", 3),
Q("UNESCO HQ & India's sites count leader line: India has (2024) how many WHS approx:", ["42 (43rd Moidams 2024? Assam Charaideo 43rd)", "20", "60 China-Italy top pair", "43 with Moidams"], 0, "Charaideo Maidams inscribed 2024.", "General Knowledge", "UN & India", 3),
Q("The first woman President of the UN General Assembly (1953) was India's:", ["Vijaya Lakshmi Pandit", "Sarojini Naidu", "Indira Gandhi", "Sucheta Kripalani"], 0, "Vijaya Lakshmi Pandit — UNGA President, not Secretary-General.", "General Knowledge", "UN & India", 3),
Q("India's UN dues & 'G20 troika' — India's UNGA theme diplomacy pushes:", ["Only war", "Multilateral reform ('reform or perish' call) & Global South voice (Voice of Global South summits)", "Exit UN", "Reform + South"], 1, "Presidency-year diplomacy 2023.", "General Knowledge", "UN & India", 3),

// ── Feedback Techniques ──
Q("'Sandwich feedback' means:", ["Food reward", "Strength → improvement point → encouragement", "Only scold layers", "Praise-correct-encourage"], 1, "Use honestly, not fake praise hiding.", "Pedagogy (शिक्षाशास्त्र)", "Feedback Techniques", 2),
Q("Feedback 'Your intro is catchy; now add one example' is better than 'Good' because:", ["Longer", "Specific & actionable", "Marks more", "Specific"], 1, "Names what & next step.", "Pedagogy (शिक्षাশাস্ত্র)", "Feedback Techniques", 1),
Q("Delayed feedback (next day) suits better:", ["Maths drill instant auto", "Long essays/projects needing deep reading (timely still)", "Never return rule broken", "Essays"], 1, "Immediate for skills; considered for complex work.", "Pedagogy (शिक्षাশাস্ত্র)", "Feedback Techniques", 3),
Q("Peer feedback works when students get:", ["Only red pen freedom", "Criteria/rubric & sentence starters ('I liked... I wonder...')", "Marks power final", "Rubric training"], 1, "Teach feedback language.", "Pedagogy (शिक्षাশাস্ত্র)", "Feedback Techniques", 2),
Q("Feedback should focus on:", ["Child's caste/family blame", "Task, process & self-regulation (not personal labels)", "Comparing with topper", "Work not worth"], 1, "Hattie feed-up/back/forward model.", "Pedagogy (शिक्षাশাস্ত্র)", "Feedback Techniques", 2),
Q("'Feed forward' question is:", ["What to do next time to improve?", "Why fail always past blame", "Marks rank only", "Next-step guidance"], 0, "Future-facing coaching.", "Pedagogy (शিক্ষাশাস্ত্র)", "Feedback Techniques", 3),
Q("Whole-class feedback after a test best use:", ["Rank list read aloud", "Reteach top 3 common errors anonymously", "Shame lowest 5", "Common errors reteach"], 1, "Data without humiliation.", "Pedagogy (शিক্ষাশাস্ত্র)", "Feedback Techniques", 2),
Q("Student acting on feedback is ensured by:", ["Only writing comments", "Giving class time to correct & resubmit (feedback loop close)", "Parent sign", "Redo time"], 1, "'Feedback that moves forward' needs action slot.", "Pedagogy (शिक्षাশাস্ত্র)", "Feedback Techniques", 3),

// ── Chargeback & Refund Rights ──
Q("UPI payment sent to wrong person by your own typing error — bank's duty:", ["Must reverse instantly always law no", "Help via dispute/good-faith request; recovery needs receiver consent/court if refuses (prevention: verify name)", "Keep money fee", "Reverse help limited"], 1, "Wrong-transfer ≠ fraud chargeback surety.", "Computer & ICT", "Refund Rights", 3),
Q("Card 'chargeback' is raised when:", ["Change of mind colour", "Fraud/undelivered/wrong charge (evidence via issuing bank)", "Cash payment", "Fraud cases"], 1, "Card network dispute process.", "Computer & ICT", "Refund Rights", 3),
Q("Failed UPI payment but money debited — normal auto-refund window per RBI TAT:", ["30 days wait only", "Auto-reversal timelines (often T+1 to few days; then bank complaint & RBI Ombudsman escalation)", "Never returns", "Escalate after timeline"], 1, "Keep UTR/reference number.", "Computer & ICT", "Refund Rights", 2),
Q("RBI Integrated Ombudsman covers complaints against:", ["Only SBI branches counter", "Banks, NBFCs & payment operators with one portal", "Shops general goods consumer forum separate", "Banks/NBFC"], 3, "'One Nation One Ombudsman' (2021).", "Computer & ICT", "Refund Rights", 3),
Q("Zero liability for unauthorised e-transaction if reported within (RBI 2017):", ["3 working days (bank fault/3rd party breach conditions)", "Any day year profit", "Only before transaction joke", "3 days full zero"], 3, "4-7 days limited liability slabs; delay hurts.", "Computer & ICT", "Refund Rights", 3),
Q("Evidence to keep for payment dispute:", ["Only memory", "UTR/txn id, screenshots, chat & complaint numbers", "Delete app data new", "Txn records"], 1, "Paper trail wins disputes.", "Computer & ICT", "Refund Rights", 1),
Q("'Refund to source account only' rule protects from:", ["Bank delay profit", "Refund-diversion scams to new accounts", "Tax", "Source only"], 1, "Never give new account for refund on call.", "Computer & ICT", "Refund Rights", 2),
Q("If bank rejects complaint without reason, escalate:", ["Give up money small", "RBI Ombudsman portal (cms.rbi.org.in) after bank reply/30 days", "Social media only", "Ombudsman"], 1, "Escalation ladder exists.", "Computer & ICT", "Refund Rights", 2),

// ── Cooperative Movement in Bengal ──
Q("Bengal's famous dairy cooperative BENMILK under WB milk federation markets brand:", ["Only Amul Gujarat model (Amul sells in WB market too)", "Bengal dairy coops (Mother Dairy Calcutta also NDDB line)", "No coop dairy WB", "State milk federation"], 1, "Kolkata Mother Dairy Gandhinagar plant line.", "Economy (অর্থনীতি)", "Cooperatives Bengal", 3),
Q("Primary Agricultural Credit Societies (PACS) give farmers:", ["Only crop insurance PMFBY bank line", "Short-term crop loans at village level", "Land free", "PACS crop credit"], 1, "Now computerisation & multi-service PACS push.", "Economy (অর্থনীতি)", "Cooperatives Bengal", 2),
Q("WB State Cooperative Bank apex body with district central banks forms:", ["Two-tier crop rural? India short-term coop credit is 3-tier (StCB-DCCB-PACS)", "Only RBI branches", "Private NBFC", "3-tier structure"], 3, "Long-term ARDB separate line.", "Economy (অর্থনীতি)", "Cooperatives Bengal", 3),
Q("Self-Help Groups in WB under Anandadhara (DAY-NRLM WB SRLM) federate into:", ["Only banks merged", "Sangha cooperatives/cluster federations of women SHGs", "Political party units law", "Sangha federation"], 1, "WB's sangha cooperative model praised.", "Economy (অর্থনীতি)", "Cooperatives Bengal", 3),
Q("Cooperative principle 'one member one vote' differs from company where vote by:", ["Shares held", "Age", "Land", "Shares"], 3, "Democratic member control.", "Economy (অর্থনীতি)", "Cooperatives Bengal", 2),
Q("Bengal's first cooperative credit societies Act era India-wide law:", ["1904 Cooperative Credit Societies Act (Curzon)", "2011 MSCS only multi-state", "1950 RBI Act banking", "1904 Act"], 3, "Raiffeisen model inspiration.", "Economy (অর্থনীতি)", "Cooperatives Bengal", 2),
Q("LAMPS cooperatives serve mainly:", ["Large farmers export", "Tribal areas (Large-sized Adivasi Multi-Purpose Societies)", "City housing", "Tribal LAMP"], 1, "Minor forest produce marketing.", "Economy (অর্থনীতি)", "Cooperatives Bengal", 3),
Q("Urban cooperative banks in WB regulated dual by:", ["Only state registrar post-2020 Banking Regulation amendment gave RBI stronger control", "SEBI", "Municipality", "RBI+Registrar"], 0, "PMC Bank crisis triggered reform.", "Economy (অর্থনীতি)", "Cooperatives Bengal", 3),

// ── Jibanananda Das ──
Q("'বনলতা সেন' কবিতার কবি ও কাব্যগ্রন্থ (1935 পত্রিকা, গ্রন্থে পরে):", ["জীবনানন্দ দাশ", "বুদ্ধদেব বসু সম্পাদক যুগ", "সুকান্ত", "জীবনানন্দ"], 3, "'হাজার বছর ধরে আমি পথ হাঁটিতেছি পৃথিবীর পথে'।", "Bengali (বাংলা)", "Jibanananda Das", 1),
Q("'রূপসী বাংলা' কবিতাগুচ্ছ প্রকাশিত হয়:", ["কবির মৃত্যুর পর (1957)", "কবির জীবদ্দশায় সবই পাঠকপ্রিয় বিভ্রাট (মূলত মরণোত্তর খ্যাতি)", "1910", "মরণোত্তর"], 3, "বরিশালের প্রকৃতি — 'বাংলার মুখ আমি দেখিয়াছি'।", "Bengali (বাংলা)", "Jibanananda Das", 2),
Q("জীবনানন্দের মৃত্যু (1954) কলকাতায়:", ["ট্রাম দুর্ঘটনায়", "যক্ষ্মা সুকান্ত রোগ মিল", "যুদ্ধে", "ট্রাম দুর্ঘটনা"], 3, "ট্রাম-দুর্ঘটনা নিয়ে সাহিত্যে রহস্যচর্চা আজও।", "Bengali (বাংলা)", "Jibanananda Das", 2),
Q("'ধূসর পাণ্ডুলিপি' ও 'ঝরা পালক' কার কাব্য?", ["জীবনানন্দের (ঝরা পালক প্রথম 1927)", "নজরুল অগ্নিবীণা যুগ", "রবীন্দ্র বলাকা", "জীবনানন্দ"], 3, "আধুনিক বাংলা কবিতার মোড়।", "Bengali (বাংলা)", "Jibanananda Das", 2),
Q("'মহাপৃথিবী', 'সাতটি তারার তিমির' কবিতা জগৎ জীবনানন্দের কোন পালা?", ["নগর-যুদ্ধ-দুর্ভিক্ষ আধুনিক জীবন ('আট বছর আগের একদিন')", "শুধু গ্রাম রোমান্টিক একমুখী মিথ", "শিশুতোষ", "নগর আধুনিক"], 3, "লাশ-কাটা টেবিলের 'একদিন' আত্মহত্যা-কবিতা বিতর্কিত।", "Bengali (বাংলা)", "Jibanananda Das", 3),
Q("জীবনানন্দের উপন্যাস ('মাল্যবান', 'সুতীর্থ') প্রকাশ পায়:", ["মৃত্যুর পর বহু পরে (পাণ্ডুলিপি উদ্ধার)", "জীবদ্দশায় বেস্টসেলার", "লেখেননি কবিতা শুধু ভুল", "মরণোত্তর উদ্ধার"], 3, "গদ্যেও আধুনিক মন।", "Bengali (বাংলা)", "Jibanananda Das", 3),
Q("'আবার আসিব ফিরে ধানসিঁড়িটির তীরে' — কবির জন্মভূমি-নদী:", ["ধানসিঁড়ি (বরিশাল)", "ইছামতি সাতক্ষীরা বিভূতিভূষণ", "মেঘনা শুধু", "ধানসিঁড়ি বরিশাল"], 3, "'এই বাংলায়' প্রত্যাবর্তন স্বপ্ন।", "Bengali (বাংলা)", "Jibanananda Das", 1),
Q("জীবনানন্দ পেশায় ছিলেন:", ["ইংরেজির অধ্যাপক (বরিশাল BM কলেজ ও কলকাতা)", "ডাক্তার নীহার", "সাংবাদিক শুধুমাত্র", "অধ্যাপক"], 3, "চাকরি-সংকট জীবনভর।", "Bengali (বাংলা)", "Jibanananda Das", 2),

// ── Agyeya & Prayogvad ──
Q("प्रयोगवाद का प्रवर्तन अज्ञेय के किस संपादन से (1943)?", ["'तार सप्तक'", "हंस प्रेमचंद", "सरस्वती", "तार सप्तक"], 3, "सात कवियों का संकलन — नई कविता बीज।", "Hindi / हिन्दी", "अज्ञेय", 2),
Q("'शेखर: एक जीवनी' किसका उपन्यास?", ["अज्ञेय (आत्मकथ्य-प्रयोगात्मक)", "प्रेमचंद गबन मनोविज्ञान", "यशपाल झूठा सच विभाजन", "अज्ञेय"], 3, "शेखर के विद्रोही मन का विश्लेषण।", "Hindi / हिन्दी", "अज्ञेय", 1),
Q("अज्ञेय का पूरा नाम:", ["सच्चिदानंद हीरानंद वात्स्यायन", "केवल वात्स्यायन गोत्र भ्रम", "अज्ञेय तखल्लुस मात्र जन्म नाम अन्य", "स.ही. वात्स्यायन"], 3, "'अज्ञेय' उपनाम जैनेन्द्र सुझाव कथा।", "Hindi / हिन्दी", "अज्ञेय", 3),
Q("'नदी के द्वीप' व 'अपने-अपने अजनबी' अज्ञेय के:", ["उपन्यास", "काव्य संग्रह आँगन पार द्वार", "नाटक उत्तरप्रियदर्शी पद्यनाटक अलग", "उपन्यास विधा"], 3, "अस्तित्ववादी रंग।", "Hindi / हिन्दी", "अज्ञेय", 3),
Q("अज्ञेय को ज्ञानपीठ (1978) किस पर?", ["'कितनी नावों में कितनी बार' काव्य", "शेखर उपन्यास साहित्य अकादेमी भ्रम (अकादेमी 'आँगन के पार द्वार' 1964)", "नदी द्वीप", "कितनी नावों में"], 3, "यात्रा-कविताओं का संग्रह।", "Hindi / हिन्दी", "अज्ञेय", 3),
Q("'हरी घास पर क्षण भर' व 'बावरा अहेरी' किसकी कविता-पहचान?", ["अज्ञेय", "मुक्तिबोध ब्रह्मराक्षस", "रघुवीर सहाय", "अज्ञेय काव्य"], 3, "'असाध्य वीणा' लंबी कविता भी उनकी।", "Hindi / हिन्दी", "अज्ञेय", 3),
Q("अज्ञेय संपादित पत्रिका 'प्रतीक' व 'नया प्रतीक' किस धारा के मंच?", ["नई कविता/प्रयोगवाद", "छायावाद युगीन वीणा भ्रम", "प्रगतिवाद हंस नया", "प्रयोगवाद मंच"], 3, "दिनमान संपादन भी (टाइम्स युग)।", "Hindi / हिन्दी", "अज्ञेय", 3),
Q("अज्ञेय की 'असाध्य वीणा' कथा-आधार:", ["जापानी लोक-कथा (केशकंबली गाथा) से प्रेरित लंबी कविता", "महाभारत वीणा वाद्य", "राजपूत युद्ध", "जापानी कथा"], 3, "कला-साधना का प्रतीक।", "Hindi / हिन्दी", "अज्ञेय", 3),
];
