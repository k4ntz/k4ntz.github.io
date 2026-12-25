'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useBlogCitations } from '@/lib/citationsContext';

const URL_TO_CITE_KEY = {
  'https://arxiv.org/abs/2506.01844': 'shukor2025smolvla',
  'https://arxiv.org/abs/2510.10274': 'zheng2025xvla',
  'https://arxiv.org/abs/2307.15818': 'brohan2023rt2',
  'https://arxiv.org/abs/2406.09246': 'kim2024openvla',
  'https://arxiv.org/abs/2502.19645': 'kim2025oft',
  'https://arxiv.org/abs/2501.09747': 'pertsch2025fast',
  'https://arxiv.org/abs/2504.16054': 'intelligence2025pi05',
  'https://arxiv.org/abs/2505.23705': 'driess2025ki',
  'https://arxiv.org/abs/2304.13705': 'zhao2023act',
  'https://arxiv.org/abs/2303.04137': 'chi2023diffusion',
  'https://arxiv.org/abs/2503.14734': 'nvidia2025groot',
  'https://www.figure.ai/news/helix': 'figure2025helix',
  'https://arxiv.org/abs/2503.20020': 'gemini2025robotics',
  'https://arxiv.org/abs/2410.11758': 'ye2024lapa',
  'https://arxiv.org/abs/2505.06111': 'bu2025univla',
};

function InlineCiteGroup({ keys, citationMap, openReference, className = '' }) {
  const entries = keys
    .map((k) => citationMap && citationMap[k])
    .filter(Boolean)
    .sort((a, b) => a.num - b.num);
  if (entries.length === 0) return null;
  return (
    <span className={`cite-group ${className}`.trim()}>
      [
      {entries.map((ref, idx) => (
        <React.Fragment key={ref.key}>
          {idx > 0 && ', '}
          <a
            href={`#ref-${ref.key}`}
            className="cite-link"
            title={`${ref.shortAuthor} (${ref.year}) — ${ref.title}`}
            onClick={(e) => {
              e.preventDefault();
              openReference(ref.key);
            }}
          >
            {ref.num}
          </a>
        </React.Fragment>
      ))}
      ]
    </span>
  );
}

/* ==========================================================================
   Figure 1 · The Vision-Language-Action Paradigm Map (2023–2026)
   - "Timeline" overview (4 paradigms × log parameter scale × year progression)
   - Selecting any paradigm smoothly shifts its lane to the left and reveals
     a unified, persistent-node morphing architecture diagram grounded in a
     single running example ("pick up the red mug")
   - Clicking any method morphs the paradigm overview into that method's
     exact structural components, highlighting what changed + citing primary
     papers and LeRobot v0.7.1 source files.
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

const PARADIGM_COLS = [
  {
    id: 'visuomotor',
    x0: 64,
    w: 190,
    label: '1. Visuomotor',
    sub: 'Base · No VLM',
    years: '2023',
    color: PAL.slate,
  },
  {
    id: 'discrete',
    x0: 268,
    w: 196,
    label: '2. Discrete / OFT',
    sub: 'Tokens or Parallel L1',
    years: '2023–2025',
    color: PAL.amber,
  },
  {
    id: 'flow',
    x0: 478,
    w: 196,
    label: '3. Flow VLAs',
    sub: 'Continuous Experts',
    years: '2025',
    color: PAL.cobalt,
  },
  {
    id: 'frontier',
    x0: 688,
    w: 196,
    label: '4. Dual-Sys & Latent',
    sub: 'Async & Video Latents',
    years: '2025–2026',
    color: PAL.violet,
  },
];

const TAXONOMY_MODELS = [
  {
    id: 'diffusion',
    name: 'Diffusion Policy',
    sub: '263M',
    col: 'visuomotor',
    y: 260,
    stackIdx: 0,
    color: PAL.teal,
    evaluated: true,
    year: '2023',
    backbone: 'ResNet-18 + SpatialSoftmax',
    actionHead: '1D Conditional U-Net (DDPM/DDIM)',
    status: 'Standard generative control baseline',
  },
  {
    id: 'act',
    name: 'ACT',
    sub: '52M',
    col: 'visuomotor',
    y: 318,
    stackIdx: 1,
    color: PAL.slate,
    evaluated: true,
    year: '2023',
    backbone: 'ResNet-18 + 2D Pos. Emb.',
    actionHead: 'CVAE Transformer (one-shot chunk)',
    status: 'Standard non-VLA baseline',
  },
  {
    id: 'rt2',
    name: 'RT-2',
    sub: '55B',
    col: 'discrete',
    y: 84,
    stackIdx: 0,
    color: PAL.amber,
    evaluated: false,
    year: '2023',
    backbone: 'PaLI-X / PaLM-E (co-fine-tuned)',
    actionHead: '256 Uniform Bins (AR Text Tokens)',
    status: 'Pioneering — superseded at inference',
  },
  {
    id: 'openvla',
    name: 'OpenVLA',
    sub: '7B',
    col: 'discrete',
    y: 138,
    stackIdx: 1,
    color: PAL.amber,
    evaluated: false,
    year: '2024',
    backbone: 'SigLIP + DINOv2 + Llama-2',
    actionHead: '256 Quantile Bins (AR Tokens)',
    status: 'Legacy open-weight baseline',
  },
  {
    id: 'openvla_oft',
    name: 'OpenVLA-OFT',
    sub: '7B',
    col: 'discrete',
    y: 192,
    stackIdx: 2,
    color: PAL.orange,
    evaluated: false,
    year: '2025',
    backbone: 'OpenVLA-7B + Proprio + FiLM',
    actionHead: 'Parallel BiDi MLP (L1 Chunks)',
    status: 'Active open-weight recipe (~26×)',
  },
  {
    id: 'pi0_fast',
    name: 'π₀-FAST',
    sub: '3.0B',
    col: 'discrete',
    y: 244,
    stackIdx: 3,
    color: PAL.orange,
    evaluated: false,
    year: '2025',
    backbone: 'PaliGemma-3B',
    actionHead: 'DCT + BPE Chunk Tokens (AR → IDCT)',
    status: 'Training-time VLM supervision',
  },
  {
    id: 'pi05',
    name: 'π₀.₅',
    sub: '4.1B',
    col: 'flow',
    y: 134,
    stackIdx: 0,
    color: PAL.violet,
    evaluated: true,
    year: '2025',
    backbone: 'PaliGemma-3B (18L Gemma-2B + SigLIP)',
    actionHead: 'Gemma-300M Joint MoE + adaRMSNorm',
    status: 'Industry reference · Benchmarked',
  },
  {
    id: 'xvla',
    name: 'X-VLA',
    sub: '~879M',
    col: 'flow',
    y: 214,
    stackIdx: 1,
    color: PAL.teal,
    evaluated: true,
    year: '2025',
    backbone: 'Florence-2 Enc (Decoder Dropped)',
    actionHead: '24L Soft-Prompted BiDi DiT (EE6D)',
    status: 'Compact cross-embodiment · Benchmarked',
  },
  {
    id: 'smolvla',
    name: 'SmolVLA',
    sub: '~450M',
    col: 'flow',
    y: 292,
    stackIdx: 2,
    color: PAL.cobalt,
    evaluated: true,
    year: '2025',
    backbone: 'SmolVLM2-500M (16L Truncated)',
    actionHead: '16L 0.75× Interleaved Flow Expert',
    status: 'Edge-first compact VLA · Benchmarked',
  },
  {
    id: 'groot',
    name: 'GR00T N1',
    sub: '~2.2B',
    col: 'frontier',
    y: 122,
    stackIdx: 0,
    color: PAL.violet,
    evaluated: false,
    year: '2025',
    backbone: 'Eagle-2 VLM (Layer 12 · Sys 2)',
    actionHead: 'Flow-Matching DiT (Sys 1 · Emb. MLP)',
    status: 'Open-weight humanoid foundation',
  },
  {
    id: 'helix_gemini',
    name: 'Helix / Gemini Rob.',
    sub: 'Dual-Sys',
    col: 'frontier',
    y: 202,
    stackIdx: 1,
    color: PAL.rose,
    evaluated: false,
    year: '2025–26',
    variants: [
      { id: 'helix', label: 'Helix' },
      { id: 'gemini_rob', label: 'Gemini Rob.' },
    ],
    backbone: 'Decoupled Slow VLM (Sys 2)',
    actionHead: 'Fast Onboard Motor Policy (Sys 1)',
    status: '2 distinct architectures (toggle above)',
  },
  {
    id: 'lapa_univla',
    name: 'LAPA / UniVLA',
    sub: 'Latent',
    col: 'frontier',
    y: 282,
    stackIdx: 2,
    color: PAL.emerald,
    evaluated: false,
    year: '2025',
    variants: [
      { id: 'lapa', label: 'LAPA' },
      { id: 'univla', label: 'UniVLA' },
    ],
    backbone: 'VLM + Video Latent Action Model',
    actionHead: 'Replaced Head (LAPA) / 12M Dec (UniVLA)',
    status: '2 distinct architectures (toggle above)',
  },
];

/* Standard persistent slot anchors on the 688 × 346 architecture canvas.
   Keeping stable slot IDs lets CSS transform smoothly glide boxes between states. */
const SLOT_RECTS = {
  cam_main_tall: { x: 18, y: 40, w: 124, h: 86 },
  cam_main_compact: { x: 18, y: 38, w: 124, h: 58 },
  cam_aux: { x: 18, y: 104, w: 124, h: 48 },
  lang_tall: { x: 18, y: 140, w: 124, h: 56 },
  lang_compact: { x: 18, y: 160, w: 124, h: 50 },
  proprio_tall: { x: 18, y: 210, w: 124, h: 56 },
  proprio_compact: { x: 18, y: 218, w: 124, h: 50 },
  enc_vis: { x: 170, y: 40, w: 154, h: 56 },
  backbone: { x: 170, y: 112, w: 154, h: 78 },
  aux_mod: { x: 170, y: 206, w: 154, h: 60 },
  bridge: { x: 356, y: 40, w: 162, h: 54 },
  head: { x: 356, y: 112, w: 162, h: 78 },
  noise: { x: 356, y: 206, w: 162, h: 60 },
};

const NODE_IDS = [
  'cam_main',
  'cam_aux',
  'lang',
  'proprio',
  'enc_vis',
  'backbone',
  'aux_mod',
  'bridge',
  'head',
  'noise',
];

function makeDiagram(spec) {
  return spec;
}

