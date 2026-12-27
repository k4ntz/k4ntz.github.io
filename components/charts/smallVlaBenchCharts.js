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

/* ==========================================================================
   Shared Swiss Editorial Card Shell
   ========================================================================== */

function BenchCard({
  chartId,
  title,
  subtitle,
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
                  style={{
                    backgroundColor: item.dashed ? 'transparent' : item.color,
                    borderTop: item.dashed ? `2.5px dashed ${item.color}` : 'none',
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
  const H = 232;
  const padL = 44;
  const padR = 16;
  const padT = 30;
  const padB = 42;
  const plotH = H - padT - padB;
  const dividerX = 606;
  const yAt = (v) => padT + plotH * (1 - v / 100);
  const xOff = { smolvla: -12, smolvla_plus: -4, xvla: 4, pi05: 12 };

  const activeProbeId = hoverProbe || contrast.probeId;
  const activeProbe = FIG1_PROBES.find((p) => p.id === activeProbeId) || FIG1_PROBES[3];
  const isHoveringNonVideo = Boolean(hoverProbe && hoverProbe !== contrast.probeId);
  const instructedProbes = FIG1_PROBES.filter((p) => !p.shortcut);

  // De-overlapped numeric callouts for all 4 checkpoints on the active column
  const activeCallouts = (() => {
    const isShort = activeProbe.shortcut;
    const items = VLA4_MODELS.map((m) => {
      const s = getProbeStat(activeProbe, m.id);
      return {
        m,
        s,
        rawY: yAt(s.sr),
        dotX: activeProbe.x + xOff[m.id],
        lx: isShort ? activeProbe.x - 19 : activeProbe.x + 19,
        anchor: isShort ? 'end' : 'start',
      };
    }).sort((a, b) => a.rawY - b.rawY);
    const minGap = 12.2;
    for (let i = 0; i < items.length; i += 1) {
      items[i].ly = Math.max(padT + 5, items[i].rawY);
      if (i > 0 && items[i].ly < items[i - 1].ly + minGap) {
        items[i].ly = items[i - 1].ly + minGap;
      }
    }
    const maxY = padT + plotH - 2;
    if (items[items.length - 1].ly > maxY) {
      items[items.length - 1].ly = maxY;
      for (let i = items.length - 2; i >= 0; i -= 1) {
        if (items[i].ly > items[i + 1].ly - minGap) {
          items[i].ly = items[i + 1].ly - minGap;
        }
      }
    }
    return items;
  })();

  return (
    <BenchCard
      chartId="small-vla-bench-fig1"
      title="Figure 1 · Nominal Parity Masks Different Shortcuts &amp; Brittleness"
      subtitle="Top: 12-task nominal accuracy (90.0%–98.3%) vs. six counterfactual probes across 4 checkpoints (including same-arch SmolVLA-Plus). Bottom: dual-camera rollouts synced to the highlighted column."
      takeaway="Same-architecture SmolVLA-Plus (450M) cures the Simplification Paradox (61.7%→96.7%) and Pose Jitter (58.3%→95.0%), yet leaves paraphrase (21.7%) and Mask State (0.0%) untouched—splitting failures into training-fixable shortcuts vs. uncovered axes."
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
      footerNote="Left zone plots instructed-task success rate (↑ better; Swapped plots compliant new-object completion). Right zone plots Cross-Scene Prompt shortcutting (↓ better). Rollouts are native 512×256 dual-camera H.264 recordings where every model succeeds nominally on ep0."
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
      takeaway="Pairing locked-seed MuJoCo counterfactuals (18 probes) with 2 twin Hugging Face controls and 3 single-factor Meta-World training ablations separates training-fixable shortcuts from architectural signatures."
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

const RQ1_SHORTCUT_GROUPS = [
  {
    id: 'nominal',
    label: 'Nominal',
    desc: 'Unmodified official LIBERO instruction across the 12 multi-object scenes (matched baseline).',
  },
  {
    id: 'null_prompt',
    label: 'Empty “”',
    desc: 'Empty string (“”, zero text tokens). High success exposes visual or initial-state shortcuts rather than language grounding.',
  },
  {
    id: 'generic_prompt',
    label: 'Generic Prompt',
    desc: 'Non-empty neutral string (“do the task”) — rules out empty-token tokenizer artifacts and confirms true scene-prior shortcuts.',
  },
  {
    id: 'cross_scene_prompt',
    label: 'Cross-Scene',
    desc: 'Fluent unrelated instruction from another LIBERO suite (e.g., asking for a microwave on a bowl table) — tests active scene overrides.',
  },
];

const RQ1_LEXICAL_GROUPS = [
  {
    id: 'paraphrase',
    label: 'Full Paraphrase',
    desc: 'Full semantic rephrasing of both verbs and object/receptacle nouns (Object + Goal tasks, n = 60 / 30).',
  },
  {
    id: 'verb_paraphrase',
    label: 'Verb-Only Edit',
    desc: 'Paraphrases action verbs while holding canonical object nouns verbatim (e.g., “grab the bbq sauce”) — stays high (60%–96.7%).',
  },
  {
    id: 'noun_paraphrase',
    label: 'Noun-Only Edit',
    desc: 'Holds verbs verbatim while swapping object/receptacle nouns (e.g., “barbecue bottle” / “wicker bin”) — triggers a universal 16.7–40.0 pp drop.',
  },
];

const RQ1_SWAP_GROUPS = [
  {
    id: 'swapOk',
    lo: 'swapOkLo',
    hi: 'swapOkHi',
    label: 'Swapped Compliance ✓',
    desc: 'Prompt names a different valid object already on the table; counts episodes where the robot completes the newly requested task (↑ better).',
  },
  {
    id: 'origHabit',
    lo: 'origHabitLo',
    hi: 'origHabitHi',
    label: 'Habitual Orig. Task ✕',
    desc: 'Under a swapped prompt, counts episodes where the robot ignores the text and still completes the old unrequested LIBERO task (↓ better).',
  },
  {
    id: 'touch',
    lo: 'touchLo',
    hi: 'touchHi',
    label: 'Touched New Target',
    desc: 'MuJoCo-verified gripper contact with the newly requested object, capturing partial grounding even when full placement fails.',
  },
];

const STOPGRAD_CONDS = [
  { id: 'nominal', label: 'Nominal', color: PAL.cobalt },
  { id: 'paraphrase', label: 'Paraphrase', color: PAL.teal },
  { id: 'null_prompt', label: 'Empty “”', color: PAL.rose },
  { id: 'generic_prompt', label: 'Generic', color: PAL.amber },
];

export function SmallVlaBenchRq1Language() {
  const [view, setView] = useState('shortcuts'); // 'shortcuts' | 'lexical' | 'stopgrad'
  const [scope, setScope] = useState('all');
  const [lexSub, setLexSub] = useState('noun_verb'); // 'noun_verb' | 'swap'
  const [sgTask, setSgTask] = useState('MACRO_AVG');
  const [hoverKey, setHoverKey] = useState(null);
  const [hoverGroup, setHoverGroup] = useState(null);
  const [hoverSg, setHoverSg] = useState(null);

  const scopeData = BENCH_LANG_DATA[scope];
  const scopeMeta = SUITE_SCOPES.find((s) => s.id === scope) || SUITE_SCOPES[0];

  // For lexical verb/noun split, data lives on Object + Goal (scope 'all' = combined 6 tasks n=30; or Object / Goal n=15)
  const lexScope = scope === 'libero_object' || scope === 'libero_goal' ? scope : 'all';
  const lexScopeData = BENCH_LANG_DATA[lexScope];

  const groups =
    view === 'shortcuts'
      ? RQ1_SHORTCUT_GROUPS
      : lexSub === 'noun_verb'
        ? RQ1_LEXICAL_GROUPS
        : RQ1_SWAP_GROUPS;

  const activeGroupMeta = hoverGroup ? groups.find((x) => x.id === hoverGroup) : null;
  const activeGroupIdx = activeGroupMeta ? groups.findIndex((x) => x.id === activeGroupMeta.id) : -1;

  const W = 740;
  const H = 276;
  const padL = 48;
  const padR = 18;
  const padT = 26;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const yAt = (v) => padT + plotH * (1 - v / 100);

  const renderGroupedBars = () => {
    const dataSrc = view === 'lexical' && lexSub === 'noun_verb' ? lexScopeData : scopeData;
    const isSwap = view === 'lexical' && lexSub === 'swap';
    const groupW = plotW / groups.length;
    const barW = groups.length === 4 ? 29 : 34;
    const barGap = groups.length === 4 ? 7 : 9;
    const clusterW = VLA4_MODELS.length * barW + (VLA4_MODELS.length - 1) * barGap;

    return (
      <div className="vla-bench-svg-box">
        {activeGroupMeta && (
          <div
            className="vla-bench-hover-tip"
            role="tooltip"
            style={{
              left: `${Math.max(22, Math.min(78, ((padL + (activeGroupIdx + 0.5) * groupW) / W) * 100))}%`,
              bottom: '44px',
            }}
          >
            <strong>{activeGroupMeta.label}</strong>
            {activeGroupMeta.desc}
          </div>
        )}
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label="Grouped bar chart with 95 percent Wilson confidence intervals for language grounding probes across 4 checkpoints"
          style={{ touchAction: 'pan-y', display: 'block' }}
          onMouseLeave={() => {
            setHoverKey(null);
            setHoverGroup(null);
          }}
        >
          {[0, 25, 50, 75, 100].map((v) => {
            const yy = yAt(v);
            return (
              <g key={`yg-${v}`}>
                <line x1={padL} y1={yy} x2={W - padR} y2={yy} className="sci-grid-line" />
                <text x={padL - 8} y={yy + 3.5} textAnchor="end" className="sci-tick-label">
                  {v}%
                </text>
              </g>
            );
          })}

          {groups.map((g, gi) => {
            const gx0 = padL + gi * groupW + (groupW - clusterW) / 2;
            const gCenter = padL + (gi + 0.5) * groupW;
            const isGrpHov = hoverGroup === g.id;
            return (
              <g key={`grp-${g.id}`}>
                <g
                  data-rq1-xlabel={g.id}
                  style={{ cursor: 'help' }}
                  onMouseEnter={() => {
                    setHoverGroup(g.id);
                    setHoverKey(null);
                  }}
                  onClick={() => {
                    setHoverGroup((prev) => (prev === g.id ? null : g.id));
                    setHoverKey(null);
                  }}
                >
                  <title>{g.desc}</title>
                  <rect
                    x={gCenter - 72}
                    y={H - 29}
                    width={144}
                    height={23}
                    rx="3"
                    fill="var(--accent)"
                    fillOpacity={isGrpHov ? 0.12 : 0}
                  />
                  <text
                    x={gCenter}
                    y={H - 13}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill={isGrpHov ? 'var(--accent)' : 'var(--text-muted)'}
                  >
                    {g.label} ⓘ
                  </text>
                  <line
                    x1={gCenter - 46}
                    y1={H - 9}
                    x2={gCenter + 46}
                    y2={H - 9}
                    stroke={isGrpHov ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                </g>

                {VLA4_MODELS.map((m, mi) => {
                  const raw = isSwap ? dataSrc[m.id]?.swapped_target : dataSrc[m.id]?.[g.id];
                  if (!raw) return null;
                  const val = isSwap ? raw[g.id] : raw.sr;
                  const lo = isSwap ? raw[g.lo] : raw.ciLo;
                  const hi = isSwap ? raw[g.hi] : raw.ciHi;
                  const bx = gx0 + mi * (barW + barGap);
                  const yTop = yAt(val);
                  const yZero = yAt(0);
                  const yLo = yAt(lo);
                  const yHi = yAt(hi);
                  const lblY = Math.max(12, Math.min(yTop, yHi) - 5);
                  const key = `${g.id}:${m.id}`;
                  const isHov = hoverKey === key;
                  return (
                    <g
                      key={key}
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={() => {
                        setHoverKey(key);
                        setHoverGroup(null);
                      }}
                      onClick={() => {
                        setHoverKey(key);
                        setHoverGroup(null);
                      }}
                    >
                      <rect
                        x={bx}
                        y={yTop}
                        width={barW}
                        height={Math.max(1, yZero - yTop)}
                        rx="3"
                        fill={m.color}
                        fillOpacity={isHov ? 0.96 : 0.8}
                        stroke={isHov ? 'var(--text)' : 'none'}
                        strokeWidth="1.2"
                      />
                      <line x1={bx + barW / 2} y1={yLo} x2={bx + barW / 2} y2={yHi} stroke="var(--text)" strokeWidth="1.3" />
                      <line x1={bx + barW / 2 - 3.5} y1={yLo} x2={bx + barW / 2 + 3.5} y2={yLo} stroke="var(--text)" strokeWidth="1.2" />
                      <line x1={bx + barW / 2 - 3.5} y1={yHi} x2={bx + barW / 2 + 3.5} y2={yHi} stroke="var(--text)" strokeWidth="1.2" />
                      <text
                        x={bx + barW / 2}
                        y={lblY}
                        textAnchor="middle"
                        fontSize={groups.length === 4 ? '8.4' : '9'}
                        fontWeight="700"
                        fill={isHov ? m.color : 'var(--text)'}
                      >
                        {val.toFixed(1)}
                      </text>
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

  const renderStopGradSvg = () => {
    const taskD = BENCH_STOPGRAD_DATA[sgTask];
    const xStep = (st) => padL + ((st - 1000) / 2000) * (plotW - 40) + 20;
    return (
      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label="Controlled 3-seed Meta-World stop-gradient trajectories from 1000 to 3000 steps comparing frozen vs unfrozen VLM"
          style={{ touchAction: 'pan-y', display: 'block' }}
          onMouseLeave={() => setHoverSg(null)}
        >
          {[0, 25, 50, 75, 100].map((v) => {
            const yy = yAt(v);
            return (
              <g key={`sgy-${v}`}>
                <line x1={padL} y1={yy} x2={W - padR} y2={yy} className="sci-grid-line" />
                <text x={padL - 8} y={yy + 3.5} textAnchor="end" className="sci-tick-label">
                  {v}%
                </text>
              </g>
            );
          })}

          {[1000, 2000, 3000].map((st) => {
            const gx = xStep(st);
            return (
              <g key={`sgx-${st}`}>
                <line x1={gx} y1={padT} x2={gx} y2={H - padB} className="sci-grid-line" />
                <text x={gx} y={H - 22} textAnchor="middle" className="sci-tick-label">
                  {st.toLocaleString()} steps
                </text>
              </g>
            );
          })}
          <text x={padL + plotW / 2} y={H - 5} textAnchor="middle" className="sci-axis-label">
            Controlled Meta-World Training Steps (SmolVLA · 3 seeds ± 1 SD · Dashed = Frozen VLM, Solid = Unfrozen VLM)
          </text>

          {STOPGRAD_CONDS.map((c) =>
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
                <g key={`sg-${reg}-${c.id}`}>
                  <polygon points={[...upper, ...lower].join(' ')} fill={c.color} fillOpacity={isFrz ? '0.07' : '0.11'} />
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
                      r={isFrz ? '3.9' : '4.5'}
                      fill={isFrz ? 'var(--bg-elevated)' : c.color}
                      stroke={c.color}
                      strokeWidth={isFrz ? '2' : '1.4'}
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={() =>
                        setHoverSg({
                          reg: isFrz ? 'Frozen VLM' : 'Unfrozen VLM',
                          cond: c.label,
                          color: c.color,
                          step: p.step,
                          sr: p.sr,
                          sd: p.sd,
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
    );
  };

  const hoverBarInfo = (() => {
    if (!hoverKey) return null;
    const [gid, mid] = hoverKey.split(':');
    const m = VLA4_MODELS.find((x) => x.id === mid);
    const dataSrc = view === 'lexical' && lexSub === 'noun_verb' ? lexScopeData : scopeData;
    const isSwap = view === 'lexical' && lexSub === 'swap';
    const g = groups.find((x) => x.id === gid);
    const raw = isSwap ? dataSrc[mid]?.swapped_target : dataSrc[mid]?.[gid];
    if (!raw || !g || !m) return null;
    const val = isSwap ? raw[g.id] : raw.sr;
    const lo = isSwap ? raw[g.lo] : raw.ciLo;
    const hi = isSwap ? raw[g.hi] : raw.ciHi;
    return {
      title: `${m.name} · ${g.label}`,
      color: m.color,
      val: `${val.toFixed(1)}% [${lo.toFixed(1)}, ${hi.toFixed(1)}]`,
      extra:
        !isSwap && raw.dSr != null
          ? `Paired ΔSR = ${raw.dSr > 0 ? '+' : ''}${raw.dSr.toFixed(1)} pp [${raw.dLo.toFixed(1)}, ${raw.dHi.toFixed(1)}]`
          : `n = ${raw.n} episodes`,
      desc: g.desc,
    };
  })();

  return (
    <BenchCard
      chartId="small-vla-bench-rq1-language"
      title="Figure 3 · Language Shortcuts, Bag-of-Nouns &amp; Stop-Gradient"
      subtitle={
        view === 'stopgrad'
          ? 'Controlled 3-seed Meta-World SmolVLA stop-gradient ablation (1,000 → 3,000 steps; button-press + drawer-open).'
          : `LIBERO 12-task subset (4 checkpoints incl. same-arch SmolVLA-Plus; 95% Wilson CIs). Hover any x-axis label for task/metric details.`
      }
      takeaway="Non-empty generic (40%/63%) and cross-scene prompts (25%/33%) prove active scene shortcuts in X-VLA/π₀.₅; noun swaps cause a universal 16.7–40.0 pp drop unchanged by visual scaling (SmolVLA-Plus stays 20.0%); and unfreezing SmolVLM2 crushes null-prompt shortcuts 9× (3.3% vs. 29.2% frozen) while eroding paraphrase retention."
      tabs={[
        { id: 'shortcuts', label: 'Scene Shortcuts & LRI' },
        { id: 'lexical', label: 'Bag-of-Nouns & Swaps' },
        { id: 'stopgrad', label: 'Meta-World Stop-Grad (1k→3k)' },
      ]}
      activeTab={view}
      onTabChange={(v) => {
        setView(v);
        setHoverKey(null);
        setHoverGroup(null);
        setHoverSg(null);
      }}
      legend={
        view === 'stopgrad'
          ? [
              ...STOPGRAD_CONDS.map((c) => ({ label: c.label, color: c.color })),
              { label: 'Frozen VLM (dashed)', color: PAL.slate, dashed: true },
              { label: 'Unfrozen VLM (solid)', color: PAL.slate, dashed: false },
            ]
          : VLA4_MODELS.map((m) => ({ label: `${m.name} (${m.params})`, color: m.color, dashed: m.dashed }))
      }
      readout={
        <div>
          <div className="sci-readout-pills">
            {view === 'stopgrad' ? (
              hoverSg ? (
                <>
                  <span className="sci-readout-pill">
                    <strong style={{ color: hoverSg.color }}>
                      {hoverSg.reg} · {hoverSg.cond}
                    </strong>{' '}
                    @ {hoverSg.step.toLocaleString()} steps
                  </span>
                  <span className="sci-readout-pill">
                    3-seed SR: <strong>{hoverSg.sr.toFixed(1)} ± {hoverSg.sd.toFixed(1)}%</strong>
                  </span>
                </>
              ) : (
                <>
                  <span className="sci-readout-pill">
                    <strong>Frozen @ 3k:</strong> Nom 67.5% · Para 25.8% · <strong style={{ color: PAL.rose }}>Null 29.2%</strong> · Gen 40.8%
                  </span>
                  <span className="sci-readout-pill">
                    <strong>Unfrozen @ 3k:</strong> Nom 45.8% · Para 15.8% · <strong style={{ color: PAL.emerald }}>Null 3.3% (9×↓)</strong> · Gen 11.7%
                  </span>
                </>
              )
            ) : hoverBarInfo ? (
              <>
                <span className="sci-readout-pill">
                  <strong style={{ color: hoverBarInfo.color }}>{hoverBarInfo.title}</strong>
                </span>
                <span className="sci-readout-pill">
                  Rate: <strong>{hoverBarInfo.val}</strong>
                </span>
                <span className="sci-readout-pill">{hoverBarInfo.extra}</span>
              </>
            ) : activeGroupMeta ? (
              <>
                <span className="sci-readout-pill">
                  <strong>{activeGroupMeta.label}</strong>
                </span>
                {VLA4_MODELS.map((m) => {
                  const dataSrc = view === 'lexical' && lexSub === 'noun_verb' ? lexScopeData : scopeData;
                  const isSwap = view === 'lexical' && lexSub === 'swap';
                  const raw = isSwap ? dataSrc[m.id]?.swapped_target : dataSrc[m.id]?.[activeGroupMeta.id];
                  if (!raw) return null;
                  const val = isSwap ? raw[activeGroupMeta.id] : raw.sr;
                  return (
                    <span key={m.id} className="sci-readout-pill">
                      <strong style={{ color: m.color }}>{m.name}</strong>: <strong>{val.toFixed(1)}%</strong>
                    </span>
                  );
                })}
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
                      ? `LRI ${nl.lri.toFixed(3)}`
                      : lexSub === 'noun_verb' && vp && np
                        ? `Verb ${vp.sr.toFixed(0)}% → Noun ${np.sr.toFixed(0)}%`
                        : sw
                          ? `Swap ${sw.swapOk.toFixed(1)}% · Habit ${sw.origHabit.toFixed(1)}%`
                          : ''}
                  </span>
                );
              })
            )}
          </div>
          <div className="sci-readout-region">
            {view === 'stopgrad' ? (
              'Freezing SmolVLM2 converges faster nominally (67.5% vs. 45.8%) yet lets vision-only shortcuts grow (null 29.2%, generic 40.8%) and still collapses on paraphrases (25.8%). Unfreezing suppresses null_prompt 9× (3.3%, explaining unfrozen smolvla_libero’s 0.8%) while monotonically eroding paraphrase retention (66% → 35%).'
            ) : activeGroupMeta ? (
              <>
                <strong>{activeGroupMeta.label}:</strong> {activeGroupMeta.desc}
              </>
            ) : hoverBarInfo ? (
              <>
                <strong>{hoverBarInfo.title}:</strong> {hoverBarInfo.desc}
              </>
            ) : view === 'shortcuts' ? (
              'Generic (“do the task”) and unrelated cross-scene prompts confirm that empty-prompt success reflects genuine scene-prior overrides, not empty-token artifacts. SmolVLA-Plus stays at 0.0% on both.'
            ) : lexSub === 'noun_verb' ? (
              'Verb-only edits stay high (60%–96.7%), whereas noun-only edits drop every model by 16.7–40.0 pp — and scaling visual data 8.5× in SmolVLA-Plus (still 40 verbatim prompts) leaves noun_paraphrase identical at 20.0% (6/30).'
            ) : (
              'SmolVLA-Plus boosts in-distribution swapped_target compliance by +17.5 pp (39.2%→56.7%, 100% on Goal) while matching X-VLA and π₀.₅. Switch to Long (LIBERO-10) to see π₀.₅ execute the old habit 63.3% of the time vs. 0.0% for X-VLA.'
            )}
          </div>
        </div>
      }
      footerNote="All LIBERO bars show exact 95% Wilson CIs (Verb/Noun split runs on the 6 Object + Goal tasks, n = 30 combined / 15 per suite). Meta-World stop-grad plots 3-seed mean ± 1 SD across seeds 42, 142, 242."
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
                  setHoverGroup(null);
                  setHoverKey(null);
                }}
              >
                Verb vs. Noun Split
              </button>
              <button
                type="button"
                aria-pressed={lexSub === 'swap'}
                className={`vla-primer-pill ${lexSub === 'swap' ? 'is-active' : ''}`}
                onClick={() => {
                  setLexSub('swap');
                  setHoverGroup(null);
                  setHoverKey(null);
                }}
              >
                Swapped Compliance vs. Habit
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
                  setHoverKey(null);
                  setHoverGroup(null);
                }}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      )}

      {view === 'stopgrad' ? renderStopGradSvg() : renderGroupedBars()}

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
    const padT = 22;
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

                {/* Cure arrow linking smolvla -> smolvla_plus when delta improves sharply */}
                {smBase && smPlus && smPlus.dSr - smBase.dSr >= 15 && (
                  <line
                    x1={xAt(smBase.dSr) + 5}
                    y1={cy + yOff.smolvla}
                    x2={xAt(smPlus.dSr) - 6}
                    y2={cy + yOff.smolvla}
                    stroke={PAL.amber}
                    strokeWidth="2.1"
                    strokeDasharray="3 2"
                  />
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

  const renderProprioControls = () => {
    // Left: pi05 MEAN_STD vs QUANTILES twin (n=60)
    const W = 360;
    const H = 224;
    const padL = 40;
    const padR = 14;
    const padT = 26;
    const padB = 34;
    const pW = W - padL - padR;
    const pH = H - padT - padB;
    const yAt = (v) => padT + pH * (1 - Math.max(0, Math.min(100, v)) / 100);

    const piConds = [
      { id: 'nominal', label: 'Nominal' },
      { id: 'mask_state', label: 'Mask State' },
      { id: 'mask_agentview', label: 'Mask 3rd-Per.' },
    ];
    const piTwins = [
      { id: 'pi05', label: 'π₀.₅ (MEAN_STD)', color: PAL.violet },
      { id: 'pi05_quantiles', label: 'π₀.₅ (QUANTILES)', color: PAL.lavender },
    ];

    const sdTasks = [
      { id: 'MACRO_AVG', label: 'Macro Avg' },
      { id: 'button-press-v3', label: 'Button' },
      { id: 'drawer-open-v3', label: 'Drawer' },
    ];
    const sdConfigs = [
      { key: '0.0:nominal', p: '0.0', c: 'nominal', label: 'p=0.0 Nom', color: PAL.slate },
      { key: '0.0:mask_state', p: '0.0', c: 'mask_state', label: 'p=0.0 Mask', color: PAL.cobalt },
      { key: '0.5:nominal', p: '0.5', c: 'nominal', label: 'p=0.5 Nom', color: PAL.amber },
      { key: '0.5:mask_state', p: '0.5', c: 'mask_state', label: 'p=0.5 Mask', color: PAL.emerald },
    ];

    return (
      <div className="vla-bench-split2">
        {/* Panel A: pi05 normalization twin */}
        <div className="vla-bench-mini-panel">
          <div className="vla-primer-panel-head">
            <span>A · π₀.₅ Normalization Twin Control (LIBERO)</span>
            <span style={{ color: 'var(--text-subtle)', fontWeight: 500 }}>n = 60 / cond</span>
          </div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            role="img"
            aria-label="pi0.5 MEAN_STD versus QUANTILES normalization twin comparison on Nominal, Mask State, and Mask 3rd-Person"
            style={{ touchAction: 'pan-y', display: 'block' }}
            onMouseLeave={() => setHoverCtrl(null)}
          >
            {[0, 25, 50, 75, 100].map((v) => (
              <g key={`py-${v}`}>
                <line x1={padL} y1={yAt(v)} x2={W - padR} y2={yAt(v)} className="sci-grid-line" />
                <text x={padL - 6} y={yAt(v) + 3.2} textAnchor="end" className="sci-tick-label" fontSize="8.5">
                  {v}%
                </text>
              </g>
            ))}
            {piConds.map((c, ci) => {
              const gW = pW / piConds.length;
              const bw = 28;
              const gap = 8;
              const gx0 = padL + ci * gW + (gW - (2 * bw + gap)) / 2;
              return (
                <g key={c.id}>
                  <text x={padL + (ci + 0.5) * gW} y={H - 10} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">
                    {c.label}
                  </text>
                  {piTwins.map((tw, ti) => {
                    const d = BENCH_CF_DATA.all[tw.id][c.id];
                    const bx = gx0 + ti * (bw + gap);
                    const yTop = yAt(d.sr);
                    const yLo = yAt(d.ciLo);
                    const yHi = yAt(d.ciHi);
                    return (
                      <g
                        key={`${c.id}-${tw.id}`}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() =>
                          setHoverCtrl(`${tw.label} · ${c.label}: ${d.sr.toFixed(1)}% [${d.ciLo.toFixed(1)}, ${d.ciHi.toFixed(1)}] (${d.k}/${d.n})`)
                        }
                      >
                        <rect
                          x={bx}
                          y={yTop}
                          width={bw}
                          height={Math.max(1, yAt(0) - yTop)}
                          rx="2.5"
                          fill={tw.color}
                          fillOpacity={ti === 1 ? '0.68' : '0.88'}
                          stroke={ti === 1 ? PAL.violet : 'none'}
                          strokeDasharray={ti === 1 ? '3 2' : undefined}
                        />
                        <line x1={bx + bw / 2} y1={yLo} x2={bx + bw / 2} y2={yHi} stroke="var(--text)" strokeWidth="1.2" />
                        <text x={bx + bw / 2} y={Math.max(11, Math.min(yTop, yHi) - 4)} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">
                          {d.sr.toFixed(0)}%
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Panel B: Meta-World state-dropout ablation */}
        <div className="vla-bench-mini-panel">
          <div className="vla-primer-panel-head">
            <span>B · SmolVLA State-Dropout Ablation (Meta-World)</span>
            <span style={{ color: 'var(--text-subtle)', fontWeight: 500 }}>3 seeds ± 1 SD</span>
          </div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            role="img"
            aria-label="SmolVLA state dropout p=0.0 versus p=0.5 ablation on Meta-World Nominal and Mask State"
            style={{ touchAction: 'pan-y', display: 'block' }}
            onMouseLeave={() => setHoverCtrl(null)}
          >
            {[0, 25, 50, 75, 100].map((v) => (
              <g key={`sdy-${v}`}>
                <line x1={padL} y1={yAt(v)} x2={W - padR} y2={yAt(v)} className="sci-grid-line" />
                <text x={padL - 6} y={yAt(v) + 3.2} textAnchor="end" className="sci-tick-label" fontSize="8.5">
                  {v}%
                </text>
              </g>
            ))}
            {sdTasks.map((t, ti) => {
              const gW = pW / sdTasks.length;
              const bw = 17;
              const gap = 4;
              const gx0 = padL + ti * gW + (gW - (4 * bw + 3 * gap)) / 2;
              return (
                <g key={t.id}>
                  <text x={padL + (ti + 0.5) * gW} y={H - 10} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">
                    {t.label}
                  </text>
                  {sdConfigs.map((cf, ci) => {
                    const d = BENCH_STATEDROP_DATA[t.id][cf.p][cf.c];
                    const bx = gx0 + ci * (bw + gap);
                    const yTop = yAt(d.sr);
                    const yLo = yAt(Math.max(0, d.sr - d.sd));
                    const yHi = yAt(Math.min(100, d.sr + d.sd));
                    return (
                      <g
                        key={`${t.id}-${cf.key}`}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() =>
                          setHoverCtrl(`SmolVLA ${cf.label} · ${t.label}: ${d.sr.toFixed(1)} ± ${d.sd.toFixed(1)}% (3 seeds)`)
                        }
                      >
                        <rect
                          x={bx}
                          y={yTop}
                          width={bw}
                          height={Math.max(1, yAt(0) - yTop)}
                          rx="2"
                          fill={cf.color}
                          fillOpacity="0.84"
                        />
                        <line x1={bx + bw / 2} y1={yLo} x2={bx + bw / 2} y2={yHi} stroke="var(--text)" strokeWidth="1.15" />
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
          ? `Paired ΔSR vs. matched nominal (${scopeMeta.label}: n = ${nPerCond} / cond; 95% paired bootstrap CIs). Amber diamonds = same-arch SmolVLA-Plus.`
          : 'Causal controls unpacking the 0.0% vs. 98.3% Mask State divide: π₀.₅ normalization twin (left) and Meta-World state dropout (right).'
      }
      takeaway="SmolVLA-Plus (identical 450M/64-token arch) cures both the Simplification Paradox (61.7%→96.7%) and 3rd-person occlusion (25.0%→98.3%), while leaving Mask State at 0.0%; π₀.₅-Quantiles (100.0%) rules out normalization clipping, and state dropout (p=0.5) raises Meta-World retention from 60.4% to 82.9%."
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
              { label: 'π₀.₅ QUANTILES', color: PAL.lavender, dashed: true },
              { label: 'p=0.0 Nom', color: PAL.slate },
              { label: 'p=0.0 Mask', color: PAL.cobalt },
              { label: 'p=0.5 Nom', color: PAL.amber },
              { label: 'p=0.5 Mask', color: PAL.emerald },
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
                    <strong style={{ color: PAL.violet }}>π₀.₅ Quantiles:</strong> 100.0% Nom · <strong>100.0% Mask State</strong> · 65.0% Mask 3rd-Per.
                  </span>
                  <span className="sci-readout-pill">
                    <strong style={{ color: PAL.emerald }}>State-Drop p=0.5:</strong> retention <strong>60.4% → 82.9%</strong> (Drawer 1.7% → 11.7%)
                  </span>
                </>
              )}
            </div>
            <div className="sci-readout-region">
              Left: the exact quantile-normalized π₀.₅ twin matches MEAN_STD (100.0% vs. 98.3% on Mask State), ruling out
              clipping artifacts. Right: training SmolVLA with p=0.5 state dropout raises macro Mask State retention from
              60.4% to 82.9% and halves macro variance (±11.6% → ±6.3%) at a −5.8 pp nominal trade-off.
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

const CHUNK_COND_META = [
  {
    id: 'both',
    label: 'Both (Nominal + Jitter)',
    align: 'is-left',
    desc: 'Overlays unmodified resets (dashed) and ±4 cm pose-jittered resets (solid) to compare open-loop speed against closed-loop recovery.',
  },
  {
    id: 'pose_jitter',
    label: 'Pose Jitter Only',
    align: '',
    desc: 'Target object spawns shifted ±3–5 cm horizontally before reset settles — isolates whether shorter action chunks let the policy replan closed-loop.',
  },
  {
    id: 'nominal',
    label: 'Nominal Only',
    align: 'is-right',
    desc: 'Standard unmodified LIBERO task resets — isolates whether longer open-loop chunks preserve or even improve accuracy when nothing shifts.',
  },
];

export function SmallVlaBenchRq3Chunking() {
  const [view, setView] = useState('horizon'); // 'horizon' | 'timing' | 'pareto' | 'jerk'
  const [condFilter, setCondFilter] = useState('both');
  const [timingMetric, setTimingMetric] = useState('all'); // 'all' | 'applied'
  const [hoverCond, setHoverCond] = useState(null);
  const [hoverPt, setHoverPt] = useState(null);

  const hoveredCondMeta = hoverCond ? CHUNK_COND_META.find((c) => c.id === hoverCond) : null;

  const W = 740;
  const H = 278;
  const padL = 54;
  const padR = 30;
  const padT = 24;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const horizons = [5, 10, 25, 30, 50];
  const xHorizon = (nAct) => {
    const pos = { 5: 0, 10: 0.22, 25: 0.56, 30: 0.72, 50: 1.0 }[nAct];
    return padL + pos * plotW;
  };
  const xHzLog = (hz) => {
    const lo = Math.log10(4);
    const hi = Math.log10(320);
    return padL + ((Math.log10(Math.max(4, hz)) - lo) / (hi - lo)) * plotW;
  };
  const yPct = (v) => padT + plotH * (1 - v / 100);
  const yJerk = (v) => padT + plotH * (1 - v / 0.4);
  const xJitterOff = { smolvla: -5, xvla: 0, pi05: 5 };
  const activeConds = condFilter === 'both' ? ['nominal', 'pose_jitter'] : [condFilter];

  const renderTimingSvg = () => {
    const gW = plotW / VLA4_MODELS.length;
    const bw = 42;
    const gap = 12;
    return (
      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label="Reset pose jitter t=0 versus mid-episode jitter t=35 across SmolVLA, SmolVLA-Plus, X-VLA, and pi0.5"
          style={{ touchAction: 'pan-y', display: 'block' }}
          onMouseLeave={() => setHoverPt(null)}
        >
          {[0, 25, 50, 75, 100].map((v) => (
            <g key={`ty-${v}`}>
              <line x1={padL} y1={yPct(v)} x2={W - padR} y2={yPct(v)} className="sci-grid-line" />
              <text x={padL - 8} y={yPct(v) + 3.5} textAnchor="end" className="sci-tick-label">
                {v}%
              </text>
            </g>
          ))}
          {VLA4_MODELS.map((m, mi) => {
            const pj = BENCH_CF_DATA.all[m.id].pose_jitter;
            const mj = BENCH_CF_DATA.all[m.id].mid_episode_jitter;
            const mVal = timingMetric === 'applied' ? mj.appSr : mj.sr;
            const mLo = timingMetric === 'applied' ? mj.appLo : mj.ciLo;
            const mHi = timingMetric === 'applied' ? mj.appHi : mj.ciHi;
            const gx0 = padL + mi * gW + (gW - (2 * bw + gap)) / 2;
            const gCenter = padL + (mi + 0.5) * gW;
            const diff = mVal - pj.sr;
            const bars = [
              { id: 't0', lbl: 'Reset t=0', sr: pj.sr, lo: pj.ciLo, hi: pj.ciHi, n: pj.n, op: 0.52 },
              { id: 't35', lbl: 'Mid t=35', sr: mVal, lo: mLo, hi: mHi, n: timingMetric === 'applied' ? mj.appN : mj.n, op: 0.92 },
            ];
            return (
              <g key={`tm-${m.id}`}>
                <text x={gCenter} y={H - 20} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={m.color}>
                  {m.name}
                </text>
                <text
                  x={gCenter}
                  y={H - 7}
                  textAnchor="middle"
                  fontSize="8.4"
                  fontWeight="700"
                  fill={diff >= 20 ? PAL.emerald : 'var(--text-subtle)'}
                >
                  {diff >= 0 ? `+${diff.toFixed(1)}` : diff.toFixed(1)} pp (t=0 → t=35)
                </text>
                {bars.map((b, bi) => {
                  const bx = gx0 + bi * (bw + gap);
                  const yTop = yPct(b.sr);
                  const yLo = yPct(b.lo);
                  const yHi = yPct(b.hi);
                  return (
                    <g
                      key={`${m.id}-${b.id}`}
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={() =>
                        setHoverPt({
                          timing: true,
                          modelName: m.name,
                          color: m.color,
                          label: b.lbl,
                          sr: b.sr,
                          ciLo: b.lo,
                          ciHi: b.hi,
                          n: b.n,
                        })
                      }
                    >
                      <rect
                        x={bx}
                        y={yTop}
                        width={bw}
                        height={Math.max(1, yPct(0) - yTop)}
                        rx="3"
                        fill={m.color}
                        fillOpacity={b.op}
                      />
                      <line x1={bx + bw / 2} y1={yLo} x2={bx + bw / 2} y2={yHi} stroke="var(--text)" strokeWidth="1.35" />
                      <line x1={bx + bw / 2 - 4} y1={yLo} x2={bx + bw / 2 + 4} y2={yLo} stroke="var(--text)" strokeWidth="1.2" />
                      <line x1={bx + bw / 2 - 4} y1={yHi} x2={bx + bw / 2 + 4} y2={yHi} stroke="var(--text)" strokeWidth="1.2" />
                      <text x={bx + bw / 2} y={Math.max(12, Math.min(yTop, yHi) - 5)} textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
                        {b.sr.toFixed(1)}%
                      </text>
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

  return (
    <BenchCard
      chartId="small-vla-bench-rq3-chunking"
      title="Figure 5 · Action Horizon &amp; Initial vs. Mid-Episode Shifts"
      subtitle={
        view === 'timing'
          ? 'Reset pose_jitter (t=0, light bar) vs. mid_episode_jitter (t=35 nudge, solid bar) across 4 checkpoints (n = 60 / cond; 95% Wilson CIs).'
          : 'LIBERO 12-task horizon sweep (n = 36 / cell across 3 eps × 12 tasks; 95% Wilson CIs). Dashed = Nominal, Solid = Pose Jitter.'
      }
      takeaway="Shortening horizon helps SmolVLA (63.9% jitter @ 5) yet hurts X-VLA nominally (100%→86.1%, jerk 0.344); meanwhile X-VLA jumps +41.7 pp on mid-episode shifts (31.7%→73.3%) and SmolVLA-Plus lifts reset jitter to 95.0%, pinpointing failure to initial-layout coverage."
      tabs={[
        { id: 'horizon', label: 'SR vs. Horizon' },
        { id: 'timing', label: 'Reset t=0 vs. Mid t=35' },
        { id: 'pareto', label: 'Jitter SR vs. Control Hz' },
        { id: 'jerk', label: 'Trajectory Jerk' },
      ]}
      activeTab={view}
      onTabChange={(v) => {
        setView(v);
        setHoverPt(null);
        setHoverCond(null);
      }}
      legend={
        view === 'timing'
          ? [
              ...VLA4_MODELS.map((m) => ({ label: m.name, color: m.color, dashed: m.dashed })),
              { label: 'Light bar = Reset t=0 · Solid bar = Mid t=35', color: PAL.slate },
            ]
          : [
              ...VLA_MODELS.map((m) => ({ label: m.name, color: m.color })),
              ...(view !== 'pareto'
                ? [
                    { label: 'Nominal (dashed)', color: PAL.slate, dashed: true },
                    { label: 'Pose Jitter (solid)', color: PAL.slate, dashed: false },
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
                    <strong style={{ color: hoverPt.color }}>{hoverPt.modelName}</strong> · <strong>{hoverPt.label}</strong>
                  </span>
                  <span className="sci-readout-pill">
                    SR: <strong>{hoverPt.sr.toFixed(1)}%</strong> [{hoverPt.ciLo.toFixed(1)}, {hoverPt.ciHi.toFixed(1)}] (n = {hoverPt.n})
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
                  <strong style={{ color: PAL.teal }}>X-VLA:</strong> 31.7% (t=0) → <strong>73.3%</strong> (t=35; 66.7% applied)
                </span>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.amber }}>SmolVLA-Plus:</strong> <strong>95.0%</strong> (t=0) · <strong>80.0%</strong> (t=35)
                </span>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.violet }}>π₀.₅:</strong> 96.7% (t=0) · 95.0% (t=35)
                </span>
              </>
            ) : (
              <>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.violet }}>π₀.₅</strong> @ 50: <strong>80.6%</strong> jitter @ <strong>49.4 Hz</strong>
                </span>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.teal }}>X-VLA</strong> peak @ 10: <strong>50.0%</strong> jitter (100% nominal @ 25–30)
                </span>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.cobalt }}>SmolVLA</strong>: <strong>63.9% → 19.4%</strong> jitter (5 → 50)
                </span>
              </>
            )}
          </div>
          <div className="sci-readout-region">
            {hoveredCondMeta ? (
              <>
                <strong>{hoveredCondMeta.label}:</strong> {hoveredCondMeta.desc}
              </>
            ) : view === 'timing' ? (
              'X-VLA’s +41.7 pp jump between reset jitter (t=0) and mid-episode nudge (t=35) proves its spatial brittleness concentrates at initial-frame trajectory initiation. Meanwhile layout-augmented SmolVLA-Plus matches 4.1B π₀.₅ at reset (95.0% vs. 96.7%).'
            ) : view === 'pareto' ? (
              'Plotting Pose-Jitter SR directly against effective control frequency (log scale) shows π₀.₅ at 25–50 steps (25–49 Hz) dominates both sub-1B VLAs across the reactive-control frontier.'
            ) : view === 'jerk' ? (
              'Mean L2 action jerk decreases monotonically as open-loop horizon increases, while X-VLA’s absolute EE6D representation consistently exhibits 2–3× higher jerk than relative ΔEEF policies.'
            ) : (
              'Hover any marker for exact 95% Wilson CIs, Hz, and jerk, or hover the condition pills above for regime definitions. X-VLA’s native chunk size is H = 30.'
            )}
          </div>
        </div>
      }
      footerNote="Balanced 864-episode horizon sweep: 12 tasks × 3 eps (n = 36 / cell) across {5, 10, 25, 50} (clamped at 30 for X-VLA). Mid-episode jitter nudges the target at t=35 unless the gripper is already in contact (applied on 51/60 SmolVLA, 43/60 SmolVLA-Plus, 48/60 X-VLA, 50/60 π₀.₅)."
    >
      {view === 'timing' && (
        <div className="vla-bridge-subbar" role="group" aria-label="Mid-episode filter">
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

      {(view === 'horizon' || view === 'jerk') && (
        <div className="vla-bridge-subbar" role="group" aria-label="Condition filter">
          <span className="vla-primer-ctrl-label">Condition:</span>
          {CHUNK_COND_META.map((c) => (
            <span
              key={c.id}
              className="vla-bench-pill-wrap"
              onMouseEnter={() => setHoverCond(c.id)}
              onMouseLeave={() => setHoverCond(null)}
            >
              <button
                type="button"
                data-rq3-cond={c.id}
                aria-pressed={condFilter === c.id}
                title={c.desc}
                className={`vla-primer-pill ${condFilter === c.id ? 'is-active' : ''}`}
                onFocus={() => setHoverCond(c.id)}
                onBlur={() => setHoverCond(null)}
                onClick={() => setCondFilter(c.id)}
              >
                {c.label}
              </button>
              {hoverCond === c.id && (
                <div className={`vla-bench-pill-tip ${c.align}`} role="tooltip">
                  <strong>{c.label}</strong>
                  {c.desc}
                </div>
              )}
            </span>
          ))}
        </div>
      )}

      {view === 'timing' ? (
        renderTimingSvg()
      ) : (
        <div className="vla-bench-svg-box">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            role="img"
            aria-label="Action chunking horizon trade-off curves with 95 percent Wilson confidence intervals"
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
              const condList = view === 'pareto' ? ['pose_jitter'] : activeConds;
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
                          {view !== 'jerk' && (
                            <>
                              <line x1={px} y1={yLo} x2={px} y2={yHi} stroke={m.color} strokeWidth="1.35" strokeOpacity={isNom ? 0.45 : 0.82} />
                              <line x1={px - 3} y1={yLo} x2={px + 3} y2={yLo} stroke={m.color} strokeWidth="1.2" strokeOpacity={isNom ? 0.45 : 0.82} />
                              <line x1={px - 3} y1={yHi} x2={px + 3} y2={yHi} stroke={m.color} strokeWidth="1.2" strokeOpacity={isNom ? 0.45 : 0.82} />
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
   Figure 6 (RQ4 · H5) · Cross-Embodiment Transfer & Causal Controls
   ========================================================================== */

export function SmallVlaBenchRq4Transfer() {
  const [taskScope, setTaskScope] = useState('all');
  const [view, setView] = useState('demos'); // 'demos' | 'controls' | 'curves' | 'best'
  const [demoBudget, setDemoBudget] = useState(25);
  const [xMode, setXMode] = useState('wall');
  const [hoverInfo, setHoverInfo] = useState(null);

  const selectedTask = taskScope === 'all' ? 'drawer-open-v3' : taskScope;
  const budgets = [10, 25, 50];

  const renderDemoBarsSvg = (taskId, compact = false) => {
    const W = compact ? 360 : 740;
    const H = compact ? 188 : 254;
    const padL = compact ? 36 : 48;
    const padR = 14;
    const padT = 22;
    const padB = compact ? 30 : 36;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const yAt = (v) => padT + plotH * (1 - Math.max(0, Math.min(100, v)) / 100);
    const groupW = plotW / budgets.length;
    const barW = compact ? 17 : 34;
    const barGap = compact ? 4 : 8;
    const clusterW = MW_MODELS.length * barW + (MW_MODELS.length - 1) * barGap;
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
          aria-label={`Few-shot success rate versus demonstration count on ${tMeta.label}`}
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

          {budgets.map((nd, bi) => {
            const gx0 = padL + bi * groupW + (groupW - clusterW) / 2;
            const gCenter = padL + (bi + 0.5) * groupW;
            return (
              <g key={`b-${nd}`}>
                <text x={gCenter} y={H - 9} textAnchor="middle" fontSize={compact ? '9' : '10.2'} fontWeight="700" fill="var(--text-muted)">
                  N = {nd}
                </text>
                {MW_MODELS.map((m, mi) => {
                  const row = BENCH_TRANSFER_FINAL[taskId][m.id].find((r) => r.nDemos === nd);
                  const bx = gx0 + mi * (barW + barGap);
                  const yTop = yAt(row.sr);
                  const yZero = yAt(0);
                  const yLo = yAt(Math.max(0, row.sr - row.sd));
                  const yHi = yAt(Math.min(100, row.sr + row.sd));
                  const clippedHi = row.sr + row.sd > 100;
                  const lblY = Math.max(11, Math.min(yTop, yHi) - 4);
                  return (
                    <g
                      key={`${taskId}-${m.id}-${nd}`}
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={() =>
                        setHoverInfo({
                          title: `${m.name} · ${tMeta.label} (N = ${nd})`,
                          sr: `${row.sr.toFixed(1)} ± ${row.sd.toFixed(1)}%`,
                          best: `${row.bestSr.toFixed(1)}% (avg step ${row.bestStep})`,
                          wall: `${row.wallMin.toFixed(1)} min pure GPU`,
                        })
                      }
                    >
                      <rect x={bx} y={yTop} width={barW} height={Math.max(1, yZero - yTop)} rx="2.5" fill={m.color} fillOpacity="0.82" />
                      {row.sd > 0 && (
                        <>
                          <line x1={bx + barW / 2} y1={yLo} x2={bx + barW / 2} y2={yHi} stroke="var(--text)" strokeWidth="1.2" />
                          <line x1={bx + barW / 2 - 3} y1={yLo} x2={bx + barW / 2 + 3} y2={yLo} stroke="var(--text)" strokeWidth="1.1" />
                          {!clippedHi ? (
                            <line x1={bx + barW / 2 - 3} y1={yHi} x2={bx + barW / 2 + 3} y2={yHi} stroke="var(--text)" strokeWidth="1.1" />
                          ) : (
                            <text x={bx + barW / 2} y={padT - 2} textAnchor="middle" fontSize="8" fill="var(--text)">
                              ▴
                            </text>
                          )}
                        </>
                      )}
                      {!compact && (
                        <text x={bx + barW / 2} y={lblY} textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
                          {row.sr.toFixed(0)}
                        </text>
                      )}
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

  const renderControlsSplit = () => {
    const W = 360;
    const H = 226;
    const padL = 38;
    const padR = 14;
    const padT = 24;
    const padB = 34;
    const pW = W - padL - padR;
    const pH = H - padT - padB;
    const yAt = (v) => padT + pH * (1 - Math.max(0, Math.min(100, v)) / 100);

    const spTasks = [
      { id: 'drawer-open-v3', label: 'Drawer Open' },
      { id: 'pick-place-v3', label: 'Pick & Place' },
    ];
    const alignConds = [
      { id: 'nominal', label: 'Nom' },
      { id: 'paraphrase', label: 'Para' },
      { id: 'null_prompt', label: 'Null' },
      { id: 'generic_prompt', label: 'Gen' },
      { id: 'color_jitter', label: 'Color' },
      { id: 'mask_state', label: 'State' },
    ];
    const alignData = BENCH_XVLA_CONTROLS.sameDataAlign.MACRO_AVG;

    return (
      <div className="vla-bench-split2">
        {/* Panel A: X-VLA Soft-Prompt Ablation */}
        <div className="vla-bench-mini-panel">
          <div className="vla-primer-panel-head">
            <span>A · X-VLA Soft-Prompt Ablation (N = 25)</span>
            <span style={{ color: 'var(--text-subtle)', fontWeight: 500 }}>3 seeds ± 1 SD</span>
          </div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            role="img"
            aria-label="X-VLA soft prompts enabled versus frozen ablation showing identical transfer on Drawer Open and Pick and Place"
            style={{ touchAction: 'pan-y', display: 'block' }}
            onMouseLeave={() => setHoverInfo(null)}
          >
            {[0, 25, 50, 75, 100].map((v) => (
              <g key={`spy-${v}`}>
                <line x1={padL} y1={yAt(v)} x2={W - padR} y2={yAt(v)} className="sci-grid-line" />
                <text x={padL - 6} y={yAt(v) + 3.2} textAnchor="end" className="sci-tick-label" fontSize="8.3">
                  {v}%
                </text>
              </g>
            ))}
            {spTasks.map((t, ti) => {
              const rec = BENCH_XVLA_CONTROLS.softPrompt[t.id];
              const gW = pW / spTasks.length;
              const bw = 38;
              const gap = 12;
              const gx0 = padL + ti * gW + (gW - (2 * bw + gap)) / 2;
              return (
                <g key={t.id}>
                  <text x={padL + (ti + 0.5) * gW} y={H - 10} textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text-muted)">
                    {t.label}
                  </text>
                  {[
                    { k: 'on', lbl: 'Soft Prompts ON (311M)', d: rec.on, fill: PAL.teal, op: 0.88, dash: false },
                    { k: 'off', lbl: 'Soft Prompts OFF (310M)', d: rec.off, fill: PAL.amber, op: 0.82, dash: true },
                  ].map((b, bi) => {
                    const bx = gx0 + bi * (bw + gap);
                    const yTop = yAt(b.d.sr);
                    const yLo = yAt(Math.max(0, b.d.sr - b.d.sd));
                    const yHi = yAt(Math.min(100, b.d.sr + b.d.sd));
                    return (
                      <g
                        key={`${t.id}-${b.k}`}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() =>
                          setHoverInfo({
                            title: `X-VLA ${b.lbl} · ${t.label}`,
                            sr: `${b.d.sr.toFixed(1)} ± ${b.d.sd.toFixed(1)}%`,
                            best: 'Exact tie (soft prompts not driver)',
                            wall: 'N = 25 demos · 1,000 steps',
                          })
                        }
                      >
                        <rect x={bx} y={yTop} width={bw} height={Math.max(1, yAt(0) - yTop)} rx="2.5" fill={b.fill} fillOpacity={b.op} />
                        <line x1={bx + bw / 2} y1={yLo} x2={bx + bw / 2} y2={yHi} stroke="var(--text)" strokeWidth="1.25" />
                        <text x={bx + bw / 2} y={Math.max(11, Math.min(yTop, yHi) - 4)} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
                          {b.d.sr.toFixed(1)}%
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Panel B: Same-Data 50-Demo Alignment */}
        <div className="vla-bench-mini-panel">
          <div className="vla-primer-panel-head">
            <span>B · Same-Data 50-Demo Alignment (Macro)</span>
            <span style={{ color: 'var(--text-subtle)', fontWeight: 500 }}>X-VLA vs. SmolVLA</span>
          </div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            role="img"
            aria-label="Same-data 50-demo Meta-World alignment comparison between X-VLA and SmolVLA across six probes"
            style={{ touchAction: 'pan-y', display: 'block' }}
            onMouseLeave={() => setHoverInfo(null)}
          >
            {[0, 25, 50, 75, 100].map((v) => (
              <g key={`aly-${v}`}>
                <line x1={padL} y1={yAt(v)} x2={W - padR} y2={yAt(v)} className="sci-grid-line" />
                <text x={padL - 6} y={yAt(v) + 3.2} textAnchor="end" className="sci-tick-label" fontSize="8.3">
                  {v}%
                </text>
              </g>
            ))}
            {alignConds.map((c, ci) => {
              const gW = pW / alignConds.length;
              const bw = 15;
              const gap = 4;
              const gx0 = padL + ci * gW + (gW - (2 * bw + gap)) / 2;
              return (
                <g key={c.id}>
                  <text x={padL + (ci + 0.5) * gW} y={H - 10} textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text-muted)">
                    {c.label}
                  </text>
                  {[
                    { m: 'xvla', name: 'X-VLA', color: PAL.teal },
                    { m: 'smolvla', name: 'SmolVLA', color: PAL.cobalt },
                  ].map((md, mi) => {
                    const d = alignData[md.m][c.id];
                    const bx = gx0 + mi * (bw + gap);
                    const yTop = yAt(d.sr);
                    const yLo = yAt(Math.max(0, d.sr - d.sd));
                    const yHi = yAt(Math.min(100, d.sr + d.sd));
                    return (
                      <g
                        key={`${c.id}-${md.m}`}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() =>
                          setHoverInfo({
                            title: `Same-Data ${md.name} · ${c.label}`,
                            sr: `${d.sr.toFixed(1)} ± ${d.sd.toFixed(1)}%`,
                            best: md.m === 'xvla' ? 'X-VLA LRI = 0.00 · Mask State 60.8%' : 'SmolVLA LRI = 0.56 · Mask State 24.2%',
                            wall: 'Identical 50 demos (1,000 steps)',
                          })
                        }
                      >
                        <rect x={bx} y={yTop} width={bw} height={Math.max(1, yAt(0) - yTop)} rx="2" fill={md.color} fillOpacity="0.84" />
                        <line x1={bx + bw / 2} y1={yLo} x2={bx + bw / 2} y2={yHi} stroke="var(--text)" strokeWidth="1.1" />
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
      title="Figure 6 · Cross-Embodiment Transfer &amp; Causal Controls"
      subtitle="Franka 7-DoF → Sawyer 4-DoF (144/144 runs at 1,000 steps; 3-seed mean ± 1 SD) + X-VLA soft-prompt & same-data alignment controls."
      takeaway="X-VLA leads transfer (53.5% macro vs. ACT 35.8%, SmolVLA 31.2%, Diffusion 14.0%) despite ranking worst on LIBERO jitter/occlusion—and freezing its soft prompts yields an exact tie (86.7% / 45.0%), isolating the gain to pretrained representations & its 310M policy transformer."
      tabs={[
        { id: 'demos', label: 'SR vs. Demos (N)' },
        { id: 'controls', label: 'Causal Controls (H5)' },
        { id: 'curves', label: 'Training Curves' },
        { id: 'best', label: 'Final vs. Best Ckpt' },
      ]}
      activeTab={view}
      onTabChange={(v) => {
        setView(v);
        setHoverInfo(null);
      }}
      legend={
        view === 'controls'
          ? [
              { label: 'X-VLA (Soft Prompts ON)', color: PAL.teal },
              { label: 'X-VLA (Soft Prompts OFF)', color: PAL.amber, dashed: true },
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
                  3-seed SR: <strong>{hoverInfo.sr}</strong>
                </span>
                <span className="sci-readout-pill">
                  <strong>{hoverInfo.best}</strong>
                </span>
                <span className="sci-readout-pill">{hoverInfo.wall}</span>
              </>
            ) : view === 'controls' ? (
              <>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.amber }}>Soft Prompts OFF:</strong> Drawer <strong>86.7%</strong> (vs 85.0%) · Pick-Place <strong>45.0%</strong> (exact tie!)
                </span>
                <span className="sci-readout-pill">
                  <strong style={{ color: PAL.teal }}>Same-Data X-VLA:</strong> LRI <strong>0.00</strong> (60% nom = 60% null) · Mask State <strong>60.8%</strong>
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
            {view === 'controls'
              ? 'Left: freezing X-VLA’s 0.98M soft prompts yields identical transfer. Right: on identical 50 Meta-World demos, X-VLA still exhibits macro language bypass (LRI = 0.00) yet retains 60.8% on Mask State under relative 4-DoF deltas — showing its 0.0% LIBERO collapse reflects its LIBERO/EE6D checkpoint rather than a universal architectural limit.'
              : view === 'best'
              ? 'Rose “/ Best” values flag checkpoint oscillation ≥ 12 pp: Diffusion Policy (constant LR, no EMA) peaks at 55%–60% on Button Press yet drops to 33%–42% by step 1,000.'
              : view === 'curves'
              ? 'Toggle Pure GPU Minutes vs. Gradient Steps to see compute asymmetry: ACT finishes 1,000 steps in 6.8 min vs. 21.9 min for X-VLA (3.2× slower on M4 Pro MPS).'
              : 'All 48 (task, model, budget) cells average 3 seeds (42, 142, 242) × 20 held-out rollouts, dropping Meta-World’s 39-D oracle environment_state.'}
          </div>
        </div>
      }
      footerNote="Complete 144/144 in-house runs on lerobot/metaworld_mt50 (single 480×480 corner2 RGB + 4-D proprioception). Switching from 7-DoF dual-camera Franka to 4-DoF single-camera Sawyer requires re-fitting 4-D projections, so curves track adaptation from step 250 → 1,000. Error bars show 3-seed ±1 SD; ▴ marks upper SD > 100%."
    >
      <div className="vla-bench-panel-strip" style={{ marginTop: 0, marginBottom: '0.55rem' }}>
        <span className="vla-wiring-spec-chip">
          <span>Embodiment Shift:</span> <strong>Franka 7-DoF (2 cams) → Sawyer 4-DoF (1 cam, 4-D heads re-fitted)</strong>
        </span>
        <span className="vla-wiring-spec-chip">
          <span>Pretrained Base (frozen VLM):</span> <strong>SmolVLA · X-VLA</strong>
        </span>
        <span className="vla-wiring-spec-chip">
          <span>From Scratch Controls:</span> <strong>ACT · Diffusion</strong>
        </span>
        <span className="vla-wiring-spec-chip">
          <span>π₀.₅ (4.1B):</span> <strong>Eval-only (LIBERO)</strong>
        </span>
      </div>

      {view !== 'controls' && (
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

      {view === 'controls' ? (
        renderControlsSplit()
      ) : view === 'demos' ? (
        taskScope === 'all' ? (
          <div className="vla-bench-mw-grid">{MW_TASKS.map((t) => renderDemoBarsSvg(t.id, true))}</div>
        ) : (
          renderDemoBarsSvg(taskScope, false)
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
  { id: 'libero_spatial', label: 'Spatial' },
  { id: 'libero_object', label: 'Object' },
  { id: 'libero_goal', label: 'Goal' },
  { id: 'libero_10', label: 'Long' },
  { id: 'overall', label: 'Overall' },
];

export function SmallVlaBenchRq5Efficiency() {
  const [view, setView] = useState('suites');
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

  const renderSuitesSvg = () => {
    const yAt = (v) => padT + plotH * (1 - (Math.max(50, v) - 50) / 50);
    const groupW = plotW / EFF_GROUPS.length;
    const barW = 26;
    const barGap = 6;
    const clusterW = VLA_MODELS.length * barW + (VLA_MODELS.length - 1) * barGap;

    return (
      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label="Canonical LIBERO per-suite and overall nominal success rates with 95 percent Wilson CIs"
          style={{ touchAction: 'pan-y', display: 'block' }}
          onMouseLeave={() => setHoverKey(null)}
        >
          {[50, 60, 70, 80, 90, 100].map((v) => {
            const yy = yAt(v);
            return (
              <g key={`ey-${v}`}>
                <line x1={padL} y1={yy} x2={W - padR} y2={yy} className="sci-grid-line" />
                <text x={padL - 8} y={yy + 3.5} textAnchor="end" className="sci-tick-label">
                  {v}%
                </text>
              </g>
            );
          })}
          {EFF_GROUPS.map((g, gi) => {
            const gx0 = padL + gi * groupW + (groupW - clusterW) / 2;
            const gCenter = padL + (gi + 0.5) * groupW;
            const isOver = g.id === 'overall';
            return (
              <g key={g.id}>
                {isOver && (
                  <rect
                    x={padL + gi * groupW + 4}
                    y={padT - 4}
                    width={groupW - 8}
                    height={plotH + 8}
                    rx="4"
                    fill="var(--accent)"
                    fillOpacity="0.06"
                  />
                )}
                <text
                  x={gCenter}
                  y={H - 12}
                  textAnchor="middle"
                  fontSize="10.2"
                  fontWeight={isOver ? '800' : '700'}
                  fill={isOver ? 'var(--text)' : 'var(--text-muted)'}
                >
                  {g.label}
                </text>
                {VLA_MODELS.map((m, mi) => {
                  const d = getCell(m.id, g.id);
                  const bx = gx0 + mi * (barW + barGap);
                  const yTop = yAt(d.sr);
                  const yBase = yAt(50);
                  const yLo = yAt(Math.max(50, d.ciLo));
                  const yHi = yAt(Math.min(100, d.ciHi));
                  const lblY = Math.max(12, Math.min(yTop, yHi) - 5);
                  const k = `${g.id}:${m.id}`;
                  const isHov = hoverKey === k;
                  return (
                    <g
                      key={k}
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={() => setHoverKey(k)}
                      onClick={() => setHoverKey(k)}
                    >
                      <rect x={bx} y={yTop} width={barW} height={Math.max(1, yBase - yTop)} rx="2.5" fill={m.color} fillOpacity={isHov ? 0.96 : 0.8} />
                      <line x1={bx + barW / 2} y1={yLo} x2={bx + barW / 2} y2={yHi} stroke="var(--text)" strokeWidth="1.35" />
                      <line x1={bx + barW / 2 - 3.5} y1={yLo} x2={bx + barW / 2 + 3.5} y2={yLo} stroke="var(--text)" strokeWidth="1.2" />
                      <line x1={bx + barW / 2 - 3.5} y1={yHi} x2={bx + barW / 2 + 3.5} y2={yHi} stroke="var(--text)" strokeWidth="1.2" />
                      <text x={bx + barW / 2} y={lblY} textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
                        {d.sr.toFixed(1)}
                      </text>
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
      takeaway="Nominally, X-VLA leads at 97.8% (57.3 Hz, 3.28 GB), π₀.₅ reaches 96.6% (9.7 Hz, 8.73 GB), and SmolVLA runs in just 0.86 GB / 183.6 ms per chunk (84.6%, lagging primarily on long-horizon LIBERO-10 at 71.5%)."
      tabs={[
        { id: 'suites', label: 'Per-Suite Accuracy' },
        { id: 'pareto', label: 'Pareto: SR vs. Hz' },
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
            Y-axis zooms to 50%–100% on Per-Suite Accuracy to separate tight nominal intervals cleanly; all error bars are exact 95% Wilson binomial CIs (n = 200 per suite, n = 800 overall).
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
      {view === 'suites' ? renderSuitesSvg() : view === 'pareto' ? renderParetoSvg() : renderTable()}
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
