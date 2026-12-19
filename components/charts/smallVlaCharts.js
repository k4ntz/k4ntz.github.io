'use client';

import React, { useEffect, useState } from 'react';

/* ==========================================================================
   Small VLA Architectural Guide (Part 1 of small-vla-bench)
   Interactive Swiss Editorial figures grounded in LeRobot v0.7.1 internals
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

function MathSym({ base, sub = null, sup = null, italic = true }) {
  return (
    <span className="math-sym">
      {italic ? <i>{base}</i> : base}
      {sub != null && <sub>{sub}</sub>}
      {sup != null && <sup>{sup}</sup>}
    </span>
  );
}

function ChartCard({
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
            {legend.map((item, idx) => (
              <span
                key={item.key || (typeof item.label === 'string' ? item.label : idx)}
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
                    borderRadius: item.circle ? '999px' : item.dashed ? '0' : '2px',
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
   Figure 1 · The Vision-Language-Action Paradigm Map (2023–2026)
   ========================================================================== */

const PARADIGM_COLS = [
  { id: 'visuomotor', x0: 66, x1: 244, label: '1. Visuomotor', sub: 'No VLM · Task-Specific', color: PAL.slate },
  { id: 'discrete', x0: 256, x1: 446, label: '2. Discrete / Parallel', sub: 'Tokenized or L1-OFT VLAs', color: PAL.amber },
  { id: 'flow', x0: 458, x1: 662, label: '3. Flow-Matching VLAs', sub: 'Continuous Action Experts', color: PAL.cobalt },
  { id: 'frontier', x0: 674, x1: 862, label: '4. Dual-Sys & World', sub: 'Humanoids & Latent Video', color: PAL.violet },
];

const TAXONOMY_MODELS = [
  {
    id: 'act',
    name: 'ACT',
    sub: '~50M',
    col: 'visuomotor',
    x: 155,
    y: 312,
    color: PAL.slate,
    evaluated: true,
    year: '2023',
    backbone: 'ResNet-18 + Proprio',
    actionHead: 'CVAE Transformer (one-shot chunk)',
    status: 'Standard non-VLA baseline',
    summary:
      'Introduced action chunking and exponential temporal ensembling without any VLM. Trains a CVAE encoder to absorb demonstration multimodality, then sets latent z = 0 at test time for fast single-pass chunk decoding.',
  },
  {
    id: 'diffusion',
    name: 'Diffusion Policy',
    sub: '~80M',
    col: 'visuomotor',
    x: 155,
    y: 258,
    color: PAL.teal,
    evaluated: true,
    year: '2023',
    backbone: 'ResNet-18 + SpatialSoftmax',
    actionHead: '1D Conditional U-Net (DDPM/DDIM)',
    status: 'Standard generative control baseline',
    summary:
      'Replaces deterministic regression with iterative score/noise denoising over multi-step horizons. Captures sharp multimodal trajectories cleanly without mode-averaging, though lacks web-scale visual-language priors.',
  },
  {
    id: 'rt2',
    name: 'RT-2',
    sub: '55B',
    col: 'discrete',
    x: 351,
    y: 80,
    color: PAL.amber,
    evaluated: false,
    year: '2023',
    backbone: 'PaLI-X / PaLM-E',
    actionHead: '256-bin Autoregressive Text Tokens',
    status: 'Pioneering — superseded at inference',
    summary:
      'Proved web-pretrained VLMs can directly emit robot actions as discretized text strings, unlocking semantic generalization — but single-step autoregressive decoding was far too slow (~1–3 Hz) for dexterous control.',
  },
  {
    id: 'openvla',
    name: 'OpenVLA',
    sub: '7B',
    col: 'discrete',
    x: 316,
    y: 132,
    color: PAL.amber,
    evaluated: false,
    year: '2024',
    backbone: 'Prismatic (SigLIP + DINOv2 + Llama-2)',
    actionHead: '256-bin Autoregressive Tokens',
    status: 'Legacy baseline (replaced by OFT)',
    summary:
      'First widely adopted open-weight 7B VLA. Sequential 7-token decoding capped execution at ~3–5 Hz and introduced quantization jitter on tight-tolerance grasps.',
  },
  {
    id: 'openvla_oft',
    name: 'OpenVLA-OFT',
    sub: '7B',
    col: 'discrete',
    x: 388,
    y: 178,
    color: PAL.orange,
    evaluated: false,
    year: '2025',
    backbone: 'OpenVLA-7B + FiLM Proprio',
    actionHead: 'Parallel Bidirectional L1 Chunks',
    status: 'Active open-weight recipe (~26× faster)',
    summary:
      'Swapped OpenVLA’s causal discrete decoding for bidirectional parallel continuous chunk regression — confirming that even OpenVLA’s authors moved away from autoregressive per-bin execution.',
  },
  {
    id: 'pi0_fast',
    name: 'π₀-FAST',
    sub: '3.0B',
    col: 'discrete',
    x: 351,
    y: 230,
    color: PAL.orange,
    evaluated: false,
    year: '2025',
    backbone: 'PaliGemma-3B',
    actionHead: 'DCT + BPE Discrete Trajectory Tokens',
    status: 'Now used for training-time supervision',
    summary:
      'Compresses high-frequency trajectories via Discrete Cosine Transform + BPE so autoregressive VLMs learn smooth motion 5× faster — now most influential as a training-time VLM supervisor inside π₀.₅.',
  },
  {
    id: 'pi05',
    name: 'π₀.₅',
    sub: '~3.0B',
    col: 'flow',
    x: 560,
    y: 132,
    color: PAL.violet,
    evaluated: true,
    year: '2025',
    backbone: 'PaliGemma-3B (18L Gemma-2B + SigLIP)',
    actionHead: 'Gemma-300M Flow Expert + adaRMSNorm',
    status: 'Industry reference · Benchmarked',
    summary:
      'Pairs a 2B VLM with a 300M continuous flow-matching action expert via joint block-causal MoE attention. Uses Knowledge Insulation (detached VLM K/V) so FAST tokens & subtasks train the VLM while flow matching handles 50-step continuous execution.',
  },
  {
    id: 'xvla',
    name: 'X-VLA',
    sub: '~879M',
    col: 'flow',
    x: 560,
    y: 212,
    color: PAL.teal,
    evaluated: true,
    year: '2025',
    backbone: 'Florence-2 Encoder (Decoder Dropped)',
    actionHead: '24L Soft-Prompted Flow DiT (EE6D)',
    status: 'Compact cross-embodiment · Benchmarked',
    summary:
      'Replaces heavy autoregressive VLMs with an encoder-only Florence-2 backbone and 32 learnable embodiment soft prompts per robot domain. Predicts clean EE6D action chunks directly (x₀-parameterized flow) inside a fully bidirectional transformer.',
  },
  {
    id: 'smolvla',
    name: 'SmolVLA',
    sub: '~450M',
    col: 'flow',
    x: 560,
    y: 288,
    color: PAL.cobalt,
    evaluated: true,
    year: '2025',
    backbone: 'SmolVLM2-500M (16L Truncated)',
    actionHead: '16L 0.75× Interleaved Flow Expert',
    status: 'Edge-first compact VLA · Benchmarked',
    summary:
      'Compresses visual input to 64 tokens/view via PixelShuffle, skips the top half of VLM layers, and alternates causal action self-attention with VLM KV cross-attention — running comfortably in <1 GB MPS memory.',
  },
  {
    id: 'groot',
    name: 'GR00T N1.x',
    sub: '~3B',
    col: 'frontier',
    x: 768,
    y: 118,
    color: PAL.violet,
    evaluated: false,
    year: '2025–26',
    backbone: 'Eagle-2 / Cosmos-Reason VLM (Sys 2)',
    actionHead: '32L Flow-Matching DiT (Sys 1)',
    status: 'Open-weight industrial humanoid leader',
    summary:
      'Explicitly separates a slower reasoning VLM (System 2) from a high-frequency flow-matching Diffusion Transformer motor head (System 1), co-trained across human egocentric video, synthetic sim, and real humanoid teleop.',
  },
  {
    id: 'helix',
    name: 'Helix / Gemini Rob.',
    sub: 'Dual-Sys',
    col: 'frontier',
    x: 768,
    y: 196,
    color: PAL.rose,
    evaluated: false,
    year: '2025–26',
    backbone: '7B+ VLM @ 5–10 Hz (System 2)',
    actionHead: '80M–300M Visuomotor @ 100–200 Hz',
    status: 'Production humanoid & bimanual trend',
    summary:
      'Production dual-system stacks decouple semantic reasoning (5–10 Hz) from a lightweight continuous motor policy running asynchronously at 100–200 Hz, eliminating VLM latency from the closed-loop control cycle.',
  },
  {
    id: 'univla',
    name: 'LAPA / UniVLA',
    sub: 'Latent',
    col: 'frontier',
    x: 768,
    y: 282,
    color: PAL.emerald,
    evaluated: false,
    year: '2025',
    backbone: 'VLM + Inverse-Dynamics Video Tokenizer',
    actionHead: 'Latent Action Tokens → Decoder',
    status: 'Emerging video-pretraining frontier',
    summary:
      'Learns embodiment-agnostic latent actions directly from unlabeled internet human/robot videos via VQ-VAE inverse dynamics, then decodes those latents into robot-specific motor commands with minimal teleop data.',
  },
];

