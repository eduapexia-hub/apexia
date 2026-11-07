/* Apexia Learn System — STEP 3 seed. Same shape moves to Supabase + Admin later.
   All lessons are ORIGINAL Apexia writing. Facts are general syllabus knowledge;
   official exam facts remain source-verified separately. */

export type PracticeQ = { q: string; options: string[]; answer: number; why: string; trick?: string };
export type Lesson = {
  slug: string; title: string; free: boolean; mins: number;
  inShort: string; learn: { h: string; body: string; trick?: string; example?: string }[];
  practice: PracticeQ[];
};
export type Chapter = { slug: string; title: string; lessons: Lesson[] };
export type SubjectFull = { slug: string; name: string; icon: string; tagline: string; chapters: Chapter[] };

const soon = (title: string): Lesson => ({
  slug: "coming-soon", title, free: true, mins: 8,
  inShort: "This lesson is being written by the Apexia team in our step-by-step build. The complete lesson with examples and practice will appear here.",
  learn: [{ h: "What is coming", body: "A full simple-words lesson: In-Short summary, step-by-step learning, memory tricks, solved examples and 10 practice questions with explained answers — the Apexia standard for every lesson." }],
  practice: [],
});

export const subjectsFull: SubjectFull[] = [
  {
    slug: "mathematics", name: "Mathematics", icon: "🔢", tagline: "Numbers made friendly — one trick at a time",
    chapters: [
      { slug: "percentage", title: "Percentage", lessons: [{
        slug: "percentage-basics", title: "Percentage — From Zero to Hero", free: true, mins: 12,
        inShort: "Percentage simply means 'out of 100'. If you can divide anything into 100 equal parts, you already understand percentage. This one lesson will make all percentage questions easy.",
        learn: [
          { h: "1. What is Percentage?", body: "Percentage = a fraction with denominator 100. 25% means 25 out of 100, i.e. 25/100 = 1/4. To change any fraction into percentage, multiply by 100. To change percentage into a number, divide by 100. Example: 40% of 200 = (40/100) × 200 = 80.", example: "📌 Example: In a class of 50 students, 30 are girls. Girls = 30/50 × 100 = 60%." },
          { h: "2. The Golden Fraction Table (memorise this!)", body: "1/2=50%, 1/3=33.33%, 1/4=25%, 1/5=20%, 1/6=16.66%, 1/8=12.5%, 1/10=10%, 1/20=5%. Most exam questions are built on these 8 fractions. Learn them like your phone number.", trick: "💡 Trick: x% of y = y% of x. So 36% of 50 = 50% of 36 = 18. Choose whichever side is easier!" },
          { h: "3. Percentage Increase & Decrease", body: "Increase % = (Increase ÷ Original) × 100. Decrease % = (Decrease ÷ Original) × 100. Always divide by the ORIGINAL (starting) value — this is the number-1 mistake students make.", example: "📌 Example: Price rises from ₹80 to ₹100. Increase = 20. Increase% = 20/80 × 100 = 25% (not 20%!)." },
          { h: "4. Successive Percentage Change", body: "If a value changes by a% then b%, total change = a + b + (ab/100). For decrease, use negative sign. Two discounts of 20% and 10% = -20 -10 + (200/100) = -28%. So the real discount is 28%, not 30%.", trick: "💡 Trick: + then − of the SAME % is always a LOSS of (x²/100)%. Price +10% then −10% = 1% loss. Exam favourite!" },
        ],
        practice: [
          { q: "What is 25% of 640?", options: ["120", "140", "160", "180"], answer: 2, why: "25% = 1/4. 640 ÷ 4 = 160.", trick: "Use the fraction table: 25% = 1/4." },
          { q: "A number increases from 50 to 65. What is the percentage increase?", options: ["15%", "20%", "25%", "30%"], answer: 3, why: "Increase = 15. Divide by ORIGINAL 50: 15/50 × 100 = 30%.", trick: "Always divide by the starting number." },
          { q: "Two successive discounts of 10% and 10% equal a single discount of:", options: ["20%", "19%", "18%", "21%"], answer: 1, why: "−10 −10 + (100/100) = −19%. So single discount = 19%." },
          { q: "If 40% of a number is 120, the number is:", options: ["240", "280", "300", "320"], answer: 2, why: "Number = 120 ÷ 40 × 100 = 300." },
          { q: "A price is increased by 20% then decreased by 20%. Final result?", options: ["No change", "4% loss", "4% gain", "2% loss"], answer: 1, why: "Successive: +20 −20 − (400/100) = −4%. A 4% loss — always a loss in +x/−x case." },
          { q: "75% written as a fraction in simplest form is:", options: ["3/4", "7/5", "5/7", "4/3"], answer: 0, why: "75/100 = 3/4 after dividing by 25." },
          { q: "In an exam, 60% of 750 candidates passed. How many failed?", options: ["300", "350", "450", "250"], answer: 0, why: "Passed = 60% of 750 = 450. Failed = 750 − 450 = 300.", trick: "Failed = 40% of 750 = 300 directly." },
          { q: "What percent of 2 hours is 30 minutes?", options: ["15%", "20%", "25%", "30%"], answer: 2, why: "2 hours = 120 minutes. 30/120 × 100 = 25%. Same units first!" },
          { q: "If A's salary is 25% more than B's, B's salary is what % less than A's?", options: ["25%", "20%", "30%", "15%"], answer: 1, why: "Let B = 100, A = 125. B is less by 25, on A's 125: 25/125 × 100 = 20%." },
          { q: "A student scores 360 out of 500. His percentage is:", options: ["68%", "70%", "72%", "75%"], answer: 2, why: "360/500 × 100 = 72%." },
        ],
      }]},
      { slug: "ratio-proportion", title: "Ratio & Proportion", lessons: [soon("Ratio — Sharing Made Easy")] },
      { slug: "profit-loss", title: "Profit & Loss", lessons: [soon("Profit & Loss — Shopkeeper's Maths")] },
      { slug: "time-work", title: "Time & Work", lessons: [soon("Time & Work — Together We Finish Faster")] },
    ],
  },
  {
    slug: "reasoning", name: "Reasoning", icon: "🧩", tagline: "Puzzles that become marks, step by step",
    chapters: [
      { slug: "number-series", title: "Number Series", lessons: [{
        slug: "number-series-basics", title: "Number Series — Crack the Pattern", free: true, mins: 10,
        inShort: "A number series is just a hidden rule. First check differences, then multiplication, then squares/cubes. 90% of exam series use only these three ideas.",
        learn: [
          { h: "1. Step One — See the Difference", body: "Subtract each pair: 2, 5, 8, 11, ? Differences are 3, 3, 3 — so next is 11+3 = 14. If differences themselves grow in a pattern (2, 4, 6, 8…), follow that second pattern.", example: "📌 3, 7, 13, 21, ? Differences: 4, 6, 8 → next difference 10 → 31." },
          { h: "2. Step Two — Multiplication Pattern", body: "If numbers grow fast, think ×. 3, 6, 12, 24 → ×2 each time. Mixed patterns like ×2+1 are very common: 2, 5, 11, 23 (×2+1) → next 47.", trick: "💡 Trick: Growth slow = add. Growth fast = multiply. Numbers exploding = squares/cubes. Decide in 3 seconds!" },
          { h: "3. Step Three — Squares & Cubes", body: "Memorise squares to 20 (1,4,9…400) and cubes to 10 (1,8,27…1000). Series often hide ±1: 2, 10, 30, 68 = 1³+1, 2³+2… watch carefully: 1+1=2, 8+2=10, 27+3=30, 64+4=68.", example: "📌 0, 3, 8, 15, 24 → these are 1²−1, 2²−1, 3²−1, 4²−1, 5²−1 → next 6²−1 = 35." },
        ],
        practice: [
          { q: "2, 6, 12, 20, 30, ?", options: ["36", "40", "42", "44"], answer: 2, why: "Differences: 4, 6, 8, 10 → next 12. 30+12 = 42." },
          { q: "5, 10, 20, 40, ?", options: ["60", "70", "80", "100"], answer: 2, why: "×2 pattern. 40 × 2 = 80." },
          { q: "1, 4, 9, 16, 25, ?", options: ["30", "36", "49", "32"], answer: 1, why: "Squares 1²,2²,3²,4²,5² → 6² = 36." },
          { q: "3, 7, 13, 21, 31, ?", options: ["38", "41", "43", "45"], answer: 2, why: "Differences 4,6,8,10 → next 12. 31+12 = 43." },
          { q: "2, 3, 5, 8, 13, ?", options: ["18", "20", "21", "24"], answer: 2, why: "Each number = sum of previous two (Fibonacci style): 8+13 = 21." },
          { q: "100, 90, 81, 73, 66, ?", options: ["60", "58", "62", "55"], answer: 0, why: "Differences −10, −9, −8, −7 → next −6. 66−6 = 60." },
          { q: "4, 9, 19, 39, ?", options: ["59", "69", "79", "89"], answer: 2, why: "×2+1 pattern: 4×2+1=9, 9×2+1=19, 19×2+1=39, 39×2+1=79." },
          { q: "7, 14, 28, 56, ?", options: ["84", "96", "112", "120"], answer: 2, why: "×2 pattern. 56 × 2 = 112." },
          { q: "1, 8, 27, 64, ?", options: ["100", "125", "216", "81"], answer: 1, why: "Cubes 1³,2³,3³,4³ → 5³ = 125." },
          { q: "90, 80, 71, 63, 56, ?", options: ["50", "48", "52", "46"], answer: 0, why: "Differences −10, −9, −8, −7 → next −6. 56−6 = 50." },
        ],
      }]},
      { slug: "coding-decoding", title: "Coding-Decoding", lessons: [soon("Coding-Decoding — Secret Language, Simple Rules")] },
      { slug: "blood-relation", title: "Blood Relation", lessons: [soon("Blood Relation — Family Tree Method")] },
    ],
  },
  {
    slug: "gk-wb-special", name: "GK & WB Special", icon: "🌍", tagline: "West Bengal first — then India, then the world",
    chapters: [
      { slug: "wb-introduction", title: "Know Your West Bengal", lessons: [{
        slug: "wb-at-a-glance", title: "West Bengal at a Glance", free: true, mins: 10,
        inShort: "West Bengal — our home state. Its capital, districts, rivers, symbols and first facts appear in almost every WB exam. Learn this one page and you own easy marks.",
        learn: [
          { h: "1. The Basic Frame", body: "West Bengal lies in eastern India, capital Kolkata (also its largest city). It became a state on 26 January 1950 in its present republican form; the state was formed earlier at Independence in 1947 as the Indian part of Bengal. Official language: Bengali (Bangla). Neighbours: Assam, Bihar, Jharkhand, Odisha, Sikkim and countries Nepal, Bhutan, Bangladesh.", example: "📌 Memory hook: WB touches 5 Indian states + 3 countries. 'ABJOS + NBB'." },
          { h: "2. Districts & Divisions", body: "West Bengal has 23 districts, grouped into 5 divisions: Presidency, Burdwan, Jalpaiguri, Malda and Medinipur. Newest districts include Paschim Bardhaman, Jhargram, Kalimpong, Alipurduar and Purba Bardhaman (created in the 2014–2017 expansion from 19 to 23).", trick: "💡 Trick: Remember '23 districts, 5 divisions' as a pair — examiners love this pair together." },
          { h: "3. Rivers & Geography", body: "The Ganga enters WB and splits: Bhagirathi-Hooghly flows south past Kolkata; the Padma flows into Bangladesh. The Damodar is called the 'Sorrow of Bengal' (now tamed by DVC dams). The Sundarbans in the south is the world's largest mangrove forest and home of the Royal Bengal Tiger.", example: "📌 Darjeeling in the north gives WB its Himalayan face — Kanchenjunga is visible from its hills." },
          { h: "4. State Symbols (exam favourites)", body: "State animal: Fishing Cat (Mecho Biral). State bird: White-throated Kingfisher. State tree: Chatim (Devil's tree). State flower: Shefali (Night-flowering jasmine). These four are asked again and again in WB Police, Clerkship and TET exams.", trick: "💡 Trick: 'Cat catches fish, Kingfisher watches, under Chatim, Shefali blooms at night' — one story, 4 answers." },
        ],
        practice: [
          { q: "How many districts are there in West Bengal?", options: ["19", "20", "23", "25"], answer: 2, why: "West Bengal has 23 districts, grouped into 5 divisions." },
          { q: "The state animal of West Bengal is:", options: ["Royal Bengal Tiger", "Fishing Cat", "One-horned Rhino", "Elephant"], answer: 1, why: "Fishing Cat (Mecho Biral) is the state animal. The tiger is the national animal." },
          { q: "Which river is called the 'Sorrow of Bengal'?", options: ["Hooghly", "Teesta", "Damodar", "Subarnarekha"], answer: 2, why: "Damodar earned this name for its floods; now controlled by DVC dams." },
          { q: "The Sundarbans is famous as the world's largest:", options: ["Desert", "Mangrove forest", "Grassland", "Rainforest"], answer: 1, why: "Sundarbans = largest mangrove forest, home of the Royal Bengal Tiger." },
          { q: "State flower of West Bengal is:", options: ["Lotus", "Shefali", "Palash", "Marigold"], answer: 1, why: "Shefali (night-flowering jasmine) is the state flower." },
          { q: "Kolkata is situated on the bank of which river?", options: ["Padma", "Hooghly", "Teesta", "Mahananda"], answer: 1, why: "Kolkata stands on the eastern bank of the Hooghly (Bhagirathi-Hooghly)." },
          { q: "Which of these countries does NOT share a border with West Bengal?", options: ["Nepal", "Bhutan", "Myanmar", "Bangladesh"], answer: 2, why: "WB borders Nepal, Bhutan & Bangladesh — not Myanmar." },
          { q: "The state bird of West Bengal is:", options: ["Peacock", "White-throated Kingfisher", "Parrot", "Owl"], answer: 1, why: "White-throated Kingfisher is WB's state bird. Peacock is the national bird." },
          { q: "Kanchenjunga is best viewed from which WB hill town region?", options: ["Darjeeling", "Bankura", "Midnapore", "Malda"], answer: 0, why: "Darjeeling in north WB offers famous Kanchenjunga views." },
          { q: "DVC (Damodar Valley Corporation) was set up primarily to control:", options: ["Earthquakes", "Floods of Damodar", "Cyclones", "Drought in Kolkata"], answer: 1, why: "DVC dams were built to tame Damodar floods and generate power." },
        ],
      }]},
      { slug: "wb-history", title: "West Bengal History", lessons: [soon("From Palas to Modern Bengal — A Simple Timeline")] },
      { slug: "wb-geography", title: "West Bengal Geography", lessons: [soon("Rivers, Soils & Districts of Bengal")] },
    ],
  },
];

