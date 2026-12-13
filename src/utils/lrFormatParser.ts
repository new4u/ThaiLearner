import { SubtitleLine, WordToken, WordStatus } from '../types';
import { CHULA_IPA_DICTIONARY, normalizeThaiSaraAm, transliterateThaiSyllableToChulaIPA } from './chulaIpaDict';

// 导出与朱拉隆功大学标准音标库完全同步的离线词典
export const THAI_OFFLINE_DICTIONARY = CHULA_IPA_DICTIONARY;

// 缓存按长度降序排列的词条键，避免每句重复排序
const SORTED_DICT_KEYS = Object.keys(THAI_OFFLINE_DICTIONARY).sort((a, b) => b.length - a.length);

// 按首字符分桶的词典索引（加速 DP 分词匹配）
const DICT_BY_FIRST_CHAR = new Map<string, string[]>();
for (const key of SORTED_DICT_KEYS) {
  if (!key) continue;
  const first = key[0];
  let bucket = DICT_BY_FIRST_CHAR.get(first);
  if (!bucket) {
    bucket = [];
    DICT_BY_FIRST_CHAR.set(first, bucket);
  }
  bucket.push(key);
}

const THAI_WORD_SEGMENTER: Intl.Segmenter | null =
  typeof Intl !== 'undefined' && typeof (Intl as any).Segmenter === 'function'
    ? new (Intl as any).Segmenter('th', { granularity: 'word' })
    : null;

const THAI_DIGIT_MAP: Record<string, { ipa: string; cn: string }> = {
  '๐': { ipa: 'sǔun', cn: '零' },
  '๑': { ipa: 'nɯ̀ŋ', cn: '一' },
  '๒': { ipa: 'sɔ̌ɔŋ', cn: '二' },
  '๓': { ipa: 'sǎam', cn: '三' },
  '๔': { ipa: 'sìi', cn: '四' },
  '๕': { ipa: 'hâa', cn: '五' },
  '๖': { ipa: 'hòk', cn: '六' },
  '๗': { ipa: 'cèt', cn: '七' },
  '๘': { ipa: 'pɛ̀ɛt', cn: '八' },
  '๙': { ipa: 'kâaw', cn: '九' },
};

function makeTokenFromWord(w: string, wordIndex: number): WordToken {
  const dictHit = THAI_OFFLINE_DICTIONARY[w];
  if (dictHit) {
    return {
      id: `tok_${wordIndex}`,
      thai: w,
      romanization: dictHit.ipa,
      chinese: dictHit.cn,
      tip: dictHit.tip || '朱拉 Adapted IPA 标音',
      isCore: dictHit.isCore || false,
      rootBreakdown: dictHit.root || '',
      status: 'unmarked' as WordStatus,
      startOffset: (wordIndex + 1) * 0.8,
      endOffset: (wordIndex + 2) * 0.8,
    };
  }
  if (/^[๐-๙]+$/.test(w)) {
    const ipa = Array.from(w).map((ch) => THAI_DIGIT_MAP[ch]?.ipa || ch).join(' ');
    const cn = w.length === 1 ? (THAI_DIGIT_MAP[w]?.cn || w) : Array.from(w).map((ch) => THAI_DIGIT_MAP[ch]?.cn || ch).join('');
    return {
      id: `tok_${wordIndex}`,
      thai: w,
      romanization: ipa,
      chinese: cn,
      tip: '泰文数字',
      isCore: false,
      rootBreakdown: '',
      status: 'unmarked' as WordStatus,
      startOffset: (wordIndex + 1) * 0.8,
      endOffset: (wordIndex + 2) * 0.8,
    };
  }
  if (/^[A-Za-z0-9\-]+$/.test(w)) {
    const isNum = /^[0-9\-]+$/.test(w);
    return {
      id: `tok_${wordIndex}`,
      thai: w,
      romanization: w,
      chinese: isNum ? '（数字）' : '（英文词）',
      tip: isNum ? '数值' : '英文术语',
      isCore: false,
      rootBreakdown: '',
      status: 'unmarked' as WordStatus,
      startOffset: (wordIndex + 1) * 0.8,
      endOffset: (wordIndex + 2) * 0.8,
    };
  }
  return {
    id: `tok_${wordIndex}`,
    thai: w,
    romanization: transliterateThaiSyllableToChulaIPA(w),
    chinese: '（待校释义）',
    tip: '朱拉 Adapted IPA 标音',
    status: 'unmarked' as WordStatus,
    startOffset: (wordIndex + 1) * 0.8,
    endOffset: (wordIndex + 2) * 0.8,
  };
}

