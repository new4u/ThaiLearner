import { SOLIDIFIED_AUDIO_CATALOG_2025 } from './solidifiedAudioCatalog2025';
import { SOLIDIFIED_AUDIO_CATALOG_2026 } from './solidifiedAudioCatalog2026';
import { SOLIDIFIED_YOUTUBE_CATALOG } from './solidifiedYouTubeCatalog';
import { CURATED_LESSONS_PRESETS } from './presetLessonsLibrary';
import { PRODUCTION_SITE_ORIGIN } from './hiddenCatalogLessons';
import { LuangporPairedItem } from '../services/offlineAudioStorage';
import { YouTubePairedTalkItem, CuratedLesson } from '../types';

export const THREE_HOUR_SHARE_HASH = '#3xiaoshi';
export const THREE_HOUR_SHARE_URL = `${PRODUCTION_SITE_ORIGIN}/${THREE_HOUR_SHARE_HASH}`;

export interface DailyPracticeSession {
  id: string;
  timeSlot: string;          // e.g. "06:20", "10:00", "20:00"
  periodLabel: string;       // e.g. "早课" | "午前" | "晚课"
  rawTitle: string;          // 课表原始法谈标题
  dateStr: string;           // YYYY-MM-DD 用于自动匹配站内 2025/2026/视频库
  talkDateDisplay: string;   // 课表展示的开示日期，如 "2026.05.07B" / "2021/7/10"
  sessionSuffix?: 'A' | 'B';
  sequenceNote?: string;     // 如 "第1场" / "第2场"
  isLiveBroadcast?: boolean; // 周六/周日 10:00 实时开示直播
  isBlankSlot?: boolean;     // 课表中该时段留白（无播放安排）
  lessonId?: string;         // 关联站内常诵/固定课件 ID（无日期限制）
  searchQueryHint: string;   // 若站内未收录，用于外部搜索的关键词
}

export interface DailyPracticeDay {
  dayIndex: number;          // 如 1970..1976
  date: string;              // YYYY-MM-DD (当周日期)
  dateDisplay: string;       // "12月07日"
  weekdayLabel: string;      // "星期一"
  sessions: DailyPracticeSession[];
}

export interface WeeklyPracticeSchedule {
  weekId: string;
  title: string;
  weekRangeLabel: string;
  zoomId: string;
  zoomPasscode: string;
  zoomJoinUrl: string;
  posterImageUrl: string;
  days: DailyPracticeDay[];
}

export interface ResolvedSessionResources {
  matchedLesson: CuratedLesson | null;
  matchedAudio: LuangporPairedItem | null;
  matchedYouTube: YouTubePairedTalkItem | null;
  hasAnySiteContent: boolean;
  externalSearchLinks: {
    dhammaCnSearchUrl: string;
    dhammaComArchiveUrl: string;
    youtubeChineseSearchUrl: string;
    youtubeThaiLiveUrl: string;
    youtubeChineseLiveUrl: string;
  };
}

