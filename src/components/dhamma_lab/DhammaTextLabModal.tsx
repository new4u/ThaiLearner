import React, { useEffect, useState } from 'react';
import { DecomposedCorpus, DhammaLabSolution } from '../../types';
import { SOLIDIFIED_DHAMMA_TRANSCRIPTS } from '../../data/solidifiedDhammaTranscripts';
import { AppleSpatialPyramidView } from './AppleSpatialPyramidView';
import { GoogleKnowledgeGraphView } from './GoogleKnowledgeGraphView';
import { MuskMatrixHudView } from './MuskMatrixHudView';
import { X, RefreshCw, Sparkles, Network, Terminal } from 'lucide-react';

interface DhammaTextLabModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSpeak: (text: string, rate?: number) => void;
  initialSolution?: DhammaLabSolution;
}

export const DhammaTextLabModal: React.FC<DhammaTextLabModalProps> = ({
  isOpen,
  onClose,
  onSpeak,
  initialSolution = 'apple',
}) => {
  const [solution, setSolution] = useState<DhammaLabSolution>(initialSolution);
  const [corpus, setCorpus] = useState<DecomposedCorpus>(() => SOLIDIFIED_DHAMMA_TRANSCRIPTS);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && initialSolution) {
      setSolution(initialSolution);
    }
  }, [isOpen, initialSolution]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSyncLive = async () => {
    setIsSyncing(true);
    setSyncMessage(null);
    try {
      const res = await fetch('/api/dhamma-transcripts?limit=20&refresh=1');
      const ct = (res.headers.get('content-type') || '').toLowerCase();
      if (!res.ok || !ct.includes('application/json')) {
        setSyncMessage('已使用内置 20 篇快照');
        return;
      }
      const data: DecomposedCorpus = await res.json();
      if (data && Array.isArray(data.articles) && data.articles.length > 0) {
        setCorpus(data);
        setSyncMessage(`已实时同步 ${data.articleCount} 篇 (${data.sentenceCount} 句)`);
      }
    } catch {
      setSyncMessage('当前沿用内置 20 篇快照');
    } finally {
      setIsSyncing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[75] bg-slate-950/90 backdrop-blur-md flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="dhamma.com 法谈文本解构实验室"
    >
      {/* 顶栏：3 套完全不同方案切换 + 实时抓取触发 + 关闭 */}
      <header className="shrink-0 bg-[#0B0F17] border-b border-white/10 px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <span className="text-xs sm:text-sm font-bold text-white tracking-tight">
            法谈文本解构实验室
          </span>
          <span className="hidden md:inline text-[11px] text-slate-400 font-mono">
            dhamma.com · {corpus.articleCount}篇 / {corpus.sentenceCount}句
          </span>
        </div>

        {/* 3 大设计/技术方案直切 */}
        <div className="flex items-center bg-white/[0.06] p-1 rounded-xl border border-white/10 gap-1">
          <button
            type="button"
            onClick={() => setSolution('apple')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
              solution === 'apple'
                ? 'bg-white text-slate-950 shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Apple 空间金字塔</span>
          </button>
          <button
            type="button"
            onClick={() => setSolution('google')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
              solution === 'google'
                ? 'bg-[#1A73E8] text-white shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>Google 语义网</span>
          </button>
          <button
            type="button"
            onClick={() => setSolution('musk')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
              solution === 'musk'
                ? 'bg-cyan-500 text-slate-950 shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Musk 极简矩阵</span>
          </button>
        </div>

        {/* 右侧：官网同步 + 关闭 */}
        <div className="flex items-center gap-2">
          {syncMessage && (
            <span className="hidden sm:inline text-[11px] text-emerald-300">{syncMessage}</span>
          )}
          <button
            type="button"
            onClick={handleSyncLive}
            disabled={isSyncing}
            className="px-2.5 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 text-xs font-medium text-slate-200 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            title="从 dhamma.com 官网实时抓取最新 20 篇"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">官网同步</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭实验室"
            className="w-8 h-8 rounded-lg bg-white/[0.08] hover:bg-rose-500/80 border border-white/10 text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 主体：按需只挂载当前选中的可视化方案（确保 WebGL/D3 资源干净切换释放） */}
      <main className="flex-1 min-h-0 overflow-hidden">
        {solution === 'apple' && (
          <AppleSpatialPyramidView corpus={corpus} onSpeak={onSpeak} />
        )}
        {solution === 'google' && (
          <GoogleKnowledgeGraphView corpus={corpus} onSpeak={onSpeak} />
        )}
        {solution === 'musk' && (
          <MuskMatrixHudView corpus={corpus} onSpeak={onSpeak} />
        )}
      </main>
    </div>
  );
};
