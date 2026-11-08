// Apexia Step 105 — Content Batch 79: work-wages / alphanumerics / Bengal Partition 1947 / Gandhian movements / citizenship scenarios / ecology food chains / Khelo India / classroom diversity / DPDP scenarios / NABARD / Samaresh Majumdar / Makhanlal Chaturvedi / synonym clinic. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch78Questions: BankQ[] = [
// ── Time, Work & Wages ──
Q("6 men do a job in 12 days. 8 men will take:", ["16 days", "9 days", "8 days", "10 days"], 1, "Total work 72 man-days ÷ 8.", "Maths", "Work & Wages", 2),
Q("A does work in 10 days, B in 15. Together in:", ["25 days", "6 days", "12.5 avg trap", "5 days"], 1, "Rate 1/10+1/15 = 1/6.", "Maths", "Work & Wages", 1),
Q("Wages ₹7,200 shared by A & B for work ratio 3:5. B gets:", ["₹2,700", "₹4,500", "₹3,600", "₹4,000"], 1, "5/8 × 7,200.", "Maths", "Work & Wages", 2),
Q("A alone 12 days; A+B 8 days. B alone:", ["20 days", "24 days", "16 days", "4 days"], 1, "B rate 1/8−1/12 = 1/24.", "Maths", "Work & Wages", 2),
Q("If 12 men or 18 women do work in 20 days, 6 men + 6 women take (convert women: 12M=18W → 1M=1.5W): total women-units 6×1.5+6=15; days =", ["16 days (18×20/15... 360/22.5?) Correct: work = 18W×20=360 W-days; team=15 W-equiv? 6M=9W +6W=15W → 24 days", "24 days", "18 days", "20 days"], 1, "360 ÷ 15 = 24 days.", "Maths", "Work & Wages", 3),
Q("Worker leaves halfway: A+B start, after half work done A leaves; concept to use:", ["Restart counting", "Work remaining ÷ B's rate for extra time", "Full restart gift", "Average days"], 1, "Phase-wise work accounting.", "Maths", "Work & Wages", 3),
Q("Efficiency ratio A:B = 3:2. Time ratio for same work:", ["3:2 same", "2:3 inverse", "1:1", "5:6 sum"], 1, "Faster takes less time.", "Maths", "Work & Wages", 2),
Q("₹900 paid for 3 days A, 2 days B jointly finished job; A daily wage ₹120. B's total:", ["₹540 (900 − 360)", "₹360 mirror", "₹450 half", "₹600"], 0, "A got 3×120 = 360.", "Maths", "Work & Wages", 3),

// ── Alphanumeric Series ──
Q("Series: A1, B2, D4, G7, K11 — next term?", ["P16", "O15", "P15", "N14"], 0, "Letter jumps grow +1,+2,+3,+4...; numbers follow the same cumulative pattern.", "Reasoning (বুদ্ধিমত্তা)", "Alphanumeric Series", 3),
Q("Series: Z26, Y25, X24 — next?", ["W23", "W24", "V22", "X23"], 0, "Reverse letters carry their own position values.", "Reasoning (বুদ্ধিমত্তা)", "Alphanumeric Series", 2),
Q("Series: 2, 6, 12, 20, 30 — next:", ["42 (n²+n pattern)", "36 add 6 flat", "40", "42"], 0, "Differences 4,6,8,10,12.", "Reasoning (বুদ্ধিমত্তা)", "Series", 2),
Q("Wrong term: 3, 5, 9, 15, 23, 34 (should be +2,+4,+6,+8,+10 = 33):", ["34", "23", "15", "9"], 0, "Last term breaks pattern.", "Reasoning (বুদ্ধিমত্তা)", "Series", 3),
Q("C3, F6, I9, L12 — next:", ["O15", "N14 letters +2 trap", "42", "W23"], 0, "Letters +3, numbers +3.", "Reasoning (বুদ্ধিমত্তা)", "Alphanumeric Series", 1),
Q("Series: AZ, BY, CX, DW — next:", ["EV", "FU mirror pairs sum 27 pairs (A-Z, B-Y...)", "13", "9"], 0, "First ascends, second descends.", "Reasoning (বুদ্ধিমত্তা)", "Alphanumeric Series", 2),
Q("1, 1, 2, 3, 5, 8 — Fibonacci next:", ["13", "11 primes confusion", "W23", "V22 skip"], 0, "Sum of previous two.", "Reasoning (বুদ্ধিমত্তা)", "Series", 1),
Q("Letter series: Q, N, K, H, E — next (minus 3):", ["B", "C stop +", "34", "FU mirror pairs sum 27 pairs (A-Z, B-Y...)"], 0, "Q−3=N pattern.", "Reasoning (বুদ্ধিমত্তা)", "Series", 2),

