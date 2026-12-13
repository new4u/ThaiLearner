import fs from 'fs';
import path from 'path';
import { offlineTokenizeThaiText } from '../src/utils/lrFormatParser';
import { SubtitleLine } from '../src/types';

interface RawSub {
  id: number;
  timeStart: string;
  timeEnd: string;
  secondsStart: number;
  secondsEnd: number;
  thai: string;
  romanization: string;
  chinese: string;
  dhammaNote?: string;
}

const rawDataPath = path.resolve("scripts", 'ajahn_kay_subtitles.json');
const rawList: RawSub[] = JSON.parse(fs.readFileSync(rawDataPath, 'utf-8'));

console.log(`Processing ${rawList.length} subtitle items with offlineTokenizeThaiText...`);

const processedSubs: SubtitleLine[] = rawList.map((item) => {
  const words = offlineTokenizeThaiText(item.thai);
  // Calculate Chula romanization from tokens if available
  const tokenRomanization = words.map(w => w.romanization).filter(Boolean).join(' ');
  const romanization = tokenRomanization || item.romanization;

  const res: SubtitleLine = {
    id: item.id,
    timeStart: item.timeStart,
    timeEnd: item.timeEnd,
    secondsStart: item.secondsStart,
    secondsEnd: item.secondsEnd,
    thai: item.thai,
    romanization: romanization,
    chinese: item.chinese,
    dhammaNote: item.dhammaNote,
    words: words
  };
  return res;
});

const keyTerms = [
  {
    thai: "มีสติ",
    romanization: "mii-sà-dtì",
    chinese: "有觉性 / 保持觉知",
    explanation: "意识到当下身心身语意的实相状态，不迎不拒、非刻意紧盯或机械标记，是照见名色实相的先决前提",
    shortcutKey: "S"
  },
  {
    thai: "จิตตั้งมั่น",
    romanization: "cìt-tâng-mân",
    chinese: "心安住（知者/观者）",
    explanation: "具足正定（Sammā-samādhi）的心，独立挺拔成为知者与观者（ผู้รู้ ผู้ดู），不随境转亦不与所缘粘连",
    shortcutKey: "M"
  },
  {
    thai: "รูปธรรม นามธรรม",
    romanization: "rûup-pá-tʰam naam-má-tʰam",
    chinese: "名色（色法与名法）",
    explanation: "身（色法）与心（名法）之总合，即五蕴世间，是毗钵舍那内观如实照见的实相所缘",
    shortcutKey: "R"
  },
  {
    thai: "นามรูปปริจเฉทญาณ",
    romanization: "naam-má-rûup-bpà-rí-cʰèet-tʰá-yaan",
    chinese: "名色分别智",
    explanation: "第一阶观智：心挺拔成为知者，照见身体在外如物、心在内如知，身心各自独立，破除单一主宰的我执错觉",
    shortcutKey: "N"
  },
  {
    thai: "ไตรลักษณ์",
    romanization: "dtrai-lák",
    chinese: "三法印（无常·苦·无我）",
    explanation: "有为身心名色之究竟实相：非恒常（Anicca）、受逼迫无法维持（Dukkha）、非我非我所无从掌控（Anattā）",
    shortcutKey: "T"
  },
  {
    thai: "อริยสัจ ๔",
    romanization: "à-rí-já-sàt sìi",
    chinese: "四圣谛（苦·集·灭·道）",
    explanation: "知苦（身心名色）、断集（渴爱）、证灭（涅槃）、修道（八正道/止观）；唯有彻知身心皆苦，方能彻底熄灭贪爱证入无上解脱",
    shortcutKey: "A"
  }
];

const tsContent = `// Wat Suan Santidham / Dhamma.com 官方精品课件动画导读原版
// 开示原著：隆波帕默尊者 (Luangpor Pramote Pamojjo / พระธรรมเทศนาหลวงพ่อปราโมทย์ ปาโมชฺโช)
// 原声配音朗读：阿姜给尊者 (Ajahn Krit Nimmalo / พระอาจารย์กฤช นิมฺมโล / 阿姜奎)
// 动画监制：Assoc. Prof. Dr. Surapol Saipanich (รศ.ดร.สุรพล สายพานิช)
// 775 句官方完整双语精校 · 含朱拉隆功标准五调音标、核心法词拆解与重点法义批注
import { SubtitleLine } from '../types';

export const AJAHN_KAY_ROADMAP_TALK_TITLE = 'แนวทางการปฏิบัติธรรมในพระพุทธศาสนา ประมวลธรรมจากพระธรรมเทศนาหลวงพ่อปราโมทย์ ปาโมชฺโช (เสียงพากย์: พระอาจารย์กฤช นิมฺมโล)';

export const AJAHN_KAY_ROADMAP_TALK_ZH_TITLE = '佛教的实修线路图（阿姜给尊者原声配音 · 隆波帕默尊者实修全景动画导读）';

export const AJAHN_KAY_ROADMAP_KEY_TERMS = ${JSON.stringify(keyTerms, null, 2)};

export const AJAHN_KAY_ROADMAP_SUBTITLES: SubtitleLine[] = ${JSON.stringify(processedSubs, null, 2)};
`;

const targetFile = path.resolve("scripts", '../src/data/ajahnKayPracticeRoadmap.ts');
fs.writeFileSync(targetFile, tsContent, 'utf-8');
console.log(`Successfully written ${targetFile} with ${processedSubs.length} subtitles!`);