export function SmallVlaTaxonomyChart() {
  const [filterCol, setFilterCol] = useState('all');
  const [selectedId, setSelectedId] = useState('smolvla');

  const selected = TAXONOMY_MODELS.find((m) => m.id === selectedId) || TAXONOMY_MODELS[8];
  const tabs = [
    { id: 'all', label: 'All Paradigms' },
    { id: 'visuomotor', label: 'Visuomotor' },
    { id: 'discrete', label: 'Discrete / OFT' },
    { id: 'flow', label: 'Flow VLAs ★' },
    { id: 'frontier', label: 'Dual-Sys / Latent' },
  ];

  const yTicks = [
    { label: '50B+', y: 80 },
    { label: '7B', y: 132 },
    { label: '3B', y: 174 },
    { label: '1B', y: 218 },
    { label: '500M', y: 268 },
    { label: '50M', y: 316 },
  ];

  return (
    <ChartCard
      title="Figure 1 · The Vision-Language-Action Paradigm Map (2023–2026)"
      subtitle="Click any model to inspect its backbone, action head, and industry role. Highlighted double-border cards mark the 5 policies evaluated in small-vla-bench."
      takeaway="Industry has largely moved beyond slow autoregressive discrete bins (RT-2, OpenVLA) toward continuous Flow-Matching / Dual-System action chunks — retaining discrete FAST tokens mainly as training-time VLM supervision."
      tabs={tabs}
      activeTab={filterCol}
      onTabChange={setFilterCol}
      legend={[
        { label: 'Evaluated in small-vla-bench (5 models)', color: PAL.cobalt },
        { label: 'Context / Frontier models', color: PAL.slate },
        { label: 'Paradigm shift', color: PAL.orange, dashed: true },
      ]}
      readout={
        <div>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              <strong style={{ color: selected.color }}>{selected.name}</strong> ({selected.sub} · {selected.year})
            </span>
            <span className="sci-readout-pill">
              Backbone: <strong>{selected.backbone}</strong>
            </span>
            <span className="sci-readout-pill">
              Action Head: <strong>{selected.actionHead}</strong>
            </span>
            <span className="sci-readout-pill">
              Role: <strong>{selected.status}</strong>
            </span>
          </div>
          <div className="sci-readout-region">{selected.summary}</div>
        </div>
      }
      footerNote="Vertical positions reflect approximate total parameter scale (log axis); horizontal columns group models by action-decoding paradigm."
    >
      <div className="sci-chart-stage">
        <svg
          viewBox="0 0 880 370"
          className="sci-chart-svg"
          role="img"
          aria-label="Vision-Language-Action Paradigm Map across Visuomotor, Discrete, Flow-Matching, and Dual-System models"
          style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
        >
          <defs>
            <marker id="vla-tax-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={PAL.orange} />
            </marker>
            <marker id="vla-tax-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={PAL.cobalt} />
            </marker>
          </defs>

          {/* Column backdrop lanes */}
          {PARADIGM_COLS.map((c) => {
            const active = filterCol === 'all' || filterCol === c.id;
            const isFlow = c.id === 'flow';
            return (
              <g key={c.id} opacity={active ? 1 : 0.28}>
                <rect
                  x={c.x0}
                  y={16}
                  width={c.x1 - c.x0}
                  height={332}
                  rx="4"
                  fill={isFlow ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                  fillOpacity={isFlow ? 0.55 : 0.65}
                  stroke={isFlow ? PAL.cobalt : 'var(--border)'}
                  strokeOpacity={isFlow ? 0.45 : 0.9}
                  strokeWidth={isFlow ? 1.25 : 1}
                />
                <text x={(c.x0 + c.x1) / 2} y={34} textAnchor="middle" className="sci-group-kicker" style={{ fill: isFlow ? PAL.cobalt : 'var(--text)' }}>
                  {c.label}
                </text>
                <text x={(c.x0 + c.x1) / 2} y={48} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fill: 'var(--text-subtle)' }}>
                  {c.sub}
                </text>
              </g>
            );
          })}

          {/* Horizontal scale gridlines & Y ticks */}
          {yTicks.map((t) => (
            <g key={t.label}>
              <line x1={62} y1={t.y} x2={862} y2={t.y} className="sci-grid-line" strokeDasharray="2 4" opacity={0.55} />
              <text x={54} y={t.y + 3.5} textAnchor="end" className="sci-axis-tick">
                {t.label}
              </text>
            </g>
          ))}
          <text
            x={16}
            y={192}
            textAnchor="middle"
            transform="rotate(-90 16 192)"
            className="sci-axis-label"
          >
            Parameter Scale (log)
          </text>

          {/* Evolutionary transition arrows */}
          <g opacity={filterCol === 'all' ? 0.88 : 0.2}>
            {/* OpenVLA -> OpenVLA-OFT */}
            <path d="M 358 144 Q 374 152 380 158" fill="none" stroke={PAL.orange} strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#vla-tax-arrow)" />
            {/* pi0-FAST -> pi0.5 (training supervision) */}
            <path d="M 412 222 Q 454 186 492 144" fill="none" stroke={PAL.orange} strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#vla-tax-arrow)" />
            <rect x={426} y={176} width={58} height={15} rx="3" fill="var(--bg-elevated)" stroke={PAL.orange} strokeWidth="0.8" />
            <text x={455} y={186.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8.2px', fill: PAL.orange, fontWeight: 700 }}>
              FAST train
            </text>
            {/* Diffusion -> SmolVLA (chunking + continuous flow) */}
            <path d="M 225 262 Q 360 284 488 288" fill="none" stroke={PAL.cobalt} strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#vla-tax-arrow-blue)" />
            <rect x={282} y={286} width={160} height={15} rx="3" fill="var(--bg-elevated)" stroke={PAL.cobalt} strokeOpacity="0.45" strokeWidth="0.8" />
            <text x={362} y={296.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8.2px', fill: PAL.cobalt, fontWeight: 600 }}>
              continuous chunks + VLM priors
            </text>
            {/* pi0.5 -> GR00T */}
            <path d="M 628 132 Q 666 124 700 120" fill="none" stroke={PAL.cobalt} strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#vla-tax-arrow-blue)" />
          </g>

          {/* Model nodes */}
          {TAXONOMY_MODELS.map((m) => {
            const dimmed = filterCol !== 'all' && filterCol !== m.col;
            const isSel = m.id === selectedId;
            const boxW = m.name.length > 13 ? 138 : m.evaluated ? 126 : 114;
            const boxH = 38;
            return (
              <g
                key={m.id}
                transform={`translate(${m.x}, ${m.y})`}
                onClick={() => setSelectedId(m.id)}
                onMouseEnter={() => setSelectedId(m.id)}
                style={{ cursor: 'pointer', transition: 'opacity 0.18s ease' }}
                opacity={dimmed ? 0.22 : 1}
              >
                {m.evaluated && (
                  <rect
                    x={-boxW / 2 - 3.5}
                    y={-boxH / 2 - 3.5}
                    width={boxW + 7}
                    height={boxH + 7}
                    rx="5"
                    fill="none"
                    stroke={m.color}
                    strokeWidth={isSel ? 2 : 1.2}
                    strokeDasharray={isSel ? 'none' : '3 2'}
                  />
                )}
                <rect
                  x={-boxW / 2}
                  y={-boxH / 2}
                  width={boxW}
                  height={boxH}
                  rx="4"
                  fill="var(--bg-elevated)"
                  stroke={isSel ? m.color : 'var(--border-strong)'}
                  strokeWidth={isSel ? 2.2 : 1.2}
                />
                {/* Left accent strip */}
                <rect
                  x={-boxW / 2}
                  y={-boxH / 2}
                  width={4.5}
                  height={boxH}
                  rx="2"
                  fill={m.color}
                />
                <text
                  x={-boxW / 2 + 12}
                  y={-3}
                  style={{ fontFamily: 'var(--font-sans)', fontSize: '11.5px', fontWeight: 700, fill: 'var(--text)' }}
                >
                  {m.name}
                </text>
                <text
                  x={-boxW / 2 + 12}
                  y={12}
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fill: 'var(--text-muted)' }}
                >
                  {m.sub} · {m.year}
                </text>
                {m.evaluated && (
                  <g transform={`translate(${boxW / 2 - 14}, ${-boxH / 2 + 10})`}>
                    <rect x={-10} y={-7} width={20} height={13} rx="2.5" fill={m.color} />
                    <text x={0} y={2.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8px', fontWeight: 700, fill: '#ffffff' }}>
                      EVAL
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </ChartCard>
  );
}

/* ==========================================================================
   Figure 2 · Unified 5-Model Pipeline Explorer (LeRobot v0.7.1 Ground Truth)
   ========================================================================== */

const MODEL_PIPELINES = {
  smolvla: {
    id: 'smolvla',
    name: 'SmolVLA',
    params: '450M',
    color: PAL.cobalt,
    tag: 'Edge-first Flow VLA',
    control: 'Relative ΔEEF (7-DoF)',
    chunk: '50 predicted · 10 executed',
    mpsMem: '0.86 GB MPS (FP32)',
    split: [
      { label: 'Vision (SigLIP)', pct: 21, color: PAL.sky },
      { label: 'VLM Trunk (16L SmolLM2)', pct: 57, color: PAL.cobalt },
      { label: 'Flow Expert (16L 0.75×)', pct: 22, color: PAL.teal },
    ],
    stages: [
      {
        id: 'obs',
        title: '1. Vision & Proprio',
        short: 'SigLIP + PixelShuffle',
        sub: '512² → 64 tok / cam',
        badge: 'Frozen Vision',
        color: PAL.sky,
        detail:
          'Resizes dual 256×256 cameras with padding to 512×512, encodes patches with SigLIP, and applies PixelShuffle compression down to ~64 visual tokens per camera view. Robot proprioception (8-D padded to 32-D) is projected to a single continuous state token appended to the prefix.',
      },
      {
        id: 'lang',
        title: '2. Language Prompt',
        short: 'SmolLM2 Tokenizer',
        sub: 'max 48 text tokens',
        badge: 'Prefix Input',
        color: PAL.amber,
        detail:
          'Tokenizes the natural-language command into up to 48 tokens (SmolLM2 BPE). Image and language tokens attend to each other bidirectionally inside the VLM prefix; neither can attend forward to the state or action tokens.',
      },
      {
        id: 'backbone',
        title: '3. VLM Backbone',
        short: 'SmolVLM2 (16L Cut)',
        sub: 'Layer-skipped KV cache',
        badge: '~57% Params',
        color: PAL.cobalt,
        detail:
          'Drops the upper layers of SmolVLM2-500M and keeps only the first 16 transformer layers (num_vlm_layers=16), cutting prefill latency nearly in half while retaining mid-level grounded representations cached once per action chunk.',
      },
      {
        id: 'head',
        title: '4. Action Expert',
        short: 'Interleaved Flow Attn',
        sub: '0.75× width · 10 Euler',
        badge: 'Velocity Field v',
        color: PAL.teal,
        detail:
          'A 16-layer action expert at 0.75× VLM width alternates every layer between causal self-attention over the 50 noisy action tokens (even layers) and cross-attention into the cached VLM prefix K/V (odd layers). Integrates the learned velocity field from t = 1 → 0 in 10 Euler steps.',
      },
      {
        id: 'out',
        title: '5. Action Chunk',
        short: '50-Step Relative ΔEEF',
        sub: 'Exec 10 → ~56 Hz MPS',
        badge: '0.86 GB VRAM',
        color: PAL.emerald,
        detail:
          'Outputs 50 relative end-effector delta actions (Δx, Δy, Δz, Δrot, gripper) and executes the first n_action_steps = 10 before re-observing. Measured at 180 ms/chunk (~55.6 effective Hz) and 0.86 GB MPS memory on M4 Pro.',
      },
    ],
  },
  xvla: {
    id: 'xvla',
    name: 'X-VLA',
    params: '879M',
    color: PAL.teal,
    tag: 'Soft-Prompt Cross-Embodiment VLA',
    control: 'Absolute EE6D (10-D→7-DoF)',
    chunk: '30 predicted · 30 executed',
    mpsMem: '3.28 GB MPS (FP32)',
    split: [
      { label: 'Florence-2 Enc (DaViT+BART)', pct: 41, color: PAL.sky },
      { label: '24L Policy DiT (d=1024)', pct: 54, color: PAL.teal },
      { label: 'Soft Prompts & Domain Proj', pct: 5, color: PAL.amber },
    ],
    stages: [
      {
        id: 'obs',
        title: '1. Multi-View Split',
        short: 'DaViT Primary + Aux',
        sub: 'Wrist bypasses VLM!',
        badge: '2-Stream Vis',
        color: PAL.sky,
        detail:
          'Encodes all camera views via Florence-2’s DaViT vision tower, then splits them: only the primary 3rd-person view enters the BART language encoder with text, while auxiliary cameras (wrist cam) bypass the language encoder and enter the policy transformer directly as aux_visual_inputs.',
      },
      {
        id: 'lang',
        title: '2. Lang + Soft Prompts',
        short: 'BART-Enc + 32 Prompts',
        sub: '30 robot domains',
        badge: 'domain_id = 3',
        color: PAL.amber,
        detail:
          'Tokenizes language with BART (max 64 tokens) and looks up 32 learnable embodiment soft-prompt vectors (soft_prompt_hub) plus DomainAwareLinear projections specific to the target robot (domain_id=3 for LIBERO).',
      },
      {
        id: 'backbone',
        title: '3. VLM Backbone',
        short: 'Florence-2 Enc-Only',
        sub: 'Text decoder deleted',
        badge: 'Full BiDi',
        color: PAL.cobalt,
        detail:
          'Explicitly deletes Florence-2’s autoregressive text decoder (del language_model.decoder), running a single bidirectional encoder pass over [primary_view_tokens, text_tokens] to produce dense multimodal features.',
      },
      {
        id: 'head',
        title: '4. Policy Transformer',
        short: '24L Full-BiDi Flow',
        sub: 'd=1024 · 16H · 10 steps',
        badge: 'Direct x̂₀ Pred',
        color: PAL.teal,
        detail:
          'Concatenates [Action+Proprio+Time (30) | VLM feats | Aux wrist feats | 32 Soft Prompts] into a 24-layer standard pre-LN bidirectional Transformer. Unlike velocity flow matching, each step directly predicts the clean action â₀ and re-interpolates xₜ = t·x₁ + (1−t)·â₀.',
      },
      {
        id: 'out',
        title: '5. Action Chunk',
        short: '30-Step Abs. EE6D',
        sub: 'Exec 30 → ~58 Hz MPS',
        badge: '3.28 GB VRAM',
        color: PAL.emerald,
        detail:
          'Predicts continuous 6D rotation + 3D absolute end-effector coordinates (EE6D) + gripper logit, then converts to LIBERO absolute control targets. Measured at 518 ms/chunk (~58.0 effective Hz at n=30) and 3.28 GB MPS memory.',
      },
    ],
  },
  pi05: {
    id: 'pi05',
    name: 'π₀.₅',
    params: '~3.0B',
    color: PAL.violet,
    tag: '3B Scaling Reference VLA',
    control: 'Relative ΔEEF (7-DoF)',
    chunk: '50 predicted · 10 executed',
    mpsMem: '~6.5 GB MPS (BF16)',
    split: [
      { label: 'SigLIP-400M Vision', pct: 13, color: PAL.sky },
      { label: 'Gemma-2B VLM (18L, d=2048)', pct: 77, color: PAL.violet },
      { label: 'Gemma-300M Expert (18L, d=1024)', pct: 10, color: PAL.teal },
    ],
    stages: [
      {
        id: 'obs',
        title: '1. Vision & Text State',
        short: 'SigLIP-400M (224²)',
        sub: '256 tok/cam · State→Text',
        badge: 'Co-Trained',
        color: PAL.sky,
        detail:
          'Encodes each 224×224 camera view into 256 SigLIP visual tokens (4× higher spatial token density than SmolVLA). Uniquely, π₀.₅ discretizes robot proprioception into integer bins embedded right inside the text prompt instead of a separate continuous suffix token.',
      },
      {
        id: 'lang',
        title: '2. Subtask & FAST',
        short: 'PaliGemma Prompt',
        sub: 'max 200 tokens',
        badge: 'Open-World CoT',
        color: PAL.amber,
        detail:
          'Co-trained on heterogeneous web VQA, bounding boxes, high-level semantic subtask prediction, and discrete FAST action tokens — preserving strong linguistic grounding without catastrophic forgetting.',
      },
      {
        id: 'backbone',
        title: '3. Joint MoE Trunk',
        short: 'PaliGemma-3B (18L)',
        sub: '8Q/1KV · head_dim=256',
        badge: 'Knowledge Insul.',
        color: PAL.violet,
        detail:
          '18-layer Gemma-2B VLM (width 2048) runs in lockstep with an 18-layer Gemma-300M Action Expert (width 1024). Both share identical attention head geometry (8 Q heads, 1 KV head, head_dim=256) so Q/K/V concatenate cleanly inside every layer.',
      },
      {
        id: 'head',
        title: '4. Action Expert',
        short: 'Gemma-300M + adaRMS',
        sub: 'BiDi chunk · 10 Euler',
        badge: 'Velocity Field v',
        color: PAL.teal,
        detail:
          'Timestep t modulates every layer norm and gated residual via adaRMSNorm (adarms_cond). During training, Knowledge Insulation detaches VLM K/V on the action attention path; at inference, 50 action tokens attend bidirectionally to each other and one-way to the cached VLM KV.',
      },
      {
        id: 'out',
        title: '5. Action Chunk',
        short: '50-Step Relative ΔEEF',
        sub: 'Exec 10 (BF16 MPS)',
        badge: '3B Upper Bound',
        color: PAL.emerald,
        detail:
          'Generates 50 continuous action steps via 10 forward-Euler flow steps (t: 1 → 0) and executes 10 steps per chunk (official LeRobot LIBERO setting). Serves as our 6.5× parameter upper-bound anchor against SmolVLA and X-VLA.',
      },
    ],
  },
  act: {
    id: 'act',
    name: 'ACT',
    params: '~50M',
    color: PAL.slate,
    tag: 'Non-VLA CVAE Chunking Baseline',
    control: '4-DoF Sawyer (Meta-World)',
    chunk: '20 predicted · 20 executed',
    mpsMem: '<0.4 GB MPS (FP32)',
    split: [
      { label: 'ResNet-18 Backbone', pct: 23, color: PAL.sky },
      { label: 'CVAE Enc (Train Only)', pct: 18, color: PAL.amber },
      { label: '4L Enc + 7L Dec Transf.', pct: 59, color: PAL.slate },
    ],
    stages: [
      {
        id: 'obs',
        title: '1. ResNet Features',
        short: 'ResNet-18 + 2D Pos',
        sub: 'Spatial grid tokens',
        badge: 'No VLM',
        color: PAL.sky,
        detail:
          'Extracts a spatial 2D CNN feature map via ResNet-18 (ImageNet-pretrained), attaches 2D sinusoidal positional embeddings, and flattens patches into visual tokens alongside a linear-projected robot proprioception token.',
      },
      {
        id: 'lang',
        title: '2. Style Latent z',
        short: 'No Language Input',
        sub: 'CVAE z (z=0 at test)',
        badge: 'Single-Task',
        color: PAL.amber,
        detail:
          'Has zero language conditioning (one specialist policy per Meta-World task). During training, a 4-layer CVAE encoder compresses [CLS, proprio, ground-truth action chunk] into a 32-D latent style z; at inference, the CVAE encoder is discarded and z = 0.',
      },
      {
        id: 'backbone',
        title: '3. Scene Encoder',
        short: '4-Layer Transformer',
        sub: 'd=512 · 8 heads',
        badge: 'From Scratch',
        color: PAL.slate,
        detail:
          'Runs a lightweight 4-layer bidirectional Transformer Encoder jointly over [z_token, proprio_token, ResNet_spatial_tokens] to build a compact spatial memory of the scene.',
      },
      {
        id: 'head',
        title: '4. Action Decoder',
        short: '7-Layer Cross-Attn',
        sub: '1 Forward Pass!',
        badge: 'L1 + β·KL Loss',
        color: PAL.teal,
        detail:
          '20 learned positional action queries cross-attend to the encoder memory through a 7-layer DETR-style Transformer Decoder, emitting the entire 20-step chunk in a single non-iterative forward pass.',
      },
      {
        id: 'out',
        title: '5. Action Chunk',
        short: '20-Step Deterministic',
        sub: 'Optional exp. ensemble',
        badge: 'Ultra-Fast',
        color: PAL.emerald,
        detail:
          'Executes 20 open-loop steps (or smooths overlapping chunks with exponential weights wᵢ = exp(−m·i)). Tests how far pure task-specific visuomotor chunking goes with 10/25/50 demos before VLM priors help.',
      },
    ],
  },
  diffusion: {
    id: 'diffusion',
    name: 'Diffusion Policy',
    params: '~80M',
    color: PAL.orange,
    tag: 'Non-VLA Generative Control Baseline',
    control: '4-DoF Sawyer (Meta-World)',
    chunk: '16 horizon · 8 executed',
    mpsMem: '<0.5 GB MPS (FP32)',
    split: [
      { label: 'ResNet-18 + SpatialSoftmax', pct: 16, color: PAL.sky },
      { label: '1D Cond. U-Net + FiLM', pct: 84, color: PAL.orange },
    ],
    stages: [
      {
        id: 'obs',
        title: '1. Keypoint Vision',
        short: 'ResNet-18 + Softmax',
        sub: '2D spatial keypoints',
        badge: 'No VLM',
        color: PAL.sky,
        detail:
          'Passes RGB frames through ResNet-18 followed by SpatialSoftmax, which extracts expected (x, y) 2D spatial coordinates per feature channel — a strong geometric inductive bias for manipulation.',
      },
      {
        id: 'lang',
        title: '2. Obs Conditioning',
        short: 'Global Cond Vector',
        sub: 'n_obs_steps stacked',
        badge: 'Single-Task',
        color: PAL.amber,
        detail:
          'No language encoder. Concatenates SpatialSoftmax visual keypoints and robot proprioception across n_obs_steps into a single flat global_cond vector fed to every U-Net residual block.',
      },
      {
        id: 'backbone',
        title: '3. FiLM Modulation',
        short: 'Scale & Shift (γ, β)',
        sub: '[obs_cond, sin(k)]',
        badge: 'Every ResBlock',
        color: PAL.orange,
        detail:
          'Combines the sinusoidal diffusion timestep embedding k with global_cond and injects them into every 1D convolutional block via Feature-wise Linear Modulation (FiLM: h′ = γ·h + β).',
      },
      {
        id: 'head',
        title: '4. Denoising U-Net',
        short: '1D Conv U-Net',
        sub: 'DDPM / DDIM Denoiser',
        badge: 'Multimodal',
        color: PAL.rose,
        detail:
          'Iteratively denoises a [16 × action_dim] Gaussian noise trajectory through multi-scale 1D temporal convolutions with skip connections, predicting the injected noise ε at each step k.',
      },
      {
        id: 'out',
        title: '5. Action Horizon',
        short: '16-Step Horizon',
        sub: 'Exec 8 (Receding)',
        badge: 'No Mode Avg.',
        color: PAL.emerald,
        detail:
          'Predicts a 16-step trajectory and executes the middle 8 actions before replanning (receding-horizon control). Isolates generative multimodal decoding WITHOUT a pretrained VLM.',
      },
    ],
  },
};

export function SmallVlaPipelineExplorer() {
  const [modelId, setModelId] = useState('smolvla');
  const [stageIdx, setStageIdx] = useState(3);

  const model = MODEL_PIPELINES[modelId];
  const stage = model.stages[stageIdx] || model.stages[0];

  const tabs = [
    { id: 'smolvla', label: 'SmolVLA (450M)' },
    { id: 'xvla', label: 'X-VLA (879M)' },
    { id: 'pi05', label: 'π₀.₅ (3.0B)' },
    { id: 'act', label: 'ACT (50M)' },
    { id: 'diffusion', label: 'Diffusion (80M)' },
  ];

  // Coordinates for 5 crisp boxes across 880px width
  const boxW = 148;
  const boxH = 112;
  const gap = 24;
  const startX = 22;
  const boxY = 48;

  return (
    <ChartCard
      title="Figure 2 · Unified 5-Model Architecture Explorer (LeRobot v0.7.1 Internals)"
      subtitle="Switch between all five policies evaluated in small-vla-bench and click or hover any stage to inspect exact token bottlenecks, conditioning paths, and parameter splits."
      takeaway="All five architectures output multi-step continuous action chunks, yet differ fundamentally in vision token density (64 vs. 256/cam), where proprioception & auxiliary cameras enter, and how actions are decoded."
      tabs={tabs}
      activeTab={modelId}
      onTabChange={(id) => {
        setModelId(id);
      }}
      readout={
        <div>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              <strong style={{ color: model.color }}>{model.name}</strong> ({model.params})
            </span>
            <span className="sci-readout-pill">
              Stage: <strong style={{ color: stage.color }}>{stage.title}</strong>
            </span>
            <span className="sci-readout-pill">
              Control: <strong>{model.control}</strong>
            </span>
            <span className="sci-readout-pill">
              Chunk: <strong>{model.chunk}</strong>
            </span>
            <span className="sci-readout-pill">
              Footprint: <strong>{model.mpsMem}</strong>
            </span>
          </div>
          <div className="sci-readout-region">{stage.detail}</div>
        </div>
      }
      footerNote="Parameter splits and tensor conventions verified directly against LeRobot v0.7.1 policy implementations (modeling_smolvla.py, modeling_xvla.py, modeling_pi05.py, modeling_act.py, modeling_diffusion.py)."
    >
      <div className="sci-chart-stage">
        <svg
          viewBox="0 0 880 264"
          className="sci-chart-svg"
          role="img"
          aria-label={`Pipeline architecture diagram for ${model.name}`}
          style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
        >
          <defs>
            <marker id="vla-pipe-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--text-muted)" />
            </marker>
            <marker id="vla-pipe-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={model.color} />
            </marker>
          </defs>

          {/* Header tag strip inside SVG */}
          <text x={22} y={28} style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 700, fill: 'var(--text)' }}>
            {model.name} — {model.tag}
          </text>
          <text x={858} y={28} textAnchor="end" style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fill: 'var(--text-muted)' }}>
            Total: {model.params} · {model.mpsMem}
          </text>

          {/* Special bypass / shortcut arc for X-VLA (Aux wrist cam bypasses Florence-2) */}
          {modelId === 'xvla' && (
            <g>
              <path
                d={`M ${startX + boxW / 2} ${boxY + boxH} C ${startX + boxW / 2} ${boxY + boxH + 34}, ${startX + 3 * (boxW + gap) + boxW / 2} ${boxY + boxH + 34}, ${startX + 3 * (boxW + gap) + boxW / 2} ${boxY + boxH + 4}`}
                fill="none"
                stroke={PAL.teal}
                strokeWidth="1.7"
                strokeDasharray="5 3"
                markerEnd="url(#vla-pipe-arr-accent)"
              />
              <rect x={286} y={178} width={226} height={17} rx="3" fill="var(--bg-elevated)" stroke={PAL.teal} strokeWidth="0.9" />
              <text x={399} y={190} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 600, fill: PAL.teal }}>
                aux_visual_inputs (wrist cam skips BART)
              </text>
            </g>
          )}

          {/* Special KV-cache / Knowledge Insulation arc for SmolVLA & pi05 */}
          {(modelId === 'smolvla' || modelId === 'pi05') && (
            <g>
              <path
                d={`M ${startX + 2 * (boxW + gap) + boxW / 2} ${boxY + boxH} Q ${startX + 2.5 * (boxW + gap) + boxW / 2} ${boxY + boxH + 28} ${startX + 3 * (boxW + gap) + boxW / 2} ${boxY + boxH + 4}`}
                fill="none"
                stroke={modelId === 'pi05' ? PAL.rose : PAL.cobalt}
                strokeWidth="1.6"
                strokeDasharray="4 3"
                markerEnd="url(#vla-pipe-arr-accent)"
              />
              <rect
                x={344}
                y={176}
                width={314}
                height={18}
                rx="3"
                fill="var(--bg-elevated)"
                stroke={modelId === 'pi05' ? PAL.rose : PAL.cobalt}
                strokeWidth="0.9"
              />
              <text
                x={501}
                y={188.5}
                textAnchor="middle"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 600, fill: modelId === 'pi05' ? PAL.rose : PAL.cobalt }}
              >
                {modelId === 'pi05'
                  ? 'Train: detached VLM K/V (stop-grad) · Eval: 1× KV prefill'
                  : '1× VLM KV prefill reused across all 10 Euler steps'}
              </text>
            </g>
          )}

          {/* Special CVAE train-only drop note for ACT */}
          {modelId === 'act' && (
            <g>
              <rect x={218} y={176} width={340} height={18} rx="3" fill="var(--bg-elevated)" stroke={PAL.amber} strokeWidth="0.9" />
              <text x={388} y={188.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 600, fill: PAL.amber }}>
                Train: CVAE encodes GT chunk → z · Inference: CVAE dropped (z = 0)
              </text>
            </g>
          )}

          {/* Special FiLM loop note for Diffusion */}
          {modelId === 'diffusion' && (
            <g>
              <rect x={268} y={176} width={344} height={18} rx="3" fill="var(--bg-elevated)" stroke={PAL.orange} strokeWidth="0.9" />
              <text x={440} y={188.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 600, fill: PAL.orange }}>
                Iterative DDIM loop: U-Net runs K times conditioned via FiLM(γ, β)
              </text>
            </g>
          )}

          {/* 5 Pipeline Stages */}
          {model.stages.map((st, idx) => {
            const x = startX + idx * (boxW + gap);
            const isSel = idx === stageIdx;
            return (
              <g key={st.id}>
                {/* Connecting arrow from previous box */}
                {idx > 0 && (
                  <line
                    x1={x - gap + 2}
                    y1={boxY + boxH / 2}
                    x2={x - 3}
                    y2={boxY + boxH / 2}
                    stroke={isSel || idx - 1 === stageIdx ? model.color : 'var(--text-muted)'}
                    strokeWidth={isSel || idx - 1 === stageIdx ? 2 : 1.4}
                    markerEnd={isSel || idx - 1 === stageIdx ? 'url(#vla-pipe-arr-accent)' : 'url(#vla-pipe-arr)'}
                  />
                )}
                <g
                  onClick={() => setStageIdx(idx)}
                  onMouseEnter={() => setStageIdx(idx)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x={x}
                    y={boxY}
                    width={boxW}
                    height={boxH}
                    rx="4"
                    fill={isSel ? 'var(--bg-elevated)' : 'var(--bg-subtle)'}
                    stroke={isSel ? st.color : 'var(--border-strong)'}
                    strokeWidth={isSel ? 2.2 : 1.1}
                  />
                  {/* Top color accent bar */}
                  <rect x={x} y={boxY} width={boxW} height={4.5} rx="2" fill={st.color} />
                  {/* Stage title */}
                  <text
                    x={x + 10}
                    y={boxY + 23}
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fontWeight: 700, fill: 'var(--text-subtle)' }}
                  >
                    {st.title}
                  </text>
                  {/* Main method */}
                  <text
                    x={x + 10}
                    y={boxY + 46}
                    style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', fontWeight: 700, fill: 'var(--text)' }}
                  >
                    {st.short}
                  </text>
                  {/* Sub-spec */}
                  <text
                    x={x + 10}
                    y={boxY + 64}
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fill: 'var(--text-muted)' }}
                  >
                    {st.sub}
                  </text>
                  {/* Bottom badge pill */}
                  <rect
                    x={x + 10}
                    y={boxY + 80}
                    width={boxW - 20}
                    height={21}
                    rx="3"
                    fill={st.color}
                    fillOpacity={isSel ? 0.18 : 0.1}
                    stroke={st.color}
                    strokeOpacity={0.45}
                    strokeWidth="0.9"
                  />
                  <text
                    x={x + boxW / 2}
                    y={boxY + 94}
                    textAnchor="middle"
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fontWeight: 600, fill: st.color }}
                  >
                    {st.badge}
                  </text>
                </g>
              </g>
            );
          })}

          {/* Proportional Parameter Budget Split Bar */}
          <g transform="translate(22, 212)">
            <text x={0} y={11} style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fontWeight: 700, fill: 'var(--text-subtle)' }}>
              PARAMETER ALLOCATION ({model.params})
            </text>
            {(() => {
              const totalW = 836;
              let cursor = 0;
              return model.split.map((seg) => {
                const segW = (seg.pct / 100) * totalW;
                const sx = cursor;
                cursor += segW;
                return (
                  <g key={seg.label}>
                    <rect
                      x={sx}
                      y={18}
                      width={Math.max(0, segW - 2)}
                      height={16}
                      rx="2.5"
                      fill={seg.color}
                      fillOpacity={0.85}
                    />
                    {segW >= 95 && (
                      <text
                        x={sx + segW / 2}
                        y={29.5}
                        textAnchor="middle"
                        style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 700, fill: '#ffffff' }}
                      >
                        {seg.label} ({seg.pct}%)
                      </text>
                    )}
                  </g>
                );
              });
            })()}
            {/* Compact legend under bar for narrow segments */}
            <g transform="translate(0, 46)">
              {model.split.map((seg, i) => (
                <g key={seg.label} transform={`translate(${i * 278}, 0)`}>
                  <rect x={0} y={-8} width={9} height={9} rx="2" fill={seg.color} />
                  <text x={14} y={0} style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fill: 'var(--text-muted)' }}>
                    {seg.label}: {seg.pct}%
                  </text>
                </g>
              ))}
            </g>
          </g>
        </svg>
      </div>
    </ChartCard>
  );
}