export const SCHEDULE_2026_12_28_TO_01_03: WeeklyPracticeSchedule = {
  weekId: '2026-12-28_01-03',
  title: '日常 3 小时共修 · Zoom 播放课表',
  weekRangeLabel: '2026.12.28 – 2027.01.03',
  zoomId: '8337654321',
  zoomPasscode: '123456',
  zoomJoinUrl: 'https://zoom.us/j/8337654321',
  posterImageUrl: '/assets/aistudio/d92281099dd991652a12de249a4bc1e6_81b87228.jpg',
  days: [
    {
      dayIndex: 1991,
      date: '2026-12-28',
      dateDisplay: '12月28日',
      weekdayLabel: '星期一',
      sessions: [
        {
          id: 'd1991_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '心提升源于看见实相，而非追求“做对”--2023.03.17阿姜妮（3）',
          dateStr: '2023-03-17',
          talkDateDisplay: '2023.03.17 (3)',
          searchQueryHint: '心提升源于看见实相 阿姜妮 2023.03.17',
        },
        {
          id: 'd1991_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《修行属于对自己的生命进行投资》——隆波帕默尊者',
          dateStr: '2021-08-27',
          talkDateDisplay: '2021/8/27',
          searchQueryHint: '修行属于对自己的生命进行投资 2021年8月27日 隆波帕默',
        },
        {
          id: 'd1991_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《如何忆念佛陀的恩德》——隆波帕默尊者',
          dateStr: '2025-10-12',
          talkDateDisplay: '2025年10月12日',
          searchQueryHint: '如何忆念佛陀的恩德 2025年10月12日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1992,
      date: '2026-12-29',
      dateDisplay: '12月29日',
      weekdayLabel: '星期二',
      sessions: [
        {
          id: 'd1992_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '心提升源于看见实相，而非追求“做对”--2023.03.17阿姜妮（4）',
          dateStr: '2023-03-17',
          talkDateDisplay: '2023.03.17 (4)',
          searchQueryHint: '心提升源于看见实相 阿姜妮 2023.03.17',
        },
        {
          id: 'd1992_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《修习四念处，圆满七觉支》——隆波帕默尊者',
          dateStr: '2017-01-07',
          talkDateDisplay: '2017/1/7',
          searchQueryHint: '修习四念处 圆满七觉支 2017年1月7日 隆波帕默',
        },
        {
          id: 'd1992_2000_1',
          timeSlot: '20:00',
          periodLabel: '晚课',
          sequenceNote: '第1场',
          rawTitle: '《学习身心的实相》——隆波帕默尊者',
          dateStr: '2025-10-13',
          talkDateDisplay: '2025年10月13日',
          searchQueryHint: '学习身心的实相 2025年10月13日 隆波帕默',
        },
        {
          id: 'd1992_2000_2',
          timeSlot: '20:00',
          periodLabel: '晚课',
          sequenceNote: '第2场',
          rawTitle: '《无法开发智慧就无法真的放下》——隆波帕默尊者',
          dateStr: '2025-10-30',
          talkDateDisplay: '2025年10月30日',
          searchQueryHint: '无法开发智慧就无法真的放下 2025年10月30日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1993,
      date: '2026-12-30',
      dateDisplay: '12月30日',
      weekdayLabel: '星期三',
      sessions: [
        {
          id: 'd1993_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '真正的爱--阿姜巴山2023.03.17B（上）',
          dateStr: '2023-03-17',
          talkDateDisplay: '2023.03.17B（上）',
          sessionSuffix: 'B',
          searchQueryHint: '真正的爱 阿姜巴山 2023.03.17',
        },
        {
          id: 'd1993_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《修行要领（上）》——隆波帕默尊者',
          dateStr: '2016-05-14',
          talkDateDisplay: '2016年5月14日A',
          sessionSuffix: 'A',
          searchQueryHint: '修行要领 2016年5月14日 隆波帕默',
        },
        {
          id: 'd1993_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《唤醒内心的知者》——隆波帕默尊者',
          dateStr: '2025-10-18',
          talkDateDisplay: '2025年10月18日',
          searchQueryHint: '唤醒内心的知者 2025年10月18日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1994,
      date: '2026-12-31',
      dateDisplay: '12月31日',
      weekdayLabel: '星期四',
      sessions: [
        {
          id: 'd1994_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '真正的爱--阿姜巴山2023.03.17B（中）',
          dateStr: '2023-03-17',
          talkDateDisplay: '2023.03.17B（中）',
          sessionSuffix: 'B',
          searchQueryHint: '真正的爱 阿姜巴山 2023.03.17',
        },
        {
          id: 'd1994_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: 'Live直播——隆波帕默尊者',
          dateStr: '2026-12-31',
          talkDateDisplay: '2026年12月31日 实时直播',
          isLiveBroadcast: true,
          searchQueryHint: '隆波帕默尊者 2026年12月31日 直播',
        },
        {
          id: 'd1994_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《修行的核心在于如实觉知自己》——隆波帕默尊者',
          dateStr: '2025-10-19',
          talkDateDisplay: '2025年10月19日',
          searchQueryHint: '修行的核心在于如实觉知自己 2025年10月19日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1995,
      date: '2027-01-01',
      dateDisplay: '1月1日',
      weekdayLabel: '星期五',
      sessions: [
        {
          id: 'd1995_0600',
          timeSlot: '06:00',
          periodLabel: '早课',
          rawTitle: '真正的爱--阿姜巴山2023.03.17B（下）',
          dateStr: '2023-03-17',
          talkDateDisplay: '2023.03.17B（下）',
          sessionSuffix: 'B',
          searchQueryHint: '真正的爱 阿姜巴山 2023.03.17',
        },
        {
          id: 'd1995_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《法，以心传心》——隆波帕默尊者',
          dateStr: '2016-05-15',
          talkDateDisplay: '2016/5/15',
          searchQueryHint: '法 以心传心 2016年5月15日 隆波帕默',
        },
        {
          id: 'd1995_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《一叶之中亦存在法理》——隆波帕默尊者',
          dateStr: '2025-10-23',
          talkDateDisplay: '2025年10月23日',
          searchQueryHint: '一叶之中亦存在法理 2025年10月23日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1996,
      date: '2027-01-02',
      dateDisplay: '1月2日',
      weekdayLabel: '星期六',
      sessions: [
        {
          id: 'd1996_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《从造作的束缚中解脱》——隆波帕默尊者',
          dateStr: '2022-02-20',
          talkDateDisplay: '2022/2/20',
          searchQueryHint: '从造作的束缚中解脱 2022年2月20日 隆波帕默',
        },
        {
          id: 'd1996_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《无论是否执取，五蕴本身就是苦》——隆波帕默尊者',
          dateStr: '2025-10-25',
          talkDateDisplay: '2025年10月25日',
          searchQueryHint: '无论是否执取 五蕴本身就是苦 2025年10月25日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1997,
      date: '2027-01-03',
      dateDisplay: '1月3日',
      weekdayLabel: '星期日',
      sessions: [
        {
          id: 'd1997_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: 'Live直播——隆波帕默尊者',
          dateStr: '2027-01-03',
          talkDateDisplay: '2027年1月3日 实时直播',
          isLiveBroadcast: true,
          searchQueryHint: '隆波帕默尊者 2027年1月3日 直播',
        },
        {
          id: 'd1997_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《苦谛》——隆波帕默尊者',
          dateStr: '2025-10-26',
          talkDateDisplay: '2025年10月26日',
          searchQueryHint: '苦谛 2025年10月26日 隆波帕默',
        },
      ],
    },
  ],
};

export const SCHEDULE_2026_12_21_TO_12_27: WeeklyPracticeSchedule = {
  weekId: '2026-12-21_12-27',
  title: '日常 3 小时共修 · Zoom 播放课表',
  weekRangeLabel: '2026.12.21 – 12.27',
  zoomId: '8337654321',
  zoomPasscode: '123456',
  zoomJoinUrl: 'https://zoom.us/j/8337654321',
  posterImageUrl: '/assets/aistudio/mmexport1797843664694_4affecfc.jpg',
  days: [
    {
      dayIndex: 1984,
      date: '2026-12-21',
      dateDisplay: '12月21日',
      weekdayLabel: '星期一',
      sessions: [
        {
          id: 'd1984_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.09阿姜巴山开示',
          dateStr: '2026-05-09',
          talkDateDisplay: '2026.05.09',
          searchQueryHint: '阿姜巴山 2026.05.09 开示',
        },
        {
          id: 'd1984_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《如何走上中道》——隆波帕默尊者',
          dateStr: '2013-05-05',
          talkDateDisplay: '2013/5/5',
          searchQueryHint: '如何走上中道 2013年5月5日 隆波帕默',
        },
        {
          id: 'd1984_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《切莫依个人好恶删改三藏》——隆波帕默尊者',
          dateStr: '2025-09-21',
          talkDateDisplay: '2025年09月21日',
          searchQueryHint: '切莫依个人好恶删改三藏 2025年9月21日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1985,
      date: '2026-12-22',
      dateDisplay: '12月22日',
      weekdayLabel: '星期二',
      sessions: [
        {
          id: 'd1985_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.09阿姜给尊者开示',
          dateStr: '2026-05-09',
          talkDateDisplay: '2026.05.09',
          searchQueryHint: '阿姜给尊者 2026.05.09 开示',
        },
        {
          id: 'd1985_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《修行——为何，如何，有何结果？》——隆波帕默尊者',
          dateStr: '2013-05-08',
          talkDateDisplay: '2013/5/8',
          searchQueryHint: '修行 为何 如何 有何结果 2013年5月8日 隆波帕默',
        },
        {
          id: 'd1985_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《跨越生死的圣财》——隆波帕默尊者',
          dateStr: '2025-09-27',
          talkDateDisplay: '2025年09月27日',
          searchQueryHint: '跨越生死的圣财 2025年9月27日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1986,
      date: '2026-12-23',
      dateDisplay: '12月23日',
      weekdayLabel: '星期三',
      sessions: [
        {
          id: 'd1986_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '精勤地燃烧烦恼---阿姜巴山2023.03.17A',
          dateStr: '2023-03-17',
          talkDateDisplay: '2023.03.17A',
          sessionSuffix: 'A',
          searchQueryHint: '精勤地燃烧烦恼 阿姜巴山 2023.03.17',
        },
        {
          id: 'd1986_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《如实观照的方法》——隆波帕默尊者',
          dateStr: '2013-06-30',
          talkDateDisplay: '2013/6/30',
          searchQueryHint: '如实观照的方法 2013年6月30日 隆波帕默',
        },
        {
          id: 'd1986_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《什么才是对高僧大德最好的供养》——隆波帕默尊者',
          dateStr: '2025-09-28',
          talkDateDisplay: '2025年09月28日',
          searchQueryHint: '什么才是对高僧大德最好的供养 2025年9月28日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1987,
      date: '2026-12-24',
      dateDisplay: '12月24日',
      weekdayLabel: '星期四',
      sessions: [
        {
          id: 'd1987_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '心提升源于看见实相，而非追求“做对”--阿姜妮2023.03.17 (1)',
          dateStr: '2023-03-17',
          talkDateDisplay: '2023.03.17 (1)',
          searchQueryHint: '心提升源于看见实相 阿姜妮 2023.03.17',
        },
        {
          id: 'd1987_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《修行的两个阶段》——隆波帕默尊者',
          dateStr: '2013-07-21',
          talkDateDisplay: '2013/7/21',
          searchQueryHint: '修行的两个阶段 2013年7月21日 隆波帕默',
        },
        {
          id: 'd1987_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《法是无法通过思维来理解的》——隆波帕默尊者',
          dateStr: '2025-10-04',
          talkDateDisplay: '2025年10月04日',
          searchQueryHint: '法是无法通过思惟来理解的 2025年10月4日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1988,
      date: '2026-12-25',
      dateDisplay: '12月25日',
      weekdayLabel: '星期五',
      sessions: [
        {
          id: 'd1988_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '心提升源于看见实相，而非追求“做对”--阿姜妮2023.03.17 (2)',
          dateStr: '2023-03-17',
          talkDateDisplay: '2023.03.17 (2)',
          searchQueryHint: '心提升源于看见实相 阿姜妮 2023.03.17',
        },
        {
          id: 'd1988_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《怎么消业才是正确的》——隆波帕默尊者',
          dateStr: '2018-01-21',
          talkDateDisplay: '2018年1月21日A',
          sessionSuffix: 'A',
          searchQueryHint: '怎么消业才是正确的 2018年1月21日 隆波帕默',
        },
        {
          id: 'd1988_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《奢摩他与毗钵舍那的修行要点》——隆波帕默尊者',
          dateStr: '2025-10-05',
          talkDateDisplay: '2025年10月05日',
          searchQueryHint: '奢摩他与毗钵舍那的修行要点 2025年10月5日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1989,
      date: '2026-12-26',
      dateDisplay: '12月26日',
      weekdayLabel: '星期六',
      sessions: [
        {
          id: 'd1989_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《检测自心》——隆波帕默尊者',
          dateStr: '2022-11-28',
          talkDateDisplay: '2022/11/28',
          searchQueryHint: '检测自心 2022年11月28日 隆波帕默',
        },
        {
          id: 'd1989_2000_1',
          timeSlot: '20:00',
          periodLabel: '晚课',
          sequenceNote: '第1场',
          rawTitle: '《佛教僧侣在雨安居期间的法谈》——隆波帕默尊者',
          dateStr: '2025-10-07',
          talkDateDisplay: '2025年10月07日',
          searchQueryHint: '佛教僧侣在雨安居期间的法谈 2025年10月7日 隆波帕默',
        },
        {
          id: 'd1989_2000_2',
          timeSlot: '20:00',
          periodLabel: '晚课',
          sequenceNote: '第2场',
          rawTitle: '《阿毗达磨的由来》——隆波帕默尊者',
          dateStr: '2025-10-08',
          talkDateDisplay: '2025年10月08日',
          searchQueryHint: '阿毗达磨的由来 2025年10月8日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1990,
      date: '2026-12-27',
      dateDisplay: '12月27日',
      weekdayLabel: '星期日',
      sessions: [
        {
          id: 'd1990_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '本周日 10:00 课表留白（暂无安排）',
          dateStr: '',
          talkDateDisplay: '课表留白',
          isBlankSlot: true,
          searchQueryHint: '2026年12月27日 星期日 10:00',
        },
        {
          id: 'd1990_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《佛教徒的职责是学习戒定慧》——隆波帕默尊者',
          dateStr: '2025-10-11',
          talkDateDisplay: '2025年10月11日',
          searchQueryHint: '佛教徒的职责是学习戒定慧 2025年10月11日 隆波帕默',
        },
      ],
    },
  ],
};

export const SCHEDULE_2026_12_14_TO_12_20: WeeklyPracticeSchedule = {
  weekId: '2026-12-14_12-20',
  title: '日常 3 小时共修 · Zoom 播放课表',
  weekRangeLabel: '2026.12.14 – 12.20',
  zoomId: '8337654321',
  zoomPasscode: '123456',
  zoomJoinUrl: 'https://zoom.us/j/8337654321',
  posterImageUrl: '/assets/aistudio/mmexport1797258334273_d8398b3c.jpg',
  days: [
    {
      dayIndex: 1977,
      date: '2026-12-14',
      dateDisplay: '12月14日',
      weekdayLabel: '星期一',
      sessions: [
        {
          id: 'd1977_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.08阿姜给尊者开示（下）',
          dateStr: '2026-05-08',
          talkDateDisplay: '2026.05.08',
          searchQueryHint: '阿姜给尊者 2026.05.08 开示',
        },
        {
          id: 'd1977_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《菩提直通车》——隆波帕默尊者',
          dateStr: '2022-10-08',
          talkDateDisplay: '2022/10/8',
          searchQueryHint: '菩提直通车 2022年10月8日 隆波帕默',
        },
        {
          id: 'd1977_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《配药与服药：修行中的知行合一》——隆波帕默尊者',
          dateStr: '2025-08-30',
          talkDateDisplay: '2025年08月30日',
          searchQueryHint: '配药与服药 修行中的知行合一 2025年8月30日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1978,
      date: '2026-12-15',
      dateDisplay: '12月15日',
      weekdayLabel: '星期二',
      sessions: [
        {
          id: 'd1978_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.08阿姜妮开示（上）',
          dateStr: '2026-05-08',
          talkDateDisplay: '2026.05.08',
          searchQueryHint: '阿姜妮 2026.05.08 开示',
        },
        {
          id: 'd1978_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《直取涅槃的法》——隆波帕默尊者',
          dateStr: '2025-03-26',
          talkDateDisplay: '2025/3/26',
          searchQueryHint: '直取涅槃的法 2025年3月26日 隆波帕默',
        },
        {
          id: 'd1978_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《先在固定形式中训练，然后再应用到生活中》——隆波帕默尊者',
          dateStr: '2025-08-31',
          talkDateDisplay: '2025年08月31日',
          searchQueryHint: '先在固定形式中训练 然后再应用到生活中 2025年8月31日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1979,
      date: '2026-12-16',
      dateDisplay: '12月16日',
      weekdayLabel: '星期三',
      sessions: [
        {
          id: 'd1979_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.08阿姜妮开示（下）',
          dateStr: '2026-05-08',
          talkDateDisplay: '2026.05.08',
          searchQueryHint: '阿姜妮 2026.05.08 开示',
        },
        {
          id: 'd1979_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《在日常生活之中发展觉性》——隆波帕默尊者',
          dateStr: '2009-04-29',
          talkDateDisplay: '2009/4/29',
          searchQueryHint: '在日常生活之中发展觉性 2009年4月29日 隆波帕默',
        },
        {
          id: 'd1979_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《一旦执取，苦就会抵达心》——隆波帕默尊者',
          dateStr: '2025-09-06',
          talkDateDisplay: '2025年09月06日',
          searchQueryHint: '一旦执取 苦就会抵达心 2025年9月6日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1980,
      date: '2026-12-17',
      dateDisplay: '12月17日',
      weekdayLabel: '星期四',
      sessions: [
        {
          id: 'd1980_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.08阿姜松开示（上）',
          dateStr: '2026-05-08',
          talkDateDisplay: '2026.05.08',
          searchQueryHint: '阿姜松 2026.05.08 开示',
        },
        {
          id: 'd1980_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《修行要趁早》——隆波帕默尊者',
          dateStr: '2013-01-24',
          talkDateDisplay: '2013/1/24',
          searchQueryHint: '修行要趁早 2013年1月24日 隆波帕默',
        },
        {
          id: 'd1980_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《戒定慧是修行的基石》——隆波帕默尊者',
          dateStr: '2025-09-07',
          talkDateDisplay: '2025年09月07日',
          searchQueryHint: '戒定慧是修行的基石 2025年9月7日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1981,
      date: '2026-12-18',
      dateDisplay: '12月18日',
      weekdayLabel: '星期五',
      sessions: [
        {
          id: 'd1981_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.08阿姜松开示（下）',
          dateStr: '2026-05-08',
          talkDateDisplay: '2026.05.08',
          searchQueryHint: '阿姜松 2026.05.08 开示',
        },
        {
          id: 'd1981_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《从凡夫步入圣者》——隆波帕默尊者',
          dateStr: '2013-02-24',
          talkDateDisplay: '2013/2/24',
          searchQueryHint: '从凡夫步入圣者 2013年2月24日 隆波帕默',
        },
        {
          id: 'd1981_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《临终前的准备》——隆波帕默尊者',
          dateStr: '2025-09-13',
          talkDateDisplay: '2025年09月13日',
          searchQueryHint: '临终前的准备 2025年9月13日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1982,
      date: '2026-12-19',
      dateDisplay: '12月19日',
      weekdayLabel: '星期六',
      sessions: [
        {
          id: 'd1982_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '隆波帕默尊者开示直播',
          dateStr: '2026-12-19',
          talkDateDisplay: '2026年12月19日 实时直播',
          isLiveBroadcast: true,
          searchQueryHint: '隆波帕默尊者 2026年12月19日 直播',
        },
        {
          id: 'd1982_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《训练正确的界定》——隆波帕默尊者',
          dateStr: '2025-09-14',
          talkDateDisplay: '2025年09月14日',
          searchQueryHint: '训练正确的界定 2025年9月14日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1983,
      date: '2026-12-20',
      dateDisplay: '12月20日',
      weekdayLabel: '星期日',
      sessions: [
        {
          id: 'd1983_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《佛教与众不同之处：开发智慧》——隆波帕默尊者',
          dateStr: '2013-03-12',
          talkDateDisplay: '2013/3/12',
          searchQueryHint: '佛教与众不同之处 开发智慧 2013年3月12日 隆波帕默',
        },
        {
          id: 'd1983_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《空，并非空无》——隆波帕默尊者',
          dateStr: '2025-09-20',
          talkDateDisplay: '2025年09月20日',
          searchQueryHint: '空 并非空无 2025年9月20日 隆波帕默',
        },
      ],
    },
  ],
};

export const SCHEDULE_2026_12_07_TO_12_13: WeeklyPracticeSchedule = {
  weekId: '2026-12-07_12-13',
  title: '日常 3 小时共修 · Zoom 播放课表',
  weekRangeLabel: '2026.12.07 – 12.13',
  zoomId: '8337654321',
  zoomPasscode: '123456',
  zoomJoinUrl: 'https://zoom.us/j/8337654321',
  posterImageUrl: '/assets/aistudio/mmexport1796697757774_f2266f02.jpg',
  days: [
    {
      dayIndex: 1970,
      date: '2026-12-07',
      dateDisplay: '12月07日',
      weekdayLabel: '星期一',
      sessions: [
        {
          id: 'd1970_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.07B阿姜巴山开示（上）',
          dateStr: '2026-05-07',
          talkDateDisplay: '2026.05.07B',
          sessionSuffix: 'B',
          searchQueryHint: '阿姜巴山 2026.05.07 开示',
        },
        {
          id: 'd1970_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《攝護六根、三妙行、四念處、七覺支》——隆波帕默尊者',
          dateStr: '2021-07-10',
          talkDateDisplay: '2021/7/10',
          searchQueryHint: '摄护六根 三妙行 四念处 七觉支 2021年7月10日 隆波帕默',
        },
        {
          id: 'd1970_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《隆波帕默尊者直播》——隆波帕默尊者',
          dateStr: '2025-08-03',
          talkDateDisplay: '2025年08月03日',
          searchQueryHint: '唯有看见真相 疑问才会消失 2025年8月3日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1971,
      date: '2026-12-08',
      dateDisplay: '12月08日',
      weekdayLabel: '星期二',
      sessions: [
        {
          id: 'd1971_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.07B阿姜巴山开示（下）',
          dateStr: '2026-05-07',
          talkDateDisplay: '2026.05.07B',
          sessionSuffix: 'B',
          searchQueryHint: '阿姜巴山 2026.05.07 开示',
        },
        {
          id: 'd1971_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《身体被苦日夜啃食》——隆波帕默尊者',
          dateStr: '2024-03-21',
          talkDateDisplay: '2024/3/21',
          searchQueryHint: '身体被苦日夜啃食 2024年3月21日 隆波帕默',
        },
        {
          id: 'd1971_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《隆波帕默尊者直播》——隆波帕默尊者',
          dateStr: '2025-08-09',
          talkDateDisplay: '2025年08月09日',
          searchQueryHint: '通过刹那定也可抵达一心 2025年8月9日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1972,
      date: '2026-12-09',
      dateDisplay: '12月09日',
      weekdayLabel: '星期三',
      sessions: [
        {
          id: 'd1972_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.08阿姜巴山开示（上）',
          dateStr: '2026-05-08',
          talkDateDisplay: '2026.05.08',
          searchQueryHint: '阿姜巴山 2026.05.08 开示',
        },
        {
          id: 'd1972_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《轮回的过患》——隆波帕默尊者',
          dateStr: '2012-04-01',
          talkDateDisplay: '2012/4/1',
          searchQueryHint: '轮回的过患 2012年4月1日 隆波帕默',
        },
        {
          id: 'd1972_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《隆波帕默尊者直播》——隆波帕默尊者',
          dateStr: '2025-08-10',
          talkDateDisplay: '2025年08月10日',
          searchQueryHint: '学会正确的思维 要小心自己的念头 2025年8月10日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1973,
      date: '2026-12-10',
      dateDisplay: '12月10日',
      weekdayLabel: '星期四',
      sessions: [
        {
          id: 'd1973_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.08阿姜巴山开示（下）',
          dateStr: '2026-05-08',
          talkDateDisplay: '2026.05.08',
          searchQueryHint: '阿姜巴山 2026.05.08 开示',
        },
        {
          id: 'd1973_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《佛陀的每一条法都是为了实践》——隆波帕默尊者',
          dateStr: '2023-05-20',
          talkDateDisplay: '2023/5/20',
          searchQueryHint: '佛陀的每一条法都是为了实践 2023年5月20日 隆波帕默',
        },
        {
          id: 'd1973_2000_1',
          timeSlot: '20:00',
          periodLabel: '晚课',
          sequenceNote: '第1场',
          rawTitle: '《隆波帕默尊者直播》——隆波帕默尊者',
          dateStr: '2025-08-10',
          talkDateDisplay: '2025年08月10日',
          searchQueryHint: '学会正确的思维 要小心自己的念头 2025年8月10日',
        },
        {
          id: 'd1973_2000_2',
          timeSlot: '20:00',
          periodLabel: '晚课',
          sequenceNote: '第2场',
          rawTitle: '《体会心的自然与刻意》——隆波帕默尊者',
          dateStr: '2025-08-29',
          talkDateDisplay: '2025年08月29日',
          searchQueryHint: '体会心的自然与刻意 2025年8月29日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1974,
      date: '2026-12-11',
      dateDisplay: '12月11日',
      weekdayLabel: '星期五',
      sessions: [
        {
          id: 'd1974_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.08阿姜给尊者开示（上）',
          dateStr: '2026-05-08',
          talkDateDisplay: '2026.05.08',
          searchQueryHint: '阿姜给尊者 2026.05.08 开示',
        },
        {
          id: 'd1974_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《修行一定要抓住原则》——隆波帕默尊者',
          dateStr: '2025-08-16',
          talkDateDisplay: '2025年08月10日（档案实录 2025-08-16）',
          searchQueryHint: '修行一定要抓住原则 2025年8月16日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1975,
      date: '2026-12-12',
      dateDisplay: '12月12日',
      weekdayLabel: '星期六',
      sessions: [
        {
          id: 'd1975_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '隆波帕默尊者开示直播',
          dateStr: '2026-12-12',
          talkDateDisplay: '2026年12月12日 实时直播',
          isLiveBroadcast: true,
          searchQueryHint: '隆波帕默尊者 2026年12月12日 直播',
        },
        {
          id: 'd1975_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《隆波帕默尊者直播》——隆波帕默尊者',
          dateStr: '2025-08-17',
          talkDateDisplay: '2025年08月17日',
          searchQueryHint: '抽丝剥茧去观察自己 2025年8月17日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1976,
      date: '2026-12-13',
      dateDisplay: '12月13日',
      weekdayLabel: '星期日',
      sessions: [
        {
          id: 'd1976_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '隆波帕默尊者开示直播',
          dateStr: '2026-12-13',
          talkDateDisplay: '2026年12月13日 实时直播',
          isLiveBroadcast: true,
          searchQueryHint: '隆波帕默尊者 2026年12月13日 直播',
        },
        {
          id: 'd1976_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《以戒御敌，以定退敌，以慧杀敌》——隆波帕默尊者',
          dateStr: '2025-08-24',
          talkDateDisplay: '2025年08月24日',
          searchQueryHint: '以戒御敌 以定退敌 以慧杀敌 2025年8月24日 隆波帕默',
        },
      ],
    },
  ],
};

export const SCHEDULE_2026_11_23_TO_11_29: WeeklyPracticeSchedule = {
  weekId: '2026-11-23_11-29',
  title: '日常 3 小时共修 · Zoom 播放课表',
  weekRangeLabel: '2026.11.23 – 11.29',
  zoomId: '8337654321',
  zoomPasscode: '123456',
  zoomJoinUrl: 'https://zoom.us/j/8337654321',
  posterImageUrl: '/assets/aistudio/mmexport1795344595252_a97f8fba.jpg',
  days: [
    {
      dayIndex: 1956,
      date: '2026-11-23',
      dateDisplay: '11月23日',
      weekdayLabel: '星期一',
      sessions: [
        {
          id: 'd1956_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.07 阿姜给尊者开示（上）',
          dateStr: '2026-05-07',
          talkDateDisplay: '2026.05.07',
          searchQueryHint: '阿姜给尊者 2026.05.07 开示',
        },
        {
          id: 'd1956_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《辨识不出自身的烦恼，修行就无法进步》——隆波帕默尊者',
          dateStr: '2019-08-03',
          talkDateDisplay: '2019年8月3日A',
          sessionSuffix: 'A',
          searchQueryHint: '辨识不出自身的烦恼 2019年8月3日 隆波帕默',
        },
        {
          id: 'd1956_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《隆波帕默尊者开示》——隆波帕默尊者',
          dateStr: '2025-06-28',
          talkDateDisplay: '2025年06月28日',
          searchQueryHint: '连鬼都怕三法印 2025年6月28日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1957,
      date: '2026-11-24',
      dateDisplay: '11月24日',
      weekdayLabel: '星期二',
      sessions: [
        {
          id: 'd1957_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.07 阿姜给尊者开示（下）',
          dateStr: '2026-05-07',
          talkDateDisplay: '2026.05.07',
          searchQueryHint: '阿姜给尊者 2026.05.07 开示',
        },
        {
          id: 'd1957_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《心安住是工具，心宁静是力量》——隆波帕默尊者',
          dateStr: '2020-12-26',
          talkDateDisplay: '2020/12/26',
          searchQueryHint: '心安住是工具 心宁静是力量 2020年12月26日',
        },
        {
          id: 'd1957_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《求功德享世间乐，悟善法破生死链》——隆波帕默尊者',
          dateStr: '2025-06-29',
          talkDateDisplay: '2025年06月29日',
          searchQueryHint: '求功德享世间乐 悟善法破生死链 2025年6月29日',
        },
      ],
    },
    {
      dayIndex: 1958,
      date: '2026-11-25',
      dateDisplay: '11月25日',
      weekdayLabel: '星期三',
      sessions: [
        {
          id: 'd1958_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.07 阿姜纳开示（上）',
          dateStr: '2026-05-07',
          talkDateDisplay: '2026.05.07',
          searchQueryHint: '阿姜纳 2026.05.07 开示',
        },
        {
          id: 'd1958_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《训练减少自己的自私》——隆波帕默尊者',
          dateStr: '2021-01-24',
          talkDateDisplay: '2021/1/24',
          searchQueryHint: '训练减少自己的自私 2021年1月24日',
        },
        {
          id: 'd1958_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《戒定慧的要点》——隆波帕默尊者',
          dateStr: '2025-07-05',
          talkDateDisplay: '2025年07月05日',
          searchQueryHint: '戒定慧的要点 2025年7月5日 隆波帕默',
        },
      ],
    },
    {
      dayIndex: 1959,
      date: '2026-11-26',
      dateDisplay: '11月26日',
      weekdayLabel: '星期四',
      sessions: [
        {
          id: 'd1959_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.07 阿姜纳开示（下）',
          dateStr: '2026-05-07',
          talkDateDisplay: '2026.05.07',
          searchQueryHint: '阿姜纳 2026.05.07 开示',
        },
        {
          id: 'd1959_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《自己的身心就是道场》——隆波帕默尊者',
          dateStr: '2021-04-30',
          talkDateDisplay: '2021/4/30',
          searchQueryHint: '自己的身心就是道场 2021年4月30日',
        },
        {
          id: 'd1959_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《每天前进一步也很好》——隆波帕默尊者',
          dateStr: '2025-07-06',
          talkDateDisplay: '2025年07月06日',
          searchQueryHint: '每天前进一步也很好 2025年7月6日',
        },
      ],
    },
    {
      dayIndex: 1960,
      date: '2026-11-27',
      dateDisplay: '11月27日',
      weekdayLabel: '星期五',
      sessions: [
        {
          id: 'd1960_0620',
          timeSlot: '06:20',
          periodLabel: '早课',
          rawTitle: '2026.05.07 阿姜妮开示（上）',
          dateStr: '2026-05-07',
          talkDateDisplay: '2026.05.07',
          searchQueryHint: '阿姜妮 2026.05.07 开示',
        },
        {
          id: 'd1960_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《你信吗？看破世间的方式居然是向内自我探索》——隆波帕默尊者',
          dateStr: '2021-08-28',
          talkDateDisplay: '2021/8/28',
          searchQueryHint: '你信吗 看破世间的方式 2021年8月28日',
        },
        {
          id: 'd1960_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《以实修呵护佛教》——隆波帕默尊者',
          dateStr: '2025-07-10',
          talkDateDisplay: '2025年07月10日',
          sessionSuffix: 'A',
          searchQueryHint: '以实修呵护佛教 2025年7月10日',
        },
      ],
    },
    {
      dayIndex: 1961,
      date: '2026-11-28',
      dateDisplay: '11月28日',
      weekdayLabel: '星期六',
      sessions: [
        {
          id: 'd1961_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《中道的“中”》——隆波帕默尊者',
          dateStr: '2021-08-29',
          talkDateDisplay: '2021/8/29',
          searchQueryHint: '中道的中 2021年8月29日 隆波帕默',
        },
        {
          id: 'd1961_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《如何呵护好佛教》——隆波帕默尊者',
          dateStr: '2025-07-12',
          talkDateDisplay: '2025年07月12日',
          searchQueryHint: '如何呵护好佛教 2025年7月12日',
        },
      ],
    },
    {
      dayIndex: 1962,
      date: '2026-11-29',
      dateDisplay: '11月29日',
      weekdayLabel: '星期日',
      sessions: [
        {
          id: 'd1962_1000',
          timeSlot: '10:00',
          periodLabel: '午前',
          rawTitle: '《就算学阿毗达摩，也别小瞧经藏》——隆波帕默尊者',
          dateStr: '2021-05-01',
          talkDateDisplay: '2021/5/1',
          searchQueryHint: '就算学阿毗达摩 也别小瞧经藏 2021年5月1日',
        },
        {
          id: 'd1962_2000',
          timeSlot: '20:00',
          periodLabel: '晚课',
          rawTitle: '《苦是生命的常态》——隆波帕默尊者',
          dateStr: '2025-07-13',
          talkDateDisplay: '2025年07月13日',
          searchQueryHint: '苦是生命的常态 2025年7月13日',
        },
      ],
    },
  ],
};

export const CURRENT_THREE_HOUR_SCHEDULE: WeeklyPracticeSchedule = SCHEDULE_2026_12_28_TO_01_03;

export const THREE_HOUR_COMMON_CHANTING_SESSIONS: DailyPracticeSession[] = [
  {
    id: 'common_invitation_to_devas',
    timeSlot: '共修前导',
    periodLabel: '邀请天神',
    rawTitle: 'An Invitation to the Devas ❖ Buddhist Chanting with Pāli & English Text ❖（邀请天神）',
    dateStr: '',
    talkDateDisplay: 'Chanting 唱诵 · 11 句 · 02:23',
    lessonId: 'invitation_to_devas',
    searchQueryHint: '邀请天神 An Invitation to the Devas Samanta Sagge Dhammassavana 巴利语',
  },
  {
    id: 'common_five_precepts',
    timeSlot: '受戒仪轨',
    periodLabel: '五戒前导',
    rawTitle: '上座部佛教受持三皈五戒（巴利原文 · 泰语为辅）',
    dateStr: '',
    talkDateDisplay: 'Chanting 唱诵 · 40 句',
    lessonId: 'lesson_pali_five_precepts',
    searchQueryHint: '受持三皈五戒 巴利语',
  },
  {
    id: 'common_wat_morning',
    timeSlot: '早课仪轨',
    periodLabel: 'Wat 早课',
    rawTitle: 'Wat Pacharoenrat 早课完整诵念（Morning Chants · 巴利原文为主）',
    dateStr: '',
    talkDateDisplay: 'Chanting 唱诵 · 45 句 · 8 源',
    lessonId: 'lesson_wat_pacharoenrat_morning',
    searchQueryHint: 'Wat Pacharoenrat 早课 Morning Chants 礼敬三宝 Pubbabhaganamakara 巴利语',
  },
  {
    id: 'common_wat_evening',
    timeSlot: '晚课仪轨',
    periodLabel: 'Wat 晚课',
    rawTitle: 'Wat Pacharoenrat 晚课完整诵念（Evening Chants · 巴利原文为主）',
    dateStr: '',
    talkDateDisplay: 'Chanting 唱诵 · 29 句 · 7 源',
    lessonId: 'lesson_wat_pacharoenrat_evening',
    searchQueryHint: 'Wat Pacharoenrat 晚课 Evening Chants 随念三宝 Buddhānussati 巴利语',
  },
  {
    id: 'common_mon_phithi_evening',
    timeSlot: '全国标准晚课',
    periodLabel: '《มนต์พิธี》晚课',
    rawTitle: '《มนต์พิธี》泰国全国标准晚课（ทำวัตรเย็น · 完整十节 72 句 · 含三宝忏悔·四资具省思·回向·慈心）',
    dateStr: '',
    talkDateDisplay: 'Chanting 唱诵 · 72 句 · 18:57 · 含直链 MP3',
    lessonId: 'lesson_mon_phithi_evening',
    searchQueryHint: 'มนต์พิธี 做晚课 ทำวัตรเย็น 泰国标准晚课 佛法僧忏悔 四资具省思 อิมินา แผ่เมตตา MP3',
  },
  {
    id: 'common_wat_special',
    timeSlot: '护卫省思',
    periodLabel: 'MP3 & 护卫经',
    rawTitle: '特别省思、慈经与护卫经总集（Special Chants & Parittas · 含直链 MP3 与时间戳）',
    dateStr: '',
    talkDateDisplay: 'Chanting 唱诵 · 27 句 · 含直链 MP3',
    lessonId: 'lesson_wat_pacharoenrat_special',
    searchQueryHint: '护卫经 Paritta 慈经 Karaniya Metta 五常省思 三十二身分 转法轮经 宝经 吉祥经 八大胜利偈 MP3',
  },
  {
    id: 'common_morning_chanting',
    timeSlot: '早晚常诵',
    periodLabel: '四念处早课',
    rawTitle: '南传早晚课（巴利原文）+ 五思法 + 隆波·慈悲喜舍',
    dateStr: '',
    talkDateDisplay: 'Chanting 唱诵 · 76 句',
    lessonId: 'lesson_pali_morning_chanting',
    searchQueryHint: '南传早晚课 巴利文 五思法 慈悲喜舍 四念处',
  },
];

export const ALL_THREE_HOUR_SCHEDULES: WeeklyPracticeSchedule[] = [
  SCHEDULE_2026_12_28_TO_01_03,
  SCHEDULE_2026_12_21_TO_12_27,
  SCHEDULE_2026_12_14_TO_12_20,
  SCHEDULE_2026_12_07_TO_12_13,
  SCHEDULE_2026_11_23_TO_11_29,
];

const GENERIC_TALK_TITLES = new Set([
  '隆波帕默尊者直播',
  '隆波帕默尊者开示',
  '隆波帕默尊者开示直播',
]);

function cleanKeywordForSearch(rawTitle: string): string {
  const bracketMatch = rawTitle.match(/《([^》]+)》/);
  if (bracketMatch?.[1]) return bracketMatch[1].trim();
  return rawTitle.replace(/——.*$/, '').trim();
}

const DHAMMA_COM_BE_ARCHIVE: Record<string, string> = {
  '2009': 'https://www.dhamma.com/download/2552/',
  '2012': 'https://www.dhamma.com/download/2555/',
  '2013': 'https://www.dhamma.com/download/2556/',
  '2018': 'https://www.dhamma.com/download/2561/',
  '2019': 'https://www.dhamma.com/download/2562/',
  '2020': 'https://www.dhamma.com/download/2563/',
  '2021': 'https://www.dhamma.com/download/2564/',
  '2022': 'https://www.dhamma.com/download/2565/',
  '2023': 'https://www.dhamma.com/download/2566/',
  '2024': 'https://www.dhamma.com/download/2567/',
  '2025': 'https://www.dhamma.com/download/2568/',
  '2026': 'https://www.dhamma.com/download/2569/',
};

export function resolveScheduleSessionResources(
  session: DailyPracticeSession,
  allLessons: CuratedLesson[] = CURATED_LESSONS_PRESETS
): ResolvedSessionResources {
  const { dateStr, sessionSuffix, rawTitle } = session;
  const isOtherTeacher = /阿姜/.test(rawTitle) && !/隆波帕默/.test(rawTitle);
  const cleanTitle = cleanKeywordForSearch(rawTitle);
  const isSpecificTitle = cleanTitle.length >= 4 && !GENERIC_TALK_TITLES.has(cleanTitle);

  const allAudioItems = [
    ...SOLIDIFIED_AUDIO_CATALOG_2026.items,
    ...SOLIDIFIED_AUDIO_CATALOG_2025.items,
  ];

  let matchedAudio: LuangporPairedItem | null = null;
  if (!isOtherTeacher && dateStr) {
    const sameDateAudio = allAudioItems.filter((item) => Boolean(item.date) && item.date === dateStr);
    const titleMatchedAudio = isSpecificTitle
      ? allAudioItems.find((item) => item.chinese?.title?.includes(cleanTitle)) || null
      : null;

    if (
      titleMatchedAudio &&
      (sameDateAudio.length === 0 || !sameDateAudio.some((item) => item.chinese?.title?.includes(cleanTitle)))
    ) {
      matchedAudio = titleMatchedAudio;
    } else {
      matchedAudio =
        sameDateAudio.find(
          (item) =>
            (!sessionSuffix || !item.sessionSuffix || item.sessionSuffix === sessionSuffix) &&
            Boolean(item.chinese?.mp3Url)
        ) ||
        sameDateAudio.find(
          (item) =>
            !sessionSuffix || !item.sessionSuffix || item.sessionSuffix === sessionSuffix
        ) ||
        sameDateAudio[0] ||
        null;
    }
  }

  const resolvedDateStr = matchedAudio?.date || dateStr;

  const matchedLesson = session.lessonId
    ? allLessons.find((l) => l.id === session.lessonId) || null
    : isOtherTeacher || !resolvedDateStr
    ? null
    : allLessons.find((l) => Boolean(l.date) && l.date === resolvedDateStr) || null;

  const matchedYouTube =
    isOtherTeacher || !resolvedDateStr
      ? null
      : SOLIDIFIED_YOUTUBE_CATALOG.items.find((item) => Boolean(item.date) && item.date === resolvedDateStr) || null;

  const hasAnySiteContent = Boolean(
    matchedLesson ||
      matchedAudio?.thai?.mp3Url ||
      matchedAudio?.chinese?.mp3Url ||
      matchedYouTube?.thai?.videoId ||
      matchedYouTube?.chinese?.videoId
  );

  const keyword = cleanTitle || session.searchQueryHint;
  const cnYear = resolvedDateStr.slice(0, 4);

  return {
    matchedLesson,
    matchedAudio,
    matchedYouTube,
    hasAnySiteContent,
    externalSearchLinks: {
      dhammaCnSearchUrl: `https://www.dhamma.cn/index.php?search=${encodeURIComponent(keyword)}`,
      dhammaComArchiveUrl: DHAMMA_COM_BE_ARCHIVE[cnYear] || 'https://www.dhamma.com/audio/',
      youtubeChineseSearchUrl: `https://www.youtube.com/@JieTuoYuan/search?query=${encodeURIComponent(keyword)}`,
      youtubeThaiLiveUrl: 'https://www.youtube.com/@luangpupramote/streams',
      youtubeChineseLiveUrl: 'https://www.youtube.com/@JieTuoYuan/streams',
    },
  };
}