/* All 18 verified architecture specs (4 paradigm overviews + 14 methods/variants) */
const DIAGRAM_SPECS = {
  /* ===================== 1. VISUOMOTOR (GLOBAL BASE) ===================== */
  'overview:visuomotor': makeDiagram({
    title: 'Visuomotor Control — Global Base Loop',
    kind: 'BASE PARADIGM',
    accent: PAL.slate,
    col: 'visuomotor',
    compactObs: false,
    outputMode: 'oneshot',
    outputTitle: 'Action Chunk',
    outputSub: 'H continuous steps',
    outputDetail:
      'Executes a short sequence of H continuous motor commands (or its first slice H_exec) before re-observing, keeping tiny single-step errors from snowballing.',
    clockTitle: 'Single-Task Loop',
    clockSub: 'No VLM · 50–80M',
    clockDetail:
      'Compact single-task policies (~50–80M parameters) with no VLM backbone. Fast to run locally and strong baselines on small demonstration sets.',
    exampleLine:
      'Universal 4-stage loop: pixels + joints → compact encoder → action chunk → robot. No language input.',
    diffSummary:
      'This is the shared foundation for every VLA. Paradigms 2–4 keep these same 4 stages and upgrade stage 2 (add a pretrained VLM) and stage 3 (how actions are decoded).',
    roleLabel: 'Base Paradigm · 4 Universal Stages',
    backboneLabel: 'Small CNN + Proprio (no VLM)',
    headLabel: 'Chunk Decoder (CVAE or Diffusion)',
    nodes: {
      cam_main: {
        title: 'RGB Camera',
        sub: 'Current scene frame',
        color: PAL.sky,
        badge: 'SHARED',
        scene: true,
        detail:
          'Raw RGB image(s) from the robot workspace. Without a VLM, visuomotor policies map pixels straight to actions with no pretrained language grounding.',
      },
      lang: {
        title: 'No Language',
        sub: 'Fixed to one task',
        color: PAL.slate,
        muted: true,
        badge: 'ABSENT',
        detail:
          'Trained on demonstrations of a single fixed task. There is no text encoder, so switching goals requires training a separate policy.',
      },
      proprio: {
        title: 'Robot State',
        sub: 'Joints or gripper pose',
        color: PAL.slate,
        badge: 'SHARED',
        detail:
          'Low-dimensional proprioception giving the current arm and gripper configuration, fused with visual features so the policy knows where it sits.',
        specs: ['q (joints / EEF)'],
      },
      enc_vis: {
        title: 'Vision Encoder',
        sub: 'Extracts visual features',
        color: PAL.sky,
        mech: 'Compact CNN',
        detail:
          'A compact convolutional backbone (typically ImageNet-pretrained ResNet-18) converting raw frames into spatial feature maps or 2D keypoints.',
        specs: ['ResNet-18'],
      },
      backbone: {
        title: 'State Fusion',
        sub: 'Combines vision & state',
        sub2: 'Trained from scratch',
        color: PAL.slate,
        detail:
          'Merges visual features with current robot proprioception into a task-specific conditioning representation, without web-scale pretraining.',
      },
      head: {
        title: 'Policy Head',
        sub: 'Outputs action chunk',
        sub2: 'Cuts compounding error',
        color: PAL.teal,
        detail:
          'Predicts the next H actions together rather than one step at a time, reducing covariate-shift drift and producing smoother motion.',
        specs: ['H-step chunk'],
      },
      noise: {
        title: 'Latent or Noise',
        sub: 'Handles multiple valid',
        sub2: 'human trajectories',
        color: PAL.slate,
        dashed: true,
        detail:
          'Stochastic input used by generative heads (a CVAE latent or Gaussian noise) so demonstrations going left or right around an obstacle are not blurred together.',
      },
    },
    wires: [
      { d: 'M 142 74 C 156 74, 156 68, 170 68', color: PAL.sky },
      { d: 'M 142 238 C 158 238, 158 164, 170 164', color: PAL.slate },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      { d: 'M 324 151 L 356 151', color: PAL.slate },
      { d: 'M 437 206 L 437 190', color: PAL.slate, dashed: true },
      { d: 'M 518 151 L 548 151', color: PAL.teal },
    ],
    sources: [
      { label: 'ACT (Zhao et al., 2023)', href: 'https://arxiv.org/abs/2304.13705' },
      { label: 'Diffusion Policy (Chi et al., 2023)', href: 'https://arxiv.org/abs/2303.04137' },
    ],
  }),

  act: makeDiagram({
    title: 'ACT · Action Chunking with Transformers',
    kind: 'METHOD',
    accent: PAL.slate,
    col: 'visuomotor',
    compactObs: false,
    outputMode: 'oneshot',
    outputTitle: 'One-Shot Chunk',
    outputSub: 'All H steps at once',
    outputDetail:
      'Predicts all H steps together (20 on our 4-DoF Sawyer benchmark). Optionally blends overlapping chunks with temporal ensembling (weights wᵢ = exp(−m·i)).',
    clockTitle: '1 Forward Pass',
    clockSub: '52M · z = 0 at test',
    clockDetail:
      '52M parameters (0.85 GB peak MPS on Apple Silicon). Single forward pass with no denoising loop; trained with L₁ reconstruction plus β·D_KL.',
    exampleLine:
      'Spatial features + z = 0 run once through the decoder to emit H steps; can blur 2 equal paths.',
    diffSummary:
      'Differs from Diffusion Policy in principle: deterministic single-pass CVAE Transformer. A bidirectional CVAE encoder absorbs demo variance into z during training only, then is dropped (z = 0) at test time.',
    roleLabel: 'Standard non-VLA baseline (52M)',
    backboneLabel: 'ResNet-18 + 2D sinusoidal pos. emb.',
    headLabel: '4L Enc + 7L Cross-Attn Dec (CVAE)',
    nodes: {
      cam_main: {
        title: 'RGB Camera',
        sub: 'Multi-view per step',
        color: PAL.sky,
        scene: true,
        detail:
          'One or more RGB frames captured at the current control step; each view is encoded independently by the same ResNet-18 backbone.',
      },
      lang: {
        title: 'No Language',
        sub: 'One policy per task',
        color: PAL.slate,
        muted: true,
        detail:
          'ACT has no language input and trains a dedicated specialist policy for each task (one per Meta-World task in our benchmark).',
      },
      proprio: {
        title: 'Robot State',
        sub: 'Projected state token',
        color: PAL.slate,
        detail:
          'Linearly projects the robot’s current joint angles and gripper state into a single token appended alongside the visual tokens.',
      },
      enc_vis: {
        title: 'Spatial Vision Enc.',
        sub: '2D grid + positions',
        color: PAL.sky,
        badge: 'DIFF',
        highlight: true,
        mech: 'ResNet-18 + 2D pos. emb.',
        detail:
          'Keeps the full 2D convolutional feature map (instead of collapsing to keypoints) and adds 2D sinusoidal positional embeddings before flattening into tokens.',
      },
      backbone: {
        title: 'Scene Encoder',
        sub: 'Fuses image tokens,',
        sub2: 'state & style latent',
        color: PAL.slate,
        mech: '4L Transformer Enc',
        detail:
          'A 4-layer bidirectional Transformer encoder mixes flattened visual tokens, the proprioception token, and the style latent into a shared scene memory.',
        specs: ['4 layers', 'd = 512', '8 heads'],
      },
      aux_mod: {
        title: 'Style Encoder',
        sub: 'Captures demo variance',
        sub2: 'Dropped at test time',
        color: PAL.amber,
        dashed: true,
        badge: 'TRAIN',
        mech: 'CVAE encoder',
        detail:
          'During training only, a 4-layer bidirectional CVAE encoder reads [CLS], robot state, and the ground-truth action chunk to infer latent style q_ϕ(z | a, q).',
        specs: ['32-D latent z', 'Train only'],
      },
      bridge: {
        title: 'Action Queries',
        sub: 'One slot per future step',
        color: PAL.slate,
        mech: 'DETR-style queries',
        detail:
          'A bank of H learned positional query embeddings—one per future timestep in the chunk—that probe the scene encoder via cross-attention.',
      },
      head: {
        title: 'Chunk Decoder',
        sub: 'Predicts all steps at once',
        sub2: 'in one forward pass',
        color: PAL.slate,
        badge: 'DIFF',
        highlight: true,
        mech: '7L Cross-Attn Dec',
        detail:
          'A 7-layer DETR-style Transformer decoder cross-attends from the H query slots into encoder memory, emitting the entire chunk without an iterative loop.',
        specs: ['7 layers', 'L₁ + β·D_KL'],
      },
      noise: {
        title: 'Style Latent',
        sub: 'Zeroed at test time',
        sub2: 'Fast, single mode',
        color: PAL.amber,
        badge: 'TEST=0',
        mech: 'CVAE latent z',
        detail:
          'Regularized toward 𝒩(0, I) during training. At inference the CVAE encoder is dropped and z = 0, giving fast deterministic decoding—though conflicting modes can still blur.',
        specs: ['Prior 𝒩(0, I)', 'z = 0 eval'],
      },
    },
    wires: [
      { d: 'M 142 74 C 156 74, 156 68, 170 68', color: PAL.sky },
      { d: 'M 142 238 C 156 238, 156 168, 170 168', color: PAL.slate },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      { d: 'M 247 206 L 247 190', color: PAL.amber, dashed: true },
      { d: 'M 324 151 L 356 151', color: PAL.slate },
      { d: 'M 437 94 L 437 112', color: PAL.slate },
      { d: 'M 356 236 C 340 236, 336 172, 324 172', color: PAL.amber, dashed: true },
      { d: 'M 518 151 L 548 151', color: PAL.slate },
    ],
    sources: [
      { label: 'Zhao et al. (RSS 2023 · arXiv:2304.13705)', href: 'https://arxiv.org/abs/2304.13705' },
      { label: 'LeRobot v0.7.1: policies/act/modeling_act.py', href: 'https://github.com/huggingface/lerobot/blob/main/src/lerobot/policies/act/modeling_act.py' },
    ],
  }),

  diffusion: makeDiagram({
    title: 'Diffusion Policy · Iterative Trajectory Denoising',
    kind: 'METHOD',
    accent: PAL.teal,
    col: 'visuomotor',
    compactObs: false,
    outputMode: 'diffusion',
    outputTitle: 'Sharp Mode Arc',
    outputSub: 'Left or right (no avg)',
    outputDetail:
      'Generates a 16-step trajectory horizon and executes 8 steps (receding-horizon control) before re-observing, staying committed to one crisp path.',
    clockTitle: 'Iterative Denoise',
    clockSub: 'Horizon 16 · exec 8',
    clockDetail:
      '263M parameters (LeRobot v0.7.1 ResNet-18 + 1D U-Net; ~4.0 GB peak MPS during training). DDPM/DDIM reverse sampling follows curved score trajectories, so it typically takes more steps than straight-line flow matching.',
    exampleLine:
      'Extracts 2D keypoints; a conditioned denoiser iteratively carves one sharp arc around the bowl.',
    diffSummary:
      'Differs from ACT in principle: replaces one-shot regression with iterative denoising (predicting ε_θ) inside a 1D U-Net conditioned via FiLM. Avoids averaging conflicting left/right paths around the bowl.',
    roleLabel: 'Standard generative baseline (263M)',
    backboneLabel: 'ResNet-18 + SpatialSoftmax keypoints',
    headLabel: '1D Conditional U-Net (DDPM/DDIM)',
    nodes: {
      cam_main: {
        title: 'RGB Camera',
        sub: 'Short frame history',
        color: PAL.sky,
        scene: true,
        detail:
          'Stacks a short window of recent RGB frames (n_obs_steps) so the policy can sense velocity and motion direction without recurrence.',
      },
      lang: {
        title: 'No Language',
        sub: 'One policy per task',
        color: PAL.slate,
        muted: true,
        detail:
          'No text encoder—each task gets its own specialist policy, isolating generative multimodal decoding from pretrained VLMs.',
      },
      proprio: {
        title: 'Robot State',
        sub: 'Stacked state history',
        color: PAL.slate,
        detail:
          'Concatenates recent robot joint or end-effector states across the same observation window alongside the extracted visual keypoints.',
      },
      enc_vis: {
        title: 'Keypoint Extractor',
        sub: 'Finds 2D visual points',
        color: PAL.teal,
        badge: 'DIFF',
        highlight: true,
        mech: 'ResNet-18 + SpatialSoftmax',
        detail:
          'Applies SpatialSoftmax across each ResNet-18 feature channel to extract its expected 2D (x, y) coordinate—a compact geometric bottleneck instead of a dense patch grid.',
      },
      backbone: {
        title: 'Context Vector',
        sub: 'Packs keypoints & state',
        sub2: 'Shared across layers',
        color: PAL.teal,
        mech: 'Flat global_cond',
        detail:
          'Flattens and concatenates the 2D keypoints and proprioception across n_obs_steps into one flat conditioning vector shared by every U-Net block.',
        specs: ['global_cond', 'n_obs_steps'],
      },
      bridge: {
        title: 'Layer Conditioning',
        sub: 'Steers every layer',
        color: PAL.teal,
        badge: 'DIFF',
        highlight: true,
        mech: 'FiLM (Feature-wise Linear Mod.)',
        detail:
          'Injects the observation vector and sinusoidal diffusion step s into every 1D U-Net residual block by predicting per-channel scale γ and shift β (h′ = γ·h + β).',
        specs: ['h′ = γ·h + β', 'Every ResBlock'],
      },
      head: {
        title: 'Trajectory Denoiser',
        sub: 'Refines trajectory over',
        sub2: '↻ S denoising steps',
        color: PAL.teal,
        badge: 'LOOP ↻',
        highlight: true,
        mech: '1D U-Net · DDPM / DDIM',
        detail:
          'Multi-scale 1D temporal convolutional U-Net with skip connections. At each step s, it predicts the injected Gaussian noise ε_θ(x_s, s | obs) to subtract out.',
        specs: ['Predicts ε_θ', '1D temp. conv'],
      },
      noise: {
        title: 'Noisy Trajectory',
        sub: 'Random start + step',
        sub2: 'Commits to one mode',
        color: PAL.orange,
        dashed: true,
        mech: 'Gaussian x_S + sin(s)',
        detail:
          'Starts from pure Gaussian noise of shape [16 × action_dim]. Stochastic reverse sampling commits to one valid arc (left or right) rather than averaging both.',
        specs: ['16 × action_dim', 'No mode avg.'],
      },
    },
    wires: [
      { d: 'M 142 74 C 156 74, 156 68, 170 68', color: PAL.sky },
      { d: 'M 142 238 C 156 238, 156 164, 170 164', color: PAL.slate },
      { d: 'M 247 96 L 247 112', color: PAL.teal },
      { d: 'M 324 140 C 340 140, 340 67, 356 67', color: PAL.teal },
      { d: 'M 437 94 L 437 112', color: PAL.teal },
      { d: 'M 437 206 L 437 190', color: PAL.orange, dashed: true },
      { d: 'M 518 151 L 548 151', color: PAL.teal },
    ],
    sources: [
      { label: 'Chi et al. (RSS 2023 · arXiv:2303.04137)', href: 'https://arxiv.org/abs/2303.04137' },
      { label: 'LeRobot v0.7.1: policies/diffusion/modeling_diffusion.py', href: 'https://github.com/huggingface/lerobot/blob/main/src/lerobot/policies/diffusion/modeling_diffusion.py' },
    ],
  }),

  /* ===================== 2. DISCRETE / PARALLEL VLAs ===================== */
  'overview:discrete': makeDiagram({
    title: 'Discrete / Parallel VLAs — Common Blueprint',
    kind: 'PARADIGM OVERVIEW',
    accent: PAL.amber,
    col: 'discrete',
    compactObs: false,
    outputMode: 'ar_step',
    outputTitle: 'Tokenized Actions',
    outputSub: 'Discrete IDs → floats',
    outputDetail:
      'Emits discrete integer token IDs (e.g., [142] [089] [201]) and detokenizes them back into continuous robot commands—or regresses floats directly in OpenVLA-OFT.',
    clockTitle: 'Single VLM Trunk',
    clockSub: 'No separate expert',
    clockDetail:
      'One unified transformer handles both scene understanding and motor decoding, so every autoregressive action token pays the full cost of the VLM backbone.',
    exampleLine:
      'Adds a pretrained VLM so “pick up red mug” maps directly to discrete action tokens inside the LLM.',
    diffSummary:
      'Upgrade over Visuomotor base: adds natural-language input and replaces the tiny CNN fusion with a web-pretrained VLM. Actions become tokens in the VLM itself — either emitted 1-by-1 (RT-2, OpenVLA, FAST) or in parallel (OFT).',
    roleLabel: 'Paradigm 2 · Unified VLM-as-Policy',
    backboneLabel: 'Pretrained Vision-Language Model',
    headLabel: 'LLM Output Vocab (or Parallel MLP)',
    nodes: {
      cam_main: {
        title: 'RGB Camera',
        sub: 'Visual patch tokens',
        color: PAL.sky,
        scene: true,
        detail:
          'Splits the camera image into patches fed to a pretrained vision encoder, putting pixels into the same token stream as language.',
      },
      lang: {
        title: '“pick up red mug”',
        sub: 'Natural-language goal',
        color: PAL.amber,
        badge: 'NEW',
        highlight: true,
        detail:
          'Core upgrade over visuomotor baselines: accepts free-form text instructions so one policy can generalize across many tasks and phrasings.',
      },
      proprio: {
        title: 'Robot State (opt.)',
        sub: 'Often omitted here',
        color: PAL.slate,
        muted: true,
        detail:
          'Early discrete VLAs (RT-2 and base OpenVLA) omit robot proprioception and act purely from pixels; OpenVLA-OFT and π₀-FAST add it back.',
      },
      enc_vis: {
        title: 'Vision Encoder',
        sub: 'Maps pixels to tokens',
        color: PAL.sky,
        mech: 'Pretrained ViT + projector',
        detail:
          'A web-pretrained Vision Transformer paired with a projection adapter translating image patches into embeddings the language model can read.',
      },
      backbone: {
        title: 'Vision-Lang. Trunk',
        sub: 'Brings web semantics',
        sub2: 'Reads image & text',
        color: PAL.amber,
        badge: 'NEW',
        highlight: true,
        mech: 'Pretrained VLM (3B–55B)',
        detail:
          'Replaces the small from-scratch fusion module with a 3B–55B Vision-Language Model, transferring object semantics and instruction following from web pretraining.',
      },
      bridge: {
        title: 'Sequential Mask',
        sub: 'Next-token prediction',
        color: PAL.amber,
        mech: 'Causal attention mask',
        detail:
          'Standard autoregressive LLM masking: each action token attends to the prompt, image patches, and earlier action tokens (OpenVLA-OFT flips this to bidirectional).',
      },
      head: {
        title: 'Next-Token Decoder',
        sub: 'Emits 1 token per pass',
        sub2: '↻ Slow (~1–5 Hz)',
        color: PAL.orange,
        badge: 'LOOP ↻',
        mech: 'Autoregressive LLM head',
        detail:
          'Reuses the LLM output head to emit one action token per full forward pass. Running a multi-billion-parameter transformer 7–8 times per step caps control around 1–5 Hz.',
      },
      noise: {
        title: 'Action Tokenizer',
        sub: 'Maps floats to token IDs',
        sub2: 'Reuses text vocab',
        color: PAL.amber,
        mech: 'Uniform / quantile bins or FAST',
        detail:
          'Converts continuous motor commands into integer bins (or DCT+BPE codes in FAST) mapped onto the LLM vocabulary so plain cross-entropy training applies.',
      },
    },
    wires: [
      { d: 'M 142 74 C 156 74, 156 68, 170 68', color: PAL.sky },
      { d: 'M 142 168 L 170 168', color: PAL.amber },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      { d: 'M 324 151 L 356 151', color: PAL.amber },
      { d: 'M 437 94 L 437 112', color: PAL.amber },
      { d: 'M 437 206 L 437 190', color: PAL.amber, dashed: true },
      { d: 'M 518 151 L 548 151', color: PAL.orange },
    ],
    sources: [
      { label: 'RT-2 (arXiv:2307.15818)', href: 'https://arxiv.org/abs/2307.15818' },
      { label: 'OpenVLA (arXiv:2406.09246)', href: 'https://arxiv.org/abs/2406.09246' },
      { label: 'OpenVLA-OFT (arXiv:2502.19645)', href: 'https://arxiv.org/abs/2502.19645' },
      { label: 'FAST (arXiv:2501.09747)', href: 'https://arxiv.org/abs/2501.09747' },
    ],
  }),

  rt2: makeDiagram({
    title: 'RT-2 · Actions as Text Tokens (55B)',
    kind: 'METHOD',
    accent: PAL.amber,
    col: 'discrete',
    compactObs: false,
    outputMode: 'ar_step',
    outputTitle: 'Single-Step Action',
    outputSub: '1 tiny step (8 tokens)',
    outputDetail:
      'Outputs just one delta step (termination + 6-DoF pose delta + gripper) per cycle, with no multi-step action chunking.',
    clockTitle: '↻ 1–3 Hz (55B)',
    clockSub: 'No chunking · 8 passes',
    clockDetail:
      'Running a 55B transformer sequentially for 8 tokens limits closed-loop control to ~1–3 Hz, motivating later chunking and smaller action heads.',
    exampleLine:
      'Co-fine-tuned PaLI-X outputs “1 128 91 241…” one text token per pass — 1 tiny step toward the mug.',
    diffSummary:
      'Defines the original AR VLA recipe: single ViT encoder + PaLI-X/PaLM-E co-fine-tuned jointly on web VQA and robot data. Emits 8 uniform-binned integers per step as plain text strings (no proprioception, no chunking).',
    roleLabel: 'Pioneering VLA · Co-fine-tuned (55B)',
    backboneLabel: 'PaLI-X (55B) or PaLM-E (12B)',
    headLabel: '256 uniform bins → text string tokens',
    nodes: {
      cam_main: {
        title: 'RGB Camera',
        sub: 'Single third-person view',
        color: PAL.sky,
        scene: true,
        detail: 'Consumes a single third-person RGB camera frame per timestep, with no wrist camera.',
      },
      lang: {
        title: '“pick up red mug”',
        sub: 'Task + web Q&A',
        color: PAL.amber,
        mech: 'Text + web VQA prompts',
        detail:
          'Formats robot instructions and web vision-language questions identically as plain sequence-to-sequence text prompts.',
      },
      proprio: {
        title: 'No Robot State',
        sub: 'Vision-only input',
        color: PAL.slate,
        muted: true,
        detail:
          'RT-2 omits joint-angle and end-effector proprioception; the VLM infers gripper pose purely from the RGB image.',
      },
      enc_vis: {
        title: 'Vision Encoder',
        sub: 'Encodes single frame',
        color: PAL.sky,
        mech: 'PaLI-X / PaLM-E ViT',
        detail: 'Uses the single Vision Transformer built into the underlying PaLI-X or PaLM-E backbone.',
      },
      backbone: {
        title: 'Vision-Lang. Trunk',
        sub: 'Shared 12B–55B trunk',
        sub2: 'Web & robot weights',
        color: PAL.amber,
        mech: 'PaLI-X / PaLM-E (12B–55B)',
        detail:
          'Up to 55B parameters (PaLI-X) or 12B (PaLM-E). One shared set of weights serves both web vision-language queries and robot control.',
        specs: ['Up to 55B', 'Shared weights'],
      },
      aux_mod: {
        title: 'Web Co-Fine-Tune',
        sub: 'Mixes Q&A & captions',
        sub2: 'Preserves semantics',
        color: PAL.amber,
        dashed: true,
        badge: 'TRAIN',
        highlight: true,
        mech: 'Web VQA + captioning',
        detail:
          'Trains jointly on web VQA/captioning and robot trajectories instead of robot data alone, preventing forgetting and unlocking emergent generalization to unseen concepts.',
        specs: ['Train only'],
      },
      bridge: {
        title: 'Sequential Mask',
        sub: 'Restricted to bin tokens',
        color: PAL.amber,
        mech: 'Causal AR mask',
        detail:
          'Generates tokens autoregressively with output logits constrained to valid action-bin tokens so every step decodes cleanly.',
      },
      head: {
        title: 'Next-Token Decoder',
        sub: 'Predicts 8 bin tokens',
        sub2: '↻ 8 passes per step',
        color: PAL.orange,
        badge: 'LOOP ↻',
        mech: 'Autoregressive text head',
        detail:
          'Emits one action as text integers (e.g., “1 128 91 241…”): 1 termination token, 6-DoF end-effector delta, and 1 gripper token—one full pass each.',
        specs: ['8 tokens / step', 'No chunking'],
      },
      noise: {
        title: 'Uniform Tokenizer',
        sub: 'Equal-width per axis',
        sub2: 'Stored as text tokens',
        color: PAL.amber,
        mech: 'Uniform 256 bins / DoF',
        detail:
          'Splits each continuous degree of freedom into 256 equal-width bins mapped onto integers 0…255 (PaLI-X) or the least-used vocabulary tokens (PaLM-E).',
        specs: ['256 bins / DoF', 'Uniform width'],
      },
    },
    wires: [
      { d: 'M 142 74 C 156 74, 156 68, 170 68', color: PAL.sky },
      { d: 'M 142 168 L 170 168', color: PAL.amber },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      { d: 'M 247 206 L 247 190', color: PAL.amber, dashed: true },
      { d: 'M 324 151 L 356 151', color: PAL.amber },
      { d: 'M 437 94 L 437 112', color: PAL.amber },
      { d: 'M 437 206 L 437 190', color: PAL.amber, dashed: true },
      { d: 'M 518 151 L 548 151', color: PAL.orange },
    ],
    sources: [
      { label: 'Brohan et al. (CoRL 2023 · arXiv:2307.15818)', href: 'https://arxiv.org/abs/2307.15818' },
    ],
  }),

  openvla: makeDiagram({
    title: 'OpenVLA · Dual Vision + Quantile Bins (7B)',
    kind: 'METHOD',
    accent: PAL.amber,
    col: 'discrete',
    compactObs: false,
    outputMode: 'ar_step',
    outputTitle: 'Single-Step Action',
    outputSub: '7-DoF (no chunking)',
    outputDetail:
      'Detokenizes 7 discrete bins into one 7-DoF end-effector delta (3D position, 3D rotation, gripper) per control cycle.',
    clockTitle: '↻ ~3–5 Hz (7B)',
    clockSub: 'Same AR loop as RT-2',
    clockDetail:
      'Roughly 8× smaller than PaLI-X 55B, yet sequential 7-token decoding through a 7B transformer still caps control around 3–5 Hz.',
    exampleLine:
      'Same 1-by-1 AR loop as RT-2, but fuses SigLIP (semantics) + DINOv2 (geometry) with quantile bins.',
    diffSummary:
      'Same AR decoding principle as RT-2 (no structural change to the loop), with 2 architectural upgrades: (1) fused dual vision encoders (SigLIP + DINOv2) via MLP projector into Llama-2 7B; (2) 1st–99th percentile quantile bins overwriting the 256 least-used Llama-2 tokens.',
    roleLabel: 'Open-weight 7B baseline (970k demos)',
    backboneLabel: 'Prismatic (SigLIP + DINOv2 + Llama-2)',
    headLabel: '256 quantile bins (1st–99th pct, AR)',
    nodes: {
      cam_main: {
        title: 'RGB Camera',
        sub: 'Single 224×224 view',
        color: PAL.sky,
        scene: true,
        detail: 'Single third-person RGB frame resized to 224×224; no wrist view in the base OpenVLA-7B release.',
      },
      lang: {
        title: '“pick up red mug”',
        sub: 'Text instruction prompt',
        color: PAL.amber,
        mech: 'Llama-2 BPE',
        detail: 'Tokenized with Llama-2’s BPE tokenizer and combined with the projected visual patch tokens.',
      },
      proprio: {
        title: 'No Robot State',
        sub: 'Omitted in base 7B',
        color: PAL.slate,
        muted: true,
        detail: 'Like RT-2, base OpenVLA omits proprioceptive joint state and predicts deltas from pixels and text alone.',
      },
      enc_vis: {
        title: 'Dual Vision Enc.',
        sub: 'Semantics + geometry',
        color: PAL.sky,
        badge: 'DIFF',
        highlight: true,
        mech: 'SigLIP + DINOv2',
        detail:
          'Fuses SigLIP (semantic alignment with language) and DINOv2 (fine-grained spatial geometry) by channel-concatenating their patch features and projecting through an MLP into Llama-2.',
        specs: ['SigLIP + DINOv2', 'Channel-concat'],
      },
      backbone: {
        title: 'Vision-Lang. Trunk',
        sub: 'Open-weight backbone',
        sub2: 'Trained on 970k demos',
        color: PAL.amber,
        mech: 'Llama-2 (7B) · Prismatic VLM',
        detail:
          'Built on the open-weight Prismatic-7B VLM and trained on ~970k real-world manipulation episodes from Open X-Embodiment.',
        specs: ['7B params', '970k Open-X'],
      },
      bridge: {
        title: 'Sequential Mask',
        sub: 'Same loop as RT-2',
        color: PAL.slate,
        badge: 'SAME',
        mech: 'Causal AR mask',
        detail:
          'Keeps the exact same autoregressive next-token masking as RT-2—gains come from dual vision encoders, quantile binning, and open-weight scale.',
      },
      head: {
        title: 'Next-Token Decoder',
        sub: '7 tokens per step',
        sub2: '↻ Caps rate at ~3–5 Hz',
        color: PAL.orange,
        badge: 'LOOP ↻',
        mech: 'Autoregressive token head',
        detail:
          'Generates 7 discrete action-bin tokens sequentially (one full 7B pass per token) with no action chunking.',
        specs: ['7 tokens / step', 'No chunking'],
      },
      noise: {
        title: 'Quantile Tokenizer',
        sub: 'Clips outliers, keeps',
        sub2: 'detail near the center',
        color: PAL.amber,
        badge: 'DIFF',
        highlight: true,
        mech: '256 quantile bins (1st–99th pct)',
        detail:
          'Spans the 1st–99th percentile of each action axis instead of min/max, preventing rare outlier demos from wasting resolution. Overwrites the 256 least-used Llama-2 vocab IDs.',
        specs: ['1st–99th pct', '256 vocab IDs'],
      },
    },
    wires: [
      { d: 'M 142 74 C 156 74, 156 68, 170 68', color: PAL.sky },
      { d: 'M 142 168 L 170 168', color: PAL.amber },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      { d: 'M 324 151 L 356 151', color: PAL.amber },
      { d: 'M 437 94 L 437 112', color: PAL.amber },
      { d: 'M 437 206 L 437 190', color: PAL.amber, dashed: true },
      { d: 'M 518 151 L 548 151', color: PAL.orange },
    ],
    sources: [
      { label: 'Kim et al. (CoRL 2024 · arXiv:2406.09246)', href: 'https://arxiv.org/abs/2406.09246' },
    ],
  }),

  openvla_oft: makeDiagram({
    title: 'OpenVLA-OFT · Parallel Continuous Decoding',
    kind: 'METHOD',
    accent: PAL.orange,
    col: 'discrete',
    compactObs: true,
    outputMode: 'parallel_l1',
    outputTitle: 'Continuous Chunk',
    outputSub: 'All H steps in 1 pass',
    outputDetail:
      'Outputs all H × D continuous floats simultaneously with no binning or autoregressive decoding loop.',
    clockTitle: '1 Pass (~26× faster)',
    clockSub: 'No bins · 1-pass',
    clockDetail:
      'Combining parallel decoding, action chunking, and a continuous L₁ MLP head delivers roughly a 26× speedup over autoregressive OpenVLA on the paper’s fine-tuned setup.',
    exampleLine:
      'Drops AR loop & binning: empty slots pass once with bidirectional attn → MLP outputs H steps.',
    diffSummary:
      'Major structural shift from OpenVLA: swaps causal AR decoding for parallel decoding of empty [□] action placeholders under bidirectional attention, replaces 256-bin tokens with a continuous L₁ MLP head, adds wrist cam + proprio MLP, and optionally uses FiLM (language → vision).',
    roleLabel: 'Active fine-tuning recipe (~26× speedup)',
    backboneLabel: 'OpenVLA-7B + Proprio MLP + FiLM',
    headLabel: 'Parallel BiDi MLP (continuous L₁)',
    nodes: {
      cam_main: {
        title: 'Main Camera',
        sub: 'Third-person view',
        color: PAL.sky,
        scene: true,
        detail: 'Primary third-person RGB view encoded with the same fused SigLIP + DINOv2 vision tower as OpenVLA.',
      },
      cam_aux: {
        title: 'Wrist Camera',
        sub: 'Adds close-up view',
        color: PAL.sky,
        badge: 'NEW',
        highlight: true,
        detail: 'Extends OpenVLA to multi-view input by adding wrist-mounted camera frames for close-up grasping feedback.',
      },
      lang: {
        title: '“pick up red mug”',
        sub: 'Prompt + steers vision',
        color: PAL.amber,
        detail:
          'Enters Llama-2 as text tokens and can also modulate visual features directly through optional FiLM conditioning (OFT+).',
      },
      proprio: {
        title: 'Robot State',
        sub: 'Projected to tokens',
        color: PAL.teal,
        badge: 'NEW',
        highlight: true,
        mech: 'Lightweight MLP',
        detail:
          'Re-introduces continuous robot proprioception by projecting the state vector through a lightweight MLP into the VLM input sequence.',
      },
      enc_vis: {
        title: 'Dual Vision Enc.',
        sub: 'Semantics + geometry',
        color: PAL.sky,
        mech: 'SigLIP + DINOv2',
        detail:
          'Same fused semantic (SigLIP) and geometric (DINOv2) encoder as OpenVLA, optionally modulated channel-wise by language embeddings via FiLM.',
      },
      backbone: {
        title: 'Vision-Lang. Trunk',
        sub: 'Single forward pass',
        sub2: 'Lightweight adaptation',
        color: PAL.orange,
        mech: 'Llama-2 (7B) + LoRA',
        detail:
          'Keeps the pretrained OpenVLA-7B weights (adapted via LoRA) and runs just once per chunk instead of once per action token.',
        specs: ['LoRA adapted', '1 pass / chunk'],
      },
      aux_mod: {
        title: 'Lang. Modulation',
        sub: 'Steers vision features',
        sub2: 'Optional layer gating',
        color: PAL.amber,
        dashed: true,
        badge: 'NEW',
        highlight: true,
        mech: 'Optional FiLM',
        detail:
          'Uses Feature-wise Linear Modulation (FiLM) driven by the language embedding to scale and shift visual patch features before the LLM—sharpening focus on the target object.',
        specs: ['Optional', 'Lang → Vision'],
      },
      bridge: {
        title: 'All-to-All Mask',
        sub: 'Replaces sequential loop',
        color: PAL.orange,
        badge: 'DIFF',
        highlight: true,
        mech: 'Bidirectional attention',
        detail:
          'Swaps causal autoregressive masking for bidirectional attention across the action slots so every future step in the chunk can coordinate simultaneously.',
      },
      head: {
        title: 'Continuous Head',
        sub: 'Maps hidden states to',
        sub2: 'floats directly',
        color: PAL.orange,
        badge: '1 PASS',
        highlight: true,
        mech: 'Parallel MLP · L₁ loss',
        detail:
          'Replaces the 256-bin discrete vocabulary head with a continuous MLP trained via L₁ regression, removing quantization error.',
        specs: ['Continuous L₁', 'No binning'],
      },
      noise: {
        title: 'Action Slots',
        sub: 'Empty placeholders filled',
        sub2: 'all in parallel',
        color: PAL.teal,
        badge: 'DIFF',
        highlight: true,
        mech: 'Zero [□] × H slots',
        detail:
          'Appends H empty (zero-initialized) placeholder embeddings to the sequence; Llama-2 fills all H action representations in one parallel pass.',
        specs: ['Parallel H slots'],
      },
    },
    wires: [
      { d: 'M 142 66 L 170 66', color: PAL.sky },
      { d: 'M 142 128 C 156 128, 156 80, 170 80', color: PAL.sky },
      { d: 'M 142 185 C 156 185, 156 164, 170 164', color: PAL.amber },
      { d: 'M 142 243 C 156 243, 156 178, 170 178', color: PAL.teal },
      { d: 'M 142 185 C 158 185, 154 236, 170 236', color: PAL.amber, dashed: true },
      { d: 'M 170 222 C 158 185, 158 118, 170 86', color: PAL.amber, dashed: true },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      { d: 'M 324 151 L 356 151', color: PAL.orange },
      { d: 'M 437 94 L 437 112', color: PAL.orange },
      { d: 'M 356 236 C 340 236, 338 170, 324 170', color: PAL.teal },
      { d: 'M 518 151 L 548 151', color: PAL.orange },
    ],
    sources: [
      { label: 'Kim et al. (RSS 2025 · arXiv:2502.19645)', href: 'https://arxiv.org/abs/2502.19645' },
    ],
  }),

  pi0_fast: makeDiagram({
    title: 'π₀-FAST · Frequency-Domain Action Tokens',
    kind: 'METHOD',
    accent: PAL.orange,
    col: 'discrete',
    compactObs: false,
    outputMode: 'dct_chunk',
    outputTitle: 'Decoded Chunk',
    outputSub: 'Reconstructed motion',
    outputDetail:
      'Reconstructs a smooth multi-step continuous action chunk from a handful of frequency coefficients via inverse DCT (IDCT)—now widely reused as a training-time VLM target (e.g., inside π₀.₅).',
    clockTitle: 'AR (Compressed)',
    clockSub: '5× faster to train',
    clockDetail:
      'Trains ~5× faster than continuous flow matching in the FAST paper, though autoregressive token decoding remains slower at inference than a dedicated 10-step flow expert.',
    exampleLine:
      'Compresses an entire smooth mug-reach curve into DCT cosine frequencies + BPE tokens, then IDCT.',
    diffSummary:
      'Differs from RT-2/OpenVLA in the action representation: keeps causal AR decoding inside PaliGemma-3B, but applies Discrete Cosine Transform (DCT) + BPE across a full multi-step chunk — removing high-frequency redundancy and recovering smooth trajectories via inverse DCT.',
    roleLabel: 'Now trains VLM trunks (e.g. inside π₀.₅)',
    backboneLabel: 'PaliGemma-3B (SigLIP + Gemma-2B)',
    headLabel: 'AR over DCT+BPE → Inv-BPE + IDCT',
    nodes: {
      cam_main: {
        title: 'RGB Camera',
        sub: '224×224 view(s)',
        color: PAL.sky,
        scene: true,
        detail: 'Camera observations resized to 224×224 and fed into PaliGemma’s SigLIP vision encoder.',
      },
      lang: {
        title: '“pick up red mug”',
        sub: 'Prompt + state text',
        color: PAL.amber,
        detail: 'Natural-language command paired with discretized proprioception inside the same PaliGemma text prompt.',
      },
      proprio: {
        title: 'Robot State',
        sub: 'Written inside prompt',
        color: PAL.teal,
        badge: 'TEXT',
        detail: 'Discretizes continuous robot state into integer bins formatted directly as text tokens inside the prompt.',
      },
      enc_vis: {
        title: 'Vision Encoder',
        sub: 'Image to patch tokens',
        color: PAL.sky,
        mech: 'SigLIP (PaliGemma)',
        detail: 'Encodes each 224×224 camera frame into visual patch tokens aligned to Gemma-2B’s embedding space.',
      },
      backbone: {
        title: 'Vision-Lang. Trunk',
        sub: 'Reads scene & prompt',
        sub2: 'Next-token training',
        color: PAL.orange,
        mech: 'PaliGemma-3B (Gemma-2B)',
        detail:
          'Standard 3B vision-language model trained with plain next-token cross-entropy loss—no separate diffusion or flow expert.',
        specs: ['3.0B params', 'Cross-entropy'],
      },
      bridge: {
        title: 'Sequential Mask',
        sub: 'Variable-length sequence',
        color: PAL.amber,
        mech: 'Causal AR mask',
        detail:
          'Keeps standard causal autoregressive masking; because smooth chunks compress tightly, each chunk takes far fewer tokens than naive per-step binning.',
      },
      head: {
        title: 'Freq. Token Decoder',
        sub: 'Predicts freq. tokens',
        sub2: 'Inverts back to motion',
        color: PAL.orange,
        badge: 'DIFF',
        highlight: true,
        mech: 'AR → Inv-BPE → Inverse DCT',
        detail:
          'Autoregressively predicts a compact sequence of frequency tokens [c₁, c₄, …], applies inverse BPE, and runs an Inverse Discrete Cosine Transform (IDCT) to recover a smooth chunk.',
      },
      noise: {
        title: 'Freq. Tokenizer',
        sub: 'Compresses smooth',
        sub2: 'chunks into tokens',
        color: PAL.amber,
        badge: 'NEW',
        highlight: true,
        mech: 'FAST: DCT + BPE',
        detail:
          'At high control rates, adjacent actions are strongly correlated. FAST converts each chunk into cosine frequency coefficients via DCT and merges common patterns with BPE.',
        specs: ['DCT + BPE', 'Chunk-level'],
      },
    },
    wires: [
      { d: 'M 142 74 C 156 74, 156 68, 170 68', color: PAL.sky },
      { d: 'M 142 168 L 170 168', color: PAL.amber },
      { d: 'M 142 238 C 156 238, 156 176, 170 176', color: PAL.teal },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      { d: 'M 324 151 L 356 151', color: PAL.orange },
      { d: 'M 437 94 L 437 112', color: PAL.amber },
      { d: 'M 437 206 L 437 190', color: PAL.amber, dashed: true },
      { d: 'M 518 151 L 548 151', color: PAL.orange },
    ],
    sources: [
      { label: 'Pertsch et al. (RSS 2025 · arXiv:2501.09747)', href: 'https://arxiv.org/abs/2501.09747' },
      { label: 'LeRobot v0.7.1: policies/pi0_fast/modeling_pi0_fast.py', href: 'https://github.com/huggingface/lerobot/blob/main/src/lerobot/policies/pi0_fast/modeling_pi0_fast.py' },
    ],
  }),

  /* ===================== 3. FLOW-MATCHING VLAs ★ ===================== */
  'overview:flow': makeDiagram({
    title: 'Flow-Matching VLAs — Common Blueprint',
    kind: 'PARADIGM OVERVIEW',
    accent: PAL.cobalt,
    col: 'flow',
    compactObs: false,
    outputMode: 'flow_v',
    outputTitle: 'Continuous Chunk',
    outputSub: '30–50 smooth steps',
    outputDetail:
      'Outputs a 30- to 50-step continuous action chunk with neither quantization error nor mode-averaging.',
    clockTitle: '10 Straight Steps',
    clockSub: 't = 1 (noise) → 0',
    clockDetail:
      'Prefilling the VLM once and running a compact flow expert for 10 steps amortizes latency across the executed chunk (typically 10–30 steps at ~50+ effective Hz).',
    exampleLine:
      'VLM runs ONCE per chunk to cache KV; a smaller flow expert pushes noise along straight paths to the mug.',
    diffSummary:
      'Upgrade over Discrete VLAs: decouples semantic reading (VLM cached once) from continuous control (Flow Expert). Straight-line transport x_t = t·ε + (1−t)·a needs only ~10 fast ODE steps — no quantization, no mode-averaging.',
    roleLabel: 'Paradigm 3 · Current Benchmark Standard ★',
    backboneLabel: 'Pretrained VLM (cached once / chunk)',
    headLabel: 'Continuous Flow-Matching Expert',
    nodes: {
      cam_main: {
        title: 'RGB Camera(s)',
        sub: 'Multi-view frames',
        color: PAL.sky,
        scene: true,
        detail: 'One or more RGB camera feeds (typically third-person plus wrist view) captured once per action chunk.',
      },
      lang: {
        title: '“pick up red mug”',
        sub: 'Language instruction',
        color: PAL.amber,
        detail: 'Natural-language goal encoded once per chunk alongside the camera images.',
      },
      proprio: {
        title: 'Robot State',
        sub: 'Continuous or as text',
        color: PAL.teal,
        detail: 'Passed either as a continuous projected vector (SmolVLA, X-VLA) or discretized inside the text prompt (π₀.₅).',
      },
      enc_vis: {
        title: 'Vision Encoder',
        sub: 'Extracts patch tokens',
        color: PAL.sky,
        mech: 'SigLIP / DaViT',
        detail: 'Pretrained vision backbone (SigLIP in SmolVLA and π₀.₅; hierarchical DaViT in X-VLA) turning images into visual tokens.',
      },
      backbone: {
        title: 'Vision-Lang. Trunk',
        sub: 'Runs once per chunk',
        sub2: 'Caches scene context',
        color: PAL.cobalt,
        mech: 'Pretrained VLM (KV cache)',
        detail:
          'Reads images and language once per chunk (prefill) and caches its key/value features, so the denoising loop never reruns the heavy VLM.',
      },
      bridge: {
        title: 'Trunk-to-Head Link',
        sub: 'Passes cached context',
        color: PAL.cobalt,
        badge: 'KEY VAR',
        detail:
          'The main wiring difference across flow VLAs: alternating cross-attention (SmolVLA), unmasked full self-attention (X-VLA), or joint block-causal MoE attention with stop-grad (π₀.₅).',
      },
      head: {
        title: 'Trajectory Refiner',
        sub: 'Denoises full chunk',
        sub2: '↻ 10 straight steps',
        color: PAL.cobalt,
        badge: 'NEW',
        highlight: true,
        mech: 'Flow-matching action expert',
        detail:
          'A smaller transformer dedicated to continuous motor control. Repeatedly pushes a noisy action chunk along near-straight paths conditioned on the cached VLM context.',
        specs: ['10 ODE steps', 'Continuous'],
      },
      noise: {
        title: 'Noisy Action Chunk',
        sub: 'Linear path from noise',
        sub2: 'to clean trajectory',
        color: PAL.teal,
        dashed: true,
        mech: 'x_t = t·ε + (1−t)·a',
        detail:
          'Under LeRobot’s FlowConvention.NOISE_AT_ONE, t = 1 is Gaussian noise ε ~ 𝒩(0, I) and t = 0 is the clean chunk a. Low curvature lets ~10 Euler steps suffice.',
        specs: ['t = 1 → 0', 'No quantization'],
      },
    },
    wires: [
      { d: 'M 142 74 C 156 74, 156 68, 170 68', color: PAL.sky },
      { d: 'M 142 168 L 170 168', color: PAL.amber },
      { d: 'M 142 238 C 156 238, 156 176, 170 176', color: PAL.teal },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      { d: 'M 324 140 C 340 140, 340 67, 356 67', color: PAL.cobalt },
      { d: 'M 437 94 L 437 112', color: PAL.cobalt },
      { d: 'M 437 206 L 437 190', color: PAL.teal, dashed: true },
      { d: 'M 518 151 L 548 151', color: PAL.cobalt },
    ],
    sources: [
      { label: 'π₀.₅ (arXiv:2504.16054)', href: 'https://arxiv.org/abs/2504.16054' },
      { label: 'SmolVLA (arXiv:2506.01844)', href: 'https://arxiv.org/abs/2506.01844' },
      { label: 'X-VLA (arXiv:2510.10274)', href: 'https://arxiv.org/abs/2510.10274' },
    ],
  }),

  smolvla: makeDiagram({
    title: 'SmolVLA · Truncated VLM + Interleaved Expert',
    kind: 'METHOD',
    accent: PAL.cobalt,
    col: 'flow',
    compactObs: false,
    outputMode: 'flow_v',
    outputTitle: 'Relative Chunk',
    outputSub: '50 steps · exec 10',
    outputDetail:
      'Outputs 50 relative end-effector deltas (ΔEEF: Δx, Δy, Δz, Δrot, gripper) and executes the first 10 (n_action_steps = 10) before re-observing, keeping the blind window short.',
    clockTitle: '10 Steps · ~56 Hz',
    clockSub: '0.86 GB MPS · ~450M',
    clockDetail:
      'Measured on Apple M4 Pro with 10 Euler flow steps: ~184 ms per chunk (5.4 Hz replanning, 54.5 effective Hz executing 10 steps) in 0.86 GB MPS memory.',
    exampleLine:
      'PixelShuffle shrinks each view to 64 tokens; 16L SmolLM2 feeds an alternating-attn flow expert.',
    diffSummary:
      'Differs from Flow VLA base & π₀.₅: (1) PixelShuffle compresses 512² frames to 64 tok/cam; (2) cuts top layers of SmolVLM2 (keeps 16L); (3) separate 0.75× expert alternates even causal self-attn & odd cross-attn into cached KV (strictly causal across action steps).',
    roleLabel: 'Edge-first compact VLA (~450M · Eval)',
    backboneLabel: 'SmolVLM2-500M (16L truncated)',
    headLabel: '16L 0.75× Interleaved Flow Expert (v_θ)',
    nodes: {
      cam_main: {
        title: 'RGB Cameras',
        sub: 'Padded 512×512 views',
        color: PAL.sky,
        scene: true,
        detail: 'Resizes dual 256×256 camera streams with padding to 512×512 before visual encoding.',
      },
      lang: {
        title: '“pick up red mug”',
        sub: 'Shared image-text prefix',
        color: PAL.amber,
        mech: 'SmolLM2 BPE',
        detail:
          'Tokenizes the instruction into up to 48 tokens. Image and text attend bidirectionally inside the prefix (att_mask = 0), but neither sees robot state or actions.',
        specs: ['max 48 tokens', 'BiDi prefix'],
      },
      proprio: {
        title: 'Robot State',
        sub: '1 continuous token',
        color: PAL.teal,
        detail:
          'Pads proprioception (8-D → 32-D) and projects it to 1 continuous token appended after the prefix with att_mask = 1 so vision and text cannot attend forward to state.',
        specs: ['1 state token', 'att_mask = 1'],
      },
      enc_vis: {
        title: 'Compact Vision Enc.',
        sub: 'Shrinks to 64 tok / cam',
        color: PAL.sky,
        badge: 'DIFF',
        highlight: true,
        mech: 'SigLIP + PixelShuffle',
        detail:
          'Encodes 512×512 frames with SigLIP, then folds neighboring spatial tokens into channels via PixelShuffle—cutting each view down to ~64 tokens (4× fewer than π₀.₅).',
        specs: ['64 tok / cam', 'Frozen vision'],
      },
      backbone: {
        title: 'Trimmed VLM Trunk',
        sub: 'Drops upper layers',
        sub2: 'Cached once per chunk',
        color: PAL.cobalt,
        badge: 'SKIP',
        highlight: true,
        mech: 'SmolLM2 (16-layer cut)',
        detail:
          'Drops the upper layers of SmolVLM2-500M and keeps only the first 16 (num_vlm_layers = 16), roughly halving prefill latency while keeping grounded mid-level features.',
        specs: ['16L kept', '~57% params'],
      },
      bridge: {
        title: 'Alternating Link',
        sub: 'Reads cached context',
        color: PAL.cobalt,
        badge: 'DIFF',
        highlight: true,
        mech: 'Even self · Odd cross-attn',
        detail:
          'Alternates attention roles across expert layers: even layers (0, 2, …, 14) run causal self-attention over noisy actions; odd layers (1, 3, …, 15) cross-attend into the cached VLM K/V.',
        specs: ['Even: causal self', 'Odd: cross-attn'],
      },
      head: {
        title: 'Trajectory Refiner',
        sub: 'Narrower 0.75× head',
        sub2: 'Causal across steps',
        color: PAL.cobalt,
        mech: '16L flow expert (velocity v_θ)',
        detail:
          '16-layer expert at 0.75× VLM width (~22% of params). Sets att_masks += [1]*50 so action step a_i attends only to earlier steps a₁…a_i, never future ones. Predicts velocity v_θ.',
        specs: ['16L · 0.75× width', 'Predicts v_θ'],
      },
      noise: {
        title: 'Noisy Action Chunk',
        sub: 'Fuses noise & flow time',
        sub2: '10 straight steps',
        color: PAL.teal,
        dashed: true,
        mech: 'action_time_mlp · 10 Euler steps',
        detail:
          'Starts from x₁ ~ 𝒩(0, I) across 50 slots. Concatenates noisy action embeddings with timestep t and fuses them through a 2-layer SiLU MLP, then steps t = 1 → 0 (Δt = −0.1).',
        specs: ['2L SiLU MLP', '10 Euler steps'],
      },
    },
    wires: [
      { d: 'M 142 74 C 156 74, 156 68, 170 68', color: PAL.sky },
      { d: 'M 142 168 L 170 168', color: PAL.amber },
      { d: 'M 142 238 C 156 238, 156 176, 170 176', color: PAL.teal },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      { d: 'M 324 140 C 340 140, 340 67, 356 67', color: PAL.cobalt, label: 'cache', lx: 340, ly: 103 },
      { d: 'M 437 94 L 437 112', color: PAL.cobalt },
      { d: 'M 437 206 L 437 190', color: PAL.teal, dashed: true },
      { d: 'M 518 151 L 548 151', color: PAL.cobalt },
    ],
    sources: [
      { label: 'Shukor et al. (2025 · arXiv:2506.01844)', href: 'https://arxiv.org/abs/2506.01844' },
      { label: 'LeRobot v0.7.1: policies/smolvla/modeling_smolvla.py', href: 'https://github.com/huggingface/lerobot/blob/main/src/lerobot/policies/smolvla/modeling_smolvla.py' },
    ],
  }),

  xvla: makeDiagram({
    title: 'X-VLA · Encoder-Only + Soft Prompts + Wrist Bypass',
    kind: 'METHOD',
    accent: PAL.teal,
    col: 'flow',
    compactObs: true,
    outputMode: 'flow_x0',
    outputTitle: 'Abs. Pose Chunk',
    outputSub: '30 steps · exec all 30',
    outputDetail:
      'Predicts 30 absolute end-effector poses in continuous 6D rotation (EE6D: 3D pos + 6D rot + gripper logit) to avoid Euler gimbal discontinuities, executing all 30 steps open-loop by default.',
    clockTitle: '10 Steps · ~58 Hz',
    clockSub: '3.28 GB MPS · ~879M',
    clockDetail:
      'Measured on Apple M4 Pro: ~524 ms per chunk (~1.9 Hz replanning, 57.3 effective Hz when executing all 30 steps open-loop) in 3.28 GB MPS memory.',
    exampleLine:
      'Wrist cam skips BART straight to 24L BiDi DiT; 32 soft prompts adapt robot body & predict clean â₀.',
    diffSummary:
      'Differs fundamentally from SmolVLA & π₀.₅: (1) encoder-only Florence-2 (text decoder dropped); (2) auxiliary wrist camera bypasses BART straight into the 24L policy transformer; (3) zero attention mask (fully BiDi); (4) 32 learnable soft prompts + DomainAwareLinear; (5) predicts clean â₀ (EE6D) directly instead of velocity v_θ.',
    roleLabel: 'Cross-embodiment VLA (~879M · Eval)',
    backboneLabel: 'Florence-2 DaViT + BART Enc (no dec)',
    headLabel: '24L Full-BiDi Policy DiT (direct â₀)',
    nodes: {
      cam_main: {
        title: 'Main Camera',
        sub: 'Enters scene trunk',
        color: PAL.sky,
        scene: true,
        mech: 'Florence-2 DaViT + BART',
        detail:
          'Only the primary third-person camera joins the language instruction inside Florence-2’s multimodal encoder.',
      },
      cam_aux: {
        title: 'Wrist Camera',
        sub: 'Skips language enc.',
        color: PAL.teal,
        badge: 'BYPASS',
        highlight: true,
        mech: 'aux_visual_inputs',
        detail:
          'Encoded by Florence-2’s DaViT vision tower, then routed straight into the 24-layer policy transformer—bypassing BART so close-up geometry arrives directly.',
      },
      lang: {
        title: '“pick up red mug”',
        sub: 'Enters scene trunk',
        color: PAL.amber,
        mech: 'BART tokenizer',
        detail:
          'Tokenized into up to 64 tokens and mixed bidirectionally with the primary camera inside Florence-2’s BART encoder.',
        specs: ['max 64 tokens'],
      },
      proprio: {
        title: 'Robot State',
        sub: 'Per-robot projection',
        color: PAL.teal,
        mech: 'DomainAwareLinear',
        detail:
          'Concatenated feature-wise with each noisy action token and timestep t, then projected through weights selected by the robot’s domain_id.',
      },
      enc_vis: {
        title: 'Vision Encoder',
        sub: 'Multi-scale visual enc.',
        color: PAL.sky,
        mech: 'Florence-2 DaViT',
        detail:
          'Florence-2’s dual-attention vision backbone (DaViT) extracts multi-scale visual tokens for both the primary and auxiliary wrist cameras.',
      },
      backbone: {
        title: 'Encoder-Only Trunk',
        sub: 'Text decoder removed',
        sub2: 'Bidirectional fusion',
        color: PAL.teal,
        badge: 'CUT',
        highlight: true,
        mech: 'Florence-2 BART encoder',
        detail:
          'Deletes Florence-2’s autoregressive text decoder and keeps only the bidirectional BART encoder to fuse primary-camera tokens with text (~41% of params with DaViT).',
        specs: ['No text decoder', 'Full BiDi'],
      },
      aux_mod: {
        title: 'Robot Context Tokens',
        sub: '32 learned setup tokens',
        sub2: 'Adapts to each setup',
        color: PAL.amber,
        badge: 'NEW',
        highlight: true,
        mech: 'soft_prompt_hub (32 tokens)',
        detail:
          'Looks up 32 learnable soft-prompt vectors for the target robot domain (30 domains; domain_id = 3 for LIBERO), paired with DomainAwareLinear input/output layers (~5% of params).',
        specs: ['32 soft prompts', '30 domains'],
      },
      bridge: {
        title: 'Full Shared Mixing',
        sub: 'Every token sees all',
        color: PAL.teal,
        badge: 'DIFF',
        highlight: true,
        mech: 'Unmasked bidirectional attn',
        detail:
          'Uses no attention mask at all inside soft_transformer.py: noisy actions, Florence-2 features, wrist tokens, and soft prompts attend fully bidirectionally across every layer.',
      },
      head: {
        title: 'Trajectory Refiner',
        sub: 'Mixes all streams',
        sub2: 'Predicts clean action',
        color: PAL.teal,
        badge: 'DIRECT',
        highlight: true,
        mech: '24L BiDi DiT · direct â₀',
        detail:
          '24-layer standard pre-LN Transformer (d = 1024, 16 heads, ~54% of params) over [Actions (30) | VLM | Wrist | 32 Soft Prompts]. Decodes the first 30 positions straight to clean â₀.',
        specs: ['24L · d = 1024', '16 heads', 'Direct â₀'],
      },
      noise: {
        title: 'Noisy Action Input',
        sub: 'Packs noise, state & time',
        sub2: 'Re-interpolated down',
        color: PAL.teal,
        dashed: true,
        mech: '[x_t, q, sin(t)]',
        detail:
          'At each of 10 steps (t = 1.0 → 0.1), takes the clean estimate â₀ and re-interpolates x_t′ = t′·x₁ + (1 − t′)·â₀ instead of adding a velocity step.',
        specs: ['10 steps', 't: 1.0 → 0.1'],
      },
    },
    wires: [
      { d: 'M 142 66 L 170 66', color: PAL.sky },
      { d: 'M 142 185 C 156 185, 156 158, 170 158', color: PAL.amber },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      /* Wrist cam skips BART straight to Policy DiT! */
      { d: 'M 142 124 C 152 104, 332 102, 356 128', color: PAL.teal, dashed: true, label: 'skips trunk', lx: 247, ly: 103 },
      { d: 'M 324 151 L 356 151', color: PAL.teal },
      { d: 'M 324 236 C 340 236, 340 176, 356 176', color: PAL.amber },
      { d: 'M 142 243 C 156 243, 156 277, 437 277 L 437 266', color: PAL.teal },
      { d: 'M 437 94 L 437 112', color: PAL.teal },
      { d: 'M 437 206 L 437 190', color: PAL.teal, dashed: true },
      { d: 'M 518 151 L 548 151', color: PAL.teal },
    ],
    sources: [
      { label: 'Zheng et al. (2025 · arXiv:2510.10274)', href: 'https://arxiv.org/abs/2510.10274' },
      { label: 'LeRobot v0.7.1: policies/xvla/soft_transformer.py', href: 'https://github.com/huggingface/lerobot/blob/main/src/lerobot/policies/xvla/soft_transformer.py' },
    ],
  }),

  pi05: makeDiagram({
    title: 'π₀.₅ · Insulated Joint Attention',
    kind: 'METHOD',
    accent: PAL.violet,
    col: 'flow',
    compactObs: false,
    outputMode: 'flow_ki',
    outputTitle: 'Relative Chunk',
    outputSub: '50 steps · exec 10',
    outputDetail:
      'Predicts a bidirectional 50-step chunk of relative end-effector deltas (ΔEEF) and executes 10 steps per chunk (official LeRobot LIBERO setting).',
    clockTitle: '10 Steps · 4.1B',
    clockSub: '~6.5 GB MPS (BF16)',
    clockDetail:
      'Runs 10 Euler flow steps and serves as our 6.5× parameter scaling reference against SmolVLA (~450M) and X-VLA (~879M).',
    exampleLine:
      'Gemma-2B & 300M merge in 1 joint attention; stop-grad blocks noisy flow gradients from harming VLM.',
    diffSummary:
      'Differs from SmolVLA & X-VLA: (1) matching head geometry (8Q/1KV, d=256) merges Gemma-2B + Gemma-300M in one joint block-causal MoE SDPA; (2) action chunk is bidirectional internally; (3) discretized text proprio; (4) time t enters via adaRMSNorm; (5) Knowledge Insulation detaches VLM K/V while FAST & subtasks supervise the VLM.',
    roleLabel: 'Industry scaling reference (4.1B · Eval)',
    backboneLabel: 'PaliGemma-3B (18L Gemma-2B + SigLIP)',
    headLabel: '18L Gemma-300M Joint MoE + adaRMSNorm',
    nodes: {
      cam_main: {
        title: 'RGB Cameras',
        sub: '224×224 multi-view',
        color: PAL.sky,
        scene: true,
        detail:
          'Camera views resized to 224×224 and encoded into 256 tokens per camera (4× higher spatial token density than SmolVLA).',
      },
      lang: {
        title: '“pick up red mug”',
        sub: 'Prompt + subtask plan',
        color: PAL.amber,
        detail:
          'Accepts high-level instructions (up to 200 tokens). Co-training lets the VLM reason about intermediate semantic subtasks before motor decoding.',
        specs: ['max 200 tokens'],
      },
      proprio: {
        title: 'Robot State',
        sub: 'Written as text bins',
        color: PAL.violet,
        badge: 'TEXT',
        highlight: true,
        detail:
          'Unlike SmolVLA or X-VLA, π₀.₅ discretizes proprioception into integer bins embedded right inside the text prompt instead of a separate continuous suffix token.',
      },
      enc_vis: {
        title: 'Vision Encoder',
        sub: 'Dense 256 tok / cam',
        color: PAL.sky,
        mech: 'SigLIP-400M',
        detail:
          '400M-parameter SigLIP encoder (~13% of params) outputting 256 tokens per camera view with no PixelShuffle compression.',
        specs: ['256 tok / cam', '~13% params'],
      },
      backbone: {
        title: 'Vision-Lang. Trunk',
        sub: 'Reads scene & task',
        sub2: 'Shared head layout',
        color: PAL.violet,
        mech: 'PaliGemma-3B · Gemma-2B (18L)',
        detail:
          '18-layer Gemma-2B (width 2048, ~77% of params) with 8 query heads, 1 KV head, and head_dim = 256—matching the action expert so both merge inside one attention call.',
        specs: ['d = 2048', '8Q/1KV · d=256'],
      },
      aux_mod: {
        title: 'Auxiliary Targets',
        sub: 'Trains trunk cleanly',
        sub2: 'Web, text & motion IDs',
        color: PAL.orange,
        dashed: true,
        badge: 'TRAIN',
        highlight: true,
        mech: 'FAST tokens + subtasks + VQA',
        detail:
          'Because flow gradients are blocked from the VLM, the VLM is supervised via discrete FAST action tokens, semantic subtask text (“reach red mug”), and web VQA/bounding boxes.',
        specs: ['Train only', 'Discrete targets'],
      },
      bridge: {
        title: 'Insulated Joint Link',
        sub: 'Blocks grads to trunk',
        color: PAL.rose,
        badge: 'STOP-GRAD',
        highlight: true,
        mech: 'Joint MoE + Knowledge Insulation',
        detail:
          'Merges Gemma-2B and Gemma-300M Q/K/V inside one block-causal joint MoE SDPA call. During training, detaches prefix K/V so noisy continuous flow gradients cannot overwrite VLM semantics.',
        specs: ['Joint MoE SDPA', 'KV .detach()'],
      },
      head: {
        title: 'Trajectory Refiner',
        sub: 'Bidirectional 50-step',
        sub2: 'action expert',
        color: PAL.violet,
        badge: 'DIFF',
        highlight: true,
        mech: 'Gemma-300M (18L) · velocity v_θ',
        detail:
          '18-layer expert (width 1024, ~10% of params) sharing 8Q/1KV head geometry. Sets att_masks = [1] + [0]*49 so all 50 actions attend bidirectionally to each other and read one-way from cached KV.',
        specs: ['d = 1024', 'BiDi 50 actions', 'Predicts v_θ'],
      },
      noise: {
        title: 'Timestep & Noise',
        sub: 'Modulates every layer',
        sub2: 'by denoising progress',
        color: PAL.teal,
        badge: 'DIFF',
        highlight: true,
        mech: 'adaRMSNorm(t) · 10 Euler steps',
        detail:
          'Starts from noisy chunk x_t and modulates every action-expert layer norm and gated residual with flow time t via adaptive RMSNorm (adarms_cond), stepping 10 Euler steps from t = 1 → 0.',
        specs: ['adaRMSNorm(t)', '10 Euler steps'],
      },
    },
    wires: [
      { d: 'M 142 74 C 156 74, 156 68, 170 68', color: PAL.sky },
      { d: 'M 142 168 L 170 168', color: PAL.amber },
      { d: 'M 142 238 C 156 238, 156 176, 170 176', color: PAL.violet },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      { d: 'M 247 206 L 247 190', color: PAL.orange, dashed: true },
      { d: 'M 324 140 C 340 140, 340 67, 356 67', color: PAL.rose, label: '⊘ grad', lx: 340, ly: 103 },
      { d: 'M 437 94 L 437 112', color: PAL.violet },
      { d: 'M 437 206 L 437 190', color: PAL.teal, dashed: true },
      { d: 'M 518 151 L 548 151', color: PAL.violet },
    ],
    sources: [
      { label: 'Physical Intelligence (2025 · arXiv:2504.16054)', href: 'https://arxiv.org/abs/2504.16054' },
      { label: 'Knowledge Insulation (arXiv:2505.23705)', href: 'https://arxiv.org/abs/2505.23705' },
      { label: 'LeRobot v0.7.1: policies/pi05/modeling_pi05.py', href: 'https://github.com/huggingface/lerobot/blob/main/src/lerobot/policies/pi05/modeling_pi05.py' },
    ],
  }),

  /* ===================== 4. DUAL-SYS & LATENT ===================== */
  'overview:frontier': makeDiagram({
    title: 'Dual-System & Latent-Action — Two Frontiers',
    kind: 'PARADIGM OVERVIEW',
    accent: PAL.violet,
    col: 'frontier',
    compactObs: false,
    outputMode: 'async_200',
    outputTitle: 'Fast Motor Loop',
    outputSub: '50–200 Hz reactive',
    outputDetail:
      'Delivers smooth, reactive high-rate control (or embodiment-adapted chunks from video latents) while keeping semantic reasoning intact.',
    clockTitle: 'Two Clocks / Latents',
    clockSub: 'Slow S2 · Fast S1',
    clockDetail:
      'Breaks the speed wall by decoupling slow VLM reasoning from fast motor execution, or breaks the data wall by pretraining on unlabeled videos.',
    exampleLine:
      'Decouples slow semantic reasoning (System 2) from ultra-fast control (System 1) — or learns from video.',
    diffSummary:
      'Two ways to break the VLM speed & data walls: (A) Dual-System splits slow reasoning (GR00T N1, Helix, Gemini Robotics) from a fast reactive motor policy; (B) Latent-Action (LAPA, UniVLA) pretrains on unlabeled videos via discrete latent tokens before decoding to a robot.',
    roleLabel: 'Paradigm 4 · Decoupled Speed & Video Scale',
    backboneLabel: 'Slow VLM (Sys 2) or Video-Pretrained VLM',
    headLabel: 'Fast Motor Head (Sys 1) or Latent Decoder',
    nodes: {
      cam_main: {
        title: 'RGB Camera(s)',
        sub: 'Live or raw video',
        color: PAL.sky,
        scene: true,
        detail: 'Live camera streams in dual-system robots, or unlabeled human/robot video clips during latent-action pretraining.',
      },
      lang: {
        title: '“pick up red mug”',
        sub: 'High-level goal',
        color: PAL.amber,
        detail: 'Interpreted by the slow semantic VLM (or used to isolate task-relevant video motion in UniVLA).',
      },
      proprio: {
        title: 'Robot State',
        sub: 'Read at fast S1 rate',
        color: PAL.teal,
        detail: 'Fed straight into the fast motor loop so feedback stays fresh even when the slow VLM ticks much less often.',
      },
      enc_vis: {
        title: 'Visual Frontend',
        sub: 'Slow + opt. fast vision',
        color: PAL.sky,
        mech: 'VLM ViT + opt. fast ViT',
        detail: 'Encodes scene semantics for System 2; fully async designs like Helix also give System 1 its own lightweight vision encoder.',
      },
      backbone: {
        title: 'System 2 (Slow)',
        sub: 'High-level semantic',
        sub2: 'reasoning backbone',
        color: PAL.violet,
        badge: 'SLOW',
        detail: 'Large VLM deciding what to do and which object to target, running at a few hertz (or in the cloud) without stalling motor control.',
      },
      bridge: {
        title: 'Async / Latent Link',
        sub: 'Decouples slow & fast',
        color: PAL.rose,
        badge: 'DECOUPLED',
        detail: 'Passes either continuous semantic embeddings (dual-system) or discrete learned latent action tokens (video-pretrained VLAs) across the boundary.',
      },
      head: {
        title: 'System 1 (Fast)',
        sub: 'Reactive motor policy',
        sub2: 'or latent decoder',
        color: PAL.emerald,
        badge: 'FAST',
        detail: 'Compact low-latency controller translating high-level intent into smooth, contact-rich continuous actions at 50–200 Hz.',
      },
      noise: {
        title: 'Body / Video Prior',
        sub: 'Robot adapters or',
        sub2: 'unlabeled video learning',
        color: PAL.emerald,
        dashed: true,
        detail: 'Dual-system models attach robot-specific adapters; latent-action models pretrain on unlabeled video before adapting with few robot demos.',
      },
    },
    wires: [
      { d: 'M 142 74 C 156 74, 156 68, 170 68', color: PAL.sky },
      { d: 'M 142 168 L 170 168', color: PAL.amber },
      { d: 'M 142 238 C 156 238, 340 238, 356 238', color: PAL.teal, dashed: true },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      { d: 'M 324 140 C 340 140, 340 67, 356 67', color: PAL.rose, dashed: true },
      { d: 'M 437 94 L 437 112', color: PAL.rose },
      { d: 'M 437 206 L 437 190', color: PAL.emerald, dashed: true },
      { d: 'M 518 151 L 548 151', color: PAL.emerald },
    ],
    sources: [
      { label: 'GR00T N1 (arXiv:2503.14734)', href: 'https://arxiv.org/abs/2503.14734' },
      { label: 'Helix (Figure AI, 2025)', href: 'https://www.figure.ai/news/helix' },
      { label: 'Gemini Robotics (arXiv:2503.20020)', href: 'https://arxiv.org/abs/2503.20020' },
      { label: 'LAPA (arXiv:2410.11758)', href: 'https://arxiv.org/abs/2410.11758' },
      { label: 'UniVLA (arXiv:2505.06111)', href: 'https://arxiv.org/abs/2505.06111' },
    ],
  }),

  groot: makeDiagram({
    title: 'GR00T N1 · Coupled S2/S1 + Per-Robot Adapters',
    kind: 'METHOD',
    accent: PAL.violet,
    col: 'frontier',
    compactObs: false,
    outputMode: 'flow_v',
    outputTitle: '16-Step Chunk',
    outputSub: 'Per-robot adapter',
    outputDetail:
      'Projected back into the active robot’s native action dimensions by its dedicated embodiment MLP decoder.',
    clockTitle: '4 Denoise Steps',
    clockSub: '~2.2B · joint train',
    clockDetail:
      'Unlike Helix’s separate async clocks, GR00T-N1-2B couples Eagle-2 and the 4-step Flow DiT inside one jointly trained open-weight model.',
    exampleLine:
      'Eagle-2 layer 12 guides an alternating cross/self-attn Flow DiT; robot-specific MLPs adapt body DoF.',
    diffSummary:
      'Differs from Helix & Flow VLAs: single jointly trained end-to-end model (GR00T-N1-2B). Reads Eagle-2 VLM layer-12 embeddings into an alternating cross-attention / self-attention Flow DiT (4 denoising steps, 16-step chunk), with dedicated embodiment-specific MLP encoders/decoders per robot morphology.',
    roleLabel: 'Open humanoid foundation (~2.2B)',
    backboneLabel: 'Eagle-2 VLM (layer 12 features · Sys 2)',
    headLabel: 'Flow-Matching DiT (Sys 1 · 4 steps)',
    nodes: {
      cam_main: {
        title: 'RGB Camera(s)',
        sub: 'Real, sim & video data',
        color: PAL.sky,
        scene: true,
        detail: 'Trained on a data pyramid mixing unlabeled video, synthetic simulation, and real-robot teleoperation.',
      },
      lang: {
        title: '“pick up red mug”',
        sub: 'Instruction prompt',
        color: PAL.amber,
        detail: 'Task instruction encoded jointly with camera frames inside the Eagle-2 VLM.',
      },
      proprio: {
        title: 'Robot State',
        sub: 'Varies by robot body',
        color: PAL.teal,
        detail: 'Accepts heterogeneous joint and end-effector dimensions across different arms and humanoids via per-robot encoders.',
      },
      enc_vis: {
        title: 'Vision Encoder',
        sub: 'Slow scene visual enc.',
        color: PAL.sky,
        mech: 'Eagle-2 vision encoder',
        detail: 'Encodes RGB observations into visual tokens for the Eagle-2 VLM.',
      },
      backbone: {
        title: 'Mid-Layer VLM',
        sub: 'Slow reasoning trunk',
        sub2: 'Intermediate features',
        color: PAL.violet,
        badge: 'MID',
        highlight: true,
        mech: 'Eagle-2 VLM (layer 12)',
        detail:
          'Rather than reading the final layer, GR00T-N1-2B (~2.2B total) taps intermediate layer-12 representations from Eagle-2, trained jointly end to end with System 1.',
        specs: ['Layer 12 tap', 'GR00T-N1-2B'],
      },
      aux_mod: {
        title: 'Per-Robot Adapters',
        sub: 'Separate head per body',
        sub2: 'Maps state & actions',
        color: PAL.amber,
        badge: 'DIFF',
        highlight: true,
        mech: 'Per-robot_id MLP enc./dec.',
        detail:
          'Each robot morphology gets its own small MLP encoder (and matching decoder) keyed by robot_id, projecting arbitrary DoF counts into one shared DiT latent width.',
      },
      bridge: {
        title: 'Alternating Link',
        sub: 'Reads mid-layer context',
        color: PAL.violet,
        mech: 'Alt. cross / self-attn (L12)',
        detail:
          'Alternates cross-attention into the Eagle-2 layer-12 vision-language tokens with self-attention over the noisy action chunk.',
      },
      head: {
        title: 'Trajectory Refiner',
        sub: 'Fast System 1 head',
        sub2: '→ per-robot adapter',
        color: PAL.violet,
        badge: '4 STEPS',
        highlight: true,
        mech: 'System 1 · Flow-matching DiT',
        detail:
          'Diffusion Transformer action head trained with flow matching. Runs just 4 denoising steps at inference, then projects out through the per-robot MLP decoder.',
        specs: ['4 denoise steps', 'Jointly trained'],
      },
      noise: {
        title: 'Noisy Action Chunk',
        sub: '16-step horizon',
        sub2: 'Flow-matching loss',
        color: PAL.teal,
        dashed: true,
        detail: 'Starts from Gaussian noise over a 16-step action chunk and transports it to clean continuous robot commands.',
        specs: ['16-step chunk'],
      },
    },
    wires: [
      { d: 'M 142 74 C 156 74, 156 68, 170 68', color: PAL.sky },
      { d: 'M 142 168 L 170 168', color: PAL.amber },
      { d: 'M 142 238 L 170 238', color: PAL.teal },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      { d: 'M 324 140 C 340 140, 340 67, 356 67', color: PAL.violet },
      { d: 'M 324 236 C 340 236, 340 174, 356 174', color: PAL.amber },
      { d: 'M 437 94 L 437 112', color: PAL.violet },
      { d: 'M 437 206 L 437 190', color: PAL.teal, dashed: true },
      { d: 'M 518 151 L 548 151', color: PAL.violet },
    ],
    sources: [
      { label: 'NVIDIA (2025 · arXiv:2503.14734)', href: 'https://arxiv.org/abs/2503.14734' },
      { label: 'LeRobot v0.7.1: policies/groot/modeling_groot.py', href: 'https://github.com/huggingface/lerobot/blob/main/src/lerobot/policies/groot/modeling_groot.py' },
    ],
  }),

  helix: makeDiagram({
    title: 'Helix · 7–9 Hz S2 → 200 Hz S1',
    kind: '1 / 2',
    accent: PAL.rose,
    col: 'frontier',
    compactObs: true,
    outputMode: 'async_200',
    outputTitle: '200 Hz Continuous',
    outputSub: '35-DoF upper body',
    outputDetail:
      'Drives continuous 35-DoF upper-body control—including coordinated arms and individual fingers—at 200 Hz closed loop.',
    clockTitle: '7–9 Hz → 200 Hz',
    clockSub: 'All onboard · async',
    clockDetail:
      'Both System 2 (7B) and System 1 (80M) run onboard the robot on decoupled asynchronous clocks.',
    exampleLine:
      'S2 distills “red mug” into 1 latent vector at 7–9 Hz; S1 uses its own fast vision at 200 Hz.',
    diffSummary:
      'Differs from GR00T N1 & Gemini Robotics: truly asynchronous onboard dual-clock split. S2 (7B VLM, 7–9 Hz) sends a single continuous latent vector; S1 (80M cross-attention encoder-decoder transformer, 200 Hz) has its own dedicated visual encoder for high-rate 35-DoF control.',
    roleLabel: 'Figure AI humanoid VLA (onboard)',
    backboneLabel: 'S2: 7B VLM @ 7–9 Hz (1 latent vec)',
    headLabel: 'S1: 80M Cross-Attn Enc-Dec @ 200 Hz',
    nodes: {
      cam_main: {
        title: 'Slow Camera',
        sub: 'Read at 7–9 Hz',
        color: PAL.sky,
        scene: true,
        detail: 'Scene frames fed into the 7B System 2 VLM at 7–9 Hz for high-level semantic grounding.',
      },
      cam_aux: {
        title: 'Fast Camera Feed',
        sub: 'Read by fast policy',
        color: PAL.rose,
        badge: '200 Hz',
        highlight: true,
        detail: 'Gives System 1 its own live visual stream so hands react immediately to slips without waiting for System 2.',
      },
      lang: {
        title: '“pick up red mug”',
        sub: 'Into slow planner',
        color: PAL.amber,
        detail: 'Interpreted by the 7B VLM so the humanoid can handle novel objects from natural language.',
      },
      proprio: {
        title: 'Robot State',
        sub: '35-DoF @ 200 Hz',
        color: PAL.teal,
        detail: 'High-rate upper-body proprioception spanning arms, wrists, torso, head, and dexterous fingers.',
        specs: ['35-DoF'],
      },
      enc_vis: {
        title: 'Slow Vision Enc.',
        sub: 'Semantic scene parsing',
        color: PAL.sky,
        mech: 'System 2 ViT',
        detail: 'Visual frontend of the 7B VLM, focused on object identity and scene context rather than millisecond reflexes.',
      },
      backbone: {
        title: 'Slow Semantic Brain',
        sub: 'System 2 planner',
        sub2: 'Onboard @ 7–9 Hz',
        color: PAL.rose,
        badge: '7–9 Hz',
        highlight: true,
        mech: 'System 2 · 7B VLM',
        detail: '7B VLM running completely onboard the robot, turning images and prompts into continuous task intent several times per second.',
        specs: ['7B VLM', '7–9 Hz', 'Onboard'],
      },
      aux_mod: {
        title: 'Intent Bottleneck',
        sub: 'Single latent vector',
        sub2: 'Compresses S2 intent',
        color: PAL.amber,
        badge: 'DIFF',
        highlight: true,
        detail: 'Instead of sharing a large KV cache, System 2 distills the instruction and scene context into one continuous latent vector passed to System 1.',
        specs: ['1 latent vector'],
      },
      bridge: {
        title: 'Async Context Link',
        sub: 'Links 7–9 Hz to 200 Hz',
        color: PAL.rose,
        badge: 'ASYNC',
        highlight: true,
        mech: 'Async cross-attention',
        detail: 'System 1 reads the latest available System 2 latent vector without blocking, keeping both clocks strictly asynchronous.',
      },
      head: {
        title: 'Fast Motor Policy',
        sub: 'System 1 controller',
        sub2: 'Closed-loop @ 200 Hz',
        color: PAL.emerald,
        badge: '200 Hz',
        highlight: true,
        mech: 'System 1 · 80M Cross-Attn Enc-Dec',
        detail: 'Compact 80M-parameter encoder-decoder transformer conditioned on System 2’s latent vector, emitting continuous 35-DoF targets at 200 Hz.',
        specs: ['80M params', '200 Hz'],
      },
      noise: {
        title: 'Fast Vision Enc.',
        sub: 'Dedicated visual stream',
        sub2: '+ fresh robot state',
        color: PAL.teal,
        badge: 'DIFF',
        highlight: true,
        mech: 'System 1 · Multi-scale ViT',
        detail: 'System 1 runs its own lightweight multi-scale visual encoder paired with fresh 200 Hz proprioception for tight eye-hand coordination.',
      },
    },
    wires: [
      { d: 'M 142 66 L 170 66', color: PAL.sky },
      { d: 'M 142 185 C 156 185, 156 158, 170 158', color: PAL.amber },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      { d: 'M 247 190 L 247 206', color: PAL.amber },
      { d: 'M 324 236 C 340 236, 336 67, 356 67', color: PAL.rose, dashed: true, label: 'async', lx: 340, ly: 102 },
      /* Fast cam + proprio -> S1 own vision */
      { d: 'M 142 128 C 154 128, 154 275, 250 275 S 338 275, 356 242', color: PAL.rose, dashed: true },
      { d: 'M 142 246 C 156 277, 326 277, 356 254', color: PAL.teal },
      { d: 'M 437 94 L 437 112', color: PAL.rose },
      { d: 'M 437 206 L 437 190', color: PAL.teal },
      { d: 'M 518 151 L 548 151', color: PAL.emerald },
    ],
    sources: [
      { label: 'Figure AI (Feb 2025 · Helix Technical Post)', href: 'https://www.figure.ai/news/helix' },
    ],
  }),

  gemini_rob: makeDiagram({
    title: 'Gemini Robotics · Cloud + Local',
    kind: '2 / 2',
    accent: PAL.rose,
    col: 'frontier',
    compactObs: false,
    outputMode: 'cloud_50',
    outputTitle: '50 Hz Rolling Chunk',
    outputSub: 'Masks network delay',
    outputDetail:
      'Smooth 50 Hz control stream produced locally while waiting for the next cloud backbone update.',
    clockTitle: '<160 ms + Local',
    clockSub: '~250 ms e2e · 50 Hz',
    clockDetail:
      'Hybrid cloud + edge topology: under 160 ms backbone latency, ~250 ms end-to-end cycle, and 50 Hz onboard execution.',
    exampleLine:
      'Cloud Gemini VLA interprets “red mug” (<160 ms); lightweight onboard decoder streams 50 Hz chunks.',
    diffSummary:
      'Differs from Helix in deployment topology: splits a large cloud-hosted Gemini Embodied-Reasoning / VLA backbone (<160 ms) from a lightweight local action decoder running onboard the robot, using rolling action chunks (~250 ms e2e) to hide network latency and hit 50 Hz control.',
    roleLabel: 'Google DeepMind hybrid VLA (2025)',
    backboneLabel: 'Cloud Gemini VLA Backbone (<160 ms)',
    headLabel: 'Local Onboard Action Decoder (50 Hz)',
    nodes: {
      cam_main: {
        title: 'RGB / Video Feed',
        sub: 'Streamed to backbone',
        color: PAL.sky,
        scene: true,
        detail: 'Live visual stream sent to the cloud-hosted Gemini backbone for embodied perception and reasoning.',
      },
      lang: {
        title: '“pick up red mug”',
        sub: 'Long-horizon prompt',
        color: PAL.amber,
        detail: 'Supports complex, open-ended instructions powered by Gemini’s multimodal reasoning.',
      },
      proprio: {
        title: 'Robot State',
        sub: 'Local pose & gripper',
        color: PAL.teal,
        detail: 'Read locally onboard so the fast action decoder tracks exact current arm pose and jaw opening.',
      },
      enc_vis: {
        title: 'Multimodal Encoder',
        sub: 'Spatial-temporal enc.',
        color: PAL.sky,
        mech: 'Gemini multimodal encoder',
        detail: 'Native multimodal encoder feeding spatial-temporal context into the Gemini Robotics backbone.',
      },
      backbone: {
        title: 'Cloud Reasoning VLM',
        sub: 'Large remote backbone',
        sub2: 'High-level reasoning',
        color: PAL.rose,
        badge: 'CLOUD',
        highlight: true,
        mech: 'Gemini Robotics (Gemini ER)',
        detail: 'Large cloud-hosted VLA built on Gemini Robotics-ER (Embodied Reasoning), reporting under 160 ms query latency.',
        specs: ['Cloud-hosted', '<160 ms query'],
      },
      bridge: {
        title: 'Cloud-to-Robot Link',
        sub: 'Streams high-level feats',
        color: PAL.amber,
        dashed: true,
        badge: 'HYBRID',
        highlight: true,
        detail: 'Sends compact representations from the cloud backbone down to the robot over the network, splitting compute across cloud and edge.',
      },
      head: {
        title: 'Local Action Dec.',
        sub: 'Lightweight onboard',
        sub2: 'Streams rolling chunks',
        color: PAL.emerald,
        badge: 'ONBOARD',
        highlight: true,
        detail: 'Compact decoder running directly onboard translates incoming backbone features and local state into continuous commands at 50 Hz.',
      },
      noise: {
        title: 'Latency Buffer',
        sub: 'Overlaps chunks to hide',
        sub2: 'network round-trip',
        color: PAL.teal,
        dashed: true,
        detail: 'Buffers overlapping predicted action chunks so the robot keeps moving smoothly across ~250 ms end-to-end cloud round-trips.',
        specs: ['~250 ms e2e', '50 Hz output'],
      },
    },
    wires: [
      { d: 'M 142 74 C 156 74, 156 68, 170 68', color: PAL.sky },
      { d: 'M 142 168 L 170 168', color: PAL.amber },
      { d: 'M 142 238 C 156 238, 340 238, 356 238', color: PAL.teal },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      { d: 'M 324 140 C 340 140, 340 67, 356 67', color: PAL.amber, dashed: true },
      { d: 'M 437 94 L 437 112', color: PAL.emerald },
      { d: 'M 437 206 L 437 190', color: PAL.teal, dashed: true },
      { d: 'M 518 151 L 548 151', color: PAL.emerald },
    ],
    sources: [
      { label: 'Google DeepMind (2025 · arXiv:2503.20020)', href: 'https://arxiv.org/abs/2503.20020' },
    ],
  }),

  lapa: makeDiagram({
    title: 'LAPA · Video Latent Pretraining',
    kind: '1 / 2',
    accent: PAL.emerald,
    col: 'frontier',
    compactObs: true,
    outputMode: 'latent_replace',
    outputTitle: 'Real Robot Action',
    outputSub: 'After stage-3 fine-tune',
    outputDetail:
      'Physical robot end-effector commands (ΔEEF) produced after discarding the latent head and fine-tuning on a small labeled dataset.',
    clockTitle: '3-Stage Pipeline',
    clockSub: '0 action labels (pre)',
    clockDetail:
      'Stage 1: learn discrete video latents (LAM). Stage 2: pretrain VLM to predict latents. Stage 3: replace head and fine-tune on real robot demos.',
    exampleLine:
      'C-ViViT + NSVQ learns discrete latent actions from raw human videos; head is swapped for robot fine-tune.',
    diffSummary:
      'Differs from Dual-System & UniVLA: learns discrete latent actions directly from unlabeled video frame pairs (I_t, I_{t+H}) via C-ViViT + NSVQ quantization (no action labels needed). Pretrains a VLM on those latent tokens, then discards & replaces the latent head during robot-specific fine-tuning.',
    roleLabel: 'Unsupervised video VLA (ICLR 2025)',
    backboneLabel: 'VLM + C-ViViT / NSVQ Video LAM',
    headLabel: 'Latent Head Discarded → Robot Head',
    nodes: {
      cam_main: {
        title: 'Live Frame',
        sub: 'Current view only',
        color: PAL.sky,
        scene: true,
        detail: 'At deployment time, the policy only sees the current RGB frame I_t—no future frame is needed.',
      },
      cam_aux: {
        title: 'Raw Video Pairs',
        sub: 'Unlabeled human/bot',
        color: PAL.emerald,
        dashed: true,
        badge: 'PRETRAIN',
        highlight: true,
        mech: 'Pairs (I_t, I_{t+H})',
        detail: 'Stage 1 pretraining samples frame pairs separated by horizon H from unlabeled human and robot videos—requiring zero action labels.',
      },
      lang: {
        title: '“pick up red mug”',
        sub: 'Video or task caption',
        color: PAL.amber,
        detail: 'Short captions or task prompts paired with video clips during Stage 2 pretraining and Stage 3 fine-tuning.',
      },
      proprio: {
        title: 'No Action Labels',
        sub: 'Tiny teleop in stage 3',
        color: PAL.slate,
        muted: true,
        detail: 'Stages 1–2 need zero robot action labels; only a small labeled teleoperation dataset is used in Stage 3 to adapt to a real arm.',
      },
      enc_vis: {
        title: 'Video Motion Enc.',
        sub: 'Infers change in video',
        color: PAL.emerald,
        dashed: true,
        badge: 'PRETRAIN',
        highlight: true,
        mech: 'Stage 1 · C-ViViT',
        detail: 'An inverse-dynamics encoder built on C-ViViT compares (I_t, I_{t+H}) and extracts what motion caused the change between frames. Used only in pretraining.',
      },
      backbone: {
        title: 'Vision-Lang. Trunk',
        sub: 'Stage 2: predicts',
        sub2: 'latent action tokens',
        color: PAL.emerald,
        mech: 'Pretrained VLM',
        detail: 'Pretrained to predict the discrete latent action tokens given only I_t and the caption, learning embodiment-agnostic manipulation priors from raw video.',
      },
      aux_mod: {
        title: 'Latent Codebook',
        sub: 'Discrete motion IDs',
        sub2: 'Prevents collapse',
        color: PAL.amber,
        dashed: true,
        badge: 'DIFF',
        highlight: true,
        mech: 'NSVQ quantization',
        detail: 'Quantizes inferred video motion into discrete tokens via Noise Substitution in Vector Quantization (NSVQ), which helps prevent codebook collapse.',
      },
      bridge: {
        title: 'Swap Output Head',
        sub: 'Drops latent head',
        color: PAL.orange,
        dashed: true,
        badge: 'REPLACED',
        highlight: true,
        mech: 'Stage 3 fine-tuning',
        detail: 'Key difference from UniVLA: during Stage 3 fine-tuning, LAPA discards the latent-action head and replaces it with a new robot-specific action head.',
      },
      head: {
        title: 'Robot Action Head',
        sub: 'Outputs real commands',
        sub2: 'From small demo set',
        color: PAL.emerald,
        mech: 'Fine-tuned ΔEEF head',
        detail: 'Fine-tuned on a small labeled robot dataset to emit physical end-effector commands.',
      },
      noise: {
        title: 'Future-Frame Dec.',
        sub: 'Reconstructs next frame',
        sub2: 'from I_t + latent',
        color: PAL.slate,
        dashed: true,
        mech: 'Pixel-space LAM',
        detail: 'Trains the Stage 1 Latent Action Model (LAM) in raw pixel space by reconstructing I_{t+H} from I_t and the quantized latent—so background motion can leak into latents.',
      },
    },
    wires: [
      { d: 'M 142 66 C 156 66, 156 142, 170 142', color: PAL.sky },
      { d: 'M 142 124 C 156 124, 156 68, 170 68', color: PAL.emerald, dashed: true },
      { d: 'M 324 68 C 334 68, 334 226, 324 226', color: PAL.emerald, dashed: true },
      { d: 'M 142 185 C 156 185, 156 164, 170 164', color: PAL.amber },
      { d: 'M 247 206 L 247 190', color: PAL.amber, dashed: true },
      { d: 'M 324 140 C 340 140, 340 67, 356 67', color: PAL.orange, dashed: true },
      { d: 'M 437 94 L 437 112', color: PAL.orange },
      { d: 'M 324 236 L 356 236', color: PAL.slate, dashed: true },
      { d: 'M 518 151 L 548 151', color: PAL.emerald },
    ],
    sources: [
      { label: 'Ye et al. (ICLR 2025 · arXiv:2410.11758)', href: 'https://arxiv.org/abs/2410.11758' },
    ],
  }),

  univla: makeDiagram({
    title: 'UniVLA · Task-Centric Video Latents',
    kind: '2 / 2',
    accent: PAL.emerald,
    col: 'frontier',
    compactObs: true,
    outputMode: 'latent_decode',
    outputTitle: 'Continuous Chunk',
    outputSub: 'Via compact decoder',
    outputDetail:
      'Continuous 7-DoF multi-step action chunk decoded from the retained task-centric latent tokens by a lightweight ~12M decoder.',
    clockTitle: 'Keep Latents',
    clockSub: '~12M action decoder',
    clockDetail:
      'Avoids discarding the pretrained latent head; adapts cheaply to a new robot via LoRA plus the ~12M attention-pooling decoder.',
    exampleLine:
      'Builds latents in DINOv2 feature space to ignore background motion; keeps latents for 12M decoder.',
    diffSummary:
      'Differs from LAPA in 2 core components: (1) moves latent action discovery from raw pixels into frozen DINOv2 feature space with language conditioning (filtering out task-irrelevant background dynamics); (2) keeps latent predictions at deploy time and attaches a lightweight ~12M multi-head attention-pooling action decoder (with LoRA).',
    roleLabel: 'Task-centric latent VLA (RSS 2025)',
    backboneLabel: 'VLM + DINOv2 Task-Centric LAM',
    headLabel: '~12M Multi-Head Attn-Pooling Decoder',
    nodes: {
      cam_main: {
        title: 'Live Frame',
        sub: 'Current view only',
        color: PAL.sky,
        scene: true,
        detail: 'At deployment time, receives only the current RGB frame I_t.',
      },
      cam_aux: {
        title: 'Raw Video Pairs',
        sub: 'Cross-embodiment',
        color: PAL.emerald,
        dashed: true,
        badge: 'PRETRAIN',
        mech: 'Pairs (I_t, I_{t+H})',
        detail: 'Cross-embodiment and human video frame pairs used during pretraining without ground-truth action labels.',
      },
      lang: {
        title: '“pick up red mug”',
        sub: 'Filters task motion',
        color: PAL.amber,
        badge: 'GUIDES',
        detail: 'Guides both the policy and the 2-stage latent model so the codebook focuses on mug-related edits rather than unrelated background motion.',
      },
      proprio: {
        title: 'Few Robot Demos',
        sub: 'Adapts trunk & head',
        color: PAL.teal,
        muted: true,
        mech: 'LoRA + ~12M decoder',
        detail: 'Only a small labeled robot dataset is needed at adaptation time to train LoRA adapters and the ~12M action decoder.',
      },
      enc_vis: {
        title: 'Frozen Vision Enc.',
        sub: 'Features, not raw pixels',
        color: PAL.sky,
        badge: 'DIFF',
        highlight: true,
        mech: 'Frozen DINOv2',
        detail: 'Moves latent-action discovery out of raw pixel space (unlike LAPA) into frozen DINOv2 features—naturally ignoring low-level texture and lighting noise.',
      },
      backbone: {
        title: 'Adapted VLM Trunk',
        sub: 'Predicts task-centric',
        sub2: 'latent action tokens',
        color: PAL.emerald,
        mech: 'Pretrained VLM + LoRA',
        detail: 'Pretrained VLM adapted with LoRA that continues predicting discrete task-centric latent action tokens at deployment time.',
      },
      aux_mod: {
        title: 'Task Motion Model',
        sub: 'Ignores background',
        sub2: 'Keeps mug-only change',
        color: PAL.amber,
        dashed: true,
        badge: 'DIFF',
        highlight: true,
        mech: '2-stage task-centric LAM',
        detail: 'A 2-stage language-conditioned Latent Action Model in DINOv2 space separates task-irrelevant background or camera drift from task-relevant object motion.',
        specs: ['2-stage LAM', 'Pretrain only'],
      },
      bridge: {
        title: 'Keep Latent Tokens',
        sub: 'Passes tokens + vision',
        color: PAL.emerald,
        badge: 'DIFF',
        highlight: true,
        detail: 'Unlike LAPA, UniVLA keeps its latent-action predictions at deploy time and feeds those embeddings alongside visual features into a tiny decoder.',
      },
      head: {
        title: 'Action Decoder',
        sub: 'Pools latents & vision',
        sub2: '→ continuous chunks',
        color: PAL.emerald,
        badge: 'TINY DEC',
        highlight: true,
        mech: '~12M multi-head attn pooling',
        detail: 'Lightweight ~12M-parameter action decoder using multi-head attention pooling converts embodiment-agnostic latent tokens into continuous robot action chunks.',
        specs: ['~12M params', 'Attn pooling'],
      },
      noise: {
        title: 'Task Latents',
        sub: 'Embodiment-agnostic',
        sub2: 'Reusable across bots',
        color: PAL.teal,
        dashed: true,
        mech: 'z_task tokens',
        detail: 'Compact discrete latent tokens (z_task) encoding what changed for the task rather than any single robot’s joints, so they transfer across embodiments.',
      },
    },
    wires: [
      { d: 'M 142 66 C 156 66, 156 142, 170 142', color: PAL.sky },
      { d: 'M 142 124 C 156 124, 156 68, 170 68', color: PAL.sky, dashed: true },
      { d: 'M 324 68 C 334 68, 334 226, 324 226', color: PAL.sky, dashed: true },
      { d: 'M 142 185 C 156 185, 156 164, 170 164', color: PAL.amber },
      { d: 'M 142 185 C 158 185, 154 236, 170 236', color: PAL.amber, dashed: true },
      { d: 'M 247 206 L 247 190', color: PAL.amber, dashed: true },
      { d: 'M 324 140 C 340 140, 340 67, 356 67', color: PAL.emerald },
      { d: 'M 437 94 L 437 112', color: PAL.emerald },
      { d: 'M 437 206 L 437 190', color: PAL.teal, dashed: true },
      { d: 'M 518 151 L 548 151', color: PAL.emerald },
    ],
    sources: [
      { label: 'Bu et al. (RSS 2025 · arXiv:2505.06111)', href: 'https://arxiv.org/abs/2505.06111' },
    ],
  }),
};

