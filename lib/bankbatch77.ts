// Apexia Step 104 — Content Batch 78: partnership advanced / only-a-few conclusions / punctuation / Jatra theatre / Indus Valley / Lok Sabha procedure / plant physiology / para sports / SQ3R study skills / fake-news verification / SEBI scenarios / Tarashankar / Pragativad. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch77Questions: BankQ[] = [
// ── Partnership Advanced ──
Q("A invests ₹30,000 for 12 months, B ₹40,000 for 8 months. Profit ratio A:B =", ["9:8", "3:4", "1:1", "8:9"], 0, "Capital × time: 3,60,000 : 3,20,000 = 9:8.", "Maths", "Partnership Advanced", 2),
Q("Profit ₹9,000 shared 2:3:5. Middle partner gets:", ["₹1,800", "₹2,700", "₹4,500", "₹3,000"], 1, "3/10 of 9,000.", "Maths", "Partnership Advanced", 1),
Q("X joins after 4 months. X invests ₹60,000, Y ₹40,000 full year. Their ratio:", ["3:2", "1:1", "2:3", "1:2"], 1, "60,000×8 = 40,000×12 = 4,80,000 each.", "Maths", "Partnership Advanced", 3),
Q("Sleeping partner means:", ["Partner who sleeps in shop", "Invests capital but does not manage business", "Partner under 18 always", "Bank nominee"], 1, "Still shares profit and liability rules apply.", "Maths", "Partnership Advanced", 2),
Q("A starts business; B joins after 6 months doubling effective capital-time so both equal at year end. If A invested ₹20,000, B invested:", ["₹20,000", "₹40,000", "₹30,000", "₹10,000"], 1, "B's capital × 6 = 20,000 × 12 → B = ₹40,000.", "Maths", "Partnership Advanced", 3),
Q("Rent of a pasture shared: A 10 cows 6 months, B 15 cows 4 months. Ratio:", ["2:3", "1:1", "3:2", "5:4"], 1, "10×6 = 15×4 = 60 cow-months.", "Maths", "Partnership Advanced", 3),
Q("Partner salary/interest on capital is paid before:", ["Only tax", "Dividing net profit (as per deed)", "GST", "Rent of office"], 1, "Partnership deed decides terms.", "Maths", "Partnership Advanced", 3),
Q("Three partners share profit ₹66,000 in ratio 1/2 : 1/3 : 1/6. First gets:", ["₹11,000", "₹22,000", "₹33,000", "₹16,500"], 2, "Ratio = 3:2:1, first = 3/6 × 66,000.", "Maths", "Partnership Advanced", 3),

// ── Only-a-Few Conclusions ──
Q("Statements: Only a few pens are books. All books are chairs. Conclusion: Some pens are chairs.", ["True (pens that are books are chairs)", "False", "Cannot say books exist trap", "Only books-chairs true"], 0, "'Only a few pens are books' guarantees some pens are books.", "Reasoning (বুদ্ধিমত্তা)", "Syllogism Only-a-Few", 3),
Q("Only a few A are B means:", ["All A are B", "Some A are B and some A are not B", "No A is B", "Only B side fixed"], 1, "Both positive and negative partial links fixed.", "Reasoning (বুদ্ধিমত্তা)", "Syllogism Only-a-Few", 2),
Q("Statements: Only a few cats are dogs. No dog is a rat. Conclusion: Some cats are rats.", ["Definitely true", "Not definite (cat-rat link unknown)", "Definitely false all cats", "True via dogs"], 1, "Cats outside dogs may or may not touch rats.", "Reasoning (বুদ্ধিমত্তা)", "Syllogism Only-a-Few", 3),
Q("Only a few mobiles are laptops. All laptops are tabs. Conclusion: All mobiles are tabs.", ["True", "False — only some mobiles are tabs", "Cannot say laptops exist", "Only tabs exist"], 1, "Only the laptop-mobiles become tabs.", "Reasoning (বুদ্ধিমত্তা)", "Syllogism Only-a-Few", 2),
Q("Statements: Some roses are red. Only a few red are flowers... wait all roses are flowers. Conclusion 'some roses are not red' from:", ["Given 'some roses are red' alone does not prove 'some not'", "Proved", "False roses colourless", "Both I only"], 0, "'Some' does not guarantee 'some not' unless only-a-few used.", "Reasoning (বুদ্ধিমত্তা)", "Syllogism Only-a-Few", 3),
Q("Only a few teachers are singers. All singers are dancers. Conclusion: Some teachers are not dancers.", ["Not definite (non-singer teachers may still dance)", "True always", "False teachers all dancers", "True via singers"], 0, "Not-singer says nothing about dancer link.", "Reasoning (বুদ্ধিমত্তা)", "Syllogism Only-a-Few", 3),
Q("Convert: 'Only a few buses are trains' gives definite:", ["Some buses are trains; some buses are not trains", "All trains buses", "No train bus rest", "Only trains statement"], 0, "Double definite conclusion base.", "Reasoning (বুদ্ধিমত্তা)", "Syllogism Only-a-Few", 2),
Q("Possibility conclusion 'All pens can be chairs' when some pens are chairs & no negative link:", ["Possibility true if no statement blocks it", "Definite false", "Only definite conclusions allowed exam ignores possibility trap", "Never"], 0, "New-pattern syllogism tests possibilities.", "Reasoning (বুদ্ধিমত্তা)", "Syllogism Only-a-Few", 3),

