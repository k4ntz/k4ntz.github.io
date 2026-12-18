'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import AtariScenePlayer from '@/components/charts/AtariScenePlayer';
import { NUDGE_JAX15_ORDER, NUDGE_JAX15_DATA } from '@/components/charts/nudgeJax15Data';
import {
  NeurosymbolicBenchmarkTable,
  SharedBenchmarkCaption,
} from '@/components/charts/NeurosymbolicBenchmarkTable';

/* ==========================================================================
   NUDGE — Reusable Interactive Scientific Figures
   Exact data extracted from Delfosse*, Shindo*, Dhami & Kersting
   (NeurIPS 2023), arXiv:2306.01439.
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
  pink: '#c026d3',
  slate: '#64748b',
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

/* ==========================================================================
   FIGURE 1 — Interactive Differentiable Logic & Input-Gradient Playground
   Tab 1: GetOut (Paper Fig. 1, Fig. 4, App. Fig. B.2 — 3 real paper states)
   Tab 2: Freeway (Live JAXAtari Differentiable Logic + real jax.grad!)
   Tab 3: Asterix (Live JAXAtari Differentiable Logic + real jax.grad!)
   ========================================================================== */

const GETOUT_STATES = [
  {
    id: 'right_key',
    label: 'State 1 · Go Right to Key (Fig. 1 & 4)',
    hasKey: false,
    agentX: 62,
    agentY: 132,
    keyX: 158,
    enemyX: 242,
    doorX: 320,
    action: 'right',
    activeRuleIdx: 1,
    actionProbs: [
      { a: 'jump', p: 0.1 },
      { a: 'right', p: 0.85 },
      { a: 'left', p: 0.04 },
      { a: 'idle', p: 0.01 },
    ],
    grads: [
      { atom: '¬has_key(agent)', g: 0.42, objs: ['agent'], key: true },
      { atom: 'on_right(obj2, obj1)', g: 0.41, objs: ['agent', 'key'], key: true },
      { atom: 'type(obj1, agent)', g: 0.38, objs: ['agent'], key: true },
      { atom: 'type(obj2, key)', g: 0.37, objs: ['key'], key: true },
      { atom: 'closeby(obj1, obj4)', g: 0.0, objs: ['agent', 'enemy'], key: false },
    ],
    explanation: '“The agent goes right because it does not have the key (0.42) and the key is on its right (0.41).”',
    arrow: { from: 'agent', to: 'key', color: COLORS.cobalt, label: 'on_right(key, agent)' },
  },
  {
    id: 'jump_enemy',
    label: 'State 2 · Jump Over Enemy (App. B.2)',
    hasKey: true,
    agentX: 170,
    agentY: 108,
    keyX: null,
    enemyX: 204,
    doorX: 120,
    action: 'jump',
    activeRuleIdx: 0,
    actionProbs: [
      { a: 'jump', p: 0.52 },
      { a: 'right', p: 0.08 },
      { a: 'left', p: 0.35 },
      { a: 'idle', p: 0.05 },
    ],
    grads: [
      { atom: 'type(obj1, agent)', g: 0.54, objs: ['agent'], key: true },
      { atom: 'type(obj4, enemy)', g: 0.53, objs: ['enemy'], key: true },
      { atom: 'closeby(obj1, obj4)', g: 0.5, objs: ['agent', 'enemy'], key: true },
      { atom: 'has_key(agent)', g: 0.0, objs: ['agent'], key: false },
      { atom: 'on_left(obj3, obj1)', g: 0.0, objs: ['agent', 'door'], key: false },
    ],
    explanation: '“The agent jumps because the enemy is close to the agent (0.50) — preempting the door-seeking rule.”',
    arrow: { from: 'agent', to: 'enemy', color: COLORS.orange, label: 'closeby(agent, enemy)' },
  },
  {
    id: 'left_key',
    label: 'State 3 · Go Left to Key (App. B.2)',
    hasKey: false,
    agentX: 238,
    agentY: 132,
    keyX: 162,
    enemyX: 308,
    doorX: 106,
    action: 'left',
    activeRuleIdx: 3,
    actionProbs: [
      { a: 'jump', p: 0.22 },
      { a: 'right', p: 0.12 },
      { a: 'left', p: 0.54 },
      { a: 'idle', p: 0.12 },
    ],
    grads: [
      { atom: 'on_left(obj2, obj1)', g: 0.15, objs: ['agent', 'key'], key: true },
      { atom: 'type(obj2, key)', g: 0.15, objs: ['key'], key: true },
      { atom: 'type(obj1, agent)', g: 0.14, objs: ['agent'], key: true },
      { atom: '¬has_key(agent)', g: 0.13, objs: ['agent'], key: true },
      { atom: 'closeby(obj1, obj4)', g: 0.0, objs: ['agent', 'enemy'], key: false },
    ],
    explanation: '“The agent moves left because it does not have the key (0.13) and the key lies to its left (0.15).”',
    arrow: { from: 'agent', to: 'key', color: COLORS.teal, label: 'on_left(key, agent)' },
  },
];

const GETOUT_RULES = [
  { w: '0.57', head: 'jump(X)', body: 'type(O1,agent), type(O2,enemy), closeby(O1,O2).' },
  { w: '0.29', head: 'right[key](X)', body: 'type(O1,agent), type(O2,key), on_right(O2,O1), ¬has_key(O1).' },
  { w: '0.56', head: 'right[door](X)', body: 'type(O1,agent), type(O2,door), on_right(O2,O1), has_key(O1).' },
  { w: '0.32', head: 'left[key](X)', body: 'type(O1,agent), type(O2,key), on_left(O2,O1), ¬has_key(O1).' },
  { w: '0.30', head: 'left[door](X)', body: 'type(O1,agent), type(O2,door), on_left(O2,O1), has_key(O1).' },
];

const FIG1_ALPHA_ORDER = [...NUDGE_JAX15_ORDER].sort((a, b) =>
  (NUDGE_JAX15_DATA[a]?.name || a).localeCompare(NUDGE_JAX15_DATA[b]?.name || b)
);

