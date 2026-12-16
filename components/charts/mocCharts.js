'use client';

import React, { useMemo, useState } from 'react';

/* ==========================================================================
   Boosting Object Representation Learning via Motion and Object Continuity
   Delfosse*, Stammer*, Rothenbächer, Vittal & Kersting (ECML/PKDD 2023)
   arXiv:2211.09771 · Every metric extracted verbatim from LaTeX tables
   (073ObjectDetectionResults.tex, 074ObjectConsistencyResults.tex, Table 1,
   Table 2, App. G.3) and vector PDF figures of the camera-ready manuscript.
   Zero external chart dependencies; Swiss Editorial Light & Dark tokens.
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

function ChartCard({ title, subtitle, tabs, activeTab, onTabChange, legend, children, readout }) {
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
            {legend.map((item) => (
              <span key={item.label} className="sci-legend-chip is-active" style={{ cursor: 'default' }}>
                <span
                  className="sci-legend-swatch"
                  style={{
                    backgroundColor: item.dashed ? 'transparent' : item.color,
                    borderTop: item.dashed ? `2.5px solid ${item.color}` : 'none',
                    height: item.dashed ? '2.5px' : '9px',
                    width: item.dashed ? '14px' : '9px',
                    borderRadius: item.dashed ? '0' : '2px',
                  }}
                />
                {item.label}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="sci-chart-body">{children}</div>
      {readout && <div className="sci-chart-readout">{readout}</div>}
    </figure>
  );
}

/* --------------------------------------------------------------------------
   Exact Paper Data (ECML/PKDD 2023 Camera-Ready .tex Tables & Vector PDFs)
   -------------------------------------------------------------------------- */

const GAMES8 = [
  { id: 'airraid', name: 'Air Raid', short: 'Air Raid', ofF1: 85.4, spF1: 51.3, spF1s: 3.2, woF1: 89.7, woF1s: 1.2, mocF1: 91.5, mocF1s: 1.0, spAcc: 0.1, woAcc: 63.4, mocAcc: 67.4, spAp: 22.6, woAp: 67.9, mocAp: 67.4, slatAri: 3.3, slatMocAri: 100.0, spSteps: 2600, mocSteps: 300, spAmi: 38.8, mocAmi: 55.3, slatAmi: 30.5, slatMocAmi: 3.4, fsa1: [45.8, 58.0, 59.5], fsa4: [57.7, 58.3, 66.9], fsa16: [69.7, 75.3, 83.1], fsa64: [78.0, 85.6, 84.4], cluster: [70.5, 83.6, 81.4] },
  { id: 'boxing', name: 'Boxing', short: 'Boxing', ofF1: 92.9, spF1: 58.8, spF1s: 4.6, woF1: 91.8, woF1s: 0.4, mocF1: 92.1, mocF1s: 0.7, spAcc: 21.4, woAcc: 77.2, mocAcc: 77.1, spAp: 12.5, woAp: 59.7, mocAp: 62.5, slatAri: 13.8, slatMocAri: 95.9, spSteps: 2200, mocSteps: 240, spAmi: 13.2, mocAmi: 81.7, slatAmi: 40.3, slatMocAmi: 77.9, fsa1: [51.8, 80.4, 95.4], fsa4: [46.8, 93.2, 96.7], fsa16: [60.0, 90.2, 94.9], fsa64: [57.6, 94.7, 95.2], cluster: [57.3, 92.5, 96.4] },
  { id: 'carnival', name: 'Carnival', short: 'Carnival', ofF1: 94.6, spF1: 51.6, spF1s: 7.8, woF1: 93.1, woF1s: 1.5, mocF1: 93.0, mocF1s: 1.2, spAcc: 1.9, woAcc: 40.9, mocAcc: 41.3, spAp: 20.5, woAp: 42.9, mocAp: 42.1, slatAri: 9.2, slatMocAri: 99.1, spSteps: 420, mocSteps: 350, spAmi: 57.6, mocAmi: 75.7, slatAmi: 16.2, slatMocAmi: 14.0, fsa1: [0.0, 46.1, 48.1], fsa4: [0.0, 48.7, 70.2], fsa16: [0.0, 76.7, 77.0], fsa64: [0.0, 96.5, 97.4], cluster: [0.0, 93.5, 86.7] },
  { id: 'mspacman', name: 'Ms. Pacman', short: 'Ms. Pac.', ofF1: 98.7, spF1: 0.5, spF1s: 1.0, woF1: 91.4, woF1s: 0.3, mocF1: 91.5, mocF1s: 0.4, spAcc: 0.0, woAcc: 55.7, mocAcc: 55.5, spAp: 0.1, woAp: 30.6, mocAp: 29.1, slatAri: 5.9, slatMocAri: 95.9, spSteps: null, mocSteps: 350, spAmi: 0.0, mocAmi: 78.7, slatAmi: 3.4, slatMocAmi: 16.2, fsa1: [0.0, 32.9, 65.9], fsa4: [2.5, 35.7, 77.6], fsa16: [3.3, 62.5, 84.1], fsa64: [0.8, 79.5, 92.0], cluster: [0.8, 62.6, 84.1] },
  { id: 'pong', name: 'Pong', short: 'Pong', ofF1: 98.8, spF1: 0.2, spF1s: 0.3, woF1: 97.6, woF1s: 0.2, mocF1: 92.8, mocF1s: 1.3, spAcc: 0.0, woAcc: 89.9, mocAcc: 66.7, spAp: 0.3, woAp: 16.8, mocAp: 17.4, slatAri: 0.0, slatMocAri: 76.5, spSteps: null, mocSteps: 270, spAmi: 0.0, mocAmi: 93.0, slatAmi: 8.7, slatMocAmi: 88.4, fsa1: [0.0, 68.0, 83.7], fsa4: [0.0, 75.0, 98.3], fsa16: [0.0, 85.4, 98.6], fsa64: [0.0, 95.7, 98.7], cluster: [0.0, 94.0, 98.7] },
  { id: 'riverraid', name: 'Riverraid', short: 'Riverraid', ofF1: 63.9, spF1: 65.0, spF1s: 1.2, woF1: 68.6, woF1s: 1.1, mocF1: 69.1, mocF1s: 1.0, spAcc: 3.5, woAcc: 30.6, mocAcc: 32.1, spAp: 16.9, woAp: 28.5, mocAp: 28.2, slatAri: 6.6, slatMocAri: 97.6, spSteps: 3400, mocSteps: 270, spAmi: 66.6, mocAmi: 71.9, slatAmi: 10.2, slatMocAmi: 29.8, fsa1: [51.5, 34.0, 61.4], fsa4: [60.1, 47.3, 78.3], fsa16: [59.9, 61.4, 80.9], fsa64: [69.7, 75.8, 87.8], cluster: [79.1, 65.8, 66.2] },
  { id: 'spaceinvaders', name: 'Space Invaders', short: 'Sp. Inv.', ofF1: 90.8, spF1: 86.5, spF1s: 7.4, woF1: 86.3, woF1s: 2.6, mocF1: 87.2, mocF1s: 0.3, spAcc: 11.4, woAcc: 11.3, mocAcc: 11.1, spAp: 29.2, woAp: 34.5, mocAp: 35.5, slatAri: 0.0, slatMocAri: 96.4, spSteps: 430, mocSteps: 290, spAmi: 30.6, mocAmi: 77.2, slatAmi: 8.7, slatMocAmi: 11.2, fsa1: [0.0, 29.4, 63.2], fsa4: [0.0, 40.3, 60.2], fsa16: [0.0, 70.0, 66.5], fsa64: [0.0, 75.7, 70.6], cluster: [0.0, 78.2, 80.1] },
  { id: 'tennis', name: 'Tennis', short: 'Tennis', ofF1: 80.6, spF1: 0.0, spF1s: 0.0, woF1: 62.7, woF1s: 6.3, mocF1: 62.6, mocF1s: 8.0, spAcc: 0.0, woAcc: 32.1, mocAcc: 32.6, spAp: 0.0, woAp: 14.0, mocAp: 14.7, slatAri: 0.8, slatMocAri: 99.8, spSteps: null, mocSteps: 260, spAmi: 0.0, mocAmi: 26.2, slatAmi: 14.7, slatMocAmi: 56.1, fsa1: [0.0, 34.6, 38.7], fsa4: [0.0, 35.3, 40.1], fsa16: [0.0, 34.0, 41.0], fsa64: [0.0, 42.3, 59.3], cluster: [0.0, 42.1, 50.6] },
];

