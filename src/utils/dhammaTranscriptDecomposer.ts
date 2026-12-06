import {
  DecomposedCorpus,
  DecomposedWordNode,
  DhammaSemanticDomain,
  DhammaTranscriptArticle,
  DhammaTranscriptSentence,
  ParableNode,
  SemanticClusterNode,
  SentencePatternMatch,
  SentencePatternNode,
  SentencePatternSlot,
} from '../types';
import { CHULA_IPA_DICTIONARY, transliterateThaiSyllableToChulaIPA } from './chulaIpaDict';

export interface RawWordPressTranscriptPost {
  id: number;
  date: string;
  link: string;
  title: string;
  contentHtml: string;
  tags: string[];
}

export const DOMAIN_META: Record<
  DhammaSemanticDomain,
  { label: string; shortLabel: string; colorHex: string; description: string }
> = {
  sensory_listen: {
    label: '听觉感官',
    shortLabel: '听',
    colorHex: '#0EA5E9',
    description: 'ฟัง · ได้ยิน · เสียง（听闻佛法与耳根所缘）',
  },
  sensory_see: {
    label: '视觉观照',
    shortLabel: '看',
    colorHex: '#38BDF8',
    description: 'ดู · เห็น · มอง · เพ่ง（观照与紧盯辨析）',
  },
  awareness_mind: {
    label: '觉知正念',
    shortLabel: '觉',
    colorHex: '#F59E0B',
    description: 'รู้ · รู้สึกตัว · สติ · หลง（核心觉察动词）',
  },
  khandha_sense: {
    label: '五蕴法义',
    shortLabel: '蕴',
    colorHex: '#A855F7',
    description: 'จิต · กาย · ขันธ์ · ไตรลักษณ์ · สมาธิ · ปัญญา',
  },
  logic_connector: {
    label: '逻辑连接',
    shortLabel: '逻',
    colorHex: '#10B981',
    description: 'ถ้า · แต่ · ก็ · แล้ว · จึง · เพราะ · เพื่อ',
  },
};

interface CuratedLexiconEntry {
  thai: string;
  chinese: string;
  domain: DhammaSemanticDomain;
  ipa?: string;
}