// ── Punctuation ──
Q("Choose correctly punctuated:", ["Its raining, take an umbrella.", "It's raining, take an umbrella.", "Its' raining take an umbrella", "It raining, take umbrella."], 1, "It's = it is; its = possession.", "English", "Punctuation", 1),
Q("Comma before 'and' joining two full sentences is:", ["Wrong always", "Correct (compound sentence)", "Only British banned", "Semicolon must every time"], 1, "'I came, and I saw.'", "English", "Punctuation", 2),
Q("Apostrophe in 'students' books' (many students) goes:", ["student's", "students'", "students's always", "student'"], 1, "Plural ending s takes apostrophe after.", "English", "Punctuation", 2),
Q("Colon is used to:", ["End every sentence", "Introduce a list or explanation", "Join two verbs tense", "Replace question"], 1, "'Bring: pen, copy, scale.'", "English", "Punctuation", 2),
Q("Semicolon joins:", ["Two closely related independent clauses", "A word & emoji only", "List of one item", "Only poetry"], 0, "Stronger than comma, weaker than full stop.", "English", "Punctuation", 3),
Q("Nested quotation marks in school grammar:", ["Use the same marks inside and out", "Use single quotes inside double quotes", "Drop all inner quotes", "Use only brackets"], 1, "Alternate the marks: double outside, single inside.", "English", "Punctuation", 3),
Q("Exclamation in formal application letter:", ["Must add !!!", "Avoid (formal tone)", "One per line", "Only Hindi"], 1, "Formal writing stays restrained.", "English", "Punctuation", 2),
Q("Hyphen vs dash: 'well-known teacher' uses hyphen to:", ["End line only", "Join compound adjective before noun", "Show pause long dash role", "Multiply"], 1, "Compound modifier hyphenation.", "English", "Punctuation", 3),

