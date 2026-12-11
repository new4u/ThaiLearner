// 南传早晚课(巴利文) + 五思法 + 隆波·慈悲喜舍（台湾四念处学会 · YouTube: VkSSG7ZUxV0）
// 全篇 77 句逐词卡拉 OK 精校版：完整校验巴利语原文、朱拉隆功标准 Adapted IPA 五声调音标、巴利词根格位拆解与精确句内词块时间戳

import { SubtitleLine, WordToken } from '../types';

export const PALI_MORNING_CHANTING_TITLE =
  'Namo Tassa · Tiratanavandanā · Buddhaguṇa · Abhiṇhapaccavekkhaṇa · Brahmavihāra（ทำวัตรเช้า · ปัจจเวกขณปาฐะ · แผ่เมตตา）';

export const PALI_MORNING_CHANTING_ZH_TITLE =
  '南传早晚课（巴利原文）+ 五思法 + 隆波·慈悲喜舍';

export const PALI_MORNING_CHANTING_KEY_TERMS = [
  {
    thai: 'อะระหัง',
    romanization: 'ʔàʔ-ráʔ-hǎŋ',
    chinese: '应供（阿罗汉）',
    explanation: '巴利语 Arahaṃ：已彻底破除烦恼贼、远离一切秘密恶行、堪受人天供养的佛陀十号之首',
    shortcutKey: 'A',
  },
  {
    thai: 'สัมมาสัมพุทโธ',
    romanization: 'sǎm-maa sǎm-pʰút-tʰoo',
    chinese: '正等正觉者',
    explanation: '巴利语 Sammāsambuddho：无师自悟、如实且圆满地觉悟四圣谛与一切法的究竟觉者',
    shortcutKey: 'S',
  },
  {
    thai: 'สะระณัง',
    romanization: 'sàʔ-ráʔ-naŋ',
    chinese: '皈依处 / 庇护所',
    explanation: '巴利语 Saraṇaṃ（√sar 护念）：能救护众生脱离恐惧与轮回苦海的真实安全归宿',
    shortcutKey: 'R',
  },
  {
    thai: 'วิชชาจะระณะสัมปันโน',
    romanization: 'wít-cʰaa càʔ-ráʔ-náʔ sǎm-pan-noo',
    chinese: '明行足',
    explanation: '巴利语 Vijjācaraṇasampanno：圆满具足三明八智之“明”与十五德行之“行”',
    shortcutKey: 'W',
  },
  {
    thai: 'กัมมัสสะโกมหิ',
    romanization: 'kam-mát-sàʔ-koo-mìʔ',
    chinese: '以业为己有者',
    explanation: '巴利语 Kammassakomhi（kamma + saka + amhi）：五思法核心，唯有自己造作的善恶业真正属于自己',
    shortcutKey: 'K',
  },
  {
    thai: 'อัพยาปัชฌา',
    romanization: 'ʔàp-pʰáʔ-jaa-pàt-cʰaa',
    chinese: '无瞋害 / 无恼害',
    explanation: '巴利语 Abyāpajjhā（复数）：慈心四愿之一，愿一切众生心中皆无瞋恨、亦不受他人伤害',
    shortcutKey: 'M',
  },
];

interface PaliDictEntry {
  ipa: string;
  cn: string;
  isCore?: boolean;
  root?: string;
  tip?: string;
}

