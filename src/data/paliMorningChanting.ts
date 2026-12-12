// 南传早晚课(巴利文) + 五思法 + 隆波·慈悲喜舍（台湾四念处学会 · YouTube: VkSSG7ZUxV0）
// 严格按视频屏幕画面翻页切分 · 标准罗马巴利正字 + 泰音注音 + 经典规范汉译 + 详细词根语法拆解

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
    explanation: '巴利语 Arahaṃ：词根 √arh（配受、值得供养），亦释为断除烦恼贼（ari + √han），堪受人天至诚敬仰',
    shortcutKey: 'A',
  },
  {
    thai: 'สัมมาสัมพุทโธ',
    romanization: 'sǎm-maa sǎm-pʰút-tʰoo',
    chinese: '正等正觉者',
    explanation: '巴利语 Sammāsambuddho：sammā（完全正实）+ saṃ-（自悟无师）+ √budh（觉悟），无师自悟、如实圆满觉悟一切诸法实相',
    shortcutKey: 'S',
  },
  {
    thai: 'สะระณัง',
    romanization: 'sàʔ-ráʔ-naŋ',
    chinese: '皈依处 / 依止庇护',
    explanation: '巴利语 Saraṇaṃ（词根 √sar 归向或 √śri 倚靠）：能令众生脱离怖畏与轮回苦海的真实安全归宿',
    shortcutKey: 'R',
  },
  {
    thai: 'วิชชาจะระณะสัมปันโน',
    romanization: 'wít-cʰaa càʔ-ráʔ-náʔ sǎm-pan-noo',
    chinese: '明行足',
    explanation: '巴利语 Vijjācaraṇasampanno：√vid（通达实相之三明八智）+ √car（清净践履之十五德行）+ saṃ-√pad（圆满具足）',
    shortcutKey: 'W',
  },
  {
    thai: 'กัมมัสสะโกมหิ',
    romanization: 'kam-mát-sàʔ-koo-mìʔ',
    chinese: '以业为己有',
    explanation: '巴利语 Kammassakomhi（kamma 行为造作 + saka 自己的财产 + amhi 我是）：五思法核心，唯有自造之业真正随身',
    shortcutKey: 'K',
  },
  {
    thai: 'อัพยาปัชฌา',
    romanization: 'ʔàp-pʰáʔ-jaa-pàt-cʰaa',
    chinese: '无瞋害 / 无恼害',
    explanation: '巴利语 Abyāpajjhā（a- 无 + vi-ā-√pad 伤害压迫）：愿一切众生心中无瞋恨害人之念，亦免遭他人苦难伤害',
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

export const PALI_WORD_DICT: Record<string, PaliDictEntry> = {
  // === 礼敬三宝偈 & 敬礼世尊偈 & 三皈依 ===
  'อะระหัง': {
    ipa: 'ʔàʔ-ráʔ-hǎŋ',
    cn: '应供（断尽烦恼之圣者）',
    isCore: true,
    root: '巴利语 Arahaṃ（主格单数）：词根 √arh（配受、堪当），亦释为破烦恼贼（ari + √han），堪受世间清净供养',
    tip: '泰音诵念清亮分明：a-ra-hang（尾音鼻化 -ng 拖长）',
  },
  'สัมมาสัมพุทโธ': {
    ipa: 'sǎm-maa sǎm-pʰút-tʰoo',
    cn: '正等正觉者',
    isCore: true,
    root: '巴利语 Sammāsambuddho（主格单数）：sammā（完全正实）+ saṃ-（自悟无师）+ buddho（√budh 觉醒、觉悟者）',
    tip: 'ธ 在巴利借词中读作送气清音 /tʰ/（tho）',
  },
  'ภะคะวา': {
    ipa: 'pʰáʔ-kʰáʔ-waa',
    cn: '世尊（具六德吉祥者）',
    isCore: true,
    root: '巴利语 Bhagavā（主格单数）：词根 √bhaj（拥有、分配吉祥福德）+ -vant（具足者）；具自在、端严、名闻等吉祥德',
  },
  'พุทธัง': {
    ipa: 'pʰút-tʰaŋ',
    cn: '向佛陀（宾语）',
    isCore: true,
    root: '巴利语 Buddhaṃ（阳性宾格单数 -aṃ）：向觉悟者佛陀行礼或皈依的所对对象',
  },
  'ภะคะวันตัง': {
    ipa: 'pʰáʔ-kʰáʔ-wan-taŋ',
    cn: '向那位世尊（宾语）',
    isCore: true,
    root: '巴利语 Bhagavantaṃ（bhagavant 宾格单数 -antaṃ）：与 buddhaṃ 同位，意为「向世尊」',
  },
  'อะภิวาเทมิ': {
    ipa: 'ʔàʔ-pʰíʔ-waa-tʰee-míʔ',
    cn: '我恭敬礼拜',
    isCore: true,
    root: '巴利语 Abhivādemi（现在时第一人称单数 -mi）：abhi-（极敬、面向）+ √vad（致礼赞颂）+ -e- + -mi（我至诚顶礼）',
  },
  'สวากขาโต': {
    ipa: 'sàʔ-wàak-kʰǎa-too',
    cn: '被善巧宣说之',
    isCore: true,
    root: '巴利语 Svākkhāto（过去分词主格）：su-（善妙清晰）+ ā-（完全）+ √khyā（宣说）+ -ta（被世尊善说）；初中后善',
  },
  'ภะคะวะตา': {
    ipa: 'pʰáʔ-kʰáʔ-wáʔ-taa',
    cn: '由世尊（具格）',
    isCore: true,
    root: '巴利语 Bhagavatā（具格单数 -atā）：表示「由世尊所……（宣说）」',
  },
  'ธัมโม': {
    ipa: 'tʰam-moo',
    cn: '正法（真理实相与教法）',
    isCore: true,
    root: '巴利语 Dhammo（主格单数 -o）：词根 √dhar（维持任持不堕）；指宇宙实相真理与出离苦海之圣道',
  },
  'ธัมมัง': {
    ipa: 'tʰam-maŋ',
    cn: '向正法（宾语）',
    isCore: true,
    root: '巴利语 Dhammaṃ（宾格单数 -aṃ）：向正法礼敬或皈依的受词',
  },
  'นะมัสสามิ': {
    ipa: 'náʔ-mát-sǎa-míʔ',
    cn: '我俯首顶礼',
    isCore: true,
    root: '巴利语 Namassāmi（第一人称单数）：namas（俯首敬礼，词根 √nam 弯曲）+ -ya + -mi（我）',
  },
  'สุปะฏิปันโน': {
    ipa: 'sùʔ-pàʔ-tìʔ-pan-noo',
    cn: '善行正道者',
    isCore: true,
    root: '巴利语 Supaṭipanno（过去分词主格）：su-（善妙）+ paṭi-（朝向正道）+ √pad（行进）+ -na（循八正道善行者）',
  },
  'ภะคะวะโต': {
    ipa: 'pʰáʔ-kʰáʔ-wáʔ-too',
    cn: '世尊之（属格）',
    isCore: true,
    root: '巴利语 Bhagavato（属格单数 -ato）：修饰弟子僧团，意为「世尊的」',
  },
  'สาวะกะสังโฆ': {
    ipa: 'sǎa-wáʔ-kàʔ-sǎŋ-kʰoo',
    cn: '声闻弟子僧伽',
    isCore: true,
    root: '巴利语 Sāvakasaṅgho：sāvaka（√su 听闻修证之弟子）+ saṅgha（saṃ-√han 和合而聚之僧团）',
  },
  'สังฆัง': {
    ipa: 'sǎŋ-kʰaŋ',
    cn: '向僧伽（宾语）',
    isCore: true,
    root: '巴利语 Saṅghaṃ（宾格单数 -aṃ）：向圣弟子僧团礼拜皈依的宾语',
  },
  'นะมามิ': {
    ipa: 'náʔ-maa-míʔ',
    cn: '我恭敬礼拜',
    isCore: true,
    root: '巴利语 Namāmi（现在时第一人称单数 -mi）：词根 √nam（弯腰曲躬、归命礼敬）',
  },
  'นะโม': {
    ipa: 'náʔ-moo',
    cn: '归命礼敬（南无）',
    isCore: true,
    root: '巴利语 Namo（中性名词 namas 敬语）：词根 √nam（俯首顶礼、极谦卑之敬语）',
  },
  'ตัสสะ': {
    ipa: 'tàt-sàʔ',
    cn: '向那位（与格）',
    isCore: false,
    root: '巴利语 Tassa（指示代词 ta 与格单数）：指代「向那位（世尊）」',
  },
  'อะระหะโต': {
    ipa: 'ʔàʔ-ráʔ-hàʔ-too',
    cn: '向应供（断尽烦恼之圣者）',
    isCore: true,
    root: '巴利语 Arahato（arahant 与格单数 -to）：配合 namo 指「向那位断尽烦恼的阿罗汉」',
  },
  'สัมมาสัมพุทธัสสะ': {
    ipa: 'sǎm-maa sǎm-pʰút-tʰát-sàʔ',
    cn: '向正等正觉者（与格）',
    isCore: true,
    root: '巴利语 Sammāsambuddhassa（与格单数 -assa）：意为「向那位圆满正等觉者」',
  },
  'สะระณัง': {
    ipa: 'sàʔ-ráʔ-naŋ',
    cn: '皈依处 / 依止庇护',
    isCore: true,
    root: '巴利语 Saraṇaṃ（宾格单数）：词根 √sar（归向）或 √śri（倚靠）；破除苦难与轮回恐惧的真实庇护所',
  },
  'คัจฉามิ': {
    ipa: 'kʰát-cʰǎa-míʔ',
    cn: '我往归依（前往投靠）',
    isCore: true,
    root: '巴利语 Gacchāmi（现在时第一人称单数）：词根 √gam（走、前往）+ -āmi（我）；与 saraṇaṃ 连用指以身心皈投依止',
  },
  'ทุติยัมปิ': {
    ipa: 'tʰúʔ-tìʔ-jam-pìʔ',
    cn: '第二次亦如是（也）',
    isCore: false,
    root: '巴利语 Dutiyampi = dutiya（第二，dvi 二的序数词）+ api（也/亦）',
  },
  'ตะติยัมปิ': {
    ipa: 'tàʔ-tìʔ-jam-pìʔ',
    cn: '第三次亦如是（也）',
    isCore: false,
    root: '巴利语 Tatiyampi = tatiya（第三，ti 三的序数词）+ api（也/亦）',
  },

  // === 佛法僧随念 Itipiso ===
  'อิติปิ': {
    ipa: 'ʔìʔ-tìʔ-pìʔ',
    cn: '如是亦然 / 因是缘故',
    isCore: false,
    root: '巴利语 Itipi = iti（如是、因由）+ api（亦）；总领下文佛陀九大功德',
  },
  'โส': {
    ipa: 'sǒo',
    cn: '彼（那位世尊）',
    isCore: false,
    root: '巴利语 So（阳性主格单数代词）：指代「那位世尊」',
  },
  'วิชชาจะระณะสัมปันโน': {
    ipa: 'wít-cʰaa càʔ-ráʔ-náʔ sǎm-pan-noo',
    cn: '明行足（智慧与德行圆满）',
    isCore: true,
    root: '巴利语 Vijjā-caraṇa-sampanno：√vid（三明八智之明）+ √car（十五德行之行）+ saṃ-√pad（圆满具足）；佛第三德',
  },
  'สุคะโต': {
    ipa: 'sùʔ-kʰáʔ-too',
    cn: '善逝（善至涅槃者）',
    isCore: true,
    root: '巴利语 Sugato：su-（善妙）+ gata（√gam 善行）；善步圣道、善至涅槃、善说谛语；佛第四德',
  },
  'โลกะวิทู': {
    ipa: 'loo-kàʔ-wíʔ-tʰuu',
    cn: '世间解（彻知诸世间者）',
    isCore: true,
    root: '巴利语 Lokavidū：loka（有情/器/行三世间，√lok 显现）+ vidū（√vid 彻知通达者）；佛第五德',
  },
  'อะนุตตะโร': {
    ipa: 'ʔàʔ-nút-tàʔ-roo',
    cn: '无上士（无可超越）',
    isCore: true,
    root: '巴利语 Anuttaro：an-（无）+ uttara（更高者）；戒定慧解脱无上；佛第六德',
  },
  'ปุริสะทัมมะสาระถิ': {
    ipa: 'pùʔ-ríʔ-sàʔ-tʰam-máʔ-sǎa-ráʔ-tʰìʔ',
    cn: '调御丈夫（调伏引导士夫之导师）',
    isCore: true,
    root: '巴利语 Purisa-damma-sārathi：purisa（士夫）+ damma（√dam 堪受调伏者）+ sārathi（驾车引航导师）；佛第七德',
    tip: '最善于以无碍方便引导调伏桀骜不驯之众生入于正道',
  },
  'สัตถา': {
    ipa: 'sàt-tʰǎa',
    cn: '导师（大导师）',
    isCore: true,
    root: '巴利语 Satthā（主格单数）：词根 √sās（训诫教导）；指引解脱大道之大导师；佛第八德前部',
  },
  'เทวะมะนุสสานัง': {
    ipa: 'tʰee-wáʔ-máʔ-nút-sǎa-naŋ',
    cn: '诸天神与人类的（属格复数）',
    isCore: true,
    root: '巴利语 Deva-manussānaṃ（属格复数 -ānaṃ）：deva（天神）+ manussa（人类）；与 Satthā 连为「天人师」',
  },
  'พุทโธ': {
    ipa: 'pʰút-tʰoo',
    cn: '佛陀（自觉觉他者）',
    isCore: true,
    root: '巴利语 Buddho（主格单数）：词根 √budh（觉醒、彻悟）；自觉且能觉悟世间众生；佛第九德',
  },
  'ภะคะวาติ': {
    ipa: 'pʰáʔ-kʰáʔ-waa-tìʔ',
    cn: '世尊，如是赞叹！',
    isCore: true,
    root: '巴利语 Bhagavāti = bhagavā（世尊）+ iti（如是叹赞结语）；结束佛陀九德随念',
  },

  // === 法随念 ธัมมาภิถุติ ===
  'สันทิฏฐิโก': {
    ipa: 'sǎn-tìt-tʰìʔ-koo',
    cn: '自证可见的（自心验见）',
    isCore: true,
    root: '巴利语 Sandiṭṭhiko：saṃ-√dis（亲眼验见）+ -ika；非道听途说，实修者能当下自心体验验证；法第二德',
  },
  'อะกาลิโก': {
    ipa: 'ʔàʔ-kaa-líʔ-koo',
    cn: '超越时节的（即时见效）',
    isCore: true,
    root: '巴利语 Akāliko：a-（无）+ kāla（时节跨度）+ -ika；因果相随，当下灭除热恼，无时间阻隔；法第三德',
  },
  'เอหิปัสสิโก': {
    ipa: 'ʔee-hìʔ-pàt-sìʔ-koo',
    cn: '堪邀来验的（可请来看）',
    isCore: true,
    root: '巴利语 Ehipassiko：ehi（来吧！）+ passa（看吧！√pas）+ -ika；光明磊落经得起任何人检视检验；法第四德',
  },
  'โอปะนะยิโก': {
    ipa: 'ʔoo-pàʔ-náʔ-jíʔ-koo',
    cn: '导向自心的（引向解脱）',
    isCore: true,
    root: '巴利语 Opanayiko：upa-√nī（往内引入、引向）+ -ika；值得请入自心修持，步步导向清凉解脱；法第五德',
  },
  'ปัจจัตตัง': {
    ipa: 'pàt-càt-taŋ',
    cn: '各自亲身证知',
    isCore: true,
    root: '巴利语 Paccattaṃ：paṭi-（向着）+ atta（各自自己）；如人饮水冷暖自知；法第六德前部',
  },
  'เวทิตัพโพ': {
    ipa: 'wee-tʰíʔ-tàp-pʰoo',
    cn: '应当被证知',
    isCore: true,
    root: '巴利语 Veditabbo（义务分词）：词根 √vid（体验知晓）+ -tabba（应当被……证知的）',
  },
  'วิญญูหีติ': {
    ipa: 'win-juu-hǐi-tìʔ',
    cn: '由诸智者所各自证知，如是赞叹',
    isCore: true,
    root: '巴利语 Viññūhīti = viññūhi（vi-√ñā 具有明辨智慧之诸明白人，具格复数 -hi）+ iti（如是总结赞叹）',
  },

  // === 僧随念 สังฆาภิถุติ ===
  'อุชุปะฏิปันโน': {
    ipa: 'ʔùʔ-cʰúʔ-pàʔ-tìʔ-pan-noo',
    cn: '正直行道者（直循中道）',
    isCore: true,
    root: '巴利语 Ujupaṭipanno：uju（正直无曲）+ paṭi-√pad（行进）；直心坦荡修行，僧第二德',
  },
  'ญายะปะฏิปันโน': {
    ipa: 'jaa-júʔ-pàʔ-tìʔ-pan-noo',
    cn: '如理行道者（向涅槃而行）',
    isCore: true,
    root: '巴利语 Ñāyapaṭipanno：ñāya（四谛实相正理，√ñā 智慧）+ paṭi-√pad；依灭苦正理而行，僧第三德',
  },
  'สามีจิปะฏิปันโน': {
    ipa: 'sǎa-mii-cìʔ-pàʔ-tìʔ-pan-noo',
    cn: '顺法行道者（威仪妥当）',
    isCore: true,
    root: '巴利语 Sāmīcipaṭipanno：sāmīci（合宜得体、受人敬顺）+ paṭi-√pad；日常威仪让人安心顺法，僧第四德',
  },
  'ยะทิทัง': {
    ipa: 'jáʔ-tʰíʔ-tʰaŋ',
    cn: '亦即 / 即是',
    isCore: false,
    root: '巴利语 Yadidaṃ = yad（哪一个）+ idaṃ（这一个）；引出具体对象「即是说」',
  },
  'จัตตาริ': {
    ipa: 'càt-taa-ríʔ',
    cn: '四',
    isCore: false,
    root: '巴利语 Cattāri（数词 4 中性主格）：指初果、二果、三果、四果四双圣位',
  },
  'ปุริสะยุคานิ': {
    ipa: 'pùʔ-ríʔ-sàʔ-júʔ-kʰaa-níʔ',
    cn: '双 / 对（四双道果圣贤）',
    isCore: true,
    root: '巴利语 Purisayugāni：purisa（士夫）+ yuga（双、配对，√yuj 配对）；指四双圣人',
  },
  'อัฏฐะ': {
    ipa: 'ʔàt-tʰàʔ',
    cn: '八',
    isCore: false,
    root: '巴利语 Aṭṭha（数词 8）：指四向四果合共八种深度的修行贤圣',
  },
  'ปุริสะปุคคะลา': {
    ipa: 'pùʔ-ríʔ-sàʔ-pùk-kʰáʔ-laa',
    cn: '辈贤圣僧（圣者个体）',
    isCore: true,
    root: '巴利语 Purisapuggalā：purisa（人）+ puggala（个体、修行圣人）；即八辈圣贤',
  },
  'เอสะ': {
    ipa: 'ʔee-sàʔ',
    cn: '此（圣弟子僧伽）',
    isCore: false,
    root: '巴利语 Esa（指示代词阳性主格）：指代上述四双八辈圣贤僧团',
  },
  'อาหุเนยโย': {
    ipa: 'ʔaa-hùʔ-nee-joo',
    cn: '应受远道携物供养者',
    isCore: true,
    root: '巴利语 Āhuneyyo：ā-√hu（奉献祭供）+ -eyya（值得受……者）；堪受专程携物供养；僧第五德',
  },
  'ปาหุเนยโย': {
    ipa: 'paa-hùʔ-nee-joo',
    cn: '应受尊贵贵宾般款待者',
    isCore: true,
    root: '巴利语 Pāhuneyyo：pāhuṇa（远道尊客贵宾）+ -eyya；堪受最崇高之热情礼遇款待；僧第六德',
  },
  'ทักขิเณยโย': {
    ipa: 'tʰák-kʰìʔ-nee-joo',
    cn: '应受布施得大福报者',
    isCore: true,
    root: '巴利语 Dakkhiṇeyyo：dakkhiṇā（纯净信施施物）+ -eyya；堪受布施并令施者获大福报；僧第七德',
  },
  'อัญชะลี': {
    ipa: 'ʔan-cʰáʔ-lii',
    cn: '双手合掌礼敬',
    isCore: true,
    root: '巴利语 Añjali（合十礼）：双手合十置于胸前或眉间致敬',
  },
  'กะระณีโย': {
    ipa: 'kàʔ-ráʔ-nee-joo',
    cn: '应受众人合掌礼敬者',
    isCore: true,
    root: '巴利语 Karaṇīyo（义务分词）：词根 √kar（做）+ -anīya（应当被……施予礼敬的）；僧第八德',
  },
  'อะนุตตะรัง': {
    ipa: 'ʔàʔ-nút-tàʔ-raŋ',
    cn: '无上之（至高无上）',
    isCore: true,
    root: '巴利语 Anuttaraṃ（中性主格）：an-（无）+ uttara（更高者）；无可比拟的顶级品质',
  },
  'ปุญญักเขตตัง': {
    ipa: 'pun-ják-kʰèet-taŋ',
    cn: '福田（福德之良田）',
    isCore: true,
    root: '巴利语 Puññakkhettaṃ：puñña（清净善福功德）+ khetta（良田，√kṣi 居住播种生息处）；僧第九德',
  },
  'โลกัสสาติ': {
    ipa: 'loo-kàt-sǎa-tìʔ',
    cn: '世间之，如是赞叹！',
    isCore: true,
    root: '巴利语 Lokassāti = lokassa（世间的，属格）+ iti（如是赞叹）；僧随念圆满',
  },

  // === 五常省思 อภิณหปัจจเวกขณปาฐะ ===
  'อะภิณหะปัจจะเวกขะณะปาฐัง': {
    ipa: 'ʔàʔ-pʰin-hàʔ-pàt-càʔ-wêek-kʰàʔ-náʔ-paa-tʰǎŋ',
    cn: '五常省思诵篇（每日省察之法）',
    isCore: true,
    root: '巴利语 Abhiṇhapaccavekkhaṇapāṭhaṃ：abhiṇha（常常/反复）+ paccavekkhaṇa（paṭi-ava-√ikkh 回顾省思）+ pāṭha（√paṭh 念诵篇章）',
  },
  'ชะราธัมโมมหิ': {
    ipa: 'cʰáʔ-raa-tʰam-moo-mìʔ',
    cn: '我是以衰老为法性者',
    isCore: true,
    root: '巴利语 Jarādhammomhi = jarā（√jar 磨损消耗、衰老）+ dhammo（具有……自然规律属性者）+ amhi（我是）',
  },
  'ชะรัง': {
    ipa: 'cʰáʔ-raŋ',
    cn: '向衰老（衰老之法）',
    isCore: true,
    root: '巴利语 Jaraṃ（宾格单数）：衰老磨损之自然过程',
  },
  'อะนะตีโต': {
    ipa: 'ʔàʔ-náʔ-tii-too',
    cn: '无法超越 / 不能跨过',
    isCore: true,
    root: '巴利语 Anatīto：an-（不、不能）+ atīta（ati-√i 跨越走过、躲脱超越）',
  },
  'พะยาธิธัมโมมหิ': {
    ipa: 'pʰáʔ-jaa-tʰíʔ-tʰam-moo-mìʔ',
    cn: '我是以疾病为法性者',
    isCore: true,
    root: '巴利语 Byādhidhammomhi = byādhi（vi-ā-√dhā 身体四大违和出毛病、病痛）+ dhammo + amhi',
  },
  'พะยาธิง': {
    ipa: 'pʰáʔ-jaa-tʰiŋ',
    cn: '向疾病（病患之痛）',
    isCore: true,
    root: '巴利语 Byādhiṃ（宾格单数）：疾病、身体各种病患苦难',
  },
  'มะระณะธัมโมมหิ': {
    ipa: 'máʔ-ráʔ-náʔ-tʰam-moo-mìʔ',
    cn: '我是以死亡为法性者',
    isCore: true,
    root: '巴利语 Maraṇadhammomhi = maraṇa（√mar 死亡气绝、生命终结）+ dhammo + amhi',
  },
  'มะระณัง': {
    ipa: 'máʔ-ráʔ-naŋ',
    cn: '向死亡（死亡之法）',
    isCore: true,
    root: '巴利语 Maraṇaṃ（宾格单数）：肉体机能终结与死亡',
  },
  'สัพเพหิ': {
    ipa: 'sàp-pʰee-hìʔ',
    cn: '由一切 / 与一切',
    isCore: false,
    root: '巴利语 Sabbehi（具格/夺格复数）：与全部所有的……分离',
  },
  'เม': {
    ipa: 'mee',
    cn: '我的 / 由我',
    isCore: false,
    root: '巴利语 Me（第一人称代词属格单数）：属于我、由我',
  },
  'ปิเยหิ': {
    ipa: 'pìʔ-jee-hìʔ',
    cn: '所喜爱悦意者',
    isCore: true,
    root: '巴利语 Piyehi（具格复数）：词根 √prī（喜爱、钟爱、舍不得之人与事物）',
  },
  'มะนาเปหิ': {
    ipa: 'máʔ-naa-pee-hìʔ',
    cn: '所合意者',
    isCore: true,
    root: '巴利语 Manāpehi（具格复数）：manas（心意）+ √āp（合拍顺意、适悦可心）',
  },
  'นานาภาโว': {
    ipa: 'naa-naa-pʰaa-woo',
    cn: '离散 / 各自分散',
    isCore: true,
    root: '巴利语 Nānābhāvo：nānā（各自分散差异）+ bhāva（√bhū 存在状态、演变变化）',
  },
  'วินาภาโว': {
    ipa: 'wíʔ-naa-pʰaa-woo',
    cn: '永别 / 彻底分离',
    isCore: true,
    root: '巴利语 Vinābhāvo：vinā（脱离、彻底分离）+ bhāva（存在状态）；揭示爱别离苦',
  },
  'กัมมัสสะโกมหิ': {
    ipa: 'kam-mát-sàʔ-koo-mìʔ',
    cn: '我以业为己有者',
    isCore: true,
    root: '巴利语 Kammassakomhi = kamma（身口意造作之业）+ saka（自己的所有物财产）+ amhi（我是）',
  },
  'กัมมะทายาโท': {
    ipa: 'kam-máʔ-tʰaa-jaa-tʰoo',
    cn: '为业之继承者',
    isCore: true,
    root: '巴利语 Kammadāyādo：kamma（业）+ dāyāda（dāya 遗产馈赠 + √dā 继承人）；善恶果报自作自受',
  },
  'กัมมะโยนิ': {
    ipa: 'kam-máʔ-joo-níʔ',
    cn: '以业为生处渊源',
    isCore: true,
    root: '巴利语 Kammayoni：kamma（业）+ yoni（生殖母胎、受生来源）；生命随自身业力投生流转',
  },
  'กัมมะพันธุ': {
    ipa: 'kam-máʔ-pʰan-tʰúʔ',
    cn: '以业为亲眷眷属',
    isCore: true,
    root: '巴利语 Kammabandhu：kamma（业）+ bandhu（√bandh 捆绑系缚在一起的血脉亲眷）',
  },
  'กัมมะปะฏิสะระโณ': {
    ipa: 'kam-máʔ-pàʔ-tìʔ-sàʔ-ráʔ-noo',
    cn: '以业为最终依归',
    isCore: true,
    root: '巴利语 Kammapaṭisaraṇo：kamma（业）+ paṭisaraṇa（paṭi-√sar 最终投靠与依止庇护所）',
  },
  'ยัง': {
    ipa: 'jaŋ',
    cn: '凡所 / 无论何者',
    isCore: false,
    root: '巴利语 Yaṃ（中性关系代词单数）：无论任何、凡所造作的……',
  },
  'กัมมัง': {
    ipa: 'kam-maŋ',
    cn: '业（行为造作）',
    isCore: true,
    root: '巴利语 Kammaṃ（宾格单数）：词根 √kar（造作行动、做出行为）',
  },
  'กะริสสามิ': {
    ipa: 'kàʔ-rít-sǎa-míʔ',
    cn: '我将造作',
    isCore: true,
    root: '巴利语 Karissāmi（将来时第一人称单数 -ssāmi）：词根 √kar（做）；「凡我未来将要造作的」',
  },
  'กัลยาณัง': {
    ipa: 'kan-láʔ-jaa-naŋ',
    cn: '善业（纯善之业）',
    isCore: true,
    root: '巴利语 Kalyāṇaṃ：美好的、纯善纯良的身口意行为造作',
  },
  'วา': {
    ipa: 'waa',
    cn: '或者 / 或是',
    isCore: false,
    root: '巴利语 Vā（连词）：或者、抑或',
  },
  'ปาปะกัง': {
    ipa: 'paa-pàʔ-kàŋ',
    cn: '恶业（恶劣之业）',
    isCore: true,
    root: '巴利语 Pāpakaṃ：恶劣有害的、带给自他痛苦的行为造作',
  },
  'ภะวิสสามิ': {
    ipa: 'pʰáʔ-wít-sǎa-míʔ',
    cn: '我必将成为',
    isCore: true,
    root: '巴利语 Bhavissāmi（将来时第一人称单数）：词根 √bhū（成为、演变产生）；「我必定要成为」',
  },
  'เอวัง': {
    ipa: 'ʔee-waŋ',
    cn: '如是 / 这样',
    isCore: false,
    root: '巴利语 Evaṃ（副词）：如是、这样、如此这般',
  },
  'อัมเหหิ': {
    ipa: 'ʔam-hěe-hìʔ',
    cn: '我等 / 由我们大家',
    isCore: false,
    root: '巴利语 Amhehi（第一人称复数具格）：由我等众人、我们大家',
  },
  'อะภิณหัง': {
    ipa: 'ʔàʔ-pʰin-hǎŋ',
    cn: '常常 / 恒常',
    isCore: true,
    root: '巴利语 Abhiṇhaṃ（副词）：常常、反复不断地在心头观照省察',
  },
  'ปัจจะเวกขิตัพพัง': {
    ipa: 'pàt-càʔ-wêek-kʰìʔ-tàp-pʰaŋ',
    cn: '应当常常省思',
    isCore: true,
    root: '巴利语 Paccavekkhitabbaṃ（义务分词）：paṭi-ava-√ikkh（回头仔细观察反思）+ -tabba（应当被……审察的）',
  },

  // === 隆波 · 慈悲喜舍篇 ===
  'อะหัง': {
    ipa: 'ʔàʔ-hǎŋ',
    cn: '我（自身）',
    isCore: false,
    root: '巴利语 Ahaṃ（第一人称单数主格）：我、我自己',
  },
  'สุขิโต': {
    ipa: 'sùʔ-kʰìʔ-too',
    cn: '安乐幸福的',
    isCore: true,
    root: '巴利语 Sukhito（阳性主格单数）：sukha（安乐，词根 √sukh）+ -ita；处于安乐祥和之中',
  },
  'โหมิ': {
    ipa: 'hǒo-míʔ',
    cn: '愿我获得 / 愿我成为',
    isCore: true,
    root: '巴利语 Homi（祈愿/现在时第一人称单数）：词根 √bhū/hū（成为、演变）；表达自修慈心之愿',
  },
  'นิททุกโข': {
    ipa: 'nít-túk-kʰǒo',
    cn: '远离痛苦的',
    isCore: true,
    root: '巴利语 Niddukkho：niḥ-（离开、免除）+ dukkha（痛苦窘迫阻滞，√duh/duṣ）',
  },
  'อะเวโร': {
    ipa: 'ʔàʔ-wee-roo',
    cn: '无有怨敌仇隙的',
    isCore: true,
    root: '巴利语 Avero：a-（无）+ vera（仇敌对立怨隙）；不结怨于人，亦无仇敌对立',
  },
  'อัพยาปัชโฌ': {
    ipa: 'ʔàp-pʰáʔ-jaa-pàt-cʰoo',
    cn: '无瞋害与恼害的',
    isCore: true,
    root: '巴利语 Abyāpajjho：a-（无）+ vi-ā-√pad（伤害压迫打击）；不起害人之念，亦免遭他人迫害',
  },
  'อะนีโฆ': {
    ipa: 'ʔàʔ-nii-kʰǒo',
    cn: '无忧恼逼迫的',
    isCore: true,
    root: '巴利语 Anīgho：an-（无）+ īgha（内心的焦虑逼迫与身体的病痛折磨）',
  },
  'สุขี': {
    ipa: 'sùʔ-kʰǐi',
    cn: '安乐之人（身心安泰）',
    isCore: true,
    root: '巴利语 Sukhī（具备词缀 -in 阳性主格）：常保身心安乐之人',
  },
  'อัตตานัง': {
    ipa: 'ʔàt-taa-naŋ',
    cn: '自己（身心自身）',
    isCore: true,
    root: '巴利语 Attānaṃ（atta 宾格单数）：自己、自身的身心',
  },
  'ปะริหะรามิ': {
    ipa: 'pàʔ-ríʔ-hàʔ-raa-míʔ',
    cn: '我善自护持照顾',
    isCore: true,
    root: '巴利语 Pariharāmi（现在时第一人称单数）：pari-（围绕周全）+ √har（携带看护照顾）+ -āmi（我善自护持）',
  },
  'สัพเพ': {
    ipa: 'sàp-pʰee',
    cn: '一切全部',
    isCore: false,
    root: '巴利语 Sabbe（阳性复数主格）：所有的、一切全部的',
  },
  'สัตตา': {
    ipa: 'sàt-taa',
    cn: '众生（有情生命）',
    isCore: true,
    root: '巴利语 Sattā（阳性主格复数）：词根 √sañj（黏著执取生命存在者）；一切有情众生',
  },
  'สุขิตา': {
    ipa: 'sùʔ-kʰìʔ-taa',
    cn: '安乐幸福的（复数）',
    isCore: true,
    root: '巴利语 Sukhitā（复数主格）：充盈着安宁与快乐的众生',
  },
  'โหนตุ': {
    ipa: 'hǒon-tùʔ',
    cn: '愿他们成为 / 皆得……',
    isCore: true,
    root: '巴利语 Hontu（第三人称复数祈使式/祈愿式）：词根 √bhū/hū（成为）；愿彼等全部成为……',
  },
  'อะเวรา': {
    ipa: 'ʔàʔ-wee-raa',
    cn: '皆无怨敌仇隙（复数）',
    isCore: true,
    root: '巴利语 Averā（复数主格）：解开冤仇、不再互相结下对立与仇隙',
  },
  'อัพยาปัชฌา': {
    ipa: 'ʔàp-pʰáʔ-jaa-pàt-cʰaa',
    cn: '皆无瞋害与逼迫（复数）',
    isCore: true,
    root: '巴利语 Abyāpajjhā（复数主格）：心中无害人瞋恚，亦不遭任何凶难伤害',
  },
  'อะนีฆา': {
    ipa: 'ʔàʔ-nii-kʰaa',
    cn: '皆无忧恼苦迫（复数）',
    isCore: true,
    root: '巴利语 Anīghā（复数主格）：远离身体苦难逼迫与心头愁苦',
  },
  'ปะริหะรันตุ': {
    ipa: 'pàʔ-ríʔ-hàʔ-ran-tùʔ',
    cn: '善自护持己身（复数）',
    isCore: true,
    root: '巴利语 Pariharantu（第三人称复数命令祈使式）：愿所有人都能妥善保重护持自己',
  },
  'สัพพะทุกขา': {
    ipa: 'sàp-pʰáʔ-túk-kʰǎa',
    cn: '从一切痛苦中（离格）',
    isCore: true,
    root: '巴利语 Sabbadukkhā（夺格/离格单数 -ā）：sabba（一切）+ dukkha（痛苦）；表示从一切苦难中脱离',
  },
  'ปะมุจจันตุ': {
    ipa: 'pàʔ-mút-can-tùʔ',
    cn: '愿彻底解脱出来',
    isCore: true,
    root: '巴利语 Pamuccantu（第三人称复数祈使式）：pa-（彻底地）+ √muc（释放解开解脱）+ -antu',
  },
  'ลัทธะสัมปัตติโต': {
    ipa: 'lát-tʰáʔ-sǎm-pàt-tìʔ-too',
    cn: '从已获得之善福圆满中',
    isCore: true,
    root: '巴利语 Laddhasampattito（离格词尾 -to）：laddha（√labh 已经得到的）+ sampatti（幸福繁荣福报条件）',
  },
  'มา': {
    ipa: 'maa',
    cn: '千万莫要 / 勿',
    isCore: false,
    root: '巴利语 Mā（否定祈使副词）：千万莫要、不要',
  },
  'วิคัจฉันตุ': {
    ipa: 'wíʔ-kàt-cʰǎn-tùʔ',
    cn: '愿勿散失离去',
    isCore: true,
    root: '巴利语 Vigacchantu（复数祈使式）：vi-（分离散失）+ √gam（走掉离开）+ -antu',
  },
  'กัมมัสสะกา': {
    ipa: 'kam-mát-sàʔ-kaa',
    cn: '皆以业为己有者（复数）',
    isCore: true,
    root: '巴利语 Kammassakā（复数主格）：kamma + saka（各自以自己的行为作为拥有物）',
  },
  'กัมมะทายาทา': {
    ipa: 'kam-máʔ-tʰaa-jaa-tʰaa',
    cn: '皆为业之继承者（复数）',
    isCore: true,
    root: '巴利语 Kammadāyādā（复数主格）：众生皆是自己行为后果的承受者与继承人',
  },
  'กัมมะปะฏิสะระณา': {
    ipa: 'kam-máʔ-pàʔ-tìʔ-sàʔ-ráʔ-naa',
    cn: '皆以业为依归（复数）',
    isCore: true,
    root: '巴利语 Kammapaṭisaraṇā（复数主格）：无论走到哪里，唯有自业作为最后的真实依靠',
  },
  'กะริสสันติ': {
    ipa: 'kàʔ-rít-sǎn-tìʔ',
    cn: '他们将造作',
    isCore: true,
    root: '巴利语 Karissanti（将来时第三人称复数）：词根 √kar（造作、做出行为）',
  },
  'ทายาทา': {
    ipa: 'tʰaa-jaa-tʰaa',
    cn: '继承承受者（复数）',
    isCore: true,
    root: '巴利语 Dāyādā（复数主格）：承受好坏果报的继承人',
  },
  'ทายาโท': {
    ipa: 'tʰaa-jaa-tʰoo',
    cn: '继承承受者（单数）',
    isCore: true,
    root: '巴利语 Dāyādo（主格单数）：dāya（遗产、馈赠）+ √dā（承受接纳）；指自己行为后果的继承人',
  },
  'ภะวิสสันติ': {
    ipa: 'pʰáʔ-wít-sǎn-tìʔ',
    cn: '他们必将成为',
    isCore: true,
    root: '巴利语 Bhavissanti（将来时第三人称复数）：词根 √bhū（成为、演变产生）；「他们必将成为……」',
  },
  'สะทา': {
    ipa: 'sàʔ-tʰaa',
    cn: '恒常 / 永远',
    isCore: false,
    root: '巴利语 Sadā（副词）：常常、恒常、永远',
  },
  'สุขะชีวิโน': {
    ipa: 'sùʔ-kʰáʔ-cʰii-wíʔ-noo',
    cn: '安乐生活者（复数）',
    isCore: true,
    root: '巴利语 Sukhajīvino（复数主格）：sukha（安乐）+ jīvin（词根 √jīv 生活度日之人们）',
  },
  'กะตัง': {
    ipa: 'kàʔ-taŋ',
    cn: '已造作修习之',
    isCore: true,
    root: '巴利语 Kataṃ（过去分词中性单数）：词根 √kar（造作修持完成）；「我所修习造下的」',
  },
  'ปุญญะผะลัง': {
    ipa: 'pun-júʔ-pʰàʔ-laŋ',
    cn: '诸功德果报',
    isCore: true,
    root: '巴利语 Puññaphalaṃ：puñña（清净善福功德）+ phala（实实在在的果实回报）',
  },
  'มัยหัง': {
    ipa: 'mǎj-haŋ',
    cn: '我的 / 由我',
    isCore: false,
    root: '巴利语 Mayhaṃ（第一人称代词与格/属格单数）：我的、属于我所修集的',
  },
  'ภาคี': {
    ipa: 'pʰaa-kʰii',
    cn: '分享者 / 有份者',
    isCore: true,
    root: '巴利语 Bhāgī（阳性主格复数）：词根 √bhaj（分配、分享）+ -in；共同分享善福者',
  },
  'ภะวันตุ': {
    ipa: 'pʰáʔ-wan-tùʔ',
    cn: '愿他们成为',
    isCore: true,
    root: '巴利语 Bhavantu（第三人称复数祈使式）：词根 √bhū（成为）；愿所有人都能共同成为……',
  },
  'เต': {
    ipa: 'tee',
    cn: '彼等众生（他们大家）',
    isCore: false,
    root: '巴利语 Te（指示代词阳性主格复数）：彼等众生、他们大家',
  },

  // === 纯正泰语祝福回向词（非巴利借词注音） ===
  'ขอ': { ipa: 'kʰɔ̌ɔ', cn: '愿 / 祈请', isCore: false },
  'ปวง': { ipa: 'puaŋ', cn: '全体 / 一切诸', isCore: false },
  'สัตว์': { ipa: 'sàt', cn: '众生 / 有情生命', isCore: true, root: '借自巴利语 Satta（活着的生命众生）' },
  'ทั้งหลาย': { ipa: 'tʰáŋ-lǎaj', cn: '诸 / 全部一切', isCore: false },
  'จง': { ipa: 'coŋ', cn: '愿其 / 当（祈愿助词）', isCore: false },
  'เป็น': { ipa: 'pen', cn: '成为 / 是', isCore: false },
  'ผู้': { ipa: 'pʰûu', cn: '……者（人/众生）', isCore: false },
  'ไม่มี': { ipa: 'mâj mii', cn: '无有 / 没有', isCore: false },
  'เวร': { ipa: 'ween', cn: '怨敌 / 仇怨', isCore: true, root: '借自巴利语 Vera（怨恨仇敌）' },
  'ต่อกัน': { ipa: 'tɔ̀ɔ kan', cn: '彼此互相', isCore: false },
  'ดำรงชีพ': { ipa: 'dam-roŋ cʰîip', cn: '度日 / 维持生命生活', isCore: false },
  'อยู่': { ipa: 'jùu', cn: '处于 / 安住', isCore: false },
  'เป็นสุข': { ipa: 'pen sùk', cn: '安乐幸福', isCore: true },
  'ทุกเมื่อ': { ipa: 'tʰúk mɯ̂a', cn: '时时刻刻 / 恒常', isCore: false },
  'เถิด': { ipa: 'tʰə̀ət', cn: '吧（恭敬祈愿助词）', isCore: false },
  'ทั้งสิ้น': { ipa: 'tʰáŋ sîn', cn: '悉皆全部 / 无一遗漏', isCore: false },
  'นั้น': { ipa: 'nán', cn: '那 / 彼等', isCore: false },
  'มีส่วน': { ipa: 'mii sùan', cn: '有份 / 共同参与', isCore: false },
  'ได้': { ipa: 'dâj', cn: '得以 / 能够', isCore: false },
  'เสวย': { ipa: 'sà-wə̌əj', cn: '受用 / 享用', isCore: true },
  'ผลบุญ': { ipa: 'pʰǒn-bun', cn: '福德果报', isCore: true, root: '巴利复合词 Phala（果报）+ Puñña（福德功德）' },
  'อัน': { ipa: 'ʔan', cn: '所……之（关系连词）', isCore: false },
  'ข้าพเจ้า': { ipa: 'kʰâa-pʰá-câw', cn: '我 / 弟子（正式谦称）', isCore: false },
  'บำเพ็ญ': { ipa: 'bam-pʰen', cn: '修持 / 奉行累积', isCore: true },
  'แล้ว': { ipa: 'lɛ́ɛw', cn: '已经 / 圆满', isCore: false },
  'เทอญ': { ipa: 'tʰəən', cn: '愿成如是（庄严回向结句词）', isCore: false },
};

export interface RawChantingCue {
  id: number;
  start: number;
  end: number;
  activeSpan?: number;
  words: string[];
  chinese: string;
  dhammaNote: string;
}

export function fmtClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function extractPaliWordFromRoot(root?: string): string | undefined {
  if (!root) return undefined;
  const m = root.match(/^巴利语\s+([A-Za-zāīūṭḍṇṅñṃṁśṣḥĀĪŪṬḌṆṄÑṂṀ-]+)/);
  if (!m?.[1]) return undefined;
  return m[1].replace(/^-+|-+$/g, '').trim() || undefined;
}

export function buildWordsWithPreciseKaraoke(
  lineId: number,
  wordTexts: string[],
  activeDurationSec: number
): { words: WordToken[]; lineRomanization: string; linePali?: string } {
  const weights = wordTexts.map((w, idx) => {
    const entry = PALI_WORD_DICT[w];
    const ipa = entry?.ipa || w;
    const syllables = ipa.split(/[\s\-]+/).filter(Boolean).length;
    const isLastWord = idx === wordTexts.length - 1;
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

export const RAW_CHANTING_CUES: RawChantingCue[] = [
  // ================= Part 1: 礼敬三宝偈 คำบูชาพระรัตนตรัย（00:13 – 01:07） =================
  {
    id: 1,
    start: 13,
    end: 22,
    activeSpan: 8.5,
    words: ['อะระหัง', 'สัมมาสัมพุทโธ', 'ภะคะวา'],
    chinese: '【礼敬三宝偈 · 礼佛】世尊是应供（已断尽一切烦恼杂染）、正等正觉者、具足福慧之尊；',
    dhammaNote:
      '【词根拆解】Arahaṃ ← 词根 √arh（配受、堪受供养），亦释为断除烦恼贼（ari + √han）；sammā-sambuddho ← sammā（完全正实）+ saṃ-（自悟无师）+ √budh（觉醒、觉悟）+ -ta（圆满正等正觉）；bhagavā ← √bhaj（拥有、分配吉祥法财）+ -vant（具足福慧胜德者）。',
  },
  {
    id: 2,
    start: 23,
    end: 34,
    activeSpan: 8.0,
    words: ['พุทธัง', 'ภะคะวันตัง', 'อะภิวาเทมิ'],
    chinese: '我向那位世尊佛陀，至诚恭敬顶礼。（一拜）',
    dhammaNote:
      '【词根拆解】buddhaṃ / bhagavantaṃ（阳性宾格单数 -aṃ，表示礼敬所对之境）；abhivādemi ← abhi-（至诚面向）+ √vad（致礼赞颂）+ -e- + -mi（第一人称单数：我恭敬顶礼）。唱毕第一拜。',
  },
  {
    id: 3,
    start: 35,
    end: 42,
    activeSpan: 6.5,
    words: ['สวากขาโต', 'ภะคะวะตา', 'ธัมโม'],
    chinese: '【礼法】由世尊所善巧宣说之正法（初善、中善、后善，义理完备）；',
    dhammaNote:
      '【词根拆解】svākkhāto ← su-（善妙、清晰）+ ā-（完全）+ √khyā（宣说、开显）+ -ta（被世尊善说）；bhagavatā（具格单数 -atā：由世尊）；dhammo ← √dhar（维持、任持不堕，宇宙真理规律）。',
  },
  {
    id: 4,
    start: 43,
    end: 51,
    activeSpan: 7.0,
    words: ['ธัมมัง', 'นะมัสสามิ'],
    chinese: '我至诚俯首顶礼正法。（二拜）',
    dhammaNote:
      '【词根拆解】dhammaṃ（向正法，宾格单数 -aṃ）；namassāmi ← namas（弯腰俯首致意，词根 √nam）+ -ya + -mi（我）。唱毕第二拜。',
  },
  {
    id: 5,
    start: 52,
    end: 60,
    activeSpan: 7.5,
    words: ['สุปะฏิปันโน', 'ภะคะวะโต', 'สาวะกะสังโฆ'],
    chinese: '【礼僧】世尊之声闻圣弟子僧伽，乃善行正道者（依八正道稳健修证）；',
    dhammaNote:
      '【词根拆解】supaṭipanno ← su-（善妙）+ paṭi-（朝向正道）+ √pad（行进、踏践）+ -na（善行者）；sāvakasaṅgho ← sāvaka（√su 听闻教导的亲近弟子）+ saṅgha（saṃ-√han 和合而聚的僧团）。',
  },
  {
    id: 6,
    start: 61,
    end: 70,
    activeSpan: 8.0,
    words: ['สังฆัง', 'นะมามิ'],
    chinese: '我至诚恭敬顶礼僧伽。（三拜）',
    dhammaNote:
      '【词根拆解】saṅghaṃ（向僧伽，宾格单数 -aṃ）；namāmi ← √nam（弯腰顶礼）+ -āmi（我）。唱毕第三拜，礼敬三宝圆满。',
  },

  // ================= Part 2: 礼敬世尊偈 & 三皈依（01:10 – 03:04） =================
  {
    id: 7,
    start: 70,
    end: 84,
    activeSpan: 13.0,
    words: ['นะโม', 'ตัสสะ', 'ภะคะวะโต', 'อะระหะโต', 'สัมมาสัมพุทธัสสะ'],
    chinese: '【礼敬世尊偈 · 第1遍】礼敬那位世尊、应供、正等正觉者！',
    dhammaNote:
      '【词根拆解】namo ← √nam（俯首敬礼、南无）；tassa（向那位，与格）；bhagavato / arahato / sammā-sambuddhassa 均为与格词尾 -to / -assa，意为「向那位世尊、应受供养者、圆满正等正觉者」。',
  },
  {
    id: 8,
    start: 84,
    end: 96,
    activeSpan: 11.0,
    words: ['นะโม', 'ตัสสะ', 'ภะคะวะโต', 'อะระหะโต', 'สัมมาสัมพุทธัสสะ'],
    chinese: '【第2遍】礼敬那位世尊、应供、正等正觉者！',
    dhammaNote: '【第2遍礼敬】重复礼敬世尊，以此收摄身心，让杂念渐渐沉静安止。',
  },
  {
    id: 9,
    start: 96,
    end: 108,
    activeSpan: 11.5,
    words: ['นะโม', 'ตัสสะ', 'ภะคะวะโต', 'อะระหะโต', 'สัมมาสัมพุทธัสสะ'],
    chinese: '【第3遍】礼敬那位世尊、应供、正等正觉者！',
    dhammaNote: '【第3遍礼敬】身口意三业至诚礼敬世尊圆满，紧接着进入三皈依。',
  },
  {
    id: 10,
    start: 109,
    end: 115,
    activeSpan: 5.5,
    words: ['พุทธัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【三皈依 · 第1遍】我皈依佛（以佛陀为真实皈依处）；',
    dhammaNote:
      '【词根拆解】saraṇaṃ ← √sar（归向）或 √śri（倚靠庇护），即离苦解脱的真实避风港；gacchāmi ← √gam（前往、投靠）+ -āmi（我）。双宾语结构：我前去以佛陀为依靠。',
  },
  {
    id: 11,
    start: 115,
    end: 121,
    activeSpan: 5.5,
    words: ['ธัมมัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '我皈依法（以正法为真实皈依处）；',
    dhammaNote: '【词根拆解】dhammaṃ ← √dhar（维持、宇宙实相法则）；以正法规律与息苦之道为依止。',
  },
  {
    id: 12,
    start: 122,
    end: 129,
    activeSpan: 6.5,
    words: ['สังฆัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '我皈依僧（以僧伽为真实皈依处）。',
    dhammaNote: '【词根拆解】saṅghaṃ ← saṃ-√han（和合聚会）；以和合清净修行的圣弟子僧团为依止榜样。',
  },
  {
    id: 13,
    start: 129,
    end: 138,
    activeSpan: 8.5,
    words: ['ทุติยัมปิ', 'พุทธัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【第2遍】第二次亦如是：我皈依佛；',
    dhammaNote: '【词根拆解】dutiya（第二，dvi 二的序数词）+ api（也/亦）。再次坚定对佛宝之信心。',
  },
  {
    id: 14,
    start: 138,
    end: 147,
    activeSpan: 8.5,
    words: ['ทุติยัมปิ', 'ธัมมัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '第二次亦如是：我皈依法；',
    dhammaNote: '第2遍皈依法，再次坚定对实修灭苦方法之依止。',
  },
  {
    id: 15,
    start: 147,
    end: 156,
    activeSpan: 8.5,
    words: ['ทุติยัมปิ', 'สังฆัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '第二次亦如是：我皈依僧。',
    dhammaNote: '第2遍皈依僧，再次向清净同修的圣贤僧团看齐。',
  },
  {
    id: 16,
    start: 156,
    end: 166,
    activeSpan: 9.0,
    words: ['ตะติยัมปิ', 'พุทธัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '【第3遍】第三次亦如是：我皈依佛；',
    dhammaNote: '【词根拆解】tatiya（第三，ti 三的序数词）+ api（也/亦）。第三次确认皈依，身口意完全稳固。',
  },
  {
    id: 17,
    start: 166,
    end: 175,
    activeSpan: 8.5,
    words: ['ตะติยัมปิ', 'ธัมมัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '第三次亦如是：我皈依法；',
    dhammaNote: '第3遍皈依法。',
  },
  {
    id: 18,
    start: 175,
    end: 184,
    activeSpan: 8.5,
    words: ['ตะติยัมปิ', 'สังฆัง', 'สะระณัง', 'คัจฉามิ'],
    chinese: '第三次亦如是：我皈依僧。',
    dhammaNote: '第3遍皈依僧。三皈依全部圆满完成。',
  },

  // ================= Part 3: 佛法僧三随念（03:05 – 05:29） =================
  // 【佛九德】（03:05 – 03:41）
  {
    id: 19,
    start: 185,
    end: 189,
    words: ['อิติปิ', 'โส', 'ภะคะวา'],
    chinese: '【佛随念 · 佛九德】如是因缘，那位世尊亦是：',
    dhammaNote: '【词根拆解】iti（如是、由此因由）+ api（亦）+ so（那位世尊）+ bhagavā（世尊）。总领引出经典佛陀九大功德。',
  },
  {
    id: 20,
    start: 189,
    end: 192,
    words: ['อะระหัง'],
    chinese: '①应供（彻底断尽一切烦恼杂染，堪受人天清净供养），',
    dhammaNote: '【佛第一德 · Arahaṃ】√arh（配受、值得）：已彻底断尽烦恼杂染，堪受世间最清净的敬仰。',
  },
  {
    id: 21,
    start: 192,
    end: 195,
    words: ['สัมมาสัมพุทโธ'],
    chinese: '②正等正觉者（无师自悟、如实圆满觉悟一切诸法实相），',
    dhammaNote: '【佛第二德 · Sammāsambuddho】sammā（完全准确）+ saṃ-（自力无师）+ √budh（觉悟者）。',
  },
  {
    id: 22,
    start: 195,
    end: 200,
    words: ['วิชชาจะระณะสัมปันโน'],
    chinese: '③明行足（圆满具足三明八智与清净德行），',
    dhammaNote: '【佛第三德 · Vijjācaraṇasampanno】√vid（知/三明八智）+ √car（德行践履）+ saṃ-√pad（圆满具足）。',
  },
  {
    id: 23,
    start: 200,
    end: 203,
    words: ['สุคะโต'],
    chinese: '④善逝（善行正道、善至究竟解脱涅槃），',
    dhammaNote: '【佛第四德 · Sugato】su（善妙）+ √gam（行走/到达）。善步圣道、到达无苦之境、善说谛语。',
  },
  {
    id: 24,
    start: 203,
    end: 206,
    words: ['โลกะวิทู'],
    chinese: '⑤世间解（完全了达众生、器界与行蕴世间之实相），',
    dhammaNote: '【佛第五德 · Lokavidū】loka（世间，√lok 显现）+ √vid（彻底通达了知者）。',
  },
  {
    id: 25,
    start: 206,
    end: 213,
    words: ['อะนุตตะโร', 'ปุริสะทัมมะสาระถิ'],
    chinese: '⑥无上士、⑦调御丈夫（最善于调伏引导一切难度化之士夫），',
    dhammaNote:
      '【佛第六与第七德】an-uttara（至高无上）+ purisa（士夫）+ √dam（调伏）+ sārathi（驾车引路大师）。原片分行此处合为一屏完整念诵。',
  },
  {
    id: 26,
    start: 213,
    end: 217,
    words: ['สัตถา', 'เทวะมะนุสสานัง'],
    chinese: '⑧天人师（诸天神与人类之大导师），',
    dhammaNote:
      '【佛第八德 · Satthā devamanussānaṃ】√sās（教导者，主格 satthā）+ deva-manussa（天神与人）+ -ānaṃ（复数属格）。',
  },
  {
    id: 27,
    start: 217,
    end: 220,
    words: ['พุทโธ'],
    chinese: '⑨佛陀（自觉亦能觉悟世间众生），',
    dhammaNote: '【佛第九德 · Buddho】√budh（醒来、觉悟）；自觉且能觉他。',
  },
  {
    id: 28,
    start: 220,
    end: 223,
    words: ['ภะคะวาติ'],
    chinese: '具足福慧威德之世尊，如是赞叹！',
    dhammaNote: '【佛德结语】Bhagavāti = bhagavā（世尊）+ iti（如是赞叹）。佛九德圆满。',
  },

  // 【法六德】（03:42 – 04:09）
  {
    id: 29,
    start: 223,
    end: 230,
    words: ['สวากขาโต', 'ภะคะวะตา', 'ธัมโม'],
    chinese: '【法随念 · 法六德】①由世尊所善巧宣说之正法，',
    dhammaNote: '【法第一德 · Svākkhāto】su-（善妙）+ ā-√khyā（宣说）+ -ta；由世尊亲自清晰开显。',
  },
  {
    id: 30,
    start: 230,
    end: 233,
    words: ['สันทิฏฐิโก'],
    chinese: '②当下自证可见的（实修者能自心亲自体验验证），',
    dhammaNote: '【法第二德 · Sandiṭṭhiko】saṃ-√dis（亲自看见）：能被实修者在当下生命中直接验知。',
  },
  {
    id: 31,
    start: 233,
    end: 236,
    words: ['อะกาลิโก'],
    chinese: '③超越时节即时见效的（当下灭苦，不待时节），',
    dhammaNote: '【法第三德 · Akāliko】a-（无）+ kāla（时间差距限制）：因果相随，当下灭除热恼。',
  },
  {
    id: 32,
    start: 236,
    end: 239,
    words: ['เอหิปัสสิโก'],
    chinese: '④堪邀来验的（光明磊落，经得起亲身检验），',
    dhammaNote: '【法第四德 · Ehipassiko】ehi（来吧！）+ passa（看吧！√pas）；经得起任何人的理性检视。',
  },
  {
    id: 33,
    start: 239,
    end: 243,
    words: ['โอปะนะยิโก'],
    chinese: '⑤引导向内的（引向自心、导向究竟清净涅槃），',
    dhammaNote: '【法第五德 · Opanayiko】upa-√nī（往内引导）：值得请入自心修习，引导内心趋向息苦。',
  },
  {
    id: 34,
    start: 243,
    end: 250,
    words: ['ปัจจัตตัง', 'เวทิตัพโพ', 'วิญญูหีติ'],
    chinese: '⑥唯诸智者各自证知（冷暖自知，智者自心验明），如是赞叹！',
    dhammaNote:
      '【法第六德 · Paccattaṃ veditabbo viññūhīti】paṭi-atta（每个人各自）+ √vid（体会证知）+ vi-√ñā（明辨智者）+ iti。修复原片 vinyuhiti 泰式口音拼写。',
  },

  // 【僧九德】（04:10 – 05:29）
  {
    id: 35,
    start: 250,
    end: 259,
    words: ['สุปะฏิปันโน', 'ภะคะวะโต', 'สาวะกะสังโฆ'],
    chinese: '【僧随念 · 僧九德】①世尊之声闻圣弟子僧伽，乃善行正道者；',
    dhammaNote: '【僧第一德 · Supaṭipanno】su-（善妙）+ paṭi-√pad（行进）；踏实按中道正法修行。',
  },
  {
    id: 36,
    start: 259,
    end: 268,
    words: ['อุชุปะฏิปันโน', 'ภะคะวะโต', 'สาวะกะสังโฆ'],
    chinese: '②世尊之声闻圣弟子僧伽，乃正直行道者（直循中道不走极端）；',
    dhammaNote: '【僧第二德 · Ujupaṭipanno】uju（笔直无弯曲）；直心正道，不自欺欺人。',
  },
  {
    id: 37,
    start: 268,
    end: 279,
    words: ['ญายะปะฏิปันโน', 'ภะคะวะโต', 'สาวะกะสังโฆ'],
    chinese: '③世尊之声闻圣弟子僧伽，乃如理行道者（向四圣谛涅槃正理而行）；',
    dhammaNote:
      '【僧第三德 · Ñāyapaṭipanno】ñāya（四谛实相正理，√ñā）+ paṭi-√pad。修复原片缺失变音符号的 Yayapatipanno。',
  },
  {
    id: 38,
    start: 279,
    end: 289,
    words: ['สามีจิปะฏิปันโน', 'ภะคะวะโต', 'สาวะกะสังโฆ'],
    chinese: '④世尊之声闻圣弟子僧伽，乃顺法行道者（威仪整肃、合宜得体）；',
    dhammaNote: '【僧第四德 · Sāmīcipaṭipanno】sāmīci（合宜得体、受人敬顺）+ paṭi-√pad。威仪完备。',
  },
  {
    id: 39,
    start: 289,
    end: 292,
    words: ['ยะทิทัง'],
    chinese: '亦即：',
    dhammaNote: '【词根拆解】yad（哪一个）+ idaṃ（这一个）=「亦即、即是说」。',
  },
  {
    id: 40,
    start: 292,
    end: 300,
    words: ['จัตตาริ', 'ปุริสะยุคานิ', 'อัฏฐะ', 'ปุริสะปุคคะลา'],
    chinese: '四双八辈圣贤僧（初果至四果之四双圣者、八种深度的修行圣贤）；',
    dhammaNote:
      '【四双八辈圣者】cattāri（四）+ yuga（双对）+ aṭṭha（八）+ puggala（圣人个体）。指证得四向四果的解脱圣众。',
  },
  {
    id: 41,
    start: 300,
    end: 307,
    words: ['เอสะ', 'ภะคะวะโต', 'สาวะกะสังโฆ'],
    chinese: '这才是世尊真正的声闻弟子僧团：',
    dhammaNote: '【词根拆解】esa（此、这群）；总括上述四双八辈圣贤僧伽。',
  },
  {
    id: 42,
    start: 308,
    end: 311,
    words: ['อาหุเนยโย'],
    chinese: '⑤应受远道携物供养者，',
    dhammaNote: '【僧第五德 · Āhuneyyo】ā-√hu（奉献祭供）+ -eyya（值得受……者）。堪受专程供养。',
  },
  {
    id: 43,
    start: 311,
    end: 314,
    words: ['ปาหุเนยโย'],
    chinese: '⑥应受尊贵贵宾般款待者，',
    dhammaNote: '【僧第六德 · Pāhuneyyo】pāhuṇa（远道尊贵宾客）+ -eyya。堪受崇高礼遇款待。',
  },
  {
    id: 44,
    start: 314,
    end: 317,
    words: ['ทักขิเณยโย'],
    chinese: '⑦应受布施得大福报者，',
    dhammaNote: '【僧第七德 · Dakkhiṇeyyo】dakkhiṇā（纯净信施物）+ -eyya。能令布施者获大福德。',
  },
  {
    id: 45,
    start: 317,
    end: 322,
    words: ['อัญชะลี', 'กะระณีโย'],
    chinese: '⑧应受众人合掌礼敬者，',
    dhammaNote:
      '【僧第八德 · Añjali-karaṇīyo】añjali（双手合十）+ √kar（做）+ -anīya（应当被……礼敬的）。修复原SRT切分错误。',
  },
  {
    id: 46,
    start: 322,
    end: 340,
    activeSpan: 7.0,
    words: ['อะนุตตะรัง', 'ปุญญักเขตตัง', 'โลกัสสาติ'],
    chinese: '⑨乃世间无上之福田，如是赞叹！（一拜）',
    dhammaNote:
      '【僧第九德 · Anuttaraṃ puññakkhettaṃ lokassāti】an-uttara（至高无上）+ puñña（善功福德）+ khetta（良田，√kṣi）+ loka-ssa（世间的）+ iti。随念三宝圆满，唱毕一拜。',
  },

  // ================= Part 4: 五常省思 อภิณหปัจจเวกขณปาฐะ（05:30 – 07:20） =================
  // （注：视频 05:45 到 07:20 屏幕漏印了巴利文只写中文，此处根据录音原声把标准巴利原文 + 词根语法补齐！）
  {
    id: 47,
    start: 340,
    end: 345,
    words: ['อะภิณหะปัจจะเวกขะณะปาฐัง'],
    chinese: '【五常省思 · 序曲】我等每日当常常反复省思之五法：',
    dhammaNote:
      '【词根拆解】abhiṇha（常常反复）+ paṭi-ava-√ikkh（回头仔细观察反省）+ √paṭh（念诵篇章）。对治骄慢放逸的五种恒常省思。',
  },
  {
    id: 48,
    start: 345,
    end: 356,
    words: ['ชะราธัมโมมหิ', 'ชะรัง', 'อะนะตีโต'],
    chinese: '【第一思：老法】我是以衰老为法性者，无法超越衰老；',
    dhammaNote:
      '【词根拆解】jarā（√jar 磨损衰老）+ dhammo-mhi（我是具有……自然法则者）；an-atīto ← an-（不能）+ ati-√i（跨越逃脱）。原片漏印巴利原文，此处根据原声精准复原。',
  },
  {
    id: 49,
    start: 356,
    end: 368,
    words: ['พะยาธิธัมโมมหิ', 'พะยาธิง', 'อะนะตีโต'],
    chinese: '【第二思：病法】我是以疾病为法性者，无法超越疾病；',
    dhammaNote:
      '【词根拆解】byādhi（vi-ā-√dhā 身体机能混乱出毛病、病痛）+ dhammo-mhi；an-atīto（无法超越避免）。原片漏印巴利原文，此处根据原声精准复原。',
  },
  {
    id: 50,
    start: 368,
    end: 378,
    words: ['มะระณะธัมโมมหิ', 'มะระณัง', 'อะนะตีโต'],
    chinese: '【第三思：死法】我是以死亡为法性者，无法超越死亡；',
    dhammaNote:
      '【词根拆解】maraṇa（√mar 死亡气绝）；谁都不能跨越死亡而长存不死。原片漏印巴利原文，此处根据原声精准复原。',
  },
  {
    id: 51,
    start: 379,
    end: 398,
    words: ['สัพเพหิ', 'เม', 'ปิเยหิ', 'มะนาเปหิ', 'นานาภาโว', 'วินาภาโว'],
    chinese: '【第四思：别离法】我与一切所喜爱、合意之人与物，终将离散变易、彻底分离；',
    dhammaNote:
      '【词根拆解】piya（√prī 喜爱可爱之人与物）；manāpa（manas 心 + √āp 合意顺意）；nānā-√bhū（各自分散变化）；vinā-√bhū（彻底脱离分离）。爱别离苦是生命无可避免的自然法则。',
  },
  {
    id: 52,
    start: 399,
    end: 416,
    words: ['กัมมัสสะโกมหิ', 'กัมมะทายาโท', 'กัมมะโยนิ', 'กัมมะพันธุ', 'กัมมะปะฏิสะระโณ'],
    chinese: '【第五思：业所属法 · 上】我以业为己有、为业之继承者、以业为生处、以业为亲眷、以业为依归；',
    dhammaNote:
      '【词根拆解】kamma（√kar 身口意造作之业）+ saka（自己的所有物）+ dāyāda（继承人）+ yoni（孕育降生处）+ bandhu（√bandh 系缚在一起的亲眷）+ paṭisaraṇa（最终依止归宿）。',
  },
  {
    id: 53,
    start: 416,
    end: 432,
    words: ['ยัง', 'กัมมัง', 'กะริสสามิ', 'กัลยาณัง', 'วา', 'ปาปะกัง', 'วา', 'ตัสสะ', 'ทายาโท', 'ภะวิสสามิ'],
    chinese: '【第五思 · 中】凡我未来所造作之任何业，无论是善业或恶业，我都必将成为其承受者；',
    dhammaNote:
      '【词根拆解】yaṃ kammaṃ（无论何业）+ karissāmi（√kar 将来时第一人称：我未来将造作的）；kalyāṇa（美好的善行）vs pāpaka（有害的恶行）；tassa dāyādo bhavissāmi（我必将成为其继承承受者）。',
  },
  {
    id: 54,
    start: 432,
    end: 445,
    words: ['เอวัง', 'อัมเหหิ', 'อะภิณหัง', 'ปัจจะเวกขิตัพพัง'],
    chinese: '【第五思 · 结】我们大家每日皆应当如是常常省思。',
    dhammaNote:
      '【词根拆解】evaṃ（如是）+ amhehi（我们，具格）+ abhiṇhaṃ（常常反复）+ paccavekkhitabbaṃ（paṭi-ava-√ikkh + -tabba 应当被自我反省审察）。五思法圆满。',
  },

  // ================= Part 5: 隆波帕默尊者之慈悲喜舍篇 + 泰语回向（07:22 – 09:57） =================
  // （注：此段视频屏幕原用中式英文拼音，已全部还原为标准巴利与真泰语，并附详细词根语法拆解！）
  {
    id: 55,
    start: 451,
    end: 454,
    words: ['อะหัง', 'สุขิโต', 'โหมิ'],
    chinese: '【自修慈心】愿我获得安乐！',
    dhammaNote: '【词根拆解】ahaṃ（我）+ sukhito（sukha 安乐，√sukh）+ homi（√bhū/hū 成为，第一人称单数祈愿：愿我获得）。',
  },
  {
    id: 56,
    start: 455,
    end: 458,
    words: ['นิททุกโข', 'โหมิ'],
    chinese: '愿我远离痛苦！',
    dhammaNote: '【词根拆解】niḥ-（离开、免除）+ dukkha（痛苦阻滞，√duh/duṣ）+ homi（愿我远离）。',
  },
  {
    id: 57,
    start: 458,
    end: 462,
    words: ['อะเวโร', 'โหมิ'],
    chinese: '愿我无有怨敌！',
    dhammaNote: '【词根拆解】a-（无）+ vera（仇敌对立怨恨）+ homi。愿心中不起敌意，不起诤斗。',
  },
  {
    id: 58,
    start: 462,
    end: 466,
    words: ['อัพยาปัชโฌ', 'โหมิ'],
    chinese: '愿我无有瞋恨与恼害！',
    dhammaNote: '【词根拆解】a-（无）+ vi-ā-√pad（伤害打击、压迫困厄）+ homi。不起害人之念，亦免遭他人迫害。',
  },
  {
    id: 59,
    start: 466,
    end: 470,
    words: ['อะนีโฆ', 'โหมิ'],
    chinese: '愿我无有忧恼逼迫！',
    dhammaNote: '【词根拆解】an-（无）+ īgha（内心的焦虑困厄与身体的折磨苦痛）+ homi。',
  },
  {
    id: 60,
    start: 470,
    end: 476,
    words: ['สุขี', 'อัตตานัง', 'ปะริหะรามิ'],
    chinese: '愿我常保身心安乐，善自护持己身！',
    dhammaNote:
      '【词根拆解】sukhī（安乐之人）+ attānaṃ（自己自身，宾格）+ pari-√har（围绕周全地看顾护持）+ -āmi（我）。',
  },
  {
    id: 61,
    start: 476,
    end: 482,
    words: ['สัพเพ', 'สัตตา', 'สุขิตา', 'โหนตุ'],
    chinese: '【慈心 · 普愿众生】愿一切众生皆得安乐！',
    dhammaNote:
      '【词根拆解】sabba（全部）+ satta（生命有情，√sañj 执取生存者）+ sukhitā（安乐幸福）+ hontu（√bhū 第三人称复数祈使式：愿他们皆成为）。',
  },
  {
    id: 62,
    start: 482,
    end: 488,
    words: ['สัพเพ', 'สัตตา', 'อะเวรา', 'โหนตุ'],
    chinese: '愿一切众生皆无怨敌仇隙！',
    dhammaNote: '【词根拆解】sabba + satta + a-vera（无怨仇者）+ hontu。解开冤仇、不起对立。',
  },
  {
    id: 63,
    start: 488,
    end: 495,
    words: ['สัพเพ', 'สัตตา', 'อัพยาปัชฌา', 'โหนตุ'],
    chinese: '愿一切众生皆无瞋害与逼迫！',
    dhammaNote: '【词根拆解】a-（无）+ vi-ā-√pad（伤残恼害）+ -ā（复数）+ hontu。互不相恼，亦免遭侵暴。',
  },
  {
    id: 64,
    start: 495,
    end: 501,
    words: ['สัพเพ', 'สัตตา', 'อะนีฆา', 'โหนตุ'],
    chinese: '愿一切众生皆无忧恼苦迫！',
    dhammaNote: '【词根拆解】an-（无）+ īgha（煎熬苦迫）+ -ā（复数）+ hontu。身心泰然。',
  },
  {
    id: 65,
    start: 501,
    end: 507,
    words: ['สัพเพ', 'สัตตา', 'สุขี', 'อัตตานัง', 'ปะริหะรันตุ'],
    chinese: '愿一切众生皆常保身心安乐、善自护持己身！',
    dhammaNote: '【词根拆解】pariharantu 为复数命令祈使式（愿众生善自护持照顾自己）。慈心圆满。',
  },
  {
    id: 66,
    start: 507,
    end: 515,
    words: ['สัพเพ', 'สัตตา', 'สัพพะทุกขา', 'ปะมุจจันตุ'],
    chinese: '【悲心 Karuṇā】愿一切众生彻底脱离一切苦难！',
    dhammaNote:
      '【词根拆解】sabba-dukkhā（离格：从一切苦难中）+ pa-√muc（解开释放解除）+ -antu（愿他们）。悲无量心。',
  },
  {
    id: 67,
    start: 515,
    end: 522,
    words: ['สัพเพ', 'สัตตา', 'ลัทธะสัมปัตติโต', 'มา', 'วิคัจฉันตุ'],
    chinese: '【喜心 Muditā】愿一切众生皆不离失已获得之善福圆满！',
    dhammaNote:
      '【词根拆解】laddha（√labh 已经得到的）+ sampatti（幸福繁荣福报条件）+ -to（从……中，离格）+ mā（千万别）+ vi-√gam（散失离去）+ -antu。喜无量心。',
  },
  {
    id: 68,
    start: 522,
    end: 529,
    words: ['สัพเพ', 'สัตตา', 'กัมมัสสะกา', 'กัมมะทายาทา'],
    chinese: '【舍心 Upekkhā】一切众生皆以业为己有、为业之继承者，',
    dhammaNote:
      '【词根拆解】kammassakā（kamma + saka 各自拥有业，复数）+ kammadāyādā（业的继承人，复数）。舍无量心安立于因果定律。',
  },
  {
    id: 529,
    start: 529,
    end: 537,
    words: ['กัมมะโยนิ', 'กัมมะพันธุ', 'กัมมะปะฏิสะระณา'],
    chinese: '以业为生处、以业为亲眷、以业为依归；',
    dhammaNote:
      '【词根拆解】kammayoni（以业为母胎生处）+ kammabandhu（以业为骨肉亲眷）+ kammapaṭisaraṇā（以业为唯一投靠依止所）。',
  },
  {
    id: 70,
    start: 537,
    end: 544,
    words: ['ยัง', 'กัมมัง', 'กะริสสันติ', 'กัลยาณัง', 'วา'],
    chinese: '无论他们未来将造作何种业——无论是善业，',
    dhammaNote: '【词根拆解】karissanti 为将来时第三人称复数（他们将来将造作何业）。',
  },
  {
    id: 71,
    start: 544,
    end: 551,
    words: ['ปาปะกัง', 'วา', 'ตัสสะ', 'ทายาทา', 'ภะวิสสันติ'],
    chinese: '或是恶业，皆必将成为其业果报之承受者！',
    dhammaNote:
      '【词根拆解】pāpakaṃ vā（或是恶业）+ tassa（它的）+ dāyādā bhavissanti（复数：他们必将成为其承受者）。舍无量心圆满。',
  },
  {
    id: 72,
    start: 551,
    end: 560,
    words: ['สัพเพ', 'สัตตา', 'สะทา', 'โหนตุ', 'อะเวรา', 'สุขะชีวิโน'],
    chinese: '【结愿】愿一切众生恒常无有怨敌、安乐生活！',
    dhammaNote:
      '【词根拆解】sadā（永远、恒常）+ averā（无仇隙怨怼）+ sukha-jīvino（√jīv 快乐度日之人，复数）。',
  },
  {
    id: 73,
    start: 560,
    end: 568,
    words: ['ขอ', 'ปวง', 'สัตว์', 'ทั้งหลาย', 'จง', 'เป็น', 'ผู้', 'ไม่มี', 'เวร', 'ต่อกัน'],
    chinese: '【泰语散播慈心 · 上】愿一切众生，皆成为彼此无仇无怨者；',
    dhammaNote:
      '【真·泰语解构】ขอ（请求、愿）+ ปวงสัตว์ทั้งหลาย（全体生命众生）+ จงเป็นผู้（请成为……之人）+ ไม่มีเวร（无仇怨对立）+ ต่อกัน（对彼此）。此句为纯正泰语（非巴利借词注音），原片屏幕误作中式英文拼音。',
  },
  {
    id: 74,
    start: 568,
    end: 574,
    words: ['เป็น', 'ผู้', 'ดำรงชีพ', 'อยู่', 'เป็นสุข', 'ทุกเมื่อ', 'เถิด'],
    chinese: '【泰语散播慈心 · 下】愿其恒常安乐度日吧！',
    dhammaNote:
      '【真·泰语解构】เป็นผู้（成为……的人）+ ดำรงชีพอยู่（度日、维持生计）+ เป็นสุข（安乐幸福）+ ทุกเมื่อ（时时刻刻）+ เถิด（语气助词：吧/祈愿）。纯正泰语祝福。',
  },
  {
    id: 75,
    start: 574,
    end: 584,
    words: ['กะตัง', 'ปุญญะผะลัง', 'มัยหัง', 'สัพเพ', 'ภาคี', 'ภะวันตุ', 'เต'],
    chinese: '【巴利功德分享偈】愿我所修习之功德果报，一切众生皆能共同分享！',
    dhammaNote:
      '【词根拆解】kataṃ（√kar 已做完修持的）+ puñña-phalaṃ（善德所结果实）+ mayhaṃ（我的）+ sabbe（所有的众生）+ bhāgī（√bhaj 分享到一份的人）+ bhavantu te（愿他们成为）。',
  },
  {
    id: 76,
    start: 584,
    end: 599,
    activeSpan: 11.0,
    words: ['ขอ', 'สัตว์', 'ทั้งสิ้น', 'นั้น', 'จง', 'เป็น', 'ผู้', 'มีส่วน', 'ได้', 'เสวย', 'ผลบุญ', 'อัน', 'ข้าพเจ้า', 'ได้', 'บำเพ็ญ', 'แล้ว', 'นั้น', 'เทอญ'],
    chinese: '【泰语功德回向圆满】愿彼一切众生，皆能有份共同享用我所修习之福德果报吧！',
    dhammaNote:
      '【真·泰语解构】ขอสัตว์ทั้งสิ้นนั้น（愿那一切生命）+ จงเป็นผู้มีส่วน（皆能成为有份者）+ ได้เสวยผลบุญ（得以享用善福果实）+ อันข้าพเจ้าได้บำเพ็ญแล้วนั้น（即是我所修持累积的那些）+ เทอญ（回向祈愿终结词）。全篇课件圆满。',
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