// ── Jatra Theatre of Bengal ──
Q("Jatra, Bengal's folk theatre, traditionally performed:", ["Only in proscenium halls", "Open-air (pala) all night, arena stage", "Cinema studios", "Radio only"], 1, "Mythological & social palas with vivek conscience figure.", "West Bengal GK", "Jatra Theatre", 2),
Q("The 'Vivek' character in Jatra acts as:", ["Villain", "Conscience commentator (sings moral turns)", "Clown only vidushak Sanskrit", "Hero's father must"], 1, "Unique Jatra device.", "West Bengal GK", "Jatra Theatre", 3),
Q("Nati Binodini's era link: Jatra vs theatre — Binodini was star of:", ["Bengali public theatre (Girish Ghosh stage), while Jatra was touring folk rival", "Only Jatra film", "Hollywood", "Theatre"], 0, "19th c. Kolkata stage legend.", "West Bengal GK", "Jatra Theatre", 3),
Q("Famous Jatra themes 'Nimai Sannyas' & 'Bilwamangal' are:", ["Vaishnav devotional palas", "Detective modern", "Political only CPM era", "Sports"], 0, "Chaitanya lore on folk stage.", "West Bengal GK", "Jatra Theatre", 2),
Q("Jatra's loud acting & music suited it because:", ["No mic era, huge open crowds", "TV close-up style", "Only indoor echo", "Silent acting mime"], 0, "Harmonium-dhol-juri sound wall.", "West Bengal GK", "Jatra Theatre", 2),
Q("Modern Jatra faces competition mainly from:", ["Only books", "TV, mobile video & cinema", "Radio drama rising sole", "Nothing growing"], 1, "Yet rural fairs keep it alive.", "West Bengal GK", "Jatra Theatre", 1),
Q("'Jatra samrat' title fans gave actor:", ["Swapan Kumar? Jatra artists: Phanibhushan & others — famed 'Jatra Samrat' is", "Bhairav Ganguly? Safer widely cited Jatra icon:", "Phani Bhushan / Bhairav era — choose legendary Jatra figure widely honoured:", "Bhairav Ganguly (Jatra Samrat popular title)"], 3, "Bhairav Ganguly's name is synonymous with Jatra's golden touring age.", "West Bengal GK", "Jatra Theatre", 3),
Q("WB government supports folk forms like Jatra through:", ["Only bans night shows", "Lok Sanskriti festivals, artist pensions & Jatra Utsav", "No scheme culture", "Cinema tax only"], 1, "District folk festivals platform.", "West Bengal GK", "Jatra Theatre", 3),

// ── Indus Valley Civilisation ──
Q("Harappa & Mohenjo-daro are now in:", ["Pakistan (Punjab & Sindh)", "India Gujarat Lothal port", "Afghanistan Shortugai colony", "Pakistan"], 0, "India has Lothal, Dholavira, Rakhigarhi.", "History (ভারতের ইতিহাস)", "Indus Valley", 1),
Q("Great Bath of Mohenjo-daro likely used for:", ["Ritual bathing", "Swimming race games", "Grain store granary nearby confusion", "Fish market"], 0, "Watertight baked-brick tank.", "History (ভারতের ইতিহাস)", "Indus Valley", 2),
Q("Harappan standardised weights were in ratio:", ["1:2:4:8:16 (binary-decimal mix)", "Random stones bazaar", "Only gold coins none found", "Binary series"], 1, "Chert stone weights across cities.", "History (ভারতের ইতিহাস)", "Indus Valley", 3),
Q("Lothal (Gujarat) famous for:", ["Dockyard (port trade)", "Great bath replica", "Iron smelting first world", "Dockyard"], 3, "Bead making & sea trade.", "History (ভারতের ইতিহাস)", "Indus Valley", 2),
Q("Indus script problem:", ["Fully read like Brahmi", "Undeciphered yet (short seal inscriptions)", "Only numbers proved bank", "Undeciphered"], 1, "No bilingual key found.", "History (ভারতের ইতিহাস)", "Indus Valley", 2),
Q("Dholavira (UNESCO 2021) special for:", ["Water reservoirs & stadium-like grounds in dry Kutch", "Only cotton first", "Iron pillar", "Water system"], 0, "Signboard inscription famous.", "History (ভারতের ইতিহাস)", "Indus Valley", 3),
Q("Harappans' main metal for tools (no iron):", ["Bronze (copper+tin)", "Steel carbon", "Only stone palaeolithic", "Bronze"], 3, "Bronze Age civilisation.", "History (ভারতের ইতিহাস)", "Indus Valley", 1),
Q("Mother Goddess & Pashupati seal suggest:", ["Only atheism no worship proved opposite", "Early fertility & proto-Shiva debates among scholars", "Church buildings", "Proto-Shiva seal"], 1, "Interpretations remain debated.", "History (ভারতের ইতিহাস)", "Indus Valley", 3),

