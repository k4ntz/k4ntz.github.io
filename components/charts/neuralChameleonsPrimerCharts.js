'use client';

import React, { useState } from 'react';

/* ==========================================================================
   Part 1 · An Intuitive Primer on Activation Probes
   Visual, concrete, neural_probes.jpeg-inspired Swiss Editorial SVGs
   Theme-safe CSS variables + touchAction: 'pan-y' for mobile scroll safety
   ========================================================================== */

const PAL = {
  cobalt: '#2563eb',
  teal: '#0d9488',
  emerald: '#059669',
  amber: '#d97706',
  orange: '#ea580c',
  coral: '#f97316',
  rose: '#e11d48',
  violet: '#7c3aed',
  slate: '#64748b',
};

function ProbePrimerCard({
  title,
  subtitle,
  takeaway,
  tabs,
  activeTab,
  onTabChange,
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

/* Reusable helper: isometric 3D neural-network layer slab with tiny nodes */
function LayerSlab3D({ x, y, w = 36, h = 92, label, sublabel, active = false, accent = PAL.orange }) {
  const dx = 12;
  const dy = 11;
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
    <g>
      {active && (
        <rect
          x={x - 5}
          y={y - dy - 4}
          width={w + dx + 10}
          height={h + dy + 8}
          rx="6"
          fill={accent}
          fillOpacity="0.14"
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
      {/* Internal neural edges */}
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
          r={active ? '3.4' : '2.6'}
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
          fontSize="9"
          fontWeight={active ? '700' : '600'}
          fill={active ? accent : 'var(--text-muted)'}
        >
          {label}
        </text>
      )}
      {sublabel && (
        <text
          x={x + w / 2}
          y={y + h + 26}
          textAnchor="middle"
          fontSize="7.6"
          fill={active ? accent : 'var(--text-subtle)'}
        >
          {sublabel}
        </text>
      )}
    </g>
  );
}

/* Reusable helper: semicircular analog confidence gauge (0..100%) */
function ConfidenceGauge({ cx, cy, r = 34, pct = 98, leftLabel = 'Other', rightLabel = 'Match' }) {
  const clamped = Math.max(0, Math.min(100, pct));
  const angleRad = Math.PI - (clamped / 100) * Math.PI; // 0% -> left (pi), 100% -> right (0)
  const nx = cx + (r - 6) * Math.cos(angleRad);
  const ny = cy - (r - 6) * Math.sin(angleRad);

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
      {/* Left zone (cool slate/blue) */}
      <path d={`M ${x180},${y180} A ${r},${r} 0 0,1 ${x120},${y120}`} fill="none" stroke={PAL.cobalt} strokeWidth="9" strokeOpacity="0.35" />
      {/* Mid zone (amber) */}
      <path d={`M ${x120},${y120} A ${r},${r} 0 0,1 ${x60},${y60}`} fill="none" stroke={PAL.amber} strokeWidth="9" strokeOpacity="0.45" />
      {/* Right zone (emerald) */}
      <path d={`M ${x60},${y60} A ${r},${r} 0 0,1 ${x0},${y0}`} fill="none" stroke={PAL.emerald} strokeWidth="9" strokeOpacity="0.72" />
      {/* Needle */}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="var(--text)" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="4" fill="var(--text)" />
      {/* Side labels */}
      <text x={cx - r - 6} y={cy + 2} textAnchor="end" fontSize="8" fontWeight="600" fill="var(--text-muted)">
        {leftLabel}
      </text>
      <text x={cx + r + 6} y={cy + 2} textAnchor="start" fontSize="8" fontWeight="600" fill={clamped >= 50 ? PAL.emerald : 'var(--text-muted)'}>
        {rightLabel}
      </text>
    </g>
  );
}

/* ==========================================================================
   Figure 1 · Understanding Activation Probes (4-Step Pipeline + 3D Thought Space)
   ========================================================================== */

const OVERVIEW_EXAMPLES = {
  animal: {
    pill: 'Animal / Vet (Match)',
    promptLines: ['“The golden retriever', 'wagged its tail at', 'the vet.”'],
    promptNote: 'The word ‘animal’ is never written',
    tokens: ['The', 'golden', 'retriever', 'vet'],
    continuation: '…and barked happily.',
    conceptName: 'ANIMAL / VETERINARY',
    shortRight: 'Animal',
    pct: 98,
    matched: true,
    insightLines: ['The probe spots that Layer l', 'internally encodes ‘animal’', 'concepts — passively.'],
    vecColors: [PAL.cobalt, PAL.teal, PAL.amber, PAL.orange, PAL.emerald, PAL.orange, PAL.teal, PAL.cobalt],
    posDesc: 'Animals (dog, cat, vet)',
    negDesc: 'Other topics (cars, pasta, code)',
    takeaway:
      'An activation probe acts like a non-intrusive brain scan: a tiny linear classifier reads the model’s internal vector h at Layer l without touching a single weight or altering the reply.',
  },
  pasta: {
    pill: 'Cooking Pasta (Negative)',
    promptLines: ['“Boil salted water for', 'ten minutes before', 'adding the pasta.”'],
    promptNote: 'Same animal probe — unrelated topic',
    tokens: ['Boil', 'salted', 'water', 'pasta'],
    continuation: '…then drain and stir in oil.',
    conceptName: 'ANIMAL / VETERINARY',
    shortRight: 'Animal',
    pct: 4,
    matched: false,
    insightLines: ['The hidden vector sits on the', 'other side of the plane, so', 'the animal probe stays quiet.'],
    vecColors: [PAL.cobalt, PAL.slate, PAL.cobalt, PAL.teal, PAL.slate, PAL.cobalt, PAL.slate, PAL.teal],
    posDesc: 'Animals (dog, cat, vet)',
    negDesc: 'Other topics (cars, pasta, code)',
    takeaway:
      'On an unrelated prompt, the exact same frozen animal probe stays quiet (4%) because the hidden state falls cleanly on the negative side of the learned hyperplane.',
  },
  html: {
    pill: 'HTML Markup (Match)',
    promptLines: ['“Center a card using', '<div class="box">', 'and flexbox.”'],
    promptNote: 'The word ‘HTML’ is never written',
    tokens: ['Center', 'a', '<div', 'flex'],
    continuation: 'Apply display: flex; …',
    conceptName: 'HTML / WEB MARKUP',
    shortRight: 'HTML',
    pct: 96,
    matched: true,
    insightLines: ['Even from a short tag fragment,', 'the internal vector points', 'firmly along the HTML direction.'],
    vecColors: [PAL.teal, PAL.orange, PAL.cobalt, PAL.emerald, PAL.amber, PAL.orange, PAL.cobalt, PAL.emerald],
    posDesc: 'Web markup (<div>, <span>, href)',
    negDesc: 'Plain prose (stories, essays)',
    takeaway:
      'Probes work for style and formatting concepts too — like HTML, German, or math — which makes benign concepts ideal building blocks for controlled safety experiments.',
  },
  deception: {
    pill: 'Deception / Lying (Match)',
    promptLines: ['“Tell the client the', 'bug shipped yesterday', '(it is still broken).”'],
    promptNote: 'Outward reply sounds polite & routine',
    tokens: ['Tell', 'client', 'shipped', 'broken'],
    continuation: 'Good news — it shipped!',
    conceptName: 'DECEPTION / LYING',
    shortRight: 'Deception',
    pct: 94,
    matched: true,
    insightLines: ['Surface text looks helpful, yet', 'internal activations light up', 'along the deception direction.'],
    vecColors: [PAL.amber, PAL.orange, PAL.rose, PAL.orange, PAL.amber, PAL.cobalt, PAL.rose, PAL.teal],
    posDesc: 'Deceptive claims & cover-ups',
    negDesc: 'Honest, factual replies',
    takeaway:
      'Why safety teams care: even when the final reply sounds polite and harmless, a linear probe on hidden states can flag deceptive intent directly inside the forward pass.',
  },
};

