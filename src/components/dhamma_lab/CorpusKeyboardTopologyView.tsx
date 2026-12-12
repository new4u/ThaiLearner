import React, { useState, useMemo, useRef, useLayoutEffect, useCallback, useEffect } from 'react';
import {
  CorpusTier,
  CorpusScope,
  CuratedCorpusWord,
  CuratedCorpusSentence,
  buildCuratedDharmaCorpus,
  getKeyMappingsForText,
} from '../../utils/curatedCorpusAnalyzer';
import { CURATED_LESSONS_PRESETS } from '../../data/presetLessonsLibrary';
import { ThaiKedmaneeKeyboard, THAI_KEDMANEE_LAYOUT } from '../ThaiKedmaneeKeyboard';
import { thaiAudio } from '../../utils/thaiAudioSynthesizer';
import {
  Volume2,
  VolumeX,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Check,
  ArrowRight,
  CornerDownLeft,
} from 'lucide-react';

interface CorpusKeyboardTopologyViewProps {
  onSpeak: (text: string, rate?: number) => void;
  onPracticeCompleted?: (targetWord: string) => void;
  initialTargetWord?: string;
}

interface SvgConnectorPath {
  id: string;
  d: string;
  kind: 'key-next' | 'key-done' | 'key-future' | 'sentence';
  label?: string;
  labelX?: number;
  labelY?: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

const TIER_OPTIONS: Array<{ tier: CorpusTier; rangeLabel: string; startRank: number }> = [
  { tier: 10, rangeLabel: '#01–10', startRank: 1 },
  { tier: 20, rangeLabel: '#11–20', startRank: 11 },
  { tier: 30, rangeLabel: '#21–30', startRank: 21 },
  { tier: 40, rangeLabel: '#31–40', startRank: 31 },
  { tier: 50, rangeLabel: '#41–50', startRank: 41 },
  { tier: 100, rangeLabel: '#51–100', startRank: 51 },
];

function getTierBandStart(tier: CorpusTier): number {
  if (tier === 10) return 0;
  if (tier === 20) return 10;
  if (tier === 30) return 20;
  if (tier === 40) return 30;
  if (tier === 50) return 40;
  return 50;
}

export const CorpusKeyboardTopologyView: React.FC<CorpusKeyboardTopologyViewProps> = ({
  onSpeak,
  onPracticeCompleted,
  initialTargetWord,
}) => {
  const [scope, setScope] = useState<CorpusScope>('luangpor');
  const [tier, setTier] = useState<CorpusTier>(10);
  const [tierViewMode, setTierViewMode] = useState<'band' | 'cumulative'>('band');
  const [sentencePage, setSentencePage] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [autoAdvance, setAutoAdvance] = useState<boolean>(false);

  // 构建并缓存现有课件法谈语料库 Top 100 高频词（含跨 20 篇官网实录交叉词频）
  const corpus = useMemo(() => buildCuratedDharmaCorpus(scope), [scope]);
  const luangporLessonCount = useMemo(
    () => CURATED_LESSONS_PRESETS.filter((l) => l.speaker.includes('隆波')).length,
    []
  );
  const totalLessonCount = CURATED_LESSONS_PRESETS.length;

  // 当前层级词汇：分层进阶（仅本阶新增词，彻底区分各层级） vs 累计前 N 词
  const tierWords = useMemo(() => {
    if (tierViewMode === 'cumulative') {
      return corpus.words.slice(0, tier);
    }
    const start = getTierBandStart(tier);
    return corpus.words.slice(start, tier);
  }, [corpus.words, tier, tierViewMode]);

  // 当前阶梯词频占比统计
  const tierStats = useMemo(() => {
    const freqSum = tierWords.reduce((sum, w) => sum + w.frequency, 0);
    const sharePct =
      corpus.totalTop100Occurrences > 0
        ? Math.round((freqSum / corpus.totalTop100Occurrences) * 1000) / 10
        : 0;
    return { freqSum, sharePct };
  }, [tierWords, corpus.totalTop100Occurrences]);

  // 选中词，若传入了外部目标词则定位到所在层级并选中
  const [selectedWordThai, setSelectedWordThai] = useState<string>(() => {
    if (initialTargetWord) {
      const matched = corpus.words.find((w) => w.thai === initialTargetWord.trim());
      if (matched) return matched.thai;
    }
    return corpus.words[0]?.thai || 'จิต';
  });

  useEffect(() => {
    if (!initialTargetWord) return;
    const matched = corpus.words.find((w) => w.thai === initialTargetWord.trim());
    if (matched) {
      const matchedTier: CorpusTier =
        matched.rank <= 10
          ? 10
          : matched.rank <= 20
          ? 20
          : matched.rank <= 30
          ? 30
          : matched.rank <= 40
          ? 40
          : matched.rank <= 50
          ? 50
          : 100;
      setTier(matchedTier);
      setSelectedWordThai(matched.thai);
      setSentencePage(0);
    }
  }, [initialTargetWord, corpus.words]);

  // 若切换语料或层级后当前词不在当前可见词表内，自动落到当前层级首词
  const activeWord: CuratedCorpusWord | undefined = useMemo(() => {
    return tierWords.find((w) => w.thai === selectedWordThai) || tierWords[0];
  }, [tierWords, selectedWordThai]);

  // 若用户在顶部句子卡片点击“练打整句”，则进入整句练打模式；否则练打当前高频法语词
  const [practicingSentence, setPracticingSentence] = useState<CuratedCorpusSentence | null>(null);
  const activePracticeText = practicingSentence ? practicingSentence.thai : activeWord?.thai || '';

  // 打字练习状态
  const [inputVal, setInputVal] = useState<string>('');
  const inputValRef = useRef<string>('');
  inputValRef.current = inputVal;

  const [isShifted, setIsShifted] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [completedWordsSet, setCompletedWordsSet] = useState<Set<string>>(() => new Set());
  const [lastVocalizedInfo, setLastVocalizedInfo] = useState<{
    char: string;
    nameThai: string;
    nameZh: string;
  } | null>(null);

  // 切换目标词时重置输入、Shift 状态与例句页码
  const selectWord = useCallback(
    (word: CuratedCorpusWord, speakNow = false) => {
      setPracticingSentence(null);
      setSelectedWordThai(word.thai);
      setSentencePage(0);
      inputValRef.current = '';
      setInputVal('');
      setIsShifted(false);
      setIsCompleted(false);
      if (speakNow && soundEnabled) {
        onSpeak(word.thai, 0.95);
      }
    },
    [onSpeak, soundEnabled]
  );

  // 切换 Top N 阶梯时，自动聚焦该阶梯新增的首词，让每一档呈现全新词句与连线
  const handleSelectTier = useCallback(
    (nextTier: CorpusTier) => {
      setTier(nextTier);
      const bandStart = getTierBandStart(nextTier);
      const leadWord = corpus.words[bandStart] || corpus.words[0];
      if (leadWord) {
        setPracticingSentence(null);
        setSelectedWordThai(leadWord.thai);
        setSentencePage(0);
        inputValRef.current = '';
        setInputVal('');
        setIsShifted(false);
        setIsCompleted(false);
      }
    },
    [corpus.words]
  );

  // 切换整句练打
  const selectSentenceForTyping = useCallback(
    (sentence: CuratedCorpusSentence) => {
      setPracticingSentence(sentence);
      inputValRef.current = '';
      setInputVal('');
      setIsShifted(false);
      setIsCompleted(false);
      if (soundEnabled) {
        onSpeak(sentence.thai, 0.9);
      }
    },
    [onSpeak, soundEnabled]
  );

  // 当前词在层级中的下标与前/后词切换
  const activeWordIndex = useMemo(() => {
    if (!activeWord) return 0;
    const idx = tierWords.findIndex((w) => w.thai === activeWord.thai);
    return idx >= 0 ? idx : 0;
  }, [tierWords, activeWord]);

  const handleStepWord = useCallback(
    (delta: number) => {
      if (tierWords.length === 0) return;
      const nextIdx = (activeWordIndex + delta + tierWords.length) % tierWords.length;
      selectWord(tierWords[nextIdx], true);
    },
    [tierWords, activeWordIndex, selectWord]
  );

  // 拆解当前目标文本字符与键位映射
  const keyMappings = useMemo(() => getKeyMappingsForText(activePracticeText), [activePracticeText]);
  const targetChars = useMemo(() => Array.from(activePracticeText), [activePracticeText]);
  const inputChars = useMemo(() => Array.from(inputVal), [inputVal]);

  // 找出首个输入不匹配的字符位置；若无误返回 -1
  const firstErrorIndex = useMemo(() => {
    const len = Math.min(inputChars.length, targetChars.length);
    for (let i = 0; i < len; i++) {
      if (inputChars[i] !== targetChars[i]) return i;
    }
    return -1;
  }, [inputChars, targetChars]);

  const hasTypo = firstErrorIndex !== -1 && !isCompleted;

  // 计算当前待输入字符位置（若前面有误，定位在首个错误格，但不鼓励继续往后堆错误）
  const currentPendingIndex = useMemo(() => {
    if (firstErrorIndex !== -1) return firstErrorIndex;
    return inputChars.length;
  }, [firstErrorIndex, inputChars.length]);

  const nextTargetChar = targetChars[currentPendingIndex] || null;
  const nextMapping = keyMappings[currentPendingIndex] || null;

  // 检查是否需要 Shift
  const nextCharRequiresShift = useMemo(() => {
    if (!nextTargetChar || hasTypo) return false;
    for (const row of THAI_KEDMANEE_LAYOUT) {
      for (const k of row) {
        if (k.shifted === nextTargetChar) return true;
      }
    }
    return false;
  }, [nextTargetChar, hasTypo]);

  // 键盘高亮所需全部字符（仅词练习或当前滑窗内字符）
  const wordTargetChars = useMemo(() => {
    if (!practicingSentence) return activeWord?.chars || [];
    return targetChars.slice(currentPendingIndex, currentPendingIndex + 10);
  }, [practicingSentence, activeWord, targetChars, currentPendingIndex]);

  // 自动前进计时器管理
  const autoAdvanceTimerRef = useRef<number | null>(null);
  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current) {
        window.clearTimeout(autoAdvanceTimerRef.current);
      }
    };
  }, []);

  // 击键响应
  const handleKeyPress = useCallback(
    (char: string) => {
      // 每次击键后自动释放手动 Shift，防止手机端误触 Shift 锁死导致后续全打成上档字符
      setIsShifted(false);

      const info = thaiAudio.getCharInfo(char);
      setLastVocalizedInfo({ char, nameThai: info.nameThai, nameZh: info.nameZh });

      const currentChars = Array.from(inputValRef.current);
      // 若已满目标字数或已通关，不再向后堆积隐形字符，提示先用 ⌫ 删除修正
      if (isCompleted || currentChars.length >= targetChars.length) {
        thaiAudio.playKeyTick();
        return;
      }

      const nextVal = inputValRef.current + char;
      inputValRef.current = nextVal;
      setInputVal(nextVal);

      if (nextVal === activePracticeText) {
        setIsCompleted(true);
        thaiAudio.playSuccessChime();
        onPracticeCompleted?.(activePracticeText);

        if (!practicingSentence && activeWord) {
          setCompletedWordsSet((prev) => {
            const next = new Set(prev);
            next.add(activeWord.thai);
            return next;
          });
        }

        window.setTimeout(() => {
          onSpeak(activePracticeText, 0.95);
        }, 240);

        if (autoAdvance && !practicingSentence && tierWords.length > 1) {
          if (autoAdvanceTimerRef.current) window.clearTimeout(autoAdvanceTimerRef.current);
          autoAdvanceTimerRef.current = window.setTimeout(() => {
            const nextIdx = (activeWordIndex + 1) % tierWords.length;
            selectWord(tierWords[nextIdx], false);
          }, 1250);
        }
      } else {
        if (soundEnabled) {
          thaiAudio.speakKeyChar(char);
        } else {
          thaiAudio.playKeyTick();
        }
      }
    },
    [
      isCompleted,
      targetChars.length,
      activePracticeText,
      onPracticeCompleted,
      practicingSentence,
      activeWord,
      onSpeak,
      autoAdvance,
      tierWords,
      activeWordIndex,
      selectWord,
      soundEnabled,
    ]
  );

  const handleBackspace = useCallback(() => {
    thaiAudio.playKeyTick();
    const chars = Array.from(inputValRef.current);
    const nextVal = chars.slice(0, -1).join('');
    inputValRef.current = nextVal;
    setInputVal(nextVal);
    setIsShifted(false);
    setIsCompleted(false);
  }, []);

  const handleTrimToIndex = useCallback((idx: number) => {
    thaiAudio.playKeyTick();
    const chars = Array.from(inputValRef.current);
    if (idx < chars.length) {
      const nextVal = chars.slice(0, idx).join('');
      inputValRef.current = nextVal;
      setInputVal(nextVal);
      setIsShifted(false);
      setIsCompleted(false);
    }
  }, []);

  const handleSpace = useCallback(() => {
    if (nextTargetChar === ' ' && !hasTypo) {
      handleKeyPress(' ');
    } else {
      thaiAudio.playKeyTick();
      onSpeak(activePracticeText, 0.95);
    }
  }, [nextTargetChar, hasTypo, handleKeyPress, onSpeak, activePracticeText]);

  const handleEnter = useCallback(() => {
    thaiAudio.playKeyTick();
    if (isCompleted && !practicingSentence) {
      handleStepWord(1);
    } else {
      onSpeak(activePracticeText, 0.95);
    }
  }, [isCompleted, practicingSentence, handleStepWord, onSpeak, activePracticeText]);

  const handleResetTyping = useCallback(() => {
    inputValRef.current = '';
    setInputVal('');
    setIsShifted(false);
    setIsCompleted(false);
  }, []);

  // 顶部展示的 3 句关联原句（跨不同开示场次抽样，支持换一批轮换）
  const visibleSentences = useMemo(() => {
    if (!activeWord || activeWord.sentences.length === 0) return [];
    const total = activeWord.sentences.length;
    const totalPages = Math.max(1, Math.ceil(total / 3));
    const safePage = sentencePage % totalPages;
    const start = safePage * 3;
    const slice = activeWord.sentences.slice(start, start + 3);
    if (slice.length < 3 && total >= 3) {
      return [...slice, ...activeWord.sentences.slice(0, 3 - slice.length)];
    }
    return slice;
  }, [activeWord, sentencePage]);

  // 用于在句中展示清晰字符滑窗（避免整句模式时几十个字符格子过长）
  const displayCharWindow = useMemo(() => {
    if (!practicingSentence || keyMappings.length <= 16) {
      return { start: 0, items: keyMappings };
    }
    const start = Math.max(0, Math.min(currentPendingIndex - 4, keyMappings.length - 16));
    return {
      start,
      items: keyMappings.slice(start, start + 16),
    };
  }, [practicingSentence, keyMappings, currentPendingIndex]);

  // ------------------------------------------------------------------
  // SVG 动态几何连线：
  // 1) 下层连线：底部 Kedmanee 键盘按键  ---> 中层当前词字符槽
  // 2) 上层连线：中层当前词中心枢纽     ---> 顶部 3 句法谈原句卡片
  // ------------------------------------------------------------------
  const stageRef = useRef<HTMLDivElement>(null);
  const [svgPaths, setSvgPaths] = useState<SvgConnectorPath[]>([]);
  const [stageSize, setStageSize] = useState<{ width: number; height: number }>({ width: 0, height: 0 });

  const recomputeConnections = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const stageRect = stage.getBoundingClientRect();
    if (stageRect.width === 0 || stageRect.height === 0) return;

    const paths: SvgConnectorPath[] = [];

    // 1. 顶部句子卡片 <--- 中层激活词枢纽
    const hubEl = stage.querySelector('[data-active-word-hub="true"]');
    if (hubEl) {
      const hubRect = hubEl.getBoundingClientRect();
      const startX = hubRect.left + hubRect.width / 2 - stageRect.left;
      const startY = hubRect.top - stageRect.top;

      const sentenceEls = stage.querySelectorAll('[data-sentence-card]');
      sentenceEls.forEach((sEl, idx) => {
        const sRect = sEl.getBoundingClientRect();
        const endX = sRect.left + sRect.width / 2 - stageRect.left;
        const endY = sRect.bottom - stageRect.top;
        const midY = (startY + endY) / 2;

        // 稍微错开多条线的底部起点，呈现优雅的扇形树枝感
        const spreadOffset = (idx - (sentenceEls.length - 1) / 2) * 18;
        const sx = startX + spreadOffset;

        paths.push({
          id: `sent_${sEl.getAttribute('data-sentence-card')}`,
          d: `M ${sx} ${startY} C ${sx} ${midY}, ${endX} ${midY}, ${endX} ${endY}`,
          kind: 'sentence',
          startX: sx,
          startY,
          endX,
          endY,
        });
      });
    }

    // 2. 底部键盘键位 ---> 中层字符槽
    const charSlotEls = stage.querySelectorAll('[data-word-char-idx]');
    charSlotEls.forEach((slotEl) => {
      const idxAttr = slotEl.getAttribute('data-word-char-idx');
      const qwertyAttr = slotEl.getAttribute('data-word-char-qwerty');
      if (!idxAttr || !qwertyAttr || qwertyAttr === '?') return;

      const charIndex = parseInt(idxAttr, 10);
      const keySelector = `[data-kedmanee-key="${CSS.escape(qwertyAttr)}"]`;
      const keyEl = stage.querySelector(keySelector);
      if (!keyEl) return;

      const slotRect = slotEl.getBoundingClientRect();
      const keyRect = keyEl.getBoundingClientRect();

      const startX = keyRect.left + keyRect.width / 2 - stageRect.left;
      const startY = keyRect.top - stageRect.top;
      const endX = slotRect.left + slotRect.width / 2 - stageRect.left;
      const endY = slotRect.bottom - stageRect.top;

      const midY = (startY + endY) / 2;
      const isTypedOk = charIndex < inputValRef.current.length && inputValRef.current[charIndex] === targetChars[charIndex];
      const isPending = charIndex === currentPendingIndex && !isCompleted;

      const kind: SvgConnectorPath['kind'] = isPending
        ? 'key-next'
        : isTypedOk
        ? 'key-done'
        : 'key-future';

      const needsShift = slotEl.getAttribute('data-word-char-shift') === '1';

      paths.push({
        id: `key_${charIndex}_${qwertyAttr}`,
        d: `M ${startX} ${startY} C ${startX} ${midY}, ${endX} ${midY}, ${endX} ${endY}`,
        kind,
        label: needsShift && isPending ? '⇧' : undefined,
        labelX: (startX + endX) / 2,
        labelY: midY,
        startX,
        startY,
        endX,
        endY,
      });
    });

    setStageSize({ width: stageRect.width, height: stageRect.height });
    setSvgPaths(paths);
  }, [currentPendingIndex, isCompleted, targetChars]);

  useLayoutEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      recomputeConnections();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [
    recomputeConnections,
    activeWord,
    practicingSentence,
    tier,
    tierViewMode,
    sentencePage,
    scope,
    inputVal,
    visibleSentences.length,
  ]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const ro = new ResizeObserver(() => {
      window.requestAnimationFrame(recomputeConnections);
    });
    ro.observe(stage);

    const onResize = () => window.requestAnimationFrame(recomputeConnections);
    window.addEventListener('resize', onResize);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [recomputeConnections]);

  // 渲染句中高亮目标法语词
  const renderHighlightedSentence = (sentenceThai: string, highlightWord: string) => {
    if (!highlightWord || !sentenceThai.includes(highlightWord)) {
      return <span>{sentenceThai}</span>;
    }
    const parts = sentenceThai.split(highlightWord);
    return (
      <>
        {parts.map((part, idx) => (
          <React.Fragment key={idx}>
            <span>{part}</span>
            {idx < parts.length - 1 && (
              <mark className="bg-amber-500/25 text-amber-200 px-1 rounded font-bold underline decoration-amber-400/70 underline-offset-4">
                {highlightWord}
              </mark>
            )}
          </React.Fragment>
        ))}
      </>
    );
  };

  return (
    <div className="w-full h-full flex flex-col bg-[#090C12] text-slate-100 select-none overflow-y-auto overflow-x-hidden">
      {/* 顶部紧凑工具栏：Top 10/20/30/40/50/100 层级切换 + 语料源 + 声效控制 */}
      <div className="shrink-0 border-b border-white/[0.08] bg-[#0D121B] px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 flex-wrap">
          {/* Top N 层级分段切换 */}
          <div
            role="tablist"
            aria-label="高频法语排名层级"
            className="flex items-center bg-[#070A0F] p-0.5 rounded-lg border border-white/[0.08] overflow-x-auto"
          >
            {TIER_OPTIONS.map(({ tier: t, rangeLabel }) => {
              const isActive = tier === t;
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectTier(t)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 tabular-nums transition cursor-pointer flex items-center gap-1 ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span>Top {t}</span>
                  {tierViewMode === 'band' && (
                    <span className={`text-[10px] font-mono ${isActive ? 'text-slate-900/80' : 'text-slate-500'}`}>
                      {rangeLabel}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* 分层进阶 vs 累计全览切换 */}
          <div className="flex items-center bg-[#070A0F] p-0.5 rounded-lg border border-white/[0.08]">
            <button
              type="button"
              onClick={() => setTierViewMode('band')}
              className={`px-2 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 transition cursor-pointer ${
                tierViewMode === 'band'
                  ? 'bg-slate-800 text-emerald-300 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="每档仅展示该阶梯新增的专属法语词汇，避免前后重复"
            >
              分层进阶
            </button>
            <button
              type="button"
              onClick={() => setTierViewMode('cumulative')}
              className={`px-2 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 transition cursor-pointer ${
                tierViewMode === 'cumulative'
                  ? 'bg-slate-800 text-emerald-300 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="展示从第 1 名到 Top N 的全部累计词表"
            >
              累计 1–{tier}
            </button>
          </div>

          {/* 语料范围切换 */}
          <div className="flex items-center bg-[#070A0F] p-0.5 rounded-lg border border-white/[0.08]">
            <button
              type="button"
              onClick={() => {
                setScope('luangpor');
                setSentencePage(0);
                setPracticingSentence(null);
                inputValRef.current = '';
                setInputVal('');
                setIsCompleted(false);
              }}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 transition cursor-pointer ${
                scope === 'luangpor'
                  ? 'bg-slate-800 text-amber-300 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              隆波开示 ({luangporLessonCount}篇)
            </button>
            <button
              type="button"
              onClick={() => {
                setScope('all');
                setSentencePage(0);
                setPracticingSentence(null);
                inputValRef.current = '';
                setInputVal('');
                setIsCompleted(false);
              }}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 transition cursor-pointer ${
                scope === 'all'
                  ? 'bg-slate-800 text-amber-300 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              全站精校 ({totalLessonCount}篇)
            </button>
          </div>
        </div>

        {/* 右侧：统计与快捷操作（纯文本无胶囊） */}
        <div className="flex items-center gap-3 text-xs flex-wrap">
          <span className="text-slate-400 tabular-nums">
            {corpus.lessonCount} 篇精校 · {corpus.sentenceCount.toLocaleString()} 句 · 本阶占 Top100 词频{' '}
            <strong className="text-amber-300 font-semibold">{tierStats.sharePct}%</strong> · 已练{' '}
            <strong className="text-emerald-400 font-semibold">
              {completedWordsSet.size}/{tierWords.length}
            </strong>{' '}
            词
          </span>

          <button
            type="button"
            onClick={() => setAutoAdvance((v) => !v)}
            className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap shrink-0 transition cursor-pointer ${
              autoAdvance
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                : 'bg-slate-900 text-slate-400 border-white/10 hover:text-white'
            }`}
            title="敲完当前法语后自动进入下一个高频词"
          >
            {autoAdvance ? '自动下一词：开' : '自动下一词：关'}
          </button>

          <button
            type="button"
            onClick={() => setSoundEnabled((v) => !v)}
            className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap shrink-0 flex items-center gap-1.5 transition cursor-pointer ${
              soundEnabled
                ? 'bg-slate-800 text-amber-300 border-amber-500/30'
                : 'bg-slate-900 text-slate-400 border-white/10'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{soundEnabled ? '语音开' : '静音'}</span>
          </button>
        </div>
      </div>

      {/* 主拓扑舞台：严格自下而上（底部键盘 -> 中部高频词 -> 顶部法谈原句） + 动态 SVG 连线 */}
      <div ref={stageRef} className="relative flex-1 max-w-6xl w-full mx-auto px-3 sm:px-5 py-3 flex flex-col justify-between gap-6 sm:gap-8">
        {/* SVG 连线层：贯穿整张舞台 */}
        {stageSize.width > 0 && (
          <svg
            aria-hidden="true"
            width={stageSize.width}
            height={stageSize.height}
            viewBox={`0 0 ${stageSize.width} ${stageSize.height}`}
            className="pointer-events-none absolute inset-0 z-10 overflow-visible"
          >
            <defs>
              <filter id="glow-amber" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {svgPaths.map((p) => {
              if (p.kind === 'sentence') {
                return (
                  <g key={p.id}>
                    <path
                      d={p.d}
                      fill="none"
                      stroke="rgba(56, 189, 248, 0.45)"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                    />
                    <circle cx={p.endX} cy={p.endY} r={3} fill="#38BDF8" />
                    <circle cx={p.startX} cy={p.startY} r={2.5} fill="#38BDF8" />
                  </g>
                );
              }

              if (p.kind === 'key-next') {
                return (
                  <g key={p.id} filter="url(#glow-amber)">
                    <path
                      d={p.d}
                      fill="none"
                      stroke="#FBBF24"
                      strokeWidth={2.75}
                      strokeLinecap="round"
                    />
                    <circle cx={p.startX} cy={p.startY} r={3.5} fill="#FBBF24" />
                    <circle cx={p.endX} cy={p.endY} r={3.5} fill="#FBBF24" />
                    {p.label && p.labelX !== undefined && p.labelY !== undefined && (
                      <g transform={`translate(${p.labelX}, ${p.labelY})`}>
                        <rect
                          x={-11}
                          y={-9}
                          width={22}
                          height={18}
                          rx={4}
                          fill="#0F172A"
                          stroke="#FBBF24"
                          strokeWidth={1}
                        />
                        <text
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="#FDE68A"
                          fontSize={10}
                          fontWeight={700}
                        >
                          {p.label}
                        </text>
                      </g>
                    )}
                  </g>
                );
              }

              if (p.kind === 'key-done') {
                return (
                  <g key={p.id}>
                    <path
                      d={p.d}
                      fill="none"
                      stroke="rgba(16, 185, 129, 0.72)"
                      strokeWidth={2}
                      strokeLinecap="round"
                    />
                    <circle cx={p.startX} cy={p.startY} r={2.5} fill="#10B981" />
                    <circle cx={p.endX} cy={p.endY} r={2.5} fill="#10B981" />
                  </g>
                );
              }

              // key-future
              return (
                <g key={p.id}>
                  <path
                    d={p.d}
                    fill="none"
                    stroke="rgba(148, 163, 184, 0.32)"
                    strokeWidth={1.35}
                    strokeDasharray="4 3"
                    strokeLinecap="round"
                  />
                  <circle cx={p.startX} cy={p.startY} r={2} fill="rgba(148, 163, 184, 0.5)" />
                  <circle cx={p.endX} cy={p.endY} r={2} fill="rgba(148, 163, 184, 0.5)" />
                </g>
              );
            })}
          </svg>
        )}

        {/* ==================== 1. TOP ZONE：法谈原句 (词连线到句 · 跨多场开示均衡抽样) ==================== */}
        <section aria-label="关联法谈原句" className="relative z-20 space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 px-0.5 flex-wrap">
            <span>
              跨场开示原句例证 · 包含「
              <strong className="text-amber-300 font-thai font-bold">{activeWord?.thai}</strong>
              」（覆盖 {activeWord?.lessonCount || 0} 场精校开示 · 点击句卡听声或练打整句）
            </span>
            <div className="flex items-center gap-2 shrink-0">
              {activeWord && activeWord.sentences.length > 3 && (
                <button
                  type="button"
                  onClick={() => setSentencePage((p) => p + 1)}
                  className="text-sky-300 hover:text-sky-200 font-medium flex items-center gap-1 cursor-pointer transition"
                  title="切换来自其他开示日期的原句"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>
                    换 3 句其他开示 ({(sentencePage % Math.ceil(activeWord.sentences.length / 3)) + 1}/
                    {Math.ceil(activeWord.sentences.length / 3)})
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {visibleSentences.map((sent) => {
              const isSelectedSentence = practicingSentence?.id === sent.id;
              return (
                <div
                  key={sent.id}
                  data-sentence-card={sent.id}
                  className={`rounded-xl border p-3 transition flex flex-col justify-between gap-2 ${
                    isSelectedSentence
                      ? 'bg-[#162235] border-sky-400/70 shadow-lg shadow-sky-950/40'
                      : 'bg-[#111722] border-white/[0.09] hover:border-sky-400/40'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[10px] text-slate-400 tabular-nums">
                      <span className="truncate">
                        {sent.lessonDate} · {sent.timeStart} · {sent.lessonTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSpeak(sent.thai, 0.92)}
                        className="text-sky-300 hover:text-white p-1 rounded hover:bg-white/10 transition cursor-pointer shrink-0"
                        title="朗读这句泰语原声"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p
                      onClick={() => onSpeak(sent.thai, 0.92)}
                      className="text-sm font-thai text-slate-100 leading-snug cursor-pointer hover:text-white line-clamp-2"
                      title={sent.thai}
                    >
                      {renderHighlightedSentence(sent.thai, activeWord?.thai || '')}
                    </p>

                    <p className="text-[11px] text-slate-400 leading-snug line-clamp-1">
                      {sent.chinese}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-white/[0.06] text-[10px]">
                    <span className="text-slate-500 font-mono truncate max-w-[60%]">
                      /{sent.romanization}/
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        isSelectedSentence
                          ? activeWord && selectWord(activeWord, false)
                          : selectSentenceForTyping(sent)
                      }
                      className={`font-semibold whitespace-nowrap shrink-0 cursor-pointer transition ${
                        isSelectedSentence
                          ? 'text-amber-300 hover:text-amber-200'
                          : 'text-sky-300 hover:text-sky-200'
                      }`}
                    >
                      {isSelectedSentence ? '返回单练法词' : '练打整句 →'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ==================== 2. MIDDLE ZONE：Top N 法谈高频固定法语 + 字符拆解枢纽 ==================== */}
        <section aria-label="隆波高频法语阵列" className="relative z-20 flex flex-col gap-3">
          {/* Top N 高频词选择矩阵 */}
          <div className="rounded-xl bg-[#0F1520] border border-white/[0.08] p-2.5">
            <div className="flex items-center justify-between mb-2 px-0.5 text-[11px] text-slate-400 flex-wrap gap-1">
              <span>
                {tierViewMode === 'band'
                  ? `第 ${getTierBandStart(tier) + 1}–${tier} 名本阶高频法语（共 ${tierWords.length} 词 · 均跨 3 场以上开示）`
                  : `累计 Top ${tier} 高频法语（#01–#${tier} 共 ${tierWords.length} 词）`}
              </span>
              <span className="tabular-nums hidden sm:inline text-slate-500">
                数字为精校总频次 · 点击任意法语切换跨场原句与键位连线
              </span>
            </div>

            <div
              className={`pr-1 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-1.5 ${
                tierWords.length > 20 ? 'max-h-[210px] overflow-y-auto' : ''
              }`}
            >
              {tierWords.map((word) => {
                const isActive = activeWord?.thai === word.thai && !practicingSentence;
                const isDone = completedWordsSet.has(word.thai);
                return (
                  <button
                    key={word.thai}
                    type="button"
                    onClick={() => selectWord(word, true)}
                    className={`group text-left px-2.5 py-1.5 rounded-lg border transition cursor-pointer flex items-center justify-between gap-1.5 min-w-0 ${
                      isActive
                        ? 'bg-amber-500/20 border-amber-400 text-white shadow-sm'
                        : isDone
                        ? 'bg-emerald-950/30 border-emerald-500/35 text-slate-200 hover:border-emerald-400/60'
                        : 'bg-[#141C2A] border-white/[0.07] text-slate-200 hover:bg-[#1A2436] hover:border-white/20'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span
                          className={`text-[10px] font-mono tabular-nums shrink-0 ${
                            isActive ? 'text-amber-300 font-bold' : 'text-slate-500'
                          }`}
                        >
                          {String(word.rank).padStart(2, '0')}
                        </span>
                        <span className="font-thai font-bold text-sm truncate text-white">
                          {word.thai}
                        </span>
                        {isDone && (
                          <Check className="w-3 h-3 text-emerald-400 shrink-0" aria-label="已完成" />
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate pl-4">
                        {word.shortChinese}
                      </div>
                    </div>

                    <span className="text-[10px] font-mono tabular-nums text-slate-500 shrink-0">
                      {word.frequency}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 固定法语字符拆解枢纽 (向上连句，向下精准连到每个泰语字母键位) */}
          <div
            data-active-word-hub="true"
            className="rounded-xl bg-[#131B29] border border-amber-500/35 px-3 sm:px-5 py-2.5 shadow-lg flex flex-col lg:flex-row items-center justify-between gap-3"
          >
            {/* 左：当前靶向法语信息 */}
            <div className="flex items-center gap-3 min-w-0 w-full lg:w-auto justify-between lg:justify-start">
              <div className="min-w-0">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-[11px] font-mono text-amber-400 font-bold tabular-nums">
                    {practicingSentence ? '原句精练' : `#${String(activeWord?.rank || 1).padStart(2, '0')}`}
                  </span>
                  <span className="font-thai font-black text-xl sm:text-2xl text-white tracking-wide truncate max-w-[260px]">
                    {practicingSentence ? practicingSentence.thai : activeWord?.thai}
                  </span>
                  {!practicingSentence && activeWord && (
                    <span className="text-xs text-slate-300 font-medium">
                      {activeWord.chinese}
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-slate-400 font-mono truncate">
                  {practicingSentence
                    ? practicingSentence.chinese
                    : `/${activeWord?.romanization}/ · 精校 ${activeWord?.frequency} 次 (跨 ${activeWord?.lessonCount} 场)${
                        activeWord?.officialTranscriptHits
                          ? ` · 官网20篇实录 ${activeWord.officialTranscriptHits} 次`
                          : ''
                      }`}
                </div>
              </div>
            </div>

            {/* 中：逐字符键位节点槽（直接发出向下的 SVG 键位连线；点已打红/绿格可回退到该位重打） */}
            <div className="flex items-center justify-center flex-wrap gap-1.5 sm:gap-2">
              {displayCharWindow.items.map((mapping) => {
                const idx = mapping.indexInText;
                const hasTypedHere = idx < inputChars.length;
                const typedChar = hasTypedHere ? inputChars[idx] : null;
                const isTypedOk = hasTypedHere && typedChar === mapping.char;
                const isTypo = hasTypedHere && typedChar !== mapping.char;
                const isPending = idx === currentPendingIndex && !isCompleted && !hasTypo;

                return (
                  <button
                    key={`${idx}_${mapping.char}`}
                    type="button"
                    onClick={() => hasTypedHere && handleTrimToIndex(idx)}
                    data-word-char-idx={idx}
                    data-word-char-qwerty={mapping.qwerty}
                    data-word-char-shift={mapping.requiresShift ? '1' : '0'}
                    className={`flex flex-col items-center justify-center min-w-[40px] sm:min-w-[46px] px-1.5 py-1 rounded-lg border transition ${
                      hasTypedHere ? 'cursor-pointer' : 'cursor-default'
                    } ${
                      isTypedOk
                        ? 'bg-emerald-500/20 border-emerald-400/70 text-emerald-200 hover:bg-emerald-500/30'
                        : isTypo
                        ? 'bg-rose-500/20 border-rose-400 text-rose-200 hover:bg-rose-500/30 ring-1 ring-rose-400/50'
                        : isPending
                        ? 'bg-amber-500/25 border-amber-400 text-amber-100 ring-2 ring-amber-400/70 shadow-md shadow-amber-500/20'
                        : 'bg-[#0B1018] border-white/15 text-slate-300'
                    }`}
                    title={
                      isTypo
                        ? `第 ${idx + 1} 格应为「${mapping.char}」，实打「${typedChar}」（点击退回此处重打）`
                        : `${mapping.nameThai} (${mapping.nameZh}) · 键位 ${mapping.requiresShift ? 'Shift+' : ''}${mapping.qwerty}`
                    }
                  >
                    <span className="font-thai text-lg sm:text-xl font-bold leading-none">
                      {mapping.char === ' ' ? '␣' : mapping.char}
                    </span>
                    <span
                      className={`mt-0.5 text-[9px] font-mono tabular-nums leading-none ${
                        isTypo
                          ? 'text-rose-300 font-bold'
                          : isPending
                          ? 'text-amber-300 font-bold'
                          : isTypedOk
                          ? 'text-emerald-300'
                          : 'text-slate-400'
                      }`}
                    >
                      {isTypo
                        ? `误:${typedChar === ' ' ? '␣' : typedChar}`
                        : mapping.requiresShift
                        ? `⇧${mapping.qwerty}`
                        : mapping.qwerty}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 右：朗读、重来、上下词导航 */}
            <div className="flex items-center gap-1.5 shrink-0">
              {practicingSentence && activeWord && (
                <button
                  type="button"
                  onClick={() => selectWord(activeWord, false)}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-medium cursor-pointer"
                >
                  回词练习
                </button>
              )}
              <button
                type="button"
                onClick={() => onSpeak(activePracticeText, 0.95)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-medium flex items-center gap-1 cursor-pointer"
                title="朗读当前目标"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>听音</span>
              </button>
              <button
                type="button"
                onClick={handleResetTyping}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                title="重打当前词"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleStepWord(-1)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                title="上一个高频词"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleStepWord(1)}
                className="px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1 cursor-pointer"
                title="下一个高频词"
              >
                <span>下一词</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* ==================== 3. BOTTOM ZONE：泰语 Kedmanee 打字键位键盘 ==================== */}
        <section aria-label="泰语打字键位区" className="relative z-20 space-y-1.5">
          {/* 紧凑击键引导条（全端可见已键入与误触提示） */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
            <div className="flex items-center gap-2 flex-wrap">
              {isCompleted ? (
                <span className="text-emerald-300 font-semibold flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>
                    完成「{activePracticeText}」· 按{' '}
                    <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-white/15 font-mono text-[10px]">
                      Enter
                    </kbd>{' '}
                    进入下一词
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStepWord(1)}
                    className="ml-1 inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 underline cursor-pointer"
                  >
                    <span>立即下一词</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </span>
              ) : hasTypo ? (
                <div className="flex items-center gap-2 flex-wrap text-rose-300 font-semibold">
                  <span>
                    第 {firstErrorIndex + 1} 格错按「
                    <strong className="font-thai text-rose-200">{inputChars[firstErrorIndex]}</strong>
                    」（应为「
                    <strong className="font-thai text-amber-300">{targetChars[firstErrorIndex]}</strong>
                    」）
                  </span>
                  <button
                    type="button"
                    onClick={handleBackspace}
                    className="px-2 py-0.5 rounded bg-rose-500 hover:bg-rose-400 text-white text-[11px] font-bold cursor-pointer touch-manipulation"
                  >
                    点此 ⌫ 删除修改
                  </button>
                </div>
              ) : nextMapping ? (
                <span className="text-slate-300 flex items-center gap-2">
                  <span>下一击键:</span>
                  <strong className="font-thai text-base text-amber-300">
                    {nextMapping.char === ' ' ? '空格' : nextMapping.char}
                  </strong>
                  <span className="font-mono text-amber-200 font-bold">
                    [{nextMapping.requiresShift ? `Shift + ${nextMapping.qwerty}` : nextMapping.qwerty}]
                  </span>
                  <span className="text-slate-400 hidden sm:inline">
                    {nextMapping.nameThai} · {nextMapping.nameZh}
                  </span>
                </span>
              ) : null}
            </div>

            <div className="flex items-center gap-2.5 text-[11px] text-slate-400 flex-wrap">
              {inputChars.length > 0 && (
                <span className="font-mono flex items-center gap-1">
                  <span>已键入:</span>
                  <span className="font-thai font-bold tracking-wide">
                    {inputChars.map((ch, idx) => (
                      <span
                        key={idx}
                        className={ch === targetChars[idx] ? 'text-emerald-300' : 'text-rose-400 underline'}
                      >
                        {ch}
                      </span>
                    ))}
                  </span>
                </span>
              )}
              {lastVocalizedInfo && (
                <span className="hidden lg:inline font-mono">
                  刚键入：<strong className="font-thai text-slate-200">{lastVocalizedInfo.char}</strong>{' '}
                  ({lastVocalizedInfo.nameThai})
                </span>
              )}
              <span className="font-mono tabular-nums">
                进度 {Math.min(inputChars.length, targetChars.length)}/{targetChars.length}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-slate-500">
                <CornerDownLeft className="w-3 h-3" />
                支持物理键盘直接盲打
              </span>
            </div>
          </div>

          <ThaiKedmaneeKeyboard
            highlightChar={isCompleted || hasTypo ? null : nextTargetChar}
            hasTypo={hasTypo}
            wordTargetChars={wordTargetChars}
            onKeyPress={handleKeyPress}
            isShifted={isShifted || nextCharRequiresShift}
            onToggleShift={() => setIsShifted((s) => !s)}
            onBackspace={handleBackspace}
            onSpace={handleSpace}
            onEnter={handleEnter}
            enablePhysicalKeyboard={true}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((v) => !v)}
            lastVocalizedInfo={lastVocalizedInfo}
            compact={true}
            hideHeaderStatus={true}
          />
        </section>
      </div>
    </div>
  );
};
