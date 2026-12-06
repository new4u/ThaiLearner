import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  DecomposedCorpus,
  DecomposedWordNode,
  DhammaSemanticDomain,
  ParableNode,
  SemanticClusterNode,
  SentencePatternNode,
} from '../../types';
import { DOMAIN_META } from '../../utils/dhammaTranscriptDecomposer';
import { Volume2, RotateCcw, Layers } from 'lucide-react';

interface AppleSpatialPyramidViewProps {
  corpus: DecomposedCorpus;
  onSpeak: (text: string, rate?: number) => void;
}

type PyramidTier = 1 | 2 | 3 | 4;

interface TierMeta {
  tier: PyramidTier;
  title: string;
  subtitle: string;
  yCenter: number;
  topRadius: number;
  bottomRadius: number;
  height: number;
  color: string;
}

const PYRAMID_TIERS: TierMeta[] = [
  {
    tier: 1,
    title: '01 · 字词根基',
    subtitle: '感官 · 五蕴 · 逻辑词',
    yCenter: -1.65,
    topRadius: 2.35,
    bottomRadius: 3.05,
    height: 0.92,
    color: '#38BDF8',
  },
  {
    tier: 2,
    title: '02 · 语义词群',
    subtitle: '高频搭配 · 官网法义标签',
    yCenter: -0.55,
    topRadius: 1.65,
    bottomRadius: 2.32,
    height: 0.9,
    color: '#F59E0B',
  },
  {
    tier: 3,
    title: '03 · 常用句型',
    subtitle: '条件推导 · 口语叮嘱',
    yCenter: 0.53,
    topRadius: 0.98,
    bottomRadius: 1.62,
    height: 0.88,
    color: '#10B981',
  },
  {
    tier: 4,
    title: '04 · 篇章典故',
    subtitle: '漏缸 · 局外人 · 阶梯',
    yCenter: 1.58,
    topRadius: 0.16,
    bottomRadius: 0.94,
    height: 0.88,
    color: '#A855F7',
  },
];

type SelectedItem =
  | { kind: 'word'; item: DecomposedWordNode }
  | { kind: 'cluster'; item: SemanticClusterNode }
  | { kind: 'pattern'; item: SentencePatternNode }
  | { kind: 'parable'; item: ParableNode };

interface CrystalNodeData {
  id: string;
  tier: PyramidTier;
  domainColor: string;
  label: string;
  payload: SelectedItem;
  position: [number, number, number];
}

