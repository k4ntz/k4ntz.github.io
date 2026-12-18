'use client';

import React, { useMemo, useState } from 'react';

/* ==========================================================================
   Adaptive Rational Activations to Boost Deep Reinforcement Learning
   Delfosse, Schramowski, Mundt, Molina & Kersting (ICLR 2024 Spotlight)
   arXiv:2102.09407 · Every metric extracted verbatim from LaTeX tables
   and vector PDF figures of the published camera-ready manuscript.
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
  brown: '#78716c',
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
            {legend.map((item) => (
              <span key={item.label} className="sci-legend-chip is-active" style={{ cursor: 'default' }}>
                <span
                  className="sci-legend-swatch"
                  style={{
                    backgroundColor: item.dashed ? 'transparent' : item.color,
                    borderTop: item.dashed ? `2px dashed ${item.color}` : 'none',
                    height: item.dashed ? '2px' : '9px',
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
   Exact Paper Data (ICLR 2024 Camera-Ready Tables & Vector PDFs)
   -------------------------------------------------------------------------- */

// Table 1 (HNS % ± std, 5 seeds) + Appendix Tables 5 & 6 (Raw mean ± std & Max)
const ATARI15_DATA = [
  { game: 'Asterix', type: 'Dynamic', human: 7536, random: 67.9, lrelu: 1.85, lreluStd: 1.2, silu: 0.52, siluStd: 0.6, dsilu: 2.14, dsiluStd: 1.4, ddqn: 48.9, ddqnStd: 17.7, pelu: 25.8, peluStd: 3.7, rat: 242, ratStd: 23.5, jrat: 168, jratStd: 32.6, rawLrelu: 206, rawLreluStd: 90, rawDdqn: 3723, rawDdqnStd: 1324, rawPelu: 1998, rawPeluStd: 275, rawRat: 18109, rawRatStd: 1755, rawJrat: 12621, rawJratStd: 2436, maxLrelu: 9250, maxDdqn: 20150, maxRat: 84950, maxJrat: 49700 },
  { game: 'Battlezone', type: 'Dynamic', human: 33030, random: 788, lrelu: 11.4, lreluStd: 7.0, silu: 21.2, siluStd: 15.0, dsilu: 11.3, dsiluStd: 6.7, ddqn: 68.2, ddqnStd: 34.8, pelu: 46.6, peluStd: 19.5, rat: 70.1, ratStd: 2.1, jrat: 77.4, jratStd: 8.7, rawLrelu: 4464, rawLreluStd: 2291, rawDdqn: 22775, rawDdqnStd: 11265, rawPelu: 15807, rawPeluStd: 6320, rawRat: 23403, rawRatStd: 701, rawJrat: 25749, rawJratStd: 2837, maxLrelu: 88000, maxDdqn: 97000, maxRat: 78000, maxJrat: 94000 },
  { game: 'Breakout', type: 'Stationary', human: 27.9, random: 0.14, lrelu: 558, lreluStd: 166, silu: 93.9, siluStd: 57.6, dsilu: 11.7, dsiluStd: 14.0, ddqn: 286, ddqnStd: 122, pelu: 788, peluStd: 79.2, rat: 1134, ratStd: 130, jrat: 1210, jratStd: 36.0, rawLrelu: 155, rawLreluStd: 46, rawDdqn: 79.4, rawDdqnStd: 33.8, rawPelu: 219, rawPeluStd: 22, rawRat: 315, rawRatStd: 36, rawJrat: 336, rawJratStd: 10, maxLrelu: 427, maxDdqn: 411, maxRat: 864, maxJrat: 864 },
  { game: 'Enduro', type: 'Dynamic', human: 740.2, random: 0, lrelu: 16.3, lreluStd: 21.3, silu: 37.0, siluStd: 17.7, dsilu: 0.37, dsiluStd: 0.5, ddqn: 47.7, ddqnStd: 18.1, pelu: 24.5, peluStd: 42.6, rat: 141, ratStd: 15.0, jrat: 129, jratStd: 14.7, rawLrelu: 121, rawLreluStd: 158, rawDdqn: 353, rawDdqnStd: 134, rawPelu: 181, rawPeluStd: 315, rawRat: 1043, rawRatStd: 111, rawJrat: 957, rawJratStd: 109, maxLrelu: 1243, maxDdqn: 1067, maxRat: 1946, maxJrat: 1927 },
  { game: 'Jamesbond', type: 'Progressive', human: 368.5, random: 6.39, lrelu: 8.62, lreluStd: 6.4, silu: 6.08, siluStd: 3.7, dsilu: 5.28, dsiluStd: 4.4, ddqn: 10.7, ddqnStd: 11.1, pelu: 74.2, peluStd: 51.5, rat: 308, ratStd: 48.5, jrat: 312, jratStd: 59.5, rawLrelu: 37.6, rawLreluStd: 23.6, rawDdqn: 45.2, rawDdqnStd: 40.7, rawPelu: 275, rawPeluStd: 187, rawRat: 1122, rawRatStd: 176, rawJrat: 1137, rawJratStd: 216, maxLrelu: 5600, maxDdqn: 7500, maxRat: 9250, maxJrat: 13300 },
  { game: 'Kangaroo', type: 'Stationary', human: 2739, random: 14.2, lrelu: 11.8, lreluStd: 12.5, silu: 128, siluStd: 95.6, dsilu: 13.9, dsiluStd: 18.5, ddqn: 17.2, ddqnStd: 14.5, pelu: 57.7, peluStd: 14.6, rat: 107, ratStd: 43.1, jrat: 193, jratStd: 86.8, rawLrelu: 335, rawLreluStd: 342, rawDdqn: 484, rawDdqnStd: 395, rawPelu: 1586, rawPeluStd: 398, rawRat: 2940, rawRatStd: 1175, rawJrat: 5266, rawJratStd: 2365, maxLrelu: 14800, maxDdqn: 13000, maxRat: 16200, maxJrat: 16800 },
  { game: 'Pong', type: 'Stationary', human: 15.5, random: -20.2, lrelu: 101, lreluStd: 5.5, silu: 96.1, siluStd: 12.0, dsilu: 104, dsiluStd: 3.3, ddqn: 91.3, ddqnStd: 30.8, pelu: 106.4, peluStd: 2.2, rat: 107.0, ratStd: 2.4, jrat: 107.3, jratStd: 2.7, rawLrelu: 15.9, rawLreluStd: 2.0, rawDdqn: 12.4, rawDdqnStd: 11.0, rawPelu: 17.8, rawPeluStd: 0.8, rawRat: 18.0, rawRatStd: 0.9, rawJrat: 18.1, rawJratStd: 1.0, maxLrelu: 21, maxDdqn: 21, maxRat: 21, maxJrat: 21 },
  { game: 'Q*bert', type: 'Dynamic', human: 12085, random: 40.6, lrelu: 55.4, lreluStd: 17.1, silu: 14.2, siluStd: 17.0, dsilu: 2.74, dsiluStd: 0.2, ddqn: 74.0, ddqnStd: 21.7, pelu: 101, peluStd: 6.6, rat: 120, ratStd: 2.8, jrat: 117, jratStd: 4.9, rawLrelu: 6715, rawLreluStd: 2058, rawDdqn: 8954, rawDdqnStd: 2616, rawPelu: 12143, rawPeluStd: 795, rawRat: 14436, rawRatStd: 336, rawJrat: 14080, rawJratStd: 593, maxLrelu: 19425, maxDdqn: 19200, maxRat: 24325, maxJrat: 25075 },
  { game: 'Seaquest', type: 'Progressive', human: 40425.8, random: 20.1, lrelu: 0.57, lreluStd: 0.4, silu: 3.67, siluStd: 4.1, dsilu: 0.18, dsiluStd: 0.2, ddqn: 2.17, ddqnStd: 0.9, pelu: 9.21, peluStd: 2.5, rat: 16.3, ratStd: 0.5, jrat: 18.4, jratStd: 3.3, rawLrelu: 250, rawLreluStd: 162, rawDdqn: 898, rawDdqnStd: 353, rawPelu: 3740, rawPeluStd: 991, rawRat: 6603, rawRatStd: 200, rawJrat: 7461, rawJratStd: 1321, maxLrelu: 7440, maxDdqn: 15830, maxRat: 9100, maxJrat: 26990 },
  { game: 'Skiing', type: 'Stationary', human: -3686.6, random: -16104, lrelu: -90.7, lreluStd: 37.9, silu: -111, siluStd: 0.7, dsilu: -85.5, dsiluStd: 43.4, ddqn: -86.9, ddqnStd: 46.6, pelu: -111, peluStd: 0.7, rat: -59.5, ratStd: 60.7, jrat: -60.2, jratStd: 56.1, rawLrelu: -27365, rawLreluStd: 4794, rawDdqn: -26892, rawDdqnStd: 5881, rawPelu: -29912, rawPeluStd: 10, rawRat: -23487, rawRatStd: 7624, rawJrat: -23582, rawJratStd: 7058, maxLrelu: -5987, maxDdqn: -5359, maxRat: -5368, maxJrat: -5612 },
  { game: 'Space Inv.', type: 'Stationary', human: 1464.9, random: 51.6, lrelu: 33.9, lreluStd: 4.3, silu: 33.1, siluStd: 11.9, dsilu: 32.4, dsiluStd: 12.4, ddqn: 31.0, ddqnStd: 1.0, pelu: 50.1, peluStd: 3.3, rat: 42.3, ratStd: 3.1, jrat: 95.1, jratStd: 17.7, rawLrelu: 531, rawLreluStd: 62, rawDdqn: 490, rawDdqnStd: 15, rawPelu: 759, rawPeluStd: 48, rawRat: 650, rawRatStd: 45, rawJrat: 1395, rawJratStd: 251, maxLrelu: 2435, maxDdqn: 2290, maxRat: 2490, maxJrat: 3790 },
  { game: 'Tennis', type: 'Stationary', human: -6.7, random: -23.9, lrelu: 8.94, lreluStd: 17.3, silu: 26.3, siluStd: 53.3, dsilu: 78.5, dsiluStd: 64.3, ddqn: 32.1, ddqnStd: 51.6, pelu: 106, peluStd: 53.3, rat: 257.8, ratStd: 2.8, jrat: 258.3, jratStd: 5.2, rawLrelu: -22.4, rawLreluStd: 3.0, rawDdqn: -18.4, rawDdqnStd: 8.9, rawPelu: -5.6, rawPeluStd: 9.2, rawRat: 20.5, rawRatStd: 0.5, rawJrat: 20.6, rawJratStd: 0.9, maxLrelu: 8, maxDdqn: 4, maxRat: 24, maxJrat: 36 },
  { game: 'Time Pilot', type: 'Progressive', human: 5650, random: 688, lrelu: 14.9, lreluStd: 14.3, silu: 19.3, siluStd: 31.0, dsilu: 18.3, dsiluStd: 38.1, ddqn: 6.61, ddqnStd: 7.5, pelu: 124, peluStd: 26.1, rat: 341, ratStd: 105, jrat: 253, jratStd: 11.0, rawLrelu: 1428, rawLreluStd: 739, rawDdqn: 1016, rawDdqnStd: 401, rawPelu: 6818, rawPeluStd: 1323, rawRat: 17632, rawRatStd: 5242, rawJrat: 13261, rawJratStd: 576, maxLrelu: 11900, maxDdqn: 12200, maxRat: 72000, maxJrat: 28000 },
  { game: 'Tutankham', type: 'Stationary', human: 138.3, random: 3.51, lrelu: 0.03, lreluStd: 2.8, silu: 58.2, siluStd: 48.6, dsilu: 2.89, dsiluStd: 4.0, ddqn: 24.4, ddqnStd: 0.4, pelu: 91.6, peluStd: 29.3, rat: 130, ratStd: 10.7, jrat: 134, jratStd: 29.3, rawLrelu: 3.55, rawLreluStd: 4.3, rawDdqn: 36.4, rawDdqnStd: 0.0, rawPelu: 127, rawPeluStd: 40, rawRat: 179, rawRatStd: 15, rawJrat: 184, rawJratStd: 40, maxLrelu: 249, maxDdqn: 274, maxRat: 334, maxJrat: 309 },
  { game: 'Video Pinb.', type: 'Stationary', human: 15641.1, random: 6795, lrelu: 440, lreluStd: 123, silu: 55.8, siluStd: 61.9, dsilu: -4.03, dsiluStd: 32.5, ddqn: 626, ddqnStd: 241, pelu: 299, peluStd: 168, rat: 1616, ratStd: 1026, jrat: 906, jratStd: 539, rawLrelu: 45683, rawLreluStd: 11383, rawDdqn: 62151, rawDdqnStd: 21791, rawPelu: 42051, rawPeluStd: 15356, rawRat: 149712, rawRatStd: 91219, rawJrat: 86942, rawJratStd: 48143, maxLrelu: 998535, maxDdqn: 991669, maxRat: 997952, maxJrat: 998324 },
];

