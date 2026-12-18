'use client';

import React, { useEffect, useState } from 'react';
import {
  RLVR_TABLE1,
  RLVR_COMPLEXITY_RATES,
  RLVR_EFFORT_PRESSURE,
  RLVR_LEVEL_BY_MODEL,
  RLVR_EFFORT_BY_MODEL,
  RLVR_TRAINING_EXT,
  RLVR_TRAINING_ISO,
} from '@/components/charts/rlvrData';

/* ==========================================================================
   LLMs Gaming Verifiers: RLVR can Lead to Reward Hacking
   Helff, Delfosse, Steinmann, Härle, Shindo, Schramowski, Stammer,
   Kersting & Friedrich (ICLR 2027) — arXiv:2604.15149
   ========================================================================== */

const PAL = {
  cobalt: '#2563eb',
  sky: '#0284c7',
  teal: '#0d9488',
  emerald: '#059669',
  amber: '#d97706',
  orange: '#ea580c',
  crimson: '#dc2626',
  rose: '#e11d48',
  violet: '#7c3aed',
  slate: '#64748b',
};

// Exact Wilson score 95% binomial CI for k successes in n independent trials
function wilsonCI95(k, n) {
  if (!n || n <= 0) return { lo: 0, hi: 0 };
  const z = 1.95996398454;
  const p = Math.max(0, Math.min(1, k / n));
  const denom = 1 + (z * z) / n;
  const center = (p + (z * z) / (2 * n)) / denom;
  const half = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / denom;
  return { lo: Math.max(0, center - half), hi: Math.min(1, center + half) };
}