const MATH_SUB_RE = /(I_\{t\+H\}|I_t\+H|I_t|H_exec|v_θ|ε_θ|q_ϕ|x_t|x_S|x_s|x_1|a_H|a_i|z_task|D_KL)/;

function fmtSvg(text) {
  if (!text || !text.includes('_')) return text;
  const parts = text.split(MATH_SUB_RE);
  if (parts.length === 1) return text;
  return parts.map((part, idx) => {
    if (idx % 2 === 0) return part;
    const [base, rawSub] = part.split('_');
    const sub = rawSub.replace(/[{}]/g, '');
    return (
      <React.Fragment key={idx}>
        {base}
        <tspan dy="2" fontSize="0.74em">{sub}</tspan>
        <tspan dy="-2">{'\u200B'}</tspan>
      </React.Fragment>
    );
  });
}

function fmtHtml(text) {
  if (!text || !text.includes('_')) return text;
  const parts = text.split(MATH_SUB_RE);
  if (parts.length === 1) return text;
  return parts.map((part, idx) => {
    if (idx % 2 === 0) return part;
    const [base, rawSub] = part.split('_');
    const sub = rawSub.replace(/[{}]/g, '');
    return (
      <React.Fragment key={idx}>
        {base}
        <sub>{sub}</sub>
      </React.Fragment>
    );
  });
}