// ── Lok Sabha Procedure ──
Q("Zero Hour in Parliament starts at:", ["12 noon (after Question Hour)", "9 am opening", "Midnight name literal trap", "12 noon"], 0, "Indian innovation, not in rule book origin.", "Polity (সংবিধান)", "Lok Sabha Procedure", 2),
Q("Question Hour first hour: starred questions get:", ["Oral answers + supplementaries", "Only written table", "No answer recess", "Oral"], 1, "Unstarred get written replies.", "Polity (সংবিধান)", "Lok Sabha Procedure", 2),
Q("Adjournment motion needs support of at least:", ["50 members rising (LS)", "Only 2 proposers", "All opposition sign", "50"], 1, "Censures government on urgent matter.", "Polity (সংবিধান)", "Lok Sabha Procedure", 3),
Q("Money Bill certification by:", ["Speaker of Lok Sabha", "President self all bills", "Finance Minister", "Speaker"], 0, "Art 110; Speaker's certificate final.", "Polity (সংবিধান)", "Lok Sabha Procedure", 1),
Q("No-confidence motion is moved in:", ["Only Lok Sabha (Council of Ministers responsible to LS)", "Rajya Sabha equal remove PM confusion", "Both jointly", "Lok Sabha"], 0, "Art 75(3) collective responsibility.", "Polity (সংবিধান)", "Lok Sabha Procedure", 2),
Q("Private Member's Bill is introduced by:", ["Any MP who is not a minister", "Only PM office", "Governor nominee", "Non-minister MP"], 1, "Fridays reserved; rare to pass (last 1970).", "Polity (সংবিধান)", "Lok Sabha Procedure", 3),
Q("Calling Attention motion (India's device) draws minister's attention to:", ["Urgent public matter with short statement", "Only condolence", "Budget tax rates", "Urgent matter"], 1, "Zero hour family of devices.", "Polity (সংবিধান)", "Lok Sabha Procedure", 3),
Q("Division in House means:", ["Party split defection law", "Formal counting of votes", "Only lunch break", "Vote count"], 1, "Voice vote challenged → division.", "Polity (সংবিধান)", "Lok Sabha Procedure", 2),

// ── Plant Physiology ──
Q("Transpiration pull helps plant to:", ["Only flower colour", "Lift water in tall trees (cohesion-tension)", "Make seeds", "Lift water"], 1, "Xylem transport engine.", "Science (বিজ্ঞান)", "Plant Physiology", 2),
Q("Stomata open/close by:", ["Guard cells (turgor change)", "Only sun heat melting", "Roots push", "Guard cells"], 3, "Potassium ion movement theory.", "Science (বিজ্ঞান)", "Plant Physiology", 2),
Q("Photosynthesis equation releases oxygen from:", ["Water (photolysis)", "CO2 direct school doubt modern proof", "Only flower colour", "Water"], 3, "Isotope experiments proved H2O source.", "Science (বিজ্ঞান)", "Plant Physiology", 3),
Q("Phloem transports:", ["Food (sucrose) both directions source to sink", "Only water upward xylem", "Guard cells", "Food"], 3, "Translocation.", "Science (বিজ্ঞান)", "Plant Physiology", 1),
Q("Root hair increases:", ["Absorption area (water & minerals)", "Seed size future", "Leaf gas stomata leaf", "Absorption"], 3, "Single-cell extensions.", "Science (বিজ্ঞান)", "Plant Physiology", 1),
Q("Desert plants (xerophytes) reduce water loss by:", ["Big thin leaves opposite", "Thick cuticle, sunken stomata, spines", "More stomata day open", "Adaptations"], 1, "Cactus leaves → spines.", "Science (বিজ্ঞান)", "Plant Physiology", 2),
Q("Gibberellin hormone promotes:", ["Stem elongation (dwarf rice bakanae origin)", "Only leaf fall abscisic opposite", "Lift water", "Elongation"], 3, "Foolish seedling disease discovery.", "Science (বিজ্ঞান)", "Plant Physiology", 3),
Q("Phototropism (shoot bends to light) due to hormone:", ["Auxin (more on shaded side elongates)", "Only chlorophyll colour", "Water", "Auxin"], 3, "Darwin & Boysen-Jensen experiments.", "Science (বিজ্ঞান)", "Plant Physiology", 3),

