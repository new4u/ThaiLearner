// 隆波帕默尊者 Wat Suan Santidham 官方原版直播与解脱园中文同传官方频道与对照中枢
import { SubtitleLine } from '../types';
import { DAILY_PRACTICE_SUBTITLES, DAILY_PRACTICE_TALK_TITLE, DAILY_PRACTICE_TALK_ZH_TITLE } from './luangporTalkDailyPractice';
import { LUANGPOR_OCT_18_SUBTITLES, LUANGPOR_OCT_18_TALK_TITLE, LUANGPOR_OCT_18_TALK_ZH_TITLE } from './luangporTalk18Oct';
import { TALK_10OCT_TITLE, TALK_10OCT_ZH_TITLE, LUANGPOR_OCT_10_SUBTITLES } from './luangporTalk10OctChantha';
import { LUANGPOR_OCT_31_TALK_TITLE, LUANGPOR_OCT_31_TALK_ZH_TITLE, LUANGPOR_OCT_31_SUBTITLES } from './luangporTalk31Oct';
import { LUANGPOR_NOV_08_TALK_TITLE, LUANGPOR_NOV_08_TALK_ZH_TITLE, LUANGPOR_NOV_08_SUBTITLES } from './luangporTalk08Nov';
import { LUANGPOR_NOV_01_TALK_TITLE, LUANGPOR_NOV_01_TALK_ZH_TITLE, LUANGPOR_NOV_01_SUBTITLES } from './luangporTalk01Nov';
import { LUANGPOR_NOV_21_TALK_TITLE, LUANGPOR_NOV_21_TALK_ZH_TITLE, LUANGPOR_NOV_21_SUBTITLES } from './luangporTalk21Nov';
import { LUANGPOR_NOV_22_TALK_TITLE, LUANGPOR_NOV_22_TALK_ZH_TITLE, LUANGPOR_NOV_22_SUBTITLES } from './luangporTalk22Nov';
import { LUANGPOR_DEC_05_TALK_TITLE, LUANGPOR_DEC_05_TALK_ZH_TITLE, LUANGPOR_DEC_05_SUBTITLES } from './luangporTalk05Dec';
import { KRUBA_MON_20260611_TALK_TITLE, KRUBA_MON_20260611_TALK_ZH_TITLE, KRUBA_MON_20260611_SUBTITLES } from './krubaMon20260611';
import { LUANGPOR_NOV_28_TALK_TITLE, LUANGPOR_NOV_28_TALK_ZH_TITLE, LUANGPOR_NOV_28_SUBTITLES } from './luangporTalk28Nov';
import { AJAHN_SOMCHAI_20180507_TALK_TITLE, AJAHN_SOMCHAI_20180507_TALK_ZH_TITLE, AJAHN_SOMCHAI_20180507_SUBTITLES } from './ajahnSomchai20180507';
import { AJAHN_SOMCHAI_20221005_TALK_TITLE, AJAHN_SOMCHAI_20221005_TALK_ZH_TITLE, AJAHN_SOMCHAI_20221005_SUBTITLES } from './ajahnSomchai20221005';
import { LUANGPOR_2021_1128_TALK_TITLE, LUANGPOR_2021_1128_TALK_ZH_TITLE, LUANGPOR_2021_1128_SUBTITLES } from './luangporTalk20211128';
import { PALI_FIVE_PRECEPTS_TITLE, PALI_FIVE_PRECEPTS_ZH_TITLE, PALI_FIVE_PRECEPTS_SUBTITLES } from './paliFivePrecepts';
import { PALI_MORNING_CHANTING_TITLE, PALI_MORNING_CHANTING_ZH_TITLE, PALI_MORNING_CHANTING_SUBTITLES } from './paliMorningChanting';

// 官方频道直接直达链接（供师兄师姐直接点击，避免复制粘贴繁琐步骤）
export const OFFICIAL_THAI_STREAMS_URL = 'https://www.youtube.com/@luangpupramote/streams';
export const OFFICIAL_CHINESE_SEARCH_URL = 'https://www.youtube.com/@JieTuoYuan';

