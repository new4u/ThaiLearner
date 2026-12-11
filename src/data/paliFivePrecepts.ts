// 上座部佛教受持三皈五戒（泰国法宗派僧团 · 巴利语融合泰语发音仪轨 · YouTube: lbn1tiqO9Hs）
// 完整校验版（40句逐句卡拉OK精校）：
// - 泰语实词引导（如 00:00 ทำให้ศีล）与结尾回响（สาธุ）保留真实泰语发音与词义
// - 仪轨主体将所有被语音识别误听成泰语词（如 ความรู้ทาง / ชาติ / ศาสนา / เสียรัง）全部还原回规范巴利语，并按泰国法宗派泰音系统标注朱拉隆功 Adapted IPA 与原典 IAST 词根

import { SubtitleLine, WordToken } from '../types';

export const PALI_FIVE_PRECEPTS_TITLE =
  'Namo Tassa · Tisaraṇa · Pañcasīla Samādāna（สมาทานศีล 5 · ไตรสรณคมน์）';

export const PALI_FIVE_PRECEPTS_ZH_TITLE =
  '上座部佛教受持三皈五戒（巴利原文 · 泰语为辅）';

export const PALI_FIVE_PRECEPTS_KEY_TERMS = [
  {
    thai: 'สะระณัง',
    romanization: 'sàʔ-ráʔ-naŋ',
    chinese: '皈依处 / 真实归宿',
    explanation: '巴利语 Saraṇaṃ：词根 √sar（护念救度）；以佛法僧三宝为唯一安稳的庇护与归宿',
    shortcutKey: 'R',
  },
  {
    thai: 'เวระมะณี',
    romanization: 'wee-ráʔ-máʔ-nii',
    chinese: '远离 / 离戒不犯',
    explanation: '巴利语 Veramaṇī（vi + √ram 止息克制）：五戒每条核心动词性名词，誓愿克制远离恶行',
    shortcutKey: 'W',
  },
  {
    thai: 'สิกขาปะทัง',
    romanization: 'sìk-kʰǎa-pàʔ-tʰaŋ',
    chinese: '学处 / 戒条规范',
    explanation: '巴利语 Sikkhāpadaṃ：sikkhā（学习训练）+ pada（足迹/条目）；戒律并非死板束缚，而是自我训练的学处',
    shortcutKey: 'S',
  },
  {
    thai: 'สะมาทิยามิ',
    romanization: 'sàʔ-maa-tʰíʔ-jaa-míʔ',
    chinese: '我自愿受持奉行',
    explanation: '巴利语 Samādiyāmi（saṃ + ā + √dā 取持，第一人称单数）：主动、欢喜且坚毅地领受奉行',
    shortcutKey: 'M',
  },
  {
    thai: 'ปาณาติปาตา',
    romanization: 'paa-naa-tìʔ-paa-taa',
    chinese: '从杀害生命（离格）',
    explanation: '巴利语 Pāṇātipātā：pāṇa（有生命呼吸之有情）+ atipāta（断绝摧残），第一戒远离杀生',
    shortcutKey: 'P',
  },
  {
    thai: 'นิพพุติง',
    romanization: 'níp-pʰúʔ-tiŋ',
    chinese: '涅槃寂灭解脱',
    explanation: '巴利语 Nibbutiṃ（业格单数）：由持戒清净生起禅定与智慧，最终趣证涅槃清凉寂静',
    shortcutKey: 'N',
  },
];

interface FivePreceptDictEntry {
  ipa: string;
  cn: string;
  isCore?: boolean;
  root?: string;
  tip?: string;
}

