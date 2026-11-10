/* Apexia Question Bank — STEP 7. Unified pool aggregated from lessons + mock tests.
   Every item is ORIGINAL Apexia writing with explanation. Real PYQ items join this pool
   only after official-paper verification, tagged sourceType:"PYQ" + exam + year + shift. */
import { subjectsFull } from "./lessons";
import { mockTests } from "./tests";
import { batchQuestions } from "./bankbatch";
import { batch2Questions } from "./bankbatch2";

export type BankQ = { q: string; options: string[]; answer: number; why: string; subject: string; topic: string; source: string; sourceType: "ORIGINAL" | "PYQ"; difficulty: 1 | 2 | 3; qBn?: string; optionsBn?: string[]; whyBn?: string; qHi?: string; optionsHi?: string[]; whyHi?: string };

export const questionBank: BankQ[] = [];
for (const s of subjectsFull) for (const c of s.chapters) for (const l of c.lessons)
  l.practice.forEach((p, i) => questionBank.push({ q: p.q, options: p.options, answer: p.answer, why: p.why + (p.trick ? " " + p.trick : ""), subject: s.name, topic: c.title, source: `Lesson: ${l.title}`, sourceType: "ORIGINAL", difficulty: (i % 3 + 1) as 1 | 2 | 3 }));