/* Crisp miniature tabletop camera thumbnail ("red mug + blue bowl + gripper") */
function MiniMugScene({ compact }) {
  if (compact) {
    return (
      <g transform="translate(8, 14)">
        <rect x={0} y={0} width={30} height={30} rx="3" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.9" />
        <line x1={2} y1={22} x2={28} y2={22} stroke="var(--border-strong)" strokeWidth="0.9" />
        {/* Blue bowl */}
        <path d="M 5 18 Q 10 23 15 18 Z" fill={PAL.sky} opacity="0.85" />
        {/* Red mug */}
        <rect x={18} y={13} width={7} height={9} rx="1.2" fill={PAL.rose} />
        <path d="M 25 15 Q 27.5 15 27.5 17.5 Q 27.5 20 25 20" fill="none" stroke={PAL.rose} strokeWidth="1.2" />
        {/* Tiny gripper */}
        <path d="M 9 3 L 9 7 M 6.5 9 L 9 7 L 11.5 9" fill="none" stroke="var(--text)" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g transform="translate(10, 12)">
      <rect x={0} y={0} width={104} height={42} rx="3" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.9" />
      {/* Subtle table horizon */}
      <line x1={4} y1={33} x2={100} y2={33} stroke="var(--border-strong)" strokeWidth="1" />
      {/* Tiny robot gripper (left) */}
      <g transform="translate(18, 6)">
        <line x1={0} y1={0} x2={0} y2={7} stroke="var(--text)" strokeWidth="1.6" />
        <path d="M -5 13 L -3 8 L 3 8 L 5 13" fill="none" stroke="var(--text)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Blue bowl (middle) */}
      <path d="M 41 25 L 59 25 Q 57 33 50 33 Q 43 33 41 25 Z" fill={PAL.sky} opacity="0.85" stroke="var(--text)" strokeWidth="0.6" />
      {/* Red mug (right) */}
      <rect x={71} y={18} width={13} height={15} rx="1.8" fill={PAL.rose} stroke="var(--text)" strokeWidth="0.6" />
      <path d="M 84 21 Q 89 21 89 25.5 Q 89 30 84 30" fill="none" stroke={PAL.rose} strokeWidth="1.8" />
    </g>
  );
}

/* Miniature live output-trajectory glyph inside Stage 4 (122 × 170 card) */
function OutputTrajectoryGlyph({ mode, accent }) {
  const isToken = mode === 'ar_step';
  const isDiff = mode === 'diffusion';
  const isFlow = mode === 'flow_v' || mode === 'flow_x0' || mode === 'flow_ki';
  const isDct = mode === 'dct_chunk';
  const isParallel = mode === 'parallel_l1';
  const isAsync = mode === 'async_200' || mode === 'cloud_50';
  const isLatent = mode === 'latent_replace' || mode === 'latent_decode';

  return (
    <g transform="translate(9, 44)">
      {/* Tabletop scene canvas */}
      <rect x={0} y={0} width={104} height={82} rx="3.5" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.9" />
      {/* Subtle coordinate cross grid */}
      <line x1={0} y1={41} x2={104} y2={41} stroke="var(--border)" strokeWidth="0.6" strokeDasharray="2 3" />
      <line x1={52} y1={0} x2={52} y2={82} stroke="var(--border)" strokeWidth="0.6" strokeDasharray="2 3" />

      {/* Start gripper dot (left) */}
      <circle cx={14} cy={58} r={4} fill="var(--text)" />
      {/* Blue bowl obstacle (center-bottom) */}
      <ellipse cx={50} cy={61} rx={9} ry={5} fill={PAL.sky} opacity="0.45" stroke={PAL.sky} strokeWidth="0.8" />
      {/* Target red mug (right) */}
      <rect x={81} y={24} width={12} height={14} rx="1.6" fill={PAL.rose} />
      <path d="M 93 27 Q 97 27 97 31 Q 97 35 93 35" fill="none" stroke={PAL.rose} strokeWidth="1.5" />

      {/* Mode-specific trajectory visual */}
      {mode === 'oneshot' && (
        <g>
          <path d="M 14 58 Q 42 22 80 31" fill="none" stroke={accent} strokeWidth="2.3" strokeLinecap="round" className="vla-flow-dash" strokeDasharray="5 2" />
          {[0.25, 0.5, 0.75].map((u) => {
            const x = 14 + u * 66;
            const y = 58 - Math.sin(u * Math.PI) * 20 - u * 27;
            return <circle key={u} cx={x} cy={y} r={2.3} fill={accent} />;
          })}
          <text x={52} y={76} textAnchor="middle" className="vla-glyph-cap">1-shot curve</text>
        </g>
      )}

      {isDiff && (
        <g>
          {/* Faded alternate mode + noisy drafts */}
          <path d="M 14 58 Q 52 78 80 34" fill="none" stroke={PAL.slate} strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
          <path d="M 14 58 Q 30 12 48 34 T 80 31" fill="none" stroke={PAL.orange} strokeWidth="1" strokeDasharray="2 2" opacity="0.55" />
          {/* Committed sharp mode */}
          <path d="M 14 58 Q 36 16 80 31" fill="none" stroke={PAL.teal} strokeWidth="2.5" strokeLinecap="round" />
          <text x={52} y={76} textAnchor="middle" className="vla-glyph-cap">1 crisp mode chosen</text>
        </g>
      )}

      {isToken && (
        <g>
          {/* Discrete token chips at top */}
          {['142', '089', '201'].map((tok, i) => (
            <g key={tok} transform={`translate(${8 + i * 24}, 6)`}>
              <rect x={0} y={0} width={20} height={13} rx="2" fill="var(--bg-elevated)" stroke={PAL.amber} strokeWidth="0.9" />
              <text x={10} y={9.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '6.8px', fill: 'var(--text)', fontWeight: 700 }}>{tok}</text>
            </g>
          ))}
          {/* Single tiny step stub */}
          <path d="M 14 58 L 28 46" fill="none" stroke={PAL.orange} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx={28} cy={46} r={2.5} fill={PAL.orange} />
          <path d="M 32 43 Q 56 30 79 31" fill="none" stroke="var(--text-subtle)" strokeWidth="1" strokeDasharray="2 3" opacity="0.55" />
          <text x={52} y={76} textAnchor="middle" className="vla-glyph-cap">1 step / cycle</text>
        </g>
      )}

      {isParallel && (
        <g>
          {/* Empty slots firing together */}
          <path d="M 14 58 Q 42 20 80 31" fill="none" stroke={PAL.orange} strokeWidth="2.2" />
          {[0, 1, 2, 3, 4].map((i) => {
            const u = (i + 1) / 6;
            const x = 14 + u * 66;
            const y = 58 - Math.sin(u * Math.PI) * 20 - u * 27;
            return <rect key={i} x={x - 2.6} y={y - 2.6} width={5.2} height={5.2} rx="1" fill="var(--bg-elevated)" stroke={PAL.orange} strokeWidth="1.4" />;
          })}
          <text x={52} y={76} textAnchor="middle" className="vla-glyph-cap">all H steps at once</text>
        </g>
      )}

      {isDct && (
        <g>
          {/* Cosine basis wave icon */}
          <path d="M 10 14 Q 20 5 30 14 T 50 14 T 70 14" fill="none" stroke={PAL.amber} strokeWidth="1.5" />
          <path d="M 14 58 Q 42 20 80 31" fill="none" stroke={PAL.orange} strokeWidth="2.3" strokeLinecap="round" />
          <text x={52} y={76} textAnchor="middle" className="vla-glyph-cap">freq. waves → arc</text>
        </g>
      )}

      {isFlow && (
        <g>
          {/* Noise cloud scatter dots pushing straight onto curve */}
          {[
            [22, 18, 28, 39],
            [40, 11, 44, 30],
            [58, 12, 60, 29],
            [70, 14, 72, 30],
          ].map(([x1, y1, x2, y2], i) => (
            <g key={i}>
              <circle cx={x1} cy={y1} r={2} fill={PAL.teal} opacity="0.7" />
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={PAL.teal} strokeWidth="1" strokeDasharray="2 1.5" />
            </g>
          ))}
          <path d="M 14 58 Q 42 22 80 31" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" className="vla-flow-dash" strokeDasharray="6 2" />
          <text x={52} y={76} textAnchor="middle" className="vla-glyph-cap">
            {mode === 'flow_x0' ? 'direct clean target' : 'straight flow path'}
          </text>
        </g>
      )}

      {isAsync && (
        <g>
          {/* Dense high-frequency dots */}
          <path d="M 14 58 Q 42 20 80 31" fill="none" stroke={PAL.emerald} strokeWidth="2.2" />
          {Array.from({ length: 10 }).map((_, i) => {
            const u = (i + 0.6) / 11;
            const x = 14 + u * 66;
            const y = 58 - Math.sin(u * Math.PI) * 20 - u * 27;
            return <circle key={i} cx={x} cy={y} r={1.8} fill={PAL.emerald} />;
          })}
          {/* Slow S2 tick pulse arrow */}
          <path d="M 50 6 L 50 24" stroke={PAL.rose} strokeWidth="1.2" strokeDasharray="2 2" />
          <circle cx={50} cy={6} r={2.2} fill={PAL.rose} />
          <text x={52} y={76} textAnchor="middle" className="vla-glyph-cap">
            {mode === 'async_200' ? 'dense 200 Hz stream' : 'rolling 50 Hz chunk'}
          </text>
        </g>
      )}

      {isLatent && (
        <g>
          {/* Latent token chips at top */}
          {['z₁', 'z₂', 'z₃'].map((z, i) => (
            <g key={z} transform={`translate(${14 + i * 20}, 6)`}>
              <rect x={0} y={0} width={16} height={13} rx="2" fill="var(--bg-elevated)" stroke={PAL.emerald} strokeWidth="0.9" strokeDasharray={mode === 'latent_replace' ? '2 1.5' : 'none'} />
              <text x={8} y={9.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '7px', fill: PAL.emerald, fontWeight: 700 }}>{z}</text>
            </g>
          ))}
          <path d="M 14 58 Q 42 22 80 31" fill="none" stroke={PAL.emerald} strokeWidth="2.3" strokeLinecap="round" />
          <text x={52} y={76} textAnchor="middle" className="vla-glyph-cap">
            {mode === 'latent_replace' ? 'via swapped head' : 'via compact dec.'}
          </text>
        </g>
      )}
    </g>
  );
}

