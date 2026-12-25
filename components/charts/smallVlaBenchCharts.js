'use client';

import React, { useRef, useState } from 'react';
import {
  BENCH_CF_DATA,
  BENCH_CHUNKING_DATA,
  BENCH_EFFICIENCY_DATA,
  BENCH_LANG_DATA,
  BENCH_TRANSFER_CURVES,
  BENCH_TRANSFER_FINAL,
} from './smallVlaBenchData';

/* ==========================================================================
   Part 3 · small-vla-bench Interactive Empirical Figures (RQ1–RQ5)
   Swiss Editorial palette & theme-safe SVGs matching Part 2 (LeRobot v0.7.1)
   ========================================================================== */

const PAL = {
  cobalt: '#2563eb',
  sky: '#0284c7',
  teal: '#0d9488',
  emerald: '#059669',
  amber: '#d97706',
  orange: '#ea580c',
  rose: '#e11d48',
  violet: '#7c3aed',
  slate: '#64748b',
};

const VLA_MODELS = [
  { id: 'smolvla', name: 'SmolVLA', short: 'SmolVLA', params: '450M', color: PAL.cobalt },
  { id: 'xvla', name: 'X-VLA', short: 'X-VLA', params: '880M', color: PAL.teal },
  { id: 'pi05', name: 'π₀.₅', short: 'π₀.₅', params: '4.1B', color: PAL.violet },
];

