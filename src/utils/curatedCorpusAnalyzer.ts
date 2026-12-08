import { CuratedLesson } from '../types';
import { CURATED_LESSONS_PRESETS } from '../data/presetLessonsLibrary';
import { SOLIDIFIED_DHAMMA_TRANSCRIPTS } from '../data/solidifiedDhammaTranscripts';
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
  officialTranscriptHits: number;
  lessonCount: number;
  chars: string[];
  keyMappings: CuratedKeyMapping[];
  sentences: CuratedCorpusSentence[];
}

export interface CuratedCorpusSummary {
  scope: CorpusScope;
  lessonCount: number;
  sentenceCount: number;
  totalTop100Occurrences: number;
  officialTalkCount: number;
  words: CuratedCorpusWord[];
}

// 严格剔除纯虚词、代词、连词、语气助词及与修证无关的口语粘连碎片
// 确保 Top 100 每个词皆为真实有意义的隆波法谈高频固定法语 / 实修核心词
const CORPUS_STOP_WORDS = new Set<string>([
  'ก็', 'ไป', 'เรา', 'มัน', 'ที่', 'แล้ว', 'ไม่', 'จะ', 'เป็น', 'มี', 'ได้', 'ว่า', 'มา', 'นี้', 'นั้น',
  'ให้', 'ถ้า', 'แต่', 'เลย', 'พอ', 'อะไร', 'อย่าง', 'ของ', 'ท่าน', 'คือ', 'คน', 'ตัว', 'ใน', 'เวลา',
  'กับ', 'ขึ้น', 'การ', 'หนึ่ง', 'ยัง', 'ไม่ใช่', 'มาก', 'หรือ', 'เอง', 'เพราะ', 'เข้า', 'ออก', 'บอก',
  'ทำ', 'ต้อง', 'อยู่', 'อัน', 'นะ', 'ครับ', 'ค่ะ', 'นี่', 'โน่น', 'นั่น', 'ตรง', 'ไหน', 'ไร', 'เท่า',
  'แค่', 'ตั้ง', 'ด้วย', 'จาก', 'ถึง', 'ต่อ', 'เพื่อ', 'กัน', 'ไว้', 'ลง', 'เอา', 'ส่ง', 'รับ',
  'ใช้', 'เกิด', 'แก่', 'ส่วน', 'ด้าน', 'เรื่อง', 'คำ', 'ชื่อ', 'แบบ', 'พวก', 'เหล่า', 'ผู้', 'ทั้ง',
  'บาง', 'ทุก', 'ซึ่ง', 'อันนี้', 'อย่างนี้', 'อย่างนั้น', 'ตอน', 'ช่วง', 'เวลาที่', 'ตอนที่', 'ทำให้',
  'ความ', 'มันเป็น', 'มันก็', 'เขา', 'เธอ', 'คุณ', 'ผม', 'ฉัน', 'อาตมา', 'โยม', 'นะโยม', 'จ๊ะ', 'ล่ะ',
  'เถอะ', 'สิ', 'หรอก', 'ดอก', 'มั้ง', 'แหละ', 'ไง', 'ซิ', 'น่ะ', 'เนี่ย', 'ฮะ', 'เอ่อ', 'อืม', 'อ้า',
  'พุท', 'โธ', 'องค์', 'สิ่ง', 'สิ่งที่', 'กำลัง', 'ทั้งหลาย', 'เกิดแล้ว', 'จริงๆ', 'จริง', 'ไหม', 'มั้ย', 'หรือเปล่า',
  'อย่างไร', 'ยังไง', 'ทำไม', 'เมื่อไร', 'เมื่อไหร่', 'คราว', 'ครั้ง', 'ที', 'วัน', 'เดือน', 'ปี', 'เดี๋ยว',
  'สัก', 'นิด', 'หน่อย', 'ค่อย', 'เพิ่ง', 'เคย', 'มัก', 'อาจ', 'คง', 'น่า', 'ควร', 'ได้แก่',
  'รวม', 'แยก', 'อีก', 'ด้วยกัน', 'เช่น', 'เหมือน', 'คล้าย', 'ต่าง', 'กว่า', 'ที่สุด', 'ยิ่ง', 'เกิน',
  'เกือบ', 'แทบ', 'พอดี', 'พร้อม', 'เสร็จ', 'จบ', 'หมด', 'เหลือ', 'ขาด', 'เกินไป', 'น้อย', 'ใหญ่', 'เล็ก',
  'สูง', 'ต่ำ', 'ยาว', 'สั้น', 'ใกล้', 'ไกล', 'ใหม่', 'เก่า', 'ก่อน', 'หลัง', 'ระหว่าง', 'ข้าง', 'นอก',
  'บน', 'ล่าง', 'ซ้าย', 'ขวา', 'หน้า', 'กลาง', 'สุด', 'แรก', 'ถัด', 'ต่อมา', 'ปัจจุบัน', 'อดีต', 'อนาคต',
  'นั้นเอง', 'นั่นเอง', 'นี่เอง', 'แบบนี้', 'เช่นนี้', 'ดังนั้น', 'ฉะนั้น', 'เพราะฉะนั้น', 'ถึงแม้',
  'ถ้าหาก', 'หากว่า', 'แม้ว่า', 'นอกจาก', 'เฉพาะ', 'ทั่วไป', 'ธรรมดา', 'ปกติ', 'แปลก',
  'ไม่มี', 'ไม่ได้', 'แล้วก็', 'เบอร์', 'เรื่อยๆ', 'ตัวเอง', 'และ', 'เยอะ', 'พูด', 'อย่า', 'ทำงาน',
  'บางที', 'บ้าง', 'จน', 'กลับ', 'เดียว', 'ค่อยๆ', 'หา', 'ถาม', 'ต่อไป', 'เมื่อ', 'พวกเรา',
  'ตาม', 'ใคร', 'ง่าย', 'เรียก', 'ตลอด', 'บางคน', 'ใช่', 'เข้าไป', 'บอกว่า', 'นอน', 'ขึ้นมา',
  'เจอ', 'เฉยๆ', 'ตอนนี้', 'วันนี้', 'หาย', 'วัด', 'หลงไป', 'ไม่รู้', 'นาน', 'ไปเรื่อยๆ', 'ชั่ว', 'ชั่วโมง',
  'งาน', 'คอย', 'ขอ', 'มันไม่', 'อย่างเดียว', 'ทั้งหมด', 'ทุกอย่าง', 'ทุกคน', 'ที่จริง',
  'สำหรับ', 'ทาง', 'เริ่ม', 'ยาก', 'ดี', 'ตัวเรา', 'ชีวิต', 'ชอบ', 'พัฒนา', 'อยาก', 'เรียน', 'สอน',
  'ถูก', 'ผิด', 'ผล', 'เหตุ', 'ก็จะ', 'ตัวนี้', 'ไม่ต้อง', 'ทีแรก', 'ใช้ได้', 'ส่วนใหญ่', 'คล้ายๆ',
  'โดย', 'อื่น', 'ก็ได้', 'ทั้งวัน', 'หลาย', 'แต่ว่า', 'ก็เลย', 'ไม่เห็น', 'รู้ว่า', 'ให้รู้', 'ปุ๊บ',
  'เก่ง', 'ผ่าน', 'กิน', 'บ้าน', 'สั่ง', 'น้ำ', 'อ่าน', 'วิธี', 'เที่ยง', 'อยู่กับ', 'เกิดขึ้น',
  'จะเห็น', 'ก็คือ', 'ก็เห็น', 'อย่าไป', 'ลงไป', 'ชนิด', 'จุด', 'แก้', 'ทัน',
  'ขึ้นมา', 'เข้าไป', 'ออกมา', 'ลงมา', 'ไปเรื่อย', 'ตั้งแต่', 'ทำได้', 'เหมือนกัน', 'ๆ',
]);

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