/* ==========================================================================
   Figure 3 · Attention-Mask & Conditioning Inspector (Exact Code Internals)
   ========================================================================== */

const ATTN_MODELS = {
  smolvla: {
    id: 'smolvla',
    name: 'SmolVLA (~450M)',
    color: PAL.cobalt,
    tokens: [
      { label: 'Img₁', group: 'prefix', color: PAL.sky, desc: 'Primary camera (64 PixelShuffle tokens)' },
      { label: 'Img₂', group: 'prefix', color: PAL.sky, desc: 'Wrist camera (64 PixelShuffle tokens)' },
      { label: 'Lang', group: 'prefix', color: PAL.amber, desc: 'Language instruction (up to 48 BPE tokens)' },
      { label: 'State', group: 'state', color: PAL.emerald, desc: 'Continuous proprioception (1 token, att_mask=1)' },
      { label: 'a₁', group: 'action', color: PAL.cobalt, desc: 'Action chunk step 1 (att_mask=1 → causal)' },
      { label: 'a₂', group: 'action', color: PAL.cobalt, desc: 'Action chunk step 2 (causal over prefix + a₁..a₂)' },
      { label: 'a₃', group: 'action', color: PAL.cobalt, desc: 'Action chunk step 3 (causal over prefix + a₁..a₃)' },
      { label: 'a₅₀', group: 'action', color: PAL.cobalt, desc: 'Action chunk step 50 (causal over prefix + a₁..a₅₀)' },
    ],
    modes: [
      { id: 'odd', label: 'Odd Layers (1,3,…,15): VLM Cross-Attn' },
      { id: 'even', label: 'Even Layers (0,2,…,14): Causal Self-Attn' },
    ],
    wiringTitle: 'Interleaved Cross / Self-Attention (16L)',
    wiringBullets: [
      'Prefix [Img, Lang] is bidirectional (att_mask=0); State has att_mask=1 so pixels & text never attend to robot state.',
      'modeling_smolvla.py:734 sets att_masks += [1] * chunk_size → strictly causal self-attention across action tokens (aₖ cannot peek at future steps).',
      'Even expert layers (0, 2, …, 14) run causal self-attention on noisy actions; odd layers (1, 3, …, 15) cross-attend into the cached VLM prefix K/V.',
      'Timestep t is concatenated with noisy action embeddings and fused through a 2-layer SiLU MLP (action_time_mlp) before entering the expert.',
    ],
    codeRef: 'smolvlm_with_expert.py:456 · modeling_smolvla.py:682,734',
  },
  xvla: {
    id: 'xvla',
    name: 'X-VLA (~879M)',
    color: PAL.teal,
    tokens: [
      { label: 'a₁', group: 'action', color: PAL.teal, desc: 'Action 1 + Proprio + sin(t) via DomainAwareLinear' },
      { label: 'a₂', group: 'action', color: PAL.teal, desc: 'Action 2 + Proprio + sin(t) via DomainAwareLinear' },
      { label: 'a₃₀', group: 'action', color: PAL.teal, desc: 'Action 30 + Proprio + sin(t) via DomainAwareLinear' },
      { label: 'VLM₁', group: 'vlm', color: PAL.sky, desc: 'Florence-2 encoded primary view + language' },
      { label: 'VLM₂', group: 'vlm', color: PAL.sky, desc: 'Florence-2 encoded text/primary multimodal tokens' },
      { label: 'Aux', group: 'aux', color: PAL.cobalt, desc: 'Auxiliary wrist camera tokens (skipped BART encoder)' },
      { label: 'SP₁', group: 'soft', color: PAL.amber, desc: 'Learnable embodiment soft prompt (1..16 of 32)' },
      { label: 'SP₃₂', group: 'soft', color: PAL.amber, desc: 'Learnable embodiment soft prompt (17..32 of 32)' },
    ],
    modes: [
      { id: 'all', label: 'All 24 Policy Blocks: Full Bidirectional' },
    ],
    wiringTitle: 'Soft-Prompted Full-BiDi Transformer (24L)',
    wiringBullets: [
      'Zero attention mask inside SoftPromptedTransformer (soft_transformer.py:411): every token attends bidirectionally to every other token.',
      'Proprioception and sinusoidal timestep t are concatenated directly onto EVERY noisy action token and passed through DomainAwareLinear(domain_id).',
      '32 learnable embodiment soft prompts (soft_prompt_hub[domain_id]) are appended to the sequence, letting one shared 24L transformer specialize across 30 robot domains.',
      'Florence-2’s text decoder is deleted; only primary camera + text pass through the BART encoder while wrist camera tokens join later as aux_visual_inputs.',
    ],
    codeRef: 'modeling_xvla.py:93,186 · soft_transformer.py:378–415',
  },
  pi05: {
    id: 'pi05',
    name: 'π₀.₅ (~3.0B)',
    color: PAL.violet,
    tokens: [
      { label: 'Img₁', group: 'prefix', color: PAL.sky, desc: 'Primary cam SigLIP-400M (256 tokens, att_mask=0)' },
      { label: 'Img₂', group: 'prefix', color: PAL.sky, desc: 'Wrist cam SigLIP-400M (256 tokens, att_mask=0)' },
      { label: 'Lang', group: 'prefix', color: PAL.amber, desc: 'Task + Subtask CoT prompt (att_mask=0)' },
      { label: 'StTxt', group: 'prefix', color: PAL.emerald, desc: 'Discretized proprioception text tokens (att_mask=0)' },
      { label: 'a₁', group: 'action', color: PAL.violet, desc: 'Action token 1 (att_mask=1 → starts action block)' },
      { label: 'a₂', group: 'action', color: PAL.violet, desc: 'Action token 2 (att_mask=0 → BiDi within chunk)' },
      { label: 'a₃', group: 'action', color: PAL.violet, desc: 'Action token 3 (att_mask=0 → BiDi within chunk)' },
      { label: 'a₅₀', group: 'action', color: PAL.violet, desc: 'Action token 50 (att_mask=0 → BiDi within chunk)' },
    ],
    modes: [
      { id: 'train', label: 'Training: Knowledge Insulation (Stop-Grad)' },
      { id: 'eval', label: 'Inference: Cached Prefix KV + Joint MoE' },
    ],
    wiringTitle: 'Block-Causal Joint MoE + adaRMSNorm (18L)',
    wiringBullets: [
      'Both Gemma-2B (d=2048) and Gemma-300M (d=1024) project to identical 8Q/1KV × 256-d attention heads, merging into one shared SDPA call per layer.',
      'modeling_pi05.py:852 sets att_masks += [1] + [0]*49 → prefix never sees actions, while all 50 action tokens attend bidirectionally to each other AND to the full prefix.',
      'Knowledge Insulation (modeling_pi05.py:273): during training, action queries attend to key_states[:prefix_len].detach() and value_states[:prefix_len].detach(), blocking flow-loss gradients from corrupting PaliGemma.',
      'Timestep t drives adaRMSNorm (adarms_cond) scaling/gating on every action-expert residual block instead of additive token concatenation.',
    ],
    codeRef: 'modeling_pi05.py:270–286,852 · configuration_pi05.py',
  },
};