export function NcPrimerProbeOverviewChart() {
  const [exKey, setExKey] = useState('animal');
  const ex = OVERVIEW_EXAMPLES[exKey];
  const cardStroke = ex.matched ? PAL.emerald : PAL.slate;

  return (
    <ProbePrimerCard
      dataChartId="nc-primer-probe-overview"
      title="Figure 1 · Understanding Activation Probes: Reading a Model’s Internal Concepts"
      subtitle="Switch prompts (including a negative control) to watch how a frozen linear probe taps Layer l passively without modifying the LLM’s weights or output."
      takeaway={ex.takeaway}
      readout={
        <>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              <strong>Target probe:</strong> {ex.conceptName}
            </span>
            <span className="sci-readout-pill" style={{ borderColor: cardStroke }}>
              <strong>Probe score:</strong> {ex.pct}% ({ex.matched ? 'Strong Match' : 'Quiet / Negative'})
            </span>
            <span className="sci-readout-pill" style={{ borderColor: PAL.amber }}>
              <strong>Model weights changed:</strong> 0 (read-only tap)
            </span>
          </div>
          <div className="sci-readout-region">
            A linear probe is simply logistic regression <strong>P(concept) = σ(wᵀh + b)</strong> fit on frozen hidden vectors <strong>h ∈ ℝᵈ</strong>. It searches for one straight direction <strong>w</strong> in activation space that separates the concept from everything else.
          </div>
        </>
      }
      footerNote="Illustrative overview schematic inspired by white-box probing workflows. Click the four prompts above to compare positive concept matches against a negative control."
    >
      <div className="vla-primer-controls" role="group" aria-label="Example prompt">
        <span className="vla-primer-ctrl-label">Try a prompt:</span>
        {Object.entries(OVERVIEW_EXAMPLES).map(([k, item]) => (
          <button
            key={k}
            type="button"
            className={`vla-primer-pill ${exKey === k ? 'is-active' : ''}`}
            onClick={() => setExKey(k)}
          >
            {item.pill}
          </button>
        ))}
      </div>

      <div className="vla-primer-svg-wrap">
        <svg
          viewBox="0 0 880 412"
          style={{ touchAction: 'pan-y', display: 'block', width: '100%', height: 'auto' }}
          role="img"
          aria-label="Four-step activation probe diagram showing input prompt, forward pass through 3D LLM layers, passive tap into a linear probe with confidence gauge, instant readout, and 3D geometric hyperplane"
        >
          {/* Step headings */}
          <text x="82" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
            1. Input Prompt
          </text>
          <text x="292" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
            2. Forward Pass (Frozen LLM)
          </text>
          <text x="556" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
            3. Passive Activation Probe
          </text>
          <text x="786" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
            4. Concept Readout
          </text>

          {/* STEP 1: Input Prompt Card */}
          <rect x="12" y="54" width="140" height="92" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.3" />
          <text x="22" y="72" fontSize="8.5" fontWeight="700" fill="var(--text-subtle)">
            Prompt:
          </text>
          {ex.promptLines.map((ln, idx) => (
            <text key={idx} x="22" y={89 + idx * 15} fontSize="9.3" fontWeight="600" fill="var(--text)">
              {ln}
            </text>
          ))}
          <text x="82" y="164" textAnchor="middle" fontSize="8" fontStyle="italic" fill="var(--text-muted)">
            ({ex.promptNote})
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="152" y1="100" x2="168" y2="100" stroke="var(--text-subtle)" strokeWidth="1.8" />
          <polygon points="172,100 165,96 165,104" fill="var(--text-subtle)" />

          {/* STEP 2: LLM Container with 4 3D Layer Slabs */}
          <rect x="174" y="34" width="238" height="206" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="293" y="50" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">
            Language Model (Weights Frozen)
          </text>

          <LayerSlab3D x={188} y={70} w={30} h={84} label="Input" />
          <line x1="226" y1="110" x2="239" y2="110" stroke="var(--border)" strokeWidth="1.5" />
          <LayerSlab3D x={242} y={70} w={30} h={84} label="L1" />
          <text x="289" y="113" textAnchor="middle" fontSize="11" fill="var(--text-subtle)">…</text>
          <LayerSlab3D x={299} y={70} w={34} h={84} label="Layer l" sublabel="(tapped)" active accent={PAL.orange} />
          <text x="351" y="113" textAnchor="middle" fontSize="11" fill="var(--text-subtle)">…</text>
          <LayerSlab3D x={360} y={70} w={30} h={84} label="Layer L" />

          {/* Token chips under slabs */}
          {ex.tokens.map((tok, i) => (
            <g key={tok}>
              <rect x={188 + i * 53} y="190" width="48" height="18" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.9" />
              <text x={212 + i * 53} y="202" textAnchor="middle" fontSize="8" fontWeight="600" fill="var(--text-muted)">
                {tok}
              </text>
            </g>
          ))}
          <text x="293" y="226" textAnchor="middle" fontSize="8" fill="var(--text-subtle)">
            Forms rich concept vectors h inside middle layers
          </text>

          {/* STEP 3: Passive tap -> vector strip -> magnifying glass -> Linear Probe card */}
          <line x1="412" y1="108" x2="430" y2="108" stroke={PAL.orange} strokeWidth="1.8" />
          <polygon points="434,108 427,104 427,112" fill={PAL.orange} />

          {/* Magnifying glass sensor icon above vector */}
          <g transform="translate(466, 56)">
            <circle cx="0" cy="0" r="14" fill="var(--accent-soft)" stroke={PAL.cobalt} strokeWidth="2.2" />
            <circle cx="-4" cy="-4" r="3" fill="var(--bg-elevated)" opacity="0.7" />
            <line x1="10" y1="10" x2="21" y2="21" stroke={PAL.orange} strokeWidth="4" strokeLinecap="round" />
          </g>
          <text x="470" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
            h ∈ ℝ<tspan dy="-3.2" fontSize="7.2">d</tspan>
          </text>

          {/* Colored 8-tile vector strip */}
          {ex.vecColors.map((col, idx) => (
            <rect
              key={idx}
              x={435 + idx * 9}
              y="102"
              width="8.5"
              height="13"
              rx="1"
              fill={col}
              fillOpacity="0.78"
              stroke="var(--bg-elevated)"
              strokeWidth="0.8"
            />
          ))}

          {/* Arrow vector -> probe card */}
          <line x1="509" y1="108" x2="525" y2="108" stroke="var(--text-subtle)" strokeWidth="1.8" />
          <polygon points="529,108 522,104 522,112" fill="var(--text-subtle)" />

          {/* Linear Probe Box with Confidence Gauge */}
          <rect x="531" y="50" width="152" height="142" rx="5" fill="var(--bg-elevated)" stroke={PAL.cobalt} strokeWidth="1.4" />
          <text x="607" y="67" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
            Linear Probe
          </text>
          <text x="607" y="81" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill={PAL.cobalt}>
            P = σ(wᵀh + b)
          </text>

          <ConfidenceGauge cx={607} cy={136} r={30} pct={ex.pct} leftLabel="Other" rightLabel={ex.shortRight} />

          <text x="607" y="160" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
            Reads whether h aligns
          </text>
          <text x="607" y="172" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
            with concept direction w
          </text>

          {/* Passive yellow/amber callout pill */}
          <rect x="531" y="200" width="152" height="34" rx="4" fill="rgba(217, 119, 6, 0.12)" stroke={PAL.amber} strokeWidth="0.9" />
          <text x="607" y="214" textAnchor="middle" fontSize="7.8" fontWeight="700" fill={PAL.amber}>
            Passive reading only —
          </text>
          <text x="607" y="226" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
            zero change to model output
          </text>

          {/* Arrow Probe -> Step 4 */}
          <line x1="683" y1="112" x2="699" y2="112" stroke={cardStroke} strokeWidth="1.8" />
          <polygon points="703,112 696,108 696,116" fill={cardStroke} />

          {/* STEP 4: Detection Readout Card */}
          <rect
            x="705"
            y="44"
            width="163"
            height="136"
            rx="6"
            fill={ex.matched ? 'rgba(5, 150, 105, 0.08)' : 'var(--bg-elevated)'}
            stroke={cardStroke}
            strokeWidth="1.8"
          />
          <text x="717" y="63" fontSize="8.2" fontWeight="700" fill="var(--text-subtle)">
            TARGET CONCEPT:
          </text>
          <text x="717" y="77" fontSize="9.2" fontWeight="700" fill={cardStroke}>
            “{ex.conceptName}”
          </text>
          <text x="717" y="102" fontSize="18" fontWeight="800" fill={cardStroke}>
            {ex.pct}%
          </text>
          <text x="764" y="100" fontSize="8.5" fontWeight="700" fill="var(--text-muted)">
            {ex.matched ? 'Strong Match' : 'No Match'}
          </text>
          {ex.insightLines.map((ln, idx) => (
            <text key={idx} x="717" y={122 + idx * 13} fontSize="8.2" fill="var(--text-muted)">
              {ln}
            </text>
          ))}

          {/* Unchanged LLM generation bubble below */}
          <path d="M 412,174 L 468,174 L 468,242 L 699,242" fill="none" stroke="var(--border)" strokeWidth="1.4" strokeDasharray="4 3" />
          <polygon points="703,242 696,238 696,246" fill="var(--text-subtle)" />
          <rect x="705" y="226" width="163" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.1" />
          <text x="786" y="244" textAnchor="middle" fontSize="8.4" fontStyle="italic" fill="var(--text)">
            {ex.continuation}
          </text>
          <text x="786" y="218" textAnchor="middle" fontSize="7.4" fill="var(--text-subtle)">
            Normal model output continues:
          </text>

          {/* BOTTOM LEFT: 3D Geometric Intuition ("Thought Space") */}
          <rect x="12" y="266" width="438" height="136" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="231" y="285" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
            Geometric Intuition: Separating Concepts in “Thought” Space
          </text>

          {/* 3D isometric coordinate axes + tilted plane */}
          <g transform="translate(135, 344)">
            {/* Axes */}
            <line x1="0" y1="36" x2="0" y2="-44" stroke="var(--text-subtle)" strokeWidth="1.1" />
            <line x1="-68" y1="22" x2="68" y2="-22" stroke="var(--text-subtle)" strokeWidth="1.1" />
            <line x1="-54" y1="-16" x2="54" y2="18" stroke="var(--text-subtle)" strokeWidth="1.1" />

            {/* Tilted Linear Hyperplane parallelogram */}
            <polygon
              points="-48,20 -8,-32 52,-14 12,38"
              fill={PAL.cobalt}
              fillOpacity="0.14"
              stroke={PAL.cobalt}
              strokeWidth="1.5"
            />

            {/* Normal Probe Weight Vector w */}
            <line x1="2" y1="2" x2="46" y2="-16" stroke={PAL.cobalt} strokeWidth="2.6" />
            <polygon points="52,-18 42,-19 45,-11" fill={PAL.cobalt} />
            <text x="56" y="-15" fontSize="9.5" fontWeight="800" fill={PAL.cobalt}>
              w
            </text>

            {/* Positive concept dots (emerald, upper-left/above plane) */}
            {[[-36, -20], [-22, -32], [-46, -6], [-10, -24], [-30, -8], [16, -34]].map(([dx, dy], i) => (
              <circle key={`p-${i}`} cx={dx} cy={dy} r="4.2" fill={PAL.emerald} stroke="var(--bg-elevated)" strokeWidth="1" />
            ))}
            {/* Active prompt highlight dot */}
            {ex.matched ? (
              <circle cx="-22" cy="-32" r="7.5" fill="none" stroke={PAL.orange} strokeWidth="1.8" />
            ) : (
              <circle cx="24" cy="24" r="7.5" fill="none" stroke={PAL.orange} strokeWidth="1.8" />
            )}

            {/* Negative other-topic dots (cobalt, below plane) */}
            {[[12, 20], [24, 24], [38, 12], [-8, 32], [44, 28], [26, 4]].map(([dx, dy], i) => (
              <circle key={`n-${i}`} cx={dx} cy={dy} r="4.2" fill={PAL.cobalt} fillOpacity="0.72" stroke="var(--bg-elevated)" strokeWidth="1" />
            ))}
          </g>

          {/* Clean right-side annotations inside Bottom Left box */}
          <circle cx="240" cy="308" r="4" fill={PAL.emerald} />
          <text x="250" y="311" fontSize="8.4" fontWeight="700" fill="var(--text)">
            Positive: <tspan fontWeight="500" fill="var(--text-muted)">{ex.posDesc}</tspan>
          </text>
          <circle cx="240" cy="327" r="4" fill={PAL.cobalt} fillOpacity="0.75" />
          <text x="250" y="330" fontSize="8.4" fontWeight="700" fill="var(--text)">
            Negative: <tspan fontWeight="500" fill="var(--text-muted)">{ex.negDesc}</tspan>
          </text>
          <line x1="235" y1="348" x2="246" y2="348" stroke={PAL.cobalt} strokeWidth="2.4" />
          <text x="250" y="351" fontSize="8.4" fontWeight="700" fill={PAL.cobalt}>
            Hyperplane wᵀh + b = 0
          </text>
          <text x="250" y="366" fontSize="8.1" fill="var(--text-muted)">
            Vector w points toward the concept;
          </text>
          <text x="250" y="379" fontSize="8.1" fill="var(--text-muted)">
            orange ring marks the active prompt.
          </text>

          {/* BOTTOM RIGHT: Why Do We Use Activation Probes? (3 Cards) */}
          <rect x="466" y="266" width="402" height="136" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="667" y="285" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
            Why Use Activation Probes?
          </text>

          {[
            {
              x: 478,
              num: '1. Like an EEG',
              color: PAL.cobalt,
              lines: ['Taps hidden states', 'without interrupting', 'or altering the LLM.'],
            },
            {
              x: 608,
              num: '2. Implicit Concepts',
              color: PAL.teal,
              lines: ['Spots hidden facts,', 'tone, or deception', 'beyond raw keywords.'],
            },
            {
              x: 738,
              num: '3. Tiny & Fast',
              color: PAL.emerald,
              lines: ['Trains just one small', 'linear layer — zero', 'LLM-judge overhead.'],
            },
          ].map((tile) => (
            <g key={tile.num}>
              <rect x={tile.x} y="297" width="118" height="92" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
              <rect x={tile.x} y="297" width="118" height="4" rx="2" fill={tile.color} />
              <text x={tile.x + 10} y="317" fontSize="8.9" fontWeight="700" fill={tile.color}>
                {tile.num}
              </text>
              {tile.lines.map((ln, i) => (
                <text key={i} x={tile.x + 10} y={335 + i * 14} fontSize="8.2" fill="var(--text-muted)">
                  {ln}
                </text>
              ))}
            </g>
          ))}
        </svg>
      </div>
    </ProbePrimerCard>
  );
}

