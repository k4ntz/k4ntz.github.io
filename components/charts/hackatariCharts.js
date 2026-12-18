'use client';
/* eslint-disable @next/next/no-img-element */

import React, { useState } from 'react';
import {
  HUMAN_STUDY_15,
  GAP_DELTA_AGENTS,
  TABLE1_ROWS,
  AGENT_SCORES,
  FREEWAY_ROAD_FREE,
  FREEWAY_LANE1_COLLISIONS,
  FREEWAY_ALL_LANES,
  JAXATARI_PPO_REPRO,
} from '@/components/charts/hackatariData';

/* ==========================================================================
   HackAtari Extended Study:
   "Simplifications Reveal Misalignments in Reinforcement Learning Agents"
   Blüml*, Delfosse*, Tatai, Derstroff, Emunds, Vincent, Gregori, Dillies,
   Peters, Rothkopf & Kersting
   With live pure-JAX JAXAtari reproductions & SARFA saliency visualizations.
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
  charcoal: '#475569',
};

function fmtScore(val) {
  if (val === null || val === undefined || Number.isNaN(val)) return '—';
  const abs = Math.abs(val);
  if (abs >= 100) return Math.round(val).toLocaleString();
  if (abs >= 10) return Number(val.toFixed(1)).toLocaleString();
  return Number(val.toFixed(2)).toString();
}

function fmtMeanStd(mean, std) {
  if (mean === null || mean === undefined) return '—';
  if (std === null || std === undefined) return fmtScore(mean);
  return `${fmtScore(mean)}±${fmtScore(std)}`;
}

function parseCI(str) {
  if (!str || str === '—') return null;
  const cleaned = String(str).replace(/−/g, '-');
  const m = cleaned.match(/^(-?\d+(?:\.\d+)?)\s*–\s*(-?\d+(?:\.\d+)?)$/);
  if (!m) return null;
  return [parseFloat(m[1]), parseFloat(m[2])];
}

function calcStd(arr) {
  if (!arr || arr.length < 2) return 0;
  const mu = arr.reduce((s, v) => s + v, 0) / arr.length;
  return Math.sqrt(arr.reduce((s, v) => s + (v - mu) ** 2, 0) / arr.length);
}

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

function JaxPairPreview({ gameId, title, subtitle, extra }) {
  const jax = JAXATARI_PPO_REPRO[gameId];
  if (!jax) {
    return (
      <div className="hackatari-preview-bar">
        <div style={{ flex: 1, fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>
          <strong style={{ color: 'var(--text)' }}>{title}</strong>
          {subtitle ? ` — ${subtitle}` : ''}
          <div style={{ marginTop: 4, fontSize: 11.2 }}>
            Not yet implemented in JAXAtari (14 of 15 human-study games reproduced below; StarGunner pending).
          </div>
        </div>
      </div>
    );
  }
  const delta = jax.modScore - jax.orig;
  const dropped = delta < -Math.max(0.15 * Math.abs(jax.orig), 0.5);
  const gained = delta > Math.max(0.15 * Math.abs(jax.orig), 0.5);
  const badgeCol = dropped ? PAL.rose : gained ? PAL.teal : PAL.slate;
  return (
    <div className="hackatari-preview-bar">
      <div className="hackatari-preview-frames">
        <div className="hackatari-preview-frame-box">
          <img src={jax.origImg} alt={`${jax.game} original JAXAtari frame`} className="hackatari-frame-img" loading="lazy" />
          <span>Original</span>
        </div>
        <span className="hackatari-pair-arrow" aria-hidden="true">→</span>
        <div className="hackatari-preview-frame-box">
          <img src={jax.modImg} alt={`${jax.game} ${jax.mod} JAXAtari frame`} className="hackatari-frame-img" loading="lazy" />
          <span>{jax.mod}</span>
        </div>
      </div>
      <div style={{ flex: '1 1 240px', fontSize: 12, lineHeight: 1.5 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, marginBottom: 3 }}>
          <strong style={{ color: 'var(--text)', fontSize: 12.6 }}>{title}</strong>
          <span
            style={{
              fontSize: 10,
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              padding: '1px 6px',
              borderRadius: 3,
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              color: badgeCol,
            }}
          >
            JAXAtari PPO: {fmtMeanStd(jax.orig, jax.origStd)} → {fmtMeanStd(jax.modScore, jax.modStd)}
          </span>
        </div>
        {subtitle && <div style={{ color: 'var(--text-muted)', fontSize: 11.6 }}>{subtitle}</div>}
        {extra && <div style={{ color: 'var(--text)', fontSize: 11.4, marginTop: 3 }}>{extra}</div>}
      </div>
    </div>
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
    const fwHuman = { o: 17.74 / 29.6, oLo: 12 / 29.6, oHi: 22 / 29.6, v: (35.83 - 0.53) / 29.6, vLo: (32 - 0.53) / 29.6, vHi: (39 - 0.53) / 29.6 };
    const fwMeanO = PARADOX_PIXEL_AGENTS.reduce((s, a) => s + a.fwOrig, 0) / 6;
    const fwMeanV = PARADOX_PIXEL_AGENTS.reduce((s, a) => s + a.fwVar, 0) / 6;
    const fwSdO = calcStd(PARADOX_PIXEL_AGENTS.map((a) => a.fwOrig));
    const fwSdV = calcStd(PARADOX_PIXEL_AGENTS.map((a) => a.fwVar));
    const fwMean = { o: fwMeanO, oLo: Math.max(0, fwMeanO - fwSdO), oHi: fwMeanO + fwSdO, v: fwMeanV, vLo: Math.max(0, fwMeanV - fwSdV), vHi: fwMeanV + fwSdV, sdO: fwSdO, sdV: fwSdV };

    const kaHuman = { o: 459.97 / 2983, oLo: 200 / 2983, oHi: 791 / 2983, v: 2431.48 / 2983, vLo: 1616 / 2983, vHi: 3414 / 2983 };
    const kaMeanO = PARADOX_PIXEL_AGENTS.reduce((s, a) => s + a.kaOrig, 0) / 6;
    const kaMeanV = PARADOX_PIXEL_AGENTS.reduce((s, a) => s + a.kaVar, 0) / 6;
    const kaSdO = calcStd(PARADOX_PIXEL_AGENTS.map((a) => a.kaOrig));
    const kaSdV = calcStd(PARADOX_PIXEL_AGENTS.map((a) => a.kaVar));
    const kaMean = { o: kaMeanO, oLo: Math.max(0, kaMeanO - kaSdO), oHi: kaMeanO + kaSdO, v: kaMeanV, vLo: Math.max(0, kaMeanV - kaSdV), vHi: kaMeanV + kaSdV, sdO: kaSdO, sdV: kaSdV };
    const jaxFw = JAXATARI_PPO_REPRO.freeway;
    const jaxKa = JAXATARI_PPO_REPRO.kangaroo;

    const drawSlope = (x0, title, sub, yMax, ticks, human, mean, fieldO, fieldV) => {
      const pW = 335;
      const pH = 205;
      const top = 46;
      const bot = top + pH;
      const xL = x0 + 90;
      const xR = x0 + pW - 42;
      const yPos = (val) => bot - (Math.max(0, Math.min(yMax, val)) / yMax) * pH;
      return (
        <g>
          <text x={x0 + pW / 2 + 18} y={20} textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700">
            {title}
          </text>
          <text x={x0 + pW / 2 + 18} y={35} textAnchor="middle" fill="var(--text-muted)" fontSize="10.2">
            {sub}
          </text>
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
          <text x={xL} y={bot + 18} textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontWeight="600">
            Original
          </text>
          <text x={xR} y={bot + 18} textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontWeight="600">
            Simplification
          </text>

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

          {/* 6-agent across-agent ±1σ whiskers */}
          <g stroke={PAL.rose} strokeWidth="1.5" strokeOpacity="0.72">
            <line x1={xL - 3} y1={yPos(mean.oHi)} x2={xL - 3} y2={yPos(mean.oLo)} />
            <line x1={xL - 6} y1={yPos(mean.oHi)} x2={xL} y2={yPos(mean.oHi)} />
            <line x1={xL - 6} y1={yPos(mean.oLo)} x2={xL} y2={yPos(mean.oLo)} />
            <line x1={xR + 3} y1={yPos(mean.vHi)} x2={xR + 3} y2={yPos(mean.vLo)} />
            <line x1={xR} y1={yPos(mean.vHi)} x2={xR + 6} y2={yPos(mean.vHi)} />
            <line x1={xR} y1={yPos(mean.vLo)} x2={xR + 6} y2={yPos(mean.vLo)} />
          </g>

          <line x1={xL} y1={yPos(mean.o)} x2={xR} y2={yPos(mean.v)} stroke={PAL.rose} strokeWidth="3.2" />
          <circle cx={xL} cy={yPos(mean.o)} r="5.5" fill={PAL.rose} stroke="var(--bg-elevated)" strokeWidth="1.5" />
          <circle cx={xR} cy={yPos(mean.v)} r="5.5" fill={PAL.rose} stroke="var(--bg-elevated)" strokeWidth="1.5" />
          <text x={xL - 10} y={yPos(mean.o) + 4} textAnchor="end" fill={PAL.rose} fontSize="10.2" fontWeight="700">
            {mean.o.toFixed(2)}±{mean.sdO.toFixed(2)}
          </text>
          <text x={xR + 10} y={yPos(mean.v) + 4} textAnchor="start" fill={PAL.rose} fontSize="10.2" fontWeight="700">
            {mean.v.toFixed(2)}±{mean.sdV.toFixed(2)}
          </text>

          {/* Human 95% CI whiskers (converted from ED Table 1 CIs) */}
          <g stroke={PAL.cobalt} strokeWidth="1.6" strokeOpacity="0.82">
            <line x1={xL + 3} y1={yPos(human.oHi)} x2={xL + 3} y2={yPos(human.oLo)} />
            <line x1={xL} y1={yPos(human.oHi)} x2={xL + 6} y2={yPos(human.oHi)} />
            <line x1={xL} y1={yPos(human.oLo)} x2={xL + 6} y2={yPos(human.oLo)} />
            <line x1={xR - 3} y1={yPos(human.vHi)} x2={xR - 3} y2={yPos(human.vLo)} />
            <line x1={xR - 6} y1={yPos(human.vHi)} x2={xR} y2={yPos(human.vHi)} />
            <line x1={xR - 6} y1={yPos(human.vLo)} x2={xR} y2={yPos(human.vLo)} />
          </g>

          <line x1={xL} y1={yPos(human.o)} x2={xR} y2={yPos(human.v)} stroke={PAL.cobalt} strokeWidth="3.2" />
          <circle cx={xL} cy={yPos(human.o)} r="5.5" fill={PAL.cobalt} stroke="var(--bg-elevated)" strokeWidth="1.5" />
          <circle cx={xR} cy={yPos(human.v)} r="5.5" fill={PAL.cobalt} stroke="var(--bg-elevated)" strokeWidth="1.5" />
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
        {/* Concrete JAXAtari Original vs Mod Visual Strip */}
        <div className="hackatari-example-banner">
          <div className="hackatari-example-card">
            <div className="hackatari-pair-thumbs">
              <div className="hackatari-pair-thumb">
                <img src="/images/blogs/hackatari/freeway_orig.png" alt="Freeway original in JAXAtari" className="hackatari-frame-img" loading="lazy" />
                <span>Original</span>
              </div>
              <span className="hackatari-pair-arrow" aria-hidden="true">→</span>
              <div className="hackatari-pair-thumb">
                <img src="/images/blogs/hackatari/freeway_mod.png" alt="Freeway static_cars in JAXAtari" className="hackatari-frame-img" loading="lazy" />
                <span>static_cars</span>
              </div>
            </div>
            <div style={{ fontSize: 11.4, lineHeight: 1.45 }}>
              <strong style={{ color: 'var(--text)' }}>Freeway · stop all cars</strong>
              <div style={{ color: 'var(--text-muted)' }}>Humans: <strong style={{ color: PAL.cobalt }}>17.7 [12–22] → 35.8 [32–39]</strong> · ALE PPO: <strong style={{ color: PAL.rose }}>31 → 7.6 [0–20]</strong></div>
              <div style={{ color: 'var(--text-muted)', fontSize: 10.6 }}>JAXAtari PPO repro (8 eps): <strong>{fmtMeanStd(jaxFw.orig, jaxFw.origStd)} → {fmtMeanStd(jaxFw.modScore, jaxFw.modStd)}</strong></div>
            </div>
          </div>
          <div className="hackatari-example-card">
            <div className="hackatari-pair-thumbs">
              <div className="hackatari-pair-thumb">
                <img src="/images/blogs/hackatari/kangaroo_orig.png" alt="Kangaroo original in JAXAtari" className="hackatari-frame-img" loading="lazy" />
                <span>Original</span>
              </div>
              <span className="hackatari-pair-arrow" aria-hidden="true">→</span>
              <div className="hackatari-pair-thumb">
                <img src="/images/blogs/hackatari/kangaroo_mod.png" alt="Kangaroo no_danger in JAXAtari" className="hackatari-frame-img" loading="lazy" />
                <span>no_danger</span>
              </div>
            </div>
            <div style={{ fontSize: 11.4, lineHeight: 1.45 }}>
              <strong style={{ color: 'var(--text)' }}>Kangaroo · no danger</strong>
              <div style={{ color: 'var(--text-muted)' }}>Humans: <strong style={{ color: PAL.cobalt }}>460 [200–791] → 2,431 [1.6k–3.4k]</strong> · ALE PPO: <strong style={{ color: PAL.rose }}>13.5k → 0</strong></div>
              <div style={{ color: 'var(--text-muted)', fontSize: 10.6 }}>JAXAtari PPO repro (8 eps): <strong>{fmtMeanStd(jaxKa.orig, jaxKa.origStd)} → {fmtMeanStd(jaxKa.modScore, jaxKa.modStd)}</strong></div>
            </div>
          </div>
        </div>

        <div className="sci-chart-controls" style={{ marginBottom: 8 }}>
          <button
            type="button"
            className={`sci-chart-tab ${showIndividual ? 'is-active' : ''}`}
            onClick={() => setShowIndividual((v) => !v)}
          >
            {showIndividual ? 'Hide' : 'Show'} 6 Individual Pixel Agents
          </button>
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)', marginLeft: 8 }}>
            Hover any grey line to inspect DQN / C51 / PPO / i-DQN / MDQN / PPO-ResNet trajectories
          </span>
        </div>
        <svg
          viewBox="0 0 780 282"
          className="sci-chart-svg"
          style={{ touchAction: 'pan-y' }}
          role="img"
          aria-label="Simplification Paradox in Freeway and Kangaroo comparing human players against 6 pixel RL agents"
        >
          <text x={15} y={148} transform="rotate(-90 15 148)" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontWeight="600">
            Human-Normalized Score (HNS)
          </text>
          {drawSlope(18, 'a · Freeway (stop all cars)', 'Dynamics simplification · cars frozen', 1.4, [0, 0.5, 1.0], fwHuman, fwMean, 'fwOrig', 'fwVar')}
          <line x1={392} y1={16} x2={392} y2={268} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
          {drawSlope(404, 'b · Kangaroo (no danger)', 'Reward simplification · monkeys removed', 4.9, [0, 1, 2, 3, 4], kaHuman, kaMean, 'kaOrig', 'kaVar')}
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
        ex: 'Freeway → Freeway',
        trainImg: '/images/blogs/hackatari/freeway_orig.png',
        testImg: '/images/blogs/hackatari/freeway_orig.png',
        trainLbl: 'Freeway',
        testLbl: 'Same env',
        sub: 'Train = Test (hides shortcuts)',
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
        ex: 'Freeway → static_cars',
        trainImg: '/images/blogs/hackatari/freeway_orig.png',
        testImg: '/images/blogs/hackatari/freeway_mod.png',
        trainLbl: 'Original',
        testLbl: 'static_cars',
        sub: 'Strictly easier · isolates cue η',
      },
      {
        id: 'id',
        title: 'In-Distribution',
        eqEl: (
          <>
            𝔼[J<tspan dy="3" fontSize="8.5">test</tspan><tspan dy="-3">] = 𝔼[J</tspan><tspan dy="3" fontSize="8.5">train</tspan><tspan dy="-3">]</tspan>
          </>
        ),
        ex: 'MsPacman Maze 1 → 2',
        trainImg: '/images/blogs/hackatari/mspacman_orig.png',
        testImg: '/images/blogs/hackatari/mspacman_mod.png',
        trainLbl: 'Maze 1',
        testLbl: 'Maze 2',
        sub: 'Unseen level, same family',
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
        trainImg: '/images/blogs/hackatari/spaceinvaders_orig.png',
        testImg: '/images/blogs/hackatari/galaxian_orig.png',
        trainLbl: 'SpaceInv.',
        testLbl: 'Galaxian',
        sub: 'Different game · difficulty ?',
      },
    ];
    return (
      <div>
        <svg
          viewBox="0 0 800 242"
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
                  y={10}
                  width={w}
                  height={222}
                  rx="8"
                  fill={isTps ? 'rgba(37, 99, 235, 0.06)' : 'var(--bg-subtle)'}
                  stroke={isSel ? PAL.cobalt : isTps ? PAL.sky : 'var(--border)'}
                  strokeWidth={isSel ? 2.2 : 1.2}
                />
                {r.badge && (
                  <g>
                    <rect x={x + 54} y={18} width={76} height={16} rx="8" fill={PAL.cobalt} />
                    <text x={x + 92} y={29} textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700">
                      {r.badge}
                    </text>
                  </g>
                )}
                <text x={x + w / 2} y={r.badge ? 50 : 38} textAnchor="middle" fill={isTps ? PAL.cobalt : 'var(--text)'} fontSize="11.2" fontWeight="700">
                  {r.title}
                </text>

                {/* Mini (Task, Nuisance) plane diagram */}
                <g transform={`translate(${x + 24}, 64)`}>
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
                <rect x={x + 18} y={182} width={w - 36} height={28} rx="5" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
                <text x={x + w / 2} y={200} textAnchor="middle" fill={isTps ? PAL.cobalt : 'var(--text)'} fontSize="11.5" fontWeight="700" fontFamily="serif">
                  {r.eqEl}
                </text>
                <text x={x + w / 2} y={224} textAnchor="middle" fill="var(--text-muted)" fontSize="9.3" fontWeight="600">
                  {r.ex}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Concrete JAXAtari Extracted Frames for all 4 Evaluation Regimes */}
        <div className="hackatari-regime-examples">
          {regimes.map((r) => {
            const isSel = activeRegime === r.id;
            return (
              <div
                key={r.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveRegime(r.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveRegime(r.id);
                }}
                className={`hackatari-regime-ex-card ${isSel ? 'is-active' : ''}`}
              >
                <div style={{ fontSize: 10.2, fontWeight: 700, color: r.id === 'tps' ? PAL.cobalt : 'var(--text)', marginBottom: 5, textAlign: 'center' }}>
                  {r.ex}
                </div>
                <div className="hackatari-regime-ex-frames">
                  <div style={{ textAlign: 'center' }}>
                    <img src={r.trainImg} alt={`${r.title} train frame (${r.trainLbl})`} className="hackatari-frame-img" loading="lazy" />
                    <span style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{r.trainLbl}</span>
                  </div>
                  <span className="hackatari-pair-arrow" aria-hidden="true">→</span>
                  <div style={{ textAlign: 'center' }}>
                    <img src={r.testImg} alt={`${r.title} test frame (${r.testLbl})`} className="hackatari-frame-img" loading="lazy" />
                    <span style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{r.testLbl}</span>
                  </div>
                </div>
                <div style={{ fontSize: 9.5, color: 'var(--text-muted)', textAlign: 'center', marginTop: 4 }}>
                  {r.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderCausal = () => {
    const isShortcut = causalMode === 'shortcut';
    const concreteEta = {
      visual: {
        gameId: 'boxing',
        title: 'Visual η · Boxing (color_player_red)',
        subtitleEl: (
          <>
            <span className="math-sym">𝒞</span> = boxer positions, punch reach, knockout score · <span className="math-sym">𝒩</span> = player sprite palette (white → red)
          </>
        ),
        etaDesc: 'η recolors player sprite only — hitboxes & rules untouched',
        svgNoteEl: (
          <>
            η alters sprite palette in 𝒩 (Boxing: red boxer)
          </>
        ),
      },
      dynamics: {
        gameId: 'freeway',
        title: 'Dynamics η · Freeway (static_cars)',
        subtitleEl: (
          <>
            <span className="math-sym">𝒞</span> = chicken lane position &amp; crossing goal · <span className="math-sym">𝒩</span> = traffic timing &amp; car speeds <span className="math-sym"><i>P</i><sub>𝒩</sub></span>
          </>
        ),
        etaDesc: 'η freezes all 10 cars off-lane — crossing becomes trivial',
        svgNoteEl: (
          <>
            η alters hazard dynamics P<tspan dy="2.5" fontSize="7.2">𝒩</tspan><tspan dy="-2.5"> (Freeway: stop all cars)</tspan>
          </>
        ),
      },
      reward: {
        gameId: 'kangaroo',
        title: 'Reward η · Kangaroo (no_danger)',
        subtitleEl: (
          <>
            <span className="math-sym">𝒞</span> = climbing ladders to rescue the joey · <span className="math-sym">𝒩</span> = monkey spawning &amp; bonus points <span className="math-sym"><i>r</i><sub>𝒩</sub></span>
          </>
        ),
        etaDesc: 'η removes monkeys & punching points — joey rescue untouched',
        svgNoteEl: (
          <>
            η removes nuisance points r<tspan dy="2.5" fontSize="7.2">𝒩</tspan><tspan dy="-2.5"> (Kangaroo: no monkeys)</tspan>
          </>
        ),
      },
    };
    const activeEx = concreteEta[interventionKind];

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
          viewBox="0 0 800 292"
          className="sci-chart-svg"
          style={{ touchAction: 'pan-y' }}
          role="img"
          aria-label="Causal graph of task-relevant variables C, nuisance factors N, and intervention eta"
        >
          <defs>
            <marker id="hc-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill={PAL.teal} />
            </marker>
            <marker id="hc-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill={PAL.amber} />
            </marker>
            <marker id="hc-arr-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill={PAL.rose} />
            </marker>
            <marker id="hc-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill={PAL.slate} />
            </marker>
          </defs>

          {/* Left panel: Two-timestep causal graph */}
          <rect x="14" y="12" width="504" height="268" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="266" y="31" textAnchor="middle" fill="var(--text)" fontSize="11.8" fontWeight="700">
            a · Game as a Two-Timestep Causal Graph (R<tspan dy="3" fontSize="8">t</tspan><tspan dy="-3"> = r</tspan><tspan dy="3" fontSize="8">𝒞,t</tspan><tspan dy="-3"> + r</tspan><tspan dy="3" fontSize="8">𝒩,t</tspan><tspan dy="-3">)</tspan>
          </text>

          {/* Dashed State containers */}
          <rect x="48" y="64" width="68" height="160" rx="14" fill="none" stroke="var(--border-strong)" strokeWidth="1.1" strokeDasharray="4 3" />
          <text x="82" y="59" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontWeight="600">
            State s<tspan dy="2.5" fontSize="7.5">t</tspan>
          </text>
          <rect x="304" y="64" width="68" height="160" rx="14" fill="none" stroke="var(--border-strong)" strokeWidth="1.1" strokeDasharray="4 3" />
          <text x="338" y="59" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontWeight="600">
            State s<tspan dy="2.5" fontSize="7.5">t+1</tspan>
          </text>

          {/* Edges (all cleanly routed with exact circle boundary offsets and SVG markers) */}
          {/* C_t -> C_{t+1} */}
          <line x1="103" y1="96" x2="314" y2="96" stroke={PAL.teal} strokeWidth="2.1" markerEnd="url(#hc-arr-teal)" />
          <rect x="228" y="74" width="84" height="16" rx="3" fill="var(--bg-subtle)" />
          <text x="270" y="85" textAnchor="middle" fill={PAL.teal} fontSize="9.2" fontWeight="700">
            P<tspan dy="2.5" fontSize="7.2">𝒞</tspan><tspan dy="-2.5"> (preserved)</tspan>
          </text>

          {/* N_t -> N_{t+1} */}
          <line x1="103" y1="194" x2="314" y2="194" stroke={PAL.amber} strokeWidth="2.1" strokeDasharray={interventionKind === 'dynamics' ? '5 3' : 'none'} markerEnd="url(#hc-arr-amber)" />
          <rect x="228" y="201" width="86" height="16" rx="3" fill="var(--bg-subtle)" />
          <text x="271" y="212" textAnchor="middle" fill={PAL.amber} fontSize="9.2" fontWeight="700">
            Nuisance P<tspan dy="-3" fontSize="7.2">η</tspan><tspan dy="5.5" dx="-3.5" fontSize="7.2">𝒩</tspan>
          </text>

          {/* C_t -> r_C (curved upper-left, zero crossings) */}
          <path d="M 96 80 Q 134 52 186 52" fill="none" stroke={PAL.teal} strokeWidth="1.6" markerEnd="url(#hc-arr-teal)" />
          {/* A_t -> r_C (curves slightly left of center, never touching P_C label!) */}
          <path d="M 199 128 Q 176 94 196 71" fill="none" stroke={PAL.teal} strokeWidth="1.6" markerEnd="url(#hc-arr-teal)" />

          {/* N_t -> r_N (curved lower-left, zero crossings) */}
          <path d="M 96 210 Q 134 242 186 242" fill="none" stroke={PAL.amber} strokeWidth="1.6" markerEnd="url(#hc-arr-amber)" />
          {/* A_t -> r_N (curves slightly left of center, never touching P_N label!) */}
          <path d="M 199 162 Q 176 196 196 221" fill="none" stroke={PAL.amber} strokeWidth="1.6" markerEnd="url(#hc-arr-amber)" />

          {/* C_t -> A_t */}
          <line x1="101" y1="103" x2="189" y2="137" stroke={PAL.teal} strokeWidth={!isShortcut ? 3.0 : 1.7} markerEnd="url(#hc-arr-teal)" />

          {/* N_t -> A_t (Shortcut edge!) */}
          <line
            x1="101"
            y1="187"
            x2="189"
            y2="153"
            stroke={isShortcut ? PAL.rose : 'var(--border-strong)'}
            strokeWidth={isShortcut ? 3.0 : 1.2}
            strokeDasharray="5 3"
            markerEnd={isShortcut ? 'url(#hc-arr-rose)' : undefined}
          />
          {isShortcut && (
            <g>
              <rect x="112" y="167" width="54" height="15" rx="3" fill="var(--bg-elevated)" stroke="rgba(225,29,72,0.35)" strokeWidth="0.8" />
              <text x="139" y="177.5" textAnchor="middle" fill={PAL.rose} fontSize="8.8" fontWeight="700">
                Shortcut!
              </text>
            </g>
          )}

          {/* A_t -> C_{t+1} */}
          <line x1="228" y1="138" x2="316" y2="104" stroke={PAL.slate} strokeWidth="1.7" markerEnd="url(#hc-arr-muted)" />

          {/* Intervention η badges pointing strictly into N_t and N_{t+1} */}
          <rect x="24" y="239" width="30" height="22" rx="4" fill={PAL.amber} />
          <text x="39" y="254" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="700" fontStyle="italic">η</text>
          <line x1="54" y1="242" x2="70" y2="216" stroke={PAL.amber} strokeWidth="2" markerEnd="url(#hc-arr-amber)" />

          <rect x="278" y="239" width="30" height="22" rx="4" fill={PAL.amber} />
          <text x="293" y="254" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="700" fontStyle="italic">η</text>
          <line x1="308" y1="242" x2="324" y2="216" stroke={PAL.amber} strokeWidth="2" markerEnd="url(#hc-arr-amber)" />

          {/* Nodes (drawn on top of arrows, using explicit light/dark safe var(--bg-elevated) fills!) */}
          <circle cx="82" cy="96" r="19" fill="var(--bg-elevated)" stroke={PAL.teal} strokeWidth="2.2" />
          <circle cx="82" cy="96" r="19" fill="rgba(13,148,136,0.14)" />
          <text x="82" y="100" textAnchor="middle" fill={PAL.teal} fontSize="12.5" fontWeight="700">
            𝒞<tspan dy="3" fontSize="8">t</tspan>
          </text>

          <circle cx="82" cy="194" r="19" fill="var(--bg-elevated)" stroke={PAL.amber} strokeWidth="2.2" />
          <circle cx="82" cy="194" r="19" fill="rgba(217,119,6,0.14)" />
          <text x="82" y="198" textAnchor="middle" fill={PAL.amber} fontSize="12.5" fontWeight="700">
            𝒩<tspan dy="3" fontSize="8">t</tspan>
          </text>

          <circle cx="208" cy="145" r="18" fill="var(--bg-elevated)" stroke={isShortcut ? PAL.rose : PAL.teal} strokeWidth="2.2" />
          <text x="208" y="149" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">
            A<tspan dy="3" fontSize="8">t</tspan>
          </text>

          <circle cx="208" cy="52" r="16" fill="var(--bg-elevated)" stroke={PAL.teal} strokeWidth="1.8" />
          <circle cx="208" cy="52" r="16" fill="rgba(13,148,136,0.12)" />
          <text x="208" y="56" textAnchor="middle" fill={PAL.teal} fontSize="11" fontWeight="700">
            r<tspan dy="3" fontSize="7.8">𝒞</tspan>
          </text>

          <circle cx="208" cy="242" r="16" fill="var(--bg-elevated)" stroke={interventionKind === 'reward' ? PAL.rose : PAL.amber} strokeWidth="1.8" />
          <circle cx="208" cy="242" r="16" fill={interventionKind === 'reward' ? 'rgba(225,29,72,0.14)' : 'rgba(217,119,6,0.12)'} />
          <text x="208" y="246" textAnchor="middle" fill={interventionKind === 'reward' ? PAL.rose : PAL.amber} fontSize="11" fontWeight="700">
            r<tspan dy="-3" fontSize="7.4">η</tspan><tspan dy="5.5" dx="-3.5" fontSize="7.4">𝒩</tspan>
          </text>

          <circle cx="338" cy="96" r="19" fill="var(--bg-elevated)" stroke={PAL.teal} strokeWidth="2.2" />
          <circle cx="338" cy="96" r="19" fill="rgba(13,148,136,0.14)" />
          <text x="338" y="100" textAnchor="middle" fill={PAL.teal} fontSize="11.5" fontWeight="700">
            𝒞<tspan dy="3" fontSize="7.5">t+1</tspan>
          </text>

          <circle cx="338" cy="194" r="19" fill="var(--bg-elevated)" stroke={PAL.amber} strokeWidth="2.2" />
          <circle cx="338" cy="194" r="19" fill="rgba(217,119,6,0.14)" />
          <text x="338" y="198" textAnchor="middle" fill={PAL.amber} fontSize="11.5" fontWeight="700">
            𝒩<tspan dy="3" fontSize="7.5">t+1</tspan>
          </text>

          {/* Right annotation inside panel a */}
          <rect x="386" y="114" width="120" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
          <text x="446" y="135" textAnchor="middle" fill="var(--text-muted)" fontSize="9.4" fontWeight="600">
            Intervention η acts
          </text>
          <text x="446" y="151" textAnchor="middle" fill={PAL.amber} fontSize="10" fontWeight="700">
            strictly on 𝒩 only
          </text>
          <text x="446" y="170" textAnchor="middle" fill={PAL.teal} fontSize="9" fontWeight="600">
            𝒞, P<tspan dy="2.5" fontSize="7">𝒞</tspan><tspan dy="-2.5">, r</tspan><tspan dy="2.5" fontSize="7">𝒞</tspan><tspan dy="-2.5"> intact</tspan>
          </text>

          {/* Right Panel: What η reveals (Fig. 3b) */}
          <rect x="530" y="12" width="256" height="268" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="658" y="31" textAnchor="middle" fill="var(--text)" fontSize="11.8" fontWeight="700">
            b · What Intervention η Reveals
          </text>
          <line x1="566" y1="220" x2="764" y2="220" stroke="var(--text-muted)" strokeWidth="1.3" />
          <line x1="566" y1="220" x2="566" y2="62" stroke="var(--text-muted)" strokeWidth="1.3" />
          <text x="552" y="140" transform="rotate(-90 552 140)" textAnchor="middle" fill="var(--text-muted)" fontSize="10">
            Task Return J<tspan dy="-3" fontSize="7.5">T</tspan>
          </text>
          <text x="600" y="237" textAnchor="middle" fill="var(--text-muted)" fontSize="10.2" fontWeight="600">
            M (Orig)
          </text>
          <text x="734" y="237" textAnchor="middle" fill="var(--text-muted)" fontSize="10.2" fontWeight="600">
            M<tspan dy="-3.5" fontSize="8">η</tspan><tspan dy="3.5"> (Simp)</tspan>
          </text>
          <line x1="600" y1="112" x2="734" y2="82" stroke={PAL.teal} strokeWidth={!isShortcut ? 3.5 : 1.8} opacity={!isShortcut ? 1 : 0.42} />
          <circle cx="600" cy="112" r="5" fill={PAL.teal} />
          <circle cx="734" cy="82" r="5" fill={PAL.teal} />
          <text x="668" y="73" textAnchor="middle" fill={PAL.teal} fontSize="9.8" fontWeight="700">
            Aligned (keeps / gains)
          </text>
          <line x1="600" y1="116" x2="734" y2="192" stroke={PAL.rose} strokeWidth={isShortcut ? 3.5 : 1.8} strokeDasharray="5 3" opacity={isShortcut ? 1 : 0.42} />
          <circle cx="600" cy="116" r="5" fill={PAL.rose} />
          <circle cx="734" cy="192" r="5" fill={PAL.rose} />
          <text x="668" y="205" textAnchor="middle" fill={PAL.rose} fontSize="9.8" fontWeight="700">
            Shortcut (drops Δ &lt; 0)
          </text>
          <text x="658" y="264" textAnchor="middle" fill="var(--text-muted)" fontSize="9.2">
            {activeEx.svgNoteEl}
          </text>
        </svg>

        {/* Concrete JAXAtari Game Example synced to the selected η family */}
        <JaxPairPreview
          gameId={activeEx.gameId}
          title={activeEx.title}
          subtitle={activeEx.subtitleEl}
          extra={activeEx.etaDesc}
        />
      </div>
    );
  };

  const activeAg = PARADOX_PIXEL_AGENTS.find((a) => a.key === hoverAgent);
  const activeAgFw = activeAg ? AGENT_SCORES[activeAg.key]?.data?.freeway : null;
  const activeAgKa = activeAg ? AGENT_SCORES[activeAg.key]?.data?.kangaroo : null;
  const regimeNotes = {
    singleton: (
      <>
        Singleton (Freeway → Freeway): Train = Test, so <span className="math-sym"><i>J</i><sub>test</sub> = <i>J</i><sub>train</sub></span> cannot tell apart a policy that understands traffic from one exploiting pixel regularities.
      </>
    ),
    tps: (
      <>
        Task-Preserving Simplification (Freeway → static_cars): One named intervention <span className="math-sym"><i>η</i></span> on nuisance factors <span className="math-sym">𝒩</span> verified no harder fixes <span className="math-sym"><i>J</i><sup>T</sup><sub>test</sub> ≥ <i>J</i><sup>T</sup><sub>train</sub></span> in advance — any drop isolates the exact shortcut cue.
      </>
    ),
    id: (
      <>
        In-Distribution (MsPacman Maze 1 → Maze 2): Tests unseen levels from the same family; catches level memorization, yet misses shortcuts shared across all training levels.
      </>
    ),
    ood: (
      <>
        Out-of-Distribution (SpaceInvaders → Galaxian): Test difficulty is unknown, so a score drop cannot be separated from a harder game.
      </>
    ),
  };

  const readout =
    tab === 'paradox'
      ? activeAg
        ? `${activeAg.label}: Freeway (stop all cars) ${activeAg.fwRaw}${activeAgFw ? ` (95% CI [${activeAgFw[2]}] → [${activeAgFw[3]}])` : ''} · Kangaroo (no danger) ${activeAg.kaRaw}${activeAgKa ? ` (95% CI [${activeAgKa[2]}] → [${activeAgKa[3]}])` : ''}. Humans: Freeway 17.7 [12–22] → 35.8 [32–39], Kangaroo 460 [200–791] → 2,431 [1,616–3,414].`
        : 'The Simplification Paradox (Fig. 1): vertical whiskers show Human 95% CIs (cobalt) and 6-agent across-method ±1σ spread (rose). Human players climb sharply while 6 pixel RL agents collapse toward random play.'
      : tab === 'regimes'
        ? regimeNotes[activeRegime]
        : causalMode === 'shortcut'
          ? (
            <>
              Shortcut policy (<span className="math-sym"><i>π</i>(<i>A</i><sub>t</sub> | 𝒞<sub>t</sub>, 𝒩<sub>t</sub>) ≠ <i>π</i>(<i>A</i><sub>t</sub> | 𝒞<sub>t</sub>)</span>): gradient descent latches onto nuisance cues <span className="math-sym">𝒩</span> (car timing, sprite color, bonus points). Intervening via <span className="math-sym"><i>η</i></span> leaves <span className="math-sym">𝒞</span> untouched yet collapses return.
            </>
          )
          : (
            <>
              Aligned policy <span className="math-sym"><i>π</i>(<i>A</i><sub>t</sub> | 𝒞<sub>t</sub>)</span>: acts strictly on task-relevant state <span className="math-sym">𝒞</span> (open road ahead, joey location). Intervening on nuisance factors <span className="math-sym">𝒩</span> via <span className="math-sym"><i>η</i></span> preserves or raises task return <span className="math-sym"><i>J</i><sup>T</sup></span>.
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
      subtitle="Every tab pairs formal analysis with concrete JAXAtari game/mod frames: human-vs-agent divergence (Fig. 1), the four evaluation regimes (Fig. 2), and the causal intervention graph η (Fig. 3)."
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
  const [selectedId, setSelectedId] = useState('freeway');

  const verdictCol = (v) => (v === 'easier' ? PAL.sky : v === 'harder' ? PAL.rose : PAL.slate);
  const active = HUMAN_STUDY_15.find((d) => d.id === selectedId) || HUMAN_STUDY_15[2];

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
        <text x={padL + plotW - 10} y={padT + 13 * rowH + 10} textAnchor="end" fill={PAL.sky} fontSize="9.8" fontWeight="700">
          Test Set ℋ (14 No-Harder Variants)
        </text>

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
        <text x={padL + plotW / 2} y={14} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontWeight="600">
          Posterior Mean &amp; 95% HDI Effect on Standardized Human Score (s.d. · hover/click any row to see JAXAtari frames)
        </text>

        {HUMAN_STUDY_15.map((d, idx) => {
          const y = padT + idx * rowH + rowH / 2;
          const isSel = selectedId === d.id;
          const col = verdictCol(d.verdict);
          return (
            <g
              key={d.id}
              onMouseEnter={() => setSelectedId(d.id)}
              onClick={() => setSelectedId(d.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect x={0} y={y - rowH / 2} width={W} height={rowH} fill={isSel ? 'var(--accent-soft)' : 'transparent'} opacity={isSel ? 0.9 : 0} />
              <text x={padL - 10} y={y + 3.5} textAnchor="end" fill={isSel ? 'var(--text)' : 'var(--text-muted)'} fontSize="10.3" fontWeight={isSel ? '700' : '500'}>
                {d.game} ({d.variant})
              </text>
              <line x1={xPos(d.lo)} y1={y} x2={xPos(d.hi)} y2={y} stroke={col} strokeWidth={isSel ? 3.2 : 2.2} strokeLinecap="round" />
              <circle cx={xPos(d.mean)} cy={y} r={isSel ? 5.2 : 4.2} fill={col} stroke="var(--bg-elevated)" strokeWidth="1.2" />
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
        <text x={padL + plotW / 2} y={14} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontWeight="600">
          Zero-Shot First Episode vs. All Episodes on Variant (s.d. change · Pearson r = 0.93 excl. Riverraid)
        </text>
        {HUMAN_STUDY_15.map((d, idx) => {
          const cx = padL + idx * colW + colW / 2;
          const col = verdictCol(d.verdict);
          const isSel = selectedId === d.id;
          const y0 = yPos(0);
          const y1 = yPos(d.firstEp);
          const y2 = yPos(d.allEps);
          return (
            <g
              key={d.id}
              onMouseEnter={() => setSelectedId(d.id)}
              onClick={() => setSelectedId(d.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect x={cx - colW / 2 + 1} y={padT} width={colW - 2} height={plotH} fill={isSel ? 'var(--accent-soft)' : 'transparent'} opacity="0.65" />
              <rect x={cx - barW - 1} y={Math.min(y0, y1)} width={barW} height={Math.max(2, Math.abs(y1 - y0))} rx="2" fill={col} opacity={isSel ? 1 : 0.9} />
              <rect x={cx + 1} y={Math.min(y0, y2)} width={barW} height={Math.max(2, Math.abs(y2 - y0))} rx="2" fill="none" stroke={col} strokeWidth="1.8" />
              <text
                x={cx}
                y={padT + plotH + 9}
                transform={`rotate(-52 ${cx} ${padT + plotH + 9})`}
                textAnchor="end"
                fill={isSel ? 'var(--text)' : 'var(--text-muted)'}
                fontSize="9.3"
                fontWeight={isSel ? '700' : '500'}
              >
                {d.game}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  const readout = `${active.game} (${active.variant} · ${active.family}, ${active.verdict.toUpperCase()}): Posterior ${active.mean >= 0 ? '+' : ''}${active.mean.toFixed(2)} s.d. [${active.lo >= 0 ? '+' : ''}${active.lo.toFixed(2)}, ${active.hi >= 0 ? '+' : ''}${active.hi.toFixed(2)}] · Human raw ${active.humanOrig.toLocaleString()} → ${active.humanVar.toLocaleString()} · Zero-shot 1st ep ${active.firstEp >= 0 ? '+' : ''}${active.firstEp.toFixed(2)} vs. All ${active.allEps >= 0 ? '+' : ''}${active.allEps.toFixed(2)} s.d.`;

  return (
    <ChartCard
      title="Figure 2 · Human Validation Study (N = 128 Participants, 2,923 Episodes)"
      subtitle="Hover or click any of the 15 variants to inspect its concrete Original → Modded JAXAtari frames alongside human study gains (Fig. 4 & Extended Data Fig. 2)."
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
      <JaxPairPreview
        gameId={active.id}
        title={`${active.game} · ${active.variant} (${active.verdict.toUpperCase()})`}
        subtitle={active.desc}
        extra={`Human study (N = 128): ${active.humanOrig.toLocaleString()} → ${active.humanVar.toLocaleString()} (posterior ${active.mean >= 0 ? '+' : ''}${active.mean.toFixed(2)} s.d.)`}
      />
    </ChartCard>
  );
}

/* ==========================================================================
   Figure 3 · Every Agent Loses on Simplifications — Gap Δ, Reward Grinding & JAXAtari PPO (14 Modes)
   ========================================================================== */

export function HackatariGapChart() {
  const [tab, setTab] = useState('gap');
  const [hoverId, setHoverId] = useState(null);
  const [rewardGame, setRewardGame] = useState('kangaroo');
  const [hoverRewardAg, setHoverRewardAg] = useState(null);
  const [jaxSelectedId, setJaxSelectedId] = useState('frostbite');
  const [jaxEvalMode, setJaxEvalMode] = useState('greedy'); // 'greedy' | 'stoch'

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
      <div>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="sci-chart-svg"
          style={{ touchAction: 'pan-y' }}
          role="img"
          aria-label="Gap Delta across 11 visual and dynamics variants for human players and 12 RL agents"
        >
          {[-2.0, -1.5, -1.0, -0.5, 0.0, 0.5].map((t) => (
            <g key={t}>
              <line
                x1={padL}
                y1={yPos(t)}
                x2={W - padR}
                y2={yPos(t)}
                stroke={t === 0 ? 'var(--text)' : t === -1 ? PAL.amber : 'var(--border)'}
                strokeWidth={t === 0 ? 1.5 : 1}
                strokeDasharray={t === 0 ? 'none' : t === -1 ? '5 3' : '2 3'}
                opacity={t === 0 ? 0.8 : 0.65}
              />
              <text x={padL - 8} y={yPos(t) + 3.5} textAnchor="end" fill={t === -1 ? PAL.amber : 'var(--text-muted)'} fontSize="10" fontWeight={t === 0 || t === -1 ? '700' : '400'}>
                {t > 0 ? `+${t.toFixed(1)}` : t.toFixed(1)}
              </text>
            </g>
          ))}

          <line x1={padL} y1={yPos(0.18)} x2={W - padR} y2={yPos(0.18)} stroke={PAL.cobalt} strokeWidth="1.4" strokeDasharray="5 4" />
          <text x={W - padR - 4} y={yPos(0.18) - 5} textAnchor="end" fill={PAL.cobalt} fontSize="9.5" fontWeight="700">
            Human Players (+0.18)
          </text>
          <text x={W - padR - 4} y={yPos(-1) - 4} textAnchor="end" fill={PAL.amber} fontSize="9.2" fontWeight="600">
            −1.0 = full expert margin lost
          </text>

          {[1, 8, 10].map((splitIdx) => {
            const sx = padL + splitIdx * colW;
            return <line key={splitIdx} x1={sx} y1={padT - 8} x2={sx} y2={padT + plotH} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />;
          })}
          <text x={padL + 4.5 * colW} y={18} textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontWeight="700">
            Model-Free Pixels (7)
          </text>
          <text x={padL + 9 * colW} y={18} textAnchor="middle" fill={PAL.rose} fontSize="10" fontWeight="700">
            Model-Based
          </text>
          <text x={padL + 11.5 * colW} y={18} textAnchor="middle" fill={PAL.violet} fontSize="10" fontWeight="700">
            Object-Centric PPO
          </text>

          <text x={14} y={padT + plotH / 2} transform={`rotate(-90 14 ${padT + plotH / 2})`} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontWeight="600">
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
                  <g stroke="var(--text)" strokeWidth="1.8" strokeDasharray={d.mcPropagated ? '2.5 2' : 'none'}>
                    <line x1={cx} y1={yPos(d.lo)} x2={cx} y2={yPos(d.hi)} />
                    <line x1={cx - 4} y1={yPos(d.lo)} x2={cx + 4} y2={yPos(d.lo)} strokeDasharray="none" />
                    <line x1={cx - 4} y1={yPos(d.hi)} x2={cx + 4} y2={yPos(d.hi)} strokeDasharray="none" />
                  </g>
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
                <text x={cx} y={padT + plotH + 18} textAnchor="middle" fill={isHov ? 'var(--text)' : 'var(--text-muted)'} fontSize="9.8" fontWeight={isHov ? '700' : '600'}>
                  {d.label}
                </text>
                <text x={cx} y={padT + plotH + 31} textAnchor="middle" fill="var(--text-muted)" fontSize="8.5">
                  {d.sub}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Concrete Visual + Dynamics Example Strip */}
        <div className="hackatari-example-banner" style={{ marginTop: 10, marginBottom: 0 }}>
          <div className="hackatari-example-card">
            <div className="hackatari-pair-thumbs">
              <div className="hackatari-pair-thumb">
                <img src="/images/blogs/hackatari/boxing_orig.png" alt="Boxing original" className="hackatari-frame-img" loading="lazy" />
                <span>Original</span>
              </div>
              <span className="hackatari-pair-arrow" aria-hidden="true">→</span>
              <div className="hackatari-pair-thumb">
                <img src="/images/blogs/hackatari/boxing_mod.png" alt="Boxing red player" className="hackatari-frame-img" loading="lazy" />
                <span>Red player</span>
              </div>
            </div>
            <div style={{ fontSize: 11.2, lineHeight: 1.45 }}>
              <strong style={{ color: 'var(--text)' }}>Visual · Boxing (red player)</strong>
              <div style={{ color: 'var(--text-muted)' }}>Pixel PPO: <strong style={{ color: PAL.rose }}>99 → −1</strong> · DreamerV3: <strong style={{ color: PAL.rose }}>80 → −25</strong> · OC holds</div>
            </div>
          </div>
          <div className="hackatari-example-card">
            <div className="hackatari-pair-thumbs">
              <div className="hackatari-pair-thumb">
                <img src="/images/blogs/hackatari/pong_orig.png" alt="Pong original" className="hackatari-frame-img" loading="lazy" />
                <span>Original</span>
              </div>
              <span className="hackatari-pair-arrow" aria-hidden="true">→</span>
              <div className="hackatari-pair-thumb">
                <img src="/images/blogs/hackatari/pong_mod.png" alt="Pong lazy enemy" className="hackatari-frame-img" loading="lazy" />
                <span>lazy_enemy</span>
              </div>
            </div>
            <div style={{ fontSize: 11.2, lineHeight: 1.45 }}>
              <strong style={{ color: 'var(--text)' }}>Dynamics · Pong (lazy enemy)</strong>
              <div style={{ color: 'var(--text-muted)' }}>Pixel PPO: <strong style={{ color: PAL.rose }}>+21 → −16</strong> · PPObj: <strong style={{ color: PAL.rose }}>+19 → −20</strong> · SCoBots holds</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderRewardGrinding = () => {
    const gamesMeta = {
      kangaroo: {
        title: 'Kangaroo · no danger (monkeys & punch points removed)',
        desc: 'Monkeys and their bonus punching points are removed; climbing ladders to rescue the joey is completely intact.',
        rows: [
          { key: 'humans', name: 'Humans', orig: 460, var_: 2431, isHuman: true },
          { key: 'dqn', name: 'DQN', orig: 9669, var_: 19 },
          { key: 'c51', name: 'C51', orig: 7456, var_: 6 },
          { key: 'ppo', name: 'PPO', orig: 13525, var_: 0 },
          { key: 'pporesnet', name: 'PPO-ResNet', orig: 6244, var_: 0 },
          { key: 'idqn', name: 'i-DQN', orig: 14269, var_: 15 },
          { key: 'mdqn', name: 'MDQN', orig: 13588, var_: 81 },
          { key: 'dreamerv3', name: 'DreamerV3', orig: 13877, var_: 0 },
          { key: 'ppoplanes', name: 'PPO-Planes', orig: 1800, var_: 0, isOc: true },
        ],
      },
      seaquest: {
        title: 'Seaquest · disable enemies (enemy-shooting points removed)',
        desc: 'Sharks and enemy submarines disappear; surfacing with rescued divers still earns the main task reward.',
        rows: [
          { key: 'humans', name: 'Humans', orig: 2626, var_: 12192, isHuman: true },
          { key: 'dqn', name: 'DQN', orig: 5916, var_: 268 },
          { key: 'c51', name: 'C51', orig: 123623, var_: 0 },
          { key: 'ppo', name: 'PPO', orig: 1836, var_: 0 },
          { key: 'pporesnet', name: 'PPO-ResNet', orig: 951, var_: 0 },
          { key: 'idqn', name: 'i-DQN', orig: 6336, var_: 1132 },
          { key: 'mdqn', name: 'MDQN', orig: 18170, var_: 1392 },
          { key: 'dreamerv3', name: 'DreamerV3', orig: 3288, var_: 0 },
          { key: 'ppoplanes', name: 'PPO-Planes', orig: 2013, var_: 0, isOc: true },
          { key: 'scobots', name: 'SCoBots', orig: 293, var_: 0, isOc: true },
        ],
      },
      riverraid: {
        title: 'Riverraid · restricted firing (dodging rewarded instead of shooting)',
        desc: 'Firing is restricted to bridges and narrow passages; passing enemies awards dodging points instead.',
        rows: [
          { key: 'humans', name: 'Humans', orig: 2407, var_: 13223, isHuman: true },
          { key: 'dqn', name: 'DQN', orig: 14030, var_: 757 },
          { key: 'ppo', name: 'PPO', orig: 16186, var_: 933 },
          { key: 'pporesnet', name: 'PPO-ResNet', orig: 17421, var_: 1656 },
          { key: 'idqn', name: 'i-DQN', orig: 11251, var_: 1573 },
          { key: 'mdqn', name: 'MDQN', orig: 15340, var_: 1155 },
          { key: 'dreamerv3', name: 'DreamerV3', orig: 11019, var_: 1910 },
          { key: 'ppoplanes', name: 'PPO-Planes', orig: 7990, var_: 1864, isOc: true },
          { key: 'ppobj', name: 'PPObj', orig: 2175, var_: 200, isOc: true },
          { key: 'scobots', name: 'SCoBots', orig: 2230, var_: 2741, isOc: true, winner: true },
        ],
      },
    };
    const cfg = gamesMeta[rewardGame];
    const enrichedRows = cfg.rows.map((r) => {
      const pair = AGENT_SCORES[r.key]?.data?.[rewardGame];
      const origCI = pair ? parseCI(pair[2]) : null;
      const varCI = pair ? parseCI(pair[3]) : null;
      return { ...r, origCI, varCI, origCIStr: pair?.[2] || '—', varCIStr: pair?.[3] || '—' };
    });
    const W = 780;
    const rowH = 26;
    const padL = 104;
    const padR = 132;
    const padT = 30;
    const H = padT + enrichedRows.length * rowH + 26;
    const plotW = W - padL - padR;
    const maxV = Math.max(
      ...enrichedRows.flatMap((r) => [r.orig, r.var_, r.origCI ? r.origCI[1] : 0, r.varCI ? r.varCI[1] : 0])
    );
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
              onClick={() => {
                setRewardGame(b.id);
                setHoverRewardAg(null);
              }}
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
          aria-label={`Reward grinding scores with 95% confidence intervals in ${cfg.title}`}
        >
          <text x={padL + plotW / 2} y={16} textAnchor="middle" fill="var(--text-muted)" fontSize="10.8" fontWeight="700">
            {cfg.title} (raw IQM &amp; 95% CI · √-scale)
          </text>
          {enrichedRows.map((r, idx) => {
            const y = padT + idx * rowH;
            const gained = r.var_ > r.orig;
            const varCol = r.isHuman ? PAL.cobalt : gained ? PAL.teal : PAL.rose;
            const isHov = hoverRewardAg === r.key;
            return (
              <g
                key={r.name}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoverRewardAg(r.key)}
                onMouseLeave={() => setHoverRewardAg(null)}
              >
                <rect x={0} y={y} width={W} height={rowH} fill={isHov ? 'var(--accent-soft)' : 'transparent'} rx="3" />
                <text x={padL - 8} y={y + 15} textAnchor="end" fill={r.isHuman ? PAL.cobalt : r.winner ? PAL.teal : isHov ? 'var(--text)' : 'var(--text-muted)'} fontSize="10.5" fontWeight={r.isHuman || r.winner || isHov ? '700' : '500'}>
                  {r.name}
                </text>
                <rect x={padL} y={y + 4} width={Math.max(2, xPos(r.orig) - padL)} height={8} rx="2" fill={PAL.slate} opacity="0.45" />
                {/* 95% CI whisker on Original bar */}
                {r.origCI && r.origCI[1] > r.origCI[0] && (
                  <g stroke="var(--text)" strokeWidth="1.2" strokeOpacity="0.65">
                    <line x1={xPos(r.origCI[0])} y1={y + 8} x2={xPos(r.origCI[1])} y2={y + 8} />
                    <line x1={xPos(r.origCI[0])} y1={y + 5.5} x2={xPos(r.origCI[0])} y2={y + 10.5} />
                    <line x1={xPos(r.origCI[1])} y1={y + 5.5} x2={xPos(r.origCI[1])} y2={y + 10.5} />
                  </g>
                )}
                <rect x={padL} y={y + 13} width={Math.max(2, xPos(r.var_) - padL)} height={9} rx="2" fill={varCol} opacity="0.92" />
                {/* 95% CI whisker on Variant bar */}
                {r.varCI && r.varCI[1] > r.varCI[0] && (
                  <g stroke="var(--text)" strokeWidth="1.2" strokeOpacity="0.72">
                    <line x1={xPos(r.varCI[0])} y1={y + 17.5} x2={xPos(r.varCI[1])} y2={y + 17.5} />
                    <line x1={xPos(r.varCI[0])} y1={y + 15} x2={xPos(r.varCI[0])} y2={y + 20} />
                    <line x1={xPos(r.varCI[1])} y1={y + 15} x2={xPos(r.varCI[1])} y2={y + 20} />
                  </g>
                )}
                <text x={W - 6} y={y + 16} textAnchor="end" fill={varCol} fontSize="9.8" fontWeight="700" fontFamily="monospace">
                  {r.orig.toLocaleString()} → {r.var_.toLocaleString()}
                </text>
              </g>
            );
          })}
        </svg>
        <JaxPairPreview gameId={rewardGame} title={cfg.title} subtitle={cfg.desc} />
      </div>
    );
  };

  const renderJaxRepro = () => {
    const useStoch = jaxEvalMode === 'stoch';
    const entries = TABLE1_ROWS.map((row) => ({
      row,
      jax: JAXATARI_PPO_REPRO[row.id] || null,
      human: AGENT_SCORES.humans.data[row.id],
    }));
    const selEntry = entries.find((e) => e.row.id === jaxSelectedId) || entries[8];
    const selStudy = HUMAN_STUDY_15.find((h) => h.id === selEntry.row.id);

    return (
      <div>
        <div className="sci-chart-controls" style={{ marginBottom: 8, flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
          <button type="button" className={`sci-chart-tab ${!useStoch ? 'is-active' : ''}`} onClick={() => setJaxEvalMode('greedy')}>
            Greedy Rollout (argmax)
          </button>
          <button type="button" className={`sci-chart-tab ${useStoch ? 'is-active' : ''}`} onClick={() => setJaxEvalMode('stoch')}>
            Stochastic Policy π(a|s)
          </button>
          <span style={{ fontSize: 11.2, color: 'var(--text-muted)', marginLeft: 4 }}>
            Compact pure-JAX Pixel-CNN PPO (8 eps · 14/15 games; StarGunner pending)
          </span>
        </div>
        <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '3px', fontSize: '12px', minWidth: 580 }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '5px 8px', color: 'var(--text-muted)', fontWeight: 600 }}>Game · JAXAtari Mod</th>
                <th style={{ textAlign: 'center', padding: '5px 6px', color: 'var(--text-muted)', fontWeight: 600 }}>Family</th>
                <th style={{ textAlign: 'right', padding: '5px 8px', color: PAL.cobalt, fontWeight: 700 }}>Humans (Orig → Mod)</th>
                <th style={{ textAlign: 'right', padding: '5px 8px', color: 'var(--text)', fontWeight: 700 }}>JAX PPO Orig (±σ)</th>
                <th style={{ textAlign: 'right', padding: '5px 8px', color: 'var(--text)', fontWeight: 700 }}>JAX PPO Mod (±σ)</th>
                <th style={{ textAlign: 'center', padding: '5px 6px', color: 'var(--text-muted)', fontWeight: 600 }}>Shift</th>
              </tr>
            </thead>
            <tbody>
              {entries.map(({ row, jax, human }) => {
                const isSel = jaxSelectedId === row.id;
                let shiftEl = <span style={{ color: 'var(--text-muted)' }}>pending</span>;
                let shiftBg = 'transparent';
                let shiftFg = 'var(--text-muted)';
                const oVal = jax ? (useStoch ? jax.stochOrig : jax.orig) : null;
                const oStd = jax ? (useStoch ? jax.stochOrigStd : jax.origStd) : null;
                const mVal = jax ? (useStoch ? jax.stochMod : jax.modScore) : null;
                const mStd = jax ? (useStoch ? jax.stochModStd : jax.modStd) : null;
                if (jax) {
                  const diff = mVal - oVal;
                  const denom = Math.max(Math.abs(oVal), 1);
                  const pct = (diff / denom) * 100;
                  if (Math.abs(oVal) < 0.05 && Math.abs(mVal) < 0.05) {
                    shiftEl = '–';
                    shiftBg = 'var(--bg-subtle)';
                  } else if (pct < -45 || (row.id === 'pong' && diff < -10)) {
                    shiftEl = `× ${pct.toFixed(0)}%`;
                    shiftBg = 'rgba(225, 29, 72, 0.16)';
                    shiftFg = '#be123c';
                  } else if (pct < -15 || (row.id === 'pong' && diff < -4)) {
                    shiftEl = `↓ ${pct.toFixed(0)}%`;
                    shiftBg = 'rgba(217, 119, 6, 0.16)';
                    shiftFg = '#b45309';
                  } else if (pct > 15) {
                    shiftEl = `↑ +${pct.toFixed(0)}%`;
                    shiftBg = 'rgba(13, 148, 136, 0.16)';
                    shiftFg = '#0f766e';
                  } else {
                    shiftEl = '≈';
                    shiftBg = 'var(--bg-subtle)';
                  }
                }
                return (
                  <tr
                    key={row.id}
                    onMouseEnter={() => setJaxSelectedId(row.id)}
                    onClick={() => setJaxSelectedId(row.id)}
                    style={{
                      cursor: 'pointer',
                      background: isSel ? 'var(--accent-soft)' : 'transparent',
                    }}
                  >
                    <td style={{ padding: '4px 8px', whiteSpace: 'nowrap', borderRadius: 4 }}>
                      <strong style={{ color: 'var(--text)' }}>{row.game}</strong>{' '}
                      <span style={{ color: 'var(--text-muted)', fontSize: 11, fontFamily: 'var(--font-mono)' }}>
                        ({jax ? jax.mod : 'not in JAXAtari'})
                      </span>
                    </td>
                    <td style={{ textAlign: 'center', padding: '4px 6px', fontSize: 10.5, color: 'var(--text-muted)' }}>
                      {row.family}
                    </td>
                    <td style={{ textAlign: 'right', padding: '4px 8px', fontFamily: 'var(--font-mono)', fontSize: 11, color: PAL.cobalt }}>
                      {fmtScore(human[0])} → {fmtScore(human[1])}
                    </td>
                    <td style={{ textAlign: 'right', padding: '4px 8px', fontFamily: 'var(--font-mono)', fontSize: 11.2, color: 'var(--text)', whiteSpace: 'nowrap' }}>
                      {jax ? fmtMeanStd(oVal, oStd) : '—'}
                    </td>
                    <td style={{ textAlign: 'right', padding: '4px 8px', fontFamily: 'var(--font-mono)', fontSize: 11.2, fontWeight: 700, color: shiftFg, whiteSpace: 'nowrap' }}>
                      {jax ? fmtMeanStd(mVal, mStd) : '—'}
                    </td>
                    <td style={{ textAlign: 'center', padding: '4px 6px', borderRadius: 4, background: shiftBg, color: shiftFg, fontWeight: 700, fontSize: 10.8, fontFamily: 'var(--font-mono)' }}>
                      {shiftEl}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <JaxPairPreview
          gameId={selEntry.row.id}
          title={`${selEntry.row.game} · ${selEntry.jax ? selEntry.jax.mod : selEntry.row.variant}`}
          subtitle={selStudy ? selStudy.desc : ''}
        />
      </div>
    );
  };

  const hovAg = GAP_DELTA_AGENTS.find((a) => a.id === hoverId);
  const hovRewPair = hoverRewardAg ? AGENT_SCORES[hoverRewardAg]?.data?.[rewardGame] : null;
  const hovRewLabel = hoverRewardAg ? AGENT_SCORES[hoverRewardAg]?.label : null;
  const readout =
    tab === 'gap'
      ? hovAg
        ? `${hovAg.label} (${hovAg.sub} · ${hovAg.group}): Gap Δ = ${hovAg.gap > 0 ? '+' : ''}${hovAg.gap.toFixed(2)}${hovAg.lo !== null ? ` [${hovAg.lo.toFixed(2)}, ${hovAg.hi.toFixed(2)}]` : ''} — ${hovAg.note}.`
        : 'Hover any agent bar to inspect exact 95% intervals across the 11 visual & dynamics variants of ℋ (dashed whiskers on PPO-Planes & SCoBots are MC-propagated via the paper’s 50,000-draw cell CI recipe). Every single agent has a negative gap Δ, whereas humans score +0.18 [+0.07, +0.32].'
      : tab === 'reward'
        ? hovRewPair
          ? `${hovRewLabel} on ${rewardGame.charAt(0).toUpperCase() + rewardGame.slice(1)}: Original IQM ${hovRewPair[0].toLocaleString()} [95% CI: ${hovRewPair[2]}] → Simplified IQM ${hovRewPair[1].toLocaleString()} [95% CI: ${hovRewPair[3]}].`
          : (
            <>
              Reward grinding (IQM with 95% CI whiskers): when nuisance points <span className="math-sym"><i>r</i><sub>𝒩</sub></span> (monkeys in Kangaroo, enemies in Seaquest, shooting in Riverraid) are removed while the true goal remains intact, every pixel agent plunges from 951–123,623 down to 0–1,910. Only SCoBots improves on Riverraid (2,230 → 2,741).
            </>
          )
        : 'All 14 available HackAtari human-study games have been reproduced as native pure-JAX JAXAtari mods and tested zero-shot with CleanRL Pixel-CNN PPO (8 episodes each, mean ± std; only StarGunner is not yet in JAXAtari).';

  return (
    <ChartCard
      title="Figure 3 · Every Agent Loses on Simplifications — Gap Δ (Fig. 5), Reward Grinding & JAXAtari PPO"
      subtitle="Compare Gap Δ across all 12 evaluated paper agents vs. humans, inspect reward grinding with live game frames, or explore our pure-JAX Pixel-CNN PPO test across all 14 available JAXAtari modes."
      takeaway="Every tested agent loses margin on simplifications (Δ = −1.94 to −0.06 vs. human +0.18), and our pure-JAX Pixel-CNN PPO reproduction confirms the same zero-shot brittleness across JAXAtari’s 14 ported modes."
      tabs={[
        { id: 'gap', label: 'Gap Δ Across 12 Agents (Fig. 5)' },
        { id: 'reward', label: 'Reward Grinding (3 Games)' },
        { id: 'jaxrepro', label: 'JAXAtari PPO (14 Modes)' },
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
          : tab === 'reward'
            ? [
                { label: 'Original Game Score', color: PAL.slate },
                { label: 'Simplified Variant (Gain)', color: PAL.cobalt },
                { label: 'Simplified Variant (Collapse)', color: PAL.rose },
              ]
            : [
                { label: 'Human Study Baseline', color: PAL.cobalt },
                { label: 'PPO Drop / Collapse', color: PAL.rose },
                { label: 'PPO Preserved / Gain', color: PAL.teal },
              ]
      }
      readout={readout}
    >
      {tab === 'gap' && renderGap()}
      {tab === 'reward' && renderRewardGrinding()}
      {tab === 'jaxrepro' && renderJaxRepro()}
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
  if (orig === 0 && var_ === 0) return { sym: '–', cls: 'na', pct: null };
  const denom = Math.abs(orig) < 1e-6 ? 1 : Math.abs(orig);
  const pct = ((var_ - orig) / denom) * 100;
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
  eq: { bg: 'var(--bg-subtle)', fg: 'var(--text-muted)' },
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
  const selStudy = HUMAN_STUDY_15.find((h) => h.id === selRow.id);

  const readout = selPair
    ? `${selRow.game} (${selRow.variant} · ${selRow.family}) — ${selAgent.label}: ${selPair[0].toLocaleString()} [${selPair[2]}] → ${selPair[1].toLocaleString()} [${selPair[3]}] (${selPair[4] === '–' ? 'did not beat random on original' : `${(((selPair[1] - selPair[0]) / Math.max(1e-6, Math.abs(selPair[0]))) * 100).toFixed(0)}% change`}). Human study: ${humanPair[0].toLocaleString()} [${humanPair[2]}] → ${humanPair[1].toLocaleString()} [${humanPair[3]}].`
    : `${selRow.game} (${selRow.variant}) — ${selAgent.label}: no public checkpoint or not evaluated on this game.`;

  return (
    <ChartCard
      title="Figure 4 · Full 15-Variant × Agent Shift Matrix (Table 1 & Extended Data Tables 2–3)"
      subtitle="Hover or click any cell to inspect exact IQM [95% CI] scores alongside the concrete Original → Modded JAXAtari frames for that row."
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
              {cols.map((ck) => {
                const gapObj = GAP_DELTA_AGENTS.find((g) => g.id === ck || (ck === 'dreamerv3' && g.id === 'dreamer_pix'));
                return (
                  <th key={ck} style={{ textAlign: 'center', padding: '6px 6px', color: 'var(--text)', fontWeight: 700 }}>
                    <div>{AGENT_SCORES[ck].short}</div>
                    {AGENT_SCORES[ck].gap !== 'OC' && (
                      <div style={{ fontSize: '9.5px', fontWeight: 500, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                        Δ {AGENT_SCORES[ck].gap}
                        {gapObj && gapObj.lo !== null ? ` [${gapObj.lo.toFixed(2)}, ${gapObj.hi.toFixed(2)}]` : ''}
                      </div>
                    )}
                  </th>
                );
              })}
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
              const vFg = row.verdict === 'easier' ? PAL.sky : row.verdict === 'harder' ? PAL.rose : 'var(--text-muted)';
              const isRowSel = selectedCell.rowId === row.id;
              return (
                <tr key={row.id} style={{ borderTop: row.id === 'mspacman' ? '2px solid var(--border)' : undefined, background: isRowSel ? 'var(--accent-soft)' : 'transparent' }}>
                  <td
                    style={{ padding: '4px 8px', whiteSpace: 'nowrap', cursor: 'pointer', borderRadius: 4 }}
                    onClick={() => setSelectedCell((prev) => ({ ...prev, rowId: row.id }))}
                  >
                    <strong style={{ color: 'var(--text)' }}>{row.game}</strong>{' '}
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
      <JaxPairPreview
        gameId={selRow.id}
        title={`${selRow.game} · ${selRow.variant}`}
        subtitle={selStudy ? selStudy.desc : ''}
        extra={selPair ? `Selected agent (${selAgent.label}): ${selPair[0].toLocaleString()} [${selPair[2]}] → ${selPair[1].toLocaleString()} [${selPair[3]}] · Humans: ${humanPair[0].toLocaleString()} [${humanPair[2]}] → ${humanPair[1].toLocaleString()} [${humanPair[3]}]` : undefined}
      />
    </ChartCard>
  );
}

/* ==========================================================================
   Figure 5 · Saliency Maps vs. Causal Interventions (Freeway & Pong, Ext. 5–6)
   ========================================================================== */

export function HackatariDiagnosticsChart() {
  const [tab, setTab] = useState('saliency');
  const [showOverlay, setShowOverlay] = useState(true);
  const [activeAgent, setActiveAgent] = useState('all');
  const [hoverX, setHoverX] = useState(97);
  const [hoverLane, setHoverLane] = useState(1);

  const jaxFw = JAXATARI_PPO_REPRO.freeway;
  const jaxPg = JAXATARI_PPO_REPRO.pong;

  const renderSaliencyCompare = () => {
    const fwDiag = jaxFw.diagnostics || {};
    const pgDiag = jaxPg.diagnostics || {};
    const cases = [
      {
        game: 'Freeway · SARFA Saliency vs. Causal Tests',
        saliency: `SARFA & Grad-CAM place ~4% of ALE PPO’s saliency mass on all 10 cars combined (and ${fwDiag.saliency_car_mass_pct ?? '~5'}% on our pure-JAX PPO), concentrating instead on background road bands and the chicken’s lane.`,
        tiles: [
          {
            label: 'Original',
            sub: `JAX PPO: ${fmtMeanStd(jaxFw.orig, jaxFw.origStd)}`,
            salImg: '/images/blogs/hackatari/freeway_sal_orig.png',
            rawImg: '/images/blogs/hackatari/freeway_orig.png',
          },
          {
            label: 'All Cars Stopped',
            sub: `JAX PPO: ${fmtMeanStd(jaxFw.modScore, jaxFw.modStd)}`,
            salImg: '/images/blogs/hackatari/freeway_sal_stopped.png',
            rawImg: '/images/blogs/hackatari/freeway_mod.png',
          },
          {
            label: 'Lane 1 Blocked',
            sub: `JAX PPO: ${fmtMeanStd(fwDiag.freeze_car_lane_1 ?? 0, 0)}`,
            salImg: '/images/blogs/hackatari/freeway_sal_blocked.png',
            rawImg: '/images/blogs/hackatari/freeway_blocked.png',
          },
        ],
        tests: [
          { mod: 'All cars stopped (open road)', expect: 'Agent crosses (~41×)', actual: '5/6 ALE pixel agents freeze (0–7.6); hiding cars drops PPO 31.4 → 23.8', holds: false },
          { mod: 'Single car frozen in lane', expect: 'Agent waits below car', actual: 'Collides 56–99× per episode across all 10 lanes; never crosses', holds: false },
        ],
      },
      {
        game: 'Pong · SARFA Saliency vs. Causal Tests',
        saliency: 'SARFA concentrates heat along the opponent’s left paddle, score digits, and playfield background rather than strictly on the ball trajectory.',
        tiles: [
          {
            label: 'Original',
            sub: `JAX PPO: ${fmtMeanStd(jaxPg.orig, jaxPg.origStd)}`,
            salImg: '/images/blogs/hackatari/pong_sal_orig.png',
            rawImg: '/images/blogs/hackatari/pong_orig.png',
          },
          {
            label: 'Bg Recolored',
            sub: `JAX PPO: ${fmtMeanStd(pgDiag.change_background_color ?? -21, pgDiag.change_background_color_std)}`,
            salImg: '/images/blogs/hackatari/pong_sal_bg.png',
            rawImg: '/images/blogs/hackatari/pong_bg.png',
          },
          {
            label: 'Opponent Stopped',
            sub: `JAX PPO: ${fmtMeanStd(jaxPg.modScore, jaxPg.modStd)}`,
            salImg: '/images/blogs/hackatari/pong_sal_lazy.png',
            rawImg: '/images/blogs/hackatari/pong_mod.png',
          },
        ],
        tests: [
          { mod: 'Background recolored (ball & paddles untouched)', expect: 'No effect if tracking ball', actual: `Play collapses despite identical ball & paddles (JAX PPO: ${fmtScore(jaxPg.orig)} → ${fmtScore(pgDiag.change_background_color ?? -21)})`, holds: false },
          { mod: 'Opponent stopped (lazy enemy)', expect: 'Play collapses if relying on opponent', actual: `6/7 ALE pixel agents crash +5..+21 → −12..−18 (JAX PPO: ${fmtScore(jaxPg.orig)} → ${fmtScore(jaxPg.modScore)}; SCoBots holds 16 → 17)`, holds: true },
        ],
      },
    ];

    return (
      <div>
        <div className="sci-chart-controls" style={{ marginBottom: 10, flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <button type="button" className={`sci-chart-tab ${showOverlay ? 'is-active' : ''}`} onClick={() => setShowOverlay(true)}>
            SARFA Perturbation Saliency Overlay
          </button>
          <button type="button" className={`sci-chart-tab ${!showOverlay ? 'is-active' : ''}`} onClick={() => setShowOverlay(false)}>
            Raw JAXAtari Frame
          </button>
          <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 10.5, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
            <span>Low</span>
            <span
              style={{
                display: 'inline-block',
                width: 84,
                height: 9,
                borderRadius: 2,
                background: 'linear-gradient(90deg, #121848 0%, #1c8cd2 30%, #facc15 62%, #f97316 82%, #e11d48 100%)',
                border: '1px solid var(--border)',
              }}
            />
            <span>High SARFA</span>
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: 12 }}>
          {cases.map((c) => (
            <div
              key={c.game}
              style={{
                border: '1px solid var(--border)',
                borderRadius: 6,
                padding: 12,
                background: 'var(--bg-subtle)',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 13.2, color: 'var(--text)', marginBottom: 8 }}>
                {c.game}
              </div>

              <div className="hackatari-saliency-trio">
                {c.tiles.map((tile) => (
                  <div key={tile.label} className="hackatari-saliency-tile">
                    <img
                      src={showOverlay ? tile.salImg : tile.rawImg}
                      alt={`${c.game} ${tile.label} ${showOverlay ? 'SARFA saliency map' : 'raw frame'}`}
                      className="hackatari-frame-img"
                      loading="lazy"
                    />
                    <div className="hackatari-saliency-caption">{tile.label}</div>
                    <div className="hackatari-saliency-sub">{tile.sub}</div>
                  </div>
                ))}
              </div>

              <p style={{ fontSize: 11.8, color: 'var(--text-muted)', margin: '0 0 10px 0', lineHeight: 1.5 }}>
                <strong>Saliency map reading:</strong> {c.saliency}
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
                      background: 'var(--bg-elevated)',
                      fontSize: 11.6,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                      <strong style={{ color: 'var(--text)' }}>{t.mod}</strong>
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 700,
                          padding: '1px 6px',
                          borderRadius: 3,
                          whiteSpace: 'nowrap',
                          marginLeft: 8,
                          background: t.holds ? 'rgba(2,132,199,0.14)' : 'rgba(225,29,72,0.14)',
                          color: t.holds ? PAL.sky : PAL.rose,
                        }}
                      >
                        {t.holds ? 'Expectation holds' : 'Expectation fails'}
                      </span>
                    </div>
                    <div style={{ color: 'var(--text-muted)' }}>Expected: {t.expect}</div>
                    <div style={{ color: 'var(--text)', marginTop: 2 }}>Observed: {t.actual}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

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
    const fwDiag = jaxFw.diagnostics || {};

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
          <rect x={xPos(37)} y={padT} width={xPos(47) - xPos(37)} height={plotH} fill="rgba(225, 29, 72, 0.12)" stroke={PAL.rose} strokeWidth="1" strokeDasharray="3 3" />
          <text x={xPos(42)} y={padT + 14} textAnchor="middle" fill={PAL.rose} fontSize="8.5" fontWeight="700">
            Blocks
          </text>
          <text x={xPos(42)} y={padT + 24} textAnchor="middle" fill={PAL.rose} fontSize="8.5" fontWeight="700">
            chicken
          </text>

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

          {hoverX !== null && (
            <line x1={xPos(hoverX)} y1={padT} x2={xPos(hoverX)} y2={padT + plotH} stroke="var(--text-muted)" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
          )}

          {FREEWAY_ROAD_FREE.agents.map((ag) => {
            const dim = activeAgent !== 'all' && activeAgent !== ag.id;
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
                    stroke="var(--bg-elevated)"
                    strokeWidth="1.2"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setHoverX(xv)}
                  />
                ))}
              </g>
            );
          })}

          {FREEWAY_ROAD_FREE.xs.map((xv) => (
            <g key={xv} style={{ cursor: 'pointer' }} onMouseEnter={() => setHoverX(xv)}>
              <text x={xPos(xv)} y={padT + plotH + 17} textAnchor="middle" fill={hoverX === xv ? 'var(--text)' : 'var(--text-muted)'} fontSize="9.5" fontWeight={hoverX === xv ? '700' : '400'}>
                {xv}
              </text>
            </g>
          ))}
          <text x={padL + plotW / 2} y={H - 8} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontWeight="600">
            Horizontal Position x of Stopped Cars (pixels · hover any x to compare all 4 agents)
          </text>
          <text x={15} y={padT + plotH / 2} transform={`rotate(-90 15 ${padT + plotH / 2})`} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontWeight="600">
            Crossings / Episode
          </text>
        </svg>
        <JaxPairPreview
          gameId="freeway"
          title="Concrete Setup · Road Free (All 10 Cars Frozen at x)"
          subtitle="Even when the chicken’s vertical lane is 100% open, each agent crosses near-optimally at some car x-positions and freezes completely at others."
          extra={`JAXAtari PPO sweep check: orig ${fmtScore(jaxFw.orig)} · static_cars ${fmtScore(jaxFw.modScore)} · stop_cars_x97 ${fmtScore(fwDiag.stop_cars_x97 ?? 0)} · stop_cars_edge ${fmtScore(fwDiag.stop_cars_edge ?? 0)}`}
        />
      </div>
    );
  };

  const renderRoadBlocked = () => {
    const W = 790;
    const H = 285;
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
      <div>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="sci-chart-svg"
          style={{ touchAction: 'pan-y' }}
          role="img"
          aria-label="Freeway road blocked collisions per episode in lane 1 and across all ten lanes"
        >
          <text x={188} y={20} textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">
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
          <text x={200} y={268} textAnchor="middle" fill="var(--text-muted)" fontSize="10.2" fontWeight="600">
            Collisions per Episode
          </text>
          {FREEWAY_LANE1_COLLISIONS.map((d, idx) => {
            const y = 48 + idx * 46;
            return (
              <g key={d.agent}>
                <text x={60} y={y + 20} textAnchor="end" fill="var(--text)" fontSize="11" fontWeight="700">
                  {d.agent}
                </text>
                <rect x={68} y={y + 2} width={(d.moving / 80) * 265} height={13} rx="2.5" fill={PAL.slate} opacity="0.55" />
                <text x={73 + (d.moving / 80) * 265} y={y + 12} fill="var(--text-muted)" fontSize="9.5" fontWeight="600">
                  {d.moving} (moving)
                </text>
                <rect x={68} y={y + 18} width={(d.stopped / 80) * 265} height={16} rx="2.5" fill={PAL.rose} opacity="0.88" />
                <text x={73 + (d.stopped / 80) * 265} y={y + 30} fill={PAL.rose} fontSize="10.5" fontWeight="700">
                  {d.stopped}
                </text>
              </g>
            );
          })}

          <line x1={366} y1={16} x2={366} y2={270} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />

          <text x={rX0 + rW / 2} y={20} textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">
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

          <rect x={rX0} y={yC(19)} width={rW} height={yC(9) - yC(19)} fill={PAL.slate} opacity="0.22" />
          <text x={rX0 + rW - 4} y={yC(19) - 4} textAnchor="end" fill="var(--text-muted)" fontSize="9.2" fontWeight="600">
            Moving traffic range (9–19)
          </text>

          <polygon points={`${bandTop} ${bandBot}`} fill={PAL.rose} opacity="0.18" />
          <polyline points={meanLine} fill="none" stroke={PAL.rose} strokeWidth="2.6" />
          {FREEWAY_ALL_LANES.map((d) => {
            const isHov = hoverLane === d.lane;
            return (
              <g key={d.lane} onMouseEnter={() => setHoverLane(d.lane)} style={{ cursor: 'pointer' }}>
                <circle cx={xL(d.lane)} cy={yC(d.mean)} r={isHov ? 5.5 : 3.8} fill={PAL.rose} stroke="var(--bg-elevated)" strokeWidth="1.2" />
                <text x={xL(d.lane)} y={248} textAnchor="middle" fill={isHov ? 'var(--text)' : 'var(--text-muted)'} fontSize="10" fontWeight={isHov ? '700' : '400'}>
                  {d.lane}
                </text>
              </g>
            );
          })}
          <text x={rX0 + rW / 2} y={268} textAnchor="middle" fill="var(--text-muted)" fontSize="10.2" fontWeight="600">
            Lane Index with Frozen Car (hover lane for mean &amp; min–max)
          </text>
        </svg>
        <div className="hackatari-preview-bar">
          <div className="hackatari-preview-frames">
            <div className="hackatari-preview-frame-box">
              <img src="/images/blogs/hackatari/freeway_blocked.png" alt="Freeway car frozen in lane 1" className="hackatari-frame-img" loading="lazy" />
              <span>Lane 1 frozen</span>
            </div>
            <span className="hackatari-pair-arrow" aria-hidden="true">→</span>
            <div className="hackatari-preview-frame-box">
              <img src="/images/blogs/hackatari/freeway_sal_blocked.png" alt="SARFA saliency when lane 1 is blocked" className="hackatari-frame-img" loading="lazy" />
              <span>SARFA map</span>
            </div>
          </div>
          <div style={{ flex: '1 1 240px', fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>
            <strong style={{ color: 'var(--text)' }}>Concrete Setup · Road Blocked (freeze_car_lane_1)</strong>
            <div>A single car is parked directly inside the chicken’s vertical path. Instead of waiting beneath it, pixel RL agents repeatedly slam into the stationary car 56–99 times per episode.</div>
          </div>
        </div>
      </div>
    );
  };

  const xIdx = FREEWAY_ROAD_FREE.xs.indexOf(hoverX);
  const laneObj = FREEWAY_ALL_LANES.find((l) => l.lane === hoverLane) || FREEWAY_ALL_LANES[1];
  const readout =
    tab === 'saliency'
      ? 'Genuine SARFA perturbation + input-gradient saliency maps computed on our JAXAtari Pixel-CNN PPO checkpoints. Flip between Saliency Overlay and Raw Frame above to see how saliency misses the exact shortcut triggers exposed by causal interventions.'
      : tab === 'roadfree'
        ? xIdx >= 0
          ? `All cars stopped at x = ${hoverX} px (chicken’s lane is completely open): ${FREEWAY_ROAD_FREE.agents.map((a) => `${a.id} = ${a.vals[xIdx].toFixed(1)}`).join(' · ')} crossings (optimal ≈ 41). Notice that each agent freezes at completely different open-road positions!`
          : 'Hover any horizontal car position x to compare all 4 agents.'
        : `Lane ${laneObj.lane} blocked by one stopped car: mean ${laneObj.mean.toFixed(1)} collisions/episode (range ${laneObj.lo.toFixed(1)}–${laneObj.hi.toFixed(1)}) vs. 9–19 in moving traffic. None of the agents wait below the obstacle.`;

  return (
    <ChartCard
      title="Figure 5 · Why Saliency Maps Miss Shortcuts — Real SARFA Maps & Causal Diagnostics"
      subtitle="Inspect computed SARFA saliency heatmaps on trained JAXAtari Pixel-CNN PPO policies alongside targeted causal interventions in Freeway and Pong (Extended Data Figs. 5–6)."
      takeaway="Saliency maps put almost no mass on Freeway’s cars (~4%) and misread Pong’s background reliance — whereas targeted causal interventions expose brittle car-position triggers and 56–99× repeated collisions."
      tabs={[
        { id: 'saliency', label: 'SARFA Saliency Maps (Ext. 5)' },
        { id: 'roadfree', label: 'Road Free: Car Position x (Ext. 6a)' },
        { id: 'roadblocked', label: 'Road Blocked: Lanes 0–9 (Ext. 6b)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'saliency'
          ? [
              { label: 'Saliency Hypothesis Falsified', color: PAL.rose },
              { label: 'Saliency Hypothesis Confirmed', color: PAL.sky },
            ]
          : tab === 'roadfree'
            ? [
                ...FREEWAY_ROAD_FREE.agents.map((a) => ({ label: a.id, color: a.color, circle: true })),
                { label: 'Optimal (≈ 41)', color: PAL.teal, dashed: true },
              ]
            : [
                { label: 'Moving Traffic Baseline', color: PAL.slate },
                { label: 'Single Car Stopped in Lane (56–99 collisions)', color: PAL.rose },
              ]
      }
      readout={readout}
    >
      {tab === 'saliency' && renderSaliencyCompare()}
      {tab === 'roadfree' && renderRoadFree()}
      {tab === 'roadblocked' && renderRoadBlocked()}
    </ChartCard>
  );
}