const FIVE_PRECEPTS_WORD_DICT: Record<string, FivePreceptDictEntry> = {
  // === 泰语真实口语引导 ===
  'ทำให้': {
    ipa: 'tʰam hâj',
    cn: '【泰语】令……成就 / 使……得成',
    isCore: false,
    root: '纯泰语动词短语（ทำ 做 + ให้ 使）：此处居仪式最前导引「令戒律受持成就」',
    tip: '泰语实词，保持标准泰语中调/降调朗读，随后即刻切换为巴利语诵持',
  },
  'ศีล': {
    ipa: 'sǐin',
    cn: '【泰语/巴利借词】戒律 / 净戒',
    isCore: true,
    root: '泰语读 /sǐin/（升调，尾音 -ล 读作 -n），源自巴利语 Sīla（清凉、无悔、规范）',
    tip: '此处为泰语引导句「ทำให้ศีล」，按泰语读作 /sǐin/；后文巴利诵文中则读作 สีเลนะ /sǐi-lee-náʔ/、สีลัง /sǐi-laŋ/',
  },

  // === 礼敬世尊偈 & 三皈依（泰国法宗派泰音诵持） ===
  'นะโม': {
    ipa: 'náʔ-moo',
    cn: '归命礼敬（南无）',
    isCore: true,
    root: '巴利语 Namo（敬礼语）：极尽谦恭地向佛陀俯首顶礼',
  },
  'ตัสสะ': {
    ipa: 'tàt-sàʔ',
    cn: '向那位（与格）',
    isCore: false,
    root: '巴利语 Tassa（指示代词与格单数）：指代「那位世尊」',
  },
  'ภะคะวะโต': {
    ipa: 'pʰáʔ-kʰáʔ-wáʔ-too',
    cn: '世尊（与格）',
    isCore: true,
    root: '巴利语 Bhagavato（bhagavant 与格单数）：泰音 ภ 读 /pʰ/，ค 读 /kʰ/',
  },
  'อะระหะโต': {
    ipa: 'ʔàʔ-ráʔ-hàʔ-too',
    cn: '应供圣者（与格）',
    isCore: true,
    root: '巴利语 Arahato（arahant 与格单数）：已断尽烦恼、堪受供养者',
  },
  'สัมมาสัมพุทธัสสะ': {
    ipa: 'sǎm-maa sǎm-pʰút-tʰát-sàʔ',
    cn: '正等正觉者（与格）',
    isCore: true,
    root: '巴利语 Sammāsambuddhassa（与格单数）：法宗派泰音 พ/ธ 清晰读作送气音 /pʰ/、/tʰ/',
  },
  'พุทธัง': {
    ipa: 'pʰút-tʰaŋ',
    cn: '向佛陀（宾语）',
    isCore: true,
    root: '巴利语 Buddhaṃ（阳性业格单数 -aṃ）：「以佛陀为（皈依处）」',
  },
  'ธัมมัง': {
    ipa: 'tʰam-maŋ',
    cn: '向正法（宾语）',
    isCore: true,
    root: '巴利语 Dhammaṃ（阳性业格单数 -aṃ）：「以正法为（皈依处）」',
  },
  'สังฆัง': {
    ipa: 'sǎŋ-kʰaŋ',
    cn: '向僧伽（宾语）',
    isCore: true,
    root: '巴利语 Saṅghaṃ（阳性业格单数 -aṃ）：「以僧伽为（皈依处）」',
  },
  'สะระณัง': {
    ipa: 'sàʔ-ráʔ-naŋ',
    cn: '皈依处 / 庇护所',
    isCore: true,
    root: '巴利语 Saraṇaṃ（中性业格单数，√sar 护念）：真实可依托之归宿',
  },
  'คัจฉามิ': {
    ipa: 'kʰát-cʰǎa-míʔ',
    cn: '我往归投（前往）',
    isCore: true,
    root: '巴利语 Gacchāmi（√gam 去，第一人称单数）：泰音 ค 读作送气 /kʰ/',
  },
  'ทุติยัมปิ': {
    ipa: 'tʰúʔ-tìʔ-jam-pìʔ',
    cn: '第二次也（如是）',
    isCore: false,
    root: '巴利语 Dutiyampi = dutiyaṃ（第二）+ api（亦）：泰音 ท 读作送气 /tʰ/',
  },
  'ตะติยัมปิ': {
    ipa: 'tàʔ-tìʔ-jam-pìʔ',
    cn: '第三次也（如是）',
    isCore: false,
    root: '巴利语 Tatiyampi = tatiyaṃ（第三）+ api（亦）：泰音 ต 读作不送气 /t/',
  },

  // === 五戒戒条（ปาณาติปาตา 等五学处） ===
  'ปาณาติปาตา': {
    ipa: 'paa-naa-tìʔ-paa-taa',
    cn: '从杀害生命中（离格）',
    isCore: true,
    root: '巴利语 Pāṇātipātā（离格单数 -ā）：pāṇa（生命气息）+ atipāta（断绝摧残）',
    tip: '法宗派诵读 ป / ต 保持清晰不送气 /p/、/t/，勿混为 /pʰ/、/tʰ/',
  },
  'อะทินนาทานา': {
    ipa: 'ʔàʔ-tʰin-naa-tʰaa-naa',
    cn: '从不与取（偷盗）中（离格）',
    isCore: true,
    root: '巴利语 Adinnādānā（离格单数 -ā）：a-（未）+ dinna（给予）+ ādāna（拿取）；未蒙物主同意而取',
  },
  'กาเมสุ': {
    ipa: 'kaa-mee-sùʔ',
    cn: '于诸欲乐之中（处格复数）',
    isCore: true,
    root: '巴利语 Kāmesu（kāma 欲爱/感官欲望，处格复数 -esu）：「在感官欲望的行为上」',
  },
  'มิจฉาจารา': {
    ipa: 'mít-cʰǎa-caa-raa',
    cn: '从邪淫恶行中（离格）',
    isCore: true,
    root: '巴利语 Micchācārā（离格单数 -ā）：micchā（邪谬不正）+ ācāra（行为操守）',
  },
  'มุสาวาทา': {
    ipa: 'múʔ-sǎa-waa-tʰaa',
    cn: '从虚诳妄语中（离格）',
    isCore: true,
    root: '巴利语 Musāvādā（离格单数 -ā）：musā（虚假不实）+ vāda（√vad 言说）；欺瞒诈伪之言',
  },
  'สุราเมระยะ': {
    ipa: 'sùʔ-raa-mee-ráʔ-jáʔ',
    cn: '谷酒与果酒等饮品',
    isCore: true,
    root: '巴利语 Surāmeraya-：surā（谷类酿造酒/烈酒）+ meraya（花果蜜等发酵酒）',
  },
  'มัชชะ': {
    ipa: 'mát-cʰáʔ',
    cn: '致醉麻醉之物',
    isCore: true,
    root: '巴利语 Majja-：令神志昏醉迷乱之物（与前สุราเมระยะ及后ปะมาทัฏฐานา连成复合词）',
  },
  'ปะมาทัฏฐานา': {
    ipa: 'pàʔ-maa-tʰát-tʰǎa-naa',
    cn: '令人放逸失念之因处（离格）',
    isCore: true,
    root: '巴利语 Pamādaṭṭhānā（离格单数 -ā）：pamāda（放逸无觉知）+ ṭhāna（因由处所）',
  },
  'เวระมะณี': {
    ipa: 'wee-ráʔ-máʔ-nii',
    cn: '克制远离 / 离戒不犯',
    isCore: true,
    root: '巴利语 Veramaṇī（阴性名词主格）：vi + √ram（止息、远离、克制不做）',
  },
  'สิกขาปะทัง': {
    ipa: 'sìk-kʰǎa-pàʔ-tʰaŋ',
    cn: '学处 / 戒条规范（宾语）',
    isCore: true,
    root: '巴利语 Sikkhāpadaṃ（中性业格单数）：sikkhā（修学训练）+ pada（步骤/法条）',
  },
  'สะมาทิยามิ': {
    ipa: 'sàʔ-maa-tʰíʔ-jaa-míʔ',
    cn: '我受持奉行（第一人称单数）',
    isCore: true,
    root: '巴利语 Samādiyāmi（saṃ + ā + √dā 领受执持，现在时第一人称单数）：「我发愿自持奉行」',
  },

  // === 五戒圆满结颂（อานิสงส์ศีล 5） ===
  'อิมานิ': {
    ipa: 'ʔìʔ-maa-níʔ',
    cn: '此等 / 这些（中性复数）',
    isCore: false,
    root: '巴利语 Imāni（指示代词 ima 中性主/业格复数）：指代刚刚受持的「这五条」',
  },
  'ปัญจะ': {
    ipa: 'pan-càʔ',
    cn: '五',
    isCore: false,
    root: '巴利语 Pañca（数词 5）',
  },
  'สิกขาปะทานิ': {
    ipa: 'sìk-kʰǎa-pàʔ-tʰaa-níʔ',
    cn: '诸学处（中性复数）',
    isCore: true,
    root: '巴利语 Sikkhāpadāni（sikkhāpada 复数）：与 อิมานิ ปัญจะ 连用为「此五学处」',
  },
  'สีเลนะ': {
    ipa: 'sǐi-lee-náʔ',
    cn: '以持戒之因缘（具格）',
    isCore: true,
    root: '巴利语 Sīlena（sīla 戒之具格/由格单数 -ena）：意为「凭借清净持戒」',
  },
  'สุคะติง': {
    ipa: 'sùʔ-kʰáʔ-tiŋ',
    cn: '善趣 / 良善归宿（宾语）',
    isCore: true,
    root: '巴利语 Sugatiṃ（su 善 + gati 趣向，阴性业格单数）：人天善道与安乐去处',
  },
  'ยันติ': {
    ipa: 'jan-tìʔ',
    cn: '往赴 / 到达（复数动词）',
    isCore: false,
    root: '巴利语 Yanti（√yā 去、到达，现在时第三人称复数）：「（众生）得以趣往」',
  },
  'โภคะสัมปะทา': {
    ipa: 'pʰôok-kʰáʔ sǎm-pàʔ-tʰaa',
    cn: '资财与福报圆满',
    isCore: true,
    root: '巴利语 Bhogasampadā：bhoga（受用资财）+ sampadā（具足成就）',
  },
  'นิพพุติง': {
    ipa: 'níp-pʰúʔ-tiŋ',
    cn: '涅槃寂灭解脱（宾语）',
    isCore: true,
    root: '巴利语 Nibbutiṃ（阴性业格单数，√vṛ 息灭清凉）：息灭一切烦恼炽燃之涅槃安稳',
  },
  'ตัสมา': {
    ipa: 'tàt-sǎ-maa',
    cn: '因此缘故（离格）',
    isCore: false,
    root: '巴利语 Tasmā（指示代词 ta 离格单数作连词）：「因为上述三项殊胜利益之故」',
  },
  'สีลัง': {
    ipa: 'sǐi-laŋ',
    cn: '净戒（宾语）',
    isCore: true,
    root: '巴利语 Sīlaṃ（中性业格单数）：作为 วิโสธะเย 的受词「把戒行（修治清净）」',
  },
  'วิโสธะเย': {
    ipa: 'wíʔ-sǒo-tʰáʔ-jee',
    cn: '应当令其清净无染（祈愿式）',
    isCore: true,
    root: '巴利语 Visodhaye（vi + √śudh 清净使役态祈愿式第三人称单数）：「愿行者应当善自净治其戒」',
  },
  'สาธุ': {
    ipa: 'sǎa-tʰúʔ',
    cn: '【泰/巴合用】善哉 / 随喜圆满',
    isCore: true,
    root: '巴利语 Sādhu（善妙/极好），泰语日常礼佛亦固定读 /sǎa-tʰúʔ/ 作结束回响',
    tip: '仪式至此以泰巴共通敬语 สาธุ 收尾，回归泰国共修日常礼敬',
  },
};