// Lightweight catalogue for remaining subjects (full chapters grow in Content steps)
const extra: [string, string, string, string, string[]][] = [
  ["english", "English", "🔤", "Grammar without fear", ["Grammar Basics", "Vocabulary", "Comprehension", "Writing Skills"]],
  ["bengali", "Bengali / বাংলা", "✍️", "বাংলা ব্যাকরণ সহজ ভাষায়", ["ব্যাকরণ", "সন্ধি ও সমাস", "কারক ও বিভক্তি", "সাহিত্য"]],
  ["history", "History", "🏺", "Stories that become answers", ["Ancient India", "Medieval India", "Modern India & Freedom Struggle", "Bengal History"]],
  ["geography", "Geography", "🗺️", "Maps made simple", ["Physical Geography", "Indian Geography", "WB Geography", "Rivers & Climate"]],
  ["polity", "Indian Polity", "🏛️", "Constitution in simple words", ["Constitution Basics", "Parliament & Government", "Rights & Duties", "Panchayati Raj"]],
  ["economy", "Indian Economy", "💰", "Money matters, simplified", ["Basics of Economy", "Banking & Money", "Budget & Taxes", "WB Economy"]],
  ["science", "General Science", "🔬", "Daily-life science", ["Physics in Daily Life", "Chemistry Basics", "Biology & Human Body", "Environment"]],
  ["computer", "Computer Basics", "💻", "Computers for govt exams", ["Computer Fundamentals", "Internet & Email", "MS Office Basics", "Cyber Safety"]],
  ["pedagogy", "Child Pedagogy (TET)", "👶", "For Primary & Upper Primary TET", ["Child Development", "Learning & Teaching", "Inclusive Education", "Assessment"]],
];
for (const [slug, name, icon, tagline, chs] of extra) {
  subjectsFull.push({ slug, name, icon, tagline, chapters: chs.map((c) => ({ slug: c.toLowerCase().replace(/[^a-z0-9]+/g, "-"), title: c, lessons: [soon(c + " — Full Lesson")] })) });
}