const MW_MODELS = [
  { id: 'act', name: 'ACT', short: 'ACT', params: '51.6M', color: PAL.slate },
  { id: 'diffusion', name: 'Diffusion', short: 'Diffusion', params: '262.8M', color: PAL.orange },
  { id: 'smolvla', name: 'SmolVLA', short: 'SmolVLA', params: '99.9M tr.', color: PAL.cobalt },
  { id: 'xvla', name: 'X-VLA', short: 'X-VLA', params: '311.0M tr.', color: PAL.teal },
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

function BenchCard({
  chartId,
  title,
  subtitle,
  takeaway,
  tabs,
  activeTab,
  onTabChange,
  legend,
  children,
  readout,
  footerNote,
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
   Figure 1 · Nominal vs. Stress-Test Collapse + Side-by-Side Rollout Player
   ========================================================================== */

const ROLLOUT_CONTRASTS = [
  {
    id: 'swap',
    probeId: 'swapped_target',
    label: 'Swapped Target',
    tag: 'Habit vs. Compliance · LIBERO-10 t2',
    prompt: '“turn on the stove and put the frypan on it”',
    nominalTask: 'turn on the stove and put the moka pot on it',
    note: 'Overall swapped-target compliance is only 39.2%–56.7% (graph above). On LIBERO-10, π₀.₅ replays its habitual moka-pot trajectory 63.3% of the time (27.5% overall), while X-VLA obeys and lifts the frypan (66.7% compliant, 0.0% habitual).',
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
    id: 'simp',
    probeId: 'remove_distractors',
    label: 'Remove Clutter',
    tag: 'Simplification Paradox · LIBERO-Object t3',
    prompt: '“pick up the bbq sauce and place it in the basket”',
    nominalTask: 'Same prompt · all 5 distractor groceries removed',
    note: 'Removing irrelevant background objects drops SmolVLA by −30.0 pp (91.7% → 61.7%) — a robotic HackAtari Simplification Paradox — whereas π₀.₅ solves the simplified table cleanly (98.3%).',
    left: {
      model: 'SmolVLA (450M)',
      color: PAL.cobalt,
      badge: 'Fails on Simpler Scene ✕',
      badgeTone: 'rose',
      src: '/videos/small-vla-bench/simp_smolvla.mp4',
    },
    right: {
      model: 'π₀.₅ (4.1B)',
      color: PAL.violet,
      badge: 'Succeeds Cleanly ✓',
      badgeTone: 'emerald',
      src: '/videos/small-vla-bench/simp_pi05.mp4',
    },
  },
  {
    id: 'jitter',
    probeId: 'pose_jitter',
    label: 'Pose Jitter (±4 cm)',
    tag: 'Spatial Brittleness · LIBERO-10 t2',
    prompt: '“turn on the stove and put the moka pot on it”',
    nominalTask: 'Moka pot displaced 3–5 cm horizontally before reset settles',
    note: 'Under a 3–5 cm spawn shift, X-VLA (absolute EE6D poses, 30-step open-loop chunk) misses the shifted pot and drops −66.7 pp (31.7%), while π₀.₅ adapts cleanly (96.7%).',
    left: {
      model: 'X-VLA (880M)',
      color: PAL.teal,
      badge: 'Misses Shifted Pot ✕',
      badgeTone: 'rose',
      src: '/videos/small-vla-bench/jitter_xvla.mp4',
    },
    right: {
      model: 'π₀.₅ (4.1B)',
      color: PAL.violet,
      badge: 'Adapts & Succeeds ✓',
      badgeTone: 'emerald',
      src: '/videos/small-vla-bench/jitter_pi05.mp4',
    },
  },
  {
    id: 'null',
    probeId: 'null_prompt',
    label: 'Empty Prompt “”',
    tag: 'Visual Shortcut · LIBERO-10 t2',
    prompt: '"" (empty string · 0 text tokens)',
    nominalTask: 'turn on the stove and put the moka pot on it',
    note: 'With zero language tokens, π₀.₅ still turns on the stove and places the moka pot (60.0% overall; 86.7% on LIBERO-10), while SmolVLA stalls immediately (0.8% overall).',
    left: {
      model: 'π₀.₅ (4.1B)',
      color: PAL.violet,
      badge: 'Solved w/ “” (Shortcut)',
      badgeTone: 'amber',
      src: '/videos/small-vla-bench/null_pi05.mp4',
    },
    right: {
      model: 'SmolVLA (450M)',
      color: PAL.cobalt,
      badge: 'Failed w/ “”',
      badgeTone: 'rose',
      src: '/videos/small-vla-bench/null_smolvla.mp4',
    },
  },
];

const FIG1_PROBES = [
  { id: 'nominal', label: 'Nominal\n(40 tasks)', src: 'eff', x: 84, shortcut: false, contrastId: null },
  { id: 'paraphrase', label: 'Paraphrase\n(n = 120)', src: 'lang', x: 198, shortcut: false, contrastId: null },
  { id: 'swapped_target', label: 'Swapped Target\n(n = 120 · new)', src: 'swap', x: 312, shortcut: false, contrastId: 'swap' },
  { id: 'remove_distractors', label: 'No Clutter\n(n = 60)', src: 'cf', x: 426, shortcut: false, contrastId: 'simp' },
  { id: 'pose_jitter', label: 'Pose Jitter\n(n = 60)', src: 'cf', x: 540, shortcut: false, contrastId: 'jitter' },
  { id: 'null_prompt', label: 'Empty “”\n(n = 120 · old)', src: 'lang', x: 657, shortcut: true, contrastId: 'null' },
];

export function SmallVlaBenchFig1() {
  const [contrastId, setContrastId] = useState('swap');
  const [hoverProbe, setHoverProbe] = useState(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const [bothPlaying, setBothPlaying] = useState(false);

  const contrast = ROLLOUT_CONTRASTS.find((c) => c.id === contrastId) || ROLLOUT_CONTRASTS[0];

  const getProbeStat = (probe, mId) => {
    if (probe.src === 'eff') {
      const o = BENCH_EFFICIENCY_DATA.overall[mId];
      return { sr: o.sr, lo: o.ciLo, hi: o.ciHi };
    }
    if (probe.src === 'swap') {
      const d = BENCH_LANG_DATA.all[mId].swapped_target;
      return {
        sr: d.swapOk,
        lo: d.swapOkLo,
        hi: d.swapOkHi,
        habit: d.origHabit,
        habitLo: d.origHabitLo,
        habitHi: d.origHabitHi,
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

  // Slope SVG coordinates
  const W = 740;
  const H = 228;
  const padL = 48;
  const padR = 24;
  const padT = 30;
  const padB = 42;
  const plotH = H - padT - padB;
  const dividerX = 598;
  const yAt = (v) => padT + plotH * (1 - v / 100);
  const xOff = { smolvla: -10, xvla: 0, pi05: 10 };

  const activeProbeId = hoverProbe || contrast.probeId;
  const activeProbe = FIG1_PROBES.find((p) => p.id === activeProbeId) || FIG1_PROBES[2];
  const isHoveringNonVideo = Boolean(hoverProbe && hoverProbe !== contrast.probeId);

  // De-overlapped numeric callouts for the active probe column
  const activeCallouts = (() => {
    const isShort = activeProbe.shortcut;
    const items = VLA_MODELS.map((m) => {
      const s = getProbeStat(activeProbe, m.id);
      return {
        m,
        s,
        rawY: yAt(s.sr),
        dotX: activeProbe.x + xOff[m.id],
        lx: isShort ? activeProbe.x - 18 : activeProbe.x + 18,
        anchor: isShort ? 'end' : 'start',
      };
    }).sort((a, b) => a.rawY - b.rawY);
    const minGap = 13;
    for (let i = 0; i < items.length; i += 1) {
      items[i].ly = Math.max(padT + 6, items[i].rawY);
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

  const instructedProbes = FIG1_PROBES.filter((p) => !p.shortcut);

  return (
    <BenchCard
      chartId="small-vla-bench-fig1"
      title="Figure 1 · Nominal Accuracy Masks Shortcuts &amp; Brittleness"
      subtitle="Top: nominal accuracy (84.6%–97.8%) vs. five stress-test probes (±95% Wilson CIs); click a column or contrast below to sync. Bottom: dual-camera rollouts on Apple M4 Pro."
      takeaway="Near-ceiling nominal scores (84.6%–97.8%) hide three distinct failure modes: empty-prompt and habitual shortcuts (π₀.₅), paraphrase & simplification collapse (SmolVLA), and spatial pose-jitter brittleness (X-VLA)."
      legend={VLA_MODELS.map((m) => ({ label: `${m.name} (${m.params})`, color: m.color }))}
      readout={
        <div>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              <strong>{activeProbe.label.replace('\n', ' ')}</strong>
            </span>
            {VLA_MODELS.map((m) => {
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
                Showing 95% Wilson binomial intervals across <strong>{activeProbe.label.replace('\n', ' ')}</strong>. Click{' '}
                <strong>Swapped Target</strong>, <strong>No Clutter</strong>, <strong>Pose Jitter</strong>, or{' '}
                <strong>Empty “”</strong> to sync the rollout pair below.
              </>
            ) : (
              <>
                <strong>{contrast.tag}</strong> · Prompt: <code>{contrast.prompt}</code> — {contrast.note}
              </>
            )}
          </div>
        </div>
      }
      footerNote="Left zone plots instructed-task success rate (↑ better; Swapped Target plots compliant execution of the new object, with habitual old-object rates in the readout). Right zone plots empty-prompt shortcut completion (↓ better). Rollouts are native 512×256 dual-camera H.264 recordings where every model succeeds nominally on ep0."
    >
      {/* Part A: Nominal vs Stress-Test Slope Strip */}
      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label="Nominal versus five stress-test probe success rates including swapped target compliance and empty-prompt shortcut completion with 95 percent Wilson confidence intervals"
          style={{ touchAction: 'pan-y', display: 'block' }}
          onMouseLeave={() => setHoverProbe(null)}
        >
          {/* Subtle tinted zone for Empty-Prompt Shortcut (inverted polarity) */}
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
            x={312}
            y={14}
            textAnchor="middle"
            fontSize="8.4"
            fontWeight="700"
            letterSpacing="0.06em"
            fill="var(--text-subtle)"
          >
            INSTRUCTED TASK SUCCESS (↑ BETTER)
          </text>
          <text
            x={657}
            y={14}
            textAnchor="middle"
            fontSize="8.4"
            fontWeight="700"
            letterSpacing="0.05em"
            fill={PAL.rose}
          >
            SHORTCUT (↓ BETTER)
          </text>

          {[0, 25, 50, 75, 100].map((v) => {
            const yy = yAt(v);
            return (
              <g key={`g-${v}`}>
                <line x1={padL} y1={yy} x2={W - padR} y2={yy} className="sci-grid-line" />
                <text x={padL - 8} y={yy + 3.5} textAnchor="end" className="sci-tick-label">
                  {v}%
                </text>
              </g>
            );
          })}

          {/* Hover / active column highlight */}
          {FIG1_PROBES.map((probe) => {
            const cx = probe.x;
            const isAct = activeProbe.id === probe.id;
            const colW = 94;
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
                    fontSize={li === 0 ? '9.6' : '8.2'}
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

          {/* Connecting lines across the 5 instructed-task columns (higher = better) */}
          {VLA_MODELS.map((m) => {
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
                strokeWidth="2"
                strokeOpacity="0.6"
              />
            );
          })}

          {/* Points + 95% Wilson CI whiskers */}
          {FIG1_PROBES.map((p) => {
            const isAct = activeProbe.id === p.id;
            return VLA_MODELS.map((m) => {
              const s = getProbeStat(p, m.id);
              const cx = p.x + xOff[m.id];
              const cy = yAt(s.sr);
              const yLo = yAt(s.lo);
              const yHi = yAt(s.hi);
              return (
                <g key={`pt-${p.id}-${m.id}`} style={{ pointerEvents: 'none' }}>
                  <line x1={cx} y1={yLo} x2={cx} y2={yHi} stroke={m.color} strokeWidth={isAct ? '1.8' : '1.4'} />
                  <line x1={cx - 3.5} y1={yLo} x2={cx + 3.5} y2={yLo} stroke={m.color} strokeWidth="1.4" />
                  <line x1={cx - 3.5} y1={yHi} x2={cx + 3.5} y2={yHi} stroke={m.color} strokeWidth="1.4" />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isAct ? '4.8' : '4.0'}
                    fill={m.color}
                    stroke="var(--bg-elevated)"
                    strokeWidth="1.4"
                  />
                </g>
              );
            });
          })}

          {/* Exact numeric callout labels for the active / hovered probe */}
          {activeCallouts.map((it) => (
            <g key={`lbl-${activeProbe.id}-${it.m.id}`} style={{ pointerEvents: 'none' }}>
              {Math.abs(it.ly - it.rawY) > 2 && (
                <line
                  x1={it.dotX + (activeProbe.shortcut ? -5 : 5)}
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
                y={it.ly + 3.2}
                textAnchor={it.anchor}
                fontSize="9.2"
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

      {/* Part B: Curated Side-by-Side Rollout Video Switcher */}
      <div className="vla-bench-vid-wrap">
        <div className="vla-bench-vid-bar" role="group" aria-label="Select rollout contrast">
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
   Figure 2 · Unified Local Evaluation & Transfer Protocol (Method Diagram)
   ========================================================================== */

const PROTOCOL_STAGES = [
  {
    id: 'lang',
    num: '01',
    title: 'Language Grounding',
    sub: 'Blog RQ1 · n = 120 / cond',
    color: PAL.amber,
    detail:
      '12 stratified multi-object LIBERO tasks (3 per suite) × 10 episodes across nominal, paraphrase, empty prompt (“”), and swapped-target prompts. Evaluates paired ΔSR, Language Reliance Index (LRI), and MuJoCo-verified compliance vs. habitual execution.',
    specs: ['3 prompt edits', '95% Wilson & bootstrap CIs', '12 tasks × 10 eps'],
  },
  {
    id: 'cf',
    num: '02',
    title: '7 Scene Counterfactuals',
    sub: 'Blog RQ2 · n = 60 / cond',
    color: PAL.rose,
    detail:
      'Same 12 LIBERO tasks × 5 episodes under 7 causal interventions: camera zeroing (mask_wrist, mask_agentview), photometric color_jitter, MuJoCo geom target_recolor, remove_distractors (Simplification Paradox), robosuite XML add_distractor, and ±4 cm pose_jitter.',
    specs: ['7 MuJoCo / RGB edits', 'Matched nominal pairs', '12 tasks × 5 eps'],
  },
  {
    id: 'chunk',
    num: '03',
    title: 'Chunk-Horizon Sweep',
    sub: 'Blog RQ3 · 864 episodes',
    color: PAL.teal,
    detail:
      'Sweeps open-loop execution horizon (5, 10, 25, 30/50 steps) on both nominal and pose-jittered scenes across all 12 tasks × 3 episodes (n = 36 / cell), jointly logging success rate, effective control Hz, and mean L2 action jerk.',
    specs: ['4 horizons × 2 regimes', '864 balanced eps', 'SR · Hz · L2 jerk'],
  },
  {
    id: 'transfer',
    num: '04',
    title: 'Sawyer Few-Shot Transfer',
    sub: 'Blog RQ4 · 144 runs',
    color: PAL.violet,
    detail:
      'Adapts ACT (51.6M), Diffusion (262.8M), frozen-VLM SmolVLA (99.9M trainable), and frozen-VLM soft-prompt X-VLA (311.0M trainable) to 4 Meta-World v3 tasks across nested budgets (10 ⊂ 25 ⊂ 50 demos), 3 seeds, 1,000 steps, and 20 eval eps/checkpoint.',
    specs: ['4 tasks × 4 models', '3 seeds × 3 budgets', '144/144 complete'],
  },
  {
    id: 'eff',
    num: '05',
    title: 'Canonical Efficiency',
    sub: 'Blog RQ5 · n = 800 / model',
    color: PAL.cobalt,
    detail:
      'Full canonical LIBERO across all 4 suites × 10 tasks × 20 episodes (2,400 rollouts total) on one Apple M4 Pro (20-core integrated GPU, 48 GB unified RAM, PyTorch 2.15.0 MPS), verified against CPU parity (step-0 max Δ ≤ 3.51×10⁻³).',
    specs: ['40 tasks × 20 eps', 'Apple M4 Pro MPS', 'Median [p25, p75] ms'],
  },
];

export function SmallVlaBenchProtocol() {
  const [stageId, setStageId] = useState('lang');
  const active = PROTOCOL_STAGES.find((s) => s.id === stageId) || PROTOCOL_STAGES[0];

  return (
    <BenchCard
      chartId="small-vla-bench-protocol"
      title="Figure 2 · Unified Local Evaluation &amp; Transfer Protocol"
      subtitle="Click any evaluation stage to inspect the exact task scope, perturbation hook, episode count, and uncertainty estimator inside small-vla-bench."
      takeaway="One unified LeRobot v0.7.1 harness runs all five evaluations locally on an Apple M4 Pro (20-core MPS GPU, 48 GB unified memory) with verified CPU-vs-MPS numerical parity."
      readout={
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
      }
      footerNote="Hardware instantiation: MacBook Pro (Apple M4 Pro, 14-core CPU, 20-core integrated GPU, 48 GB unified RAM, macOS 26.7.3) running PyTorch 2.15.0 MPS with MUJOCO_GL=cgl (LIBERO) and glfw (Meta-World)."
    >
      <div className="vla-bench-proto-grid" role="group" aria-label="Benchmark protocol stages">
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

      {/* Compact model panel + parity bar */}
      <div className="vla-bench-panel-strip">
        <span className="vla-wiring-spec-chip">
          <span>VLAs:</span> <strong>SmolVLA (450.0M) · X-VLA (879.5M) · π₀.₅ (4.1B BF16)</strong>
        </span>
        <span className="vla-wiring-spec-chip">
          <span>Scratch Controls:</span> <strong>ACT (51.6M) · Diffusion (262.8M)</strong>
        </span>
        <span className="vla-wiring-spec-chip">
          <span>MPS Parity:</span> <strong>step-0 max Δ ≤ 3.51×10⁻³</strong>
        </span>
      </div>
    </BenchCard>
  );
}

/* ==========================================================================
   Figure 3 (Blog RQ1 ← Repo RQ2) · Language Grounding & Shortcuts
   ========================================================================== */

export function SmallVlaBenchRq1Language() {
  const [scope, setScope] = useState('all');
  const [view, setView] = useState('sr'); // 'sr' | 'swap'
  const [hoverKey, setHoverKey] = useState(null);
  const [hoverGroup, setHoverGroup] = useState(null);

  const scopeData = BENCH_LANG_DATA[scope];
  const nPerCond = scope === 'all' ? 120 : 30;
  const scopeMeta = SUITE_SCOPES.find((s) => s.id === scope) || SUITE_SCOPES[0];

  // View 1: Nominal, Paraphrase, Empty ""
  const srGroups = [
    {
      id: 'nominal',
      label: 'Nominal',
      desc: 'Unmodified official LIBERO instruction across the 12 multi-object scenes (matched baseline).',
    },
    {
      id: 'paraphrase',
      label: 'Paraphrase',
      desc: 'Semantically equivalent rephrasing of the same goal (e.g., “dark bowl” for “black bowl”) testing lexical generalization.',
    },
    {
      id: 'null_prompt',
      label: 'Empty Prompt “”',
      desc: 'Empty string (“”, zero text tokens). High success here exposes visual or initial-state shortcuts rather than language grounding.',
    },
  ];

  // View 2: Swapped compliance vs. habitual vs. touched
  const swapMetrics = [
    {
      id: 'swapOk',
      lo: 'swapOkLo',
      hi: 'swapOkHi',
      label: 'Swapped Compliance ✓',
      desc: 'Prompt names a different valid object already on the table; counts episodes where the robot actually completes the newly requested task (↑ better).',
    },
    {
      id: 'origHabit',
      lo: 'origHabitLo',
      hi: 'origHabitHi',
      label: 'Habitual Orig. Task ✕',
      desc: 'Under a swapped prompt, counts episodes where the robot ignores the new text and still completes the old unrequested LIBERO task (↓ better).',
    },
    {
      id: 'touch',
      lo: 'touchLo',
      hi: 'touchHi',
      label: 'Touched New Target',
      desc: 'MuJoCo-verified physical gripper contact with the newly requested object, capturing partial grounding even when the full placement fails.',
    },
  ];

  const W = 740;
  const H = 272;
  const padL = 48;
  const padR = 20;
  const padT = 26;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const yAt = (v) => padT + plotH * (1 - v / 100);

  const groups = view === 'sr' ? srGroups : swapMetrics;
  const groupW = plotW / groups.length;
  const barW = 42;
  const barGap = 12;
  const clusterW = VLA_MODELS.length * barW + (VLA_MODELS.length - 1) * barGap;

  const activeGroupMeta = hoverGroup ? groups.find((x) => x.id === hoverGroup) : null;
  const activeGroupIdx = activeGroupMeta ? groups.findIndex((x) => x.id === activeGroupMeta.id) : -1;

  const hoverInfo = (() => {
    if (!hoverKey) return null;
    const [gid, mid] = hoverKey.split(':');
    const m = VLA_MODELS.find((x) => x.id === mid);
    if (view === 'sr') {
      const d = scopeData[mid][gid];
      const g = srGroups.find((x) => x.id === gid);
      return {
        title: `${m.name} · ${g.label} (${scopeMeta.label})`,
        val: `${d.sr.toFixed(1)}% [${d.ciLo.toFixed(1)}, ${d.ciHi.toFixed(1)}]`,
        extra:
          d.dSr != null
            ? `Paired ΔSR = ${d.dSr > 0 ? '+' : ''}${d.dSr.toFixed(1)} pp [${d.dLo.toFixed(1)}, ${d.dHi.toFixed(1)}]`
            : `n = ${d.n} episodes`,
        desc: g.desc,
      };
    }
    const d = scopeData[mid].swapped_target;
    const g = swapMetrics.find((x) => x.id === gid);
    return {
      title: `${m.name} · ${g.label} (${scopeMeta.label})`,
      val: `${d[g.id].toFixed(1)}% [${d[g.lo].toFixed(1)}, ${d[g.hi].toFixed(1)}]`,
      extra: `n = ${d.n} swapped-target episodes`,
      desc: g.desc,
    };
  })();

  return (
    <BenchCard
      chartId="small-vla-bench-rq1-language"
      title="Figure 3 · Language Grounding, Shortcuts &amp; Habitual Execution"
      subtitle={`LIBERO 12-task subset (${scopeMeta.label}: n = ${nPerCond} / condition; 95% Wilson CIs & paired bootstrap LRI). Hover any x-axis label for task/metric details.`}
      takeaway="Scale boosts paraphrase robustness (74.2% π₀.₅ vs. 17.5% SmolVLA) yet drives up empty-prompt visual shortcutting (LRI drops from 0.991 to 0.390) and habitual execution on long-horizon swaps (π₀.₅ 63.3% vs. X-VLA 0.0%)."
      tabs={[
        { id: 'sr', label: 'Success Rate & LRI' },
        { id: 'swap', label: 'Swapped Compliance vs. Habit' },
      ]}
      activeTab={view}
      onTabChange={(v) => {
        setView(v);
        setHoverKey(null);
        setHoverGroup(null);
      }}
      legend={VLA_MODELS.map((m) => ({ label: `${m.name} (${m.params})`, color: m.color }))}
      readout={
        <div>
          <div className="sci-readout-pills">
            {hoverInfo ? (
              <>
                <span className="sci-readout-pill">
                  <strong>{hoverInfo.title}</strong>
                </span>
                <span className="sci-readout-pill">
                  Rate: <strong>{hoverInfo.val}</strong>
                </span>
                <span className="sci-readout-pill">{hoverInfo.extra}</span>
              </>
            ) : activeGroupMeta ? (
              <>
                <span className="sci-readout-pill">
                  <strong>{activeGroupMeta.label}</strong> ({scopeMeta.short})
                </span>
                {VLA_MODELS.map((m) => {
                  const raw = view === 'sr' ? scopeData[m.id][activeGroupMeta.id] : scopeData[m.id].swapped_target;
                  const val = view === 'sr' ? raw.sr : raw[activeGroupMeta.id];
                  return (
                    <span key={m.id} className="sci-readout-pill">
                      <strong style={{ color: m.color }}>{m.name}</strong>: <strong>{val.toFixed(1)}%</strong>
                    </span>
                  );
                })}
              </>
            ) : (
              VLA_MODELS.map((m) => {
                const nl = scopeData[m.id].null_prompt;
                const sw = scopeData[m.id].swapped_target;
                return (
                  <span key={m.id} className="sci-readout-pill">
                    <strong style={{ color: m.color }}>{m.name}</strong>:{' '}
                    {view === 'sr'
                      ? `LRI ${nl.lri.toFixed(3)} [${nl.lriLo.toFixed(3)}, ${nl.lriHi.toFixed(3)}]`
                      : `Swap ${sw.swapOk.toFixed(1)}% · Habit ${sw.origHabit.toFixed(1)}%`}
                  </span>
                );
              })
            )}
          </div>
          <div className="sci-readout-region">
            {activeGroupMeta ? (
              <>
                <strong>{activeGroupMeta.label}:</strong> {activeGroupMeta.desc}
              </>
            ) : hoverInfo ? (
              <>
                <strong>{hoverInfo.title}:</strong> {hoverInfo.desc}
              </>
            ) : view === 'sr' ? (
              <>
                Language Reliance Index{' '}
                <i>LRI</i> = (SR<sub>nom</sub> − SR<sub>null</sub>) / SR<sub>nom</sub> approaches 1.0 when removing text
                collapses performance and 0.0 when the model solves the task purely from pixels. Hover any x-axis label for
                probe definitions.
              </>
            ) : (
              'On swapped_target prompts, an aligned policy completes the newly requested valid object (Swapped Compliance) rather than replaying the unrequested nominal task (Habitual Orig. Task). Hover any x-axis label for metric definitions.'
            )}
          </div>
        </div>
      }
      footerNote="All bars show exact 95% Wilson binomial confidence intervals. Nominal baseline combines matched episodes (n = 240 overall; n = 60 per suite); paired ΔSR and LRI match exact (suite, task_id, episode_idx) pairs."
    >
      {/* Broad scope selector above plot */}
      <div className="vla-bridge-subbar" role="group" aria-label="LIBERO suite scope">
        <span className="vla-primer-ctrl-label">Suite scope:</span>
        {SUITE_SCOPES.map((s) => (
          <button
            key={s.id}
            type="button"
            data-rq1-scope={s.id}
            aria-pressed={scope === s.id}
            className={`vla-primer-pill ${scope === s.id ? 'is-active' : ''}`}
            onClick={() => {
              setScope(s.id);
              setHoverKey(null);
              setHoverGroup(null);
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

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
          aria-label="Grouped bar chart with 95 percent Wilson confidence intervals for language grounding probes"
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
                    x={gCenter - 82}
                    y={H - 29}
                    width={164}
                    height={23}
                    rx="3"
                    fill="var(--accent)"
                    fillOpacity={isGrpHov ? 0.12 : 0}
                  />
                  <text
                    x={gCenter}
                    y={H - 13}
                    textAnchor="middle"
                    fontSize="10.4"
                    fontWeight="700"
                    fill={isGrpHov ? 'var(--accent)' : 'var(--text-muted)'}
                  >
                    {g.label} ⓘ
                  </text>
                  <line
                    x1={gCenter - 52}
                    y1={H - 9}
                    x2={gCenter + 52}
                    y2={H - 9}
                    stroke={isGrpHov ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                </g>
                {VLA_MODELS.map((m, mi) => {
                  const raw = view === 'sr' ? scopeData[m.id][g.id] : scopeData[m.id].swapped_target;
                  const val = view === 'sr' ? raw.sr : raw[g.id];
                  const lo = view === 'sr' ? raw.ciLo : raw[g.lo];
                  const hi = view === 'sr' ? raw.ciHi : raw[g.hi];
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
                        fillOpacity={isHov ? 0.96 : 0.78}
                        stroke={isHov ? 'var(--text)' : 'none'}
                        strokeWidth="1.2"
                      />
                      {/* 95% Wilson CI whisker */}
                      <line x1={bx + barW / 2} y1={yLo} x2={bx + barW / 2} y2={yHi} stroke="var(--text)" strokeWidth="1.4" />
                      <line x1={bx + barW / 2 - 4} y1={yLo} x2={bx + barW / 2 + 4} y2={yLo} stroke="var(--text)" strokeWidth="1.3" />
                      <line x1={bx + barW / 2 - 4} y1={yHi} x2={bx + barW / 2 + 4} y2={yHi} stroke="var(--text)" strokeWidth="1.3" />
                      <text
                        x={bx + barW / 2}
                        y={lblY}
                        textAnchor="middle"
                        fontSize="9.3"
                        fontWeight="700"
                        fill={isHov ? m.color : 'var(--text)'}
                      >
                        {val.toFixed(1)}%
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Inline LRI bar strip on View 1 */}
      {view === 'sr' && (
        <div className="vla-bench-lri-strip">
          <div className="vla-bench-lri-head">
            <span>
              Language Reliance Index (<i>LRI</i> = (SR<sub>nom</sub> − SR<sub>null</sub>) / SR<sub>nom</sub>) ·{' '}
              {scopeMeta.label}
            </span>
            <span>0 = pure visual shortcut · 1 = strictly text-dependent</span>
          </div>
          <div className="vla-bench-lri-rows">
            {VLA_MODELS.map((m) => {
              const nl = scopeData[m.id].null_prompt;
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
   Figure 4 (Blog RQ2 ← Repo RQ3) · Counterfactual Robustness Forest Plot
   ========================================================================== */

const CF_ROWS = [
  { id: 'mask_wrist', label: 'Mask Wrist Camera', note: 'Eye-in-hand RGB zeroed — catastrophic for every policy (0.0%–1.7%).' },
  {
    id: 'mask_agentview',
    label: 'Mask 3rd-Person View',
    note: 'Clean three-model staircase: π₀.₅ retains 63.3% (93.3% on Object), SmolVLA 25.0%, X-VLA collapses to 6.7%.',
  },
  {
    id: 'pose_jitter',
    label: 'Pose Jitter (±4 cm)',
    note: 'Clean three-model staircase: π₀.₅ holds at 96.7% (0.0 pp), SmolVLA drops −33.3 pp, X-VLA drops −66.7 pp (31.7%).',
  },
  {
    id: 'remove_distractors',
    label: 'Remove Clutter (Simplif.)',
    note: 'HackAtari Simplification Paradox: removing distractors hurts SmolVLA by −30.0 pp [−45.0, −15.0], while π₀.₅ holds at 98.3%.',
  },
  { id: 'color_jitter', label: 'Lighting / Color Jitter', note: 'Strong photometric robustness across all three VLAs (90.0%–98.3%).' },
  { id: 'target_recolor', label: 'Target Object Recolor', note: 'Solid cyan recoloring barely shifts X-VLA (98.3%), π₀.₅ (98.3%), or SmolVLA (88.3%).' },
  { id: 'add_distractor', label: 'Add Distractor Cube', note: 'Static magenta cube causes virtually zero degradation across all three VLAs (93.3%–100.0%).' },
];

export function SmallVlaBenchRq2Robustness() {
  const [scope, setScope] = useState('all');
  const [hoverRow, setHoverRow] = useState('remove_distractors');

  const scopeData = BENCH_CF_DATA[scope];
  const nPerCond = scope === 'all' ? 60 : 15;
  const scopeMeta = SUITE_SCOPES.find((s) => s.id === scope) || SUITE_SCOPES[0];
  const activeMeta = CF_ROWS.find((r) => r.id === hoverRow) || CF_ROWS[0];

  const W = 740;
  const rowH = 44;
  const padL = 178;
  const padR = 54;
  const padT = 24;
  const padB = 34;
  const H = padT + CF_ROWS.length * rowH + padB;
  const plotW = W - padL - padR;
  const minX = -105;
  const maxX = 20;
  const xAt = (v) => padL + ((Math.max(minX, Math.min(maxX, v)) - minX) / (maxX - minX)) * plotW;
  const yOff = { smolvla: -10, xvla: 0, pi05: 10 };

  return (
    <BenchCard
      chartId="small-vla-bench-rq2-robustness"
      title="Figure 4 · Visual &amp; Spatial Counterfactual Robustness (ΔSR)"
      subtitle={`Paired ΔSR vs. matched nominal (${scopeMeta.label}: n = ${nPerCond} / condition; 95% paired bootstrap CIs).`}
      takeaway="Every policy needs the wrist view (0.0%–1.7% masked), photometric edits barely register, while pose jitter (−66.7 pp X-VLA), 3rd-person masking, and removing clutter (−30.0 pp SmolVLA Simplification Paradox) split the models apart."
      legend={VLA_MODELS.map((m) => ({ label: `${m.name} (${m.params})`, color: m.color }))}
      readout={
        <div>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              <strong>{activeMeta.label}</strong> ({scopeMeta.short}, n = {nPerCond})
            </span>
            {VLA_MODELS.map((m) => {
              const d = scopeData[m.id][activeMeta.id];
              return (
                <span key={m.id} className="sci-readout-pill">
                  <strong style={{ color: m.color }}>{m.name}</strong>: {d.sr.toFixed(1)}% ({d.dSr > 0 ? '+' : ''}
                  {d.dSr.toFixed(1)} pp [{d.dLo.toFixed(1)}, {d.dHi.toFixed(1)}])
                </span>
              );
            })}
          </div>
          <div className="sci-readout-region">{activeMeta.note}</div>
        </div>
      }
      footerNote={
        <>
          Horizontal bars show 95% paired bootstrap confidence intervals of ΔSR = SR<sub>perturbed</sub> − SR<sub>nominal</sub>{' '}
          (in percentage points) matched on identical (suite, task_id, episode_idx) seeds.
        </>
      }
    >
      <div className="vla-bridge-subbar" role="group" aria-label="LIBERO suite scope for counterfactuals">
        <span className="vla-primer-ctrl-label">Suite scope:</span>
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
      </div>

      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label="Horizontal forest plot of paired success rate deltas with 95 percent bootstrap confidence intervals across 7 counterfactual perturbations"
          style={{ touchAction: 'pan-y', display: 'block' }}
        >
          {/* Vertical gridlines */}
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
                <text x={gx} y={H - 12} textAnchor="middle" className="sci-tick-label">
                  {v > 0 ? `+${v}` : v} pp
                </text>
              </g>
            );
          })}

          {/* Rows */}
          {CF_ROWS.map((row, ri) => {
            const cy = padT + (ri + 0.5) * rowH;
            const isAct = hoverRow === row.id;
            const isParadox = row.id === 'remove_distractors';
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
                  fill={isAct ? 'var(--accent)' : isParadox ? PAL.rose : 'transparent'}
                  fillOpacity={isAct ? 0.08 : isParadox ? 0.045 : 0}
                />
                <text
                  x={padL - 12}
                  y={cy + 3.5}
                  textAnchor="end"
                  fontSize="10.2"
                  fontWeight={isAct || isParadox ? '700' : '600'}
                  fill={isParadox ? PAL.rose : isAct ? 'var(--text)' : 'var(--text-muted)'}
                >
                  {row.label}
                </text>

                {VLA_MODELS.map((m) => {
                  const d = scopeData[m.id][row.id];
                  const yy = cy + yOff[m.id];
                  const xPt = xAt(d.dSr);
                  const xLo = xAt(d.dLo);
                  const xHi = xAt(d.dHi);
                  return (
                    <g key={`${row.id}-${m.id}`}>
                      <line x1={xLo} y1={yy} x2={xHi} y2={yy} stroke={m.color} strokeWidth="1.9" />
                      <line x1={xLo} y1={yy - 3} x2={xLo} y2={yy + 3} stroke={m.color} strokeWidth="1.4" />
                      <line x1={xHi} y1={yy - 3} x2={xHi} y2={yy + 3} stroke={m.color} strokeWidth="1.4" />
                      <circle cx={xPt} cy={yy} r="4.1" fill={m.color} stroke="var(--bg-elevated)" strokeWidth="1.2" />
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
    </BenchCard>
  );
}

/* ==========================================================================
   Figure 5 (Blog RQ3 ← Repo RQ4) · Action-Chunking Horizon Sweep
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
  const [view, setView] = useState('horizon'); // 'horizon' | 'pareto' | 'jerk'
  const [condFilter, setCondFilter] = useState('both'); // 'both' | 'nominal' | 'pose_jitter'
  const [hoverCond, setHoverCond] = useState(null);
  const [hoverPt, setHoverPt] = useState(null);

  const hoveredCondMeta = hoverCond ? CHUNK_COND_META.find((c) => c.id === hoverCond) : null;

  const W = 740;
  const H = 278;
  const padL = 54;
  const padR = 30;
  const padT = 22;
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

  return (
    <BenchCard
      chartId="small-vla-bench-rq3-chunking"
      title="Figure 5 · Action-Chunking Horizon: Speed vs. Reactivity"
      subtitle="LIBERO 12-task subset (n = 36 / cell across 3 eps × 12 tasks; 95% Wilson CIs). Dashed = Nominal, Solid = Pose Jitter."
      takeaway="Stretching execution horizon collapses SmolVLA under jitter (63.9% → 19.4%), creates an interior peak at 10 steps for X-VLA (50.0%), and lets π₀.₅ dominate the jitter-vs-Hz frontier up to ~50 Hz (80.6% at 50 steps)."
      tabs={[
        { id: 'horizon', label: 'SR vs. Horizon' },
        { id: 'pareto', label: 'Jitter SR vs. Control Hz' },
        { id: 'jerk', label: 'Trajectory Jerk' },
      ]}
      activeTab={view}
      onTabChange={(v) => {
        setView(v);
        setHoverPt(null);
      }}
      legend={[
        ...VLA_MODELS.map((m) => ({ label: m.name, color: m.color })),
        ...(view !== 'pareto'
          ? [
              { label: 'Nominal (dashed)', color: PAL.slate, dashed: true },
              { label: 'Pose Jitter (solid)', color: PAL.slate, dashed: false },
            ]
          : []),
      ]}
      readout={
        <div>
          <div className="sci-readout-pills">
            {hoverPt ? (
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
            ) : view === 'pareto'
              ? 'Plotting Pose-Jitter SR directly against effective control frequency (log scale) reveals that π₀.₅ at 25–50 steps (25–49 Hz) strictly dominates both sub-1B VLAs across the entire reactive-control frontier.'
              : view === 'jerk'
              ? 'Mean L2 action jerk decreases monotonically as open-loop horizon increases (fewer replanning boundaries), while X-VLA’s absolute EE6D representation consistently exhibits 2–3× higher jerk than relative ΔEEF policies.'
              : 'Hover any marker for exact 95% Wilson CIs, effective Hz, and action jerk, or hover the condition pills above for regime definitions. X-VLA’s native chunk size is H = 30.'}
          </div>
        </div>
      }
      footerNote="Balanced 864-episode sweep: 12 tasks × 3 episodes (n = 36 / cell) across {5, 10, 25, 50} (clamped at 30 for X-VLA). Error bars denote 95% Wilson CIs."
    >
      {view !== 'pareto' && (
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

      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label="Action chunking horizon trade-off curves with 95 percent Wilson confidence intervals"
          style={{ touchAction: 'pan-y', display: 'block' }}
          onMouseLeave={() => setHoverPt(null)}
        >
          {/* Y-axis grid */}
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

          {/* X-axis grid */}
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

          {/* Series */}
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
                            <line
                              x1={px}
                              y1={yLo}
                              x2={px}
                              y2={yHi}
                              stroke={m.color}
                              strokeWidth="1.35"
                              strokeOpacity={isNom ? 0.45 : 0.82}
                            />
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
    </BenchCard>
  );
}

/* ==========================================================================
   Figure 6 (Blog RQ4 ← Repo RQ5) · Meta-World Few-Shot Transfer (144/144!)
   ========================================================================== */

export function SmallVlaBenchRq4Transfer() {
  const [taskScope, setTaskScope] = useState('all'); // 'all' | task_id
  const [view, setView] = useState('demos'); // 'demos' | 'curves' | 'best'
  const [demoBudget, setDemoBudget] = useState(25);
  const [xMode, setXMode] = useState('wall'); // 'steps' | 'wall'
  const [hoverInfo, setHoverInfo] = useState(null);

  const selectedTask = taskScope === 'all' ? 'drawer-open-v3' : taskScope;
  const budgets = [10, 25, 50];

  // Small-multiple panel renderer for SR vs Demos (reused for 2x2 All Tasks or single zoomed task)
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
                      onClick={() =>
                        setHoverInfo({
                          title: `${m.name} · ${tMeta.label} (N = ${nd})`,
                          sr: `${row.sr.toFixed(1)} ± ${row.sd.toFixed(1)}%`,
                          best: `${row.bestSr.toFixed(1)}% (avg step ${row.bestStep})`,
                          wall: `${row.wallMin.toFixed(1)} min pure GPU`,
                        })
                      }
                    >
                      <rect
                        x={bx}
                        y={yTop}
                        width={barW}
                        height={Math.max(1, yZero - yTop)}
                        rx="2.5"
                        fill={m.color}
                        fillOpacity="0.82"
                      />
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

  // View 2: Learning curves (steps or pure GPU wall-clock minutes) with shaded ±1 SD bands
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

          {/* Shaded ±1 SD bands + curves */}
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

  // View 3: Final @ 1,000 vs. Best-Checkpoint table (exposes Diffusion oscillation!)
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
                          <span
                            className="sci-pm"
                            style={{ color: gap >= 12 ? PAL.rose : 'var(--text-subtle)' }}
                            title={`Best-checkpoint 3-seed mean: ${row.bestSr.toFixed(1)}%`}
                          >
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
      title="Figure 6 · Cross-Embodiment Few-Shot Transfer (Meta-World)"
      subtitle="Franka 7-DoF → Sawyer 4-DoF (4 tasks × 3 nested budgets × 3 seeds = 144/144 complete runs at 1,000 steps; 3-seed mean ± 1 SD)."
      takeaway="X-VLA’s 32 soft prompts lead overall (50.4% → 57.5% macro mean, 96.7% on Drawer Open, 45.0% on Pick & Place), from-scratch ACT is 3.2× faster (6.8 vs. 21.9 min) and competitive at N = 50, while SmolVLA and Diffusion stall on contact-rich grasping."
      tabs={[
        { id: 'demos', label: 'SR vs. Demos (N)' },
        { id: 'curves', label: 'Training Curves' },
        { id: 'best', label: 'Final vs. Best Ckpt' },
      ]}
      activeTab={view}
      onTabChange={(v) => {
        setView(v);
        setHoverInfo(null);
      }}
      legend={MW_MODELS.map((m) => ({ label: `${m.name} (${m.params})`, color: m.color }))}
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
                  Best: <strong>{hoverInfo.best}</strong>
                </span>
                <span className="sci-readout-pill">{hoverInfo.wall}</span>
              </>
            ) : (
              <>
                <span className="sci-readout-pill">
                  4-task macro mean (N = 10 / 25 / 50): <strong style={{ color: PAL.teal }}>X-VLA 50.4 / 52.5 / 57.5%</strong>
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
            {view === 'best'
              ? 'Rose “/ Best” values flag checkpoint oscillation ≥ 12 pp: Diffusion Policy (trained with constant LR and no EMA) reaches 55%–60% at peak on Button Press yet drops to 33%–42% by step 1,000.'
              : view === 'curves'
              ? 'Toggle between Gradient Steps and Pure GPU Training Minutes to see the compute asymmetry: ACT finishes 1,000 steps in 6.8 min vs. 21.9 min for X-VLA (3.2× slower on M4 Pro MPS).'
              : 'All 48 (task, model, budget) cells average 3 independent seeds (42, 142, 242) × 20 held-out rollouts each, dropping the 39-D oracle environment_state.'}
          </div>
        </div>
      }
      footerNote="Complete 144/144 in-house runs on lerobot/metaworld_mt50 (single 480×480 corner2 RGB + 4-D proprioception; 39-D oracle state dropped). Because switching from 7-DoF dual-camera Franka to 4-DoF single-camera Sawyer requires fitting new 4-D state/action projections (and soft prompts), zero-shot step-0 execution is incompatible; curves track adaptation from step 250 → 1,000. Error bars depict 3-seed ±1 SD; ▴ marks upper SD > 100%."
    >
      {/* Compact transfer-roster strip clarifying why ACT/Diffusion replace π₀.₅ and how transfer initializes */}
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

      {/* Task selector above plot */}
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

      {view === 'demos' ? (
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
   Figure 7 (Blog RQ5 ← Repo RQ1) · Canonical Capability & Laptop Efficiency
   ========================================================================== */

const EFF_GROUPS = [
  { id: 'libero_spatial', label: 'Spatial' },
  { id: 'libero_object', label: 'Object' },
  { id: 'libero_goal', label: 'Goal' },
  { id: 'libero_10', label: 'Long' },
  { id: 'overall', label: 'Overall' },
];

export function SmallVlaBenchRq5Efficiency() {
  const [view, setView] = useState('suites'); // 'suites' | 'pareto' | 'table'
  const [hoverKey, setHoverKey] = useState(null);

  const getCell = (mId, gid) =>
    gid === 'overall' ? BENCH_EFFICIENCY_DATA.overall[mId] : BENCH_EFFICIENCY_DATA.perSuite[mId][gid];

  const W = 740;
  const H = 266;
  const padL = 48;
  const padR = 24;
  const padT = 26;
  const padB = 40;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const yAt = (v) => padT + plotH * (1 - (v - 50) / 52); // Zoomed 50%..102% to show suite differences clearly!

  const renderSuitesSvg = () => {
    const groupW = plotW / EFF_GROUPS.length;
    const barW = 30;
    const barGap = 7;
    const clusterW = VLA_MODELS.length * barW + (VLA_MODELS.length - 1) * barGap;
    return (
      <div className="vla-bench-svg-box">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label="Canonical LIBERO per-suite and overall success rates with 95 percent Wilson confidence intervals"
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
            const isOverall = g.id === 'overall';
            return (
              <g key={`eg-${g.id}`}>
                {isOverall && (
                  <rect
                    x={padL + gi * groupW + 4}
                    y={padT - 8}
                    width={groupW - 8}
                    height={plotH + 14}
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
                  fontWeight={isOverall ? '700' : '600'}
                  fill={isOverall ? 'var(--text)' : 'var(--text-muted)'}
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
                      <rect
                        x={bx}
                        y={yTop}
                        width={barW}
                        height={Math.max(1, yBase - yTop)}
                        rx="2.5"
                        fill={m.color}
                        fillOpacity={isHov ? 0.96 : 0.8}
                      />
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
      title="Figure 7 · Canonical LIBERO Accuracy vs. Laptop Cost"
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
