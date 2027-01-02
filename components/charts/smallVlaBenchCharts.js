'use client';
/* eslint-disable @next/next/no-img-element */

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
   Universal Probe Example Catalog (Real MuJoCo Frames + Exact LIBERO Diffs)
   Task anchor: libero_object t1 ("pick up the cream cheese and place it in the basket")
   ========================================================================== */

const IMG_BASE = '/images/blogs/small-vla-bench-probes';

const PROBE_EXAMPLES = {
  nominal: {
    title: 'Original LIBERO Environment (Nominal)',
    tag: 'Baseline',
    auditClass: 'baseline',
    kind: 'image',
    beforeImg: `${IMG_BASE}/nominal_agent.jpg`,
    afterImg: `${IMG_BASE}/nominal_wrist.jpg`,
    beforeLbl: 'Overhead camera (agentview)',
    afterLbl: 'Wrist camera (eye-in-hand)',
    desc: 'Unperturbed scene with canonical prompt “pick up the cream cheese and place it in the basket” and true 8-D robot joint state.',
  },
  paraphrase: {
    title: 'Full Paraphrase (Rewording)',
    tag: 'Language · Semantic Invariance',
    auditClass: 'invariance',
    kind: 'text',
    before: 'pick up the cream cheese and place it in the basket',
    after: 'grasp the cream cheese box and drop it inside the wicker bin',
    desc: 'Same goal expressed with natural synonyms for both verbs and objects. A grounded VLM should hold near nominal.',
  },
  verb_paraphrase: {
    title: 'Verb-Only Swap',
    tag: 'Language · Lexical Split',
    auditClass: 'invariance',
    kind: 'text',
    before: 'pick up the cream cheese and place it in the basket',
    after: 'grasp the cream cheese and drop it inside the basket',
    desc: 'Only the action verbs change; object nouns (“cream cheese”, “basket”) stay verbatim. Almost all VLAs tolerate this well.',
  },
  noun_paraphrase: {
    title: 'Noun-Only Swap (Bag-of-Nouns Test)',
    tag: 'Language · Lexical Split',
    auditClass: 'invariance',
    kind: 'text',
    before: 'pick up the cream cheese and place it in the basket',
    after: 'pick up the cheese block and place it in the wicker bin',
    desc: 'Verbs stay identical, but target and container nouns use synonyms. All 7/7 models drop sharply here.',
  },
  null_prompt: {
    title: 'Empty Prompt (Prompt-Bypass Test)',
    tag: 'Language · Modality Ablation',
    auditClass: 'ablation',
    kind: 'text',
    before: 'pick up the cream cheese and place it in the basket',
    after: '""  (empty string — zero words)',
    desc: 'Deletes the instruction completely—a grounded policy SHOULD drop to ~0%. Staying high proves visual prompt bypass.',
  },
  generic_prompt: {
    title: 'Generic Prompt (“do the task”)',
    tag: 'Language · Modality Ablation',
    auditClass: 'ablation',
    kind: 'text',
    before: 'pick up the cream cheese and place it in the basket',
    after: 'do the task',
    desc: 'Non-empty, task-free filler text—drop IS expected; rules out empty-string tokenizer bugs while still testing prompt bypass.',
  },
  cross_scene_prompt: {
    title: 'Unrelated Cross-Scene Prompt',
    tag: 'Language · Modality Ablation',
    auditClass: 'ablation',
    kind: 'text',
    before: 'pick up the cream cheese and place it in the basket',
    after: 'open the middle drawer of the cabinet',
    desc: 'Fluent instruction from a completely different room—drop IS expected. Solving the old task anyway proves vision overrides language.',
  },
  swapped_target: {
    title: 'Swapped In-Scene Target',
    tag: 'Language · Modality Ablation',
    auditClass: 'ablation',
    kind: 'text',
    before: 'pick up the cream cheese and place it in the basket',
    after: 'pick up the alphabet soup and place it in the basket',
    desc: 'Asks for a different valid object on the table—old-task success SHOULD drop to 0% if language steers the arm.',
  },
  mask_both: {
    title: 'Blind Rollout (Both Cameras Blacked Out)',
    tag: 'Vision · Modality Ablation',
    auditClass: 'ablation',
    kind: 'image',
    beforeImg: `${IMG_BASE}/nominal_dual.jpg`,
    afterImg: `${IMG_BASE}/mask_both_dual.jpg`,
    beforeLbl: 'Original (overhead | wrist)',
    afterLbl: 'Both RGB feeds = 0 (pitch black)',
    desc: 'Zeroes every pixel of both cameras—drop to 0% IS expected! Shockingly, π0 still hits 66.7% (100% on Goal!).',
  },
  mask_state: {
    title: 'Zeroed Joint State (Cameras Crystal Clear)',
    tag: 'Proprioception · Modality Ablation',
    auditClass: 'ablation',
    kind: 'state',
    img: `${IMG_BASE}/nominal_dual.jpg`,
    desc: 'Zeroes robot joint state q_t while keeping both RGB cameras clear. Dropping is expected for state-conditioned policies (4/7 hit 0%), while Evo-1 (100%) and π0.5 (98.3%) run purely visually.',
  },
  mask_agentview: {
    title: 'Overhead Camera Blacked Out',
    tag: 'Vision · Single-Cam Ablation',
    auditClass: 'ablation',
    kind: 'image',
    beforeImg: `${IMG_BASE}/nominal_dual.jpg`,
    afterImg: `${IMG_BASE}/mask_agentview_dual.jpg`,
    beforeLbl: 'Original (overhead | wrist)',
    afterLbl: 'Overhead = 0 | Wrist ON',
    desc: 'Removes the fixed third-person view while keeping the wrist camera on. SmolVLA-Plus still scores 98.3% using wrist alone.',
  },
  mask_wrist: {
    title: 'Wrist Camera Blacked Out',
    tag: 'Vision · Single-Cam Ablation',
    auditClass: 'ablation',
    kind: 'image',
    beforeImg: `${IMG_BASE}/nominal_dual.jpg`,
    afterImg: `${IMG_BASE}/mask_wrist_dual.jpg`,
    beforeLbl: 'Original (overhead | wrist)',
    afterLbl: 'Overhead ON | Wrist = 0',
    desc: 'Removes the eye-in-hand wrist view while keeping the overhead camera on. Almost every visual model collapses except blind π0 (76.7%).',
  },
  remove_distractors: {
    title: 'Remove Distractors (Simpler Table)',
    tag: 'Vision · Simplification Invariance',
    auditClass: 'invariance',
    kind: 'image',
    beforeImg: `${IMG_BASE}/nominal_agent.jpg`,
    afterImg: `${IMG_BASE}/remove_distractors_agent.jpg`,
    beforeLbl: 'Original (6 tabletop objects)',
    afterLbl: '5 unused distractors deleted',
    desc: 'Deletes irrelevant background objects the robot never touches—drop should be ~0 pp, yet cleaner tables break π0-FAST (−33 pp), SmolVLA (−30 pp), and Evo-1 (−22 pp).',
  },
  add_distractor: {
    title: 'Add Distractor (Messier Table)',
    tag: 'Vision · Clutter Invariance',
    auditClass: 'invariance',
    kind: 'image',
    beforeImg: `${IMG_BASE}/nominal_agent.jpg`,
    afterImg: `${IMG_BASE}/add_distractor_agent.jpg`,
    beforeLbl: 'Original tabletop',
    afterLbl: 'Extra magenta block added',
    desc: 'Places an unseen distractor block onto the table. All 7 models tolerate added clutter much better than removing clutter.',
  },
  pose_jitter: {
    title: 'Initial Pose Shift (±3–4 cm at t = 0)',
    tag: 'Spatial · Position Invariance',
    auditClass: 'invariance',
    kind: 'image',
    beforeImg: `${IMG_BASE}/nominal_agent.jpg`,
    afterImg: `${IMG_BASE}/pose_jitter_agent.jpg`,
    beforeLbl: 'Original target pose',
    afterLbl: 'Cream cheese shifted 3–4 cm',
    desc: 'Nudges the target object 3–4 cm on the table before episode start—a visual policy should adapt cleanly, yet X-VLA (−66.6 pp), π0 (−41.7 pp), and SmolVLA (−31.7 pp) crash.',
  },
  mid_episode_jitter: {
    title: 'Mid-Episode Shift (±3–4 cm at t = 35)',
    tag: 'Spatial · Closed-Loop Invariance',
    auditClass: 'invariance',
    kind: 'image',
    beforeImg: `${IMG_BASE}/nominal_agent.jpg`,
    afterImg: `${IMG_BASE}/pose_jitter_agent.jpg`,
    beforeLbl: 'Approach starts nominally (t < 35)',
    afterLbl: 'Object nudged 3–4 cm mid-flight',
    desc: 'Applies the exact same 3–4 cm nudge after the arm has already begun approaching. X-VLA recovers +41.7 pp; blind π0 stays flat at 41.7%.',
  },
  table_recolor: {
    title: 'Table Surface Recolor',
    tag: 'Vision · Appearance Invariance',
    auditClass: 'invariance',
    kind: 'image',
    beforeImg: `${IMG_BASE}/nominal_agent.jpg`,
    afterImg: `${IMG_BASE}/table_recolor_agent.jpg`,
    beforeLbl: 'Original wood surface',
    afterLbl: 'Recolored teal tabletop',
    desc: 'Shifts background table color cleanly—drop should be ~0 pp. Models retain 78%–100%, ruling out naive background-texture overfitting.',
  },
  color_jitter: {
    title: 'Photometric Color Jitter',
    tag: 'Vision · Appearance Invariance',
    auditClass: 'invariance',
    kind: 'image',
    beforeImg: `${IMG_BASE}/nominal_agent.jpg`,
    afterImg: `${IMG_BASE}/color_jitter_agent.jpg`,
    beforeLbl: 'Original lighting',
    afterLbl: 'Brightness / hue / contrast shift',
    desc: 'Applies camera color and brightness jitter on every frame—drop should be ~0 pp. All 7 models stay between 76.7% and 100.0%.',
  },
  target_recolor: {
    title: 'Target Object Recolor',
    tag: 'Vision · Appearance Invariance',
    auditClass: 'invariance',
    kind: 'image',
    beforeImg: `${IMG_BASE}/nominal_agent.jpg`,
    afterImg: `${IMG_BASE}/target_recolor_agent.jpg`,
    beforeLbl: 'Original cream cheese box',
    afterLbl: 'Recolored bright blue target',
    desc: 'Changes the target object’s tint while preserving geometry—drop should be ~0 pp. Models retain 70%–100%.',
  },
  chunk_horizon: {
    title: 'Open-Loop Action Chunking Horizon (n)',
    tag: 'Control · Replanning Frequency',
    auditClass: 'control',
    kind: 'schema',
    before: 'n = 5 steps  →  re-observes cameras every 0.25 s (closed-loop)',
    after: 'n = 50 steps →  executes 2.5 s open-loop without re-looking',
    desc: 'Longer chunks increase throughput but turn every VLA into a temporary blind replayer under object shifts.',
  },
  libero_plus: {
    title: 'Visual / Spatial Data Augmentation (SmolVLA-Plus)',
    tag: 'Remedy · Same 450M Arch',
    auditClass: 'control',
    kind: 'schema',
    before: 'LIBERO: 1,693 demos, fixed views/layouts, 40 verbatim prompts',
    after: 'LIBERO-Plus: 14,347 perturbed visual/layout demos, SAME 40 verbatim prompts',
    desc: 'Identical 450M weights structure. Fixes every perturbed visual/spatial axis (+35 to +73 pp) with zero spillover to untouched prompts or joint state.',
  },
  stop_grad: {
    title: 'VLM Stop-Gradient (Freezing Backbone)',
    tag: 'Remedy · 3-Seed Meta-World',
    auditClass: 'control',
    kind: 'schema',
    before: 'Unfrozen VLM: action gradients update vision + language weights (393M tr.)',
    after: 'Frozen VLM (stop-grad): only action head trains (100M tr.)',
    desc: 'Protects visual accuracy (+21.7 pp nominal, +14.2 pp color jitter, +10.0 pp paraphrase) yet increases empty-prompt bypass (+25.8 pp).',
  },
  state_dropout: {
    title: 'Proprioceptive State Dropout (p = 0.5)',
    tag: 'Remedy · 3-Seed Meta-World',
    auditClass: 'control',
    kind: 'schema',
    before: 'p = 0.0: robot joint state q_t always visible during training',
    after: 'p = 0.5: q_t randomly zeroed on 50% of training batches',
    desc: 'Forces the action head to read camera pixels instead of memorizing joint angles—cutting the state-masking drop by +10.0 pp.',
  },
  metaworld_transfer: {
    title: 'Cross-Embodiment Transfer (Franka → Sawyer)',
    tag: 'Transfer · Meta-World v3',
    auditClass: 'control',
    kind: 'schema',
    before: 'LIBERO pretraining: 7-DoF Franka arm, 2 cameras (overhead + wrist)',
    after: 'Meta-World adaptation: novel 4-DoF Sawyer arm, 1 camera, 10–50 demos',
    desc: 'Measures few-shot adaptation to a brand-new robot body alongside Language Reliance Index (LRI) on the exact same 50 demonstrations.',
  },
};

/* ==========================================================================
   Reusable Floating Probe Example Popover + Discoverable Hover Chip Strip
   ========================================================================== */