const CURATED_DHAMMA_LEXICON: CuratedLexiconEntry[] = [
  // 听 (sensory_listen)
  { thai: 'ฟังธรรม', chinese: '听闻佛法', domain: 'sensory_listen', ipa: 'faŋ tʰam' },
  { thai: 'ฟังเทศน์', chinese: '听开示', domain: 'sensory_listen', ipa: 'faŋ tʰêet' },
  { thai: 'ได้ยิน', chinese: '听见', domain: 'sensory_listen', ipa: 'dâj-jin' },
  { thai: 'ฟัง', chinese: '听', domain: 'sensory_listen', ipa: 'faŋ' },
  { thai: 'เสียง', chinese: '声音', domain: 'sensory_listen', ipa: 'sǐaŋ' },
  { thai: 'พูด', chinese: '说/讲', domain: 'sensory_listen', ipa: 'pʰûut' },
  { thai: 'อ่าน', chinese: '读/阅读', domain: 'sensory_listen', ipa: 'ʔàan' },

  // 看 (sensory_see)
  { thai: 'สังเกต', chinese: '观察/留意', domain: 'sensory_see', ipa: 'sǎŋ-kèet' },
  { thai: 'เพ่งจ้อง', chinese: '紧盯注视', domain: 'sensory_see', ipa: 'pʰêŋ-cɔ̂ŋ' },
  { thai: 'ดูจิต', chinese: '观心', domain: 'sensory_see', ipa: 'duu cìt' },
  { thai: 'ดูกาย', chinese: '观身', domain: 'sensory_see', ipa: 'duu kaaj' },
  { thai: 'เห็น', chinese: '看见/照见', domain: 'sensory_see', ipa: 'hěn' },
  { thai: 'ดู', chinese: '看/观', domain: 'sensory_see', ipa: 'duu' },
  { thai: 'มอง', chinese: '望/看', domain: 'sensory_see', ipa: 'mɔɔŋ' },
  { thai: 'เพ่ง', chinese: '紧盯/专注', domain: 'sensory_see', ipa: 'pʰêŋ' },
  { thai: 'จ้อง', chinese: '盯着', domain: 'sensory_see', ipa: 'cɔ̂ŋ' },

  // 觉知正念 (awareness_mind)
  { thai: 'รู้สึกตัว', chinese: '觉知/自觉', domain: 'awareness_mind', ipa: 'rúu-sɯ̀k-tua' },
  { thai: 'รู้กายรู้ใจ', chinese: '知身知心', domain: 'awareness_mind', ipa: 'rúu kaaj rúu caj' },
  { thai: 'หลงแล้วรู้', chinese: '迷失即觉', domain: 'awareness_mind', ipa: 'lǒŋ lɛ́ɛw rúu' },
  { thai: 'รู้ทัน', chinese: '及时觉察', domain: 'awareness_mind', ipa: 'rúu tʰan' },
  { thai: 'รู้ตัว', chinese: '自觉/清醒', domain: 'awareness_mind', ipa: 'rúu tua' },
  { thai: 'สัมมาสติ', chinese: '正念', domain: 'awareness_mind', ipa: 'sǎm-maa-sà-tì' },
  { thai: 'สติปัฏฐาน', chinese: '四念处', domain: 'awareness_mind', ipa: 'sà-tì-pàt-tʰǎan' },
  { thai: 'มีสติ', chinese: '有正念', domain: 'awareness_mind', ipa: 'mii sà-tì' },
  { thai: 'สติ', chinese: '正念/觉性', domain: 'awareness_mind', ipa: 'sà-tì' },
  { thai: 'ผู้รู้', chinese: '知者', domain: 'awareness_mind', ipa: 'pʰûu-rúu' },
  { thai: 'รู้', chinese: '知道/觉知', domain: 'awareness_mind', ipa: 'rúu' },
  { thai: 'รู้สึก', chinese: '感觉/觉察', domain: 'awareness_mind', ipa: 'rúu-sɯ̀k' },
  { thai: 'หลง', chinese: '走神/迷失', domain: 'awareness_mind', ipa: 'lǒŋ' },
  { thai: 'เผลอ', chinese: '忘失/疏忽', domain: 'awareness_mind', ipa: 'pʰlə̌ə' },
  { thai: 'จำ', chinese: '记住/认得', domain: 'awareness_mind', ipa: 'cam' },
  { thai: 'ตื่น', chinese: '觉醒/清醒', domain: 'awareness_mind', ipa: 'tɯ̀ɯn' },
  { thai: 'ลืม', chinese: '忘记', domain: 'awareness_mind', ipa: 'lɯɯm' },
  { thai: 'ภาวนา', chinese: '禅修/修行', domain: 'awareness_mind', ipa: 'pʰaa-wáʔ-naa' },
  { thai: 'ปฏิบัติ', chinese: '修行/实修', domain: 'awareness_mind', ipa: 'pà-tì-bàt' },
  { thai: 'ฝึก', chinese: '练习/训练', domain: 'awareness_mind', ipa: 'fɯ̀k' },

  // 五蕴与核心法义 (khandha_sense)
  { thai: 'จิตตั้งมั่น', chinese: '心安住/定心', domain: 'khandha_sense', ipa: 'cìt tâŋ-mân' },
  { thai: 'แยกขันธ์', chinese: '拆解五蕴', domain: 'khandha_sense', ipa: 'jɛ̂ɛk kʰǎn' },
  { thai: 'ไตรลักษณ์', chinese: '三法印', domain: 'khandha_sense', ipa: 'traj-lák' },
  { thai: 'สัมมาสมาธิ', chinese: '正定', domain: 'khandha_sense', ipa: 'sǎm-maa-sà-maa-tʰí' },
  { thai: 'กรรมฐาน', chinese: '业处/禅修法门', domain: 'khandha_sense', ipa: 'kam-mà-tʰǎan' },
  { thai: 'ความเป็นกลาง', chinese: '中立/平等心', domain: 'khandha_sense', ipa: 'kʰwaam pen klaaŋ' },
  { thai: 'เป็นกลาง', chinese: '中立/不迎不拒', domain: 'khandha_sense', ipa: 'pen klaaŋ' },
  { thai: 'ตามความเป็นจริง', chinese: '如实/依实相', domain: 'khandha_sense', ipa: 'taam kʰwaam pen ciŋ' },
  { thai: 'อารมณ์', chinese: '所缘/情绪念头', domain: 'khandha_sense', ipa: 'aa-rom' },
  { thai: 'สภาวะ', chinese: '实相/状态', domain: 'khandha_sense', ipa: 'sà-pʰaa-wáʔ' },
  { thai: 'ธรรมชาติ', chinese: '自然法则', domain: 'khandha_sense', ipa: 'tʰam-má-cʰâat' },
  { thai: 'ธรรมดา', chinese: '平常/自然', domain: 'khandha_sense', ipa: 'tʰam-má-daa' },
  { thai: 'ธรรมะ', chinese: '佛法/法', domain: 'khandha_sense', ipa: 'tʰam-máʔ' },
  { thai: 'ความทุกข์', chinese: '苦/痛苦', domain: 'khandha_sense', ipa: 'kʰwaam tʰúk' },
  { thai: 'ความสุข', chinese: '乐/安乐', domain: 'khandha_sense', ipa: 'kʰwaam sùk' },
  { thai: 'ความอยาก', chinese: '渴爱/贪欲', domain: 'khandha_sense', ipa: 'kʰwaam jàak' },
  { thai: 'กิเลส', chinese: '烦恼', domain: 'khandha_sense', ipa: 'kì-lèet' },
  { thai: 'ตัณหา', chinese: '渴爱', domain: 'khandha_sense', ipa: 'tan-hǎa' },
  { thai: 'วิปัสสนา', chinese: '毗婆舍那/观禅', domain: 'khandha_sense', ipa: 'wí-pàt-sà-naa' },
  { thai: 'สมถะ', chinese: '奢摩他/止禅', domain: 'khandha_sense', ipa: 'sà-mà-tʰàʔ' },
  { thai: 'สมาธิ', chinese: '禅定', domain: 'khandha_sense', ipa: 'sà-maa-tʰí' },
  { thai: 'ปัญญา', chinese: '智慧', domain: 'khandha_sense', ipa: 'pan-jaa' },
  { thai: 'ร่างกาย', chinese: '身体', domain: 'khandha_sense', ipa: 'râaŋ-kaaj' },
  { thai: 'จิตใจ', chinese: '心灵', domain: 'khandha_sense', ipa: 'cìt-caj' },
  { thai: 'ขันธ์', chinese: '蕴/五蕴', domain: 'khandha_sense', ipa: 'kʰǎn' },
  { thai: 'เวทนา', chinese: '受/感受', domain: 'khandha_sense', ipa: 'wêet-tʰá-naa' },
  { thai: 'สัญญา', chinese: '想/记忆辨识', domain: 'khandha_sense', ipa: 'sǎn-jaa' },
  { thai: 'สังขาร', chinese: '行/造作念头', domain: 'khandha_sense', ipa: 'sǎŋ-kʰǎan' },
  { thai: 'วิญญาณ', chinese: '识/认知', domain: 'khandha_sense', ipa: 'win-jaan' },
  { thai: 'จิต', chinese: '心/识知心', domain: 'khandha_sense', ipa: 'cìt' },
  { thai: 'ใจ', chinese: '心意', domain: 'khandha_sense', ipa: 'caj' },
  { thai: 'กาย', chinese: '身/色身', domain: 'khandha_sense', ipa: 'kaaj' },
  { thai: 'รูป', chinese: '色法/物质', domain: 'khandha_sense', ipa: 'rûup' },
  { thai: 'นาม', chinese: '名法/精神', domain: 'khandha_sense', ipa: 'naam' },
  { thai: 'ทุกข์', chinese: '苦', domain: 'khandha_sense', ipa: 'tʰúk' },
  { thai: 'สุข', chinese: '乐', domain: 'khandha_sense', ipa: 'sùk' },
  { thai: 'คิด', chinese: '想/思考', domain: 'khandha_sense', ipa: 'kʰít' },
  { thai: 'เกิด', chinese: '生起', domain: 'khandha_sense', ipa: 'kə̀ət' },
  { thai: 'ดับ', chinese: '熄灭', domain: 'khandha_sense', ipa: 'dàp' },
  { thai: 'เปลี่ยน', chinese: '变化', domain: 'khandha_sense', ipa: 'plìan' },
  { thai: 'อยาก', chinese: '想要/贪求', domain: 'khandha_sense', ipa: 'jàak' },

  // 逻辑关系与介词/连词 (logic_connector)
  { thai: 'เพราะฉะนั้น', chinese: '因此/所以', domain: 'logic_connector', ipa: 'pʰrɔ́ʔ-cʰà-nán' },
  { thai: 'ฉะนั้น', chinese: '因此', domain: 'logic_connector', ipa: 'cʰà-nán' },
  { thai: 'เมื่อไร', chinese: '何时/每当', domain: 'logic_connector', ipa: 'mɯ̂a-raj' },
  { thai: 'ไม่ใช่', chinese: '不是', domain: 'logic_connector', ipa: 'mâj-cʰâj' },
  { thai: 'แต่ว่า', chinese: '但是', domain: 'logic_connector', ipa: 'tɛ̀ɛ-wâa' },
  { thai: 'ถ้า', chinese: '如果', domain: 'logic_connector', ipa: 'tʰâa' },
  { thai: 'แต่', chinese: '但是', domain: 'logic_connector', ipa: 'tɛ̀ɛ' },
  { thai: 'ก็', chinese: '就/便', domain: 'logic_connector', ipa: 'kɔ̂ɔ' },
  { thai: 'แล้ว', chinese: '然后/了', domain: 'logic_connector', ipa: 'lɛ́ɛw' },
  { thai: 'จึง', chinese: '于是/才', domain: 'logic_connector', ipa: 'cɯŋ' },
  { thai: 'เพราะ', chinese: '因为', domain: 'logic_connector', ipa: 'pʰrɔ́ʔ' },
  { thai: 'เพื่อ', chinese: '为了', domain: 'logic_connector', ipa: 'pʰɯ̂a' },
  { thai: 'เมื่อ', chinese: '当…时', domain: 'logic_connector', ipa: 'mɯ̂a' },
  { thai: 'พอ', chinese: '一…就…', domain: 'logic_connector', ipa: 'pʰɔɔ' },
  { thai: 'ใน', chinese: '在…内', domain: 'logic_connector', ipa: 'naj' },
  { thai: 'จาก', chinese: '从', domain: 'logic_connector', ipa: 'càak' },
  { thai: 'สู่', chinese: '走向/通往', domain: 'logic_connector', ipa: 'sùu' },
  { thai: 'ด้วย', chinese: '以/凭借', domain: 'logic_connector', ipa: 'dûaj' },
  { thai: 'หรือ', chinese: '或者/吗', domain: 'logic_connector', ipa: 'rɯ̌ɯ' },
  { thai: 'อย่า', chinese: '不要/切勿', domain: 'logic_connector', ipa: 'jàa' },
  { thai: 'ต้อง', chinese: '必须', domain: 'logic_connector', ipa: 'tɔ̂ŋ' },
  { thai: 'กับ', chinese: '与/和', domain: 'logic_connector', ipa: 'kàp' },
  { thai: 'ต่อ', chinese: '对于/接续', domain: 'logic_connector', ipa: 'tɔ̀ɔ' },
  { thai: 'ไป', chinese: '去/延续', domain: 'logic_connector', ipa: 'paj' },
  { thai: 'มา', chinese: '来/趋近', domain: 'logic_connector', ipa: 'maa' },
];

