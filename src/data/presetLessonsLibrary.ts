import {
  AJAHN_KAY_ROADMAP_TALK_TITLE,
  AJAHN_KAY_ROADMAP_TALK_ZH_TITLE,
  AJAHN_KAY_ROADMAP_KEY_TERMS,
  AJAHN_KAY_ROADMAP_SUBTITLES
} from './ajahnKayPracticeRoadmap';
import { CuratedLesson, CuratedLessonCategory, SubtitleLine } from '../types';
import { 
  LUANGPOR_OCT_18_SUBTITLES, 
  LUANGPOR_OCT_18_TALK_TITLE, 
  LUANGPOR_OCT_18_TALK_ZH_TITLE 
} from './luangporTalk18Oct';
import {
  DAILY_PRACTICE_SUBTITLES,
  DAILY_PRACTICE_TALK_TITLE,
  DAILY_PRACTICE_TALK_ZH_TITLE
} from './luangporTalkDailyPractice';
import {
  TALK_10OCT_TITLE,
  TALK_10OCT_ZH_TITLE,
  TALK_10OCT_KEY_TERMS,
  LUANGPOR_OCT_10_SUBTITLES
} from './luangporTalk10OctChantha';
import {
  LUANGPOR_OCT_31_TALK_TITLE,
  LUANGPOR_OCT_31_TALK_ZH_TITLE,
  LUANGPOR_OCT_31_KEY_TERMS,
  LUANGPOR_OCT_31_SUBTITLES
} from './luangporTalk31Oct';
import {
  LUANGPOR_NOV_08_TALK_TITLE,
  LUANGPOR_NOV_08_TALK_ZH_TITLE,
  LUANGPOR_NOV_08_KEY_TERMS,
  LUANGPOR_NOV_08_SUBTITLES
} from './luangporTalk08Nov';
import {
  LUANGPOR_NOV_01_TALK_TITLE,
  LUANGPOR_NOV_01_TALK_ZH_TITLE,
  LUANGPOR_NOV_01_KEY_TERMS,
  LUANGPOR_NOV_01_SUBTITLES
} from './luangporTalk01Nov';
import {
  LUANGPOR_NOV_07_TALK_TITLE,
  LUANGPOR_NOV_07_TALK_ZH_TITLE,
  LUANGPOR_NOV_07_KEY_TERMS,
  LUANGPOR_NOV_07_SUBTITLES
} from './luangporTalk07Nov';
import {
  LUANGPOR_NOV_21_TALK_TITLE,
  LUANGPOR_NOV_21_TALK_ZH_TITLE,
  LUANGPOR_NOV_21_KEY_TERMS,
  LUANGPOR_NOV_21_SUBTITLES
} from './luangporTalk21Nov';
import {
  LUANGPOR_NOV_22_TALK_TITLE,
  LUANGPOR_NOV_22_TALK_ZH_TITLE,
  LUANGPOR_NOV_22_KEY_TERMS,
  LUANGPOR_NOV_22_SUBTITLES
} from './luangporTalk22Nov';
import {
  LUANGPOR_DEC_05_TALK_TITLE,
  LUANGPOR_DEC_05_TALK_ZH_TITLE,
  LUANGPOR_DEC_05_KEY_TERMS,
  LUANGPOR_DEC_05_SUBTITLES
} from './luangporTalk05Dec';
import {
  KRUBA_MON_20260611_TALK_TITLE,
  KRUBA_MON_20260611_TALK_ZH_TITLE,
  KRUBA_MON_20260611_KEY_TERMS,
  KRUBA_MON_20260611_SUBTITLES
} from './krubaMon20260611';
import {
  LUANGPOR_NOV_28_TALK_TITLE,
  LUANGPOR_NOV_28_TALK_ZH_TITLE,
  LUANGPOR_NOV_28_KEY_TERMS,
  LUANGPOR_NOV_28_SUBTITLES
} from './luangporTalk28Nov';
import {
  AJAHN_SOMCHAI_20180507_TALK_TITLE,
  AJAHN_SOMCHAI_20180507_TALK_ZH_TITLE,
  AJAHN_SOMCHAI_20180507_KEY_TERMS,
  AJAHN_SOMCHAI_20180507_SUBTITLES
} from './ajahnSomchai20180507';
import {
  AJAHN_SOMCHAI_20221005_TALK_TITLE,
  AJAHN_SOMCHAI_20221005_TALK_ZH_TITLE,
  AJAHN_SOMCHAI_20221005_KEY_TERMS,
  AJAHN_SOMCHAI_20221005_SUBTITLES
} from './ajahnSomchai20221005';
import {
  LUANGPOR_2021_1128_TALK_TITLE,
  LUANGPOR_2021_1128_TALK_ZH_TITLE,
  LUANGPOR_2021_1128_KEY_TERMS,
  LUANGPOR_2021_1128_SUBTITLES
} from './luangporTalk20211128';
import {
  PALI_FIVE_PRECEPTS_TITLE,
  PALI_FIVE_PRECEPTS_ZH_TITLE,
  PALI_FIVE_PRECEPTS_KEY_TERMS,
  PALI_FIVE_PRECEPTS_SUBTITLES
} from './paliFivePrecepts';
import {
  PALI_MORNING_CHANTING_TITLE,
  PALI_MORNING_CHANTING_ZH_TITLE,
  PALI_MORNING_CHANTING_KEY_TERMS,
  PALI_MORNING_CHANTING_SUBTITLES
} from './paliMorningChanting';
import {
  WAT_PACHAROENRAT_CHANT_LESSONS,
  MON_PHITHI_EVENING_CHANT_LESSON,
} from './watPacharoenratChants';

