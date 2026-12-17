export type WordStatus = 'unmarked' | 'learning' | 'mastered';

export interface TargetWordData {
  thai: string;
  romanization?: string;
  chinese?: string;
  rootBreakdown?: string;
  tip?: string;
  isCore?: boolean;
}

export interface WordToken {
  id: string;
  thai: string;
  romanization: string; // Chula adapted IPA
  chinese: string;
  tip?: string; // Teaching CoT / pronunciation guidance
  duration?: number;
  startOffset?: number; // relative start seconds within the sentence
  endOffset?: number;   // relative end seconds within the sentence
  isCore?: boolean;     // Highlighted Dhamma core vocabulary
  rootBreakdown?: string; // e.g., "มิจฉา (邪/错) + สมาธิ (禅定)"
  status?: WordStatus;
  pali?: string; // Canonical IAST Pali word (when Pali primary display is enabled)
}

export interface SubtitleLine {
  id: number;
  timeStart: string; // e.g. "00:15"
  timeEnd: string;
  secondsStart: number;
  secondsEnd: number;
  thai: string;
  romanization: string; // Chula adapted IPA
  chinese: string;
  english?: string; // 英文原义对照（如 Buddhist Chants Pali-Thai-English）
  dhammaNote?: string; // 法义讲解与背景提示
  pali?: string; // 巴利语原文 (IAST 罗马转写为主显示)
  words: WordToken[];
}

export type MaskMode = 'all' | 'blur_cn' | 'hide_th' | 'blind_audio';

// 核心功能标签页定义
export type ActiveTab = 
  | 'mainland_offline'   // 音频学习（优先推荐 · 海内外通用）
  | 'dual_sync_player'   // 视频学习（泰中双视频同步对齐放映机）
  | 'daily_three_hour'   // 日常 3 小时共修课表（每周更新课表并与站内法谈联动）
  | 'phonetic_lego'      // 积木式声韵拼音实验室（选字母即刻变调、出声、SVG五调曲线、同音五调对比盘）
  | 'zoom_slides'        // Zoom 讲义（左侧大字 + 右侧 SVG 禅意 10 页幻灯片，极简放映与独立 HTML 导出）
  | 'sati_counter'       // Sati 听法觉知实时看板（随听随点、S/R/L/M 快捷键、觉知频率走势、打卡结缘报告）
  | 'student_promo'      // 共学指南（通关指南、学员心法、每周1小时办学规程、全勤季度滚动奖）
  | 'host_sop'           // 带读 SOP（主持人带读 5 步流程）
  | 'keyboard_lab'       // 键盘打卡（Kedmanee 泰语键盘盲打实战）
  | 'registration_checkin' // 免费注册、打卡记录、小助手共学与登录日志
  | 'paragraph_analyzer' // 段落智能解构（纯前端离线朱拉音标解构，脱离外部大模型依赖）
  | 'course_manager'     // 课件分发与导入导出（深度对接 LR 官方 TSV/Excel/JSON 规范）
  | 'hidden_catalog';    // 隐藏款定向分享专题目录（仅通过专属 URL Hash 访问，不在主目录暴露）

// 注册学员基本信息
export interface RegisteredStudent {
  id: string;
  name: string;
  wechatOrPhone: string;
  learningGoal: string;
  thaiLevel: 'zero' | 'beginner' | 'intermediate';
  dailyTarget: string;
  registeredAt: string;
  lastLoginAt: string;
  loginCount: number;
  streakDays: number;
  lastCheckinDate?: string;
  totalCheckins: number;
  keyboardPracticeCount: number;
  wordsMasteredCount: number;
  videoMinutesStudied: number;
  avatarSeed?: string;
  role: 'student' | 'ta' | 'guest' | 'admin';
  passwordHash?: string; // 密码哈希 (客户端 sha256(password + '::' + id)，仅在本地与云端同步层内部使用)
}

// 学员登录记录 (包含每个人登录情况与轨迹)
export interface UserLoginLog {
  id: string;
  studentId: string;
  studentName: string;
  wechatOrPhone: string;
  timestamp: number;
  timeStr: string;
  action: 'register' | 'login' | 'auto_login' | 'auto_device_registered' | 'statement_claim_login';
  device: string;
}

// 学员打卡与学习记录
export interface StudyCheckinRecord {
  id: string;
  studentId: string;
  studentName: string;
  date: string; // YYYY-MM-DD
  timeStr: string;
  streakDay: number;
  notes: string;
  type: 'daily_checkin' | 'keyboard_finish' | 'word_mastery' | 'video_milestone' | 'identity_statement';
  summary: string;
}

export interface DualVideoConfig {
  id?: string;
  title: string;
  thaiVideoUrl: string;       // YouTube URL / embed or HTML5 stream
  chineseVideoUrl: string;    // YouTube URL / embed or HTML5 stream
  offsetSeconds: number;      // Chinese track offset in seconds (+ means Chinese starts later)
  thaiVolume: number;         // 0 to 1
  chineseVolume: number;      // 0 to 1
}

