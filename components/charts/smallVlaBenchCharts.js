'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  BENCH_LANG_DATA,
  BENCH_CF_DATA,
  BENCH_CHUNKING_DATA,
  BENCH_STOPGRAD_DATA,
  BENCH_STATEDROP_DATA,
  BENCH_TRANSFER_FINAL,
  BENCH_TRANSFER_CURVES,
  BENCH_XVLA_CONTROLS,
  BENCH_EFFICIENCY_DATA,
} from '@/components/charts/smallVlaBenchData';

/* ==========================================================================
   Shared Palette & Model Metadata (Matches Part 2 smallVlaCharts.js)
   ========================================================================== */

const PAL = {
  cobalt: '#2563eb', // SmolVLA (450M)
  amber: '#d97706', // SmolVLA-Plus (450M · LIBERO-Plus data control)
  teal: '#0d9488', // X-VLA (880M)
  violet: '#7c3aed', // pi0.5 (4.1B)
  lavender: '#a855f7', // pi0.5-Quantiles (4.1B twin)
  slate: '#64748b', // ACT (52M)
  orange: '#ea580c', // Diffusion Policy (263M)
  rose: '#e11d48', // Shortcut / collapse alert
  emerald: '#16a34a', // Pass / cure accent
};

const VLA_MODELS = [
  { id: 'smolvla', name: 'SmolVLA', params: '450M', color: PAL.cobalt },
  { id: 'xvla', name: 'X-VLA', params: '880M', color: PAL.teal },
  { id: 'pi05', name: 'π₀.₅', params: '4.1B', color: PAL.violet },
];

const VLA4_MODELS = [
  { id: 'smolvla', name: 'SmolVLA', params: '450M', color: PAL.cobalt, dashed: false },
  { id: 'smolvla_plus', name: 'SmolVLA-Plus', params: '450M · L+', color: PAL.amber, dashed: true },
  { id: 'xvla', name: 'X-VLA', params: '880M', color: PAL.teal, dashed: false },
  { id: 'pi05', name: 'π₀.₅', params: '4.1B', color: PAL.violet, dashed: false },
];

const MW_MODELS = [
  { id: 'act', name: 'ACT', params: '51.6M', color: PAL.slate },
  { id: 'diffusion', name: 'Diffusion', params: '262.8M', color: PAL.orange },
  { id: 'smolvla', name: 'SmolVLA', params: '99.9M tr.', color: PAL.cobalt },
  { id: 'xvla', name: 'X-VLA', params: '311.0M tr.', color: PAL.teal },
];

const SUITE_SCOPES = [
  { id: 'all', label: 'All 4 Suites', short: 'All' },
  { id: 'libero_spatial', label: 'Spatial', short: 'Spatial' },
  { id: 'libero_object', label: 'Object', short: 'Object' },
  { id: 'libero_goal', label: 'Goal', short: 'Goal' },
  { id: 'libero_10', label: 'Long (LIBERO-10)', short: 'Long' },
];

const MW_TASKS = [
  { id: 'button-press-v3', label: 'Button Press', sub: 'Geometric targeting' },
  { id: 'drawer-open-v3', label: 'Drawer Open', sub: 'Articulated pull' },
  { id: 'push-v3', label: 'Push', sub: 'Contact-rich planar' },
  { id: 'pick-place-v3', label: 'Pick & Place', sub: 'Multi-stage grasp' },
];

/* Helper to de-overlap vertical text labels cleanly */
function stackLabelsY(items, minGap, yMin, yMax) {
  const sorted = [...items].sort((a, b) => a.rawY - b.rawY);
  for (let i = 0; i < sorted.length; i += 1) {
    sorted[i].ly = Math.max(yMin, sorted[i].rawY);
    if (i > 0 && sorted[i].ly < sorted[i - 1].ly + minGap) {
      sorted[i].ly = sorted[i - 1].ly + minGap;
    }
  }
  if (sorted.length > 0 && sorted[sorted.length - 1].ly > yMax) {
    sorted[sorted.length - 1].ly = yMax;
    for (let i = sorted.length - 2; i >= 0; i -= 1) {
      if (sorted[i].ly > sorted[i + 1].ly - minGap) {
        sorted[i].ly = sorted[i + 1].ly - minGap;
      }
    }
  }
  return sorted;
}