// 2026年10月17日官方开示 6 大核心巴利法词
export const DAILY_PRACTICE_KEY_TERMS = [
  {
    thai: 'มีสติ',
    romanization: 'mii sà-tì',
    chinese: '正念觉知 / 有觉性',
    explanation: '觉知当下身心实相，工作与生活中身动心动随时觉知，不迎不拒',
    shortcutKey: 'S'
  },
  {
    thai: 'ภาวนา',
    romanization: 'pʰaa-wáʔ-naa',
    chinese: '修行 / 心灵修习',
    explanation: '不单靠睡前坐禅，在平凡日常生活中融入修习才能快速进步',
    shortcutKey: 'P'
  },
  {
    thai: 'จิต',
    romanization: 'cìt',
    chinese: '心 / 识知心',
    explanation: '心跑去想知道，心起喜怒哀乐知道，心是生灭变化者',
    shortcutKey: 'C'
  },
  {
    thai: 'ร่างกาย',
    romanization: 'râaŋ-kaaj',
    chinese: '身体 / 色身',
    explanation: '身体呼吸、行住坐卧、肢体动作，皆是培养觉知的极佳所缘',
    shortcutKey: 'K'
  },
  {
    thai: 'ทำงาน',
    romanization: 'tʰam ŋaan',
    chinese: '上班工作',
    explanation: '工作与修行无冲突，专注处理事务，间歇时刻观照自心',
    shortcutKey: 'W'
  },
  {
    thai: 'หลง',
    romanization: 'lǒŋ',
    chinese: '走神 / 迷失',
    explanation: '心迷失在所看所听或念头故事中，一旦觉察，知者心便自然生起',
    shortcutKey: 'L'
  }
];

// 2026-10-18 官方基准开示精选 6 大核心巴利法词
export const FLAGSHIP_20261018_KEY_TERMS = [
  {
    thai: 'สติ',
    romanization: 'sà-tì',
    chinese: '正念 / 觉知',
    explanation: '觉知当下正在发生的身心实相，不迎不拒，不随波逐流',
    shortcutKey: 'S'
  },
  {
    thai: 'มิจฉาทิฏฐิ',
    romanization: 'mìt-cʰǎa-tʰít-tʰì',
    chinese: '邪见 / 颠倒妄见',
    explanation: '误执身心为恒常、快乐、自我、主宰的常见与断见',
    shortcutKey: 'M'
  },
  {
    thai: 'สัมมาสมาธิ',
    romanization: 'sǎm-maa-sà-maa-tʰí',
    chinese: '正定 / 知者心安住',
    explanation: '心安住成为知者、观者，不紧绷、不散乱的清净心定',
    shortcutKey: 'D'
  },
  {
    thai: 'ขันธ์ 5',
    romanization: 'kʰǎn-hâa',
    chinese: '五蕴 (色受想行识)',
    explanation: '物质身体与精神活动的总和，无常、苦、无我',
    shortcutKey: 'K'
  },
  {
    thai: 'โสดาบัน',
    romanization: 'sǒo-daa-ban',
    chinese: '须陀洹 / 入流圣者',
    explanation: '断身见（萨迦耶见）、疑结与戒禁取结的第一道果圣者',
    shortcutKey: '1'
  },
  {
    thai: 'สังสารวัฏ',
    romanization: 'sǎŋ-sǎa-rá-wát',
    chinese: '轮回 / 生死流转',
    explanation: '因无明与渴爱驱动，于十二因缘大苦聚中循环不已',
    shortcutKey: 'W'
  }
];

export const CHANTING_LESSON_CANONICAL_ORDER: string[] = [
  'invitation_to_devas',
  'lesson_pali_five_precepts',
  'lesson_wat_pacharoenrat_morning',
  'lesson_mon_phithi_evening',
  'lesson_wat_pacharoenrat_evening',
  'lesson_wat_pacharoenrat_special',
  'lesson_pali_morning_chanting',
];

export function getCuratedLessonCategory(lesson?: Partial<CuratedLesson> | null): CuratedLessonCategory {
  if (!lesson) return 'dhamma_talk';
  if (lesson.category === 'chanting' || lesson.category === 'dhamma_talk') {
    return lesson.category;
  }
  const id = lesson.id || '';
  if (
    id === 'invitation_to_devas' ||
    id.startsWith('lesson_pali_') ||
    id.startsWith('lesson_wat_pacharoenrat_') ||
    id.startsWith('lesson_mon_phithi_') ||
    !lesson.date?.trim()
  ) {
    return 'chanting';
  }
  return 'dhamma_talk';
}

