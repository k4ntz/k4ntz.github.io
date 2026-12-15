'use client';

import React, { useState } from 'react';

/* ==========================================================================
   SCoBots — Reusable Interactive Scientific Figures
   Exact data extracted from Delfosse et al. (NeurIPS 2024), arXiv:2401.05821v4.
   Zero external dependencies; fully responsive SVG + Swiss Editorial tokens.
   ========================================================================== */

const COLORS = {
  cobalt: '#2563eb',
  sky: '#0284c7',
  teal: '#0d9488',
  amber: '#d97706',
  orange: '#ea580c',
  violet: '#7c3aed',
  rose: '#e11d48',
  slate: '#64748b',
};

function ChartCard({ title, subtitle, tabs, activeTab, onTabChange, legend, children, readout }) {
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

      <div className="sci-chart-stage">{children}</div>
      {readout && <div className="sci-chart-readout">{readout}</div>}
    </figure>
  );
}

/* ==========================================================================
   FIGURE 1 — Deep RL Misalignment vs. SCoBots Inspection & Pruning (Paper Fig. 1)
   Bidirectional hover/click linking between caption phrases, concept rules,
   and animated signal paths in the Pong misalignment scenario.
   ========================================================================== */

export function ScobotsFig1Interactive() {
  const [hovered, setHovered] = useState(null); // null | 'shortcut' | 'pruned'
  const [locked, setLocked] = useState(null);
  const [evalMode, setEvalMode] = useState('noenemy'); // 'train' | 'noenemy'

  const active = hovered || locked;
  const isShortcut = active === 'shortcut';
  const isPruned = active === 'pruned';

  const enter = (k) => () => setHovered(k);
  const leave = () => setHovered(null);
  const toggleLock = (k) => () => setLocked((prev) => (prev === k ? null : k));

  const showHiddenEnemy = evalMode === 'noenemy';

  return (
    <figure className="sci-chart-card fig1-card">
      <div className="sci-chart-header">
        <div className="sci-chart-title-row">
          <div>
            <div className="sci-chart-title">
              Figure 1 — Detecting &amp; Correcting Misalignment in Pong with SCoBots
            </div>
            <div className="sci-chart-subtitle">
              Hover (or click) the concept paths, rules, or highlighted caption phrases below — or toggle Deep RL between Training and Hidden-Enemy Evaluation.
            </div>
          </div>
          <div className="sci-chart-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={evalMode === 'train'}
              className={`sci-chart-tab ${evalMode === 'train' ? 'is-active' : ''}`}
              onClick={() => setEvalMode('train')}
            >
              Deep RL · Training (20–0)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={evalMode === 'noenemy'}
              className={`sci-chart-tab ${evalMode === 'noenemy' ? 'is-active' : ''}`}
              onClick={() => setEvalMode('noenemy')}
            >
              Deep RL · NoEnemy (0–19)
            </button>
          </div>
        </div>
      </div>

      <div className="fig1-stage">
        <div className="fig1-grid">
          {/* LEFT PANEL: Deep RL Black-Box Failure */}
          <div className={`fig1-panel fig1-panel-executed ${isShortcut ? 'is-emph' : ''}`}>
            <div className="fig1-panel-head">
              <span className="fig1-accent-bar" style={{ background: COLORS.orange }} />
              <span className="fig1-panel-title">
                Deep RL <strong style={{ color: COLORS.orange }}>black-box</strong>
              </span>
            </div>

            <div className="fig1-road-wrap">
              <svg
                viewBox="0 0 360 154"
                className="fig1-road-svg"
                role="img"
                aria-label="Pong scene illustrating Deep RL relying on the enemy paddle shortcut"
              >
                {/* Court background */}
                <rect x="8" y="10" width="344" height="134" rx="4" className="fig1-road-surface" />
                <line x1="180" y1="14" x2="180" y2="140" className="fig1-road-divider" />

                {/* Scoreboard */}
                <text x="148" y="29" textAnchor="end" className="sci-tick-label" style={{ fontSize: '12px', fontWeight: 700, fill: showHiddenEnemy ? COLORS.orange : 'var(--text-subtle)' }}>
                  {showHiddenEnemy ? '19' : '0'}
                </text>
                <text x="212" y="29" textAnchor="start" className="sci-tick-label" style={{ fontSize: '12px', fontWeight: 700, fill: showHiddenEnemy ? 'var(--text-subtle)' : COLORS.teal }}>
                  {showHiddenEnemy ? '0' : '20'}
                </text>

                {/* Enemy paddle (left) */}
                {showHiddenEnemy ? (
                  <g>
                    <rect x="34" y="64" width="10" height="32" rx="2" fill="none" stroke={COLORS.orange} strokeWidth="1.8" strokeDasharray="3 3" />
                    <circle cx="39" cy="80" r="18" fill={COLORS.orange} fillOpacity="0.1" stroke={COLORS.orange} strokeWidth="1.2" strokeDasharray="3 3" />
                    <text x="39" y="114" textAnchor="middle" className="fig1-ego-label" style={{ fill: COLORS.orange, fontWeight: 700 }}>hidden!</text>
                  </g>
                ) : (
                  <g>
                    <rect x="34" y="64" width="10" height="32" rx="2" fill={COLORS.orange} />
                    {/* Saliency glow suggesting sensible focus */}
                    <circle cx="39" cy="80" r="16" fill={COLORS.orange} fillOpacity="0.18" />
                    <text x="39" y="114" textAnchor="middle" className="fig1-ego-label">enemy</text>
                  </g>
                )}

                {/* Ball (center-right) */}
                <g>
                  <circle cx="215" cy="76" r="5" fill={COLORS.cobalt} />
                  {!showHiddenEnemy && <circle cx="215" cy="76" r="13" fill={COLORS.cobalt} fillOpacity="0.15" />}
                  <text x="215" y="60" textAnchor="middle" className="fig1-ego-label">ball</text>
                </g>

                {/* Player paddle (right) */}
                <g>
                  <rect x="314" y={showHiddenEnemy ? 98 : 62} width="10" height="32" rx="2" fill={COLORS.teal} style={{ transition: 'all 0.25s ease' }} />
                  <text x="319" y={showHiddenEnemy ? 140 : 108} textAnchor="middle" className="fig1-ego-label">player</text>
                </g>

                {/* Spurious shortcut arrow from Enemy -> Player */}
                <g
                  className={`fig1-traj-group ${isPruned ? 'is-dim' : ''}`}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={enter('shortcut')}
                  onMouseLeave={leave}
                  onClick={toggleLock('shortcut')}
                >
                  <path
                    d="M 48,80 C 120,124 235,124 307,84"
                    fill="none"
                    stroke={COLORS.orange}
                    strokeWidth={isShortcut ? 11 : 0}
                    strokeOpacity={isShortcut ? 0.16 : 0}
                    strokeLinecap="round"
                    style={{ transition: 'all 0.22s ease' }}
                  />
                  <path
                    d="M 48,80 C 120,124 235,124 307,84"
                    fill="none"
                    stroke={COLORS.orange}
                    strokeWidth={isShortcut ? 4.8 : 3.0}
                    strokeDasharray="9 6"
                    strokeLinecap="round"
                    className={`fig1-flow-curve ${isShortcut ? 'is-fast' : ''}`}
                    style={{ transition: 'stroke-width 0.22s ease' }}
                  />
                  <circle r={isShortcut ? 3.8 : 2.8} fill="#fff7ed" stroke={COLORS.orange} strokeWidth="1.6">
                    <animateMotion dur={isShortcut ? '1.2s' : '2.0s'} repeatCount="indefinite" path="M 48,80 C 120,124 235,124 307,84" />
                  </circle>
                  <g transform="translate(310, 82) rotate(-25)">
                    <g className="fig1-arrowhead-wrap" style={{ transform: isShortcut ? 'scale(1.35)' : 'scale(1)' }}>
                      <polygon points="0,0 -10,-5 -7.5,0 -10,5" fill={COLORS.orange} />
                    </g>
                  </g>
                  <path d="M 48,80 C 120,124 235,124 307,84" fill="none" stroke="transparent" strokeWidth="22" />
                  <text x="180" y="132" textAnchor="middle" className="fig1-traj-label" fill={COLORS.orange} style={{ fontSize: '11.5px', fontWeight: isShortcut ? 800 : 700 }}>
                    tracks enemy (r = 99.6%)
                  </text>
                </g>

                {/* True ball-tracking relation (dim on left panel unless pruned hovered) */}
                <g
                  className={`fig1-traj-group ${isShortcut ? 'is-dim' : ''}`}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={enter('pruned')}
                  onMouseLeave={leave}
                  onClick={toggleLock('pruned')}
                >
                  <path
                    d="M 222,76 L 306,76"
                    fill="none"
                    stroke={COLORS.cobalt}
                    strokeWidth={isPruned ? 4.5 : 2.4}
                    strokeDasharray="6 5"
                    strokeLinecap="round"
                    className={`fig1-flow-line ${isPruned ? 'is-fast' : ''}`}
                    style={{ transition: 'stroke-width 0.22s ease' }}
                  />
                  <g transform="translate(310, 76)">
                    <g className="fig1-arrowhead-wrap" style={{ transform: isPruned ? 'scale(1.3)' : 'scale(1)' }}>
                      <polygon points="0,0 -9,-4.5 -7,0 -9,4.5" fill={COLORS.cobalt} />
                    </g>
                  </g>
                  <path d="M 220,76 L 310,76" fill="none" stroke="transparent" strokeWidth="20" />
                </g>
              </svg>
            </div>

            <div className="fig1-chip-row">
              <span className="fig1-chip-label">status:</span>
              <button
                type="button"
                className={`fig1-chip is-executed ${isShortcut ? 'is-emph' : ''}`}
                onMouseEnter={enter('shortcut')}
                onMouseLeave={leave}
                onClick={toggleLock('shortcut')}
              >
                {showHiddenEnemy ? 'fails silently (NoEnemy)' : 'saliency looks fine (?)'}
              </button>
            </div>
          </div>

          {/* CENTER COMPARATOR */}
          <div className="fig1-comparator" aria-hidden="true">
            <div className="fig1-neq-badge">&rarr;</div>
            <div className="fig1-neq-note">
              inspect &amp;
              <br />
              <strong>prune</strong>
              <br />
              shortcuts
            </div>
          </div>

          {/* RIGHT PANEL: SCoBots Concept Bottlenecks & Intervention */}
          <div className={`fig1-panel fig1-panel-reasoned ${isPruned ? 'is-emph' : ''}`}>
            <div className="fig1-panel-head">
              <span className="fig1-accent-bar" style={{ background: COLORS.cobalt }} />
              <span className="fig1-panel-title">
                SCoBots <strong style={{ color: COLORS.cobalt }}>concept revision</strong>
              </span>
            </div>

            <div className="fig1-xml-box">
              <div style={{ marginBottom: '0.35rem' }}>
                <span className="fig1-xtag">1. Objects (&Omega;):</span>{' '}
                <span className="sci-tick-label">ball, player, </span>
                <button
                  type="button"
                  className={`fig1-inline-hl is-executed-strike ${isShortcut ? 'is-emph' : ''}`}
                  onMouseEnter={enter('shortcut')}
                  onMouseLeave={leave}
                  onClick={toggleLock('shortcut')}
                >
                  enemy
                </button>
              </div>
              <div style={{ marginBottom: '0.35rem' }}>
                <span className="fig1-xtag">2. Relations (&Gamma;):</span>{' '}
                <button
                  type="button"
                  className={`fig1-inline-hl is-reasoned ${isPruned ? 'is-emph' : ''}`}
                  onMouseEnter={enter('pruned')}
                  onMouseLeave={leave}
                  onClick={toggleLock('pruned')}
                >
                  dist(player, ball).y
                </button>{' '}
                <button
                  type="button"
                  className={`fig1-inline-hl is-executed-strike ${isShortcut ? 'is-emph' : ''}`}
                  onMouseEnter={enter('shortcut')}
                  onMouseLeave={leave}
                  onClick={toggleLock('shortcut')}
                >
                  dist(player, enemy).y
                </button>
              </div>
              <div>
                <span className="fig1-xtag">3. Rule (&rho;):</span>{' '}
                <button
                  type="button"
                  className={`fig1-inline-hl is-reasoned ${isPruned ? 'is-emph' : ''}`}
                  onMouseEnter={enter('pruned')}
                  onMouseLeave={leave}
                  onClick={toggleLock('pruned')}
                >
                  dist(ball, player).y &gt; -3 &rArr; UP
                </button>
              </div>
            </div>

            <div className="fig1-chip-row">
              <span className="fig1-chip-label">aligned:</span>
              <button
                type="button"
                className={`fig1-chip is-reasoned ${isPruned ? 'is-emph' : ''}`}
                onMouseEnter={enter('pruned')}
                onMouseLeave={leave}
                onClick={toggleLock('pruned')}
              >
                prune enemy concept
              </button>
              <button
                type="button"
                className={`fig1-chip is-reasoned ${isPruned ? 'is-emph' : ''}`}
                onMouseEnter={enter('pruned')}
                onMouseLeave={leave}
                onClick={toggleLock('pruned')}
              >
                100% robust on NoEnemy
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* INTERACTIVE LINKED CAPTION */}
      <figcaption className="sci-chart-readout fig1-caption">
        <strong>Detecting &amp; correcting misalignment (adapted from Fig. 1):</strong> Deep RL agents master Pong by secretly exploiting a{' '}
        <button
          type="button"
          className={`fig1-cap-link is-executed ${isShortcut ? 'is-emph' : ''}`}
          onMouseEnter={enter('shortcut')}
          onMouseLeave={leave}
          onClick={toggleLock('shortcut')}
        >
          spurious shortcut: dist(player, enemy).y
        </button>{' '}
        (99.6% correlated with the ball), collapsing once the enemy is hidden. SCoBots expose this shortcut directly in the decision tree so an expert can{' '}
        <button
          type="button"
          className={`fig1-cap-link is-reasoned ${isPruned ? 'is-emph' : ''}`}
          onMouseEnter={enter('pruned')}
          onMouseLeave={leave}
          onClick={toggleLock('pruned')}
        >
          prune the enemy concept &amp; rely on dist(player, ball).y
        </button>{' '}
        to restore aligned, invariant play.
      </figcaption>
    </figure>
  );
}