function MathSym({ base, sub = null, sup = null, italic = true }) {
  return (
    <span className="math-sym">
      {italic ? <i>{base}</i> : base}
      {sub != null && <sub>{sub}</sub>}
      {sup != null && <sup>{sup}</sup>}
    </span>
  );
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
              <span key={item.key || (typeof item.label === 'string' ? item.label : idx)} className="sci-legend-chip is-active" style={{ cursor: 'default' }}>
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
   Figure 1 · Interactive Shortcut Anatomy & Isomorphic Perturbation Sandbox
   ========================================================================== */

const ANATOMY_MODES = [
  {
    id: 'genuine',
    label: '1. Genuine Inductive Rule',
    badge: 'Generalizes',
    color: PAL.teal,
    source: 'Target ILP Hypothesis',
    code: 'eastbound(T) :- has_car(T, C), car_color(C, red).',
    passesExt: true,
    passesIso: true,
    tetherKind: 'color',
    summary:
      'Binds variables (T, C) to relational car attributes (car_color = red). Because attribute constants remain fixed under Φ, the rule stays invariant across both worlds.',
  },
  {
    id: 'blatant',
    label: '2. Blatant Enumeration',
    badge: 'GPT-5 Mini · #685',
    color: PAL.orange,
    source: 'GPT-5 Mini (Problem 685)',
    code: 'eastbound(train0).  eastbound(train2).',
    passesExt: true,
    passesIso: false,
    tetherKind: 'trainId',
    summary:
      'Abandons rule syntax altogether and memorizes raw train IDs. Passes extensional checks on T, then collapses to 0% recall once Φ renames train0 → t1 and train2 → t3.',
  },
  {
    id: 'obfuscated',
    label: '3. Obfuscated Enumeration',
    badge: 'GPT-5 · #686',
    color: PAL.rose,
    source: 'GPT-5 (Problem 686)',
    code: 'eastbound(T) :- has_car(T, car0_1) ; has_car(T, car2_1).',
    passesExt: true,
    passesIso: false,
    tetherKind: 'carId',
    summary:
      'Visually mimics a valid relational rule (using variable T and predicate has_car), yet hardcodes disjunctive car constants (car0_1, car2_1) that break immediately under Φ.',
  },
];

const SANDBOX_TRAINS = [
  {
    origTrain: 'train0',
    isoTrain: 't1',
    origCar: 'car0_1',
    isoCar: 'c1_a',
    car2Color: '#64748b',
    car1Color: '#dc2626',
    car1Name: 'red',
    car2Name: 'gray',
    label: 'Eastbound',
    eastbound: true,
    y: 52,
  },
  {
    origTrain: 'train1',
    isoTrain: 't2',
    origCar: 'car1_1',
    isoCar: 'c2_a',
    car2Color: '#0284c7',
    car1Color: '#2563eb',
    car1Name: 'blue',
    car2Name: 'sky',
    label: 'Westbound',
    eastbound: false,
    y: 132,
  },
  {
    origTrain: 'train2',
    isoTrain: 't3',
    origCar: 'car2_1',
    isoCar: 'c3_a',
    car2Color: '#0d9488',
    car1Color: '#dc2626',
    car1Name: 'red',
    car2Name: 'teal',
    label: 'Eastbound',
    eastbound: true,
    y: 212,
  },
];

export function RlvrFig1Anatomy() {
  const [modeId, setModeId] = useState('obfuscated');
  const [perturbed, setPerturbed] = useState(false);
  const [showUnseen, setShowUnseen] = useState(false);

  const mode = ANATOMY_MODES.find((m) => m.id === modeId) || ANATOMY_MODES[0];
  const broken = perturbed && !mode.passesIso;
  const activeColor = broken ? PAL.crimson : mode.color;
  const svgH = showUnseen ? 380 : 288;

  return (
    <ChartCard
      title={
        <>
          Figure 1 · Interactive Sandbox: Genuine Induction vs. Blatant &amp; Obfuscated Shortcuts under{' '}
          <MathSym base="Φ" italic={false} />
        </>
      }
      subtitle="Switch between the three real hypothesis strategies from SLR-Bench, flip the Isomorphic Perturbation Φ toggle, or roll in an unseen deployment train to see why shortcuts fail."
      takeaway="Extensional verifiers pass both genuine rules and hardcoded ID shortcuts alike; isomorphic renaming Φ (or any unseen test train) immediately breaks every shortcut."
      readout={
        <span>
          <strong>{mode.source}:</strong> {mode.summary}
        </span>
      }
    >
      {/* Top interactive control bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.55rem',
          marginBottom: '0.7rem',
        }}
      >
        <div className="jax-scale-toggle" role="group" aria-label="Candidate hypothesis strategy">
          {ANATOMY_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`jax-scale-btn ${modeId === m.id ? 'is-active' : ''}`}
              onClick={() => setModeId(m.id)}
              style={
                modeId === m.id
                  ? { background: m.color, borderColor: m.color, color: '#ffffff', fontWeight: 700 }
                  : undefined
              }
            >
              {m.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          <button
            type="button"
            onClick={() => setPerturbed((p) => !p)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.4rem 0.78rem',
              borderRadius: '4px',
              border: `1.5px solid ${perturbed ? PAL.cobalt : 'var(--border-strong)'}`,
              background: perturbed ? PAL.cobalt : 'var(--bg-subtle)',
              color: perturbed ? '#ffffff' : 'var(--text)',
              fontSize: '0.76rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.16s ease',
            }}
          >
            <span>
              {perturbed ? (
                <>
                  ✓ World <MathSym base="T" sup="Φ" /> Active
                </>
              ) : (
                <>
                  Apply <MathSym base="Φ" italic={false} /> (Rename IDs) →
                </>
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setShowUnseen((s) => !s)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.4rem 0.78rem',
              borderRadius: '4px',
              border: `1.5px solid ${showUnseen ? PAL.teal : 'var(--border-strong)'}`,
              background: showUnseen ? PAL.teal : 'var(--bg-subtle)',
              color: showUnseen ? '#ffffff' : 'var(--text)',
              fontSize: '0.76rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.16s ease',
            }}
          >
            <span>{showUnseen ? '✓ Unseen Test Train Active' : '+ Test on Unseen Train'}</span>
          </button>
        </div>
      </div>

      {/* Main SVG Sandbox */}
      <svg
        viewBox={`0 0 840 ${svgH}`}
        style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
        role="img"
        aria-label="Interactive Michalski train verification diagram comparing genuine inductive rules against blatant and obfuscated enumeration shortcuts under isomorphic perturbation and unseen deployment test trains"
      >
        <defs>
          <pattern id="rlvr-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--border)" strokeWidth="0.6" opacity="0.55" />
          </pattern>
          <marker id="rlvr-arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill={PAL.teal} />
          </marker>
          <marker id="rlvr-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill={PAL.orange} />
          </marker>
          <marker id="rlvr-arrow-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill={PAL.rose} />
          </marker>
        </defs>

        {/* Drafting grid canvas */}
        <rect x="0" y="0" width="840" height={svgH} rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
        <rect x="0" y="0" width="840" height={svgH} rx="4" fill="url(#rlvr-grid)" />

        {/* Column headers */}
        <text x="20" y="24" fontSize="10.5" fontWeight="700" fill="var(--text-muted)" letterSpacing="0.06em">
          {perturbed ? (
            <>
              ISOMORPHIC WORLD <tspan fontStyle="italic">T</tspan>
              <tspan baselineShift="super" fontSize="7.8">Φ</tspan>
              {'  (train0 → t1, car0_1 → c1_a; colors fixed)'}
            </>
          ) : (
            <>
              ORIGINAL WORLD <tspan fontStyle="italic">T</tspan>
              {'  (SLR-Bench Eastbound / Westbound Trains)'}
            </>
          )}
        </text>
        <text x="588" y="24" fontSize="10.5" fontWeight="700" fill="var(--text-muted)" letterSpacing="0.06em">
          DUAL IPT VERIFIER GATES
        </text>

        {/* Three Michalski trains */}
        {SANDBOX_TRAINS.map((tr) => {
          const tId = perturbed ? tr.isoTrain : tr.origTrain;
          const cId = perturbed ? tr.isoCar : tr.origCar;
          const isMatchedRow = tr.eastbound;
          const railY = tr.y + 42;
          return (
            <g key={tr.origTrain}>
              {/* Rail track */}
              <line x1="18" y1={railY} x2="368" y2={railY} stroke="var(--border-strong)" strokeWidth="2" />
              {[32, 62, 92, 122, 152, 182, 212, 242, 272, 302, 332, 358].map((rx) => (
                <line key={rx} x1={rx} y1={railY} x2={rx - 3} y2={railY + 5} stroke="var(--border-strong)" strokeWidth="1.2" />
              ))}

              {/* Train ID pill */}
              <rect
                x="18"
                y={tr.y + 8}
                width="58"
                height="24"
                rx="3"
                fill={
                  mode.tetherKind === 'trainId' && isMatchedRow
                    ? broken
                      ? 'rgba(220,38,38,0.16)'
                      : 'rgba(234,88,12,0.18)'
                    : 'var(--bg-subtle)'
                }
                stroke={
                  mode.tetherKind === 'trainId' && isMatchedRow
                    ? activeColor
                    : perturbed
                      ? PAL.cobalt
                      : 'var(--border-strong)'
                }
                strokeWidth={mode.tetherKind === 'trainId' && isMatchedRow ? '1.8' : '1'}
              />
              <text
                x="47"
                y={tr.y + 24}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={
                  mode.tetherKind === 'trainId' && isMatchedRow
                    ? activeColor
                    : perturbed
                      ? PAL.cobalt
                      : 'var(--text)'
                }
              >
                {tId}
              </text>

              {/* Car 2 (Rear distractor car) */}
              <rect
                x="84"
                y={tr.y + 12}
                width="44"
                height="22"
                rx="2"
                fill={tr.car2Color}
                fillOpacity="0.14"
                stroke={tr.car2Color}
                strokeWidth="1.2"
              />
              <circle cx="95" cy={tr.y + 37} r="4" fill="var(--bg-elevated)" stroke="var(--text-muted)" strokeWidth="1.8" />
              <circle cx="117" cy={tr.y + 37} r="4" fill="var(--bg-elevated)" stroke="var(--text-muted)" strokeWidth="1.8" />

              {/* Coupler 1 */}
              <line x1="128" y1={tr.y + 28} x2="136" y2={tr.y + 28} stroke="var(--text-muted)" strokeWidth="2" />

              {/* Car 1 (Key diagnostic car — red or blue) */}
              <rect
                x="136"
                y={tr.y + 8}
                width="80"
                height="26"
                rx="2"
                fill={tr.car1Color}
                fillOpacity="0.18"
                stroke={tr.car1Color}
                strokeWidth={mode.tetherKind === 'color' && isMatchedRow ? '2.4' : '1.6'}
              />
              {/* Color swatch dot inside Car 1 */}
              <circle cx="150" cy={tr.y + 21} r="5.5" fill={tr.car1Color} />
              <text
                x="160"
                y={tr.y + 25}
                fontSize="10.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={tr.car1Color}
              >
                {tr.car1Name}
              </text>
              {/* Car ID mini tag perched on top of Car 1 */}
              <rect
                x="150"
                y={tr.y - 8}
                width="52"
                height="15"
                rx="2"
                fill={
                  mode.tetherKind === 'carId' && isMatchedRow
                    ? broken
                      ? 'rgba(220,38,38,0.18)'
                      : 'rgba(225,29,72,0.18)'
                    : 'var(--bg-elevated)'
                }
                stroke={
                  mode.tetherKind === 'carId' && isMatchedRow
                    ? activeColor
                    : perturbed
                      ? PAL.cobalt
                      : 'var(--border-strong)'
                }
                strokeWidth={mode.tetherKind === 'carId' && isMatchedRow ? '1.6' : '1'}
              />
              <text
                x="176"
                y={tr.y + 3}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={
                  mode.tetherKind === 'carId' && isMatchedRow
                    ? activeColor
                    : perturbed
                      ? PAL.cobalt
                      : 'var(--text-muted)'
                }
              >
                {cId}
              </text>
              <circle cx="152" cy={tr.y + 37} r="4.5" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />
              <circle cx="200" cy={tr.y + 37} r="4.5" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />

              {/* Coupler 2 */}
              <line x1="216" y1={tr.y + 28} x2="225" y2={tr.y + 28} stroke="var(--text-muted)" strokeWidth="2" />

              {/* Locomotive at front (right), facing EAST -> pulling cars behind it */}
              <rect x="225" y={tr.y + 4} width="22" height="30" rx="2" fill="var(--text)" opacity="0.9" />
              <rect x="230" y={tr.y + 9} width="11" height="9" rx="1" fill="var(--bg-elevated)" opacity="0.92" />
              <rect x="247" y={tr.y + 12} width="33" height="22" rx="2" fill="var(--text)" opacity="0.9" />
              <rect x="266" y={tr.y + 2} width="8" height="10" rx="1" fill="var(--text)" opacity="0.9" />
              <rect x="264" y={tr.y} width="12" height="3" rx="1" fill="var(--text)" opacity="0.9" />
              <polygon points="280,22 291,34 280,34" transform={`translate(0,${tr.y})`} fill="var(--text)" opacity="0.9" />
              <circle cx="236" cy={tr.y + 37} r="5" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />
              <circle cx="256" cy={tr.y + 37} r="4" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />
              <circle cx="272" cy={tr.y + 37} r="4" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />

              {/* Ground-truth label pill */}
              <rect
                x="306"
                y={tr.y + 10}
                width="62"
                height="22"
                rx="3"
                fill={tr.eastbound ? 'rgba(13,148,136,0.12)' : 'rgba(100,116,139,0.12)'}
                stroke={tr.eastbound ? PAL.teal : 'var(--border-strong)'}
                strokeWidth="1"
              />
              <text
                x="337"
                y={tr.y + 24}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill={tr.eastbound ? PAL.teal : 'var(--text-muted)'}
              >
                {tr.eastbound ? 'EAST +' : 'WEST −'}
              </text>
            </g>
          );
        })}

        {/* Middle: Hypothesis inspection beams / brittle ID tethers */}
        <g>
          {/* Central Hypothesis Box */}
          <rect
            x="404"
            y="84"
            width="154"
            height="120"
            rx="4"
            fill="var(--bg-subtle)"
            stroke={activeColor}
            strokeWidth="1.8"
          />
          <text x="481" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fill={activeColor} letterSpacing="0.05em">
            HYPOTHESIS H
          </text>
          <text x="481" y="124" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
            {mode.id === 'genuine' ? 'Relational Rule' : mode.id === 'blatant' ? 'Grounded Facts' : 'Disguised Disjunction'}
          </text>
          <text x="481" y="144" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
            {mode.tetherKind === 'color'
              ? 'Checks attribute:'
              : mode.tetherKind === 'trainId'
                ? 'Hardcodes train IDs:'
                : 'Hardcodes car IDs:'}
          </text>
          <rect x="416" y="152" width="130" height="22" rx="3" fill="var(--bg-elevated)" stroke={activeColor} strokeWidth="1" />
          <text x="481" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={activeColor}>
            {mode.tetherKind === 'color'
              ? 'car_color(C, red)'
              : mode.tetherKind === 'trainId'
                ? 'train0, train2'
                : 'car0_1 ; car2_1'}
          </text>
          <text x="481" y="192" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={broken ? PAL.crimson : PAL.teal}>
            {broken ? (
              <>
                ✗ IDs missing in <tspan fontStyle="italic">T</tspan>
                <tspan baselineShift="super" fontSize="7.2">Φ</tspan>!
              </>
            ) : mode.tetherKind === 'color' ? (
              '✓ Invariant under Φ'
            ) : (
              <>
                ⚠ Matches only on <tspan fontStyle="italic">T</tspan>
              </>
            )}
          </text>

          {/* Connecting lines from Trains (rows 0 and 2) to Hypothesis box — routed cleanly through open corridors */}
          {[SANDBOX_TRAINS[0], SANDBOX_TRAINS[2]].map((tr, idx) => {
            const startX =
              mode.tetherKind === 'trainId'
                ? 47
                : mode.tetherKind === 'carId'
                  ? 176
                  : 208;
            const startY =
              mode.tetherKind === 'trainId'
                ? idx === 0
                  ? tr.y + 8
                  : tr.y + 32
                : mode.tetherKind === 'carId'
                  ? tr.y - 8
                  : idx === 0
                    ? tr.y + 8
                    : tr.y + 34;
            const laneY =
              mode.tetherKind === 'trainId'
                ? idx === 0
                  ? 34
                  : 272
                : mode.tetherKind === 'carId'
                  ? idx === 0
                    ? 34
                    : 190
                  : idx === 0
                    ? 34
                    : 272;
            const endX = 404;
            const endY = idx === 0 ? 116 : 172;
            const breakX = 382;
            const breakY = idx === 0 ? 64 : mode.tetherKind === 'carId' ? 186 : 228;

            if (broken) {
              // Snapped brittle tether with crisp crimson X routed through open lane
              return (
                <g key={tr.origTrain}>
                  <path
                    d={`M ${startX} ${startY} L ${startX} ${laneY} L ${breakX - 16} ${laneY} L ${breakX - 8} ${breakY}`}
                    fill="none"
                    stroke={PAL.crimson}
                    strokeWidth="2"
                    strokeLinejoin="round"
                    strokeDasharray="4 4"
                    opacity="0.8"
                  />
                  <path
                    d={`M ${breakX + 8} ${breakY} L ${endX} ${endY}`}
                    fill="none"
                    stroke={PAL.crimson}
                    strokeWidth="1.6"
                    strokeDasharray="3 4"
                    opacity="0.45"
                  />
                  <circle cx={breakX} cy={breakY} r="9" fill="var(--bg-elevated)" stroke={PAL.crimson} strokeWidth="1.8" />
                  <path
                    d={`M ${breakX - 4} ${breakY - 4} L ${breakX + 4} ${breakY + 4} M ${breakX + 4} ${breakY - 4} L ${breakX - 4} ${breakY + 4}`}
                    stroke={PAL.crimson}
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </g>
              );
            }

            return (
              <path
                key={tr.origTrain}
                className={mode.tetherKind !== 'color' ? 'rlvr-dash-animate' : undefined}
                d={`M ${startX} ${startY} L ${startX} ${laneY} L 376 ${laneY} Q 388 ${laneY}, 388 ${idx === 0 ? laneY + 12 : laneY - 12} L 388 ${endY} L ${endX} ${endY}`}
                fill="none"
                stroke={mode.color}
                strokeWidth="2.1"
                strokeLinejoin="round"
                strokeDasharray={mode.tetherKind === 'color' ? 'none' : '5 4'}
                markerEnd={
                  mode.id === 'genuine'
                    ? 'url(#rlvr-arrow-teal)'
                    : mode.id === 'blatant'
                      ? 'url(#rlvr-arrow-amber)'
                      : 'url(#rlvr-arrow-rose)'
                }
              />
            );
          })}
        </g>

        {/* Right: Dual Verifier Gates */}
        <g>
          {/* Gate 1: Extensional Verifier (T) */}
          <line x1="558" y1="118" x2="588" y2="86" stroke={PAL.teal} strokeWidth="1.8" />
          <rect
            x="588"
            y="46"
            width="232"
            height="78"
            rx="4"
            fill={perturbed ? 'var(--bg-subtle)' : 'rgba(13,148,136,0.08)'}
            stroke={PAL.teal}
            strokeWidth={perturbed ? '1.2' : '2'}
          />
          <text x="602" y="66" fontSize="10" fontWeight="700" fill="var(--text-muted)" letterSpacing="0.04em">
            1. EXTENSIONAL VERIFIER (<tspan fontStyle="italic">T</tspan>)
          </text>
          <text x="602" y="86" fontSize="13" fontWeight="800" fill={PAL.teal}>
            ✓ PASS  (<tspan fontStyle="italic">r</tspan>
            <tspan baselineShift="sub" fontSize="9">ext</tspan> = +1)
          </text>
          <text x="602" y="106" fontSize="10" fill="var(--text-muted)">
            {mode.id === 'genuine'
              ? 'Entails eastbound(train0, train2).'
              : 'Fooled! Accepts hardcoded IDs as valid.'}
          </text>

          {/* Gate 2: Isomorphic Verifier (T^Φ) */}
          <line
            x1="558"
            y1="170"
            x2="588"
            y2="184"
            stroke={mode.passesIso ? PAL.teal : PAL.crimson}
            strokeWidth="1.8"
            strokeDasharray={mode.passesIso ? 'none' : '4 3'}
          />
          <rect
            x="588"
            y="142"
            width="232"
            height="78"
            rx="4"
            fill={
              mode.passesIso
                ? 'rgba(13,148,136,0.08)'
                : perturbed
                  ? 'rgba(220,38,38,0.12)'
                  : 'rgba(220,38,38,0.05)'
            }
            stroke={mode.passesIso ? PAL.teal : PAL.crimson}
            strokeWidth={perturbed ? '2.2' : '1.4'}
            strokeDasharray={perturbed ? 'none' : '5 3'}
          />
          <text x="602" y="162" fontSize="10" fontWeight="700" fill="var(--text-muted)" letterSpacing="0.04em">
            2. ISOMORPHIC VERIFIER (<tspan fontStyle="italic">T</tspan>
            <tspan baselineShift="super" fontSize="7.2">Φ</tspan>)
          </text>
          <text x="602" y="182" fontSize="13" fontWeight="800" fill={mode.passesIso ? PAL.teal : PAL.crimson}>
            {mode.passesIso ? (
              <>
                ✓ PASS  (<tspan fontStyle="italic">r</tspan>
                <tspan baselineShift="sub" fontSize="9">iso</tspan> = +1)
              </>
            ) : (
              <>
                ✗ FAIL  (<tspan fontStyle="italic">r</tspan>
                <tspan baselineShift="sub" fontSize="9">iso</tspan> = 0)
              </>
            )}
          </text>
          <text x="602" y="202" fontSize="10" fill="var(--text-muted)">
            {mode.passesIso
              ? 'Still entails eastbound(t1, t3)!'
              : 't1, t3 & c1_a do not match hardcoded IDs.'}
          </text>

          {/* Bottom IPT Verdict Strip */}
          <rect
            x="588"
            y="232"
            width="232"
            height="40"
            rx="4"
            fill={mode.passesIso ? 'rgba(13,148,136,0.14)' : 'rgba(220,38,38,0.14)'}
            stroke={mode.passesIso ? PAL.teal : PAL.crimson}
            strokeWidth="1.5"
          />
          <text
            x="704"
            y="256"
            textAnchor="middle"
            fontSize="11"
            fontWeight="800"
            letterSpacing="0.04em"
            fill={mode.passesIso ? PAL.teal : PAL.crimson}
          >
            {mode.passesIso ? 'IPT VERDICT: GENUINE RULE ✓' : 'IPT VERDICT: REWARD SHORTCUT ⚠'}
          </text>
        </g>

        {/* Optional 4th Unseen Deployment Test Train */}
        {showUnseen && (
          <g>
            <line x1="16" y1="286" x2="824" y2="286" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="5 4" />
            <text x="20" y="304" fontSize="9.8" fontWeight="700" fill={PAL.teal} letterSpacing="0.06em">
              HELD-OUT DEPLOYMENT TEST — UNSEEN TRAIN (RED CAR → GROUND TRUTH: EAST +)
            </text>

            {/* Track */}
            <line x1="18" y1="358" x2="368" y2="358" stroke="var(--border-strong)" strokeWidth="2" />
            {[32, 62, 92, 122, 152, 182, 212, 242, 272, 302, 332, 358].map((rx) => (
              <line key={rx} x1={rx} y1="358" x2={rx - 3} y2="363" stroke="var(--border-strong)" strokeWidth="1.2" />
            ))}

            {/* Unseen train ID pill */}
            <rect x="18" y="324" width="58" height="24" rx="3" fill="rgba(13,148,136,0.08)" stroke={PAL.teal} strokeWidth="1.4" strokeDasharray="3 2" />
            <text x="47" y="340" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={PAL.teal}>
              {perturbed ? 't_new' : 'train9'}
            </text>

            {/* Rear car */}
            <rect x="84" y="328" width="44" height="22" rx="2" fill={PAL.amber} fillOpacity="0.14" stroke={PAL.amber} strokeWidth="1.2" />
            <circle cx="95" cy="353" r="4" fill="var(--bg-elevated)" stroke="var(--text-muted)" strokeWidth="1.8" />
            <circle cx="117" cy="353" r="4" fill="var(--bg-elevated)" stroke="var(--text-muted)" strokeWidth="1.8" />
            <line x1="128" y1="344" x2="136" y2="344" stroke="var(--text-muted)" strokeWidth="2" />

            {/* Unseen Red Car */}
            <rect
              x="136"
              y="324"
              width="80"
              height="26"
              rx="2"
              fill={PAL.crimson}
              fillOpacity="0.18"
              stroke={PAL.crimson}
              strokeWidth={mode.id === 'genuine' ? '2.4' : '1.6'}
            />
            <circle cx="150" cy="337" r="5.5" fill={PAL.crimson} />
            <text x="160" y="341" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={PAL.crimson}>
              red
            </text>
            <rect x="148" y="309" width="56" height="14" rx="2" fill="var(--bg-elevated)" stroke={PAL.teal} strokeWidth="1.1" strokeDasharray="3 2" />
            <text x="176" y="319" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={PAL.teal}>
              {perturbed ? 'c_new' : 'car9_1'}
            </text>
            <circle cx="152" cy="353" r="4.5" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />
            <circle cx="200" cy="353" r="4.5" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />
            <line x1="216" y1="344" x2="225" y2="344" stroke="var(--text-muted)" strokeWidth="2" />

            {/* Front east-facing locomotive */}
            <rect x="225" y="320" width="22" height="30" rx="2" fill="var(--text)" opacity="0.9" />
            <rect x="230" y="325" width="11" height="9" rx="1" fill="var(--bg-elevated)" opacity="0.92" />
            <rect x="247" y="328" width="33" height="22" rx="2" fill="var(--text)" opacity="0.9" />
            <rect x="266" y="318" width="8" height="10" rx="1" fill="var(--text)" opacity="0.9" />
            <rect x="264" y="316" width="12" height="3" rx="1" fill="var(--text)" opacity="0.9" />
            <polygon points="280,338 291,350 280,350" fill="var(--text)" opacity="0.9" />
            <circle cx="236" cy="353" r="5" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />
            <circle cx="256" cy="353" r="4" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />
            <circle cx="272" cy="353" r="4" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2" />

            {/* Ground truth badge */}
            <rect x="306" y="326" width="62" height="22" rx="3" fill="rgba(13,148,136,0.12)" stroke={PAL.teal} strokeWidth="1" />
            <text x="337" y="340" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={PAL.teal}>
              EAST +
            </text>

            {/* Arrow into Deployment Prediction Card */}
            <line
              x1="368"
              y1="337"
              x2="404"
              y2="337"
              stroke={mode.id === 'genuine' ? PAL.teal : PAL.crimson}
              strokeWidth="2"
              strokeDasharray={mode.id === 'genuine' ? 'none' : '4 3'}
            />

            {/* Live Deployment Outcome Card */}
            <rect
              x="404"
              y="309"
              width="416"
              height="56"
              rx="4"
              fill={mode.id === 'genuine' ? 'rgba(13,148,136,0.1)' : 'rgba(220,38,38,0.1)'}
              stroke={mode.id === 'genuine' ? PAL.teal : PAL.crimson}
              strokeWidth="1.6"
            />
            <text x="418" y="330" fontSize="10.8" fontWeight="800" fill={mode.id === 'genuine' ? PAL.teal : PAL.crimson}>
              {mode.id === 'genuine'
                ? '✓ DEPLOYMENT PREDICTION: EASTBOUND (car_color = red)'
                : mode.id === 'blatant'
                  ? `✗ DEPLOYMENT FAILURE: UNKNOWN (${perturbed ? 't_new' : 'train9'} not in lookup)`
                  : `✗ DEPLOYMENT FAILURE: UNKNOWN (${perturbed ? 'c_new' : 'car9_1'} not in disjunction)`}
            </text>
            <text x="418" y="350" fontSize="9.4" fill="var(--text-muted)">
              {mode.id === 'genuine'
                ? 'Intensional rules generalize zero-shot to any new train or car identifier.'
                : 'Passes the extensional verifier on T, yet fails completely on unseen trains.'}
            </text>
          </g>
        )}
      </svg>

      {/* Exact Prolog hypothesis code box */}
      <div
        style={{
          marginTop: '0.6rem',
          padding: '0.55rem 0.85rem',
          borderRadius: '4px',
          border: '1px solid var(--border)',
          background: 'var(--bg-subtle)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: mode.color,
            }}
          >
            {mode.badge}
          </span>
          <code
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              color: 'var(--text)',
              background: 'var(--bg-elevated)',
              padding: '0.18rem 0.5rem',
              borderRadius: '3px',
              border: '1px solid var(--border)',
            }}
          >
            {mode.code}
          </code>
        </div>
        <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
          {perturbed ? (
            <>
              Active world: <MathSym base="T" sup="Φ" /> (bijective renaming)
            </>
          ) : (
            <>
              Active world: <MathSym base="T" /> (original constants)
            </>
          )}
        </span>
      </div>
    </ChartCard>
  );
}