for (const t of mockTests) t.questions.forEach((p, i) => questionBank.push({ q: p.q, options: p.options, answer: p.answer, why: p.why, subject: p.subject, topic: p.topic, source: t.title, sourceType: "ORIGINAL", difficulty: (i % 3 + 1) as 1 | 2 | 3 }));
questionBank.push(...batchQuestions); // Step 18 scale-up batch (+135 across all 12 subjects)
questionBank.push(...batch2Questions); // Step 19 trilingual batch (+30 Hindi subject launch, +15 Bengali)
import { batch3Questions } from "./bankbatch3";
questionBank.push(...batch3Questions); // Step 20 batch 4 (+96 original explained questions, 12 subjects)
import { batch4Questions } from "./bankbatch4";
questionBank.push(...batch4Questions); // Step 21 batch 5 (+96 deeper exam-grade questions, 12 subjects)
import { batch5Questions } from "./bankbatch5";
questionBank.push(...batch5Questions); // Step 24 batch 6 (+104 questions, new topic areas)
import { batch6Questions } from "./bankbatch6";
questionBank.push(...batch6Questions); // Step 25 batch 7 (+104 questions, mensuration/algebra/policy depth)
import { batch7Questions } from "./bankbatch7";
questionBank.push(...batch7Questions); // Step 26 batch 8 (+104 questions, probability/emergency/learning-disabilities)
import { batch8Questions } from "./bankbatch8";
questionBank.push(...batch8Questions); // Step 29 batch 9 (+104 questions, oceanography/tax/UPSC-tenure depth)
import { batch9Questions } from "./bankbatch9";
questionBank.push(...batch9Questions); // Step 30 batch 10 (+104 questions — crosses 1,000-question milestone)
import { batch10Questions } from "./bankbatch10";
questionBank.push(...batch10Questions); // Step 33 batch 11 (+104 questions, amendments/hormones/NEP depth)
import { batch11Questions } from "./bankbatch11";
questionBank.push(...batch11Questions); // Step 36 batch 12 (+104 questions, monetary policy/nutrition/WB schemes)
import { batch12Questions } from "./bankbatch12";
questionBank.push(...batch12Questions); // Step 38 batch 13 (+104 questions, rivers-dams/cyber-safety/GDP-inflation)
import { batch13Questions } from "./bankbatch13";
questionBank.push(...batch13Questions); // Step 39 batch 14 (+104 questions, relative speed/soils/chemistry-basics)
import { batch14Questions } from "./bankbatch14";
questionBank.push(...batch14Questions); // Step 40 batch 15 (+104 questions, geometry/Panchayat/electricity/Bloom)
import { batch15Questions } from "./bankbatch15";
questionBank.push(...batch15Questions); // Step 41 batch 16 (+104 questions, mensuration/writs/ocean winds/light-sound)
import { batch16Questions } from "./bankbatch16";
questionBank.push(...batch16Questions); // Step 42 batch 17 (+104 questions, probability/ECI-UPSC/alloys/RTE-rights)
import { batch17Questions } from "./bankbatch17";
questionBank.push(...batch17Questions); // Step 43 batch 18 (+104 questions, numbers/Rights-depth/crops/acids-daily-life)
import { batch18Questions } from "./bankbatch18";
questionBank.push(...batch18Questions); // Step 44 batch 19 (+104 questions, unitary method/President/passes/diseases)
import { batch19Questions } from "./bankbatch19";
questionBank.push(...batch19Questions); // Step 45 batch 20 (+104 questions, fractions/106th-amendment/lakes/genetics)
import { batch20Questions } from "./bankbatch20";
questionBank.push(...batch20Questions); // Step 46 batch 21 (+104 questions, trains-boats/Zero-Hour/monsoon-mechanics/fiscal)
import { batch21Questions } from "./bankbatch21";
questionBank.push(...batch21Questions); // Step 47 batch 22 (+104 questions, equations-ages/judicial-review/refraction/industries)
import { batch22Questions } from "./bankbatch22";
questionBank.push(...batch22Questions); // Step 48 batch 23 (+104 questions, percentage/state-legislature/coasts/sound/digital-India)
import { batch23Questions } from "./bankbatch23";
questionBank.push(...batch23Questions); // Step 49 batch 24 (+104 questions, DI mastery/Constituent-Assembly/plants/e-governance-safety)
import { batch24Questions } from "./bankbatch24";
questionBank.push(...batch24Questions); // Step 51 batch 25 (+104 questions, coordinate geometry/Panchayat officials/monsoon-failures/film-culture)
import { batch25Questions } from "./bankbatch25";
questionBank.push(...batch25Questions); // Step 52 batch 26 (+104 questions, mensuration-revision/Preamble-basic-structure/guidance/Five-Year-Plans)
import { batch26Questions } from "./bankbatch26";
questionBank.push(...batch26Questions); // Step 53 batch 27 (+104 questions, algebra/1857/Fundamental-Rights/everyday-chemistry/banking-RBI)
import { batch27Questions } from "./bankbatch27";
questionBank.push(...batch27Questions); // Step 54 batch 28 (+104 questions, ratio-proportion/Gandhian-movements/Parliament/learning-theories/Bankim Chandra-Tulsidas)
import { batch28Questions } from "./bankbatch28";
questionBank.push(...batch28Questions); // Step 55 batch 29 (+104 questions, time-speed-distance finale/judiciary/WB-wildlife/Bengal-Nawabs/inclusive-education/Rabindranath-Kabir)
import { batch29Questions } from "./bankbatch29";
questionBank.push(...batch29Questions); // Step 56 batch 30 (+104 questions, interest/Kolkata-heritage/Bengal-revolutionaries/state-govt/Census-2011/Vidyasagar-Premchand)
import { batch30Questions } from "./bankbatch30";
questionBank.push(...batch30Questions); // Step 57 batch 31 (+104 questions, profit-loss finale/Panchayat-depth/ancient-Bengal/ecology/Chhayavad-Sarat Chandra)
import { batch31Questions } from "./bankbatch31";
questionBank.push(...batch31Questions); // Step 58 batch 32 (+104 questions, averages/ECI-elections/Mughals/inflation/Nazrul-Bhartendu)
import { batch32Questions } from "./bankbatch32";
questionBank.push(...batch32Questions); // Step 59 batch 33 (+104 questions, dice-cubes/DPSP-Duties/teaching-methods/welfare-schemes/Bibhutibhushan-Ritikal)
import { batch33Questions } from "./bankbatch33";
questionBank.push(...batch33Questions); // Step 60 batch 34 (+104 questions, number-system/narration/Sultanate-Bengal/constitutional-bodies/Jibanananda-Nayi Kavita)
import { batch34Questions } from "./bankbatch34";
questionBank.push(...batch34Questions); // Step 61 batch 35 (+104 questions, geometry-theorems/Swadeshi-1905/parliamentary-committees/oceanography/Mahasweta-Mohan Rakesh)
import { batch35Questions } from "./bankbatch35";
questionBank.push(...batch35Questions); // Step 62 batch 36 (+104 questions, trigonometry/Constitution-sources/weather-instruments/GI-crafts/Renu-modern novel)
import { batch36Questions } from "./bankbatch36";
questionBank.push(...batch36Questions); // Step 63 batch 37 (+104 questions, DI-advanced/INA-trials/tribunals/biodiversity/forex/Hindi criticism)
import { batch37Questions } from "./bankbatch37";
questionBank.push(...batch37Questions); // Step 64 batch 38 (+104 questions, time-work/landmark-amendments/peninsular-rivers/NCF-curriculum/Tagore stories-Nayi Kahani)
import { batch38Questions } from "./bankbatch38";
questionBank.push(...batch38Questions); // Step 65 batch 39 (+104 questions, partnership/Marathas-Shivaji/emergency/GST-depth/Bengal cinema-folk)
import { batch39Questions } from "./bankbatch39";
questionBank.push(...batch39Questions); // Step 66 batch 40 (+104 questions, circles/Bengal scientists/schedules/Centre-State/Feluda-Byomkesh)
import { batch40Questions } from "./bankbatch40";
questionBank.push(...batch40Questions); // Step 67 batch 41 (+104 questions, statistics-data sufficiency/princely integration/disaster mgmt/Bengali theatre-Kavya Shastra)
import { batch41Questions } from "./bankbatch41";
questionBank.push(...batch41Questions); // Step 68 batch 42 (+104 questions, percentage-applications/Gupta Age/President/WB bridges-metro/Hindi women novelists)
import { batch42Questions } from "./bankbatch42";
questionBank.push(...batch42Questions); // Step 69 batch 43 (+104 questions, probability-advanced/landmark SC cases/WB divisions/cybercrime-1930/national income)
import { batch43Questions } from "./bankbatch43";
questionBank.push(...batch43Questions); // Step 70 batch 44 (+104 questions, 3D solids/Bhakti-Sufi/state judiciary/programming basics/Sukanta-Hindi journalism)
import { batch44Questions } from "./bankbatch44";
questionBank.push(...batch44Questions); // Step 71 batch 45 (+104 questions, BODMAS/Titumir-Faraizi/Article 368/GI-Bengal/Five-Year Plans table/Dalit writing)
import { batch45Questions } from "./bankbatch45";
questionBank.push(...batch45Questions); // Step 72 batch 46 (+104 questions, trains advanced/reported speech/WB dams/Mughal admin/Piaget-Vygotsky/RBI/Madhusudan-Premchand)
import { batch46Questions } from "./bankbatch46";
questionBank.push(...batch46Questions); // Step 73 batch 47 (+104 questions, discount series/voice/Kolkata heritage/committees/photosynthesis/awards/Bankim-Chhayavad)
import { batch47Questions } from "./bankbatch47";
questionBank.push(...batch47Questions); // Step 74 batch 48 (+104 questions, ratio advanced/preposition pairs/WB sanctuaries/Indus/ECI/circuits/learning theories/Sarat Chandra-Bhakti poets)
import { batch48Questions } from "./bankbatch48";
questionBank.push(...batch48Questions); // Step 75 batch 49 (+104 questions, interest advanced/Bengal food culture/British Acts/Panchayat deep/sound/UN/RTE/MSP/Jibanananda-Gupt)
import { batch49Questions } from "./bankbatch49";
questionBank.push(...batch49Questions); // Step 76 batch 50 (+104 questions, averages advanced/clocks/WB fairs/1857 deep/SC collegium/human eye/Maslow-Gardner/AI basics/Tarashankar-Nagarjun)
import { batch50Questions } from "./bankbatch50";
questionBank.push(...batch50Questions); // Step 77 batch 51 (+104 questions, 2D mensuration/dice-cubes/WB tea-jute/Harsha-Palas/Governor/reactions/Maslow/OS/GST/Manik-Sandhi-Samas)
import { batch51Questions } from "./bankbatch51";
questionBank.push(...batch51Questions); // Step 78 batch 52 (+104 questions, HCF-LCM advanced/WB institutions/Vijayanagara/Article 19/periodic table/Indian cinema/networks/BoP/Ashapurna-Upasarg)
import { batch52Questions } from "./bankbatch52";
questionBank.push(...batch52Questions); // Step 79 batch 53 (+104 questions, trigonometry/assumptions/Bengal Renaissance/revolutionary Bengal/CAG-AG/ecology/lesson plans/Digital India/NITI/Mahasweta-Veergatha)
import { batch53Questions } from "./bankbatch53";
questionBank.push(...batch53Questions); // Step 80 batch 54 (+104 questions, data interpretation/paper folding/district formation/Mauryan admin/Article 14/nutrition/Bruner/IT Act/Jan Dhan/Bibhutibhushan/Hindi language)
import { batch54Questions } from "./bankbatch54";
questionBank.push(...batch54Questions); // Step 81 batch 55 (+104 questions, triangles/figure counting/WB folk dances/Cholas/judicial review/pressure-fluids/learning disabilities/app privacy/SHG/Sunil/Hindi boliyan)
import { batch55Questions } from "./bankbatch55";
questionBank.push(...batch55Questions); // Step 82 batch 56 (+104 questions, permutations/mirror-water/WB crafts/Mughal architecture/federal features/UDL/blockchain/UPI economics/Samaresh/prayojanmulak Hindi/Indian rivers)
import { batch56Questions } from "./bankbatch56";
questionBank.push(...batch56Questions); // Step 83 batch 57 (+104 questions, statistics/para jumbles/Kolkata transport/INA & Bose/anti-defection/vaccines/climate COPs/teacher ethics/open source/Bengal economy/Shankar/Karak)
import { batch57Questions } from "./bankbatch57";
questionBank.push(...batch57Questions); // Step 84 batch 58 (+104 questions, time-work advanced/modals/WB sports icons/Ashoka edicts/Rajya Sabha 249-312/bonding/firsts in India/test blueprint/Gitanjali/Tulsidas)
import { batch58Questions } from "./bankbatch58";
questionBank.push(...batch58Questions); // Step 85 batch 59 (+104 questions, partnership-ages/input-output/articles/WB schemes Lakshmir-Sabooj/Rajya Sabha/Nalanda-Gupta science/5E/data units/Nazrul-Mahadevi)
import { batch59Questions } from "./bankbatch59";
questionBank.push(...batch59Questions); // Step 86 batch 60 (+104 questions, circle theorems/syllogism only-few/Bengal press history/Ashtapradhan/landmark amendments/metals/guidance/AI classroom/MGNREGA/Sukumar Ray-Bachchan)
import { batch60Questions } from "./bankbatch60";
questionBank.push(...batch60Questions); // Step 87 batch 61 (+104 questions, EMI consumer maths/floor puzzles/reading comprehension/Darjeeling hills/Home Rule/scenario polity/waste/UNESCO India/Amul cooperatives/Leela Majumdar/Nai Kavita)
import { batch61Questions } from "./bankbatch61";
questionBank.push(...batch61Questions); // Step 88 batch 62 (+104 questions, quadratics/statement-arguments/WB Census 2011/Chaitanya Bhakti/DPSP scenarios/solar system/formative tricks/spreadsheet functions/labour codes/Tagore novels)
import { batch62Questions } from "./bankbatch62";
questionBank.push(...batch62Questions); // Step 89 batch 63 (+104 questions, linear equations/cause-effect/question tags/Bhawaiya-Bhatiali/drain of wealth/FR-DPSP cases/respiration/demography/self-peer assessment/Preamble/Mohan Rakesh)
import { batch63Questions } from "./bankbatch63";
questionBank.push(...batch63Questions); // Step 90 batch 64 (+104 questions, quadrilaterals/set word problems/homophones/WB tourism/Quit India Bengal-Matangini/privileges/household salts/inventors/Kolb/RRB banks/Bhishm Sahni)
import { batch64Questions } from "./bankbatch64";
questionBank.push(...batch64Questions); // Step 91 batch 65 (+104 questions, combined DI/must-be-true fallacies/integrated grammar/Bengal communities/Partition-Radcliffe-Sylhet/women reservation scenarios/first aid/Bengal laureates/POCSO duties/IoT/Feluda-Shonku/Kabir dohas)
import { batch65Questions } from "./bankbatch65";
questionBank.push(...batch65Questions); // Step 92 batch 66 (+104 questions, election percentages/letter-shift codes/irregular verbs/WB universities/temple architecture/Finance Commission/carbon fuels/flagship schemes/slow learners/CRAAP evaluation/stock basics/Rabindra Sangeet paryay/Hindi muhavare)
import { batch66Questions } from "./bankbatch66";
questionBank.push(...batch66Questions); // Step 93 batch 67 (+104 questions, trains advanced/coded relations/determiners/Kolkata culture/Indian painting/budget process/lifestyle diseases/classical dances/gifted learners/file compression/insurance/Abanindranath/Renu)
import { batch67Questions } from "./bankbatch67";
questionBank.push(...batch67Questions); // Step 94 batch 68 (+104 questions, alligation/circular seating/relative clauses/Bengal cinema/colonial education/MCC scenarios/AQI/harvest festivals/ABCD objectives/phishing/sericulture/Kiriti/Dinkar)
import { batch68Questions } from "./bankbatch68";
questionBank.push(...batch68Questions); // Step 95 batch 69 (+104 questions, digit numbers/ordering/phrasal verbs/Sundarbans/Swadeshi Bengal/writ scenarios/light-sound apps/world blocs/homework/UPI fraud/GST practice/Sharadindu historical/ras theory)
import { batch69Questions } from "./bankbatch69";
questionBank.push(...batch69Questions); // Step 96 batch 70 (+104 questions, compound interest/ranking/synonyms/Bengal rivers/Gupta age/Panchayat scenarios/cell organelles/women freedom fighters/NEP classroom/cloud storage/employment schemes/Sarat Chandra/Premchand)
import { batch70Questions } from "./bankbatch70";
questionBank.push(...batch70Questions); // Step 97 batch 71 (+104 questions, boats-streams/dictionary order/antonyms/Kolkata transport/Delhi Sultanate/Fundamental Duties scenarios/household electricity/Indian space/assessment accommodations/password managers/RBI scenarios/Bankim/Jaishankar Prasad)
import { batch71Questions } from "./bankbatch71";
questionBank.push(...batch71Questions); // Step 98 batch 72 (+104 questions, pipes-cisterns/number codes/one-word substitution/WB sanctuaries/Mughal administration/Supreme Court scenarios/brain-senses/Asian Games/micro-teaching/e-commerce safety/inflation/Sukanta/Nirala)
import { batch72Questions } from "./bankbatch72";
questionBank.push(...batch72Questions); // Step 99 batch 73 (+104 questions, weighted averages/hybrid relations/spellings/Darjeeling culture/1857 in Bengal/EC scenarios/deficiency diseases/UN & India/feedback techniques/refund rights/Bengal cooperatives/Jibanananda/Agyeya)
import { batch73Questions } from "./bankbatch73";
questionBank.push(...batch73Questions); // Step 100 batch 74 (+104 questions, discount-profit combos/calendar/prepositions/WB festivals/Maratha history/Governor scenarios/acids-bases indicators/Indian awards/portfolio assessment/cyberbullying/bank accounts/Madhusudan/Chhayavad)
import { batch74Questions } from "./bankbatch74";
questionBank.push(...batch74Questions); // Step 101 batch 75 (+104 questions, simple interest advanced/linear seating/tense advanced/WB handloom/Vijayanagara/President scenarios/metals-nonmetals/Commonwealth Games/classroom questioning/mobile banking/GST rates/Muktibodh/Rahim)
import { batch75Questions } from "./bankbatch75";
questionBank.push(...batch75Questions); // Step 102 batch 76 (+104 questions, ratio advanced/symbol relations/idioms/WB Book Fair-Gangasagar/Pala-Sena/district judiciary/light refraction/Nobel Indians/rubric design/privacy settings/microfinance/Mahasweta Devi/Surdas)
import { batch76Questions } from "./bankbatch76";
questionBank.push(...batch76Questions); // Step 103 batch 77 (+104 questions, percentage-DI/direction advanced/cloze/WB tea industry/Bhakti movement/Emergency scenarios/digestive system/world sports/remedial maths/professional email/cooperative marketing/Shirshendu/Hindi Bhakti poets)
import { batch77Questions } from "./bankbatch77";
questionBank.push(...batch77Questions); // Step 104 batch 78 (+104 questions, partnership advanced/only-a-few syllogism/punctuation/Jatra theatre/Indus Valley/Lok Sabha procedure/plant physiology/para sports/SQ3R study skills/fake-news check/SEBI scenarios/Tarashankar/Pragativad)
import { batch78Questions } from "./bankbatch78";
questionBank.push(...batch78Questions); // Step 105 batch 79 (+104 questions, work-wages/alphanumerics/Partition 1947 Bengal/Gandhian movements/citizenship scenarios/ecology/Khelo India/classroom diversity/DPDP Act/NABARD rural finance/Samaresh Majumdar/Makhanlal Chaturvedi/synonyms)
import { batch79Questions } from "./bankbatch79";
questionBank.push(...batch79Questions); // Step 106 batch 80 (+104 questions, circle geometry/degree transformation/error spotting/Baul music/Bengal Sultanate/Article 19 scenarios/chemical equations/WB railway zones/test blueprint/UPI limits/Permanent Settlement/Leela Majumdar/Bachchan)
import { batch80Questions } from "./bankbatch80";
questionBank.push(...batch80Questions); // Step 107 batch 81 (+104 questions, 3D mensuration/categorical syllogism/context vocabulary/WB tourism circuits/Quit India parallels/GST Council scenarios/sound-light/UNESCO India/peer tutoring/OMR-form skills/MSME Bengal/Upendrakishore/Subhadra Chauhan)
import { batch81Questions } from "./bankbatch81";
questionBank.push(...batch81Questions); // Step 108 batch 82 (+104 questions, train-platform combos/blood relations/articles advanced/WB Patachitra folk art/Chola empire/equality scenarios/human heart/Olympic India/memory techniques/exam cyber safety/FEMA-forex/Atin Bandopadhyay/Kedarnath Singh)
import { batch82Questions } from "./bankbatch82";
questionBank.push(...batch82Questions); // Step 109 batch 83 (+104 questions, marks-average combos/word formation/WB musical legends/Ashoka/panchayat finance/plant reproduction/Asian para heroes/learning-styles myth-bust/screen health/WB land records/Shakti Chattopadhyay/Doordarshan era/idioms)
import { batch83Questions } from "./bankbatch83";
questionBank.push(...batch83Questions); // Step 110 batch 84 (+104 questions, probability intro/direction-position mix/connectives/WB board history/Gupta society-science/RTE scenarios/cells-tissues/chess India/metacognition diaries/smart-TV privacy/WB warehousing/Bibhutibhushan Aparajito/Maithilisharan Gupt)
import { batch84Questions } from "./bankbatch84";
questionBank.push(...batch84Questions); // Step 111 batch 85 (+104 questions, share-ratio/mirror-water images/narration-voice/Coffee House adda/Pala art/Finance Ministry bodies/solar energy WB/traditional games/goal-setting/phishing SMS/AYUSH economy/Sunil Gangopadhyay/Dinkar)
import { batch85Questions } from "./bankbatch85";
questionBank.push(...batch85Questions); // Step 112 batch 86 (+104 questions, HCF-LCM/coding positions/synonyms/WB river projects/Mauryan administration/Fundamental Duties/light-mirrors/ISRO/note-making/password managers/jute economy/Jibanananda/Premchand Godaan)
import { batch86Questions } from "./bankbatch86";
questionBank.push(...batch86Questions); // Step 113 batch 87 (+104 questions, profit-loss mix/number series/antonyms/Durga Puja UNESCO/Harappan trade/Governor scenarios/acids-bases/earth seasons/assessment-for-learning/online shopping safety/MSME clusters/Sarat Chandra/Jayashankar Prasad)
import { batch87Questions } from "./bankbatch87";
questionBank.push(...batch87Questions); // Step 114 batch 88 (+104 questions, SI-CI mix/only-few syllogism/prepositions/WB wildlife/Delhi Sultanate/judiciary scenarios/human brain/nutrition deficiency/inclusive education/UPI fraud refunds/handloom clusters/Tarashankar/Nirala)
import { batch88Questions } from "./bankbatch88";
questionBank.push(...batch88Questions); // Step 115 batch 89 (+104 questions, geometry angles/coded blood relations/voice advanced/Kolkata heritage/Mughal administration/Election Commission/periodic trends/Indian rivers/study timetable/cyberbullying help/food processing WB/Rabindra Sangeet/Mahadevi Verma)
import { batch89Questions } from "./bankbatch89";
questionBank.push(...batch89Questions); // Step 116 batch 90 (+104 questions, remainder tricks/alphabet ordering/one-word substitution/WB ports-industry/Vijayanagara/Article 21 scenarios/motion/microbes/exam stress care/cashback traps/Darjeeling tea/Bankim Anandamath)
import { batch90Questions } from "./bankbatch90";
questionBank.push(...batch90Questions); // Step 117 batch 91 (+104 questions, ratio advanced/dice-cubes/phrasal verbs/WB melas/Satavahana Deccan/Panchayat scenarios/electricity circuits/plant hormones/primary routines/fake job scams/Bengal fisheries/Tagore Gitanjali)
import { batch91Questions } from "./bankbatch91";
questionBank.push(...batch91Questions); // Step 118 batch 92 (+104 questions, pipes-cisterns/calendar-clocks/error spotting/WB universities/Maratha administration/Supreme Court scenarios/magnetism/digestive enzymes/homework design/teen social settings/poultry-dairy WB/Nazrul Islam)
import { batch92Questions } from "./bankbatch92";
questionBank.push(...batch92Questions); // Step 119 batch 93 (+104 questions, circle mensuration/circular seating/sentence improvement/WB districts/Bengal revolutionary movement/DPSP scenarios/sound waves/photosynthesis advanced/exam-month revision/phishing headers/WB tourism crafts/Madhusudan Dutt/Tulsidas)
import { batch93Questions } from "./bankbatch93";
questionBank.push(...batch93Questions); // Step 120 batch 94 (+104 questions, percentage DI/course of action/context vocabulary/WB science institutes/Kushan Kanishka/Articles 25-28/respiratory system/Asian Games/reading comprehension/screen-share fraud/Bengal silk/Byomkesh Bakshi/Kabir)
import { batch94Questions } from "./bankbatch94";
questionBank.push(...batch94Questions); // Step 121 batch 95 (+104 questions, replacement average/letter series/spellings/WB GI products/Sangam age/President election/plant minerals/yoga health/peer feedback/OTP fraud recovery/Darjeeling Himalayan Railway/Feluda/Bharatendu)
import { batch95Questions } from "./bankbatch95";
questionBank.push(...batch95Questions); // Step 122 batch 96 (+104 questions, trains relative/statement assumptions/idioms advanced/WB Nobel-scientists/Jain-Buddhist doctrines/municipalities/chemical bonding/earthquake-volcano/intrinsic motivation/AI safety/Raniganj coal/Leela Majumdar/Pant)
import { batch96Questions } from "./bankbatch96";
questionBank.push(...batch96Questions); // Step 123 batch 97 (+104 questions, work efficiency/data sufficiency/cloze test/Kolkata Metro/British land revenue/FR vs DPSP/human eye/Indian monsoon/OMR exam hall/SIM swap fraud/jute diversification/Sukumar Ray/Agyeya)
import { batch97Questions } from "./bankbatch97";
questionBank.push(...batch97Questions); // Step 124 batch 98 (+104 questions, fractions-decimals/mixed relation-direction/WB education history/Harsha empire/Article 32-226 remedies/balanced diet/Indian hockey/Bloom questioning/hotspot safety/Bengal sweets/Rammohun Roy/Nagarjun)
import { batch98Questions } from "./bankbatch98";
questionBank.push(...batch98Questions); // Step 125 batch 99 (+104 questions, table DI profit/word coding/antonyms advanced/Sundarban biosphere/Pallava architecture/voting process/metals periodic/sports awards/digital classroom/WhatsApp fake news/jute mill history/Vidyasagar/Renu)
import { batch99Questions } from "./bankbatch99";
questionBank.push(...batch99Questions); // Step 126 batch 100 (+104 questions, SI instalments/double-row seating/time prepositions/Pala folk forms/Sultanate architecture/Citizenship scenarios/light dispersion/para classification/mnemonics advanced/ransomware/CGTMSE credit/Dwijendralal Roy/Dwivedi era)
import { batch100Questions } from "./bankbatch100";
questionBank.push(...batch100Questions); // Step 127 batch 101 (+104 questions, circle chords-tangents/conclusions advanced/one-word govt-medical/Kolkata libraries-book fair/Gandhi in Bengal/Emergency-44th/kidney excretion/space telescopes India/confidence building/2FA backup codes/Bengal rice seeds/Tagore stories/Chhayavad comparison)
import { batch101Questions } from "./bankbatch101";
questionBank.push(...batch101Questions); // Step 128 batch 102 (+104 questions, dishonest-dealer profit/rank ordering/sentence ordering/WB wetlands-Ramsar/Vedic society/Articles 23-24/cell organelles/Indian weightlifting/forgetting curve/device fingerprinting/Bengal muslin history/Satinath Bhaduri/Jainendra Kumar)
import { batch102Questions } from "./bankbatch102";
questionBank.push(...batch102Questions); // Step 129 batch 103 (+104 questions, CI decay-population-instalments/coded inequalities/WB temple towns/Menander-Milinda/WB unicameral legislature/human ear/Khelo India-TOPS/classroom group work-Jigsaw/deepfake reporting/Darjeeling oranges-cinchona/Mahashweta Devi/Yashpal)
import { batch103Questions } from "./bankbatch103";
questionBank.push(...batch103Questions); // Step 130 batch 104 (+104 questions, quadrilaterals-polygons/clock-mirror combined/exam voice-narration special/Maratha navy/election symbols/pH salts/badminton India/homework boundaries parents/crypto scams/muslin revival economy/Shankha Ghosh/Raghuvir Sahay)
import { batch104Questions } from "./bankbatch104";
questionBank.push(...batch104Questions); // Step 131 batch 105 (+104 questions, indices advanced/cube-analogy/spelling ly/Hooghly industry/Two Nation background/soil erosion/winter sports India/resilience growth mindset/cloud storage privacy/jute mills Hooghly/Mahadevi Varma/Kedarnath Singh)
import { batch105Questions } from "./bankbatch105";
questionBank.push(...batch105Questions); // Step 132 batch 106 (+104 questions, partnership advanced/course of action/para jumble/Jatra folk theatre/Gupta administration/Article 352 emergency/human heart/Indian archery/Cornell notes/browser cookies/Bengal sarees/Sukanta Bhattacharya/Bhisham Sahni)
import { batch106Questions } from "./bankbatch106";
questionBank.push(...batch106Questions); // Step 133 batch 107 (+104 questions, boats-streams advanced/statement assumption/cloze/WB Baul tradition/Chola administration/Article 368 amendment-basic structure/plant hormones/Indian swimming/peer tutoring/passkeys/terracotta craft WB/Bibhutibhushan/Jainendra Kumar)
import { batch107Questions } from "./bankbatch107";
questionBank.push(...batch107Questions); // Step 134 batch 108 (+104 questions, trains-platform advanced/inference/error spotting/WB mangrove ecology/Satavahana/Article 370 history/sound-echo/shooting India/questioning wait-time/smart TV privacy/Dokra craft/Sunil Gangopadhyay/Dinkar)
import { batch108Questions } from "./bankbatch108";
questionBank.push(...batch108Questions); // Step 135 batch 109 (+104 questions, percentage-election/matrix reasoning/question tags-narration/Kolkata Tram heritage/WBPSC-ECI machinery/vitamins deficiency/Indian boxing/SMART study goals/fake WiFi portal/Pattachitra economy/Atin Bandyopadhyay/Maithilisharan Gupt)
import { batch109Questions } from "./bankbatch109";
questionBank.push(...batch109Questions); // Step 136 batch 110 (+104 questions, pipes draining combined/input-output machine/one-word advanced/Charida mask economy Purulia/Bahmani-Vijayanagara/Article 263 Inter-State Council/friction/Indian table tennis/feedback methods/QR payment safety/WB potato cold storage/Samaresh Basu/Kamleshwar)
import { batch110Questions } from "./bankbatch110";
questionBank.push(...batch110Questions); // Step 137 batch 111 (+104 questions, discount successive chain/coded blood relations/articles advanced/Birbhum culture/Babur-Panipat/Article 280 Finance Commission/lever-pulley machines/Indian hockey women/focus study/video call privacy/lac craft WB/Ashapurna Devi/Amritlal Nagar)
import { batch111Questions } from "./bankbatch111";
questionBank.push(...batch111Questions); // Step 138 batch 112 (+104 questions, ratio income-expenditure/square seating/synonyms-context/Malda silk-mango/Sher Shah reforms/Article 312 All India Services/heat transfer/Indian wrestling women/exam routine/app permissions/Premendra Mitra/Bhagwati Charan Verma)
import { batch112Questions } from "./bankbatch112";
questionBank.push(...batch112Questions); // Step 139 batch 113 (+104 questions, meeting points-time distance/floor-flat puzzles/prepositions advanced/Hooghly Saraswati-Saptagram/Akbar Din-i-Ilahi debate/Article 338 NCSC-NCST/balanced diet/Indian judo/mistake notebook advanced/screenshot EXIF privacy/WB bheri fishery/Sharadindu Byomkesh/Shivani)
import { batch113Questions } from "./bankbatch113";
questionBank.push(...batch113Questions); // Step 140 batch 114 (+104 questions, alligation mixture/only-few syllogism/idioms advanced/WB GI crafts/Tipu Sultan Mysore/Article 243 Panchayat/periodic properties/Indian squash/inclusive seating/family photo backup/Bardhaman handloom/Narayan Gangopadhyay/Mannu Bhandari)
import { batch114Questions } from "./bankbatch114";
questionBank.push(...batch114Questions); // Step 141 batch 115 (+104 questions, replacement mixture/data sufficiency/fillers mix/Victoria Memorial Kolkata/Maratha Sardars/Article 243K SEC local/magnets/Indian fencing/parents exam role/Linux open source/Balagarh boats/Manik Bandyopadhyay/Nirmal Verma)
import { batch115Questions } from "./bankbatch115";
questionBank.push(...batch115Questions); // Step 142 batch 116 (+104 questions, profit articles combined/dictionary order/narration imperatives/Howrah industry/Carnatic wars/Article 243T municipality/lever effort/Indian javelin beyond Neeraj/class rules/email attachment safety/Baluchari economy/Tarashankar/Shrilal Shukla)
import { batch116Questions } from "./bankbatch116";
questionBank.push(...batch116Questions); // Step 143 batch 117 (+104 questions, CI-SI difference advanced/letter analogy-opposite/voice interrogative/WB tea Dooars-Terai/Subsidiary Alliance-Lapse/Seventh Schedule lists/cell membrane transport/Indian kabaddi women/remedial teaching/browser extension safety/Cooch Behar palace/Bonoful/Mohan Rakesh)
import { batch117Questions } from "./bankbatch117";
questionBank.push(...batch117Questions); // Step 144 batch 118 (+104 questions, population growth-decline/century odd days/homophones advanced/Darjeeling toy train stations/Pala-Sena Bengal/Article 300A property/lens-mirror basics/Indian powerlifting/self-assessment rubric/location sharing safety/Bardhaman rice mills/Trailokyanath/Vishnu Prabhakar)
import { batch118Questions } from "./bankbatch118";
questionBank.push(...batch118Questions); // Step 145 batch 119 (+104 questions, stocks shares dividend/ranking two rows/sentence connectors/Teesta-Jaldhaka rivers/Sambhaji-Tarabai/Article 360 financial emergency/digestion acids/roller skating/portfolio assessment/phone storage cleaning/WB cement plants/Parashuram/Agyeya)
import { batch119Questions } from "./bankbatch119";
questionBank.push(...batch119Questions); // Step 146 batch 120 (+104 questions, calendar day advanced/course of action mixed/punctuation advanced/Raniganj-Damodar coal/Bahadur Shah Zafar 1857/Article 352 emergency approval/lens power-eye defects/Indian para sports/homework quality/game account safety/Bankura tasar sericulture/Annada Shankar Ray/Kedarnath Agrawal)
import { batch120Questions } from "./bankbatch120";
questionBank.push(...batch120Questions); // Step 147 batch 121 (+104 questions, SI instalment debt/alphametic-letter codes/negative prefixes/WB rail workshops/Rani Lakshmibai/Article 131-143 SC jurisdiction/plant reproduction/Indian golf/study group roles/digital signature safety/WB floriculture Khirai/Atul Prasad Sen/Kashinath Singh)
import { batch121Questions } from "./bankbatch121";
questionBank.push(...batch121Questions); // Step 148 batch 122 (+104 questions, HCF-LCM word problems/mirror-water letters/future perfect-continuous/Bakkhali-Namkhana/Kadamba/Article 217 HC judges/chemical effects of current/Indian rowing/slow-learner handwriting/eSIM-SIM safety/WB poultry/Prabhat Kumar/Rajendra Yadav)
import { batch122Questions } from "./bankbatch122";
questionBank.push(...batch122Questions); // Step 149 batch 123 (+104 questions, fraction comparison/day-month puzzles/phrasal verbs/Kolkata book fair/Rashtrakuta/Article 226 writs/sound-instruments/Indian rugby/multisensory reading/OTP-SIM safety/Serampore printing/Dakshinaranjan/Harishankar Parsai)
import { batch123Questions } from "./bankbatch123";
questionBank.push(...batch123Questions); // Step 150 batch 124 (+104 questions, decimal fractions/cube-dice nets/modals/Purulia Ajodhya hills/Vakataka-Prabhavati Gupta/Article 105 privileges/dispersion-rainbow/Indian cycling/learning styles myth/call-recording consent/bamboo craft/Shankar Chowringhee/Krishna Sobti)
import { batch124Questions } from "./bankbatch124";
questionBank.push(...batch124Questions); // Step 151 batch 125 (+104 questions, train-man-bridge/generation relations/phrases/Hooghly-Serampore industry/Badami Chalukya/Article 124 SC judges/work-power-energy/triathlon/exam presentation/smartwatch privacy/Murshidabad litchi/Bani Kumar-Birendra Krishna Bhadra/Giriraj Kishore)
import { batch125Questions } from "./bankbatch125";
questionBank.push(...batch125Questions); // Step 152 batch 126 (+104 questions, successive percent/dictionary order/active-passive/Bardhaman terracotta/Samudragupta/Article 245 lists/heat scales/Indian archery/dyslexia support/password manager/Tangail handloom/Madhusudan/Mahadevi Varma)
import { batch126Questions } from "./bankbatch126";
questionBank.push(...batch126Questions); // Step 153 batch 127 (+104 questions, partnership/statement assumption/narration/Sundarban mawali/Harsha/Article 263/acids-bases/Indian wrestling/remedial teaching/email phishing/Nadia fishery/Bankim/Premchand)
import { batch127Questions } from "./bankbatch127";
questionBank.push(...batch127Questions); // Step 154 batch 128 (+104 questions, pipes-cisterns/syllogism/articles/Darjeeling tea/early Sultanate/Article 280 Finance Commission/metals-nonmetals/Indian boxing/formative assessment/cloud safety/tea exports/Sarat Chandra/Nirala)
import { batch128Questions } from "./bankbatch128";
questionBank.push(...batch128Questions); // Step 155 batch 129 (+104 questions, cylinder mensuration/circular seating/one-word/Cooch Behar palace/Vijayanagara/Article 324 ECI/vitamins/Indian chess/lesson plan/digital footprint/Cooch Behar tourism/Sukumar Ray/Dinkar)
import { batch129Questions } from "./bankbatch129";
questionBank.push(...batch129Questions); // Step 156 batch 130 (+104 questions, arithmetic progression/number analogy/prepositions/Hooghly district/Shivaji/Council of Ministers/light reflection/Indian hockey/Bloom taxonomy/cyberbullying/WB MSME/Jibanananda/Prasad)
import { batch130Questions } from "./bankbatch130";
questionBank.push(...batch130Questions); // Step 157 batch 131 (+104 questions, compound interest/coding-decoding/synonyms/Paschim Medinipur/Akbar/Article 243 Panchayat/human digestion/Indian football/NCF 2005/netiquette/Sabang mat/Nazrul/Kabir)
import { batch131Questions } from "./bankbatch131";
questionBank.push(...batch131Questions); // Step 158 batch 132 (+104 questions, probability basics/coded relations/tense errors/Birbhum Santiniketan/Buddhism-Jainism/Fundamental Duties/photosynthesis/Indian cricket/RTE Act/screen time/Birbhum agriculture/Ashapurna/Bhisham Sahni)
import { batch132Questions } from "./bankbatch132";
questionBank.push(...batch132Questions); // Step 159 batch 133 (+104 questions, bankers discount/direction sense/clauses/Howrah/1857-Gandhi/Directive Principles/friction/Indian tennis/learning outcomes/deepfake/Howrah engineering/Mahashweta Devi/Nagarjun)
import { batch133Questions } from "./bankbatch133";
questionBank.push(...batch133Questions); // Step 160 batch 134 (+104 questions, quadratic roots/classification/degrees/Raiganj-Uttar Dinajpur/Ashoka edicts/Article 19/Ohm law/Indian badminton/cooperative learning/formal email/potato belt/Tarashankar/Renu)
import { batch134Questions } from "./bankbatch134";
questionBank.push(...batch134Questions); // Step 161 batch 135 (+104 questions, trigonometry heights/embedded figures/reported questions/Balurghat-Dakshin Dinajpur/Indus valley/Article 21/magnetism/Indian weightlifting/Montessori/spreadsheet/Balurghat economy/Manik/Jainendra)
import { batch135Questions } from "./bankbatch135";
questionBank.push(...batch135Questions); // Step 162 batch 136 (+104 questions, mean-median-mode/Course of action/causatives/Malda mango/Chola administration/Basic Structure/human respiration/Indian swimming/Thorndike/presentation slides/Malda silk/Bibhutibhushan/Nirmal Verma)
import { batch136Questions } from "./bankbatch136";
questionBank.push(...batch136Questions); // Step 163 batch 137 (+104 questions, coordinate geometry/linear seating/correlatives/Jalpaiguri/Bhakti saints/Governor articles/Periodic table/Indian kabaddi/Pavlov-Skinner/cumulative cyber safety/Jalpaiguri tea/Samaresh/Kamleshwar)
import { batch137Questions } from "./bankbatch137";
questionBank.push(...batch137Questions); // Step 164 batch 138 (+104 questions, Venn sets/alphabet series/modals/Alipurduar/Mauryan administration/Union Territories/gravitation/athletics/effective feedback/search operators/Buxa tea/Sunil Gangopadhyay/Mohan Rakesh)
import { batch138Questions } from "./bankbatch138";
questionBank.push(...batch138Questions); // Step 165 batch 139 (+104 questions, surds indices/word analogy/get phrasals/Kalimpong/1857 regional leaders/State Legislature/ultrasound/table tennis/UDL inclusion/source evaluation/Kalimpong orange/Atin Bandyopadhyay/Uday Prakash)
import { batch139Questions } from "./bankbatch139";
questionBank.push(...batch139Questions); // Step 166 batch 140 (+104 questions, sphere mensuration/water images/past perfect/Siliguri subdivision/Sultanate administration/Municipality 243/nutrition revision/squash/rubric assessment/e-commerce safety/Siliguri corridor/Shirshendu/Geetanjali Shree)
import { batch140Questions } from "./bankbatch140";
questionBank.push(...batch140Questions); // Step 167 batch 141 (+104 questions, number system/coded blood relations/passive revision/Barrackpore-North 24/Bengal Nawabs-Murshidabad/GST finance/metals revision/shooting/remedial portfolios/UPI safety capstone/Barrackpore jute/Subodh Ghosh/Mannu Bhandari)