// Fig. 2 Plasticity Ablation (9 games × 6 methods, exact ±1σ from Fig. 2 vector PDF & Table 1)
const FIG2_PLASTICITY = [
  { game: 'Kangaroo', group: 'Stationary', rigid: 11.8, rigidS: 12.5, crelu: 20.7, creluS: null, pelu: 57.7, peluS: 14.6, rat: 107.4, ratS: 43.1, tempered: 360.9, temperedS: 21.5, jrat: 192.7, jratS: 86.8 },
  { game: 'Space Inv.', group: 'Stationary', rigid: 33.9, rigidS: 4.3, crelu: 16.2, creluS: 1.4, pelu: 50.1, peluS: 3.3, rat: 42.3, ratS: 3.1, tempered: 77.8, temperedS: 26.3, jrat: 95.1, jratS: 17.7 },
  { game: 'Tennis', group: 'Stationary', rigid: 8.9, rigidS: 17.3, crelu: 130.2, creluS: 2.9, pelu: 106.0, peluS: 53.3, rat: 257.8, ratS: 2.8, tempered: 267.6, temperedS: 4.6, jrat: 258.3, jratS: 5.2 },
  { game: 'Asterix', group: 'Dynamic', rigid: 1.9, rigidS: 1.2, crelu: 3.0, creluS: 1.9, pelu: 25.8, peluS: 3.7, rat: 241.6, ratS: 23.5, tempered: 141.5, temperedS: 73.1, jrat: 168.0, jratS: 32.6 },
  { game: 'Enduro', group: 'Dynamic', rigid: 16.3, rigidS: 21.3, crelu: 18.2, creluS: 18.2, pelu: 24.5, peluS: 42.6, rat: 140.9, ratS: 15.0, tempered: 115.6, temperedS: 38.8, jrat: 129.0, jratS: 14.7 },
  { game: 'Q*bert', group: 'Dynamic', rigid: 55.4, rigidS: 17.1, crelu: 6.3, creluS: null, pelu: 101.0, peluS: 6.6, rat: 119.5, ratS: 2.8, tempered: 84.2, temperedS: 42.1, jrat: 117.0, jratS: 4.9 },
  { game: 'Jamesbond', group: 'Progressive', rigid: 8.6, rigidS: 6.4, crelu: 12.3, creluS: 7.9, pelu: 74.2, peluS: 51.5, rat: 308.1, ratS: 48.5, tempered: 75.0, temperedS: 58.4, jrat: 312.0, jratS: 59.5 },
  { game: 'Seaquest', group: 'Progressive', rigid: 0.6, rigidS: 0.4, crelu: 0.2, creluS: null, pelu: 9.2, peluS: 2.5, rat: 16.3, ratS: 0.5, tempered: 10.2, temperedS: 1.5, jrat: 18.4, jratS: 3.3 },
  { game: 'Time Pilot', group: 'Progressive', rigid: 14.9, rigidS: 14.3, crelu: 42.4, creluS: 13.1, pelu: 124.0, peluS: 26.1, rat: 341.5, ratS: 105.0, tempered: 129.2, temperedS: 23.3, jrat: 253.0, jratS: 11.0 },
];

// Fig. 3 RLiable Superhuman Probability (75 runs = 15 games × 5 seeds, exact from vector PDF)
const SUPERHUMAN_PROB = [
  { id: 'jrat', label: 'Joint-Rational', prob: 76.0, lo: 73.3, hi: 78.7, color: COLORS.orange, group: 'Plastic' },
  { id: 'rat', label: 'Rational', prob: 69.3, lo: 66.7, hi: 72.0, color: COLORS.cobalt, group: 'Plastic' },
  { id: 'pelu', label: 'PELU', prob: 40.0, lo: 33.3, hi: 46.7, color: COLORS.violet, group: 'Plastic' },
  { id: 'ddqn', label: 'DDQN (LReLU)', prob: 21.3, lo: 16.0, hi: 26.7, color: COLORS.rose, group: 'Rigid' },
  { id: 'lrelu', label: 'DQN (LReLU)', prob: 16.0, lo: 12.0, hi: 20.0, color: COLORS.emerald, group: 'Rigid' },
  { id: 'silu', label: 'DQN (SiLU)', prob: 16.0, lo: 9.3, hi: 22.7, color: COLORS.pink, group: 'Rigid' },
  { id: 'dsilu', label: 'DQN (d+SiLU)', prob: 9.3, lo: 5.3, hi: 13.3, color: COLORS.brown, group: 'Rigid' },
];

// Appendix Table 4: Rainbow (single seed, >40 V100 days/run) vs DQN (5 seeds ±1σ, exact raw & HNS stds)
const RAINBOW_DATA = [
  { game: 'Breakout', human: 27.9, random: 0.14, rbRigid: 52, rbRat: 279, rbJrat: 303, dqnRigid: 155, ddqn: 79.4, dqnRat: 315, dqnRatStd: 36, dqnRatHnsStd: 130, dqnJrat: 336, dqnJratStd: 10, dqnJratHnsStd: 36.0, maxRbRigid: 383, maxRbRat: 569, maxRbJrat: 569, maxDqnRat: 864, maxDqnJrat: 864 },
  { game: 'Enduro', human: 740.2, random: 0, rbRigid: 844, rbRat: 1473, rbJrat: 1470, dqnRigid: 121, ddqn: 353, dqnRat: 1043, dqnRatStd: 111, dqnRatHnsStd: 15.0, dqnJrat: 957, dqnJratStd: 109, dqnJratHnsStd: 14.7, maxRbRigid: 1388, maxRbRat: 1973, maxRbJrat: 1964, maxDqnRat: 1946, maxDqnJrat: 1927 },
  { game: 'Kangaroo', human: 2739, random: 14.2, rbRigid: 40, rbRat: 2157, rbJrat: 2139, dqnRigid: 335, ddqn: 484, dqnRat: 2940, dqnRatStd: 1175, dqnRatHnsStd: 43.1, dqnJrat: 5266, dqnJratStd: 2365, dqnJratHnsStd: 86.8, maxRbRigid: 6300, maxRbRat: 6000, maxRbJrat: 4800, maxDqnRat: 16200, maxDqnJrat: 16800 },
  { game: 'Q*bert', human: 12085, random: 40.6, rbRigid: 149, rbRat: 11931, rbJrat: 11551, dqnRigid: 6715, ddqn: 8954, dqnRat: 14436, dqnRatStd: 336, dqnRatHnsStd: 2.8, dqnJrat: 14080, dqnJratStd: 593, dqnJratHnsStd: 4.9, maxRbRigid: 16125, maxRbRat: 23550, maxRbJrat: 23550, maxDqnRat: 24325, maxDqnJrat: 25075 },
  { game: 'Seaquest', human: 40425.8, random: 20.1, rbRigid: 82, rbRat: 247, rbJrat: 282, dqnRigid: 250, ddqn: 898, dqnRat: 6603, dqnRatStd: 200, dqnRatHnsStd: 0.5, dqnJrat: 7461, dqnJratStd: 1321, dqnJratHnsStd: 3.3, maxRbRigid: 920, maxRbRat: 1280, maxRbJrat: 1280, maxDqnRat: 9100, maxDqnJrat: 26990 },
  { game: 'Space Inv.', human: 1464.9, random: 51.6, rbRigid: 595, rbRat: 1263, rbJrat: 1157, dqnRigid: 531, ddqn: 490, dqnRat: 650, dqnRatStd: 45, dqnRatHnsStd: 3.1, dqnJrat: 1395, dqnJratStd: 251, dqnJratHnsStd: 17.7, maxRbRigid: 2070, maxRbRat: 3395, maxRbJrat: 2875, maxDqnRat: 2490, maxDqnJrat: 3790 },
  { game: 'Time Pilot', human: 5650, random: 688, rbRigid: 3926, rbRat: 5386, rbJrat: 6411, dqnRigid: 1428, ddqn: 1016, dqnRat: 17632, dqnRatStd: 5242, dqnRatHnsStd: 105.0, dqnJrat: 13261, dqnJratStd: 576, dqnJratHnsStd: 11.0, maxRbRigid: 12700, maxRbRat: 15900, maxRbJrat: 15900, maxDqnRat: 72000, maxDqnJrat: 28000 },
];

// Fig. 5 Relative Overestimation (Q - R)/R (log scale, exact plotted error half-widths from vector PDF)
const OVEREST_DATA = [
  { game: 'Kangaroo', group: 'Stationary', rigidDqn: 1120, rigidDqnE: 7.2, rat: 1.57, ratE: 0.96, jrat: 0.74, jratE: 0.96, ddqn: 7.17, ddqnE: 2.62 },
  { game: 'Space Inv.', group: 'Stationary', rigidDqn: 2.05, rigidDqnE: 1.51, rat: 1.30, ratE: 1.25, jrat: 0.54, jratE: 1.19, ddqn: 2.88, ddqnE: 1.72 },
  { game: 'Tennis', group: 'Stationary', rigidDqn: 70000, rigidDqnE: null, rat: 1.83, ratE: 0.48, jrat: 2.39, jratE: 0.18, ddqn: 3.49, ddqnE: 1.18, capNote: '↑ 7e4' },
  { game: 'Asterix', group: 'Dynamic', rigidDqn: 417, rigidDqnE: 5.93, rat: 1.97, ratE: 1.76, jrat: 2.21, jratE: 2.06, ddqn: 174, ddqnE: 5.47 },
  { game: 'Enduro', group: 'Dynamic', rigidDqn: 84.6, rigidDqnE: 4.28, rat: 2.30, ratE: 0.29, jrat: 2.48, jratE: 0.03, ddqn: 10.5, ddqnE: 2.27 },
  { game: 'Q*bert', group: 'Dynamic', rigidDqn: 12.7, rigidDqnE: 3.07, rat: 9.36, ratE: 2.87, jrat: 10.9, jratE: 2.95, ddqn: 17.2, ddqnE: 2.97 },
  { game: 'Jamesbond', group: 'Progressive', rigidDqn: 2000000, rigidDqnE: null, rat: 1.30, ratE: 0.54, jrat: 1.51, jratE: 0.82, ddqn: 1.12, ddqnE: 0.56, capNote: '↑ 2e6' },
  { game: 'Seaquest', group: 'Progressive', rigidDqn: 6.40, rigidDqnE: 2.25, rat: 0.1, ratE: 0.89, jrat: 0.1, jratE: 0.64, ddqn: 0.1, ddqnE: 0.22, subFloor: true },
  { game: 'Time Pilot', group: 'Progressive', rigidDqn: 150, rigidDqnE: 5.43, rat: 2.57, ratE: 1.15, jrat: 3.11, jratE: 1.18, ddqn: 1.03, ddqnE: 0.25 },
];

// Appendix Permuted-MNIST (exact 7 checkpoints + exact shaded uncertainty half-widths from permutted_mnist.pdf, 5 seeds)
const PMNIST_X = [0, 60, 120, 180, 240, 300, 360];
const PMNIST_CURVES = {
  relu: {
    t0: [12.2, 90.3, 94.3, 37.2, 27.1, 6.4, 5.5],
    t0E: [0.63, 0.18, 0.21, 6.65, 6.83, 0.42, 1.08],
    t1: [8.8, 9.8, 10.3, 74.8, 82.7, 31.7, 24.3],
    t1E: [2.58, 0.41, 0.66, 0.81, 0.14, 7.07, 3.56],
    t2: [9.5, 5.5, 5.9, 6.7, 8.2, 74.0, 82.5],
    t2E: [1.57, 0.58, 0.83, 0.49, 1.06, 0.59, 0.86],
  },
  crelu: {
    t0: [9.7, 88.9, 93.1, 39.0, 26.6, 13.9, 12.3],
    t0E: [0.59, 0.64, 0.71, 3.03, 1.06, 2.11, 1.86],
    t1: [9.7, 9.8, 9.4, 74.1, 81.6, 29.7, 21.2],
    t1E: [0.56, 0.25, 0.66, 0.72, 0.83, 2.76, 1.56],
    t2: [9.7, 6.1, 7.3, 7.3, 7.8, 69.5, 79.2],
    t2E: [0.56, 0.35, 1.70, 1.10, 0.94, 3.71, 2.11],
  },
  rat: {
    t0: [11.4, 94.2, 96.6, 56.2, 45.9, 13.0, 13.0],
    t0E: [1.31, 0.20, 0.19, 2.28, 0.82, 2.55, 2.33],
    t1: [9.7, 13.2, 11.2, 88.7, 91.6, 54.3, 46.0],
    t1E: [1.35, 0.57, 1.73, 0.26, 0.06, 0.68, 1.21],
    t2: [10.4, 6.7, 7.3, 8.4, 8.5, 90.3, 92.4],
    t2E: [0.71, 1.52, 1.27, 0.64, 1.22, 0.15, 0.06],
  },
};

// Appendix Table 1 (CIFAR-10 & CIFAR-100 VGG4/6/8, exact ±1σ) + Table 2 (ResNet-101 lesioning)
const VGG_EFFICIENCY = [
  { arch: 'VGG4', params: 1.37, c10TrainL: 83.0, c10TrainLS: 0.3, c10TrainR: 87.1, c10TrainRS: 0.6, c10TestL: 80.0, c10TestLS: 1.0, c10TestR: 84.3, c10TestRS: 0.5, c100TrainL: 64.6, c100TrainLS: 0.8, c100TrainR: 70.4, c100TrainRS: 0.9, c100TestL: 56.5, c100TestLS: 0.9, c100TestR: 58.9, c100TestRS: 0.6 },
  { arch: 'VGG6', params: 4.71, c10TrainL: 86.9, c10TrainLS: 0.2, c10TrainR: 89.2, c10TrainRS: 0.2, c10TestL: 83.1, c10TestLS: 0.6, c10TestR: 85.4, c10TestRS: 0.6, c100TrainL: 70.7, c100TrainLS: 0.6, c100TrainR: 86.0, c100TrainRS: 0.9, c100TestL: 59.0, c100TestLS: 0.5, c100TestR: 59.9, c100TestRS: 0.9 },
  { arch: 'VGG8', params: 9.27, c10TrainL: 90.1, c10TrainLS: 0.1, c10TrainR: 92.4, c10TrainRS: 0.2, c10TestL: 85.0, c10TestLS: 1.0, c10TestR: 86.9, c10TestRS: 0.3, c100TrainL: 87.7, c100TrainLS: 0.2, c100TrainR: 87.8, c100TrainRS: 0.1, c100TestL: 60.0, c100TestLS: 0.9, c100TestR: 59.9, c100TestRS: 0.4 },
];