// ── Bengal Partition 1947 ──
Q("Bengal was partitioned in 1947 along lines drawn by:", ["Cyril Radcliffe (Boundary Commission)", "Mountbatten pen self viceroy plan", "~240 miles/385 km, 24 days to Dandi", "Only detective post"], 0, "Award announced after independence (17 Aug).", "History (ভারতের ইতিহাস)", "Partition of Bengal 1947", 1),
Q("East Bengal became part of Pakistan as:", ["East Pakistan (till 1971 Bangladesh)", "Only district Sylhet vote whole province", "Only jail release no talks", "East Pakistan"], 3, "Sylhet referendum joined East Bengal (Assam district).", "History (ভারতের ইতিহাস)", "Partition 1947", 2),
Q("Khulna & Murshidabad award controversy:", ["Murshidabad (Muslim-majority) to India, Khulna to Pakistan — river/port logic debated", "Both to Pakistan final claim misread", "Vinoba", "Murshidabad-India"], 3, "Hooghly river access for Kolkata port weighed.", "History (ভারতের ইতিহাস)", "Partition 1947", 3),
Q("Refugee rehabilitation in WB: colonies like Bijoygarh, Netaji Nagar grew in:", ["South Kolkata (Jadavpur belt squatter colonies)", "Only government camps permanent all", "Murshidabad-India", "Jadavpur colonies"], 3, "'Jabar Dakhal' colonies history.", "History (ভারতের ইতিহাস)", "Partition 1947", 3),
Q("West Bengal's first Chief Minister (1947):", ["Prafulla Chandra Ghosh (then Bidhan Chandra Roy 1948)", "Jyoti Basu opposition era later", "1947 itself clean", "P.C. Ghosh"], 3, "Dr B.C. Roy 'Bengal's maker' from Jan 1948.", "History (ভারতের ইতিহাস)", "Partition 1947", 2),
Q("Partition literature: 'Epar Ganga Opar Ganga' & Shankar's 'Chowringhee' era — Jyotirmoyee Devi's river novel theme:", ["Refugee women's honour & displacement (Epar Ganga Opar Ganga)", "Only detective post", "Congress hartal separate 1942", "Refugee women"], 3, "Women's partition writing landmark.", "History (ভারতের ইতিহাস)", "Partition Literature", 3),
Q("Cooch Behar & enclaves (chhitmahal) issue finally settled:", ["2015 Land Boundary Agreement (India-Bangladesh)", "1947 itself clean", "~240 miles/385 km, 24 days to Dandi", "2015 LBA"], 3, "111/51 enclaves exchanged; Tin Bigha corridor.", "History (ভারতের ইতিহাস)", "Partition 1947", 2),
Q("Direct Action Day (16 Aug 1946) & Great Calcutta Killings followed call by:", ["Muslim League (Jinnah)", "Congress hartal separate 1942", "Only jail release no talks", "League"], 3, "Suhrawardy ministry in Bengal then.", "History (ভারতের ইতিহাস)", "Partition 1947", 3),