function getAttentionCellState(modelId, subMode, r, c) {
  // Returns { kind: 'full' | 'detached' | 'blocked', label: string }
  if (modelId === 'xvla') {
    return {
      kind: 'full',
      label: 'Full bidirectional attention (unmasked SDPA across all 24 layers)',
    };
  }
  if (modelId === 'smolvla') {
    const rIsPrefix = r <= 2;
    const rIsState = r === 3;
    const rIsAction = r >= 4;
    const cIsPrefix = c <= 2;
    const cIsState = c === 3;
    const cIsAction = c >= 4;

    if (rIsPrefix) {
      if (cIsPrefix) return { kind: 'full', label: 'VLM prefix bidirectional self-attention (att_mask = 0)' };
      return { kind: 'blocked', label: 'Masked: images & language never attend to state or action tokens' };
    }
    if (rIsState) {
      if (cIsPrefix || cIsState) return { kind: 'full', label: 'State token attends to all images, language, and itself' };
      return { kind: 'blocked', label: 'Masked: state token never attends to future action chunk tokens' };
    }
    if (rIsAction) {
      if (subMode === 'odd') {
        if (cIsPrefix || cIsState) {
          return { kind: 'cross', label: 'Odd layer cross-attention: action queries read cached VLM prefix K/V' };
        }
        return { kind: 'blocked', label: 'Odd layer skips action-to-action self-attention (handled by even layers)' };
      }
      // even layer
      if (cIsAction && c <= r) {
        return { kind: 'full', label: 'Even layer strictly causal action self-attention (aₖ sees a₁…aₖ only)' };
      }
      if (cIsAction && c > r) {
        return { kind: 'blocked', label: 'Causal mask (att_masks = [1]*50): action aₖ cannot attend to future steps j > k' };
      }
      return { kind: 'blocked', label: 'Even layer runs action self-attention only (prefix K/V read in odd layers)' };
    }
  }
  if (modelId === 'pi05') {
    const rIsPrefix = r <= 3;
    const cIsPrefix = c <= 3;
    if (rIsPrefix && cIsPrefix) {
      return { kind: 'full', label: 'PaliGemma-3B bidirectional prefix attention (images + prompt + discretized state)' };
    }
    if (rIsPrefix && !cIsPrefix) {
      return { kind: 'blocked', label: 'Block-causal wall: VLM prefix never attends to continuous action suffix' };
    }
    if (!rIsPrefix && cIsPrefix) {
      if (subMode === 'train') {
        return {
          kind: 'detached',
          label: 'Knowledge Insulation: forward attention active, but VLM K/V are .detach()ed so flow gradients stop here!',
        };
      }
      return { kind: 'cross', label: 'Action queries attend one-way into the 1× prefilled PaliGemma KV cache' };
    }
    return { kind: 'full', label: 'Action chunk bidirectional self-attention (att_masks = [1, 0, …, 0]): all 50 steps coordinate jointly' };
  }
  return { kind: 'blocked', label: 'Masked' };
}