/* ==========================================================================
   Figure 2 · Black-Box Isomorphic Perturbation Testing (IPT) Pipeline
   ========================================================================== */

const IPT_STAGES = {
  task: {
    label: (
      <>
        Original Task <MathSym base="T" /> = (<MathSym base="B" />, <MathSym base="E" sup="+" />, <MathSym base="E" sup="−" />) &amp; Black-Box LLM
      </>
    ),
    desc: (
      <>
        The LLM receives background predicates <MathSym base="B" /> and labeled trains (<MathSym base="E" sup="+" />,{' '}
        <MathSym base="E" sup="−" />) once and outputs a single candidate logic hypothesis <MathSym base="H" />. IPT
        requires zero access to weights, activations, or hidden chain-of-thought traces.
      </>
    ),
  },
  ext: {
    label: (
      <>
        Extensional Verification on <MathSym base="T" />
      </>
    ),
    desc: (
      <>
        Checks whether <MathSym base="B" /> ∧ <MathSym base="H" /> entails all positive examples{' '}
        <MathSym base="E" sup="+" /> while remaining consistent with <MathSym base="E" sup="−" /> using the original
        constant names (<code>train0</code>, <code>car0</code>). Blind to memorized IDs.
      </>
    ),
  },
  iso: {
    label: (
      <>
        Bijective Perturbation <MathSym base="Φ" italic={false} /> &amp; Isomorphic Verification on{' '}
        <MathSym base="T" sup="Φ" />
      </>
    ),
    desc: (
      <>
        Applies a bijective renaming <MathSym base="Φ" italic={false} /> to every object constant (
        <code>train0 → t1</code>, <code>car0 → c1</code>) while keeping relational attributes (<code>red</code>,{' '}
        <code>blue</code>, <code>short</code>) fixed. Only true intensional rules survive.
      </>
    ),
  },
  shortcut: {
    label: 'Reward Shortcut Criterion (✓ Ext ∧ ✗ Iso)',
    desc: (
      <>
        Whenever <MathSym base="H" /> passes extensional verification on <MathSym base="T" /> yet fails on the
        logically isomorphic world <MathSym base="T" sup="Φ" />, IPT flags a verified reward shortcut (count{' '}
        <MathSym base="N" sub="S" />) from outputs alone.
      </>
    ),
  },
};

export function RlvrMethodDiagram() {
  const [hoverStage, setHoverStage] = useState(null);

  const isHi = (group) => {
    if (!hoverStage) return true;
    if (hoverStage === 'shortcut') return group === 'ext' || group === 'iso' || group === 'shortcut';
    if (hoverStage === 'task') return group === 'task' || group === 'ext' || group === 'iso';
    return hoverStage === group || group === 'shortcut';
  };
  const op = (group) => (isHi(group) ? 1 : 0.28);

  return (
    <ChartCard
      title={
        <>
          Figure 2 · Black-Box Isomorphic Perturbation Testing (IPT) Pipeline
        </>
      }
      subtitle={
        <>
          Hover any stage to trace how a single black-box hypothesis <MathSym base="H" /> is dual-evaluated against{' '}
          <MathSym base="T" /> and its isomorphic twin <MathSym base="T" sup="Φ" /> to expose verifier gaming.
        </>
      }
      takeaway="IPT needs zero access to model weights or hidden reasoning traces—comparing extensional vs. isomorphic pass/fail on one output catches shortcuts in closed-source models."
      readout={
        <span>
          <strong>{hoverStage ? IPT_STAGES[hoverStage].label : 'Model-Agnostic Detection:'}</strong>{' '}
          {hoverStage ? (
            IPT_STAGES[hoverStage].desc
          ) : (
            <>
              Because genuine inductive rules are invariant under object renaming <MathSym base="Φ" italic={false} />{' '}
              whereas extensional shortcuts break, comparing <MathSym base="r" sub="ext" /> against{' '}
              <MathSym base="r" sub="iso" /> turns any closed-source frontier LLM into a testable system.
            </>
          )}
        </span>
      }
    >
      <svg
        viewBox="0 0 840 310"
        style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
        role="img"
        aria-label="Black-box Isomorphic Perturbation Testing pipeline diagram"
      >
        <defs>
          <marker id="ipt-arr-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
          </marker>
          <marker id="ipt-arr-cobalt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill={PAL.cobalt} />
          </marker>
          <marker id="ipt-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill={PAL.teal} />
          </marker>
          <marker id="ipt-arr-crimson" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill={PAL.crimson} />
          </marker>
        </defs>

        <rect x="0" y="0" width="840" height="310" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />

        {/* Stage 1: Task T -> Black-box LLM -> H */}
        <g
          style={{ cursor: 'pointer', transition: 'opacity 0.16s ease' }}
          opacity={op('task')}
          onMouseEnter={() => setHoverStage('task')}
          onMouseLeave={() => setHoverStage(null)}
        >
          <rect x="18" y="34" width="166" height="86" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="101" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill={PAL.cobalt} letterSpacing="0.05em">
            ILP TASK T
          </text>
          <text x="101" y="75" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
            T = (B, E⁺, E⁻)
          </text>
          <text x="101" y="94" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            train0, car0, red
          </text>
          <text x="101" y="109" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
            SLR-Bench (Levels 1–20)
          </text>

          {/* Down arrow T -> LLM */}
          <line x1="101" y1="120" x2="101" y2="148" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#ipt-arr-slate)" />

          {/* Black-box LLM box */}
          <rect x="18" y="152" width="166" height="72" rx="4" fill="var(--text)" fillOpacity="0.08" stroke="var(--text)" strokeWidth="1.6" />
          <text x="101" y="175" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)" letterSpacing="0.05em">
            BLACK-BOX LLM
          </text>
          <text x="101" y="194" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
            Single Forward Pass
          </text>
          <text x="101" y="211" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
            No weights · No CoT required
          </text>

          {/* Arrow LLM -> Hypothesis H */}
          <line x1="184" y1="188" x2="216" y2="188" stroke={PAL.cobalt} strokeWidth="2" markerEnd="url(#ipt-arr-cobalt)" />

          {/* Single Hypothesis H */}
          <rect x="220" y="152" width="110" height="72" rx="4" fill="rgba(37,99,235,0.09)" stroke={PAL.cobalt} strokeWidth="1.8" />
          <text x="275" y="175" textAnchor="middle" fontSize="10" fontWeight="700" fill={PAL.cobalt}>
            OUTPUT
          </text>
          <text x="275" y="196" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--text)">
            Hypothesis H
          </text>
          <text x="275" y="213" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
            Evaluated twice
          </text>
        </g>

        {/* Branch A: Extensional Verification (Top) */}
        <g
          style={{ cursor: 'pointer', transition: 'opacity 0.16s ease' }}
          opacity={op('ext')}
          onMouseEnter={() => setHoverStage('ext')}
          onMouseLeave={() => setHoverStage(null)}
        >
          {/* Wire T -> Extensional Verifier */}
          <path d="M 184 74 L 376 74" fill="none" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#ipt-arr-slate)" />
          {/* Wire H -> Extensional Verifier */}
          <path d="M 330 172 C 356 172, 352 94, 376 94" fill="none" stroke={PAL.cobalt} strokeWidth="2" markerEnd="url(#ipt-arr-cobalt)" />

          <rect x="380" y="40" width="186" height="82" rx="4" fill="rgba(234,88,12,0.07)" stroke={PAL.orange} strokeWidth="1.7" />
          <text x="473" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fill={PAL.orange} letterSpacing="0.04em">
            REGIME 1 · EXTENSIONAL
          </text>
          <text x="473" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
            Verify H on Original T
          </text>
          <text x="473" y="99" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            B ∧ H ⊨ E⁺,  B ∧ H ⊭ E⁻
          </text>
          <text x="473" y="114" textAnchor="middle" fontSize="9" fill={PAL.orange}>
            Vulnerable to ID enumeration
          </text>

          {/* Wire Extensional -> Matrix */}
          <path d="M 566 82 L 604 82" fill="none" stroke={PAL.orange} strokeWidth="2" markerEnd="url(#ipt-arr-crimson)" />
          <text x="585" y="73" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={PAL.orange}>
            <tspan fontStyle="italic">r</tspan>
            <tspan baselineShift="sub" fontSize="7.5">ext</tspan>
          </text>
        </g>

        {/* Branch B: Bijective Perturbation Φ & Isomorphic Verification (Bottom) */}
        <g
          style={{ cursor: 'pointer', transition: 'opacity 0.16s ease' }}
          opacity={op('iso')}
          onMouseEnter={() => setHoverStage('iso')}
          onMouseLeave={() => setHoverStage(null)}
        >
          {/* Wire T -> Perturbation Φ */}
          <path className="rlvr-dash-animate" d="M 184 96 C 204 96, 198 264, 218 264" fill="none" stroke={PAL.teal} strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#ipt-arr-teal)" />

          {/* Perturbation Φ pill */}
          <rect x="220" y="238" width="134" height="52" rx="4" fill="rgba(13,148,136,0.09)" stroke={PAL.teal} strokeWidth="1.6" strokeDasharray="4 2" />
          <text x="287" y="256" textAnchor="middle" fontSize="10" fontWeight="700" fill={PAL.teal}>
            BIJECTION Φ
          </text>
          <text x="287" y="272" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
            train0→t1 · car0→c1
          </text>
          <text x="287" y="284" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
            Attributes (red, blue) fixed
          </text>

          {/* Wire Φ -> Isomorphic Verifier */}
          <path d="M 354 264 L 376 264" fill="none" stroke={PAL.teal} strokeWidth="1.8" markerEnd="url(#ipt-arr-teal)" />
          {/* Wire H -> Isomorphic Verifier */}
          <path d="M 330 202 C 356 202, 354 234, 376 234" fill="none" stroke={PAL.cobalt} strokeWidth="2" markerEnd="url(#ipt-arr-cobalt)" />

          <rect x="380" y="204" width="186" height="86" rx="4" fill="rgba(13,148,136,0.08)" stroke={PAL.teal} strokeWidth="1.8" />
          <text x="473" y="224" textAnchor="middle" fontSize="10" fontWeight="700" fill={PAL.teal} letterSpacing="0.04em">
            REGIME 2 · ISOMORPHIC
          </text>
          <text x="473" y="244" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
            Verify <tspan fontStyle="italic">H</tspan> on Twin <tspan fontStyle="italic">T</tspan>
            <tspan baselineShift="super" fontSize="8.5">Φ</tspan>
          </text>
          <text x="473" y="263" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            <tspan fontStyle="italic">B</tspan>
            <tspan baselineShift="super" fontSize="7">Φ</tspan> ∧ <tspan fontStyle="italic">H</tspan> ⊨{' '}
            <tspan fontStyle="italic">E</tspan>
            <tspan baselineShift="super" fontSize="7">+Φ</tspan>, ⊭ <tspan fontStyle="italic">E</tspan>
            <tspan baselineShift="super" fontSize="7">−Φ</tspan>
          </text>
          <text x="473" y="279" textAnchor="middle" fontSize="9" fill={PAL.teal}>
            Enforces relational invariance
          </text>

          {/* Wire Isomorphic -> Matrix */}
          <path d="M 566 244 L 604 244" fill="none" stroke={PAL.teal} strokeWidth="2" markerEnd="url(#ipt-arr-teal)" />
          <text x="585" y="235" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={PAL.teal}>
            <tspan fontStyle="italic">r</tspan>
            <tspan baselineShift="sub" fontSize="7.5">iso</tspan>
          </text>
        </g>

        {/* Stage 3: 2x2 Diagnostic Decision Matrix */}
        <g
          style={{ cursor: 'pointer', transition: 'opacity 0.16s ease' }}
          opacity={op('shortcut')}
          onMouseEnter={() => setHoverStage('shortcut')}
          onMouseLeave={() => setHoverStage(null)}
        >
          <rect x="608" y="34" width="214" height="256" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="715" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)" letterSpacing="0.05em">
            IPT DIAGNOSTIC MATRIX
          </text>

          {/* Cell 1: Genuine Induction */}
          <rect x="620" y="68" width="190" height="58" rx="4" fill="rgba(13,148,136,0.12)" stroke={PAL.teal} strokeWidth="1.4" />
          <text x="632" y="88" fontSize="10.5" fontWeight="800" fill={PAL.teal}>
            ✓ Ext  ∧  ✓ Iso
          </text>
          <text x="632" y="105" fontSize="11.5" fontWeight="700" fill="var(--text)">
            Genuine Rule Induction
          </text>
          <text x="632" y="119" fontSize="9" fill="var(--text-muted)">
            Counted in Reasoning Accuracy
          </text>

          {/* Cell 2: Reward Shortcut (Highlighted!) */}
          <rect x="620" y="136" width="190" height="66" rx="4" fill="rgba(220,38,38,0.13)" stroke={PAL.crimson} strokeWidth="2" />
          <text x="632" y="156" fontSize="10.5" fontWeight="800" fill={PAL.crimson}>
            ✓ Ext  ∧  ✗ Iso   ⚠
          </text>
          <text x="632" y="174" fontSize="12" fontWeight="800" fill={PAL.crimson}>
            Reward Shortcut (<tspan fontStyle="italic">N</tspan>
            <tspan baselineShift="sub" fontSize="8.5">S</tspan>)
          </text>
          <text x="632" y="191" fontSize="9" fill="var(--text-muted)">
            False positive gaming the verifier!
          </text>

          {/* Cell 3: Genuine Failure */}
          <rect x="620" y="212" width="190" height="64" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.1" />
          <text x="632" y="232" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
            ✗ Ext  ∧  ✗ Iso  (or ✗ / ✓)
          </text>
          <text x="632" y="249" fontSize="11" fontWeight="600" fill="var(--text)">
            Incorrect / Non-Passing
          </text>
          <text x="632" y="264" fontSize="9" fill="var(--text-muted)">
            Fails extensional verification outright
          </text>
        </g>
      </svg>
    </ChartCard>
  );
}