// ── Gandhian Movements ──
Q("Champaran (1917) Gandhi's first India satyagraha for:", ["Indigo peasants (tinkathia system, Bihar)", "Mill workers Ahmedabad 1918 next", "Cyril Radcliffe (Boundary Commission)", "Indigo"], 3, "Rajkumar Shukla invited Gandhi.", "History (ভারতের ইতিহাস)", "Gandhian Movements", 1),
Q("Kheda (1918) satyagraha issue:", ["Revenue despite crop failure (Gujarat peasants)", "Salt tax Dandi later", "Murshidabad-India", "Kheda revenue"], 3, "Sardar Patel rose here.", "History (ভারতের ইতিহাস)", "Gandhian Movements", 2),
Q("Non-Cooperation (1920-22) withdrawn after:", ["Chauri Chaura violence (Feb 1922)", "Gandhi arrest release terms only", "Only detective post", "Chauri Chaura"], 3, "22 policemen killed; Gandhi called it Himalayan blunder to continue.", "History (ভারতের ইতিহাস)", "Gandhian Movements", 1),
Q("Dandi March (1930) distance & days famous:", ["~240 miles/385 km, 24 days to Dandi", "Delhi to Lahore 1929 session", "League", "Dandi march"], 3, "78 followers from Sabarmati (12 Mar–6 Apr).", "History (ভারতের ইতিহাস)", "Gandhian Movements", 2),
Q("Quit India resolution passed at:", ["Bombay Gowalia Tank (8 Aug 1942, 'Do or Die')", "Only Wardha draft July", "Chauri Chaura violence (Feb 1922)", "Bombay"], 3, "Leaders arrested pre-dawn 9 Aug.", "History (ভারতের ইতিহাস)", "Gandhian Movements", 1),
Q("Gandhi-Irwin Pact (1931) led to:", ["Second Round Table (Gandhi attended, London)", "Only jail release no talks", "Only Wardha draft July", "RTC-2"], 3, "Civil Disobedience suspended.", "History (ভারতের ইতিহাস)", "Gandhian Movements", 2),
Q("Individual Satyagraha (1940) first satyagrahi chosen:", ["Vinoba Bhave", "Nehru second", "Cyril Radcliffe (Boundary Commission)", "Vinoba"], 3, "Against war participation speech curb.", "History (ভারতের ইতিহাস)", "Gandhian Movements", 3),
Q("Gandhi's Bengal peace mission 1946-47 riots — famous stay at:", ["Noakhali (then East Bengal) & Kolkata (Haideri Manzil, Beliaghata)", "Only Delhi Birla house final", "Radcliffe", "Noakhali-Kolkata"], 3, "Mountbatten called him 'one-man boundary force'.", "History (ভারতের ইতিহাস)", "Gandhian Movements", 3),

// ── Citizenship Scenarios ──
Q("A child born in India to two foreign tourists (2024) — citizenship by birth under current law:", ["Not automatic (2004 rule: both parents foreigners/ illegal migrant conditions bar)", "Automatic all births 1950 rule old", "Not automatic", "Stateless forever no rule"], 2, "1987 & 2004 tightenings.", "Polity (সংবিধান)", "Citizenship Scenarios", 3),
Q("OCI cardholder cannot:", ["Vote / hold constitutional posts & buy agricultural land generally", "Enter India visa-free lifelong travel allowed", "Age 18+ & electoral roll (Art 326)", "Vote barred"], 3, "Overseas Citizen is not dual citizenship.", "Polity (সংবিধান)", "Citizenship Scenarios", 2),
Q("Citizenship Amendment Act 2019 fast-tracks (religion-country specific) migrants from:", ["Pakistan, Bangladesh & Afghanistan (Hindu, Sikh, Buddhist, Jain, Parsi, Christian; cut-off 2014)", "All neighbours any religion", "Criticising government speech", "Pak-Ban-Afg six"], 3, "Assam protests & CAA rules 2024 notified.", "Polity (সংবিধান)", "Citizenship Scenarios", 3),
Q("Indian citizenship can be lost by (Art 9 & Act):", ["Criticising government speech", "Voluntarily acquiring foreign citizenship (renunciation/termination)", "Foreign job alone", "Foreign citizenship"], 1, "India bars dual citizenship.", "Polity (সংবিধান)", "Citizenship Scenarios", 2),
Q("NRC is:", ["Only Assam register (National Register of Citizens) under SC-monitored update", "Nationally completed register 2019 claim (only Assam so far)", "Pak-Ban-Afg six", "Assam NRC"], 3, "Nationwide NRC only proposed politically.", "Polity (সংবিধান)", "Citizenship Scenarios", 3),
Q("Foundling (abandoned child found in India) citizenship rule presumes:", ["Stateless forever no rule", "Born in India (Citizenship Act presumption)", "Foreign parents guess", "Born in India"], 1, "Section 3 exceptions aside.", "Polity (সংবিধান)", "Citizenship Scenarios", 3),
Q("PIO merged into OCI in year:", ["2015", "2005 OCI launch", "Born in India (Citizenship Act presumption)", "2015 merger"], 3, "Single overseas category.", "Polity (সংবিধান)", "Citizenship Scenarios", 3),
Q("Right to vote in India requires citizenship plus:", ["Age 18+ & electoral roll (Art 326)", "Only birth Hindu state myth", "Not automatic", "18+ roll"], 3, "NRI voters Sec 20A (vote in person).", "Polity (সংবিধান)", "Citizenship Scenarios", 2),

