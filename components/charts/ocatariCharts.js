'use client';

import React, { useMemo, useState } from 'react';

/* ==========================================================================
   OCAtari: Object-Centric Atari 2600 Reinforcement Learning Environments
   Delfosse*, Blüml*, Gregori, Sztwiertnia & Kersting (RLC / RLJ 2024)
   arXiv:2306.08649 · https://github.com/k4ntz/OC_Atari
   ========================================================================== */

const PAL = {
  cobalt: '#2563eb',
  sky: '#0284c7',
  teal: '#0d9488',
  emerald: '#059669',
  amber: '#d97706',
  orange: '#ea580c',
  rose: '#e11d48',
  violet: '#7c3aed',
  slate: '#64748b',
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

/* ---------- Exact Data Extracted from OCAtari RLC/RLJ 2024 LaTeX & Vector PDFs ---------- */

// Exact execution time (seconds per 10,000 steps, mean ± std) decoded from Appendix K (time_graph.pdf)
const OCATARI_SPEED = [
  { game: 'Atlantis', rem: 1.37, remStd: 0.15, vem: 193.02, vemStd: 0.89 },
  { game: 'Carnival', rem: 1.15, remStd: 0.02, vem: 145.25, vemStd: 0.86 },
  { game: 'MsPacman', rem: 0.61, remStd: 0.04, vem: 56.06, vemStd: 6.88 },
  { game: 'Montezuma', rem: 1.20, remStd: 0.07, vem: 102.48, vemStd: 1.26 },
  { game: 'Centipede', rem: 2.25, remStd: 0.14, vem: 181.43, vemStd: 64.38 },
  { game: 'Assault', rem: 0.94, remStd: 0.07, vem: 70.06, vemStd: 1.11 },
  { game: 'Qbert', rem: 0.92, remStd: 0.03, vem: 61.96, vemStd: 1.05 },
  { game: 'Seaquest', rem: 1.15, remStd: 0.11, vem: 68.81, vemStd: 0.40 },
  { game: 'ChopperCmd', rem: 0.90, remStd: 0.15, vem: 47.02, vemStd: 1.32 },
  { game: 'Asterix', rem: 0.65, remStd: 0.07, vem: 32.84, vemStd: 3.25 },
  { game: 'Kangaroo', rem: 1.00, remStd: 0.07, vem: 44.72, vemStd: 0.34 },
  { game: 'Berzerk', rem: 1.04, remStd: 0.11, vem: 43.01, vemStd: 0.45 },
  { game: 'SpaceInv.', rem: 1.98, remStd: 0.07, vem: 76.17, vemStd: 0.52 },
  { game: 'FishingDerby', rem: 1.58, remStd: 0.10, vem: 56.86, vemStd: 0.28 },
  { game: 'Riverraid', rem: 1.70, remStd: 0.03, vem: 51.78, vemStd: 2.50 },
  { game: 'Frostbite', rem: 1.51, remStd: 0.17, vem: 44.35, vemStd: 0.74 },
  { game: 'Freeway', rem: 1.63, remStd: 0.01, vem: 47.69, vemStd: 0.46 },
  { game: 'Skiing', rem: 1.49, remStd: 0.04, vem: 39.63, vemStd: 0.50 },
  { game: 'RoadRunner', rem: 1.02, remStd: 0.11, vem: 26.75, vemStd: 0.30 },
  { game: 'Tennis', rem: 1.12, remStd: 0.03, vem: 27.53, vemStd: 2.30 },
  { game: 'Breakout', rem: 1.82, remStd: 0.02, vem: 44.59, vemStd: 0.51 },
  { game: 'Pong', rem: 0.64, remStd: 0.02, vem: 14.16, vemStd: 0.09 },
  { game: 'Bowling', rem: 1.64, remStd: 0.01, vem: 25.03, vemStd: 1.43 },
  { game: 'Boxing', rem: 1.18, remStd: 0.01, vem: 12.67, vemStd: 1.10 },
];

// Table 2: F1-score comparison vs. unsupervised object discovery (SPACE, SPOC)
const OCATARI_UNSUP = [
  { game: 'Boxing', space: 24.5, spoc: 70.5, rem: 90.1 },
  { game: 'Carnival', space: 48.6, spoc: 90.6, rem: 93.7 },
  { game: 'MsPacman', space: 0.4, spoc: 90.5, rem: 87.4 },
  { game: 'Pong', space: 10.7, spoc: 87.4, rem: 94.3 },
  { game: 'Riverraid', space: 45.0, spoc: 76.6, rem: 95.7 },
  { game: 'SpaceInvaders', space: 87.5, spoc: 85.2, rem: 96.9 },
  { game: 'Tennis', space: 3.6, spoc: 40.2, rem: 99.3 },
  { game: 'Average', space: 31.5, spoc: 77.3, rem: 93.9, isMean: true },
];

// Figure 4 (oc_vs_deep_rl2.pdf): Human-Normalized Scores (%) for OC-PPO (2x64 MLP on REM) vs Pixel PPO (CNN)
const OCATARI_OC_RL = [
  { game: 'Asterix', deep: 23.1, deepStd: 1.8, oc: 58.7, ocStd: 7.4 },
  { game: 'Bowling', deep: 57.5, deepStd: 28.4, oc: 60.7, ocStd: 30.4 },
  { game: 'Boxing', deep: 2147.7, deepStd: 0, oc: 2309.4, ocStd: 0, note: 'Both exceed 2,100% HNS' },
  { game: 'Freeway', deep: 113.5, deepStd: 0.7, oc: 110.8, ocStd: 0.3 },
  { game: 'Kangaroo', deep: 24.7, deepStd: 9.4, oc: 91.3, ocStd: 44.7 },
  { game: 'Pong', deep: 105.1, deepStd: 4.2, oc: 107.4, ocStd: 5.4 },
  { game: 'Seaquest', deep: 3.8, deepStd: 0.2, oc: 4.9, ocStd: 1.4 },
  { game: 'Tennis', deep: 147.7, deepStd: 0.6, oc: 169.0, ocStd: 23.2 },
];

// Detailed Appendix Table (all_game_report_table.tex): 43 games REM vs VEM (DQN & Random agents)
const OCATARI_DETECTION = [
  { game: 'MontezumaRev.', dqn: [100.0, 100.0, 100.0, 97.9], rnd: [99.5, 99.4, 99.5, 95.2] },
  { game: 'Pitfall', dqn: [100.0, 100.0, 100.0, 96.6], rnd: [98.2, 99.0, 98.6, 95.8] },
  { game: 'Breakout', dqn: [99.5, 100.0, 99.7, 100.0], rnd: [99.5, 100.0, 99.7, 100.0] },
  { game: 'Bowling', dqn: [99.2, 98.8, 99.0, 99.4], rnd: [99.5, 99.2, 99.3, 99.6] },
  { game: 'DonkeyKong', dqn: [98.5, 98.7, 98.6, 99.1], rnd: [96.0, 98.6, 97.3, 99.1] },
  { game: 'PrivateEye', dqn: [96.5, 98.6, 97.5, 95.4], rnd: [95.7, 93.0, 94.3, 97.0] },
  { game: 'VideoPinball', dqn: [99.5, 95.3, 97.3, 95.3], rnd: [98.3, 94.6, 96.4, 94.4] },
  { game: 'Asterix', dqn: [95.0, 99.6, 97.2, 96.1], rnd: [93.1, 99.8, 96.3, 96.0] },
  { game: 'Centipede', dqn: [95.9, 97.2, 96.6, 96.0], rnd: [95.7, 97.0, 96.3, 95.1] },
  { game: 'Pong', dqn: [94.3, 98.8, 96.5, 83.2], rnd: [90.0, 99.1, 94.3, 81.7] },
  { game: 'CrazyClimber', dqn: [97.9, 94.8, 96.3, 96.7], rnd: [97.6, 96.0, 96.8, 97.6] },
  { game: 'BankHeist', dqn: [96.2, 96.2, 96.2, 94.7], rnd: [87.9, 95.8, 91.7, 87.3] },
  { game: 'Krull', dqn: [95.6, 96.7, 96.2, 89.4], rnd: [94.8, 96.8, 95.8, 89.1] },
  { game: 'Tennis', dqn: [93.9, 98.7, 96.2, 83.9], rnd: [98.7, 99.9, 99.3, 85.7] },
  { game: 'IceHockey', dqn: [92.4, 99.7, 95.9, 66.3], rnd: [89.2, 99.6, 94.1, 66.2] },
  { game: 'Atlantis', dqn: [96.6, 94.7, 95.7, 95.0], rnd: [96.3, 94.6, 95.5, 95.8] },
  { game: 'Kangaroo', dqn: [98.3, 93.2, 95.7, 94.8], rnd: [96.7, 93.1, 94.9, 95.6] },
  { game: 'Jamesbond', dqn: [93.3, 98.0, 95.6, 94.8], rnd: [92.5, 99.5, 95.9, 95.6] },
  { game: 'Carnival', dqn: [94.6, 96.4, 95.5, 91.5], rnd: [93.2, 94.2, 93.7, 90.7] },
  { game: 'Berzerk', dqn: [94.3, 96.5, 95.4, 77.4], rnd: [94.1, 95.2, 94.6, 78.4] },
  { game: 'Assault', dqn: [97.1, 93.6, 95.3, 93.8], rnd: [95.4, 94.2, 94.8, 95.3] },
  { game: 'UpNDown', dqn: [93.0, 97.7, 95.3, 93.1], rnd: [96.8, 99.1, 97.9, 97.4] },
  { game: 'Skiing', dqn: [94.1, 94.2, 94.2, 89.3], rnd: [95.8, 96.5, 96.2, 90.4] },
  { game: 'Riverraid', dqn: [89.3, 98.0, 93.5, 91.0], rnd: [93.5, 98.0, 95.7, 93.6] },
  { game: 'SpaceInvaders', dqn: [90.6, 95.9, 93.1, 97.3], rnd: [95.2, 98.7, 96.9, 97.1] },
  { game: 'TimePilot', dqn: [91.3, 94.3, 92.8, 94.6], rnd: [93.5, 94.7, 94.1, 96.6] },
  { game: 'Amidar', dqn: [86.3, 99.9, 92.6, 92.4], rnd: [75.8, 99.9, 86.2, 97.0] },
  { game: 'Freeway', dqn: [98.6, 87.3, 92.6, 90.2], rnd: [98.7, 87.3, 92.6, 90.2] },
  { game: 'Frostbite', dqn: [87.5, 97.5, 92.2, 87.1], rnd: [97.6, 99.5, 98.6, 92.7] },
  { game: 'Boxing', dqn: [96.1, 84.5, 89.9, 93.4], rnd: [96.5, 84.5, 90.1, 93.5] },
  { game: 'FishingDerby', dqn: [88.8, 84.6, 86.6, 73.6], rnd: [89.2, 85.6, 87.3, 75.2] },
  { game: 'Seaquest', dqn: [91.5, 81.3, 86.1, 91.4], rnd: [94.1, 87.9, 90.9, 90.3] },
  { game: 'Qbert', dqn: [74.7, 98.3, 84.9, 98.4], rnd: [94.4, 99.0, 96.6, 99.6] },
  { game: 'MsPacman', dqn: [72.1, 99.3, 83.6, 83.1], rnd: [77.9, 99.4, 87.4, 84.2] },
  { game: 'Hero', dqn: [79.0, 88.4, 83.4, 86.3], rnd: [92.4, 94.6, 93.5, 88.2] },
  { game: 'RoadRunner', dqn: [85.2, 78.7, 81.8, 87.4], rnd: [95.5, 97.5, 96.5, 93.1] },
  { game: 'ChopperCmd', dqn: [78.3, 79.5, 78.9, 86.7], rnd: [89.2, 89.4, 89.3, 78.1] },
  { game: 'Venture', dqn: [57.6, 100.0, 73.1, 91.3], rnd: [63.1, 99.9, 77.4, 92.1] },
  { game: 'DemonAttack', dqn: [59.5, 77.6, 67.3, 84.1], rnd: [62.6, 78.6, 69.7, 79.9] },
  { game: 'Alien', dqn: [51.2, 97.2, 67.1, 97.4], rnd: [51.4, 97.3, 67.3, 97.7] },
  { game: 'Pacman', dqn: [51.3, 88.6, 65.0, 77.4], rnd: [58.5, 92.7, 71.7, 80.4] },
  { game: 'Gopher', dqn: [98.3, 47.6, 64.1, 84.0], rnd: [98.3, 48.2, 64.7, 78.4] },
  { game: 'BattleZone', dqn: [81.8, 51.8, 63.4, 93.5], rnd: [81.1, 55.7, 66.0, 95.1] },
];

/* ==========================================================================
   Figure 1 · Dual Extraction Pipeline (REM vs. VEM), 51x Speed & Detection
   ========================================================================== */

export function OcatariDualPipelineChart() {
  const [tab, setTab] = useState('arch');
  const [activeMode, setActiveMode] = useState('rem');
  const [hoverSpeed, setHoverSpeed] = useState(null);
  const [hoverUnsup, setHoverUnsup] = useState(null);

  const renderArch = () => {
    const isRem = activeMode === 'rem';
    return (
      <div>
        <div className="sci-chart-controls" style={{ marginBottom: 10 }}>
          <button
            type="button"
            className={`sci-chart-tab ${isRem ? 'is-active' : ''}`}
            onClick={() => setActiveMode('rem')}
          >
            RAM Extraction Mode (REM · 51× Faster)
          </button>
          <button
            type="button"
            className={`sci-chart-tab ${!isRem ? 'is-active' : ''}`}
            onClick={() => setActiveMode('vem')}
          >
            Vision Extraction Mode (VEM · RGB Priors)
          </button>
        </div>
        <svg
          viewBox="0 0 860 315"
          className="sci-chart-svg"
          style={{ touchAction: 'pan-y' }}
          role="img"
          aria-label="OCAtari dual extraction pipeline comparing REM and VEM"
        >
          {/* Left: ALE Emulator box */}
          <rect x="14" y="28" width="194" height="254" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
          <text x="111" y="52" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">
            ALE Emulator (Atari 2600)
          </text>
          <text x="111" y="69" textAnchor="middle" fill="var(--text-muted)" fontSize="10">
            Proprietary 6502 binary ROM
          </text>

          {/* Mini Pong Frame inside ALE */}
          <rect x="33" y="84" width="156" height="96" rx="4" fill="#7c4720" stroke={!isRem ? PAL.amber : 'var(--border)'} strokeWidth={!isRem ? 2.2 : 1.1} />
          <rect x="33" y="84" width="156" height="14" fill="#b49272" opacity="0.65" />
          <rect x="33" y="172" width="156" height="8" fill="#b49272" opacity="0.75" />
          {/* Enemy paddle (left orange) + Player paddle (right green) + Ball */}
          <rect x="47" y="124" width="5" height="20" fill="#fbbf24" />
          {!isRem && <rect x="42" y="100" width="15" height="68" fill="none" stroke={PAL.rose} strokeWidth="1.5" strokeDasharray="3 2" />}
          <rect x="170" y="136" width="5" height="20" fill="#4ade80" />
          <rect x="110" y="132" width="4.5" height="5" fill="#f8fafc" />
          <text x="111" y="196" textAnchor="middle" fill="var(--text-muted)" fontSize="9.8" fontWeight="600">
            210×160 RGB Frame
          </text>

          {/* 128-byte RAM strip inside ALE */}
          <rect x="33" y="210" width="156" height="54" rx="5" fill="var(--bg-elevated)" stroke={isRem ? PAL.cobalt : 'var(--border)'} strokeWidth={isRem ? 2.2 : 1.1} />
          <text x="111" y="229" textAnchor="middle" fill={isRem ? PAL.cobalt : 'var(--text-muted)'} fontSize="10.2" fontWeight="700">
            128-Byte Emulator RAM
          </text>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <rect
              key={i}
              x={41 + i * 14.2}
              y={239}
              width="10.8"
              height="12"
              rx="1.5"
              fill={isRem && (i === 2 || i === 5 || i === 7) ? PAL.cobalt : 'var(--border)'}
              opacity={isRem && (i === 2 || i === 5 || i === 7) ? 0.95 : 0.45}
            />
          ))}

          {/* Middle Top: VEM */}
          <g opacity={isRem ? 0.42 : 1} style={{ cursor: 'pointer' }} onClick={() => setActiveMode('vem')}>
            <path d="M 208 132 C 238 132, 240 86, 266 86" fill="none" stroke={PAL.amber} strokeWidth={!isRem ? 2.6 : 1.5} strokeDasharray={!isRem ? 'none' : '4 3'} />
            <polygon points="264,81 274,86 264,91" fill={PAL.amber} />
            <rect x="274" y="28" width="272" height="114" rx="8" fill="var(--bg-elevated)" stroke={PAL.amber} strokeWidth={!isRem ? 2.2 : 1.2} />
            <text x="410" y="51" textAnchor="middle" fill={PAL.amber} fontSize="12.2" fontWeight="700">
              VEM · Vision Extraction Mode
            </text>
            <text x="410" y="71" textAnchor="middle" fill="var(--text-muted)" fontSize="10">
              Color-threshold filters + spatial priors
            </text>
            <text x="410" y="90" textAnchor="middle" fill="var(--text-muted)" fontSize="9.8" fontWeight="600">
              44 games · ~63.1 s / 10k steps
            </text>
            <text x="410" y="110" textAnchor="middle" fill="var(--text-muted)" fontSize="9.6">
              Visible pixels only (misses blinking or
            </text>
            <text x="410" y="126" textAnchor="middle" fill="var(--text-muted)" fontSize="9.6">
              occluded sprites); ideal for dataset audit
            </text>
            <path d="M 546 86 C 570 86, 572 138, 594 138" fill="none" stroke={PAL.amber} strokeWidth={!isRem ? 2.4 : 1.2} />
          </g>

          {/* Middle Bottom: REM */}
          <g opacity={!isRem ? 0.42 : 1} style={{ cursor: 'pointer' }} onClick={() => setActiveMode('rem')}>
            <path d="M 208 236 C 238 236, 240 220, 266 220" fill="none" stroke={PAL.cobalt} strokeWidth={isRem ? 2.6 : 1.5} strokeDasharray={isRem ? 'none' : '4 3'} />
            <polygon points="264,215 274,220 264,225" fill={PAL.cobalt} />
            <rect x="274" y="162" width="272" height="120" rx="8" fill="var(--bg-elevated)" stroke={PAL.cobalt} strokeWidth={isRem ? 2.2 : 1.2} />
            <text x="410" y="185" textAnchor="middle" fill={PAL.cobalt} fontSize="12.2" fontWeight="700">
              REM · RAM Extraction Mode
            </text>
            <text x="410" y="205" textAnchor="middle" fill="var(--text-muted)" fontSize="10">
              Decoded RAM offsets (−49, −14) &amp; flags
            </text>
            <text x="410" y="225" textAnchor="middle" fill={PAL.teal} fontSize="10" fontWeight="700">
              42 games · 1.27 s / 10k steps (51× faster)
            </text>
            <text x="410" y="245" textAnchor="middle" fill="var(--text-muted)" fontSize="9.6">
              Tracks blinking &amp; occluded sprites cleanly
            </text>
            <text x="410" y="261" textAnchor="middle" fill="var(--text-muted)" fontSize="9.6">
              93.9% F1 vs. 77.3% SPOC / 31.5% SPACE
            </text>
            <path d="M 546 220 C 570 220, 572 170, 594 170" fill="none" stroke={PAL.cobalt} strokeWidth={isRem ? 2.4 : 1.2} />
          </g>

          {/* Right: Structured Object-Centric State Output */}
          <polygon points="592,149 602,154 592,159" fill={isRem ? PAL.cobalt : PAL.amber} />
          <rect x="602" y="28" width="244" height="254" rx="8" fill="var(--bg-subtle)" stroke={PAL.teal} strokeWidth="1.6" />
          <text x="724" y="52" textAnchor="middle" fill={PAL.teal} fontSize="12.2" fontWeight="700">
            Object-Centric State (OC)
          </text>
          <text x="724" y="69" textAnchor="middle" fill="var(--text-muted)" fontSize="9.8">
            Shared (category, x, y, w, h, rgb) schema
          </text>

          {[
            { name: 'Player', coords: '(25, 76), 4×15', col: PAL.emerald, tag: 'Game' },
            { name: 'Enemy', coords: '(145, 91), 4×15', col: PAL.amber, tag: 'Game' },
            { name: 'Ball', coords: '(76, 78), 2×4', col: PAL.cobalt, tag: 'Game' },
            { name: 'PlayerScore', coords: '(104, 1), 4×20', col: PAL.slate, tag: 'HUD' },
            { name: 'EnemyScore', coords: '(36, 1), 12×20', col: PAL.slate, tag: 'HUD' },
          ].map((obj, idx) => (
            <g key={obj.name} transform={`translate(616, ${84 + idx * 36})`}>
              <rect x="0" y="0" width="216" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
              <rect x="0" y="0" width="4" height="30" rx="2" fill={obj.col} />
              <text x="12" y="13" fill="var(--text)" fontSize="10.4" fontWeight="700">
                {obj.name}
              </text>
              <text x="12" y="25" fill="var(--text-muted)" fontSize="9.4" fontFamily="monospace">
                {obj.coords}
              </text>
              <rect x="172" y="7" width="36" height="16" rx="3" fill={obj.tag === 'HUD' ? 'var(--bg-subtle)' : 'rgba(13,148,136,0.12)'} />
              <text x="190" y="18" textAnchor="middle" fill={obj.tag === 'HUD' ? 'var(--text-muted)' : PAL.teal} fontSize="8.8" fontWeight="600">
                {obj.tag}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  };

  const renderSpeed = () => {
    const W = 780;
    const rowH = 19;
    const padL = 104;
    const padR = 72;
    const padT = 26;
    const H = padT + OCATARI_SPEED.length * rowH + 34;
    const plotW = W - padL - padR;
    // Log scale from 0.3s to 300s
    const minLog = Math.log10(0.3);
    const maxLog = Math.log10(300);
    const xPos = (v) => padL + ((Math.log10(v) - minLog) / (maxLog - minLog)) * plotW;
    const ticks = [0.5, 1, 2, 5, 10, 20, 50, 100, 200];

    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="sci-chart-svg"
        style={{ touchAction: 'pan-y' }}
        role="img"
        aria-label="Execution time for 10,000 steps in REM vs VEM across 24 Atari games"
      >
        {ticks.map((t) => {
          const x = xPos(t);
          return (
            <g key={t}>
              <line x1={x} y1={padT} x2={x} y2={H - 28} stroke="var(--border)" strokeWidth="1" strokeDasharray={t === 1 || t === 10 || t === 100 ? 'none' : '2 3'} opacity={t === 1 || t === 10 || t === 100 ? 0.7 : 0.4} />
              <text x={x} y={H - 12} textAnchor="middle" fill="var(--text-muted)" fontSize="10">
                {t}s
              </text>
            </g>
          );
        })}
        <text x={padL + plotW / 2} y={14} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontWeight="600">
          Wall-Clock Execution Time per 10,000 Steps (seconds ± 1σ · log scale · lower is faster)
        </text>
        {OCATARI_SPEED.map((d, idx) => {
          const y = padT + idx * rowH;
          const cy = y + 9.5;
          const isHov = hoverSpeed === d.game;
          const ratio = (d.vem / d.rem).toFixed(0);
          const xR = xPos(d.rem);
          const xV = xPos(d.vem);
          const xRLo = xPos(Math.max(0.3, d.rem - d.remStd));
          const xRHi = xPos(Math.min(300, d.rem + d.remStd));
          const xVLo = xPos(Math.max(0.3, d.vem - d.vemStd));
          const xVHi = xPos(Math.min(300, d.vem + d.vemStd));
          return (
            <g
              key={d.game}
              onMouseEnter={() => setHoverSpeed(d.game)}
              onMouseLeave={() => setHoverSpeed(null)}
              style={{ cursor: 'pointer' }}
            >
              <rect x={0} y={y} width={W} height={rowH} fill={isHov ? 'var(--bg-subtle)' : 'transparent'} />
              <text x={padL - 8} y={y + 13} textAnchor="end" fill={isHov ? 'var(--text)' : 'var(--text-muted)'} fontSize="10.5" fontWeight={isHov ? '700' : '500'}>
                {d.game}
              </text>
              {/* Dumbbell span */}
              <line x1={xR} y1={cy} x2={xV} y2={cy} stroke={PAL.slate} strokeWidth={isHov ? 2.5 : 1.5} opacity="0.45" />
              {/* REM ±1σ whisker */}
              {xRHi - xRLo >= 2 && (
                <g stroke={PAL.cobalt} strokeWidth="1.4" opacity="0.88">
                  <line x1={xRLo} y1={cy} x2={xRHi} y2={cy} />
                  <line x1={xRLo} y1={cy - 3} x2={xRLo} y2={cy + 3} />
                  <line x1={xRHi} y1={cy - 3} x2={xRHi} y2={cy + 3} />
                </g>
              )}
              {/* VEM ±1σ whisker */}
              {xVHi - xVLo >= 2 && (
                <g stroke={PAL.rose} strokeWidth="1.4" opacity="0.88">
                  <line x1={xVLo} y1={cy} x2={xVHi} y2={cy} />
                  <line x1={xVLo} y1={cy - 3} x2={xVLo} y2={cy + 3} />
                  <line x1={xVHi} y1={cy - 3} x2={xVHi} y2={cy + 3} />
                </g>
              )}
              <circle cx={xR} cy={cy} r={isHov ? 5.2 : 4} fill={PAL.cobalt} />
              <circle cx={xV} cy={cy} r={isHov ? 5.2 : 4} fill={PAL.rose} />
              <text x={W - 8} y={y + 13} textAnchor="end" fill={PAL.teal} fontSize="10" fontWeight="700" fontFamily="monospace">
                {ratio}×
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  const renderUnsup = () => {
    const W = 760;
    const H = 290;
    const padL = 56;
    const padR = 24;
    const padT = 24;
    const padB = 50;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const groupW = plotW / OCATARI_UNSUP.length;
    const barW = Math.min(20, (groupW - 14) / 3);
    const yPos = (v) => padT + plotH * (1 - v / 100);

    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="sci-chart-svg"
        style={{ touchAction: 'pan-y' }}
        role="img"
        aria-label="F1-score comparison of SPACE, SPOC, and OCAtari REM"
      >
        {[0, 25, 50, 75, 100].map((t) => (
          <g key={t}>
            <line x1={padL} y1={yPos(t)} x2={W - padR} y2={yPos(t)} stroke="var(--border)" strokeWidth="1" strokeDasharray={t === 0 ? 'none' : '3 3'} />
            <text x={padL - 8} y={yPos(t) + 3.5} textAnchor="end" fill="var(--text-muted)" fontSize="10">
              {t}%
            </text>
          </g>
        ))}
        {OCATARI_UNSUP.map((d, i) => {
          const gx = padL + i * groupW + groupW / 2;
          const isHov = hoverUnsup === d.game;
          const series = [
            { k: 'space', v: d.space, c: PAL.slate },
            { k: 'spoc', v: d.spoc, c: PAL.amber },
            { k: 'rem', v: d.rem, c: PAL.cobalt },
          ];
          return (
            <g
              key={d.game}
              onMouseEnter={() => setHoverUnsup(d.game)}
              onMouseLeave={() => setHoverUnsup(null)}
              style={{ cursor: 'pointer' }}
            >
              {d.isMean && (
                <rect x={gx - groupW / 2 + 2} y={padT - 6} width={groupW - 4} height={plotH + 10} rx="4" fill="var(--bg-subtle)" opacity="0.65" />
              )}
              {series.map((s, j) => {
                const bx = gx + (j - 1) * (barW + 2) - barW / 2;
                const by = yPos(s.v);
                const bh = padT + plotH - by;
                return (
                  <g key={s.k}>
                    <rect x={bx} y={by} width={barW} height={Math.max(1, bh)} rx="2.5" fill={s.c} opacity={isHov ? 1 : 0.88} />
                    {(isHov || d.isMean) && (
                      <text x={bx + barW / 2} y={by - 4} textAnchor="middle" fill={s.c} fontSize="9.5" fontWeight="700">
                        {s.v.toFixed(1)}
                      </text>
                    )}
                  </g>
                );
              })}
              <text x={gx} y={H - 22} textAnchor="middle" fill={d.isMean ? 'var(--text)' : 'var(--text-muted)'} fontSize="10.5" fontWeight={d.isMean || isHov ? '700' : '500'}>
                {d.game}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  const activeSpeedRow = OCATARI_SPEED.find((r) => r.game === hoverSpeed);
  const activeUnsupRow = OCATARI_UNSUP.find((r) => r.game === hoverUnsup);

  const readout =
    tab === 'arch'
      ? activeMode === 'rem'
        ? 'REM decodes Atari 6502 RAM bytes directly into structured (x, y, w, h, rgb) object lists — 51.3× faster than VEM on average (1.27 s vs. 63.07 s per 10k steps) and tracks blinking/occluded sprites. Looking for GPU-native object states without RAM hacking? See JAXAtari.'
        : 'VEM extracts visible sprites directly from RGB frames using color filtering and spatial priors across 44 games — slower than REM, but serves as an independent visual oracle for validating REM and generating the ODA dataset.'
      : tab === 'speed'
        ? activeSpeedRow
          ? `${activeSpeedRow.game}: REM = ${activeSpeedRow.rem.toFixed(2)} ± ${activeSpeedRow.remStd.toFixed(2)} s vs. VEM = ${activeSpeedRow.vem.toFixed(2)} ± ${activeSpeedRow.vemStd.toFixed(2)} s per 10,000 steps (${(activeSpeedRow.vem / activeSpeedRow.rem).toFixed(1)}× speedup; Appendix K).`
          : 'Hover any game to inspect exact wall-clock runtime (±1σ, Appendix K) per 10,000 steps. Across 24 games: REM = 1.27 ± 0.42 s vs. VEM = 63.08 ± 46.56 s (51.3× mean speedup; up to 141× on Atlantis; Centipede VEM shows high 181.4 ± 64.4 s variance).'
        : activeUnsupRow
          ? `${activeUnsupRow.game} F1-Score (Table 2 · deterministic 500-frame sweep for REM): SPACE = ${activeUnsupRow.space.toFixed(1)}% · SPOC = ${activeUnsupRow.spoc.toFixed(1)}% · OCAtari REM = ${activeUnsupRow.rem.toFixed(1)}%.`
          : 'Hover any game to compare detection F1-scores (Table 2 reports single-sweep means; see MOC post for 5-seed SPACE/SPOC stds). REM averages 93.9% F1 vs. 77.3% for SPOC (MOC) and 31.5% for SPACE, while covering 28+ more games than AtariARI.';

  const legend =
    tab === 'speed'
      ? [
          { label: 'RAM Extraction (REM · mean 1.27s)', color: PAL.cobalt, circle: true },
          { label: 'Vision Extraction (VEM · mean 63.1s)', color: PAL.rose, circle: true },
        ]
      : tab === 'unsup'
        ? [
            { label: 'SPACE (Unsupervised · 31.5%)', color: PAL.slate },
            { label: 'SPOC / MOC (Unsupervised · 77.3%)', color: PAL.amber },
            { label: 'OCAtari REM (93.9%)', color: PAL.cobalt },
          ]
        : [
            { label: 'REM (RAM Extraction · 51× faster)', color: PAL.cobalt },
            { label: 'VEM (Vision Extraction)', color: PAL.amber },
            { label: 'Unified Object Schema', color: PAL.teal },
          ];

  return (
    <ChartCard
      title="Figure 1 · OCAtari Dual Extraction Pipeline, 51× Speedup & Detection Benchmarks"
      subtitle="Switch tabs to inspect how REM and VEM extract identical object schemas from ALE, their wall-clock speed across 24 games, and REM vs. SPACE/SPOC F1-scores."
      takeaway="Decoding Atari’s 128-byte RAM directly (REM) runs 51× faster than visual color filtering (VEM), tracks blinking/occluded sprites, and hits 93.9% mean F1 vs. 77.3% for SPOC."
      tabs={[
        { id: 'arch', label: 'REM vs. VEM Pipeline' },
        { id: 'speed', label: 'Speed (51× Faster)' },
        { id: 'unsup', label: 'vs. SPACE / SPOC' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={legend}
      readout={readout}
    >
      {tab === 'arch' && renderArch()}
      {tab === 'speed' && renderSpeed()}
      {tab === 'unsup' && renderUnsup()}
    </ChartCard>
  );
}

/* ==========================================================================
   Figure 2 · Object-Centric RL Parity (8 Games) & 43-Game REM Fidelity
   ========================================================================== */

export function OcatariEvalChart() {
  const [tab, setTab] = useState('ocrl');
  const [metricIdx, setMetricIdx] = useState(2); // 0=Prec, 1=Rec, 2=F1, 3=IoU
  const [agentKey, setAgentKey] = useState('dqn');
  const [hoverGame, setHoverGame] = useState(null);

  const metricNames = ['Precision', 'Recall', 'F1-Score', 'IoU'];
  const means = {
    dqn: [88.9, 92.3, 89.7, 90.7],
    rnd: [90.5, 93.5, 91.3, 91.0],
  };

  const sortedDet = useMemo(() => {
    return [...OCATARI_DETECTION].sort((a, b) => b[agentKey][metricIdx] - a[agentKey][metricIdx]);
  }, [agentKey, metricIdx]);

  const covSpread = useMemo(() => {
    const vals = OCATARI_DETECTION.map((d) => d[agentKey][metricIdx]).sort((a, b) => a - b);
    const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
    const sd = Math.sqrt(vals.reduce((a, b) => a + (b - mean) ** 2, 0) / vals.length);
    const q1 = vals[Math.floor(vals.length * 0.25)];
    const q3 = vals[Math.floor(vals.length * 0.75)];
    return { mean, sd, q1, q3 };
  }, [agentKey, metricIdx]);

  const renderOcRl = () => {
    const W = 760;
    const H = 310;
    const padL = 64;
    const padR = 24;
    const padT = 30;
    const padB = 48;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const minLog = Math.log10(2);
    const maxLog = Math.log10(3000);
    const yPos = (v) => padT + plotH * (1 - (Math.log10(Math.max(2, v)) - minLog) / (maxLog - minLog));
    const groupW = plotW / OCATARI_OC_RL.length;
    const barW = 24;
    const ticks = [5, 10, 50, 100, 500, 2000];

    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="sci-chart-svg"
        style={{ touchAction: 'pan-y' }}
        role="img"
        aria-label="Human-normalized score comparison of Object-Centric PPO vs Deep Pixel PPO on 8 Atari games"
      >
        {ticks.map((t) => {
          const y = yPos(t);
          const isHuman = t === 100;
          return (
            <g key={t}>
              <line
                x1={padL}
                y1={y}
                x2={W - padR}
                y2={y}
                stroke={isHuman ? PAL.rose : 'var(--border)'}
                strokeWidth={isHuman ? 1.5 : 1}
                strokeDasharray={isHuman ? '5 4' : '2 3'}
              />
              <text x={padL - 8} y={y + 3.5} textAnchor="end" fill={isHuman ? PAL.rose : 'var(--text-muted)'} fontSize="10" fontWeight={isHuman ? '700' : '400'}>
                {t}%
              </text>
            </g>
          );
        })}
        <text x={padL + 6 * groupW + groupW / 2} y={yPos(100) - 6} textAnchor="middle" fill={PAL.rose} fontSize="9.5" fontWeight="700">
          100% Human Baseline
        </text>
        <text x={14} y={padT + plotH / 2} transform={`rotate(-90 14 ${padT + plotH / 2})`} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontWeight="600">
          Human-Normalized Score (%, log scale)
        </text>

        {OCATARI_OC_RL.map((d, i) => {
          const cx = padL + i * groupW + groupW / 2;
          const isHov = hoverGame === d.game;
          const yDeep = yPos(d.deep);
          const yOc = yPos(d.oc);
          const baseY = padT + plotH;
          return (
            <g
              key={d.game}
              onMouseEnter={() => setHoverGame(d.game)}
              onMouseLeave={() => setHoverGame(null)}
              style={{ cursor: 'pointer' }}
            >
              <rect x={cx - groupW / 2 + 2} y={padT} width={groupW - 4} height={plotH} fill={isHov ? 'var(--bg-subtle)' : 'transparent'} opacity="0.55" />
              {/* Pixel PPO */}
              <rect x={cx - barW - 2} y={yDeep} width={barW} height={Math.max(2, baseY - yDeep)} rx="3" fill={PAL.amber} opacity={isHov ? 1 : 0.86} />
              {d.deepStd > 0 && (
                <g stroke="var(--text)" strokeWidth="1.6" opacity="0.88">
                  <line x1={cx - barW / 2 - 2} y1={yPos(d.deep + d.deepStd)} x2={cx - barW / 2 - 2} y2={yPos(Math.max(2, d.deep - d.deepStd))} />
                  <line x1={cx - barW / 2 - 6} y1={yPos(d.deep + d.deepStd)} x2={cx - barW / 2 + 2} y2={yPos(d.deep + d.deepStd)} />
                  {d.deep - d.deepStd > 2 && <line x1={cx - barW / 2 - 6} y1={yPos(d.deep - d.deepStd)} x2={cx - barW / 2 + 2} y2={yPos(d.deep - d.deepStd)} />}
                </g>
              )}
              {/* OC PPO */}
              <rect x={cx + 2} y={yOc} width={barW} height={Math.max(2, baseY - yOc)} rx="3" fill={PAL.cobalt} opacity={isHov ? 1 : 0.9} />
              {d.ocStd > 0 && (
                <g stroke="var(--text)" strokeWidth="1.6" opacity="0.88">
                  <line x1={cx + barW / 2 + 2} y1={yPos(d.oc + d.ocStd)} x2={cx + barW / 2 + 2} y2={yPos(Math.max(2, d.oc - d.ocStd))} />
                  <line x1={cx + barW / 2 - 2} y1={yPos(d.oc + d.ocStd)} x2={cx + barW / 2 + 6} y2={yPos(d.oc + d.ocStd)} />
                  {d.oc - d.ocStd > 2 && <line x1={cx + barW / 2 - 2} y1={yPos(d.oc - d.ocStd)} x2={cx + barW / 2 + 6} y2={yPos(d.oc - d.ocStd)} />}
                </g>
              )}
              {isHov && (
                <>
                  <text x={cx - barW / 2 - 2} y={yDeep - 6} textAnchor="middle" fill={PAL.amber} fontSize="9.5" fontWeight="700">
                    {d.deep >= 1000 ? `${(d.deep / 1000).toFixed(1)}k` : d.deep.toFixed(0)}%
                  </text>
                  <text x={cx + barW / 2 + 2} y={yOc - 6} textAnchor="middle" fill={PAL.cobalt} fontSize="9.5" fontWeight="700">
                    {d.oc >= 1000 ? `${(d.oc / 1000).toFixed(1)}k` : d.oc.toFixed(0)}%
                  </text>
                </>
              )}
              <text x={cx} y={H - 22} textAnchor="middle" fill={isHov ? 'var(--text)' : 'var(--text-muted)'} fontSize="10.8" fontWeight={isHov ? '700' : '500'}>
                {d.game}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  const renderCoverage = () => {
    const W = 780;
    const H = 310;
    const padL = 48;
    const padR = 20;
    const padT = 26;
    const padB = 96;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const colW = plotW / sortedDet.length;
    const meanVal = means[agentKey][metricIdx];
    const yPos = (v) => padT + plotH * (1 - v / 100);

    return (
      <div>
        <div className="sci-chart-controls" style={{ marginBottom: 10, flexWrap: 'wrap', gap: 6 }}>
          {metricNames.map((m, idx) => (
            <button
              key={m}
              type="button"
              className={`sci-chart-tab ${metricIdx === idx ? 'is-active' : ''}`}
              onClick={() => setMetricIdx(idx)}
            >
              {m} ({means[agentKey][idx]}%)
            </button>
          ))}
          <span style={{ marginLeft: 'auto', display: 'inline-flex', gap: 6 }}>
            <button type="button" className={`sci-chart-tab ${agentKey === 'dqn' ? 'is-active' : ''}`} onClick={() => setAgentKey('dqn')}>
              DQN Frames
            </button>
            <button type="button" className={`sci-chart-tab ${agentKey === 'rnd' ? 'is-active' : ''}`} onClick={() => setAgentKey('rnd')}>
              Random Frames
            </button>
          </span>
        </div>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="sci-chart-svg"
          style={{ touchAction: 'pan-y' }}
          role="img"
          aria-label="REM object extraction fidelity across 43 Atari games"
        >
          {[0, 25, 50, 75, 100].map((t) => (
            <g key={t}>
              <line x1={padL} y1={yPos(t)} x2={W - padR} y2={yPos(t)} stroke="var(--border)" strokeWidth="1" strokeDasharray={t === 0 ? 'none' : '2 3'} />
              <text x={padL - 8} y={yPos(t) + 3.5} textAnchor="end" fill="var(--text-muted)" fontSize="10">
                {t}%
              </text>
            </g>
          ))}
          {/* Cross-game IQR [Q1-Q3] shaded band & mean reference line */}
          <rect
            x={padL}
            y={yPos(covSpread.q3)}
            width={plotW}
            height={Math.max(2, yPos(covSpread.q1) - yPos(covSpread.q3))}
            fill={PAL.teal}
            fillOpacity="0.1"
          />
          <line x1={padL} y1={yPos(meanVal)} x2={W - padR} y2={yPos(meanVal)} stroke={PAL.teal} strokeWidth="1.5" strokeDasharray="5 3" />
          <text x={W - padR - 4} y={yPos(meanVal) - 5} textAnchor="end" fill={PAL.teal} fontSize="9.3" fontWeight="700">
            43-Game Mean: {meanVal.toFixed(1)} ± {covSpread.sd.toFixed(1)}% · IQR [{covSpread.q1.toFixed(1)}–{covSpread.q3.toFixed(1)}%]
          </text>

          {sortedDet.map((d, i) => {
            const val = d[agentKey][metricIdx];
            const bx = padL + i * colW + 1.5;
            const bw = Math.max(4, colW - 3);
            const by = yPos(val);
            const isHov = hoverGame === d.game;
            const col = val >= 90 ? PAL.cobalt : val >= 80 ? PAL.teal : PAL.amber;
            return (
              <g
                key={d.game}
                onMouseEnter={() => setHoverGame(d.game)}
                onMouseLeave={() => setHoverGame(null)}
                style={{ cursor: 'pointer' }}
              >
                <rect x={bx} y={by} width={bw} height={Math.max(2, padT + plotH - by)} rx="1.5" fill={col} opacity={isHov ? 1 : 0.84} />
                <text
                  x={bx + bw / 2}
                  y={padT + plotH + 8}
                  transform={`rotate(-65 ${bx + bw / 2} ${padT + plotH + 8})`}
                  textAnchor="end"
                  fill={isHov ? 'var(--text)' : 'var(--text-muted)'}
                  fontSize="8.8"
                  fontWeight={isHov ? '700' : '400'}
                >
                  {d.game}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  const hovRl = OCATARI_OC_RL.find((r) => r.game === hoverGame);
  const hovDet = OCATARI_DETECTION.find((r) => r.game === hoverGame);

  const readout =
    tab === 'ocrl'
      ? hovRl
        ? `${hovRl.game} (20M frames, 3 seeds, ±1σ): Deep Pixel PPO = ${hovRl.deep.toFixed(1)}${hovRl.deepStd > 0 ? ` ± ${hovRl.deepStd.toFixed(1)}` : ''}% HNS · OCAtari REM PPO (2×64 MLP) = ${hovRl.oc.toFixed(1)}${hovRl.ocStd > 0 ? ` ± ${hovRl.ocStd.toFixed(1)}` : ''}% HNS${hovRl.note ? ` (${hovRl.note}; error bars clipped above Fig. 4 axis)` : ''}.`
        : 'Hover any game to inspect Human-Normalized Scores (% ± 1σ across 3 seeds). A compact 2×64 MLP trained on OCAtari REM object coordinates matches or beats a full CNN across all 8 benchmarked games (notably Asterix 58.7 ± 7.4% vs. 23.1 ± 1.8% and Kangaroo 91.3 ± 44.7% vs. 24.7 ± 9.4%).'
      : hovDet
        ? `${hovDet.game} (${agentKey === 'dqn' ? 'DQN' : 'Random'} 500-frame deterministic sweep): Precision ${hovDet[agentKey][0].toFixed(1)}% · Recall ${hovDet[agentKey][1].toFixed(1)}% · F1 ${hovDet[agentKey][2].toFixed(1)}% · IoU ${hovDet[agentKey][3].toFixed(1)}%.`
        : `Hover any of the 43 games to inspect REM accuracy against VEM (${agentKey === 'dqn' ? 'DQN' : 'Random'} single 500-frame sweeps; shaded band shows cross-game IQR [${covSpread.q1.toFixed(1)}–${covSpread.q3.toFixed(1)}%], SD ±${covSpread.sd.toFixed(1)}%). Lower precision on Alien or Venture occurs because REM intentionally tracks blinking/occluded sprites in RAM.`;

  const legend =
    tab === 'ocrl'
      ? [
          { label: 'Deep Pixel PPO (CNN, 4-frame stack)', color: PAL.amber },
          { label: 'OCAtari REM PPO (2×64 MLP)', color: PAL.cobalt },
          { label: '100% Human Baseline', color: PAL.rose, dashed: true },
        ]
      : [
          { label: '≥ 90% Fidelity', color: PAL.cobalt },
          { label: '80–90% Fidelity', color: PAL.teal },
          { label: '< 80% (blinking / hidden sprites)', color: PAL.amber },
        ];

  return (
    <ChartCard
      title="Figure 2 · Object-Centric PPO Performance & 43-Game REM Fidelity"
      subtitle="Compare 2×64 MLP object-centric PPO against 4-frame CNN PPO on 8 Atari games (Fig. 4), or inspect REM detection scores across all 43 evaluated games (Appendix Table 1)."
      takeaway="Compact 2×64 MLPs on OCAtari REM objects match or beat pixel CNNs across all 8 games (3.7× higher HNS on Kangaroo), backed by ~90% mean F1 and IoU across 43 games."
      tabs={[
        { id: 'ocrl', label: 'OC-PPO vs. Pixel PPO (8 Games)' },
        { id: 'coverage', label: '43-Game REM Accuracy' },
      ]}
      activeTab={tab}
      onTabChange={(next) => {
        setTab(next);
        setHoverGame(null);
      }}
      legend={legend}
      readout={readout}
    >
      {tab === 'ocrl' ? renderOcRl() : renderCoverage()}
    </ChartCard>
  );
}