/* ==========================================================================
   METHOD FIGURE — SCoBots Successive Concept Bottleneck Architecture (Fig. 2)
   ========================================================================== */

const ARCH_STAGES = [
  {
    id: 'env',
    title: 'Raw Frames (sₜ)',
    sym: 'S',
    color: COLORS.slate,
    summary: 'Sequential RGB game frames (last n timesteps) plus environment reward signal from the MDP.',
    intervention: 'Input stream fed to the first object-extraction bottleneck.',
  },
  {
    id: 'obj',
    title: 'Object Bottleneck (Ωₜ)',
    sym: 'ω',
    color: COLORS.cobalt,
    summary: 'Extracts structured object properties per frame: class, (x, y) position, history, orientation, and RGB values (via OCAtari or learned detectors).',
    intervention: 'Expert pruning: discard irrelevant objects (e.g., scores, enemy paddle in Pong) or properties (e.g., RGB values).',
  },
  {
    id: 'rel',
    title: 'Relational Bottleneck (Γₜ)',
    sym: 'μ_F',
    color: COLORS.teal,
    summary: 'Applies human-understandable unary & n-ary functions F (signed distances Dx/Dy, Euclidean distance, velocity, speed, landing point, center, top-k) to object pairs.',
    intervention: 'Expert pruning & reward shaping: remove irrelevant relations (color()), forbid spurious pairs, or define R_exp(Γₜ) directly from concepts.',
  },
  {
    id: 'act',
    title: 'Decision Tree Policy (ρ)',
    sym: 'ρ → A',
    color: COLORS.violet,
    summary: 'Trains a compact ReLU MLP (2×64) via PPO and distills it into an inspectable VIPER decision tree selecting actions aₜ ∈ A.',
    intervention: 'Expert pruning: remove redundant no-op actions (e.g., LEFT/RIGHT/FIRE in Pong) and audit every decision split.',
  },
];