// Few-shot avg across 8 games (1, 4, 16, 64 shots; SPACE from exact .tex, SLAT from Fig. 6 vector PDF)
const FSA_SHOTS = [1, 4, 16, 64];
const FSA_AVG = {
  space: [18.6, 20.9, 24.1, 25.8],
  spaceWoOc: [47.9, 54.2, 69.4, 80.7],
  spaceMoc: [64.5, 73.5, 78.3, 85.7],
  slat: [33.3, 42.4, 46.7, 49.8],
  slatMoc: [48.3, 61.3, 67.2, 71.7],
};

// Table 2 & Appendix G.3: Downstream Concept-Bottleneck RL (5 seeds: Boxing & Pong)
const RL_SUMMARY = {
  boxing: {
    name: 'Boxing',
    human: 4.3,
    avg: { random: -0.5, randomS: 2.0, space: -3.5, spaceS: 4.3, woOc: 4.7, woOcS: 7.8, moc: 8.4, mocS: 9.9, info: 36.0, infoS: 17.0 },
    best: { random: 2.6, randomS: 3.3, space: 3.8, spaceS: 6.5, woOc: 18.1, woOcS: 17.1, moc: 21.9, mocS: 14.5, info: 52.1, infoS: 3.5 },
    seeds: [
      { seed: 0, random: '-2.9 ± 10.6', info: '28.4 ± 14.6', space: '-3.7 ± 5.8', woOc: '18.1 ± 17.1', moc: '14.6 ± 9.5' },
      { seed: 1, random: '-0.8 ± 4.9', info: '52.1 ± 3.5', space: '-3.7 ± 8.0', woOc: '-0.3 ± 7.3', moc: '-2.1 ± 6.1' },
      { seed: 2, random: '-1.3 ± 4.7', info: '43.9 ± 2.2', space: '-5.6 ± 5.9', woOc: '5.4 ± 5.9', moc: '9.3 ± 8.1' },
      { seed: 3, random: '2.6 ± 3.3', info: '35.8 ± 13.7', space: '-3.5 ± 7.4', woOc: '0.6 ± 6.8', moc: '21.9 ± 14.5' },
      { seed: 4, random: '-0.1 ± 3.6', info: '8.8 ± 19.9', space: '3.8 ± 6.5', woOc: '-0.9 ± 9.3', moc: '-1.9 ± 8.0' },
    ],
  },
  pong: {
    name: 'Pong',
    human: 9.3,
    avg: { random: -20.5, randomS: 0.3, space: -21.0, spaceS: 0.5, woOc: -16.0, woOcS: 4.4, moc: -11.0, mocS: 12.0, info: 20.0, infoS: 1.3 },
    best: { random: -20.1, randomS: 0.7, space: -19.9, spaceS: 0.8, woOc: -9.2, woOcS: 10.2, moc: 4.8, mocS: 11.3, info: 21.0, infoS: 0.0 },
    seeds: [
      { seed: 0, random: '-20.8 ± 0.4', info: '21.0 ± 0.0', space: '-21.0*', woOc: '-20.0 ± 1.0', moc: '-20.9 ± 0.3' },
      { seed: 1, random: '-20.6 ± 0.6', info: '21.0 ± 0.0', space: '-19.9 ± 0.8', woOc: '-14.0 ± 4.1', moc: '-18.3 ± 2.1' },
      { seed: 2, random: '-20.1 ± 0.7', info: '18.0 ± 0.0', space: '-21.0 ± 0.0', woOc: '-16.3 ± 3.2', moc: '4.8 ± 11.3' },
      { seed: 3, random: '-20.7 ± 0.6', info: '21.0 ± 0.0', space: '-21.0*', woOc: '-19.3 ± 1.8', moc: '-19.5 ± 0.8' },
      { seed: 4, random: '-20.5 ± 0.5', info: '20.0 ± 0.0', space: '-20.5 ± 0.8', woOc: '-9.2 ± 10.2', moc: '-2.5 ± 14.9' },
    ],
  },
};

/* ==========================================================================
   FIG 1 — Motivation: Type I (Detection) vs Type II (Encoding) Failure Modes
   ========================================================================== */

