import { CuratedLesson } from '../types';
import { CURATED_LESSONS_PRESETS } from '../data/presetLessonsLibrary';
import { THAI_KEDMANEE_LAYOUT } from '../components/ThaiKedmaneeKeyboard';
import { thaiAudio } from './thaiAudioSynthesizer';

export type CorpusTier = 10 | 20 | 30 | 40 | 50 | 100;
export type CorpusScope = 'luangpor' | 'all';

export interface CuratedKeyMapping {
  char: string;
  indexInText: number;
  qwerty: string;
  requiresShift: boolean;
  unshiftedChar: string;
  shiftedChar: string;
  nameThai: string;
  nameZh: string;
}

export interface CuratedCorpusSentence {
  id: string;
  lessonId: string;
  lessonTitle: string;
  lessonDate: string;
  speaker: string;
  timeStart: string;
  thai: string;
  romanization: string;
  chinese: string;
}

export interface CuratedCorpusWord {
  rank: number;
  thai: string;
  romanization: string;
  chinese: string;
  shortChinese: string;
  frequency: number;
  lessonCount: number;
  chars: string[];
  keyMappings: CuratedKeyMapping[];
  sentences: CuratedCorpusSentence[];
}

export interface CuratedCorpusSummary {
  scope: CorpusScope;
  lessonCount: number;
  sentenceCount: number;
  words: CuratedCorpusWord[];
}

// 过滤分片残词或纯功能填充词，确保 Top 100 皆为真实有修证意义的隆波法语核心词
const CORPUS_STOP_WORDS = new Set<string>([
  'พุท',
  'โธ',
  'ตอน',
  'สิ่ง',
  'สิ่งที่',
  'กำลัง',
  'ทั้งหลาย',
  'เกิดแล้ว',
  'องค์',
  'ที่',
  'และ',
  'หรือ',
  'ว่า',
  'นี้',
  'นั้น',
  'ได้',
  'ไม่',
  'มี',
  'เป็น',
  'จะ',
  'ให้',
  'กับ',
  'ใน',
  'จาก',
  'ก็',
  'แล้ว',
  'เลย',
  'นะ',
  'ครับ',
  'ค่ะ',
  'มัน',
  'เรา',
  'เขา',
  'อัน',
  'อย่าง',
  'คือ',
  'ๆ',
]);

// 缓存，避免在打字过程中重复全量扫描上千条字幕
const corpusCache = new Map<string, CuratedCorpusSummary>();

// 预建泰文字符 -> Kedmanee 键位查找表
const CHAR_TO_KEY_MAP = new Map<
  string,
  { qwerty: string; requiresShift: boolean; unshiftedChar: string; shiftedChar: string }
>();

for (const row of THAI_KEDMANEE_LAYOUT) {
  for (const key of row) {
    if (key.unshifted && !CHAR_TO_KEY_MAP.has(key.unshifted)) {
      CHAR_TO_KEY_MAP.set(key.unshifted, {
        qwerty: key.qwerty.toUpperCase(),
        requiresShift: false,
        unshiftedChar: key.unshifted,
        shiftedChar: key.shifted,
      });
    }
    if (key.shifted && !CHAR_TO_KEY_MAP.has(key.shifted)) {
      CHAR_TO_KEY_MAP.set(key.shifted, {
        qwerty: key.qwerty.toUpperCase(),
        requiresShift: true,
        unshiftedChar: key.unshifted,
        shiftedChar: key.shifted,
      });
    }
  }
}

export function getKeyMappingsForText(text: string): CuratedKeyMapping[] {
  const chars = Array.from(text);
  return chars.map((char, indexInText) => {
    if (char === ' ') {
      return {
        char,
        indexInText,
        qwerty: 'SPACE',
        requiresShift: false,
        unshiftedChar: ' ',
        shiftedChar: ' ',
        nameThai: 'เว้นวรรค',
        nameZh: '空格',
      };
    }

    const mapped = CHAR_TO_KEY_MAP.get(char);
    const info = thaiAudio.getCharInfo(char);

    return {
      char,
      indexInText,
      qwerty: mapped ? mapped.qwerty : '?',
      requiresShift: mapped ? mapped.requiresShift : false,
      unshiftedChar: mapped ? mapped.unshiftedChar : char,
      shiftedChar: mapped ? mapped.shiftedChar : char,
      nameThai: info.nameThai,
      nameZh: info.nameZh,
    };
  });
}

