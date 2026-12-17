import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  EyeOff,
  Share2,
  Check,
  UserPlus,
  LogIn,
  Volume2,
  Play,
  Pause,
  Search,
  Eye,
  BookOpen,
  Clock,
  Sparkles,
  ExternalLink,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  X,
  Flame,
  Compass,
} from 'lucide-react';
import { MaskMode, RegisteredStudent, SubtitleLine, WordToken } from '../types';
import {
  HIDDEN_CATALOG_ENTRIES,
  buildHiddenShareUrl,
  getHiddenEntryBySlug,
} from '../data/hiddenCatalogLessons';
import { studentStudyService } from '../services/studentStudyService';

interface HiddenCatalogViewProps {
  activeSlug: string;
  onSelectSlug: (slug: string) => void;
  currentStudent: RegisteredStudent | null;
  onStudentChange: (student: RegisteredStudent | null) => void;
  onSelectWord: (word: WordToken) => void;
  onSpeak: (text: string, rate?: number) => void;
  onExitHiddenMode: () => void;
}

export const HiddenCatalogView: React.FC<HiddenCatalogViewProps> = ({
  activeSlug,
  onSelectSlug,
  currentStudent,
  onStudentChange,
  onSelectWord,
  onSpeak,
  onExitHiddenMode,
}) => {
  const entry = useMemo(() => getHiddenEntryBySlug(activeSlug), [activeSlug]);
  const lesson = entry.lesson;
  const subtitles = lesson.subtitles;
  const shareUrl = useMemo(() => buildHiddenShareUrl(entry.slug), [entry.slug]);

  const isExplicitlyRegistered = Boolean(
    currentStudent &&
      !currentStudent.name.startsWith('新学友 ') &&
      (currentStudent.passwordHash || currentStudent.learningGoal)
  );

  // Copy link state
  const [copiedLink, setCopiedLink] = useState(false);

  // Registration / Login modal & inline entry state
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'register' | 'login'>('register');
  const [authName, setAuthName] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authContact, setAuthContact] = useState('');
  const [authGoal, setAuthGoal] = useState('');
  const [authLevel, setAuthLevel] = useState<'zero' | 'beginner' | 'intermediate'>('zero');
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccessMsg, setAuthSuccessMsg] = useState<string | null>(null);
  const [dismissedGuestBanner, setDismissedGuestBanner] = useState(false);
  const [checkinMsg, setCheckinMsg] = useState<string | null>(null);

  // Player & subtitle sync state
  const playerContainerId = 'hidden-yt-player-frame';
  const ytPlayerRef = useRef<any>(null);
  const [ytReady, setYtReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [autoFollow, setAutoFollow] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [maskMode, setMaskMode] = useState<MaskMode>('all');
  const [showVideoPanel, setShowVideoPanel] = useState(true);

  const activeLineRef = useRef<HTMLDivElement | null>(null);

  // Filtered subtitles
  const filteredIndices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return subtitles.map((_, idx) => idx);
    const out: number[] = [];
    for (let i = 0; i < subtitles.length; i++) {
      const s = subtitles[i];
      if (
        s.thai.toLowerCase().includes(q) ||
        s.chinese.toLowerCase().includes(q) ||
        s.romanization.toLowerCase().includes(q) ||
        (s.dhammaNote && s.dhammaNote.toLowerCase().includes(q)) ||
        s.timeStart.includes(q)
      ) {
        out.push(i);
      }
    }
    return out;
  }, [subtitles, searchQuery]);

  // Initialize YouTube IFrame player
  useEffect(() => {
    if (!lesson.thaiVideoId || !showVideoPanel) return;
    let cancelled = false;

    const initPlayer = () => {
      if (cancelled || !window.YT || !window.YT.Player) return;
      const el = document.getElementById(playerContainerId);
      if (!el) return;
      if (ytPlayerRef.current && typeof ytPlayerRef.current.destroy === 'function') {
        try {
          ytPlayerRef.current.destroy();
        } catch {}
      }
      ytPlayerRef.current = new window.YT.Player(playerContainerId, {
        videoId: lesson.thaiVideoId,
        playerVars: {
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
        },
        events: {
          onReady: () => {
            if (!cancelled) setYtReady(true);
          },
          onStateChange: (ev: any) => {
            if (cancelled) return;
            setIsPlaying(ev.data === 1);
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector('script[src*="youtube.com/iframe_api"]');
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(tag);
      }
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevReady === 'function') prevReady();
        initPlayer();
      };
    }

    return () => {
      cancelled = true;
      if (ytPlayerRef.current && typeof ytPlayerRef.current.destroy === 'function') {
        try {
          ytPlayerRef.current.destroy();
        } catch {}
        ytPlayerRef.current = null;
      }
      setYtReady(false);
    };
  }, [lesson.thaiVideoId, showVideoPanel]);

  // Poll YouTube current time & sync active subtitle index
  useEffect(() => {
    if (!ytReady) return;
    const timer = window.setInterval(() => {
      const p = ytPlayerRef.current;
      if (!p || typeof p.getCurrentTime !== 'function') return;
      const t = Number(p.getCurrentTime() || 0);
      setCurrentTimeSec(t);
      if (autoFollow && isPlaying) {
        let matchedIdx = 0;
        for (let i = 0; i < subtitles.length; i++) {
          if (t >= subtitles[i].secondsStart) {
            matchedIdx = i;
          } else {
            break;
          }
        }
        setSelectedIndex((prev) => (prev === matchedIdx ? prev : matchedIdx));
      }
    }, 400);
    return () => window.clearInterval(timer);
  }, [ytReady, autoFollow, isPlaying, subtitles]);

  // Smooth scroll active line into view inside container when playing
  useEffect(() => {
    if (autoFollow && isPlaying && activeLineRef.current) {
      activeLineRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [selectedIndex, autoFollow, isPlaying]);

  const handleCopyShareLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2600);
    } catch {
      setCopiedLink(false);
    }
  }, [shareUrl]);

  const handleSeekToLine = useCallback(
    (index: number, autoPlay = true) => {
      const target = subtitles[index];
      if (!target) return;
      setSelectedIndex(index);
      const p = ytPlayerRef.current;
      if (p && typeof p.seekTo === 'function') {
        try {
          p.seekTo(target.secondsStart, true);
          if (autoPlay && typeof p.playVideo === 'function') {
            p.playVideo();
          }
        } catch {}
      }
    },
    [subtitles]
  );

  const handleTogglePlay = useCallback(() => {
    const p = ytPlayerRef.current;
    if (!p) return;
    try {
      if (isPlaying && typeof p.pauseVideo === 'function') {
        p.pauseVideo();
      } else if (typeof p.playVideo === 'function') {
        p.playVideo();
      }
    } catch {}
  }, [isPlaying]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccessMsg(null);

    if (authMode === 'register') {
      if (!authName.trim()) {
        setAuthError('请填写您的称呼或法名');
        return;
      }
      if (authPassword.trim().length < 4) {
        setAuthError('请设置至少 4 位登录密码，便于跨设备登录与找回进度');
        return;
      }
      setAuthBusy(true);
      try {
        const student = await studentStudyService.registerStudent({
          name: authName.trim(),
          password: authPassword.trim(),
          wechatOrPhone: authContact.trim(),
          learningGoal: authGoal.trim() || `研学隐藏专题：${lesson.chineseTitle}`,
          thaiLevel: authLevel,
        });
        onStudentChange(student);
        setAuthSuccessMsg(`注册成功！欢迎 ${student.name} 加入本专题共学档案`);
        setAuthPassword('');
        window.setTimeout(() => {
          setShowAuthModal(false);
          setAuthSuccessMsg(null);
        }, 1200);
      } catch (err: any) {
        setAuthError(err?.message || '注册失败，请检查输入信息后重试');
      } finally {
        setAuthBusy(false);
      }
    } else {
      if (!authName.trim() || !authPassword.trim()) {
        setAuthError('请输入您的称呼（或联系方式）与密码');
        return;
      }
      setAuthBusy(true);
      try {
        const student = await studentStudyService.loginStudent(authName.trim(), authPassword.trim());
        if (!student) {
          setAuthError('未匹配到账号或密码不正确，请核对后重试');
          return;
        }
        onStudentChange(student);
        setAuthSuccessMsg(`登录成功！欢迎回来，${student.name}`);
        setAuthPassword('');
        window.setTimeout(() => {
          setShowAuthModal(false);
          setAuthSuccessMsg(null);
        }, 1000);
      } catch (err: any) {
        setAuthError(err?.message || '登录失败，请稍后重试');
      } finally {
        setAuthBusy(false);
      }
    }
  };

  const handleQuickCheckin = () => {
    if (!isExplicitlyRegistered || !currentStudent) {
      setAuthMode('register');
      setShowAuthModal(true);
      return;
    }
    const res = studentStudyService.recordDailyCheckin(
      currentStudent.id,
      `完成隐藏款专题《${lesson.title}》精校学习打卡`
    );
    if (res) {
      onStudentChange(res.student);
      setCheckinMsg(`打卡成功！已连续共学 ${res.student.streakDays} 天`);
      window.setTimeout(() => setCheckinMsg(null), 3500);
    }
  };

  const activeLine: SubtitleLine | undefined = subtitles[selectedIndex] || subtitles[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* 隐藏款顶部专属导航条 */}
      <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-xl border-b border-amber-500/25 px-3 sm:px-6 py-3 shadow-lg shadow-black/50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
              <EyeOff className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold tracking-wider uppercase text-amber-400">
                  隐藏款目录 · 定向分享课件
                </span>
                {HIDDEN_CATALOG_ENTRIES.length > 1 && (
                  <select
                    value={entry.slug}
                    onChange={(e) => onSelectSlug(e.target.value)}
                    className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-0.5 text-xs text-slate-200"
                  >
                    {HIDDEN_CATALOG_ENTRIES.map((item) => (
                      <option key={item.slug} value={item.slug}>
                        {item.lesson.chineseTitle}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              <h1 className="text-sm sm:text-base font-bold text-white truncate">
                {lesson.chineseTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* 复制专属分享链接 */}
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-amber-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition"
              title={shareUrl}
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? '已复制分享链接' : '复制分享链接'}</span>
            </button>

            {/* 专属注册 / 登录入口按钮 */}
            {isExplicitlyRegistered && currentStudent ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleQuickCheckin}
                  className="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
                >
                  <Flame className="w-3.5 h-3.5 text-amber-400" />
                  <span>{currentStudent.name} · 打卡 ({currentStudent.streakDays}天)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setShowAuthModal(true);
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs cursor-pointer"
                >
                  切换账号
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setAuthMode('register');
                  setShowAuthModal(true);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shadow-md shadow-amber-500/20 transition"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>注册 / 登录入口</span>
              </button>
            )}

            <button
              type="button"
              onClick={onExitHiddenMode}
              className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 text-xs flex items-center gap-1 cursor-pointer transition"
              title="回到公开主工作台"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">主工作台</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-5">
        {checkinMsg && (
          <div className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{checkinMsg}</span>
          </div>
        )}

        {/* 受邀访客专属注册横幅（未注册时呈现，不阻断学习，随手可注册） */}
        {!isExplicitlyRegistered && !dismissedGuestBanner && (
          <section className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/30 border border-amber-500/35 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xl">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-amber-300 text-xs font-bold">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>受邀学友专属注册通道 · 保存本专题学习与生词进度</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                您正在访问未公开的「隐藏款目录」精校课件（共 {subtitles.length} 句泰语/伊桑语原声逐词拆解）。点击右侧注册即可建立个人共学档案，记录掌握词汇与打卡天数，亦支持多端密码登录。
              </p>
              <div className="text-[11px] font-mono text-slate-400 break-all">
                专属分享链接：{shareUrl}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('register');
                  setShowAuthModal(true);
                }}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 cursor-pointer transition"
              >
                <UserPlus className="w-4 h-4" />
                <span>立即注册学友档案</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setShowAuthModal(true);
                }}
                className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold text-xs flex items-center gap-1.5 cursor-pointer transition"
              >
                <LogIn className="w-4 h-4" />
                <span>已有账号登录</span>
              </button>
              <button
                type="button"
                onClick={() => setDismissedGuestBanner(true)}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-300 cursor-pointer"
                title="暂时收起横幅"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </section>
        )}

        {/* 课件总览与视频同步区 */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* 左侧：YouTube 原片播放器 + 章节导航 + 核心词 */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-xl">
              <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-amber-400">{entry.badgeLabel}</div>
                  <div className="text-xs font-semibold text-slate-200 truncate">{lesson.title}</div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowVideoPanel((v) => !v)}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 cursor-pointer"
                  >
                    {showVideoPanel ? '收起视频' : '展开视频'}
                  </button>
                  <a
                    href={lesson.thaiVideoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                    title="在 YouTube 新窗口打开原视频"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {showVideoPanel && (
                <div className="aspect-video bg-black relative">
                  <div id={playerContainerId} className="w-full h-full" />
                </div>
              )}

              <div className="p-3.5 bg-slate-950/60 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    disabled={!ytReady}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? '暂停视频' : '播放视频'}</span>
                  </button>
                  <span className="text-xs font-mono text-slate-400">
                    {Math.floor(currentTimeSec / 60)
                      .toString()
                      .padStart(2, '0')}
                    :
                    {Math.floor(currentTimeSec % 60)
                      .toString()
                      .padStart(2, '0')}{' '}
                    / 24:41
                  </span>
                </div>

                <label className="flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={autoFollow}
                    onChange={(e) => setAutoFollow(e.target.checked)}
                    className="accent-amber-500"
                  />
                  <span>字幕自动跟随</span>
                </label>
              </div>
            </div>

            {/* 讲者与课件摘要 */}
            <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>主讲 / 忆述：{lesson.speaker}</span>
                <span>共 {subtitles.length} 句精校</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{entry.summary}</p>
            </div>

            {/* 章节快捷导航 */}
            <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                <Compass className="w-4 h-4" />
                <span>时间轴章节直达 (11 段)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 max-h-64 overflow-y-auto pr-1">
                {entry.chapters.map((ch) => {
                  const isCurrentChapter =
                    selectedIndex >= ch.subtitleIndex &&
                    (entry.chapters.find((next) => next.subtitleIndex > ch.subtitleIndex)?.subtitleIndex ?? 9999) >
                      selectedIndex;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleSeekToLine(ch.subtitleIndex, true)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs transition flex items-center justify-between gap-2 cursor-pointer border ${
                        isCurrentChapter
                          ? 'bg-amber-500/15 border-amber-500/40 text-amber-200 font-bold'
                          : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 text-slate-300'
                      }`}
                    >
                      <span className="truncate">{ch.label}</span>
                      <span className="font-mono text-[11px] text-amber-400/90 shrink-0">
                        {ch.timeStart}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 本课核心法义与预言词汇 */}
            <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                <BookOpen className="w-4 h-4" />
                <span>核心法义与专名词汇 ({lesson.keyTerms.length})</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {lesson.keyTerms.map((term) => (
                  <div
                    key={term.thai}
                    className="rounded-xl bg-slate-950/70 border border-slate-800 p-3 flex items-start justify-between gap-2"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold text-white">{term.thai}</span>
                        <span className="text-xs font-mono text-amber-300">/{term.romanization}/</span>
                      </div>
                      <div className="text-xs font-semibold text-emerald-300">{term.chinese}</div>
                      <p className="text-[11px] text-slate-400 leading-snug">{term.explanation}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSpeak(term.thai, 0.88)}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-amber-300 transition shrink-0 cursor-pointer"
                      title={`朗读 ${term.thai}`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 右侧：当下精读聚焦卡片 + 全本 449 句逐词拆解列表 */}
          <div className="lg:col-span-7 space-y-4">
            {/* 当下精读聚焦 */}
            {activeLine && (
              <div className="rounded-2xl bg-slate-900 border border-amber-500/35 p-4 sm:p-5 space-y-3 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300 font-mono font-bold">
                      第 {activeLine.id} / {subtitles.length} 句 · {activeLine.timeStart}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSeekToLine(selectedIndex, true)}
                      className="text-amber-300 hover:text-amber-200 underline underline-offset-2 cursor-pointer"
                    >
                      从此处播放视频
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onSpeak(activeLine.thai, 0.9)}
                      className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>泰语朗读</span>
                    </button>
                  </div>
                </div>

                {maskMode !== 'hide_th' && (
                  <div className="text-lg sm:text-xl font-bold text-white leading-relaxed">
                    {activeLine.thai}
                  </div>
                )}

                <div className="text-xs sm:text-sm font-mono text-amber-300/95 leading-relaxed">
                  /{activeLine.romanization}/
                </div>

                {maskMode !== 'blur_cn' && (
                  <div className="text-sm sm:text-base font-medium text-emerald-300 leading-relaxed">
                    {activeLine.chinese}
                  </div>
                )}

                {activeLine.dhammaNote && (
                  <div className="text-xs text-sky-300/95 bg-sky-950/40 border border-sky-500/25 rounded-xl px-3 py-2">
                    💡 {activeLine.dhammaNote}
                  </div>
                )}

                {/* 逐词拆解点词卡片 */}
                <div className="pt-2 border-t border-slate-800/80">
                  <div className="text-[11px] text-slate-400 mb-2">
                    点击下方任意泰语词块查看朱拉音标、词根与加入键盘打卡练习：
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeLine.words.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => onSelectWord(w)}
                        className={`px-2.5 py-1.5 rounded-xl border text-left transition cursor-pointer ${
                          w.isCore
                            ? 'bg-amber-500/15 border-amber-500/45 hover:bg-amber-500/25'
                            : 'bg-slate-950/80 border-slate-800 hover:border-slate-600'
                        }`}
                      >
                        {maskMode !== 'hide_th' && (
                          <div className="text-xs sm:text-sm font-bold text-white leading-tight">
                            {w.thai}
                          </div>
                        )}
                        <div className="text-[10px] font-mono text-amber-300/90 leading-tight mt-0.5">
                          {w.romanization}
                        </div>
                        {maskMode !== 'blur_cn' && (
                          <div className="text-[11px] text-slate-300 leading-tight mt-0.5">
                            {w.chinese}
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 搜索与遮罩筛选栏 */}
            <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-3 flex flex-wrap items-center justify-between gap-2.5">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索泰文、伊桑语、中文译文或时间戳（如 14:42 / ธรรมธาตุ / เฮา）..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 text-xs text-white outline-none"
                />
              </div>

              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
                <button
                  type="button"
                  onClick={() => setMaskMode('all')}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer transition ${
                    maskMode === 'all' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  全部显示
                </button>
                <button
                  type="button"
                  onClick={() => setMaskMode('blur_cn')}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer transition flex items-center gap-1 ${
                    maskMode === 'blur_cn' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  <span>遮中文</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMaskMode('hide_th')}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer transition ${
                    maskMode === 'hide_th' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  遮泰文
                </button>
              </div>
            </div>

            {/* 全量逐句拆解滚动清单 */}
            <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-3 sm:p-4 space-y-2.5 max-h-[780px] overflow-y-auto">
              <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                <span>全本逐词逐句拆解列表（共 {filteredIndices.length} / {subtitles.length} 句）</span>
                <span>点击任意句子即同步视频与逐词卡片</span>
              </div>

              {filteredIndices.map((idx) => {
                const line = subtitles[idx];
                const isSelected = idx === selectedIndex;
                return (
                  <div
                    key={line.id}
                    ref={isSelected ? activeLineRef : undefined}
                    onClick={() => handleSeekToLine(idx, false)}
                    className={`rounded-xl border p-3 sm:p-3.5 transition cursor-pointer space-y-2 ${
                      isSelected
                        ? 'bg-amber-500/10 border-amber-500/50 ring-1 ring-amber-500/25'
                        : 'bg-slate-950/75 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-[11px] font-mono">
                        <span
                          className={`px-2 py-0.5 rounded font-bold ${
                            isSelected
                              ? 'bg-amber-500 text-slate-950'
                              : 'bg-slate-800 text-amber-300'
                          }`}
                        >
                          #{line.id}
                        </span>
                        <span className="text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {line.timeStart} – {line.timeEnd}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => handleSeekToLine(idx, true)}
                          className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-300 text-[11px] flex items-center gap-1 cursor-pointer transition"
                          title="从本句播放视频"
                        >
                          <Play className="w-3 h-3" />
                          <span>播</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onSpeak(line.thai, 0.9)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-amber-300 cursor-pointer transition"
                          title="朗读本句泰语"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {maskMode !== 'hide_th' && (
                      <div className="text-sm sm:text-base font-bold text-white leading-snug">
                        {line.thai}
                      </div>
                    )}

                    <div className="text-xs font-mono text-amber-300/90 leading-snug">
                      /{line.romanization}/
                    </div>

                    {maskMode !== 'blur_cn' && (
                      <div className="text-xs sm:text-sm text-emerald-300/95 leading-snug">
                        {line.chinese}
                      </div>
                    )}

                    {line.dhammaNote && (
                      <div className="text-[11px] text-sky-300/90">
                        📌 {line.dhammaNote}
                      </div>
                    )}

                    {/* 词块速览 */}
                    <div
                      className="flex flex-wrap gap-1 pt-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {line.words.map((w) => (
                        <button
                          key={w.id}
                          type="button"
                          onClick={() => onSelectWord(w)}
                          className={`px-2 py-0.5 rounded-md text-[11px] border transition cursor-pointer ${
                            w.isCore
                              ? 'bg-amber-500/15 border-amber-500/40 text-amber-200 hover:bg-amber-500/25'
                              : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
                          }`}
                          title={`${w.thai} /${w.romanization}/ = ${w.chinese}`}
                        >
                          {maskMode !== 'hide_th' ? w.thai : w.romanization}
                          {maskMode !== 'blur_cn' && (
                            <span className="text-slate-400 ml-1">· {w.chinese}</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* 受邀学友专属注册 / 登录弹窗 */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-amber-500/35 rounded-2xl shadow-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-white">
                  {authMode === 'register' ? '注册共学档案（受邀专属入口）' : '登录已有共学档案'}
                </h2>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  注册后同步保存学习进度、生词掌握与打卡天数
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAuthModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-5 pt-4 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('register');
                  setAuthError(null);
                }}
                className={`flex-1 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                  authMode === 'register'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                新学友注册
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setAuthError(null);
                }}
                className={`flex-1 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                  authMode === 'login'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                老学友登录
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="p-5 space-y-3.5">
              {authError && (
                <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}
              {authSuccessMsg && (
                <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{authSuccessMsg}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {authMode === 'register' ? '您的称呼 / 法名 *' : '称呼或微信号/手机号 *'}
                </label>
                <input
                  type="text"
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  placeholder={authMode === 'register' ? '例如：清迈陈居士 / 明觉' : '输入注册时的称呼或联系方式'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 text-xs text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  登录密码（至少 4 位）*
                </label>
                <input
                  type="password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="设置或输入您的专属密码"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 text-xs text-white outline-none"
                />
              </div>

              {authMode === 'register' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      微信号 / 手机号（选填，便于找回账号）
                    </label>
                    <input
                      type="text"
                      value={authContact}
                      onChange={(e) => setAuthContact(e.target.value)}
                      placeholder="选填"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 text-xs text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      泰语基础
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          ['zero', '零基础'],
                          ['beginner', '入门认字'],
                          ['intermediate', '可听懂法谈'],
                        ] as const
                      ).map(([val, label]) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setAuthLevel(val)}
                          className={`py-2 rounded-xl text-xs border cursor-pointer transition ${
                            authLevel === val
                              ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                              : 'bg-slate-950 border-slate-800 text-slate-400'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      共学发心 / 研习笔记（选填）
                    </label>
                    <textarea
                      rows={2}
                      value={authGoal}
                      onChange={(e) => setAuthGoal(e.target.value)}
                      placeholder="写下一句参加共学的发心，跨设备也可凭发心认领找回"
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 text-xs text-white outline-none resize-none"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={authBusy}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-extrabold text-xs cursor-pointer disabled:opacity-50 transition"
              >
                {authBusy
                  ? '正在同步档案...'
                  : authMode === 'register'
                  ? '完成注册并进入学习'
                  : '登录我的共学档案'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
