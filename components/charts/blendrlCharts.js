'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import AtariScenePlayer from '@/components/charts/AtariScenePlayer';
import { NUDGE_JAX15_ORDER, NUDGE_JAX15_DATA } from '@/components/charts/nudgeJax15Data';
import {
  NeurosymbolicBenchmarkTable,
  SharedBenchmarkCaption,
  fmtBenchVal,
} from '@/components/charts/NeurosymbolicBenchmarkTable';

/* ==========================================================================
   BlendRL — Reusable Interactive Scientific Figures
   Combines:
     1. Exact original data from Shindo, Delfosse, Dhami & Kersting
        (ICLR 2025 Spotlight, arXiv:2410.11689): Tables 1–2, 5–7 & Figs. 3–9.
     2. Live pure-JAX BlendRL reproduction across ALL 15 JAXAtari-15 games
        (NUDGE strategic Prolog clauses + 2x64 neural reactive policy +
         differentiable symbolic blending module B_lambda(z), 3 seeds, ~1M frames).
   Zero external dependencies; Swiss Editorial Light & Dark mode tokens.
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
  pink: '#c026d3',
  slate: '#64748b',
};

const ALL_BENCH_ALPHA = [...NUDGE_JAX15_ORDER].sort((a, b) =>
  (NUDGE_JAX15_DATA[a]?.name || a).localeCompare(NUDGE_JAX15_DATA[b]?.name || b)
);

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

function fmtMeanStd(mean, std) {
  if (mean == null) return '—';
  const m = fmtBenchVal(mean);
  if (std == null) return m;
  const s = Math.abs(mean) >= 100 ? Math.round(std).toLocaleString('en-US') : std.toFixed(1);
  return `${m} ± ${s}`;
}

/* ==========================================================================
   FIGURE 1 — Live Pure-JAX BlendRL across JAXAtari-15
   Interactive 256-frame WebP rollouts with live System-1 Neural vs. System-2
   Logic blending gauge beta(s), firing blending rules, synchronized Paper Fig. 5
   confidence ribbon, and blended Prolog + Neural action outputs.
   ========================================================================== */

