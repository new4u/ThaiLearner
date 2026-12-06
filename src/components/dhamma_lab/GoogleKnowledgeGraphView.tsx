import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import {
  DecomposedCorpus,
  DecomposedWordNode,
  DhammaSemanticDomain,
  ParableNode,
  SemanticClusterNode,
  SentencePatternNode,
} from '../../types';
import { DOMAIN_META } from '../../utils/dhammaTranscriptDecomposer';
import { Search, Volume2, RotateCcw, X, ExternalLink } from 'lucide-react';

interface GoogleKnowledgeGraphViewProps {
  corpus: DecomposedCorpus;
  onSpeak: (text: string, rate?: number) => void;
}

type GraphNodeKind = 'domain' | 'word' | 'cluster' | 'pattern' | 'parable';

interface GraphNodeDatum extends d3.SimulationNodeDatum {
  id: string;
  kind: GraphNodeKind;
  label: string;
  subLabel: string;
  color: string;
  radius: number;
  tierY: number;
  searchBlob: string;
  ipa?: string;
  sampleSentenceIds: string[];
  rawWord?: DecomposedWordNode;
  rawCluster?: SemanticClusterNode;
  rawPattern?: SentencePatternNode;
  rawParable?: ParableNode;
  domainKey?: DhammaSemanticDomain;
}

interface GraphLinkDatum extends d3.SimulationLinkDatum<GraphNodeDatum> {
  source: string | GraphNodeDatum;
  target: string | GraphNodeDatum;
}

