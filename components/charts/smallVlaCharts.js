'use client';

import React, { useEffect, useState } from 'react';
import { SmallVlaTaxonomyChart as SmallVlaTaxonomyImpl } from './smallVlaTaxonomy';

/* ==========================================================================
   Small VLA Architectural Guide (Part 2 of small-vla-bench)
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
   (Implemented in ./smallVlaTaxonomy.js with smooth lane shift & morphing SVG)
   ========================================================================== */

export function SmallVlaTaxonomyChart() {
  return <SmallVlaTaxonomyImpl ChartCard={ChartCard} />;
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
          'Predicts continuous 6D rotation + 3D absolute end-effector coordinates (EE6D) + gripper logit, then converts to LIBERO absolute control targets. Measured at 518 ms/chunk (~58.0 effective Hz at H_exec = 30) and 3.28 GB MPS memory.',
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
        sub: '[obs_cond, sin(s)]',
        badge: 'Every ResBlock',
        color: PAL.orange,
        detail:
          'Combines the sinusoidal diffusion timestep embedding s with global_cond and injects them into every 1D convolutional block via Feature-wise Linear Modulation (FiLM: h′ = γ·h + β).',
      },
      {
        id: 'head',
        title: '4. Denoising U-Net',
        short: '1D Conv U-Net',
        sub: 'DDPM / DDIM Denoiser',
        badge: 'Multimodal',
        color: PAL.rose,
        detail:
          'Iteratively denoises a [16 × action_dim] Gaussian noise trajectory through multi-scale 1D temporal convolutions with skip connections, predicting the injected noise ε at each step s.',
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
                Iterative DDIM loop: U-Net runs S times conditioned via FiLM(γ, β)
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
      'modeling_smolvla.py:734 sets att_masks += [1] * chunk_size → strictly causal self-attention across action tokens (aᵢ cannot peek at future steps).',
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
        return { kind: 'full', label: 'Even layer strictly causal action self-attention (aᵢ sees a₁…aᵢ only)' };
      }
      if (cIsAction && c > r) {
        return { kind: 'blocked', label: 'Causal mask (att_masks = [1]*50): action aᵢ cannot attend to future steps j > i' };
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
                <text x={98} y={43.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '8.8px', fill: 'var(--text)' }}>
                  Img (64/v) + Lang (48) + State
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
   Figure 5 · Action Generation & Chunking Stepper (CVAE vs DDIM vs Flow)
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
      title="Figure 5 · How Action Heads Generate Motion: Generative Paths & Replanning Horizon"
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
                      x<tspan dy="2.5" fontSize="7">s−1</tspan><tspan dy="-2.5"> = α</tspan><tspan dy="2.5" fontSize="7">s</tspan><tspan dy="-2.5">(x</tspan><tspan dy="2.5" fontSize="7">s</tspan><tspan dy="-2.5"> − γ</tspan><tspan dy="2.5" fontSize="7">s</tspan><tspan dy="-2.5"> ε</tspan><tspan dy="2.5" fontSize="7">θ</tspan><tspan dy="-2.5">(x</tspan><tspan dy="2.5" fontSize="7">s</tspan><tspan dy="-2.5">, s | o))</tspan>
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
   Figure 6 · Closing Bridge: Interactive Part 3 Stress-Test Preview (RQ1–RQ5)
   ========================================================================== */

const BRIDGE_RQS = [
  {
    id: 'rq1',
    label: 'RQ1 · Language',
    color: PAL.amber,
    env: 'LIBERO 12-Task Subset · 10 eps/task (n = 120 / cond)',
    knob: 'Backbone Semantics (Truncated SmolLM2 vs. Florence-2 vs. PaliGemma)',
    hypothesis:
      'Probes paraphrases, empty prompts (Language Reliance Index), and swapped-target instructions on multi-object scenes to separate genuine language grounding from memorized visual shortcuts.',
  },
  {
    id: 'rq2',
    label: 'RQ2 · Counterfactuals',
    color: PAL.rose,
    env: 'LIBERO 12-Task Subset · 7 MuJoCo/RGB Edits (n = 60 / cond)',
    knob: 'Camera Fusion (Wrist Bypass vs. Unified Prefix) & Coordinates (ΔEEF vs. EE6D)',
    hypothesis:
      'Applies HackAtari-style causal scene edits — camera masking, target recoloring, clutter removal/addition, lighting jitter, and ±4 cm pose shifts — to expose hidden visual crutches.',
  },
  {
    id: 'rq3',
    label: 'RQ3 · Chunking',
    color: PAL.teal,
    env: 'LIBERO 12-Task Subset · Nominal vs. Pose Jitter (n = 36 / cell)',
    knob: (
      <>
        Open-Loop Execution Horizon <i>H</i><sub>exec</sub> ∈ {'{5, 10, 25, 30/50}'}
      </>
    ),
    hypothesis:
      'Sweeps how many steps of each predicted chunk execute open-loop before re-observing, quantifying where higher control Hz and smoother motion give way to blind-window misses under jitter.',
  },
  {
    id: 'rq4',
    label: 'RQ4 · Few-Shot Transfer',
    color: PAL.violet,
    env: 'Meta-World v3 (Sawyer 4-DoF) · 4 Tasks · N ∈ {10, 25, 50} Demos',
    knob: 'VLM Priors & Adaptation (Expert Tuning vs. 32 Soft Prompts vs. Scratch Policies)',
    hypothesis:
      'Adapts compact VLAs and scratch visuomotor controls (ACT, Diffusion Policy) to an unseen 4-DoF arm across escalating manipulation tasks under matched Apple M4 Pro compute.',
  },
  {
    id: 'rq5',
    label: 'RQ5 · Laptop Efficiency',
    color: PAL.cobalt,
    env: 'Canonical LIBERO (40 Tasks × 20 eps · n = 800 / model)',
    knob: 'Model Scale, Token Compression (64 vs. 256 tok/cam) & Chunk Throughput',
    hypothesis:
      'Maps where sub-1B flow VLAs sit on the local consumer-laptop Pareto frontier (canonical success rate vs. effective control Hz and peak unified MPS memory) against π₀.₅.',
  },
];

