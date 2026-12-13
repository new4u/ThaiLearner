#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import json
import re

from generate_translations import part1
from build_part2a import part2a
from build_part2b import part2b
from build_part2c import part2c
from build_part2d_and_3 import part2d, part3

with open('cues_dump.json', 'r', encoding='utf-8') as f:
    cues = json.load(f)

all_translations = part1 + part2a + part2b + part2c + part2d + part3
print(f"Total cues: {len(cues)}, Total translations: {len(all_translations)}")
assert len(cues) == len(all_translations) == 775, "Count mismatch!"

def time_to_sec(t_str):
    parts = t_str.strip().split(':')
    if len(parts) == 2:
        return int(parts[0]) * 60 + int(parts[1])
    elif len(parts) == 3:
        return int(parts[0]) * 3600 + int(parts[1]) * 60 + int(parts[2])
    return 0

def sec_to_time(sec):
    m = sec // 60
    s = sec % 60
    return f"{m:02d}:{s:02d}"

dhamma_notes_map = {
    0: "毗钵舍那修习纲领：以安住且中立的心，如实照见身心名色的实相（无常、苦、无我）",
    3: "第一篇：生命的黄金时段（得人身、遇正法、见善知识、生正信为四种大难得）",
    22: "佛陀之法：初善、中善、后善，如理如法，可亲自体证离苦断惑",
    33: "内观之所缘：佛教教导认清自我，所谓的自己无非即是身和心（色与名）",
    89: "圣者的四阶次第目标：初果须陀洹（断身见）、二果斯陀含（薄贪嗔）、三果阿那含（断欲贪嗔恚）、四果阿罗汉（断微细无明我慢，离一切苦）",
    116: "四圣谛正见：知苦（身心名色）、断集（渴爱）、证灭（涅槃）、修道（八正道/止观）",
    170: "集谛即是渴爱（Taṇhā）：对身心快乐的贪求与对离苦的抗拒，反令痛苦层层加剧",
    202: "涅槃之异名：灭谛即是涅槃，无为法（Visaṅkhāra），离欲（Virāga）",
    232: "修习内观照见三法印：无常（Anicca）、受逼迫苦（Dukkha）、非我掌控（Anattā）",
    240: "第二篇：佛陀教导什么（三学总纲：戒学 Sīlasikkhā、心学 Cittasikkhā、慧学 Paññāsikkhā）",
    251: "以觉性守护戒律：常有觉性及时知道自心，烦恼不溢于身口，即是根律仪戒（Indriyasaṃvarasīla）",
    284: "心学（Cittasikkhā）：分辨世间善心、奢摩他善心与毗钵舍那大善智相应心",
    304: "觉性的近因：稳固的想（Cira-saññā），心能准确牢记身心现象的实相状态，觉性自会独立自发生起",
    350: "刻意造作之觉知属于奢摩他：长时聚焦锁定所缘为禅那与定境，内观需自然自发之觉性",
    379: "奢摩他（止禅）与毗钵舍那（内观）之分野：紧盯所缘为奢摩他；安住知者观照名色三法印为毗钵舍那",
    390: "正定（Sammā-samādhi）：心安住挺拔成为知者、观者（ผู้รู้ ผู้ดู），不与所缘粘连",
    431: "名色分别智（Nāmarūpapariccheda-ñāṇa）：身心名色各自独立分离，身如外物，心如知者，非单一的我",
    468: "刹那定（Khaṇika-samādhi）：未得二禅安止定者，通过及时觉知心走神或紧盯，刹那安住即可修习观慧",
    510: "佛陀经教：未闻正法凡夫或能照见身非我，唯依圣道方能照见心非我",
    546: "观心非我的修行次第：先照见身非我、受蕴非我、造作非我，再照见知者与念头生灭无常",
    594: "心识极速生灭动画错觉：心刹那生灭相续，产生单一常住跑马灯动画般的我执幻相",
    624: "初果须陀洹道：入流圣道彻底断除萨迦耶见（我见邪见），再无自我的阴影",
    644: "二果斯陀含（一还果）：持续如实观身观心，烦恼贪嗔进一步减弱稀薄",
    651: "三果阿那含：彻见身体纯粹是苦，彻底放下对身体的执著，断除欲贪与嗔恚（Kāma与Paṭigha）",
    690: "阿那含定力圆满：心安住明耀整日，深爱知者心识为无上至宝庇护所",
    705: "知者心自行翻转为苦：四果阿罗汉之证悟极处，连最珍爱的知者心亦见为极苦而彻底放下",
    736: "涅槃在死亡的彼岸：祖师大德棒喝，禅修抵达极致方肯舍离对知者心识之最后一丝贪爱",
    740: "第三篇：如何修习毗钵舍那（觉知身心当下，放手让身心自由展现三法印；防走神与紧盯）",
    763: "从思维梦幻中觉醒：正定安住，如实照见身心三法印，这正是智慧生起之源泉"
}

output_items = []
for i in range(len(cues)):
    c = cues[i]
    sec_start = time_to_sec(c['time'])
    if i < len(cues) - 1:
        next_sec = time_to_sec(cues[i + 1]['time'])
        sec_end = next_sec if next_sec > sec_start else sec_start + 3
    else:
        sec_end = sec_start + 6

    time_start = sec_to_time(sec_start)
    time_end = sec_to_time(sec_end)

    item = {
        "id": i + 1,
        "timeStart": time_start,
        "timeEnd": time_end,
        "secondsStart": sec_start,
        "secondsEnd": sec_end,
        "thai": c['thai'],
        "romanization": c['rom'],
        "chinese": all_translations[i],
    }
    if i in dhamma_notes_map:
        item["dhammaNote"] = dhamma_notes_map[i]

    output_items.append(item)

with open('scripts/ajahn_kay_subtitles.json', 'w', encoding='utf-8') as out:
    json.dump(output_items, out, ensure_ascii=False, indent=2)

print(f"Successfully generated scripts/ajahn_kay_subtitles.json with {len(output_items)} items!")