export type ListeningStep = 'idle' | 'thai_first' | 'pause_gap' | 'chinese_trans' | 'thai_replay';

export interface EarCatchMetric {
  id: string;
  thai: string;
  romanization: string;
  chinese: string;
  shortcutKey?: string;  // e.g. 'S', 'R', 'L', 'M'
  count: number;
  targetCount: number;
}

export interface SatiCaptureRecord {
  id: string;
  timestamp: string;
  thaiWord: string;
  chinese: string;
  shortcut: string;
  totalAtTime: number;
}

export interface CoursePreset {
  id: string;
  title: string;
  speaker: string;
  source: string;
  tag: string;
  subtitles: SubtitleLine[];
}

export interface KeyboardPracticeItem {
  id: string;
  category: 'dhamma' | 'daily' | 'course';
  thai: string;
  romanization: string;
  chinese: string;
  explanation: string;
}

export interface ParagraphAnalysisResult {
  rawParagraph: string;
  sentences: SubtitleLine[];
  coreKeywords: Array<{
    thai: string;
    romanization: string;
    chinese: string;
    count: number;
    explanation: string;
  }>;
  overallSummary: string;
  paliGrammarTips: string[];
}

export interface StudentProfile {
  id: string;
  name: string;
  phoneOrWechat?: string;
  role: 'student' | 'ta' | 'guest';
  attendedClasses: number;
  streakDays: number;
  isFullAttendanceThisQuarter: boolean;
  avatarSeed?: string;
  joinDate: string;
}

export interface ZoomMeetingInfo {
  meetingTopic: string;
  meetingId: string;
  passcode: string;
  joinUrl: string;
  practiceRoomUrl: string;
  scheduleNotice: string;
}

export type CuratedLessonCategory = 'dhamma_talk' | 'chanting';

// 预制精品课件库模型
export interface CuratedLesson {
  id: string;
  date: string; // YYYY-MM-DD (无日期则留空)
  isPinnedTop?: boolean; // 是否置顶推荐（不受日期倒序影响，始终排在法谈类首位）
  category?: CuratedLessonCategory;
  title: string;
  chineseTitle: string;
  speaker: string;
  source: string;
  thaiVideoUrl: string;
  chineseVideoUrl: string;
  thaiVideoId: string;
  chineseVideoId: string;
  defaultOffsetSeconds: number;
  totalSentences: number;
  tags: string[];
  keyTerms: Array<{
    thai: string;
    romanization: string;
    chinese: string;
    explanation: string;
    shortcutKey?: string;
  }>;
  subtitles: SubtitleLine[];
  // 课件多态媒体与协同审核流程字段
  chineseMediaType?: 'youtube' | 'mp4' | 'mp3';
  curationType?: 'official' | 'community';
  alignedBy?: string;
  status?: 'draft' | 'pending' | 'approved' | 'rejected';
  submittedBy?: {
    id: string;
    name: string;
    emailOrPhone?: string;
  };
  submittedAt?: string;
  approvedBy?: string;
  approvedAt?: string;
  reviewNote?: string;
  mediaLinks?: ChantMediaLink[]; // 多源音视频对照链接（YouTube、精确时间戳跳转、直链 MP3、官网参考）
}

export interface ChantMediaLink {
  id: string;
  label: string;
  kind: 'youtube' | 'youtube_timestamp' | 'mp3' | 'reference';
  url: string;
  startSeconds?: number;
  description?: string;
  isPrimary?: boolean;
}

export interface YouTubePairedVideoItem {
  videoId: string;
  title: string;
  url: string;
  publishedText?: string;
  durationText?: string;
  gregorianDate?: string;
  isRerun?: boolean;
  isLiveNow?: boolean;
  isUpcoming?: boolean;
  sourceTab?: 'videos' | 'streams';
  streamState?: 'live_now' | 'upcoming' | 'formal_vod' | 'stream_archive' | 'rerun';
  thumbnailUrl?: string;
}

export interface YouTubePairedTalkItem {
  id: string;
  date: string;
  isRerun: boolean;
  matchedLessonId?: string;
  thaiCaptionStatus: 'manual' | 'asr' | 'none' | 'client_check_needed';
  thai: YouTubePairedVideoItem | null;
  chinese: YouTubePairedVideoItem | null;
  thaiCandidates?: YouTubePairedVideoItem[];
  chineseCandidates?: YouTubePairedVideoItem[];
}

export interface YouTubeOtherTeacherVideoItem extends YouTubePairedVideoItem {
  channelRole: 'thai_temple' | 'chinese_jietuoyuan';
}