const LEXICON_MAP = new Map<string, CuratedLexiconEntry>(
  CURATED_DHAMMA_LEXICON.map((entry) => [entry.thai, entry])
);

const CURATED_MULTI_TERMS = CURATED_DHAMMA_LEXICON
  .map((e) => e.thai)
  .filter((w) => w.length >= 4)
  .sort((a, b) => b.length - a.length);

const CLUSTER_SEEDS: Array<{ thai: string; ipa: string; chinese: string }> = [
  { thai: 'หลงแล้วรู้', ipa: 'lǒŋ lɛ́ɛw rúu', chinese: '迷失了就知道' },
  { thai: 'รู้กายรู้ใจ', ipa: 'rúu kaaj rúu caj', chinese: '觉知身心' },
  { thai: 'จิตตั้งมั่น', ipa: 'cìt tâŋ-mân', chinese: '心安住定稳' },
  { thai: 'แยกขันธ์', ipa: 'jɛ̂ɛk kʰǎn', chinese: '拆解五蕴' },
  { thai: 'ตามความเป็นจริง', ipa: 'taam kʰwaam pen ciŋ', chinese: '如实照见实相' },
  { thai: 'สติเกิดเอง', ipa: 'sà-tì kə̀ət eeŋ', chinese: '正念自行生起' },
  { thai: 'อย่าใจร้อน', ipa: 'jàa caj rɔ́ɔn', chinese: '切莫心急' },
  { thai: 'ไม่แทรกแซง', ipa: 'mâj sɛ̂ɛk-sɛɛŋ', chinese: '不去干预控制' },
  { thai: 'เห็นไตรลักษณ์', ipa: 'hěn traj-lák', chinese: '照见三法印' },
  { thai: 'จิตออกนอก', ipa: 'cìt ʔɔ̀ɔk nɔ̂ɔk', chinese: '心向外散乱' },
  { thai: 'ความรู้สึกตัว', ipa: 'kʰwaam-rúu-sɯ̀k-tua', chinese: '觉知力' },
  { thai: 'ความเป็นธรรมดา', ipa: 'kʰwaam pen tʰam-má-daa', chinese: '平常自然之性' },
  { thai: 'อารมณ์กรรมฐาน', ipa: 'aa-rom kam-mà-tʰǎan', chinese: '业处所缘' },
  { thai: 'เหตุใกล้ให้เกิด', ipa: 'hèet klâj hâj kə̀ət', chinese: '生起之近因' },
  { thai: 'จิตธรรมดา', ipa: 'cìt tʰam-má-daa', chinese: '平常心' },
];