const RESNET_LESION = [
  { block: 'L2B3', dropped: 0.63, trainBase: 100.9, trainRat: 101.1, testBase: 93.1, testRat: 90.5 },
  { block: 'L3B19', dropped: 2.51, trainBase: 90.5, trainRat: 104.0, testBase: 97.1, testRat: 97.6 },
  { block: 'L3B22', dropped: 2.51, trainBase: 100.0, trainRat: 120.0, testBase: 81.6, testRat: 91.5 },
  { block: 'L4B2', dropped: 10.0, trainBase: 58.9, trainRat: 91.1, testBase: 81.7, testRat: 85.3 },
];

// Presets for Safe Padé (5,4) Rational Function Explorer matching Fig. 1 evolution
const RATIONAL_PRESETS = [
  {
    id: 'init',
    label: 'Epoch 0 · Init (≈ LReLU)',
    desc: 'Initialised to approximate Leaky ReLU (m=5, n=4); tight input distribution around x ≈ 0.',
    a: [0.02, 0.52, 0.48, 0.14, 0.02, 0.002],
    b: [0.0, 0.55, 0.12, 0.02],
    kdeMu: 0.0,
    kdeSigma: 0.35,
  },
  {
    id: 'ep50',
    label: 'Epoch 50 · Dynamic Shift',
    desc: 'Time Pilot uncovers faster enemy stages: rational bends into an asymmetric V-shaped detector with a smooth peak.',
    a: [-0.04, 0.62, 0.45, -0.26, -0.05, 0.015],
    b: [0.1, 0.42, 0.08, 0.09],
    kdeMu: -0.45,
    kdeSigma: 0.55,
  },
  {
    id: 'ep200',
    label: 'Epoch 200 · Non-Monotonic',
    desc: 'Middle layers learn smooth bounded bandpass-like response resembling dSiLU, filtering distractor activations.',
    a: [0.04, 0.78, 0.22, -0.18, -0.04, 0.012],
    b: [-0.08, 0.58, 0.06, 0.11],
    kdeMu: -0.95,
    kdeSigma: 0.8,
  },
  {
    id: 'ep500',
    label: 'Epoch 500 · XOR-Capable',
    desc: 'Converged Time Pilot Layer 4 exhibits double-extremum non-monotonicity — enabling single-neuron XOR-like reasoning.',
    a: [-0.12, 1.35, -0.32, -0.58, 0.14, 0.025],
    b: [0.22, 1.15, -0.1, 0.35],
    kdeMu: -1.8,
    kdeSigma: 1.0,
  },
];

function evalSafeRational(x, a, b, addResidual = false) {
  const num = a[0] + x * (a[1] + x * (a[2] + x * (a[3] + x * (a[4] + x * a[5]))));
  const qPoly = x * (b[0] + x * (b[1] + x * (b[2] + x * b[3])));
  const val = num / (1 + Math.abs(qPoly));
  return addResidual ? val + x : val;
}

function fmtCompact(v) {
  if (v == null) return '—';
  const sign = v < 0 ? '−' : '';
  const abs = Math.abs(v);
  if (abs >= 10000) return `${sign}${Math.round(abs).toLocaleString('en-US')}`;
  if (abs >= 100) return `${sign}${Math.round(abs)}`;
  if (abs >= 10) return `${sign}${abs.toFixed(1)}`;
  return `${sign}${abs.toFixed(2)}`;
}

/* ==========================================================================
   FIG 1 & METHOD — Interactive Padé Rational Explorer + Fig. 2 Plasticity Ablation
   ========================================================================== */