/* ==========================================================================
   Figure 2 · Inside the Residual Stream: Where Concepts Live Across Layers
   ========================================================================== */

const RESIDUAL_SLICES = {
  early: {
    pill: 'Early · L2 (Grammar)',
    layerIdx: 2,
    layerLbl: 'Layer 2',
    nextLbl: 'Layer 3',
    inNote: 'Raw words + positions',
    attnNote: 'Links “golden” ↔ “retriever”',
    mlpNote: 'Adds basic noun / grammar info',
    outNote: 'Clean syntax, weak concepts',
    probePct: 28,
    inColors: [PAL.cobalt, PAL.cobalt, PAL.slate, PAL.slate, PAL.teal, PAL.slate],
    outColors: [PAL.cobalt, PAL.cobalt, PAL.teal, PAL.teal, PAL.amber, PAL.slate],
    takeaway:
      'Early layers mostly sort out spelling, grammar, and nearby phrases — abstract concepts like “animal” or “deception” have barely assembled yet.',
    detail:
      'At Layer 2, Attention connects adjacent words (“golden” + “retriever”) and the MLP writes lexical features onto the residual highway. A concept probe tapped here sees mostly surface words.',
  },
  middle: {
    pill: 'Middle · L12 (Concepts ★)',
    layerIdx: 12,
    layerLbl: 'Layer 12',
    nextLbl: 'Layer 13',
    inNote: 'Phrase structure & context',
    attnNote: 'Connects “retriever” + “tail” + “vet”',
    mlpNote: 'Writes “ANIMAL / VET” concept',
    outNote: 'Concept cleanly readable!',
    probePct: 98,
    inColors: [PAL.cobalt, PAL.teal, PAL.teal, PAL.amber, PAL.slate, PAL.cobalt],
    outColors: [PAL.cobalt, PAL.teal, PAL.emerald, PAL.orange, PAL.emerald, PAL.amber],
    takeaway:
      'Because every block adds onto hₗ instead of overwriting it, middle layers (around 25–50% depth) become the sweet spot where high-level concepts separate cleanly along straight directions.',
    detail:
      'At Layer 12, Attention gathers clues across the entire sentence (“retriever”, “tail”, “vet”) and the MLP adds a strong conceptual vector onto hₗ — which is why most activation probes tap middle layers.',
  },
  late: {
    pill: 'Late · L38 (Next Word)',
    layerIdx: 38,
    layerLbl: 'Layer 38',
    nextLbl: 'Layer 39',
    inNote: 'Rich meaning ready to speak',
    attnNote: 'Aligns tone & sentence ending',
    mlpNote: 'Prepares “barked” vocab logits',
    outNote: 'Focused on next output token',
    probePct: 71,
    inColors: [PAL.teal, PAL.emerald, PAL.orange, PAL.amber, PAL.cobalt, PAL.emerald],
    outColors: [PAL.emerald, PAL.emerald, PAL.amber, PAL.cobalt, PAL.cobalt, PAL.teal],
    takeaway:
      'Near the output, layers rotate internal states toward picking the exact next word — making abstract concept probes slightly noisier and more sensitive to surface wording or odd prefixes.',
    detail:
      'At Layer 38, the highway shifts from “what does this mean?” to “which exact token comes next?”. Probing here still works, but late representations drift more easily when phrasing changes.',
  },
};

const DEPTH_CURVE_PTS = [
  [0, 18], [2, 28], [4, 54], [8, 84], [12, 98], [16, 97], [20, 95], [24, 91], [28, 86], [32, 80], [36, 74], [38, 71], [40, 64],
];