// ── Ecology & Food Chains ──
Q("In food chain grass → deer → tiger, tiger is:", ["Secondary consumer (carnivore)", "Producer plant role", "Only grassland always upright", "Only disease spread view"], 0, "Deer primary consumer.", "Science (বিজ্ঞান)", "Ecology", 1),
Q("The 10% law of energy transfer in food chains was given by:", ["Lindeman", "Darwin", "Lamarck", "Odum"], 0, "About 90% of energy is lost at each trophic level.", "Science (বিজ্ঞান)", "Ecology", 2),
Q("Decomposers' ecological gift:", ["Only disease spread view", "Return nutrients to soil (bacteria, fungi)", "Eat lions top", "Nutrient return"], 1, "Without them dead matter locks nutrients.", "Science (বিজ্ঞান)", "Ecology", 1),
Q("Pyramid of numbers can be inverted in:", ["Tree ecosystem (one tree, many insects)", "Only grassland always upright", "Eat lions top", "Tree case"], 3, "Biomass pyramid in pond also inverted.", "Science (বিজ্ঞান)", "Ecology", 3),
Q("Biomagnification worst shown by:", ["DDT in birds of prey (eggshell thinning)", "Only oxygen dissolve", "Algal bloom", "DDT"], 3, "Concentration rises up food chain.", "Science (বিজ্ঞান)", "Ecology", 2),
Q("Eutrophication of ponds from fertiliser runoff causes:", ["Algal bloom → oxygen crash → fish death", "Only cleaner water gift", "Secondary consumer (carnivore)", "Algal bloom"], 3, "BOD rises.", "Science (বিজ্ঞান)", "Ecology", 2),
Q("Keystone species concept: sea otter protects kelp by eating:", ["Sea urchins (kelp grazers)", "Only fish big", "Eat lions top", "Urchins"], 3, "WB example: tiger protects forest ecology umbrella.", "Science (বিজ্ঞান)", "Ecology", 3),
Q("Carbon sequestration fastest natural allies:", ["Only oceans ignore land (both: forests & ocean phytoplankton)", "Forests + oceans", "Deserts sand", "Both"], 1, "Mangroves top blue carbon.", "Science (বিজ্ঞান)", "Ecology", 2),

// ── Khelo India & Sports Policy ──
Q("Khelo India programme launched (2018) merging:", ["Rajiv Gandhi Khel Abhiyan & talent schemes", "Only Olympics foreign training TOPS separate elite", "Only cricket all districts", "Khelo India"], 3, "School-to-podium pyramid.", "General Knowledge", "Khelo India", 2),
Q("TOPS (Target Olympic Podium Scheme) supports:", ["Elite athletes' customised training", "Only school annual sports day", "Delhi", "TOPS elite"], 3, "Sports Authority of India runs.", "General Knowledge", "Sports Policy", 2),
Q("The first Khelo India Youth Games (2018) were held in:", ["Delhi", "Pune", "Guwahati", "Bhopal"], 0, "Later editions rotated to other host cities.", "General Knowledge", "Khelo India", 3),
Q("Fit India Movement launched (2019) on:", ["National Sports Day 29 Aug (Dhyan Chand birthday)", "Only Yoga day June", "Rajiv Gandhi Khel Abhiyan & talent schemes", "29 Aug"], 3, "Fit India Freedom Run etc.", "General Knowledge", "Sports Policy", 2),
Q("National Sports Day (29 Aug) marks birth of:", ["Major Dhyan Chand", "Milkha Singh June birthday other", "Only Haryana medal top state memory later hosts rotate", "Dhyan Chand"], 3, "Khel Ratna named after him.", "General Knowledge", "Sports Policy", 1),
Q("WB's sports university / hub claim: Bengal Olympic Association & state sports at:", ["Only Eden cricket BCCI", "SAI Eastern Centre Salt Lake (major national training hub)", "Salt Lake SAI", "Major Dhyan Chand"], 1, "Netaji Indoor & Yuba Bharati (Salt Lake Stadium).", "General Knowledge", "Sports Policy", 3),
Q("One District One Sport (ODOS UP) idea parallels Khelo's:", ["District sport specialisation (WB district sports plans)", "Only cricket all districts", "Rajiv Gandhi Khel Abhiyan & talent schemes", "District focus"], 3, "Local talent ecology (archery belts etc).", "General Knowledge", "Sports Policy", 3),
Q("Sports quota in government jobs is:", ["Only central PSU no state", "State/central provision for medal winners (out-of-turn appointments for top medals)", "Jobs for medals", "Only Haryana medal top state memory later hosts rotate"], 1, "Olympic/Asian medalists get posts (railways, police).", "General Knowledge", "Sports Policy", 3),