export function sortCuratedLessons(lessons: CuratedLesson[]): CuratedLesson[] {
  const dated: CuratedLesson[] = [];
  const chanting: CuratedLesson[] = [];

  for (const lesson of lessons) {
    if (getCuratedLessonCategory(lesson) === 'chanting') {
      chanting.push(lesson);
    } else {
      dated.push(lesson);
    }
  }

  dated.sort((a, b) => {
    const pinDiff = (b.isPinnedTop ? 1 : 0) - (a.isPinnedTop ? 1 : 0);
    if (pinDiff !== 0) return pinDiff;
    const cmp = (b.date || '').localeCompare(a.date || '');
    if (cmp !== 0) return cmp;
    return a.id.localeCompare(b.id);
  });

  chanting.sort((a, b) => {
    const idxA = CHANTING_LESSON_CANONICAL_ORDER.indexOf(a.id);
    const idxB = CHANTING_LESSON_CANONICAL_ORDER.indexOf(b.id);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.chineseTitle.localeCompare(b.chineseTitle, 'zh-Hans-CN');
  });

  return [...dated, ...chanting];
}

export function partitionCuratedLessons(lessons: CuratedLesson[]): {
  dhammaTalks: CuratedLesson[];
  chantingLessons: CuratedLesson[];
} {
  const sorted = sortCuratedLessons(lessons);
  return {
    dhammaTalks: sorted.filter((l) => getCuratedLessonCategory(l) === 'dhamma_talk'),
    chantingLessons: sorted.filter((l) => getCuratedLessonCategory(l) === 'chanting'),
  };
}

