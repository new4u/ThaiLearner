import { CuratedLesson } from '../../types';
import { buildChantSubtitleLines } from './chantBuilder';

export const INVITATION_TO_DEVAS_TITLE =
  'Devatārādhana · Invitation to the Devas（เทวตาอาราธนา · ชุมนุมเทวดา）';

export const INVITATION_TO_DEVAS_ZH_TITLE =
  '邀请天神集会护持（巴利原文 · 泰语为辅）';

export const INVITATION_TO_DEVAS_KEY_TERMS = [
  {
    thai: 'ผะริต๎วานะ',
    romanization: 'pʰàʔ-rít-tʰàʔ-waa-náʔ',
    chinese: '把慈悲善意散播开来之后',
    explanation: '巴利语 Pharitvāna（词根 √phar 充满散播 + -tvāna 连续分词）：祈请大德先向一切众生遍洒慈爱，然后再诵护卫经',
    shortcutKey: 'P',
  },
  {
    thai: 'จักกะวาเฬสุ',
    romanization: 'càk-kàʔ-waa-lee-sùʔ',
    chinese: '在十方所有大千世界里',
    explanation: '巴利语 Cakkavāḷesu（位格复数 -esu）：召唤十方三千大千世界里的一切天人与护法善神',
    shortcutKey: 'C',
  },
  {
    thai: 'สัทธัมมัง',
    romanization: 'sàt-tʰam-maŋ',
    chinese: '真实管用的正法规律',
    explanation: '巴利语 Saddhammaṃ（sat 真善 + dhamma 真理规律）：能带给众生生天福报与彻底解脱苦海的无上真理',
    shortcutKey: 'S',
  },
  {
    thai: 'ภุมมา',
    romanization: 'pʰum-maa',
    chinese: '守护大地的地居天神',
    explanation: '巴利语 Bhummā：护持高山、林野、精舍、宅邸与村落田野的大地天神、夜叉、乾闼婆与龙族众生',
    shortcutKey: 'B',
  },
  {
    thai: 'สาธะโว',
    romanization: 'sǎa-tʰáʔ-woo',
    chinese: '各位善良的听法长者与贤善生命',
    explanation: '巴利语 Sādhavo（sādhu 善好/贤善者，复数呼格）：诚挚邀请心地纯良的听法大众与护法天神',
    shortcutKey: 'D',
  },
  {
    thai: 'ธัมมัสสะวะนะกาโล',
    romanization: 'tʰam-mát-sàʔ-wáʔ-náʔ-kaa-loo',
    chinese: '现在正是听闻正法的大好时机',
    explanation: '巴利语 Dhammassavana-kālo ayam-bhadantā（×3）：正式向天地众生宣告闻法共修开始',
    shortcutKey: 'K',
  },
];