function segmentThaiRunDP(run: string): string[] {
  const n = run.length;
  if (n === 0) return [];

  const isLegalBoundary = (pos: number): boolean => {
    if (pos <= 0 || pos >= n) return true;
    // 不可在后置/上下元音、声调符、ฆาฏ符前切分
    if (/[\u0E30-\u0E3A\u0E47-\u0E4E]/.test(run[pos])) return false;
    // 不可在前置元音 เ แ โ ใ ไ 后立即切分
    if (/[เแโใไ]/.test(run[pos - 1])) return false;
    // 不可在带 ์（thanthakhat）的静音辅音前切分
    if (run[pos + 1] === '์') return false;
    return true;
  };

  // 获取 Intl.Segmenter 对该纯泰文片段的整词跨度候选
  const segSpans = new Map<number, number[]>();
  if (THAI_WORD_SEGMENTER) {
    for (const seg of THAI_WORD_SEGMENTER.segment(run)) {
      if (!seg.isWordLike) continue;
      const start = seg.index;
      const end = start + seg.segment.length;
      if (isLegalBoundary(start) && isLegalBoundary(end)) {
        const list = segSpans.get(start) || [];
        list.push(end);
        segSpans.set(start, list);
      }
    }
  }

  const dp = new Array<number>(n + 1).fill(-1e9);
  const nextPos = new Array<number>(n + 1).fill(n);
  dp[n] = 0;

  for (let i = n - 1; i >= 0; i--) {
    if (!isLegalBoundary(i)) continue;

    let bestScore = -1e9;
    let bestEnd = n;
    let matchedAny = false;

    // 1. 词典匹配候选（优先长复合词，避免短词抢占）
    const bucket = DICT_BY_FIRST_CHAR.get(run[i]);
    if (bucket) {
      for (const key of bucket) {
        const end = i + key.length;
        if (end > n || !run.startsWith(key, i)) continue;
        if (!isLegalBoundary(end)) continue;
        const stepScore = key.length === 1 ? 2 : key.length * 10 - 6;
        const total = stepScore + dp[end];
        if (total > bestScore) {
          bestScore = total;
          bestEnd = end;
          matchedAny = true;
        }
      }
    }

    // 2. Intl.Segmenter 整词跨度候选
    const segEnds = segSpans.get(i);
    if (segEnds) {
      for (const end of segEnds) {
        const len = end - i;
        const stepScore = len * 6 - 5;
        const total = stepScore + dp[end];
        if (total > bestScore) {
          bestScore = total;
          bestEnd = end;
          matchedAny = true;
        }
      }
    }

    // 3. 短未知片段跨越至邻近合法边界（解决 Intl.Segmenter 黏连词典词的问题）
    let scanned = 0;
    for (let end = i + 1; end <= n && scanned < 16; end++) {
      scanned++;
      if (!isLegalBoundary(end)) continue;
      const len = end - i;
      const stepScore = len * 4 - 8;
      const total = stepScore + dp[end];
      if (total > bestScore) {
        bestScore = total;
        bestEnd = end;
        matchedAny = true;
      }
    }

    if (!matchedAny) {
      let fallbackEnd = i + 1;
      while (fallbackEnd < n && !isLegalBoundary(fallbackEnd)) {
        fallbackEnd++;
      }
      bestScore = (fallbackEnd - i) * 4 - 12 + dp[fallbackEnd];
      bestEnd = fallbackEnd;
    }

    dp[i] = bestScore;
    nextPos[i] = bestEnd;
  }

  const parts: string[] = [];
  let cur = 0;
  while (cur < n) {
    let nxt = nextPos[cur];
    if (nxt <= cur || nxt > n) {
      nxt = cur + 1;
      while (nxt < n && !isLegalBoundary(nxt)) nxt++;
    }
    parts.push(run.slice(cur, nxt));
    cur = nxt;
  }
  return parts;
}

/**
 * 离线快速对泰文分词（基于动态规划词典匹配 + Intl.Segmenter 泰语整词对齐 + 泰文数字拆分 + 朱拉隆功音标推导）
 * 兼顾保留长复合词（如 "ระหว่าง"、"นามรูปปริจเฉทญาณ"）与拆解连写短语（如 "จิตมันจำ"、"ต้องเตรียม"）。
 */
