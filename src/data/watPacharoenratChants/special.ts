import { CuratedLesson } from '../../types';
import { buildChantSubtitleLines } from './chantBuilder';

export const WAT_SPECIAL_CHANT_TITLE =
  'Special Chants & Parittas · Wat Pacharoenrat（ปัจจเวกขณ์ · อาการ 32 · เมตตา · ธัมมจักกัปปวัตตนสูตร · ชัยมงคลคาถา）';

export const WAT_SPECIAL_CHANT_ZH_TITLE =
  '特别省思与护卫经全集（五思法 · 32身分 · 慈经与四无量 · 转法轮 · 八大吉祥偈）';

export const WAT_SPECIAL_CHANT_KEY_TERMS = [
  {
    thai: 'กัมมัสสะโกมหิ',
    romanization: 'kam-mát-sàʔ-koo-mìʔ',
    chinese: '我是业的承受者',
    explanation: '五种常省思（Abhiṇhapaccavekkhaṇa）核心：善恶业皆随己身而行',
    shortcutKey: 'K',
  },
  {
    thai: 'เมตตัญจะ',
    romanization: 'mêet-tan-càʔ',
    chinese: '无量慈心（慈经）',
    explanation: 'Karaṇīyamettasutta 核心（含直链 MP3）：如慈母以生命护唯一独子般散播无量慈心',
    shortcutKey: 'M',
  },
  {
    thai: 'อะเวโร',
    romanization: 'ʔàʔ-wee-roo',
    chinese: '愿无怨敌烦恼',
    explanation: '四无量心（Brahmavihāra · 含直链 MP3）：Avero, Abyāpajjho, Anīgho, Sukhī attānaṃ pariharāmi',
    shortcutKey: 'A',
  },
  {
    thai: 'มังคะละมุตตะมัง',
    romanization: 'maŋ-kʰáʔ-láʔ-mút-tàʔ-maŋ',
    chinese: '最胜大吉祥',
    explanation: '大吉祥经（Maṅgalasutta）：不亲近愚人、亲近智者、礼敬应供养者',
    shortcutKey: 'G',
  },
  {
    thai: 'โพชฌังโค',
    romanization: 'pʰôot-cʰaŋ-kʰoo',
    chinese: '七觉支护卫',
    explanation: 'Bojjhaṅgaparitta：念、择法、精进、喜、轻安、定、舍七觉支除病安康',
    shortcutKey: 'B',
  },
  {
    thai: 'ชะยะมังคะลานิ',
    romanization: 'cʰáʔ-jáʔ-maŋ-kʰáʔ-laa-níʔ',
    chinese: '八大胜利吉祥',
    explanation: 'Buddhajayamaṅgalagāthā（Bāhuṃ）：忆念佛陀以十波罗蜜德行战胜八种难境',
    shortcutKey: 'J',
  },
];