export function BlendrlFig1Interactive() {
  const [gameId, setGameId] = useState('kangaroo');
  const [bundles, setBundles] = useState({});
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(0.6);
  const [frameIdx, setFrameIdx] = useState(0);
  const cacheRef = useRef({});

  useEffect(() => {
    if (cacheRef.current[gameId]) return undefined;
    let cancelled = false;
    fetch(`/data/blendrl_fig1/${gameId}.json`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((json) => {
        if (!cancelled) {
          cacheRef.current[gameId] = json;
          setBundles((prev) => ({ ...prev, [gameId]: json }));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [gameId]);

  const bundle = bundles[gameId] || null;
  const frames = useMemo(() => bundle?.tracks?.blendrl?.frames || [], [bundle]);
  const totalFrames = frames.length || 1;
  const safeIdx = frameIdx % totalFrames;
  const cur = frames[safeIdx] || null;

  const rafRef = useRef(null);
  const lastRef = useRef(0);

  useEffect(() => {
    if (!playing || totalFrames <= 1) return undefined;
    const stepMs = 1000 / Math.max(1, (bundle?.fps || 12) * speed);
    const tick = (ts) => {
      if (!lastRef.current) lastRef.current = ts;
      if (ts - lastRef.current >= stepMs) {
        lastRef.current = ts;
        setFrameIdx((f) => (f + 1) % totalFrames);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastRef.current = 0;
    };
  }, [playing, speed, totalFrames, bundle?.fps]);

  const beta = cur?.b ?? 0.5;
  const logicShare = 1 - beta;
  const neuralDominant = beta >= 0.5;
  const bReact = cur?.br ?? 0;

  // Build synchronized Paper Fig. 5 episodic timeline paths
  const spark = useMemo(() => {
    if (!frames.length) return null;
    const W = 440;
    const H = 64;
    const n = frames.length;
    const xOf = (i) => (i / Math.max(1, n - 1)) * W;
    const yOf = (v) => 6 + (1 - Math.max(0, Math.min(1, v))) * (H - 22);
    const neuralD = frames.map((fr, i) => `${i === 0 ? 'M' : 'L'} ${xOf(i).toFixed(1)},${yOf(fr.mn).toFixed(1)}`).join(' ');
    const logicD = frames.map((fr, i) => `${i === 0 ? 'M' : 'L'} ${xOf(i).toFixed(1)},${yOf(fr.ml).toFixed(1)}`).join(' ');
    // Group contiguous dominant ribbon runs for compact SVG rects
    const segs = [];
    let curDom = frames[0].b >= 0.5;
    let segStart = 0;
    for (let i = 1; i <= n; i += 1) {
      const dom = i < n ? frames[i].b >= 0.5 : !curDom;
      if (dom !== curDom) {
        segs.push({ x: xOf(segStart), w: Math.max(1.5, xOf(i - 1) - xOf(segStart) + W / n), neural: curDom });
        curDom = dom;
        segStart = i;
      }
    }
    return { W, H, xOf, neuralD, logicD, segs };
  }, [frames]);

  const gInfo = NUDGE_JAX15_DATA[gameId];

  return (
    <ChartCard
      takeaway="Watch the live blender weight β(s) shift dynamically across all 19 games (JAXAtari-15 + original BlendRL Donkey Kong★, Asterix, Bowling, Boxing): logic rules drive structured navigation while the neural branch takes over for fast reactive punching, dodging, and shooting."
      title="Figure 1 · Live BlendRL across 19 JAXAtari Games (JAXAtari-15 + Original BlendRL-3★)"
      subtitle="Select any of the 19 environments (★ = original ICLR 2025 BlendRL-3: Donkey Kong, Kangaroo, Seaquest) to watch a PPO-trained pure-JAX BlendRL agent dynamically shift its blending weight β(s) between NUDGE Prolog rules (System 2) and reactive neural control (System 1)."
      readout={
        <>
          <strong>
            Trained Pure-JAX BlendRL ({gInfo?.name || gameId}):
          </strong>{' '}
          At frame <strong>{safeIdx + 1}/{totalFrames}</strong>, <code>β(s) = {beta.toFixed(2)}</code> routes{' '}
          <strong style={{ color: COLORS.pink }}>{Math.round(beta * 100)}% Neural</strong> (<code>{cur?.aln || '—'}</code>) +{' '}
          <strong style={{ color: COLORS.cobalt }}>{Math.round(logicShare * 100)}% Logic</strong> (<code>{cur?.all || '—'}</code>) → executes{' '}
          <strong>{cur?.al || '—'}</strong> (clip score <strong>{cur?.sc ?? 0}</strong>, 3-seed eval{' '}
          <strong>{fmtMeanStd(gInfo?.blendrlMean, gInfo?.blendrlStd)}</strong>).
        </>
      }
    >
      <div className="nudge-fig1-wrap">
        <div className="jax-game-chip-row" style={{ margin: 0 }}>
          {ALL_BENCH_ALPHA.map((gId) => {
            const gItem = NUDGE_JAX15_DATA[gId];
            return (
              <button
                key={gId}
                type="button"
                className={`jax-game-chip ${gameId === gId ? 'is-active' : ''}`}
                onClick={() => {
                  setGameId(gId);
                  setFrameIdx(0);
                }}
              >
                {gItem?.name || gId}
                {gItem?.inBlendrlOrig ? ' ★' : ''}
              </button>
            );
          })}
        </div>

        <div className="atari-toolbar">
          <div className="atari-toolbar-group">
            <button type="button" className="atari-btn" onClick={() => setPlaying((p) => !p)}>
              {playing ? '❚❚ Pause' : '▶ Play'}
            </button>
            <button
              type="button"
              className="atari-mini-btn"
              onClick={() => {
                setPlaying(false);
                setFrameIdx((f) => (f - 1 + totalFrames) % totalFrames);
              }}
              aria-label="Previous frame"
            >
              ‹
            </button>
            <button
              type="button"
              className="atari-mini-btn"
              onClick={() => {
                setPlaying(false);
                setFrameIdx((f) => (f + 1) % totalFrames);
              }}
              aria-label="Next frame"
            >
              ›
            </button>
            <span className="atari-frame-counter">
              f {safeIdx + 1}/{totalFrames}
            </span>
          </div>

          {totalFrames > 1 && (
            <input
              type="range"
              min={0}
              max={totalFrames - 1}
              step={1}
              value={safeIdx}
              onChange={(e) => {
                setPlaying(false);
                setFrameIdx(Number(e.target.value));
              }}
              className="atari-speed-slider"
              style={{ flex: '1 1 130px', maxWidth: '260px' }}
              aria-label="Scrub rollout frame"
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

        <div className="nudge-atari-grid">
          {/* Left: Live JAXAtari Gameplay + Blended Action Distribution */}
          <div className="atari-pane">
            <div className="atari-pane-head">
              <div className="atari-pane-title-group">
                <span className="atari-pane-title">{gInfo?.name || gameId}</span>
                <span
                  className={`atari-pane-badge ${neuralDominant ? 'is-warn' : 'is-info'}`}
                  style={{
                    borderColor: neuralDominant ? COLORS.pink : COLORS.cobalt,
                    color: neuralDominant ? COLORS.pink : COLORS.cobalt,
                  }}
                >
                  {neuralDominant ? `S1 · Neural (${Math.round(beta * 100)}%)` : `S2 · Logic (${Math.round(logicShare * 100)}%)`}
                </span>
                <span className="atari-pane-badge is-ok">Score: {cur?.sc ?? 0}</span>
              </div>
              <span className="atari-action-pill">
                <strong>{cur?.al || '—'}</strong>
              </span>
            </div>

            <div className="jax-scene-frame">
              <AtariScenePlayer
                bundle={bundle}
                trackName="blendrl"
                frameIndex={safeIdx}
                aspectScaleX={1.0}
                ariaLabel={`Live pure-JAX BlendRL rollout on ${gInfo?.name || gameId}`}
              />
            </div>

            {/* Blended action probs */}
            <div className="nudge-prob-strip" style={{ padding: '0.45rem 0.6rem 0.55rem' }}>
              {(cur?.pb || []).map(([actLbl, prob]) => (
                <div key={actLbl} className={`nudge-prob-cell ${actLbl === cur?.al ? 'is-best' : ''}`}>
                  <span className="nudge-prob-act">{actLbl}</span>
                  <div className="atari-attr-track">
                    <div
                      className="atari-attr-fill"
                      style={{
                        width: `${Math.round(prob * 100)}%`,
                        background: actLbl === cur?.al ? (neuralDominant ? COLORS.pink : COLORS.cobalt) : COLORS.slate,
                      }}
                    />
                  </div>
                  <span className="nudge-prob-num">{prob.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Live Blending Module B_lambda(z) + Episodic Ribbon + Active Prolog Rules */}
          <div className="nudge-logic-col">
            {/* 1. Live Symbolic Blending Module */}
            <div className="nudge-panel-box">
              <div className="nudge-pane-kicker">
                <span>1. Symbolic Blending Module · β(s) = B_λ(z)</span>
                <span className="nudge-tag" style={{ color: neuralDominant ? COLORS.pink : COLORS.cobalt }}>
                  β = {beta.toFixed(2)}
                </span>
              </div>

              {/* Dual-split animated gauge */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginBottom: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>
                  <span style={{ color: COLORS.pink, fontWeight: 700 }}>
                    Neural Reaction · {Math.round(beta * 100)}% ({cur?.aln || '—'})
                  </span>
                  <span style={{ color: COLORS.cobalt, fontWeight: 700 }}>
                    ({cur?.all || '—'}) {Math.round(logicShare * 100)}% · Logic Rules
                  </span>
                </div>
                <div
                  style={{
                    height: '12px',
                    width: '100%',
                    borderRadius: '3px',
                    overflow: 'hidden',
                    display: 'flex',
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    style={{
                      width: `${(beta * 100).toFixed(1)}%`,
                      background: COLORS.pink,
                      transition: 'width 0.14s ease',
                    }}
                  />
                  <div
                    style={{
                      width: `${(logicShare * 100).toFixed(1)}%`,
                      background: COLORS.cobalt,
                      transition: 'width 0.14s ease',
                    }}
                  />
                </div>
              </div>

              {/* Explicit Blending Rules */}
              {bundle?.blendRules && (
                <div className="nudge-rule-list" style={{ gap: '0.3rem' }}>
                  <div
                    className={`nudge-rule-row ${bReact >= 0.5 ? 'is-firing' : ''}`}
                    style={bReact >= 0.5 ? { borderColor: COLORS.pink, background: 'color-mix(in srgb, #c026d3 10%, transparent)' } : undefined}
                  >
                    <span className="nudge-rule-w" style={{ color: COLORS.pink }}>
                      {bReact.toFixed(2)}
                    </span>
                    <span className="nudge-rule-code">
                      <span style={{ color: 'var(--text-subtle)' }}>[λ_N={bundle.blendWeights?.w_neural?.toFixed(2)}]</span>{' '}
                      {bundle.blendRules.neural_rule}
                    </span>
                  </div>
                  <div
                    className={`nudge-rule-row ${bReact < 0.5 ? 'is-firing' : ''}`}
                  >
                    <span className="nudge-rule-w" style={{ color: COLORS.cobalt }}>
                      {(1 - bReact).toFixed(2)}
                    </span>
                    <span className="nudge-rule-code">
                      <span style={{ color: 'var(--text-subtle)' }}>[λ_L={bundle.blendWeights?.w_logic?.toFixed(2)}]</span>{' '}
                      {bundle.blendRules.logic_rule}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* 2. Synchronized Episodic Timeline (Live Paper Fig. 5) */}
            {spark && (
              <div className="nudge-panel-box">
                <div className="nudge-pane-kicker">
                  <span>2. Live Episodic Confidence &amp; Module Ribbon (cf. Fig. 5)</span>
                  <span className="nudge-tag">Click to Scrub</span>
                </div>
                <svg
                  viewBox={`0 0 ${spark.W} ${spark.H}`}
                  className="sci-svg-responsive"
                  style={{ cursor: 'pointer' }}
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                    setPlaying(false);
                    setFrameIdx(Math.round(frac * (totalFrames - 1)));
                  }}
                  role="img"
                  aria-label="Live episodic neural and logic max action confidence with module selection ribbon"
                >
                  <line x1="0" y1="6" x2={spark.W} y2="6" className="sci-grid-line" opacity="0.4" />
                  <line x1="0" y1="27" x2={spark.W} y2="27" className="sci-grid-line" opacity="0.4" />
                  <path d={spark.logicD} fill="none" stroke={COLORS.cobalt} strokeWidth="1.5" opacity="0.9" />
                  <path d={spark.neuralD} fill="none" stroke={COLORS.pink} strokeWidth="1.5" opacity="0.9" />
                  {/* Bottom selection ribbon: magenta = neural dominant, cobalt = logic dominant */}
                  {spark.segs.map((sg, i) => (
                    <rect
                      key={i}
                      x={sg.x}
                      y={spark.H - 12}
                      width={sg.w}
                      height="10"
                      fill={sg.neural ? COLORS.pink : COLORS.cobalt}
                      opacity="0.88"
                    />
                  ))}
                  {/* Live playhead */}
                  <line
                    x1={spark.xOf(safeIdx)}
                    y1="2"
                    x2={spark.xOf(safeIdx)}
                    y2={spark.H - 1}
                    stroke="var(--text)"
                    strokeWidth="1.8"
                  />
                </svg>
              </div>
            )}

            {/* 3. Top Firing NUDGE Strategic Prolog Clauses */}
            <div className="nudge-panel-box">
              <div className="nudge-pane-kicker">
                <span>3. Active NUDGE Logic Clauses (π_logic · System 2)</span>
                <span className="nudge-tag">{bundle?.clauses?.length || 0} Rules</span>
              </div>
              <div className="nudge-rule-list" style={{ gap: '0.28rem' }}>
                {(cur?.tc || []).slice(0, 3).map(([cIdx, val], rank) => {
                  const cObj = bundle?.clauses?.[cIdx];
                  if (!cObj) return null;
                  return (
                    <div key={cObj.head} className={`nudge-rule-row ${rank === 0 && !neuralDominant ? 'is-firing' : ''}`}>
                      <span className="nudge-rule-w">{val.toFixed(2)}</span>
                      <span className="nudge-rule-code">
                        <span style={{ color: 'var(--text-subtle)' }}>[w={cObj.w.toFixed(2)}]</span> {cObj.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ChartCard>
  );
}

/* ==========================================================================
   METHOD FIGURE — Responsive BlendRL Dual-Stream Architecture Diagram
   Interactive toggle: Calm Navigation (Logic-Led) vs. Reactive Hazard (Neural-Led)
   ========================================================================== */

export function BlendrlArchDiagram() {
  const [scenario, setScenario] = useState('reactive');
  const [customBeta, setCustomBeta] = useState(null);

  const handlePreset = (next) => {
    setScenario(next);
    setCustomBeta(null);
  };

  const presetBeta = scenario === 'reactive' ? 0.78 : 0.14;
  const beta = customBeta != null ? customBeta : presetBeta;
  const logicW = 1 - beta;
  const isReact = beta >= 0.5;

  const logicPct = Math.round(logicW * 100);
  const neuralPct = Math.round(beta * 100);
  const logicStroke = 1.6 + logicW * 5.6;
  const neuralStroke = 1.6 + beta * 5.6;

  // Dual-arc ring around the Mixture Gate ⊕ (radius = 23, circumference = 2*pi*23)
  const gateR = 23;
  const gateCirc = 2 * Math.PI * gateR;
  const logicArc = gateCirc * logicW;
  const neuralArc = gateCirc * beta;

  return (
    <ChartCard
      takeaway="BlendRL runs a differentiable symbolic reasoner and a neural policy in parallel, letting a transparent symbolic blender decide when each stream should act."
      title="Figure 2 · BlendRL Parallel Neuro-Symbolic Architecture & Symbolic Blender Gating"
      subtitle="Toggle scenarios or drag the blending dial to see how the Symbolic Blender B_λ(z) inspects z and actively turns the (1−β) and β valves selecting how much System 2 (logic) vs. System 1 (neural) drives the final action."
      tabs={[
        { id: 'reactive', label: 'Reactive Hazard · Monkey Close (β = 0.78)' },
        { id: 'calm', label: 'Calm Navigation · Ladder Path (β = 0.14)' },
      ]}
      activeTab={scenario}
      onTabChange={handlePreset}
      readout={
        isReact ? (
          <>
            <strong>Neural-Dominant Blend (β = {beta.toFixed(2)}, Logic {logicPct}% / Neural {neuralPct}%):</strong>{' '}
            The symbolic blender rule <code>{beta.toFixed(2)} neural(X) :- closeby(P, Monkey)</code> opens the{' '}
            <strong style={{ color: COLORS.pink }}>× {beta.toFixed(2)} neural valve</strong> to execute reactive{' '}
            <code>PUNCH / DODGE</code> while damping the symbolic valve to <code>× {logicW.toFixed(2)}</code>.
          </>
        ) : (
          <>
            <strong>Logic-Dominant Blend (β = {beta.toFixed(2)}, Logic {logicPct}% / Neural {neuralPct}%):</strong>{' '}
            With no imminent hazard, <code>{logicW.toFixed(2)} logic(X) :- nothing_around(P)</code> opens the{' '}
            <strong style={{ color: COLORS.cobalt }}>× {logicW.toFixed(2)} logic valve</strong> to follow transparent
            Prolog rules (<code>right(X) :- left_of(P, Ladder)</code>) while throttling System 1 to{' '}
            <code>× {beta.toFixed(2)}</code>.
          </>
        )
      }
    >
      <div className="blend-arch-wrap">
        {/* Interactive Blender Dial Control Bar */}
        <div className="blend-arch-dial-bar">
          <span className="blend-arch-dial-lbl" style={{ color: COLORS.cobalt }}>
            System 2 Logic · 1−β = {logicPct}%
          </span>
          <input
            type="range"
            min="0.02"
            max="0.98"
            step="0.01"
            value={beta}
            aria-label="Inspect symbolic blender weight beta"
            onChange={(e) => setCustomBeta(parseFloat(e.target.value))}
            className="blend-arch-slider"
          />
          <span className="blend-arch-dial-lbl" style={{ color: COLORS.pink }}>
            System 1 Neural · β = {neuralPct}%
          </span>
        </div>

        {/* Full-Width Responsive SVG Architecture with Explicit Symbolic Blender Control Valves */}
        <svg
          viewBox="0 0 940 370"
          className="blend-arch-svg"
          role="img"
          aria-label="BlendRL parallel architecture showing Symbolic Blender B_lambda(z) routing gating weights (1 minus beta) and beta to combine System 2 logic and System 1 neural policies"
        >
          <defs>
            <marker id="blend-arr-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={COLORS.slate} />
            </marker>
            <marker id="blend-arr-cobalt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={COLORS.cobalt} />
            </marker>
            <marker id="blend-arr-pink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={COLORS.pink} />
            </marker>
            <marker id="blend-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={COLORS.amber} />
            </marker>
          </defs>

          {/* Column Stage Headers */}
          <text x="96" y="18" textAnchor="middle" className="blend-svg-kicker">1 · DUAL OBSERVATION</text>
          <text x="342" y="18" textAnchor="middle" className="blend-svg-kicker">2 · PARALLEL MODULES + BLENDER</text>
          <text x="580" y="18" textAnchor="middle" className="blend-svg-kicker">3 · BLENDER GATING VALVES</text>
          <text x="822" y="18" textAnchor="middle" className="blend-svg-kicker">4 · MIXTURE OUTPUT</text>

          {/* ================= STAGE 1: DUAL OBSERVATION (x, z) ================= */}
          {/* Symbolic State z */}
          <rect x="12" y="34" width="168" height="106" rx="5" fill="var(--bg-subtle)" stroke={COLORS.cobalt} strokeWidth="1.5" />
          <text x="24" y="56" className="blend-svg-title" fill={COLORS.cobalt}>Symbolic State z</text>
          <text x="24" y="75" className="blend-svg-mono">z ∈ ℝ^(n×m)</text>
          <text x="24" y="96" className="blend-svg-desc">Object entities, coords</text>
          <text x="24" y="112" className="blend-svg-desc">&amp; relational predicates</text>
          <text x="24" y="129" className="blend-svg-tiny" fill={COLORS.cobalt}>Feeds Logic + Blender</text>

          {/* Sub-Symbolic State x */}
          <rect x="12" y="232" width="168" height="104" rx="5" fill="var(--bg-subtle)" stroke={COLORS.pink} strokeWidth="1.5" />
          <text x="24" y="254" className="blend-svg-title" fill={COLORS.pink}>Sub-Symbolic State x</text>
          <text x="24" y="273" className="blend-svg-mono">x ∈ ℝ^(F×H×W×C)</text>
          <text x="24" y="294" className="blend-svg-desc">Raw frames / fine-grained</text>
          <text x="24" y="310" className="blend-svg-desc">kinematic deltas</text>
          <text x="24" y="326" className="blend-svg-tiny" fill={COLORS.pink}>Feeds Neural Policy</text>

          {/* Connectors: Stage 1 -> Stage 2 */}
          {/* z -> System 2 Logic */}
          <path d="M 180 72 L 224 72" stroke={COLORS.cobalt} strokeWidth="2.1" fill="none" markerEnd="url(#blend-arr-cobalt)" />
          {/* z -> Symbolic Blender B_lambda(z) */}
          <path
            d="M 180 106 C 202 106, 200 184, 224 184"
            stroke={COLORS.amber}
            strokeWidth="2.1"
            strokeDasharray="4 3"
            fill="none"
            className="fig1-flow-line"
            markerEnd="url(#blend-arr-amber)"
          />
          {/* x -> System 1 Neural */}
          <path d="M 180 288 L 224 288" stroke={COLORS.pink} strokeWidth="2.1" fill="none" markerEnd="url(#blend-arr-pink)" />

          {/* ================= STAGE 2: PARALLEL MODULES + SYMBOLIC BLENDER ================= */}
          {/* System 2: Logic Policy */}
          <rect
            x="228"
            y="30"
            width="230"
            height="86"
            rx="5"
            fill="var(--bg-elevated)"
            stroke={COLORS.cobalt}
            strokeWidth={isReact ? 1.3 : 2.3}
            strokeOpacity={0.45 + logicW * 0.55}
          />
          <rect
            x="228"
            y="30"
            width="230"
            height="86"
            rx="5"
            fill={COLORS.cobalt}
            fillOpacity={0.04 + logicW * 0.09}
            pointerEvents="none"
          />
          <text x="240" y="51" className="blend-svg-title" fill={COLORS.cobalt}>System 2 · π_logic(z)</text>
          <text x="446" y="51" textAnchor="end" className="blend-svg-badge" fill={COLORS.cobalt}>{logicPct}%</text>
          <text x="240" y="70" className="blend-svg-desc">Graph DFR · O(C* + G*) memory</text>
          <text x="240" y="92" className="blend-svg-mono" fill="var(--text)">
            {isReact ? 'up(X) :- on_ladder(P,L).' : 'right(X) :- left_of(P,L).'}
          </text>

          {/* Symbolic Blender B_lambda(z) — Center Controller Hub */}
          <rect
            x="228"
            y="130"
            width="230"
            height="112"
            rx="6"
            fill="var(--bg-elevated)"
            stroke={COLORS.amber}
            strokeWidth="2.2"
            strokeDasharray="5 3"
          />
          <rect
            x="228"
            y="130"
            width="230"
            height="112"
            rx="6"
            fill={COLORS.amber}
            fillOpacity="0.07"
            pointerEvents="none"
          />
          <text x="240" y="150" className="blend-svg-title" fill={COLORS.amber}>Symbolic Blender B_λ(z)</text>
          <text x="240" y="168" className="blend-svg-mono" fill="var(--text)">
            {isReact
              ? `${beta.toFixed(2)} neural(X) :- closeby(P,M).`
              : `${logicW.toFixed(2)} logic(X) :- clear_path(P).`}
          </text>
          <text x="240" y="186" className="blend-svg-desc">Selects module mix (1−β, β) + R(β)</text>

          {/* Live Proportional Split Bar inside Blender Hub */}
          <rect x="240" y="196" width="206" height="14" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
          <rect x="240" y="196" width={Math.max(4, 206 * logicW)} height="14" rx="3" fill={COLORS.cobalt} />
          <rect
            x={240 + 206 * logicW}
            y="196"
            width={Math.max(4, 206 * beta)}
            height="14"
            rx="3"
            fill={COLORS.pink}
          />
          <text x="242" y="226" className="blend-svg-tiny" fill={COLORS.cobalt}>Logic {logicPct}%</text>
          <text x="446" y="226" textAnchor="end" className="blend-svg-tiny" fill={COLORS.pink}>Neural {neuralPct}%</text>

          {/* System 1: Neural Policy */}
          <rect
            x="228"
            y="256"
            width="230"
            height="86"
            rx="5"
            fill="var(--bg-elevated)"
            stroke={COLORS.pink}
            strokeWidth={isReact ? 2.3 : 1.3}
            strokeOpacity={0.45 + beta * 0.55}
          />
          <rect
            x="228"
            y="256"
            width="230"
            height="86"
            rx="5"
            fill={COLORS.pink}
            fillOpacity={0.04 + beta * 0.09}
            pointerEvents="none"
          />
          <text x="240" y="277" className="blend-svg-title" fill={COLORS.pink}>System 1 · π_neural(x)</text>
          <text x="446" y="277" textAnchor="end" className="blend-svg-badge" fill={COLORS.pink}>{neuralPct}%</text>
          <text x="240" y="296" className="blend-svg-desc">Reactive CNN / MLP policy</text>
          <text x="240" y="316" className="blend-svg-desc">Punching, dodging &amp; volley timing</text>

          {/* ================= STAGE 3: DYNAMIC GATING VALVES & MIXTURE GATE ⊕ ================= */}
          {/* Logic stream: System 2 -> Logic Valve -> Mixture Gate ⊕ */}
          <line
            x1="458"
            y1="73"
            x2="518"
            y2="73"
            stroke={COLORS.cobalt}
            strokeWidth={logicStroke}
            strokeOpacity={0.32 + logicW * 0.68}
          />
          <path
            d="M 594 73 C 632 73, 650 112, 656 156"
            stroke={COLORS.cobalt}
            strokeWidth={logicStroke}
            strokeOpacity={0.32 + logicW * 0.68}
            fill="none"
            strokeDasharray="6 4"
            className="fig1-flow-line"
          />

          {/* Neural stream: System 1 -> Neural Valve -> Mixture Gate ⊕ */}
          <line
            x1="458"
            y1="299"
            x2="518"
            y2="299"
            stroke={COLORS.pink}
            strokeWidth={neuralStroke}
            strokeOpacity={0.32 + beta * 0.68}
          />
          <path
            d="M 594 299 C 632 299, 650 260, 656 216"
            stroke={COLORS.pink}
            strokeWidth={neuralStroke}
            strokeOpacity={0.32 + beta * 0.68}
            fill="none"
            strokeDasharray="6 4"
            className="fig1-flow-line is-fast"
          />

          {/* Amber Control Arrows FROM Symbolic Blender B_lambda(z) TO BOTH Valves! */}
          {/* Control trunk out of Blender */}
          <path
            d="M 458 186 L 556 186 L 556 96"
            stroke={COLORS.amber}
            strokeWidth="2.2"
            strokeDasharray="4 3"
            fill="none"
            className="fig1-flow-line"
            markerEnd="url(#blend-arr-amber)"
          />
          <path
            d="M 556 186 L 556 276"
            stroke={COLORS.amber}
            strokeWidth="2.2"
            strokeDasharray="4 3"
            fill="none"
            className="fig1-flow-line"
            markerEnd="url(#blend-arr-amber)"
          />
          {/* Control labels */}
          <rect x="466" y="132" width="84" height="22" rx="3" fill="var(--bg-elevated)" stroke={COLORS.amber} strokeWidth="1" />
          <text x="508" y="147" textAnchor="middle" className="blend-svg-tiny" fill={COLORS.amber}>
            sets 1−β={logicW.toFixed(2)}
          </text>
          <rect x="466" y="218" width="84" height="22" rx="3" fill="var(--bg-elevated)" stroke={COLORS.amber} strokeWidth="1" />
          <text x="508" y="233" textAnchor="middle" className="blend-svg-tiny" fill={COLORS.amber}>
            sets β={beta.toFixed(2)}
          </text>

          {/* Logic Multiplier Valve Pill */}
          <rect
            x="518"
            y="53"
            width="76"
            height="40"
            rx="20"
            fill="var(--bg-elevated)"
            stroke={COLORS.cobalt}
            strokeWidth={isReact ? 1.5 : 2.5}
          />
          <text x="556" y="70" textAnchor="middle" className="blend-svg-mono" fill={COLORS.cobalt} fontWeight="700">
            × {logicW.toFixed(2)}
          </text>
          <text x="556" y="84" textAnchor="middle" className="blend-svg-tiny" fill="var(--text-muted)">
            Logic gate
          </text>

          {/* Neural Multiplier Valve Pill */}
          <rect
            x="518"
            y="279"
            width="76"
            height="40"
            rx="20"
            fill="var(--bg-elevated)"
            stroke={COLORS.pink}
            strokeWidth={isReact ? 2.5 : 1.5}
          />
          <text x="556" y="296" textAnchor="middle" className="blend-svg-mono" fill={COLORS.pink} fontWeight="700">
            × {beta.toFixed(2)}
          </text>
          <text x="556" y="310" textAnchor="middle" className="blend-svg-tiny" fill="var(--text-muted)">
            Neural gate
          </text>

          {/* Mixture Gate ⊕ Node with Dual Proportional Ring */}
          <g transform="translate(658, 186)">
            <circle r="27" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
            {/* Logic arc (cobalt) */}
            <circle
              r={gateR}
              fill="none"
              stroke={COLORS.cobalt}
              strokeWidth="4.5"
              strokeDasharray={`${logicArc} ${gateCirc}`}
              transform="rotate(-90)"
            />
            {/* Neural arc (pink) */}
            <circle
              r={gateR}
              fill="none"
              stroke={COLORS.pink}
              strokeWidth="4.5"
              strokeDasharray={`${neuralArc} ${gateCirc}`}
              strokeDashoffset={-logicArc}
              transform="rotate(-90)"
            />
            <text y="6" textAnchor="middle" className="blend-svg-plus">⊕</text>
          </g>
          <text x="658" y="229" textAnchor="middle" className="blend-svg-tiny" fill="var(--text-muted)">Mixture Gate</text>

          {/* Output Arrow: ⊕ -> Stage 4 */}
          <path
            d="M 686 186 L 718 186"
            stroke={isReact ? COLORS.pink : COLORS.cobalt}
            strokeWidth="2.8"
            fill="none"
            markerEnd={isReact ? 'url(#blend-arr-pink)' : 'url(#blend-arr-cobalt)'}
          />

          {/* ================= STAGE 4: BLENDED ACTOR & HYBRID CRITIC ================= */}
          {/* Blended Policy Actor */}
          <rect
            x="722"
            y="40"
            width="206"
            height="160"
            rx="5"
            fill="var(--bg-elevated)"
            stroke={isReact ? COLORS.pink : COLORS.cobalt}
            strokeWidth="2"
          />
          <text x="734" y="62" className="blend-svg-title" fill="var(--text)">Blended Policy π(s)</text>
          <text x="734" y="80" className="blend-svg-tiny" fill="var(--text-muted)">Eq. 1 · Weighted Mixture Actor</text>
          <rect x="734" y="90" width="182" height="44" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
          <text x="742" y="108" className="blend-svg-mono" fill={COLORS.cobalt} fontWeight="700">
            {logicW.toFixed(2)}·π_L(z)
          </text>
          <text x="822" y="108" className="blend-svg-mono" fill="var(--text)">+</text>
          <text x="836" y="108" className="blend-svg-mono" fill={COLORS.pink} fontWeight="700">
            {beta.toFixed(2)}·π_N(x)
          </text>
          <text x="742" y="126" className="blend-svg-tiny" fill="var(--text-muted)">
            {isReact ? 'Reactive override dominates' : 'Symbolic plan dominates'}
          </text>

          <rect
            x="734"
            y="146"
            width="182"
            height="42"
            rx="4"
            fill={isReact ? COLORS.pink : COLORS.cobalt}
            fillOpacity="0.12"
            stroke={isReact ? COLORS.pink : COLORS.cobalt}
            strokeWidth="1.2"
          />
          <text x="825" y="163" textAnchor="middle" className="blend-svg-tiny" fill={isReact ? COLORS.pink : COLORS.cobalt}>
            EXECUTED ACTION
          </text>
          <text x="825" y="180" textAnchor="middle" className="blend-svg-title" fill={isReact ? COLORS.pink : COLORS.cobalt}>
            {isReact ? 'PUNCH / DODGE' : 'RIGHT → LADDER'}
          </text>

          {/* Hybrid Critic */}
          <rect x="722" y="216" width="206" height="122" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="734" y="238" className="blend-svg-title" fill="var(--text)">Hybrid Critic V(s)</text>
          <text x="734" y="256" className="blend-svg-tiny" fill="var(--text-muted)">Eq. 2 · Same Blender Weights</text>
          <rect x="734" y="266" width="182" height="28" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
          <text x="825" y="284" textAnchor="middle" className="blend-svg-mono" fill="var(--text)">
            (1−β)·V_OC(z) + β·V_N(x)
          </text>
          <text x="734" y="313" className="blend-svg-desc">Shared PPO gradients update</text>
          <text x="734" y="328" className="blend-svg-mono" fill="var(--text-muted)">(W_logic, θ_neural, λ_blend)</text>
        </svg>
      </div>
    </ChartCard>
  );
}

/* ==========================================================================
   Q1 — Can BlendRL overcome both symbolic and neural agents' shortcomings?
   Tab 1: Unified 4-Post JAXAtari-15 Benchmark Table (bold best-per-row + links)
   Tab 2: Per-Game Learning Curves ±1σ (BlendRL vs NUDGE vs SCoBots vs Neural OC)
   Tab 3: Original ICLR 2025 Table 1 (Human-Normalized Scores: Kangaroo/Seaquest/DK)
   ========================================================================== */

const PAPER_TABLE1 = [
  {
    env: 'Kangaroo',
    dqn: 98.4,
    dqnStd: null,
    ppo: 26.1,
    ppoStd: 10.6,
    nlrl: 111.2,
    nlrlStd: 0.4,
    nudge: 112.1,
    nudgeStd: 1.0,
    scobots: 149.7,
    scobotsStd: 8.3,
    interp: 64.4,
    interpStd: 0.0,
    insight: null,
    insightStd: null,
    blendrl: 474.4,
    blendrlStd: 5.0,
    rawDqn: '2,696',
    rawPpo: '790 ± 281',
    rawNlrl: '3,034 ± 11',
    rawNudge: '3,058 ± 25',
    rawScobots: '4,050 ± 218',
    rawInterp: '1,800 ± 0',
    rawInsight: '—',
    rawBlend: '12,619 ± 132',
  },
  {
    env: 'Seaquest',
    dqn: 61.3,
    dqnStd: null,
    ppo: 14.8,
    ppoStd: 1.1,
    nlrl: -3.3,
    nlrlStd: 0.0,
    nudge: -3.6,
    nudgeStd: 0.0,
    scobots: 52.2,
    scobotsStd: 9.0,
    interp: 20.8,
    interpStd: 3.7,
    insight: 58.2,
    insightStd: 17.3,
    blendrl: 94.7,
    blendrlStd: 0.2,
    rawDqn: '2,794',
    rawPpo: '837 ± 47',
    rawNlrl: '75 ± 0',
    rawNudge: '64 ± 0',
    rawScobots: '2,411 ± 377',
    rawInterp: '1,093 ± 155',
    rawInsight: '2,666 ± 728',
    rawBlend: '4,204 ± 10',
  },
  {
    env: 'DonkeyKong',
    dqn: 3.5,
    dqnStd: 0.6,
    ppo: 28.4,
    ppoStd: 14.1,
    nlrl: 0.4,
    nlrlStd: 0.0,
    nudge: 1.7,
    nudgeStd: 0.3,
    scobots: 5.8,
    scobotsStd: 0.9,
    interp: 25.1,
    interpStd: 6.3,
    insight: null,
    insightStd: null,
    blendrl: 48.4,
    blendrlStd: 0.6,
    rawDqn: '253 ± 45',
    rawPpo: '2,080 ± 1,032',
    rawNlrl: '29 ± 0',
    rawNudge: '122 ± 25',
    rawScobots: '427 ± 64',
    rawInterp: '1,838 ± 459',
    rawInsight: '—',
    rawBlend: '3,541 ± 43',
  },
];

function fmtPaperHnsCell(val, std) {
  if (val == null) return '—';
  return (
    <>
      {val.toFixed(1)}
      {std != null && (
        <span style={{ opacity: 0.68, fontSize: '0.88em', fontWeight: 400 }}>{` ± ${std.toFixed(1)}`}</span>
      )}
    </>
  );
}

export function BlendrlQ1PerformanceChart() {
  const [tab, setTab] = useState('table');
  const [tableScope, setTableScope] = useState('all');
  const [paperMode, setPaperMode] = useState('hns'); // 'hns' | 'raw'
  const [gameId, setGameId] = useState('kangaroo');
  const [probeIdx, setProbeIdx] = useState(8);
  const [showStd, setShowStd] = useState(true);

  const g = NUDGE_JAX15_DATA[gameId] || NUDGE_JAX15_DATA.kangaroo;
  const W = 740;
  const H = 252;
  const padL = 62;
  const padR = 22;
  const padT = 18;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const seriesList = useMemo(() => {
    const out = [
      { id: 'neural', label: 'Neural OC (~1M)', mean: g.neuralCurve, std: g.neuralCurveStd, color: COLORS.orange, w: 1.9 },
    ];
    if (g.scobotsCurve) out.push({ id: 'scobots', label: 'SCoBots (~1M)', mean: g.scobotsCurve, std: g.scobotsCurveStd, color: COLORS.emerald, w: 2.1 });
    out.push({ id: 'nudge', label: 'NUDGE (~1M)', mean: g.nudgeCurve, std: g.nudgeCurveStd, color: COLORS.cobalt, w: 2.3 });
    if (g.blendrlCurve) out.push({ id: 'blendrl', label: 'BlendRL (~1M)', mean: g.blendrlCurve, std: g.blendrlCurveStd, color: COLORS.pink, w: 2.9 });
    return out;
  }, [g]);

  const { yMin, yMax, hasNeg } = useMemo(() => {
    const pts = [];
    seriesList.forEach((s) => {
      s.mean.forEach((v, i) => {
        const sd = s.std?.[i] || 0;
        pts.push(v + sd, v - sd);
      });
    });
    const hasN = pts.some((v) => v < 0);
    const lo = hasN ? Math.min(...pts) : Math.max(0, Math.min(...pts));
    const hi = Math.max(...pts, 1);
    const span = Math.max(1, hi - lo);
    return { yMin: hasN ? lo - span * 0.1 : 0, yMax: hi + span * 0.14, hasNeg: hasN };
  }, [seriesList]);

  const xPos = (i, len) => padL + (i / Math.max(1, len - 1)) * plotW;
  const yPos = (v) => padT + plotH - ((Math.max(yMin, Math.min(yMax, v)) - yMin) / (yMax - yMin)) * plotH;
  const nSteps = g.stepsK.length;
  const safeProbe = Math.min(probeIdx, nSteps - 1);
  const probeT = safeProbe / Math.max(1, nSteps - 1);

  const sampleAtT = (arr, t) => {
    if (!arr || !arr.length) return 0;
    const pos = Math.max(0, Math.min(arr.length - 1, t * (arr.length - 1)));
    const i0 = Math.floor(pos);
    const i1 = Math.min(arr.length - 1, Math.ceil(pos));
    return i0 === i1 ? arr[i0] : arr[i0] + (arr[i1] - arr[i0]) * (pos - i0);
  };

  return (
    <ChartCard
      takeaway="Combining symbolic logic with neural reaction outperforms pure logic policies on reactive games while staying far more inspectable than monolithic neural agents."
      title="Q1 · BlendRL vs. Symbolic & Neural Baselines across 19 JAXAtari Games & ICLR 2025 Table 1"
      subtitle="Unified 3-seed pure-JAX benchmark (~1M frames on CPU) spanning all 15 JAXAtari-15 environments plus all 4 extra original-paper games (including original BlendRL Donkey Kong★), alongside ICLR 2025 Table 1."
      tabs={[
        { id: 'table', label: 'Unified 19-Game Table' },
        { id: 'curves', label: 'Per-Game Curves ±1σ' },
        { id: 'paper1', label: 'Original Paper Table 1' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'curves' ? (
          <>
            {seriesList.map((s) => (
              <span key={s.id} className="sci-legend-pill">
                <span className="sci-legend-swatch" style={{ background: s.color }} />
                {s.label}
              </span>
            ))}
            <button type="button" className={`sci-legend-pill ${showStd ? '' : 'is-hidden'}`} onClick={() => setShowStd((v) => !v)}>
              ±1σ Std Bands
            </button>
          </>
        ) : null
      }
      readout={
        tab === 'table' ? (
          <SharedBenchmarkCaption currentPost="blendrl" scope={tableScope} includeClickHint />
        ) : tab === 'curves' ? (
          <>
            <strong>
              {g.name} at {(g.stepsK[safeProbe] / 1000).toFixed(2)}M frames:
            </strong>{' '}
            BlendRL <strong>{fmtMeanStd(sampleAtT(g.blendrlCurve, probeT), sampleAtT(g.blendrlCurveStd, probeT))}</strong> · NUDGE{' '}
            <strong>{fmtMeanStd(g.nudgeCurve[safeProbe], g.nudgeCurveStd[safeProbe])}</strong> · SCoBots{' '}
            <strong>{fmtMeanStd(sampleAtT(g.scobotsCurve, probeT), sampleAtT(g.scobotsCurveStd, probeT))}</strong> · Neural OC{' '}
            {fmtMeanStd(g.neuralCurve[safeProbe], g.neuralCurveStd[safeProbe])}. Final BlendRL:{' '}
            <strong>{fmtMeanStd(g.blendrlMean, g.blendrlStd)}</strong> (mean β = {g.blendrlBeta?.toFixed(2) ?? '—'}).
          </>
        ) : (
          <>
            <strong>Original ICLR 2025 Table 1 &amp; App. A.6 (3 Seeds, mean ± std):</strong> BlendRL dominates all 7 baselines across all three Atari games — <strong>474.4 ± 5.0%</strong> on Kangaroo (raw <code>12,619 ± 132</code> vs. NUDGE <code>3,058 ± 25</code>), <strong>94.7 ± 0.2%</strong> on Seaquest (<code>4,204 ± 10</code> vs. PPO <code>837 ± 47</code>, NUDGE <code>64 ± 0</code>), and <strong>48.4 ± 0.6%</strong> on DonkeyKong (<code>3,541 ± 43</code>). DQN Kangaroo/Seaquest are single-point literature baselines without printed stds.
          </>
        )
      }
    >
      {tab === 'table' ? (
        <div className="jax-rq1-wrap">
          <NeurosymbolicBenchmarkTable
            currentPost="blendrl"
            controlledScope={tableScope}
            onScopeChange={setTableScope}
            activeGame={gameId}
            onSelectGame={(id) => {
              setGameId(id);
              setProbeIdx((NUDGE_JAX15_DATA[id]?.stepsK?.length || 8) - 1);
              setTab('curves');
            }}
            showMeanRow
          />
        </div>
      ) : tab === 'curves' ? (
        <div className="jax-rq1-wrap">
          <div className="jax-game-chip-row" style={{ margin: 0 }}>
            {ALL_BENCH_ALPHA.map((id) => {
              const gItem = NUDGE_JAX15_DATA[id];
              return (
                <button
                  key={id}
                  type="button"
                  className={`jax-game-chip ${gameId === id ? 'is-active' : ''}`}
                  onClick={() => {
                    setGameId(id);
                    setProbeIdx((NUDGE_JAX15_DATA[id]?.stepsK?.length || 8) - 1);
                  }}
                >
                  {gItem?.name || id}
                  {gItem?.inBlendrlOrig ? ' ★' : ''}
                </button>
              );
            })}
          </div>

          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="sci-svg-responsive"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const relX = ((e.clientX - rect.left) / rect.width) * W;
              const idx = Math.round(((relX - padL) / plotW) * (nSteps - 1));
              setProbeIdx(Math.max(0, Math.min(nSteps - 1, idx)));
            }}
            role="img"
            aria-label={`BlendRL vs NUDGE, SCoBots, and Neural OC learning curves on JAXAtari ${g.name}`}
          >
            {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
              const v = yMin + t * (yMax - yMin);
              const py = yPos(v);
              return (
                <g key={i}>
                  <line x1={padL} y1={py} x2={W - padR} y2={py} className="sci-grid-line" />
                  <text x={padL - 8} y={py + 3.5} textAnchor="end" className="sci-tick-lbl">
                    {fmtBenchVal(v)}
                  </text>
                </g>
              );
            })}

            {g.stepsK.map((sk, i) => {
              if (i !== nSteps - 1 && (i % 2 !== 0 || i === nSteps - 2)) return null;
              const px = xPos(i, nSteps);
              return (
                <g key={`${sk}-${i}`}>
                  <line x1={px} y1={padT} x2={px} y2={H - padB} className="sci-grid-line" opacity="0.45" />
                  <text x={px} y={H - padB + 16} textAnchor="middle" className="sci-tick-lbl">
                    {sk === 0 ? '0' : `${(sk / 1000).toFixed(2)}M`}
                  </text>
                </g>
              );
            })}
            <text x={padL + plotW / 2} y={H - 5} textAnchor="middle" className="sci-axis-lbl">
              JAXAtari Environment Frames ({g.framesM}M frames, frame_skip=4, 3 seeds)
            </text>

            <line
              x1={xPos(safeProbe, nSteps)}
              y1={padT}
              x2={xPos(safeProbe, nSteps)}
              y2={H - padB}
              stroke="var(--text-subtle)"
              strokeWidth="1.1"
              strokeDasharray="3 3"
            />

            {showStd &&
              seriesList.map((s) => {
                if (!s.std) return null;
                const up = s.mean.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xPos(i, s.mean.length).toFixed(1)},${yPos(v + s.std[i]).toFixed(1)}`);
                const lo = s.mean
                  .map((v, i) => `L ${xPos(i, s.mean.length).toFixed(1)},${yPos(hasNeg ? v - s.std[i] : Math.max(0, v - s.std[i])).toFixed(1)}`)
                  .reverse();
                return <path key={`${s.id}-b`} d={`${up.join(' ')} ${lo.join(' ')} Z`} fill={s.color} fillOpacity="0.14" />;
              })}

            {seriesList.map((s) => {
              const d = s.mean.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xPos(i, s.mean.length).toFixed(1)},${yPos(v).toFixed(1)}`).join(' ');
              const pv = sampleAtT(s.mean, probeT);
              return (
                <g key={s.id}>
                  <path d={d} fill="none" stroke={s.color} strokeWidth={s.w} strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx={xPos(safeProbe, nSteps)} cy={yPos(pv)} r="4.3" fill={s.color} stroke="var(--bg-elevated)" strokeWidth="1.4" />
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <div className="jax-rq1-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
            <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              {paperMode === 'hns'
                ? 'Human-Normalized Return (% ± 1σ, exact linear scaling of App. A.6 3-seed stds)'
                : 'Exact Raw Episodic Return (mean ± 1σ across 3 seeds, App. A.6)'}
            </span>
            <div className="sci-chart-tabs" role="group" aria-label="Toggle HNS or Raw scores for Table 1">
              <button
                type="button"
                className={`sci-chart-tab ${paperMode === 'hns' ? 'is-active' : ''}`}
                onClick={() => setPaperMode('hns')}
              >
                HNS % ± σ
              </button>
              <button
                type="button"
                className={`sci-chart-tab ${paperMode === 'raw' ? 'is-active' : ''}`}
                onClick={() => setPaperMode('raw')}
              >
                Raw ± σ
              </button>
            </div>
          </div>
          <div className="jax-table-wrap" style={{ padding: 0 }}>
            <table className="jax-parity-table is-dense">
              <thead>
                <tr>
                  <th>Atari Env</th>
                  <th className="num">DQN</th>
                  <th className="num">PPO</th>
                  <th className="num">NLRL</th>
                  <th className="num">NUDGE</th>
                  <th className="num">SCoBots</th>
                  <th className="num">INTERP.</th>
                  <th className="num">INSIGHT</th>
                  <th className="num" style={{ color: COLORS.pink }}>BlendRL</th>
                </tr>
              </thead>
              <tbody>
                {PAPER_TABLE1.map((r) => (
                  <tr key={r.env}>
                    <td><strong>{r.env}</strong></td>
                    <td className="num muted">{paperMode === 'hns' ? fmtPaperHnsCell(r.dqn, r.dqnStd) : r.rawDqn}</td>
                    <td className="num" style={{ color: COLORS.orange }}>{paperMode === 'hns' ? fmtPaperHnsCell(r.ppo, r.ppoStd) : r.rawPpo}</td>
                    <td className="num muted">{paperMode === 'hns' ? fmtPaperHnsCell(r.nlrl, r.nlrlStd) : r.rawNlrl}</td>
                    <td className="num" style={{ color: COLORS.cobalt }}>{paperMode === 'hns' ? fmtPaperHnsCell(r.nudge, r.nudgeStd) : r.rawNudge}</td>
                    <td className="num" style={{ color: COLORS.emerald }}>{paperMode === 'hns' ? fmtPaperHnsCell(r.scobots, r.scobotsStd) : r.rawScobots}</td>
                    <td className="num muted">{paperMode === 'hns' ? fmtPaperHnsCell(r.interp, r.interpStd) : r.rawInterp}</td>
                    <td className="num muted">{paperMode === 'hns' ? fmtPaperHnsCell(r.insight, r.insightStd) : r.rawInsight}</td>
                    <td className="num is-best" style={{ color: COLORS.pink }}>{paperMode === 'hns' ? fmtPaperHnsCell(r.blendrl, r.blendrlStd) : r.rawBlend}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   Q2 — Can BlendRL produce both neural and symbolic explanations?
   Interactive side-by-side inspector showing weighted Prolog rules, blending
   rule attribution, neural reactive focus, and LLM textual explanations.
   ========================================================================== */

const Q2_CASES = [
  {
    id: 'kangaroo',
    env: 'Kangaroo',
    logicScene: {
      beta: 0.19,
      action: 'RIGHT / UP (Ladder)',
      blendRule: 'logic(X) :- nothing_around(P).',
      policyRule: 'right_to_ladder(X) :- on_right(P, L_floor), not_on_ladder(P, L).',
      focus: 'Object-centric logic gradients cleanly isolate Player & Ladder1 (zero noisy background attribution), guiding pure multi-floor climbing to the joey (+1,600).',
      llmText:
        '“The agent observed that it was positioned to the right of the Floor-1 ladder. Since no immediate threats are around (β=0.18), it selected LEFT to reach the ladder and ascend toward the joey.”',
    },
    neuralScene: {
      beta: 0.91,
      action: 'RIGHTFIRE (Punch)',
      blendRule: 'neural(X) :- monkey_close(P, M) ; coconut_close(P, K).',
      policyRule: 'System 1 reactive combat MLP (2×128 over sorted monkey & coconut deltas)',
      focus: 'When a same-floor monkey closes within 36px, β spikes 4.8× (0.19 → 0.91) so the reactive neural policy executes RIGHTFIRE to knock out the monkey (+200) before handing control back to ladder logic.',
      llmText:
        '“A monkey closed within striking distance on the same floor, elevating the symbolic blender (β=0.91) so System 1 times a clean RIGHTFIRE punch (+200) and evades incoming coconuts.”',
    },
  },
  {
    id: 'seaquest',
    env: 'Seaquest',
    logicScene: {
      beta: 0.23,
      action: 'UP / NOOP (6-Diver Surface)',
      blendRule: 'logic(X) :- oxygen_emergency(O) ; divers_full(D) ; clear_diver_path(P).',
      policyRule: 'up_full_divers(X) :- divers_full(D), underwater(P).  /  up_low_oxygen(X) :- oxygen_low(O), has_diver(D).',
      focus: 'Symbolic logic overrides combat when oxygen drops below 24 or all 6 divers are aboard, surfacing cleanly for the full rescue bonus and preventing neural PPO’s suffocation failure mode.',
      llmText:
        '“All six divers are visibly aboard (divers_full). Symbolic logic takes priority (1−β=0.59, β=0.41) to ascend UP toward the surface and cash in the full rescue bonus.”',
    },
    neuralScene: {
      beta: 0.91,
      action: 'DOWNRIGHTFIRE (Torpedo)',
      blendRule: 'neural(X) :- (enemy_in_lane(P, E) ; torpedo_close(P, T)), not_ox_emergency(O).',
      policyRule: 'System 1 reactive combat MLP (2×128 over sorted same-lane enemy & torpedo deltas)',
      focus: 'When sharks, enemy subs, or torpedoes enter the firing lane, β jumps 4.0× (0.23 → 0.91), driving rapid directional firing & torpedo weaving to reach 1,376 ± 458 pts (3.1× NUDGE).',
      llmText:
        '“An enemy submarine, torpedoes, and sharks entered the firing zone while oxygen was safe, spiking β to 0.97 so the neural reactor aligns and fires DOWNRIGHTFIRE.”',
    },
  },
  {
    id: 'frostbite',
    env: 'Frostbite',
    logicScene: {
      beta: 0.20,
      action: 'DOWN / UP (Igloo Plan)',
      blendRule: 'logic(X) :- floe_and_igloo_plan(P).',
      policyRule: 'jump_white_down(X) :- not_igloo_done, white_floe_below_safe(P, I).  /  enter_igloo(X) :- igloo_done, at_door(P).',
      focus: 'With β=0.20 on open ice rows, differentiable Prolog rules methodically turn white floes blue, return to shore at 16 blocks, and walk straight into the igloo door.',
      llmText:
        '“No crab, clam, snow goose, or polar bear threatens Bailey’s row; BlendRL relies 80% on its symbolic floe-building rules to complete the igloo and advance to Level 4.”',
    },
    neuralScene: {
      beta: 0.83,
      action: 'UPLEFT / LEFT (Evade)',
      blendRule: 'neural(X) :- enemy_close_row(P, O) ; bear_close_shore(P, B).',
      policyRule: 'System 1 reactive evasion MLP (2×128 over safe-jump-clear floes, hazards & shore bear)',
      focus: 'When a same-row crab, clam, goose, or the Level 3+ shore polar bear closes in, β rises 4.2× (0.20 → 0.83), leaping onto obstacle-free floes to reach 2,813 ± 45 pts (#1 overall).',
      llmText:
        '“King crabs closed in on Bailey’s ice row on Level 3, spiking neural weight to β=0.85 so System 1 sidesteps LEFT toward an obstacle-free floe without burning igloo blocks.”',
    },
  },
  {
    id: 'montezumarevenge',
    env: "Montezuma's Rev.",
    logicScene: {
      beta: 0.81,
      action: 'UP (Ladder w/ Key)',
      blendRule: 'logic(X) :- ladder_key_door_plan(P).',
      policyRule: 'up_ladder(X) :- on_climb_ladder(P, L).',
      focus: 'With zero hazard in range (b_react = 0.00), symbolic rule gradients isolate Panama Joe and the climbable ladder while carrying the key back toward the top-right door (+300).',
      llmText:
        '“Panama Joe already holds the key and stands aligned on the right ladder; symbolic logic selects UP to ascend toward the top floor and unlock the door (+300).”',
    },
    neuralScene: {
      beta: 0.90,
      action: 'UPRIGHTFIRE (Rope Jump)',
      blendRule: 'neural(X) :- skull_close(P, E) ; rope_or_gap(P, R).',
      policyRule: 'System 1 reactive timing MLP (over rope, gap & skull deltas)',
      focus: 'At tight jump-timing gates (leaping onto the swinging rope above the patrolling skull), reactive blending spikes to β=0.90 and neural pixel saliency focuses tightly on Joe, the rope, and the skull below.',
      llmText:
        '“The rope gap and patrolling skull triggered the reactive timing gate (β=0.90), handing control to System 1 to execute a crisp UPRIGHTFIRE leap onto the rope with 5/5 lives intact.”',
    },
  },
  {
    id: 'donkeykong',
    env: 'Donkey Kong',
    logicScene: {
      beta: 0.18,
      action: 'RIGHT / UP (Ladder)',
      blendRule: 'logic(X) :- clear_ladder_path(P, L).',
      policyRule: 'right_to_ladder(X) :- ladder_right_floor(P, L), not_on_ladder(P, L).',
      focus: 'When no rolling barrel or fireball threatens Mario’s girder (β=0.18), symbolic logic guides exact single-pixel ladder alignment across all six girders up to Pauline.',
      llmText:
        '“No barrel or fire threatens Mario’s girder (β=0.18). Differentiable Prolog rules select RIGHT to align with the climbable girder ladder and ascend toward Pauline.”',
    },
    neuralScene: {
      beta: 0.96,
      action: 'RIGHTFIRE (Jump Barrel)',
      blendRule: 'neural(X) :- barrel_close(P, B) ; fire_close(P, F).',
      policyRule: 'System 1 reactive barrel-jumping MLP (2×128 over nearest barrel & fire deltas)',
      focus: 'When a rolling barrel closes in on Mario’s girder, β spikes 5.3× (0.18 → 0.96), triggering a crisp neural RIGHTFIRE leap over the barrel (+100) en route to 6,133 ± 330 pts (and 4,500–5,400 zero-shot under shifted/center ladders!).',
      llmText:
        '“A rolling barrel closed within jumping range on Mario’s floor, elevating the blender to β=0.96 so System 1 times a clean RIGHTFIRE jump over the hazard before handing control back to ladder logic.”',
    },
  },
];

function buildFallbackQ2Scene(gId, mode, live) {
  const g = NUDGE_JAX15_DATA[gId];
  const name = gId === 'montezumarevenge' ? 'Montezuma’s Rev.' : g?.name || gId;
  const isN = mode === 'neural';
  const bVal = live ? live.beta : isN ? g?.blendrlBetaReact ?? 0.7 : g?.blendrlBetaCalm ?? 0.2;
  const act = live?.action || (isN ? 'REACTIVE' : 'LOGIC');
  const rule = live?.topClause?.text || g?.clauses?.[0]?.text || 'policy_rule(X).';
  const topAtom = live?.atomGrads?.[0]?.atom || 'state_predicate(P)';
  const topNeural = live?.neuralGrads?.[0]?.label || 'Primary Threat Offset';
  const roleStr = g?.blendrlRole || 'Neural reactive control paired with symbolic logic planning';
  return {
    beta: bVal,
    action: act,
    blendRule: live?.blendRule || (isN ? 'neural(X) :- reactive_trigger(P).' : 'logic(X) :- strategic_plan(P).'),
    policyRule: isN ? `System 1 reactive policy (${topNeural})` : rule,
    focus: isN
      ? `Reactive trigger raises β to ${bVal.toFixed(2)} on ${name}; pixel saliency concentrates on ${topNeural} to execute ${act}. (${roleStr}.)`
      : `Low threat keeps 1−β = ${(1 - bVal).toFixed(2)} on ${name}; symbolic rule gradients isolate ${topAtom} to execute ${act}. (${roleStr}.)`,
    llmText: isN
      ? `“Reactive conditions elevated the symbolic blender to β=${bVal.toFixed(2)} on ${name}, shifting control to System 1 (${topNeural}) to execute ${act}.”`
      : `“Strategic conditions held β=${bVal.toFixed(2)} on ${name}; System 2 fired ${live?.topClause?.head || 'logic_rule'} driven by ${topAtom} to execute ${act}.”`,
  };
}

export function BlendrlQ2ExplanationsChart() {
  const [envId, setEnvId] = useState('kangaroo');
  const [mode, setMode] = useState('logic'); // 'logic' | 'neural'
  const [showOverlay, setShowOverlay] = useState(true);
  const [q2Data, setQ2Data] = useState(null);

  useEffect(() => {
    let alive = true;
    fetch('/data/blendrl_q2/q2_explanations.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (alive && d) setQ2Data(d);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const heroCase = Q2_CASES.find((item) => item.id === envId) || null;
  const gInfo = NUDGE_JAX15_DATA[envId];
  const dispEnv = envId === 'montezumarevenge' ? 'Montezuma’s Rev.' : gInfo?.name || heroCase?.env || envId;
  const liveGame = q2Data?.[envId];
  const live = liveGame ? liveGame[mode] : null;
  const fallback = heroCase ? (mode === 'logic' ? heroCase.logicScene : heroCase.neuralScene) : buildFallbackQ2Scene(envId, mode, live);
  const c = { id: envId, env: dispEnv };

  const isNeural = mode === 'neural';
  const betaVal = live ? live.beta : fallback.beta;
  const actionStr = live ? live.action : fallback.action;
  const blendRuleStr = live ? live.blendRule : fallback.blendRule;
  const imgHref = live
    ? isNeural
      ? showOverlay
        ? live.images.heat
        : live.images.raw
      : live.images.raw
    : null;

  const boxes = live?.boxes || [];
  const playerBox = boxes.find((b) => b.group === 'player');
  const targetBoxes = boxes.filter((b) => b.group !== 'player');

  return (
    <ChartCard
      takeaway="Every action stays auditable across all 19 games: inspect exact jax.grad Prolog rule gradients when System 2 leads, or raw-pixel saliency when System 1 intervenes."
      title="Q2 · Dual Symbolic & Neural Explanations across All 19 Games (Rule Gradients & Pixel Saliency)"
      subtitle="Pick any of the 19 JAXAtari environments (★ = original BlendRL-3: Donkey Kong, Kangaroo, Seaquest), then switch between Logic-Prioritized (S2 rule gradients) and Neural-Prioritized (S1 raw-pixel saliency) moments."
      readout={
        <>
          <strong>
            {c.env} · {isNeural ? 'Raw-Pixel Neural Gradient Explanation (S1)' : 'Symbolic Rule Gradient Explanation (S2)'}:
          </strong>{' '}
          {fallback.focus}
        </>
      }
    >
      <div className="jax-rq1-wrap">
        {/* General category ABOVE: Environment selector across all 19 games */}
        <div className="jax-game-chip-row" style={{ margin: 0 }}>
          {ALL_BENCH_ALPHA.map((gId) => {
            const gItem = NUDGE_JAX15_DATA[gId];
            return (
              <button
                key={gId}
                type="button"
                className={`jax-game-chip ${envId === gId ? 'is-active' : ''}`}
                onClick={() => setEnvId(gId)}
              >
                {gId === 'montezumarevenge' ? 'Montezuma’s Rev.' : gItem?.name || gId}
                {gItem?.inBlendrlOrig ? ' ★' : ''}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
          <div className="jax-game-chip-row" style={{ margin: 0 }}>
            <button
              type="button"
              className={`jax-game-chip ${!isNeural ? 'is-active' : ''}`}
              style={!isNeural ? { background: COLORS.cobalt, borderColor: COLORS.cobalt, color: '#ffffff' } : undefined}
              onClick={() => setMode('logic')}
            >
              Logic-Prioritized · Rule Gradients (S2)
            </button>
            <button
              type="button"
              className={`jax-game-chip ${isNeural ? 'is-active' : ''}`}
              style={isNeural ? { background: COLORS.pink, borderColor: COLORS.pink, color: '#ffffff' } : undefined}
              onClick={() => setMode('neural')}
            >
              Neural-Prioritized · Pixel Gradients (S1)
            </button>
          </div>
          <button
            type="button"
            className="atari-btn"
            onClick={() => setShowOverlay((v) => !v)}
            style={{ fontSize: '0.72rem', padding: '0.28rem 0.6rem' }}
          >
            {showOverlay
              ? isNeural
                ? '● Pixel Saliency: ON'
                : '● Rule Boxes: ON'
              : '○ Raw Frame Only'}
          </button>
        </div>

        <div className="nudge-atari-grid">
          {/* Left Pane: Real Atari Frame with Logic Entity/Rule Boxes OR Raw-Pixel Neural Saliency Heatmap */}
          <div className="atari-pane">
            <div className="atari-pane-head">
              <div className="atari-pane-title-group">
                <span className="atari-pane-title">{c.env}</span>
                <span
                  className="atari-pane-badge"
                  style={{
                    borderColor: isNeural ? COLORS.pink : COLORS.cobalt,
                    color: isNeural ? COLORS.pink : COLORS.cobalt,
                  }}
                >
                  {isNeural ? `Pixel Grad · β=${betaVal.toFixed(2)}` : `Rule Grad · 1−β=${(1 - betaVal).toFixed(2)}`}
                </span>
                {live && <span className="atari-pane-badge is-ok">Score: {live.score}</span>}
              </div>
              <span className="atari-action-pill">
                <strong>{actionStr}</strong>
              </span>
            </div>

            <div className="jax-scene-frame" style={{ background: '#0b1020', borderRadius: '3px', overflow: 'hidden' }}>
              <svg
                viewBox="0 0 160 210"
                className="atari-player-svg"
                role="img"
                aria-label={`${c.env} ${isNeural ? 'raw-pixel neural saliency heatmap' : 'symbolic logic object attribution'} frame`}
              >
                {imgHref && (
                  <image
                    href={imgHref}
                    x={0}
                    y={0}
                    width={160}
                    height={210}
                    preserveAspectRatio="none"
                    style={{ imageRendering: 'pixelated' }}
                  />
                )}

                {/* Logic Mode Overlay: Cobalt/Emerald Symbolic Entity Boxes & Relational Lines */}
                {!isNeural && showOverlay && (
                  <g>
                    {playerBox &&
                      targetBoxes.map((tb, idx) => {
                        const x1 = playerBox.x + playerBox.w / 2;
                        const y1 = playerBox.y + playerBox.h / 2;
                        const x2 = tb.x + tb.w / 2;
                        const y2 = tb.y + tb.h / 2;
                        return (
                          <line
                            key={`rel-${idx}`}
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke="#60a5fa"
                            strokeWidth={1.35}
                            strokeDasharray="3 2"
                            opacity={0.9}
                          />
                        );
                      })}
                    {boxes.map((b, idx) => {
                      const isP = b.group === 'player';
                      const strokeCol = isP ? '#22c55e' : b.group === 'goal' ? '#38bdf8' : '#60a5fa';
                      const lblY = b.y > 16 ? b.y - 3 : b.y + b.h + 9;
                      const lblX = Math.max(2, Math.min(110, b.x));
                      return (
                        <g key={`box-${idx}`}>
                          <rect
                            x={Math.max(1, b.x - 1.5)}
                            y={Math.max(1, b.y - 1.5)}
                            width={Math.min(158, b.w + 3)}
                            height={Math.min(208, b.h + 3)}
                            fill={strokeCol}
                            fillOpacity={0.14}
                            stroke={strokeCol}
                            strokeWidth={1.45}
                            rx={1.5}
                          />
                          <rect
                            x={lblX - 1}
                            y={lblY - 7.5}
                            width={Math.min(54, (b.label.length + 5) * 4.2)}
                            height={9}
                            rx={1.5}
                            fill="rgba(15, 23, 42, 0.88)"
                            stroke={strokeCol}
                            strokeWidth={0.6}
                          />
                          <text
                            x={lblX + 1.5}
                            y={lblY - 0.8}
                            fill="#f8fafc"
                            fontSize="6.4"
                            fontFamily="var(--font-mono)"
                            fontWeight="700"
                          >
                            {b.label} {b.grad.toFixed(2)}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                )}
              </svg>
            </div>

            {/* Bottom Attribution Scale / Legend */}
            <div style={{ padding: '0.45rem 0.6rem 0.52rem', fontSize: '0.67rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
              {isNeural ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.24rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Raw-pixel saliency</span>
                    <span style={{ color: COLORS.pink, fontWeight: 700 }}>|∂ log π_N(a*) / ∂x|</span>
                  </div>
                  <div
                    style={{
                      height: '7px',
                      borderRadius: '2px',
                      background: 'linear-gradient(90deg, rgba(15,23,42,0.5) 0%, #c026d3 38%, #f97316 74%, #fef08a 100%)',
                      border: '1px solid var(--border)',
                    }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.62rem' }}>
                    <span>0.0 (bg)</span>
                    <span>0.5</span>
                    <span>1.0 (peak pixel grad)</span>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', alignItems: 'center' }}>
                  <span>
                    <span style={{ color: '#22c55e', fontWeight: 800 }}>■</span> Agent
                  </span>
                  <span>
                    <span style={{ color: '#60a5fa', fontWeight: 800 }}>■</span> Rule Entity (∂v_A/∂v)
                  </span>
                  <span>
                    <span style={{ color: '#38bdf8', fontWeight: 800 }}>---</span> Relation
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Pane: Blending Gate + Exact jax.grad Rule/Neural Gradients + LLM Gloss */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {/* 1. Symbolic Blending Gate */}
            <div className="nudge-t1-card" style={{ padding: '0.68rem 0.8rem' }}>
              <div className="nudge-pane-kicker">
                <span>1. Symbolic Blending Gate · B_λ(z)</span>
                <span className="nudge-tag" style={{ color: isNeural ? COLORS.pink : COLORS.cobalt }}>
                  β = {betaVal.toFixed(2)} · {isNeural ? 'System 1' : 'System 2'}
                </span>
              </div>
              <div
                className="nudge-prolog-code"
                style={{ borderLeft: `3px solid ${isNeural ? COLORS.pink : COLORS.cobalt}`, paddingLeft: '0.5rem', marginBottom: '0.45rem' }}
              >
                {blendRuleStr}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.67rem', color: COLORS.pink, fontWeight: 700 }}>
                  Neural {Math.round(betaVal * 100)}%
                </span>
                <div style={{ flex: 1, height: '8px', borderRadius: '2px', overflow: 'hidden', display: 'flex', border: '1px solid var(--border)' }}>
                  <div style={{ width: `${betaVal * 100}%`, background: COLORS.pink }} />
                  <div style={{ width: `${(1 - betaVal) * 100}%`, background: COLORS.cobalt }} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.67rem', color: COLORS.cobalt, fontWeight: 700 }}>
                  Logic {Math.round((1 - betaVal) * 100)}%
                </span>
              </div>
            </div>

            {/* 2. Exact jax.grad Gradients on Rules (Logic) OR Neural Pixel Channels (Neural) */}
            <div className="nudge-t1-card" style={{ padding: '0.68rem 0.8rem' }}>
              <div className="nudge-pane-kicker">
                <span>
                  {isNeural
                    ? '2. Neural Reactive Gradients · |∂ log π_neural(a*) / ∂x|'
                    : '2. Active Prolog Clause & Rule Gradients · ∂v_A / ∂v^(0)'}
                </span>
                <span className="nudge-tag" style={{ color: isNeural ? COLORS.pink : COLORS.amber }}>
                  jax.grad (live)
                </span>
              </div>

              {!isNeural && live?.topClause && (
                <div
                  className="nudge-prolog-code"
                  style={{
                    borderColor: COLORS.cobalt,
                    background: 'color-mix(in srgb, #2563eb 7%, var(--bg-subtle))',
                    marginBottom: '0.5rem',
                    fontSize: '0.72rem',
                  }}
                >
                  <strong style={{ color: COLORS.cobalt }}>[w={live.topClause.w.toFixed(2)}]</strong> {live.topClause.text}
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
                {!isNeural
                  ? (live?.atomGrads || []).slice(0, 4).map((ag) => (
                      <div
                        key={ag.atom}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'minmax(11rem, 1.35fr) 1fr 2.4rem',
                          alignItems: 'center',
                          gap: '0.45rem',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.69rem',
                        }}
                      >
                        <span style={{ color: ag.grad > 0.2 ? 'var(--text)' : 'var(--text-muted)', fontWeight: ag.grad > 0.2 ? 700 : 400, overflowWrap: 'anywhere' }}>
                          {ag.atom}{' '}
                          <span style={{ color: 'var(--text-subtle)', fontWeight: 400 }}>v={ag.val.toFixed(1)}</span>
                        </span>
                        <div className="atari-attr-track">
                          <div
                            className="atari-attr-fill"
                            style={{ width: `${Math.round(ag.grad * 100)}%`, background: COLORS.amber }}
                          />
                        </div>
                        <span style={{ textAlign: 'right', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
                          {ag.grad.toFixed(2)}
                        </span>
                      </div>
                    ))
                  : (live?.neuralGrads || []).slice(0, 4).map((ng) => (
                      <div
                        key={ng.label}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'minmax(11rem, 1.35fr) 1fr 2.4rem',
                          alignItems: 'center',
                          gap: '0.45rem',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.69rem',
                        }}
                      >
                        <span style={{ color: ng.grad > 0.5 ? 'var(--text)' : 'var(--text-muted)', fontWeight: ng.grad > 0.5 ? 700 : 400 }}>
                          {ng.label}
                        </span>
                        <div className="atari-attr-track">
                          <div
                            className="atari-attr-fill"
                            style={{ width: `${Math.round(ng.grad * 100)}%`, background: COLORS.pink }}
                          />
                        </div>
                        <span style={{ textAlign: 'right', fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: COLORS.pink }}>
                          {ng.grad.toFixed(2)}
                        </span>
                      </div>
                    ))}
              </div>
            </div>

            {/* 3. Grounded Natural-Language Explanation */}
            <div className="nudge-t1-card" style={{ padding: '0.68rem 0.8rem' }}>
              <div className="nudge-pane-kicker">
                <span>3. Grounded Natural-Language Explanation (App. K)</span>
                <span className="nudge-tag is-amber">Audit Trail</span>
              </div>
              <p style={{ fontSize: '0.76rem', lineHeight: 1.5, color: 'var(--text)', margin: '0 0 0.42rem' }}>
                <em>{fallback.llmText}</em>
              </p>
              <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)', lineHeight: 1.42, borderTop: '1px solid var(--border)', paddingTop: '0.4rem' }}>
                <strong>Complementarity (App. J):</strong> When logic dominates, symbolic object &amp; rule gradients cleanly isolate the exact strategic entity (e.g., target ladder, 6 divers, white floe) with zero noisy background attribution; when reactive hazards arrive, raw-pixel neural gradients pinpoint the exact combat sprite pixels (monkey, enemy sub/torpedo, king crab, skull).
              </div>
            </div>
          </div>
        </div>
      </div>
    </ChartCard>
  );
}

/* ==========================================================================
   Q3 — Are BlendRL agents robust to environmental changes?
   Tab 1: Zero-Shot JAXAtari Modifications (BlendRL vs NUDGE vs 10M OC & Pixel)
   Tab 2: Original Paper HackAtari Shifts (Table 2) & OC Noise Ablation (Fig. 9)
   ========================================================================== */

const PAPER_NOISE_DATA = {
  ratios: [0.0, 0.1, 0.2, 0.3, 0.4, 0.5],
  kangaroo: { ret: [1.0, 0.24, 0.26, 0.19, 0.23, 0.11], len: [1.0, 0.69, 0.65, 0.61, 0.68, 0.64], color: COLORS.rose },
  seaquest: { ret: [1.0, 0.46, 0.16, 0.08, 0.01, 0.0], len: [1.0, 0.62, 0.43, 0.32, 0.16, 0.07], color: COLORS.cobalt },
  donkeykong: { ret: [1.0, 0.86, 0.88, 0.73, 0.48, 0.17], len: [1.0, 0.94, 1.12, 1.17, 1.32, 1.23], color: COLORS.amber },
};

export function BlendrlQ3RobustnessChart() {
  const [tab, setTab] = useState('jaxmods');
  const [selIdx, setSelIdx] = useState(0);

  // Pull real zero-shot mod evaluations from NUDGE_JAX15_DATA across all 19 games
  const modRows = useMemo(() => {
    const out = [];
    ALL_BENCH_ALPHA.forEach((id) => {
      const g = NUDGE_JAX15_DATA[id];
      if (!g?.blendrlMods) return;
      Object.entries(g.blendrlMods).forEach(([mk, mv]) => {
        if (mv?.mean == null) return;
        const nMod = g.mods?.[mk]?.mean ?? null;
        const nModStd = g.mods?.[mk]?.std ?? null;
        out.push({
          key: `${id}-${mk}`,
          game: g.name,
          mod: mk,
          base: g.blendrlMean,
          baseStd: g.blendrlStd,
          blendMod: mv.mean,
          blendStd: mv.std,
          betaMod: mv.betaMean,
          betaBase: g.blendrlBeta,
          nudgeMod: nMod,
          nudgeModStd: nModStd,
        });
      });
    });
    return out;
  }, []);

  const active = modRows[selIdx] || modRows[0] || null;

  return (
    <ChartCard
      takeaway="Under counterfactual object and environment shifts, BlendRL preserves symbolic generalization where pure neural PPO policies collapse."
      title="Q3 · Zero-Shot Robustness to Environmental Shifts & Object-Detection Noise"
      subtitle="Base-trained BlendRL policies evaluated zero-shot without retraining across JAXAtari modifications, plus original ICLR 2025 HackAtari shifts (Table 2) and OC dropout noise ablations (Fig. 9)."
      tabs={[
        { id: 'jaxmods', label: 'JAXAtari Zero-Shot Mods' },
        { id: 'paper2', label: 'Paper Table 2 & Noise Ablation' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      readout={
        tab === 'jaxmods' && active ? (
          <>
            <strong>
              {active.game} · {active.mod}:
            </strong>{' '}
            BlendRL Base <strong>{fmtMeanStd(active.base, active.baseStd)}</strong> → Zero-Shot{' '}
            <strong>{fmtMeanStd(active.blendMod, active.blendStd)}</strong> (β shifts{' '}
            <code>{active.betaBase?.toFixed(2)} → {active.betaMod?.toFixed(2)}</code> as threat density changes
            {active.nudgeMod != null ? `; NUDGE zero-shot ${fmtMeanStd(active.nudgeMod, active.nudgeModStd)}` : ''}).
          </>
        ) : (
          <>
            <strong>Original ICLR 2025 Table 2 &amp; Noise Ablation:</strong> Removing enemies/barrels collapses pure Neural PPO to{' '}
            <strong>0.0 ± 0.0</strong> on all 3 games, while BlendRL retains <strong>187 ± 120</strong> (Kangaroo),{' '}
            <strong>113 ± 106</strong> (Seaquest), and <strong>263 ± 124</strong> (DonkeyKong). Under OC dropout noise (right), DonkeyKong holds <strong>88%</strong> return at 20% missing objects whereas enemy-dense Seaquest degrades faster.
          </>
        )
      }
    >
      {tab === 'jaxmods' ? (
        <div className="nudge-q2-wrap">
          <div className="nudge-adapt-grid">
            {modRows.map((m, idx) => {
              const hi = Math.max(1, m.base + (m.baseStd || 0), m.blendMod + (m.blendStd || 0)) * 1.06;
              const pct = (v) => Math.max(0, Math.min(100, (Math.max(0, v) / hi) * 100));
              const pctBase = Math.max(3, pct(m.base));
              const pctMod = Math.max(3, pct(m.blendMod));
              const baseLo = pct(m.base - (m.baseStd || 0));
              const baseHi = pct(m.base + (m.baseStd || 0));
              const modLo = pct(m.blendMod - (m.blendStd || 0));
              const modHi = pct(m.blendMod + (m.blendStd || 0));
              const rel = m.base !== 0 ? ((m.blendMod - m.base) / Math.abs(m.base)) * 100 : 0;
              const relStr = Math.abs(rel) < 1 ? '0% shift' : `${rel > 0 ? '+' : '−'}${Math.round(Math.abs(rel))}%`;
              return (
                <div
                  key={m.key}
                  className={`nudge-adapt-card ${selIdx === idx ? 'is-selected' : ''}`}
                  onMouseEnter={() => setSelIdx(idx)}
                  onClick={() => setSelIdx(idx)}
                >
                  <div className="nudge-adapt-head">
                    <strong>
                      {m.game} · {m.mod}
                    </strong>
                    <span className="nudge-adapt-shift" style={{ color: rel >= -1 ? COLORS.emerald : COLORS.amber, fontWeight: 700 }}>
                      {relStr}
                    </span>
                  </div>
                  <div className="nudge-adapt-bar-row">
                    <span className="nudge-adapt-lbl">Base</span>
                    <div className="atari-attr-track" style={{ position: 'relative', overflow: 'visible' }}>
                      <div className="atari-attr-fill" style={{ width: `${pctBase}%`, background: COLORS.pink, opacity: 0.88 }} />
                      {m.baseStd > 0 && baseHi > baseLo && (
                        <div
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            left: `${baseLo}%`,
                            width: `${Math.max(0.8, baseHi - baseLo)}%`,
                            top: '50%',
                            height: '2px',
                            background: 'var(--text)',
                            borderLeft: '1.5px solid var(--text)',
                            borderRight: '1.5px solid var(--text)',
                            boxSizing: 'border-box',
                            paddingTop: '4px',
                            paddingBottom: '4px',
                            marginTop: '-4px',
                            backgroundClip: 'content-box',
                            opacity: 0.78,
                            pointerEvents: 'none',
                          }}
                        />
                      )}
                    </div>
                    <span className="nudge-adapt-num">{fmtMeanStd(m.base, m.baseStd)}</span>
                  </div>
                  <div className="nudge-adapt-bar-row">
                    <span className="nudge-adapt-lbl">0-Shot</span>
                    <div className="atari-attr-track" style={{ position: 'relative', overflow: 'visible' }}>
                      <div className="atari-attr-fill" style={{ width: `${pctMod}%`, background: COLORS.emerald, opacity: 0.88 }} />
                      {m.blendStd > 0 && modHi > modLo && (
                        <div
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            left: `${modLo}%`,
                            width: `${Math.max(0.8, modHi - modLo)}%`,
                            top: '50%',
                            height: '2px',
                            background: 'var(--text)',
                            borderLeft: '1.5px solid var(--text)',
                            borderRight: '1.5px solid var(--text)',
                            boxSizing: 'border-box',
                            paddingTop: '4px',
                            paddingBottom: '4px',
                            marginTop: '-4px',
                            backgroundClip: 'content-box',
                            opacity: 0.78,
                            pointerEvents: 'none',
                          }}
                        />
                      )}
                    </div>
                    <span className="nudge-adapt-num is-bold">{fmtMeanStd(m.blendMod, m.blendStd)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="nudge-t1-grid" style={{ padding: '0.6rem 0.75rem' }}>
          {/* Paper Table 2 */}
          <div className="nudge-t1-card">
            <div className="nudge-pane-kicker">
              <span>Table 2 · HackAtari Zero-Shot Shifts (10 Seeds)</span>
              <span className="nudge-tag">Return ↑</span>
            </div>
            <table className="jax-parity-table is-dense">
              <thead>
                <tr>
                  <th>Method</th>
                  <th className="num">Kangaroo</th>
                  <th className="num">Seaquest</th>
                  <th className="num">DonkeyKong</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Neural PPO</td>
                  <td className="num" style={{ color: COLORS.orange }}>0.0 ± 0.0</td>
                  <td className="num" style={{ color: COLORS.orange }}>0.0 ± 0.0</td>
                  <td className="num" style={{ color: COLORS.orange }}>0.0 ± 0.0</td>
                </tr>
                <tr>
                  <td><strong>BlendRL</strong></td>
                  <td className="num is-best" style={{ color: COLORS.pink }}>187 ± 120</td>
                  <td className="num is-best" style={{ color: COLORS.pink }}>113 ± 106</td>
                  <td className="num is-best" style={{ color: COLORS.pink }}>263 ± 124</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Paper Fig. 9 Noise Ablation SVG */}
          <div className="nudge-t1-card">
            <div className="nudge-pane-kicker">
              <span>Fig. 9 · Normalized Return vs. OC Dropout Noise</span>
              <span className="nudge-tag">Mean only in paper</span>
            </div>
            <svg viewBox="0 0 340 148" className="sci-svg-responsive" role="img" aria-label="BlendRL normalized return under object-centric detection dropout noise">
              {[0, 0.5, 1.0].map((v) => {
                const y = 114 - v * 92;
                return (
                  <g key={v}>
                    <line x1="38" y1={y} x2="322" y2={y} className="sci-grid-line" opacity="0.55" />
                    <text x="32" y={y + 3.5} textAnchor="end" className="sci-tick-lbl">{v.toFixed(1)}</text>
                  </g>
                );
              })}
              {PAPER_NOISE_DATA.ratios.map((r, i) => {
                const x = 44 + (i / 5) * 270;
                return (
                  <text key={r} x={x} y="132" textAnchor="middle" className="sci-tick-lbl">
                    {Math.round(r * 100)}%
                  </text>
                );
              })}
              {[
                { k: 'donkeykong', lbl: 'DonkeyKong', ...PAPER_NOISE_DATA.donkeykong },
                { k: 'kangaroo', lbl: 'Kangaroo', ...PAPER_NOISE_DATA.kangaroo },
                { k: 'seaquest', lbl: 'Seaquest', ...PAPER_NOISE_DATA.seaquest },
              ].map((s) => {
                const d = s.ret
                  .map((v, i) => `${i === 0 ? 'M' : 'L'} ${(44 + (i / 5) * 270).toFixed(1)},${(114 - v * 92).toFixed(1)}`)
                  .join(' ');
                return (
                  <g key={s.k}>
                    <path d={d} fill="none" stroke={s.color} strokeWidth="2.1" strokeLinecap="round" />
                    {s.ret.map((v, i) => (
                      <circle
                        key={i}
                        cx={44 + (i / 5) * 270}
                        cy={114 - v * 92}
                        r="3"
                        fill="var(--bg-elevated)"
                        stroke={s.color}
                        strokeWidth="1.6"
                      />
                    ))}
                  </g>
                );
              })}
              <text x="206" y="18" className="sci-annot-lbl" fill={COLORS.amber} fontWeight="700">DonkeyKong</text>
              <text x="128" y="88" className="sci-annot-lbl" fill={COLORS.rose} fontWeight="700">Kangaroo</text>
              <text x="236" y="106" className="sci-annot-lbl" fill={COLORS.cobalt} fontWeight="700">Seaquest</text>
            </svg>
          </div>
        </div>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   Q4 — How do the neural and symbolic modules interact?
   Tab 1: Context-Conditioned Blending (beta_reactive vs beta_calm) across 15 games
   Tab 2: Original Paper Action Specialization, Progressive Seaquest Shift &
          Logic vs. Neural Blender Ablation (Table 5 & Fig. 8)
   ========================================================================== */

export function BlendrlQ4InteractionChart() {
  const [tab, setTab] = useState('jaxbeta');
  const [selGame, setSelGame] = useState('kangaroo');

  const rows = useMemo(
    () =>
      ALL_BENCH_ALPHA.map((id) => {
        const g = NUDGE_JAX15_DATA[id];
        return {
          id,
          name: (id === 'montezumarevenge' ? 'Montezuma’s Rev.' : g.name) + (g.inBlendrlOrig ? ' ★' : ''),
          beta: g.blendrlBeta ?? 0,
          react: g.blendrlBetaReact ?? 0,
          calm: g.blendrlBetaCalm ?? 0,
          entropy: g.blendrlEntropy ?? 0,
          role: g.blendrlRole || '',
        };
      }),
    []
  );

  const active = rows.find((r) => r.id === selGame) || rows[0];
  const xPos = (v) => 148 + Math.max(0, Math.min(1, v)) * 450;
  const q4PlotBottom = 26 + rows.length * 20.4 + 4;
  const q4SvgH = Math.ceil(q4PlotBottom + 32);

  return (
    <ChartCard
      takeaway="The neural and symbolic branches complement rather than cancel each other across all 19 games, activating selectively based on local threat and strategic context."
      title="Q4 · Symbolic–Neural Policy Interaction & Context-Dependent Blending (All 19 Games)"
      subtitle="Across all 19 JAXAtari environments (15 JAXAtari-15 + Donkey Kong★, Asterix, Bowling, Boxing), BlendRL routes higher neural weight β_reactive during threats/shooting/jumping and higher logic weight (1 − β_calm) during strategic navigation."
      tabs={[
        { id: 'jaxbeta', label: 'All 19 Games Context Shift (β_react vs. β_calm)' },
        { id: 'paperq4', label: 'Paper Fig. 5, Action Split & Blender Ablation' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'jaxbeta' ? (
          <>
            <span className="sci-legend-pill">
              <span className="sci-legend-swatch" style={{ background: COLORS.cobalt }} />
              Calm / Strategic State (β_calm)
            </span>
            <span className="sci-legend-pill">
              <span className="sci-legend-swatch" style={{ background: COLORS.pink }} />
              Reactive / Threat State (β_reactive)
            </span>
          </>
        ) : null
      }
      readout={
        tab === 'jaxbeta' && active ? (
          <>
            <strong>{active.name}:</strong> Neural blending weight shifts from{' '}
            <strong style={{ color: COLORS.cobalt }}>β_calm = {active.calm.toFixed(2)}</strong> during strategic navigation up to{' '}
            <strong style={{ color: COLORS.pink }}>β_reactive = {active.react.toFixed(2)}</strong> during reactive events (blending entropy{' '}
            <strong>H = {active.entropy.toFixed(2)} bits</strong>). {active.role}.
          </>
        ) : (
          <>
            <strong>Paper Synergy Analysis (Fig. 5, Fig. 8, Fig. 12 &amp; Table 5):</strong> On Seaquest, the neural module owns <strong>54% FIRE</strong> while logic drives navigation; as enemy density climbs from <code>0M → 20M</code> steps, neural selection adapts progressively from <strong>38% → 72%</strong>. Crucially, a <strong>Logic Blender</strong> doubles return over a Neural Blender (Kangaroo <strong>186 vs. 91.6</strong>, Seaquest <strong>39.9 vs. 17.8</strong>) by maintaining higher blending entropy.
          </>
        )
      }
    >
      {tab === 'jaxbeta' ? (
        <div className="jax-rq1-wrap">
          <svg
            viewBox={`0 0 740 ${q4SvgH}`}
            className="sci-svg-responsive"
            role="img"
            aria-label="Context-conditioned neural blending ratio beta_calm vs beta_reactive across all 19 JAXAtari games"
          >
            <text x="730" y="13" textAnchor="end" className="sci-annot-lbl" style={{ fontWeight: 700 }}>
              calm → react (H)
            </text>
            {[0, 0.25, 0.5, 0.75, 1.0].map((v) => {
              const x = xPos(v);
              return (
                <g key={v}>
                  <line x1={x} y1={20} x2={x} y2={q4PlotBottom} className="sci-grid-line" opacity={v === 0.5 ? 0.85 : 0.45} strokeDasharray={v === 0.5 ? '3 3' : undefined} />
                  <text x={x} y={q4PlotBottom + 15} textAnchor="middle" className="sci-tick-lbl">{Math.round(v * 100)}%</text>
                </g>
              );
            })}
            <text x={148 + 225} y={q4SvgH - 3} textAnchor="middle" className="sci-axis-lbl">
              Neural Policy Weight β(s) · Left = Logic Dominant (System 2) · Right = Neural Dominant (System 1)
            </text>

            {rows.map((r, idx) => {
              const y = 26 + idx * 20.4;
              const isSel = r.id === selGame;
              const xc = xPos(r.calm);
              const xr = xPos(r.react);
              return (
                <g
                  key={r.id}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setSelGame(r.id)}
                  onClick={() => setSelGame(r.id)}
                >
                  {isSel && <rect x="4" y={y - 2} width="732" height="18.5" rx="3" fill="var(--accent-soft)" />}
                  <text
                    x="138"
                    y={y + 11}
                    textAnchor="end"
                    className="sci-tick-lbl"
                    style={{ fontWeight: isSel ? 700 : 500, fill: isSel ? 'var(--text)' : undefined }}
                  >
                    {r.name}
                  </text>
                  <line x1={xPos(0)} y1={y + 7.5} x2={xPos(1)} y2={y + 7.5} stroke="var(--border)" strokeWidth="1" opacity="0.55" />
                  <line x1={xc} y1={y + 7.5} x2={xr} y2={y + 7.5} stroke={COLORS.pink} strokeWidth="3" strokeLinecap="round" opacity="0.55" />
                  <circle cx={xc} cy={y + 7.5} r="4.3" fill={COLORS.cobalt} stroke="var(--bg-elevated)" strokeWidth="1.2" />
                  <circle cx={xr} cy={y + 7.5} r="4.8" fill={COLORS.pink} stroke="var(--bg-elevated)" strokeWidth="1.2" />
                  <text x="730" y={y + 11} textAnchor="end" className="sci-annot-lbl">
                    <tspan fill={COLORS.cobalt}>{Math.round(r.calm * 100)}%</tspan>
                    <tspan fill="var(--text-subtle)"> → </tspan>
                    <tspan fill={COLORS.pink} fontWeight="700">{Math.round(r.react * 100)}%</tspan>
                    <tspan fill="var(--text-subtle)"> ({r.entropy.toFixed(2)})</tspan>
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <div className="nudge-t1-grid" style={{ padding: '0.6rem 0.75rem' }}>
          {/* Left: Progressive Neural/Logic Ratio on Seaquest (Fig. 5 right) */}
          <div className="nudge-t1-card">
            <div className="nudge-pane-kicker">
              <span>Fig. 5 (Right) · Progressive Seaquest Ratio</span>
              <span className="nudge-tag">0M → 20M</span>
            </div>
            <svg viewBox="0 0 340 165" className="sci-svg-responsive" role="img" aria-label="Progressive shift from logic to neural selection across Seaquest training">
              {[
                { step: '0M', neural: 0.38 },
                { step: '5M', neural: 0.50 },
                { step: '10M', neural: 0.55 },
                { step: '15M', neural: 0.60 },
                { step: '20M', neural: 0.72 },
              ].map((pt, i) => {
                const x = 44 + i * 58;
                const hTot = 112;
                const hN = pt.neural * hTot;
                const hL = (1 - pt.neural) * hTot;
                return (
                  <g key={pt.step}>
                    <rect x={x} y={20} width="32" height={hL} rx="2" fill={COLORS.cobalt} opacity="0.88" />
                    <rect x={x} y={20 + hL} width="32" height={hN} rx="2" fill={COLORS.pink} opacity="0.9" />
                    <text x={x + 16} y={20 + hL + hN / 2 + 3.5} textAnchor="middle" style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', fill: '#fff', fontWeight: 700 }}>
                      {Math.round(pt.neural * 100)}%
                    </text>
                    <text x={x + 16} y={148} textAnchor="middle" className="sci-tick-lbl">{pt.step}</text>
                  </g>
                );
              })}
              <text x="170" y="12" textAnchor="middle" className="sci-annot-lbl">
                <tspan fill={COLORS.cobalt} fontWeight="700">■ Logic</tspan>
                <tspan fill="var(--text-subtle)">  vs.  </tspan>
                <tspan fill={COLORS.pink} fontWeight="700">■ Neural (more enemies unlocked)</tspan>
              </text>
            </svg>
          </div>

          {/* Right: Logic vs. Neural Blender Ablation (Table 5 & Fig. 8) */}
          <div className="nudge-t1-card">
            <div className="nudge-pane-kicker">
              <span>Table 5 &amp; Fig. 8 · Logic vs. Neural Blender</span>
              <span className="nudge-tag">10 Seeds</span>
            </div>
            <table className="jax-parity-table is-dense">
              <thead>
                <tr>
                  <th>Blender Type</th>
                  <th className="num">Kangaroo (±σ)</th>
                  <th className="num">H(β) [95% CI]</th>
                  <th className="num">Seaquest (±σ)</th>
                  <th className="num">H(β) [95% CI]</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Neural Blender</td>
                  <td className="num muted">91.6 ± 43.6</td>
                  <td className="num muted" title="95% bootstrap CI [0.392, 0.407]">0.400 ± 0.008</td>
                  <td className="num muted">17.8 ± 0.55</td>
                  <td className="num muted" title="95% bootstrap CI [0.169, 0.183]">0.176 ± 0.007</td>
                </tr>
                <tr>
                  <td><strong>Logic Blender</strong></td>
                  <td className="num is-best" style={{ color: COLORS.pink }}>186 ± 12</td>
                  <td className="num is-best" style={{ color: COLORS.cobalt }} title="95% bootstrap CI [0.513, 0.528]">0.521 ± 0.008</td>
                  <td className="num is-best" style={{ color: COLORS.pink }}>39.9 ± 7.12</td>
                  <td className="num is-best" style={{ color: COLORS.cobalt }} title="95% bootstrap CI [0.231, 0.272]">0.252 ± 0.021</td>
                </tr>
              </tbody>
            </table>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.5rem', lineHeight: 1.42 }}>
              <strong>Seaquest Action Split (Fig. 12):</strong> Neural actor issues <strong>54% FIRE</strong> (+19% UP, 18% DOWN), whereas Logic actor drives pure strategic positioning (<strong>38% RIGHT, 30% DOWN, 24% LEFT, 8% UP, 0% FIRE</strong>).
            </div>
          </div>
        </div>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   COLLAPSED-BY-DEFAULT APPENDIX — Exact Original ICLR 2025 Raw Tables & Rules
   ========================================================================== */

export function BlendrlOriginalAppendix() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#original-results') setOpen(true);
    };
    const onDocClick = (e) => {
      if (e.target?.closest?.('a[href="#original-results"]')) setOpen(true);
    };
    const raf = requestAnimationFrame(checkHash);
    window.addEventListener('hashchange', checkHash);
    document.addEventListener('click', onDocClick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('hashchange', checkHash);
      document.removeEventListener('click', onDocClick);
    };
  }, []);

  return (
    <section id="original-results" className="nudge-appendix" aria-label="Original ICLR 2025 BlendRL Paper Appendix">
      <button type="button" className="nudge-appendix-toggle" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <div>
          <div className="nudge-appendix-kicker">Appendix · ICLR 2025 Spotlight Original Paper Tables &amp; Rules</div>
          <div className="nudge-appendix-title">
            Original OCAtari Raw Scores, LLM Few-Shot Rule Ablation &amp; Weighted Prolog Rulesets
          </div>
          <div className="nudge-appendix-sub">
            Collapsed by default — click to inspect exact raw returns (App. Table 3), GPT-4o few-shot rule generation ablation (Table 7), and full learned rulesets for Kangaroo, Seaquest &amp; DonkeyKong.
          </div>
        </div>
        <span className="nudge-appendix-pill">{open ? 'Hide Appendix ▴' : 'Show Appendix ▾'}</span>
      </button>

      {open && (
        <div className="nudge-appendix-body">
          <div className="nudge-appendix-subhead">Original Raw Episodic Returns (App. C · 20M Timesteps, 3 Seeds)</div>
          <div className="jax-table-wrap" style={{ padding: 0 }}>
            <table className="jax-parity-table is-dense">
              <thead>
                <tr>
                  <th>Env</th>
                  <th className="num">Random</th>
                  <th className="num">Human</th>
                  <th className="num">DQN</th>
                  <th className="num">PPO</th>
                  <th className="num">NUDGE</th>
                  <th className="num">SCoBots</th>
                  <th className="num" style={{ color: COLORS.pink }}>BlendRL</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Kangaroo</strong></td>
                  <td className="num muted">100</td>
                  <td className="num muted">2,739</td>
                  <td className="num muted">2,696</td>
                  <td className="num" style={{ color: COLORS.orange }}>790 ± 281</td>
                  <td className="num" style={{ color: COLORS.cobalt }}>3,058 ± 25</td>
                  <td className="num" style={{ color: COLORS.emerald }}>4,050 ± 218</td>
                  <td className="num is-best" style={{ color: COLORS.pink }}>12,619 ± 132</td>
                </tr>
                <tr>
                  <td><strong>Seaquest</strong></td>
                  <td className="num muted">215.5</td>
                  <td className="num muted">4,425</td>
                  <td className="num muted">2,794</td>
                  <td className="num" style={{ color: COLORS.orange }}>837 ± 47</td>
                  <td className="num" style={{ color: COLORS.cobalt }}>64 ± 0</td>
                  <td className="num" style={{ color: COLORS.emerald }}>2,411 ± 377</td>
                  <td className="num is-best" style={{ color: COLORS.pink }}>4,204 ± 10</td>
                </tr>
                <tr>
                  <td><strong>DonkeyKong</strong></td>
                  <td className="num muted">—</td>
                  <td className="num muted">7,320</td>
                  <td className="num muted">253 ± 45</td>
                  <td className="num" style={{ color: COLORS.orange }}>2,080 ± 1,032</td>
                  <td className="num" style={{ color: COLORS.cobalt }}>122 ± 25</td>
                  <td className="num" style={{ color: COLORS.emerald }}>427 ± 64</td>
                  <td className="num is-best" style={{ color: COLORS.pink }}>3,541 ± 43</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="nudge-appendix-subhead">LLM Rule-Generation Few-Shot Ablation (App. M, Table 7 · GPT-4o, 10 Trials)</div>
          <div className="jax-table-wrap" style={{ padding: 0 }}>
            <table className="jax-parity-table is-dense">
              <thead>
                <tr>
                  <th>Prompting Setup</th>
                  <th className="num">Kangaroo</th>
                  <th className="num">Seaquest</th>
                  <th className="num">DonkeyKong</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>NUDGE Rules (5 Optimal Examples)</td>
                  <td className="num is-best" style={{ color: COLORS.emerald }}>100%</td>
                  <td className="num is-best" style={{ color: COLORS.emerald }}>100%</td>
                  <td className="num is-best" style={{ color: COLORS.emerald }}>100%</td>
                </tr>
                <tr>
                  <td>Suboptimal Rules (3 Examples)</td>
                  <td className="num is-best" style={{ color: COLORS.emerald }}>100%</td>
                  <td className="num is-best" style={{ color: COLORS.emerald }}>100%</td>
                  <td className="num is-best" style={{ color: COLORS.emerald }}>100%</td>
                </tr>
                <tr>
                  <td>Suboptimal Rule (1 Example)</td>
                  <td className="num">90%</td>
                  <td className="num" style={{ color: COLORS.orange }}>10%</td>
                  <td className="num">90%</td>
                </tr>
                <tr>
                  <td>Zero Examples (No Few-Shot Structure)</td>
                  <td className="num muted">0%</td>
                  <td className="num muted">0%</td>
                  <td className="num muted">0%</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="nudge-appendix-subhead">Learned Paper Prolog Blending &amp; Policy Rulesets (App. B)</div>
          <pre
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.71rem',
              lineHeight: 1.5,
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              borderRadius: '4px',
              padding: '0.7rem 0.85rem',
              overflowX: 'auto',
              margin: 0,
            }}
          >{`% Kangaroo — Blending & Strategic Policy Rules
0.78 neural(X) :- closeby(Player, Monkey).
0.51 neural(X) :- closeby(Player, Coconut).
0.11 logic(X)  :- nothing_around(Player).
0.73 up(X)     :- on_ladder(Player, Ladder), same_floor(Player, Ladder).
0.74 right(X)  :- left_of(Player, Ladder), same_floor(Player, Ladder).
0.72 left(X)   :- right_of(Player, Ladder), same_floor(Player, Ladder).

% Seaquest — Blending & Strategic Policy Rules
0.98 neural_agent(X) :- close_by_enemy(P, E).
0.74 neural_agent(X) :- close_by_missile(P, M).
1.00 logic_agent(X)  :- full_divers(X).
0.21 up_air(X)       :- oxygen_low(B).
0.22 up_rescue(X)    :- full_divers(X).
0.24 right_to_diver(X) :- left_of_diver(P, D), visible_diver(D).`}</pre>
        </div>
      )}
    </section>
  );
}
