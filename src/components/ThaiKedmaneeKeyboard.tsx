import React, { useEffect, useState } from 'react';
import { thaiAudio } from '../utils/thaiAudioSynthesizer';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

export interface KedmaneeKey {
  unshifted: string;
  shifted: string;
  qwerty: string;
}

export const THAI_KEDMANEE_LAYOUT: KedmaneeKey[][] = [
  [
    { unshifted: '_', shifted: '%', qwerty: '`' },
    { unshifted: 'ๅ', shifted: '+', qwerty: '1' },
    { unshifted: '/', shifted: '๑', qwerty: '2' },
    { unshifted: '-', shifted: '๒', qwerty: '3' },
    { unshifted: 'ภ', shifted: '๓', qwerty: '4' },
    { unshifted: 'ถ', shifted: '๔', qwerty: '5' },
    { unshifted: 'ุ', shifted: 'ู', qwerty: '6' },
    { unshifted: 'ึ', shifted: '฿', qwerty: '7' },
    { unshifted: 'ค', shifted: '๕', qwerty: '8' },
    { unshifted: 'ต', shifted: '๖', qwerty: '9' },
    { unshifted: 'จ', shifted: '๗', qwerty: '0' },
    { unshifted: 'ข', shifted: '๘', qwerty: '-' },
    { unshifted: 'ช', shifted: '๙', qwerty: '=' },
  ],
  [
    { unshifted: 'ๆ', shifted: '๐', qwerty: 'Q' },
    { unshifted: 'ไ', shifted: '"', qwerty: 'W' },
    { unshifted: 'ำ', shifted: 'ฎ', qwerty: 'E' },
    { unshifted: 'พ', shifted: 'ฑ', qwerty: 'R' },
    { unshifted: 'ะ', shifted: 'ธ', qwerty: 'T' },
    { unshifted: 'ั', shifted: 'ํ', qwerty: 'Y' },
    { unshifted: 'ี', shifted: '๊', qwerty: 'U' },
    { unshifted: 'ร', shifted: 'ณ', qwerty: 'I' },
    { unshifted: 'น', shifted: 'ฯ', qwerty: 'O' },
    { unshifted: 'ย', shifted: 'ญ', qwerty: 'P' },
    { unshifted: 'บ', shifted: 'ฐ', qwerty: '[' },
    { unshifted: 'ล', shifted: ',', qwerty: ']' },
  ],
  [
    { unshifted: 'ฟ', shifted: 'ฤ', qwerty: 'A' },
    { unshifted: 'ห', shifted: 'ฆ', qwerty: 'S' },
    { unshifted: 'ก', shifted: 'ฏ', qwerty: 'D' },
    { unshifted: 'ด', shifted: 'โ', qwerty: 'F' },
    { unshifted: 'เ', shifted: 'ฌ', qwerty: 'G' },
    { unshifted: '้', shifted: '็', qwerty: 'H' },
    { unshifted: '่', shifted: '๋', qwerty: 'J' },
    { unshifted: 'า', shifted: 'ษ', qwerty: 'K' },
    { unshifted: 'ส', shifted: 'ศ', qwerty: 'L' },
    { unshifted: 'ว', shifted: 'ซ', qwerty: ';' },
    { unshifted: 'ง', shifted: '.', qwerty: "'" },
  ],
  [
    { unshifted: 'ผ', shifted: ')', qwerty: 'Z' },
    { unshifted: 'ป', shifted: '(', qwerty: 'X' },
    { unshifted: 'อ', shifted: 'ฉ', qwerty: 'C' },
    { unshifted: 'แ', shifted: 'ฮ', qwerty: 'V' },
    { unshifted: 'ิ', shifted: 'ฺ', qwerty: 'B' },
    { unshifted: 'ื', shifted: '์', qwerty: 'N' },
    { unshifted: 'ท', shifted: '?', qwerty: 'M' },
    { unshifted: 'ม', shifted: 'ฒ', qwerty: ',' },
    { unshifted: 'ใ', shifted: 'ฬ', qwerty: '.' },
    { unshifted: 'ฝ', shifted: 'ฦ', qwerty: '/' },
  ]
];