interface RawPreceptCue {
  id: number;
  start: number;
  end: number;
  activeSpan?: number;
  words: string[];
  chinese: string;
  dhammaNote: string;
}

function fmtClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function extractFivePreceptPaliFromRoot(root?: string): string | undefined {
  if (!root) return undefined;
  const m = root.match(/^巴利语\s+([A-Za-zāīūṭḍṇṅñṃṁśṣḥĀĪŪṬḌṆṄÑṂṀ-]+)/);
  if (!m?.[1]) return undefined;
  return m[1].replace(/^-+|-+$/g, '').trim() || undefined;
}

function buildKaraokeLine(
  lineId: number,
  wordTexts: string[],
  activeDurationSec: number
): { words: WordToken[]; lineRomanization: string; linePali?: string } {
  const weights = wordTexts.map((w, idx) => {
    const entry = FIVE_PRECEPTS_WORD_DICT[w];
    const ipa = entry?.ipa || w;
    const syllables = ipa.split(/[\s\-]+/).filter(Boolean).length;
    const isLast = idx === wordTexts.length - 1;
    return Math.max(0.75, syllables * 1.15 + w.length * 0.1 + (isLast ? 0.35 : 0));
  });

  const totalWeight = weights.reduce((a, b) => a + b, 0);
  let cursor = 0;

  const words: WordToken[] = wordTexts.map((w, idx) => {
    const entry = FIVE_PRECEPTS_WORD_DICT[w];
    if (!entry) {
      throw new Error(`Missing FivePrecepts dictionary entry for "${w}" at line ${lineId}`);
    }
    const dur = totalWeight > 0 ? activeDurationSec * (weights[idx] / totalWeight) : activeDurationSec / wordTexts.length;
    const startOffset = Number(cursor.toFixed(2));
    cursor += dur;
    const endOffset = Number((idx === wordTexts.length - 1 ? activeDurationSec : cursor).toFixed(2));

    const rawPali = extractFivePreceptPaliFromRoot(entry.root);
    const formattedPali = rawPali
      ? idx === 0
        ? rawPali.charAt(0).toUpperCase() + rawPali.slice(1).toLowerCase()
        : rawPali.toLowerCase()
      : undefined;

    const token: WordToken = {
      id: `precept_${lineId}_${idx + 1}`,
      thai: w,
      pali: formattedPali,
      romanization: entry.ipa,
      chinese: entry.cn,
      isCore: Boolean(entry.isCore),
      startOffset,
      endOffset: Math.max(startOffset + 0.15, endOffset),
    };
    if (entry.root) token.rootBreakdown = entry.root;
    if (entry.tip) token.tip = entry.tip;
    return token;
  });

  const hasPali = words.some((t) => Boolean(t.pali));
  return {
    words,
    lineRomanization: words.map((t) => t.romanization).join(' '),
    linePali: hasPali ? words.map((t) => t.pali || t.thai).join(' ') : undefined,
  };
}

