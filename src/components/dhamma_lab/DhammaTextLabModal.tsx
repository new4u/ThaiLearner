import React, { useEffect } from 'react';
import { DhammaLabSolution } from '../../types';
import { CorpusKeyboardTopologyView } from './CorpusKeyboardTopologyView';
import { Keyboard, X } from 'lucide-react';

interface DhammaTextLabModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSpeak: (text: string, rate?: number) => void;
  onPracticeCompleted?: (targetWord: string) => void;
  initialSolution?: DhammaLabSolution;
}

export const DhammaTextLabModal: React.FC<DhammaTextLabModalProps> = ({
  isOpen,
  onClose,
  onSpeak,
  onPracticeCompleted,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[75] bg-slate-950/92 backdrop-blur-md flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="隆波高频法语 · 键位词句连线打字实验室"
    >
      <header className="shrink-0 bg-[#0B0F17] border-b border-white/10 px-3 sm:px-5 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Keyboard className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="text-xs sm:text-sm font-bold text-white tracking-tight truncate">
            隆波高频法语 · 键位词句连线打字实验室
          </span>
          <span className="hidden md:inline text-[11px] text-slate-400 font-mono">
            现有精校课件语料库 · 键位 ──▶ 高频词 ──▶ 法谈原句
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="关闭实验室"
          className="w-8 h-8 rounded-lg bg-white/[0.08] hover:bg-rose-500/80 border border-white/10 text-white flex items-center justify-center transition cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </header>

      <main className="flex-1 min-h-0 overflow-hidden">
        <CorpusKeyboardTopologyView
          onSpeak={onSpeak}
          onPracticeCompleted={onPracticeCompleted}
        />
      </main>
    </div>
  );
};
