import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  CuratedLesson,
  SourcesDigestResponse,
  YouTubeOtherTeacherVideoItem,
  YouTubePairedCatalogResponse,
  YouTubePairedTalkItem,
} from '../types';
import {
  OFFICIAL_DIRECTORY_LINKS,
  LuangporPairedCatalogResponse,
  LuangporPairedItem,
  fetchLuangporPairedCatalog,
} from '../services/offlineAudioStorage';
import { OFFICIAL_THAI_STREAMS_URL } from '../data/officialChannels';
import { SOLIDIFIED_YOUTUBE_CATALOG } from '../data/solidifiedYouTubeCatalog';
import { SOLIDIFIED_AUDIO_CATALOG_2026 } from '../data/solidifiedAudioCatalog2026';
import { SOLIDIFIED_AUDIO_CATALOG_2025 } from '../data/solidifiedAudioCatalog2025';
import { SOLIDIFIED_SOURCES_DIGEST } from '../data/solidifiedSourcesDigest';
import {
  Headphones,
  Video,
  ChevronDown,
  ChevronUp,
  Search,
  RefreshCw,
  Upload,
  Link2,
  Play,
  ExternalLink,
  FolderOpen,
  Mic,
  Library,
  FileText,
} from 'lucide-react';

interface UnifiedMediaSelectorBarProps {
  mode: 'audio' | 'video';
  onSwitchMode: (mode: 'audio' | 'video') => void;
  lessons: CuratedLesson[];
  currentLessonId: string;
  currentDate?: string;
  isUnmatchedCustomMedia?: boolean;
  unmatchedMediaLabel?: string;
  onSelectLesson: (lesson: CuratedLesson) => void;

  // 官方音频目录（若父级未传，组件也可自行拉取共享）
  pairedAudioCatalog?: LuangporPairedCatalogResponse | null;
  isAudioCatalogLoading?: boolean;
  audioCatalogError?: string | null;
  audioCatalogYear?: '2026' | '2025';
  onChangeAudioCatalogYear?: (year: '2026' | '2025') => void;
  onRefreshAudioCatalog?: () => void;

  // 选源动作
  onSelectAudioTrack: (params: {
    mp3Url: string;
    fileName: string;
    fileCode?: string;
    dateLabel?: string;
    trackType: 'thai_audio' | 'chinese_audio';
  }) => void;
  onCacheAudioTrack?: (params: {
    key: string;
    mp3Url: string;
    fileName: string;
    fileCode?: string;
    trackType: 'thai_audio' | 'chinese_audio';
  }) => void;
  cachingKey?: string | null;
  cachingProgress?: string;
  onSelectYouTubePair: (item: YouTubePairedTalkItem) => void;
  onLoadCustomMediaPair: (params: {
    thaiUrl: string;
    chineseUrl?: string;
    title?: string;
    mediaType: 'audio' | 'video';
  }) => void;
  onPickLocalAudioFile?: (trackType: 'thai_audio' | 'chinese_audio') => void;
  onOpenOfflineModal: () => void;
  hasOfflineActive?: boolean;
  onOpenSubtitleImporter?: () => void;

  // 外部触发展开（例如点击播放器卡片上的「换音频 / 换链接」）
  externalExpandSignal?: {
    tab?: 'catalog' | 'link';
    sourceKind?: 'audio' | 'video';
    focusTrack?: 'thai_audio' | 'chinese_audio';
    nonce: number;
  } | null;
}

