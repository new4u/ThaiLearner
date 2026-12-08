import React, { useState, useEffect, useCallback, useId } from 'react';
import { ChevronLeft, ChevronRight, X, Sparkles, Check } from 'lucide-react';

export interface TourStep {
  id: string;
  targetSelector: string;
  title: string;
  description: string;
  mobileTip?: string;
}

interface SpotlightTourOverlayProps {
  isOpen: boolean;
  modeLabel: string;
  steps: TourStep[];
  onClose: () => void;
  onFinish: () => void;
}

interface SpotlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export const YOUTUBE_TOUR_STEPS: TourStep[] = [
  {
    id: 'yt_nav',
    targetSelector: '[data-tour-id="tour-navbar-modes"]',
    title: '顶部四项主导航：法谈、共修、打字与打卡',
    description:
      '顶部整合为「法谈学习」「日常 3 小时共修」「泰语打字」与「每日打卡」四大核心专区，学习进度与个人发心全站同步。',
    mobileTip: '手机端轻点顶部标签即可快速切换专区。',
  },
  {
    id: 'yt_fullscreen',
    targetSelector: '[data-tour-id="tour-yt-fullscreen"]',
    title: '一键开启「手机一屏极简全屏沉浸」',
    description:
      '点击即可进入极简沉浸视图：手机单屏同时呈现泰文视频、逐词彩色卡拉 OK 字幕与中文译文，且后台自动保持中文译版同步出声；点击右上角或按 Esc 即可退出。',
    mobileTip: '手机竖屏打开全屏沉浸，单屏即可完整跟读。',
  },
  {
    id: 'yt_media_selector',
    targetSelector: '[data-tour-id="tour-yt-media-selector"]',
    title: '统一选课栏 · 新课件与 99 场双频道归档',
    description:
      '内置隆波帕默尊者最新全篇精校课件及阿姜宋彩尊者《与业处在一起》《陷入还是安住》双篇；上方滑块可在「音频学习 | 视频学习」间无缝切换，展开目录可按日浏览 99 场 YouTube 双频道与 131 场官方音频。',
  },
  {
    id: 'yt_video',
    targetSelector: '[data-tour-id="tour-video-stage"]',
    title: '泰中双视频并列对照 · 中文框常驻不丢失',
    description:
      '左泰文原版支持查看泰文字幕状态与快速跳往 YouTube；右中文译版始终并排保留，支持「伴弱音量」与「收起画面」，单泰语场次也可直接在右侧补挂中文视频或离线音轨。',
  },
  {
    id: 'yt_karaoke',
    targetSelector: '[data-tour-id="tour-karaoke-stage"]',
    title: '逐词卡拉 OK 精读台 · 全端触屏即点即读',
    description:
      '字幕严格绑定当前泰语媒体，提供逐词彩色进度条、朱拉 Adapted IPA 五调音标与跨语料纠偏释义；安卓/iOS 与桌面端轻触任意单词即可听读发音、查词根或一键送去键盘盲打。',
  },
  {
    id: 'yt_keyboard_lab',
    targetSelector: '[data-tour-id="tour-nav-keyboard"]',
    title: '新功能：高频法语「键位—词—句」连线打字',
    description:
      '基于全站 11 篇精校课件与官网 20 篇实录交叉筛选高频法语 Top 10–100（支持分层进阶与累计模式）！底部 Kedmanee 键位直连中层法词与顶部跨场次法谈原句，可换句演练并整句盲打。',
  },
  {
    id: 'yt_3h_schedule',
    targetSelector: '[data-tour-id="tour-nav-3h"]',
    title: '新功能：日常 3 小时共修课表（12.07–12.13）',
    description:
      '已更新本周（2026.12.07–12.13 · 第 1970–1976 天）Zoom 共修课表并保留往期查询，早/午/晚各场次自动关联站内音频与视频；前往「每日打卡」还可打开个人「法谈解构实验室」。',
  },
  {
    id: 'yt_dock',
    targetSelector: '[data-tour-id="tour-bottom-dock"]',
    title: '底部随身主控台',
    description:
      '单手即可控制泰语/双轨/中文播停、单句循环、0.75x–1.25x 语速调节，以及点击当前句号/时刻以播放进度精准对齐字幕。',
  },
];