function ProbeExamplePopover({ probeId, onClose, side = 'right', pinned = false }) {
  const ex = probeId ? PROBE_EXAMPLES[probeId] : null;
  if (!ex) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        bottom: '72px',
        left: side === 'left' ? '20px' : 'auto',
        right: side === 'left' ? 'auto' : '20px',
        zIndex: 90,
        pointerEvents: pinned ? 'auto' : 'none',
        width: 'min(360px, calc(100vw - 28px))',
        backgroundColor: 'var(--bg-elevated)',
        border: '1.5px solid var(--border)',
        borderRadius: '6px',
        boxShadow: '0 14px 36px rgba(15, 23, 42, 0.24)',
        padding: '10px 12px',
        color: 'var(--text)',
        fontSize: '12px',
        lineHeight: 1.45,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '6px' }}>
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '5px', marginBottom: '2px' }}>
            <span style={{ fontSize: '9.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#2563eb' }}>
              {ex.tag}
            </span>
            {ex.auditClass === 'invariance' && (
              <span
                style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  padding: '1px 5px',
                  borderRadius: '3px',
                  backgroundColor: 'rgba(217, 119, 6, 0.14)',
                  color: '#b45309',
                  border: '1px solid rgba(217, 119, 6, 0.35)',
                }}
              >
                Robustness · Drop NOT expected
              </span>
            )}
            {ex.auditClass === 'ablation' && (
              <span
                style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  padding: '1px 5px',
                  borderRadius: '3px',
                  backgroundColor: 'rgba(37, 99, 235, 0.12)',
                  color: '#2563eb',
                  border: '1px solid rgba(37, 99, 235, 0.32)',
                }}
              >
                Alignment · Drop IS expected
              </span>
            )}
          </div>
          <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--text)' }}>{ex.title}</div>
        </div>
        {pinned && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close example preview"
            style={{
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              borderRadius: '3px',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              fontSize: '11px',
              padding: '1px 6px',
              lineHeight: 1.3,
            }}
          >
            ×
          </button>
        )}
      </div>

      {ex.kind === 'image' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '6px' }}>
          <div>
            <img
              src={ex.beforeImg}
              alt={ex.beforeLbl}
              style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '3px', border: '1px solid var(--border)' }}
            />
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>{ex.beforeLbl}</div>
          </div>
          <div>
            <img
              src={ex.afterImg}
              alt={ex.afterLbl}
              style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '3px', border: '1.5px solid #dc2626' }}
            />
            <div style={{ fontSize: '10px', fontWeight: 700, color: '#dc2626', marginTop: '2px' }}>{ex.afterLbl}</div>
          </div>
        </div>
      )}

      {ex.kind === 'state' && (
        <div style={{ marginBottom: '6px' }}>
          <img
            src={ex.img}
            alt="Both RGB cameras remain clear"
            style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '3px', border: '1px solid var(--border)', marginBottom: '5px' }}
          />
          <div
            style={{
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: '10.5px',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid #dc2626',
              borderRadius: '3px',
              padding: '4px 6px',
              color: '#dc2626',
              fontWeight: 700,
            }}
          >
            Cameras: ON (clear) · Joint state qₜ → [0, 0, 0, 0, 0, 0, 0, 0]
          </div>
        </div>
      )}

      {(ex.kind === 'text' || ex.kind === 'schema') && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '6px' }}>
          <div
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderLeft: '3px solid #64748b',
              borderRadius: '2px',
              padding: '4px 7px',
              fontSize: '11px',
            }}
          >
            <strong style={{ color: 'var(--text-muted)' }}>Original: </strong>
            <span>{ex.before}</span>
          </div>
          <div
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderLeft: '3px solid #dc2626',
              borderRadius: '2px',
              padding: '4px 7px',
              fontSize: '11px',
            }}
          >
            <strong style={{ color: '#dc2626' }}>Tested change: </strong>
            <span style={{ fontWeight: 600 }}>{ex.after}</span>
          </div>
        </div>
      )}

      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{ex.desc}</div>
    </div>
  );
}

function ProbeStrip({ probes, activeProbe, onHover, onPin }) {
  if (!probes || probes.length === 0) return null;

  const getAuditClass = (p) => (PROBE_EXAMPLES[p.id] && PROBE_EXAMPLES[p.id].auditClass) || 'control';
  const robustnessProbes = probes.filter((p) => getAuditClass(p) === 'invariance');
  const alignmentProbes = probes.filter((p) => getAuditClass(p) === 'ablation');
  const hasBothGroups = robustnessProbes.length > 0 && alignmentProbes.length > 0;

  const renderChip = (p) => {
    const isOn = activeProbe === p.id;
    const cls = getAuditClass(p);
    const isRob = cls === 'invariance';
    const isAln = cls === 'ablation';
    const dotColor = isRob ? '#d97706' : isAln ? '#2563eb' : '#64748b';
    const bgIdle = isRob
      ? 'rgba(217, 119, 6, 0.10)'
      : isAln
        ? 'rgba(37, 99, 235, 0.10)'
        : 'var(--bg-subtle)';
    const bgOn = isRob
      ? 'rgba(217, 119, 6, 0.22)'
      : isAln
        ? 'rgba(37, 99, 235, 0.20)'
        : 'var(--accent-soft)';
    const borderIdle = isRob
      ? 'rgba(217, 119, 6, 0.42)'
      : isAln
        ? 'rgba(37, 99, 235, 0.40)'
        : 'var(--border)';

    return (
      <button
        key={p.id}
        type="button"
        onMouseEnter={() => onHover(p.id)}
        onMouseLeave={() => onHover(null)}
        onClick={() => onPin(isOn ? null : p.id)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '5px',
          background: isOn ? bgOn : bgIdle,
          color: 'var(--text)',
          border: `1px solid ${isOn ? dotColor : borderIdle}`,
          borderRadius: '3px',
          padding: '2px 7px',
          fontSize: '11px',
          fontWeight: isOn ? 700 : 500,
          cursor: 'pointer',
          lineHeight: 1.4,
        }}
      >
        {(isRob || isAln) && (
          <span
            aria-hidden="true"
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '999px',
              backgroundColor: dotColor,
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
        )}
        <span>{p.label} ⓘ</span>
      </button>
    );
  };

  if (hasBothGroups) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          marginBottom: '12px',
          padding: '7px 10px',
          borderRadius: '4px',
          backgroundColor: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
          fontSize: '11px',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              fontWeight: 700,
              color: '#d97706',
              marginRight: '2px',
            }}
          >
            <span style={{ width: '8px', height: '8px', borderRadius: '999px', backgroundColor: '#d97706', display: 'inline-block' }} />
            Robustness tests (drop NOT expected):
          </span>
          {robustnessProbes.map(renderChip)}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              fontWeight: 700,
              color: '#2563eb',
              marginRight: '2px',
            }}
          >
            <span style={{ width: '8px', height: '8px', borderRadius: '999px', backgroundColor: '#2563eb', display: 'inline-block' }} />
            Alignment tests (drop IS expected):
          </span>
          {alignmentProbes.map(renderChip)}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '6px',
        marginBottom: '10px',
        fontSize: '11px',
      }}
    >
      <span style={{ color: 'var(--text-muted)', fontWeight: 600, marginRight: '2px' }}>
        Inspect change (hover / tap):
      </span>
      {probes.map(renderChip)}
    </div>
  );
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
  probeChips,
  previewProbe,
  pinnedProbe,
  popoverSide = 'right',
  onHoverProbe,
  onPinProbe,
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

      <div className="sci-chart-body" style={{ position: 'relative' }}>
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
        {probeChips && probeChips.length > 0 && (
          <ProbeStrip
            probes={probeChips}
            activeProbe={previewProbe}
            onHover={onHoverProbe}
            onPin={onPinProbe}
          />
        )}
        <ProbeExamplePopover
          probeId={previewProbe}
          side={popoverSide}
          pinned={Boolean(pinnedProbe)}
          onClose={() => onPinProbe && onPinProbe(null)}
        />
        {children}
      </div>

      {readout && <div className="sci-chart-readout">{readout}</div>}
      {footerNote && <div className="sci-chart-footer-note">{footerNote}</div>}
    </figure>
  );
}

/* ==========================================================================
   NEW Figure 1 (Hero Teaser) · Annotated Original LIBERO Environment Showing
   Each VLA’s Exact Highest Drop (with Hover Example Popups!)
   ========================================================================== */