export function SmallVlaAttentionInspector() {
  const [modelId, setModelId] = useState('pi05');
  const [subModeMap, setSubModeMap] = useState({ smolvla: 'odd', xvla: 'all', pi05: 'train' });
  const [hoverCell, setHoverCell] = useState({ r: 5, c: 1 });

  const model = ATTN_MODELS[modelId];
  const subMode = subModeMap[modelId];
  const tokens = model.tokens;
  const activeCell = getAttentionCellState(modelId, subMode, hoverCell.r, hoverCell.c);

  const tabs = [
    { id: 'smolvla', label: 'SmolVLA (Interleaved)' },
    { id: 'xvla', label: 'X-VLA (Full BiDi)' },
    { id: 'pi05', label: 'π₀.₅ (Block-Causal MoE)' },
  ];

  const gridX = 82;
  const gridY = 66;
  const cellSz = 34;

  return (
    <ChartCard
      title="Figure 3 · Under the Hood: Token Attention Masks, Conditioning & Gradient Flow"
      subtitle="Switch between the three flow-matching VLAs and hover any (Query, Key) cell in the 8×8 schematic matrix to see exact token visibility and gradient isolation."
      takeaway="Despite sharing a flow-matching objective, SmolVLA uses strictly causal action attention interleaved with VLM cross-attention, X-VLA runs unmasked bidirectional attention with 32 soft prompts, and π₀.₅ runs bidirectional action chunks behind a Knowledge Insulation stop-gradient barrier."
      tabs={tabs}
      activeTab={modelId}
      onTabChange={(id) => {
        setModelId(id);
        setHoverCell(id === 'xvla' ? { r: 1, c: 6 } : { r: 5, c: 1 });
      }}
      legend={[
        { label: 'Active BiDi / Self-Attn', color: model.color },
        { label: 'Prefix Cross / KV Read', color: PAL.sky },
        { label: 'Forward OK · Stop-Gradient (.detach)', color: PAL.rose },
        { label: 'Masked (0)', color: PAL.slate },
      ]}
      readout={
        <div>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              Query: <strong style={{ color: tokens[hoverCell.r].color }}>{tokens[hoverCell.r].label}</strong>
            </span>
            <span className="sci-readout-pill">
              Key: <strong style={{ color: tokens[hoverCell.c].color }}>{tokens[hoverCell.c].label}</strong>
            </span>
            <span className="sci-readout-pill">
              Status:{' '}
              <strong
                style={{
                  color:
                    activeCell.kind === 'detached'
                      ? PAL.rose
                      : activeCell.kind === 'blocked'
                        ? 'var(--text-subtle)'
                        : activeCell.kind === 'cross'
                          ? PAL.sky
                          : model.color,
                }}
              >
                {activeCell.kind === 'detached'
                  ? 'Attends (Stop-Grad)'
                  : activeCell.kind === 'cross'
                    ? 'Reads Prefix KV'
                    : activeCell.kind === 'full'
                      ? 'Attends + Backprop'
                      : 'Masked Out'}
              </strong>
            </span>
          </div>
          <div className="sci-readout-region">
            <strong>{tokens[hoverCell.r].label} → {tokens[hoverCell.c].label}:</strong> {activeCell.label}.{' '}
            <span style={{ color: 'var(--text-subtle)' }}>({tokens[hoverCell.r].desc} attending to {tokens[hoverCell.c].desc}.)</span>
          </div>
        </div>
      }
      footerNote={`Verified directly from LeRobot v0.7.1 source: ${model.codeRef}.`}
    >
      {/* Secondary layer / phase toggle */}
      {model.modes.length > 1 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', padding: '0 1.25rem 0.65rem' }}>
          {model.modes.map((m) => {
            const isAct = subMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSubModeMap((prev) => ({ ...prev, [modelId]: m.id }))}
                className={`sci-chart-tab ${isAct ? 'is-active' : ''}`}
                style={{
                  border: `1px solid ${isAct ? model.color : 'var(--border)'}`,
                  color: isAct ? model.color : 'var(--text-muted)',
                  borderRadius: '4px',
                }}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="sci-chart-stage">
        <svg
          viewBox="0 0 880 374"
          className="sci-chart-svg"
          role="img"
          aria-label={`Token attention mask and layer wiring diagram for ${model.name}`}
          style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
        >
          {/* LEFT PANEL: 8×8 Interactive Token Attention Matrix */}
          <text x={gridX + 4 * cellSz} y={24} textAnchor="middle" className="sci-group-kicker" style={{ fill: 'var(--text)' }}>
            KEY / VALUE TOKENS (ATTENDED TO)
          </text>
          <text
            x={22}
            y={gridY + 4 * cellSz}
            textAnchor="middle"
            transform={`rotate(-90 22 ${gridY + 4 * cellSz})`}
            className="sci-group-kicker"
            style={{ fill: 'var(--text)' }}
          >
            QUERY TOKENS
          </text>

          {/* Column labels */}
          {tokens.map((tok, c) => (
            <g key={`col-${tok.label}-${c}`}>
              <rect
                x={gridX + c * cellSz + 2}
                y={36}
                width={cellSz - 4}
                height={20}
                rx="3"
                fill={tok.color}
                fillOpacity={hoverCell.c === c ? 0.25 : 0.12}
                stroke={tok.color}
                strokeWidth={hoverCell.c === c ? 1.5 : 0.7}
              />
              <text
                x={gridX + c * cellSz + cellSz / 2}
                y={49.5}
                textAnchor="middle"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fontWeight: 700, fill: tok.color }}
              >
                {tok.label}
              </text>
            </g>
          ))}

          {/* Row labels & Matrix Cells */}
          {tokens.map((rTok, r) => (
            <g key={`row-${rTok.label}-${r}`}>
              <rect
                x={36}
                y={gridY + r * cellSz + 6}
                width={38}
                height={cellSz - 12}
                rx="3"
                fill={rTok.color}
                fillOpacity={hoverCell.r === r ? 0.25 : 0.12}
                stroke={rTok.color}
                strokeWidth={hoverCell.r === r ? 1.5 : 0.7}
              />
              <text
                x={55}
                y={gridY + r * cellSz + cellSz / 2 + 3.5}
                textAnchor="middle"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fontWeight: 700, fill: rTok.color }}
              >
                {rTok.label}
              </text>

              {tokens.map((cTok, c) => {
                const st = getAttentionCellState(modelId, subMode, r, c);
                const isHover = hoverCell.r === r && hoverCell.c === c;
                const cx = gridX + c * cellSz;
                const cy = gridY + r * cellSz;

                let fill = 'var(--bg-subtle)';
                let fillOp = 0.7;
                let glyph = '';
                let glyphColor = '#ffffff';

                if (st.kind === 'full') {
                  fill = model.color;
                  fillOp = isHover ? 0.95 : 0.78;
                  glyph = '●';
                } else if (st.kind === 'cross') {
                  fill = PAL.sky;
                  fillOp = isHover ? 0.95 : 0.75;
                  glyph = 'KV';
                } else if (st.kind === 'detached') {
                  fill = PAL.rose;
                  fillOp = isHover ? 0.95 : 0.78;
                  glyph = '✕∇';
                } else {
                  glyph = '·';
                  glyphColor = 'var(--text-subtle)';
                }

                return (
                  <g
                    key={`cell-${r}-${c}`}
                    onMouseEnter={() => setHoverCell({ r, c })}
                    onClick={() => setHoverCell({ r, c })}
                    style={{ cursor: 'pointer' }}
                  >
                    <rect
                      x={cx + 1.5}
                      y={cy + 1.5}
                      width={cellSz - 3}
                      height={cellSz - 3}
                      rx="3"
                      fill={fill}
                      fillOpacity={fillOp}
                      stroke={isHover ? 'var(--text)' : 'var(--border)'}
                      strokeWidth={isHover ? 2 : 0.8}
                    />
                    <text
                      x={cx + cellSz / 2}
                      y={cy + cellSz / 2 + 3.5}
                      textAnchor="middle"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: glyph.length > 1 ? '8.5px' : '11px',
                        fontWeight: 700,
                        fill: glyphColor,
                        pointerEvents: 'none',
                      }}
                    >
                      {glyph}
                    </text>
                  </g>
                );
              })}
            </g>
          ))}

          {/* Group divider lines on matrix */}
          {(modelId === 'smolvla' || modelId === 'pi05') && (
            <g pointerEvents="none">
              <line
                x1={gridX + 4 * cellSz}
                y1={gridY - 2}
                x2={gridX + 4 * cellSz}
                y2={gridY + 8 * cellSz + 2}
                stroke={modelId === 'pi05' && subMode === 'train' ? PAL.rose : 'var(--text)'}
                strokeWidth={modelId === 'pi05' && subMode === 'train' ? 2.4 : 1.6}
                strokeDasharray={modelId === 'pi05' && subMode === 'train' ? '4 2' : 'none'}
              />
              <line
                x1={gridX - 2}
                y1={gridY + 4 * cellSz}
                x2={gridX + 8 * cellSz + 2}
                y2={gridY + 4 * cellSz}
                stroke="var(--text)"
                strokeWidth="1.6"
              />
            </g>
          )}
          {modelId === 'xvla' && (
            <g pointerEvents="none">
              <line x1={gridX + 3 * cellSz} y1={gridY - 2} x2={gridX + 3 * cellSz} y2={gridY + 8 * cellSz + 2} stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="3 2" />
              <line x1={gridX + 6 * cellSz} y1={gridY - 2} x2={gridX + 6 * cellSz} y2={gridY + 8 * cellSz + 2} stroke={PAL.amber} strokeWidth="1.4" strokeDasharray="3 2" />
            </g>
          )}

          {/* Matrix bottom caption */}
          <text x={208} y={356} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fill: 'var(--text-muted)' }}>
            {modelId === 'smolvla' && subMode === 'odd' && 'Odd expert layers read cached VLM K/V only'}
            {modelId === 'smolvla' && subMode === 'even' && 'Even layers: causal lower triangle on a₁…a₅₀'}
            {modelId === 'xvla' && 'Unmasked: Action + VLM + Wrist + 32 Soft Prompts'}
            {modelId === 'pi05' && subMode === 'train' && '✕∇ = VLM K/V detached (forward OK, stop-grad)'}
            {modelId === 'pi05' && subMode === 'eval' && 'Block-causal: BiDi actions read cached VLM KV'}
          </text>

          {/* RIGHT PANEL: Architectural Block Wiring & Conditioning Card */}
          <g transform="translate(392, 16)">
            <rect x={0} y={0} width={468} height={344} rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
            <rect x={0} y={0} width={468} height={4} rx="2" fill={model.color} />

            <text x={18} y={26} style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 700, fill: 'var(--text)' }}>
              {model.wiringTitle}
            </text>

            {/* Visual Block Schematic tailored per model */}
            {modelId === 'smolvla' && (
              <g transform="translate(18, 42)">
                {/* VLM stream */}
                <rect x={0} y={0} width={196} height={116} rx="4" fill="var(--bg-elevated)" stroke={PAL.sky} strokeWidth="1.3" />
                <text x={10} y={18} style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fontWeight: 700, fill: PAL.sky }}>
                  VLM PREFIX (16L SmolLM2)
                </text>
                <rect x={10} y={28} width={176} height={24} rx="3" fill={PAL.sky} fillOpacity="0.14" stroke={PAL.sky} strokeWidth="0.9" />
                <text x={98} y={43.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fill: 'var(--text)' }}>
                  Img (64/cam) + Lang (48) + State
                </text>
                <rect x={10} y={62} width={176} height={40} rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x={98} y={78} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fontWeight: 700, fill: 'var(--text)' }}>
                  Prefilled DynamicCache
                </text>
                <text x={98} y={93} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8.5px', fill: 'var(--text-muted)' }}>
                  Frozen in expert-only tuning
                </text>

                {/* Arrow to Expert */}
                <line x1={196} y1={78} x2={228} y2={78} stroke={PAL.cobalt} strokeWidth="1.8" strokeDasharray="4 2" />
                <text x={212} y={70} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8.5px', fontWeight: 700, fill: PAL.cobalt }}>
                  K, V
                </text>

                {/* Action Expert stream */}
                <rect x={232} y={0} width={200} height={116} rx="4" fill="var(--bg-elevated)" stroke={PAL.cobalt} strokeWidth="1.5" />
                <text x={242} y={18} style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fontWeight: 700, fill: PAL.cobalt }}>
                  ACTION EXPERT (16L · 0.75× W)
                </text>
                <rect x={242} y={26} width={180} height={22} rx="3" fill={PAL.amber} fillOpacity="0.15" stroke={PAL.amber} strokeWidth="0.9" />
                <text x={332} y={40} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 600, fill: 'var(--text)' }}>
                  SiLU MLP([a<tspan dy="2.5" fontSize="7">t</tspan><tspan dy="-2.5">, sin(t)])</tspan>
                </text>
                <rect x={242} y={54} width={180} height={24} rx="3" fill={subMode === 'even' ? PAL.cobalt : 'var(--bg-subtle)'} fillOpacity={subMode === 'even' ? 0.2 : 1} stroke={PAL.cobalt} strokeWidth={subMode === 'even' ? 1.5 : 0.8} />
                <text x={332} y={69.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 600, fill: 'var(--text)' }}>
                  Even L: Causal Self-Attn (a₁…a₅₀)
                </text>
                <rect x={242} y={84} width={180} height={24} rx="3" fill={subMode === 'odd' ? PAL.sky : 'var(--bg-subtle)'} fillOpacity={subMode === 'odd' ? 0.2 : 1} stroke={PAL.sky} strokeWidth={subMode === 'odd' ? 1.5 : 0.8} />
                <text x={332} y={99.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 600, fill: 'var(--text)' }}>
                  Odd L: Cross-Attn → VLM K/V
                </text>
              </g>
            )}

            {modelId === 'xvla' && (
              <g transform="translate(18, 42)">
                {/* Top 4 concatenated input streams */}
                <rect x={0} y={0} width={104} height={42} rx="3" fill={PAL.teal} fillOpacity="0.15" stroke={PAL.teal} strokeWidth="1.2" />
                <text x={52} y={17} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 700, fill: PAL.teal }}>[a<tspan dy="2.5" fontSize="7">t</tspan><tspan dy="-2.5">, prop, t]</tspan></text>
                <text x={52} y={32} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8px', fill: 'var(--text-muted)' }}>DomainLinear</text>

                <rect x={110} y={0} width={104} height={42} rx="3" fill={PAL.sky} fillOpacity="0.15" stroke={PAL.sky} strokeWidth="1.2" />
                <text x={162} y={17} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 700, fill: PAL.sky }}>Florence-2 Enc</text>
                <text x={162} y={32} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8px', fill: 'var(--text-muted)' }}>Cam1 + Lang</text>

                <rect x={220} y={0} width={96} height={42} rx="3" fill={PAL.cobalt} fillOpacity="0.15" stroke={PAL.cobalt} strokeWidth="1.2" />
                <text x={268} y={17} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 700, fill: PAL.cobalt }}>Aux Wrist</text>
                <text x={268} y={32} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8px', fill: 'var(--text-muted)' }}>DaViT direct</text>

                <rect x={322} y={0} width={110} height={42} rx="3" fill={PAL.amber} fillOpacity="0.18" stroke={PAL.amber} strokeWidth="1.3" />
                <text x={377} y={17} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 700, fill: PAL.amber }}>32 Soft Prompts</text>
                <text x={377} y={32} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8px', fill: 'var(--text-muted)' }}>hub[domain_id]</text>

                {/* Unified 24L Transformer block */}
                <rect x={0} y={54} width={432} height={62} rx="4" fill="var(--bg-elevated)" stroke={PAL.teal} strokeWidth="1.5" />
                <text x={216} y={74} textAnchor="middle" style={{ fontFamily: 'var(--font-sans)', fontSize: '11.5px', fontWeight: 700, fill: 'var(--text)' }}>
                  24× Pre-LN Full Bidirectional Transformer (d = 1024, 16 Heads)
                </text>
                <text x={216} y={92} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fill: 'var(--text-muted)' }}>
                  Slice first 30 tokens → DomainAwareLinear → Direct Clean EE6D Action x̂₀
                </text>
                <text x={216} y={107} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8.5px', fill: PAL.teal, fontWeight: 600 }}>
                  Few-shot adaptation: freeze Florence-2, tune soft prompts + policy DiT
                </text>
              </g>
            )}

            {modelId === 'pi05' && (
              <g transform="translate(18, 42)">
                {/* Left Gemma-2B stream */}
                <rect x={0} y={0} width={196} height={116} rx="4" fill="var(--bg-elevated)" stroke={PAL.violet} strokeWidth="1.3" />
                <text x={10} y={18} style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fontWeight: 700, fill: PAL.violet }}>
                  GEMMA-2B STREAM (d = 2048)
                </text>
                <rect x={10} y={26} width={176} height={24} rx="3" fill={PAL.sky} fillOpacity="0.14" stroke={PAL.sky} strokeWidth="0.9" />
                <text x={98} y={41.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fill: 'var(--text)' }}>
                  SigLIP (256/v) + Text + StateTxt
                </text>
                <rect x={10} y={56} width={176} height={24} rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x={98} y={71.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fill: 'var(--text)' }}>
                  RMSNorm → Q,K,V (8Q/1KV×256)
                </text>
                <rect x={10} y={86} width={176} height={22} rx="3" fill={PAL.amber} fillOpacity="0.15" stroke={PAL.amber} strokeWidth="0.9" />
                <text x={98} y={100} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8.5px', fontWeight: 600, fill: PAL.amber }}>
                  Train Loss: FAST + Subtask CE
                </text>

                {/* Stop-grad barrier */}
                <line
                  x1={214}
                  y1={8}
                  x2={214}
                  y2={108}
                  stroke={subMode === 'train' ? PAL.rose : PAL.sky}
                  strokeWidth={subMode === 'train' ? 2.5 : 1.6}
                  strokeDasharray="4 2"
                />
                <rect x={198} y={48} width={32} height={20} rx="3" fill={subMode === 'train' ? PAL.rose : PAL.sky} />
                <text x={214} y={61} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8.5px', fontWeight: 700, fill: '#ffffff' }}>
                  {subMode === 'train' ? '✕∇' : 'KV'}
                </text>

                {/* Right Gemma-300M stream */}
                <rect x={232} y={0} width={200} height={116} rx="4" fill="var(--bg-elevated)" stroke={PAL.teal} strokeWidth="1.5" />
                <text x={242} y={18} style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fontWeight: 700, fill: PAL.teal }}>
                  GEMMA-300M EXPERT (d = 1024)
                </text>
                <rect x={242} y={26} width={180} height={24} rx="3" fill={PAL.teal} fillOpacity="0.16" stroke={PAL.teal} strokeWidth="0.9" />
                <text x={332} y={41.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 600, fill: 'var(--text)' }}>
                  adaRMSNorm(t) + Gated Resid.
                </text>
                <rect x={242} y={56} width={180} height={24} rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x={332} y={71.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fill: 'var(--text)' }}>
                  Joint SDPA (8Q/1KV×256)
                </text>
                <rect x={242} y={86} width={180} height={22} rx="3" fill={PAL.teal} fillOpacity="0.15" stroke={PAL.teal} strokeWidth="0.9" />
                <text x={332} y={100} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8.5px', fontWeight: 600, fill: PAL.teal }}>
                  Train Loss: Flow MSE ||u<tspan dy="2.2" fontSize="6.8">t</tspan><tspan dy="-2.2"> − v</tspan><tspan dy="2.2" fontSize="6.8">θ</tspan><tspan dy="-2.2">||²</tspan>
                </text>
              </g>
            )}

            {/* Bullet summary inside right card (foreignObject-free crisp SVG text lines) */}
            <g transform="translate(18, 174)">
              {model.wiringBullets.map((b, i) => {
                // Clean manual 2-line wrap at ~68 chars for crisp typography
                const words = b.split(' ');
                const lines = [];
                let cur = '';
                for (const w of words) {
                  if ((cur + ' ' + w).trim().length > 68 && cur) {
                    lines.push(cur);
                    cur = w;
                  } else {
                    cur = (cur + ' ' + w).trim();
                  }
                }
                if (cur) lines.push(cur);
                const yBase = i * 40;
                return (
                  <g key={i} transform={`translate(0, ${yBase})`}>
                    <circle cx={4} cy={-3.5} r={2.8} fill={model.color} />
                    {lines.slice(0, 3).map((ln, li) => (
                      <text
                        key={li}
                        x={14}
                        y={li * 13}
                        style={{ fontFamily: 'var(--font-sans)', fontSize: '10.6px', fill: li === 0 ? 'var(--text)' : 'var(--text-muted)' }}
                      >
                        {ln}
                      </text>
                    ))}
                  </g>
                );
              })}
            </g>
          </g>
        </svg>
      </div>
    </ChartCard>
  );
}

