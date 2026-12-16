'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { NUDGE_JAX15_ORDER, NUDGE_JAX15_DATA } from '@/components/charts/nudgeJax15Data';

/* ==========================================================================
   Shared Unified JAXAtari-15 Neurosymbolic Benchmark Table
   Single source of truth embedded across ALL FOUR blog posts:
     • JAXtari  (/blogs/jaxatari-high-throughput-arcade/)
     • SCoBots  (/blogs/scobots-concept-bottlenecks/)
     • NUDGE    (/blogs/nudge-differentiable-logic-policies/)
     • BlendRL  (/blogs/blendrl-neurosymbolic-policy-blending/)
   Always highlights the best score(s) per row in bold and cross-links
   the other three methods' blog posts in both column headers and caption.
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

export function BenchMeanStdCell({ mean, std, suffix = '' }) {
  if (mean == null) return <>—</>;
  return (
    <>
      {fmtBenchVal(mean)}
      <span className="sci-pm">±{fmtBenchStd(std)}</span>
      {suffix}
    </>
  );
}

export function computeBenchmarkSummary() {
  const jax15Ids = NUDGE_JAX15_ORDER.filter((id) => NUDGE_JAX15_DATA[id]?.isJax15);
  const methodKeys = ['random', 'classic', 'neuralMean', 'scobotsMean', 'nudgeMean', 'blendrlMean', 'refOc', 'refPixel'];

  const rows = jax15Ids.map((id) => {
    const g = NUDGE_JAX15_DATA[id];
    const vals = methodKeys.map((k) => g[k]).filter((v) => v != null);
    const lo = Math.min(...vals);
    const hi = Math.max(...vals);
    const span = Math.max(1e-6, hi - lo);
    const norm = {};
    methodKeys.forEach((k) => {
      norm[k] = g[k] != null ? ((g[k] - lo) / span) * 100 : 0;
    });
    return {
      ...g,
      shortName: id === 'montezumarevenge' ? "Montezuma's Rev." : g.name,
      rowBest: hi,
      norm,
    };
  });

  const n = rows.length;
  const meanNorm = {};
  methodKeys.forEach((k) => {
    meanNorm[k] = rows.reduce((acc, r) => acc + r.norm[k], 0) / Math.max(1, n);
  });

  return {
    rows,
    n,
    meanNorm,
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
  const m = summary.meanNorm;
  const hasBlend = summary.rows.some((r) => r.blendrlMean != null);

  return (
    <>
      <strong>Unified JAXAtari-15 Benchmark (3 seeds, ~1M frames vs. 10M refs · bold = best per row):</strong>{' '}
      Plain Neural OC-PPO averages <strong>{m.neuralMean.toFixed(1)}%</strong> normalized return;{' '}
      <strong>SCoBots</strong> climbs to <strong>{m.scobotsMean.toFixed(1)}%</strong> ({summary.scobotsVsNeural}/15 vs. Neural OC);{' '}
      <strong>NUDGE</strong> reaches <strong>{m.nudgeMean.toFixed(1)}%</strong> ({summary.nudgeVsNeural}/15 vs. Neural OC, {summary.nudgeGeOc}/15 ≥ 10M OC);
      {hasBlend ? (
        <>
          {' '}and <strong>BlendRL</strong> achieves <strong>{m.blendrlMean.toFixed(1)}%</strong> ({summary.blendrlVsNeural}/15 vs. Neural OC,{' '}
          {summary.blendrlGeOc}/15 ≥ 10M OC).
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
    const rowVals = [g.random, g.classic, g.neuralMean, g.scobotsMean, g.nudgeMean, g.blendrlMean, g.refOc, g.refPixel].filter(
      (v) => v != null
    );
    const rowBest = rowVals.length ? Math.max(...rowVals) : 0;
    const isBest = (v) => v != null && v >= rowBest - 1e-6;
    const dispName = g.id === 'montezumarevenge' ? "Montezuma's Rev." : g.name;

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
          <span style={{ color: 'var(--text-subtle)', fontSize: '0.62rem', fontFamily: 'var(--font-mono)' }}>
            ({g.nClauses})
          </span>
        </td>
        <td className={`num muted ${isBest(g.random) ? 'is-best' : ''}`}>{fmtBenchVal(g.random)}</td>
        <td className={`num ${isBest(g.classic) ? 'is-best' : ''}`} style={{ color: COLORS.violet }}>
          {fmtBenchVal(g.classic)}
          {isSkiing ? '†' : ''}
        </td>
        <td className={`num ${isBest(g.neuralMean) ? 'is-best' : ''}`} style={{ color: COLORS.orange }}>
          <BenchMeanStdCell mean={g.neuralMean} std={g.neuralStd} />
        </td>
        <td className={`num ${isBest(g.scobotsMean) ? 'is-best' : ''}`} style={{ color: COLORS.emerald }}>
          <BenchMeanStdCell mean={g.scobotsMean} std={g.scobotsStd} suffix={isSkiing ? '†' : ''} />
        </td>
        <td className={`num ${isBest(g.nudgeMean) ? 'is-best' : ''}`} style={{ color: COLORS.cobalt }}>
          <BenchMeanStdCell mean={g.nudgeMean} std={g.nudgeStd} suffix={isSkiing ? '†' : ''} />
        </td>
        {hasBlend && (
          <td className={`num ${isBest(g.blendrlMean) ? 'is-best' : ''}`} style={{ color: COLORS.pink }}>
            <BenchMeanStdCell mean={g.blendrlMean} std={g.blendrlStd} suffix={isSkiing ? '†' : ''} />
          </td>
        )}
        <td className={`num ${isBest(g.refOc) ? 'is-best' : ''}`} style={{ color: COLORS.teal }}>
          {fmtBenchVal(g.refOc)}
        </td>
        <td
          className={`num ${isBest(g.refPixel) ? 'is-best' : ''}`}
          style={{ color: isBest(g.refPixel) ? 'var(--text)' : 'var(--text-subtle)' }}
        >
          {fmtBenchVal(g.refPixel)}
        </td>
      </tr>
    );
  };

  const meanNormBest = Math.max(
    summary.meanNorm.random,
    summary.meanNorm.classic,
    summary.meanNorm.neuralMean,
    summary.meanNorm.scobotsMean,
    summary.meanNorm.nudgeMean,
    hasBlend ? summary.meanNorm.blendrlMean : -1,
    summary.meanNorm.refOc,
    summary.meanNorm.refPixel
  );

  return (
    <>
      <div className="jax-table-wrap" style={{ padding: 0 }}>
        <table className="jax-parity-table is-dense is-nine-col">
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
            </tr>
          </thead>
          <tbody>
            {summary.rows.map((g) => renderRow(g, false))}
            {showMeanRow && (
              <tr style={{ borderTop: '2px solid var(--border-strong)', background: 'var(--bg-subtle)' }}>
                <td>
                  <strong>Mean Norm. (15)</strong>
                </td>
                <td className="num muted">{summary.meanNorm.random.toFixed(1)}%</td>
                <td className="num" style={{ color: COLORS.violet }}>
                  {summary.meanNorm.classic.toFixed(1)}%
                </td>
                <td className="num" style={{ color: COLORS.orange }}>
                  {summary.meanNorm.neuralMean.toFixed(1)}%
                </td>
                <td className="num" style={{ color: COLORS.emerald }}>
                  {summary.meanNorm.scobotsMean.toFixed(1)}%
                </td>
                <td className="num" style={{ color: COLORS.cobalt }}>
                  {summary.meanNorm.nudgeMean.toFixed(1)}%
                </td>
                {hasBlend && (
                  <td
                    className={`num ${summary.meanNorm.blendrlMean >= meanNormBest - 0.05 ? 'is-best' : ''}`}
                    style={{ color: COLORS.pink, fontWeight: 700 }}
                  >
                    {summary.meanNorm.blendrlMean.toFixed(1)}%
                  </td>
                )}
                <td className="num" style={{ color: COLORS.teal }}>
                  {summary.meanNorm.refOc.toFixed(1)}%
                </td>
                <td
                  className={`num ${summary.meanNorm.refPixel >= meanNormBest - 0.05 ? 'is-best' : ''}`}
                  style={{ color: COLORS.rose }}
                >
                  {summary.meanNorm.refPixel.toFixed(1)}%
                </td>
              </tr>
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
        <strong>Bold</strong> = best score per row. <strong>Neural OC</strong>, <strong>SCoBots</strong> (relational concept bottleneck <code>2×64</code> PPO),{' '}
        <strong>NUDGE</strong> (differentiable FOL), and <strong>BlendRL</strong> (symbolic logic + neural reactive mixture) all run on{' '}
        <code>ObjectCentricWrapper</code> (3 seeds, CPU; training-only reward shaping used on Montezuma and BlendRL Kangaroo/Seaquest/Frostbite — full formulas in the{' '}
        <Link href="/blogs/blendrl-neurosymbolic-policy-blending/#appendix-reward-shaping">
          <strong>Reward Shaping Appendix</strong>
        </Link>
        ; all evaluations report 100% unmodified sparse Atari scores).{' '}
        <strong>†Skiing (<code>jax_skiing.py#L882</code>):</strong> unmodified end-penalty charges <code>−500</code> per <em>passed</em> gate (Classic passes 20/20 gates, true ALE <strong>−3,830</strong>).{' '}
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
    <figure className="sci-chart-card">
      <div className="sci-chart-header">
        <div className="sci-chart-title-row">
          <div>
            <div className="sci-chart-title">{titleMap[currentPost] || titleMap.jaxatari}</div>
            <div className="sci-chart-subtitle">
              All pure-JAX neurosymbolic and matched neural baselines evaluated on the identical 15-game JAXAtari-15 suite (~1M frames, 3 seeds on CPU) alongside published 10M-step JAXtari references. Best score(s) per row in bold.
            </div>
          </div>
        </div>
      </div>
      <div className="sci-chart-stage">
        <div className="jax-rq1-wrap">
          <NeurosymbolicBenchmarkTable currentPost={currentPost} showMeanRow />
        </div>
      </div>
      <div className="sci-chart-readout">
        <SharedBenchmarkCaption currentPost={currentPost} />
      </div>
    </figure>
  );
}