// 预设精品课件总库：置顶推荐与时间轴法谈按最新日期置顶倒序；天神与常诵仪轨单独归入非时间轴分类
export const CURATED_LESSONS_PRESETS: CuratedLesson[] = [
  {
    id: 'lesson_ajahn_kay_practice_roadmap',
    date: '',
    isPinnedTop: true,
    category: 'dhamma_talk',
    title: AJAHN_KAY_ROADMAP_TALK_TITLE,
    chineseTitle: AJAHN_KAY_ROADMAP_TALK_ZH_TITLE,
    speaker: '阿姜给尊者 (พระอาจารย์กฤช นิมฺมโล) 配音朗读 · 隆波帕默尊者实修全景动画导读',
    source: 'Wat Suan Santidham 官方动画原版 (YouTube: iGVassFXMCQ · 1,309句全篇双语精校 · 含朱拉隆功标准五调音标)',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=iGVassFXMCQ',
    chineseVideoUrl: '',
    thaiVideoId: 'iGVassFXMCQ',
    chineseVideoId: '',
    defaultOffsetSeconds: 0.0,
    totalSentences: 1309,
    curationType: 'official',
    alignedBy: '官方精校 · 阿姜给尊者配音动画与官方中文经教全篇对照',
    tags: ['佛教的实修线路图', '阿姜给尊者原声', '1309句全篇双语精校', '生命黄金时段', '三学与四圣谛', '毗钵舍那实修'],
    keyTerms: AJAHN_KAY_ROADMAP_KEY_TERMS.map(t => ({
      thai: t.thai,
      romanization: t.romanization,
      chinese: t.chinese,
      explanation: t.explanation,
      shortcutKey: t.shortcutKey
    })),
    subtitles: AJAHN_KAY_ROADMAP_SUBTITLES
  },

  {
    id: 'lesson_20261205',
    date: '2026-12-05',
    category: 'dhamma_talk',
    title: LUANGPOR_DEC_05_TALK_TITLE,
    chineseTitle: LUANGPOR_DEC_05_TALK_ZH_TITLE,
    speaker: '隆波帕默尊者 (หลวงปู่ปราโมทย์ ปาโมชฺโช)',
    source: 'Wat Suan Santidham 官方原版视频 & 解脱园中文同传 (924句全篇精准对齐)',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=kzjPun--Spw',
    chineseVideoUrl: 'https://www.youtube.com/watch?v=gubrHfaV3xc',
    thaiVideoId: 'kzjPun--Spw',
    chineseVideoId: 'gubrHfaV3xc',
    defaultOffsetSeconds: 0.0,
    totalSentences: 924,
    curationType: 'official',
    alignedBy: '官方周度精校',
    tags: ['12月05日官方开示', '924句全篇精准对齐', '双视频精准配对', '逐词泰中释义'],
    keyTerms: LUANGPOR_DEC_05_KEY_TERMS,
    subtitles: LUANGPOR_DEC_05_SUBTITLES
  },
  {
    id: 'lesson_20261128',
    date: '2026-11-28',
    category: 'dhamma_talk',
    title: LUANGPOR_NOV_28_TALK_TITLE,
    chineseTitle: LUANGPOR_NOV_28_TALK_ZH_TITLE,
    speaker: '隆波帕默尊者 (หลวงปู่ปราโมทย์ ปาโมชฺโช)',
    source: 'Wat Suan Santidham 官方原版正式剪辑视频 (935句全篇精准对齐)',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=Ox56u-v2SMw',
    chineseVideoUrl: '',
    thaiVideoId: 'Ox56u-v2SMw',
    chineseVideoId: '',
    defaultOffsetSeconds: 0.0,
    totalSentences: 935,
    curationType: 'official',
    alignedBy: '官方周度精校',
    tags: ['11月28日官方开示', '935句全篇精准对齐', '纯泰原声', '逐词泰中释义'],
    keyTerms: LUANGPOR_NOV_28_KEY_TERMS,
    subtitles: LUANGPOR_NOV_28_SUBTITLES
  },
  {
    id: 'lesson_20261122',
    date: '2026-11-22',
    category: 'dhamma_talk',
    title: LUANGPOR_NOV_22_TALK_TITLE,
    chineseTitle: LUANGPOR_NOV_22_TALK_ZH_TITLE,
    speaker: '隆波帕默尊者 (หลวงปู่ปราโมทย์ ปาโมชฺโช)',
    source: 'Wat Suan Santidham 官方原版视频 & 解脱园中文同传 (726句全篇精准对齐)',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=039BPpzqYdc',
    chineseVideoUrl: 'https://www.youtube.com/watch?v=KLurLPg8m1w',
    thaiVideoId: '039BPpzqYdc',
    chineseVideoId: 'KLurLPg8m1w',
    defaultOffsetSeconds: 0.0,
    totalSentences: 726,
    curationType: 'official',
    alignedBy: '官方周度精校',
    tags: ['11月22日官方开示', '726句全篇精准对齐', '双视频实测校准', '逐词泰中释义'],
    keyTerms: LUANGPOR_NOV_22_KEY_TERMS,
    subtitles: LUANGPOR_NOV_22_SUBTITLES
  },
  {
    id: 'lesson_20261121',
    date: '2026-11-21',
    category: 'dhamma_talk',
    title: LUANGPOR_NOV_21_TALK_TITLE,
    chineseTitle: LUANGPOR_NOV_21_TALK_ZH_TITLE,
    speaker: '隆波帕默尊者 (หลวงปู่ปราโมทย์ ปาโมชฺโช)',
    source: 'Wat Suan Santidham 官方原版视频 & 解脱园中文同传 (1072句全篇精准对齐)',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=4j72ImUi_eY',
    chineseVideoUrl: 'https://www.youtube.com/watch?v=VDO2XNA8YsM',
    thaiVideoId: '4j72ImUi_eY',
    chineseVideoId: 'VDO2XNA8YsM',
    defaultOffsetSeconds: 0.0,
    totalSentences: 1072,
    curationType: 'official',
    alignedBy: '官方周度精校',
    tags: ['11月21日官方开示', '1072句全篇精准对齐', '双视频实测校准', '逐词泰中释义'],
    keyTerms: LUANGPOR_NOV_21_KEY_TERMS,
    subtitles: LUANGPOR_NOV_21_SUBTITLES
  },
  {
    id: 'lesson_20261108',
    date: '2026-11-08',
    category: 'dhamma_talk',
    title: LUANGPOR_NOV_08_TALK_TITLE,
    chineseTitle: LUANGPOR_NOV_08_TALK_ZH_TITLE,
    speaker: '隆波帕默尊者 (หลวงปู่ปราโมทย์ ปาโมชฺโช)',
    source: 'Wat Suan Santidham 官方原版视频 & 解脱园中文同传 (1179句全篇精准对齐)',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=2FkVMAUcaoE',
    chineseVideoUrl: 'https://www.youtube.com/watch?v=UTWpguoj7Zo',
    thaiVideoId: '2FkVMAUcaoE',
    chineseVideoId: 'UTWpguoj7Zo',
    defaultOffsetSeconds: 0.0,
    totalSentences: 1179,
    curationType: 'official',
    alignedBy: '官方周度精校',
    tags: ['11月08日官方开示', '1179句全篇精准对齐', '双视频实测校准', '逐词泰中释义'],
    keyTerms: LUANGPOR_NOV_08_KEY_TERMS,
    subtitles: LUANGPOR_NOV_08_SUBTITLES
  },
  {
    id: 'lesson_20261107',
    date: '2026-11-07',
    category: 'dhamma_talk',
    title: LUANGPOR_NOV_07_TALK_TITLE,
    chineseTitle: LUANGPOR_NOV_07_TALK_ZH_TITLE,
    speaker: '隆波帕默尊者 (หลวงปู่ปราโมทย์ ปาโมชฺโช)',
    source: 'Wat Suan Santidham 官方原版视频 & 解脱园中文同传 (1009句全篇精准对齐)',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=ue_RkSAgal4',
    chineseVideoUrl: 'https://www.youtube.com/watch?v=mOb-rO7f3wE',
    thaiVideoId: 'ue_RkSAgal4',
    chineseVideoId: 'mOb-rO7f3wE',
    defaultOffsetSeconds: 0.0,
    totalSentences: 1009,
    curationType: 'official',
    alignedBy: '官方周度精校',
    tags: ['11月07日官方开示', '1009句全篇精准对齐', '双视频实测校准', '逐词泰中释义'],
    keyTerms: LUANGPOR_NOV_07_KEY_TERMS,
    subtitles: LUANGPOR_NOV_07_SUBTITLES
  },
  {
    id: 'lesson_20261101',
    date: '2026-11-01',
    category: 'dhamma_talk',
    title: LUANGPOR_NOV_01_TALK_TITLE,
    chineseTitle: LUANGPOR_NOV_01_TALK_ZH_TITLE,
    speaker: '隆波帕默尊者 (หลวงปู่ปราโมทย์ ปาโมชฺโช)',
    source: 'Wat Suan Santidham 官方原版供僧法会视频 & 解脱园中文同传 (543句全篇精准对齐)',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=rsHw7pQE0Qc',
    chineseVideoUrl: 'https://www.youtube.com/watch?v=wKItc8GjIVs',
    thaiVideoId: 'rsHw7pQE0Qc',
    chineseVideoId: 'wKItc8GjIVs',
    defaultOffsetSeconds: 0.0,
    totalSentences: 543,
    curationType: 'official',
    alignedBy: '官方周度精校',
    tags: ['11月01日官方开示', '543句全篇精准对齐', '双视频实测校准', '逐词泰中释义'],
    keyTerms: LUANGPOR_NOV_01_KEY_TERMS,
    subtitles: LUANGPOR_NOV_01_SUBTITLES
  },
  {
    id: 'lesson_20261031',
    date: '2026-10-31',
    category: 'dhamma_talk',
    title: LUANGPOR_OCT_31_TALK_TITLE,
    chineseTitle: LUANGPOR_OCT_31_TALK_ZH_TITLE,
    speaker: '隆波帕默尊者 (หลวงปู่ปราโมทย์ ปาโมชฺโช)',
    source: 'Wat Suan Santidham 官方原版直播 & 解脱园中文同传 (1195句全篇精准对齐)',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=Ydoxq7Hw-8Y',
    chineseVideoUrl: 'https://www.youtube.com/watch?v=Zf07tYbYG9g',
    thaiVideoId: 'Ydoxq7Hw-8Y',
    chineseVideoId: 'Zf07tYbYG9g',
    defaultOffsetSeconds: 0.0,
    totalSentences: 1195,
    curationType: 'official',
    alignedBy: '官方周度精校',
    tags: ['10月31日官方开示', '1195句全篇精准对齐', '双视频实测校准', '逐词泰中释义'],
    keyTerms: LUANGPOR_OCT_31_KEY_TERMS,
    subtitles: LUANGPOR_OCT_31_SUBTITLES
  },
  {
    id: 'lesson_20261018',
    date: '2026-10-18',
    category: 'dhamma_talk',
    title: LUANGPOR_OCT_18_TALK_TITLE,
    chineseTitle: LUANGPOR_OCT_18_TALK_ZH_TITLE,
    speaker: '隆波帕默尊者 (หลวงปู่ปราโมทย์ ปาโมชฺโช)',
    source: 'Wat Suan Santidham 官方原版直播 & 解脱园中文同传 (746句全篇精准对齐)',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=F4-tJNYDpss',
    chineseVideoUrl: 'https://www.youtube.com/watch?v=HR-O2XYifbI',
    thaiVideoId: 'F4-tJNYDpss',
    chineseVideoId: 'HR-O2XYifbI',
    defaultOffsetSeconds: 0.0,
    totalSentences: 746,
    curationType: 'official',
    alignedBy: '官方周度精校',
    tags: ['10月18日官方开示', '746句全篇精准对齐', '双视频实测校准', '逐词泰中释义'],
    keyTerms: FLAGSHIP_20261018_KEY_TERMS,
    subtitles: LUANGPOR_OCT_18_SUBTITLES
  },
  {
    id: 'lesson_20261017',
    date: '2026-10-17',
    category: 'dhamma_talk',
    title: DAILY_PRACTICE_TALK_TITLE,
    chineseTitle: DAILY_PRACTICE_TALK_ZH_TITLE,
    speaker: '隆波帕默尊者 (หลวงปู่ปราโมทย์ ปาโมชฺโช)',
    source: 'Wat Suan Santidham 官方原版直播 & 解脱园中文同传 (1198句全篇精准对齐)',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=wx6pzQ9QltQ',
    chineseVideoUrl: 'https://www.youtube.com/watch?v=HfYrKhJh_SU',
    thaiVideoId: 'wx6pzQ9QltQ',
    chineseVideoId: 'HfYrKhJh_SU',
    defaultOffsetSeconds: 0.0,
    totalSentences: 1198,
    curationType: 'official',
    alignedBy: '官方周度精校',
    tags: ['10月17日官方开示', '1198句全篇精准对齐', '双视频实测校准', '逐词泰中释义'],
    keyTerms: DAILY_PRACTICE_KEY_TERMS,
    subtitles: DAILY_PRACTICE_SUBTITLES
  },
  {
    id: 'lesson_20261010',
    date: '2026-10-10',
    category: 'dhamma_talk',
    title: TALK_10OCT_TITLE,
    chineseTitle: TALK_10OCT_ZH_TITLE,
    speaker: '隆波帕默尊者 (หลวงปู่ปราโมทย์ ปาโมชฺโช)',
    source: 'Wat Suan Santidham 官方原版开示 (朱拉隆功标准五调音标 · 单播精研)',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=xEKmQRulTgg',
    chineseVideoUrl: '',
    thaiVideoId: 'xEKmQRulTgg',
    chineseVideoId: '',
    defaultOffsetSeconds: 0.0,
    totalSentences: 29,
    curationType: 'official',
    alignedBy: '官方周度精校',
    tags: ['10月10日官方开示', '29句精研对照', '纯泰原声', '朱拉隆功五调音标'],
    keyTerms: TALK_10OCT_KEY_TERMS,
    subtitles: LUANGPOR_OCT_10_SUBTITLES
  },
  {
    id: 'lesson_20260611',
    date: '2026-06-11',
    category: 'dhamma_talk',
    title: KRUBA_MON_20260611_TALK_TITLE,
    chineseTitle: KRUBA_MON_20260611_TALK_ZH_TITLE,
    speaker: '库巴蒙尊者 (พระธนุสรณ์ จิรสรโณ / ครูบาม่อน)',
    source: '拉玛九医院专题开示 · YouTube 原声全篇 (376句精校对齐 · 含巴利词根拆解)',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=a_U4YqEyo5A',
    chineseVideoUrl: '',
    thaiVideoId: 'a_U4YqEyo5A',
    chineseVideoId: '',
    defaultOffsetSeconds: 0.0,
    totalSentences: KRUBA_MON_20260611_SUBTITLES.length,
    curationType: 'official',
    alignedBy: '官方精校 · 巴利词根与朱拉隆功五调音标',
    tags: ['06月11日专题开示', '库巴蒙尊者', '376句全篇对齐', '巴利词根拆解'],
    keyTerms: KRUBA_MON_20260611_KEY_TERMS,
    subtitles: KRUBA_MON_20260611_SUBTITLES
  },
  {
    id: 'lesson_20221005',
    date: '2022-10-05',
    category: 'dhamma_talk',
    title: AJAHN_SOMCHAI_20221005_TALK_TITLE,
    chineseTitle: AJAHN_SOMCHAI_20221005_TALK_ZH_TITLE,
    speaker: '阿姜宋彩尊者 (พระอาจารย์สมชาย)',
    source: 'dhamma.cn 公开归档 & 解脱园 YouTube 现场中文同传 (234句跨语料库纠偏对齐)',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=BglViFrK8WY',
    chineseVideoUrl: '',
    thaiVideoId: 'BglViFrK8WY',
    chineseVideoId: '',
    defaultOffsetSeconds: 0.0,
    totalSentences: 234,
    curationType: 'official',
    alignedBy: '跨语料库自动纠错精校',
    tags: ['E5.8与业处在一起', '阿姜宋彩尊者', '234句全篇对齐', '朱拉隆功五调音标'],
    keyTerms: AJAHN_SOMCHAI_20221005_KEY_TERMS,
    subtitles: AJAHN_SOMCHAI_20221005_SUBTITLES
  },
  {
    id: 'lesson_20211128',
    date: '2021-11-28',
    category: 'dhamma_talk',
    title: LUANGPOR_2021_1128_TALK_TITLE,
    chineseTitle: LUANGPOR_2021_1128_TALK_ZH_TITLE,
    speaker: '隆波帕默尊者 (หลวงปู่ปราโมทย์ ปาโมชฺโช)',
    source: 'S050 检测自心 · YouTube 原声全篇 (SaU3XnbxITA · 609句ASR勘误精校 · 朱拉隆功五调音标与逐词释义)',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=SaU3XnbxITA',
    chineseVideoUrl: '',
    thaiVideoId: 'SaU3XnbxITA',
    chineseVideoId: '',
    defaultOffsetSeconds: 0.0,
    totalSentences: LUANGPOR_2021_1128_SUBTITLES.length,
    curationType: 'official',
    alignedBy: '官方精校 · 609句全篇勘误与现代中文法义对照',
    tags: ['S050检测自心', '11月28日开示', '609句全篇精校', '高僧参学自述', '问答作业点评'],
    keyTerms: LUANGPOR_2021_1128_KEY_TERMS,
    subtitles: LUANGPOR_2021_1128_SUBTITLES
  },
  {
    id: 'lesson_20180507',
    date: '2018-05-07',
    category: 'dhamma_talk',
    title: AJAHN_SOMCHAI_20180507_TALK_TITLE,
    chineseTitle: AJAHN_SOMCHAI_20180507_TALK_ZH_TITLE,
    speaker: '阿姜宋彩尊者 (พระอาจารย์สมชาย)',
    source: 'dhamma.cn 公开归档 & 靜慮林 YouTube 泰中交替现场翻译 (339句跨语料库纠偏精校)',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=oJElr-oU8R8',
    chineseVideoUrl: '',
    thaiVideoId: 'oJElr-oU8R8',
    chineseVideoId: '',
    defaultOffsetSeconds: 0.0,
    totalSentences: 339,
    curationType: 'official',
    alignedBy: '跨语料库自动纠错精校',
    tags: ['T9.13陷入还是安住', '阿姜宋彩尊者', '339句全篇对齐', '朱拉隆功五调音标'],
    keyTerms: AJAHN_SOMCHAI_20180507_KEY_TERMS,
    subtitles: AJAHN_SOMCHAI_20180507_SUBTITLES
  },
  // 非时间轴专类：天神邀请与巴利常诵仪轨
  WAT_PACHAROENRAT_CHANT_LESSONS[0], // invitation_to_devas
  {
    id: 'lesson_pali_five_precepts',
    date: '',
    category: 'chanting',
    title: PALI_FIVE_PRECEPTS_TITLE,
    chineseTitle: PALI_FIVE_PRECEPTS_ZH_TITLE,
    speaker: '泰国法宗派僧团（香积林寺辑 · 巴利三皈五戒）',
    source: '上座部佛教 香積林寺 YouTube 仪轨音影（40句巴利原文精校 · 泰语为辅）',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=lbn1tiqO9Hs',
    chineseVideoUrl: '',
    thaiVideoId: 'lbn1tiqO9Hs',
    chineseVideoId: '',
    defaultOffsetSeconds: 0.0,
    totalSentences: 40,
    curationType: 'official',
    alignedBy: '巴利原文与泰音精校',
    tags: [],
    keyTerms: PALI_FIVE_PRECEPTS_KEY_TERMS,
    subtitles: PALI_FIVE_PRECEPTS_SUBTITLES
  },
  ...WAT_PACHAROENRAT_CHANT_LESSONS.slice(1), // morning, evening, special
  MON_PHITHI_EVENING_CHANT_LESSON,
  {
    id: 'lesson_pali_morning_chanting',
    date: '',
    category: 'chanting',
    title: PALI_MORNING_CHANTING_TITLE,
    chineseTitle: PALI_MORNING_CHANTING_ZH_TITLE,
    speaker: '上座部早晚课诵 · 五思法与慈悲喜舍（台湾四念处学会辑）',
    source: 'YouTube 巴利诵经精校影音（屏幕画面翻页逐词卡拉OK · 罗马巴利原文为主，泰语注音为辅）',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=VkSSG7ZUxV0',
    chineseVideoUrl: '',
    thaiVideoId: 'VkSSG7ZUxV0',
    chineseVideoId: '',
    defaultOffsetSeconds: 0.0,
    totalSentences: PALI_MORNING_CHANTING_SUBTITLES.length,
    curationType: 'official',
    alignedBy: '严格按屏幕画面翻页切分 · 巴利真词根拆解与纯现代大白话',
    tags: [],
    keyTerms: PALI_MORNING_CHANTING_KEY_TERMS,
    subtitles: PALI_MORNING_CHANTING_SUBTITLES
  }
];