interface ThaiKedmaneeKeyboardProps {
  highlightChar?: string | null;
  wordTargetChars?: string[];
  hasTypo?: boolean;
  onKeyPress?: (char: string) => void;
  isShifted?: boolean;
  onToggleShift?: () => void;
  onBackspace?: () => void;
  onSpace?: () => void;
  onEnter?: () => void;
  enablePhysicalKeyboard?: boolean;
  soundEnabled?: boolean;
  onToggleSound?: () => void;
  lastVocalizedInfo?: { char: string; nameThai: string; nameZh: string } | null;
  compact?: boolean;
  hideHeaderStatus?: boolean;
}

export const ThaiKedmaneeKeyboard: React.FC<ThaiKedmaneeKeyboardProps> = ({
  highlightChar,
  wordTargetChars = [],
  hasTypo = false,
  onKeyPress,
  isShifted = false,
  onToggleShift,
  onBackspace,
  onSpace,
  onEnter,
  enablePhysicalKeyboard = true,
  soundEnabled = true,
  onToggleSound,
  lastVocalizedInfo,
  compact = false,
  hideHeaderStatus = false,
}) => {
  // 当前按下的键帽（提供即时高亮反馈）
  const [activePressedChar, setActivePressedChar] = useState<string | null>(null);

  // 检查目标字符是否在 Shift 上层
  const isTargetNeedsShift = React.useMemo(() => {
    if (!highlightChar) return false;
    for (const row of THAI_KEDMANEE_LAYOUT) {
      for (const k of row) {
        if (k.shifted === highlightChar) return true;
      }
    }
    return false;
  }, [highlightChar]);

  // 触发击键核心动作：声学播报 + 回调 (避免重复播放音效)
  const triggerKeyAction = (char: string) => {
    setActivePressedChar(char);
    setTimeout(() => setActivePressedChar(null), 180);

    // 若有上层业务回调 (如 ThaiKeyboardPractice)，交由业务逻辑统一调度字符发音与通关判读
    if (onKeyPress) {
      onKeyPress(char);
    } else {
      // 独立键盘组件使用时的发声回退
      if (soundEnabled) {
        thaiAudio.speakKeyChar(char);
      } else {
        thaiAudio.playKeyTick();
      }
    }
  };

  // 物理键盘联动监听 (当未在 input/textarea 聚焦时拦截)
  useEffect(() => {
    if (!enablePhysicalKeyboard) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // 若当前焦点在普通文本框中，不拦截物理按键
      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea') {
        return;
      }

      if (e.key === 'Backspace') {
        e.preventDefault();
        thaiAudio.playKeyTick();
        onBackspace?.();
        return;
      }

      if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        onSpace?.();
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        onEnter?.();
        return;
      }

      if (e.key === 'Shift') {
        onToggleShift?.();
        return;
      }

      // 1. 如果用户键盘输出的就是泰文字符
      if (/[\u0E00-\u0E7F]/.test(e.key)) {
        e.preventDefault();
        triggerKeyAction(e.key);
        return;
      }

      // 2. 如果用户使用普通英文物理键盘，映射 QWERTY 键位
      const pressedKeyUpper = e.key.toUpperCase();
      const isShift = e.shiftKey || isShifted;

      for (const row of THAI_KEDMANEE_LAYOUT) {
        for (const k of row) {
          const matchQwerty = k.qwerty.toUpperCase() === pressedKeyUpper || k.qwerty === e.key;
          if (matchQwerty) {
            e.preventDefault();
            const charToEmit = isShift ? k.shifted : k.unshifted;
            triggerKeyAction(charToEmit);
            return;
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enablePhysicalKeyboard, isShifted, soundEnabled, onKeyPress, onBackspace, onSpace, onEnter, onToggleShift]);

  // 判断是否为声调符号键位
  const isToneKey = (char: string) => ['่', '้', '๊', '๋'].includes(char);
  // 判断是否为元音键位
  const isVowelKey = (char: string) => ['ะ', 'ั', 'า', 'ำ', 'ิ', 'ี', 'ึ', 'ื', 'ุ', 'ู', 'เ', 'แ', 'โ', 'ใ', 'ไ'].includes(char);

  const wordTargetCharSet = React.useMemo(() => new Set(wordTargetChars), [wordTargetChars]);

  return (
    <div
      className={`bg-slate-900/95 border border-slate-800 select-none relative overflow-hidden ${
        compact ? 'rounded-2xl p-1.5 sm:p-3 shadow-xl' : 'rounded-3xl p-2 sm:p-5 shadow-2xl'
      }`}
    >
      {/* Keyboard Header & Vocal Status Bar */}
      {!hideHeaderStatus && (
        <>
          <div className="flex items-center justify-between mb-3 px-1.5 flex-wrap gap-2 text-xs">
            {/* Left: Talking Mode Badge */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 font-bold">
                <span>发声键盘 (Talking Kedmanee)</span>
              </div>

              <span className="text-slate-400 font-mono text-[11px] hidden sm:inline">
                敲击按键即读字母全名 · 空格朗读整词
              </span>
            </div>

            {/* Right: Sound Toggle & Target Guide */}
            <div className="flex items-center gap-2">
              {onToggleSound && (
                <button
                  type="button"
                  onClick={onToggleSound}
                  className={`px-2.5 py-1 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition border cursor-pointer touch-manipulation ${
                    soundEnabled
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/30'
                      : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
                  }`}
                  title="切换击键即时真人语音发声"
                >
                  {soundEnabled ? (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>按键真人发声中</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                      <span>按键静音模式</span>
                    </>
                  )}
                </button>
              )}

              {hasTypo ? (
                <button
                  type="button"
                  onClick={() => {
                    thaiAudio.playKeyTick();
                    onBackspace?.();
                  }}
                  className="bg-rose-500/25 hover:bg-rose-500/35 text-rose-200 border border-rose-400 px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer touch-manipulation"
                >
                  <span>输错请点 ⌫ 删除修改</span>
                </button>
              ) : (
                highlightChar && (
                  <div className="bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-1 rounded-xl text-xs flex items-center gap-1.5 shadow-sm">
                    <span className="text-slate-300 text-[11px]">目标按键:</span>
                    <strong className="text-base font-extrabold font-thai text-amber-400">{highlightChar}</strong>
                    {isTargetNeedsShift && (
                      <span className="text-[10px] text-cyan-300 font-black ml-1 bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-500/40">
                        (按 ⇧ Shift)
                      </span>
                    )}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Real-time Keystroke Voice Status */}
          {lastVocalizedInfo && (
            <div className="mb-2 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-amber-500/30 flex items-center justify-between text-xs animate-fadeIn">
              <div className="flex items-center gap-2">
                <span className="text-amber-400 font-bold font-mono">击键已播报：</span>
                <span className="text-base font-bold font-thai text-white">{lastVocalizedInfo.char}</span>
                <span className="text-amber-300 font-thai font-semibold">【{lastVocalizedInfo.nameThai}】</span>
                <span className="text-slate-400 text-[11px]">({lastVocalizedInfo.nameZh})</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-mono hidden sm:flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                官方全名语音已激活
              </span>
            </div>
          )}
        </>
      )}

      {/* Kedmanee Rows (自适应收缩 min-w-0 杜绝手机端两侧裁切) */}
      <div className={`flex flex-col ${compact ? 'gap-1 sm:gap-1.5' : 'gap-1.5 sm:gap-2'}`}>
        {THAI_KEDMANEE_LAYOUT.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center gap-[2px] sm:gap-1.5 w-full min-w-0">
            {/* Left Shift on Row 4 */}
            {rowIndex === 3 && (
              <button
                type="button"
                data-kedmanee-shift="LEFT_SHIFT"
                onClick={() => {
                  thaiAudio.playKeyTick();
                  onToggleShift?.();
                }}
                className={`px-1.5 sm:px-3 py-1 rounded-lg text-[10px] sm:text-[11px] font-bold tracking-wider transition-all border cursor-pointer shrink-0 touch-manipulation flex items-center justify-center ${
                  isShifted
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/30'
                    : isTargetNeedsShift
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 font-extrabold ring-1 ring-cyan-400/60'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
                title="切换 Shift (上层字符)"
              >
                <span className="sm:hidden">⇧</span>
                <span className="hidden sm:inline">⇧ SHIFT</span>
              </button>
            )}

            {row.map((key, keyIndex) => {
              const isTargetUnshifted = !hasTypo && highlightChar === key.unshifted;
              const isTargetShifted = !hasTypo && highlightChar === key.shifted;
              const isHighlighted = isTargetUnshifted || isTargetShifted;
              const isWordUnshifted = wordTargetCharSet.has(key.unshifted);
              const isWordShifted = wordTargetCharSet.has(key.shifted);
              const isInActiveWord = !isHighlighted && (isWordUnshifted || isWordShifted);
              const activeChar = isShifted ? key.shifted : key.unshifted;
              const isCurrentlyPressed = activePressedChar === activeChar;

              // 样式微调：调符与元音特别着色辨识
              const isTone = isToneKey(activeChar);
              const isVowel = isVowelKey(activeChar);

              return (
                <button
                  key={keyIndex}
                  type="button"
                  data-kedmanee-key={key.qwerty.toUpperCase()}
                  onClick={() => triggerKeyAction(activeChar)}
                  className={`relative flex flex-col items-center justify-center ${
                    compact ? 'h-10 sm:h-11 max-w-[52px]' : 'h-11 sm:h-13 max-w-[50px]'
                  } flex-1 min-w-0 rounded-md sm:rounded-lg border transition-all text-xs sm:text-sm font-medium cursor-pointer touch-manipulation ${
                    isCurrentlyPressed
                      ? 'bg-amber-400 text-slate-950 font-black scale-95 shadow-inner border-amber-200 z-20'
                      : isHighlighted
                      ? 'bg-amber-500 text-slate-950 font-black border-amber-200 ring-2 ring-amber-300/80 shadow-lg shadow-amber-500/35 z-10'
                      : isInActiveWord
                      ? 'bg-sky-500/20 hover:bg-sky-500/30 text-sky-100 border-sky-400/70 ring-1 ring-sky-400/40'
                      : isTone
                      ? 'bg-rose-950/40 hover:bg-rose-900/60 text-rose-200 border-rose-800/60'
                      : isVowel
                      ? 'bg-amber-950/30 hover:bg-amber-900/40 text-amber-100 border-amber-800/40'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700 active:scale-95'
                  }`}
                  title={`${activeChar} (${key.qwerty})`}
                >
                  {/* Shifted Char (Top Left) */}
                  <span
                    className={`absolute top-0.5 left-0.5 sm:left-1 text-[8px] sm:text-[10px] leading-none font-thai ${
                      isTargetShifted
                        ? 'text-slate-950 font-black'
                        : isWordShifted
                        ? 'text-sky-300 font-bold'
                        : isShifted
                        ? 'text-amber-400 font-bold'
                        : 'text-slate-400'
                    }`}
                  >
                    {key.shifted}
                  </span>

                  {/* English QWERTY key reference (Top Right) */}
                  <span
                    className={`absolute top-0.5 right-0.5 sm:right-1 text-[7px] sm:text-[9px] font-mono leading-none ${
                      isHighlighted || isCurrentlyPressed
                        ? 'text-slate-900 font-bold'
                        : isInActiveWord
                        ? 'text-sky-300 font-semibold'
                        : 'text-slate-500'
                    }`}
                  >
                    {key.qwerty}
                  </span>

                  {/* Unshifted Main Char */}
                  <span
                    className={`mt-2 ${compact ? 'text-[13px] sm:text-base' : 'text-sm sm:text-lg'} font-thai leading-none ${
                      isHighlighted || isCurrentlyPressed
                        ? 'text-slate-950 font-black'
                        : isWordUnshifted
                        ? 'text-white font-bold'
                        : !isShifted
                        ? 'text-slate-100 font-bold'
                        : 'text-slate-400'
                    }`}
                  >
                    {key.unshifted}
                  </span>
                </button>
              );
            })}

            {/* Backspace on Row 1 (不裁切，始终可见；若当前存在输错高亮提醒) */}
            {rowIndex === 0 && (
              <button
                type="button"
                onClick={() => {
                  thaiAudio.playKeyTick();
                  onBackspace?.();
                }}
                className={`px-1.5 sm:px-3 shrink-0 rounded-md sm:rounded-lg text-xs font-bold border transition-all flex items-center justify-center cursor-pointer active:scale-95 touch-manipulation ${
                  hasTypo
                    ? 'bg-rose-500 text-white border-rose-300 ring-2 ring-rose-400/80 shadow-lg shadow-rose-500/35'
                    : 'bg-slate-800 hover:bg-rose-900/60 text-slate-200 hover:text-rose-200 border-slate-700'
                }`}
                title="删除退格 (Backspace)"
                aria-label="删除上一个字符"
              >
                ⌫
              </button>
            )}

            {/* Right Shift on Row 4 */}
            {rowIndex === 3 && (
              <button
                type="button"
                data-kedmanee-shift="RIGHT_SHIFT"
                onClick={() => {
                  thaiAudio.playKeyTick();
                  onToggleShift?.();
                }}
                className={`px-1.5 sm:px-3 py-1 rounded-lg text-[10px] sm:text-[11px] font-bold tracking-wider transition-all border cursor-pointer shrink-0 touch-manipulation flex items-center justify-center ${
                  isShifted
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/30'
                    : isTargetNeedsShift
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 font-extrabold ring-1 ring-cyan-400/60'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
                title="切换 Shift (上层字符)"
              >
                <span className="sm:hidden">⇧</span>
                <span className="hidden sm:inline">⇧ SHIFT</span>
              </button>
            )}
          </div>
        ))}

        {/* Space Bar + 拇指区大号删除键 (手机端无需伸手到右上角即可随时删除改字) */}
        <div className="flex justify-center items-center gap-2 sm:gap-3 mt-1">
          <button
            type="button"
            data-kedmanee-key="SPACE"
            onClick={() => {
              onSpace?.();
            }}
            className={`flex-1 max-w-sm ${
              compact ? 'py-2 sm:py-1.5' : 'py-2.5'
            } px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold tracking-wider transition-all active:scale-98 cursor-pointer touch-manipulation flex items-center justify-center gap-2 shadow-md`}
            title="朗读泰文词 (按物理空格键或回车亦可触发)"
          >
            <Volume2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="truncate">SPACE (朗读当前法语)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              thaiAudio.playKeyTick();
              onBackspace?.();
            }}
            className={`${
              compact ? 'py-2 sm:py-1.5' : 'py-2.5'
            } px-3.5 sm:px-5 rounded-lg border text-xs font-bold transition-all active:scale-95 cursor-pointer touch-manipulation flex items-center justify-center gap-1.5 shadow-md shrink-0 ${
              hasTypo
                ? 'bg-rose-500 hover:bg-rose-400 text-white border-rose-300 ring-2 ring-rose-400/80 shadow-rose-500/30'
                : 'bg-slate-800 hover:bg-rose-950/70 text-slate-200 hover:text-rose-200 border-slate-700'
            }`}
            title="删除退格上一个字符 (Backspace)"
          >
            <span className="text-sm leading-none">⌫</span>
            <span>删除</span>
          </button>
        </div>
      </div>
    </div>
  );
};
