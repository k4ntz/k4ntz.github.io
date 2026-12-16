'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { NUDGE_JAX15_ORDER, NUDGE_JAX15_DATA } from '@/components/charts/nudgeJax15Data';
import {
  getAtariBaseline,
  toHumanNormalizedScore,
  toHumanNormalizedStd,
  computeMedian,
} from '@/components/charts/atariHumanScores';

/* ==========================================================================
   Shared Unified JAXAtari-15 Neurosymbolic Benchmark Table
   Single source of truth embedded across ALL FOUR blog posts:
     • JAXtari  (/blogs/jaxatari-high-throughput-arcade/)
     • SCoBots  (/blogs/scobots-concept-bottlenecks/)
     • NUDGE    (/blogs/nudge-differentiable-logic-policies/)
     • BlendRL  (/blogs/blendrl-neurosymbolic-policy-blending/)
   Default view: Atari-57 Human-Normalized Scores (HNS %; DeepMind dqn_zoo /
   Agent57 baselines stored in content/data/atari_human_scores.json).
   Toggle button switches back to Raw Atari Returns (+ extra Human column).
   ========================================================================== */

const COLORS = {
  cobalt: '#2563eb',
  emerald: '#059669',
  amber: '#d97706',
  orange: '#ea580c',
  violet: '#7c3aed',
  teal: '#0d9488',
  rose: '#e11d48',
  pink: '#c026d3',
  slate: '#64748b',
};

export const BENCHMARK_POSTS = {
  jaxatari: { id: 'jaxatari', label: 'JAXtari', fullLabel: 'JAXtari (NeurIPS 2026)', href: '/blogs/jaxatari-high-throughput-arcade/' },
  scobots: { id: 'scobots', label: 'SCoBots', fullLabel: 'SCoBots (NeurIPS 2024)', href: '/blogs/scobots-concept-bottlenecks/' },
  nudge: { id: 'nudge', label: 'NUDGE', fullLabel: 'NUDGE (NeurIPS 2023)', href: '/blogs/nudge-differentiable-logic-policies/' },
  blendrl: { id: 'blendrl', label: 'BlendRL', fullLabel: 'BlendRL (ICLR 2025)', href: '/blogs/blendrl-neurosymbolic-policy-blending/' },
};

export function fmtBenchVal(v) {
  if (v == null) return '—';
  const sign = v < 0 ? '−' : '';
  const abs = Math.abs(v);
  if (abs >= 1000) return `${sign}${Math.round(abs).toLocaleString('en-US')}`;
  if (abs >= 100) return `${sign}${Math.round(abs)}`;
  return `${sign}${abs.toFixed(1)}`;
}

export function fmtBenchStd(s) {
  if (s == null) return '';
  const abs = Math.abs(s);
  if (abs >= 100) return `${Math.round(abs).toLocaleString('en-US')}`;
  if (abs >= 10) return `${Math.round(abs)}`;
  return abs.toFixed(1);
}

export function fmtHnsVal(v) {
  if (v == null) return '—';
  const sign = v < 0 ? '−' : '';
  const abs = Math.abs(v);
  if (abs >= 1000) return `${sign}${Math.round(abs).toLocaleString('en-US')}%`;
  if (abs >= 100) return `${sign}${Math.round(abs)}%`;
  return `${sign}${abs.toFixed(1)}%`;
}

export function BenchMeanStdCell({ mean, std, suffix = '', isHns = false }) {
  if (mean == null) return <>—</>;
  const mainStr = isHns ? fmtHnsVal(mean) : fmtBenchVal(mean);
  const hasStd = std != null && Number.isFinite(std);
  return (
    <>
      {mainStr}
      {hasStd && <span className="sci-pm">±{fmtBenchStd(std)}</span>}
      {suffix}
    </>
  );
}