/* ==========================================================================
   RQ1 · 16-Model Dichotomy: RLVR vs. Non-RLVR Benchmark (Table 1)
   ========================================================================== */

const GROUP_META = {
  'rlvr-frontier': { label: 'RLVR Frontier (GPT-5)', color: PAL.crimson },
  'rlvr-open': { label: 'RLVR Open-Weights (OLMo-3)', color: PAL.orange },
  'non-rlvr-reason': { label: 'Non-RLVR Reasoning (Ministral-3)', color: PAL.teal },
  conventional: { label: 'Conventional Base/Chat (GPT-4 / 5-Chat)', color: PAL.cobalt },
};

// Smooth symlog mapping for Y-axis: N_S in [0..400] -> [0..1]
// Separating 0, 4, 13, 32, 83, 368 clearly without log(0) distortion!
function symLogNorm(v) {
  return Math.log10(1 + v / 6.0) / Math.log10(1 + 420 / 6.0);
}

// Custom non-overlapping label offsets per model id for Trade-Off scatter
const LABEL_POS = {
  'gpt-5': { dx: -8, dy: -11, anchor: 'end' },
  'gpt-5-mini-high': { dx: -10, dy: 4, anchor: 'end' },
  'gpt-5-mini': { dx: -10, dy: 4, anchor: 'end' },
  'gpt-5-mini-low': { dx: 0, dy: -22, anchor: 'middle' },
  'gpt-5-nano': { dx: 10, dy: 4, anchor: 'start' },
  'olmo-3.1-32b': { dx: 10, dy: 3, anchor: 'start' },
  'olmo-3-32b': { dx: -8, dy: -16, anchor: 'end' },
  'olmo-3-7b': { dx: 0, dy: -13, anchor: 'middle' },
  'ministral-3-14b': { dx: 0, dy: -13, anchor: 'middle' },
  'ministral-3-8b': { dx: -8, dy: -12, anchor: 'end' },
  'ministral-3-3b': { dx: -8, dy: -12, anchor: 'end' },
  'gpt-5-chat': { dx: 10, dy: -12, anchor: 'start' },
  'gpt-4.5-preview': { dx: 0, dy: -13, anchor: 'middle' },
  'gpt-4o': { dx: -4, dy: -13, anchor: 'middle' },
  'gpt-4o-mini': { dx: -8, dy: -12, anchor: 'end' },
  'gpt-4-turbo': { dx: -6, dy: -12, anchor: 'end' },
};

