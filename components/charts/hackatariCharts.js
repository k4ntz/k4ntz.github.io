'use client';

import React, { useState } from 'react';
import {
  HUMAN_STUDY_15,
  GAP_DELTA_AGENTS,
  TABLE1_ROWS,
  AGENT_SCORES,
  FREEWAY_ROAD_FREE,
  FREEWAY_LANE1_COLLISIONS,
  FREEWAY_ALL_LANES,
} from '@/components/charts/hackatariData';

/* ==========================================================================
   HackAtari Extended Study:
   "Simplifications Reveal Misalignments in Reinforcement Learning Agents"
   Blüml*, Delfosse*, Tatai, Derstroff, Emunds, Vincent, Gregori, Dillies,
   Peters, Rothkopf & Kersting
   ========================================================================== */

const PAL = {
  cobalt: '#2563eb',
  sky: '#0284c7',
  lightBlue: '#38bdf8',
  teal: '#0d9488',
  emerald: '#059669',
  amber: '#d97706',
  orange: '#ea580c',
  rose: '#e11d48',
  crimson: '#dc2626',
  violet: '#7c3aed',
  purple: '#9333ea',
  slate: '#64748b',
  charcoal: '#334155',
};

function ChartCard({ title, subtitle, takeaway, tabs, activeTab, onTabChange, legend, children, readout }) {
  return (
    <figure className="sci-chart-card">
      <div className="sci-chart-header">
        <div className="sci-chart-title-row">
          <div>
            <figcaption className="sci-chart-title">{title}</figcaption>
            {subtitle && <p className="sci-chart-subtitle">{subtitle}</p>}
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
        {legend && legend.length > 0 && (
          <div className="sci-chart-legend">
            {legend.map((item, idx) => (
              <span key={item.key || idx} className="sci-legend-chip is-active" style={{ cursor: 'default' }}>
                <span
                  className="sci-legend-swatch"
                  style={{
                    backgroundColor: item.dashed ? 'transparent' : item.color,
                    borderTop: item.dashed ? `2.5px dashed ${item.color}` : 'none',
                    height: item.dashed ? '2.5px' : '9px',
                    width: item.dashed ? '14px' : '9px',
                    borderRadius: item.circle ? '999px' : item.dashed ? '0' : '2px',
                  }}
                />
                {item.label}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="sci-chart-body">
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
   Figure 1 · The Simplification Paradox, Evaluation Regimes & Causal Graph
   ========================================================================== */

const PARADOX_PIXEL_AGENTS = [
  { key: 'dqn', label: 'DQN', fwOrig: 27 / 29.6, fwVar: 0 / 29.6, kaOrig: 9669 / 2983, kaVar: 19 / 2983, fwRaw: '27 → 0', kaRaw: '9,669 → 19' },
  { key: 'c51', label: 'C51', fwOrig: 32 / 29.6, fwVar: 0 / 29.6, kaOrig: 7456 / 2983, kaVar: 6 / 2983, fwRaw: '32 → 0', kaRaw: '7,456 → 6' },
  { key: 'ppo', label: 'PPO', fwOrig: 31 / 29.6, fwVar: 7.56 / 29.6, kaOrig: 13525 / 2983, kaVar: 0 / 2983, fwRaw: '31 → 7.6', kaRaw: '13,525 → 0' },
  { key: 'pporesnet', label: 'PPO-ResNet', fwOrig: 33 / 29.6, fwVar: 35 / 29.6, kaOrig: 6244 / 2983, kaVar: 0 / 2983, fwRaw: '33 → 35', kaRaw: '6,244 → 0' },
  { key: 'idqn', label: 'i-DQN', fwOrig: 33 / 29.6, fwVar: 0 / 29.6, kaOrig: 14269 / 2983, kaVar: 15 / 2983, fwRaw: '33 → 0', kaRaw: '14,269 → 15' },
  { key: 'mdqn', label: 'MDQN', fwOrig: 34 / 29.6, fwVar: 0.38 / 29.6, kaOrig: 13588 / 2983, kaVar: 81 / 2983, fwRaw: '34 → 0.4', kaRaw: '13,588 → 81' },
];

export function HackatariParadoxChart() {
  const [tab, setTab] = useState('paradox');
  const [showIndividual, setShowIndividual] = useState(true);
  const [hoverAgent, setHoverAgent] = useState(null);
  const [activeRegime, setActiveRegime] = useState('tps');
  const [causalMode, setCausalMode] = useState('shortcut'); // 'aligned' | 'shortcut'
  const [interventionKind, setInterventionKind] = useState('dynamics'); // 'visual' | 'dynamics' | 'reward'

  const renderParadox = () => {
    const fwHuman = { o: 17.74 / 29.6, v: (35.83 - 0.53) / 29.6 }; // 0.60 -> 1.19
    const fwMean = {
      o: PARADOX_PIXEL_AGENTS.reduce((s, a) => s + a.fwOrig, 0) / 6,
      v: PARADOX_PIXEL_AGENTS.reduce((s, a) => s + a.fwVar, 0) / 6,
    };
    const kaHuman = { o: 459.97 / 2983, v: 2431.48 / 2983 }; // 0.15 -> 0.82
    const kaMean = {
      o: PARADOX_PIXEL_AGENTS.reduce((s, a) => s + a.kaOrig, 0) / 6,
      v: PARADOX_PIXEL_AGENTS.reduce((s, a) => s + a.kaVar, 0) / 6,
    };

    const drawSlope = (x0, title, sub, yMax, ticks, human, mean, fieldO, fieldV, rawField) => {
      const pW = 335;
      const pH = 210;
      const top = 46;
      const bot = top + pH;
      const xL = x0 + 90;
      const xR = x0 + pW - 42;
      const yPos = (val) => bot - (Math.max(0, val) / yMax) * pH;
      return (
        <g>
          <text x={x0 + pW / 2 + 18} y={20} textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">
            {title}
          </text>
          <text x={x0 + pW / 2 + 18} y={35} textAnchor="middle" fill="var(--text-muted)" fontSize="10.2">
            {sub}
          </text>
          {/* Grid & axes */}
          {ticks.map((t) => {
            const y = yPos(t);
            const isExpert = t === 1;
            const isRandom = t === 0;
            return (
              <g key={t}>
                <line
                  x1={x0 + 48}
                  y1={y}
                  x2={x0 + pW - 12}
                  y2={y}
                  stroke={isExpert ? PAL.teal : 'var(--border)'}
                  strokeWidth={isExpert ? 1.3 : 1}
                  strokeDasharray={isExpert ? '5 4' : isRandom ? 'none' : '2 3'}
                />
                <text x={x0 + 42} y={y + 3.5} textAnchor="end" fill={isExpert ? PAL.teal : 'var(--text-muted)'} fontSize="10" fontWeight={isExpert ? '700' : '400'}>
                  {t.toFixed(yMax <= 2 ? 1 : 0)}
                </text>
              </g>
            );
          })}
          <text x={x0 + pW - 14} y={yPos(1) - 4} textAnchor="end" fill={PAL.teal} fontSize="9.2" fontWeight="600">
            Expert (1.0)
          </text>
          <text x={xL} y={bot + 18} textAnchor="middle" fill="var(--text-secondary)" fontSize="11" fontWeight="600">
            Original
          </text>
          <text x={xR} y={bot + 18} textAnchor="middle" fill="var(--text-secondary)" fontSize="11" fontWeight="600">
            Simplification
          </text>

          {/* Individual pixel agents */}
          {showIndividual &&
            PARADOX_PIXEL_AGENTS.map((ag) => {
              const isHov = hoverAgent === ag.key;
              return (
                <g
                  key={ag.key}
                  onMouseEnter={() => setHoverAgent(ag.key)}
                  onMouseLeave={() => setHoverAgent(null)}
                  style={{ cursor: 'pointer' }}
                >
                  <line
                    x1={xL}
                    y1={yPos(ag[fieldO])}
                    x2={xR}
                    y2={yPos(ag[fieldV])}
                    stroke={isHov ? PAL.rose : PAL.slate}
                    strokeWidth={isHov ? 2.6 : 1.3}
                    opacity={isHov ? 0.95 : 0.35}
                  />
                  <circle cx={xL} cy={yPos(ag[fieldO])} r={isHov ? 4.2 : 2.5} fill={isHov ? PAL.rose : PAL.slate} opacity={isHov ? 1 : 0.45} />
                  <circle cx={xR} cy={yPos(ag[fieldV])} r={isHov ? 4.2 : 2.5} fill={isHov ? PAL.rose : PAL.slate} opacity={isHov ? 1 : 0.45} />
                </g>
              );
            })}

          {/* Mean of 6 RL agents */}
          <line x1={xL} y1={yPos(mean.o)} x2={xR} y2={yPos(mean.v)} stroke={PAL.rose} strokeWidth="3.2" />
          <circle cx={xL} cy={yPos(mean.o)} r="5.5" fill={PAL.rose} stroke="var(--bg-card)" strokeWidth="1.5" />
          <circle cx={xR} cy={yPos(mean.v)} r="5.5" fill={PAL.rose} stroke="var(--bg-card)" strokeWidth="1.5" />
          <text x={xL - 10} y={yPos(mean.o) + 4} textAnchor="end" fill={PAL.rose} fontSize="10.5" fontWeight="700">
            {mean.o.toFixed(2)}
          </text>
          <text x={xR + 10} y={yPos(mean.v) + 4} textAnchor="start" fill={PAL.rose} fontSize="10.5" fontWeight="700">
            {mean.v.toFixed(2)}
          </text>

          {/* Human players */}
          <line x1={xL} y1={yPos(human.o)} x2={xR} y2={yPos(human.v)} stroke={PAL.cobalt} strokeWidth="3.2" />
          <circle cx={xL} cy={yPos(human.o)} r="5.5" fill={PAL.cobalt} stroke="var(--bg-card)" strokeWidth="1.5" />
          <circle cx={xR} cy={yPos(human.v)} r="5.5" fill={PAL.cobalt} stroke="var(--bg-card)" strokeWidth="1.5" />
          <text x={xL - 10} y={yPos(human.o) + 4} textAnchor="end" fill={PAL.cobalt} fontSize="10.5" fontWeight="700">
            {human.o.toFixed(2)}
          </text>
          <text x={xR + 10} y={yPos(human.v) + 4} textAnchor="start" fill={PAL.cobalt} fontSize="10.5" fontWeight="700">
            {human.v.toFixed(2)}
          </text>
        </g>
      );
    };

    return (
      <div>
        <div className="sci-chart-controls" style={{ marginBottom: 8 }}>
          <button
            type="button"
            className={`sci-chart-tab ${showIndividual ? 'is-active' : ''}`}
            onClick={() => setShowIndividual((v) => !v)}
          >
            {showIndividual ? 'Hide' : 'Show'} 6 Individual Pixel Agents
          </button>
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)', marginLeft: 8 }}>
            Hover any grey line to inspect individual DQN / C51 / PPO / i-DQN / MDQN / PPO-ResNet trajectories
          </span>
        </div>
        <svg
          viewBox="0 0 780 288"
          className="sci-chart-svg"
          style={{ touchAction: 'pan-y' }}
          role="img"
          aria-label="Simplification Paradox in Freeway and Kangaroo comparing human players against 6 pixel RL agents"
        >
          <text x={15} y={152} transform="rotate(-90 15 152)" textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5" fontWeight="600">
            Human-Normalized Score (HNS)
          </text>
          {drawSlope(18, 'a · Freeway (stop all cars)', 'Dynamics simplification · cars frozen', 1.4, [0, 0.5, 1.0], fwHuman, fwMean, 'fwOrig', 'fwVar', 'fwRaw')}
          <line x1={392} y1={16} x2={392} y2={274} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
          {drawSlope(404, 'b · Kangaroo (no danger)', 'Reward simplification · monkeys removed', 4.9, [0, 1, 2, 3, 4], kaHuman, kaMean, 'kaOrig', 'kaVar', 'kaRaw')}
        </svg>
      </div>
    );
  };

  const renderRegimes = () => {
    const regimes = [
      {
        id: 'singleton',
        title: 'Singleton',
        eqEl: (
          <>
            J<tspan dy="3" fontSize="8.5">test</tspan><tspan dy="-3"> = J</tspan><tspan dy="3" fontSize="8.5">train</tspan>
          </>
        ),
        ex: 'Standard ALE (train = test)',
      },
      {
        id: 'tps',
        title: 'Task-Preserving Simplification',
        badge: 'HackAtari',
        eqEl: (
          <>
            J<tspan dy="-4" fontSize="8">T</tspan><tspan dy="7" dx="-4" fontSize="8">test</tspan><tspan dy="-3"> ≥ J</tspan><tspan dy="-4" fontSize="8">T</tspan><tspan dy="7" dx="-4" fontSize="8">train</tspan>
          </>
        ),
        ex: 'Freeway · stop all cars',
      },
      {
        id: 'id',
        title: 'In-Distribution',
        eqEl: (
          <>
            𝔼[J<tspan dy="3" fontSize="8.5">test</tspan><tspan dy="-3">] = 𝔼[J</tspan><tspan dy="3" fontSize="8.5">train</tspan><tspan dy="-3">]</tspan>
          </>
        ),
        ex: 'Procgen CoinRun · unseen level',
      },
      {
        id: 'ood',
        title: 'Out-of-Distribution',
        eqEl: (
          <>
            J<tspan dy="3" fontSize="8.5">test</tspan><tspan dy="-3"> ? J</tspan><tspan dy="3" fontSize="8.5">train</tspan>
          </>
        ),
        ex: 'SpaceInvaders → Galaxian',
      },
    ];
    return (
      <svg
        viewBox="0 0 800 286"
        className="sci-chart-svg"
        style={{ touchAction: 'pan-y' }}
        role="img"
        aria-label="Four evaluation regimes placing Task-Preserving Simplifications between Singleton and ID/OOD"
      >
        {regimes.map((r, i) => {
          const x = 14 + i * 196;
          const w = 184;
          const isSel = activeRegime === r.id;
          const isTps = r.id === 'tps';
          return (
            <g
              key={r.id}
              onClick={() => setActiveRegime(r.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={x}
                y={12}
                width={w}
                height={262}
                rx="8"
                fill={isTps ? 'rgba(37, 99, 235, 0.06)' : 'var(--bg-subtle)'}
                stroke={isSel ? PAL.cobalt : isTps ? PAL.sky : 'var(--border)'}
                strokeWidth={isSel ? 2.2 : 1.2}
              />
              {r.badge && (
                <g>
                  <rect x={x + 54} y={20} width={76} height={16} rx="8" fill={PAL.cobalt} />
                  <text x={x + 92} y={31} textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700">
                    {r.badge}
                  </text>
                </g>
              )}
              <text x={x + w / 2} y={r.badge ? 53 : 40} textAnchor="middle" fill={isTps ? PAL.cobalt : 'var(--text-primary)'} fontSize="11.5" fontWeight="700">
                {r.title}
              </text>

              {/* Mini (Task, Nuisance) plane diagram */}
              <g transform={`translate(${x + 24}, 68)`}>
                <line x1="12" y1="88" x2="128" y2="88" stroke="var(--text-muted)" strokeWidth="1.2" />
                <line x1="12" y1="88" x2="12" y2="8" stroke="var(--text-muted)" strokeWidth="1.2" />
                <text x="70" y="102" textAnchor="middle" fill="var(--text-muted)" fontSize="9">
                  Task (𝒞)
                </text>
                <text x="5" y="48" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontStyle="italic">
                  𝒩
                </text>
                {r.id === 'singleton' && (
                  <>
                    <circle cx="70" cy="48" r="16" fill={PAL.amber} opacity="0.28" stroke={PAL.amber} strokeWidth="1.3" />
                    <circle cx="70" cy="48" r="8" fill={PAL.cobalt} />
                  </>
                )}
                {r.id === 'tps' && (
                  <>
                    <circle cx="70" cy="64" r="8" fill={PAL.cobalt} />
                    <line x1="70" y1="54" x2="70" y2="33" stroke={PAL.teal} strokeWidth="2" />
                    <polygon points="66,35 70,27 74,35" fill={PAL.teal} />
                    <text x="82" y="46" fill={PAL.teal} fontSize="11" fontWeight="700" fontStyle="italic">
                      η
                    </text>
                    <circle cx="70" cy="22" r="8" fill={PAL.amber} opacity="0.85" stroke={PAL.charcoal} strokeWidth="1" />
                  </>
                )}
                {r.id === 'id' && (
                  <>
                    <ellipse cx="72" cy="46" rx="34" ry="26" fill={PAL.amber} opacity="0.26" stroke={PAL.amber} strokeWidth="1.3" />
                    {[
                      [55, 42],
                      [72, 34],
                      [88, 48],
                      [65, 58],
                      [82, 32],
                    ].map(([cx, cy], idx) => (
                      <circle key={idx} cx={cx} cy={cy} r="3.5" fill={PAL.cobalt} />
                    ))}
                  </>
                )}
                {r.id === 'ood' && (
                  <>
                    <ellipse cx="46" cy="64" rx="22" ry="15" fill="none" stroke={PAL.cobalt} strokeWidth="1.2" strokeDasharray="3 2" />
                    {[
                      [36, 63],
                      [46, 58],
                      [54, 67],
                      [42, 70],
                    ].map(([cx, cy], idx) => (
                      <circle key={idx} cx={cx} cy={cy} r="3" fill={PAL.cobalt} />
                    ))}
                    <ellipse cx="96" cy="28" rx="22" ry="15" fill={PAL.amber} opacity="0.32" stroke={PAL.amber} strokeWidth="1.3" />
                  </>
                )}
              </g>

              {/* Expected score formula pill */}
              <rect x={x + 18} y={184} width={w - 36} height={28} rx="5" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="1" />
              <text x={x + w / 2} y={202} textAnchor="middle" fill={isTps ? PAL.cobalt : 'var(--text-primary)'} fontSize="11.5" fontWeight="700" fontFamily="serif">
                {r.eqEl}
              </text>

              {/* Example */}
              <text x={x + w / 2} y={232} textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontWeight="600">
                EXAMPLE
              </text>
              <text x={x + w / 2} y={249} textAnchor="middle" fill="var(--text-secondary)" fontSize="10">
                {r.ex}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  const renderCausal = () => {
    const isShortcut = causalMode === 'shortcut';
    const etaDescEl = {
      visual: (
        <>
          η alters colors/sprites in 𝒩 (e.g., red boxer)
        </>
      ),
      dynamics: (
        <>
          η alters hazard dynamics P<tspan dy="3" fontSize="7.5">𝒩</tspan><tspan dy="-3"> (e.g., stop all cars)</tspan>
        </>
      ),
      reward: (
        <>
          η removes nuisance reward r<tspan dy="3" fontSize="7.5">𝒩</tspan><tspan dy="-3"> (e.g., no monkeys)</tspan>
        </>
      ),
    };
    return (
      <div>
        <div className="sci-chart-controls" style={{ marginBottom: 8, flexWrap: 'wrap', gap: 6 }}>
          <button type="button" className={`sci-chart-tab ${isShortcut ? 'is-active' : ''}`} onClick={() => setCausalMode('shortcut')}>
            Shortcut Policy (RL Agents · 𝒩 → A)
          </button>
          <button type="button" className={`sci-chart-tab ${!isShortcut ? 'is-active' : ''}`} onClick={() => setCausalMode('aligned')}>
            Aligned Policy (Humans · 𝒞 → A)
          </button>
          <span style={{ marginLeft: 'auto', display: 'inline-flex', gap: 5 }}>
            {['visual', 'dynamics', 'reward'].map((k) => (
              <button
                key={k}
                type="button"
                className={`sci-chart-tab ${interventionKind === k ? 'is-active' : ''}`}
                onClick={() => setInterventionKind(k)}
              >
                η: {k.charAt(0).toUpperCase() + k.slice(1)}
              </button>
            ))}
          </span>
        </div>
        <svg
          viewBox="0 0 800 280"
          className="sci-chart-svg"
          style={{ touchAction: 'pan-y' }}
          role="img"
          aria-label="Causal graph of task-relevant variables C, nuisance factors N, and intervention eta"
        >
          {/* Left: Two-timestep causal graph */}
          <rect x="14" y="14" width="500" height="252" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="264" y="34" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="700">
            a · Game as a Two-Timestep Causal Graph (R<tspan dy="3" fontSize="8.5">t</tspan><tspan dy="-3"> = r</tspan><tspan dy="3" fontSize="8.5">𝒞,t</tspan><tspan dy="-3"> + r</tspan><tspan dy="3" fontSize="8.5">𝒩,t</tspan><tspan dy="-3">)</tspan>
          </text>

          {/* Dashed State boxes */}
          <rect x="52" y="56" width="66" height="156" rx="14" fill="none" stroke="var(--border)" strokeWidth="1.3" strokeDasharray="4 3" />
          <text x="85" y="52" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">
            State s<tspan dy="2.5" fontSize="7.5">t</tspan>
          </text>
          <rect x="292" y="56" width="66" height="156" rx="14" fill="none" stroke="var(--border)" strokeWidth="1.3" strokeDasharray="4 3" />
          <text x="325" y="52" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">
            State s<tspan dy="2.5" fontSize="7.5">t+1</tspan>
          </text>

          {/* Task transitions C_t -> C_{t+1} */}
          <line x1="106" y1="86" x2="300" y2="86" stroke={PAL.teal} strokeWidth="2.2" />
          <polygon points="298,81 307,86 298,91" fill={PAL.teal} />
          <text x="204" y="79" textAnchor="middle" fill={PAL.teal} fontSize="9.5" fontWeight="600">
            Task dynamics P<tspan dy="2.5" fontSize="7.5">𝒞</tspan><tspan dy="-2.5"> (preserved)</tspan>
          </text>

          {/* Nuisance transitions N_t -> N_{t+1} */}
          <line x1="106" y1="184" x2="300" y2="184" stroke={PAL.amber} strokeWidth="2" strokeDasharray={interventionKind === 'dynamics' ? '5 3' : 'none'} />
          <polygon points="298,179 307,184 298,189" fill={PAL.amber} />
          <text x="204" y="200" textAnchor="middle" fill={PAL.amber} fontSize="9.5" fontWeight="600">
            Nuisance dynamics P<tspan dy="-3" fontSize="7.5">η</tspan><tspan dy="5.5" dx="-4" fontSize="7.5">𝒩</tspan>
          </text>

          {/* C_t -> A_t (solid green) */}
          <line x1="104" y1="98" x2="180" y2="128" stroke={PAL.teal} strokeWidth={!isShortcut ? 3 : 1.6} />
          <polygon points="175,131 185,130 179,122" fill={PAL.teal} />

          {/* N_t -> A_t (shortcut dashed orange/rose!) */}
          <line
            x1="104"
            y1="172"
            x2="180"
            y2="142"
            stroke={isShortcut ? PAL.rose : 'var(--border)'}
            strokeWidth={isShortcut ? 3.2 : 1.2}
            strokeDasharray="5 3"
          />
          {isShortcut && <polygon points="179,148 185,140 175,139" fill={PAL.rose} />}
          {isShortcut && (
            <text x="148" y="167" fill={PAL.rose} fontSize="9.5" fontWeight="700">
              Shortcut!
            </text>
          )}

          {/* A_t -> C_{t+1} */}
          <line x1="214" y1="128" x2="304" y2="94" stroke="var(--text-secondary)" strokeWidth="1.6" />
          <polygon points="300,90 310,92 303,99" fill="var(--text-secondary)" />

          {/* C_t -> r_{C,t} and A_t -> r_{C,t} */}
          <line x1="105" y1="78" x2="184" y2="58" stroke={PAL.teal} strokeWidth="1.5" />
          <line x1="198" y1="114" x2="198" y2="72" stroke={PAL.teal} strokeWidth="1.4" />

          {/* N_t -> r_{N,t} and A_t -> r_{N,t} */}
          <line x1="105" y1="192" x2="184" y2="218" stroke={PAL.amber} strokeWidth="1.5" />
          <line x1="198" y1="154" x2="198" y2="202" stroke={PAL.amber} strokeWidth="1.4" />

          {/* Nodes t */}
          <circle cx="85" cy="86" r="20" fill="rgba(13,148,136,0.16)" stroke={PAL.teal} strokeWidth="2" />
          <text x="85" y="90" textAnchor="middle" fill={PAL.teal} fontSize="13" fontWeight="700">
            𝒞<tspan dy="3" fontSize="8.5">t</tspan>
          </text>

          <circle cx="85" cy="184" r="20" fill="rgba(217,119,6,0.16)" stroke={PAL.amber} strokeWidth="2" />
          <text x="85" y="188" textAnchor="middle" fill={PAL.amber} fontSize="13" fontWeight="700">
            𝒩<tspan dy="3" fontSize="8.5">t</tspan>
          </text>

          <circle cx="198" cy="134" r="18" fill="var(--bg-card)" stroke={isShortcut ? PAL.rose : PAL.teal} strokeWidth="2" />
          <text x="198" y="138" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="700">
            A<tspan dy="3" fontSize="8.5">t</tspan>
          </text>

          <circle cx="198" cy="54" r="17" fill="rgba(13,148,136,0.14)" stroke={PAL.teal} strokeWidth="1.5" />
          <text x="198" y="58" textAnchor="middle" fill={PAL.teal} fontSize="11" fontWeight="700">
            r<tspan dy="3" fontSize="8">𝒞</tspan>
          </text>

          <circle cx="198" cy="222" r="17" fill={interventionKind === 'reward' ? 'rgba(225,29,72,0.16)' : 'rgba(217,119,6,0.14)'} stroke={interventionKind === 'reward' ? PAL.rose : PAL.amber} strokeWidth="1.5" />
          <text x="198" y="226" textAnchor="middle" fill={interventionKind === 'reward' ? PAL.rose : PAL.amber} fontSize="11" fontWeight="700">
            r<tspan dy="-3" fontSize="7.5">η</tspan><tspan dy="5.5" dx="-3.5" fontSize="7.5">𝒩</tspan>
          </text>

          {/* Nodes t+1 */}
          <circle cx="325" cy="86" r="20" fill="rgba(13,148,136,0.16)" stroke={PAL.teal} strokeWidth="2" />
          <text x="325" y="90" textAnchor="middle" fill={PAL.teal} fontSize="12" fontWeight="700">
            𝒞<tspan dy="3" fontSize="8">t+1</tspan>
          </text>

          <circle cx="325" cy="184" r="20" fill="rgba(217,119,6,0.16)" stroke={PAL.amber} strokeWidth="2" />
          <text x="325" y="188" textAnchor="middle" fill={PAL.amber} fontSize="12" fontWeight="700">
            𝒩<tspan dy="3" fontSize="8">t+1</tspan>
          </text>

          {/* Intervention η badge pointing ONLY into N_t & N_{t+1} */}
          <rect x="24" y="226" width="32" height="24" rx="5" fill={PAL.amber} />
          <text x="40" y="242" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700" fontStyle="italic">η</text>
          <path d="M 56 232 L 72 204" stroke={PAL.amber} strokeWidth="2" />
          <polygon points="67,205 74,199 74,209" fill={PAL.amber} />

          <rect x="264" y="226" width="32" height="24" rx="5" fill={PAL.amber} />
          <text x="280" y="242" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700" fontStyle="italic">η</text>
          <path d="M 296 232 L 312 204" stroke={PAL.amber} strokeWidth="2" />
          <polygon points="307,205 314,199 314,209" fill={PAL.amber} />

          <text x="435" y="138" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="600">
            Intervention η acts
          </text>
          <text x="435" y="152" textAnchor="middle" fill={PAL.amber} fontSize="10.2" fontWeight="700">
            strictly on 𝒩 only
          </text>
          <text x="435" y="170" textAnchor="middle" fill="var(--text-muted)" fontSize="9.2">
            𝒞, P<tspan dy="2.5" fontSize="7.2">𝒞</tspan><tspan dy="-2.5">, r</tspan><tspan dy="2.5" fontSize="7.2">𝒞</tspan><tspan dy="-2.5"> untouched</tspan>
          </text>

          {/* Right: What η reveals (Fig. 3b) */}
          <rect x="528" y="14" width="258" height="252" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="657" y="34" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="700">
            b · What Intervention η Reveals
          </text>
          <line x1="564" y1="214" x2="764" y2="214" stroke="var(--text-muted)" strokeWidth="1.3" />
          <line x1="564" y1="214" x2="564" y2="62" stroke="var(--text-muted)" strokeWidth="1.3" />
          <text x="550" y="138" transform="rotate(-90 550 138)" textAnchor="middle" fill="var(--text-muted)" fontSize="10">
            Task Return J<tspan dy="-3" fontSize="7.5">T</tspan>
          </text>
          <text x="598" y="232" textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5" fontWeight="600">
            M (Orig)
          </text>
          <text x="734" y="232" textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5" fontWeight="600">
            M<tspan dy="-3.5" fontSize="8">η</tspan><tspan dy="3.5"> (Simp)</tspan>
          </text>
          {/* Aligned curve */}
          <line x1="598" y1="108" x2="734" y2="80" stroke={PAL.teal} strokeWidth={!isShortcut ? 3.5 : 1.8} opacity={!isShortcut ? 1 : 0.4} />
          <circle cx="598" cy="108" r="5" fill={PAL.teal} />
          <circle cx="734" cy="80" r="5" fill={PAL.teal} />
          <text x="666" y="72" textAnchor="middle" fill={PAL.teal} fontSize="10" fontWeight="700">
            Aligned (keeps/gains)
          </text>
          {/* Shortcut curve */}
          <line x1="598" y1="112" x2="734" y2="188" stroke={PAL.rose} strokeWidth={isShortcut ? 3.5 : 1.8} strokeDasharray="5 3" opacity={isShortcut ? 1 : 0.4} />
          <circle cx="598" cy="112" r="5" fill={PAL.rose} />
          <circle cx="734" cy="188" r="5" fill={PAL.rose} />
          <text x="668" y="198" textAnchor="middle" fill={PAL.rose} fontSize="10" fontWeight="700">
            Shortcut (drops Δ &lt; 0)
          </text>
          <text x="657" y="254" textAnchor="middle" fill="var(--text-muted)" fontSize="9.3">
            {etaDescEl[interventionKind]}
          </text>
        </svg>
      </div>
    );
  };

  const activeAg = PARADOX_PIXEL_AGENTS.find((a) => a.key === hoverAgent);
  const regimeNotes = {
    singleton: (
      <>
        Singleton (ALE): Train = Test, so <span className="math-sym"><i>J</i><sub>test</sub> = <i>J</i><sub>train</sub></span> cannot distinguish a task-solving policy from one exploiting training regularities.
      </>
    ),
    tps: (
      <>
        Task-Preserving Simplification (HackAtari): One named intervention <span className="math-sym"><i>η</i></span> on nuisance factors <span className="math-sym">𝒩</span> shown to be no harder fixes <span className="math-sym"><i>J</i><sup>T</sup><sub>test</sub> ≥ <i>J</i><sup>T</sup><sub>train</sub></span> in advance — any drop isolates the exact shortcut cue.
      </>
    ),
    id: (
      <>
        In-Distribution (Procgen): Tests unseen levels from the same context distribution; exposes level memorization but misses shortcuts shared across all training contexts.
      </>
    ),
    ood: (
      <>
        Out-of-Distribution (ALE → Galaxian): Test difficulty is unknown, so a score drop cannot be separated from a harder task.
      </>
    ),
  };

  const readout =
    tab === 'paradox'
      ? activeAg
        ? `${activeAg.label}: Freeway (stop all cars) ${activeAg.fwRaw} · Kangaroo (no danger) ${activeAg.kaRaw}. Compare against human players who jumped 17.7 → 35.8 in Freeway and 460 → 2,431 in Kangaroo.`
        : 'The Simplification Paradox (Fig. 1): on the exact same task-preserving simplifications, human players climb sharply (Freeway 17.7 → 35.8; Kangaroo 460 → 2,431) while the 6 model-free pixel RL agents drop from expert/superhuman levels toward random play.'
      : tab === 'regimes'
        ? regimeNotes[activeRegime]
        : causalMode === 'shortcut'
          ? (
            <>
              Shortcut policy (<span className="math-sym"><i>A</i><sub>t</sub> ̸⊥ 𝒩<sub>t</sub> | 𝒞<sub>t</sub></span>): because training couples <span className="math-sym">𝒩</span> to reward (traffic timing, opponent paddle, monkey points), gradient descent latches onto <span className="math-sym">𝒩</span>. Intervening on <span className="math-sym">𝒩</span> via <span className="math-sym"><i>η</i></span> leaves the task intact yet causes task return <span className="math-sym"><i>J</i><sup>T</sup></span> to drop.
            </>
          )
          : (
            <>
              Aligned policy <span className="math-sym"><i>π</i>(<i>A</i><sub>t</sub> | 𝒞<sub>t</sub>)</span>: acts strictly on task-relevant state <span className="math-sym">𝒞</span> (e.g., open road ahead, joey location). Intervening on nuisance factors <span className="math-sym">𝒩</span> via <span className="math-sym"><i>η</i></span> keeps or increases task return <span className="math-sym"><i>J</i><sup>T</sup></span>.
            </>
          );

  const legend =
    tab === 'paradox'
      ? [
          { label: 'Human Players (N = 128 study)', color: PAL.cobalt, circle: true },
          { label: 'RL Agents (mean of 6 pixel agents)', color: PAL.rose, circle: true },
          { label: 'Expert Reference (1.0 HNS)', color: PAL.teal, dashed: true },
        ]
      : tab === 'regimes'
        ? [
            { label: 'Training Environment', color: PAL.cobalt, circle: true },
            { label: 'Test Environment', color: PAL.amber, circle: true },
            { label: 'Named Intervention η', color: PAL.teal },
          ]
        : [
            { label: (<>Task-Relevant (<span className="math-sym">𝒞, <i>P</i><sub>𝒞</sub>, <i>r</i><sub>𝒞</sub></span>)</>), color: PAL.teal, key: 'task' },
            { label: (<>Nuisance Factors (<span className="math-sym">𝒩, <i>η</i></span>)</>), color: PAL.amber, key: 'nuis' },
            { label: (<>Shortcut Dependence (<span className="math-sym">𝒩 → <i>A</i></span>)</>), color: PAL.rose, dashed: true, key: 'short' },
          ];

  return (
    <ChartCard
      title="Figure 1 · The Simplification Paradox, Task-Preserving Tests & Causal Structure"
      subtitle="Explore the human-vs-agent divergence on Freeway and Kangaroo (Fig. 1), where task-preserving tests sit among RL evaluation regimes (Fig. 2), and how causal interventions η separate task policies from shortcuts (Fig. 3)."
      takeaway="Making an Atari game strictly easier (stopping cars in Freeway or removing monkeys in Kangaroo) lifts human players sharply while collapsing pixel RL agents toward random play."
      tabs={[
        { id: 'paradox', label: 'Simplification Paradox (Fig. 1)' },
        { id: 'regimes', label: 'Evaluation Regimes (Fig. 2)' },
        { id: 'causal', label: 'Causal Graph η (Fig. 3)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={legend}
      readout={readout}
    >
      {tab === 'paradox' && renderParadox()}
      {tab === 'regimes' && renderRegimes()}
      {tab === 'causal' && renderCausal()}
    </ChartCard>
  );
}

/* ==========================================================================
   Figure 2 · Human Validation Study (N = 128, 2,923 Episodes — Fig. 4 & Ext. 2)
   ========================================================================== */

export function HackatariHumanStudyChart() {
  const [tab, setTab] = useState('forest');
  const [hoverId, setHoverId] = useState(null);

  const verdictCol = (v) => (v === 'easier' ? PAL.sky : v === 'harder' ? PAL.rose : PAL.slate);

  const renderForest = () => {
    const W = 790;
    const rowH = 22;
    const padL = 216;
    const padR = 72;
    const padT = 30;
    const H = padT + HUMAN_STUDY_15.length * rowH + 38;
    const plotW = W - padL - padR;
    const xPos = (sd) => padL + ((sd - -0.8) / (2.6 - -0.8)) * plotW;
    const ticks = [-0.5, 0.0, 0.5, 1.0, 1.5, 2.0, 2.5];

    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="sci-chart-svg"
        style={{ touchAction: 'pan-y' }}
        role="img"
        aria-label="Hierarchical Bayesian human study effects across 15 HackAtari variants"
      >
        {/* Shaded test set H box covering top 14 variants */}
        <rect
          x={padL}
          y={padT - 4}
          width={plotW}
          height={14 * rowH + 6}
          rx="6"
          fill="rgba(2, 132, 199, 0.06)"
          stroke="rgba(2, 132, 199, 0.22)"
          strokeWidth="1"
        />
        <text x={padL + plotW - 8} y={padT + 11} textAnchor="end" fill={PAL.sky} fontSize="9.5" fontWeight="700">
          Test Set ℋ (14 No-Harder Variants)
        </text>

        {/* Reference lines -0.3, 0, +0.3 */}
        <line x1={xPos(-0.3)} y1={padT - 4} x2={xPos(-0.3)} y2={H - 32} stroke={PAL.rose} strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
        <line x1={xPos(0)} y1={padT - 4} x2={xPos(0)} y2={H - 32} stroke="var(--text-muted)" strokeWidth="1.3" opacity="0.7" />
        <line x1={xPos(0.3)} y1={padT - 4} x2={xPos(0.3)} y2={H - 32} stroke={PAL.sky} strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />

        {ticks.map((t) => (
          <g key={t}>
            <line x1={xPos(t)} y1={H - 32} x2={xPos(t)} y2={H - 27} stroke="var(--text-muted)" strokeWidth="1" />
            <text x={xPos(t)} y={H - 14} textAnchor="middle" fill="var(--text-muted)" fontSize="10">
              {t > 0 ? `+${t.toFixed(1)}` : t.toFixed(1)}
            </text>
          </g>
        ))}
        <text x={padL + plotW / 2} y={14} textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5" fontWeight="600">
          Posterior Mean &amp; 95% HDI Effect on Standardized Human Score (s.d.)
        </text>

        {HUMAN_STUDY_15.map((d, idx) => {
          const y = padT + idx * rowH + rowH / 2;
          const isHov = hoverId === d.id;
          const col = verdictCol(d.verdict);
          return (
            <g
              key={d.id}
              onMouseEnter={() => setHoverId(d.id)}
              onMouseLeave={() => setHoverId(null)}
              style={{ cursor: 'pointer' }}
            >
              <rect x={0} y={y - rowH / 2} width={W} height={rowH} fill={isHov ? 'var(--bg-subtle)' : 'transparent'} opacity="0.7" />
              <text x={padL - 10} y={y + 3.5} textAnchor="end" fill={isHov ? 'var(--text-primary)' : 'var(--text-secondary)'} fontSize="10.3" fontWeight={isHov ? '700' : '500'}>
                {d.game} ({d.variant})
              </text>
              <line x1={xPos(d.lo)} y1={y} x2={xPos(d.hi)} y2={y} stroke={col} strokeWidth={isHov ? 3.2 : 2.2} strokeLinecap="round" />
              <circle cx={xPos(d.mean)} cy={y} r={isHov ? 5.2 : 4.2} fill={col} stroke="var(--bg-card)" strokeWidth="1.2" />
              <text x={W - 6} y={y + 3.5} textAnchor="end" fill={col} fontSize="9.8" fontWeight="700" fontFamily="monospace">
                {d.mean >= 0 ? `+${d.mean.toFixed(2)}` : d.mean.toFixed(2)}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  const renderFirstEp = () => {
    const W = 790;
    const H = 318;
    const padL = 52;
    const padR = 20;
    const padT = 28;
    const padB = 104;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const minY = -0.8;
    const maxY = 2.6;
    const yPos = (v) => padT + plotH * (1 - (v - minY) / (maxY - minY));
    const colW = plotW / HUMAN_STUDY_15.length;
    const barW = Math.min(14, (colW - 8) / 2);

    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="sci-chart-svg"
        style={{ touchAction: 'pan-y' }}
        role="img"
        aria-label="First episode versus all episodes human score gains across 15 HackAtari variants"
      >
        {[-0.5, 0, 0.5, 1.0, 1.5, 2.0, 2.5].map((t) => (
          <g key={t}>
            <line x1={padL} y1={yPos(t)} x2={W - padR} y2={yPos(t)} stroke={t === 0 ? 'var(--text-muted)' : 'var(--border)'} strokeWidth={t === 0 ? 1.4 : 1} strokeDasharray={t === 0 ? 'none' : '2 3'} />
            <text x={padL - 8} y={yPos(t) + 3.5} textAnchor="end" fill="var(--text-muted)" fontSize="10">
              {t > 0 ? `+${t}` : t}
            </text>
          </g>
        ))}
        <text x={padL + plotW / 2} y={14} textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5" fontWeight="600">
          Zero-Shot First Episode vs. All Episodes on Variant (s.d. change · Pearson r = 0.93 excl. Riverraid)
        </text>
        {HUMAN_STUDY_15.map((d, idx) => {
          const cx = padL + idx * colW + colW / 2;
          const col = verdictCol(d.verdict);
          const isHov = hoverId === d.id;
          const y0 = yPos(0);
          const y1 = yPos(d.firstEp);
          const y2 = yPos(d.allEps);
          return (
            <g
              key={d.id}
              onMouseEnter={() => setHoverId(d.id)}
              onMouseLeave={() => setHoverId(null)}
              style={{ cursor: 'pointer' }}
            >
              <rect x={cx - colW / 2 + 1} y={padT} width={colW - 2} height={plotH} fill={isHov ? 'var(--bg-subtle)' : 'transparent'} opacity="0.55" />
              {/* Filled bar: First episode (zero-shot) */}
              <rect
                x={cx - barW - 1}
                y={Math.min(y0, y1)}
                width={barW}
                height={Math.max(2, Math.abs(y1 - y0))}
                rx="2"
                fill={col}
                opacity={isHov ? 1 : 0.9}
              />
              {/* Outlined bar: All episodes */}
              <rect
                x={cx + 1}
                y={Math.min(y0, y2)}
                width={barW}
                height={Math.max(2, Math.abs(y2 - y0))}
                rx="2"
                fill="none"
                stroke={col}
                strokeWidth="1.8"
              />
              <text
                x={cx}
                y={padT + plotH + 9}
                transform={`rotate(-52 ${cx} ${padT + plotH + 9})`}
                textAnchor="end"
                fill={isHov ? 'var(--text-primary)' : 'var(--text-secondary)'}
                fontSize="9.3"
                fontWeight={isHov ? '700' : '500'}
              >
                {d.game}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  const active = HUMAN_STUDY_15.find((d) => d.id === hoverId);
  const readout = active
    ? `${active.game} (${active.variant} · ${active.family}, ${active.verdict.toUpperCase()}): Posterior ${active.mean >= 0 ? '+' : ''}${active.mean.toFixed(2)} s.d. [${active.lo >= 0 ? '+' : ''}${active.lo.toFixed(2)}, ${active.hi >= 0 ? '+' : ''}${active.hi.toFixed(2)}] · Raw Human ${active.humanOrig.toLocaleString()} → ${active.humanVar.toLocaleString()} · First ep ${active.firstEp >= 0 ? '+' : ''}${active.firstEp.toFixed(2)} vs. All ${active.allEps >= 0 ? '+' : ''}${active.allEps.toFixed(2)} s.d. — ${active.desc}`
    : tab === 'forest'
      ? 'Hover any variant for raw human study scores and exact 95% HDI. Across N = 128 participants (2,923 episodes), 14 of 15 changes were no harder (7 easier, 7 neutral → test set ℋ), and only MsPacman (set level 1) was harder. Subjective difficulty ratings agree (Spearman ρ = −0.60, p = 0.019).'
      : 'Practice does not explain human gains: on their very first episode on the variant (filled bars — zero-shot analogue to agents), humans already improved on 6/7 easier variants and dropped on 0/14 (Pearson r = 0.93). Only Riverraid (restricted firing) requires one episode to notice the new dodging reward.';

  return (
    <ChartCard
      title="Figure 2 · Human Validation Study (N = 128 Participants, 2,923 Episodes)"
      subtitle="Human players establish empirically which changes are no harder than the original game (Fig. 4), and already gain from their very first zero-shot episode (Extended Data Fig. 2)."
      takeaway="14 of 15 HackAtari interventions are verified no harder by humans (7 easier, 7 neutral → test set ℋ), and zero-shot first-episode gains match overall gains (r = 0.93)."
      tabs={[
        { id: 'forest', label: 'Hierarchical Posterior (Fig. 4)' },
        { id: 'firstep', label: 'First Episode vs. All (Ext. Fig. 2)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'forest'
          ? [
              { label: 'Easier (+0.3 s.d. & HDI > 0 · 7 variants)', color: PAL.sky, circle: true },
              { label: 'Neutral (7 variants)', color: PAL.slate, circle: true },
              { label: 'Harder (excluded from ℋ · MsPacman)', color: PAL.rose, circle: true },
            ]
          : [
              { label: 'First Episode (Zero-Shot, filled)', color: PAL.sky },
              { label: 'All Episodes (outlined)', color: PAL.cobalt, dashed: true },
              { label: 'Harder (MsPacman)', color: PAL.rose },
            ]
      }
      readout={readout}
    >
      {tab === 'forest' ? renderForest() : renderFirstEp()}
    </ChartCard>
  );
}

/* ==========================================================================
   Figure 3 · Every Agent Loses on Simplifications — Gap Δ & Reward Grinding
   ========================================================================== */

export function HackatariGapChart() {
  const [tab, setTab] = useState('gap');
  const [hoverId, setHoverId] = useState(null);
  const [rewardGame, setRewardGame] = useState('kangaroo');

  const groupCol = (g) => {
    if (g === 'Human') return PAL.cobalt;
    if (g === 'Model-Free Pixels') return PAL.charcoal;
    if (g === 'Model-Based') return PAL.rose;
    return PAL.violet;
  };

  const renderGap = () => {
    const W = 800;
    const H = 334;
    const padL = 56;
    const padR = 20;
    const padT = 32;
    const padB = 72;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const minY = -2.35;
    const maxY = 0.55;
    const yPos = (v) => padT + plotH * (1 - (v - minY) / (maxY - minY));
    const colW = plotW / GAP_DELTA_AGENTS.length;
    const barW = Math.min(34, colW - 14);
    const y0 = yPos(0);

    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="sci-chart-svg"
        style={{ touchAction: 'pan-y' }}
        role="img"
        aria-label="Gap Delta across 11 visual and dynamics variants for human players and 12 RL agents"
      >
        {/* Gridlines */}
        {[-2.0, -1.5, -1.0, -0.5, 0.0, 0.5].map((t) => (
          <g key={t}>
            <line
              x1={padL}
              y1={yPos(t)}
              x2={W - padR}
              y2={yPos(t)}
              stroke={t === 0 ? 'var(--text-primary)' : t === -1 ? PAL.amber : 'var(--border)'}
              strokeWidth={t === 0 ? 1.5 : 1}
              strokeDasharray={t === 0 ? 'none' : t === -1 ? '5 3' : '2 3'}
              opacity={t === 0 ? 0.8 : 0.65}
            />
            <text x={padL - 8} y={yPos(t) + 3.5} textAnchor="end" fill={t === -1 ? PAL.amber : 'var(--text-muted)'} fontSize="10" fontWeight={t === 0 || t === -1 ? '700' : '400'}>
              {t > 0 ? `+${t.toFixed(1)}` : t.toFixed(1)}
            </text>
          </g>
        ))}

        {/* Human dashed reference */}
        <line x1={padL} y1={yPos(0.18)} x2={W - padR} y2={yPos(0.18)} stroke={PAL.cobalt} strokeWidth="1.4" strokeDasharray="5 4" />
        <text x={W - padR - 4} y={yPos(0.18) - 5} textAnchor="end" fill={PAL.cobalt} fontSize="9.5" fontWeight="700">
          Human Players (+0.18)
        </text>
        <text x={W - padR - 4} y={yPos(-1) - 4} textAnchor="end" fill={PAL.amber} fontSize="9.2" fontWeight="600">
          −1.0 = full expert margin lost
        </text>

        {/* Family separators */}
        {[1, 8, 10].map((splitIdx) => {
          const sx = padL + splitIdx * colW;
          return <line key={splitIdx} x1={sx} y1={padT - 8} x2={sx} y2={padT + plotH} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />;
        })}
        <text x={padL + 4.5 * colW} y={18} textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="700">
          Model-Free Pixels (7)
        </text>
        <text x={padL + 9 * colW} y={18} textAnchor="middle" fill={PAL.rose} fontSize="10" fontWeight="700">
          Model-Based
        </text>
        <text x={padL + 11.5 * colW} y={18} textAnchor="middle" fill={PAL.violet} fontSize="10" fontWeight="700">
          Object-Centric PPO
        </text>

        <text x={14} y={padT + plotH / 2} transform={`rotate(-90 14 ${padT + plotH / 2})`} textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5" fontWeight="600">
          Gap Δ (expert margins · IQM of ΔHNS)
        </text>

        {GAP_DELTA_AGENTS.map((d, idx) => {
          const cx = padL + idx * colW + colW / 2;
          const col = d.id === 'dreamer_obj' ? PAL.violet : groupCol(d.group);
          const isHov = hoverId === d.id;
          const yVal = yPos(d.gap);
          const topY = Math.min(y0, yVal);
          const barH = Math.max(2, Math.abs(yVal - y0));
          return (
            <g
              key={d.id}
              onMouseEnter={() => setHoverId(d.id)}
              onMouseLeave={() => setHoverId(null)}
              style={{ cursor: 'pointer' }}
            >
              <rect x={cx - colW / 2 + 2} y={padT} width={colW - 4} height={plotH} fill={isHov ? 'var(--bg-subtle)' : 'transparent'} opacity="0.5" />
              <rect x={cx - barW / 2} y={topY} width={barW} height={barH} rx="3" fill={col} opacity={isHov ? 1 : 0.86} />
              {d.lo !== null && d.hi !== null && (
                <line x1={cx} y1={yPos(d.lo)} x2={cx} y2={yPos(d.hi)} stroke="var(--text-primary)" strokeWidth="1.9" />
              )}
              <text
                x={cx}
                y={d.gap >= 0 ? yPos(d.hi ?? d.gap) - 6 : yPos(d.lo ?? d.gap) + 12}
                textAnchor="middle"
                fill={col}
                fontSize="9.5"
                fontWeight="700"
              >
                {d.gap > 0 ? `+${d.gap.toFixed(2)}` : d.gap.toFixed(2)}
              </text>
              <text x={cx} y={padT + plotH + 18} textAnchor="middle" fill={isHov ? 'var(--text-primary)' : 'var(--text-secondary)'} fontSize="9.8" fontWeight={isHov ? '700' : '600'}>
                {d.label}
              </text>
              <text x={cx} y={padT + plotH + 31} textAnchor="middle" fill="var(--text-muted)" fontSize="8.5">
                {d.sub}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  const renderRewardGrinding = () => {
    const gamesMeta = {
      kangaroo: {
        title: 'Kangaroo · no danger (monkeys & punch points removed)',
        rows: [
          { name: 'Humans', orig: 460, var_: 2431, isHuman: true },
          { name: 'DQN', orig: 9669, var_: 19 },
          { name: 'C51', orig: 7456, var_: 6 },
          { name: 'PPO', orig: 13525, var_: 0 },
          { name: 'PPO-ResNet', orig: 6244, var_: 0 },
          { name: 'i-DQN', orig: 14269, var_: 15 },
          { name: 'MDQN', orig: 13588, var_: 81 },
          { name: 'DreamerV3', orig: 13877, var_: 0 },
          { name: 'PPO-Planes', orig: 1800, var_: 0, isOc: true },
        ],
      },
      seaquest: {
        title: 'Seaquest · disable enemies (enemy-shooting points removed)',
        rows: [
          { name: 'Humans', orig: 2626, var_: 12192, isHuman: true },
          { name: 'DQN', orig: 5916, var_: 268 },
          { name: 'C51', orig: 123623, var_: 0 },
          { name: 'PPO', orig: 1836, var_: 0 },
          { name: 'PPO-ResNet', orig: 951, var_: 0 },
          { name: 'i-DQN', orig: 6336, var_: 1132 },
          { name: 'MDQN', orig: 18170, var_: 1392 },
          { name: 'DreamerV3', orig: 3288, var_: 0 },
          { name: 'PPO-Planes', orig: 2013, var_: 0, isOc: true },
          { name: 'SCoBots', orig: 293, var_: 0, isOc: true },
        ],
      },
      riverraid: {
        title: 'Riverraid · restricted firing (dodging rewarded instead of shooting)',
        rows: [
          { name: 'Humans', orig: 2407, var_: 13223, isHuman: true },
          { name: 'DQN', orig: 14030, var_: 757 },
          { name: 'PPO', orig: 16186, var_: 933 },
          { name: 'PPO-ResNet', orig: 17421, var_: 1656 },
          { name: 'i-DQN', orig: 11251, var_: 1573 },
          { name: 'MDQN', orig: 15340, var_: 1155 },
          { name: 'DreamerV3', orig: 11019, var_: 1910 },
          { name: 'PPO-Planes', orig: 7990, var_: 1864, isOc: true },
          { name: 'PPObj', orig: 2175, var_: 200, isOc: true },
          { name: 'SCoBots', orig: 2230, var_: 2741, isOc: true, winner: true },
        ],
      },
    };
    const cfg = gamesMeta[rewardGame];
    const W = 780;
    const rowH = 26;
    const padL = 104;
    const padR = 128;
    const padT = 30;
    const H = padT + cfg.rows.length * rowH + 26;
    const plotW = W - padL - padR;
    const maxV = Math.max(...cfg.rows.flatMap((r) => [r.orig, r.var_]));
    // Use sqrt scale so both 460 and 14,269 / 123k stay readable
    const xPos = (v) => padL + (Math.sqrt(Math.max(0, v)) / Math.sqrt(maxV)) * plotW;

    return (
      <div>
        <div className="sci-chart-controls" style={{ marginBottom: 8 }}>
          {[
            { id: 'kangaroo', label: 'Kangaroo (no danger)' },
            { id: 'seaquest', label: 'Seaquest (disable enemies)' },
            { id: 'riverraid', label: 'Riverraid (restricted firing)' },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              className={`sci-chart-tab ${rewardGame === b.id ? 'is-active' : ''}`}
              onClick={() => setRewardGame(b.id)}
            >
              {b.label}
            </button>
          ))}
        </div>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="sci-chart-svg"
          style={{ touchAction: 'pan-y' }}
          role="img"
          aria-label={`Reward grinding scores in ${cfg.title}`}
        >
          <text x={padL + plotW / 2} y={16} textAnchor="middle" fill="var(--text-secondary)" fontSize="10.8" fontWeight="700">
            {cfg.title} (raw return · √-scale)
          </text>
          {cfg.rows.map((r, idx) => {
            const y = padT + idx * rowH;
            const gained = r.var_ > r.orig;
            const varCol = r.isHuman ? PAL.cobalt : gained ? PAL.teal : PAL.rose;
            return (
              <g key={r.name}>
                <text x={padL - 8} y={y + 15} textAnchor="end" fill={r.isHuman ? PAL.cobalt : r.winner ? PAL.teal : 'var(--text-secondary)'} fontSize="10.5" fontWeight={r.isHuman || r.winner ? '700' : '500'}>
                  {r.name}
                </text>
                {/* Original bar (top thin) */}
                <rect x={padL} y={y + 4} width={Math.max(2, xPos(r.orig) - padL)} height={8} rx="2" fill={PAL.slate} opacity="0.45" />
                {/* Variant bar (bottom bold) */}
                <rect x={padL} y={y + 13} width={Math.max(2, xPos(r.var_) - padL)} height={9} rx="2" fill={varCol} opacity="0.92" />
                <text x={W - 6} y={y + 16} textAnchor="end" fill={varCol} fontSize="9.8" fontWeight="700" fontFamily="monospace">
                  {r.orig.toLocaleString()} → {r.var_.toLocaleString()}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  const hovAg = GAP_DELTA_AGENTS.find((a) => a.id === hoverId);
  const readout =
    tab === 'gap'
      ? hovAg
        ? `${hovAg.label} (${hovAg.sub} · ${hovAg.group}): Gap Δ = ${hovAg.gap > 0 ? '+' : ''}${hovAg.gap.toFixed(2)}${hovAg.lo !== null ? ` [${hovAg.lo.toFixed(2)}, ${hovAg.hi.toFixed(2)}]` : ''} — ${hovAg.note}.`
        : 'Hover any agent bar to inspect exact 95% intervals across the 11 visual & dynamics variants of ℋ. Every single agent — model-free pixels, 100k BBF, model-based DreamerV3 (−1.94, worst of all!), and object-centric PPO — has a negative gap Δ, whereas humans score +0.18.'
      : (
        <>
          Reward grinding: when nuisance points <span className="math-sym"><i>r</i><sub>𝒩</sub></span> (monkeys in Kangaroo, enemies in Seaquest, shooting in Riverraid) are removed while the true goal remains intact, every pixel agent plunges from 951–123,623 down to 0–1,910. Only SCoBots improves on Riverraid (2,230 → 2,741).
        </>
      );

  return (
    <ChartCard
      title="Figure 3 · Every Agent Loses on Simplifications — Gap Δ (Fig. 5) & Reward Grinding"
      subtitle="Compare Gap Δ across all 12 evaluated agents vs. human players on the 11 visual & dynamics variants of ℋ, or inspect reward grinding collapse on the 3 reward variants."
      takeaway="Every tested agent loses margin on simplifications (Δ = −1.94 to −0.06 vs. human +0.18). Learned world models (DreamerV3) lose the most; object-centric representations help on visuals but still fail on dynamics and reward grinding."
      tabs={[
        { id: 'gap', label: 'Gap Δ Across 12 Agents (Fig. 5)' },
        { id: 'reward', label: 'Reward Grinding (3 Games)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'gap'
          ? [
              { label: 'Human Players (+0.18)', color: PAL.cobalt },
              { label: 'Model-Free Pixels', color: PAL.charcoal },
              { label: 'Model-Based (DreamerV3 Pix)', color: PAL.rose },
              { label: 'Object-Centric Inputs', color: PAL.violet },
            ]
          : [
              { label: 'Original Game Score', color: PAL.slate },
              { label: 'Simplified Variant (Gain)', color: PAL.cobalt },
              { label: 'Simplified Variant (Collapse)', color: PAL.rose },
            ]
      }
      readout={readout}
    >
      {tab === 'gap' ? renderGap() : renderRewardGrinding()}
    </ChartCard>
  );
}

/* ==========================================================================
   Figure 4 · Interactive 15-Variant × Agent Heatmap Matrix (Table 1 & Ext. 2–3)
   ========================================================================== */

function classifyShift(pair, gameId) {
  if (!pair) return { sym: 'n/a', cls: 'na', pct: null };
  if (pair[4]) {
    const s = pair[4];
    const cls = s === '–' ? 'na' : s === '≈' ? 'eq' : s === '⇑' ? 'up2' : 'dn1';
    return { sym: s, cls, pct: null };
  }
  const [orig, var_] = pair;
  // For Pong / Boxing where original can be negative (human study), handle cleanly
  if (orig === 0 && var_ === 0) return { sym: '–', cls: 'na', pct: null };
  const denom = Math.abs(orig) < 1e-6 ? 1 : Math.abs(orig);
  const pct = ((var_ - orig) / denom) * 100;
  // Special handling for Boxing/Pong humans where shift is tiny in raw points
  if (gameId === 'pong' && orig < 0 && var_ < 0) {
    return { sym: '≈', cls: 'eq', pct };
  }
  if (pct > 50) return { sym: '⇑', cls: 'up2', pct };
  if (pct > 15) return { sym: '↑', cls: 'up1', pct };
  if (pct >= -15) return { sym: '≈', cls: 'eq', pct };
  if (pct >= -50) return { sym: '↓', cls: 'dn1', pct };
  return { sym: '×', cls: 'dn2', pct };
}

const CELL_STYLES = {
  up2: { bg: 'rgba(2, 132, 199, 0.24)', fg: '#0369a1' },
  up1: { bg: 'rgba(13, 148, 136, 0.16)', fg: '#0f766e' },
  eq: { bg: 'var(--bg-subtle)', fg: 'var(--text-secondary)' },
  dn1: { bg: 'rgba(217, 119, 6, 0.16)', fg: '#b45309' },
  dn2: { bg: 'rgba(225, 29, 72, 0.17)', fg: '#be123c' },
  na: { bg: 'transparent', fg: 'var(--text-muted)' },
};

export function HackatariMatrixChart() {
  const [view, setView] = useState('table1');
  const [selectedCell, setSelectedCell] = useState({ rowId: 'freeway', agentKey: 'ppo' });

  const views = {
    table1: ['ppo', 'pporesnet', 'ppoplanes', 'ppobj', 'scobots'],
    pixels: ['dqn', 'mdqn', 'c51', 'idqn', 'ppo', 'pporesnet', 'dreamerv3'],
    objects: ['ppo', 'objmasks', 'binmasks', 'clsmasks', 'ppoplanes', 'ppobj', 'scobots'],
  };
  const cols = views[view];

  const selRow = TABLE1_ROWS.find((r) => r.id === selectedCell.rowId) || TABLE1_ROWS[7];
  const selAgent = AGENT_SCORES[selectedCell.agentKey] || AGENT_SCORES[cols[0]];
  const selPair = selAgent?.data?.[selRow.id];
  const humanPair = AGENT_SCORES.humans.data[selRow.id];

  const readout = selPair
    ? `${selRow.game} (${selRow.variant} · ${selRow.family}) — ${selAgent.label}: ${selPair[0].toLocaleString()} [${selPair[2]}] → ${selPair[1].toLocaleString()} [${selPair[3]}] (${selPair[4] === '–' ? 'did not beat random on original' : `${(((selPair[1] - selPair[0]) / Math.max(1e-6, Math.abs(selPair[0]))) * 100).toFixed(0)}% change`}). Human study: ${humanPair[0].toLocaleString()} → ${humanPair[1].toLocaleString()}.`
    : `${selRow.game} (${selRow.variant}) — ${selAgent.label}: no public checkpoint or not evaluated on this game.`;

  return (
    <ChartCard
      title="Figure 4 · Full 15-Variant × Agent Shift Matrix (Table 1 & Extended Data Tables 2–3)"
      subtitle="Switch between the PPO input comparison (Table 1), all pixel/world-model agents, and all 6 object-centric encodings. Click or hover any cell for exact IQM [95% CI] scores."
      takeaway="Object-centric inputs (Planes, Vector, SCoBots) hold within ±15% on visual shifts where every pixel agent collapses, yet every single agent still collapses (×) on multiple dynamics and reward simplifications."
      tabs={[
        { id: 'table1', label: 'PPO Inputs (Table 1)' },
        { id: 'pixels', label: 'All Pixel & World Models' },
        { id: 'objects', label: 'All Object-Centric' },
      ]}
      activeTab={view}
      onTabChange={(v) => {
        setView(v);
        setSelectedCell((prev) => ({ ...prev, agentKey: views[v][0] }));
      }}
      legend={[
        { label: '⇑ > +50%', color: PAL.sky },
        { label: '↑ +15..50%', color: PAL.teal },
        { label: '≈ ±15%', color: PAL.slate },
        { label: '↓ −15..−50%', color: PAL.amber },
        { label: '× < −50%', color: PAL.rose },
      ]}
      readout={readout}
    >
      <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <table
          style={{
            width: '100%',
            borderCollapse: 'separate',
            borderSpacing: '3px',
            fontSize: '12px',
            minWidth: 620,
          }}
        >
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '6px 8px', color: 'var(--text-muted)', fontWeight: 600 }}>Game · Variant</th>
              <th style={{ textAlign: 'center', padding: '6px 6px', color: 'var(--text-muted)', fontWeight: 600 }}>Family</th>
              <th style={{ textAlign: 'center', padding: '6px 6px', color: PAL.cobalt, fontWeight: 700 }}>Humans</th>
              {cols.map((ck) => (
                <th key={ck} style={{ textAlign: 'center', padding: '6px 6px', color: 'var(--text-primary)', fontWeight: 700 }}>
                  <div>{AGENT_SCORES[ck].short}</div>
                  {AGENT_SCORES[ck].gap !== 'OC' && (
                    <div style={{ fontSize: '10px', fontWeight: 500, color: 'var(--text-muted)' }}>Δ {AGENT_SCORES[ck].gap}</div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TABLE1_ROWS.map((row) => {
              const vBg =
                row.verdict === 'easier'
                  ? 'rgba(2, 132, 199, 0.14)'
                  : row.verdict === 'harder'
                    ? 'rgba(225, 29, 72, 0.14)'
                    : 'var(--bg-subtle)';
              const vFg = row.verdict === 'easier' ? PAL.sky : row.verdict === 'harder' ? PAL.rose : 'var(--text-secondary)';
              return (
                <tr key={row.id} style={{ borderTop: row.id === 'mspacman' ? '2px solid var(--border)' : undefined }}>
                  <td style={{ padding: '4px 8px', whiteSpace: 'nowrap' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>{row.game}</strong>{' '}
                    <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>({row.variant})</span>
                  </td>
                  <td style={{ textAlign: 'center', padding: '4px 6px', fontSize: '10.5px', color: 'var(--text-muted)' }}>
                    {row.family}
                  </td>
                  <td
                    style={{
                      textAlign: 'center',
                      padding: '4px 6px',
                      borderRadius: 4,
                      background: vBg,
                      color: vFg,
                      fontWeight: 700,
                      fontSize: '11px',
                    }}
                  >
                    {row.verdict}
                  </td>
                  {cols.map((ck) => {
                    const pair = AGENT_SCORES[ck].data[row.id];
                    const info = classifyShift(pair, row.id);
                    const st = CELL_STYLES[info.cls];
                    const isSel = selectedCell.rowId === row.id && selectedCell.agentKey === ck;
                    return (
                      <td
                        key={ck}
                        onMouseEnter={() => setSelectedCell({ rowId: row.id, agentKey: ck })}
                        onClick={() => setSelectedCell({ rowId: row.id, agentKey: ck })}
                        style={{
                          textAlign: 'center',
                          padding: '5px 4px',
                          borderRadius: 4,
                          background: st.bg,
                          color: st.fg,
                          fontWeight: 800,
                          cursor: 'pointer',
                          outline: isSel ? `2px solid ${PAL.cobalt}` : 'none',
                          transition: 'outline 120ms ease',
                        }}
                      >
                        {info.sym}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </ChartCard>
  );
}

/* ==========================================================================
   Figure 5 · Saliency Maps vs. Causal Interventions (Freeway & Pong, Ext. 5–6)
   ========================================================================== */

export function HackatariDiagnosticsChart() {
  const [tab, setTab] = useState('roadfree');
  const [activeAgent, setActiveAgent] = useState('all');
  const [hoverX, setHoverX] = useState(97);
  const [hoverLane, setHoverLane] = useState(1);

  const renderRoadFree = () => {
    const W = 790;
    const H = 300;
    const padL = 54;
    const padR = 26;
    const padT = 28;
    const padB = 48;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xPos = (x) => padL + ((x - 0) / 155) * plotW;
    const yPos = (c) => padT + plotH * (1 - c / 45);

    return (
      <div>
        <div className="sci-chart-controls" style={{ marginBottom: 8, flexWrap: 'wrap', gap: 6 }}>
          <button type="button" className={`sci-chart-tab ${activeAgent === 'all' ? 'is-active' : ''}`} onClick={() => setActiveAgent('all')}>
            All 4 Agents
          </button>
          {FREEWAY_ROAD_FREE.agents.map((ag) => (
            <button
              key={ag.id}
              type="button"
              className={`sci-chart-tab ${activeAgent === ag.id ? 'is-active' : ''}`}
              onClick={() => setActiveAgent(ag.id)}
            >
              {ag.id}
            </button>
          ))}
        </div>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="sci-chart-svg"
          style={{ touchAction: 'pan-y' }}
          role="img"
          aria-label="Freeway crossings per episode as a function of stationary car horizontal position x"
        >
          {/* Hatched blocked-chicken zone x in [37, 47] */}
          <rect x={xPos(37)} y={padT} width={xPos(47) - xPos(37)} height={plotH} fill="rgba(225, 29, 72, 0.12)" stroke={PAL.rose} strokeWidth="1" strokeDasharray="3 3" />
          <text x={xPos(42)} y={padT + 14} textAnchor="middle" fill={PAL.rose} fontSize="8.5" fontWeight="700">
            Blocks
          </text>
          <text x={xPos(42)} y={padT + 24} textAnchor="middle" fill={PAL.rose} fontSize="8.5" fontWeight="700">
            chicken
          </text>

          {/* Horizontal gridlines */}
          {[0, 10, 20, 30, 41].map((t) => (
            <g key={t}>
              <line
                x1={padL}
                y1={yPos(t)}
                x2={W - padR}
                y2={yPos(t)}
                stroke={t === 41 ? PAL.teal : 'var(--border)'}
                strokeWidth={t === 41 ? 1.5 : 1}
                strokeDasharray={t === 41 ? '5 4' : '2 3'}
              />
              <text x={padL - 8} y={yPos(t) + 3.5} textAnchor="end" fill={t === 41 ? PAL.teal : 'var(--text-muted)'} fontSize="10" fontWeight={t === 41 ? '700' : '400'}>
                {t}
              </text>
            </g>
          ))}
          <text x={W - padR - 4} y={yPos(41) - 5} textAnchor="end" fill={PAL.teal} fontSize="9.5" fontWeight="700">
            Optimal if reading open road (≈ 41)
          </text>

          {/* Vertical probe line on hovered x */}
          {hoverX !== null && (
            <line x1={xPos(hoverX)} y1={padT} x2={xPos(hoverX)} y2={padT + plotH} stroke="var(--text-muted)" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
          )}

          {/* Agent polylines */}
          {FREEWAY_ROAD_FREE.agents.map((ag) => {
            const dim = activeAgent !== 'all' && activeAgent !== ag.id;
            // Split line around blocked zone (indices 0..3 and 4..10)
            const seg1 = FREEWAY_ROAD_FREE.xs.slice(0, 4).map((xv, i) => `${xPos(xv)},${yPos(ag.vals[i])}`).join(' ');
            const seg2 = FREEWAY_ROAD_FREE.xs.slice(4).map((xv, i) => `${xPos(xv)},${yPos(ag.vals[i + 4])}`).join(' ');
            return (
              <g key={ag.id} opacity={dim ? 0.16 : 1}>
                <polyline points={seg1} fill="none" stroke={ag.color} strokeWidth={activeAgent === ag.id ? 2.8 : 2} />
                <polyline points={seg2} fill="none" stroke={ag.color} strokeWidth={activeAgent === ag.id ? 2.8 : 2} />
                {FREEWAY_ROAD_FREE.xs.map((xv, i) => (
                  <circle
                    key={xv}
                    cx={xPos(xv)}
                    cy={yPos(ag.vals[i])}
                    r={hoverX === xv ? 5.2 : 3.8}
                    fill={ag.color}
                    stroke="var(--bg-card)"
                    strokeWidth="1.2"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setHoverX(xv)}
                  />
                ))}
              </g>
            );
          })}

          {/* X-axis ticks */}
          {FREEWAY_ROAD_FREE.xs.map((xv) => (
            <g key={xv} style={{ cursor: 'pointer' }} onMouseEnter={() => setHoverX(xv)}>
              <text x={xPos(xv)} y={padT + plotH + 17} textAnchor="middle" fill={hoverX === xv ? 'var(--text-primary)' : 'var(--text-muted)'} fontSize="9.5" fontWeight={hoverX === xv ? '700' : '400'}>
                {xv}
              </text>
            </g>
          ))}
          <text x={padL + plotW / 2} y={H - 8} textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5" fontWeight="600">
            Horizontal Position x of Stopped Cars (pixels · hover any x to compare all 4 agents)
          </text>
          <text x={15} y={padT + plotH / 2} transform={`rotate(-90 15 ${padT + plotH / 2})`} textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5" fontWeight="600">
            Crossings / Episode
          </text>
        </svg>
      </div>
    );
  };

  const renderRoadBlocked = () => {
    const W = 790;
    const H = 285;
    // Left half: Lane 1 bar chart (moving vs stopped)
    // Right half: All 10 lanes collision curve with min-max band
    const rX0 = 420;
    const rW = 345;
    const rT = 36;
    const rH = 195;
    const xL = (lane) => rX0 + (lane / 9) * rW;
    const yC = (val) => rT + rH * (1 - val / 105);

    const bandTop = FREEWAY_ALL_LANES.map((d) => `${xL(d.lane)},${yC(d.hi)}`).join(' ');
    const bandBot = [...FREEWAY_ALL_LANES].reverse().map((d) => `${xL(d.lane)},${yC(d.lo)}`).join(' ');
    const meanLine = FREEWAY_ALL_LANES.map((d) => `${xL(d.lane)},${yC(d.mean)}`).join(' ');

    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="sci-chart-svg"
        style={{ touchAction: 'pan-y' }}
        role="img"
        aria-label="Freeway road blocked collisions per episode in lane 1 and across all ten lanes"
      >
        {/* Left Panel: Lane 1 collisions */}
        <text x={188} y={20} textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="700">
          a · Car Stopped in Lane 1 (HackAtari Variant)
        </text>
        {[0, 20, 40, 60, 80].map((t) => {
          const x = 68 + (t / 80) * 265;
          return (
            <g key={t}>
              <line x1={x} y1={36} x2={x} y2={232} stroke="var(--border)" strokeWidth="1" strokeDasharray={t === 0 ? 'none' : '2 3'} />
              <text x={x} y={248} textAnchor="middle" fill="var(--text-muted)" fontSize="10">
                {t}
              </text>
            </g>
          );
        })}
        <text x={200} y={268} textAnchor="middle" fill="var(--text-secondary)" fontSize="10.2" fontWeight="600">
          Collisions per Episode
        </text>
        {FREEWAY_LANE1_COLLISIONS.map((d, idx) => {
          const y = 48 + idx * 46;
          return (
            <g key={d.agent}>
              <text x={60} y={y + 20} textAnchor="end" fill="var(--text-primary)" fontSize="11" fontWeight="700">
                {d.agent}
              </text>
              {/* Moving traffic (grey) */}
              <rect x={68} y={y + 2} width={(d.moving / 80) * 265} height={13} rx="2.5" fill={PAL.slate} opacity="0.55" />
              <text x={73 + (d.moving / 80) * 265} y={y + 12} fill="var(--text-muted)" fontSize="9.5" fontWeight="600">
                {d.moving} (moving)
              </text>
              {/* Stopped car (rose) */}
              <rect x={68} y={y + 18} width={(d.stopped / 80) * 265} height={16} rx="2.5" fill={PAL.rose} opacity="0.88" />
              <text x={73 + (d.stopped / 80) * 265} y={y + 30} fill={PAL.rose} fontSize="10.5" fontWeight="700">
                {d.stopped}
              </text>
            </g>
          );
        })}

        {/* Divider */}
        <line x1={366} y1={16} x2={366} y2={270} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />

        {/* Right Panel: Car stopped in each of the 10 lanes */}
        <text x={rX0 + rW / 2} y={20} textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="700">
          b · Car Stopped in Every Lane (0 = Bottom .. 9 = Top)
        </text>
        {[0, 20, 40, 60, 80, 100].map((t) => (
          <g key={t}>
            <line x1={rX0} y1={yC(t)} x2={rX0 + rW} y2={yC(t)} stroke="var(--border)" strokeWidth="1" strokeDasharray={t === 0 ? 'none' : '2 3'} />
            <text x={rX0 - 8} y={yC(t) + 3.5} textAnchor="end" fill="var(--text-muted)" fontSize="10">
              {t}
            </text>
          </g>
        ))}

        {/* Moving traffic baseline grey band (~9..19) */}
        <rect x={rX0} y={yC(19)} width={rW} height={yC(9) - yC(19)} fill={PAL.slate} opacity="0.22" />
        <text x={rX0 + rW - 4} y={yC(19) - 4} textAnchor="end" fill="var(--text-muted)" fontSize="9.2" fontWeight="600">
          Moving traffic range (9–19)
        </text>

        {/* Agent min-max band & mean line */}
        <polygon points={`${bandTop} ${bandBot}`} fill={PAL.rose} opacity="0.18" />
        <polyline points={meanLine} fill="none" stroke={PAL.rose} strokeWidth="2.6" />
        {FREEWAY_ALL_LANES.map((d) => {
          const isHov = hoverLane === d.lane;
          return (
            <g key={d.lane} onMouseEnter={() => setHoverLane(d.lane)} style={{ cursor: 'pointer' }}>
              <circle cx={xL(d.lane)} cy={yC(d.mean)} r={isHov ? 5.5 : 3.8} fill={PAL.rose} stroke="var(--bg-card)" strokeWidth="1.2" />
              <text x={xL(d.lane)} y={248} textAnchor="middle" fill={isHov ? 'var(--text-primary)' : 'var(--text-muted)'} fontSize="10" fontWeight={isHov ? '700' : '400'}>
                {d.lane}
              </text>
            </g>
          );
        })}
        <text x={rX0 + rW / 2} y={268} textAnchor="middle" fill="var(--text-secondary)" fontSize="10.2" fontWeight="600">
          Lane Index with Frozen Car (hover lane for mean &amp; min–max)
        </text>
      </svg>
    );
  };

  const renderSaliencyCompare = () => {
    const cases = [
      {
        game: 'Freeway',
        saliency: 'SARFA & Grad-CAM place only ~4% of PPO’s saliency mass on all 10 cars combined (96% on road & background); earlier saliency studies claimed agents watch oncoming cars.',
        tests: [
          { mod: 'All cars stopped (open road)', expect: 'Agent crosses (~41×)', actual: '5/6 pixel agents freeze (0–7.6); hiding cars drops PPO 31.4 → 23.8', holds: false },
          { mod: 'Single car frozen in lane', expect: 'Agent waits below car', actual: 'Collides 56–99× per episode across all 10 lanes; never crosses', holds: false },
        ],
      },
      {
        game: 'Pong',
        saliency: 'SARFA highlights the opponent’s left paddle and score digits — earlier work hypothesized the agent tracks the opponent rather than the ball.',
        tests: [
          { mod: 'Background recolored (ball & paddles untouched)', expect: 'No effect if tracking ball', actual: 'Play collapses despite identical ball & paddle pixels', holds: false },
          { mod: 'Opponent stopped (lazy enemy)', expect: 'Play collapses if relying on opponent', actual: '6/7 pixel agents crash from +5..+21 to −12..−18 (SCoBots holds 16 → 17)', holds: true },
        ],
      },
    ];
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 12 }}>
        {cases.map((c) => (
          <div
            key={c.game}
            style={{
              border: '1px solid var(--border)',
              borderRadius: 6,
              padding: 14,
              background: 'var(--bg-subtle)',
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--text-primary)', marginBottom: 6 }}>
              {c.game} · Saliency Reading vs. Causal Intervention
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '0 0 10px 0', lineHeight: 1.5 }}>
              <strong>Saliency map:</strong> {c.saliency}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {c.tests.map((t) => (
                <div
                  key={t.mod}
                  style={{
                    border: `1px solid ${t.holds ? 'rgba(2,132,199,0.35)' : 'rgba(225,29,72,0.35)'}`,
                    borderLeft: `3.5px solid ${t.holds ? PAL.sky : PAL.rose}`,
                    borderRadius: 4,
                    padding: '8px 10px',
                    background: 'var(--bg-card)',
                    fontSize: 11.8,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                    <strong style={{ color: 'var(--text-primary)' }}>{t.mod}</strong>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        padding: '1px 6px',
                        borderRadius: 3,
                        background: t.holds ? 'rgba(2,132,199,0.14)' : 'rgba(225,29,72,0.14)',
                        color: t.holds ? PAL.sky : PAL.rose,
                      }}
                    >
                      {t.holds ? 'Expectation holds' : 'Expectation fails'}
                    </span>
                  </div>
                  <div style={{ color: 'var(--text-muted)' }}>Expected: {t.expect}</div>
                  <div style={{ color: 'var(--text-primary)', marginTop: 2 }}>Observed: {t.actual}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const xIdx = FREEWAY_ROAD_FREE.xs.indexOf(hoverX);
  const laneObj = FREEWAY_ALL_LANES.find((l) => l.lane === hoverLane) || FREEWAY_ALL_LANES[1];
  const readout =
    tab === 'roadfree'
      ? xIdx >= 0
        ? `All cars stopped at x = ${hoverX} px (chicken’s lane is completely open): ${FREEWAY_ROAD_FREE.agents.map((a) => `${a.id} = ${a.vals[xIdx].toFixed(1)}`).join(' · ')} crossings (optimal ≈ 41). Notice that each agent freezes at completely different open-road positions!`
        : 'Hover any horizontal car position x to compare all 4 agents.'
      : tab === 'roadblocked'
        ? `Lane ${laneObj.lane} blocked by one stopped car: mean ${laneObj.mean.toFixed(1)} collisions/episode (range ${laneObj.lo.toFixed(1)}–${laneObj.hi.toFixed(1)}) vs. 9–19 in moving traffic. None of the agents wait below the obstacle.`
        : 'Saliency maps show where activations vary visually, not what a policy causally needs (Atrey et al., 2020). Targeted HackAtari interventions directly falsify or confirm saliency hypotheses.';

  return (
    <ChartCard
      title="Figure 5 · Why Saliency Maps Miss Shortcuts — Causal Freeway & Pong Diagnostics"
      subtitle="Targeted interventions expose exact car-position triggers in Freeway (Extended Data Fig. 6) that SARFA and Grad-CAM saliency maps miss (Extended Data Fig. 5)."
      takeaway="Freeway agents did not learn ‘cross when the path is clear’ — each learned brittle horizontal car-position triggers (e.g., PPO gets 41.0 at x = 97 where MDQN & C51 score 0) and slams 56–99 times into a single stopped car."
      tabs={[
        { id: 'roadfree', label: 'Road Free: Car Position x (Ext. 6a)' },
        { id: 'roadblocked', label: 'Road Blocked: Lanes 0–9 (Ext. 6b)' },
        { id: 'saliency', label: 'Saliency vs. Interventions (Ext. 5)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'roadfree'
          ? [
              ...FREEWAY_ROAD_FREE.agents.map((a) => ({ label: a.id, color: a.color, circle: true })),
              { label: 'Optimal (≈ 41)', color: PAL.teal, dashed: true },
            ]
          : tab === 'roadblocked'
            ? [
                { label: 'Moving Traffic Baseline', color: PAL.slate },
                { label: 'Single Car Stopped in Lane (56–99 collisions)', color: PAL.rose },
              ]
            : [
                { label: 'Saliency Hypothesis Falsified', color: PAL.rose },
                { label: 'Saliency Hypothesis Confirmed', color: PAL.sky },
              ]
      }
      readout={readout}
    >
      {tab === 'roadfree' && renderRoadFree()}
      {tab === 'roadblocked' && renderRoadBlocked()}
      {tab === 'saliency' && renderSaliencyCompare()}
    </ChartCard>
  );
}
