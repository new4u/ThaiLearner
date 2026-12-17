import { CuratedLesson } from '../types';
import {
  HIDDEN_LP_CHOB_4_CHAPTERS,
  HIDDEN_LP_CHOB_4_KEY_TERMS,
  HIDDEN_LP_CHOB_4_SUBTITLES,
  HIDDEN_LP_CHOB_4_TITLE,
  HIDDEN_LP_CHOB_4_ZH_TITLE,
  HiddenChapterMarker,
} from './hiddenLuangpuChobPart4';

export interface HiddenCatalogEntry {
  slug: string;
  shareHash: string;
  badgeLabel: string;
  summary: string;
  chapters: HiddenChapterMarker[];
  lesson: CuratedLesson;
}

export const PRODUCTION_SITE_ORIGIN = 'https://taixue.netlify.app';
export const DEFAULT_HIDDEN_LESSON_SLUG = 'lp-chob-4';

export const HIDDEN_CATALOG_ENTRIES: HiddenCatalogEntry[] = [
  {
    slug: 'lp-chob-4',
    shareHash: '#/hidden/lp-chob-4',
    badgeLabel: '隐藏款专题 · 泰语/伊桑语原声精校拆解',
    summary:
      '由古巴桂（ครูบากล้วย）忆述泰国林居高僧隆普乔（หลวงปู่ชอบ ฐานสโม）于缅甸景栋旧熊洞证得“ธรรมธาตุ / เตวิชโช（三明阿罗汉）”、与阿姜曼尊者公案、正念修行根本，以及 1991 年纽约警示与未来世局之“อนาคตังสญาณ（未来分智）”口述全本 449 句精校课件。',
    chapters: HIDDEN_LP_CHOB_4_CHAPTERS,
    lesson: {
      id: 'hidden_lesson_lp_chob_part4',
      date: '2026-12-17',
      category: 'dhamma_talk',
      title: HIDDEN_LP_CHOB_4_TITLE,
      chineseTitle: HIDDEN_LP_CHOB_4_ZH_TITLE,
      speaker: 'ครูบากล้วย（เล่าเรื่องหลวงปู่ชอบ ฐานสโม）',
      source: 'หนุ่มคงกระพัน OFFICIAL · คุยคุ้ยคน（隐藏款定向共学目录）',
      thaiVideoUrl: 'https://youtu.be/hblwsyK1iEs?si=Lwp_JXP24X-fe4kh',
      chineseVideoUrl: '',
      thaiVideoId: 'hblwsyK1iEs',
      chineseVideoId: '',
      defaultOffsetSeconds: 0,
      totalSentences: HIDDEN_LP_CHOB_4_SUBTITLES.length,
      tags: ['หลวงปู่ชอบ', 'เตวิชโช', 'ธรรมธาตุ', 'อนาคตังสญาณ', 'ภาษาอีสาน', '隐藏款'],
      keyTerms: HIDDEN_LP_CHOB_4_KEY_TERMS,
      subtitles: HIDDEN_LP_CHOB_4_SUBTITLES,
      curationType: 'official',
      status: 'approved',
      mediaLinks: [
        {
          id: 'yt_lp_chob_4',
          label: 'YouTube 原片直达 (หนุ่มคงกระพัน OFFICIAL)',
          kind: 'youtube',
          url: 'https://youtu.be/hblwsyK1iEs?si=Lwp_JXP24X-fe4kh',
          isPrimary: true,
        },
      ],
    },
  },
];

export function getHiddenEntryBySlug(slug?: string | null): HiddenCatalogEntry {
  if (slug) {
    const clean = slug.trim().toLowerCase();
    const matched = HIDDEN_CATALOG_ENTRIES.find((entry) => entry.slug.toLowerCase() === clean);
    if (matched) return matched;
  }
  return HIDDEN_CATALOG_ENTRIES[0];
}

export function buildHiddenShareUrl(slug: string = DEFAULT_HIDDEN_LESSON_SLUG): string {
  return `${PRODUCTION_SITE_ORIGIN}/hidden/${slug}`;
}