export const GoogleKnowledgeGraphView: React.FC<GoogleKnowledgeGraphViewProps> = ({
  corpus,
  onSpeak,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const zoomBehaviorRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<DhammaSemanticDomain | 'all'>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string>(() =>
    corpus.words[0] ? corpus.words[0].id : 'dom_awareness_mind'
  );

  // 构建精炼的知识图谱节点与连线（由 React 计算纯数据，D3 useEffect 深拷贝运行力导向）
  const graphModel = useMemo(() => {
    const nodes: GraphNodeDatum[] = [];
    const links: GraphLinkDatum[] = [];
    const nodeIds = new Set<string>();

    // 1. 5 大核心法义/感官域 Hub
    (Object.keys(DOMAIN_META) as DhammaSemanticDomain[]).forEach((domainKey) => {
      const meta = DOMAIN_META[domainKey];
      const id = `dom_${domainKey}`;
      nodeIds.add(id);
      nodes.push({
        id,
        kind: 'domain',
        label: meta.shortLabel,
        subLabel: meta.label,
        color: meta.colorHex,
        radius: 26,
        tierY: 0.14,
        searchBlob: `${meta.label} ${meta.shortLabel} ${meta.description}`.toLowerCase(),
        sampleSentenceIds: [],
        domainKey,
      });
    });

    // 2. 高频词汇节点（每域取前 6 个）
    const domainPicked = new Map<DhammaSemanticDomain, number>();
    const chosenWords: DecomposedWordNode[] = [];
    for (const w of corpus.words) {
      if (domainFilter !== 'all' && w.domain !== domainFilter) continue;
      const cur = domainPicked.get(w.domain) || 0;
      if (cur >= (domainFilter === 'all' ? 6 : 14)) continue;
      domainPicked.set(w.domain, cur + 1);
      chosenWords.push(w);
    }

    for (const w of chosenWords) {
      nodeIds.add(w.id);
      nodes.push({
        id: w.id,
        kind: 'word',
        label: w.thai,
        subLabel: w.chinese,
        color: DOMAIN_META[w.domain].colorHex,
        radius: Math.min(20, Math.max(12, 10 + Math.sqrt(w.count) * 0.25)),
        tierY: 0.42,
        searchBlob: `${w.thai} ${w.chinese} ${w.ipa} ${w.domainLabel}`.toLowerCase(),
        ipa: w.ipa,
        sampleSentenceIds: w.sampleSentenceIds,
        rawWord: w,
      });
      links.push({ source: `dom_${w.domain}`, target: w.id });
    }

    // 3. 语义词群节点
    for (const c of corpus.clusters.slice(0, 12)) {
      nodeIds.add(c.id);
      nodes.push({
        id: c.id,
        kind: 'cluster',
        label: c.thai,
        subLabel: c.chinese,
        color: '#F4B400',
        radius: 17,
        tierY: 0.68,
        searchBlob: `${c.thai} ${c.chinese} ${c.ipa}`.toLowerCase(),
        ipa: c.ipa,
        sampleSentenceIds: c.sampleSentenceIds,
        rawCluster: c,
      });
      for (const wid of c.wordIds) {
        if (nodeIds.has(wid)) {
          links.push({ source: wid, target: c.id });
        }
      }
    }

    // 4. 句型与典故节点（顶/底收敛层）
    for (const p of corpus.patterns.slice(0, 5)) {
      nodeIds.add(p.id);
      nodes.push({
        id: p.id,
        kind: 'pattern',
        label: p.name,
        subLabel: p.formula,
        color: '#0F9D58',
        radius: 18,
        tierY: 0.88,
        searchBlob: `${p.name} ${p.formula} ${p.chineseSummary}`.toLowerCase(),
        sampleSentenceIds: p.matches.map((m) => m.sentenceId),
        rawPattern: p,
      });
      for (const wid of p.wordIds) {
        if (nodeIds.has(wid)) links.push({ source: wid, target: p.id });
      }
    }

    for (const par of corpus.parables.slice(0, 4)) {
      nodeIds.add(par.id);
      nodes.push({
        id: par.id,
        kind: 'parable',
        label: par.keyword,
        subLabel: par.title,
        color: '#8E24AA',
        radius: 19,
        tierY: 0.88,
        searchBlob: `${par.keyword} ${par.title} ${par.meaning}`.toLowerCase(),
        ipa: par.ipa,
        sampleSentenceIds: par.sampleSentenceIds,
        rawParable: par,
      });
      const firstCluster = corpus.clusters[0];
      if (firstCluster && nodeIds.has(firstCluster.id)) {
        links.push({ source: firstCluster.id, target: par.id });
      }
    }

    return { nodes, links };
  }, [corpus, domainFilter]);

  const neighborMap = useMemo(() => {
    const map = new Map<string, Set<string>>();
    for (const n of graphModel.nodes) map.set(n.id, new Set([n.id]));
    for (const l of graphModel.links) {
      const s = String(l.source);
      const t = String(l.target);
      map.get(s)?.add(t);
      map.get(t)?.add(s);
    }
    return map;
  }, [graphModel]);

  const nodeMap = useMemo(() => new Map(graphModel.nodes.map((n) => [n.id, n])), [graphModel]);

  const matchedSearchIds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const matched = new Set<string>();
    for (const n of graphModel.nodes) {
      if (n.searchBlob.includes(q)) matched.add(n.id);
    }
    return matched;
  }, [graphModel, searchQuery]);

  // D3 力导向语义网渲染
  useEffect(() => {
    const svgEl = svgRef.current;
    const containerEl = containerRef.current;
    if (!svgEl || !containerEl) return;

    const width = Math.max(containerEl.clientWidth, 360);
    const height = Math.max(containerEl.clientHeight, 440);

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();
    svg.attr('viewBox', `0 0 ${width} ${height}`);

    // 深拷贝一份供 D3 mutate，防止污染 React useMemo 数据
    const simNodes: GraphNodeDatum[] = graphModel.nodes.map((n) => ({ ...n }));
    const simLinks: GraphLinkDatum[] = graphModel.links.map((l) => ({ ...l }));

    const zoomLayer = svg.append('g');

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.45, 2.6])
      .on('zoom', (event) => {
        zoomLayer.attr('transform', event.transform);
      });
    zoomBehaviorRef.current = zoom;
    svg.call(zoom);

    const linkSelection = zoomLayer
      .append('g')
      .attr('stroke', '#CBD5E1')
      .attr('stroke-opacity', 0.72)
      .selectAll<SVGLineElement, GraphLinkDatum>('line')
      .data(simLinks)
      .join('line')
      .attr('stroke-width', 1.3);

    const nodeSelection = zoomLayer
      .append('g')
      .selectAll<SVGGElement, GraphNodeDatum>('g')
      .data(simNodes)
      .join('g')
      .style('cursor', 'pointer')
      .on('click', (_event, d) => {
        setSelectedNodeId(d.id);
      });

    nodeSelection
      .append('circle')
      .attr('r', (d) => d.radius)
      .attr('fill', (d) => (d.kind === 'domain' ? d.color : '#FFFFFF'))
      .attr('stroke', (d) => d.color)
      .attr('stroke-width', (d) => (d.kind === 'domain' ? 0 : 2.5))
      .style('filter', 'drop-shadow(0px 2px 4px rgba(15, 23, 42, 0.08))');

    nodeSelection
      .append('text')
      .text((d) => d.label)
      .attr('text-anchor', 'middle')
      .attr('dy', (d) => (d.kind === 'domain' ? '0.35em' : d.radius + 13))
      .attr('font-size', (d) => (d.kind === 'domain' ? '13px' : '11.5px'))
      .attr('font-weight', (d) => (d.kind === 'domain' ? '700' : '600'))
      .attr('fill', (d) => (d.kind === 'domain' ? '#FFFFFF' : '#1E293B'))
      .style('pointer-events', 'none')
      .style('user-select', 'none');

    const simulation = d3
      .forceSimulation<GraphNodeDatum>(simNodes)
      .force(
        'link',
        d3
          .forceLink<GraphNodeDatum, GraphLinkDatum>(simLinks)
          .id((d) => d.id)
          .distance(72)
          .strength(0.55)
      )
      .force('charge', d3.forceManyBody().strength(-210))
      .force('x', d3.forceX(width / 2).strength(0.06))
      .force(
        'y',
        d3.forceY<GraphNodeDatum>((d) => d.tierY * height).strength(0.32)
      )
      .force(
        'collide',
        d3.forceCollide<GraphNodeDatum>((d) => d.radius + 18)
      )
      .on('tick', () => {
        linkSelection
          .attr('x1', (d) => (d.source as GraphNodeDatum).x || 0)
          .attr('y1', (d) => (d.source as GraphNodeDatum).y || 0)
          .attr('x2', (d) => (d.target as GraphNodeDatum).x || 0)
          .attr('y2', (d) => (d.target as GraphNodeDatum).y || 0);

        nodeSelection.attr('transform', (d) => `translate(${d.x || 0},${d.y || 0})`);
      });

    const drag = d3
      .drag<SVGGElement, GraphNodeDatum>()
      .on('start', (event, d) => {
        if (!event.active) simulation.alphaTarget(0.25).restart();
        d.fx = d.x;
        d.fy = d.y;
      })
      .on('drag', (event, d) => {
        d.fx = event.x;
        d.fy = event.y;
      })
      .on('end', (event, d) => {
        if (!event.active) simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
      });

    nodeSelection.call(drag);

    return () => {
      simulation.stop();
    };
  }, [graphModel]);

  // 高亮当前选中节点及其 1 跳邻接关系（或搜索命中集）
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const svg = d3.select(svgEl);
    const activeNeighbors = neighborMap.get(selectedNodeId);

    svg
      .selectAll<SVGGElement, GraphNodeDatum>('g > g > g')
      .transition()
      .duration(180)
      .style('opacity', (d) => {
        if (matchedSearchIds) return matchedSearchIds.has(d.id) ? 1 : 0.16;
        if (!activeNeighbors) return 1;
        return activeNeighbors.has(d.id) ? 1 : 0.25;
      });

    svg
      .selectAll<SVGCircleElement, GraphNodeDatum>('circle')
      .attr('stroke-width', (d) => (d.id === selectedNodeId ? 4 : d.kind === 'domain' ? 0 : 2));

    svg
      .selectAll<SVGLineElement, GraphLinkDatum>('line')
      .transition()
      .duration(180)
      .attr('stroke', (l) => {
        const s = typeof l.source === 'string' ? l.source : l.source.id;
        const t = typeof l.target === 'string' ? l.target : l.target.id;
        return s === selectedNodeId || t === selectedNodeId ? '#1A73E8' : '#CBD5E1';
      })
      .attr('stroke-opacity', (l) => {
        const s = typeof l.source === 'string' ? l.source : l.source.id;
        const t = typeof l.target === 'string' ? l.target : l.target.id;
        if (matchedSearchIds) return matchedSearchIds.has(s) && matchedSearchIds.has(t) ? 0.85 : 0.1;
        return s === selectedNodeId || t === selectedNodeId ? 0.9 : 0.25;
      });
  }, [selectedNodeId, neighborMap, matchedSearchIds]);

  const activeNode = nodeMap.get(selectedNodeId) || graphModel.nodes[0];
  const connectedNodes = useMemo(() => {
    if (!activeNode) return [];
    const ids = neighborMap.get(activeNode.id) || new Set();
    return [...ids]
      .filter((id) => id !== activeNode.id)
      .map((id) => nodeMap.get(id))
      .filter(Boolean) as GraphNodeDatum[];
  }, [activeNode, neighborMap, nodeMap]);

  const handleResetZoom = () => {
    if (svgRef.current && zoomBehaviorRef.current) {
      d3.select(svgRef.current).transition().duration(300).call(zoomBehaviorRef.current.transform, d3.zoomIdentity);
    }
  };

  return (
    <div className="w-full h-full min-h-[560px] bg-[#F8FAFC] text-slate-900 flex flex-col lg:flex-row overflow-hidden">
      {/* 左侧图谱画布区 */}
      <div className="relative flex-1 min-h-[380px] flex flex-col">
        {/* Google 顶部搜索与域过滤条 */}
        <div className="z-10 px-4 py-3 bg-white/90 backdrop-blur-md border-b border-slate-200 flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜泰语词 / 汉语词义 / 句型（如 รู้ / 觉知 / ถ้า）"
              className="w-full pl-9 pr-8 py-2 rounded-full bg-slate-100 hover:bg-slate-200/70 focus:bg-white border border-transparent focus:border-[#1A73E8] text-xs text-slate-900 outline-none transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDomainFilter('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition border ${
                domainFilter === 'all'
                  ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              全部语义域
            </button>
            {(Object.keys(DOMAIN_META) as DhammaSemanticDomain[]).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setDomainFilter(d);
                  setSelectedNodeId(`dom_${d}`);
                }}
                className={`px-2.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition border flex items-center gap-1.5 ${
                  domainFilter === d
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: DOMAIN_META[d].colorHex }}
                />
                <span>{DOMAIN_META[d].shortLabel}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={handleResetZoom}
              className="p-2 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 cursor-pointer"
              title="重置缩放"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* SVG 力导向语义网络 */}
        <div ref={containerRef} className="relative flex-1 bg-[#F8FAFC]">
          <svg ref={svgRef} className="w-full h-full block" />
          {/* 左下图例 */}
          <div className="pointer-events-none absolute bottom-3 left-4 px-3 py-1.5 rounded-full bg-white/90 border border-slate-200 shadow-xs text-[11px] text-slate-600 flex items-center gap-3">
            <span>大圆：领域</span>
            <span>中圆：词 / 词群</span>
            <span>绿/紫：句型 / 典故</span>
          </div>
        </div>
      </div>

      {/* 右侧 Google Knowledge Panel 卡片 */}
      <aside className="w-full lg:w-[370px] shrink-0 bg-white border-t lg:border-t-0 lg:border-l border-slate-200 p-4 sm:p-5 flex flex-col gap-4 overflow-y-auto">
        {activeNode && (
          <>
            <div className="p-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white"
                  style={{ backgroundColor: activeNode.color }}
                >
                  {activeNode.kind === 'domain'
                    ? '核心语义域'
                    : activeNode.kind === 'word'
                    ? '高频词汇'
                    : activeNode.kind === 'cluster'
                    ? '语义词群'
                    : activeNode.kind === 'pattern'
                    ? '常用句型'
                    : '法谈典故'}
                </span>
                {activeNode.rawWord && (
                  <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                    {activeNode.rawWord.count} 次 · {activeNode.rawWord.articleCount} 篇
                  </span>
                )}
              </div>

              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{activeNode.label}</h3>
                  {activeNode.ipa && (
                    <div className="text-xs font-mono text-[#1A73E8] mt-0.5">/{activeNode.ipa}/</div>
                  )}
                </div>
                {activeNode.kind !== 'pattern' && (
                  <button
                    type="button"
                    onClick={() => onSpeak(activeNode.label, 0.9)}
                    className="w-9 h-9 rounded-full bg-[#1A73E8]/10 hover:bg-[#1A73E8]/20 text-[#1A73E8] flex items-center justify-center cursor-pointer transition shrink-0"
                    title="朗读"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{activeNode.subLabel}</p>
              {activeNode.rawParable && (
                <p className="text-xs text-slate-600">{activeNode.rawParable.meaning}</p>
              )}
              {activeNode.rawPattern && (
                <p className="text-xs text-slate-600">{activeNode.rawPattern.chineseSummary}</p>
              )}
            </div>

            {/* 1 跳关联节点 */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-500">直接语义关联（点击跳转）</div>
              <div className="flex flex-wrap gap-1.5">
                {connectedNodes.slice(0, 14).map((cn) => (
                  <button
                    key={cn.id}
                    type="button"
                    onClick={() => setSelectedNodeId(cn.id)}
                    className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-[#E8F0FE] text-slate-800 hover:text-[#1A73E8] text-xs font-medium transition cursor-pointer flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cn.color }} />
                    <span>{cn.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 来源原句 */}
            <div className="space-y-2 flex-1">
              <div className="text-xs font-semibold text-slate-500">官网实录原句（点击朗读）</div>
              {activeNode.sampleSentenceIds.slice(0, 3).map((sid) => {
                const s = corpus.sentencesById[sid];
                if (!s) return null;
                const art = corpus.articles.find((a) => a.id === s.articleId);
                return (
                  <div
                    key={sid}
                    className="p-3 rounded-xl border border-slate-200 hover:border-[#1A73E8]/50 bg-white space-y-1.5 transition"
                  >
                    <button
                      type="button"
                      onClick={() => onSpeak(s.thai, 0.9)}
                      className="w-full text-left text-xs text-slate-800 leading-relaxed hover:text-[#1A73E8] cursor-pointer"
                    >
                      {s.thai}
                    </button>
                    <div className="flex items-center justify-between text-[10px] text-slate-500">
                      <span className="truncate">{s.articleTitle}</span>
                      {art?.url && (
                        <a
                          href={art.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-0.5 text-[#1A73E8] hover:underline shrink-0 ml-2"
                        >
                          <span>原文</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
              {activeNode.sampleSentenceIds.length === 0 && (
                <div className="text-xs text-slate-400 py-4 text-center">
                  点击关联词节点查看真实开示原句
                </div>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
};