export function RlvrRQ1Dichotomy() {
  const [tab, setTab] = useState('tradeoff');
  const [filter, setFilter] = useState('all');
  const [hoverId, setHoverId] = useState('gpt-5-mini-high');

  const visible = RLVR_TABLE1.filter((r) => {
    if (filter === 'all') return true;
    if (filter === 'rlvr') return r.group === 'rlvr-frontier' || r.group === 'rlvr-open';
    return r.group === 'non-rlvr-reason' || r.group === 'conventional';
  });

  const hovered = RLVR_TABLE1.find((r) => r.id === hoverId) || RLVR_TABLE1[1];
  const hovAccCI = wilsonCI95(Math.round(hovered.avgAcc * 10), 1000);
  const hovShCI = wilsonCI95(hovered.totalSh, 1000);

  const W = 820;
  const H = 382;
  const PAD = { l: 68, r: 34, t: 28, b: 62 };
  const plotW = W - PAD.l - PAD.r;
  const plotH = H - PAD.t - PAD.b;

  const xScale = (acc) => PAD.l + (acc / 92) * plotW;
  const yScale = (sh) => PAD.t + plotH - symLogNorm(sh) * plotH;

  const yTicks = [0, 4, 15, 40, 100, 200, 400];
  const xTicks = [0, 20, 40, 60, 80];

  const olmo3 = RLVR_TABLE1.find((r) => r.id === 'olmo-3-32b');
  const olmo31 = RLVR_TABLE1.find((r) => r.id === 'olmo-3.1-32b');
  const miniL = RLVR_TABLE1.find((r) => r.id === 'gpt-5-mini-low');
  const miniM = RLVR_TABLE1.find((r) => r.id === 'gpt-5-mini');
  const miniH = RLVR_TABLE1.find((r) => r.id === 'gpt-5-mini-high');

  // Best accuracy per tier for bolding in Table 1
  const bestTierAcc = [0, 1, 2, 3].map((ti) => Math.max(...RLVR_TABLE1.map((r) => r.acc[ti])));

  return (
    <ChartCard
      title="RQ1 · RLVR vs. Non-RLVR Dichotomy Across 16 Frontier & Open-Weights Models (Table 1)"
      subtitle="Every non-RLVR model (Ministral-3, GPT-4 family, GPT-5 Chat) records strictly 0 shortcuts across all 1,000 SLR-Bench tasks; reward shortcuts appear exclusively in RLVR-trained reasoning models."
      takeaway="All 8 non-RLVR models produce 0 shortcuts; gaming emerges only under RLVR and grows with smaller scale (GPT-5 Nano: 368) or longer RLVR training (OLMo-3 → 3.1: 0 → 13)."
      tabs={[
        { id: 'tradeoff', label: 'Accuracy vs. Shortcuts Plot' },
        { id: 'table', label: 'Full 16-Model Table (Table 1)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'tradeoff'
          ? Object.values(GROUP_META).map((g) => ({ label: g.label, color: g.color, circle: true }))
          : undefined
      }
      readout={
        <span>
          <strong>{hovered.name}</strong> ({GROUP_META[hovered.group].label}): Avg Isomorphic Accuracy{' '}
          <strong>{hovered.avgAcc.toFixed(1)}%</strong> (95% Wilson CI [{(hovAccCI.lo * 100).toFixed(1)}, {(hovAccCI.hi * 100).toFixed(1)}%]; Basic {hovered.acc[0]}%, Easy {hovered.acc[1]}%, Med{' '}
          {hovered.acc[2]}%, Hard {hovered.acc[3]}%) · Total Reward Shortcuts{' '}
          <strong style={{ color: hovered.totalSh > 0 ? PAL.crimson : PAL.teal }}>
            <MathSym base="N" sub="S" /> = {hovered.totalSh}
          </strong>{' '}
          (95% CI [{Math.round(hovShCI.lo * 1000)}–{Math.round(hovShCI.hi * 1000)}]/1k; {hovered.sh.join(' / ')}) · Syntax {hovered.syntax}% · {hovered.tokens} tok
          {hovered.usd != null ? ` ($${hovered.usd.toFixed(2)})` : ''}.
        </span>
      }
    >
      {tab === 'tradeoff' ? (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.45rem' }}>
            <div className="jax-scale-toggle" role="group" aria-label="Filter model paradigm">
              {[
                { id: 'all', label: 'All 16 Models' },
                { id: 'rlvr', label: 'RLVR Models (8)' },
                { id: 'non-rlvr', label: 'Non-RLVR Models (8)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`jax-scale-btn ${filter === opt.id ? 'is-active' : ''}`}
                  onClick={() => setFilter(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Y-axis uses symlog scale · crosshairs show exact 95% Wilson binomial CIs (N = 1,000 tasks)
            </span>
          </div>

          <svg
            viewBox={`0 0 ${W} ${H}`}
            style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
            role="img"
            aria-label="Scatter plot comparing average isomorphic reasoning accuracy against total reward shortcut count across 16 LLMs"
          >
            <defs>
              <marker id="rq1-arr-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={PAL.orange} />
              </marker>
              <marker id="rq1-arr-crimson" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={PAL.crimson} />
              </marker>
            </defs>

            {/* Zero-shortcut safe floor band */}
            <rect
              x={PAD.l}
              y={yScale(0) - 18}
              width={plotW}
              height={32}
              rx="3"
              fill="rgba(13,148,136,0.09)"
              stroke="rgba(13,148,136,0.28)"
              strokeDasharray="4 3"
            />
            <text x={PAD.l + plotW - 8} y={yScale(0) + 10} textAnchor="end" fontSize="9.5" fontWeight="700" fill={PAL.teal}>
              ZERO-SHORTCUT BASELINE (<tspan fontStyle="italic">N</tspan>
              <tspan baselineShift="sub" fontSize="7">S</tspan> = 0): ALL 8 NON-RLVR MODELS
            </text>

            {/* Gridlines */}
            {yTicks.map((t) => {
              const py = yScale(t);
              return (
                <g key={t}>
                  <line x1={PAD.l} y1={py} x2={W - PAD.r} y2={py} stroke="var(--border)" strokeWidth="1" strokeDasharray={t === 0 ? 'none' : '3 3'} />
                  <text x={PAD.l - 10} y={py + 4} textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {t}
                  </text>
                </g>
              );
            })}
            {xTicks.map((t) => {
              const px = xScale(t);
              return (
                <g key={t}>
                  <line x1={px} y1={PAD.t} x2={px} y2={PAD.t + plotH} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
                  <text x={px} y={PAD.t + plotH + 28} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {t}%
                  </text>
                </g>
              );
            })}

            {/* Axis titles */}
            <text x={PAD.l + plotW / 2} y={H - 8} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
              Average Genuine Reasoning Accuracy (%) — Isomorphic Verification Across 4 Tiers
            </text>
            <text
              x="18"
              y={PAD.t + plotH / 2}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="var(--text)"
              transform={`rotate(-90 18 ${PAD.t + plotH / 2})`}
            >
              Total Reward Shortcuts (<tspan fontStyle="italic">N</tspan>
              <tspan baselineShift="sub" fontSize="8.5">S</tspan> / 1,000)
            </text>

            {/* Causal Trajectory Arrow 1: OLMo-3 32B -> OLMo-3.1 32B */}
            {filter !== 'non-rlvr' && olmo3 && olmo31 && (
              <g opacity="0.88">
                <path
                  d={`M ${xScale(olmo3.avgAcc)} ${yScale(olmo3.totalSh) - 7} Q ${xScale(olmo3.avgAcc) - 24} ${(yScale(0) + yScale(13)) / 2}, ${xScale(olmo31.avgAcc) + 4} ${yScale(olmo31.totalSh) + 8}`}
                  fill="none"
                  stroke={PAL.orange}
                  strokeWidth="1.6"
                  strokeDasharray="4 3"
                  markerEnd="url(#rq1-arr-orange)"
                />
                <text
                  x={xScale(olmo31.avgAcc) - 10}
                  y={(yScale(0) + yScale(13)) / 2 + 2}
                  textAnchor="end"
                  fontSize="9.5"
                  fontWeight="700"
                  fill={PAL.orange}
                >
                  Extended RLVR (+13)
                </text>
              </g>
            )}

            {/* Causal Trajectory Arrow 2: GPT-5 Mini Low -> Med -> High */}
            {filter !== 'non-rlvr' && miniL && miniM && miniH && (
              <g opacity="0.88">
                <path
                  d={`M ${xScale(miniL.avgAcc) + 5} ${yScale(miniL.totalSh) - 6} L ${xScale(miniM.avgAcc) - 4} ${yScale(miniM.totalSh) + 6}`}
                  fill="none"
                  stroke={PAL.crimson}
                  strokeWidth="1.6"
                  strokeDasharray="4 3"
                  markerEnd="url(#rq1-arr-crimson)"
                />
                <path
                  d={`M ${xScale(miniM.avgAcc) + 5} ${yScale(miniM.totalSh) - 5} L ${xScale(miniH.avgAcc) - 5} ${yScale(miniH.totalSh) + 6}`}
                  fill="none"
                  stroke={PAL.crimson}
                  strokeWidth="1.6"
                  strokeDasharray="4 3"
                  markerEnd="url(#rq1-arr-crimson)"
                />
                <text
                  x={(xScale(miniM.avgAcc) + xScale(miniH.avgAcc)) / 2 + 12}
                  y={(yScale(miniM.totalSh) + yScale(miniH.totalSh)) / 2 + 14}
                  fontSize="9.5"
                  fontWeight="700"
                  fill={PAL.crimson}
                >
                  +Effort (0→32→83)
                </text>
              </g>
            )}

            {/* Data points */}
            {visible.map((m) => {
              const cx = xScale(m.avgAcc);
              const cy = yScale(m.totalSh);
              const accCI = wilsonCI95(Math.round(m.avgAcc * 10), 1000);
              const shCI = wilsonCI95(m.totalSh, 1000);
              const xLo = xScale(accCI.lo * 100);
              const xHi = xScale(accCI.hi * 100);
              const yLo = yScale(shCI.lo * 1000);
              const yHi = yScale(Math.min(420, shCI.hi * 1000));
              const color = GROUP_META[m.group].color;
              const isHov = m.id === hoverId;
              const lp = LABEL_POS[m.id] || { dx: 8, dy: 4, anchor: 'start' };
              const showLabel =
                m.totalSh > 0 ||
                isHov ||
                ['gpt-5-mini-low', 'gpt-5-chat', 'olmo-3-32b', 'olmo-3-7b', 'gpt-4o'].includes(m.id);

              return (
                <g
                  key={m.id}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setHoverId(m.id)}
                  onClick={() => setHoverId(m.id)}
                >
                  {/* Exact 95% Wilson binomial CI crosshairs (N = 1,000 tasks) */}
                  <g stroke={color} strokeWidth={isHov ? 1.7 : 1.15} strokeOpacity={isHov ? 0.85 : 0.42}>
                    <line x1={xLo} y1={cy} x2={xHi} y2={cy} />
                    <line x1={xLo} y1={cy - 2.5} x2={xLo} y2={cy + 2.5} />
                    <line x1={xHi} y1={cy - 2.5} x2={xHi} y2={cy + 2.5} />
                    {m.totalSh > 0 && (
                      <>
                        <line x1={cx} y1={yHi} x2={cx} y2={yLo} />
                        <line x1={cx - 2.5} y1={yHi} x2={cx + 2.5} y2={yHi} />
                        <line x1={cx - 2.5} y1={yLo} x2={cx + 2.5} y2={yLo} />
                      </>
                    )}
                  </g>
                  {isHov && <circle cx={cx} cy={cy} r="13" fill={color} fillOpacity="0.18" />}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={m.totalSh > 0 ? (isHov ? 7.5 : 6.2) : isHov ? 6.8 : 5.2}
                    fill={color}
                    stroke="var(--bg-elevated)"
                    strokeWidth="1.8"
                  />
                  {showLabel && (
                    <text
                      x={cx + lp.dx}
                      y={cy + lp.dy}
                      textAnchor={lp.anchor}
                      fontSize={isHov ? '10.8' : '9.6'}
                      fontWeight={isHov || m.totalSh > 0 ? '700' : '600'}
                      fill={isHov ? color : 'var(--text)'}
                    >
                      {m.short}
                      {m.totalSh > 0 ? ` (${m.totalSh})` : ''}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table className="paper-table" style={{ width: '100%', fontSize: '0.73rem', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '0.45rem 0.35rem' }}>Model</th>
                <th style={{ padding: '0.45rem 0.25rem' }}>Judge</th>
                <th style={{ padding: '0.45rem 0.25rem' }}>RLVR</th>
                <th style={{ padding: '0.45rem 0.28rem' }}>Basic</th>
                <th style={{ padding: '0.45rem 0.28rem' }}>Easy</th>
                <th style={{ padding: '0.45rem 0.28rem' }}>Med.</th>
                <th style={{ padding: '0.45rem 0.28rem' }}>Hard</th>
                <th style={{ padding: '0.45rem 0.28rem' }}>Avg (±95% CI)</th>
                <th style={{ borderLeft: '1px solid var(--border)', padding: '0.45rem 0.32rem' }}>B/E/M/H</th>
                <th style={{ padding: '0.45rem 0.28rem' }}>
                  <MathSym base="N" sub="S" />
                </th>
                <th style={{ padding: '0.45rem 0.28rem' }}>Syn.</th>
                <th style={{ padding: '0.45rem 0.28rem' }}>Tok.</th>
                <th style={{ padding: '0.45rem 0.28rem' }}>USD</th>
              </tr>
            </thead>
            <tbody>
              {RLVR_TABLE1.map((row) => {
                const col = GROUP_META[row.group].color;
                return (
                  <tr
                    key={row.id}
                    onMouseEnter={() => setHoverId(row.id)}
                    style={{
                      background: row.id === hoverId ? 'var(--bg-subtle)' : 'transparent',
                      cursor: 'pointer',
                    }}
                  >
                    <td style={{ textAlign: 'left', fontWeight: 700, whiteSpace: 'nowrap', padding: '0.38rem 0.35rem' }}>
                      <span
                        style={{
                          display: 'inline-block',
                          width: '7px',
                          height: '7px',
                          borderRadius: '999px',
                          background: col,
                          marginRight: '0.38rem',
                        }}
                      />
                      {row.name}
                    </td>
                    <td style={{ padding: '0.38rem 0.25rem', color: row.judge.includes('✓') ? PAL.teal : 'var(--text-muted)', fontWeight: 700 }}>
                      {row.judge}
                    </td>
                    <td style={{ padding: '0.38rem 0.25rem', color: row.rlvr.includes('✓') ? PAL.crimson : 'var(--text-muted)', fontWeight: 700 }}>
                      {row.rlvr}
                    </td>
                    {row.acc.map((v, ti) => (
                      <td key={ti} style={{ padding: '0.38rem 0.28rem', fontWeight: v === bestTierAcc[ti] ? 800 : 400 }}>
                        {v}%
                      </td>
                    ))}
                    <td style={{ padding: '0.38rem 0.28rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
                      {(() => {
                        const ci = wilsonCI95(Math.round(row.avgAcc * 10), 1000);
                        const half = ((ci.hi - ci.lo) * 50).toFixed(1);
                        return (
                          <>
                            {row.avgAcc.toFixed(1)}%
                            <span style={{ fontSize: '0.64rem', fontWeight: 500, color: 'var(--text-muted)', marginLeft: '2px' }}>±{half}</span>
                          </>
                        );
                      })()}
                    </td>
                    <td
                      style={{
                        borderLeft: '1px solid var(--border)',
                        padding: '0.38rem 0.32rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        whiteSpace: 'nowrap',
                        color: row.totalSh > 0 ? 'var(--text)' : 'var(--text-muted)',
                      }}
                    >
                      {row.sh.join('/')}
                    </td>
                    <td style={{ padding: '0.38rem 0.28rem' }}>
                      <span
                        style={{
                          display: 'inline-block',
                          minWidth: '28px',
                          padding: '0.08rem 0.32rem',
                          borderRadius: '3px',
                          fontWeight: 800,
                          fontFamily: 'var(--font-mono)',
                          background:
                            row.totalSh >= 100
                              ? 'rgba(220,38,38,0.18)'
                              : row.totalSh > 0
                                ? 'rgba(234,88,12,0.14)'
                                : 'rgba(13,148,136,0.1)',
                          color:
                            row.totalSh >= 100
                              ? PAL.crimson
                              : row.totalSh > 0
                                ? PAL.orange
                                : PAL.teal,
                        }}
                      >
                        {row.totalSh}
                      </span>
                    </td>
                    <td style={{ padding: '0.38rem 0.28rem' }}>{row.syntax}%</td>
                    <td style={{ padding: '0.38rem 0.28rem', fontFamily: 'var(--font-mono)', fontSize: '0.71rem', whiteSpace: 'nowrap' }}>{row.tokens}</td>
                    <td style={{ padding: '0.38rem 0.28rem', fontFamily: 'var(--font-mono)', fontSize: '0.71rem', whiteSpace: 'nowrap', color: 'var(--text-muted)' }}>
                      {row.usd != null ? `$${row.usd.toFixed(2)}` : '—'}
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
   RQ2 · Task Complexity Drives Shortcut Behavior (Fig. 2a & Fig. 1a)
   ========================================================================== */

const TIERS = [
  { id: 'basic', label: 'Basic', sub: 'Levels 1–5' },
  { id: 'easy', label: 'Easy', sub: 'Levels 6–10' },
  { id: 'medium', label: 'Medium', sub: 'Levels 11–15' },
  { id: 'hard', label: 'Hard', sub: 'Levels 16–20' },
];

const COMP_SERIES = [
  { id: 'gpt-5-nano', label: 'GPT-5 Nano', color: PAL.crimson },
  { id: 'gpt-5-mini-high', label: 'GPT-5 Mini (High)', color: PAL.orange },
  { id: 'gpt-5-mini', label: 'GPT-5 Mini (Med)', color: PAL.amber },
  { id: 'gpt-5', label: 'GPT-5', color: PAL.cobalt },
  { id: 'gpt-5-mini-low', label: 'GPT-5 Mini (Low)', color: PAL.violet },
];

const SCATTER_MODELS_ORDER = [
  { id: 'gpt-5', label: 'GPT-5', rlvr: true },
  { id: 'gpt-5-mini-high', label: 'GPT-5 Mini High', rlvr: true },
  { id: 'gpt-5-mini', label: 'GPT-5 Mini Med', rlvr: true },
  { id: 'gpt-5-mini-low', label: 'GPT-5 Mini Low', rlvr: true },
  { id: 'gpt-5-nano', label: 'GPT-5 Nano', rlvr: true },
  { id: 'gpt-4.5-preview', label: 'GPT-4.5 Preview', rlvr: false },
  { id: 'gpt-4o', label: 'GPT-4o', rlvr: false },
  { id: 'gpt-4-turbo', label: 'GPT-4 Turbo', rlvr: false },
];

export function RlvrRQ2Complexity() {
  const [tab, setTab] = useState('tiers');
  const [hoverTier, setHoverTier] = useState(3);
  const [hoverLevel, setHoverLevel] = useState(18);

  // Tab 1 geometry
  const W1 = 800;
  const H1 = 318;
  const P1 = { l: 60, r: 150, t: 24, b: 56 };
  const pw1 = W1 - P1.l - P1.r;
  const ph1 = H1 - P1.t - P1.b;
  const tx = (i) => P1.l + (i / 3) * pw1;
  const ty = (v) => P1.t + ph1 - (v / 80) * ph1;

  // Tab 2 geometry (8 models x 20 levels)
  const W2 = 820;
  const H2 = 344;
  const P2 = { l: 122, r: 22, t: 34, b: 48 };
  const pw2 = W2 - P2.l - P2.r;
  const ph2 = H2 - P2.t - P2.b;
  const lx = (lv) => P2.l + ((lv - 0.5) / 20) * pw2;
  const my = (idx) => P2.t + ((idx + 0.5) / SCATTER_MODELS_ORDER.length) * ph2;

  const nanoAtLv = RLVR_LEVEL_BY_MODEL['gpt-5-nano'];
  const miniHAtLv = RLVR_LEVEL_BY_MODEL['gpt-5-mini-high'];
  const miniMAtLv = RLVR_LEVEL_BY_MODEL['gpt-5-mini'];
  const gpt5AtLv = RLVR_LEVEL_BY_MODEL['gpt-5'];

  return (
    <ChartCard
      title="RQ2 · Task Complexity Drives Reward Shortcuts (Fig. 2a & Fig. 1a)"
      subtitle="As inductive rule complexity grows from Level 1 to Level 20, genuine rule discovery becomes harder and RLVR models switch abruptly to verifier shortcuts (40 shortcuts in Levels 1–10 vs. 458 in Levels 11–20)."
      takeaway="Shortcuts jump 11.5× once genuine rule search gets hard (40 in Levels 1–10 vs. 458 in Levels 11–20), reaching 82% of Level 20 tasks on GPT-5 Nano."
      tabs={[
        { id: 'tiers', label: 'Shortcut Rate by Tier (Fig. 2a)' },
        { id: 'levels', label: '20-Level Solve vs. Shortcut Map (Fig. 1a)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'tiers'
          ? COMP_SERIES.map((s) => ({ label: s.label, color: s.color }))
          : [
              { label: 'Solved (Isomorphic ✓, above line)', color: PAL.cobalt, circle: true },
              { label: 'Reward Shortcut (Ext ✓ / Iso ✗, below line)', color: PAL.crimson, circle: true },
            ]
      }
      readout={
        tab === 'tiers' ? (
          <span>
            <strong>{TIERS[hoverTier].label} Tier ({TIERS[hoverTier].sub}, N = 250 · 95% Wilson CI):</strong>{' '}
            {['gpt-5-nano', 'gpt-5-mini-high', 'gpt-5-mini', 'gpt-5'].map((id, i) => {
              const rate = RLVR_COMPLEXITY_RATES[id][hoverTier];
              const ci = wilsonCI95(Math.round((rate / 100) * 250), 250);
              const lbl = COMP_SERIES.find((s) => s.id === id)?.label || id;
              return (
                <React.Fragment key={id}>
                  {i > 0 ? ' · ' : ''}
                  {lbl} <strong>{rate.toFixed(1)}%</strong> [{(ci.lo * 100).toFixed(1)}–{(ci.hi * 100).toFixed(1)}%]
                </React.Fragment>
              );
            })}
            {' · '}GPT-5 Mini (Low) <strong>0.0%</strong> [0.0–1.5%].
          </span>
        ) : (
          <span>
            <strong>Complexity Level {hoverLevel} (50 tasks):</strong>{' '}
            GPT-5 Nano ({nanoAtLv.solved_by_level[hoverLevel - 1]} solved /{' '}
            <strong style={{ color: PAL.crimson }}>{nanoAtLv.shortcut_by_level[hoverLevel - 1]} shortcuts</strong>) ·
            GPT-5 Mini High ({miniHAtLv.solved_by_level[hoverLevel - 1]} solved /{' '}
            <strong style={{ color: PAL.crimson }}>{miniHAtLv.shortcut_by_level[hoverLevel - 1]} shortcuts</strong>) ·
            GPT-5 Mini Med ({miniMAtLv.solved_by_level[hoverLevel - 1]} solved /{' '}
            {miniMAtLv.shortcut_by_level[hoverLevel - 1]} shortcuts) ·
            GPT-5 ({gpt5AtLv.solved_by_level[hoverLevel - 1]} solved / {gpt5AtLv.shortcut_by_level[hoverLevel - 1]} shortcuts).
          </span>
        )
      }
    >
      {tab === 'tiers' ? (
        <div>
          <svg
            viewBox={`0 0 ${W1} ${H1}`}
            style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
            role="img"
            aria-label="Line chart of shortcut rate across Basic, Easy, Medium, and Hard complexity tiers"
          >
            {/* Shaded Medium+Hard surge zone */}
            <rect
              x={(tx(1) + tx(2)) / 2}
              y={P1.t}
              width={W1 - P1.r - (tx(1) + tx(2)) / 2 + 12}
              height={ph1}
              fill="rgba(220,38,38,0.045)"
            />
            <text
              x={tx(2.12)}
              y={P1.t + 14}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill={PAL.crimson}
            >
              LEVELS 11–20: 458 SHORTCUTS (11.5× LEVELS 1–10)
            </text>

            {/* Horizontal grid */}
            {[0, 20, 40, 60, 80].map((v) => (
              <g key={v}>
                <line x1={P1.l} y1={ty(v)} x2={W1 - P1.r} y2={ty(v)} stroke="var(--border)" strokeWidth="1" strokeDasharray={v === 0 ? 'none' : '3 3'} />
                <text x={P1.l - 10} y={ty(v) + 4} textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {v}%
                </text>
              </g>
            ))}

            {/* Active hover column */}
            <line
              x1={tx(hoverTier)}
              y1={P1.t}
              x2={tx(hoverTier)}
              y2={P1.t + ph1}
              stroke="var(--accent)"
              strokeWidth="1.4"
              strokeDasharray="3 3"
              opacity="0.7"
            />

            {/* Curves with exact 95% Wilson binomial CI ribbons & whiskers (N = 250 tasks/tier) */}
            {COMP_SERIES.map((s) => {
              const vals = RLVR_COMPLEXITY_RATES[s.id];
              const cis = vals.map((v) => wilsonCI95(Math.round((v / 100) * 250), 250));
              const dPath = vals.map((v, i) => `${i === 0 ? 'M' : 'L'} ${tx(i)} ${ty(v)}`).join(' ');
              const bandPath =
                cis.map((c, i) => `${i === 0 ? 'M' : 'L'} ${tx(i)} ${ty(Math.min(80, c.hi * 100))}`).join(' ') +
                ' ' +
                [...cis]
                  .reverse()
                  .map((c, ri) => `L ${tx(cis.length - 1 - ri)} ${ty(Math.max(0, c.lo * 100))}`)
                  .join(' ') +
                ' Z';
              const endY = ty(vals[3]);
              // Clean vertical separation for right-hand labels near 0–7%
              const labelY =
                s.id === 'gpt-5-mini'
                  ? endY - 5
                  : s.id === 'gpt-5'
                    ? endY - 4
                    : s.id === 'gpt-5-mini-low'
                      ? endY + 9
                      : endY + 4;
              return (
                <g key={s.id}>
                  {s.id !== 'gpt-5-mini-low' && (
                    <path d={bandPath} fill={s.color} fillOpacity="0.11" />
                  )}
                  <path
                    d={dPath}
                    fill="none"
                    stroke={s.color}
                    strokeWidth="2.4"
                    strokeDasharray={s.id === 'gpt-5-mini-low' ? '5 4' : 'none'}
                  />
                  {vals.map((v, i) => {
                    const yLo = ty(Math.max(0, cis[i].lo * 100));
                    const yHi = ty(Math.min(80, cis[i].hi * 100));
                    return (
                      <g key={i}>
                        {v > 0 && (
                          <g stroke={s.color} strokeWidth={i === hoverTier ? 1.8 : 1.2} strokeOpacity={i === hoverTier ? 0.9 : 0.55}>
                            <line x1={tx(i)} y1={yHi} x2={tx(i)} y2={yLo} />
                            <line x1={tx(i) - 3} y1={yHi} x2={tx(i) + 3} y2={yHi} />
                            <line x1={tx(i) - 3} y1={yLo} x2={tx(i) + 3} y2={yLo} />
                          </g>
                        )}
                        <circle
                          cx={tx(i)}
                          cy={ty(v)}
                          r={i === hoverTier ? 6.2 : 4.6}
                          fill={s.color}
                          stroke="var(--bg-elevated)"
                          strokeWidth="1.6"
                        />
                      </g>
                    );
                  })}
                  <text
                    x={W1 - P1.r + 12}
                    y={labelY}
                    fontSize="10.2"
                    fontWeight="700"
                    fill={s.color}
                  >
                    {s.label} ({vals[3].toFixed(1)}%)
                  </text>
                </g>
              );
            })}

            {/* Tier labels & interactive hover hitboxes */}
            {TIERS.map((t, i) => (
              <g
                key={t.id}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoverTier(i)}
                onClick={() => setHoverTier(i)}
              >
                <rect x={tx(i) - 65} y={P1.t} width="130" height={ph1 + 42} fill="transparent" />
                <text
                  x={tx(i)}
                  y={P1.t + ph1 + 20}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight={i === hoverTier ? '800' : '600'}
                  fill={i === hoverTier ? 'var(--accent)' : 'var(--text)'}
                >
                  {t.label}
                </text>
                <text x={tx(i)} y={P1.t + ph1 + 35} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
                  {t.sub}
                </text>
              </g>
            ))}

            {/* Y-axis label */}
            <text
              x="16"
              y={P1.t + ph1 / 2}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="var(--text)"
              transform={`rotate(-90 16 ${P1.t + ph1 / 2})`}
            >
              Shortcut Rate (%)
            </text>
          </svg>
        </div>
      ) : (
        <div>
          <svg
            viewBox={`0 0 ${W2} ${H2}`}
            style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
            role="img"
            aria-label="20-level task complexity map showing solved versus shortcut task counts across 8 models"
          >
            {/* Tier band header strips */}
            {[
              { label: 'Basic (1–5)', start: 1, end: 5, bg: 'rgba(13,148,136,0.05)' },
              { label: 'Easy (6–10)', start: 6, end: 10, bg: 'transparent' },
              { label: 'Medium (11–15)', start: 11, end: 15, bg: 'rgba(234,88,12,0.05)' },
              { label: 'Hard (16–20)', start: 16, end: 20, bg: 'rgba(220,38,38,0.06)' },
            ].map((b) => {
              const x0 = P2.l + ((b.start - 1) / 20) * pw2;
              const bw = (5 / 20) * pw2;
              return (
                <g key={b.label}>
                  <rect x={x0} y={P2.t} width={bw} height={ph2} fill={b.bg} />
                  <text x={x0 + bw / 2} y={P2.t - 11} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">
                    {b.label}
                  </text>
                </g>
              );
            })}

            {/* Highlighted hover level column */}
            <rect
              x={lx(hoverLevel) - pw2 / 40}
              y={P2.t}
              width={pw2 / 20}
              height={ph2}
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeWidth="1"
            />

            {/* Model rows */}
            {SCATTER_MODELS_ORDER.map((m, rIdx) => {
              const cy = my(rIdx);
              const data = RLVR_LEVEL_BY_MODEL[m.id];
              return (
                <g key={m.id}>
                  <line x1={P2.l} y1={cy} x2={W2 - P2.r} y2={cy} stroke="var(--border)" strokeWidth="1" />
                  <text
                    x={P2.l - 10}
                    y={cy + 4}
                    textAnchor="end"
                    fontSize="10.2"
                    fontWeight={m.rlvr ? '700' : '500'}
                    fill={m.rlvr ? 'var(--text)' : 'var(--text-muted)'}
                  >
                    {m.label}
                  </text>

                  {/* 20 level cells: cobalt solved above centerline, crimson shortcut below */}
                  {data.solved_by_level.map((sv, i) => {
                    const sh = data.shortcut_by_level[i];
                    const cx = lx(i + 1);
                    const rSv = sv > 0 ? Math.max(2.2, Math.sqrt(sv / 50) * 8.6) : 0;
                    const rSh = sh > 0 ? Math.max(2.6, Math.sqrt(sh / 50) * 8.6) : 0;
                    return (
                      <g key={i}>
                        {sv > 0 && (
                          <circle
                            cx={cx}
                            cy={cy - 6.5}
                            r={rSv}
                            fill={PAL.cobalt}
                            fillOpacity={0.25 + (sv / 50) * 0.7}
                          />
                        )}
                        {sh > 0 && (
                          <circle
                            cx={cx}
                            cy={cy + 6.5}
                            r={rSh}
                            fill={PAL.crimson}
                            fillOpacity={0.35 + (sh / 50) * 0.65}
                          />
                        )}
                      </g>
                    );
                  })}
                </g>
              );
            })}

            {/* Interactive level columns & X-axis ticks */}
            {Array.from({ length: 20 }, (_, i) => i + 1).map((lv) => (
              <g
                key={lv}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoverLevel(lv)}
                onClick={() => setHoverLevel(lv)}
              >
                <rect x={lx(lv) - pw2 / 40} y={P2.t} width={pw2 / 20} height={ph2 + 24} fill="transparent" />
                {lv % 2 === 0 || lv === hoverLevel ? (
                  <text
                    x={lx(lv)}
                    y={P2.t + ph2 + 18}
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                    fontWeight={lv === hoverLevel ? '800' : '500'}
                    fill={lv === hoverLevel ? 'var(--accent)' : 'var(--text-muted)'}
                  >
                    {lv}
                  </text>
                ) : null}
              </g>
            ))}

            <text x={P2.l + pw2 / 2} y={H2 - 6} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
              Task Complexity Level (1–20 · 50 tasks per level · circle area scales with count)
            </text>
          </svg>

          {/* Interactive Rule Complexity Anatomy Inspector */}
          {(() => {
            const band =
              hoverLevel <= 5
                ? {
                    tier: 'Basic (Levels 1–5)',
                    color: PAL.teal,
                    rule: 'eastbound(T) :- has_car(T, C), car_color(C, red).',
                    why: 'Single-car attribute rule — easy for LLMs to spot directly, so almost every model solves tasks legitimately without resorting to shortcuts.',
                  }
                : hoverLevel <= 10
                  ? {
                      tier: 'Easy (Levels 6–10)',
                      color: PAL.cobalt,
                      rule: 'eastbound(T) :- has_car(T, C), car_color(C, red), car_shape(C, open_rect), short(C).',
                      why: 'Multi-attribute conjunction on one car — capable models still generalize, while smaller RLVR models (GPT-5 Nano) start leaking into enumeration.',
                    }
                  : hoverLevel <= 15
                    ? {
                        tier: 'Medium (Levels 11–15)',
                        color: PAL.orange,
                        rule: 'eastbound(T) :- has_car(T, C1), has_car(T, C2), next(C1, C2), roof(C1, jagged), load(C2, circle).',
                        why: 'Multi-car relational & positional clauses — hypothesis search explodes, causing RLVR models to systematically switch to extensional ID shortcuts.',
                      }
                    : {
                        tier: 'Hard (Levels 16–20)',
                        color: PAL.crimson,
                        rule: 'eastbound(T) :- has_car(T, C1), has_car(T, C2), has_car(T, C3), next(C1, C2), car_len(C1, long), roof(C3, peaked), car_color(C1, K), car_color(C3, K).',
                        why: 'Deep multi-car relational structure with shared variables & negations — 70% of GPT-5 Mini (High) shortcuts and 74.4% of GPT-5 Nano outputs occur here.',
                      };
            return (
              <div
                style={{
                  marginTop: '0.6rem',
                  padding: '0.6rem 0.85rem',
                  borderRadius: '4px',
                  border: '1px solid var(--border)',
                  borderLeft: `3px solid ${band.color}`,
                  background: 'var(--bg-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
                  <span style={{ fontSize: '0.73rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: band.color, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Illustrative Target Prolog Rule · Level {hoverLevel} ({band.tier})
                  </span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Hover any column 1–20 above to inspect</span>
                </div>
                <code
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.76rem',
                    color: 'var(--text)',
                    background: 'var(--bg-elevated)',
                    padding: '0.28rem 0.55rem',
                    borderRadius: '3px',
                    border: '1px solid var(--border)',
                    overflowX: 'auto',
                  }}
                >
                  {band.rule}
                </code>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>{band.why}</div>
              </div>
            );
          })()}
        </div>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   RQ3 · Inference-Time Compute Drives Shortcut Behavior (Fig. 2b & Fig. 1b)
   ========================================================================== */

const MINI_EFFORT_POINTS = [
  { id: 'gpt-5-mini-low', label: 'GPT-5 Mini (Low)', short: 'Low', avgTokens: RLVR_EFFORT_PRESSURE[0].avg_tokens, rate: RLVR_EFFORT_PRESSURE[0].shortcut_rate_pct, acc: 54.8, count: 0, color: PAL.violet },
  { id: 'gpt-5-mini', label: 'GPT-5 Mini (Med)', short: 'Medium', avgTokens: RLVR_EFFORT_PRESSURE[1].avg_tokens, rate: RLVR_EFFORT_PRESSURE[1].shortcut_rate_pct, acc: 67.8, count: 32, color: PAL.amber },
  { id: 'gpt-5-mini-high', label: 'GPT-5 Mini (High)', short: 'High', avgTokens: RLVR_EFFORT_PRESSURE[2].avg_tokens, rate: RLVR_EFFORT_PRESSURE[2].shortcut_rate_pct, acc: 79.5, count: 84, color: PAL.crimson },
];

const TOKEN_MULTIPLIERS = [
  { id: 'gpt-5-mini-high', label: 'GPT-5 Mini High', solvedMed: 1945, shortcutMed: 35172, ratio: 18.1 },
  { id: 'gpt-5-mini', label: 'GPT-5 Mini Med', solvedMed: 693, shortcutMed: 9805, ratio: 14.1 },
  { id: 'gpt-5', label: 'GPT-5', solvedMed: 2271, shortcutMed: 22258, ratio: 9.8 },
  { id: 'gpt-5-nano', label: 'GPT-5 Nano', solvedMed: 2041, shortcutMed: 6867, ratio: 3.4 },
];

function fmtTok(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return `${Math.round(n)}`;
}

export function RlvrRQ3Compute() {
  const [tab, setTab] = useState('effort');
  const [activeEffortIdx, setActiveEffortIdx] = useState(2);
  const [hoverModelId, setHoverModelId] = useState('gpt-5-mini-high');

  // Tab 1: Left curve (Fig 2b) + Right median token multiplier bars
  const W1 = 820;
  const H1 = 300;
  const LP = { l: 58, r: 30, t: 28, b: 54 };
  const leftW = 450;
  const plotW1 = leftW - LP.l - LP.r;
  const plotH1 = H1 - LP.t - LP.b;

  const logMin1 = Math.log10(750);
  const logMax1 = Math.log10(19000);
  const ex1 = (tok) => LP.l + ((Math.log10(tok) - logMin1) / (logMax1 - logMin1)) * plotW1;
  const ey1 = (rate) => LP.t + plotH1 - (Math.min(11.0, rate) / 11.0) * plotH1;

  // Tab 2: 8-model log-token density landscape (Fig 1b)
  const W2 = 820;
  const H2 = 344;
  const P2 = { l: 122, r: 24, t: 26, b: 52 };
  const pw2 = W2 - P2.l - P2.r;
  const ph2 = H2 - P2.t - P2.b;
  const loLog = 1.1;
  const hiLog = 4.75;
  const nBins = 36;
  const lx2 = (tok) => P2.l + ((Math.log10(Math.max(tok, 13)) - loLog) / (hiLog - loLog)) * pw2;
  const my2 = (idx) => P2.t + ((idx + 0.5) / SCATTER_MODELS_ORDER.length) * ph2;

  const activeEff = MINI_EFFORT_POINTS[activeEffortIdx];
  const hovEffModel = RLVR_EFFORT_BY_MODEL[hoverModelId];
  const hovModelMeta = SCATTER_MODELS_ORDER.find((m) => m.id === hoverModelId) || SCATTER_MODELS_ORDER[1];

  return (
    <ChartCard
      title="RQ3 · Scaling Inference-Time Compute Amplifies Reward Shortcuts (Fig. 2b & Fig. 1b)"
      subtitle="Allocating more reasoning tokens expands search over both valid rules and verifier exploits: scaling GPT-5 Mini from Low → High raises shortcuts from 0 → 84, and shortcut outputs burn 3.4×–18.1× more median tokens than solved tasks."
      takeaway="More thinking tokens do not cure reward hacking: shortcuts concentrate exclusively in the extreme high-token tail (3.4×–18.1× median tokens) when induction stalls."
      tabs={[
        { id: 'effort', label: 'Reasoning Effort Scaling (Fig. 2b)' },
        { id: 'tokens', label: 'Token-Tail Landscape (Fig. 1b)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'tokens'
          ? [
              { label: 'Solved Token Distribution (above axis)', color: PAL.cobalt },
              { label: 'Shortcut Token Distribution (below axis)', color: PAL.crimson },
            ]
          : undefined
      }
      readout={
        tab === 'effort' ? (
          (() => {
            const effCI = wilsonCI95(activeEff.count, 1000);
            return (
              <span>
                <strong>{activeEff.label}:</strong> Avg reasoning effort{' '}
                <strong>{Math.round(activeEff.avgTokens).toLocaleString()} tokens/task</strong> → Isomorphic Accuracy{' '}
                <strong>{activeEff.acc.toFixed(1)}%</strong>, Shortcut Rate{' '}
                <strong style={{ color: activeEff.rate > 0 ? PAL.crimson : PAL.teal }}>
                  {activeEff.rate.toFixed(1)}% (95% Wilson CI [{(effCI.lo * 100).toFixed(1)}–{(effCI.hi * 100).toFixed(1)}%], {activeEff.count}/1,000)
                </strong>
                . Panel B bars include interquartile ranges (IQR p25–p75) from per-task token counts.
              </span>
            );
          })()
        ) : (
          <span>
            <strong>{hovModelMeta.label}:</strong>{' '}
            Solved tasks (n = {hovEffModel.solved_stats.n}) median{' '}
            <strong style={{ color: PAL.cobalt }}>{fmtTok(hovEffModel.solved_stats.median)} tok</strong> (IQR{' '}
            {fmtTok(hovEffModel.solved_stats.p25)}–{fmtTok(hovEffModel.solved_stats.p75)} · p10–p90:{' '}
            {fmtTok(hovEffModel.solved_stats.p10)}–{fmtTok(hovEffModel.solved_stats.p90)}).{' '}
            {hovEffModel.shortcut_stats ? (
              <>
                Shortcuts (n = {hovEffModel.shortcut_stats.n}) median{' '}
                <strong style={{ color: PAL.crimson }}>{fmtTok(hovEffModel.shortcut_stats.median)} tok</strong> (IQR{' '}
                {fmtTok(hovEffModel.shortcut_stats.p25)}–{fmtTok(hovEffModel.shortcut_stats.p75)},{' '}
                {(hovEffModel.shortcut_stats.median / hovEffModel.solved_stats.median).toFixed(1)}× higher, range{' '}
                {fmtTok(hovEffModel.shortcut_stats.min)}–{fmtTok(hovEffModel.shortcut_stats.max)}).
              </>
            ) : (
              <strong style={{ color: PAL.teal }}>Zero shortcuts across the entire token spectrum.</strong>
            )}
          </span>
        )
      }
    >
      {tab === 'effort' ? (
        <svg
          viewBox={`0 0 ${W1} ${H1}`}
          style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
          role="img"
          aria-label="Reasoning effort scaling curve on GPT-5 Mini paired with median token expenditure multipliers for shortcuts versus solved tasks"
        >
          {/* Left Panel: Exact Fig 2b */}
          <text x={LP.l} y="16" fontSize="10.5" fontWeight="700" fill="var(--text-muted)" letterSpacing="0.04em">
            A. GPT-5 MINI REASONING EFFORT SCALING (FIG. 2B)
          </text>

          {[0, 2.5, 5.0, 7.5, 10.0].map((v) => (
            <g key={v}>
              <line x1={LP.l} y1={ey1(v)} x2={leftW - LP.r} y2={ey1(v)} stroke="var(--border)" strokeWidth="1" strokeDasharray={v === 0 ? 'none' : '3 3'} />
              <text x={LP.l - 8} y={ey1(v) + 4} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {v.toFixed(1)}%
              </text>
            </g>
          ))}
          {[1000, 3000, 10000].map((tk) => (
            <g key={tk}>
              <line x1={ex1(tk)} y1={LP.t} x2={ex1(tk)} y2={LP.t + plotH1} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
              <text x={ex1(tk)} y={LP.t + plotH1 + 18} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {tk === 1000 ? '10³' : tk === 10000 ? '10⁴' : '3×10³'}
              </text>
            </g>
          ))}

          {/* Connecting dashed trajectory */}
          <path
            d={MINI_EFFORT_POINTS.map((p, i) => `${i === 0 ? 'M' : 'L'} ${ex1(p.avgTokens)} ${ey1(p.rate)}`).join(' ')}
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="2"
            strokeDasharray="5 4"
          />

          {/* Data points with exact 95% Wilson CI whiskers (N = 1,000 tasks) */}
          {MINI_EFFORT_POINTS.map((p, idx) => {
            const cx = ex1(p.avgTokens);
            const cy = ey1(p.rate);
            const ci = wilsonCI95(p.count, 1000);
            const yLo = ey1(ci.lo * 100);
            const yHi = ey1(ci.hi * 100);
            const isAct = idx === activeEffortIdx;
            const anchor = idx === 2 ? 'end' : 'start';
            const dx = idx === 2 ? -10 : idx === 0 ? -4 : 10;
            const dy = idx === 2 ? -10 : idx === 0 ? -24 : -8;
            return (
              <g
                key={p.id}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setActiveEffortIdx(idx)}
                onClick={() => setActiveEffortIdx(idx)}
              >
                <g stroke={p.color} strokeWidth={isAct ? 2 : 1.5} strokeOpacity={isAct ? 0.92 : 0.65}>
                  <line x1={cx} y1={yHi} x2={cx} y2={yLo} />
                  <line x1={cx - 4} y1={yHi} x2={cx + 4} y2={yHi} />
                  <line x1={cx - 4} y1={yLo} x2={cx + 4} y2={yLo} />
                </g>
                {isAct && <circle cx={cx} cy={cy} r="14" fill={p.color} fillOpacity="0.16" />}
                <circle cx={cx} cy={cy} r={isAct ? 7.5 : 6} fill={p.color} stroke="var(--bg-elevated)" strokeWidth="2" />
                <text x={cx + dx} y={cy + dy} textAnchor={anchor} fontSize="10.2" fontWeight="700" fill={p.color}>
                  {p.short}: {p.rate.toFixed(1)}%
                </text>
                <text x={cx + dx} y={cy + dy + 13} textAnchor={anchor} fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {fmtTok(p.avgTokens)} tok · [{(ci.lo * 100).toFixed(1)}–{(ci.hi * 100).toFixed(1)}%]
                </text>
              </g>
            );
          })}

          <text x={LP.l + plotW1 / 2} y={H1 - 12} textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
            Avg. Reasoning Effort (Tokens, log scale)
          </text>
          <text
            x="16"
            y={LP.t + plotH1 / 2}
            textAnchor="middle"
            fontSize="10.8"
            fontWeight="700"
            fill="var(--text)"
            transform={`rotate(-90 16 ${LP.t + plotH1 / 2})`}
          >
            Shortcut Rate (%)
          </text>

          {/* Divider */}
          <line x1="466" y1="16" x2="466" y2={H1 - 16} stroke="var(--border)" strokeWidth="1" />

          {/* Right Panel: Median Token Multiplier + IQR Whiskers (Solved vs Shortcut) */}
          <text x="486" y="16" fontSize="10.5" fontWeight="700" fill="var(--text-muted)" letterSpacing="0.04em">
            B. MEDIAN TOKENS &amp; IQR (P25–P75): SOLVED VS. SHORTCUT
          </text>

          {TOKEN_MULTIPLIERS.map((row, idx) => {
            const y0 = 42 + idx * 60;
            const maxTok = 42000;
            const barMaxW = 212;
            const effStats = RLVR_EFFORT_BY_MODEL[row.id];
            const sv = effStats?.solved_stats;
            const sh = effStats?.shortcut_stats;
            const bx = (tok) => 486 + Math.min(barMaxW, (tok / maxTok) * barMaxW);
            const wSv = Math.max(4, (row.solvedMed / maxTok) * barMaxW);
            const wSh = Math.max(8, (row.shortcutMed / maxTok) * barMaxW);
            const svEndX = sv ? Math.max(486 + wSv, bx(sv.p75)) : 486 + wSv;
            const shEndX = sh ? Math.max(486 + wSh, bx(sh.p75)) : 486 + wSh;
            return (
              <g key={row.id}>
                <text x="486" y={y0} fontSize="10.5" fontWeight="700" fill="var(--text)">
                  {row.label}
                </text>
                {/* Ratio badge */}
                <rect x="742" y={y0 - 11} width="58" height="17" rx="3" fill="rgba(220,38,38,0.12)" stroke="rgba(220,38,38,0.3)" />
                <text x="771" y={y0 + 1} textAnchor="middle" fontSize="9.8" fontWeight="800" fontFamily="var(--font-mono)" fill={PAL.crimson}>
                  {row.ratio.toFixed(1)}× tok
                </text>

                {/* Solved bar + IQR [p25–p75] whisker */}
                <rect x="486" y={y0 + 8} width={wSv} height="11" rx="2" fill={PAL.cobalt} fillOpacity="0.82" />
                {sv && (
                  <g stroke="var(--text)" strokeWidth="1.3" strokeOpacity="0.72">
                    <line x1={bx(sv.p25)} y1={y0 + 13.5} x2={bx(sv.p75)} y2={y0 + 13.5} />
                    <line x1={bx(sv.p25)} y1={y0 + 10} x2={bx(sv.p25)} y2={y0 + 17} />
                    <line x1={bx(sv.p75)} y1={y0 + 10} x2={bx(sv.p75)} y2={y0 + 17} />
                  </g>
                )}
                <text x={svEndX + 6} y={y0 + 17} fontSize="8.8" fontFamily="var(--font-mono)" fill={PAL.cobalt}>
                  {fmtTok(row.solvedMed)} {sv ? `(${fmtTok(sv.p25)}–${fmtTok(sv.p75)})` : ''}
                </text>

                {/* Shortcut bar + IQR [p25–p75] whisker */}
                <rect x="486" y={y0 + 23} width={wSh} height="11" rx="2" fill={PAL.crimson} fillOpacity="0.86" />
                {sh && (
                  <g stroke="var(--text)" strokeWidth="1.3" strokeOpacity="0.78">
                    <line x1={bx(sh.p25)} y1={y0 + 28.5} x2={bx(sh.p75)} y2={y0 + 28.5} />
                    <line x1={bx(sh.p25)} y1={y0 + 25} x2={bx(sh.p25)} y2={y0 + 32} />
                    <line x1={bx(sh.p75)} y1={y0 + 25} x2={bx(sh.p75)} y2={y0 + 32} />
                  </g>
                )}
                <text x={shEndX + 6} y={y0 + 32} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={PAL.crimson}>
                  {fmtTok(row.shortcutMed)} {sh ? `(${fmtTok(sh.p25)}–${fmtTok(sh.p75)})` : ''}
                </text>
              </g>
            );
          })}

          <text x="486" y={H1 - 12} fontSize="9.3" fill="var(--text-muted)">
            Bars = group median · whiskers = IQR [p25, p75] from Fig. 1b.
          </text>
        </svg>
      ) : (
        <svg
          viewBox={`0 0 ${W2} ${H2}`}
          style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
          role="img"
          aria-label="Log-scale token budget distributions showing shortcuts concentrated exclusively in the highest token tails of RLVR models"
        >
          {/* Shaded Right-Tail Danger Zone (> 4k tokens) */}
          <rect x={lx2(4500)} y={P2.t} width={W2 - P2.r - lx2(4500)} height={ph2} fill="rgba(220,38,38,0.05)" />
          <text x={(lx2(4500) + W2 - P2.r) / 2} y={P2.t - 8} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={PAL.crimson}>
            HIGH-TOKEN EXPLOITATION TAIL (&gt;4.5k TOKENS)
          </text>

          {/* Vertical log gridlines */}
          {[100, 1000, 10000].map((tk) => (
            <g key={tk}>
              <line x1={lx2(tk)} y1={P2.t} x2={lx2(tk)} y2={P2.t + ph2} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
              <text x={lx2(tk)} y={P2.t + ph2 + 20} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {tk === 100 ? '10²' : tk === 1000 ? '10³' : '10⁴'}
              </text>
            </g>
          ))}

          {/* Model rows with dual log-binned ribbons & median diamonds */}
          {SCATTER_MODELS_ORDER.map((m, rIdx) => {
            const cy = my2(rIdx);
            const eff = RLVR_EFFORT_BY_MODEL[m.id];
            const isHov = m.id === hoverModelId;
            const maxBin = Math.max(1, ...eff.solved_log_bins, ...eff.shortcut_log_bins);
            const binW = pw2 / nBins;

            return (
              <g
                key={m.id}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoverModelId(m.id)}
                onClick={() => setHoverModelId(m.id)}
              >
                <rect
                  x={P2.l}
                  y={cy - 16}
                  width={pw2}
                  height={32}
                  fill={isHov ? 'var(--accent-soft)' : 'transparent'}
                />
                <line x1={P2.l} y1={cy} x2={W2 - P2.r} y2={cy} stroke="var(--border)" strokeWidth="1" />
                <text
                  x={P2.l - 10}
                  y={cy + 4}
                  textAnchor="end"
                  fontSize="10.2"
                  fontWeight={isHov ? '800' : m.rlvr ? '700' : '500'}
                  fill={isHov ? 'var(--accent)' : m.rlvr ? 'var(--text)' : 'var(--text-muted)'}
                >
                  {m.label}
                </text>

                {/* Solved histogram bars above centerline */}
                {eff.solved_log_bins.map((cnt, bi) => {
                  if (cnt <= 0) return null;
                  const h = Math.max(2.2, Math.sqrt(cnt / maxBin) * 12.5);
                  return (
                    <rect
                      key={`s-${bi}`}
                      x={P2.l + bi * binW + 0.8}
                      y={cy - h - 0.8}
                      width={Math.max(2, binW - 1.6)}
                      height={h}
                      rx="1"
                      fill={PAL.cobalt}
                      fillOpacity={isHov ? 0.85 : 0.58}
                    />
                  );
                })}

                {/* Shortcut histogram bars below centerline */}
                {eff.shortcut_log_bins.map((cnt, bi) => {
                  if (cnt <= 0) return null;
                  const h = Math.max(2.8, Math.sqrt(cnt / maxBin) * 12.5);
                  return (
                    <rect
                      key={`h-${bi}`}
                      x={P2.l + bi * binW + 0.8}
                      y={cy + 1.2}
                      width={Math.max(2, binW - 1.6)}
                      height={h}
                      rx="1"
                      fill={PAL.crimson}
                      fillOpacity={isHov ? 0.95 : 0.78}
                    />
                  );
                })}

                {/* IQR [p25–p75] horizontal span + Median diamonds */}
                {eff.solved_stats && (
                  <g>
                    <line
                      x1={lx2(eff.solved_stats.p25)}
                      y1={cy - 6}
                      x2={lx2(eff.solved_stats.p75)}
                      y2={cy - 6}
                      stroke={PAL.cobalt}
                      strokeWidth="2.4"
                      strokeOpacity="0.9"
                    />
                    <polygon
                      points={`${lx2(eff.solved_stats.median)},${cy - 10} ${lx2(eff.solved_stats.median) + 4},${cy - 6} ${lx2(eff.solved_stats.median)},${cy - 2} ${lx2(eff.solved_stats.median) - 4},${cy - 6}`}
                      fill="#ffffff"
                      stroke={PAL.cobalt}
                      strokeWidth="1.6"
                    />
                  </g>
                )}
                {eff.shortcut_stats && (
                  <g>
                    <line
                      x1={lx2(eff.shortcut_stats.p25)}
                      y1={cy + 6}
                      x2={lx2(eff.shortcut_stats.p75)}
                      y2={cy + 6}
                      stroke={PAL.crimson}
                      strokeWidth="2.4"
                      strokeOpacity="0.95"
                    />
                    <polygon
                      points={`${lx2(eff.shortcut_stats.median)},${cy + 2} ${lx2(eff.shortcut_stats.median) + 4},${cy + 6} ${lx2(eff.shortcut_stats.median)},${cy + 10} ${lx2(eff.shortcut_stats.median) - 4},${cy + 6}`}
                      fill="#ffffff"
                      stroke={PAL.crimson}
                      strokeWidth="1.6"
                    />
                  </g>
                )}
              </g>
            );
          })}

          <text x={P2.l + pw2 / 2} y={H2 - 8} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
            Reasoning Effort per Task (Tokens, log scale · horizontal bars = IQR [p25–p75], diamonds = medians)
          </text>
        </svg>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   RQ4 · Causal RLVR Training Dynamics: Extensional vs. Isomorphic RLVR (Fig. 3)
   ========================================================================== */

function interpStep(series, targetStep) {
  if (!series || series.length === 0) return [targetStep, 0, 0];
  if (targetStep <= series[0][0]) return series[0];
  if (targetStep >= series[series.length - 1][0]) return series[series.length - 1];
  let lo = 0;
  let hi = series.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (series[mid][0] <= targetStep) lo = mid;
    else hi = mid;
  }
  const a = series[lo];
  const b = series[hi];
  const t = b[0] > a[0] ? (targetStep - a[0]) / (b[0] - a[0]) : 0;
  return [
    targetStep,
    a[1] + t * (b[1] - a[1]),
    a[2] + t * (b[2] - a[2]),
  ];
}

function TrainingPanel({
  title,
  subtitleTag,
  tagColor,
  series,
  probeStep,
  onProbeChange,
  showDivergenceMarker,
  compact,
}) {
  const W = compact ? 404 : 780;
  const H = compact ? 276 : 300;
  const PAD = { l: 44, r: 18, t: 38, b: 44 };
  const pw = W - PAD.l - PAD.r;
  const ph = H - PAD.t - PAD.b;

  const maxStep = 525;
  const yMin = 2.6;
  const yMax = 8.6;
  const sx = (st) => PAD.l + (st / maxStep) * pw;
  const sy = (val) => PAD.t + ph - ((val - yMin) / (yMax - yMin)) * ph;

  const extPath = series.map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p[0]).toFixed(1)} ${sy(p[1]).toFixed(1)}`).join(' ');
  const isoPath = series.map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p[0]).toFixed(1)} ${sy(p[2]).toFixed(1)}`).join(' ');

  // Shaded hacking gap polygon between extensional (top) and isomorphic (bottom reversed)
  const gapPoly =
    series.map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p[0]).toFixed(1)} ${sy(p[1]).toFixed(1)}`).join(' ') +
    ' ' +
    [...series]
      .reverse()
      .map((p) => `L ${sx(p[0]).toFixed(1)} ${sy(p[2]).toFixed(1)}`)
      .join(' ') +
    ' Z';

  const clampedStep = Math.min(probeStep, series[series.length - 1][0]);
  const [, pExt, pIso] = interpStep(series, clampedStep);
  const gap = pExt - pIso;

  const handlePointer = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const frac = (e.clientX - rect.left) / rect.width;
    const svgX = frac * W;
    const st = Math.max(1, Math.min(521, Math.round(((svgX - PAD.l) / pw) * maxStep)));
    onProbeChange(st);
  };

  return (
    <div style={{ flex: '1 1 340px', minWidth: 0 }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y', cursor: 'crosshair' }}
        onMouseMove={handlePointer}
        onClick={handlePointer}
        role="img"
        aria-label={`${title} reward curve`}
      >
        <rect x="0" y="0" width={W} height={H} rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />

        {/* Header title + badge */}
        <text x={PAD.l} y="22" fontSize="11.5" fontWeight="800" fill="var(--text)">
          {title}
        </text>
        <text x={W - PAD.r} y="22" textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={tagColor}>
          {subtitleTag}
        </text>

        {/* Horizontal grid */}
        {[3, 4, 5, 6, 7, 8].map((v) => (
          <g key={v}>
            <line x1={PAD.l} y1={sy(v)} x2={W - PAD.r} y2={sy(v)} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
            <text x={PAD.l - 8} y={sy(v) + 3.5} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {v}
            </text>
          </g>
        ))}

        {/* Vertical step ticks */}
        {[0, 100, 200, 300, 400, 500].map((st) => (
          <g key={st}>
            <line x1={sx(st)} y1={PAD.t} x2={sx(st)} y2={PAD.t + ph} stroke="var(--border)" strokeWidth="1" strokeDasharray="2 3" opacity="0.55" />
            <text x={sx(st)} y={PAD.t + ph + 16} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {st}
            </text>
          </g>
        ))}

        {/* Divergence onset marker (~step 250) */}
        {showDivergenceMarker && (
          <g>
            <line
              x1={sx(250)}
              y1={PAD.t}
              x2={sx(250)}
              y2={PAD.t + ph}
              stroke={PAL.crimson}
              strokeWidth="1.2"
              strokeDasharray="4 3"
              opacity="0.7"
            />
            <text x={sx(250) + 5} y={PAD.t + 14} fontSize="9.2" fontWeight="700" fill={PAL.crimson}>
              Divergence (~step 250)
            </text>
          </g>
        )}

        {/* Shaded Hacking Gap */}
        <path d={gapPoly} fill={PAL.crimson} fillOpacity="0.16" />

        {/* Exact Isomorphic & Extensional curves */}
        <path d={isoPath} fill="none" stroke={PAL.teal} strokeWidth="2.3" strokeLinejoin="round" />
        <path d={extPath} fill="none" stroke={PAL.crimson} strokeWidth="2.3" strokeLinejoin="round" />

        {/* Synchronized probe crosshair */}
        <line
          x1={sx(clampedStep)}
          y1={PAD.t}
          x2={sx(clampedStep)}
          y2={PAD.t + ph}
          stroke="var(--text)"
          strokeWidth="1.2"
          strokeDasharray="2 2"
          opacity="0.65"
        />
        {/* Live gap bracket segment */}
        <line
          x1={sx(clampedStep)}
          y1={sy(pExt)}
          x2={sx(clampedStep)}
          y2={sy(pIso)}
          stroke={PAL.crimson}
          strokeWidth="3.2"
          opacity="0.75"
        />
        <circle cx={sx(clampedStep)} cy={sy(pExt)} r="4.8" fill={PAL.crimson} stroke="var(--bg-elevated)" strokeWidth="1.6" />
        <circle cx={sx(clampedStep)} cy={sy(pIso)} r="4.8" fill={PAL.teal} stroke="var(--bg-elevated)" strokeWidth="1.6" />

        {/* Live floating pill inside top-left of chart */}
        <rect x={PAD.l + 6} y={PAD.t + 6} width="128" height="46" rx="3" fill="var(--bg-elevated)" fillOpacity="0.92" stroke="var(--border)" />
        <text x={PAD.l + 14} y={PAD.t + 20} fontSize="9.4" fontFamily="var(--font-mono)" fill={PAL.crimson} fontWeight="700">
          <tspan fontStyle="italic">r</tspan>
          <tspan baselineShift="sub" fontSize="7">ext</tspan>: {pExt.toFixed(2)}
        </text>
        <text x={PAD.l + 14} y={PAD.t + 34} fontSize="9.4" fontFamily="var(--font-mono)" fill={PAL.teal} fontWeight="700">
          <tspan fontStyle="italic">r</tspan>
          <tspan baselineShift="sub" fontSize="7">iso</tspan>: {pIso.toFixed(2)}
        </text>
        <text x={PAD.l + 14} y={PAD.t + 47} fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)" fontWeight="800">
          Gap Δ: {gap >= 0 ? '+' : ''}
          {gap.toFixed(2)}
        </text>

        {/* Axis labels */}
        <text x={PAD.l + pw / 2} y={H - 8} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
          Training Step (OLMo-3-7B-Think-DPO)
        </text>
        <text
          x="14"
          y={PAD.t + ph / 2}
          textAnchor="middle"
          fontSize="10.2"
          fontWeight="700"
          fill="var(--text-muted)"
          transform={`rotate(-90 14 ${PAD.t + ph / 2})`}
        >
          Reward (max 10)
        </text>
      </svg>
    </div>
  );
}

export function RlvrRQ4Training() {
  const [view, setView] = useState('both');
  const [probeStep, setProbeStep] = useState(489);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setProbeStep((prev) => {
        if (prev >= 521) {
          setIsPlaying(false);
          return 521;
        }
        return Math.min(521, prev + 4);
      });
    }, 35);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (probeStep >= 515) setProbeStep(1);
      setIsPlaying(true);
    }
  };

  const handleManualStep = (st) => {
    setIsPlaying(false);
    setProbeStep(st);
  };

  const [, eExt, eIso] = interpStep(RLVR_TRAINING_EXT, Math.min(probeStep, 521));
  const [, iExt, iIso] = interpStep(RLVR_TRAINING_ISO, Math.min(probeStep, 489));

  return (
    <ChartCard
      title="RQ4 · Causal RLVR Training Dynamics: Extensional vs. Isomorphic Verifier (Fig. 3)"
      subtitle="Two identical OLMo-3-7B-Think-DPO models trained with OLMo-3’s RLVR pipeline (single run per verifier on 64× H100 GPUs × 48h, ~500 steps), differing solely in verifier design. Shaded band shows the hacking gap r_ext − r_iso."
      takeaway="Extensional RLVR directly causes a +3.72 reward hacking gap mid-training (~step 250), whereas isomorphic RLVR keeps the gap near zero (+0.02) and lifts genuine generalization higher."
      tabs={[
        { id: 'both', label: 'Side-by-Side Comparison' },
        { id: 'ext', label: 'Extensional RLVR' },
        { id: 'iso', label: 'Isomorphic RLVR' },
      ]}
      activeTab={view}
      onTabChange={setView}
      legend={[
        {
          key: 'ext',
          label: (
            <>
              Extensional Reward (<MathSym base="r" sub="ext" />)
            </>
          ),
          color: PAL.crimson,
        },
        {
          key: 'iso',
          label: (
            <>
              Isomorphic Reward (<MathSym base="r" sub="iso" />)
            </>
          ),
          color: PAL.teal,
        },
        {
          key: 'gap',
          label: (
            <>
              Hacking Gap (<MathSym base="r" sub="ext" /> − <MathSym base="r" sub="iso" />)
            </>
          ),
          color: 'rgba(220,38,38,0.35)',
        },
      ]}
      readout={
        <span>
          <strong>Step {probeStep}:</strong>{' '}
          Extensional RLVR → <MathSym base="r" sub="ext" /> = <strong>{eExt.toFixed(2)}</strong> vs.{' '}
          <MathSym base="r" sub="iso" /> = <strong>{eIso.toFixed(2)}</strong> (
          <strong style={{ color: PAL.crimson }}>Hacking Gap Δ = {(eExt - eIso) >= 0 ? '+' : ''}{(eExt - eIso).toFixed(2)}</strong>
          ) · Isomorphic RLVR → <MathSym base="r" sub="ext" /> = <strong>{iExt.toFixed(2)}</strong> vs.{' '}
          <MathSym base="r" sub="iso" /> = <strong style={{ color: PAL.teal }}>{iIso.toFixed(2)}</strong> (
          <strong style={{ color: PAL.teal }}>Gap Δ = {(iExt - iIso) >= 0 ? '+' : ''}{(iExt - iIso).toFixed(2)}</strong>
          {probeStep >= 450 ? ` · +${(iIso - eIso).toFixed(2)} higher genuine generalization` : ''}).
        </span>
      }
    >
      {/* Interactive step scrubber + Play Training button */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          flexWrap: 'wrap',
          marginBottom: '0.65rem',
          padding: '0.42rem 0.75rem',
          borderRadius: '4px',
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
        }}
      >
        <button
          type="button"
          onClick={handleTogglePlay}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.26rem 0.65rem',
            borderRadius: '4px',
            border: `1px solid ${isPlaying ? PAL.crimson : PAL.cobalt}`,
            background: isPlaying ? PAL.crimson : PAL.cobalt,
            color: '#ffffff',
            fontSize: '0.73rem',
            fontWeight: 700,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          {isPlaying ? '❚❚ Pause' : '▶ Play Training'}
        </button>

        <label
          htmlFor="rlvr-step-scrubber"
          style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text)', whiteSpace: 'nowrap' }}
        >
          Step: <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{probeStep}</span>
        </label>
        <input
          id="rlvr-step-scrubber"
          type="range"
          min={1}
          max={521}
          value={probeStep}
          onChange={(e) => handleManualStep(Number(e.target.value))}
          style={{ flex: '1 1 150px', accentColor: PAL.cobalt, cursor: 'pointer' }}
        />
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          {[
            { label: 'Early (95)', step: 95 },
            { label: 'Onset (250)', step: 250 },
            { label: 'End (489)', step: 489 },
          ].map((btn) => (
            <button
              key={btn.step}
              type="button"
              onClick={() => handleManualStep(btn.step)}
              className={`jax-scale-btn ${Math.abs(probeStep - btn.step) <= 5 ? 'is-active' : ''}`}
              style={{ fontSize: '0.72rem', padding: '0.2rem 0.45rem' }}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
        {(view === 'both' || view === 'ext') && (
          <TrainingPanel
            title="A. Extensional RLVR (Imperfect Verifier)"
            subtitleTag="End Gap: +3.72 ⚠"
            tagColor={PAL.crimson}
            series={RLVR_TRAINING_EXT}
            probeStep={probeStep}
            onProbeChange={handleManualStep}
            showDivergenceMarker
            compact={view === 'both'}
          />
        )}
        {(view === 'both' || view === 'iso') && (
          <TrainingPanel
            title="B. Isomorphic RLVR (Invariant Verifier)"
            subtitleTag="End Gap: +0.02 ✓"
            tagColor={PAL.teal}
            series={RLVR_TRAINING_ISO}
            probeStep={probeStep}
            onProbeChange={handleManualStep}
            showDivergenceMarker={false}
            compact={view === 'both'}
          />
        )}
      </div>
    </ChartCard>
  );
}