export const UnifiedMediaSelectorBar: React.FC<UnifiedMediaSelectorBarProps> = ({
  mode,
  onSwitchMode,
  lessons,
  currentLessonId,
  currentDate,
  isUnmatchedCustomMedia = false,
  unmatchedMediaLabel,
  onSelectLesson,
  pairedAudioCatalog: propAudioCatalog,
  isAudioCatalogLoading: propAudioLoading,
  audioCatalogError: propAudioError,
  audioCatalogYear: propAudioYear,
  onChangeAudioCatalogYear,
  onRefreshAudioCatalog,
  onSelectAudioTrack,
  onCacheAudioTrack,
  cachingKey,
  cachingProgress,
  onSelectYouTubePair,
  onLoadCustomMediaPair,
  onPickLocalAudioFile,
  onOpenOfflineModal,
  hasOfflineActive = false,
  onOpenSubtitleImporter,
  externalExpandSignal,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [panelTab, setPanelTab] = useState<'catalog' | 'link'>('catalog');
  const [catalogSourceKind, setCatalogSourceKind] = useState<'audio' | 'video'>(mode);

  // 本组件内音频目录兜底状态（默认预载已固化 2026 目录，零延迟无网络依赖）
  const [localAudioYear, setLocalAudioYear] = useState<'2026' | '2025'>('2026');
  const [localAudioCatalog, setLocalAudioCatalog] = useState<LuangporPairedCatalogResponse | null>(
    () => SOLIDIFIED_AUDIO_CATALOG_2026
  );
  const [localAudioLoading, setLocalAudioLoading] = useState(false);
  const [localAudioError, setLocalAudioError] = useState<string | null>(null);
  const [audioQuery, setAudioQuery] = useState('');

  // 本组件内 YouTube 双频道目录状态（默认预载已固化双频道目录，零延迟无网络依赖）
  const [ytCatalog, setYtCatalog] = useState<YouTubePairedCatalogResponse | null>(
    () => SOLIDIFIED_YOUTUBE_CATALOG
  );
  const [ytLoading, setYtLoading] = useState(false);
  const [ytError, setYtError] = useState<string | null>(null);
  const [ytQuery, setYtQuery] = useState('');
  const [selectedHashtags, setSelectedHashtags] = useState<string[]>([]);
  const [showSourcesHashtag, setShowSourcesHashtag] = useState(false);
  const [sourcesDigest, setSourcesDigest] = useState<SourcesDigestResponse>(() => SOLIDIFIED_SOURCES_DIGEST);
  const [sourcesLoading, setSourcesLoading] = useState(false);

  // 贴链接 / 本地导入输入状态
  const [linkMediaType, setLinkMediaType] = useState<'audio' | 'video'>(mode);
  const [thaiInputUrl, setThaiInputUrl] = useState('');
  const [chineseInputUrl, setChineseInputUrl] = useState('');
  const [customTitle, setCustomTitle] = useState('');
  const [localTrackFocus, setLocalTrackFocus] = useState<'thai_audio' | 'chinese_audio'>('thai_audio');
  const [isResolvingLinks, setIsResolvingLinks] = useState(false);
  const [linkResolveHint, setLinkResolveHint] = useState<string | null>(null);

  const activeAudioYear = propAudioYear ?? localAudioYear;
  const effectiveAudioCatalog = propAudioCatalog ?? localAudioCatalog;
  const effectiveAudioLoading = propAudioLoading ?? localAudioLoading;
  const effectiveAudioError = propAudioError ?? localAudioError;

  const loadLocalAudioCatalog = useCallback(async (year: '2026' | '2025', refresh = false) => {
    setLocalAudioLoading(true);
    setLocalAudioError(null);
    try {
      const data = await fetchLuangporPairedCatalog(year, refresh);
      setLocalAudioCatalog(data);
    } catch {
      setLocalAudioCatalog(year === '2026' ? SOLIDIFIED_AUDIO_CATALOG_2026 : SOLIDIFIED_AUDIO_CATALOG_2025);
    } finally {
      setLocalAudioLoading(false);
    }
  }, []);

  const loadSourcesDigest = useCallback(async (refresh = false) => {
    setSourcesLoading(true);
    try {
      const res = await fetch(`/api/sources-digest${refresh ? '?refresh=1' : ''}`);
      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      if (res.ok && contentType.includes('application/json')) {
        const data: SourcesDigestResponse = await res.json();
        if (data && Array.isArray(data.items) && data.items.length > 0) {
          setSourcesDigest(data);
        }
      }
    } catch {
      // keep solidified digest fallback
    } finally {
      setSourcesLoading(false);
    }
  }, []);

  const loadYouTubeCatalog = useCallback(async (refresh = false) => {
    setYtLoading(true);
    setYtError(null);
    if (refresh) {
      loadSourcesDigest(true);
    }
    try {
      const res = await fetch(`/api/luangpor-youtube-catalog${refresh ? '?refresh=1' : ''}`);
      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      // 在生产纯静态部署中（如 Netlify/* 兜底），接口会返回 index.html (200 OK text/html)
      // 若非 JSON，绝不调用 res.json()，直接平滑使用代码库固化目录，彻底绝迹 "JSON document is invalid" 报错
      if (!res.ok || !contentType.includes('application/json')) {
        console.info('[Catalog] 运行于纯静态部署环境，无缝启用代码库固化目录');
        setYtCatalog(SOLIDIFIED_YOUTUBE_CATALOG);
        setYtError(null);
        return;
      }
      const data: YouTubePairedCatalogResponse = await res.json();
      if (data && Array.isArray(data.items) && data.items.length > 0) {
        setYtCatalog(data);
        setYtError(null);
      } else {
        setYtCatalog(SOLIDIFIED_YOUTUBE_CATALOG);
      }
    } catch {
      console.warn('[Catalog] 在线同步受限，直接回退至代码库固化目录');
      setYtCatalog(SOLIDIFIED_YOUTUBE_CATALOG);
      setYtError(null);
    } finally {
      setYtLoading(false);
    }
  }, [loadSourcesDigest]);

  // 响应外部按钮展开信号（如「换音频」「换视频」）
  useEffect(() => {
    if (!externalExpandSignal?.nonce) return;
    setIsExpanded(true);
    if (externalExpandSignal.tab) setPanelTab(externalExpandSignal.tab);
    if (externalExpandSignal.sourceKind) {
      setCatalogSourceKind(externalExpandSignal.sourceKind);
      setLinkMediaType(externalExpandSignal.sourceKind);
    }
    if (externalExpandSignal.focusTrack) {
      setLocalTrackFocus(externalExpandSignal.focusTrack);
    }
  }, [externalExpandSignal]);

  // 当展开且切换到对应目录标签时按需懒加载
  useEffect(() => {
    if (!isExpanded || panelTab !== 'catalog') return;
    if (catalogSourceKind === 'audio' && !effectiveAudioCatalog && !effectiveAudioLoading) {
      if (onRefreshAudioCatalog) {
        onRefreshAudioCatalog();
      } else {
        loadLocalAudioCatalog(activeAudioYear, false);
      }
    }
    if (catalogSourceKind === 'video' && !ytCatalog && !ytLoading) {
      loadYouTubeCatalog(false);
    }
  }, [
    isExpanded,
    panelTab,
    catalogSourceKind,
    effectiveAudioCatalog,
    effectiveAudioLoading,
    onRefreshAudioCatalog,
    loadLocalAudioCatalog,
    activeAudioYear,
    ytCatalog,
    ytLoading,
    loadYouTubeCatalog,
  ]);

  const filteredAudioItems = useMemo<LuangporPairedItem[]>(() => {
    const list = effectiveAudioCatalog?.items || [];
    if (!audioQuery.trim()) return list;
    const q = audioQuery.toLowerCase().trim();
    return list.filter(
      (row) =>
        row.date.includes(q) ||
        (row.thai && (row.thai.fileCode.toLowerCase().includes(q) || row.thai.title.toLowerCase().includes(q))) ||
        (row.chinese && (row.chinese.fileCode.toLowerCase().includes(q) || row.chinese.title.toLowerCase().includes(q)))
    );
  }, [effectiveAudioCatalog, audioQuery]);

  const audioPairDateSet = useMemo(() => {
    const map = new Map<string, { hasThai: boolean; hasChinese: boolean }>();
    const allAudio = [
      ...(effectiveAudioCatalog?.items || []),
      ...SOLIDIFIED_AUDIO_CATALOG_2026.items,
      ...SOLIDIFIED_AUDIO_CATALOG_2025.items,
    ];
    for (const row of allAudio) {
      const prev = map.get(row.date) || { hasThai: false, hasChinese: false };
      map.set(row.date, {
        hasThai: prev.hasThai || Boolean(row.thai),
        hasChinese: prev.hasChinese || Boolean(row.chinese),
      });
    }
    return map;
  }, [effectiveAudioCatalog]);

  const toggleHashtag = useCallback((tag: string) => {
    setSelectedHashtags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }, []);

  type UnifiedVideoCardEntry =
    | {
        kind: 'paired';
        key: string;
        sortDate: string;
        item: YouTubePairedTalkItem;
        hashtags: string[];
        searchText: string;
      }
    | {
        kind: 'single';
        key: string;
        sortDate: string;
        video: YouTubeOtherTeacherVideoItem;
        hashtags: string[];
        searchText: string;
      };

  const unifiedVideoEntries = useMemo<UnifiedVideoCardEntry[]>(() => {
    const seenVideoIds = new Set<string>();
    const entries: UnifiedVideoCardEntry[] = [];

    for (const item of ytCatalog?.items || []) {
      if (item.thai?.videoId) seenVideoIds.add(item.thai.videoId);
      if (item.chinese?.videoId) seenVideoIds.add(item.chinese.videoId);
      const au = audioPairDateSet.get(item.date);
      const hashtags = ['#隆波'];
      if (item.thai) hashtags.push('#泰原声');
      if (item.chinese) hashtags.push('#中文同传');
      if (item.thai && item.chinese) hashtags.push('#泰中双语');
      if (item.thaiCaptionStatus === 'manual') hashtags.push('#官方CC');
      if (au?.hasThai && au?.hasChinese) hashtags.push('#泰中录音齐');
      if (item.matchedLessonId) hashtags.push('#已有字幕');

      entries.push({
        kind: 'paired',
        key: `paired_${item.id}`,
        sortDate: item.date || '0000-00-00',
        item,
        hashtags,
        searchText: [
          item.date,
          item.thai?.title || '',
          item.chinese?.title || '',
          ...hashtags,
        ]
          .join(' ')
          .toLowerCase(),
      });
    }

    const teacherList =
      ytCatalog?.recentTeacherVideos || SOLIDIFIED_YOUTUBE_CATALOG.recentTeacherVideos || [];
    for (const v of teacherList) {
      if (seenVideoIds.has(v.videoId)) continue;
      seenVideoIds.add(v.videoId);
      const isCn = v.channelRole === 'chinese_jietuoyuan';
      const isLuangpor =
        /Luangpu\s+Pramote|หลวงปู่ปราโมทย์|隆波帕默/i.test(v.title) || v.categoryLabel === '隆波';
      const isHolyTeacher = /แม่ชี|麦琪/.test(v.title) || v.categoryLabel === '圣者老师';
      const roleTag = isLuangpor ? '#隆波' : isHolyTeacher ? '#圣者老师' : '#尊者';
      const hashtags = [roleTag, isCn ? '#中文同传' : '#泰原声'];
      if (/第十七届|第17届/.test(v.title)) hashtags.push('#第17届禅修营');
      if (/四念處覺性之旅|一心/.test(v.title)) hashtags.push('#四念处之旅');

      entries.push({
        kind: 'single',
        key: `single_${v.videoId}`,
        sortDate: v.gregorianDate || '0000-00-00',
        video: v,
        hashtags,
        searchText: [
          v.gregorianDate || '',
          v.title || '',
          v.teacherLabel || '',
          ...hashtags,
        ]
          .join(' ')
          .toLowerCase(),
      });
    }

    entries.sort((a, b) => b.sortDate.localeCompare(a.sortDate));
    return entries;
  }, [ytCatalog, audioPairDateSet]);

  const filteredUnifiedVideos = useMemo<UnifiedVideoCardEntry[]>(() => {
    const q = ytQuery.trim().toLowerCase();
    return unifiedVideoEntries.filter((entry) => {
      if (selectedHashtags.length > 0) {
        const hasAllTags = selectedHashtags.every((tag) => entry.hashtags.includes(tag));
        if (!hasAllTags) return false;
      }
      if (q && !entry.searchText.includes(q)) return false;
      return true;
    });
  }, [unifiedVideoEntries, selectedHashtags, ytQuery]);

  const filteredSourcesDigest = useMemo(() => {
    const q = ytQuery.trim().toLowerCase();
    return sourcesDigest.items.filter((src) => {
      if (!q) return true;
      return (
        src.name.toLowerCase().includes(q) ||
        src.domain.toLowerCase().includes(q) ||
        src.latestHeadline.toLowerCase().includes(q) ||
        '#来源'.includes(q)
      );
    });
  }, [sourcesDigest, ytQuery]);

  const upcomingStreamsList = useMemo<YouTubeOtherTeacherVideoItem[]>(() => {
    return ytCatalog?.upcomingStreams || SOLIDIFIED_YOUTUBE_CATALOG.upcomingStreams || [];
  }, [ytCatalog]);

  const handleLessonSelectChange = (val: string) => {
    if (val === '__unmatched__') return;
    const target = lessons.find((l) => l.id === val);
    if (target) {
      onSelectLesson(target);
    }
  };

  const resolveLiveYoutubeUrlIfNeeded = async (rawUrl: string): Promise<{ url: string; note?: string }> => {
    const trimmed = rawUrl.trim();
    if (!trimmed) return { url: '' };
    // 若已是 11 位标准 ID 或 watch?v= / youtu.be/ / live/ID，直接保留
    if (/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|live\/|shorts\/|watch\?v=|watch\?.+&v=))[\w-]{11}|^[\w-]{11}$/.test(trimmed)) {
      return { url: trimmed };
    }
    // 识别频道动态直播入口（如 https://www.youtube.com/@JieTuoYuan/live），解析出当场唯一永久 ID
    if (/youtube\.com\/.+/i.test(trimmed)) {
      try {
        const res = await fetch(`/api/youtube-resolve?url=${encodeURIComponent(trimmed)}`);
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        if (res.ok && contentType.includes('application/json')) {
          const json = await res.json();
          if (json?.canonicalUrl) {
            return {
              url: json.canonicalUrl,
              note: json.wasLiveAlias ? `已将动态直播入口固定为唯一 ID (${json.videoId})` : undefined,
            };
          }
        }
      } catch {}

      // 静态环境下回退查找本地目录中该频道的最新场次
      const items = ytCatalog?.items || SOLIDIFIED_YOUTUBE_CATALOG.items;
      if (/jietuoyuan/i.test(trimmed)) {
        const latestCn = items.find((i) => i.chinese?.videoId);
        if (latestCn?.chinese?.url) {
          return {
            url: latestCn.chinese.url,
            note: `已自动匹配解脱园最新场次 (${latestCn.date} · ${latestCn.chinese.videoId})`,
          };
        }
      } else if (/luangpupramote/i.test(trimmed)) {
        const latestThai = items.find((i) => i.thai?.videoId);
        if (latestThai?.thai?.url) {
          return {
            url: latestThai.thai.url,
            note: `已自动匹配泰文官方最新场次 (${latestThai.date} · ${latestThai.thai.videoId})`,
          };
        }
      }
    }
    return { url: trimmed };
  };

  const handleSubmitCustomLinks = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!thaiInputUrl.trim() && !chineseInputUrl.trim()) return;
    setLinkResolveHint(null);

    let finalThai = thaiInputUrl.trim();
    let finalChinese = chineseInputUrl.trim();

    if (linkMediaType === 'video') {
      setIsResolvingLinks(true);
      try {
        const [rThai, rCn] = await Promise.all([
          resolveLiveYoutubeUrlIfNeeded(finalThai),
          resolveLiveYoutubeUrlIfNeeded(finalChinese),
        ]);
        finalThai = rThai.url;
        finalChinese = rCn.url;
        const notes = [rThai.note, rCn.note].filter(Boolean);
        if (notes.length > 0) {
          setLinkResolveHint(notes.join('；'));
        }
      } finally {
        setIsResolvingLinks(false);
      }
    }

    onLoadCustomMediaPair({
      thaiUrl: finalThai,
      chineseUrl: finalChinese || undefined,
      title: customTitle.trim() || undefined,
      mediaType: linkMediaType,
    });
    setIsExpanded(false);
  };

  const renderStreamStateLabel = (state?: string) => {
    switch (state) {
      case 'live_now':
        return '🔴 直播中';
      case 'formal_vod':
        return '🎬 正式版';
      case 'stream_archive':
        return '📺 直播回放';
      case 'rerun':
        return '🔁 重播';
      case 'upcoming':
        return '⏳ 待开播';
      default:
        return '';
    }
  };

  return (
    <section
      data-tour-id={mode === 'audio' ? 'tour-ml-audio-player' : 'tour-yt-media-selector'}
      aria-label="选课与音视频源切换"
      className="bg-white rounded-2xl border border-[#e6d3ac]/90 shadow-xs overflow-hidden"
    >
      {/* 主页极简一行控制条 */}
      <div className="px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        {/* 左：直接选择已有课件（不用弹层） */}
        <div className="flex items-center gap-2 min-w-0 flex-1 sm:flex-initial">
          <Library className="w-4 h-4 text-[#b58940] shrink-0" />
          <label htmlFor="unified-lesson-select" className="text-xs font-bold text-[#5b3f1e] whitespace-nowrap hidden md:inline">
            当前开示
          </label>
          <select
            id="unified-lesson-select"
            value={isUnmatchedCustomMedia ? '__unmatched__' : currentLessonId}
            onChange={(e) => handleLessonSelectChange(e.target.value)}
            className="min-h-[38px] bg-[#faf7f2] border border-[#d9c8a9] text-[#2d2a26] rounded-xl px-2.5 py-1.5 text-xs font-semibold focus:outline-none focus:border-[#b58940] min-w-[190px] max-w-full sm:max-w-[320px] truncate cursor-pointer"
          >
            {isUnmatchedCustomMedia && (
              <option value="__unmatched__">
                🔒 未绑定字幕：{unmatchedMediaLabel || '自定义泰语媒体'}
              </option>
            )}
            {lessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.date} · {l.chineseTitle} ({l.totalSentences}句)
              </option>
            ))}
          </select>
        </div>

        {/* 中：音频 / 视频 载体直切（紧扣同一套课件进度） */}
        <div className="flex items-center bg-stone-100 p-1 rounded-xl border border-stone-200/80 gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onSwitchMode('audio')}
            className={`min-h-[32px] px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'audio'
                ? 'bg-[#2d2a26] text-amber-200 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Headphones className="w-3.5 h-3.5" />
            <span>音频学习</span>
          </button>
          <button
            type="button"
            onClick={() => onSwitchMode('video')}
            className={`min-h-[32px] px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'video'
                ? 'bg-[#2d2a26] text-amber-200 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>视频学习</span>
          </button>
        </div>

        {/* 右：原地展开选源抽屉 + 离线录音库 + 字幕导入 */}
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setCatalogSourceKind(mode);
              setLinkMediaType(mode);
              setIsExpanded((v) => !v);
            }}
            className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 border ${
              isExpanded
                ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-xs'
                : 'bg-[#faf7f2] hover:bg-amber-50 text-[#5b3f1e] border-[#d9c8a9]'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>选音/视频 · 贴链接</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={onOpenOfflineModal}
            className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 border ${
              hasOfflineActive
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-500'
                : 'bg-white hover:bg-stone-50 text-stone-700 border-stone-200'
            }`}
            title="管理本机离线缓存音频与跟读录音"
          >
            <Mic className="w-3.5 h-3.5" />
            <span>{hasOfflineActive ? '离线已挂载' : '离线与录音'}</span>
          </button>

          {onOpenSubtitleImporter && (
            <button
              type="button"
              onClick={onOpenSubtitleImporter}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 text-[#5b3f1e] border border-stone-200 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0"
              title="为当前音/视频导入或校对字幕"
            >
              <FileText className="w-3.5 h-3.5 text-[#b58940]" />
              <span>导入字幕</span>
            </button>
          )}
        </div>
      </div>

      {/* 原地展开面板：合并「按日挑官方音频 / YouTube 视频」与「贴链接 / 本地文件」 */}
      {isExpanded && (
        <div className="border-t border-[#e6d3ac]/70 bg-[#faf7f2]/70 p-3 sm:p-4 space-y-3">
          {/* 二级功能切换：按日目录 vs 贴链接/本地 */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#e6d3ac]/80">
              <button
                type="button"
                onClick={() => setPanelTab('catalog')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  panelTab === 'catalog'
                    ? 'bg-[#2d2a26] text-amber-200'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                按日挑官方源
              </button>
              <button
                type="button"
                onClick={() => setPanelTab('link')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  panelTab === 'link'
                    ? 'bg-[#2d2a26] text-amber-200'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                贴链接 / 导本地文件
              </button>
            </div>

            {panelTab === 'catalog' && (
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#e6d3ac]/80">
                <button
                  type="button"
                  onClick={() => setCatalogSourceKind('audio')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition cursor-pointer whitespace-nowrap ${
                    catalogSourceKind === 'audio'
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <Headphones className="w-3.5 h-3.5" />
                  <span>官方音频 (MP3)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCatalogSourceKind('video')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition cursor-pointer whitespace-nowrap ${
                    catalogSourceKind === 'video'
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>官方视频 (YouTube)</span>
                </button>
              </div>
            )}
          </div>

          {panelTab === 'catalog' ? (
            catalogSourceKind === 'audio' ? (
              <div className="space-y-2.5">
                {/* 音频目录检索行 */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {(['2026', '2025'] as const).map((y) => (
                      <button
                        key={y}
                        type="button"
                        onClick={() => {
                          if (onChangeAudioCatalogYear) onChangeAudioCatalogYear(y);
                          else {
                            setLocalAudioYear(y);
                            loadLocalAudioCatalog(y, false);
                          }
                        }}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer border ${
                          activeAudioYear === y
                            ? 'bg-amber-500 text-slate-950 border-amber-500'
                            : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                        }`}
                      >
                        {y}年
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 flex-1 max-w-md">
                    <div className="relative flex-1">
                      <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={audioQuery}
                        onChange={(e) => setAudioQuery(e.target.value)}
                        placeholder="按日期 (2026-10-17) 或编号 (691017) 检索..."
                        className="w-full min-h-[36px] pl-8 pr-3 py-1 rounded-xl bg-white border border-stone-300 text-xs text-[#2d2a26] focus:outline-none focus:border-[#b58940]"
                      />
                    </div>
                    <button
                      type="button"
                      disabled={effectiveAudioLoading}
                      onClick={() => {
                        if (onRefreshAudioCatalog) onRefreshAudioCatalog();
                        else loadLocalAudioCatalog(activeAudioYear, true);
                      }}
                      className="min-h-[36px] px-2.5 rounded-xl bg-white hover:bg-stone-50 text-stone-700 border border-stone-300 flex items-center gap-1 text-xs font-semibold cursor-pointer disabled:opacity-50"
                      title="刷新官方音频目录"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${effectiveAudioLoading ? 'animate-spin' : ''}`} />
                      <span className="hidden sm:inline">刷新</span>
                    </button>
                  </div>
                </div>

                {effectiveAudioError ? (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                    {effectiveAudioError}
                  </div>
                ) : effectiveAudioLoading && !effectiveAudioCatalog ? (
                  <div className="py-6 text-center text-xs text-[#7a6f5f]">
                    正在同步 dhamma.com 与 dhamma.cn 官方音频目录...
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
                    {filteredAudioItems.slice(0, 40).map((row) => {
                      const isSameDate = currentDate && row.date === currentDate;
                      return (
                        <div
                          key={row.id}
                          className={`p-2.5 rounded-xl border bg-white space-y-2 text-xs ${
                            isSameDate ? 'border-amber-400 ring-1 ring-amber-300/60' : 'border-stone-200'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                            <span className="font-bold text-[#2d2a26] tabular-nums">
                              {row.date}
                              {row.sessionSuffix ? ` (${row.sessionSuffix})` : ''}
                              {isSameDate ? ' · 当前场次' : ''}
                            </span>
                            <span className="text-stone-400">
                              {row.thai ? `泰:${row.thai.fileCode}` : '泰待传'} · {row.chinese ? `中:${row.chinese.fileCode}` : '中待传'}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-1.5">
                            {row.thai ? (
                              <div className="flex items-center justify-between gap-1 p-1.5 rounded-lg bg-[#faf7f2] border border-stone-200/80">
                                <span className="text-[11px] font-semibold text-[#2d2a26] truncate">
                                  🇹🇭 {row.thai.fileCode}
                                </span>
                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onSelectAudioTrack({
                                        mp3Url: row.thai!.mp3Url,
                                        fileName: row.thai!.fileName,
                                        fileCode: row.thai!.fileCode,
                                        dateLabel: row.date,
                                        trackType: 'thai_audio',
                                      });
                                      setIsExpanded(false);
                                    }}
                                    className="px-2 py-1 rounded bg-[#2d2a26] hover:bg-stone-800 text-amber-200 text-[11px] font-bold cursor-pointer"
                                  >
                                    选用
                                  </button>
                                  {onCacheAudioTrack && (
                                    <button
                                      type="button"
                                      disabled={Boolean(cachingKey)}
                                      onClick={() =>
                                        onCacheAudioTrack({
                                          key: row.thai!.id,
                                          mp3Url: row.thai!.mp3Url,
                                          fileName: row.thai!.fileName,
                                          fileCode: row.thai!.fileCode,
                                          trackType: 'thai_audio',
                                        })
                                      }
                                      className="px-1.5 py-1 rounded bg-stone-200 hover:bg-stone-300 text-stone-800 text-[11px] font-semibold cursor-pointer"
                                    >
                                      {cachingKey === row.thai.id ? cachingProgress || '...' : '存'}
                                    </button>
                                  )}
                                </div>
                              </div>
                            ) : (
                              <div className="p-1.5 rounded-lg bg-stone-50 text-[11px] text-stone-400">
                                🇹🇭 泰语待传
                              </div>
                            )}

                            {row.chinese ? (
                              <div className="flex items-center justify-between gap-1 p-1.5 rounded-lg bg-[#faf7f2] border border-stone-200/80">
                                <span className="text-[11px] font-semibold text-[#2d2a26] truncate">
                                  🇨🇳 {row.chinese.fileCode}
                                </span>
                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onSelectAudioTrack({
                                        mp3Url: row.chinese!.mp3Url,
                                        fileName: row.chinese!.fileName,
                                        fileCode: row.chinese!.fileCode,
                                        dateLabel: row.date,
                                        trackType: 'chinese_audio',
                                      });
                                      setIsExpanded(false);
                                    }}
                                    className="px-2 py-1 rounded bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-bold cursor-pointer"
                                  >
                                    选用
                                  </button>
                                  {onCacheAudioTrack && (
                                    <button
                                      type="button"
                                      disabled={Boolean(cachingKey)}
                                      onClick={() =>
                                        onCacheAudioTrack({
                                          key: row.chinese!.id,
                                          mp3Url: row.chinese!.mp3Url,
                                          fileName: row.chinese!.fileName,
                                          fileCode: row.chinese!.fileCode,
                                          trackType: 'chinese_audio',
                                        })
                                      }
                                      className="px-1.5 py-1 rounded bg-stone-200 hover:bg-stone-300 text-stone-800 text-[11px] font-semibold cursor-pointer"
                                    >
                                      {cachingKey === row.chinese.id ? cachingProgress || '...' : '存'}
                                    </button>
                                  )}
                                </div>
                              </div>
                            ) : (
                              <div className="p-1.5 rounded-lg bg-stone-50 text-[11px] text-stone-400">
                                🇨🇳 中文待录
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-[#7a6f5f]">
                  <span>音频源：dhamma.com 与 dhamma.cn 公开归档（选定泰语后自动匹配对应字幕）</span>
                  <div className="flex flex-wrap gap-2">
                    {OFFICIAL_DIRECTORY_LINKS.map((link) => (
                      <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#5b3f1e] hover:text-[#b58940] underline underline-offset-2"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* 统一视频与来源检索：去除硬分类，采用 #hashtag 与勾选筛选 */
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-1 min-w-[220px] max-w-2xl">
                    <div className="relative flex-1">
                      <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={ytQuery}
                        onChange={(e) => setYtQuery(e.target.value)}
                        placeholder="搜索日期 (2026-12)、标题、尊者/圣者老师或 #hashtag..."
                        className="w-full min-h-[36px] pl-8 pr-3 py-1 rounded-xl bg-white border border-stone-300 text-xs text-[#2d2a26] focus:outline-none focus:border-[#b58940]"
                      />
                    </div>
                    <button
                      type="button"
                      disabled={ytLoading || sourcesLoading}
                      onClick={() => {
                        loadSourcesDigest(true);
                        loadYouTubeCatalog(true);
                      }}
                      className="min-h-[36px] px-2.5 rounded-xl bg-white hover:bg-stone-50 text-stone-700 border border-stone-300 text-xs font-semibold flex items-center gap-1 cursor-pointer disabled:opacity-50 shrink-0"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${ytLoading || sourcesLoading ? 'animate-spin' : ''}`} />
                      <span className="hidden sm:inline">实时巡检刷新</span>
                    </button>
                  </div>

                  <div className="text-[11px] text-[#7a6f5f]">
                    <a href={OFFICIAL_THAI_STREAMS_URL} target="_blank" rel="noreferrer" className="underline hover:text-[#b58940]">
                      @luangpupramote
                    </a>
                    {' + '}
                    <a href="https://www.youtube.com/@JieTuoYuan/streams" target="_blank" rel="noreferrer" className="underline hover:text-[#b58940]">
                      @JieTuoYuan
                    </a>
                  </div>
                </div>

                {/* Hashtag 标签与勾选筛选行（不强分类别，支持多选叠加） */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedHashtags([]);
                      setShowSourcesHashtag(false);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                      selectedHashtags.length === 0 && !showSourcesHashtag
                        ? 'bg-[#2d2a26] text-amber-200 border-[#2d2a26]'
                        : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
                    }`}
                  >
                    #全部 ({unifiedVideoEntries.length})
                  </button>

                  {['#隆波', '#尊者', '#圣者老师', '#第17届禅修营', '#泰原声', '#中文同传'].map((tag) => {
                    const active = selectedHashtags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleHashtag(tag)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                          active
                            ? 'bg-amber-500 text-slate-950 border-amber-500'
                            : 'bg-white text-stone-700 border-stone-300 hover:bg-amber-50'
                        }`}
                      >
                        {active ? `✓ ${tag}` : tag}
                      </button>
                    );
                  })}

                  <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={selectedHashtags.includes('#泰中双语')}
                      onChange={() => toggleHashtag('#泰中双语')}
                      className="accent-amber-600 rounded"
                    />
                    <span>#泰中双语</span>
                  </label>

                  <label
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 cursor-pointer select-none"
                    title="勾选后仅看已检测到 YouTube 官方 CC 字幕的视频"
                  >
                    <input
                      type="checkbox"
                      checked={selectedHashtags.includes('#官方CC')}
                      onChange={() => toggleHashtag('#官方CC')}
                      className="accent-emerald-600 rounded"
                    />
                    <span>#官方CC</span>
                  </label>

                  <label
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 cursor-pointer select-none"
                    title="勾选后展示 7 大官方站点来源及直链"
                  >
                    <input
                      type="checkbox"
                      checked={showSourcesHashtag}
                      onChange={() => setShowSourcesHashtag((v) => !v)}
                      className="accent-[#b58940] rounded"
                    />
                    <span>#7大来源 ({sourcesDigest.items.length})</span>
                  </label>
                </div>

                {/* 勾选 #7大来源 时，于同一列表内自然展开来源卡片（均以 #hashtag 标记） */}
                {showSourcesHashtag && (
                  <div className="space-y-1.5 pt-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#7a6f5f]">
                      <span>#来源巡检：{sourcesDigest.checkedAt.slice(0, 16).replace('T', ' ')} UTC</span>
                      <span>点击「收听录音」可直接播放甘露雨 12月6日阿姜巴山尊者同传音频</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                      {filteredSourcesDigest.map((src) => (
                        <div key={src.id} className="p-2.5 rounded-xl border border-stone-200 bg-white space-y-1.5 text-xs">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span className="font-bold text-[#2d2a26] truncate">{src.name}</span>
                              <span className="text-[10px] font-mono text-stone-400 truncate">#{src.domain}</span>
                            </div>
                            <span
                              className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                                src.hasNewSincePrevSync
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-stone-100 text-stone-600 border border-stone-200'
                              }`}
                            >
                              #{src.statusLabel}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#5b3f1e] leading-snug line-clamp-2">
                            {src.latestHeadline}
                          </p>
                          <div className="flex items-center justify-between gap-2 pt-0.5 text-[10px] text-stone-400">
                            <span className="font-mono tabular-nums">最新日期：{src.latestDate || '-'}</span>
                            <div className="flex items-center gap-2 shrink-0">
                              {src.latestAudioUrl && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onSelectAudioTrack({
                                      mp3Url: src.latestAudioUrl!,
                                      fileName: src.latestAudioTitle || '12.6.mp3',
                                      dateLabel: src.latestDate || '2026-12-06',
                                      trackType: 'chinese_audio',
                                    });
                                    onSwitchMode('audio');
                                    setIsExpanded(false);
                                  }}
                                  className="px-2 py-0.5 rounded bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold cursor-pointer"
                                >
                                  收听录音
                                </button>
                              )}
                              <a
                                href={src.latestUrl || src.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-0.5 text-[#5b3f1e] hover:text-[#b58940] underline"
                              >
                                <span>访问</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {ytLoading && !ytCatalog ? (
                  <div className="py-6 text-center text-xs text-[#7a6f5f]">
                    正在同步 YouTube 官方双频道近期开示并整理 #hashtag 列表...
                  </div>
                ) : ytError ? (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center justify-between gap-2">
                    <span>{ytError}</span>
                    <button
                      type="button"
                      onClick={() => loadYouTubeCatalog(true)}
                      className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold cursor-pointer shrink-0"
                    >
                      重试
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                    {/* 直播预告（当未筛选排除隆波时展示） */}
                    {upcomingStreamsList.length > 0 &&
                      (!selectedHashtags.length || selectedHashtags.every((t) => ['#隆波', '#中文同传', '#泰原声'].includes(t))) &&
                      (!ytQuery.trim() ||
                        upcomingStreamsList.some((u) =>
                          `${u.title} ${u.gregorianDate || ''}`.toLowerCase().includes(ytQuery.trim().toLowerCase())
                        )) && (
                        <div className="grid grid-cols-1 gap-1.5">
                          {upcomingStreamsList.map((up) => (
                            <div
                              key={up.videoId}
                              className="p-2.5 rounded-xl border border-amber-300 bg-amber-50/70 flex items-center justify-between gap-2 text-xs"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-900 flex-wrap">
                                  <span>⏳ #待开播 #隆波</span>
                                  {up.gregorianDate && <span className="font-mono tabular-nums">{up.gregorianDate}</span>}
                                  {up.publishedText && <span className="text-[10px] font-normal text-amber-800">· {up.publishedText}</span>}
                                </div>
                                <div className="text-[11px] text-[#5b3f1e] truncate mt-0.5">{up.title}</div>
                              </div>
                              <a
                                href={up.url}
                                target="_blank"
                                rel="noreferrer"
                                className="px-2.5 py-1 rounded-lg bg-[#2d2a26] text-amber-200 text-[11px] font-bold shrink-0 inline-flex items-center gap-1"
                              >
                                <span>看预告</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          ))}
                        </div>
                      )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {filteredUnifiedVideos.slice(0, 60).map((entry) => {
                        if (entry.kind === 'single') {
                          const v = entry.video;
                          const isCn = v.channelRole === 'chinese_jietuoyuan';
                          return (
                            <div key={entry.key} className="p-2.5 rounded-xl border border-stone-200 bg-white space-y-1.5 text-xs">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1 min-w-0 flex-wrap">
                                  <span className="font-mono font-bold text-[11px] text-[#2d2a26] tabular-nums mr-1">
                                    {v.gregorianDate || '近期上传'}
                                  </span>
                                  {entry.hashtags.map((tag) => (
                                    <button
                                      key={tag}
                                      type="button"
                                      onClick={() => toggleHashtag(tag)}
                                      className={`px-1.5 py-0.5 rounded text-[10px] font-semibold border cursor-pointer transition ${
                                        selectedHashtags.includes(tag)
                                          ? 'bg-amber-500 text-slate-950 border-amber-500'
                                          : tag === '#中文同传'
                                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                                          : 'bg-amber-50 text-[#8f6724] border-amber-200 hover:bg-amber-100'
                                      }`}
                                    >
                                      {tag}
                                    </button>
                                  ))}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onLoadCustomMediaPair({
                                      thaiUrl: isCn ? '' : v.url,
                                      chineseUrl: isCn ? v.url : undefined,
                                      title: v.title,
                                      mediaType: 'video',
                                    });
                                    setIsExpanded(false);
                                  }}
                                  className="px-2.5 py-1 rounded-lg bg-[#2d2a26] hover:bg-stone-800 text-amber-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer shrink-0"
                                >
                                  <Play className="w-3 h-3 fill-current" />
                                  <span>载入视频</span>
                                </button>
                              </div>
                              <div className="text-[11px] text-[#5b3f1e] flex items-center justify-between gap-1.5">
                                <span className="truncate" title={v.title}>
                                  {isCn ? '🇨🇳' : '🇹🇭'} {v.title}
                                </span>
                                <a
                                  href={v.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="shrink-0 text-[10px] text-stone-400 hover:text-[#b58940]"
                                >
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              </div>
                            </div>
                          );
                        }

                        const item = entry.item;
                        const matchedLesson = item.matchedLessonId
                          ? lessons.find((l) => l.id === item.matchedLessonId)
                          : undefined;
                        const isSameDate = currentDate && item.date === currentDate;
                        const thaiBadge = renderStreamStateLabel(item.thai?.streamState);
                        const cnBadge = renderStreamStateLabel(item.chinese?.streamState);
                        const extraThai = item.thaiCandidates && item.thaiCandidates.length > 1 ? item.thaiCandidates : null;
                        const extraCn = item.chineseCandidates && item.chineseCandidates.length > 1 ? item.chineseCandidates : null;
                        return (
                          <div
                            key={entry.key}
                            className={`p-2.5 rounded-xl border bg-white space-y-1.5 text-xs ${
                              isSameDate ? 'border-amber-400 ring-1 ring-amber-300/60' : 'border-stone-200'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="text-[11px] font-mono text-[#2d2a26] truncate flex items-center gap-1 flex-wrap">
                                <span className="font-bold tabular-nums mr-0.5">{item.date}</span>
                                {entry.hashtags.map((tag) => (
                                  <button
                                    key={tag}
                                    type="button"
                                    onClick={() => toggleHashtag(tag)}
                                    className={`px-1.5 py-0.5 rounded font-sans text-[10px] font-semibold border cursor-pointer transition ${
                                      selectedHashtags.includes(tag)
                                        ? 'bg-amber-500 text-slate-950 border-amber-500'
                                        : tag === '#官方CC'
                                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                                        : 'bg-amber-50/80 text-[#8f6724] border-amber-200/80 hover:bg-amber-100'
                                    }`}
                                  >
                                    {tag}
                                  </button>
                                ))}
                                {matchedLesson && (
                                  <span className="font-sans text-[10px] font-bold text-[#b58940]">
                                    ({matchedLesson.totalSentences}句)
                                  </span>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectYouTubePair(item);
                                  setIsExpanded(false);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-[#2d2a26] hover:bg-stone-800 text-amber-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer shrink-0"
                              >
                                <Play className="w-3 h-3 fill-current" />
                                <span>{matchedLesson ? '载入课件' : '载入视频'}</span>
                              </button>
                            </div>
                            <div className="text-[11px] text-[#5b3f1e] flex items-center justify-between gap-1.5">
                              <span className="truncate">
                                🇹🇭 {thaiBadge ? `[${thaiBadge}] ` : ''}{item.thai?.title || '暂无同日泰语视频'}
                              </span>
                              {item.thai?.url && (
                                <a
                                  href={item.thai.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="shrink-0 text-[10px] text-stone-400 hover:text-[#b58940] inline-flex items-center gap-0.5"
                                  title="在 YouTube 打开泰文原版视频（便于查字幕或导出）"
                                >
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                            </div>
                            <div className="text-[11px] text-[#7a6f5f] truncate flex items-center gap-1">
                              <span className="truncate">
                                🇨🇳 {cnBadge ? `[${cnBadge}] ` : ''}{item.chinese?.title || '暂无同日中文视频'}
                              </span>
                            </div>
                            {(extraThai || extraCn) && (
                              <div className="pt-1 border-t border-stone-100 flex flex-wrap items-center gap-1 text-[10px]">
                                {extraThai && extraThai.map((cand, idx) => (
                                  <button
                                    key={cand.videoId}
                                    type="button"
                                    onClick={() => {
                                      onSelectYouTubePair({ ...item, thai: cand });
                                      setIsExpanded(false);
                                    }}
                                    className="px-1.5 py-0.5 rounded bg-[#faf7f2] hover:bg-amber-100 text-[#5b3f1e] border border-[#e6d3ac] cursor-pointer truncate max-w-[160px]"
                                    title={`${cand.title} (${cand.videoId})`}
                                  >
                                    🇹🇭版本{idx + 1}: {renderStreamStateLabel(cand.streamState) || cand.videoId.slice(0, 6)}
                                  </button>
                                ))}
                                {extraCn && extraCn.map((cand, idx) => (
                                  <button
                                    key={cand.videoId}
                                    type="button"
                                    onClick={() => {
                                      onSelectYouTubePair({ ...item, chinese: cand });
                                      setIsExpanded(false);
                                    }}
                                    className="px-1.5 py-0.5 rounded bg-stone-50 hover:bg-emerald-50 text-stone-700 border border-stone-200 cursor-pointer truncate max-w-[160px]"
                                    title={`${cand.title} (${cand.videoId})`}
                                  >
                                    🇨🇳版本{idx + 1}: {renderStreamStateLabel(cand.streamState) || cand.videoId.slice(0, 6)}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )
          ) : (
            /* 贴链接 / 导入本地文件（音视频合一） */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
              <form onSubmit={handleSubmitCustomLinks} className="lg:col-span-2 bg-white p-3 rounded-xl border border-stone-200 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#2d2a26] flex items-center gap-1.5">
                    <Link2 className="w-3.5 h-3.5 text-[#b58940]" />
                    <span>粘贴官方链接直接播</span>
                  </span>
                  <div className="flex items-center bg-stone-100 p-0.5 rounded-lg border border-stone-200 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setLinkMediaType('audio')}
                      className={`px-2 py-0.5 rounded font-bold cursor-pointer ${
                        linkMediaType === 'audio' ? 'bg-[#2d2a26] text-amber-200' : 'text-stone-600'
                      }`}
                    >
                      音频 MP3
                    </button>
                    <button
                      type="button"
                      onClick={() => setLinkMediaType('video')}
                      className={`px-2 py-0.5 rounded font-bold cursor-pointer ${
                        linkMediaType === 'video' ? 'bg-[#2d2a26] text-amber-200' : 'text-stone-600'
                      }`}
                    >
                      YouTube 视频
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={thaiInputUrl}
                    onChange={(e) => setThaiInputUrl(e.target.value)}
                    placeholder={
                      linkMediaType === 'audio'
                        ? '🇹🇭 泰语 MP3 链接 (dhamma.com/.../*.mp3)'
                        : '🇹🇭 泰文 YouTube 链接或 11位 ID'
                    }
                    className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#faf7f2] border border-stone-300 text-xs text-[#2d2a26] font-mono focus:outline-none focus:border-[#b58940]"
                  />
                  <input
                    type="text"
                    value={chineseInputUrl}
                    onChange={(e) => setChineseInputUrl(e.target.value)}
                    placeholder={
                      linkMediaType === 'audio'
                        ? '🇨🇳 中文 MP3 链接 (可选)'
                        : '🇨🇳 中文 YouTube / MP4 / MP3 链接 (可选)'
                    }
                    className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#faf7f2] border border-stone-300 text-xs text-[#2d2a26] font-mono focus:outline-none focus:border-[#b58940]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <input
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder="场次备注标题（可选）"
                    className="flex-1 min-w-[160px] min-h-[36px] px-3 py-1 rounded-xl bg-[#faf7f2] border border-stone-300 text-xs text-[#2d2a26] focus:outline-none focus:border-[#b58940]"
                  />
                  <button
                    type="submit"
                    disabled={isResolvingLinks || (!thaiInputUrl.trim() && !chineseInputUrl.trim())}
                    className="min-h-[36px] px-4 rounded-xl bg-[#2d2a26] hover:bg-stone-800 disabled:opacity-40 text-amber-200 text-xs font-bold cursor-pointer whitespace-nowrap"
                  >
                    {isResolvingLinks ? '解析唯一ID中...' : '立即载入播放'}
                  </button>
                </div>
                {linkResolveHint && (
                  <div className="text-[11px] text-emerald-700 font-medium">
                    {linkResolveHint}
                  </div>
                )}
              </form>

              <div className="bg-white p-3 rounded-xl border border-stone-200 flex flex-col justify-between gap-2">
                <div className="text-xs font-bold text-[#2d2a26] flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5 text-[#b58940]" />
                  <span>导入本地音频文件</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setLocalTrackFocus('thai_audio')}
                    className={`flex-1 py-1.5 rounded-lg font-bold border cursor-pointer ${
                      localTrackFocus === 'thai_audio'
                        ? 'bg-amber-500 text-slate-950 border-amber-500'
                        : 'bg-[#faf7f2] text-stone-700 border-stone-200'
                    }`}
                  >
                    🇹🇭 泰语原声
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocalTrackFocus('chinese_audio')}
                    className={`flex-1 py-1.5 rounded-lg font-bold border cursor-pointer ${
                      localTrackFocus === 'chinese_audio'
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-[#faf7f2] text-stone-700 border-stone-200'
                    }`}
                  >
                    🇨🇳 中文同传
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  {onPickLocalAudioFile && (
                    <button
                      type="button"
                      onClick={() => onPickLocalAudioFile(localTrackFocus)}
                      className="flex-1 min-h-[36px] px-3 rounded-xl bg-[#faf7f2] hover:bg-amber-50 text-[#5b3f1e] border border-[#d9c8a9] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>选择本地文件</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onOpenOfflineModal}
                    className="min-h-[36px] px-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    <span>离线库</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