export function offlineTokenizeThaiText(thaiText: string): WordToken[] {
  const clean = normalizeThaiSaraAm(thaiText).trim();
  if (!clean) return [];

  const tokens: WordToken[] = [];
  let wordIndex = 0;
  let cursor = 0;

  while (cursor < clean.length) {
    const remaining = clean.slice(cursor);

    const leadSpaceMatch = remaining.match(/^[\s,，、.。!！?？:：;；\-–—()（）“”"'…]+/);
    if (leadSpaceMatch) {
      cursor += leadSpaceMatch[0].length;
      continue;
    }

    if (/^[ๆฯ]+/.test(remaining)) {
      const mark = remaining.match(/^[ๆฯ]+/)![0];
      cursor += mark.length;
      const prev = tokens[tokens.length - 1];
      if (prev && !prev.thai.endsWith(mark)) {
        prev.thai += mark;
        const dictCombo = THAI_OFFLINE_DICTIONARY[prev.thai];
        if (dictCombo) {
          prev.romanization = dictCombo.ipa;
          prev.chinese = dictCombo.cn;
          if (dictCombo.tip) prev.tip = dictCombo.tip;
          if (dictCombo.root) prev.rootBreakdown = dictCombo.root;
        } else if (mark.includes('ๆ') && prev.romanization) {
          prev.romanization = `${prev.romanization} ${prev.romanization}`;
        }
      }
      continue;
    }

    const digitMatch = remaining.match(/^[๐-๙]+/);
    if (digitMatch) {
      const val = digitMatch[0];
      tokens.push(makeTokenFromWord(val, wordIndex++));
      cursor += val.length;
      continue;
    }

    const asciiMatch = remaining.match(/^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*/);
    if (asciiMatch) {
      const val = asciiMatch[0];
      tokens.push(makeTokenFromWord(val, wordIndex++));
      cursor += val.length;
      continue;
    }

    const thaiRunMatch = remaining.match(/^[\u0E01-\u0E2E\u0E30-\u0E3A\u0E40-\u0E45\u0E47-\u0E4E]+/);
    if (thaiRunMatch) {
      const run = thaiRunMatch[0];
      const pieces = segmentThaiRunDP(run);
      for (const piece of pieces) {
        if (!piece) continue;
        tokens.push(makeTokenFromWord(piece, wordIndex++));
      }
      cursor += run.length;
      continue;
    }

    // 跳过其他未分类单字符
    cursor += 1;
  }

  return tokens;
}

/**
 * 辅助函数：秒数转 SRT 标准时间戳格式 (00:00:01,200)
 */
export function formatSecondsToSRT(totalSeconds: number): string {
  if (isNaN(totalSeconds) || totalSeconds < 0) totalSeconds = 0;
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);
  const milliseconds = Math.min(999, Math.round(((totalSeconds % 1) + Number.EPSILON) * 1000));
  const pad = (n: number, z = 2) => n.toString().padStart(z, '0');
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)},${pad(milliseconds, 3)}`;
}

/**
 * 辅助函数：秒数转 00:00 简短时间格式（支持超过1小时的 HH:MM:SS 显示）
 */
export function formatSecondsToTime(sec: number): string {
  if (isNaN(sec) || sec < 0) sec = 0;
  const hr = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const mm = m < 10 ? `0${m}` : `${m}`;
  const ss = s < 10 ? `0${s}` : `${s}`;
  if (hr > 0) {
    const hh = hr < 10 ? `0${hr}` : `${hr}`;
    return `${hh}:${mm}:${ss}`;
  }
  return `${mm}:${ss}`;
}

/**
 * 通用增强型泰汉逐词对齐 SRT (Enhanced Thai-Gloss SRT / SRT-GLOSS) 解析引擎
 * 创新特性：
 * 1. 兼容 [GLOSS] 词级释义行（`[GLOSS] 词:释义 | 词:释义`）
 * 2. 兼容内联中括号标注（`เวลา[时间] ของ[的]`）
 * 3. 兼容传统生肉双语/单语 SRT（仅有原文与整句翻译）：自动触发离线 1120+ 佛学词典与朱拉音标引擎进行智能分词与注音
 * 4. 容忍 [ROMAN] / [IPA] 标签行缺失或简写
 */
export function parseSRTToSubtitles(rawContent: string): { subtitles: SubtitleLine[]; format: string; count: number } {
  const cleanedRaw = rawContent
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .filter((ln, idx, arr) => {
      // 跳过顶部以 # / ; / // 开头的泰学元数据注释头（直到遇到第一个包含 --> 的时间戳块之前）
      const trimmed = ln.trim();
      if (/^(?:#|;|\/\/)\s*(?:@?taixue|标题\s*[:：]|日期\s*[:：]|泰文原版\s*[:：]|中文同传\s*[:：]|title\s*[:：]|date\s*[:：])/i.test(trimmed)) {
        return false;
      }
      if (trimmed.startsWith('#') && !arr.slice(0, idx).some((prev) => prev.includes('-->'))) {
        return false;
      }
      return true;
    })
    .join('\n')
    .trim();
  const content = cleanedRaw;
  if (!content) {
    throw new Error('SRT 文本内容为空');
  }

  const blocks = content.split(/\r?\n\r?\n+/);
  const resultSubs: SubtitleLine[] = [];
  let isEnhanced = false;

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i].trim();
    if (!block) continue;
    const lines = block.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    if (lines.length < 2) continue;

    // 查找时间戳行 (包含 -->)
    let timeLineIdx = -1;
    let timeMatch: RegExpMatchArray | null = null;
    for (let j = 0; j < Math.min(lines.length, 3); j++) {
      const match = lines[j].match(/(\d{2}):(\d{2}):(\d{2})[,.](\d{3})\s*-->\s*(\d{2}):(\d{2}):(\d{2})[,.](\d{3})/);
      if (match) {
        timeLineIdx = j;
        timeMatch = match;
        break;
      }
    }

    if (timeLineIdx === -1 || !timeMatch) continue;

    const id = timeLineIdx > 0 ? (parseInt(lines[0], 10) || (resultSubs.length + 1)) : (resultSubs.length + 1);
    const startSec = parseInt(timeMatch[1], 10) * 3600 + parseInt(timeMatch[2], 10) * 60 + parseInt(timeMatch[3], 10) + parseInt(timeMatch[4], 10) / 1000;
    const endSec = parseInt(timeMatch[5], 10) * 3600 + parseInt(timeMatch[6], 10) * 60 + parseInt(timeMatch[7], 10) + parseInt(timeMatch[8], 10) / 1000;
    const timeStart = formatSecondsToTime(startSec);
    const timeEnd = formatSecondsToTime(endSec);

    // 时间戳后所有的文本行
    const textLines = lines.slice(timeLineIdx + 1);
    if (textLines.length === 0) continue;

    let thai = '';
    let romanization = '';
    let chinese = '';
    let extractedWords: WordToken[] = [];

    for (const line of textLines) {
      if (/^\[GLOSS\]/i.test(line)) {
        isEnhanced = true;
        // 解析 [GLOSS] 词:释义 | 词:释义 ...
        const rawGloss = line.replace(/^\[GLOSS\]\s*/i, '').trim();
        const items = rawGloss.split(/\s*\|\s*/);
        items.forEach((item, wIdx) => {
          const colonIdx = item.search(/[:：]/);
          if (colonIdx > 0) {
            const th = item.slice(0, colonIdx).trim();
            const cn = item.slice(colonIdx + 1).trim();
            if (th) {
              const dictEntry = THAI_OFFLINE_DICTIONARY[th];
              extractedWords.push({
                id: `tok_${id}_${wIdx}`,
                thai: th,
                romanization: dictEntry?.ipa || transliterateThaiSyllableToChulaIPA(th),
                chinese: cn,
                isCore: dictEntry?.isCore || false
              });
            }
          }
        });
      } else if (/^\[ROMAN\]|^\[IPA\]/i.test(line)) {
        romanization = line.replace(/^\[(ROMAN|IPA)\]\s*/i, '').trim();
      } else if (/^\[(ZH|CN|TRANS|中文)\]/i.test(line)) {
        chinese = line.replace(/^\[(ZH|CN|TRANS|中文)\]\s*/i, '').trim();
      } else if (/^\[THAI\]/i.test(line)) {
        thai = line.replace(/^\[THAI\]\s*/i, '').trim();
      } else {
        // 未带标记的普通行，进行内容特征探测
        const hasThai = /[\u0E00-\u0E7F]/.test(line);
        const hasChinese = /[\u4e00-\u9fa5]/.test(line);
        const hasInlineBrackets = /[\u0E00-\u0E7F]+\s*[\[\(【（][^\]\)】）]+[\]\)】）]/.test(line);
        const hasPipes = line.includes('|') && line.includes(':');

        if (hasInlineBrackets) {
          isEnhanced = true;
          // 提取内联标注：คำ[释义]
          const regex = /([ก-๙\w\s]+?)[\[\(【（]([^\]\)】）]+)[\]\)】）]/g;
          let m;
          let wIdx = 0;
          const plainThaiParts: string[] = [];
          while ((m = regex.exec(line)) !== null) {
            const th = m[1].trim();
            const cn = m[2].trim();
            if (th) {
              plainThaiParts.push(th);
              const dictEntry = THAI_OFFLINE_DICTIONARY[th];
              extractedWords.push({
                id: `tok_${id}_${wIdx++}`,
                thai: th,
                romanization: dictEntry?.ipa || transliterateThaiSyllableToChulaIPA(th),
                chinese: cn,
                isCore: dictEntry?.isCore || false
              });
            }
          }
          if (!thai && plainThaiParts.length > 0) {
            thai = plainThaiParts.join('');
          }
        } else if (hasPipes && hasThai && hasChinese) {
          isEnhanced = true;
          // 竖线冒号格式
          const items = line.split(/\s*\|\s*/);
          items.forEach((item, wIdx) => {
            const colonIdx = item.search(/[:：]/);
            if (colonIdx > 0) {
              const th = item.slice(0, colonIdx).trim();
              const cn = item.slice(colonIdx + 1).trim();
              if (th) {
                const dictEntry = THAI_OFFLINE_DICTIONARY[th];
                extractedWords.push({
                  id: `tok_${id}_${wIdx}`,
                  thai: th,
                  romanization: dictEntry?.ipa || transliterateThaiSyllableToChulaIPA(th),
                  chinese: cn,
                  isCore: dictEntry?.isCore || false
                });
              }
            }
          });
        } else if (hasThai && !hasChinese) {
          if (!thai) thai = line;
          else thai += ' ' + line;
        } else if (hasChinese) {
          if (!chinese) chinese = line;
          else chinese += ' ' + line;
        } else if (!hasThai && !hasChinese && /[a-zA-Z]/.test(line)) {
          // 罗马音/IPA
          if (!romanization) romanization = line;
        }
      }
    }

    thai = normalizeThaiSaraAm(thai);
    // 若未显式提供逐词注释（例如传统生肉 SRT），则自动调用内置佛学大词典与朱拉隆功音标分词引擎
    if (extractedWords.length === 0 && thai) {
      extractedWords = offlineTokenizeThaiText(thai);
    }

    if (!romanization && extractedWords.length > 0) {
      romanization = extractedWords.map(w => w.romanization).filter(Boolean).join(' ');
    }

    if (!chinese && extractedWords.length > 0) {
      chinese = extractedWords.map(w => w.chinese).join(' ');
    }

    resultSubs.push({
      id,
      timeStart,
      timeEnd,
      secondsStart: Math.round(startSec * 10) / 10,
      secondsEnd: Math.round(endSec * 10) / 10,
      thai: thai || (extractedWords.map(w => w.thai).join('') || '泰文句子'),
      romanization: romanization || thai,
      chinese: chinese || '（法义翻译）',
      words: extractedWords
    });
  }

  if (resultSubs.length === 0) {
    throw new Error('未识别到有效的 SRT 时间戳 (形如 00:00:01,000 --> 00:00:05,000)');
  }

  const formatName = isEnhanced 
    ? '增强型泰汉逐词对齐 SRT (带 [GLOSS] 词级释义)' 
    : '传统双语 SRT (已自动智能分词与注音)';

  return {
    subtitles: resultSubs,
    format: formatName,
    count: resultSubs.length
  };
}

/**
 * 智能解析 Language Reactor (LR) 导出文本（SRT / TSV / CSV / JSON / 纯文本）
 */
export function parseLRExportData(rawContent: string): { subtitles: SubtitleLine[]; format: string; count: number } {
  const content = rawContent.trim();
  if (!content) {
    throw new Error('导入内容为空，请粘贴或上传课件数据');
  }

  // 0. 优先检测标准或增强型 SRT 格式 (包含 -->)
  if (content.includes('-->')) {
    try {
      return parseSRTToSubtitles(content);
    } catch {
      // 若 SRT 解析失败，继续尝试后续降级逻辑
    }
  }

  // 1. 尝试 JSON 格式
  if (content.startsWith('[') && content.endsWith(']')) {
    try {
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const subs: SubtitleLine[] = parsed.map((item: any, idx: number) => {
          const thai = normalizeThaiSaraAm(item.thai || item.phrase || item.text || item.original || '');
          const chinese = item.chinese || item.translation || item.cn || item.meaning || '';
          const romanization = item.romanization || item.ipa || item.pronunciation || '';
          const words: WordToken[] = Array.isArray(item.words) && item.words.length > 0
            ? item.words
            : offlineTokenizeThaiText(thai);

          return {
            id: idx + 1,
            timeStart: item.timeStart || formatSecondsToTime(idx * 8),
            timeEnd: item.timeEnd || formatSecondsToTime((idx + 1) * 8),
            secondsStart: item.secondsStart !== undefined ? item.secondsStart : idx * 8,
            secondsEnd: item.secondsEnd !== undefined ? item.secondsEnd : (idx + 1) * 8,
            thai: thai,
            romanization: romanization || words.map(w => w.romanization).join(' '),
            chinese: chinese || '（法义翻译）',
            dhammaNote: item.dhammaNote || '开示声闻精要片段',
            words
          };
        });
        return { subtitles: subs, format: 'JSON 课件包', count: subs.length };
      }
    } catch {
      // 继续按文本解析
    }
  }

  // 2. 按行分割处理 TSV (LR 官方 Excel 导出) 或 CSV 或 文本
  const rawLines = content.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
  if (rawLines.length === 0) {
    throw new Error('未检测到有效的文本行');
  }

  const resultSubs: SubtitleLine[] = [];

  // 判断是否为 TSV (包含制表符 \t)
  const isTSV = rawLines.some(l => l.includes('\t'));
  const isCSV = !isTSV && rawLines.some(l => l.includes(',') && !l.includes('\t'));

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i];

    // 跳过可能的英文表头
    if (i === 0 && (line.toLowerCase().includes('original') || line.toLowerCase().includes('translation') || line.toLowerCase().includes('phrase\t'))) {
      continue;
    }

    let thaiCol = '';
    let cnCol = '';
    let ipaCol = '';
    let noteCol = '';

    if (isTSV) {
      const parts = line.split('\t').map(p => p.trim());
      thaiCol = parts[0] || '';
      cnCol = parts[1] || '';
      ipaCol = parts[2] || '';
      noteCol = parts[3] || '';
    } else if (isCSV) {
      const parts = line.split(',').map(p => p.replace(/^"|"$/g, '').trim());
      thaiCol = parts[0] || '';
      cnCol = parts[1] || '';
      ipaCol = parts[2] || '';
      noteCol = parts[3] || '';
    } else {
      // 纯文本按行：支持形如 "เราจะฝึกสมาธิ // 我们要练习禅定"
      if (line.includes('//')) {
        const split = line.split('//');
        thaiCol = split[0].trim();
        cnCol = split[1].trim();
      } else if (line.includes('(') && line.endsWith(')')) {
        const match = line.match(/^(.*?)\((.*?)\)$/);
        if (match) {
          thaiCol = match[1].trim();
          cnCol = match[2].trim();
        } else {
          thaiCol = line;
        }
      } else {
        thaiCol = line;
      }
    }

    if (!thaiCol) continue;
    thaiCol = normalizeThaiSaraAm(thaiCol);

    const words = offlineTokenizeThaiText(thaiCol);
    const romanization = ipaCol || words.map(w => w.romanization).join(' ');
    const chinese = cnCol || (words.map(w => w.chinese).join(' ') || '法音开示');

    const lineId = resultSubs.length + 1;
    const startSec = (lineId - 1) * 8;
    const endSec = lineId * 8;

    resultSubs.push({
      id: lineId,
      timeStart: formatSecondsToTime(startSec),
      timeEnd: formatSecondsToTime(endSec),
      secondsStart: startSec,
      secondsEnd: endSec,
      thai: thaiCol,
      romanization: romanization,
      chinese: chinese,
      dhammaNote: noteCol || '泰法语声闻共学要点',
      words
    });
  }

  if (resultSubs.length === 0) {
    throw new Error('未能从文本中解析出有效的泰语句子');
  }

  const formatName = isTSV ? 'LR 官方 TSV (Tab制表符)' : isCSV ? 'CSV 逗号表格' : '纯文本分句';
  return { subtitles: resultSubs, format: formatName, count: resultSubs.length };
}

/**
 * 将声闻课件导出为专为泰汉逐词精读打造的【增强型 SRT (SRT-GLOSS)】格式
 * 完美契合外部视频播放器与 AI 模型交互
 */
export function exportToEnhancedSRT(subtitles: SubtitleLine[]): string {
  return subtitles.map((sub, idx) => {
    const id = sub.id || (idx + 1);
    const startStr = formatSecondsToSRT(sub.secondsStart);
    const endStr = formatSecondsToSRT(sub.secondsEnd);
    const timeLine = `${startStr} --> ${endStr}`;
    
    // 逐词对照行: [GLOSS] 词:释义 | 词:释义 ...
    let glossLine = '';
    if (sub.words && sub.words.length > 0) {
      const glossParts = sub.words.map(w => `${w.thai}:${w.chinese}`);
      glossLine = `[GLOSS] ${glossParts.join(' | ')}`;
    }
    
    // 罗马音标行 (可选)
    const romanLine = sub.romanization ? `[ROMAN] ${sub.romanization}` : '';
    
    const blockLines = [
      id.toString(),
      timeLine,
      sub.thai,
      glossLine,
      romanLine,
      sub.chinese
    ].filter(Boolean);
    
    return blockLines.join('\n');
  }).join('\n\n');
}

/**
 * 将当前声闻课件导出为 Language Reactor 官方标准 TSV 文件内容
 */
export function exportToLRTSV(subtitles: SubtitleLine[]): string {
  const headers = ['Phrase (泰文原文)', 'Translation (中文法义)', 'Transliteration (朱拉Adapted IPA)', 'Dhamma Note (法义剖析与时间戳)'];
  const rows = subtitles.map(sub => [
    sub.thai.replace(/\t/g, ' '),
    sub.chinese.replace(/\t/g, ' '),
    sub.romanization.replace(/\t/g, ' '),
    `[${sub.timeStart}-${sub.timeEnd}] ${sub.dhammaNote || ''}`.replace(/\t/g, ' ')
  ]);

  return [headers.join('\t'), ...rows.map(r => r.join('\t'))].join('\n');
}

/**
 * 生成一键发到微信群的极简排版课件文本
 */
export function exportToWeChatGroupText(subtitles: SubtitleLine[], courseTitle: string = '泰法语声闻共学课件'): string {
  const header = `📿【泰语声闻共学 · 官方声闻课件】\n` +
    `📖 主题：${courseTitle}\n` +
    `💡 提示：长按复制本段全文，打开“泰法语声闻共学工作台”，点击【一键导入】即可秒级同步！\n` +
    `═══════════════════════\n`;

  const body = subtitles.map((sub, idx) => {
    return `${idx + 1}. ${sub.thai}\n` +
      `   🗣️ /${sub.romanization}/\n` +
      `   🧘 义：${sub.chinese}` +
      (sub.dhammaNote ? `\n   📌 析：${sub.dhammaNote}` : '');
  }).join('\n\n');

  const footer = `\n═══════════════════════\n` +
    `每周仅需 1 小时，对治“想学泰语又学不动”的困境，把隆波的殊胜法语映入日常生活。`;

  return header + body + footer;
}

/**
 * 通用 AI 批量转换 Prompt 模板 (Universal AI SRT-to-Enhanced-Gloss Prompt)
 * 用户可将此 Prompt 与任意生肉/传统 SRT 一并发送给 ChatGPT / Claude / Gemini / DeepSeek
 */
export const AI_SRT_CONVERSION_PROMPT = `# 任务指令：将传统双语/单语生肉 SRT 字幕批量转换为【增强型泰语学习 SRT (Enhanced Thai-Gloss SRT)】