export const MAINLAND_TOUR_STEPS: TourStep[] = [
  {
    id: 'ml_nav',
    targetSelector: '[data-tour-id="tour-navbar-modes"]',
    title: '顶部四项主导航：学习、共修、连线打字与打卡',
    description:
      '除「法谈学习」外，新增「日常 3 小时共修」课表与「泰语打字 · 法语连线训练 (Top 10–100)」，点击顶部标签即可随时进入体验。',
    mobileTip: '推荐先在「法谈学习」听法，再点「打字」练高频法语连线。',
  },
  {
    id: 'ml_hero',
    targetSelector: '[data-tour-id="tour-ml-hero"]',
    title: '泰中双音频同步对齐（默认推荐）',
    description:
      '海内外各类网络环境下皆可顺畅收听，收录隆波 11 月最新精校开示及阿姜宋彩尊者双篇精校课件，与「视频学习」共用同一套字幕与进度。',
    mobileTip: '音频模式简洁轻快，打开即听。',
  },
  {
    id: 'ml_fullscreen',
    targetSelector: '[data-tour-id="tour-ml-fullscreen"]',
    title: '一键「全屏沉浸」模式',
    description:
      '点一下即可进入全屏大字字幕剧场，支持手机单屏清晰展示逐词进度条与中文译文，专注跟读而不中断播放；按右上角「退出全屏」或 Esc 随时返回。',
  },
  {
    id: 'ml_audio_player',
    targetSelector: '[data-tour-id="tour-ml-audio-player"]',
    title: '统一选课栏 · 131 场官方音频与载体切换',
    description:
      '可在此切换最新课件、通过中间滑块一键切换「音频学习 / 视频学习」，或展开 2026（131 场）/ 2025（135 场）官方音频目录及本地音视频、字幕导入面板。',
  },
  {
    id: 'ml_direct_mp3',
    targetSelector: '[data-tour-id="tour-ml-direct-mp3"]',
    title: '紧凑双音频框 · 按日匹配与离线缓存',
    description:
      '左泰语、右中文两个音频框按当前开示日期自动匹配官方 MP3 或本机缓存；支持多场次切换、「伴弱音量」降低中文干扰，以及单轨「缓存」离线收听。',
  },
  {
    id: 'ml_subtitles',
    targetSelector: '[data-tour-id="tour-ml-subtitle-studio"]',
    title: '逐词卡拉 OK 精读 · 安卓/iOS 触屏即读',
    description:
      '仅当泰语音频与课件或已导入字幕对应时才展示字幕，防止错配。已针对安卓与 iOS 优化朗读引擎，点击任意单词或句子即可直接发声、查词根或跳转键盘打卡。',
  },
  {
    id: 'ml_keyboard_lab',
    targetSelector: '[data-tour-id="tour-nav-keyboard"]',
    title: '新功能：高频法语「键位—词—句」连线打字',
    description:
      '从全站精校课件中按 Top 10–100 分层筛选隆波核心法语：底部按 Kedmanee 键位，中层亮起法词与官网交叉词频，顶部直连多场次法谈原句（可切换 3 句一批或整句盲打）。',
  },
  {
    id: 'ml_3h_checkin',
    targetSelector: '[data-tour-id="tour-nav-3h"]',
    title: '日常 3 小时共修（12.07–12.13）& 实验室',
    description:
      '在「日常 3 小时共修」已登记 2026.12.07–12.13（第 1970–1976 天）最新 Zoom 课表并可回看往期；在「每日打卡」可沉淀共修记录并进入个人「法谈解构实验室」。',
  },
];