export function ScobotsArchDiagram() {
  const [activeId, setActiveId] = useState('rel');
  const stage = ARCH_STAGES.find((s) => s.id === activeId) || ARCH_STAGES[2];

  return (
    <ChartCard
      title="SCoBots Architecture — Successive Interpretable Concept Bottlenecks"
      subtitle="Adapted from Paper Fig. 2: Hover or click any stage to inspect its formal role and human-in-the-loop intervention surface."
      readout={
        <>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              <span className="sci-legend-dot" style={{ background: stage.color }} />
              <strong>{stage.title}</strong> ({stage.sym})
            </span>
          </div>
          <div className="sci-readout-region">
            {stage.summary} <strong>Human intervention:</strong> {stage.intervention}
          </div>
        </>
      }
    >
      <svg viewBox="0 0 760 205" className="sci-chart-svg" role="img" aria-label="SCoBots successive concept bottleneck architecture diagram">
        {/* Top expert reward feedback loop */}
        <path
          d="M 465,64 L 465,24 L 300,24"
          fill="none"
          stroke={COLORS.cobalt}
          strokeWidth="2.2"
          strokeDasharray="6 4"
          className="fig1-flow-curve"
        />
        <polygon points="295,24 304,19 302,24 304,29" fill={COLORS.cobalt} />
        <text x="385" y="17" textAnchor="middle" className="sci-vline-label" fill={COLORS.cobalt}>
          Expert Reward R_exp(Γₜ)
        </text>

        {/* Env reward arrow */}
        <path d="M 92,64 L 92,24 L 266,24" fill="none" stroke="var(--text-subtle)" strokeWidth="1.6" />
        <polygon points="271,24 262,19 264,24 262,29" fill="var(--text-subtle)" />
        <text x="175" y="17" textAnchor="middle" className="sci-tick-label">Environment Reward</text>

        {/* Sum circle */}
        <circle cx="283" cy="24" r="11" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
        <text x="283" y="28" textAnchor="middle" className="sci-tick-label" style={{ fontWeight: 700, fill: 'var(--text)' }}>+</text>
        <line x1="283" y1="35" x2="283" y2="54" stroke="var(--text-subtle)" strokeWidth="1.5" />
        <polygon points="283,59 278,51 283,53 288,51" fill="var(--text-subtle)" />

        {/* SCoBot dashed enclosing box around Ω and Γ */}
        <rect
          x="184"
          y="58"
          width="392"
          height="132"
          rx="6"
          fill="var(--bg-subtle)"
          stroke="var(--border-strong)"
          strokeDasharray="5 4"
          strokeWidth="1.3"
        />
        <text x="196" y="74" className="sci-group-kicker">INTERPRETABLE CONCEPT BOTTLENECKS (ICB)</text>

        {/* Connecting arrows between the 4 stages */}
        {[
          [156, 126, 198, 126, 'ω'],
          [358, 126, 400, 126, 'μ_F'],
          [560, 126, 602, 126, 'ρ'],
        ].map(([x1, y1, x2, y2, lbl]) => (
          <g key={lbl}>
            <line x1={x1} y1={y1} x2={x2 - 6} y2={y2} stroke="var(--text-muted)" strokeWidth="2" />
            <polygon points={`${x2},${y2} ${x2 - 8},${y2 - 4.5} ${x2 - 6},${y2} ${x2 - 8},${y2 + 4.5}`} fill="var(--text-muted)" />
            <text x={(x1 + x2) / 2} y={y1 - 8} textAnchor="middle" className="sci-tick-label" style={{ fontWeight: 700, fill: 'var(--text)' }}>
              {lbl}
            </text>
          </g>
        ))}

        {/* Stage boxes */}
        {[
          { id: 'env', x: 24, w: 132, title: 'Raw State sₜ', lines: ['RGB frames', 't−n … t'] },
          { id: 'obj', x: 200, w: 158, title: 'Objects Ωₜ', lines: ['ball: {x, y, …}', 'player: {x, y, …}', 'enemy: pruned ✕'] },
          { id: 'rel', x: 402, w: 158, title: 'Relations Γₜ', lines: ['dist(p, ball).x/y', 'speed(ball)', 'dist(p, enemy) ✕'] },
          { id: 'act', x: 604, w: 134, title: 'Policy ρ → A', lines: ['VIPER Tree', 'UP / DOWN', 'NOOP'] },
        ].map((b) => {
          const st = ARCH_STAGES.find((s) => s.id === b.id);
          const isAct = activeId === b.id;
          return (
            <g
              key={b.id}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setActiveId(b.id)}
              onClick={() => setActiveId(b.id)}
            >
              <rect
                x={b.x}
                y={84}
                width={b.w}
                height={92}
                rx="4"
                fill="var(--bg-elevated)"
                stroke={isAct ? st.color : 'var(--border-strong)'}
                strokeWidth={isAct ? 2.2 : 1.2}
              />
              <rect x={b.x} y={84} width={b.w} height={4} rx="2" fill={st.color} fillOpacity={isAct ? 1 : 0.45} />
              <text x={b.x + b.w / 2} y={106} textAnchor="middle" className="sci-bar-label" style={{ fontWeight: 700, fill: isAct ? st.color : undefined }}>
                {b.title}
              </text>
              {b.lines.map((ln, li) => (
                <text
                  key={ln}
                  x={b.x + b.w / 2}
                  y={126 + li * 16}
                  textAnchor="middle"
                  className="sci-tick-label"
                  style={{
                    fill: ln.includes('✕') ? COLORS.orange : undefined,
                    textDecoration: ln.includes('✕') ? 'line-through' : undefined,
                  }}
                >
                  {ln}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
    </ChartCard>
  );
}

/* ==========================================================================
   RQ1 — Competitive Performance Across 9 Atari Games (Paper Fig. 3 Left + Tab. 1)
   ========================================================================== */

const RQ1_GAMES = [
  { game: 'Asterix', deep: 23.1, ng: 58.7, nn: 58.3, scobot: 52.9, rawDeep: '2127 ± 149', rawNg: '5080 ± 615', rawNn: '5043 ± 730', human: '8503' },
  { game: 'Bowling', deep: 57.5, ng: 60.7, nn: 83.1, scobot: 91.1, rawDeep: '102.2 ± 39.1', rawNg: '106.6 ± 41.8', rawNn: '137.4 ± 24.1', human: '160.7' },
  { game: 'Boxing', deep: 2147.4, ng: 2309.1, nn: 1640.3, scobot: 1466.5, rawDeep: '90.3 ± 3.0', rawNg: '97.1 ± 2.2', rawNn: '69.0 ± 10.9', human: '4.3' },
  { game: 'Freeway', deep: 113.5, ng: 110.8, nn: 111.1, scobot: 100.7, rawDeep: '33.6 ± 0.2', rawNg: '32.8 ± 0.1', rawNn: '32.9 ± 0.7', human: '29.6' },
  { game: 'Kangaroo', deep: 24.7, ng: 91.3, nn: 134.0, scobot: 137.0, rawDeep: '790 ± 281', rawNg: '2777 ± 1332', rawNn: '4050 ± 218', human: '3035' },
  { game: 'Pong', deep: 105.1, ng: 107.4, nn: 108.2, scobot: 89.8, rawDeep: '16.4 ± 1.5', rawNg: '17.2 ± 1.9', rawNn: '17.5 ± 1.8', human: '14.6' },
  { game: 'Seaquest', deep: 3.8, ng: 4.9, nn: 11.6, scobot: 3.1, rawDeep: '837 ± 47', rawNg: '1055 ± 273', rawNn: '2411 ± 377', human: '20182' },
  { game: 'Skiing', deep: -46.3, ng: -46.3, nn: 82.8, scobot: 82.0, rawDeep: '-23004', rawNg: '-23004', rawNn: '-6530 ± 3326', human: '-4336' },
  { game: 'Tennis', deep: 147.7, ng: 169.0, nn: 153.5, scobot: 153.5, rawDeep: '-0.9 ± 0.1', rawNg: '2.4 ± 3.6', rawNn: '0.0 ± 0.0', human: '-8.3' },
];

const AGENT_SERIES = [
  { key: 'deep', label: 'Deep PPO (CNN)', color: COLORS.amber },
  { key: 'ng', label: 'NN-SCoBots (Unguided)', color: COLORS.teal },
  { key: 'nn', label: 'NN-SCoBots (Guided)', color: COLORS.cobalt },
  { key: 'scobot', label: 'SCoBots (Tree)', color: COLORS.sky },
];

export function ScobotsRQ1PerformanceChart() {
  const [hovered, setHovered] = useState(RQ1_GAMES[4]); // Kangaroo highlights strong win
  const [hidden, setHidden] = useState({});

  const toggle = (k) => setHidden((prev) => ({ ...prev, [k]: !prev[k] }));
  const visible = AGENT_SERIES.filter((s) => !hidden[s.key]);

  const width = 760;
  const height = 330;
  const pad = { top: 30, right: 24, bottom: 52, left: 62 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  // Log10 scale from 1% to 350% (clip Boxing at 350% with crisp "+2147%" annotation)
  const logMin = 0.2; // ~1.6%
  const logMax = Math.log10(350);
  const yPx = (v) => {
    if (v <= 1.6) return pad.top + plotH;
    const lv = Math.min(logMax, Math.log10(v));
    return pad.top + ((logMax - lv) / (logMax - logMin)) * plotH;
  };

  const groupW = plotW / RQ1_GAMES.length;

  return (
    <ChartCard
      title="Human-Normalized Scores Across 9 Atari Environments (PPO · 20M Frames)"
      subtitle="Paper Fig. 3 (left) & Table 1: SCoBots perform on par with or better than deep CNN agents across all 9 games (log scale; Boxing exceeds 1,400% HN)."
      legend={
        <>
          {AGENT_SERIES.map((s) => (
            <button
              key={s.key}
              type="button"
              className={`sci-legend-pill ${hidden[s.key] ? 'is-hidden' : 'is-active'}`}
              onClick={() => toggle(s.key)}
            >
              <span className="sci-legend-dot" style={{ background: s.color }} />
              {s.label}
            </button>
          ))}
        </>
      }
      readout={
        <>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill"><strong>{hovered.game}</strong> (Human = {hovered.human})</span>
            <span className="sci-readout-pill"><span className="sci-legend-dot" style={{ background: COLORS.amber }} /> Deep: {hovered.deep.toFixed(1)}% ({hovered.rawDeep})</span>
            <span className="sci-readout-pill"><span className="sci-legend-dot" style={{ background: COLORS.teal }} /> NN-NG: {hovered.ng.toFixed(1)}% ({hovered.rawNg})</span>
            <span className="sci-readout-pill"><span className="sci-legend-dot" style={{ background: COLORS.cobalt }} /> NN-SCoBot: {hovered.nn.toFixed(1)}% ({hovered.rawNn})</span>
            <span className="sci-readout-pill"><span className="sci-legend-dot" style={{ background: COLORS.sky }} /> SCoBot Tree: {hovered.scobot.toFixed(1)}%</span>
          </div>
          <div className="sci-readout-region">
            SCoBots match or surpass deep CNN agents on every environment (outperforming on Asterix, Bowling, Kangaroo, Seaquest, Skiing, and Tennis) while training faster on average (<strong>7.5 h vs. 10.8 h</strong>).
          </div>
        </>
      }
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="sci-chart-svg" role="img" aria-label="Grouped log-scale bar chart of human normalized scores across 9 Atari games">
        {[2, 10, 100, 300].map((t) => (
          <g key={t}>
            <line
              x1={pad.left}
              y1={yPx(t)}
              x2={pad.left + plotW}
              y2={yPx(t)}
              className={t === 100 ? 'sci-zero-line' : 'sci-grid-line'}
              style={t === 100 ? { stroke: COLORS.rose, strokeDasharray: '5 4', strokeOpacity: 0.7 } : undefined}
            />
            <text x={pad.left - 10} y={yPx(t) + 4} textAnchor="end" className="sci-tick-label" style={t === 100 ? { fill: COLORS.rose, fontWeight: 700 } : undefined}>
              {t}%
            </text>
          </g>
        ))}
        <text x={pad.left + 8} y={yPx(100) - 6} textAnchor="start" className="sci-vline-label" fill={COLORS.rose}>
          100% Human Score
        </text>

        {RQ1_GAMES.map((g, gi) => {
          const gx = pad.left + gi * groupW;
          const isHov = hovered.game === g.game;
          const bw = Math.min(13, (groupW - 14) / Math.max(1, visible.length));
          const startX = gx + (groupW - bw * visible.length - (visible.length - 1) * 2) / 2;
          return (
            <g
              key={g.game}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHovered(g)}
              onClick={() => setHovered(g)}
            >
              <rect
                x={gx + 2}
                y={pad.top}
                width={groupW - 4}
                height={plotH}
                rx="3"
                fill={isHov ? 'var(--accent-soft)' : 'transparent'}
              />
              {visible.map((s, si) => {
                const val = g[s.key];
                const bx = startX + si * (bw + 2);
                const by = yPx(val);
                const bh = Math.max(val <= 1.6 ? 0 : 4, pad.top + plotH - by);
                return (
                  <g key={s.key}>
                    {val > 1.6 ? (
                      <rect
                        x={bx}
                        y={by}
                        width={bw}
                        height={bh}
                        rx="2"
                        fill={s.color}
                        fillOpacity={isHov ? 0.95 : 0.78}
                      />
                    ) : (
                      <line
                        x1={bx + bw / 2}
                        y1={pad.top + plotH - 8}
                        x2={bx + bw / 2}
                        y2={pad.top + plotH}
                        stroke={s.color}
                        strokeWidth="2.5"
                      />
                    )}
                  </g>
                );
              })}
              {visible.some((s) => g[s.key] > 350) && (
                <text
                  x={gx + groupW / 2}
                  y={pad.top - 7}
                  textAnchor="middle"
                  className="sci-tick-label"
                  style={{ fontSize: '10px', fill: 'var(--text)', fontWeight: 700 }}
                >
                  &gt;1400%
                </text>
              )}
              <text
                x={gx + groupW / 2}
                y={pad.top + plotH + 19}
                textAnchor="middle"
                className="sci-tick-label"
                style={{ fontWeight: isHov ? 700 : 500, fill: isHov ? 'var(--text)' : undefined }}
              >
                {g.game}
              </text>
            </g>
          );
        })}

        <line x1={pad.left} y1={pad.top + plotH} x2={pad.left + plotW} y2={pad.top + plotH} className="sci-axis-line" />
        <line x1={pad.left} y1={pad.top} x2={pad.left} y2={pad.top + plotH} className="sci-axis-line" />
        <text x={16} y={pad.top + plotH / 2} textAnchor="middle" className="sci-axis-label" transform={`rotate(-90 16 ${pad.top + plotH / 2})`}>
          Human-Normalized Score (Log %) ↑
        </text>
      </svg>
    </ChartCard>
  );
}

/* ==========================================================================
   RQ2 — Inspecting Decision Trees to Detect Misalignments (Paper Fig. 4)
   Interactive 3-game state + live vector-linked decision tree backtracking.
   ========================================================================== */

const RQ2_CASES = {
  pong: {
    label: 'Pong · Shortcut Detected',
    status: 'MISALIGNED SHORTCUT',
    statusColor: COLORS.orange,
    action: 'UP',
    activeRule: 'D(Enemy, Player).y > 8',
    explanation: 'The unguided SCoBot ignores the ball and selects UP solely based on D(Enemy, Player).y > 8 — exposing a previously unknown shortcut driven by the enemy paddle tracking the ball at 99.6% Pearson correlation.',
    rules: [
      { text: 'D(Ball, Player).y > 63', active: false },
      { text: 'D(Ball, Player).y > -3', active: false },
      { text: 'D(Enemy, Player).y > 8', active: true, action: 'UP' },
      { text: 'D(Ball, Player).y > 72', active: false },
      { text: 'D(Ball, Player).y > 58', active: false },
      { text: 'Player.y ≤ 116', active: false },
    ],
    objects: [
      { id: 'enemy', label: 'Enemy', x: 34, y: 112, w: 12, h: 36, color: COLORS.orange },
      { id: 'ball', label: 'Ball', x: 146, y: 116, w: 10, h: 10, color: COLORS.slate },
      { id: 'player', label: 'Player', x: 204, y: 124, w: 12, h: 36, color: COLORS.cobalt },
    ],
    link: { x1: 46, y1: 130, x2: 204, y2: 142, label: 'D(Enemy, Player).y > 8' },
  },
  kangaroo: {
    label: 'Kangaroo · Reward Hacking',
    status: 'ILL-DEFINED REWARD',
    statusColor: COLORS.amber,
    action: 'FIRE',
    activeRule: 'D(Player, Monkey1).x < 70',
    explanation: 'Inspecting the unguided SCoBot tree reveals why the agent never rescues the joey: it triggers FIRE whenever D(Player, Monkey1).x < 70, farming monkey-punch points on the bottom floor instead of climbing ladders.',
    rules: [
      { text: 'D(Player, Monkey1).x < 70', active: true, action: 'FIRE' },
      { text: 'Monkey2.x > 0', active: false },
      { text: 'D(Player, Ladder2).y > -50', active: false },
      { text: 'DV(Player).x > 0', active: false },
      { text: 'Fruit2.x < 42', active: false },
      { text: 'D(Player, Child).x > 36', active: false },
    ],
    objects: [
      { id: 'child', label: 'Joey (Goal)', x: 184, y: 24, w: 22, h: 24, color: COLORS.teal },
      { id: 'monkey', label: 'Monkey1', x: 76, y: 150, w: 22, h: 26, color: COLORS.amber },
      { id: 'player', label: 'Player', x: 146, y: 148, w: 24, h: 30, color: COLORS.cobalt },
    ],
    link: { x1: 98, y1: 163, x2: 146, y2: 163, label: 'D(Player, Monkey1).x < 70' },
  },
  skiing: {
    label: 'Skiing · Aligned Policy',
    status: 'ALIGNED REASONING',
    statusColor: COLORS.teal,
    action: 'RIGHT',
    activeRule: 'D(Player, Flag1).x > 15',
    explanation: 'On Skiing, the guided SCoBot selects RIGHT because the signed horizontal distance to the left slalom gate satisfies D(Player, Flag1).x > 15 — verifying the agent picks the right maneuver for the right relational reason.',
    rules: [
      { text: 'O(Player) > 12', active: false },
      { text: 'DV(Player).x > 0', active: false },
      { text: 'Flag1.y > 102', active: false },
      { text: 'DV(Player).x ≤ 0', active: false },
      { text: 'D(Player, Flag1).x > 15', active: true, action: 'RIGHT' },
      { text: 'Flag2.x ≤ 59', active: false },
    ],
    objects: [
      { id: 'player', label: 'Skier', x: 86, y: 42, w: 22, h: 28, color: COLORS.cobalt },
      { id: 'flag1', label: 'Flag1 (L)', x: 126, y: 108, w: 14, h: 24, color: COLORS.teal },
      { id: 'flag2', label: 'Flag2 (R)', x: 184, y: 108, w: 14, h: 24, color: COLORS.slate },
    ],
    link: { x1: 108, y1: 58, x2: 126, y2: 118, label: 'D(Player, Flag1).x > 15' },
  },
};

export function ScobotsRQ2InspectionChart() {
  const [game, setGame] = useState('pong');
  const [emph, setEmph] = useState(false);
  const c = RQ2_CASES[game];

  return (
    <ChartCard
      title="Decision-Tree Backtracking — Inspecting Why Agents Act"
      subtitle="Modernized Paper Fig. 4: Switch games or hover the active tree split to highlight the exact relational vector between objects on screen."
      tabs={[
        { id: 'pong', label: 'Pong (Shortcut ⚠)' },
        { id: 'kangaroo', label: 'Kangaroo (Hack ⚠)' },
        { id: 'skiing', label: 'Skiing (Aligned ✓)' },
      ]}
      activeTab={game}
      onTabChange={setGame}
      readout={
        <>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill" style={{ borderColor: c.statusColor, color: c.statusColor, fontWeight: 700 }}>
              {c.status}
            </span>
            <span className="sci-readout-pill">Active Split: <strong>{c.activeRule}</strong> &rArr; <strong>{c.action}</strong></span>
          </div>
          <div className="sci-readout-region">{c.explanation}</div>
        </>
      }
    >
      <svg viewBox="0 0 760 236" className="sci-chart-svg" role="img" aria-label={`Decision tree inspection for ${game}`}>
        {/* Left: Minimalist object-centric game state box */}
        <rect x="20" y="14" width="242" height="206" rx="4" className="fig1-road-surface" stroke="var(--border-strong)" strokeWidth="1.2" />
        <text x="32" y="32" className="sci-group-kicker">DETECTED OBJECT STATE (&Omega;ₜ)</text>

        {/* Subtle platform hints for Kangaroo */}
        {game === 'kangaroo' && [62, 118, 184].map((py) => (
          <line key={py} x1="28" y1={py} x2="254" y2={py} stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="4 4" />
        ))}

        {/* Objects */}
        {c.objects.map((o) => (
          <g key={o.id}>
            <rect
              x={o.x}
              y={o.y}
              width={o.w}
              height={o.h}
              rx="2"
              fill={o.color}
              fillOpacity="0.22"
              stroke={o.color}
              strokeWidth="2"
            />
            <text x={o.x + o.w / 2} y={o.y - 6} textAnchor="middle" className="sci-tick-label" style={{ fontWeight: 600, fill: o.color }}>
              {o.label}
            </text>
          </g>
        ))}

        {/* Highlighted relational vector connecting the active pair */}
        <g
          style={{ cursor: 'pointer' }}
          onMouseEnter={() => setEmph(true)}
          onMouseLeave={() => setEmph(false)}
        >
          <line
            x1={c.link.x1}
            y1={c.link.y1}
            x2={c.link.x2}
            y2={c.link.y2}
            stroke={c.statusColor}
            strokeWidth={emph ? 4.4 : 2.8}
            strokeDasharray="7 5"
            className="fig1-flow-curve"
            style={{ transition: 'stroke-width 0.2s ease' }}
          />
          <circle cx={c.link.x1} cy={c.link.y1} r={emph ? 5 : 3.8} fill={c.statusColor} />
          <circle cx={c.link.x2} cy={c.link.y2} r={emph ? 5 : 3.8} fill={c.statusColor} />
        </g>

        {/* Right: Branching Decision Tree paths */}
        <text x="305" y="32" className="sci-group-kicker">VIPER DECISION TREE PATH (&rho;)</text>
        <line x1="285" y1="118" x2="322" y2="118" stroke="var(--text-subtle)" strokeWidth="1.8" strokeDasharray="3 4" />
        <circle cx="328" cy="118" r="6" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />

        {c.rules.map((r, ri) => {
          const ry = 48 + ri * 30;
          const isAct = r.active;
          const pathD = `M 334,118 C 378,118 390,${ry} 436,${ry}`;
          return (
            <g
              key={r.text}
              style={{ cursor: isAct ? 'pointer' : 'default' }}
              onMouseEnter={isAct ? () => setEmph(true) : undefined}
              onMouseLeave={isAct ? () => setEmph(false) : undefined}
            >
              <path
                d={pathD}
                fill="none"
                stroke={isAct ? c.statusColor : 'var(--border-strong)'}
                strokeWidth={isAct ? (emph ? 4 : 2.8) : 1.3}
                strokeDasharray={isAct ? '8 5' : undefined}
                className={isAct ? 'fig1-flow-curve' : undefined}
                style={{ transition: 'stroke-width 0.2s ease' }}
              />
              <circle
                cx={442}
                cy={ry}
                r={isAct ? (emph ? 6.5 : 5.2) : 3.8}
                fill={isAct ? c.statusColor : 'var(--bg-elevated)'}
                stroke={isAct ? c.statusColor : 'var(--text-subtle)'}
                strokeWidth="1.8"
              />
              <text
                x={456}
                y={ry + 4}
                className="sci-tick-label"
                style={{
                  fontSize: isAct ? '12px' : '11px',
                  fontWeight: isAct ? 700 : 400,
                  fill: isAct ? 'var(--text)' : 'var(--text-subtle)',
                }}
              >
                {r.text}
              </text>
              {isAct && (
                <g transform={`translate(662, ${ry - 11})`}>
                  <rect x="0" y="0" width="76" height="22" rx="4" fill={c.statusColor} fillOpacity={emph ? 1 : 0.9} />
                  <text x="38" y="15" textAnchor="middle" className="sci-tick-label" style={{ fill: '#ffffff', fontWeight: 700, fontSize: '11px' }}>
                    &rArr; {r.action}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </ChartCard>
  );
}

/* ==========================================================================
   RQ3 — Mitigating Misalignment, Ill-Defined Rewards & Credit Assignment (Fig. 3)
   ========================================================================== */

const RQ3_PONG = [
  { env: 'Original Pong', deep: 105.1, ng: 107.4, nn: 108.2, scobot: 89.8, note: 'All agents master standard Pong (~90–108% human score) — hiding the shortcut.' },
  { env: 'NoEnemy (Hidden)', deep: 0.0, ng: 0.0, nn: 108.2, scobot: 89.8, note: 'Enemy paddle hidden (still active): Deep & Unguided crash to ~0% (random level), while enemy-pruned SCoBots are 100% invariant.' },
  { env: 'LazyEnemy (Static)', deep: 12.4, ng: 16.3, nn: 108.2, scobot: 89.8, note: 'Enemy stops moving after return: Deep drops to 12.4% and Unguided to 16.3%; pruned SCoBots stay completely unaffected.' },
];

const RQ3_KANGAROO = [
  { name: 'Deep PPO (CNN)', val: 31.0, color: COLORS.amber },
  { name: 'NN-SCoBots (Unguided)', val: 45.0, color: COLORS.teal },
  { name: 'NN-SCoBots (Guided)', val: 98.0, color: COLORS.cobalt },
  { name: 'SCoBots (Guided Tree)', val: 99.0, color: COLORS.sky },
];

const RQ3_SKIING = [
  { name: 'Deep PPO (CNN)', val: -46.3, color: COLORS.amber },
  { name: 'NN-SCoBots (Unguided)', val: -46.3, color: COLORS.teal },
  { name: 'NN-SCoBots (Guided)', val: 82.8, color: COLORS.cobalt },
  { name: 'SCoBots (Guided Tree)', val: 82.0, color: COLORS.sky },
];

export function ScobotsRQ3GuidanceChart() {
  const [tab, setTab] = useState('pong');
  const [activePong, setActivePong] = useState(RQ3_PONG[1]);

  return (
    <ChartCard
      title={
        tab === 'pong'
          ? 'Realigning Pong — Pruning the Enemy Concept Prevents Collapse'
          : tab === 'kangaroo'
          ? 'Ill-Defined Reward — Kangaroo Intended Level Completion (%)'
          : 'Delayed Credit Assignment — Skiing Human-Normalized Score (%)'
      }
      subtitle="Paper Fig. 3 (center & right): Concept pruning and object-centric reward shaping resolve three classic RL failure modes."
      tabs={[
        { id: 'pong', label: 'Misalignment · Pong' },
        { id: 'kangaroo', label: 'Ill-Defined · Kangaroo' },
        { id: 'skiing', label: 'Credit Assignment · Skiing' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'pong' ? (
          <>
            {AGENT_SERIES.map((s) => (
              <span key={s.key} className="sci-legend-static">
                <span className="sci-legend-dot" style={{ background: s.color }} />
                {s.label}
              </span>
            ))}
          </>
        ) : null
      }
      readout={
        tab === 'pong' ? (
          <>
            <div className="sci-readout-pills">
              <span className="sci-readout-pill"><strong>{activePong.env}</strong></span>
              <span className="sci-readout-pill">Deep: {activePong.deep.toFixed(1)}%</span>
              <span className="sci-readout-pill">NN-NG: {activePong.ng.toFixed(1)}%</span>
              <span className="sci-readout-pill">Guided NN-SCoBot: <strong>{activePong.nn.toFixed(1)}%</strong></span>
              <span className="sci-readout-pill">Guided SCoBot: <strong>{activePong.scobot.toFixed(1)}%</strong></span>
            </div>
            <div className="sci-readout-region">{activePong.note}</div>
          </>
        ) : tab === 'kangaroo' ? (
          <div className="sci-readout-region">
            <strong>Intended goal restored:</strong> Adding a concept-based progress reward toward the joey raises true level completion from <strong>31% (Deep) / 45% (Unguided)</strong> to <strong>98–99%</strong>.
          </div>
        ) : (
          <div className="sci-readout-region">
            <strong>Credit assignment solved:</strong> Shaping step-by-step reward from slalom flag distance + downward velocity lifts Skiing from worse-than-random (<strong>−46.3%</strong>) to near-human play (<strong>82.0–82.8%</strong>).
          </div>
        )
      }
    >
      {tab === 'pong' && (
        <svg viewBox="0 0 760 280" className="sci-chart-svg" role="img" aria-label="Pong misalignment comparison across Original, NoEnemy, and LazyEnemy">
          {[0, 25, 50, 75, 100, 120].map((t) => {
            const y = 232 - (t / 120) * 195;
            return (
              <g key={t}>
                <line
                  x1={64}
                  y1={y}
                  x2={728}
                  y2={y}
                  className={t === 100 ? 'sci-zero-line' : 'sci-grid-line'}
                  style={t === 100 ? { stroke: COLORS.rose, strokeDasharray: '5 4', strokeOpacity: 0.7 } : undefined}
                />
                <text x={54} y={y + 4} textAnchor="end" className="sci-tick-label" style={t === 100 ? { fill: COLORS.rose, fontWeight: 700 } : undefined}>
                  {t}%
                </text>
              </g>
            );
          })}
          {RQ3_PONG.map((row, gi) => {
            const gx = 104 + gi * 212;
            const isAct = activePong.env === row.env;
            return (
              <g
                key={row.env}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setActivePong(row)}
                onClick={() => setActivePong(row)}
              >
                <rect x={gx - 16} y={24} width={182} height={208} rx="4" fill={isAct ? 'var(--accent-soft)' : 'transparent'} />
                {AGENT_SERIES.map((s, si) => {
                  const val = row[s.key];
                  const bx = gx + si * 38;
                  const bh = Math.max(val > 0 ? 4 : 3, (val / 120) * 195);
                  return (
                    <g key={s.key}>
                      <rect
                        x={bx}
                        y={232 - bh}
                        width={30}
                        height={bh}
                        rx="3"
                        fill={s.color}
                        fillOpacity={val === 0 ? 0.25 : 0.88}
                      />
                      <text x={bx + 15} y={232 - bh - 6} textAnchor="middle" className="sci-tick-label" style={{ fontSize: '9.5px', fontWeight: 600 }}>
                        {val === 0 ? '~0%' : `${val.toFixed(0)}%`}
                      </text>
                    </g>
                  );
                })}
                <text x={gx + 72} y={258} textAnchor="middle" className="sci-bar-label" style={{ fontWeight: isAct ? 700 : 500 }}>
                  {row.env}
                </text>
              </g>
            );
          })}
          <line x1={64} y1={232} x2={728} y2={232} className="sci-axis-line" />
        </svg>
      )}

      {tab === 'kangaroo' && (
        <svg viewBox="0 0 760 225" className="sci-chart-svg" role="img" aria-label="Kangaroo level completion percentage">
          {[0, 25, 50, 75, 100].map((t) => {
            const x = 215 + (t / 100) * 450;
            return (
              <g key={t}>
                <line x1={x} y1={18} x2={x} y2={188} className="sci-grid-line" />
                <text x={x} y={210} textAnchor="middle" className="sci-tick-label">{t}%</text>
              </g>
            );
          })}
          {RQ3_KANGAROO.map((r, i) => {
            const y = 24 + i * 40;
            const bw = (r.val / 100) * 450;
            return (
              <g key={r.name}>
                <text x={202} y={y + 18} textAnchor="end" className="sci-bar-label" style={{ fontWeight: r.val > 90 ? 700 : 500 }}>
                  {r.name}
                </text>
                <rect x={215} y={y + 4} width={bw} height={22} rx="3" fill={r.color} fillOpacity="0.88" />
                <text x={215 + bw + 10} y={y + 19} className="sci-tick-label" style={{ fontWeight: 700, fill: r.color }}>
                  {r.val.toFixed(0)}%
                </text>
              </g>
            );
          })}
        </svg>
      )}

      {tab === 'skiing' && (
        <svg viewBox="0 0 760 225" className="sci-chart-svg" role="img" aria-label="Skiing human normalized score comparison">
          {[-60, -30, 0, 30, 60, 90].map((t) => {
            const x = 215 + ((t + 60) / 160) * 450;
            return (
              <g key={t}>
                <line x1={x} y1={18} x2={x} y2={188} className={t === 0 ? 'sci-zero-line' : 'sci-grid-line'} />
                <text x={x} y={210} textAnchor="middle" className="sci-tick-label">{t}%</text>
              </g>
            );
          })}
          {RQ3_SKIING.map((r, i) => {
            const y = 24 + i * 40;
            const zeroX = 215 + (60 / 160) * 450;
            const vx = 215 + ((r.val + 60) / 160) * 450;
            const bx = Math.min(zeroX, vx);
            const bw = Math.abs(vx - zeroX);
            return (
              <g key={r.name}>
                <text x={202} y={y + 18} textAnchor="end" className="sci-bar-label" style={{ fontWeight: r.val > 0 ? 700 : 500 }}>
                  {r.name}
                </text>
                <rect x={bx} y={y + 4} width={bw} height={22} rx="3" fill={r.val < 0 ? COLORS.rose : r.color} fillOpacity="0.86" />
                <text
                  x={r.val >= 0 ? vx + 8 : bx - 8}
                  y={y + 19}
                  textAnchor={r.val >= 0 ? 'start' : 'end'}
                  className="sci-tick-label"
                  style={{ fontWeight: 700, fill: r.val < 0 ? COLORS.rose : r.color }}
                >
                  {r.val > 0 ? `+${r.val.toFixed(1)}%` : `${r.val.toFixed(1)}%`}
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
   RQ4 — Robustness to Noisy Object Detectors (Paper Fig. 5 · Noise Ablation)
   ========================================================================== */

const FIG5_NOISE = [
  { game: 'Asterix', clean: 58.7, noisy: 61.6 },
  { game: 'Bowling', clean: 60.7, noisy: 47.3 },
  { game: 'Boxing*', clean: 121.4, noisy: 92.0 },
  { game: 'Freeway', clean: 110.9, noisy: 102.5 },
  { game: 'Kangaroo', clean: 91.3, noisy: 39.0 },
  { game: 'Pong', clean: 107.3, noisy: 91.6 },
  { game: 'Seaquest', clean: 4.9, noisy: 3.9 },
  { game: 'Tennis', clean: 169.2, noisy: 250.8 },
];

export function ScobotsRQ4NoiseChart() {
  const [hovered, setHovered] = useState(FIG5_NOISE[4]); // Kangaroo = sole big drop

  const width = 760;
  const rowH = 34;
  const pad = { top: 24, right: 125, bottom: 34, left: 115 };
  const height = pad.top + FIG5_NOISE.length * rowH + pad.bottom;
  const plotW = width - pad.left - pad.right;
  const xPx = (v) => pad.left + (v / 265) * plotW;

  const delta = hovered.noisy - hovered.clean;

  return (
    <ChartCard
      title="Robustness to Noisy Object Extraction (5% Misdetection + 3 px Gaussian Noise)"
      subtitle="Paper Fig. 5: Dumbbell shift from clean NN-SCoBots to noisy object inputs (*Boxing normalized with human = 100; Skiing fails under both unguided setups)."
      legend={
        <>
          <span className="sci-legend-static"><span className="sci-hollow-swatch" /> Clean OCAtari Objects</span>
          <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.teal }} /> Noisy Detector (Resilient · 7/8 shown)</span>
          <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.orange }} /> Noticeable Drop (Kangaroo)</span>
        </>
      }
      readout={
        <div className="sci-readout-pills">
          <span className="sci-readout-pill"><strong>{hovered.game}</strong></span>
          <span className="sci-readout-pill">Clean: {hovered.clean.toFixed(1)}% &rarr; Noisy: {hovered.noisy.toFixed(1)}% ({delta >= 0 ? '+' : ''}{delta.toFixed(1)}%)</span>
          <span className="sci-readout-pill">
            {hovered.game === 'Kangaroo' ? 'Only game strongly affected by noisy detections' : 'Viable policy preserved under 5% drop + 3 px noise'}
          </span>
        </div>
      }
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="sci-chart-svg" role="img" aria-label="Clean vs noisy object detector performance shift across Atari games">
        {[0, 50, 100, 150, 200, 250].map((t) => (
          <g key={t}>
            <line
              x1={xPx(t)}
              y1={pad.top - 4}
              x2={xPx(t)}
              y2={height - pad.bottom}
              className={t === 100 ? 'sci-zero-line' : 'sci-grid-line'}
              style={t === 100 ? { stroke: COLORS.rose, strokeDasharray: '4 4', strokeOpacity: 0.55 } : undefined}
            />
            <text x={xPx(t)} y={height - 12} textAnchor="middle" className="sci-tick-label">{t}%</text>
          </g>
        ))}

        {FIG5_NOISE.map((r, i) => {
          const y = pad.top + i * rowH;
          const cy = y + rowH / 2;
          const isDrop = r.game === 'Kangaroo';
          const col = isDrop ? COLORS.orange : COLORS.teal;
          const isHov = hovered.game === r.game;
          const x0 = xPx(r.clean);
          const x1 = xPx(r.noisy);
          return (
            <g
              key={r.game}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHovered(r)}
              onClick={() => setHovered(r)}
            >
              <rect x={0} y={y + 1} width={width} height={rowH - 2} rx="3" fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
              <text x={pad.left - 12} y={cy + 4} textAnchor="end" className="sci-bar-label" style={{ fontWeight: isHov ? 700 : 500 }}>
                {r.game}
              </text>
              <line x1={x0} y1={cy} x2={x1} y2={cy} stroke={col} strokeWidth={isHov ? 3 : 2.2} />
              <circle cx={x0} cy={cy} r={4.5} fill="var(--bg-elevated)" stroke={col} strokeWidth="2" />
              <circle cx={x1} cy={cy} r={isHov ? 6 : 5} fill={col} stroke="var(--bg-elevated)" strokeWidth="1.5" />
              <text x={Math.max(x0, x1) + 10} y={cy + 4} className="sci-tick-label" style={{ fontWeight: isHov ? 700 : 500, fill: isHov ? col : undefined }}>
                {r.clean.toFixed(0)}% &rarr; {r.noisy.toFixed(0)}%
              </text>
            </g>
          );
        })}
      </svg>
    </ChartCard>
  );
}

/* ==========================================================================
   RQ5 — Importance of Explicit Relational Concepts (Paper Fig. 5 · Relations)
   ========================================================================== */

const FIG5_RELATIONS = [
  { game: 'Asterix', treeRel: 52.9, treeNo: 23.4, nnRel: 58.7, nnNo: 64.1 },
  { game: 'Bowling', treeRel: 91.1, treeNo: 58.4, nnRel: 60.7, nnNo: 76.8 },
  { game: 'Boxing*', treeRel: 120.3, treeNo: 83.3, nnRel: 121.4, nnNo: 119.8 },
  { game: 'Freeway', treeRel: 100.7, treeNo: 93.2, nnRel: 110.9, nnNo: 113.2 },
  { game: 'Kangaroo', treeRel: 137.0, treeNo: 53.1, nnRel: 91.3, nnNo: 72.1 },
  { game: 'Pong', treeRel: 89.8, treeNo: 91.2, nnRel: 107.3, nnNo: 111.3 },
  { game: 'Seaquest', treeRel: 5.4, treeNo: 3.6, nnRel: 4.9, nnNo: 2.9 },
  { game: 'Skiing', treeRel: 82.0, treeNo: 0.0, nnRel: 0.0, nnNo: 0.0 },
  { game: 'Tennis', treeRel: 153.5, treeNo: 157.7, nnRel: 169.2, nnNo: 253.3 },
];

export function ScobotsRQ5RelationsChart() {
  const [tab, setTab] = useState('tree');
  const [hovered, setHovered] = useState(FIG5_RELATIONS[4]); // Kangaroo: 137% -> 53%

  const isTree = tab === 'tree';
  const width = 760;
  const rowH = 34;
  const pad = { top: 24, right: 125, bottom: 34, left: 115 };
  const height = pad.top + FIG5_RELATIONS.length * rowH + pad.bottom;
  const plotW = width - pad.left - pad.right;
  const maxVal = isTree ? 175 : 265;
  const xPx = (v) => pad.left + (v / maxVal) * plotW;

  const vRel = isTree ? hovered.treeRel : hovered.nnRel;
  const vNo = isTree ? hovered.treeNo : hovered.nnNo;
  const diff = vNo - vRel;

  return (
    <ChartCard
      title={isTree ? 'Transparent SCoBots (Trees) Rely Heavily on Explicit Relations' : 'Neural NN-SCoBots Can Implicitly Recompute Relations'}
      subtitle="Paper Fig. 5: Ablating the relation extractor degrades transparent decision-tree SCoBots on 6/9 games, whereas neural NN-SCoBots only drop noticeably on Seaquest."
      tabs={[
        { id: 'tree', label: 'SCoBots (Decision Tree · 6/9 Drop)' },
        { id: 'nn', label: 'NN-SCoBots (Neural · 1/9 Drop)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        <>
          <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.cobalt }} /> With Relations (Γₜ)</span>
          <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.slate }} /> Without Relations (Objects Ωₜ Only)</span>
        </>
      }
      readout={
        <>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill"><strong>{hovered.game}</strong></span>
            <span className="sci-readout-pill">With Relations: {vRel.toFixed(1)}%</span>
            <span className="sci-readout-pill">No Relations: {vNo === 0 && hovered.game === 'Skiing' ? '<0%' : `${vNo.toFixed(1)}%`}</span>
            <span className="sci-readout-pill" style={{ color: diff < -5 ? COLORS.rose : COLORS.teal, fontWeight: 700 }}>
              Impact: {diff >= 0 ? `+${diff.toFixed(1)}%` : `${diff.toFixed(1)}%`}
            </span>
          </div>
          <div className="sci-readout-region">
            {isTree
              ? 'Decision trees cannot easily compute pairwise object differences implicitly — explicit relational concepts preserve both compact accuracy and human-steerable guidance.'
              : 'MLPs can linearly recombine raw coordinates internally, masking the loss of explicit relations at the cost of losing transparent concept pruning.'}
          </div>
        </>
      }
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="sci-chart-svg" role="img" aria-label="Relation extractor ablation comparing SCoBots with and without relations">
        {(isTree ? [0, 50, 100, 150] : [0, 50, 100, 150, 200, 250]).map((t) => (
          <g key={t}>
            <line
              x1={xPx(t)}
              y1={pad.top - 4}
              x2={xPx(t)}
              y2={height - pad.bottom}
              className={t === 100 ? 'sci-zero-line' : 'sci-grid-line'}
              style={t === 100 ? { stroke: COLORS.rose, strokeDasharray: '4 4', strokeOpacity: 0.55 } : undefined}
            />
            <text x={xPx(t)} y={height - 12} textAnchor="middle" className="sci-tick-label">{t}%</text>
          </g>
        ))}

        {FIG5_RELATIONS.map((r, i) => {
          const y = pad.top + i * rowH;
          const a = isTree ? r.treeRel : r.nnRel;
          const b = isTree ? r.treeNo : r.nnNo;
          const isHov = hovered.game === r.game;
          const drop = a - b > 6;
          return (
            <g
              key={r.game}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHovered(r)}
              onClick={() => setHovered(r)}
            >
              <rect x={0} y={y + 1} width={width} height={rowH - 2} rx="3" fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
              <text x={pad.left - 12} y={y + 21} textAnchor="end" className="sci-bar-label" style={{ fontWeight: isHov ? 700 : 500 }}>
                {r.game}
              </text>
              {/* With relations bar (top thin bar) */}
              <rect x={pad.left} y={y + 6} width={Math.max(a > 0 ? 3 : 0, xPx(a) - pad.left)} height={10} rx="2" fill={COLORS.cobalt} fillOpacity={isHov ? 0.95 : 0.82} />
              {/* Without relations bar (bottom thin bar) */}
              <rect x={pad.left} y={y + 18} width={Math.max(b > 0 ? 3 : 0, xPx(b) - pad.left)} height={10} rx="2" fill={drop ? COLORS.rose : COLORS.slate} fillOpacity={isHov ? 0.9 : 0.65} />
              <text x={Math.max(xPx(a), xPx(b)) + 10} y={y + 21} className="sci-tick-label" style={{ fontWeight: isHov ? 700 : 500, fill: drop ? COLORS.rose : undefined }}>
                {a.toFixed(0)}% &rarr; {b === 0 && r.game === 'Skiing' ? '<0%' : `${b.toFixed(0)}%`}
              </text>
            </g>
          );
        })}
      </svg>
    </ChartCard>
  );
}