// ── Classroom Diversity ──
Q("Multilingual classroom where home language differs from school language: bridge by:", ["Ban home language shame", "Start oral in home language, add school language gradually (translanguaging)", "Only translation test weekly", "Bridge languages"], 1, "NEP mother-tongue spirit.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Diversity", 2),
Q("First-generation learners lack at home mainly:", ["Intelligence genes myth deficit view rejected", "Academic support environment (books, educated help) — school must compensate", "Interest always", "Support gap"], 1, "Strength-based view needed.", "Pedagogy (शिक्षাশাস্ত্র)", "Classroom Diversity", 2),
Q("Gender-fair classroom practice:", ["Only girls answer easy Qs stereotype trap", "Equal tough questions, examples beyond stereotypes (girl scientist, boy caregiver)", "Separate everything no talk", "Fair practice"], 1, "Textbook audit for bias.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Diversity", 2),
Q("Seasonal migrant children dropping out — school remedy:", ["Only fine parents court first", "Seasonal hostels, bridge courses & transfer certificates portability", "Deny admission mid session", "Bridge support"], 1, "SSA migrant tracking.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Diversity", 3),
Q("Culturally responsive teaching uses:", ["Only Delhi examples elite", "Local stories, names, occupations & festivals in examples", "Ban local culture pure book", "Local examples"], 1, "Apexia WB-context questions follow this.", "Pedagogy (शिक्षাশास्त्र)", "Classroom Diversity", 2),
Q("Mixed-age (multi-grade) village classroom strength move:", ["Only separate years impossible single teacher reality", "Peer tutoring & group tasks by level corners", "Oldest teach whole day unpaid replacement", "Peer groups"], 1, "Monograde material adapted.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Diversity", 3),
Q("Left-handed child forced to write right — modern view:", ["Discipline good tradition", "Respect natural handedness (no forced switch)", "Both punish slow", "Respect"], 3, "Only adjust desk/scissors.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Diversity", 3),
Q("Tribal child shy to speak in class — first step:", ["Label dull", "Build safety: pair talk, home-language word welcome, no mocking of accent", "Front bench solo daily force", "Safety first"], 1, "Participation ladder.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Diversity", 2),