// 预索引官网 20 篇法谈实录文本，用于跨语料库交叉印证词频
const OFFICIAL_TRANSCRIPT_ARTICLES: Array<{ id: number; thaiText: string }> = (() => {
  const dt = SOLIDIFIED_DHAMMA_TRANSCRIPTS as any;
  if (!dt || !Array.isArray(dt.articles)) return [];
  return dt.articles.map((a: any) => ({
    id: a.id,
    thaiText: Array.isArray(a.sentences) ? a.sentences.join('\n') : '',
  }));
})();

function countOfficialTranscriptHits(wordThai: string): number {
  if (!wordThai || OFFICIAL_TRANSCRIPT_ARTICLES.length === 0) return 0;
  let total = 0;
  for (const art of OFFICIAL_TRANSCRIPT_ARTICLES) {
    if (!art.thaiText.includes(wordThai)) continue;
    let idx = 0;
    while (true) {
      const found = art.thaiText.indexOf(wordThai, idx);
      if (found === -1) break;
      total += 1;
      idx = found + wordThai.length;
    }
  }
  return total;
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
  const firstSegment = cleaned.split(/[\/｜|;；,，(（]/)[0]?.trim() || cleaned;
  return firstSegment.length <= 8 ? firstSegment : `${firstSegment.slice(0, 8)}…`;
}

function scoreSentenceForDisplay(thai: string, wordThai: string, hasChinese: boolean): number {
  const len = thai.length;
  let score = 0;
  if (len >= 20 && len <= 76) score += 45;
  else if (len > 76 && len <= 120) score += 25;
  else if (len >= 12) score += 12;

  if (thai.includes(wordThai)) score += 25;
  if (hasChinese) score += 15;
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

  interface CandidateEntry {
    sentence: CuratedCorpusSentence;
    score: number;
  }

  interface Bucket {
    thai: string;
    frequency: number;
    romanization: string;
    chinese: string;
    lessonIds: Set<string>;
    // 按 lesson.id 分桶保存最佳例句，确保跨每场开示均衡收集，绝不扎堆在同一场里
    byLessonCandidates: Map<string, CandidateEntry[]>;
    seenSentenceIds: Set<string>;
  }

  const wordMap = new Map<string, Bucket>();
  let totalSentences = 0;

  for (const lesson of targetLessons) {
    const shortLessonTitle =
      lesson.chineseTitle
        .replace(/^\d{4}年\d{1,2}月\d{1,2}日/, '')
        .replace(/（.*?）/g, '')
        .replace(/隆波帕默尊者|网络直播|官方开示/g, '')
        .trim() || lesson.chineseTitle;

    for (const line of lesson.subtitles || []) {
      totalSentences += 1;
      const lineThai = (line.thai || '').trim();
      const lineZh = (line.chinese || '').trim();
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
        chinese: lineZh,
      };

      for (const tok of line.words || []) {
        const wThai = (tok.thai || '').trim();
        if (!wThai || wThai.length < 2 || wThai.length > 20 || !/[\u0E00-\u0E7F]/.test(wThai)) continue;
        if (CORPUS_STOP_WORDS.has(wThai)) continue;

        let bucket = wordMap.get(wThai);
        if (!bucket) {
          bucket = {
            thai: wThai,
            frequency: 0,
            romanization: (tok.romanization || '').trim(),
            chinese: (tok.chinese || '').trim(),
            lessonIds: new Set<string>(),
            byLessonCandidates: new Map<string, CandidateEntry[]>(),
            seenSentenceIds: new Set<string>(),
          };
          wordMap.set(wThai, bucket);
        }

        bucket.frequency += 1;
        if (!bucket.romanization && tok.romanization) bucket.romanization = tok.romanization.trim();
        if (!bucket.chinese && tok.chinese) bucket.chinese = tok.chinese.trim();
        bucket.lessonIds.add(lesson.id);

        if (!bucket.seenSentenceIds.has(sentenceObj.id) && !/[0-9“”–]/.test(lineThai)) {
          bucket.seenSentenceIds.add(sentenceObj.id);
          const list = bucket.byLessonCandidates.get(lesson.id) || [];
          const score = scoreSentenceForDisplay(lineThai, wThai, Boolean(lineZh));
          // 每场开示最多保留前 4 条高分句子，避免单场撑爆、全站各场均衡覆盖
          if (list.length < 4) {
            list.push({ sentence: sentenceObj, score });
            list.sort((a, b) => b.score - a.score);
            bucket.byLessonCandidates.set(lesson.id, list);
          } else if (score > list[list.length - 1].score) {
            list[list.length - 1] = { sentence: sentenceObj, score };
            list.sort((a, b) => b.score - a.score);
          }
        }
      }
    }
  }

  // 要求至少跨越 3 场不同开示（确保通用性）且具备中文释义，彻底杜绝单场偏词霸榜
  const minLessons = targetLessons.length >= 3 ? 3 : 1;
  const rankedList = [...wordMap.values()]
    .filter((b) => b.chinese && b.lessonIds.size >= minLessons && b.byLessonCandidates.size > 0)
    .sort((a, b) => {
      if (b.frequency !== a.frequency) return b.frequency - a.frequency;
      return b.lessonIds.size - a.lessonIds.size;
    })
    .slice(0, 100);

  // 跨课件轮询抽取例句：第 1 轮从每场不同开示各取最优 1 句，确保前 3 句来自 3 场完全不同的开示
  const pickDiverseSentences = (
    byLesson: Map<string, CandidateEntry[]>,
    rankOffset: number,
    maxCount = 12
  ): CuratedCorpusSentence[] => {
    const lessonQueues = [...byLesson.values()].map((arr) => [...arr]);
    // 稍微按排名错开起始开示顺序，让不同高频词展示各自最丰富多样的开示日期
    if (lessonQueues.length > 1) {
      const shift = rankOffset % lessonQueues.length;
      const rotated = [...lessonQueues.slice(shift), ...lessonQueues.slice(0, shift)];
      lessonQueues.splice(0, lessonQueues.length, ...rotated);
    }

    const picked: CuratedCorpusSentence[] = [];
    let round = 0;
    while (picked.length < maxCount) {
      let addedThisRound = false;
      for (const q of lessonQueues) {
        if (round < q.length) {
          picked.push(q[round].sentence);
          addedThisRound = true;
          if (picked.length >= maxCount) break;
        }
      }
      if (!addedThisRound) break;
      round += 1;
    }
    return picked;
  };

  let totalTop100Occurrences = 0;
  const words: CuratedCorpusWord[] = rankedList.map((b, idx) => {
    totalTop100Occurrences += b.frequency;
    const officialTranscriptHits = countOfficialTranscriptHits(b.thai);
    return {
      rank: idx + 1,
      thai: b.thai,
      romanization: b.romanization || b.thai,
      chinese: b.chinese,
      shortChinese: shortenChineseGloss(b.chinese),
      frequency: b.frequency,
      officialTranscriptHits,
      lessonCount: b.lessonIds.size,
      chars: Array.from(b.thai),
      keyMappings: getKeyMappingsForText(b.thai),
      sentences: pickDiverseSentences(b.byLessonCandidates, idx, 12),
    };
  });

  const summary: CuratedCorpusSummary = {
    scope,
    lessonCount: targetLessons.length,
    sentenceCount: totalSentences,
    totalTop100Occurrences,
    officialTalkCount: OFFICIAL_TRANSCRIPT_ARTICLES.length,
    words,
  };

  if (isDefaultLessons) {
    corpusCache.set(cacheKey, summary);
  }

  return summary;
}