const RAW_FIVE_PRECEPTS_CUES: RawPreceptCue[] = [
  // ================= 开场泰语引导 -> 转入巴利礼敬世尊偈 =================
  {
    id: 1,
    start: 0,
    end: 2,
    words: ['ทำให้', 'ศีล'],
    chinese: '【泰语引导】下面授持净戒（令戒法成就清净）——',
    dhammaNote: '【泰语→巴利语切换起点】开篇为真实泰语引导词 ทำให้ศีล（/tʰam hâj sǐin/），紧接 00:02 起切入纯正巴利语诵持（采用泰国法宗派泰音发音系统）。',
  },
  {
    id: 2,
    start: 2,
    end: 10,
    words: ['นะโม', 'ตัสสะ', 'ภะคะวะโต', 'อะระหะโต', 'สัมมาสัมพุทธัสสะ'],
    chinese: '【法师领诵 · 敬礼世尊偈 ①】礼敬那位世尊、应供（阿罗汉）、正等正觉者！',
    dhammaNote: '【法师领诵第1遍】Namo tassa bhagavato arahato sammāsambuddhassa；法宗派诵读咬字清亮，พ/ภ/ท/ธ 依泰音系统读作送气清音。',
  },
  {
    id: 3,
    start: 10,
    end: 19,
    words: ['นะโม', 'ตัสสะ', 'ภะคะวะโต', 'อะระหะโต', 'สัมมาสัมพุทธัสสะ'],
    chinese: '【法师领诵 · 敬礼世尊偈 ②】礼敬那位世尊、应供（阿罗汉）、正等正觉者！',
    dhammaNote: '【法师领诵第2遍】对应原视频 00:10–00:19；身口意三业收摄专一。',
  },
  {
    id: 4,
    start: 19,
    end: 29,
    words: ['นะโม', 'ตัสสะ', 'ภะคะวะโต', 'อะระหะโต', 'สัมมาสัมพุทธัสสะ'],
    chinese: '【法师领诵 · 敬礼世尊偈 ③】礼敬那位世尊、应供（阿罗汉）、正等正觉者！',
    dhammaNote: '【法师领诵第3遍】法师三遍领诵圆满，随后由求戒居士/大众跟诵三遍。',
  },
  {
    id: 5,
    start: 29,
    end: 40,
    words: ['นะโม', 'ตัสสะ', 'ภะคะวะโต', 'อะระหะโต', 'สัมมาสัมพุทธัสสะ'],
    chinese: '【大众跟诵 · 敬礼世尊偈 ①】礼敬那位世尊、应供（阿罗汉）、正等正觉者！',
    dhammaNote: '【大众跟诵第1遍】对应 00:29–00:40（原自动字幕截断处已按完整巴利句校全）。',
  },
  {
    id: 6,
    start: 40,
    end: 49,
    words: ['นะโม', 'ตัสสะ', 'ภะคะวะโต', 'อะระหะโต', 'สัมมาสัมพุทธัสสะ'],
    chinese: '【大众跟诵 · 敬礼世尊偈 ②】礼敬那位世尊、应供（阿罗汉）、正等正觉者！',
    dhammaNote: '【大众跟诵第2遍】对应原视频 00:40–00:49。',
  },
  {
    id: 7,
    start: 49,
    end: 59,
    words: ['นะโม', 'ตัสสะ', 'ภะคะวะโต', 'อะระหะโต', 'สัมมาสัมพุทธัสสะ'],
    chinese: '【大众跟诵 · 敬礼世尊偈 ③】礼敬那位世尊、应供（阿罗汉）、正等正觉者！',
    dhammaNote: '【大众跟诵第3遍】前行敬礼圆满，紧接进入「三皈依」（法师领一句，大众跟一句）。',
  },

  // ================= 三皈依（第1遍：法师领 -> 大众跟） =================
  {
    id: 8,
    start: 59,
    end: 63,
    words: ['พุทธัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【法师领诵 · 三皈依 ①】我往归依佛陀（以佛陀为真实归宿）！',
    dhammaNote: '【三皈依 · 第1遍皈依佛】พุทธัง（向佛陀）+ สะระณัง（庇护归宿）+ คัจฉามิ（我往归投）。',
  },
  {
    id: 9,
    start: 63,
    end: 67,
    words: ['พุทธัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【大众跟诵 · 三皈依 ①】我往归依佛陀！',
    dhammaNote: '【校对还原】原自动字幕将大众跟诵 พุทธัง 误听作 อุทัง，此处还原为规范巴利 พุทธัง。',
  },
  {
    id: 10,
    start: 67,
    end: 71,
    words: ['ธัมมัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【法师领诵 · 三皈依 ①】我往归依正法（以正法为真实归宿）！',
    dhammaNote: '【三皈依 · 第1遍皈依法】ธัมมัง（Dhammaṃ，宾语「向正法」）。',
  },
  {
    id: 11,
    start: 71,
    end: 75,
    words: ['ธัมมัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【大众跟诵 · 三皈依 ①】我往归依正法！',
    dhammaNote: '大众随法师跟诵第1遍皈依法。',
  },
  {
    id: 12,
    start: 75,
    end: 79,
    words: ['สังฆัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【法师领诵 · 三皈依 ①】我往归依僧伽（以僧伽为真实归宿）！',
    dhammaNote: '【三皈依 · 第1遍皈依僧】สังฆัง（Saṅghaṃ，宾语「向僧伽」）。',
  },
  {
    id: 13,
    start: 79,
    end: 83,
    words: ['สังฆัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【大众跟诵 · 三皈依 ①】我往归依僧伽！',
    dhammaNote: '大众随法师跟诵第1遍皈依僧。',
  },

  // ================= 三皈依（第2遍 ทุติยัมปิ：法师领 -> 大众跟） =================
  {
    id: 14,
    start: 83,
    end: 88,
    words: ['ทุติยัมปิ', 'พุทธัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【法师领诵 · 三皈依 ②】第二次亦如是：我往归依佛陀！',
    dhammaNote: 'ทุติยัมปิ（Dutiyampi = 第二次也）开启第2遍三皈依。',
  },
  {
    id: 15,
    start: 88,
    end: 93,
    words: ['ทุติยัมปิ', 'พุทธัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【大众跟诵 · 三皈依 ②】第二次亦如是：我往归依佛陀！',
    dhammaNote: '大众随法师跟诵第2遍皈依佛。',
  },
  {
    id: 16,
    start: 93,
    end: 98,
    words: ['ทุติยัมปิ', 'ธัมมัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【法师领诵 · 三皈依 ②】第二次亦如是：我往归依正法！',
    dhammaNote: '法师领诵第2遍皈依法。',
  },
  {
    id: 17,
    start: 98,
    end: 103,
    words: ['ทุติยัมปิ', 'ธัมมัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【大众跟诵 · 三皈依 ②】第二次亦如是：我往归依正法！',
    dhammaNote: '大众跟诵第2遍皈依法。',
  },
  {
    id: 18,
    start: 103,
    end: 108,
    words: ['ทุติยัมปิ', 'สังฆัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【法师领诵 · 三皈依 ②】第二次亦如是：我往归依僧伽！',
    dhammaNote: '法师领诵第2遍皈依僧。',
  },
  {
    id: 19,
    start: 108,
    end: 113,
    words: ['ทุติยัมปิ', 'สังฆัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【大众跟诵 · 三皈依 ②】第二次亦如是：我往归依僧伽！',
    dhammaNote: '大众跟诵第2遍皈依僧。',
  },

  // ================= 三皈依（第3遍 ตะติยัมปิ：法师领 -> 大众跟） =================
  {
    id: 20,
    start: 113,
    end: 118,
    words: ['ตะติยัมปิ', 'พุทธัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【法师领诵 · 三皈依 ③】第三次亦如是：我往归依佛陀！',
    dhammaNote: 'ตะติยัมปิ（Tatiyampi = 第三次也）开启第3遍三皈依。',
  },
  {
    id: 21,
    start: 118,
    end: 122,
    words: ['ตะติยัมปิ', 'พุทธัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【大众跟诵 · 三皈依 ③】第三次亦如是：我往归依佛陀！',
    dhammaNote: '【校对还原】原自动字幕将 ตะติยัมปิ พุทธัง 误听为泰语 ความรู้ทาง，已严格改回规范巴利语 ตะติยัมปิ พุทธัง。',
  },
  {
    id: 22,
    start: 122,
    end: 127,
    words: ['ตะติยัมปิ', 'ธัมมัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【法师领诵 · 三皈依 ③】第三次亦如是：我往归依正法！',
    dhammaNote: '法师领诵第3遍皈依法。',
  },
  {
    id: 23,
    start: 127,
    end: 132,
    words: ['ตะติยัมปิ', 'ธัมมัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【大众跟诵 · 三皈依 ③】第三次亦如是：我往归依正法！',
    dhammaNote: '大众跟诵第3遍皈依法。',
  },
  {
    id: 24,
    start: 132,
    end: 137,
    words: ['ตะติยัมปิ', 'สังฆัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【法师领诵 · 三皈依 ③】第三次亦如是：我往归依僧伽！',
    dhammaNote: '法师领诵第3遍皈依僧。',
  },
  {
    id: 25,
    start: 137,
    end: 142,
    words: ['ตะติยัมปิ', 'สังฆัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【大众跟诵 · 三皈依 ③】第三次亦如是：我往归依僧伽！',
    dhammaNote: '【校对还原】原自动字幕误漏作 ยัมปิสังฆัง，已完整还原为 ตะติยัมปิ สังฆัง；至此三皈依三遍圆满，即刻进入五戒正授。',
  },

  // ================= 五戒正授（每戒：法师领诵 -> 大众跟诵） =================
  {
    id: 26,
    start: 142,
    end: 150,
    words: ['ปาณาติปาตา', 'เวระมะณี', 'สิกขาปะทัง', 'สะมาทิยามิ'],
    chinese: '【法师领诵 · 第一戒（不杀生）】我受持奉行“远离杀害生命”之学处！',
    dhammaNote: '【校对还原 · 第一戒】原自动字幕误听为 อาทิปาตา，还原规范巴利 ปาณาติปาตา（从断除有情生命中离戒）；法宗派 ป/ต 读作清音不送气。',
  },
  {
    id: 27,
    start: 150,
    end: 159,
    words: ['ปาณาติปาตา', 'เวระมะณี', 'สิกขาปะทัง', 'สะมาทิยามิ'],
    chinese: '【大众跟诵 · 第一戒（不杀生）】我受持奉行“远离杀害生命”之学处！',
    dhammaNote: '【校对还原】原字幕误作 ปะนาติปะทัง，校为完整 ปาณาติปาตา เวระมะณี สิกขาปะทัง สะมาทิยามิ。',
  },
  {
    id: 28,
    start: 159,
    end: 169,
    words: ['อะทินนาทานา', 'เวระมะณี', 'สิกขาปะทัง', 'สะมาทิยามิ'],
    chinese: '【法师领诵 · 第二戒（不偷盗）】我受持奉行“远离不与而取”之学处！',
    dhammaNote: '【第二戒 · 不偷盗】อะทินนาทานา（Adinnādānā）意为他人未曾布施、允许而擅自拿取，涵盖一切偷盗侵占。',
  },
  {
    id: 29,
    start: 169,
    end: 179,
    words: ['อะทินนาทานา', 'เวระมะณี', 'สิกขาปะทัง', 'สะมาทิยามิ'],
    chinese: '【大众跟诵 · 第二戒（不偷盗）】我受持奉行“远离不与而取”之学处！',
    dhammaNote: '【校对还原】原字幕脱漏前半句作 ปะทะเวรมณี，已补全为完整 อะทินนาทานา เวระมะณี สิกขาปะทัง สะมาทิยามิ。',
  },
  {
    id: 30,
    start: 179,
    end: 189,
    words: ['กาเมสุ', 'มิจฉาจารา', 'เวระมะณี', 'สิกขาปะทัง', 'สะมาทิยามิ'],
    chinese: '【法师领诵 · 第三戒（不邪淫）】我受持奉行“远离于诸欲乐中行邪谬染污之行为”之学处！',
    dhammaNote: '【第三戒 · 不邪淫】กาเมสุ（于诸欲中，处格复数）+ มิจฉาจารา（邪恶不当之行为，离格）。',
  },
  {
    id: 31,
    start: 189,
    end: 199,
    words: ['กาเมสุ', 'มิจฉาจารา', 'เวระมะณี', 'สิกขาปะทัง', 'สะมาทิยามิ'],
    chinese: '【大众跟诵 · 第三戒（不邪淫）】我受持奉行“远离于诸欲乐中行邪谬染污之行为”之学处！',
    dhammaNote: '【校对还原】原自动字幕将 มิจฉาจารา 误听成泰语词 ชาติ，已严格还原为规范巴利语 มิจฉาจารา。',
  },
  {
    id: 32,
    start: 199,
    end: 208,
    words: ['มุสาวาทา', 'เวระมะณี', 'สิกขาปะทัง', 'สะมาทิยามิ'],
    chinese: '【法师领诵 · 第四戒（不妄语）】我受持奉行“远离虚诳不实之言说”之学处！',
    dhammaNote: '【第四戒 · 不妄语】มุสาวาทา（Musāvādā）：心存欺瞒而作不实言说，包括假言、欺骗、违背诚实原则。',
  },
  {
    id: 33,
    start: 208,
    end: 218,
    words: ['มุสาวาทา', 'เวระมะณี', 'สิกขาปะทัง', 'สะมาทิยามิ'],
    chinese: '【大众跟诵 · 第四戒（不妄语）】我受持奉行“远离虚诳不实之言说”之学处！',
    dhammaNote: '大众跟诵第四戒，守护口业清净真实。',
  },
  {
    id: 34,
    start: 218,
    end: 231,
    words: ['สุราเมระยะ', 'มัชชะ', 'ปะมาทัฏฐานา', 'เวระมะณี', 'สิกขาปะทัง', 'สะมาทิยามิ'],
    chinese: '【法师领诵 · 第五戒（不饮酒及麻醉品）】我受持奉行“远离谷酒、果酒及一切致醉令人放逸失念之物”之学处！',
    dhammaNote: '【第五戒 · 拆词清析】将复合长词拆作 สุราเมระยะ（谷酒与发酵果酒）+ มัชชะ（麻醉致醉物）+ ปะมาทัฏฐานา（令正念丧失放逸之因处），校除原拼写 มัชชะปะมาทะฐานา。',
  },
  {
    id: 35,
    start: 231,
    end: 245,
    words: ['สุราเมระยะ', 'มัชชะ', 'ปะมาทัฏฐานา', 'เวระมะณี', 'สิกขาปะทัง', 'สะมาทิยามิ'],
    chinese: '【大众跟诵 · 第五戒（不饮酒及麻醉品）】我受持奉行“远离谷酒、果酒及一切致醉令人放逸失念之物”之学处！',
    dhammaNote: '【校对还原】原字幕误识别作 มัชฌกูระมณี，已完整校为 สุราเมระยะ มัชชะ ปะมาทัฏฐานา เวระมะณี สิกขาปะทัง สะมาทิยามิ。',
  },

  // ================= 法师结示 · 持戒功德偈（อานิสงส์ของศีล 5） =================
  {
    id: 36,
    start: 245,
    end: 249,
    words: ['อิมานิ', 'ปัญจะ', 'สิกขาปะทานิ'],
    chinese: '【法师结示 · 五戒圆满】此等五条清净学处（已如法受持圆满），',
    dhammaNote: '【校对还原】อิมานิ ปัญจะ สิกขาปะทานิ（校除原识别 อิมานิปัญจสิขา ปะทะ）；中性复数词尾 -านิ 统称以上五戒。',
  },
  {
    id: 37,
    start: 249,
    end: 252,
    words: ['สีเลนะ', 'สุคะติง', 'ยันติ'],
    chinese: '【持戒功德偈 ①】凭借清净持戒，众生得以趣往人天善趣！',
    dhammaNote: '【校对还原】原自动字幕将 สุคะติง ยันติ 听成 ติยันตี，还原为 สีเลนะ สุคะติง ยันติ（Sīlena sugatiṃ yanti）。',
  },
  {
    id: 38,
    start: 252,
    end: 255,
    words: ['สีเลนะ', 'โภคะสัมปะทา'],
    chinese: '【持戒功德偈 ②】凭借清净持戒，得以感获世出世间资财福报圆满！',
    dhammaNote: 'Sīlena bhogasampadā：持戒清净令人心安坦荡，感召正命丰饶与人天敬重。',
  },
  {
    id: 39,
    start: 255,
    end: 259,
    words: ['สีเลนะ', 'นิพพุติง', 'ยันติ'],
    chinese: '【持戒功德偈 ③】凭借清净持戒，得以趣证无上涅槃清凉寂灭！',
    dhammaNote: '【校对还原】原自动字幕将 นิพพุติง ยันติ 误听成泰语 ศาสนา（宗教），严格还原回巴利语 สีเลนะ นิพพุติง ยันติ（趣证涅槃）。',
  },
  {
    id: 40,
    start: 259,
    end: 265,
    activeSpan: 5.5,
    words: ['ตัสมา', 'สีลัง', 'วิโสธะเย', 'สาธุ'],
    chinese: '【持戒功德结句 & 回归泰语礼赞】因此缘故，行者应当善自净治其戒行！善哉！',
    dhammaNote: '【校对还原与收尾】原识别将 ตัสมา สีลัง 误作泰语 เสียรัง（失巢），还原为巴利 ตัสมา สีลัง วิโสธะเย；末尾 สาธุ（/sǎa-tʰúʔ/）回接泰巴通用随喜礼赞，圆满受戒仪式。',
  },
];

export const PALI_FIVE_PRECEPTS_SUBTITLES: SubtitleLine[] = RAW_FIVE_PRECEPTS_CUES.map((cue) => {
  const fullDur = Math.max(1, cue.end - cue.start);
  const activeSpan = cue.activeSpan ? Math.min(fullDur, cue.activeSpan) : fullDur;
  const { words, lineRomanization, linePali } = buildKaraokeLine(cue.id, cue.words, activeSpan);
  return {
    id: cue.id,
    timeStart: fmtClock(cue.start),
    timeEnd: fmtClock(cue.end),
    secondsStart: cue.start,
    secondsEnd: cue.end,
    thai: cue.words.join(' '),
    pali: linePali,
    romanization: lineRomanization,
    chinese: cue.chinese,
    dhammaNote: cue.dhammaNote,
    words,
  };
});