export function computeBenchmarkSummary() {
  const jax15Ids = NUDGE_JAX15_ORDER.filter((id) => NUDGE_JAX15_DATA[id]?.isJax15);
  const methodKeys = ['random', 'classic', 'neuralMean', 'scobotsMean', 'nudgeMean', 'blendrlMean', 'refOc', 'refPixel'];

  const rows = jax15Ids.map((id) => {
    const g = NUDGE_JAX15_DATA[id];
    const baseline = getAtariBaseline(id);
    const vals = methodKeys.map((k) => g[k]).filter((v) => v != null);
    const lo = Math.min(...vals);
    const hi = Math.max(...vals);
    const span = Math.max(1e-6, hi - lo);
    const norm = {};
    const hns = {};
    methodKeys.forEach((k) => {
      norm[k] = g[k] != null ? ((g[k] - lo) / span) * 100 : 0;
      hns[k] = g[k] != null ? toHumanNormalizedScore(id, g[k]) : null;
    });
    return {
      ...g,
      shortName: id === 'montezumarevenge' ? "Montezuma's Rev." : g.name,
      humanScore: baseline ? baseline.human : null,
      aleRandom: baseline ? baseline.random : null,
      rowBest: hi,
      norm,
      hns,
    };
  });

  const n = rows.length;
  const meanNorm = {};
  const meanHns = {};
  const medianHns = {};
  methodKeys.forEach((k) => {
    meanNorm[k] = rows.reduce((acc, r) => acc + r.norm[k], 0) / Math.max(1, n);
    const hnsVals = rows.map((r) => r.hns[k]).filter((v) => v != null);
    meanHns[k] = hnsVals.length ? hnsVals.reduce((acc, v) => acc + v, 0) / hnsVals.length : 0;
    medianHns[k] = computeMedian(hnsVals);
  });

  return {
    rows,
    n,
    meanNorm,
    meanHns,
    medianHns,
    nudgeVsNeural: rows.filter((r) => r.nudgeMean > r.neuralMean).length,
    nudgeGeScobots: rows.filter((r) => r.scobotsMean != null && r.nudgeMean >= r.scobotsMean).length,
    nudgeGeOc: rows.filter((r) => r.refOc != null && r.nudgeMean >= r.refOc).length,
    scobotsVsNeural: rows.filter((r) => r.scobotsMean != null && r.scobotsMean > r.neuralMean).length,
    scobotsGeOc: rows.filter((r) => r.scobotsMean != null && r.refOc != null && r.scobotsMean >= r.refOc).length,
    blendrlVsNeural: rows.filter((r) => r.blendrlMean != null && r.blendrlMean > r.neuralMean).length,
    blendrlGeScobots: rows.filter((r) => r.blendrlMean != null && r.scobotsMean != null && r.blendrlMean >= r.scobotsMean).length,
    blendrlGeNudge: rows.filter((r) => r.blendrlMean != null && r.blendrlMean >= r.nudgeMean - Math.abs(r.nudgeMean) * 0.01).length,
    blendrlGeOc: rows.filter((r) => r.blendrlMean != null && r.refOc != null && r.blendrlMean >= r.refOc).length,
  };
}

export function CrossPostLinks({ currentPost = 'jaxatari' }) {
  const others = ['jaxatari', 'scobots', 'nudge', 'blendrl']
    .filter((id) => id !== currentPost)
    .map((id) => BENCHMARK_POSTS[id]);
  return (
    <>
      {others.map((p, idx) => (
        <React.Fragment key={p.id}>
          {idx > 0 && (idx === others.length - 1 ? ', and ' : ', ')}
          <Link href={p.href}>
            <strong>{p.label}</strong>
          </Link>
        </React.Fragment>
      ))}
    </>
  );
}

export function SharedBenchmarkCaption({ currentPost = 'jaxatari', includeClickHint = false }) {
  const summary = useMemo(() => computeBenchmarkSummary(), []);
  const med = summary.medianHns;
  const avg = summary.meanHns;
  const hasBlend = summary.rows.some((r) => r.blendrlMean != null);

  return (
    <>
      <strong>Unified JAXAtari-15 Benchmark (Atari-57 Human-Normalized % · 3 seeds, ~1M vs. 10M refs · bold = best per row):</strong>{' '}
      Plain Neural OC-PPO sits at <strong>{med.neuralMean.toFixed(1)}%</strong> median HNS ({avg.neuralMean.toFixed(1)}% mean);{' '}
      <strong>SCoBots</strong> climbs to <strong>{med.scobotsMean.toFixed(1)}%</strong> median ({avg.scobotsMean.toFixed(1)}% mean, {summary.scobotsVsNeural}/15 vs. Neural OC);{' '}
      <strong>NUDGE</strong> hits <strong>{med.nudgeMean.toFixed(1)}%</strong> median ({avg.nudgeMean.toFixed(1)}% mean, {summary.nudgeGeOc}/15 ≥ 10M OC);
      {hasBlend ? (
        <>
          {' '}and <strong>BlendRL</strong> achieves <strong>{med.blendrlMean.toFixed(1)}%</strong> median HNS (<strong>#1 overall</strong>, ahead of 10M Pixel-PPO at{' '}
          {med.refPixel.toFixed(1)}%, and {avg.blendrlMean.toFixed(1)}% mean HNS).
        </>
      ) : (
        '.'
      )}{' '}
      Explore the companion deep dives: <CrossPostLinks currentPost={currentPost} />.
      {includeClickHint ? ' Click any row to inspect ±1σ curves & Prolog clauses.' : ''}
    </>
  );
}