export const WAT_SPECIAL_CHANT_SUBTITLES = buildChantSubtitleLines('wat_special', [
  // 1. Abhiṇhapaccavekkhaṇapāṭha (五种常省思)
  {
    pali: 'Jarādhammomhi jaraṃ anatīto.',
    thai: 'ชะราธัมโมมหิ ชะรัง อะนะตีโต',
    chinese: '我乃必定衰老之法性者，无法超越老迈。',
    english: 'I am subject to aging, have not gone beyond aging.',
    dhammaNote: '【特别省思 1 · 五种常省思 Abhiṇhapaccavekkhaṇa（书 p.31–32）】每日省思老、病、死、别离与自业。',
    secondsStart: 0,
    secondsEnd: 8,
  },
  {
    pali: 'Byādhidhammomhi byādhiṃ anatīto.',
    thai: 'พยาธิธัมโมมหิ พยาธิง อะนะตีโต',
    chinese: '我乃必定生病之法性者，无法超越疾病。',
    english: 'I am subject to illness, have not gone beyond illness.',
    secondsStart: 8,
    secondsEnd: 16,
  },
  {
    pali: 'Maraṇadhammomhi maraṇaṃ anatīto.',
    thai: 'มะระณะธัมโมมหิ มะระณัง อะนะตีโต',
    chinese: '我乃必定死亡之法性者，无法超越死亡。',
    english: 'I am subject to death, have not gone beyond death.',
    secondsStart: 16,
    secondsEnd: 24,
  },
  {
    pali: 'Sabbehi me piyehi manāpehi nānābhāvo vinābhāvo.',
    thai: 'สัพเพหิ เม ปิเยหิ มะนาเปหิ นานาภาโว วินาภาโว',
    chinese: '我与一切所喜爱、悦意之人与物，终将乖离各散、彻底别离。',
    english: 'I will grow different, separate from all that is dear and appealing to me.',
    secondsStart: 24,
    secondsEnd: 34,
  },
  {
    pali: 'Kammassakomhi kammadāyādo kammayoni kammabandhu kammapaṭisaraṇo; yaṃ kammaṃ karissāmi kalyāṇaṃ vā pāpakaṃ vā tassa dāyādo bhavissāmi.',
    thai: 'กัมมัสสะโกมหิ กัมมะทายาโท กัมมะโยนิ กัมมะพันธุ กัมมะปะฏิสะระโณ ยัง กัมมัง กะริสสามิ กัลยาณัง วา ปาปะกัง วา ตัสสะ ทายาโท ภะวิสสามิ ฯ',
    chinese: '我是自己业行的承受者，以业为继承、生源、亲眷与依靠；无论我造作善业或恶业，必将亲自承受其果报。',
    english: 'I am the owner of my actions, heir to my actions, born of my actions, related through my actions, and have my actions as my arbitrator. Whatever I do, for good or for evil, to that will I fall heir.',
    secondsStart: 34,
    secondsEnd: 50,
  },

  // 2. Dvattiṃsākārapāṭha (三十二身分)
  {
    pali: 'Atthi imasmiṃ kāye kesā lomā nakhā dantā taco,',
    thai: 'อัตถิ อิมัสมิง กาเย เกสา โลมา นะขา ทันตา ตะโจ',
    chinese: '在此色身之内，仅有：发、毛、爪、齿、皮；',
    english: 'In this very body there are hair of the head, hair of the body, nails, teeth, skin,',
    dhammaNote: '【特别省思 2 · 三十二身分 Dvattiṃsākāra（书 p.33–34）】观身不净与四大无我之基础业处。',
    secondsStart: 50,
    secondsEnd: 60,
  },
  {
    pali: 'Maṃsaṃ nahārū aṭṭhī aṭṭhimiñjaṃ vakkaṃ hadayaṃ yakanaṃ kilomakaṃ pihakaṃ papphāsaṃ,',
    thai: 'มังสัง นะหารู อัฏฐี อัฏฐิมิญชัง วักกัง หะทะยัง ยะกะนัง กิโลมะกัง ปิหะกัง ปัปผาสัง',
    chinese: '肉、筋、骨、骨髓、肾、心、肝、肋膜、脾、肺；',
    english: 'flesh, tendons, bones, bone marrow, kidneys, heart, liver, membranes, spleen, lungs,',
    secondsStart: 60,
    secondsEnd: 74,
  },
  {
    pali: 'Antaṃ antaguṇaṃ udariyaṃ karīsaṃ matthaluṅgaṃ,',
    thai: 'อันตัง อันตะคุณัง อุทะริยัง กะรีสัง มัตถะลุงคัง',
    chinese: '大肠、小肠、胃中宿食、粪便、脑髓；',
    english: 'large intestines, small intestines, gorge, feces, brain,',
    secondsStart: 74,
    secondsEnd: 84,
  },
  {
    pali: 'Pittaṃ semhaṃ pubbo lohitaṃ sedo medo assu vasā kheḷo siṅghāṇikā lasikā muttanti.',
    thai: 'ปิตตัง เสมหัง ปุพโพ โลหิตัง เสโท เมโท อัสสุ วะสา เขโฬ สิงฆาณิกา ละสิกา มุตตันติ ฯ',
    chinese: '胆汁、痰、脓、血、汗、脂、泪、膏、唾、涕、关节滑液、尿，如是三十二身分。',
    english: 'bile, phlegm, pus, blood, sweat, fat, tears, oil, saliva, mucus, oil in the joints, urine.',
    secondsStart: 84,
    secondsEnd: 98,
  },

  // 3. Karaṇīyamettasutta (慈经 · 含直链 MP3)
  {
    pali: 'Karaṇīyamatthakusalena yantaṃ santaṃ padaṃ abhisamecca;',
    thai: 'กะระณียะมัตถะกุสะเลนะ ยันตัง สันตัง ปะทัง อะภิสะเมจจะ',
    chinese: '善巧追求涅槃真实义利者，于体悟彼寂静境地时所应当修习；',
    english: 'This is to be done by one skilled in aims who wants to break through to the state of peace:',
    dhammaNote: '【特别省思 3 · 慈经 Karaṇīyamettasutta（配直链 MP3 音频）】连音提示：karaṇīyaṃ + attha-kusalena。',
    secondsStart: 98,
    secondsEnd: 109,
  },
  {
    pali: 'Sakko ujū ca suhujū ca suvaco cassa mudu anatimānī.',
    thai: 'สักโก อุชู จะ สุหุชู จะ สุวะโจ จัสสะ มุทุ อะนะติมานี',
    chinese: '应当有能力、正直而彻底坦荡、柔和谦逊且不傲慢。',
    english: 'Be capable, upright, & straightforward, easy to instruct, gentle, & not conceited,',
    secondsStart: 109,
    secondsEnd: 120,
  },
  {
    pali: 'Sukhino vā khemino hontu sabbe sattā bhavantu sukhitattā.',
    thai: 'สุขิโน วา เขมิโน โหนตุ สัพเพ สัตตา ภะวันตุ สุขิตัตตา ฯ',
    chinese: '愿一切有情众生皆得安乐、安稳无畏，愿诸众生身心快乐自在！',
    english: 'May all beings be happy, at ease, and secure; may all beings be happy at heart!',
    secondsStart: 120,
    secondsEnd: 132,
  },
  {
    pali: 'Mātā yathā niyaṃ puttaṃ āyusā ekaputtamanurakkhe,',
    thai: 'มาตา ยะถา นิยัง ปุตตัง อายุสา เอกะปุตตะมะนุรักเข',
    chinese: '犹如慈母宁愿倾尽自身生命守护唯一独子一般；',
    english: 'Even as a mother protects with her life her child, her only child,',
    secondsStart: 132,
    secondsEnd: 144,
  },
  {
    pali: 'Evampi sabbabhūtesu mānasaṃ bhāvaye aparimāṇaṃ.',
    thai: 'เอวัมปิ สัพพะภูเตสุ มานะสัง ภาวะเย อะปะริมาณัง ฯ',
    chinese: '如是亦当于一切有情众生修习培育无量无边之慈心。',
    english: 'so with a boundless heart should one cherish all living beings.',
    secondsStart: 144,
    secondsEnd: 155,
  },

  // 4. Brahmavihārapharaṇā (四无量心 · 含直链 MP3)
  {
    pali: 'Ahaṃ sukhito homi niddukkho homi avero homi abyāpajjho homi anīgho homi sukhī attānaṃ pariharāmi.',
    thai: 'อะหัง สุขิโต โหมิ นิททุกโข โหมิ อะเวโร โหมิ อัพยาปัชโฌ โหมิ อะนีโฆ โหมิ สุขี อัตตานัง ปะริหะรามิ ฯ',
    chinese: '愿我幸福快乐，愿我脱离一切痛苦，愿我无有怨敌，愿我无有瞋恚恼害，愿我无诸忧苦灾厄，愿我善护自身恒常安乐。',
    english: 'May I abide in well-being, in freedom from affliction, in freedom from hostility, in freedom from ill-will, in freedom from anxiety, and may I maintain well-being in myself.',
    dhammaNote: '【特别省思 4 · 四无量心遍布颂 Brahmavihāra（配直链 MP3 音频）】先将慈心给予自己，再推及一切有情。',
    secondsStart: 155,
    secondsEnd: 170,
  },
  {
    pali: 'Sabbe sattā sukhitā hontu niddukkhā hontu averā hontu abyāpajjhā hontu anīghā hontu sukhī attānaṃ pariharantu.',
    thai: 'สัพเพ สัตตา สุขิตา โหนตุ นิททุกขา โหนตุ อะเวรา โหนตุ อัพยาปัชฌา โหนตุ อะนีฆา โหนตุ สุขี อัตตานัง ปะริหะรันตุ ฯ',
    chinese: '愿一切众生皆得安乐、离苦、无怨敌、无瞋害、无忧恼，并皆善自照护安乐！',
    english: 'May all living beings abide in well-being, in freedom from affliction, from hostility, from ill-will, from anxiety, and may they maintain well-being in themselves.',
    secondsStart: 170,
    secondsEnd: 185,
  },

  // 5. Tisaraṇagamana (02:50)
  {
    pali: 'Buddhaṃ saraṇaṃ gacchāmi, dhammaṃ saraṇaṃ gacchāmi, saṅghaṃ saraṇaṃ gacchāmi.',
    thai: 'พุทธัง สะระณัง คัจฉามิ ธัมมัง สะระณัง คัจฉามิ สังฆัง สะระณัง คัจฉามิ ฯ',
    chinese: '我皈依佛，我皈依法，我皈依僧。',
    english: 'I go to the Buddha for refuge, I go to the Dhamma for refuge, I go to the Saṅgha for refuge.',
    dhammaNote: '【护卫经 5 · 三皈依 Tisaraṇagamana（合辑精准时间戳 02:50）】接续诵「Dutiyampi...（乃至第二遍）」与「Tatiyampi...（乃至第三遍）」。',
    secondsStart: 185,
    secondsEnd: 196,
  },

  // 6. Namokāraṭṭhakagāthā (06:10) & Namakārasiddhigāthā (07:22)
  {
    pali: 'Namo arahato sammāsambuddhassa mahesino, namo uttamadhammassa svākkhātasseva tenidha.',
    thai: 'นะโม อะระหะโต สัมมาสัมพุทธัสสะ มะเหสิโน นะโม อุตตะมะธัมมัสสะ สวากขาตัสเสวะ เตนิธะ ฯ',
    chinese: '敬礼应供正等正觉大圣仙人，敬礼由彼世尊于此所善说之无上正法。',
    english: 'Homage to the Worthy One, Rightly Self-Awakened Great Seer; homage to the Supreme Dhamma so well-expounded here by Him.',
    dhammaNote: '【护卫经 6 · 礼敬八偈 Namokāraṭṭhakagāthā（合辑 06:10）& 成功礼敬偈 Namakārasiddhigāthā（合辑 07:22）】',
    secondsStart: 196,
    secondsEnd: 210,
  },
  {
    pali: 'Namokārapabhāvena vigacchantu upaddavā, anekā antarāyāpi vinassantu asesato.',
    thai: 'นะโมการะปะภาเวนะ วิคัจฉันตุ อุปัททะวา อะเนกา อันตะรายาปิ วินัสสันตุ อะเสสะโต ฯ',
    chinese: '依此礼敬三宝偈之清净威德力，愿诸灾厄消散退离，一切无量障碍亦悉消灭无余。',
    english: 'Through the power of this homage, may all misfortunes vanish, and may countless dangers completely perish without remainder.',
    secondsStart: 210,
    secondsEnd: 222,
  },

  // 7. Maṅgalasutta (09:48)
  {
    pali: 'Asevanā ca bālānaṃ paṇḍitānañca sevanā, pūjā ca pūjaneyyānaṃ etaṃ maṅgalamuttamaṃ.',
    thai: 'อะเสวะนา จะ พาลานัง ปัณฑิตานัญจะ เสวะนา ปูชา จะ ปูชะเนยยานัง เอตัง มังคะละมุตตะมัง ฯ',
    chinese: '不亲近愚痴恶友、亲近奉事贤善智者、礼敬供养应受敬者，此乃最胜无上大吉祥！',
    english: 'Not to associate with fools, to associate with the wise, and to honor those worthy of honor: this is the highest blessing.',
    dhammaNote: '【护卫经 7 · 大吉祥经 Maṅgalasutta（合辑 09:48）】以「Evam-me sutaṃ...」起诵，明示三十八大吉祥根本。',
    secondsStart: 222,
    secondsEnd: 235,
  },

  // 8. Ratanasutta (12:51 & p.63)
  {
    pali: 'Yānīdha bhūtāni samāgatāni bhummāni vā yāni va antalikkhe,',
    thai: 'ยานีธะ ภูตานิ สะมาคะตานิ ภุมมานิ วา ยานิ วะ อันตะลิกเข',
    chinese: '凡集合于此之地居与虚空诸天神众；',
    english: 'Whatever beings have come together here, whether of the earth or in the sky,',
    dhammaNote: '【护卫经 8 · 宝经 Ratanasutta（书 p.63 / 合辑 12:51）】诵念佛宝、法宝、僧宝真实谛语令一切有情安乐。',
    secondsStart: 235,
    secondsEnd: 247,
  },
  {
    pali: 'Sabbeva bhūtā sumanā bhavantu athopi sakkacca suṇantu bhāsitaṃ.',
    thai: 'สัพเพวะ ภูตา สุมะนา ภะวันตุ อะโถปิ สักกัจจะ สุณันตุ ภาสิตัง ฯ',
    chinese: '愿一切诸众生皆生欢喜善心，并至诚恭敬谛听所宣妙法。',
    english: 'may all beings be glad at heart, and further listen attentively to what is spoken.',
    secondsStart: 247,
    secondsEnd: 259,
  },

  // 9. Dhammacakkappavattanasutta (转法轮经)
  {
    pali: 'Evaṃ me sutaṃ. Ekaṃ samayaṃ bhagavā bārāṇasiyaṃ viharati isipatane migadāye.',
    thai: 'เอวัง เม สุตัง เอกัง สะมะยัง ภะคะวา พาราณะสิยัง วิหะระติ อิสิปะตะเน มิคะทาเย',
    chinese: '如是我闻：一时世尊住于波罗奈斯仙人堕处鹿野苑中。',
    english: 'Thus have I heard. On one occasion the Blessed One was staying near Varanasi in the Deer Park at Isipatana.',
    dhammaNote: '【特别经典 9 · 转法轮经 Dhammacakkappavattanasutta】世尊初转法轮开示中道八正道与四圣谛三转十二行相。',
    secondsStart: 259,
    secondsEnd: 272,
  },
  {
    pali: 'Dveme bhikkhave antā pabbajitena na sevitabbā.',
    thai: 'ทเวเม ภิกขะเว อันตา ปัพพะชิเตนะ นะ เสวิตัพพา',
    chinese: '诸比丘！出家修行者不应亲近奉行此二极端：纵欲乐与自苦行；惟中道八正道能生眼智明觉。',
    english: 'Monks, there are these two extremes that are not to be indulged in by one who has gone forth.',
    secondsStart: 272,
    secondsEnd: 284,
  },

  // 10. Bojjhaṅgaparitta (20:54)
  {
    pali: 'Bojjhaṅgo sati saṅkhāto dhammānaṃ vicayo tathā, viriyam pīti passaddhi bojjhaṅgā ca tathāpare, samādhuppekkha bojjhaṅgā satte te sabbadassinā.',
    thai: 'โพชฌังโค สะติ สังขาโต ธัมมานัง วิจะโย ตะถา วิริยัม ปีติ ปัสสัทธิ โพชฌังคา จะ ตะถาปะเร สะมาธุเปกขะ โพชฌังคา สัตเต เต สัพพะทัสสินา ฯ',
    chinese: '遍知者佛陀所赞七觉支：念、择法、精进、喜、轻安、定与舍觉支；依此真实谛语愿常得平安康泰。',
    english: 'The seven factors of awakening—mindfulness, analysis of qualities, persistence, rapture, calm, concentration, and equanimity—proclaimed by the All-Seeing One.',
    dhammaNote: '【护卫经 10 · 七觉支护卫经 Bojjhaṅgaparitta（合辑 20:54）】忆念佛陀与圣弟子病中闻七觉支而霍然痊愈之法力。',
    secondsStart: 284,
    secondsEnd: 299,
  },

  // 11. Āṭānāṭiyaparitta (23:09)
  {
    pali: 'Vipassī namatthu cakkhumantassa sirīmato, sikhīpi namatthu sabbabhūtānukampino.',
    thai: 'วิปัสสี นะมัตถุ จักขุมันตัสสะ สิรีมะโต สิขีปิ นะมัตถุ สัพพะภูตานุกัมปิโน ฯ',
    chinese: '敬礼具眼吉祥之毗婆尸佛，敬礼哀愍一切众生之尸弃佛（乃至过去七佛护持正法）。',
    english: 'Homage to Vipassī, endowed with vision and glory; homage also to Sikhī, compassionate toward all beings.',
    dhammaNote: '【护卫经 11 · 阿吒囊胝护卫经 Āṭānāṭiyaparitta（合辑 23:09）】敬礼过去七佛：毗婆尸、尸弃、毗舍浮、拘留孙、拘那含牟尼、迦叶、释迦牟尼。',
    secondsStart: 299,
    secondsEnd: 313,
  },

  // 12. Buddhajayamaṅgalagāthā / Bāhuṃ (36:00)
  {
    pali: 'Bāhuṃ sahassamabhinimmitasāvudhantaṃ grīmekhalaṃ uditaghorasenamāraṃ, dānādidhammavidhinā jitavā munindo tantejasā bhavatu te jayamaṅgalāni.',
    thai: 'พาหุง สะหัสสะมะภินิมมิตะสาวุธันตัง ครีเมขะลัง อุทิตะโฆระเสนะมารัง ทานาทิธัมมะวิธินา ชิตะวา มุนินโท ตันเตชะสา ภะวะตุ เต ชะยะมังคะลานิ ฯ',
    chinese: '幻化千臂各执利器、骑乘凶猛巨象率魔军咆哮而来之魔王，大圣法王以布施等波罗蜜德行降伏之；依此威德力，愿胜妙大吉祥恒临予您！',
    english: 'The Lord of Sages conquered Māra—mounted on the elephant Girimekhala with a thousand arms brandishing weapons and a roaring horde—through generosity and virtue. By that power may triumph and blessing be yours!',
    dhammaNote: '【护卫经 12 · 巴利八大胜利吉祥偈 Buddhajayamaṅgalagāthā（合辑 36:00）】连音提示：dānādi-dhamma-vidhinā（以布施等十波罗蜜德行之法）；tantejasā = taṃ + tejasā（依彼威德）。',
    secondsStart: 313,
    secondsEnd: 330,
  },
]);