const PRESET_STORAGE_KEY = 'taixue_calibrated_preset_lessons_v1';

export const COMMUNITY_LESSONS_STORAGE_KEY = 'taixue_community_lessons_pool_v2';

const LESSONS_UPDATED_EVENT = 'taixue_lessons_updated';

function emitLessonsUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(LESSONS_UPDATED_EVENT));
  }
}

export function subscribeLessonsUpdate(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(LESSONS_UPDATED_EVENT, listener);
  return () => window.removeEventListener(LESSONS_UPDATED_EVENT, listener);
}

export function getLessonProvenance(lesson?: Partial<CuratedLesson>): {
  type: 'official' | 'community';
  label: string;
  contributorName?: string;
} {
  if (!lesson) {
    return { type: 'official', label: '官方精校' };
  }
  const isOfficialPreset =
    lesson.curationType === 'official' ||
    Boolean(lesson.id && CURATED_LESSONS_PRESETS.some((p) => p.id === lesson.id));
  if (isOfficialPreset) {
    return {
      type: 'official',
      label: '官方精校',
    };
  }
  const contributorName = lesson.submittedBy?.name?.trim() || lesson.alignedBy?.trim() || '共学学友';
  return {
    type: 'community',
    label: `学友贡献 · ${contributorName}`,
    contributorName,
  };
}

