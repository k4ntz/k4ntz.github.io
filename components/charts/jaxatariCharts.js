'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import AtariScenePlayer from '@/components/charts/AtariScenePlayer';
import { NUDGE_JAX15_ORDER, NUDGE_JAX15_DATA } from '@/components/charts/nudgeJax15Data';
import {
  NeurosymbolicBenchmarkTable,
  SharedBenchmarkCaption,
} from '@/components/charts/NeurosymbolicBenchmarkTable';

/* ==========================================================================
   JAXtari — Reusable Interactive Scientific Figures
   Exact data extracted from Delfosse*, Emunds*, Seitz*, Wette* et al.
   (NeurIPS 2026), arXiv:2610.23650.
   Zero external dependencies; fully responsive SVG + Swiss Editorial tokens.
   ========================================================================== */

const COLORS = {
  cobalt: '#2563eb',
  sky: '#0284c7',
  teal: '#0d9488',
  emerald: '#059669',
  amber: '#d97706',
  orange: '#ea580c',
  violet: '#7c3aed',
  rose: '#e11d48',
  slate: '#64748b',
  pink: '#c026d3',
};

function ChartCard({ title, subtitle, takeaway, tabs, activeTab, onTabChange, legend, children, readout }) {
  return (
    <figure className="sci-chart-card">
      <div className="sci-chart-header">
        <div className="sci-chart-title-row">
          <div>
            {title && <div className="sci-chart-title">{title}</div>}
            {subtitle && <div className="sci-chart-subtitle">{subtitle}</div>}
          </div>
          {tabs && tabs.length > 0 && (
            <div className="sci-chart-tabs" role="tablist">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  className={`sci-chart-tab ${activeTab === t.id ? 'is-active' : ''}`}
                  onClick={() => onTabChange(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}
        </div>
        {legend && <div className="sci-chart-legend">{legend}</div>}
      </div>

      <div className="sci-chart-stage">
        {takeaway && (
          <div className="sci-chart-takeaway">
            <span className="sci-chart-takeaway-label">Takeaway</span>
            <span>{takeaway}</span>
          </div>
        )}
        {children}
      </div>
      {readout && <div className="sci-chart-readout">{readout}</div>}
    </figure>
  );
}

function fmtSps(val) {
  if (val == null) return '—';
  if (val >= 1e6) return `${(val / 1e6).toFixed(val >= 100e6 ? 0 : val >= 10e6 ? 1 : 2)}M`;
  if (val >= 1e3) return `${(val / 1e3).toFixed(val >= 100e3 ? 0 : 1)}k`;
  return `${Math.round(val)}`;
}

function fmtScore(val) {
  if (val == null) return 'N/A';
  const abs = Math.abs(val);
  if (abs >= 10000) return `${(val / 1000).toFixed(1)}k`;
  if (abs >= 1000) return `${Math.round(val).toLocaleString('en-US')}`;
  if (abs >= 100) return val.toFixed(0);
  return val.toFixed(1);
}

/* ==========================================================================
   FIGURE 1 — Live JAXAtari Dual-Pane Mod & Native Object-Centric Playground
   Lazy-loads real vectorized JAXAtari WebP rollouts (`/data/jaxatari_fig1/`)
   across 25 Atari games (all 15 JAXtari-15 + 10 iconic classics), comparing
   Original vs. Source-Level Mods side-by-side with toggleable OC boxes (`Ωₜ`).
   ========================================================================== */

const DEFAULT_SHOWCASE_LIST = [
  { id: 'kangaroo', label: 'Kangaroo', jax15: true, mods: [{ id: 'invert_ladders', label: 'Invert Ladders', kind: 'Internal Mod', desc: 'Flips ROM ladder geometry in source code.' }] },
];

function ocBoxColor(key) {
  const k = key.toLowerCase();
  if (k === 'player' || k === 'chicken' || k === 'ship' || k === 'skier' || k === 'car') return '#22c55e';
  if (k === 'ball' || k === 'child' || k.startsWith('items') || k.startsWith('key') || k.startsWith('coin') || k.startsWith('diver')) return '#38bdf8';
  if (k.startsWith('ladder') || k.startsWith('rope') || k.startsWith('floe') || k.startsWith('gate') || k.startsWith('door')) return '#a78bfa';
  if (k.startsWith('fruit') || k.startsWith('bonus')) return '#facc15';
  return '#f97316';
}

function shortOcLabel(key) {
  const k = key.toLowerCase();
  if (k === 'player') return 'Player';
  if (k === 'chicken') return 'Chicken';
  if (k === 'ship') return 'Ship';
  if (k === 'ball') return 'Ball';
  if (k === 'child') return 'Joey';
  if (k === 'falling_coconut') return 'Coco';
  if (k.startsWith('monkey') || k.startsWith('enem') || k.startsWith('ghost') || k.startsWith('alien') || k.startsWith('shark') || k.startsWith('sub') || k.startsWith('barrel')) return 'Enemy';
  if (k.startsWith('platform')) return 'Platform';
  if (k.startsWith('ladder')) return 'Ladder';
  if (k.startsWith('fruit')) return 'Fruit';
  if (k.startsWith('car')) return 'Car';
  if (k.startsWith('asteroid')) return 'Rock';
  if (k.startsWith('item')) return 'Item';
  if (k.startsWith('door')) return 'Door';
  if (k.startsWith('rope')) return 'Rope';
  if (k.startsWith('missile') || k.startsWith('bullet') || k.startsWith('shot')) return 'Shot';
  if (k.startsWith('tree') || k.startsWith('flag')) return k.startsWith('flag') ? 'Gate' : 'Tree';
  const clean = key.replace(/_\d+$/, '');
  return clean.charAt(0).toUpperCase() + clean.slice(1, 8);
}

function buildOcHighlightBoxes(objs) {
  if (!objs) return [];
  const entries = Object.entries(objs).filter(([, arr]) => arr && arr[4] === 1);
  const seenTypes = {};
  return entries.map(([k, [x, y, w, h]]) => {
    const lbl = shortOcLabel(k);
    const cnt = seenTypes[lbl] || 0;
    seenTypes[lbl] = cnt + 1;
    return {
      x,
      y,
      w,
      h,
      color: ocBoxColor(k),
      label: cnt < 2 ? lbl : '',
    };
  });
}

export function JaxatariFig1Showcase() {
  const [manifest, setManifest] = useState(DEFAULT_SHOWCASE_LIST);
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'jax15' | 'classics'
  const [gameId, setGameId] = useState('kangaroo');
  const [modIdx, setModIdx] = useState(0);
  const [gameBundles, setGameBundles] = useState({});
  const [loadErr, setLoadErr] = useState(null);
  const [showOcBoxes, setShowOcBoxes] = useState(true);
  const [speed, setSpeed] = useState(0.7);
  const [panePlay, setPanePlay] = useState({ base: true, mod: true });
  const [paneFrame, setPaneFrame] = useState({ base: 0, mod: 0 });
  const cacheRef = useRef({});

  useEffect(() => {
    let cancelled = false;
    fetch('/data/jaxatari_fig1/manifest.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((list) => {
        if (!cancelled && Array.isArray(list) && list.length) {
          setManifest(list);
        }
      })
      .catch((err) => {
        if (!cancelled) setLoadErr(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (cacheRef.current[gameId]) return undefined;
    let cancelled = false;
    fetch(`/data/jaxatari_fig1/${gameId}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (!cancelled) {
          cacheRef.current[gameId] = json;
          setGameBundles((prev) => ({ ...prev, [gameId]: json }));
          setLoadErr(null);
        }
      })
      .catch((err) => {
        if (!cancelled) setLoadErr(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, [gameId]);

  const filteredGames = useMemo(() => {
    if (filterMode === 'jax15') return manifest.filter((g) => g.jax15);
    if (filterMode === 'classics') return manifest.filter((g) => !g.jax15);
    return manifest;
  }, [manifest, filterMode]);

  const gameCfg = manifest.find((g) => g.id === gameId) || manifest[0];
  const gameBundle = gameBundles[gameId] || null;
  const modsList = gameBundle?.mods || gameCfg?.mods || [];
  const modCfg = modsList[modIdx] || modsList[0] || { id: 'original', label: 'Base', kind: 'Base', desc: '' };
  const baseFrames = gameBundle?.tracks?.original?.frames || [];
  const modFrames = gameBundle?.tracks?.[modCfg.id]?.frames || baseFrames;
  const totalBase = baseFrames.length || 1;
  const totalMod = modFrames.length || 1;
  const fps = gameBundle?.fps || 12;

  const rafRef = useRef(null);
  const lastTickRef = useRef(0);
  const anyPlaying = panePlay.base || panePlay.mod;

  useEffect(() => {
    if (!gameBundle || !anyPlaying) return undefined;
    const stepMs = 1000 / Math.max(1, fps * speed);
    const loop = (ts) => {
      if (!lastTickRef.current) lastTickRef.current = ts;
      if (ts - lastTickRef.current >= stepMs) {
        lastTickRef.current = ts;
        setPaneFrame((prev) => ({
          base: panePlay.base ? (prev.base + 1) % totalBase : prev.base,
          mod: panePlay.mod ? (prev.mod + 1) % totalMod : prev.mod,
        }));
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTickRef.current = 0;
    };
  }, [gameBundle, anyPlaying, panePlay.base, panePlay.mod, fps, speed, totalBase, totalMod]);

  const baseIdx = paneFrame.base % totalBase;
  const modFIdx = paneFrame.mod % totalMod;
  const curBase = baseFrames[baseIdx] || null;
  const curMod = modFrames[modFIdx] || null;

  const baseBoxes = useMemo(
    () => (showOcBoxes && curBase ? buildOcHighlightBoxes(curBase.o) : []),
    [showOcBoxes, curBase]
  );
  const modBoxes = useMemo(
    () => (showOcBoxes && curMod ? buildOcHighlightBoxes(curMod.o) : []),
    [showOcBoxes, curMod]
  );

  const handleGameSwitch = (nextId) => {
    setGameId(nextId);
    setModIdx(0);
    setPaneFrame({ base: 0, mod: 0 });
  };

  const handleModSwitch = (idx) => {
    setModIdx(idx);
    setPaneFrame((p) => ({ ...p, mod: 0 }));
  };

  const toggleAll = () => {
    const next = !anyPlaying;
    setPanePlay({ base: next, mod: next });
  };

  const stepOne = (which) => {
    setPanePlay((p) => ({ ...p, [which]: false }));
    setPaneFrame((p) => ({
      ...p,
      [which]: (p[which] + 1) % (which === 'base' ? totalBase : totalMod),
    }));
  };

  const statePreview = useMemo(() => {
    if (!curMod?.o) return [];
    return Object.entries(curMod.o)
      .filter(([, arr]) => arr && arr[4] === 1)
      .slice(0, 4)
      .map(([k, [x, y, w, h]]) => `${shortOcLabel(k)}(x=${Math.round(x)}, y=${Math.round(y)}, ${Math.round(w)}×${Math.round(h)})`);
  }, [curMod]);

  const nJax15 = manifest.filter((g) => g.jax15).length;
  const nClassics = manifest.length - nJax15;

  return (
    <ChartCard
      takeaway="Every JAXAtari game runs natively in pure JAX with both RGB pixels and exact object-centric states—ready for instant counterfactual modding."
      title={`Figure 1 · Live JAXtari Playground (${manifest.length} Games): Source-Level Mods & Native OC State`}
      subtitle={`Browse all ${nJax15} JAXtari-15 environments plus ${nClassics} additional Atari classics — comparing unmodified gameplay against one-line source-level modifications with toggleable native OC bounding boxes (Ωₜ).`}
      tabs={[
        { id: 'all', label: `All (${manifest.length})` },
        { id: 'jax15', label: `JAXtari-15 (${nJax15})` },
        { id: 'classics', label: `More Classics (${nClassics})` },
      ]}
      activeTab={filterMode}
      onTabChange={(nextFilter) => {
        setFilterMode(nextFilter);
        const nextList =
          nextFilter === 'jax15'
            ? manifest.filter((g) => g.jax15)
            : nextFilter === 'classics'
            ? manifest.filter((g) => !g.jax15)
            : manifest;
        if (nextList.length && !nextList.some((g) => g.id === gameId)) {
          handleGameSwitch(nextList[0].id);
        }
      }}
      readout={
        <div className="jax-fig1-readout">
          <div>
            <code>{`jaxatari.make("${gameCfg.id}", mods=["${modCfg.id}"])`}</code> — {modCfg.desc}
          </div>
          <div className="jax-fig1-readout-sub">
            <strong>{gameCfg.jax15 ? 'JAXtari-15 Benchmark Environment' : 'Extended JAXtari Suite'}:</strong>{' '}
            128-frame lossless WebP rollout ({gameCfg.jax15 ? 'driven by pure-JAX trained NUDGE policy' : 'live JAXtari simulation'}) with synchronized native object-centric coordinates.
          </div>
        </div>
      }
    >
      <div className="atari-fig1-wrap">
        {/* Alphabetical 25-Game Chip Selector */}
        <div className="jax-game-chip-row" style={{ margin: 0 }}>
          {filteredGames.map((g) => (
            <button
              key={g.id}
              type="button"
              className={`jax-game-chip ${gameId === g.id ? 'is-active' : ''}`}
              onClick={() => handleGameSwitch(g.id)}
              title={g.jax15 ? `${g.label} (JAXtari-15)` : `${g.label} (Extended Suite)`}
            >
              {g.label}
            </button>
          ))}
        </div>

        {/* Top control strip: mod variant selector + OC boxes toggle + scrubber + speed */}
        <div className="atari-toolbar">
          <div className="atari-toolbar-group">
            <span className="atari-toolbar-lbl">Mod:</span>
            {modsList.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                className={`atari-hm-pill ${modIdx === idx ? 'is-active' : ''}`}
                onClick={() => handleModSwitch(idx)}
              >
                <span
                  className="atari-hm-swatch"
                  style={{ background: m.kind.includes('Visual') ? COLORS.orange : COLORS.cobalt }}
                />
                {m.label} <span className="jax-mod-kind">({m.kind})</span>
              </button>
            ))}
          </div>

          <div className="atari-toolbar-group">
            <button
              type="button"
              className={`atari-hm-pill ${showOcBoxes ? 'is-active' : ''}`}
              onClick={() => setShowOcBoxes((v) => !v)}
            >
              <span className="atari-hm-swatch" style={{ background: COLORS.emerald }} />
              Native OC Boxes (Ωₜ)
            </button>
            <button type="button" className="atari-btn" onClick={toggleAll}>
              {anyPlaying ? '❚❚ Pause' : '▶ Play'}
            </button>
            {totalBase > 1 && (
              <input
                type="range"
                min={0}
                max={totalBase - 1}
                step={1}
                value={baseIdx}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setPanePlay({ base: false, mod: false });
                  setPaneFrame({ base: v, mod: v % totalMod });
                }}
                className="atari-speed-slider"
                style={{ width: '110px' }}
                aria-label="Scrub synced frames"
                title={`Frame ${baseIdx + 1} of ${totalBase}`}
              />
            )}
            <label className="atari-speed-wrap" title="Adjust playback speed (0.1× to 1.0×)">
              <span className="atari-speed-lbl">{speed.toFixed(1)}×</span>
              <input
                type="range"
                min={0.1}
                max={1.0}
                step={0.1}
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="atari-speed-slider"
                aria-label="Playback speed"
              />
            </label>
          </div>
        </div>

        {loadErr && (
          <div className="atari-player-empty">Failed to load JAXtari scene ({loadErr}).</div>
        )}

        {/* Dual-Pane Live JAXAtari Comparison */}
        <div className="atari-dual-grid">
          {/* Left Pane: Original Unmodified */}
          <div className="atari-pane">
            <div className="atari-pane-head">
              <div className="atari-pane-title-group">
                <span className="atari-pane-title">Original {gameCfg.label}</span>
                <span className="atari-pane-badge is-ok">Unmodified Base</span>
              </div>
              <div className="atari-pane-ctrls">
                <button
                  type="button"
                  className="atari-mini-btn"
                  onClick={() => setPanePlay((p) => ({ ...p, base: !p.base }))}
                  aria-label={panePlay.base ? 'Pause original scene' : 'Play original scene'}
                >
                  {panePlay.base ? '❚❚' : '▶'}
                </button>
                <button
                  type="button"
                  className="atari-mini-btn"
                  onClick={() => stepOne('base')}
                  aria-label="Step one frame in original scene"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="jax-scene-frame">
              <AtariScenePlayer
                bundle={gameBundle}
                trackName="original"
                frameIndex={baseIdx}
                aspectScaleX={1.0}
                highlightBoxes={baseBoxes}
                ariaLabel={`Original JAXtari ${gameCfg.label} gameplay with optional native object-centric boxes`}
              />
            </div>

            <div className="atari-pane-foot">
              <span>
                Score: <strong>{curBase?.sc ?? 0}</strong> · Objects: <strong>{Object.keys(curBase?.o || {}).length}</strong>
              </span>
              <span className="atari-frame-counter">
                f {baseIdx + 1}/{totalBase}
              </span>
            </div>
          </div>

          {/* Right Pane: Source-Level Mod */}
          <div className="atari-pane">
            <div className="atari-pane-head">
              <div className="atari-pane-title-group">
                <span className="atari-pane-title">
                  {gameCfg.label} · <code>{modCfg.id}</code>
                </span>
                <span
                  className={`atari-pane-badge ${
                    modCfg.kind.includes('Visual') ? 'is-warn' : 'is-info'
                  }`}
                >
                  {modCfg.kind}
                </span>
              </div>
              <div className="atari-pane-ctrls">
                <button
                  type="button"
                  className="atari-mini-btn"
                  onClick={() => setPanePlay((p) => ({ ...p, mod: !p.mod }))}
                  aria-label={panePlay.mod ? 'Pause modified scene' : 'Play modified scene'}
                >
                  {panePlay.mod ? '❚❚' : '▶'}
                </button>
                <button
                  type="button"
                  className="atari-mini-btn"
                  onClick={() => stepOne('mod')}
                  aria-label="Step one frame in modified scene"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="jax-scene-frame">
              <AtariScenePlayer
                bundle={gameBundle}
                trackName={modCfg.id}
                frameIndex={modFIdx}
                aspectScaleX={1.0}
                highlightBoxes={modBoxes}
                ariaLabel={`Modified JAXtari ${gameCfg.label} (${modCfg.label}) gameplay`}
              />
            </div>

            <div className="atari-pane-foot">
              <span>
                Score: <strong>{curMod?.sc ?? 0}</strong> · Objects: <strong>{Object.keys(curMod?.o || {}).length}</strong>
              </span>
              <span className="atari-frame-counter">
                f {modFIdx + 1}/{totalMod}
              </span>
            </div>
          </div>
        </div>

        {/* Live PyTree Native Object State Strip */}
        {statePreview.length > 0 && (
          <div className="jax-pytree-strip">
            <span className="jax-pytree-kicker">PyTree Ωₜ (live):</span>
            <div className="jax-pytree-chips">
              {statePreview.map((txt, idx) => (
                <span key={idx} className="jax-pytree-chip">
                  {txt}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </ChartCard>
  );
}

/* ==========================================================================
   FIGURE 2 — JAXtari Functional Architecture & 8-Axis Feature Sunburst
   Tab 1: Paper Fig. 2 (Initialization + Mod Injection -> JIT Step Loop -> Wrapper Stack)
   Tab 2: Paper Fig. 6 (8-Axis Feature Coverage Radial Sunburst vs. 5 Prior Suites)
   ========================================================================== */

const SUNBURST_AXES = [
  { id: 'par', label: 'Parallelization', short: 'Parallel.' },
  { id: 'os', label: 'Open source', short: 'Open src' },
  { id: 'ts', label: 'Transparent states', short: 'Transp.' },
  { id: 'bf', label: 'Bias free', short: 'Bias free' },
  { id: 'tv', label: 'Task variety', short: 'Variety' },
  { id: 'px', label: 'Pixel observations', short: 'Pixels' },
  { id: 'oc', label: 'OC observations', short: 'OC obs' },
  { id: 'mod', label: 'Task modifications', short: 'Task mods' },
];

const SUNBURST_FRAMEWORKS = [
  {
    id: 'ale',
    name: 'ALE',
    color: '#c8a27c',
    scores: [0.1, 1.0, 0.1, 1.0, 1.0, 1.0, 0.1, 0.0],
    summary: 'Canonical Atari 2600 benchmark — bias-free & diverse, but CPU-bound closed-source ROMs without native OC or edits.',
  },
  {
    id: 'envpool',
    name: 'EnvPool / CuLE',
    color: '#d286b8',
    scores: [0.55, 1.0, 0.1, 1.0, 1.0, 1.0, 0.1, 0.0],
    summary: 'Fast C++/CUDA batched emulation (~280–370k SPS), still bound to opaque binary ROMs with pixel-only outputs.',
  },
  {
    id: 'gymnax',
    name: 'Gymnax / MinAtar',
    color: '#df7a32',
    scores: [0.85, 1.0, 1.0, 0.15, 0.45, 0.9, 0.15, 0.1],
    summary: 'Pure-JAX parallel execution & transparent states, but simplified custom mini-games with limited Atari complexity.',
  },
  {
    id: 'ocatari',
    name: 'OCAtari',
    color: '#2fa886',
    scores: [0.2, 1.0, 0.25, 1.0, 0.9, 1.0, 1.0, 0.0],
    summary: 'Reverse-engineered RAM object extraction on top of ALE, still limited by CPU stepping and non-editable ROM logic.',
  },
  {
    id: 'hackatari',
    name: 'HackAtari',
    color: '#e6aa32',
    scores: [0.2, 1.0, 0.25, 1.0, 0.9, 1.0, 1.0, 0.65],
    summary: 'Adds RAM-level task modifications to ALE/OCAtari, but restricted to RAM-exposed bytes (cannot move fixed ladders or sprites).',
  },
  {
    id: 'jaxtari',
    name: 'JAXtari (ours)',
    color: '#1d6fb8',
    scores: [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0],
    summary: 'Full 8/8 coverage: pure-JAX GPU/TPU scaling (up to 479M SPS), native OC + pixel rendering, and source-level mods.',
  },
];

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function annularSectorPath(cx, cy, rIn, rOut, startDeg, endDeg) {
  const p1 = polarToCartesian(cx, cy, rOut, startDeg);
  const p2 = polarToCartesian(cx, cy, rOut, endDeg);
  const p3 = polarToCartesian(cx, cy, rIn, endDeg);
  const p4 = polarToCartesian(cx, cy, rIn, startDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${rOut} ${rOut} 0 ${large} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${rIn} ${rIn} 0 ${large} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export function JaxatariArchDiagram() {
  const [tab, setTab] = useState('pipeline');
  const [modMode, setModMode] = useState('internal');
  const [obsMode, setObsMode] = useState('both');
  const [hoveredFw, setHoveredFw] = useState('jaxtari');

  const activeFw = SUNBURST_FRAMEWORKS.find((f) => f.id === hoveredFw) || SUNBURST_FRAMEWORKS[5];

  return (
    <ChartCard
      takeaway="Pure-functional JAX state transitions eliminate Python/CPU bottlenecks and let researchers modify game physics or object rules in a few lines of code."
      title="Figure 2 · JAXtari Functional Architecture & Feature Coverage"
      subtitle="Switch between the stateless JIT-compiled factory/wrapper architecture (Paper Fig. 2) and the 8-axis framework comparison sunburst (Paper Fig. 6)."
      tabs={[
        { id: 'pipeline', label: 'Architecture & Mod API (Fig. 2)' },
        { id: 'sunburst', label: 'Framework Coverage (Fig. 6)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      readout={
        tab === 'pipeline' ? (
          modMode === 'internal' ? (
            <>
              <strong>Internal Mods (Construction-Time):</strong> Deeply patch game physics, constants, sprites, or reward rules before <code>jax.jit</code> compiles the transition graph (e.g. <code>invert_ladders</code>, <code>big_paddle</code>, <code>gravity</code>).
            </>
          ) : (
            <>
              <strong>Post-Step Mods (State-Intervention):</strong> Intercept and mutate the immutable <code>PyTreeNode</code> state immediately after <code>step()</code> without rewriting physics (e.g. <code>lazy_enemy</code>, object relocation, early termination).
            </>
          )
        ) : (
          <>
            <strong>{activeFw.name}:</strong> {activeFw.summary}
          </>
        )
      }
    >
      {tab === 'pipeline' ? (
        <div className="jax-arch-wrap">
          <div className="jax-arch-controls">
            <div className="atari-toolbar-group">
              <span className="atari-toolbar-lbl">Mod Injection:</span>
              <button
                type="button"
                className={`atari-hm-pill ${modMode === 'internal' ? 'is-active' : ''}`}
                onClick={() => setModMode('internal')}
              >
                Internal Mods (build-time)
              </button>
              <button
                type="button"
                className={`atari-hm-pill ${modMode === 'poststep' ? 'is-active' : ''}`}
                onClick={() => setModMode('poststep')}
              >
                Post-Step Mods (state-hook)
              </button>
            </div>
            <div className="atari-toolbar-group">
              <span className="atari-toolbar-lbl">Observation Output:</span>
              {[
                { id: 'both', lbl: 'Dual (Pixels + OC)' },
                { id: 'oc', lbl: 'Native OC Only (28M+ SPS)' },
                { id: 'pixel', lbl: 'JAXGameRenderer Pixels' },
              ].map((o) => (
                <button
                  key={o.id}
                  type="button"
                  className={`atari-hm-pill ${obsMode === o.id ? 'is-active' : ''}`}
                  onClick={() => setObsMode(o.id)}
                >
                  {o.lbl}
                </button>
              ))}
            </div>
          </div>

          <svg
            viewBox="0 0 880 310"
            className="sci-svg-responsive"
            role="img"
            aria-label="JAXtari 3-stage functional architecture: Factory and Mod Injection, JIT-compiled Step Loop, and Wrapper Stack"
          >
            {/* Stage A: Initialization & Registration */}
            <g>
              <rect x="10" y="10" width="232" height="290" rx="5" className="jax-arch-col" />
              <text x="126" y="31" textAnchor="middle" className="jax-arch-col-title">
                A. Factory &amp; Mod Injection
              </text>

              <rect x="26" y="46" width="200" height="44" rx="4" className="jax-arch-box is-cobalt" />
              <text x="126" y="64" textAnchor="middle" className="jax-arch-code">
                jaxtari.make(&apos;pong&apos;,
              </text>
              <text x="126" y="80" textAnchor="middle" className="jax-arch-code">
                mods=[...])
              </text>

              <path d="M 126 90 L 126 108" className="jax-arch-arrow" />

              <rect x="26" y="110" width="200" height="36" rx="4" className="jax-arch-box" />
              <text x="126" y="126" textAnchor="middle" className="jax-arch-lbl">
                Game Registry
              </text>
              <text x="126" y="140" textAnchor="middle" className="jax-arch-sub">
                {'{"pong": "jax_pong", ... 45+}'}
              </text>

              <path d="M 126 146 L 126 168" className="jax-arch-arrow" />

              {/* Mod boxes */}
              <g
                style={{ cursor: 'pointer' }}
                onClick={() => setModMode('internal')}
              >
                <rect
                  x="26"
                  y="170"
                  width="96"
                  height="52"
                  rx="4"
                  className={`jax-arch-box ${modMode === 'internal' ? 'is-amber' : ''}`}
                />
                <text x="74" y="191" textAnchor="middle" className="jax-arch-lbl">
                  Internal Mods
                </text>
                <text x="74" y="207" textAnchor="middle" className="jax-arch-sub">
                  inject logic
                </text>
              </g>

              <g
                style={{ cursor: 'pointer' }}
                onClick={() => setModMode('poststep')}
              >
                <rect
                  x="130"
                  y="170"
                  width="96"
                  height="52"
                  rx="4"
                  className={`jax-arch-box ${modMode === 'poststep' ? 'is-amber' : ''}`}
                />
                <text x="178" y="191" textAnchor="middle" className="jax-arch-lbl">
                  Post-Step
                </text>
                <text x="178" y="207" textAnchor="middle" className="jax-arch-sub">
                  mutate state
                </text>
              </g>

              <path d="M 126 222 L 126 244" className="jax-arch-arrow" />

              <rect x="44" y="246" width="164" height="38" rx="4" className="jax-arch-box is-teal" />
              <text x="126" y="264" textAnchor="middle" className="jax-arch-lbl">
                Stateless Env Instance
              </text>
              <text x="126" y="277" textAnchor="middle" className="jax-arch-sub">
                Pure JAX PyTreeNode
              </text>
            </g>

            {/* Connecting arrow A -> B */}
            <path
              d="M 242 155 L 266 155"
              stroke={COLORS.cobalt}
              strokeWidth="2.2"
              strokeDasharray="4 3"
              className="fig1-flow-line"
            />
            <polygon points="270,155 262,151 262,159" fill={COLORS.cobalt} />

            {/* Stage B: Core Step Loop (JIT + vmap) */}
            <g>
              <rect x="272" y="10" width="330" height="290" rx="5" className="jax-arch-col" />
              <text x="437" y="31" textAnchor="middle" className="jax-arch-col-title">
                B. Core Step Loop (jax.jit + jax.vmap)
              </text>

              {/* Dashed JIT Box */}
              <rect
                x="324"
                y="46"
                width="224"
                height="236"
                rx="5"
                fill="none"
                stroke={COLORS.cobalt}
                strokeWidth="1.5"
                strokeDasharray="5 3"
              />
              <text x="436" y="62" textAnchor="middle" className="jax-arch-jit-tag">
                XLA JIT-COMPILED GRAPH · N PARALLEL ENVS
              </text>

              {/* State_t & Action inputs */}
              <circle cx="300" cy="108" r="21" className="jax-arch-pill-node" />
              <text x="300" y="112" textAnchor="middle" className="jax-arch-pill-txt">
                Stateₜ
              </text>

              <circle cx="300" cy="176" r="21" className="jax-arch-pill-node is-orange" />
              <text x="300" y="180" textAnchor="middle" className="jax-arch-pill-txt">
                Act
              </text>

              {/* RNG split */}
              <rect x="342" y="74" width="188" height="26" rx="3" className="jax-arch-box" />
              <text x="436" y="91" textAnchor="middle" className="jax-arch-code">
                key = jax.random.split(s.key)
              </text>

              {/* Sub-steps */}
              <rect
                x="342"
                y="112"
                width="188"
                height="26"
                rx="3"
                className={`jax-arch-box ${modMode === 'internal' ? 'is-amber' : 'is-cobalt'}`}
              />
              <text x="436" y="129" textAnchor="middle" className="jax-arch-code">
                _player_step(state, action)
              </text>

              <rect
                x="342"
                y="146"
                width="188"
                height="26"
                rx="3"
                className={`jax-arch-box ${modMode === 'internal' ? 'is-amber' : 'is-cobalt'}`}
              />
              <text x="436" y="163" textAnchor="middle" className="jax-arch-code">
                _entities_physics(state)
              </text>

              <rect x="342" y="180" width="188" height="26" rx="3" className="jax-arch-box" />
              <text x="436" y="197" textAnchor="middle" className="jax-arch-code">
                _score_and_reset_check()
              </text>

              {/* Post-step hook */}
              <rect
                x="342"
                y="218"
                width="188"
                height="26"
                rx="3"
                className={`jax-arch-box ${modMode === 'poststep' ? 'is-amber' : ''}`}
              />
              <text x="436" y="235" textAnchor="middle" className="jax-arch-code">
                {modMode === 'poststep' ? '★ post_step_mod(stateₜ₊₁)' : 'reconstruct_pytree(stateₜ₊₁)'}
              </text>

              {/* Feedback loop arrow from State_t+1 back to State_t */}
              <path
                d="M 576 112 L 576 38 L 300 38 L 300 84"
                fill="none"
                stroke={COLORS.slate}
                strokeWidth="1.35"
                strokeDasharray="4 3"
                className="fig1-flow-line"
              />
              <polygon points="300,87 296,79 304,79" fill={COLORS.slate} />

              {/* Outputs */}
              <circle cx="576" cy="130" r="20" className="jax-arch-pill-node" />
              <text x="576" y="134" textAnchor="middle" className="jax-arch-pill-txt">
                sₜ₊₁
              </text>
              <circle cx="576" cy="184" r="20" className="jax-arch-pill-node is-amber" />
              <text x="576" y="188" textAnchor="middle" className="jax-arch-pill-txt">
                Obs
              </text>
              <circle cx="576" cy="238" r="20" className="jax-arch-pill-node is-teal" />
              <text x="576" y="242" textAnchor="middle" className="jax-arch-pill-txt">
                Rew
              </text>

              {/* Little arrows into outputs */}
              <path d="M 530 130 L 554 130" className="jax-arch-arrow" />
              <path d="M 530 184 L 554 184" className="jax-arch-arrow" />
              <path d="M 530 238 L 554 238" className="jax-arch-arrow" />
            </g>

            {/* Connecting arrow B -> C */}
            <path
              d="M 602 155 L 626 155"
              stroke={COLORS.teal}
              strokeWidth="2.2"
              strokeDasharray="4 3"
              className="fig1-flow-line"
            />
            <polygon points="630,155 622,151 622,159" fill={COLORS.teal} />

            {/* Stage C: Wrapper Stack & Dual Outputs */}
            <g>
              <rect x="632" y="10" width="238" height="290" rx="5" className="jax-arch-col" />
              <text x="751" y="31" textAnchor="middle" className="jax-arch-col-title">
                C. Wrapper Stack (Gymnax API)
              </text>

              {/* Outer LogWrapper */}
              <rect x="646" y="44" width="210" height="244" rx="4" className="jax-arch-box" />
              <text x="751" y="61" textAnchor="middle" className="jax-arch-lbl">
                LogWrapper
              </text>

              {/* AtariWrapper */}
              <rect x="658" y="70" width="186" height="62" rx="4" className="jax-arch-box is-cobalt" />
              <text x="751" y="86" textAnchor="middle" className="jax-arch-lbl">
                AtariWrapper
              </text>
              <text x="751" y="102" textAnchor="middle" className="jax-arch-sub">
                FrameSkip (×4) · FrameStack (4)
              </text>
              <text x="751" y="117" textAnchor="middle" className="jax-arch-sub">
                Auto-Reset · Sticky Actions
              </text>

              {/* Dual Observation Output Boxes */}
              <g style={{ cursor: 'pointer' }} onClick={() => setObsMode('pixel')}>
                <rect
                  x="658"
                  y="144"
                  width="186"
                  height="58"
                  rx="4"
                  className={`jax-arch-box ${obsMode !== 'oc' ? 'is-amber' : ''}`}
                  opacity={obsMode === 'oc' ? 0.42 : 1}
                />
                <text x="751" y="162" textAnchor="middle" className="jax-arch-lbl">
                  PixelObsWrapper
                </text>
                <text x="751" y="177" textAnchor="middle" className="jax-arch-sub">
                  JAXGameRenderer (84×84)
                </text>
                <text x="751" y="192" textAnchor="middle" className="jax-arch-code">
                  2.2M SPS avg · 32m / 100M
                </text>
              </g>

              <g style={{ cursor: 'pointer' }} onClick={() => setObsMode('oc')}>
                <rect
                  x="658"
                  y="212"
                  width="186"
                  height="64"
                  rx="4"
                  className={`jax-arch-box ${obsMode !== 'pixel' ? 'is-teal' : ''}`}
                  opacity={obsMode === 'pixel' ? 0.42 : 1}
                />
                <text x="751" y="230" textAnchor="middle" className="jax-arch-lbl">
                  ObjectCentricWrapper
                </text>
                <text x="751" y="245" textAnchor="middle" className="jax-arch-sub">
                  No rendering · native entities Ωₜ
                </text>
                <text x="751" y="261" textAnchor="middle" className="jax-arch-code">
                  28.2M SPS avg · 8m / 100M
                </text>
              </g>
            </g>
          </svg>
        </div>
      ) : (
        <div className="jax-sunburst-grid">
          {/* Interactive Radial Sunburst (exact Paper Fig. 6) */}
          <svg
            viewBox="0 0 420 356"
            className="jax-sunburst-svg"
            role="img"
            aria-label="8-axis feature coverage radial sunburst comparing JAXtari against ALE, EnvPool/CuLE, Gymnax/MinAtar, OCAtari, and HackAtari"
          >
            {SUNBURST_AXES.map((ax, aIdx) => {
              const step = 360 / SUNBURST_AXES.length;
              const startDeg = aIdx * step - step / 2 + 1.5;
              const endDeg = (aIdx + 1) * step - step / 2 - 1.5;
              const midDeg = aIdx * step;
              const lblPt = polarToCartesian(210, 178, 146, midDeg);
              return (
                <g key={ax.id}>
                  {SUNBURST_FRAMEWORKS.map((fw, fIdx) => {
                    const rIn = 34 + fIdx * 16;
                    const rOut = rIn + 13;
                    const score = fw.scores[aIdx];
                    const isFocused = hoveredFw === fw.id;
                    const fillSpan = rIn + (rOut - rIn) * score;
                    return (
                      <g
                        key={`${ax.id}-${fw.id}`}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() => setHoveredFw(fw.id)}
                        onClick={() => setHoveredFw(fw.id)}
                      >
                        {/* Gray track ring */}
                        <path
                          d={annularSectorPath(210, 178, rIn, rOut, startDeg, endDeg)}
                          className="jax-sunburst-track"
                        />
                        {score > 0.01 && (
                          <path
                            d={annularSectorPath(210, 178, rIn, fillSpan, startDeg, endDeg)}
                            fill={fw.color}
                            opacity={isFocused ? 1 : 0.45}
                            stroke={isFocused ? 'var(--text)' : 'none'}
                            strokeWidth={isFocused ? 0.7 : 0}
                            style={{ transition: 'opacity 0.16s ease' }}
                          />
                        )}
                      </g>
                    );
                  })}
                  <text
                    x={lblPt.x}
                    y={lblPt.y + 3}
                    textAnchor={
                      lblPt.x < 175 ? 'end' : lblPt.x > 245 ? 'start' : 'middle'
                    }
                    className="jax-sunburst-axis-lbl"
                  >
                    {ax.short}
                  </text>
                </g>
              );
            })}
            <circle cx="210" cy="178" r="30" className="jax-sunburst-center" />
            <text x="210" y="175" textAnchor="middle" className="jax-sunburst-center-num">
              {activeFw.scores.filter((s) => s >= 0.85).length}/8
            </text>
            <text x="210" y="189" textAnchor="middle" className="jax-sunburst-center-sub">
              full axes
            </text>
          </svg>

          {/* Framework Selector & Exact Axis Breakdown */}
          <div className="jax-sunburst-side">
            <div className="jax-fw-pills">
              {SUNBURST_FRAMEWORKS.slice()
                .reverse()
                .map((fw) => (
                  <button
                    key={fw.id}
                    type="button"
                    className={`atari-hm-pill ${hoveredFw === fw.id ? 'is-active' : ''}`}
                    onMouseEnter={() => setHoveredFw(fw.id)}
                    onClick={() => setHoveredFw(fw.id)}
                  >
                    <span className="atari-hm-swatch" style={{ background: fw.color }} />
                    {fw.name}
                  </button>
                ))}
            </div>

            <div className="jax-axis-bars">
              {SUNBURST_AXES.map((ax, idx) => {
                const pct = Math.round(activeFw.scores[idx] * 100);
                return (
                  <div key={ax.id} className="jax-axis-row">
                    <span className="jax-axis-name">{ax.label}</span>
                    <div className="atari-attr-track">
                      <div
                        className="atari-attr-fill"
                        style={{ width: `${pct}%`, background: activeFw.color }}
                      />
                    </div>
                    <span className="jax-axis-val">
                      {pct >= 90 ? 'Full' : pct >= 45 ? 'Partial' : pct > 0 ? 'Low' : 'None'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   RQ1 — 15-Game Learning Task Parity with ALE (Paper Fig. 3)
   Exact 11-checkpoint (0M..10M) PPO returns extracted from Paper Fig. 3.
   ========================================================================== */

const RQ1_STEPS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const JAX15_DATA = {
  Asteroids: {
    cat: 'Shooters',
    ocMin: 9,
    pxMin: 32,
    jax_pixel: [1038.5, 1089.6, 1127.3, 1411.2, 1620.3, 1719.0, 1749.9, 1917.5, 2118.1, 2436.2, 2718.5],
    ale: [1164.7, 1311.9, 1286.0, 1274.9, 1355.9, 1357.4, 1413.6, 1413.7, 1457.2, 1604.6, 1673.6],
    jax_oc: [1103.1, 1249.7, 1412.6, 1446.3, 1522.8, 1530.8, 1600.5, 1608.3, 1610.8, 1710.4, 1775.9],
    ocatari: null,
  },
  Beamrider: {
    cat: 'Shooters',
    ocMin: 12,
    pxMin: 43,
    jax_pixel: [621.8, 1029.2, 1211.2, 1371.4, 1529.6, 1525.4, 1582.4, 1635.8, 1649.9, 1882.8, 1959.1],
    ale: [448.9, 575.1, 674.1, 1023.9, 1273.8, 1470.6, 1860.7, 1841.0, 2048.1, 2262.8, 2394.0],
    jax_oc: [645.2, 855.1, 928.9, 1048.9, 1023.0, 1038.5, 1047.9, 1083.1, 1100.4, 1140.1, 1166.9],
    ocatari: null,
  },
  Breakout: {
    cat: 'Paddle & Ball',
    ocMin: 5,
    pxMin: 20,
    jax_pixel: [10.4, 59.4, 157.0, 257.3, 324.2, 367.9, 387.5, 407.2, 419.2, 426.7, 428.7],
    ale: [7.4, 27.8, 58.6, 123.1, 186.0, 250.2, 305.1, 342.5, 385.5, 413.7, 427.6],
    jax_oc: [3.5, 11.5, 14.4, 15.5, 16.8, 20.9, 24.6, 31.2, 34.1, 40.5, 48.3],
    ocatari: [7.3, 13.7, 19.0, 21.8, 25.3, 28.1, 35.3, 48.7, 47.3, 62.0, 72.4],
  },
  Enduro: {
    cat: 'Sports',
    ocMin: 10,
    pxMin: 30,
    jax_pixel: [2.7, 361.5, 408.9, 410.4, 783.0, 1218.1, 1233.8, 1234.5, 1235.9, 1236.1, 1236.2],
    ale: [0.3, 85.1, 270.2, 283.8, 448.0, 519.9, 587.1, 770.1, 947.6, 1074.4, 1284.7],
    jax_oc: [42.1, 949.1, 1233.2, 1232.6, 1231.8, 1230.0, 1230.0, 1230.3, 1231.8, 1232.2, 1234.5],
    ocatari: null,
  },
  Freeway: {
    cat: 'Platformers',
    ocMin: 4,
    pxMin: 19,
    jax_pixel: [14.7, 25.1, 29.7, 31.1, 31.3, 31.4, 31.7, 31.9, 32.2, 32.5, 32.7],
    ale: [14.8, 25.3, 30.4, 31.1, 31.5, 31.7, 32.0, 32.3, 32.5, 32.9, 33.1],
    jax_oc: [10.1, 18.3, 23.1, 23.4, 23.6, 23.2, 23.4, 23.6, 23.9, 24.2, 24.4],
    ocatari: [13.2, 22.3, 24.1, 25.9, 26.1, 27.6, 28.9, 29.7, 30.1, 30.9, 30.9],
  },
  Frostbite: {
    cat: 'Platformers',
    ocMin: 7,
    pxMin: 32,
    jax_pixel: [162.6, 199.8, 251.9, 287.1, 295.5, 274.5, 291.6, 726.3, 824.1, 1001.7, 1179.7],
    ale: [199.4, 258.5, 265.1, 267.7, 271.4, 281.5, 287.5, 291.6, 319.6, 617.3, 1071.9],
    jax_oc: [156.4, 175.9, 175.1, 174.5, 173.3, 174.3, 172.0, 173.1, 170.0, 169.0, 168.3],
    ocatari: [172.0, 195.1, 204.7, 205.8, 216.7, 222.0, 223.9, 230.0, 233.9, 243.1, 246.6],
  },
  Gravitar: {
    cat: 'Shooters',
    ocMin: 12,
    pxMin: 44,
    jax_pixel: [307.3, 427.5, 608.8, 715.3, 811.2, 811.0, 800.9, 807.2, 870.1, 889.1, 871.5],
    ale: [219.5, 215.7, 272.0, 313.9, 356.6, 468.4, 588.1, 654.9, 971.3, 1044.7, 1121.4],
    jax_oc: [274.9, 322.1, 407.8, 378.1, 406.9, 436.7, 406.8, 386.8, 436.9, 426.3, 396.8],
    ocatari: null,
  },
  Kangaroo: {
    cat: 'Platformers',
    ocMin: 6,
    pxMin: 26,
    jax_pixel: [92.4, 1125.8, 2764.4, 6676.2, 8714.6, 11447.2, 12905.5, 12803.0, 16243.1, 18312.0, 16126.5],
    ale: [84.6, 733.2, 1620.2, 3148.5, 4942.5, 5638.3, 6110.5, 6340.8, 6475.2, 6615.3, 6658.9],
    jax_oc: [524.4, 1303.8, 1372.6, 1832.8, 2055.3, 2243.9, 2322.6, 2401.3, 2593.3, 2874.8, 3249.7],
    ocatari: [139.8, 173.5, 262.1, 422.0, 458.7, 590.4, 735.9, 902.1, 1085.3, 1214.6, 1289.8],
  },
  MontezumaRevenge: {
    cat: 'Maze & Sparse',
    ocMin: 8,
    pxMin: 52,
    jax_pixel: [1.0, 3.3, 2.9, 4.0, 32.9, 80.2, 78.7, 77.1, 55.1, 63.3, 67.1],
    ale: [0.4, 0.2, 1.5, 0.2, 1.2, 0.5, 0.7, 0.6, 2.5, 3.3, 0.4],
    jax_oc: [1.6, 0.2, 0.0, 0.0, 0.9, 0.2, 0.9, 1.3, 0.0, 0.0, 0.0],
    ocatari: [0.0, 0.1, 0.3, 4.6, 0.1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  },
  MsPacman: {
    cat: 'Maze & Sparse',
    ocMin: 9,
    pxMin: 29,
    jax_pixel: [343.1, 505.9, 989.0, 1434.6, 1677.6, 1898.6, 2159.0, 2271.2, 2306.3, 2372.6, 2405.5],
    ale: [569.9, 697.5, 852.2, 1057.0, 1329.1, 1705.4, 1872.8, 2046.1, 2153.2, 2220.9, 2324.9],
    jax_oc: [471.1, 774.6, 836.8, 920.5, 921.9, 1009.9, 1015.6, 1111.9, 1211.2, 1273.1, 1269.5],
    ocatari: [478.0, 882.3, 702.6, 772.8, 832.6, 893.8, 821.2, 951.5, 1047.0, 969.0, 994.4],
  },
  Phoenix: {
    cat: 'Shooters',
    ocMin: 11,
    pxMin: 45,
    jax_pixel: [1109.2, 2502.0, 3036.2, 3547.0, 4362.0, 4799.6, 5540.4, 6616.9, 8914.3, 9816.1, 11399.8],
    ale: [1498.3, 3656.5, 4873.2, 5678.1, 6219.8, 7080.8, 8488.7, 9552.2, 10503.2, 12680.2, 14501.3],
    jax_oc: [617.5, 963.3, 1304.4, 1539.3, 1862.8, 2081.0, 2152.3, 2087.4, 2176.7, 2281.3, 2359.7],
    ocatari: null,
  },
  Pong: {
    cat: 'Paddle & Ball',
    ocMin: 3,
    pxMin: 18,
    jax_pixel: [-16.2, 18.4, 20.1, 20.5, 20.7, 20.8, 20.9, 20.9, 20.9, 21.0, 20.9],
    ale: [-18.6, 3.1, 13.6, 18.4, 19.3, 19.7, 19.8, 20.0, 20.1, 20.2, 20.4],
    jax_oc: [-16.6, -5.2, 7.2, 14.3, 16.1, 17.0, 17.7, 18.0, 18.6, 19.2, 19.5],
    ocatari: [-17.4, 4.6, 15.7, 16.9, 18.5, 18.6, 19.1, 19.3, 20.2, 20.2, 20.5],
  },
  Seaquest: {
    cat: 'Shooters',
    ocMin: 11,
    pxMin: 42,
    jax_pixel: [369.9, 1035.3, 1283.8, 1376.3, 1482.4, 1637.3, 1664.4, 1688.0, 1771.8, 1920.7, 2020.6],
    ale: [562.0, 818.6, 851.9, 891.9, 1019.5, 1147.5, 1190.3, 1206.4, 1216.1, 1227.1, 1237.3],
    jax_oc: [240.7, 344.2, 439.8, 544.1, 628.1, 734.8, 866.3, 1155.5, 1429.2, 1547.7, 1767.1],
    ocatari: [322.0, 495.1, 642.6, 728.7, 807.4, 827.4, 842.1, 844.6, 885.3, 900.6, 898.0],
  },
  Skiing: {
    cat: 'Sports',
    ocMin: 6,
    pxMin: 26,
    jax_pixel: [-26709.8, -29972.4, -29972.6, -29972.7, -29972.7, -29972.8, -29972.9, -29972.9, -29973.0, -29972.9, -29972.6],
    ale: [-21125.7, -22980.0, -22979.9, -22979.8, -22979.6, -22979.5, -22838.3, -19410.6, -19008.8, -18851.0, -18732.8],
    jax_oc: [-15429.0, -14261.6, -12824.0, -12946.9, -12736.6, -12916.9, -12624.3, -13112.4, -17249.6, -16999.5, -17086.9],
    ocatari: [-29954.2, -29054.1, -28341.0, -28970.2, -29921.1, -29605.5, -29937.9, -30035.1, -27448.6, -29380.3, -29257.8],
  },
  Tennis: {
    cat: 'Sports',
    ocMin: 4,
    pxMin: 21,
    jax_pixel: [-20.9, -22.1, -21.0, -20.2, -17.7, -13.4, -4.2, 0.3, 2.1, 3.0, 3.3],
    ale: [-21.9, -21.7, -19.9, -18.2, -16.1, -12.7, -16.5, -16.7, -16.0, -15.6, -16.9],
    jax_oc: [-17.7, 1.9, 2.1, 1.6, 2.7, 4.0, 3.2, 5.4, 5.8, 7.0, 7.6],
    ocatari: [-22.4, -21.3, -13.0, -21.9, -10.1, -9.1, -7.3, -5.1, -9.4, -2.7, -2.7],
  },
};

const JAX15_STDS = {
  Asteroids: {
    jax_pixel: [77.9, 125.9, 99.9, 304.9, 496.4, 622.5, 700.2, 796.2, 844.9, 1122.6, 1187.1],
    ale: [128.2, 108.4, 110.5, 109.4, 101.2, 127.9, 101.8, 104.7, 166.3, 236.4, 280.6],
    jax_oc: [81.2, 131.6, 121.0, 140.0, 116.1, 123.4, 141.1, 129.0, 146.6, 155.0, 166.8],
  },
  Beamrider: {
    jax_pixel: [51.9, 106.4, 85.0, 76.8, 112.1, 94.0, 94.1, 96.7, 122.1, 141.1, 121.7],
    ale: [32.2, 35.6, 106.8, 154.3, 276.3, 324.4, 371.1, 342.0, 353.7, 381.8, 325.2],
    jax_oc: [39.7, 59.9, 60.2, 71.8, 56.3, 85.6, 69.8, 104.2, 72.8, 116.7, 66.4],
  },
  Breakout: {
    jax_pixel: [1.7, 13.9, 40.9, 46.8, 35.7, 28.2, 25.5, 13.7, 10.4, 4.1, 2.6],
    ale: [1.0, 6.4, 16.2, 33.6, 32.0, 36.8, 30.5, 21.1, 24.9, 20.0, 16.7],
    jax_oc: [1.6, 2.8, 3.9, 3.3, 4.0, 5.0, 4.7, 5.9, 5.7, 5.6, 9.1],
    ocatari: [1.8, 2.5, 3.5, 5.2, 5.8, 8.6, 8.2, 13.9, 11.3, 17.2, 12.4],
  },
  Enduro: {
    jax_pixel: [5.6, 546.2, 581.5, 582.2, 443.5, 21.4, 5.5, 3.7, 5.1, 6.4, 2.9],
    ale: [0.4, 33.4, 57.1, 40.6, 65.9, 68.5, 67.5, 65.5, 113.9, 112.9, 125.5],
    jax_oc: [57.1, 445.6, 2.9, 2.9, 3.1, 3.0, 2.4, 2.9, 3.0, 2.9, 2.9],
  },
  Freeway: {
    jax_pixel: [2.7, 2.2, 0.8, 0.4, 0.3, 0.2, 0.3, 0.4, 0.5, 0.2, 0.1],
    ale: [1.6, 2.1, 0.6, 0.3, 0.3, 0.4, 0.2, 0.2, 0.2, 0.3, 0.3],
    jax_oc: [9.2, 8.1, 0.6, 0.8, 0.9, 0.7, 0.7, 0.8, 0.9, 0.9, 0.6],
    ocatari: [5.0, 1.2, 0.9, 0.8, 0.8, 1.3, 0.6, 1.2, 0.8, 0.7, 0.5],
  },
  Frostbite: {
    jax_pixel: [6.1, 21.2, 35.8, 34.7, 47.8, 31.8, 56.8, 628.8, 711.9, 848.1, 812.8],
    ale: [9.0, 5.2, 3.2, 2.4, 4.1, 8.1, 13.2, 11.7, 57.6, 553.2, 1098.5],
    jax_oc: [10.8, 7.7, 7.8, 9.8, 8.2, 9.1, 6.4, 6.4, 2.2, 2.5, 2.9],
    ocatari: [29.0, 13.0, 11.4, 13.8, 11.6, 11.9, 9.5, 9.9, 9.5, 12.2, 8.9],
  },
  Gravitar: {
    jax_pixel: [61.8, 94.5, 66.7, 77.4, 55.2, 54.4, 35.8, 47.1, 69.8, 86.7, 66.1],
    ale: [56.9, 70.1, 59.6, 88.5, 117.4, 177.8, 240.2, 241.2, 525.1, 589.6, 630.9],
    jax_oc: [65.1, 82.4, 83.0, 77.1, 62.3, 94.7, 75.6, 71.6, 66.1, 75.5, 55.1],
  },
  Kangaroo: {
    jax_pixel: [93.9, 292.2, 1704.2, 3989.0, 3059.8, 2655.8, 1882.2, 3208.8, 3572.6, 6377.4, 2687.2],
    ale: [46.5, 408.9, 634.5, 2249.3, 4421.6, 5188.8, 5015.3, 5243.6, 5279.7, 5494.9, 5522.9],
    jax_oc: [293.2, 161.6, 178.4, 420.8, 413.1, 363.6, 397.6, 341.9, 391.2, 593.8, 613.7],
    ocatari: [103.5, 132.6, 148.2, 124.3, 96.9, 108.6, 183.4, 258.0, 253.6, 312.9, 311.7],
  },
  MontezumaRevenge: {
    jax_pixel: [1.6, 4.9, 4.6, 6.0, 54.5, 122.2, 115.1, 113.4, 75.2, 76.1, 43.0],
    ale: [0.6, 0.3, 2.5, 0.3, 1.6, 1.0, 1.1, 0.9, 3.8, 5.2, 0.6],
    jax_oc: [2.6, 0.7, 0.0, 0.1, 1.4, 0.4, 1.7, 1.9, 0.0, 0.0, 0.0],
    ocatari: [0.0, 0.0, 0.7, 7.6, 0.2, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  },
  MsPacman: {
    jax_pixel: [52.4, 123.4, 162.4, 250.0, 207.2, 146.1, 159.7, 147.5, 124.7, 156.8, 127.2],
    ale: [64.5, 79.4, 87.4, 179.6, 154.9, 154.2, 141.2, 119.1, 161.5, 173.2, 215.8],
    jax_oc: [51.8, 170.6, 155.3, 146.8, 152.7, 154.6, 166.7, 142.0, 113.0, 128.6, 93.1],
    ocatari: [174.6, 219.3, 228.9, 324.6, 369.6, 353.1, 293.5, 398.8, 572.2, 503.2, 457.4],
  },
  Phoenix: {
    jax_pixel: [245.7, 484.5, 390.1, 551.0, 811.9, 677.2, 1237.4, 1594.1, 3043.7, 3415.2, 4579.7],
    ale: [249.6, 597.5, 464.8, 577.0, 680.0, 1041.8, 1353.7, 1481.9, 1217.7, 1334.4, 1269.8],
    jax_oc: [147.7, 196.8, 402.4, 315.2, 288.1, 396.2, 339.9, 398.2, 309.6, 382.6, 282.8],
  },
  Pong: {
    jax_pixel: [1.9, 1.5, 0.3, 0.3, 0.2, 0.2, 0.1, 0.1, 0.1, 0.1, 0.1],
    ale: [1.0, 10.9, 5.4, 1.2, 0.7, 0.5, 0.5, 0.4, 0.4, 0.4, 0.3],
    jax_oc: [0.8, 2.7, 3.9, 2.0, 1.3, 1.1, 1.1, 0.8, 0.8, 0.7, 0.4],
    ocatari: [2.2, 11.2, 3.1, 2.7, 1.7, 1.8, 1.3, 1.4, 0.8, 0.8, 0.6],
  },
  Seaquest: {
    jax_pixel: [51.8, 142.8, 92.6, 96.3, 164.6, 179.2, 200.2, 255.2, 194.0, 88.5, 72.1],
    ale: [33.2, 25.8, 18.9, 49.0, 209.5, 372.6, 407.8, 414.5, 416.1, 415.5, 417.4],
    jax_oc: [30.6, 59.3, 67.5, 75.4, 71.9, 82.3, 105.9, 164.2, 173.9, 119.6, 105.5],
    ocatari: [79.1, 120.0, 111.7, 107.1, 65.9, 70.7, 91.1, 89.1, 61.1, 50.9, 50.9],
  },
  Skiing: {
    jax_pixel: [919.7, 4.5, 3.6, 2.5, 3.2, 3.6, 3.4, 3.6, 2.8, 3.3, 2.9],
    ale: [7922.1, 9833.5, 9834.2, 9834.0, 9836.0, 9835.3, 9904.0, 8818.5, 8601.8, 8619.6, 8587.8],
    jax_oc: [4495.3, 3487.9, 4976.8, 4900.9, 4978.7, 5431.3, 5542.9, 6265.4, 10487.7, 10464.0, 10560.6],
    ocatari: [0.0, 1902.2, 2140.8, 1531.7, 1157.0, 599.8, 164.6, 117.8, 3154.7, 972.4, 972.4],
  },
  Tennis: {
    jax_pixel: [0.2, 0.5, 1.4, 2.3, 3.2, 6.8, 13.6, 15.6, 16.5, 17.2, 17.4],
    ale: [0.1, 1.6, 2.9, 2.4, 2.4, 3.1, 5.7, 8.1, 5.9, 7.2, 5.2],
    jax_oc: [0.9, 1.8, 2.1, 1.4, 2.4, 1.8, 1.2, 1.4, 1.2, 1.9, 0.9],
    ocatari: [0.0, 2.1, 5.5, 1.6, 7.4, 8.4, 4.6, 4.1, 6.6, 1.2, 1.2],
  },
};

const RQ1_SERIES = [
  { key: 'jax_pixel', label: 'JAXtari-Pixel', color: COLORS.orange, dash: '' },
  { key: 'ale', label: 'ALE (Original)', color: COLORS.emerald, dash: '' },
  { key: 'jax_oc', label: 'JAXtari-OC', color: COLORS.cobalt, dash: '' },
  { key: 'ocatari', label: 'OCAtari', color: COLORS.violet, dash: '5 3' },
];

export function JaxatariRQ1ParityChart() {
  const [tab, setTab] = useState('curves');
  const [game, setGame] = useState('Breakout');
  const [probeIdx, setProbeIdx] = useState(10);
  const [showStd, setShowStd] = useState(true);
  const [hidden, setHidden] = useState({});

  const gData = JAX15_DATA[game];
  const gStds = useMemo(() => JAX15_STDS[game] || {}, [game]);
  const gameNames = Object.keys(JAX15_DATA);

  const toggleSeries = (key) => {
    setHidden((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Compute chart y-bounds including exact ± std bands
  const { yMin, yMax, yTicks } = useMemo(() => {
    const vals = [];
    RQ1_SERIES.forEach((s) => {
      if (!hidden[s.key] && gData[s.key]) {
        const arr = gData[s.key];
        const stArr = showStd ? gStds[s.key] : null;
        arr.forEach((v, i) => {
          const sd = stArr ? stArr[i] || 0 : 0;
          vals.push(v - sd, v + sd);
        });
      }
    });
    if (!vals.length) return { yMin: 0, yMax: 100, yTicks: [0, 50, 100] };
    let lo = Math.min(...vals);
    let hi = Math.max(...vals);
    if (lo === hi) {
      lo -= 1;
      hi += 1;
    }
    const pad = (hi - lo) * 0.08;
    const minV = lo >= 0 ? Math.max(0, lo - pad) : lo - pad;
    const maxV = hi + pad;
    const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => minV + t * (maxV - minV));
    return { yMin: minV, yMax: maxV, yTicks: ticks };
  }, [gData, gStds, hidden, showStd]);

  const W = 740;
  const H = 290;
  const padL = 62;
  const padR = 24;
  const padT = 18;
  const padB = 38;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const xPos = (i) => padL + (i / 10) * plotW;
  const yPos = (v) => padT + plotH - ((v - yMin) / Math.max(1e-6, yMax - yMin)) * plotH;

  const handleSvgMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * W;
    const idx = Math.round(((relX - padL) / plotW) * 10);
    setProbeIdx(Math.max(0, Math.min(10, idx)));
  };

  const fmtMeanStd = (mean, std) =>
    std != null ? `${fmtScore(mean)} ± ${fmtScore(std)}` : fmtScore(mean);

  return (
    <ChartCard
      takeaway="JAXAtari reproduces standard ALE learning dynamics closely across the 15-game benchmark suite, validating it as a faithful RL testbed."
      title="RQ1 · Learning Task Parity across JAXtari-15 vs. ALE & OCAtari (Paper Fig. 3)"
      subtitle="PPO learning curves over 10M environment steps (mean ± std across 3 seeds). Click any game to inspect trajectories or toggle ±1σ bands."
      tabs={[
        { id: 'curves', label: 'Per-Game Learning Curves' },
        { id: 'table', label: 'All-15 Final Return Table' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'curves' ? (
          <>
            {RQ1_SERIES.map((s) => {
              const unavailable = s.key === 'ocatari' && !gData.ocatari;
              const isOff = Boolean(hidden[s.key]) || unavailable;
              return (
                <button
                  key={s.key}
                  type="button"
                  disabled={unavailable}
                  className={`sci-legend-pill ${isOff ? 'is-hidden' : ''}`}
                  onClick={() => toggleSeries(s.key)}
                >
                  <span className="sci-legend-swatch" style={{ background: s.color }} />
                  {s.label}
                  {unavailable ? ' (unsupported)' : ''}
                </button>
              );
            })}
            <button
              type="button"
              className={`sci-legend-pill ${showStd ? '' : 'is-hidden'}`}
              onClick={() => setShowStd((v) => !v)}
            >
              ±1σ Std Bands
            </button>
          </>
        ) : null
      }
      readout={
        tab === 'curves' ? (
          <>
            <strong>{game}</strong> ({gData.cat}) at <strong>{RQ1_STEPS[probeIdx]}M steps</strong>:{' '}
            JAXtari-Pixel <strong>{fmtMeanStd(gData.jax_pixel[probeIdx], gStds.jax_pixel?.[probeIdx])}</strong> · ALE{' '}
            <strong>{fmtMeanStd(gData.ale[probeIdx], gStds.ale?.[probeIdx])}</strong> · JAXtari-OC{' '}
            <strong>{fmtMeanStd(gData.jax_oc[probeIdx], gStds.jax_oc?.[probeIdx])}</strong>
            {gData.ocatari ? (
              <>
                {' '}
                · OCAtari <strong>{fmtMeanStd(gData.ocatari[probeIdx], gStds.ocatari?.[probeIdx])}</strong>
              </>
            ) : (
              ' · OCAtari unsupported'
            )}
            .
          </>
        ) : (
          <>
            <strong>Parity Summary (10M mean ± std, 3 seeds):</strong> Pixel PPO in JAXtari matches ALE learning trajectories and difficulty rankings across all 15 games while natively supplying OC states even on the 5 games missing from OCAtari.
          </>
        )
      }
    >
      {tab === 'curves' ? (
        <div className="jax-rq1-wrap">
          <div className="jax-game-chip-row">
            {gameNames.map((g) => (
              <button
                key={g}
                type="button"
                className={`jax-game-chip ${game === g ? 'is-active' : ''}`}
                onClick={() => {
                  setGame(g);
                  setProbeIdx(10);
                }}
              >
                {g === 'MontezumaRevenge' ? 'Montezuma' : g}
                {!JAX15_DATA[g].ocatari ? '*' : ''}
              </button>
            ))}
          </div>

          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="sci-svg-responsive"
            onMouseMove={handleSvgMove}
            role="img"
            aria-label={`PPO learning curves with ±1 std bands on ${game} comparing JAXtari-Pixel, ALE, JAXtari-OC, and OCAtari`}
          >
            {/* Grid lines & Y ticks */}
            {yTicks.map((tv, i) => {
              const py = yPos(tv);
              return (
                <g key={i}>
                  <line x1={padL} y1={py} x2={W - padR} y2={py} className="sci-grid-line" />
                  <text x={padL - 8} y={py + 3.5} textAnchor="end" className="sci-tick-lbl">
                    {fmtScore(tv)}
                  </text>
                </g>
              );
            })}

            {/* X ticks */}
            {[0, 2, 4, 6, 8, 10].map((m) => (
              <g key={m}>
                <line x1={xPos(m)} y1={padT} x2={xPos(m)} y2={H - padB} className="sci-grid-line" opacity="0.45" />
                <text x={xPos(m)} y={H - padB + 16} textAnchor="middle" className="sci-tick-lbl">
                  {m}M
                </text>
              </g>
            ))}
            <text x={padL + plotW / 2} y={H - 5} textAnchor="middle" className="sci-axis-lbl">
              Environment Steps
            </text>

            {/* Shaded ±1σ std ribbons */}
            {showStd &&
              RQ1_SERIES.map((s) => {
                const arr = gData[s.key];
                const stArr = gStds[s.key];
                if (!arr || !stArr || hidden[s.key]) return null;
                const upper = arr.map((v, i) => `${xPos(i).toFixed(1)},${yPos(v + (stArr[i] || 0)).toFixed(1)}`);
                const lower = arr
                  .map((v, i) => `${xPos(i).toFixed(1)},${yPos(v - (stArr[i] || 0)).toFixed(1)}`)
                  .reverse();
                const polyD = `M ${upper.join(' L ')} L ${lower.join(' L ')} Z`;
                return <path key={`std-${s.key}`} d={polyD} fill={s.color} fillOpacity="0.14" />;
              })}

            {/* Probe line */}
            <line
              x1={xPos(probeIdx)}
              y1={padT}
              x2={xPos(probeIdx)}
              y2={H - padB}
              stroke="var(--text-subtle)"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />

            {/* Mean Curves */}
            {RQ1_SERIES.map((s) => {
              const arr = gData[s.key];
              if (!arr || hidden[s.key]) return null;
              const d = arr
                .map((v, i) => `${i === 0 ? 'M' : 'L'} ${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`)
                .join(' ');
              const pv = arr[probeIdx];
              return (
                <g key={s.key}>
                  <path
                    d={d}
                    fill="none"
                    stroke={s.color}
                    strokeWidth="2.4"
                    strokeDasharray={s.dash || undefined}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx={xPos(probeIdx)}
                    cy={yPos(pv)}
                    r="4.4"
                    fill={s.color}
                    stroke="var(--bg-elevated)"
                    strokeWidth="1.6"
                  />
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <div className="jax-table-wrap">
          <table className="jax-parity-table">
            <thead>
              <tr>
                <th>Game</th>
                <th>Category</th>
                <th className="num">JAXtari-Pixel (10M)</th>
                <th className="num">ALE (10M)</th>
                <th className="num">JAXtari-OC (10M)</th>
                <th className="num">OCAtari (10M)</th>
              </tr>
            </thead>
            <tbody>
              {gameNames.map((g) => {
                const row = JAX15_DATA[g];
                const sdRow = JAX15_STDS[g] || {};
                return (
                  <tr
                    key={g}
                    className={game === g ? 'is-selected' : ''}
                    onClick={() => {
                      setGame(g);
                      setTab('curves');
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    <td>
                      <strong>{g === 'MontezumaRevenge' ? "Montezuma’s Revenge" : g}</strong>
                    </td>
                    <td className="muted">{row.cat}</td>
                    <td className="num" style={{ color: COLORS.orange }}>
                      <strong>{fmtMeanStd(row.jax_pixel[10], sdRow.jax_pixel?.[10])}</strong>
                    </td>
                    <td className="num" style={{ color: COLORS.emerald }}>
                      {fmtMeanStd(row.ale[10], sdRow.ale?.[10])}
                    </td>
                    <td className="num" style={{ color: COLORS.cobalt }}>
                      <strong>{fmtMeanStd(row.jax_oc[10], sdRow.jax_oc?.[10])}</strong>
                    </td>
                    <td className="num muted">
                      {row.ocatari ? fmtMeanStd(row.ocatari[10], sdRow.ocatari?.[10]) : 'N/A'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   RQ2 — Throughput Scaling & 100M-Step Wall-Clock Time (Paper Figs. 4, 8, 9)
   Exact extracted vector PDF curves for 15-game avg, Pong 1M envs, & A100 mins.
   ========================================================================== */

const AVG_SPS_SERIES = [
  {
    id: 'jax_oc',
    label: 'JAXtari-OC',
    color: COLORS.cobalt,
    pts: [
      [0, 1730], [3, 10461], [5, 43735], [6, 74125], [7, 146404], [8, 290494],
      [9, 566178], [10, 1074807], [11, 2337052], [12, 3858133], [13, 6930973],
      [14, 12679335], [15, 19438886], [16, 28175617],
    ],
  },
  {
    id: 'jax_px',
    label: 'JAXtari-Pixel',
    color: COLORS.orange,
    pts: [
      [0, 1263], [3, 7793], [5, 33269], [6, 56714], [7, 106235], [8, 202860],
      [9, 363808], [10, 627334], [11, 1138958], [12, 1309142], [13, 1705626],
      [14, 1958729], [15, 2113488], [16, 2205509],
    ],
  },
  {
    id: 'ale_vec',
    label: 'ALE-VectorEnv',
    color: COLORS.emerald,
    pts: [
      [0, 6359], [3, 44228], [5, 95827], [7, 249161], [8, 249772],
      [10, 235880], [11, 245352], [12, 144862], [13, 371272],
    ],
  },
  {
    id: 'envpool',
    label: 'EnvPool',
    color: COLORS.pink,
    pts: [
      [0, 6804], [3, 37668], [5, 90860], [6, 151789], [7, 190442], [8, 239110],
      [9, 257246], [10, 281733], [11, 204006], [12, 210564], [13, 212722],
      [14, 213124], [15, 239846],
    ],
  },
  {
    id: 'gym_ale',
    label: 'Gym-ALE',
    color: COLORS.amber,
    pts: [[0, 1394], [3, 1394], [5, 1339], [7, 1335], [8, 1385], [10, 1374]],
  },
];

const PONG_SPS_SERIES = [
  {
    id: 'jax_oc',
    label: 'JAXtari-OC (→ 479M SPS)',
    color: COLORS.cobalt,
    pts: [
      [0, 4847], [3, 32622], [5, 121225], [7, 424017], [8, 852003], [10, 3315269],
      [11, 6563705], [12, 13214908], [13, 9268232], [14, 46511256], [15, 90810935],
      [16, 148915866], [17, 282526964], [18, 429860653], [19, 455805161], [20, 479303004],
    ],
  },
  {
    id: 'jax_px',
    label: 'JAXtari-Pixel (→ 8.21M SPS)',
    color: COLORS.orange,
    pts: [
      [0, 3962], [3, 25242], [5, 99497], [7, 350198], [8, 282343], [10, 2216940],
      [11, 3619391], [12, 4699563], [13, 5911139], [14, 6805633], [15, 7528528],
      [16, 7904378], [17, 8119195], [18, 8209133],
    ],
  },
  {
    id: 'ale_vec',
    label: 'ALE-VectorEnv',
    color: COLORS.emerald,
    pts: [
      [0, 6918], [3, 46566], [5, 104518], [7, 259166], [8, 255758],
      [10, 199036], [11, 303897], [12, 261528], [13, 396679],
    ],
  },
  {
    id: 'envpool',
    label: 'EnvPool',
    color: COLORS.pink,
    pts: [
      [0, 6800], [3, 37653], [5, 90828], [6, 151741], [7, 190386], [8, 239042],
      [9, 257174], [10, 281656], [11, 203946], [12, 210503], [13, 212660],
      [14, 213062], [15, 239778],
    ],
  },
  {
    id: 'gym_ale',
    label: 'Gym-ALE',
    color: COLORS.amber,
    pts: [[0, 1480], [3, 1317], [5, 1369], [7, 1324], [8, 1400], [10, 1425]],
  },
];

const WALLCLOCK_GAMES = Object.entries(JAX15_DATA)
  .map(([name, d]) => ({
    name: name === 'MontezumaRevenge' ? 'Montezuma' : name,
    ocMin: d.ocMin,
    pxMin: d.pxMin,
  }))
  .sort((a, b) => a.pxMin - b.pxMin);

// Exact cross-game IQR [Q1, Q3] across the 15 JAXtari-15 games (from Appendix Fig. app:grid_throughput_scaling)
const AVG_SPS_IQR = {
  jax_oc: [
    [0, 632, 2697], [3, 3261, 17918], [5, 12064, 98257], [6, 22317, 124571], [7, 44106, 260391],
    [8, 86467, 524185], [9, 167000, 1040000], [10, 327000, 1890000], [11, 592000, 5310000],
    [12, 1120000, 7110000], [13, 1920000, 11890000], [14, 2740000, 20840000],
    [15, 3530000, 23480000], [16, 4490000, 25630000],
  ],
  jax_px: [
    [0, 566, 1440], [3, 2653, 13720], [5, 9154, 77965], [6, 18371, 100407], [7, 34127, 201852],
    [8, 59853, 373899], [9, 109000, 677000], [10, 178000, 1140000], [11, 113000, 2880000],
    [12, 405000, 2170000], [13, 507000, 2660000], [14, 511000, 3440000],
    [15, 539000, 3650000], [16, 574000, 3730000],
  ],
};

export function JaxatariRQ2ThroughputChart() {
  const [tab, setTab] = useState('avg');
  const [probeExp, setProbeExp] = useState(16);
  const [hoveredGame, setHoveredGame] = useState('Pong');
  const [showIqr, setShowIqr] = useState(true);

  const isPong = tab === 'pong';
  const series = isPong ? PONG_SPS_SERIES : AVG_SPS_SERIES;
  const maxExp = isPong ? 20 : 16;
  const clampedExp = Math.min(probeExp, maxExp);
  const yExps = isPong ? [3, 4, 5, 6, 7, 8, 9] : [3, 4, 5, 6, 7, 8];
  const minLogY = 2.8;
  const maxLogY = isPong ? 8.9 : 7.8;

  const W = 740;
  const H = 310;
  const padL = 62;
  const padR = 26;
  const padT = 18;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xPos = (exp) => padL + (exp / maxExp) * plotW;
  const yPos = (sps) => {
    const ly = Math.log10(Math.max(100, sps));
    return padT + plotH - ((ly - minLogY) / (maxLogY - minLogY)) * plotH;
  };

  const valAtExp = (pts, exp) => {
    const exact = pts.find(([e]) => e === exp);
    if (exact) return exact[1];
    // Find nearest point within ±1 exponent if within series span
    if (exp < pts[0][0] || exp > pts[pts.length - 1][0]) return null;
    for (let i = 0; i < pts.length - 1; i += 1) {
      if (pts[i][0] <= exp && pts[i + 1][0] >= exp) {
        const t = (exp - pts[i][0]) / (pts[i + 1][0] - pts[i][0]);
        return 10 ** (Math.log10(pts[i][1]) * (1 - t) + Math.log10(pts[i + 1][1]) * t);
      }
    }
    return null;
  };

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * W;
    const exp = Math.round(((relX - padL) / plotW) * maxExp);
    setProbeExp(Math.max(0, Math.min(maxExp, exp)));
  };

  const wcActive = WALLCLOCK_GAMES.find((g) => g.name === hoveredGame) || WALLCLOCK_GAMES[0];

  return (
    <ChartCard
      takeaway="Vectorizing thousands of environments natively on GPU reaches up to 479M steps/sec—turning week-long alignment sweeps into minutes."
      title="RQ2 · Accelerator-Native Throughput Scaling & 100M-Step Wall-Clock Time (Figs. 4, 8, 9)"
      subtitle="Single NVIDIA A100-40GB GPU (JAXtari) vs. 2× AMD EPYC 7742 128-core CPUs (ALE-VectorEnv, EnvPool, Gym-ALE). Hover to scrub parallel environments."
      tabs={[
        { id: 'avg', label: '15-Game Avg SPS' },
        { id: 'pong', label: 'Pong to 1M Envs' },
        { id: 'wallclock', label: '100M-Step Time (A100)' },
      ]}
      activeTab={tab}
      onTabChange={(next) => {
        setTab(next);
        if (next === 'pong') setProbeExp(20);
        if (next === 'avg') setProbeExp(16);
      }}
      legend={
        tab !== 'wallclock' ? (
          <>
            {series.map((s) => (
              <span key={s.id} className="sci-legend-pill">
                <span className="sci-legend-swatch" style={{ background: s.color }} />
                {s.label}
              </span>
            ))}
            {!isPong && (
              <button
                type="button"
                className={`sci-legend-pill ${showIqr ? '' : 'is-hidden'}`}
                onClick={() => setShowIqr((v) => !v)}
              >
                Cross-Game IQR [Q1–Q3]
              </button>
            )}
          </>
        ) : (
          <>
            <span className="sci-legend-pill">
              <span className="sci-legend-swatch" style={{ background: COLORS.cobalt }} />
              JAXtari-OC (8,192 envs · mean 7.8 ± 3.1m · IQR 5–11m)
            </span>
            <span className="sci-legend-pill">
              <span className="sci-legend-swatch" style={{ background: COLORS.orange }} />
              JAXtari-Pixel (2,048 envs · mean 31.9 ± 10.9m · IQR 21–43m)
            </span>
          </>
        )
      }
      readout={
        tab !== 'wallclock' ? (
          <>
            <strong>
              2<sup>{clampedExp}</sup> = {(2 ** clampedExp).toLocaleString('en-US')} parallel envs:
            </strong>{' '}
            {series
              .map((s) => {
                const v = valAtExp(s.pts, clampedExp);
                if (v == null) return null;
                let extra = '';
                if (!isPong && AVG_SPS_IQR[s.id]) {
                  const lo = valAtExp(AVG_SPS_IQR[s.id].map(([e, q1]) => [e, q1]), clampedExp);
                  const hi = valAtExp(AVG_SPS_IQR[s.id].map(([e, , q3]) => [e, q3]), clampedExp);
                  if (lo != null && hi != null) extra = ` [IQR ${fmtSps(lo)}–${fmtSps(hi)}]`;
                }
                return `${s.label.split(' ')[0]} ${fmtSps(v)}${extra} SPS`;
              })
              .filter(Boolean)
              .join(' · ')}
            {clampedExp >= 16 && !isPong
              ? ' — JAXtari-OC reaches 76× ALE-VectorEnv peak (371k SPS) and 100× EnvPool peak (282k SPS)!'
              : ''}
            {clampedExp >= 20 && isPong
              ? ' — Pong scales to 1,048,576 parallel environments at 479.3M SPS on a single A100!'
              : ''}
          </>
        ) : (
          <>
            <strong>{wcActive.name} (100M PPO steps, 1× A100):</strong>{' '}
            Object-Centric finishes in <strong>{wcActive.ocMin} min</strong> ({(wcActive.pxMin / wcActive.ocMin).toFixed(1)}× faster) vs. Pixel CNN in{' '}
            <strong>{wcActive.pxMin} min</strong> — across all 15 games: OC <strong>7.8 ± 3.1 min</strong> (median 8m, IQR 5–11m, range 3–12m) vs. Pixel <strong>31.9 ± 10.9 min</strong> (median 30m, IQR 21–43m, range 18–52m).
          </>
        )
      }
    >
      {tab !== 'wallclock' ? (
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="sci-svg-responsive"
          onMouseMove={handleMove}
          role="img"
          aria-label="Log-log throughput scaling in steps per second across parallel environments"
        >
          {/* Y log grid */}
          {yExps.map((e) => {
            const val = 10 ** e;
            const py = yPos(val);
            if (py < padT - 4 || py > H - padB + 4) return null;
            return (
              <g key={e}>
                <line x1={padL} y1={py} x2={W - padR} y2={py} className="sci-grid-line" />
                <text x={padL - 8} y={py + 3.5} textAnchor="end" className="sci-tick-lbl">
                  {fmtSps(val)}
                </text>
              </g>
            );
          })}

          {/* X power-of-2 ticks */}
          {(isPong ? [0, 4, 8, 10, 12, 14, 16, 18, 20] : [0, 2, 4, 6, 8, 10, 12, 14, 16]).map((e) => (
            <g key={e}>
              <line x1={xPos(e)} y1={padT} x2={xPos(e)} y2={H - padB} className="sci-grid-line" opacity="0.45" />
              <text x={xPos(e)} y={H - padB + 17} textAnchor="middle" className="sci-tick-lbl">
                2^{e}
              </text>
            </g>
          ))}
          <text x={padL + plotW / 2} y={H - 6} textAnchor="middle" className="sci-axis-lbl">
            Number of Parallel Environments (log₂)
          </text>
          <text
            x={14}
            y={padT + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 14 ${padT + plotH / 2})`}
            className="sci-axis-lbl"
          >
            Throughput (SPS, log₁₀)
          </text>

          {/* Peak CPU ceiling reference line */}
          <line
            x1={padL}
            y1={yPos(371272)}
            x2={W - padR}
            y2={yPos(371272)}
            stroke={COLORS.emerald}
            strokeWidth="1"
            strokeDasharray="4 4"
            opacity="0.55"
          />
          <text
            x={W - padR - 4}
            y={yPos(371272) - 5}
            textAnchor="end"
            className="sci-annot-lbl"
            fill={COLORS.emerald}
          >
            CPU ceiling (~371k SPS)
          </text>

          {/* Probe cursor */}
          <line
            x1={xPos(clampedExp)}
            y1={padT}
            x2={xPos(clampedExp)}
            y2={H - padB}
            stroke="var(--text-subtle)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />

          {/* Shaded cross-game IQR [Q1, Q3] ribbons for 15-game average throughput */}
          {!isPong &&
            showIqr &&
            ['jax_oc', 'jax_px'].map((sid) => {
              const iqrPts = AVG_SPS_IQR[sid];
              const col = sid === 'jax_oc' ? COLORS.cobalt : COLORS.orange;
              const upper = iqrPts.map(([e, , q3]) => `${xPos(e).toFixed(1)},${yPos(q3).toFixed(1)}`);
              const lower = [...iqrPts].reverse().map(([e, q1]) => `${xPos(e).toFixed(1)},${yPos(q1).toFixed(1)}`);
              return <path key={`iqr-${sid}`} d={`M ${upper.join(' L ')} L ${lower.join(' L ')} Z`} fill={col} fillOpacity="0.13" />;
            })}

          {/* Series curves */}
          {series.map((s) => {
            const d = s.pts
              .map(([e, v], i) => `${i === 0 ? 'M' : 'L'} ${xPos(e).toFixed(1)},${yPos(v).toFixed(1)}`)
              .join(' ');
            const pv = valAtExp(s.pts, clampedExp);
            return (
              <g key={s.id}>
                <path
                  d={d}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={s.id.startsWith('jax') ? 2.8 : 2.1}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {s.pts.map(([e, v], idx) => (
                  <circle key={idx} cx={xPos(e)} cy={yPos(v)} r="2.7" fill={s.color} />
                ))}
                {pv != null && (
                  <circle
                    cx={xPos(clampedExp)}
                    cy={yPos(pv)}
                    r="5"
                    fill={s.color}
                    stroke="var(--bg-elevated)"
                    strokeWidth="1.8"
                  />
                )}
              </g>
            );
          })}
        </svg>
      ) : (
        <svg
          viewBox="0 0 740 368"
          className="sci-svg-responsive"
          role="img"
          aria-label="Wall-clock minutes to train 100M PPO steps across 15 JAXtari games on a single A100 GPU"
        >
          {/* Vertical minute grid */}
          {[0, 10, 20, 30, 40, 50, 60].map((m) => {
            const x = 112 + (m / 60) * 560;
            return (
              <g key={m}>
                <line x1={x} y1={22} x2={x} y2={334} className="sci-grid-line" />
                <text x={x} y={352} textAnchor="middle" className="sci-tick-lbl">
                  {m}m
                </text>
              </g>
            );
          })}

          {/* 17 min OC budget dashed guide */}
          <line
            x1={112 + (17 / 60) * 560}
            y1={22}
            x2={112 + (17 / 60) * 560}
            y2={334}
            stroke={COLORS.cobalt}
            strokeWidth="1.2"
            strokeDasharray="4 3"
            opacity="0.75"
          />
          <text
            x={112 + (17 / 60) * 560}
            y={14}
            textAnchor="middle"
            className="sci-annot-lbl"
            fill={COLORS.cobalt}
            style={{ fontWeight: 700 }}
          >
            All OC &lt; 17m
          </text>

          {WALLCLOCK_GAMES.map((g, i) => {
            const y = 30 + i * 20;
            const isHov = hoveredGame === g.name;
            const ocW = (g.ocMin / 60) * 560;
            const pxW = (g.pxMin / 60) * 560;
            return (
              <g
                key={g.name}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoveredGame(g.name)}
              >
                {isHov && (
                  <rect x="6" y={y - 2} width="728" height="19" rx="3" fill="var(--accent-soft)" />
                )}
                <text
                  x="104"
                  y={y + 11}
                  textAnchor="end"
                  className="sci-tick-lbl"
                  style={{ fontWeight: isHov ? 700 : 500, fill: isHov ? 'var(--text)' : undefined }}
                >
                  {g.name}
                </text>
                {/* Pixel bar (bottom) */}
                <rect x="112" y={y + 7} width={pxW} height="6.5" rx="1.5" fill={COLORS.orange} opacity="0.88" />
                {/* OC bar (top) */}
                <rect x="112" y={y} width={ocW} height="6.5" rx="1.5" fill={COLORS.cobalt} />
                <text x={118 + pxW} y={y + 12} className="sci-annot-lbl">
                  {g.ocMin}m / {g.pxMin}m
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   RQ3 — Zero-Shot Modification Robustness & Shortcut Probing (Paper Fig. 5 & 11)
   ========================================================================== */

const RQ3_HIGHLIGHTS = [
  { game: 'Breakout', mod: 'ball color', kind: 'Visual', oc: 0.0, oc_ci: [-0.29, 0.28], pixel: -0.86, pixel_ci: [-0.9, -0.81], note: 'Pure visual shortcut: changing only ball hue destroys Pixel PPO (−86%) while OC is untouched (0%).' },
  { game: 'Kangaroo', mod: 'tanks', kind: 'Visual', oc: 0.0, oc_ci: [-0.21, 0.51], pixel: -0.95, pixel_ci: [-0.97, -0.93], note: 'Sprite swap (monkeys → tanks) collapses Pixel PPO (−95%) while OC maintains base return (0%).' },
  { game: 'Seaquest', mod: 'mines', kind: 'Visual', oc: 0.0, oc_ci: [-0.29, 0.39], pixel: -0.62, pixel_ci: [-0.67, -0.55], note: 'Visual swap on enemies causes a −62% Pixel drop vs. 0% on OC.' },
  { game: 'Kangaroo', mod: 'no danger', kind: 'Simplification', oc: -1.0, oc_ci: [-1.0, -1.0], pixel: -1.0, pixel_ci: [-1.0, -1.0], note: 'Removing enemies causes total collapse (−100%) on BOTH agents: policies farm enemies instead of climbing!' },
  { game: 'Kangaroo', mod: 'spawn 2nd floor', kind: 'Simplification', oc: -0.87, oc_ci: [-0.87, -0.76], pixel: -0.91, pixel_ci: [-0.93, -0.89], note: 'Starting closer to the joey breaks both agents (−87% / −91%), revealing brittle trajectory memorization.' },
  { game: 'Pong', mod: 'lazy enemy', kind: 'Shortcut', oc: -0.48, oc_ci: [-0.58, -0.36], pixel: -0.17, pixel_ci: [-0.22, -0.09], note: 'Freezing the opponent paddle degrades both policies, echoing the SCoBots enemy-tracking shortcut.' },
  { game: 'Tennis', mod: 'lazy enemy', kind: 'Simplification', oc: 0.09, oc_ci: [0.07, 0.09], pixel: -0.49, pixel_ci: [-0.52, -0.47], note: 'Making the opponent passive helps OC (+9%) but breaks Pixel PPO (−49%).' },
  { game: 'Freeway', mod: 'static cars', kind: 'Simplification', oc: 0.66, oc_ci: [0.64, 0.66], pixel: 0.1, pixel_ci: [0.09, 0.12], note: 'Freezing cars yields large OC gains (+66%) while Pixel agents barely benefit (+10%).' },
  { game: 'Breakout', mod: 'big paddle', kind: 'Simplification', oc: 1.12, oc_ci: [0.13, 2.81], pixel: 0.0, pixel_ci: [0.0, 0.0], note: 'Widening the paddle boosts OC (+112%) while Pixel PPO stays flat (0%).' },
  { game: 'Seaquest', mod: 'disable enemies', kind: 'Simplification', oc: -1.0, oc_ci: [-1.0, -1.0], pixel: -1.0, pixel_ci: [-1.0, -1.0], note: 'With zero enemies, agents stop scoring completely (−100%) instead of collecting divers.' },
];

export function JaxatariRQ3ModsChart() {
  const [tab, setTab] = useState('agg');
  const [selectedIdx, setSelectedIdx] = useState(0);

  const activeCase = RQ3_HIGHLIGHTS[selectedIdx] || RQ3_HIGHLIGHTS[0];

  return (
    <ChartCard
      takeaway="Counterfactual source-level mods (hidden enemies, shifted physics, altered rewards) systematically expose hidden shortcut learning in standard RL agents."
      title="RQ3 · Zero-Shot Modification Robustness & Shortcut Probing (PC IQM, Figs. 5 & 11)"
      subtitle="Base-trained PPO agents evaluated zero-shot across 44 modifications over JAXtari-15 (3 seeds, IQM with 95% stratified bootstrap CIs)."
      tabs={[
        { id: 'agg', label: 'Aggregate Signed & |PC| (Fig. 5)' },
        { id: 'cases', label: 'Shortcut & Visual Case Studies (Fig. 11)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        <>
          <span className="sci-legend-pill">
            <span className="sci-legend-swatch" style={{ background: COLORS.cobalt }} />
            JAXtari-OC (Object-Centric)
          </span>
          <span className="sci-legend-pill">
            <span className="sci-legend-swatch" style={{ background: COLORS.orange }} />
            JAXtari-Pixel (CNN)
          </span>
        </>
      }
      readout={
        tab === 'agg' ? (
          <>
            <strong>Aggregate Zero-Shot Shift:</strong> Pixel-based PPO suffers a systematic negative signed performance change (<strong>−0.424</strong>, 95% CI [−0.480, −0.089]), whereas native OC representations avoid visual collapse (signed <strong>+0.192</strong>, [+0.018, +0.423]) — yet both show large absolute deviations (<strong>|PC| = 0.700 / 0.604</strong>), proving neither solves dynamics or simplification shortcuts alone.
          </>
        ) : (
          <>
            <strong>
              {activeCase.game} · {activeCase.mod} ({activeCase.kind}):
            </strong>{' '}
            OC <strong>{activeCase.oc >= 0 ? `+${activeCase.oc.toFixed(2)}` : activeCase.oc.toFixed(2)}</strong>{' '}
            [{activeCase.oc_ci[0].toFixed(2)}, {activeCase.oc_ci[1].toFixed(2)}] · Pixel{' '}
            <strong>{activeCase.pixel >= 0 ? `+${activeCase.pixel.toFixed(2)}` : activeCase.pixel.toFixed(2)}</strong>{' '}
            [{activeCase.pixel_ci[0].toFixed(2)}, {activeCase.pixel_ci[1].toFixed(2)}] — {activeCase.note}
          </>
        )
      }
    >
      {tab === 'agg' ? (
        <svg
          viewBox="0 0 740 245"
          className="sci-svg-responsive"
          role="img"
          aria-label="Aggregate Signed and Absolute Performance Change IQM comparing JAXtari-OC and JAXtari-Pixel"
        >
          {/* Left Panel: Signed PC */}
          <g>
            <text x="190" y="22" textAnchor="middle" className="jax-arch-col-title">
              (a) Signed Performance Change (PC)
            </text>
            {[-0.6, -0.3, 0, 0.3, 0.6].map((v) => {
              const x = 60 + ((v + 0.6) / 1.2) * 260;
              return (
                <g key={v}>
                  <line
                    x1={x}
                    y1={42}
                    x2={x}
                    y2={205}
                    className="sci-grid-line"
                    stroke={v === 0 ? 'var(--text-subtle)' : undefined}
                    strokeWidth={v === 0 ? 1.5 : 1}
                  />
                  <text x={x} y={222} textAnchor="middle" className="sci-tick-lbl">
                    {v > 0 ? `+${v.toFixed(1)}` : v.toFixed(1)}
                  </text>
                </g>
              );
            })}

            {/* OC Signed: +0.192 [0.018, 0.423] */}
            {(() => {
              const x0 = 60 + (0.6 / 1.2) * 260;
              const xv = 60 + ((0.192 + 0.6) / 1.2) * 260;
              const xLo = 60 + ((0.018 + 0.6) / 1.2) * 260;
              const xHi = 60 + ((0.423 + 0.6) / 1.2) * 260;
              return (
                <g>
                  <text x="52" y="96" textAnchor="end" className="sci-tick-lbl" style={{ fontWeight: 700 }}>
                    OC
                  </text>
                  <rect x={x0} y={76} width={xv - x0} height={32} rx="3" fill={COLORS.cobalt} opacity="0.86" />
                  <line x1={xLo} y1={92} x2={xHi} y2={92} stroke="var(--text)" strokeWidth="2" />
                  <line x1={xLo} y1={86} x2={xLo} y2={98} stroke="var(--text)" strokeWidth="2" />
                  <line x1={xHi} y1={86} x2={xHi} y2={98} stroke="var(--text)" strokeWidth="2" />
                  <text x={xHi + 6} y={96} className="sci-annot-lbl" fill={COLORS.cobalt} style={{ fontWeight: 700 }}>
                    +0.192
                  </text>
                </g>
              );
            })()}

            {/* Pixel Signed: -0.424 [-0.480, -0.089] */}
            {(() => {
              const x0 = 60 + (0.6 / 1.2) * 260;
              const xv = 60 + ((-0.424 + 0.6) / 1.2) * 260;
              const xLo = 60 + ((-0.48 + 0.6) / 1.2) * 260;
              const xHi = 60 + ((-0.089 + 0.6) / 1.2) * 260;
              return (
                <g>
                  <text x="52" y="156" textAnchor="end" className="sci-tick-lbl" style={{ fontWeight: 700 }}>
                    Pixel
                  </text>
                  <rect x={xv} y={136} width={x0 - xv} height={32} rx="3" fill={COLORS.orange} opacity="0.88" />
                  <line x1={xLo} y1={152} x2={xHi} y2={152} stroke="var(--text)" strokeWidth="2" />
                  <line x1={xLo} y1={146} x2={xLo} y2={158} stroke="var(--text)" strokeWidth="2" />
                  <line x1={xHi} y1={146} x2={xHi} y2={158} stroke="var(--text)" strokeWidth="2" />
                  <text x={xv - 4} y={182} textAnchor="start" className="sci-annot-lbl" fill={COLORS.orange} style={{ fontWeight: 700 }}>
                    −0.424 (systematic drop)
                  </text>
                </g>
              );
            })()}
          </g>

          {/* Divider */}
          <line x1="382" y1="16" x2="382" y2="225" className="sci-grid-line" strokeDasharray="4 4" />

          {/* Right Panel: Absolute |PC| */}
          <g>
            <text x="562" y="22" textAnchor="middle" className="jax-arch-col-title">
              (b) Absolute Magnitude |PC|
            </text>
            {[0, 0.25, 0.5, 0.75, 1.0].map((v) => {
              const x = 446 + v * 252;
              return (
                <g key={v}>
                  <line x1={x} y1={42} x2={x} y2={205} className="sci-grid-line" />
                  <text x={x} y={222} textAnchor="middle" className="sci-tick-lbl">
                    {v.toFixed(2)}
                  </text>
                </g>
              );
            })}

            {/* OC Abs: 0.700 [0.574, 0.909] */}
            {(() => {
              const w = 0.7 * 252;
              const xLo = 446 + 0.574 * 252;
              const xHi = 446 + 0.909 * 252;
              return (
                <g>
                  <text x="438" y="96" textAnchor="end" className="sci-tick-lbl" style={{ fontWeight: 700 }}>
                    OC
                  </text>
                  <rect x={446} y={76} width={w} height={32} rx="3" fill={COLORS.cobalt} opacity="0.86" />
                  <line x1={xLo} y1={92} x2={xHi} y2={92} stroke="var(--text)" strokeWidth="2" />
                  <line x1={xLo} y1={86} x2={xLo} y2={98} stroke="var(--text)" strokeWidth="2" />
                  <line x1={xHi} y1={86} x2={xHi} y2={98} stroke="var(--text)" strokeWidth="2" />
                  <text x={xHi + 6} y={96} className="sci-annot-lbl" fill={COLORS.cobalt} style={{ fontWeight: 700 }}>
                    0.700
                  </text>
                </g>
              );
            })()}

            {/* Pixel Abs: 0.604 [0.554, 0.821] */}
            {(() => {
              const w = 0.604 * 252;
              const xLo = 446 + 0.554 * 252;
              const xHi = 446 + 0.821 * 252;
              return (
                <g>
                  <text x="438" y="156" textAnchor="end" className="sci-tick-lbl" style={{ fontWeight: 700 }}>
                    Pixel
                  </text>
                  <rect x={446} y={136} width={w} height={32} rx="3" fill={COLORS.orange} opacity="0.88" />
                  <line x1={xLo} y1={152} x2={xHi} y2={152} stroke="var(--text)" strokeWidth="2" />
                  <line x1={xLo} y1={146} x2={xLo} y2={158} stroke="var(--text)" strokeWidth="2" />
                  <line x1={xHi} y1={146} x2={xHi} y2={158} stroke="var(--text)" strokeWidth="2" />
                  <text x={xHi + 6} y={156} className="sci-annot-lbl" fill={COLORS.orange} style={{ fontWeight: 700 }}>
                    0.604
                  </text>
                </g>
              );
            })()}
          </g>
        </svg>
      ) : (
        <svg
          viewBox="0 0 740 326"
          className="sci-svg-responsive"
          role="img"
          aria-label="Diverging bar chart with 95% bootstrap CI whiskers of per-modification zero-shot performance change for OC and Pixel PPO"
        >
          {/* Scale: [-1.25 .. +1.25] mapped strictly inside x=[196 .. 596], numeric readout in [608 .. 732] */}
          <text x="732" y="13" textAnchor="end" className="sci-annot-lbl" style={{ fontWeight: 700 }}>
            OC / Pixel (IQM)
          </text>
          {[-1.0, -0.5, 0, 0.5, 1.0].map((v) => {
            const x = 196 + ((v + 1.25) / 2.5) * 400;
            return (
              <g key={v}>
                <line
                  x1={x}
                  y1={20}
                  x2={x}
                  y2={296}
                  className="sci-grid-line"
                  stroke={v === 0 ? 'var(--text-subtle)' : undefined}
                  strokeWidth={v === 0 ? 1.5 : 1}
                />
                <text x={x} y={313} textAnchor="middle" className="sci-tick-lbl">
                  {v > 0 ? `+${v.toFixed(1)}` : v.toFixed(1)}
                </text>
              </g>
            );
          })}

          {RQ3_HIGHLIGHTS.map((row, idx) => {
            const y = 26 + idx * 27;
            const isSel = selectedIdx === idx;
            const x0 = 196 + (1.25 / 2.5) * 400; // 396
            const clampV = (v) => Math.max(-1.24, Math.min(1.24, v));
            const xVal = (v) => 196 + ((clampV(v) + 1.25) / 2.5) * 400;
            const xOc = xVal(row.oc);
            const xPx = xVal(row.pixel);
            const ocLo = xVal(row.oc_ci[0]);
            const ocHi = xVal(row.oc_ci[1]);
            const ocHiClipped = row.oc_ci[1] > 1.25;
            const pxLo = xVal(row.pixel_ci[0]);
            const pxHi = xVal(row.pixel_ci[1]);
            return (
              <g
                key={`${row.game}-${row.mod}`}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setSelectedIdx(idx)}
                onClick={() => setSelectedIdx(idx)}
              >
                {isSel && (
                  <rect x="4" y={y - 3} width="732" height="25" rx="3" fill="var(--accent-soft)" />
                )}
                <text
                  x="186"
                  y={y + 12}
                  textAnchor="end"
                  className="sci-tick-lbl"
                  style={{ fontWeight: isSel ? 700 : 500, fill: isSel ? 'var(--text)' : undefined }}
                >
                  {row.game} · {row.mod}
                </text>

                {/* OC bar (top) + 95% CI whisker */}
                <rect
                  x={Math.min(x0, xOc)}
                  y={y + 1}
                  width={Math.max(3, Math.abs(xOc - x0))}
                  height="7.5"
                  rx="1.5"
                  fill={COLORS.cobalt}
                  opacity="0.88"
                />
                {row.oc_ci[1] - row.oc_ci[0] > 0.01 && (
                  <g stroke="var(--text)" strokeWidth="1.2" opacity="0.85">
                    <line x1={ocLo} y1={y + 4.75} x2={ocHi} y2={y + 4.75} />
                    <line x1={ocLo} y1={y + 2} x2={ocLo} y2={y + 7.5} />
                    {!ocHiClipped ? (
                      <line x1={ocHi} y1={y + 2} x2={ocHi} y2={y + 7.5} />
                    ) : (
                      <polygon points={`${ocHi + 2},${y + 4.75} ${ocHi - 3},${y + 2} ${ocHi - 3},${y + 7.5}`} fill="var(--text)" stroke="none" />
                    )}
                  </g>
                )}

                {/* Pixel bar (bottom) + 95% CI whisker */}
                <rect
                  x={Math.min(x0, xPx)}
                  y={y + 10.5}
                  width={Math.max(3, Math.abs(xPx - x0))}
                  height="7.5"
                  rx="1.5"
                  fill={COLORS.orange}
                  opacity="0.88"
                />
                {row.pixel_ci[1] - row.pixel_ci[0] > 0.01 && (
                  <g stroke="var(--text)" strokeWidth="1.2" opacity="0.85">
                    <line x1={pxLo} y1={y + 14.25} x2={pxHi} y2={y + 14.25} />
                    <line x1={pxLo} y1={y + 11.5} x2={pxLo} y2={y + 17} />
                    <line x1={pxHi} y1={y + 11.5} x2={pxHi} y2={y + 17} />
                  </g>
                )}

                {/* Clean dedicated right readout column inside [612..732] */}
                <text x="732" y={y + 12.5} textAnchor="end" className="sci-annot-lbl">
                  {row.oc >= 0 ? `+${row.oc.toFixed(2)}` : row.oc.toFixed(2)} /{' '}
                  {row.pixel >= 0 ? `+${row.pixel.toFixed(2)}` : row.pixel.toFixed(2)}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   NEUROSYMBOLIC EVALUATIONS — NUDGE Differentiable Logic Policies on JAXtari-15
   Linked per-game normalized comparison graph + aggregate summary + full 15-game table
   ========================================================================== */

const NESY_METHODS = [
  { id: 'nudgeMean', label: 'NUDGE LogicPPO (~1M)', short: 'NUDGE (~1M)', color: COLORS.cobalt, shape: 'circle-lg' },
  { id: 'blendrlMean', label: 'BlendRL Neuro-Symbolic (~1M)', short: 'BlendRL (~1M)', color: COLORS.pink, shape: 'star' },
  { id: 'scobotsMean', label: 'SCoBots Concept-PPO (~1M)', short: 'SCoBots (~1M)', color: COLORS.emerald, shape: 'triangle' },
  { id: 'neuralMean', label: 'Matched Neural OC (~1M)', short: 'Neural OC (~1M)', color: COLORS.orange, shape: 'square' },
  { id: 'refOc', label: 'Published 10M JAXtari-OC', short: '10M OC', color: COLORS.teal, shape: 'diamond' },
  { id: 'refPixel', label: 'Published 10M JAXtari-Pixel', short: '10M Pixel', color: COLORS.rose, shape: 'ring' },
  { id: 'classic', label: 'Classic Logic (w=1.0)', short: 'Classic (w=1)', color: COLORS.violet, shape: 'circle-sm' },
  { id: 'random', label: 'Random', short: 'Random', color: COLORS.slate, shape: 'tick' },
];

function fmtNesyVal(v) {
  if (v == null) return '—';
  const neg = v < 0;
  const abs = Math.abs(v);
  const s = abs >= 100 ? Math.round(abs).toLocaleString('en-US') : abs.toFixed(1);
  return neg ? `−${s}` : s;
}

const NESY_STD_MAP = {
  nudgeMean: 'nudgeStd',
  blendrlMean: 'blendrlStd',
  scobotsMean: 'scobotsStd',
  neuralMean: 'neuralStd',
  refOc: 'refOcStd',
  refPixel: 'refPixelStd',
  classic: 'classicStd',
  random: 'randomStd',
};

function wilsonCI95Jax(k, n) {
  if (!n || n <= 0) return { lo: 0, hi: 0 };
  const z = 1.95996398454;
  const p = Math.max(0, Math.min(1, k / n));
  const d = 1 + (z * z) / n;
  const c = (p + (z * z) / (2 * n)) / d;
  const h = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / d;
  return { lo: Math.max(0, c - h), hi: Math.min(1, c + h) };
}

function buildNesyScopeData(scope) {
  const ids = scope === 'jax15' ? NUDGE_JAX15_ORDER.filter((id) => NUDGE_JAX15_DATA[id]?.isJax15) : [...NUDGE_JAX15_ORDER];
  const games = ids.map((id) => {
    const g = NUDGE_JAX15_DATA[id];
    const vals = NESY_METHODS.map((m) => g[m.id]).filter((v) => v != null);
    const lo = Math.min(...vals);
    const hi = Math.max(...vals);
    const span = Math.max(1e-9, hi - lo);
    const norm = {};
    const normStd = {};
    NESY_METHODS.forEach((m) => {
      norm[m.id] = g[m.id] != null ? ((g[m.id] - lo) / span) * 100 : null;
      const sdKey = NESY_STD_MAP[m.id];
      normStd[m.id] = sdKey && g[sdKey] != null ? (g[sdKey] / span) * 100 : null;
    });
    return {
      ...g,
      shortName: g.id === 'montezumarevenge' ? 'Montezuma’s Rev.' : g.name,
      norm,
      normStd,
      rowBest: hi,
    };
  });
  const n = games.length;
  const meanNorm = {};
  const seNorm = {};
  NESY_METHODS.forEach((m) => {
    const valid = games.map((g) => g.norm[m.id]).filter((v) => v != null);
    const mu = valid.length ? valid.reduce((acc, v) => acc + v, 0) / valid.length : 0;
    meanNorm[m.id] = mu;
    if (valid.length >= 2) {
      const variance = valid.reduce((acc, v) => acc + (v - mu) ** 2, 0) / (valid.length - 1);
      seNorm[m.id] = Math.sqrt(variance / valid.length);
    } else {
      seNorm[m.id] = 0;
    }
  });
  const winsVsNeural = games.filter((g) => g.blendrlMean != null && g.blendrlMean > g.neuralMean).length;
  const geScobots = games.filter((g) => g.blendrlMean != null && g.scobotsMean != null && g.blendrlMean >= g.scobotsMean).length;
  const geNudge = games.filter((g) => g.blendrlMean != null && g.blendrlMean >= g.nudgeMean - Math.abs(g.nudgeMean) * 0.01).length;
  const jaxGames = games.filter((g) => g.refOc != null);
  const geOc = jaxGames.filter((g) => g.blendrlMean >= g.refOc).length;
  const gePixel = jaxGames.filter((g) => Math.max(g.nudgeMean, g.blendrlMean) >= g.refPixel - Math.abs(g.refPixel) * 0.025).length;
  return { games, summary: { n, jaxN: jaxGames.length, meanNorm, seNorm, winsVsNeural, geScobots, geNudge, geOc, gePixel } };
}

export function JaxatariNeurosymbolicChart() {
  const [view, setView] = useState('pergame');
  const [scope, setScope] = useState('all');
  const [activeGame, setActiveGame] = useState('kangaroo');
  const [hidden, setHidden] = useState({});

  const { games: nesyGames, summary: nesySummary } = useMemo(() => buildNesyScopeData(scope), [scope]);

  const toggleMethod = (id) => setHidden((prev) => ({ ...prev, [id]: !prev[id] }));

  const xScale = (pct) => 148 + (Math.max(0, Math.min(100, pct)) / 100) * 468;
  const perGamePlotBottom = 26 + nesyGames.length * 21 + 4;
  const perGameSvgH = Math.ceil(perGamePlotBottom + 36);

  return (
    <ChartCard
      takeaway="A single unified 19-game JAXAtari benchmark (JAXAtari-15 + Asterix, Bowling, Boxing, Donkey Kong) compares PPO, SCoBots, NUDGE, and BlendRL side-by-side in human-normalized or raw scores."
      title="Neurosymbolic Evaluations · SCoBots, NUDGE & BlendRL vs. Neural Baselines (19 Games)"
      subtitle="Unified 3-seed pure-JAX benchmark (~1M frames on CPU) spanning all 15 JAXAtari-15 games plus 4 extra original-paper Atari titles. Toggle All 19 vs. JAXAtari-15 (15) below — synced across both graph and table."
      tabs={[
        { id: 'pergame', label: 'Per-Game Comparison Graph' },
        { id: 'aggregate', label: 'Aggregate & Win Rates' },
      ]}
      activeTab={view}
      onTabChange={setView}
      legend={
        <>
          {NESY_METHODS.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`sci-legend-pill ${hidden[m.id] ? 'is-hidden' : ''}`}
              onClick={() => toggleMethod(m.id)}
            >
              <span
                className="sci-legend-swatch"
                style={{
                  background: m.shape === 'ring' ? 'transparent' : m.color,
                  border: m.shape === 'ring' ? `2px solid ${m.color}` : undefined,
                  borderRadius: m.shape === 'square' ? '1px' : '999px',
                }}
              />
              {m.short}
            </button>
          ))}
        </>
      }
      readout={<SharedBenchmarkCaption currentPost="jaxatari" scope={scope} />}
    >
      <div className="jax-rq1-wrap">
        {view === 'pergame' ? (
          <svg
            viewBox={`0 0 740 ${perGameSvgH}`}
            className="sci-svg-responsive"
            role="img"
            aria-label={`Normalized per-game comparison across ${nesySummary.n} JAXtari games for BlendRL, NUDGE, SCoBots, Classic Logic, Matched Neural OC, 10M JAXtari-OC, and 10M Pixel`}
          >
            <text x="732" y="13" textAnchor="end" className="sci-annot-lbl" style={{ fontWeight: 700 }}>
              BlendRL / NUDGE
            </text>

            {/* Vertical 0..100% grid */}
            {[0, 25, 50, 75, 100].map((pct) => {
              const x = xScale(pct);
              return (
                <g key={pct}>
                  <line x1={x} y1={20} x2={x} y2={perGamePlotBottom} className="sci-grid-line" opacity={pct === 0 || pct === 100 ? 0.75 : 0.45} />
                  <text x={x} y={perGamePlotBottom + 16} textAnchor="middle" className="sci-tick-lbl">
                    {pct}%
                  </text>
                </g>
              );
            })}
            <text x={148 + 468 / 2} y={perGameSvgH - 5} textAnchor="middle" className="sci-axis-lbl">
              Per-Game Min–Max Normalized Return ({nesySummary.n} Games · 0% = lowest method, 100% = highest method)
            </text>

            {nesyGames.map((g, idx) => {
              const y = 26 + idx * 21;
              const isSel = activeGame === g.id;
              const xNudge = xScale(g.norm.nudgeMean ?? 0);
              const xBlend = xScale(g.norm.blendrlMean ?? 0);
              const xNeural = xScale(g.norm.neuralMean ?? 0);
              const xScobot = xScale(g.norm.scobotsMean ?? 0);
              return (
                <g
                  key={g.id}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setActiveGame(g.id)}
                  onClick={() => setActiveGame(g.id)}
                >
                  {isSel && <rect x="4" y={y - 2} width="732" height="19" rx="3" fill="var(--accent-soft)" />}
                  <text
                    x="138"
                    y={y + 11}
                    textAnchor="end"
                    className="sci-tick-lbl"
                    style={{ fontWeight: isSel ? 700 : 500, fill: isSel ? 'var(--text)' : undefined }}
                  >
                    {g.shortName}
                    {!g.isJax15 ? ' *' : ''}
                  </text>

                  {/* Subtle full-range baseline */}
                  <line x1={xScale(0)} y1={y + 7.5} x2={xScale(100)} y2={y + 7.5} stroke="var(--border-strong)" strokeWidth="1.2" opacity="0.5" />

                  {/* Gain connector from Matched Neural OC (~1M) to best neurosymbolic (~1M) */}
                  {!hidden.neuralMean && (!hidden.nudgeMean || !hidden.blendrlMean) && (
                    <line
                      x1={xNeural}
                      y1={y + 7.5}
                      x2={Math.max(!hidden.nudgeMean ? xNudge : xNeural, !hidden.blendrlMean ? xBlend : xNeural)}
                      y2={y + 7.5}
                      stroke={COLORS.cobalt}
                      strokeWidth="3"
                      strokeLinecap="round"
                      opacity="0.36"
                    />
                  )}

                  {/* Subtle horizontal ±1σ error whiskers for BlendRL, NUDGE, SCoBots, Neural OC */}
                  {[
                    { id: 'neuralMean', col: COLORS.orange, dy: -2 },
                    { id: 'scobotsMean', col: COLORS.emerald, dy: 2 },
                    { id: 'nudgeMean', col: COLORS.cobalt, dy: -1 },
                    { id: 'blendrlMean', col: COLORS.pink, dy: 1 },
                  ].map((wcfg) => {
                    if (hidden[wcfg.id] || g.norm[wcfg.id] == null || !g.normStd[wcfg.id]) return null;
                    const loX = xScale(g.norm[wcfg.id] - g.normStd[wcfg.id]);
                    const hiX = xScale(g.norm[wcfg.id] + g.normStd[wcfg.id]);
                    if (hiX - loX < 1.5) return null;
                    const wy = y + 7.5 + wcfg.dy;
                    return (
                      <g key={wcfg.id} stroke={wcfg.col} strokeWidth={isSel ? 1.5 : 1.1} opacity={isSel ? 0.85 : 0.42}>
                        <line x1={loX} y1={wy} x2={hiX} y2={wy} />
                        <line x1={loX} y1={wy - 2} x2={loX} y2={wy + 2} />
                        <line x1={hiX} y1={wy - 2} x2={hiX} y2={wy + 2} />
                      </g>
                    );
                  })}

                  {/* Random tick */}
                  {!hidden.random && g.norm.random != null && (
                    <line
                      x1={xScale(g.norm.random)}
                      y1={y + 3}
                      x2={xScale(g.norm.random)}
                      y2={y + 12}
                      stroke={COLORS.slate}
                      strokeWidth="2"
                    />
                  )}

                  {/* Classic Logic (w=1) small dot */}
                  {!hidden.classic && g.norm.classic != null && (
                    <circle cx={xScale(g.norm.classic)} cy={y + 7.5} r="3.2" fill={COLORS.violet} opacity="0.88" />
                  )}

                  {/* 10M Pixel ring */}
                  {!hidden.refPixel && g.norm.refPixel != null && (
                    <circle
                      cx={xScale(g.norm.refPixel)}
                      cy={y + 7.5}
                      r="4.2"
                      fill="var(--bg-elevated)"
                      stroke={COLORS.rose}
                      strokeWidth="2"
                    />
                  )}

                  {/* 10M OC diamond */}
                  {!hidden.refOc && g.norm.refOc != null && (() => {
                    const cx = xScale(g.norm.refOc);
                    const cy = y + 7.5;
                    return (
                      <polygon
                        points={`${cx},${cy - 4.7} ${cx + 4.7},${cy} ${cx},${cy + 4.7} ${cx - 4.7},${cy}`}
                        fill={COLORS.teal}
                        stroke="var(--bg-elevated)"
                        strokeWidth="0.9"
                      />
                    );
                  })()}

                  {/* Matched Neural OC (~1M) square */}
                  {!hidden.neuralMean && (
                    <rect
                      x={xNeural - 3.5}
                      y={y + 7.5 - 3.5}
                      width="7"
                      height="7"
                      rx="1"
                      fill={COLORS.orange}
                      stroke="var(--bg-elevated)"
                      strokeWidth="0.9"
                    />
                  )}

                  {/* SCoBots (~1M) emerald upward triangle */}
                  {!hidden.scobotsMean && (() => {
                    const cy = y + 7.5;
                    return (
                      <polygon
                        points={`${xScobot},${cy - 5.0} ${xScobot + 4.6},${cy + 3.8} ${xScobot - 4.6},${cy + 3.8}`}
                        fill={COLORS.emerald}
                        stroke="var(--bg-elevated)"
                        strokeWidth="1"
                      />
                    );
                  })()}

                  {/* NUDGE (~1M) cobalt dot */}
                  {!hidden.nudgeMean && (
                    <circle
                      cx={xNudge}
                      cy={y + 7.5}
                      r="4.8"
                      fill={COLORS.cobalt}
                      stroke="var(--bg-elevated)"
                      strokeWidth="1.3"
                    />
                  )}

                  {/* BlendRL (~1M) magenta diamond/badge */}
                  {!hidden.blendrlMean && (() => {
                    const cy = y + 7.5;
                    return (
                      <polygon
                        points={`${xBlend},${cy - 5.4} ${xBlend + 5.1},${cy} ${xBlend},${cy + 5.4} ${xBlend - 5.1},${cy}`}
                        fill={COLORS.pink}
                        stroke="var(--bg-elevated)"
                        strokeWidth="1.2"
                      />
                    );
                  })()}

                  {/* Dedicated right readout column */}
                  <text x="732" y={y + 11} textAnchor="end" className="sci-annot-lbl">
                    <tspan fill={COLORS.pink} fontWeight="700">
                      {fmtNesyVal(g.blendrlMean)}
                    </tspan>
                    <tspan fill="var(--text-subtle)"> / </tspan>
                    <tspan fill={COLORS.cobalt} fontWeight="600">
                      {fmtNesyVal(g.nudgeMean)}
                    </tspan>
                  </text>
                </g>
              );
            })}
          </svg>
        ) : (
          <svg
            viewBox="0 0 740 278"
            className="sci-svg-responsive"
            role="img"
            aria-label="Aggregate mean normalized return across JAXtari-15 and neurosymbolic head-to-head parity rates"
          >
            {/* Left panel: Mean Normalized Score ± cross-game SE across active scope */}
            <text x="206" y="18" textAnchor="middle" className="jax-arch-col-title">
              (a) Mean Normalized Return ± SE ({nesySummary.n} Games)
            </text>
            {[0, 25, 50, 75, 100].map((v) => {
              const x = 112 + (v / 100) * 194;
              return (
                <g key={v}>
                  <line x1={x} y1={30} x2={x} y2={244} className="sci-grid-line" opacity="0.55" />
                  <text x={x} y={260} textAnchor="middle" className="sci-tick-lbl">
                    {v}%
                  </text>
                </g>
              );
            })}

            {[
              { id: 'refPixel', label: '10M Pixel', color: COLORS.rose },
              { id: 'nudgeMean', label: 'NUDGE (~1M)', color: COLORS.cobalt, bold: true },
              { id: 'blendrlMean', label: 'BlendRL (~1M)', color: COLORS.pink, bold: true },
              { id: 'classic', label: 'Classic (w=1)', color: COLORS.violet },
              { id: 'refOc', label: '10M OC', color: COLORS.teal },
              { id: 'scobotsMean', label: 'SCoBots (~1M)', color: COLORS.emerald, bold: true },
              { id: 'neuralMean', label: 'Neural OC (~1M)', color: COLORS.orange },
              { id: 'random', label: 'Random', color: COLORS.slate },
            ].map((row, idx) => {
              const y = 33 + idx * 26.2;
              const pct = nesySummary.meanNorm[row.id];
              const se = nesySummary.seNorm[row.id] || 0;
              const w = (pct / 100) * 194;
              const xLo = 112 + (Math.max(0, pct - se) / 100) * 194;
              const xHi = 112 + (Math.min(100, pct + se) / 100) * 194;
              return (
                <g key={row.id}>
                  <text
                    x="104"
                    y={y + 13}
                    textAnchor="end"
                    className="sci-tick-lbl"
                    style={{ fontWeight: row.bold ? 700 : 500, fill: row.bold ? 'var(--text)' : undefined }}
                  >
                    {row.label}
                  </text>
                  <rect x="112" y={y + 2} width={Math.max(3, w)} height="14.5" rx="2.5" fill={row.color} opacity={row.bold ? 0.94 : 0.8} />
                  {se > 0.2 && (
                    <g stroke="var(--text)" strokeWidth="1.35" opacity="0.78">
                      <line x1={xLo} y1={y + 9.25} x2={xHi} y2={y + 9.25} />
                      <line x1={xLo} y1={y + 5.5} x2={xLo} y2={y + 13} />
                      <line x1={xHi} y1={y + 5.5} x2={xHi} y2={y + 13} />
                    </g>
                  )}
                  <text
                    x={Math.max(112 + w, xHi) + 5}
                    y={y + 13}
                    className="sci-annot-lbl"
                    fill={row.bold ? row.color : undefined}
                    style={{ fontWeight: row.bold ? 700 : 600, fontSize: '9.3px' }}
                  >
                    {pct.toFixed(0)}±{se.toFixed(0)}%
                  </text>
                </g>
              );
            })}

            {/* Divider */}
            <line x1="378" y1="12" x2="378" y2="262" className="sci-grid-line" strokeDasharray="4 4" />

            {/* Right panel: Head-to-head parity counts + exact Wilson 95% CI */}
            <text x="562" y="18" textAnchor="middle" className="jax-arch-col-title">
              (b) BlendRL (~1M) Head-to-Head (95% Wilson CI)
            </text>
            {[0, 25, 50, 75, 100].map((v) => {
              const x = 512 + (v / 100) * 168;
              return (
                <g key={v}>
                  <line x1={x} y1={30} x2={x} y2={244} className="sci-grid-line" opacity="0.55" />
                  <text x={x} y={260} textAnchor="middle" className="sci-tick-lbl">
                    {v}%
                  </text>
                </g>
              );
            })}

            {[
              { lbl: 'vs Neural OC (~1M)', count: nesySummary.winsVsNeural, denom: nesySummary.n, col: COLORS.orange },
              { lbl: '≥ SCoBots (~1M)', count: nesySummary.geScobots, denom: nesySummary.n, col: COLORS.emerald },
              { lbl: '≥ 10M JAXtari-OC', count: nesySummary.geOc, denom: nesySummary.jaxN, col: COLORS.teal },
              { lbl: '≥ NUDGE (~1M)', count: nesySummary.geNudge, denom: nesySummary.n, col: COLORS.cobalt },
              { lbl: 'NeSy ≈/≥ 10M Pixel', count: nesySummary.gePixel, denom: nesySummary.jaxN, col: COLORS.rose },
            ].map((row, idx) => {
              const y = 40 + idx * 39;
              const pct = (row.count / Math.max(1, row.denom)) * 100;
              const ci = wilsonCI95Jax(row.count, row.denom);
              const w = (pct / 100) * 168;
              const xLo = 512 + ci.lo * 168;
              const xHi = 512 + ci.hi * 168;
              return (
                <g key={row.lbl}>
                  <text x="504" y={y + 14} textAnchor="end" className="sci-tick-lbl" style={{ fontWeight: 600 }}>
                    {row.lbl}
                  </text>
                  <rect x="512" y={y + 1} width={w} height="17" rx="2.5" fill={COLORS.pink} opacity="0.88" />
                  <g stroke="var(--text)" strokeWidth="1.4" opacity="0.78">
                    <line x1={xLo} y1={y + 9.5} x2={xHi} y2={y + 9.5} />
                    <line x1={xLo} y1={y + 5.5} x2={xLo} y2={y + 13.5} />
                    <line x1={xHi} y1={y + 5.5} x2={xHi} y2={y + 13.5} />
                  </g>
                  <text x={Math.max(512 + w, xHi) + 5} y={y + 14} className="sci-annot-lbl" fill={row.col} style={{ fontWeight: 700 }}>
                    {row.count}/{row.denom}
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        {/* Shared Unified 19-Game Comparison Table (synced with graph above & all 4 blog posts) */}
        <NeurosymbolicBenchmarkTable
          currentPost="jaxatari"
          controlledScope={scope}
          onScopeChange={setScope}
          activeGame={activeGame}
          onHoverGame={setActiveGame}
          onSelectGame={setActiveGame}
          showMeanRow
        />
      </div>
    </ChartCard>
  );
}
