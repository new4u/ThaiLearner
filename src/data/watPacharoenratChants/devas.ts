import { CuratedLesson } from '../../types';
import { buildChantSubtitleLines } from './chantBuilder';

export const INVITATION_TO_DEVAS_TITLE =
  'An Invitation to the Devas ❖ Buddhist Chanting with Pāli & English Text ❖';

export const INVITATION_TO_DEVAS_ZH_TITLE =
  '邀请天神（巴利原文 · 屏幕英汉对照）';

export const INVITATION_TO_DEVAS_KEY_TERMS = [
  {
    thai: 'สะมันตา',
    romanization: 'sàʔ-man-taa',
    chinese: '从十方周遭一切处',
    explanation: '巴利语 Samantā（saṃ- + anta 边际）：由领诵于 00:00 起腔，召唤十方大千世界诸天神众',
    shortcutKey: 'A',
  },
  {
    thai: 'จักกะวาเฬสุ',
    romanization: 'càk-kàʔ-waa-lee-sùʔ',
    chinese: '于诸轮围世界之中',
    explanation: '巴利语 Cakkavāḷesu（cakka 轮 + vāḷa 围 + 位格复数 -esu）：诸大千世界之中',
    shortcutKey: 'C',
  },
  {
    thai: 'สัทธัมมัง',
    romanization: 'sàt-tʰam-maŋ',
    chinese: '真实妙法（正法）',
    explanation: '巴利语 Saddhammaṃ（sat 真善 + dhamma 正法）：能引生善趣天界与究竟解脱的无上妙法',
    shortcutKey: 'S',
  },
  {
    thai: 'ภุมมา',
    romanization: 'pʰum-maa',
    chinese: '地居诸天',
    explanation: '巴利语 Bhummā（bhūmi 大地派生形容词）：依止大地而住的天神、夜叉、乾闼婆与龙众',
    shortcutKey: 'B',
  },
  {
    thai: 'สาธะโว',
    romanization: 'sǎa-tʰáʔ-woo',
    chinese: '诸位贤善者',
    explanation: '巴利语 Sādhavo（sādhu 贤善者之复数呼格）：祈请安住近处的贤善有情欣然谛听佛语',
    shortcutKey: 'D',
  },
  {
    thai: 'ธัมมัสสะวะนะกาโล',
    romanization: 'tʰam-mát-sàʔ-wáʔ-náʔ-kaa-loo',
    chinese: '听闻正法之时',
    explanation: '巴利语 Dhammassavana-kālo ayam-bhadantā（连诵三遍）：向诸大德宣告闻法共修之时刻已至',
    shortcutKey: 'K',
  },
];