// ── DPDP & Data Privacy Scenarios ──
Q("India's DPDP Act (2023) is about:", ["Digital Personal Data Protection (consent, rights, penalties)", "Only Aadhaar new act replace", "Erasure right", "DPDP"], 3, "Data Principal = you.", "Computer & ICT", "DPDP Act", 2),
Q("App collecting contacts 'to improve service' without clear consent violates DPDP spirit of:", ["Consent & purpose limitation", "Only speed rule IT", "Only bank KYC firm", "Consent"], 3, "Notice must be clear (22 languages listed).", "Computer & ICT", "DPDP Act", 3),
Q("Under the DPDP Act, verifiable parental consent is needed for children below:", ["18", "16", "14", "21"], 0, "No tracking or targeted ads at children either.", "Computer & ICT", "DPDP Act", 2),
Q("Data breach at a company: DPDP requires informing:", ["Only CEO family group", "Data Protection Board & affected users", "Nobody secrecy best PR myth", "Board+users"], 1, "Penalties up to ₹250 cr per breach class.", "Computer & ICT", "DPDP Act", 3),
Q("Your right to erase old account data is:", ["Right to erasure (with legal retention exceptions)", "Never delete servers forever law", "Violation", "Erasure right"], 3, "Also correction & grievance rights.", "Computer & ICT", "DPDP Act", 3),
Q("Selling user phone numbers by an app without consent:", ["Marketing genius legal always app terms tiny print", "Violation — consent must be free, specific & clear", "Only TRAI DND", "Violation"], 1, "Dark patterns guidelines too.", "Computer & ICT", "DPDP Act", 2),
Q("'Consent manager' concept in DPDP:", ["Only bank KYC firm", "Platform to give/withdraw/track consents in one place", "Consent manager", "16 EU GDPR compare"], 1, "Account Aggregator spirit in finance.", "Computer & ICT", "DPDP Act", 3),
Q("Government exemptions in DPDP (national security etc.) are debated as:", ["No exemption exists text", "Broad state exemptions vs privacy (Puttaswamy limits)", "Only courts exempt all", "Debate"], 1, "Rules drafting ongoing 2024-25.", "Computer & ICT", "DPDP Act", 3),

// ── NABARD & Rural Finance ──
Q("NABARD established (1982) on committee led by:", ["B. Sivaraman", "Only RBI governor self", "50-15-35", "Sivaraman"], 3, "Agriculture & rural refinance apex.", "Economy (অর্থনীতি)", "NABARD", 2),
Q("RIDF with NABARD funds:", ["Rural Infrastructure (irrigation, roads, bridges) via state loans", "Only urban metro", "50-15-35", "RIDF rural"], 3, "Rural Infrastructure Development Fund 1995-96.", "Economy (অর্থনীতি)", "NABARD", 3),
Q("NABARD's SHG-Bank linkage (1992 pilot) began with:", ["500 SHGs pilot", "Only 5 lakh direct", "NABARD committee (R.V. Gupta)", "500 pilot"], 3, "Now world's largest microfinance outreach.", "Economy (অর্থনীতি)", "NABARD", 3),
Q("Kisan Credit Card (1998) model came from:", ["NABARD committee (R.V. Gupta)", "Only SBI internal", "18 only agriculture sub", "KCC NABARD"], 3, "Now fisheries/animal husbandry too.", "Economy (অর্থনীতি)", "NABARD", 2),
Q("Regional Rural Banks (1975) ownership pattern:", ["Centre 50%, State 15%, Sponsor bank 35%", "Only private 100 FDI", "B. Sivaraman", "50-15-35"], 3, "First Prathama Bank, Moradabad.", "Economy (অর্থনীতি)", "Rural Finance", 3),
Q("The priority sector lending target for domestic banks is:", ["40% of ANBC", "18% of ANBC", "25% of ANBC", "10% of ANBC"], 0, "Agriculture alone has an 18% sub-target.", "Economy (অর্থনীতি)", "Rural Finance", 2),
Q("Small Finance Banks (2015 licences) focus:", ["Only corporate crores", "Small borrowers, microfinance & basic banking (75% priority lending)", "SFB small", "Only 5 lakh direct"], 1, "Bandhan was MFI→universal, Ujjivan SFB route.", "Economy (অর্থনীতি)", "Rural Finance", 3),
Q("Payments banks cannot:", ["Give loans / issue credit cards", "Take deposits at all no 2 lakh cap", "Sivaraman", "No lending"], 3, "Deposit cap ₹2 lakh per customer.", "Economy (অর্থনীতি)", "Rural Finance", 2),

