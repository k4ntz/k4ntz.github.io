'use client';

import React, { useState } from 'react';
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
    sub: '~80M',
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
    sub: '~50M',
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
    sub: '~3.0B',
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
    outputSub: 'a₁ … a_K (1 task)',
    clockTitle: 'Single-Task Loop',
    clockSub: 'No VLM · 50–80M',
    exampleLine:
      'Universal 4-stage loop: pixels + joints → compact encoder → action chunk → robot. No language input.',
    diffSummary:
      'This is the shared foundation for every VLA. Paradigms 2–4 keep these same 4 stages and upgrade stage 2 (add a pretrained VLM) and stage 3 (how actions are decoded).',
    roleLabel: 'Base Paradigm · 4 Universal Stages',
    backboneLabel: 'Small CNN + Proprio (no VLM)',
    headLabel: 'Chunk Decoder (CVAE or Diffusion)',
    nodes: {
      cam_main: { title: 'RGB Camera', sub: 'Tabletop frame', color: PAL.sky, badge: 'SHARED', scene: true },
      lang: { title: 'No Language', sub: 'Fixed to 1 task', color: PAL.slate, muted: true, badge: 'ABSENT' },
      proprio: { title: 'Robot State q', sub: 'Joint angles / EEF', color: PAL.slate, badge: 'SHARED' },
      enc_vis: { title: 'Vision Encoder', sub: 'Compact CNN (ResNet)', color: PAL.sky },
      backbone: { title: 'Feature Fusion', sub: 'Visual + joint state', sub2: 'Trained from scratch', color: PAL.slate },
      head: { title: 'Policy Head', sub: 'Predicts K-step chunk', sub2: 'Compounds less error', color: PAL.teal },
      noise: { title: 'Latent / Noise', sub: 'Handles multimodal', sub2: 'human demos', color: PAL.slate, dashed: true },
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
    outputSub: 'K steps + temp. ens.',
    clockTitle: '1 Forward Pass',
    clockSub: 'L₁ + β·D_KL · z = 0',
    exampleLine:
      'ResNet-18 map + z = 0 runs once through the decoder to emit K steps; can blur 2 equal paths.',
    diffSummary:
      'Differs from Diffusion Policy in principle: deterministic single-pass CVAE Transformer. A bidirectional CVAE encoder absorbs demo variance into z during training only, then is dropped (z = 0) at test time.',
    roleLabel: 'Standard non-VLA baseline (~50M)',
    backboneLabel: 'ResNet-18 + 2D sinusoidal pos. emb.',
    headLabel: '4L Enc + 7L Cross-Attn Dec (CVAE)',
    nodes: {
      cam_main: { title: 'RGB Camera', sub: 'Image(s) per step', color: PAL.sky, scene: true },
      lang: { title: 'No Language', sub: 'Single-task policy', color: PAL.slate, muted: true },
      proprio: { title: 'Robot State q', sub: 'Linear projection', color: PAL.slate },
      enc_vis: { title: 'ResNet-18 Map', sub: '+ 2D pos. embeddings', color: PAL.sky, badge: 'DIFF', highlight: true },
      backbone: { title: 'Transformer Enc', sub: '4 layers · fuses', sub2: 'patches, q, and z', color: PAL.slate },
      aux_mod: { title: 'CVAE Encoder', sub: 'q(z | a, q) → 32-D z', sub2: 'Dropped at test time', color: PAL.amber, dashed: true, badge: 'TRAIN' },
      bridge: { title: 'K Query Tokens', sub: 'Learned pos. slots', color: PAL.slate },
      head: { title: 'Transformer Dec', sub: '7L cross-attention', sub2: 'Single-pass L₁ head', color: PAL.slate, badge: 'DIFF', highlight: true },
      noise: { title: 'Latent Style z', sub: 'Fixed to z = 0 at test', sub2: 'Fast, unimodal prior', color: PAL.amber, badge: 'TEST=0' },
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
    title: 'Diffusion Policy · Conditional 1D U-Net',
    kind: 'METHOD',
    accent: PAL.teal,
    col: 'visuomotor',
    compactObs: false,
    outputMode: 'diffusion',
    outputTitle: 'Sharp Mode Arc',
    outputSub: 'Left OR right (no avg)',
    clockTitle: 'Iterative DDPM/DDIM',
    clockSub: 'Horizon 16 · exec 8',
    exampleLine:
      'SpatialSoftmax extracts 2D keypoints; FiLM-conditioned 1D U-Net iteratively denoises one sharp arc.',
    diffSummary:
      'Differs from ACT in principle: replaces one-shot regression with iterative denoising (predicting ε_θ) inside a 1D U-Net conditioned via FiLM. Avoids averaging conflicting left/right paths around the bowl.',
    roleLabel: 'Standard generative baseline (~80M)',
    backboneLabel: 'ResNet-18 + SpatialSoftmax keypoints',
    headLabel: '1D Conditional U-Net (DDPM/DDIM)',
    nodes: {
      cam_main: { title: 'RGB Camera', sub: 'Obs. window frames', color: PAL.sky, scene: true },
      lang: { title: 'No Language', sub: 'Single-task policy', color: PAL.slate, muted: true },
      proprio: { title: 'Robot State q', sub: 'Stacked with obs.', color: PAL.slate },
      enc_vis: { title: 'SpatialSoftmax', sub: 'ResNet → 2D keypoints', color: PAL.teal, badge: 'DIFF', highlight: true },
      backbone: { title: 'Flat global_cond', sub: 'Concat keypoints + q', sub2: 'No transformer trunk', color: PAL.teal },
      bridge: { title: 'FiLM Modulation', sub: 'Scale γ, shift β / blk', color: PAL.teal, badge: 'DIFF', highlight: true },
      head: { title: '1D Cond. U-Net', sub: 'Predicts noise ε_θ', sub2: '↻ K curved denoise steps', color: PAL.teal, badge: 'LOOP ↻', highlight: true },
      noise: { title: 'Noisy Chunk x_K', sub: 'Gaussian + step emb k', sub2: 'Stochastic commit', color: PAL.orange, dashed: true },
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
    outputSub: '[142] [089] [201] …',
    clockTitle: 'Single VLM Trunk',
    clockSub: 'No separate expert',
    exampleLine:
      'Adds a pretrained VLM so “pick up red mug” maps directly to discrete action tokens inside the LLM.',
    diffSummary:
      'Upgrade over Visuomotor base: adds natural-language input and replaces the tiny CNN fusion with a web-pretrained VLM. Actions become tokens in the VLM itself — either emitted 1-by-1 (RT-2, OpenVLA, FAST) or in parallel (OFT).',
    roleLabel: 'Paradigm 2 · Unified VLM-as-Policy',
    backboneLabel: 'Pretrained Vision-Language Model',
    headLabel: 'LLM Output Vocab (or Parallel MLP)',
    nodes: {
      cam_main: { title: 'RGB Camera', sub: 'Patch grid tokens', color: PAL.sky, scene: true },
      lang: { title: '“pick up red mug”', sub: 'Text prompt tokens', color: PAL.amber, badge: 'NEW', highlight: true },
      proprio: { title: 'State q (opt.)', sub: 'Omitted in RT-2/OVLA', color: PAL.slate, muted: true },
      enc_vis: { title: 'Pretrained ViT', sub: 'Aligned to LLM space', color: PAL.sky },
      backbone: { title: 'Pretrained VLM', sub: 'Web semantic priors', sub2: 'Processes img + text', color: PAL.amber, badge: 'NEW', highlight: true },
      bridge: { title: 'Causal Mask', sub: 'Next-token prediction', color: PAL.amber },
      head: { title: 'AR Token Loop', sub: '1 token / LLM pass', sub2: '↻ Slow (~1–5 Hz)', color: PAL.orange, badge: 'LOOP ↻' },
      noise: { title: 'Action Tokenizer', sub: 'Bins or DCT+BPE', sub2: 'Reuses LLM vocab', color: PAL.amber },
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
    outputTitle: '1-Step Action Δa₁',
    outputSub: '8 tokens: term+6D+grip',
    clockTitle: '↻ 1–3 Hz (55B)',
    clockSub: 'No chunking · 8 passes',
    exampleLine:
      'Co-fine-tuned PaLI-X outputs “1 128 91 241…” one text token per pass — 1 tiny step toward the mug.',
    diffSummary:
      'Defines the original AR VLA recipe: single ViT encoder + PaLI-X/PaLM-E co-fine-tuned jointly on web VQA and robot data. Emits 8 uniform-binned integers per step as plain text strings (no proprioception, no chunking).',
    roleLabel: 'Pioneering VLA · Co-fine-tuned (55B)',
    backboneLabel: 'PaLI-X (55B) or PaLM-E (12B)',
    headLabel: '256 uniform bins → text string tokens',
    nodes: {
      cam_main: { title: 'RGB Camera', sub: 'Single third-person', color: PAL.sky, scene: true },
      lang: { title: '“pick up red mug”', sub: 'Prompt + web VQA', color: PAL.amber },
      proprio: { title: 'No Proprio q', sub: 'Omitted from input', color: PAL.slate, muted: true },
      enc_vis: { title: 'Single ViT', sub: 'PaLI-X / PaLM-E ViT', color: PAL.sky },
      backbone: { title: 'PaLI-X / PaLM-E', sub: 'Up to 55B params', sub2: 'Same weights for web', color: PAL.amber },
      aux_mod: { title: 'Web Co-Fine-Tune', sub: 'VQA + captioning', sub2: 'Preserves semantics', color: PAL.amber, dashed: true, badge: 'TRAIN', highlight: true },
      bridge: { title: 'Causal AR Mask', sub: 'Constrained to bins', color: PAL.amber },
      head: { title: 'Text Token Decode', sub: '“1 128 91 241…”', sub2: '↻ 8 sequential passes', color: PAL.orange, badge: 'LOOP ↻' },
      noise: { title: '256 Uniform Bins', sub: 'Equal-width per DoF', sub2: '0…255 / rare tokens', color: PAL.amber },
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
    outputTitle: '1-Step Action Δa₁',
    outputSub: '7-DoF (no chunking)',
    clockTitle: '↻ ~3–5 Hz (7B)',
    clockSub: 'Same AR loop as RT-2',
    exampleLine:
      'Same 1-by-1 AR loop as RT-2, but fuses SigLIP (semantics) + DINOv2 (geometry) with quantile bins.',
    diffSummary:
      'Same AR decoding principle as RT-2 (no structural change to the loop), with 2 architectural upgrades: (1) fused dual vision encoders (SigLIP + DINOv2) via MLP projector into Llama-2 7B; (2) 1st–99th percentile quantile bins overwriting the 256 least-used Llama-2 tokens.',
    roleLabel: 'Open-weight 7B baseline (970k demos)',
    backboneLabel: 'Prismatic (SigLIP + DINOv2 + Llama-2)',
    headLabel: '256 quantile bins (1st–99th pct, AR)',
    nodes: {
      cam_main: { title: 'RGB Camera', sub: '224×224 single view', color: PAL.sky, scene: true },
      lang: { title: '“pick up red mug”', sub: 'Llama-2 BPE prompt', color: PAL.amber },
      proprio: { title: 'No Proprio q', sub: 'Omitted in base 7B', color: PAL.slate, muted: true },
      enc_vis: { title: 'SigLIP + DINOv2', sub: 'Channel-concat + MLP', color: PAL.sky, badge: 'DIFF', highlight: true },
      backbone: { title: 'Llama-2 (7B)', sub: 'Open-weight Prismatic', sub2: '970k Open-X demos', color: PAL.amber },
      bridge: { title: 'Causal AR Mask', sub: 'Same loop as RT-2', color: PAL.slate, badge: 'SAME' },
      head: { title: 'AR Token Decode', sub: '7 tokens / control step', sub2: '↻ ~3–5 Hz cap', color: PAL.orange, badge: 'LOOP ↻' },
      noise: { title: 'Quantile 256 Bins', sub: '1st–99th pct clipped', sub2: 'Least-used vocab IDs', color: PAL.amber, badge: 'DIFF', highlight: true },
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
    title: 'OpenVLA-OFT · Parallel Bidirectional L₁',
    kind: 'METHOD',
    accent: PAL.orange,
    col: 'discrete',
    compactObs: true,
    outputMode: 'parallel_l1',
    outputTitle: 'Continuous Chunk',
    outputSub: 'All K×D in 1 pass',
    clockTitle: '1 Pass (~26× faster)',
    clockSub: 'No bins · no AR loop',
    exampleLine:
      'Drops AR loop & binning: empty [□] slots pass once with bidirectional attn → MLP outputs K steps.',
    diffSummary:
      'Major structural shift from OpenVLA: swaps causal AR decoding for parallel decoding of empty [□] action placeholders under bidirectional attention, replaces 256-bin tokens with a continuous L₁ MLP head, adds wrist cam + proprio MLP, and optionally uses FiLM (language → vision).',
    roleLabel: 'Active fine-tuning recipe (~26× speedup)',
    backboneLabel: 'OpenVLA-7B + Proprio MLP + FiLM',
    headLabel: 'Parallel BiDi MLP (continuous L₁)',
    nodes: {
      cam_main: { title: 'Main Camera', sub: 'SigLIP + DINOv2', color: PAL.sky, scene: true },
      cam_aux: { title: 'Wrist Camera', sub: 'Multi-view support', color: PAL.sky, badge: 'NEW', highlight: true },
      lang: { title: '“pick up red mug”', sub: 'Also drives FiLM', color: PAL.amber },
      proprio: { title: 'Robot State q', sub: 'Projected via MLP', color: PAL.teal, badge: 'NEW', highlight: true },
      enc_vis: { title: 'SigLIP + DINOv2', sub: 'Modulated by FiLM', color: PAL.sky },
      backbone: { title: 'Llama-2 (7B)', sub: 'Single forward pass', sub2: 'Same weights + LoRA', color: PAL.orange },
      aux_mod: { title: 'FiLM (OFT+ opt.)', sub: 'Language → vision', sub2: 'Sharper grounding', color: PAL.amber, dashed: true, badge: 'NEW', highlight: true },
      bridge: { title: 'Bidirectional Mask', sub: 'Replaces causal AR!', color: PAL.orange, badge: 'DIFF', highlight: true },
      head: { title: 'Continuous MLP', sub: 'Maps hidden → floats', sub2: 'L₁ regression loss', color: PAL.orange, badge: '1 PASS', highlight: true },
      noise: { title: 'Empty [□]×K Slots', sub: 'Zero placeholder embs', sub2: 'Decoded in parallel', color: PAL.teal, badge: 'DIFF', highlight: true },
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
    outputSub: 'Smooth via IDCT',
    clockTitle: 'AR (Compressed)',
    clockSub: '5× faster to train',
    exampleLine:
      'Compresses an entire smooth mug-reach curve into DCT cosine frequencies + BPE tokens, then IDCT.',
    diffSummary:
      'Differs from RT-2/OpenVLA in the action representation: keeps causal AR decoding inside PaliGemma-3B, but applies Discrete Cosine Transform (DCT) + BPE across a full multi-step chunk — removing high-frequency redundancy and recovering smooth trajectories via inverse DCT.',
    roleLabel: 'Now trains VLM trunks (e.g. inside π₀.₅)',
    backboneLabel: 'PaliGemma-3B (SigLIP + Gemma-2B)',
    headLabel: 'AR over DCT+BPE → Inv-BPE + IDCT',
    nodes: {
      cam_main: { title: 'RGB Camera', sub: 'SigLIP 224² patches', color: PAL.sky, scene: true },
      lang: { title: '“pick up red mug”', sub: 'Prompt + proprio text', color: PAL.amber },
      proprio: { title: 'Robot State q', sub: 'Discretized in text', color: PAL.teal, badge: 'TEXT' },
      enc_vis: { title: 'SigLIP Vision', sub: 'PaliGemma encoder', color: PAL.sky },
      backbone: { title: 'PaliGemma-3B', sub: 'Gemma-2B trunk', sub2: 'Cross-entropy loss', color: PAL.orange },
      bridge: { title: 'Causal AR Mask', sub: 'Variable-len seq.', color: PAL.amber },
      head: { title: 'AR + IDCT Decode', sub: 'Predicts [c₁, c₄, …]', sub2: 'Inv-BPE → Inverse DCT', color: PAL.orange, badge: 'DIFF', highlight: true },
      noise: { title: 'FAST: DCT + BPE', sub: 'Chunk → cosine freqs', sub2: 'Compressed tokens', color: PAL.amber, badge: 'NEW', highlight: true },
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
    clockTitle: '10 Straight Steps',
    clockSub: 't = 1 (noise) → 0',
    exampleLine:
      'VLM runs ONCE per chunk to cache KV; a smaller flow expert pushes noise along straight paths to the mug.',
    diffSummary:
      'Upgrade over Discrete VLAs: decouples semantic reading (VLM cached once) from continuous control (Flow Expert). Straight-line transport x_t = t·ε + (1−t)·a needs only ~10 fast ODE steps — no quantization, no mode-averaging.',
    roleLabel: 'Paradigm 3 · Current Benchmark Standard ★',
    backboneLabel: 'Pretrained VLM (cached once / chunk)',
    headLabel: 'Continuous Flow-Matching Expert',
    nodes: {
      cam_main: { title: 'RGB Camera(s)', sub: 'Multi-view patches', color: PAL.sky, scene: true },
      lang: { title: '“pick up red mug”', sub: 'Language prompt', color: PAL.amber },
      proprio: { title: 'Robot State q', sub: 'Continuous or text', color: PAL.teal },
      enc_vis: { title: 'Vision Encoder', sub: 'SigLIP / DaViT', color: PAL.sky },
      backbone: { title: 'VLM Backbone', sub: 'Runs 1× per chunk', sub2: 'Caches KV prefix', color: PAL.cobalt },
      bridge: { title: 'VLM → Expert Link', sub: 'Joint / Cross / BiDi', color: PAL.cobalt, badge: 'KEY VAR' },
      head: { title: 'Flow Expert', sub: 'Denoises full chunk', sub2: '↻ 10 straight steps', color: PAL.cobalt, badge: 'NEW', highlight: true },
      noise: { title: 'Noisy Chunk x_t', sub: 'x_1 ~ N(0, I) + time t', sub2: 'Straight-line ODE', color: PAL.teal, dashed: true },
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
    outputTitle: '50-Step ΔEEF',
    outputSub: 'Exec 10 · replan',
    clockTitle: '10 Euler · ~56 Hz',
    clockSub: '0.86 GB MPS · v_θ',
    exampleLine:
      'PixelShuffle shrinks each view to 64 tokens; 16L SmolLM2 feeds interleaved causal/cross-attn expert.',
    diffSummary:
      'Differs from Flow VLA base & π₀.₅: (1) PixelShuffle compresses 512² frames to 64 tok/cam; (2) cuts top layers of SmolVLM2 (keeps 16L); (3) separate 0.75× expert alternates even causal self-attn & odd cross-attn into cached KV (strictly causal across action steps).',
    roleLabel: 'Edge-first compact VLA (~450M · Eval)',
    backboneLabel: 'SmolVLM2-500M (16L truncated)',
    headLabel: '16L 0.75× Interleaved Flow Expert (v_θ)',
    nodes: {
      cam_main: { title: 'RGB Cameras', sub: '512² padded views', color: PAL.sky, scene: true },
      lang: { title: '“pick up red mug”', sub: 'BiDi w/ image prefix', color: PAL.amber },
      proprio: { title: '1 State Token q', sub: 'Continuous projection', color: PAL.teal },
      enc_vis: { title: 'SigLIP+PixShuffle', sub: '64 tokens / camera!', color: PAL.sky, badge: 'DIFF', highlight: true },
      backbone: { title: 'SmolLM2 (16L Cut)', sub: 'Upper layers dropped', sub2: 'KV cached 1× / chunk', color: PAL.cobalt, badge: 'SKIP', highlight: true },
      bridge: { title: 'Interleaved Attn', sub: 'Even: self · Odd: cross', color: PAL.cobalt, badge: 'DIFF', highlight: true },
      head: { title: '0.75× Flow Expert', sub: 'Causal action mask', sub2: 'Predicts velocity v_θ', color: PAL.cobalt },
      noise: { title: 'Noisy Chunk x_t', sub: 'MLP fuses [x_t, time]', sub2: '10 Euler (t: 1 → 0)', color: PAL.teal, dashed: true },
    },
    wires: [
      { d: 'M 142 74 C 156 74, 156 68, 170 68', color: PAL.sky },
      { d: 'M 142 168 L 170 168', color: PAL.amber },
      { d: 'M 142 238 C 156 238, 156 176, 170 176', color: PAL.teal },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      { d: 'M 324 140 C 340 140, 340 67, 356 67', color: PAL.cobalt, label: 'KV', lx: 342, ly: 86 },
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
    outputTitle: '30-Step EE6D',
    outputSub: 'Abs. 6D · exec all 30',
    clockTitle: '10 Steps (â₀ pred)',
    clockSub: '3.28 GB · direct x₀',
    exampleLine:
      'Wrist cam skips BART straight to 24L BiDi DiT; 32 soft prompts adapt robot body & predict clean â₀.',
    diffSummary:
      'Differs fundamentally from SmolVLA & π₀.₅: (1) encoder-only Florence-2 (text decoder dropped); (2) auxiliary wrist camera bypasses BART straight into the 24L policy transformer; (3) zero attention mask (fully BiDi); (4) 32 learnable soft prompts + DomainAwareLinear; (5) predicts clean â₀ (EE6D) directly instead of velocity v_θ.',
    roleLabel: 'Cross-embodiment VLA (~879M · Eval)',
    backboneLabel: 'Florence-2 DaViT + BART Enc (no dec)',
    headLabel: '24L Full-BiDi Policy DiT (direct â₀)',
    nodes: {
      cam_main: { title: 'Main Camera', sub: 'Into Florence-2', color: PAL.sky, scene: true },
      cam_aux: { title: 'Wrist Camera', sub: 'DaViT → skips BART!', color: PAL.teal, badge: 'BYPASS', highlight: true },
      lang: { title: '“pick up red mug”', sub: 'Into BART encoder', color: PAL.amber },
      proprio: { title: 'Robot State q', sub: 'DomainAwareLinear', color: PAL.teal },
      enc_vis: { title: 'Florence-2 DaViT', sub: 'Hierarchical vision', color: PAL.sky },
      backbone: { title: 'BART Enc Only', sub: 'Text decoder deleted!', sub2: 'Bidirectional mix', color: PAL.teal, badge: 'CUT', highlight: true },
      aux_mod: { title: '32 Soft Prompts', sub: 'Per robot domain_id', sub2: '+ DomainAwareLinear', color: PAL.amber, badge: 'NEW', highlight: true },
      bridge: { title: 'Zero Mask (BiDi)', sub: 'Every token attends all', color: PAL.teal, badge: 'DIFF', highlight: true },
      head: { title: '24L Policy DiT', sub: 'Concat all + 1st 30 out', sub2: 'Predicts clean â₀', color: PAL.teal, badge: 'â₀ (x₀)', highlight: true },
      noise: { title: 'Noisy [x_t, q, t]', sub: 'Re-interpolated down', sub2: '10 steps (1.0 → 0.1)', color: PAL.teal, dashed: true },
    },
    wires: [
      { d: 'M 142 66 L 170 66', color: PAL.sky },
      { d: 'M 142 185 C 156 185, 156 158, 170 158', color: PAL.amber },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      /* Wrist cam skips BART straight to Policy DiT! */
      { d: 'M 142 124 C 152 104, 332 102, 356 128', color: PAL.teal, dashed: true, label: 'skips BART', lx: 247, ly: 103 },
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
    title: 'π₀.₅ · Joint MoE + Knowledge Insulation',
    kind: 'METHOD',
    accent: PAL.violet,
    col: 'flow',
    compactObs: false,
    outputMode: 'flow_ki',
    outputTitle: '50-Step ΔEEF',
    outputSub: 'BiDi chunk · exec 10',
    clockTitle: '10 Euler · v_θ',
    clockSub: 'adaRMSNorm(t) · 3B',
    exampleLine:
      'Gemma-2B & 300M merge in 1 joint attention; stop-grad blocks noisy flow gradients from harming VLM.',
    diffSummary:
      'Differs from SmolVLA & X-VLA: (1) matching head geometry (8Q/1KV, d=256) merges Gemma-2B + Gemma-300M in one joint block-causal MoE SDPA; (2) action chunk is bidirectional internally; (3) discretized text proprio; (4) time t enters via adaRMSNorm; (5) Knowledge Insulation detaches VLM K/V while FAST & subtasks supervise the VLM.',
    roleLabel: 'Industry 3B reference (~3.0B · Eval)',
    backboneLabel: 'PaliGemma-3B (18L Gemma-2B + SigLIP)',
    headLabel: '18L Gemma-300M Joint MoE + adaRMSNorm',
    nodes: {
      cam_main: { title: 'RGB Cameras', sub: 'SigLIP 224² (256 tok)', color: PAL.sky, scene: true },
      lang: { title: '“pick up red mug”', sub: '+ subtask reasoning', color: PAL.amber },
      proprio: { title: 'State q (Text)', sub: 'Discretized text bins', color: PAL.violet, badge: 'TEXT', highlight: true },
      enc_vis: { title: 'SigLIP-400M', sub: '256 tok / camera', color: PAL.sky },
      backbone: { title: 'Gemma-2B (18L)', sub: '8Q/1KV · d_head=256', sub2: 'Same attn geometry', color: PAL.violet },
      aux_mod: { title: 'FAST + Subtasks', sub: '“reach red mug” + DCT', sub2: 'Trains VLM cleanly', color: PAL.orange, dashed: true, badge: 'TRAIN', highlight: true },
      bridge: { title: 'Joint MoE SDPA', sub: 'Block-causal · ⊘ detach', color: PAL.rose, badge: 'STOP-GRAD', highlight: true },
      head: { title: 'Gemma-300M (18L)', sub: 'BiDi across 50 actions', sub2: 'Predicts velocity v_θ', color: PAL.violet, badge: 'DIFF', highlight: true },
      noise: { title: 'adaRMSNorm(t)', sub: 'Modulates norm & gate', sub2: 'Noisy x_t · 10 Euler', color: PAL.teal, badge: 'DIFF', highlight: true },
    },
    wires: [
      { d: 'M 142 74 C 156 74, 156 68, 170 68', color: PAL.sky },
      { d: 'M 142 168 L 170 168', color: PAL.amber },
      { d: 'M 142 238 C 156 238, 156 176, 170 176', color: PAL.violet },
      { d: 'M 247 96 L 247 112', color: PAL.sky },
      { d: 'M 247 206 L 247 190', color: PAL.orange, dashed: true },
      { d: 'M 324 140 C 340 140, 340 67, 356 67', color: PAL.rose, label: '⊘ KI', lx: 340, ly: 86 },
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
    clockTitle: 'Two Clocks / Latents',
    clockSub: 'Slow S2 · Fast S1',
    exampleLine:
      'Decouples slow semantic reasoning (System 2) from ultra-fast control (System 1) — or learns from video.',
    diffSummary:
      'Two ways to break the VLM speed & data walls: (A) Dual-System splits slow reasoning (GR00T N1, Helix, Gemini Robotics) from a fast reactive motor policy; (B) Latent-Action (LAPA, UniVLA) pretrains on unlabeled videos via discrete latent tokens before decoding to a robot.',
    roleLabel: 'Paradigm 4 · Decoupled Speed & Video Scale',
    backboneLabel: 'Slow VLM (Sys 2) or Video-Pretrained VLM',
    headLabel: 'Fast Motor Head (Sys 1) or Latent Decoder',
    nodes: {
      cam_main: { title: 'RGB Camera(s)', sub: 'Live or raw video', color: PAL.sky, scene: true },
      lang: { title: '“pick up red mug”', sub: 'High-level goal', color: PAL.amber },
      proprio: { title: 'Robot State q', sub: 'Read at fast S1 rate', color: PAL.teal },
      enc_vis: { title: 'Visual Frontend', sub: 'VLM + opt. fast ViT', color: PAL.sky },
      backbone: { title: 'System 2 (Slow)', sub: 'Semantic reasoning', sub2: 'Minutes/Hz budget', color: PAL.violet, badge: 'SLOW' },
      bridge: { title: 'Latent / Async Link', sub: 'Embeddings or tokens', color: PAL.rose, badge: 'DECOUPLED' },
      head: { title: 'System 1 (Fast)', sub: 'Continuous motor head', sub2: 'or latent decoder', color: PAL.emerald, badge: 'FAST' },
      noise: { title: 'Embodiment / Video', sub: 'Robot adapter or', sub2: 'unlabeled video prior', color: PAL.emerald, dashed: true },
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
    title: 'GR00T N1 · Coupled S2/S1 + Embodiment MLPs',
    kind: 'METHOD',
    accent: PAL.violet,
    col: 'frontier',
    compactObs: false,
    outputMode: 'flow_v',
    outputTitle: '16-Step Chunk',
    outputSub: 'Per-robot decoder MLP',
    clockTitle: '4 Denoise Steps',
    clockSub: 'GR00T-N1-2B (joint)',
    exampleLine:
      'Eagle-2 layer 12 guides an alternating cross/self-attn Flow DiT; robot-specific MLPs adapt body DoF.',
    diffSummary:
      'Differs from Helix & Flow VLAs: single jointly trained end-to-end model (GR00T-N1-2B). Reads Eagle-2 VLM layer-12 embeddings into an alternating cross-attention / self-attention Flow DiT (4 denoising steps, 16-step chunk), with dedicated embodiment-specific MLP encoders/decoders per robot morphology.',
    roleLabel: 'Open humanoid foundation (~2.2B)',
    backboneLabel: 'Eagle-2 VLM (layer 12 features · Sys 2)',
    headLabel: 'Flow-Matching DiT (Sys 1 · 4 steps)',
    nodes: {
      cam_main: { title: 'RGB Camera(s)', sub: 'Real + sim + video', color: PAL.sky, scene: true },
      lang: { title: '“pick up red mug”', sub: 'Instruction tokens', color: PAL.amber },
      proprio: { title: 'Robot State q', sub: 'Varies by robot DoF', color: PAL.teal },
      enc_vis: { title: 'Eagle-2 Vision', sub: 'Sys 2 visual encoder', color: PAL.sky },
      backbone: { title: 'Eagle-2 (Layer 12)', sub: 'System 2 VLM trunk', sub2: 'Co-trained data pyramid', color: PAL.violet, badge: 'L12', highlight: true },
      aux_mod: { title: 'Emb. MLP Encoder', sub: 'Unique MLP / robot_id', sub2: 'State + action proj.', color: PAL.amber, badge: 'DIFF', highlight: true },
      bridge: { title: 'Alt. Cross / Self', sub: 'DiT reads L12 tokens', color: PAL.violet },
      head: { title: 'Flow DiT (Sys 1)', sub: '4 denoising steps', sub2: '→ Emb. MLP Decoder', color: PAL.violet, badge: '4 STEPS', highlight: true },
      noise: { title: 'Noisy Chunk x_t', sub: '16-step horizon', sub2: 'Flow-matching loss', color: PAL.teal, dashed: true },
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
    clockTitle: '7–9 Hz → 200 Hz',
    clockSub: 'All onboard · async',
    exampleLine:
      'S2 distills “red mug” into 1 latent vector at 7–9 Hz; S1 uses its own fast vision at 200 Hz.',
    diffSummary:
      'Differs from GR00T N1 & Gemini Robotics: truly asynchronous onboard dual-clock split. S2 (7B VLM, 7–9 Hz) sends a single continuous latent vector; S1 (80M cross-attention encoder-decoder transformer, 200 Hz) has its own dedicated visual encoder for high-rate 35-DoF control.',
    roleLabel: 'Figure AI humanoid VLA (onboard)',
    backboneLabel: 'S2: 7B VLM @ 7–9 Hz (1 latent vec)',
    headLabel: 'S1: 80M Cross-Attn Enc-Dec @ 200 Hz',
    nodes: {
      cam_main: { title: 'Slow Camera', sub: 'Read at 7–9 Hz', color: PAL.sky, scene: true },
      cam_aux: { title: 'Fast Cam Feed', sub: 'Read directly by S1!', color: PAL.rose, badge: '200 Hz', highlight: true },
      lang: { title: '“pick up red mug”', sub: 'Into S2 VLM', color: PAL.amber },
      proprio: { title: 'Robot State q', sub: '35-DoF @ 200 Hz', color: PAL.teal },
      enc_vis: { title: 'S2 Vision Enc', sub: 'Semantic parsing', color: PAL.sky },
      backbone: { title: 'System 2 (7B VLM)', sub: 'Runs @ 7–9 Hz onboard', sub2: 'Scene + prompt intent', color: PAL.rose, badge: '7–9 Hz', highlight: true },
      aux_mod: { title: '1 Latent Vector', sub: 'Continuous semantic', sub2: 'Compressed bottleneck', color: PAL.amber, badge: 'DIFF', highlight: true },
      bridge: { title: 'Async Cross-Attn', sub: 'Projects S2 vec → S1', color: PAL.rose, badge: 'ASYNC', highlight: true },
      head: { title: 'System 1 (80M)', sub: 'Enc-Dec Transformer', sub2: 'Closed-loop @ 200 Hz', color: PAL.emerald, badge: '200 Hz', highlight: true },
      noise: { title: 'S1 Own Vision', sub: 'Fast multi-scale ViT', sub2: '+ fresh proprio q', color: PAL.teal, badge: 'DIFF', highlight: true },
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
    clockTitle: '<160 ms + Local',
    clockSub: '~250 ms e2e · 50 Hz',
    exampleLine:
      'Cloud Gemini VLA interprets “red mug” (<160 ms); lightweight onboard decoder streams 50 Hz chunks.',
    diffSummary:
      'Differs from Helix in deployment topology: splits a large cloud-hosted Gemini Embodied-Reasoning / VLA backbone (<160 ms) from a lightweight local action decoder running onboard the robot, using rolling action chunks (~250 ms e2e) to hide network latency and hit 50 Hz control.',
    roleLabel: 'Google DeepMind hybrid VLA (2025)',
    backboneLabel: 'Cloud Gemini VLA Backbone (<160 ms)',
    headLabel: 'Local Onboard Action Decoder (50 Hz)',
    nodes: {
      cam_main: { title: 'RGB / Video Feed', sub: 'Streamed to backbone', color: PAL.sky, scene: true },
      lang: { title: '“pick up red mug”', sub: 'Long-horizon prompt', color: PAL.amber },
      proprio: { title: 'Robot State q', sub: 'Local pose / jaw', color: PAL.teal },
      enc_vis: { title: 'Gemini Multimodal', sub: 'Spatial-temporal enc', color: PAL.sky },
      backbone: { title: 'Cloud Gemini VLA', sub: 'Built on Gemini ER', sub2: '<160 ms query latency', color: PAL.rose, badge: 'CLOUD', highlight: true },
      bridge: { title: 'Network → Onboard', sub: 'High-level features', color: PAL.amber, dashed: true, badge: 'HYBRID', highlight: true },
      head: { title: 'Local Action Dec.', sub: 'Lightweight onboard', sub2: 'Emits rolling chunks', color: PAL.emerald, badge: 'ONBOARD', highlight: true },
      noise: { title: 'Chunk Buffering', sub: 'Hides transit latency', sub2: '~250 ms e2e cycle', color: PAL.teal, dashed: true },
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
    outputTitle: 'Robot ΔEEF Action',
    outputSub: 'After fine-tuning',
    clockTitle: '3-Stage Pipeline',
    clockSub: '0 action labels (pre)',
    exampleLine:
      'C-ViViT + NSVQ learns discrete latent actions from raw human videos; head is swapped for robot fine-tune.',
    diffSummary:
      'Differs from Dual-System & UniVLA: learns discrete latent actions directly from unlabeled video frame pairs (I_t, I_{t+H}) via C-ViViT + NSVQ quantization (no action labels needed). Pretrains a VLM on those latent tokens, then discards & replaces the latent head during robot-specific fine-tuning.',
    roleLabel: 'Unsupervised video VLA (ICLR 2025)',
    backboneLabel: 'VLM + C-ViViT / NSVQ Video LAM',
    headLabel: 'Latent Head Discarded → Robot Head',
    nodes: {
      cam_main: { title: 'Live Frame', sub: 'Deploy time I_t', color: PAL.sky, scene: true },
      cam_aux: { title: 'Video (I_t, I_t+H)', sub: 'Unlabeled human/bot', color: PAL.emerald, dashed: true, badge: 'PRETRAIN', highlight: true },
      lang: { title: '“pick up red mug”', sub: 'Video/task caption', color: PAL.amber },
      proprio: { title: 'No Labels (Pre)', sub: 'Tiny teleop in stage 3', color: PAL.slate, muted: true },
      enc_vis: { title: 'C-ViViT (Stage 1)', sub: 'Inverse-dynamics enc', color: PAL.emerald, dashed: true, badge: 'PRETRAIN', highlight: true },
      backbone: { title: 'Pretrained VLM', sub: 'Stage 2: predicts', sub2: 'latent action tokens', color: PAL.emerald },
      aux_mod: { title: 'NSVQ Codebook', sub: 'Discrete video latents', sub2: 'Prevents collapse', color: PAL.amber, dashed: true, badge: 'DIFF', highlight: true },
      bridge: { title: 'Discard Latent Head', sub: 'Stage 3 fine-tuning', color: PAL.orange, dashed: true, badge: 'REPLACED', highlight: true },
      head: { title: 'Robot Action Head', sub: 'Maps to real ΔEEF', sub2: 'Small labeled dataset', color: PAL.emerald },
      noise: { title: 'Pixel-Space LAM', sub: 'Reconstructs I_t+H', sub2: 'From I_t + latent', color: PAL.slate, dashed: true },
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
    title: 'UniVLA · DINOv2 Latents + 12M Dec',
    kind: '2 / 2',
    accent: PAL.emerald,
    col: 'frontier',
    compactObs: true,
    outputMode: 'latent_decode',
    outputTitle: 'Continuous Chunk',
    outputSub: '7-DoF via 12M dec',
    clockTitle: 'Keep Latents + LoRA',
    clockSub: '~12M action decoder',
    exampleLine:
      'Builds latents in DINOv2 feature space to ignore background motion; keeps latents for 12M decoder.',
    diffSummary:
      'Differs from LAPA in 2 core components: (1) moves latent action discovery from raw pixels into frozen DINOv2 feature space with language conditioning (filtering out task-irrelevant background dynamics); (2) keeps latent predictions at deploy time and attaches a lightweight ~12M multi-head attention-pooling action decoder (with LoRA).',
    roleLabel: 'Task-centric latent VLA (RSS 2025)',
    backboneLabel: 'VLM + DINOv2 Task-Centric LAM',
    headLabel: '~12M Multi-Head Attn-Pooling Decoder',
    nodes: {
      cam_main: { title: 'Live Frame', sub: 'Deploy time I_t', color: PAL.sky, scene: true },
      cam_aux: { title: 'Video (I_t, I_t+H)', sub: 'Cross-embodiment', color: PAL.emerald, dashed: true, badge: 'PRETRAIN' },
      lang: { title: '“pick up red mug”', sub: 'Filters task motion!', color: PAL.amber, badge: 'GUIDES' },
      proprio: { title: 'Few Robot Demos', sub: 'Trains LoRA + 12M dec', color: PAL.teal, muted: true },
      enc_vis: { title: 'Frozen DINOv2', sub: 'Feature space (no px!)', color: PAL.sky, badge: 'DIFF', highlight: true },
      backbone: { title: 'Latent VLA + LoRA', sub: 'Predicts task-centric', sub2: 'latent action tokens', color: PAL.emerald },
      aux_mod: { title: '2-Stage Task LAM', sub: 'Drops bg/light noise', sub2: 'Keeps mug-only change', color: PAL.amber, dashed: true, badge: 'DIFF', highlight: true },
      bridge: { title: 'Keep Latent Tokens', sub: 'Embs + visual feats', color: PAL.emerald, badge: 'DIFF', highlight: true },
      head: { title: '~12M Action Dec.', sub: 'Multi-head attn pool', sub2: '→ continuous chunks', color: PAL.emerald, badge: '12M DEC', highlight: true },
      noise: { title: 'Task Latents z_task', sub: 'Embodiment-agnostic', sub2: 'Reusable across bots', color: PAL.teal, dashed: true },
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

const MATH_SUB_RE = /(I_\{t\+H\}|I_t\+H|I_t|v_θ|ε_θ|x_t|x_K|x_1|a_K|z_task|D_KL)/;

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
          <text x={52} y={76} textAnchor="middle" className="vla-glyph-cap">all K steps at once</text>
        </g>
      )}

      {isDct && (
        <g>
          {/* Cosine basis wave icon */}
          <path d="M 10 14 Q 20 5 30 14 T 50 14 T 70 14" fill="none" stroke={PAL.amber} strokeWidth="1.5" />
          <path d="M 14 58 Q 42 20 80 31" fill="none" stroke={PAL.orange} strokeWidth="2.3" strokeLinecap="round" />
          <text x={52} y={76} textAnchor="middle" className="vla-glyph-cap">DCT wave → arc</text>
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
            {mode === 'flow_x0' ? 'direct clean â₀' : 'straight ODE flow'}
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
            {mode === 'latent_replace' ? 'via swapped head' : 'via 12M decoder'}
          </text>
        </g>
      )}
    </g>
  );
}

/* Unified Persistent-Node Morphing Architecture SVG (688 × 346) */
function ParadigmArchitectureSvg({ spec }) {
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

  return (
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

        return (
          <g
            key={id}
            className="vla-morph-node"
            style={{
              transform: `translate(${r.x}px, ${r.y}px)`,
              opacity: visible ? (isMuted ? 0.56 : 1) : 0,
              pointerEvents: visible ? 'auto' : 'none',
            }}
          >
            {/* Soft highlight halo when a node differs from the paradigm overview */}
            {isHighlight && (
              <rect
                x={-2.5}
                y={-2.5}
                width={r.w + 5}
                height={r.h + 5}
                rx="5.5"
                fill="none"
                stroke={color}
                strokeOpacity="0.32"
                strokeWidth="2.5"
              />
            )}
            <rect
              x={0}
              y={0}
              width={r.w}
              height={r.h}
              rx="4"
              fill="var(--bg-elevated)"
              stroke={isMuted ? 'var(--border-strong)' : color}
              strokeWidth={isHighlight ? 1.8 : 1.2}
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
      <g transform="translate(548, 40)">
        <rect
          x={0}
          y={0}
          width={122}
          height={170}
          rx="4"
          fill="var(--bg-elevated)"
          stroke={spec.accent}
          strokeWidth="1.5"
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
      </g>

      {/* Stage 4 · Rate / cost pill */}
      <g transform="translate(548, 220)">
        <rect x={0} y={0} width={122} height={46} rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x={61} y={20} textAnchor="middle" className="vla-node-title-sm" style={{ fill: spec.accent }}>
          {fmtSvg(spec.clockTitle)}
        </text>
        <text x={61} y={34} textAnchor="middle" className="vla-node-sub-sm">
          {fmtSvg(spec.clockSub)}
        </text>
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
        <line x1={12} y1={37} x2={30} y2={37} stroke={PAL.cobalt} strokeWidth="1.6" />
        <text x={35} y={40} className="vla-legend-txt">Inference flow</text>

        <line x1={116} y1={37} x2={134} y2={37} stroke={PAL.amber} strokeWidth="1.5" strokeDasharray="3.5 2.5" />
        <text x={139} y={40} className="vla-legend-txt">Train-only / pretrain / async / noise</text>

        <rect x={324} y={31.5} width={28} height={11} rx="2" fill={spec.accent} />
        <text x={338} y={39.5} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '6.6px', fontWeight: 700, fill: '#ffffff' }}>DIFF</text>
        <text x={357} y={40} className="vla-legend-txt">Key structural change vs. base paradigm</text>

        <text x={652} y={40} textAnchor="end" className="vla-legend-txt">↻ = iterative loop</text>
      </g>
    </svg>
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
          ? 'Click any method on the left to morph the shared paradigm diagram into its exact architecture, or click Timeline to zoom back out.'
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
              <ParadigmArchitectureSvg spec={currentSpec} />
            </div>
          </div>
        </div>
      </div>
    </ChartCard>
  );
}