// ---- STEP 10 content injection: full original lessons for English, History, Polity ----
function inject(subjectSlug: string, chapterSlugPart: string, lesson: Lesson) {
  const s = subjectsFull.find((x) => x.slug === subjectSlug); if (!s) return;
  const c = s.chapters.find((x) => x.slug.includes(chapterSlugPart)) ?? s.chapters[0]; if (!c) return;
  c.lessons = [lesson, ...c.lessons.filter((l) => l.slug !== "coming-soon")];
}
inject("english", "grammar", {
  slug: "tenses-made-easy", title: "Tenses Made Easy — Present, Past, Future", free: true, mins: 12,
  inShort: "Tense only tells WHEN work happened: now (present), before (past), later (future). Learn the 'helping verb' signal and every tense question becomes a 5-second answer.",
  learn: [
    { h: "1. The 3 Big Families", body: "Present = habit/now (He plays. He is playing. He has played.). Past = finished time (He played yesterday.). Future = later (He will play tomorrow.). First find the time word — yesterday, daily, tomorrow — half the answer hides there.", example: "📌 'She goes to school daily' — daily = habit = Present Simple. 'She went yesterday' — Past Simple." },
    { h: "2. The Helping-Verb Signals (memorise!)", body: "is/am/are + verb-ing = happening now (continuous). has/have + verb-3rd-form = just completed link to present (perfect). will/shall + verb = future. did + verb-1st-form = past question/negative (Did he go? — never 'Did he went').", trick: "💡 Trick: After did/do/does, verb returns to base form. Does he plays ❌ → Does he play ✔. This single rule answers a huge share of Clerkship/SSC errors." },
    { h: "3. Since vs For (the examiner's favourite trap)", body: "Since + point of time (since Monday, since 2020, since morning). For + period of time (for 2 hours, for 5 years). Both pair with has/have been + verb-ing: She has been reading since morning / for 3 hours.", example: "📌 He has been ill ___ Sunday. Answer: since (Sunday is a point). He has been ill ___ 3 days. Answer: for (3 days is a period)." },
  ],
  practice: [
    { q: "She ___ to school every day.", options: ["go", "goes", "going", "gone"], answer: 1, why: "She (third-person singular) + daily habit = goes." },
    { q: "Did he ___ the letter?", options: ["wrote", "write", "written", "writes"], answer: 1, why: "After Did, verb is base form: write." },
    { q: "They ___ cricket now. Don't disturb them.", options: ["play", "plays", "are playing", "played"], answer: 2, why: "'Now' + action in progress = are playing (present continuous)." },
    { q: "He has been suffering from fever ___ Monday.", options: ["for", "since", "from", "by"], answer: 1, why: "Monday is a point of time → since." },
    { q: "We ___ in this town for ten years.", options: ["live", "are live", "have been living", "lives"], answer: 2, why: "Period 'for ten years' + continuing action = have been living." },
    { q: "The train ___ before we reached the station.", options: ["left", "has left", "had left", "leaves"], answer: 2, why: "Two past actions: the earlier one (train leaving) takes Past Perfect — had left." },
    { q: "Tomorrow, we ___ the results.", options: ["will declare", "declare yesterday", "had declared", "declares last week"], answer: 0, why: "Tomorrow = future → will + base verb." },
    { q: "Choose the correct sentence:", options: ["Does he plays football?", "Does he play football?", "Do he play football?", "Does he playing football?"], answer: 1, why: "Does + he + base verb (play). Does already carries the 's'." },
    { q: "I ___ my homework just now.", options: ["finish", "have finished", "finishes", "finishing yesterday"], answer: 1, why: "Just now + result present = have finished (present perfect)." },
    { q: "In 1947, India ___ independent.", options: ["becomes", "became", "has become", "is becoming"], answer: 1, why: "Finished past time (1947) = Past Simple: became." },
  ],
});
inject("history", "modern", {
  slug: "modern-india-timeline", title: "Modern India Timeline — 1757 to 1947", free: true, mins: 14,
  inShort: "Modern India is one story in 8 dates: 1757 Plassey → 1857 Revolt → 1885 Congress → 1905 Bengal Partition → 1919 Jallianwala → 1930 Dandi → 1942 Quit India → 1947 Freedom. Nail these in order and hundreds of MCQs fall.",
  learn: [
    { h: "1. How British Rule Began (1757–1857)", body: "Battle of Plassey (1757): Robert Clive defeated Nawab Siraj-ud-Daulah — political power in Bengal began changing hands. Battle of Buxar (1764) confirmed it. In 1857 came the First War of Independence (Sepoy Revolt), starting at Meerut; heroes include Mangal Pandey, Rani Lakshmibai, Tantia Tope. India then passed from Company to British Crown (1858).", example: "📌 Order trick: Plassey 57, Buxar 64, Revolt 57 — '57-64-57' sandwich of the 1700s/1800s." },
    { h: "2. Congress & Bengal Partition (1885–1911)", body: "Indian National Congress founded 1885 (A.O. Hume; first session Bombay, president W.C. Banerjee). In 1905 Lord Curzon partitioned Bengal — the Swadeshi Movement answered with boycott of foreign goods. Partition was annulled in 1911 and the capital shifted from Calcutta to Delhi.", trick: "💡 Trick: 1905 = Bengal cut, 1911 = Bengal rejoined + capital to Delhi. Examiners pair these two forever." },
    { h: "3. The Freedom Struggle Peaks (1919–1947)", body: "Jallianwala Bagh massacre 1919 (General Dyer, Amritsar). Non-Cooperation Movement 1920 (Gandhi) — withdrawn after Chauri Chaura (1922). Dandi March / Salt Satyagraha 1930. Quit India Movement 1942 ('Do or Die'). Independence + Partition: 15 August 1947; first PM Jawaharlal Nehru, first President (1950) Dr. Rajendra Prasad, first Governor-General of India Lord Mountbatten; C. Rajagopalachari was the first Indian Governor-General.", example: "📌 Date ladder: 19 (massacre) → 20 (non-cooperation) → 30 (Dandi) → 42 (quit) → 47 (free). Gaps: 1, 10, 12, 5." },
  ],
  practice: [
    { q: "The Battle of Plassey was fought in:", options: ["1757", "1764", "1772", "1782"], answer: 0, why: "Plassey 1757 — Clive defeated Siraj-ud-Daulah." },
    { q: "The Revolt of 1857 began at:", options: ["Delhi", "Meerut", "Kanpur", "Lucknow"], answer: 1, why: "The revolt sparked at Meerut on 10 May 1857." },
    { q: "The Indian National Congress was founded in:", options: ["1885", "1905", "1919", "1920"], answer: 0, why: "INC founded 1885; first session in Bombay under W.C. Banerjee." },
    { q: "Bengal was partitioned in 1905 by:", options: ["Lord Dalhousie", "Lord Curzon", "Lord Ripon", "Lord Mountbatten"], answer: 1, why: "Lord Curzon partitioned Bengal in 1905; annulled in 1911." },
    { q: "The Jallianwala Bagh massacre took place in:", options: ["1917", "1919", "1921", "1930"], answer: 1, why: "13 April 1919, Amritsar, under General Dyer." },
    { q: "The Dandi March (1930) protested against:", options: ["Land tax", "Salt tax", "Income tax", "Textile tax"], answer: 1, why: "Gandhi broke the salt law at Dandi — Salt Satyagraha 1930." },
    { q: "Quit India Movement was launched in:", options: ["1939", "1940", "1942", "1945"], answer: 2, why: "August 1942 — 'Do or Die'." },
    { q: "The capital of India shifted from Calcutta to Delhi in:", options: ["1905", "1911", "1919", "1947"], answer: 1, why: "Announced 1911 (Delhi Durbar), with Bengal partition annulment." },
    { q: "First President of independent India (from 1950):", options: ["S. Radhakrishnan", "Rajendra Prasad", "Zakir Husain", "V.V. Giri"], answer: 1, why: "Dr. Rajendra Prasad became first President on 26 Jan 1950." },
    { q: "Non-Cooperation Movement was withdrawn after:", options: ["Chauri Chaura incident", "Chauri Chaura incident", "Jallianwala Bagh", "Partition of Bengal"], answer: 0, why: "After the Chauri Chaura incident (1922), Gandhi withdrew the movement." },
  ],
});
inject("polity", "constitution", {
  slug: "constitution-basics", title: "Indian Constitution — The Basics Everyone Must Know", free: true, mins: 12,
  inShort: "The Constitution is India's rulebook: adopted 26 Nov 1949, started 26 Jan 1950. Chairman of the Drafting Committee: Dr. B.R. Ambedkar. Learn its skeleton — Parts, Articles count story, and your 6 Fundamental Rights.",
  learn: [
    { h: "1. Birth of the Constitution", body: "Constituent Assembly framed it (President: Dr. Rajendra Prasad; Drafting Committee Chairman: Dr. B.R. Ambedkar, called the Father of the Constitution). Adopted: 26 November 1949 (celebrated as Constitution Day). Enforced: 26 January 1950 (Republic Day). Originally: 395 Articles, 22 Parts, 8 Schedules. It is the world's longest written constitution.", example: "📌 Two dates pair: Adopted 26 Nov, Started 26 Jan — 'Nov adopts, Jan starts'." },
    { h: "2. The Preamble — India's Identity Card", body: "WE, THE PEOPLE OF INDIA… India is a SOVEREIGN, SOCIALIST, SECULAR, DEMOCRATIC REPUBLIC promising JUSTICE, LIBERTY, EQUALITY, FRATERNITY. (Socialist & Secular were added by the 42nd Amendment, 1976 — a very favourite MCQ.)", trick: "💡 Trick: 'S-S-S-D-R' — Sovereign Socialist Secular Democratic Republic, in Preamble order." },
    { h: "3. Your 6 Fundamental Rights (Part III, Articles 12–35)", body: "1) Equality (14–18) 2) Freedom (19–22) 3) Against Exploitation (23–24) 4) Religion (25–28) 5) Cultural & Educational (29–30) 6) Constitutional Remedies (32) — Dr. Ambedkar called Article 32 the 'heart and soul'. Originally 7 rights; Right to Property (31) was removed by the 44th Amendment (1978) and made a legal right (Article 300A).", example: "📌 Count check: 7 − 1 (property) = today's 6. Article 32 = courts can be approached directly via writs." },
    { h: "4. Duties & Directive Principles", body: "Fundamental Duties (Part IV-A, Article 51A): 10 added in 1976 (42nd Amendment), 11th added in 2002 (education of child 6–14). Directive Principles (Part IV, 36–51) guide governments (e.g., free legal aid, village panchayats) but cannot be enforced by courts — unlike Fundamental Rights.", trick: "💡 Trick: Rights = enforceable (court), Duties = our promise, Directives = government's homework." },
  ],
  practice: [
    { q: "The Indian Constitution came into force on:", options: ["26 Nov 1949", "26 Jan 1950", "15 Aug 1947", "26 Jan 1949"], answer: 1, why: "Adopted 26 Nov 1949, enforced 26 Jan 1950." },
    { q: "Chairman of the Drafting Committee was:", options: ["Jawaharlal Nehru", "Rajendra Prasad", "B. R. Ambedkar", "Sardar Patel"], answer: 2, why: "Dr. B.R. Ambedkar chaired the Drafting Committee." },
    { q: "Originally, the Constitution had how many Articles?", options: ["365", "395", "448", "250"], answer: 1, why: "Originally 395 Articles, 22 Parts, 8 Schedules." },
    { q: "Which words were added to the Preamble by the 42nd Amendment (1976)?", options: ["Sovereign & Democratic", "Socialist & Secular", "Justice & Liberty", "Equality & Fraternity"], answer: 1, why: "Socialist and Secular were inserted in 1976." },
    { q: "Fundamental Rights are in which Part?", options: ["Part II", "Part III", "Part IV", "Part IV-A"], answer: 1, why: "Part III, Articles 12–35." },
    { q: "Article 32 is called the 'heart and soul' of the Constitution by:", options: ["Gandhi", "Nehru", "Ambedkar", "Rajendra Prasad"], answer: 2, why: "Dr. Ambedkar called Article 32 (Constitutional Remedies) its heart and soul." },
    { q: "Right to Property was removed from Fundamental Rights by:", options: ["42nd Amendment", "44th Amendment", "52nd Amendment", "73rd Amendment"], answer: 1, why: "44th Amendment (1978) made it a legal right under Article 300A." },
    { q: "How many Fundamental Duties are there today?", options: ["10", "11", "12", "7"], answer: 1, why: "10 added in 1976 + 1 in 2002 = 11 duties." },
    { q: "Directive Principles of State Policy are:", options: ["Enforceable by courts", "Not enforceable by courts", "Same as Fundamental Rights", "Part of Preamble only"], answer: 1, why: "DPSPs (Part IV) guide the state but are non-justiciable." },
    { q: "Constitution Day is celebrated on:", options: ["26 November", "26 January", "15 August", "2 October"], answer: 0, why: "26 November — the day the Constitution was adopted in 1949." },
  ],
});

export const subjectBySlug = (s: string) => subjectsFull.find((x) => x.slug === s);