export function RationalFig1Explorer() {
  const [tab, setTab] = useState('explorer');
  const [presetId, setPresetId] = useState('ep500');
  const [addResidual, setAddResidual] = useState(false);
  const [showRefs, setShowRefs] = useState(true);
  const [a1Boost, setA1Boost] = useState(0);
  const [b2Boost, setB2Boost] = useState(0);
  const [probeX, setProbeX] = useState(-0.4);
  const [hoverGame, setHoverGame] = useState(null);

  const preset = RATIONAL_PRESETS.find((p) => p.id === presetId) || RATIONAL_PRESETS[0];
  const aCoeffs = useMemo(
    () => [preset.a[0], preset.a[1] + a1Boost, preset.a[2], preset.a[3], preset.a[4], preset.a[5]],
    [preset, a1Boost]
  );
  const bCoeffs = useMemo(
    () => [preset.b[0], Math.max(0.05, preset.b[1] + b2Boost), preset.b[2], preset.b[3]],
    [preset, b2Boost]
  );

  // Explorer geometry
  const W = 820;
  const H = 310;
  const M = { l: 64, r: 26, t: 22, b: 44 };
  const plotW = W - M.l - M.r;
  const plotH = H - M.t - M.b;
  const xMin = -5;
  const xMax = 3.5;
  const yMin = addResidual ? -5.2 : -1.5;
  const yMax = addResidual ? 4.8 : 2.6;
  const sx = (x) => M.l + ((x - xMin) / (xMax - xMin)) * plotW;
  const sy = (y) => M.t + ((yMax - Math.max(yMin, Math.min(yMax, y))) / (yMax - yMin)) * plotH;

  const { ratPath, lreluPath, siluPath, kdePath } = useMemo(() => {
    const mapX = (x) => M.l + ((x - xMin) / (xMax - xMin)) * plotW;
    const mapY = (y) => M.t + ((yMax - Math.max(yMin, Math.min(yMax, y))) / (yMax - yMin)) * plotH;
    const N = 140;
    const rPts = [];
    const lPts = [];
    const sPts = [];
    const kPts = [`M ${mapX(xMin).toFixed(1)} ${mapY(yMin).toFixed(1)}`];
    for (let i = 0; i <= N; i++) {
      const x = xMin + (i / N) * (xMax - xMin);
      const yr = evalSafeRational(x, aCoeffs, bCoeffs, addResidual);
      const yl = x >= 0 ? x : 0.05 * x;
      const ys = x / (1 + Math.exp(-x));
      const kde = Math.exp(-0.5 * ((x - preset.kdeMu) / preset.kdeSigma) ** 2);
      const yk = yMin + kde * (yMax - yMin) * 0.58;
      rPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(yr).toFixed(1)}`);
      lPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(yl).toFixed(1)}`);
      sPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(ys).toFixed(1)}`);
      kPts.push(`L ${mapX(x).toFixed(1)} ${mapY(yk).toFixed(1)}`);
    }
    kPts.push(`L ${mapX(xMax).toFixed(1)} ${mapY(yMin).toFixed(1)} Z`);
    return {
      ratPath: rPts.join(' '),
      lreluPath: lPts.join(' '),
      siluPath: sPts.join(' '),
      kdePath: kPts.join(' '),
    };
  }, [aCoeffs, bCoeffs, addResidual, preset, yMin, yMax, M.l, M.t, plotW, plotH, xMin, xMax]);

  const probeVal = evalSafeRational(probeX, aCoeffs, bCoeffs, addResidual);
  const probeGrad =
    (evalSafeRational(probeX + 0.01, aCoeffs, bCoeffs, addResidual) -
      evalSafeRational(probeX - 0.01, aCoeffs, bCoeffs, addResidual)) /
    0.02;

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const x = xMin + ((px - M.l) / plotW) * (xMax - xMin);
    setProbeX(Math.max(xMin, Math.min(xMax, x)));
  };

  // Fig 2 Ablation geometry
  const f2W = 860;
  const f2H = 315;
  const f2M = { l: 68, r: 18, t: 30, b: 56 };
  const f2PW = f2W - f2M.l - f2M.r;
  const f2PH = f2H - f2M.t - f2M.b;
  // Log scale from 0.2% to 500%
  const logMin = Math.log10(0.2);
  const logMax = Math.log10(500);
  const syLog = (v) => {
    const clamped = Math.max(0.2, Math.min(500, v));
    return f2M.t + ((logMax - Math.log10(clamped)) / (logMax - logMin)) * f2PH;
  };
  const f2Methods = [
    { key: 'rigid', label: 'Rigid (LReLU)', color: COLORS.emerald },
    { key: 'crelu', label: 'CReLU', color: COLORS.brown },
    { key: 'pelu', label: 'PELU', color: COLORS.violet },
    { key: 'rat', label: 'Rational', color: COLORS.cobalt },
    { key: 'tempered', label: 'Tempered Rat.', color: COLORS.rose },
    { key: 'jrat', label: 'Joint-Rational', color: COLORS.orange },
  ];

  const hovered = hoverGame != null ? FIG2_PLASTICITY[hoverGame] : null;

  return (
    <ChartCard
      takeaway="Replacing rigid ReLU with a 10-parameter learnable Safe Padé Rational activation lets neurons adapt curvature per layer and embed smooth residual paths."
      title="Figure 1 & 2 · Adaptive Safe Padé Rationals, Residual Closure & Plasticity Ablation"
      subtitle="Explore how a 10-parameter (5,4) rational activation adapts its shape across training stages (Fig. 1), embeds residual connections (Theorem 1), and beats rigid, CReLU, PELU, and frozen tempered activations across stationary, dynamic, and progressive Atari games (Fig. 2)."
      tabs={[
        { id: 'explorer', label: 'Interactive Padé Rational (Fig. 1)' },
        { id: 'ablation', label: 'Plasticity Ablation · 9 Games (Fig. 2)' },
        { id: 'arch', label: 'Full vs. Joint-Rational Architecture' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'explorer'
          ? [
              { label: addResidual ? 'R(x) + x (Residual Closure)' : 'Safe Rational R(x) = P(x)/(1+|Q(x)|)', color: COLORS.cobalt },
              ...(showRefs
                ? [
                    { label: 'Leaky ReLU', color: COLORS.emerald, dashed: true },
                    { label: 'SiLU', color: COLORS.pink, dashed: true },
                  ]
                : []),
              { label: 'Input KDE', color: '#93c5fd' },
            ]
          : tab === 'ablation'
            ? f2Methods.map((m) => ({ label: m.label, color: m.color }))
            : undefined
      }
      readout={
        tab === 'explorer' ? (
          <>
            <strong>{preset.label}:</strong> {preset.desc} At <code>x = {probeX.toFixed(2)}</code>:{' '}
            <code>{addResidual ? 'R(x)+x' : 'R(x)'} = {probeVal.toFixed(3)}</code>, local gradient{' '}
            <code>d/dx = {probeGrad.toFixed(2)}</code>.{' '}
            {addResidual && (
              <>
                Because <code>m = 5 &gt; n = 4</code>, adding <code>+ x</code> produces another valid rational of identical order <code>(5, 4)</code> (<strong>Residual Plasticity</strong>).
              </>
            )}
          </>
        ) : tab === 'ablation' ? (
          hovered ? (
            <>
              <strong>{hovered.game} ({hovered.group} Env · HNS % ±1σ, 5 seeds):</strong> Rigid LReLU <code>{hovered.rigid} ± {hovered.rigidS}%</code> · CReLU{' '}
              <code>{hovered.crelu}{hovered.creluS != null ? ` ± ${hovered.creluS}` : ''}%</code> · PELU <code>{hovered.pelu} ± {hovered.peluS}%</code> · Tempered{' '}
              <code>{hovered.tempered} ± {hovered.temperedS}%</code> ·{' '}
              <strong style={{ color: COLORS.cobalt }}>Rational {hovered.rat} ± {hovered.ratS}%</strong> ·{' '}
              <strong style={{ color: COLORS.orange }}>Joint-Rational {hovered.jrat} ± {hovered.jratS}%</strong>.
            </>
          ) : (
            <>
              <strong>Plasticity Across Distribution Shifts (Fig. 2, 5 seeds ±1σ):</strong> Frozen <em>Tempered</em> rationals excel on stationary games (e.g., Kangaroo <strong>360.9 ± 21.5%</strong>), but fall sharply on progressive games (Jamesbond <code>75.0 ± 58.4%</code> vs. <strong>312.0 ± 59.5%</strong> Joint-Rational, Time Pilot <code>129.2 ± 23.3%</code> vs. <strong>341.5 ± 105.0%</strong> Rational) — proving continuous online plasticity is vital.
            </>
          )
        ) : (
          <>
            <strong>Natural Regularization via Weight Sharing:</strong> Full Rational DQN adds <code>40</code> learnable parameters (<code>10</code> per layer across 3 Conv + 1 FC). <strong>Joint-Rational</strong> shares a single <code>10</code>-parameter <code>(5,4)</code> rational across all layers — boosting generalization on stationary games without hurting dynamic or progressive adaptation.
          </>
        )
      }
    >
      {tab === 'explorer' && (
        <div className="jax-rq1-wrap">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="jax-game-chip-row" style={{ margin: 0 }}>
              {RATIONAL_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`jax-game-chip ${presetId === p.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setPresetId(p.id);
                    setA1Boost(0);
                    setB2Boost(0);
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="atari-btn"
                style={{
                  fontSize: '0.7rem',
                  padding: '0.25rem 0.55rem',
                  borderColor: addResidual ? COLORS.rose : undefined,
                  color: addResidual ? COLORS.rose : undefined,
                }}
                onClick={() => setAddResidual((v) => !v)}
              >
                {addResidual ? '● + x Residual (Theorem 1): ON' : '○ Add Residual (+ x)'}
              </button>
              <button
                type="button"
                className="atari-btn"
                style={{ fontSize: '0.7rem', padding: '0.25rem 0.55rem' }}
                onClick={() => setShowRefs((v) => !v)}
              >
                {showRefs ? '● Rigid Baselines: ON' : '○ Rigid Baselines: OFF'}
              </button>
            </div>
          </div>

          <div className="blend-arch-dial-bar" style={{ gap: '0.9rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flex: 1, fontSize: '0.71rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
              <span>Slope a₁: {(aCoeffs[1]).toFixed(2)}</span>
              <input type="range" min="-0.8" max="0.8" step="0.05" value={a1Boost} onChange={(e) => setA1Boost(parseFloat(e.target.value))} style={{ flex: 1, accentColor: COLORS.cobalt }} />
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flex: 1, fontSize: '0.71rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
              <span>Damping b₂: {(bCoeffs[1]).toFixed(2)}</span>
              <input type="range" min="-0.4" max="0.8" step="0.05" value={b2Boost} onChange={(e) => setB2Boost(parseFloat(e.target.value))} style={{ flex: 1, accentColor: COLORS.amber }} />
            </label>
          </div>

          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="sci-svg"
            style={{ touchAction: 'pan-y', cursor: 'crosshair' }}
            onMouseMove={handleMove}
            role="img"
            aria-label="Interactive Safe Padé Rational activation curve explorer"
          >
            {/* Gridlines */}
            {[-4, -2, 0, 2].map((xv) => (
              <g key={`gx-${xv}`}>
                <line x1={sx(xv)} y1={M.t} x2={sx(xv)} y2={H - M.b} stroke="var(--border)" strokeDasharray={xv === 0 ? undefined : '3 3'} strokeWidth={xv === 0 ? 1.2 : 0.8} />
                <text x={sx(xv)} y={H - M.b + 16} textAnchor="middle" className="sci-axis-tick">{xv}</text>
              </g>
            ))}
            {(addResidual ? [-4, -2, 0, 2, 4] : [-1, 0, 1, 2]).map((yv) => (
              <g key={`gy-${yv}`}>
                <line x1={M.l} y1={sy(yv)} x2={W - M.r} y2={sy(yv)} stroke="var(--border)" strokeDasharray={yv === 0 ? undefined : '3 3'} strokeWidth={yv === 0 ? 1.2 : 0.8} />
                <text x={M.l - 8} y={sy(yv) + 4} textAnchor="end" className="sci-axis-tick">{yv}</text>
              </g>
            ))}

            {/* Input KDE shaded bell */}
            <path d={kdePath} fill="#3b82f6" fillOpacity="0.14" stroke="#60a5fa" strokeWidth="1" strokeOpacity="0.5" />

            {/* Rigid reference curves */}
            {showRefs && (
              <>
                <path d={lreluPath} fill="none" stroke={COLORS.emerald} strokeWidth="1.8" strokeDasharray="5 4" opacity="0.82" />
                <path d={siluPath} fill="none" stroke={COLORS.pink} strokeWidth="1.7" strokeDasharray="3 3" opacity="0.78" />
              </>
            )}

            {/* Safe Padé Rational curve */}
            <path d={ratPath} fill="none" stroke={addResidual ? COLORS.rose : COLORS.cobalt} strokeWidth="3" />

            {/* Probe crosshair */}
            <line x1={sx(probeX)} y1={M.t} x2={sx(probeX)} y2={H - M.b} stroke={COLORS.amber} strokeWidth="1.2" strokeDasharray="3 2" />
            <circle cx={sx(probeX)} cy={sy(probeVal)} r="5" fill={addResidual ? COLORS.rose : COLORS.cobalt} stroke="var(--bg-elevated)" strokeWidth="2" />

            {/* Axis Labels */}
            <text x={M.l + plotW / 2} y={H - 8} textAnchor="middle" className="sci-axis-label">Pre-activation input x</text>
            <text x={15} y={M.t + plotH / 2} textAnchor="middle" transform={`rotate(-90 15 ${M.t + plotH / 2})`} className="sci-axis-label">
              {addResidual ? 'R(x) + x' : 'Activation R(x)'}
            </text>
          </svg>
        </div>
      )}

      {tab === 'ablation' && (
        <svg
          viewBox={`0 0 ${f2W} ${f2H}`}
          className="sci-svg"
          style={{ touchAction: 'pan-y' }}
          onMouseLeave={() => setHoverGame(null)}
          role="img"
          aria-label="Plasticity ablation across stationary, dynamic, and progressive Atari environments"
        >
          {/* Regime background panels */}
          {[
            { name: 'Stationary Env.', start: 0, count: 3, tint: 'rgba(37, 99, 235, 0.04)' },
            { name: 'Dynamic Env.', start: 3, count: 3, tint: 'rgba(217, 119, 6, 0.04)' },
            { name: 'Progressive Env.', start: 6, count: 3, tint: 'rgba(225, 29, 72, 0.04)' },
          ].map((grp) => {
            const gw = f2PW / 9;
            const x0 = f2M.l + grp.start * gw;
            return (
              <g key={grp.name}>
                <rect x={x0} y={f2M.t} width={grp.count * gw} height={f2PH} fill={grp.tint} />
                {grp.start > 0 && (
                  <line x1={x0} y1={f2M.t} x2={x0} y2={f2H - f2M.b} stroke="var(--border-strong)" strokeDasharray="5 3" strokeWidth="1.2" />
                )}
                <text x={x0 + (grp.count * gw) / 2} y={f2M.t + 14} textAnchor="middle" className="sci-axis-label" fill="var(--text-muted)">
                  {grp.name}
                </text>
              </g>
            );
          })}

          {/* Log gridlines */}
          {[1, 10, 100].map((v) => (
            <g key={`f2y-${v}`}>
              <line
                x1={f2M.l}
                y1={syLog(v)}
                x2={f2W - f2M.r}
                y2={syLog(v)}
                stroke={v === 100 ? COLORS.rose : 'var(--border)'}
                strokeDasharray={v === 100 ? '5 3' : '2 3'}
                strokeWidth={v === 100 ? 1.5 : 0.9}
              />
              <text x={f2M.l - 7} y={syLog(v) + 4} textAnchor="end" className="sci-axis-tick" fill={v === 100 ? COLORS.rose : undefined}>
                {v}%
              </text>
            </g>
          ))}
          <text x={f2W - f2M.r - 4} y={syLog(100) - 5} textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill={COLORS.rose}>
            100% Human
          </text>

          {/* Grouped bars */}
          {FIG2_PLASTICITY.map((d, gi) => {
            const gw = f2PW / 9;
            const gx = f2M.l + gi * gw;
            const barW = (gw - 16) / f2Methods.length;
            const isHov = hoverGame === gi;
            return (
              <g key={d.game} onMouseEnter={() => setHoverGame(gi)} style={{ cursor: 'pointer' }}>
                <rect x={gx} y={f2M.t} width={gw} height={f2PH} fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
                {f2Methods.map((m, mi) => {
                  const val = d[m.key];
                  const sd = d[`${m.key}S`];
                  const yTop = syLog(val);
                  const yBot = f2H - f2M.b;
                  const bx = gx + 8 + mi * barW;
                  const w = Math.max(4, barW - 1.5);
                  const cx = bx + w / 2;
                  const yHi = sd != null && sd > 0 ? syLog(val + sd) : null;
                  const yLo = sd != null && sd > 0 ? syLog(Math.max(0.2, val - sd)) : null;
                  return (
                    <g key={m.key}>
                      <rect
                        x={bx}
                        y={yTop}
                        width={w}
                        height={Math.max(1, yBot - yTop)}
                        rx="1.5"
                        fill={m.color}
                        opacity={hoverGame == null || isHov ? 0.88 : 0.4}
                      />
                      {yHi != null && yLo != null && yLo - yHi >= 1.5 && (
                        <g stroke="var(--text)" strokeWidth="1.1" opacity={hoverGame == null || isHov ? 0.85 : 0.32}>
                          <line x1={cx} y1={yHi} x2={cx} y2={yLo} />
                          <line x1={cx - 2} y1={yHi} x2={cx + 2} y2={yHi} />
                          {val - sd > 0.2 && <line x1={cx - 2} y1={yLo} x2={cx + 2} y2={yLo} />}
                        </g>
                      )}
                    </g>
                  );
                })}
                <text x={gx + gw / 2} y={f2H - f2M.b + 16} textAnchor="middle" className="sci-axis-tick" fontWeight={isHov ? '700' : '500'}>
                  {d.game}
                </text>
              </g>
            );
          })}

          <text x={15} y={f2M.t + f2PH / 2} textAnchor="middle" transform={`rotate(-90 15 ${f2M.t + f2PH / 2})`} className="sci-axis-label">
            Human-Normalized Score (%, log)
          </text>
        </svg>
      )}

      {tab === 'arch' && (
        <svg viewBox="0 0 880 265" className="blend-arch-svg" role="img" aria-label="Comparison of Full Rational DQN vs Shared Joint-Rational DQN architecture">
          <defs>
            <marker id="rat-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill={COLORS.slate} />
            </marker>
          </defs>

          {/* Row 1: Full Rational Plasticity */}
          <text x="16" y="24" className="blend-svg-kicker" fill={COLORS.cobalt}>A · FULL RATIONAL PLASTICITY (+40 PARAMS · 4 INDEPENDENT RATIONALS)</text>
          {[
            { x: 16, w: 88, label: 'Input', sub: '84×84×4', kind: 'io' },
            { x: 120, w: 84, label: 'Conv 1', sub: '32 · 8×8', kind: 'op' },
            { x: 220, w: 72, label: 'Rat₁', sub: '10 params', kind: 'rat' },
            { x: 308, w: 84, label: 'Conv 2', sub: '64 · 4×4', kind: 'op' },
            { x: 408, w: 72, label: 'Rat₂', sub: '10 params', kind: 'rat' },
            { x: 496, w: 84, label: 'Conv 3', sub: '64 · 3×3', kind: 'op' },
            { x: 596, w: 72, label: 'Rat₃', sub: '10 params', kind: 'rat' },
            { x: 684, w: 80, label: 'FC 512', sub: 'Linear', kind: 'op' },
            { x: 780, w: 84, label: 'Rat₄ → Q', sub: '10 params', kind: 'rat' },
          ].map((b, i, arr) => (
            <g key={`f-${b.label}`}>
              <rect
                x={b.x}
                y={36}
                width={b.w}
                height={58}
                rx="4"
                fill={b.kind === 'rat' ? 'rgba(37, 99, 235, 0.11)' : 'var(--bg-subtle)'}
                stroke={b.kind === 'rat' ? COLORS.cobalt : 'var(--border-strong)'}
                strokeWidth={b.kind === 'rat' ? 1.8 : 1.2}
              />
              <text x={b.x + b.w / 2} y={59} textAnchor="middle" className="blend-svg-title" fontSize="12" fill={b.kind === 'rat' ? COLORS.cobalt : 'var(--text)'}>
                {b.label}
              </text>
              <text x={b.x + b.w / 2} y={78} textAnchor="middle" className="blend-svg-tiny" fill="var(--text-muted)">
                {b.sub}
              </text>
              {i < arr.length - 1 && (
                <line x1={b.x + b.w} y1={65} x2={arr[i + 1].x - 2} y2={65} stroke={COLORS.slate} strokeWidth="1.5" markerEnd="url(#rat-arr)" />
              )}
            </g>
          ))}

          {/* Row 2: Regularised Joint-Rational Plasticity */}
          <text x="16" y="136" className="blend-svg-kicker" fill={COLORS.orange}>B · REGULARISED JOINT-RATIONAL PLASTICITY (+10 SHARED PARAMS ACROSS ALL LAYERS)</text>
          {[
            { x: 16, w: 88, label: 'Input', sub: '84×84×4', kind: 'io' },
            { x: 120, w: 84, label: 'Conv 1', sub: '32 · 8×8', kind: 'op' },
            { x: 220, w: 72, label: 'Joint R', sub: 'shared θ', kind: 'jrat' },
            { x: 308, w: 84, label: 'Conv 2', sub: '64 · 4×4', kind: 'op' },
            { x: 408, w: 72, label: 'Joint R', sub: 'shared θ', kind: 'jrat' },
            { x: 496, w: 84, label: 'Conv 3', sub: '64 · 3×3', kind: 'op' },
            { x: 596, w: 72, label: 'Joint R', sub: 'shared θ', kind: 'jrat' },
            { x: 684, w: 80, label: 'FC 512', sub: 'Linear', kind: 'op' },
            { x: 780, w: 84, label: 'Joint R → Q', sub: 'shared θ', kind: 'jrat' },
          ].map((b, i, arr) => (
            <g key={`j-${i}`}>
              <rect
                x={b.x}
                y={148}
                width={b.w}
                height={58}
                rx="4"
                fill={b.kind === 'jrat' ? 'rgba(234, 88, 12, 0.11)' : 'var(--bg-subtle)'}
                stroke={b.kind === 'jrat' ? COLORS.orange : 'var(--border-strong)'}
                strokeWidth={b.kind === 'jrat' ? 1.8 : 1.2}
              />
              <text x={b.x + b.w / 2} y={171} textAnchor="middle" className="blend-svg-title" fontSize="12" fill={b.kind === 'jrat' ? COLORS.orange : 'var(--text)'}>
                {b.label}
              </text>
              <text x={b.x + b.w / 2} y={190} textAnchor="middle" className="blend-svg-tiny" fill="var(--text-muted)">
                {b.sub}
              </text>
              {i < arr.length - 1 && (
                <line x1={b.x + b.w} y1={177} x2={arr[i + 1].x - 2} y2={177} stroke={COLORS.slate} strokeWidth="1.5" markerEnd="url(#rat-arr)" />
              )}
            </g>
          ))}

          {/* Shared Parameter Bus linking all 4 Joint-R blocks */}
          <path d="M 256 206 L 256 236 L 822 236 L 822 206" fill="none" stroke={COLORS.orange} strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="444" y1="206" x2="444" y2="236" stroke={COLORS.orange} strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="632" y1="206" x2="632" y2="236" stroke={COLORS.orange} strokeWidth="1.8" strokeDasharray="4 3" />
          <rect x="372" y="222" width="320" height="26" rx="4" fill="var(--bg-elevated)" stroke={COLORS.orange} strokeWidth="1.4" />
          <text x="532" y="239" textAnchor="middle" className="blend-svg-mono" fill={COLORS.orange} fontWeight="700">
            Single Mutual (5,4) Parameter Set: {`{a₀…a₅, b₁…b₄}`} = 10 params
          </text>
        </svg>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   Q1 — Superhuman Probabilities, 15-Game Scatter & Complete Atari Table
   ========================================================================== */

export function RationalQ1AtariChart() {
  const [tab, setTab] = useState('overview');
  const [tableScale, setTableScale] = useState('hns'); // 'hns' | 'raw'
  const [hoverIdx, setHoverIdx] = useState(null);

  // 15-game scatter (excluding Skiing on log axis, noted clearly in subtitle)
  const posGames = useMemo(() => ATARI15_DATA.filter((g) => g.game !== 'Skiing'), []);
  const hov = hoverIdx != null ? posGames[hoverIdx] : null;

  const sW = 860;
  const sH = 305;
  const sM = { l: 74, r: 20, t: 18, b: 76 };
  const sPW = sW - sM.l - sM.r;
  const sPH = sH - sM.t - sM.b;
  const logMin = Math.log10(0.4);
  const logMax = Math.log10(2200);
  const sy = (v) => {
    const c = Math.max(0.4, Math.min(2200, v));
    return sM.t + ((logMax - Math.log10(c)) / (logMax - logMin)) * sPH;
  };

  return (
    <ChartCard
      takeaway="Simply swapping ReLU for adaptive rational activations boosts deep RL across Atari-15, lifting vanilla DQN past DDQN and even Rainbow."
      title="Q1 · Atari-15 Performance: Superhuman Probabilities & Full 5-Seed Benchmark (Fig. 3 & Table 1)"
      subtitle="Across 15 Atari games × 5 seeds (75 runs), Rational and Joint-Rational DQN lift superhuman probability from 16.0% (LReLU) and 21.3% (DDQN) to 69.3% and 76.0%, winning 15/15 games combined."
      tabs={[
        { id: 'overview', label: 'Superhuman Prob. & 14-Game Scatter' },
        { id: 'table', label: 'Full 15-Game Table (HNS % / Raw)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'overview'
          ? [
              { label: 'Joint-Rational (9/15 wins)', color: COLORS.orange },
              { label: 'Rational (6/15 wins)', color: COLORS.cobalt },
              { label: 'PELU', color: COLORS.violet },
              { label: 'DDQN (LReLU)', color: COLORS.rose },
              { label: 'DQN (LReLU)', color: COLORS.emerald },
            ]
          : undefined
      }
      readout={
        tab === 'overview' ? (
          hov ? (
            <>
              <strong>{hov.game} ({hov.type} · 5-seed HNS % ±1σ):</strong> DQN LReLU <code>{hov.lrelu} ± {hov.lreluStd}%</code> · DDQN{' '}
              <code>{hov.ddqn} ± {hov.ddqnStd}%</code> · PELU <code>{hov.pelu} ± {hov.peluStd}%</code> ·{' '}
              <strong style={{ color: COLORS.cobalt }}>Rational {hov.rat} ± {hov.ratStd}%</strong> ·{' '}
              <strong style={{ color: COLORS.orange }}>Joint-Rational {hov.jrat} ± {hov.jratStd}%</strong>.
            </>
          ) : (
            <>
              <strong>Headline Q1 Result:</strong> Both <strong>Rational</strong> (<code>6/15</code> wins, <code>11/15</code> superhuman,{' '}
              <strong>69.3%</strong> run-level superhuman prob.) and <strong>Joint-Rational</strong> (<code>9/15</code> wins, <code>11/15</code> superhuman,{' '}
              <strong>76.0%</strong> prob.) sweep <strong>15/15</strong> games against all rigid (LReLU, SiLU, d+SiLU, DDQN) and PELU baselines.
            </>
          )
        ) : (
          <>
            <strong>5-Seed Mean Scores (Table 1 &amp; Appendix Table 5):</strong> Every rigid baseline wins <strong>0/15</strong> games (LReLU superhuman on 3/15, DDQN 2/15, PELU 6/15). Rational &amp; Joint-Rational reach superhuman mean scores on <strong>11/15</strong> games (and even lead on difficult-credit Skiing).
          </>
        )
      }
    >
      {tab === 'overview' ? (
        <div className="jax-rq1-wrap">
          {/* Top Panel: RLiable Superhuman Probability with 95% CIs */}
          <svg viewBox="0 0 860 198" className="sci-svg" style={{ touchAction: 'pan-y' }} role="img" aria-label="RLiable Superhuman Probability with 95 percent confidence intervals">
            <text x="14" y="16" className="blend-svg-kicker">A · RLIABLE SUPERHUMAN PROBABILITY (75 RUNS = 15 GAMES × 5 SEEDS, 95% CI)</text>
            {[0, 20, 40, 60, 80].map((pct) => {
              const x = 136 + (pct / 85) * 580;
              return (
                <g key={`sh-${pct}`}>
                  <line x1={x} y1={26} x2={x} y2={172} stroke="var(--border)" strokeDasharray="3 3" strokeWidth="0.9" />
                  <text x={x} y={188} textAnchor="middle" className="sci-axis-tick">{pct}%</text>
                </g>
              );
            })}
            {SUPERHUMAN_PROB.map((m, idx) => {
              const y = 32 + idx * 20;
              const xLo = 136 + (m.lo / 85) * 580;
              const xHi = 136 + (m.hi / 85) * 580;
              const xPt = 136 + (m.prob / 85) * 580;
              return (
                <g key={m.id}>
                  {idx === 3 && (
                    <line x1={136} y1={y - 3} x2={835} y2={y - 3} stroke="var(--border-strong)" strokeDasharray="4 3" strokeWidth="1" />
                  )}
                  <text x={128} y={y + 11} textAnchor="end" className="sci-axis-tick" fontWeight={idx < 2 ? '700' : '500'} fill={idx < 2 ? m.color : undefined}>
                    {m.label}
                  </text>
                  <rect x={xLo} y={y + 1} width={Math.max(4, xHi - xLo)} height={13} rx="2" fill={m.color} fillOpacity="0.65" />
                  <line x1={xPt} y1={y} x2={xPt} y2={y + 15} stroke="var(--text)" strokeWidth="2" />
                  <text x={xHi + 7} y={y + 11} className="sci-axis-tick" fontWeight="700" fill={m.color}>
                    {m.prob.toFixed(1)}% <tspan fill="var(--text-muted)" fontWeight="500">[{m.lo.toFixed(1)}–{m.hi.toFixed(1)}]</tspan>
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Bottom Panel: Per-Game Log-Scale HNS Comparison */}
          <svg
            viewBox={`0 0 ${sW} ${sH}`}
            className="sci-svg"
            style={{ touchAction: 'pan-y' }}
            onMouseLeave={() => setHoverIdx(null)}
            role="img"
            aria-label="Per-game Human-Normalized Score scatter across 14 positive-score Atari games"
          >
            {[1, 10, 100, 1000].map((v) => (
              <g key={`sc-y-${v}`}>
                <line
                  x1={sM.l}
                  y1={sy(v)}
                  x2={sW - sM.r}
                  y2={sy(v)}
                  stroke={v === 100 ? COLORS.rose : 'var(--border)'}
                  strokeDasharray={v === 100 ? '5 3' : '2 3'}
                  strokeWidth={v === 100 ? 1.5 : 0.85}
                />
                <text x={sM.l - 7} y={sy(v) + 4} textAnchor="end" className="sci-axis-tick" fill={v === 100 ? COLORS.rose : undefined}>
                  {v}%
                </text>
              </g>
            ))}

            {posGames.map((g, i) => {
              const step = sPW / posGames.length;
              const cx = sM.l + step * (i + 0.5);
              const isHov = hoverIdx === i;
              const yMaxPt = Math.min(sy(g.rat), sy(g.jrat));
              const yMinPt = Math.max(sy(g.lrelu), sy(g.ddqn));
              const drawWhisk = (x, val, std, col, op = 0.72) => {
                if (!std || std <= 0) return null;
                const yHi = sy(val + std);
                const yLo = sy(Math.max(0.4, val - std));
                if (yLo - yHi < 1.5) return null;
                return (
                  <g stroke={col} strokeWidth="1.25" opacity={op}>
                    <line x1={x} y1={yHi} x2={x} y2={yLo} />
                    <line x1={x - 2.4} y1={yHi} x2={x + 2.4} y2={yHi} />
                    {val - std > 0.4 && <line x1={x - 2.4} y1={yLo} x2={x + 2.4} y2={yLo} />}
                  </g>
                );
              };
              return (
                <g key={g.game} onMouseEnter={() => setHoverIdx(i)} style={{ cursor: 'pointer' }}>
                  <rect x={cx - step / 2} y={sM.t} width={step} height={sPH} fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
                  <line x1={cx} y1={yMaxPt} x2={cx} y2={yMinPt} stroke="var(--border-strong)" strokeWidth="1.2" opacity="0.5" />
                  {isHov && drawWhisk(cx - 8, g.lrelu, g.lreluStd, COLORS.emerald, 0.85)}
                  {isHov && drawWhisk(cx + 8, g.ddqn, g.ddqnStd, COLORS.rose, 0.85)}
                  {isHov && drawWhisk(cx, g.pelu, g.peluStd, COLORS.violet, 0.85)}
                  {drawWhisk(cx - 2.5, g.rat, g.ratStd, COLORS.cobalt, isHov ? 0.95 : 0.62)}
                  {drawWhisk(cx + 2.5, g.jrat, g.jratStd, COLORS.orange, isHov ? 0.95 : 0.62)}
                  <circle cx={cx} cy={sy(g.lrelu)} r="4" fill={COLORS.emerald} />
                  <circle cx={cx} cy={sy(g.ddqn)} r="4" fill={COLORS.rose} />
                  <polygon points={`${cx - 4.5},${sy(g.pelu) - 4} ${cx + 4.5},${sy(g.pelu)} ${cx - 4.5},${sy(g.pelu) + 4}`} fill={COLORS.violet} />
                  <circle cx={cx - 2.5} cy={sy(g.rat)} r="5.2" fill={COLORS.cobalt} stroke="var(--bg-elevated)" strokeWidth="1.3" />
                  <circle cx={cx + 2.5} cy={sy(g.jrat)} r="5.2" fill={COLORS.orange} stroke="var(--bg-elevated)" strokeWidth="1.3" />
                  <text
                    x={cx}
                    y={sH - sM.b + 14}
                    textAnchor="end"
                    transform={`rotate(-32 ${cx} ${sH - sM.b + 14})`}
                    className="sci-axis-tick"
                    fontWeight={isHov ? '700' : '500'}
                  >
                    {g.game}
                  </text>
                </g>
              );
            })}
            <text x={15} y={sM.t + sPH / 2} textAnchor="middle" transform={`rotate(-90 15 ${sM.t + sPH / 2})`} className="sci-axis-label">
              HNS (%, log scale)
            </text>
          </svg>
        </div>
      ) : (
        <div className="jax-rq1-wrap">
          <div className="jax-table-toolbar">
            <span className="jax-table-toolbar-meta">
              {tableScale === 'hns'
                ? 'Table 1 · Human-Normalized Mean Scores (% ± 1σ, 5 seeds; bold = best)'
                : 'Appendix Table 5 · Final Mean Raw Scores (± 1σ, 5 seeds) + Human Baseline (van Hasselt et al., 2016)'}
            </span>
            <div className="jax-scale-toggle">
              <button type="button" className={`jax-scale-btn ${tableScale === 'hns' ? 'is-active' : ''}`} onClick={() => setTableScale('hns')}>
                HNS (%)
              </button>
              <button type="button" className={`jax-scale-btn ${tableScale === 'raw' ? 'is-active' : ''}`} onClick={() => setTableScale('raw')}>
                Raw Scores (+ Human)
              </button>
            </div>
          </div>

          <div className="jax-table-wrap" style={{ padding: 0 }}>
            <table className="jax-parity-table is-dense is-nine-col">
              <thead>
                <tr>
                  <th>Game</th>
                  <th>Type</th>
                  <th className="num">LReLU</th>
                  {tableScale === 'hns' && <th className="num">SiLU</th>}
                  {tableScale === 'hns' && <th className="num">d+SiLU</th>}
                  <th className="num">DDQN</th>
                  <th className="num">PELU</th>
                  <th className="num" style={{ color: COLORS.cobalt }}>Rational</th>
                  <th className="num" style={{ color: COLORS.orange }}>Joint-Rat</th>
                  {tableScale === 'raw' && <th className="num is-human-col">Human</th>}
                </tr>
              </thead>
              <tbody>
                {ATARI15_DATA.map((g) => {
                  const bestVal = Math.max(g.lrelu, g.silu, g.dsilu, g.ddqn, g.pelu, g.rat, g.jrat);
                  const isB = (v) => v >= bestVal - 1e-4;
                  return (
                    <tr key={g.game}>
                      <td><strong>{g.game}</strong></td>
                      <td className="muted" style={{ fontSize: '0.64rem' }}>{g.type.slice(0, 4)}.</td>
                      {tableScale === 'hns' ? (
                        <>
                          <td className={`num ${isB(g.lrelu) ? 'is-best' : ''}`}>{fmtCompact(g.lrelu)}<span className="sci-pm">±{fmtCompact(g.lreluStd)}</span></td>
                          <td className={`num ${isB(g.silu) ? 'is-best' : ''}`}>{fmtCompact(g.silu)}<span className="sci-pm">±{fmtCompact(g.siluStd)}</span></td>
                          <td className={`num ${isB(g.dsilu) ? 'is-best' : ''}`}>{fmtCompact(g.dsilu)}<span className="sci-pm">±{fmtCompact(g.dsiluStd)}</span></td>
                          <td className={`num ${isB(g.ddqn) ? 'is-best' : ''}`}>{fmtCompact(g.ddqn)}<span className="sci-pm">±{fmtCompact(g.ddqnStd)}</span></td>
                          <td className={`num ${isB(g.pelu) ? 'is-best' : ''}`}>{fmtCompact(g.pelu)}<span className="sci-pm">±{fmtCompact(g.peluStd)}</span></td>
                          <td className={`num ${isB(g.rat) ? 'is-best' : ''}`} style={{ color: COLORS.cobalt }}>{fmtCompact(g.rat)}<span className="sci-pm">±{fmtCompact(g.ratStd)}</span></td>
                          <td className={`num ${isB(g.jrat) ? 'is-best' : ''}`} style={{ color: COLORS.orange }}>{fmtCompact(g.jrat)}<span className="sci-pm">±{fmtCompact(g.jratStd)}</span></td>
                        </>
                      ) : (
                        <>
                          <td className="num">{fmtCompact(g.rawLrelu)}<span className="sci-pm">±{fmtCompact(g.rawLreluStd)}</span></td>
                          <td className="num">{fmtCompact(g.rawDdqn)}<span className="sci-pm">±{fmtCompact(g.rawDdqnStd)}</span></td>
                          <td className="num">{fmtCompact(g.rawPelu)}<span className="sci-pm">±{fmtCompact(g.rawPeluStd)}</span></td>
                          <td className={`num ${g.rawRat >= g.rawJrat ? 'is-best' : ''}`} style={{ color: COLORS.cobalt }}>{fmtCompact(g.rawRat)}<span className="sci-pm">±{fmtCompact(g.rawRatStd)}</span></td>
                          <td className={`num ${g.rawJrat >= g.rawRat ? 'is-best' : ''}`} style={{ color: COLORS.orange }}>{fmtCompact(g.rawJrat)}<span className="sci-pm">±{fmtCompact(g.rawJratStd)}</span></td>
                          <td className="num is-human-col">{fmtCompact(g.human)}</td>
                        </>
                      )}
                    </tr>
                  );
                })}
                <tr style={{ borderTop: '2px solid var(--border-strong)', background: 'var(--bg-subtle)' }}>
                  <td colSpan={2}><strong># Wins / # Super-Human</strong></td>
                  <td className="num">0 / 3</td>
                  {tableScale === 'hns' && <td className="num">0 / 1</td>}
                  {tableScale === 'hns' && <td className="num">0 / 1</td>}
                  <td className="num">0 / 2</td>
                  <td className="num">0 / 6</td>
                  <td className="num is-best" style={{ color: COLORS.cobalt }}>6 / 11</td>
                  <td className="num is-best" style={{ color: COLORS.orange }}>9 / 11</td>
                  {tableScale === 'raw' && <td className="num is-human-col">—</td>}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   Q2 — Neural Plasticity vs. Heavy Algorithmic Upgrades (Rainbow & DDQN)
   ========================================================================== */

export function RationalQ2RainbowChart() {
  const [metric, setMetric] = useState('hns'); // 'hns' | 'raw'
  const [hoverIdx, setHoverIdx] = useState(null);

  const toHns = (g, val) => (100 * (val - g.random)) / (g.human - g.random);
  const rows = useMemo(
    () =>
      RAINBOW_DATA.map((g) => ({
        ...g,
        hRbRigid: toHns(g, g.rbRigid),
        hRbRat: toHns(g, g.rbRat),
        hRbJrat: toHns(g, g.rbJrat),
        hDqnRat: toHns(g, g.dqnRat),
        hDqnJrat: toHns(g, g.dqnJrat),
      })),
    []
  );

  const W = 860;
  const H = 305;
  const M = { l: 74, r: 18, t: 22, b: 54 };
  const pW = W - M.l - M.r;
  const pH = H - M.t - M.b;
  const logMin = Math.log10(0.4);
  const logMax = Math.log10(1600);
  const sy = (v) => M.t + ((logMax - Math.log10(Math.max(0.4, Math.min(1600, v)))) / (logMax - logMin)) * pH;

  const series = [
    { key: 'hRbRigid', rawKey: 'rbRigid', hnsStdKey: null, label: 'Rigid Rainbow (n=1, ~8× slower)', color: COLORS.emerald },
    { key: 'hRbRat', rawKey: 'rbRat', hnsStdKey: null, label: 'Rainbow + Rational (n=1)', color: COLORS.teal },
    { key: 'hRbJrat', rawKey: 'rbJrat', hnsStdKey: null, label: 'Rainbow + Joint-Rat (n=1)', color: COLORS.amber },
    { key: 'hDqnRat', rawKey: 'dqnRat', hnsStdKey: 'dqnRatHnsStd', label: 'Vanilla DQN + Rational (5-seed ±1σ)', color: COLORS.cobalt },
    { key: 'hDqnJrat', rawKey: 'dqnJrat', hnsStdKey: 'dqnJratHnsStd', label: 'Vanilla DQN + Joint-Rat (5-seed ±1σ)', color: COLORS.orange },
  ];

  const hov = hoverIdx != null ? rows[hoverIdx] : null;

  return (
    <ChartCard
      takeaway="Plastic rational activations narrow and surpass the gap against complex multi-component Rainbow agents without adding algorithmic complexity."
      title="Q2 · Rational DQN vs. Rigid & Plastic Rainbow (Fig. 4 & Appendix Table 4)"
      subtitle="Rainbow stacks 6 algorithmic upgrades at ~8× compute cost (>40 V100 days per run, hence single-seed n=1 in paper). Vanilla DQN with rational plasticity (5 seeds ±1σ) beats Rigid Rainbow on all 7/7 games — and also lifts Rainbow dramatically."
      tabs={[
        { id: 'hns', label: 'Human-Normalized Chart (%)' },
        { id: 'raw', label: 'Exact Final Mean Table (±1σ)' },
      ]}
      activeTab={metric}
      onTabChange={setMetric}
      legend={metric === 'hns' ? series.map((s) => ({ label: s.label, color: s.color })) : undefined}
      readout={
        hov ? (
          <>
            <strong>{hov.game}:</strong> Rigid Rainbow (n=1) <code>{fmtCompact(hov.rbRigid)}</code> ({hov.hRbRigid.toFixed(1)}% HNS) →{' '}
            Rainbow+Rational <code>{fmtCompact(hov.rbRat)}</code> · Rainbow+Joint-Rat <code>{fmtCompact(hov.rbJrat)}</code> vs.{' '}
            <strong style={{ color: COLORS.cobalt }}>DQN+Rational {fmtCompact(hov.dqnRat)} ± {fmtCompact(hov.dqnRatStd)}</strong> ({hov.hDqnRat.toFixed(1)} ± {hov.dqnRatHnsStd.toFixed(1)}%) ·{' '}
            <strong style={{ color: COLORS.orange }}>DQN+Joint-Rat {fmtCompact(hov.dqnJrat)} ± {fmtCompact(hov.dqnJratStd)}</strong> ({hov.hDqnJrat.toFixed(1)} ± {hov.dqnJratHnsStd.toFixed(1)}%).
          </>
        ) : (
          <>
            <strong>Architecture Plasticity Beats Algorithmic Complexity:</strong> Vanilla DQN + Joint-Rational outperforms Rigid Rainbow on <strong>7/7</strong> games (e.g., Q*bert <code>14,080</code> vs. <code>149</code>, Kangaroo <code>5,266</code> vs. <code>40</code>, Seaquest <code>7,461</code> vs. <code>82</code>), while adding rationals to Rainbow itself boosts Rainbow on <strong>7/7</strong> games (Enduro <code>844 → 1,473</code>, Q*bert <code>149 → 11,931</code>).
          </>
        )
      }
    >
      {metric === 'hns' ? (
        <svg viewBox={`0 0 ${W} ${H}`} className="sci-svg" style={{ touchAction: 'pan-y' }} onMouseLeave={() => setHoverIdx(null)} role="img" aria-label="Rational DQN versus Rainbow human-normalized scores">
          {[1, 10, 100, 1000].map((v) => (
            <g key={`rb-y-${v}`}>
              <line
                x1={M.l}
                y1={sy(v)}
                x2={W - M.r}
                y2={sy(v)}
                stroke={v === 100 ? COLORS.rose : 'var(--border)'}
                strokeDasharray={v === 100 ? '5 3' : '2 3'}
                strokeWidth={v === 100 ? 1.5 : 0.85}
              />
              <text x={M.l - 7} y={sy(v) + 4} textAnchor="end" className="sci-axis-tick" fill={v === 100 ? COLORS.rose : undefined}>
                {v}%
              </text>
            </g>
          ))}

          {rows.map((g, gi) => {
            const gw = pW / rows.length;
            const gx = M.l + gi * gw;
            const bw = (gw - 20) / series.length;
            const isHov = hoverIdx === gi;
            return (
              <g key={g.game} onMouseEnter={() => setHoverIdx(gi)} style={{ cursor: 'pointer' }}>
                <rect x={gx} y={M.t} width={gw} height={pH} fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
                {series.map((s, si) => {
                  const val = g[s.key];
                  const sd = s.hnsStdKey ? g[s.hnsStdKey] : null;
                  const yTop = sy(val);
                  const yBot = H - M.b;
                  const bx = gx + 10 + si * bw;
                  const w = Math.max(6, bw - 2);
                  const cx = bx + w / 2;
                  const yHi = sd != null && sd > 0 ? sy(val + sd) : null;
                  const yLo = sd != null && sd > 0 ? sy(Math.max(0.4, val - sd)) : null;
                  return (
                    <g key={s.key}>
                      <rect
                        x={bx}
                        y={yTop}
                        width={w}
                        height={Math.max(1.5, yBot - yTop)}
                        rx="1.5"
                        fill={s.color}
                        opacity={hoverIdx == null || isHov ? 0.88 : 0.4}
                      />
                      {yHi != null && yLo != null && yLo - yHi >= 1.5 && (
                        <g stroke="var(--text)" strokeWidth="1.25" opacity={hoverIdx == null || isHov ? 0.88 : 0.34}>
                          <line x1={cx} y1={yHi} x2={cx} y2={yLo} />
                          <line x1={cx - 3} y1={yHi} x2={cx + 3} y2={yHi} />
                          {val - sd > 0.4 && <line x1={cx - 3} y1={yLo} x2={cx + 3} y2={yLo} />}
                        </g>
                      )}
                    </g>
                  );
                })}
                <text x={gx + gw / 2} y={H - M.b + 17} textAnchor="middle" className="sci-axis-tick" fontWeight={isHov ? '700' : '500'}>
                  {g.game}
                </text>
              </g>
            );
          })}
          <text x={15} y={M.t + pH / 2} textAnchor="middle" transform={`rotate(-90 15 ${M.t + pH / 2})`} className="sci-axis-label">
            Human-Normalized Score (%, log)
          </text>
        </svg>
      ) : (
        <div className="jax-table-wrap" style={{ padding: 0 }}>
          <table className="jax-parity-table is-dense">
            <thead>
              <tr>
                <th>Game</th>
                <th className="num">Rigid Rainbow</th>
                <th className="num" style={{ color: COLORS.teal }}>Rainbow + Rat</th>
                <th className="num" style={{ color: COLORS.amber }}>Rainbow + J-Rat</th>
                <th className="num" style={{ color: COLORS.cobalt }}>DQN + Rat (5-seed)</th>
                <th className="num" style={{ color: COLORS.orange }}>DQN + J-Rat (5-seed)</th>
                <th className="num is-human-col">Human</th>
              </tr>
            </thead>
            <tbody>
              {RAINBOW_DATA.map((g) => {
                const best = Math.max(g.rbRigid, g.rbRat, g.rbJrat, g.dqnRat, g.dqnJrat);
                return (
                  <tr key={g.game}>
                    <td><strong>{g.game}</strong></td>
                    <td className={`num ${g.rbRigid >= best ? 'is-best' : ''}`}>{fmtCompact(g.rbRigid)}</td>
                    <td className={`num ${g.rbRat >= best ? 'is-best' : ''}`} style={{ color: COLORS.teal }}>{fmtCompact(g.rbRat)}</td>
                    <td className={`num ${g.rbJrat >= best ? 'is-best' : ''}`} style={{ color: COLORS.amber }}>{fmtCompact(g.rbJrat)}</td>
                    <td className={`num ${g.dqnRat >= best ? 'is-best' : ''}`} style={{ color: COLORS.cobalt }}>{fmtCompact(g.dqnRat)}<span className="sci-pm">±{fmtCompact(g.dqnRatStd)}</span></td>
                    <td className={`num ${g.dqnJrat >= best ? 'is-best' : ''}`} style={{ color: COLORS.orange }}>{fmtCompact(g.dqnJrat)}<span className="sci-pm">±{fmtCompact(g.dqnJratStd)}</span></td>
                    <td className="num is-human-col">{fmtCompact(g.human)}</td>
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
   Q3 — Overestimation Reduction (Fig. 5) & Permuted-MNIST Continual Plasticity
   ========================================================================== */

export function RationalQ3OverestimationChart() {
  const [tab, setTab] = useState('overest');
  const [hoverIdx, setHoverIdx] = useState(null);
  const [showBands, setShowBands] = useState(true);

  // Overestimation log chart: 10^-1 to 10^3.2
  const W = 860;
  const H = 315;
  const M = { l: 68, r: 18, t: 36, b: 52 };
  const pW = W - M.l - M.r;
  const pH = H - M.t - M.b;
  const logMin = -1;
  const logMax = 3.25;
  const sy = (v) => M.t + ((logMax - Math.log10(Math.max(0.1, Math.min(1800, v)))) / (logMax - logMin)) * pH;

  const methods = [
    { key: 'rigidDqn', label: 'Rigid DQN', color: COLORS.emerald },
    { key: 'rat', label: 'Rational DQN', color: COLORS.cobalt },
    { key: 'jrat', label: 'Joint-Rational DQN', color: COLORS.orange },
    { key: 'ddqn', label: 'Rigid DDQN', color: COLORS.rose },
  ];

  // Permuted MNIST geometry
  const pW2 = 860;
  const pH2 = 305;
  const pM2 = { l: 52, r: 24, t: 28, b: 46 };
  const pw2 = pW2 - pM2.l - pM2.r;
  const ph2 = pH2 - pM2.t - pM2.b;
  const sxP = (k) => pM2.l + (k / 360) * pw2;
  const syP = (acc) => pM2.t + ((100 - acc) / 100) * ph2;

  const mkLine = (arr) => arr.map((v, i) => `${i === 0 ? 'M' : 'L'} ${sxP(PMNIST_X[i]).toFixed(1)} ${syP(v).toFixed(1)}`).join(' ');
  const mkBand = (arr, err) => {
    const up = arr.map((v, i) => `${i === 0 ? 'M' : 'L'} ${sxP(PMNIST_X[i]).toFixed(1)} ${syP(Math.min(100, v + err[i])).toFixed(1)}`);
    const lo = arr.map((v, i) => `L ${sxP(PMNIST_X[i]).toFixed(1)} ${syP(Math.max(0, v - err[i])).toFixed(1)}`).reverse();
    return `${up.join(' ')} ${lo.join(' ')} Z`;
  };
  const hov = hoverIdx != null ? OVEREST_DATA[hoverIdx] : null;

  return (
    <ChartCard
      takeaway="Adaptive rational units sharply curb Q-value overestimation bias during training, stabilizing value estimates across seeds."
      title="Q3 · Plasticity Crushes Q-Value Overestimation (Fig. 5) & Preserves Continual Plasticity"
      subtitle="Relative overestimation (Q − R) / R (↓ lower is better, log scale, 100 games × 5 seeds) plus Permuted-MNIST continual learning across abrupt task shifts (Appendix A.1)."
      tabs={[
        { id: 'overest', label: 'Q-Value Overestimation (Fig. 5, ↓)' },
        { id: 'pmnist', label: 'Permuted-MNIST Plasticity (App. A.1)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'overest'
          ? methods.map((m) => ({ label: m.label, color: m.color }))
          : [
              { label: 'Rational (dotted)', color: COLORS.cobalt },
              { label: 'CReLU (dashed)', color: COLORS.amber, dashed: true },
              { label: 'ReLU (solid)', color: COLORS.slate },
            ]
      }
      readout={
        tab === 'overest' ? (
          hov ? (
            <>
              <strong>{hov.game} ({hov.group} · Relative Overestimation ↓, Fig. 5 error bars):</strong> Rigid DQN{' '}
              <code>{hov.capNote || `${hov.rigidDqn}${hov.rigidDqnE != null ? ` ± ${hov.rigidDqnE}` : ''}`}</code> →{' '}
              <strong style={{ color: COLORS.cobalt }}>Rational {hov.subFloor ? `<0.1 (+${hov.ratE})` : `${hov.rat} ± ${hov.ratE}`}</strong> ·{' '}
              <strong style={{ color: COLORS.orange }}>Joint-Rational {hov.subFloor ? `<0.1 (+${hov.jratE})` : `${hov.jrat} ± ${hov.jratE}`}</strong> vs. Rigid DDQN{' '}
              <code>{hov.subFloor ? `<0.1 (+${hov.ddqnE})` : `${hov.ddqn} ± ${hov.ddqnE}`}</code>.
            </>
          ) : (
            <>
              <strong>Overestimation Reduced by 2–6 Orders of Magnitude Without a Second Network:</strong> Rigid DQN explodes on Kangaroo (<code>1,120 ± 7.2</code>), Tennis (<code>7×10⁴</code>, clipped), Asterix (<code>417 ± 5.9</code>), and Jamesbond (<code>2×10⁶</code>, clipped). Single-network Rational &amp; Joint-Rational DQN drop overestimation to <code>0.5–3.1</code> — matching or outperforming DDQN on 7/9 games.
            </>
          )
        ) : (
          <>
            <strong>Continual Learning (Permuted-MNIST, 5 seeds · shaded bands):</strong> When shifting from MNIST → Perm. 1 → Perm. 2, <strong>Rational</strong> networks reach higher accuracy on every new task (Task 2: <strong>92.4 ± 0.1%</strong> vs. ReLU <code>82.5 ± 0.9%</code>, CReLU <code>79.2 ± 2.1%</code>) <em>and</em> retain roughly double the accuracy on Task 1 (<strong>46.0 ± 1.2%</strong> vs. <code>24.3 ± 3.6%</code> / <code>21.2 ± 1.6%</code>).
          </>
        )
      }
    >
      {tab === 'overest' ? (
        <svg viewBox={`0 0 ${W} ${H}`} className="sci-svg" style={{ touchAction: 'pan-y' }} onMouseLeave={() => setHoverIdx(null)} role="img" aria-label="Relative Q-value overestimation bar chart on log scale">
          {[
            { name: 'Stationary Env.', start: 0, count: 3, tint: 'rgba(37, 99, 235, 0.04)' },
            { name: 'Dynamic Env.', start: 3, count: 3, tint: 'rgba(217, 119, 6, 0.04)' },
            { name: 'Progressive Env.', start: 6, count: 3, tint: 'rgba(225, 29, 72, 0.04)' },
          ].map((grp) => {
            const gw = pW / 9;
            const x0 = M.l + grp.start * gw;
            return (
              <g key={grp.name}>
                <rect x={x0} y={M.t} width={grp.count * gw} height={pH} fill={grp.tint} />
                {grp.start > 0 && <line x1={x0} y1={M.t} x2={x0} y2={H - M.b} stroke="var(--border-strong)" strokeDasharray="5 3" strokeWidth="1.2" />}
                <text x={x0 + (grp.count * gw) / 2} y={M.t - 10} textAnchor="middle" className="blend-svg-kicker" fill="var(--text-muted)">{grp.name}</text>
              </g>
            );
          })}

          {[0.1, 1, 10, 100, 1000].map((v) => (
            <g key={`oe-y-${v}`}>
              <line x1={M.l} y1={sy(v)} x2={W - M.r} y2={sy(v)} stroke="var(--border)" strokeDasharray="2 3" strokeWidth="0.9" />
              <text x={M.l - 7} y={sy(v) + 4} textAnchor="end" className="sci-axis-tick">
                {v === 0.1 ? '10⁻¹' : v === 1 ? '10⁰' : v === 10 ? '10¹' : v === 100 ? '10²' : '10³'}
              </text>
            </g>
          ))}

          {OVEREST_DATA.map((d, gi) => {
            const gw = pW / 9;
            const gx = M.l + gi * gw;
            const bw = (gw - 18) / 4;
            const isHov = hoverIdx === gi;
            return (
              <g key={d.game} onMouseEnter={() => setHoverIdx(gi)} style={{ cursor: 'pointer' }}>
                <rect x={gx} y={M.t} width={gw} height={pH} fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
                {methods.map((m, mi) => {
                  const val = d[m.key];
                  const err = d[`${m.key}E`];
                  const yTop = sy(val);
                  const yBot = H - M.b;
                  const bx = gx + 9 + mi * bw;
                  const w = Math.max(5, bw - 2);
                  const cx = bx + w / 2;
                  const yHi = err != null && err > 0 ? sy(val + err) : null;
                  const yLo = err != null && err > 0 ? sy(Math.max(0.1, val - err)) : null;
                  return (
                    <g key={m.key}>
                      <rect
                        x={bx}
                        y={yTop}
                        width={w}
                        height={Math.max(2, yBot - yTop)}
                        rx="1.5"
                        fill={m.color}
                        opacity={hoverIdx == null || isHov ? 0.88 : 0.38}
                      />
                      {yHi != null && yLo != null && yLo - yHi >= 1.5 && (
                        <g stroke="var(--text)" strokeWidth="1.2" opacity={hoverIdx == null || isHov ? 0.85 : 0.3}>
                          <line x1={cx} y1={yHi} x2={cx} y2={yLo} />
                          <line x1={cx - 2.4} y1={yHi} x2={cx + 2.4} y2={yHi} />
                          {val - err > 0.1 && <line x1={cx - 2.4} y1={yLo} x2={cx + 2.4} y2={yLo} />}
                        </g>
                      )}
                      {mi === 0 && d.capNote && (
                        <g>
                          <rect x={bx + bw / 2 - 22} y={M.t + 3} width="44" height="15" rx="3" fill="var(--bg-elevated)" stroke={COLORS.rose} strokeWidth="0.9" />
                          <text x={bx + bw / 2} y={M.t + 13.5} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="800" fill={COLORS.rose}>
                            {d.capNote}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
                <text x={gx + gw / 2} y={H - M.b + 16} textAnchor="middle" className="sci-axis-tick" fontWeight={isHov ? '700' : '500'}>
                  {d.game}
                </text>
              </g>
            );
          })}
          <text x={15} y={M.t + pH / 2} textAnchor="middle" transform={`rotate(-90 15 ${M.t + pH / 2})`} className="sci-axis-label">
            Relative Overestimation (↓ log)
          </text>
        </svg>
      ) : (
        <div className="jax-rq1-wrap">
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.2rem' }}>
            <button
              type="button"
              className="atari-btn"
              style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem' }}
              onClick={() => setShowBands((v) => !v)}
            >
              {showBands ? '● 5-Seed Shaded Bands: ON' : '○ 5-Seed Shaded Bands: OFF'}
            </button>
          </div>
          <svg viewBox={`0 0 ${pW2} ${pH2}`} className="sci-svg" style={{ touchAction: 'pan-y' }} role="img" aria-label="Permuted MNIST continual learning accuracy curves with 5-seed shaded bands">
          {[0, 20, 40, 60, 80, 100].map((v) => (
            <g key={`pm-y-${v}`}>
              <line x1={pM2.l} y1={syP(v)} x2={pW2 - pM2.r} y2={syP(v)} stroke="var(--border)" strokeDasharray="2 3" strokeWidth="0.85" />
              <text x={pM2.l - 7} y={syP(v) + 4} textAnchor="end" className="sci-axis-tick">{v}%</text>
            </g>
          ))}
          {[0, 60, 120, 180, 240, 300, 360].map((k) => (
            <g key={`pm-x-${k}`}>
              <line
                x1={sxP(k)}
                y1={pM2.t}
                x2={sxP(k)}
                y2={pH2 - pM2.b}
                stroke={k === 120 || k === 240 ? 'var(--border-strong)' : 'var(--border)'}
                strokeDasharray={k === 120 || k === 240 ? '5 3' : '2 3'}
                strokeWidth={k === 120 || k === 240 ? 1.5 : 0.8}
              />
              <text x={sxP(k)} y={pH2 - pM2.b + 16} textAnchor="middle" className="sci-axis-tick">{k}K</text>
            </g>
          ))}
          <text x={sxP(60)} y={pM2.t - 8} textAnchor="middle" className="blend-svg-kicker" fill={COLORS.cobalt}>TASK 0 · MNIST</text>
          <text x={sxP(180)} y={pM2.t - 8} textAnchor="middle" className="blend-svg-kicker" fill={COLORS.orange}>TASK 1 · PERM. 1</text>
          <text x={sxP(300)} y={pM2.t - 8} textAnchor="middle" className="blend-svg-kicker" fill={COLORS.emerald}>TASK 2 · PERM. 2</text>

          {/* Task 0 (blue), Task 1 (orange), Task 2 (emerald) — solid=ReLU, dashed=CReLU, thick dotted=Rational */}
          {[
            { tKey: 't0', eKey: 't0E', color: COLORS.cobalt },
            { tKey: 't1', eKey: 't1E', color: COLORS.orange },
            { tKey: 't2', eKey: 't2E', color: COLORS.emerald },
          ].map(({ tKey, eKey, color }) => (
            <g key={tKey}>
              {showBands && (
                <>
                  <path d={mkBand(PMNIST_CURVES.relu[tKey], PMNIST_CURVES.relu[eKey])} fill={color} fillOpacity="0.08" />
                  <path d={mkBand(PMNIST_CURVES.crelu[tKey], PMNIST_CURVES.crelu[eKey])} fill={color} fillOpacity="0.08" />
                  <path d={mkBand(PMNIST_CURVES.rat[tKey], PMNIST_CURVES.rat[eKey])} fill={color} fillOpacity="0.16" />
                </>
              )}
              <path d={mkLine(PMNIST_CURVES.relu[tKey])} fill="none" stroke={color} strokeWidth="1.5" opacity="0.55" />
              <path d={mkLine(PMNIST_CURVES.crelu[tKey])} fill="none" stroke={color} strokeWidth="1.7" strokeDasharray="6 3" opacity="0.72" />
              <path d={mkLine(PMNIST_CURVES.rat[tKey])} fill="none" stroke={color} strokeWidth="2.8" strokeDasharray="2.5 2.5" />
              <circle cx={sxP(360)} cy={syP(PMNIST_CURVES.rat[tKey][6])} r="3.8" fill={color} />
            </g>
          ))}

          {/* End-point Rational annotations */}
          <text x={sxP(360) - 6} y={syP(92.4) - 6} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill={COLORS.emerald}>Rat 92.4 ± 0.1%</text>
          <text x={sxP(360) - 6} y={syP(46.0) + 16} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill={COLORS.orange}>Rat 46.0 ± 1.2% (vs 24.3 ± 3.6%)</text>
          <text x={pM2.l + pw2 / 2} y={pH2 - 8} textAnchor="middle" className="sci-axis-label">Training images seen (K)</text>
          <text x={15} y={pM2.t + ph2 / 2} textAnchor="middle" transform={`rotate(-90 15 ${pM2.t + ph2 / 2})`} className="sci-axis-label">Test Accuracy (%)</text>
          </svg>
        </div>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   Q4 — Parameter Efficiency (VGG CIFAR-10/100) & ResNet-101 Block Lesioning
   ========================================================================== */

export function RationalQ4EfficiencyChart() {
  const [tab, setTab] = useState('vgg');
  const [dataset, setDataset] = useState('c10');

  const W = 860;
  const H = 285;
  const M = { l: 68, r: 30, t: 24, b: 48 };
  const pW = W - M.l - M.r;
  const pH = H - M.t - M.b;

  // VGG scale
  const yMin = dataset === 'c10' ? 78 : 54;
  const yMax = dataset === 'c10' ? 94 : 90;
  const sxV = (p) => M.l + ((p - 0.5) / 9.5) * pW;
  const syV = (acc) => M.t + ((yMax - acc) / (yMax - yMin)) * pH;

  // Lesioning scale
  const syL = (v) => M.t + ((130 - v) / 80) * pH;

  return (
    <ChartCard
      takeaway="Higher per-neuron expressivity lets a 3.5× smaller shallow Rational VGG match or exceed deeper ReLU backbones."
      title="Q4 · Parameter Efficiency: Shallow Rational VGG (3.5× Fewer Params) & ResNet-101 Lesioning"
      subtitle="Rigid networks need up to 3.5× more parameters to match rational networks (Table 1), and a single 10-parameter (5,4) rational recovers up to 120% when replacing an entire removed residual block in ResNet-101 (Table 2)."
      tabs={[
        { id: 'vgg', label: 'VGG4 / 6 / 8 Efficiency (Table 1)' },
        { id: 'lesion', label: 'ResNet-101 Block Lesioning (Table 2)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'vgg'
          ? [
              { label: 'Rational Test Acc@1', color: COLORS.cobalt },
              { label: 'LReLU Test Acc@1', color: COLORS.emerald },
              { label: 'Rational Train Acc@1 (dashed)', color: COLORS.cobalt, dashed: true },
              { label: 'LReLU Train Acc@1 (dashed)', color: COLORS.emerald, dashed: true },
            ]
          : [
              { label: 'Original Identity Lesioning (Veit et al.)', color: COLORS.slate },
              { label: 'Replaced by 10-param Rational (Ours)', color: COLORS.cobalt },
            ]
      }
      readout={
        tab === 'vgg' ? (
          <>
            <strong>3.5× Parameter Reduction on CIFAR (Table 1 · ±1σ):</strong> On CIFAR-10, <strong>Rational VGG4</strong> (<code>1.37M</code> params) hits{' '}
            <strong>84.3 ± 0.5%</strong> test accuracy — outperforming rigid <strong>LReLU VGG6</strong> (<code>4.71M</code> params, <code>83.1 ± 0.6%</code>). Likewise, <strong>Rational VGG6</strong> (<code>85.4 ± 0.6%</code>) beats rigid <strong>LReLU VGG8</strong> (<code>9.27M</code> params, <code>85.0 ± 1.0%</code>) at half the size.
          </>
        ) : (
          <>
            <strong>Residual Plasticity in Action (ResNet-101, 44M params · deterministic single-model excision, Table 2):</strong> Replacing a removed residual block with a single <code>10</code>-parameter identity-initialised <code>(5,4)</code> rational surpasses identity lesioning on <strong>4/4</strong> training recoveries (<code>101.1%, 104%, 120%, 91.1%</code>) and <strong>3/4</strong> test recoveries — even when excising <code>10%</code> of the network (<code>L4B2</code>).
          </>
        )
      }
    >
      {tab === 'vgg' ? (
        <div className="jax-rq1-wrap">
          <div className="jax-game-chip-row" style={{ margin: 0 }}>
            <button type="button" className={`jax-game-chip ${dataset === 'c10' ? 'is-active' : ''}`} onClick={() => setDataset('c10')}>
              CIFAR-10 (Top-1 Acc %)
            </button>
            <button type="button" className={`jax-game-chip ${dataset === 'c100' ? 'is-active' : ''}`} onClick={() => setDataset('c100')}>
              CIFAR-100 (Top-1 Acc %)
            </button>
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} className="sci-svg" style={{ touchAction: 'pan-y' }} role="img" aria-label="VGG parameter count versus CIFAR Top-1 accuracy">
            {(dataset === 'c10' ? [80, 84, 88, 92] : [56, 64, 72, 80, 88]).map((y) => (
              <g key={`vy-${y}`}>
                <line x1={M.l} y1={syV(y)} x2={W - M.r} y2={syV(y)} stroke="var(--border)" strokeDasharray="2 3" strokeWidth="0.9" />
                <text x={M.l - 7} y={syV(y) + 4} textAnchor="end" className="sci-axis-tick">{y}%</text>
              </g>
            ))}
            {VGG_EFFICIENCY.map((d) => (
              <g key={`vx-${d.arch}`}>
                <line x1={sxV(d.params)} y1={M.t} x2={sxV(d.params)} y2={H - M.b} stroke="var(--border)" strokeDasharray="2 3" strokeWidth="0.9" />
                <text x={sxV(d.params)} y={H - M.b + 16} textAnchor="middle" className="sci-axis-tick" fontWeight="700">
                  {d.arch} ({d.params}M)
                </text>
              </g>
            ))}

            {/* Curves with ±1σ vertical error whiskers */}
            {[
              { key: dataset === 'c10' ? 'c10TestR' : 'c100TestR', sKey: dataset === 'c10' ? 'c10TestRS' : 'c100TestRS', color: COLORS.cobalt, dashed: false },
              { key: dataset === 'c10' ? 'c10TestL' : 'c100TestL', sKey: dataset === 'c10' ? 'c10TestLS' : 'c100TestLS', color: COLORS.emerald, dashed: false },
              { key: dataset === 'c10' ? 'c10TrainR' : 'c100TrainR', sKey: dataset === 'c10' ? 'c10TrainRS' : 'c100TrainRS', color: COLORS.cobalt, dashed: true },
              { key: dataset === 'c10' ? 'c10TrainL' : 'c100TrainL', sKey: dataset === 'c10' ? 'c10TrainLS' : 'c100TrainLS', color: COLORS.emerald, dashed: true },
            ].map((s) => (
              <g key={s.key}>
                <path
                  d={VGG_EFFICIENCY.map((d, i) => `${i === 0 ? 'M' : 'L'} ${sxV(d.params)} ${syV(d[s.key])}`).join(' ')}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={s.dashed ? 1.7 : 2.8}
                  strokeDasharray={s.dashed ? '5 4' : undefined}
                  opacity={s.dashed ? 0.65 : 1}
                />
                {VGG_EFFICIENCY.map((d) => {
                  const cx = sxV(d.params);
                  const val = d[s.key];
                  const sd = d[s.sKey] || 0;
                  const yHi = syV(val + sd);
                  const yLo = syV(val - sd);
                  return (
                    <g key={`${s.key}-${d.arch}`}>
                      {sd > 0 && (
                        <g stroke={s.color} strokeWidth={s.dashed ? '1.1' : '1.5'} opacity={s.dashed ? 0.6 : 0.88}>
                          <line x1={cx} y1={yHi} x2={cx} y2={yLo} />
                          <line x1={cx - 3.2} y1={yHi} x2={cx + 3.2} y2={yHi} />
                          <line x1={cx - 3.2} y1={yLo} x2={cx + 3.2} y2={yLo} />
                        </g>
                      )}
                      <circle cx={cx} cy={syV(val)} r={s.dashed ? 3.5 : 5} fill={s.color} stroke="var(--bg-elevated)" strokeWidth="1.5" />
                      {!s.dashed && (
                        <text
                          x={d.params > 8 ? cx - 9 : cx + 8}
                          y={syV(val) + (s.color === COLORS.cobalt ? -7 : 13)}
                          textAnchor={d.params > 8 ? 'end' : 'start'}
                          fontSize="9.6"
                          fontFamily="var(--font-mono)"
                          fontWeight="700"
                          fill={s.color}
                        >
                          {val.toFixed(1)}±{sd.toFixed(1)}%
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            ))}

            {/* 3.5x Efficiency Callout Arrow on CIFAR-10 (rendered on top in open gap) */}
            {dataset === 'c10' && (
              <g>
                <line x1={sxV(1.37) + 8} y1={syV(84.3)} x2={sxV(4.71) - 8} y2={syV(83.1)} stroke={COLORS.amber} strokeWidth="2" strokeDasharray="4 3" />
                <rect x={sxV(2.1)} y={syV(82.4) - 8} width="154" height="22" rx="3" fill="var(--bg-elevated)" stroke={COLORS.amber} strokeWidth="1.2" />
                <text x={sxV(2.1) + 77} y={syV(82.4) + 6.5} textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fontWeight="700" fill={COLORS.amber}>
                  3.5× fewer params!
                </text>
              </g>
            )}

            <text x={M.l + pW / 2} y={H - 8} textAnchor="middle" className="sci-axis-label">Network Parameters (Millions)</text>
            <text x={15} y={M.t + pH / 2} textAnchor="middle" transform={`rotate(-90 15 ${M.t + pH / 2})`} className="sci-axis-label">Top-1 Accuracy (%)</text>
          </svg>
        </div>
      ) : (
        <svg viewBox={`0 0 ${W} ${H}`} className="sci-svg" style={{ touchAction: 'pan-y' }} role="img" aria-label="ResNet-101 block lesioning recovery percentages">
          {[60, 80, 100, 120].map((v) => (
            <g key={`ly-${v}`}>
              <line
                x1={M.l}
                y1={syL(v)}
                x2={W - M.r}
                y2={syL(v)}
                stroke={v === 100 ? COLORS.emerald : 'var(--border)'}
                strokeDasharray={v === 100 ? '5 3' : '2 3'}
                strokeWidth={v === 100 ? 1.5 : 0.9}
              />
              <text x={M.l - 7} y={syL(v) + 4} textAnchor="end" className="sci-axis-tick" fill={v === 100 ? COLORS.emerald : undefined}>{v}%</text>
            </g>
          ))}

          {RESNET_LESION.map((d, i) => {
            const gw = pW / 4;
            const gx = M.l + i * gw;
            const bw = 28;
            const mid = gx + gw / 2;
            const bars = [
              { x: mid - bw * 2 - 4, val: d.trainBase, color: COLORS.slate, tag: 'Tr' },
              { x: mid - bw - 2, val: d.trainRat, color: COLORS.cobalt, tag: 'Tr' },
              { x: mid + 4, val: d.testBase, color: '#94a3b8', tag: 'Te' },
              { x: mid + bw + 6, val: d.testRat, color: COLORS.sky, tag: 'Te' },
            ];
            return (
              <g key={d.block}>
                {bars.map((b, bi) => {
                  const yTop = syL(b.val);
                  return (
                    <g key={bi}>
                      <rect x={b.x} y={yTop} width={bw} height={Math.max(2, H - M.b - yTop)} rx="2" fill={b.color} />
                      <text x={b.x + bw / 2} y={yTop - 5} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill={b.color}>
                        {b.val.toFixed(1)}
                      </text>
                    </g>
                  );
                })}
                <text x={mid} y={H - M.b + 16} textAnchor="middle" className="sci-axis-tick" fontWeight="700">
                  {d.block} (−{d.dropped}% params)
                </text>
                <text x={mid - bw - 2} y={H - M.b + 30} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">Train</text>
                <text x={mid + bw + 6} y={H - M.b + 30} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">Test</text>
              </g>
            );
          })}
          <text x={15} y={M.t + pH / 2} textAnchor="middle" transform={`rotate(-90 15 ${M.t + pH / 2})`} className="sci-axis-label">Recovery (% · 100% = full)</text>
        </svg>
      )}
    </ChartCard>
  );
}