## 1. 你的角色
你是一位精通泰语语言学、泰汉法义对译以及标准【朱拉隆功大学实用国际音标 (Chulalongkorn University Adapted IPA)】的权威专家。
用户为你提供一份【传统的原始 SRT 字幕】（通常仅含序号、时间戳、泰语原文整句以及中文翻译，**绝无自带音标**）。
你的核心任务是：为泰语原文精准标定【标准朱拉隆功音标与五声调】、进行【自然语义逐词拆解断词】并配以【规范佛法释义】。

## 2. 泰语标准音标标注规范 (极严格遵守！)
音标系统严格采用泰语学界公认的【朱拉隆功大学实用音标 (Chulalongkorn Adapted IPA)】规范：
1. **五大声调符号系统（严禁省略或用数字替代，必须标注在核心元音字母上）**：
   - **第1调 (中平调 Mid Tone)**：无符号 (如 a, aa, e, i, o, u, ɯ, ɛ, ɔ, ə，例: maa, caj, rian, kʰon)
   - **第2调 (低平调 Low Tone)**：加重音符 \` (如 à, è, ì, ò, ù, ɯ̀, ɛ̀, ɔ̀, ə̀，例: sà-tì, kì-lèet, bàap, tòk)
   - **第3调 (降调 Falling Tone)**：加扬抑符 ^ (如 â, ê, î, ô, û, ɯ̂, ɛ̂, ɔ̂, ə̂，例: pʰûu, râaŋ, mâj, hâa)
   - **第4调 (高调 High Tone)**：加锐音符 ' (如 á, é, í, ó, ú, ɯ́, ɛ́, ɔ́, ə́，例: rúu, tʰúk, pʰráʔ, níp)
   - **第5调 (升调 Rising Tone)**：加抑扬符 ˇ (如 ǎ, ě, ǐ, ǒ, ǔ, ɯ̌, ɛ̌, ɔ̌, ə̌，例: kʰǎn, sǒo, hǎn, tʰǎan)
2. **辅音与元音符号对照**：
   - 送气音：pʰ (ผ/พ/ภ), tʰ (ถ/ท/ธ), kʰ (ข/ค/ฆ), cʰ (ฉ/ช/ฌ)
   - 不送气清塞音：p (ป), t (ต), k (ก), c (จ)
   - 浊辅音：b (บ), d (ด)
   - 喉塞音：ʔ (อ / 短元音喉闭)，如 ʔà, ʔoo
   - 特殊元音：后高不圆唇元音 ɯ (อึ/อือ)，半开前不圆唇元音 ɛ (แอะ/แอ)，半开后圆唇元音 ɔ (เอาะ/ออ)，央元音 ə (เออะ/เออ)
   - 长元音写双字母：aa, ii, uu, ee, oo, ɯɯ, ɛɛ, ɔɔ, əə
3. **音节间连字符**：多音节词必须使用半角连字符 - 连接音节（如 pʰûu-rúu, sà-maa-tʰí, sà-tì-pàt-tʰǎan）。

## 3. 核心法义词汇与音标基准表 (直接以此为准)
- ผู้รู้ -> 音标: pʰûu-rúu | 释义: 知者/知者心
- จิตประภัสสร -> 音标: cìt pràʔ-pʰàt-sɔ̌ɔn | 释义: 自性光明心
- สติ -> 音标: sà-tì | 释义: 正念/觉性
- สมาธิ -> 音标: sà-maa-tʰí | 释义: 禅定/正定
- สัมมาสมาธิ -> 音标: sǎm-maa-sà-maa-tʰí | 释义: 正定
- มิจฉาสมาธิ -> 音标: mít-cʰǎa-sà-maa-tʰí | 释义: 邪定
- ฉันทะ -> 音标: cʰǎn-tʰáʔ | 释义: 善法欲/乐修好善
- วิริยะ -> 音标: wí-rí-jáʔ | 释义: 精进/勤勉勇悍
- ความสุข -> 音标: kʰwaam-sùk | 释义: 喜乐(定之近因)
- ความว่าง -> 音标: kʰwaam wâaŋ | 释义: 空旷/空境(勿满足于此)
- เข้าฐาน -> 音标: kʰâw tʰǎan | 释义: 心归基底/归家安住
- วิหารธรรม -> 音标: wí-hǎan-ráʔ-tʰam | 释义: 法住/心灵栖所
- สม่ำเสมอ -> 音标: sà-màm-sà-mə̌ə | 释义: 持之以恒/持续不断
- สติปัฏฐาน -> 音标: sà-tì-pàt-tʰǎan | 释义: 四念处
- สัมมาทิฏฐิ -> 音标: sǎm-maa-tʰít-tʰì | 释义: 正见
- มิจฉาทิฏฐิ -> 音标: mít-cʰǎa-tʰít-tʰì | 释义: 邪见
- ไตรลักษณ์ -> 音标: traj-lák | 释义: 三法印(无常苦无我)
- จิต -> 音标: cìt | 释义: 心/心识
- ใจ -> 音标: caj | 释义: 自心/内敛
- กาย -> 音标: kaaj | 释义: 身体/色身
- ขันธ์ ๕ / ขันธ์ 5 -> 音标: kʰǎn hâa | 释义: 五蕴
- รูป -> 音标: rûup | 释义: 色蕴/色法
- นาม -> 音标: naam | 释义: 名蕴/名法
- ทุกข์ -> 音标: tʰúk | 释义: 苦/苦谛
- กิเลส -> 音标: kì-lèet | 释义: 烦恼
- ตัณหา -> 音标: tan-hǎa | 释义: 渴爱/贪爱
- อวิชชา -> 音标: ʔà-wít-cʰaa | 释义: 无明
- นิพพาน -> 音标: níp-pʰaan | 释义: 涅槃
- พระโสดาบัน -> 音标: pʰráʔ sǒo-daa-ban | 释义: 初果圣者
- สังสารวัฏ -> 音标: sǎŋ-sǎan-ráʔ-wát | 释义: 轮回生死
- รู้สึกตัว -> 音标: rúu-sɯ̀k-tua | 释义: 觉知身心
- ลืมตัว -> 音标: lɯɯm tua | 释义: 忘失自我/失念

## 4. 增强型 SRT (SRT-GLOSS) 输出结构
每个字幕块遵循以下顺序，不得遗漏：
1. 序号 (1, 2, 3...)
2. 时间戳行 (00:00:01,200 --> 00:00:10,300，时间原样保留，毫秒完全一致)
3. 泰语原文整句 (原汁原味泰文)
4. [GLOSS] 逐词拆解行（泰语词:中文简释，使用竖线空格 | 间隔）
5. [ROMAN] 标准朱拉隆功音标行（带准确五声调标记，音节间用 - 连接）
6. 中文通顺法义翻译行
（字幕块间保留一个空行）

## 5. 转换示范

【用户输入的生肉 SRT】：
1
00:00:01,200 --> 00:00:10,300
เวลาของพวกเราแต่ละคนมีไม่มาก มีโอกาสเรียนธรรมะรีบเรียน
我们每个人的时间都不多，有机会学习佛法就赶紧去学。

2
00:00:10,300 --> 00:00:18,500
สมาธิมี ๒ อย่าง คือ สัมมาสมาธิ กับ มิจฉาสมาธิ
禅定有两种：正定与邪定。

【你的标准转换输出】：
1
00:00:01,200 --> 00:00:10,300
เวลาของพวกเราแต่ละคนมีไม่มาก มีโอกาสเรียนธรรมะรีบเรียน
[GLOSS] เวลา:时间 | ของ:的/属于 | พวกเรา:我们 | แต่ละคน:每个人 | มี:有 | ไม่มาก:不多 | มี:有 | โอกาส:机会 | เรียน:学习 | ธรรมะ:佛法 | รีบ:赶紧 | เรียน:学
[ROMAN] wee-laa kʰɔ̌ɔŋ pʰûak-raw tɛ̀ɛ-láʔ-kʰon mii mâj mâak mii ʔoo-kàat rian tʰam-máʔ rîip rian
我们每个人的时间都不多，有机会学习佛法就赶紧去学。

2
00:00:10,300 --> 00:00:18,500
สมาธิมี ๒ อย่าง คือ สัมมาสมาธิ กับ มิจฉาสมาธิ
[GLOSS] สมาธิ:禅定 | มี:有 | ๒ อย่าง:两种 | คือ:即是 | สัมมาสมาธิ:正定 | กับ:与 | มิจฉาสมาธิ:邪定
[ROMAN] sà-maa-tʰí mii sɔ̌ɔŋ jàaŋ kʰɯɯ sǎm-maa-sà-maa-tʰí kàp mít-cʰǎa-sà-maa-tʰí
禅定有两种：正定与邪定。

## 6. 输出要求
- 输出必须为纯文本 SRT 内容，严禁任何代码块标记、思考过程或多余解释。
- 保证序号、时间戳、泰语原文与中文译文与输入 1:1 绝对对应。

---
【请直接开始转换以下提供的原始 SRT】：
`;