export const INVITATION_TO_DEVAS_SUBTITLES = buildChantSubtitleLines('devas', [
  // 第一段：Paritta 祈请导引（Pharitvāna mettaṃ）
  {
    pali: 'Pharitvāna mettaṃ samettā bhadantā,',
    thai: 'ผะริต๎วานะ เมตตัง สะเมตตา ภะทันตา',
    chinese: '满怀慈悲善意的各位大德尊者们；',
    english: 'Having spread goodwill, benevolent venerable ones,',
    dhammaNote:
      '【词根与组合拆解】pharitvāna ← 词根 √phar（遍满、散播）+ -tvāna（连续分词：在做完……之后）；mettaṃ ← 词根 √mit（友爱、慈心，宾格）；samettā ← sa-（具备）+ mettā（慈心），指满怀善意友爱的人；bhadantā ← 呼格复数，指各位值得尊敬的大德长者。',
    secondsStart: 0,
    secondsEnd: 10,
  },
  {
    pali: 'Avikkhitta-cittā parittaṃ bhaṇantu.',
    thai: 'อะวิกขิตตะจิตตา ปะริตตัง ภะณันตุ ฯ',
    chinese: '请大家收住胡思乱想的心念，安安心心地一同来诵读护卫经。',
    english: 'please recite the protection with unscattered minds.',
    dhammaNote:
      '【词根与组合拆解】avikkhitta-cittā ← a-（不、无）+ vi-（分开散开）+ √khip（抛掷、扔）+ -ta（过去分词：被扔散的），合起来表示收敛精神、心念不散乱（citta 心）；parittaṃ ← pari-（周全、围绕）+ √tā（保护护卫）；bhaṇantu ← 词根 √bhaṇ（诵念、宣讲）+ -antu（第三人称复数祈使式）。',
    secondsStart: 10,
    secondsEnd: 18,
  },

  // 第二段：十方世界天神集会偈（Samantā cakkavāḷesu）
  {
    pali: 'Samantā cakkavāḷesu, atrāgacchantu devatā;',
    thai: 'สะมันตา จักกะวาเฬสุ อัตราคัจฉันตุ เทวะตา',
    chinese: '分布在十方大千世界里的所有天神们，请都来到这里；',
    english: 'From all the world-systems around, may the devas come here;',
    dhammaNote:
      '【词根与组合拆解】samantā ← saṃ- + anta（周遭四面八方）；cakkavāḷesu ← cakka（轮）+ vāḷa（围栏、空间边界）+ -esu（位格复数：在各个轮围世界里）；atrāgacchantu ← atra（在此处）+ ā-（朝向此处）+ √gam（走、来）+ -antu（请到来）；devatā ← 词根 √div（发光、照亮天界，天神天人）。',
    secondsStart: 18,
    secondsEnd: 26,
  },
  {
    pali: 'Saddhammaṃ muni-rājassa, suṇantu sagga-mokkhadam.',
    thai: 'สัทธัมมัง มุนิราชัสสะ สุณันตุ สัคคะโมกขะทัง ฯ',
    chinese: '请大家共同来听大圣法王佛陀所说的真实教导，它能带来生天福报，更能带人彻底解脱苦海。',
    english: 'may they listen to the true Dhamma of the King of Sages, which bestows heaven and liberation.',
    dhammaNote:
      '【词根与组合拆解】saddhammaṃ ← sat（真实真善）+ dhamma（规律真理）；muni-rājassa ← muni（沉默觉悟的牟尼圣人）+ rāja（王者）+ -ssa（属格：圣法王佛陀的）；suṇantu ← 词根 √su（听闻）+ -antu（请听！）；sagga-mokkhadaṃ ← sagga（善趣天界）+ mokkha（解脱苦海，√muc）+ -da（词根 √dā 施予给予）。',
    secondsStart: 26,
    secondsEnd: 35,
  },

  // 第三段：三界四方集会召唤偈（Sagge kāme ca rūpe）
  {
    pali: "Sagge kāme ca rūpe giri-sikhara-taṭe c'antalikkhe vimāne,",
    thai: 'สัคเค กาเม จะ รูเป คิริสิขะระตะเฏ จันตะลิกเข วิมาเน',
    chinese: '不管你们是住在欲界天、色界天，还是住在高山巅峰崖壁、或是虚空的华丽宫殿里；',
    english: 'In heaven, in the realms of sense and form, on mountain peaks and cliffs, in heavenly mansions in the sky,',
    dhammaNote:
      "【词根与组合拆解】七重位格 -e：sagge（在天界，√sraj 散发光明）+ kāme（在欲界天）+ rūpe（在色界天，√rūp）+ giri-sikhara-taṭe（giri 高山 + sikhara 山峰 + taṭe 悬崖陡坡）+ c'antalikkhe（ca 和 + antalikkhe 虚空之中）+ vimāne（在飞腾天宫楼阁里，vi- + √mā 丈量筑造）。",
    secondsStart: 35,
    secondsEnd: 50,
  },
  {
    pali: 'Dīpe raṭṭhe ca gāme taru-vana-gahane geha-vatthumhi khette;',
    thai: 'ทีเป รัฏเฐ จะ คาเม ตะรุวะนะคะหะเน เคหะวัตถุมหิ เขตเต',
    chinese: '或者住在海岛孤屿、城镇邦国、乡村农庄、大树密林、房舍院落与田野地头；',
    english: 'on islands, in countries and towns, in groves and thick forests, in dwellings and fields;',
    dhammaNote:
      '【词根与组合拆解】dīpe（在海岛陆地）+ raṭṭhe（在国家邦国，√rāj）+ gāme（在村庄部落）+ taru-vana-gahane（taru 大树木 + vana 森林 + gahana 茂密深邃之处）+ geha-vatthumhi（geha 住宅房子 + vatthu 基地地基 + -mhi 古位格词尾：在宅邸庄园里）+ khette（在田地庄稼原野，√kṣi 居住播种）。',
    secondsStart: 50,
    secondsEnd: 64,
  },
  {
    pali: "Bhummā c'āyantu devā jala-thala-visame yakkha-gandhabba-nāgā,",
    thai: 'ภุมมา จายันตุ เทวา ชะละถะละวิสะเม ยักขะคันทัพพะนาคา',
    chinese: '以及居住在大地上的天神、江河陆地险阻之处的夜叉、乾闼婆和龙族众生，愿大家都一同前来；',
    english: 'may the earth-bound devas come, and the yakkhas, gandhabbas, and nāgas dwelling in uneven places of water and land;',
    dhammaNote:
      "【词根与组合拆解】bhummā ← 词根 √bhū（大地土石居留之神）+ c'āyantu（ca 也 + ā-√yā 愿快快到来）+ devā（天神众）+ jala-thala-visame（jala 水流沼泽 + thala 干燥陆地 + visama 高低不平险阻之处）+ yakkha-gandhabba-nāgā（yakkha 护法夜叉 + gandhabba 寻香音乐天神 + nāga 龙族水族龙王）。",
    secondsStart: 64,
    secondsEnd: 76,
  },
  {
    pali: 'Tiṭṭhantā santike yaṃ muni-vara-vacanaṃ sādhavo me suṇantu.',
    thai: 'ติฏฐันตา สันติเก ยัง มุนิวะระวะจะนัง สาธะโว เม สุณันตุ ฯ',
    chinese: '已经在跟前站好的各位善良生命，请认真听我诵念这位至高圣者亲口说出的珍贵法语。',
    english: 'standing nearby, may those good beings listen to these words of the supreme Sage recited by me.',
    dhammaNote:
      '【词根与组合拆解】tiṭṭhantā ← 词根 √ṭhā（站立、安住，现在分词复数：站在此地的人们）；santike ← sam- + anta（在跟前近处）；yaṃ（凡所……）；muni-vara-vacanaṃ ← muni（牟尼觉者）+ vara（最殊胜高贵的）+ vacana（言语教导，√vac 说话）；sādhavo ← sādhu（善良贤善者，复数呼格）；me（由我所诵的）；suṇantu（请大家倾听！）。',
    secondsStart: 76,
    secondsEnd: 88,
  },
  {
    pali: 'Dhammassavana-kālo ayam-bhadantā. (×3)',
    thai: 'ธัมมัสสะวะนะกาโล อะยัมภะทันตา ฯ (3 จบ)',
    chinese: '各位大德，现在正是听闻佛法的大好时机！（共诵三遍）',
    english: 'This is the time for listening to the Dhamma, O Venerable Ones! (recited three times)',
    dhammaNote:
      '【词根与组合拆解】dhammassavana-kālo ← dhamma（佛法真理）+ savana（√su 听闻闻法）+ kāla（大好时机时刻，主格 -o）；ayam-bhadantā ← ayaṃ（这一个时辰）+ bhadantā（各位大德尊者）。泰式寺院仪轨中连诵三遍，全场肃静，开启正式诵经开示。',
    secondsStart: 88,
    secondsEnd: 105,
  },
]);