/* ==========================================================================
   Figure 4 · Action Generation & Chunking Stepper (CVAE vs DDIM vs Flow)
   ========================================================================== */

function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Deterministic seeded pseudo-random helper so SSR and hydration match identically
function detNoise(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}

// Build a clean 2D manipulation trajectory from start (28, 145) around an obstacle (125, 118) to target (228, 72)
function makeCleanPath(branch) {
  // branch: 'upper' or 'lower'
  const pts = [];
  const N = 16;
  for (let i = 0; i <= N; i++) {
    const s = i / N;
    const x = lerp(26, 224, s);
    const baseLine = lerp(152, 62, s);
    const bulge = Math.sin(Math.PI * s) * (branch === 'upper' ? -52 : 52);
    pts.push({ x, y: baseLine + bulge });
  }
  return pts;
}

const UPPER_PATH = makeCleanPath('upper');
const LOWER_PATH = makeCleanPath('lower');
const MEAN_PATH = UPPER_PATH.map((p, i) => ({ x: p.x, y: (p.y + LOWER_PATH[i].y) / 2 }));
const NOISE_PATH = UPPER_PATH.map((p, i) => ({
  x: 125 + detNoise(i * 3 + 1) * 78,
  y: 112 + detNoise(i * 7 + 2) * 58,
}));

function pointsToSvgPath(pts) {
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
}

const CHUNK_MODELS = {
  smolvla: { name: 'SmolVLA (~450M)', chunkMs: 180, maxChunk: 50, defN: 10, color: PAL.cobalt, note: 'Measured M4 Pro median: 180 ms/chunk' },
  xvla: { name: 'X-VLA (~879M)', chunkMs: 518, maxChunk: 30, defN: 30, color: PAL.teal, note: 'Measured M4 Pro median: 518 ms/chunk' },
  pi05: { name: 'π₀.₅ (~3.0B)', chunkMs: 920, maxChunk: 50, defN: 10, color: PAL.violet, note: 'Illustrative 3B BF16 MPS latency (~920 ms/chunk)' },
};

