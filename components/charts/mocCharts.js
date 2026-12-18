'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  JAX_FSA_AVG_ALL,
  JAX_FSA_AVG_JAX15,
  JAX_FSA_AVG_MOC8,
  JAX_MOC_GAMES,
  JAX_MOC_SUMMARY_ALL,
  JAX_MOC_SUMMARY_JAX15,
  JAX_MOC_SUMMARY_MOC8,
  JAX_MOC_VISUALS,
  JAX_RL_ORDER,
  JAX_RL_SUMMARY,
} from '@/components/charts/mocJaxData';

function MathSym({ base, sub = null, sup = null, italic = true }) {
  return (
    <span className="math-sym">
      {italic ? <i>{base}</i> : base}
      {sub != null && <sub>{sub}</sub>}
      {sup != null && <sup>{sup}</sup>}
    </span>
  );
}

const SCOPE_META = {
  all: { label: 'All 19 Games', short: 'All 19', n: 19 },
  jax15: { label: 'JAXAtari-15 (15)', short: 'JAXAtari-15', n: 15 },
  moc8: { label: 'Original MOC-8 (8)', short: 'MOC-8', n: 8 },
};

function getScopeBundle(scope) {
  if (scope === 'moc8') {
    return {
      games: JAX_MOC_GAMES.filter((g) => g.inMoc8),
      summary: JAX_MOC_SUMMARY_MOC8,
      fsaAvg: JAX_FSA_AVG_MOC8,
      meta: SCOPE_META.moc8,
    };
  }
  if (scope === 'jax15') {
    return {
      games: JAX_MOC_GAMES.filter((g) => g.inJax15),
      summary: JAX_MOC_SUMMARY_JAX15,
      fsaAvg: JAX_FSA_AVG_JAX15,
      meta: SCOPE_META.jax15,
    };
  }
  return {
    games: JAX_MOC_GAMES,
    summary: JAX_MOC_SUMMARY_ALL,
    fsaAvg: JAX_FSA_AVG_ALL,
    meta: SCOPE_META.all,
  };
}

function ScopeBar({ scope, onScopeChange, extraRight = null, rlCounts = null }) {
  const opts = rlCounts
    ? [
        { id: 'all', label: `All ${rlCounts.all} Games` },
        { id: 'jax15', label: `JAXAtari-15 (${rlCounts.jax15})` },
        { id: 'moc8', label: `Original MOC-8 (${rlCounts.moc8})` },
      ]
    : [
        { id: 'all', label: 'All 19 Games' },
        { id: 'jax15', label: 'JAXAtari-15 (15)' },
        { id: 'moc8', label: 'Original MOC-8 (8)' },
      ];
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.45rem' }}>
      <div className="jax-scale-toggle" role="group" aria-label="Benchmark game scope">
        {opts.map((o) => (
          <button
            key={o.id}
            type="button"
            className={`jax-scale-btn ${scope === o.id ? 'is-active' : ''}`}
            onClick={() => onScopeChange(o.id)}
          >
            {o.label}
          </button>
        ))}
      </div>
      {extraRight}
    </div>
  );
}

/* ==========================================================================
   Boosting Object Representation Learning via Motion and Object Continuity
   Delfosse*, Stammer*, Rothenbächer, Vittal & Kersting (ECML/PKDD 2023)
   arXiv:2211.09771
   - Main body (source="jax"): Live pure-JAX / Flax reproduction across 8
     JAXAtari environments (7 exact MOC games + Phoenix as Carnival eq.),
     including real JAXAtari detection frame overlays, 2D PCA z_what latent
     clusters, 3-seed SPACE + 2-seed Slot Attention sweeps, and zero-shot
     downstream Concept-Bottleneck RL on Boxing & Pong.
   - Collapsed Appendix (source="paper"): Exact original ECML/PKDD 2023
     Atari-OCTA paper metrics verbatim from camera-ready .tex tables.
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

const CLASS_PALETTE = [
  '#2563eb', // blue
  '#e11d48', // rose
  '#059669', // emerald
  '#d97706', // amber
  '#7c3aed', // violet
  '#0284c7', // sky
  '#ea580c', // orange
  '#0d9488', // teal
  '#c026d3', // pink
];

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

/* --------------------------------------------------------------------------
   Original ECML/PKDD 2023 Paper Data (Preserved Verbatim for Appendix)
   -------------------------------------------------------------------------- */

const PAPER_GAMES8 = [
  { id: 'airraid', name: 'Air Raid', short: 'Air Raid', ofF1: 85.4, spF1: 51.3, spF1s: 3.2, woF1: 89.7, woF1s: 1.2, mocF1: 91.5, mocF1s: 1.0, spAcc: 0.1, woAcc: 63.4, mocAcc: 67.4, spAp: 22.6, spApS: 4.7, woAp: 67.9, woApS: 0.6, mocAp: 67.4, mocApS: 2.2, slatAri: 3.3, slatAriS: 1.9, slatMocAri: 100.0, slatMocAriS: 0.1, spSteps: 2600, mocSteps: 300, spAmi: 38.8, spAmiS: 27.6, mocAmi: 55.3, mocAmiS: 9.9, slatAmi: 30.5, slatAmiS: 2.6, slatMocAmi: 3.4, slatMocAmiS: 3.9, fsa1: [45.8, 58.0, 59.5], fsa1S: [11.0, 4.5, 0.5], fsa4: [57.7, 58.3, 66.9], fsa4S: [21.1, 5.8, 5.3], fsa16: [69.7, 75.3, 83.1], fsa16S: [22.0, 5.3, 2.6], fsa64: [78.0, 85.6, 84.4], fsa64S: [26.8, 1.4, 1.3], cluster: [70.5, 83.6, 81.4], clusterS: [23.8, 1.5, 4.9] },
  { id: 'boxing', name: 'Boxing', short: 'Boxing', ofF1: 92.9, spF1: 58.8, spF1s: 4.6, woF1: 91.8, woF1s: 0.4, mocF1: 92.1, mocF1s: 0.7, spAcc: 21.4, woAcc: 77.2, mocAcc: 77.1, spAp: 12.5, spApS: 1.8, woAp: 59.7, woApS: 2.3, mocAp: 62.5, mocApS: 2.4, slatAri: 13.8, slatAriS: 10.2, slatMocAri: 95.9, slatMocAriS: 0.0, spSteps: 2200, mocSteps: 240, spAmi: 13.2, spAmiS: 27.3, mocAmi: 81.7, mocAmiS: 2.6, slatAmi: 40.3, slatAmiS: 32.8, slatMocAmi: 77.9, slatMocAmiS: 39.3, fsa1: [51.8, 80.4, 95.4], fsa1S: [26.1, 6.2, 0.8], fsa4: [46.8, 93.2, 96.7], fsa4S: [25.1, 2.9, 0.6], fsa16: [60.0, 90.2, 94.9], fsa16S: [17.2, 3.1, 0.9], fsa64: [57.6, 94.7, 95.2], fsa64S: [19.0, 1.4, 1.3], cluster: [57.3, 92.5, 96.4], clusterS: [31.2, 1.8, 0.5] },
  { id: 'carnival', name: 'Carnival', short: 'Carnival', ofF1: 94.6, spF1: 51.6, spF1s: 7.8, woF1: 93.1, woF1s: 1.5, mocF1: 93.0, mocF1s: 1.2, spAcc: 1.9, woAcc: 40.9, mocAcc: 41.3, spAp: 20.5, spApS: 5.4, woAp: 42.9, woApS: 1.3, mocAp: 42.1, mocApS: 2.8, slatAri: 9.2, slatAriS: 0.7, slatMocAri: 99.1, slatMocAriS: 0.2, spSteps: 420, mocSteps: 350, spAmi: 57.6, spAmiS: 32.0, mocAmi: 75.7, mocAmiS: 3.1, slatAmi: 16.2, slatAmiS: 2.6, slatMocAmi: 14.0, slatMocAmiS: 4.2, fsa1: [0.0, 46.1, 48.1], fsa1S: [0.0, 4.0, 4.8], fsa4: [0.0, 48.7, 70.2], fsa4S: [0.0, 5.5, 5.0], fsa16: [0.0, 76.7, 77.0], fsa16S: [0.0, 1.9, 2.2], fsa64: [0.0, 96.5, 97.4], fsa64S: [0.0, 0.8, 1.6], cluster: [0.0, 93.5, 86.7], clusterS: [0.0, 1.1, 3.3] },
  { id: 'mspacman', name: 'Ms. Pacman', short: 'Ms. Pac.', ofF1: 98.7, spF1: 0.5, spF1s: 1.0, woF1: 91.4, woF1s: 0.3, mocF1: 91.5, mocF1s: 0.4, spAcc: 0.0, woAcc: 55.7, mocAcc: 55.5, spAp: 0.1, spApS: 0.1, woAp: 30.6, woApS: 0.8, mocAp: 29.1, mocApS: 0.9, slatAri: 5.9, slatAriS: 2.9, slatMocAri: 95.9, slatMocAriS: 0.7, spSteps: null, mocSteps: 350, spAmi: 0.0, spAmiS: 0.1, mocAmi: 78.7, mocAmiS: 2.9, slatAmi: 3.4, slatAmiS: 1.5, slatMocAmi: 16.2, slatMocAmiS: 7.7, fsa1: [0.0, 32.9, 65.9], fsa1S: [0.0, 4.2, 6.4], fsa4: [2.5, 35.7, 77.6], fsa4S: [5.6, 4.4, 1.8], fsa16: [3.3, 62.5, 84.1], fsa16S: [7.5, 2.5, 1.3], fsa64: [0.8, 79.5, 92.0], fsa64S: [1.9, 2.1, 1.3], cluster: [0.8, 62.6, 84.1], clusterS: [1.9, 6.6, 4.0] },
  { id: 'pong', name: 'Pong', short: 'Pong', ofF1: 98.8, spF1: 0.2, spF1s: 0.3, woF1: 97.6, woF1s: 0.2, mocF1: 92.8, mocF1s: 1.3, spAcc: 0.0, woAcc: 89.9, mocAcc: 66.7, spAp: 0.3, spApS: 0.4, woAp: 16.8, woApS: 1.0, mocAp: 17.4, mocApS: 0.6, slatAri: 0.0, slatAriS: 0.0, slatMocAri: 76.5, slatMocAriS: 0.1, spSteps: null, mocSteps: 270, spAmi: 0.0, spAmiS: 0.1, mocAmi: 93.0, mocAmiS: 0.9, slatAmi: 8.7, slatAmiS: 7.2, slatMocAmi: 88.4, slatMocAmiS: 1.3, fsa1: [0.0, 68.0, 83.7], fsa1S: [0.0, 6.2, 13.8], fsa4: [0.0, 75.0, 98.3], fsa4S: [0.0, 7.2, 0.5], fsa16: [0.0, 85.4, 98.6], fsa16S: [0.0, 5.6, 0.2], fsa64: [0.0, 95.7, 98.7], fsa64S: [0.0, 1.7, 0.4], cluster: [0.0, 94.0, 98.7], clusterS: [0.0, 2.4, 0.4] },
  { id: 'riverraid', name: 'Riverraid', short: 'Riverraid', ofF1: 63.9, spF1: 65.0, spF1s: 1.2, woF1: 68.6, woF1s: 1.1, mocF1: 69.1, mocF1s: 1.0, spAcc: 3.5, woAcc: 30.6, mocAcc: 32.1, spAp: 16.9, spApS: 1.9, woAp: 28.5, woApS: 2.0, mocAp: 28.2, mocApS: 0.4, slatAri: 6.6, slatAriS: 1.8, slatMocAri: 97.6, slatMocAriS: 0.3, spSteps: 3400, mocSteps: 270, spAmi: 66.6, spAmiS: 6.4, mocAmi: 71.9, mocAmiS: 0.6, slatAmi: 10.2, slatAmiS: 1.0, slatMocAmi: 29.8, slatMocAmiS: 22.0, fsa1: [51.5, 34.0, 61.4], fsa1S: [6.6, 7.7, 1.2], fsa4: [60.1, 47.3, 78.3], fsa4S: [6.1, 7.9, 1.1], fsa16: [59.9, 61.4, 80.9], fsa16S: [6.8, 4.0, 3.1], fsa64: [69.7, 75.8, 87.8], fsa64S: [6.6, 2.3, 0.7], cluster: [79.1, 65.8, 66.2], clusterS: [13.2, 5.9, 0.9] },
  { id: 'spaceinvaders', name: 'Space Invaders', short: 'Sp. Inv.', ofF1: 90.8, spF1: 86.5, spF1s: 7.4, woF1: 86.3, woF1s: 2.6, mocF1: 87.2, mocF1s: 0.3, spAcc: 11.4, woAcc: 11.3, mocAcc: 11.1, spAp: 29.2, spApS: 4.8, woAp: 34.5, woApS: 2.7, mocAp: 35.5, mocApS: 2.0, slatAri: 0.0, slatAriS: 0.4, slatMocAri: 96.4, slatMocAriS: 0.3, spSteps: 430, mocSteps: 290, spAmi: 30.6, spAmiS: 21.6, mocAmi: 77.2, mocAmiS: 1.6, slatAmi: 8.7, slatAmiS: 2.8, slatMocAmi: 11.2, slatMocAmiS: 2.9, fsa1: [0.0, 29.4, 63.2], fsa1S: [0.0, 4.7, 4.0], fsa4: [0.0, 40.3, 60.2], fsa4S: [0.0, 4.9, 1.8], fsa16: [0.0, 70.0, 66.5], fsa16S: [0.0, 3.8, 1.9], fsa64: [0.0, 75.7, 70.6], fsa64S: [0.0, 2.3, 1.9], cluster: [0.0, 78.2, 80.1], clusterS: [0.0, 2.2, 3.6] },
  { id: 'tennis', name: 'Tennis', short: 'Tennis', ofF1: 80.6, spF1: 0.0, spF1s: 0.0, woF1: 62.7, woF1s: 6.3, mocF1: 62.6, mocF1s: 8.0, spAcc: 0.0, woAcc: 32.1, mocAcc: 32.6, spAp: 0.0, spApS: 0.0, woAp: 14.0, woApS: 2.0, mocAp: 14.7, mocApS: 2.6, slatAri: 0.8, slatAriS: 2.2, slatMocAri: 99.8, slatMocAriS: 0.1, spSteps: null, mocSteps: 260, spAmi: 0.0, spAmiS: 0.0, mocAmi: 26.2, mocAmiS: 1.5, slatAmi: 14.7, slatAmiS: 6.3, slatMocAmi: 56.1, slatMocAmiS: 11.1, fsa1: [0.0, 34.6, 38.7], fsa1S: [0.0, 7.0, 7.7], fsa4: [0.0, 35.3, 40.1], fsa4S: [0.0, 4.1, 4.8], fsa16: [0.0, 34.0, 41.0], fsa16S: [0.0, 7.3, 2.2], fsa64: [0.0, 42.3, 59.3], fsa64S: [0.0, 12.8, 4.7], cluster: [0.0, 42.1, 50.6], clusterS: [0.0, 8.1, 6.2] },
];

const FSA_SHOTS = [1, 4, 16, 64];
const PAPER_FSA_AVG = {
  space: [18.6, 20.9, 24.1, 25.8],
  spaceWoOc: [47.9, 54.2, 69.4, 80.7],
  spaceMoc: [64.5, 73.5, 78.3, 85.7],
  slat: [33.3, 42.4, 46.7, 49.8],
  slatMoc: [48.3, 61.3, 67.2, 71.7],
};
// Cross-game standard errors (SD / sqrt(8)) from evo_avg_fsa_emcl.pdf & PAPER_GAMES8
const PAPER_FSA_SE = {
  space: [9.2, 9.9, 11.7, 12.7],
  spaceWoOc: [6.4, 7.0, 6.4, 6.3],
  spaceMoc: [6.4, 6.7, 6.4, 4.9],
  slat: [7.2, 8.9, 8.4, 7.9],
  slatMoc: [10.9, 10.1, 9.4, 8.3],
};