export function MocFig1TypeErrors() {
  const [mode, setMode] = useState('space'); // 'space' | 'moc'
  const [hoverIdx, setHoverIdx] = useState(null);

  const W = 860;
  const H = 290;
  const M = { l: 50, r: 18, t: 24, b: 50 };
  const pW = W - M.l - M.r;
  const pH = H - M.t - M.b;
  const sy = (v) => M.t + ((100 - Math.max(0, Math.min(100, v))) / 100) * pH;
  const isMoc = mode === 'moc';
  const hov = hoverIdx != null ? GAMES8[hoverIdx] : null;

  return (
    <ChartCard
      title="Figure 1 · Type I (Detection) vs. Type II (Encoding) Errors of Reconstruction-Only Discovery"
      subtitle="Compare vanilla SPACE against SPACE+MOC on both object localization (Detection F1) and downstream usability (64-shot linear classification accuracy). Even when vanilla SPACE detects objects cleanly (Space Invaders 86.5% F1), reconstruction-only embeddings collapse to 0.0% classification accuracy."
      tabs={[
        { id: 'space', label: 'Baseline SPACE (Type I & II Errors)' },
        { id: 'moc', label: 'SPACE + MOC (Both Errors Solved)' },
      ]}
      activeTab={mode}
      onTabChange={setMode}
      legend={[
        { label: 'Object Detection F1 (%) · Type I', color: COLORS.cobalt },
        { label: '64-Shot Linear Class. Acc (%) · Type II', color: COLORS.orange },
      ]}
      readout={
        hov ? (
          <>
            <strong>{hov.name} ({isMoc ? 'SPACE + MOC' : 'Baseline SPACE'}):</strong> Detection F1 ={' '}
            <strong style={{ color: COLORS.cobalt }}>{(isMoc ? hov.mocF1 : hov.spF1).toFixed(1)}%</strong>, 64-shot classification accuracy ={' '}
            <strong style={{ color: COLORS.orange }}>{(isMoc ? hov.fsa64[2] : hov.fsa64[0]).toFixed(1)}%</strong>.
            {!isMoc && hov.id === 'spaceinvaders' && ' Classic Type II failure: objects are localized (86.5% F1) yet embeddings are completely non-separable (0.0%)!'}
            {!isMoc && hov.spF1 < 5 && ' Classic Type I failure: vanilla SPACE detects virtually zero moving foreground objects.'}
          </>
        ) : isMoc ? (
          <>
            <strong>With MOC Supervision:</strong> Motion priors fix Type I failures (mean F1 <code>39.2% → 85.0%</code>) and contrastive Object Continuity fixes Type II failures (mean 64-shot accuracy <code>25.8% → 85.7%</code>; Space Invaders jumps from <code>0.0% → 70.6%</code>, Pong from <code>0.0% → 98.7%</code>).
          </>
        ) : (
          <>
            <strong>Two Interdependent Failure Modes (Fig. 2 of paper):</strong> Vanilla SPACE suffers <strong>Type I</strong> detection collapse on Ms. Pacman (<code>0.5%</code>), Pong (<code>0.2%</code>), and Tennis (<code>0.0%</code>), and <strong>Type II</strong> latent clutter on Carnival (<code>51.6%</code> F1 → <code>0.0%</code> Acc) and Space Invaders (<code>86.5%</code> F1 → <code>0.0%</code> Acc).
          </>
        )
      }
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="sci-svg" style={{ touchAction: 'pan-y' }} onMouseLeave={() => setHoverIdx(null)} role="img" aria-label="Detection F1 versus 64-shot classification accuracy across 8 Atari games">
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={`m1y-${v}`}>
            <line x1={M.l} y1={sy(v)} x2={W - M.r} y2={sy(v)} stroke="var(--border)" strokeDasharray="2 3" strokeWidth="0.9" />
            <text x={M.l - 7} y={sy(v) + 4} textAnchor="end" className="sci-axis-tick">{v}%</text>
          </g>
        ))}

        {GAMES8.map((g, gi) => {
          const gw = pW / GAMES8.length;
          const gx = M.l + gi * gw;
          const bw = 26;
          const mid = gx + gw / 2;
          const f1 = isMoc ? g.mocF1 : g.spF1;
          const fsa = isMoc ? g.fsa64[2] : g.fsa64[0];
          const isHov = hoverIdx === gi;
          return (
            <g key={g.id} onMouseEnter={() => setHoverIdx(gi)} style={{ cursor: 'pointer' }}>
              <rect x={gx} y={M.t} width={gw} height={pH} fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
              <rect x={mid - bw - 2} y={sy(f1)} width={bw} height={Math.max(2, H - M.b - sy(f1))} rx="2" fill={COLORS.cobalt} opacity={hoverIdx == null || isHov ? 0.92 : 0.42} />
              <rect x={mid + 2} y={sy(fsa)} width={bw} height={Math.max(2, H - M.b - sy(fsa))} rx="2" fill={COLORS.orange} opacity={hoverIdx == null || isHov ? 0.92 : 0.42} />
              <text x={mid - bw / 2 - 2} y={sy(f1) - 5} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill={COLORS.cobalt}>
                {f1.toFixed(0)}
              </text>
              <text x={mid + bw / 2 + 2} y={sy(fsa) - 5} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill={COLORS.orange}>
                {fsa.toFixed(0)}
              </text>
              {/* Callout badge for Space Invaders Type II paradox in baseline view */}
              {!isMoc && g.id === 'spaceinvaders' && (
                <text x={mid + bw / 2 + 2} y={sy(20)} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="800" fill={COLORS.rose}>
                  Type II!
                </text>
              )}
              <text x={mid} y={H - M.b + 17} textAnchor="middle" className="sci-axis-tick" fontWeight={isHov ? '700' : '500'}>
                {g.short}
              </text>
            </g>
          );
        })}
        <text x={15} y={M.t + pH / 2} textAnchor="middle" transform={`rotate(-90 15 ${M.t + pH / 2})`} className="sci-axis-label">Score (%)</text>
      </svg>
    </ChartCard>
  );
}

/* ==========================================================================
   FIG 2 — Method Architecture: Model-Agnostic MOC Training Pipeline
   ========================================================================== */