export const WAT_SPECIAL_CHANT_LESSON: CuratedLesson = {
  id: 'lesson_wat_pacharoenrat_special',
  date: '',
  category: 'chanting',
  title: WAT_SPECIAL_CHANT_TITLE,
  chineseTitle: WAT_SPECIAL_CHANT_ZH_TITLE,
  speaker: 'Wat Pacharoenrat《Buddhist Chants (Pali-Thai-English)》· 护卫经与特别省思全集',
  source: 'Wat Pacharoenrat 唱诵集 p.31–64（含直链 MP3 与护卫经合辑精准秒级时间戳）· 巴利原文为主、泰语为辅',
  thaiVideoUrl: 'https://www.youtube.com/watch?v=O8jwW5HEVWw',
  chineseVideoUrl: '',
  thaiVideoId: 'O8jwW5HEVWw',
  chineseVideoId: '',
  defaultOffsetSeconds: 0.0,
  totalSentences: WAT_SPECIAL_CHANT_SUBTITLES.length,
  curationType: 'official',
  alignedBy: '巴利原典与秒级时间戳精校',
  tags: [],
  keyTerms: WAT_SPECIAL_CHANT_KEY_TERMS,
  subtitles: WAT_SPECIAL_CHANT_SUBTITLES,
  mediaLinks: [
    // 2 direct playable MP3 streams
    {
      id: 'special_mp3_metta',
      label: '慈经 Karaṇīyamettasutta（直链 MP3 音频）',
      kind: 'mp3',
      url: 'https://scdd.sfo2.cdn.digitaloceanspaces.com/uploads/original/2X/7/7f38078eb09862a9302a82c086cda84351359b40.mp3',
      description: '可直接站内试听或加载至主音频播放器的巴利慈经音频流',
    },
    {
      id: 'special_mp3_brahmavihara',
      label: '四无量心 Brahmavihāra（直链 MP3 音频）',
      kind: 'mp3',
      url: 'https://scdd.sfo2.cdn.digitaloceanspaces.com/uploads/original/2X/e/edb897a65c5d3533e7f9d8ac1a1fa5c1a270474e.mp3',
      description: '可直接站内试听或加载至主音频播放器的四无量心音频流',
    },
    // Main compilation + 8 exact timestamps
    {
      id: 'special_yt_compilation',
      label: '护卫经合辑完整版（僧王寺传统诵本）',
      kind: 'youtube',
      url: 'https://www.youtube.com/watch?v=O8jwW5HEVWw',
      description: '完整护卫经合辑，下方 8 个时间点可空降对应经文段落',
      isPrimary: true,
    },
    {
      id: 'special_t_tisarana',
      label: '02:50 三皈依 Tisaraṇagamana',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=O8jwW5HEVWw&t=170s',
      startSeconds: 170,
    },
    {
      id: 'special_t_namokara',
      label: '06:10 礼敬八偈 Namokāraṭṭhakagāthā',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=O8jwW5HEVWw&t=370s',
      startSeconds: 370,
    },
    {
      id: 'special_t_namakarasiddhi',
      label: '07:22 成功礼敬偈 Namakārasiddhigāthā',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=O8jwW5HEVWw&t=442s',
      startSeconds: 442,
    },
    {
      id: 'special_t_mangala',
      label: '09:48 吉祥经 Maṅgalasutta',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=O8jwW5HEVWw&t=588s',
      startSeconds: 588,
    },
    {
      id: 'special_t_ratana',
      label: '12:51 宝经 Ratanasutta',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=O8jwW5HEVWw&t=771s',
      startSeconds: 771,
    },
    {
      id: 'special_t_bojjhanga',
      label: '20:54 七觉支护卫经 Bojjhaṅgaparitta',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=O8jwW5HEVWw&t=1254s',
      startSeconds: 1254,
    },
    {
      id: 'special_t_atanatiya',
      label: '23:09 阿吒囊胝护卫经 Āṭānāṭiyaparitta',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=O8jwW5HEVWw&t=1389s',
      startSeconds: 1389,
    },
    {
      id: 'special_t_jayamangala',
      label: '36:00 巴利八大胜利吉祥偈 Bāhuṃ',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=O8jwW5HEVWw&t=2160s',
      startSeconds: 2160,
    },
    // Standalone sutta videos
    {
      id: 'special_yt_abhinha_a',
      label: '五种常省思 Abhiṇhapaccavekkhaṇa A',
      kind: 'youtube',
      url: 'https://www.youtube.com/watch?v=d2GnmQDAHwc',
    },
    {
      id: 'special_yt_abhinha_b',
      label: '五种常省思 Abhiṇhapaccavekkhaṇa B',
      kind: 'youtube',
      url: 'https://www.youtube.com/watch?v=9dTudCbqiIc',
    },
    {
      id: 'special_yt_32parts',
      label: '三十二身分 Dvattiṃsākārapāṭha',
      kind: 'youtube',
      url: 'https://www.youtube.com/watch?v=4hDKFeGNCC8',
    },
    {
      id: 'special_yt_dhammacakka_full',
      label: '转法轮经 Dhammacakkappavattanasutta',
      kind: 'youtube',
      url: 'https://www.youtube.com/watch?v=3_v11__2J-k',
    },
    {
      id: 'special_yt_dhammacakka_1x',
      label: '转法轮经（1遍标准清晰版）',
      kind: 'youtube',
      url: 'https://www.youtube.com/watch?v=vfqvWM2get8',
    },
    {
      id: 'special_yt_ratana_solo',
      label: '宝经 Ratanasutta（书 p.63 独立版）',
      kind: 'youtube',
      url: 'https://www.youtube.com/watch?v=3Vpkke4W7r8',
    },
    {
      id: 'special_ref_temple',
      label: 'Wat Pacharoenrat 本寺官网',
      kind: 'reference',
      url: 'https://www.watpacharoenrat.org/',
    },
  ],
};