import { batch141Questions } from "./bankbatch141";
questionBank.push(...batch141Questions); // Step 168 batch 142 (+104 questions, percent-fraction revision/alphabet mixed series/continuous tenses/South 24 Sagar/Mughal painting/President election/solar system/hockey/constructivism/Excel references/Sundarban fisheries/Leela Majumdar/Harivansh Rai Bachchan)
import { batch142Questions } from "./bankbatch142";
questionBank.push(...batch142Questions); // Step 169 batch 143 (+104 questions, ratio revision/coding revision/future forms/Diamond Harbour/Bengal Sultanate/Vice President/seasons-badminton/assessment validity/PowerPoint masters/South 24 fish/Premendra Mitra Ghonada/Subhadra Kumari Chauhan)
import { batch143Questions } from "./bankbatch143";
questionBank.push(...batch143Questions); // Step 170 batch 144 (+104 questions, average revision/Fibonacci mixture/passive master/Kolkata district-Panipat/Maratha/Parliament sessions/Moon phases/cricket master/learning theories/internet safety/Kolkata port-metro/Narayan Gangopadhyay Tenida/Maithili Sharan Gupt)
import { batch144Questions } from "./bankbatch144";
questionBank.push(...batch144Questions); // Step 171 batch 145 (+104 questions, SI-CI master/blood relations master/articles master/Kolkata-Howrah/INA-Bose/Preamble/human brain/Olympics/child psychology/Digital India/Kolkata metro-Boimela/Banaphool/Amrita Pritam)