function shortenChineseGloss(raw: string): string {
  const cleaned = raw.trim();
  if (!cleaned) return '';
  // 取分号、斜杠或括号前最凝练的词义
  const firstSegment = cleaned.split(/[\/｜|;；,，(（]/)[0]?.trim() || cleaned;
  return firstSegment.length <= 8 ? firstSegment : `${firstSegment.slice(0, 8)}…`;
}

function scoreSentenceForDisplay(thai: string, wordThai: string): number {
  const len = thai.length;
  // 优选 16–78 字符、结构完整且词出现明确的法谈句子
  let score = 0;
  if (len >= 16 && len <= 78) score += 40;
  else if (len > 78 && len <= 125) score += 20;
  else if (len >= 10) score += 10;

  if (thai.includes(wordThai)) score += 25;
  // 优先完整泰语词句，略微降权过多英文/标点混杂句
  if (!/[a-zA-Z]{4,}/.test(thai)) score += 10;
  return score;
}

export function buildCuratedDharmaCorpus(
  scope: CorpusScope = 'luangpor',
  lessons: CuratedLesson[] = CURATED_LESSONS_PRESETS
): CuratedCorpusSummary {
  const isDefaultLessons = lessons === CURATED_LESSONS_PRESETS;
  const cacheKey = `${scope}_${lessons.length}`;
  if (isDefaultLessons && corpusCache.has(cacheKey)) {
    return corpusCache.get(cacheKey)!;
  }

  const targetLessons =
    scope === 'luangpor'
      ? lessons.filter((l) => l.speaker.includes('隆波'))
      : lessons;

  interface Bucket {
    thai: string;
    frequency: number;
    coreHits: number;
    romanization: string;
    chinese: string;
    lessonIds: Set<string>;
    sentenceCandidates: Array<{ sentence: CuratedCorpusSentence; score: number }>;
    seenSentenceIds: Set<string>;
  }

  const wordMap = new Map<string, Bucket>();
  let totalSentences = 0;

  for (const lesson of targetLessons) {
    const shortLessonTitle = lesson.chineseTitle
      .replace(/^\d{4}年\d{1,2}月\d{1,2}日/, '')
      .replace(/（.*?）/g, '')
      .replace(/隆波帕默尊者|网络直播|官方开示/g, '')
      .trim() || lesson.chineseTitle;

    for (const line of lesson.subtitles || []) {
      totalSentences += 1;
      const lineThai = (line.thai || '').trim();
      if (!lineThai || !/[\u0E00-\u0E7F]/.test(lineThai)) continue;

      const sentenceObj: CuratedCorpusSentence = {
        id: `${lesson.id}_${line.id}`,
        lessonId: lesson.id,
        lessonTitle: shortLessonTitle || lesson.chineseTitle,
        lessonDate: lesson.date,
        speaker: lesson.speaker.split(' ')[0] || lesson.speaker,
        timeStart: line.timeStart || '00:00',
        thai: lineThai,
        romanization: (line.romanization || '').trim(),
        chinese: (line.chinese || '').trim(),
      };

      for (const tok of line.words || []) {
        const wThai = (tok.thai || '').trim();
        if (!wThai || wThai.length < 2 || !/[\u0E00-\u0E7F]/.test(wThai)) continue;
        if (CORPUS_STOP_WORDS.has(wThai)) continue;
        // 排除带空格的过长散句碎片，优先固定法语词/短语
        if (wThai.length > 20) continue;

        let bucket = wordMap.get(wThai);
        if (!bucket) {
          bucket = {
            thai: wThai,
            frequency: 0,
            coreHits: 0,
            romanization: (tok.romanization || '').trim(),
            chinese: (tok.chinese || '').trim(),
            lessonIds: new Set<string>(),
            sentenceCandidates: [],
            seenSentenceIds: new Set<string>(),
          };
          wordMap.set(wThai, bucket);
        }

        bucket.frequency += 1;
        if (tok.isCore) bucket.coreHits += 1;
        if (!bucket.romanization && tok.romanization) bucket.romanization = tok.romanization.trim();
        if (!bucket.chinese && tok.chinese) bucket.chinese = tok.chinese.trim();
        bucket.lessonIds.add(lesson.id);

        if (!bucket.seenSentenceIds.has(sentenceObj.id) && bucket.sentenceCandidates.length < 28) {
          bucket.seenSentenceIds.add(sentenceObj.id);
          bucket.sentenceCandidates.push({
            sentence: sentenceObj,
            score: scoreSentenceForDisplay(lineThai, wThai),
          });
        }
      }
    }
  }

  // 只纳入被标注为核心法语或高频且具备中文释义的实词
  const rankedList = [...wordMap.values()]
    .filter((b) => b.coreHits > 0 && b.chinese && b.sentenceCandidates.length > 0)
    .sort((a, b) => {
      if (b.frequency !== a.frequency) return b.frequency - a.frequency;
      return b.lessonIds.size - a.lessonIds.size;
    })
    .slice(0, 100);

  const words: CuratedCorpusWord[] = rankedList.map((b, idx) => {
    const sortedSentences = [...b.sentenceCandidates]
      .sort((x, y) => y.score - x.score)
      .slice(0, 6)
      .map((item) => item.sentence);

    return {
      rank: idx + 1,
      thai: b.thai,
      romanization: b.romanization || b.thai,
      chinese: b.chinese,
      shortChinese: shortenChineseGloss(b.chinese),
      frequency: b.frequency,
      lessonCount: b.lessonIds.size,
      chars: Array.from(b.thai),
      keyMappings: getKeyMappingsForText(b.thai),
      sentences: sortedSentences,
    };
  });

  const summary: CuratedCorpusSummary = {
    scope,
    lessonCount: targetLessons.length,
    sentenceCount: totalSentences,
    words,
  };

  if (isDefaultLessons) {
    corpusCache.set(cacheKey, summary);
  }

  return summary;
}