const PALI_WORD_DICT: Record<string, PaliDictEntry> = {
  // === 礼敬三宝偈 & 敬礼世尊偈 & 三皈依 ===
  'อะระหัง': {
    ipa: 'ʔàʔ-ráʔ-hǎŋ',
    cn: '应供（断尽烦恼之圣者）',
    isCore: true,
    root: '巴利语 Arahaṃ（主格单数）：√arh（配受、值得），亦释为 ari（烦恼贼）+ √han（破除）',
    tip: '泰音诵念清亮分明：a-ra-hang（尾音鼻化 -ng 拖长）',
  },
  'สัมมาสัมพุทโธ': {
    ipa: 'sǎm-maa sǎm-pʰút-tʰoo',
    cn: '正等正觉者',
    isCore: true,
    root: '巴利语 Sammāsambuddho（主格单数）：sammā（完全正实）+ saṃ（自亲无师）+ buddho（√budh 觉者）',
    tip: 'ธ 在巴利借词中读作送气清音 /tʰ/（tho），非泰语 /t/ 浊化',
  },
  'ภะคะวา': {
    ipa: 'pʰáʔ-kʰáʔ-waa',
    cn: '世尊（具六德祥瑞者）',
    isCore: true,
    root: '巴利语 Bhagavā（主格单数）：bhaga（自在、法、名闻、吉祥、欲、精进六德）+ -vant（具足者）',
  },
  'พุทธัง': {
    ipa: 'pʰút-tʰaŋ',
    cn: '向佛陀（宾语）',
    isCore: true,
    root: '巴利语 Buddhaṃ（阳性业格/宾格单数 -aṃ）：作礼拜/皈依动作的所对之境「向佛陀」',
  },
  'ภะคะวันตัง': {
    ipa: 'pʰáʔ-kʰáʔ-wan-taŋ',
    cn: '向那位世尊（宾语）',
    isCore: true,
    root: '巴利语 Bhagavantaṃ（bhagavant 的业格单数 -antaṃ）：与 buddhaṃ 同格，意为「向世尊」',
  },
  'อะภิวาเทมิ': {
    ipa: 'ʔàʔ-pʰíʔ-waa-tʰee-míʔ',
    cn: '我恭敬礼拜',
    isCore: true,
    root: '巴利语 Abhivādemi（现在时第一人称单数 -mi）：abhi（极敬）+ √vad（礼赞使役态）；「我至诚顶礼」',
  },
  'สวากขาโต': {
    ipa: 'sàʔ-wàak-kʰǎa-too',
    cn: '被善巧宣说之',
    isCore: true,
    root: '巴利语 Svākkhāto（过去分词主格）：su（善/妙）+ ākkhāta（√khyā 宣说）；初善、中善、后善，义味具足',
  },
  'ภะคะวะตา': {
    ipa: 'pʰáʔ-kʰáʔ-wáʔ-taa',
    cn: '由世尊（具格）',
    isCore: true,
    root: '巴利语 Bhagavatā（bhagavant 的具格单数 -atā）：表示「由世尊所……（宣说）」',
  },
  'ธัมโม': {
    ipa: 'tʰam-moo',
    cn: '正法（主格）',
    isCore: true,
    root: '巴利语 Dhammo（主格单数 -o）：词根 √dhar（任持）；能任持修行者不堕苦趣之真理与教法',
  },
  'ธัมมัง': {
    ipa: 'tʰam-maŋ',
    cn: '向正法（宾语）',
    isCore: true,
    root: '巴利语 Dhammaṃ（业格单数 -aṃ）：作礼敬或皈依动词之受词「向正法」',
  },
  'นะมัสสามิ': {
    ipa: 'náʔ-mát-sǎa-míʔ',
    cn: '我俯首顶礼',
    isCore: true,
    root: '巴利语 Namassāmi（名动词 namassati 第一人称单数）：词根 √nam（弯腰、俯首礼敬）',
  },
  'สุปะฏิปันโน': {
    ipa: 'sùʔ-pàʔ-tìʔ-pan-noo',
    cn: '善行正道者',
    isCore: true,
    root: '巴利语 Supaṭipanno（过去分词主格）：su（善妙）+ paṭipanna（paṭi 朝向 + √pad 行进）；沿着八正道稳健善行',
  },
  'ภะคะวะโต': {
    ipa: 'pʰáʔ-kʰáʔ-wáʔ-too',
    cn: '世尊之（属/与格）',
    isCore: true,
    root: '巴利语 Bhagavato（属格/与格单数 -ato）：随句意作「属于世尊的」或「向世尊」',
  },
  'สาวะกะสังโฆ': {
    ipa: 'sǎa-wáʔ-kàʔ-sǎŋ-kʰoo',
    cn: '声闻弟子僧伽',
    isCore: true,
    root: '巴利语 Sāvakasaṅgho：sāvaka（√śru 听闻者，亲闻佛法修证者）+ saṅgha（和合众僧团）',
  },
  'สังฆัง': {
    ipa: 'sǎŋ-kʰaŋ',
    cn: '向僧伽（宾语）',
    isCore: true,
    root: '巴利语 Saṅghaṃ（业格单数 -aṃ）：作礼拜或皈依动词之受词「向僧伽」',
  },
  'นะมามิ': {
    ipa: 'náʔ-maa-míʔ',
    cn: '我恭敬礼拜',
    isCore: true,
    root: '巴利语 Namāmi（现在时第一人称单数 -mi）：词根 √nam（弯曲致敬、归命）',
  },
  'นะโม': {
    ipa: 'náʔ-moo',
    cn: '归命礼敬（南无）',
    isCore: true,
    root: '巴利语 Namo（中性名词 namas 借格敬礼语）：意为极度谦卑地俯首礼敬',
  },
  'ตัสสะ': {
    ipa: 'tàt-sàʔ',
    cn: '向那位（与格）',
    isCore: false,
    root: '巴利语 Tassa（指示代词 ta 与格/属格单数）：指代「那位（世尊）」',
  },
  'อะระหะโต': {
    ipa: 'ʔàʔ-ráʔ-hàʔ-too',
    cn: '向应供圣者（与格）',
    isCore: true,
    root: '巴利语 Arahato（arahant 的与格/属格单数）：配合 namo 意为「向那位应供阿罗汉」',
  },
  'สัมมาสัมพุทธัสสะ': {
    ipa: 'sǎm-maa sǎm-pʰút-tʰát-sàʔ',
    cn: '向正等正觉者（与格）',
    isCore: true,
    root: '巴利语 Sammāsambuddhassa（与格/属格单数 -assa）：意为「向那位圆满正等觉者」',
  },
  'สะระณัง': {
    ipa: 'sàʔ-ráʔ-naŋ',
    cn: '皈依处 / 真实庇护',
    isCore: true,
    root: '巴利语 Saraṇaṃ（业格单数）：词根 √sar（护念、拯救）；能破除恐惧与轮回苦的稳妥归宿',
  },
  'คัจฉามิ': {
    ipa: 'kʰát-cʰǎa-míʔ',
    cn: '我往归投（前往）',
    isCore: true,
    root: '巴利语 Gacchāmi（√gam 去，现在时第一人称单数）：与 saraṇaṃ 连用指身心投靠、以此为归宿',
  },
  'ทุติยัมปิ': {
    ipa: 'tʰúʔ-tìʔ-jam-pìʔ',
    cn: '第二次也（如是）',
    isCore: false,
    root: '巴利语 Dutiyampi = dutiyaṃ（第二）+ api（也/亦）',
  },
  'ตะติยัมปิ': {
    ipa: 'tàʔ-tìʔ-jam-pìʔ',
    cn: '第三次也（如是）',
    isCore: false,
    root: '巴利语 Tatiyampi = tatiyaṃ（第三）+ api（也/亦）',
  },

  // === 佛法僧随念 Itipiso ===
  'อิติปิ': {
    ipa: 'ʔìʔ-tìʔ-pìʔ',
    cn: '因是缘故 / 如是亦然',
    isCore: false,
    root: '巴利语 Itipi = iti（由于此原因/如是）+ api（亦）；总领下文佛陀九种功德',
  },
  'โส': {
    ipa: 'sǒo',
    cn: '彼（那位世尊）',
    isCore: false,
    root: '巴利语 So（指示代词 ta 阳性主格单数）：指代「那位」',
  },
  'วิชชาจะระณะสัมปันโน': {
    ipa: 'wít-cʰaa càʔ-ráʔ-náʔ sǎm-pan-noo',
    cn: '明行足（智慧与德行圆满）',
    isCore: true,
    root: '巴利语 Vijjācaraṇasampanno：vijjā（三明八智）+ caraṇa（十五德行）+ sampanna（具足）；佛第三德',
  },
  'สุคะโต': {
    ipa: 'sùʔ-kʰáʔ-too',
    cn: '善逝（善往涅槃者）',
    isCore: true,
    root: '巴利语 Sugato：su（善妙）+ gata（√gam 行往）；善步圣道、善至涅槃、善说谛语；佛第四德',
  },
  'โลกะวิทู': {
    ipa: 'loo-kàʔ-wíʔ-tʰuu',
    cn: '世间解（彻知诸世间者）',
    isCore: true,
    root: '巴利语 Lokavidū：loka（众生/器/行三世间）+ vidū（√vid 彻知者）；佛第五德',
  },
  'อะนุตตะโร': {
    ipa: 'ʔàʔ-nút-tàʔ-roo',
    cn: '无上士（无可超越）',
    isCore: true,
    root: '巴利语 Anuttaro：an-（无）+ uttara（更上）；戒定慧解脱皆至极无上；佛第六德',
  },
  'ปุริสะทัมมะ': {
    ipa: 'pùʔ-ríʔ-sàʔ-tʰam-máʔ',
    cn: '可调御之士（复合词前部）',
    isCore: true,
    root: '巴利语 Purisadamma-：purisa（士夫/众生）+ damma（√dam 应受调伏者）；与下词 sārathi 连为「调御丈夫」',
  },
  'สาระถิ': {
    ipa: 'sǎa-ráʔ-tʰìʔ',
    cn: '调御师 / 驾驭导师',
    isCore: true,
    root: '巴利语 Sārathi（主格）：御者；善巧调伏刚强难化众生之大御师；佛第七德',
  },
  'สัตถา': {
    ipa: 'sàt-tʰǎa',
    cn: '导师 / 师尊',
    isCore: true,
    root: '巴利语 Satthā（satthu 主格单数，√śās 教诫）：指引众生渡越生死险道之师；佛第八德',
  },
  'เทวะ': {
    ipa: 'tʰee-wáʔ',
    cn: '诸天（天人复合词前部）',
    isCore: true,
    root: '巴利语 Deva-：诸天神众；接下词 manussānaṃ 合为 devamanussānaṃ（天及人众）',
  },
  'มะนุสสานัง': {
    ipa: 'máʔ-nút-sǎa-naŋ',
    cn: '（天与）人类的（属格）',
    isCore: false,
    root: '巴利语 Manussānaṃ（manussa 属格复数 -ānaṃ）：与前 deva 合意「天与众生之（导师）」',
  },
  'พุทโธ': {
    ipa: 'pʰút-tʰoo',
    cn: '佛陀（自觉觉他者）',
    isCore: true,
    root: '巴利语 Buddho（主格单数）：既亲证四圣谛，亦令无数有情觉醒；佛第九德',
  },
  'ภะคะวาติ': {
    ipa: 'pʰáʔ-kʰáʔ-waa-tìʔ',
    cn: '世尊（如是赞叹）',
    isCore: true,
    root: '巴利语 Bhagavāti = bhagavā（世尊）+ iti（引用/结语助词「如是」）',
  },
  'สันทิฏฐิโก': {
    ipa: 'sǎn-tʰít-tʰìʔ-koo',
    cn: '当下自见实证的',
    isCore: true,
    root: '巴利语 Sandiṭṭhiko：saṃ（亲自）+ diṭṭha（√dṛś 亲见）+ -ika；不假盲信，当下能见；法第二德',
  },
  'อะกาลิโก': {
    ipa: 'ʔàʔ-kaa-líʔ-koo',
    cn: '超越时间 / 即时见效的',
    isCore: true,
    root: '巴利语 Akāliko：a-（不待）+ kāla（时间）+ -ika；圣道生起即断烦恼，不待来世；法第三德',
  },
  'เอหิปัสสิโก': {
    ipa: 'ʔee-hìʔ-pàt-sìʔ-koo',
    cn: '邀人来亲身检验的',
    isCore: true,
    root: '巴利语 Ehipassiko：ehi（你来！）+ passa（你看！）+ -ika；光明磊落经得起验证；法第四德',
  },
  'โอปะนะยิโก': {
    ipa: 'ʔoo-pàʔ-náʔ-jíʔ-koo',
    cn: '引向自心趋证涅槃的',
    isCore: true,
    root: '巴利语 Opanayiko：upa + √nī（引导趋入）+ -ika；应引归内心实修、导向解脱；法第五德',
  },
  'ปัจจัตตัง': {
    ipa: 'pàt-càt-taŋ',
    cn: '各自亲身内证地',
    isCore: true,
    root: '巴利语 Paccattaṃ（副词）：paṭi（各自）+ atta（自身）；冷暖唯各自内心亲知',
  },
  'เวทิตัพโพ': {
    ipa: 'wee-tʰíʔ-tàp-pʰoo',
    cn: '应当被如实证知',
    isCore: true,
    root: '巴利语 Veditabbo（√vid 领悟，义务分词）：「应当被彻知」',
  },
  'วิญญู': {
    ipa: 'win-juu',
    cn: '有智者（接下词 หีติ）',
    isCore: true,
    root: '巴利语 Viññū-（vi + √jñā 明辨实相之智者）；与下词 hīti 连为 viññūhīti「诸智者所亲证」',
  },
  'หีติ': {
    ipa: 'hǐi-tìʔ',
    cn: '（由智者）们所……如是',
    isCore: false,
    root: '巴利语 -hīti = -hi（具格复数「由…们」）+ iti（结语「如是」）；法第六德结句',
  },
  'อุชุปะฏิปันโน': {
    ipa: 'ʔùʔ-cʰúʔ-pàʔ-tìʔ-pan-noo',
    cn: '正直行道者',
    isCore: true,
    root: '巴利语 Ujupaṭipanno：uju（笔直不曲，离苦乐二边）+ paṭipanna（行进）；僧第二德',
  },
  'ญายะปะฏิปันโน': {
    ipa: 'jaa-jáʔ-pàʔ-tìʔ-pan-noo',
    cn: '如理循圣道行者',
    isCore: true,
    root: '巴利语 Ñāyapaṭipanno：ñāya（正理/趣向涅槃之八正道）+ paṭipanna；僧第三德',
  },
  'สามีจิปะฏิปันโน': {
    ipa: 'sǎa-mii-cìʔ-pàʔ-tìʔ-pan-noo',
    cn: '威仪妥当顺法行道者',
    isCore: true,
    root: '巴利语 Sāmīcipaṭipanno：sāmīci（妥当如法、应受礼敬之行仪）+ paṭipanna；僧第四德',
  },
  'ยะทิทัง': {
    ipa: 'jáʔ-tʰíʔ-tʰaŋ',
    cn: '即此所指者（也就是）',
    isCore: false,
    root: '巴利语 Yadidaṃ = yaṃ（凡是）+ idaṃ（此）；引导下文细述四双八辈圣众',
  },
  'จัตตาริ': {
    ipa: 'càt-taa-rìʔ',
    cn: '四（中性复数）',
    isCore: false,
    root: '巴利语 Cattāri（数词 4，中性复数）：指初道果至四道果共「四双」',
  },
  'ปุริสะยุคานิ': {
    ipa: 'pùʔ-ríʔ-sàʔ-júʔ-kʰaa-níʔ',
    cn: '双士夫（四双道果圣人）',
    isCore: true,
    root: '巴利语 Purisayugāni：purisa（士夫）+ yuga（一双/一对）；四双即四向四果配对',
  },
  'อัฏฐะ': {
    ipa: 'ʔàt-tʰàʔ',
    cn: '八',
    isCore: false,
    root: '巴利语 Aṭṭha（数词 8）：分别指须陀洹向/果、斯陀含向/果、阿那含向/果、阿罗汉向/果',
  },
  'ปุริสะปุคคะลา': {
    ipa: 'pùʔ-ríʔ-sàʔ-pùk-kʰáʔ-laa',
    cn: '辈圣者补特伽罗（八辈）',
    isCore: true,
    root: '巴利语 Purisapuggalā：purisa（士夫）+ puggala（补特伽罗/个体）；八位不同阶位的圣贤',
    tip: '此处易被语音识别误作 ปุริสะทัมมะ，规范诵本为 ปุริสะปุคคะลา（八辈圣贤）',
  },
  'เอสะ': {
    ipa: 'ʔee-sàʔ',
    cn: '此乃 / 这位即是',
    isCore: false,
    root: '巴利语 Esa（指示代词 eta 阳性主格单数）：指代前文所赞的四双八辈声闻僧',
  },
  'อาหุเนยโย': {
    ipa: 'ʔaa-hùʔ-nəəj-joo',
    cn: '应受远道携物供养者',
    isCore: true,
    root: '巴利语 Āhuneyyo：āhuṇa（远方携来敬奉圣贤之供物）+ -eyya；僧第五德',
  },
  'ปาหุเนยโย': {
    ipa: 'paa-hùʔ-nəəj-joo',
    cn: '应受款待贵宾般供养者',
    isCore: true,
    root: '巴利语 Pāhuneyyo：pāhuṇa（款待最尊贵客人的饮食供物）+ -eyya；僧第六德',
  },
  'ทักขิเณยโย': {
    ipa: 'tʰák-kʰìʔ-neej-joo',
    cn: '应受信施得大果报者',
    isCore: true,
    root: '巴利语 Dakkhiṇeyyo：dakkhiṇā（笃信来世果报所作之清净施舍）+ -eyya；僧第七德',
  },
  'อัญชะลี': {
    ipa: 'ʔan-cʰáʔ-lii',
    cn: '合掌礼敬（接下词）',
    isCore: true,
    root: '巴利语 Añjalī-：举双手合十于额际胸前致敬；与下词 karaṇīyo 合为「应受合掌礼敬者」',
  },
  'กะระณีโย': {
    ipa: 'kàʔ-ráʔ-nii-joo',
    cn: '应当被行（合掌礼敬者）',
    isCore: true,
    root: '巴利语 Karaṇīyo（√kar 行的义务分词）：合前 añjalī 成僧第八德 añjalikaraṇīyo',
  },
  'อะนุตตะรัง': {
    ipa: 'ʔàʔ-nút-tàʔ-raŋ',
    cn: '无上的（中性主格）',
    isCore: true,
    root: '巴利语 Anuttaraṃ（an- 无 + uttara 更上）：修饰下文福田，无可伦比',
  },
  'ปุญญักเขตตัง': {
    ipa: 'pun-ják-kʰèet-taŋ',
    cn: '福田（生长功德良田）',
    isCore: true,
    root: '巴利语 Puññakkhettaṃ：puñña（福德）+ khetta（沃土良田）；僧第九德「世间无上福田」',
  },
  'โลกัสสาติ': {
    ipa: 'loo-kàt-sǎa-tìʔ',
    cn: '世间的，如是云',
    isCore: true,
    root: '巴利语 Lokassāti = lokassa（loka 世间属格「世间的」）+ iti（结语「如是」）',
  },

  // === 五思法 Abhiṇhapaccavekkhaṇapāṭha ===
  'ชะราธัมโมมหิ': {
    ipa: 'cʰáʔ-raa tʰam-moo-mìʔ',
    cn: '我是以衰老为自性者',
    isCore: true,
    root: '巴利语 Jarādhammomhi：jarā（老）+ dhamma（自然法则/自性）+ amhi（√as 我是）',
  },
  'ชะรัง': {
    ipa: 'cʰáʔ-raŋ',
    cn: '衰老（宾语）',
    isCore: true,
    root: '巴利语 Jaraṃ（jarā 的业格单数）：衰老现象',
  },
  'อะนะตีโต': {
    ipa: 'ʔàʔ-náʔ-tii-too',
    cn: '无法超越 / 不能免除的',
    isCore: true,
    root: '巴利语 Anatīto：an-（不/未）+ atīta（ati + √i 越过）；注定无法逃脱或越过',
  },
  'พะยาธิธัมโมมหิ': {
    ipa: 'pʰáʔ-jaa-tʰíʔ tʰam-moo-mìʔ',
    cn: '我是以病痛为自性者',
    isCore: true,
    root: '巴利语 Byādhidhammomhi：byādhi（病苦）+ dhamma（法则自性）+ amhi（我是）',
  },
  'พะยาธิง': {
    ipa: 'pʰáʔ-jaa-tʰiŋ',
    cn: '病痛（宾语）',
    isCore: true,
    root: '巴利语 Byādhiṃ（byādhi 的业格单数）：疾病苦患',
  },
  'มะระณะธัมโมมหิ': {
    ipa: 'máʔ-ráʔ-náʔ tʰam-moo-mìʔ',
    cn: '我是以死亡为自性者',
    isCore: true,
    root: '巴利语 Maraṇadhammomhi：maraṇa（死亡，√mar）+ dhamma（法则自性）+ amhi（我是）',
  },
  'มะระณัง': {
    ipa: 'máʔ-ráʔ-naŋ',
    cn: '死亡（宾语）',
    isCore: true,
    root: '巴利语 Maraṇaṃ（中性业格单数）：死亡实相',
  },
  'สัพเพหิ': {
    ipa: 'sàp-pʰee-hìʔ',
    cn: '与一切（离格复数）',
    isCore: false,
    root: '巴利语 Sabbehi（sabba 离格/具格复数）：「与全部所有的……」',
  },
  'เม': {
    ipa: 'mee',
    cn: '我的（属格）',
    isCore: false,
    root: '巴利语 Me（ahaṃ 的附着属格代词）：意为「我的」',
  },
  'ปิเยหิ': {
    ipa: 'pìʔ-jee-hìʔ',
    cn: '所挚爱者（离格复数）',
    isCore: true,
    root: '巴利语 Piyehi（piya 可爱挚爱 + -ehi）：我所珍爱之人与物',
  },
  'มะนาเปหิ': {
    ipa: 'máʔ-naa-pee-hìʔ',
    cn: '称心悦意者（离格复数）',
    isCore: true,
    root: '巴利语 Manāpehi（mano 心 + √āp 得，令心喜悦之事物）',
  },
  'นานาภาโว': {
    ipa: 'naa-naa pʰaa-woo',
    cn: '各散异变之态（生变）',
    isCore: true,
    root: '巴利语 Nānābhāvo：nānā（各自分殊异处）+ bhāva（状态/成为）；此身一别，各自离散变化',
  },
  'วินาภาโว': {
    ipa: 'wíʔ-naa pʰaa-woo',
    cn: '终将分离之态（别离）',
    isCore: true,
    root: '巴利语 Vinābhāvo：vinā（没有/离开）+ bhāva（存在状态）；终究不可避免的分离',
  },
  'กัมมัสสะโกมหิ': {
    ipa: 'kam-mát-sàʔ-koo-mìʔ',
    cn: '我是以业为己有者',
    isCore: true,
    root: '巴利语 Kammassakomhi：kamma（业）+ saka（自己所有）+ amhi（我是）；唯有业如影随形',
  },
  'กัมมะทายาโท': {
    ipa: 'kam-máʔ tʰaa-jaa-tʰoo',
    cn: '业之继承者',
    isCore: true,
    root: '巴利语 Kammadāyādo：kamma（业）+ dāyāda（遗产继承人）；必将继承自造业力之果报',
  },
  'กัมมะโยนิ': {
    ipa: 'kam-máʔ joo-níʔ',
    cn: '以业为生处胎藏',
    isCore: true,
    root: '巴利语 Kammayoni：kamma（业）+ yoni（胎藏/生源）；一切受生果报皆由业力所生',
  },
  'กัมมะพันธุ': {
    ipa: 'kam-máʔ pʰan-tʰúʔ',
    cn: '以业为亲族眷属',
    isCore: true,
    root: '巴利语 Kammabandhu：kamma（业）+ bandhu（亲属）；身边的亲人朋友乃往昔共业感召',
  },
  'กัมมะปะฏิสะระโณ': {
    ipa: 'kam-máʔ pàʔ-tìʔ-sàʔ-ráʔ-noo',
    cn: '以业为依归庇护者',
    isCore: true,
    root: '巴利语 Kammapaṭisaraṇo：kamma（业）+ paṭisaraṇa（依止所归）；顺逆境界皆由善恶业作主凭依',
  },
  'ยัง': {
    ipa: 'jaŋ',
    cn: '凡是任何……',
    isCore: false,
    root: '巴利语 Yaṃ（关系代词 ya 中性业格单数）：引领「凡是……（所造作之业）」',
  },
  'กัมมัง': {
    ipa: 'kam-maŋ',
    cn: '业（身口意造作）',
    isCore: true,
    root: '巴利语 Kammaṃ（√kar 造作，中性业格）：带有思心所主导的造作行为',
  },
  'กะริสสามิ': {
    ipa: 'kàʔ-rít-sǎa-míʔ',
    cn: '我将造作（未来时）',
    isCore: true,
    root: '巴利语 Karissāmi（√kar 造作，未来时第一人称单数）',
  },
  'กัลยาณัง': {
    ipa: 'kan-láʔ-jaa-naŋ',
    cn: '善的 / 清净美好的',
    isCore: true,
    root: '巴利语 Kalyāṇaṃ（中性业格单数）：良善清净之业',
  },
  'วา': {
    ipa: 'waa',
    cn: '或 / 抑或',
    isCore: false,
    root: '巴利语 Vā（选择连词）：表示「或者」',
  },
  'ปาปะกัง': {
    ipa: 'paa-pàʔ-kaŋ',
    cn: '恶的 / 不善染污的',
    isCore: true,
    root: '巴利语 Pāpakaṃ（pāpa 恶 + -ka）：带来苦果之不善业',
  },
  'ทายาโท': {
    ipa: 'tʰaa-jaa-tʰoo',
    cn: '继承者 / 果报承受者',
    isCore: true,
    root: '巴利语 Dāyādo（阳性主格单数）：合法继承并承受遗产（业果）者',
  },
  'ภะวิสสามิ': {
    ipa: 'pʰáʔ-wít-sǎa-míʔ',
    cn: '我将成为（未来时）',
    isCore: true,
    root: '巴利语 Bhavissāmi（√bhū 成为，未来时第一人称单数）',
  },
  'เอวัง': {
    ipa: 'ʔee-waŋ',
    cn: '如是 / 像这样',
    isCore: false,
    root: '巴利语 Evaṃ（方式副词）：「照这样」',
  },
  'อัมเหหิ': {
    ipa: 'ʔam-hěe-hìʔ',
    cn: '由我等（具格复数）',
    isCore: false,
    root: '巴利语 Amhehi（第一人称复数具格）：表示动作的主体「由我们大家」',
  },
  'อะภิณหัง': {
    ipa: 'ʔàʔ-pʰin-hǎŋ',
    cn: '常常地 / 频繁反复地',
    isCore: true,
    root: '巴利语 Abhiṇhaṃ（频度副词）：日日不断、反覆提起省思',
  },
  'ปัจจะเวกขิตัพพัง': {
    ipa: 'pàt-càʔ-week-kʰìʔ-tàp-pʰaŋ',
    cn: '应当被省思观察',
    isCore: true,
    root: '巴利语 Paccavekkhitabbaṃ（paṭi + ava + √īkṣ 省察之义务分词）：应该常常用来观照反思',
  },

  // === 隆波 · 慈悲喜舍（四无量心与回向）===
  'อะหัง': {
    ipa: 'ʔàʔ-hǎŋ',
    cn: '我（主格）',
    isCore: false,
    root: '巴利语 Ahaṃ（第一人称代词主格单数）：自修慈心「愿我……」',
  },
  'สุขิโต': {
    ipa: 'sùʔ-kʰìʔ-too',
    cn: '安乐者 / 身心安适',
    isCore: true,
    root: '巴利语 Sukhito（sukha 乐 + -ita，阳性主格单数）：充满安乐与自在',
  },
  'โหมิ': {
    ipa: 'hǒo-míʔ',
    cn: '愿我成为 / 我是',
    isCore: false,
    root: '巴利语 Homi（√bhū > ho-mi，第一人称单数现在/祈愿）：「愿我如是」',
  },
  'นิททุกโข': {
    ipa: 'nít-tʰúk-kʰoo',
    cn: '无苦者 / 远离痛苦',
    isCore: true,
    root: '巴利语 Niddukkho（nis- 无 + dukkha 苦，阳性主格单数）',
  },
  'อะเวโร': {
    ipa: 'ʔàʔ-wee-roo',
    cn: '无怨敌者 / 无仇隙',
    isCore: true,
    root: '巴利语 Avero（a- 无 + vera 怨恨敌意，阳性主格单数）',
  },
  'อัพยาปัชโฌ': {
    ipa: 'ʔàp-pʰáʔ-jaa-pàt-cʰoo',
    cn: '无瞋害者 / 无恼害',
    isCore: true,
    root: '巴利语 Abyāpajjho（a- 无 + vyāpajjha 瞋恚侵害，阳性主格单数）',
  },
  'อะนีโฆ': {
    ipa: 'ʔàʔ-nii-kʰoo',
    cn: '无忧恼逼迫者',
    isCore: true,
    root: '巴利语 Anīgho（an- 无 + īgha 忧患厄难，阳性主格单数）',
  },
  'สุขี': {
    ipa: 'sùʔ-kʰǐi',
    cn: '具安乐者（身心泰然）',
    isCore: true,
    root: '巴利语 Sukhī（sukha + -in，单复数主格同形）：怀着安乐之心',
  },
  'อัตตานัง': {
    ipa: 'ʔàt-taa-naŋ',
    cn: '自己（反身宾语）',
    isCore: true,
    root: '巴利语 Attānaṃ（attan 自己之业格单数）：作 pariharāmi / pariharantu 的宾语',
  },
  'ปะริหะรามิ': {
    ipa: 'pàʔ-rìʔ-hàʔ-raa-míʔ',
    cn: '愿我护持 / 善自保任',
    isCore: true,
    root: '巴利语 Pariharāmi（pari- 周遍守护 + √har 持，第一人称单数）',
  },
  'สัพเพ': {
    ipa: 'sàp-pʰee',
    cn: '一切（复数）',
    isCore: true,
    root: '巴利语 Sabbe（sabba 一切，阳性主格复数）：一切无余',
  },
  'สัตตา': {
    ipa: 'sàt-taa',
    cn: '众生 / 一切有情',
    isCore: true,
    root: '巴利语 Sattā（satta 执取执着的有情众生，阳性主格复数）',
  },
  'สุขิตา': {
    ipa: 'sùʔ-kʰìʔ-taa',
    cn: '皆安乐（复数）',
    isCore: true,
    root: '巴利语 Sukhitā（sukhita 复数主格）',
  },
  'โหนตุ': {
    ipa: 'hǒon-tùʔ',
    cn: '愿彼等成为（复数祈愿）',
    isCore: false,
    root: '巴利语 Hontu（hoti 之第三人称复数命令/祈愿式）：「愿他们皆……」',
  },
  'อะเวรา': {
    ipa: 'ʔàʔ-wee-raa',
    cn: '无怨敌仇隙（复数）',
    isCore: true,
    root: '巴利语 Averā（a- 无 + vera 怨恨，复数主格）',
  },
  'อัพยาปัชฌา': {
    ipa: 'ʔàp-pʰáʔ-jaa-pàt-cʰaa',
    cn: '无瞋害恼害（复数）',
    isCore: true,
    root: '巴利语 Abyāpajjhā（复数主格；泰国诵本亦作 อัพยาปัจฉา）：无侵害、无瞋心',
  },
  'อะนีฆา': {
    ipa: 'ʔàʔ-nii-kʰaa',
    cn: '无忧恼苦迫（复数）',
    isCore: true,
    root: '巴利语 Anīghā（复数主格）：离忧患苦恼',
  },
  'ปะริหะรันตุ': {
    ipa: 'pàʔ-rìʔ-hàʔ-ran-tùʔ',
    cn: '愿彼等善自护持（复数）',
    isCore: true,
    root: '巴利语 Pariharantu（第三人称复数命令/祈愿式）：愿众生安乐护持自身远离诸苦',
  },
  'สัพพะทุกขา': {
    ipa: 'sàp-pʰáʔ tʰúk-kʰǎa',
    cn: '从一切痛苦中（离格）',
    isCore: true,
    root: '巴利语 Sabbadukkhā（sabba 一切 + dukkha 苦，离格单数 -ā）：「从一切苦中」',
  },
  'ปะมุจจันตุ': {
    ipa: 'pàʔ-mùt-can-tùʔ',
    cn: '愿彼等脱离解脱',
    isCore: true,
    root: '巴利语 Pamuccantu（pa- + √muc 解脱之被动命令式复数）：悲心祝愿众生脱离苦迫',
  },
  'ลัทธะสัมปัตติโต': {
    ipa: 'lát-tʰáʔ sǎm-pàt-tìʔ-too',
    cn: '从已得之善福圆满中（离格）',
    isCore: true,
    root: '巴利语 Laddhasampattito：laddha（√labh 已获得）+ sampatti（圆满善福/顺境）+ -to（离格）',
  },
  'มา': {
    ipa: 'maa',
    cn: '切莫 / 愿勿（禁止词）',
    isCore: false,
    root: '巴利语 Mā（禁止词）：与下文 vigacchantu 连用表达「愿不致离开/失去」',
  },
  'วิคัจฉันตุ': {
    ipa: 'wíʔ-kʰát-cʰǎn-tùʔ',
    cn: '离开散失（与มา连用：愿不离失）',
    isCore: true,
    root: '巴利语 Vigacchantu（vi- 离散 + √gam 去，复数命令式）：随喜众生之福，愿彼等永不失去',
  },
  'กัมมัสสะกา': {
    ipa: 'kam-mát-sàʔ-kaa',
    cn: '以业为己有者（复数）',
    isCore: true,
    root: '巴利语 Kammassakā（kammassaka 复数主格）：舍心观照众生各依自业',
  },
  'กัมมะทายาทา': {
    ipa: 'kam-máʔ tʰaa-jaa-tʰaa',
    cn: '业之继承者（复数）',
    isCore: true,
    root: '巴利语 Kammadāyādā（复数主格）：各人继承自己所造之业果',
  },
  'กัมมะปะฏิสะระณา': {
    ipa: 'kam-máʔ pàʔ-tìʔ-sàʔ-ráʔ-naa',
    cn: '以业为依归者（复数）',
    isCore: true,
    root: '巴利语 Kammapaṭisaraṇā（复数主格）：业力乃众生最终之依靠',
  },
  'กะริสสันติ': {
    ipa: 'kàʔ-rít-sǎn-tìʔ',
    cn: '彼等将造作（未来时复数）',
    isCore: true,
    root: '巴利语 Karissanti（√kar 未来时第三人称复数）',
  },
  'ทายาทา': {
    ipa: 'tʰaa-jaa-tʰaa',
    cn: '果报承受者（复数）',
    isCore: true,
    root: '巴利语 Dāyādā（复数主格）',
  },
  'ภะวิสสันติ': {
    ipa: 'pʰáʔ-wít-sǎn-tìʔ',
    cn: '彼等将成为（未来时复数）',
    isCore: true,
    root: '巴利语 Bhavissanti（√bhū 未来时第三人称复数）',
  },
  'สะทา': {
    ipa: 'sàʔ-tʰaa',
    cn: '恒常 / 永远',
    isCore: false,
    root: '巴利语 Sadā（时间副词）：一切时、恒常不断',
  },
  'สุขะชีวิโน': {
    ipa: 'sùʔ-kʰàʔ cʰii-wíʔ-noo',
    cn: '安乐度日生活者（复数）',
    isCore: true,
    root: '巴利语 Sukhajīvino：sukha（安乐）+ jīvin（√jīv 生存过活者，复数主格）',
  },
  'กะตัง': {
    ipa: 'kàʔ-taŋ',
    cn: '已被造作修习之（功德）',
    isCore: true,
    root: '巴利语 Kataṃ（√kar 过去分词中性主格）：「已完成的、已造作的」',
  },
  'ปุญญะผะลัง': {
    ipa: 'pun-jáʔ-pʰàʔ-laŋ',
    cn: '功德果报',
    isCore: true,
    root: '巴利语 Puññaphalaṃ：puñña（福德/功德）+ phala（果实/果报）',
    tip: '泰语连读诵念时常略作 ปุญญัง พะลัง（pun-jaŋ pʰáʔ-laŋ）',
  },
  'มัยหัง': {
    ipa: 'maj-hǎŋ',
    cn: '我的（属格）',
    isCore: false,
    root: '巴利语 Mayhaṃ（ahaṃ 的属格/与格）：「我所造作的 / 属于我的」',
  },
  'ภาคี': {
    ipa: 'pʰaa-kʰii',
    cn: '共同分享者 / 有份者',
    isCore: true,
    root: '巴利语 Bhāgī（bhāga 份额 + -in 具份者，复数主格用）：共同领受分享功德者',
  },
  'ภะวันตุ': {
    ipa: 'pʰáʔ-wan-tùʔ',
    cn: '愿彼等成为（复数祈愿）',
    isCore: false,
    root: '巴利语 Bhavantu（√bhū 第三人称复数命令式）',
  },
  'เต': {
    ipa: 'tee',
    cn: '彼等 / 他们',
    isCore: false,
    root: '巴利语 Te（指示代词 ta 阳性主格复数）：指代前文一切众生',
  },

  // === 泰语回向与功德分享结尾 ===
  'ขอ': { ipa: 'kʰɔ̌ɔ', cn: '愿 / 祈请', isCore: false },
  'ปวง': { ipa: 'puaŋ', cn: '全体 / 一切诸', isCore: false },
  'สัตว์': { ipa: 'sàt', cn: '众生 / 有情', isCore: true, root: '借自巴利语 Satta（有情众生）' },
  'ทั้งหลาย': { ipa: 'tʰáŋ-lǎaj', cn: '诸 / 全部一切', isCore: false },
  'จง': { ipa: 'coŋ', cn: '愿其 / 当（祈愿助词）', isCore: false },
  'เป็น': { ipa: 'pen', cn: '成为 / 是', isCore: false },
  'ผู้': { ipa: 'pʰûu', cn: '……者（人/众生）', isCore: false },
  'ไม่มี': { ipa: 'mâj mii', cn: '没有 / 无有', isCore: false },
  'เวร': { ipa: 'ween', cn: '怨敌 / 仇怨', isCore: true, root: '借自巴利语 Vera（怨恨敌对）' },
  'ต่อกัน': { ipa: 'tɔ̀ɔ kan', cn: '彼此互相', isCore: false },
  'ดำรงชีพ': { ipa: 'dam-roŋ cʰîip', cn: '维持生计 / 过活度日', isCore: false },
  'อยู่': { ipa: 'jùu', cn: '安住 / 处于', isCore: false },
  'เป็นสุข': { ipa: 'pen sùk', cn: '安乐 / 幸福快乐', isCore: true },
  'ทุกเมื่อ': { ipa: 'tʰúk mɯ̂a', cn: '时时刻刻 / 一切时', isCore: false },
  'เถิด': { ipa: 'tʰə̀ət', cn: '……吧（恭敬祈愿助词）', isCore: false },
  'ทั้งสิ้น': { ipa: 'tʰáŋ sîn', cn: '悉皆全部 / 无一遗漏', isCore: false },
  'นั้น': { ipa: 'nán', cn: '那 / 彼', isCore: false },
  'มีส่วน': { ipa: 'mii sùan', cn: '有份 / 共同参与', isCore: false },
  'ได้': { ipa: 'dâj', cn: '得以 / 能够', isCore: false },
  'เสวย': { ipa: 'sà-wə̌əj', cn: '受用 / 享纳（雅语）', isCore: true },
  'ผลบุญ': { ipa: 'pʰǒn-bun', cn: '功德果报', isCore: true, root: '巴利复合词 Phala（果报）+ Puñña（福德）' },
  'อัน': { ipa: 'ʔan', cn: '所……之（古雅关系词）', isCore: false },
  'ข้าพเจ้า': { ipa: 'kʰâa-pʰá-câw', cn: '我 / 弟子（正式谦称）', isCore: false },
  'บำเพ็ญ': { ipa: 'bam-pʰen', cn: '修习 / 奉行圆满', isCore: true },
  'แล้ว': { ipa: 'lɛ́ɛw', cn: '已经 / 圆满', isCore: false },
  'เทอญ': { ipa: 'tʰəən', cn: '愿成如是（庄严回向尾词）', isCore: false },
};