import { batch145Questions } from "./bankbatch145";
questionBank.push(...batch145Questions); // Step 172 batch 146 (+104 questions, time & work/calendar-clock/narration/North 24/Gandhi movements/Fundamental Rights/light-sound/football/inclusive education/MS Word/WB agriculture/Sharatchandra/Premchand)
import { batch146Questions } from "./bankbatch146";
questionBank.push(...batch146Questions); // Step 173 batch 147 (+104 questions, profit-loss partnership/dice-cubes/prepositions/Darjeeling/1857/DPSP/acids-bases/Indian defence/CCE/internet-email/banking RBI/Rabindranath prose/Tulsidas)
import { batch147Questions } from "./bankbatch147";
questionBank.push(...batch147Questions); // Step 174 batch 148 (+104 questions, mensuration 2D/circular seating/subject-verb/Purulia/British Acts/judiciary/cell-tissues/Olympic medallists/Piaget-Vygotsky/computer hardware/budget taxes/Madhusudan Dutt/Surdas-Meera)
import { batch148Questions } from "./bankbatch148";
questionBank.push(...batch148Questions); // Step 175 batch 149 (+104 questions, algebra identities/direction-distance/one-word/Purba Medinipur/Bengal revolutionaries/Panchayat-Municipality/ecology/national awards/NEP 2020/digital payment safety/WB tourism/Nazrul/Rahim-Bihari)

import { batch149Questions } from "./bankbatch149";
questionBank.push(...batch149Questions); // Step 176 batch 150 (+104 questions, ages ratio/mixed series/voice-narration/Howrah district/Gupta empire/key amendments/electricity/Commonwealth/inclusive disabilities/networks/WB railways/Shankar/P Harishankar Parsai)
import { batch150Questions } from "./bankbatch150";
questionBank.push(...batch150Questions); // Step 177 batch 151 (+104 questions, percent-profit combined/letter shift coding/articles-prepositions/Nadia/Ashoka Maurya/Governor/metals/Asian Games/Maslow motivation/internet safety/bank accounts/Subhash Mukhopadhyay/Dushyant Kumar)
import { batch151Questions } from "./bankbatch151";
questionBank.push(...batch151Questions); // Step 178 batch 152 (+104 questions, trains speed/blood-direction/tenses master/Murshidabad/Delhi Sultanate/judiciary revision/pollution/Indian Railways/classroom management/office revision/irrigation/Sharadindu Byomkesh/Rajendra Yadav)
import { batch152Questions } from "./bankbatch152";
questionBank.push(...batch152Questions); // Step 179 batch 153 (+104 questions, mensuration 3D/seating combined/error spotting/Bankura district/freedom timeline/Parliament revision/plant physiology/first in India/RTE-NEP/Digital India capstone/Durgapur steel/Bengali literature ages/Hindi literature ages)

import { batch153Questions } from "./bankbatch153";
questionBank.push(...batch153Questions); // Step 180 batch 154 (+104 questions, BODMAS/synonyms-antonyms/Paschim Medinipur/Pala-Sena/duties-citizenship/heat/wrestling/Bloom revision/Excel revision/handloom MSME/Satyajit Ray/Krishna Sobti)
import { batch154Questions } from "./bankbatch154";
questionBank.push(...batch154Questions); // Step 181 batch 155 (+104 questions, LCM-HCF/syllogism/idioms/Jhargram/Bhakti/Election Commission/work-energy/ISRO/grading/file management/WB fisheries/Samaresh Basu/Amritlal Nagar)
import { batch155Questions } from "./bankbatch155";
questionBank.push(...batch155Questions); // Step 182 batch 156 (+104 questions, geometry angles/Venn/phrasal verbs/Cooch Behar/Mughal master/Panchayat master/human eye/Indian rivers/micro teaching/PowerPoint/planning NITI/Bimal Mitra/Yashpal)
import { batch156Questions } from "./bankbatch156";
questionBank.push(...batch156Questions); // Step 183 batch 157 (+104 questions, DI basics/inequality/cloze/Darjeeling master/freedom fighters/constitution master/health diseases/books-authors/child psychology/cyber capstone/budget-banking/Bengali Hindi literature master)

import { batch157Questions } from "./bankbatch157";
questionBank.push(...batch157Questions); // Step 184 batch 158 (+104 questions, probability/coding/homophones/Uttar Dinajpur/Indus/UTs/gravitation/world capitals/learning theories/Word/WB tea/Buddhadev Guha/Vishnu Prabhakar)
import { batch158Questions } from "./bankbatch158";
questionBank.push(...batch158Questions); // Step 185 batch 159 (+104 questions, statistics/blood/determiners/Dakshin Dinajpur/Buddhism-Jainism/State Legislature/optics/national symbols/inclusive/Excel/WB coal/Syed Mujtaba Ali/Mahadevi Verma)
import { batch159Questions } from "./bankbatch159";
questionBank.push(...batch159Questions); // Step 186 batch 160 (+104 questions, banking maths/direction/RC/Malda/Maratha/judiciary/periodic/sports/NEP-RTE/internet safety/WB dams/Swarnakumari Devi/Jainendra)
import { batch160Questions } from "./bankbatch160";
questionBank.push(...batch160Questions); // Step 187 batch 161 GRAND REVISION (+104 questions, grand arithmetic/reasoning/English/WB/timelines/constitution/science/GK/pedagogy/ICT/economy/Bengali grand/Hindi grand)

import { batch161Questions } from "./bankbatch161";
questionBank.push(...batch161Questions); // Step 188 batch 162 (+104 questions, permutations/calendar/synonyms/Purba Bardhaman/Harsha/Duties/magnetism/inventions/motivation/PowerPoint/WB jute/Tarashankar/Nagarjuna)
import { batch162Questions } from "./bankbatch162";
questionBank.push(...batch162Questions); // Step 189 batch 163 (+104 questions, relative speed/mirror-water/phrasal/Paschim Bardhaman/Satavahana-Kushan/Governor/human body/world books/assessment/networks/WB silk/Mahasweta Devi/Bhisham Sahni)
import { batch163Questions } from "./bankbatch163";
questionBank.push(...batch163Questions); // Step 190 batch 164 (+104 questions, partnership/circular seating/error spotting/Hooghly/Chola/President/pollution/world awards/learning styles/IT Act/WB tourism/Jibanananda Das/Renu)
import { batch164Questions } from "./bankbatch164";
questionBank.push(...batch164Questions); // Step 191 batch 165 GRAND REVISION 2 (+104 questions, grand2 maths/reasoning/English/WB/history/polity/science/GK/pedagogy/ICT/economy/Bengali-Hindi)

import { batch165Questions } from "./bankbatch165";
questionBank.push(...batch165Questions); // Step 192 batch 166 (+104 questions, DI/confused words/Birbhum/British Acts/judiciary/waves/sports personalities/Bloom/Excel/WB crafts/Bibhutibhushan/Premchand II)
import { batch166Questions } from "./bankbatch166";
questionBank.push(...batch166Questions); // Step 193 batch 167 (+104 questions, average speed/syllogism/sentence improve/Bankura/Gupta/local governance/electricity/books/child development/email/WB agriculture/Sukumar Ray/Makhanlal)
import { batch167Questions } from "./bankbatch167";
questionBank.push(...batch167Questions); // Step 194 batch 168 (+104 questions, alligation/assumption para jumbles/Purulia/Sultanate/federalism/everyday chemistry/Indian rivers/SLD/mobile/WB industries/Sunil Gangopadhyay/Ramdhari Singh Dinkar)
import { batch168Questions } from "./bankbatch168";
questionBank.push(...batch168Questions); // Step 195 batch 169 GRAND REVISION 3 (+104 questions, grand3 all subjects/WB total/exam temperament)

