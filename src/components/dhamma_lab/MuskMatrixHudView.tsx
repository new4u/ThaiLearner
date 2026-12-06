import React, { useMemo, useState } from 'react';
import { DecomposedCorpus, DhammaSemanticDomain } from '../../types';
import { DOMAIN_META } from '../../utils/dhammaTranscriptDecomposer';
import { Volume2, ExternalLink } from 'lucide-react';

interface MuskMatrixHudViewProps {
  corpus: DecomposedCorpus;
  onSpeak: (text: string, rate?: number) => void;
}

export const MuskMatrixHudView: React.FC<MuskMatrixHudViewProps> = ({ corpus, onSpeak }) => {
  const [domainFilter, setDomainFilter] = useState<DhammaSemanticDomain | 'all'>('all');
  const [selectedWordThai, setSelectedWordThai] = useState<string | null>(null);
  const [selectedPatternId, setSelectedPatternId] = useState<string>(
    () => corpus.patterns[0]?.id || 'pat_if_then'
  );

  const visibleWords = useMemo(() => {
    const list =
      domainFilter === 'all'
        ? corpus.words
        : corpus.words.filter((w) => w.domain === domainFilter);
    return list.slice(0, 24);
  }, [corpus.words, domainFilter]);

  const maxWordCount = useMemo(
    () => Math.max(...visibleWords.map((w) => w.count), 1),
    [visibleWords]
  );

  const activePattern = useMemo(
    () => corpus.patterns.find((p) => p.id === selectedPatternId) || corpus.patterns[0],
    [corpus.patterns, selectedPatternId]
  );

  const slotColorClass = (role: 'logic' | 'sensory' | 'dhamma' | 'phrase') => {
    switch (role) {
      case 'logic':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40';
      case 'sensory':
        return 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40';
      case 'dhamma':
        return 'bg-purple-500/15 text-purple-300 border-purple-500/40';
      default:
        return 'bg-slate-800/80 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="w-full h-full min-h-[560px] bg-[#05070B] text-slate-100 flex flex-col overflow-hidden">
      {/* 顶部第一性原理遥测 KPI 条 */}
      <div className="border-b border-[#1E293B] bg-[#080B12] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-mono tabular-nums">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-wider mr-1.5">CORPUS</span>
            <span className="text-sm font-bold text-white">{corpus.articleCount}</span>
            <span className="text-[11px] text-slate-400 ml-1">篇</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-wider mr-1.5">SENTENCES</span>
            <span className="text-sm font-bold text-cyan-400">{corpus.sentenceCount.toLocaleString()}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-wider mr-1.5">TOKENS</span>
            <span className="text-sm font-bold text-slate-200">{corpus.totalTokens.toLocaleString()}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-wider mr-1.5">LOGIC RATIO</span>
            <span className="text-sm font-bold text-emerald-400">{corpus.logicRatioPercent}%</span>
          </div>
        </div>

        {/* 精简语义域矩阵过滤 */}
        <div className="flex items-center gap-1 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => {
              setDomainFilter('all');
              setSelectedWordThai(null);
            }}
            className={`px-2.5 py-1 border cursor-pointer transition ${
              domainFilter === 'all'
                ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-bold'
                : 'bg-[#0B0F17] text-slate-400 border-[#1E293B] hover:text-white'
            }`}
          >
            ALL
          </button>
          {(Object.keys(DOMAIN_META) as DhammaSemanticDomain[]).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => {
                setDomainFilter(d);
                setSelectedWordThai(null);
              }}
              className={`px-2.5 py-1 border cursor-pointer transition ${
                domainFilter === d
                  ? 'bg-white text-slate-950 border-white font-bold'
                  : 'bg-[#0B0F17] text-slate-400 border-[#1E293B] hover:text-white'
              }`}
            >
              {DOMAIN_META[d].shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* 主三栏工程矩阵 */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
        {/* 左栏：词频 × 语义域矩阵 */}
        <section className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#1E293B] flex flex-col overflow-hidden">
          <div className="px-3 py-2 border-b border-[#1E293B] bg-[#080B12] flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>01 // WORD FREQUENCY MATRIX</span>
            <span className="tabular-nums">{visibleWords.length} ITEMS</span>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-[#1E293B]/60">
            {visibleWords.map((w) => {
              const pct = Math.max(6, Math.round((w.count / maxWordCount) * 100));
              const isSelected = selectedWordThai === w.thai;
              const dom = DOMAIN_META[w.domain];
              return (
                <div
                  key={w.id}
                  onClick={() => setSelectedWordThai(isSelected ? null : w.thai)}
                  className={`px-3 py-2 flex items-center gap-2.5 cursor-pointer transition ${
                    isSelected ? 'bg-cyan-500/12' : 'hover:bg-[#0B101A]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSpeak(w.thai, 0.9);
                    }}
                    className="p-1 text-slate-500 hover:text-cyan-400 cursor-pointer shrink-0"
                    title="发音"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                  <div className="w-24 shrink-0">
                    <div className="text-xs font-bold text-white truncate">{w.thai}</div>
                    <div className="text-[10px] font-mono text-slate-500 truncate">/{w.ipa}/</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="text-slate-300 truncate">{w.chinese}</span>
                      <span className="font-mono text-slate-400 tabular-nums ml-2">{w.count}</span>
                    </div>
                    <div className="h-1 bg-[#111827] w-full overflow-hidden">
                      <div
                        className="h-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: dom.colorHex }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 中栏：句型解构编译器 (Sentence Pattern Compiler) */}
        <section className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#1E293B] flex flex-col overflow-hidden">
          <div className="px-3 py-2 border-b border-[#1E293B] bg-[#080B12] flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>02 // SENTENCE PATTERN COMPILER</span>
            <span className="text-emerald-400">SLOT TOKENIZER</span>
          </div>

          {/* 5 大句型切换选项卡 */}
          <div className="p-2 border-b border-[#1E293B] flex flex-wrap gap-1 bg-[#06090F]">
            {corpus.patterns.map((p) => {
              const active = p.id === activePattern?.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPatternId(p.id)}
                  className={`px-2.5 py-1.5 border text-left cursor-pointer transition ${
                    active
                      ? 'bg-emerald-500/15 border-emerald-400 text-emerald-200'
                      : 'bg-[#0A0E17] border-[#1E293B] text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="text-[11px] font-bold">{p.name}</div>
                  <div className="text-[10px] font-mono text-slate-500 tabular-nums">{p.count} 句</div>
                </button>
              );
            })}
          </div>

          {activePattern && (
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {/* 句型公式头 */}
              <div className="p-3 border border-[#1E293B] bg-[#090D16] space-y-1">
                <div className="text-xs font-mono text-emerald-300">{activePattern.formula}</div>
                <div className="text-xs text-slate-300">{activePattern.chineseSummary}</div>
                <div className="pt-1 flex flex-wrap gap-2 text-[10px] font-mono">
                  <span className="text-emerald-300">■ 逻辑连接</span>
                  <span className="text-cyan-300">■ 感官/觉知</span>
                  <span className="text-purple-300">■ 五蕴法义</span>
                </div>
              </div>

              {/* 若选定了特定单词，优先提示 */}
              {selectedWordThai && (
                <div className="px-2.5 py-1.5 border border-cyan-500/40 bg-cyan-500/10 text-[11px] font-mono text-cyan-300 flex items-center justify-between">
                  <span>FILTER WORD: {selectedWordThai}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedWordThai(null)}
                    className="underline cursor-pointer"
                  >
                    CLEAR
                  </button>
                </div>
              )}

              {/* 实时词槽拆解示例句 */}
              <div className="space-y-2.5">
                {activePattern.matches.map((m) => {
                  const dimmed = selectedWordThai && !m.thai.includes(selectedWordThai);
                  return (
                    <div
                      key={m.sentenceId}
                      className={`p-3 border border-[#1E293B] bg-[#080B12] space-y-2 transition ${
                        dimmed ? 'opacity-35' : ''
                      }`}
                    >
                      <div className="flex flex-wrap gap-1">
                        {m.slots.map((slot, idx) => (
                          <button
                            key={`${m.sentenceId}_${idx}`}
                            type="button"
                            onClick={() => onSpeak(slot.text, 0.9)}
                            className={`px-1.5 py-0.5 border text-xs cursor-pointer transition hover:brightness-125 ${slotColorClass(
                              slot.role
                            )}`}
                          >
                            {slot.text}
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1 border-t border-[#1E293B]/70">
                        <span className="truncate">{m.articleTitle}</span>
                        <button
                          type="button"
                          onClick={() => onSpeak(m.thai, 0.9)}
                          className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer shrink-0 ml-2"
                        >
                          <Volume2 className="w-3 h-3" />
                          <span>SPEAK FULL</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* 右栏：典故比喻 & 官网 20 篇原始语料索引 */}
        <section className="lg:col-span-3 flex flex-col overflow-hidden">
          <div className="px-3 py-2 border-b border-[#1E293B] bg-[#080B12] text-[11px] font-mono text-slate-400">
            03 // PARABLES & 20-DOC INDEX
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-[#1E293B]">
            <div className="p-3 space-y-2">
              <div className="text-[10px] font-mono text-purple-400 uppercase tracking-wider">
                CORE PARABLES ({corpus.parables.length})
              </div>
              {corpus.parables.map((par) => (
                <div key={par.id} className="p-2.5 border border-[#1E293B] bg-[#080B12] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSpeak(par.keyword, 0.9)}
                      className="text-xs font-bold text-purple-300 hover:text-purple-200 cursor-pointer flex items-center gap-1"
                    >
                      <span>{par.title}</span>
                      <Volume2 className="w-3 h-3" />
                    </button>
                    <span className="text-[10px] font-mono text-slate-500 tabular-nums">{par.count}×</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">{par.meaning}</p>
                </div>
              ))}
            </div>

            <div className="p-3 space-y-1.5">
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                DHAMMA.COM SNAPSHOT ({corpus.articles.length})
              </div>
              {corpus.articles.map((art) => (
                <a
                  key={art.id}
                  href={art.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block p-2 border border-[#1E293B]/80 hover:border-cyan-500/50 bg-[#080B12] transition group"
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-slate-500">
                    <span>{art.date}</span>
                    <span className="flex items-center gap-1 group-hover:text-cyan-400">
                      <span>{art.sentences.length}句</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </span>
                  </div>
                  <div className="text-xs text-slate-200 truncate mt-0.5">{art.title}</div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