export function SmallVlaActionStepper() {
  const [modeTab, setModeTab] = useState('denoising');
  const [step, setStep] = useState(6); // 0..10 (0 = pure noise t=1.0, 10 = clean t=0.0)
  const [playing, setPlaying] = useState(false);
  const [bimodal, setBimodal] = useState(true);

  // Tab B state
  const [chunkModelId, setChunkModelId] = useState('smolvla');
  const [nExec, setNExec] = useState(10);
  const [perturbed, setPerturbed] = useState(true);

  useEffect(() => {
    if (!playing || modeTab !== 'denoising') return undefined;
    const id = setInterval(() => {
      setStep((s) => (s >= 10 ? 0 : s + 1));
    }, 520);
    return () => clearInterval(id);
  }, [playing, modeTab]);

  const tau = 1 - step / 10; // t goes 1.0 (noise) -> 0.0 (clean), matching NOISE_AT_ONE
  const progress = step / 10; // 0 -> 1

  // Compute interpolated trajectories for the 3 panels at current progress
  // 1. ACT (CVAE z=0): 1-shot immediate prediction (step >= 1 shows final prediction)
  const actPts = bimodal ? MEAN_PATH : UPPER_PATH;

  // 2. Diffusion Policy (DDIM): curved, non-linear noise contraction with residual swirl early on
  const ddimPts = UPPER_PATH.map((p, i) => {
    const u = Math.pow(progress, 1.35); // slower initial straightening, sharper finish
    const swirl = Math.sin(Math.PI * progress) * 26 * detNoise(i * 5 + 9);
    const swirlY = Math.sin(Math.PI * progress) * 24 * detNoise(i * 11 + 3);
    return {
      x: lerp(NOISE_PATH[i].x, p.x, u) + swirl * (1 - u * 0.5),
      y: lerp(NOISE_PATH[i].y, p.y, u) + swirlY * (1 - u * 0.5),
    };
  });

  // 3. Flow Matching (SmolVLA / pi0.5 velocity Euler, X-VLA clean x0 re-interpolation): straight linear transport!
  const flowPts = UPPER_PATH.map((p, i) => ({
    x: lerp(NOISE_PATH[i].x, p.x, progress),
    y: lerp(NOISE_PATH[i].y, p.y, progress),
  }));

  // Tab B calculations
  const cm = CHUNK_MODELS[chunkModelId];
  const clampedN = Math.min(nExec, cm.maxChunk);
  const effectiveHz = (1000 * clampedN) / cm.chunkMs;
  // Simulate a 45-step reach where the target shifts vertically at step 15 if perturbed
  const totalSteps = 45;
  const shiftStep = 15;
  const replanTicks = [];
  for (let s = 0; s < totalSteps; s += clampedN) {
    replanTicks.push(s);
  }
  const firstReplanAfterShift = replanTicks.find((r) => r >= shiftStep) ?? totalSteps;
  const reactionLagSteps = perturbed ? Math.max(0, firstReplanAfterShift - shiftStep) : 0;

  return (
    <ChartCard
      title="Figure 4 · How Action Heads Generate Motion: Generative Paths & Replanning Horizon"
      subtitle="Explore (A) how CVAE, Diffusion, and Flow Matching resolve bimodal demonstrations from noise to trajectory, and (B) how execution horizon n_action_steps trades control frequency against disturbance reactivity."
      takeaway="Flow Matching transports noise along nearly straight ODE paths to capture sharp multimodal trajectories in ~10 steps without CVAE mode-averaging — while larger n_action_steps multiplies effective control Hz at the cost of open-loop lag."
      tabs={[
        { id: 'denoising', label: 'A · CVAE vs. Diffusion vs. Flow' },
        { id: 'chunking', label: 'B · Action Chunking & Replanning' },
      ]}
      activeTab={modeTab}
      onTabChange={(id) => {
        setModeTab(id);
        setPlaying(false);
      }}
      readout={
        modeTab === 'denoising' ? (
          <div>
            <div className="sci-readout-pills">
              <span className="sci-readout-pill">
                Denoising Step: <strong>{step} / 10</strong>
              </span>
              <span className="sci-readout-pill">
                Flow Time <MathSym base="t" />: <strong>{tau.toFixed(1)}</strong>{' '}
                ({tau === 1 ? 'pure Gaussian noise' : tau === 0 ? 'clean action chunk' : 'interpolated'})
              </span>
              <span className="sci-readout-pill">
                Demo Distribution: <strong style={{ color: bimodal ? PAL.rose : PAL.teal }}>{bimodal ? 'Bimodal (Left or Right around obstacle)' : 'Unimodal'}</strong>
              </span>
            </div>
            <div className="sci-readout-region">
              <strong>SmolVLA &amp; <MathSym base="π" sub="0.5" italic={false} /></strong> predict the straight-line velocity{' '}
              <MathSym base="v" sub="θ" />(<MathSym base="x" sub="t" />, <MathSym base="t" />) ≈ <MathSym base="ε" /> − <MathSym base="a" />{' '}
              and integrate via 10 Euler steps (<MathSym base="Δt" italic={false} /> = −0.1). <strong>X-VLA</strong> directly predicts clean{' '}
              <MathSym base="â" sub="0" /> = <MathSym base="f" sub="θ" />(<MathSym base="x" sub="t" />, <MathSym base="t" />) and re-interpolates{' '}
              <MathSym base="x" sub="t′" /> = <MathSym base="t′" /><MathSym base="x" sub="1" /> + (1 − <MathSym base="t′" />)<MathSym base="â" sub="0" />.
            </div>
          </div>
        ) : (
          <div>
            <div className="sci-readout-pills">
              <span className="sci-readout-pill">
                Model: <strong style={{ color: cm.color }}>{cm.name}</strong> ({cm.chunkMs} ms/chunk)
              </span>
              <span className="sci-readout-pill">
                Executed Horizon <MathSym base="n" sub="exec" />: <strong>{clampedN} / {cm.maxChunk} steps</strong>
              </span>
              <span className="sci-readout-pill">
                Effective Throughput: <strong style={{ color: effectiveHz >= 20 ? PAL.emerald : PAL.rose }}>{effectiveHz.toFixed(1)} Hz</strong>
              </span>
              <span className="sci-readout-pill">
                Visual Reaction Lag: <strong style={{ color: reactionLagSteps > 12 ? PAL.rose : PAL.teal }}>{reactionLagSteps} env steps</strong>
              </span>
            </div>
            <div className="sci-readout-region">
              Executing <strong>{clampedN} open-loop steps</strong> per forward pass amortizes the {cm.chunkMs} ms neural latency into{' '}
              <strong>{effectiveHz.toFixed(1)} Hz</strong> effective control — but when the target shifts at step {shiftStep}, the arm continues following the stale chunk for{' '}
              <strong>{reactionLagSteps} steps</strong> before the next camera observation triggers replanning (step {firstReplanAfterShift}).
            </div>
          </div>
        )
      }
      footerNote={
        modeTab === 'denoising'
          ? 'Both LeRobot SmolVLA and π₀.₅ follow FlowConvention.NOISE_AT_ONE (xₜ = t·ε + (1−t)·a, integrate t: 1 → 0). X-VLA uses the same linear path with direct clean-action prediction.'
          : `${cm.note}. Effective Hz = 1000 × n_action_steps / chunk_latency_ms (ignoring simulator physics overhead).`
      }
    >
      {modeTab === 'denoising' ? (
        <div>
          {/* Interactive Controls Bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.6rem 1rem',
              padding: '0 1.25rem 0.65rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flex: '1 1 280px' }}>
              <button
                type="button"
                className="sci-chart-tab is-active"
                onClick={() => setPlaying((p) => !p)}
                style={{ border: `1px solid ${PAL.cobalt}`, color: PAL.cobalt, borderRadius: '4px', minWidth: '72px' }}
              >
                {playing ? '❚❚ Pause' : '▶ Play'}
              </button>
              <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                Step {step}/10 (<MathSym base="t" />={tau.toFixed(1)})
              </label>
              <input
                type="range"
                min={0}
                max={10}
                step={1}
                value={step}
                onChange={(e) => {
                  setPlaying(false);
                  setStep(Number(e.target.value));
                }}
                style={{ flex: 1, accentColor: PAL.cobalt }}
                aria-label="Denoising step slider"
              />
            </div>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <button
                type="button"
                className={`sci-chart-tab ${bimodal ? 'is-active' : ''}`}
                onClick={() => setBimodal(true)}
                style={{ border: `1px solid ${bimodal ? PAL.rose : 'var(--border)'}`, borderRadius: '4px' }}
              >
                Bimodal Demos (Obstacle)
              </button>
              <button
                type="button"
                className={`sci-chart-tab ${!bimodal ? 'is-active' : ''}`}
                onClick={() => setBimodal(false)}
                style={{ border: `1px solid ${!bimodal ? PAL.teal : 'var(--border)'}`, borderRadius: '4px' }}
              >
                Unimodal Demo
              </button>
            </div>
          </div>

          <div className="sci-chart-stage">
            <svg
              viewBox="0 0 880 280"
              className="sci-chart-svg"
              role="img"
              aria-label="Comparison of CVAE one-shot chunking, DDIM Diffusion denoising, and Flow Matching ODE transport"
              style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
            >
              {[
                {
                  id: 'act',
                  x: 18,
                  title: '1. ACT (CVAE One-Shot)',
                  badge: '1 forward pass · latent z = 0',
                  color: PAL.slate,
                  pts: actPts,
                  showNoise: false,
                  collision: bimodal,
                  eqNodes: (
                    <>
                      L = L<tspan dy="2.5" fontSize="7">1</tspan><tspan dy="-2.5">(a, â) + β·D</tspan><tspan dy="2.5" fontSize="7">KL</tspan><tspan dy="-2.5">(q(z|a) || N(0,I))</tspan>
                    </>
                  ),
                  note: bimodal ? 'z = 0 averages Left & Right → hits obstacle!' : 'Clean single-pass chunk when demos are unimodal',
                },
                {
                  id: 'ddim',
                  x: 306,
                  title: '2. Diffusion Policy (DDIM)',
                  badge: 'Curved iterative score denoising',
                  color: PAL.orange,
                  pts: ddimPts,
                  showNoise: true,
                  collision: false,
                  eqNodes: (
                    <>
                      x<tspan dy="2.5" fontSize="7">k−1</tspan><tspan dy="-2.5"> = α</tspan><tspan dy="2.5" fontSize="7">k</tspan><tspan dy="-2.5">(x</tspan><tspan dy="2.5" fontSize="7">k</tspan><tspan dy="-2.5"> − γ</tspan><tspan dy="2.5" fontSize="7">k</tspan><tspan dy="-2.5"> ε</tspan><tspan dy="2.5" fontSize="7">θ</tspan><tspan dy="-2.5">(x</tspan><tspan dy="2.5" fontSize="7">k</tspan><tspan dy="-2.5">, k | o))</tspan>
                    </>
                  ),
                  note: 'Follows curved reverse SDE/DDIM path onto one mode',
                },
                {
                  id: 'flow',
                  x: 594,
                  title: '3. Flow Matching (Smol / X / π₀.₅)',
                  badge: 'Straight ODE transport · 10 Euler steps',
                  color: PAL.cobalt,
                  pts: flowPts,
                  showNoise: true,
                  collision: false,
                  eqNodes: (
                    <>
                      x<tspan dy="2.5" fontSize="7">t</tspan><tspan dy="-2.5"> = t·ε + (1−t)·a  |  x ← x + Δt·v</tspan><tspan dy="2.5" fontSize="7">θ</tspan>
                    </>
                  ),
                  note: 'Linear vector field straightens noise to one clean mode',
                },
              ].map((panel) => (
                <g key={panel.id} transform={`translate(${panel.x}, 10)`}>
                  <rect x={0} y={0} width={268} height={260} rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
                  <rect x={0} y={0} width={268} height={3.5} rx="2" fill={panel.color} />

                  <text x={12} y={20} style={{ fontFamily: 'var(--font-sans)', fontSize: '11.5px', fontWeight: 700, fill: 'var(--text)' }}>
                    {panel.title}
                  </text>
                  <text x={12} y={34} style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fill: panel.color, fontWeight: 600 }}>
                    {panel.badge}
                  </text>

                  {/* 2D Workspace Canvas */}
                  <rect x={12} y={42} width={244} height={154} rx="3" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="0.9" />

                  <g transform="translate(10, 40)">
                    {/* Expert demonstration ghost paths */}
                    <path d={pointsToSvgPath(UPPER_PATH)} fill="none" stroke="var(--text-subtle)" strokeWidth="1.6" strokeDasharray="3 3" opacity={0.55} />
                    {bimodal && (
                      <path d={pointsToSvgPath(LOWER_PATH)} fill="none" stroke="var(--text-subtle)" strokeWidth="1.6" strokeDasharray="3 3" opacity={0.55} />
                    )}

                    {/* Center Obstacle when bimodal */}
                    {bimodal && (
                      <g>
                        <circle cx={125} cy={107} r={16} fill={PAL.rose} fillOpacity={0.14} stroke={PAL.rose} strokeWidth="1.4" strokeDasharray="3 2" />
                        <text x={125} y={110} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8px', fontWeight: 700, fill: PAL.rose }}>
                          OBS
                        </text>
                      </g>
                    )}

                    {/* Straight transport helper lines for Flow Matching */}
                    {panel.id === 'flow' && step > 0 && step < 10 && (
                      <g opacity={0.35}>
                        {[0, 4, 8, 12, 16].map((idx) => (
                          <line
                            key={idx}
                            x1={NOISE_PATH[idx].x}
                            y1={NOISE_PATH[idx].y}
                            x2={UPPER_PATH[idx].x}
                            y2={UPPER_PATH[idx].y}
                            stroke={PAL.cobalt}
                            strokeWidth="1"
                            strokeDasharray="2 2"
                          />
                        ))}
                      </g>
                    )}

                    {/* Ghost initial noise scatter */}
                    {panel.showNoise && step < 10 && (
                      <g opacity={Math.max(0.12, (1 - progress) * 0.5)}>
                        {NOISE_PATH.map((np, ni) => (
                          <circle key={ni} cx={np.x} cy={np.y} r={2} fill="var(--text-subtle)" />
                        ))}
                      </g>
                    )}

                    {/* Active predicted / denoising action chunk */}
                    <path
                      d={pointsToSvgPath(panel.pts)}
                      fill="none"
                      stroke={panel.collision ? PAL.rose : panel.color}
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {panel.pts.map((pt, pi) => (
                      <circle
                        key={pi}
                        cx={pt.x}
                        cy={pt.y}
                        r={pi % 4 === 0 ? 3.2 : 1.9}
                        fill={panel.collision ? PAL.rose : panel.color}
                      />
                    ))}

                    {/* Start & Goal markers */}
                    <circle cx={26} cy={152} r={5} fill="var(--bg-elevated)" stroke={PAL.emerald} strokeWidth="2" />
                    <text x={26} y={142} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8px', fontWeight: 700, fill: PAL.emerald }}>
                      EEF
                    </text>
                    <circle cx={224} cy={62} r={5.5} fill={PAL.teal} />
                    <text x={224} y={51} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8px', fontWeight: 700, fill: PAL.teal }}>
                      GOAL
                    </text>
                  </g>

                  {/* Equation & Bottom caption */}
                  <rect x={12} y={204} width={244} height={22} rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <text x={134} y={218.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 600, fill: 'var(--text)' }}>
                    {panel.eqNodes}
                  </text>
                  <text
                    x={134}
                    y={244}
                    textAnchor="middle"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '9.5px',
                      fontWeight: panel.collision ? 600 : 500,
                      fill: panel.collision ? PAL.rose : 'var(--text-muted)',
                    }}
                  >
                    {panel.note}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      ) : (
        <div>
          {/* Tab B Controls: Model + n_action_steps slider + perturbation toggle */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.6rem 1rem',
              padding: '0 1.25rem 0.65rem',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {Object.entries(CHUNK_MODELS).map(([id, m]) => (
                <button
                  key={id}
                  type="button"
                  className={`sci-chart-tab ${chunkModelId === id ? 'is-active' : ''}`}
                  onClick={() => {
                    setChunkModelId(id);
                    setNExec(m.defN);
                  }}
                  style={{ border: `1px solid ${chunkModelId === id ? m.color : 'var(--border)'}`, borderRadius: '4px' }}
                >
                  {m.name}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flex: '1 1 230px' }}>
              <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                <MathSym base="n" sub="action_steps" /> = <strong style={{ color: cm.color }}>{clampedN}</strong>
              </label>
              <input
                type="range"
                min={1}
                max={cm.maxChunk}
                step={1}
                value={clampedN}
                onChange={(e) => setNExec(Number(e.target.value))}
                style={{ flex: 1, accentColor: cm.color }}
                aria-label="Action execution horizon slider"
              />
            </div>
            <button
              type="button"
              className={`sci-chart-tab ${perturbed ? 'is-active' : ''}`}
              onClick={() => setPerturbed((p) => !p)}
              style={{ border: `1px solid ${perturbed ? PAL.rose : 'var(--border)'}`, color: perturbed ? PAL.rose : 'var(--text-muted)', borderRadius: '4px' }}
            >
              {perturbed ? '⚡ Target Shifts at Step 15' : 'Static Target'}
            </button>
          </div>

          <div className="sci-chart-stage">
            <svg
              viewBox="0 0 880 250"
              className="sci-chart-svg"
              role="img"
              aria-label="Action chunking horizon and closed-loop replanning simulator"
              style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
            >
              {/* Timeline plot: x = 68..630 maps step 0..45 */}
              {(() => {
                const x0 = 68;
                const x1 = 626;
                const yTop = 34;
                const yBot = 196;
                const sx = (s) => x0 + (s / totalSteps) * (x1 - x0);
                const yNominal = 132;
                const yShifted = 68;

                // Ground-truth target position curve
                const gtPts = [];
                for (let s = 0; s <= totalSteps; s++) {
                  const targetY = perturbed && s >= shiftStep ? yShifted : yNominal;
                  gtPts.push({ x: sx(s), y: targetY });
                }

                // Executed open-loop trajectory: updates target belief ONLY at replanTicks!
                const execPts = [];
                let trackedY = yNominal;
                for (let s = 0; s <= totalSteps; s++) {
                  const lastReplan = Math.floor(s / clampedN) * clampedN;
                  const seenTargetY = perturbed && lastReplan >= shiftStep ? yShifted : yNominal;
                  trackedY = trackedY + (seenTargetY - trackedY) * 0.28;
                  execPts.push({ x: sx(s), y: trackedY });
                }

                return (
                  <g>
                    <rect x={x0} y={yTop} width={x1 - x0} height={yBot - yTop} rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />

                    {/* Replan vertical ticks and open-loop windows */}
                    {replanTicks.map((rt, idx) => {
                      const rxStart = sx(rt);
                      const rxEnd = sx(Math.min(totalSteps, rt + clampedN));
                      const isStaleWindow = perturbed && rt < shiftStep && rt + clampedN > shiftStep;
                      return (
                        <g key={rt}>
                          {isStaleWindow && (
                            <rect
                              x={sx(shiftStep)}
                              y={yTop}
                              width={Math.max(0, rxEnd - sx(shiftStep))}
                              height={yBot - yTop}
                              fill={PAL.rose}
                              fillOpacity={0.14}
                            />
                          )}
                          <line x1={rxStart} y1={yTop} x2={rxStart} y2={yBot} stroke={cm.color} strokeWidth="1.2" strokeDasharray="3 3" opacity={0.6} />
                          {(clampedN >= 5 || idx % 3 === 0) && (
                            <circle cx={rxStart} cy={yTop + 8} r={3.2} fill={cm.color} />
                          )}
                        </g>
                      );
                    })}

                    {/* Perturbation line at step 15 */}
                    {perturbed && (
                      <g>
                        <line x1={sx(shiftStep)} y1={yTop - 6} x2={sx(shiftStep)} y2={yBot + 4} stroke={PAL.rose} strokeWidth="1.8" />
                        <text x={sx(shiftStep) + 5} y={yTop + 14} style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 700, fill: PAL.rose }}>
                          Object bumped (+4 cm)
                        </text>
                        {reactionLagSteps > 0 && (
                          <text
                            x={(sx(shiftStep) + sx(Math.min(totalSteps, firstReplanAfterShift))) / 2}
                            y={yBot - 10}
                            textAnchor="middle"
                            style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 700, fill: PAL.rose }}
                          >
                            blind lag ({reactionLagSteps} steps)
                          </text>
                        )}
                      </g>
                    )}

                    {/* Ground-truth target line */}
                    <path d={pointsToSvgPath(gtPts)} fill="none" stroke={PAL.emerald} strokeWidth="2" strokeDasharray="5 3" />
                    {/* Executed policy trajectory */}
                    <path d={pointsToSvgPath(execPts)} fill="none" stroke={cm.color} strokeWidth="2.8" />

                    {/* Axes */}
                    {[0, 10, 20, 30, 40].map((t) => (
                      <g key={t}>
                        <line x1={sx(t)} y1={yBot} x2={sx(t)} y2={yBot + 5} stroke="var(--text-muted)" />
                        <text x={sx(t)} y={yBot + 17} textAnchor="middle" className="sci-axis-tick">{t}</text>
                      </g>
                    ))}
                    <text x={(x0 + x1) / 2} y={232} textAnchor="middle" className="sci-axis-label">
                      Environment Control Step (Dots = VLM + Flow Replan Passes)
                    </text>
                    <text x={22} y={(yTop + yBot) / 2} textAnchor="middle" transform={`rotate(-90 22 ${(yTop + yBot) / 2})`} className="sci-axis-label">
                      EEF Lateral Target
                    </text>

                    {/* Mini Legend top-left */}
                    <text x={x0 + 8} y={24} style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fill: PAL.emerald, fontWeight: 600 }}>
                      --- True Object Target
                    </text>
                    <text x={x0 + 168} y={24} style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fill: cm.color, fontWeight: 700 }}>
                      ━━ Executed Chunk Path (Replan every {clampedN} steps)
                    </text>
                  </g>
                );
              })()}

              {/* Right Trade-off Gauge Panel */}
              <g transform="translate(648, 34)">
                <rect x={0} y={0} width={214} height={162} rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                <rect x={0} y={0} width={214} height={3.5} rx="2" fill={cm.color} />

                <text x={14} y={24} className="sci-group-kicker" style={{ fill: 'var(--text)' }}>
                  LIVE TRADE-OFF METRICS
                </text>

                {/* Effective Control Hz Bar */}
                <text x={14} y={48} style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fill: 'var(--text-muted)' }}>
                  Effective Control Rate
                </text>
                <text x={200} y={48} textAnchor="end" style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, fill: cm.color }}>
                  {effectiveHz.toFixed(1)} Hz
                </text>
                <rect x={14} y={55} width={186} height={10} rx="2.5" fill="var(--bg-subtle)" stroke="var(--border)" />
                <rect x={14} y={55} width={Math.min(186, (effectiveHz / 100) * 186)} height={10} rx="2.5" fill={cm.color} />
                {/* 20 Hz real-time reference line */}
                <line x1={14 + 0.2 * 186} y1={52} x2={14 + 0.2 * 186} y2={68} stroke={PAL.emerald} strokeWidth="1.5" />
                <text x={14 + 0.2 * 186 + 3} y={76} style={{ fontFamily: 'var(--font-mono)', fontSize: '8px', fill: PAL.emerald }}>
                  20 Hz RT
                </text>

                {/* Open-Loop Blind Lag Bar */}
                <text x={14} y={102} style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fill: 'var(--text-muted)' }}>
                  Max Open-Loop Lag
                </text>
                <text x={200} y={102} textAnchor="end" style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, fill: clampedN > 15 ? PAL.rose : PAL.teal }}>
                  {clampedN} steps
                </text>
                <rect x={14} y={109} width={186} height={10} rx="2.5" fill="var(--bg-subtle)" stroke="var(--border)" />
                <rect x={14} y={109} width={(clampedN / 50) * 186} height={10} rx="2.5" fill={clampedN > 15 ? PAL.rose : PAL.teal} />

                <text x={14} y={142} style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fill: 'var(--text-muted)' }}>
                  Replans / 45-step ep: <tspan fontWeight="700" fill="var(--text)">{replanTicks.length}×</tspan>
                </text>
                <text x={14} y={155} style={{ fontFamily: 'var(--font-mono)', fontSize: '8.5px', fill: 'var(--text-subtle)' }}>
                  Chunk forward: {cm.chunkMs} ms (MPS)
                </text>
              </g>
            </svg>
          </div>
        </div>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   Figure 5 · Closing Bridge: Real MuJoCo Observations → Part 2 RQ1–RQ5 Map
   ========================================================================== */