export interface OfficialPairedDiscourse {
  id: string;
  date: string;
  dateDisplay: string;
  // 泰文原版
  thaiVideoUrl: string;
  thaiVideoId: string;
  thaiTitle: string;
  // 中文同传
  chineseVideoUrl: string;
  chineseVideoId: string;
  chineseTitle: string;
  // 综合标题（中文在前，泰文在后）
  combinedTitle: string;
  // 字幕状态与句数
  subtitleType: 'manual_verified' | 'auto_generated';
  subtitleStatusLabel: string;
  sentenceCount: number;
  offsetSeconds: number;
  subtitles: SubtitleLine[];
  description: string;
}

// 官方已完成双轨对照与人工精校对齐的课件列表
export const OFFICIAL_PAIRED_DISCOURSES: OfficialPairedDiscourse[] = [
  {
    id: 'lesson_20261010',
    date: '2026-10-10',
    dateDisplay: '2026年10月10日',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=xEKmQRulTgg',
    thaiVideoId: 'xEKmQRulTgg',
    thaiTitle: TALK_10OCT_TITLE,
    chineseVideoUrl: '',
    chineseVideoId: '',
    chineseTitle: TALK_10OCT_ZH_TITLE,
    combinedTitle: `${TALK_10OCT_ZH_TITLE} ｜ ${TALK_10OCT_TITLE}`,
    subtitleType: 'manual_verified',
    subtitleStatusLabel: '官方原声精研 (29句朱拉隆功音标)',
    sentenceCount: 29,
    offsetSeconds: 0.0,
    subtitles: LUANGPOR_OCT_10_SUBTITLES,
    description: 'Wat Suan Santidham 官方原声精选，全篇 29 句朱拉隆功实用五调音标、佛法拆词与深研释义。'
  },
  {
    id: 'lesson_20180507',
    date: '2018-05-07',
    dateDisplay: '2018年5月7日',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=oJElr-oU8R8',
    thaiVideoId: 'oJElr-oU8R8',
    thaiTitle: AJAHN_SOMCHAI_20180507_TALK_TITLE,
    chineseVideoUrl: '',
    chineseVideoId: '',
    chineseTitle: AJAHN_SOMCHAI_20180507_TALK_ZH_TITLE,
    combinedTitle: `${AJAHN_SOMCHAI_20180507_TALK_ZH_TITLE} ｜ ${AJAHN_SOMCHAI_20180507_TALK_TITLE}`,
    subtitleType: 'manual_verified',
    subtitleStatusLabel: '跨语料库纠偏精校字幕 (339句全篇)',
    sentenceCount: 339,
    offsetSeconds: 0.0,
    subtitles: AJAHN_SOMCHAI_20180507_SUBTITLES,
    description: '阿姜宋彩尊者《T9.13 陷入还是安住》（2018年5月7日），结合 dhamma.cn 归档与 YouTube 泰中交替传译逐句对齐，经既有语料库横向比对修正 ASR 同音错译并标注朱拉隆功五调音标与逐词释义。'
  },
  {
    id: 'lesson_20211128',
    date: '2021-11-28',
    dateDisplay: '2021年11月28日',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=SaU3XnbxITA',
    thaiVideoId: 'SaU3XnbxITA',
    thaiTitle: LUANGPOR_2021_1128_TALK_TITLE,
    chineseVideoUrl: '',
    chineseVideoId: '',
    chineseTitle: LUANGPOR_2021_1128_TALK_ZH_TITLE,
    combinedTitle: `${LUANGPOR_2021_1128_TALK_ZH_TITLE} ｜ ${LUANGPOR_2021_1128_TALK_TITLE}`,
    subtitleType: 'manual_verified',
    subtitleStatusLabel: '精校字幕与高僧参学自述 (609句全篇)',
    sentenceCount: LUANGPOR_2021_1128_SUBTITLES.length,
    offsetSeconds: 0.0,
    subtitles: LUANGPOR_2021_1128_SUBTITLES,
    description: '隆波帕默尊者《S050 检测自心》（2021年11月28日 / 佛历2564年，SaU3XnbxITA）：含全篇 609 句 ASR 勘误精校（补正诸位泰北森林大德法名与巴利法词）、朱拉隆功五调音标、逐词释义及现代流畅中文法义翻译。'
  },
  {
    id: 'lesson_20221005',
    date: '2022-10-05',
    dateDisplay: '2022年10月5日',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=BglViFrK8WY',
    thaiVideoId: 'BglViFrK8WY',
    thaiTitle: AJAHN_SOMCHAI_20221005_TALK_TITLE,
    chineseVideoUrl: '',
    chineseVideoId: '',
    chineseTitle: AJAHN_SOMCHAI_20221005_TALK_ZH_TITLE,
    combinedTitle: `${AJAHN_SOMCHAI_20221005_TALK_ZH_TITLE} ｜ ${AJAHN_SOMCHAI_20221005_TALK_TITLE}`,
    subtitleType: 'manual_verified',
    subtitleStatusLabel: '跨语料库纠偏精校字幕 (234句全篇)',
    sentenceCount: 234,
    offsetSeconds: 0.0,
    subtitles: AJAHN_SOMCHAI_20221005_SUBTITLES,
    description: '阿姜宋彩尊者《E5.8 与业处在一起，让心坚定有力》（2022年10月5日），结合 dhamma.cn 归档与解脱园 YouTube 现场中文同传逐句对齐，保留问答泰语原声、完成跨语料库同传纠偏并配备泰语规范文本、朱拉隆功五调音标与逐词释义。'
  },
  {
    id: 'lesson_20261205',
    date: '2026-12-05',
    dateDisplay: '2026年12月5日',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=kzjPun--Spw',
    thaiVideoId: 'kzjPun--Spw',
    thaiTitle: LUANGPOR_DEC_05_TALK_TITLE,
    chineseVideoUrl: 'https://www.youtube.com/watch?v=gubrHfaV3xc',
    chineseVideoId: 'gubrHfaV3xc',
    chineseTitle: LUANGPOR_DEC_05_TALK_ZH_TITLE,
    combinedTitle: `${LUANGPOR_DEC_05_TALK_ZH_TITLE} ｜ ${LUANGPOR_DEC_05_TALK_TITLE}`,
    subtitleType: 'manual_verified',
    subtitleStatusLabel: '官方人工精校字幕 (924句全篇)',
    sentenceCount: 924,
    offsetSeconds: 0.0,
    subtitles: LUANGPOR_DEC_05_SUBTITLES,
    description: 'Wat Suan Santidham 官方直播 & 解脱园中文同传（2026年12月05日《培育正念之因》），已完成全篇 924 句精细拆词、朱拉隆功五调音标核校、巴利核心词根注释及双轨精准绑定。'
  },
  {
    id: 'lesson_20260611',
    date: '2026-06-11',
    dateDisplay: '2026年6月11日',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=a_U4YqEyo5A',
    thaiVideoId: 'a_U4YqEyo5A',
    thaiTitle: KRUBA_MON_20260611_TALK_TITLE,
    chineseVideoUrl: '',
    chineseVideoId: '',
    chineseTitle: KRUBA_MON_20260611_TALK_ZH_TITLE,
    combinedTitle: `${KRUBA_MON_20260611_TALK_ZH_TITLE} ｜ ${KRUBA_MON_20260611_TALK_TITLE}`,
    subtitleType: 'manual_verified',
    subtitleStatusLabel: '精校字幕与巴利词根拆解 (376句全篇)',
    sentenceCount: KRUBA_MON_20260611_SUBTITLES.length,
    offsetSeconds: 0.0,
    subtitles: KRUBA_MON_20260611_SUBTITLES,
    description: '库巴蒙尊者（พระธนุสรณ์ จิรสรโณ / ครูบาม่อน）于拉玛九医院（โรงพยาบาลพระรามเก้า）所作《修习正念（ฝึกเจริญสติ）》专题开示（2026年6月11日 / 佛历2569年）。已完成全篇 376 句 ASR 勘误精校、朱拉隆功 Adapted IPA 五声调注音、正统佛法译文与巴利核心词根词源拆解。'
  },
  {
    id: 'lesson_pali_morning_chanting',
    date: '',
    dateDisplay: '巴利原文 · 泰语为辅',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=VkSSG7ZUxV0',
    thaiVideoId: 'VkSSG7ZUxV0',
    thaiTitle: PALI_MORNING_CHANTING_TITLE,
    chineseVideoUrl: '',
    chineseVideoId: '',
    chineseTitle: PALI_MORNING_CHANTING_ZH_TITLE,
    combinedTitle: `${PALI_MORNING_CHANTING_ZH_TITLE} ｜ ${PALI_MORNING_CHANTING_TITLE}`,
    subtitleType: 'manual_verified',
    subtitleStatusLabel: `巴利早晚课精校字幕 (${PALI_MORNING_CHANTING_SUBTITLES.length}屏翻页全篇)`,
    sentenceCount: PALI_MORNING_CHANTING_SUBTITLES.length,
    offsetSeconds: 0.0,
    subtitles: PALI_MORNING_CHANTING_SUBTITLES,
    description: '南传早晚课（巴利原文）+ 五思法 + 隆波·慈悲喜舍（VkSSG7ZUxV0）：以巴利语罗马正字为主、泰语诵读音标为辅，严格按照视频屏幕翻页切分，涵盖礼敬三宝偈、三皈依、佛法僧随念、五思法及四无量心慈悲喜舍与泰语功德回向全篇词根语法拆解与纯现代口语大白话精校字幕。'
  },
  {
    id: 'lesson_pali_five_precepts',
    date: '',
    dateDisplay: '巴利原文 · 泰语为辅',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=lbn1tiqO9Hs',
    thaiVideoId: 'lbn1tiqO9Hs',
    thaiTitle: PALI_FIVE_PRECEPTS_TITLE,
    chineseVideoUrl: '',
    chineseVideoId: '',
    chineseTitle: PALI_FIVE_PRECEPTS_ZH_TITLE,
    combinedTitle: `${PALI_FIVE_PRECEPTS_ZH_TITLE} ｜ ${PALI_FIVE_PRECEPTS_TITLE}`,
    subtitleType: 'manual_verified',
    subtitleStatusLabel: '巴利原文仪轨精校字幕 (40句全篇)',
    sentenceCount: 40,
    offsetSeconds: 0.0,
    subtitles: PALI_FIVE_PRECEPTS_SUBTITLES,
    description: '上座部佛教受持三皈五戒（香积林寺视频 lbn1tiqO9Hs）：以规范巴利原文（Namo Tassa · Tisaraṇa · Pañcasīla）为主显示，泰语诵读脚本及朱拉隆功音标为辅，尾声以 สาธุ / Sādhu 回接随喜礼赞。'
  },
  {
    id: 'lesson_20261128',
    date: '2026-11-28',
    dateDisplay: '2026年11月28日',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=Ox56u-v2SMw',
    thaiVideoId: 'Ox56u-v2SMw',
    thaiTitle: LUANGPOR_NOV_28_TALK_TITLE,
    chineseVideoUrl: '',
    chineseVideoId: '',
    chineseTitle: LUANGPOR_NOV_28_TALK_ZH_TITLE,
    combinedTitle: `${LUANGPOR_NOV_28_TALK_ZH_TITLE} ｜ ${LUANGPOR_NOV_28_TALK_TITLE}`,
    subtitleType: 'manual_verified',
    subtitleStatusLabel: '官方人工精校字幕 (935句全篇)',
    sentenceCount: 935,
    offsetSeconds: 0.0,
    subtitles: LUANGPOR_NOV_28_SUBTITLES,
    description: 'Wat Suan Santidham 官方正式剪辑版（2026年11月28日《圆满戒定慧》），已完成全篇 935 句精细拆词、朱拉隆功五调音标核校、高僧公案与核心法义注释及双语对照绑定。'
  },
  {
    id: 'lesson_20261122',
    date: '2026-11-22',
    dateDisplay: '2026年11月22日',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=039BPpzqYdc',
    thaiVideoId: '039BPpzqYdc',
    thaiTitle: LUANGPOR_NOV_22_TALK_TITLE,
    chineseVideoUrl: 'https://www.youtube.com/watch?v=KLurLPg8m1w',
    chineseVideoId: 'KLurLPg8m1w',
    chineseTitle: LUANGPOR_NOV_22_TALK_ZH_TITLE,
    combinedTitle: `${LUANGPOR_NOV_22_TALK_ZH_TITLE} ｜ ${LUANGPOR_NOV_22_TALK_TITLE}`,
    subtitleType: 'manual_verified',
    subtitleStatusLabel: '官方人工精校字幕 (726句全篇)',
    sentenceCount: 726,
    offsetSeconds: 0.0,
    subtitles: LUANGPOR_NOV_22_SUBTITLES,
    description: 'Wat Suan Santidham 官方直播 & 解脱园中文同传（2026年11月22日），已完成全篇 726 句精细拆词、朱拉隆功五调音标核校与双轨精准绑定。'
  },
  {
    id: 'lesson_20261121',
    date: '2026-11-21',
    dateDisplay: '2026年11月21日',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=4j72ImUi_eY',
    thaiVideoId: '4j72ImUi_eY',
    thaiTitle: LUANGPOR_NOV_21_TALK_TITLE,
    chineseVideoUrl: 'https://www.youtube.com/watch?v=VDO2XNA8YsM',
    chineseVideoId: 'VDO2XNA8YsM',
    chineseTitle: LUANGPOR_NOV_21_TALK_ZH_TITLE,
    combinedTitle: `${LUANGPOR_NOV_21_TALK_ZH_TITLE} ｜ ${LUANGPOR_NOV_21_TALK_TITLE}`,
    subtitleType: 'manual_verified',
    subtitleStatusLabel: '官方人工精校字幕 (1,072句全篇)',
    sentenceCount: 1072,
    offsetSeconds: 0.0,
    subtitles: LUANGPOR_NOV_21_SUBTITLES,
    description: 'Wat Suan Santidham 官方直播 & 解脱园中文同传（2026年11月21日），已完成全篇 1,072 句精细拆词、朱拉隆功五调音标核校与双轨精准绑定。'
  },
  {
    id: 'lesson_20261108',
    date: '2026-11-08',
    dateDisplay: '2026年11月08日',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=2FkVMAUcaoE',
    thaiVideoId: '2FkVMAUcaoE',
    thaiTitle: LUANGPOR_NOV_08_TALK_TITLE,
    chineseVideoUrl: 'https://www.youtube.com/watch?v=UTWpguoj7Zo',
    chineseVideoId: 'UTWpguoj7Zo',
    chineseTitle: LUANGPOR_NOV_08_TALK_ZH_TITLE,
    combinedTitle: `${LUANGPOR_NOV_08_TALK_ZH_TITLE} ｜ ${LUANGPOR_NOV_08_TALK_TITLE}`,
    subtitleType: 'manual_verified',
    subtitleStatusLabel: '官方人工精校字幕 (1,179句全篇)',
    sentenceCount: 1179,
    offsetSeconds: 0.0,
    subtitles: LUANGPOR_NOV_08_SUBTITLES,
    description: 'Wat Suan Santidham 官方直播 & 解脱园中文同传（2026年11月08日），已完成全篇 1,179 句精细拆词、朱拉隆功五调音标核校与双轨精准绑定。'
  },
  {
    id: 'lesson_20261101',
    date: '2026-11-01',
    dateDisplay: '2026年11月01日',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=rsHw7pQE0Qc',
    thaiVideoId: 'rsHw7pQE0Qc',
    thaiTitle: LUANGPOR_NOV_01_TALK_TITLE,
    chineseVideoUrl: 'https://www.youtube.com/watch?v=wKItc8GjIVs',
    chineseVideoId: 'wKItc8GjIVs',
    chineseTitle: LUANGPOR_NOV_01_TALK_ZH_TITLE,
    combinedTitle: `${LUANGPOR_NOV_01_TALK_ZH_TITLE} ｜ ${LUANGPOR_NOV_01_TALK_TITLE}`,
    subtitleType: 'manual_verified',
    subtitleStatusLabel: '官方人工精校字幕 (543句全篇)',
    sentenceCount: 543,
    offsetSeconds: 0.0,
    subtitles: LUANGPOR_NOV_01_SUBTITLES,
    description: 'Wat Suan Santidham 官方供僧法会直播 & 解脱园中文同传（2026年11月01日），已完成全篇 543 句精细拆词、朱拉隆功五调音标核校与双轨音视频精准绑定。'
  },
  {
    id: 'lesson_20261031',
    date: '2026-10-31',
    dateDisplay: '2026年10月31日',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=Ydoxq7Hw-8Y',
    thaiVideoId: 'Ydoxq7Hw-8Y',
    thaiTitle: LUANGPOR_OCT_31_TALK_TITLE,
    chineseVideoUrl: 'https://www.youtube.com/watch?v=Zf07tYbYG9g',
    chineseVideoId: 'Zf07tYbYG9g',
    chineseTitle: LUANGPOR_OCT_31_TALK_ZH_TITLE,
    combinedTitle: `${LUANGPOR_OCT_31_TALK_ZH_TITLE} ｜ ${LUANGPOR_OCT_31_TALK_TITLE}`,
    subtitleType: 'manual_verified',
    subtitleStatusLabel: '官方人工精校字幕 (1,195句全篇)',
    sentenceCount: 1195,
    offsetSeconds: 0.0,
    subtitles: LUANGPOR_OCT_31_SUBTITLES,
    description: 'Wat Suan Santidham 官方直播 & 解脱园中文同传（2026年10月31日），已完成全篇 1,195 句双视频毫秒对齐。'
  },
  {
    id: 'lesson_20261018',
    date: '2026-10-18',
    dateDisplay: '2026年10月18日',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=F4-tJNYDpss',
    thaiVideoId: 'F4-tJNYDpss',
    thaiTitle: LUANGPOR_OCT_18_TALK_TITLE,
    chineseVideoUrl: 'https://www.youtube.com/watch?v=HR-O2XYifbI',
    chineseVideoId: 'HR-O2XYifbI',
    chineseTitle: LUANGPOR_OCT_18_TALK_ZH_TITLE,
    combinedTitle: `${LUANGPOR_OCT_18_TALK_ZH_TITLE} ｜ ${LUANGPOR_OCT_18_TALK_TITLE}`,
    subtitleType: 'manual_verified',
    subtitleStatusLabel: '官方人工精校字幕 (746句全篇)',
    sentenceCount: 746,
    offsetSeconds: 0.0,
    subtitles: LUANGPOR_OCT_18_SUBTITLES,
    description: 'Wat Suan Santidham 官方周日实况开示，已完成全篇 746 句中泰毫秒对齐与朱拉隆功音标释义。'
  },
  {
    id: 'lesson_20261017',
    date: '2026-10-17',
    dateDisplay: '2026年10月17日',
    thaiVideoUrl: 'https://www.youtube.com/watch?v=wx6pzQ9QltQ',
    thaiVideoId: 'wx6pzQ9QltQ',
    thaiTitle: DAILY_PRACTICE_TALK_TITLE,
    chineseVideoUrl: 'https://www.youtube.com/watch?v=HfYrKhJh_SU',
    chineseVideoId: 'HfYrKhJh_SU',
    chineseTitle: DAILY_PRACTICE_TALK_ZH_TITLE,
    combinedTitle: `${DAILY_PRACTICE_TALK_ZH_TITLE} ｜ ${DAILY_PRACTICE_TALK_TITLE}`,
    subtitleType: 'manual_verified',
    subtitleStatusLabel: '官方人工精校字幕 (1,198句全篇)',
    sentenceCount: 1198,
    offsetSeconds: 0.0,
    subtitles: DAILY_PRACTICE_SUBTITLES,
    description: 'Wat Suan Santidham 官方周六实况开示，已完成全篇 1,198 句逐词释义与毫秒双轨同步。'
  }
];