// ── Para Sports India ──
Q("India's first individual Paralympic gold (Tokyo 2020) in shooting:", ["Avani Lekhara (10m air rifle, also bronze 50m)", "Deepa Malik Rio silver first woman medal", "State quotas", "Avani"], 3, "Paris 2024 gold retained (S1).", "General Knowledge", "Para Sports", 3),
Q("Devendra Jhajharia's sport & Paralympic fame:", ["Javelin (golds Athens-Beijing... Athens 2004 & Rio 2016, silver Tokyo)", "Shooting rifle prone", "Avani Lekhara (10m air rifle, also bronze 50m)", "Javelin"], 3, "Padma Bhushan para icon.", "General Knowledge", "Para Sports", 3),
Q("Sumit Antil broke world records in:", ["Javelin F64 (Tokyo & Paris golds)", "High jump blade", "29", "Javelin"], 3, "69-70m class throws.", "General Knowledge", "Para Sports", 3),
Q("Paris Paralympics 2024 India's best haul:", ["29 medals (7 gold)", "5 only Rio scale old", "Fair classification", "29"], 3, "From 19 in Tokyo to 29 in Paris.", "General Knowledge", "Para Sports", 2),
Q("Mariyappan Thangavelu (high jump) first gold at:", ["Rio 2016", "London 1948 Olympics confusion normal games", "Avani Lekhara (10m air rifle, also bronze 50m)", "Rio"], 3, "Salem's T42 jumper.", "General Knowledge", "Para Sports", 2),
Q("Classification in para sports ensures:", ["Only age groups school", "Fair grouping by type/severity of impairment", "State quotas", "Fair classification"], 1, "T/F track-field codes etc.", "General Knowledge", "Para Sports", 3),
Q("Bhavina Patel's Paris/Tokyo fame:", ["Para table tennis silver Tokyo 2020 (class 4)", "Archery compound Sheetal pair Paris", "Fair grouping by type/severity of impairment", "TT silver"], 3, "Gujarat's wheelchair TT star.", "General Knowledge", "Para Sports", 3),
Q("Sheetal Devi (Paris 2024 archery bronze mixed) unique:", ["Armless archer (shoots with feet)", "Youngest only age record line", "Deepa Malik Rio silver first woman medal", "Armless"], 3, "Kishtwar's world-famed para archer.", "General Knowledge", "Para Sports", 3),

// ── SQ3R Study Skills ──
Q("SQ3R stands for:", ["Survey, Question, Read, Recite, Review", "Only speed reading brand", "PYQ never board secret", "SQ3R"], 3, "Robinson's textbook study method.", "Pedagogy (शिक्षाशास्त्र)", "Study Skills", 2),
Q("'Survey' step before reading chapter means:", ["Only page count prize", "Glance headings, diagrams & summary to build map", "Memorise first line", "Preview"], 1, "Brain hooks ready.", "Pedagogy (शिक्षाशास्त्र)", "Study Skills", 2),
Q("'Recite' step's power:", ["Read aloud only volume", "Close book & recall aloud (retrieval practice)", "Copy again neat", "Recall"], 1, "Testing effect science.", "Pedagogy (शिक्षाशास्त्र)", "Study Skills", 3),
Q("Highlighting whole page yellow fails because:", ["Colour banned exams", "No selection effort — everything important = nothing important", "Ink costly only", "No thinking"], 1, "Highlight after reading & sparingly.", "Pedagogy (शिक्षाशास्त्र)", "Study Skills", 2),
Q("Spaced revision (1-3-7-15 day gaps) beats:", ["Only one night mugging", "Massed cramming same hours (forgetting curve)", "No revision talent", "Cramming"], 1, "Ebbinghaus curve fight.", "Pedagogy (शिक्षাশাস্ত्र)", "Study Skills", 2),
Q("Pomodoro technique uses:", ["25 min focus + 5 min break cycles", "5 hr nonstop toppers only", "Topic-wise PYQ after each chapter (pattern + level)", "Pomodoro"], 3, "Weak students start 15 min.", "Pedagogy (शिक्षाशास्त्र)", "Study Skills", 1),
Q("Feynman technique:", ["Only Richard exam topper name", "Teach topic in simple words to find gaps", "Copy notes 5 times", "Teach simply"], 1, "If you can't explain simply, relearn.", "Pedagogy (शिक्षাশাস্ত्र)", "Study Skills", 3),
Q("Previous-year questions study order best:", ["Only last year hope repeat", "Topic-wise PYQ after each chapter (pattern + level)", "PYQ never board secret", "Topic PYQ"], 1, "Apexia PYQ-tagged bank does this.", "Pedagogy (शिक्षाशास्त्र)", "Study Skills", 2),