export const INVITATION_TO_DEVAS_SUBTITLES = buildChantSubtitleLines('devas', [
  {
    pali: 'Samantā cakkavāḷesu, atrāgacchantu devatā:',
    thai: 'สะมันตา จักกะวาเฬสุ อัตราคัจฉันตุ เทวะตา',
    chinese: '愿十方诸轮围世界中的一切天神，皆莅临至此。',
    english: 'From all universes may the devas come here.',
    dhammaNote:
      '【第 1 句 · 起诵邀请（00:00 领诵 Samantā，00:07 众声接诵 …tā cakkavāḷesu atrāgacchantu devatā）】samantā ← saṃ- + anta（周遍四方）；cakkavāḷesu ← cakka（轮）+ vāḷa（铁围）+ -esu（位格复数）；atrāgacchantu ← atra（此处）+ ā-√gam（前来）+ -antu（祈使复数）；devatā ← √div（光明诸天）。',
    secondsStart: 0,
    secondsEnd: 18,
  },
  {
    pali: 'Saddhammaṃ muni-rājassa, suṇantu sagga-mokkhadaṃ.',
    thai: 'สัทธัมมัง มุนิราชัสสะ สุณันตุ สัคคะโมกขะทัง ฯ',
    chinese: '愿皆谛听大圣法王（佛陀）所宣说、能赐予善趣天界与究竟解脱的真实正法。',
    english: 'May they listen to the True Dhamma of the King of Sages, leading to heaven and emancipation.',
    dhammaNote:
      '【词根与语法拆解】saddhammaṃ ← sat（真善）+ dhamma（正法，业格）；muni-rājassa ← muni（大圣牟尼）+ rāja（王）+ -ssa（属格「佛陀之」）；suṇantu ← √su（听闻）+ -antu（请谛听）；sagga-mokkhadaṃ ← sagga（天界善趣）+ mokkha（√muc 解脱）+ -da（√dā 施予导至）。',
    secondsStart: 18,
    secondsEnd: 28,
  },
  {
    pali: 'Sagge kāme ca rūpe,',
    thai: 'สัคเค กาเม จะ รูเป',
    chinese: '安住于天界——欲界天与色界梵天中的诸天，',
    english: 'Those in the heavens of sensuality and form,',
    dhammaNote:
      '【词根与语法拆解】sagge（sagga 天界，位格 -e）；kāme（kāma 欲界六天，位格 -e）；ca（以及）；rūpe（rūpa 色界诸禅天，位格 -e）。此处开始以连续位格礼请三界各处天神。',
    secondsStart: 28,
    secondsEnd: 36,
  },
  {
    pali: 'Giri-sikharataṭe cantalikkhe vimāne,',
    thai: 'คิริสิขะระตะเฏ จันตะลิกเข วิมาเน',
    chinese: '以及安住于高山巅峰、悬崖峭壁与虚空天宫殿阁中的天神；',
    english: 'on peaks and mountain precipices, in palaces floating in the sky,',
    dhammaNote:
      '【词根与语法拆解】giri-sikharataṭe ← giri（高山）+ sikhara（峰顶）+ taṭa（悬崖陡坡）+ -e（位格）；cantalikkhe ← 连音 ca（及）+ antalikkha（虚空）+ -e；vimāne ← vi- + √mā（精巧建造的诸天宫殿）+ -e。',
    secondsStart: 36,
    secondsEnd: 47,
  },
  {
    pali: 'Dīpe raṭṭhe ca gāme, taruvana-gahane',
    thai: 'ทีเป รัฏเฐ จะ คาเม ตะรุวะนะคะหะเน',
    chinese: '安住于海岛洲渚、邦国、村镇，以及大树林野与深密丛林之中的神祇，',
    english: 'in islands, countries, and towns, in groves of trees and thickets,',
    dhammaNote:
      '【词根与语法拆解】dīpe（海岛洲渚）；raṭṭhe（√rāj 邦国领土）；gāme（村镇聚落）；taruvana-gahane ← taru（大树）+ vana（林野）+ gahana（深密之处）。均采用单数位格 -e（在……之中）。',
    secondsStart: 47,
    secondsEnd: 56,
  },
  {
    pali: 'geha-vatthumhi khette;',
    thai: 'เคหะวัตถุมหิ เขตเต',
    chinese: '以及安住于房屋宅基与田野原野之处的神明；',
    english: 'around homesites and fields.',
    dhammaNote:
      '【词根与语法拆解】geha-vatthumhi ← geha（房舍屋宅）+ vatthu（地基处所）+ 古巴利语位格词尾 -mhi（于……之中）；khette ← khetta（√kṣi 田地原野）+ 位格 -e。',
    secondsStart: 56,
    secondsEnd: 62,
  },
  {
    pali: 'Bhummā cāyantu devā, jala-thala-visame yakkha-gandhabba-nāgā,',
    thai: 'ภุมมา จายันตุ เทวา ชะละถะละวิสะเม ยักขะคันทัพพะนาคา',
    chinese: '以及栖居于大地、水域陆地与险峻幽僻之处的地居天神、夜叉、乾闼婆与龙众，愿皆一同前来；',
    english: 'And the earth devas, spirits, heavenly minstrels, and nagas, in water, on land, in badlands',
    dhammaNote:
      '【词根与语法拆解】bhummā ← bhūmi（大地，地居天众）；cāyantu ← ca（亦）+ ā-√yā（前来）+ -antu；jala-thala-visame ← jala（水）+ thala（陆）+ visama（不平坦险阻处）；yakkha-gandhabba-nāgā ← 夜叉、乾闼婆（天乐香神）与龙族并列复合词。',
    secondsStart: 62,
    secondsEnd: 79,
  },
  {
    pali: 'Tiṭṭhantā santike yaṃ, muni-vara-vacanaṃ sādhavo me suṇantu.',
    thai: 'ติฏฐันตา สันติเก ยัง มุนิวะระวะจะนัง สาธะโว เม สุณันตุ ฯ',
    chinese: '并驻足于近旁的诸位贤善众生，请欢喜随顺、专心谛听我所诵念的至胜圣者（佛陀）之法语。',
    english: 'and nearby: May they come and listen with approval, as I recite the word of the excellent sage.',
    dhammaNote:
      '【词根与语法拆解】tiṭṭhantā ← √ṭhā（站立安住，现在分词复数）；santike（于近旁跟前）；yaṃ（所诵之……）；muni-vara-vacanaṃ ← muni（圣者）+ vara（最胜）+ vacana（言教）；sādhavo（sādhu 诸贤善者，复数呼格）；me（由我所诵）；suṇantu（请谛听）。',
    secondsStart: 79,
    secondsEnd: 97,
  },
  {
    pali: 'Dhammassavana-kālo ayam-bhadantā.',
    thai: 'ธัมมัสสะวะนะกาโล อะยัมภะทันตา ฯ',
    chinese: '各位尊贵大德，此刻正是听闻正法之时！（第 1 遍）',
    english: 'This is the time to listen to the Dhamma, Venerable Sirs. (1st)',
    dhammaNote:
      '【闻法宣告（第 1 / 3 遍）】dhammassavana-kālo ← dhamma（正法）+ savana（√su 听闻，连音双写 -ss-）+ kāla（时机）；ayam-bhadantā ← ayaṃ（此刻）+ bhadantā（诸位大德尊者，连音同化 -ṃ bh → -m bh）。',
    secondsStart: 97,
    secondsEnd: 106,
  },
  {
    pali: 'Dhammassavana-kālo ayam-bhadantā.',
    thai: 'ธัมมัสสะวะนะกาโล อะยัมภะทันตา ฯ',
    chinese: '各位尊贵大德，此刻正是听闻正法之时！（第 2 遍）',
    english: 'This is the time to listen to the Dhamma, Venerable Sirs. (2nd)',
    dhammaNote:
      '【闻法宣告（第 2 / 3 遍）】庄严复诵第二遍，令天地法会大众摄心专注，准备恭听圣教。',
    secondsStart: 106,
    secondsEnd: 116,
  },
  {
    pali: 'Dhammassavana-kālo ayam-bhadantā.',
    thai: 'ธัมมัสสะวะนะกาโล อะยัมภะทันตา ฯ',
    chinese: '各位尊贵大德，此刻正是听闻正法之时！（第 3 遍）',
    english: 'This is the time to listen to the Dhamma, Venerable Sirs. (3rd)',
    dhammaNote:
      '【闻法宣告（第 3 / 3 遍）】三遍宣告圆满，正式进入后续诵经护持或法义闻思仪轨。',
    secondsStart: 116,
    secondsEnd: 143,
  },
]);

export const INVITATION_TO_DEVAS_LESSON: CuratedLesson = {
  id: 'invitation_to_devas',
  date: '',
  category: 'chanting',
  title: INVITATION_TO_DEVAS_TITLE,
  chineseTitle: INVITATION_TO_DEVAS_ZH_TITLE,
  speaker: 'Ajahn Anan Dhamma · Wat Marp Jan（泰国森林僧团传统）',
  source: 'YouTube · Ajahn Anan Dhamma《An Invitation to the Devas》（巴利原文 · 屏幕英汉对照 · 词根拆解）',
  thaiVideoUrl: 'https://www.youtube.com/watch?v=FuvwIDa-bRU',
  chineseVideoUrl: '',
  thaiVideoId: 'FuvwIDa-bRU',
  chineseVideoId: '',
  defaultOffsetSeconds: 0.0,
  totalSentences: INVITATION_TO_DEVAS_SUBTITLES.length,
  curationType: 'official',
  alignedBy: '依据原片屏幕巴利/英文正文及实测时间轴精校 · 含巴利词根拆解',
  tags: [],
  keyTerms: INVITATION_TO_DEVAS_KEY_TERMS,
  subtitles: INVITATION_TO_DEVAS_SUBTITLES,
  mediaLinks: [],
};