export interface DhammaExternalPlatform {
  id: string;
  name: string;
  domain: string;
  url: string;
}

// 弘法资源平台汇总（严格保留用户指定的 6 大官方与权威站点，移除所有臆测小字说明）
export const DHAMMA_EXTERNAL_PLATFORMS: DhammaExternalPlatform[] = [
  {
    id: 'yixin',
    name: '一心',
    domain: 'satipatthana.life',
    url: 'https://www.satipatthana.life/'
  },
  {
    id: 'fazang',
    name: '法藏',
    domain: 'dhamma.cn',
    url: 'https://dhamma.cn'
  },
  {
    id: 'jietuoyuan',
    name: '解脱园',
    domain: 'jietuoyuan.com',
    url: 'https://www.jietuoyuan.com/'
  },
  {
    id: 'ganluyu',
    name: '甘露雨',
    domain: 'ganluyu.net',
    url: 'https://www.ganluyu.net/'
  },
  {
    id: 'facebook',
    name: 'Facebook',
    domain: 'facebook.com/JieTuoYuan',
    url: 'https://www.facebook.com/JieTuoYuan'
  },
  {
    id: 'youtube',
    name: 'YouTube',
    domain: 'youtube.com/@JieTuoYuan',
    url: 'https://www.youtube.com/@JieTuoYuan'
  }
];