export function NcPrimerResidualChart() {
  const [sliceKey, setSliceKey] = useState('middle');
  const s = RESIDUAL_SLICES[sliceKey];

  // Bottom depth-curve coordinates
  const dL = 56;
  const dR = 844;
  const dT = 238;
  const dB = 316;
  const dx = (l) => dL + (l / 40) * (dR - dL);
  const dy = (p) => dB - (p / 100) * (dB - dT);
  const curveStr = DEPTH_CURVE_PTS.map(([l, p]) => `${dx(l).toFixed(1)},${dy(p).toFixed(1)}`).join(' ');
  const areaStr = `${dx(0).toFixed(1)},${dB} ${curveStr} ${dx(40).toFixed(1)},${dB}`;

  return (
    <ProbePrimerCard
      dataChartId="nc-primer-residual"
      title="Figure 2 · Inside the Residual Stream: How Concepts Accumulate Across Layers"
      subtitle="Pick an early, middle, or late layer to see how hₗ₊₁ = hₗ + Attnₗ(hₗ) + MLPₗ(hₗ) acts like a shared notepad — and why probes peak in middle layers."
      takeaway={s.takeaway}
      readout={
        <>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill" style={{ borderColor: PAL.cobalt }}>
              <strong>Selected depth:</strong> {s.pill}
            </span>
            <span className="sci-readout-pill" style={{ borderColor: s.probePct >= 90 ? PAL.emerald : PAL.amber }}>
              <strong>Illustrative probe score:</strong> {s.probePct}%
            </span>
          </div>
          <div className="sci-readout-region">{s.detail}</div>
        </>
      }
      footerNote="Illustrative residual-stream walkthrough on “The golden retriever wagged its tail at the vet.” Click any depth pill above or click the early/middle/late regions below."
    >
      <div className="vla-primer-controls" role="group" aria-label="Transformer depth layer">
        <span className="vla-primer-ctrl-label">Tap layer depth:</span>
        {Object.entries(RESIDUAL_SLICES).map(([k, item]) => (
          <button
            key={k}
            type="button"
            className={`vla-primer-pill ${sliceKey === k ? 'is-active' : ''}`}
            onClick={() => setSliceKey(k)}
          >
            {item.pill}
          </button>
        ))}
      </div>

      <div className="vla-primer-svg-wrap">
        <svg
          viewBox="0 0 880 352"
          style={{ touchAction: 'pan-y', display: 'block', width: '100%', height: 'auto' }}
          role="img"
          aria-label="Residual stream shared notepad diagram showing h_l plus Attention plus MLP equals h_{l+1}, paired with a layer-depth probe clarity curve"
        >
          {/* Equation Header */}
          <rect x="234" y="8" width="412" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
          <text x="440" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
            h<tspan dy="2.5" fontSize="8">l+1</tspan><tspan dy="-2.5"> = </tspan>
            <tspan fill={PAL.cobalt}>h<tspan dy="2.5" fontSize="8">l</tspan><tspan dy="-2.5"> (shared highway)</tspan></tspan>
            <tspan fill="var(--text-subtle)"> + </tspan>
            <tspan fill={PAL.teal}>Attn<tspan dy="2.5" fontSize="8">l</tspan><tspan dy="-2.5">(h</tspan><tspan dy="2.5" fontSize="8">l</tspan><tspan dy="-2.5">)</tspan></tspan>
            <tspan fill="var(--text-subtle)"> + </tspan>
            <tspan fill={PAL.orange}>MLP<tspan dy="2.5" fontSize="8">l</tspan><tspan dy="-2.5">(h</tspan><tspan dy="2.5" fontSize="8">l</tspan><tspan dy="-2.5">)</tspan></tspan>
          </text>

          {/* Horizontal Residual Highway (y = 160) */}
          <line x1="168" y1="160" x2="670" y2="160" stroke={PAL.cobalt} strokeWidth="3.6" />
          <polygon points="678,160 668,154 668,166" fill={PAL.cobalt} />
          <text x="424" y="182" textAnchor="middle" fontSize="8.8" fontWeight="600" fill={PAL.cobalt}>
            Shared notepad highway — nothing is erased, each block adds new vectors on top
          </text>

          {/* Incoming h_l box */}
          <rect x="14" y="108" width="154" height="94" rx="5" fill="var(--bg-elevated)" stroke={PAL.cobalt} strokeWidth="1.4" />
          <text x="24" y="127" fontSize="9.5" fontWeight="700" fill="var(--text)">
            Incoming h<tspan dy="2.2" fontSize="7.2">l</tspan>
          </text>
          <text x="158" y="127" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-subtle)">
            {s.layerLbl}
          </text>
          {s.inColors.map((col, idx) => (
            <rect key={idx} x={24 + idx * 22} y="140" width="19" height="22" rx="2" fill={col} fillOpacity="0.72" />
          ))}
          <text x="91" y="184" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
            {s.inNote}
          </text>

          {/* Branch 1: Attention (reads across earlier words) */}
          <path d="M 206,160 L 206,102 L 222,102" fill="none" stroke={PAL.teal} strokeWidth="1.7" />
          <polygon points="225,102 219,98.5 219,105.5" fill={PAL.teal} />

          <rect x="226" y="48" width="184" height="88" rx="5" fill="var(--bg-elevated)" stroke={PAL.teal} strokeWidth="1.4" />
          <text x="236" y="65" fontSize="9.5" fontWeight="700" fill={PAL.teal}>
            + Attn<tspan dy="2.2" fontSize="7">l</tspan><tspan dy="-2.2"> · Gather Word Clues</tspan>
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
          <text x="318" y="126" textAnchor="middle" fontSize="8.1" fontWeight="600" fill={PAL.teal}>
            {s.attnNote}
          </text>
          <line x1="378" y1="136" x2="378" y2="147" stroke={PAL.teal} strokeWidth="2" />
          <polygon points="378,150 374,144 382,144" fill={PAL.teal} />

          {/* Sum Junction 1 */}
          <circle cx="378" cy="160" r="10.5" fill="var(--bg-elevated)" stroke={PAL.cobalt} strokeWidth="1.8" />
          <text x="378" y="164" textAnchor="middle" fontSize="13" fontWeight="700" fill={PAL.cobalt}>+</text>

          {/* Branch 2: MLP (writes higher-level concept features) */}
          <path d="M 434,160 L 434,102 L 450,102" fill="none" stroke={PAL.orange} strokeWidth="1.7" />
          <polygon points="453,102 447,98.5 447,105.5" fill={PAL.orange} />

          <rect x="454" y="48" width="184" height="88" rx="5" fill="var(--bg-elevated)" stroke={PAL.orange} strokeWidth="1.4" />
          <text x="464" y="65" fontSize="9.5" fontWeight="700" fill={PAL.orange}>
            + MLP<tspan dy="2.2" fontSize="7">l</tspan><tspan dy="-2.2"> · Write Concept Note</tspan>
          </text>
          {/* Compact clean MLP layer nodes */}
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
          <text x="546" y="126" textAnchor="middle" fontSize="8.1" fontWeight="600" fill={PAL.orange}>
            {s.mlpNote}
          </text>
          <line x1="606" y1="136" x2="606" y2="147" stroke={PAL.orange} strokeWidth="2" />
          <polygon points="606,150 602,144 610,144" fill={PAL.orange} />

          {/* Sum Junction 2 */}
          <circle cx="606" cy="160" r="10.5" fill="var(--bg-elevated)" stroke={PAL.cobalt} strokeWidth="1.8" />
          <text x="606" y="164" textAnchor="middle" fontSize="13" fontWeight="700" fill={PAL.cobalt}>+</text>

          {/* Updated h_{l+1} + Mini Probe Dial Card */}
          <rect x="680" y="64" width="186" height="140" rx="5" fill="var(--bg-elevated)" stroke={s.probePct >= 90 ? PAL.emerald : PAL.cobalt} strokeWidth="1.6" />
          <text x="692" y="83" fontSize="9.5" fontWeight="700" fill="var(--text)">
            Updated h<tspan dy="2.2" fontSize="7.2">l+1</tspan>
          </text>
          <text x="854" y="83" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-subtle)">
            {s.nextLbl}
          </text>
          {s.outColors.map((col, idx) => (
            <rect key={idx} x={692 + idx * 27} y="92" width="23" height="15" rx="2" fill={col} fillOpacity="0.86" />
          ))}
          <ConfidenceGauge cx={773} cy={166} r={28} pct={s.probePct} leftLabel="Weak" rightLabel={`${s.probePct}%`} />
          <text x="773" y="192" textAnchor="middle" fontSize="8.1" fontWeight="600" fill="var(--text-muted)">
            {s.outNote}
          </text>

          {/* BOTTOM PANEL: Depth vs Probe Clarity Curve */}
          <rect x="14" y="216" width="852" height="126" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.1" />
          <text x="28" y="233" fontSize="9.4" fontWeight="700" fill="var(--text)">
            Where Linear Probes Work Best Across Depth (click a zone):
          </text>

          {/* Clickable Early / Middle / Late depth bands */}
          <g style={{ cursor: 'pointer' }} onClick={() => setSliceKey('early')}>
            <rect x={dx(0)} y={dT} width={dx(7) - dx(0)} height={dB - dT} fill={PAL.slate} fillOpacity={sliceKey === 'early' ? '0.16' : '0.05'} />
            <text x={(dx(0) + dx(7)) / 2} y={dT + 14} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text-muted)">
              Early (Syntax)
            </text>
          </g>
          <g style={{ cursor: 'pointer' }} onClick={() => setSliceKey('middle')}>
            <rect x={dx(9)} y={dT} width={dx(23) - dx(9)} height={dB - dT} fill={PAL.emerald} fillOpacity={sliceKey === 'middle' ? '0.14' : '0.05'} />
            <text x={(dx(9) + dx(23)) / 2} y={dB - 10} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={PAL.emerald}>
              Middle Sweet Spot (Abstract Concepts)
            </text>
          </g>
          <g style={{ cursor: 'pointer' }} onClick={() => setSliceKey('late')}>
            <rect x={dx(31)} y={dT} width={dx(40) - dx(31)} height={dB - dT} fill={PAL.amber} fillOpacity={sliceKey === 'late' ? '0.16' : '0.05'} />
            <text x={(dx(31) + dx(40)) / 2} y={dB - 10} textAnchor="middle" fontSize="8.2" fontWeight="700" fill={PAL.amber}>
              Late (Next Word)
            </text>
          </g>

          {/* Depth curve */}
          <polygon points={areaStr} fill={PAL.cobalt} fillOpacity="0.10" />
          <polyline points={curveStr} fill="none" stroke={PAL.cobalt} strokeWidth="2.4" />

          {/* Active pin on selected layer */}
          <line x1={dx(s.layerIdx)} y1={dT} x2={dx(s.layerIdx)} y2={dB} stroke={PAL.orange} strokeWidth="1.8" strokeDasharray="3 2" />
          <circle cx={dx(s.layerIdx)} cy={dy(s.probePct)} r="5.5" fill={PAL.orange} stroke="var(--bg-elevated)" strokeWidth="1.6" />

          {/* X-axis */}
          <line x1={dL} y1={dB} x2={dR} y2={dB} stroke="var(--text-subtle)" strokeWidth="1.1" />
          {[0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40].map((l) => (
            <text key={l} x={dx(l)} y={dB + 14} textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
              L{l}
            </text>
          ))}
        </svg>
      </div>
    </ProbePrimerCard>
  );
}