function calcCrossGameSE(arr) {
  if (!arr || arr.length < 2) return 0;
  const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
  const variance = arr.reduce((a, b) => a + (b - mean) ** 2, 0) / (arr.length - 1);
  return Math.sqrt(variance / arr.length);
}

const PAPER_RL_SUMMARY = {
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
   Helper: Real JAXAtari Frame + Bounding Box Overlay Panel
   ========================================================================== */

function DetectionFramePanel({ title, subtitle, frameSrc, frameW = 160, frameH = 210, boxes, gtBoxes, showGt, boxColor, badgeText }) {
  return (
    <div
      style={{
        flex: '1 1 260px',
        minWidth: 0,
        border: '1px solid var(--border)',
        borderRadius: '4px',
        padding: '0.65rem',
        background: 'var(--bg-elevated)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem', gap: '0.4rem' }}>
        <div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text)' }}>{title}</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{subtitle}</div>
        </div>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            fontWeight: 700,
            padding: '0.18rem 0.45rem',
            borderRadius: '3px',
            background: 'var(--bg-subtle)',
            color: boxColor,
            whiteSpace: 'nowrap',
          }}
        >
          {badgeText}
        </span>
      </div>
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '280px',
          margin: '0 auto',
          aspectRatio: `${frameW} / ${frameH}`,
          borderRadius: '3px',
          overflow: 'hidden',
          border: '1px solid var(--border-strong)',
          background: '#000',
        }}
      >
        <img
          src={frameSrc}
          alt={title}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'fill',
            display: 'block',
            margin: 0,
            padding: 0,
            border: 'none',
            borderRadius: 0,
            maxWidth: 'none',
            imageRendering: 'pixelated',
          }}
        />
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', display: 'block' }}
        >
          {showGt &&
            gtBoxes.map((b, i) => (
              <rect
                key={`gt-${i}`}
                x={b[2] * 100}
                y={b[0] * 100}
                width={Math.max(1.2, (b[3] - b[2]) * 100)}
                height={Math.max(1.2, (b[1] - b[0]) * 100)}
                fill="none"
                stroke="#10b981"
                strokeWidth="0.9"
                strokeDasharray="1.8 1.2"
                opacity="0.9"
              />
            ))}
          {boxes.map((b, i) => (
            <rect
              key={`pr-${i}`}
              x={b[2] * 100}
              y={b[0] * 100}
              width={Math.max(1.4, (b[3] - b[2]) * 100)}
              height={Math.max(1.4, (b[1] - b[0]) * 100)}
              fill={boxColor}
              fillOpacity="0.14"
              stroke={boxColor}
              strokeWidth="1.25"
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

/* ==========================================================================
   FIG 1 — Motivation: Live JAXAtari Detections & Type I vs. Type II Errors
   ========================================================================== */

export function MocFig1TypeErrors({ source = 'jax' }) {
  const isJax = source === 'jax';
  const [scope, setScope] = useState('all'); // 'all' | 'jax15' | 'moc8'
  const bundle = isJax ? getScopeBundle(scope) : null;
  const games = isJax ? bundle.games : PAPER_GAMES8;
  const summary = isJax ? bundle.summary : null;

  const [tab, setTab] = useState(isJax ? 'frames' : 'space'); // 'frames' | 'space' | 'moc'
  const [gameId, setGameId] = useState('mspacman');
  const [frameIdx, setFrameIdx] = useState(0);
  const [showGt, setShowGt] = useState(true);
  const [hoverIdx, setHoverIdx] = useState(null);

  const activeGameId = isJax && games.some((g) => g.id === gameId) ? gameId : games[0]?.id;

  const isDense = games.length > 10;
  const W = isDense ? 920 : 860;
  const H = isDense ? 326 : 290;
  const M = { l: 58, r: 16, t: 24, b: isDense ? 78 : 50 };
  const pW = W - M.l - M.r;
  const pH = H - M.t - M.b;
  const sy = (v) => M.t + ((100 - Math.max(0, Math.min(100, v))) / 100) * pH;
  const isMoc = tab === 'moc';
  const hov = hoverIdx != null && hoverIdx < games.length ? games[hoverIdx] : null;

  const vis = isJax ? JAX_MOC_VISUALS[activeGameId] || JAX_MOC_VISUALS.mspacman : null;
  const gStat = isJax ? games.find((x) => x.id === activeGameId) || games[0] : null;
  const sample = vis ? vis.samples[frameIdx] || vis.samples[0] : null;
  const spBoxes = vis ? vis.predBoxes.space?.[frameIdx] || [] : [];
  const mocBoxes = vis ? vis.predBoxes['space+moc']?.[frameIdx] || [] : [];

  const tabs = isJax
    ? [
        { id: 'frames', label: 'Live JAXAtari Detections' },
        { id: 'space', label: 'Baseline SPACE (Type I & II)' },
        { id: 'moc', label: 'SPACE + MOC (Solved)' },
      ]
    : [
        { id: 'space', label: 'Baseline SPACE (Type I & II Errors)' },
        { id: 'moc', label: 'SPACE + MOC (Both Errors Solved)' },
      ];

  return (
    <ChartCard
      takeaway="Vanilla reconstruction-only SPACE misses small moving Atari objects (5.7% F1 on JAXAtari-15) and fragments latent classes; MOC fixes both error types without changing single-frame inference."
      title={
        isJax
          ? 'Figure 1 · Pure-JAX Reproduction: Type I (Detection) vs. Type II (Encoding) on JAXAtari-15 & MOC‑8'
          : 'Original Figure 1 · Type I (Detection) vs. Type II (Encoding) Errors on Atari-OCTA (ECML/PKDD 2023)'
      }
      subtitle={
        isJax
          ? 'Inspect live JAXAtari frames with SpaceMOC bounding boxes across all 15 JAXAtari-15 games and all 8 original MOC environments (19 unique games), or toggle to the Type I F1 vs. Type II 64-shot summary.'
          : 'Exact ECML/PKDD 2023 Atari-OCTA comparison of baseline SPACE vs. SPACE+MOC on Detection F1 (Type I) and 64-shot linear classification accuracy (Type II).'
      }
      tabs={tabs}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'frames'
          ? [
              { label: 'Predicted Bounding Box (SPACE / SPACE+MOC)', color: COLORS.cobalt },
              { label: 'JAXAtari Ground-Truth Objects (dashed)', color: COLORS.emerald, dashed: true },
            ]
          : [
              { label: 'Object Detection F1 (%) · Type I', color: COLORS.cobalt },
              { label: '64-Shot Linear Class. Acc (%) · Type II', color: COLORS.orange },
            ]
      }
      readout={
        tab === 'frames' && gStat ? (
          <>
            <strong>{gStat.name} (Pure-JAX JAXAtari · 3 seeds, ±1σ):</strong> Baseline SPACE scores{' '}
            <strong style={{ color: COLORS.orange }}>{gStat.spF1.toFixed(1)} ± {gStat.spF1s.toFixed(1)}%</strong> F1 ({spBoxes.length} boxes on this frame), whereas{' '}
            <strong style={{ color: COLORS.cobalt }}>SPACE + MOC</strong> reaches{' '}
            <strong style={{ color: COLORS.cobalt }}>{gStat.mocF1.toFixed(1)} ± {gStat.mocF1s.toFixed(1)}%</strong> F1 ({mocBoxes.length} detected vs. {sample.gt_boxes.length} GT objects) and{' '}
            <strong style={{ color: COLORS.teal }}>{gStat.fsa64[2].toFixed(1)} ± {(gStat.fsa64S?.[2] ?? 0).toFixed(1)}%</strong> 64-shot accuracy.
            {gStat.isEquivalent && ' (*Phoenix is both a JAXAtari-15 game and the vertical gallery-shooter equivalent for Carnival.)'}
          </>
        ) : hov ? (
          <>
            <strong>{hov.name} ({isMoc ? 'SPACE + MOC' : 'Baseline SPACE'} · {isJax ? '3' : '5'} seeds ±1σ):</strong> Detection F1 ={' '}
            <strong style={{ color: COLORS.cobalt }}>{(isMoc ? hov.mocF1 : hov.spF1).toFixed(1)} ± {(isMoc ? hov.mocF1s : hov.spF1s).toFixed(1)}%</strong>, 64-shot linear accuracy ={' '}
            <strong style={{ color: COLORS.orange }}>{(isMoc ? hov.fsa64[2] : hov.fsa64[0]).toFixed(1)} ± {(isMoc ? (hov.fsa64S?.[2] ?? 0) : (hov.fsa64S?.[0] ?? 0)).toFixed(1)}%</strong>.
          </>
        ) : isMoc ? (
          isJax ? (
            <>
              <strong>With Pure-JAX MOC ({bundle.meta.short} · {games.length} games):</strong> Motion priors lift mean Detection F1 from{' '}
              <code>{summary.space.f1.toFixed(1)}% → {summary['space+moc'].f1.toFixed(1)}%</code> and contrastive Object Continuity lifts mean 64-shot accuracy from{' '}
              <code>{summary.space.fsa_64.toFixed(1)}% → {summary['space+moc'].fsa_64.toFixed(1)}%</code> (reaching <code>100.0%</code> on Enduro &amp; Montezuma’s Revenge, <code>99.8%</code> on Breakout, and <code>99.7%</code> on Kangaroo).
            </>
          ) : (
            <>
              <strong>With MOC Supervision (Atari-OCTA):</strong> Motion priors fix Type I failures (mean F1 <code>39.2% → 85.0%</code>) and contrastive Object Continuity fixes Type II failures (mean 64-shot accuracy <code>25.8% → 85.7%</code>).
            </>
          )
        ) : isJax ? (
          <>
            <strong>Reconstruction-Only Collapse ({bundle.meta.short} · {games.length} games):</strong> Without MOC, vanilla SPACE suffers severe Type I collapse (<code>{summary.space.f1.toFixed(1)}%</code> mean F1; <code>0.0%</code> on Breakout, Freeway, Gravitar, Ms. Pacman, Phoenix, and Tennis) and weak latent clustering (<code>{summary.space.ami.toFixed(1)}%</code> mean AMI, <code>{summary.space.fsa_64.toFixed(1)}%</code> 64-shot).
          </>
        ) : (
          <>
            <strong>Two Interdependent Failure Modes (Fig. 2 of paper):</strong> Vanilla SPACE suffers <strong>Type I</strong> detection collapse on Ms. Pacman (<code>0.5%</code>), Pong (<code>0.2%</code>), and Tennis (<code>0.0%</code>), and <strong>Type II</strong> latent clutter on Space Invaders (<code>86.5%</code> F1 → <code>0.0%</code> Acc).
          </>
        )
      }
    >
      {isJax && (
        <ScopeBar
          scope={scope}
          onScopeChange={(s) => {
            setScope(s);
            setHoverIdx(null);
            setFrameIdx(0);
          }}
        />
      )}
      {tab === 'frames' && isJax && sample ? (
        <div className="jax-rq1-wrap">
          <div className="jax-game-chip-row" style={{ margin: 0 }}>
            {games.map((g) => (
              <button
                key={g.id}
                type="button"
                className={`jax-game-chip ${activeGameId === g.id ? 'is-active' : ''}`}
                onClick={() => {
                  setGameId(g.id);
                  setFrameIdx(0);
                }}
              >
                {g.short}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', margin: '0.2rem 0' }}>
            <div className="jax-scale-toggle">
              {[0, 1].map((fi) => (
                <button
                  key={fi}
                  type="button"
                  className={`jax-scale-btn ${frameIdx === fi ? 'is-active' : ''}`}
                  onClick={() => setFrameIdx(fi)}
                >
                  Test Frame {fi + 1}
                </button>
              ))}
            </div>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.76rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
              <input type="checkbox" checked={showGt} onChange={(e) => setShowGt(e.target.checked)} />
              Show Ground-Truth JAXAtari Boxes ({sample.gt_boxes.length})
            </label>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <DetectionFramePanel
              title="Baseline SPACE (Reconstruction Only)"
              subtitle={`Mean F1: ${gStat.spF1.toFixed(1)}% · AMI: ${gStat.spAmi.toFixed(1)}%`}
              frameSrc={`/images/moc_jax/${sample.frame}`}
              frameW={sample.w}
              frameH={sample.h}
              boxes={spBoxes}
              gtBoxes={sample.gt_boxes}
              showGt={showGt}
              boxColor={COLORS.orange}
              badgeText={`${spBoxes.length} / ${sample.gt_boxes.length} det`}
            />
            <DetectionFramePanel
              title="SPACE + MOC (Pure-JAX Full)"
              subtitle={`Mean F1: ${gStat.mocF1.toFixed(1)}% · AMI: ${gStat.mocAmi.toFixed(1)}%`}
              frameSrc={`/images/moc_jax/${sample.frame}`}
              frameW={sample.w}
              frameH={sample.h}
              boxes={mocBoxes}
              gtBoxes={sample.gt_boxes}
              showGt={showGt}
              boxColor={COLORS.cobalt}
              badgeText={`${mocBoxes.length} / ${sample.gt_boxes.length} det`}
            />
          </div>
        </div>
      ) : (
        <svg viewBox={`0 0 ${W} ${H}`} className="sci-svg" style={{ touchAction: 'pan-y' }} onMouseLeave={() => setHoverIdx(null)} role="img" aria-label={`Detection F1 versus 64-shot classification accuracy across ${games.length} Atari games`}>
          {[0, 25, 50, 75, 100].map((v) => (
            <g key={`m1y-${v}`}>
              <line x1={M.l} y1={sy(v)} x2={W - M.r} y2={sy(v)} stroke="var(--border)" strokeDasharray="2 3" strokeWidth="0.9" />
              <text x={M.l - 7} y={sy(v) + 4} textAnchor="end" className="sci-axis-tick">{v}%</text>
            </g>
          ))}

          {games.map((g, gi) => {
            const gw = pW / games.length;
            const gx = M.l + gi * gw;
            const bw = games.length >= 18 ? 13 : isDense ? 17 : 26;
            const gap = isDense ? 2 : 4;
            const mid = gx + gw / 2;
            const f1 = isMoc ? g.mocF1 : g.spF1;
            const f1s = isMoc ? (g.mocF1s || 0) : (g.spF1s || 0);
            const fsa = isMoc ? g.fsa64[2] : g.fsa64[0];
            const fsas = isMoc ? (g.fsa64S?.[2] || 0) : (g.fsa64S?.[0] || 0);
            const isHov = hoverIdx === gi;
            const showBothVals = !isDense || isHov;
            const xF1 = mid - bw / 2 - gap / 2;
            const xFsa = mid + bw / 2 + gap / 2;
            const yF1Hi = sy(f1 + f1s);
            const yF1Lo = sy(f1 - f1s);
            const yFsaHi = sy(fsa + fsas);
            const yFsaLo = sy(fsa - fsas);
            return (
              <g key={g.id} onMouseEnter={() => setHoverIdx(gi)} style={{ cursor: 'pointer' }}>
                <rect x={gx} y={M.t} width={gw} height={pH} fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
                <rect x={mid - bw - gap / 2} y={sy(f1)} width={bw} height={Math.max(2, H - M.b - sy(f1))} rx="2" fill={COLORS.cobalt} opacity={hoverIdx == null || isHov ? 0.9 : 0.42} />
                {f1s > 0.3 && yF1Lo - yF1Hi >= 1.5 && (
                  <g stroke="var(--text)" strokeWidth="1.2" opacity={hoverIdx == null || isHov ? 0.85 : 0.35}>
                    <line x1={xF1} y1={yF1Hi} x2={xF1} y2={yF1Lo} />
                    <line x1={xF1 - 2.5} y1={yF1Hi} x2={xF1 + 2.5} y2={yF1Hi} />
                    <line x1={xF1 - 2.5} y1={yF1Lo} x2={xF1 + 2.5} y2={yF1Lo} />
                  </g>
                )}
                <rect x={mid + gap / 2} y={sy(fsa)} width={bw} height={Math.max(2, H - M.b - sy(fsa))} rx="2" fill={COLORS.orange} opacity={hoverIdx == null || isHov ? 0.9 : 0.42} />
                {fsas > 0.3 && yFsaLo - yFsaHi >= 1.5 && (
                  <g stroke="var(--text)" strokeWidth="1.2" opacity={hoverIdx == null || isHov ? 0.85 : 0.35}>
                    <line x1={xFsa} y1={yFsaHi} x2={xFsa} y2={yFsaLo} />
                    <line x1={xFsa - 2.5} y1={yFsaHi} x2={xFsa + 2.5} y2={yFsaHi} />
                    <line x1={xFsa - 2.5} y1={yFsaLo} x2={xFsa + 2.5} y2={yFsaLo} />
                  </g>
                )}
                {(showBothVals || games.length <= 15) && (
                  <text x={xF1} y={Math.min(sy(f1), yF1Hi) - 4} textAnchor="middle" fontSize={isDense ? '7.8' : '9.2'} fontFamily="var(--font-mono)" fontWeight="700" fill={COLORS.cobalt}>
                    {f1.toFixed(0)}
                  </text>
                )}
                {(showBothVals || (games.length <= 15 && Math.abs(sy(f1) - sy(fsa)) > 11)) && (
                  <text x={xFsa} y={Math.min(sy(fsa), yFsaHi) - 4} textAnchor="middle" fontSize={isDense ? '7.8' : '9.2'} fontFamily="var(--font-mono)" fontWeight="700" fill={COLORS.orange}>
                    {fsa.toFixed(0)}
                  </text>
                )}
                {!isJax && !isMoc && g.id === 'spaceinvaders' && (
                  <text x={mid + bw / 2 + 4} y={sy(20)} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="800" fill={COLORS.rose}>
                    Type II!
                  </text>
                )}
                {isDense ? (
                  <text
                    x={mid + 2}
                    y={H - M.b + 13}
                    textAnchor="end"
                    transform={`rotate(-36 ${mid + 2} ${H - M.b + 13})`}
                    fontSize={games.length >= 18 ? '9.6' : '10.2'}
                    className="sci-axis-tick"
                    fontWeight={isHov ? '700' : '500'}
                  >
                    {g.short}
                  </text>
                ) : (
                  <text x={mid} y={H - M.b + 17} textAnchor="middle" className="sci-axis-tick" fontWeight={isHov ? '700' : '500'}>
                    {g.short}
                  </text>
                )}
              </g>
            );
          })}
          <text x={15} y={M.t + pH / 2} textAnchor="middle" transform={`rotate(-90 15 ${M.t + pH / 2})`} className="sci-axis-label">Score (%)</text>
        </svg>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   FIG 2 — Visual Architecture: Faithful Interactive Reproduction of Paper Fig. 3
   ========================================================================== */

export function MocArchDiagram() {
  const [baseModel, setBaseModel] = useState('space'); // 'space' | 'slat'
  const [lambdaAlign, setLambdaAlign] = useState(0.5);
  const [hoverZone, setHoverZone] = useState(null); // null | 'input' | 'loc' | 'enc' | 'motion' | 'oc' | 'recon'

  const motionW = 1 - lambdaAlign;
  const ocW = lambdaAlign;
  const isSpace = baseModel === 'space';

  const zoneNotes = {
    input: (
      <>
        <strong>
          Input Sequence {'{'}<MathSym base="x" sub={<><i>t</i>−1</>} />, <MathSym base="x" sub={<i>t</i>} />, <MathSym base="x" sub={<><i>t</i>+1</>} />{'}'}:
        </strong>{' '}
        Consecutive RGB frames from JAXAtari Ms. Pacman are passed in parallel through the shared per-frame encoder during training (at test time, only a single frame is needed).
      </>
    ),
    loc: (
      <>
        <strong>
          Spatial Latents <MathSym base="loc" italic={false} /> (
          {isSpace ? (
            <>
              <MathSym base="z" sub="pres" />, <MathSym base="z" sub="where" />
            </>
          ) : (
            <>
              Slot Masks <MathSym base="α" sub={<i>l</i>} />
            </>
          )}
          ):
        </strong>{' '}
        Each detected object is isolated into its own {isSpace ? 'bounding-box glimpse card (blue = Ms. Pacman, rose = Ghost)' : 'soft pixel attention mask (blue = Ms. Pacman, rose = Ghost)'} and flows downward into Motion Supervision (<MathSym base="L" sup="M" />) against unsupervised motion contours <MathSym base="loĉ" italic={false} />.
      </>
    ),
    enc: (
      <>
        <strong>
          Identity Encodings <MathSym base="enc" italic={false} /> (
          {isSpace ? (
            <>
              32-d <MathSym base="z" sub="what" /> vectors
            </>
          ) : (
            <>
              32-d slot embeddings <MathSym base="z" sub={<i>l</i>} />
            </>
          )}
          ):
        </strong>{' '}
        Color-coded object latent vectors extracted across consecutive frames flow straight down the colored wires into the contrastive Object Continuity loss <MathSym base="L" sup="OC" />.
      </>
    ),
    motion: (
      <>
        <strong>
          Motion Supervision <MathSym base="L" sup="M" /> (Weight 1 − <MathSym base="λ" sub="align" /> = {motionW.toFixed(2)}):
        </strong>{' '}
        Unsupervised optical-flow / mode-difference silhouettes <MathSym base="α̂" /> → <MathSym base="loĉ" italic={false} /> supervise <MathSym base="loc" italic={false} /> to eliminate Type I missed detections with zero human labels.
      </>
    ),
    oc: (
      <>
        <strong>
          Object Continuity <MathSym base="L" sup="OC" /> (Weight <MathSym base="λ" sub="align" /> = {ocW.toFixed(2)}, <MathSym base="β" /> = 5):
        </strong>{' '}
        Tracks each object across <MathSym base="t" /> → <MathSym base="t" />+1 via spatial + cosine agreement (<MathSym base="enc" sup="*" italic={false} /> = <MathSym base="loc" sup="*" italic={false} />), pulling its embeddings together across frames while separating distinct local neighbors.
      </>
    ),
    recon: (
      <>
        <strong>
          Base Reconstruction Loss <MathSym base="L" sup="B" /> ({isSpace ? 'SPACE ELBO' : 'Slot Attention MSE'}):
        </strong>{' '}
        The unchanged base decoder reconstructs each frame from <MathSym base="loc" italic={false} /> ⊕ <MathSym base="enc" italic={false} />, preserving pixel-level visual fidelity alongside MOC’s temporal priors.
      </>
    ),
  };

  // Highlight full connected pipelines on hover so hovering enc exposes the entire enc -> wires -> L^OC pathway (and loc exposes loc -> L^M)
  const ZONE_PATHS = {
    input: ['input', 'motion', 'recon'],
    loc: ['loc', 'motion'],
    enc: ['enc', 'oc'],
    motion: ['input', 'loc', 'motion'],
    oc: ['enc', 'oc'],
    recon: ['input', 'recon'],
  };
  const isLit = (zone) => hoverZone == null || (ZONE_PATHS[hoverZone] || [hoverZone]).includes(zone);
  const op = (zone) => (isLit(zone) ? 1 : 0.28);
  const ocFocus = hoverZone === 'enc' || hoverZone === 'oc';
  const motionFocus = hoverZone === 'loc' || hoverZone === 'motion';

  return (
    <ChartCard
      takeaway="MOC uses consecutive training frames only: unsupervised optical-flow motion supervises object positions while local temporal continuity organizes identity embeddings."
      title="Figure 2 · Model-Agnostic Motion & Object Continuity (MOC) Architecture"
      subtitle={
        <>
          Interactive visual architecture matching Fig. 3 of the paper using real consecutive JAXAtari Ms. Pacman frames, unsupervised motion silhouettes (<MathSym base="α̂" />), and isolated object cards (<MathSym base="loc" italic={false} />). Slide <MathSym base="λ" sub="align" /> to see how supervision shifts from Motion (<MathSym base="L" sup="M" />) to Object Continuity (<MathSym base="L" sup="OC" />), or hover any module to trace its full pipeline.
        </>
      }
      tabs={[
        {
          id: 'space',
          label: (
            <>
              Base: SPACE (Bounding-Box <MathSym base="loc" italic={false} /> · <MathSym base="z" sub="what" />)
            </>
          ),
        },
        {
          id: 'slat',
          label: (
            <>
              Base: Slot Attention (Soft Masks <MathSym base="α" sub={<i>l</i>} /> · Slots)
            </>
          ),
        },
      ]}
      activeTab={baseModel}
      onTabChange={setBaseModel}
      readout={
        hoverZone ? (
          zoneNotes[hoverZone]
        ) : (
          <>
            <strong>Scheduled Objective (Eq. 4):</strong>{' '}
            <MathSym base="L" sup="MOC" /> = <MathSym base="L" sup="B" /> + ({motionW.toFixed(2)}) · <MathSym base="L" sup="M" /> + ({ocW.toFixed(2)}) · <MathSym base="λ" sub="OC" /> · <MathSym base="L" sup="OC" />.{' '}
            {lambdaAlign < 0.35 ? (
              <>
                Early training: Motion Supervision (<MathSym base="L" sup="M" />) dominates so <MathSym base="loc" italic={false} /> locks onto every moving sprite (fixing Type I misses).
              </>
            ) : lambdaAlign > 0.65 ? (
              <>
                Late training: Object Continuity (<MathSym base="L" sup="OC" />) dominates, pulling same-object encodings across <MathSym base="t" />−1 → <MathSym base="t" /> → <MathSym base="t" />+1 into tight semantic clusters (fixing Type II clutter).
              </>
            ) : (
              <>
                Mid training: balanced co-adaptation of spatial discovery (<MathSym base="L" sup="M" />) and temporal latent alignment (<MathSym base="L" sup="OC" />).
              </>
            )}
          </>
        )
      }
    >
      <div className="blend-arch-wrap">
        <div className="blend-arch-dial-bar">
          <span className="blend-arch-dial-lbl" style={{ color: COLORS.cobalt }}>
            Motion Weight (1 − <MathSym base="λ" sub="align" />) = {Math.round(motionW * 100)}%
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
            Continuity Weight <MathSym base="λ" sub="align" /> = {Math.round(ocW * 100)}%
          </span>
        </div>

        <svg
          viewBox="0 0 960 412"
          className="blend-arch-svg"
          style={{ touchAction: 'pan-y' }}
          onMouseLeave={() => setHoverZone(null)}
          role="img"
          aria-label="Visual MOC training architecture showing consecutive Atari frames, optical flow motion masks, spatial loc cards, latent enc chips, and scheduled L^B, L^M, and L^OC losses"
        >
          <defs>
            <marker id="moc2-arr-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--text-muted)" />
            </marker>
            <marker id="moc2-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={COLORS.cobalt} />
            </marker>
            <marker id="moc2-arr-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={COLORS.sky} />
            </marker>
            <linearGradient id="moc2-enc-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.62" />
            </linearGradient>
            <linearGradient id="moc2-lm-fill" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.12" />
            </linearGradient>
            <linearGradient id="moc2-loc-fill" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.52" />
            </linearGradient>
            <linearGradient id="moc2-lb-fill" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fb923c" stopOpacity="0.30" />
              <stop offset="100%" stopColor="#ea580c" stopOpacity="0.18" />
            </linearGradient>
          </defs>

          {/* ================= TOP DASHED REGION: BASE DETECTION MODEL ================= */}
          <rect
            x="10"
            y="10"
            width="940"
            height="208"
            rx="6"
            fill="rgba(234, 88, 12, 0.035)"
            stroke="#ea580c"
            strokeWidth="1.6"
            strokeDasharray="7 3 2 3"
          />

          {/* Top Skip Connection: Input Sequence -> Reconstruction Loss */}
          <path
            d="M 86 48 L 86 22 L 734 22 L 734 94 L 780 94"
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="1.7"
            opacity={op('recon')}
            markerEnd="url(#moc2-arr-s)"
          />

          {/* 1. INPUT SEQUENCE (3 Stacked Tilted Real Ms. Pacman Frames) */}
          <g onMouseEnter={() => setHoverZone('input')} style={{ cursor: 'pointer' }} opacity={op('input')}>
            {[0, 1, 2].map((ti) => (
              <g key={`in-${ti}`} transform={`translate(${28 + ti * 24}, ${62 + ti * 13}) skewY(-18)`}>
                <rect x="-1.5" y="-1.5" width="75" height="75" rx="2" fill="#0f172a" stroke="var(--border-strong)" strokeWidth="1.5" />
                <image
                  href={`/images/moc_jax/arch/arch_in_${ti}.png`}
                  x="0"
                  y="0"
                  width="72"
                  height="72"
                  preserveAspectRatio="none"
                  style={{ imageRendering: 'pixelated' }}
                />
              </g>
            ))}
            <text x="90" y="207" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
              Input Sequence
            </text>
          </g>

          {/* Parallel Arrows: Input Sequence -> 3 Stacked Model Cards */}
          {[0, 1, 2].map((ti) => (
            <line
              key={`arr-in-${ti}`}
              x1={118 + ti * 16}
              y1={104 + ti * 12}
              x2={182 + ti * 10}
              y2={104 + ti * 12}
              stroke="var(--text-muted)"
              strokeWidth="1.6"
              markerEnd="url(#moc2-arr-s)"
            />
          ))}

          {/* 2. SHARED BASE DISCOVERY MODEL (3 Stacked Translucent Green Frame Cards) */}
          <g>
            {/* Back two temporal frame cards (t-1 and t) */}
            <rect x="174" y="40" width="388" height="142" rx="5" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" strokeWidth="1.2" strokeDasharray="4 3" />
            <rect x="184" y="49" width="388" height="142" rx="5" fill="rgba(16, 185, 129, 0.11)" stroke="#10b981" strokeWidth="1.2" strokeDasharray="4 3" />
            {/* Front active temporal frame card (t+1) */}
            <rect x="194" y="58" width="388" height="142" rx="5" fill="rgba(16, 185, 129, 0.14)" stroke="#059669" strokeWidth="1.5" strokeDasharray="4 2" />

            {/* Encoder Trapezoid */}
            <polygon
              points="208,74 252,92 252,166 208,184"
              fill="url(#moc2-enc-grad)"
              stroke="#059669"
              strokeWidth="1.6"
            />
            <text x="229" y="133" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Enc</text>

            {/* Arrow Enc -> loc */}
            <line x1="255" y1="129" x2="275" y2="129" stroke="var(--text-muted)" strokeWidth="1.7" markerEnd="url(#moc2-arr-s)" />

            {/* loc Stacked Isolated Object Cards (Real Pacman + Ghost Cards!) */}
            <g onMouseEnter={() => setHoverZone('loc')} style={{ cursor: 'pointer' }} opacity={op('loc')}>
              {[1, 0].map((ci) => {
                const imgName = isSpace ? `arch_loc_${ci}.png` : `arch_slot_${ci}.png`;
                const ox = ci === 1 ? 284 : 306;
                const oy = ci === 1 ? 88 : 108;
                return (
                  <g key={`loc-card-${ci}`} transform={`translate(${ox}, ${oy}) skewY(-18)`}>
                    <rect x="-1.5" y="-1.5" width="75" height="75" rx="2" fill="#1e222a" stroke={ci === 0 ? '#38bdf8' : '#f43f5e'} strokeWidth="1.5" />
                    <image
                      href={`/images/moc_jax/arch/${imgName}`}
                      x="0"
                      y="0"
                      width="72"
                      height="72"
                      preserveAspectRatio="none"
                      style={{ imageRendering: 'pixelated' }}
                    />
                  </g>
                );
              })}
              {/* Curly-style bracket & clean loc badge in whitespace band between boxes */}
              <path d="M 288 202 Q 288 209 300 209 L 324 209 Q 334 209 334 215 Q 334 209 344 209 L 368 209 Q 380 209 380 202" fill="none" stroke="var(--text-muted)" strokeWidth="1.4" />
              <rect x="282" y="222" width="104" height="32" rx="4" fill="var(--bg-elevated)" stroke={motionFocus ? COLORS.cobalt : 'var(--border)'} strokeWidth={motionFocus ? '1.4' : '0.9'} />
              <text x="334" y="236" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill={COLORS.cobalt}>
                loc
              </text>
              <text x="334" y="249" textAnchor="middle" fontSize="9.4" fontFamily="Georgia, serif" fill="var(--text-muted)">
                {isSpace ? (
                  <>
                    (<tspan fontStyle="italic">z</tspan><tspan dy="2.5" fontSize="6.8">pres</tspan><tspan dy="-2.5">, </tspan><tspan fontStyle="italic">z</tspan><tspan dy="2.5" fontSize="6.8">where</tspan><tspan dy="-2.5">)</tspan>
                  </>
                ) : (
                  <>
                    (masks <tspan fontStyle="italic">α</tspan><tspan dy="2.5" fontSize="6.8" fontStyle="italic">l</tspan><tspan dy="-2.5">)</tspan>
                  </>
                )}
              </text>
            </g>

            {/* Fusion ⊕ icon */}
            <g transform="translate(402, 129)">
              <circle cx="0" cy="0" r="11" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="1.6" />
              <line x1="-11" y1="0" x2="11" y2="0" stroke="var(--text)" strokeWidth="1.5" />
              <line x1="0" y1="-11" x2="0" y2="11" stroke="var(--text)" strokeWidth="1.5" />
            </g>

            {/* enc Vertical Capsule with Color-Coded Latent Chips + Multi-Frame Wires */}
            <g onMouseEnter={() => setHoverZone('enc')} style={{ cursor: 'pointer' }} opacity={op('enc')}>
              <rect x="424" y="76" width="44" height="106" rx="8" fill="var(--bg-elevated)" stroke={ocFocus ? COLORS.sky : 'var(--border-strong)'} strokeWidth={ocFocus ? '2.1' : '1.6'} />
              {/* Chip 1: Sky-Blue (Ms. Pacman) */}
              <rect x="431" y="84" width="30" height="26" rx="4" fill="rgba(56, 189, 248, 0.35)" stroke="#0284c7" strokeWidth="1.4" />
              {/* Chip 2: Indigo/Violet (Other Object) */}
              <rect x="431" y="116" width="30" height="26" rx="4" fill="rgba(124, 58, 237, 0.28)" stroke="#7c3aed" strokeWidth="1.4" />
              {/* Chip 3: Rose (Ghost) */}
              <rect x="431" y="148" width="30" height="26" rx="4" fill="rgba(244, 63, 94, 0.30)" stroke="#e11d48" strokeWidth="1.4" />

              {/* Colored temporal wires dropping from the 3 chips across t-1, t, t+1 */}
              <path d="M 468 97 L 502 97 L 502 252" fill="none" stroke="#0284c7" strokeWidth={ocFocus ? '2.4' : '1.7'} />
              <path d="M 468 129 L 491 129 L 491 252" fill="none" stroke="#7c3aed" strokeWidth={ocFocus ? '2.4' : '1.7'} />
              <path d="M 468 161 L 480 161 L 480 252" fill="none" stroke="#e11d48" strokeWidth={ocFocus ? '2.4' : '1.7'} />

              {/* enc label pill cleanly placed in whitespace band */}
              <line x1="446" y1="184" x2="446" y2="222" stroke={ocFocus ? COLORS.sky : 'var(--text-muted)'} strokeWidth={ocFocus ? '2.0' : '1.4'} />
              <rect x="410" y="222" width="66" height="32" rx="4" fill="var(--bg-elevated)" stroke={ocFocus ? COLORS.sky : 'var(--border)'} strokeWidth={ocFocus ? '1.4' : '0.9'} />
              <text x="443" y="236" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill={COLORS.teal}>
                enc
              </text>
              <text x="443" y="249" textAnchor="middle" fontSize="9.4" fontFamily="Georgia, serif" fill="var(--text-muted)">
                {isSpace ? (
                  <>
                    (<tspan fontStyle="italic">z</tspan><tspan dy="2.5" fontSize="6.8">what</tspan><tspan dy="-2.5">)</tspan>
                  </>
                ) : (
                  <>
                    (slots <tspan fontStyle="italic">z</tspan><tspan dy="2.5" fontSize="6.8" fontStyle="italic">l</tspan><tspan dy="-2.5">)</tspan>
                  </>
                )}
              </text>
            </g>

            {/* Arrow enc -> Decoder */}
            <line x1="504" y1="129" x2="520" y2="129" stroke="var(--text-muted)" strokeWidth="1.7" markerEnd="url(#moc2-arr-s)" />

            {/* Decoder Trapezoid */}
            <polygon
              points="524,92 568,74 568,184 524,166"
              fill="url(#moc2-enc-grad)"
              stroke="#059669"
              strokeWidth="1.6"
            />
            <text x="547" y="133" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Dec</text>
          </g>

          {/* Parallel Arrows: Decoder -> Reconstructions */}
          {[0, 1, 2].map((ti) => (
            <line
              key={`arr-out-${ti}`}
              x1={570}
              y1={104 + ti * 12}
              x2={604 + ti * 18}
              y2={104 + ti * 12}
              stroke="var(--text-muted)"
              strokeWidth="1.6"
              markerEnd="url(#moc2-arr-s)"
            />
          ))}

          {/* 3. RECONSTRUCTIONS (3 Stacked Tilted Frames) + Reconstruction Loss L^B */}
          <g onMouseEnter={() => setHoverZone('recon')} style={{ cursor: 'pointer' }} opacity={op('recon')}>
            {[0, 1, 2].map((ti) => (
              <g key={`rec-${ti}`} transform={`translate(${612 + ti * 24}, ${62 + ti * 13}) skewY(-18)`}>
                <rect x="-1.5" y="-1.5" width="75" height="75" rx="2" fill="#0f172a" stroke="var(--border-strong)" strokeWidth="1.5" />
                <image
                  href={`/images/moc_jax/arch/arch_rec_${ti}.png`}
                  x="0"
                  y="0"
                  width="72"
                  height="72"
                  preserveAspectRatio="none"
                  style={{ imageRendering: 'pixelated' }}
                />
              </g>
            ))}
            <text x="674" y="207" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
              Reconstructions
            </text>

            {/* Reconstruction Loss Pill */}
            <rect x="786" y="68" width="148" height="50" rx="6" fill="url(#moc2-lb-fill)" stroke="#ea580c" strokeWidth="1.6" />
            <text x="860" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Reconstruction Loss</text>
            <text x="860" y="109" textAnchor="middle" fontSize="10.8" fontFamily="Georgia, serif" fontWeight="700" fill="#ea580c">
              <tspan fontStyle="italic">L</tspan><tspan dy="-3.6" fontSize="7.6">B</tspan><tspan dy="3.6" fontFamily="var(--font-mono)" fontSize="9.8">{isSpace ? ' (SPACE ELBO)' : ' (Slot MSE)'}</tspan>
            </text>

            {/* Base Detection Model Corner Badge */}
            <rect x="786" y="148" width="148" height="62" rx="5" fill="rgba(234, 88, 12, 0.16)" stroke="#ea580c" strokeWidth="1.2" />
            <text x="860" y="172" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ea580c">Base Detection</text>
            <text x="860" y="189" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ea580c">Model</text>
            <text x="860" y="203" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Single-frame inference
            </text>
          </g>

          {/* ================= BRIDGE: OPTICAL FLOW / MODE DIFF ================= */}
          <g onMouseEnter={() => setHoverZone('motion')} style={{ cursor: 'pointer' }} opacity={op('motion')}>
            <line x1="90" y1="212" x2="90" y2="230" stroke={COLORS.cobalt} strokeWidth="1.8" strokeDasharray="3 2" />
            <rect x="22" y="229" width="136" height="24" rx="4" fill={COLORS.cobalt} />
            <text x="90" y="245" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
              Optical Flow / Mode
            </text>
            <line x1="90" y1="253" x2="90" y2="274" stroke={COLORS.cobalt} strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#moc2-arr-b)" />
          </g>

          {/* ================= BOTTOM DASHED REGION: MOC ================= */}
          <rect
            x="10"
            y="264"
            width="940"
            height="138"
            rx="6"
            fill="rgba(37, 99, 235, 0.035)"
            stroke={COLORS.cobalt}
            strokeWidth="1.6"
            strokeDasharray="7 3 2 3"
          />

          {/* 4. MOTION INFORMATION (3 Stacked Tilted Real Motion Silhouette Frames) */}
          <g onMouseEnter={() => setHoverZone('motion')} style={{ cursor: 'pointer' }} opacity={op('motion')}>
            {[0, 1, 2].map((ti) => (
              <g key={`mot-${ti}`} transform={`translate(${26 + ti * 22}, ${296 + ti * 10}) skewY(-18)`}>
                <rect x="-1.5" y="-1.5" width="67" height="67" rx="2" fill="#181b20" stroke="#64748b" strokeWidth="1.4" />
                <image
                  href={`/images/moc_jax/arch/arch_mot_${ti}.png`}
                  x="0"
                  y="0"
                  width="64"
                  height="64"
                  preserveAspectRatio="none"
                  style={{ imageRendering: 'pixelated' }}
                />
              </g>
            ))}
            <text x="86" y="395" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
              Motion Masks (α̂)
            </text>

            {/* Right brace from Motion Masks -> loĉ -> L^M */}
            <path d="M 142 284 Q 150 284 150 296 L 150 310 Q 150 318 158 318 Q 150 318 150 326 L 150 342 Q 150 354 142 354" fill="none" stroke="var(--text-muted)" strokeWidth="1.4" />
            <text x="172" y="322" textAnchor="middle" fontSize="13" fontFamily="var(--font-mono)" fontWeight="700" fill={COLORS.cobalt}>α̂</text>
            <line x1="186" y1="318" x2="210" y2="318" stroke={COLORS.cobalt} strokeWidth={1.6 + motionW * 2} />
            <text x="234" y="322" textAnchor="middle" fontSize="12.5" fontFamily="var(--font-mono)" fontWeight="700" fill={COLORS.cobalt}>loĉ</text>

            {/* Main Motion Supervision Wire: loĉ + loc -> Motion Supervision Loss */}
            <line x1="258" y1="318" x2="682" y2="318" stroke={COLORS.cobalt} strokeWidth={(motionFocus ? 2.3 : 1.6) + motionW * 2.4} markerEnd="url(#moc2-arr-b)" />
            {/* Vertical drop from loc into Motion Supervision Wire */}
            <line x1="334" y1="254" x2="334" y2="318" stroke={COLORS.cobalt} strokeWidth={(motionFocus ? 2.3 : 1.6) + motionW * 2.4} />
            <circle cx="334" cy="318" r={motionFocus ? '4.4' : '3.6'} fill={COLORS.cobalt} />

            {/* Motion Supervision Loss Box with Dynamic (1 - λ) Fill */}
            <rect x="690" y="294" width="244" height="42" rx="6" fill="var(--bg-elevated)" stroke={COLORS.cobalt} strokeWidth={(motionFocus ? 2.0 : 1.3) + motionW * 1.4} />
            <rect x="691" y="295" width={Math.max(4, 242 * motionW)} height="40" rx="5" fill="url(#moc2-lm-fill)" />
            <text x="812" y="313" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
              Motion Supervision Loss · <tspan fontFamily="Georgia, serif" fontStyle="italic">L</tspan><tspan dy="-3.6" fontSize="8" fontFamily="Georgia, serif">M</tspan>
            </text>
            <text x="812" y="329" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill={COLORS.cobalt}>
              Weight (1 − <tspan fontFamily="Georgia, serif" fontStyle="italic">λ</tspan><tspan dy="2.2" fontSize="7.2">align</tspan><tspan dy="-2.2">) = {motionW.toFixed(2)} · fixes Type I</tspan>
            </text>
          </g>

          {/* 5. OBJECT CONTINUITY WIRES (t-1, t, t+1 enc bundle -> L^OC) */}
          <g onMouseEnter={() => setHoverZone('oc')} style={{ cursor: 'pointer' }} opacity={op('oc')}>
            {/* Vertical drops from the 3 temporal enc strands */}
            <line x1="446" y1="254" x2="446" y2="364" stroke={ocFocus ? COLORS.sky : 'var(--text)'} strokeWidth={ocFocus ? '2.2' : '1.5'} />
            <line x1="480" y1="252" x2="480" y2="364" stroke="#e11d48" strokeWidth={ocFocus ? '2.4' : '1.6'} />
            <line x1="491" y1="252" x2="491" y2="364" stroke="#7c3aed" strokeWidth={ocFocus ? '2.4' : '1.6'} />
            <line x1="502" y1="252" x2="502" y2="364" stroke="#0284c7" strokeWidth={ocFocus ? '2.4' : '1.6'} />

            {/* Horizontal bundle wire into Object Continuity Loss */}
            <line x1="446" y1="364" x2="682" y2="364" stroke={COLORS.sky} strokeWidth={(ocFocus ? 2.4 : 1.6) + ocW * 2.4} markerEnd="url(#moc2-arr-t)" />
            <circle cx="480" cy="364" r={ocFocus ? '3.6' : '2.8'} fill="#e11d48" />
            <circle cx="491" cy="364" r={ocFocus ? '3.6' : '2.8'} fill="#7c3aed" />
            <circle cx="502" cy="364" r={ocFocus ? '3.6' : '2.8'} fill="#0284c7" />
            <text x="596" y="356" textAnchor="middle" fontSize="9.4" fontFamily="Georgia, serif" fontWeight="600" fill={COLORS.teal}>
              <tspan fontStyle="italic">t</tspan>−1→<tspan fontStyle="italic">t</tspan>→<tspan fontStyle="italic">t</tspan>+1 · enc<tspan dy="-3" fontSize="7.2">*</tspan><tspan dy="3">=loc</tspan><tspan dy="-3" fontSize="7.2">*</tspan><tspan dy="3">, </tspan><tspan fontStyle="italic">β</tspan>=5
            </text>

            {/* Object Continuity Loss Box with Dynamic λ Fill */}
            <rect x="690" y="344" width="244" height="42" rx="6" fill="var(--bg-elevated)" stroke={COLORS.sky} strokeWidth={(ocFocus ? 2.1 : 1.3) + ocW * 1.4} />
            <rect
              x={691 + 242 * (1 - ocW)}
              y="345"
              width={Math.max(4, 242 * ocW)}
              height="40"
              rx="5"
              fill="url(#moc2-loc-fill)"
            />
            <text x="812" y="363" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
              Object Continuity Loss · <tspan fontFamily="Georgia, serif" fontStyle="italic">L</tspan><tspan dy="-3.6" fontSize="8" fontFamily="Georgia, serif">OC</tspan>
            </text>
            <text x="812" y="379" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill={COLORS.teal}>
              Weight <tspan fontFamily="Georgia, serif" fontStyle="italic">λ</tspan><tspan dy="2.2" fontSize="7.2">align</tspan><tspan dy="-2.2"> = {ocW.toFixed(2)} · fixes Type II</tspan>
            </text>
          </g>

          {/* Bottom-Right MOC Corner Tag */}
          <rect x="786" y="269" width="148" height="20" rx="3" fill={COLORS.cobalt} />
          <text x="860" y="283" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#ffffff" letterSpacing="0.06em">
            MOC · TRAINING ONLY
          </text>
        </svg>
      </div>
    </ChartCard>
  );
}

/* ==========================================================================
   Q1 — Object Discovery (F1, Slot Attention ARI, Convergence & AP)
   ========================================================================== */

export function MocQ1DiscoveryChart({ source = 'jax' }) {
  const isJax = source === 'jax';
  const [scope, setScope] = useState('all'); // 'all' | 'jax15' | 'moc8'
  const bundle = isJax ? getScopeBundle(scope) : null;
  const games = isJax ? bundle.games : PAPER_GAMES8;
  const summary = isJax ? bundle.summary : null;

  const [tab, setTab] = useState('f1'); // 'f1' | 'slat' | 'speed' | 'ap'
  const [curveGame, setCurveGame] = useState('pong');
  const [hoverIdx, setHoverIdx] = useState(null);

  const activeCurveId = isJax && games.some((g) => g.id === curveGame) ? curveGame : games[0]?.id;
  const spSolvedCount = games.filter((g) => g.spSteps != null).length;
  const mocSolvedGames = games.filter((g) => g.mocSteps != null);
  const mocAvgSteps = mocSolvedGames.length
    ? mocSolvedGames.reduce((acc, g) => acc + g.mocSteps, 0) / mocSolvedGames.length
    : 0;

  const isDense = games.length > 10;
  const W = isDense ? 920 : 860;
  const H = isDense ? 334 : 300;
  const M = { l: 58, r: 18, t: 24, b: isDense ? 78 : 52 };
  const pW = W - M.l - M.r;
  const pH = H - M.t - M.b;
  const sy = (v) => M.t + ((100 - Math.max(0, Math.min(100, v))) / 100) * pH;
  const hov = hoverIdx != null && hoverIdx < games.length ? games[hoverIdx] : null;
  const cg = isJax ? games.find((x) => x.id === activeCurveId) || games[0] : null;

  return (
    <ChartCard
      takeaway="Motion supervision rescues object detection on every single game (19/19 wins), lifting SPACE F1 from 7.2% to 78.7% and cutting convergence steps by >4×."
      title={
        isJax
          ? 'Q1 · Pure-JAX Object Discovery (F1 / Slot FG-ARI) & Convergence on JAXAtari-15 & MOC‑8'
          : 'Original Q1 · Object Discovery Quality (F1 / ARI) & 7× Faster Convergence (Fig. 4 & Table 1)'
      }
      subtitle={
        isJax
          ? `Toggle between JAXAtari-15 (15), Original MOC-8 (8), and All 19 games. On ${bundle.meta.short}, pure-JAX MOC lifts SPACE mean F1 from ${summary.space.f1.toFixed(1)}% → ${summary['space+moc'].f1.toFixed(1)}% (winning ${games.length}/${games.length} games), lifts Slot Attention FG-ARI from ${summary.slat.fg_ari.toFixed(1)}% → ${summary['slat+moc'].fg_ari.toFixed(1)}%, and crosses F1 > 50% on ${mocSolvedGames.length}/${games.length} games in ${mocAvgSteps.toFixed(0)} avg steps.`
          : 'Original ECML/PKDD 2023 Atari-OCTA metrics: MOC lifts SPACE F1 from 39.2% → 85.0%, Slot Attention ARI from 5.0% → 95.1%, and cuts training steps to F1 > 0.5 by over 7×.'
      }
      tabs={[
        { id: 'f1', label: 'SPACE F1 + Optical Flow' },
        { id: 'slat', label: 'Slot Attention FG-ARI' },
        { id: 'speed', label: isJax ? 'Learning Curves (Steps → F1)' : 'Convergence Speed (Table 1)' },
        { id: 'ap', label: 'Average AP (%)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'f1'
          ? [
              { label: 'SPACE (baseline)', color: COLORS.orange },
              { label: 'SPACE + MOC (w/o OC)', color: COLORS.sky },
              { label: 'SPACE + MOC (full)', color: COLORS.cobalt },
              { label: 'Optical Flow Teacher', color: COLORS.rose, dashed: true },
            ]
          : tab === 'slat'
            ? [
                { label: 'Slot Attention (SLAT)', color: COLORS.orange },
                { label: 'SLAT + MOC', color: COLORS.cobalt },
              ]
            : tab === 'speed'
              ? isJax
                ? [
                    { label: `SPACE (${spSolvedCount}/${games.length} reach 50%)`, color: COLORS.orange },
                    { label: 'SPACE + MOC (w/o OC)', color: COLORS.sky },
                    { label: `SPACE + MOC (${mocSolvedGames.length}/${games.length} · avg ${mocAvgSteps.toFixed(0)} st)`, color: COLORS.cobalt },
                    { label: 'F1 = 50% threshold', color: COLORS.rose, dashed: true },
                  ]
                : [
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
        tab === 'speed' && isJax && cg ? (
          <>
            <strong>{cg.name} Convergence (3-seed mean):</strong> Vanilla SPACE reaches{' '}
            <code>{cg.spSteps == null ? 'never >50%' : `${cg.spSteps} steps`}</code> (final{' '}
            <code>{cg.spF1.toFixed(1)}%</code>), whereas <strong style={{ color: COLORS.cobalt }}>SPACE + MOC</strong> reaches{' '}
            <strong>{cg.mocSteps == null ? 'plateau below 50%' : `50% in ${cg.mocSteps} steps`}</strong> and finishes at{' '}
            <strong>{cg.mocF1.toFixed(1)}%</strong> (optical flow teacher <code>{cg.ofF1.toFixed(1)}%</code>). Across{' '}
            <strong>{bundle.meta.short}</strong>, SPACE+MOC solves <code>{mocSolvedGames.length}/{games.length}</code> games in{' '}
            <strong>{mocAvgSteps.toFixed(1)} avg steps</strong> (vs. <code>{spSolvedCount}/{games.length}</code> for SPACE).
          </>
        ) : hov ? (
          tab === 'f1' ? (
            <>
              <strong>{hov.name} (Relevant F1 % · {isJax ? '3' : '5'} seeds):</strong> SPACE <code>{hov.spF1} ± {hov.spF1s}%</code> ·{' '}
              SPACE+MOC w/o OC <code>{hov.woF1} ± {hov.woF1s}%</code> ·{' '}
              <strong style={{ color: COLORS.cobalt }}>SPACE+MOC {hov.mocF1} ± {hov.mocF1s}%</strong> · Optical Flow{' '}
              <strong style={{ color: COLORS.rose }}>{hov.ofF1}%</strong>
              {hov.mocF1 > hov.ofF1 && ' (SPACE+MOC surpasses its noisy optical-flow teacher!)'}
            </>
          ) : tab === 'slat' ? (
            <>
              <strong>{hov.name} (Foreground ARI % · {isJax ? '2' : '3'} seeds ±1σ):</strong> Slot Attention{' '}
              <code>{hov.slatAri.toFixed(1)} ± {(hov.slatAriS ?? 0).toFixed(1)}%</code> →{' '}
              <strong style={{ color: COLORS.cobalt }}>SLAT + MOC {hov.slatMocAri.toFixed(1)} ± {(hov.slatMocAriS ?? 0).toFixed(1)}%</strong> ({hov.slatMocAri - hov.slatAri >= 0 ? '+' : ''}{(hov.slatMocAri - hov.slatAri).toFixed(1)} pts).
            </>
          ) : tab === 'speed' ? (
            <>
              <strong>{hov.name} (Steps to F1 &gt; 0.5 ↓ · mean only in Table 1):</strong> SPACE{' '}
              <code>{hov.spSteps == null ? '∞ (never reached)' : `${hov.spSteps.toLocaleString()} steps`}</code> vs.{' '}
              <strong style={{ color: COLORS.cobalt }}>SPACE + MOC {hov.mocSteps == null ? '∞' : `${hov.mocSteps} steps`}</strong>.
            </>
          ) : (
            <>
              <strong>{hov.name} (11-pt Average AP % · {isJax ? '3' : '5'} seeds ±1σ):</strong> SPACE{' '}
              <code>{hov.spAp.toFixed(1)} ± {(hov.spApS ?? 0).toFixed(1)}%</code> → SPACE+MOC w/o OC{' '}
              <code>{hov.woAp.toFixed(1)} ± {(hov.woApS ?? 0).toFixed(1)}%</code> →{' '}
              <strong style={{ color: COLORS.cobalt }}>SPACE+MOC {hov.mocAp.toFixed(1)} ± {(hov.mocApS ?? 0).toFixed(1)}%</strong>.
            </>
          )
        ) : isJax ? (
          <>
            <strong>Pure-JAX Discovery Gains ({bundle.meta.short} · {games.length}-game mean):</strong> SPACE+MOC climbs from{' '}
            <strong>{summary.space.f1.toFixed(1)}% → {summary['space+moc'].f1.toFixed(1)}%</strong> F1 (vs. optical-flow teacher{' '}
            <code>{summary.of_f1.toFixed(1)}%</code>; <code>{games.length}/{games.length}</code> wins over SPACE), while{' '}
            <strong>SLAT + MOC</strong> jumps from <code>{summary.slat.fg_ari.toFixed(1)}%</code> →{' '}
            <strong>{summary['slat+moc'].fg_ari.toFixed(1)}%</strong> FG-ARI (peaking at <code>90.0%</code> Pong, <code>82.2%</code> Breakout, <code>80.3%</code> Kangaroo, <code>73.7%</code> Beamrider, and <code>73.3%</code> Montezuma’s Revenge).
          </>
        ) : (
          <>
            <strong>Original Atari-OCTA Discovery:</strong> SPACE+MOC jumps from <strong>39.2% → 85.0%</strong> mean F1 and Slot Attention leaps from <strong>5.0% → 95.1%</strong> mean ARI; convergence to <code>F1 &gt; 0.5</code> is &gt;7× faster (280 vs. 1,820 avg steps).
          </>
        )
      }
    >
      {isJax && (
        <ScopeBar
          scope={scope}
          onScopeChange={(s) => {
            setScope(s);
            setHoverIdx(null);
          }}
        />
      )}
      {tab === 'speed' && isJax && cg ? (
        <div className="jax-rq1-wrap">
          <div className="jax-game-chip-row" style={{ margin: 0 }}>
            {games.map((g) => (
              <button
                key={g.id}
                type="button"
                className={`jax-game-chip ${activeCurveId === g.id ? 'is-active' : ''}`}
                onClick={() => setCurveGame(g.id)}
              >
                {g.short} ({g.mocSteps == null ? '—' : `${Math.round(g.mocSteps)} st`})
              </button>
            ))}
          </div>
          <svg viewBox="0 0 860 296" className="sci-svg" style={{ touchAction: 'pan-y' }} role="img" aria-label={`F1 convergence curve on JAXAtari ${cg.name}`}>
            {[0, 25, 50, 75, 100].map((v) => {
              const yv = 24 + ((100 - v) / 100) * (296 - 24 - 52);
              return (
                <g key={`cv-y-${v}`}>
                  <line
                    x1={64}
                    y1={yv}
                    x2={860 - 20}
                    y2={yv}
                    stroke={v === 50 ? COLORS.rose : 'var(--border)'}
                    strokeDasharray={v === 50 ? '5 4' : '2 3'}
                    strokeWidth={v === 50 ? '1.3' : '0.9'}
                  />
                  <text x={57} y={yv + 4} textAnchor="end" className="sci-axis-tick" fill={v === 50 ? COLORS.rose : undefined}>
                    {v}%
                  </text>
                </g>
              );
            })}
            {[0, 100, 200, 300, 450].map((st) => {
              const x = 64 + (st / 450) * (860 - 84);
              return (
                <g key={`cv-x-${st}`}>
                  <line x1={x} y1={24} x2={x} y2={296 - 52} stroke="var(--border)" strokeDasharray="2 3" strokeWidth="0.7" opacity="0.6" />
                  <text x={x} y={296 - 52 + 17} textAnchor="middle" className="sci-axis-tick">{st}</text>
                </g>
              );
            })}
            {[
              { pts: cg.spCurve, c: COLORS.orange, w: 2.2 },
              { pts: cg.woCurve, c: COLORS.sky, w: 2.3 },
              { pts: cg.mocCurve, c: COLORS.cobalt, w: 2.8 },
            ].map((s, si) => {
              const sx = (st) => 64 + (st / 450) * (860 - 84);
              const cy = (v) => 24 + ((100 - Math.max(0, Math.min(100, v))) / 100) * (296 - 24 - 52);
              const pathD = s.pts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${sx(pt.step).toFixed(1)},${cy(pt.f1).toFixed(1)}`).join(' ');
              const upper = s.pts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${sx(pt.step).toFixed(1)},${cy(Math.min(100, pt.f1 + pt.std)).toFixed(1)}`);
              const lower = s.pts.map((pt) => `L ${sx(pt.step).toFixed(1)},${cy(Math.max(0, pt.f1 - pt.std)).toFixed(1)}`).reverse();
              return (
                <g key={si}>
                  <path d={`${upper.join(' ')} ${lower.join(' ')} Z`} fill={s.c} fillOpacity="0.12" />
                  <path d={pathD} fill="none" stroke={s.c} strokeWidth={s.w} strokeLinecap="round" strokeLinejoin="round" />
                  {s.pts.map((pt) => (
                    <circle key={pt.step} cx={sx(pt.step)} cy={cy(pt.f1)} r="3.4" fill={s.c} stroke="var(--bg-elevated)" strokeWidth="1.2" />
                  ))}
                </g>
              );
            })}
            <text x={64 + (860 - 84) / 2} y={296 - 8} textAnchor="middle" className="sci-axis-label">Training Gradient Steps (B=4 × T=4 frames/step · 3 seeds ±1σ)</text>
            <text x={15} y={24 + (296 - 76) / 2} textAnchor="middle" transform={`rotate(-90 15 ${24 + (296 - 76) / 2})`} className="sci-axis-label">Test Detection F1 (%)</text>
          </svg>
        </div>
      ) : tab === 'speed' ? (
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
          {games.map((g, gi) => {
            const rh = (H - 64) / games.length;
            const y = M.t + gi * rh;
            const isHov = hoverIdx === gi;
            const xSp = 110 + ((g.spSteps == null ? 3800 : g.spSteps) / 4000) * (W - 160);
            const xMoc = 110 + ((g.mocSteps || 0) / 4000) * (W - 160);
            return (
              <g key={g.id} onMouseEnter={() => setHoverIdx(gi)} style={{ cursor: 'pointer' }}>
                <rect x={12} y={y} width={W - 24} height={rh} fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
                <text x={102} y={y + rh * 0.62} textAnchor="end" className="sci-axis-tick" fontWeight={isHov ? '700' : '500'}>{g.name}</text>
                <rect x={110} y={y + 4} width={Math.max(4, xSp - 110)} height={rh * 0.36} rx="2" fill={g.spSteps == null ? COLORS.rose : COLORS.orange} fillOpacity={g.spSteps == null ? 0.25 : 0.85} stroke={g.spSteps == null ? COLORS.rose : 'none'} strokeDasharray={g.spSteps == null ? '4 3' : undefined} />
                <text x={xSp + 6} y={y + 4 + rh * 0.3} fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill={g.spSteps == null ? COLORS.rose : COLORS.orange}>
                  {g.spSteps == null ? '∞' : g.spSteps}
                </text>
                <rect x={110} y={y + rh * 0.48} width={Math.max(6, xMoc - 110)} height={rh * 0.36} rx="2" fill={COLORS.cobalt} />
                <text x={xMoc + 6} y={y + rh * 0.78} fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill={COLORS.cobalt}>
                  {g.mocSteps}
                </text>
              </g>
            );
          })}
        </svg>
      ) : (
        <svg viewBox={`0 0 ${W} ${H}`} className="sci-svg" style={{ touchAction: 'pan-y' }} onMouseLeave={() => setHoverIdx(null)} role="img" aria-label={`Object discovery metrics across ${games.length} Atari games`}>
          {[0, 25, 50, 75, 100].map((v) => (
            <g key={`q1y-${v}`}>
              <line x1={M.l} y1={sy(v)} x2={W - M.r} y2={sy(v)} stroke="var(--border)" strokeDasharray="2 3" strokeWidth="0.9" />
              <text x={M.l - 7} y={sy(v) + 4} textAnchor="end" className="sci-axis-tick">{v}%</text>
            </g>
          ))}

          {games.map((g, gi) => {
            const gw = pW / games.length;
            const gx = M.l + gi * gw;
            const mid = gx + gw / 2;
            const isHov = hoverIdx === gi;
            const bars =
              tab === 'f1'
                ? [
                    { v: g.spF1, s: g.spF1s || 0, c: COLORS.orange },
                    { v: g.woF1, s: g.woF1s || 0, c: COLORS.sky },
                    { v: g.mocF1, s: g.mocF1s || 0, c: COLORS.cobalt },
                  ]
                : tab === 'slat'
                  ? [
                      { v: Math.max(0, g.slatAri), raw: g.slatAri, s: g.slatAriS || 0, c: COLORS.orange },
                      { v: Math.max(0, g.slatMocAri), raw: g.slatMocAri, s: g.slatMocAriS || 0, c: COLORS.cobalt },
                    ]
                  : [
                      { v: g.spAp, s: g.spApS || 0, c: COLORS.orange },
                      { v: g.woAp, s: g.woApS || 0, c: COLORS.sky },
                      { v: g.mocAp, s: g.mocApS || 0, c: COLORS.cobalt },
                    ];
            const bw =
              tab === 'slat'
                ? games.length >= 18
                  ? 13
                  : isDense
                    ? 17
                    : 28
                : games.length >= 18
                  ? 10
                  : isDense
                    ? 13
                    : 20;
            const gap = isDense ? 2 : 3;
            const totalW = bars.length * (bw + gap) - gap;
            const startX = mid - totalW / 2;
            return (
              <g key={g.id} onMouseEnter={() => setHoverIdx(gi)} style={{ cursor: 'pointer' }}>
                <rect x={gx} y={M.t} width={gw} height={pH} fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
                {bars.map((b, bi) => {
                  const bx = startX + bi * (bw + gap);
                  const cx = bx + bw / 2;
                  const yTop = sy(b.v);
                  const yHi = sy(b.v + b.s);
                  const yLo = sy(b.v - b.s);
                  const disp = b.raw != null ? b.raw : b.v;
                  const isPrimary = bi === bars.length - 1;
                  const showVal = !isDense || isPrimary;
                  const topAnchor = b.s > 0.3 ? Math.min(yTop, yHi) : yTop;
                  const labelY =
                    isDense && tab === 'f1' && Math.abs(topAnchor - sy(g.ofF1)) < 11
                      ? Math.min(topAnchor, sy(g.ofF1)) - 5
                      : topAnchor - 4;
                  return (
                    <g key={bi}>
                      <rect x={bx} y={yTop} width={bw} height={Math.max(2, H - M.b - yTop)} rx="2" fill={b.c} opacity={hoverIdx == null || isHov ? 0.9 : 0.42} />
                      {b.s > 0.3 && yLo - yHi >= 1.5 && (
                        <g stroke="var(--text)" strokeWidth="1.15" opacity={hoverIdx == null || isHov ? 0.84 : 0.34}>
                          <line x1={cx} y1={yHi} x2={cx} y2={yLo} />
                          <line x1={cx - 2.3} y1={yHi} x2={cx + 2.3} y2={yHi} />
                          <line x1={cx - 2.3} y1={yLo} x2={cx + 2.3} y2={yLo} />
                        </g>
                      )}
                      {showVal && (
                        <text
                          x={cx}
                          y={Math.max(M.t - 4, labelY)}
                          textAnchor="middle"
                          fontSize={isDense ? '8.0' : '8.8'}
                          fontFamily="var(--font-mono)"
                          fontWeight="700"
                          fill={b.c}
                        >
                          {disp.toFixed(0)}
                        </text>
                      )}
                    </g>
                  );
                })}
                {tab === 'f1' && (
                  <line x1={startX - 2} y1={sy(g.ofF1)} x2={startX + totalW + 2} y2={sy(g.ofF1)} stroke={COLORS.rose} strokeWidth="2.2" strokeLinecap="round" />
                )}
                {isDense ? (
                  <text
                    x={mid + 2}
                    y={H - M.b + 13}
                    textAnchor="end"
                    transform={`rotate(-36 ${mid + 2} ${H - M.b + 13})`}
                    fontSize={games.length >= 18 ? '9.6' : '10.2'}
                    className="sci-axis-tick"
                    fontWeight={isHov ? '700' : '500'}
                  >
                    {g.short}
                  </text>
                ) : (
                  <text x={mid} y={H - M.b + 17} textAnchor="middle" className="sci-axis-tick" fontWeight={isHov ? '700' : '500'}>
                    {g.short}
                  </text>
                )}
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
   Helper: 2D PCA Latent Cluster Scatter (w/o OC vs. Full MOC)
   ========================================================================== */

function PcaScatterPanel({ title, ariaTitle, subtitle, points, classes }) {
  const W = 380;
  const H = 240;
  const pad = 22;

  const { sx, sy } = useMemo(() => {
    if (!points || points.length === 0) {
      return { sx: () => W / 2, sy: () => H / 2 };
    }
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const p of points) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }
    const dx = Math.max(0.2, maxX - minX);
    const dy = Math.max(0.2, maxY - minY);
    return {
      sx: (x) => pad + ((x - minX) / dx) * (W - 2 * pad),
      sy: (y) => H - pad - ((y - minY) / dy) * (H - 2 * pad),
    };
  }, [points]);

  return (
    <div style={{ flex: '1 1 280px', minWidth: 0, border: '1px solid var(--border)', borderRadius: '4px', padding: '0.6rem', background: 'var(--bg-elevated)' }}>
      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text)' }}>{title}</div>
      <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>{subtitle}</div>
      <svg viewBox={`0 0 ${W} ${H}`} className="sci-svg" style={{ touchAction: 'pan-y', background: 'var(--bg-subtle)', borderRadius: '3px' }} role="img" aria-label={ariaTitle || (typeof title === 'string' ? title : '2D PCA latent scatter')}>
        <line x1={pad} y1={H / 2} x2={W - pad} y2={H / 2} stroke="var(--border)" strokeDasharray="3 3" strokeWidth="0.8" />
        <line x1={W / 2} y1={pad} x2={W / 2} y2={H - pad} stroke="var(--border)" strokeDasharray="3 3" strokeWidth="0.8" />
        {points && points.map((p, idx) => (
          <circle
            key={idx}
            cx={sx(p.x)}
            cy={sy(p.y)}
            r="3.8"
            fill={CLASS_PALETTE[p.cls % CLASS_PALETTE.length]}
            fillOpacity="0.82"
            stroke="var(--bg-elevated)"
            strokeWidth="0.6"
          >
            <title>{classes[p.cls] || `Class ${p.cls}`}</title>
          </circle>
        ))}
        <text x={W - 8} y={H - 6} textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-subtle)">PC 1</text>
        <text x={10} y={14} fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-subtle)">PC 2</text>
      </svg>
    </div>
  );
}

/* ==========================================================================
   Q2 — Latent Object Encodings: AMI Bars + Live 2D PCA Latent Clusters
   ========================================================================== */

export function MocQ2AmiChart({ source = 'jax' }) {
  const isJax = source === 'jax';
  const [scope, setScope] = useState('all'); // 'all' | 'jax15' | 'moc8'
  const bundle = isJax ? getScopeBundle(scope) : null;
  const games = isJax ? bundle.games : PAPER_GAMES8;
  const summary = isJax ? bundle.summary : null;

  const [tab, setTab] = useState(isJax ? 'space' : 'both'); // 'space' | 'slat' | 'both' | 'pca'
  const [pcaGame, setPcaGame] = useState('kangaroo');
  const [hoverIdx, setHoverIdx] = useState(null);

  const activePcaId = isJax && games.some((g) => g.id === pcaGame) ? pcaGame : games[0]?.id;

  const isDense = games.length > 10;
  const W = isDense ? 920 : 860;
  const H = isDense ? 330 : 295;
  const M = { l: 58, r: 18, t: 24, b: isDense ? 78 : 52 };
  const pW = W - M.l - M.r;
  const pH = H - M.t - M.b;
  const sy = (v) => M.t + ((100 - Math.max(0, Math.min(100, v))) / 100) * pH;
  const hov = hoverIdx != null && hoverIdx < games.length ? games[hoverIdx] : null;

  const series = (() => {
    if (isJax) {
      if (tab === 'space') {
        return [
          { key: 'spAmi', label: `SPACE (${summary.space.ami.toFixed(1)}%)`, color: COLORS.orange },
          { key: 'woAmi', label: `SPACE+MOC w/o OC (${summary['space+m'].ami.toFixed(1)}%)`, color: COLORS.sky },
          { key: 'mocAmi', label: `SPACE+MOC Full (${summary['space+moc'].ami.toFixed(1)}%)`, color: COLORS.cobalt },
        ];
      }
      if (tab === 'slat') {
        return [
          { key: 'slatAmi', label: `SLAT (${summary.slat.ami.toFixed(1)}%)`, color: COLORS.amber },
          { key: 'slatMocAmi', label: `SLAT+MOC (${summary['slat+moc'].ami.toFixed(1)}%)`, color: COLORS.teal },
        ];
      }
      return [];
    }
    const all = [
      { key: 'spAmi', label: 'SPACE (avg 25.8%)', color: COLORS.orange, group: 'space' },
      { key: 'mocAmi', label: 'SPACE + MOC (avg 70.0%)', color: COLORS.cobalt, group: 'space' },
      { key: 'slatAmi', label: 'SLAT (avg 16.6%)', color: COLORS.amber, group: 'slat' },
      { key: 'slatMocAmi', label: 'SLAT + MOC (avg 37.1%)', color: COLORS.teal, group: 'slat' },
    ];
    return tab === 'both' ? all : all.filter((s) => s.group === tab);
  })();

  const pcaVis = isJax ? JAX_MOC_VISUALS[activePcaId] || JAX_MOC_VISUALS.mspacman : null;
  const pcaStat = isJax ? games.find((x) => x.id === activePcaId) || games[0] : null;

  const tabs = isJax
    ? [
        { id: 'space', label: 'SPACE OC Ablation (AMI)' },
        { id: 'pca', label: '2D PCA Latent Clusters' },
        { id: 'slat', label: 'Slot Attention AMI' },
      ]
    : [
        { id: 'both', label: 'SPACE & Slot Attention' },
        { id: 'space', label: 'SPACE Only' },
        { id: 'slat', label: 'Slot Attention Only' },
      ];

  return (
    <ChartCard
      takeaway="Adding contrastive object continuity pulls pose-varying views of the same object together, lifting mean clustering AMI by +6.7 pts over motion-only ablations."
      title={
        isJax
          ? 'Q2 · Pure-JAX Latent Encodings: K-Means AMI & 2D PCA Clusters on JAXAtari-15 & MOC‑8'
          : 'Original Q2 · Latent Object Encoding Quality: Adjusted Mutual Information (Fig. 5)'
      }
      subtitle={
        isJax ? (
          <>
            Across {bundle.meta.short} ({games.length} games), adding contrastive Object Continuity (<MathSym base="L" sup="OC" />) lifts K-Means AMI from {summary['space+m'].ami.toFixed(1)}% → {summary['space+moc'].ami.toFixed(1)}% (+{(summary['space+moc'].ami - summary['space+m'].ami).toFixed(1)} pts over motion-only; Kangaroo 31.3% → 89.4%, Tennis 56.7% → 80.3%, Ms. Pacman 12.0% → 29.8%, Seaquest 51.9% → 62.4%). Switch to 2D PCA to inspect real <MathSym base="z" sub="what" /> clusters.
          </>
        ) : (
          'Original Atari-OCTA K-Means clustering AMI (%): MOC lifts SPACE AMI from 25.8% → 70.0% and Slot Attention AMI from 16.6% → 37.1%.'
        )
      }
      tabs={tabs}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'pca' && pcaVis
          ? pcaVis.classes.map((cls, ci) => ({ label: cls, color: CLASS_PALETTE[ci % CLASS_PALETTE.length] }))
          : series.map((s) => ({ label: s.label, color: s.color }))
      }
      readout={
        tab === 'pca' && pcaStat ? (
          <>
            <strong>
              {pcaStat.name} Real <MathSym base="z" sub="what" /> Embeddings (Seed 0):
            </strong>{' '}
            Motion-only <code>SPACE+MOC (w/o OC)</code> achieves{' '}
            <code>{pcaStat.woAmi.toFixed(1)}%</code> AMI and <code>{pcaStat.fsa1[1].toFixed(1)}%</code> 1-shot accuracy; adding{' '}
            <strong style={{ color: COLORS.cobalt }}>
              Object Continuity (<MathSym base="L" sup="OC" />)
            </strong>{' '}
            yields{' '}
            <strong style={{ color: COLORS.cobalt }}>{pcaStat.mocAmi.toFixed(1)}%</strong> AMI (<code>{pcaStat.mocAmi - pcaStat.woAmi >= 0 ? '+' : ''}{(pcaStat.mocAmi - pcaStat.woAmi).toFixed(1)} pts</code>) and{' '}
            <strong style={{ color: COLORS.teal }}>{pcaStat.fsa1[2].toFixed(1)}%</strong> 1-shot accuracy.
          </>
        ) : hov ? (
          isJax ? (
            <>
              <strong>{hov.name} (AMI % · 3/2 seeds ±1σ):</strong> SPACE <code>{hov.spAmi.toFixed(1)} ± {(hov.spAmiS ?? 0).toFixed(1)}%</code> → SPACE+MOC w/o OC{' '}
              <code>{hov.woAmi.toFixed(1)} ± {(hov.woAmiS ?? 0).toFixed(1)}%</code> → <strong style={{ color: COLORS.cobalt }}>SPACE+MOC {hov.mocAmi.toFixed(1)} ± {(hov.mocAmiS ?? 0).toFixed(1)}%</strong>{' '}
              (<code>{hov.mocAmi - hov.woAmi >= 0 ? '+' : ''}{(hov.mocAmi - hov.woAmi).toFixed(1)} pts</code> from <MathSym base="L" sup="OC" />) | SLAT{' '}
              <code>{hov.slatAmi.toFixed(1)} ± {(hov.slatAmiS ?? 0).toFixed(1)}%</code> → <strong style={{ color: COLORS.teal }}>SLAT+MOC {hov.slatMocAmi.toFixed(1)} ± {(hov.slatMocAmiS ?? 0).toFixed(1)}%</strong>.
            </>
          ) : (
            <>
              <strong>{hov.name} (AMI % · ±1σ):</strong> SPACE <code>{hov.spAmi.toFixed(1)} ± {(hov.spAmiS ?? 0).toFixed(1)}%</code> →{' '}
              <strong style={{ color: COLORS.cobalt }}>SPACE+MOC {hov.mocAmi.toFixed(1)} ± {(hov.mocAmiS ?? 0).toFixed(1)}%</strong> | SLAT{' '}
              <code>{hov.slatAmi.toFixed(1)} ± {(hov.slatAmiS ?? 0).toFixed(1)}%</code> → <strong style={{ color: COLORS.teal }}>SLAT+MOC {hov.slatMocAmi.toFixed(1)} ± {(hov.slatMocAmiS ?? 0).toFixed(1)}%</strong>.
            </>
          )
        ) : isJax ? (
          <>
            <strong>Consistent OC Gains ({bundle.meta.short} · {games.length} games):</strong> Contrastive <MathSym base="L" sup="OC" /> lifts mean K-Means AMI from{' '}
            <code>{summary.space.ami.toFixed(1)}%</code> (SPACE) → <code>{summary['space+m'].ami.toFixed(1)}%</code> (w/o OC) →{' '}
            <strong>{summary['space+moc'].ami.toFixed(1)}%</strong> (Full), led by <strong>Kangaroo</strong> (<code>+58.1</code>),{' '}
            <strong>Tennis</strong> (<code>+23.6</code>), <strong>Ms. Pacman</strong> (<code>+17.8</code>), and <strong>Seaquest</strong> (<code>+10.5</code>).{' '}
            <strong>SLAT+MOC</strong> climbs from <code>{summary.slat.ami.toFixed(1)}% → {summary['slat+moc'].ami.toFixed(1)}%</code> AMI.
          </>
        ) : (
          <>
            <strong>Contrastive Continuity Untangles the Latent Space (Atari-OCTA):</strong> Adding MOC lifts SPACE AMI to <strong>93.0%</strong> on Pong, <strong>81.7%</strong> on Boxing, <strong>78.7%</strong> on Ms. Pacman, and <strong>77.2%</strong> on Space Invaders.
          </>
        )
      }
    >
      {isJax && (
        <ScopeBar
          scope={scope}
          onScopeChange={(s) => {
            setScope(s);
            setHoverIdx(null);
          }}
        />
      )}
      {tab === 'pca' && isJax && pcaVis && pcaStat ? (
        <div className="jax-rq1-wrap">
          <div className="jax-game-chip-row" style={{ margin: 0 }}>
            {games.map((g) => {
              const dRound = Math.round(g.mocAmi - g.woAmi);
              const dStr = dRound >= 0 ? `+${dRound}` : `${dRound}`;
              return (
                <button
                  key={g.id}
                  type="button"
                  className={`jax-game-chip ${activePcaId === g.id ? 'is-active' : ''}`}
                  onClick={() => setPcaGame(g.id)}
                >
                  {g.short} ({dStr} AMI)
                </button>
              );
            })}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <PcaScatterPanel
              title="SPACE + MOC (w/o OC · Motion Only)"
              subtitle={`AMI = ${pcaStat.woAmi.toFixed(1)}% · 1-shot = ${pcaStat.fsa1[1].toFixed(1)}% · Cluster-NN = ${pcaStat.cluster[1].toFixed(1)}%`}
              points={pcaVis.pca['space+m']}
              classes={pcaVis.classes}
            />
            <PcaScatterPanel
              title={
                <>
                  SPACE + MOC (Full · Motion + <MathSym base="L" sup="OC" />)
                </>
              }
              ariaTitle="SPACE + MOC (Full · Motion + Object Continuity)"
              subtitle={`AMI = ${pcaStat.mocAmi.toFixed(1)}% · 1-shot = ${pcaStat.fsa1[2].toFixed(1)}% · Cluster-NN = ${pcaStat.cluster[2].toFixed(1)}%`}
              points={pcaVis.pca['space+moc']}
              classes={pcaVis.classes}
            />
          </div>
        </div>
      ) : (
        <svg viewBox={`0 0 ${W} ${H}`} className="sci-svg" style={{ touchAction: 'pan-y' }} onMouseLeave={() => setHoverIdx(null)} role="img" aria-label={`Adjusted Mutual Information across ${games.length} Atari games`}>
          {[0, 25, 50, 75, 100].map((v) => (
            <g key={`ami-y-${v}`}>
              <line x1={M.l} y1={sy(v)} x2={W - M.r} y2={sy(v)} stroke="var(--border)" strokeDasharray="2 3" strokeWidth="0.9" />
              <text x={M.l - 7} y={sy(v) + 4} textAnchor="end" className="sci-axis-tick">{v}%</text>
            </g>
          ))}

          {games.map((g, gi) => {
            const gw = pW / games.length;
            const gx = M.l + gi * gw;
            const mid = gx + gw / 2;
            const isHov = hoverIdx === gi;
            const bw =
              series.length >= 4
                ? 16
                : series.length === 3
                  ? games.length >= 18
                    ? 10
                    : isDense
                      ? 13
                      : 20
                  : games.length >= 18
                    ? 13
                    : isDense
                      ? 17
                      : 28;
            const gap = isDense ? 2 : 3;
            const totalW = series.length * (bw + gap) - gap;
            const startX = mid - totalW / 2;
            return (
              <g key={g.id} onMouseEnter={() => setHoverIdx(gi)} style={{ cursor: 'pointer' }}>
                <rect x={gx} y={M.t} width={gw} height={pH} fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
                {series.map((s, si) => {
                  const val = Math.max(0, g[s.key] || 0);
                  const sd = g[`${s.key}S`] || 0;
                  const bx = startX + si * (bw + gap);
                  const cx = bx + bw / 2;
                  const yTop = sy(val);
                  const yHi = sy(val + sd);
                  const yLo = sy(val - sd);
                  const isPrimary = si === series.length - 1;
                  const showVal = (!isDense && series.length <= 3) || (isDense && isPrimary);
                  return (
                    <g key={s.key}>
                      <rect x={bx} y={yTop} width={bw} height={Math.max(2, H - M.b - yTop)} rx="2" fill={s.color} opacity={hoverIdx == null || isHov ? 0.9 : 0.42} />
                      {sd > 0.3 && yLo - yHi >= 1.5 && (
                        <g stroke="var(--text)" strokeWidth="1.15" opacity={hoverIdx == null || isHov ? 0.84 : 0.34}>
                          <line x1={cx} y1={yHi} x2={cx} y2={yLo} />
                          <line x1={cx - 2.3} y1={yHi} x2={cx + 2.3} y2={yHi} />
                          <line x1={cx - 2.3} y1={yLo} x2={cx + 2.3} y2={yLo} />
                        </g>
                      )}
                      {showVal && (
                        <text
                          x={cx}
                          y={Math.max(M.t - 4, (sd > 0.3 ? Math.min(yTop, yHi) : yTop) - 4)}
                          textAnchor="middle"
                          fontSize={isDense ? '8.0' : '8.8'}
                          fontFamily="var(--font-mono)"
                          fontWeight="700"
                          fill={s.color}
                        >
                          {val.toFixed(0)}
                        </text>
                      )}
                    </g>
                  );
                })}
                {isDense ? (
                  <text
                    x={mid + 2}
                    y={H - M.b + 13}
                    textAnchor="end"
                    transform={`rotate(-36 ${mid + 2} ${H - M.b + 13})`}
                    fontSize={games.length >= 18 ? '9.6' : '10.2'}
                    className="sci-axis-tick"
                    fontWeight={isHov ? '700' : '500'}
                  >
                    {g.short}
                  </text>
                ) : (
                  <text x={mid} y={H - M.b + 17} textAnchor="middle" className="sci-axis-tick" fontWeight={isHov ? '700' : '500'}>
                    {g.short}
                  </text>
                )}
              </g>
            );
          })}
          <text x={15} y={M.t + pH / 2} textAnchor="middle" transform={`rotate(-90 15 ${M.t + pH / 2})`} className="sci-axis-label">Adjusted Mutual Information (%)</text>
        </svg>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   Q3 — Downstream Tasks: Few-Shot Classification (1/4/16/64) & Object-Centric RL
   ========================================================================== */

export function MocQ3DownstreamChart({ source = 'jax' }) {
  const isJax = source === 'jax';
  const [scope, setScope] = useState('all'); // 'all' | 'jax15' | 'moc8'
  const bundle = isJax ? getScopeBundle(scope) : null;
  const games = isJax ? bundle.games : PAPER_GAMES8;
  const fsaAvg = isJax ? bundle.fsaAvg : PAPER_FSA_AVG;
  const rlSummary = isJax ? JAX_RL_SUMMARY : PAPER_RL_SUMMARY;

  const [tab, setTab] = useState('fewshot'); // 'fewshot' | 'pergame' | 'rl'
  const [shotKey, setShotKey] = useState('fsa1'); // 'fsa1' | 'fsa4' | 'fsa16' | 'fsa64' | 'cluster'
  const [rlMode, setRlMode] = useState('avg'); // 'avg' | 'best'
  const [hoverIdx, setHoverIdx] = useState(null);

  const isDense = games.length > 10;
  const W = isDense ? 920 : 860;
  const H = isDense ? 330 : 295;
  const M = { l: 58, r: 18, t: 24, b: isDense ? 78 : 52 };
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

  const fsaSe = useMemo(() => {
    if (!isJax) return PAPER_FSA_SE;
    const keys = ['fsa1', 'fsa4', 'fsa16', 'fsa64'];
    return {
      space: keys.map((k) => calcCrossGameSE(games.map((g) => g[k][0]))),
      spaceWoOc: keys.map((k) => calcCrossGameSE(games.map((g) => g[k][1]))),
      spaceMoc: keys.map((k) => calcCrossGameSE(games.map((g) => g[k][2]))),
      slat: [0, 1, 2, 3].map((i) => calcCrossGameSE(games.map((g) => g.slatFsa?.[i] ?? 0))),
      slatMoc: [0, 1, 2, 3].map((i) => calcCrossGameSE(games.map((g) => g.slatMocFsa?.[i] ?? 0))),
    };
  }, [isJax, games]);

  const hovGame = hoverIdx != null && hoverIdx < games.length ? games[hoverIdx] : null;

  const rlCounts = isJax
    ? {
        jax15: JAX_RL_ORDER.filter((gid) => JAX_RL_SUMMARY[gid]?.inJax15).length,
        moc8: JAX_RL_ORDER.filter((gid) => JAX_RL_SUMMARY[gid]?.inMoc8).length,
        all: JAX_RL_ORDER.length,
      }
    : null;

  const rlGames = !isJax
    ? ['boxing', 'pong']
    : scope === 'jax15'
      ? JAX_RL_ORDER.filter((gid) => JAX_RL_SUMMARY[gid]?.inJax15)
      : scope === 'moc8'
        ? JAX_RL_ORDER.filter((gid) => JAX_RL_SUMMARY[gid]?.inMoc8)
        : JAX_RL_ORDER;

  const rlWins = (() => {
    if (!isJax) return { sp: 2, wo: 2, n: 2 };
    let sp = 0;
    let wo = 0;
    for (const gid of rlGames) {
      const r = rlSummary[gid]?.avg;
      if (!r) continue;
      if (r.moc > r.space) sp += 1;
      if (r.moc > r.woOc) wo += 1;
    }
    return { sp, wo, n: rlGames.length };
  })();

  const fmtRlVal = (v) => {
    if (v == null) return '—';
    if (Math.abs(v) >= 100) return Math.round(v).toLocaleString('en-US');
    return v.toFixed(1);
  };
  const fmtRlStd = (v) => {
    if (v == null) return '';
    if (Math.abs(v) >= 100) return Math.round(v).toLocaleString('en-US');
    return v.toFixed(1);
  };

  return (
    <ChartCard
      takeaway="Cleaner object latents transfer directly to control across all 19 games: SPACE + MOC lifts 1-shot classification 3.6× (22.6% → 80.9%) and beats vanilla SPACE on 14/19 zero-shot RL games."
      title={
        isJax
          ? 'Q3 · Pure-JAX Downstream Reasoning: Few-Shot Probing & 19-Game Concept-Bottleneck RL'
          : 'Original Q3 · Downstream Reasoning: Few-Shot Classification (Fig. 6) & Object-Centric RL (Table 2)'
      }
      subtitle={
        isJax
          ? '1–64 shot RidgeClassifier accuracy and zero-shot Info* PPO concept-bottleneck RL across all 19 JAXAtari environments (15/15 JAXAtari-15 + 8/8 MOC-8; 3 seeds × 5 unmodified episodes each).'
          : 'Original ECML/PKDD 2023 Atari-OCTA few-shot probing (1–64 shots) and concept-bottleneck Dueling-DQN gameplay on Boxing & Pong (5 seeds).'
      }
      tabs={[
        { id: 'fewshot', label: 'Few-Shot Curves (1–64 Shots)' },
        { id: 'pergame', label: isJax ? `Per-Game OC Ablation (${games.length})` : 'Per-Game OC Ablation (8 Games)' },
        { id: 'rl', label: isJax ? `Downstream Object-Centric RL (${rlGames.length})` : 'Downstream Object-Centric RL' },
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
          isJax ? (
            <>
              <strong>Strong 1-Shot Jump &amp; Consistent OC Gain ({bundle.meta.short} · {games.length} games, ±1 SE):</strong>{' '}
              <strong>SPACE + MOC</strong> reaches <strong>{fsaAvg.spaceMoc[0].toFixed(1)} ± {fsaSe.spaceMoc[0].toFixed(1)}%</strong> 1-shot accuracy (vs.{' '}
              <code>{fsaAvg.space[0].toFixed(1)} ± {fsaSe.space[0].toFixed(1)}%</code> SPACE and <code>{fsaAvg.spaceWoOc[0].toFixed(1)} ± {fsaSe.spaceWoOc[0].toFixed(1)}%</code> w/o OC,{' '}
              <code>+{(fsaAvg.spaceMoc[0] - fsaAvg.spaceWoOc[0]).toFixed(1)} pts</code> from <MathSym base="L" sup="OC" />), climbing to{' '}
              <strong>{fsaAvg.spaceMoc[3].toFixed(1)} ± {fsaSe.spaceMoc[3].toFixed(1)}%</strong> at 64 shots. <strong>SLAT + MOC</strong> jumps from{' '}
              <code>{fsaAvg.slat[0].toFixed(1)} ± {fsaSe.slat[0].toFixed(1)}% → {fsaAvg.slatMoc[0].toFixed(1)} ± {fsaSe.slatMoc[0].toFixed(1)}%</code> (1-shot).
            </>
          ) : (
            <>
              <strong>3.5× 1-Shot Jump (Atari-OCTA · 8 games, cross-game ±1 SE):</strong> SPACE + MOC reaches <strong>64.5 ± 6.4%</strong> 1-shot accuracy vs.{' '}
              <code>18.6 ± 9.2%</code> SPACE and <code>47.9 ± 6.4%</code> w/o OC, climbing to <strong>85.7 ± 4.9%</strong> at 64 shots.
            </>
          )
        ) : tab === 'pergame' ? (
          hovGame ? (
            <>
              <strong>{hovGame.name} ({shotLabels[shotKey]} · {isJax ? '3' : '5'} seeds ±1σ):</strong> SPACE{' '}
              <code>{hovGame[shotKey][0].toFixed(1)} ± {(hovGame[`${shotKey}S`]?.[0] ?? 0).toFixed(1)}%</code> → Motion-only w/o OC{' '}
              <code>{hovGame[shotKey][1].toFixed(1)} ± {(hovGame[`${shotKey}S`]?.[1] ?? 0).toFixed(1)}%</code> →{' '}
              <strong style={{ color: COLORS.cobalt }}>Full SPACE + MOC {hovGame[shotKey][2].toFixed(1)} ± {(hovGame[`${shotKey}S`]?.[2] ?? 0).toFixed(1)}%</strong>.
            </>
          ) : isJax ? (
            <>
              <strong>Isolating Object Continuity ({bundle.meta.short} · {games.length} games):</strong> Motion alone recovers detections, while <MathSym base="L" sup="OC" /> systematically sharpens low-shot class separation — e.g., at 1-shot: <strong>Kangaroo</strong> <code>67.2% → 96.4%</code> (<code>+29.2</code>), <strong>Asteroids</strong> <code>62.5% → 77.0%</code> (<code>+14.5</code>), <strong>Seaquest</strong> <code>58.3% → 70.4%</code> (<code>+12.1</code>), <strong>Gravitar</strong> <code>52.3% → 60.6%</code> (<code>+8.3</code>), and <strong>Montezuma’s Revenge</strong> <code>92.2% → 100.0%</code>.
            </>
          ) : (
            <>
              <strong>Isolating Object Continuity (App. Tables 8–12):</strong> At 1-shot on Atari-OCTA, <MathSym base="L" sup="OC" /> lifts Ms. Pacman <code>32.9% → 65.9%</code>, Space Invaders <code>29.4% → 63.2%</code>, and Riverraid <code>34.0% → 61.4%</code>.
            </>
          )
        ) : isJax ? (
          <>
            <strong>{rlWins.n}-Game Zero-Shot Concept-Bottleneck RL ({bundle.meta.short} · 3 seeds × 5 unmodified episodes):</strong> Swapping oracle coordinates (<code>Info*</code>) zero-shot for raw-pixel <strong>SPACE + MOC</strong> outperforms vanilla SPACE on{' '}
            <strong>{rlWins.sp}/{rlWins.n}</strong> games and beats motion-only <code>w/o OC</code> on <strong>{rlWins.wo}/{rlWins.n}</strong> — matching or exceeding the oracle on <strong>Enduro</strong> (<code>+47.3</code> vs. <code>+42.3</code>), <strong>Boxing</strong> (<code>+95.0</code> vs. <code>+96.3</code>), <strong>Phoenix*</strong> (<code>+1,101</code> vs. <code>+1,085</code>), <strong>Riverraid</strong> (<code>+1,807</code> vs. <code>+1,619</code>), and <strong>Skiing</strong> (<code>−6,667</code> exact match vs. SPACE <code>−7,538</code>), while unlocking <code>+575</code> on <strong>Seaquest</strong> (<code>2.7×</code> SPACE), <code>+333</code> avg / <code>+1,000</code> best on <strong>Kangaroo</strong> (vs. <code>0.0</code> SPACE), and <code>+13.0</code> avg / <code>+20.0</code> best on <strong>Pong</strong> (vs. <code>−21.0</code> SPACE). Where 2D coordinates alone saturate (e.g., Montezuma sparse rooms, Tennis 3D ball height, Space Invaders bunkers), all 19/19 games remain reported transparently.
          </>
        ) : (
          <>
            <strong>Original Concept-Bottleneck RL (Table 2, 5 seeds):</strong> SPACE+MOC lifts Boxing from <code>−3.5</code> (SPACE) to <strong>+8.4 ± 9.9</strong> average (best <strong>+21.9</strong>), and lifts Pong from <code>−21.0</code> to <strong>−11.0</strong> avg / <strong>+4.8</strong> best seed.
          </>
        )
      }
    >
      {isJax && (
        <ScopeBar
          scope={scope}
          onScopeChange={(s) => {
            setScope(s);
            setHoverIdx(null);
          }}
          rlCounts={tab === 'rl' ? rlCounts : null}
        />
      )}
      {tab === 'fewshot' && (
        <svg viewBox="0 0 860 295" className="sci-svg" style={{ touchAction: 'pan-y' }} role="img" aria-label={`Average few-shot classification accuracy across ${games.length} Atari games`}>
          {[0, 20, 40, 60, 80, 100].map((v) => {
            const yv = 24 + ((100 - v) / 100) * (295 - 24 - 52);
            return (
              <g key={`fsy-${v}`}>
                <line x1={68} y1={yv} x2={860 - 22} y2={yv} stroke="var(--border)" strokeDasharray="2 3" strokeWidth="0.9" />
                <text x={61} y={yv + 4} textAnchor="end" className="sci-axis-tick">{v}%</text>
              </g>
            );
          })}

          {FSA_SHOTS.map((shot, si) => {
            const fpW = 860 - 68 - 22;
            const fpH = 295 - 24 - 52;
            const fsy = (v) => 24 + ((100 - Math.max(0, Math.min(100, v))) / 100) * fpH;
            const gw = fpW / 4;
            const gx = 68 + si * gw;
            const mid = gx + gw / 2;
            const bw = 26;
            const bars = [
              { v: fsaAvg.space[si], se: fsaSe.space[si], c: COLORS.orange },
              { v: fsaAvg.spaceWoOc[si], se: fsaSe.spaceWoOc[si], c: COLORS.sky },
              { v: fsaAvg.spaceMoc[si], se: fsaSe.spaceMoc[si], c: COLORS.cobalt },
              { v: fsaAvg.slat[si], se: fsaSe.slat[si], c: COLORS.amber },
              { v: fsaAvg.slatMoc[si], se: fsaSe.slatMoc[si], c: COLORS.teal },
            ];
            const totalW = bars.length * (bw + 4) - 4;
            const startX = mid - totalW / 2;
            return (
              <g key={shot}>
                {bars.map((b, bi) => {
                  const bx = startX + bi * (bw + 4);
                  const cx = bx + bw / 2;
                  const yTop = fsy(b.v);
                  const yHi = fsy(b.v + b.se);
                  const yLo = fsy(b.v - b.se);
                  return (
                    <g key={bi}>
                      <rect x={bx} y={yTop} width={bw} height={Math.max(2, 295 - 52 - yTop)} rx="2" fill={b.c} opacity="0.88" />
                      {b.se > 0.3 && yLo - yHi >= 1.5 && (
                        <g stroke="var(--text)" strokeWidth="1.25" opacity="0.82">
                          <line x1={cx} y1={yHi} x2={cx} y2={yLo} />
                          <line x1={cx - 3.5} y1={yHi} x2={cx + 3.5} y2={yHi} />
                          <line x1={cx - 3.5} y1={yLo} x2={cx + 3.5} y2={yLo} />
                        </g>
                      )}
                      <text x={cx} y={Math.max(14, Math.min(yTop, yHi) - 4)} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill={b.c}>
                        {b.v.toFixed(1)}
                      </text>
                    </g>
                  );
                })}
                <text x={mid} y={295 - 52 + 18} textAnchor="middle" className="sci-axis-tick" fontWeight="700">
                  {shot} {shot === 1 ? 'sample / class' : 'samples / class'}
                </text>
              </g>
            );
          })}
          <text x={15} y={24 + (295 - 76) / 2} textAnchor="middle" transform={`rotate(-90 15 ${24 + (295 - 76) / 2})`} className="sci-axis-label">
            {games.length}-Game Mean Accuracy (% ± 1 SE)
          </text>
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
            {games.map((g, gi) => {
              const gw = pW / games.length;
              const gx = M.l + gi * gw;
              const mid = gx + gw / 2;
              const isHov = hoverIdx === gi;
              const vals = g[shotKey];
              const stds = g[`${shotKey}S`] || [0, 0, 0];
              const bw = games.length >= 18 ? 10 : isDense ? 13 : 20;
              const gap = isDense ? 2 : 3;
              const totalW = 3 * (bw + gap) - gap;
              const startX = mid - totalW / 2;
              const cols = [COLORS.orange, COLORS.sky, COLORS.cobalt];
              return (
                <g key={g.id} onMouseEnter={() => setHoverIdx(gi)} style={{ cursor: 'pointer' }}>
                  <rect x={gx} y={M.t} width={gw} height={pH} fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
                  {vals.map((v, bi) => {
                    const sd = stds[bi] || 0;
                    const bx = startX + bi * (bw + gap);
                    const cx = bx + bw / 2;
                    const yTop = sy(v);
                    const yHi = sy(v + sd);
                    const yLo = sy(v - sd);
                    const showVal = !isDense || bi === 2;
                    return (
                      <g key={bi}>
                        <rect x={bx} y={yTop} width={bw} height={Math.max(2, H - M.b - yTop)} rx="2" fill={cols[bi]} opacity={hoverIdx == null || isHov ? 0.9 : 0.42} />
                        {sd > 0.3 && yLo - yHi >= 1.5 && (
                          <g stroke="var(--text)" strokeWidth="1.15" opacity={hoverIdx == null || isHov ? 0.84 : 0.34}>
                            <line x1={cx} y1={yHi} x2={cx} y2={yLo} />
                            <line x1={cx - 2.3} y1={yHi} x2={cx + 2.3} y2={yHi} />
                            <line x1={cx - 2.3} y1={yLo} x2={cx + 2.3} y2={yLo} />
                          </g>
                        )}
                        {showVal && (
                          <text
                            x={cx}
                            y={Math.max(M.t - 4, (sd > 0.3 ? Math.min(yTop, yHi) : yTop) - 4)}
                            textAnchor="middle"
                            fontSize={isDense ? '8.0' : '8.8'}
                            fontFamily="var(--font-mono)"
                            fontWeight="700"
                            fill={cols[bi]}
                          >
                            {v.toFixed(0)}
                          </text>
                        )}
                      </g>
                    );
                  })}
                  {isDense ? (
                    <text
                      x={mid + 2}
                      y={H - M.b + 13}
                      textAnchor="end"
                      transform={`rotate(-36 ${mid + 2} ${H - M.b + 13})`}
                      fontSize={games.length >= 18 ? '9.6' : '10.2'}
                      className="sci-axis-tick"
                      fontWeight={isHov ? '700' : '500'}
                    >
                      {g.short}
                    </text>
                  ) : (
                    <text x={mid} y={H - M.b + 17} textAnchor="middle" className="sci-axis-tick" fontWeight={isHov ? '700' : '500'}>
                      {g.short}
                    </text>
                  )}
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
              {isJax
                ? `Concept-Bottleneck MLP PPO · Unshaped JAXAtari GT coordinates (Info*), evaluated zero-shot on pixel detectors across ${rlGames.length} games (3 seeds × 5 episodes; bold = best pixel detector per row)`
                : 'Concept-Bottleneck Dueling-DQN · Trained on RAM (Info*), evaluated zero-shot on unsupervised object detectors (5 seeds)'}
            </span>
            <div className="jax-scale-toggle">
              <button type="button" className={`jax-scale-btn ${rlMode === 'avg' ? 'is-active' : ''}`} onClick={() => setRlMode('avg')}>
                {isJax ? '3-Seed Average' : '5-Seed Average'}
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
                  <th>Game ({rlMode === 'avg' ? (isJax ? '3-Seed Avg' : '5-Seed Avg') : 'Best Seed'})</th>
                  <th className="num">Random</th>
                  <th className="num" style={{ color: COLORS.orange }}>SPACE</th>
                  <th className="num" style={{ color: COLORS.sky }}>SPACE+MOC (w/o OC)</th>
                  <th className="num" style={{ color: COLORS.cobalt }}>SPACE+MOC (Full)</th>
                  <th className="num is-human-col">Human</th>
                  <th className="num" style={{ color: COLORS.emerald }}>Info* (Oracle)</th>
                </tr>
              </thead>
              <tbody>
                {rlGames.map((gid) => {
                  const g = rlSummary[gid];
                  const row = g[rlMode];
                  const bestDet = Math.max(row.space, row.woOc, row.moc);
                  return (
                    <tr key={gid}>
                      <td><strong>{g.name}</strong></td>
                      <td className="num muted">{fmtRlVal(row.random)}<span className="sci-pm">±{fmtRlStd(row.randomS)}</span></td>
                      <td className={`num ${row.space >= bestDet - 1e-6 ? 'is-best' : ''}`} style={{ color: COLORS.orange }}>
                        {fmtRlVal(row.space)}<span className="sci-pm">±{fmtRlStd(row.spaceS)}</span>
                      </td>
                      <td className={`num ${row.woOc >= bestDet - 1e-6 ? 'is-best' : ''}`} style={{ color: COLORS.sky }}>
                        {fmtRlVal(row.woOc)}<span className="sci-pm">±{fmtRlStd(row.woOcS)}</span>
                      </td>
                      <td className={`num ${row.moc >= bestDet - 1e-6 ? 'is-best' : ''}`} style={{ color: COLORS.cobalt }}>
                        {fmtRlVal(row.moc)}<span className="sci-pm">±{fmtRlStd(row.mocS)}</span>
                      </td>
                      <td className="num is-human-col">{fmtRlVal(g.human)}</td>
                      <td className="num" style={{ color: COLORS.emerald }}>
                        {fmtRlVal(row.info)}<span className="sci-pm">±{fmtRlStd(row.infoS)}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <details className="nudge-appendix-details" style={{ marginTop: '0.25rem' }}>
            <summary className="nudge-appendix-summary" style={{ fontSize: '0.74rem', padding: '0.42rem 0.65rem' }}>
              {isJax
                ? `Inspect per-seed JAXAtari zero-shot returns across all ${rlGames.length} games (Seeds 0–2, 5 episodes each)`
                : 'Inspect per-seed Boxing & Pong scores (Seeds 0–4, Appendix Table G.3)'}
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
                    <th className="num" style={{ color: COLORS.emerald }}>Info* (Oracle)</th>
                  </tr>
                </thead>
                <tbody>
                  {rlGames.flatMap((gid) =>
                    rlSummary[gid].seeds.map((s) => (
                      <tr key={`${gid}-${s.seed}`}>
                        <td><strong>{rlSummary[gid].name}</strong> · Seed {s.seed}</td>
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

/* ==========================================================================
   APPENDIX — Collapsed Original ECML/PKDD 2023 Atari-OCTA Paper Results
   ========================================================================== */

export function MocOriginalAppendix() {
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
    <section id="original-results" className="nudge-appendix" aria-label="Original ECML/PKDD 2023 Paper Results Appendix">
      <button
        type="button"
        className="nudge-appendix-toggle"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <div>
          <div className="nudge-appendix-kicker">Appendix · ECML/PKDD 2023 Original Paper Results</div>
          <div className="nudge-appendix-title">
            Original Atari-OCTA Benchmarks: SPACE &amp; Slot Attention (Figs. 2, 4–6 &amp; Tables 1–2)
          </div>
          <div className="nudge-appendix-sub">
            Collapsed by default — click to inspect the exact original PyTorch / Atari-OCTA tables and figures reported in Delfosse*, Stammer* et al. (ECML/PKDD 2023), including Carnival and 5-seed Dueling-DQN RL scores.
          </div>
        </div>
        <span className="nudge-appendix-pill">{open ? 'Hide Original Results ▴' : 'Show Original Results ▾'}</span>
      </button>

      {open && (
        <div className="nudge-appendix-body">
          <p className="nudge-appendix-intro">
            All figures and tables below preserve the exact numbers published in the camera-ready ECML/PKDD 2023 manuscript (<em>arXiv:2211.09771</em>) across the 8 original <strong>Atari-OCTA</strong> games (Air Raid, Boxing, Carnival, Ms. Pacman, Pong, Riverraid, Space Invaders, Tennis).
          </p>

          <div className="nudge-appendix-subhead">Original Figure 1 · Type I vs. Type II Failure Modes on Atari-OCTA</div>
          <MocFig1TypeErrors source="paper" />

          <div className="nudge-appendix-subhead">Original Q1 · Object Discovery F1, Slot Attention ARI &amp; Convergence Speed (Fig. 4 &amp; Table 1)</div>
          <MocQ1DiscoveryChart source="paper" />

          <div className="nudge-appendix-subhead">Original Q2 · Latent Object Encoding AMI (Fig. 5)</div>
          <MocQ2AmiChart source="paper" />

          <div className="nudge-appendix-subhead">Original Q3 · Few-Shot Linear Probing &amp; Dueling-DQN Concept-Bottleneck RL (Fig. 6 &amp; Table 2)</div>
          <MocQ3DownstreamChart source="paper" />
        </div>
      )}
    </section>
  );
}