// 读取本地已保存的全部社区课件（包括待审核、已批准、草稿）
export function getAllCommunityLessons(): CuratedLesson[] {
  try {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(COMMUNITY_LESSONS_STORAGE_KEY);
      if (raw) {
        const parsed: CuratedLesson[] = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to load community lessons from storage', e);
  }
  return [];
}

// 获取待管理员审核的课件列表
export function getPendingCommunityLessons(): CuratedLesson[] {
  return getAllCommunityLessons().filter(l => l.status === 'pending');
}

// 提交或保存社区课件（可标记为 pending 待审，或 admin 直接 approved）
export function saveCommunityLesson(lesson: CuratedLesson): CuratedLesson[] {
  try {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const all = getAllCommunityLessons();
      const existingIdx = all.findIndex(l => l.id === lesson.id);
      if (existingIdx >= 0) {
        all[existingIdx] = lesson;
      } else {
        all.unshift(lesson);
      }
      localStorage.setItem(COMMUNITY_LESSONS_STORAGE_KEY, JSON.stringify(all));
      emitLessonsUpdated();
      return all;
    }
  } catch (e) {
    console.error('Failed to save community lesson', e);
  }
  return getAllCommunityLessons();
}

// 管理员批准课件上线（状态设为 approved）
export function approveCommunityLesson(lessonId: string, adminName: string = 'Admin'): CuratedLesson[] {
  try {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const all = getAllCommunityLessons();
      const target = all.find(l => l.id === lessonId);
      if (target) {
        target.status = 'approved';
        target.approvedBy = adminName;
        target.approvedAt = new Date().toISOString();
        localStorage.setItem(COMMUNITY_LESSONS_STORAGE_KEY, JSON.stringify(all));
        emitLessonsUpdated();
      }
      return all;
    }
  } catch (e) {
    console.error('Failed to approve community lesson', e);
  }
  return getAllCommunityLessons();
}