export const SpotlightTourOverlay: React.FC<SpotlightTourOverlayProps> = ({
  isOpen,
  modeLabel,
  steps,
  onClose,
  onFinish,
}) => {
  const maskId = useId();
  const [stepIndex, setStepIndex] = useState(0);
  const [spotRect, setSpotRect] = useState<SpotlightRect | null>(null);
  const [viewport, setViewport] = useState<{ w: number; h: number }>({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  const activeStep = steps[stepIndex];

  const measureTarget = useCallback(() => {
    if (!isOpen || !activeStep) return;
    setViewport({ w: window.innerWidth, h: window.innerHeight });

    const el = document.querySelector(activeStep.targetSelector) as HTMLElement | null;
    if (!el) {
      setSpotRect(null);
      return;
    }

    const raw = el.getBoundingClientRect();
    if (raw.width === 0 && raw.height === 0) {
      setSpotRect(null);
      return;
    }

    const pad = window.innerWidth < 640 ? 6 : 10;
    const clampedTop = Math.max(4, raw.top - pad);
    const clampedLeft = Math.max(4, raw.left - pad);
    const clampedRight = Math.min(window.innerWidth - 4, raw.right + pad);
    const clampedBottom = Math.min(window.innerHeight - 4, raw.bottom + pad);

    setSpotRect({
      top: clampedTop,
      left: clampedLeft,
      width: Math.max(40, clampedRight - clampedLeft),
      height: Math.max(36, clampedBottom - clampedTop),
    });
  }, [isOpen, activeStep]);

  // Reset step index when tour opens
  useEffect(() => {
    if (isOpen) {
      setStepIndex(0);
    }
  }, [isOpen, steps]);

  // Scroll spotlight target smoothly into view and keep rect synced
  useEffect(() => {
    if (!isOpen || !activeStep) return;

    const el = document.querySelector(activeStep.targetSelector) as HTMLElement | null;
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
    }

    const rafId = window.requestAnimationFrame(measureTarget);
    const settleTimer1 = window.setTimeout(measureTarget, 220);
    const settleTimer2 = window.setTimeout(measureTarget, 480);

    const handleUpdate = () => measureTarget();
    window.addEventListener('resize', handleUpdate);
    window.addEventListener('scroll', handleUpdate, true);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer1);
      window.clearTimeout(settleTimer2);
      window.removeEventListener('resize', handleUpdate);
      window.removeEventListener('scroll', handleUpdate, true);
    };
  }, [isOpen, stepIndex, activeStep, measureTarget]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        if (stepIndex < steps.length - 1) {
          setStepIndex((i) => i + 1);
        } else {
          onFinish();
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setStepIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, stepIndex, steps.length, onClose, onFinish]);

  if (!isOpen || !activeStep) return null;

  const isMobile = viewport.w < 640;
  const isLast = stepIndex === steps.length - 1;

  // Compute responsive positioning for the tour card
  let cardStyle: React.CSSProperties = {};
  if (isMobile) {
    // Flip to top if target sits in the lower 45% of the mobile screen
    const targetCenterY = spotRect ? spotRect.top + spotRect.height / 2 : 0;
    const targetIsLow = Boolean(spotRect && targetCenterY > viewport.h * 0.55);
    cardStyle = targetIsLow
      ? { top: '12px', left: '12px', right: '12px' }
      : { bottom: '14px', left: '12px', right: '12px' };
  } else {
    const cardWidth = Math.min(400, viewport.w - 32);
    const estCardHeight = 250;
    if (!spotRect) {
      cardStyle = {
        width: `${cardWidth}px`,
        top: `${Math.max(24, (viewport.h - estCardHeight) / 2)}px`,
        left: `${(viewport.w - cardWidth) / 2}px`,
      };
    } else {
      const spaceBelow = viewport.h - (spotRect.top + spotRect.height);
      const spaceAbove = spotRect.top;
      let topPos: number;
      if (spaceBelow >= estCardHeight + 18) {
        topPos = spotRect.top + spotRect.height + 16;
      } else if (spaceAbove >= estCardHeight + 18) {
        topPos = spotRect.top - estCardHeight - 16;
      } else {
        // Large element filling screen: dock cleanly in lower-right / bottom-center without clipping
        topPos = Math.max(20, viewport.h - estCardHeight - 24);
      }
      const idealLeft = spotRect.left + spotRect.width / 2 - cardWidth / 2;
      const clampedLeft = Math.max(16, Math.min(viewport.w - cardWidth - 16, idealLeft));
      cardStyle = {
        width: `${cardWidth}px`,
        top: `${Math.max(16, Math.min(viewport.h - estCardHeight - 16, topPos))}px`,
        left: `${clampedLeft}px`,
      };
    }
  }

  return (
    <div
      className="fixed inset-0 z-[75] select-none"
      role="dialog"
      aria-modal="true"
      aria-label="功能高亮引导"
    >
      {/* 明暗 SVG 遮罩层：高亮区域完全透亮，其余区域柔和压暗 */}
      <svg
        className="fixed inset-0 w-full h-full pointer-events-auto"
        width={viewport.w}
        height={viewport.h}
      >
        <defs>
          <mask id={maskId}>
            <rect x="0" y="0" width={viewport.w} height={viewport.h} fill="white" />
            {spotRect && (
              <rect
                x={spotRect.left}
                y={spotRect.top}
                width={spotRect.width}
                height={spotRect.height}
                rx={16}
                ry={16}
                fill="black"
                style={{
                  transition: 'all 260ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
            )}
          </mask>
        </defs>

        {/* 暗场层 */}
        <rect
          x="0"
          y="0"
          width={viewport.w}
          height={viewport.h}
          fill="rgba(2, 6, 23, 0.78)"
          mask={`url(#${maskId})`}
        />

        {/* 高亮边框光环 */}
        {spotRect && (
          <rect
            x={spotRect.left}
            y={spotRect.top}
            width={spotRect.width}
            height={spotRect.height}
            rx={16}
            ry={16}
            fill="none"
            stroke="#fbbf24"
            strokeWidth={2.5}
            style={{
              transition: 'all 260ms cubic-bezier(0.16, 1, 0.3, 1)',
              filter: 'drop-shadow(0 0 12px rgba(251, 191, 36, 0.55))',
            }}
          />
        )}
      </svg>

      {/* 交互引导卡片（桌面端智能随框浮动，手机端自适应顶/底防遮挡停靠） */}
      <div
        style={cardStyle}
        className="fixed z-[76] bg-slate-900 border border-amber-500/40 rounded-2xl shadow-2xl shadow-black/80 p-4 sm:p-5 text-slate-100 transition-all duration-200"
      >
        {/* Step Metadata + Skip */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2 text-xs text-amber-300 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{modeLabel}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-mono tabular-nums text-slate-300">
              第 {stepIndex + 1} / {steps.length} 步
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[36px] px-2.5 py-1 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>跳过</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Title & Body */}
        <h3 className="text-base font-bold text-white leading-snug">
          {activeStep.title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
          {activeStep.description}
        </p>

        {isMobile && activeStep.mobileTip && (
          <p className="text-xs text-amber-300/90 mt-2">
            提示：{activeStep.mobileTip}
          </p>
        )}

        {/* Step Progress Bar */}
        <div className="flex items-center gap-1.5 mt-4 mb-3.5">
          {steps.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStepIndex(idx)}
              aria-label={`跳至第 ${idx + 1} 步`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === stepIndex
                  ? 'flex-[2] bg-amber-400'
                  : idx < stepIndex
                  ? 'flex-1 bg-amber-500/50'
                  : 'flex-1 bg-slate-700'
              }`}
            />
          ))}
        </div>

        {/* Controls (>= 44px touch friendly) */}
        <div className="flex items-center justify-between gap-2.5">
          <button
            type="button"
            disabled={stepIndex === 0}
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-slate-200 text-xs font-semibold transition cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>上一步</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (!isLast) {
                setStepIndex((i) => i + 1);
              } else {
                onFinish();
              }
            }}
            className="min-h-[44px] flex-1 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 text-xs sm:text-sm font-bold transition cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20 whitespace-nowrap shrink-0"
          >
            {isLast ? (
              <>
                <Check className="w-4 h-4" />
                <span>完成导览，开始学习</span>
              </>
            ) : (
              <>
                <span>下一步</span>
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