export const AppleSpatialPyramidView: React.FC<AppleSpatialPyramidViewProps> = ({
  corpus,
  onSpeak,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeTier, setActiveTier] = useState<PyramidTier>(1);
  const [domainFilter, setDomainFilter] = useState<DhammaSemanticDomain | 'all'>('all');
  const [selected, setSelected] = useState<SelectedItem>(() => ({
    kind: 'word',
    item: corpus.words[0],
  }));
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const [webglFallback, setWebglFallback] = useState(false);

  // 为 4 层金字塔准备精选空间节点（保持视觉通透与可点选精度）
  const crystalNodes = useMemo<CrystalNodeData[]>(() => {
    const out: CrystalNodeData[] = [];

    const tier1Words = (
      domainFilter === 'all'
        ? corpus.words
        : corpus.words.filter((w) => w.domain === domainFilter)
    ).slice(0, 14);

    tier1Words.forEach((w, idx) => {
      const angle = (idx / Math.max(tier1Words.length, 1)) * Math.PI * 2 + 0.35;
      const r = 2.82;
      out.push({
        id: w.id,
        tier: 1,
        domainColor: DOMAIN_META[w.domain].colorHex,
        label: `${w.thai} · ${w.chinese}`,
        payload: { kind: 'word', item: w },
        position: [Math.cos(angle) * r, -1.65 + ((idx % 2) * 0.14 - 0.07), Math.sin(angle) * r],
      });
    });

    const tier2Clusters = corpus.clusters.slice(0, 10);
    tier2Clusters.forEach((c, idx) => {
      const angle = (idx / Math.max(tier2Clusters.length, 1)) * Math.PI * 2 + 0.7;
      const r = 2.1;
      out.push({
        id: c.id,
        tier: 2,
        domainColor: c.source === 'tag' ? '#F59E0B' : '#38BDF8',
        label: `${c.thai} · ${c.chinese}`,
        payload: { kind: 'cluster', item: c },
        position: [Math.cos(angle) * r, -0.55 + ((idx % 2) * 0.12 - 0.06), Math.sin(angle) * r],
      });
    });

    const tier3Patterns = corpus.patterns.slice(0, 5);
    tier3Patterns.forEach((p, idx) => {
      const angle = (idx / Math.max(tier3Patterns.length, 1)) * Math.PI * 2 + 0.2;
      const r = 1.44;
      out.push({
        id: p.id,
        tier: 3,
        domainColor: '#10B981',
        label: p.name,
        payload: { kind: 'pattern', item: p },
        position: [Math.cos(angle) * r, 0.53, Math.sin(angle) * r],
      });
    });

    const tier4Parables = corpus.parables.slice(0, 5);
    tier4Parables.forEach((par, idx) => {
      const angle = (idx / Math.max(tier4Parables.length, 1)) * Math.PI * 2 + 0.5;
      const r = 0.72;
      out.push({
        id: par.id,
        tier: 4,
        domainColor: '#A855F7',
        label: par.title,
        payload: { kind: 'parable', item: par },
        position: [Math.cos(angle) * r, 1.48 + (idx % 2) * 0.14, Math.sin(angle) * r],
      });
    });

    return out;
  }, [corpus, domainFilter]);

  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const requestRenderRef = useRef<() => void>(() => {});
  const selectedId =
    selected.kind === 'word'
      ? selected.item.id
      : selected.kind === 'cluster'
      ? selected.item.id
      : selected.kind === 'pattern'
      ? selected.item.id
      : selected.item.id;

  const selectedIdRef = useRef(selectedId);
  selectedIdRef.current = selectedId;
  const activeTierRef = useRef(activeTier);
  activeTierRef.current = activeTier;

  // WebGL 场景初始化与按需渲染 + 完整 dispose()
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 探测 WebGL 支持与软件渲染降级
    let gl: WebGLRenderingContext | WebGL2RenderingContext | null = null;
    try {
      const testCanvas = document.createElement('canvas');
      gl =
        (testCanvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
        (testCanvas.getContext('webgl') as WebGLRenderingContext | null);
    } catch {
      gl = null;
    }
    if (!gl) {
      setWebglFallback(true);
      return;
    }

    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = debugInfo ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '') : '';
    const isSoftwareGl = /SwiftShader|llvmpipe|Software Rasterizer|Microsoft Basic Render/i.test(rendererStr);

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 360);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFallback(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSoftwareGl ? 1 : 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(5.4, 2.5, 6.2);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 4.2;
    controls.maxDistance = 11.5;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.minPolarAngle = Math.PI * 0.14;
    controls.target.set(0, -0.1, 0);
    controlsRef.current = controls;

    // 微妙空间光影
    const keyLight = new THREE.DirectionalLight('#ffffff', 1.4);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#60A5FA', 0.9);
    rimLight.position.set(-6, 3, -4);
    scene.add(rimLight);

    // 底部极细空间圆环参考面
    const ringGeo = new THREE.RingGeometry(3.35, 3.38, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#475569',
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    const baseRing = new THREE.Mesh(ringGeo, ringMat);
    baseRing.rotation.x = -Math.PI / 2;
    baseRing.position.y = -2.16;
    scene.add(baseRing);

    const disposableGeos: THREE.BufferGeometry[] = [ringGeo];
    const disposableMats: THREE.Material[] = [ringMat];

    // 4 层磨砂玻璃棱台金字塔
    const tierMeshes: Array<{ tier: PyramidTier; mesh: THREE.Mesh; wire: THREE.LineSegments; baseColor: string }> = [];
    for (const t of PYRAMID_TIERS) {
      const geo = new THREE.CylinderGeometry(t.topRadius, t.bottomRadius, t.height, 4, 1);
      geo.rotateY(Math.PI / 4);
      disposableGeos.push(geo);

      const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(t.color),
        transparent: true,
        opacity: t.tier === activeTierRef.current ? 0.34 : 0.17,
        roughness: 0.22,
        metalness: 0.08,
        transmission: isSoftwareGl ? 0 : 0.35,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
        side: THREE.DoubleSide,
      });
      disposableMats.push(mat);

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = t.yCenter;
      mesh.userData = { tier: t.tier };
      scene.add(mesh);

      const edges = new THREE.EdgesGeometry(geo);
      disposableGeos.push(edges);
      const lineMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(t.color),
        transparent: true,
        opacity: t.tier === activeTierRef.current ? 0.88 : 0.38,
      });
      disposableMats.push(lineMat);
      const wire = new THREE.LineSegments(edges, lineMat);
      wire.position.y = t.yCenter;
      scene.add(wire);

      tierMeshes.push({ tier: t.tier, mesh, wire, baseColor: t.color });
    }

    // 空间概念晶石节点
    const crystalGeo = new THREE.OctahedronGeometry(0.145, 0);
    disposableGeos.push(crystalGeo);

    const crystalMeshList: THREE.Mesh[] = [];
    const nodeById = new Map<string, CrystalNodeData>();

    crystalNodes.forEach((node) => {
      nodeById.set(node.id, node);
      const isSelected = node.id === selectedIdRef.current;
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(node.domainColor),
        emissive: new THREE.Color(node.domainColor),
        emissiveIntensity: isSelected ? 1.1 : 0.35,
        roughness: 0.18,
        metalness: 0.45,
      });
      disposableMats.push(mat);

      const m = new THREE.Mesh(crystalGeo, mat);
      m.position.set(node.position[0], node.position[1], node.position[2]);
      m.scale.setScalar(isSelected ? 1.45 : node.tier === activeTierRef.current ? 1.08 : 0.84);
      m.userData = { crystalId: node.id, tier: node.tier, label: node.label };
      scene.add(m);
      crystalMeshList.push(m);
    });

    // 更新层级与选中态视觉权重
    const syncHighlightVisuals = () => {
      for (const tm of tierMeshes) {
        const isCurrent = tm.tier === activeTierRef.current;
        const mMat = tm.mesh.material as THREE.MeshPhysicalMaterial;
        const wMat = tm.wire.material as THREE.LineBasicMaterial;
        mMat.opacity = isCurrent ? 0.34 : 0.16;
        wMat.opacity = isCurrent ? 0.92 : 0.35;
      }
      for (const cm of crystalMeshList) {
        const cid = cm.userData.crystalId as string;
        const tier = cm.userData.tier as PyramidTier;
        const isSel = cid === selectedIdRef.current;
        const mat = cm.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = isSel ? 1.35 : tier === activeTierRef.current ? 0.5 : 0.22;
        cm.scale.setScalar(isSel ? 1.55 : tier === activeTierRef.current ? 1.12 : 0.82);
      }
    };

    // 按需渲染调度（OrbitControls damping 惯性期内持续帧，静止后自动停帧）
    let rafId = 0;
    let needsRender = true;
    let dampingFrames = 0;

    const renderLoop = () => {
      rafId = 0;
      const updated = controls.update();
      syncHighlightVisuals();
      renderer.render(scene, camera);
      if (updated || dampingFrames > 0) {
        if (dampingFrames > 0) dampingFrames -= 1;
        rafId = window.requestAnimationFrame(renderLoop);
      } else {
        needsRender = false;
      }
    };

    const requestRender = (extraFrames = 12) => {
      dampingFrames = Math.max(dampingFrames, extraFrames);
      if (!needsRender && !rafId) {
        needsRender = true;
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };
    requestRenderRef.current = () => requestRender(18);

    const handleControlChange = () => requestRender(18);
    controls.addEventListener('change', handleControlChange);

    // Raycaster 交互拾取（区分拖拽旋转 vs 点击选择）
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const updatePointer = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerMove = (ev: PointerEvent) => {
      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(crystalMeshList, false);
      if (hits.length > 0) {
        const hitLabel = String(hits[0].object.userData.label || '');
        renderer.domElement.style.cursor = 'pointer';
        setHoveredLabel(hitLabel);
      } else {
        const tierHits = raycaster.intersectObjects(
          tierMeshes.map((t) => t.mesh),
          false
        );
        renderer.domElement.style.cursor = tierHits.length > 0 ? 'pointer' : 'grab';
        setHoveredLabel(null);
      }
    };

    const onPointerDown = (ev: PointerEvent) => {
      downX = ev.clientX;
      downY = ev.clientY;
    };

    const onPointerUp = (ev: PointerEvent) => {
      const dist = Math.hypot(ev.clientX - downX, ev.clientY - downY);
      if (dist > 6) return;
      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);

      const crystalHits = raycaster.intersectObjects(crystalMeshList, false);
      if (crystalHits.length > 0) {
        const cid = crystalHits[0].object.userData.crystalId as string;
        const found = nodeById.get(cid);
        if (found) {
          setActiveTier(found.tier);
          setSelected(found.payload);
          requestRender(18);
        }
        return;
      }

      const tierHits = raycaster.intersectObjects(
        tierMeshes.map((t) => t.mesh),
        false
      );
      if (tierHits.length > 0) {
        const hitTier = tierHits[0].object.userData.tier as PyramidTier;
        setActiveTier(hitTier);
        const firstInTier = crystalNodes.find((n) => n.tier === hitTier);
        if (firstInTier) setSelected(firstInTier.payload);
        requestRender(18);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
      setWebglFallback(true);
    };
    const onContextRestored = () => {
      setWebglFallback(false);
      requestRender(12);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 360);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender(6);
    });
    ro.observe(container);

    requestRender(14);

    return () => {
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      controls.removeEventListener('change', handleControlChange);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      envRT.dispose();
      renderer.dispose();
    };
  }, [crystalNodes]);

  // React 状态改变时触发重绘
  useEffect(() => {
    requestRenderRef.current();
  }, [activeTier, selected]);

  const handleResetView = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(5.4, 2.5, 6.2);
      controlsRef.current.target.set(0, -0.1, 0);
      controlsRef.current.update();
      requestRenderRef.current();
    }
  };

  const tierNodes = useMemo(
    () => crystalNodes.filter((n) => n.tier === activeTier),
    [crystalNodes, activeTier]
  );

  // 提炼右侧详情卡片的简洁内容
  const inspector = useMemo(() => {
    if (selected.kind === 'word') {
      const w = selected.item;
      return {
        badge: DOMAIN_META[w.domain].label,
        badgeColor: DOMAIN_META[w.domain].colorHex,
        thai: w.thai,
        ipa: w.ipa,
        chinese: w.chinese,
        metric: `${w.count} 次 · ${w.articleCount} 篇`,
        sentenceIds: w.sampleSentenceIds.slice(0, 3),
        relatedClusters: corpus.clusters.filter((c) => w.clusterIds.includes(c.id)).slice(0, 4),
      };
    }
    if (selected.kind === 'cluster') {
      const c = selected.item;
      return {
        badge: c.source === 'tag' ? '官网标签' : '语义词群',
        badgeColor: '#F59E0B',
        thai: c.thai,
        ipa: c.ipa,
        chinese: c.chinese,
        metric: `${c.count} 处出现`,
        sentenceIds: c.sampleSentenceIds.slice(0, 3),
        relatedClusters: [],
      };
    }
    if (selected.kind === 'pattern') {
      const p = selected.item;
      return {
        badge: p.habitTag,
        badgeColor: '#10B981',
        thai: p.formula,
        ipa: p.name,
        chinese: p.chineseSummary,
        metric: `${p.count} 句匹配`,
        sentenceIds: p.matches.slice(0, 3).map((m) => m.sentenceId),
        relatedClusters: [],
      };
    }
    const par = selected.item;
    return {
      badge: '篇章典故',
      badgeColor: '#A855F7',
      thai: par.keyword,
      ipa: par.ipa,
      chinese: par.meaning,
      metric: `${par.count} 处提及`,
      sentenceIds: par.sampleSentenceIds.slice(0, 3),
      relatedClusters: [],
    };
  }, [selected, corpus]);

  return (
    <div className="relative w-full h-full min-h-[560px] bg-gradient-to-b from-[#090C12] via-[#0B1018] to-[#080A0F] text-white overflow-hidden flex flex-col md:flex-row">
      {/* 左侧/主视区：3D 空间金字塔 */}
      <div className="relative flex-1 min-h-[380px] md:min-h-full">
        {!webglFallback ? (
          <div ref={mountRef} className="w-full h-full" />
        ) : (
          /* WebGL 不可用时的 2D 分层金字塔平滑降级 */
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6">
            {[...PYRAMID_TIERS].reverse().map((t, idx) => (
              <button
                key={t.tier}
                type="button"
                onClick={() => {
                  setActiveTier(t.tier);
                  const first = crystalNodes.find((n) => n.tier === t.tier);
                  if (first) setSelected(first.payload);
                }}
                style={{ width: `${46 + idx * 14}%`, borderColor: `${t.color}66` }}
                className={`py-4 px-4 rounded-2xl border backdrop-blur-xl transition text-center cursor-pointer ${
                  activeTier === t.tier ? 'bg-white/15' : 'bg-white/5 hover:bg-white/10'
                }`}
              >
                <div className="text-xs font-semibold" style={{ color: t.color }}>
                  {t.title}
                </div>
                <div className="text-[11px] text-slate-300 mt-0.5">{t.subtitle}</div>
              </button>
            ))}
          </div>
        )}

        {/* VisionOS 左上角悬浮层控胶囊 */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 max-w-[260px]">
          <div className="backdrop-blur-2xl bg-white/[0.06] border border-white/[0.12] rounded-2xl p-2 space-y-1 shadow-2xl">
            <div className="px-2 py-1 text-[10px] font-medium tracking-wider uppercase text-slate-400 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Layers className="w-3 h-3 text-sky-400" />
                <span>空间层级</span>
              </span>
              <button
                type="button"
                onClick={handleResetView}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-300 transition cursor-pointer"
                title="重置视角"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
            {[...PYRAMID_TIERS].reverse().map((t) => {
              const active = activeTier === t.tier;
              return (
                <button
                  key={t.tier}
                  type="button"
                  onClick={() => {
                    setActiveTier(t.tier);
                    const first = crystalNodes.find((n) => n.tier === t.tier);
                    if (first) setSelected(first.payload);
                  }}
                  className={`w-full px-2.5 py-1.5 rounded-xl text-left transition flex items-center justify-between gap-2 cursor-pointer ${
                    active ? 'bg-white/15 text-white' : 'text-slate-300 hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="text-xs font-medium truncate">{t.title}</span>
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: t.color }}
                  />
                </button>
              );
            })}
          </div>

          {/* 5 域过滤微粒 */}
          {activeTier === 1 && (
            <div className="backdrop-blur-2xl bg-white/[0.06] border border-white/[0.12] rounded-2xl p-1.5 flex flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setDomainFilter('all')}
                className={`px-2 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition ${
                  domainFilter === 'all' ? 'bg-white text-slate-950' : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                全域
              </button>
              {(Object.keys(DOMAIN_META) as DhammaSemanticDomain[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDomainFilter(d)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition flex items-center gap-1 ${
                    domainFilter === d ? 'bg-white text-slate-950' : 'text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: DOMAIN_META[d].colorHex }}
                  />
                  <span>{DOMAIN_META[d].shortLabel}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 悬停晶石浮标 */}
        {hoveredLabel && (
          <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 rounded-full backdrop-blur-xl bg-black/60 border border-white/15 text-xs font-medium text-white shadow-lg">
            {hoveredLabel}
          </div>
        )}

        {/* 左下角极简交互提示 */}
        <div className="pointer-events-none absolute bottom-3 left-4 z-10 text-[11px] text-slate-400/80">
          拖拽旋转 · 滚轮缩放 · 点击棱台或晶石定位概念
        </div>
      </div>

      {/* 右侧 VisionOS 磨砂检查器卡片 */}
      <aside className="w-full md:w-[370px] shrink-0 border-t md:border-t-0 md:border-l border-white/10 backdrop-blur-2xl bg-white/[0.04] p-4 sm:p-5 flex flex-col gap-4 overflow-y-auto">
        {/* 当前层晶石快选条 */}
        <div className="space-y-1.5">
          <div className="text-[11px] text-slate-400 font-medium">
            {PYRAMID_TIERS.find((t) => t.tier === activeTier)?.title} · 节点
          </div>
          <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
            {tierNodes.map((n) => {
              const isSel = n.id === selectedId;
              const chipText =
                n.payload.kind === 'word'
                  ? n.payload.item.thai
                  : n.payload.kind === 'cluster'
                  ? n.payload.item.thai
                  : n.payload.kind === 'pattern'
                  ? n.payload.item.name
                  : n.payload.item.keyword;
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setSelected(n.payload)}
                  className={`px-2.5 py-1 rounded-full text-xs transition cursor-pointer border ${
                    isSel
                      ? 'bg-white text-slate-950 border-white font-semibold'
                      : 'bg-white/[0.06] text-slate-200 border-white/10 hover:bg-white/12'
                  }`}
                >
                  {chipText}
                </button>
              );
            })}
          </div>
        </div>

        {/* 核心详情卡 */}
        <div className="rounded-3xl bg-white/[0.06] border border-white/[0.12] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span
              className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
              style={{ backgroundColor: `${inspector.badgeColor}24`, color: inspector.badgeColor }}
            >
              {inspector.badge}
            </span>
            <span className="text-[11px] font-mono text-slate-400 tabular-nums">
              {inspector.metric}
            </span>
          </div>

          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xl font-bold tracking-tight text-white break-words">
                {inspector.thai}
              </div>
              <div className="text-xs font-mono text-sky-300/90 mt-0.5">
                /{inspector.ipa}/
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSpeak(inspector.thai, 0.9)}
              className="shrink-0 w-9 h-9 rounded-full bg-white/12 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition cursor-pointer"
              title="朗读泰语"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          <div className="text-sm text-slate-200 leading-relaxed">{inspector.chinese}</div>

          {inspector.relatedClusters.length > 0 && (
            <div className="pt-2 border-t border-white/10 space-y-1.5">
              <div className="text-[11px] text-slate-400">关联语义词群</div>
              <div className="flex flex-wrap gap-1.5">
                {inspector.relatedClusters.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setActiveTier(2);
                      setSelected({ kind: 'cluster', item: c });
                    }}
                    className="px-2 py-0.5 rounded-lg bg-amber-400/15 hover:bg-amber-400/25 text-amber-200 border border-amber-400/25 text-[11px] cursor-pointer transition"
                  >
                    {c.thai}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 真实开示语境例句 */}
        <div className="space-y-2 flex-1">
          <div className="text-[11px] text-slate-400 font-medium">真实法谈语境（点击朗读）</div>
          {inspector.sentenceIds.map((sid) => {
            const sent = corpus.sentencesById[sid];
            if (!sent) return null;
            return (
              <button
                key={sid}
                type="button"
                onClick={() => onSpeak(sent.thai, 0.9)}
                className="w-full text-left p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] transition space-y-1 cursor-pointer group"
              >
                <div className="text-xs text-slate-100 leading-relaxed group-hover:text-white">
                  {sent.thai}
                </div>
                <div className="text-[10px] text-slate-400 flex items-center justify-between">
                  <span className="truncate">{sent.articleTitle}</span>
                  <span className="font-mono shrink-0 ml-2">{sent.articleDate}</span>
                </div>
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
};