export interface SourceSiteDigestItem {
  id: string;
  name: string;
  domain: string;
  url: string;
  latestDate?: string;
  statusLabel: string;
  latestHeadline: string;
  latestUrl?: string;
  latestAudioUrl?: string;
  latestAudioTitle?: string;
  hasNewSincePrevSync?: boolean;
}

export interface SourcesDigestResponse {
  checkedAt: string;
  items: SourceSiteDigestItem[];
  isSolidified?: boolean;
}

export interface YouTubePairedCatalogResponse {
  fetchedAt: number;
  total: number;
  pairedCount: number;
  thaiCount: number;
  chineseCount: number;
  captionApiEnabled: boolean;
  thaiChannelUrl: string;
  chineseChannelUrl: string;
  items: YouTubePairedTalkItem[];
  recentTeacherVideos?: YouTubeOtherTeacherVideoItem[];
  upcomingStreams?: YouTubeOtherTeacherVideoItem[];
  isSolidified?: boolean;
  solidifiedAt?: string;
}

// 独立安全管理后台审计日志
export interface AdminAuditLog {
  id: string;
  timestamp: number;
  timeStr: string;
  action: 'unlock_success' | 'unlock_failed' | 'passphrase_changed' | 'data_exported' | 'record_deleted' | 'offset_calibrated';
  details: string;
  device: string;
}

// 独立安全管理后台会话状态
export interface AdminSessionState {
  isAuthenticated: boolean;
  unlockedAt: number | null;
  expiresAt: number | null;
  adminName: string;
  email?: string;
}

// 公共前台脱敏共学动态流
export interface PublicZenActivity {
  id: string;
  maskedStudentName: string;
  activityType: 'daily_checkin' | 'keyboard_finish' | 'word_mastery' | 'video_milestone' | 'identity_statement';
  summary: string;
  timeAgo: string;
  timestamp: number;
  streakDay?: number;
}

// ==========================================
// dhamma.com 法谈实录文本解构实验室类型定义
// ==========================================
export type DhammaSemanticDomain =
  | 'sensory_listen'   // 听觉感官（ฟัง / ได้ยิน / เสียง）
  | 'sensory_see'      // 视觉观照（ดู / เห็น / มอง / เพ่ง）
  | 'awareness_mind'   // 觉知与正念（รู้ / รู้สึกตัว / สติ / หลง）
  | 'khandha_sense'    // 五蕴与核心法义（จิต / กาย / ขันธ์ / ไตรลักษณ์ / สมาธิ / ปัญญา）
  | 'logic_connector'; // 逻辑关系与介词/连词（ถ้า / แต่ / ก็ / แล้ว / จึง / เพราะ / เพื่อ）

export interface DhammaTranscriptSentence {
  id: string;
  articleId: number;
  articleTitle: string;
  articleDate: string;
  thai: string;
}

export interface DhammaTranscriptArticle {
  id: number;
  date: string;
  thaiDateLabel: string;
  title: string;
  url: string;
  tags: string[];
  excerpt: string;
  sentences: string[];
  wordCount: number;
}

export interface DecomposedWordNode {
  id: string;
  thai: string;
  ipa: string;
  chinese: string;
  domain: DhammaSemanticDomain;
  domainLabel: string;
  count: number;
  articleCount: number;
  clusterIds: string[];
  sampleSentenceIds: string[];
}

export interface SemanticClusterNode {
  id: string;
  thai: string;
  ipa: string;
  chinese: string;
  count: number;
  source: 'collocation' | 'tag';
  wordIds: string[];
  patternIds: string[];
  sampleSentenceIds: string[];
}

export interface SentencePatternSlot {
  text: string;
  role: 'logic' | 'sensory' | 'dhamma' | 'phrase';
}

export interface SentencePatternMatch {
  sentenceId: string;
  articleId: number;
  articleTitle: string;
  thai: string;
  slots: SentencePatternSlot[];
}

export interface SentencePatternNode {
  id: string;
  name: string;
  formula: string;
  chineseSummary: string;
  habitTag: string;
  count: number;
  wordIds: string[];
  matches: SentencePatternMatch[];
}

export interface ParableNode {
  id: string;
  keyword: string;
  title: string;
  ipa: string;
  meaning: string;
  count: number;
  articleTitles: string[];
  sampleSentenceIds: string[];
}

export interface DecomposedCorpus {
  fetchedAt: string;
  source: 'snapshot' | 'live';
  articleCount: number;
  sentenceCount: number;
  totalTokens: number;
  logicRatioPercent: number;
  articles: DhammaTranscriptArticle[];
  sentencesById: Record<string, DhammaTranscriptSentence>;
  words: DecomposedWordNode[];
  clusters: SemanticClusterNode[];
  patterns: SentencePatternNode[];
  parables: ParableNode[];
}

export type DhammaLabSolution = 'topology' | 'apple' | 'google' | 'musk';