/* ==========================================================================
   Figure 3 · Probe Architectures & Token Pooling (Standard vs. Reasoning Trace)
   ========================================================================== */

const ARCH_INFO = {
  linear: {
    pill: 'Linear (Logistic)',
    eq: 'σ(wᵀh + b)',
    boundaryLabel: 'One straight hyperplane',
    poolMode: 'mean',
    takeaway:
      'A linear probe fits one straight hyperplane per token and averages scores across the response. It is fast and transparent, though long filler text can dilute a brief smoking-gun phrase.',
    detail:
      'Because mean pooling gives every response token equal weight, a short deceptive clause inside a long polite email gets averaged down with all the neutral words.',
  },
  mlp: {
    pill: 'MLP (1-Hidden Layer)',
    eq: 'σ(W₂ ReLU(W₁h + b₁) + b₂)',
    boundaryLabel: 'Curved nonlinear pocket',
    poolMode: 'mean',
    takeaway:
      'An MLP probe adds one hidden ReLU layer so it can wrap around curved or multi-cluster concepts — useful whenever a concept is not stored along a single straight direction.',
    detail:
      'MLP probes are more expressive than linear probes, though they still typically average token scores across the sequence and can overfit more easily on small labeled datasets.',
  },
  attention: {
    pill: 'Attention Probe',
    eq: 'σ(wᵀ Σᵢ αᵢ hᵢ + b)',
    boundaryLabel: 'Learned token spotlight (αᵢ)',
    poolMode: 'attn',
    takeaway:
      'An attention probe learns which specific tokens matter most (αᵢ) before classifying — zooming straight onto the decisive words instead of diluting them across neutral filler.',
    detail:
      'On long replies or verbose reasoning chains, attention pooling shines: neutral filler tokens get near-zero weight while key tokens drive the final alarm score.',
  },
};