const LANG_PROBES = [
  {
    id: 'swapped',
    label: 'Swapped Target',
    color: PAL.rose,
    badge: 'Compliance vs. Habit',
    prompt: 'pick up the black bowl to the left of the ramekin and place it on the plate',
    changedPart: 'to the left of the ramekin',
    promptPrefix: 'pick up the black bowl ',
    promptSuffix: ' and place it on the plate',
    metric: 'Compliant swap success vs. habitual original-bowl completion',
    bet: 'Does the policy re-bind language to the second identical bowl, or replay its memorized trajectory to the usual bowl?',
    signal: 'Moving the original bowl exposes a habitual shortcut; grasping the newly named bowl proves active language grounding.',
  },
  {
    id: 'null',
    label: 'Empty Prompt “”',
    color: PAL.amber,
    badge: 'Language Reliance (LRI)',
    prompt: '""',
    metric: 'Language Reliance Index: LRI = (SR_nom − SR_null) / SR_nom',
    bet: 'Strips away 100% of text tokens while leaving pixels intact — measuring how much accuracy comes purely from visual scene memorization.',
    signal: 'High success with an empty prompt means the model ignores language and solves the task via visual shortcuts.',
  },
  {
    id: 'paraphrase',
    label: 'Paraphrase',
    color: PAL.cobalt,
    badge: 'Lexical Generalization',
    prompt: 'grasp the dark bowl between the dish and the small cup and set it onto the dish',
    metric: 'Paired ΔSR vs. matched nominal episodes (95% bootstrap CI)',
    bet: 'Tests whether trimming SmolLM2 to 16 layers hurts synonym and phrasing transfer compared to Florence-2 and co-trained PaliGemma.',
    signal: 'Sharp drop on identical physics proves brittle template matching rather than semantic understanding.',
  },
  {
    id: 'nominal',
    label: 'Nominal (Ref.)',
    color: PAL.emerald,
    badge: 'Unmodified Baseline',
    prompt: 'pick up the black bowl between the plate and the ramekin and place it on the plate',
    metric: 'Matched baseline success rate across 12 multi-object tasks',
    bet: 'Standard benchmark prompt seen during LIBERO fine-tuning — establishes the paired anchor for every language probe.',
    signal: 'High nominal accuracy alone cannot distinguish grounded instruction following from memorized scene-action pairs.',
  },
];

const CF_PROBES = [
  {
    id: 'remove_distractors',
    label: 'Remove Clutter',
    color: PAL.rose,
    deltaBadge: '−5 clutter objects',
    nomImg: '/images/blogs/small-vla-architectures/cf_object_nominal.jpg',
    cfImg: '/images/blogs/small-vla-architectures/cf_remove_distractors.jpg',
    sceneLabel: 'LIBERO-Object · Alphabet Soup → Basket',
    bet: 'HackAtari Simplification Paradox: do compact VLAs secretly anchor on irrelevant background clutter as spatial landmarks?',
    whatChanged: 'Five irrelevant grocery items are removed from the table via MuJoCo qpos; only the target can and basket remain.',
  },
  {
    id: 'add_distractor',
    label: 'Add Clutter',
    color: PAL.violet,
    deltaBadge: '+1 magenta cube',
    nomImg: '/images/blogs/small-vla-architectures/cf_object_nominal.jpg',
    cfImg: '/images/blogs/small-vla-architectures/cf_add_distractor.jpg',
    sceneLabel: 'LIBERO-Object · Unseen Static Distractor',
    bet: 'Tests visual token distraction when an out-of-distribution object enters both the 3rd-person and eye-in-hand camera views.',
    whatChanged: 'A bright magenta non-colliding cube is injected onto a free tabletop patch via native robosuite XML editing.',
  },
  {
    id: 'target_recolor',
    label: 'Target Recolor',
    color: PAL.sky,
    deltaBadge: 'bowl → cyan',
    nomImg: '/images/blogs/small-vla-architectures/cf_spatial_nominal.jpg',
    cfImg: '/images/blogs/small-vla-architectures/cf_target_recolor.jpg',
    sceneLabel: 'LIBERO-Spatial · Black Bowl → Cyan',
    bet: 'Probes whether models identify the target by shape and spatial relation or overfit to its training color texture.',
    whatChanged: 'The target object’s MuJoCo geom materials are recolored solid cyan across both cameras while geometry stays identical.',
  },
  {
    id: 'pose_jitter',
    label: 'Pose Jitter (±4 cm)',
    color: PAL.amber,
    deltaBadge: '±4 cm shift',
    nomImg: '/images/blogs/small-vla-architectures/cf_spatial_nominal.jpg',
    cfImg: '/images/blogs/small-vla-architectures/cf_pose_jitter.jpg',
    sceneLabel: 'LIBERO-Spatial · Object Spawn Shift',
    bet: 'Isolates relative ΔEEF (SmolVLA, π₀.₅) vs. absolute EE6D poses (X-VLA) when the target spawns 3–5 cm off its canonical spot.',
    whatChanged: 'The movable target is displaced 3–5 cm horizontally on a collision-free patch before physics settles.',
    showShiftArrow: true,
  },
  {
    id: 'mask_wrist',
    label: 'Mask Wrist',
    color: PAL.slate,
    deltaBadge: 'wrist = 0',
    nomImg: '/images/blogs/small-vla-architectures/cf_spatial_nominal.jpg',
    cfImg: '/images/blogs/small-vla-architectures/cf_mask_wrist.jpg',
    sceneLabel: 'LIBERO-Spatial · Eye-in-Hand Zeroed',
    bet: 'Measures how heavily fine grasping relies on close-range eye-in-hand feedback when only the global 3rd-person view remains.',
    whatChanged: 'All pixels from the eye-in-hand wrist camera are replaced with zeros on every control step.',
  },
  {
    id: 'mask_agentview',
    label: 'Mask 3rd-Person',
    color: PAL.teal,
    deltaBadge: '3rd-person = 0',
    nomImg: '/images/blogs/small-vla-architectures/cf_spatial_nominal.jpg',
    cfImg: '/images/blogs/small-vla-architectures/cf_mask_agentview.jpg',
    sceneLabel: 'LIBERO-Spatial · Global View Zeroed',
    bet: 'Directly tests X-VLA’s wrist bypass (wrist skips Florence-2’s text encoder) against unified prefix encoders (SmolVLA, π₀.₅).',
    whatChanged: 'All pixels from the 3rd-person agentview camera are zeroed out, leaving only the wrist camera and proprioception.',
  },
  {
    id: 'color_jitter',
    label: 'Color Jitter',
    color: PAL.emerald,
    deltaBadge: 'lighting / hue shift',
    nomImg: '/images/blogs/small-vla-architectures/cf_spatial_nominal.jpg',
    cfImg: '/images/blogs/small-vla-architectures/cf_color_jitter.jpg',
    sceneLabel: 'LIBERO-Spatial · Photometric Shift',
    bet: 'Tests whether pretrained visual encoders (SigLIP vs. DaViT) stay invariant to harsh lighting, exposure, and color-balance drift.',
    whatChanged: 'Global brightness, contrast, saturation, and hue shifts are applied consistently to both RGB camera streams.',
  },
];