const PATTERN_RULES: Array<{
  id: string;
  name: string;
  formula: string;
  chineseSummary: string;
  habitTag: string;
  regex: RegExp;
}> = [
  {
    id: 'pat_if_then',
    name: '条件推进句',
    formula: 'ถ้า + [条件] + ก็ / ก็จะ + [结果]',
    chineseSummary: '只要……就会……（开示因果修证递进）',
    habitTag: '因果推导',
    regex: /ถ้า.{2,60}?(?:ก็จะ|ก็|จะ)/,
  },
  {
    id: 'pat_when_then',
    name: '即时触发句',
    formula: 'พอ + [心境触发] + แล้ว / ก็ + [觉照]',
    chineseSummary: '一旦……便……（日常观察心念切换）',
    habitTag: '当下契机',
    regex: /พอ.{2,55}?(?:แล้ว|ก็)/,
  },
  {
    id: 'pat_not_but',
    name: '修行纠偏句',
    formula: 'ไม่ใช่ / อย่า + [误区] + (แต่ / ต้อง) + [正道]',
    chineseSummary: '不是/切勿……而应……（纠偏紧盯与贪求）',
    habitTag: '破执纠偏',
    regex: /(?:ไม่ใช่|อย่า).{2,65}/,
  },
  {
    id: 'pat_habit_ending',
    name: '尊者口语叮嘱',
    formula: '[核心修法] + ไปเรื่อยๆ / นั่นเอง / เลย',
    chineseSummary: '持续如是修习 / 正是如此（口语收束习惯）',
    habitTag: '口语叮嘱',
    regex: /(?:ไปเรื่อยๆ|นั่นเอง|เลย|นะ)/,
  },
  {
    id: 'pat_reason',
    name: '归因阐释句',
    formula: 'เพราะ / ฉะนั้น + [法义根源]',
    chineseSummary: '因为 / 所以……（直指烦恼与解脱之因）',
    habitTag: '法义归因',
    regex: /(?:เพราะ|ฉะนั้น|จึง)/,
  },
];