import { batch169Questions } from "./bankbatch169";
questionBank.push(...batch169Questions); // Step 196 batch 170 (+104 questions, CI/coding/Paschim Medinipur/Pallava-Chalukya/amendments/measurement/defence/RTE-RPwD/Excel/WB forests/Manik/Parsai)
import { batch170Questions } from "./bankbatch170";
questionBank.push(...batch170Questions); // Step 197 batch 171 (+104 questions, profit-loss/blood/tenses/Jhargram/Rashtrakuta-Pratihara/President-PM/acids/Olympics/child psych/cyber/WB minerals/Ashapurna/Bachchan)
import { batch171Questions } from "./bankbatch171";
questionBank.push(...batch171Questions); // Step 198 batch 172 (+104 questions, circles/direction/voice/Darjeeling/Mughal admin/Parliament/cell/Himalaya/teaching methods/Word/WB transport/Samaresh Basu/Yashpal)
import { batch172Questions } from "./bankbatch172";
questionBank.push(...batch172Questions); // Step 199 batch 173 GRAND REVISION 4 (+104 questions, grand4 all subjects/WB 30 districts/literature total)
import { batch173Questions } from "./bankbatch173";
questionBank.push(...batch173Questions); // Step 200 batch 174 (+104 questions, mensuration 3D/coding/articles/Howrah/Mauryan/Governor/heat/rail GK/pedagogy/PPT/bridges-ports/Leela Majumdar/Ashk)
import { batch174Questions } from "./bankbatch174";
questionBank.push(...batch174Questions); // Step 201 batch 175 (+104 questions, pipes/Venn/prepositions/Hooghly/Gupta/judiciary/diseases/world geography/motivation/cyber/education/Sarat/Pather Dabi/Dhumil)
import { batch175Questions } from "./bankbatch175";
questionBank.push(...batch175Questions); // Step 202 batch 176 (+104 questions, statistics/coding/narration/Kolkata/freedom/EC/climate/awards/rubrics/apps/health/Bonophul/Mohan Rakesh)
import { batch176Questions } from "./bankbatch176";
questionBank.push(...batch176Questions); // Step 203 batch 177 GRAND REVISION 5 (+104 questions, grand5 all subjects/WB exam families/PYQ pattern duo)
import { batch177Questions } from "./bankbatch177";
questionBank.push(...batch177Questions); // Step 204 batch 178 (+104 questions, profit-loss/calendar/one-word/North24/Harsha/Finance Commission/optics/inclusive/Excel/MSME/Jibanananda/Mahadevi)
import { batch178Questions } from "./bankbatch178";
questionBank.push(...batch178Questions); // Step 205 batch 179 (+104 questions, SI-CI/blood/idioms/South24/Sultanate/DPSP/body/rivers/Piaget/internet safety/tourism/Samaresh Majumdar/Jaishankar Prasad)
import { batch179Questions } from "./bankbatch179";
questionBank.push(...batch179Questions); // Step 206 batch 180 (+104 questions, trains-boats/seating/cloze/Nadia/Mughal art/Emergency/chemistry/national parks/CCE/Word/fisheries/Mahashweta Devi/Bhisham Sahni)
import { batch180Questions } from "./bankbatch180";
questionBank.push(...batch180Questions); // Step 207 batch 181 GRAND REVISION 6 (+104 questions, grand6 all subjects/WB total/exam temperament duo)
import { batch181Questions } from "./bankbatch181";
questionBank.push(...batch181Questions); // Step 208 batch 182 (+104 questions, partnership/direction/error/Purba Bardhaman/Company Bengal/Lokpal/electricity/dance/Vygotsky/networking/tea/Tarashankar/Surdas)
import { batch182Questions } from "./bankbatch182";
questionBank.push(...batch182Questions); // Step 209 batch 183 (+104 questions, relative speed/series/para jumbles/Durgapur/Bhakti/Duties/vitamins/festivals/RTE/database/coal-Manik/Tulsidas)
import { batch183Questions } from "./bankbatch183";
questionBank.push(...batch183Questions); // Step 210 batch 184 (+104 questions, geometry/coding/antonyms/Birbhum/British Acts/MCC/sound/class management/cyber law/rice/Rabindrasangeet/Kabir)
import { batch184Questions } from "./bankbatch184";
questionBank.push(...batch184Questions); // Step 211 batch 185 GRAND REVISION 7 (+104 questions, grand7 all subjects/WB total/exam temperament duo)
import { batch185Questions } from "./bankbatch185";
questionBank.push(...batch185Questions); // Step 213 batch 186 (+104 questions, percentage/water image/improvement/Murshidabad/1857/Governor/nervous/folk/constructivism/e-learning/MSME/Subodh Ghosh/Nagarjun)
import { batch186Questions } from "./bankbatch186";
questionBank.push(...batch186Questions); // Step 214 batch 187 (+104 questions, mixture/input-output/passive/Malda/1857 leaders/judiciary/respiratory/instruments/Bandura/NPTEL/handicrafts/Satyajit literature/Dinkar)
import { batch187Questions } from "./bankbatch187";
questionBank.push(...batch187Questions); // Step 215 batch 188 (+104 questions, variation/syllogism/descriptive/Dinajpurs/annexations/courts contempt/photosynthesis/sports awards/Bloom/e-governance/poultry-dairy/Shirshendu/Agyeya)
import { batch188Questions } from "./bankbatch188";
questionBank.push(...batch188Questions); // Step 216 batch 189 GRAND REVISION 8 + PWA era (+104 questions, grand8 all subjects/WB total/PWA offline-install temperament)
import { batch189Questions } from "./bankbatch189";
questionBank.push(...batch189Questions); // Step 217 batch 190 (+104 questions, train speed/floor/conditionals/Cooch Behar/Mughal decline/land reforms/cell/space/Thorndike/digital classroom/Boro/Prafulla Roy/Vrindavan Verma)
import { batch190Questions } from "./bankbatch190";
questionBank.push(...batch190Questions); // Step 218 batch 191 (+104 questions, trains relative/box/third conditional/Alipurduar/Maratha panchayat/tissues/moon/Kohler/blended/sericulture/Bibhutibhushan deep/Jainendra)
import { batch191Questions } from "./bankbatch191";
questionBank.push(...batch191Questions); // Step 219 batch 192 (+104 questions, graphs/seating/unseen/Jalpaiguri/Panipat III/state services/circulation/ISRO/operant conditioning/offline classroom/tea auction/Ashapurna/Bhagwati Verma)
import { batch192Questions } from "./bankbatch192";
questionBank.push(...batch192Questions); // Step 220 batch 193 GRAND REVISION 9 + PWA-equal (+104 questions, grand9 all subjects/WB total/20k milestone/PWA equal updates)
import { batch193Questions } from "./bankbatch193";
questionBank.push(...batch193Questions); // Step 221 batch 194 (+104 questions, work efficiency/coded inequalities/articles adv/Paschim Medinipur+Gangani/Gupta golden/Supreme Court/light/Padma+RPwD/Excel/WB sal/Bishnu De/Yashpal)
import { batch194Questions } from "./bankbatch194";
questionBank.push(...batch194Questions); // Step 222 batch 195 (+104 questions, SI-CI adv/alphanumeric/prepositions/Bankura-Bishnupur/Sultanate/Parliament/Newton/Durand Cup/assessment/HTTPS/Bankura crafts/Sudhindranath/Muktibodh)
import { batch195Questions } from "./bankbatch195";
questionBank.push(...batch195Questions); // Step 223 batch 196 (+104 questions, geometry/ranking+error spotting/Purulia-Charida/Non-cooperation/EC Art324/electricity/Discovery of India/Erikson-Freud/authenticator/Ayodhya+lac+Tasar/Amiya/Dharmveer Bharti)
import { batch196Questions } from "./bankbatch196";
questionBank.push(...batch196Questions); // Step 224 batch 197 GRAND REVISION 10 + PWA-equal v5 (+104 questions, G10 closers all subjects/WB west belt/PWA v5 equal promise)
import { batch197Questions } from "./bankbatch197";
questionBank.push(...batch197Questions); // Step 225 batch 198 (+104 questions, trains relative speed/blood relations/voice change/Uttar Dinajpur-Raiganj/Akbar/Art 19/respiration-photosynthesis/Olympics/RTE/email-RBI/Bonoful/Premchand)
import { batch198Questions } from "./bankbatch198";
questionBank.push(...batch198Questions); // Step 226 batch 199 (+104 questions, profit-loss discount/direction/narration/Dakshin Dinajpur-Balurghat/Sher Shah/DPSP/nutrition/UN/Bloom/cyber safety/NABARD-SEBI/Satyendranath/Nirala)
import { batch199Questions } from "./bankbatch199";
questionBank.push(...batch199Questions); // Step 227 batch 200 (+104 questions, boats-streams/circular seating/synonyms/Cooch Behar/Haldighati-Rana/73rd Panchayat/vitamins-diseases/WHO-UNESCO/dyslexia/MS Word/MSME/Sunil/Kakababu/Mahadevi)
import { batch200Questions } from "./bankbatch200";
questionBank.push(...batch200Questions); // Step 228 batch 201 GRAND REVISION 11 + PWA-equal v6 (+104 questions, G11 closers all subjects/North Bengal belt/PWA v6 equal promise)
import { batch201Questions } from "./bankbatch201";
questionBank.push(...batch201Questions); // Step 229 batch 202 (+104 questions, partnership/letter coding/one-word/Malda-Gour/Krishnadevaraya/Equality 14-18/digestion/Asian Games/NEP 2020/browsers/budget deficits/Bonoful/Madhusudan/Kabir)
import { batch202Questions } from "./bankbatch202";
questionBank.push(...batch202Questions); // Step 230 batch 203 (+104 questions, averages/classification/idioms/Murshidabad-Hazarduari/Jahangir painting/Fundamental Duties/heart/world rivers/Montessori-Froebel/Excel formulas/fiscal-monetary/Sharatchandra/Tulsidas)
import { batch203Questions } from "./bankbatch203";
questionBank.push(...batch203Questions); // Step 231 batch 204 (+104 questions, mixture-alligation/dictionary order/spelling/Nadia-Krishnanagar-Plassey/Shivaji/Religion 25-28/skeleton/Constituent Assembly/Thorndike laws/PowerPoint/NITI Aayog/Jibanananda/Surdas)
import { batch204Questions } from "./bankbatch204";
questionBank.push(...batch204Questions); // Step 232 batch 205 GRAND REVISION 12 + PWA-equal v7 (+104 questions, G12 closers all subjects/central WB belt/PWA v7 equal promise)
import { batch205Questions } from "./bankbatch205";
questionBank.push(...batch205Questions); // Step 233 batch 206 (+104 questions, percentage-ratio/assumptions/SV agreement/Howrah-Shibpur-Belur/Partition 1905/Emergency 352/sound/Bharat Ratna firsts/Piaget/digital signature/CPI-WPI/Tarashankar/Agyeya)
import { batch206Questions } from "./bankbatch206";
questionBank.push(...batch206Questions); // Step 234 batch 207 (+104 questions, pipes-work/course of action/prepositions among-between/Hooghly European colonies/Wavell-Cabinet 1946/Governor/heat transfer/women firsts/Gardner intelligences/OS-files/cooperative banks-NPA/Manik/Nagarjun)
import { batch207Questions } from "./bankbatch207";
questionBank.push(...batch207Questions); // Step 235 batch 208 (+104 questions, triangle geometry/cause-effect/para jumbles/North 24 Parganas-Barrackpore/INA trials-Bose/President election/metals-nonmetals/states capitals/IEP-inclusion/cloud storage/unemployment types/Samaresh-Kalkut/Renu)
import { batch208Questions } from "./bankbatch208";
questionBank.push(...batch208Questions); // Step 236 batch 209 GRAND REVISION 13 + PWA-equal v8 (+104 questions, G13 closers all subjects/Kolkata ring/PWA v8 equal promise)
import { batch209Questions } from "./bankbatch209";
questionBank.push(...batch209Questions); // Step 237 batch 210 (+104 questions, marked price chains/syllogism conclusions/reported speech/South 24 Parganas/Bhakti saints/Vice-President/plane mirror/Phalke cinema/Skinner/cookies/GDP/Bibhuti-Aranyak/Bhartendu)
import { batch210Questions } from "./bankbatch210";
questionBank.push(...batch210Questions); // Step 238 batch 211 (+104 questions, average speed harmonic/strong-weak arguments/articles clinic/Sundarbans-Gangasagar/Bhakti-Sufi/PM Council collective/refraction/Nobel Indians/Pavlov conditioning/search operators/GNP per-capita/Ashapurna/Maithilisharan Gupt)
import { batch211Questions } from "./bankbatch211";
questionBank.push(...batch211Questions); // Step 239 batch 212 (+104 questions, circle mensuration/data sufficiency/present perfect/Purba Medinipur-Digha/Peshwa-Panipat III/collective responsibility fall/Ohm law circuits/Padma-gallantry awards/Kohlberg moral/database tables/HDI-poverty/Mahashweta/Dinkar)
import { batch212Questions } from "./bankbatch212";
questionBank.push(...batch212Questions); // Step 240 batch 213 GRAND REVISION 14 + PWA-equal v9 (+104 questions, G14 closers all subjects/coastal WB belt/PWA v9 equal promise)
import { batch213Questions } from "./bankbatch213";
questionBank.push(...batch213Questions); // Step 241 batch 214 mixed SI-CI/coded blood/vocab/Jhargram/Gupta/HC/acid-base/Bloom/charts/RBI/Atin/Harivansh Rai Bachchan (+104)
import { batch214Questions } from "./bankbatch214";
questionBank.push(...batch214Questions); // Step 242 batch 215 cube-cuboid/comparison/tense/Paschim Bardhaman/Harsha/SC/reaction/sports/trophies/AfL/slides/Plans323/Shankar/Jainendra (+104)
import { batch215Questions } from "./bankbatch215";
questionBank.push(...batch215Questions); // Step 243 batch 216 HCF-LCM/word formation/cloze/Purba Bardhaman/Chola/ECI/lens/Indian scientists/Bandura/malware/Green Revolution/Gopal Bhar/Mohan Rakesh (+104)
import { batch216Questions } from "./bankbatch216";
questionBank.push(...batch216Questions); // Step 244 batch 217 GRAND REVISION 15 closers all subjects + PWA v10-step244 (+104)
import { batch217Questions } from "./bankbatch217";
questionBank.push(...batch217Questions); // Step 245 batch 218 ratio/series/synonyms/Howrah/Sultanate/President/electricity/hockey/ZPD/Word/CPI/Sharadindu/Hazari Prasad Dwivedi (+104)
import { batch218Questions } from "./bankbatch218";
questionBank.push(...batch218Questions); // Step 246 batch 219 work-pipes/alphabet-Dict/Darjeeling/Vijayanagara/Governor/mirrors/Olympics/Bruner/Excel/budget deficits/Sunil/Bhisham (+104)
import { batch219Questions } from "./bankbatch219";
questionBank.push(...batch219Questions); // Step 247 batch 220 percent/blood/antonyms/Nadia/Pala-Sena/Panchayat/sound/Olympic women/Montessori-Froebel/cyber/GST/Narayan/Ramvilas (+104)
import { batch220Questions } from "./bankbatch220";
questionBank.push(...batch220Questions); // Step 248 batch 221 GRAND REVISION 16 closers all subjects + PWA v11-step248 (+104)
import { batch221Questions } from "./bankbatch221";
questionBank.push(...batch221Questions); // Step 249 batch 222 trains/seating/voice/Bankura/Ashoka/Art19/nutrition/rivers/Dewey/internet/trade/Mahasweta/Amritlal Nagar (+104)
import { batch222Questions } from "./bankbatch222";
questionBank.push(...batch222Questions); // Step 250 batch 223 profit-loss/alphabet/spelling/Birbhum/Gupta/DPSP/diseases/continents/Herbart/spreadsheets/poverty/Tarashankar/Nagarjun (+104)
import { batch223Questions } from "./bankbatch223";
questionBank.push(...batch223Questions); // Step 251 batch 224 mixtures/direction/narration/Purulia/Akbar/judiciary/metals/awards/Gardner/databases/unemployment/Bibhutibhushan/Yashpal (+104)
import { batch224Questions } from "./bankbatch224";
questionBank.push(...batch224Questions); // Step 252 batch 225 GRAND REVISION 17 closers + PWA v12-step252 (+104)
import { batch225Questions } from "./bankbatch225";
questionBank.push(...batch225Questions); // Step 253 batch 226 speed/Atbash/idioms/Jalpaiguri-Dooars/Bhakti Sufi/Parliament RS/brain/dances/Skinner/OS/bank types/Jibanananda/Kabir (+104)
import { batch226Questions } from "./bankbatch226";
questionBank.push(...batch226Questions); // Step 254 batch 227 SI/series/phrases/Malda/Jahangir-Shah Jahan/state legislature/light spectrum/cricket/Piaget/charts/fiscal-monetary/Bankim/Tulsidas (+104)
import { batch227Questions } from "./bankbatch227";
questionBank.push(...batch227Questions); // Step 255 batch 228 triangles/blood-cloze/Kalimpong/British Acts 1773-1858/panchayat finance/ohms/inventions/Kohlberg/cyber/land reforms/Sarat Chandra/Surdas (+104)
import { batch228Questions } from "./bankbatch228";
questionBank.push(...batch228Questions); // Step 256 batch 229 GRAND REVISION 18 closers + PWA v13-step256 (+104)
import { batch229Questions } from "./bankbatch229";
questionBank.push(...batch229Questions); // Step 257 batch 230 averages/permutation/synonyms/Cooch Behar/Maratha/five writs/heart/national parks/Erikson/Excel/WTO/Satyajit writer/Mahadevi (+104)
import { batch230Questions } from "./bankbatch230";
questionBank.push(...batch230Questions); // Step 258 batch 231 cylinder/ranking/one-word/Uttar Dinajpur/Gandhi movements/Governor ordinance/plants physiology/sports awards/Bruner modes/database/sector economy/Samaresh/Prasad (+104)
import { batch231Questions } from "./bankbatch231";
questionBank.push(...batch231Questions); // Step 259 batch 232 EMI-financial literacy/dice-cube/error spotting/Dakshin Dinajpur/INA-Bose/MCC-elections/acids-indicators/ISRO/special needs/IT Act/NABARD/Apu/Dinkar (+104)
import { batch232Questions } from "./bankbatch232";
questionBank.push(...batch232Questions); // Step 260 batch 233 GRAND REVISION 19 closers + PWA v14-step260 (+104)
import { batch233Questions } from "./bankbatch233";
questionBank.push(...batch233Questions); // Step 261 batch 234 (+104)
import { batch234Questions } from "./bankbatch234";
questionBank.push(...batch234Questions); // Step 262 batch 235 (+104)
import { batch235Questions } from "./bankbatch235";
questionBank.push(...batch235Questions); // Step 263 batch 236 (+104)
import { batch236Questions } from "./bankbatch236";
questionBank.push(...batch236Questions); // Step 264 batch 237 GRAND REVISION 20 + PWA v15-step264 (+104)
import { batch237Questions } from "./bankbatch237";
questionBank.push(...batch237Questions); // Step 265 batch 238 (+104)
import { batch238Questions } from "./bankbatch238";
questionBank.push(...batch238Questions); // Step 266 batch 239 (+104)
import { batch239Questions } from "./bankbatch239";
questionBank.push(...batch239Questions); // Step 267 batch 240 (+104)
import { batch240Questions } from "./bankbatch240";
questionBank.push(...batch240Questions); // Step 268 batch 241 GRAND REVISION 21 + PWA v16-step268 (+104)
import { batch241Questions } from "./bankbatch241";
questionBank.push(...batch241Questions); // Step 269 batch 242 (+104)
import { batch242Questions } from "./bankbatch242";
questionBank.push(...batch242Questions); // Step 270 batch 243 (+104)
import { batch243Questions } from "./bankbatch243";
questionBank.push(...batch243Questions); // Step 271 batch 244 (+104)
import { batch244Questions } from "./bankbatch244";
questionBank.push(...batch244Questions); // Step 272 batch 245 GRAND REVISION 22 + PWA v17-step272 (+104)
import { batch245Questions } from "./bankbatch245";
questionBank.push(...batch245Questions); // Step 273 batch 246 (+104)
import { batch246Questions } from "./bankbatch246";
questionBank.push(...batch246Questions); // Step 274 batch 247 (+104)
import { batch247Questions } from "./bankbatch247";
questionBank.push(...batch247Questions); // Step 275 batch 248 (+104)
import { batch248Questions } from "./bankbatch248";
questionBank.push(...batch248Questions); // Step 276 batch 249 GRAND REVISION 23 + PWA v18-step276 (+104)
import { batch249Questions } from "./bankbatch249";
questionBank.push(...batch249Questions); // Step 277 batch 250 (+104)
import { batch250Questions } from "./bankbatch250";
questionBank.push(...batch250Questions); // Step 278 batch 251 (+104)
import { batch251Questions } from "./bankbatch251";
questionBank.push(...batch251Questions); // Step 279 batch 252 (+104)
import { batch252Questions } from "./bankbatch252";
questionBank.push(...batch252Questions); // Step 280 batch 253 GRAND REVISION 24 + PWA v19-step280 (+104)
import { batch253Questions } from "./bankbatch253";
questionBank.push(...batch253Questions); // Step 281 batch 254 (+104)
import { batch254Questions } from "./bankbatch254";
questionBank.push(...batch254Questions); // Step 282 batch 255 (+104)
import { batch255Questions } from "./bankbatch255";
questionBank.push(...batch255Questions); // Step 283 batch 256 (+104)
import { batch256Questions } from "./bankbatch256";
questionBank.push(...batch256Questions); // Step 284 batch 257 GRAND REVISION 25 + PWA v20-step284 (+104)
import { batch257Questions } from "./bankbatch257";
questionBank.push(...batch257Questions); // Step 285 batch 258 (+104)
import { batch258Questions } from "./bankbatch258";
questionBank.push(...batch258Questions); // Step 286 batch 259 (+104)
import { batch259Questions } from "./bankbatch259";
questionBank.push(...batch259Questions); // Step 287 batch 260 (+104)
import { batch260Questions } from "./bankbatch260";
questionBank.push(...batch260Questions); // Step 288 batch 261 GRAND REVISION 26 + PWA v21-step288 (+104)
import { batch261Questions } from "./bankbatch261";
questionBank.push(...batch261Questions); // Step 289 batch 262 (+104)
import { batch262Questions } from "./bankbatch262";
questionBank.push(...batch262Questions); // Step 290 batch 263 (+104)
import { batch263Questions } from "./bankbatch263";
questionBank.push(...batch263Questions); // Step 291 batch 264 (+104)
import { batch264Questions } from "./bankbatch264";
questionBank.push(...batch264Questions); // Step 292 batch 265 GRAND REVISION 27 + PWA v22-step292 (+104)
import { batch265Questions } from "./bankbatch265";
questionBank.push(...batch265Questions); // Step 293 batch 266 (+104)
import { batch266Questions } from "./bankbatch266";
questionBank.push(...batch266Questions); // Step 294 batch 267 (+104)
import { batch267Questions } from "./bankbatch267";
questionBank.push(...batch267Questions); // Step 295 batch 268 (+104)
import { batch268Questions } from "./bankbatch268";
questionBank.push(...batch268Questions); // Step 296 batch 269 GRAND REVISION 28 + PWA v23-step296 (+104)
import { batch269Questions } from "./bankbatch269";
questionBank.push(...batch269Questions); // Step 297 batch 270 (+104)
import { batch270Questions } from "./bankbatch270";
questionBank.push(...batch270Questions); // Step 298 batch 271 (+104)
import { batch271Questions } from "./bankbatch271";
questionBank.push(...batch271Questions); // Step 299 batch 272 (+104)
import { batch272Questions } from "./bankbatch272";
questionBank.push(...batch272Questions); // Step 300 batch 273 GRAND REVISION 29 + PWA v24-step300 (+104)
import { batch273Questions } from "./bankbatch273";
questionBank.push(...batch273Questions); // Step 301 batch 274 (+104)
import { batch274Questions } from "./bankbatch274";
questionBank.push(...batch274Questions); // Step 302 batch 275 (+104)
import { batch275Questions } from "./bankbatch275";
questionBank.push(...batch275Questions); // Step 303 batch 276 (+104)
import { batch276Questions } from "./bankbatch276";
questionBank.push(...batch276Questions); // Step 304 batch 277 GRAND REVISION 30 + PWA v25-step304 (+104)
import { batch277Questions } from "./bankbatch277";
questionBank.push(...batch277Questions); // Step 305 batch 278 (+104)
import { batch278Questions } from "./bankbatch278";
questionBank.push(...batch278Questions); // Step 306 batch 279 (+104)
import { batch279Questions } from "./bankbatch279";
questionBank.push(...batch279Questions); // Step 307 batch 280 (+104)
import { batch280Questions } from "./bankbatch280";
questionBank.push(...batch280Questions); // Step 308 batch 281 GRAND REVISION 31 + PWA v26-step308 (+104)
import { batch281Questions } from "./bankbatch281";
questionBank.push(...batch281Questions); // Step 309 batch 282 (+104)
import { batch282Questions } from "./bankbatch282";
questionBank.push(...batch282Questions); // Step 310 batch 283 (+104)
import { batch283Questions } from "./bankbatch283";
questionBank.push(...batch283Questions); // Step 311 batch 284 (+104)
import { batch284Questions } from "./bankbatch284";
questionBank.push(...batch284Questions); // Step 312 batch 285 GRAND REVISION 32 + PWA v27-step312 (+104)
import { batch285Questions } from "./bankbatch285";
questionBank.push(...batch285Questions); // Step 313 batch 286 (+104)
import { batch286Questions } from "./bankbatch286";
questionBank.push(...batch286Questions); // Step 314 batch 287 (+104)
import { batch287Questions } from "./bankbatch287";
questionBank.push(...batch287Questions); // Step 315 batch 288 (+104)
import { batch288Questions } from "./bankbatch288";
questionBank.push(...batch288Questions); // Step 316 batch 289 GRAND REVISION 33 + PWA v28-step316 (+104)
import { batch289Questions } from "./bankbatch289";
questionBank.push(...batch289Questions); // Step 317 batch 290 (+104)
import { batch290Questions } from "./bankbatch290";
questionBank.push(...batch290Questions); // Step 318 batch 291 (+104)
import { batch291Questions } from "./bankbatch291";
questionBank.push(...batch291Questions); // Step 319 batch 292 (+104)
import { batch292Questions } from "./bankbatch292";
questionBank.push(...batch292Questions); // Step 320 batch 293 GRAND REVISION 34 + PWA v29-step320 (+104)
import { batch293Questions } from "./bankbatch293";
questionBank.push(...batch293Questions); // Step 321 batch 294 (+104)
import { batch294Questions } from "./bankbatch294";
questionBank.push(...batch294Questions); // Step 322 batch 295 (+104)
import { batch295Questions } from "./bankbatch295";
questionBank.push(...batch295Questions); // Step 323 batch 296 (+104)
import { batch296Questions } from "./bankbatch296";
questionBank.push(...batch296Questions); // Step 324 batch 297 GRAND REVISION 35 + PWA v30-step324 (+104)
import { batch297Questions } from "./bankbatch297";
questionBank.push(...batch297Questions); // Step 325 batch 298 (+104)
import { batch298Questions } from "./bankbatch298";
questionBank.push(...batch298Questions); // Step 326 batch 299 (+104)
import { batch299Questions } from "./bankbatch299";
questionBank.push(...batch299Questions); // Step 327 batch 300 (+104)
import { batch300Questions } from "./bankbatch300";
questionBank.push(...batch300Questions); // Step 328 batch 301 GRAND REVISION 36 + PWA v31-step328 (+104)
import { batch301Questions } from "./bankbatch301";
questionBank.push(...batch301Questions); // Step 329 batch 302 (+104)
import { batch302Questions } from "./bankbatch302";
questionBank.push(...batch302Questions); // Step 330 batch 303 (+104)
import { batch303Questions } from "./bankbatch303";
questionBank.push(...batch303Questions); // Step 331 batch 304 (+104)
import { batch304Questions } from "./bankbatch304";
questionBank.push(...batch304Questions); // Step 332 batch 305 GRAND REVISION 37 + PWA v32-step332 (+104)
import { batch305Questions } from "./bankbatch305";
questionBank.push(...batch305Questions); // Step 333 batch 306 (+104)
import { batch306Questions } from "./bankbatch306";
questionBank.push(...batch306Questions); // Step 334 batch 307 (+104)
import { batch307Questions } from "./bankbatch307";
questionBank.push(...batch307Questions); // Step 335 batch 308 (+104)
import { batch308Questions } from "./bankbatch308";
questionBank.push(...batch308Questions); // Step 336 batch 309 GRAND REVISION 38 + PWA v33-step336 (+104)
import { batch309Questions } from "./bankbatch309";
questionBank.push(...batch309Questions); // Step 337 batch 310 (+104)
import { batch310Questions } from "./bankbatch310";
questionBank.push(...batch310Questions); // Step 338 batch 311 (+104)
import { batch311Questions } from "./bankbatch311";
questionBank.push(...batch311Questions); // Step 339 batch 312 (+104)
import { batch312Questions } from "./bankbatch312";
questionBank.push(...batch312Questions); // Step 340 batch 313 GRAND REVISION 39 + PWA v34-step340 (+104)
import { batch313Questions } from "./bankbatch313";
questionBank.push(...batch313Questions); // Step 341 batch 314 (+104)
import { batch314Questions } from "./bankbatch314";
questionBank.push(...batch314Questions); // Step 342 batch 315 (+104)
import { batch315Questions } from "./bankbatch315";
questionBank.push(...batch315Questions); // Step 343 batch 316 (+104)
import { batch316Questions } from "./bankbatch316";
questionBank.push(...batch316Questions); // Step 344 batch 317 GRAND REVISION 40 + PWA v35-step344 (+104)
import { batch317Questions } from "./bankbatch317";
questionBank.push(...batch317Questions); // Step 345 batch 318 (+104)
import { batch318Questions } from "./bankbatch318";
questionBank.push(...batch318Questions); // Step 346 batch 319 (+104)
import { batch319Questions } from "./bankbatch319";
questionBank.push(...batch319Questions); // Step 347 batch 320 (+104)
import { batch320Questions } from "./bankbatch320";
questionBank.push(...batch320Questions); // Step 348 batch 321 GRAND REVISION 41 + PWA v36-step348 (+104)
import { batch321Questions } from "./bankbatch321";
questionBank.push(...batch321Questions); // Step 349 batch 322 (+104)
import { batch322Questions } from "./bankbatch322";
questionBank.push(...batch322Questions); // Step 350 batch 323 (+104)
import { batch323Questions } from "./bankbatch323";
questionBank.push(...batch323Questions); // Step 351 batch 324 (+104)
import { batch324Questions } from "./bankbatch324";
questionBank.push(...batch324Questions); // Step 352 batch 325 GRAND REVISION 42 + PWA v37-step352 (+104)
import { batch325Questions } from "./bankbatch325";
questionBank.push(...batch325Questions); // Step 353 batch 326 (+104)
import { batch326Questions } from "./bankbatch326";
questionBank.push(...batch326Questions); // Step 354 batch 327 (+104)
import { batch327Questions } from "./bankbatch327";
questionBank.push(...batch327Questions); // Step 355 batch 328 (+104)
import { batch328Questions } from "./bankbatch328";
questionBank.push(...batch328Questions); // Step 356 batch 329 GRAND REVISION 43 + PWA v38-step356 (+104)
import { batch329Questions } from "./bankbatch329";
questionBank.push(...batch329Questions); // Step 357 batch 330 (+104)
import { batch330Questions } from "./bankbatch330";
questionBank.push(...batch330Questions); // Step 358 batch 331 (+104)
import { batch331Questions } from "./bankbatch331";
questionBank.push(...batch331Questions); // Step 359 batch 332 (+104)
import { batch332Questions } from "./bankbatch332";
questionBank.push(...batch332Questions); // Step 360 batch 333 GRAND REVISION 44 + PWA v39-step360 (+104)
import { batch333Questions } from "./bankbatch333";
questionBank.push(...batch333Questions); // Step 361 batch 334 (+104)
import { batch334Questions } from "./bankbatch334";
questionBank.push(...batch334Questions); // Step 362 batch 335 (+104)
import { batch335Questions } from "./bankbatch335";
questionBank.push(...batch335Questions); // Step 363 batch 336 (+104)
import { batch336Questions } from "./bankbatch336";
questionBank.push(...batch336Questions); // Step 364 batch 337 GRAND REVISION 45 + PWA v40-step364 (+104)
import { batch337Questions } from "./bankbatch337";
questionBank.push(...batch337Questions); // Step 365 batch 338 (+104)
import { batch338Questions } from "./bankbatch338";
questionBank.push(...batch338Questions); // Step 366 batch 339 (+104)
import { batch339Questions } from "./bankbatch339";
questionBank.push(...batch339Questions); // Step 367 batch 340 (+104)
import { batch340Questions } from "./bankbatch340";
questionBank.push(...batch340Questions); // Step 368 batch 341 GRAND REVISION 46 + PWA v41-step368 (+104)
import { batch341Questions } from "./bankbatch341";
questionBank.push(...batch341Questions); // Step 369 batch 342 (+104)
import { batch342Questions } from "./bankbatch342";
questionBank.push(...batch342Questions); // Step 370 batch 343 (+104)
import { batch343Questions } from "./bankbatch343";
questionBank.push(...batch343Questions); // Step 371 batch 344 (+104)
import { batch344Questions } from "./bankbatch344";
questionBank.push(...batch344Questions); // Step 372 batch 345 GRAND REVISION 47 + PWA v42-step372 (+104)
import { batch345Questions } from "./bankbatch345";
questionBank.push(...batch345Questions); // Step 373 batch 346 (+104)
import { batch346Questions } from "./bankbatch346";
questionBank.push(...batch346Questions); // Step 374 batch 347 (+104)
import { batch347Questions } from "./bankbatch347";
questionBank.push(...batch347Questions); // Step 375 batch 348 (+104)
import { batch348Questions } from "./bankbatch348";
questionBank.push(...batch348Questions); // Step 376 batch 349 GRAND REVISION 48 + PWA v43-step376 (+104)
import { batch349Questions } from "./bankbatch349";
questionBank.push(...batch349Questions); // Step 377 batch 350 (+104)
import { batch350Questions } from "./bankbatch350";
questionBank.push(...batch350Questions); // Step 378 batch 351 (+104)
import { batch351Questions } from "./bankbatch351";
questionBank.push(...batch351Questions); // Step 379 batch 352 (+104)
import { batch352Questions } from "./bankbatch352";
questionBank.push(...batch352Questions); // Step 380 batch 353 GRAND REVISION 49 + PWA v44-step380 (+104)
import { batch353Questions } from "./bankbatch353";
questionBank.push(...batch353Questions); // Step 381 batch 354 (+104)
import { batch354Questions } from "./bankbatch354";
questionBank.push(...batch354Questions); // Step 382 batch 355 (+104)
import { batch355Questions } from "./bankbatch355";
questionBank.push(...batch355Questions); // Step 383 batch 356 (+104)
import { batch356Questions } from "./bankbatch356";
questionBank.push(...batch356Questions); // Step 384 batch 357 GRAND REVISION 50 + PWA v45-step384 (+104)
import { batch357Questions } from "./bankbatch357";
questionBank.push(...batch357Questions); // Step 385 batch 358 (+104)
import { batch358Questions } from "./bankbatch358";
questionBank.push(...batch358Questions); // Step 386 batch 359 (+104)
import { batch359Questions } from "./bankbatch359";
questionBank.push(...batch359Questions); // Step 387 batch 360 (+104)
import { batch360Questions } from "./bankbatch360";
questionBank.push(...batch360Questions); // Step 388 batch 361 GRAND REVISION 51 + PWA v46-step388 (+104)
import { batch361Questions } from "./bankbatch361";
questionBank.push(...batch361Questions); // Step 389 batch 362 (+104)
import { batch362Questions } from "./bankbatch362";
questionBank.push(...batch362Questions); // Step 390 batch 363 (+104)
import { batch363Questions } from "./bankbatch363";
questionBank.push(...batch363Questions); // Step 391 batch 364 (+104)
import { batch364Questions } from "./bankbatch364";
questionBank.push(...batch364Questions); // Step 392 batch 365 GRAND REVISION 52 + PWA v47-step392 (+104)
import { batch365Questions } from "./bankbatch365";
questionBank.push(...batch365Questions); // Step 393 batch 366 (+104)
import { batch366Questions } from "./bankbatch366";
questionBank.push(...batch366Questions); // Step 394 batch 367 (+104)
import { batch367Questions } from "./bankbatch367";
questionBank.push(...batch367Questions); // Step 395 batch 368 (+104)
import { batch368Questions } from "./bankbatch368";
questionBank.push(...batch368Questions); // Step 396 batch 369 GRAND REVISION 53 + PWA v48-step396 (+104)
import { batch369Questions } from "./bankbatch369";
questionBank.push(...batch369Questions); // Step 397 batch 370 (+104)
import { batch370Questions } from "./bankbatch370";
questionBank.push(...batch370Questions); // Step 398 batch 371 (+104)
import { batch371Questions } from "./bankbatch371";
questionBank.push(...batch371Questions); // Step 399 batch 372 (+104)
import { batch372Questions } from "./bankbatch372";
questionBank.push(...batch372Questions); // Step 400 batch 373 GRAND REVISION 54 STEP-400 MILESTONE + PWA v49-step400 (+104)
import { batch373Questions } from "./bankbatch373";
questionBank.push(...batch373Questions); // Step 401 batch 374 (+104)
import { batch374Questions } from "./bankbatch374";
questionBank.push(...batch374Questions); // Step 402 batch 375 (+104)
import { batch375Questions } from "./bankbatch375";
questionBank.push(...batch375Questions); // Step 403 batch 376 (+104)
import { batch376Questions } from "./bankbatch376";
questionBank.push(...batch376Questions); // Step 404 batch 377 GRAND REVISION 55 + PWA v50-step404 (+104)
import { batch377Questions } from "./bankbatch377";
questionBank.push(...batch377Questions); // Step 405 batch 378 (+104)
import { batch378Questions } from "./bankbatch378";
questionBank.push(...batch378Questions); // Step 406 batch 379 (+104)
import { batch379Questions } from "./bankbatch379";
questionBank.push(...batch379Questions); // Step 407 batch 380 (+104)
import { batch380Questions } from "./bankbatch380";
questionBank.push(...batch380Questions); // Step 408 batch 381 GRAND REVISION 56 + PWA v51-step408 (+104)
import { batch381Questions } from "./bankbatch381";
questionBank.push(...batch381Questions); // Step 409 batch 382 (+104)
import { batch382Questions } from "./bankbatch382";
questionBank.push(...batch382Questions); // Step 410 batch 383 (+104)
import { batch383Questions } from "./bankbatch383";
questionBank.push(...batch383Questions); // Step 411 batch 384 (+104)
import { batch384Questions } from "./bankbatch384";
questionBank.push(...batch384Questions); // Step 412 batch 385 GRAND REVISION 57 + PWA v52-step412 (+104)
import { batch385Questions } from "./bankbatch385";
questionBank.push(...batch385Questions); // Step 413 batch 386 (+104)
import { batch386Questions } from "./bankbatch386";
questionBank.push(...batch386Questions); // Step 414 batch 387 (+104)
import { batch387Questions } from "./bankbatch387";
questionBank.push(...batch387Questions); // Step 415 batch 388 (+104)
import { batch388Questions } from "./bankbatch388";
questionBank.push(...batch388Questions); // Step 416 batch 389 GRAND REVISION 58 + PWA v53-step416 (+104)
import { batch389Questions } from "./bankbatch389";
questionBank.push(...batch389Questions); // Step 417 batch 390 (+104)
import { batch390Questions } from "./bankbatch390";
questionBank.push(...batch390Questions); // Step 418 batch 391 (+104)
import { batch391Questions } from "./bankbatch391";
questionBank.push(...batch391Questions); // Step 419 batch 392 (+104)
import { batch392Questions } from "./bankbatch392";
questionBank.push(...batch392Questions); // Step 420 batch 393 GRAND REVISION 59 + PWA v54-step420 (+104)
import { batch393Questions } from "./bankbatch393";
questionBank.push(...batch393Questions); // Step 421 batch 394 (+104)
import { batch394Questions } from "./bankbatch394";
questionBank.push(...batch394Questions); // Step 422 batch 395 (+104)
import { batch395Questions } from "./bankbatch395";
questionBank.push(...batch395Questions); // Step 423 batch 396 (+104)
import { batch396Questions } from "./bankbatch396";
questionBank.push(...batch396Questions); // Step 424 batch 397 GRAND REVISION 60 + PWA v55-step424 (+104)
import { batch397Questions } from "./bankbatch397";
questionBank.push(...batch397Questions); // Step 425 batch 398 (+104)
import { batch398Questions } from "./bankbatch398";
questionBank.push(...batch398Questions); // Step 426 batch 399 (+104)
import { batch399Questions } from "./bankbatch399";
questionBank.push(...batch399Questions); // Step 427 batch 400 (+104)
import { batch400Questions } from "./bankbatch400";
questionBank.push(...batch400Questions); // Step 428 batch 401 GRAND REVISION 61 + PWA v56-step428 (+104)
import { batch401Questions } from "./bankbatch401";
questionBank.push(...batch401Questions); // Step 429 batch 402 (+104)
import { batch402Questions } from "./bankbatch402";
questionBank.push(...batch402Questions); // Step 430 batch 403 (+104)
import { batch403Questions } from "./bankbatch403";
questionBank.push(...batch403Questions); // Step 431 batch 404 (+104)
import { batch404Questions } from "./bankbatch404";
questionBank.push(...batch404Questions); // Step 432 batch 405 GRAND REVISION 62 + PWA v57-step432 (+104)
import { batch405Questions } from "./bankbatch405";
questionBank.push(...batch405Questions); // Step 433 batch 406 (+104)
import { batch406Questions } from "./bankbatch406";
questionBank.push(...batch406Questions); // Step 434 batch 407 (+104)
import { batch407Questions } from "./bankbatch407";
questionBank.push(...batch407Questions); // Step 435 batch 408 (+104)
import { batch408Questions } from "./bankbatch408";
questionBank.push(...batch408Questions); // Step 436 batch 409 GRAND REVISION 63 + PWA v58-step436 (+104)
import { batch409Questions } from "./bankbatch409";
questionBank.push(...batch409Questions); // Step 437 batch 410 (+104)
import { batch410Questions } from "./bankbatch410";
questionBank.push(...batch410Questions); // Step 438 batch 411 (+104)
import { batch411Questions } from "./bankbatch411";
questionBank.push(...batch411Questions); // Step 439 batch 412 (+104)
import { batch412Questions } from "./bankbatch412";
questionBank.push(...batch412Questions); // Step 440 batch 413 GRAND REVISION 64 + PWA v59-step440 (+104)
import { batch413Questions } from "./bankbatch413";
questionBank.push(...batch413Questions); // Step 441 batch 414 (+104)
import { batch414Questions } from "./bankbatch414";
questionBank.push(...batch414Questions); // Step 442 batch 415 (+104)
import { batch415Questions } from "./bankbatch415";
questionBank.push(...batch415Questions); // Step 443 batch 416 (+104)
import { batch416Questions } from "./bankbatch416";
questionBank.push(...batch416Questions); // Step 444 batch 417 GRAND REVISION 65 + PWA v60-step444 (+104)
import { batch417Questions } from "./bankbatch417";
questionBank.push(...batch417Questions); // Step 445 batch 418 (+104)
import { batch418Questions } from "./bankbatch418";
questionBank.push(...batch418Questions); // Step 446 batch 419 (+104)
import { batch419Questions } from "./bankbatch419";
questionBank.push(...batch419Questions); // Step 447 batch 420 (+104)
import { batch420Questions } from "./bankbatch420";
questionBank.push(...batch420Questions); // Step 448 batch 421 GRAND REVISION 66 + PWA v61-step448 (+104)
import { batch421Questions } from "./bankbatch421";
questionBank.push(...batch421Questions); // Step 449 batch 422 (+104)
import { batch422Questions } from "./bankbatch422";
questionBank.push(...batch422Questions); // Step 450 batch 423 (+104)
import { batch423Questions } from "./bankbatch423";
questionBank.push(...batch423Questions); // Step 451 batch 424 (+104)
import { batch424Questions } from "./bankbatch424";
questionBank.push(...batch424Questions); // Step 452 batch 425 GRAND REVISION 67 + PWA v62-step452 (+104)
import { batch425Questions } from "./bankbatch425";
questionBank.push(...batch425Questions); // Step 453 batch 426 (+104)
import { batch426Questions } from "./bankbatch426";
questionBank.push(...batch426Questions); // Step 454 batch 427 (+104)
import { batch427Questions } from "./bankbatch427";
questionBank.push(...batch427Questions); // Step 455 batch 428 (+104)
import { batch428Questions } from "./bankbatch428";
questionBank.push(...batch428Questions); // Step 456 batch 429 GRAND REVISION 68 + PWA v63-step456 (+104)
import { batch429Questions } from "./bankbatch429";
questionBank.push(...batch429Questions); // Step 457 batch 430 (+104)
import { batch430Questions } from "./bankbatch430";
questionBank.push(...batch430Questions); // Step 458 batch 431 (+104)
import { batch431Questions } from "./bankbatch431";
questionBank.push(...batch431Questions); // Step 459 batch 432 (+104)
import { batch432Questions } from "./bankbatch432";
questionBank.push(...batch432Questions); // Step 460 batch 433 GRAND REVISION 69 + PWA v64-step460 (+104)
import { batch433Questions } from "./bankbatch433";
questionBank.push(...batch433Questions); // Step 461 batch 434 (+104)
import { batch434Questions } from "./bankbatch434";
questionBank.push(...batch434Questions); // Step 462 batch 435 (+104)
import { batch435Questions } from "./bankbatch435";
questionBank.push(...batch435Questions); // Step 463 batch 436 (+104)
import { batch436Questions } from "./bankbatch436";
questionBank.push(...batch436Questions); // Step 464 batch 437 GRAND REVISION 70 + PWA v65-step464 (+104)
import { batch437Questions } from "./bankbatch437";
questionBank.push(...batch437Questions); // Step 465 batch 438 (+104)
import { batch438Questions } from "./bankbatch438";
questionBank.push(...batch438Questions); // Step 466 batch 439 (+104)
import { batch439Questions } from "./bankbatch439";
questionBank.push(...batch439Questions); // Step 467 batch 440 (+104)
import { batch440Questions } from "./bankbatch440";
questionBank.push(...batch440Questions); // Step 468 batch 441 GRAND REVISION 71 + PWA v66-step468 (+104)
import { batch441Questions } from "./bankbatch441";
questionBank.push(...batch441Questions); // Step 469 batch 442 (+104)
import { batch442Questions } from "./bankbatch442";
questionBank.push(...batch442Questions); // Step 470 batch 443 (+104)
import { batch443Questions } from "./bankbatch443";
questionBank.push(...batch443Questions); // Step 471 batch 444 (+104)
import { batch444Questions } from "./bankbatch444";
questionBank.push(...batch444Questions); // Step 472 batch 445 GRAND REVISION 72 + PWA v67-step472 (+104)
import { batch445Questions } from "./bankbatch445";
questionBank.push(...batch445Questions); // Step 473 batch 446 (+104)
import { batch446Questions } from "./bankbatch446";
questionBank.push(...batch446Questions); // Step 474 batch 447 (+104)
import { batch447Questions } from "./bankbatch447";
questionBank.push(...batch447Questions); // Step 475 batch 448 (+104)
import { batch448Questions } from "./bankbatch448";
questionBank.push(...batch448Questions); // Step 476 batch 449 GRAND REVISION 73 + PWA v68-step476 (+104)
import { batch449Questions } from "./bankbatch449";
questionBank.push(...batch449Questions); // Step 477 batch 450 (+104)
import { batch450Questions } from "./bankbatch450";
questionBank.push(...batch450Questions); // Step 478 batch 451 (+104)
import { batch451Questions } from "./bankbatch451";
questionBank.push(...batch451Questions); // Step 479 batch 452 (+104)
import { batch452Questions } from "./bankbatch452";
questionBank.push(...batch452Questions); // Step 480 batch 453 GRAND REVISION 74 + PWA v69-step480 (+104)
import { batch453Questions } from "./bankbatch453";
questionBank.push(...batch453Questions); // Step 481 batch 454 (+104)
import { batch454Questions } from "./bankbatch454";
questionBank.push(...batch454Questions); // Step 482 batch 455 (+104)
import { batch455Questions } from "./bankbatch455";
questionBank.push(...batch455Questions); // Step 483 batch 456 (+104)
import { batch456Questions } from "./bankbatch456";
questionBank.push(...batch456Questions); // Step 484 batch 457 GRAND REVISION 75 + PWA v70-step484 (+104)
import { batch457Questions } from "./bankbatch457";
questionBank.push(...batch457Questions); // Step 485 batch 458 (+104)
import { batch458Questions } from "./bankbatch458";
questionBank.push(...batch458Questions); // Step 486 batch 459 (+104)
import { batch459Questions } from "./bankbatch459";
questionBank.push(...batch459Questions); // Step 487 batch 460 (+104)
import { batch460Questions } from "./bankbatch460";
questionBank.push(...batch460Questions); // Step 488 batch 461 GRAND REVISION 76 + PWA v71-step488 (+104)
import { batch461Questions } from "./bankbatch461";
questionBank.push(...batch461Questions); // Step 489 batch 462 (+104)
import { batch462Questions } from "./bankbatch462";
questionBank.push(...batch462Questions); // Step 490 batch 463 (+104)
import { batch463Questions } from "./bankbatch463";
questionBank.push(...batch463Questions); // Step 491 batch 464 (+104)
import { batch464Questions } from "./bankbatch464";
questionBank.push(...batch464Questions); // Step 492 batch 465 GRAND REVISION 77 + PWA v72-step492 (+104)
import { batch465Questions } from "./bankbatch465";
questionBank.push(...batch465Questions); // Step 493 batch 466 (+104)
import { batch466Questions } from "./bankbatch466";
questionBank.push(...batch466Questions); // Step 494 batch 467 (+104)
import { batch467Questions } from "./bankbatch467";
questionBank.push(...batch467Questions); // Step 495 batch 468 (+104)
import { batch468Questions } from "./bankbatch468";
questionBank.push(...batch468Questions); // Step 496 batch 469 GRAND REVISION 78 + PWA v73-step496 (+104)
import { batch469Questions } from "./bankbatch469";
questionBank.push(...batch469Questions); // Step 497 batch 470 (+104)
import { batch470Questions } from "./bankbatch470";
questionBank.push(...batch470Questions); // Step 498 batch 471 (+104)
import { batch471Questions } from "./bankbatch471";
questionBank.push(...batch471Questions); // Step 499 batch 472 (+104)
import { batch472Questions } from "./bankbatch472";
questionBank.push(...batch472Questions); // Step 500 batch 473 GRAND REVISION 79 STEP-500 + PWA v74-step500 (+104)
import { batch473Questions } from "./bankbatch473";
questionBank.push(...batch473Questions); // Step 501 batch 474 (+104)
import { batch474Questions } from "./bankbatch474";
questionBank.push(...batch474Questions); // Step 502 batch 475 (+104)
import { batch475Questions } from "./bankbatch475";
questionBank.push(...batch475Questions); // Step 503 batch 476 (+104)
import { batch476Questions } from "./bankbatch476";
questionBank.push(...batch476Questions); // Step 504 batch 477 GRAND REVISION 80 + PWA v75-step504 (+104)
import { batch477Questions } from "./bankbatch477";
questionBank.push(...batch477Questions); // Step 505 batch 478 (+104)
import { batch478Questions } from "./bankbatch478";
questionBank.push(...batch478Questions); // Step 506 batch 479 (+104)
import { batch479Questions } from "./bankbatch479";
questionBank.push(...batch479Questions); // Step 507 batch 480 (+104)
import { batch480Questions } from "./bankbatch480";
questionBank.push(...batch480Questions); // Step 508 batch 481 GRAND REVISION 81 50000-CROSSED + PWA v76-step508 (+104)
import { batch481Questions } from "./bankbatch481";
questionBank.push(...batch481Questions); // Step 509 batch 482 (+104)
import { batch482Questions } from "./bankbatch482";
questionBank.push(...batch482Questions); // Step 510 batch 483 (+104)
import { batch483Questions } from "./bankbatch483";
questionBank.push(...batch483Questions); // Step 511 batch 484 (+104)
import { batch484Questions } from "./bankbatch484";
questionBank.push(...batch484Questions); // Step 512 batch 485 GRAND REVISION 82 + PWA v77-step512 (+104)