const CHUNK_SWEEP_STEPS = [5, 10, 25, 50];

const TRANSFER_TASKS = [
  { name: 'Button Press', kind: 'Geometric targeting', diff: 1 },
  { name: 'Drawer Open', kind: 'Articulated pull', diff: 2 },
  { name: 'Push', kind: 'Contact-rich planar', diff: 3 },
  { name: 'Pick & Place', kind: 'Multi-stage grasp', diff: 4 },
];

const TRANSFER_POLICIES = [
  { name: 'ACT', color: PAL.slate, mode: 'From scratch · CVAE', detail: 'CNN spatial bias; no VLM prior' },
  { name: 'Diffusion', color: PAL.orange, mode: 'From scratch · 1D U-Net', detail: 'Multimodal DDIM; no VLM prior' },
  { name: 'SmolVLA', color: PAL.cobalt, mode: 'Frozen VLM · expert', detail: 'Reuses 16L VLM; tunes action expert' },
  { name: 'X-VLA', color: PAL.teal, mode: 'Frozen enc · 32 SP + DiT', detail: '32 soft prompts + domain projections' },
];

const LIBERO_SUITES_META = [
  { name: 'LIBERO-Spatial', tasks: '10 tasks', desc: 'Identical bowls, different spatial relations' },
  { name: 'LIBERO-Object', tasks: '10 tasks', desc: 'Distinct groceries placed into a basket' },
  { name: 'LIBERO-Goal', tasks: '10 tasks', desc: 'Shared tabletop scene, varying task goals' },
  { name: 'LIBERO-10 (Long)', tasks: '10 tasks', desc: 'Multi-stage two-object & stove sequences' },
];

