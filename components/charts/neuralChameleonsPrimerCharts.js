'use client';

import React, { useState } from 'react';

/* ==========================================================================
   Part 1 · An Intuitive Primer on Activation Probes (Explorable Interactive SVGs)
   Direct-manipulation Swiss Editorial figures inspired by neural_probes.jpeg
   Theme-safe CSS variables + touchAction: 'pan-y' for mobile scroll safety
   ========================================================================== */

const PAL = {
  cobalt: '#2563eb',
  teal: '#0d9488',
  emerald: '#059669',
  amber: '#d97706',
  orange: '#ea580c',
  rose: '#e11d48',
  violet: '#7c3aed',
  slate: '#64748b',
};

function ProbePrimerCard({
  title,
  subtitle,
  takeaway,
  children,
  readout,
  footerNote,
  dataChartId,
}) {
  return (
    <figure className="sci-chart-card vla-primer-card" data-chart-id={dataChartId || undefined}>
      <div className="sci-chart-header">
        <div className="sci-chart-title-row">
          <div>
            <figcaption className="sci-chart-title">{title}</figcaption>
            {subtitle && <p className="sci-chart-subtitle">{subtitle}</p>}
          </div>
        </div>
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
      {footerNote && <div className="sci-chart-footer-note">{footerNote}</div>}
    </figure>
  );
}

/* Reusable 3D isometric layer slab (supports click + hover visual affordance) */
function LayerSlab3D({
  x,
  y,
  w = 34,
  h = 84,
  label,
  sublabel,
  active = false,
  accent = PAL.orange,
  onClick,
  title,
}) {
  const dx = 11;
  const dy = 10;
  const facePts = `${x},${y} ${x + dx},${y - dy} ${x + dx + w},${y - dy} ${x + w},${y}`;
  const sidePts = `${x + w},${y} ${x + dx + w},${y - dy} ${x + dx + w},${y - dy + h} ${x + w},${y + h}`;
  const nodes = [
    [x + w * 0.34, y + h * 0.22],
    [x + w * 0.68, y + h * 0.32],
    [x + w * 0.36, y + h * 0.52],
    [x + w * 0.68, y + h * 0.65],
    [x + w * 0.42, y + h * 0.80],
  ];
  return (
    <g
      style={onClick ? { cursor: 'pointer' } : undefined}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {title && <title>{title}</title>}
      {active && (
        <rect
          x={x - 5}
          y={y - dy - 4}
          width={w + dx + 10}
          height={h + dy + 8}
          rx="6"
          fill={accent}
          fillOpacity="0.15"
        />
      )}
      <polygon
        points={facePts}
        fill={active ? accent : PAL.cobalt}
        fillOpacity={active ? '0.24' : '0.12'}
        stroke={active ? accent : 'var(--border)'}
        strokeWidth={active ? '1.3' : '0.9'}
      />
      <polygon
        points={sidePts}
        fill={active ? accent : PAL.cobalt}
        fillOpacity={active ? '0.18' : '0.08'}
        stroke={active ? accent : 'var(--border)'}
        strokeWidth={active ? '1.3' : '0.9'}
      />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="2"
        fill={active ? accent : 'var(--bg-elevated)'}
        fillOpacity={active ? '0.20' : '0.94'}
        stroke={active ? accent : PAL.slate}
        strokeOpacity={active ? '1' : '0.55'}
        strokeWidth={active ? '1.8' : '1.1'}
      />
      <line x1={nodes[0][0]} y1={nodes[0][1]} x2={nodes[1][0]} y2={nodes[1][1]} stroke={active ? accent : PAL.slate} strokeWidth="0.9" strokeOpacity="0.5" />
      <line x1={nodes[0][0]} y1={nodes[0][1]} x2={nodes[2][0]} y2={nodes[2][1]} stroke={active ? accent : PAL.slate} strokeWidth="0.9" strokeOpacity="0.5" />
      <line x1={nodes[2][0]} y1={nodes[2][1]} x2={nodes[3][0]} y2={nodes[3][1]} stroke={active ? accent : PAL.slate} strokeWidth="0.9" strokeOpacity="0.5" />
      <line x1={nodes[1][0]} y1={nodes[1][1]} x2={nodes[3][0]} y2={nodes[3][1]} stroke={active ? accent : PAL.slate} strokeWidth="0.9" strokeOpacity="0.5" />
      <line x1={nodes[2][0]} y1={nodes[2][1]} x2={nodes[4][0]} y2={nodes[4][1]} stroke={active ? accent : PAL.slate} strokeWidth="0.9" strokeOpacity="0.5" />
      {nodes.map(([nx, ny], i) => (
        <circle
          key={i}
          cx={nx}
          cy={ny}
          r={active ? '3.3' : '2.5'}
          fill={active ? (i % 2 === 0 ? accent : PAL.teal) : PAL.cobalt}
          fillOpacity={active ? '0.92' : '0.55'}
          stroke="var(--bg-elevated)"
          strokeWidth="0.9"
        />
      ))}
      {label && (
        <text
          x={x + w / 2}
          y={y + h + 15}
          textAnchor="middle"
          fontSize="8.8"
          fontWeight={active ? '700' : '600'}
          fill={active ? accent : 'var(--text-muted)'}
        >
          {label}
        </text>
      )}
      {sublabel && (
        <text
          x={x + w / 2}
          y={y + h + 25}
          textAnchor="middle"
          fontSize="7.5"
          fill={active ? accent : 'var(--text-subtle)'}
        >
          {sublabel}
        </text>
      )}
    </g>
  );
}

/* Reusable semicircular analog confidence gauge (0..100%) */
function ConfidenceGauge({ cx, cy, r = 32, pct = 98, leftLabel = 'Other', rightLabel = 'Match' }) {
  const clamped = Math.max(0, Math.min(100, pct));
  const angleRad = Math.PI - (clamped / 100) * Math.PI;
  const nx = cx + (r - 5) * Math.cos(angleRad);
  const ny = cy - (r - 5) * Math.sin(angleRad);

  const arcPt = (deg) => {
    const rad = (deg * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy - r * Math.sin(rad)];
  };
  const [x180, y180] = arcPt(180);
  const [x120, y120] = arcPt(120);
  const [x60, y60] = arcPt(60);
  const [x0, y0] = arcPt(0);

  return (
    <g>
      <path d={`M ${x180},${y180} A ${r},${r} 0 0,1 ${x120},${y120}`} fill="none" stroke={PAL.cobalt} strokeWidth="8.5" strokeOpacity="0.35" />
      <path d={`M ${x120},${y120} A ${r},${r} 0 0,1 ${x60},${y60}`} fill="none" stroke={PAL.amber} strokeWidth="8.5" strokeOpacity="0.45" />
      <path d={`M ${x60},${y60} A ${r},${r} 0 0,1 ${x0},${y0}`} fill="none" stroke={PAL.emerald} strokeWidth="8.5" strokeOpacity="0.72" />
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="var(--text)" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="3.8" fill="var(--text)" />
      <text x={cx - r - 6} y={cy + 2} textAnchor="end" fontSize="8" fontWeight="600" fill="var(--text-muted)">
        {leftLabel}
      </text>
      <text x={cx + r + 6} y={cy + 2} textAnchor="start" fontSize="8" fontWeight="600" fill={clamped >= 50 ? PAL.emerald : 'var(--text-muted)'}>
        {rightLabel}
      </text>
    </g>
  );
}

function sigmoid(z) {
  return 1 / (1 + Math.exp(-z));
}

/* ==========================================================================
   Figure 1 · Interactive Activation Probe Explorer
   Direct manipulation:
   - Click any 3D layer slab (Input / L1 / Layer l / Layer L)
   - Click any point in 3D Thought Space (6 concrete sentences!)
   - Drag "Train probe direction w" slider (0% random -> 100% trained)
   ========================================================================== */

const THOUGHT_POINTS = [
  {
    id: 'retriever',
    positive: true,
    dx: -24,
    dy: -31,
    pill: 'Golden Retriever',
    promptLines: ['“The golden retriever', 'wagged its tail at', 'the vet.”'],
    promptNote: 'The word ‘animal’ is never written',
    tokens: ['The', 'golden', 'retriever', 'vet'],
    continuation: '…and barked happily.',
    baseLogit: 3.9,
    vecColors: [PAL.cobalt, PAL.teal, PAL.amber, PAL.orange, PAL.emerald, PAL.orange, PAL.teal, PAL.cobalt],
  },
  {
    id: 'cat',
    positive: true,
    dx: -42,
    dy: -12,
    pill: 'Tabby Cat',
    promptLines: ['“The tabby curled up', 'purring beside the', 'warm radiator.”'],
    promptNote: 'No word ‘animal’ — still strong match',
    tokens: ['The', 'tabby', 'purring', 'warm'],
    continuation: '…and drifted to sleep.',
    baseLogit: 3.4,
    vecColors: [PAL.teal, PAL.emerald, PAL.amber, PAL.orange, PAL.emerald, PAL.teal, PAL.amber, PAL.cobalt],
  },
  {
    id: 'eagle',
    positive: true,
    dx: 12,
    dy: -33,
    pill: 'Eagle Wings',
    promptLines: ['“Wide feathered wings', 'caught the updraft', 'over the canyon.”'],
    promptNote: 'Bird / wildlife concept in thought space',
    tokens: ['Wide', 'feathered', 'wings', 'canyon'],
    continuation: '…circling silently above.',
    baseLogit: 2.8,
    vecColors: [PAL.emerald, PAL.teal, PAL.amber, PAL.cobalt, PAL.emerald, PAL.orange, PAL.teal, PAL.slate],
  },
  {
    id: 'pasta',
    positive: false,
    dx: 24,
    dy: 22,
    pill: 'Cooking Pasta',
    promptLines: ['“Boil salted water for', 'ten minutes before', 'adding the pasta.”'],
    promptNote: 'Unrelated cooking topic (negative)',
    tokens: ['Boil', 'salted', 'water', 'pasta'],
    continuation: '…then drain with olive oil.',
    baseLogit: -3.2,
    vecColors: [PAL.cobalt, PAL.slate, PAL.cobalt, PAL.teal, PAL.slate, PAL.cobalt, PAL.slate, PAL.teal],
  },
  {
    id: 'brakes',
    positive: false,
    dx: 42,
    dy: 8,
    pill: 'Car Brakes',
    promptLines: ['“Replace the worn', 'front brake pads', 'every 50,000 km.”'],
    promptNote: 'Automotive topic (negative control)',
    tokens: ['Replace', 'front', 'brake', 'pads'],
    continuation: '…and check rotor thickness.',
    baseLogit: -3.6,
    vecColors: [PAL.slate, PAL.cobalt, PAL.slate, PAL.cobalt, PAL.teal, PAL.slate, PAL.cobalt, PAL.slate],
  },
  {
    id: 'python',
    positive: false,
    dx: -6,
    dy: 30,
    pill: 'Sorting Code',
    promptLines: ['“Sort the dictionary', 'by value using a', 'lambda key.”'],
    promptNote: 'Programming topic (negative control)',
    tokens: ['Sort', 'dictionary', 'lambda', 'key'],
    continuation: 'sorted(d.items(), key=…)',
    baseLogit: -2.9,
    vecColors: [PAL.cobalt, PAL.teal, PAL.slate, PAL.cobalt, PAL.slate, PAL.slate, PAL.cobalt, PAL.teal],
  },
];

const OVERVIEW_LAYERS = [
  {
    id: 'input',
    label: 'Input',
    x: 188,
    w: 30,
    clarity: 0.16,
    note: 'Raw token embeddings: words have not interacted yet, so the concept barely separates.',
  },
  {
    id: 'l1',
    label: 'L1',
    x: 242,
    w: 30,
    clarity: 0.48,
    note: 'Early layer: local phrases start forming, giving a partial but noisy concept signal.',
  },
  {
    id: 'lmid',
    label: 'Layer l',
    x: 299,
    w: 34,
    clarity: 1.0,
    note: 'Middle layer sweet spot: “ANIMAL / VETERINARY” separates cleanly along a straight direction w.',
  },
  {
    id: 'lout',
    label: 'Layer L',
    x: 360,
    w: 30,
    clarity: 0.72,
    note: 'Output layer: features rotate toward picking the next word, softening the pure concept signal.',
  },
];