// 驳回或拒绝社区课件
export function rejectCommunityLesson(lessonId: string, note?: string): CuratedLesson[] {
  try {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const all = getAllCommunityLessons();
      const target = all.find(l => l.id === lessonId);
      if (target) {
        target.status = 'rejected';
        target.reviewNote = note || '未通过审核';
        localStorage.setItem(COMMUNITY_LESSONS_STORAGE_KEY, JSON.stringify(all));
        emitLessonsUpdated();
      }
      return all;
    }
  } catch (e) {
    console.error('Failed to reject community lesson', e);
  }
  return getAllCommunityLessons();
}

// 删除社区课件
export function deleteCommunityLesson(lessonId: string): CuratedLesson[] {
  try {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const all = getAllCommunityLessons().filter(l => l.id !== lessonId);
      localStorage.setItem(COMMUNITY_LESSONS_STORAGE_KEY, JSON.stringify(all));
      emitLessonsUpdated();
      return all;
    }
  } catch (e) {
    console.error('Failed to delete community lesson', e);
  }
  return getAllCommunityLessons();
}

// 获取所有课件（融合预设官方课件与已批准上线的社区精品共学课件）
export function getAllCuratedLessons(): CuratedLesson[] {
  let basePresets = CURATED_LESSONS_PRESETS;
  try {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(PRESET_STORAGE_KEY);
      if (saved) {
        const overrides: Record<string, Partial<CuratedLesson>> = JSON.parse(saved);
        basePresets = CURATED_LESSONS_PRESETS.map(lesson => {
          const override = overrides[lesson.id] || 
            (lesson.id === 'lesson_20261017' ? (overrides['lesson_daily_life_practice'] as any) : undefined) ||
            (lesson.id === 'lesson_20261018' ? (overrides['lesson_20261018_flagship'] as any) : undefined);
          if (override) {
            const isStaleDevasOverride =
              lesson.id === 'invitation_to_devas' &&
              ['Q8XvClAiBtM', 'oTDsibHYoks', 'AsC4fF37430', 'lowRalTDiR8', 'O8jwW5HEVWw'].includes(
                String(override.thaiVideoId || '')
              );
            return {
              ...lesson,
              ...(isStaleDevasOverride ? {} : override),
              title: lesson.title,
              chineseTitle: lesson.chineseTitle,
              subtitles: lesson.subtitles
            };
          }
          return lesson;
        });
      }

      // 追加所有经管理员批准上线的社区课件，并统一按时间轴倒序 + 非时间轴常诵分类排序
      const approvedCommunity = getAllCommunityLessons().filter(l => l.status === 'approved');
      if (approvedCommunity.length > 0) {
        return sortCuratedLessons([...basePresets, ...approvedCommunity]);
      }
    }
  } catch (e) {
    console.error('Failed to load calibrated presets from storage', e);
  }
  return sortCuratedLessons(basePresets);
}

// 获取旗舰课件
export function getFlagshipLesson(): CuratedLesson {
  const all = getAllCuratedLessons();
  return all.find(l => l.id === 'lesson_ajahn_kay_practice_roadmap') || all.find(l => l.id === 'lesson_20261010') || all[0];
}

// 管理员校准更新课件配置（保存时间轴偏移量、视频链接）
export function updateCuratedLessonCalibration(
  lessonId: string, 
  updates: { 
    defaultOffsetSeconds?: number;
    thaiVideoUrl?: string;
    chineseVideoUrl?: string;
    thaiVideoId?: string;
    chineseVideoId?: string;
  }
): CuratedLesson[] {
  try {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(PRESET_STORAGE_KEY);
      const overrides: Record<string, Partial<CuratedLesson>> = raw ? JSON.parse(raw) : {};
      overrides[lessonId] = {
        ...(overrides[lessonId] || {}),
        ...updates
      };
      localStorage.setItem(PRESET_STORAGE_KEY, JSON.stringify(overrides));
      emitLessonsUpdated();
    }
  } catch (e) {
    console.error('Failed to save calibration', e);
  }
  return getAllCuratedLessons();
}