const PARABLE_RULES: Array<{
  id: string;
  keyword: string;
  title: string;
  ipa: string;
  meaning: string;
  regex: RegExp;
}> = [
  {
    id: 'parable_leaky_jar',
    keyword: 'ตุ่มรั่ว',
    title: '漏水之缸（ตุ่มรั่ว）',
    ipa: 'tùm rûa',
    meaning: '修修停停如漏缸盛水，日常保持觉知所缘方能蓄满定慧',
    regex: /ตุ่มรั่ว|น้ำไม่เต็ม/,
  },
  {
    id: 'parable_outsider',
    keyword: 'คนวงนอก',
    title: '局外旁观者（คนวงนอก）',
    ipa: 'kʰon woŋ nɔ̂ɔk',
    meaning: '抽离情绪与烦恼漩涡，以中立旁观视角照见身心实相',
    regex: /คนวงนอก|ผู้ดู|ผู้เห็น/,
  },
  {
    id: 'parable_steps',
    keyword: 'ขั้นเป็นตอน',
    title: '渐进阶梯（ขั้นเป็นตอน）',
    ipa: 'kʰân pen tɔɔn',
    meaning: '修行如爬梯：先修สมถะ/สติ，定起而后生ปัญญา',
    regex: /ขั้นเป็นตอน|ขั้นแรก|บันได/,
  },
  {
    id: 'parable_home',
    keyword: 'เครื่องอยู่',
    title: '心的栖息所（เครื่องอยู่ / วิหารธรรม）',
    ipa: 'kʰrɯ̂aŋ jùu',
    meaning: '予心一个温和固定的觉知所缘，方能看清心何時跑掉',
    regex: /เครื่องอยู่|วิหารธรรม|บ้าน/,
  },
  {
    id: 'parable_nature',
    keyword: 'เป็นธรรมดา',
    title: '照见平常（ความเป็นธรรมดา）',
    ipa: 'pen tʰam-má-daa',
    meaning: '不造作不强求，用平常心看透身心生灭本然面目',
    regex: /ความเป็นธรรมดา|ผิดธรรมดา|ไม่แทรกแซง/,
  },
];

const THAI_MONTH_MAP: Record<string, string> = {
  'มกราคม': '01', 'ม.ค.': '01',
  'กุมภาพันธ์': '02', 'ก.พ.': '02',
  'มีนาคม': '03', 'มี.ค.': '03',
  'เมษายน': '04', 'เม.ย.': '04',
  'พฤษภาคม': '05', 'พ.ค.': '05',
  'มิถุนายน': '06', 'มิ.ย.': '06',
  'กรกฎาคม': '07', 'ก.ค.': '07',
  'สิงหาคม': '08', 'ส.ค.': '08',
  'กันยายน': '09', 'ก.ย.': '09',
  'ตุลาคม': '10', 'ต.ค.': '10',
  'พฤศจิกายน': '11', 'พ.ย.': '11',
  'ธันวาคม': '12', 'ธ.ค.': '12',
};