export function MocArchDiagram() {
  const [baseModel, setBaseModel] = useState('space'); // 'space' | 'slat'
  const [lambdaAlign, setLambdaAlign] = useState(0.5);

  const motionW = 1 - lambdaAlign;
  const ocW = lambdaAlign;

  return (
    <ChartCard
      title="Figure 2 · Model-Agnostic Motion & Object Continuity (MOC) Training Scheme"
      subtitle="Slide the scheduling parameter λ_align from early to late training, or swap base models (SPACE vs. Slot Attention): MOC injects temporal motion and continuity losses strictly during training while preserving fast single-frame inference."
      tabs={[
        { id: 'space', label: 'Base: SPACE (Grid VAE · z_pres, z_where, z_what)' },
        { id: 'slat', label: 'Base: Slot Attention (L Slots · α_l, enc_l)' },
      ]}
      activeTab={baseModel}
      onTabChange={setBaseModel}
      readout={
        <>
          <strong>MOC Loss Schedule (Eq. 4):</strong>{' '}
          <code>L^MOC = L^B + ({motionW.toFixed(2)})·L^M + ({ocW.toFixed(2)})·λ_OC·L^OC</code>.{' '}
          {lambdaAlign < 0.35
            ? 'Early phase: heavy Motion Supervision (L^M) aligns optical-flow masks α̂ to eliminate Type I localization errors.'
            : lambdaAlign > 0.65
              ? 'Late phase: contrastive Object Continuity (L^OC, λ_differ = −5 for matched pairs, +1 otherwise) pulls same-object encodings across t → t+1 together and pushes distinct classes apart.'
              : 'Balanced transition: both spatial localization (L^M) and temporal latent alignment (L^OC) co-adapt jointly.'}
        </>
      }
    >
      <div className="blend-arch-wrap">
        <div className="blend-arch-dial-bar">
          <span className="blend-arch-dial-lbl" style={{ color: COLORS.cobalt }}>
            Motion Weight (1−λ) = {Math.round(motionW * 100)}%
          </span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={lambdaAlign}
            aria-label="Training schedule lambda align"
            onChange={(e) => setLambdaAlign(parseFloat(e.target.value))}
            className="blend-arch-slider"
          />
          <span className="blend-arch-dial-lbl" style={{ color: COLORS.teal }}>
            Continuity Weight λ_align = {Math.round(ocW * 100)}%
          </span>
        </div>

        <svg viewBox="0 0 920 330" className="blend-arch-svg" role="img" aria-label="MOC training scheme integrating base object discovery with optical flow motion supervision and contrastive object continuity">
          <defs>
            <marker id="moc-arr-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 9 5 L 0 9 z" fill={COLORS.slate} /></marker>
            <marker id="moc-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 9 5 L 0 9 z" fill={COLORS.cobalt} /></marker>
            <marker id="moc-arr-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 9 5 L 0 9 z" fill={COLORS.teal} /></marker>
          </defs>

          {/* Upper Box: Base Detection Model (unchanged at inference!) */}
          <rect x="14" y="14" width="892" height="148" rx="6" fill="rgba(234, 88, 12, 0.04)" stroke={COLORS.orange} strokeWidth="1.5" strokeDasharray="6 3" />
          <text x="28" y="34" className="blend-svg-kicker" fill={COLORS.orange}>
            BASE OBJECT DISCOVERY MODEL · {baseModel === 'space' ? 'SPACE (UNMODIFIED SINGLE-FRAME INFERENCE)' : 'SLOT ATTENTION (UNMODIFIED SINGLE-FRAME INFERENCE)'}
          </text>

          {/* Input sequence */}
          <rect x="28" y="48" width="142" height="96" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="99" y="70" textAnchor="middle" className="blend-svg-title" fill="var(--text)">Frame Stack</text>
          <text x="99" y="90" textAnchor="middle" className="blend-svg-mono">{'{x_t} (T = 4)'}</text>
          <text x="99" y="111" textAnchor="middle" className="blend-svg-desc">Consecutive RGB</text>
          <text x="99" y="128" textAnchor="middle" className="blend-svg-desc">Atari-OCTA frames</text>

          {/* Encoder */}
          <rect x="206" y="48" width="132" height="96" rx="4" fill="var(--bg-elevated)" stroke={COLORS.emerald} strokeWidth="1.5" />
          <text x="272" y="72" textAnchor="middle" className="blend-svg-title" fill={COLORS.emerald}>Encoder</text>
          <text x="272" y="94" textAnchor="middle" className="blend-svg-desc">{baseModel === 'space' ? 'Spatial Grid CNN' : 'CNN + Iterative'}</text>
          <text x="272" y="112" textAnchor="middle" className="blend-svg-desc">{baseModel === 'space' ? '(16×16 cells)' : 'Slot Attention'}</text>
          <text x="272" y="131" textAnchor="middle" className="blend-svg-tiny" fill={COLORS.emerald}>Shared per frame</text>

          {/* Latents: loc + enc */}
          <rect x="374" y="48" width="114" height="96" rx="4" fill="var(--bg-elevated)" stroke={COLORS.cobalt} strokeWidth="1.7" />
          <text x="431" y="70" textAnchor="middle" className="blend-svg-title" fill={COLORS.cobalt}>loc</text>
          <text x="431" y="92" textAnchor="middle" className="blend-svg-mono">{baseModel === 'space' ? 'z_pres, z_where' : 'Masks α_l'}</text>
          <text x="431" y="115" textAnchor="middle" className="blend-svg-desc">Spatial location</text>
          <text x="431" y="131" textAnchor="middle" className="blend-svg-tiny" fill={COLORS.cobalt}>Type I target</text>

          <rect x="504" y="48" width="114" height="96" rx="4" fill="var(--bg-elevated)" stroke={COLORS.teal} strokeWidth="1.7" />
          <text x="561" y="70" textAnchor="middle" className="blend-svg-title" fill={COLORS.teal}>enc</text>
          <text x="561" y="92" textAnchor="middle" className="blend-svg-mono">{baseModel === 'space' ? 'z_what' : 'Slot vecs z_l'}</text>
          <text x="561" y="115" textAnchor="middle" className="blend-svg-desc">Latent identity</text>
          <text x="561" y="131" textAnchor="middle" className="blend-svg-tiny" fill={COLORS.teal}>Type II target</text>

          {/* Decoder & Base Loss */}
          <rect x="654" y="48" width="106" height="96" rx="4" fill="var(--bg-elevated)" stroke={COLORS.emerald} strokeWidth="1.4" />
          <text x="707" y="76" textAnchor="middle" className="blend-svg-title" fill={COLORS.emerald}>Decoder</text>
          <text x="707" y="98" textAnchor="middle" className="blend-svg-desc">Reconstruct</text>
          <text x="707" y="116" textAnchor="middle" className="blend-svg-mono">x̂_t</text>

          <rect x="786" y="64" width="106" height="64" rx="4" fill="rgba(234, 88, 12, 0.1)" stroke={COLORS.orange} strokeWidth="1.5" />
          <text x="839" y="88" textAnchor="middle" className="blend-svg-title" fill={COLORS.orange}>Base Loss</text>
          <text x="839" y="110" textAnchor="middle" className="blend-svg-mono" fill={COLORS.orange}>L^B (ELBO/MSE)</text>

          {/* Top row arrows */}
          <line x1="170" y1="96" x2="202" y2="96" stroke={COLORS.slate} strokeWidth="1.8" markerEnd="url(#moc-arr-s)" />
          <line x1="338" y1="96" x2="370" y2="96" stroke={COLORS.slate} strokeWidth="1.8" markerEnd="url(#moc-arr-s)" />
          <line x1="488" y1="96" x2="500" y2="96" stroke={COLORS.slate} strokeWidth="1.5" />
          <line x1="618" y1="96" x2="650" y2="96" stroke={COLORS.slate} strokeWidth="1.8" markerEnd="url(#moc-arr-s)" />
          <line x1="760" y1="96" x2="782" y2="96" stroke={COLORS.slate} strokeWidth="1.8" markerEnd="url(#moc-arr-s)" />

          {/* Lower Box: MOC Self-Supervised Temporal Losses */}
          <rect x="14" y="178" width="892" height="138" rx="6" fill="rgba(37, 99, 235, 0.04)" stroke={COLORS.cobalt} strokeWidth="1.5" strokeDasharray="6 3" />
          <text x="28" y="198" className="blend-svg-kicker" fill={COLORS.cobalt}>MOC SELF-SUPERVISED TEMPORAL TRAINING SCHEME (DROPPED AT INFERENCE)</text>

          {/* Optical Flow Box */}
          <rect x="28" y="210" width="218" height="92" rx="4" fill="var(--bg-elevated)" stroke={COLORS.cobalt} strokeWidth="1.6" />
          <text x="137" y="232" textAnchor="middle" className="blend-svg-title" fill={COLORS.cobalt}>1 · Optical Flow / Mode Diff</text>
          <text x="137" y="253" textAnchor="middle" className="blend-svg-mono">Masks α̂_t → loĉ_t</text>
          <text x="137" y="274" textAnchor="middle" className="blend-svg-desc">Extracts moving foreground masks</text>
          <text x="137" y="291" textAnchor="middle" className="blend-svg-tiny" fill={COLORS.cobalt}>Zero human labels needed</text>

          {/* Motion Loss Box */}
          <rect
            x="332"
            y="210"
            width="244"
            height="92"
            rx="4"
            fill="var(--bg-elevated)"
            stroke={COLORS.cobalt}
            strokeWidth={1.3 + motionW * 2.2}
          />
          <text x="454" y="232" textAnchor="middle" className="blend-svg-title" fill={COLORS.cobalt}>Motion Supervision · L^M</text>
          <text x="454" y="252" textAnchor="middle" className="blend-svg-mono" fill={COLORS.cobalt}>Weight: (1 − λ_align) = {motionW.toFixed(2)}</text>
          <text x="454" y="273" textAnchor="middle" className="blend-svg-desc">Supervises {baseModel === 'space' ? 'z_pres & z_where via loĉ' : 'attention masks α_l via α̂'}</text>
          <text x="454" y="291" textAnchor="middle" className="blend-svg-tiny" fill={COLORS.cobalt}>Eliminates Type I misses (7× faster)</text>

          {/* Object Continuity Loss Box */}
          <rect
            x="612"
            y="210"
            width="280"
            height="92"
            rx="4"
            fill="var(--bg-elevated)"
            stroke={COLORS.teal}
            strokeWidth={1.3 + ocW * 2.2}
          />
          <text x="752" y="232" textAnchor="middle" className="blend-svg-title" fill={COLORS.teal}>Object Continuity · L^OC</text>
          <text x="752" y="252" textAnchor="middle" className="blend-svg-mono" fill={COLORS.teal}>Weight: λ_align = {ocW.toFixed(2)} · β = 5</text>
          <text x="752" y="273" textAnchor="middle" className="blend-svg-desc">Contrastive cosine sim across t → t+1</text>
          <text x="752" y="291" textAnchor="middle" className="blend-svg-mono" fill="var(--text-muted)">λ = −5 if enc* = loc*, else +1</text>

          {/* Connecting Vertical/Horizontal Temporal Wires */}
          {/* Input -> Optical Flow */}
          <path d="M 99 144 L 99 206" stroke={COLORS.cobalt} strokeWidth="2" strokeDasharray="4 3" fill="none" markerEnd="url(#moc-arr-b)" />
          {/* Optical Flow -> Motion Loss */}
          <path d="M 246 256 L 328 256" stroke={COLORS.cobalt} strokeWidth={1.4 + motionW * 3} fill="none" markerEnd="url(#moc-arr-b)" />
          {/* loc -> Motion Loss */}
          <path d="M 431 144 L 431 206" stroke={COLORS.cobalt} strokeWidth={1.4 + motionW * 3} fill="none" markerEnd="url(#moc-arr-b)" />
          {/* loc + enc -> Object Continuity Loss */}
          <path d="M 561 144 L 561 174 L 752 174 L 752 206" stroke={COLORS.teal} strokeWidth={1.4 + ocW * 3} fill="none" markerEnd="url(#moc-arr-t)" />
          <path d="M 456 144 L 456 168 L 728 168 L 728 206" stroke={COLORS.teal} strokeWidth="1.4" strokeDasharray="3 3" fill="none" opacity="0.7" />
        </svg>
      </div>
    </ChartCard>
  );
}