export function NudgeFig1Interactive({ mode = 'jaxatari' } = {}) {
  const isOriginalOnly = mode === 'original';
  const [tab, setTab] = useState(isOriginalOnly ? 'getout' : 'asterix');
  const [getoutIdx, setGetoutIdx] = useState(0);
  const [hoveredObjs, setHoveredObjs] = useState([]);

  const [sceneCache, setSceneCache] = useState({});
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(0.6);
  const [frameIdx, setFrameIdx] = useState(0);
  const [showAllRules, setShowAllRules] = useState(false);
  const [showAllAtoms, setShowAllAtoms] = useState(false);

  const isAtari = !isOriginalOnly && tab !== 'getout';
  const hasCachedScene = Boolean(sceneCache[tab]);

  useEffect(() => {
    if (!isAtari || hasCachedScene) return undefined;
    let cancelled = false;
    fetch(`/data/nudge_fig1/${tab}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!cancelled && json) {
          setSceneCache((prev) => ({ ...prev, [tab]: json }));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [isAtari, tab, hasCachedScene]);

  const atariGame = isAtari ? sceneCache[tab] || null : null;
  const gameDisplayName = NUDGE_JAX15_DATA[tab]?.name || atariGame?.name || tab;
  const atariFrames = atariGame?.tracks?.nudge?.frames || [];
  const totalFrames = atariFrames.length || 1;
  const fps = atariGame?.fps || 12;

  const rafRef = useRef(null);
  const lastRef = useRef(0);
  useEffect(() => {
    if (!isAtari || !atariGame || !playing || totalFrames <= 1) return undefined;
    const stepMs = 1000 / Math.max(1, fps * speed);
    const tick = (ts) => {
      if (!lastRef.current) lastRef.current = ts;
      if (ts - lastRef.current >= stepMs) {
        lastRef.current = ts;
        setFrameIdx((prev) => (prev + 1) % totalFrames);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastRef.current = 0;
    };
  }, [isAtari, atariGame, playing, speed, fps, totalFrames]);

  const safeIdx = frameIdx % totalFrames;
  const curAtari = atariFrames[safeIdx] || null;
  const goState = GETOUT_STATES[getoutIdx] || GETOUT_STATES[0];

  const atariArrows = useMemo(() => {
    if (!curAtari?.rel) return [];
    const isDanger = curAtari.rel.label.includes('incoming') || curAtari.rel.label.includes('dodge');
    return [
      {
        from: curAtari.rel.from,
        to: curAtari.rel.to,
        color: isDanger ? COLORS.orange : COLORS.sky,
        label: curAtari.rel.label,
        emphasis: true,
      },
    ];
  }, [curAtari]);

  const maxGradAtari = useMemo(() => {
    if (!curAtari?.grads?.length) return 1;
    return Math.max(0.1, ...curAtari.grads);
  }, [curAtari]);

  const visibleAtariRules = useMemo(() => {
    const rules = atariGame?.rules || [];
    const indexed = rules.map((r, idx) => ({
      rule: r,
      idx,
      val: curAtari?.rv?.[idx] ?? 0,
      isTop: idx === curAtari?.tr,
    }));
    if (showAllRules || indexed.length <= 6) return indexed;
    return indexed
      .slice()
      .sort((a, b) => (b.isTop ? 1 : 0) - (a.isTop ? 1 : 0) || b.val - a.val || (b.rule.w ?? 0) - (a.rule.w ?? 0))
      .slice(0, 6);
  }, [atariGame, curAtari, showAllRules]);

  const visibleAtariAtoms = useMemo(() => {
    const atoms = atariGame?.atoms || [];
    const indexed = atoms.map((atom, idx) => ({
      atom,
      idx,
      g: curAtari?.grads?.[idx] ?? 0,
      v0: curAtari?.v0?.[idx] ?? 0,
    }));
    if (showAllAtoms || indexed.length <= 8) return indexed;
    return indexed
      .slice()
      .sort((a, b) => b.g - a.g || b.v0 - a.v0)
      .slice(0, 7);
  }, [atariGame, curAtari, showAllAtoms]);

  return (
    <ChartCard
      takeaway="Neurally guided symbolic abstraction distills black-box RL agents into compact, human-readable first-order logic rules across all 19 JAXAtari environments (JAXAtari-15 + original Atari titles)."
      title={
        isOriginalOnly
          ? 'Original Figure 1 · NUDGE on GetOut: Weighted Rules & Input-Gradient Explanations (Paper Fig. 1 & App. B.2)'
          : 'Figure 1 · NUDGE across 19 JAXAtari Games: Weighted Prolog Rules & Live jax.grad Explanations'
      }
      subtitle={
        isOriginalOnly
          ? 'Original NeurIPS 2023 GetOut relational states showing weighted FOL policy rules and exact input-atom gradient attributions.'
          : 'Select any of the 19 JAXAtari environments (all 15 JAXAtari-15 + Asterix★, Bowling, Boxing, Donkey Kong) to watch its PPO-trained pure-JAX NUDGE logic policy live with active weighted Prolog clauses and exact jax.grad atom attributions.'
      }
      tabs={null}
      readout={
        !isAtari ? (
          <>
            <strong>Gradient Explanation ({goState.action.toUpperCase()}):</strong> {goState.explanation} Hover any input-atom bar to highlight the responsible objects in the scene.
          </>
        ) : (
          <>
            <strong>Trained JAXAtari-NUDGE Policy ({gameDisplayName}):</strong>{' '}
            At frame <strong>{safeIdx + 1}/{totalFrames}</strong>, NUDGE executes{' '}
            <strong>{curAtari?.al || '—'}</strong> (clip score <strong>{curAtari?.sc ?? 0}</strong>
            {atariGame?.eval_mean != null
              ? `, 3-seed eval ${fmtJaxMeanStd(atariGame.eval_mean, atariGame.eval_std)}`
              : ''}
            ) by differentiating <code>v_A</code> w.r.t. fuzzy input atoms <code>v⁽⁰⁾</code> via <code>jax.grad</code>.
          </>
        )
      }
    >
      {!isAtari ? (
        <div className="nudge-fig1-wrap">
          {/* State selector pills */}
          <div className="atari-toolbar">
            <div className="atari-toolbar-group">
              <span className="atari-toolbar-lbl">Paper State:</span>
              {GETOUT_STATES.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  className={`atari-hm-pill ${getoutIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setGetoutIdx(idx)}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          <div className="nudge-fig1-grid">
            {/* Left: Crisp Swiss Editorial GetOut Scene + Action Distribution */}
            <div className="nudge-stage-col">
              <div className="nudge-pane-kicker">
                <span>Input State · GetOut</span>
                <span className="atari-action-pill">
                  Action: <strong>{goState.action.toUpperCase()}</strong>
                </span>
              </div>
              <svg
                viewBox="0 0 380 185"
                className="nudge-getout-svg"
                role="img"
                aria-label="Interactive GetOut relational state with agent, key, enemy, and door"
              >
                {/* Sky & grass floor */}
                <rect x="0" y="0" width="380" height="154" rx="4" className="nudge-go-sky" />
                <rect x="0" y="152" width="380" height="33" rx="2" className="nudge-go-ground" />
                <line x1="0" y1="152" x2="380" y2="152" stroke="#16a34a" strokeWidth="3" />

                {/* Door */}
                <g opacity={hoveredObjs.length && !hoveredObjs.includes('door') ? 0.32 : 1}>
                  <rect x={goState.doorX - 16} y="98" width="32" height="54" rx="5" fill="#92400e" stroke="#451a03" strokeWidth="1.5" />
                  <circle cx={goState.doorX + 8} cy="126" r="2.6" fill="#fbbf24" />
                  <text x={goState.doorX} y="170" textAnchor="middle" className="nudge-go-lbl">
                    door (obj3)
                  </text>
                  {hoveredObjs.includes('door') && (
                    <rect x={goState.doorX - 20} y="94" width="40" height="62" rx="4" fill="none" stroke={COLORS.amber} strokeWidth="2" strokeDasharray="4 2" />
                  )}
                </g>

                {/* Key (if not yet collected) */}
                {goState.keyX !== null && (
                  <g opacity={hoveredObjs.length && !hoveredObjs.includes('key') ? 0.32 : 1}>
                    <circle cx={goState.keyX - 7} cy="138" r="6" fill="none" stroke={COLORS.amber} strokeWidth="3" />
                    <line x1={goState.keyX - 1} y1="138" x2={goState.keyX + 14} y2="138" stroke={COLORS.amber} strokeWidth="3" strokeLinecap="round" />
                    <line x1={goState.keyX + 8} y1="138" x2={goState.keyX + 8} y2="144" stroke={COLORS.amber} strokeWidth="2.5" />
                    <line x1={goState.keyX + 13} y1="138" x2={goState.keyX + 13} y2="144" stroke={COLORS.amber} strokeWidth="2.5" />
                    <text x={goState.keyX + 2} y="170" textAnchor="middle" className="nudge-go-lbl">
                      key (obj2)
                    </text>
                    {hoveredObjs.includes('key') && (
                      <rect x={goState.keyX - 18} y="124" width="38" height="28" rx="4" fill="none" stroke={COLORS.amber} strokeWidth="2" strokeDasharray="4 2" />
                    )}
                  </g>
                )}

                {/* Enemy slime */}
                <g opacity={hoveredObjs.length && !hoveredObjs.includes('enemy') ? 0.32 : 1}>
                  <path
                    d={`M ${goState.enemyX - 14} 151 Q ${goState.enemyX - 14} 129 ${goState.enemyX} 129 Q ${goState.enemyX + 14} 129 ${goState.enemyX + 14} 151 Z`}
                    fill={COLORS.orange}
                    stroke="#9a3412"
                    strokeWidth="1.4"
                  />
                  <circle cx={goState.enemyX - 4} cy="141" r="2.2" fill="#fff" />
                  <circle cx={goState.enemyX + 4} cy="141" r="2.2" fill="#fff" />
                  <text x={goState.enemyX} y="170" textAnchor="middle" className="nudge-go-lbl">
                    enemy (obj4)
                  </text>
                  {hoveredObjs.includes('enemy') && (
                    <rect x={goState.enemyX - 19} y="124" width="38" height="31" rx="4" fill="none" stroke={COLORS.orange} strokeWidth="2" strokeDasharray="4 2" />
                  )}
                </g>

                {/* Agent */}
                <g opacity={hoveredObjs.length && !hoveredObjs.includes('agent') ? 0.32 : 1}>
                  <circle cx={goState.agentX} cy={goState.agentY - 12} r="10.5" fill={COLORS.cobalt} stroke="#1e3a8a" strokeWidth="1.5" />
                  <rect x={goState.agentX - 9} y={goState.agentY - 2} width="18" height="21" rx="5" fill={COLORS.sky} stroke="#1e3a8a" strokeWidth="1.4" />
                  <circle cx={goState.agentX - 3.5} cy={goState.agentY - 13} r="2" fill="#fff" />
                  <circle cx={goState.agentX + 3.5} cy={goState.agentY - 13} r="2" fill="#fff" />
                  {goState.hasKey && (
                    <circle cx={goState.agentX + 13} cy={goState.agentY + 4} r="4" fill={COLORS.amber} stroke="#78350f" strokeWidth="1" />
                  )}
                  <text x={goState.agentX} y="170" textAnchor="middle" className="nudge-go-lbl is-bold">
                    agent (obj1)
                  </text>
                  {hoveredObjs.includes('agent') && (
                    <rect x={goState.agentX - 16} y={goState.agentY - 27} width="32" height="51" rx="4" fill="none" stroke={COLORS.cobalt} strokeWidth="2" strokeDasharray="4 2" />
                  )}
                </g>

                {/* Animated relational concept arc */}
                {(() => {
                  const targetX =
                    goState.arrow.to === 'key'
                      ? goState.keyX
                      : goState.arrow.to === 'enemy'
                      ? goState.enemyX
                      : goState.doorX;
                  if (targetX == null) return null;
                  const midX = (goState.agentX + targetX) * 0.5;
                  return (
                    <g>
                      <path
                        d={`M ${goState.agentX} ${goState.agentY - 28} Q ${midX} 44 ${targetX} 116`}
                        fill="none"
                        stroke={goState.arrow.color}
                        strokeWidth="2.2"
                        strokeDasharray="5 3"
                        className="fig1-flow-line is-fast"
                      />
                      <rect
                        x={midX - 58}
                        y="24"
                        width="116"
                        height="17"
                        rx="3"
                        fill="var(--bg-elevated)"
                        stroke={goState.arrow.color}
                        strokeWidth="1"
                      />
                      <text x={midX} y="35.5" textAnchor="middle" className="nudge-go-pill-txt">
                        {goState.arrow.label}
                      </text>
                    </g>
                  );
                })()}
              </svg>

              {/* Action probability bar strip */}
              <div className="nudge-prob-strip">
                {goState.actionProbs.map((ap) => (
                  <div key={ap.a} className={`nudge-prob-cell ${ap.a === goState.action ? 'is-best' : ''}`}>
                    <span className="nudge-prob-act">{ap.a}</span>
                    <div className="atari-attr-track">
                      <div
                        className="atari-attr-fill"
                        style={{
                          width: `${Math.round(ap.p * 100)}%`,
                          background: ap.a === goState.action ? COLORS.cobalt : COLORS.slate,
                        }}
                      />
                    </div>
                    <span className="nudge-prob-num">{ap.p.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Top = Weighted Prolog Rules (Interpretability), Bottom = Input Gradients (Explainability) */}
            <div className="nudge-logic-col">
              <div className="nudge-panel-box">
                <div className="nudge-pane-kicker">
                  <span>1. Interpretability · Weighted FOL Rules</span>
                  <span className="nudge-tag">Global Policy</span>
                </div>
                <div className="nudge-rule-list">
                  {GETOUT_RULES.map((r, idx) => {
                    const isActive = idx === goState.activeRuleIdx;
                    return (
                      <div key={r.head} className={`nudge-rule-row ${isActive ? 'is-firing' : ''}`}>
                        <span className="nudge-rule-w">{r.w}</span>
                        <span className="nudge-rule-code">
                          <strong>{r.head}</strong> :- {r.body}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="nudge-panel-box">
                <div className="nudge-pane-kicker">
                  <span>2. Explainability · Input Gradients ∂v_A / ∂v⁽⁰⁾</span>
                  <span className="nudge-tag is-amber">Hover Atom</span>
                </div>
                <div className="nudge-grad-list">
                  {goState.grads.map((item) => (
                    <div
                      key={item.atom}
                      className={`nudge-grad-row ${item.key ? 'is-key' : ''}`}
                      onMouseEnter={() => setHoveredObjs(item.objs)}
                      onMouseLeave={() => setHoveredObjs([])}
                    >
                      <span className="nudge-grad-atom">{item.atom}</span>
                      <div className="atari-attr-track">
                        <div
                          className="atari-attr-fill"
                          style={{
                            width: `${Math.min(100, Math.round((item.g / 0.56) * 100))}%`,
                            background: item.key ? COLORS.amber : COLORS.slate,
                          }}
                        />
                      </div>
                      <span className="nudge-grad-val">{item.g.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="nudge-fig1-wrap">
          <div className="jax-game-chip-row" style={{ margin: 0 }}>
            {FIG1_ALPHA_ORDER.map((gId) => {
              const info = NUDGE_JAX15_DATA[gId];
              return (
                <button
                  key={gId}
                  type="button"
                  className={`jax-game-chip ${tab === gId ? 'is-active' : ''}`}
                  onClick={() => {
                    setTab(gId);
                    setFrameIdx(0);
                    setShowAllRules(false);
                    setShowAllAtoms(false);
                  }}
                >
                  {info.name}
                  {info.inNudgeOrig ? ' ★' : ''}
                </button>
              );
            })}
          </div>

          <div className="atari-toolbar">
            <div className="atari-toolbar-group">
              <button
                type="button"
                className="atari-btn"
                onClick={() => setPlaying((p) => !p)}
              >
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
                style={{ flex: '1 1 140px', maxWidth: '280px' }}
                aria-label="Scrub rollout frame"
                title={`Frame ${safeIdx + 1} of ${totalFrames}`}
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
            {/* Live JAXAtari Player */}
            <div className="atari-pane">
              <div className="atari-pane-head">
                <div className="atari-pane-title-group">
                  <span className="atari-pane-title">
                    {gameDisplayName}
                  </span>
                  {atariGame?.trained && (
                    <span className="atari-pane-badge is-info">
                      PPO-Trained
                    </span>
                  )}
                  <span className="atari-pane-badge is-ok">
                    Score: {curAtari?.sc ?? 0}
                  </span>
                </div>
                <span className="atari-action-pill">
                  <strong>{curAtari?.al || '—'}</strong>
                </span>
              </div>
              <div className="jax-scene-frame">
                <AtariScenePlayer
                  bundle={atariGame}
                  trackName="nudge"
                  frameIndex={safeIdx}
                  aspectScaleX={1.0}
                  arrows={atariArrows}
                  ariaLabel={`Live JAXAtari ${tab} controlled by a differentiable NUDGE logic policy`}
                />
              </div>
              {atariGame?.actions && curAtari?.probs && (
                <div className="nudge-prob-strip">
                  {atariGame.actions.map((actLbl, idx) => {
                    const p = curAtari.probs[idx] ?? 0;
                    const isBest = idx === curAtari.a;
                    return (
                      <div key={actLbl} className={`nudge-prob-cell ${isBest ? 'is-best' : ''}`}>
                        <span className="nudge-prob-act">{actLbl}</span>
                        <div className="atari-attr-track">
                          <div
                            className="atari-attr-fill"
                            style={{
                              width: `${Math.round(p * 100)}%`,
                              background: isBest ? COLORS.cobalt : COLORS.slate,
                            }}
                          />
                        </div>
                        <span className="nudge-prob-num">{p.toFixed(2)}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Live Firing Rules + Exact jax.grad Input-Atom Explanations */}
            <div className="nudge-logic-col">
              <div className="nudge-panel-box">
                <div className="nudge-pane-kicker">
                  <span>
                    Active Weighted Rules ({atariGame?.rules?.length || 0} Clauses · Eq. 3–7)
                  </span>
                  {(atariGame?.rules?.length || 0) > 6 ? (
                    <button
                      type="button"
                      className="atari-hm-pill"
                      style={{ padding: '0.12rem 0.45rem', fontSize: '0.67rem' }}
                      onClick={() => setShowAllRules((v) => !v)}
                    >
                      {showAllRules ? 'Top 6 Active' : `Show All ${atariGame.rules.length}`}
                    </button>
                  ) : (
                    <span className="nudge-tag">Firing · Learned w</span>
                  )}
                </div>
                <div className="nudge-rule-list">
                  {visibleAtariRules.map(({ rule: r, val, isTop }) => (
                    <div key={r.id} className={`nudge-rule-row ${isTop ? 'is-firing' : ''}`}>
                      <span className="nudge-rule-w" title="Live firing valuation w · body">
                        {val.toFixed(2)}
                      </span>
                      <span className="nudge-rule-code">
                        {r.w != null && (
                          <em className="nudge-v0-tag" style={{ marginLeft: 0, marginRight: '0.35rem' }}>
                            [w={r.w.toFixed(2)}]
                          </em>
                        )}
                        {r.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="nudge-panel-box">
                <div className="nudge-pane-kicker">
                  <span>Live jax.grad Attribution ∂v_A / ∂v⁽⁰⁾</span>
                  {(atariGame?.atoms?.length || 0) > 8 ? (
                    <button
                      type="button"
                      className="atari-hm-pill"
                      style={{ padding: '0.12rem 0.45rem', fontSize: '0.67rem' }}
                      onClick={() => setShowAllAtoms((v) => !v)}
                    >
                      {showAllAtoms ? 'Top 7 Active' : `Show All ${atariGame.atoms.length}`}
                    </button>
                  ) : (
                    <span className="nudge-tag is-amber">Exact Backprop</span>
                  )}
                </div>
                <div className="nudge-grad-list">
                  {visibleAtariAtoms.map(({ atom, g, v0 }) => {
                    const pct = Math.min(100, Math.round((g / maxGradAtari) * 100));
                    return (
                      <div key={atom} className={`nudge-grad-row ${g >= maxGradAtari * 0.45 ? 'is-key' : ''}`}>
                        <span className="nudge-grad-atom">
                          {atom} <em className="nudge-v0-tag">v={v0.toFixed(2)}</em>
                        </span>
                        <div className="atari-attr-track">
                          <div
                            className="atari-attr-fill"
                            style={{
                              width: `${pct}%`,
                              background: g >= maxGradAtari * 0.45 ? COLORS.amber : COLORS.slate,
                            }}
                          />
                        </div>
                        <span className="nudge-grad-val">{g.toFixed(2)}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   FIGURE 2 — NUDGE Two-Stage Architecture (Paper Fig. 2)
   Top: Policy Learning (Neural Oracle -> Top-k Abstraction -> Logic Actor / Neural Critic)
   Bottom: Policy Reasoning ((1) Relational Perception -> (2) Differentiable Forward Chaining -> (3) Action Extractor)
   ========================================================================== */

const ARCH_STAGES = [
  {
    id: 'learn',
    title: 'Policy Learning · Neurally-Guided Top-k Abstraction',
    detail:
      'A pretrained neural policy π_θ acts as an oracle to score refined first-order clauses (Eq. 2–3), avoiding the exponential rule explosion of template-based ∂ILP. Random rule weights W are then trained end-to-end with a PPO Neural Critic (Logic Actor – Neural Critic).',
  },
  {
    id: 'perceive',
    title: '(1) Relational Perception · f^perceive_Θ(sₜ) → v⁽⁰⁾',
    detail:
      'Detected object entities (type, position, inventory) are mapped via differentiable predicate functions into an initial probabilistic valuation vector v⁽⁰⁾ ∈ [0,1]^G (e.g., 0.99:type(obj1,agent), 0.93:closeby(obj1,obj2), 0.89:¬has_key(obj1)).',
  },
  {
    id: 'reason',
    title: '(2) Differentiable Forward Reasoning · v⁽⁰⁾ → v⁽ᵀ⁾ → v_A',
    detail:
      'Clauses are compiled into index tensors; body atoms are conjoined via product t-norm, existential substitutions combined with smooth softor^γ, and M rule slots softly selected via softmax(W) over T forward-chaining steps.',
  },
  {
    id: 'act',
    title: '(3) Action Extractor · f^act(v_A) → p(aₜ | sₜ)',
    detail:
      'Multiple purpose-specific action atoms for the same game action (e.g., right[to_key] and right[to_door]) are aggregated via log-sum-exp softor^γ and normalized with softmax into the final action distribution.',
  },
];

export function NudgeArchDiagram() {
  const [stageIdx, setStageIdx] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!autoCycle) return undefined;
    const id = setInterval(() => {
      setStageIdx((prev) => (prev + 1) % ARCH_STAGES.length);
    }, 3400);
    return () => clearInterval(id);
  }, [autoCycle]);

  const activeStage = ARCH_STAGES[stageIdx];
  const isAct = (id) => activeStage.id === id;

  return (
    <ChartCard
      takeaway="NUDGE first prunes candidate logic rules using a trained neural guide, then optimizes rule weights directly via differentiable forward-chaining PPO."
      title="Figure 2 · NUDGE Two-Stage Framework: Policy Learning & Differentiable Reasoning (Paper Fig. 2)"
      subtitle="Click any module or step through the 4 stages to inspect how neurally-guided abstraction connects to end-to-end differentiable forward chaining."
      readout={
        <>
          <strong>{activeStage.title}:</strong> {activeStage.detail}
        </>
      }
    >
      <div className="jax-arch-wrap">
        <div className="atari-toolbar">
          <div className="atari-toolbar-group">
            <button
              type="button"
              className="atari-btn"
              onClick={() => setAutoCycle((v) => !v)}
            >
              {autoCycle ? '❚❚ Pause' : '▶ Auto-Step'}
            </button>
            <button
              type="button"
              className="atari-mini-btn"
              onClick={() => {
                setAutoCycle(false);
                setStageIdx((i) => (i + 1) % ARCH_STAGES.length);
              }}
              aria-label="Next pipeline stage"
            >
              ›
            </button>
          </div>
          <div className="atari-toolbar-group">
            {ARCH_STAGES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                className={`atari-hm-pill ${stageIdx === idx ? 'is-active' : ''}`}
                onClick={() => {
                  setAutoCycle(false);
                  setStageIdx(idx);
                }}
              >
                {idx === 0 ? 'Learning' : `(${idx}) ${s.id === 'perceive' ? 'Perceive' : s.id === 'reason' ? 'Reason' : 'Act'}`}
              </button>
            ))}
          </div>
        </div>

        <div
          className="nudge-arch-diagram"
          role="region"
          aria-label="NUDGE architecture: Policy Learning loop on top and 3-stage Differentiable Policy Reasoning pipeline on bottom"
        >
          {/* TOP BAND: POLICY LEARNING */}
          <div
            className={`nudge-arch-band ${isAct('learn') ? 'is-highlight-cobalt' : ''}`}
            onClick={() => {
              setAutoCycle(false);
              setStageIdx(0);
            }}
            style={{ cursor: 'pointer' }}
          >
            <div className="nudge-arch-badge" style={{ background: COLORS.cobalt }}>
              POLICY LEARNING
            </div>

            <div className="nudge-arch-row-top">
              {/* Neural Policy Oracle */}
              <div className="nudge-arch-box is-amber is-centered">
                <div className="nudge-arch-title">Pretrained Neural π_θ</div>
                <div className="nudge-arch-sub">Oracle action guidance</div>
                <div className="nudge-arch-formula">eval(R, π_θ, X)</div>
                <div className="nudge-arch-sub">Top-k clause search</div>
              </div>

              {/* Arrow: Oracle -> Logic Actor */}
              <div className="nudge-arch-conn" aria-hidden="true">
                <svg width="24" height="18" viewBox="0 0 24 18">
                  <path d="M 1 9 L 17 9" stroke={COLORS.amber} strokeWidth="2.2" strokeDasharray="4 3" className="fig1-flow-line" />
                  <polygon points="23,9 15,5 15,13" fill={COLORS.amber} />
                </svg>
              </div>

              {/* Candidate Weighted Rules (Logic Actor) */}
              <div className={`nudge-arch-box ${isAct('learn') ? 'is-cobalt' : ''}`}>
                <div className="nudge-arch-title">Differentiable Logic Policy (Actor · Rules C + Weights W)</div>
                <div className="nudge-arch-lines">
                  <div className="nudge-arch-line">
                    <span className="nudge-arch-val">0.98</span>
                    <span className="nudge-arch-clause">
                      <strong>right⁽¹⁾(ag)</strong> :- type(O1,ag), type(O2,key), ¬has_key(O1), on_right(O2,O1).
                    </span>
                  </div>
                  <div className="nudge-arch-line">
                    <span className="nudge-arch-val">0.96</span>
                    <span className="nudge-arch-clause">
                      <strong>right⁽²⁾(ag)</strong> :- type(O1,ag), type(O2,door), has_key(O1), on_right(O2,O1).
                    </span>
                  </div>
                  <div className="nudge-arch-line">
                    <span className="nudge-arch-val">0.65</span>
                    <span className="nudge-arch-clause">
                      <strong>jump⁽¹⁾(ag)</strong> :- type(O1,ag), type(O2,enemy), closeby(O2,O1).
                    </span>
                  </div>
                </div>
              </div>

              {/* Double arrow: Actor <-> Critic */}
              <div className="nudge-arch-conn" aria-hidden="true">
                <svg width="24" height="32" viewBox="0 0 24 32">
                  <path d="M 1 9 L 17 9" stroke={COLORS.cobalt} strokeWidth="2.1" strokeDasharray="4 3" className="fig1-flow-line" />
                  <polygon points="23,9 15,5 15,13" fill={COLORS.cobalt} />
                  <path d="M 23 23 L 7 23" stroke={COLORS.teal} strokeWidth="2.1" strokeDasharray="4 3" className="fig1-flow-line" />
                  <polygon points="1,23 9,19 9,27" fill={COLORS.teal} />
                </svg>
              </div>

              {/* Neural Critic */}
              <div className="nudge-arch-box is-teal is-centered">
                <div className="nudge-arch-title">Neural Critic v_φ</div>
                <div className="nudge-arch-sub">PPO advantage δ</div>
                <div className="nudge-arch-formula">∇_W ln π_(C,W)(sₜ)</div>
                <div className="nudge-arch-sub">Optimizes W end-to-end</div>
              </div>
            </div>
          </div>

          {/* Vertical connector: Learning -> Reasoning */}
          <div className="nudge-arch-vconn" aria-hidden="true">
            <svg width="20" height="26" viewBox="0 0 20 26">
              <path d="M 10 1 L 10 19" stroke={COLORS.cobalt} strokeWidth="2.3" strokeDasharray="4 3" className="fig1-flow-line" />
              <polygon points="10,25 5.5,17 14.5,17" fill={COLORS.cobalt} />
            </svg>
          </div>

          {/* BOTTOM BAND: POLICY REASONING */}
          <div className="nudge-arch-band">
            <div className="nudge-arch-badge" style={{ background: COLORS.teal }}>
              POLICY REASONING
            </div>

            <div className="nudge-arch-row-bot">
              {/* Stage (1) Relational Perception */}
              <div
                className={`nudge-arch-box ${isAct('perceive') ? 'is-cobalt' : ''}`}
                onClick={() => {
                  setAutoCycle(false);
                  setStageIdx(1);
                }}
              >
                <div className="nudge-arch-title">(1) Relational Perception · v⁽⁰⁾</div>
                <div className="nudge-arch-lines">
                  <div className="nudge-arch-line"><span className="nudge-arch-val">0.99</span><span>type(obj1, agent)</span></div>
                  <div className="nudge-arch-line"><span className="nudge-arch-val">0.99</span><span>type(obj2, enemy)</span></div>
                  <div className="nudge-arch-line"><span className="nudge-arch-val">0.99</span><span>type(obj3, key)</span></div>
                  <div className="nudge-arch-line"><span className="nudge-arch-val">0.93</span><span>closeby(obj1, obj2)</span></div>
                  <div className="nudge-arch-line"><span className="nudge-arch-val">0.89</span><span>¬has_key(obj1)</span></div>
                </div>
              </div>

              {/* Arrow: Perceive -> Reason */}
              <div className="nudge-arch-conn" aria-hidden="true">
                <svg width="24" height="18" viewBox="0 0 24 18">
                  <path d="M 1 9 L 17 9" stroke={COLORS.cobalt} strokeWidth="2.2" strokeDasharray="4 3" className="fig1-flow-line" />
                  <polygon points="23,9 15,5 15,13" fill={COLORS.cobalt} />
                </svg>
              </div>

              {/* Stage (2) Differentiable Forward Chaining */}
              <div
                className={`nudge-arch-box ${isAct('reason') ? 'is-amber' : ''}`}
                onClick={() => {
                  setAutoCycle(false);
                  setStageIdx(2);
                }}
              >
                <div className="nudge-arch-title">(2) Differentiable Forward Chaining · v_A</div>
                <div className="nudge-arch-sub">gather → prod (AND) → softor^γ (OR) → softmax(W)</div>
                <div className="nudge-arch-lines">
                  <div className="nudge-arch-line"><span className="nudge-arch-val">0.89</span><span><strong>right⁽¹⁾</strong>(ag) [to_key]</span></div>
                  <div className="nudge-arch-line"><span className="nudge-arch-val">0.08</span><span>right⁽²⁾(ag) [to_door]</span></div>
                  <div className="nudge-arch-line"><span className="nudge-arch-val">0.32</span><span>jump⁽¹⁾(ag) [dodge]</span></div>
                  <div className="nudge-arch-line"><span className="nudge-arch-val">0.00</span><span>left⁽¹⁾ / idle⁽¹⁾(ag)</span></div>
                </div>
              </div>

              {/* Arrow: Reason -> Act */}
              <div className="nudge-arch-conn" aria-hidden="true">
                <svg width="24" height="18" viewBox="0 0 24 18">
                  <path d="M 1 9 L 17 9" stroke={COLORS.teal} strokeWidth="2.2" strokeDasharray="4 3" className="fig1-flow-line" />
                  <polygon points="23,9 15,5 15,13" fill={COLORS.teal} />
                </svg>
              </div>

              {/* Stage (3) Action Extractor */}
              <div
                className={`nudge-arch-box ${isAct('act') ? 'is-teal' : ''}`}
                onClick={() => {
                  setAutoCycle(false);
                  setStageIdx(3);
                }}
              >
                <div className="nudge-arch-title">(3) Action Extractor · p(aₜ|sₜ)</div>
                <div className="nudge-arch-sub">softor^γ per action → softmax</div>
                <div className="nudge-arch-lines">
                  {[
                    { act: 'RIGHT', p: 0.95, best: true },
                    { act: 'JUMP', p: 0.05, best: false },
                    { act: 'LEFT', p: 0.0, best: false },
                    { act: 'IDLE', p: 0.0, best: false },
                  ].map((item) => (
                    <div key={item.act} className={`nudge-arch-act-row ${item.best ? 'is-best' : ''}`}>
                      <span>{item.p.toFixed(2)}</span>
                      <span>{item.act}</span>
                      <div className="atari-attr-track">
                        <div
                          className="atari-attr-fill"
                          style={{
                            width: `${Math.round(item.p * 100)}%`,
                            background: item.best ? COLORS.cobalt : COLORS.slate,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ChartCard>
  );
}

/* ==========================================================================
   Q1 — Performance vs. Neural & Logic Baselines (Paper Fig. 3 & Table 1)
   ========================================================================== */

const NUDGE_Q1_CURVES = {
  GetOut: {
    steps: [0, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800],
    logX: false,
    human: 13.7,
    random: -22.62,
    yDomain: [-26.5, 27.5],
    series: [
      {
        id: 'top1',
        label: 'NUDGE (top-1)',
        color: COLORS.cobalt,
        vals: [-23.04, -2.9, 13.66, 20.06, 22.15, 22.91, 23.23, 23.4, 23.3, 23.19, 23.14, 23.19, 23.32, 23.24, 23.22, 23.23, 23.25],
        stds: [1.21, 5.31, 3.25, 2.11, 1.54, 1.62, 1.51, 1.69, 1.71, 1.82, 1.91, 1.82, 1.76, 1.68, 1.84, 1.88, 1.93],
      },
      {
        id: 'top3',
        label: 'NUDGE (top-3)',
        color: COLORS.sky,
        vals: [-23.1, -5.94, 11.27, 18.1, 20.87, 21.87, 22.35, 22.49, 22.65, 22.51, 22.71, 22.74, 22.42, 22.64, 22.57, 22.61, 22.74],
        stds: [1.31, 6.29, 4.08, 2.81, 2.06, 1.85, 1.8, 2.02, 1.9, 1.86, 1.77, 1.73, 2.07, 1.89, 1.83, 1.84, 1.93],
      },
      {
        id: 'es',
        label: 'NUDGE (E.S.)',
        color: COLORS.teal,
        vals: [-24.08, -13.43, 4.06, 13.27, 17.37, 19.24, 20.03, 20.74, 20.37, 20.16, 20.77, 20.78, 21.31, 21.13, 19.93, 19.53, 19.83],
        stds: [1.02, 7.6, 9.06, 7.78, 6.2, 5.24, 4.85, 4.22, 4.53, 4.69, 4.41, 4.44, 4.33, 4.61, 5.92, 5.94, 5.52],
      },
      {
        id: 'ppo',
        label: 'Neural PPO',
        color: COLORS.orange,
        vals: [-24.29, -23.68, -20.91, -16.19, -13.49, -12.0, -10.44, -9.11, -8.26, -7.16, -6.17, -5.17, -4.6, -3.44, -3.16, -2.41, -1.59],
        stds: [0.48, 0.96, 2.38, 4.02, 4.79, 5.84, 6.21, 7.29, 8.1, 9.36, 9.58, 10.23, 11.15, 12.06, 12.9, 13.21, 13.57],
      },
      {
        id: 'nlrl',
        label: 'Neural Logic RL',
        color: COLORS.violet,
        dash: '5 3',
        vals: [-22.74, -20.18, -17.74, -17.11, -18.03, -18.1, -18.07, -17.51, -17.73, -17.45, -17.67, -17.45, -17.27, -17.26, -17.17, -17.31, -17.28],
        stds: [1.13, 1.99, 2.65, 2.9, 4.51, 4.52, 4.12, 3.8, 3.63, 3.75, 3.56, 3.31, 3.58, 3.41, 3.42, 3.24, 3.16],
      },
    ],
  },
  '3Fishes': {
    steps: [0, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800],
    logX: false,
    human: 0.8,
    random: -0.86,
    yDomain: [-1.05, 1.0],
    series: [
      {
        id: 'es',
        label: 'NUDGE (E.S.)',
        color: COLORS.teal,
        vals: [-0.87, -0.73, -0.39, -0.13, -0.02, 0.01, 0.1, 0.13, 0.05, 0.09, 0.07, 0.09, 0.09, 0.07, 0.16, 0.24, 0.42],
        stds: [0.05, 0.16, 0.27, 0.33, 0.32, 0.32, 0.46, 0.47, 0.42, 0.53, 0.45, 0.39, 0.33, 0.29, 0.34, 0.36, 0.45],
      },
      {
        id: 'top1',
        label: 'NUDGE (top-1)',
        color: COLORS.cobalt,
        vals: [-0.83, -0.68, -0.5, -0.36, -0.3, -0.25, -0.2, -0.11, -0.1, -0.07, -0.09, -0.07, -0.02, -0.07, -0.03, -0.02, 0.0],
        stds: [0.09, 0.15, 0.23, 0.24, 0.28, 0.28, 0.31, 0.32, 0.3, 0.31, 0.3, 0.3, 0.34, 0.3, 0.3, 0.31, 0.28],
      },
      {
        id: 'top3',
        label: 'NUDGE (top-3)',
        color: COLORS.sky,
        vals: [-0.8, -0.68, -0.54, -0.42, -0.29, -0.22, -0.22, -0.21, -0.27, -0.28, -0.3, -0.24, -0.22, -0.24, -0.18, -0.17, -0.15],
        stds: [0.1, 0.17, 0.22, 0.25, 0.29, 0.3, 0.3, 0.3, 0.29, 0.31, 0.32, 0.32, 0.34, 0.32, 0.28, 0.29, 0.32],
      },
      {
        id: 'ppo',
        label: 'Neural PPO',
        color: COLORS.orange,
        vals: [-0.61, -0.61, -0.61, -0.62, -0.6, -0.57, -0.6, -0.59, -0.56, -0.53, -0.49, -0.5, -0.46, -0.43, -0.48, -0.44, -0.37],
        stds: [0.12, 0.17, 0.15, 0.16, 0.18, 0.2, 0.18, 0.18, 0.2, 0.19, 0.22, 0.21, 0.21, 0.24, 0.24, 0.25, 0.27],
      },
      {
        id: 'nlrl',
        label: 'Neural Logic RL',
        color: COLORS.violet,
        dash: '5 3',
        vals: [-0.79, -0.78, -0.71, -0.64, -0.65, -0.63, -0.63, -0.6, -0.6, -0.58, -0.59, -0.55, -0.57, -0.58, -0.6, -0.59, -0.57],
        stds: [0.13, 0.11, 0.13, 0.15, 0.15, 0.15, 0.16, 0.17, 0.18, 0.17, 0.16, 0.16, 0.16, 0.17, 0.15, 0.16, 0.17],
      },
    ],
  },
  Loot: {
    logX: true,
    human: 5.6,
    random: 0.74,
    yDomain: [-1.0, 7.0],
    series: [
      {
        id: 'top1',
        label: 'NUDGE (top-1)',
        color: COLORS.cobalt,
        pts: [
          [2000, 0.39, 0.0],
          [3295, 0.45, 0.08],
          [5428, 0.53, 0.08],
          [8943, 0.69, 0.11],
          [14734, 1.04, 0.08],
          [24274, 1.81, 0.07],
          [39993, 2.9, 0.12],
          [65891, 4.04, 0.2],
          [108559, 4.98, 0.12],
          [178856, 5.48, 0.06],
          [294675, 5.64, 0.03],
          [485493, 5.65, 0.02],
          [799875, 5.65, 0.02],
        ],
      },
      {
        id: 'es',
        label: 'NUDGE (E.S.)',
        color: COLORS.teal,
        pts: [
          [2000, 0.31, 0.28],
          [3295, 0.31, 0.29],
          [5428, 0.3, 0.3],
          [8943, 0.32, 0.32],
          [14734, 0.34, 0.34],
          [24274, 0.41, 0.4],
          [39993, 0.72, 0.66],
          [65891, 1.71, 1.41],
          [108559, 3.13, 2.02],
          [178856, 4.36, 1.87],
          [294675, 5.44, 0.46],
          [485493, 5.62, 0.18],
          [799875, 5.62, 0.2],
        ],
      },
      {
        id: 'top3',
        label: 'NUDGE (top-3)',
        color: COLORS.sky,
        pts: [
          [2000, 0.97, 0.0],
          [3295, 0.96, 0.02],
          [5428, 0.99, 0.07],
          [8943, 1.13, 0.07],
          [14734, 1.39, 0.05],
          [24276, 1.95, 0.07],
          [39996, 2.96, 0.11],
          [65897, 4.0, 0.16],
          [108570, 4.74, 0.12],
          [178877, 5.14, 0.04],
          [294714, 5.42, 0.06],
          [485562, 5.51, 0.02],
          [800000, 5.53, 0.03],
        ],
      },
      {
        id: 'ppo',
        label: 'Neural PPO (5M)',
        color: COLORS.orange,
        pts: [
          [2000, 0.04, 0.32],
          [3838, 0.04, 0.31],
          [7367, 0.02, 0.3],
          [14140, -0.01, 0.31],
          [27140, -0.04, 0.29],
          [52093, -0.11, 0.29],
          [99986, -0.15, 0.29],
          [191914, -0.1, 0.34],
          [368358, 0.31, 0.66],
          [707026, 0.85, 1.23],
          [1357064, 1.77, 1.99],
          [2604746, 4.39, 1.48],
          [4999544, 5.83, 0.27],
        ],
      },
      {
        id: 'nlrl',
        label: 'Neural Logic RL',
        color: COLORS.violet,
        dash: '5 3',
        pts: [
          [2000, 0.55, 0.24],
          [3295, 0.55, 0.24],
          [5428, 0.55, 0.24],
          [8943, 0.51, 0.24],
          [14734, 0.46, 0.24],
          [24274, 0.33, 0.25],
          [39993, 0.34, 0.36],
          [65891, 0.66, 1.0],
          [108559, 0.88, 1.59],
          [178856, 1.01, 2.06],
          [294675, 2.58, 2.75],
          [485493, 3.03, 2.58],
          [799875, 3.14, 2.62],
        ],
      },
    ],
  },
};

// Formatting helpers for the 15-game pure-JAX NUDGE-JAXAtari-15 benchmark
function fmtJaxScore(v) {
  if (v == null) return '—';
  const neg = v < 0;
  const abs = Math.abs(v);
  const str = abs >= 100 ? Math.round(abs).toLocaleString() : abs.toFixed(1);
  return neg ? `−${str}` : str;
}

function fmtJaxMeanStd(mean, std) {
  if (mean == null) return '—';
  const mStr = fmtJaxScore(mean);
  if (std == null) return mStr;
  const sStr = Math.abs(mean) >= 100 ? Math.round(std).toLocaleString() : std.toFixed(1);
  return `${mStr} ± ${sStr}`;
}

function fmtJaxFps(fps) {
  if (!fps) return '—';
  if (fps >= 1_000_000) return `${(fps / 1_000_000).toFixed(2)}M fps`;
  return `${Math.round(fps / 1_000)}k fps`;
}

const JAX15_ZERO_SHOT_MODS = NUDGE_JAX15_ORDER.flatMap((id) => {
  const g = NUDGE_JAX15_DATA[id];
  return Object.entries(g.mods || {}).map(([modKey, vals]) => ({
    gameId: id,
    gameName: g.name,
    modKey,
    mean: vals.mean,
    std: vals.std,
    base: g.nudgeMean,
    baseStd: g.nudgeStd,
  }));
});

export function NudgeRQ1PerformanceChart({ mode = 'jaxatari' } = {}) {
  const isOriginal = mode === 'original';
  const [tab, setTab] = useState(isOriginal ? 'curves' : 'table');
  const [tableScope, setTableScope] = useState('all');
  const [env, setEnv] = useState('GetOut');
  const [reproGame, setReproGame] = useState('frostbite');
  const [probeIdx, setProbeIdx] = useState(16);
  const [reproProbeIdx, setReproProbeIdx] = useState(7);
  const [showStd, setShowStd] = useState(true);
  const [hidden, setHidden] = useState({});

  const cfg = NUDGE_Q1_CURVES[env];
  const rCfg = NUDGE_JAX15_DATA[reproGame] || NUDGE_JAX15_DATA.frostbite;
  const safeReproIdx = Math.min(reproProbeIdx, rCfg.stepsK.length - 1);

  const W = 740;
  const H = 290;
  const padL = 62;
  const padR = 26;
  const padT = 18;
  const padB = 40;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const [yMin, yMax] = cfg.yDomain;

  const yPos = (v) => padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;
  const xLin = (idx) => padL + (idx / 16) * plotW;
  const xLog = (step) => {
    const lo = Math.log10(2000);
    const hi = Math.log10(5000000);
    return padL + ((Math.log10(Math.max(2000, step)) - lo) / (hi - lo)) * plotW;
  };

  const toggleSeries = (id) => setHidden((prev) => ({ ...prev, [id]: !prev[id] }));

  const handleMove = (e) => {
    if (cfg.logX) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * W;
    const idx = Math.round(((relX - padL) / plotW) * 16);
    setProbeIdx(Math.max(0, Math.min(16, idx)));
  };

  // Dynamic y-domain for the selected JAXAtari-15 game curve
  const reproScale = useMemo(() => {
    const hasNeg =
      rCfg.nudgeCurve.some((v) => v < 0) ||
      rCfg.neuralCurve.some((v) => v < 0) ||
      (rCfg.scobotsCurve ? rCfg.scobotsCurve.some((v) => v < 0) : false) ||
      (rCfg.random != null && rCfg.random < 0);

    const pts = [];
    rCfg.nudgeCurve.forEach((v, i) => {
      const sd = rCfg.nudgeCurveStd[i] || 0;
      pts.push(v + sd, hasNeg ? v - sd : Math.max(0, v - sd));
    });
    rCfg.neuralCurve.forEach((v, i) => {
      const sd = rCfg.neuralCurveStd[i] || 0;
      pts.push(v + sd, hasNeg ? v - sd : Math.max(0, v - sd));
    });
    if (rCfg.scobotsCurve && rCfg.scobotsCurveStd) {
      rCfg.scobotsCurve.forEach((v, i) => {
        const sd = rCfg.scobotsCurveStd[i] || 0;
        pts.push(v + sd, hasNeg ? v - sd : Math.max(0, v - sd));
      });
    }
    if (rCfg.blendrlCurve && rCfg.blendrlCurveStd) {
      rCfg.blendrlCurve.forEach((v, i) => {
        const sd = rCfg.blendrlCurveStd[i] || 0;
        pts.push(v + sd, hasNeg ? v - sd : Math.max(0, v - sd));
      });
    }

    let lo = Math.min(...pts);
    let hi = Math.max(...pts);
    const baseSpan = Math.max(1, hi - lo);

    const refVal = rCfg.refOc != null ? rCfg.refOc : rCfg.id === 'asterix' ? 124.5 : null;
    const refLabel =
      rCfg.refOc != null
        ? `10M JAXtari-OC (${fmtJaxScore(rCfg.refOc)})`
        : rCfg.id === 'asterix'
        ? 'Paper DQN (124.5)'
        : null;
    const refColor = rCfg.refOc != null ? COLORS.teal : COLORS.violet;

    let refInRange = false;
    if (refVal != null && refVal >= lo - baseSpan * 0.6 && refVal <= hi + baseSpan * 1.4) {
      lo = Math.min(lo, refVal);
      hi = Math.max(hi, refVal);
      refInRange = true;
    }

    const span = Math.max(1, hi - lo);
    const rYMin = hasNeg ? lo - span * 0.1 : 0;
    const rYMax = hi + span * 0.14;
    return { rYMin, rYMax, hasNeg, refVal, refLabel, refColor, refInRange };
  }, [rCfg]);

  const { rYMin, rYMax, hasNeg: rHasNeg, refVal, refLabel, refColor, refInRange } = reproScale;
  const rYPos = (v) => padT + plotH - ((Math.max(rYMin, Math.min(rYMax, v)) - rYMin) / (rYMax - rYMin)) * plotH;
  const rXPos = (idx) => padL + (idx / Math.max(1, rCfg.stepsK.length - 1)) * plotW;
  const sXPos = (idx, len) => padL + (idx / Math.max(1, len - 1)) * plotW;
  const sampleAtT = (arr, t) => {
    if (!arr || !arr.length) return 0;
    const pos = Math.max(0, Math.min(arr.length - 1, t * (arr.length - 1)));
    const i0 = Math.floor(pos);
    const i1 = Math.min(arr.length - 1, Math.ceil(pos));
    return i0 === i1 ? arr[i0] : arr[i0] + (arr[i1] - arr[i0]) * (pos - i0);
  };
  const probeT = safeReproIdx / Math.max(1, rCfg.stepsK.length - 1);

  const handleReproMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * W;
    const maxI = rCfg.stepsK.length - 1;
    const idx = Math.round(((relX - padL) / plotW) * maxI);
    setReproProbeIdx(Math.max(0, Math.min(maxI, idx)));
  };

  const selectReproGame = (gId) => {
    const info = NUDGE_JAX15_DATA[gId];
    if (!info) return;
    setReproGame(gId);
    setReproProbeIdx(info.stepsK.length - 1);
    setTab('curve');
  };

  const openGameMods = Object.entries(rCfg.mods || {});

  return (
    <ChartCard
      takeaway="Weighted differentiable logic policies match or beat strong neural baselines across Atari environments using only a handful of interpretable rules."
      title={
        isOriginal
          ? 'Original Q1 · NUDGE vs. Neural & Logic Baselines (Paper Fig. 3 & Table 1)'
          : 'Q1 · NUDGE vs. Neural & Logic Baselines across 19 JAXAtari Games'
      }
      subtitle={
        isOriginal
          ? 'Exact mean ± std learning curves across GetOut, 3Fishes & Loot (Paper Fig. 3) and OCAtari / Classic Discrete Logic comparisons (Table 1).'
          : 'Pure-JAX NUDGE (5–12 Prolog clauses, 3 seeds, ~1M frames on CPU) across all 15 JAXAtari-15 games plus Asterix★, Bowling, Boxing, and Donkey Kong — compared against Random, Classic Logic, Matched Neural OC, SCoBots, BlendRL, and 10M JAXtari refs.'
      }
      tabs={
        isOriginal
          ? [
              { id: 'curves', label: 'Logic Curves ±1σ (Fig. 3)' },
              { id: 'table1', label: 'OCAtari & Discrete Logic (Table 1)' },
            ]
          : [
              { id: 'table', label: 'All-19 Summary Table' },
              { id: 'curve', label: 'Per-Game Curve ±1σ & Clauses' },
            ]
      }
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'curves' ? (
          <>
            {cfg.series.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`sci-legend-pill ${hidden[s.id] ? 'is-hidden' : ''}`}
                onClick={() => toggleSeries(s.id)}
              >
                <span className="sci-legend-swatch" style={{ background: s.color }} />
                {s.label}
              </button>
            ))}
            <button
              type="button"
              className={`sci-legend-pill ${showStd ? '' : 'is-hidden'}`}
              onClick={() => setShowStd((v) => !v)}
            >
              ±1σ Std Bands
            </button>
          </>
        ) : tab === 'curve' ? (
          <>
            <span className="sci-legend-pill">
              <span className="sci-legend-swatch" style={{ background: COLORS.cobalt }} />
              NUDGE (~1M, 3 seeds)
            </span>
            {rCfg.scobotsCurve && (
              <span className="sci-legend-pill">
                <span className="sci-legend-swatch" style={{ background: COLORS.emerald }} />
                SCoBots (~1M, 3 seeds)
              </span>
            )}
            {rCfg.blendrlCurve && (
              <span className="sci-legend-pill">
                <span className="sci-legend-swatch" style={{ background: COLORS.pink }} />
                BlendRL (~1M, 3 seeds)
              </span>
            )}
            <span className="sci-legend-pill">
              <span className="sci-legend-swatch" style={{ background: COLORS.orange }} />
              Matched Neural OC-PPO (3 seeds)
            </span>
            {refVal != null && (
              <span className="sci-legend-pill">
                <span className="sci-legend-swatch" style={{ background: refColor }} />
                {rCfg.refOc != null ? '10M JAXtari-OC' : 'Paper DQN'}
              </span>
            )}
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
          cfg.logX ? (
            <>
              <strong>Loot (log-scale steps, mean ± std):</strong> NUDGE (top-1) reaches Human parity (<strong>5.64 ± 0.03</strong> vs. 5.60) in under <strong>300k steps</strong> (<strong>5.65 ± 0.02</strong> at 800k) with 8 rules, while Neural PPO sits at <strong>0.85 ± 1.23</strong> at 707k and needs <strong>5M steps</strong> (<strong>5.83 ± 0.27</strong>, ~17× slower).
            </>
          ) : (
            <>
              <strong>
                {env} at {cfg.steps[probeIdx]}k steps (mean ± std):
              </strong>{' '}
              {cfg.series
                .filter((s) => !hidden[s.id])
                .map((s) => `${s.label} ${s.vals[probeIdx].toFixed(2)} ± ${s.stds[probeIdx].toFixed(2)}`)
                .join(' · ')}{' '}
              (Human {cfg.human.toFixed(1)}, Random {cfg.random.toFixed(2)}).
            </>
          )
        ) : tab === 'table1' ? (
          <>
            <strong>Table 1 Takeaways:</strong> On Atari (OCAtari), NUDGE outperforms DQN dramatically on <strong>Asterix (6,259 ± 1,150 vs. 124.5)</strong> and competes closely on <strong>Freeway (21.4 ± 0.8 vs. 25.8)</strong>. Fixing rule weights to <code>1.0</code> (Classic discrete logic) severely degrades return across all 3 logic environments — proving differentiable weight learning is essential.
          </>
        ) : tab === 'table' ? (
          <SharedBenchmarkCaption currentPost="nudge" scope={tableScope} includeClickHint />
        ) : (
          <>
            <strong>
              JAXAtari {rCfg.name} at {(rCfg.stepsK[safeReproIdx] / 1000).toFixed(2)}M frames:
            </strong>{' '}
            NUDGE <strong>{fmtJaxMeanStd(rCfg.nudgeCurve[safeReproIdx], rCfg.nudgeCurveStd[safeReproIdx])}</strong>
            {rCfg.scobotsCurve ? (
              <>
                {' '}· <Link href="/blogs/scobots-concept-bottlenecks/">SCoBots</Link>{' '}
                <strong>{fmtJaxMeanStd(sampleAtT(rCfg.scobotsCurve, probeT), sampleAtT(rCfg.scobotsCurveStd, probeT))}</strong>
              </>
            ) : null}
            {rCfg.blendrlCurve ? (
              <>
                {' '}· <Link href="/blogs/blendrl-neurosymbolic-policy-blending/">BlendRL</Link>{' '}
                <strong>{fmtJaxMeanStd(sampleAtT(rCfg.blendrlCurve, probeT), sampleAtT(rCfg.blendrlCurveStd, probeT))}</strong>
              </>
            ) : null}{' '}
            · Neural OC-PPO <strong>{fmtJaxMeanStd(rCfg.neuralCurve[safeReproIdx], rCfg.neuralCurveStd[safeReproIdx])}</strong> · Final NUDGE:{' '}
            <strong>{fmtJaxMeanStd(rCfg.nudgeMean, rCfg.nudgeStd)}</strong> ({rCfg.nClauses} clauses, {rCfg.secPerSeed}s/seed).
            {rCfg.extra?.note ? ` ${rCfg.extra.note}` : ''}
          </>
        )
      }
    >
      {tab === 'curves' ? (
        <div className="jax-rq1-wrap">
          <div className="jax-game-chip-row">
            {['GetOut', '3Fishes', 'Loot'].map((eName) => (
              <button
                key={eName}
                type="button"
                className={`jax-game-chip ${env === eName ? 'is-active' : ''}`}
                onClick={() => {
                  setEnv(eName);
                  setProbeIdx(16);
                }}
              >
                {eName} {eName === 'Loot' ? '(log steps · 17× faster)' : ''}
              </button>
            ))}
          </div>

          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="sci-svg-responsive"
            onMouseMove={handleMove}
            role="img"
            aria-label={`NUDGE learning curves with std bands on ${env} compared with Neural PPO and Neural Logic RL`}
          >
            {/* Y grid */}
            {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
              const v = yMin + t * (yMax - yMin);
              const py = yPos(v);
              return (
                <g key={i}>
                  <line x1={padL} y1={py} x2={W - padR} y2={py} className="sci-grid-line" />
                  <text x={padL - 8} y={py + 3.5} textAnchor="end" className="sci-tick-lbl">
                    {Math.abs(yMax - yMin) < 5 ? v.toFixed(2) : v.toFixed(0)}
                  </text>
                </g>
              );
            })}

            {/* X grid */}
            {!cfg.logX
              ? [0, 4, 8, 12, 16].map((idx) => (
                  <g key={idx}>
                    <line x1={xLin(idx)} y1={padT} x2={xLin(idx)} y2={H - padB} className="sci-grid-line" opacity="0.45" />
                    <text x={xLin(idx)} y={H - padB + 16} textAnchor="middle" className="sci-tick-lbl">
                      {cfg.steps[idx]}k
                    </text>
                  </g>
                ))
              : [
                  [2000, '2k'],
                  [10000, '10k'],
                  [50000, '50k'],
                  [200000, '200k'],
                  [800000, '800k'],
                  [5000000, '5M'],
                ].map(([st, lbl]) => (
                  <g key={st}>
                    <line x1={xLog(st)} y1={padT} x2={xLog(st)} y2={H - padB} className="sci-grid-line" opacity="0.45" />
                    <text x={xLog(st)} y={H - padB + 16} textAnchor="middle" className="sci-tick-lbl">
                      {lbl}
                    </text>
                  </g>
                ))}

            <text x={padL + plotW / 2} y={H - 5} textAnchor="middle" className="sci-axis-lbl">
              {cfg.logX ? 'Environment Steps (log₁₀ scale)' : 'Environment Steps'}
            </text>

            {/* Human & Random reference lines */}
            <line
              x1={padL}
              y1={yPos(cfg.human)}
              x2={W - padR}
              y2={yPos(cfg.human)}
              stroke={COLORS.rose}
              strokeWidth="1.2"
              strokeDasharray="4 3"
              opacity="0.7"
            />
            <text x={W - padR - 4} y={yPos(cfg.human) - 4} textAnchor="end" className="sci-annot-lbl" fill={COLORS.rose}>
              Human ({cfg.human.toFixed(1)})
            </text>

            <line
              x1={padL}
              y1={yPos(cfg.random)}
              x2={W - padR}
              y2={yPos(cfg.random)}
              stroke={COLORS.slate}
              strokeWidth="1.1"
              strokeDasharray="3 3"
              opacity="0.7"
            />
            <text x={W - padR - 4} y={yPos(cfg.random) - 4} textAnchor="end" className="sci-annot-lbl" fill={COLORS.slate}>
              Random ({cfg.random.toFixed(2)})
            </text>

            {/* Probe line for linear plots */}
            {!cfg.logX && (
              <line
                x1={xLin(probeIdx)}
                y1={padT}
                x2={xLin(probeIdx)}
                y2={H - padB}
                stroke="var(--text-subtle)"
                strokeWidth="1.1"
                strokeDasharray="3 3"
              />
            )}

            {/* Shaded ±1σ std bands */}
            {showStd &&
              cfg.series.map((s) => {
                if (hidden[s.id]) return null;
                let bandD = '';
                if (!cfg.logX && s.stds) {
                  const upper = s.vals.map(
                    (v, i) => `${i === 0 ? 'M' : 'L'} ${xLin(i).toFixed(1)},${yPos(Math.min(yMax, v + s.stds[i])).toFixed(1)}`
                  );
                  const lower = s.vals
                    .map((v, i) => `L ${xLin(i).toFixed(1)},${yPos(Math.max(yMin, v - s.stds[i])).toFixed(1)}`)
                    .reverse();
                  bandD = `${upper.join(' ')} ${lower.join(' ')} Z`;
                } else if (cfg.logX && s.pts) {
                  const upper = s.pts.map(
                    ([st, v, sd], i) => `${i === 0 ? 'M' : 'L'} ${xLog(st).toFixed(1)},${yPos(Math.min(yMax, v + sd)).toFixed(1)}`
                  );
                  const lower = s.pts
                    .map(([st, v, sd]) => `L ${xLog(st).toFixed(1)},${yPos(Math.max(yMin, v - sd)).toFixed(1)}`)
                    .reverse();
                  bandD = `${upper.join(' ')} ${lower.join(' ')} Z`;
                }
                if (!bandD) return null;
                return <path key={`${s.id}-band`} d={bandD} fill={s.color} fillOpacity="0.14" stroke="none" />;
              })}

            {/* Series paths */}
            {cfg.series.map((s) => {
              if (hidden[s.id]) return null;
              const d = !cfg.logX
                ? s.vals
                    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${xLin(i).toFixed(1)},${yPos(v).toFixed(1)}`)
                    .join(' ')
                : s.pts
                    .map(([st, v], i) => `${i === 0 ? 'M' : 'L'} ${xLog(st).toFixed(1)},${yPos(v).toFixed(1)}`)
                    .join(' ');
              return (
                <g key={s.id}>
                  <path
                    d={d}
                    fill="none"
                    stroke={s.color}
                    strokeWidth={s.id.startsWith('top') || s.id === 'es' ? 2.6 : 2.1}
                    strokeDasharray={s.dash || undefined}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {!cfg.logX && (
                    <circle
                      cx={xLin(probeIdx)}
                      cy={yPos(s.vals[probeIdx])}
                      r="4.3"
                      fill={s.color}
                      stroke="var(--bg-elevated)"
                      strokeWidth="1.5"
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      ) : tab === 'table1' ? (
        <div className="nudge-t1-grid">
          <div className="nudge-t1-card">
            <div className="nudge-pane-kicker">
              <span>Table 1 (Left) · Atari 2600 (OCAtari)</span>
              <span className="nudge-tag">Score ↑</span>
            </div>
            <table className="jax-parity-table">
              <thead>
                <tr>
                  <th>Atari Game</th>
                  <th className="num">Random</th>
                  <th className="num">DQN</th>
                  <th className="num">NUDGE (E.S.)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Asterix</strong></td>
                  <td className="num muted">235 ± 134</td>
                  <td className="num" style={{ color: COLORS.orange }}>124.5</td>
                  <td className="num" style={{ color: COLORS.cobalt }}><strong>6,259 ± 1,150</strong></td>
                </tr>
                <tr>
                  <td><strong>Freeway</strong></td>
                  <td className="num muted">0.0 ± 0</td>
                  <td className="num" style={{ color: COLORS.orange }}><strong>25.8</strong></td>
                  <td className="num" style={{ color: COLORS.cobalt }}>21.4 ± 0.8</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="nudge-t1-card">
            <div className="nudge-pane-kicker">
              <span>Table 1 (Right) · Differentiable vs. Classic Logic (w=1.0)</span>
              <span className="nudge-tag">Score ↑</span>
            </div>
            <table className="jax-parity-table">
              <thead>
                <tr>
                  <th>Logic Env</th>
                  <th className="num">Random</th>
                  <th className="num">Classic (w=1)</th>
                  <th className="num">NUDGE</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>GetOut</strong></td>
                  <td className="num muted">−22.50 ± 0.41</td>
                  <td className="num" style={{ color: COLORS.violet }}>11.59 ± 4.29</td>
                  <td className="num" style={{ color: COLORS.cobalt }}><strong>17.86 ± 2.86</strong></td>
                </tr>
                <tr>
                  <td><strong>3Fishes</strong></td>
                  <td className="num muted">−0.73 ± 0.05</td>
                  <td className="num" style={{ color: COLORS.violet }}>−0.24 ± 0.29</td>
                  <td className="num" style={{ color: COLORS.cobalt }}><strong>+0.05 ± 0.27</strong></td>
                </tr>
                <tr>
                  <td><strong>Loot</strong></td>
                  <td className="num muted">0.57 ± 0.39</td>
                  <td className="num" style={{ color: COLORS.violet }}>0.51 ± 0.74</td>
                  <td className="num" style={{ color: COLORS.cobalt }}><strong>5.66 ± 0.59</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="jax-rq1-wrap">
          <div className="atari-toolbar">
            <span className="atari-toolbar-lbl">
              {tab === 'table'
                ? 'Click any row to inspect its ±1σ learning curve and learned Prolog clauses'
                : `${rCfg.name} · ${rCfg.nClauses} Prolog clauses · ${rCfg.framesM}M frames`}
            </span>
            <span className="atari-pane-badge is-info">
              {tab === 'table'
                ? '19/19 vs Neural · 15/15 JAX15 + Orig Atari'
                : `Pure-JAX CPU · ${fmtJaxFps(rCfg.fps)} · ${rCfg.secPerSeed}s/seed`}
            </span>
          </div>

          {tab === 'table' ? (
            <NeurosymbolicBenchmarkTable
              currentPost="nudge"
              controlledScope={tableScope}
              onScopeChange={setTableScope}
              activeGame={reproGame}
              onSelectGame={selectReproGame}
              showMeanRow
            />
          ) : (
            <>
              <div className="jax-game-chip-row" style={{ margin: 0 }}>
                {FIG1_ALPHA_ORDER.map((gId) => {
                  const info = NUDGE_JAX15_DATA[gId];
                  return (
                    <button
                      key={gId}
                      type="button"
                      className={`jax-game-chip ${reproGame === gId ? 'is-active' : ''}`}
                      onClick={() => selectReproGame(gId)}
                    >
                      {info.name}
                    </button>
                  );
                })}
              </div>

              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="sci-svg-responsive"
                onMouseMove={handleReproMove}
                role="img"
                aria-label={`Pure-JAX NUDGE benchmark on JAXAtari ${rCfg.name} vs matched Neural OC-PPO`}
              >
                {/* Y grid */}
                {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
                  const v = rYMin + t * (rYMax - rYMin);
                  const py = rYPos(v);
                  const tickLbl =
                    Math.abs(rYMax - rYMin) >= 50
                      ? v < 0
                        ? `−${Math.round(Math.abs(v)).toLocaleString()}`
                        : Math.round(v).toLocaleString()
                      : fmtJaxScore(v);
                  return (
                    <g key={i}>
                      <line x1={padL} y1={py} x2={W - padR} y2={py} className="sci-grid-line" />
                      <text x={padL - 8} y={py + 3.5} textAnchor="end" className="sci-tick-lbl">
                        {tickLbl}
                      </text>
                    </g>
                  );
                })}

                {/* X grid */}
                {rCfg.stepsK.map((sk, idx) => {
                  const lastIdx = rCfg.stepsK.length - 1;
                  if (idx !== lastIdx && (idx % 2 !== 0 || idx === lastIdx - 1)) return null;
                  return (
                    <g key={`${sk}-${idx}`}>
                      <line x1={rXPos(idx)} y1={padT} x2={rXPos(idx)} y2={H - padB} className="sci-grid-line" opacity="0.45" />
                      <text x={rXPos(idx)} y={H - padB + 16} textAnchor="middle" className="sci-tick-lbl">
                        {sk === 0 ? '0' : `${(sk / 1000).toFixed(2)}M`}
                      </text>
                    </g>
                  );
                })}

                <text x={padL + plotW / 2} y={H - 5} textAnchor="middle" className="sci-axis-lbl">
                  JAXAtari Environment Frames ({rCfg.framesM}M frames, frame_skip=4, 3 seeds)
                </text>

                {/* Reference line (in-range) or top-right off-scale badge */}
                {refVal != null && refInRange && (
                  <>
                    <line
                      x1={padL}
                      y1={rYPos(refVal)}
                      x2={W - padR}
                      y2={rYPos(refVal)}
                      stroke={refColor}
                      strokeWidth="1.25"
                      strokeDasharray="4 3"
                      opacity="0.82"
                    />
                    <text
                      x={W - padR - 4}
                      y={(() => {
                        const ry = rYPos(refVal);
                        const neuralLast = rCfg.neuralCurve[rCfg.neuralCurve.length - 1];
                        const nearBelowNeural = refVal < neuralLast && Math.abs(ry - rYPos(neuralLast)) < 20;
                        return ry < padT + 16 || nearBelowNeural
                          ? Math.min(H - padB - 3, ry + 11)
                          : ry - 5;
                      })()}
                      textAnchor="end"
                      className="sci-annot-lbl"
                      fill={refColor}
                    >
                      {refLabel}
                    </text>
                  </>
                )}

                {refVal != null && !refInRange && (
                  <text
                    x={W - padR - 4}
                    y={padT + 12}
                    textAnchor="end"
                    className="sci-annot-lbl"
                    fill={refColor}
                  >
                    ↑ {refLabel} (10× budget, off-scale)
                  </text>
                )}

                {/* Vertical hover probe */}
                <line
                  x1={rXPos(safeReproIdx)}
                  y1={padT}
                  x2={rXPos(safeReproIdx)}
                  y2={H - padB}
                  stroke="var(--text-subtle)"
                  strokeWidth="1.1"
                  strokeDasharray="3 3"
                />

                {/* ±1σ Shaded ribbons */}
                {showStd &&
                  [
                    { id: 'neural', mean: rCfg.neuralCurve, std: rCfg.neuralCurveStd, color: COLORS.orange },
                    ...(rCfg.scobotsCurve && rCfg.scobotsCurveStd
                      ? [{ id: 'scobots', mean: rCfg.scobotsCurve, std: rCfg.scobotsCurveStd, color: COLORS.emerald }]
                      : []),
                    ...(rCfg.blendrlCurve && rCfg.blendrlCurveStd
                      ? [{ id: 'blendrl', mean: rCfg.blendrlCurve, std: rCfg.blendrlCurveStd, color: COLORS.pink }]
                      : []),
                    { id: 'nudge', mean: rCfg.nudgeCurve, std: rCfg.nudgeCurveStd, color: COLORS.cobalt },
                  ].map((s) => {
                    const upper = s.mean.map(
                      (v, i) => `${i === 0 ? 'M' : 'L'} ${sXPos(i, s.mean.length).toFixed(1)},${rYPos(v + s.std[i]).toFixed(1)}`
                    );
                    const lower = s.mean
                      .map((v, i) => {
                        const loV = rHasNeg ? v - s.std[i] : Math.max(0, v - s.std[i]);
                        return `L ${sXPos(i, s.mean.length).toFixed(1)},${rYPos(loV).toFixed(1)}`;
                      })
                      .reverse();
                    return (
                      <path
                        key={`${s.id}-rband`}
                        d={`${upper.join(' ')} ${lower.join(' ')} Z`}
                        fill={s.color}
                        fillOpacity="0.15"
                        stroke="none"
                      />
                    );
                  })}

                {/* Mean lines & active probe dots */}
                {[
                  { id: 'neural', mean: rCfg.neuralCurve, color: COLORS.orange, w: 2.1 },
                  ...(rCfg.scobotsCurve
                    ? [{ id: 'scobots', mean: rCfg.scobotsCurve, color: COLORS.emerald, w: 2.4 }]
                    : []),
                  ...(rCfg.blendrlCurve
                    ? [{ id: 'blendrl', mean: rCfg.blendrlCurve, color: COLORS.pink, w: 2.5 }]
                    : []),
                  { id: 'nudge', mean: rCfg.nudgeCurve, color: COLORS.cobalt, w: 2.8 },
                ].map((s) => {
                  const d = s.mean
                    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${sXPos(i, s.mean.length).toFixed(1)},${rYPos(v).toFixed(1)}`)
                    .join(' ');
                  const probeVal = sampleAtT(s.mean, probeT);
                  return (
                    <g key={s.id}>
                      <path d={d} fill="none" stroke={s.color} strokeWidth={s.w} strokeLinecap="round" strokeLinejoin="round" />
                      <circle
                        cx={rXPos(safeReproIdx)}
                        cy={rYPos(probeVal)}
                        r="4.4"
                        fill={s.color}
                        stroke="var(--bg-elevated)"
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Compact Side-by-Side Breakdown + PPO-Learned Prolog Clauses */}
              <div className="nudge-t1-grid" style={{ padding: '0.2rem 0 0' }}>
                <div className="nudge-t1-card">
                  <div className="nudge-pane-kicker">
                    <span>{rCfg.name} · Score &amp; Mod Breakdown</span>
                    <span className="nudge-tag">3 Seeds</span>
                  </div>
                  <table className="jax-parity-table">
                    <thead>
                      <tr>
                        <th>Method / Mod</th>
                        <th className="num">Score</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Random</td>
                        <td className="num muted">{fmtJaxMeanStd(rCfg.random, rCfg.randomStd)}</td>
                      </tr>
                      {rCfg.classic != null && (
                        <tr>
                          <td>Classic Discrete Logic (w=1.0)</td>
                          <td className="num" style={{ color: COLORS.violet }}>
                            {fmtJaxMeanStd(rCfg.classic, rCfg.classicStd)}
                          </td>
                        </tr>
                      )}
                      <tr>
                        <td>Matched Neural OC-PPO (~1M)</td>
                        <td className="num" style={{ color: COLORS.orange }}>
                          {fmtJaxMeanStd(rCfg.neuralMean, rCfg.neuralStd)}
                        </td>
                      </tr>
                      {rCfg.scobotsMean != null && (
                        <tr>
                          <td>
                            <Link href="/blogs/scobots-concept-bottlenecks/">SCoBots Concept-PPO (~1M)</Link>
                          </td>
                          <td className="num" style={{ color: COLORS.emerald }}>
                            {fmtJaxMeanStd(rCfg.scobotsMean, rCfg.scobotsStd)}
                          </td>
                        </tr>
                      )}
                      {rCfg.viperTreeMean != null && (
                        <tr>
                          <td>SCoBots VIPER-Tree (d=6)</td>
                          <td className="num muted">{fmtJaxMeanStd(rCfg.viperTreeMean, rCfg.viperTreeStd)}</td>
                        </tr>
                      )}
                      <tr>
                        <td><strong>NUDGE LogicPPO (3 seeds)</strong></td>
                        <td className="num" style={{ color: COLORS.cobalt }}>
                          <strong>{fmtJaxMeanStd(rCfg.nudgeMean, rCfg.nudgeStd)}</strong>
                        </td>
                      </tr>
                      {rCfg.blendrlMean != null && (
                        <tr>
                          <td>
                            <Link href="/blogs/blendrl-neurosymbolic-policy-blending/">BlendRL Neuro-Symbolic (~1M)</Link>
                          </td>
                          <td className="num" style={{ color: COLORS.pink }}>
                            <strong>{fmtJaxMeanStd(rCfg.blendrlMean, rCfg.blendrlStd)}</strong>
                          </td>
                        </tr>
                      )}
                      {rCfg.extra?.classic_true_ale_score != null && (
                        <tr>
                          <td><strong>Classic True ALE (20/20 gates)</strong></td>
                          <td className="num" style={{ color: COLORS.emerald }}>
                            <strong>{fmtJaxScore(rCfg.extra.classic_true_ale_score)}</strong>
                          </td>
                        </tr>
                      )}
                      {rCfg.refOc != null && (
                        <tr>
                          <td>Published 10M JAXtari-OC</td>
                          <td className="num" style={{ color: COLORS.teal }}>
                            {fmtJaxMeanStd(rCfg.refOc, rCfg.refOcStd)}
                          </td>
                        </tr>
                      )}
                      {rCfg.refPixel != null && (
                        <tr>
                          <td>Published 10M JAXtari-Pixel</td>
                          <td className="num muted">{fmtJaxMeanStd(rCfg.refPixel, rCfg.refPixelStd)}</td>
                        </tr>
                      )}
                      {!rCfg.isJax15 && rCfg.refOcatari != null && (
                        <tr>
                          <td>Paper OCAtari NUDGE (50M)</td>
                          <td className="num" style={{ color: COLORS.teal }}>
                            {fmtJaxMeanStd(
                              rCfg.refOcatari,
                              rCfg.id === 'asterix' ? 1150 : rCfg.id === 'freeway' ? 0.8 : null
                            )}
                          </td>
                        </tr>
                      )}
                      {openGameMods.map(([modKey, mVal]) => (
                        <tr key={modKey}>
                          <td>
                            <strong>Mod: {modKey}</strong> (0-shot)
                          </td>
                          <td className="num" style={{ color: COLORS.emerald }}>
                            <strong>{fmtJaxMeanStd(mVal.mean, mVal.std)}</strong>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="nudge-t1-card">
                  <div className="nudge-pane-kicker">
                    <span>PPO-Learned Prolog Clauses ({rCfg.nClauses} total)</span>
                    <span className="nudge-tag is-amber">{rCfg.secPerSeed}s/seed</span>
                  </div>
                  <div className="nudge-grad-list">
                    {rCfg.clauses.map((item) => (
                      <div key={item.head} className="nudge-ppo-grad-row" style={{ padding: '0.16rem 0' }}>
                        <div className="nudge-ppo-grad-top">
                          <span className="nudge-grad-atom" style={{ fontWeight: 700, color: 'var(--text)' }}>
                            {item.head}
                          </span>
                          <span className="nudge-grad-val" style={{ color: COLORS.cobalt }}>
                            w = {item.w.toFixed(3)}
                          </span>
                        </div>
                        <div className="atari-attr-track">
                          <div
                            className="atari-attr-fill"
                            style={{
                              width: `${Math.min(100, Math.round(item.w * 100))}%`,
                              background: COLORS.cobalt,
                            }}
                          />
                        </div>
                        <div
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.66rem',
                            color: 'var(--text-muted)',
                            lineHeight: 1.35,
                            wordBreak: 'break-word',
                          }}
                        >
                          {item.text}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   Q2 — Zero-Shot Adaptation to Environment Shifts & Loot-Hard (Table 2 & 3)
   ========================================================================== */

const ADAPT_ROWS = [
  {
    env: '3Fishes-C',
    shift: 'Predicate swap: is_bigger → same_color (zero retraining)',
    random: -0.64,
    rStd: 0.17,
    ppo: -0.37,
    pStd: 0.1,
    nudge: 3.26,
    nStd: 0.2,
    range: [-1.0, 3.8],
    note: 'Swapping a single predicate symbol lets NUDGE surge to +3.26 (easier than dodging a large fish), while opaque Neural PPO cannot be edited and stays stuck at −0.37.',
  },
  {
    env: 'GetOut+',
    shift: 'Zero edits · larger world scaled from 1 → 5 enemies',
    random: -22.5,
    rStd: 0.41,
    ppo: -20.88,
    pStd: 0.57,
    nudge: 3.6,
    nStd: 2.93,
    range: [-25, 8],
    note: 'First-order quantification generalizes natively over arbitrary entity counts: NUDGE retains positive return (+3.60) with 5 enemies, while Neural PPO collapses near random (−20.88).',
  },
  {
    env: 'Loot-C',
    shift: 'Zero edits · recolored chests & matching keys',
    random: 0.56,
    rStd: 0.29,
    ppo: 0.83,
    pStd: 0.49,
    nudge: 5.63,
    nStd: 0.33,
    range: [0, 6.4],
    note: 'Relational matching predicates preserve full performance (+5.63 vs. original 5.66), while Neural PPO drops drastically to +0.83.',
  },
  {
    env: 'Loot-Hard',
    shift: 'Multi-stage task · keys → matching chests → final exit tile',
    random: 1.2,
    rStd: 0.4,
    ppo: 8.4,
    pStd: 3.2,
    nudge: 9.2,
    nStd: 2.0,
    range: [0, 12],
    note: 'Even on multi-stage sequential planning (Loot-Hard), NUDGE outperforms Neural PPO (9.2 ± 2.0 vs. 8.4 ± 3.2) with lower variance.',
  },
];

export function NudgeRQ2AdaptationChart() {
  const [selected, setSelected] = useState(0);
  const active = ADAPT_ROWS[selected] || ADAPT_ROWS[0];

  return (
    <ChartCard
      takeaway="Because logic rules bind to object relations rather than pixel coordinates, NUDGE adapts zero-shot to counterfactual object counts and layout changes."
      title="Q2 · Zero-Shot Adaptation to Environment Shifts & Loot-Hard (Table 2)"
      subtitle="Zero-shot transfer without retraining on shifted environments (3Fishes-C, GetOut+, Loot-C) plus Loot-Hard. Click or hover any row to inspect the shift."
      legend={
        <>
          <span className="sci-legend-pill">
            <span className="sci-legend-swatch" style={{ background: COLORS.cobalt }} />
            NUDGE (Differentiable FOL)
          </span>
          <span className="sci-legend-pill">
            <span className="sci-legend-swatch" style={{ background: COLORS.orange }} />
            Neural PPO
          </span>
          <span className="sci-legend-pill">
            <span className="sci-legend-swatch" style={{ background: COLORS.slate }} />
            Random
          </span>
        </>
      }
      readout={
        <>
          <strong>{active.env}</strong> ({active.shift}): {active.note}
        </>
      }
    >
      <div className="nudge-q2-wrap">
        <div className="nudge-adapt-grid">
          {ADAPT_ROWS.map((row, idx) => {
            const [lo, hi] = row.range;
            const pct = (v) => Math.max(2, Math.min(100, ((v - lo) / (hi - lo)) * 100));
            const isSel = selected === idx;
            return (
              <div
                key={row.env}
                className={`nudge-adapt-card ${isSel ? 'is-selected' : ''}`}
                onMouseEnter={() => setSelected(idx)}
                onClick={() => setSelected(idx)}
              >
                <div className="nudge-adapt-head">
                  <strong>{row.env}</strong>
                  <span className="nudge-adapt-shift">{row.shift}</span>
                </div>

                {[
                  { lbl: 'NUDGE', val: row.nudge, std: row.nStd, col: COLORS.cobalt, bold: true },
                  { lbl: 'Neural PPO', val: row.ppo, std: row.pStd, col: COLORS.orange, bold: false },
                  { lbl: 'Random', val: row.random, std: row.rStd, col: COLORS.slate, bold: false },
                ].map((m) => {
                  const loPct = Math.max(0, Math.min(100, ((m.val - m.std - lo) / (hi - lo)) * 100));
                  const hiPct = Math.max(0, Math.min(100, ((m.val + m.std - lo) / (hi - lo)) * 100));
                  return (
                    <div key={m.lbl} className="nudge-adapt-bar-row">
                      <span className="nudge-adapt-lbl">{m.lbl}</span>
                      <div className="atari-attr-track" style={{ position: 'relative', overflow: 'visible' }}>
                        <div
                          className="atari-attr-fill"
                          style={{ width: `${pct(m.val)}%`, background: m.col, opacity: 0.88 }}
                        />
                        {m.std > 0 && hiPct > loPct && (
                          <div
                            aria-hidden="true"
                            title={`±1σ: [${(m.val - m.std).toFixed(2)}, ${(m.val + m.std).toFixed(2)}]`}
                            style={{
                              position: 'absolute',
                              left: `${loPct}%`,
                              width: `${Math.max(0.8, hiPct - loPct)}%`,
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
                      <span className={`nudge-adapt-num ${m.bold ? 'is-bold' : ''}`}>
                        {m.val >= 0 ? `+${m.val.toFixed(2)}` : m.val.toFixed(2)} ± {m.std.toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </ChartCard>
  );
}

/* ==========================================================================
   Q3 — Interpretability & Gradient Explainability (Paper Figs. 4, 5, 6)
   Tab 1: Exact 5×9 Input-Atom Gradient Matrix (Fig. 4) vs. Neural PPO failure
   Tab 2: Exact Verbatim Learned Weighted Rules across GetOut, 3Fishes, Loot (Fig. 5 & App. B.3)
   Tab 3: Softmax Rule Weight Specialization Before vs. After Training (Fig. 6)
   ========================================================================== */

const FIG4_ATOMS = [
  'closeby(o1,o4)',
  'has_key(ag)',
  '¬has_key(ag)',
  'on_left(o4,o1)',
  'on_right(o2,o1)',
  'type(o1,agent)',
  'type(o2,key)',
  'type(o4,enemy)',
  'type(o4,key)',
];

const FIG4_MATRIX = [
  { act: 'jump', vals: [0.23, 0, 0, 0, 0, 0.04, 0, 0.04, 0], selected: false },
  { act: 'left[to_key]', vals: [0, 0, 0.01, 0.01, 0, 0.01, 0, 0, 0.1], selected: false },
  { act: 'right[to_key]', vals: [0, 0, 0.42, 0, 0.41, 0.38, 0.37, 0, 0], selected: true },
  { act: 'left[to_door]', vals: [0, 0, 0, 0, 0, 0, 0, 0, 0], selected: false },
  { act: 'right[to_door]', vals: [0, 0.01, 0, 0, 0, 0, 0, 0, 0], selected: false },
];

const PPO_GRADS_SAME_STATE = [
  { feat: 'key_x (relevant)', val: 1.22, spurious: false },
  { feat: 'key_vx (spurious! key is static)', val: 1.21, spurious: true },
  { feat: 'enemy_vy (spurious! irrelevant)', val: 1.1, spurious: true },
  { feat: 'door_x (secondary)', val: 0.77, spurious: false },
  { feat: 'agent_x (MISSING from top scores!)', val: 0.14, spurious: true },
];

const LEARNED_POLICIES = {
  GetOut: [
    { w: 0.574, head: 'jump(X)', body: 'closeby(O1,O2), type(O1,agent), type(O2,enemy).', gloss: 'Jump whenever the enemy approaches closely.' },
    { w: 0.562, head: 'right_go_to_door(X)', body: 'have_key(X), on_left(O1,O2), type(O1,agent), type(O2,door).', gloss: 'Once holding the key, head right toward the door.' },
    { w: 0.315, head: 'left_go_get_key(X)', body: 'not_have_key(X), on_right(O1,O2), type(O1,agent), type(O2,key).', gloss: 'Without the key, go left if the key is to the left.' },
    { w: 0.296, head: 'left_go_to_door(X)', body: 'have_key(X), on_left(O2,O1), type(O1,agent), type(O2,door).', gloss: 'With the key, head left if the door is on the left.' },
    { w: 0.291, head: 'right_go_get_key(X)', body: 'not_have_key(X), on_left(O1,O2), type(O1,agent), type(O2,key).', gloss: 'Without the key, go right if the key is on the right.' },
  ],
  '3Fishes': [
    { w: 0.779, head: 'right_to_eat(X)', body: 'is_bigger_than(O1,O2), on_left(O2,O1), type(O1,agent), type(O2,fish).', gloss: 'Swim right to eat a smaller fish.' },
    { w: 0.699, head: 'up_to_dodge(X)', body: 'closeby(O2,O1), is_smaller_than(O1,O2), low_level(O2,O1), type(O1,agent), type(O2,fish).', gloss: 'Evade upward when a larger fish approaches from below.' },
    { w: 0.601, head: 'up_to_eat(X)', body: 'is_bigger_than(O2,O1), on_left(O2,O1), type(O1,agent), type(O2,fish).', gloss: 'Swim up to pursue an edible fish.' },
    { w: 0.581, head: 'left_to_eat(X)', body: 'closeby(O1,O2), on_right(O1,O2), type(O1,agent), type(O2,fish).', gloss: 'Move left toward a nearby target fish.' },
    { w: 0.579, head: 'down_to_eat(X)', body: 'high_level(O1,O2), is_smaller_than(O2,O1), type(O1,agent), type(O2,fish).', gloss: 'Dive downward when a smaller fish is below.' },
    { w: 0.445, head: 'down_to_dodge(X)', body: 'is_bigger_than(O2,O1), on_left(O2,O1), type(O1,agent), type(O2,fish).', gloss: 'Dive downward to evade a larger fish.' },
  ],
  Loot: [
    { w: 0.995, head: 'left_to_door(X)', body: 'close(O1,O2), have_key(O2), on_left(O2,O1), type(O1,agent), type(O2,door).', gloss: 'Move left to unlock matching chest once key is held.' },
    { w: 0.992, head: 'down_to_door(X)', body: 'close(O1,O2), have_key(O2), on_top(O1,O2), type(O1,agent), type(O2,door).', gloss: 'Move down toward matching unlocked chest.' },
    { w: 0.844, head: 'up_to_door(X)', body: 'close(O1,O2), have_key(O2), on_top(O2,O1), type(O1,agent), type(O2,door).', gloss: 'Move up toward matching chest when holding its key.' },
    { w: 0.732, head: 'right_to_door(X)', body: 'close(O1,O2), have_key(O2), on_left(O1,O2), type(O1,agent), type(O2,door).', gloss: 'Move right toward matching chest.' },
    { w: 0.508, head: 'up_to_key(X)', body: 'close(O1,O2), on_top(O2,O1), type(O1,agent), type(O2,key).', gloss: 'Head up to pick up a nearby key.' },
    { w: 0.447, head: 'left_to_key(X)', body: 'close(O1,O2), on_left(O2,O1), type(O1,agent), type(O2,key).', gloss: 'Head left to pick up a nearby key.' },
    { w: 0.414, head: 'down_to_key(X)', body: 'close(O1,O2), on_top(O1,O2), type(O1,agent), type(O2,key).', gloss: 'Head down to pick up a nearby key.' },
    { w: 0.268, head: 'right_to_key(X)', body: 'close(O1,O2), on_right(O2,O1), type(O1,agent), type(O2,key).', gloss: 'Head right to pick up a nearby key.' },
  ],
};

// Paper Fig. 6 (weights_on_action_rules.pdf): Max softmax weight across w_0..w_4 per candidate rule C_0..C_9
const RULE_WEIGHT_SPEC = [
  { id: 'C_0', name: 'Jump', useful: true, before: 0.09, after: 0.98, slot: 'w₂' },
  { id: 'C_1', name: 'Left_key', useful: true, before: 0.17, after: 0.48, slot: 'w₃' },
  { id: 'C_2', name: 'Right_key', useful: true, before: 0.13, after: 0.46, slot: 'w₃' },
  { id: 'C_3', name: 'Left_door', useful: true, before: 0.23, after: 0.88, slot: 'w₄' },
  { id: 'C_4', name: 'Right_door', useful: true, before: 0.17, after: 0.86, slot: 'w₀' },
  { id: 'C_5', name: 'Stay', useful: false, before: 0.35, after: 0.02, slot: 'pruned' },
  { id: 'C_6', name: 'Jump_door', useful: false, before: 0.1, after: 0.27, slot: 'w₁ (low)' },
  { id: 'C_7', name: 'Left_nothing', useful: false, before: 0.1, after: 0.03, slot: 'pruned' },
  { id: 'C_8', name: 'Right_enemy', useful: false, before: 0.59, after: 0.03, slot: 'pruned' },
  { id: 'C_9', name: 'Stay_nothing', useful: false, before: 0.2, after: 0.02, slot: 'pruned' },
];

export function NudgeRQ3ExplainabilityChart() {
  const [tab, setTab] = useState('grad');
  const [ruleEnv, setRuleEnv] = useState('GetOut');
  const [trained, setTrained] = useState(true);
  const [hoveredCell, setHoveredCell] = useState(null);

  return (
    <ChartCard
      takeaway="Exact input gradients trace every decision back to concrete symbolic atoms, letting humans audit and edit policies directly."
      title="Q3 · Interpretability, Faithful Input-Atom Gradients & Weight Pruning (Figs. 4, 5 & 6)"
      subtitle="Inspect exact action-atom gradient explanations vs. Neural PPO’s spurious gradients, read verbatim weighted Prolog policies, or toggle before/after training weights."
      tabs={[
        { id: 'grad', label: 'Gradients vs. Neural PPO (Fig. 4)' },
        { id: 'rules', label: 'Learned Weighted Rules (Fig. 5)' },
        { id: 'weights', label: 'Weight Specialization (Fig. 6)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      readout={
        tab === 'grad' ? (
          hoveredCell ? (
            <>
              <strong>
                ∂v({hoveredCell.act}) / ∂({hoveredCell.atom}) = {hoveredCell.val.toFixed(2)}
              </strong>{' '}
              — {hoveredCell.val >= 0.3 ? 'Core causal precondition driving the selected action right[to_key].' : 'Low or zero attribution for this state.'}
            </>
          ) : (
            <>
              <strong>Why Faithful Explanations Matter:</strong> On the exact same GetOut state, NUDGE cleanly attributes <code>right[to_key]</code> to <code>¬has_key</code> (0.42), <code>on_right(key,agent)</code> (0.41), <code>type(agent)</code> (0.38), and <code>type(key)</code> (0.37) — while Neural PPO places top input gradients on irrelevant concepts like <code>key_vx</code> (1.21) and <code>enemy_vy</code> (1.10) while missing <code>agent_x</code> entirely.
            </>
          )
        ) : tab === 'rules' ? (
          <>
            <strong>Compact Global Policies ({ruleEnv}):</strong> NUDGE (top-1) solves {ruleEnv} with just{' '}
            <strong>{LEARNED_POLICIES[ruleEnv].length} weighted first-order rules</strong> using human-meaningful predicates — zero uninterpretable invented predicates.
          </>
        ) : (
          <>
            <strong>Automatic Rule Pruning (GetOut · Paper Fig. 6):</strong>{' '}
            {trained
              ? 'After PPO weight training, each softmax weight slot specializes onto the 5 useful rules (C_0..C_4 up to 0.98) while redundant candidates (Stay, Right_enemy, Stay_nothing) collapse to ≤ 0.03.'
              : 'Before training, random softmax initialization assigns highest weight (0.59) to the harmful redundant rule C_8 Right_enemy and 0.35 to C_5 Stay.'}
          </>
        )
      }
    >
      {tab === 'grad' ? (
        <div className="nudge-q3-grad-grid">
          {/* Left: Exact 5x9 Heatmap */}
          <div className="nudge-panel-box">
            <div className="nudge-pane-kicker">
              <span>NUDGE Action Gradients ∂v_A / ∂v⁽⁰⁾ (Fig. 4)</span>
              <span className="nudge-tag">Selected: right[to_key]</span>
            </div>
            <svg
              viewBox="0 0 510 236"
              className="sci-svg-responsive"
              role="img"
              aria-label="5 by 9 heatmap of action gradients with respect to input logic atoms"
            >
              {FIG4_MATRIX.map((row, rIdx) => {
                const y = 12 + rIdx * 28;
                return (
                  <g key={row.act}>
                    <text
                      x="92"
                      y={y + 17}
                      textAnchor="end"
                      className="sci-tick-lbl"
                      style={{
                        fontWeight: row.selected ? 700 : 500,
                        fill: row.selected ? 'var(--text)' : undefined,
                      }}
                    >
                      {row.act}
                    </text>
                    {row.vals.map((val, cIdx) => {
                      const x = 98 + cIdx * 44;
                      const alpha = val === 0 ? 0.04 : Math.min(0.95, 0.16 + (val / 0.44) * 0.8);
                      return (
                        <g
                          key={cIdx}
                          style={{ cursor: 'pointer' }}
                          onMouseEnter={() => setHoveredCell({ act: row.act, atom: FIG4_ATOMS[cIdx], val })}
                          onMouseLeave={() => setHoveredCell(null)}
                        >
                          <rect
                            x={x}
                            y={y}
                            width="41"
                            height="25"
                            rx="2.5"
                            fill={COLORS.cobalt}
                            fillOpacity={alpha}
                            stroke="var(--border)"
                            strokeWidth="0.7"
                          />
                          {val > 0 && (
                            <text
                              x={x + 20.5}
                              y={y + 16}
                              textAnchor="middle"
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '9.5px',
                                fontWeight: 700,
                                fill: val >= 0.2 ? '#ffffff' : 'var(--text)',
                              }}
                            >
                              {val.toFixed(2).replace(/^0/, '')}
                            </text>
                          )}
                        </g>
                      );
                    })}
                    {row.selected && (
                      <rect
                        x="96"
                        y={y - 1.5}
                        width={9 * 44 - 1}
                        height="28"
                        rx="3"
                        fill="none"
                        stroke={COLORS.amber}
                        strokeWidth="2.2"
                        pointerEvents="none"
                      />
                    )}
                  </g>
                );
              })}

              {/* Rotated bottom atom labels */}
              {FIG4_ATOMS.map((atom, cIdx) => {
                const cx = 98 + cIdx * 44 + 20;
                const isKey = [2, 4, 5, 6].includes(cIdx);
                return (
                  <text
                    key={atom}
                    x={cx}
                    y={162}
                    textAnchor="end"
                    transform={`rotate(-34 ${cx} 162)`}
                    className="sci-tick-lbl"
                    style={{
                      fontWeight: isKey ? 700 : 400,
                      fill: isKey ? 'var(--text)' : undefined,
                      fontSize: '9px',
                    }}
                  >
                    {atom}
                  </text>
                );
              })}
            </svg>
          </div>

          {/* Right: Neural PPO Spurious Input-Gradient Baseline */}
          <div className="nudge-panel-box">
            <div className="nudge-pane-kicker">
              <span>Neural PPO Input Gradients (Same State)</span>
              <span className="atari-pane-badge is-warn">Unfaithful</span>
            </div>
            <div className="nudge-grad-list">
              {PPO_GRADS_SAME_STATE.map((item) => (
                <div key={item.feat} className="nudge-ppo-grad-row">
                  <div className="nudge-ppo-grad-top">
                    <span className="nudge-grad-atom">{item.feat}</span>
                    <span
                      className="nudge-grad-val"
                      style={{ color: item.spurious ? COLORS.rose : COLORS.slate }}
                    >
                      {item.val.toFixed(2)}
                    </span>
                  </div>
                  <div className="atari-attr-track">
                    <div
                      className="atari-attr-fill"
                      style={{
                        width: `${Math.round((item.val / 1.3) * 100)}%`,
                        background: item.spurious ? COLORS.rose : COLORS.slate,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : tab === 'rules' ? (
        <div className="jax-rq1-wrap">
          <div className="jax-game-chip-row">
            {['GetOut', '3Fishes', 'Loot'].map((eName) => (
              <button
                key={eName}
                type="button"
                className={`jax-game-chip ${ruleEnv === eName ? 'is-active' : ''}`}
                onClick={() => setRuleEnv(eName)}
              >
                {eName} ({LEARNED_POLICIES[eName].length} rules)
              </button>
            ))}
          </div>

          <div className="nudge-prolog-table">
            {LEARNED_POLICIES[ruleEnv].map((r) => (
              <div key={`${r.head}-${r.w}`} className="nudge-prolog-item">
                <div className="nudge-prolog-top">
                  <span className="nudge-rule-w">{r.w.toFixed(3)}</span>
                  <div className="nudge-prolog-bar">
                    <div
                      className="atari-attr-fill"
                      style={{ width: `${Math.round(r.w * 100)}%`, background: COLORS.cobalt }}
                    />
                  </div>
                  <span className="nudge-prolog-gloss">{r.gloss}</span>
                </div>
                <div className="nudge-prolog-code">
                  <strong>{r.head}</strong> :- {r.body}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="jax-rq1-wrap">
          <div className="atari-toolbar">
            <div className="atari-toolbar-group">
              <span className="atari-toolbar-lbl">Training Stage:</span>
              <button
                type="button"
                className={`atari-hm-pill ${!trained ? 'is-active' : ''}`}
                onClick={() => setTrained(false)}
              >
                Before Training (Random Softmax)
              </button>
              <button
                type="button"
                className={`atari-hm-pill ${trained ? 'is-active' : ''}`}
                onClick={() => setTrained(true)}
              >
                After PPO Training (Specialized)
              </button>
            </div>
          </div>

          <svg
            viewBox="0 0 740 245"
            className="sci-svg-responsive"
            role="img"
            aria-label="Peak rule weights across 10 candidate clauses before and after NUDGE training"
          >
            {/* Useful vs Redundant background bands */}
            <rect x="46" y="14" width="335" height="176" rx="4" fill={COLORS.cobalt} fillOpacity="0.06" />
            <text x="213" y="29" textAnchor="middle" className="sci-annot-lbl" fill={COLORS.cobalt} style={{ fontWeight: 700 }}>
              Useful Action Rules (C₀ – C₄)
            </text>
            <rect x="387" y="14" width="335" height="176" rx="4" fill={COLORS.rose} fillOpacity="0.05" />
            <text x="554" y="29" textAnchor="middle" className="sci-annot-lbl" fill={COLORS.rose} style={{ fontWeight: 700 }}>
              Redundant / Harmful Candidates (C₅ – C₉)
            </text>

            {/* Horizontal Y grid */}
            {[0, 0.25, 0.5, 0.75, 1.0].map((v) => {
              const py = 190 - v * 150;
              return (
                <g key={v}>
                  <line x1="46" y1={py} x2="722" y2={py} className="sci-grid-line" />
                  <text x="38" y={py + 3.5} textAnchor="end" className="sci-tick-lbl">
                    {v.toFixed(2)}
                  </text>
                </g>
              );
            })}

            {RULE_WEIGHT_SPEC.map((r, i) => {
              const val = trained ? r.after : r.before;
              const cx = 80 + i * 67;
              const barH = val * 150;
              const barY = 190 - barH;
              const fill = r.useful ? COLORS.cobalt : COLORS.rose;
              return (
                <g key={r.id}>
                  <rect
                    x={cx - 17}
                    y={barY}
                    width="34"
                    height={Math.max(2, barH)}
                    rx="2.5"
                    fill={fill}
                    opacity={trained && !r.useful && val < 0.05 ? 0.35 : 0.88}
                    style={{ transition: 'all 0.25s ease' }}
                  />
                  <text
                    x={cx}
                    y={barY - 5}
                    textAnchor="middle"
                    className="sci-annot-lbl"
                    style={{ fontWeight: 700, fill }}
                  >
                    {val.toFixed(2)}
                  </text>
                  <text x={cx} y="207" textAnchor="middle" className="sci-tick-lbl" style={{ fontWeight: 700 }}>
                    {r.id}
                  </text>
                  <text x={cx} y="221" textAnchor="middle" className="sci-annot-lbl">
                    {r.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   JAXATARI REPRODUCTION — Q2: Zero-Shot Adaptation to JAXAtari Modifications
   ========================================================================== */

const JAX_Q2_OVERLAP = [
  {
    game: 'Pong',
    mod: 'lazy_enemy',
    kind: 'Shortcut',
    nudgeBase: 20.67,
    nudgeBaseStd: 0.47,
    nudgeMod: 21.0,
    nudgeModStd: 0.0,
    nudgePc: 0.016,
    nudgePcStd: 0.023,
    ocPc: -0.48,
    ocCi: [-0.58, -0.36],
    pxPc: -0.17,
    pxCi: [-0.22, -0.09],
    note: 'Freezing the opponent paddle exposes the enemy-tracking shortcut in 10M Neural OC (−48%, 95% CI [−0.58, −0.36]) and Pixel (−17%, [−0.22, −0.09]), whereas NUDGE’s ball-tracking clauses stay at a perfect 21.0 ± 0.0 (+2% ± 2%).',
  },
  {
    game: 'Breakout',
    mod: 'ball_color',
    kind: 'Visual',
    nudgeBase: 187.0,
    nudgeBaseStd: 50.91,
    nudgeMod: 259.0,
    nudgeModStd: 0.0,
    nudgePc: 0.39,
    nudgePcStd: 0.38,
    ocPc: 0.0,
    ocCi: [-0.29, 0.28],
    pxPc: -0.86,
    pxCi: [-0.9, -0.81],
    note: 'Changing only the ball sprite hue destroys 10M Pixel PPO (−86%, 95% CI [−0.90, −0.81]), whereas object-relational NUDGE suffers zero degradation (259 ± 0; propagated ±0.38 reflects base seed spread 187 ± 51).',
  },
  {
    game: 'Breakout',
    mod: 'big_paddle',
    kind: 'Simplification',
    nudgeBase: 187.0,
    nudgeBaseStd: 50.91,
    nudgeMod: 407.0,
    nudgeModStd: 0.0,
    nudgePc: 1.18,
    nudgePcStd: 0.59,
    ocPc: 1.12,
    ocCi: [0.13, 2.81],
    pxPc: 0.0,
    pxCi: [0.0, 0.0],
    note: 'Doubling paddle width is exploited cleanly by NUDGE (+118% ± 59%, 187 ± 51 → 407 ± 0) and 10M OC (+112%, 95% CI [+0.13, +2.81]), while 10M Pixel PPO fails to benefit (0%, [0.00, 0.00]).',
  },
  {
    game: 'Freeway',
    mod: 'black_cars',
    kind: 'Visual',
    nudgeBase: 32.0,
    nudgeBaseStd: 0.0,
    nudgeMod: 32.0,
    nudgeModStd: 0.0,
    nudgePc: 0.0,
    nudgePcStd: 0.0,
    ocPc: 0.0,
    ocCi: null,
    pxPc: -0.12,
    pxCi: null,
    note: 'Recoloring highway cars degrades Pixel PPO (−12%; per-mod bootstrap CI not tabulated in JAXAtari paper), while NUDGE stays completely invariant at 32.0 ± 0.0 (0.00 ± 0.00).',
  },
  {
    game: 'Freeway',
    mod: 'static_cars',
    kind: 'Simplification',
    nudgeBase: 32.0,
    nudgeBaseStd: 0.0,
    nudgeMod: 41.0,
    nudgeModStd: 0.0,
    nudgePc: 0.28,
    nudgePcStd: 0.0,
    ocPc: 0.66,
    ocCi: [0.64, 0.66],
    pxPc: 0.1,
    pxCi: [0.09, 0.12],
    note: 'Freezing traffic lets NUDGE surge zero-shot from 32.0 ± 0.0 to 41.0 ± 0.0 (+28% ± 0%, near the episode step ceiling), while Pixel PPO gains only +10% (95% CI [+0.09, +0.12]).',
  },
];

const JAX_Q2_MOD_NOTES = {
  'breakout-ball_color': 'Visual hue shift on ball — zero degradation.',
  'breakout-big_paddle': 'Wider paddle simplification — +118% zero-shot gain.',
  'freeway-black_cars': 'Visual car recolor — completely invariant (32.0).',
  'freeway-static_cars': 'Frozen traffic simplification — climbs to 41.0.',
  'frostbite-no_enemies': 'Enemies removed — +123% surge (2,643 → 5,884).',
  'frostbite-recolored_obstacles': 'Visual obstacle shift — invariant (+19%).',
  'kangaroo-no_falling_coconut': 'Falling hazards disabled — retains full 800.0.',
  'kangaroo-no_monkey': 'Monkeys removed (−200 punch pts) vs. neural −100% collapse.',
  'pong-lazy_enemy': 'Passive opponent — perfect 21.0 vs. OC −48%.',
  'pong-random_enemy': 'Randomized opponent — perfect 21.0 ± 0.0.',
  'seaquest-unlimited_oxygen': 'Oxygen constraint removed — +75% gain (445 → 779).',
};

export function NudgeJaxQ2AdaptationChart() {
  const [tab, setTab] = useState('compare');
  const [selIdx, setSelIdx] = useState(0);
  const [selModIdx, setSelModIdx] = useState(0);

  const activeCase = JAX_Q2_OVERLAP[selIdx] || JAX_Q2_OVERLAP[0];
  const activeMod = JAX15_ZERO_SHOT_MODS[selModIdx] || JAX15_ZERO_SHOT_MODS[0];

  const fmtPc = (v) => (v > 0 ? `+${v.toFixed(2)}` : v < 0 ? `−${Math.abs(v).toFixed(2)}` : '0.00');

  return (
    <ChartCard
      takeaway="Counterfactual JAXAtari modifications expose hidden shortcuts in neural policies while relational NUDGE policies stay robust zero-shot."
      title="Q2 · Zero-Shot Adaptation to JAXAtari Modifications"
      subtitle="Base-trained pure-JAX NUDGE policies (~1M frames) evaluated zero-shot across 11 JAXAtari visual and dynamics modifications — compared directly against published 10M-step JAXtari-OC & Pixel PPO."
      tabs={[
        { id: 'compare', label: 'NUDGE vs. 10M Neural Shift (PC)' },
        { id: 'all11', label: 'All 11 Zero-Shot Mods (Raw Score)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'compare' ? (
          <>
            <span className="sci-legend-pill">
              <span className="sci-legend-swatch" style={{ background: COLORS.cobalt }} />
              NUDGE (~1M, Differentiable FOL)
            </span>
            <span className="sci-legend-pill">
              <span className="sci-legend-swatch" style={{ background: COLORS.teal }} />
              10M JAXtari-OC
            </span>
            <span className="sci-legend-pill">
              <span className="sci-legend-swatch" style={{ background: COLORS.orange }} />
              10M JAXtari-Pixel
            </span>
          </>
        ) : (
          <>
            <span className="sci-legend-pill">
              <span className="sci-legend-swatch" style={{ background: COLORS.cobalt }} />
              Base JAXAtari Score
            </span>
            <span className="sci-legend-pill">
              <span className="sci-legend-swatch" style={{ background: COLORS.emerald }} />
              Zero-Shot Mod Score (No Retraining)
            </span>
          </>
        )
      }
      readout={
        tab === 'compare' ? (
          <>
            <strong>
              {activeCase.game} · {activeCase.mod} ({activeCase.kind}):
            </strong>{' '}
            NUDGE <strong>{fmtPc(activeCase.nudgePc)} ± {activeCase.nudgePcStd.toFixed(2)}</strong> ({fmtJaxMeanStd(activeCase.nudgeBase, activeCase.nudgeBaseStd)} → {fmtJaxMeanStd(activeCase.nudgeMod, activeCase.nudgeModStd)}) ·
            10M OC <strong>{fmtPc(activeCase.ocPc)}</strong>
            {activeCase.ocCi ? ` [${fmtPc(activeCase.ocCi[0])}, ${fmtPc(activeCase.ocCi[1])}]` : ''} · 10M Pixel{' '}
            <strong>{fmtPc(activeCase.pxPc)}</strong>
            {activeCase.pxCi ? ` [${fmtPc(activeCase.pxCi[0])}, ${fmtPc(activeCase.pxCi[1])}]` : ''} — {activeCase.note}
          </>
        ) : (
          <>
            <strong>
              {activeMod.gameName} · {activeMod.modKey}:
            </strong>{' '}
            Base <strong>{fmtJaxMeanStd(activeMod.base, activeMod.baseStd)}</strong> → Zero-Shot <strong>{fmtJaxMeanStd(activeMod.mean, activeMod.std)}</strong> —{' '}
            {JAX_Q2_MOD_NOTES[`${activeMod.gameId}-${activeMod.modKey}`] || 'Zero-shot evaluation without retraining.'}
          </>
        )
      }
    >
      {tab === 'compare' ? (
        <div className="nudge-q2-wrap">
          <svg
            viewBox="0 0 740 270"
            className="sci-svg-responsive"
            role="img"
            aria-label="Diverging bar chart comparing zero-shot performance change across JAXAtari modifications for NUDGE, 10M JAXtari-OC, and 10M JAXtari-Pixel"
          >
            <text x="732" y="13" textAnchor="end" className="sci-annot-lbl" style={{ fontWeight: 700 }}>
              NUDGE / OC / Pixel (PC)
            </text>

            {/* Scale: [-1.0 .. +1.6] mapped into x=[178 .. 582] */}
            {[-1.0, -0.5, 0, 0.5, 1.0, 1.5].map((v) => {
              const x = 178 + ((v + 1.0) / 2.6) * 404;
              return (
                <g key={v}>
                  <line
                    x1={x}
                    y1={20}
                    x2={x}
                    y2={242}
                    className="sci-grid-line"
                    stroke={v === 0 ? 'var(--text-subtle)' : undefined}
                    strokeWidth={v === 0 ? 1.5 : 1}
                  />
                  <text x={x} y={258} textAnchor="middle" className="sci-tick-lbl">
                    {v > 0 ? `+${v.toFixed(1)}` : v < 0 ? `−${Math.abs(v).toFixed(1)}` : '0.0'}
                  </text>
                </g>
              );
            })}

            {JAX_Q2_OVERLAP.map((row, idx) => {
              const y = 28 + idx * 42;
              const isSel = selIdx === idx;
              const x0 = 178 + (1.0 / 2.6) * 404;
              const xVal = (v) => 178 + ((Math.max(-1.0, Math.min(1.6, v)) + 1.0) / 2.6) * 404;
              const bars = [
                {
                  id: 'nudge',
                  val: row.nudgePc,
                  lo: row.nudgePcStd > 0 ? row.nudgePc - row.nudgePcStd : null,
                  hi: row.nudgePcStd > 0 ? row.nudgePc + row.nudgePcStd : null,
                  col: COLORS.cobalt,
                  dy: 0,
                },
                {
                  id: 'oc',
                  val: row.ocPc,
                  lo: row.ocCi ? row.ocCi[0] : null,
                  hi: row.ocCi ? row.ocCi[1] : null,
                  col: COLORS.teal,
                  dy: 10,
                },
                {
                  id: 'px',
                  val: row.pxPc,
                  lo: row.pxCi ? row.pxCi[0] : null,
                  hi: row.pxCi ? row.pxCi[1] : null,
                  col: COLORS.orange,
                  dy: 20,
                },
              ];
              return (
                <g
                  key={`${row.game}-${row.mod}`}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setSelIdx(idx)}
                  onClick={() => setSelIdx(idx)}
                >
                  {isSel && <rect x="4" y={y - 4} width="732" height="36" rx="3" fill="var(--accent-soft)" />}
                  <text
                    x="168"
                    y={y + 12}
                    textAnchor="end"
                    className="sci-tick-lbl"
                    style={{ fontWeight: isSel ? 700 : 500, fill: isSel ? 'var(--text)' : undefined }}
                  >
                    {row.game} · {row.mod}
                  </text>
                  <text x="168" y={y + 24} textAnchor="end" className="sci-annot-lbl" fill="var(--text-subtle)">
                    {row.kind}
                  </text>

                  {bars.map((b) => {
                    const xv = xVal(b.val);
                    const hasWhisk = b.lo != null && b.hi != null && b.hi > b.lo;
                    const xLo = hasWhisk ? xVal(b.lo) : null;
                    const xHi = hasWhisk ? xVal(b.hi) : null;
                    const cy = y + b.dy + 3.75;
                    const clippedHi = hasWhisk && b.hi > 1.6;
                    return (
                      <g key={b.id}>
                        <rect
                          x={Math.min(x0, xv)}
                          y={y + b.dy}
                          width={Math.max(3, Math.abs(xv - x0))}
                          height="7.5"
                          rx="1.5"
                          fill={b.col}
                          opacity={b.id === 'nudge' ? 0.92 : 0.78}
                        />
                        {hasWhisk && (
                          <g stroke="var(--text)" strokeWidth="1.2" opacity="0.82">
                            <line x1={xLo} y1={cy} x2={xHi} y2={cy} />
                            <line x1={xLo} y1={cy - 2.6} x2={xLo} y2={cy + 2.6} />
                            {!clippedHi ? (
                              <line x1={xHi} y1={cy - 2.6} x2={xHi} y2={cy + 2.6} />
                            ) : (
                              <path d={`M ${xHi - 3.5},${cy - 2.6} L ${xHi + 1.5},${cy} L ${xHi - 3.5},${cy + 2.6}`} fill="none" />
                            )}
                          </g>
                        )}
                      </g>
                    );
                  })}

                  <text x="732" y={y + 16} textAnchor="end" className="sci-annot-lbl">
                    <tspan fill={COLORS.cobalt} fontWeight="700">
                      {fmtPc(row.nudgePc)}
                    </tspan>
                    <tspan fill="var(--text-subtle)"> / {fmtPc(row.ocPc)} / {fmtPc(row.pxPc)}</tspan>
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <div className="nudge-q2-wrap">
          <div className="nudge-adapt-grid">
            {JAX15_ZERO_SHOT_MODS.map((m, idx) => {
              const hi = Math.max(1, m.base + (m.baseStd || 0), m.mean + (m.std || 0)) * 1.06;
              const pct = (v) => Math.max(0, Math.min(100, (Math.max(0, v) / hi) * 100));
              const pctBase = Math.max(3, pct(m.base));
              const pctMod = Math.max(3, pct(m.mean));
              const baseLo = pct(m.base - (m.baseStd || 0));
              const baseHi = pct(m.base + (m.baseStd || 0));
              const modLo = pct(m.mean - (m.std || 0));
              const modHi = pct(m.mean + (m.std || 0));
              const rel = m.base !== 0 ? ((m.mean - m.base) / Math.abs(m.base)) * 100 : 0;
              const relStr = Math.abs(rel) < 1 ? '0% shift' : `${rel > 0 ? '+' : '−'}${Math.round(Math.abs(rel))}%`;
              const isSel = selModIdx === idx;
              return (
                <div
                  key={`${m.gameId}-${m.modKey}`}
                  className={`nudge-adapt-card ${isSel ? 'is-selected' : ''}`}
                  onMouseEnter={() => setSelModIdx(idx)}
                  onClick={() => setSelModIdx(idx)}
                >
                  <div className="nudge-adapt-head">
                    <strong>
                      {m.gameName} · {m.modKey}
                    </strong>
                    <span className="nudge-adapt-shift" style={{ color: rel >= -1 ? COLORS.emerald : COLORS.amber, fontWeight: 700 }}>
                      {relStr}
                    </span>
                  </div>
                  <div className="nudge-adapt-bar-row">
                    <span className="nudge-adapt-lbl">Base</span>
                    <div className="atari-attr-track" style={{ position: 'relative', overflow: 'visible' }}>
                      <div className="atari-attr-fill" style={{ width: `${pctBase}%`, background: COLORS.cobalt, opacity: 0.88 }} />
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
                    <span className="nudge-adapt-num">{fmtJaxMeanStd(m.base, m.baseStd)}</span>
                  </div>
                  <div className="nudge-adapt-bar-row">
                    <span className="nudge-adapt-lbl">Zero-Shot</span>
                    <div className="atari-attr-track" style={{ position: 'relative', overflow: 'visible' }}>
                      <div className="atari-attr-fill" style={{ width: `${pctMod}%`, background: COLORS.emerald, opacity: 0.88 }} />
                      {m.std > 0 && modHi > modLo && (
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
                    <span className="nudge-adapt-num is-bold">{fmtJaxMeanStd(m.mean, m.std)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   JAXATARI REPRODUCTION — Q3: Live jax.grad Heatmaps & 16-Game Prolog Policies
   Exact jax.grad gradients extracted from real PPO-trained JAXAtari rollouts
   ========================================================================== */

const JAX_Q3_HEATMAPS = {
  asterix: {
    name: 'Asterix',
    atoms: [
      'enemy_left',
      'enemy_right',
      'safe_above',
      'safe_below',
      'bonus_above',
      'bonus_below',
      'bonus_right',
      'bonus_left',
    ],
    rows: [
      {
        act: 'RIGHT [bonus]',
        frame: 'f68',
        vals: [0, 0.72, 0, 0, 0, 0, 0.76, 0],
        rule: 'right_bonus(X) :- on_right(O2,O1), bonus(O2), same_row(O2,O1), no_enemy_right(O1).',
        gloss: 'Moves right solely because a bonus lies right on the same row (0.76) with no right-side enemy (0.72).',
      },
      {
        act: 'LEFT [bonus]',
        frame: 'f48',
        vals: [0.64, 0, 0, 0, 0, 0, 0, 0.68],
        rule: 'left_bonus(X) :- on_left(O2,O1), bonus(O2), same_row(O2,O1), no_enemy_left(O1).',
        gloss: 'Moves left solely because a bonus lies left on the same row (0.68) with a clear left lane (0.64).',
      },
      {
        act: 'UP [bonus]',
        frame: 'f65',
        vals: [0, 0.14, 0.35, 0, 0.41, 0, 0, 0],
        rule: 'up_bonus_left(X) :- on_left(O2,O1), bonus(O2), above_row(O2,O1), closeby(O2,O1), safe_above(O1).',
        gloss: 'Climbs a lane driven by an upper nearby bonus (0.41) and verified safe upper row (0.35).',
      },
      {
        act: 'UP [dodge]',
        frame: 'f01',
        vals: [0.38, 0, 0.36, 0, 0, 0, 0, 0],
        rule: 'up_dodge_left(X) :- on_left(O2,O1), enemy(O2), same_row(O2,O1), closeby(O2,O1), safe_above(O1).',
        gloss: 'Evades upward because an enemy approaches closely from the left (0.38) and the row above is safe (0.36).',
      },
      {
        act: 'DOWN [bonus]',
        frame: 'f04',
        vals: [0.02, 0.06, 0, 0.05, 0, 0.44, 0, 0],
        rule: 'down_bonus_right(X) :- on_right(O2,O1), bonus(O2), below_row(O2,O1), closeby(O2,O1), safe_below(O1).',
        gloss: 'Drops downward primarily due to the close bonus on the row below (0.44), ignoring irrelevant lanes.',
      },
    ],
  },
  freeway: {
    name: 'Freeway',
    atoms: ['above_left_car', 'above_right_car', 'same_row_left', 'same_row_right', 'base_up_goal'],
    rows: [
      {
        act: 'NOOP [wait car]',
        frame: 'f39',
        vals: [0.86, 0, 0, 0, 0],
        rule: 'noop_because_left(X) :- on_left(C,P), above_row(C,P), closeby(C,P), bottom5(C).',
        gloss: 'Halts cleanly because a bottom-5 car approaches from the left in the lane above (0.86) — zero gradient on all 4 other atoms.',
      },
      {
        act: 'UP [cross]',
        frame: 'f00',
        vals: [0, 0, 0, 0, 0.54],
        rule: 'up(X) :- true.',
        gloss: 'Advances forward when no lane-hazard clause fires, placing 100% of gradient mass on base_up_goal (0.54).',
      },
    ],
  },
};

export function NudgeJaxQ3ExplainabilityChart() {
  const [tab, setTab] = useState('grad');
  const [hmGame, setHmGame] = useState('asterix');
  const [selRowIdx, setSelRowIdx] = useState(0);
  const [hoveredCell, setHoveredCell] = useState(null);
  const [ruleGame, setRuleGame] = useState('frostbite');

  const hm = JAX_Q3_HEATMAPS[hmGame] || JAX_Q3_HEATMAPS.asterix;
  const safeRowIdx = Math.min(selRowIdx, hm.rows.length - 1);
  const activeRow = hm.rows[safeRowIdx];
  const activeCount = activeRow.vals.filter((v) => v >= 0.1).length;
  const maxHmVal = Math.max(0.45, ...hm.rows.flatMap((r) => r.vals));
  const rGameCfg = NUDGE_JAX15_DATA[ruleGame] || NUDGE_JAX15_DATA.frostbite;

  const colW = hmGame === 'asterix' ? 48 : 74;
  const startX = 114;
  const svgH = hmGame === 'asterix' ? 236 : 162;

  return (
    <ChartCard
      takeaway="Exact jax.grad attribution reveals which relational predicates fire on each frame, turning agent behavior into verifiable symbolic explanations."
      title="Q3 · Interpretability & Exact jax.grad Explainability on JAXAtari"
      subtitle="Exact action-to-atom input gradients ∂v_A / ∂v⁽⁰⁾ computed via jax.grad on trained JAXAtari rollouts, plus every PPO-learned weighted Prolog program across JAXAtari-15."
      tabs={[
        { id: 'grad', label: 'Exact jax.grad Heatmaps (Asterix & Freeway)' },
        { id: 'rules', label: 'Learned Prolog Programs (16 Games)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      readout={
        tab === 'grad' ? (
          hoveredCell ? (
            <>
              <strong>
                ∂v({hoveredCell.act}) / ∂({hoveredCell.atom}) = {hoveredCell.val.toFixed(2)}
              </strong>{' '}
              — {hoveredCell.val >= 0.2 ? 'Direct causal precondition in the firing Horn clause.' : 'Zero or negligible attribution on this state.'}
            </>
          ) : (
            <>
              <strong>
                Faithful Sparse Attribution ({hm.name} · {activeRow.act}, {activeRow.frame}):
              </strong>{' '}
              {activeRow.gloss} Only <strong>{activeCount}/{hm.atoms.length}</strong> input atoms carry non-trivial gradient mass.
            </>
          )
        ) : (
          <>
            <strong>
              Compact Global Policy ({rGameCfg.name} · {rGameCfg.nClauses} clauses):
            </strong>{' '}
            Achieves <strong>{fmtJaxMeanStd(rGameCfg.nudgeMean, rGameCfg.nudgeStd)}</strong> in {rGameCfg.secPerSeed}s/seed using explicit, auditable first-order Prolog rules — zero black-box hidden layers in the actor.
          </>
        )
      }
    >
      {tab === 'grad' ? (
        <div className="jax-rq1-wrap">
          <div className="jax-game-chip-row" style={{ margin: 0 }}>
            <button
              type="button"
              className={`jax-game-chip ${hmGame === 'asterix' ? 'is-active' : ''}`}
              onClick={() => {
                setHmGame('asterix');
                setSelRowIdx(0);
                setHoveredCell(null);
              }}
            >
              Asterix (5 Decisions × 8 Atoms)
            </button>
            <button
              type="button"
              className={`jax-game-chip ${hmGame === 'freeway' ? 'is-active' : ''}`}
              onClick={() => {
                setHmGame('freeway');
                setSelRowIdx(0);
                setHoveredCell(null);
              }}
            >
              Freeway (2 Decisions × 5 Atoms)
            </button>
          </div>

          <div className="nudge-q3-grad-grid" style={{ padding: 0 }}>
            <div className="nudge-panel-box">
              <div className="nudge-pane-kicker">
                <span>Live jax.grad Matrix · {hm.name} ∂v_A / ∂v⁽⁰⁾</span>
                <span className="nudge-tag">Click / Hover Row</span>
              </div>
              <svg
                viewBox={`0 0 510 ${svgH}`}
                className="sci-svg-responsive"
                role="img"
                aria-label={`Exact jax.grad action-to-atom attribution heatmap on JAXAtari ${hm.name}`}
              >
                {hm.rows.map((row, rIdx) => {
                  const y = 12 + rIdx * 28;
                  const isSel = rIdx === safeRowIdx;
                  return (
                    <g key={`${row.act}-${row.frame}`}>
                      <text
                        x={startX - 8}
                        y={y + 17}
                        textAnchor="end"
                        className="sci-tick-lbl"
                        style={{
                          cursor: 'pointer',
                          fontWeight: isSel ? 700 : 500,
                          fill: isSel ? 'var(--text)' : undefined,
                        }}
                        onClick={() => setSelRowIdx(rIdx)}
                      >
                        {row.act}
                      </text>
                      {row.vals.map((val, cIdx) => {
                        const x = startX + cIdx * colW;
                        const alpha = val === 0 ? 0.04 : Math.min(0.95, 0.16 + (val / maxHmVal) * 0.8);
                        return (
                          <g
                            key={cIdx}
                            style={{ cursor: 'pointer' }}
                            onMouseEnter={() => {
                              setSelRowIdx(rIdx);
                              setHoveredCell({ act: row.act, atom: hm.atoms[cIdx], val });
                            }}
                            onMouseLeave={() => setHoveredCell(null)}
                            onClick={() => setSelRowIdx(rIdx)}
                          >
                            <rect
                              x={x}
                              y={y}
                              width={colW - 4}
                              height="24"
                              rx="2.5"
                              fill={COLORS.cobalt}
                              fillOpacity={alpha}
                              stroke="var(--border)"
                              strokeWidth="0.7"
                            />
                            {val > 0 && (
                              <text
                                x={x + (colW - 4) / 2}
                                y={y + 15.5}
                                textAnchor="middle"
                                style={{
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '9.5px',
                                  fontWeight: 700,
                                  fill: val >= maxHmVal * 0.4 ? '#ffffff' : 'var(--text)',
                                }}
                              >
                                {val.toFixed(2).replace(/^0/, '')}
                              </text>
                            )}
                          </g>
                        );
                      })}
                      {isSel && (
                        <rect
                          x={startX - 2}
                          y={y - 1.5}
                          width={hm.atoms.length * colW}
                          height="27"
                          rx="3"
                          fill="none"
                          stroke={COLORS.amber}
                          strokeWidth="2.1"
                          pointerEvents="none"
                        />
                      )}
                    </g>
                  );
                })}

                {hm.atoms.map((atom, cIdx) => {
                  const cx = startX + cIdx * colW + (colW - 4) / 2;
                  const baseY = 12 + hm.rows.length * 28 + 12;
                  const isKey = activeRow.vals[cIdx] >= 0.2;
                  return (
                    <text
                      key={atom}
                      x={cx}
                      y={baseY}
                      textAnchor="end"
                      transform={`rotate(-32 ${cx} ${baseY})`}
                      className="sci-tick-lbl"
                      style={{
                        fontWeight: isKey ? 700 : 400,
                        fill: isKey ? 'var(--text)' : undefined,
                        fontSize: '9px',
                      }}
                    >
                      {atom}
                    </text>
                  );
                })}
              </svg>
            </div>

            <div className="nudge-panel-box">
              <div className="nudge-pane-kicker">
                <span>Causal Firing Rule ({activeRow.frame})</span>
                <span className="atari-pane-badge is-ok">
                  {activeCount}/{hm.atoms.length} Sparse
                </span>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  lineHeight: 1.45,
                  color: 'var(--text)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  borderRadius: '3px',
                  padding: '0.45rem 0.55rem',
                  marginBottom: '0.55rem',
                  wordBreak: 'break-word',
                }}
              >
                {activeRow.rule}
              </div>
              <div className="nudge-grad-list">
                {hm.atoms
                  .map((atom, i) => ({ atom, g: activeRow.vals[i] }))
                  .filter((x) => x.g > 0)
                  .sort((a, b) => b.g - a.g)
                  .map((item) => (
                    <div key={item.atom} className="nudge-ppo-grad-row" style={{ padding: '0.14rem 0' }}>
                      <div className="nudge-ppo-grad-top">
                        <span className="nudge-grad-atom" style={{ fontWeight: 700, color: 'var(--text)' }}>
                          {item.atom}
                        </span>
                        <span className="nudge-grad-val" style={{ color: COLORS.cobalt }}>
                          {item.g.toFixed(2)}
                        </span>
                      </div>
                      <div className="atari-attr-track">
                        <div
                          className="atari-attr-fill"
                          style={{
                            width: `${Math.min(100, Math.round((item.g / maxHmVal) * 100))}%`,
                            background: COLORS.cobalt,
                          }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="jax-rq1-wrap">
          <div className="jax-game-chip-row" style={{ margin: 0 }}>
            {FIG1_ALPHA_ORDER.map((gId) => {
              const info = NUDGE_JAX15_DATA[gId];
              return (
                <button
                  key={gId}
                  type="button"
                  className={`jax-game-chip ${ruleGame === gId ? 'is-active' : ''}`}
                  onClick={() => setRuleGame(gId)}
                >
                  {info.name}
                  {info.inNudgeOrig ? ' ★' : ''}
                </button>
              );
            })}
          </div>

          <div className="nudge-prolog-table">
            {rGameCfg.clauses.map((r) => (
              <div key={`${r.head}-${r.w}`} className="nudge-prolog-item">
                <div className="nudge-prolog-top">
                  <span className="nudge-rule-w">{r.w.toFixed(3)}</span>
                  <div className="nudge-prolog-bar">
                    <div
                      className="atari-attr-fill"
                      style={{ width: `${Math.min(100, Math.round(r.w * 100))}%`, background: COLORS.cobalt }}
                    />
                  </div>
                  <span className="nudge-prolog-gloss" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem' }}>
                    {r.head}
                  </span>
                </div>
                <div className="nudge-prolog-code">{r.text}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   COLLAPSED-BY-DEFAULT APPENDIX — Original NeurIPS 2023 Paper Results
   Contains untouched original GetOut, 3Fishes, Loot & OCAtari Figs. 1, 3–6 & Tables 1–3
   ========================================================================== */

export function NudgeOriginalAppendix() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#original-results') {
        setOpen(true);
      }
    };
    const onDocClick = (e) => {
      const anchor = e.target?.closest?.('a[href="#original-results"]');
      if (anchor) {
        setOpen(true);
      }
    };
    const rafId = requestAnimationFrame(checkHash);
    window.addEventListener('hashchange', checkHash);
    document.addEventListener('click', onDocClick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('hashchange', checkHash);
      document.removeEventListener('click', onDocClick);
    };
  }, []);

  return (
    <section id="original-results" className="nudge-appendix" aria-label="Original NeurIPS 2023 Paper Results Appendix">
      <button
        type="button"
        className="nudge-appendix-toggle"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <div>
          <div className="nudge-appendix-kicker">Appendix · NeurIPS 2023 Original Paper Results</div>
          <div className="nudge-appendix-title">
            Original Benchmarks: GetOut, 3Fishes, Loot &amp; OCAtari (Figs. 1, 3–6 &amp; Tables 1–2)
          </div>
          <div className="nudge-appendix-sub">
            Collapsed by default — click to inspect the exact original learning curves, zero-shot shifts, gradient heatmaps, and Prolog rules reported in Delfosse et al. (2023).
          </div>
        </div>
        <span className="nudge-appendix-pill">{open ? 'Hide Original Results ▴' : 'Show Original Results ▾'}</span>
      </button>

      {open && (
        <div className="nudge-appendix-body">
          <p className="nudge-appendix-intro">
            All figures and tables below preserve the exact data reported in the original NeurIPS 2023 paper (<em>arXiv:2306.01439</em>) across <strong>GetOut</strong>, <strong>3Fishes</strong>, <strong>Loot</strong>, and <strong>OCAtari</strong> (Asterix &amp; Freeway).
          </p>

          <div className="nudge-appendix-subhead">Original Figure 1 · GetOut Rules &amp; Input-Gradient Explanations</div>
          <NudgeFig1Interactive mode="original" />

          <div className="nudge-appendix-subhead">Original Q1 · Logic Learning Curves ±1σ (Fig. 3) &amp; Table 1</div>
          <NudgeRQ1PerformanceChart mode="original" />

          <div className="nudge-appendix-subhead">Original Q2 · Zero-Shot Shifts &amp; Loot-Hard (Table 2)</div>
          <NudgeRQ2AdaptationChart />

          <div className="nudge-appendix-subhead">Original Q3 · GetOut Gradients vs. Neural PPO, Prolog Rules &amp; Weight Pruning (Figs. 4–6)</div>
          <NudgeRQ3ExplainabilityChart />
        </div>
      )}
    </section>
  );
}