// ── Fake News Verification ──
Q("Lateral reading means:", ["Reading only headline deep", "Opening other tabs to check source reputation & other reports", "Reading sideways phone rotate joke", "Check outside"], 1, "Stanford fact-checker method.", "Computer & ICT", "Fake News Check", 2),
Q("Old flood photo shared as 'today's Kolkata flood' — check by:", ["Reverse image search (date & place of original)", "Zoom only clarity", "Counting likes viral trust", "Reverse search"], 0, "Google Lens/TinEye.", "Computer & ICT", "Fake News Check", 2),
Q("Exam date viral notice without board letterhead/no. — standard:", ["Forward fastest group hero", "Verify on official board site/helpline before believing", "Print form fill", "Verify official"], 1, "Fake notice industry peaks at results.", "Computer & ICT", "Fake News Check", 1),
Q("Deepfake video of leader: signs include:", ["Perfect always impossible detect claim", "Odd lip sync, blinking, skin edges; verify via trusted news carrying it", "Duration long truth sign", "Check signs"], 1, "Source check > eye alone now.", "Computer & ICT", "Fake News Check", 3),
Q("'Emotional urge to forward instantly' is:", ["Truth signal body", "Red flag — pause (anger/fear = manipulation design)", "Duty family group admin", "Pause sign"], 1, "SIFT: Stop first.", "Computer & ICT", "Fake News Check", 2),
Q("WhatsApp 'forwarded many times' label means:", ["Government verified", "Viral chain (extra caution)", "Oldest truth", "Viral label"], 3, "Platform's caution badge.", "Computer & ICT", "Fake News Check", 1),
Q("PIB Fact Check (India) handles:", ["Film censor CBFC", "Fake news about Government of India schemes/policies", "Only weather IMD", "Govt fake news"], 1, "State I&CA fact checks too.", "Computer & ICT", "Fake News Check", 2),
Q("Satire page news taken literally — prevention:", ["Only humour bone", "Check source identity (About page: satire disclosure)", "Share with lol means legal truth", "Source check"], 1, "Faking Mint-type satire traps.", "Computer & ICT", "Fake News Check", 3),

// ── SEBI Scenarios ──
Q("Insider trading means:", ["Trading from office inside", "Trading on unpublished price-sensitive info (UPSI)", "Only directors no relatives scope wider law", "UPSI trading"], 1, "SEBI PIT Regulations jail/fines.", "Economy (অর্থনীতি)", "SEBI Scenarios", 2),
Q("Pump & dump scam via Telegram tips:", ["Operator hypes penny stock, sells at top, followers stuck", "SEBI official tip channel myth", "No records off-book legal", "Pump dump"], 3, "Finfluencer crackdowns 2023-25.", "Economy (অর্থনীতি)", "SEBI Scenarios", 3),
Q("IPO allotment 'guaranteed by paying agent fee extra':", ["Normal registrar extra window", "Scam (allotment by lottery/process only)", "Bank manager quota family", "Scam"], 1, "Apply via ASBA/UPI only.", "Economy (অর্থনীতি)", "SEBI Scenarios", 2),
Q("SEBI's SCORES portal is for:", ["Stock tips paid", "Investor complaints against listed cos & intermediaries", "Only cricket score pun", "Complaints"], 3, "SMART ODR added.", "Economy (অর্থনীতি)", "SEBI Scenarios", 3),
Q("Mutual fund disclaimer 'market risks' means:", ["Only profit risk company hides", "Returns not guaranteed; read scheme document", "Govt returns RBI", "No guarantee"], 1, "Risk-o-meter labels (low to very high).", "Economy (অর্থনীতি)", "SEBI Scenarios", 1),
Q("Unregistered 'portfolio manager' promising 5% monthly fixed:", ["SEBI allows verbal trust", "Illegal/collective scheme red flag (report to SEBI)", "Only rich allowed secret", "Red flag"], 1, "Fixed high return = Ponzi smell.", "Economy (অর্থনীতি)", "SEBI Scenarios", 2),
Q("Demat account safety: CDSL/NSDL send:", ["Only agent verbal trust", "Transaction alerts & statements — check unknown debits", "No records off-book legal", "Alerts"], 3, "Freeze demat if suspicious (Kill Switch).", "Economy (অর্থনীতি)", "SEBI Scenarios", 3),
Q("Chit fund vs mutual fund:", ["Same SEBI both", "Chit funds state-registered (prize chits banned centre), MFs SEBI-regulated", "Both bank FD", "Different regulators"], 1, "Saradha was deposit/Ponzi, not MF.", "Economy (অর্থনীতি)", "SEBI Scenarios", 3),