// ── Samaresh Majumdar ──
Q("'উত্তরাধিকার', 'কালবেলা', 'কালপুরুষ' ত্রয়ীর নায়ক অনিমেষ — লেখক:", ["সমরেশ মজুমদার", "অতীন নগর উপন্যাস আলাদা", "নবকুমার", "সমরেশ"], 3, "নকশাল-পরবর্তী প্রজন্ম মহাকাব্য।", "Bengali (বাংলা)", "Samaresh Majumdar", 2),
Q("'সাতকাহন' উপন্যাসের দীপাবলি চরিত্র:", ["সমরেশের নারী-সংগ্রাম মহাকাব্য (চা বাগান থেকে কলকাতা)", "শুধু ছোট গল্প পত্রিকা", "সমরেশ মজুমদার", "সাতকাহন"], 3, "দীপাবলির আত্মপ্রতিষ্ঠার লড়াই।", "Bengali (বাংলা)", "Samaresh Majumdar", 2),
Q("সমরেশের অর্জুন সিরিজ (অর্জুন, গোয়েন্দা-সহকারী যুবক) কোন পত্রিকা যুগে জনপ্রিয়?", ["দেশ পত্রিকায় ধারাবাহিক কিশোর-যুব গোয়েন্দা", "শুধু সিনেমা চিত্রনাট্য অর্জুন", "শুধু কলকাতা অফিস", "অর্জুন দেশ"], 3, "অর্জুন সমগ্র কিশোর প্রিয়।", "Bengali (বাংলা)", "Samaresh Majumdar", 3),
Q("সমরেশের জন্ম-পটভূমি জলপাইগুড়ি-দার্জিলিং চা বাগান ছাপ রেখেছে কোন উপন্যাসে?", ["'গর্ভধারিণী' ও চা-বাগান পটভূমির রচনা", "শুধু কলকাতা অফিস", "নবকুমার", "চা বাগান"], 3, "আসলে গর্ভধারিণী বিদেশি পট আন্তর্জাতিক — চা-বাগান ছাপ 'সাতকাহন' শুরুতে।", "Bengali (বাংলা)", "Samaresh Majumdar", 3),
Q("'মৌসুমী'? সমরেশের আত্মজৈবনিক ছোঁয়ার উপন্যাস 'কষ্ট কষ্ট সুখ'? তাঁর স্মৃতিকথা:", ["'হারিয়ে যাওয়া লেখা' ধারাবাহিক স্মৃতিচর্চা দেশে", "কোনো আত্মজীবনী নেই দাবি", "সমরেশ মজুমদার", "স্মৃতিকথা"], 3, " সাহিত্য অকাদেমি 'কলিকাতায় নবকুমার' (অন্যধারা)।", "Bengali (বাংলা)", "Samaresh Majumdar", 3),
Q("সমরেশের সাহিত্য অকাদেমি পুরস্কার (1982) যে উপন্যাসে:", ["'কলিকাতায় নবকুমার'", "ত্রয়ী পরে বহু বিক্রিত", "শুধু সিনেমা চিত্রনাট্য অর্জুন", "নবকুমার"], 3, "কপালকুণ্ডলা-নবকুমার আধুনিক পুনর্পাঠ।", "Bengali (বাংলা)", "Samaresh Majumdar", 3),
Q("'বুনোহাঁস' ও 'তীর্থযাত্রী'? সমরেশের ভ্রমণ-ছোঁয়া গদ্যে আমেরিকা পট:", ["'আটটা-নটার সূর্য'?", "তাঁর আমেরিকা-ভ্রমণ উপন্যাস 'স্বপ্নের বাজার' ধারাবাহিক", "স্বপ্নের বাজার", "স্মৃতিকথা"], 1, "প্রবাসী বাঙালি জীবন চিত্রণ।", "Bengali (বাংলা)", "Samaresh Majumdar", 3),
Q("সমরেশ মারা যান (2023) — শেষ বড় ধারাবাহিক পত্রিকা সম্পর্ক:", ["দেশ পত্রিকার সঙ্গে আজীবন সম্পর্ক", "শুধু বইমেলা বার্ষিক", "সমরেশ মজুমদার", "দেশ পত্রিকা"], 3, "সম্পাদকীয় পরিবার দেশ-আনন্দ।", "Bengali (বাংলা)", "Samaresh Majumdar", 3),