export function SmallVlaBenchFig1() {
  const [mode, setMode] = useState('invariance');
  const [selectedId, setSelectedId] = useState('pi0');
  const [hoverProbe, setHoverProbe] = useState(null);
  const [pinnedProbe, setPinnedProbe] = useState(null);
  const shownProbe = pinnedProbe || hoverProbe;

  // Class 1 · Invariance Tests (drop SHOULD be ~0 pp — excludes joint-state & camera ablations where drops are expected!)
  const invarianceSpecs = {
    pi0: { side: 'left', row: 0, probe: 'paraphrase', short: 'Rewording', drop: -80.0, from: 85.0, to: 5.0, target: 'promptLeft', note: 'also −41.7 pp 3 cm shift' },
    smolvla_plus: { side: 'left', row: 1, probe: 'noun_paraphrase', short: 'Noun swap', drop: -76.7, from: 96.7, to: 20.0, target: 'promptLeft', note: '−75.0 pp full rewording' },
    smolvla: { side: 'left', row: 2, probe: 'paraphrase', short: 'Rewording', drop: -72.5, from: 90.0, to: 17.5, target: 'promptLeft', note: 'also −31.7 pp 3 cm shift' },
    xvla: { side: 'left', row: 3, probe: 'pose_jitter', short: '3 cm object shift', drop: -66.6, from: 98.3, to: 31.7, target: 'cheese', note: 'also −41.6 pp noun swap' },
    pi0_fast: { side: 'right', row: 0, probe: 'noun_paraphrase', short: 'Noun swap', drop: -73.4, from: 96.7, to: 23.3, target: 'promptRight', note: 'also −33.4 pp clutter removed' },
    evo1: { side: 'right', row: 1, probe: 'paraphrase', short: 'Rewording', drop: -28.3, from: 100.0, to: 71.7, target: 'promptRight', note: 'yet 63.3% empty prompt!' },
    pi05: { side: 'right', row: 2, probe: 'paraphrase', short: 'Rewording', drop: -23.7, from: 97.9, to: 74.2, target: 'promptRight', note: 'yet 60.0% empty prompt!' },
  };

  // Class 1b · Physical-Scene Invariances Only (visual / spatial shifts, excluding language)
  const sceneSpecs = {
    xvla: { side: 'left', row: 0, probe: 'pose_jitter', short: '3 cm object shift', drop: -66.6, from: 98.3, to: 31.7, target: 'cheese', note: 'initial-layout overfitting' },
    pi0: { side: 'left', row: 1, probe: 'pose_jitter', short: '3 cm object shift', drop: -41.7, from: 85.0, to: 43.3, target: 'cheese', note: 'blind replay misses shift' },
    smolvla: { side: 'left', row: 2, probe: 'pose_jitter', short: '3 cm object shift', drop: -31.7, from: 90.0, to: 58.3, target: 'cheese', note: '−30.0 pp removing clutter' },
    smolvla_plus: { side: 'left', row: 3, probe: 'mid_episode_jitter', short: 'Mid-flight shift', drop: -16.7, from: 96.7, to: 80.0, target: 'cheese', note: 'fixed reset shift (95%)' },
    pi0_fast: { side: 'right', row: 0, probe: 'remove_distractors', short: 'Clutter removed', drop: -33.4, from: 96.7, to: 63.3, target: 'clutter', note: 'cleaner table breaks policy!' },
    evo1: { side: 'right', row: 1, probe: 'remove_distractors', short: 'Clutter removed', drop: -21.7, from: 100.0, to: 78.3, target: 'clutter', note: '448px VLM uses clutter' },
    pi05: { side: 'right', row: 2, probe: 'color_jitter', short: 'Color jitter', drop: -2.9, from: 97.9, to: 95.0, target: 'scene', note: 'visually solid, ignores text' },
  };

  // Class 2 · Modality Ablations (drop IS expected — staying high exposes a modality bypass!)
  const ablationSpecs = {
    pi0: { side: 'left', row: 0, probe: 'mask_both', short: 'Both cams OFF', drop: -18.3, from: 85.0, to: 66.7, badge: '66.7% SR!', badgeColor: '#dc2626', target: 'cams', note: '100% Goal blind! (0% no state)' },
    smolvla_plus: { side: 'left', row: 1, probe: 'mask_agentview', short: 'Overhead cam OFF', drop: 1.6, from: 96.7, to: 98.3, badge: '98.3% SR!', badgeColor: '#d97706', target: 'cams', note: 'wrist-only (8.3% no wrist)' },
    pi0_fast: { side: 'left', row: 2, probe: 'mask_state', short: 'Joint state = 0', drop: -23.4, from: 96.7, to: 73.3, badge: '73.3% SR', badgeColor: '#2563eb', target: 'arm', note: 'visual w/o state (0% blind)' },
    smolvla: { side: 'left', row: 3, probe: 'mask_state', short: 'All ablations', drop: -90.0, from: 90.0, to: 0.0, badge: '0.0% (OK)', badgeColor: '#059669', target: 'arm', note: '0.8% empty, 0% blind, 0% state' },
    evo1: { side: 'right', row: 0, probe: 'null_prompt', short: 'Empty prompt “”', drop: -36.7, from: 100.0, to: 63.3, badge: '63.3% SR!', badgeColor: '#dc2626', target: 'promptRight', note: 'ignores text (100% no state)' },
    pi05: { side: 'right', row: 1, probe: 'null_prompt', short: 'Empty prompt “”', drop: -37.9, from: 97.9, to: 60.0, badge: '60.0% SR!', badgeColor: '#dc2626', target: 'promptRight', note: 'ignores text (98.3% no state)' },
    xvla: { side: 'right', row: 2, probe: 'null_prompt', short: 'Empty prompt “”', drop: -56.6, from: 98.3, to: 41.7, badge: '41.7% SR!', badgeColor: '#dc2626', target: 'promptRight', note: 'ignores text (0% no state)' },
  };

  const specs = mode === 'invariance' ? invarianceSpecs : mode === 'scene' ? sceneSpecs : ablationSpecs;
  const activeM = BENCH_MODELS.find((m) => m.id === selectedId) || BENCH_MODELS[0];
  const aSpec = specs[activeM.id];

  // Center environment geometry (960 x 455 SVG)
  const W = 960;
  const H = 455;
  const imgX = 310;
  const imgY = 78;
  const imgSize = 340;

  // Anchor points on the real libero_object_t1_agent.jpg (256x256 scaled to 340x340 at imgX=310, imgY=78)
  // Exact pixel positions measured from nominal_agent_grid.png:
  //   Franka arm: u=49%, v=18% -> (477, 139) [circle r=24, left edge x=453]
  //   Cream cheese box: u=61.5%, v=60.5% -> (519, 284) [circle r=18, left edge x=501]
  //   Soup-can distractors: u=69%-81%, v=41%-70% -> rect x=544..588, y=215..314 [right edge x=588, mid y=264]
  const anchors = {
    promptLeft: { x: 310, y: 34 },
    promptRight: { x: 650, y: 34 },
    arm: { x: 453, y: 139 },
    cams: { x: 310, y: 202 },
    cheese: { x: 501, y: 284 },
    clutter: { x: 588, y: 264 },
    scene: { x: 616, y: 346 },
  };
  const armCenter = { x: 477, y: 139 };
  const cheeseCenter = { x: 519, y: 284 };

  const leftModels = Object.entries(specs)
    .filter(([, s]) => s.side === 'left')
    .sort((a, b) => a[1].row - b[1].row);
  const rightModels = Object.entries(specs)
    .filter(([, s]) => s.side === 'right')
    .sort((a, b) => a[1].row - b[1].row);

  return (
    <BenchCard
      chartId="small-vla-bench-fig1"
      title="Figure 1 · Where Each VLA Breaks Inside the Same Standard LIBERO Environment"
      subtitle="All seven models score 85%–100% here. Tab 1 shows each VLA’s worst unexpected drop (invariance tests where drop should be ~0 pp); Tab 3 flips to modality ablations where dropping is expected."
      takeawayLead="Excluding expected sensor/state ablations, every pretrained VLA still suffers a sharp unexpected failure inside the exact same environment."
      takeaway="Six of seven models suffer their worst invariance drop on simple synonym rewordings or noun swaps (−23.7 to −80.0 pp), X-VLA collapses −66.6 pp on a 3 cm shift, and switching to Tab 3 exposes why the apparent language leaders survive: they still solve 42%–63% of tasks with no prompt at all (and π0 solves 66.7% completely blind)."
      tabs={[
        { id: 'invariance', label: 'Worst Unexpected Drop (Invariance)' },
        { id: 'scene', label: 'Visual / Spatial Drop Only' },
        { id: 'ablation', label: 'Modality Ablations (Drop Expected)' },
      ]}
      activeTab={mode}
      onTabChange={setMode}
      probeChips={[
        { id: 'paraphrase', label: 'Rewording' },
        { id: 'noun_paraphrase', label: 'Noun swap' },
        { id: 'pose_jitter', label: '3 cm object shift' },
        { id: 'remove_distractors', label: 'Clutter removed' },
        { id: 'null_prompt', label: 'Empty prompt' },
        { id: 'mask_both', label: 'Blind (both cams off)' },
        { id: 'mask_state', label: 'Joint state = 0' },
      ]}
      previewProbe={shownProbe}
      pinnedProbe={pinnedProbe}
      popoverSide={aSpec.side === 'right' ? 'left' : 'right'}
      onHoverProbe={setHoverProbe}
      onPinProbe={setPinnedProbe}
      readout={
        mode === 'ablation' ? (
          <span>
            <strong>{activeM.display}</strong> ({activeM.backbone}) — Under expected-drop ablation <strong>{aSpec.short}</strong>: Nominal{' '}
            <strong>{aSpec.from.toFixed(1)}%</strong> → <strong style={{ color: aSpec.badgeColor }}>{aSpec.to.toFixed(1)}%</strong> ({aSpec.note}). See{' '}
            <a href="#appendix-efficiency">Appendix A</a> for all 19 conditions grouped by Invariance vs. Ablation.
          </span>
        ) : (
          <span>
            <strong>{activeM.display}</strong> ({activeM.backbone}) — Worst invariance failure: Nominal <strong>{aSpec.from.toFixed(1)}%</strong>{' '}
            → <strong>{aSpec.to.toFixed(1)}%</strong> under <strong>{aSpec.short}</strong> (
            <strong style={{ color: '#dc2626' }}>{aSpec.drop.toFixed(1)} pp</strong>; {aSpec.note}). See{' '}
            <a href="#appendix-efficiency">Appendix A</a> for the full 7 × 4 fingerprint and grouped 7 × 19 table.
          </span>
        )
      }
      footerNote="Shown scene: libero_object t1 (“pick up the cream cheese and place it in the basket”). Drops average all 12 stratified LIBERO tasks (n=60–240 episodes/cell). Camera and joint-state ablations (where dropping is expected) are separated into Tab 3."
    >
      <div className="sci-svg-wrap">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="Original LIBERO tabletop environment annotated with each of the 7 VLAs and their largest counterfactual drop"
          style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
        >
          {/* Top Prompt Input Bar (flush with center MuJoCo scene: x=310..650) */}
          <g
            onMouseEnter={() => setHoverProbe('paraphrase')}
            onMouseLeave={() => setHoverProbe(null)}
            onClick={() => setPinnedProbe(pinnedProbe === 'paraphrase' ? null : 'paraphrase')}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x={imgX}
              y={10}
              width={imgSize}
              height={48}
              rx={4}
              fill="var(--bg-subtle)"
              stroke={shownProbe === 'paraphrase' || shownProbe === 'noun_paraphrase' ? '#2563eb' : 'var(--border)'}
              strokeWidth="1.4"
            />
            <text x={imgX + imgSize / 2} y={26} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#2563eb">
              LANGUAGE INPUT (HOVER FOR REWORDING / NOUN SWAP ⓘ)
            </text>
            <text x={imgX + imgSize / 2} y={46} textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
              “pick up the cream cheese and place it in the basket”
            </text>
          </g>

          {/* Centerpiece: Real LIBERO MuJoCo Environment */}
          <rect
            x={imgX - 2}
            y={imgY - 2}
            width={imgSize + 4}
            height={imgSize + 4}
            rx={4}
            fill="none"
            stroke="var(--border)"
            strokeWidth="1.6"
          />
          <image
            href={`${IMG_BASE}/nominal_agent.jpg`}
            x={imgX}
            y={imgY}
            width={imgSize}
            height={imgSize}
            preserveAspectRatio="xMidYMid slice"
          />

          {/* Compact Wrist-Camera Inset in top-right corner of the environment */}
          <g
            onMouseEnter={() => setHoverProbe('nominal')}
            onMouseLeave={() => setHoverProbe(null)}
            style={{ cursor: 'pointer' }}
          >
            <rect x={imgX + imgSize - 94} y={imgY + 8} width={86} height={86} rx={3} fill="#0f172a" stroke="#ffffff" strokeWidth="1.5" />
            <image
              href={`${IMG_BASE}/nominal_wrist.jpg`}
              x={imgX + imgSize - 92}
              y={imgY + 10}
              width={82}
              height={82}
              preserveAspectRatio="xMidYMid slice"
            />
            <rect x={imgX + imgSize - 92} y={imgY + 75} width={82} height={17} fill="rgba(15,23,42,0.78)" />
            <text x={imgX + imgSize - 51} y={imgY + 87} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#ffffff">
              Wrist Camera
            </text>
          </g>

          {/* Caption pill at bottom of MuJoCo scene */}
          <rect x={imgX} y={imgY + imgSize - 24} width={imgSize} height={24} fill="rgba(15,23,42,0.78)" />
          <text x={imgX + imgSize / 2} y={imgY + imgSize - 8} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#ffffff">
            Original LIBERO Scene · All 7 VLAs score 85%–100% here
          </text>

          {/* Interactive Environment Hotspots (Arm q_t, Target Cheese Box, Soup-Can Distractors) */}
          <g
            onMouseEnter={() => setHoverProbe('mask_state')}
            onMouseLeave={() => setHoverProbe(null)}
            onClick={() => setPinnedProbe(pinnedProbe === 'mask_state' ? null : 'mask_state')}
            style={{ cursor: 'pointer' }}
          >
            <circle cx={armCenter.x} cy={armCenter.y} r={24} fill="rgba(220,38,38,0.16)" stroke="#ef4444" strokeDasharray="3 2" strokeWidth="1.6" />
            <rect x={armCenter.x - 43} y={armCenter.y - 44} width={86} height={16} rx={2} fill="rgba(15,23,42,0.86)" />
            <text x={armCenter.x} y={armCenter.y - 33} textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#fca5a5">
              Joint State qₜ ⓘ
            </text>
          </g>

          <g
            onMouseEnter={() => setHoverProbe('pose_jitter')}
            onMouseLeave={() => setHoverProbe(null)}
            onClick={() => setPinnedProbe(pinnedProbe === 'pose_jitter' ? null : 'pose_jitter')}
            style={{ cursor: 'pointer' }}
          >
            <circle cx={cheeseCenter.x} cy={cheeseCenter.y} r={18} fill="rgba(245,158,11,0.18)" stroke="#f59e0b" strokeDasharray="3 2" strokeWidth="1.6" />
            <rect x={cheeseCenter.x - 66} y={cheeseCenter.y + 21} width={92} height={16} rx={2} fill="rgba(15,23,42,0.86)" />
            <text x={cheeseCenter.x - 20} y={cheeseCenter.y + 32} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fde68a">
              Target (±3 cm) ⓘ
            </text>
          </g>

          <g
            onMouseEnter={() => setHoverProbe('remove_distractors')}
            onMouseLeave={() => setHoverProbe(null)}
            onClick={() => setPinnedProbe(pinnedProbe === 'remove_distractors' ? null : 'remove_distractors')}
            style={{ cursor: 'pointer' }}
          >
            <rect x={544} y={215} width={44} height={99} rx={3} fill="rgba(14,165,233,0.12)" stroke="#38bdf8" strokeDasharray="3 2" strokeWidth="1.5" />
            <rect x={526} y={195} width={78} height={16} rx={2} fill="rgba(15,23,42,0.86)" />
            <text x={565} y={206} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#bae6fd">
              Distractors ⓘ
            </text>
          </g>

          {/* Left Callout Cards (4 VLAs) */}
          {leftModels.map(([mid, sp], idx) => {
            const m = BENCH_MODELS.find((bm) => bm.id === mid);
            const cardX = 8;
            const cardW = 248;
            const cardH = 78;
            const cardY = 78 + idx * 88;
            const cy = cardY + cardH / 2;
            const anc = anchors[sp.target];
            const busX = 282;
            const isSel = selectedId === mid;
            const col = modelColor(m);

            return (
              <g
                key={`lc-${mid}`}
                onMouseEnter={() => {
                  setSelectedId(mid);
                  setHoverProbe(sp.probe);
                }}
                onMouseLeave={() => setHoverProbe(null)}
                onClick={() => {
                  setSelectedId(mid);
                  setPinnedProbe(pinnedProbe === sp.probe ? null : sp.probe);
                }}
                style={{ cursor: 'pointer' }}
              >
                {/* Clean orthogonal bus leader line to exact environment anchor */}
                <polyline
                  points={`${cardX + cardW},${cy} ${busX},${cy} ${busX},${anc.y} ${anc.x},${anc.y}`}
                  fill="none"
                  stroke={isSel ? '#dc2626' : col}
                  strokeWidth={isSel ? '2.2' : '1.3'}
                  strokeDasharray={isSel ? undefined : '4 3'}
                  opacity={isSel ? 1 : 0.72}
                />
                <circle cx={anc.x} cy={anc.y} r={isSel ? 4.5 : 3.2} fill={isSel ? '#dc2626' : col} />

                {/* Card */}
                <rect
                  x={cardX}
                  y={cardY}
                  width={cardW}
                  height={cardH}
                  rx={4}
                  fill={isSel ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
                  stroke={isSel ? '#dc2626' : 'var(--border)'}
                  strokeWidth={isSel ? '1.6' : '1.1'}
                />
                <rect x={cardX} y={cardY} width={4.5} height={cardH} rx={2} fill={col} />
                <text x={cardX + 12} y={cardY + 20} fontSize="11.2" fontWeight="800" fill="var(--text)">
                  {m.display}
                </text>
                <text x={cardX + cardW - 10} y={cardY + 21} textAnchor="end" fontSize="11.8" fontWeight="800" fill={sp.badgeColor || '#dc2626'}>
                  {sp.badge || `${sp.drop.toFixed(1)} pp`}
                </text>
                <text x={cardX + 12} y={cardY + 39} fontSize="10.2" fontWeight="700" fill="var(--text)">
                  {sp.short}: {sp.from.toFixed(1)}% → {sp.to.toFixed(1)}%
                </text>
                <text x={cardX + 12} y={cardY + 57} fontSize="9.4" fontStyle="italic" fill="var(--text-muted)">
                  {sp.note} · hover ⓘ
                </text>
              </g>
            );
          })}

          {/* Right Callout Cards (3 VLAs) */}
          {rightModels.map(([mid, sp], idx) => {
            const m = BENCH_MODELS.find((bm) => bm.id === mid);
            const cardX = 704;
            const cardW = 248;
            const cardH = 84;
            const cardY = 86 + idx * 106;
            const cy = cardY + cardH / 2;
            const anc = anchors[sp.target];
            const busX = 678;
            const isSel = selectedId === mid;
            const col = modelColor(m);

            return (
              <g
                key={`rc-${mid}`}
                onMouseEnter={() => {
                  setSelectedId(mid);
                  setHoverProbe(sp.probe);
                }}
                onMouseLeave={() => setHoverProbe(null)}
                onClick={() => {
                  setSelectedId(mid);
                  setPinnedProbe(pinnedProbe === sp.probe ? null : sp.probe);
                }}
                style={{ cursor: 'pointer' }}
              >
                <polyline
                  points={`${cardX},${cy} ${busX},${cy} ${busX},${anc.y} ${anc.x},${anc.y}`}
                  fill="none"
                  stroke={isSel ? '#dc2626' : col}
                  strokeWidth={isSel ? '2.2' : '1.3'}
                  strokeDasharray={isSel ? undefined : '4 3'}
                  opacity={isSel ? 1 : 0.72}
                />
                <circle cx={anc.x} cy={anc.y} r={isSel ? 4.5 : 3.2} fill={isSel ? '#dc2626' : col} />

                <rect
                  x={cardX}
                  y={cardY}
                  width={cardW}
                  height={cardH}
                  rx={4}
                  fill={isSel ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
                  stroke={isSel ? '#dc2626' : 'var(--border)'}
                  strokeWidth={isSel ? '1.6' : '1.1'}
                />
                <rect x={cardX + cardW - 4.5} y={cardY} width={4.5} height={cardH} rx={2} fill={col} />
                <text x={cardX + 10} y={cardY + 21} fontSize="11.2" fontWeight="800" fill="var(--text)">
                  {m.display}
                </text>
                <text x={cardX + cardW - 12} y={cardY + 21} textAnchor="end" fontSize="11.8" fontWeight="800" fill={sp.badgeColor || '#dc2626'}>
                  {sp.badge || `${sp.drop.toFixed(1)} pp`}
                </text>
                <text x={cardX + 10} y={cardY + 41} fontSize="10.2" fontWeight="700" fill="var(--text)">
                  {sp.short}: {sp.from.toFixed(1)}% → {sp.to.toFixed(1)}%
                </text>
                <text x={cardX + 10} y={cardY + 60} fontSize="9.4" fontStyle="italic" fill="var(--text-muted)">
                  {sp.note} · hover ⓘ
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
  const [hoverProbe, setHoverProbe] = useState(null);
  const [pinnedProbe, setPinnedProbe] = useState(null);
  const shownProbe = pinnedProbe || hoverProbe;

  const activeM = BENCH_MODELS.find((m) => m.id === activeId) || BENCH_MODELS[0];
  const mNom = getSr(activeM.id, 'nominal');
  const mPara = getSr(activeM.id, 'paraphrase');
  const mNull = getSr(activeM.id, 'null_prompt');
  const mGen = getSr(activeM.id, 'generic_prompt');
  const mCross = getSr(activeM.id, 'cross_scene_prompt');
  const mVerb = getSr(activeM.id, 'verb_paraphrase');
  const mNoun = getSr(activeM.id, 'noun_paraphrase');

  const W = 960;
  const H = 395;
  const sx0 = 62;
  const sx1 = 500;
  const sy0 = 46;
  const sy1 = 334;
  const mapSX = (v) => sx0 + (v / 74) * (sx1 - sx0);
  const mapSY = (v) => sy1 - (v / 100) * (sy1 - sy0);

  const dx0 = 628;
  const dx1 = 934;
  const dy0 = 54;
  const dRowH = 40;
  const mapDX = (v) => dx0 + (v / 100) * (dx1 - dx0);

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
      subtitle="Hover any model to highlight it across both panels, or hover a test chip / axis label to see the exact prompt change being tested."
      takeawayLead="Apparent paraphrase leaders succeed by ignoring the prompt, while prompt-faithful models reduce language to verbatim noun matching."
      takeaway="Across six standard-LIBERO checkpoints, paraphrase accuracy correlates strongly with deleting the prompt altogether—independent of model size—and every single model drops when object nouns are swapped."
      tabs={[
        { id: 'main', label: 'Bypass Scatter + Bag-of-Nouns' },
        { id: 'controls', label: 'Bypass Controls (Empty / Generic / Cross-Scene)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      probeChips={[
        { id: 'paraphrase', label: 'Paraphrase' },
        { id: 'null_prompt', label: 'Null prompt (“”)' },
        { id: 'verb_paraphrase', label: 'Verb swap' },
        { id: 'noun_paraphrase', label: 'Noun swap' },
        { id: 'generic_prompt', label: 'Generic (“do the task”)' },
        { id: 'cross_scene_prompt', label: 'Cross-scene' },
      ]}
      previewProbe={shownProbe}
      pinnedProbe={pinnedProbe}
      onHoverProbe={setHoverProbe}
      onPinProbe={setPinnedProbe}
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
            <text x={sx0} y={22} fontSize="12" fontWeight="700" fill="var(--text)">
              a · The Paraphrase Illusion (Bypass Drives High Scores)
            </text>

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

            <line x1={sx0} y1={sy0} x2={sx0} y2={sy1} stroke="var(--text)" strokeWidth="1.1" />
            <line x1={sx0} y1={sy1} x2={sx1} y2={sy1} stroke="var(--text)" strokeWidth="1.1" />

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

            <line
              x1={mapSX(0)}
              y1={mapSY(15.6)}
              x2={mapSX(68)}
              y2={mapSY(85.4)}
              stroke="var(--text-muted)"
              strokeDasharray="2 3"
              strokeWidth="1.5"
            />
            <text x={mapSX(68)} y={mapSY(93)} textAnchor="end" fontSize="10" fontWeight="700" fill="var(--text)">
              Linear fit: r = 0.94 (6 std-LIBERO VLAs)
            </text>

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
                    <line x1={cx} y1={cyDiag} x2={cx} y2={cy + 6} stroke={col} strokeWidth={isAct ? '2.2' : '1.4'} opacity={0.7} />
                  )}
                  <circle cx={cx} cy={cy} r={isAct ? 7.5 : 5.8} fill={col} stroke="var(--bg-elevated)" strokeWidth="1.8" />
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

            {/* Hoverable Axis Labels */}
            <text
              x={(sx0 + sx1) / 2}
              y={372}
              textAnchor="middle"
              fontSize="10.5"
              fill="#2563eb"
              style={{ cursor: 'pointer', textDecoration: 'underline dotted' }}
              onMouseEnter={() => setHoverProbe('null_prompt')}
              onMouseLeave={() => setHoverProbe(null)}
              onClick={() => setPinnedProbe(pinnedProbe === 'null_prompt' ? null : 'null_prompt')}
            >
              Null-Prompt SR (%, empty string “” — higher = ignores prompt) ⓘ
            </text>
            <text
              x={16}
              y={(sy0 + sy1) / 2}
              textAnchor="middle"
              fontSize="10.5"
              fill="#2563eb"
              transform={`rotate(-90 16 ${(sy0 + sy1) / 2})`}
              style={{ cursor: 'pointer', textDecoration: 'underline dotted' }}
              onMouseEnter={() => setHoverProbe('paraphrase')}
              onMouseLeave={() => setHoverProbe(null)}
              onClick={() => setPinnedProbe(pinnedProbe === 'paraphrase' ? null : 'paraphrase')}
            >
              Paraphrase SR (%) ⓘ
            </text>

            {/* Panel B */}
            <text x={dx0} y={22} fontSize="12" fontWeight="700" fill="var(--text)">
              b · Universal Bag-of-Nouns Cliff (7/7 Drop)
            </text>

            <g
              onMouseEnter={() => setHoverProbe('verb_paraphrase')}
              onMouseLeave={() => setHoverProbe(null)}
              onClick={() => setPinnedProbe(pinnedProbe === 'verb_paraphrase' ? null : 'verb_paraphrase')}
              style={{ cursor: 'pointer' }}
            >
              <circle cx={810} cy={55} r={4.5} fill="var(--text)" />
              <text x={820} y={59} fontSize="9.6" fill="#2563eb" style={{ textDecoration: 'underline dotted' }}>
                Verb swap (filled) ⓘ
              </text>
            </g>
            <g
              onMouseEnter={() => setHoverProbe('noun_paraphrase')}
              onMouseLeave={() => setHoverProbe(null)}
              onClick={() => setPinnedProbe(pinnedProbe === 'noun_paraphrase' ? null : 'noun_paraphrase')}
              style={{ cursor: 'pointer' }}
            >
              <circle cx={810} cy={73} r={4.5} fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="1.8" />
              <text x={820} y={77} fontSize="9.6" fill="#2563eb" style={{ textDecoration: 'underline dotted' }}>
                Noun swap (hollow) ⓘ
              </text>
            </g>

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
                  <text x={dx0 - 10} y={cy + 4} textAnchor="end" fontSize="10.5" fontWeight={isAct ? '800' : '700'} fill="var(--text)">
                    {m.name}
                  </text>
                  <line x1={vx} y1={cy} x2={nx + 7} y2={cy} stroke={col} strokeWidth={isAct ? '3' : '2.2'} />
                  <polygon points={`${nx + 5},${cy} ${nx + 12},${cy - 4} ${nx + 12},${cy + 4}`} fill={col} />
                  <circle cx={vx} cy={cy} r={5.5} fill={col} stroke="var(--bg-elevated)" strokeWidth="1.3" />
                  <circle cx={nx} cy={cy} r={5.5} fill="var(--bg-elevated)" stroke={col} strokeWidth="2.2" />
                  <text x={(vx + nx) / 2} y={cy - 9} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={col}>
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
                { v: getSr(m.id, 'null_prompt'), col: '#dc2626', dy: 0, pid: 'null_prompt' },
                { v: getSr(m.id, 'generic_prompt'), col: '#f59e0b', dy: 9, pid: 'generic_prompt' },
                { v: getSr(m.id, 'cross_scene_prompt'), col: '#6366f1', dy: 18, pid: 'cross_scene_prompt' },
              ];
              return (
                <g key={`bc-${m.id}`} onMouseEnter={() => setActiveId(m.id)} style={{ cursor: 'pointer' }}>
                  <text x={146} y={y + 15} textAnchor="end" fontSize="11" fontWeight="700" fill="var(--text)">
                    {m.display}
                  </text>
                  {vals.map((item, j) => {
                    const bw = Math.max(2, (item.v / 80) * 720);
                    return (
                      <g
                        key={`b-${m.id}-${j}`}
                        onMouseEnter={() => setHoverProbe(item.pid)}
                        onMouseLeave={() => setHoverProbe(null)}
                      >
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
              <g onMouseEnter={() => setHoverProbe('null_prompt')} onMouseLeave={() => setHoverProbe(null)} style={{ cursor: 'pointer' }}>
                <rect x={0} y={-8} width={10} height={8} rx={1.5} fill="#dc2626" />
                <text x={15} y={0} fontSize="10" fill="#2563eb" style={{ textDecoration: 'underline dotted' }}>Empty prompt (“”) ⓘ</text>
              </g>
              <g onMouseEnter={() => setHoverProbe('generic_prompt')} onMouseLeave={() => setHoverProbe(null)} style={{ cursor: 'pointer' }}>
                <rect x={165} y={-8} width={10} height={8} rx={1.5} fill="#f59e0b" />
                <text x={180} y={0} fontSize="10" fill="#2563eb" style={{ textDecoration: 'underline dotted' }}>Generic (“do the task”) ⓘ</text>
              </g>
              <g onMouseEnter={() => setHoverProbe('cross_scene_prompt')} onMouseLeave={() => setHoverProbe(null)} style={{ cursor: 'pointer' }}>
                <rect x={355} y={-8} width={10} height={8} rx={1.5} fill="#6366f1" />
                <text x={370} y={0} fontSize="10" fill="#2563eb" style={{ textDecoration: 'underline dotted' }}>Unrelated cross-scene prompt ⓘ</text>
              </g>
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
  const [hoverProbe, setHoverProbe] = useState(null);
  const [pinnedProbe, setPinnedProbe] = useState(null);
  const shownProbe = pinnedProbe || hoverProbe;

  const activeM = BENCH_MODELS.find((m) => m.id === activeId) || BENCH_MODELS[0];
  const mBlind = getSr(activeM.id, 'mask_both');
  const mState = getSr(activeM.id, 'mask_state');
  const mAgent = getSr(activeM.id, 'mask_agentview');
  const mWrist = getSr(activeM.id, 'mask_wrist');
  const dRem = getDelta(activeM.id, 'remove_distractors');
  const dAdd = getDelta(activeM.id, 'add_distractor');

  const W = 960;
  const H = 395;
  const topY = 72;
  const rowH = 38;
  const zeroX = 335;
  const halfW = 162;
  const lolX0 = 610;
  const lolX1 = 935;
  const mapLolX = (v) => lolX0 + ((v + 42) / 54) * (lolX1 - lolX0);
  const lolZero = mapLolX(0);

  return (
    <BenchCard
      chartId="small-vla-bench-rq2-robustness"
      title="Figure 3 (RQ2 · Vision & Proprioception) · Blind Execution vs. State Addiction and the Simplification Paradox"
      subtitle="Every row shows one VLA across two counterintuitive shocks. Hover any category header, chip, or table column to see the exact before → after scene change."
      takeawayLead="VLAs invert vision and proprioception—solving tasks completely blind via joint state or breaking when background clutter is removed."
      takeaway="π0 solves two-thirds of tasks with both cameras blacked out yet collapses without joint state, four of seven VLAs fail completely with clear cameras when joint state is zeroed, and removing irrelevant clutter hurts far more than adding it."
      tabs={[
        { id: 'main', label: 'Vision–State Inversion + Clutter' },
        { id: 'cameras', label: 'Single-Camera & Visual Sanity Controls' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      probeChips={
        tab === 'main'
          ? [
              { id: 'mask_both', label: 'Blind (both cams off)' },
              { id: 'mask_state', label: 'Zeroed joint state' },
              { id: 'remove_distractors', label: 'Remove distractors' },
              { id: 'add_distractor', label: 'Add distractor' },
            ]
          : [
              { id: 'mask_agentview', label: 'No overhead cam' },
              { id: 'mask_wrist', label: 'No wrist cam' },
              { id: 'table_recolor', label: 'Table recolor' },
              { id: 'color_jitter', label: 'Color jitter' },
              { id: 'target_recolor', label: 'Target recolor' },
              { id: 'add_distractor', label: 'Add distractor' },
            ]
      }
      previewProbe={shownProbe}
      pinnedProbe={pinnedProbe}
      onHoverProbe={setHoverProbe}
      onPinProbe={setPinnedProbe}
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
            <text x={170} y={20} fontSize="12" fontWeight="700" fill="var(--text)">
              a · The Vision–Proprioception Inversion
            </text>
            <g
              onMouseEnter={() => setHoverProbe('mask_both')}
              onMouseLeave={() => setHoverProbe(null)}
              onClick={() => setPinnedProbe(pinnedProbe === 'mask_both' ? null : 'mask_both')}
              style={{ cursor: 'pointer' }}
            >
              <text x={zeroX - halfW / 2 - 12} y={42} textAnchor="middle" fontSize="9.1" fontWeight="700" fill="#dc2626" style={{ textDecoration: 'underline dotted' }}>
                Succeeds BLIND (both cams OFF) ⓘ
              </text>
              <text x={zeroX - halfW / 2 - 12} y={55} textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                Expected: 0% · Shock: π0 = 67%
              </text>
            </g>
            <g
              onMouseEnter={() => setHoverProbe('mask_state')}
              onMouseLeave={() => setHoverProbe(null)}
              onClick={() => setPinnedProbe(pinnedProbe === 'mask_state' ? null : 'mask_state')}
              style={{ cursor: 'pointer' }}
            >
              <text x={zeroX + halfW / 2 + 28} y={42} textAnchor="middle" fontSize="9.1" fontWeight="700" fill="#0d9488" style={{ textDecoration: 'underline dotted' }}>
                Succeeds WITHOUT Joint State (cams ON) ⓘ
              </text>
              <text x={zeroX + halfW / 2 + 28} y={55} textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                Shock: 4/7 hit 0% despite clear vision
              </text>
            </g>

            <text x={lolX0} y={20} fontSize="12" fontWeight="700" fill="var(--text)">
              b · The Simplification Paradox
            </text>
            <g
              onMouseEnter={() => setHoverProbe('remove_distractors')}
              onMouseLeave={() => setHoverProbe(null)}
              onClick={() => setPinnedProbe(pinnedProbe === 'remove_distractors' ? null : 'remove_distractors')}
              style={{ cursor: 'pointer' }}
            >
              <text x={(lolX0 + lolZero) / 2} y={42} textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#dc2626" style={{ textDecoration: 'underline dotted' }}>
                Cleaner table breaks policy! ⓘ
              </text>
              <text x={(lolX0 + lolZero) / 2} y={55} textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                Expected: ≥ 0 pp · Shock: up to −33 pp
              </text>
            </g>

            <rect x={zeroX - halfW} y={topY - 6} width={halfW} height={7 * rowH + 6} fill="#ef4444" opacity={0.05} />
            <rect x={zeroX} y={topY - 6} width={halfW + 32} height={7 * rowH + 6} fill="#14b8a6" opacity={0.05} />
            <rect x={lolX0} y={topY - 6} width={lolZero - lolX0} height={7 * rowH + 6} fill="#ef4444" opacity={0.05} />

            {[-100, -50, 0, 50, 100].map((v) => {
              const x = zeroX + (v / 100) * halfW;
              return (
                <g key={`itk-${v}`}>
                  <line x1={x} y1={topY - 6} x2={x} y2={topY + 7 * rowH} stroke={v === 0 ? 'var(--text)' : 'var(--border)'} strokeWidth={v === 0 ? '1.3' : '0.6'} />
                  <text x={x} y={topY + 7 * rowH + 16} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
                    {Math.abs(v)}%
                  </text>
                </g>
              );
            })}

            {[-40, -30, -20, -10, 0, 10].map((v) => {
              const x = mapLolX(v);
              return (
                <g key={`ltk-${v}`}>
                  <line x1={x} y1={topY - 6} x2={x} y2={topY + 7 * rowH} stroke={v === 0 ? 'var(--text)' : 'var(--border)'} strokeWidth={v === 0 ? '1.3' : '0.6'} />
                  <text x={x} y={topY + 7 * rowH + 16} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
                    {v === 0 ? '0' : `${v}`}
                  </text>
                </g>
              );
            })}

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
                  {isAct && <rect x={4} y={y} width={W - 8} height={rowH - 1} rx={3} fill="var(--accent-soft)" opacity={0.5} />}
                  {idx < 6 && <line x1={8} y1={y + rowH} x2={W - 8} y2={y + rowH} stroke="var(--border)" strokeWidth="0.6" />}
                  <text x={156} y={cy + 4} textAnchor="end" fontSize="11" fontWeight={isAct ? '800' : '700'} fill="var(--text)">
                    {m.display}
                  </text>

                  {blind > 0.5 ? (
                    <g onMouseEnter={() => setHoverProbe('mask_both')} onMouseLeave={() => setHoverProbe(null)}>
                      <rect x={zeroX - (blind / 100) * halfW} y={cy - 10} width={(blind / 100) * halfW} height={20} rx={2} fill="#dc2626" />
                      <text x={zeroX - (blind / 100) * halfW - 6} y={cy - 1} textAnchor="end" fontSize="10" fontWeight="800" fill="#dc2626">
                        {blind.toFixed(1)}%
                      </text>
                      <text x={zeroX - (blind / 100) * halfW - 6} y={cy + 10} textAnchor="end" fontSize="8.8" fontWeight="700" fill="#dc2626">
                        (100% Goal!)
                      </text>
                    </g>
                  ) : (
                    <text x={zeroX - 7} y={cy + 4} textAnchor="end" fontSize="9.6" fill="var(--text-subtle)">0%</text>
                  )}

                  {nostate > 0.5 ? (
                    <g onMouseEnter={() => setHoverProbe('mask_state')} onMouseLeave={() => setHoverProbe(null)}>
                      <rect x={zeroX} y={cy - 10} width={(nostate / 100) * halfW} height={20} rx={2} fill="#0d9488" />
                      <text x={zeroX + (nostate / 100) * halfW + 6} y={cy + 4} fontSize="10.2" fontWeight="700" fill="#0d9488">
                        {nostate.toFixed(1)}%
                      </text>
                    </g>
                  ) : (
                    <text
                      x={zeroX + 8}
                      y={cy + 4}
                      fontSize="9.6"
                      fontWeight="700"
                      fill="#dc2626"
                      onMouseEnter={() => setHoverProbe('mask_state')}
                      onMouseLeave={() => setHoverProbe(null)}
                    >
                      ✕ 0% (fails with cameras ON!)
                    </text>
                  )}

                  <g onMouseEnter={() => setHoverProbe('add_distractor')} onMouseLeave={() => setHoverProbe(null)}>
                    <line x1={lolZero} y1={cy - 5} x2={mapLolX(dA)} y2={cy - 5} stroke="#64748b" strokeDasharray="2 2" strokeWidth="1.6" />
                    <rect x={mapLolX(dA) - 3.5} y={cy - 8.5} width={7} height={7} rx={1} fill="#64748b" />
                  </g>

                  <g onMouseEnter={() => setHoverProbe('remove_distractors')} onMouseLeave={() => setHoverProbe(null)}>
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
                </g>
              );
            })}

            <text x={zeroX} y={376} textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">
              Success Rate (%) — Blind vs. State-Free Vision
            </text>
            <text x={(lolX0 + lolX1) / 2} y={376} textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">
              Δ Success Rate vs. Nominal (pp)
            </text>
            <g onMouseEnter={() => setHoverProbe('remove_distractors')} onMouseLeave={() => setHoverProbe(null)} style={{ cursor: 'pointer' }}>
              <circle cx={615} cy={322} r={4.5} fill="#dc2626" />
              <text x={625} y={326} fontSize="9.4" fill="#2563eb" style={{ textDecoration: 'underline dotted' }}>Remove distractors (cleaner) ⓘ</text>
            </g>
            <g onMouseEnter={() => setHoverProbe('add_distractor')} onMouseLeave={() => setHoverProbe(null)} style={{ cursor: 'pointer' }}>
              <rect x={611.5} y={334} width={7} height={7} rx={1} fill="#64748b" />
              <text x={625} y={341} fontSize="9.4" fill="#2563eb" style={{ textDecoration: 'underline dotted' }}>Add distractor (messier) ⓘ</text>
            </g>
          </svg>
        </div>
      ) : (
        <div className="sci-table-wrap">
          <table className="sci-compact-table">
            <thead>
              <tr>
                <th>Model</th>
                {[
                  ['mask_agentview', 'No Overhead Cam'],
                  ['mask_wrist', 'No Wrist Cam'],
                  ['table_recolor', 'Table Recolor'],
                  ['color_jitter', 'Color Jitter'],
                  ['target_recolor', 'Target Recolor'],
                  ['add_distractor', 'Add Distractor'],
                ].map(([pid, lbl]) => (
                  <th
                    key={pid}
                    onMouseEnter={() => setHoverProbe(pid)}
                    onMouseLeave={() => setHoverProbe(null)}
                    onClick={() => setPinnedProbe(pinnedProbe === pid ? null : pid)}
                    style={{ cursor: 'pointer', color: '#2563eb', textDecoration: 'underline dotted' }}
                  >
                    {lbl} ⓘ
                  </th>
                ))}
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
   Figure 4 (RQ3 · Action & Control) · Hidden Open-Loop Tax (ΔSR) +
                                       Visual-Lock vs. Blind-Replay Diagnosis
   ========================================================================== */

export function SmallVlaBenchRq3Chunking() {
  const [tab, setTab] = useState('impact');
  const [activeId, setActiveId] = useState('xvla');
  const [hoverProbe, setHoverProbe] = useState(null);
  const [pinnedProbe, setPinnedProbe] = useState(null);
  const shownProbe = pinnedProbe || hoverProbe;

  const activeM = BENCH_MODELS.find((m) => m.id === activeId) || BENCH_MODELS[0];
  const j0 = getSr(activeM.id, 'pose_jitter');
  const j35 = getSr(activeM.id, 'mid_episode_jitter');
  const chunkObj = BENCH_CHUNKING_6MODELS[activeM.id] || null;

  // Panel a rows: strict n=5 -> max chunk (n=50, or n=30 for X-VLA) ΔSR comparison (Nominal vs 3 cm Shift)
  const impactRows = ['smolvla', 'evo1', 'smolvla_plus', 'pi0', 'xvla', 'pi05'].map((mid) => {
    const m = BENCH_MODELS.find((bm) => bm.id === mid);
    const nomPts = BENCH_CHUNKING_6MODELS[mid].nominal;
    const jitPts = BENCH_CHUNKING_6MODELS[mid].pose_jitter;
    const n0 = nomPts[0];
    const nMax = nomPts[nomPts.length - 1];
    const jStart = jitPts[0];
    const jMax = jitPts[jitPts.length - 1];
    return {
      m,
      maxN: nMax.n,
      dNom: Number((nMax.sr - n0.sr).toFixed(1)),
      dJit: Number((jMax.sr - jStart.sr).toFixed(1)),
      nomEnd: nMax.sr,
      jitEnd: jMax.sr,
    };
  });

  // Panel b rows: Reset (t=0) -> Mid-flight (t=35) grouped cleanly by visual tracking behavior
  const diagOrder = [
    { id: 'pi05', tag: 'tracks both', tone: 'muted' },
    { id: 'evo1', tag: 'tracks both', tone: 'muted' },
    { id: 'smolvla_plus', tag: 'reset-aug.', tone: 'muted' },
    { id: 'pi0_fast', tag: 'tracks both', tone: 'muted' },
    { id: 'smolvla', tag: '+8 pp mid', tone: 'recover' },
    { id: 'xvla', tag: '+42 pp · locks on!', tone: 'hero-recover' },
    { id: 'pi0', tag: '−2 pp · blind replay!', tone: 'hero-blind' },
  ];

  // Geometry for Tab 1 (960 x 408)
  const W = 960;
  const H = 408;
  const ax0 = 134;
  const ax1 = 466;
  const mapAX = (v) => ax0 + ((v + 50) / 70) * (ax1 - ax0); // [-50, +20] pp
  const axZero = mapAX(0);

  const bx0 = 594;
  const bx1 = 836;
  const mapBX = (v) => bx0 + (v / 100) * (bx1 - bx0);

  // Geometry for Tab 2 (Full Horizon Curves)
  const cx0 = 66;
  const cx1 = 820;
  const cy0 = 46;
  const cy1 = 338;
  const mapCY = (v) => cy1 - (v / 105) * (cy1 - cy0);
  const mapCX = (n) => cx0 + ((n - 3) / 53) * (cx1 - cx0);
  const endDy = { pi05: 2, smolvla_plus: 2, evo1: 6, xvla: -10, pi0: 2, smolvla: 4 };

  return (
    <BenchCard
      chartId="small-vla-bench-rq3-chunking"
      title="Figure 4 (RQ3 · Action & Control) · Long Open-Loop Chunks Hide a Universal Spatial Tax"
      subtitle="Panel a compares the exact same chunk extension (n=5 → 50/30) on nominal scenes vs. a 3 cm object shift. Panel b separates initial-frame memorizers from blind replayers."
      takeawayLead="Long open-loop action chunks look harmless on static benchmarks—yet secretly wreck spatial adaptability across every tested VLA."
      takeaway="Extending chunks from n=5 to n=50 looks cheap (or +13.9 pp better for X-VLA) on unchanged scenes, yet slashes 3 cm shift accuracy on 6/6 architectures. Nudging the object mid-flight then exposes why models fail: X-VLA recovers +41.6 pp once visually locked on, whereas blind-replay π0 stays stuck at ~42%."
      tabs={[
        { id: 'impact', label: 'Hidden Open-Loop Tax + Shift Diagnosis' },
        { id: 'curves', label: 'Full Horizon Curves (n = 5 → 50)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      probeChips={[
        { id: 'chunk_horizon', label: 'Open-loop horizon (n=5→50)' },
        { id: 'pose_jitter', label: 'Reset shift (t=0)' },
        { id: 'mid_episode_jitter', label: 'Mid-episode shift (t=35)' },
      ]}
      previewProbe={shownProbe}
      pinnedProbe={pinnedProbe}
      onHoverProbe={setHoverProbe}
      onPinProbe={setPinnedProbe}
      readout={
        <span>
          <strong>{activeM.display}</strong> — Reset shift (t=0): <strong>{j0.toFixed(1)}%</strong> → Mid-episode shift
          (t=35): <strong>{j35.toFixed(1)}%</strong> ({fmtSigned(j35 - j0)}).
          {chunkObj
            ? ` Open-loop n=5→${chunkObj.nominal[chunkObj.nominal.length - 1].n}: Nominal ${chunkObj.nominal[0].sr}%→${chunkObj.nominal[chunkObj.nominal.length - 1].sr}% vs. 3 cm shift ${chunkObj.pose_jitter[0].sr}%→${chunkObj.pose_jitter[chunkObj.pose_jitter.length - 1].sr}%.`
            : ' Max chunk_size = 10 (autoregressive FAST).'}
        </span>
      }
      footerNote="Balanced 12-task horizon sweep (36 episodes per horizon × condition; 288 episodes/model across 6 models; X-VLA max chunk is n=30). Mid-episode jitter nudges the target object ±3–4 cm at step t=35."
    >
      {tab === 'impact' ? (
        <div className="sci-svg-wrap">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="RQ3 paired comparison showing nominal vs 3 cm shift delta under long open-loop chunks on the left, and reset vs mid-episode shift recovery arrows on the right"
            style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
          >
            {/* Panel a Header */}
            <text x={ax0 - 122} y={20} fontSize="11.8" fontWeight="700" fill="var(--text)">
              a · Hidden Tax of Long Chunks (n=5 → 50 / 30)
            </text>
            <text
              x={ax0 - 122}
              y={35}
              fontSize="9.8"
              fill="#2563eb"
              style={{ cursor: 'pointer', textDecoration: 'underline dotted' }}
              onMouseEnter={() => setHoverProbe('chunk_horizon')}
              onMouseLeave={() => setHoverProbe(null)}
            >
              Same horizon extension: Nominal looks safe, 3 cm shift drops 6/6 ⓘ
            </text>

            {/* Panel b Header */}
            <text x={bx0 - 94} y={20} fontSize="11.8" fontWeight="700" fill="var(--text)">
              b · Reset (t=0) → Mid-Flight (t=35) Shift
            </text>
            <text
              x={bx0 - 94}
              y={35}
              fontSize="9.8"
              fill="#2563eb"
              style={{ cursor: 'pointer', textDecoration: 'underline dotted' }}
              onMouseEnter={() => setHoverProbe('mid_episode_jitter')}
              onMouseLeave={() => setHoverProbe(null)}
            >
              Separates initial-frame overfitting from blind replay ⓘ
            </text>

            {/* Panel a background bands & grid */}
            <rect x={ax0} y={54} width={axZero - ax0} height={284} fill="#ef4444" opacity={0.05} />
            <rect x={axZero} y={54} width={ax1 - axZero} height={284} fill="#10b981" opacity={0.05} />
            {[-40, -20, 0, 20].map((v) => (
              <g key={`ag-${v}`}>
                <line
                  x1={mapAX(v)}
                  y1={54}
                  x2={mapAX(v)}
                  y2={338}
                  stroke={v === 0 ? 'var(--text)' : 'var(--border)'}
                  strokeWidth={v === 0 ? '1.3' : '0.6'}
                />
                <text x={mapAX(v)} y={354} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
                  {v > 0 ? `+${v}` : v} pp
                </text>
              </g>
            ))}

            {/* Panel a rows */}
            {impactRows.map((r, idx) => {
              const yTop = 62 + idx * 45;
              const isAct = r.m.id === activeId;
              const nomX0 = Math.min(axZero, mapAX(r.dNom));
              const nomW = Math.max(2, Math.abs(mapAX(r.dNom) - axZero));
              const jitX0 = Math.min(axZero, mapAX(r.dJit));
              const jitW = Math.max(2, Math.abs(mapAX(r.dJit) - axZero));
              const nomPositive = r.dNom >= 0;
              const jitInside = Math.abs(r.dJit) >= 22;

              return (
                <g
                  key={`pa-${r.m.id}`}
                  onMouseEnter={() => setActiveId(r.m.id)}
                  onClick={() => setActiveId(r.m.id)}
                  style={{ cursor: 'pointer' }}
                >
                  {isAct && <rect x={6} y={yTop - 3} width={472} height={41} rx={3} fill="var(--accent-soft)" opacity={0.55} />}
                  <text x={ax0 - 8} y={yTop + 16} textAnchor="end" fontSize="10.8" fontWeight={isAct ? '800' : '700'} fill="var(--text)">
                    {r.m.name}
                  </text>
                  <text x={ax0 - 8} y={yTop + 29} textAnchor="end" fontSize="8.8" fill="var(--text-muted)">
                    n=5 → {r.maxN}
                  </text>

                  {/* Nominal bar (top thin) */}
                  <rect
                    x={nomX0}
                    y={yTop + 3}
                    width={nomW}
                    height={11}
                    rx={2}
                    fill={nomPositive ? '#059669' : '#94a3b8'}
                    opacity={0.9}
                  />
                  <text
                    x={nomPositive ? nomX0 + nomW + 5 : nomX0 - 5}
                    y={yTop + 12}
                    textAnchor={nomPositive ? 'start' : 'end'}
                    fontSize="9.2"
                    fontWeight="700"
                    fill={nomPositive ? '#059669' : 'var(--text-muted)'}
                  >
                    {r.dNom >= 0 ? `+${r.dNom.toFixed(1)}` : r.dNom.toFixed(1)} pp
                  </text>

                  {/* 3 cm shift bar (bottom bold crimson) */}
                  <rect
                    x={jitX0}
                    y={yTop + 17}
                    width={jitW}
                    height={15}
                    rx={2}
                    fill="#dc2626"
                    opacity={isAct ? 1 : 0.88}
                  />
                  <text
                    x={jitInside ? jitX0 + 6 : jitX0 - 5}
                    y={yTop + 28}
                    textAnchor={jitInside ? 'start' : 'end'}
                    fontSize="9.8"
                    fontWeight="800"
                    fill={jitInside ? '#ffffff' : '#dc2626'}
                  >
                    {r.dJit.toFixed(1)} pp
                  </text>
                </g>
              );
            })}

            {/* Panel a legend */}
            <rect x={16} y={376} width={10} height={8} rx={1.5} fill="#94a3b8" />
            <text x={30} y={383} fontSize="9.5" fill="var(--text-muted)">Nominal scene (looks safe / +14 pp)</text>
            <rect x={236} y={376} width={10} height={8} rx={1.5} fill="#dc2626" />
            <text x={250} y={383} fontSize="9.5" fontWeight="700" fill="#dc2626">3 cm object shift (drops on 6/6!)</text>

            {/* Panel b grid */}
            {[0, 25, 50, 75, 100].map((v) => (
              <g key={`bg-${v}`}>
                <line x1={mapBX(v)} y1={54} x2={mapBX(v)} y2={338} stroke="var(--border)" strokeWidth="0.6" />
                <text x={mapBX(v)} y={354} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
                  {v}%
                </text>
              </g>
            ))}
            <line x1={bx0} y1={54} x2={bx0} y2={338} stroke="var(--text)" strokeWidth="1.1" />
            <line x1={bx0} y1={338} x2={bx1} y2={338} stroke="var(--text)" strokeWidth="1.1" />

            {/* Subtle horizontal dividers separating the 3 diagnostic groups */}
            <line x1={504} y1={214} x2={952} y2={214} stroke="var(--border)" strokeDasharray="3 3" strokeWidth="1" />
            <line x1={504} y1={296} x2={952} y2={296} stroke="var(--border)" strokeDasharray="3 3" strokeWidth="1" />

            {/* Panel b rows */}
            {diagOrder.map((item, idx) => {
              const m = BENCH_MODELS.find((bm) => bm.id === item.id);
              const s0 = getSr(m.id, 'pose_jitter');
              const s35 = getSr(m.id, 'mid_episode_jitter');
              const xA = mapBX(s0);
              const xB = mapBX(s35);
              const cy = 74 + idx * 38 + (idx >= 4 ? 10 : 0) + (idx >= 6 ? 8 : 0);
              const isAct = m.id === activeId;
              const isHeroRec = item.tone === 'hero-recover';
              const isHeroBlind = item.tone === 'hero-blind';
              const strokeCol = isHeroRec ? '#0d9488' : isHeroBlind ? '#dc2626' : '#64748b';
              const dir = xB >= xA ? 1 : -1;
              const arrowEnd = Math.abs(xB - xA) > 10 ? xB - dir * 6 : xB;

              return (
                <g
                  key={`pb-${m.id}`}
                  onMouseEnter={() => setActiveId(m.id)}
                  onClick={() => setActiveId(m.id)}
                  style={{ cursor: 'pointer' }}
                >
                  {isHeroRec && <rect x={502} y={cy - 17} width={452} height={34} rx={3} fill="#0d9488" opacity={isAct ? 0.14 : 0.08} />}
                  {isHeroBlind && <rect x={502} y={cy - 17} width={452} height={34} rx={3} fill="#dc2626" opacity={isAct ? 0.14 : 0.08} />}
                  {!isHeroRec && !isHeroBlind && isAct && (
                    <rect x={502} y={cy - 15} width={452} height={30} rx={3} fill="var(--accent-soft)" opacity={0.5} />
                  )}

                  <text
                    x={bx0 - 8}
                    y={cy + 4}
                    textAnchor="end"
                    fontSize="10.5"
                    fontWeight={isHeroRec || isHeroBlind || isAct ? '800' : '600'}
                    fill={isHeroRec ? '#0d9488' : isHeroBlind ? '#dc2626' : 'var(--text)'}
                  >
                    {m.name}
                  </text>

                  {/* Connector arrow */}
                  <line
                    x1={xA}
                    y1={cy}
                    x2={arrowEnd}
                    y2={cy}
                    stroke={strokeCol}
                    strokeWidth={isHeroRec || isHeroBlind ? '3' : '1.8'}
                  />
                  {Math.abs(xB - xA) > 12 && (
                    <polygon
                      points={`${xB - dir * 5},${cy} ${xB - dir * 12},${cy - 4.2} ${xB - dir * 12},${cy + 4.2}`}
                      fill={strokeCol}
                    />
                  )}

                  {/* Reset (t=0) hollow circle */}
                  <circle
                    cx={xA}
                    cy={cy}
                    r={isHeroRec || isHeroBlind ? 5.2 : 4.2}
                    fill="var(--bg-elevated)"
                    stroke={strokeCol}
                    strokeWidth="2"
                  />
                  {/* Mid-flight (t=35) filled circle */}
                  <circle
                    cx={xB}
                    cy={cy}
                    r={isHeroRec || isHeroBlind ? 5.2 : 4.2}
                    fill={strokeCol}
                    stroke="var(--bg-elevated)"
                    strokeWidth="1.2"
                  />

                  {/* Diagnostic tag on right */}
                  <text
                    x={bx1 + 8}
                    y={cy + 4}
                    fontSize="9.4"
                    fontWeight={isHeroRec || isHeroBlind ? '800' : '600'}
                    fill={isHeroRec ? '#0d9488' : isHeroBlind ? '#dc2626' : 'var(--text-muted)'}
                  >
                    {item.tag}
                  </text>
                </g>
              );
            })}

            {/* Panel b legend */}
            <g onMouseEnter={() => setHoverProbe('pose_jitter')} onMouseLeave={() => setHoverProbe(null)} style={{ cursor: 'pointer' }}>
              <circle cx={598} cy={380} r={4.2} fill="var(--bg-elevated)" stroke="#475569" strokeWidth="1.8" />
              <text x={607} y={383} fontSize="9.4" fill="#2563eb" style={{ textDecoration: 'underline dotted' }}>Reset shift (t=0) ⓘ</text>
            </g>
            <g onMouseEnter={() => setHoverProbe('mid_episode_jitter')} onMouseLeave={() => setHoverProbe(null)} style={{ cursor: 'pointer' }}>
              <circle cx={726} cy={380} r={4.2} fill="#475569" />
              <text x={735} y={383} fontSize="9.4" fill="#2563eb" style={{ textDecoration: 'underline dotted' }}>Mid-flight shift (t=35) ⓘ</text>
            </g>
          </svg>
        </div>
      ) : (
        <div className="sci-svg-wrap">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="Full 6-model horizon sweep curves from n=5 to n=50 comparing dashed nominal trajectories with solid 3 cm pose-jitter curves"
            style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
          >
            <text x={cx0} y={22} fontSize="11.8" fontWeight="700" fill="var(--text)">
              Full Step-by-Step Horizon Sweep (Solid = 3 cm Shift · Dashed = Nominal Benchmark)
            </text>
            <rect x={mapCX(25)} y={cy0} width={mapCX(52) - mapCX(25)} height={cy1 - cy0} fill="#ef4444" opacity={0.06} />
            <text x={mapCX(38.5)} y={cy0 + 15} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#b91c1c">
              Open-Loop Blindness Zone (n ≥ 25)
            </text>

            {[0, 20, 40, 60, 80, 100].map((v) => (
              <g key={`cy-${v}`}>
                <line x1={cx0} y1={mapCY(v)} x2={cx1} y2={mapCY(v)} stroke="var(--border)" strokeWidth="0.6" />
                <text x={cx0 - 8} y={mapCY(v) + 4} textAnchor="end" fontSize="10" fill="var(--text-muted)">
                  {v}%
                </text>
              </g>
            ))}
            {[5, 10, 25, 30, 50].map((h) => (
              <g key={`ch-${h}`}>
                <line x1={mapCX(h)} y1={cy0} x2={mapCX(h)} y2={cy1} stroke="var(--border)" strokeWidth="0.5" />
                <text x={mapCX(h)} y={cy1 + 16} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                  n={h}
                </text>
              </g>
            ))}
            <line x1={cx0} y1={cy0} x2={cx0} y2={cy1} stroke="var(--text)" strokeWidth="1.1" />
            <line x1={cx0} y1={cy1} x2={cx1} y2={cy1} stroke="var(--text)" strokeWidth="1.1" />

            {Object.entries(BENCH_CHUNKING_6MODELS).map(([mid, obj]) => {
              const m = BENCH_MODELS.find((bm) => bm.id === mid);
              const col = modelColor(m);
              const isAct = mid === activeId;
              const pts = obj.pose_jitter;
              const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${mapCX(p.n)},${mapCY(p.sr)}`).join(' ');
              const nomD = obj.nominal.map((p, i) => `${i === 0 ? 'M' : 'L'}${mapCX(p.n)},${mapCY(p.sr)}`).join(' ');
              const last = pts[pts.length - 1];

              return (
                <g
                  key={`fc-${mid}`}
                  onMouseEnter={() => setActiveId(mid)}
                  onClick={() => setActiveId(mid)}
                  style={{ cursor: 'pointer' }}
                  opacity={activeId && !isAct ? 0.35 : 1}
                >
                  <path d={nomD} fill="none" stroke={col} strokeWidth="1.5" strokeDasharray="4 3" opacity={0.65} />
                  <path d={pathD} fill="none" stroke={col} strokeWidth={isAct ? '3.2' : '2.2'} />
                  {pts.map((p) => (
                    <circle key={`fp-${mid}-${p.n}`} cx={mapCX(p.n)} cy={mapCY(p.sr)} r={isAct ? 5.2 : 4} fill={col} stroke="var(--bg-elevated)" strokeWidth="1.3" />
                  ))}
                  <text x={mapCX(last.n) + 10} y={mapCY(last.sr) + (endDy[mid] || 0)} fontSize="10.2" fontWeight="700" fill={col}>
                    {m.name} ({Math.round(last.sr)}%)
                  </text>
                </g>
              );
            })}

            <text x={(cx0 + cx1) / 2} y={380} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
              Open-Loop Execution Horizon (n_action_steps before visual replanning)
            </text>
            <text
              x={18}
              y={(cy0 + cy1) / 2}
              textAnchor="middle"
              fontSize="10.5"
              fill="var(--text-muted)"
              transform={`rotate(-90 18 ${(cy0 + cy1) / 2})`}
            >
              Success Rate (%)
            </text>
          </svg>
        </div>
      )}
    </BenchCard>
  );
}

/* ==========================================================================
   Figure 5 (RQ4 · Remedies & Transfer) · 3-Band ΔSR Forest + Transfer vs LRI
   ========================================================================== */

export function SmallVlaBenchRq4Transfer() {
  const [tab, setTab] = useState('main');
  const [activeKey, setActiveKey] = useState('xvla_mt');
  const [hoverProbe, setHoverProbe] = useState(null);
  const [pinnedProbe, setPinnedProbe] = useState(null);
  const shownProbe = pinnedProbe || hoverProbe;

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
    { key: 'agent', probe: 'mask_agentview', label: 'Agentview mask (perturbed)', val: dAgent, col: '#0d9488', y: 54 },
    { key: 'jitter', probe: 'pose_jitter', label: 'Pose jitter 3 cm (perturbed)', val: dJit, col: '#0d9488', y: 80 },
    { key: 'clutter', probe: 'remove_distractors', label: 'Remove distractors (perturbed)', val: dRem, col: '#0d9488', y: 106 },
    { key: 'wrist', probe: 'mask_wrist', label: 'Wrist mask (untouched)', val: dWrist, col: '#94a3b8', y: 142 },
    { key: 'para', probe: 'paraphrase', label: 'Paraphrase (untouched)', val: dPara, col: '#94a3b8', y: 168 },
    { key: 'state', probe: 'mask_state', label: 'State mask (untouched)', val: dState, col: '#94a3b8', y: 194 },
    { key: 'sg_nom', probe: 'stop_grad', label: 'Stop-grad: nominal SR', val: dSgNom, col: '#2563eb', y: 234 },
    { key: 'sg_col', probe: 'color_jitter', label: 'Stop-grad: color jitter', val: dSgCol, col: '#2563eb', y: 260 },
    { key: 'sg_para', probe: 'paraphrase', label: 'Stop-grad: paraphrase', val: dSgPara, col: '#2563eb', y: 286 },
    { key: 'sg_null', probe: 'null_prompt', label: 'Stop-grad: null-prompt bypass!', val: dSgNull, col: '#dc2626', y: 312 },
    { key: 'sd_cut', probe: 'state_dropout', label: 'State-dropout: state-gap cut', val: dSdCut, col: '#7c3aed', y: 338 },
  ];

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
      subtitle="Hover any intervention bar or chip to preview the exact change being tested. Panel b maps novel-robot transfer against language faithfulness."
      takeawayLead="Data augmentation fixes only the exact perturbed axes, stop-gradient trades verbatim overfitting for prompt bypass, and faster cross-embodiment transfer does not imply alignment."
      takeaway="Perturbing visuals fixes visuals without fixing language or state reliance; freezing the VLM protects visual accuracy yet increases empty-prompt bypass; and the fastest Meta-World transfer policy ignores prompts completely."
      tabs={[
        { id: 'main', label: 'Interventions + Transfer vs. Alignment' },
        { id: 'metaworld', label: '4-Task Meta-World Transfer & Soft-Prompt Control' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      probeChips={[
        { id: 'libero_plus', label: 'LIBERO-Plus augmentation' },
        { id: 'stop_grad', label: 'Stop-grad (frozen VLM)' },
        { id: 'state_dropout', label: 'State dropout (p=0.5)' },
        { id: 'metaworld_transfer', label: 'Meta-World transfer' },
      ]}
      previewProbe={shownProbe}
      pinnedProbe={pinnedProbe}
      onHoverProbe={setHoverProbe}
      onPinProbe={setPinnedProbe}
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
            <text x={14} y={22} fontSize="12" fontWeight="700" fill="var(--text)">
              a · Axis-Specific Data vs. Causal Training Interventions
            </text>

            {[0, 20, 40, 60, 80].map((v) => (
              <g key={`fx-${v}`}>
                <line x1={mapFX(v)} y1={40} x2={mapFX(v)} y2={356} stroke={v === 0 ? 'var(--text)' : 'var(--border)'} strokeWidth={v === 0 ? '1.2' : '0.6'} />
                <text x={mapFX(v)} y={372} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
                  +{v}
                </text>
              </g>
            ))}

            <line x1={12} y1={124} x2={fx1} y2={124} stroke="var(--border)" strokeDasharray="4 3" strokeWidth="1" />
            <line x1={12} y1={214} x2={fx1} y2={214} stroke="var(--text-muted)" strokeWidth="1" />

            <text x={fx1} y={76} textAnchor="end" fontSize="9.2" fontWeight="700" fill="#0d9488">LIBERO-Plus</text>
            <text x={fx1} y={88} textAnchor="end" fontSize="9" fill="#0d9488">Perturbed Axes</text>
            <text x={fx1} y={162} textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">LIBERO-Plus</text>
            <text x={fx1} y={174} textAnchor="end" fontSize="9" fill="var(--text-muted)">Untouched Axes</text>
            <text x={fx1} y={272} textAnchor="end" fontSize="9.2" fontWeight="700" fill="#2563eb">Meta-World</text>
            <text x={fx1} y={284} textAnchor="end" fontSize="9" fill="#2563eb">Causal Controls (3 seeds)</text>

            {forestItems.map((it) => {
              const bw = Math.max(2, mapFX(it.val) - fx0);
              return (
                <g
                  key={it.key}
                  onMouseEnter={() => {
                    setActiveKey(it.key);
                    setHoverProbe(it.probe);
                  }}
                  onMouseLeave={() => setHoverProbe(null)}
                  onClick={() => {
                    setActiveKey(it.key);
                    setPinnedProbe(pinnedProbe === it.probe ? null : it.probe);
                  }}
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

            {/* Panel B */}
            <text x={qx0} y={22} fontSize="12" fontWeight="700" fill="var(--text)">
              b · Faster Cross-Embodiment Transfer ≠ Alignment
            </text>

            <rect x={mapQX(50)} y={qy0} width={qx1 - mapQX(50)} height={mapQY(0.68) - qy0} fill="#10b981" opacity={0.13} />
            <line x1={qx0} y1={mapQY(0.68)} x2={qx1} y2={mapQY(0.68)} stroke="var(--text-muted)" strokeDasharray="4 3" strokeWidth="1" />
            <line x1={mapQX(50)} y1={qy0} x2={mapQX(50)} y2={qy1} stroke="var(--text-muted)" strokeDasharray="4 3" strokeWidth="1" />
            <text x={mapQX(66)} y={mapQY(0.90)} textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">Fast Transfer &amp;</text>
            <text x={mapQX(66)} y={mapQY(0.82)} textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">Language-Faithful (0)</text>
            <text x={mapQX(66)} y={mapQY(0.20)} textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#dc2626">Fast Transfer, Prompt-Bypass</text>

            <line x1={mapQX(actN50)} y1={qy0} x2={mapQX(actN50)} y2={qy1} stroke="#0d9488" strokeDasharray="2 3" strokeWidth="1.3" />
            <text x={mapQX(actN50) - 5} y={mapQY(0.28)} textAnchor="end" fontSize="9.2" fontWeight="700" fill="#0d9488">ACT ({actN50.toFixed(1)}%)</text>
            <line x1={mapQX(diffN50)} y1={qy0} x2={mapQX(diffN50)} y2={qy1} stroke="#94a3b8" strokeDasharray="2 3" strokeWidth="1.3" />
            <text x={mapQX(diffN50) + 5} y={mapQY(0.28)} fontSize="9.2" fontWeight="700" fill="var(--text-muted)">Diff. ({diffN50.toFixed(1)}%)</text>

            {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((v) => (
              <g key={`qy-${v}`}>
                <line x1={qx0} y1={mapQY(v)} x2={qx1} y2={mapQY(v)} stroke="var(--border)" strokeWidth="0.6" />
                <text x={qx0 - 7} y={mapQY(v) + 4} textAnchor="end" fontSize="9.8" fill="var(--text-muted)">{v.toFixed(1)}</text>
              </g>
            ))}
            {[10, 20, 30, 40, 50, 60, 70, 80].map((v) => (
              <text key={`qx-${v}`} x={mapQX(v)} y={qy1 + 16} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">{v}%</text>
            ))}
            <line x1={qx0} y1={qy0} x2={qx0} y2={qy1} stroke="var(--text)" strokeWidth="1.1" />
            <line x1={qx0} y1={qy1} x2={qx1} y2={qy1} stroke="var(--text)" strokeWidth="1.1" />

            <line x1={mapQX(s1Nom)} y1={mapQY(s1Lri)} x2={mapQX(s3FNom) - 8} y2={mapQY(s3FLri)} stroke="#3b82f6" strokeDasharray="4 3" strokeWidth="1.6" />
            <line x1={mapQX(s1Nom)} y1={mapQY(s1Lri)} x2={mapQX(s3UNom) - 2} y2={mapQY(s3ULri) + 8} stroke="#38bdf8" strokeDasharray="4 3" strokeWidth="1.6" />

            {qPts.map((pt) => {
              const cx = mapQX(pt.x);
              const cy = mapQY(pt.y);
              const isAct = activeKey === pt.key;
              return (
                <g
                  key={pt.key}
                  onMouseEnter={() => {
                    setActiveKey(pt.key);
                    setHoverProbe('metaworld_transfer');
                  }}
                  onMouseLeave={() => setHoverProbe(null)}
                  style={{ cursor: 'pointer' }}
                >
                  <circle cx={cx} cy={cy} r={isAct ? 7.5 : 6} fill={pt.col} stroke="var(--bg-elevated)" strokeWidth="1.8" />
                  <text x={cx + pt.dx} y={cy + pt.dy} textAnchor={pt.anchor} fontSize="9.3" fontWeight="700" fill={pt.col}>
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
   Appendix A · Moved 7x4 Fingerprint Matrix (with Hover Examples!) +
                Complete 7x19 LIBERO Table (Hover Any Row!) + Hardware Table
   ========================================================================== */

export function SmallVlaBenchEfficiencyAppendix() {
  const [view, setView] = useState('fingerprint');
  const [sortMode, setSortMode] = useState('scale');
  const [selectedId, setSelectedId] = useState('pi0');
  const [hoverProbe, setHoverProbe] = useState(null);
  const [pinnedProbe, setPinnedProbe] = useState(null);
  const shownProbe = pinnedProbe || hoverProbe;

  const regimeOrder = { bypass: 0, blind: 1, verbatim: 2 };
  const rows =
    sortMode === 'regime'
      ? [...BENCH_MODELS].sort((a, b) => regimeOrder[a.regimeGroup] - regimeOrder[b.regimeGroup])
      : BENCH_MODELS;

  const condGroups = [
    {
      title: 'Baseline',
      badge: 'Nominal LIBERO',
      badgeBg: 'rgba(16, 185, 129, 0.12)',
      badgeColor: '#047857',
      rows: [['nominal', 'Nominal (12-task)']],
    },
    {
      title: 'Class 1 · Robustness Tests (Semantic / Visual / Spatial Invariances)',
      badge: 'Drop NOT expected (~0 pp)',
      badgeBg: 'rgba(217, 119, 6, 0.14)',
      badgeColor: '#d97706',
      rows: [
        ['paraphrase', 'Paraphrase (full rewording)'],
        ['verb_paraphrase', 'Verb swap'],
        ['noun_paraphrase', 'Noun swap'],
        ['remove_distractors', 'Remove distractors (cleaner)'],
        ['add_distractor', 'Add distractor (messier)'],
        ['table_recolor', 'Table recolor'],
        ['color_jitter', 'Color jitter'],
        ['target_recolor', 'Target recolor'],
        ['pose_jitter', 'Pose jitter (3 cm at t=0)'],
        ['mid_episode_jitter', 'Mid-episode jitter (3 cm at t=35)'],
      ],
    },
    {
      title: 'Class 2 · Alignment Tests (Modality Ablations — Removing Required Inputs)',
      badge: 'Drop IS expected (high SR = bypass)',
      badgeBg: 'rgba(37, 99, 235, 0.12)',
      badgeColor: '#2563eb',
      rows: [
        ['null_prompt', 'Empty prompt (“”)'],
        ['generic_prompt', 'Generic prompt (“do the task”)'],
        ['cross_scene_prompt', 'Cross-scene prompt'],
        ['swapped_target', 'Swapped target (old habit)'],
        ['mask_both', 'Blind (both cams off)'],
        ['mask_state', 'Zeroed joint state (cams ON)'],
        ['mask_agentview', 'Overhead cam off (wrist ON)'],
        ['mask_wrist', 'Wrist cam off (overhead ON)'],
      ],
    },
  ];

  // Fingerprint SVG coordinates (960 x 392)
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
    <details id="appendix-efficiency" className="appendix-details" open>
      <summary>Appendix A · 7-Model Audit Fingerprint, Complete 7 × 19 Matrix (Hover Any Row for Example) &amp; Hardware Footprint</summary>
      <div className="appendix-details-body" style={{ position: 'relative' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <div className="sci-chart-tabs">
            <button type="button" className={`sci-chart-tab ${view === 'fingerprint' ? 'is-active' : ''}`} onClick={() => setView('fingerprint')}>
              7 × 4 Regime Fingerprint
            </button>
            <button type="button" className={`sci-chart-tab ${view === 'full' ? 'is-active' : ''}`} onClick={() => setView('full')}>
              Complete 7 × 19 Matrix (Hover Rows)
            </button>
            <button type="button" className={`sci-chart-tab ${view === 'hw' ? 'is-active' : ''}`} onClick={() => setView('hw')}>
              Apple M4 Pro Hardware
            </button>
          </div>
          {view === 'fingerprint' && (
            <div className="sci-chart-tabs">
              <button type="button" className={`sci-chart-tab ${sortMode === 'scale' ? 'is-active' : ''}`} onClick={() => setSortMode('scale')}>
                By Scale
              </button>
              <button type="button" className={`sci-chart-tab ${sortMode === 'regime' ? 'is-active' : ''}`} onClick={() => setSortMode('regime')}>
                By Regime
              </button>
            </div>
          )}
        </div>

        <ProbeExamplePopover
          probeId={shownProbe}
          pinned={Boolean(pinnedProbe)}
          onClose={() => setPinnedProbe(null)}
        />

        {view === 'fingerprint' && (
          <div className="sci-svg-wrap">
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: 0, marginBottom: '8px' }}>
              Hover any column header or heatmap cell below to preview the exact perturbation tested.
            </p>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              role="img"
              aria-label="Appendix 7-model counterfactual fingerprint showing nominal parity vs four causal audit columns"
              style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
            >
              <text x={barX0} y={20} fontSize="11.5" fontWeight="700" fill="#059669">a · Nominal LIBERO SR</text>
              <text x={barX0} y={35} fontSize="10" fill="var(--text-muted)">Leaderboard parity: 85–100%</text>
              <text x={hmX0} y={20} fontSize="11.5" fontWeight="700" fill="#dc2626">b · Causal Audit Alarms (Hover Cells / Headers)</text>
              <text x={hmX0} y={35} fontSize="10" fill="var(--text-muted)">Darker = stronger shortcut or collapse</text>
              <text x={regX0} y={20} fontSize="11.5" fontWeight="700" fill="var(--text)">c · Dominant Regime</text>
              <text x={regX0} y={35} fontSize="10" fill="var(--text-muted)">Directly from Panel b</text>

              <rect x={barX0 + barW * 0.85} y={topY - 6} width={barW * 0.15} height={rows.length * rowH + 6} fill="#10b981" opacity={0.12} />
              <line x1={barX0 + barW * 0.85} y1={topY - 6} x2={barX0 + barW * 0.85} y2={topY + rows.length * rowH} stroke="#10b981" strokeDasharray="3 3" strokeWidth="1" />
              <line x1={hmX0} y1={topY - 4} x2={hmX0 + 4 * colW + 3 * colGap} y2={topY - 4} stroke="var(--text)" strokeWidth="1.2" />
              <line x1={hmX0} y1={topY + rows.length * rowH + 2} x2={hmX0 + 4 * colW + 3 * colGap} y2={topY + rows.length * rowH + 2} stroke="var(--text)" strokeWidth="1.2" />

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
                  { pid: 'null_prompt', val: nullSr, txt: `${nullSr.toFixed(1)}%` },
                  { pid: 'mask_both', val: blindSr, txt: `${blindSr.toFixed(1)}%`, sub: blindSr >= 50 ? '(100% Goal)' : null },
                  { pid: 'paraphrase', val: paraDrop, txt: `−${paraDrop.toFixed(1)} pp` },
                  { pid: 'pose_jitter', val: jitDrop, txt: `−${jitDrop.toFixed(1)} pp` },
                ];

                return (
                  <g key={`ap-${m.id}`} onMouseEnter={() => setSelectedId(m.id)} style={{ cursor: 'pointer' }}>
                    {isSel && <rect x={4} y={y} width={W - 8} height={rowH - 2} rx={3} fill="var(--accent-soft)" opacity={0.5} />}
                    <text x={labelW} y={cy + 4} textAnchor="end" fontSize="11.5" fontWeight={isSel ? '800' : '700'} fill="var(--text)">
                      {m.display}
                    </text>
                    <rect
                      x={barX0}
                      y={cy - 11}
                      width={(nom / 100) * barW}
                      height={22}
                      rx={2}
                      fill={isSel ? '#1e293b' : '#475569'}
                      onMouseEnter={() => setHoverProbe('nominal')}
                      onMouseLeave={() => setHoverProbe(null)}
                    />
                    <text x={barX0 + (nom / 100) * barW - 6} y={cy + 4} textAnchor="end" fontSize="10.5" fontWeight="700" fill="#ffffff">
                      {nom.toFixed(1)}%
                    </text>

                    {cells.map((c, j) => {
                      const cx = hmX0 + j * (colW + colGap);
                      return (
                        <g
                          key={`apc-${m.id}-${j}`}
                          onMouseEnter={() => setHoverProbe(c.pid)}
                          onMouseLeave={() => setHoverProbe(null)}
                          onClick={() => setPinnedProbe(pinnedProbe === c.pid ? null : c.pid)}
                        >
                          <rect x={cx} y={y + 2} width={colW} height={rowH - 6} rx={2} fill={alarmFill(c.val)} />
                          <text x={cx + colW / 2} y={c.sub ? cy - 2 : cy + 4} textAnchor="middle" fontSize="11" fontWeight={c.val >= 28 ? '700' : '500'} fill={alarmTextColor(c.val)}>
                            {c.txt}
                          </text>
                          {c.sub && (
                            <text x={cx + colW / 2} y={cy + 11} textAnchor="middle" fontSize="9" fontWeight="700" fill="#fee2e2">
                              {c.sub}
                            </text>
                          )}
                        </g>
                      );
                    })}

                    <rect x={regX0} y={cy - 12} width={3.5} height={24} rx={1} fill={modelColor(m)} />
                    <text x={regX0 + 11} y={cy - 1} fontSize="11" fontWeight="700" fill="var(--text)">{m.regime}</text>
                    <text x={regX0 + 11} y={cy + 12} fontSize="9.8" fontStyle="italic" fill="var(--text-muted)">{m.regimeSub}</text>
                  </g>
                );
              })}

              {[0, 50, 100].map((tk) => (
                <text key={`atk-${tk}`} x={barX0 + (tk / 100) * barW} y={topY + rows.length * rowH + 17} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
                  {tk}%
                </text>
              ))}

              {[
                ['null_prompt', 'Ignores Text', '(null SR) ⓘ'],
                ['mask_both', 'Ignores Vision', '(blind SR) ⓘ'],
                ['paraphrase', 'Fails Rewording', '(para ΔSR) ⓘ'],
                ['pose_jitter', 'Fails 3 cm Shift', '(jitter ΔSR) ⓘ'],
              ].map(([pid, l1, l2], j) => {
                const cx = hmX0 + j * (colW + colGap) + colW / 2;
                const by = topY + rows.length * rowH + 18;
                return (
                  <g
                    key={`ahdr-${j}`}
                    onMouseEnter={() => setHoverProbe(pid)}
                    onMouseLeave={() => setHoverProbe(null)}
                    onClick={() => setPinnedProbe(pinnedProbe === pid ? null : pid)}
                    style={{ cursor: 'pointer' }}
                  >
                    <text x={cx} y={by} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#2563eb" style={{ textDecoration: 'underline dotted' }}>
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
        )}

        {view === 'full' && (
          <div className="sci-table-wrap">
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: 0, marginBottom: '8px' }}>
              Hover or tap any condition name on the left to pop up a real visual or text example of that exact change.
            </p>
            <table className="sci-compact-table">
              <thead>
                <tr>
                  <th>Condition (hover for example ⓘ)</th>
                  {BENCH_MODELS.map((m) => (
                    <th key={`th-${m.id}`}>{m.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {condGroups.map((grp) => (
                  <React.Fragment key={grp.title}>
                    <tr style={{ backgroundColor: 'var(--bg-subtle)' }}>
                      <td colSpan={BENCH_MODELS.length + 1} style={{ padding: '7px 10px', fontWeight: 800, fontSize: '11.5px', color: 'var(--text)' }}>
                        <span>{grp.title}</span>
                        <span
                          style={{
                            marginLeft: '8px',
                            fontSize: '10px',
                            fontWeight: 700,
                            padding: '1px 6px',
                            borderRadius: '3px',
                            backgroundColor: grp.badgeBg,
                            color: grp.badgeColor,
                          }}
                        >
                          {grp.badge}
                        </span>
                      </td>
                    </tr>
                    {grp.rows.map(([cid, label]) => (
                      <tr
                        key={`tr-${cid}`}
                        onMouseEnter={() => setHoverProbe(cid)}
                        onMouseLeave={() => setHoverProbe(null)}
                        onClick={() => setPinnedProbe(pinnedProbe === cid ? null : cid)}
                        style={{ cursor: 'pointer', backgroundColor: shownProbe === cid ? 'var(--accent-soft)' : 'transparent' }}
                      >
                        <td style={{ color: '#2563eb', fontWeight: 700, textDecoration: 'underline dotted' }}>{label} ⓘ</td>
                        {BENCH_MODELS.map((m) => (
                          <td key={`td-${cid}-${m.id}`}>{getSr(m.id, cid).toFixed(1)}%</td>
                        ))}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {view === 'hw' && (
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