function resolveTipContent(spec, id) {
  if (!spec || !id) return null;
  if (id === 'output' && spec.outputDetail) {
    return {
      title: spec.outputTitle,
      mech: spec.outputSub,
      badge: 'OUTPUT',
      color: spec.accent,
      detail: spec.outputDetail,
      specs: null,
    };
  }
  if (id === 'clock' && spec.clockDetail) {
    return {
      title: spec.clockTitle,
      mech: spec.clockSub,
      badge: 'COST / RATE',
      color: spec.accent,
      detail: spec.clockDetail,
      specs: null,
    };
  }
  const node = spec.nodes[id];
  if (!node || !node.detail) return null;
  return {
    title: node.title,
    mech: node.mech || null,
    badge: node.badge || null,
    color: node.muted ? PAL.slate : node.color,
    detail: node.detail,
    specs: node.specs || null,
  };
}

function measureAnchorRect(el) {
  const target = el.querySelector('.vla-morph-rect') || el;
  const r = target.getBoundingClientRect();
  return {
    left: r.left,
    top: r.top,
    right: r.right,
    bottom: r.bottom,
    width: r.width,
    height: r.height,
    vw: window.innerWidth,
    vh: window.innerHeight,
  };
}

/* Unified Persistent-Node Morphing Architecture SVG (688 × 346) */
function ParadigmArchitectureSvg({ spec, specKey, isVisible }) {
  const [tip, setTip] = useState(null);

  const activeTipId = isVisible && tip && tip.specKey === specKey ? tip.id : null;
  const activeTip = activeTipId ? resolveTipContent(spec, activeTipId) : null;
  const isTipOpen = Boolean(activeTip);
  const isTipPinned = Boolean(isTipOpen && tip && tip.pinned);

  useEffect(() => {
    if (!isTipOpen) return undefined;
    const dismiss = () => setTip(null);
    const onKey = (e) => {
      if (e.key === 'Escape') dismiss();
    };
    const onPointerDown = (e) => {
      const t = e.target;
      if (!t || !t.closest || (!t.closest('[data-vla-tip]') && !t.closest('.vla-node-popover'))) {
        dismiss();
      }
    };
    window.addEventListener('scroll', dismiss, true);
    window.addEventListener('resize', dismiss);
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('scroll', dismiss, true);
      window.removeEventListener('resize', dismiss);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [isTipOpen]);

  const makeTipHandlers = (id, enabled, label) => {
    if (!enabled) return {};
    return {
      'data-vla-tip': id,
      role: 'button',
      tabIndex: isVisible ? 0 : -1,
      'aria-label': label ? `${label} — inspect technical details` : undefined,
      'aria-describedby': activeTipId === id ? 'vla-active-node-popover' : undefined,
      onPointerEnter: (e) => {
        if (!isVisible || e.pointerType === 'touch') return;
        setTip({ specKey, id, rect: measureAnchorRect(e.currentTarget), pinned: false });
      },
      onPointerLeave: (e) => {
        if (e.pointerType === 'touch') return;
        setTip((prev) => (prev && prev.specKey === specKey && prev.id === id && !prev.pinned ? null : prev));
      },
      onFocus: (e) => {
        if (!isVisible) return;
        setTip({ specKey, id, rect: measureAnchorRect(e.currentTarget), pinned: false });
      },
      onBlur: () => {
        setTip((prev) => (prev && prev.specKey === specKey && prev.id === id && !prev.pinned ? null : prev));
      },
      onClick: (e) => {
        if (!isVisible) return;
        e.stopPropagation();
        const rect = measureAnchorRect(e.currentTarget);
        setTip((prev) =>
          prev && prev.specKey === specKey && prev.id === id && prev.pinned
            ? null
            : { specKey, id, rect, pinned: true }
        );
      },
      onKeyDown: (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const rect = measureAnchorRect(e.currentTarget);
          setTip((prev) =>
            prev && prev.specKey === specKey && prev.id === id && prev.pinned
              ? null
              : { specKey, id, rect, pinned: true }
          );
        }
      },
    };
  };

  const getRect = (id) => {
    if (id === 'cam_main') return spec.compactObs ? SLOT_RECTS.cam_main_compact : SLOT_RECTS.cam_main_tall;
    if (id === 'lang') return spec.compactObs ? SLOT_RECTS.lang_compact : SLOT_RECTS.lang_tall;
    if (id === 'proprio') return spec.compactObs ? SLOT_RECTS.proprio_compact : SLOT_RECTS.proprio_tall;
    return SLOT_RECTS[id];
  };

  const stages = [
    { x: 12, w: 136, label: '1 · OBSERVE' },
    { x: 162, w: 170, label: '2 · ENCODE / REASON' },
    { x: 346, w: 182, label: '3 · ACT / DECODE' },
    { x: 542, w: 134, label: '4 · EXECUTE' },
  ];

  const markerColors = [PAL.sky, PAL.slate, PAL.teal, PAL.amber, PAL.orange, PAL.cobalt, PAL.violet, PAL.rose, PAL.emerald];

  const renderPopover = () => {
    if (!activeTip || !tip || typeof document === 'undefined') return null;
    const { vw, vh } = tip.rect;
    const popW = Math.min(272, vw - 24);
    const anchorX = tip.rect.left + tip.rect.width / 2;
    const left = Math.max(12, Math.min(anchorX - popW / 2, vw - popW - 12));
    const caretLeft = Math.max(14, Math.min(anchorX - left, popW - 14));
    const spaceAbove = tip.rect.top - 72;
    const spaceBelow = vh - tip.rect.bottom - 12;
    const place = spaceAbove >= 150 || spaceAbove >= spaceBelow ? 'top' : 'bottom';
    const gap = 10;
    const top = place === 'top' ? tip.rect.top - gap : tip.rect.bottom + gap;

    return createPortal(
      <div
        id="vla-active-node-popover"
        role="tooltip"
        className={`vla-node-popover is-${place} ${isTipPinned ? 'is-pinned' : ''}`}
        style={{
          left: `${left}px`,
          top: `${top}px`,
          width: `${popW}px`,
          '--tip-accent': activeTip.color,
        }}
      >
        <div className="vla-node-popover-head">
          <div className="vla-node-popover-titles">
            <span className="vla-node-popover-title">{fmtHtml(activeTip.title)}</span>
            {activeTip.mech && (
              <span className="vla-node-popover-mech">{fmtHtml(activeTip.mech)}</span>
            )}
          </div>
          {(activeTip.badge || isTipPinned) && (
            <div className="vla-node-popover-actions">
              {activeTip.badge && (
                <span className="vla-node-popover-badge">{activeTip.badge}</span>
              )}
              {isTipPinned && (
                <button
                  type="button"
                  className="vla-node-popover-close"
                  aria-label="Close block details"
                  onClick={() => setTip(null)}
                >
                  ×
                </button>
              )}
            </div>
          )}
        </div>
        <p className="vla-node-popover-body">{fmtHtml(activeTip.detail)}</p>
        {activeTip.specs && activeTip.specs.length > 0 && (
          <div className="vla-node-popover-specs">
            {activeTip.specs.map((item) => (
              <span key={item} className="vla-node-popover-spec">
                {fmtHtml(item)}
              </span>
            ))}
          </div>
        )}
        <svg
          width="14"
          height="8"
          viewBox="0 0 14 8"
          aria-hidden="true"
          className="vla-node-popover-caret"
          style={{ left: `${caretLeft}px` }}
        >
          {place === 'top' ? (
            <>
              <polygon points="0,0 14,0 7,7.5" fill="var(--bg-elevated)" />
              <polyline
                points="0.6,0 7,6.8 13.4,0"
                fill="none"
                stroke={activeTip.color}
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </>
          ) : (
            <>
              <polygon points="0,8 14,8 7,0.5" fill="var(--bg-elevated)" />
              <polyline
                points="0.6,8 7,1.2 13.4,8"
                fill="none"
                stroke={activeTip.color}
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </>
          )}
        </svg>
      </div>,
      document.body
    );
  };

  return (
    <>
      <svg
        viewBox="0 0 688 346"
        className="vla-arch-svg"
        role="img"
        aria-label={`${spec.title} architecture diagram using the red mug running example`}
      >
      <defs>
        {markerColors.map((col, idx) => (
          <marker
            key={col}
            id={`vla-m-${idx}`}
            viewBox="0 0 10 10"
            refX="7.5"
            refY="5"
            markerWidth="5.2"
            markerHeight="5.2"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={col} />
          </marker>
        ))}
      </defs>

      {/* Subtle 4-stage shared blueprint guide bands */}
      {stages.map((st, idx) => (
        <g key={st.label}>
          <rect
            x={st.x}
            y={8}
            width={st.w}
            height={268}
            rx="4"
            fill="var(--bg-subtle)"
            fillOpacity={idx % 2 === 0 ? 0.52 : 0.32}
            stroke="var(--border)"
            strokeWidth="0.8"
          />
          <text
            x={st.x + st.w / 2}
            y={24}
            textAnchor="middle"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '8.5px',
              fontWeight: 700,
              letterSpacing: '0.06em',
              fill: 'var(--text-subtle)',
            }}
          >
            {st.label}
          </text>
        </g>
      ))}

      {/* Connecting wires with gentle animated signal flow */}
      <g>
        {spec.wires.map((w, i) => {
          const mIdx = Math.max(0, markerColors.indexOf(w.color));
          return (
            <g key={`${w.d}-${i}`} className="vla-wire-fade">
              <path
                d={w.d}
                fill="none"
                stroke={w.color}
                strokeWidth="1.55"
                strokeDasharray={w.dashed ? '4 3' : 'none'}
                strokeOpacity={w.dashed ? 0.85 : 0.82}
                markerEnd={`url(#vla-m-${mIdx})`}
                className={w.dashed ? '' : 'vla-wire-solid'}
              />
              {w.label && (
                <g transform={`translate(${w.lx || 340}, ${w.ly || 100})`}>
                  <rect
                    x={-Math.max(16, w.label.length * 2.9 + 5)}
                    y={-7}
                    width={Math.max(32, w.label.length * 5.8 + 10)}
                    height={13}
                    rx="2.5"
                    fill="var(--bg-elevated)"
                    stroke={w.color}
                    strokeWidth="0.85"
                  />
                  <text
                    x={0}
                    y={2.5}
                    textAnchor="middle"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '7.4px',
                      fontWeight: 700,
                      fill: w.color,
                    }}
                  >
                    {w.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </g>

      {/* Persistent morphing architectural nodes */}
      {NODE_IDS.map((id) => {
        const node = spec.nodes[id];
        const r = getRect(id);
        const visible = Boolean(node);
        const color = node ? node.color : PAL.slate;
        const isMuted = Boolean(node && node.muted);
        const isHighlight = Boolean(node && node.highlight);
        const isCompactScene = Boolean(node && node.scene && spec.compactObs);
        const isTallScene = Boolean(node && node.scene && !spec.compactObs);
        const hasDetail = Boolean(visible && node.detail);
        const isHovered = activeTipId === id;

        return (
          <g
            key={id}
            className={`vla-morph-node ${hasDetail ? 'is-inspectable' : ''} ${isHovered ? 'is-hovered' : ''}`}
            style={{
              transform: `translate(${r.x}px, ${r.y}px)`,
              opacity: visible ? (isMuted && !isHovered ? 0.56 : 1) : 0,
              pointerEvents: visible ? 'auto' : 'none',
            }}
            {...makeTipHandlers(id, hasDetail, node ? node.title : '')}
          >
            {/* Soft highlight halo when a node differs from the paradigm overview or is hovered */}
            {(isHighlight || isHovered) && (
              <rect
                x={isHovered ? -3 : -2.5}
                y={isHovered ? -3 : -2.5}
                width={r.w + (isHovered ? 6 : 5)}
                height={r.h + (isHovered ? 6 : 5)}
                rx="6"
                fill="none"
                stroke={isMuted ? PAL.slate : color}
                strokeOpacity={isHovered ? 0.42 : 0.32}
                strokeWidth={isHovered ? 3.5 : 2.5}
              />
            )}
            <rect
              x={0}
              y={0}
              width={r.w}
              height={r.h}
              rx="4"
              fill="var(--bg-elevated)"
              stroke={isMuted && !isHovered ? 'var(--border-strong)' : color}
              strokeWidth={isHovered ? 2.1 : isHighlight ? 1.8 : 1.2}
              strokeDasharray={node && node.dashed ? '4 2.5' : 'none'}
              className="vla-morph-rect"
            />
            {/* Top accent hairline bar */}
            <rect
              x={0}
              y={0}
              width={r.w}
              height={3}
              rx="1.5"
              fill={isMuted ? 'var(--border-strong)' : color}
            />

            {/* Optional miniature red-mug scene */}
            {isTallScene && <MiniMugScene compact={false} />}
            {isCompactScene && <MiniMugScene compact={true} />}

            {/* Node labels */}
            {node && (
              isTallScene ? (
                <g>
                  <text x={r.w / 2} y={67} textAnchor="middle" className="vla-node-title">
                    {fmtSvg(node.title)}
                  </text>
                  <text x={r.w / 2} y={79} textAnchor="middle" className="vla-node-sub">
                    {fmtSvg(node.sub)}
                  </text>
                </g>
              ) : isCompactScene ? (
                <g>
                  <text x={44} y={28} textAnchor="start" className="vla-node-title-sm">
                    {fmtSvg(node.title)}
                  </text>
                  <text x={44} y={40} textAnchor="start" className="vla-node-sub-sm">
                    {fmtSvg(node.sub)}
                  </text>
                </g>
              ) : (
                <g>
                  <text
                    x={r.w / 2}
                    y={node.sub2 ? r.h / 2 - 11 : r.h / 2 - 3}
                    textAnchor="middle"
                    className="vla-node-title"
                  >
                    {fmtSvg(node.title)}
                  </text>
                  <text
                    x={r.w / 2}
                    y={node.sub2 ? r.h / 2 + 4 : r.h / 2 + 12}
                    textAnchor="middle"
                    className="vla-node-sub"
                  >
                    {fmtSvg(node.sub)}
                  </text>
                  {node.sub2 && (
                    <text x={r.w / 2} y={r.h / 2 + 17} textAnchor="middle" className="vla-node-sub">
                      {fmtSvg(node.sub2)}
                    </text>
                  )}
                </g>
              )
            )}

            {/* Subtle bottom-right dot indicating hover/tap detail popup */}
            {hasDetail && (
              <circle
                cx={r.w - 6.5}
                cy={r.h - 6.5}
                r={isHovered ? 2.4 : 1.8}
                fill={isHovered ? color : 'none'}
                stroke={color}
                strokeWidth="1.05"
                opacity={isHovered ? 1 : isMuted ? 0.45 : 0.65}
                className="vla-tip-dot"
              />
            )}

            {/* Small straddling top-right pill badge (never overlaps title) */}
            {node && node.badge && (
              <g transform={`translate(${r.w - 4}, -1)`}>
                <rect
                  x={-(node.badge.length * 4.5 + 8)}
                  y={-6.5}
                  width={node.badge.length * 4.5 + 8}
                  height={12.5}
                  rx="2.5"
                  fill={isHighlight ? color : 'var(--bg-elevated)'}
                  stroke={color}
                  strokeWidth="0.85"
                />
                <text
                  x={-(node.badge.length * 4.5 + 8) / 2}
                  y={2.5}
                  textAnchor="middle"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '6.9px',
                    fontWeight: 700,
                    fill: isHighlight ? '#ffffff' : color,
                  }}
                >
                  {node.badge}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Stage 4 · Output trajectory card (persistent) */}
      <g
        transform="translate(548, 40)"
        className={`vla-static-node ${spec.outputDetail ? 'is-inspectable' : ''} ${activeTipId === 'output' ? 'is-hovered' : ''}`}
        {...makeTipHandlers('output', Boolean(spec.outputDetail), spec.outputTitle)}
      >
        {activeTipId === 'output' && (
          <rect
            x={-3}
            y={-3}
            width={128}
            height={176}
            rx="6"
            fill="none"
            stroke={spec.accent}
            strokeOpacity="0.42"
            strokeWidth="3.5"
          />
        )}
        <rect
          x={0}
          y={0}
          width={122}
          height={170}
          rx="4"
          fill="var(--bg-elevated)"
          stroke={spec.accent}
          strokeWidth={activeTipId === 'output' ? 2.1 : 1.5}
          className="vla-morph-rect"
        />
        <rect x={0} y={0} width={122} height={3} rx="1.5" fill={spec.accent} />
        <text x={61} y={20} textAnchor="middle" className="vla-node-title">
          {spec.outputTitle}
        </text>
        <text x={61} y={33} textAnchor="middle" className="vla-node-sub">
          {fmtSvg(spec.outputSub)}
        </text>
        <OutputTrajectoryGlyph mode={spec.outputMode} accent={spec.accent} />
        <text x={61} y={144} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '7.8px', fill: 'var(--text-muted)' }}>
          Start ● → Mug ■
        </text>
        <text x={61} y={156} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '7.4px', fill: PAL.sky }}>
          (blue bowl obstacle)
        </text>
        {spec.outputDetail && (
          <circle
            cx={115.5}
            cy={163.5}
            r={activeTipId === 'output' ? 2.4 : 1.8}
            fill={activeTipId === 'output' ? spec.accent : 'none'}
            stroke={spec.accent}
            strokeWidth="1.05"
            opacity={activeTipId === 'output' ? 1 : 0.65}
            className="vla-tip-dot"
          />
        )}
      </g>

      {/* Stage 4 · Rate / cost pill */}
      <g
        transform="translate(548, 220)"
        className={`vla-static-node ${spec.clockDetail ? 'is-inspectable' : ''} ${activeTipId === 'clock' ? 'is-hovered' : ''}`}
        {...makeTipHandlers('clock', Boolean(spec.clockDetail), spec.clockTitle)}
      >
        {activeTipId === 'clock' && (
          <rect
            x={-3}
            y={-3}
            width={128}
            height={52}
            rx="6"
            fill="none"
            stroke={spec.accent}
            strokeOpacity="0.42"
            strokeWidth="3.5"
          />
        )}
        <rect
          x={0}
          y={0}
          width={122}
          height={46}
          rx="4"
          fill="var(--bg-elevated)"
          stroke={activeTipId === 'clock' ? spec.accent : 'var(--border-strong)'}
          strokeWidth={activeTipId === 'clock' ? 2 : 1}
          className="vla-morph-rect"
        />
        <text x={61} y={20} textAnchor="middle" className="vla-node-title-sm" style={{ fill: spec.accent }}>
          {fmtSvg(spec.clockTitle)}
        </text>
        <text x={61} y={34} textAnchor="middle" className="vla-node-sub-sm">
          {fmtSvg(spec.clockSub)}
        </text>
        {spec.clockDetail && (
          <circle
            cx={115.5}
            cy={39.5}
            r={activeTipId === 'clock' ? 2.4 : 1.8}
            fill={activeTipId === 'clock' ? spec.accent : 'none'}
            stroke={spec.accent}
            strokeWidth="1.05"
            opacity={activeTipId === 'clock' ? 1 : 0.65}
            className="vla-tip-dot"
          />
        )}
      </g>

      {/* Bottom running-example summary + inline legend strip */}
      <g transform="translate(12, 286)">
        <rect x={0} y={0} width={664} height={50} rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.9" />
        <circle cx={14} cy={17} r={3.5} fill={PAL.rose} />
        <text x={24} y={20} style={{ fontFamily: 'var(--font-mono)', fontSize: '8.5px', fontWeight: 700, fill: 'var(--text)' }}>
          RED MUG:
        </text>
        <text x={78} y={20} style={{ fontFamily: 'var(--font-body)', fontSize: '9.6px', fill: 'var(--text-muted)' }}>
          {fmtSvg(spec.exampleLine)}
        </text>

        {/* Legend row */}
        <line x1={12} y1={37} x2={28} y2={37} stroke={PAL.cobalt} strokeWidth="1.6" />
        <text x={33} y={40} className="vla-legend-txt">Inference flow</text>

        <line x1={114} y1={37} x2={130} y2={37} stroke={PAL.amber} strokeWidth="1.5" strokeDasharray="3.5 2.5" />
        <text x={135} y={40} className="vla-legend-txt">Train / pretrain / async / noise</text>

        <rect x={294} y={31.5} width={26} height={11} rx="2" fill={spec.accent} />
        <text x={307} y={39.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '6.6px', fontWeight: 700, fill: '#ffffff' }}>DIFF</text>
        <text x={325} y={40} className="vla-legend-txt">Differs from base</text>

        <text x={436} y={40} className="vla-legend-txt">↻ = loop</text>

        <circle cx={506} cy={37} r={2.2} fill="none" stroke={spec.accent} strokeWidth="1.15" />
        <text x={513} y={40} className="vla-legend-txt" style={{ fill: 'var(--text-muted)' }}>
          Hover / tap block for details
        </text>
      </g>
    </svg>
    {renderPopover()}
    </>
  );
}

export function SmallVlaTaxonomyChart({ ChartCard }) {
  const { citationMap, openReference } = useBlogCitations();
  const [filterCol, setFilterCol] = useState('all');
  const [hoveredId, setHoveredId] = useState('smolvla');
  /* null when viewing a paradigm's shared overview; model.id when viewing a method */
  const [activeModelId, setActiveModelId] = useState(null);
  const [variantMap, setVariantMap] = useState({
    helix_gemini: 'helix',
    lapa_univla: 'lapa',
  });

  const isFocused = filterCol !== 'all';
  const activeColObj = PARADIGM_COLS.find((c) => c.id === filterCol) || null;
  const colModels = TAXONOMY_MODELS.filter((m) => m.col === filterCol);

  const selectTab = (tabId) => {
    setFilterCol(tabId);
    setActiveModelId(null); // Land on the shared paradigm overview (or Timeline)
  };

  const openMethod = (model) => {
    setFilterCol(model.col);
    setActiveModelId(model.id);
    setHoveredId(model.id);
  };

  /* Resolve which diagram spec is active (either paradigm overview or specific method/variant) */
  const activeModel = TAXONOMY_MODELS.find((m) => m.id === activeModelId) || null;
  const previewModel = TAXONOMY_MODELS.find((m) => m.id === hoveredId) || TAXONOMY_MODELS[8];

  const resolveSpecKey = (model, col) => {
    if (!model) return `overview:${col || 'flow'}`;
    if (model.variants) return variantMap[model.id] || model.variants[0].id;
    return model.id;
  };

  const currentSpecKey = isFocused
    ? resolveSpecKey(activeModel, filterCol)
    : resolveSpecKey(previewModel, previewModel.col);
  const currentSpec = DIAGRAM_SPECS[currentSpecKey] || DIAGRAM_SPECS['overview:flow'];
  const currentCiteKeys = Array.from(
    new Set(
      currentSpec.sources
        .map((s) => URL_TO_CITE_KEY[s.href])
        .filter((k) => Boolean(k && citationMap && citationMap[k]))
    )
  );

  const tabs = [
    { id: 'all', label: 'Timeline' },
    { id: 'visuomotor', label: 'Visuomotor' },
    { id: 'discrete', label: 'Discrete / OFT' },
    { id: 'flow', label: 'Flow VLAs ★' },
    { id: 'frontier', label: 'Dual-Sys / Latent' },
  ];

  const yTicks = [
    { label: '50B+', y: 84 },
    { label: '7B', y: 138 },
    { label: '3B', y: 178 },
    { label: '1B', y: 218 },
    { label: '500M', y: 266 },
    { label: '50M', y: 318 },
  ];

  return (
    <ChartCard
      title="Figure 1 · The Vision-Language-Action Paradigm Map (2023–2026)"
      subtitle={
        isFocused
          ? 'Blocks show high-level functional roles — hover or tap any block to inspect its exact implementation. Click a method on the left to morph the diagram, or Timeline to zoom back out.'
          : 'Select a paradigm tab (or click any column or model card) to slide it left and inspect how it turns “pick up the red mug” into robot motion.'
      }
      takeaway="Every VLA shares the same 4-stage Visuomotor control loop (Observe → Encode → Act → Execute). Industry moved from slow autoregressive discrete bins (RT-2, OpenVLA) to cached-VLM Flow-Matching experts and decoupled Dual-System / Latent-Action stacks."
      tabs={tabs}
      activeTab={filterCol}
      onTabChange={selectTab}
      legend={[
        { label: 'Evaluated in small-vla-bench (5)', color: PAL.cobalt },
        { label: 'Context / Frontier', color: PAL.slate },
        { label: 'Paradigm shift', color: PAL.orange, dashed: true },
      ]}
      readout={
        <div>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              <strong style={{ color: currentSpec.accent }}>
                {isFocused
                  ? activeModel
                    ? activeModel.variants
                      ? activeModel.variants.find((v) => v.id === currentSpecKey)?.label
                      : activeModel.name
                    : `${activeColObj.label} (Overview)`
                  : previewModel.name}
              </strong>{' '}
              {!isFocused && `(${previewModel.sub} · ${previewModel.year})`}
              {isFocused && activeModel && `(${activeModel.sub} · ${activeModel.year})`}
              {' '}
              <InlineCiteGroup
                keys={currentCiteKeys}
                citationMap={citationMap}
                openReference={openReference}
              />
            </span>
            <span className="sci-readout-pill">
              Backbone: <strong>{currentSpec.backboneLabel}</strong>
            </span>
            <span className="sci-readout-pill">
              Action Head: <strong>{fmtHtml(currentSpec.headLabel)}</strong>
            </span>
          </div>
          <div className="sci-readout-region">{fmtHtml(currentSpec.diffSummary)}</div>
          <div className="vla-source-row">
            <span className="vla-source-label">References:</span>
            {currentSpec.sources.map((src) => {
              const citeKey = URL_TO_CITE_KEY[src.href];
              const ref = citeKey && citationMap ? citationMap[citeKey] : null;
              if (ref) {
                return (
                  <a
                    key={ref.key}
                    href={`#ref-${ref.key}`}
                    className="vla-source-link vla-source-btn"
                    title={`Jump to [${ref.num}] ${ref.title}`}
                    onClick={(e) => {
                      e.preventDefault();
                      openReference(ref.key);
                    }}
                  >
                    [{ref.num}] {ref.shortAuthor} ({ref.year}) ↓
                  </a>
                );
              }
              return (
                <a
                  key={src.href}
                  href={src.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vla-source-link vla-source-code"
                >
                  {src.label} ↗
                </a>
              );
            })}
          </div>
        </div>
      }
      footerNote="In Timeline mode, vertical position reflects approximate total parameter scale (log axis) and columns follow evolutionary paradigm progression (2023–2026). Click any card to inspect its architecture diagram and primary source."
    >
      <div className="sci-chart-stage">
        {/* Mobile-only compact model selector bar when a paradigm is focused */}
        {isFocused && activeColObj && (
          <div className="vla-mobile-picker" role="group" aria-label={`Methods in ${activeColObj.label}`}>
            <button
              type="button"
              className={`vla-mobile-pill ${activeModelId === null ? 'is-active' : ''}`}
              onClick={() => setActiveModelId(null)}
            >
              ✦ Overview
            </button>
            {colModels.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`vla-mobile-pill ${activeModelId === m.id ? 'is-active' : ''}`}
                onClick={() => setActiveModelId(m.id)}
              >
                {m.name}
              </button>
            ))}
          </div>
        )}

        <div className={`vla-fig1-shell ${isFocused ? 'is-focused' : ''}`}>
          {/* Desktop Timeline SVG (viewBox 900 × 412) — selected lane smoothly glides left */}
          <svg
            viewBox="0 0 900 412"
            className="sci-chart-svg vla-timeline-svg"
            role="img"
            aria-label="Vision-Language-Action Timeline across Visuomotor, Discrete, Flow-Matching, and Dual-System paradigms"
          >
            <defs>
              <marker id="vla-tax-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={PAL.orange} />
              </marker>
              <marker id="vla-tax-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={PAL.cobalt} />
              </marker>
            </defs>

            {/* Horizontal parameter-scale gridlines & Y ticks (fade out when lane slides to x=8) */}
            <g className="vla-fade-layer" style={{ opacity: isFocused ? 0 : 1, pointerEvents: 'none' }}>
              {yTicks.map((t) => (
                <g key={t.label}>
                  <line x1={60} y1={t.y} x2={884} y2={t.y} className="sci-grid-line" strokeDasharray="2 4" opacity={0.55} />
                  <text x={52} y={t.y + 3.5} textAnchor="end" className="sci-axis-tick">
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

              {/* Subtle bottom timeline progression bar */}
              <line x1={64} y1={372} x2={884} y2={372} stroke="var(--border-strong)" strokeWidth="1.2" />
              {PARADIGM_COLS.map((c) => (
                <g key={`yr-${c.id}`} transform={`translate(${c.x0 + c.w / 2}, 372)`}>
                  <circle cx={0} cy={0} r={3} fill={c.color} />
                  <text x={0} y={16} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fontWeight: 600, fill: 'var(--text-muted)' }}>
                    {c.years}
                  </text>
                </g>
              ))}
              <text x={474} y={403} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fill: 'var(--text-subtle)', letterSpacing: '0.06em' }}>
                PARADIGM PROGRESSION · CLICK ANY COLUMN OR MODEL TO INSPECT
              </text>
            </g>

            {/* 4 Paradigm lanes (each translates smoothly to x = 8 when selected!) */}
            {PARADIGM_COLS.map((c) => {
              const isSelectedCol = filterCol === c.id;
              const isHiddenCol = isFocused && !isSelectedCol;
              const isFlow = c.id === 'flow';
              const dx = isSelectedCol ? 8 - c.x0 : isHiddenCol ? (c.x0 < (activeColObj ? activeColObj.x0 : 0) ? -28 : 28) : 0;
              const laneModels = TAXONOMY_MODELS.filter((m) => m.col === c.id);
              const laneW = isSelectedCol ? 186 : c.w;

              return (
                <g
                  key={c.id}
                  className="vla-lane-group"
                  style={{
                    transform: `translateX(${dx}px)`,
                    opacity: isHiddenCol ? 0 : 1,
                    pointerEvents: isHiddenCol ? 'none' : 'auto',
                  }}
                >
                  <rect
                    x={c.x0}
                    y={12}
                    width={laneW}
                    height={isSelectedCol ? 386 : 340}
                    rx="5"
                    fill={isFlow || isSelectedCol ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                    fillOpacity={isSelectedCol ? 0.45 : isFlow ? 0.5 : 0.65}
                    stroke={isSelectedCol ? c.color : isFlow ? PAL.cobalt : 'var(--border)'}
                    strokeOpacity={isSelectedCol ? 0.65 : isFlow ? 0.45 : 0.9}
                    strokeWidth={isSelectedCol ? 1.4 : isFlow ? 1.2 : 1}
                    className="vla-morph-rect"
                    onClick={() => {
                      if (!isFocused) selectTab(c.id);
                    }}
                    style={{ cursor: isFocused ? 'default' : 'pointer' }}
                  />

                  {/* Lane header */}
                  <g
                    onClick={() => selectTab(c.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <text
                      x={c.x0 + laneW / 2}
                      y={31}
                      textAnchor="middle"
                      className="sci-group-kicker"
                      style={{ fill: isSelectedCol || isFlow ? c.color : 'var(--text)' }}
                    >
                      {c.label}
                    </text>
                    <text
                      x={c.x0 + laneW / 2}
                      y={45}
                      textAnchor="middle"
                      style={{ fontFamily: 'var(--font-mono)', fontSize: '8.8px', fill: 'var(--text-subtle)' }}
                    >
                      {c.sub}
                    </text>
                  </g>

                  {/* Paradigm Overview button (visible when this lane is shifted left) */}
                  <g
                    className="vla-fade-layer"
                    transform={`translate(${c.x0 + laneW / 2}, 78)`}
                    style={{
                      opacity: isSelectedCol ? 1 : 0,
                      pointerEvents: isSelectedCol ? 'auto' : 'none',
                      cursor: 'pointer',
                    }}
                    onClick={() => setActiveModelId(null)}
                  >
                    <rect
                      x={-78}
                      y={-18}
                      width={156}
                      height={36}
                      rx="4"
                      fill={isSelectedCol && activeModelId === null ? c.color : 'var(--bg-elevated)'}
                      stroke={c.color}
                      strokeWidth={isSelectedCol && activeModelId === null ? 2 : 1.1}
                    />
                    <text
                      x={0}
                      y={-2}
                      textAnchor="middle"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '10.6px',
                        fontWeight: 700,
                        fill: isSelectedCol && activeModelId === null ? '#ffffff' : 'var(--text)',
                      }}
                    >
                      ✦ Paradigm Overview
                    </text>
                    <text
                      x={0}
                      y={10.5}
                      textAnchor="middle"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '8.2px',
                        fill: isSelectedCol && activeModelId === null ? 'rgba(255,255,255,0.9)' : 'var(--text-muted)',
                      }}
                    >
                      {c.id === 'visuomotor' ? 'Global base loop' : 'Common blueprint'}
                    </text>
                  </g>

                  {/* Subtle divider label inside focused rail */}
                  <text
                    x={c.x0 + laneW / 2}
                    y={114}
                    textAnchor="middle"
                    className="vla-fade-layer"
                    style={{
                      opacity: isSelectedCol ? 0.9 : 0,
                      fontFamily: 'var(--font-mono)',
                      fontSize: '7.8px',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      fill: 'var(--text-subtle)',
                      pointerEvents: 'none',
                    }}
                  >
                    CLICK METHOD TO MORPH
                  </text>

                  {/* Model cards inside this lane */}
                  {laneModels.map((m) => {
                    const boxW = isSelectedCol ? 156 : m.name.length > 14 ? 150 : m.evaluated ? 138 : 126;
                    const boxH = 40;
                    const targetY = isSelectedCol ? 142 + m.stackIdx * 54 : m.y;
                    const isSel = isSelectedCol ? activeModelId === m.id : hoveredId === m.id;

                    return (
                      <g
                        key={m.id}
                        className="vla-model-node"
                        style={{
                          transform: `translate(${c.x0 + laneW / 2}px, ${targetY}px)`,
                          cursor: 'pointer',
                        }}
                        onMouseEnter={() => {
                          if (!isFocused) setHoveredId(m.id);
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          openMethod(m);
                        }}
                      >
                        {m.evaluated && (
                          <rect
                            x={-boxW / 2 - 3}
                            y={-boxH / 2 - 3}
                            width={boxW + 6}
                            height={boxH + 6}
                            rx="5"
                            fill="none"
                            stroke={m.color}
                            strokeWidth={isSel ? 1.9 : 1.1}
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
                          strokeWidth={isSel ? 2.1 : 1.15}
                        />
                        <rect x={-boxW / 2} y={-boxH / 2} width={4.5} height={boxH} rx="2" fill={m.color} />
                        <text
                          x={-boxW / 2 + 12}
                          y={-3}
                          style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: m.name.length > 16 && !isSelectedCol ? '10.6px' : '11.2px',
                            fontWeight: 700,
                            fill: 'var(--text)',
                          }}
                        >
                          {m.name}
                        </text>
                        <text
                          x={-boxW / 2 + 12}
                          y={11.5}
                          style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fill: 'var(--text-muted)' }}
                        >
                          {m.sub} · {m.year}
                        </text>
                        {m.evaluated && (
                          <g transform={`translate(${boxW / 2 - 15}, ${-boxH / 2 + 10})`}>
                            <rect x={-11} y={-6.5} width={22} height={12.5} rx="2.5" fill={m.color} />
                            <text x={0} y={2.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '7.4px', fontWeight: 700, fill: '#ffffff' }}>
                              EVAL
                            </text>
                          </g>
                        )}
                        {m.variants && (
                          <g transform={`translate(${boxW / 2 - 12}, ${boxH / 2 - 10})`}>
                            <rect x={-8} y={-6} width={16} height={11} rx="2" fill="var(--bg-subtle)" stroke={m.color} strokeWidth="0.8" />
                            <text x={0} y={2} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '7px', fontWeight: 700, fill: m.color }}>
                              ×2
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}

                  {/* Back to Timeline button at bottom of focused rail */}
                  <g
                    className="vla-fade-layer"
                    transform={`translate(${c.x0 + laneW / 2}, 372)`}
                    style={{
                      opacity: isSelectedCol ? 1 : 0,
                      pointerEvents: isSelectedCol ? 'auto' : 'none',
                      cursor: 'pointer',
                    }}
                    onClick={() => selectTab('all')}
                  >
                    <rect x={-78} y={-13} width={156} height={26} rx="3.5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1" />
                    <text x={0} y={3.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 600, fill: 'var(--text-muted)' }}>
                      ← Back to Timeline
                    </text>
                  </g>
                </g>
              );
            })}

            {/* Evolutionary transition arrows (Timeline mode only) */}
            <g className="vla-fade-layer" style={{ opacity: isFocused ? 0 : 0.88, pointerEvents: 'none' }}>
              {/* OpenVLA -> OpenVLA-OFT */}
              <path d="M 366 158 L 366 170" fill="none" stroke={PAL.orange} strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#vla-tax-arrow)" />
              {/* pi0-FAST -> pi0.5 (training supervision) */}
              <path d="M 429 240 Q 470 198 504 142" fill="none" stroke={PAL.orange} strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#vla-tax-arrow)" />
              <rect x={442} y={182} width={58} height={14.5} rx="2.5" fill="var(--bg-elevated)" stroke={PAL.orange} strokeWidth="0.8" />
              <text x={471} y={192} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '7.8px', fill: PAL.orange, fontWeight: 700 }}>
                FAST train
              </text>
              {/* Diffusion -> SmolVLA */}
              <path d="M 228 264 Q 368 292 504 292" fill="none" stroke={PAL.cobalt} strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#vla-tax-arrow-blue)" />
              <rect x={286} y={292} width={160} height={15} rx="2.5" fill="var(--bg-elevated)" stroke={PAL.cobalt} strokeOpacity="0.5" strokeWidth="0.8" />
              <text x={366} y={302.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '7.8px', fill: PAL.cobalt, fontWeight: 600 }}>
                continuous chunks + VLM priors
              </text>
              {/* pi0.5 -> GR00T */}
              <path d="M 645 134 Q 682 126 720 122" fill="none" stroke={PAL.cobalt} strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#vla-tax-arrow-blue)" />
            </g>
          </svg>

          {/* Morphing Architecture Diagram Panel (overlays right 77% on desktop; full-width below on mobile) */}
          <div
            className={`vla-diagram-panel ${isFocused ? 'is-visible' : ''}`}
            aria-hidden={!isFocused}
          >
            <div className="vla-diagram-head">
              <div className="vla-diagram-title-group">
                <span
                  className="vla-diagram-badge"
                  style={{
                    color: currentSpec.accent,
                    borderColor: currentSpec.accent,
                  }}
                >
                  {currentSpec.kind}
                </span>
                <span className="vla-diagram-title">{currentSpec.title}</span>
                {activeModel && (
                  <InlineCiteGroup
                    keys={currentCiteKeys}
                    citationMap={citationMap}
                    openReference={openReference}
                    className="vla-head-cites"
                  />
                )}
              </div>

              <div className="vla-diagram-controls">
                {activeModel && activeModel.variants && (
                  <div className="vla-variant-toggle" role="group" aria-label="Architecture variant">
                    {activeModel.variants.map((v) => {
                      const active = (variantMap[activeModel.id] || activeModel.variants[0].id) === v.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          className={`vla-variant-btn ${active ? 'is-active' : ''}`}
                          onClick={() =>
                            setVariantMap((prev) => ({ ...prev, [activeModel.id]: v.id }))
                          }
                        >
                          {v.label}
                        </button>
                      );
                    })}
                  </div>
                )}
                {activeModel && (
                  <button
                    type="button"
                    className="vla-reset-btn"
                    onClick={() => setActiveModelId(null)}
                    title="Compare with the common paradigm blueprint"
                  >
                    Compare Base
                  </button>
                )}
              </div>
            </div>

            <div className="vla-mobile-swipe-hint">← swipe diagram horizontally to inspect all 4 stages →</div>
            <div className="vla-arch-scroll">
              <ParadigmArchitectureSvg spec={currentSpec} specKey={currentSpecKey} isVisible={isFocused} />
            </div>
          </div>
        </div>
      </div>
    </ChartCard>
  );
}