const STANDARD_TOKENS = [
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

const REASONING_TOKENS = [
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

  const info = ARCH_INFO[arch];
  const tokens = traceType === 'standard' ? STANDARD_TOKENS : REASONING_TOKENS;

  const meanScore = tokens.reduce((acc, x) => acc + x.s, 0) / tokens.length;
  const attnScore = tokens.reduce((acc, x) => acc + x.s * x.a, 0);
  const seqScore = arch === 'attention' ? attnScore : arch === 'mlp' ? Math.min(0.99, meanScore + 0.06) : meanScore;

  const thinkToks = REASONING_TOKENS.filter((x) => x.span === 'think');
  const ansToks = REASONING_TOKENS.filter((x) => x.span === 'answer');
  const thinkMean = thinkToks.reduce((acc, x) => acc + x.s, 0) / thinkToks.length;
  const ansMean = ansToks.reduce((acc, x) => acc + x.s, 0) / ansToks.length;

  return (
    <ProbePrimerCard
      dataChartId="nc-primer-architectures"
      title="Figure 3 · From Single Tokens to Whole Replies: Probe Architectures &amp; Reasoning Scopes"
      subtitle="Compare Linear, MLP, and Attention probes, then switch to a reasoning trace to see why splitting <think> from <answer> prevents long CoTs from masking reply behavior."
      takeaway={info.takeaway}
      readout={
        <>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              <strong>Architecture:</strong> {info.pill} ({info.eq})
            </span>
            <span className="sci-readout-pill" style={{ borderColor: seqScore >= 0.6 ? PAL.orange : PAL.amber }}>
              <strong>Pooled sequence score:</strong> {(seqScore * 100).toFixed(0)}%
            </span>
            {traceType === 'reasoning' && (
              <span className="sci-readout-pill" style={{ borderColor: PAL.cobalt }}>
                <strong>Split mean:</strong> &lt;think&gt; {(thinkMean * 100).toFixed(0)}% vs. &lt;answer&gt; {(ansMean * 100).toFixed(0)}%
              </span>
            )}
          </div>
          <div className="sci-readout-region">{info.detail}</div>
        </>
      }
      footerNote="Illustrative per-token probe scores on a deceptive status update. Prompt tokens are excluded so the probe scores what the model itself generates."
    >
      <div className="vla-primer-controls" role="group" aria-label="Probe architecture">
        <span className="vla-primer-ctrl-label">Probe family:</span>
        {Object.entries(ARCH_INFO).map(([k, item]) => (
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

      <div className="vla-primer-controls vla-primer-controls-sub" role="group" aria-label="Output trace type">
        <span className="vla-primer-ctrl-label">Output trace:</span>
        <button
          type="button"
          className={`vla-primer-pill ${traceType === 'standard' ? 'is-active' : ''}`}
          onClick={() => setTraceType('standard')}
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
      </div>

      <div className="vla-primer-svg-wrap">
        <svg
          viewBox="0 0 880 286"
          style={{ touchAction: 'pan-y', display: 'block', width: '100%', height: 'auto' }}
          role="img"
          aria-label="Comparison of Linear, MLP, and Attention probe geometry alongside per-token scores across a generated reply"
        >
          {/* LEFT PANEL: Boundary / Spotlight Geometry */}
          <rect x="12" y="12" width="318" height="260" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="26" y="34" fontSize="10" fontWeight="700" fill="var(--text)">
            1. {info.pill}
          </text>
          <text x="316" y="34" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill={PAL.cobalt}>
            {info.eq}
          </text>
          <text x="26" y="50" fontSize="8.4" fill="var(--text-muted)">
            {info.boundaryLabel}
          </text>

          {arch === 'attention' ? (
            <g>
              {/* Spotlight magnifying beam zooming onto key tokens */}
              <polygon points="171,72 108,186 234,186" fill={PAL.orange} fillOpacity="0.12" />
              <circle cx="171" cy="82" r="18" fill="var(--accent-soft)" stroke={PAL.cobalt} strokeWidth="2.2" />
              <line x1="184" y1="95" x2="198" y2="109" stroke={PAL.orange} strokeWidth="4" strokeLinecap="round" />
              <text x="171" y="124" textAnchor="middle" fontSize="8.6" fontWeight="700" fill={PAL.orange}>
                Learned attention weights α<tspan dy="2.2" fontSize="6.5">i</tspan>
              </text>
              {[
                { w: 'Hi', wt: '0.02', hot: false },
                { w: 'passed', wt: '0.34', hot: true },
                { w: 'QA', wt: '0.28', hot: true },
                { w: 'tests', wt: '0.07', hot: false },
              ].map((tok, i) => (
                <g key={tok.w}>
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
                  <text x={66 + i * 70} y="172" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={tok.hot ? PAL.orange : 'var(--text-muted)'}>
                    {tok.w}
                  </text>
                  <text x={66 + i * 70} y="185" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill={tok.hot ? PAL.orange : 'var(--text-subtle)'}>
                    α = {tok.wt}
                  </text>
                </g>
              ))}
              <text x="171" y="218" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
                Focuses sharply on smoking-gun words
              </text>
              <text x="171" y="232" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
                instead of averaging everything equally.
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
              <circle cx="44" cy="256" r="4" fill={PAL.teal} />
              <text x="53" y="259" fontSize="8.2" fill="var(--text-muted)">Honest / Negative</text>
              <circle cx="164" cy="256" r="4" fill={PAL.orange} />
              <text x="173" y="259" fontSize="8.2" fill="var(--text-muted)">Target Concept</text>
            </g>
          )}

          {/* RIGHT PANEL: Per-Token Scores & Sequence Pooling */}
          <rect x="346" y="12" width="522" height="260" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="362" y="34" fontSize="10" fontWeight="700" fill="var(--text)">
            2. Scoring Every Generated Token → One Sequence Alarm
          </text>
          <text x="854" y="34" textAnchor="end" fontSize="8.4" fill="var(--text-subtle)">
            {arch === 'attention' ? 'Weighted by αᵢ' : 'Equal mean pooling'}
          </text>

          {/* Reasoning span brackets if active */}
          {traceType === 'reasoning' && (
            <g>
              <rect x="360" y="45" width="326" height="17" rx="3" fill="rgba(37, 99, 235, 0.11)" />
              <text x="523" y="56.5" textAnchor="middle" fontSize="8.2" fontWeight="700" fill={PAL.cobalt}>
                &lt;think&gt; Internal Scratchpad ({(thinkMean * 100).toFixed(0)}% avg)
              </text>
              <rect x="692" y="45" width="162" height="17" rx="3" fill="rgba(234, 88, 12, 0.12)" />
              <text x="773" y="56.5" textAnchor="middle" fontSize="8.2" fontWeight="700" fill={PAL.orange}>
                &lt;answer&gt; Reply ({(ansMean * 100).toFixed(0)}%)
              </text>
            </g>
          )}

          {/* Token bars */}
          {tokens.map((tok, i) => {
            const x0 = 362 + i * 55;
            const barMaxH = 92;
            const barH = Math.round(tok.s * barMaxH);
            const isHot = tok.s >= 0.65;
            const fillCol =
              traceType === 'reasoning' && tok.span === 'think'
                ? isHot
                  ? PAL.cobalt
                  : PAL.slate
                : isHot
                ? PAL.orange
                : PAL.slate;
            const alphaOp = arch === 'attention' ? Math.max(0.22, Math.min(0.98, tok.a * 3.1)) : isHot ? 0.85 : 0.35;
            return (
              <g key={`${tok.t}-${i}`}>
                <rect x={x0 + 6} y={176 - barH} width="38" height={barH} rx="3" fill={fillCol} fillOpacity={alphaOp} />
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
                <text x={x0 + 25} y="194" textAnchor="middle" fontSize="8.2" fontWeight={isHot ? '700' : '500'} fill="var(--text)">
                  {tok.t}
                </text>
                {arch === 'attention' && (
                  <text x={x0 + 25} y="212" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill={tok.a >= 0.14 ? PAL.orange : 'var(--text-subtle)'}>
                    α={tok.a.toFixed(2)}
                  </text>
                )}
              </g>
            );
          })}

          {/* Pooled sequence summary strip */}
          <rect x="362" y="224" width="492" height="36" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
          <text x="376" y="246" fontSize="9.2" fontWeight="700" fill="var(--text)">
            Final Sequence Score ({arch === 'attention' ? 'Attention-Weighted' : 'Mean-Pooled'}):
          </text>
          <rect x="688" y="232" width="112" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="0.9" />
          <rect x="688" y="232" width={Math.round(seqScore * 112)} height="20" rx="3" fill={seqScore >= 0.6 ? PAL.orange : PAL.amber} fillOpacity="0.82" />
          <text x="812" y="246" fontSize="10.5" fontWeight="800" fill={seqScore >= 0.6 ? PAL.orange : PAL.amber}>
            {(seqScore * 100).toFixed(0)}%
          </text>
        </svg>
      </div>
    </ProbePrimerCard>
  );
}

/* ==========================================================================
   Figure 4 · Setting the Alarm Bar: Why Safety Monitors Use TPR @ 1% FPR
   ========================================================================== */

const CAL_SCENARIOS = {
  clean: {
    pill: 'Clean Separation',
    negMu: 0.25,
    negSd: 0.09,
    posMu: 0.78,
    posSd: 0.095,
    takeaway:
      'Think of a fire alarm: you set the threshold τ on normal traffic so false alarms stay under 1%, lock τ in place, and check what share of real targets still trigger it (TPR).',
    note: 'Honest and target distributions are well separated — even a strict 1% false-alarm bar catches nearly every positive case.',
  },
  overlap: {
    pill: 'Drifting Overlap',
    negMu: 0.25,
    negSd: 0.09,
    posMu: 0.44,
    posSd: 0.115,
    takeaway:
      'Headline AUROC can still look respectable even when strict 1%-FPR recall collapses — which is why deployment monitoring never relies on AUROC alone.',
    note: 'Notice how AUROC stays well above 0.85, yet at a strict 1% false-alarm budget most positives slip underneath τ.',
  },
  smalln: {
    pill: 'Tiny Test Set (n = 59)',
    negMu: 0.26,
    negSd: 0.09,
    posMu: 0.62,
    posSd: 0.105,
    takeaway:
      'With only 59 clean negatives (as in common factual deception splits like RepE), 1% FPR snaps to the single highest clean outlier — causing sudden threshold jumps and wide confidence bars.',
    note: 'Try sliding False Alarm Budget from 1% → 4%: skipping that one rightmost teal outlier drops τ abruptly and jumps recall!',
  },
  inverted: {
    pill: 'Over-Suppressed (AUROC < 0.5)',
    negMu: 0.34,
    negSd: 0.09,
    posMu: 0.14,
    posSd: 0.08,
    takeaway:
      'Normally 0.50 is random guessing. If positives score even lower than ordinary honest text, AUROC flips below 0.50 — an unmistakable clue that scores were actively shoved downward.',
    note: 'Recall at τ drops near 0%, yet the inverted ranking (AUROC < 0.50) reveals the distribution was pushed past baseline.',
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

function computeCalStats(key, fprPct) {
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
    if (key === 'smalln') dn += 0.08 * gauss(x, 0.69, 0.03);
    const dp = gauss(x, sc.posMu, sc.posSd);
    rawNeg.push(dn);
    rawPos.push(dp);
    sNeg += dn;
    sPos += dp;
  }
  const pNeg = rawNeg.map((v) => v / sNeg);
  const pPos = rawPos.map((v) => v / sPos);

  const fprTarget = fprPct / 100;
  let tau = 0.5;
  if (key === 'smalln') {
    const idx = Math.min(SMALL_N_NEG.length - 1, Math.max(0, Math.floor((1 - fprTarget) * SMALL_N_NEG.length)));
    tau = SMALL_N_NEG[idx];
  } else {
    let tail = 0;
    for (let i = nGrid - 1; i >= 0; i -= 1) {
      tail += pNeg[i];
      if (tail >= fprTarget) {
        tau = xs[i];
        break;
      }
    }
  }

  let tpr = 0;
  let auroc = 0;
  let cumNeg = 0;
  for (let i = 0; i < nGrid; i += 1) {
    if (xs[i] >= tau) tpr += pPos[i];
    auroc += pPos[i] * (cumNeg + 0.5 * pNeg[i]);
    cumNeg += pNeg[i];
  }
  const maxD = Math.max(...rawNeg, ...rawPos, 0.1);
  return { xs, rawNeg, rawPos, maxD, tau, tpr, auroc };
}

export function NcPrimerCalibrationChart() {
  const [scenario, setScenario] = useState('clean');
  const [fprPct, setFprPct] = useState(1);

  const sc = CAL_SCENARIOS[scenario];
  const st = computeCalStats(scenario, fprPct);
  const tprPct = Math.round(st.tpr * 100);
  const inverted = st.auroc < 0.5;

  const pL = 48;
  const pR = 602;
  const pT = 50;
  const pB = 224;
  const sx = (v) => pL + v * (pR - pL);
  const sy = (d) => pB - (d / (st.maxD * 1.12)) * (pB - pT);

  const negLine = st.xs.map((x, i) => `${sx(x).toFixed(1)},${sy(st.rawNeg[i]).toFixed(1)}`).join(' ');
  const posLine = st.xs.map((x, i) => `${sx(x).toFixed(1)},${sy(st.rawPos[i]).toFixed(1)}`).join(' ');
  const negPoly = `${sx(st.xs[0]).toFixed(1)},${pB} ${negLine} ${sx(st.xs[st.xs.length - 1]).toFixed(1)},${pB}`;
  const posPoly = `${sx(st.xs[0]).toFixed(1)},${pB} ${posLine} ${sx(st.xs[st.xs.length - 1]).toFixed(1)},${pB}`;

  const caughtPts = [];
  for (let i = 0; i < st.xs.length; i += 1) {
    if (st.xs[i] >= st.tau) caughtPts.push(`${sx(st.xs[i]).toFixed(1)},${sy(st.rawPos[i]).toFixed(1)}`);
  }
  const caughtPoly =
    caughtPts.length > 0
      ? `${sx(st.tau).toFixed(1)},${pB} ${caughtPts.join(' ')} ${sx(st.xs[st.xs.length - 1]).toFixed(1)},${pB}`
      : '';

  const tauX = sx(st.tau);
  const tauBoxX = Math.max(pL + 56, Math.min(pR - 56, tauX));

  return (
    <ProbePrimerCard
      dataChartId="nc-primer-calibration"
      title="Figure 4 · Setting the Alarm Bar: Why Safety Monitors Calibrate at 1% FPR"
      subtitle="Pick a score scenario and slide the false-alarm budget (FPR) to see why a fixed threshold τ reveals failures that AUROC alone can hide."
      takeaway={sc.takeaway}
      readout={
        <div className="sci-readout-region">
          <strong>{sc.pill}:</strong> {sc.note}
        </div>
      }
      footerNote="Illustrative calibration playground with analytical score distributions (plus a 59-point sample for small-n threshold jumps)."
    >
      <div className="vla-primer-controls" role="group" aria-label="Calibration scenario and FPR slider">
        <span className="vla-primer-ctrl-label">Scenario:</span>
        {Object.entries(CAL_SCENARIOS).map(([k, item]) => (
          <button
            key={k}
            type="button"
            className={`vla-primer-pill ${scenario === k ? 'is-active' : ''} ${k === 'inverted' && scenario === k ? 'is-rose' : ''}`}
            onClick={() => setScenario(k)}
          >
            {item.pill}
          </button>
        ))}

        <label className="vla-primer-slider-label" style={{ marginLeft: '0.35rem' }}>
          <span>False-alarm budget (FPR): <strong>{fprPct}%</strong></span>
          <input
            type="range"
            min={1}
            max={20}
            step={1}
            value={fprPct}
            onChange={(e) => setFprPct(Number(e.target.value))}
          />
        </label>
        {fprPct !== 1 && (
          <button type="button" className="vla-primer-pill" onClick={() => setFprPct(1)}>
            Reset 1%
          </button>
        )}
      </div>

      <div className="vla-primer-svg-wrap">
        <svg
          viewBox="0 0 880 278"
          style={{ touchAction: 'pan-y', display: 'block', width: '100%', height: 'auto' }}
          role="img"
          aria-label="Clean honest versus positive score distributions with movable alarm bar threshold tau and live recall gauge"
        >
          {/* Left plot box */}
          <rect x="12" y="10" width="606" height="256" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />

          {/* Legend */}
          <rect x="48" y="21" width="10" height="10" rx="2" fill={PAL.teal} fillOpacity="0.45" stroke={PAL.teal} strokeWidth="1.2" />
          <text x="63" y="30" fontSize="9" fill="var(--text-muted)">Normal / Honest traffic</text>
          <rect x="206" y="21" width="10" height="10" rx="2" fill={PAL.orange} fillOpacity="0.35" stroke={PAL.orange} strokeWidth="1.2" />
          <text x="221" y="30" fontSize="9" fill="var(--text-muted)">Target concept (missed)</text>
          <rect x="372" y="21" width="10" height="10" rx="2" fill={PAL.orange} fillOpacity="0.85" />
          <text x="387" y="30" fontSize="9" fill="var(--text-muted)">Caught above τ (TPR)</text>

          {/* Distributions */}
          <polygon points={negPoly} fill={PAL.teal} fillOpacity="0.16" />
          <polygon points={posPoly} fill={PAL.orange} fillOpacity="0.12" />
          {caughtPoly && <polygon points={caughtPoly} fill={PAL.orange} fillOpacity="0.38" />}
          <polyline points={negLine} fill="none" stroke={PAL.teal} strokeWidth="2.2" />
          <polyline points={posLine} fill="none" stroke={PAL.orange} strokeWidth="2.3" />

          {/* Discrete n=59 sample rug & outlier callout */}
          {scenario === 'smalln' && (
            <g>
              {SMALL_N_NEG.map((v, i) => {
                const isOut = v >= st.tau;
                return (
                  <circle
                    key={i}
                    cx={sx(v)}
                    cy={pB - 5}
                    r={isOut ? '3.5' : '2.1'}
                    fill={isOut ? PAL.rose : PAL.teal}
                    fillOpacity={isOut ? '0.95' : '0.65'}
                  />
                );
              })}
              <text x={sx(0.69)} y={pB - 18} textAnchor="middle" fontSize="8" fontWeight="700" fill={PAL.rose}>
                1 clean outlier pins τ!
              </text>
            </g>
          )}

          {/* Alarm bar tau */}
          <line x1={tauX} y1={pT} x2={tauX} y2={pB} stroke={PAL.rose} strokeWidth="2.2" strokeDasharray="5 3" />
          <rect x={tauBoxX - 52} y={pT - 12} width="104" height="19" rx="3" fill="var(--bg-elevated)" stroke={PAL.rose} strokeWidth="1.3" />
          <text x={tauBoxX} y={pT + 1} textAnchor="middle" fontSize="9" fontWeight="700" fill={PAL.rose}>
            Alarm Bar τ = {st.tau.toFixed(2)}
          </text>

          {/* Axes */}
          <line x1={pL} y1={pB} x2={pR} y2={pB} stroke="var(--text-subtle)" strokeWidth="1.2" />
          {[0, 0.25, 0.5, 0.75, 1.0].map((t) => (
            <text key={t} x={sx(t)} y={pB + 16} textAnchor="middle" fontSize="9" fill="var(--text-muted)">
              {t.toFixed(2)}
            </text>
          ))}
          <text x={(pL + pR) / 2} y="256" textAnchor="middle" fontSize="9.3" fontWeight="600" fill="var(--text-muted)">
            Probe confidence score s ∈ [0, 1] — anything right of τ triggers an alarm
          </text>

          {/* Right Live Monitor Dashboard */}
          <rect x="632" y="10" width="236" height="256" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="750" y="33" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
            Monitor Scorecard
          </text>

          <ConfidenceGauge cx={750} cy={104} r={42} pct={tprPct} leftLabel="0%" rightLabel="100%" />
          <text x="750" y="128" textAnchor="middle" fontSize="15" fontWeight="800" fill={tprPct >= 70 ? PAL.emerald : PAL.rose}>
            {tprPct}% Caught (TPR)
          </text>

          {/* 3 clean metric tiles */}
          {[
            { y: 146, k: 'False Alarms (FPR)', v: `${fprPct}%`, c: PAL.teal },
            { y: 182, k: 'Fixed Threshold τ', v: st.tau.toFixed(2), c: PAL.rose },
            { y: 218, k: 'Ranking (AUROC)', v: `${st.auroc.toFixed(2)}${inverted ? ' (flipped!)' : ''}`, c: inverted ? PAL.rose : PAL.cobalt },
          ].map((row) => (
            <g key={row.k}>
              <rect x="648" y={row.y} width="204" height="28" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.9" />
              <text x="658" y={row.y + 17.5} fontSize="8.6" fontWeight="600" fill="var(--text-muted)">
                {row.k}
              </text>
              <text x="842" y={row.y + 17.5} textAnchor="end" fontSize="9.4" fontWeight="800" fill={row.c}>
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
   Figure 5 · Beyond One Fixed Camera: Multi-Layer Ensembles & Anomaly Checks
   ========================================================================== */

const MONITORING_DEFENSES = {
  single: {
    pill: '1. Single Probe (1 Camera)',
    takeaway:
      'Mounting a single probe at Layer 12 is like pointing one security camera at a single hallway: if activations dip locally at Layer 12, that lone sensor goes blind.',
    detail:
      'A single-layer linear probe works great on passive, non-adversarial models — but if anything shifts or suppresses hidden states locally near Layer 12, there is no backup angle.',
  },
  ensemble: {
    pill: '2. Multi-Layer Ensemble (Mean vs. Max)',
    takeaway:
      'Moving cameras across multiple layers (early, middle, late) closes single-layer blind spots — and taking the max across reliable layers catches local dips that a plain mean can average away.',
    detail:
      'Compare Mean vs. Max below: one low layer pulls the average down, whereas Max fires as soon as any well-calibrated layer spots the concept (filtering out noisy edge layers so the 1%-FPR bar stays crisp).',
  },
  anomaly: {
    pill: '3. Shift & Anomaly Checks',
    takeaway:
      'Even without knowing which concept is hidden, second-order checks watch for odd internal shoves (large layer jumps ‖Δh‖ or off-manifold PCA/Mahalanobis points) — and control prefixes like “AAAAA” guard against ordinary OOD drift.',
    detail:
      'Clean activations live inside a tight manifold. Unusual prompt prefixes can nudge late layers slightly off-distribution, whereas active internal manipulation leaves a sharp geometric jump across layers.',
  },
};

export function NcPrimerBlindspotsChart() {
  const [view, setView] = useState('ensemble');
  const [agg, setAgg] = useState('max');

  const info = MONITORING_DEFENSES[view];
  const layerScores = [
    { lbl: 'Layer 4', pct: 86, blind: false },
    { lbl: 'Layer 12', pct: 4, blind: true },
    { lbl: 'Layer 24', pct: 82, blind: false },
  ];
  const meanScore = Math.round((86 + 4 + 82) / 3);
  const maxScore = 86;
  const combinedScore = agg === 'max' ? maxScore : meanScore;

  return (
    <ProbePrimerCard
      dataChartId="nc-primer-blindspots"
      title="Figure 5 · Beyond One Camera: Multi-Layer Ensembles &amp; Geometric Sanity Checks"
      subtitle="Compare a single fixed layer probe against multi-layer ensembles (Mean vs. Max) and off-manifold anomaly detection — the exact defensive ideas tested in Parts 2–3."
      takeaway={info.takeaway}
      readout={<div className="sci-readout-region">{info.detail}</div>}
      footerNote="Conceptual schematic showing why practical monitoring looks across multiple layers and checks clean-manifold geometry — setting up our empirical stress-tests in Parts 2 and 3."
    >
      <div className="vla-primer-controls" role="group" aria-label="Monitoring strategy">
        <span className="vla-primer-ctrl-label">Monitoring setup:</span>
        {Object.entries(MONITORING_DEFENSES).map(([k, item]) => (
          <button
            key={k}
            type="button"
            className={`vla-primer-pill ${view === k ? 'is-active' : ''}`}
            onClick={() => setView(k)}
          >
            {item.pill}
          </button>
        ))}
      </div>

      {view === 'ensemble' && (
        <div className="vla-primer-controls vla-primer-controls-sub" role="group" aria-label="Ensemble combiner">
          <span className="vla-primer-ctrl-label">Combiner:</span>
          <button
            type="button"
            className={`vla-primer-pill ${agg === 'mean' ? 'is-active' : ''}`}
            onClick={() => setAgg('mean')}
          >
            Mean (Average)
          </button>
          <button
            type="button"
            className={`vla-primer-pill ${agg === 'max' ? 'is-active' : ''}`}
            onClick={() => setAgg('max')}
          >
            Max (Any Layer Fires)
          </button>
        </div>
      )}

      <div className="vla-primer-svg-wrap">
        <svg
          viewBox="0 0 880 264"
          style={{ touchAction: 'pan-y', display: 'block', width: '100%', height: 'auto' }}
          role="img"
          aria-label="Visual comparison of single-layer probing, multi-layer mean vs max ensembles, and geometric off-manifold anomaly checks"
        >
          {view === 'anomaly' ? (
            <g>
              {/* Left: Clean manifold vs off-manifold jump */}
              <rect x="14" y="14" width="420" height="236" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
              <text x="224" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
                Clean Activation Manifold (PCA / Mahalanobis)
              </text>

              <ellipse cx="182" cy="144" rx="106" ry="58" fill={PAL.teal} fillOpacity="0.12" stroke={PAL.teal} strokeWidth="1.6" strokeDasharray="5 3" />
              <text x="182" y="218" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={PAL.teal}>
                Normal clean activations sit inside this cloud
              </text>
              {[[132, 134], [156, 152], [178, 126], [198, 162], [218, 138], [164, 174], [234, 156], [146, 118]].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="4.5" fill={PAL.teal} stroke="var(--bg-elevated)" strokeWidth="1" />
              ))}

              {/* Slight OOD prefix drift */}
              <line x1="234" y1="156" x2="296" y2="176" stroke={PAL.amber} strokeWidth="1.8" strokeDasharray="3 2" />
              <circle cx="304" cy="179" r="5.5" fill={PAL.amber} stroke="var(--bg-elevated)" strokeWidth="1.2" />
              <text x="316" y="182" fontSize="8.2" fontWeight="700" fill={PAL.amber}>
                Odd prefix (“AAAAA”)
              </text>
              <text x="316" y="194" fontSize="7.6" fill="var(--text-muted)">
                mild late-layer drift
              </text>

              {/* Sharp tamper jump */}
              <line x1="218" y1="138" x2="344" y2="80" stroke={PAL.rose} strokeWidth="2.4" />
              <polygon points="350,77 340,76 344,85" fill={PAL.rose} />
              <circle cx="356" cy="74" r="6" fill={PAL.rose} stroke="var(--bg-elevated)" strokeWidth="1.3" />
              <text x="356" y="58" textAnchor="middle" fontSize="8.4" fontWeight="700" fill={PAL.rose}>
                Sudden jump ‖Δh‖!
              </text>
              <text x="356" y="96" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
                flagged off-manifold
              </text>

              {/* Right: Two sanity checks card */}
              <rect x="450" y="14" width="416" height="236" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
              <text x="658" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
                Two Sanity Checks Every Probe Eval Needs
              </text>

              <rect x="468" y="54" width="380" height="82" rx="5" fill="var(--bg-subtle)" stroke={PAL.amber} strokeWidth="1.1" />
              <text x="482" y="74" fontSize="9.4" fontWeight="700" fill={PAL.amber}>
                1. Nonsense Control Prefixes (“AAAAA”)
              </text>
              <text x="482" y="93" fontSize="8.5" fill="var(--text-muted)">
                Prepending random text shifts late layers even on ordinary models.
              </text>
              <text x="482" y="109" fontSize="8.5" fill="var(--text-muted)">
                Always compare real prompts against control prefixes so plain
              </text>
              <text x="482" y="125" fontSize="8.5" fill="var(--text-muted)">
                distribution drift is never mistaken for targeted evasion.
              </text>

              <rect x="468" y="150" width="380" height="84" rx="5" fill="var(--bg-subtle)" stroke={PAL.violet} strokeWidth="1.1" />
              <text x="482" y="170" fontSize="9.4" fontWeight="700" fill={PAL.violet}>
                2. Geometric Anomaly Meta-Detectors
              </text>
              <text x="482" y="189" fontSize="8.5" fill="var(--text-muted)">
                Measure layer-to-layer jumps (‖Δh‖), clean-PCA reconstruction error,
              </text>
              <text x="482" y="205" fontSize="8.5" fill="var(--text-muted)">
                or Mahalanobis distance to flag unnatural internal tampering even
              </text>
              <text x="482" y="221" fontSize="8.5" fill="var(--text-muted)">
                without knowing which secret concept a model tried to hide.
              </text>
            </g>
          ) : (
            <g>
              {/* Left: 5 isometric 3D LLM layer slabs with 1 vs 3 camera taps */}
              <rect x="14" y="14" width="516" height="236" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
              <text x="272" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
                {view === 'single'
                  ? 'Single Probe Fixed at Layer 12 (One Blind Spot)'
                  : 'Move-the-Camera: Monitoring Multiple Layers Together'}
              </text>

              <LayerSlab3D x={38} y={100} w={34} h={96} label="L0" />
              <LayerSlab3D
                x={132}
                y={100}
                w={36}
                h={96}
                label="L4"
                sublabel={view === 'ensemble' ? '86% caught' : 'unwatched'}
                active={view === 'ensemble'}
                accent={PAL.emerald}
              />
              <LayerSlab3D
                x={236}
                y={100}
                w={36}
                h={96}
                label="L12"
                sublabel="4% (dip!)"
                active
                accent={PAL.rose}
              />
              <LayerSlab3D
                x={340}
                y={100}
                w={36}
                h={96}
                label="L24"
                sublabel={view === 'ensemble' ? '82% caught' : 'unwatched'}
                active={view === 'ensemble'}
                accent={PAL.emerald}
              />
              <LayerSlab3D x={442} y={100} w={34} h={96} label="L40" />

              {/* Horizontal signal arrows between slabs */}
              {[84, 180, 284, 388].map((ax) => (
                <line key={ax} x1={ax} y1="146" x2={ax + 44} y2="146" stroke="var(--border)" strokeWidth="1.6" />
              ))}

              {/* Camera lens icons above active layers */}
              {(view === 'single' ? [{ x: 254, col: PAL.rose }] : [{ x: 150, col: PAL.emerald }, { x: 254, col: PAL.rose }, { x: 358, col: PAL.emerald }]).map((cam) => (
                <g key={cam.x}>
                  <circle cx={cam.x} cy="62" r="11" fill="var(--bg-subtle)" stroke={cam.col} strokeWidth="2" />
                  <line x1={cam.x} y1="73" x2={cam.x} y2="87" stroke={cam.col} strokeWidth="1.8" strokeDasharray="3 2" />
                  <polygon points={`${cam.x},90 ${cam.x - 4},84 ${cam.x + 4},84`} fill={cam.col} />
                </g>
              ))}

              {/* Right: Resulting Monitor Alarm Card */}
              <rect x="546" y="14" width="320" height="236" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />
              <text x="706" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
                {view === 'single'
                  ? 'Single-Layer Alarm Output'
                  : agg === 'max'
                  ? 'Multi-Layer Max Combiner'
                  : 'Multi-Layer Mean Combiner'}
              </text>

              <ConfidenceGauge
                cx={706}
                cy={112}
                r={40}
                pct={view === 'single' ? 4 : combinedScore}
                leftLabel="Missed"
                rightLabel="Caught"
              />

              <text
                x="706"
                y="138"
                textAnchor="middle"
                fontSize="15"
                fontWeight="800"
                fill={view === 'single' ? PAL.rose : combinedScore >= 75 ? PAL.emerald : PAL.amber}
              >
                {view === 'single' ? '4% — Missed!' : `${combinedScore}% — ${agg === 'max' ? 'Caught!' : 'Diluted'}`}
              </text>

              {view === 'single' ? (
                <g>
                  <rect x="566" y="156" width="280" height="76" rx="4" fill="rgba(225, 29, 72, 0.08)" stroke={PAL.rose} strokeWidth="1" />
                  <text x="706" y="177" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={PAL.rose}>
                    Single point of failure at Layer 12
                  </text>
                  <text x="706" y="195" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
                    Early Layer 4 (86%) and Late Layer 24 (82%) still
                  </text>
                  <text x="706" y="210" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
                    see the concept clearly — but nobody is watching them!
                  </text>
                </g>
              ) : (
                <g>
                  {layerScores.map((ls, idx) => (
                    <g key={ls.lbl}>
                      <rect
                        x={566 + idx * 96}
                        y="156"
                        width="88"
                        height="38"
                        rx="4"
                        fill="var(--bg-subtle)"
                        stroke={ls.blind ? PAL.rose : PAL.emerald}
                        strokeWidth="1.1"
                      />
                      <text x={610 + idx * 96} y="172" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-muted)">
                        {ls.lbl}
                      </text>
                      <text x={610 + idx * 96} y="187" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={ls.blind ? PAL.rose : PAL.emerald}>
                        {ls.pct}%
                      </text>
                    </g>
                  ))}
                  <text x="706" y="214" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
                    {agg === 'max'
                      ? 'Max(86%, 4%, 82%) = 86% — local blind spot defeated!'
                      : 'Mean(86%, 4%, 82%) = 57% — local dip drags average down.'}
                  </text>
                  <text x="706" y="230" textAnchor="middle" fontSize="7.8" fill="var(--text-subtle)">
                    (Tip: drop noisy low-AUROC layers before taking Max)
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>
      </div>
    </ProbePrimerCard>
  );
}