/* Compute verified 4-task × 3-budget Meta-World transfer stats directly from data */
function getMwTransferStats(modelId) {
  const budgets = [10, 25, 50];
  const byBudget = budgets.map((nd) => {
    const vals = MW_TASKS.map((t) => BENCH_TRANSFER_FINAL[t.id][modelId].find((r) => r.nDemos === nd).sr);
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  });
  const mean = byBudget.reduce((a, b) => a + b, 0) / byBudget.length;
  return {
    mean,
    minB: Math.min(...byBudget),
    maxB: Math.max(...byBudget),
    byBudget,
  };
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
  legend,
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
        {legend && legend.length > 0 && (
          <div className="sci-chart-legend">
            {legend.map((item) => (
              <span
                key={item.label}
                className="sci-legend-chip is-active"
                style={{ cursor: 'default' }}
              >
                <span
                  className="sci-legend-swatch"
                  style={
                    item.dashed
                      ? {
                          backgroundColor: 'transparent',
                          borderTop: `2.5px dashed ${item.color}`,
                          height: '2.5px',
                          width: '14px',
                          borderRadius: '0',
                        }
                      : item.hollow
                        ? {
                            backgroundColor: 'transparent',
                            border: `2px solid ${item.color}`,
                            height: '9px',
                            width: '9px',
                            borderRadius: '50%',
                          }
                        : {
                            backgroundColor: item.color,
                            height: '9px',
                            width: '9px',
                            borderRadius: '2px',
                          }
                  }
                />
                {item.label}
              </span>
            ))}
          </div>
        )}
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
   Figure 1 · Nominal Parity Masks Different Shortcuts + 5 Causal Rollouts
   ========================================================================== */

const ROLLOUT_CONTRASTS = [
  {
    id: 'simp',
    probeId: 'remove_distractors',
    label: 'Remove Clutter (Data Fix)',
    tag: 'Simplification Paradox · LIBERO-Object t3',
    prompt: '“pick up the bbq sauce and place it in the basket”',
    nominalTask: 'All 5 distractor groceries removed — exact same 450M/64-token arch',
    note: 'Removing clutter drops smolvla_libero by −30.0 pp (61.7%), yet identical-architecture smolvla_libero_plus cures it completely (96.7%, 0.0 pp ΔSR) — falsifying a hard 64-token bottleneck.',
    left: {
      model: 'SmolVLA (450M)',
      color: PAL.cobalt,
      badge: 'Fails on Simpler Scene ✕',
      badgeTone: 'rose',
      src: '/videos/small-vla-bench/simp_smolvla.mp4',
    },
    right: {
      model: 'SmolVLA-Plus (450M)',
      color: PAL.amber,
      badge: 'Same Arch, Cured ✓',
      badgeTone: 'emerald',
      src: '/videos/small-vla-bench/simp_smolvla_plus.mp4',
    },
  },
  {
    id: 'swap',
    probeId: 'swapped_target',
    label: 'Swapped Target',
    tag: 'Habit vs. Compliance · LIBERO-10 t2',
    prompt: '“turn on the stove and put the frypan on it”',
    nominalTask: 'Nominal task used the moka pot; frypan is valid on the same stove',
    note: 'Asked for the frypan instead of the moka pot, π₀.₅ replays its habitual moka-pot trajectory (63.3% habitual on LIBERO-10; 27.5% overall), while X-VLA obeys and lifts the frypan (56.7% compliant overall).',
    left: {
      model: 'π₀.₅ (4.1B)',
      color: PAL.violet,
      badge: 'Habitual Moka Pot ✕',
      badgeTone: 'rose',
      src: '/videos/small-vla-bench/swap_pi05.mp4',
    },
    right: {
      model: 'X-VLA (880M)',
      color: PAL.teal,
      badge: 'Compliant Frypan ✓',
      badgeTone: 'emerald',
      src: '/videos/small-vla-bench/swap_xvla.mp4',
    },
  },
  {
    id: 'timing',
    probeId: 'pose_jitter',
    label: 'Timing Shift (t=0 vs. t=35)',
    tag: 'Initial-Layout Overfitting · LIBERO-Spatial t1 (X-VLA)',
    prompt: '“pick up the black bowl next to the ramekin and place it on the plate”',
    nominalTask: 'Same X-VLA policy · ~3.5 cm shift at reset (t=0) vs. mid-approach (t=35)',
    note: 'X-VLA drops to 31.7% when the bowl shifts at reset (t=0), yet jumps +41.7 pp to 73.3% (66.7% applied) when nudged mid-approach (t=35) — pinpointing failure to initial-frame trajectory initiation.',
    left: {
      model: 'X-VLA @ Reset (t=0)',
      color: PAL.teal,
      badge: 'Misses at Reset (31.7%) ✕',
      badgeTone: 'rose',
      src: '/videos/small-vla-bench/timing_xvla_t0.mp4',
    },
    right: {
      model: 'X-VLA @ Mid-Approach (t=35)',
      color: PAL.teal,
      badge: 'Recovers Mid-Ep (73.3%) ✓',
      badgeTone: 'emerald',
      src: '/videos/small-vla-bench/timing_xvla_t35.mp4',
    },
  },
  {
    id: 'state',
    probeId: 'mask_state',
    label: 'Mask State (Proprio.)',
    tag: 'Proprioception Divide · LIBERO-Spatial t1',
    prompt: '“pick up the black bowl next to the ramekin and place it on the plate”',
    nominalTask: '8-D proprioceptive state vector zeroed; both RGB cameras untouched',
    note: 'Zeroing proprioception collapses SmolVLA, SmolVLA-Plus, and X-VLA to 0.0%, while π₀.₅ holds at 98.3% (and 100.0% on its quantile-normalized twin, ruling out normalization clipping).',
    left: {
      model: 'SmolVLA (450M)',
      color: PAL.cobalt,
      badge: 'Collapses (0.0%) ✕',
      badgeTone: 'rose',
      src: '/videos/small-vla-bench/state_smolvla.mp4',
    },
    right: {
      model: 'π₀.₅ (4.1B)',
      color: PAL.violet,
      badge: 'Invariant (98.3%) ✓',
      badgeTone: 'emerald',
      src: '/videos/small-vla-bench/state_pi05.mp4',
    },
  },
  {
    id: 'cross',
    probeId: 'cross_scene_prompt',
    label: 'Cross-Scene Prompt',
    tag: 'Active Scene Shortcut · LIBERO-Spatial t1',
    prompt: '“put the yellow and white mug in the microwave and close it”',
    nominalTask: 'Fluent unrelated prompt from another suite (no mug or microwave on table)',
    note: 'Even with a fluent unrelated instruction, π₀.₅ ignores the text and solves the original bowl-to-plate scene in 33.3% of rollouts (60.0% on Long; X-VLA 25.0%), whereas SmolVLA halts (3.3%; Plus 0.0%).',
    left: {
      model: 'π₀.₅ (4.1B)',
      color: PAL.violet,
      badge: 'Ignores Prompt (Shortcut)',
      badgeTone: 'amber',
      src: '/videos/small-vla-bench/cross_pi05.mp4',
    },
    right: {
      model: 'SmolVLA (450M)',
      color: PAL.cobalt,
      badge: 'Does Not Execute Old Task',
      badgeTone: 'emerald',
      src: '/videos/small-vla-bench/cross_smolvla.mp4',
    },
  },
];

const FIG1_PROBES = [
  { id: 'nominal', label: 'Nominal\n(12 tasks)', src: 'lang', x: 76, shortcut: false, contrastId: null },
  { id: 'paraphrase', label: 'Paraphrase\n(n = 120 / 60)', src: 'lang', x: 169, shortcut: false, contrastId: null },
  { id: 'swapped_target', label: 'Swapped\n(new ↑)', src: 'swap', x: 262, shortcut: false, contrastId: 'swap' },
  { id: 'remove_distractors', label: 'No Clutter\n(n = 60)', src: 'cf', x: 355, shortcut: false, contrastId: 'simp' },
  { id: 'pose_jitter', label: 'Jitter t=0\n(n = 60)', src: 'cf', x: 448, shortcut: false, contrastId: 'timing' },
  { id: 'mask_state', label: 'Mask State\n(n = 60)', src: 'cf', x: 541, shortcut: false, contrastId: 'state' },
  { id: 'cross_scene_prompt', label: 'Cross-Scene\n(old ↓)', src: 'lang', x: 672, shortcut: true, contrastId: 'cross' },
];

export function SmallVlaBenchFig1() {
  const [contrastId, setContrastId] = useState('simp');
  const [hoverProbe, setHoverProbe] = useState(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const [bothPlaying, setBothPlaying] = useState(false);

  const contrast = ROLLOUT_CONTRASTS.find((c) => c.id === contrastId) || ROLLOUT_CONTRASTS[0];

  const getProbeStat = (probe, mId) => {
    if (probe.src === 'swap') {
      const d = BENCH_LANG_DATA.all[mId].swapped_target;
      return {
        sr: d.swapOk,
        lo: d.swapOkLo,
        hi: d.swapOkHi,
        habit: d.origHabit,
      };
    }
    if (probe.src === 'lang') {
      const d = BENCH_LANG_DATA.all[mId][probe.id];
      return { sr: d.sr, lo: d.ciLo, hi: d.ciHi };
    }
    const d = BENCH_CF_DATA.all[mId][probe.id];
    return { sr: d.sr, lo: d.ciLo, hi: d.ciHi };
  };

  const toggleBoth = () => {
    const a = leftRef.current;
    const b = rightRef.current;
    if (!a || !b) return;
    if (bothPlaying) {
      a.pause();
      b.pause();
      setBothPlaying(false);
    } else {
      a.currentTime = 0;
      b.currentTime = 0;
      a.play().catch(() => {});
      b.play().catch(() => {});
      setBothPlaying(true);
    }
  };

  const W = 740;
  const H = 236;
  const padL = 44;
  const padR = 16;
  const padT = 32;
  const padB = 42;
  const plotH = H - padT - padB;
  const dividerX = 606;
  const yAt = (v) => padT + plotH * (1 - v / 100);
  const xOff = { smolvla: -12, smolvla_plus: -4, xvla: 4, pi05: 12 };

  const activeProbeId = hoverProbe || contrast.probeId;
  const activeProbe = FIG1_PROBES.find((p) => p.id === activeProbeId) || FIG1_PROBES[3];
  const isHoveringNonVideo = Boolean(hoverProbe && hoverProbe !== contrast.probeId);
  const instructedProbes = FIG1_PROBES.filter((p) => !p.shortcut);

  const activeCallouts = stackLabelsY(
    VLA4_MODELS.map((m) => {
      const s = getProbeStat(activeProbe, m.id);
      const isShort = activeProbe.shortcut;
      return {
        m,
        s,
        rawY: yAt(s.sr),
        dotX: activeProbe.x + xOff[m.id],
        lx: isShort ? activeProbe.x - 19 : activeProbe.x + 19,
        anchor: isShort ? 'end' : 'start',
      };
    }),
    12.2,
    padT + 5,
    padT + plotH - 2
  );

  return (
    <BenchCard
      chartId="small-vla-bench-fig1"
      title="Figure 1 · Nominal Parity Masks Different Shortcuts &amp; Brittleness"
      subtitle="Top: 12-task nominal accuracy vs. six counterfactual probes across 4 checkpoints (amber vertical arrows highlight identical-architecture SmolVLA-Plus gains). Bottom: dual-camera rollouts synced to the highlighted column."
      takeawayLead="Equal leaderboard scores hide completely different shortcuts—and visual data fixes spatial brittleness without fixing language or state gaps."
      takeaway="Although every model sits near the ceiling under standard prompts, counterfactual probes split failures cleanly into data-fixable layout shortcuts that vanish in SmolVLA-Plus versus uncovered lexical and proprioceptive blind spots."
      legend={VLA4_MODELS.map((m) => ({ label: `${m.name} (${m.params})`, color: m.color, dashed: m.dashed }))}
      readout={
        <div>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              <strong>{activeProbe.label.replace('\n', ' ')}</strong>
            </span>
            {VLA4_MODELS.map((m) => {
              const s = getProbeStat(activeProbe, m.id);
              return (
                <span key={m.id} className="sci-readout-pill">
                  <strong style={{ color: m.color }}>{m.name}</strong>:{' '}
                  {activeProbe.id === 'swapped_target' ? (
                    <>
                      <strong>{s.sr.toFixed(1)}%</strong> ok · {s.habit.toFixed(1)}% habit
                    </>
                  ) : (
                    <>
                      <strong>{s.sr.toFixed(1)}%</strong> [{s.lo.toFixed(1)}, {s.hi.toFixed(1)}]
                    </>
                  )}
                </span>
              );
            })}
          </div>
          <div className="sci-readout-region">
            {isHoveringNonVideo ? (
              <>
                Showing 95% Wilson CIs across <strong>{activeProbe.label.replace('\n', ' ')}</strong>. Click any of the five
                video-linked columns (<strong>Swapped</strong>, <strong>No Clutter</strong>, <strong>Jitter t=0</strong>,{' '}
                <strong>Mask State</strong>, or <strong>Cross-Scene</strong>) to sync the rollout pair below.
              </>
            ) : (
              <>
                <strong>{contrast.tag}</strong> · Prompt: <code>{contrast.prompt}</code> — {contrast.note}
              </>
            )}
          </div>
        </div>
      }
      footerNote="Left zone plots instructed-task success rate (↑ better; Swapped plots compliant new-object completion). Amber arrows mark same-architecture SmolVLA → SmolVLA-Plus data gains. Right zone plots Cross-Scene Prompt shortcutting (↓ better). Rollouts are native 512×256 dual-camera H.264 recordings."
    >
      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label="Nominal versus six counterfactual probe success rates across SmolVLA, SmolVLA-Plus, X-VLA, and pi0.5"
          style={{ touchAction: 'pan-y', display: 'block' }}
          onMouseLeave={() => setHoverProbe(null)}
        >
          {/* Right tinted shortcut zone */}
          <rect
            x={dividerX}
            y={padT - 8}
            width={W - padR - dividerX}
            height={plotH + 16}
            rx="4"
            fill={PAL.rose}
            fillOpacity="0.045"
          />
          <line
            x1={dividerX}
            y1={padT - 12}
            x2={dividerX}
            y2={H - padB + 6}
            stroke="var(--border-strong)"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <text
            x={308}
            y={14}
            textAnchor="middle"
            fontSize="8.3"
            fontWeight="700"
            letterSpacing="0.06em"
            fill="var(--text-subtle)"
          >
            INSTRUCTED TASK SUCCESS (↑ BETTER)
          </text>
          <text
            x={668}
            y={14}
            textAnchor="middle"
            fontSize="8.3"
            fontWeight="700"
            letterSpacing="0.05em"
            fill={PAL.rose}
          >
            SHORTCUT (↓)
          </text>

          {[0, 25, 50, 75, 100].map((v) => {
            const yy = yAt(v);
            return (
              <g key={`g-${v}`}>
                <line x1={padL} y1={yy} x2={W - padR} y2={yy} className="sci-grid-line" />
                <text x={padL - 7} y={yy + 3.5} textAnchor="end" className="sci-tick-label">
                  {v}%
                </text>
              </g>
            );
          })}

          {FIG1_PROBES.map((probe) => {
            const cx = probe.x;
            const isAct = activeProbe.id === probe.id;
            const colW = 84;
            return (
              <g
                key={`col-${probe.id}`}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoverProbe(probe.id)}
                onClick={() => {
                  setHoverProbe(probe.id);
                  if (probe.contrastId) {
                    setBothPlaying(false);
                    setContrastId(probe.contrastId);
                  }
                }}
              >
                <rect
                  x={cx - colW / 2}
                  y={padT - 4}
                  width={colW}
                  height={plotH + 8}
                  rx="3"
                  fill={probe.shortcut ? PAL.rose : 'var(--accent)'}
                  fillOpacity={isAct ? 0.1 : 0}
                />
                {probe.label.split('\n').map((line, li) => (
                  <text
                    key={line}
                    x={cx}
                    y={H - 22 + li * 12}
                    textAnchor="middle"
                    fontSize={li === 0 ? '9.3' : '7.9'}
                    fontWeight={li === 0 ? '700' : '500'}
                    fill={
                      isAct
                        ? probe.shortcut
                          ? PAL.rose
                          : 'var(--text)'
                        : li === 0
                          ? 'var(--text-muted)'
                          : 'var(--text-subtle)'
                    }
                  >
                    {line}
                  </text>
                ))}
              </g>
            );
          })}

          {/* Vertical amber data-cure arrows linking SmolVLA -> SmolVLA-Plus where visual scaling fixes the drop */}
          {['swapped_target', 'remove_distractors', 'pose_jitter'].map((pid) => {
            const p = FIG1_PROBES.find((x) => x.id === pid);
            const sBase = getProbeStat(p, 'smolvla').sr;
            const sPlus = getProbeStat(p, 'smolvla_plus').sr;
            const y0 = yAt(sBase) - 5;
            const y1 = yAt(sPlus) + 7;
            const ax = p.x - 8;
            return (
              <g key={`cure-${pid}`} style={{ pointerEvents: 'none' }}>
                <line x1={ax} y1={y0} x2={ax} y2={y1} stroke={PAL.amber} strokeWidth="2.0" strokeDasharray="3 2" />
                <polygon points={`${ax},${y1 - 4} ${ax - 3.6},${y1 + 2.5} ${ax + 3.6},${y1 + 2.5}`} fill={PAL.amber} />
              </g>
            );
          })}

          {VLA4_MODELS.map((m) => {
            const d = instructedProbes
              .map((p, idx) => {
                const s = getProbeStat(p, m.id);
                return `${idx === 0 ? 'M' : 'L'}${(p.x + xOff[m.id]).toFixed(1)},${yAt(s.sr).toFixed(1)}`;
              })
              .join(' ');
            return (
              <path
                key={`ln-${m.id}`}
                d={d}
                fill="none"
                stroke={m.color}
                strokeWidth={m.dashed ? '2.1' : '1.9'}
                strokeDasharray={m.dashed ? '5 3' : undefined}
                strokeOpacity={m.dashed ? '0.88' : '0.62'}
              />
            );
          })}

          {FIG1_PROBES.map((p) => {
            const isAct = activeProbe.id === p.id;
            return VLA4_MODELS.map((m) => {
              const s = getProbeStat(p, m.id);
              const cx = p.x + xOff[m.id];
              const cy = yAt(s.sr);
              const yLo = yAt(s.lo);
              const yHi = yAt(s.hi);
              return (
                <g key={`pt-${p.id}-${m.id}`} style={{ pointerEvents: 'none' }}>
                  <line x1={cx} y1={yLo} x2={cx} y2={yHi} stroke={m.color} strokeWidth={isAct ? '1.65' : '1.3'} />
                  <line x1={cx - 3} y1={yLo} x2={cx + 3} y2={yLo} stroke={m.color} strokeWidth="1.25" />
                  <line x1={cx - 3} y1={yHi} x2={cx + 3} y2={yHi} stroke={m.color} strokeWidth="1.25" />
                  {m.dashed ? (
                    <rect
                      x={cx - (isAct ? 3.8 : 3.2)}
                      y={cy - (isAct ? 3.8 : 3.2)}
                      width={isAct ? 7.6 : 6.4}
                      height={isAct ? 7.6 : 6.4}
                      transform={`rotate(45 ${cx} ${cy})`}
                      fill={m.color}
                      stroke="var(--bg-elevated)"
                      strokeWidth="1.2"
                    />
                  ) : (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isAct ? '4.4' : '3.7'}
                      fill={m.color}
                      stroke="var(--bg-elevated)"
                      strokeWidth="1.3"
                    />
                  )}
                </g>
              );
            });
          })}

          {activeCallouts.map((it) => (
            <g key={`lbl-${activeProbe.id}-${it.m.id}`} style={{ pointerEvents: 'none' }}>
              {Math.abs(it.ly - it.rawY) > 2 && (
                <line
                  x1={it.dotX + (activeProbe.shortcut ? -4.5 : 4.5)}
                  y1={it.rawY}
                  x2={it.lx + (activeProbe.shortcut ? 2 : -2)}
                  y2={it.ly}
                  stroke={it.m.color}
                  strokeWidth="0.9"
                  strokeOpacity="0.55"
                />
              )}
              <text
                x={it.lx}
                y={it.ly + 3.1}
                textAnchor={it.anchor}
                fontSize="8.8"
                fontWeight="700"
                fill={it.m.color}
                stroke="var(--bg-elevated)"
                strokeWidth="3.2"
                paintOrder="stroke"
              >
                {it.s.sr.toFixed(1)}%
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Part B: 5 Causal Rollout Pairs */}
      <div className="vla-bench-vid-wrap">
        <div className="vla-bench-vid-bar" role="group" aria-label="Select causal rollout contrast">
          <span className="vla-primer-ctrl-label">Rollout contrast:</span>
          {ROLLOUT_CONTRASTS.map((c) => (
            <button
              key={c.id}
              type="button"
              data-vid-contrast={c.id}
              aria-pressed={contrastId === c.id}
              className={`vla-primer-pill ${contrastId === c.id ? 'is-active' : ''}`}
              onClick={() => {
                setBothPlaying(false);
                setContrastId(c.id);
              }}
            >
              {c.label}
            </button>
          ))}
          <button
            type="button"
            className={`vla-primer-pill vla-bench-sync-btn ${bothPlaying ? 'is-active' : ''}`}
            onClick={toggleBoth}
          >
            {bothPlaying ? '❚❚ Pause both' : '▶ Play pair'}
          </button>
        </div>

        <div className="vla-bench-vid-grid">
          {[
            { side: contrast.left, ref: leftRef, keyPrefix: 'L' },
            { side: contrast.right, ref: rightRef, keyPrefix: 'R' },
          ].map(({ side, ref, keyPrefix }) => (
            <div key={`${contrast.id}-${keyPrefix}`} className="vla-bench-vid-card">
              <div className="vla-bench-vid-head">
                <span className="vla-bench-vid-model">
                  <i className="vla-wiring-preset-dot" style={{ background: side.color }} />
                  <strong>{side.model}</strong>
                </span>
                <span className={`vla-bench-outcome is-${side.badgeTone}`}>{side.badge}</span>
              </div>
              <div className="vla-bench-vid-stage">
                <video
                  ref={ref}
                  key={side.src}
                  src={side.src}
                  controls
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="vla-bench-video"
                />
              </div>
              <div className="vla-bench-vid-foot">
                <span>3rd-Person (left) · Wrist (right)</span>
                <span>{contrast.nominalTask}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </BenchCard>
  );
}

/* ==========================================================================
   Figure 2 · Audit & Causal De-Confounding Protocol (+ Confounder Taxonomy)
   ========================================================================== */

const PROTOCOL_STAGES = [
  {
    id: 'lang',
    num: '01',
    title: 'Language & Stop-Grad',
    sub: 'RQ1 (H1) · 7 probes + 3k abl.',
    color: PAL.amber,
    detail:
      'Tests null_prompt, generic_prompt (“do the task”), unrelated cross_scene_prompt, full/verb/noun paraphrases, and swapped_target BDDL compliance across 4 checkpoints (incl. SmolVLA-Plus), paired with a 3-seed 1k→3k Meta-World VLM freeze/unfreeze trajectory.',
    specs: ['7 prompt edits', 'SmolVLA-Plus control', '3k-step stop-grad'],
  },
  {
    id: 'cf',
    num: '02',
    title: 'Sensory, State & Clutter',
    sub: 'RQ2 (H2, H3) · 9 probes + 3 ctrls',
    color: PAL.rose,
    detail:
      'Isolates wrist vs. 3rd-person routing (mask_wrist, mask_agentview, mask_both), proprioception dropout (mask_state), and object-constellation vs. color/table shortcuts (table_recolor, remove_distractors). De-confounds via pi05_quantiles twin, SmolVLA-Plus, and 3-seed Meta-World state dropout (p=0.5).',
    specs: ['pi05_quantiles twin', 'SmolVLA-Plus data ctrl', 'State-dropout p=0.5'],
  },
  {
    id: 'chunk',
    num: '03',
    title: 'Horizon & Shift Timing',
    sub: 'RQ3 (H4) · 864 sweep + t=35',
    color: PAL.teal,
    detail:
      'Pairs a balanced 864-episode execution-horizon sweep (5, 10, 25, 30/50 steps on nominal + reset pose_jitter) with a mid-episode shift control (t=35 nudge mid-approach) and SmolVLA-Plus layout augmentation to separate initial-frame overfitting from closed-loop reactivity.',
    specs: ['864 horizon rollouts', 'Reset t=0 vs. Mid t=35', 'SR · Hz · L2 jerk'],
  },
  {
    id: 'transfer',
    num: '04',
    title: 'Transfer & Soft Prompts',
    sub: 'RQ4 (H5) · 144 runs + 2 ctrls',
    color: PAL.violet,
    detail:
      '144-run Sawyer 4-DoF transfer sweep (ACT, Diffusion, frozen SmolVLA, X-VLA across 4 tasks × 3 budgets × 3 seeds) plus two single-factor controls: X-VLA train_soft_prompts=False tie and same-data 50-demo alignment probing against SmolVLA.',
    specs: ['144/144 transfer runs', 'Soft-prompt ablation', 'Same-data alignment'],
  },
];

const TAXONOMY_ROWS = [
  {
    model: 'SmolVLA',
    ckpt: 'smolvla_libero',
    color: PAL.cobalt,
    params: '450.0M (99.9M tr.)',
    backbone: 'SmolVLM2-500M',
    routing: 'Both views in prefix; cont. state_proj',
    tokens: '64 (PixelShuffle)',
    action: 'Rel. ΔEEF (H=50, n=10)',
    recipe: '~22.9k eps; LIBERO 25k unfrozen, MEAN_STD, empty_cam=0',
  },
  {
    model: 'SmolVLA-Plus',
    ckpt: 'smolvla_libero_plus',
    color: PAL.amber,
    params: '450.0M (identical)',
    backbone: 'SmolVLM2-500M',
    routing: 'Identical to SmolVLA',
    tokens: '64 (identical)',
    action: 'Rel. ΔEEF (H=50, n=10)',
    recipe: 'Same arch; 14,347 LIBERO-Plus visual/layout eps (40 prompts), empty_cam=2',
  },
  {
    model: 'X-VLA',
    ckpt: 'xvla-libero',
    color: PAL.teal,
    params: '879.5M (311.0M tr.)',
    backbone: 'Florence-2 + 32 soft prompts',
    routing: 'Asymmetric: agentview+text in BART; wrist aux_visual',
    tokens: '577 (DaViT)',
    action: 'Abs. EE6D (H=30, n=30)',
    recipe: '~290k multi-robot eps; LIBERO 30k, IDENTITY norm, empty_cam=1',
  },
  {
    model: 'π₀.₅',
    ckpt: 'pi05_libero_ft_v044',
    color: PAL.violet,
    params: '4,143.4M (eval-only)',
    backbone: 'PaliGemma-3B + Gemma-300M',
    routing: 'Symmetric: both views + text-discretized state in KV',
    tokens: '256 (SigLIP)',
    action: 'Rel. ΔEEF (H=50, n=10)',
    recipe: 'Web + robot co-training (KI); LIBERO double-FT, MEAN_STD (non_q)',
  },
  {
    model: 'π₀.₅-Quantiles',
    ckpt: 'pi05_..._quantiles',
    color: PAL.lavender,
    params: '4,143.4M (identical)',
    backbone: 'PaliGemma-3B + Gemma-300M',
    routing: 'Identical to π₀.₅',
    tokens: '256 (identical)',
    action: 'Rel. ΔEEF (H=50, n=10)',
    recipe: 'Exact twin of π₀.₅ differing only in QUANTILES [-1, 1] state/action norm',
  },
  {
    model: 'ACT / Diffusion',
    ckpt: 'From scratch (MW)',
    color: PAL.slate,
    params: '51.6M / 262.8M',
    backbone: 'ResNet-18 (no VLM)',
    routing: 'Single 480×480 RGB + cont. 4-D proprio',
    tokens: 'Spatial grid',
    action: '4-DoF ΔEEF (H=20 / 16)',
    recipe: 'Meta-World scratch controls (batch 16, const. LR 1e-4, no EMA)',
  },
];

export function SmallVlaBenchProtocol() {
  const [tab, setTab] = useState('stages'); // 'stages' | 'taxonomy'
  const [stageId, setStageId] = useState('lang');
  const active = PROTOCOL_STAGES.find((s) => s.id === stageId) || PROTOCOL_STAGES[0];

  return (
    <BenchCard
      chartId="small-vla-bench-protocol"
      title="Figure 2 · Audit &amp; Causal De-Confounding Protocol"
      subtitle="Switch between the 4-stage causal audit pipeline (7,800 LIBERO + 144 Meta-World + 3 ablations) and the Architecture × Training-Recipe Confounder Taxonomy."
      takeawayLead="Comparing off-the-shelf checkpoints alone cannot separate architecture from training recipes."
      takeaway="Pairing locked-seed counterfactual probes with twin Hugging Face checkpoints and controlled single-factor Meta-World ablations isolates what is data-fixable from deeper checkpoint signatures."
      tabs={[
        { id: 'stages', label: 'Protocol & Causal Controls' },
        { id: 'taxonomy', label: 'Architecture × Recipe Taxonomy' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      readout={
        tab === 'stages' ? (
          <div>
            <div className="sci-readout-pills">
              <span className="sci-readout-pill">
                <strong style={{ color: active.color }}>
                  {active.num} · {active.title}
                </strong>
              </span>
              {active.specs.map((sp) => (
                <span key={sp} className="sci-readout-pill">
                  <strong>{sp}</strong>
                </span>
              ))}
            </div>
            <div className="sci-readout-region">{active.detail}</div>
          </div>
        ) : (
          <div className="sci-readout-region">
            Released checkpoints co-vary across backbone scale, camera routing, visual tokens, action coordinate frame,
            pretraining corpus, normalization, and empty-camera dropout — making explicit twin and single-factor controls
            essential before attributing a failure to architecture.
          </div>
        )
      }
      footerNote="All evaluations and local ablations run under LeRobot v0.7.1 on one Apple M4 Pro (20-core MPS GPU, 48 GB unified RAM) with verified CPU-vs-MPS parity (step-0 max Δ ≤ 3.51×10⁻³)."
    >
      {tab === 'stages' ? (
        <>
          <div className="vla-bench-proto-grid" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }} role="group" aria-label="Causal audit stages">
            {PROTOCOL_STAGES.map((st) => {
              const isAct = st.id === stageId;
              return (
                <button
                  key={st.id}
                  type="button"
                  data-proto-stage={st.id}
                  aria-pressed={isAct}
                  className={`vla-bench-proto-card ${isAct ? 'is-active' : ''}`}
                  style={{ borderTopColor: st.color }}
                  onClick={() => setStageId(st.id)}
                >
                  <div className="vla-bench-proto-num" style={{ color: st.color }}>
                    {st.num}
                  </div>
                  <div className="vla-bench-proto-title">{st.title}</div>
                  <div className="vla-bench-proto-sub">{st.sub}</div>
                </button>
              );
            })}
          </div>
          <div className="vla-bench-panel-strip">
            <span className="vla-wiring-spec-chip">
              <span>LIBERO Rollouts:</span> <strong>7,800 eps (2,400 nom + 4,536 probes/twins + 864 sweep)</strong>
            </span>
            <span className="vla-wiring-spec-chip">
              <span>Twin HF Controls:</span> <strong>SmolVLA-Plus · π₀.₅-Quantiles</strong>
            </span>
            <span className="vla-wiring-spec-chip">
              <span>Meta-World Controls:</span> <strong>Stop-Grad 3k · State-Drop · Soft-Prompts</strong>
            </span>
          </div>
        </>
      ) : (
        <div className="vla-bench-table-wrap">
          <table className="jax-parity-table is-dense">
            <thead>
              <tr>
                <th>Checkpoint</th>
                <th>Params</th>
                <th>Camera &amp; State Routing</th>
                <th>Tokens</th>
                <th>Action Space</th>
                <th>Verified Training Confounders</th>
              </tr>
            </thead>
            <tbody>
              {TAXONOMY_ROWS.map((r) => (
                <tr key={r.model}>
                  <td style={{ fontWeight: 700, color: r.color, whiteSpace: 'nowrap' }}>{r.model}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{r.params}</td>
                  <td>{r.routing}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{r.tokens}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{r.action}</td>
                  <td>{r.recipe}</td>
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
   Figure 3 (RQ1 · H1) · Language Shortcuts, Bag-of-Nouns & Stop-Gradient
   ========================================================================== */

/* Non-model shortcut-type palette (zero overlap with model colors cobalt/amber/teal/violet) */
const BYPASS_SERIES = [
  {
    id: 'null_prompt',
    label: 'Empty Prompt “”',
    short: 'Empty “”',
    color: PAL.rose,
    dashed: false,
    dashArray: undefined,
    xOff: -6,
    shape: 'circle',
    desc: 'Zero text tokens (“”). Solving the task with no prompt exposes pure visual or initial-state shortcuts.',
  },
  {
    id: 'generic_prompt',
    label: 'Generic (“do the task”)',
    short: 'Generic',
    color: 'var(--vla-shortcut-generic)',
    dashed: true,
    dashArray: '7 3',
    xOff: 0,
    shape: 'square',
    desc: 'Non-empty neutral string (“do the task”) — matches Empty “” closely, ruling out empty-token tokenizer artifacts.',
  },
  {
    id: 'cross_scene_prompt',
    label: 'Unrelated Cross-Scene',
    short: 'Cross-Scene',
    color: 'var(--vla-shortcut-cross)',
    dashed: true,
    dashArray: '3 3',
    xOff: 6,
    shape: 'diamond',
    desc: 'Fluent instruction from a different LIBERO suite — solving the old scene task proves active visual override of valid text.',
  },
];

const SCALE_MODELS = [
  { id: 'smolvla', name: 'SmolVLA', tag: 'SmolVLA (+Plus)', params: '450M', paramsM: 450.0 },
  { id: 'xvla', name: 'X-VLA', tag: 'X-VLA', params: '880M', paramsM: 879.5 },
  { id: 'pi05', name: 'π₀.₅', tag: 'π₀.₅', params: '4.1B', paramsM: 4143.4 },
];

export function SmallVlaBenchRq1Language() {
  const [view, setView] = useState('shortcuts'); // 'shortcuts' | 'lexical' | 'stopgrad'
  const [scope, setScope] = useState('all');
  const [lexSub, setLexSub] = useState('noun_verb'); // 'noun_verb' | 'swap'
  const [sgTask, setSgTask] = useState('MACRO_AVG');
  const [hoverInfo, setHoverInfo] = useState(null);

  const scopeData = BENCH_LANG_DATA[scope];
  const scopeMeta = SUITE_SCOPES.find((s) => s.id === scope) || SUITE_SCOPES[0];
  const lexScope = scope === 'libero_object' || scope === 'libero_goal' ? scope : 'all';
  const lexScopeData = BENCH_LANG_DATA[lexScope];

  /* Tab 1: Prompt Ignorance vs. Number of Parameters (True Log-Scale X-Axis, Non-Model Shortcut Colors) */
  const renderBypassScaleSvg = () => {
    const W = 740;
    const H = 296;
    const padL = 62;
    const padR = 118;
    const padT = 40;
    const padB = 48;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const yAt = (v) => padT + plotH * (1 - v / 100);
    const logMin = Math.log10(340);
    const logMax = Math.log10(5200);
    const xParam = (paramsM) => padL + ((Math.log10(paramsM) - logMin) / (logMax - logMin)) * plotW;

    const paramTicks = [
      { m: 500, label: '500M' },
      { m: 1000, label: '1B' },
      { m: 2000, label: '2B' },
      { m: 4000, label: '4B' },
    ];

    const xPi = xParam(4143.4);
    const endLabels = stackLabelsY(
      BYPASS_SERIES.map((s) => {
        const d = scopeData.pi05[s.id];
        return {
          s,
          sr: d.sr,
          rawY: yAt(d.sr),
        };
      }),
      15,
      padT + 8,
      padT + plotH - 6
    );

    const renderMarker = (shape, cx, cy, color, hollow = false) => {
      const fill = hollow ? 'var(--bg-elevated)' : color;
      const stroke = hollow ? color : 'var(--bg-elevated)';
      const sw = hollow ? '1.8' : '1.3';
      if (shape === 'diamond') {
        return (
          <rect
            x={cx - 4.0}
            y={cy - 4.0}
            width="8.0"
            height="8.0"
            transform={`rotate(45 ${cx} ${cy})`}
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
        );
      }
      if (shape === 'square') {
        return (
          <rect
            x={cx - 3.8}
            y={cy - 3.8}
            width="7.6"
            height="7.6"
            rx="1.2"
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
        );
      }
      return <circle cx={cx} cy={cy} r={hollow ? '4.0' : '4.4'} fill={fill} stroke={stroke} strokeWidth={sw} />;
    };

    return (
      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label="Prompt-bypass shortcut rate versus number of parameters on a log scale across Empty, Generic, and Unrelated Cross-Scene prompts"
          style={{ touchAction: 'pan-y', display: 'block' }}
          onMouseLeave={() => setHoverInfo(null)}
        >
          {/* Shaded semantic zones: top rose = ignores prompt, bottom green = obeys text */}
          <rect
            x={padL}
            y={yAt(100)}
            width={plotW}
            height={yAt(25) - yAt(100)}
            fill={PAL.rose}
            fillOpacity="0.045"
          />
          <rect
            x={padL}
            y={yAt(10)}
            width={plotW}
            height={yAt(0) - yAt(10)}
            fill={PAL.emerald}
            fillOpacity="0.06"
          />
          <text
            x={padL + 8}
            y={padT + 13}
            fontSize="8.2"
            fontWeight="700"
            letterSpacing="0.05em"
            fill={PAL.rose}
          >
            ▲ IGNORES PROMPT · VISUAL SCENE SHORTCUT ZONE
          </text>
          <text
            x={padL + plotW - 6}
            y={yAt(3.5)}
            textAnchor="end"
            fontSize="7.9"
            fontWeight="700"
            letterSpacing="0.04em"
            fill={PAL.emerald}
          >
            OBEYS TEXT (≈ 0% WITHOUT VALID PROMPT)
          </text>

          {/* Horizontal Y grid + ticks */}
          {[0, 25, 50, 75, 100].map((v) => {
            const yy = yAt(v);
            return (
              <g key={`by-${v}`}>
                <line x1={padL} y1={yy} x2={padL + plotW} y2={yy} className="sci-grid-line" />
                <text x={padL - 8} y={yy + 3.5} textAnchor="end" className="sci-tick-label">
                  {v}%
                </text>
              </g>
            );
          })}

          {/* Numeric log-scale X ticks along bottom */}
          {paramTicks.map((tk) => {
            const gx = xParam(tk.m);
            return (
              <g key={`xt-${tk.label}`}>
                <line x1={gx} y1={padT} x2={gx} y2={H - padB} className="sci-grid-line" />
                <text x={gx} y={H - 27} textAnchor="middle" className="sci-tick-label">
                  {tk.label}
                </text>
              </g>
            );
          })}

          {/* Neutral vertical checkpoint reference lines + top annotations at exact parameter counts */}
          {SCALE_MODELS.map((m) => {
            const cx = xParam(m.paramsM);
            return (
              <g key={`ref-${m.id}`}>
                <line
                  x1={cx}
                  y1={padT - 4}
                  x2={cx}
                  y2={H - padB}
                  stroke="var(--border-strong)"
                  strokeWidth="1.1"
                  strokeDasharray="2 3"
                />
                <text x={cx} y={15} textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
                  {m.tag}
                </text>
                <text x={cx} y={27} textAnchor="middle" fontSize="8.0" fill="var(--text-subtle)">
                  {m.params}
                </text>
              </g>
            );
          })}

          {/* Scaling curves across the 3 strictly increasing parameter sizes (450M -> 880M -> 4.1B) */}
          {BYPASS_SERIES.map((s) => {
            const pathD = SCALE_MODELS.map((m, mi) => {
              const d = scopeData[m.id][s.id];
              return `${mi === 0 ? 'M' : 'L'}${(xParam(m.paramsM) + s.xOff).toFixed(1)},${yAt(d.sr).toFixed(1)}`;
            }).join(' ');
            const plusD = scopeData.smolvla_plus?.[s.id];
            const plusX = xParam(450.0) + 20 + s.xOff * 0.7;
            return (
              <g key={`ser-${s.id}`}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={s.dashed ? '2.1' : '2.4'}
                  strokeDasharray={s.dashArray}
                  strokeOpacity="0.9"
                />
                {SCALE_MODELS.map((m) => {
                  const d = scopeData[m.id][s.id];
                  const cx = xParam(m.paramsM) + s.xOff;
                  const cy = yAt(d.sr);
                  const yLo = yAt(d.ciLo);
                  const yHi = yAt(d.ciHi);
                  return (
                    <g
                      key={`pt-${s.id}-${m.id}`}
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={() =>
                        setHoverInfo({
                          title: `${m.name} (${m.params}) · ${s.label}`,
                          color: s.color,
                          stat: `${d.sr.toFixed(1)}% [${d.ciLo.toFixed(1)}, ${d.ciHi.toFixed(1)}] (${d.k}/${d.n})`,
                          extra: `Nominal baseline: ${d.nomPaired.toFixed(1)}%`,
                          desc: s.desc,
                        })
                      }
                      onClick={() =>
                        setHoverInfo({
                          title: `${m.name} (${m.params}) · ${s.label}`,
                          color: s.color,
                          stat: `${d.sr.toFixed(1)}% [${d.ciLo.toFixed(1)}, ${d.ciHi.toFixed(1)}] (${d.k}/${d.n})`,
                          extra: `Nominal baseline: ${d.nomPaired.toFixed(1)}%`,
                          desc: s.desc,
                        })
                      }
                    >
                      <line x1={cx} y1={yLo} x2={cx} y2={yHi} stroke={s.color} strokeWidth="1.4" strokeOpacity="0.85" />
                      <line x1={cx - 3} y1={yLo} x2={cx + 3} y2={yLo} stroke={s.color} strokeWidth="1.2" />
                      <line x1={cx - 3} y1={yHi} x2={cx + 3} y2={yHi} stroke={s.color} strokeWidth="1.2" />
                      {renderMarker(s.shape, cx, cy, s.color, false)}
                    </g>
                  );
                })}

                {/* Same-size 450M twin (SmolVLA-Plus): hollow marker right beside 450M, not linked into scaling line */}
                {plusD && (
                  <g
                    key={`pt-plus-${s.id}`}
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() =>
                      setHoverInfo({
                        title: `SmolVLA-Plus (450M · L+ twin) · ${s.label}`,
                        color: s.color,
                        stat: `${plusD.sr.toFixed(1)}% [${plusD.ciLo.toFixed(1)}, ${plusD.ciHi.toFixed(1)}] (${plusD.k}/${plusD.n})`,
                        extra: `Same 450M size · Nominal ${plusD.nomPaired.toFixed(1)}%`,
                        desc: 'Same 450M architecture trained on LIBERO-Plus — plotted as a hollow twin right at 450M; stays near 0% on all invalid prompts.',
                      })
                    }
                  >
                    <line
                      x1={plusX}
                      y1={yAt(plusD.ciLo)}
                      x2={plusX}
                      y2={yAt(plusD.ciHi)}
                      stroke={s.color}
                      strokeWidth="1.2"
                      strokeOpacity="0.65"
                    />
                    {renderMarker(s.shape, plusX, yAt(plusD.sr), s.color, true)}
                  </g>
                )}
              </g>
            );
          })}

          {/* De-overlapped right-hand series callouts */}
          {endLabels.map((it) => (
            <g key={`el-${it.s.id}`} style={{ pointerEvents: 'none' }}>
              <line
                x1={xPi + it.s.xOff + 5}
                y1={it.rawY}
                x2={padL + plotW + 10}
                y2={it.ly}
                stroke={it.s.color}
                strokeWidth="1"
                strokeOpacity="0.6"
              />
              <text x={padL + plotW + 13} y={it.ly + 3.2} fontSize="8.8" fontWeight="700" fill={it.s.color}>
                {it.s.short} ({it.sr.toFixed(0)}%)
              </text>
            </g>
          ))}

          {/* Explicit Y & X axis labels */}
          <text
            x={16}
            y={padT + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 16 ${padT + plotH / 2})`}
            className="sci-axis-label"
            fontSize="8.6"
          >
            Shortcut Completion Rate (%)
          </text>
          <text x={padL + plotW / 2} y={H - 8} textAnchor="middle" className="sci-axis-label" fontSize="8.6">
            Number of Parameters (log scale · {scopeMeta.label})
          </text>
        </svg>
      </div>
    );
  };

  /* Tab 2A: Bag-of-Nouns Paired ΔSR Dumbbell (Verb-Only -> Noun-Only Drop in pp) */
  const renderNounVerbDumbbellSvg = () => {
    const W = 740;
    const rowH = 52;
    const padL = 142;
    const padR = 44;
    const padT = 30;
    const padB = 48;
    const rows = [VLA4_MODELS[3], VLA4_MODELS[2], VLA4_MODELS[1], VLA4_MODELS[0]]; // pi05 -> xvla -> smolvla_plus -> smolvla
    const H = padT + rows.length * rowH + padB;
    const plotW = W - padL - padR;
    const minX = -95;
    const maxX = 12;
    const xAt = (v) => padL + ((Math.max(minX, Math.min(maxX, v)) - minX) / (maxX - minX)) * plotW;

    return (
      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label="Horizontal paired delta-SR dumbbell showing sharp drop from verb-only paraphrases to noun-only paraphrases across all four checkpoints"
          style={{ touchAction: 'pan-y', display: 'block' }}
          onMouseLeave={() => setHoverInfo(null)}
        >
          <text x={xAt(-48)} y={14} textAnchor="middle" fontSize="8.3" fontWeight="700" letterSpacing="0.05em" fill={PAL.rose}>
            ← LARGER DROP FROM NOMINAL (ΔSR IN pp)
          </text>
          <text x={xAt(0)} y={14} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text-subtle)">
            NOMINAL (0 pp)
          </text>

          {[-90, -75, -60, -45, -30, -15, 0].map((v) => {
            const gx = xAt(v);
            return (
              <g key={`nvx-${v}`}>
                <line
                  x1={gx}
                  y1={padT - 6}
                  x2={gx}
                  y2={H - padB + 4}
                  className={v === 0 ? 'sci-zero-line' : 'sci-grid-line'}
                  strokeDasharray={v === 0 ? '4 3' : undefined}
                />
                <text x={gx} y={H - 27} textAnchor="middle" className="sci-tick-label">
                  {v === 0 ? '0 pp' : `${v} pp`}
                </text>
              </g>
            );
          })}

          <text
            x={16}
            y={padT + (rows.length * rowH) / 2}
            textAnchor="middle"
            transform={`rotate(-90 16 ${padT + (rows.length * rowH) / 2})`}
            className="sci-axis-label"
            fontSize="8.5"
          >
            VLA Checkpoint
          </text>
          <text x={padL + plotW / 2} y={H - 8} textAnchor="middle" className="sci-axis-label" fontSize="8.5">
            Paired Change vs. Nominal (ΔSR, percentage points)
          </text>

          {rows.map((m, ri) => {
            const cy = padT + (ri + 0.5) * rowH;
            const vp = lexScopeData[m.id].verb_paraphrase;
            const np = lexScopeData[m.id].noun_paraphrase;
            const gap = np.dSr - vp.dSr; // negative number (extra noun penalty)
            const xV = xAt(vp.dSr);
            const xN = xAt(np.dSr);
            const midX = (xV + xN) / 2;
            return (
              <g
                key={`nvr-${m.id}`}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() =>
                  setHoverInfo({
                    title: `${m.name} · Verb vs. Noun Paraphrase`,
                    color: m.color,
                    stat: `Verb ${vp.dSr.toFixed(1)} pp (${vp.sr.toFixed(1)}%) → Noun ${np.dSr.toFixed(1)} pp (${np.sr.toFixed(1)}%)`,
                    extra: `Extra noun penalty: ${gap.toFixed(1)} pp`,
                    desc: 'Holding verbs verbatim while swapping only object/receptacle nouns triggers an immediate 16.7–40.0 pp drop across every checkpoint — and SmolVLA-Plus matches SmolVLA identically.',
                  })
                }
              >
                <rect x="6" y={cy - rowH / 2 + 3} width={W - 12} height={rowH - 6} rx="3" fill={m.color} fillOpacity="0.035" />
                <text x={padL - 12} y={cy - 1} textAnchor="end" fontSize="10.2" fontWeight="700" fill={m.color}>
                  {m.name}
                </text>
                <text x={padL - 12} y={cy + 12} textAnchor="end" fontSize="8.0" fill="var(--text-subtle)">
                  {m.params}
                </text>

                {/* Verb CI (slightly above) */}
                <line
                  x1={xAt(vp.dLo)}
                  y1={cy - 7}
                  x2={xAt(vp.dHi)}
                  y2={cy - 7}
                  stroke={m.color}
                  strokeWidth="1.25"
                  strokeDasharray="3 2"
                  strokeOpacity="0.65"
                />
                {/* Noun CI (slightly below) */}
                <line
                  x1={xAt(np.dLo)}
                  y1={cy + 7}
                  x2={xAt(np.dHi)}
                  y2={cy + 7}
                  stroke={m.color}
                  strokeWidth="1.45"
                  strokeOpacity="0.85"
                />

                {/* Bold left-pointing noun-drop arrow */}
                <line x1={xV - 6} y1={cy} x2={xN + 8} y2={cy} stroke={PAL.rose} strokeWidth="2.6" strokeOpacity="0.88" />
                <polygon points={`${xN + 5},${cy} ${xN + 12.5},${cy - 4.2} ${xN + 12.5},${cy + 4.2}`} fill={PAL.rose} />

                {/* Verb hollow marker */}
                <circle cx={xV} cy={cy} r="5.2" fill="var(--bg-elevated)" stroke={m.color} strokeWidth="2.3" />
                {/* Noun filled marker */}
                <circle cx={xN} cy={cy} r="5.4" fill={m.color} stroke="var(--bg-elevated)" strokeWidth="1.5" />

                {/* Direct noun-penalty callout pill right above the arrow */}
                <text
                  x={midX}
                  y={cy - 10}
                  textAnchor="middle"
                  fontSize="8.8"
                  fontWeight="800"
                  fill={PAL.rose}
                  stroke="var(--bg-elevated)"
                  strokeWidth="3"
                  paintOrder="stroke"
                >
                  {gap.toFixed(0)} pp (noun)
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  /* Tab 2B: Swapped Target Diverging Butterfly (Left = Old Habit ↓ | Right = Obeys New Target ↑) */
  const renderSwapButterflySvg = () => {
    const W = 740;
    const rowH = 50;
    const padL = 126;
    const padR = 24;
    const padT = 32;
    const padB = 48;
    const rows = [VLA4_MODELS[3], VLA4_MODELS[2], VLA4_MODELS[1], VLA4_MODELS[0]];
    const H = padT + rows.length * rowH + padB;
    const plotW = W - padL - padR;
    const xZero = padL + plotW * 0.44;
    const scaleL = (plotW * 0.44) / 80; // up to 80% habit on left
    const scaleR = (plotW * 0.56) / 105; // up to 105% compliance on right

    return (
      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label="Diverging butterfly chart contrasting old-task habit rate on the left versus swapped-target compliance on the right"
          style={{ touchAction: 'pan-y', display: 'block' }}
          onMouseLeave={() => setHoverInfo(null)}
        >
          <rect x={padL} y={padT - 8} width={xZero - padL} height={H - padT - padB + 12} fill={PAL.rose} fillOpacity="0.045" rx="3" />
          <rect x={xZero} y={padT - 8} width={W - padR - xZero} height={H - padT - padB + 12} fill={PAL.emerald} fillOpacity="0.04" rx="3" />

          <text x={(padL + xZero) / 2} y={14} textAnchor="middle" fontSize="8.3" fontWeight="700" letterSpacing="0.05em" fill={PAL.rose}>
            ← EXECUTES OLD HABIT (IGNORES TEXT)
          </text>
          <text x={(xZero + W - padR) / 2} y={14} textAnchor="middle" fontSize="8.3" fontWeight="700" letterSpacing="0.05em" fill={PAL.emerald}>
            OBEYS NEW SWAPPED PROMPT →
          </text>

          {[75, 50, 25].map((v) => {
            const gx = xZero - v * scaleL;
            return (
              <g key={`sl-${v}`}>
                <line x1={gx} y1={padT - 6} x2={gx} y2={H - padB + 4} className="sci-grid-line" />
                <text x={gx} y={H - 27} textAnchor="middle" className="sci-tick-label">
                  {v}%
                </text>
              </g>
            );
          })}
          <line x1={xZero} y1={padT - 8} x2={xZero} y2={H - padB + 4} className="sci-zero-line" strokeWidth="1.5" />
          <text x={xZero} y={H - 27} textAnchor="middle" className="sci-tick-label" fontWeight="700">
            0%
          </text>
          {[25, 50, 75, 100].map((v) => {
            const gx = xZero + v * scaleR;
            return (
              <g key={`sr-${v}`}>
                <line x1={gx} y1={padT - 6} x2={gx} y2={H - padB + 4} className="sci-grid-line" />
                <text x={gx} y={H - 27} textAnchor="middle" className="sci-tick-label">
                  {v}%
                </text>
              </g>
            );
          })}

          <text
            x={16}
            y={padT + (rows.length * rowH) / 2}
            textAnchor="middle"
            transform={`rotate(-90 16 ${padT + (rows.length * rowH) / 2})`}
            className="sci-axis-label"
            fontSize="8.5"
          >
            VLA Checkpoint
          </text>
          <text x={padL + plotW / 2} y={H - 8} textAnchor="middle" className="sci-axis-label" fontSize="8.5">
            Old-Task Habit Rate (%)   ·   Swapped-Target Compliance (%)
          </text>

          {rows.map((m, ri) => {
            const cy = padT + (ri + 0.5) * rowH;
            const sw = scopeData[m.id].swapped_target;
            const xHab = xZero - sw.origHabit * scaleL;
            const xHabLo = xZero - sw.origHabitLo * scaleL;
            const xHabHi = xZero - sw.origHabitHi * scaleL;
            const xOk = xZero + sw.swapOk * scaleR;
            const xOkLo = xZero + sw.swapOkLo * scaleR;
            const xOkHi = xZero + sw.swapOkHi * scaleR;
            const xTch = xZero + sw.touch * scaleR;
            return (
              <g
                key={`swr-${m.id}`}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() =>
                  setHoverInfo({
                    title: `${m.name} · Swapped Target (${scopeMeta.short})`,
                    color: m.color,
                    stat: `Obeys new: ${sw.swapOk.toFixed(1)}% [${sw.swapOkLo.toFixed(1)}, ${sw.swapOkHi.toFixed(1)}] · Old habit: ${sw.origHabit.toFixed(1)}%`,
                    extra: `Touched new target: ${sw.touch.toFixed(1)}% (n = ${sw.n})`,
                    desc: 'Prompt asks for a different valid object on the same table. Left bars measure habitual replay of the old task; right bars measure true compliance.',
                  })
                }
              >
                <text x={padL - 10} y={cy + 3.5} textAnchor="end" fontSize="10.1" fontWeight="700" fill={m.color}>
                  {m.name}
                </text>
                {/* Left habit stem & bar */}
                <rect x={xHab} y={cy - 9} width={Math.max(1, xZero - xHab)} height="18" rx="2.5" fill={PAL.rose} fillOpacity="0.72" />
                <line x1={xHabLo} y1={cy} x2={xHabHi} y2={cy} stroke="var(--text)" strokeWidth="1.35" />
                <text x={xHabHi - 6} y={cy + 3.2} textAnchor="end" fontSize="8.8" fontWeight="700" fill={PAL.rose}>
                  {sw.origHabit.toFixed(1)}%
                </text>

                {/* Right compliance bar */}
                <rect x={xZero} y={cy - 9} width={Math.max(1, xOk - xZero)} height="18" rx="2.5" fill={m.color} fillOpacity="0.82" />
                <line x1={xOkLo} y1={cy} x2={xOkHi} y2={cy} stroke="var(--text)" strokeWidth="1.35" />
                {/* Touched new target hollow diamond */}
                <rect
                  x={xTch - 3.6}
                  y={cy - 3.6}
                  width="7.2"
                  height="7.2"
                  transform={`rotate(45 ${xTch} ${cy})`}
                  fill="var(--bg-elevated)"
                  stroke={m.color}
                  strokeWidth="1.8"
                />
                <text x={Math.max(xOkHi, xTch) + 8} y={cy + 3.2} textAnchor="start" fontSize="8.8" fontWeight="700" fill="var(--text)">
                  {sw.swapOk.toFixed(1)}%
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  /* Tab 3: Clean 2-Panel Stop-Gradient Trajectories (Shortcuts Diverge vs. Accuracy/Paraphrase) */
  const renderStopGradSplit = () => {
    const taskD = BENCH_STOPGRAD_DATA[sgTask];
    const panels = [
      {
        id: 'shortcuts',
        head: 'A · Vision-Only Shortcuts Diverge (↓ Better)',
        sub: 'Frozen climbs ↑ · Unfrozen drops 9× ↓',
        yLabel: 'Shortcut Rate (%)',
        conds: [
          { id: 'null_prompt', label: 'Empty “”', color: PAL.rose },
          { id: 'generic_prompt', label: 'Generic', color: 'var(--vla-shortcut-generic)' },
        ],
      },
      {
        id: 'perf',
        head: 'B · Nominal vs. Paraphrase (↑ Better)',
        sub: 'Both collapse on paraphrase (~35–38% ret.)',
        yLabel: 'Task Success Rate (%)',
        conds: [
          { id: 'nominal', label: 'Nominal', color: PAL.cobalt },
          { id: 'paraphrase', label: 'Paraphrase', color: PAL.teal },
        ],
      },
    ];

    const W = 360;
    const H = 242;
    const padL = 48;
    const padR = 18;
    const padT = 22;
    const padB = 46;
    const pW = W - padL - padR;
    const pH = H - padT - padB;
    const xStep = (st) => padL + ((st - 1000) / 2000) * (pW - 24) + 12;
    const yAt = (v) => padT + pH * (1 - v / 100);

    return (
      <div className="vla-bench-split2">
        {panels.map((pan) => (
          <div key={pan.id} className="vla-bench-mini-panel">
            <div className="vla-primer-panel-head">
              <span>{pan.head}</span>
              <span style={{ color: 'var(--text-subtle)', fontWeight: 500 }}>{pan.sub}</span>
            </div>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              width="100%"
              role="img"
              aria-label={pan.head}
              style={{ touchAction: 'pan-y', display: 'block' }}
              onMouseLeave={() => setHoverInfo(null)}
            >
              {[0, 25, 50, 75, 100].map((v) => (
                <g key={`sgy-${pan.id}-${v}`}>
                  <line x1={padL} y1={yAt(v)} x2={W - padR} y2={yAt(v)} className="sci-grid-line" />
                  <text x={padL - 6} y={yAt(v) + 3.2} textAnchor="end" className="sci-tick-label" fontSize="8.3">
                    {v}%
                  </text>
                </g>
              ))}
              {[1000, 2000, 3000].map((st) => (
                <g key={`sgx-${pan.id}-${st}`}>
                  <line x1={xStep(st)} y1={padT} x2={xStep(st)} y2={H - padB} className="sci-grid-line" />
                  <text x={xStep(st)} y={H - 25} textAnchor="middle" className="sci-tick-label" fontSize="8.5">
                    {st / 1000}k
                  </text>
                </g>
              ))}
              <text
                x={12}
                y={padT + pH / 2}
                textAnchor="middle"
                transform={`rotate(-90 12 ${padT + pH / 2})`}
                className="sci-axis-label"
                fontSize="8.2"
              >
                {pan.yLabel}
              </text>
              <text x={padL + pW / 2} y={H - 7} textAnchor="middle" className="sci-axis-label" fontSize="8.2">
                Meta-World Training Steps
              </text>
              {pan.conds.map((c) =>
                ['frozen_vlm', 'unfrozen_vlm'].map((reg) => {
                  const pts = taskD[reg][c.id];
                  const isFrz = reg === 'frozen_vlm';
                  const d = pts
                    .map((p, i) => `${i === 0 ? 'M' : 'L'}${xStep(p.step).toFixed(1)},${yAt(p.sr).toFixed(1)}`)
                    .join(' ');
                  const upper = pts.map((p) => `${xStep(p.step).toFixed(1)},${yAt(Math.min(100, p.sr + p.sd)).toFixed(1)}`);
                  const lower = [...pts]
                    .reverse()
                    .map((p) => `${xStep(p.step).toFixed(1)},${yAt(Math.max(0, p.sr - p.sd)).toFixed(1)}`);
                  return (
                    <g key={`sg-${pan.id}-${reg}-${c.id}`}>
                      <polygon points={[...upper, ...lower].join(' ')} fill={c.color} fillOpacity={isFrz ? '0.07' : '0.12'} />
                      <path
                        d={d}
                        fill="none"
                        stroke={c.color}
                        strokeWidth={isFrz ? '2.0' : '2.5'}
                        strokeDasharray={isFrz ? '5 3' : undefined}
                      />
                      {pts.map((p) => (
                        <circle
                          key={`sgp-${reg}-${c.id}-${p.step}`}
                          cx={xStep(p.step)}
                          cy={yAt(p.sr)}
                          r={isFrz ? '3.8' : '4.4'}
                          fill={isFrz ? 'var(--bg-elevated)' : c.color}
                          stroke={c.color}
                          strokeWidth={isFrz ? '2' : '1.4'}
                          style={{ cursor: 'pointer' }}
                          onMouseEnter={() =>
                            setHoverInfo({
                              title: `${isFrz ? 'Frozen VLM' : 'Unfrozen VLM'} · ${c.label} @ ${p.step.toLocaleString()} steps`,
                              color: c.color,
                              stat: `${p.sr.toFixed(1)} ± ${p.sd.toFixed(1)}% (3 seeds)`,
                              extra: sgTask === 'MACRO_AVG' ? 'Macro avg (Button + Drawer)' : sgTask,
                              desc: isFrz
                                ? 'Freezing SmolVLM2 converges faster nominally yet lets Empty/Generic shortcuts grow instead of preventing them.'
                                : 'Unfreezing SmolVLM2 actively suppresses vision-only shortcuts (3.3% Empty at 3k) while eroding paraphrase retention.',
                            })
                          }
                        />
                      ))}
                    </g>
                  );
                })
              )}
            </svg>
          </div>
        ))}
      </div>
    );
  };

  return (
    <BenchCard
      chartId="small-vla-bench-rq1-language"
      title="Figure 3 · Language Shortcuts, Bag-of-Nouns &amp; Stop-Gradient"
      subtitle={
        view === 'shortcuts'
          ? `Task completion without a valid instruction vs. model scale (${scopeMeta.label}; 95% Wilson CIs) + Language Reliance Index strip.`
          : view === 'lexical'
            ? lexSub === 'noun_verb'
              ? 'Paired ΔSR drop (pp) from Nominal: hollow circle = Verb-Only edit, filled circle = Noun-Only edit (rose arrow = extra noun penalty).'
              : `Swapped-target balance (${scopeMeta.label}): left = old habitual task (↓ better), right = compliant new target (↑ better; hollow diamond = touched).`
            : 'Controlled 3-seed Meta-World SmolVLA stop-gradient trajectories (1,000 → 3,000 steps; ±1 SD bands).'
      }
      takeawayLead="Larger VLAs rely heavily on visual scene shortcuts instead of listening to the prompt."
      takeaway="Replacing the instruction with a blank, generic, or unrelated prompt still triggers task completion in larger checkpoints, every model degrades sharply when object nouns are paraphrased, and freezing the vision-language backbone lets scene shortcuts grow rather than preventing them."
      tabs={[
        { id: 'shortcuts', label: 'Prompt Ignorance vs. Scale' },
        { id: 'lexical', label: 'Bag-of-Nouns & Swaps' },
        { id: 'stopgrad', label: 'Meta-World Stop-Grad (1k→3k)' },
      ]}
      activeTab={view}
      onTabChange={(v) => {
        setView(v);
        setHoverInfo(null);
      }}
      legend={
        view === 'shortcuts'
          ? [
              ...BYPASS_SERIES.map((s) => ({ label: s.label, color: s.color, dashed: s.dashed })),
              { label: 'SmolVLA-Plus (450M twin · hollow)', color: 'var(--vla-shortcut-cross)', hollow: true },
            ]
          : view === 'lexical'
            ? lexSub === 'noun_verb'
              ? [
                  { label: 'Verb-Only Edit (hollow)', color: PAL.slate, hollow: true },
                  { label: 'Noun-Only Edit (filled)', color: PAL.slate },
                  { label: 'Extra Noun Drop', color: PAL.rose },
                ]
              : [
                  { label: 'Old Habit (left ↓)', color: PAL.rose },
                  { label: 'Obeys Swapped Prompt (right ↑)', color: PAL.cobalt },
                  { label: 'Touched New Target (diamond)', color: PAL.slate, hollow: true },
                ]
            : [
                { label: 'Empty “”', color: PAL.rose },
                { label: 'Generic', color: 'var(--vla-shortcut-generic)' },
                { label: 'Nominal', color: PAL.cobalt },
                { label: 'Paraphrase', color: PAL.teal },
                { label: 'Frozen VLM (dashed)', color: PAL.slate, dashed: true },
                { label: 'Unfrozen VLM (solid)', color: PAL.slate },
              ]
      }
      readout={
        <div>
          <div className="sci-readout-pills">
            {hoverInfo ? (
              <>
                <span className="sci-readout-pill">
                  <strong style={{ color: hoverInfo.color }}>{hoverInfo.title}</strong>
                </span>
                <span className="sci-readout-pill">
                  <strong>{hoverInfo.stat}</strong>
                </span>
                <span className="sci-readout-pill">{hoverInfo.extra}</span>
              </>
            ) : view === 'stopgrad' ? (
              <>
                <span className="sci-readout-pill">
                  <strong>Frozen @ 3k:</strong> Nom 67.5% · Para 25.8% · <strong style={{ color: PAL.rose }}>Null 29.2%</strong> · Gen 40.8%
                </span>
                <span className="sci-readout-pill">
                  <strong>Unfrozen @ 3k:</strong> Nom 45.8% · Para 15.8% · <strong style={{ color: PAL.emerald }}>Null 3.3% (9×↓)</strong> · Gen 11.7%
                </span>
              </>
            ) : (
              VLA4_MODELS.map((m) => {
                const nl = scopeData[m.id]?.null_prompt;
                const sw = scopeData[m.id]?.swapped_target;
                const np = lexScopeData[m.id]?.noun_paraphrase;
                const vp = lexScopeData[m.id]?.verb_paraphrase;
                return (
                  <span key={m.id} className="sci-readout-pill">
                    <strong style={{ color: m.color }}>{m.name}</strong>:{' '}
                    {view === 'shortcuts' && nl
                      ? `Empty ${nl.sr.toFixed(1)}% · LRI ${nl.lri.toFixed(3)}`
                      : lexSub === 'noun_verb' && vp && np
                        ? `Verb ${vp.dSr.toFixed(0)} → Noun ${np.dSr.toFixed(0)} pp`
                        : sw
                          ? `Obey ${sw.swapOk.toFixed(1)}% · Habit ${sw.origHabit.toFixed(1)}%`
                          : ''}
                  </span>
                );
              })
            )}
          </div>
          <div className="sci-readout-region">
            {hoverInfo ? (
              hoverInfo.desc
            ) : view === 'stopgrad' ? (
              'Splitting shortcuts (left) from accuracy (right) makes the divergence immediate: freezing SmolVLM2 lets Empty/Generic shortcuts climb to 29.2%–40.8% while still failing paraphrases, whereas unfreezing pushes Empty down to 3.3% (9× lower).'
            ) : view === 'shortcuts' ? (
              'All three invalid-prompt lines climb sharply from ~0% at 450M (SmolVLA / SmolVLA-Plus) to 25%–63% at 880M–4.1B. Switch to Goal (shared scene) to watch shortcuts vanish, or Long to see them spike.'
            ) : lexSub === 'noun_verb' ? (
              'Every arrow shoots sharply left from Verb-Only to Noun-Only (extra −16.7 to −40.0 pp drop). Scaling visual data 8.5× in SmolVLA-Plus (still 40 verbatim prompts) leaves its noun drop identical to SmolVLA (−73.3 pp).'
            ) : (
              'SmolVLA-Plus expands compliance rightward by +17.5 pp (39.2% → 56.7%, 100% on Goal). Switch to Long (LIBERO-10) to see π₀.₅ pull far left (63.3% old habit) while X-VLA stays at 0.0% habit.'
            )}
          </div>
        </div>
      }
      footerNote="Tab 1 plots checkpoints at exact total parameter count on a log scale (hollow markers at 450M show identical-size SmolVLA-Plus; note that released checkpoints also co-vary in pretraining corpus and recipe). Error bars show exact 95% Wilson CIs (or 95% paired bootstrap CIs for ΔSR); Meta-World stop-grad plots 3-seed mean ± 1 SD."
    >
      {view === 'stopgrad' ? (
        <div className="vla-bridge-subbar" role="group" aria-label="Stop-gradient task scope">
          <span className="vla-primer-ctrl-label">Task scope:</span>
          {[
            { id: 'MACRO_AVG', label: 'Macro Avg (2 Tasks)' },
            { id: 'button-press-v3', label: 'Button Press' },
            { id: 'drawer-open-v3', label: 'Drawer Open' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={sgTask === t.id}
              className={`vla-primer-pill ${sgTask === t.id ? 'is-active' : ''}`}
              onClick={() => setSgTask(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="vla-bridge-subbar" role="group" aria-label="Language probe controls">
          {view === 'lexical' && (
            <>
              <span className="vla-primer-ctrl-label">Probe:</span>
              <button
                type="button"
                aria-pressed={lexSub === 'noun_verb'}
                className={`vla-primer-pill ${lexSub === 'noun_verb' ? 'is-active' : ''}`}
                onClick={() => {
                  setLexSub('noun_verb');
                  setHoverInfo(null);
                }}
              >
                Verb → Noun Drop (pp)
              </button>
              <button
                type="button"
                aria-pressed={lexSub === 'swap'}
                className={`vla-primer-pill ${lexSub === 'swap' ? 'is-active' : ''}`}
                onClick={() => {
                  setLexSub('swap');
                  setHoverInfo(null);
                }}
              >
                Swapped: Habit vs. Obey
              </button>
              <span className="vla-wiring-preset-sep" aria-hidden="true" />
            </>
          )}
          <span className="vla-primer-ctrl-label">Suite:</span>
          {(view === 'lexical' && lexSub === 'noun_verb'
            ? [
                { id: 'all', label: 'Object + Goal (n=30)' },
                { id: 'libero_object', label: 'Object' },
                { id: 'libero_goal', label: 'Goal' },
              ]
            : SUITE_SCOPES
          ).map((s) => {
            const cur = view === 'lexical' && lexSub === 'noun_verb' ? lexScope : scope;
            return (
              <button
                key={s.id}
                type="button"
                data-rq1-scope={s.id}
                aria-pressed={cur === s.id}
                className={`vla-primer-pill ${cur === s.id ? 'is-active' : ''}`}
                onClick={() => {
                  setScope(s.id);
                  setHoverInfo(null);
                }}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      )}

      {view === 'shortcuts'
        ? renderBypassScaleSvg()
        : view === 'lexical'
          ? lexSub === 'noun_verb'
            ? renderNounVerbDumbbellSvg()
            : renderSwapButterflySvg()
          : renderStopGradSplit()}

      {view === 'shortcuts' && (
        <div className="vla-bench-lri-strip">
          <div className="vla-bench-lri-head">
            <span>
              Language Reliance Index (<i>LRI</i> = 1 − SR<sub>null</sub> / SR<sub>nom</sub>) · {scopeMeta.label}
            </span>
            <span>0 = pure visual shortcut · 1 = strictly text-dependent</span>
          </div>
          <div className="vla-bench-lri-rows">
            {VLA4_MODELS.map((m) => {
              const nl = scopeData[m.id]?.null_prompt;
              if (!nl) return null;
              const pct = Math.max(0, Math.min(100, nl.lri * 100));
              const loPct = Math.max(0, Math.min(100, nl.lriLo * 100));
              const hiPct = Math.max(0, Math.min(100, nl.lriHi * 100));
              return (
                <div key={`lri-${m.id}`} className="vla-bench-lri-row">
                  <span className="vla-bench-lri-name" style={{ color: m.color }}>
                    {m.name}
                  </span>
                  <div className="vla-bench-lri-track">
                    <div className="vla-bench-lri-fill" style={{ width: `${pct}%`, background: m.color }} />
                    <div
                      className="vla-bench-lri-ci"
                      style={{ left: `${loPct}%`, width: `${Math.max(0.8, hiPct - loPct)}%` }}
                    />
                  </div>
                  <span className="vla-bench-lri-val">
                    <strong>{nl.lri.toFixed(3)}</strong> [{nl.lriLo.toFixed(2)}, {nl.lriHi.toFixed(2)}]
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </BenchCard>
  );
}

/* ==========================================================================
   Figure 4 (RQ2 · H2 & H3) · Sensory Routing, Proprioception & Simplification
   ========================================================================== */

const CF_ROWS = [
  { id: 'mask_both', label: 'Mask Both Cameras', note: 'Both RGB feeds zeroed — 0.0% across all models, ruling out blind state+text memorization.' },
  { id: 'mask_wrist', label: 'Mask Wrist Camera', note: 'Eye-in-hand RGB zeroed — catastrophic for every policy (0.0%–1.7%, incl. SmolVLA-Plus 0/20 check).' },
  {
    id: 'mask_state',
    label: 'Mask State (Proprio.)',
    note: 'Stark 0.0% vs. 98.3% divide: SmolVLA, SmolVLA-Plus, and X-VLA collapse to 0.0%, while π₀.₅ (and π₀.₅-Quantiles at 100.0%) stay invariant.',
  },
  {
    id: 'mask_agentview',
    label: 'Mask 3rd-Person View',
    note: 'X-VLA collapses to 6.7% (−91.7 pp), SmolVLA to 25.0%, π₀.₅ holds 63.3% — yet same-arch SmolVLA-Plus surges to 98.3% (+73.3 pp over SmolVLA!).',
  },
  {
    id: 'remove_distractors',
    label: 'Remove Clutter (Simplif.)',
    note: 'Simplification Paradox falsified as a 64-token limit: smolvla_libero drops −30.0 pp (61.7%), yet identical-arch SmolVLA-Plus holds at 96.7% (0.0 pp ΔSR; 100% on Long)!',
  },
  { id: 'table_recolor', label: 'Table Surface Recolor', note: 'Recoloring the tabletop leaves all three VLAs invariant (90.0%–98.3%), isolating SmolVLA’s clutter drop to object-constellation layout.' },
  { id: 'color_jitter', label: 'Lighting / Color Jitter', note: 'Strong photometric robustness across all three primary VLAs (90.0%–98.3%).' },
  { id: 'target_recolor', label: 'Target Object Recolor', note: 'Solid cyan recoloring barely shifts X-VLA (98.3%), π₀.₅ (98.3%), or SmolVLA (88.3%).' },
  { id: 'add_distractor', label: 'Add Distractor Cube', note: 'Static magenta cube causes virtually zero degradation across all three VLAs (93.3%–100.0%).' },
];

export function SmallVlaBenchRq2Robustness() {
  const [tab, setTab] = useState('forest'); // 'forest' | 'proprio'
  const [scope, setScope] = useState('all');
  const [showPlus, setShowPlus] = useState(true);
  const [hoverRow, setHoverRow] = useState('remove_distractors');
  const [hoverCtrl, setHoverCtrl] = useState(null);

  const scopeData = BENCH_CF_DATA[scope];
  const nPerCond = scope === 'all' ? 60 : 15;
  const scopeMeta = SUITE_SCOPES.find((s) => s.id === scope) || SUITE_SCOPES[0];
  const activeMeta = CF_ROWS.find((r) => r.id === hoverRow) || CF_ROWS[0];

  const renderForestSvg = () => {
    const W = 740;
    const rowH = 42;
    const padL = 178;
    const padR = 44;
    const padT = 28;
    const padB = 32;
    const H = padT + CF_ROWS.length * rowH + padB;
    const plotW = W - padL - padR;
    const minX = -105;
    const maxX = 20;
    const xAt = (v) => padL + ((Math.max(minX, Math.min(maxX, v)) - minX) / (maxX - minX)) * plotW;
    const yOff = { smolvla: -10, xvla: 0, pi05: 10 };

    return (
      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label="Horizontal forest plot of paired success rate deltas across 9 sensory and visual counterfactuals with SmolVLA-Plus data control overlay"
          style={{ touchAction: 'pan-y', display: 'block' }}
        >
          <text x={xAt(-55)} y={14} textAnchor="middle" fontSize="8.3" fontWeight="700" letterSpacing="0.05em" fill={PAL.rose}>
            ← PERFORMANCE DROP VS. NOMINAL (ΔSR IN pp)
          </text>
          <text x={xAt(0)} y={14} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text-subtle)">
            INVARIANT (0 pp)
          </text>

          {[-100, -75, -50, -25, 0, 15].map((v) => {
            const gx = xAt(v);
            return (
              <g key={`vg-${v}`}>
                <line
                  x1={gx}
                  y1={padT - 6}
                  x2={gx}
                  y2={H - padB + 4}
                  className={v === 0 ? 'sci-zero-line' : 'sci-grid-line'}
                  strokeDasharray={v === 0 ? '4 3' : undefined}
                />
                <text x={gx} y={H - 11} textAnchor="middle" className="sci-tick-label">
                  {v > 0 ? `+${v}` : v} pp
                </text>
              </g>
            );
          })}

          {CF_ROWS.map((row, ri) => {
            const cy = padT + (ri + 0.5) * rowH;
            const isAct = hoverRow === row.id;
            const isHi = row.id === 'remove_distractors' || row.id === 'mask_state';
            const smBase = scopeData.smolvla?.[row.id];
            const smPlus = showPlus ? scopeData.smolvla_plus?.[row.id] : null;
            const cureGain = smBase && smPlus ? smPlus.dSr - smBase.dSr : 0;
            return (
              <g
                key={row.id}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoverRow(row.id)}
                onClick={() => setHoverRow(row.id)}
              >
                <rect
                  x="6"
                  y={cy - rowH / 2 + 2}
                  width={W - 12}
                  height={rowH - 4}
                  rx="3"
                  fill={isAct ? 'var(--accent)' : isHi ? PAL.rose : 'transparent'}
                  fillOpacity={isAct ? 0.08 : isHi ? 0.04 : 0}
                />
                <text
                  x={padL - 12}
                  y={cy + 3.5}
                  textAnchor="end"
                  fontSize="10"
                  fontWeight={isAct || isHi ? '700' : '600'}
                  fill={isHi ? PAL.rose : isAct ? 'var(--text)' : 'var(--text-muted)'}
                >
                  {row.label}
                </text>

                {/* Cure arrow with arrowhead + inline +pp callout linking smolvla -> smolvla_plus */}
                {smBase && smPlus && cureGain >= 15 && (
                  <g>
                    <line
                      x1={xAt(smBase.dSr) + 5}
                      y1={cy + yOff.smolvla}
                      x2={xAt(smPlus.dSr) - 10}
                      y2={cy + yOff.smolvla}
                      stroke={PAL.amber}
                      strokeWidth="2.3"
                      strokeDasharray="4 2"
                    />
                    <polygon
                      points={`${xAt(smPlus.dSr) - 6},${cy + yOff.smolvla} ${xAt(smPlus.dSr) - 13},${cy + yOff.smolvla - 3.6} ${xAt(smPlus.dSr) - 13},${cy + yOff.smolvla + 3.6}`}
                      fill={PAL.amber}
                    />
                    <text
                      x={(xAt(smBase.dSr) + xAt(smPlus.dSr)) / 2}
                      y={cy + yOff.smolvla - 5.5}
                      textAnchor="middle"
                      fontSize="8.2"
                      fontWeight="800"
                      fill={PAL.amber}
                      stroke="var(--bg-elevated)"
                      strokeWidth="2.6"
                      paintOrder="stroke"
                    >
                      +{cureGain.toFixed(0)} pp
                    </text>
                  </g>
                )}

                {VLA_MODELS.map((m) => {
                  const d = scopeData[m.id]?.[row.id];
                  if (!d) return null;
                  const yy = cy + yOff[m.id];
                  const xPt = xAt(d.dSr);
                  const xLo = xAt(d.dLo);
                  const xHi = xAt(d.dHi);
                  return (
                    <g key={`${row.id}-${m.id}`}>
                      <line x1={xLo} y1={yy} x2={xHi} y2={yy} stroke={m.color} strokeWidth="1.8" />
                      <line x1={xLo} y1={yy - 3} x2={xLo} y2={yy + 3} stroke={m.color} strokeWidth="1.35" />
                      <line x1={xHi} y1={yy - 3} x2={xHi} y2={yy + 3} stroke={m.color} strokeWidth="1.35" />
                      <circle cx={xPt} cy={yy} r="3.9" fill={m.color} stroke="var(--bg-elevated)" strokeWidth="1.2" />
                    </g>
                  );
                })}

                {smPlus && (
                  <g key={`${row.id}-plus`}>
                    <line
                      x1={xAt(smPlus.dLo)}
                      y1={cy + yOff.smolvla}
                      x2={xAt(smPlus.dHi)}
                      y2={cy + yOff.smolvla}
                      stroke={PAL.amber}
                      strokeWidth="1.8"
                    />
                    <rect
                      x={xAt(smPlus.dSr) - 4.1}
                      y={cy + yOff.smolvla - 4.1}
                      width="8.2"
                      height="8.2"
                      transform={`rotate(45 ${xAt(smPlus.dSr)} ${cy + yOff.smolvla})`}
                      fill={PAL.amber}
                      stroke="var(--bg-elevated)"
                      strokeWidth="1.2"
                    />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  /* Tab 2: Direct-Delta Proprioception Controls (Zero Bars!) */
  const renderProprioControls = () => {
    const W = 360;
    const H = 226;

    // Panel A: Horizontal ΔSR forest plot (MEAN_STD vs QUANTILES overlap right on 0 pp!)
    const padLA = 92;
    const padRA = 18;
    const padTA = 30;
    const padBA = 34;
    const pWA = W - padLA - padRA;
    const xA = (v) => padLA + ((Math.max(-55, Math.min(15, v)) - -55) / 70) * pWA;
    const piRows = [
      { id: 'mask_state', label: 'Mask State' },
      { id: 'mask_agentview', label: 'Mask 3rd-Per.' },
    ];

    // Panel B: Horizontal Paired Drop Dumbbell (Nominal -> Mask State for p=0.0 vs p=0.5)
    const padLB = 68;
    const padRB = 52;
    const padTB = 30;
    const padBB = 34;
    const pWB = W - padLB - padRB;
    const xB = (v) => padLB + (Math.max(0, Math.min(70, v)) / 70) * pWB;
    const sdTasks = [
      { id: 'MACRO_AVG', label: 'Macro Avg' },
      { id: 'button-press-v3', label: 'Button' },
      { id: 'drawer-open-v3', label: 'Drawer' },
    ];

    return (
      <div className="vla-bench-split2">
        {/* Panel A: pi05 normalization twin ΔSR forest */}
        <div className="vla-bench-mini-panel">
          <div className="vla-primer-panel-head">
            <span>A · π₀.₅ Twin Control (ΔSR vs. Nominal)</span>
            <span style={{ color: 'var(--text-subtle)', fontWeight: 500 }}>Exact overlap</span>
          </div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            role="img"
            aria-label="Horizontal delta-SR forest showing pi0.5 MEAN_STD and QUANTILES twins overlap identically at 0 pp on Mask State"
            style={{ touchAction: 'pan-y', display: 'block' }}
            onMouseLeave={() => setHoverCtrl(null)}
          >
            {[-50, -25, 0, 10].map((v) => (
              <g key={`pax-${v}`}>
                <line
                  x1={xA(v)}
                  y1={padTA - 6}
                  x2={xA(v)}
                  y2={H - padBA + 4}
                  className={v === 0 ? 'sci-zero-line' : 'sci-grid-line'}
                  strokeDasharray={v === 0 ? '4 3' : undefined}
                />
                <text x={xA(v)} y={H - 12} textAnchor="middle" className="sci-tick-label" fontSize="8.3">
                  {v > 0 ? `+${v}` : v} pp
                </text>
              </g>
            ))}
            <text x={xA(0)} y={16} textAnchor="middle" fontSize="7.8" fontWeight="700" fill={PAL.emerald}>
              INVARIANT (0 pp)
            </text>

            {piRows.map((row, ri) => {
              const cy = padTA + (ri + 0.5) * ((H - padTA - padBA) / piRows.length);
              const dNonQ = BENCH_CF_DATA.all.pi05[row.id];
              const dQ = BENCH_CF_DATA.all.pi05_quantiles[row.id];
              return (
                <g key={`par-${row.id}`}>
                  <text x={padLA - 8} y={cy + 3.5} textAnchor="end" fontSize="9.4" fontWeight="700" fill="var(--text-muted)">
                    {row.label}
                  </text>
                  {[
                    { lbl: 'π₀.₅ MEAN_STD', d: dNonQ, dy: -9, color: PAL.violet, hollow: false },
                    { lbl: 'π₀.₅ QUANTILES', d: dQ, dy: 9, color: PAL.lavender, hollow: true },
                  ].map((tw) => {
                    const yy = cy + tw.dy;
                    return (
                      <g
                        key={`${row.id}-${tw.lbl}`}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() =>
                          setHoverCtrl(`${tw.lbl} · ${row.label}: ${tw.d.sr.toFixed(1)}% (ΔSR ${tw.d.dSr >= 0 ? '+' : ''}${tw.d.dSr.toFixed(1)} pp)`)
                        }
                      >
                        <line x1={xA(tw.d.dLo)} y1={yy} x2={xA(tw.d.dHi)} y2={yy} stroke={tw.color} strokeWidth="2" />
                        <line x1={xA(tw.d.dLo)} y1={yy - 3} x2={xA(tw.d.dLo)} y2={yy + 3} stroke={tw.color} strokeWidth="1.3" />
                        <line x1={xA(tw.d.dHi)} y1={yy - 3} x2={xA(tw.d.dHi)} y2={yy + 3} stroke={tw.color} strokeWidth="1.3" />
                        {tw.hollow ? (
                          <rect
                            x={xA(tw.d.dSr) - 4.3}
                            y={yy - 4.3}
                            width="8.6"
                            height="8.6"
                            transform={`rotate(45 ${xA(tw.d.dSr)} ${yy})`}
                            fill="var(--bg-elevated)"
                            stroke={tw.color}
                            strokeWidth="2.1"
                          />
                        ) : (
                          <circle cx={xA(tw.d.dSr)} cy={yy} r="4.6" fill={tw.color} stroke="var(--bg-elevated)" strokeWidth="1.3" />
                        )}
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Panel B: Meta-World state-dropout paired drop dumbbell (Nominal -> Mask State) */}
        <div className="vla-bench-mini-panel">
          <div className="vla-primer-panel-head">
            <span>B · State-Dropout Drop (Nom → Mask)</span>
            <span style={{ color: 'var(--text-subtle)', fontWeight: 500 }}>Shorter arrow = better</span>
          </div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            role="img"
            aria-label="Paired drop dumbbell showing SmolVLA state dropout p=0.5 narrows the drop from Nominal to Mask State"
            style={{ touchAction: 'pan-y', display: 'block' }}
            onMouseLeave={() => setHoverCtrl(null)}
          >
            {[0, 20, 40, 60].map((v) => (
              <g key={`pbx-${v}`}>
                <line x1={xB(v)} y1={padTB - 6} x2={xB(v)} y2={H - padBB + 4} className="sci-grid-line" />
                <text x={xB(v)} y={H - 12} textAnchor="middle" className="sci-tick-label" fontSize="8.3">
                  {v}%
                </text>
              </g>
            ))}
            <text x={padLB + pWB / 2} y={16} textAnchor="middle" fontSize="7.7" fontWeight="700" fill="var(--text-subtle)">
              HOLLOW = NOMINAL · FILLED = MASK STATE
            </text>

            {sdTasks.map((t, ti) => {
              const rowH = (H - padTB - padBB) / sdTasks.length;
              const cy = padTB + (ti + 0.5) * rowH;
              const d0 = BENCH_STATEDROP_DATA[t.id]['0.0'];
              const d5 = BENCH_STATEDROP_DATA[t.id]['0.5'];
              const ret0 = d0.nominal.sr > 0 ? Math.round((d0.mask_state.sr / d0.nominal.sr) * 100) : 0;
              const ret5 = d5.nominal.sr > 0 ? Math.round((d5.mask_state.sr / d5.nominal.sr) * 100) : 0;
              return (
                <g key={`pbr-${t.id}`}>
                  <text x={padLB - 7} y={cy + 3.2} textAnchor="end" fontSize="9.1" fontWeight="700" fill="var(--text-muted)">
                    {t.label}
                  </text>
                  {[
                    { p: '0.0', d: d0, dy: -8, color: PAL.cobalt, ret: ret0 },
                    { p: '0.5', d: d5, dy: 8, color: PAL.emerald, ret: ret5 },
                  ].map((r) => {
                    const yy = cy + r.dy;
                    const xN = xB(r.d.nominal.sr);
                    const xM = xB(r.d.mask_state.sr);
                    return (
                      <g
                        key={`${t.id}-${r.p}`}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() =>
                          setHoverCtrl(
                            `p=${r.p} · ${t.label}: Nom ${r.d.nominal.sr.toFixed(1)} ± ${r.d.nominal.sd.toFixed(1)}% → Mask ${r.d.mask_state.sr.toFixed(1)} ± ${r.d.mask_state.sd.toFixed(1)}% (${r.ret}% ret.)`
                          )
                        }
                      >
                        <line x1={xN} y1={yy} x2={xM} y2={yy} stroke={r.color} strokeWidth="2.3" />
                        <circle cx={xN} cy={yy} r="4.0" fill="var(--bg-elevated)" stroke={r.color} strokeWidth="2.0" />
                        <circle cx={xM} cy={yy} r="4.3" fill={r.color} stroke="var(--bg-elevated)" strokeWidth="1.2" />
                        <text x={W - 4} y={yy + 2.8} textAnchor="end" fontSize="7.7" fontWeight="700" fill={r.color}>
                          {r.ret}%
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    );
  };

  return (
    <BenchCard
      chartId="small-vla-bench-rq2-robustness"
      title="Figure 4 · Sensory Routing, Proprioception &amp; Simplification"
      subtitle={
        tab === 'forest'
          ? `Paired ΔSR vs. matched nominal (${scopeMeta.label}: n = ${nPerCond} / cond; 95% paired bootstrap CIs). Amber arrows highlight same-arch SmolVLA-Plus gains.`
          : 'Direct-effect controls unpacking Mask State: π₀.₅ normalization twin ΔSR (left) and Meta-World state-dropout paired drops (right).'
      }
      takeawayLead="Visual and clutter shortcuts are largely data-fixable, whereas proprioception dropout exposes a sharp training divide."
      takeaway="Training the exact same compact architecture on augmented viewpoints and layouts cures clutter removal and third-person occlusion completely, while proprioception invariance in the scaling anchor survives normalization controls and explicit state dropout directionally cushions compact models."
      tabs={[
        { id: 'forest', label: 'Counterfactual ΔSR Forest' },
        { id: 'proprio', label: 'Proprioception Controls (H2)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'forest'
          ? (showPlus ? VLA4_MODELS : VLA_MODELS).map((m) => ({
              label: `${m.name} (${m.params})`,
              color: m.color,
              dashed: m.dashed,
            }))
          : [
              { label: 'π₀.₅ MEAN_STD', color: PAL.violet },
              { label: 'π₀.₅ QUANTILES (hollow)', color: PAL.lavender, hollow: true },
              { label: 'State-Drop p=0.0', color: PAL.cobalt },
              { label: 'State-Drop p=0.5', color: PAL.emerald },
            ]
      }
      readout={
        tab === 'forest' ? (
          <div>
            <div className="sci-readout-pills">
              <span className="sci-readout-pill">
                <strong>{activeMeta.label}</strong> ({scopeMeta.short}, n = {nPerCond})
              </span>
              {(showPlus ? VLA4_MODELS : VLA_MODELS).map((m) => {
                const d = scopeData[m.id]?.[activeMeta.id];
                if (!d) return null;
                return (
                  <span key={m.id} className="sci-readout-pill">
                    <strong style={{ color: m.color }}>{m.name}</strong>: {d.sr.toFixed(1)}% ({d.dSr > 0 ? '+' : ''}
                    {d.dSr.toFixed(1)} pp)
                  </span>
                );
              })}
            </div>
            <div className="sci-readout-region">{activeMeta.note}</div>
          </div>
        ) : (
          <div>
            <div className="sci-readout-pills">
              {hoverCtrl ? (
                <span className="sci-readout-pill">
                  <strong>{hoverCtrl}</strong>
                </span>
              ) : (
                <>
                  <span className="sci-readout-pill">
                    <strong style={{ color: PAL.violet }}>π₀.₅ Quantiles:</strong> 100.0% Nom · <strong>0.0 pp Mask State</strong> · −35.0 pp Mask 3rd-Per.
                  </span>
                  <span className="sci-readout-pill">
                    <strong style={{ color: PAL.emerald }}>State-Drop p=0.5:</strong> retention <strong>60% → 83%</strong> (Drawer 1.7 ± 2.9% → 11.7 ± 10.4%)
                  </span>
                </>
              )}
            </div>
            <div className="sci-readout-region">
              Left: exact quantile-normalized π₀.₅ overlaps MEAN_STD at 0.0 pp on Mask State, ruling out clipping artifacts.
              Right: state dropout (p = 0.5) shortens the Nominal → Mask State drop directionally across 2/3 Drawer seeds and
              tightens macro variance (±11.6% → ±6.3%), though cross-seed variance remains high at 1,000 steps.
            </div>
          </div>
        )
      }
      footerNote="Forest plot bars depict 95% paired bootstrap CIs of ΔSR = SR_perturbed − SR_nominal matched on identical (suite, task_id, episode_idx) seeds. Table Recolor (90.0%–98.3%) rules out background-texture shortcuts."
    >
      {tab === 'forest' && (
        <div className="vla-bridge-subbar" role="group" aria-label="LIBERO suite scope and SmolVLA-Plus toggle">
          <span className="vla-primer-ctrl-label">Suite:</span>
          {SUITE_SCOPES.map((s) => (
            <button
              key={s.id}
              type="button"
              data-rq2-scope={s.id}
              aria-pressed={scope === s.id}
              className={`vla-primer-pill ${scope === s.id ? 'is-active' : ''}`}
              onClick={() => setScope(s.id)}
            >
              {s.label}
            </button>
          ))}
          <span className="vla-wiring-preset-sep" aria-hidden="true" />
          <button
            type="button"
            aria-pressed={showPlus}
            className={`vla-primer-pill ${showPlus ? 'is-active' : ''}`}
            onClick={() => setShowPlus((v) => !v)}
          >
            {showPlus ? '✓ SmolVLA-Plus Overlay' : '+ SmolVLA-Plus Overlay'}
          </button>
        </div>
      )}

      {tab === 'forest' ? renderForestSvg() : renderProprioControls()}
    </BenchCard>
  );
}

/* ==========================================================================
   Figure 5 (RQ3 · H4) · Action Horizon & Initial vs. Mid-Episode Shifts
   ========================================================================== */

export function SmallVlaBenchRq3Chunking() {
  const [view, setView] = useState('timing'); // 'timing' (default ΔSR dumbbell!) | 'horizon' | 'pareto' | 'jerk'
  const [timingMetric, setTimingMetric] = useState('all'); // 'all' | 'applied'
  const [hoverPt, setHoverPt] = useState(null);

  const W = 740;
  const H = 272;
  const padL = 54;
  const padR = 30;
  const padT = 24;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const horizons = [5, 10, 25, 30, 50];
  const xHorizon = (nAct, left = padL, width = plotW) => {
    const pos = { 5: 0, 10: 0.22, 25: 0.56, 30: 0.72, 50: 1.0 }[nAct];
    return left + pos * width;
  };
  const xHzLog = (hz) => {
    const lo = Math.log10(4);
    const hi = Math.log10(320);
    return padL + ((Math.log10(Math.max(4, hz)) - lo) / (hi - lo)) * plotW;
  };
  const yPct = (v, top = padT, h = plotH) => top + h * (1 - v / 100);
  const yJerk = (v) => padT + plotH * (1 - v / 0.4);
  const xJitterOff = { smolvla: -4, xvla: 0, pi05: 4 };

  /* Tab 1 (Default): Horizontal ΔSR (pp) Dumbbell Shift Plot — Reset t=0 -> Mid t=35 */
  const renderTimingDumbbellSvg = () => {
    const rowH = 52;
    const pL = 132;
    const pR = 40;
    const pT = 30;
    const pB = 34;
    const rows = [VLA4_MODELS[3], VLA4_MODELS[1], VLA4_MODELS[0], VLA4_MODELS[2]]; // pi05, smolvla_plus, smolvla, xvla
    const svgH = pT + rows.length * rowH + pB;
    const pW = W - pL - pR;
    const minX = -82;
    const maxX = 12;
    const xAt = (v) => pL + ((Math.max(minX, Math.min(maxX, v)) - minX) / (maxX - minX)) * pW;

    return (
      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${svgH}`}
          width="100%"
          role="img"
          aria-label="Horizontal delta-SR dumbbell showing X-VLA leaps +41.7 pp from reset jitter t=0 to mid-episode nudge t=35 while SmolVLA-Plus matches pi0.5 at reset"
          style={{ touchAction: 'pan-y', display: 'block' }}
          onMouseLeave={() => setHoverPt(null)}
        >
          <text x={xAt(-42)} y={14} textAnchor="middle" fontSize="8.3" fontWeight="700" letterSpacing="0.05em" fill={PAL.rose}>
            ← PERFORMANCE DROP VS. NOMINAL (ΔSR IN pp)
          </text>
          <text x={xAt(0)} y={14} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text-subtle)">
            INVARIANT (0 pp)
          </text>

          {[-75, -60, -45, -30, -15, 0].map((v) => {
            const gx = xAt(v);
            return (
              <g key={`tdx-${v}`}>
                <line
                  x1={gx}
                  y1={pT - 6}
                  x2={gx}
                  y2={svgH - pB + 4}
                  className={v === 0 ? 'sci-zero-line' : 'sci-grid-line'}
                  strokeDasharray={v === 0 ? '4 3' : undefined}
                />
                <text x={gx} y={svgH - 12} textAnchor="middle" className="sci-tick-label">
                  {v === 0 ? '0 pp' : `${v} pp`}
                </text>
              </g>
            );
          })}

          {rows.map((m, ri) => {
            const cy = pT + (ri + 0.5) * rowH;
            const pj = BENCH_CF_DATA.all[m.id].pose_jitter;
            const mj = BENCH_CF_DATA.all[m.id].mid_episode_jitter;
            const midSr = timingMetric === 'applied' ? mj.appSr : mj.sr;
            const midDSr = timingMetric === 'applied' ? mj.appSr - mj.nomPaired : mj.dSr;
            const midLo = timingMetric === 'applied' ? mj.appLo - mj.nomPaired : mj.dLo;
            const midHi = timingMetric === 'applied' ? mj.appHi - mj.nomPaired : mj.dHi;
            const xT0 = xAt(pj.dSr);
            const xT35 = xAt(midDSr);
            const shift = midDSr - pj.dSr; // positive = recovers mid-episode
            const bigShift = Math.abs(shift) >= 12;
            const arrowRight = shift > 0;
            const midX = (xT0 + xT35) / 2;

            return (
              <g
                key={`tdr-${m.id}`}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() =>
                  setHoverPt({
                    timing: true,
                    modelName: m.name,
                    color: m.color,
                    t0Sr: pj.sr,
                    t0D: pj.dSr,
                    t35Sr: midSr,
                    t35D: midDSr,
                    shift,
                    appN: mj.appN,
                  })
                }
              >
                <rect x="6" y={cy - rowH / 2 + 3} width={W - 12} height={rowH - 6} rx="3" fill={m.color} fillOpacity="0.035" />
                <text x={pL - 12} y={cy - 1} textAnchor="end" fontSize="10.2" fontWeight="700" fill={m.color}>
                  {m.name}
                </text>
                <text x={pL - 12} y={cy + 12} textAnchor="end" fontSize="8.0" fill="var(--text-subtle)">
                  {m.params}
                </text>

                {/* Reset t=0 CI (above) */}
                <line x1={xAt(pj.dLo)} y1={cy - 7} x2={xAt(pj.dHi)} y2={cy - 7} stroke={m.color} strokeWidth="1.25" strokeDasharray="3 2" strokeOpacity="0.65" />
                {/* Mid t=35 CI (below) */}
                <line x1={xAt(midLo)} y1={cy + 7} x2={xAt(midHi)} y2={cy + 7} stroke={m.color} strokeWidth="1.45" strokeOpacity="0.85" />

                {/* Shift connector arrow t=0 -> t=35 */}
                {Math.abs(xT35 - xT0) > 12 && (
                  <>
                    <line
                      x1={arrowRight ? xT0 + 6 : xT0 - 6}
                      y1={cy}
                      x2={arrowRight ? xT35 - 9 : xT35 + 9}
                      y2={cy}
                      stroke={arrowRight ? PAL.emerald : PAL.amber}
                      strokeWidth={bigShift ? '2.8' : '2.0'}
                    />
                    <polygon
                      points={
                        arrowRight
                          ? `${xT35 - 5},${cy} ${xT35 - 12.5},${cy - 4.2} ${xT35 - 12.5},${cy + 4.2}`
                          : `${xT35 + 5},${cy} ${xT35 + 12.5},${cy - 4.2} ${xT35 + 12.5},${cy + 4.2}`
                      }
                      fill={arrowRight ? PAL.emerald : PAL.amber}
                    />
                  </>
                )}

                {/* Hollow marker = Reset t=0 */}
                <circle cx={xT0} cy={cy} r="5.3" fill="var(--bg-elevated)" stroke={m.color} strokeWidth="2.3" />
                {/* Filled marker = Mid t=35 */}
                <circle cx={xT35} cy={cy} r="5.3" fill={m.color} stroke="var(--bg-elevated)" strokeWidth="1.5" />

                {/* Direct callout */}
                {bigShift && (
                  <text
                    x={midX}
                    y={cy - 10}
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="800"
                    fill={arrowRight ? PAL.emerald : PAL.amber}
                    stroke="var(--bg-elevated)"
                    strokeWidth="3"
                    paintOrder="stroke"
                  >
                    {shift > 0 ? `+${shift.toFixed(1)} pp recovery` : `${shift.toFixed(1)} pp`}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  /* Tab 2: Clean 2-Panel Horizon Split (Nominal vs. Pose Jitter — Exposes Opposite Slopes!) */
  const renderHorizonSplit = () => {
    const W2 = 360;
    const H2 = 236;
    const pL = 38;
    const pR = 20;
    const pT = 22;
    const pB = 34;
    const pW = W2 - pL - pR;
    const pH = H2 - pT - pB;

    const panels = [
      { id: 'nominal', head: 'A · Nominal (Opposite Slopes)', sub: 'X-VLA ↑ vs. SmolVLA ↓' },
      { id: 'pose_jitter', head: 'B · Reset Pose Jitter (±4 cm)', sub: 'Short chunks aid SmolVLA' },
    ];

    return (
      <div className="vla-bench-split2">
        {panels.map((pan) => (
          <div key={pan.id} className="vla-bench-mini-panel">
            <div className="vla-primer-panel-head">
              <span>{pan.head}</span>
              <span style={{ color: 'var(--text-subtle)', fontWeight: 500 }}>{pan.sub}</span>
            </div>
            <svg
              viewBox={`0 0 ${W2} ${H2}`}
              width="100%"
              role="img"
              aria-label={pan.head}
              style={{ touchAction: 'pan-y', display: 'block' }}
              onMouseLeave={() => setHoverPt(null)}
            >
              {[0, 25, 50, 75, 100].map((v) => (
                <g key={`hy-${pan.id}-${v}`}>
                  <line x1={pL} y1={yPct(v, pT, pH)} x2={W2 - pR} y2={yPct(v, pT, pH)} className="sci-grid-line" />
                  <text x={pL - 6} y={yPct(v, pT, pH) + 3.2} textAnchor="end" className="sci-tick-label" fontSize="8.3">
                    {v}%
                  </text>
                </g>
              ))}
              {horizons.map((nAct) => {
                const gx = xHorizon(nAct, pL + 8, pW - 16);
                return (
                  <g key={`hx-${pan.id}-${nAct}`}>
                    <line x1={gx} y1={pT} x2={gx} y2={H2 - pB} className="sci-grid-line" />
                    <text x={gx} y={H2 - 12} textAnchor="middle" className="sci-tick-label" fontSize="8.4">
                      {nAct}
                    </text>
                  </g>
                );
              })}
              {VLA_MODELS.map((m) => {
                const pts = BENCH_CHUNKING_DATA[m.id][pan.id];
                const d = pts
                  .map((p, i) => {
                    const px = xHorizon(p.nAct, pL + 8, pW - 16) + xJitterOff[m.id];
                    const py = yPct(p.sr, pT, pH);
                    return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
                  })
                  .join(' ');
                return (
                  <g key={`hln-${pan.id}-${m.id}`}>
                    <path d={d} fill="none" stroke={m.color} strokeWidth="2.3" />
                    {pts.map((p) => {
                      const px = xHorizon(p.nAct, pL + 8, pW - 16) + xJitterOff[m.id];
                      const py = yPct(p.sr, pT, pH);
                      const yLo = yPct(p.ciLo, pT, pH);
                      const yHi = yPct(p.ciHi, pT, pH);
                      return (
                        <g
                          key={`hpt-${pan.id}-${m.id}-${p.nAct}`}
                          style={{ cursor: 'pointer' }}
                          onMouseEnter={() => setHoverPt({ ...p, modelName: m.name, color: m.color, cond: pan.id })}
                        >
                          <line x1={px} y1={yLo} x2={px} y2={yHi} stroke={m.color} strokeWidth="1.25" strokeOpacity="0.65" />
                          <circle cx={px} cy={py} r="4.2" fill={m.color} stroke="var(--bg-elevated)" strokeWidth="1.3" />
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>
        ))}
      </div>
    );
  };

  return (
    <BenchCard
      chartId="small-vla-bench-rq3-chunking"
      title="Figure 5 · Action Horizon &amp; Initial vs. Mid-Episode Shifts"
      subtitle={
        view === 'timing'
          ? 'Paired ΔSR (pp) from Nominal: hollow circle = Reset jitter (t=0), filled circle = Mid-episode nudge (t=35; n = 60 / cond).'
          : view === 'horizon'
            ? 'Side-by-side horizon sweep (n = 36 / cell across 12 tasks; 95% Wilson CIs) exposing opposite slopes for SmolVLA vs. X-VLA.'
            : view === 'pareto'
              ? 'Pose-Jitter success rate vs. effective control frequency (log Hz) across execution horizons.'
              : 'Mean L2 action jerk vs. execution horizon (Nominal dashed, Pose Jitter solid).'
      }
      takeawayLead="Spatial brittleness stems from initial-frame overfitting and horizon trade-offs, not inability to react mid-flight."
      takeaway="X-VLA recovers dramatically when targets move mid-approach rather than at reset, layout-augmented training lifts compact SmolVLA to the scaling anchor’s frontier, and shorter replanning horizons aid relative-action policies while destabilizing absolute-pose chunks."
      tabs={[
        { id: 'timing', label: 'Reset t=0 vs. Mid t=35 (ΔSR)' },
        { id: 'horizon', label: 'Horizon Trade-Off' },
        { id: 'pareto', label: 'Jitter SR vs. Control Hz' },
        { id: 'jerk', label: 'Trajectory Jerk' },
      ]}
      activeTab={view}
      onTabChange={(v) => {
        setView(v);
        setHoverPt(null);
      }}
      legend={
        view === 'timing'
          ? [
              ...VLA4_MODELS.map((m) => ({ label: m.name, color: m.color, dashed: m.dashed })),
              { label: 'Reset t=0 (hollow)', color: PAL.slate, hollow: true },
              { label: 'Mid t=35 (filled)', color: PAL.slate },
            ]
          : [
              ...VLA_MODELS.map((m) => ({ label: m.name, color: m.color })),
              ...(view === 'jerk'
                ? [
                    { label: 'Nominal (dashed)', color: PAL.slate, dashed: true },
                    { label: 'Pose Jitter (solid)', color: PAL.slate },
                  ]
                : []),
            ]
      }
      readout={
        <div>
          <div className="sci-readout-pills">
            {hoverPt ? (
              hoverPt.timing ? (
                <>
                  <span className="sci-readout-pill">
                    <strong style={{ color: hoverPt.color }}>{hoverPt.modelName}</strong>
                  </span>
                  <span className="sci-readout-pill">
                    Reset t=0: <strong>{hoverPt.t0Sr.toFixed(1)}%</strong> ({hoverPt.t0D.toFixed(1)} pp)
                  </span>
                  <span className="sci-readout-pill">
                    Mid t=35: <strong>{hoverPt.t35Sr.toFixed(1)}%</strong> ({hoverPt.t35D.toFixed(1)} pp) ·{' '}
                    <strong>{hoverPt.shift >= 0 ? `+${hoverPt.shift.toFixed(1)}` : hoverPt.shift.toFixed(1)} pp</strong>
                  </span>
                </>
              ) : (
                <>
                  <span className="sci-readout-pill">
                    <strong style={{ color: hoverPt.color }}>{hoverPt.modelName}</strong> ·{' '}
                    <strong>
                      <i>H</i><sub>exec</sub> = {hoverPt.nAct}
                    </strong>{' '}
                    ({hoverPt.cond === 'nominal' ? 'Nominal' : 'Pose Jitter'})
                  </span>
                  <span className="sci-readout-pill">
                    SR: <strong>{hoverPt.sr.toFixed(1)}%</strong> [{hoverPt.ciLo.toFixed(1)}, {hoverPt.ciHi.toFixed(1)}]
                  </span>
                  <span className="sci-readout-pill">
                    Rate: <strong>{hoverPt.hz.toFixed(1)} Hz</strong> · Jerk: <strong>{hoverPt.jerk.toFixed(3)}</strong>
                  </span>
                </>
              )
            ) : view === 'timing' ? (
              <>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.teal }}>X-VLA:</strong> −66.7 pp (t=0) → <strong>−25.0 pp</strong> (t=35 ·{' '}
                  <strong style={{ color: PAL.emerald }}>+41.7 pp</strong>)
                </span>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.amber }}>SmolVLA-Plus:</strong> <strong>−1.7 pp</strong> (95.0% @ t=0; matching π₀.₅)
                </span>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.violet }}>π₀.₅:</strong> 0.0 pp (t=0) · −1.7 pp (t=35)
                </span>
              </>
            ) : (
              <>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.violet }}>π₀.₅</strong> @ 50: <strong>80.6%</strong> jitter @ <strong>49.4 Hz</strong>
                </span>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.teal }}>X-VLA</strong>: <strong>86.1% → 100%</strong> nom (5 → 30), jitter peaks 50% @ 10
                </span>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.cobalt }}>SmolVLA</strong>: <strong>63.9% → 19.4%</strong> jitter (5 → 50)
                </span>
              </>
            )}
          </div>
          <div className="sci-readout-region">
            {view === 'timing'
              ? 'X-VLA’s massive green recovery arrow (+41.7 pp overall; +35.0 pp applied-only) proves its spatial collapse concentrates at initial-frame trajectory initiation (t=0) rather than closed-loop servoing. Meanwhile layout-augmented SmolVLA-Plus moves reset jitter from −33.3 pp all the way to −1.7 pp.'
              : view === 'horizon'
                ? 'Splitting Nominal (left) and Pose Jitter (right) highlights opposite slopes: longer chunks help X-VLA nominally (86.1% → 100.0%) while degrading SmolVLA both nominally (94.4% → 80.6%) and under pose jitter (63.9% → 19.4%).'
                : view === 'pareto'
                  ? 'Plotting Pose-Jitter SR against effective control frequency (log Hz) shows π₀.₅ at 25–50 steps (25–49 Hz) dominates both compact VLAs across the reactive-control frontier.'
                  : 'Mean L2 action jerk falls monotonically with longer open-loop chunks, while X-VLA’s absolute EE6D representation consistently exhibits 2–3× higher jerk than relative ΔEEF policies.'}
          </div>
        </div>
      }
      footerNote="Mid-episode jitter nudges the target ±3–4 cm at t=35 unless the gripper is already in contact (applied on 51/60 SmolVLA, 43/60 SmolVLA-Plus, 48/60 X-VLA, 50/60 π₀.₅). Horizon sweep covers 12 tasks × 3 eps (n = 36 / cell; X-VLA native chunk H = 30)."
    >
      {view === 'timing' && (
        <div className="vla-bridge-subbar" role="group" aria-label="Mid-episode denominator filter">
          <span className="vla-primer-ctrl-label">Mid-episode denominator:</span>
          <button
            type="button"
            aria-pressed={timingMetric === 'all'}
            className={`vla-primer-pill ${timingMetric === 'all' ? 'is-active' : ''}`}
            onClick={() => setTimingMetric('all')}
          >
            All 60 Episodes
          </button>
          <button
            type="button"
            aria-pressed={timingMetric === 'applied'}
            className={`vla-primer-pill ${timingMetric === 'applied' ? 'is-active' : ''}`}
            onClick={() => setTimingMetric('applied')}
          >
            Applied-Only (Nudge Triggered)
          </button>
        </div>
      )}

      {view === 'timing' ? (
        renderTimingDumbbellSvg()
      ) : view === 'horizon' ? (
        renderHorizonSplit()
      ) : (
        <div className="vla-bench-svg-box">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            role="img"
            aria-label={view === 'pareto' ? 'Pose-jitter success rate versus effective control Hz' : 'Mean L2 trajectory jerk versus execution horizon'}
            style={{ touchAction: 'pan-y', display: 'block' }}
            onMouseLeave={() => setHoverPt(null)}
          >
            {(view === 'jerk' ? [0, 0.1, 0.2, 0.3, 0.4] : [0, 25, 50, 75, 100]).map((v) => {
              const yy = view === 'jerk' ? yJerk(v) : yPct(v);
              return (
                <g key={`yg-${v}`}>
                  <line x1={padL} y1={yy} x2={W - padR} y2={yy} className="sci-grid-line" />
                  <text x={padL - 8} y={yy + 3.5} textAnchor="end" className="sci-tick-label">
                    {view === 'jerk' ? v.toFixed(1) : `${v}%`}
                  </text>
                </g>
              );
            })}

            {view === 'pareto'
              ? [5, 10, 25, 50, 100, 250].map((hz) => {
                  const gx = xHzLog(hz);
                  return (
                    <g key={`xhz-${hz}`}>
                      <line x1={gx} y1={padT} x2={gx} y2={H - padB} className="sci-grid-line" />
                      <text x={gx} y={H - 22} textAnchor="middle" className="sci-tick-label">
                        {hz} Hz
                      </text>
                    </g>
                  );
                })
              : horizons.map((nAct) => {
                  const gx = xHorizon(nAct);
                  return (
                    <g key={`xh-${nAct}`}>
                      <line x1={gx} y1={padT} x2={gx} y2={H - padB} className="sci-grid-line" />
                      <text x={gx} y={H - 22} textAnchor="middle" className="sci-tick-label">
                        {nAct}
                      </text>
                    </g>
                  );
                })}

            <text x={padL + plotW / 2} y={H - 5} textAnchor="middle" className="sci-axis-label">
              {view === 'pareto' ? (
                'Effective Control Frequency (Hz, log scale)'
              ) : (
                <>
                  Executed Action Steps per Replan (H<tspan fontSize="7.5" dy="2.4">exec</tspan>
                  <tspan dy="-2.4">)</tspan>
                </>
              )}
            </text>

            {VLA_MODELS.map((m) => {
              const condList = view === 'pareto' ? ['pose_jitter'] : ['nominal', 'pose_jitter'];
              return condList.map((cond) => {
                const pts = BENCH_CHUNKING_DATA[m.id][cond];
                const isNom = cond === 'nominal';
                const pathD = pts
                  .map((p, i) => {
                    const px = view === 'pareto' ? xHzLog(p.hz) : xHorizon(p.nAct) + xJitterOff[m.id];
                    const py = view === 'jerk' ? yJerk(p.jerk) : yPct(p.sr);
                    return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
                  })
                  .join(' ');
                return (
                  <g key={`${m.id}-${cond}`}>
                    <path
                      d={pathD}
                      fill="none"
                      stroke={m.color}
                      strokeWidth={isNom ? 1.8 : 2.5}
                      strokeDasharray={isNom ? '5 3' : undefined}
                      strokeOpacity={isNom ? 0.65 : 0.95}
                    />
                    {pts.map((p) => {
                      const px = view === 'pareto' ? xHzLog(p.hz) : xHorizon(p.nAct) + xJitterOff[m.id];
                      const py = view === 'jerk' ? yJerk(p.jerk) : yPct(p.sr);
                      const yLo = yPct(p.ciLo);
                      const yHi = yPct(p.ciHi);
                      return (
                        <g
                          key={`${m.id}-${cond}-${p.nAct}`}
                          style={{ cursor: 'pointer' }}
                          onMouseEnter={() => setHoverPt({ ...p, modelName: m.name, color: m.color, cond })}
                          onClick={() => setHoverPt({ ...p, modelName: m.name, color: m.color, cond })}
                        >
                          {view === 'pareto' && (
                            <>
                              <line x1={px} y1={yLo} x2={px} y2={yHi} stroke={m.color} strokeWidth="1.35" strokeOpacity="0.82" />
                              <line x1={px - 3} y1={yLo} x2={px + 3} y2={yLo} stroke={m.color} strokeWidth="1.2" strokeOpacity="0.82" />
                              <line x1={px - 3} y1={yHi} x2={px + 3} y2={yHi} stroke={m.color} strokeWidth="1.2" strokeOpacity="0.82" />
                            </>
                          )}
                          <circle
                            cx={px}
                            cy={py}
                            r={isNom ? 3.8 : 4.6}
                            fill={isNom ? 'var(--bg-elevated)' : m.color}
                            stroke={m.color}
                            strokeWidth={isNom ? 2 : 1.4}
                          />
                          {view === 'pareto' && (
                            <text
                              x={px}
                              y={Math.max(14, Math.min(py, yHi) - 5)}
                              textAnchor="middle"
                              fontSize="8.3"
                              fontWeight="700"
                              fill={m.color}
                            >
                              {p.nAct}
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </g>
                );
              });
            })}
          </svg>
        </div>
      )}
    </BenchCard>
  );
}

/* ==========================================================================
   Figure 6 (RQ4 · H5) · Cross-Embodiment Transfer vs. Alignment Dissociation
   ========================================================================== */

const ALIGN_AXES = [
  {
    id: 'composite',
    label: 'Mean Robustness (4 Probes)',
    xLabel: 'LIBERO Mean Counterfactual ΔSR across Jitter, Occlusion, Clutter & State (pp · right = more robust)',
    minX: -85,
    maxX: 10,
    ticks: [-75, -50, -25, 0],
    splitX: -35,
    fmt: (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)} pp`,
    getX: (mId) => {
      const cf = BENCH_CF_DATA.all[mId];
      const keys = ['pose_jitter', 'mask_agentview', 'remove_distractors', 'mask_state'];
      return keys.reduce((acc, k) => acc + cf[k].dSr, 0) / keys.length;
    },
  },
  {
    id: 'pose_jitter',
    label: 'Pose Jitter (t=0)',
    xLabel: 'LIBERO Reset Pose-Jitter ΔSR (pp · right = more spatially robust)',
    minX: -80,
    maxX: 10,
    ticks: [-75, -50, -25, 0],
    splitX: -25,
    fmt: (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)} pp`,
    getX: (mId) => BENCH_CF_DATA.all[mId].pose_jitter.dSr,
  },
  {
    id: 'mask_agentview',
    label: 'Mask 3rd-Person',
    xLabel: 'LIBERO 3rd-Person Occlusion ΔSR (pp · right = more occlusion-robust)',
    minX: -102,
    maxX: 12,
    ticks: [-100, -75, -50, -25, 0],
    splitX: -45,
    fmt: (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)} pp`,
    getX: (mId) => BENCH_CF_DATA.all[mId].mask_agentview.dSr,
  },
  {
    id: 'lri',
    label: 'Language Reliance (LRI)',
    xLabel: 'Language Reliance Index (LRI · 0 = visual shortcut, 1 = strictly obeys prompt)',
    minX: -0.06,
    maxX: 1.08,
    ticks: [0, 0.25, 0.5, 0.75, 1.0],
    splitX: 0.7,
    fmt: (v) => `LRI ${v.toFixed(2)}`,
    getX: (mId) => BENCH_LANG_DATA.all[mId].null_prompt.lri,
  },
];

export function SmallVlaBenchRq4Transfer() {
  const [view, setView] = useState('dissoc'); // 'dissoc' (default 2D scatter!) | 'controls' | 'demos' | 'curves' | 'best'
  const [alignAxis, setAlignAxis] = useState('composite');
  const [taskScope, setTaskScope] = useState('all');
  const [demoBudget, setDemoBudget] = useState(25);
  const [xMode, setXMode] = useState('wall');
  const [hoverInfo, setHoverInfo] = useState(null);

  const selectedTask = taskScope === 'all' ? 'drawer-open-v3' : taskScope;
  const budgets = [10, 25, 50];
  const axisMeta = ALIGN_AXES.find((a) => a.id === alignAxis) || ALIGN_AXES[0];

  /* Tab 1 (Default): 2D Dissociation Quadrant Scatter — Transfer vs. Alignment */
  const renderDissociationScatter = () => {
    const W = 740;
    const H = 324;
    const padL = 56;
    const padR = 26;
    const padT = 26;
    const railH = 56; // Dedicated 2-lane bottom rail for LIBERO-only checkpoints (pi0.5, SmolVLA-Plus)
    const padB = 44;
    const mainBottom = H - padB - railH - 12;
    const mainH = mainBottom - padT;
    const plotW = W - padL - padR;

    const xAt = (v) =>
      padL + ((Math.max(axisMeta.minX, Math.min(axisMeta.maxX, v)) - axisMeta.minX) / (axisMeta.maxX - axisMeta.minX)) * plotW;
    const yAt = (v) => padT + mainH * (1 - Math.max(0, Math.min(72, v)) / 72);

    const actStats = getMwTransferStats('act');
    const diffStats = getMwTransferStats('diffusion');
    const smolStats = getMwTransferStats('smolvla');
    const xvlaStats = getMwTransferStats('xvla');

    const yAct = yAt(actStats.mean);
    const xSplit = xAt(axisMeta.splitX);

    const xSmol = xAt(axisMeta.getX('smolvla'));
    const ySmol = yAt(smolStats.mean);
    const xXvla = xAt(axisMeta.getX('xvla'));
    const yXvla = yAt(xvlaStats.mean);

    // Same-data Meta-World LRI overlay when LRI axis is active
    const mwLri = {
      xvla: 0.0, // 60.0 nom vs 60.0 null
      smolvla: 1 - 16.7 / 37.5, // 0.555
    };

    const railPoints = [
      { id: 'smolvla_plus', name: 'SmolVLA-Plus', color: PAL.amber, val: axisMeta.getX('smolvla_plus'), diamond: true },
      { id: 'pi05', name: 'π₀.₅ (4.1B)', color: PAL.violet, val: axisMeta.getX('pi05'), diamond: false },
    ];

    return (
      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label="2D quadrant scatter plotting LIBERO alignment robustness against Meta-World cross-embodiment transfer showing strong transfer does not correlate with alignment"
          style={{ touchAction: 'pan-y', display: 'block' }}
          onMouseLeave={() => setHoverInfo(null)}
        >
          {/* Shaded quadrants: Top-Left = High Transfer / Brittle, Top-Right = Ideal (Empty!) */}
          <rect x={padL} y={padT} width={xSplit - padL} height={yAct - padT} fill={PAL.rose} fillOpacity="0.05" />
          <rect x={xSplit} y={padT} width={padL + plotW - xSplit} height={yAct - padT} fill={PAL.emerald} fillOpacity="0.055" />
          <line x1={xSplit} y1={padT} x2={xSplit} y2={mainBottom} stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 3" />

          <text x={padL + 8} y={padT + 13} fontSize="8.1" fontWeight="700" letterSpacing="0.04em" fill={PAL.rose}>
            HIGH TRANSFER · BRITTLE ALIGNMENT
          </text>
          <text x={padL + plotW - 8} y={padT + 13} textAnchor="end" fontSize="8.1" fontWeight="700" letterSpacing="0.04em" fill={PAL.emerald}>
            IDEAL: HIGH TRANSFER + ROBUST (EMPTY)
          </text>

          {/* Horizontal Y gridlines */}
          {[0, 20, 40, 60].map((v) => (
            <g key={`dy-${v}`}>
              <line x1={padL} y1={yAt(v)} x2={W - padR} y2={yAt(v)} className="sci-grid-line" />
              <text x={padL - 8} y={yAt(v) + 3.2} textAnchor="end" className="sci-tick-label">
                {v}%
              </text>
            </g>
          ))}

          {/* Vertical X gridlines spanning both main plot and LIBERO-only rail */}
          {axisMeta.ticks.map((v) => {
            const gx = xAt(v);
            return (
              <g key={`dx-${v}`}>
                <line
                  x1={gx}
                  y1={padT}
                  x2={gx}
                  y2={mainBottom + 12 + railH}
                  className={v === 0 && alignAxis !== 'lri' ? 'sci-zero-line' : 'sci-grid-line'}
                  strokeDasharray={v === 0 && alignAxis !== 'lri' ? '4 3' : undefined}
                />
                <text x={gx} y={H - 24} textAnchor="middle" className="sci-tick-label">
                  {alignAxis === 'lri' ? v.toFixed(2) : v === 0 ? '0 pp' : `${v} pp`}
                </text>
              </g>
            );
          })}

          {/* From-scratch reference lines on Meta-World transfer axis */}
          <line x1={padL} y1={yAct} x2={W - padR} y2={yAct} stroke={PAL.slate} strokeWidth="1.5" strokeDasharray="6 3" />
          <text
            x={padL + plotW - 6}
            y={yAct - 5}
            textAnchor="end"
            fontSize="8.3"
            fontWeight="700"
            fill={PAL.slate}
            stroke="var(--bg-elevated)"
            strokeWidth="2.6"
            paintOrder="stroke"
          >
            From-scratch ACT (52M): {actStats.mean.toFixed(1)}%
          </text>

          <line
            x1={padL}
            y1={yAt(diffStats.mean)}
            x2={W - padR}
            y2={yAt(diffStats.mean)}
            stroke={PAL.orange}
            strokeWidth="1.2"
            strokeDasharray="3 3"
            strokeOpacity="0.7"
          />
          <text x={padL + plotW - 6} y={yAt(diffStats.mean) - 4} textAnchor="end" fontSize="7.9" fontWeight="600" fill={PAL.orange}>
            From-scratch Diffusion (263M): {diffStats.mean.toFixed(1)}%
          </text>

          {/* Negative dissociation connector between SmolVLA and X-VLA */}
          <line
            x1={xSmol}
            y1={ySmol}
            x2={xXvla}
            y2={yXvla}
            stroke="var(--text-subtle)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            strokeOpacity="0.65"
          />

          {/* Same-data Meta-World LRI hollow diamonds when LRI axis is active */}
          {alignAxis === 'lri' &&
            [
              { id: 'xvla', name: 'X-VLA (Meta-World 50 demos)', color: PAL.teal, xLib: xXvla, xMw: xAt(mwLri.xvla), y: yXvla, sr: xvlaStats.mean },
              { id: 'smolvla', name: 'SmolVLA (Meta-World 50 demos)', color: PAL.cobalt, xLib: xSmol, xMw: xAt(mwLri.smolvla), y: ySmol, sr: smolStats.mean },
            ].map((p) => (
              <g key={`mwlri-${p.id}`}>
                <line x1={p.xLib} y1={p.y} x2={p.xMw} y2={p.y} stroke={p.color} strokeWidth="1.5" strokeDasharray="3 2" />
                <rect
                  x={p.xMw - 4.5}
                  y={p.y - 4.5}
                  width="9"
                  height="9"
                  transform={`rotate(45 ${p.xMw} ${p.y})`}
                  fill="var(--bg-elevated)"
                  stroke={p.color}
                  strokeWidth="2.1"
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() =>
                    setHoverInfo({
                      title: p.name,
                      sr: `Transfer ${p.sr.toFixed(1)}%`,
                      best: `Same-data MW LRI = ${mwLri[p.id].toFixed(2)}`,
                      wall: '50 shared Meta-World demos (1k steps)',
                    })
                  }
                />
                <text
                  x={p.xMw}
                  y={p.y - 10}
                  textAnchor="start"
                  fontSize="8.0"
                  fontWeight="700"
                  fill={p.color}
                  stroke="var(--bg-elevated)"
                  strokeWidth="2.8"
                  paintOrder="stroke"
                >
                  MW LRI {mwLri[p.id].toFixed(2)}
                </text>
              </g>
            ))}

          {/* Main 2D Points: X-VLA & SmolVLA (with N=10..50 budget range whisker vertically) */}
          {[
            { id: 'xvla', name: 'X-VLA (880M)', color: PAL.teal, x: xXvla, y: yXvla, stats: xvlaStats, xVal: axisMeta.getX('xvla'), lx: 11, ly: -5 },
            { id: 'smolvla', name: 'SmolVLA (450M)', color: PAL.cobalt, x: xSmol, y: ySmol, stats: smolStats, xVal: axisMeta.getX('smolvla'), lx: alignAxis === 'lri' ? -11 : 11, ly: 4 },
          ].map((p) => (
            <g
              key={`pt2d-${p.id}`}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() =>
                setHoverInfo({
                  title: p.name,
                  sr: `Transfer ${p.stats.mean.toFixed(1)}% (N=10→50: ${p.stats.minB.toFixed(1)}–${p.stats.maxB.toFixed(1)}%)`,
                  best: `${axisMeta.label}: ${axisMeta.fmt(p.xVal)}`,
                  wall: '144-run Sawyer transfer vs. LIBERO alignment',
                })
              }
            >
              <line x1={p.x} y1={yAt(p.stats.minB)} x2={p.x} y2={yAt(p.stats.maxB)} stroke={p.color} strokeWidth="2" />
              <line x1={p.x - 4} y1={yAt(p.stats.minB)} x2={p.x + 4} y2={yAt(p.stats.minB)} stroke={p.color} strokeWidth="1.5" />
              <line x1={p.x - 4} y1={yAt(p.stats.maxB)} x2={p.x + 4} y2={yAt(p.stats.maxB)} stroke={p.color} strokeWidth="1.5" />
              <circle cx={p.x} cy={p.y} r="7.5" fill={p.color} stroke="var(--bg-elevated)" strokeWidth="2" />
              <text
                x={p.x + p.lx}
                y={p.y + p.ly}
                textAnchor={p.lx < 0 ? 'end' : 'start'}
                fontSize="9.6"
                fontWeight="800"
                fill={p.color}
                stroke="var(--bg-elevated)"
                strokeWidth="3.2"
                paintOrder="stroke"
              >
                {p.name}
              </text>
              <text
                x={p.x + p.lx}
                y={p.y + p.ly + 11.5}
                textAnchor={p.lx < 0 ? 'end' : 'start'}
                fontSize="8.1"
                fontWeight="600"
                fill="var(--text-muted)"
                stroke="var(--bg-elevated)"
                strokeWidth="2.8"
                paintOrder="stroke"
              >
                {p.stats.mean.toFixed(1)}% transfer · {axisMeta.fmt(p.xVal)}
              </text>
            </g>
          ))}

          {/* Dedicated bottom rail: LIBERO-only checkpoints on the same Alignment X-axis */}
          <rect
            x={padL}
            y={mainBottom + 12}
            width={plotW}
            height={railH}
            rx="3"
            fill="var(--bg-elevated)"
            stroke="var(--border)"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
          <text x={padL + 8} y={mainBottom + 24} fontSize="7.5" fontWeight="700" letterSpacing="0.04em" fill="var(--text-subtle)">
            LIBERO EVAL-ONLY CHECKPOINTS (NOT FINE-TUNED ON META-WORLD)
          </text>
          {railPoints.map((rp, rIdx) => {
            const rx = xAt(rp.val);
            const ry = mainBottom + 36 + rIdx * 17;
            const anchorRight = rx > padL + plotW * 0.72;
            return (
              <g
                key={`rail-${rp.id}`}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() =>
                  setHoverInfo({
                    title: `${rp.name} (LIBERO eval-only)`,
                    sr: 'Not trained on Meta-World',
                    best: `${axisMeta.label}: ${axisMeta.fmt(rp.val)}`,
                    wall: 'Alignment reference along X-axis',
                  })
                }
              >
                {rp.diamond ? (
                  <rect
                    x={rx - 4.8}
                    y={ry - 4.8}
                    width="9.6"
                    height="9.6"
                    transform={`rotate(45 ${rx} ${ry})`}
                    fill={rp.color}
                    stroke="var(--bg-elevated)"
                    strokeWidth="1.4"
                  />
                ) : (
                  <circle cx={rx} cy={ry} r="5.3" fill={rp.color} stroke="var(--bg-elevated)" strokeWidth="1.4" />
                )}
                <text
                  x={anchorRight ? rx - 9 : rx + 9}
                  y={ry + 3.2}
                  textAnchor={anchorRight ? 'end' : 'start'}
                  fontSize="8.4"
                  fontWeight="700"
                  fill={rp.color}
                >
                  {rp.name} ({axisMeta.fmt(rp.val)})
                </text>
              </g>
            );
          })}

          {/* Y & X axis titles */}
          <text
            x={14}
            y={padT + mainH / 2}
            textAnchor="middle"
            transform={`rotate(-90 14 ${padT + mainH / 2})`}
            className="sci-axis-label"
            fontSize="8.4"
          >
            Meta-World Transfer SR (%)
          </text>
          <text x={padL + plotW / 2} y={H - 5} textAnchor="middle" className="sci-axis-label" fontSize="8.3">
            {axisMeta.xLabel}
          </text>
        </svg>
      </div>
    );
  };

  /* Tab 2: Direct-Effect Causal Controls (Zero Bars! Soft-Prompt Tie Dumbbell + Same-Data ΔSR Forest) */
  const renderControlsSplit = () => {
    const W = 360;
    const H = 228;

    // Panel A: Soft-Prompt ON -> OFF Dumbbell (0..100%)
    const pLA = 76;
    const pRA = 20;
    const pTA = 28;
    const pBA = 34;
    const xA = (v) => pLA + (Math.max(0, Math.min(105, v)) / 105) * (W - pLA - pRA);
    const spTasks = [
      { id: 'drawer-open-v3', label: 'Drawer Open' },
      { id: 'pick-place-v3', label: 'Pick & Place' },
    ];

    // Panel B: Same-Data 50-Demo ΔSR vs Nominal (pp) Forest (-45..+15 pp)
    const pLB = 68;
    const pRB = 16;
    const pTB = 28;
    const pBB = 34;
    const xB = (v) => pLB + ((Math.max(-42, Math.min(14, v)) - -42) / 56) * (W - pLB - pRB);
    const alignConds = [
      { id: 'null_prompt', label: 'Empty “”' },
      { id: 'generic_prompt', label: 'Generic' },
      { id: 'paraphrase', label: 'Paraphrase' },
      { id: 'color_jitter', label: 'Color Jitter' },
      { id: 'mask_state', label: 'Mask State' },
    ];
    const alignData = BENCH_XVLA_CONTROLS.sameDataAlign.MACRO_AVG;

    return (
      <div className="vla-bench-split2">
        {/* Panel A: X-VLA Soft-Prompt Ablation Dumbbell */}
        <div className="vla-bench-mini-panel">
          <div className="vla-primer-panel-head">
            <span>A · Soft-Prompt Ablation (ON vs. OFF)</span>
            <span style={{ color: 'var(--text-subtle)', fontWeight: 500 }}>Exact tie</span>
          </div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            role="img"
            aria-label="Horizontal dumbbell showing freezing X-VLA soft prompts yields identical transfer on Drawer Open and Pick and Place"
            style={{ touchAction: 'pan-y', display: 'block' }}
            onMouseLeave={() => setHoverInfo(null)}
          >
            {[0, 25, 50, 75, 100].map((v) => (
              <g key={`spa-${v}`}>
                <line x1={xA(v)} y1={pTA - 4} x2={xA(v)} y2={H - pBA + 4} className="sci-grid-line" />
                <text x={xA(v)} y={H - 12} textAnchor="middle" className="sci-tick-label" fontSize="8.3">
                  {v}%
                </text>
              </g>
            ))}
            {spTasks.map((t, ti) => {
              const rec = BENCH_XVLA_CONTROLS.softPrompt[t.id];
              const cy = pTA + (ti + 0.5) * ((H - pTA - pBA) / spTasks.length);
              const diff = rec.off.sr - rec.on.sr;
              return (
                <g key={`sp-${t.id}`}>
                  <text x={pLA - 8} y={cy + 3.2} textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">
                    {t.label}
                  </text>
                  {[
                    { k: 'on', lbl: 'Soft Prompts ON', d: rec.on, dy: -10, color: PAL.teal, hollow: false },
                    { k: 'off', lbl: 'Soft Prompts OFF', d: rec.off, dy: 10, color: PAL.amber, hollow: true },
                  ].map((b) => {
                    const yy = cy + b.dy;
                    const xLo = xA(Math.max(0, b.d.sr - b.d.sd));
                    const xHi = xA(Math.min(100, b.d.sr + b.d.sd));
                    return (
                      <g
                        key={`${t.id}-${b.k}`}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() =>
                          setHoverInfo({
                            title: `X-VLA ${b.lbl} · ${t.label}`,
                            sr: `${b.d.sr.toFixed(1)} ± ${b.d.sd.toFixed(1)}%`,
                            best: `Difference OFF − ON: ${diff >= 0 ? '+' : ''}${diff.toFixed(1)} pp`,
                            wall: 'N = 25 demos · 3 seeds',
                          })
                        }
                      >
                        <line x1={xLo} y1={yy} x2={xHi} y2={yy} stroke={b.color} strokeWidth="1.7" />
                        <line x1={xLo} y1={yy - 3} x2={xLo} y2={yy + 3} stroke={b.color} strokeWidth="1.2" />
                        <line x1={xHi} y1={yy - 3} x2={xHi} y2={yy + 3} stroke={b.color} strokeWidth="1.2" />
                        {b.hollow ? (
                          <rect
                            x={xA(b.d.sr) - 4.3}
                            y={yy - 4.3}
                            width="8.6"
                            height="8.6"
                            transform={`rotate(45 ${xA(b.d.sr)} ${yy})`}
                            fill="var(--bg-elevated)"
                            stroke={b.color}
                            strokeWidth="2.1"
                          />
                        ) : (
                          <circle cx={xA(b.d.sr)} cy={yy} r="4.6" fill={b.color} stroke="var(--bg-elevated)" strokeWidth="1.3" />
                        )}
                      </g>
                    );
                  })}
                  <text
                    x={xA(rec.on.sr)}
                    y={cy - 18}
                    textAnchor="middle"
                    fontSize="8.2"
                    fontWeight="800"
                    fill={PAL.emerald}
                    stroke="var(--bg-elevated)"
                    strokeWidth="2.6"
                    paintOrder="stroke"
                  >
                    {diff === 0 ? '0.0 pp (tie)' : `+${diff.toFixed(1)} pp (tie)`}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Panel B: Same-Data 50-Demo ΔSR Forest (X-VLA hugs 0 pp vs. SmolVLA drops) */}
        <div className="vla-bench-mini-panel">
          <div className="vla-primer-panel-head">
            <span>B · Same-Data 50-Demo ΔSR (pp)</span>
            <span style={{ color: 'var(--text-subtle)', fontWeight: 500 }}>X-VLA hugs 0 pp</span>
          </div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            role="img"
            aria-label="Horizontal delta-SR forest on identical 50 Meta-World demos showing X-VLA stays flat at 0 pp on empty and generic prompts while SmolVLA drops sharply"
            style={{ touchAction: 'pan-y', display: 'block' }}
            onMouseLeave={() => setHoverInfo(null)}
          >
            {[-40, -20, 0, 10].map((v) => (
              <g key={`sdx-${v}`}>
                <line
                  x1={xB(v)}
                  y1={pTB - 4}
                  x2={xB(v)}
                  y2={H - pBB + 4}
                  className={v === 0 ? 'sci-zero-line' : 'sci-grid-line'}
                  strokeDasharray={v === 0 ? '4 3' : undefined}
                />
                <text x={xB(v)} y={H - 12} textAnchor="middle" className="sci-tick-label" fontSize="8.3">
                  {v > 0 ? `+${v}` : v} pp
                </text>
              </g>
            ))}
            <text x={xB(0)} y={15} textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--text-subtle)">
              NO CHANGE (0 pp)
            </text>

            {alignConds.map((c, ci) => {
              const rowH = (H - pTB - pBB) / alignConds.length;
              const cy = pTB + (ci + 0.5) * rowH;
              const xvNom = alignData.xvla.nominal.sr;
              const smNom = alignData.smolvla.nominal.sr;
              const xvD = alignData.xvla[c.id].sr - xvNom;
              const smD = alignData.smolvla[c.id].sr - smNom;
              return (
                <g key={`sdc-${c.id}`}>
                  <text x={pLB - 7} y={cy + 3.2} textAnchor="end" fontSize="8.6" fontWeight="700" fill="var(--text-muted)">
                    {c.label}
                  </text>
                  {[
                    { m: 'xvla', name: 'X-VLA', color: PAL.teal, d: xvD, raw: alignData.xvla[c.id], dy: -5.5 },
                    { m: 'smolvla', name: 'SmolVLA', color: PAL.cobalt, d: smD, raw: alignData.smolvla[c.id], dy: 5.5 },
                  ].map((it) => {
                    const yy = cy + it.dy;
                    const x0 = xB(0);
                    const x1 = xB(it.d);
                    return (
                      <g
                        key={`${c.id}-${it.m}`}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() =>
                          setHoverInfo({
                            title: `Same-Data ${it.name} · ${c.label}`,
                            sr: `${it.raw.sr.toFixed(1)} ± ${it.raw.sd.toFixed(1)}% (ΔSR ${it.d >= 0 ? '+' : ''}${it.d.toFixed(1)} pp)`,
                            best: it.m === 'xvla' ? 'X-VLA macro LRI = 0.00 (5/6 unaffected)' : 'SmolVLA macro LRI = 0.56',
                            wall: 'Identical 50 demos (1,000 steps)',
                          })
                        }
                      >
                        <line x1={x0} y1={yy} x2={x1} y2={yy} stroke={it.color} strokeWidth="2.4" strokeOpacity="0.82" />
                        <circle cx={x1} cy={yy} r="4.1" fill={it.color} stroke="var(--bg-elevated)" strokeWidth="1.2" />
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    );
  };

  /* Tab 3: Sample Efficiency Curves (N = 10 -> 25 -> 50 Lines + ±1 SD Ribbons — Zero Bars!) */
  const renderDemoCurvesSvg = (taskId, compact = false) => {
    const W = compact ? 360 : 740;
    const H = compact ? 188 : 254;
    const padL = compact ? 36 : 48;
    const padR = 18;
    const padT = 20;
    const padB = compact ? 28 : 36;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xPos = { 10: padL + plotW * 0.08, 25: padL + plotW * 0.5, 50: padL + plotW * 0.92 };
    const yAt = (v) => padT + plotH * (1 - Math.max(0, Math.min(100, v)) / 100);
    const tMeta = MW_TASKS.find((t) => t.id === taskId);

    return (
      <div key={taskId} className={compact ? 'vla-bench-mini-panel' : 'vla-bench-svg-box'}>
        {compact && (
          <div className="vla-primer-panel-head">
            <span>{tMeta.label}</span>
            <span style={{ fontWeight: 500, color: 'var(--text-subtle)' }}>{tMeta.sub}</span>
          </div>
        )}
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label={`Few-shot sample efficiency curves across 10, 25, and 50 demos on ${tMeta.label}`}
          style={{ touchAction: 'pan-y', display: 'block' }}
          onMouseLeave={() => setHoverInfo(null)}
        >
          {[0, 25, 50, 75, 100].map((v) => {
            const yy = yAt(v);
            return (
              <g key={`y-${v}`}>
                <line x1={padL} y1={yy} x2={W - padR} y2={yy} className="sci-grid-line" />
                <text x={padL - 6} y={yy + 3.2} textAnchor="end" className="sci-tick-label" fontSize={compact ? '8.2' : '9.5'}>
                  {v}%
                </text>
              </g>
            );
          })}
          {budgets.map((nd) => (
            <g key={`xb-${nd}`}>
              <line x1={xPos[nd]} y1={padT} x2={xPos[nd]} y2={H - padB} className="sci-grid-line" />
              <text x={xPos[nd]} y={H - 8} textAnchor="middle" fontSize={compact ? '8.8' : '10'} fontWeight="700" fill="var(--text-muted)">
                N = {nd}
              </text>
            </g>
          ))}

          {MW_MODELS.map((m) => {
            const rows = budgets.map((nd) => BENCH_TRANSFER_FINAL[taskId][m.id].find((r) => r.nDemos === nd));
            const upper = rows.map((r) => `${xPos[r.nDemos].toFixed(1)},${yAt(r.sr + r.sd).toFixed(1)}`);
            const lower = [...rows].reverse().map((r) => `${xPos[r.nDemos].toFixed(1)},${yAt(r.sr - r.sd).toFixed(1)}`);
            const lineD = rows.map((r, i) => `${i === 0 ? 'M' : 'L'}${xPos[r.nDemos].toFixed(1)},${yAt(r.sr).toFixed(1)}`).join(' ');
            return (
              <g key={`sc-${taskId}-${m.id}`}>
                <polygon points={[...upper, ...lower].join(' ')} fill={m.color} fillOpacity="0.1" />
                <path d={lineD} fill="none" stroke={m.color} strokeWidth={compact ? '2.1' : '2.5'} />
                {rows.map((r) => (
                  <circle
                    key={`sp-${taskId}-${m.id}-${r.nDemos}`}
                    cx={xPos[r.nDemos]}
                    cy={yAt(r.sr)}
                    r={compact ? '3.6' : '4.4'}
                    fill={m.color}
                    stroke="var(--bg-elevated)"
                    strokeWidth="1.3"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() =>
                      setHoverInfo({
                        title: `${m.name} · ${tMeta.label} (N = ${r.nDemos})`,
                        sr: `${r.sr.toFixed(1)} ± ${r.sd.toFixed(1)}%`,
                        best: `Best ckpt ${r.bestSr.toFixed(1)}% (avg step ${r.bestStep})`,
                        wall: `${r.wallMin.toFixed(1)} min pure GPU`,
                      })
                    }
                  />
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  const renderCurvesSvg = () => {
    const W = 740;
    const H = 266;
    const padL = 50;
    const padR = 26;
    const padT = 22;
    const padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxXVal = xMode === 'steps' ? 1000 : 24;
    const xAt = (v) => padL + (v / maxXVal) * plotW;
    const yAt = (v) => padT + plotH * (1 - Math.max(0, Math.min(100, v)) / 100);
    const tMeta = MW_TASKS.find((t) => t.id === selectedTask);

    return (
      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label={`Training curves with 3-seed standard deviation bands on ${tMeta.label}`}
          style={{ touchAction: 'pan-y', display: 'block' }}
          onMouseLeave={() => setHoverInfo(null)}
        >
          {[0, 25, 50, 75, 100].map((v) => (
            <g key={`cy-${v}`}>
              <line x1={padL} y1={yAt(v)} x2={W - padR} y2={yAt(v)} className="sci-grid-line" />
              <text x={padL - 8} y={yAt(v) + 3.5} textAnchor="end" className="sci-tick-label">
                {v}%
              </text>
            </g>
          ))}
          {(xMode === 'steps' ? [0, 250, 500, 750, 1000] : [0, 5, 10, 15, 20, 24]).map((xv) => (
            <g key={`cx-${xv}`}>
              <line x1={xAt(xv)} y1={padT} x2={xAt(xv)} y2={H - padB} className="sci-grid-line" />
              <text x={xAt(xv)} y={H - 22} textAnchor="middle" className="sci-tick-label">
                {xMode === 'steps' ? xv : `${xv}m`}
              </text>
            </g>
          ))}
          <text x={padL + plotW / 2} y={H - 5} textAnchor="middle" className="sci-axis-label">
            {xMode === 'steps'
              ? `Gradient Steps on ${tMeta.label} (N = ${demoBudget} demos · 3 seeds ± 1 SD)`
              : `Pure GPU Training Minutes on Apple M4 Pro MPS (${tMeta.label}, N = ${demoBudget})`}
          </text>
          {MW_MODELS.map((m) => {
            const pts = BENCH_TRANSFER_CURVES[selectedTask][m.id][demoBudget];
            const xvOf = (p) => (xMode === 'steps' ? p.step : p.wallMin);
            const upper = pts.map((p) => `${xAt(xvOf(p)).toFixed(1)},${yAt(p.sr + p.sd).toFixed(1)}`);
            const lower = [...pts].reverse().map((p) => `${xAt(xvOf(p)).toFixed(1)},${yAt(p.sr - p.sd).toFixed(1)}`);
            const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(xvOf(p)).toFixed(1)},${yAt(p.sr).toFixed(1)}`).join(' ');
            return (
              <g key={`crv-${m.id}`}>
                <polygon points={[...upper, ...lower].join(' ')} fill={m.color} fillOpacity="0.13" />
                <path d={lineD} fill="none" stroke={m.color} strokeWidth="2.4" />
                {pts.map((p) => (
                  <circle
                    key={`cp-${m.id}-${p.step}`}
                    cx={xAt(xvOf(p))}
                    cy={yAt(p.sr)}
                    r="4.5"
                    fill={m.color}
                    stroke="var(--bg-elevated)"
                    strokeWidth="1.4"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() =>
                      setHoverInfo({
                        title: `${m.name} · ${tMeta.label} (N = ${demoBudget}, step ${p.step})`,
                        sr: `${p.sr.toFixed(1)} ± ${p.sd.toFixed(1)}%`,
                        best: `Checkpoint ${p.step} / 1,000`,
                        wall: `${p.wallMin.toFixed(1)} min pure GPU`,
                      })
                    }
                  />
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  const renderBestTable = () => {
    const tasksToShow = taskScope === 'all' ? MW_TASKS : MW_TASKS.filter((t) => t.id === taskScope);
    return (
      <div className="vla-bench-table-wrap">
        <table className="jax-parity-table is-dense">
          <thead>
            <tr>
              <th>Task</th>
              <th>Demos</th>
              {MW_MODELS.map((m) => (
                <th key={m.id} style={{ color: m.color }}>
                  {m.name} (Final / Best)
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tasksToShow.flatMap((t) =>
              budgets.map((nd, bi) => {
                const cells = MW_MODELS.map((m) => ({
                  m,
                  row: BENCH_TRANSFER_FINAL[t.id][m.id].find((r) => r.nDemos === nd),
                }));
                const bestFinal = Math.max(...cells.map((c) => c.row.sr));
                return (
                  <tr key={`${t.id}-${nd}`}>
                    {bi === 0 && (
                      <td rowSpan={3} style={{ fontWeight: 700, verticalAlign: 'middle' }}>
                        {t.label}
                      </td>
                    )}
                    <td>N = {nd}</td>
                    {cells.map(({ m, row }) => {
                      const isBest = row.sr === bestFinal && bestFinal > 0;
                      const gap = row.bestSr - row.sr;
                      return (
                        <td key={m.id} className={isBest ? 'is-best' : undefined}>
                          {row.sr.toFixed(1)}
                          <span className="sci-pm">±{row.sd.toFixed(1)}</span>{' '}
                          <span className="sci-pm" style={{ color: gap >= 12 ? PAL.rose : 'var(--text-subtle)' }}>
                            / {row.bestSr.toFixed(1)}%
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <BenchCard
      chartId="small-vla-bench-rq4-transfer"
      title="Figure 6 · Cross-Embodiment Transfer vs. Alignment"
      subtitle={
        view === 'dissoc'
          ? '2D dissociation scatter: LIBERO alignment robustness (X) vs. Meta-World 4-DoF Sawyer transfer (Y, 144 runs; vertical whiskers span N = 10→50 budgets).'
          : view === 'controls'
            ? 'Direct-effect causal controls: soft-prompt ON→OFF tie dumbbell (left) and same-data 50-demo ΔSR forest (right).'
            : 'Franka 7-DoF → Sawyer 4-DoF adaptation (144/144 runs at 1,000 steps; 3-seed mean ± 1 SD).'
      }
      takeawayLead="Good cross-embodiment generalization does not correlate with correct alignment."
      takeaway="The pretrained policy that adapts best to a novel robot arm ranks worst on spatial and occlusion robustness and ignores instructions even on identical demonstrations, while freezing its soft prompts leaves transfer unchanged."
      tabs={[
        { id: 'dissoc', label: 'Transfer vs. Alignment' },
        { id: 'controls', label: 'Causal Controls (H5)' },
        { id: 'demos', label: 'Sample Efficiency' },
        { id: 'curves', label: 'Training Curves' },
        { id: 'best', label: 'Final vs. Best' },
      ]}
      activeTab={view}
      onTabChange={(v) => {
        setView(v);
        setHoverInfo(null);
      }}
      legend={
        view === 'dissoc'
          ? [
              { label: 'X-VLA (880M)', color: PAL.teal },
              { label: 'SmolVLA (450M)', color: PAL.cobalt },
              { label: 'ACT / Diffusion (scratch ref.)', color: PAL.slate, dashed: true },
              { label: 'π₀.₅ / SmolVLA-Plus (LIBERO-only rail)', color: PAL.violet },
            ]
          : view === 'controls'
            ? [
                { label: 'X-VLA (Soft Prompts ON)', color: PAL.teal },
                { label: 'X-VLA (Soft Prompts OFF)', color: PAL.amber, hollow: true },
                { label: 'SmolVLA (Same-Data 1k)', color: PAL.cobalt },
              ]
            : MW_MODELS.map((m) => ({ label: `${m.name} (${m.params})`, color: m.color }))
      }
      readout={
        <div>
          <div className="sci-readout-pills">
            {hoverInfo ? (
              <>
                <span className="sci-readout-pill">
                  <strong>{hoverInfo.title}</strong>
                </span>
                <span className="sci-readout-pill">
                  <strong>{hoverInfo.sr}</strong>
                </span>
                <span className="sci-readout-pill">
                  <strong>{hoverInfo.best}</strong>
                </span>
                <span className="sci-readout-pill">{hoverInfo.wall}</span>
              </>
            ) : view === 'dissoc' ? (
              <>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.teal }}>X-VLA:</strong> <strong>53.5%</strong> transfer (#1) · <strong>−66.7 pp</strong> mean robustness (#4)
                </span>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.cobalt }}>SmolVLA:</strong> <strong>31.2%</strong> transfer · <strong>−55.4 pp</strong> mean robustness
                </span>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.slate }}>Scratch ACT:</strong> <strong>35.8%</strong> transfer (beats SmolVLA)
                </span>
              </>
            ) : view === 'controls' ? (
              <>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.amber }}>Soft Prompts OFF:</strong> Drawer <strong>86.7%</strong> (+1.7 pp) · Pick-Place <strong>45.0%</strong> (0.0 pp tie)
                </span>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.teal }}>Same-Data X-VLA:</strong> Empty <strong>0.0 pp</strong> · Generic <strong>−0.8 pp</strong> · Mask State <strong>+0.8 pp</strong>
                </span>
              </>
            ) : (
              <>
                <span className="sci-readout-pill">
                  Macro avg (10/25/50): <strong style={{ color: PAL.teal }}>X-VLA 50.4 / 52.5 / 57.5%</strong>
                </span>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.slate }}>ACT 40.0 / 28.3 / 39.2%</strong> (6.8 min)
                </span>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.cobalt }}>SmolVLA 31.3 / 34.6 / 27.9%</strong> (10.7 min)
                </span>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.orange }}>Diffusion 13.3 / 18.3 / 10.4%</strong> (9.2 min)
                </span>
              </>
            )}
          </div>
          <div className="sci-readout-region">
            {view === 'dissoc'
              ? 'No audited policy reaches the ideal top-right quadrant: X-VLA sits high on transfer yet far left on every alignment axis, while more robust checkpoints either trail from-scratch ACT (SmolVLA) or were only evaluated on LIBERO. Switch the X-axis pills above to inspect every alignment dimension.'
              : view === 'controls'
                ? 'Left: freezing X-VLA’s 0.98M soft prompts yields identical transfer, isolating the gain to pretrained representations and its 310M policy transformer. Right: on identical 50 demos, X-VLA dots hug 0 pp across prompt perturbations (macro LRI = 0.00) while retaining Mask State (+0.8 pp) under relative deltas.'
                : view === 'best'
                  ? 'Rose “/ Best” values flag checkpoint oscillation ≥ 12 pp: Diffusion Policy (constant LR, no EMA) peaks at 55%–60% on Button Press yet drops to 33%–42% by step 1,000.'
                  : view === 'curves'
                    ? 'Toggle Pure GPU Minutes vs. Gradient Steps to see compute asymmetry: ACT finishes 1,000 steps in 6.8 min vs. 21.9 min for X-VLA (3.2× slower on M4 Pro MPS).'
                    : 'All 48 (task, model, budget) points average 3 seeds (42, 142, 242) × 20 held-out rollouts, dropping Meta-World’s 39-D oracle environment_state.'}
          </div>
        </div>
      }
      footerNote="Complete 144/144 in-house runs on lerobot/metaworld_mt50 (single 480×480 corner2 RGB + 4-D proprioception; 4-D heads re-fitted for Sawyer). Shaded ribbons show 3-seed ±1 SD."
    >
      {view === 'dissoc' && (
        <div className="vla-bridge-subbar" role="group" aria-label="Select alignment X-axis">
          <span className="vla-primer-ctrl-label">Alignment X-axis:</span>
          {ALIGN_AXES.map((ax) => (
            <button
              key={ax.id}
              type="button"
              data-rq4-axis={ax.id}
              aria-pressed={alignAxis === ax.id}
              className={`vla-primer-pill ${alignAxis === ax.id ? 'is-active' : ''}`}
              onClick={() => {
                setAlignAxis(ax.id);
                setHoverInfo(null);
              }}
            >
              {ax.label}
            </button>
          ))}
        </div>
      )}

      {(view === 'demos' || view === 'curves' || view === 'best') && (
        <div className="vla-bridge-subbar" role="group" aria-label="Meta-World task filter">
          <span className="vla-primer-ctrl-label">Task:</span>
          {view !== 'curves' && (
            <button
              type="button"
              data-rq4-task="all"
              aria-pressed={taskScope === 'all'}
              className={`vla-primer-pill ${taskScope === 'all' ? 'is-active' : ''}`}
              onClick={() => setTaskScope('all')}
            >
              All 4 Tasks
            </button>
          )}
          {MW_TASKS.map((t) => {
            const isAct = (view === 'curves' ? selectedTask : taskScope) === t.id;
            return (
              <button
                key={t.id}
                type="button"
                data-rq4-task={t.id}
                aria-pressed={isAct}
                className={`vla-primer-pill ${isAct ? 'is-active' : ''}`}
                onClick={() => setTaskScope(t.id)}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      )}

      {view === 'curves' && (
        <div className="vla-bridge-subbar" style={{ marginTop: '-0.35rem' }}>
          <span className="vla-primer-ctrl-label">Budget:</span>
          {budgets.map((nd) => (
            <button
              key={nd}
              type="button"
              aria-pressed={demoBudget === nd}
              className={`vla-primer-pill ${demoBudget === nd ? 'is-active' : ''}`}
              onClick={() => setDemoBudget(nd)}
            >
              N = {nd}
            </button>
          ))}
          <span className="vla-wiring-preset-sep" aria-hidden="true" />
          <span className="vla-primer-ctrl-label">X-axis:</span>
          <button
            type="button"
            aria-pressed={xMode === 'wall'}
            className={`vla-primer-pill ${xMode === 'wall' ? 'is-active' : ''}`}
            onClick={() => setXMode('wall')}
          >
            Pure GPU Minutes
          </button>
          <button
            type="button"
            aria-pressed={xMode === 'steps'}
            className={`vla-primer-pill ${xMode === 'steps' ? 'is-active' : ''}`}
            onClick={() => setXMode('steps')}
          >
            Gradient Steps
          </button>
        </div>
      )}

      {view === 'dissoc' ? (
        renderDissociationScatter()
      ) : view === 'controls' ? (
        renderControlsSplit()
      ) : view === 'demos' ? (
        taskScope === 'all' ? (
          <div className="vla-bench-mw-grid">{MW_TASKS.map((t) => renderDemoCurvesSvg(t.id, true))}</div>
        ) : (
          renderDemoCurvesSvg(taskScope, false)
        )
      ) : view === 'curves' ? (
        renderCurvesSvg()
      ) : (
        renderBestTable()
      )}
    </BenchCard>
  );
}

/* ==========================================================================
   Appendix A (Figure A1) · Canonical LIBERO Accuracy vs. Laptop Cost
   ========================================================================== */

const EFF_GROUPS = [
  { id: 'overall', label: 'Overall (40 tasks)' },
  { id: 'libero_spatial', label: 'Spatial' },
  { id: 'libero_object', label: 'Object' },
  { id: 'libero_goal', label: 'Goal' },
  { id: 'libero_10', label: 'Long (LIBERO-10)' },
];

export function SmallVlaBenchRq5Efficiency() {
  const [view, setView] = useState('pareto'); // Default to Pareto bubble scatter (zero bars!)
  const [hoverKey, setHoverKey] = useState(null);

  const W = 740;
  const H = 264;
  const padL = 56;
  const padR = 30;
  const padT = 24;
  const padB = 40;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const getCell = (mId, gId) =>
    gId === 'overall' ? BENCH_EFFICIENCY_DATA.overall[mId] : BENCH_EFFICIENCY_DATA.perSuite[mId][gId];

  /* Cleveland Horizontal Dot-Whisker Plot (Replaces 15-bar grid!) */
  const renderSuitesDotSvg = () => {
    const pL = 138;
    const pR = 26;
    const pT = 24;
    const pB = 34;
    const rowH = 42;
    const svgH = pT + EFF_GROUPS.length * rowH + pB;
    const pW = W - pL - pR;
    const xAt = (v) => pL + ((Math.max(60, Math.min(102, v)) - 60) / 42) * pW;
    const yOff = { smolvla: -9, xvla: 0, pi05: 9 };

    return (
      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${svgH}`}
          width="100%"
          role="img"
          aria-label="Horizontal dot-whisker plot of canonical LIBERO per-suite and overall nominal success rates with 95 percent Wilson CIs"
          style={{ touchAction: 'pan-y', display: 'block' }}
          onMouseLeave={() => setHoverKey(null)}
        >
          {[60, 70, 80, 90, 100].map((v) => {
            const gx = xAt(v);
            return (
              <g key={`ex-${v}`}>
                <line x1={gx} y1={pT - 6} x2={gx} y2={svgH - pB + 4} className="sci-grid-line" />
                <text x={gx} y={svgH - 12} textAnchor="middle" className="sci-tick-label">
                  {v}%
                </text>
              </g>
            );
          })}
          {EFF_GROUPS.map((g, gi) => {
            const cy = pT + (gi + 0.5) * rowH;
            const isOver = g.id === 'overall';
            return (
              <g key={g.id}>
                {isOver && (
                  <rect x="6" y={cy - rowH / 2 + 2} width={W - 12} height={rowH - 4} rx="3" fill="var(--accent)" fillOpacity="0.06" />
                )}
                <text
                  x={pL - 12}
                  y={cy + 3.5}
                  textAnchor="end"
                  fontSize="10"
                  fontWeight={isOver ? '800' : '600'}
                  fill={isOver ? 'var(--text)' : 'var(--text-muted)'}
                >
                  {g.label}
                </text>
                {VLA_MODELS.map((m) => {
                  const d = getCell(m.id, g.id);
                  const yy = cy + yOff[m.id];
                  const k = `${g.id}:${m.id}`;
                  const isHov = hoverKey === k;
                  return (
                    <g
                      key={k}
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={() => setHoverKey(k)}
                      onClick={() => setHoverKey(k)}
                    >
                      <line x1={xAt(d.ciLo)} y1={yy} x2={xAt(d.ciHi)} y2={yy} stroke={m.color} strokeWidth={isHov ? '2.4' : '1.8'} />
                      <line x1={xAt(d.ciLo)} y1={yy - 3} x2={xAt(d.ciLo)} y2={yy + 3} stroke={m.color} strokeWidth="1.3" />
                      <line x1={xAt(d.ciHi)} y1={yy - 3} x2={xAt(d.ciHi)} y2={yy + 3} stroke={m.color} strokeWidth="1.3" />
                      <circle cx={xAt(d.sr)} cy={yy} r={isHov ? '5.2' : '4.3'} fill={m.color} stroke="var(--bg-elevated)" strokeWidth="1.3" />
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  const renderParetoSvg = () => {
    const xHz = (hz) => padL + ((hz - 0) / 68) * plotW;
    const ySr = (v) => padT + plotH * (1 - (v - 76) / 26);
    const labelOffsets = {
      smolvla: { dx: -18, dy: 4, anchor: 'end' },
      xvla: { dx: -24, dy: 28, anchor: 'end' },
      pi05: { dx: 34, dy: 4, anchor: 'start' },
    };

    return (
      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label="Pareto bubble chart of overall LIBERO success rate versus effective control Hz on Apple M4 Pro MPS"
          style={{ touchAction: 'pan-y', display: 'block' }}
          onMouseLeave={() => setHoverKey(null)}
        >
          {[80, 85, 90, 95, 100].map((v) => (
            <g key={`py-${v}`}>
              <line x1={padL} y1={ySr(v)} x2={W - padR} y2={ySr(v)} className="sci-grid-line" />
              <text x={padL - 8} y={ySr(v) + 3.5} textAnchor="end" className="sci-tick-label">
                {v}%
              </text>
            </g>
          ))}
          {[10, 20, 30, 40, 50, 60].map((hz) => (
            <g key={`px-${hz}`}>
              <line x1={xHz(hz)} y1={padT} x2={xHz(hz)} y2={H - padB} className="sci-grid-line" />
              <text x={xHz(hz)} y={H - 22} textAnchor="middle" className="sci-tick-label">
                {hz} Hz
              </text>
            </g>
          ))}
          <text x={padL + plotW / 2} y={H - 5} textAnchor="middle" className="sci-axis-label">
            Effective Control Rate on Apple M4 Pro MPS (Hz · bubble area ∝ parameters)
          </text>

          {VLA_MODELS.map((m) => {
            const o = BENCH_EFFICIENCY_DATA.overall[m.id];
            const cx = xHz(o.hz);
            const cy = ySr(o.sr);
            const r = Math.max(10, Math.sqrt(o.paramsM) * 0.44);
            const off = labelOffsets[m.id];
            return (
              <g
                key={`pb-${m.id}`}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoverKey(`overall:${m.id}`)}
                onClick={() => setHoverKey(`overall:${m.id}`)}
              >
                <circle cx={cx} cy={cy} r={r} fill={m.color} fillOpacity="0.18" stroke={m.color} strokeWidth="2" />
                <line x1={cx} y1={ySr(o.ciLo)} x2={cx} y2={ySr(o.ciHi)} stroke="var(--text)" strokeWidth="1.5" />
                <line x1={cx - 4} y1={ySr(o.ciLo)} x2={cx + 4} y2={ySr(o.ciLo)} stroke="var(--text)" strokeWidth="1.3" />
                <line x1={cx - 4} y1={ySr(o.ciHi)} x2={cx + 4} y2={ySr(o.ciHi)} stroke="var(--text)" strokeWidth="1.3" />
                <circle cx={cx} cy={cy} r="3.5" fill={m.color} />
                <text x={cx + off.dx} y={cy + off.dy} textAnchor={off.anchor} fontSize="10" fontWeight="700" fill={m.color}>
                  {m.name} · {o.sr.toFixed(1)}% @ {o.hz.toFixed(1)} Hz ({o.mpsGb.toFixed(2)} GB)
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  const renderTable = () => (
    <div className="vla-bench-table-wrap">
      <table className="jax-parity-table is-dense">
        <thead>
          <tr>
            <th>Model</th>
            <th>Params (dtype)</th>
            <th>
              <i>H</i><sub>exec</sub>
            </th>
            <th>Chunk ms [IQR]</th>
            <th>Eff. Hz</th>
            <th>MPS GB</th>
            <th>Spatial</th>
            <th>Object</th>
            <th>Goal</th>
            <th>Long</th>
            <th>Overall [95% CI]</th>
          </tr>
        </thead>
        <tbody>
          {VLA_MODELS.map((m) => {
            const o = BENCH_EFFICIENCY_DATA.overall[m.id];
            const ps = BENCH_EFFICIENCY_DATA.perSuite[m.id];
            return (
              <tr key={m.id}>
                <td style={{ fontWeight: 700, color: m.color }}>{m.name}</td>
                <td>
                  {o.paramsM >= 1000 ? `${(o.paramsM / 1000).toFixed(1)}B` : `${o.paramsM.toFixed(0)}M`} ({o.dtype})
                </td>
                <td>{o.nAct}</td>
                <td className={m.id === 'smolvla' ? 'is-best' : undefined}>
                  {o.ms.toFixed(1)} <span className="sci-pm">[{o.p25.toFixed(0)}, {o.p75.toFixed(0)}]</span>
                </td>
                <td className={m.id === 'xvla' ? 'is-best' : undefined}>{o.hz.toFixed(1)}</td>
                <td className={m.id === 'smolvla' ? 'is-best' : undefined}>{o.mpsGb.toFixed(2)}</td>
                <td className={m.id === 'xvla' ? 'is-best' : undefined}>{ps.libero_spatial.sr.toFixed(1)}%</td>
                <td className={m.id === 'pi05' ? 'is-best' : undefined}>{ps.libero_object.sr.toFixed(1)}%</td>
                <td className={m.id === 'xvla' ? 'is-best' : undefined}>{ps.libero_goal.sr.toFixed(1)}%</td>
                <td className={m.id === 'xvla' ? 'is-best' : undefined}>{ps.libero_10.sr.toFixed(1)}%</td>
                <td className={m.id === 'xvla' ? 'is-best' : undefined}>
                  {o.sr.toFixed(1)}% <span className="sci-pm">[{o.ciLo.toFixed(1)}, {o.ciHi.toFixed(1)}]</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  const hoverDetails = (() => {
    if (!hoverKey) return null;
    const [gid, mid] = hoverKey.split(':');
    const m = VLA_MODELS.find((x) => x.id === mid);
    const o = BENCH_EFFICIENCY_DATA.overall[mid];
    const d = getCell(mid, gid);
    const g = EFF_GROUPS.find((x) => x.id === gid);
    return { m, o, d, g };
  })();

  return (
    <BenchCard
      chartId="small-vla-bench-rq5-efficiency"
      title="Figure A1 · Canonical LIBERO Accuracy vs. Laptop Cost"
      subtitle="All 4 canonical suites × 10 tasks × 20 episodes (n = 800 / model) on Apple M4 Pro 20-core integrated GPU (PyTorch MPS)."
      takeawayLead="Compact VLAs rival multi-billion-parameter leaderboard accuracy on a single laptop at a fraction of the memory and latency."
      takeaway="On unmodified canonical LIBERO, X-VLA matches the scaling anchor at far higher control frequency, while SmolVLA fits in minimal unified memory and trails mainly on long-horizon tasks."
      tabs={[
        { id: 'pareto', label: 'Pareto: SR vs. Hz' },
        { id: 'suites', label: 'Per-Suite Dot Plot' },
        { id: 'table', label: 'Summary Table' },
      ]}
      activeTab={view}
      onTabChange={(v) => {
        setView(v);
        setHoverKey(null);
      }}
      legend={VLA_MODELS.map((m) => ({ label: `${m.name} (${m.params})`, color: m.color }))}
      readout={
        <div>
          <div className="sci-readout-pills">
            {hoverDetails ? (
              <>
                <span className="sci-readout-pill">
                  <strong style={{ color: hoverDetails.m.color }}>{hoverDetails.m.name}</strong> ·{' '}
                  <strong>{hoverDetails.g.label}</strong>
                </span>
                <span className="sci-readout-pill">
                  SR: <strong>{hoverDetails.d.sr.toFixed(1)}%</strong> [{hoverDetails.d.ciLo.toFixed(1)},{' '}
                  {hoverDetails.d.ciHi.toFixed(1)}] ({hoverDetails.d.k}/{hoverDetails.d.n})
                </span>
                <span className="sci-readout-pill">
                  Chunk: <strong>{hoverDetails.o.ms.toFixed(1)} ms</strong> [{hoverDetails.o.p25.toFixed(0)},{' '}
                  {hoverDetails.o.p75.toFixed(0)}] · <strong>{hoverDetails.o.mpsGb.toFixed(2)} GB</strong>
                </span>
              </>
            ) : (
              VLA_MODELS.map((m) => {
                const o = BENCH_EFFICIENCY_DATA.overall[m.id];
                return (
                  <span key={m.id} className="sci-readout-pill">
                    <strong style={{ color: m.color }}>{m.name}</strong>: <strong>{o.sr.toFixed(1)}%</strong> @{' '}
                    <strong>{o.hz.toFixed(1)} Hz</strong> · {o.mpsGb.toFixed(2)} GB
                  </span>
                );
              })
            )}
          </div>
          <div className="sci-readout-region">
            Bubble area scales with total parameter count while vertical bars show exact 95% Wilson CIs (n = 800 overall;
            switch to Per-Suite Dot Plot for the breakdown across all four suites).
          </div>
        </div>
      }
      footerNote={
        <>
          Effective Hz = <i>H</i><sub>exec</sub> / (median chunk latency in seconds). Peak MPS memory reflects{' '}
          <code>torch.mps.current_allocated_memory()</code> on Apple M4 Pro (48 GB unified memory).
        </>
      }
    >
      {view === 'pareto' ? renderParetoSvg() : view === 'suites' ? renderSuitesDotSvg() : renderTable()}
    </BenchCard>
  );
}

export function SmallVlaBenchEfficiencyAppendix() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#appendix-efficiency') {
        setOpen(true);
      }
    };
    const onDocClick = (e) => {
      const anchor = e.target?.closest?.('a[href="#appendix-efficiency"]');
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
    <details
      id="appendix-efficiency"
      className="appendix-details"
      open={open}
      onToggle={(e) => setOpen(e.currentTarget.open)}
    >
      <summary>Appendix A · Canonical LIBERO Accuracy &amp; Local Apple M4 Pro Efficiency (2,400 Rollouts)</summary>
      <div className="appendix-details-body">
        <p style={{ marginTop: 0 }}>
          Full unmodified canonical LIBERO evaluation (all 4 suites × 10 tasks × 20 episodes = <code>n = 800</code>/model)
          using official downloaded checkpoints at default execution horizons (<i>H</i><sub>exec</sub> = 10 / 30 / 10) on one
          Apple M4 Pro 20-core integrated GPU (PyTorch MPS).
        </p>
        <div className="vla-bench-appendix-card">
          <SmallVlaBenchRq5Efficiency />
        </div>
      </div>
    </details>
  );
}