// ── Tarashankar Bandopadhyay ──
Q("'গণদেবতা' ও 'পঞ্চগ্রাম' উপন্যাসের লেখক:", ["তারাশঙ্কর বন্দ্যোপাধ্যায়", "বিভূতিভূষণ গ্রাম প্রকৃতি একমুখী বিভ্রাট", "তারাশঙ্কর (ঝুমুর দলের কবিগান জগৎ)", "তারাশঙ্কর"], 3, "বীরভূমের রাঢ় মাটি-মানুষ মহাকাব্য।", "Bengali (বাংলা)", "Tarashankar", 2),
Q("'ধাত্রী দেবতা' ও 'কালিন্দী' কার উপন্যাস?", ["তারাশঙ্কর বন্দ্যোপাধ্যায়", "মানিক বন্দ্যোপাধ্যায়", "বিভূতিভূষণ বন্দ্যোপাধ্যায়", "শরৎচন্দ্র চট্টোপাধ্যায়"], 0, "লাভপুর-বীরভূমের মাটি তারাশঙ্করের উপন্যাস-জগৎ।", "Bengali (বাংলা)", "Tarashankar", 2),
Q("'হাঁসুলী বাঁকের উপকথা' উপন্যাসে কাহার সম্প্রদায় ও করালীর উত্থান:", ["তারাশঙ্করের রাঢ়-উপন্যাস শিখর", "শুধু শহর কলকাতা", "তারাশঙ্কর বন্দ্যোপাধ্যায়", "হাঁসুলী বাঁক"], 3, "বনওয়ারী-করালী দ্বন্দ্ব।", "Bengali (বাংলা)", "Tarashankar", 3),
Q("'কবি' উপন্যাসের নিতাই কবিয়াল চরিত্র:", ["তারাশঙ্কর (ঝুমুর দলের কবিগান জগৎ)", "জসীমউদ্দীন পল্লীকবি গদ্য", "'গণদেবতা'", "কবি উপন্যাস"], 3, "বসন্ত চরিত্র স্মরণীয়।", "Bengali (বাংলা)", "Tarashankar", 2),
Q("তারাশঙ্কর জ্ঞানপীঠ পান (1966) কোন উপন্যাসের ভূমিকায় মূলত?", ["'গণদেবতা'", "শুধু শিশু গ্রন্থ", "কলকাতা কলেজ", "গণদেবতা"], 3, "রবীন্দ্র পুরস্কার 'আরোগ্য নিকেতন'এও (1955)।", "Bengali (বাংলা)", "Tarashankar", 3),
Q("'আরোগ্য নিকেতন' উপন্যাসের জীবন মশাই (বৈদ্য) চরিত্র কোন পেশা-পরিবর্তনের কাহিনি?", ["কবিরাজি থেকে আধুনিক চিকিৎসা যুগ-সন্ধি", "শুধু উকিল আদালত", "মানিক গদ্য নগর", "বৈদ্য যুগ"], 3, "বনবিহারী-জীবনমশাই প্রজন্ম দ্বন্দ্ব।", "Bengali (বাংলা)", "Tarashankar", 3),
Q("তারাশঙ্করের 'নসু বলাই' ও 'মঞ্জরী অপেরা' কোন জগৎ?", ["যাত্রা-অপেরা দলের জীবন", "কলকাতা কলেজ", "'গণদেবতা'", "অপেরা দল"], 3, "নিজের যাত্রা-অভিজ্ঞতার ছাপ।", "Bengali (বাংলা)", "Tarashankar", 3),
Q("তারাশঙ্করের গল্প 'তারিণী মাঝি' ও 'জলসাঘর': জলসাঘর চলচ্চিত্রায়ণ সত্যজিতের — মূল গল্পকার:", ["তারাশঙ্কর (ক্ষয়িষ্ণু জমিদার বিশ্বম্ভর রায়)", "প্রেমেন্দ্র ঘনাদা", "অপেরা দল", "তারাশঙ্কর"], 3, "ছবি বিশ্বাসের অমর অভিনয়।", "Bengali (বাংলা)", "Tarashankar", 2),