export const INVITATION_TO_DEVAS_LESSON: CuratedLesson = {
  id: 'invitation_to_devas',
  date: '',
  title: INVITATION_TO_DEVAS_TITLE,
  chineseTitle: INVITATION_TO_DEVAS_ZH_TITLE,
  speaker: 'Wat Pacharoenrat《Buddhist Chants (Pali-Thai-English)》· 泰式上座部传统',
  source: 'Wat Pacharoenrat 唱诵集 p.55（Jumnum Devata / เทวตาอาราธนา）· 9遍背诵版配准',
  thaiVideoUrl: 'https://www.youtube.com/watch?v=Q8XvClAiBtM',
  chineseVideoUrl: '',
  thaiVideoId: 'Q8XvClAiBtM',
  chineseVideoId: '',
  defaultOffsetSeconds: 0.0,
  totalSentences: INVITATION_TO_DEVAS_SUBTITLES.length,
  curationType: 'official',
  alignedBy: '巴利真词根拆解与纯白话精校 · 9遍跟读时间轴',
  tags: [],
  keyTerms: INVITATION_TO_DEVAS_KEY_TERMS,
  subtitles: INVITATION_TO_DEVAS_SUBTITLES,
  mediaLinks: [
    {
      id: 'devas_yt_9x_primary',
      label: '9 遍跟读背诵精校版（全集 16 分钟 · 当前主音画）',
      kind: 'youtube',
      url: 'https://www.youtube.com/watch?v=Q8XvClAiBtM',
      description: 'บทสวดชุมนุมเทวดา 9 จบ (ผะริตวานะ เมตตัง สะเมตตา) 清晰背诵练习视频',
      isPrimary: true,
    },
    {
      id: 'devas_r1',
      label: '第 1 遍 (00:00) · 前导起诵',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=Q8XvClAiBtM&t=0s',
      startSeconds: 0,
      description: '第 1 遍完整诵念（含 Pharitvāna 前导与 Sagge 主颂）',
    },
    {
      id: 'devas_r2',
      label: '第 2 遍 (02:00) · 渐进熟稔',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=Q8XvClAiBtM&t=120s',
      startSeconds: 120,
      description: '第 2 遍起诵点',
    },
    {
      id: 'devas_r3',
      label: '第 3 遍 (04:00) · 渐入佳境',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=Q8XvClAiBtM&t=240s',
      startSeconds: 240,
      description: '第 3 遍起诵点',
    },
    {
      id: 'devas_r4',
      label: '第 4 遍 (06:00) · 音韵畅达',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=Q8XvClAiBtM&t=360s',
      startSeconds: 360,
      description: '第 4 遍起诵点',
    },
    {
      id: 'devas_r5',
      label: '第 5 遍 (07:13) · 心念安住',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=Q8XvClAiBtM&t=433s',
      startSeconds: 433,
      description: '第 5 遍起诵点',
    },
    {
      id: 'devas_r6',
      label: '第 6 遍 (09:00) · 气定神凝',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=Q8XvClAiBtM&t=540s',
      startSeconds: 540,
      description: '第 6 遍起诵点',
    },
    {
      id: 'devas_r7',
      label: '第 7 遍 (11:00) · 纯熟诵念',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=Q8XvClAiBtM&t=660s',
      startSeconds: 660,
      description: '第 7 遍起诵点',
    },
    {
      id: 'devas_r8',
      label: '第 8 遍 (13:00) · 默记无碍',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=Q8XvClAiBtM&t=780s',
      startSeconds: 780,
      description: '第 8 遍起诵点',
    },
    {
      id: 'devas_r9',
      label: '第 9 遍 (15:00) · 功德圆满',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=Q8XvClAiBtM&t=900s',
      startSeconds: 900,
      description: '第 9 遍起诵点，9 遍背诵圆满',
    },
    {
      id: 'devas_yt_3melodies',
      label: '3 种泰式传统曲调示范（含完整 Sagge）',
      kind: 'youtube',
      url: 'https://www.youtube.com/watch?v=oTDsibHYoks',
      description: '完整呈现泰式诵经三种传统韵调与 Sagge 经文',
    },
    {
      id: 'devas_yt_thai_sub',
      label: '标准泰语字幕版（Sagge kāme ca rūpe）',
      kind: 'youtube',
      url: 'https://www.youtube.com/watch?v=AsC4fF37430',
      description: '清晰巴利+泰语大字对照字幕版',
    },
    {
      id: 'devas_yt_9x_b',
      label: '9 遍诵习备用版（Pharitvāna · Sagge）',
      kind: 'youtube',
      url: 'https://www.youtube.com/watch?v=lowRalTDiR8',
      description: '清晰慢速九遍背诵参考',
    },
    {
      id: 'devas_yt_compilation_t40',
      label: '僧王寺经典合辑空降 00:40 邀请天神段落',
      kind: 'youtube_timestamp',
      url: 'https://www.youtube.com/watch?v=O8jwW5HEVWw&t=40s',
      startSeconds: 40,
      description: '直达合辑第 40 秒邀请天神正式起诵处',
    },
  ],
};
