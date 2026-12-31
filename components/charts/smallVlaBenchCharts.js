'use client';

import React, { useState } from 'react';
import {
  BENCH_MODELS,
  BENCH_CORRELATIONS,
  BENCH_MATRIX_7X19,
  BENCH_PI0_BLIND_SUITES,
  BENCH_PI05_QUANTILES,
  BENCH_CHUNKING_6MODELS,
  BENCH_HARDWARE_7MODELS,
  BENCH_MW_FINAL,
  BENCH_STOPGRAD,
  BENCH_STATEDROP,
  BENCH_XVLA_CONTROLS,
} from '@/components/charts/smallVlaBenchData';

/* ==========================================================================
   Helpers & Theme-Safe Swiss Editorial Palette
   ========================================================================== */

function modelColor(m) {
  return m.id === 'pi05' ? 'var(--text)' : m.color;
}

function getCell(mid, cond) {
  return (BENCH_MATRIX_7X19[mid] && BENCH_MATRIX_7X19[mid][cond]) || null;
}

function getSr(mid, cond) {
  const c = getCell(mid, cond);
  return c ? c.sr_pct : 0;
}

function getDelta(mid, cond) {
  const c = getCell(mid, cond);
  if (!c) return 0;
  if (typeof c.delta_pp === 'number') return c.delta_pp;
  return Number((c.sr_pct - getSr(mid, 'nominal')).toFixed(1));
}

function fmtSigned(v) {
  return `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)} pp`;
}

/* Nature-style continuous muted sequential alarm fill (0 -> 80+ %) */
function alarmFill(val) {
  const t = Math.max(0, Math.min(1, val / 80));
  if (t < 0.08) return 'var(--bg-subtle)';
  if (t < 0.35) return '#fde68a';
  if (t < 0.65) return '#f97316';
  return '#b91c1c';
}

function alarmTextColor(val) {
  const t = Math.max(0, Math.min(1, val / 80));
  if (t < 0.08) return 'var(--text-muted)';
  if (t >= 0.56) return '#ffffff';
  return '#111827';
}

const MW_TASKS = [
  { id: 'button-press-v3', label: 'Button Press' },
  { id: 'drawer-open-v3', label: 'Drawer Open' },
  { id: 'push-v3', label: 'Push' },
  { id: 'pick-place-v3', label: 'Pick & Place' },
];

function getMwBudgetMean(modelId, nDemos) {
  const vals = MW_TASKS.map((t) => {
    const row = BENCH_MW_FINAL[t.id][modelId].find((r) => r.nDemos === nDemos);
    return row ? row.sr : 0;
  });
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}

/* ==========================================================================
   Shared Swiss Editorial Card Shell
   ========================================================================== */