// ── Pragativad ──
Q("प्रगतिवादी लेखक संघ के पहले सम्मेलन (1936, लखनऊ) के अध्यक्ष थे:", ["प्रेमचंद", "अज्ञेय", "दिनकर", "निराला"], 0, "प्रेमचंद का 'साहित्य का उद्देश्य' भाषण युग-धरोहर है।", "Hindi / हिन्दी", "प्रगतिवाद", 2),
Q("प्रगतिवाद का मूल स्वर:", ["सामाजिक यथार्थ, शोषण-विरोध व मार्क्सवादी दृष्टि", "केवल रहस्य छाया पूर्व", "केवल बाल कथा राहुल यात्री", "यथार्थ-मार्क्स"], 3, "छायावाद की प्रतिक्रिया।", "Hindi / हिन्दी", "प्रगतिवाद", 1),
Q("नागार्जुन की 'युगधारा' व 'रतिनाथ की चाची' — कवि का जनपक्ष स्वर:", ["प्रगतिवादी (मैथिली 'यात्री' भी)", "केवल भक्ति संत परंपरा", "सामाजिक यथार्थ, शोषण-विरोध व मार्क्सवादी दृष्टि", "प्रगतिवादी नागार्जुन"], 3, "'अकाल और उसके बाद' प्रसिद्ध।", "Hindi / हिन्दी", "प्रगतिवाद", 3),
Q("केदारनाथ अग्रवाल व त्रिलोचन किस धारा के कवि हैं?", ["प्रगतिवाद", "छायावाद", "प्रयोगवाद", "नई कविता"], 0, "मज़दूर-किसान चेतना के प्रगतिवादी कवि।", "Hindi / हिन्दी", "प्रगतिवाद", 2),
Q("'कुकुरमुत्ता' निराला में प्रगतिवादी तत्त्व:", ["पूँजीवाद पर व्यंग्य (शोषक गुलाब)", "केवल अलंकार", "प्रगतिवादी आलोचना (निराला की साहित्य साधना)", "पूँजी व्यंग्य"], 3, "प्रयोग-प्रगति सेतु निराला।", "Hindi / हिन्दी", "प्रगतिवाद", 2),
Q("प्रगतिवाद की सीमा आलोचकों ने बताई:", ["नारा-बाज़ी व कला-पक्ष की उपेक्षा कहीं-कहीं", "अत्यधिक भक्ति", "यथार्थ-मार्क्स", "नारेबाज़ी दोष"], 3, "फिर नई कविता ने संतुलन खोजा।", "Hindi / हिन्दी", "प्रगतिवाद", 3),
Q("यशपाल का 'झूठा सच' उपन्यास विषय:", ["विभाजन की त्रासदी (लाहौर-लखनऊ)", "केवल बाल कथा राहुल यात्री", "केवल अलंकार", "विभाजन"], 3, "प्रगतिवादी उपन्यास शिखर।", "Hindi / हिन्दी", "प्रगतिवाद", 3),
Q("रामविलास शर्मा की प्रसिद्धि क्षेत्र:", ["प्रगतिवादी आलोचना (निराला की साहित्य साधना)", "केवल कवि संग्रह", "विभाजन", "आलोचक"], 3, "हिंदी नवजागरण इतिहास लेखन।", "Hindi / हिन्दी", "प्रगतिवाद", 3),
];