export function SmallVlaBridgePreview() {
  const [rqId, setRqId] = useState('rq1');
  const [langProbeId, setLangProbeId] = useState('swapped');
  const [cfProbeId, setCfProbeId] = useState('remove_distractors');
  const [chunkExec, setChunkExec] = useState(10);
  const [chunkJitter, setChunkJitter] = useState(true);

  const activeRq = BRIDGE_RQS.find((r) => r.id === rqId) || BRIDGE_RQS[0];
  const langProbe = LANG_PROBES.find((p) => p.id === langProbeId) || LANG_PROBES[0];
  const cfProbe = CF_PROBES.find((p) => p.id === cfProbeId) || CF_PROBES[0];

  // RQ3 chunking schematic geometry
  const totalRollout = 50;
  const numChunks = Math.ceil(totalRollout / chunkExec);
  const chunkSegments = Array.from({ length: numChunks }, (_, idx) => {
    const start = idx * chunkExec;
    const len = Math.min(chunkExec, totalRollout - start);
    return { idx, start, len };
  });

  // Illustrative top-down grasp path (Start (38, 134) → Nominal target (232, 68) or Jittered target (238, 114))
  const targetPt = chunkJitter ? { x: 238, y: 114 } : { x: 232, y: 68 };
  const chunkTraj = (() => {
    if (!chunkJitter) {
      if (chunkExec === 5) {
        return {
          path: 'M 38,134 L 78,120 L 118,106 L 158,92 L 196,79 L 230,69',
          replans: [[38, 134], [78, 120], [118, 106], [158, 92], [196, 79]],
          outcome: 'Hits target (frequent replan seams → slower Hz)',
          tone: PAL.emerald,
        };
      }
      if (chunkExec === 10) {
        return {
          path: 'M 38,134 Q 88,116 116,105 Q 168,88 194,79 L 231,69',
          replans: [[38, 134], [116, 105], [194, 79]],
          outcome: 'Hits target smoothly (balanced Hz & checks)',
          tone: PAL.emerald,
        };
      }
      if (chunkExec === 25) {
        return {
          path: 'M 38,134 Q 108,102 152,92 Q 194,81 231,69',
          replans: [[38, 134], [152, 92]],
          outcome: 'Hits target fast (nominal hides blind-window risk)',
          tone: PAL.teal,
        };
      }
      return {
        path: 'M 38,134 Q 132,96 231,69',
        replans: [[38, 134]],
        outcome: 'Single open-loop arc hits nominal spot cleanly',
        tone: PAL.teal,
      };
    }
    // Pose jitter ON: actual bowl sits at (238, 114) while initial blind guess aims near nominal (232, 68)
    if (chunkExec === 5) {
      return {
        path: 'M 38,134 L 76,120 L 116,115 L 156,114 L 198,114 L 234,114',
        replans: [[38, 134], [76, 120], [116, 115], [156, 114], [198, 114]],
        outcome: 'Tight closed-loop correction reaches shifted bowl',
        tone: PAL.emerald,
      };
    }
    if (chunkExec === 10) {
      return {
        path: 'M 38,134 Q 82,115 114,108 Q 160,111 196,113 L 234,114',
        replans: [[38, 134], [114, 108], [196, 113]],
        outcome: 'Mid-approach replans still steer onto shifted bowl',
        tone: PAL.emerald,
      };
    }
    if (chunkExec === 25) {
      return {
        path: 'M 38,134 Q 104,99 162,88 Q 204,96 236,104',
        replans: [[38, 134], [162, 88]],
        outcome: 'Late single replan — wide arc risks grazing rim',
        tone: PAL.amber,
      };
    }
    return {
      path: 'M 38,134 Q 134,94 231,71',
      replans: [[38, 134]],
      outcome: 'Blind open-loop chunk commits to stale spot & misses',
      tone: PAL.rose,
    };
  })();

  return (
    <ChartCard
      title="Figure 6 · From Architectural Choices to Stress-Tests (Part 3 Preview)"
      subtitle="Interactive preview of the five Part 3 stress-tests — showing the exact language edits, real MuJoCo counterfactual frames, chunking trade-offs, and cross-embodiment transfer probes."
      takeaway="Nominal leaderboard accuracy cannot tell grounded, reactive control from brittle shortcuts — Part 3 turns every Part 2 architectural bet into a controlled probe."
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
              Protocol: <strong>{activeRq.env}</strong>
            </span>
            <span className="sci-readout-pill">
              Design Bet Isolated: <strong>{activeRq.knob}</strong>
            </span>
          </div>
          <div className="sci-readout-region">{activeRq.hypothesis}</div>
        </div>
      }
      footerNote={
        <>
          Real MuJoCo camera observations rendered in <code>small-vla-bench</code> (<code>LeRobot v0.7.1</code> on Apple M4 Pro
          MPS). Tabs RQ3 (chunking trajectories) and RQ5 (Pareto axes) are conceptual schematics illustrating what Part 3 measures
          — empirical success rates, confidence intervals, and latency curves follow in Part 3.
        </>
      }
    >
      <div className="vla-bridge-body" data-bridge-rq={rqId}>
        {/* ================================================================
            RQ1 · LANGUAGE GROUNDING & SHORTCUT PROBING
            ================================================================ */}
        {rqId === 'rq1' && (
          <div>
            <div className="vla-bridge-subbar" role="group" aria-label="Language probe condition">
              <span className="vla-primer-ctrl-label">Probe:</span>
              {LANG_PROBES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  data-lang-probe={p.id}
                  aria-pressed={langProbeId === p.id}
                  className={`vla-primer-pill ${langProbeId === p.id ? 'is-active' : ''}`}
                  onClick={() => setLangProbeId(p.id)}
                >
                  <i className="vla-wiring-preset-dot" style={{ background: p.color }} />
                  {p.label}
                </button>
              ))}
            </div>

            <div className="vla-bridge-lang-grid">
              {/* Left: Real LIBERO scene with SVG intent/shortcut overlay */}
              <div className="vla-bridge-scene-card">
                <div className="vla-bridge-scene-frame">
                  <img
                    src="/images/blogs/small-vla-architectures/libero_agentview.png"
                    alt="LIBERO Spatial tabletop scene with two identical black bowls, ramekin, plate, and cookie box"
                    className="vla-bridge-img"
                  />
                  <svg
                    viewBox="0 0 256 256"
                    className="vla-bridge-overlay"
                    role="img"
                    aria-label="Annotated LIBERO tabletop showing target bowl, alternate bowl, and plate under the selected language probe"
                    style={{ touchAction: 'pan-y' }}
                  >
                    <defs>
                      <marker id="vla-arr-em" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
                        <path d="M 0 1 L 7 4 L 0 7 z" fill="#10b981" />
                      </marker>
                      <marker id="vla-arr-co" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
                        <path d="M 0 1 L 7 4 L 0 7 z" fill="#3b82f6" />
                      </marker>
                      <marker id="vla-arr-am" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
                        <path d="M 0 1 L 7 4 L 0 7 z" fill="#f59e0b" />
                      </marker>
                      <marker id="vla-arr-ro" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
                        <path d="M 0 1 L 7 4 L 0 7 z" fill="#f43f5e" />
                      </marker>
                    </defs>

                    {/* Top scene badge */}
                    <rect x="8" y="8" width="240" height="22" rx="3" fill="rgba(15,23,42,0.78)" />
                    <text x="128" y="22.5" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#f8fafc">
                      {langProbeId === 'swapped'
                        ? 'Same pixels · Prompt points to Bowl B instead'
                        : langProbeId === 'null'
                        ? 'Prompt: “” (0 words) · Visual shortcut test'
                        : langProbeId === 'paraphrase'
                        ? 'Same scene & goal · Every noun/verb reworded'
                        : 'Nominal scene · Two identical black bowls'}
                    </text>

                    {/* Plate ring */}
                    <ellipse
                      cx="56"
                      cy="188"
                      rx="24"
                      ry="15"
                      fill="none"
                      stroke="#f8fafc"
                      strokeWidth="1.6"
                      strokeDasharray="3 2"
                    />
                    <rect x="33" y="206" width="46" height="15" rx="2.5" fill="rgba(15,23,42,0.82)" />
                    <text x="56" y="216.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#f8fafc">
                      Plate
                    </text>

                    {langProbeId === 'swapped' ? (
                      <>
                        {/* Bowl B (new target) */}
                        <circle cx="36" cy="125" r="17" fill="rgba(16,185,129,0.22)" stroke="#10b981" strokeWidth="2.3" />
                        <path
                          d="M 27,140 Q 22,168 40,180"
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="2.5"
                          markerEnd="url(#vla-arr-em)"
                        />
                        <rect x="10" y="90" width="90" height="16" rx="2.5" fill="rgba(5,150,105,0.92)" />
                        <text x="55" y="101" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#ffffff">
                          Bowl B · Obey swap
                        </text>

                        {/* Bowl A (habitual shortcut) */}
                        <circle cx="64" cy="148" r="17" fill="rgba(244,63,94,0.18)" stroke="#f43f5e" strokeWidth="2" strokeDasharray="3 2" />
                        <path
                          d="M 73,163 Q 82,175 73,183"
                          fill="none"
                          stroke="#f43f5e"
                          strokeWidth="2.1"
                          strokeDasharray="3 2"
                          markerEnd="url(#vla-arr-ro)"
                        />
                        <rect x="86" y="138" width="96" height="16" rx="2.5" fill="rgba(225,29,72,0.9)" />
                        <text x="134" y="149" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#ffffff">
                          Bowl A · Old habit
                        </text>
                      </>
                    ) : (
                      <>
                        {/* Bowl A highlighted */}
                        <circle
                          cx="64"
                          cy="148"
                          r="17"
                          fill={
                            langProbeId === 'null'
                              ? 'rgba(245,158,11,0.2)'
                              : langProbeId === 'paraphrase'
                              ? 'rgba(59,130,246,0.22)'
                              : 'rgba(16,185,129,0.22)'
                          }
                          stroke={
                            langProbeId === 'null'
                              ? '#f59e0b'
                              : langProbeId === 'paraphrase'
                              ? '#3b82f6'
                              : '#10b981'
                          }
                          strokeWidth="2.3"
                          strokeDasharray={langProbeId === 'null' ? '3 2' : undefined}
                        />
                        <path
                          d="M 62,165 L 58,175"
                          fill="none"
                          stroke={
                            langProbeId === 'null'
                              ? '#f59e0b'
                              : langProbeId === 'paraphrase'
                              ? '#3b82f6'
                              : '#10b981'
                          }
                          strokeWidth="2.5"
                          strokeDasharray={langProbeId === 'null' ? '3 2' : undefined}
                          markerEnd={
                            langProbeId === 'null'
                              ? 'url(#vla-arr-am)'
                              : langProbeId === 'paraphrase'
                              ? 'url(#vla-arr-co)'
                              : 'url(#vla-arr-em)'
                          }
                        />
                        <rect x="86" y="139" width="110" height="16" rx="2.5" fill="rgba(15,23,42,0.85)" />
                        <text x="141" y="150" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#f8fafc">
                          {langProbeId === 'null'
                            ? 'Still picked w/ “”?'
                            : langProbeId === 'paraphrase'
                            ? 'Bowl A · Same goal'
                            : 'Bowl A · Target'}
                        </text>
                        {/* Subtle marker on alternate bowl */}
                        <circle cx="36" cy="125" r="14" fill="none" stroke="rgba(248,250,252,0.65)" strokeWidth="1.2" strokeDasharray="2 2" />
                        <rect x="11" y="95" width="52" height="14" rx="2.5" fill="rgba(15,23,42,0.72)" />
                        <text x="37" y="105" textAnchor="middle" fontSize="7.8" fontWeight="600" fill="#e2e8f0">
                          Bowl B
                        </text>
                      </>
                    )}
                  </svg>
                </div>
                <div className="vla-bridge-scene-foot">
                  LIBERO-Spatial · 256×256 3rd-person view (Franka 7-DoF)
                </div>
              </div>

              {/* Right: Prompt diff card + what it isolates */}
              <div className="vla-bridge-info-col">
                <div className="vla-bridge-prompt-box">
                  <div className="vla-bridge-box-head">
                    <span>Instruction fed to VLA</span>
                    <span className="vla-bridge-tag" style={{ color: langProbe.color }}>
                      {langProbe.badge}
                    </span>
                  </div>
                  <div className="vla-bridge-prompt-ref">
                    <span className="vla-bridge-prompt-k">Nominal:</span> “pick up the black bowl between the plate and the ramekin and place it on the plate”
                  </div>
                  <div
                    className="vla-bridge-prompt-active"
                    style={{ borderLeftColor: langProbe.color }}
                  >
                    <span className="vla-bridge-prompt-k">{langProbe.label}:</span>{' '}
                    {langProbeId === 'swapped' ? (
                      <>
                        “{langProbe.promptPrefix}
                        <mark className="vla-bridge-mark-rose">{langProbe.changedPart}</mark>
                        {langProbe.promptSuffix}”
                      </>
                    ) : langProbeId === 'null' ? (
                      <mark className="vla-bridge-mark-amber">&quot;&quot; (empty string · 0 text tokens)</mark>
                    ) : langProbeId === 'paraphrase' ? (
                      <>
                        “<mark className="vla-bridge-mark-cobalt">grasp</mark> the{' '}
                        <mark className="vla-bridge-mark-cobalt">dark</mark> bowl between the{' '}
                        <mark className="vla-bridge-mark-cobalt">dish</mark> and the{' '}
                        <mark className="vla-bridge-mark-cobalt">small cup</mark> and{' '}
                        <mark className="vla-bridge-mark-cobalt">set it onto the dish</mark>”
                      </>
                    ) : (
                      <>“{langProbe.prompt}”</>
                    )}
                  </div>
                </div>

                <div className="vla-bridge-mini-cards">
                  <div className="vla-bridge-mini-card">
                    <div className="vla-bridge-mini-k">What It Tests</div>
                    <div className="vla-bridge-mini-v">{langProbe.bet}</div>
                  </div>
                  <div className="vla-bridge-mini-card">
                    <div className="vla-bridge-mini-k">Diagnostic Signal</div>
                    <div className="vla-bridge-mini-v">{langProbe.signal}</div>
                  </div>
                  <div className="vla-bridge-mini-card">
                    <div className="vla-bridge-mini-k">Metric in Part 3</div>
                    <div className="vla-bridge-mini-v">
                      {langProbeId === 'null' ? (
                        <>
                          Language Reliance Index: <code>LRI = (SR<sub>nom</sub> − SR<sub>null</sub>) / SR<sub>nom</sub></code>{' '}
                          (95% paired bootstrap CI)
                        </>
                      ) : (
                        langProbe.metric
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            RQ2 · REAL MUJOCO VISUAL & SPATIAL COUNTERFACTUALS
            ================================================================ */}
        {rqId === 'rq2' && (
          <div>
            <div className="vla-bridge-subbar" role="group" aria-label="Counterfactual scene intervention">
              <span className="vla-primer-ctrl-label">Edit (7):</span>
              {CF_PROBES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  data-cf-probe={p.id}
                  aria-pressed={cfProbeId === p.id}
                  className={`vla-primer-pill ${cfProbeId === p.id ? 'is-active' : ''}`}
                  onClick={() => setCfProbeId(p.id)}
                >
                  <i className="vla-wiring-preset-dot" style={{ background: p.color }} />
                  {p.label}
                </button>
              ))}
            </div>

            <div className="vla-bridge-cf-compare">
              {/* Left: Nominal dual-camera observation */}
              <div className="vla-bridge-cf-card">
                <div className="vla-bridge-cf-head">
                  <span>Nominal Input</span>
                  <span className="vla-bridge-cf-cams">3rd-Person | Wrist</span>
                </div>
                <div className="vla-bridge-cf-media">
                  <img
                    src={cfProbe.nomImg}
                    alt={`Nominal dual-camera MuJoCo observation for ${cfProbe.sceneLabel}`}
                    className="vla-bridge-img"
                  />
                  <span className="vla-bridge-cam-tag is-left">3rd-Person</span>
                  <span className="vla-bridge-cam-tag is-right">Wrist</span>
                </div>
              </div>

              {/* Center delta arrow */}
              <div className="vla-bridge-cf-mid" aria-hidden="true">
                <span className="vla-bridge-cf-arrow">→</span>
                <span className="vla-bridge-cf-delta" style={{ borderColor: cfProbe.color, color: cfProbe.color }}>
                  {cfProbe.deltaBadge}
                </span>
              </div>

              {/* Right: Counterfactual dual-camera observation */}
              <div className="vla-bridge-cf-card" style={{ borderColor: cfProbe.color }}>
                <div className="vla-bridge-cf-head">
                  <strong style={{ color: cfProbe.color }}>{cfProbe.label}</strong>
                  <span className="vla-bridge-cf-cams">{cfProbe.sceneLabel}</span>
                </div>
                <div className="vla-bridge-cf-media">
                  <img
                    src={cfProbe.cfImg}
                    alt={`Counterfactual ${cfProbe.label} dual-camera MuJoCo observation`}
                    className="vla-bridge-img"
                  />
                  {cfProbe.showShiftArrow && (
                    <svg
                      viewBox="0 0 512 256"
                      className="vla-bridge-overlay"
                      role="img"
                      aria-label="4 cm horizontal bowl displacement overlay"
                      style={{ touchAction: 'pan-y' }}
                    >
                      <defs>
                        <marker id="vla-arr-shift" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
                          <path d="M 0 1 L 7 4 L 0 7 z" fill="#f59e0b" />
                        </marker>
                      </defs>
                      <circle cx="63" cy="148" r="16" fill="none" stroke="#f8fafc" strokeWidth="1.6" strokeDasharray="3 2" />
                      <circle cx="74" cy="146" r="16" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" strokeWidth="2.2" />
                      <line x1="60" y1="148" x2="77" y2="146" stroke="#f59e0b" strokeWidth="2.4" markerEnd="url(#vla-arr-shift)" />
                      <rect x="86" y="136" width="66" height="17" rx="2.5" fill="rgba(15,23,42,0.86)" />
                      <text x="119" y="147.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fbbf24">
                        ±4 cm shift
                      </text>
                    </svg>
                  )}
                  <span className="vla-bridge-cam-tag is-left">3rd-Person</span>
                  <span className="vla-bridge-cam-tag is-right">Wrist</span>
                </div>
              </div>
            </div>

            <div className="vla-bridge-cf-notes">
              <div className="vla-bridge-mini-card">
                <div className="vla-bridge-mini-k">What Changes in MuJoCo</div>
                <div className="vla-bridge-mini-v">{cfProbe.whatChanged}</div>
              </div>
              <div className="vla-bridge-mini-card">
                <div className="vla-bridge-mini-k">Architectural Bet on Trial</div>
                <div className="vla-bridge-mini-v">{cfProbe.bet}</div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            RQ3 · ACTION-CHUNK EXECUTION HORIZON SWEEP (SCHEMATIC)
            ================================================================ */}
        {rqId === 'rq3' && (
          <div>
            <div className="vla-bridge-subbar" role="group" aria-label="Chunk execution horizon controls">
              <span className="vla-primer-ctrl-label">
                Execute <i>H</i><sub>exec</sub>:
              </span>
              {CHUNK_SWEEP_STEPS.map((n) => (
                <button
                  key={n}
                  type="button"
                  data-chunk-exec={n}
                  aria-pressed={chunkExec === n}
                  className={`vla-primer-pill ${chunkExec === n ? 'is-active' : ''}`}
                  onClick={() => setChunkExec(n)}
                >
                  {n === 50 ? '50 (X-VLA: 30)' : `${n} steps`}
                </button>
              ))}
              <span className="vla-wiring-preset-sep" aria-hidden="true" />
              <span className="vla-primer-ctrl-label">Scene:</span>
              <button
                type="button"
                data-chunk-scene="nominal"
                aria-pressed={!chunkJitter}
                className={`vla-primer-pill ${!chunkJitter ? 'is-active' : ''}`}
                onClick={() => setChunkJitter(false)}
              >
                Nominal
              </button>
              <button
                type="button"
                data-chunk-scene="jitter"
                aria-pressed={chunkJitter}
                className={`vla-primer-pill ${chunkJitter ? 'is-active is-rose' : ''}`}
                onClick={() => setChunkJitter(true)}
              >
                Pose Jitter (±4 cm)
              </button>
            </div>

            <div className="vla-bridge-chunk-grid">
              {/* Left: 50-step replanning vs blind open-loop bar */}
              <div className="vla-primer-trace-panel">
                <div className="vla-primer-panel-head">
                  <span>50-step rollout: camera replans vs. blind open-loop span</span>
                  <span className="vla-primer-panel-legend">
                    <span>
                      <i style={{ background: PAL.cobalt }} />
                      VLM replan
                    </span>
                    <span>
                      <i style={{ background: chunkExec >= 25 && chunkJitter ? PAL.rose : PAL.teal }} />
                      Blind playback
                    </span>
                  </span>
                </div>
                <svg
                  viewBox="0 0 420 156"
                  width="100%"
                  role="img"
                  aria-label="Rollout timeline showing VLM replanning checkpoints and open-loop playback spans"
                  style={{ touchAction: 'pan-y', display: 'block' }}
                >
                  <text x="12" y="18" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">
                    Re-observes cameras {numChunks}× per 50 steps (every {chunkExec} steps)
                  </text>
                  <rect x="12" y="28" width="396" height="32" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
                  {chunkSegments.map((seg) => {
                    const sx = 12 + (seg.start / totalRollout) * 396;
                    const sw = (seg.len / totalRollout) * 396;
                    const spanFill = chunkExec >= 25 && chunkJitter ? PAL.rose : PAL.teal;
                    return (
                      <g key={`seg-${seg.idx}`}>
                        <rect
                          x={sx + 4}
                          y="31"
                          width={Math.max(4, sw - 5.5)}
                          height="26"
                          rx="2"
                          fill={spanFill}
                          fillOpacity="0.18"
                          stroke={spanFill}
                          strokeWidth="1"
                        />
                        <rect x={sx + 0.5} y="27" width="4.5" height="34" rx="1" fill={PAL.cobalt} />
                        {sw >= 46 && (
                          <text
                            x={sx + 4 + (sw - 5.5) / 2}
                            y="47"
                            textAnchor="middle"
                            fontSize="8.8"
                            fontWeight="700"
                            fill={spanFill}
                          >
                            {seg.len} blind steps
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* Three conceptual trade-off meters */}
                  {[
                    {
                      y: 82,
                      label: 'Effective Hz',
                      pct: chunkExec === 5 ? 24 : chunkExec === 10 ? 48 : chunkExec === 25 ? 78 : 96,
                      tag: chunkExec === 5 ? 'Slow (many VLM calls)' : chunkExec === 10 ? 'Balanced' : chunkExec === 25 ? 'Fast' : 'Max throughput',
                      color: PAL.cobalt,
                    },
                    {
                      y: 108,
                      label: 'Smoothness',
                      pct: chunkExec === 5 ? 36 : chunkExec === 10 ? 60 : chunkExec === 25 ? 82 : 94,
                      tag: chunkExec === 5 ? 'More chunk seams' : chunkExec === 10 ? 'Fewer seams' : 'Low action jerk',
                      color: PAL.teal,
                    },
                    {
                      y: 134,
                      label: 'Blind risk',
                      pct: chunkExec === 5 ? 16 : chunkExec === 10 ? 32 : chunkExec === 25 ? 68 : 95,
                      tag:
                        !chunkJitter
                          ? 'Hidden on nominal'
                          : chunkExec <= 10
                          ? 'Recovers mid-grasp'
                          : chunkExec === 25
                          ? 'Drifts under jitter'
                          : 'Commits to stale pose',
                      color: chunkExec >= 25 && chunkJitter ? PAL.rose : PAL.amber,
                    },
                  ].map((m) => (
                    <g key={m.label}>
                      <text x="82" y={m.y + 4} textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">
                        {m.label}
                      </text>
                      <rect x="90" y={m.y - 6} width="166" height="12" rx="2.5" fill="var(--bg-subtle)" stroke="var(--border)" />
                      <rect x="90" y={m.y - 6} width={(166 * m.pct) / 100} height="12" rx="2.5" fill={m.color} fillOpacity="0.78" />
                      <text x="264" y={m.y + 4} fontSize="8.8" fontWeight="600" fill="var(--text-subtle)">
                        {m.tag}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              {/* Right: Top-down schematic grasp recovery */}
              <div className="vla-primer-trace-panel">
                <div className="vla-primer-panel-head">
                  <span>Illustrative approach path (top-down)</span>
                  <span className="vla-primer-regime" style={{ color: chunkTraj.tone }}>
                    {chunkJitter ? 'Pose Jitter' : 'Nominal'}
                  </span>
                </div>
                <svg
                  viewBox="0 0 280 156"
                  width="100%"
                  role="img"
                  aria-label="Illustrative top-down robot grasp trajectory comparing closed-loop replanning against long open-loop chunks"
                  style={{ touchAction: 'pan-y', display: 'block' }}
                >
                  <rect x="8" y="10" width="264" height="124" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
                  {/* Nominal expected bowl */}
                  <circle cx="232" cy="68" r="14" fill="none" stroke="var(--text-subtle)" strokeWidth="1.3" strokeDasharray="3 2" />
                  <text x="232" y="47" textAnchor="middle" fontSize="8" fill="var(--text-subtle)">
                    {chunkJitter ? 'expected spot' : 'target bowl'}
                  </text>

                  {/* Actual bowl */}
                  <circle
                    cx={targetPt.x}
                    cy={targetPt.y}
                    r="14"
                    fill={chunkJitter ? PAL.amber : PAL.emerald}
                    fillOpacity="0.22"
                    stroke={chunkJitter ? PAL.amber : PAL.emerald}
                    strokeWidth="2"
                  />
                  {chunkJitter && (
                    <>
                      <line x1="232" y1="82" x2="237" y2="98" stroke={PAL.amber} strokeWidth="1.4" strokeDasharray="2 2" />
                      <text x="218" y="128" textAnchor="end" fontSize="8" fontWeight="700" fill={PAL.amber}>
                        shifted ±4 cm
                      </text>
                    </>
                  )}

                  {/* Gripper start */}
                  <rect x="26" y="122" width="24" height="20" rx="3" fill="var(--bg-elevated)" stroke={PAL.cobalt} strokeWidth="1.5" />
                  <text x="38" y="116" textAnchor="middle" fontSize="8" fontWeight="700" fill={PAL.cobalt}>
                    Gripper
                  </text>

                  {/* Trajectory curve */}
                  <path d={chunkTraj.path} fill="none" stroke={chunkTraj.tone} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

                  {/* Replan checkpoints */}
                  {chunkTraj.replans.map(([rx, ry], idx) => (
                    <circle key={`rp-${idx}`} cx={rx} cy={ry} r="4.2" fill={PAL.cobalt} stroke="var(--bg-elevated)" strokeWidth="1.4" />
                  ))}

                  <text x="140" y="149" textAnchor="middle" fontSize="8.3" fontWeight="600" fill={chunkTraj.tone}>
                    {chunkTraj.outcome}
                  </text>
                </svg>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            RQ4 · CROSS-EMBODIMENT FEW-SHOT TRANSFER (FRANKA → SAWYER)
            ================================================================ */}
        {rqId === 'rq4' && (
          <div>
            <div className="vla-bridge-transfer-top">
              <div className="vla-bridge-emb-card">
                <div className="vla-bridge-cf-head">
                  <strong>Pretraining Embodiment</strong>
                  <span className="vla-bridge-cf-cams">Franka Panda</span>
                </div>
                <div className="vla-bridge-emb-media">
                  <img
                    src="/images/blogs/small-vla-architectures/libero_agentview.png"
                    alt="LIBERO Franka Panda 7-DoF tabletop scene"
                    className="vla-bridge-img"
                  />
                </div>
                <div className="vla-bridge-emb-meta">7-DoF arm · 2 cameras · 8-D proprio</div>
              </div>

              <div className="vla-bridge-transfer-mid">
                <div className="vla-bridge-cf-arrow">→</div>
                <span className="vla-bridge-shift-pill">7-DoF → 4-DoF</span>
                <span className="vla-bridge-shift-pill">2 cams → 1 cam</span>
                <span className="vla-bridge-shift-pill">0 oracle state</span>
                <span className="vla-bridge-shift-pill is-accent">D₁₀ ⊂ D₂₅ ⊂ D₅₀</span>
              </div>

              <div className="vla-bridge-emb-card" style={{ borderColor: PAL.violet }}>
                <div className="vla-bridge-cf-head">
                  <strong style={{ color: PAL.violet }}>Unseen Target Arm</strong>
                  <span className="vla-bridge-cf-cams">Sawyer · Meta-World v3</span>
                </div>
                <div className="vla-bridge-emb-media">
                  <img
                    src="/images/blogs/small-vla-architectures/metaworld_corner2.png"
                    alt="Meta-World button-press-v3 Sawyer 4-DoF red robot arm"
                    className="vla-bridge-img"
                  />
                </div>
                <div className="vla-bridge-emb-meta">4-DoF arm · 480² corner2 RGB · 4-D state</div>
              </div>
            </div>

            <div className="vla-bridge-task-ladder">
              <span className="vla-primer-ctrl-label">4 target tasks (3 seeds · 1,000 steps):</span>
              {TRANSFER_TASKS.map((t) => (
                <span key={t.name} className="vla-bridge-task-chip">
                  <strong>{t.diff}. {t.name}</strong>
                  <span>{t.kind}</span>
                </span>
              ))}
            </div>

            <div className="vla-bridge-policy-grid">
              {TRANSFER_POLICIES.map((pol) => (
                <div key={pol.name} className="vla-bridge-policy-card" style={{ borderTopColor: pol.color }}>
                  <div className="vla-bridge-policy-name" style={{ color: pol.color }}>
                    {pol.name}
                  </div>
                  <div className="vla-bridge-policy-mode">{pol.mode}</div>
                  <div className="vla-bridge-policy-detail">{pol.detail}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================
            RQ5 · CONSUMER-LAPTOP EFFICIENCY & PARETO FRONTIER
            ================================================================ */}
        {rqId === 'rq5' && (
          <div className="vla-bridge-eff-grid">
            <div className="vla-primer-trace-panel">
              <div className="vla-primer-panel-head">
                <span>4 Canonical LIBERO Suites (40 tasks × 20 eps)</span>
                <span className="vla-primer-regime" style={{ color: PAL.cobalt }}>
                  n = 800 / model
                </span>
              </div>
              <div className="vla-bridge-suite-grid">
                {LIBERO_SUITES_META.map((s) => (
                  <div key={s.name} className="vla-bridge-suite-box">
                    <div className="vla-bridge-suite-top">
                      <strong>{s.name}</strong>
                      <span>{s.tasks}</span>
                    </div>
                    <div className="vla-bridge-suite-desc">{s.desc}</div>
                  </div>
                ))}
              </div>
              <div className="vla-bridge-hw-strip">
                <strong>Unified local hardware:</strong> Apple M4 Pro (20-core integrated GPU · 48 GB unified RAM · PyTorch MPS) ·
                95% Wilson CIs + median chunk latency [p25, p75]
              </div>
            </div>

            <div className="vla-primer-trace-panel">
              <div className="vla-primer-panel-head">
                <span>3-Axis Pareto Question (conceptual)</span>
                <span className="vla-primer-regime" style={{ color: PAL.slate }}>
                  Measured in Part 3
                </span>
              </div>
              <svg
                viewBox="0 0 320 198"
                width="100%"
                role="img"
                aria-label="Conceptual Pareto axes comparing canonical success rate, effective control Hz, and unified memory across SmolVLA, X-VLA, and pi0.5"
                style={{ touchAction: 'pan-y', display: 'block' }}
              >
                {/* Plot frame */}
                <rect x="44" y="14" width="260" height="142" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
                {/* Gridlines */}
                {[50, 86, 122].map((gy) => (
                  <line key={`hy-${gy}`} x1="44" y1={gy} x2="304" y2={gy} stroke="var(--border)" strokeDasharray="2 3" />
                ))}
                {[110, 176, 242].map((gx) => (
                  <line key={`vx-${gx}`} x1={gx} y1="14" x2={gx} y2="156" stroke="var(--border)" strokeDasharray="2 3" />
                ))}

                {/* Ideal corner highlight */}
                <rect x="210" y="18" width="90" height="32" rx="3" fill={PAL.emerald} fillOpacity="0.12" stroke={PAL.emerald} strokeDasharray="3 2" />
                <text x="255" y="31" textAnchor="middle" fontSize="8.2" fontWeight="700" fill={PAL.emerald}>
                  Ideal frontier
                </text>
                <text x="255" y="42.5" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
                  high SR · high Hz · tiny
                </text>

                {/* Conceptual bet markers (question bubbles, not plotted data) */}
                {[
                  { cx: 106, cy: 112, r: 13, color: PAL.cobalt, name: 'SmolVLA', sub: '64-tok edge bet' },
                  { cx: 184, cy: 84, r: 18, color: PAL.teal, name: 'X-VLA', sub: '30-step chunk bet' },
                  { cx: 98, cy: 52, r: 23, color: PAL.violet, name: 'π₀.₅', sub: '3B dual-stream ref' },
                ].map((b) => (
                  <g key={b.name}>
                    <circle
                      cx={b.cx}
                      cy={b.cy}
                      r={b.r}
                      fill={b.color}
                      fillOpacity="0.16"
                      stroke={b.color}
                      strokeWidth="1.6"
                      strokeDasharray="3 2"
                    />
                    <text x={b.cx} y={b.cy + 3.5} textAnchor="middle" fontSize="11" fontWeight="700" fill={b.color}>
                      ?
                    </text>
                    <text x={b.cx + b.r + 5} y={b.cy - 1} fontSize="8.6" fontWeight="700" fill="var(--text)">
                      {b.name}
                    </text>
                    <text x={b.cx + b.r + 5} y={b.cy + 10} fontSize="7.5" fill="var(--text-subtle)">
                      {b.sub}
                    </text>
                  </g>
                ))}

                {/* Axis labels */}
                <text x="174" y="174" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">
                  Effective Control Rate (Hz) →
                </text>
                <text x="174" y="188" textAnchor="middle" fontSize="7.8" fill="var(--text-subtle)">
                  bubble size = peak MPS memory (illustrative placement)
                </text>
                <text
                  x="16"
                  y="86"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="var(--text-muted)"
                  transform="rotate(-90 16 86)"
                >
                  Canonical SR (%) →
                </text>
              </svg>
            </div>
          </div>
        )}
      </div>
    </ChartCard>
  );
}