// De-duplicate by question text (mock questions are unique, lesson pools unique, but be safe)
import { topicBankQuestions } from "./topicBank";
questionBank.push(...topicBankQuestions); // Bank 2.0 dedicated topic sets (Step 563)
export const bankUnique: BankQ[] = [...new Map(questionBank.map((q) => [q.q, q])).values()];
export const bankSubjects = [...new Set(bankUnique.map((q) => q.subject))];
export const bankTopics = [...new Set(bankUnique.map((q) => q.topic))];

export type PyqExam = { examSlug: string; examName: string; body: string; status: string; modelPaperSlug?: string };
export const pyqExams: PyqExam[] = [
  { examSlug: "wb-police-constable", examName: "WB Police Constable", body: "WBPRB", status: "Paper archive opens with official-paper verification. Till then, train with the PYQ-pattern model paper — questions written to the official syllabus & pattern style, honestly labelled ORIGINAL (not claimed as real PYQ).", modelPaperSlug: "wb-police-free-mock-1" },
  { examSlug: "wbpsc-clerkship", examName: "WBPSC Clerkship", body: "WBPSC", status: "Paper archive opens with official-paper verification. Till then, train with the PYQ-pattern model paper — honestly labelled ORIGINAL.", modelPaperSlug: "clerkship-free-mock-1" },
  { examSlug: "primary-tet", examName: "WB Primary TET", body: "WBBPE", status: "Archive in preparation — papers will be added year-wise with exam, year & official source on every question." },
  { examSlug: "slst-ix-x", examName: "SLST IX–X", body: "WBSSC", status: "Archive in preparation — subject-wise papers with explained solutions." },
  { examSlug: "wbcs", examName: "WBCS Preliminary", body: "WBPSC", status: "Archive in preparation — year-wise prelims papers with detailed explanations." },
  { examSlug: "food-si", examName: "Food SI", body: "WBPSC", status: "Archive in preparation — papers added after official source verification." },
];