interface RawChantingCue {
  id: number;
  start: number;
  end: number;
  activeSpan?: number; // 若含叩拜或换段停顿，指定实际诵念持续秒数，使卡拉OK在停顿时自然收尾
  words: string[];
  chinese: string;
  dhammaNote: string;
}

function fmtClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function extractPaliWordFromRoot(root?: string): string | undefined {
  if (!root) return undefined;
  const m = root.match(/^巴利语\s+([A-Za-zāīūṭḍṇṅñṃṁśṣḥĀĪŪṬḌṆṄÑṂṀ-]+)/);
  if (!m?.[1]) return undefined;
  return m[1].replace(/^-+|-+$/g, '').trim() || undefined;
}

function buildWordsWithPreciseKaraoke(
  lineId: number,
  wordTexts: string[],
  activeDurationSec: number
): { words: WordToken[]; lineRomanization: string; linePali?: string } {
  const weights = wordTexts.map((w, idx) => {
    const entry = PALI_WORD_DICT[w];
    const ipa = entry?.ipa || w;
    const syllables = ipa.split(/[\s\-]+/).filter(Boolean).length;
    const isLastWord = idx === wordTexts.length - 1;
    // 巴利诵经末字常拖音略长（+0.45 音节权重），单音节助词略短
    return Math.max(0.8, syllables * 1.15 + w.length * 0.12 + (isLastWord ? 0.45 : 0));
  });

  const totalWeight = weights.reduce((sum, val) => sum + val, 0);
  let cursor = 0;

  const words: WordToken[] = wordTexts.map((w, idx) => {
    const entry = PALI_WORD_DICT[w];
    if (!entry) {
      throw new Error(`Missing Pali word dictionary entry for "${w}" at line ${lineId}`);
    }
    const share = totalWeight > 0 ? weights[idx] / totalWeight : 1 / wordTexts.length;
    const dur = activeDurationSec * share;
    const startOffset = Number(cursor.toFixed(2));
    cursor += dur;
    const endOffset = Number(
      (idx === wordTexts.length - 1 ? activeDurationSec : cursor).toFixed(2)
    );

    const rawPali = extractPaliWordFromRoot(entry.root);
    const formattedPali = rawPali
      ? idx === 0
        ? rawPali.charAt(0).toUpperCase() + rawPali.slice(1).toLowerCase()
        : rawPali.toLowerCase()
      : undefined;

    const token: WordToken = {
      id: `pali_${lineId}_${idx + 1}`,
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

const RAW_CHANTING_CUES: RawChantingCue[] = [
  // ================= Part 1: 礼敬三宝偈 คำบูชาพระรัตนตรัย =================
  {
    id: 1,
    start: 15,
    end: 19,
    words: ['อะระหัง'],
    chinese: '【礼敬三宝偈 · 礼佛】世尊乃应供（已断尽一切烦恼、堪受人天供养的阿罗汉），',
    dhammaNote: '【南传早课 · คำบูชาพระรัตนตรัย（礼敬三宝偈）】巴利名句 Arahaṃ 居佛陀十号之首。',
  },
  {
    id: 2,
    start: 19,
    end: 22,
    words: ['สัมมาสัมพุทโธ'],
    chinese: '乃正等正觉者（无师自悟、如实圆满觉悟一切法），',
    dhammaNote: '【礼佛】Sammāsambuddho：强调佛陀无师自证、正遍知一切诸法实相。',
  },
  {
    id: 3,
    start: 22,
    end: 26,
    words: ['ภะคะวา', 'พุทธัง'],
    chinese: '乃具足福慧之世尊；我向那位世尊佛陀——',
    dhammaNote: '【礼佛语法】ภะคะวา（Bhagavā）为主格，接 พุทธัง（Buddhaṃ，业格宾语「向佛陀」）起下句礼拜。',
  },
  {
    id: 4,
    start: 26,
    end: 36,
    activeSpan: 5.5,
    words: ['ภะคะวันตัง', 'อะภิวาเทมิ'],
    chinese: '向那位世尊，我至诚恭敬顶礼。（一拜）',
    dhammaNote: '【一拜礼佛 · 补全词尾】原自动字幕截断为 อภิวา，完整巴利诵文为 อะภิวาเทมิ（Abhivādemi 我恭敬礼拜）；唱毕俯首一拜。',
  },
  {
    id: 5,
    start: 36,
    end: 44,
    words: ['สวากขาโต', 'ภะคะวะตา', 'ธัมโม'],
    chinese: '【礼法】由世尊所善巧宣说之正法（初善、中善、后善），',
    dhammaNote: '【礼法语法】被动式结构：ธัมโม（法，主格）+ สวากขาโต（被善说）+ ภะคะวะตา（由世尊，具格）。',
  },
  {
    id: 6,
    start: 44,
    end: 52,
    activeSpan: 4.5,
    words: ['ธัมมัง', 'นะมัสสามิ'],
    chinese: '我至诚俯首顶礼正法。（二拜）',
    dhammaNote: '【二拜礼法】ธัมมัง（Dhammaṃ 宾语「向法」）+ นะมัสสามิ（Namassāmi 我俯首礼敬）；唱毕俯首二拜。',
  },
  {
    id: 7,
    start: 52,
    end: 55,
    words: ['สุปะฏิปันโน'],
    chinese: '【礼僧】善行正道者——',
    dhammaNote: '【礼僧】Supaṭipanno：依八正道平稳善行、绝不偏离圣道之僧宝。',
  },
  {
    id: 8,
    start: 55,
    end: 61,
    words: ['ภะคะวะโต', 'สาวะกะสังโฆ'],
    chinese: '世尊之声闻圣弟子僧伽，',
    dhammaNote: '【礼僧语法】ภะคะวะโต（Bhagavato 属格「世尊的」）修饰 สาวะกะสังโฆ（声闻弟子僧团）。',
  },
  {
    id: 9,
    start: 61,
    end: 70,
    activeSpan: 5.0,
    words: ['สังฆัง', 'นะมามิ'],
    chinese: '我至诚礼敬僧伽。（三拜）',
    dhammaNote: '【三拜礼僧】สังฆัง（Saṅghaṃ 宾语「向僧伽」）+ นะมามิ（Namāmi 我礼敬）；礼敬三宝至此三拜圆满。',
  },

  // ================= Part 2: 礼敬世尊偈 Namo Tassa ×3 =================
  {
    id: 10,
    start: 70,
    end: 77,
    words: ['นะโม', 'ตัสสะ', 'ภะคะวะโต'],
    chinese: '【礼敬世尊偈 · 第1遍】礼敬那位世尊、',
    dhammaNote: '【ปุพพภาคนมการ · 前行敬礼】Namo 接与格（Dative），ตัสสะ ภะคะวะโต 意为「向那位世尊」。',
  },
  {
    id: 11,
    start: 77,
    end: 80,
    words: ['อะระหะโต'],
    chinese: '应供（断尽烦恼之阿罗汉）、',
    dhammaNote: '与格单数 Arahato，与前 ภะคะวะโต 同位修饰世尊。',
  },
  {
    id: 12,
    start: 80,
    end: 84,
    words: ['สัมมาสัมพุทธัสสะ'],
    chinese: '正等正觉者！',
    dhammaNote: '与格单数 Sammāsambuddhassa，礼敬世尊偈第1遍圆满。',
  },
  {
    id: 13,
    start: 84,
    end: 92,
    words: ['นะโม', 'ตัสสะ', 'ภะคะวะโต', 'อะระหะโต'],
    chinese: '【第2遍】礼敬那位世尊、应供（阿罗汉）、',
    dhammaNote: '【校对修正】原字幕叠音误作 อะอะระหะโต，规范校为 อะระหะโต。',
  },
  {
    id: 14,
    start: 92,
    end: 96,
    words: ['สัมมาสัมพุทธัสสะ'],
    chinese: '正等正觉者！',
    dhammaNote: '礼敬世尊偈第2遍结句。',
  },
  {
    id: 15,
    start: 96,
    end: 104,
    words: ['นะโม', 'ตัสสะ', 'ภะคะวะโต', 'อะระหะโต'],
    chinese: '【第3遍】礼敬那位世尊、应供（阿罗汉）、',
    dhammaNote: '礼敬世尊偈第3遍上句（身口意三业至诚礼敬）。',
  },
  {
    id: 16,
    start: 104,
    end: 109,
    words: ['สัมมาสัมพุทธัสสะ'],
    chinese: '正等正觉者！',
    dhammaNote: '礼敬世尊偈三遍圆满，紧接进入「三皈依」。',
  },

  // ================= Part 3: 三皈依 ติสรณคมนะ =================
  {
    id: 17,
    start: 109,
    end: 113,
    words: ['พุทธัง', 'สะระณัง'],
    chinese: '【三皈依 · 第1遍】以佛陀为真实皈依处——',
    dhammaNote: '【ติสรณคมนะ · 三皈依】双宾语结构：以 พุทธัง（佛陀）作为 สะระณัง（庇护归宿）。',
  },
  {
    id: 18,
    start: 113,
    end: 117,
    words: ['คัจฉามิ', 'ธัมมัง'],
    chinese: '我往归依；以正法——',
    dhammaNote: 'คัจฉามิ（我往归依）结束皈依佛，随即开启皈依法 ธัมมัง。',
  },
  {
    id: 19,
    start: 117,
    end: 122,
    words: ['สะระณัง', 'คัจฉามิ'],
    chinese: '（以正法）为真实皈依处，我往归依；',
    dhammaNote: '第1遍皈依法圆满。',
  },
  {
    id: 20,
    start: 122,
    end: 127,
    words: ['สังฆัง', 'สะระณัง'],
    chinese: '以僧伽为真实皈依处——',
    dhammaNote: '第1遍皈依僧上句。',
  },
  {
    id: 21,
    start: 127,
    end: 131,
    words: ['คัจฉามิ', 'ทุติยัมปิ'],
    chinese: '我往归依。【第2遍】第二次亦如是——',
    dhammaNote: 'ทุติยัมปิ（Dutiyampi = dutiyaṃ 第二 + api 也）开启第2遍三皈依。',
  },
  {
    id: 22,
    start: 131,
    end: 136,
    words: ['พุทธัง', 'สะระณัง'],
    chinese: '以佛陀为真实皈依处——',
    dhammaNote: '第2遍皈依佛。',
  },
  {
    id: 23,
    start: 136,
    end: 141,
    words: ['คัจฉามิ', 'ทุติยัมปิ'],
    chinese: '我往归依；第二次亦如是——',
    dhammaNote: '【校对修正】原识别拆作 ดุต ยัมปิ，规范校为 ทุติยัมปิ（第二次也）。',
  },
  {
    id: 24,
    start: 141,
    end: 146,
    words: ['ธัมมัง', 'สะระณัง'],
    chinese: '以正法为真实皈依处——',
    dhammaNote: '第2遍皈依法。',
  },
  {
    id: 25,
    start: 146,
    end: 150,
    words: ['คัจฉามิ', 'ทุติยัมปิ'],
    chinese: '我往归依；第二次亦如是——',
    dhammaNote: '接续第2遍皈依僧。',
  },
  {
    id: 26,
    start: 150,
    end: 155,
    words: ['สังฆัง', 'สะระณัง'],
    chinese: '以僧伽为真实皈依处——',
    dhammaNote: '第2遍皈依僧上句。',
  },
  {
    id: 27,
    start: 155,
    end: 160,
    words: ['คัจฉามิ', 'ตะติยัมปิ'],
    chinese: '我往归依。【第3遍】第三次亦如是——',
    dhammaNote: 'ตะติยัมปิ（Tatiyampi = tatiyaṃ 第三 + api 也）开启第3遍三皈依。',
  },
  {
    id: 28,
    start: 160,
    end: 165,
    words: ['พุทธัง', 'สะระณัง'],
    chinese: '以佛陀为真实皈依处——',
    dhammaNote: '第3遍皈依佛。',
  },
  {
    id: 29,
    start: 165,
    end: 169,
    words: ['คัจฉามิ', 'ตะติยัมปิ'],
    chinese: '我往归依；第三次亦如是——',
    dhammaNote: '接续第3遍皈依法。',
  },
  {
    id: 30,
    start: 169,
    end: 174,
    words: ['ธัมมัง', 'สะระณัง'],
    chinese: '以正法为真实皈依处——',
    dhammaNote: '第3遍皈依法。',
  },
  {
    id: 31,
    start: 174,
    end: 178,
    words: ['คัจฉามิ', 'ตะติยัมปิ'],
    chinese: '我往归依；第三次亦如是——',
    dhammaNote: '接续第3遍皈依僧。',
  },
  {
    id: 32,
    start: 178,
    end: 184,
    words: ['สังฆัง', 'สะระณัง'],
    chinese: '以僧伽为真实皈依处——',
    dhammaNote: '【校对修正】原自动字幕将 สังฆัง 误作 สังฆะ，依巴利业格规范校为 สังฆัง（Saṅghaṃ）。',
  },

  // ================= Part 4: 随念三宝功德 Itipiso Bhagavā =================
  {
    id: 33,
    start: 184,
    end: 188,
    words: ['คัจฉามิ', 'อิติปิ', 'โส'],
    chinese: '我往归依。【佛随念 · 佛九德】因以下诸缘故，那位——',
    dhammaNote: '【พุทธาภิถุติ · 佛陀九种功德赞】อิติปิ โส ภะคะวา（Itipi so bhagavā）引出经典九大佛德。',
  },
  {
    id: 34,
    start: 188,
    end: 192,
    words: ['ภะคะวา', 'อะระหัง'],
    chinese: '那位世尊，乃①应供（彻底断尽烦恼、堪受天人供养），',
    dhammaNote: '佛陀第一德：Arahaṃ（应供/阿罗汉）。',
  },
  {
    id: 35,
    start: 192,
    end: 195,
    words: ['สัมมาสัมพุทโธ'],
    chinese: '②正等正觉（无师自悟、圆满遍知一切诸法），',
    dhammaNote: '佛陀第二德：Sammāsambuddho（正等正觉）。',
  },
  {
    id: 36,
    start: 195,
    end: 201,
    words: ['วิชชาจะระณะสัมปันโน', 'สุคะโต'],
    chinese: '③明行足（智慧与德行圆满具足）、④善逝（善行善往涅槃），',
    dhammaNote: '佛陀第三德 Vijjācaraṇasampanno（明行足）与第四德 Sugato（善逝）。',
  },
  {
    id: 37,
    start: 201,
    end: 205,
    words: ['โลกะวิทู'],
    chinese: '⑤世间解（彻底了知众生、器界与行蕴三世间实相），',
    dhammaNote: '佛陀第五德 Lokavidū（世间解）。',
  },
  {
    id: 38,
    start: 205,
    end: 210,
    words: ['อะนุตตะโร', 'ปุริสะทัมมะ'],
    chinese: '⑥无上士（戒定慧解脱无可超越）、⑦调御——',
    dhammaNote: '佛陀第六德 Anuttaro（无上士）；ปุริสะทัมมะ 与下句 สาระถิ 组成第七德「调御丈夫」。',
  },
  {
    id: 39,
    start: 210,
    end: 215,
    words: ['สาระถิ', 'สัตถา', 'เทวะ'],
    chinese: '（调御）丈夫（善调顽劣众生）；⑧（大）导师，诸天——',
    dhammaNote: '【校对修正】原自动字幕将 สัตถา เทวะ 误听为 สัทธาเดวะ，严格校为 สัตถา（导师）+ เทวะ（天众，属第八德「天人师」）。',
  },
  {
    id: 40,
    start: 215,
    end: 219,
    words: ['มะนุสสานัง', 'พุทโธ'],
    chinese: '与人类众生之（大导师）；⑨佛陀（自觉亦能唤醒众生），',
    dhammaNote: 'สัตถา เทวะมะนุสสานัง（天人师，第八德）+ พุทโธ（佛陀，第九德，亦有将 ภะคะวา 合称佛陀十号）。',
  },
  {
    id: 41,
    start: 219,
    end: 222,
    words: ['ภะคะวาติ'],
    chinese: '世尊（具备上述诸德），如是赞叹！',
    dhammaNote: 'Bhagavāti = bhagavā + iti（如是），结束佛随念。',
  },
  {
    id: 42,
    start: 222,
    end: 230,
    words: ['สวากขาโต', 'ภะคะวะตา', 'ธัมโม'],
    chinese: '【法随念 · 法六德】①由世尊所善巧宣说之正法，',
    dhammaNote: '【ธัมมาภิถุติ · 正法六大功德】第一德 Svākkhāto（善说：初善、中善、后善）。',
  },
  {
    id: 43,
    start: 230,
    end: 235,
    words: ['สันทิฏฐิโก', 'อะกาลิโก'],
    chinese: '②当下自证可见的、③超越时间而即时见效的，',
    dhammaNote: '法第二德 Sandiṭṭhiko（自证可见）与第三德 Akāliko（无时滞、即时断惑）。',
  },
  {
    id: 44,
    start: 235,
    end: 238,
    words: ['เอหิปัสสิโก'],
    chinese: '④堪邀人前来自行亲看验证的，',
    dhammaNote: '法第四德 Ehipassiko（来见！正法光明磊落，不惧任何人亲身检验）。',
  },
  {
    id: 45,
    start: 238,
    end: 244,
    words: ['โอปะนะยิโก', 'ปัจจัตตัง'],
    chinese: '⑤引导向内趋向涅槃的，⑥唯各自亲身内证——',
    dhammaNote: '【校对修正】原自动字幕误拼 โอโปะนะยิโก，规范校为 โอปะนะยิโก（Opanayiko，法第五德）；ปัจจัตตัง 领起第六德。',
  },
  {
    id: 46,
    start: 244,
    end: 249,
    words: ['เวทิตัพโพ', 'วิญญู'],
    chinese: '应当被诸有智者——',
    dhammaNote: 'วิญญู（诸智者）接下句 หีติ 合成 วิญญูหีติ（viññūhīti，由智者们所各自亲证）。',
  },
  {
    id: 47,
    start: 249,
    end: 253,
    words: ['หีติ', 'สุปะฏิปันโน'],
    chinese: '（由智者）们所各自证知，如是云！【僧随念 · 僧九德】①善行正道者——',
    dhammaNote: '【สังฆาภิถุติ · 僧宝九大功德】หีติ 结束法随念，随即以 สุปะฏิปันโน 开启僧宝第一德。',
  },
  {
    id: 48,
    start: 253,
    end: 259,
    words: ['ภะคะวะโต', 'สาวะกะสังโฆ'],
    chinese: '世尊之声闻圣弟子僧伽；',
    dhammaNote: '声闻圣弟子僧团乃指证得四向四果的圣众（Ariyasaṅgha）。',
  },
  {
    id: 49,
    start: 259,
    end: 265,
    words: ['อุชุปะฏิปันโน', 'ภะคะวะโต'],
    chinese: '②正直行道者（离苦乐二边直循中道），世尊之——',
    dhammaNote: '僧宝第二德 Ujupaṭipanno（正直行道者，无虚假歪曲）。',
  },
  {
    id: 50,
    start: 265,
    end: 268,
    words: ['สาวะกะสังโฆ'],
    chinese: '声闻圣弟子僧伽；',
    dhammaNote: '世尊之声闻圣弟子僧伽。',
  },
  {
    id: 51,
    start: 268,
    end: 274,
    words: ['ญายะปะฏิปันโน', 'ภะคะวะโต'],
    chinese: '③如理行道者（朝向四圣谛涅槃正理而行），世尊之——',
    dhammaNote: '【校对修正】原自动字幕将 ญ 误作 ย（ยายะ），校为 ญายะปะฏิปันโน（Ñāyapaṭipanno，僧第三德）。',
  },
  {
    id: 52,
    start: 274,
    end: 279,
    words: ['สาวะกะสังโฆ'],
    chinese: '声闻圣弟子僧伽；',
    dhammaNote: '世尊之声闻圣弟子僧伽。',
  },
  {
    id: 53,
    start: 279,
    end: 285,
    words: ['สามีจิปะฏิปันโน', 'ภะคะวะโต'],
    chinese: '④威仪妥当顺法行道者，世尊之——',
    dhammaNote: '僧宝第四德 Sāmīcipaṭipanno（行止如法、值得尊敬顺应者）。',
  },
  {
    id: 54,
    start: 285,
    end: 289,
    words: ['สาวะกะสังโฆ'],
    chinese: '声闻圣弟子僧伽；',
    dhammaNote: '至此宣说僧宝前四项「修行德」。',
  },
  {
    id: 55,
    start: 289,
    end: 298,
    words: ['ยะทิทัง', 'จัตตาริ', 'ปุริสะยุคานิ', 'อัฏฐะ'],
    chinese: '也就是四双圣者、八——',
    dhammaNote: '【校对修正】原识别误作 ปุริสายคานิ，规范校为 ปุริสะยุคานิ（Purisayugāni 四双道果圣人）。',
  },
  {
    id: 56,
    start: 298,
    end: 304,
    words: ['ปุริสะปุคคะลา', 'เอสะ', 'ภะคะวะโต'],
    chinese: '（八）辈圣贤补特伽罗；此即世尊之——',
    dhammaNote: '【关键校对修正】原自动字幕将「八辈圣贤 ปุริสะปุคคะลา」误听成前文佛号 ปุริสะทัมมะ，此处严格还原为 ปุริสะปุคคะลา（Purisapuggalā）！',
  },
  {
    id: 57,
    start: 304,
    end: 308,
    words: ['สาวะกะสังโฆ'],
    chinese: '声闻圣弟子僧伽；',
    dhammaNote: '接续宣说僧宝后五项「福田德」。',
  },
  {
    id: 58,
    start: 308,
    end: 314,
    words: ['อาหุเนยโย', 'ปาหุเนยโย'],
    chinese: '⑤应受远道携物供养者、⑥应受礼遇贵宾般供养者、',
    dhammaNote: '僧第五德 Āhuneyyo 与第六德 Pāhuneyyo。',
  },
  {
    id: 59,
    start: 314,
    end: 319,
    words: ['ทักขิเณยโย', 'อัญชะลี'],
    chinese: '⑦应受信施得大福报者、⑧应受合掌——',
    dhammaNote: '【校对修正】原字幕漏去词尾 -โย（作 ทักขิเนย），校为完整 ทักขิเณยโย（Dakkhiṇeyyo）；อัญชะลี 接下句 กะระณีโย。',
  },
  {
    id: 60,
    start: 319,
    end: 323,
    words: ['กะระณีโย', 'อะนุตตะรัง'],
    chinese: '（合掌）礼敬者、⑨乃无上——',
    dhammaNote: '【校对修正】原字幕漏去词尾 -โย，校为 กะระณีโย（Karaṇīyo，僧第八德）；อะนุตตะรัง（无上）修饰下句福田。',
  },
  {
    id: 61,
    start: 323,
    end: 341,
    activeSpan: 6.5,
    words: ['ปุญญักเขตตัง', 'โลกัสสาติ'],
    chinese: '世间之无上福田，如是赞叹！（礼拜）',
    dhammaNote: '僧第九德 Anuttaraṃ puññakkhettaṃ lokassāti（世间无上福田，如是云）；随念三宝至此圆满。',
  },

  // ================= Part 5: 五思法 อะภิณหะปัจจะเวกขะณะปาฐะ =================
  {
    id: 62,
    start: 341,
    end: 356,
    words: ['ชะราธัมโมมหิ', 'ชะรัง', 'อะนะตีโต'],
    chinese: '【五思法 · 第一思：老法】我是以衰老为自性者，无法超越衰老。',
    dhammaNote: '【五思法 · อภิณหปัจจเวกขณปาฐะ（Abhiṇhapaccavekkhaṇapāṭha）】此段（05:41–07:28）原 YouTube 自动字幕识别为乱码，已按南传上座部规范巴利原文完整补全。第一思对治对青春少壮的骄慢。',
  },
  {
    id: 63,
    start: 356,
    end: 371,
    words: ['พะยาธิธัมโมมหิ', 'พะยาธิง', 'อะนะตีโต'],
    chinese: '【第二思：病法】我是以病痛为自性者，无法超越病痛。',
    dhammaNote: '【五思法 · 第二思】Byādhidhammomhi：常思此身必随因缘生病，对治对无病强健的放逸耽著。',
  },
  {
    id: 64,
    start: 371,
    end: 386,
    words: ['มะระณะธัมโมมหิ', 'มะระณัง', 'อะนะตีโต'],
    chinese: '【第三思：死法】我是以死亡为自性者，无法超越死亡。',
    dhammaNote: '【五思法 · 第三思】Maraṇadhammomhi：常思死期无定，对治对寿命长存的傲慢与贪爱。',
  },
  {
    id: 65,
    start: 386,
    end: 403,
    words: ['สัพเพหิ', 'เม', 'ปิเยหิ', 'มะนาเปหิ', 'นานาภาโว', 'วินาภาโว'],
    chinese: '【第四思：别离法】我将与我所一切喜爱、悦意之人与物，终将离散变易、生离死别。',
    dhammaNote: '【五思法 · 第四思】สังเกต Nānābhāvo（各自分散变易）与 Vinābhāvo（彻底分离）；常思此法能减损对亲友与顺境的执取黏着。',
  },
  {
    id: 66,
    start: 403,
    end: 421,
    words: ['กัมมัสสะโกมหิ', 'กัมมะทายาโท', 'กัมมะโยนิ', 'กัมมะพันธุ', 'กัมมะปะฏิสะระโณ'],
    chinese: '【第五思：业所属法（上）】我以业为己有、为业之继承者、以业为生处、以业为亲族、以业为依归。',
    dhammaNote: '【五思法 · 第五思】五句连诵深刻揭示因果铁律：唯有自造之业真正属于自己，也是投生、眷属与究竟依止的根源。',
  },
  {
    id: 67,
    start: 421,
    end: 434,
    words: ['ยัง', 'กัมมัง', 'กะริสสามิ', 'กัลยาณัง', 'วา', 'ปาปะกัง', 'วา'],
    chinese: '【第五思（中）】凡我未来所将造作之任何业——无论是善业或是恶业——',
    dhammaNote: '【巴利将来时态】กะริสสามิ（Karissāmi 我将造作）强调当下正念守护身口意业因的重要。',
  },
  {
    id: 68,
    start: 434,
    end: 448,
    words: ['ตัสสะ', 'ทายาโท', 'ภะวิสสามิ', 'เอวัง', 'อัมเหหิ', 'อะภิณหัง', 'ปัจจะเวกขิตัพพัง'],
    chinese: '【第五思（下）】我都必将成为该业果报之承受者；我等应当如是常常省思。',
    dhammaNote: 'ภะวิสสามิ（Bhavissāmi 我必将成为）+ ปัจจะเวกขิตัพพัง（应当被省思），五思法圆满。',
  },

  // ================= Part 6: 隆波 · 慈悲喜舍（四无量心与回向） =================
  {
    id: 69,
    start: 448,
    end: 453,
    words: ['อะหัง', 'สุขิโต', 'โหมิ'],
    chinese: '【慈悲喜舍 · 自修慈心】愿我获得安乐！',
    dhammaNote: '【慈心修习起点】由自身开始生起清净慈爱：知自己渴求离苦得乐，推己及人亦复如是。',
  },
  {
    id: 70,
    start: 453,
    end: 461,
    words: ['นิททุกโข', 'โหมิ', 'อะเวโร'],
    chinese: '愿我远离痛苦；愿我无有怨敌——',
    dhammaNote: '隆波带诵节略复述 อะหัง，连诵 นิททุกโข โหมิ（无苦）与 อะเวโร（无怨敌），严密契合录音原声。',
  },
  {
    id: 71,
    start: 461,
    end: 467,
    words: ['โหมิ', 'อัพยาปัชโฌ'],
    chinese: '（愿我无怨敌）；愿我无有瞋恨与恼害——',
    dhammaNote: 'อัพยาปัชโฌ（Abyāpajjho）：既不怀瞋恼伤人，亦不遭他侵害。',
  },
  {
    id: 72,
    start: 467,
    end: 470,
    words: ['โหมิ', 'อะนีโฆ', 'โหมิ'],
    chinese: '（愿我无恼害）；愿我无有忧恼逼迫！',
    dhammaNote: '【校对修正】原自动字幕将 อัพยาปัชโฌ โหมิ อะนีโฆ โหมิ 混听成 ปัชโชโต，已逐音节完整校对还原。',
  },
  {
    id: 73,
    start: 470,
    end: 476,
    words: ['สุขี', 'อัตตานัง', 'ปะริหะรามิ'],
    chinese: '愿我常保身心安乐，善自护持己身！',
    dhammaNote: 'สุขี อัตตานัง ปะริหะรามิ：以正念与慈心善护己身，不令堕入烦恼痛苦。',
  },
  {
    id: 74,
    start: 476,
    end: 482,
    words: ['สัพเพ', 'สัตตา', 'สุขิตา', 'โหนตุ'],
    chinese: '【慈心 · 普愿众生】愿一切众生皆得安乐！',
    dhammaNote: '从第一人称单数 โหมิ（愿我）切换为第三人称复数 โหนตุ（Hontu，愿一切众生皆……）。',
  },
  {
    id: 75,
    start: 482,
    end: 489,
    words: ['สัพเพ', 'สัตตา', 'อะเวรา', 'โหนตุ'],
    chinese: '愿一切众生皆无怨敌仇隙！',
    dhammaNote: '慈心第二愿：愿彼此解冤释结，互不相仇。',
  },
  {
    id: 76,
    start: 489,
    end: 496,
    words: ['สัพเพ', 'สัตตา', 'อัพยาปัชฌา', 'โหนตุ'],
    chinese: '愿一切众生皆无瞋恨与恼害！',
    dhammaNote: '慈心第三愿：อัพยาปัชฌา（Abyāpajjhā，泰国诵本亦常拼作 อัพยาปัจฉา）。',
  },
  {
    id: 77,
    start: 496,
    end: 501,
    words: ['สัพเพ', 'สัตตา', 'อะนีฆา', 'โหนตุ'],
    chinese: '愿一切众生皆无忧恼苦迫！',
    dhammaNote: '慈心第四愿：อะนีฆา โหนตุ（远离一切身心忧患逼迫）。',
  },
  {
    id: 78,
    start: 501,
    end: 507,
    words: ['สัพเพ', 'สัตตา', 'สุขี', 'อัตตานัง', 'ปะริหะรันตุ'],
    chinese: '愿一切众生皆常保身心安乐、善自护持己身！',
    dhammaNote: '慈心（Mettā）圆满句：ปะริหะรันตุ（Pariharantu 复数命令式「愿彼等善护自己」）。',
  },
  {
    id: 79,
    start: 507,
    end: 515,
    words: ['สัพเพ', 'สัตตา', 'สัพพะทุกขา', 'ปะมุจจันตุ'],
    chinese: '【悲心 Karuṇā】愿一切众生彻底脱离一切痛苦！',
    dhammaNote: '【校对修正 · 悲无量心】原字幕将 สัพพะทุกขา ปะมุจจันตุ 听成 สัพพาทุกขาอะปมุ ตุ；สัพพะทุกขา 为离格「从一切苦中」。',
  },
  {
    id: 80,
    start: 515,
    end: 522,
    words: ['สัพเพ', 'สัตตา', 'ลัทธะสัมปัตติโต', 'มา', 'วิคัจฉันตุ'],
    chinese: '【喜心 Muditā】愿一切众生皆不离失已获致之种种善福圆满！',
    dhammaNote: '【随喜无量心】ลัทธะสัมปัตติโต（从已得之善福）+ มา วิคัจฉันตุ（愿勿失去离开），随喜赞叹众生顺境善果。',
  },
  {
    id: 81,
    start: 522,
    end: 529,
    words: ['สัพเพ', 'สัตตา', 'กัมมัสสะกา', 'กัมมะทายาทา'],
    chinese: '【舍心 Upekkhā】一切众生皆以业为己有、为业之继承者，',
    dhammaNote: '【校对修正 · 舍无量心】原字幕误拼 กัมมะดายาตา，规范巴利为 กัมมะทายาทา（Kammadāyādā）。舍心安立于洞见因果自业。',
  },
  {
    id: 82,
    start: 529,
    end: 541,
    words: ['กัมมะโยนิ', 'กัมมะพันธุ', 'กัมมะปะฏิสะระณา', 'ยัง', 'กัมมัง', 'กะริสสันติ'],
    chinese: '以业为生处胎藏、以业为亲族眷属、以业为依归；无论彼等将造作何种业——',
    dhammaNote: 'กัมมะปะฏิสะระณา（以业为依归）与 กะริสสันติ（彼等将造作）均采用复数形态以呼应 สัพเพ สัตตา。',
  },
  {
    id: 83,
    start: 541,
    end: 551,
    words: ['กัลยาณัง', 'วา', 'ปาปะกัง', 'วา', 'ตัสสะ', 'ทายาทา', 'ภะวิสสันติ'],
    chinese: '无论是善业或是恶业，皆必将成为该业果报之承受者！',
    dhammaNote: '【校对修正】原字幕将 ตัสสะ ทายาทา ภะวิสสันติ 误听为 ตัสสะนายะดาภะ วิสันติ，此处严格校准复原。',
  },
  {
    id: 84,
    start: 551,
    end: 560,
    words: ['สัพเพ', 'สัตตา', 'สะทา', 'โหนตุ', 'อะเวรา', 'สุขะชีวิโน'],
    chinese: '【结偈】愿一切众生恒常无有怨敌、安乐自在地过活！',
    dhammaNote: '四无量心结偈：สะทา โหนตุ อะเวรา สุขะชีวิโน（愿常无怨敌、安乐生活）。',
  },
  {
    id: 85,
    start: 560,
    end: 574,
    words: ['ขอ', 'ปวง', 'สัตว์', 'ทั้งหลาย', 'จง', 'เป็น', 'ผู้', 'ไม่มี', 'เวร', 'ต่อกัน', 'เป็น', 'ผู้', 'ดำรงชีพ', 'อยู่', 'เป็นสุข', 'ทุกเมื่อ', 'เถิด'],
    chinese: '【泰语散播慈心回向】愿一切众生皆成为彼此无怨无仇者，愿其恒常安乐度日吧！',
    dhammaNote: '将上句巴利偈 สัพเพ สัตตา สะทา โหนตุ... 逐字译为泰语礼赞回向（校除原字幕误字 ข้อปวง → ขอปวง）。',
  },
  {
    id: 86,
    start: 574,
    end: 588,
    words: ['กะตัง', 'ปุญญะผะลัง', 'มัยหัง', 'สัพเพ', 'ภาคี', 'ภะวันตุ', 'เต'],
    chinese: '【巴利功德分享偈】愿我所造作修习之诸功德果报，一切众生皆成为共同分享者！',
    dhammaNote: '【校对说明】规范巴利作 กะตัง ปุญญะผะลัง มัยหัง（Kataṃ puññaphalaṃ mayhaṃ），泰语诵念连读常音近 ปุญญัง พะลัง มัยหัง。',
  },
  {
    id: 87,
    start: 588,
    end: 601,
    activeSpan: 9.5,
    words: ['ขอ', 'สัตว์', 'ทั้งสิ้น', 'นั้น', 'จง', 'เป็น', 'ผู้', 'มีส่วน', 'ได้', 'เสวย', 'ผลบุญ', 'อัน', 'ข้าพเจ้า', 'ได้', 'บำเพ็ญ', 'แล้ว', 'นั้น', 'เทอญ'],
    chinese: '【泰语功德分享回向】愿彼一切众生，皆成为有份共同受用我所修习之福德果报者吧！',
    dhammaNote: '将上句巴利功德分享偈译为泰语祝愿回向，早晚课暨慈悲喜舍全部圆满。',
  },
];

export const PALI_MORNING_CHANTING_SUBTITLES: SubtitleLine[] = RAW_CHANTING_CUES.map((cue) => {
  const fullDur = Math.max(1, cue.end - cue.start);
  const activeSpan = cue.activeSpan ? Math.min(fullDur, cue.activeSpan) : fullDur;
  const { words, lineRomanization, linePali } = buildWordsWithPreciseKaraoke(cue.id, cue.words, activeSpan);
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