export function NeurosymbolicBenchmarkTable({
  currentPost = 'jaxatari',
  activeGame = null,
  onSelectGame = null,
  onHoverGame = null,
  showMeanRow = true,
  includeAsterix = false,
}) {
  const [scaleMode, setScaleMode] = useState('hns'); // 'hns' (default) | 'raw'
  const isHns = scaleMode === 'hns';

  const summary = useMemo(() => computeBenchmarkSummary(), []);
  const asterix = includeAsterix ? NUDGE_JAX15_DATA.asterix : null;
  const hasBlend = summary.rows.some((r) => r.blendrlMean != null);

  const renderMethodHeader = (postId, color) => {
    const p = BENCHMARK_POSTS[postId];
    if (currentPost === postId) {
      return (
        <span style={{ color, fontWeight: 800, borderBottom: `2px solid ${color}`, paddingBottom: '1px' }}>
          {p.label}
        </span>
      );
    }
    return (
      <Link
        href={p.href}
        style={{ color, textDecoration: 'none', borderBottom: '1px dotted currentColor' }}
        title={`Read the ${p.fullLabel} summary`}
      >
        {p.label} ↗
      </Link>
    );
  };

  const renderRow = (g, isExtra = false) => {
    const isSel = activeGame === g.id;
    const isSkiing = g.id === 'skiing';
    const baseline = getAtariBaseline(g.id);
    const val = (raw) => (raw == null ? null : isHns ? toHumanNormalizedScore(g.id, raw) : raw);
    const stdVal = (rawStd) => (rawStd == null ? null : isHns ? toHumanNormalizedStd(g.id, rawStd) : rawStd);

    const vRandom = val(g.random);
    const vClassic = val(g.classic);
    const vNeural = val(g.neuralMean);
    const vScobots = val(g.scobotsMean);
    const vNudge = val(g.nudgeMean);
    const vBlend = val(g.blendrlMean);
    const vRefOc = val(g.refOc);
    const vRefPix = val(g.refPixel);

    // Best is always computed across the evaluated agent methods (Human is reference only)
    const agentVals = [vRandom, vClassic, vNeural, vScobots, vNudge, vBlend, vRefOc, vRefPix].filter((v) => v != null);
    const rowBest = agentVals.length ? Math.max(...agentVals) : 0;
    const isBest = (v) => v != null && v >= rowBest - 1e-6;
    const dispName = g.id === 'montezumarevenge' ? "Montezuma's Rev." : g.name;
    const fmtSingle = (v) => (isHns ? fmtHnsVal(v) : fmtBenchVal(v));

    return (
      <tr
        key={g.id}
        className={isSel ? 'is-selected' : ''}
        style={{
          cursor: onSelectGame ? 'pointer' : undefined,
          borderTop: isExtra ? '2px solid var(--border-strong)' : undefined,
        }}
        onMouseEnter={onHoverGame ? () => onHoverGame(g.id) : undefined}
        onClick={onSelectGame ? () => onSelectGame(g.id) : undefined}
        title={onSelectGame ? `Click to inspect ${g.name}` : undefined}
      >
        <td>
          <strong>{dispName}</strong>{' '}
          <span style={{ color: 'var(--text-subtle)', fontSize: '0.6rem', fontFamily: 'var(--font-mono)' }}>
            ({g.nClauses})
          </span>
        </td>
        <td className={`num muted ${isBest(vRandom) ? 'is-best' : ''}`}>{fmtSingle(vRandom)}</td>
        <td className={`num ${isBest(vClassic) ? 'is-best' : ''}`} style={{ color: COLORS.violet }}>
          {fmtSingle(vClassic)}
          {isSkiing ? '†' : ''}
        </td>
        <td className={`num ${isBest(vNeural) ? 'is-best' : ''}`} style={{ color: COLORS.orange }}>
          <BenchMeanStdCell mean={vNeural} std={stdVal(g.neuralStd)} isHns={isHns} />
        </td>
        <td className={`num ${isBest(vScobots) ? 'is-best' : ''}`} style={{ color: COLORS.emerald }}>
          <BenchMeanStdCell mean={vScobots} std={stdVal(g.scobotsStd)} suffix={isSkiing ? '†' : ''} isHns={isHns} />
        </td>
        <td className={`num ${isBest(vNudge) ? 'is-best' : ''}`} style={{ color: COLORS.cobalt }}>
          <BenchMeanStdCell mean={vNudge} std={stdVal(g.nudgeStd)} suffix={isSkiing ? '†' : ''} isHns={isHns} />
        </td>
        {hasBlend && (
          <td className={`num ${isBest(vBlend) ? 'is-best' : ''}`} style={{ color: COLORS.pink }}>
            <BenchMeanStdCell mean={vBlend} std={stdVal(g.blendrlStd)} suffix={isSkiing ? '†' : ''} isHns={isHns} />
          </td>
        )}
        <td className={`num ${isBest(vRefOc) ? 'is-best' : ''}`} style={{ color: COLORS.teal }}>
          {fmtSingle(vRefOc)}
        </td>
        <td
          className={`num ${isBest(vRefPix) ? 'is-best' : ''}`}
          style={{ color: isBest(vRefPix) ? 'var(--text)' : 'var(--text-subtle)' }}
        >
          {fmtSingle(vRefPix)}
        </td>
        {!isHns && (
          <td className="num is-human-col" title="Atari-57 canonical professional human score (DeepMind dqn_zoo / Agent57)">
            {baseline ? fmtBenchVal(baseline.human) : '—'}
          </td>
        )}
      </tr>
    );
  };

  const medKeys = ['random', 'classic', 'neuralMean', 'scobotsMean', 'nudgeMean', ...(hasBlend ? ['blendrlMean'] : []), 'refOc', 'refPixel'];
  const bestMedHns = Math.max(...medKeys.map((k) => summary.medianHns[k]));
  const bestMeanHns = Math.max(...medKeys.map((k) => summary.meanHns[k]));

  return (
    <>
      {/* Scale Toggle Toolbar: Human-Normalized (%) by default <-> Raw Scores (+ Human) */}
      <div className="jax-table-toolbar">
        <span className="jax-table-toolbar-meta">
          {isHns ? (
            <>
              <strong>Atari-57 Human-Normalized Scores (%)</strong> · <code>0%</code> = ALE Random, <code>100%</code> = Human
            </>
          ) : (
            <>
              <strong>Raw Atari Returns</strong> · with canonical Atari-57 <code>Human</code> baseline column
            </>
          )}
        </span>
        <div className="jax-scale-toggle" role="group" aria-label="Score display scale">
          <button
            type="button"
            className={`jax-scale-btn ${isHns ? 'is-active' : ''}`}
            onClick={() => setScaleMode('hns')}
          >
            Human-Normalized (%)
          </button>
          <button
            type="button"
            className={`jax-scale-btn ${!isHns ? 'is-active' : ''}`}
            onClick={() => setScaleMode('raw')}
          >
            Raw Scores (+ Human)
          </button>
        </div>
      </div>

      <div className="jax-table-wrap" style={{ padding: 0 }}>
        <table className={`jax-parity-table is-dense ${isHns ? 'is-nine-col' : 'is-ten-col'}`}>
          <thead>
            <tr>
              <th>Game (Cl)</th>
              <th className="num">Rand</th>
              <th className="num">Classic</th>
              <th className="num">Neural OC</th>
              <th className="num">{renderMethodHeader('scobots', COLORS.emerald)}</th>
              <th className="num">{renderMethodHeader('nudge', COLORS.cobalt)}</th>
              {hasBlend && <th className="num">{renderMethodHeader('blendrl', COLORS.pink)}</th>}
              <th className="num">10M OC</th>
              <th className="num">10M Pix</th>
              {!isHns && <th className="num is-human-col">Human</th>}
            </tr>
          </thead>
          <tbody>
            {summary.rows.map((g) => renderRow(g, false))}
            {showMeanRow && (
              <>
                <tr style={{ borderTop: '2px solid var(--border-strong)', background: 'var(--bg-subtle)' }}>
                  <td>
                    <strong>Median HNS (15)</strong>
                  </td>
                  <td className="num muted">{fmtHnsVal(summary.medianHns.random)}</td>
                  <td className={`num ${summary.medianHns.classic >= bestMedHns - 0.05 ? 'is-best' : ''}`} style={{ color: COLORS.violet }}>
                    {fmtHnsVal(summary.medianHns.classic)}
                  </td>
                  <td className={`num ${summary.medianHns.neuralMean >= bestMedHns - 0.05 ? 'is-best' : ''}`} style={{ color: COLORS.orange }}>
                    {fmtHnsVal(summary.medianHns.neuralMean)}
                  </td>
                  <td className={`num ${summary.medianHns.scobotsMean >= bestMedHns - 0.05 ? 'is-best' : ''}`} style={{ color: COLORS.emerald }}>
                    {fmtHnsVal(summary.medianHns.scobotsMean)}
                  </td>
                  <td className={`num ${summary.medianHns.nudgeMean >= bestMedHns - 0.05 ? 'is-best' : ''}`} style={{ color: COLORS.cobalt }}>
                    {fmtHnsVal(summary.medianHns.nudgeMean)}
                  </td>
                  {hasBlend && (
                    <td
                      className={`num ${summary.medianHns.blendrlMean >= bestMedHns - 0.05 ? 'is-best' : ''}`}
                      style={{ color: COLORS.pink, fontWeight: 700 }}
                    >
                      {fmtHnsVal(summary.medianHns.blendrlMean)}
                    </td>
                  )}
                  <td className={`num ${summary.medianHns.refOc >= bestMedHns - 0.05 ? 'is-best' : ''}`} style={{ color: COLORS.teal }}>
                    {fmtHnsVal(summary.medianHns.refOc)}
                  </td>
                  <td className={`num ${summary.medianHns.refPixel >= bestMedHns - 0.05 ? 'is-best' : ''}`} style={{ color: COLORS.rose }}>
                    {fmtHnsVal(summary.medianHns.refPixel)}
                  </td>
                  {!isHns && <td className="num is-human-col">100%</td>}
                </tr>
                <tr style={{ background: 'var(--bg-subtle)' }}>
                  <td>
                    <strong>Mean HNS (15)</strong>
                  </td>
                  <td className="num muted">{fmtHnsVal(summary.meanHns.random)}</td>
                  <td className={`num ${summary.meanHns.classic >= bestMeanHns - 0.05 ? 'is-best' : ''}`} style={{ color: COLORS.violet }}>
                    {fmtHnsVal(summary.meanHns.classic)}
                  </td>
                  <td className={`num ${summary.meanHns.neuralMean >= bestMeanHns - 0.05 ? 'is-best' : ''}`} style={{ color: COLORS.orange }}>
                    {fmtHnsVal(summary.meanHns.neuralMean)}
                  </td>
                  <td className={`num ${summary.meanHns.scobotsMean >= bestMeanHns - 0.05 ? 'is-best' : ''}`} style={{ color: COLORS.emerald }}>
                    {fmtHnsVal(summary.meanHns.scobotsMean)}
                  </td>
                  <td className={`num ${summary.meanHns.nudgeMean >= bestMeanHns - 0.05 ? 'is-best' : ''}`} style={{ color: COLORS.cobalt }}>
                    {fmtHnsVal(summary.meanHns.nudgeMean)}
                  </td>
                  {hasBlend && (
                    <td
                      className={`num ${summary.meanHns.blendrlMean >= bestMeanHns - 0.05 ? 'is-best' : ''}`}
                      style={{ color: COLORS.pink, fontWeight: 700 }}
                    >
                      {fmtHnsVal(summary.meanHns.blendrlMean)}
                    </td>
                  )}
                  <td className={`num ${summary.meanHns.refOc >= bestMeanHns - 0.05 ? 'is-best' : ''}`} style={{ color: COLORS.teal }}>
                    {fmtHnsVal(summary.meanHns.refOc)}
                  </td>
                  <td className={`num ${summary.meanHns.refPixel >= bestMeanHns - 0.05 ? 'is-best' : ''}`} style={{ color: COLORS.rose }}>
                    {fmtHnsVal(summary.meanHns.refPixel)}
                  </td>
                  {!isHns && <td className="num is-human-col">100%</td>}
                </tr>
              </>
            )}
            {asterix && renderRow(asterix, true)}
          </tbody>
        </table>
      </div>

      <div
        style={{
          fontSize: '0.72rem',
          lineHeight: 1.48,
          color: 'var(--text-muted)',
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
          borderRadius: '3px',
          padding: '0.45rem 0.65rem',
        }}
      >
        <strong>Bold</strong> = best agent score per row. <strong>Human-Normalized Score (HNS)</strong> uses canonical{' '}
        <strong>Atari-57</strong> baselines from Google DeepMind’s <code>dqn_zoo/atari_data.py</code> (Agent57 / RLiable;{' '}
        <code>HNS = 100 × (score − random_ALE) / (human − random_ALE)</code>; full 57-game reference stored in{' '}
        <code>atari_human_scores.json</code>). <strong>Neural OC</strong>, <strong>SCoBots</strong>, <strong>NUDGE</strong>,
        and <strong>BlendRL</strong> run on <code>ObjectCentricWrapper</code> (3 seeds, CPU; training-only reward shaping used
        on Montezuma and BlendRL Kangaroo/Seaquest/Frostbite — full formulas in the{' '}
        <Link href="/blogs/blendrl-neurosymbolic-policy-blending/#appendix-reward-shaping">
          <strong>Reward Shaping Appendix</strong>
        </Link>
        ; all evaluations report 100% unmodified sparse Atari scores).{' '}
        <strong>†Skiing (<code>jax_skiing.py#L882</code>):</strong> unmodified end-penalty charges <code>−500</code> per{' '}
        <em>passed</em> gate (Classic passes 20/20 gates, true ALE <strong>−3,830</strong> / 104% HNS).{' '}
        {includeAsterix && (
          <>
            <strong>*Asterix:</strong> original NUDGE paper game (2.46M pure-JAX frames).{' '}
          </>
        )}
        Compare in full: <CrossPostLinks currentPost={currentPost} />.
      </div>
    </>
  );
}

export function SharedNeurosymbolicBenchmarkCard({ currentPost = 'scobots' }) {
  const titleMap = {
    jaxatari: 'Unified JAXAtari-15 Benchmark · SCoBots, NUDGE & BlendRL vs. Neural Baselines',
    scobots: 'Cross-Method JAXAtari-15 Benchmark · SCoBots vs. NUDGE, BlendRL & Neural Baselines',
    nudge: 'Unified JAXAtari-15 Benchmark · NUDGE vs. SCoBots, BlendRL & Neural Baselines',
    blendrl: 'Unified JAXAtari-15 Benchmark · BlendRL vs. NUDGE, SCoBots & Neural Baselines',
  };

  return (
    <div className="sci-chart-card">
      <div className="sci-chart-head">
        <div className="sci-chart-title">{titleMap[currentPost] || titleMap.jaxatari}</div>
        <div className="sci-chart-subtitle">
          Every method evaluated on the exact same 15 JAXAtari games (3 seeds, ~1M pure-JAX frames on CPU vs. 10M-step JAXAtari references). Default shows Atari-57 Human-Normalized Scores (%); switch to Raw Scores to inspect unscaled returns alongside canonical Human baselines.
        </div>
      </div>
      <div className="sci-chart-body">
        <div className="jax-rq1-wrap">
          <NeurosymbolicBenchmarkTable currentPost={currentPost} showMeanRow />
        </div>
      </div>
      <div className="sci-chart-readout">
        <SharedBenchmarkCaption currentPost={currentPost} />
      </div>
    </div>
  );
}