function BenchCard({
  chartId,
  title,
  subtitle,
  takeawayLead,
  takeaway,
  tabs,
  activeTab,
  onTabChange,
  readout,
  footerNote,
  children,
}) {
  return (
    <figure className="sci-chart-card vla-bench-card" data-chart-id={chartId}>
      <div className="sci-chart-header">
        <div className="sci-chart-title-row">
          <div>
            <figcaption className="sci-chart-title">{title}</figcaption>
            {subtitle && <p className="sci-chart-subtitle">{subtitle}</p>}
          </div>
          {tabs && tabs.length > 0 && (
            <div className="sci-chart-tabs" role="tablist" aria-label={`${title} views`}>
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
        {(takeawayLead || takeaway) && (
          <div className="sci-chart-takeaway">
            <span className="sci-chart-takeaway-label">Takeaway</span>
            <span>
              {takeawayLead && <strong>{takeawayLead}</strong>}
              {takeawayLead && takeaway ? ' ' : ''}
              {takeaway}
            </span>
          </div>
        )}
        {children}
      </div>

      {readout && <div className="sci-chart-readout">{readout}</div>}
      {footerNote && <div className="sci-chart-footer-note">{footerNote}</div>}
    </figure>
  );
}

/* ==========================================================================
   Figure 1 (Intro Teaser) · Nature-Style Interactive Counterfactual Fingerprint
   ========================================================================== */

export function SmallVlaBenchFig1() {
  const [sortMode, setSortMode] = useState('scale');
  const [selectedId, setSelectedId] = useState('pi0');

  const regimeOrder = { bypass: 0, blind: 1, verbatim: 2 };
  const rows =
    sortMode === 'regime'
      ? [...BENCH_MODELS].sort((a, b) => regimeOrder[a.regimeGroup] - regimeOrder[b.regimeGroup])
      : BENCH_MODELS;

  const activeModel = BENCH_MODELS.find((m) => m.id === selectedId) || BENCH_MODELS[0];
  const aNom = getCell(activeModel.id, 'nominal');
  const aNull = getCell(activeModel.id, 'null_prompt');
  const aBlind = getCell(activeModel.id, 'mask_both');
  const aPara = getCell(activeModel.id, 'paraphrase');
  const aJit = getCell(activeModel.id, 'pose_jitter');

  // SVG coordinates (960 x 390)
  const W = 960;
  const H = 392;
  const topY = 58;
  const rowH = 40;
  const labelW = 148;
  const barX0 = 156;
  const barW = 166;
  const hmX0 = 344;
  const colW = 104;
  const colGap = 4;
  const regX0 = hmX0 + 4 * (colW + colGap) + 16;

  return (
    <BenchCard
      chartId="small-vla-bench-fig1"
      title="Figure 1 · Leaderboard Parity Hides Three Incompatible Shortcut Regimes"
      subtitle="Click or hover any of the seven VLAs to inspect its exact counterfactual alarms. Toggle sorting to group models by parameter scale or by shortcut regime."
      takeawayLead="Near-identical benchmark scores hide three incompatible shortcut regimes across seven pretrained VLAs."
      takeaway="Every evaluated checkpoint looks solved on standard LIBERO, yet fails at least one basic modality audit—falling into prompt-bypassers, a blind text-and-proprioception replayer, or verbatim matchers."
      tabs={[
        { id: 'scale', label: 'By Scale (450M → 4.1B)' },
        { id: 'regime', label: 'Group by Shortcut Regime' },
      ]}
      activeTab={sortMode}
      onTabChange={setSortMode}
      readout={
        <span>
          <strong>{activeModel.display}</strong> ({activeModel.backbone} · {activeModel.head}) — Nominal{' '}
          <strong>{aNom.sr_pct.toFixed(1)}%</strong> [{aNom.ci_low_pct.toFixed(1)}, {aNom.ci_high_pct.toFixed(1)}]% ·{' '}
          Ignores Text (null): <strong>{aNull.sr_pct.toFixed(1)}%</strong> ·{' '}
          Blind (both cams off): <strong>{aBlind.sr_pct.toFixed(1)}%</strong>
          {activeModel.id === 'pi0' ? ' (100% on LIBERO-Goal!)' : ''} ·{' '}
          Rewording: <strong>{aPara.sr_pct.toFixed(1)}%</strong> ({fmtSigned(aPara.sr_pct - aNom.sr_pct)}) ·{' '}
          3 cm shift: <strong>{aJit.sr_pct.toFixed(1)}%</strong> ({fmtSigned(aJit.sr_pct - aNom.sr_pct)}).
        </span>
      }
      footerNote="Matched 12-task LIBERO subset (3 tasks/suite; n=60–240 episodes/cell). Darker heatmap cells indicate stronger shortcut behavior or larger grounding collapse."
    >
      <div className="sci-svg-wrap">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="Nature-style 7-model counterfactual fingerprint showing nominal parity vs four causal audit columns"
          style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
        >
          {/* Section titles */}
          <text x={barX0} y={20} fontSize="11.5" fontWeight="700" fill="#059669">
            a · Nominal LIBERO SR
          </text>
          <text x={barX0} y={35} fontSize="10" fill="var(--text-muted)">
            Leaderboard parity: 85–100%
          </text>

          <text x={hmX0} y={20} fontSize="11.5" fontWeight="700" fill="#dc2626">
            b · Causal Audit Alarms Across Modalities
          </text>
          <text x={hmX0} y={35} fontSize="10" fill="var(--text-muted)">
            Darker = stronger shortcut or collapse
          </text>

          <text x={regX0} y={20} fontSize="11.5" fontWeight="700" fill="var(--text)">
            c · Dominant Regime
          </text>
          <text x={regX0} y={35} fontSize="10" fill="var(--text-muted)">
            Directly from Panel b
          </text>

          {/* Subtle parity highlight band (85%–100%) on Panel a */}
          <rect
            x={barX0 + barW * 0.85}
            y={topY - 6}
            width={barW * 0.15}
            height={rows.length * rowH + 6}
            fill="#10b981"
            opacity={0.12}
          />
          <line
            x1={barX0 + barW * 0.85}
            y1={topY - 6}
            x2={barX0 + barW * 0.85}
            y2={topY + rows.length * rowH}
            stroke="#10b981"
            strokeDasharray="3 3"
            strokeWidth="1"
          />

          {/* Top & bottom booktabs rules for heatmap */}
          <line
            x1={hmX0}
            y1={topY - 4}
            x2={hmX0 + 4 * colW + 3 * colGap}
            y2={topY - 4}
            stroke="var(--text)"
            strokeWidth="1.2"
          />
          <line
            x1={hmX0}
            y1={topY + rows.length * rowH + 2}
            x2={hmX0 + 4 * colW + 3 * colGap}
            y2={topY + rows.length * rowH + 2}
            stroke="var(--text)"
            strokeWidth="1.2"
          />

          {/* Rows */}
          {rows.map((m, idx) => {
            const y = topY + idx * rowH;
            const cy = y + rowH / 2;
            const isSel = m.id === selectedId;
            const nom = getSr(m.id, 'nominal');
            const nullSr = getSr(m.id, 'null_prompt');
            const blindSr = getSr(m.id, 'mask_both');
            const paraDrop = Math.max(0, nom - getSr(m.id, 'paraphrase'));
            const jitDrop = Math.max(0, nom - getSr(m.id, 'pose_jitter'));
            const cells = [
              { val: nullSr, txt: `${nullSr.toFixed(1)}%` },
              { val: blindSr, txt: blindSr >= 50 ? `${blindSr.toFixed(1)}%` : `${blindSr.toFixed(1)}%`, sub: blindSr >= 50 ? '(100% Goal)' : null },
              { val: paraDrop, txt: `−${paraDrop.toFixed(1)} pp` },
              { val: jitDrop, txt: `−${jitDrop.toFixed(1)} pp` },
            ];

            return (
              <g
                key={m.id}
                onMouseEnter={() => setSelectedId(m.id)}
                onClick={() => setSelectedId(m.id)}
                style={{ cursor: 'pointer' }}
              >
                {isSel && (
                  <rect
                    x={4}
                    y={y}
                    width={W - 8}
                    height={rowH - 2}
                    rx={3}
                    fill="var(--accent-soft)"
                    opacity={0.55}
                  />
                )}
                {idx < rows.length - 1 && (
                  <line
                    x1={10}
                    y1={y + rowH - 1}
                    x2={barX0 + barW}
                    y2={y + rowH - 1}
                    stroke="var(--border)"
                    strokeWidth="0.7"
                  />
                )}

                {/* Model name */}
                <text
                  x={labelW}
                  y={cy + 4}
                  textAnchor="end"
                  fontSize="11.5"
                  fontWeight={isSel ? '800' : '700'}
                  fill="var(--text)"
                >
                  {m.display}
                </text>

                {/* Panel a: Nominal bar */}
                <rect
                  x={barX0}
                  y={cy - 11}
                  width={(nom / 100) * barW}
                  height={22}
                  rx={2}
                  fill={isSel ? '#1e293b' : '#475569'}
                />
                <text
                  x={barX0 + (nom / 100) * barW - 6}
                  y={cy + 4}
                  textAnchor="end"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#ffffff"
                >
                  {nom.toFixed(1)}%
                </text>

                {/* Panel b: 4 flat heatmap tiles */}
                {cells.map((c, j) => {
                  const cx = hmX0 + j * (colW + colGap);
                  return (
                    <g key={`${m.id}-c${j}`}>
                      <rect
                        x={cx}
                        y={y + 2}
                        width={colW}
                        height={rowH - 6}
                        rx={2}
                        fill={alarmFill(c.val)}
                      />
                      <text
                        x={cx + colW / 2}
                        y={c.sub ? cy - 2 : cy + 4}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight={c.val >= 28 ? '700' : '500'}
                        fill={alarmTextColor(c.val)}
                      >
                        {c.txt}
                      </text>
                      {c.sub && (
                        <text
                          x={cx + colW / 2}
                          y={cy + 11}
                          textAnchor="middle"
                          fontSize="9"
                          fontWeight="700"
                          fill="#fee2e2"
                        >
                          {c.sub}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Panel c: Editorial vertical accent bar + 1-to-1 regime readout */}
                <rect
                  x={regX0}
                  y={cy - 12}
                  width={3.5}
                  height={24}
                  rx={1}
                  fill={modelColor(m)}
                />
                <text x={regX0 + 11} y={cy - 1} fontSize="11" fontWeight="700" fill="var(--text)">
                  {m.regime}
                </text>
                <text x={regX0 + 11} y={cy + 12} fontSize="9.8" fontStyle="italic" fill="var(--text-muted)">
                  {m.regimeSub}
                </text>
              </g>
            );
          })}

          {/* Axis ticks for Panel a */}
          {[0, 50, 100].map((tk) => (
            <text
              key={`tk-${tk}`}
              x={barX0 + (tk / 100) * barW}
              y={topY + rows.length * rowH + 17}
              textAnchor="middle"
              fontSize="9.8"
              fill="var(--text-muted)"
            >
              {tk}%
            </text>
          ))}

          {/* Column headers below Panel b */}
          {[
            ['Ignores Text', '(null SR)'],
            ['Ignores Vision', '(blind SR)'],
            ['Fails Rewording', '(para ΔSR)'],
            ['Fails 3 cm Shift', '(jitter ΔSR)'],
          ].map(([l1, l2], j) => {
            const cx = hmX0 + j * (colW + colGap) + colW / 2;
            const by = topY + rows.length * rowH + 18;
            return (
              <g key={`hdr-${j}`}>
                <text x={cx} y={by} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
                  {l1}
                </text>
                <text x={cx} y={by + 13} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
                  {l2}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </BenchCard>
  );
}

/* ==========================================================================
   Figure 2 (RQ1 · Language) · Bypass Scatter (r=0.94) + Bag-of-Nouns Cliff
   ========================================================================== */

export function SmallVlaBenchRq1Language() {
  const [tab, setTab] = useState('main');
  const [activeId, setActiveId] = useState('evo1');

  const activeM = BENCH_MODELS.find((m) => m.id === activeId) || BENCH_MODELS[0];
  const mNom = getSr(activeM.id, 'nominal');
  const mPara = getSr(activeM.id, 'paraphrase');
  const mNull = getSr(activeM.id, 'null_prompt');
  const mGen = getSr(activeM.id, 'generic_prompt');
  const mCross = getSr(activeM.id, 'cross_scene_prompt');
  const mVerb = getSr(activeM.id, 'verb_paraphrase');
  const mNoun = getSr(activeM.id, 'noun_paraphrase');

  // Panel A scatter coordinates (left 540px of 960px SVG)
  const W = 960;
  const H = 395;
  const sx0 = 62;
  const sx1 = 500;
  const sy0 = 46;
  const sy1 = 334;
  const mapSX = (v) => sx0 + (v / 74) * (sx1 - sx0);
  const mapSY = (v) => sy1 - (v / 100) * (sy1 - sy0);

  // Panel B dumbbell coordinates (right 420px)
  const dx0 = 628;
  const dx1 = 934;
  const dy0 = 54;
  const dRowH = 40;
  const mapDX = (v) => dx0 + (v / 100) * (dx1 - dx0);

  // Linear regression across 6 standard-LIBERO checkpoints (r=0.94)
  const regX1 = 0;
  const regY1 = 15.6;
  const regX2 = 68;
  const regY2 = 85.4;

  const scLabelOffsets = {
    smolvla: [9, 6],
    smolvla_plus: [9, -9],
    pi0: [9, 6],
    pi0_fast: [10, -5],
    xvla: [-10, -9],
    pi05: [-10, -9],
    evo1: [6, -11],
  };

  return (
    <BenchCard
      chartId="small-vla-bench-rq1-language"
      title="Figure 2 (RQ1 · Language) · Paraphrase Leaders Ignore the Prompt; Faithful Models Match Verbatim Nouns"
      subtitle="Hover or click any model to highlight it across both panels. Switch tabs to verify that prompt-bypass holds even for non-empty generic and unrelated instructions."
      takeawayLead="Apparent paraphrase leaders succeed by ignoring the prompt, while prompt-faithful models reduce language to verbatim noun matching."
      takeaway="Across six standard-LIBERO checkpoints, paraphrase accuracy correlates strongly with deleting the prompt altogether—independent of model size—and every single model drops when object nouns are swapped."
      tabs={[
        { id: 'main', label: 'Bypass Scatter + Bag-of-Nouns' },
        { id: 'controls', label: 'Bypass Controls (Empty / Generic / Cross-Scene)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      readout={
        <span>
          <strong>{activeM.display}</strong> — Paraphrase <strong>{mPara.toFixed(1)}%</strong> vs. Empty prompt{' '}
          <strong>{mNull.toFixed(1)}%</strong> · Generic <em>“do the task”</em> <strong>{mGen.toFixed(1)}%</strong> ·{' '}
          Cross-scene <strong>{mCross.toFixed(1)}%</strong> · Verb → Noun swap:{' '}
          <strong>{mVerb.toFixed(1)}% → {mNoun.toFixed(1)}%</strong> ({fmtSigned(mNoun - mVerb)}).
          {mNom > 0 ? ` LRI = ${(1 - mNull / mNom).toFixed(2)}.` : ''}
        </span>
      }
      footerNote={`Pearson r = ${BENCH_CORRELATIONS.pearson_paraphrase_vs_null.toFixed(2)} (paraphrase vs. null_prompt) and r = ${BENCH_CORRELATIONS.pearson_paraphrase_vs_generic.toFixed(2)} (vs. generic_prompt) across the 6 standard-LIBERO VLAs.`}
    >
      {tab === 'main' ? (
        <div className="sci-svg-wrap">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="RQ1 two-panel figure: Null-Prompt vs Paraphrase scatter with r=0.94 and 7-model Verb to Noun dumbbell arrows"
            style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
          >
            {/* Panel A Header */}
            <text x={sx0} y={22} fontSize="12" fontWeight="700" fill="var(--text)">
              a · The Paraphrase Illusion (Bypass Drives High Scores)
            </text>

            {/* Ideal Grounded VLA Corner (Empty!) */}
            <rect
              x={mapSX(0)}
              y={mapSY(99)}
              width={mapSX(18) - mapSX(0)}
              height={mapSY(78) - mapSY(99)}
              rx={3}
              fill="#10b981"
              opacity={0.14}
              stroke="#059669"
              strokeDasharray="4 3"
              strokeWidth="1.2"
            />
            <text x={mapSX(9)} y={mapSY(91)} textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">
              Ideal Grounded VLA
            </text>
            <text x={mapSX(9)} y={mapSY(84)} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#059669">
              (0 / 7 models)
            </text>

            {/* Gridlines Panel A */}
            {[0, 20, 40, 60, 80, 100].map((v) => (
              <g key={`ay-${v}`}>
                <line x1={sx0} y1={mapSY(v)} x2={sx1} y2={mapSY(v)} stroke="var(--border)" strokeWidth="0.7" />
                <text x={sx0 - 8} y={mapSY(v) + 4} textAnchor="end" fontSize="10" fill="var(--text-muted)">
                  {v}%
                </text>
              </g>
            ))}
            {[0, 10, 20, 30, 40, 50, 60, 70].map((v) => (
              <g key={`ax-${v}`}>
                <line x1={mapSX(v)} y1={sy0} x2={mapSX(v)} y2={sy1} stroke="var(--border)" strokeWidth="0.6" />
                <text x={mapSX(v)} y={sy1 + 16} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                  {v}%
                </text>
              </g>
            ))}

            {/* Axes Panel A */}
            <line x1={sx0} y1={sy0} x2={sx0} y2={sy1} stroke="var(--text)" strokeWidth="1.1" />
            <line x1={sx0} y1={sy1} x2={sx1} y2={sy1} stroke="var(--text)" strokeWidth="1.1" />

            {/* Bypass diagonal y = x */}
            <polygon
              points={`${mapSX(0)},${mapSY(0)} ${mapSX(74)},${mapSY(74)} ${mapSX(74)},${mapSY(0)}`}
              fill="#ef4444"
              opacity={0.07}
            />
            <line
              x1={mapSX(0)}
              y1={mapSY(0)}
              x2={mapSX(74)}
              y2={mapSY(74)}
              stroke="#9ca3af"
              strokeDasharray="5 4"
              strokeWidth="1.3"
            />
            <text
              x={mapSX(54)}
              y={mapSY(41)}
              textAnchor="middle"
              fontSize="9.5"
              fill="#b91c1c"
              transform={`rotate(-31 ${mapSX(54)} ${mapSY(41)})`}
            >
              y = x (zero lift above empty prompt)
            </text>

            {/* Linear fit r = 0.94 */}
            <line
              x1={mapSX(regX1)}
              y1={mapSY(regY1)}
              x2={mapSX(regX2)}
              y2={mapSY(regY2)}
              stroke="var(--text-muted)"
              strokeDasharray="2 3"
              strokeWidth="1.5"
            />
            <text x={mapSX(68)} y={mapSY(93)} textAnchor="end" fontSize="10" fontWeight="700" fill="var(--text)">
              Linear fit: r = 0.94 (6 std-LIBERO VLAs)
            </text>

            {/* Scatter Points + Vertical Lift Stems */}
            {BENCH_MODELS.map((m) => {
              const nx = getSr(m.id, 'null_prompt');
              const py = getSr(m.id, 'paraphrase');
              const cx = mapSX(nx);
              const cy = mapSY(py);
              const cyDiag = mapSY(nx);
              const isAct = m.id === activeId;
              const col = modelColor(m);
              const [dx, dy] = scLabelOffsets[m.id] || [8, -6];

              return (
                <g
                  key={`sc-${m.id}`}
                  onMouseEnter={() => setActiveId(m.id)}
                  onClick={() => setActiveId(m.id)}
                  style={{ cursor: 'pointer' }}
                  opacity={activeId && !isAct ? 0.55 : 1}
                >
                  {py - nx > 3 && (
                    <line
                      x1={cx}
                      y1={cyDiag}
                      x2={cx}
                      y2={cy + 6}
                      stroke={col}
                      strokeWidth={isAct ? '2.2' : '1.4'}
                      opacity={0.7}
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isAct ? 7.5 : 5.8}
                    fill={col}
                    stroke="var(--bg-elevated)"
                    strokeWidth="1.8"
                  />
                  <text
                    x={cx + dx}
                    y={cy + dy}
                    textAnchor={dx < 0 ? 'end' : 'start'}
                    fontSize={isAct ? '10.8' : '9.8'}
                    fontWeight="700"
                    fill={col}
                  >
                    {m.name}
                  </text>
                </g>
              );
            })}

            <text x={(sx0 + sx1) / 2} y={372} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
              Null-Prompt SR (%, empty string “” — higher = ignores prompt)
            </text>
            <text
              x={16}
              y={(sy0 + sy1) / 2}
              textAnchor="middle"
              fontSize="10.5"
              fill="var(--text-muted)"
              transform={`rotate(-90 16 ${(sy0 + sy1) / 2})`}
            >
              Paraphrase SR (%)
            </text>

            {/* Panel B Header */}
            <text x={dx0} y={22} fontSize="12" fontWeight="700" fill="var(--text)">
              b · Universal Bag-of-Nouns Cliff (7/7 Drop)
            </text>

            {/* Panel B legend in wide-open top-right space */}
            <circle cx={818} cy={55} r={4.5} fill="var(--text)" />
            <text x={828} y={59} fontSize="9.6" fill="var(--text-muted)">Verb swap (filled)</text>
            <circle cx={818} cy={72} r={4.5} fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="1.8" />
            <text x={828} y={76} fontSize="9.6" fill="var(--text-muted)">Noun swap (hollow)</text>

            {/* Gridlines Panel B */}
            {[0, 20, 40, 60, 80, 100].map((v) => (
              <g key={`bx-${v}`}>
                <line x1={mapDX(v)} y1={sy0} x2={mapDX(v)} y2={sy1} stroke="var(--border)" strokeWidth="0.6" />
                <text x={mapDX(v)} y={sy1 + 16} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                  {v}%
                </text>
              </g>
            ))}
            <line x1={dx0} y1={sy0} x2={dx0} y2={sy1} stroke="var(--text)" strokeWidth="1.1" />
            <line x1={dx0} y1={sy1} x2={dx1} y2={sy1} stroke="var(--text)" strokeWidth="1.1" />

            {/* Dumbbell Rows */}
            {BENCH_MODELS.map((m, idx) => {
              const cy = dy0 + idx * dRowH + 14;
              const vSr = getSr(m.id, 'verb_paraphrase');
              const nSr = getSr(m.id, 'noun_paraphrase');
              const vx = mapDX(vSr);
              const nx = mapDX(nSr);
              const gap = nSr - vSr;
              const col = modelColor(m);
              const isAct = m.id === activeId;

              return (
                <g
                  key={`db-${m.id}`}
                  onMouseEnter={() => setActiveId(m.id)}
                  onClick={() => setActiveId(m.id)}
                  style={{ cursor: 'pointer' }}
                  opacity={activeId && !isAct ? 0.55 : 1}
                >
                  <line x1={dx0} y1={cy} x2={dx1} y2={cy} stroke="var(--border)" strokeWidth="0.5" />
                  <text
                    x={dx0 - 10}
                    y={cy + 4}
                    textAnchor="end"
                    fontSize="10.5"
                    fontWeight={isAct ? '800' : '700'}
                    fill="var(--text)"
                  >
                    {m.name}
                  </text>
                  <line x1={vx} y1={cy} x2={nx + 7} y2={cy} stroke={col} strokeWidth={isAct ? '3' : '2.2'} />
                  {/* Leftward arrowhead */}
                  <polygon points={`${nx + 5},${cy} ${nx + 12},${cy - 4} ${nx + 12},${cy + 4}`} fill={col} />
                  <circle cx={vx} cy={cy} r={5.5} fill={col} stroke="var(--bg-elevated)" strokeWidth="1.3" />
                  <circle cx={nx} cy={cy} r={5.5} fill="var(--bg-elevated)" stroke={col} strokeWidth="2.2" />
                  <text
                    x={(vx + nx) / 2}
                    y={cy - 9}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={col}
                  >
                    {gap.toFixed(0)} pp
                  </text>
                </g>
              );
            })}

            <text x={(dx0 + dx1) / 2} y={372} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
              Object + Goal Split Success Rate (%)
            </text>
          </svg>
        </div>
      ) : (
        <div className="sci-svg-wrap">
          <svg
            viewBox="0 0 920 340"
            role="img"
            aria-label="Prompt bypass verification across empty, generic, and unrelated cross-scene prompts"
            style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
          >
            <text x={156} y={22} fontSize="12" fontWeight="700" fill="var(--text)">
              Prompt-Bypass Controls: Empty vs. Generic (“do the task”) vs. Unrelated Cross-Scene Prompt
            </text>
            {[0, 20, 40, 60, 80].map((v) => {
              const x = 156 + (v / 80) * 720;
              return (
                <g key={`cg-${v}`}>
                  <line x1={x} y1={42} x2={x} y2={292} stroke="var(--border)" strokeWidth="0.7" />
                  <text x={x} y={308} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                    {v}%
                  </text>
                </g>
              );
            })}
            {BENCH_MODELS.map((m, idx) => {
              const y = 50 + idx * 34;
              const vals = [
                { v: getSr(m.id, 'null_prompt'), col: '#dc2626', dy: 0 },
                { v: getSr(m.id, 'generic_prompt'), col: '#f59e0b', dy: 9 },
                { v: getSr(m.id, 'cross_scene_prompt'), col: '#6366f1', dy: 18 },
              ];
              return (
                <g
                  key={`bc-${m.id}`}
                  onMouseEnter={() => setActiveId(m.id)}
                  onClick={() => setActiveId(m.id)}
                  style={{ cursor: 'pointer' }}
                >
                  <text x={146} y={y + 15} textAnchor="end" fontSize="11" fontWeight="700" fill="var(--text)">
                    {m.display}
                  </text>
                  {vals.map((item, j) => {
                    const bw = Math.max(2, (item.v / 80) * 720);
                    return (
                      <g key={`b-${m.id}-${j}`}>
                        <rect x={156} y={y + item.dy} width={bw} height={7} rx={1.5} fill={item.col} opacity={0.9} />
                        {item.v >= 8 && (
                          <text x={156 + bw + 5} y={y + item.dy + 6.5} fontSize="8.8" fontWeight="700" fill={item.col}>
                            {item.v.toFixed(1)}%
                          </text>
                        )}
                      </g>
                    );
                  })}
                </g>
              );
            })}
            <g transform="translate(156, 326)">
              <rect x={0} y={-8} width={10} height={8} rx={1.5} fill="#dc2626" />
              <text x={15} y={0} fontSize="10" fill="var(--text-muted)">Empty prompt (“”)</text>
              <rect x={150} y={-8} width={10} height={8} rx={1.5} fill="#f59e0b" />
              <text x={165} y={0} fontSize="10" fill="var(--text-muted)">Generic (“do the task”)</text>
              <rect x={320} y={-8} width={10} height={8} rx={1.5} fill="#6366f1" />
              <text x={335} y={0} fontSize="10" fill="var(--text-muted)">Unrelated cross-scene prompt</text>
            </g>
          </svg>
        </div>
      )}
    </BenchCard>
  );
}

/* ==========================================================================
   Figure 3 (RQ2 · Vision & Proprioception) · Inversion Butterfly + Simplification
   ========================================================================== */

export function SmallVlaBenchRq2Robustness() {
  const [tab, setTab] = useState('main');
  const [activeId, setActiveId] = useState('pi0');

  const activeM = BENCH_MODELS.find((m) => m.id === activeId) || BENCH_MODELS[0];
  const mBlind = getSr(activeM.id, 'mask_both');
  const mState = getSr(activeM.id, 'mask_state');
  const mAgent = getSr(activeM.id, 'mask_agentview');
  const mWrist = getSr(activeM.id, 'mask_wrist');
  const dRem = getDelta(activeM.id, 'remove_distractors');
  const dAdd = getDelta(activeM.id, 'add_distractor');

  // Unified 7-row SVG (960 x 395)
  const W = 960;
  const H = 395;
  const topY = 72;
  const rowH = 38;
  const zeroX = 335; // center of Panel a butterfly
  const halfW = 162; // 100% span left and right
  const lolX0 = 610;
  const lolX1 = 935;
  const mapLolX = (v) => lolX0 + ((v + 42) / 54) * (lolX1 - lolX0); // -42 to +12 pp
  const lolZero = mapLolX(0);

  return (
    <BenchCard
      chartId="small-vla-bench-rq2-robustness"
      title="Figure 3 (RQ2 · Vision & Proprioception) · Blind Execution vs. State Addiction and the Simplification Paradox"
      subtitle="Every row shows one VLA across two counterintuitive visual shocks. Hover or click any model to inspect its full sensor profile (including single-camera & visual sanity controls in Tab 2)."
      takeawayLead="VLAs invert vision and proprioception—solving tasks completely blind via joint state or breaking when background clutter is removed."
      takeaway="π0 solves two-thirds of tasks with both cameras blacked out yet collapses without joint state, four of seven VLAs fail completely with clear cameras when joint state is zeroed, and removing irrelevant clutter hurts far more than adding it."
      tabs={[
        { id: 'main', label: 'Vision–State Inversion + Clutter' },
        { id: 'cameras', label: 'Single-Camera & Visual Sanity Controls' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      readout={
        <span>
          <strong>{activeM.display}</strong> — Blind (both cams off): <strong>{mBlind.toFixed(1)}%</strong>
          {activeM.id === 'pi0'
            ? ` (Goal ${BENCH_PI0_BLIND_SUITES.goal}%, Object ${BENCH_PI0_BLIND_SUITES.object}%, Spatial ${BENCH_PI0_BLIND_SUITES.spatial}%, Long ${BENCH_PI0_BLIND_SUITES['10']}%)`
            : ''}{' '}
          · No joint state (cams ON): <strong>{mState.toFixed(1)}%</strong>
          {activeM.id === 'pi05' ? ` (π0.5-Quantiles twin: ${BENCH_PI05_QUANTILES.mask_state.toFixed(1)}%)` : ''} ·{' '}
          No overhead / No wrist: <strong>{mAgent.toFixed(1)}% / {mWrist.toFixed(1)}%</strong> ·{' '}
          Remove vs. Add distractors: <strong>{fmtSigned(dRem)} vs. {fmtSigned(dAdd)}</strong>.
        </span>
      }
      footerNote="All 7 models retain 70%–100% under mild appearance changes (table recolor, target recolor, color jitter; see Tab 2), confirming these collapses are structural shortcuts rather than general brittleness."
    >
      {tab === 'main' ? (
        <div className="sci-svg-wrap">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="RQ2 unified 7-row figure: Vision-Proprioception Inversion butterfly and Simplification Paradox lollipops"
            style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
          >
            {/* Panel a headers */}
            <text x={170} y={20} fontSize="12" fontWeight="700" fill="var(--text)">
              a · The Vision–Proprioception Inversion
            </text>
            <text x={zeroX - halfW / 2 - 12} y={42} textAnchor="middle" fontSize="9.1" fontWeight="700" fill="#dc2626">
              Succeeds BLIND (both cams OFF)
            </text>
            <text x={zeroX - halfW / 2 - 12} y={55} textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
              Expected: 0% · Shock: π0 = 67%
            </text>
            <text x={zeroX + halfW / 2 + 28} y={42} textAnchor="middle" fontSize="9.1" fontWeight="700" fill="#0d9488">
              Succeeds WITHOUT Joint State (cams ON)
            </text>
            <text x={zeroX + halfW / 2 + 28} y={55} textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
              Shock: 4/7 hit 0% despite clear vision
            </text>

            {/* Panel b headers */}
            <text x={lolX0} y={20} fontSize="12" fontWeight="700" fill="var(--text)">
              b · The Simplification Paradox
            </text>
            <text x={(lolX0 + lolZero) / 2} y={42} textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#dc2626">
              Cleaner table breaks policy!
            </text>
            <text x={(lolX0 + lolZero) / 2} y={55} textAnchor="middle" fontSize="9" fill="var(--text-muted)">
              Expected: ≥ 0 pp · Shock: up to −33 pp
            </text>

            {/* Background tints */}
            <rect x={zeroX - halfW} y={topY - 6} width={halfW} height={7 * rowH + 6} fill="#ef4444" opacity={0.05} />
            <rect x={zeroX} y={topY - 6} width={halfW + 32} height={7 * rowH + 6} fill="#14b8a6" opacity={0.05} />
            <rect x={lolX0} y={topY - 6} width={lolZero - lolX0} height={7 * rowH + 6} fill="#ef4444" opacity={0.05} />

            {/* Panel a zero axis & ticks */}
            {[-100, -50, 0, 50, 100].map((v) => {
              const x = zeroX + (v / 100) * halfW;
              return (
                <g key={`itk-${v}`}>
                  <line
                    x1={x}
                    y1={topY - 6}
                    x2={x}
                    y2={topY + 7 * rowH}
                    stroke={v === 0 ? 'var(--text)' : 'var(--border)'}
                    strokeWidth={v === 0 ? '1.3' : '0.6'}
                  />
                  <text x={x} y={topY + 7 * rowH + 16} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
                    {Math.abs(v)}%
                  </text>
                </g>
              );
            })}

            {/* Panel b zero axis & ticks */}
            {[-40, -30, -20, -10, 0, 10].map((v) => {
              const x = mapLolX(v);
              return (
                <g key={`ltk-${v}`}>
                  <line
                    x1={x}
                    y1={topY - 6}
                    x2={x}
                    y2={topY + 7 * rowH}
                    stroke={v === 0 ? 'var(--text)' : 'var(--border)'}
                    strokeWidth={v === 0 ? '1.3' : '0.6'}
                  />
                  <text x={x} y={topY + 7 * rowH + 16} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
                    {v === 0 ? '0' : `${v}`}
                  </text>
                </g>
              );
            })}

            {/* 7 Unified Rows */}
            {BENCH_MODELS.map((m, idx) => {
              const y = topY + idx * rowH;
              const cy = y + rowH / 2;
              const isAct = m.id === activeId;
              const blind = getSr(m.id, 'mask_both');
              const nostate = getSr(m.id, 'mask_state');
              const dR = getDelta(m.id, 'remove_distractors');
              const dA = getDelta(m.id, 'add_distractor');

              return (
                <g
                  key={`r3-${m.id}`}
                  onMouseEnter={() => setActiveId(m.id)}
                  onClick={() => setActiveId(m.id)}
                  style={{ cursor: 'pointer' }}
                >
                  {isAct && (
                    <rect x={4} y={y} width={W - 8} height={rowH - 1} rx={3} fill="var(--accent-soft)" opacity={0.5} />
                  )}
                  {idx < 6 && (
                    <line x1={8} y1={y + rowH} x2={W - 8} y2={y + rowH} stroke="var(--border)" strokeWidth="0.6" />
                  )}

                  {/* Shared model label */}
                  <text
                    x={156}
                    y={cy + 4}
                    textAnchor="end"
                    fontSize="11"
                    fontWeight={isAct ? '800' : '700'}
                    fill="var(--text)"
                  >
                    {m.display}
                  </text>

                  {/* Left half: Blind SR */}
                  {blind > 0.5 ? (
                    <g>
                      <rect
                        x={zeroX - (blind / 100) * halfW}
                        y={cy - 10}
                        width={(blind / 100) * halfW}
                        height={20}
                        rx={2}
                        fill="#dc2626"
                      />
                      <text
                        x={zeroX - (blind / 100) * halfW - 6}
                        y={cy - 1}
                        textAnchor="end"
                        fontSize="10"
                        fontWeight="800"
                        fill="#dc2626"
                      >
                        {blind.toFixed(1)}%
                      </text>
                      <text
                        x={zeroX - (blind / 100) * halfW - 6}
                        y={cy + 10}
                        textAnchor="end"
                        fontSize="8.8"
                        fontWeight="700"
                        fill="#dc2626"
                      >
                        (100% Goal!)
                      </text>
                    </g>
                  ) : (
                    <text x={zeroX - 7} y={cy + 4} textAnchor="end" fontSize="9.6" fill="var(--text-subtle)">
                      0%
                    </text>
                  )}

                  {/* Right half: State-Free Vision SR */}
                  {nostate > 0.5 ? (
                    <g>
                      <rect x={zeroX} y={cy - 10} width={(nostate / 100) * halfW} height={20} rx={2} fill="#0d9488" />
                      <text
                        x={zeroX + (nostate / 100) * halfW + 6}
                        y={cy + 4}
                        fontSize="10.2"
                        fontWeight="700"
                        fill="#0d9488"
                      >
                        {nostate.toFixed(1)}%
                      </text>
                    </g>
                  ) : (
                    <text x={zeroX + 8} y={cy + 4} fontSize="9.6" fontWeight="700" fill="#dc2626">
                      ✕ 0% (fails with cameras ON!)
                    </text>
                  )}

                  {/* Panel b: Simplification Paradox lollipops */}
                  <line
                    x1={lolZero}
                    y1={cy - 5}
                    x2={mapLolX(dA)}
                    y2={cy - 5}
                    stroke="#64748b"
                    strokeDasharray="2 2"
                    strokeWidth="1.6"
                  />
                  <rect x={mapLolX(dA) - 3.5} y={cy - 8.5} width={7} height={7} rx={1} fill="#64748b" />

                  <line x1={lolZero} y1={cy + 5} x2={mapLolX(dR)} y2={cy + 5} stroke="#dc2626" strokeWidth="2.5" />
                  <circle cx={mapLolX(dR)} cy={cy + 5} r={5} fill="#dc2626" stroke="var(--bg-elevated)" strokeWidth="1.2" />
                  <text
                    x={dR <= -8 ? mapLolX(dR) - 8 : Math.max(mapLolX(dR), lolZero) + 8}
                    y={cy + 8.5}
                    textAnchor={dR <= -8 ? 'end' : 'start'}
                    fontSize="9.6"
                    fontWeight="700"
                    fill={dR <= -8 ? '#dc2626' : '#0d9488'}
                  >
                    {dR >= 0 ? `+${dR.toFixed(1)}` : dR.toFixed(1)}
                  </text>
                </g>
              );
            })}

            {/* Bottom legend & axis captions */}
            <text x={zeroX} y={376} textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">
              Success Rate (%) — Blind vs. State-Free Vision
            </text>
            <text x={(lolX0 + lolX1) / 2} y={376} textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">
              Δ Success Rate vs. Nominal (pp)
            </text>
            <circle cx={615} cy={322} r={4.5} fill="#dc2626" />
            <text x={625} y={326} fontSize="9.4" fill="var(--text-muted)">Remove distractors (cleaner)</text>
            <rect x={611.5} y={334} width={7} height={7} rx={1} fill="#64748b" />
            <text x={625} y={341} fontSize="9.4" fill="var(--text-muted)">Add distractor (messier)</text>
          </svg>
        </div>
      ) : (
        <div className="sci-table-wrap">
          <table className="sci-compact-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>No Overhead Cam</th>
                <th>No Wrist Cam</th>
                <th>Table Recolor</th>
                <th>Color Jitter</th>
                <th>Target Recolor</th>
                <th>Add Distractor</th>
              </tr>
            </thead>
            <tbody>
              {BENCH_MODELS.map((m) => (
                <tr
                  key={`c2-${m.id}`}
                  onMouseEnter={() => setActiveId(m.id)}
                  onClick={() => setActiveId(m.id)}
                  style={{ cursor: 'pointer', backgroundColor: m.id === activeId ? 'var(--accent-soft)' : 'transparent' }}
                >
                  <td><strong>{m.display}</strong></td>
                  <td><strong>{getSr(m.id, 'mask_agentview').toFixed(1)}%</strong></td>
                  <td>{getSr(m.id, 'mask_wrist').toFixed(1)}%</td>
                  <td>{getSr(m.id, 'table_recolor').toFixed(1)}%</td>
                  <td>{getSr(m.id, 'color_jitter').toFixed(1)}%</td>
                  <td>{getSr(m.id, 'target_recolor').toFixed(1)}%</td>
                  <td>{getSr(m.id, 'add_distractor').toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </BenchCard>
  );
}

/* ==========================================================================
   Figure 4 (RQ3 · Action & Control) · Shared-Y Horizon Curves + Shift Sidebar
   ========================================================================== */

export function SmallVlaBenchRq3Chunking() {
  const [showNominal, setShowNominal] = useState(false);
  const [activeId, setActiveId] = useState('xvla');

  const activeM = BENCH_MODELS.find((m) => m.id === activeId) || BENCH_MODELS[0];
  const j0 = getSr(activeM.id, 'pose_jitter');
  const j35 = getSr(activeM.id, 'mid_episode_jitter');
  const chunkPts = BENCH_CHUNKING_6MODELS[activeM.id] ? BENCH_CHUNKING_6MODELS[activeM.id].pose_jitter : null;

  const W = 960;
  const H = 398;
  const lx0 = 58;
  const lx1 = 595;
  const rx0 = 672;
  const rx1 = 835;
  const y0 = 46;
  const y1 = 336;
  const mapY = (v) => y1 - (v / 105) * (y1 - y0);
  const mapLX = (n) => lx0 + ((n - 3) / 57) * (lx1 - lx0);

  const endDy = { pi05: 2, smolvla_plus: 2, evo1: 6, xvla: -10, pi0: 2, smolvla: 4 };
  const slopeDy = { pi05: 2, evo1: 2, smolvla_plus: -4, pi0_fast: 2, xvla: 8, smolvla: 13, pi0: 4 };

  return (
    <BenchCard
      chartId="small-vla-bench-rq3-chunking"
      title="Figure 4 (RQ3 · Action & Control) · Universal Open-Loop Collapse vs. Mid-Episode Visual Recovery"
      subtitle="Both panels share one 0–100% success axis. Hover or click any model to isolate its open-loop decay (left) and initial vs. mid-episode shift timing (right)."
      takeawayLead="Longer open-loop action horizons cause universal spatial collapse across architectures, while mid-episode shifts separate reactive trackers from blind replayers."
      takeaway="Executing longer motor chunks without re-observing degrades every tested VLA under small object shifts; nudging the object mid-approach proves X-VLA tracks visually once locked on, whereas π0 replays blind."
      tabs={[
        { id: 'jitter', label: 'Pose-Jitter Collapse' },
        { id: 'nominal', label: 'Overlay Nominal Ceiling' },
      ]}
      activeTab={showNominal ? 'nominal' : 'jitter'}
      onTabChange={(t) => setShowNominal(t === 'nominal')}
      readout={
        <span>
          <strong>{activeM.display}</strong> — Reset shift (t=0): <strong>{j0.toFixed(1)}%</strong> → Mid-episode shift
          (t=35): <strong>{j35.toFixed(1)}%</strong> ({fmtSigned(j35 - j0)}).
          {chunkPts
            ? ` Horizon sweep (pose jitter): ${chunkPts.map((p) => `n=${p.n}: ${p.sr}%`).join(' · ')}.`
            : ' Max chunk_size = 10 (autoregressive FAST).'}
        </span>
      }
      footerNote="Balanced 12-task horizon sweep (36 episodes per horizon × condition; 288 episodes/model across 6 models). Mid-episode jitter nudges the target object ±3–4 cm at step t=35."
    >
      <div className="sci-svg-wrap">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="RQ3 shared-Y composite showing 6-model horizon collapse curves on the left and 7-model initial vs mid-episode shift slopes on the right"
          style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
        >
          {/* Titles */}
          <text x={lx0} y={22} fontSize="12" fontWeight="700" fill="var(--text)">
            a · Universal Spatial Collapse Under Longer Open-Loop Chunks
          </text>
          <text x={rx0 - 16} y={22} fontSize="12" fontWeight="700" fill="var(--text)">
            b · Shift Timing (All 7)
          </text>

          {/* Shaded zones on Panel a */}
          <rect x={mapLX(25)} y={y0} width={mapLX(52) - mapLX(25)} height={y1 - y0} fill="#ef4444" opacity={0.06} />
          <text x={mapLX(38.5)} y={y0 + 14} textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#b91c1c">
            Open-Loop Blindness Zone (n ≥ 25)
          </text>
          <rect x={lx0} y={mapY(100)} width={lx1 - lx0} height={mapY(78) - mapY(100)} fill="#10b981" opacity={0.06} />
          <text x={lx0 + 8} y={mapY(102)} fontSize="9.3" fontWeight="700" fill="#059669">
            Nominal SR Band (78–100%)
          </text>

          {/* Shared Y gridlines */}
          {[0, 20, 40, 60, 80, 100].map((v) => (
            <g key={`ry-${v}`}>
              <line x1={lx0} y1={mapY(v)} x2={lx1} y2={mapY(v)} stroke="var(--border)" strokeWidth="0.6" />
              <line x1={rx0 - 16} y1={mapY(v)} x2={rx1 + 95} y2={mapY(v)} stroke="var(--border)" strokeWidth="0.6" />
              <text x={lx0 - 8} y={mapY(v) + 4} textAnchor="end" fontSize="10" fill="var(--text-muted)">
                {v}%
              </text>
            </g>
          ))}

          {/* X ticks Panel a */}
          {[5, 10, 25, 30, 50].map((h) => (
            <g key={`xh-${h}`}>
              <line x1={mapLX(h)} y1={y0} x2={mapLX(h)} y2={y1} stroke="var(--border)" strokeWidth="0.5" />
              <text x={mapLX(h)} y={y1 + 16} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                {h}
              </text>
            </g>
          ))}
          <line x1={lx0} y1={y0} x2={lx0} y2={y1} stroke="var(--text)" strokeWidth="1.1" />
          <line x1={lx0} y1={y1} x2={lx1} y2={y1} stroke="var(--text)" strokeWidth="1.1" />

          {/* Panel a: 6 Horizon Curves */}
          {Object.entries(BENCH_CHUNKING_6MODELS).map(([mid, obj]) => {
            const m = BENCH_MODELS.find((bm) => bm.id === mid);
            const col = modelColor(m);
            const isAct = mid === activeId;
            const pts = obj.pose_jitter;
            const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${mapLX(p.n)},${mapY(p.sr)}`).join(' ');
            const last = pts[pts.length - 1];
            const nomPts = obj.nominal;
            const nomD = nomPts.map((p, i) => `${i === 0 ? 'M' : 'L'}${mapLX(p.n)},${mapY(p.sr)}`).join(' ');

            return (
              <g
                key={`ch-${mid}`}
                onMouseEnter={() => setActiveId(mid)}
                onClick={() => setActiveId(mid)}
                style={{ cursor: 'pointer' }}
                opacity={activeId && !isAct ? 0.42 : 1}
              >
                {showNominal && (
                  <path d={nomD} fill="none" stroke={col} strokeWidth="1.4" strokeDasharray="4 3" opacity={0.55} />
                )}
                <path d={pathD} fill="none" stroke={col} strokeWidth={isAct ? '3' : '2.1'} />
                {pts.map((p) => (
                  <circle
                    key={`pt-${mid}-${p.n}`}
                    cx={mapLX(p.n)}
                    cy={mapY(p.sr)}
                    r={isAct ? 5.2 : 4}
                    fill={col}
                    stroke="var(--bg-elevated)"
                    strokeWidth="1.3"
                  />
                ))}
                <text
                  x={mapLX(last.n) + 8}
                  y={mapY(last.sr) + (endDy[mid] || 0)}
                  fontSize="10"
                  fontWeight="700"
                  fill={col}
                >
                  {m.name} ({Math.round(last.sr)}%)
                </text>
              </g>
            );
          })}

          {/* pi0_fast single marker at chunk_size=10 */}
          <g
            onMouseEnter={() => setActiveId('pi0_fast')}
            onClick={() => setActiveId('pi0_fast')}
            style={{ cursor: 'pointer' }}
            opacity={activeId && activeId !== 'pi0_fast' ? 0.5 : 1}
          >
            <rect
              x={mapLX(10) - 5}
              y={mapY(80) - 5}
              width={10}
              height={10}
              fill="#0284c7"
              stroke="var(--bg-elevated)"
              strokeWidth="1.4"
            />
            <text x={mapLX(10)} y={mapY(80) + 17} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0284c7">
              π0-FAST (max n=10: 80%)
            </text>
          </g>

          {/* Panel b axes */}
          <line x1={rx0 - 16} y1={y0} x2={rx0 - 16} y2={y1} stroke="var(--text)" strokeWidth="1.1" />
          <line x1={rx0 - 16} y1={y1} x2={rx1 + 95} y2={y1} stroke="var(--text)" strokeWidth="1.1" />
          <text x={rx0} y={y1 + 16} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
            Reset (t=0)
          </text>
          <text x={rx1} y={y1 + 16} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
            Mid (t=35)
          </text>

          {/* Panel b: 7-model slope lines */}
          {BENCH_MODELS.map((m) => {
            const yA = mapY(getSr(m.id, 'pose_jitter'));
            const yB = mapY(getSr(m.id, 'mid_episode_jitter'));
            const diff = getSr(m.id, 'mid_episode_jitter') - getSr(m.id, 'pose_jitter');
            const col = modelColor(m);
            const isAct = m.id === activeId;

            return (
              <g
                key={`sl-${m.id}`}
                onMouseEnter={() => setActiveId(m.id)}
                onClick={() => setActiveId(m.id)}
                style={{ cursor: 'pointer' }}
                opacity={activeId && !isAct ? 0.38 : 1}
              >
                <line
                  x1={rx0}
                  y1={yA}
                  x2={rx1}
                  y2={yB}
                  stroke={col}
                  strokeWidth={isAct ? '3.2' : m.id === 'xvla' || m.id === 'pi0' ? '2.4' : '1.6'}
                />
                <circle cx={rx0} cy={yA} r={4.5} fill={col} stroke="var(--bg-elevated)" strokeWidth="1.2" />
                <circle cx={rx1} cy={yB} r={4.5} fill={col} stroke="var(--bg-elevated)" strokeWidth="1.2" />
                <text
                  x={rx1 + 8}
                  y={yB + (slopeDy[m.id] || 0)}
                  fontSize="9.5"
                  fontWeight="700"
                  fill={col}
                >
                  {m.name} ({diff >= 0 ? `+${Math.round(diff)}` : Math.round(diff)})
                </text>
              </g>
            );
          })}

          {/* Clear callouts separating X-VLA vs π0 */}
          <text x={rx0 - 6} y={mapY(14)} fontSize="9.2" fontWeight="700" fill="#e11d48">
            X-VLA: visual-lock recovery (+42 pp)
          </text>
          <text x={rx1 - 24} y={mapY(27)} fontSize="9.2" fontWeight="700" fill="#7c3aed">
            π0: blind replay (flat 42%)
          </text>

          <text x={(lx0 + lx1) / 2} y={376} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
            Open-Loop Execution Horizon (n_action_steps before visual replanning)
          </text>
          <text
            x={16}
            y={(y0 + y1) / 2}
            textAnchor="middle"
            fontSize="10.5"
            fill="var(--text-muted)"
            transform={`rotate(-90 16 ${(y0 + y1) / 2})`}
          >
            Pose-Jitter Success Rate (%)
          </text>
        </svg>
      </div>
    </BenchCard>
  );
}

/* ==========================================================================
   Figure 5 (RQ4 · Remedies & Transfer) · 3-Band ΔSR Forest + Transfer vs LRI
   ========================================================================== */

export function SmallVlaBenchRq4Transfer() {
  const [tab, setTab] = useState('main');
  const [activeKey, setActiveKey] = useState('xvla_mt');

  const dAgent = getSr('smolvla_plus', 'mask_agentview') - getSr('smolvla', 'mask_agentview');
  const dJit = getSr('smolvla_plus', 'pose_jitter') - getSr('smolvla', 'pose_jitter');
  const dRem = getSr('smolvla_plus', 'remove_distractors') - getSr('smolvla', 'remove_distractors');
  const dWrist = getSr('smolvla_plus', 'mask_wrist') - getSr('smolvla', 'mask_wrist');
  const dPara = getSr('smolvla_plus', 'paraphrase') - getSr('smolvla', 'paraphrase');
  const dState = getSr('smolvla_plus', 'mask_state') - getSr('smolvla', 'mask_state');

  const sgF = BENCH_STOPGRAD.step3000.frozen_vlm;
  const sgU = BENCH_STOPGRAD.step3000.unfrozen_vlm;
  const sgF1 = BENCH_STOPGRAD.step1000.frozen_vlm;

  const dSgNom = Number((sgF.nominal.sr - sgU.nominal.sr).toFixed(1));
  const dSgCol = Number((sgF.color_jitter.sr - sgU.color_jitter.sr).toFixed(1));
  const dSgPara = Number((sgF.paraphrase.sr - sgU.paraphrase.sr).toFixed(1));
  const dSgNull = Number((sgF.null_prompt.sr - sgU.null_prompt.sr).toFixed(1));

  const sdGap0 = BENCH_STATEDROP.macro['0.0'].mask_state.sr - BENCH_STATEDROP.macro['0.0'].nominal.sr;
  const sdGap5 = BENCH_STATEDROP.macro['0.5'].mask_state.sr - BENCH_STATEDROP.macro['0.5'].nominal.sr;
  const dSdCut = Number((sdGap5 - sdGap0).toFixed(1));

  const forestItems = [
    { key: 'agent', label: 'Agentview mask (perturbed)', val: dAgent, col: '#0d9488', y: 54 },
    { key: 'jitter', label: 'Pose jitter 3 cm (perturbed)', val: dJit, col: '#0d9488', y: 80 },
    { key: 'clutter', label: 'Remove distractors (perturbed)', val: dRem, col: '#0d9488', y: 106 },
    { key: 'wrist', label: 'Wrist mask (untouched)', val: dWrist, col: '#94a3b8', y: 142 },
    { key: 'para', label: 'Paraphrase (untouched)', val: dPara, col: '#94a3b8', y: 168 },
    { key: 'state', label: 'State mask (untouched)', val: dState, col: '#94a3b8', y: 194 },
    { key: 'sg_nom', label: 'Stop-grad: nominal SR', val: dSgNom, col: '#2563eb', y: 234 },
    { key: 'sg_col', label: 'Stop-grad: color jitter', val: dSgCol, col: '#2563eb', y: 260 },
    { key: 'sg_para', label: 'Stop-grad: paraphrase', val: dSgPara, col: '#2563eb', y: 286 },
    { key: 'sg_null', label: 'Stop-grad: null-prompt bypass!', val: dSgNull, col: '#dc2626', y: 312 },
    { key: 'sd_cut', label: 'State-dropout: state-gap cut', val: dSdCut, col: '#7c3aed', y: 338 },
  ];

  // Panel B quadrant points
  const xvNom = BENCH_XVLA_CONTROLS.multitaskAlign.nominal.sr;
  const xvLri = Number(Math.max(0, 1 - BENCH_XVLA_CONTROLS.multitaskAlign.null_prompt.sr / xvNom).toFixed(2));
  const s1Nom = sgF1.nominal.sr;
  const s1Lri = Number(Math.max(0, 1 - sgF1.null_prompt.sr / s1Nom).toFixed(2));
  const s3FNom = sgF.nominal.sr;
  const s3FLri = Number(Math.max(0, 1 - sgF.null_prompt.sr / s3FNom).toFixed(2));
  const s3UNom = sgU.nominal.sr;
  const s3ULri = Number(Math.max(0, 1 - sgU.null_prompt.sr / s3UNom).toFixed(2));

  const actN50 = getMwBudgetMean('act', 50);
  const diffN50 = getMwBudgetMean('diffusion', 50);

  const qPts = [
    { key: 'xvla_mt', label: 'X-VLA (1k, same 50 demos)', x: xvNom, y: xvLri, col: '#e11d48', dx: 0, dy: -14, anchor: 'middle' },
    { key: 's1_f', label: 'SmolVLA frozen (1k)', x: s1Nom, y: s1Lri, col: '#60a5fa', dx: -10, dy: 4, anchor: 'end' },
    { key: 's3_f', label: 'SmolVLA frozen (3k)', x: s3FNom, y: s3FLri, col: '#3b82f6', dx: 0, dy: 20, anchor: 'middle' },
    { key: 's3_u', label: 'SmolVLA unfrozen (3k)', x: s3UNom, y: s3ULri, col: '#38bdf8', dx: -10, dy: -6, anchor: 'end' },
  ];

  // SVG coordinates
  const W = 960;
  const H = 405;
  const fx0 = 186;
  const fx1 = 485;
  const mapFX = (v) => fx0 + (Math.max(0, v) / 86) * (fx1 - fx0);

  const qx0 = 576;
  const qx1 = 934;
  const qy0 = 46;
  const qy1 = 342;
  const mapQX = (v) => qx0 + ((v - 5) / 77) * (qx1 - qx0);
  const mapQY = (v) => qy1 - ((v + 0.05) / 1.1) * (qy1 - qy0);

  return (
    <BenchCard
      chartId="small-vla-bench-rq4-transfer"
      title="Figure 5 (RQ4 · Remedies & Transfer) · Axis-Specific Augmentation, Stop-Grad Trade-Offs, and Transfer ≠ Alignment"
      subtitle="Panel a compares controlled data and training interventions; Panel b maps novel-robot transfer speed against language faithfulness on Meta-World v3."
      takeawayLead="Data augmentation fixes only the exact perturbed axes, stop-gradient trades verbatim overfitting for prompt bypass, and faster cross-embodiment transfer does not imply alignment."
      takeaway="Perturbing visuals fixes visuals without fixing language or state reliance; freezing the VLM protects visual accuracy yet increases empty-prompt bypass; and the fastest Meta-World transfer policy ignores prompts completely."
      tabs={[
        { id: 'main', label: 'Interventions + Transfer vs. Alignment' },
        { id: 'metaworld', label: '4-Task Meta-World Transfer & Soft-Prompt Control' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      readout={
        activeKey === 'xvla_mt' ? (
          <span>
            <strong>X-VLA on Meta-World (same 50 demos):</strong> <strong>{xvNom.toFixed(1)}%</strong> nominal ={' '}
            <strong>{BENCH_XVLA_CONTROLS.multitaskAlign.null_prompt.sr.toFixed(1)}%</strong> empty prompt (
            <strong>LRI = {xvLri.toFixed(2)}</strong>) — fastest cross-embodiment transfer, zero prompt reliance.
          </span>
        ) : (
          <span>
            <strong>Controlled Interventions:</strong> LIBERO-Plus lifts perturbed axes (+35 to +73 pp) while untouched
            axes stay flat (0 to +7 pp). On Meta-World (3 seeds), stop-grad lifts nominal (+21.7 pp) &amp; paraphrase
            (+10.0 pp) but raises null-prompt bypass (+25.8 pp); state-dropout (p=0.5) cuts the state-masking gap by{' '}
            <strong>+10.0 pp</strong>.
          </span>
        )
      }
      footerNote="LIBERO-Plus twin shares SmolVLA’s exact 450M architecture (14,347 visual/layout episodes, same 40 verbatim prompts). Meta-World controls average 3 random seeds across button-press-v3 and drawer-open-v3."
    >
      {tab === 'main' ? (
        <div className="sci-svg-wrap">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="RQ4 two-panel figure: 3-band intervention forest plot and 2D Meta-World Transfer vs Language Reliance scatter"
            style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
          >
            {/* Panel A */}
            <text x={14} y={22} fontSize="12" fontWeight="700" fill="var(--text)">
              a · Axis-Specific Data vs. Causal Training Interventions
            </text>

            {[0, 20, 40, 60, 80].map((v) => (
              <g key={`fx-${v}`}>
                <line
                  x1={mapFX(v)}
                  y1={40}
                  x2={mapFX(v)}
                  y2={356}
                  stroke={v === 0 ? 'var(--text)' : 'var(--border)'}
                  strokeWidth={v === 0 ? '1.2' : '0.6'}
                />
                <text x={mapFX(v)} y={372} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
                  +{v}
                </text>
              </g>
            ))}

            {/* Band dividers */}
            <line x1={12} y1={124} x2={fx1} y2={124} stroke="var(--border)" strokeDasharray="4 3" strokeWidth="1" />
            <line x1={12} y1={214} x2={fx1} y2={214} stroke="var(--text-muted)" strokeWidth="1" />

            <text x={fx1} y={76} textAnchor="end" fontSize="9.2" fontWeight="700" fill="#0d9488">
              LIBERO-Plus
            </text>
            <text x={fx1} y={88} textAnchor="end" fontSize="9" fill="#0d9488">
              Perturbed Axes
            </text>
            <text x={fx1} y={162} textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">
              LIBERO-Plus
            </text>
            <text x={fx1} y={174} textAnchor="end" fontSize="9" fill="var(--text-muted)">
              Untouched Axes
            </text>
            <text x={fx1} y={272} textAnchor="end" fontSize="9.2" fontWeight="700" fill="#2563eb">
              Meta-World
            </text>
            <text x={fx1} y={284} textAnchor="end" fontSize="9" fill="#2563eb">
              Causal Controls (3 seeds)
            </text>

            {forestItems.map((it) => {
              const bw = Math.max(2, mapFX(it.val) - fx0);
              return (
                <g
                  key={it.key}
                  onMouseEnter={() => setActiveKey(it.key)}
                  onClick={() => setActiveKey(it.key)}
                  style={{ cursor: 'pointer' }}
                >
                  <text x={fx0 - 8} y={it.y + 4} textAnchor="end" fontSize="9.8" fill="var(--text)">
                    {it.label}
                  </text>
                  <rect x={fx0} y={it.y - 8} width={bw} height={16} rx={2} fill={it.col} opacity={0.9} />
                  <text x={fx0 + bw + 5} y={it.y + 4} fontSize="9.5" fontWeight="700" fill={it.col}>
                    +{it.val.toFixed(1)} pp
                  </text>
                </g>
              );
            })}
            <text x={(fx0 + fx1) / 2} y={392} textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">
              Intervention Effect ΔSR (pp vs. baseline)
            </text>

            {/* Panel B: 2D Quadrant */}
            <text x={qx0} y={22} fontSize="12" fontWeight="700" fill="var(--text)">
              b · Faster Cross-Embodiment Transfer ≠ Alignment
            </text>

            {/* Empty green top-right quadrant */}
            <rect
              x={mapQX(50)}
              y={qy0}
              width={qx1 - mapQX(50)}
              height={mapQY(0.68) - qy0}
              fill="#10b981"
              opacity={0.13}
            />
            <line x1={qx0} y1={mapQY(0.68)} x2={qx1} y2={mapQY(0.68)} stroke="var(--text-muted)" strokeDasharray="4 3" strokeWidth="1" />
            <line x1={mapQX(50)} y1={qy0} x2={mapQX(50)} y2={qy1} stroke="var(--text-muted)" strokeDasharray="4 3" strokeWidth="1" />
            <text x={mapQX(66)} y={mapQY(0.90)} textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">
              Fast Transfer &amp;
            </text>
            <text x={mapQX(66)} y={mapQY(0.82)} textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">
              Language-Faithful (0)
            </text>
            <text x={mapQX(66)} y={mapQY(0.20)} textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#dc2626">
              Fast Transfer, Prompt-Bypass
            </text>

            {/* Non-VLA reference lines */}
            <line x1={mapQX(actN50)} y1={qy0} x2={mapQX(actN50)} y2={qy1} stroke="#0d9488" strokeDasharray="2 3" strokeWidth="1.3" />
            <text x={mapQX(actN50) - 5} y={mapQY(0.28)} textAnchor="end" fontSize="9.2" fontWeight="700" fill="#0d9488">
              ACT ({actN50.toFixed(1)}%)
            </text>
            <line x1={mapQX(diffN50)} y1={qy0} x2={mapQX(diffN50)} y2={qy1} stroke="#94a3b8" strokeDasharray="2 3" strokeWidth="1.3" />
            <text x={mapQX(diffN50) + 5} y={mapQY(0.28)} fontSize="9.2" fontWeight="700" fill="var(--text-muted)">
              Diff. ({diffN50.toFixed(1)}%)
            </text>

            {/* Gridlines Panel B */}
            {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((v) => (
              <g key={`qy-${v}`}>
                <line x1={qx0} y1={mapQY(v)} x2={qx1} y2={mapQY(v)} stroke="var(--border)" strokeWidth="0.6" />
                <text x={qx0 - 7} y={mapQY(v) + 4} textAnchor="end" fontSize="9.8" fill="var(--text-muted)">
                  {v.toFixed(1)}
                </text>
              </g>
            ))}
            {[10, 20, 30, 40, 50, 60, 70, 80].map((v) => (
              <text key={`qx-${v}`} x={mapQX(v)} y={qy1 + 16} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
                {v}%
              </text>
            ))}
            <line x1={qx0} y1={qy0} x2={qx0} y2={qy1} stroke="var(--text)" strokeWidth="1.1" />
            <line x1={qx0} y1={qy1} x2={qx1} y2={qy1} stroke="var(--text)" strokeWidth="1.1" />

            {/* Trajectory arrows for SmolVLA 1k -> 3k frozen vs unfrozen */}
            <line
              x1={mapQX(s1Nom)}
              y1={mapQY(s1Lri)}
              x2={mapQX(s3FNom) - 8}
              y2={mapQY(s3FLri)}
              stroke="#2563eb"
              strokeDasharray="4 3"
              strokeWidth="1.6"
            />
            <line
              x1={mapQX(s1Nom)}
              y1={mapQY(s1Lri)}
              x2={mapQX(s3UNom) - 2}
              y2={mapQY(s3ULri) + 8}
              stroke="#1d4ed8"
              strokeDasharray="4 3"
              strokeWidth="1.6"
            />

            {/* Quadrant Points */}
            {qPts.map((pt) => {
              const cx = mapQX(pt.x);
              const cy = mapQY(pt.y);
              const isAct = activeKey === pt.key;
              return (
                <g
                  key={pt.key}
                  onMouseEnter={() => setActiveKey(pt.key)}
                  onClick={() => setActiveKey(pt.key)}
                  style={{ cursor: 'pointer' }}
                >
                  <circle cx={cx} cy={cy} r={isAct ? 7.5 : 6} fill={pt.col} stroke="var(--bg-elevated)" strokeWidth="1.8" />
                  <text
                    x={cx + pt.dx}
                    y={cy + pt.dy}
                    textAnchor={pt.anchor}
                    fontSize="9.3"
                    fontWeight="700"
                    fill={pt.col}
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}

            <text x={(qx0 + qx1) / 2} y={392} textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">
              Meta-World Cross-Embodiment Transfer SR (%)
            </text>
            <text
              x={534}
              y={(qy0 + qy1) / 2}
              textAnchor="middle"
              fontSize="10.2"
              fill="var(--text-muted)"
              transform={`rotate(-90 534 ${(qy0 + qy1) / 2})`}
            >
              Language Reliance Index (LRI)
            </text>
          </svg>
        </div>
      ) : (
        <div className="sci-table-wrap">
          <table className="sci-compact-table">
            <thead>
              <tr>
                <th>Model (Meta-World 4-DoF Sawyer)</th>
                <th>N = 10 Demos</th>
                <th>N = 25 Demos</th>
                <th>N = 50 Demos</th>
                <th>4-Task Mean</th>
                <th>Soft-Prompt Frozen (N=25)</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 'xvla', name: 'X-VLA (311M tr.)', sp: `Drawer ${BENCH_XVLA_CONTROLS.softPromptFrozenN25['drawer-open-v3'].sr}% · Pick ${BENCH_XVLA_CONTROLS.softPromptFrozenN25['pick-place-v3'].sr}% (tie)` },
                { id: 'act', name: 'ACT (52M, scratch)', sp: '—' },
                { id: 'smolvla', name: 'SmolVLA (100M tr., frozen VLM)', sp: '—' },
                { id: 'diffusion', name: 'Diffusion Policy (263M, scratch)', sp: '—' },
              ].map((row) => {
                const m10 = getMwBudgetMean(row.id, 10);
                const m25 = getMwBudgetMean(row.id, 25);
                const m50 = getMwBudgetMean(row.id, 50);
                const avg = (m10 + m25 + m50) / 3;
                return (
                  <tr key={row.id}>
                    <td><strong>{row.name}</strong></td>
                    <td>{m10.toFixed(1)}%</td>
                    <td>{m25.toFixed(1)}%</td>
                    <td>{m50.toFixed(1)}%</td>
                    <td><strong>{avg.toFixed(1)}%</strong></td>
                    <td>{row.sp}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </BenchCard>
  );
}

/* ==========================================================================
   Appendix Card · Consumer Hardware (Apple M4 Pro MPS) + Full 7x19 Table
   ========================================================================== */

export function SmallVlaBenchEfficiencyAppendix() {
  const [view, setView] = useState('hw');
  const allConds = [
    ['nominal', 'Nominal (12-task)'],
    ['paraphrase', 'Paraphrase'],
    ['verb_paraphrase', 'Verb swap'],
    ['noun_paraphrase', 'Noun swap'],
    ['null_prompt', 'Null prompt ("")'],
    ['generic_prompt', 'Generic ("do the task")'],
    ['cross_scene_prompt', 'Cross-scene prompt'],
    ['swapped_target', 'Swapped target (old habit)'],
    ['mask_both', 'Blind (both cams off)'],
    ['mask_state', 'No joint state'],
    ['mask_agentview', 'No overhead cam'],
    ['mask_wrist', 'No wrist cam'],
    ['remove_distractors', 'Remove distractors'],
    ['add_distractor', 'Add distractor'],
    ['table_recolor', 'Table recolor'],
    ['color_jitter', 'Color jitter'],
    ['target_recolor', 'Target recolor'],
    ['pose_jitter', 'Pose jitter (t=0)'],
    ['mid_episode_jitter', 'Mid-episode jitter (t=35)'],
  ];

  return (
    <details id="appendix-efficiency" className="appendix-details">
      <summary>Appendix A · Consumer-Hardware Footprint (Apple M4 Pro) &amp; Complete 7 × 19 Audit Table</summary>
      <div className="appendix-details-body">
        <div className="sci-chart-tabs" style={{ marginBottom: '12px' }}>
          <button
            type="button"
            className={`sci-chart-tab ${view === 'hw' ? 'is-active' : ''}`}
            onClick={() => setView('hw')}
          >
            Apple M4 Pro Hardware Table
          </button>
          <button
            type="button"
            className={`sci-chart-tab ${view === 'full' ? 'is-active' : ''}`}
            onClick={() => setView('full')}
          >
            Complete 7 × 19 LIBERO Matrix
          </button>
        </div>

        {view === 'hw' ? (
          <div className="sci-table-wrap">
            <table className="sci-compact-table">
              <thead>
                <tr>
                  <th>Model</th>
                  <th>Params</th>
                  <th>Horizon (n)</th>
                  <th>Peak MPS Memory</th>
                  <th>Median Chunk Latency</th>
                  <th>Effective Control Hz</th>
                </tr>
              </thead>
              <tbody>
                {BENCH_MODELS.map((m) => {
                  const h = BENCH_HARDWARE_7MODELS[m.id];
                  return (
                    <tr key={`hw-${m.id}`}>
                      <td><strong>{m.display}</strong></td>
                      <td>{h.params_m}M</td>
                      <td>{h.n_action_steps}</td>
                      <td>{h.peak_mps_mem_gb.toFixed(2)} GB</td>
                      <td>{h.median_ms.toFixed(1)} ms</td>
                      <td><strong>{h.effective_hz.toFixed(1)} Hz</strong></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="sci-table-wrap">
            <table className="sci-compact-table">
              <thead>
                <tr>
                  <th>Condition</th>
                  {BENCH_MODELS.map((m) => (
                    <th key={`th-${m.id}`}>{m.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {allConds.map(([cid, label]) => (
                  <tr key={`tr-${cid}`}>
                    <td><strong>{label}</strong></td>
                    {BENCH_MODELS.map((m) => (
                      <td key={`td-${cid}-${m.id}`}>{getSr(m.id, cid).toFixed(1)}%</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </details>
  );
}

/* Legacy export aliases preserved cleanly for components/charts/index.js */
export function SmallVlaBenchProtocol() {
  return <SmallVlaBenchFig1 />;
}

export function SmallVlaBenchRq5Efficiency() {
  return <SmallVlaBenchEfficiencyAppendix />;
}