export function decodeBasicEntities(str: string): string {
  return str
    .replace(/&#8211;|&ndash;/g, '–')
    .replace(/&#8212;|&mdash;/g, '—')
    .replace(/&#8216;|&#8217;/g, "'")
    .replace(/&#8220;|&#8221;|&quot;/g, '"')
    .replace(/&#038;|&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();
}

export function cleanWordPressHtmlToText(html: string): string {
  return decodeBasicEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<\/(p|div|h[1-6]|li|blockquote|br)\s*>/gi, '\n')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

export function splitThaiTextToSentences(cleanText: string): string[] {
  const lines = cleanText
    .split(/\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 8 && /[\u0E00-\u0E7F]/.test(s));

  const out: string[] = [];
  for (const line of lines) {
    // 若段落过长，按空格切分出 40-160 字符的自然句群
    if (line.length <= 165) {
      out.push(line);
      continue;
    }
    const parts = line.split(/\s+/);
    let buf = '';
    for (const part of parts) {
      if (!part) continue;
      if (buf && (buf.length + part.length + 1 > 135)) {
        if (/[\u0E00-\u0E7F]/.test(buf)) out.push(buf.trim());
        buf = part;
      } else {
        buf = buf ? `${buf} ${part}` : part;
      }
    }
    if (buf.trim() && /[\u0E00-\u0E7F]/.test(buf)) {
      out.push(buf.trim());
    }
  }
  return out;
}

function lookupIpaAndChinese(thaiWord: string): { ipa: string; chinese: string } {
  const lex = LEXICON_MAP.get(thaiWord);
  const dict = CHULA_IPA_DICTIONARY[thaiWord];
  let ipa = lex?.ipa || dict?.ipa;
  if (!ipa) {
    try {
      ipa = transliterateThaiSyllableToChulaIPA(thaiWord) || thaiWord;
    } catch {
      ipa = thaiWord;
    }
  }
  const chinese = lex?.chinese || dict?.cn || thaiWord;
  return { ipa, chinese };
}

function segmentWithCuratedTokens(sentence: string): string[] {
  const tokens: string[] = [];
  const segmenter =
    typeof Intl !== 'undefined' && (Intl as any).Segmenter
      ? new (Intl as any).Segmenter('th', { granularity: 'word' })
      : null;

  let i = 0;
  while (i < sentence.length) {
    let matchedMulti = '';
    for (const term of CURATED_MULTI_TERMS) {
      if (sentence.startsWith(term, i)) {
        matchedMulti = term;
        break;
      }
    }
    if (matchedMulti) {
      tokens.push(matchedMulti);
      i += matchedMulti.length;
      continue;
    }

    // 读取直到下一个可能命中的复合词前或空格切分
    let nextBreak = sentence.length;
    for (let j = i + 1; j < sentence.length; j++) {
      if (sentence[j] === ' ') {
        nextBreak = j;
        break;
      }
      if (CURATED_MULTI_TERMS.some((term) => sentence.startsWith(term, j))) {
        nextBreak = j;
        break;
      }
    }

    const chunk = sentence.slice(i, nextBreak).trim();
    if (chunk) {
      if (segmenter) {
        for (const seg of segmenter.segment(chunk)) {
          if (seg.isWordLike && /[\u0E00-\u0E7F]/.test(seg.segment)) {
            tokens.push(seg.segment);
          }
        }
      } else {
        tokens.push(chunk);
      }
    }
    i = nextBreak === i ? i + 1 : nextBreak;
    while (sentence[i] === ' ') i++;
  }
  return tokens;
}

function buildPatternSlots(thai: string): SentencePatternSlot[] {
  const tokens = segmentWithCuratedTokens(thai);
  const slots: SentencePatternSlot[] = [];
  for (const tok of tokens.slice(0, 18)) {
    const lex = LEXICON_MAP.get(tok);
    let role: SentencePatternSlot['role'] = 'phrase';
    if (lex) {
      if (lex.domain === 'logic_connector') role = 'logic';
      else if (lex.domain === 'sensory_listen' || lex.domain === 'sensory_see' || lex.domain === 'awareness_mind') role = 'sensory';
      else role = 'dhamma';
    }
    const prev = slots[slots.length - 1];
    if (prev && prev.role === 'phrase' && role === 'phrase') {
      prev.text = `${prev.text}${prev.text.length < 16 ? '' : ' '}${tok}`;
    } else {
      slots.push({ text: tok, role });
    }
  }
  return slots;
}

export function formatThaiDateLabel(isoDate: string): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate.slice(0, 10);
  const y = d.getFullYear();
  const m = d.getMonth() + 1;
  const day = d.getDate();
  return `${y}年${m}月${day}日`;
}

export function extractThaiBeDateFromContent(text: string): string | null {
  const m = text.match(
    /(\d{1,2})\s*(มกราคม|กุมภาพันธ์|มีนาคม|เมษายน|พฤษภาคม|มิถุนายน|กรกฎาคม|สิงหาคม|กันยายน|ตุลาคม|พฤศจิกายน|ธันวาคม)\s*(\d{4})/
  );
  if (!m) return null;
  const month = THAI_MONTH_MAP[m[2]];
  const be = parseInt(m[3], 10);
  if (!month || !be) return null;
  const greg = be > 2400 ? be - 543 : be;
  return `${greg}-${month}-${String(parseInt(m[1], 10)).padStart(2, '0')}`;
}

export function decomposeDhammaTranscripts(
  posts: RawWordPressTranscriptPost[],
  source: 'snapshot' | 'live' = 'snapshot'
): DecomposedCorpus {
  const articles: DhammaTranscriptArticle[] = [];
  const sentencesById: Record<string, DhammaTranscriptSentence> = {};
  const allSentences: DhammaTranscriptSentence[] = [];

  const wordStats = new Map<
    string,
    {
      entry: CuratedLexiconEntry;
      count: number;
      articleIds: Set<number>;
      sentenceIds: string[];
    }
  >();

  let totalTokens = 0;
  let logicTokens = 0;

  for (const post of posts) {
    const cleanText = cleanWordPressHtmlToText(post.contentHtml || '');
    const sentences = splitThaiTextToSentences(cleanText);
    const title = decodeBasicEntities(post.title || '法谈实录');
    const dateStr = (post.date || '').slice(0, 10);
    const article: DhammaTranscriptArticle = {
      id: post.id,
      date: dateStr,
      thaiDateLabel: formatThaiDateLabel(dateStr),
      title,
      url: post.link,
      tags: (post.tags || []).map((t) => decodeBasicEntities(t)),
      excerpt: sentences.slice(0, 2).join(' '),
      sentences,
      wordCount: cleanText.length,
    };
    articles.push(article);

    sentences.forEach((sentenceText, sIdx) => {
      const sentenceId = `s_${post.id}_${sIdx}`;
      const sentenceObj: DhammaTranscriptSentence = {
        id: sentenceId,
        articleId: post.id,
        articleTitle: title,
        articleDate: dateStr,
        thai: sentenceText,
      };
      sentencesById[sentenceId] = sentenceObj;
      allSentences.push(sentenceObj);

      const tokens = segmentWithCuratedTokens(sentenceText);
      totalTokens += tokens.length;

      for (const tok of tokens) {
        const entry = LEXICON_MAP.get(tok);
        if (!entry) continue;
        if (entry.domain === 'logic_connector') logicTokens += 1;

        let bucket = wordStats.get(tok);
        if (!bucket) {
          bucket = { entry, count: 0, articleIds: new Set<number>(), sentenceIds: [] };
          wordStats.set(tok, bucket);
        }
        bucket.count += 1;
        bucket.articleIds.add(post.id);
        if (bucket.sentenceIds.length < 5 && !bucket.sentenceIds.includes(sentenceId)) {
          bucket.sentenceIds.push(sentenceId);
        }
      }
    });
  }

  // 构建 Words 列表
  const words: DecomposedWordNode[] = [...wordStats.entries()]
    .map(([thai, stat]) => {
      const { ipa, chinese } = lookupIpaAndChinese(thai);
      return {
        id: `w_${thai}`,
        thai,
        ipa,
        chinese,
        domain: stat.entry.domain,
        domainLabel: DOMAIN_META[stat.entry.domain].label,
        count: stat.count,
        articleCount: stat.articleIds.size,
        clusterIds: [] as string[],
        sampleSentenceIds: stat.sentenceIds,
      };
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 56);

  const wordIdSet = new Set(words.map((w) => w.id));

  // 构建 Clusters（高频语义词群 + 原站高频 Tag）
  const clusterMap = new Map<string, SemanticClusterNode>();
  for (const seed of CLUSTER_SEEDS) {
    const matchedIds: string[] = [];
    for (const s of allSentences) {
      if (s.thai.includes(seed.thai)) matchedIds.push(s.id);
    }
    if (matchedIds.length === 0) continue;
    const constituentIds = words
      .filter((w) => seed.thai.includes(w.thai) || w.thai.includes(seed.thai))
      .map((w) => w.id);

    const cid = `c_${seed.thai}`;
    clusterMap.set(seed.thai, {
      id: cid,
      thai: seed.thai,
      ipa: seed.ipa,
      chinese: seed.chinese,
      count: matchedIds.length,
      source: 'collocation',
      wordIds: constituentIds.slice(0, 5),
      patternIds: [],
      sampleSentenceIds: matchedIds.slice(0, 4),
    });
  }

  // 合并官网文章真实高频标签
  const tagCounts = new Map<string, { count: number; articleIds: number[] }>();
  for (const art of articles) {
    for (const tag of art.tags) {
      if (!/[\u0E00-\u0E7F]/.test(tag) || tag.length > 26) continue;
      const cur = tagCounts.get(tag) || { count: 0, articleIds: [] };
      cur.count += 1;
      cur.articleIds.push(art.id);
      tagCounts.set(tag, cur);
    }
  }
  for (const [tag, info] of [...tagCounts.entries()].sort((a, b) => b[1].count - a[1].count).slice(0, 14)) {
    if (clusterMap.has(tag)) continue;
    const { ipa, chinese } = lookupIpaAndChinese(tag);
    const sampleIds = allSentences
      .filter((s) => s.thai.includes(tag) || info.articleIds.includes(s.articleId))
      .slice(0, 3)
      .map((s) => s.id);
    const constituentIds = words
      .filter((w) => tag.includes(w.thai) || w.thai.includes(tag))
      .map((w) => w.id);
    clusterMap.set(tag, {
      id: `c_tag_${tag}`,
      thai: tag,
      ipa,
      chinese: chinese === tag ? `官网法义标签 · ${info.count} 篇` : chinese,
      count: info.count,
      source: 'tag',
      wordIds: constituentIds.slice(0, 5),
      patternIds: [],
      sampleSentenceIds: sampleIds,
    });
  }

  const clusters = [...clusterMap.values()].sort((a, b) => b.count - a.count).slice(0, 18);

  // 回填词群与单词的双向连接
  for (const c of clusters) {
    for (const wid of c.wordIds) {
      const w = words.find((item) => item.id === wid);
      if (w && !w.clusterIds.includes(c.id)) {
        w.clusterIds.push(c.id);
      }
    }
  }

  // 构建 Patterns（常用语句形态与讲法习惯）
  const patterns: SentencePatternNode[] = PATTERN_RULES.map((rule) => {
    const matchedSentences = allSentences.filter((s) => s.thai.length >= 20 && s.thai.length <= 155 && rule.regex.test(s.thai));
    const matches: SentencePatternMatch[] = matchedSentences.slice(0, 5).map((s) => ({
      sentenceId: s.id,
      articleId: s.articleId,
      articleTitle: s.articleTitle,
      thai: s.thai,
      slots: buildPatternSlots(s.thai),
    }));

    const linkedWords = words
      .filter((w) => matchedSentences.slice(0, 20).some((s) => s.thai.includes(w.thai)))
      .slice(0, 6)
      .map((w) => w.id)
      .filter((id) => wordIdSet.has(id));

    for (const c of clusters) {
      if (matchedSentences.slice(0, 20).some((s) => s.thai.includes(c.thai)) && !c.patternIds.includes(rule.id)) {
        c.patternIds.push(rule.id);
      }
    }

    return {
      id: rule.id,
      name: rule.name,
      formula: rule.formula,
      chineseSummary: rule.chineseSummary,
      habitTag: rule.habitTag,
      count: matchedSentences.length,
      wordIds: linkedWords,
      matches,
    };
  });

  // 构建 Parables（篇章典故与核心比喻）
  const parables: ParableNode[] = PARABLE_RULES.map((rule) => {
    const matched = allSentences.filter((s) => rule.regex.test(s.thai));
    const articleTitles = [...new Set(matched.map((s) => s.articleTitle))].slice(0, 4);
    return {
      id: rule.id,
      keyword: rule.keyword,
      title: rule.title,
      ipa: rule.ipa,
      meaning: rule.meaning,
      count: matched.length,
      articleTitles,
      sampleSentenceIds: matched.slice(0, 3).map((s) => s.id),
    };
  }).filter((p) => p.count > 0);

  return {
    fetchedAt: new Date().toISOString(),
    source,
    articleCount: articles.length,
    sentenceCount: allSentences.length,
    totalTokens,
    logicRatioPercent: totalTokens > 0 ? Number(((logicTokens / totalTokens) * 100).toFixed(1)) : 0,
    articles,
    sentencesById,
    words,
    clusters,
    patterns,
    parables,
  };
}