/* ==========================================================================
   Q1 — Object Discovery (F1, Slot Attention ARI, Optical Flow Ceiling & Speed)
   ========================================================================== */

export function MocQ1DiscoveryChart() {
  const [tab, setTab] = useState('f1'); // 'f1' | 'slat' | 'speed' | 'ap'
  const [hoverIdx, setHoverIdx] = useState(null);

  const W = 860;
  const H = 300;
  const M = { l: 54, r: 22, t: 24, b: 52 };
  const pW = W - M.l - M.r;
  const pH = H - M.t - M.b;
  const sy = (v) => M.t + ((100 - Math.max(0, Math.min(100, v))) / 100) * pH;
  const hov = hoverIdx != null ? GAMES8[hoverIdx] : null;

  return (
    <ChartCard
      title="Q1 · Object Discovery Quality (F1 / ARI) & 7× Faster Convergence (Fig. 4 & Table 1)"
      subtitle="Across 8 Atari-OCTA games, MOC lifts SPACE mean F1 from 39.2% → 85.0% (surpassing even raw optical flow on Air Raid & Riverraid), lifts Slot Attention ARI from 5.0% → 95.1%, and cuts training steps to F1 > 0.5 by over 7×."
      tabs={[
        { id: 'f1', label: 'SPACE F1 + Optical Flow' },
        { id: 'slat', label: 'Slot Attention ARI' },
        { id: 'speed', label: 'Convergence Speed (Table 1)' },
        { id: 'ap', label: 'Average AP (App. Table 2)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'f1'
          ? [
              { label: 'SPACE (baseline)', color: COLORS.orange },
              { label: 'SPACE + MOC (w/o OC)', color: COLORS.sky },
              { label: 'SPACE + MOC (full)', color: COLORS.cobalt },
              { label: 'Optical Flow Ceiling', color: COLORS.rose, dashed: true },
            ]
          : tab === 'slat'
            ? [
                { label: 'Slot Attention (SLAT)', color: COLORS.orange },
                { label: 'SLAT + MOC', color: COLORS.cobalt },
              ]
            : tab === 'speed'
              ? [
                  { label: 'SPACE steps to F1 > 0.5 (∞ = never reached)', color: COLORS.orange },
                  { label: 'SPACE + MOC steps (avg 280)', color: COLORS.cobalt },
                ]
              : [
                  { label: 'SPACE Average AP (%)', color: COLORS.orange },
                  { label: 'SPACE + MOC (w/o OC)', color: COLORS.sky },
                  { label: 'SPACE + MOC (full)', color: COLORS.cobalt },
                ]
      }
      readout={
        hov ? (
          tab === 'f1' ? (
            <>
              <strong>{hov.name} (Relevant F1 % · 5 seeds):</strong> SPACE <code>{hov.spF1} ± {hov.spF1s}%</code> ·{' '}
              SPACE+MOC w/o OC <code>{hov.woF1} ± {hov.woF1s}%</code> ·{' '}
              <strong style={{ color: COLORS.cobalt }}>SPACE+MOC {hov.mocF1} ± {hov.mocF1s}%</strong> · Optical Flow{' '}
              <strong style={{ color: COLORS.rose }}>{hov.ofF1}%</strong>
              {hov.mocF1 > hov.ofF1 && ' (SPACE+MOC generalizes beyond noisy optical flow!)'}
            </>
          ) : tab === 'slat' ? (
            <>
              <strong>{hov.name} (Foreground ARI %):</strong> Slot Attention <code>{hov.slatAri.toFixed(1)}%</code> →{' '}
              <strong style={{ color: COLORS.cobalt }}>SLAT + MOC {hov.slatMocAri.toFixed(1)}%</strong> (+{(hov.slatMocAri - hov.slatAri).toFixed(1)} pts).
            </>
          ) : tab === 'speed' ? (
            <>
              <strong>{hov.name} (Steps to F1 &gt; 0.5 ↓):</strong> SPACE{' '}
              <code>{hov.spSteps == null ? '∞ (never reached)' : `${hov.spSteps.toLocaleString()} steps`}</code> vs.{' '}
              <strong style={{ color: COLORS.cobalt }}>SPACE + MOC {hov.mocSteps} steps</strong>.
            </>
          ) : (
            <>
              <strong>{hov.name} (Relevant Average AP %):</strong> SPACE <code>{hov.spAp}%</code> → SPACE+MOC w/o OC{' '}
              <code>{hov.woAp}%</code> → <strong style={{ color: COLORS.cobalt }}>SPACE+MOC {hov.mocAp}%</strong>.
            </>
          )
        ) : tab === 'speed' ? (
          <>
            <strong>&gt;7× Faster Convergence (Table 1):</strong> Vanilla SPACE only reaches <code>F1 &gt; 0.5</code> on{' '}
            <strong>5/8</strong> games (averaging <code>1,820</code> steps and failing completely on Ms. Pacman, Pong, and Tennis). <strong>SPACE + MOC</strong> reaches <code>F1 &gt; 0.5</code> on all <strong>8/8</strong> games in just <strong>280</strong> steps on average.
          </>
        ) : (
          <>
            <strong>Strong Motion-Driven Discovery Across Architectures:</strong> SPACE+MOC jumps from <strong>39.2% → 85.0%</strong> mean F1 (matching w/o OC <code>85.2%</code>, confirming <code>L^M</code> targets Type I) and even exceeds raw optical flow on <strong>Air Raid</strong> (<code>91.5 vs 85.4%</code>) and <strong>Riverraid</strong> (<code>69.1 vs 63.9%</code>); Slot Attention leaps from <strong>5.0% → 95.1%</strong> mean ARI.
          </>
        )
      }
    >
      {tab === 'speed' ? (
        <svg viewBox={`0 0 ${W} ${H}`} className="sci-svg" style={{ touchAction: 'pan-y' }} onMouseLeave={() => setHoverIdx(null)} role="img" aria-label="Training steps needed to reach F1 above 0.5">
          {[0, 1000, 2000, 3000, 3800].map((v) => {
            const x = 110 + (v / 4000) * (W - 160);
            return (
              <g key={`sp-x-${v}`}>
                <line x1={x} y1={M.t} x2={x} y2={H - 36} stroke="var(--border)" strokeDasharray="2 3" strokeWidth="0.9" />
                <text x={x} y={H - 18} textAnchor="middle" className="sci-axis-tick">{v === 3800 ? '∞ (never)' : v}</text>
              </g>
            );
          })}
          {GAMES8.map((g, gi) => {
            const rh = (H - 64) / GAMES8.length;
            const y = M.t + gi * rh;
            const isHov = hoverIdx === gi;
            const xSp = 110 + ((g.spSteps == null ? 3800 : g.spSteps) / 4000) * (W - 160);
            const xMoc = 110 + (g.mocSteps / 4000) * (W - 160);
            return (
              <g key={g.id} onMouseEnter={() => setHoverIdx(gi)} style={{ cursor: 'pointer' }}>
                <rect x={12} y={y} width={W - 24} height={rh} fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
                <text x={102} y={y + rh * 0.62} textAnchor="end" className="sci-axis-tick" fontWeight={isHov ? '700' : '500'}>{g.name}</text>
                {/* SPACE bar */}
                <rect
                  x={110}
                  y={y + 4}
                  width={Math.max(4, xSp - 110)}
                  height={rh * 0.36}
                  rx="2"
                  fill={g.spSteps == null ? COLORS.rose : COLORS.orange}
                  fillOpacity={g.spSteps == null ? 0.25 : 0.85}
                  stroke={g.spSteps == null ? COLORS.rose : 'none'}
                  strokeDasharray={g.spSteps == null ? '4 3' : undefined}
                />
                <text x={xSp + 6} y={y + 4 + rh * 0.3} fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill={g.spSteps == null ? COLORS.rose : COLORS.orange}>
                  {g.spSteps == null ? '∞' : g.spSteps}
                </text>
                {/* SPACE+MOC bar */}
                <rect x={110} y={y + rh * 0.48} width={Math.max(6, xMoc - 110)} height={rh * 0.36} rx="2" fill={COLORS.cobalt} />
                <text x={xMoc + 6} y={y + rh * 0.78} fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill={COLORS.cobalt}>
                  {g.mocSteps}
                </text>
              </g>
            );
          })}
        </svg>
      ) : (
        <svg viewBox={`0 0 ${W} ${H}`} className="sci-svg" style={{ touchAction: 'pan-y' }} onMouseLeave={() => setHoverIdx(null)} role="img" aria-label="Object discovery metrics across 8 Atari games">
          {[0, 25, 50, 75, 100].map((v) => (
            <g key={`q1y-${v}`}>
              <line x1={M.l} y1={sy(v)} x2={W - M.r} y2={sy(v)} stroke="var(--border)" strokeDasharray="2 3" strokeWidth="0.9" />
              <text x={M.l - 7} y={sy(v) + 4} textAnchor="end" className="sci-axis-tick">{v}%</text>
            </g>
          ))}

          {GAMES8.map((g, gi) => {
            const gw = pW / GAMES8.length;
            const gx = M.l + gi * gw;
            const mid = gx + gw / 2;
            const isHov = hoverIdx === gi;
            const bars =
              tab === 'f1'
                ? [
                    { v: g.spF1, c: COLORS.orange },
                    { v: g.woF1, c: COLORS.sky },
                    { v: g.mocF1, c: COLORS.cobalt },
                  ]
                : tab === 'slat'
                  ? [
                      { v: g.slatAri, c: COLORS.orange },
                      { v: g.slatMocAri, c: COLORS.cobalt },
                    ]
                  : [
                      { v: g.spAp, c: COLORS.orange },
                      { v: g.woAp, c: COLORS.sky },
                      { v: g.mocAp, c: COLORS.cobalt },
                    ];
            const bw = tab === 'slat' ? 28 : 20;
            const totalW = bars.length * (bw + 3) - 3;
            const startX = mid - totalW / 2;
            return (
              <g key={g.id} onMouseEnter={() => setHoverIdx(gi)} style={{ cursor: 'pointer' }}>
                <rect x={gx} y={M.t} width={gw} height={pH} fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
                {bars.map((b, bi) => {
                  const bx = startX + bi * (bw + 3);
                  const yTop = sy(b.v);
                  return (
                    <g key={bi}>
                      <rect x={bx} y={yTop} width={bw} height={Math.max(2, H - M.b - yTop)} rx="2" fill={b.c} opacity={hoverIdx == null || isHov ? 0.92 : 0.42} />
                      <text x={bx + bw / 2} y={yTop - 4} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill={b.c}>
                        {b.v.toFixed(0)}
                      </text>
                    </g>
                  );
                })}
                {/* Red Optical Flow Ceiling Line on F1 tab */}
                {tab === 'f1' && (
                  <line
                    x1={startX - 3}
                    y1={sy(g.ofF1)}
                    x2={startX + totalW + 3}
                    y2={sy(g.ofF1)}
                    stroke={COLORS.rose}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                )}
                <text x={mid} y={H - M.b + 17} textAnchor="middle" className="sci-axis-tick" fontWeight={isHov ? '700' : '500'}>
                  {g.short}
                </text>
              </g>
            );
          })}
          <text x={15} y={M.t + pH / 2} textAnchor="middle" transform={`rotate(-90 15 ${M.t + pH / 2})`} className="sci-axis-label">
            {tab === 'f1' ? 'Foreground F1 (%)' : tab === 'slat' ? 'Foreground ARI (%)' : 'Average AP (%)'}
          </text>
        </svg>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   Q2 — Latent Object Encodings: Adjusted Mutual Information (AMI, Fig. 5)
   ========================================================================== */

export function MocQ2AmiChart() {
  const [filter, setFilter] = useState('both'); // 'both' | 'space' | 'slat'
  const [hoverIdx, setHoverIdx] = useState(null);

  const W = 860;
  const H = 295;
  const M = { l: 52, r: 20, t: 24, b: 52 };
  const pW = W - M.l - M.r;
  const pH = H - M.t - M.b;
  const sy = (v) => M.t + ((100 - Math.max(0, Math.min(100, v))) / 100) * pH;
  const hov = hoverIdx != null ? GAMES8[hoverIdx] : null;

  const series = useMemo(() => {
    const all = [
      { key: 'spAmi', label: 'SPACE (avg 25.8%)', color: COLORS.orange, group: 'space' },
      { key: 'mocAmi', label: 'SPACE + MOC (avg 70.0%)', color: COLORS.cobalt, group: 'space' },
      { key: 'slatAmi', label: 'SLAT (avg 16.6%)', color: COLORS.amber, group: 'slat' },
      { key: 'slatMocAmi', label: 'SLAT + MOC (avg 37.1%)', color: COLORS.teal, group: 'slat' },
    ];
    return filter === 'both' ? all : all.filter((s) => s.group === filter);
  }, [filter]);

  return (
    <ChartCard
      title="Q2 · Latent Object Encoding Quality: Adjusted Mutual Information (Fig. 5)"
      subtitle="K-Means clustering AMI (%) comparing unsupervised latent embeddings against ground-truth Atari-OCTA object classes. MOC lifts SPACE AMI from 25.8% → 70.0% and Slot Attention AMI from 16.6% → 37.1%."
      tabs={[
        { id: 'both', label: 'SPACE & Slot Attention' },
        { id: 'space', label: 'SPACE Only' },
        { id: 'slat', label: 'Slot Attention Only' },
      ]}
      activeTab={filter}
      onTabChange={setFilter}
      legend={series.map((s) => ({ label: s.label, color: s.color }))}
      readout={
        hov ? (
          <>
            <strong>{hov.name} (AMI %):</strong> SPACE <code>{hov.spAmi.toFixed(1)}%</code> →{' '}
            <strong style={{ color: COLORS.cobalt }}>SPACE+MOC {hov.mocAmi.toFixed(1)}%</strong> | SLAT{' '}
            <code>{hov.slatAmi.toFixed(1)}%</code> → <strong style={{ color: COLORS.teal }}>SLAT+MOC {hov.slatMocAmi.toFixed(1)}%</strong>.
          </>
        ) : (
          <>
            <strong>Contrastive Continuity Untangles the Latent Space:</strong> Without <code>L^OC</code>, reconstruction-only embeddings mix distinct classes in overlapping clusters. Adding MOC lifts SPACE AMI to <strong>93.0%</strong> on Pong, <strong>81.7%</strong> on Boxing, <strong>78.7%</strong> on Ms. Pacman, and <strong>77.2%</strong> on Space Invaders (vs. <code>0%, 13.2%, 0%, 30.6%</code> baseline).
          </>
        )
      }
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="sci-svg" style={{ touchAction: 'pan-y' }} onMouseLeave={() => setHoverIdx(null)} role="img" aria-label="Adjusted Mutual Information across 8 Atari games">
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={`ami-y-${v}`}>
            <line x1={M.l} y1={sy(v)} x2={W - M.r} y2={sy(v)} stroke="var(--border)" strokeDasharray="2 3" strokeWidth="0.9" />
            <text x={M.l - 7} y={sy(v) + 4} textAnchor="end" className="sci-axis-tick">{v}%</text>
          </g>
        ))}

        {GAMES8.map((g, gi) => {
          const gw = pW / GAMES8.length;
          const gx = M.l + gi * gw;
          const mid = gx + gw / 2;
          const isHov = hoverIdx === gi;
          const bw = series.length === 4 ? 16 : 28;
          const totalW = series.length * (bw + 3) - 3;
          const startX = mid - totalW / 2;
          return (
            <g key={g.id} onMouseEnter={() => setHoverIdx(gi)} style={{ cursor: 'pointer' }}>
              <rect x={gx} y={M.t} width={gw} height={pH} fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
              {series.map((s, si) => {
                const val = g[s.key];
                const bx = startX + si * (bw + 3);
                const yTop = sy(val);
                return (
                  <g key={s.key}>
                    <rect x={bx} y={yTop} width={bw} height={Math.max(2, H - M.b - yTop)} rx="2" fill={s.color} opacity={hoverIdx == null || isHov ? 0.92 : 0.42} />
                    {series.length <= 2 && (
                      <text x={bx + bw / 2} y={yTop - 4} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill={s.color}>
                        {val.toFixed(0)}
                      </text>
                    )}
                  </g>
                );
              })}
              <text x={mid} y={H - M.b + 17} textAnchor="middle" className="sci-axis-tick" fontWeight={isHov ? '700' : '500'}>
                {g.short}
              </text>
            </g>
          );
        })}
        <text x={15} y={M.t + pH / 2} textAnchor="middle" transform={`rotate(-90 15 ${M.t + pH / 2})`} className="sci-axis-label">Adjusted Mutual Information (%)</text>
      </svg>
    </ChartCard>
  );
}

/* ==========================================================================
   Q3 — Downstream Tasks: Few-Shot Classification (1/4/16/64) & Object-Centric RL
   ========================================================================== */

export function MocQ3DownstreamChart() {
  const [tab, setTab] = useState('fewshot'); // 'fewshot' | 'pergame' | 'rl'
  const [shotKey, setShotKey] = useState('fsa1'); // 'fsa1' | 'fsa4' | 'fsa16' | 'fsa64' | 'cluster'
  const [rlMode, setRlMode] = useState('avg'); // 'avg' | 'best'
  const [hoverIdx, setHoverIdx] = useState(null);

  const W = 860;
  const H = 295;
  const M = { l: 54, r: 22, t: 24, b: 52 };
  const pW = W - M.l - M.r;
  const pH = H - M.t - M.b;
  const sy = (v) => M.t + ((100 - Math.max(0, Math.min(100, v))) / 100) * pH;

  const shotLabels = {
    fsa1: '1-Shot Linear Probe',
    fsa4: '4-Shot Linear Probe',
    fsa16: '16-Shot Linear Probe (used in RL)',
    fsa64: '64-Shot Linear Probe',
    cluster: 'Nearest-Cluster Classifier',
  };

  const hovGame = hoverIdx != null ? GAMES8[hoverIdx] : null;

  return (
    <ChartCard
      title="Q3 · Downstream Reasoning: Few-Shot Classification (Fig. 6) & Object-Centric RL (Table 2)"
      subtitle="Evaluate whether MOC object representations actually power downstream reasoning: linear probing from 1 to 64 samples/class (plus w/o OC ablation) and concept-bottleneck Dueling-DQN gameplay on Boxing & Pong."
      tabs={[
        { id: 'fewshot', label: 'Few-Shot Curves (1–64 Shots)' },
        { id: 'pergame', label: 'Per-Game OC Ablation (8 Games)' },
        { id: 'rl', label: 'Downstream Object-Centric RL (Table 2)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'fewshot'
          ? [
              { label: 'SPACE + MOC (full)', color: COLORS.cobalt },
              { label: 'SPACE + MOC (w/o OC)', color: COLORS.sky },
              { label: 'SLAT + MOC', color: COLORS.teal },
              { label: 'SLAT (base)', color: COLORS.amber },
              { label: 'SPACE (base)', color: COLORS.orange },
            ]
          : tab === 'pergame'
            ? [
                { label: 'SPACE', color: COLORS.orange },
                { label: 'SPACE + MOC (w/o OC · Motion only)', color: COLORS.sky },
                { label: 'SPACE + MOC (full · Motion + OC)', color: COLORS.cobalt },
              ]
            : undefined
      }
      readout={
        tab === 'fewshot' ? (
          <>
            <strong>3.5× 1-Shot Jump &amp; Clear OC Ablation Gain:</strong> With just <strong>1 labeled sample/class</strong>,{' '}
            <strong>SPACE + MOC</strong> reaches <strong>64.5%</strong> linear accuracy — <code>3.5×</code> baseline SPACE (<code>18.6%</code>) and{' '}
            <code>+16.6 pts</code> above motion-only SPACE+MOC w/o OC (<code>47.9%</code>), climbing to <strong>85.7%</strong> at 64 shots.
          </>
        ) : tab === 'pergame' ? (
          hovGame ? (
            <>
              <strong>{hovGame.name} ({shotLabels[shotKey]}):</strong> SPACE <code>{hovGame[shotKey][0].toFixed(1)}%</code> → Motion-only w/o OC{' '}
              <code>{hovGame[shotKey][1].toFixed(1)}%</code> →{' '}
              <strong style={{ color: COLORS.cobalt }}>Full SPACE + MOC {hovGame[shotKey][2].toFixed(1)}%</strong>.
            </>
          ) : (
            <>
              <strong>Isolating Object Continuity (App. Tables 8–12):</strong> Motion supervision alone detects objects, but adding contrastive <code>L^OC</code> delivers massive few-shot gains on visually complex games — e.g., at 1-shot: Ms. Pacman <code>32.9% → 65.9%</code>, Space Invaders <code>29.4% → 63.2%</code>, Riverraid <code>34.0% → 61.4%</code>.
            </>
          )
        ) : (
          <>
            <strong>Concept-Bottleneck RL (Table 2, 5 seeds):</strong> Swapping RAM coordinates for SPACE+MOC detections + 16-shot labels lifts Boxing from <code>−3.5</code> (SPACE) to <strong>+8.4 ± 9.9</strong> average (<strong>exceeding Human 4.3</strong>; best seed <strong>+21.9</strong>), and lifts Pong from a dead <code>−21.0</code> to <strong>−11.0</strong> avg / <strong>+4.8</strong> best seed (vs. <code>−16.0</code> w/o OC).
          </>
        )
      }
    >
      {tab === 'fewshot' && (
        <svg viewBox={`0 0 ${W} ${H}`} className="sci-svg" style={{ touchAction: 'pan-y' }} role="img" aria-label="Average few-shot classification accuracy from 1 to 64 samples per class">
          {[0, 20, 40, 60, 80, 100].map((v) => (
            <g key={`fsy-${v}`}>
              <line x1={M.l} y1={sy(v)} x2={W - M.r} y2={sy(v)} stroke="var(--border)" strokeDasharray="2 3" strokeWidth="0.9" />
              <text x={M.l - 7} y={sy(v) + 4} textAnchor="end" className="sci-axis-tick">{v}%</text>
            </g>
          ))}

          {FSA_SHOTS.map((shot, si) => {
            const gw = pW / 4;
            const gx = M.l + si * gw;
            const mid = gx + gw / 2;
            const bw = 26;
            const bars = [
              { v: FSA_AVG.space[si], c: COLORS.orange },
              { v: FSA_AVG.spaceWoOc[si], c: COLORS.sky },
              { v: FSA_AVG.spaceMoc[si], c: COLORS.cobalt },
              { v: FSA_AVG.slat[si], c: COLORS.amber },
              { v: FSA_AVG.slatMoc[si], c: COLORS.teal },
            ];
            const totalW = bars.length * (bw + 4) - 4;
            const startX = mid - totalW / 2;
            return (
              <g key={shot}>
                {bars.map((b, bi) => {
                  const bx = startX + bi * (bw + 4);
                  const yTop = sy(b.v);
                  return (
                    <g key={bi}>
                      <rect x={bx} y={yTop} width={bw} height={Math.max(2, H - M.b - yTop)} rx="2" fill={b.c} opacity="0.92" />
                      <text x={bx + bw / 2} y={yTop - 5} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill={b.c}>
                        {b.v.toFixed(1)}
                      </text>
                    </g>
                  );
                })}
                <text x={mid} y={H - M.b + 18} textAnchor="middle" className="sci-axis-tick" fontWeight="700">
                  {shot} {shot === 1 ? 'sample / class' : 'samples / class'}
                </text>
              </g>
            );
          })}
          <text x={15} y={M.t + pH / 2} textAnchor="middle" transform={`rotate(-90 15 ${M.t + pH / 2})`} className="sci-axis-label">8-Game Mean Accuracy (%)</text>
        </svg>
      )}

      {tab === 'pergame' && (
        <div className="jax-rq1-wrap">
          <div className="jax-game-chip-row" style={{ margin: 0 }}>
            {Object.entries(shotLabels).map(([k, lbl]) => (
              <button key={k} type="button" className={`jax-game-chip ${shotKey === k ? 'is-active' : ''}`} onClick={() => setShotKey(k)}>
                {lbl}
              </button>
            ))}
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} className="sci-svg" style={{ touchAction: 'pan-y' }} onMouseLeave={() => setHoverIdx(null)} role="img" aria-label="Per-game few-shot classification accuracy comparing SPACE, motion-only ablation, and full MOC">
            {[0, 25, 50, 75, 100].map((v) => (
              <g key={`pgy-${v}`}>
                <line x1={M.l} y1={sy(v)} x2={W - M.r} y2={sy(v)} stroke="var(--border)" strokeDasharray="2 3" strokeWidth="0.9" />
                <text x={M.l - 7} y={sy(v) + 4} textAnchor="end" className="sci-axis-tick">{v}%</text>
              </g>
            ))}
            {GAMES8.map((g, gi) => {
              const gw = pW / GAMES8.length;
              const gx = M.l + gi * gw;
              const mid = gx + gw / 2;
              const isHov = hoverIdx === gi;
              const vals = g[shotKey];
              const bw = 20;
              const totalW = 3 * (bw + 3) - 3;
              const startX = mid - totalW / 2;
              const cols = [COLORS.orange, COLORS.sky, COLORS.cobalt];
              return (
                <g key={g.id} onMouseEnter={() => setHoverIdx(gi)} style={{ cursor: 'pointer' }}>
                  <rect x={gx} y={M.t} width={gw} height={pH} fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
                  {vals.map((v, bi) => {
                    const bx = startX + bi * (bw + 3);
                    const yTop = sy(v);
                    return (
                      <g key={bi}>
                        <rect x={bx} y={yTop} width={bw} height={Math.max(2, H - M.b - yTop)} rx="2" fill={cols[bi]} opacity={hoverIdx == null || isHov ? 0.92 : 0.42} />
                        <text x={bx + bw / 2} y={yTop - 4} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill={cols[bi]}>
                          {v.toFixed(0)}
                        </text>
                      </g>
                    );
                  })}
                  <text x={mid} y={H - M.b + 17} textAnchor="middle" className="sci-axis-tick" fontWeight={isHov ? '700' : '500'}>
                    {g.short}
                  </text>
                </g>
              );
            })}
            <text x={15} y={M.t + pH / 2} textAnchor="middle" transform={`rotate(-90 15 ${M.t + pH / 2})`} className="sci-axis-label">Accuracy (%)</text>
          </svg>
        </div>
      )}

      {tab === 'rl' && (
        <div className="jax-rq1-wrap">
          <div className="jax-table-toolbar">
            <span className="jax-table-toolbar-meta">
              Concept-Bottleneck Dueling-DQN · Trained on RAM (Info*), evaluated zero-shot on unsupervised object detectors (5 seeds)
            </span>
            <div className="jax-scale-toggle">
              <button type="button" className={`jax-scale-btn ${rlMode === 'avg' ? 'is-active' : ''}`} onClick={() => setRlMode('avg')}>
                5-Seed Average
              </button>
              <button type="button" className={`jax-scale-btn ${rlMode === 'best' ? 'is-active' : ''}`} onClick={() => setRlMode('best')}>
                Best Seed Agent
              </button>
            </div>
          </div>

          <div className="jax-table-wrap" style={{ padding: 0 }}>
            <table className="jax-parity-table is-dense">
              <thead>
                <tr>
                  <th>Game ({rlMode === 'avg' ? '5-Seed Avg' : 'Best Seed'})</th>
                  <th className="num">Random</th>
                  <th className="num" style={{ color: COLORS.orange }}>SPACE</th>
                  <th className="num" style={{ color: COLORS.sky }}>SPACE+MOC (w/o OC)</th>
                  <th className="num" style={{ color: COLORS.cobalt }}>SPACE+MOC (Full)</th>
                  <th className="num is-human-col">Human</th>
                  <th className="num" style={{ color: COLORS.emerald }}>Info* (RAM Oracle)</th>
                </tr>
              </thead>
              <tbody>
                {['boxing', 'pong'].map((gid) => {
                  const g = RL_SUMMARY[gid];
                  const row = g[rlMode];
                  return (
                    <tr key={gid}>
                      <td><strong>{g.name}</strong></td>
                      <td className="num muted">{row.random.toFixed(1)}<span className="sci-pm">±{row.randomS.toFixed(1)}</span></td>
                      <td className="num" style={{ color: COLORS.orange }}>{row.space.toFixed(1)}<span className="sci-pm">±{row.spaceS.toFixed(1)}</span></td>
                      <td className="num" style={{ color: COLORS.sky }}>{row.woOc.toFixed(1)}<span className="sci-pm">±{row.woOcS.toFixed(1)}</span></td>
                      <td className="num is-best" style={{ color: COLORS.cobalt }}>{row.moc.toFixed(1)}<span className="sci-pm">±{row.mocS.toFixed(1)}</span></td>
                      <td className="num is-human-col">{g.human.toFixed(1)}</td>
                      <td className="num" style={{ color: COLORS.emerald }}>{row.info.toFixed(1)}<span className="sci-pm">±{row.infoS.toFixed(1)}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Per-seed collapsible exact breakdown (App. G.3) */}
          <details className="nudge-appendix-details" style={{ marginTop: '0.25rem' }}>
            <summary className="nudge-appendix-summary" style={{ fontSize: '0.74rem', padding: '0.42rem 0.65rem' }}>
              Inspect per-seed Boxing &amp; Pong scores (Seeds 0–4, Appendix Table G.3)
            </summary>
            <div className="jax-table-wrap" style={{ padding: '0.4rem 0 0' }}>
              <table className="jax-parity-table is-dense">
                <thead>
                  <tr>
                    <th>Game · Seed</th>
                    <th className="num">Random</th>
                    <th className="num">SPACE</th>
                    <th className="num">SP.+MOC w/o OC</th>
                    <th className="num" style={{ color: COLORS.cobalt }}>SP.+MOC</th>
                    <th className="num" style={{ color: COLORS.emerald }}>Info* (RAM)</th>
                  </tr>
                </thead>
                <tbody>
                  {['boxing', 'pong'].flatMap((gid) =>
                    RL_SUMMARY[gid].seeds.map((s) => (
                      <tr key={`${gid}-${s.seed}`}>
                        <td><strong>{RL_SUMMARY[gid].name}</strong> · Seed {s.seed}</td>
                        <td className="num muted">{s.random}</td>
                        <td className="num">{s.space}</td>
                        <td className="num">{s.woOc}</td>
                        <td className="num" style={{ color: COLORS.cobalt, fontWeight: 700 }}>{s.moc}</td>
                        <td className="num" style={{ color: COLORS.emerald }}>{s.info}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      )}
    </ChartCard>
  );
}