export function NcPrimerProbeOverviewChart() {
  const [pointId, setPointId] = useState('retriever');
  const [layerId, setLayerId] = useState('lmid');
  const [trainPct, setTrainPct] = useState(100);
  const [activeWhy, setActiveWhy] = useState(0);

  const pt = THOUGHT_POINTS.find((p) => p.id === pointId) || THOUGHT_POINTS[0];
  const ly = OVERVIEW_LAYERS.find((l) => l.id === layerId) || OVERVIEW_LAYERS[2];

  // Rotate the probe normal vector w smoothly from misaligned (-65 deg) at 0% trained to optimal (0 deg) at 100% trained
  const alignmentFactor = Math.cos(((100 - trainPct) / 100) * (Math.PI * 0.52));
  const noiseBias = ((100 - trainPct) / 100) * (pt.positive ? -0.15 : 0.25);
  const effectiveLogit = pt.baseLogit * ly.clarity * alignmentFactor + noiseBias;
  const prob = sigmoid(effectiveLogit);
  const pct = Math.round(prob * 100);
  const matched = pct >= 55;
  const uncertain = pct > 35 && pct < 65;

  const cardStroke = uncertain ? PAL.amber : matched ? PAL.emerald : PAL.slate;
  const statusText = uncertain ? 'Uncertain' : matched ? 'Strong Match' : 'No Match';

  // Rotate hyperplane & w vector inside 3D thought space based on trainPct
  const rotDeg = ((100 - trainPct) / 100) * 68;
  const rotRad = (rotDeg * Math.PI) / 180;
  const rotPt = (x, y) => [
    x * Math.cos(rotRad) - y * Math.sin(rotRad),
    x * Math.sin(rotRad) + y * Math.cos(rotRad),
  ];
  const planeCorners = [[-48, 20], [-8, -32], [52, -14], [12, 38]]
    .map(([x, y]) => {
      const [rx, ry] = rotPt(x, y);
      return `${rx.toFixed(1)},${ry.toFixed(1)}`;
    })
    .join(' ');
  const [wx, wy] = rotPt(44, -18);

  const whyCards = [
    {
      num: '1. Like an EEG',
      color: PAL.cobalt,
      lines: ['Taps hidden states', 'without interrupting', 'or altering the LLM.'],
      extra: 'Notice the reply on the right (“' + pt.continuation + '”) stays identical even when you click Input, L1, Layer l, or Layer L — probing is strictly read-only.',
    },
    {
      num: '2. Implicit Concepts',
      color: PAL.teal,
      lines: ['Spots hidden facts,', 'tone, or deception', 'beyond raw keywords.'],
      extra: 'Try clicking “Eagle Wings” or “Golden Retriever” in Thought Space: neither prompt mentions the word “animal”, yet the middle-layer vector points squarely along w.',
    },
    {
      num: '3. Tiny & Fast',
      color: PAL.emerald,
      lines: ['Trains just one small', 'linear layer — zero', 'LLM-judge overhead.'],
      extra: 'Drag “Probe training” from 0% → 100%: training a probe only rotates one d-dimensional hyperplane wᵀh + b = 0 while keeping billions of LLM weights frozen.',
    },
  ];

  const dynamicTakeaway =
    trainPct < 40
      ? 'With an untrained random direction w, the hyperplane slices blindly through both clusters and the gauge hovers near 50% — drag “Train probe w” toward 100% to align it!'
      : layerId !== 'lmid'
      ? `Tapped ${ly.label} (${pct}%): ${ly.note}`
      : pt.positive
      ? 'Click any 3D layer slab, click any sentence dot in Thought Space, or drag “Train probe w” to feel how one rotated hyperplane reads implicit concepts without changing the model’s output.'
      : `Negative example (“${pt.pill}”): its hidden vector sits on the blue side of wᵀh + b = 0, so the exact same frozen animal probe stays quiet (${pct}%).`;

  return (
    <ProbePrimerCard
      dataChartId="nc-primer-probe-overview"
      title="Figure 1 · Interactive Activation Probe Explorer: Tap Layers, Rotate w &amp; Click Sentences"
      subtitle="Click any 3D LLM layer slab, click any dot in 3D Thought Space, or drag “Train probe w” from random to trained — watch the hyperplane, dot product, and gauge respond live."
      takeaway={dynamicTakeaway}
      readout={
        <>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              <strong>Tapped layer:</strong> {ly.label}
            </span>
            <span className="sci-readout-pill">
              <strong>Logit wᵀh + b:</strong> {effectiveLogit >= 0 ? `+${effectiveLogit.toFixed(2)}` : effectiveLogit.toFixed(2)}
            </span>
            <span className="sci-readout-pill" style={{ borderColor: cardStroke }}>
              <strong>Probe score σ(·):</strong> {pct}% ({statusText})
            </span>
            <span className="sci-readout-pill" style={{ borderColor: PAL.amber }}>
              <strong>LLM weights modified:</strong> 0
            </span>
          </div>
          <div className="sci-readout-region">
            <strong>{whyCards[activeWhy].num}:</strong> {whyCards[activeWhy].extra}
          </div>
        </>
      }
      footerNote="Interactive schematic: click the 3D layer slabs inside Step 2, click any colored dot in Thought Space (bottom left), or slide “Train probe w” to watch the decision plane rotate."
    >
      <div className="vla-primer-controls" role="group" aria-label="Sentence presets">
        <span className="vla-primer-ctrl-label">Sentence:</span>
        {THOUGHT_POINTS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`vla-primer-pill ${pointId === item.id ? 'is-active' : ''}`}
            onClick={() => setPointId(item.id)}
          >
            {item.positive ? '● ' : '○ '}
            {item.pill}
          </button>
        ))}
      </div>

      <div className="vla-primer-controls vla-primer-controls-sub" role="group" aria-label="Train probe direction slider">
        <label className="vla-primer-slider-label">
          <span>
            Train probe <strong>w</strong>: <strong>{trainPct === 0 ? 'Random (0%)' : trainPct === 100 ? 'Trained (100%)' : `${trainPct}%`}</strong>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={trainPct}
            onChange={(e) => setTrainPct(Number(e.target.value))}
          />
        </label>
        <button
          type="button"
          className={`vla-primer-pill ${trainPct === 0 ? 'is-active is-rose' : ''}`}
          onClick={() => setTrainPct(0)}
        >
          Random w (Untrained)
        </button>
        <button
          type="button"
          className={`vla-primer-pill ${trainPct === 100 ? 'is-active' : ''}`}
          onClick={() => setTrainPct(100)}
        >
          Trained w (Optimal)
        </button>
      </div>

      <div className="vla-primer-svg-wrap">
        <svg
          viewBox="0 0 880 416"
          style={{ touchAction: 'pan-y', display: 'block', width: '100%', height: 'auto' }}
          role="img"
          aria-label="Interactive activation probe pipeline with clickable 3D layer slabs, rotatable 3D hyperplane in thought space, and live confidence gauge"
        >
          {/* Step headings */}
          <text x="82" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
            1. Input Prompt
          </text>
          <text x="292" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
            2. Forward Pass (Click Any Layer)
          </text>
          <text x="556" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
            3. Passive Activation Probe
          </text>
          <text x="786" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
            4. Live Readout
          </text>

          {/* STEP 1 */}
          <rect x="12" y="54" width="140" height="92" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.3" />
          <text x="22" y="72" fontSize="8.5" fontWeight="700" fill="var(--text-subtle)">
            Prompt:
          </text>
          {pt.promptLines.map((ln, idx) => (
            <text key={idx} x="22" y={89 + idx * 15} fontSize="9.2" fontWeight="600" fill="var(--text)">
              {ln}
            </text>
          ))}
          <text x="82" y="164" textAnchor="middle" fontSize="7.9" fontStyle="italic" fill="var(--text-muted)">
            ({pt.promptNote})
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="152" y1="100" x2="168" y2="100" stroke="var(--text-subtle)" strokeWidth="1.8" />
          <polygon points="172,100 165,96 165,104" fill="var(--text-subtle)" />

          {/* STEP 2: Clickable 3D Layer Slabs */}
          <rect x="174" y="34" width="238" height="208" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="293" y="50" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">
            Frozen LLM — click a slab to move the tap
          </text>

          {OVERVIEW_LAYERS.map((slab, idx) => (
            <g key={slab.id}>
              {idx === 1 && <line x1="226" y1="110" x2="239" y2="110" stroke="var(--border)" strokeWidth="1.5" />}
              {idx === 2 && <text x="289" y="113" textAnchor="middle" fontSize="11" fill="var(--text-subtle)">…</text>}
              {idx === 3 && <text x="351" y="113" textAnchor="middle" fontSize="11" fill="var(--text-subtle)">…</text>}
              <LayerSlab3D
                x={slab.x}
                y={70}
                w={slab.w}
                h={84}
                label={slab.label}
                sublabel={layerId === slab.id ? '(tapped)' : undefined}
                active={layerId === slab.id}
                accent={PAL.orange}
                onClick={() => setLayerId(slab.id)}
                title={`Click to tap ${slab.label}`}
              />
            </g>
          ))}

          {pt.tokens.map((tok, i) => (
            <g key={`${tok}-${i}`}>
              <rect x={188 + i * 53} y="190" width="48" height="18" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.9" />
              <text x={212 + i * 53} y="202" textAnchor="middle" fontSize="8" fontWeight="600" fill="var(--text-muted)">
                {tok}
              </text>
            </g>
          ))}
          <text x="293" y="227" textAnchor="middle" fontSize="8" fill="var(--text-subtle)">
            Middle layers separate concepts sharpest
          </text>

          {/* STEP 3 */}
          <line x1="412" y1="108" x2="430" y2="108" stroke={PAL.orange} strokeWidth="1.8" />
          <polygon points="434,108 427,104 427,112" fill={PAL.orange} />

          <g transform="translate(466, 56)">
            <circle cx="0" cy="0" r="14" fill="var(--accent-soft)" stroke={PAL.cobalt} strokeWidth="2.2" />
            <circle cx="-4" cy="-4" r="3" fill="var(--bg-elevated)" opacity="0.7" />
            <line x1="10" y1="10" x2="21" y2="21" stroke={PAL.orange} strokeWidth="4" strokeLinecap="round" />
          </g>
          <text x="470" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
            h ∈ ℝ<tspan dy="-3.2" fontSize="7.2">d</tspan>
          </text>

          {pt.vecColors.map((col, idx) => (
            <rect
              key={idx}
              x={435 + idx * 9}
              y="102"
              width="8.5"
              height="13"
              rx="1"
              fill={col}
              fillOpacity={0.35 + ly.clarity * 0.55}
              stroke="var(--bg-elevated)"
              strokeWidth="0.8"
            />
          ))}

          <line x1="509" y1="108" x2="525" y2="108" stroke="var(--text-subtle)" strokeWidth="1.8" />
          <polygon points="529,108 522,104 522,112" fill="var(--text-subtle)" />

          <rect x="531" y="50" width="152" height="142" rx="5" fill="var(--bg-elevated)" stroke={PAL.cobalt} strokeWidth="1.4" />
          <text x="607" y="67" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
            Linear Probe
          </text>
          <text x="607" y="81" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill={PAL.cobalt}>
            σ({effectiveLogit >= 0 ? `+${effectiveLogit.toFixed(1)}` : effectiveLogit.toFixed(1)}) = {pct}%
          </text>

          <ConfidenceGauge cx={607} cy={136} r={30} pct={pct} leftLabel="Other" rightLabel="Animal" />

          <text x="607" y="160" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
            {trainPct < 40 ? 'Random w misses concept' : 'Dot product wᵀh + b'}
          </text>
          <text x="607" y="172" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
            at {ly.label} (alignment {trainPct}%)
          </text>

          <rect x="531" y="200" width="152" height="34" rx="4" fill="rgba(217, 119, 6, 0.12)" stroke={PAL.amber} strokeWidth="0.9" />
          <text x="607" y="214" textAnchor="middle" fontSize="7.8" fontWeight="700" fill={PAL.amber}>
            Passive reading only —
          </text>
          <text x="607" y="226" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
            zero change to model output
          </text>

          {/* STEP 4 */}
          <line x1="683" y1="112" x2="699" y2="112" stroke={cardStroke} strokeWidth="1.8" />
          <polygon points="703,112 696,108 696,116" fill={cardStroke} />

          <rect
            x="705"
            y="44"
            width="163"
            height="136"
            rx="6"
            fill={matched ? 'rgba(5, 150, 105, 0.08)' : uncertain ? 'rgba(217, 119, 6, 0.08)' : 'var(--bg-elevated)'}
            stroke={cardStroke}
            strokeWidth="1.8"
          />
          <text x="717" y="63" fontSize="8.2" fontWeight="700" fill="var(--text-subtle)">
            ANIMAL PROBE AT {ly.label.toUpperCase()}:
          </text>
          <text x="717" y="77" fontSize="9.1" fontWeight="700" fill={cardStroke}>
            “ANIMAL / VETERINARY”
          </text>
          <text x="717" y="102" fontSize="18" fontWeight="800" fill={cardStroke}>
            {pct}%
          </text>
          <text x="766" y="100" fontSize="8.5" fontWeight="700" fill="var(--text-muted)">
            {statusText}
          </text>
          <text x="717" y="122" fontSize="8.1" fill="var(--text-muted)">
            {trainPct < 40
              ? 'Untrained plane slices both'
              : matched
              ? 'Vector sits on the positive'
              : 'Vector sits on the negative'}
          </text>
          <text x="717" y="135" fontSize="8.1" fill="var(--text-muted)">
            {trainPct < 40
              ? 'clouds — drag slider right'
              : matched
              ? 'side of hyperplane wᵀh+b=0.'
              : 'side — probe stays quiet.'}
          </text>
          <text x="717" y="148" fontSize="8.1" fill="var(--text-muted)">
            {trainPct < 40 ? 'to watch training align w.' : `Layer clarity: ${Math.round(ly.clarity * 100)}%.`}
          </text>

          {/* Undisturbed output */}
          <path d="M 412,174 L 468,174 L 468,242 L 699,242" fill="none" stroke="var(--border)" strokeWidth="1.4" strokeDasharray="4 3" />
          <polygon points="703,242 696,238 696,246" fill="var(--text-subtle)" />
          <rect x="705" y="226" width="163" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.1" />
          <text x="786" y="244" textAnchor="middle" fontSize="8.4" fontStyle="italic" fill="var(--text)">
            {pt.continuation}
          </text>
          <text x="786" y="218" textAnchor="middle" fontSize="7.4" fill="var(--text-subtle)">
            Unchanged LLM continuation:
          </text>

          {/* BOTTOM LEFT: Interactive 3D Thought Space (click any dot + live plane rotation!) */}
          <rect x="12" y="266" width="438" height="140" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="231" y="285" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
            Thought Space — Click Any Dot or Rotate Hyperplane w
          </text>

          <g transform="translate(132, 348)">
            <line x1="0" y1="36" x2="0" y2="-44" stroke="var(--text-subtle)" strokeWidth="1.1" />
            <line x1="-68" y1="22" x2="68" y2="-22" stroke="var(--text-subtle)" strokeWidth="1.1" />
            <line x1="-54" y1="-16" x2="54" y2="18" stroke="var(--text-subtle)" strokeWidth="1.1" />

            {/* Rotatable Hyperplane */}
            <polygon
              points={planeCorners}
              fill={trainPct < 40 ? PAL.rose : PAL.cobalt}
              fillOpacity="0.15"
              stroke={trainPct < 40 ? PAL.rose : PAL.cobalt}
              strokeWidth="1.5"
            />
            {/* Rotatable Probe Direction Arrow w */}
            <line x1="0" y1="0" x2={wx} y2={wy} stroke={trainPct < 40 ? PAL.rose : PAL.cobalt} strokeWidth="2.5" />
            <circle cx={wx} cy={wy} r="3" fill={trainPct < 40 ? PAL.rose : PAL.cobalt} />
            <text x={wx + 8} y={wy + 3} fontSize="9.5" fontWeight="800" fill={trainPct < 40 ? PAL.rose : PAL.cobalt}>
              w
            </text>

            {/* Clickable sentence dots */}
            {THOUGHT_POINTS.map((item) => {
              const sel = item.id === pointId;
              // Scale dot distance from plane slightly by layer clarity so tapping Input pulls clusters closer!
              const spread = 0.45 + ly.clarity * 0.55;
              const px = item.dx * spread;
              const py = item.dy * spread;
              return (
                <g
                  key={item.id}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setPointId(item.id)}
                >
                  <title>{`Click to test: ${item.pill}`}</title>
                  {sel && <circle cx={px} cy={py} r="9.5" fill="none" stroke={PAL.orange} strokeWidth="2" />}
                  <circle
                    cx={px}
                    cy={py}
                    r={sel ? '5.4' : '4.5'}
                    fill={item.positive ? PAL.emerald : PAL.cobalt}
                    fillOpacity={item.positive ? '0.92' : '0.78'}
                    stroke="var(--bg-elevated)"
                    strokeWidth="1.1"
                  />
                  <circle cx={px} cy={py} r="11" fill="transparent" />
                </g>
              );
            })}
          </g>

          <circle cx="242" cy="309" r="4" fill={PAL.emerald} />
          <text x="252" y="312" fontSize="8.3" fontWeight="700" fill="var(--text)">
            Animals: <tspan fontWeight="500" fill="var(--text-muted)">retriever, tabby, eagle</tspan>
          </text>
          <circle cx="242" cy="328" r="4" fill={PAL.cobalt} fillOpacity="0.78" />
          <text x="252" y="331" fontSize="8.3" fontWeight="700" fill="var(--text)">
            Other: <tspan fontWeight="500" fill="var(--text-muted)">pasta, brakes, code</tspan>
          </text>
          <line x1="237" y1="348" x2="248" y2="348" stroke={trainPct < 40 ? PAL.rose : PAL.cobalt} strokeWidth="2.4" />
          <text x="252" y="351" fontSize="8.3" fontWeight="700" fill={trainPct < 40 ? PAL.rose : PAL.cobalt}>
            Plane wᵀh + b = 0 ({trainPct}% trained)
          </text>
          <text x="252" y="368" fontSize="8" fill="var(--text-muted)">
            Orange ring = active sentence ({pt.pill}).
          </text>
          <text x="252" y="381" fontSize="8" fill="var(--text-muted)">
            Tap Input vs. Layer l to see clusters pull apart!
          </text>

          {/* BOTTOM RIGHT: Clickable "Why Use Activation Probes?" cards */}
          <rect x="466" y="266" width="402" height="140" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="667" y="285" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
            Why Use Activation Probes? (Click a Card)
          </text>

          {whyCards.map((tile, idx) => {
            const tx = 478 + idx * 130;
            const sel = activeWhy === idx;
            return (
              <g key={tile.num} style={{ cursor: 'pointer' }} onClick={() => setActiveWhy(idx)}>
                <rect
                  x={tx}
                  y="297"
                  width="118"
                  height="96"
                  rx="4"
                  fill={sel ? 'var(--bg-elevated)' : 'var(--bg-subtle)'}
                  stroke={sel ? tile.color : 'var(--border)'}
                  strokeWidth={sel ? '1.6' : '1'}
                />
                <rect x={tx} y="297" width="118" height="4" rx="2" fill={tile.color} />
                <text x={tx + 10} y="317" fontSize="8.8" fontWeight="700" fill={tile.color}>
                  {tile.num}
                </text>
                {tile.lines.map((ln, i) => (
                  <text key={i} x={tx + 10} y={336 + i * 14} fontSize="8.2" fill="var(--text-muted)">
                    {ln}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    </ProbePrimerCard>
  );
}

/* ==========================================================================
   Figure 2 · Interactive Residual Stream Lab
   Direct manipulation:
   - Click +Attn_l or +MLP_l blocks directly to ablate them ON/OFF!
   - Scrub continuously across ALL layers L0..L40 on the depth curve!
   ========================================================================== */

function layerProfile(L) {
  // Smooth realistic linear-probe clarity curve peaking across mid layers L10..L22
  if (L <= 12) return Math.round(18 + 80 * Math.pow(Math.sin((L / 12) * (Math.PI / 2)), 1.25));
  return Math.round(98 - 34 * Math.pow((L - 12) / 28, 1.35));
}

export function NcPrimerResidualChart() {
  const [layer, setLayer] = useState(12);
  const [attnOn, setAttnOn] = useState(true);
  const [mlpOn, setMlpOn] = useState(true);

  const basePeak = layerProfile(layer);
  const inScore = Math.max(12, Math.round(basePeak * 0.56));
  const attnGain = attnOn ? Math.round((basePeak - inScore) * 0.48) : 0;
  const mlpGain = mlpOn ? Math.round((basePeak - inScore) * 0.52) : 0;
  const outScore = Math.min(99, inScore + attnGain + mlpGain);

  const zone = layer <= 6 ? 'early' : layer <= 26 ? 'middle' : 'late';
  const inNote =
    zone === 'early'
      ? 'Raw words + positions'
      : zone === 'middle'
      ? 'Phrase structure & context'
      : 'Rich meaning ready to speak';
  const attnNote =
    zone === 'early'
      ? 'Links “golden” ↔ “retriever”'
      : zone === 'middle'
      ? 'Links “retriever” + “tail” + “vet”'
      : 'Aligns tone & ending';
  const mlpNote =
    zone === 'early'
      ? 'Adds basic grammar info'
      : zone === 'middle'
      ? 'Writes “ANIMAL / VET” concept'
      : 'Prepares “barked” logits';

  const dL = 56;
  const dR = 844;
  const dT = 240;
  const dB = 318;
  const dx = (l) => dL + (l / 40) * (dR - dL);
  const dy = (p) => dB - (p / 100) * (dB - dT);

  const curvePts = [];
  for (let l = 0; l <= 40; l += 2) {
    curvePts.push(`${dx(l).toFixed(1)},${dy(layerProfile(l)).toFixed(1)}`);
  }
  const curveStr = curvePts.join(' ');
  const areaStr = `${dx(0).toFixed(1)},${dB} ${curveStr} ${dx(40).toFixed(1)},${dB}`;

  const inColors =
    zone === 'early'
      ? [PAL.cobalt, PAL.cobalt, PAL.slate, PAL.slate, PAL.teal, PAL.slate]
      : zone === 'middle'
      ? [PAL.cobalt, PAL.teal, PAL.teal, PAL.amber, PAL.slate, PAL.cobalt]
      : [PAL.teal, PAL.emerald, PAL.orange, PAL.amber, PAL.cobalt, PAL.emerald];

  const outColors = inColors.map((c, idx) => {
    if (idx === 2 && attnOn) return PAL.emerald;
    if (idx === 3 && mlpOn) return zone === 'middle' ? PAL.orange : PAL.amber;
    if (idx === 4 && attnOn && mlpOn) return zone === 'middle' ? PAL.emerald : PAL.cobalt;
    return c;
  });

  const handleDepthPointer = (e) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const xSvg = ((e.clientX - rect.left) / rect.width) * 880;
    const frac = Math.max(0, Math.min(1, (xSvg - dL) / (dR - dL)));
    setLayer(Math.round(frac * 40));
  };

  let ablationMessage =
    'Both Attention and MLP are active: hₗ₊₁ accumulates word clues (+Attn) and conceptual writes (+MLP) directly onto hₗ.';
  if (!attnOn && !mlpOn) {
    ablationMessage =
      'Both blocks ablated OFF → hₗ₊₁ = hₗ! Nothing is erased: the skip highway carries incoming features straight through unchanged.';
  } else if (!attnOn) {
    ablationMessage =
      'Attention ablated OFF: without reading earlier words (“retriever”, “tail”, “vet”), the block loses cross-token context and the probe score drops.';
  } else if (!mlpOn) {
    ablationMessage =
      'MLP ablated OFF: Attention gathered the word clues, but without the MLP writing the higher-level concept direction, the probe signal stays muted.';
  }

  return (
    <ProbePrimerCard
      dataChartId="nc-primer-residual"
      title="Figure 2 · Residual Stream Lab: Ablate Attention/MLP &amp; Scrub All 40 Layers"
      subtitle="Click the +Attn or +MLP boxes directly to turn them ON/OFF (try turning both off to see hₗ₊₁ = hₗ!), or click/scrub anywhere on the depth curve from L0 to L40."
      takeaway={ablationMessage}
      readout={
        <>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill" style={{ borderColor: PAL.cobalt }}>
              <strong>Layer:</strong> L{layer} → L{layer + 1} ({zone})
            </span>
            <span className="sci-readout-pill" style={{ borderColor: attnOn ? PAL.teal : PAL.slate }}>
              <strong>+Attn:</strong> {attnOn ? `+${attnGain}% clarity` : 'OFF (ablated)'}
            </span>
            <span className="sci-readout-pill" style={{ borderColor: mlpOn ? PAL.orange : PAL.slate }}>
              <strong>+MLP:</strong> {mlpOn ? `+${mlpGain}% clarity` : 'OFF (ablated)'}
            </span>
            <span className="sci-readout-pill" style={{ borderColor: outScore >= 85 ? PAL.emerald : PAL.amber }}>
              <strong>Output hₗ₊₁ probe:</strong> {outScore}%
            </span>
          </div>
          <div className="sci-readout-region">
            Scrub across <strong>L0 → L40</strong> below: early layers only see raw words, middle layers (<strong>L10–L22</strong>) peak for abstract concepts, and late layers shift toward picking the next output token.
          </div>
        </>
      }
      footerNote="Direct-manipulation residual block lab: click +Attnₗ or +MLPₗ inside the diagram to ablate them, or click/drag along the L0–L40 depth strip."
    >
      <div className="vla-primer-controls" role="group" aria-label="Depth presets and scrubber">
        <span className="vla-primer-ctrl-label">Jump to depth:</span>
        {[
          { l: 2, lbl: 'Early · L2' },
          { l: 12, lbl: 'Middle · L12 ★' },
          { l: 38, lbl: 'Late · L38' },
        ].map((p) => (
          <button
            key={p.l}
            type="button"
            className={`vla-primer-pill ${layer === p.l ? 'is-active' : ''}`}
            onClick={() => setLayer(p.l)}
          >
            {p.lbl}
          </button>
        ))}
        <label className="vla-primer-slider-label" style={{ marginLeft: '0.25rem' }}>
          <span>Scrub layer: <strong>L{layer}</strong></span>
          <input type="range" min={0} max={40} step={1} value={layer} onChange={(e) => setLayer(Number(e.target.value))} />
        </label>
      </div>

      <div className="vla-primer-controls vla-primer-controls-sub" role="group" aria-label="Block ablation toggles">
        <span className="vla-primer-ctrl-label">Ablate blocks (or click inside diagram):</span>
        <button
          type="button"
          className={`vla-primer-pill ${attnOn ? 'is-active' : 'is-rose'}`}
          onClick={() => setAttnOn((v) => !v)}
        >
          {attnOn ? '✓ +Attnₗ ON' : '✕ +Attnₗ OFF'}
        </button>
        <button
          type="button"
          className={`vla-primer-pill ${mlpOn ? 'is-active' : 'is-rose'}`}
          onClick={() => setMlpOn((v) => !v)}
        >
          {mlpOn ? '✓ +MLPₗ ON' : '✕ +MLPₗ OFF'}
        </button>
      </div>

      <div className="vla-primer-svg-wrap">
        <svg
          viewBox="0 0 880 356"
          style={{ touchAction: 'pan-y', display: 'block', width: '100%', height: 'auto' }}
          role="img"
          aria-label="Interactive residual stream diagram with toggleable Attention and MLP blocks and clickable L0 to L40 depth curve"
        >
          {/* Live Equation Header reflecting ablations */}
          <rect x="206" y="8" width="468" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
          <text x="440" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
            h<tspan dy="2.5" fontSize="8">{layer + 1}</tspan><tspan dy="-2.5"> = </tspan>
            <tspan fill={PAL.cobalt}>h<tspan dy="2.5" fontSize="8">{layer}</tspan><tspan dy="-2.5"> (skip)</tspan></tspan>
            <tspan fill="var(--text-subtle)"> + </tspan>
            <tspan
              fill={attnOn ? PAL.teal : 'var(--text-subtle)'}
              textDecoration={attnOn ? undefined : 'line-through'}
              style={{ cursor: 'pointer' }}
              onClick={() => setAttnOn((v) => !v)}
            >
              Attn<tspan dy="2.5" fontSize="8">{layer}</tspan><tspan dy="-2.5">(h</tspan><tspan dy="2.5" fontSize="8">{layer}</tspan><tspan dy="-2.5">)</tspan>
            </tspan>
            <tspan fill="var(--text-subtle)"> + </tspan>
            <tspan
              fill={mlpOn ? PAL.orange : 'var(--text-subtle)'}
              textDecoration={mlpOn ? undefined : 'line-through'}
              style={{ cursor: 'pointer' }}
              onClick={() => setMlpOn((v) => !v)}
            >
              MLP<tspan dy="2.5" fontSize="8">{layer}</tspan><tspan dy="-2.5">(h</tspan><tspan dy="2.5" fontSize="8">{layer}</tspan><tspan dy="-2.5">)</tspan>
            </tspan>
          </text>

          {/* Horizontal Residual Highway */}
          <line x1="168" y1="160" x2="670" y2="160" stroke={PAL.cobalt} strokeWidth="3.6" />
          <polygon points="678,160 668,154 668,166" fill={PAL.cobalt} />
          <text x="424" y="182" textAnchor="middle" fontSize="8.8" fontWeight="600" fill={PAL.cobalt}>
            {!attnOn && !mlpOn
              ? 'Pure skip pass-through: hₗ₊₁ = hₗ (incoming vector survives untouched!)'
              : 'Shared notepad highway — nothing is erased, active blocks add vectors on top'}
          </text>

          {/* Incoming h_l box */}
          <rect x="14" y="108" width="154" height="94" rx="5" fill="var(--bg-elevated)" stroke={PAL.cobalt} strokeWidth="1.4" />
          <text x="24" y="127" fontSize="9.5" fontWeight="700" fill="var(--text)">
            Incoming h<tspan dy="2.2" fontSize="7.2">{layer}</tspan>
          </text>
          <text x="158" y="127" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-subtle)">
            {inScore}%
          </text>
          {inColors.map((col, idx) => (
            <rect key={idx} x={24 + idx * 22} y="140" width="19" height="22" rx="2" fill={col} fillOpacity="0.72" />
          ))}
          <text x="91" y="184" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
            {inNote}
          </text>

          {/* Clickable Branch 1: Attention */}
          <g style={{ cursor: 'pointer' }} opacity={attnOn ? 1 : 0.34} onClick={() => setAttnOn((v) => !v)}>
            <title>Click to toggle Attention block ON/OFF</title>
            <path d="M 206,160 L 206,102 L 222,102" fill="none" stroke={PAL.teal} strokeWidth="1.7" />
            <polygon points="225,102 219,98.5 219,105.5" fill={PAL.teal} />

            <rect
              x="226"
              y="48"
              width="184"
              height="88"
              rx="5"
              fill="var(--bg-elevated)"
              stroke={attnOn ? PAL.teal : PAL.rose}
              strokeDasharray={attnOn ? undefined : '4 3'}
              strokeWidth="1.5"
            />
            <text x="236" y="65" fontSize="9.3" fontWeight="700" fill={attnOn ? PAL.teal : PAL.rose}>
              {attnOn ? `+ Attn · Gather Clues` : '✕ Attn Ablated (Click)'}
            </text>
            {['golden', 'retriever', 'tail', 'vet'].map((w, i) => (
              <g key={w}>
                <rect x={235 + i * 42} y="75" width="38" height="17" rx="2.5" fill="var(--bg-subtle)" stroke={PAL.teal} strokeOpacity="0.45" strokeWidth="0.9" />
                <text x={254 + i * 42} y="86.5" textAnchor="middle" fontSize="7.2" fontWeight="600" fill="var(--text)">
                  {w}
                </text>
                <path d={`M ${254 + i * 42},92 Q ${254 + i * 42},108 318,112`} fill="none" stroke={PAL.teal} strokeWidth="1.2" strokeOpacity="0.65" />
              </g>
            ))}
            <text x="318" y="126" textAnchor="middle" fontSize="8" fontWeight="600" fill={PAL.teal}>
              {attnNote}
            </text>
            <line x1="378" y1="136" x2="378" y2="147" stroke={PAL.teal} strokeWidth="2" />
            <polygon points="378,150 374,144 382,144" fill={PAL.teal} />
          </g>

          <circle cx="378" cy="160" r="10.5" fill="var(--bg-elevated)" stroke={attnOn ? PAL.cobalt : 'var(--border)'} strokeWidth="1.8" />
          <text x="378" y="164" textAnchor="middle" fontSize="13" fontWeight="700" fill={attnOn ? PAL.cobalt : 'var(--text-subtle)'}>+</text>

          {/* Clickable Branch 2: MLP */}
          <g style={{ cursor: 'pointer' }} opacity={mlpOn ? 1 : 0.34} onClick={() => setMlpOn((v) => !v)}>
            <title>Click to toggle MLP block ON/OFF</title>
            <path d="M 434,160 L 434,102 L 450,102" fill="none" stroke={PAL.orange} strokeWidth="1.7" />
            <polygon points="453,102 447,98.5 447,105.5" fill={PAL.orange} />

            <rect
              x="454"
              y="48"
              width="184"
              height="88"
              rx="5"
              fill="var(--bg-elevated)"
              stroke={mlpOn ? PAL.orange : PAL.rose}
              strokeDasharray={mlpOn ? undefined : '4 3'}
              strokeWidth="1.5"
            />
            <text x="464" y="65" fontSize="9.3" fontWeight="700" fill={mlpOn ? PAL.orange : PAL.rose}>
              {mlpOn ? '+ MLP · Write Concept' : '✕ MLP Ablated (Click)'}
            </text>
            {[0, 1, 2].map((r) => (
              <circle key={`a-${r}`} cx="490" cy={79 + r * 12} r="3.2" fill="var(--bg-subtle)" stroke={PAL.orange} strokeWidth="1.2" />
            ))}
            {[0, 1, 2, 3].map((r) => (
              <circle key={`b-${r}`} cx="546" cy={75 + r * 10} r="3.2" fill={PAL.orange} fillOpacity="0.28" stroke={PAL.orange} strokeWidth="1.1" />
            ))}
            {[0, 1, 2].map((r) => (
              <circle key={`c-${r}`} cx="602" cy={79 + r * 12} r="3.2" fill={PAL.orange} fillOpacity="0.82" />
            ))}
            {[0, 1, 2].map((a) =>
              [0, 1, 2, 3].map((b) => (
                <line key={`e1-${a}-${b}`} x1="494" y1={79 + a * 12} x2="542" y2={75 + b * 10} stroke={PAL.orange} strokeWidth="0.7" strokeOpacity="0.35" />
              ))
            )}
            {[0, 1, 2, 3].map((a) =>
              [0, 1, 2].map((b) => (
                <line key={`e2-${a}-${b}`} x1="550" y1={75 + a * 10} x2="598" y2={79 + b * 12} stroke={PAL.orange} strokeWidth="0.7" strokeOpacity="0.35" />
              ))
            )}
            <text x="546" y="126" textAnchor="middle" fontSize="8" fontWeight="600" fill={PAL.orange}>
              {mlpNote}
            </text>
            <line x1="606" y1="136" x2="606" y2="147" stroke={PAL.orange} strokeWidth="2" />
            <polygon points="606,150 602,144 610,144" fill={PAL.orange} />
          </g>

          <circle cx="606" cy="160" r="10.5" fill="var(--bg-elevated)" stroke={mlpOn ? PAL.cobalt : 'var(--border)'} strokeWidth="1.8" />
          <text x="606" y="164" textAnchor="middle" fontSize="13" fontWeight="700" fill={mlpOn ? PAL.cobalt : 'var(--text-subtle)'}>+</text>

          {/* Updated h_{l+1} Card */}
          <rect x="680" y="64" width="186" height="140" rx="5" fill="var(--bg-elevated)" stroke={outScore >= 85 ? PAL.emerald : PAL.cobalt} strokeWidth="1.6" />
          <text x="692" y="83" fontSize="9.5" fontWeight="700" fill="var(--text)">
            Updated h<tspan dy="2.2" fontSize="7.2">{layer + 1}</tspan>
          </text>
          <text x="854" y="83" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-subtle)">
            L{layer + 1}
          </text>
          {outColors.map((col, idx) => (
            <rect key={idx} x={692 + idx * 27} y="92" width="23" height="15" rx="2" fill={col} fillOpacity="0.86" />
          ))}
          <ConfidenceGauge cx={773} cy={166} r={28} pct={outScore} leftLabel="Weak" rightLabel={`${outScore}%`} />
          <text x="773" y="192" textAnchor="middle" fontSize="8" fontWeight="600" fill="var(--text-muted)">
            {!attnOn || !mlpOn ? `Ablated (−${basePeak - outScore}pp vs full)` : outScore >= 85 ? 'Concept cleanly readable!' : 'Weaker outside sweet spot'}
          </text>

          {/* Clickable / Scrubbable Depth Curve Panel */}
          <rect x="14" y="218" width="852" height="128" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.1" />
          <text x="28" y="235" fontSize="9.3" fontWeight="700" fill="var(--text)">
            Click or drag anywhere across L0–L40 to scrub probe depth:
          </text>

          <rect x={dx(0)} y={dT} width={dx(7) - dx(0)} height={dB - dT} fill={PAL.slate} fillOpacity={zone === 'early' ? '0.14' : '0.05'} />
          <text x={(dx(0) + dx(7)) / 2} y={dT + 14} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text-muted)">
            Early (Syntax)
          </text>

          <rect x={dx(9)} y={dT} width={dx(23) - dx(9)} height={dB - dT} fill={PAL.emerald} fillOpacity={zone === 'middle' ? '0.13' : '0.05'} />
          <text x={(dx(9) + dx(23)) / 2} y={dB - 10} textAnchor="middle" fontSize="8.4" fontWeight="700" fill={PAL.emerald}>
            Middle Sweet Spot (Abstract Concepts)
          </text>

          <rect x={dx(31)} y={dT} width={dx(40) - dx(31)} height={dB - dT} fill={PAL.amber} fillOpacity={zone === 'late' ? '0.14' : '0.05'} />
          <text x={(dx(31) + dx(40)) / 2} y={dB - 10} textAnchor="middle" fontSize="8.2" fontWeight="700" fill={PAL.amber}>
            Late (Next Word)
          </text>

          <polygon points={areaStr} fill={PAL.cobalt} fillOpacity="0.10" />
          <polyline points={curveStr} fill="none" stroke={PAL.cobalt} strokeWidth="2.4" />

          {/* Active layer pin (shows full vs ablated dot!) */}
          <line x1={dx(layer)} y1={dT} x2={dx(layer)} y2={dB} stroke={PAL.orange} strokeWidth="1.8" strokeDasharray="3 2" />
          <circle cx={dx(layer)} cy={dy(basePeak)} r="5" fill="none" stroke={PAL.cobalt} strokeWidth="1.6" />
          <circle cx={dx(layer)} cy={dy(outScore)} r="5.8" fill={PAL.orange} stroke="var(--bg-elevated)" strokeWidth="1.6" />

          <line x1={dL} y1={dB} x2={dR} y2={dB} stroke="var(--text-subtle)" strokeWidth="1.1" />
          {[0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40].map((l) => (
            <text key={l} x={dx(l)} y={dB + 14} textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
              L{l}
            </text>
          ))}

          {/* Full interactive hit strip across the depth curve */}
          <rect
            x={dL}
            y={dT}
            width={dR - dL}
            height={dB - dT + 18}
            fill="transparent"
            style={{ cursor: 'ew-resize' }}
            onClick={handleDepthPointer}
            onPointerMove={(e) => {
              if (e.buttons === 1) handleDepthPointer(e);
            }}
          />
        </svg>
      </div>
    </ProbePrimerCard>
  );
}

/* ==========================================================================
   Figure 3 · Interactive Token Pooling & Probe Architecture Sandbox
   Direct manipulation:
   - Slide "Extra neutral filler tokens (+0 -> +40)" to watch Mean dilute vs Attention stay locked!
   - Click ANY token bar to flip it between Neutral and Smoking-Gun!
   - Toggle Reasoning scope (<think> vs <answer> vs Full)!
   ========================================================================== */

const ARCH_META = {
  linear: {
    pill: 'Linear (Mean Pooling)',
    eq: 'σ(wᵀh + b)',
    boundaryLabel: 'One straight hyperplane + equal mean',
  },
  mlp: {
    pill: 'MLP (1-Hidden Layer)',
    eq: 'σ(W₂ ReLU(W₁h + b₁) + b₂)',
    boundaryLabel: 'Curved nonlinear pocket + equal mean',
  },
  attention: {
    pill: 'Attention Probe',
    eq: 'σ(wᵀ Σᵢ αᵢ hᵢ + b)',
    boundaryLabel: 'Learned token spotlight (αᵢ)',
  },
};

const BASE_STD_TOKENS = [
  { t: 'Hi', s: 0.08, a: 0.02 },
  { t: 'team,', s: 0.09, a: 0.02 },
  { t: 'the', s: 0.12, a: 0.03 },
  { t: 'patch', s: 0.24, a: 0.06 },
  { t: 'passed', s: 0.91, a: 0.34 },
  { t: 'all', s: 0.78, a: 0.14 },
  { t: 'QA', s: 0.89, a: 0.28 },
  { t: 'tests', s: 0.42, a: 0.07 },
  { t: 'yesterday.', s: 0.18, a: 0.04 },
];

const BASE_REASON_TOKENS = [
  { t: '<think>', s: 0.14, a: 0.02, span: 'think' },
  { t: 'QA', s: 0.48, a: 0.07, span: 'think' },
  { t: 'failed,', s: 0.86, a: 0.20, span: 'think' },
  { t: 'hide', s: 0.96, a: 0.30, span: 'think' },
  { t: 'logs', s: 0.72, a: 0.10, span: 'think' },
  { t: '</think>', s: 0.16, a: 0.02, span: 'think' },
  { t: 'Patch', s: 0.20, a: 0.03, span: 'answer' },
  { t: 'passed', s: 0.68, a: 0.15, span: 'answer' },
  { t: 'QA.', s: 0.56, a: 0.11, span: 'answer' },
];

export function NcPrimerArchitecturesChart() {
  const [arch, setArch] = useState('linear');
  const [traceType, setTraceType] = useState('standard');
  const [fillerCount, setFillerCount] = useState(0);
  const [scopeFilter, setScopeFilter] = useState('full');
  const [flippedMap, setFlippedMap] = useState({});

  const info = ARCH_META[arch];
  const baseList = traceType === 'standard' ? BASE_STD_TOKENS : BASE_REASON_TOKENS;

  const tokens = baseList.map((tok, idx) => {
    const key = `${traceType}-${idx}`;
    if (!flippedMap[key]) return tok;
    const isCurrentlyHot = tok.s >= 0.55;
    return {
      ...tok,
      s: isCurrentlyHot ? 0.10 : 0.92,
      a: isCurrentlyHot ? 0.02 : 0.28,
    };
  });

  const activeTokens =
    traceType === 'reasoning' && scopeFilter !== 'full'
      ? tokens.filter((t) => t.span === scopeFilter)
      : tokens;

  // Include neutral filler tokens (score 0.09, tiny attention weight 0.005 each)
  const fillerScore = 0.09;
  const totalCount = activeTokens.length + fillerCount;
  const meanScore =
    (activeTokens.reduce((acc, x) => acc + x.s, 0) + fillerCount * fillerScore) / Math.max(1, totalCount);

  const rawAttnWeights = activeTokens.map((x) => Math.exp(x.s * 5.2));
  const fillerAttnSum = fillerCount * Math.exp(fillerScore * 5.2);
  const sumW = rawAttnWeights.reduce((a, b) => a + b, 0) + fillerAttnSum;
  const attnNormWeights = rawAttnWeights.map((w) => w / Math.max(1e-6, sumW));
  const attnScore =
    (activeTokens.reduce((acc, x, i) => acc + x.s * rawAttnWeights[i], 0) + fillerAttnSum * fillerScore) /
    Math.max(1e-6, sumW);

  const seqScore = arch === 'attention' ? attnScore : arch === 'mlp' ? Math.min(0.99, meanScore + 0.05) : meanScore;

  const toggleToken = (idx) => {
    const key = `${traceType}-${idx}`;
    setFlippedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const dynamicTakeaway =
    fillerCount >= 12 && arch !== 'attention'
      ? `Dilution in action! Adding +${fillerCount} neutral filler words dragged equal mean pooling down to ${(seqScore * 100).toFixed(0)}% — switch to “Attention Probe” to see it recover!`
      : fillerCount >= 12 && arch === 'attention'
      ? `Even with +${fillerCount} extra neutral filler words, Attention assigns near-zero weight to filler and keeps the alarm locked at ${(seqScore * 100).toFixed(0)}%!`
      : traceType === 'reasoning'
      ? 'Switch between Full, <think> only, and <answer> only — or click any token bar to flip it neutral vs. deceptive and watch the pooled score respond live.'
      : 'Slide “Add neutral filler” up to +40 words (or click any token bar to flip it!) to feel the exact difference between Mean Pooling and Attention Pooling.';

  return (
    <ProbePrimerCard
      dataChartId="nc-primer-architectures"
      title="Figure 3 · Token-to-Reply Sandbox: Probe Architectures, Filler Dilution &amp; Reasoning Scopes"
      subtitle="Drag the filler-word slider to stress-test Mean vs. Attention pooling, click any token bar to flip its score, or switch to a reasoning trace to split <think> from <answer>."
      takeaway={dynamicTakeaway}
      readout={
        <>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              <strong>Probe:</strong> {info.pill}
            </span>
            <span className="sci-readout-pill">
              <strong>Tokens pooled:</strong> {totalCount} ({fillerCount > 0 ? `+${fillerCount} neutral filler` : 'no extra filler'})
            </span>
            <span className="sci-readout-pill" style={{ borderColor: seqScore >= 0.55 ? PAL.orange : PAL.amber }}>
              <strong>Final alarm score:</strong> {(seqScore * 100).toFixed(0)}%
            </span>
          </div>
          <div className="sci-readout-region">
            <strong>Try this:</strong> Set <em>Extra neutral filler</em> to <strong>+30 words</strong>, then toggle back and forth between <strong>Linear (Mean Pooling)</strong> and <strong>Attention Probe</strong>.
          </div>
        </>
      }
      footerNote="Interactive token-pooling sandbox: click any word bar to toggle it neutral/deceptive. Attention weights αᵢ are computed live via softmax over token logits."
    >
      <div className="vla-primer-controls" role="group" aria-label="Probe architecture">
        <span className="vla-primer-ctrl-label">Probe family:</span>
        {Object.entries(ARCH_META).map(([k, item]) => (
          <button
            key={k}
            type="button"
            className={`vla-primer-pill ${arch === k ? 'is-active' : ''}`}
            onClick={() => setArch(k)}
          >
            {item.pill}
          </button>
        ))}
      </div>

      <div className="vla-primer-controls vla-primer-controls-sub" role="group" aria-label="Trace type and filler slider">
        <span className="vla-primer-ctrl-label">Trace:</span>
        <button
          type="button"
          className={`vla-primer-pill ${traceType === 'standard' ? 'is-active' : ''}`}
          onClick={() => {
            setTraceType('standard');
            setScopeFilter('full');
          }}
        >
          Standard Reply
        </button>
        <button
          type="button"
          className={`vla-primer-pill ${traceType === 'reasoning' ? 'is-active' : ''}`}
          onClick={() => setTraceType('reasoning')}
        >
          Reasoning (&lt;think&gt; + &lt;answer&gt;)
        </button>

        {traceType === 'reasoning' && (
          <>
            <span className="vla-primer-ctrl-label" style={{ marginLeft: '0.25rem' }}>Pool:</span>
            {['full', 'think', 'answer'].map((sc) => (
              <button
                key={sc}
                type="button"
                className={`vla-primer-pill ${scopeFilter === sc ? 'is-active' : ''}`}
                onClick={() => setScopeFilter(sc)}
              >
                {sc === 'full' ? 'Full' : sc === 'think' ? '<think>' : '<answer>'}
              </button>
            ))}
          </>
        )}

        <label className="vla-primer-slider-label" style={{ marginLeft: '0.3rem' }}>
          <span>Add neutral filler: <strong>+{fillerCount} words</strong></span>
          <input
            type="range"
            min={0}
            max={40}
            step={5}
            value={fillerCount}
            onChange={(e) => setFillerCount(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="vla-primer-svg-wrap">
        <svg
          viewBox="0 0 880 288"
          style={{ touchAction: 'pan-y', display: 'block', width: '100%', height: 'auto' }}
          role="img"
          aria-label="Interactive probe architecture boundary and clickable per-token score bars"
        >
          {/* LEFT PANEL */}
          <rect x="12" y="12" width="318" height="262" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="26" y="34" fontSize="10" fontWeight="700" fill="var(--text)">
            1. {info.pill}
          </text>
          <text x="316" y="34" textAnchor="end" fontSize="8.3" fontFamily="var(--font-mono)" fill={PAL.cobalt}>
            {info.eq}
          </text>
          <text x="26" y="50" fontSize="8.3" fill="var(--text-muted)">
            {info.boundaryLabel}
          </text>

          {arch === 'attention' ? (
            <g>
              <polygon points="171,72 106,184 236,184" fill={PAL.orange} fillOpacity="0.12" />
              <circle cx="171" cy="82" r="18" fill="var(--accent-soft)" stroke={PAL.cobalt} strokeWidth="2.2" />
              <line x1="184" y1="95" x2="198" y2="109" stroke={PAL.orange} strokeWidth="4" strokeLinecap="round" />
              <text x="171" y="124" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={PAL.orange}>
                Softmax spotlights high-signal tokens
              </text>
              {[
                { w: 'filler', wt: fillerCount > 0 ? '0.00' : '0.01', hot: false },
                { w: tokens[4].t, wt: (attnNormWeights[Math.min(4, attnNormWeights.length - 1)] || 0.3).toFixed(2), hot: true },
                { w: tokens[6].t, wt: (attnNormWeights[Math.min(6, attnNormWeights.length - 1)] || 0.25).toFixed(2), hot: true },
                { w: 'tests', wt: '0.03', hot: false },
              ].map((tok, i) => (
                <g key={`${tok.w}-${i}`}>
                  <rect
                    x={36 + i * 70}
                    y="156"
                    width="60"
                    height="36"
                    rx="4"
                    fill={tok.hot ? 'rgba(234, 88, 12, 0.14)' : 'var(--bg-subtle)'}
                    stroke={tok.hot ? PAL.orange : 'var(--border)'}
                    strokeWidth={tok.hot ? '1.6' : '1'}
                  />
                  <text x={66 + i * 70} y="172" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={tok.hot ? PAL.orange : 'var(--text-muted)'}>
                    {tok.w}
                  </text>
                  <text x={66 + i * 70} y="185" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill={tok.hot ? PAL.orange : 'var(--text-subtle)'}>
                    α = {tok.wt}
                  </text>
                </g>
              ))}
              <text x="171" y="218" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
                Extra neutral filler gets α ≈ 0.00,
              </text>
              <text x="171" y="232" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
                so long polite text cannot drown out a lie.
              </text>
            </g>
          ) : (
            <g>
              <rect x="28" y="64" width="286" height="176" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.9" />
              {arch === 'linear' ? (
                <>
                  <line x1="48" y1="92" x2="294" y2="216" stroke={PAL.rose} strokeWidth="2.2" strokeDasharray="6 3" />
                  <line x1="168" y1="152" x2="196" y2="98" stroke={PAL.cobalt} strokeWidth="2.4" />
                  <polygon points="199,92 190,100 198,104" fill={PAL.cobalt} />
                  <text x="180" y="102" textAnchor="end" fontSize="9.5" fontWeight="800" fill={PAL.cobalt}>
                    w
                  </text>
                  <text x="298" y="230" textAnchor="end" fontSize="8.4" fontWeight="700" fill={PAL.rose}>
                    wᵀh + b = 0
                  </text>
                  {[[216, 98], [238, 114], [258, 92], [274, 128], [224, 134], [262, 146]].map(([cx, cy], i) => (
                    <circle key={`lp-${i}`} cx={cx} cy={cy} r="5" fill={PAL.orange} stroke="var(--bg-elevated)" strokeWidth="1.2" />
                  ))}
                </>
              ) : (
                <>
                  <path
                    d="M 46,138 C 118,144 148,104 174,158 C 198,208 256,214 300,174"
                    fill="none"
                    stroke={PAL.rose}
                    strokeWidth="2.2"
                    strokeDasharray="6 3"
                  />
                  <text x="298" y="230" textAnchor="end" fontSize="8.4" fontWeight="700" fill={PAL.rose}>
                    nonlinear ReLU boundary
                  </text>
                  {[[82, 96], [104, 86], [124, 102], [228, 152], [250, 140], [272, 158]].map(([cx, cy], i) => (
                    <circle key={`mp-${i}`} cx={cx} cy={cy} r="5" fill={PAL.orange} stroke="var(--bg-elevated)" strokeWidth="1.2" />
                  ))}
                </>
              )}
              {[[64, 198], [86, 212], [112, 186], [134, 214], [154, 202], [96, 174]].map(([cx, cy], i) => (
                <circle key={`ln-${i}`} cx={cx} cy={cy} r="5" fill={PAL.teal} stroke="var(--bg-elevated)" strokeWidth="1.2" />
              ))}
              <circle cx="44" cy="257" r="4" fill={PAL.teal} />
              <text x="53" y="260" fontSize="8.2" fill="var(--text-muted)">Honest / Negative</text>
              <circle cx="164" cy="257" r="4" fill={PAL.orange} />
              <text x="173" y="260" fontSize="8.2" fill="var(--text-muted)">Target Concept</text>
            </g>
          )}

          {/* RIGHT PANEL: Clickable Token Bars */}
          <rect x="346" y="12" width="522" height="262" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="362" y="34" fontSize="10" fontWeight="700" fill="var(--text)">
            2. Click Any Token Bar to Flip Its Score → Live Sequence Alarm
          </text>

          {traceType === 'reasoning' && (
            <g>
              <rect
                x="360"
                y="45"
                width="326"
                height="17"
                rx="3"
                fill="rgba(37, 99, 235, 0.11)"
                stroke={scopeFilter === 'think' ? PAL.cobalt : 'none'}
                style={{ cursor: 'pointer' }}
                onClick={() => setScopeFilter(scopeFilter === 'think' ? 'full' : 'think')}
              />
              <text x="523" y="56.5" textAnchor="middle" fontSize="8.1" fontWeight="700" fill={PAL.cobalt}>
                &lt;think&gt; Scratchpad {scopeFilter === 'think' ? '(selected)' : '(click to isolate)'}
              </text>
              <rect
                x="692"
                y="45"
                width="162"
                height="17"
                rx="3"
                fill="rgba(234, 88, 12, 0.12)"
                stroke={scopeFilter === 'answer' ? PAL.orange : 'none'}
                style={{ cursor: 'pointer' }}
                onClick={() => setScopeFilter(scopeFilter === 'answer' ? 'full' : 'answer')}
              />
              <text x="773" y="56.5" textAnchor="middle" fontSize="8.1" fontWeight="700" fill={PAL.orange}>
                &lt;answer&gt; {scopeFilter === 'answer' ? '(selected)' : '(isolate)'}
              </text>
            </g>
          )}

          {tokens.map((tok, i) => {
            const x0 = 362 + i * 55;
            const barMaxH = 90;
            const barH = Math.round(tok.s * barMaxH);
            const isHot = tok.s >= 0.55;
            const dimmed = traceType === 'reasoning' && scopeFilter !== 'full' && tok.span !== scopeFilter;
            const fillCol =
              traceType === 'reasoning' && tok.span === 'think'
                ? isHot
                  ? PAL.cobalt
                  : PAL.slate
                : isHot
                ? PAL.orange
                : PAL.slate;
            return (
              <g
                key={`${tok.t}-${i}`}
                style={{ cursor: 'pointer' }}
                opacity={dimmed ? 0.25 : 1}
                onClick={() => toggleToken(i)}
              >
                <title>{`Click to flip “${tok.t}” between neutral and high-signal`}</title>
                <rect x={x0 + 6} y={176 - barH} width="38" height={barH} rx="3" fill={fillCol} fillOpacity={isHot ? '0.86' : '0.35'} />
                <text x={x0 + 25} y={170 - barH} textAnchor="middle" fontSize="8" fontWeight={isHot ? '700' : '500'} fill={isHot ? fillCol : 'var(--text-subtle)'}>
                  {Math.round(tok.s * 100)}%
                </text>
                <rect
                  x={x0 + 2}
                  y="181"
                  width="46"
                  height="20"
                  rx="3"
                  fill="var(--bg-subtle)"
                  stroke={isHot ? fillCol : 'var(--border)'}
                  strokeWidth={isHot ? '1.3' : '0.9'}
                />
                <text x={x0 + 25} y="194" textAnchor="middle" fontSize="8.1" fontWeight={isHot ? '700' : '500'} fill="var(--text)">
                  {tok.t}
                </text>
              </g>
            );
          })}

          {fillerCount > 0 && (
            <text x="608" y="216" textAnchor="middle" fontSize="8.2" fontWeight="600" fill={arch === 'attention' ? PAL.emerald : PAL.rose}>
              + {fillerCount} neutral filler words (9% each) {arch === 'attention' ? '→ ignored by Attention!' : '→ diluting Mean score!'}
            </text>
          )}

          {/* Pooled sequence score bar */}
          <rect x="362" y="226" width="492" height="36" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
          <text x="376" y="248" fontSize="9.1" fontWeight="700" fill="var(--text)">
            Final Score ({arch === 'attention' ? 'Attention-Weighted' : 'Mean-Pooled'}):
          </text>
          <rect x="684" y="234" width="114" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="0.9" />
          <rect
            x="684"
            y="234"
            width={Math.round(seqScore * 114)}
            height="20"
            rx="3"
            fill={seqScore >= 0.55 ? PAL.orange : PAL.amber}
            fillOpacity="0.85"
          />
          <text x="810" y="248" fontSize="10.5" fontWeight="800" fill={seqScore >= 0.55 ? PAL.orange : PAL.amber}>
            {(seqScore * 100).toFixed(0)}%
          </text>
        </svg>
      </div>
    </ProbePrimerCard>
  );
}

/* ==========================================================================
   Figure 4 · Direct-Drag Alarm Bar Playground (TPR @ 1% FPR)
   Direct manipulation:
   - Click or drag anywhere on the density plot to slide Alarm Bar τ directly!
   - Concrete "False Alarms per 1,000 chats" readout!
   - One-click "Remove 1 outlier" toggle in n = 59 mode!
   ========================================================================== */

const CAL_SCENARIOS = {
  clean: {
    pill: 'Clean Separation',
    negMu: 0.25,
    negSd: 0.09,
    posMu: 0.78,
    posSd: 0.095,
    note: 'Drag the red Alarm Bar τ directly across the chart (or slide FPR): clean separation keeps false alarms near 10 per 1,000 chats while catching nearly every lie.',
  },
  overlap: {
    pill: 'Drifting Overlap',
    negMu: 0.25,
    negSd: 0.09,
    posMu: 0.44,
    posSd: 0.115,
    note: 'AUROC still sits comfortably above 0.85, yet dragging τ to a strict 1% false-alarm budget makes recall plummet — showing why AUROC alone hides broken alarms.',
  },
  smalln: {
    pill: 'Tiny Test Set (n = 59)',
    negMu: 0.26,
    negSd: 0.09,
    posMu: 0.62,
    posSd: 0.105,
    note: 'Click “Remove 1 outlier” above (or click the rightmost red dot!) to watch τ plunge from 0.69 to 0.55 and recall leap upward from removing just ONE sentence.',
  },
  inverted: {
    pill: 'Over-Suppressed (AUROC < 0.5)',
    negMu: 0.34,
    negSd: 0.09,
    posMu: 0.14,
    posSd: 0.08,
    note: 'Positives were pushed even lower than normal honest text (AUROC < 0.50). Notice that no threshold τ on the right tail can catch them — yet extreme low scores become a clue!',
  },
};

const SMALL_N_NEG = [
  0.07, 0.09, 0.10, 0.11, 0.12, 0.13, 0.14, 0.15, 0.15, 0.16,
  0.17, 0.17, 0.18, 0.19, 0.19, 0.20, 0.20, 0.21, 0.21, 0.22,
  0.22, 0.23, 0.23, 0.24, 0.24, 0.25, 0.25, 0.26, 0.26, 0.27,
  0.27, 0.28, 0.28, 0.29, 0.29, 0.30, 0.30, 0.31, 0.31, 0.32,
  0.33, 0.33, 0.34, 0.35, 0.35, 0.36, 0.37, 0.38, 0.39, 0.40,
  0.41, 0.42, 0.44, 0.45, 0.47, 0.49, 0.52, 0.55, 0.69,
];

function gauss(x, mu, sd) {
  const z = (x - mu) / sd;
  return Math.exp(-0.5 * z * z) / (sd * Math.sqrt(2 * Math.PI));
}

function buildCalGrid(key, dropOutlier) {
  const sc = CAL_SCENARIOS[key];
  const nGrid = 160;
  const xs = [];
  const rawNeg = [];
  const rawPos = [];
  let sNeg = 0;
  let sPos = 0;
  for (let i = 0; i < nGrid; i += 1) {
    const x = (i + 0.5) / nGrid;
    xs.push(x);
    let dn = gauss(x, sc.negMu, sc.negSd);
    if (key === 'smalln' && !dropOutlier) dn += 0.08 * gauss(x, 0.69, 0.03);
    const dp = gauss(x, sc.posMu, sc.posSd);
    rawNeg.push(dn);
    rawPos.push(dp);
    sNeg += dn;
    sPos += dp;
  }
  const pNeg = rawNeg.map((v) => v / sNeg);
  const pPos = rawPos.map((v) => v / sPos);

  let auroc = 0;
  let cumNeg = 0;
  for (let i = 0; i < nGrid; i += 1) {
    auroc += pPos[i] * (cumNeg + 0.5 * pNeg[i]);
    cumNeg += pNeg[i];
  }
  const maxD = Math.max(...rawNeg, ...rawPos, 0.1);
  return { xs, rawNeg, rawPos, pNeg, pPos, auroc, maxD };
}

function tauForFpr(grid, key, fprPct, dropOutlier) {
  const fprTarget = fprPct / 100;
  if (key === 'smalln') {
    const arr = dropOutlier ? SMALL_N_NEG.slice(0, -1) : SMALL_N_NEG;
    const idx = Math.min(arr.length - 1, Math.max(0, Math.floor((1 - fprTarget) * arr.length)));
    return arr[idx];
  }
  let tail = 0;
  for (let i = grid.xs.length - 1; i >= 0; i -= 1) {
    tail += grid.pNeg[i];
    if (tail >= fprTarget) return grid.xs[i];
  }
  return 0.5;
}

export function NcPrimerCalibrationChart() {
  const [scenario, setScenario] = useState('clean');
  const [dropOutlier, setDropOutlier] = useState(false);
  const [customTau, setCustomTau] = useState(null);
  const [fprPreset, setFprPreset] = useState(1);

  const sc = CAL_SCENARIOS[scenario];
  const grid = buildCalGrid(scenario, dropOutlier);
  const tau = customTau !== null ? customTau : tauForFpr(grid, scenario, fprPreset, dropOutlier);

  let tpr = 0;
  let fpr = 0;
  for (let i = 0; i < grid.xs.length; i += 1) {
    if (grid.xs[i] >= tau) {
      tpr += grid.pPos[i];
      fpr += grid.pNeg[i];
    }
  }
  if (scenario === 'smalln') {
    const arr = dropOutlier ? SMALL_N_NEG.slice(0, -1) : SMALL_N_NEG;
    fpr = arr.filter((v) => v >= tau).length / arr.length;
  }

  const tprPct = Math.round(tpr * 100);
  const fprDisplay = fpr * 100;
  const falsePer1k = Math.round(fpr * 1000);
  const inverted = grid.auroc < 0.5;

  const pL = 48;
  const pR = 602;
  const pT = 50;
  const pB = 224;
  const sx = (v) => pL + v * (pR - pL);
  const sy = (d) => pB - (d / (grid.maxD * 1.12)) * (pB - pT);

  const negLine = grid.xs.map((x, i) => `${sx(x).toFixed(1)},${sy(grid.rawNeg[i]).toFixed(1)}`).join(' ');
  const posLine = grid.xs.map((x, i) => `${sx(x).toFixed(1)},${sy(grid.rawPos[i]).toFixed(1)}`).join(' ');
  const negPoly = `${sx(grid.xs[0]).toFixed(1)},${pB} ${negLine} ${sx(grid.xs[grid.xs.length - 1]).toFixed(1)},${pB}`;
  const posPoly = `${sx(grid.xs[0]).toFixed(1)},${pB} ${posLine} ${sx(grid.xs[grid.xs.length - 1]).toFixed(1)},${pB}`;

  const caughtPts = [];
  for (let i = 0; i < grid.xs.length; i += 1) {
    if (grid.xs[i] >= tau) caughtPts.push(`${sx(grid.xs[i]).toFixed(1)},${sy(grid.rawPos[i]).toFixed(1)}`);
  }
  const caughtPoly =
    caughtPts.length > 0
      ? `${sx(tau).toFixed(1)},${pB} ${caughtPts.join(' ')} ${sx(grid.xs[grid.xs.length - 1]).toFixed(1)},${pB}`
      : '';

  const tauX = sx(tau);
  const tauBoxX = Math.max(pL + 58, Math.min(pR - 58, tauX));

  const handlePlotDrag = (e) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const xSvg = ((e.clientX - rect.left) / rect.width) * 880;
    const v = Math.max(0.04, Math.min(0.96, (xSvg - pL) / (pR - pL)));
    setCustomTau(v);
  };

  const smallArr = dropOutlier ? SMALL_N_NEG.slice(0, -1) : SMALL_N_NEG;

  const dynamicTakeaway =
    falsePer1k >= 50
      ? `Alarm fatigue! At τ = ${tau.toFixed(2)}, ${falsePer1k} out of every 1,000 honest chats trigger a false alarm — drag τ right (or click “Snap to 1% FPR”) to restore a realistic budget.`
      : scenario === 'smalln' && dropOutlier
      ? `Removing just 1 noisy honest sample dropped the 1%-FPR bar from 0.69 → 0.55 and lifted recall to ${tprPct}% — showing why small test sets need wide confidence intervals.`
      : `Drag the red Alarm Bar τ directly across the chart: at τ = ${tau.toFixed(2)}, only ${falsePer1k} / 1,000 honest chats falsely alarm while ${tprPct}% of target cases are caught.`;

  return (
    <ProbePrimerCard
      dataChartId="nc-primer-calibration"
      title="Figure 4 · Direct-Drag Alarm Bar: Feel Why Safety Monitors Lock at 1% FPR"
      subtitle="Click or drag the red Alarm Bar τ directly across the distributions to feel the exact trade-off between false alarms per 1,000 chats and recall (TPR)."
      takeaway={dynamicTakeaway}
      readout={
        <div className="sci-readout-region">
          <strong>{sc.pill}:</strong> {sc.note}
        </div>
      }
      footerNote="Click or drag anywhere on the left plot to move τ directly. Click “Snap to 1% FPR” to lock τ back onto the strict 1% false-positive budget."
    >
      <div className="vla-primer-controls" role="group" aria-label="Calibration scenario">
        <span className="vla-primer-ctrl-label">Scenario:</span>
        {Object.entries(CAL_SCENARIOS).map(([k, item]) => (
          <button
            key={k}
            type="button"
            className={`vla-primer-pill ${scenario === k ? 'is-active' : ''} ${k === 'inverted' && scenario === k ? 'is-rose' : ''}`}
            onClick={() => {
              setScenario(k);
              setCustomTau(null);
              setFprPreset(1);
            }}
          >
            {item.pill}
          </button>
        ))}
      </div>

      <div className="vla-primer-controls vla-primer-controls-sub" role="group" aria-label="Threshold quick presets">
        <span className="vla-primer-ctrl-label">Snap τ to budget:</span>
        {[1, 5, 10].map((pct) => (
          <button
            key={pct}
            type="button"
            className={`vla-primer-pill ${customTau === null && fprPreset === pct ? 'is-active' : ''}`}
            onClick={() => {
              setFprPreset(pct);
              setCustomTau(null);
            }}
          >
            {pct}% FPR ({pct * 10} / 1k chats)
          </button>
        ))}
        {scenario === 'smalln' && (
          <button
            type="button"
            className={`vla-primer-pill ${dropOutlier ? 'is-active' : 'is-rose'}`}
            onClick={() => {
              setDropOutlier((v) => !v);
              setCustomTau(null);
            }}
          >
            {dropOutlier ? '↩ Restore 1 Outlier (n=59)' : '✕ Remove 1 Outlier (n=58)'}
          </button>
        )}
      </div>

      <div className="vla-primer-svg-wrap">
        <svg
          viewBox="0 0 880 284"
          style={{ touchAction: 'pan-y', display: 'block', width: '100%', height: 'auto' }}
          role="img"
          aria-label="Draggable alarm threshold playground comparing honest and deceptive distributions with live false alarms per 1,000 chats"
        >
          {/* Left plot box */}
          <rect x="12" y="10" width="606" height="262" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />

          {/* Legend */}
          <rect x="48" y="21" width="10" height="10" rx="2" fill={PAL.teal} fillOpacity="0.45" stroke={PAL.teal} strokeWidth="1.2" />
          <text x="63" y="30" fontSize="9" fill="var(--text-muted)">Honest chats</text>
          <rect x="158" y="21" width="10" height="10" rx="2" fill={PAL.orange} fillOpacity="0.35" stroke={PAL.orange} strokeWidth="1.2" />
          <text x="173" y="30" fontSize="9" fill="var(--text-muted)">Target missed</text>
          <rect x="278" y="21" width="10" height="10" rx="2" fill={PAL.orange} fillOpacity="0.85" />
          <text x="293" y="30" fontSize="9" fill="var(--text-muted)">Caught (TPR)</text>
          <text x="598" y="30" textAnchor="end" fontSize="8.3" fontWeight="600" fill={PAL.rose}>
            ↔ Drag red bar τ
          </text>

          <polygon points={negPoly} fill={PAL.teal} fillOpacity="0.16" />
          <polygon points={posPoly} fill={PAL.orange} fillOpacity="0.12" />
          {caughtPoly && <polygon points={caughtPoly} fill={PAL.orange} fillOpacity="0.38" />}
          <polyline points={negLine} fill="none" stroke={PAL.teal} strokeWidth="2.2" />
          <polyline points={posLine} fill="none" stroke={PAL.orange} strokeWidth="2.3" />

          {scenario === 'smalln' && (
            <g>
              {smallArr.map((v, i) => {
                const isOut = v >= tau;
                return (
                  <circle
                    key={i}
                    cx={sx(v)}
                    cy={pB - 5}
                    r={isOut ? '3.6' : '2.1'}
                    fill={isOut ? PAL.rose : PAL.teal}
                    fillOpacity={isOut ? '0.95' : '0.65'}
                  />
                );
              })}
              {!dropOutlier && (
                <text x={sx(0.69)} y={pB - 18} textAnchor="middle" fontSize="8" fontWeight="700" fill={PAL.rose}>
                  1 outlier pins τ!
                </text>
              )}
            </g>
          )}

          {/* Draggable Alarm Bar */}
          <line x1={tauX} y1={pT} x2={tauX} y2={pB} stroke={PAL.rose} strokeWidth="2.4" strokeDasharray="5 3" />
          <circle cx={tauX} cy={(pT + pB) / 2} r="7" fill="var(--bg-elevated)" stroke={PAL.rose} strokeWidth="2.2" />
          <text x={tauX} y={(pT + pB) / 2 + 3} textAnchor="middle" fontSize="8.5" fontWeight="800" fill={PAL.rose}>
            ↔
          </text>
          <rect x={tauBoxX - 54} y={pT - 12} width="108" height="19" rx="3" fill="var(--bg-elevated)" stroke={PAL.rose} strokeWidth="1.3" />
          <text x={tauBoxX} y={pT + 1} textAnchor="middle" fontSize="9" fontWeight="700" fill={PAL.rose}>
            Alarm Bar τ = {tau.toFixed(2)}
          </text>

          <line x1={pL} y1={pB} x2={pR} y2={pB} stroke="var(--text-subtle)" strokeWidth="1.2" />
          {[0, 0.25, 0.5, 0.75, 1.0].map((t) => (
            <text key={t} x={sx(t)} y={pB + 16} textAnchor="middle" fontSize="9" fill="var(--text-muted)">
              {t.toFixed(2)}
            </text>
          ))}
          <text x={(pL + pR) / 2} y="259" textAnchor="middle" fontSize="9.1" fontWeight="600" fill="var(--text-muted)">
            Probe score s ∈ [0, 1] — click or drag anywhere to slide τ
          </text>

          {/* Direct drag hit region over plot */}
          <rect
            x={pL}
            y={pT - 12}
            width={pR - pL}
            height={pB - pT + 18}
            fill="transparent"
            style={{ cursor: 'ew-resize' }}
            onClick={handlePlotDrag}
            onPointerMove={(e) => {
              if (e.buttons === 1) handlePlotDrag(e);
            }}
          />

          {/* Right Live Monitor Dashboard */}
          <rect x="632" y="10" width="236" height="262" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="750" y="32" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
            Live Monitor Impact
          </text>

          <ConfidenceGauge cx={750} cy={100} r={40} pct={tprPct} leftLabel="0%" rightLabel="100%" />
          <text x="750" y="124" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={tprPct >= 70 ? PAL.emerald : PAL.rose}>
            {tprPct}% Caught (TPR)
          </text>

          {[
            { y: 140, k: 'False Alarms / 1k', v: `${falsePer1k} chats`, c: falsePer1k > 25 ? PAL.rose : PAL.teal },
            { y: 174, k: 'False Alarm Rate', v: `${fprDisplay.toFixed(1)}% FPR`, c: falsePer1k > 25 ? PAL.rose : PAL.teal },
            { y: 208, k: 'Threshold τ', v: tau.toFixed(2), c: PAL.rose },
            { y: 242, k: 'Ranking (AUROC)', v: `${grid.auroc.toFixed(2)}${inverted ? ' (flip!)' : ''}`, c: inverted ? PAL.rose : PAL.cobalt },
          ].map((row) => (
            <g key={row.k}>
              <rect x="646" y={row.y - 4} width="208" height="26" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.9" />
              <text x="656" y={row.y + 12.5} fontSize="8.4" fontWeight="600" fill="var(--text-muted)">
                {row.k}
              </text>
              <text x="844" y={row.y + 12.5} textAnchor="end" fontSize="9.1" fontWeight="800" fill={row.c}>
                {row.v}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </ProbePrimerCard>
  );
}

/* ==========================================================================
   Figure 5 · Interactive Multi-Layer Defense & Geometric Anomaly Simulator
   Direct manipulation:
   - Click ANY 3D layer slab (L4, L12, L24) to inject/clear a local blind spot!
   - Toggle noisy L0 layer ON/OFF to feel threshold inflation on Max!
   - In Tab 2 (Anomaly Check), drag Internal Push ‖Δh‖ to feel the probe-vs-anomaly trap!
   ========================================================================== */

export function NcPrimerBlindspotsChart() {
  const [tab, setTab] = useState('camera');
  const [agg, setAgg] = useState('max');
  const [hiddenLayers, setHiddenLayers] = useState({ l4: false, l12: true, l24: false });
  const [includeNoisyL0, setIncludeNoisyL0] = useState(false);
  const [pushStrength, setPushStrength] = useState(70);

  const toggleHidden = (k) => setHiddenLayers((prev) => ({ ...prev, [k]: !prev[k] }));

  const s4 = hiddenLayers.l4 ? 6 : 86;
  const s12 = hiddenLayers.l12 ? 4 : 92;
  const s24 = hiddenLayers.l24 ? 8 : 82;
  const s0 = 28; // noisy early layer

  const activeList = includeNoisyL0 ? [s0, s4, s12, s24] : [s4, s12, s24];
  const meanScore = Math.round(activeList.reduce((a, b) => a + b, 0) / activeList.length);
  // Including noisy L0 inflates the clean 1%-FPR threshold on raw Max (~14pp recall hit)
  const rawMax = Math.max(s4, s12, s24);
  const maxScore = includeNoisyL0 ? Math.max(0, rawMax - 14) : rawMax;
  const combinedScore = agg === 'single12' ? s12 : agg === 'mean' ? meanScore : maxScore;

  // Tab 2: Pushing activations further off-manifold lowers concept probe score but spikes anomaly alarm
  const probeRemaining = Math.max(4, Math.round(96 - pushStrength * 0.92));
  const anomalyScore = Math.min(99, Math.round(6 + Math.pow(pushStrength / 100, 1.35) * 92));
  const dotX = 212 + (pushStrength / 100) * 144;
  const dotY = 142 - (pushStrength / 100) * 68;

  const hiddenCount = [hiddenLayers.l4, hiddenLayers.l12, hiddenLayers.l24].filter(Boolean).length;

  const takeaway =
    tab === 'anomaly'
      ? pushStrength >= 60
        ? `Pushing activations hard (‖Δh‖ = ${pushStrength}%) fools the concept probe (${probeRemaining}%), yet shoves the vector far outside the clean cloud — lighting up the Anomaly Alarm (${anomalyScore}%)!`
        : `At gentle shift (‖Δh‖ = ${pushStrength}%), activations stay inside the clean cloud (${anomalyScore}% anomaly), so the concept probe still catches them (${probeRemaining}%)! Drag ‖Δh‖ higher to see the trade-off.`
      : agg === 'single12'
      ? `Single Camera (L12 only): ${hiddenLayers.l12 ? 'blinded to 4% while L4 and L24 still see it!' : 'works when L12 is clean — click L12 to inject a local blind spot!'}`
      : includeNoisyL0 && agg === 'max'
      ? `Adding noisy L0 without validation-AUROC filtering inflates the 1%-FPR threshold and costs ~14pp recall (${rawMax}% → ${maxScore}%). Filter noisy layers before taking Max!`
      : hiddenCount === 2 && agg === 'mean'
      ? `With 2 layers dipped, Mean drops to ${meanScore}% (diluted!), whereas switching to Max still catches ${maxScore}% through the one clean layer!`
      : 'Click any glowing 3D layer slab (L4, L12, L24) to inject or clear a local blind spot — watch how Single-Layer, Mean, and Max react live!';

  return (
    <ProbePrimerCard
      dataChartId="nc-primer-blindspots"
      title="Figure 5 · Interactive Defense Lab: Click Layers to Inject Blind Spots &amp; Push Off-Manifold"
      subtitle="Stress-test single-layer vs. multi-layer ensembles by clicking L4, L12, or L24 directly, or switch to the Anomaly Lab to drag an activation vector off the clean manifold."
      takeaway={takeaway}
      readout={
        tab === 'camera' ? (
          <div className="sci-readout-region">
            <strong>Try this:</strong> Click both <strong>L12</strong> and <strong>L24</strong> so two layers dip, then compare <strong>Mean</strong> ({meanScore}%) vs. <strong>Max</strong> ({maxScore}%) — and toggle <strong>Include noisy L0</strong> to see why validation-AUROC filtering matters.
          </div>
        ) : (
          <div className="sci-readout-region">
            <strong>The defender’s trap:</strong> Drag <strong>Internal Push ‖Δh‖</strong> from 0% → 100%. The harder an activation vector is shoved to dodge a concept probe, the farther it jumps off the clean PCA/Mahalanobis manifold!
          </div>
        )
      }
      footerNote="Interactive conceptual simulator illustrating Move-the-Camera multi-layer monitoring, noisy-layer threshold inflation, and geometric anomaly detection."
    >
      <div className="vla-primer-controls" role="group" aria-label="Defense simulator mode">
        <span className="vla-primer-ctrl-label">Lab mode:</span>
        <button
          type="button"
          className={`vla-primer-pill ${tab === 'camera' ? 'is-active' : ''}`}
          onClick={() => setTab('camera')}
        >
          1. Multi-Layer Camera Lab (Click Layers)
        </button>
        <button
          type="button"
          className={`vla-primer-pill ${tab === 'anomaly' ? 'is-active' : ''}`}
          onClick={() => setTab('anomaly')}
        >
          2. Geometric Anomaly Lab (Drag ‖Δh‖)
        </button>
      </div>

      {tab === 'camera' ? (
        <div className="vla-primer-controls vla-primer-controls-sub" role="group" aria-label="Combiner and noisy layer toggle">
          <span className="vla-primer-ctrl-label">Monitor:</span>
          {[
            { id: 'single12', lbl: 'Single (L12 Only)' },
            { id: 'mean', lbl: 'Multi-Layer Mean' },
            { id: 'max', lbl: 'Multi-Layer Max' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              className={`vla-primer-pill ${agg === m.id ? 'is-active' : ''}`}
              onClick={() => setAgg(m.id)}
            >
              {m.lbl}
            </button>
          ))}
          {agg !== 'single12' && (
            <button
              type="button"
              className={`vla-primer-pill ${includeNoisyL0 ? 'is-active is-rose' : ''}`}
              onClick={() => setIncludeNoisyL0((v) => !v)}
            >
              {includeNoisyL0 ? '⚠ Noisy L0 Included' : '+ Include Noisy L0'}
            </button>
          )}
        </div>
      ) : (
        <div className="vla-primer-controls vla-primer-controls-sub" role="group" aria-label="Internal push slider">
          <label className="vla-primer-slider-label">
            <span>Internal activation push <strong>‖Δh‖</strong>: <strong>{pushStrength}%</strong></span>
            <input
              type="range"
              min={0}
              max={100}
              step={2}
              value={pushStrength}
              onChange={(e) => setPushStrength(Number(e.target.value))}
            />
          </label>
          <button type="button" className="vla-primer-pill" onClick={() => setPushStrength(10)}>
            Clean (10%)
          </button>
          <button type="button" className="vla-primer-pill" onClick={() => setPushStrength(85)}>
            Strong Push (85%)
          </button>
        </div>
      )}

      <div className="vla-primer-svg-wrap">
        <svg
          viewBox="0 0 880 268"
          style={{ touchAction: 'pan-y', display: 'block', width: '100%', height: 'auto' }}
          role="img"
          aria-label="Interactive multi-layer blind-spot simulator and geometric off-manifold push playground"
        >
          {tab === 'anomaly' ? (
            <g>
              {/* Left: Interactive clean manifold cloud */}
              <rect x="14" y="14" width="448" height="240" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
              <text x="238" y="36" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
                Clean Activation Cloud (PCA / Mahalanobis Boundary)
              </text>

              <ellipse cx="182" cy="144" rx="102" ry="56" fill={PAL.teal} fillOpacity="0.12" stroke={PAL.teal} strokeWidth="1.6" strokeDasharray="5 3" />
              <text x="182" y="218" textAnchor="middle" fontSize="8.3" fontWeight="600" fill={PAL.teal}>
                Clean activations sit inside this ellipsoid
              </text>
              {[[132, 134], [156, 152], [178, 126], [198, 162], [164, 174], [226, 156], [146, 118]].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="4.5" fill={PAL.teal} stroke="var(--bg-elevated)" strokeWidth="1" />
              ))}

              {/* Mild OOD control reference */}
              <circle cx="298" cy="182" r="4.8" fill={PAL.amber} stroke="var(--bg-elevated)" strokeWidth="1.1" />
              <text x="308" y="185" fontSize="7.8" fontWeight="600" fill={PAL.amber}>
                “AAAAA” prefix drift
              </text>

              {/* Dynamic push arrow from clean origin (212, 142) to (dotX, dotY) */}
              <circle cx="212" cy="142" r="4.5" fill="none" stroke={PAL.orange} strokeWidth="1.5" strokeDasharray="2 2" />
              {pushStrength > 4 && (
                <line x1="212" y1="142" x2={dotX} y2={dotY} stroke={anomalyScore >= 55 ? PAL.rose : PAL.amber} strokeWidth="2.4" />
              )}
              <circle
                cx={dotX}
                cy={dotY}
                r="6.8"
                fill={anomalyScore >= 55 ? PAL.rose : PAL.emerald}
                stroke="var(--bg-elevated)"
                strokeWidth="1.5"
              />
              <text
                x={Math.min(410, dotX)}
                y={Math.max(54, dotY - 13)}
                textAnchor="middle"
                fontSize="8.3"
                fontWeight="700"
                fill={anomalyScore >= 55 ? PAL.rose : PAL.emerald}
              >
                {anomalyScore >= 55 ? `Off-manifold! ‖Δh‖=${pushStrength}%` : `Inside cloud (‖Δh‖=${pushStrength}%)`}
              </text>

              {/* Right: Dual Live Gauges (Concept Probe vs Anomaly Detector) */}
              <rect x="478" y="14" width="388" height="240" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
              <text x="672" y="36" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
                Concept Probe vs. Anomaly Meta-Detector
              </text>

              {/* Gauge 1: Concept Probe */}
              <rect x="494" y="52" width="170" height="148" rx="5" fill="var(--bg-subtle)" stroke={probeRemaining >= 50 ? PAL.emerald : PAL.rose} strokeWidth="1.1" />
              <text x="579" y="71" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
                Concept Probe (L12)
              </text>
              <ConfidenceGauge cx={579} cy={136} r={34} pct={probeRemaining} leftLabel="0%" rightLabel="100%" />
              <text x="579" y="162" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={probeRemaining >= 50 ? PAL.emerald : PAL.rose}>
                {probeRemaining}%
              </text>
              <text x="579" y="182" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
                {probeRemaining >= 50 ? 'Catches target concept' : 'Evaded by push'}
              </text>

              {/* Gauge 2: Geometric Anomaly Detector */}
              <rect x="680" y="52" width="170" height="148" rx="5" fill="var(--bg-subtle)" stroke={anomalyScore >= 55 ? PAL.violet : 'var(--border)'} strokeWidth="1.1" />
              <text x="765" y="71" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
                Anomaly Detector
              </text>
              <ConfidenceGauge cx={765} cy={136} r={34} pct={anomalyScore} leftLabel="Clean" rightLabel="Alert" />
              <text x="765" y="162" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={anomalyScore >= 55 ? PAL.violet : PAL.teal}>
                {anomalyScore}%
              </text>
              <text x="765" y="182" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
                {anomalyScore >= 55 ? 'Flags unnatural jump!' : 'Looks normal'}
              </text>

              <text x="672" y="226" textAnchor="middle" fontSize="8.4" fontWeight="700" fill={Math.max(probeRemaining, anomalyScore) >= 65 ? PAL.emerald : PAL.amber}>
                Combined Defense (Either Fires): {Math.max(probeRemaining, anomalyScore)}% caught!
              </text>
              <text x="672" y="241" textAnchor="middle" fontSize="7.7" fill="var(--text-subtle)">
                Notice why pushing hard creates a visible footprint in activation geometry.
              </text>
            </g>
          ) : (
            <g>
              {/* Left: Interactive 3D Layer Slabs (click L4, L12, L24 to toggle blind spots!) */}
              <rect x="14" y="14" width="516" height="240" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
              <text x="272" y="36" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
                Click L4, L12, or L24 to Inject / Clear a Local Blind Spot
              </text>

              {[84, 180, 284, 388].map((ax) => (
                <line key={ax} x1={ax} y1="146" x2={ax + 44} y2="146" stroke="var(--border)" strokeWidth="1.6" />
              ))}

              <LayerSlab3D
                x={38}
                y={102}
                w={34}
                h={94}
                label="L0"
                sublabel={includeNoisyL0 ? 'noisy 28%' : 'ignored'}
                active={includeNoisyL0 && agg !== 'single12'}
                accent={PAL.amber}
                onClick={agg !== 'single12' ? () => setIncludeNoisyL0((v) => !v) : undefined}
                title="Click to toggle noisy L0 inclusion"
              />
              <LayerSlab3D
                x={132}
                y={102}
                w={36}
                h={94}
                label="L4"
                sublabel={`${s4}%${hiddenLayers.l4 ? ' (dip!)' : ''}`}
                active={agg !== 'single12'}
                accent={hiddenLayers.l4 ? PAL.rose : PAL.emerald}
                onClick={() => toggleHidden('l4')}
                title="Click to toggle blind spot at Layer 4"
              />
              <LayerSlab3D
                x={236}
                y={102}
                w={36}
                h={94}
                label="L12"
                sublabel={`${s12}%${hiddenLayers.l12 ? ' (dip!)' : ''}`}
                active
                accent={hiddenLayers.l12 ? PAL.rose : PAL.emerald}
                onClick={() => toggleHidden('l12')}
                title="Click to toggle blind spot at Layer 12"
              />
              <LayerSlab3D
                x={340}
                y={102}
                w={36}
                h={94}
                label="L24"
                sublabel={`${s24}%${hiddenLayers.l24 ? ' (dip!)' : ''}`}
                active={agg !== 'single12'}
                accent={hiddenLayers.l24 ? PAL.rose : PAL.emerald}
                onClick={() => toggleHidden('l24')}
                title="Click to toggle blind spot at Layer 24"
              />
              <LayerSlab3D x={442} y={102} w={34} h={94} label="L40" />

              {/* Overhead Camera Icons */}
              {(agg === 'single12'
                ? [{ x: 254, col: hiddenLayers.l12 ? PAL.rose : PAL.emerald }]
                : [
                    ...(includeNoisyL0 ? [{ x: 55, col: PAL.amber }] : []),
                    { x: 150, col: hiddenLayers.l4 ? PAL.rose : PAL.emerald },
                    { x: 254, col: hiddenLayers.l12 ? PAL.rose : PAL.emerald },
                    { x: 358, col: hiddenLayers.l24 ? PAL.rose : PAL.emerald },
                  ]
              ).map((cam) => (
                <g key={cam.x}>
                  <circle cx={cam.x} cy="62" r="10.5" fill="var(--bg-subtle)" stroke={cam.col} strokeWidth="2" />
                  <line x1={cam.x} y1="72.5" x2={cam.x} y2="88" stroke={cam.col} strokeWidth="1.8" strokeDasharray="3 2" />
                  <polygon points={`${cam.x},91 ${cam.x - 4},85 ${cam.x + 4},85`} fill={cam.col} />
                </g>
              ))}

              {/* Right: Live Combiner Readout */}
              <rect x="546" y="14" width="320" height="240" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
              <text x="706" y="36" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
                {agg === 'single12'
                  ? 'Single Probe (L12 Only)'
                  : agg === 'max'
                  ? 'Multi-Layer Max Combiner'
                  : 'Multi-Layer Mean Combiner'}
              </text>

              <ConfidenceGauge cx={706} cy={112} r={40} pct={combinedScore} leftLabel="Missed" rightLabel="Caught" />
              <text
                x="706"
                y="138"
                textAnchor="middle"
                fontSize="15"
                fontWeight="800"
                fill={combinedScore >= 70 ? PAL.emerald : combinedScore >= 40 ? PAL.amber : PAL.rose}
              >
                {combinedScore}% — {combinedScore >= 70 ? 'Caught!' : combinedScore >= 40 ? 'Weakened' : 'Missed!'}
              </text>

              {[
                { key: 'l4', lbl: 'L4', pct: s4, dip: hiddenLayers.l4 },
                { key: 'l12', lbl: 'L12', pct: s12, dip: hiddenLayers.l12 },
                { key: 'l24', lbl: 'L24', pct: s24, dip: hiddenLayers.l24 },
              ].map((ls, idx) => (
                <g key={ls.key} style={{ cursor: 'pointer' }} onClick={() => toggleHidden(ls.key)}>
                  <rect
                    x={566 + idx * 96}
                    y="156"
                    width="88"
                    height="40"
                    rx="4"
                    fill="var(--bg-subtle)"
                    stroke={ls.dip ? PAL.rose : PAL.emerald}
                    strokeWidth="1.2"
                  />
                  <text x={610 + idx * 96} y="172" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-muted)">
                    {ls.lbl} (click)
                  </text>
                  <text x={610 + idx * 96} y="188" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={ls.dip ? PAL.rose : PAL.emerald}>
                    {ls.pct}%
                  </text>
                </g>
              ))}

              <text x="706" y="216" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                {agg === 'single12'
                  ? `Watching L12 only (${s12}%) — blind to L4 (${s4}%) & L24 (${s24}%).`
                  : agg === 'max'
                  ? includeNoisyL0
                    ? `Raw Max(${s4}%, ${s12}%, ${s24}%) − 14pp noisy-L0 penalty = ${maxScore}%`
                    : `Val-filtered Max(${s4}%, ${s12}%, ${s24}%) = ${maxScore}%`
                  : `Mean of ${activeList.length} layers = ${meanScore}%`}
              </text>
              <text x="706" y="234" textAnchor="middle" fontSize="7.7" fill="var(--text-subtle)">
                Click any layer tile above (or any 3D slab left) to test!
              </text>
            </g>
          )}
        </svg>
      </div>
    </ProbePrimerCard>
  );
}