const BRIDGE_RQS = [
  {
    id: 'rq1',
    label: 'RQ1 · Efficiency',
    color: PAL.cobalt,
    env: 'LIBERO (40 tasks · 4 suites)',
    knob: 'Model Scale & Token Compression (450M vs. 879M vs. 3.0B)',
    hypothesis:
      'Tests where sub-1B flow VLAs sit on the Apple Silicon Pareto frontier (Success Rate vs. Effective Hz & MPS Memory) against the 3B π₀.₅ reference.',
  },
  {
    id: 'rq2',
    label: 'RQ2 · Language',
    color: PAL.amber,
    env: 'LIBERO 12-Task Stratified Subset',
    knob: 'Backbone Semantics (Truncated SmolLM2 vs. Florence-2 vs. Co-Trained PaliGemma)',
    hypothesis:
      'Probes paraphrases, empty prompts (Language Reliance Index), and counterfactual swapped-target instructions to test whether compact VLAs genuinely read language or memorize scene shortcuts.',
  },
  {
    id: 'rq3',
    label: 'RQ3 · Counterfactuals',
    color: PAL.rose,
    env: 'LIBERO MuJoCo XML / RGB Perturbations',
    knob: 'Camera Fusion (Wrist Bypass vs. Unified Prefix) & Coordinate Space (ΔEEF vs. EE6D)',
    hypothesis:
      'Applies HackAtari-style counterfactuals (camera masking, target recoloring, distractor removal, ±4 cm pose jitter) to expose brittle visual correlations and camera over-reliance.',
  },
  {
    id: 'rq4',
    label: 'RQ4 · Chunking',
    color: PAL.teal,
    env: 'LIBERO Nominal + Pose-Jitter Sweep',
    knob: 'Execution Horizon n_action_steps ∈ {1, 5, 10, 25, 50}',
    hypothesis:
      'Quantifies how far each architecture can stretch open-loop chunk execution to boost control Hz before closed-loop recovery and trajectory smoothness (action jerk) break down.',
  },
  {
    id: 'rq5',
    label: 'RQ5 · Few-Shot Transfer',
    color: PAL.violet,
    env: 'Meta-World Sawyer 4-DoF (10 / 25 / 50 demos)',
    knob: 'VLM Priors & Adaptation Strategy (Expert Tuning vs. 32 Soft Prompts vs. Scratch ACT/Diffusion)',
    hypothesis:
      'Directly isolates when pretrained VLM representations beat 50M–80M visuomotor policies (ACT & Diffusion Policy) on an unseen robot morphology under matched M4 Pro compute.',
  },
];

export function SmallVlaBridgePreview() {
  const [rqId, setRqId] = useState('rq2');
  const activeRq = BRIDGE_RQS.find((r) => r.id === rqId) || BRIDGE_RQS[0];

  return (
    <ChartCard
      title="Figure 5 · From Architectural Choices to Stress-Tests (Part 2 Preview)"
      subtitle="Real MuJoCo camera observations captured in small-vla-bench on macOS, paired with the five research questions isolating each architectural difference."
      takeaway="Part 2 turns every architectural distinction from Part 1 — token compression, wrist-camera routing, soft prompts, action coordinates, and chunk horizons — into a controlled empirical ablation."
      tabs={BRIDGE_RQS.map((r) => ({ id: r.id, label: r.label }))}
      activeTab={rqId}
      onTabChange={setRqId}
      readout={
        <div>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              <strong style={{ color: activeRq.color }}>{activeRq.label}</strong>
            </span>
            <span className="sci-readout-pill">
              Environment: <strong>{activeRq.env}</strong>
            </span>
            <span className="sci-readout-pill">
              Architectural Knob Isolated: <strong>{activeRq.knob}</strong>
            </span>
          </div>
          <div className="sci-readout-region">{activeRq.hypothesis}</div>
        </div>
      }
      footerNote="Rendered natively via MuJoCo (glfw) on Apple M4 Pro (48 GB) using the unified LeRobot v0.7.1 evaluation harness in small-vla-bench."
    >
      <div style={{ padding: '0.2rem 1.25rem 1rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '0.85rem',
          }}
        >
          {[
            {
              src: '/images/blogs/small-vla-architectures/libero_agentview.png',
              alt: 'LIBERO Spatial third-person agentview camera observation showing Franka Panda tabletop scene',
              title: 'LIBERO · 3rd-Person View',
              meta: '256×256 RGB · Franka 7-DoF · 8-D State',
              accent: PAL.cobalt,
              highlight: rqId !== 'rq5',
            },
            {
              src: '/images/blogs/small-vla-architectures/libero_wrist.png',
              alt: 'LIBERO Spatial eye-in-hand wrist camera observation showing gripper fingers above bowls',
              title: 'LIBERO · Eye-in-Hand Wrist',
              meta: '256×256 RGB · Auxiliary View (Bypasses BART in X-VLA)',
              accent: PAL.teal,
              highlight: rqId === 'rq3' || rqId === 'rq1' || rqId === 'rq4',
            },
            {
              src: '/images/blogs/small-vla-architectures/metaworld_corner2.png',
              alt: 'Meta-World button-press-v3 corner2 camera observation showing red Sawyer 4-DoF robot arm',
              title: 'Meta-World · Cross-Embodiment',
              meta: '480×480 RGB · Sawyer 4-DoF · 4-D State (10/25/50 demos)',
              accent: PAL.violet,
              highlight: rqId === 'rq5',
            },
          ].map((cam) => (
            <div
              key={cam.title}
              style={{
                borderRadius: '4px',
                border: `1.5px solid ${cam.highlight ? cam.accent : 'var(--border)'}`,
                background: 'var(--bg-subtle)',
                overflow: 'hidden',
                opacity: cam.highlight ? 1 : 0.62,
                transition: 'border-color 0.18s ease, opacity 0.18s ease',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '1 / 1', background: 'var(--bg-elevated)' }}>
                <img
                  src={cam.src}
                  alt={cam.alt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', margin: 0, borderRadius: 0 }}
                />
              </div>
              <div style={{ padding: '0.55rem 0.7rem' }}>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
                  {cam.title}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                  {cam.meta}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ChartCard>
  );
}