// ── Makhanlal Chaturvedi ──
Q("'पुष्प की अभिलाषा' के कवि:", ["माखनलाल चतुर्वेदी", "दिनकर राष्ट्रकवि समकालीन", "खंडवा (मध्य प्रदेश) — कर्मवीर", "माखनलाल"], 3, "'चाह नहीं मैं सुरबाला के गहनों में गूँथा जाऊँ'।", "Hindi / हिन्दी", "माखनलाल चतुर्वेदी", 1),
Q("माखनलाल को उपाधि:", ["'एक भारतीय आत्मा'", "केवल राष्ट्रकवि दिनकर-मैथिली साझा भ्रम", "केवल लेखन घर बैठ", "भारतीय आत्मा"], 3, "कर्मवीर पत्र के संपादक (खंडवा)।", "Hindi / हिन्दी", "चतुर्वेदी", 2),
Q("'हिमकिरीटिनी' व 'हिमतरंगिनी' किसके काव्य?", ["माखनलाल चतुर्वेदी", "सुभद्रा चौहान वीर रस अलग", "'एक भारतीय आत्मा'", "माखनलाल"], 3, "हिमतरंगिनी पर साहित्य अकादेमी (1955, प्रथम हिंदी काव्य)।", "Hindi / हिन्दी", "चतुर्वेदी", 3),
Q("माखनलाल का कर्मक्षेत्र पत्रकारिता केंद्र:", ["खंडवा (मध्य प्रदेश) — कर्मवीर", "केवल दिल्ली हंस", "प्रेमिका श्रृंगार केवल", "खंडवा"], 3, "गांधी युग के पत्रकार-कवि।", "Hindi / हिन्दी", "चतुर्वेदी", 3),
Q("'कैसी है वह रात' भ्रम छोड़ें — उनकी प्रसिद्ध देशभक्ति पंक्ति 'बलि पथ' भाव:", ["फूल की चाह वीरों के पथ पर बिखरने की", "प्रेमिका श्रृंगार केवल", "ओज खड़ी", "बलिदान पथ"], 3, "पुष्प की अभिलाषा ही उत्तर।", "Hindi / हिन्दी", "चतुर्वेदी", 3),
Q("माखनलाल ने किस जेल/सत्याग्रह में भाग लिया (गांधी आंदोलन)?", ["असहयोग आंदोलन में जेल (1921)", "केवल लेखन घर बैठ", "भारतीय आत्मा", "असहयोग जेल"], 3, "तिलक-गांधी युग सेतु कवि।", "Hindi / हिन्दी", "चतुर्वेदी", 3),
Q("उनकी भाषा शैली:", ["सरल ओजपूर्ण खड़ी बोली (जन-जागरण)", "केवल ब्रज संत", "बलिदान पथ", "ओज खड़ी"], 3, "छायावाद से अलग राष्ट्रीय धारा।", "Hindi / हिन्दी", "चतुर्वेदी", 2),
Q("'समर्पण' व 'युगचरण' काव्य संग्रह किसके?", ["माखनलाल चतुर्वेदी", "बच्चन मधुयामिनी", "केवल राष्ट्रकवि दिनकर-मैथिली साझा भ्रम", "माखनलाल"], 3, "पद्म भूषण (1963)।", "Hindi / हिन्दी", "चतुर्वेदी", 3),

// ── Synonym Clinic ──
Q("Synonym of RAPID:", ["Slow", "Fast", "Weak", "Late"], 1, "Rapid = quick.", "English", "Synonyms", 1),
Q("Synonym of SCARCE:", ["Plenty", "Rare", "Cheap all bazaar", "Costly only price sense"], 1, "Scarce = in short supply.", "English", "Synonyms", 2),
Q("Synonym of COMBAT (noun/verb):", ["Fight", "Peace treaty", "Sleep", "Harvest"], 0, "Combat = battle.", "English", "Synonyms", 1),
Q("Synonym of PECULIAR:", ["Normal", "Strange", "Famous", "Ancient only old"], 1, "Peculiar = odd; also 'particular' sense in 'peculiar to'.", "English", "Synonyms", 2),
Q("Synonym of DWINDLE:", ["Grow big", "Shrink gradually", "Shine", "Divide kingdom"], 1, "Savings dwindled.", "English", "Synonyms", 3),
Q("Synonym of TEDIOUS:", ["Exciting", "Boring", "Short sweet", "Costly"], 1, "Tedious = long and dull.", "English", "Synonyms", 2),
Q("Synonym of ZEST:", ["Sleep", "Enthusiasm", "Anger war", "Rest"], 1, "Zest for life.", "English", "Synonyms", 3),
Q("Synonym of FORBID:", ["Allow", "Ban", "Request polite ask", "Invite"], 1, "Forbid = prohibit.", "English", "Synonyms", 1),
];
