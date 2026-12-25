'use client';

import React, { useEffect, useState } from 'react';

/* ==========================================================================
   Part 1 · Intuitive VLA Primer Interactive Figures (Illustrative Schematics)
   Theme-safe Swiss Editorial SVGs with touchAction: 'pan-y' for mobile scroll
   ========================================================================== */

const PAL = {
  cobalt: '#2563eb',
  teal: '#0d9488',
  emerald: '#059669',
  amber: '#d97706',
  orange: '#ea580c',
  rose: '#e11d48',
  violet: '#7c3aed',
  slate: '#64748b',
};

function PrimerCard({
  title,
  subtitle,
  takeaway,
  tabs,
  activeTab,
  onTabChange,
  children,
  readout,
  footerNote,
  dataChartId,
}) {
  return (
    <figure className="sci-chart-card vla-primer-card" data-chart-id={dataChartId || undefined}>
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
   Figure 1 · From Cameras, Text & Joints to One Token Sequence
   ========================================================================== */

const TOKEN_BLOCKS = {
  vision: {
    label: 'Camera Patches',
    color: PAL.cobalt,
    what: 'A Vision Transformer slices each camera frame into square patches, turns every patch into a vector, and stamps it with its 2D grid position. Pretraining on web image-caption pairs (CLIP / SigLIP) already aligns those vectors with words.',
    rl: 'Replaces a scratch-trained CNN stack (such as Nature DQN or IMPALA) — and optionally compresses 2×2 or 4×4 neighboring patches into fewer, thicker tokens (PixelShuffle) to tame quadratic attention cost.',
  },
  lang: {
    label: 'Language Tokens',
    color: PAL.orange,
    what: 'The task instruction (e.g., “put the blue mug on the plate”) is split into standard sub-word tokens and embedded by the LLM’s lookup table, just like any chat prompt.',
    rl: 'Acts as the goal vector g in a goal-conditioned policy π(a | s, g) — except g is open-ended English instead of a fixed one-hot task ID or target coordinate.',
  },
  proprio: {
    label: 'Proprioception',
    color: PAL.teal,
    what: 'The robot’s own internal measurements: joint angles, gripper position/orientation, and jaw width. VLAs either project this vector into 1 continuous token (SmolVLA) or round it into discrete text tokens (π₀.₅).',
    rl: 'Just like the joint-position and velocity vector [q, q̇] in MuJoCo — or exact player coordinates alongside Atari pixels — so the policy never has to guess where its own hand sits.',
  },
  soft: {
    label: 'Soft Prompts',
    color: PAL.amber,
    what: 'A short strip of trainable continuous vectors (e.g., 32 in X-VLA) learned per robot setup or dataset. They are not real words, yet encode which coordinate frame, camera mount, control rate, or embodiment is active.',
    rl: 'Similar to a learned context or task-ID embedding injected so one shared policy can span multiple environments or robot morphologies.',
  },
  seq: {
    label: 'Unified Token Sequence',
    color: PAL.violet,
    what: 'Once projected into one shared vector width, vision patches, words, robot state, and soft prompts are simply concatenated side by side. The transformer treats all of them as one flat list of tokens.',
    rl: 'No hand-wired fusion between image and text branches: attention itself learns which words should query which image patches.',
  },
};

const JAXTARI_KANGAROO_OBJS = [
  { label: 'Player', x: 21, y: 150, w: 8, h: 21, color: '#06b6d4', box: '#22d3ee' },
  { label: 'Joey', x: 119, y: 15, w: 8, h: 13, color: '#16a34a', box: '#4ade80' },
  { label: 'Mnk 1', x: 113, y: 157, w: 8, h: 13, color: '#e11d48', box: '#fb7185' },
  { label: 'Mnk 2', x: 137, y: 157, w: 8, h: 13, color: '#e11d48', box: '#fb7185' },
  { label: 'Bell', x: 93, y: 36, w: 6, h: 11, color: '#ca8a04', box: '#facc15' },
];

const ATARI_ACTIONS = [
  { name: 'RIGHT', glyph: '→', q: 14.8, p: 0.42 },
  { name: 'UP', glyph: '↑', q: 11.2, p: 0.21 },
  { name: 'FIRE', glyph: '●', q: 10.4, p: 0.16 },
  { name: 'LEFT', glyph: '←', q: 6.9, p: 0.08 },
  { name: 'DOWN', glyph: '↓', q: 5.8, p: 0.04 },
  { name: 'NOOP', glyph: '·', q: 5.1, p: 0.03 },
];

const MUJOCO_TORQUES = [
  { name: 'bthigh', val: 0.74 },
  { name: 'bshin', val: -0.42 },
  { name: 'bfoot', val: 0.31 },
  { name: 'fthigh', val: 0.58 },
  { name: 'fshin', val: -0.65 },
  { name: 'ffoot', val: 0.19 },
];

const MUJOCO_STATE_BARS = [
  { v: 0.62, g: 'torso' },
  { v: -0.18, g: 'torso' },
  { v: -0.34, g: 'q' },
  { v: 0.52, g: 'q' },
  { v: -0.14, g: 'q' },
  { v: 0.71, g: 'q' },
  { v: -0.48, g: 'q' },
  { v: 0.25, g: 'q' },
  { v: 0.85, g: 'qd' },
  { v: -0.22, g: 'qd' },
  { v: 0.64, g: 'qd' },
  { v: -0.76, g: 'qd' },
  { v: 0.39, g: 'qd' },
  { v: 0.15, g: 'qd' },
  { v: -0.58, g: 'qd' },
  { v: 0.78, g: 'qd' },
  { v: -0.31, g: 'qd' },
];

const RL_PRESETS = {
  dqn: {
    pill: 'Nature DQN CNN',
    inputPill: '84 × 84 × 4 stack',
    scalePill: '~1.7M params',
    outputPill: '18 discrete actions',
    blocks: {
      rl_obs: {
        label: '4-Frame Stack (JAXtari · Kangaroo)',
        color: PAL.cobalt,
        what: 'Four consecutive frames are resized to 84×84 grayscale and stacked along the channel axis (4×84×84) so a stateless CNN can infer velocity and heading from motion across frames.',
        rl: 'Compare with a VLA: no wrist camera, no language prompt, and no separate proprioception vector — everything must come from one fixed screen.',
      },
      rl_enc: {
        label: 'Nature DQN CNN (Mnih et al., 2015)',
        color: PAL.teal,
        what: 'Three plain strided convolutions with ReLU (32 filters of 8×8/4 → 64 of 4×4/2 → 64 of 3×3/1) compress an 84×84×4 stack down to a 64×7×7 feature grid (3,136 values).',
        rl: 'Trained entirely from scratch per game with temporal-difference (or PPO) loss — no residual skips, no attention, and roughly 300× smaller than SmolVLA.',
      },
      rl_head: {
        label: 'Flatten → FC 512 → Q-Head',
        color: PAL.violet,
        what: 'Flattens the 64×7×7 spatial map into a 3,136-D vector, passes it through one 512-unit ReLU layer, and projects linearly to one scalar Q-value per discrete action.',
        rl: 'Hard-coded to one fixed task and one fixed action count |𝒜|; switching games or tasks requires a new output head or a brand-new policy.',
      },
      rl_out: {
        label: 'Discrete Atari Actions (|𝒜| = 18)',
        color: PAL.emerald,
        what: 'Picks a single joystick button or combination (e.g., RIGHT, UP, FIRE, plus 12 diagonal and +FIRE combos) via argmax (or ε-greedy exploration) every decision tick.',
        rl: 'Because actions are discrete, a categorical head can effortlessly place 50% mass on LEFT and 50% on RIGHT — no mode averaging, unlike naive continuous regression.',
      },
    },
  },
  impala: {
    pill: 'IMPALA ResNet',
    inputPill: '84 × 84 × 4 stack',
    scalePill: '~0.6–1.6M params',
    outputPill: 'π(a | s) + V(s)',
    blocks: {
      rl_obs: {
        label: '4-Frame Stack (JAXtari · Kangaroo)',
        color: PAL.cobalt,
        what: 'Feeds the same stacked Atari frames (here 84×84×4; often RGB 72×96 or 84×84 in DMLab/Atari-57) into a deeper convolutional torso so the policy senses motion.',
        rl: 'Still a single fixed viewport with no pretrained web vision-language alignment — a great workhorse for PPO, CleanRL, and JAXtari benchmarks.',
      },
      rl_enc: {
        label: 'IMPALA ResNet (Espeholt et al., 2018)',
        color: PAL.teal,
        what: 'Replaces the 3 shallow Nature-DQN layers with 3 residual stacks (16 → 32 → 32 channels, 15 conv layers total). Each stack runs a 3×3 conv, 3×3 max-pool (stride 2), and two 2-layer residual blocks with skip connections.',
        rl: 'Much stronger visual generalization (e.g., Procgen and HackAtari) while staying tiny: spatial size drops 84 → 42 → 21 → 11, ending in 32×11×11 = 3,872 features.',
      },
      rl_head: {
        label: 'FC 256 → Actor-Critic Split',
        color: PAL.violet,
        what: 'Applies ReLU, flattens 3,872 features into a 256-unit hidden layer (optionally followed by an LSTM for partial observability), then splits into policy logits π(a | s) and value baseline V(s).',
        rl: 'Standard online actor-critic split (used by IMPALA and PPO). Most VLAs drop the critic during initial behavior cloning and only add one back during RL post-training.',
      },
      rl_out: {
        label: 'Categorical Policy π(a | s)',
        color: PAL.emerald,
        what: 'Applies softmax over the 18 Atari action logits to sample one discrete action per tick, while V(s) supplies the advantage baseline during training.',
        rl: 'Notice the contrast with VLAs: emits 1 discrete action per step (or repeats it for a few frames with frame-skip) instead of a continuous H-step trajectory chunk.',
      },
    },
  },
  objects: {
    pill: 'JAXtari Objects',
    inputPill: 'Exact (x, y) coords',
    scalePill: '~10–100k params',
    outputPill: '18 discrete actions',
    blocks: {
      rl_obs: {
        label: 'Object-Centric State (JAXtari)',
        color: PAL.cobalt,
        what: 'Instead of feeding raw pixels, JAXtari exposes exact sprite entities straight from simulator state — here Player (21, 150), Joey (119, 15), two Monkeys, and the Bell in native 160×210 coordinates.',
        rl: 'Eliminates visual perception noise completely. Visuomotor baselines approximate this from RGB using SpatialSoftmax keypoints, while VLAs keep dense ViT patch tokens.',
      },
      rl_enc: {
        label: 'Relations + MLP / Logic Rules',
        color: PAL.teal,
        what: 'Computes compact pairwise offsets and distances (e.g., Δx to Joey, distance to nearest monkey) and feeds them into a tiny 2-layer MLP — or directly into differentiable logic rules (SCoBots / NUDGE).',
        rl: 'Thousands of times smaller than a VLA and far easier to audit for shortcut learning, though tightly tied to one game’s known object schema.',
      },
      rl_head: {
        label: 'Compact / Neurosymbolic Head',
        color: PAL.violet,
        what: 'Scores each discrete action directly from the MLP hidden vector or weighted first-order logic clauses (or blends both streams, as in BlendRL).',
        rl: 'Zero KV cache, zero denoising loop — yet cannot follow an open-ended phrase like “grab the ceramic mug” in an unseen kitchen.',
      },
      rl_out: {
        label: 'Categorical Policy π(a | s)',
        color: PAL.emerald,
        what: 'Outputs a probability distribution over the 18 discrete Atari actions at every tick (with illustrative probabilities summing to 1.00, including the remaining 12 diagonal/+FIRE actions).',
        rl: 'Interpretable policies let you inspect which exact object triggered RIGHT or FIRE — a property current end-to-end neural VLAs largely trade away.',
      },
    },
  },
  mujoco: {
    pill: 'MuJoCo State',
    inputPill: '17-D continuous [q, q̇]',
    scalePill: '~70k params',
    outputPill: '6-D joint torques',
    blocks: {
      rl_obs: {
        label: 'Proprioceptive State Vector (MuJoCo)',
        color: PAL.cobalt,
        what: 'Classic continuous-control benchmarks like HalfCheetah hand the agent a clean flat vector of simulator numbers: torso height and pitch (z, θ), 6 joint angles q, and 9 velocities q̇ (17-D total).',
        rl: 'Directly corresponds to the proprioception input q inside a VLA — except a real robot must still read the rest of the world (mugs, bowls, clutter) from RGB cameras.',
      },
      rl_enc: {
        label: 'Compact 2-Layer MLP (PPO / SAC)',
        color: PAL.teal,
        what: 'Running observation normalization feeds two dense layers (typically 256 → 256 with tanh or ReLU activations) — about 70k parameters total, zero convolutions, and zero attention.',
        rl: 'Runs in well under a millisecond on CPU, because the simulator already stripped away pixels, lighting, occlusion, and language grounding.',
      },
      rl_head: {
        label: 'Diagonal Gaussian Head 𝒩(μ, σ)',
        color: PAL.violet,
        what: 'Projects the 256-D hidden state to a mean μ and log-standard-deviation log σ for each actuator (alongside a separate critic V(s) or Q(s, a) during online training).',
        rl: 'Works great for smooth unimodal locomotion, yet has only a single peak — which is why it breaks on multimodal manipulation demos that split left and right around an obstacle.',
      },
      rl_out: {
        label: 'Continuous Joint Torques (6-D)',
        color: PAL.emerald,
        what: 'Samples one 6-D torque vector aₜ ∈ [−1, 1]⁶ (back/front thigh, shin, foot) and applies it immediately for a single simulation step (or a short action repeat).',
        rl: 'VLAs upgrade two things at once: they predict a multi-step chunk of end-effector poses (for cross-arm transfer) and swap the single Gaussian for diffusion or flow matching.',
      },
    },
  },
};

export function VlaPrimerTokensChart() {
  const [mode, setMode] = useState('vla');
  const [compressed, setCompressed] = useState(true);
  const [rlArch, setRlArch] = useState('dqn');
  const [selected, setSelected] = useState('vision');

  const isVla = mode === 'vla';
  const preset = RL_PRESETS[rlArch] || RL_PRESETS.dqn;
  const activeKey =
    isVla && selected.startsWith('rl_')
      ? 'vision'
      : !isVla && !selected.startsWith('rl_')
      ? 'rl_obs'
      : selected;
  const info = isVla
    ? TOKEN_BLOCKS[activeKey] || TOKEN_BLOCKS.vision
    : preset.blocks[activeKey] || preset.blocks.rl_obs;

  const tokPerCam = compressed ? 64 : 256;
  const pairs = tokPerCam * tokPerCam;

  const boxProps = (id) => ({
    role: 'button',
    tabIndex: 0,
    style: { cursor: 'pointer' },
    onClick: () => setSelected(id),
    onMouseEnter: () => setSelected(id),
    onKeyDown: (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setSelected(id);
      }
    },
  });

  const strokeFor = (id, col) => (activeKey === id ? col : 'var(--border-strong)');
  const swFor = (id) => (activeKey === id ? 2.2 : 1.1);

  return (
    <PrimerCard
      title="Figure 1 · From Cameras, Text &amp; Joints to One Token Sequence"
      subtitle="Compare classic deep RL pipelines (Nature DQN, IMPALA, JAXtari objects, MuJoCo MLP) with how a VLA turns every modality into one flat token list."
      takeaway={
        isVla
          ? 'Transformers only speak in lists of tokens. Compressing each camera from 256 to 64 tokens (4× fewer) cuts pairwise visual self-attention work by 16× (65,536 → 4,096 pairs per camera).'
          : 'Classic RL policies stay tiny (~70k–1.7M params) because each pipeline expects one fixed input shape and one fixed action space — and outputs a single step instead of a language-guided trajectory chunk.'
      }
      tabs={[
        { id: 'vla', label: 'VLA (Token Stream)' },
        { id: 'rl', label: 'Classic RL Baseline' },
      ]}
      activeTab={mode}
      onTabChange={(id) => {
        setMode(id);
        setSelected(id === 'vla' ? 'vision' : 'rl_enc');
      }}
      readout={
        <div>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              <strong style={{ color: info.color }}>{info.label}</strong>
            </span>
            {isVla ? (
              <span className="sci-readout-pill">
                Visual pairs / cam: <strong>{pairs.toLocaleString('en-US')}</strong> ({tokPerCam}²)
              </span>
            ) : (
              <>
                <span className="sci-readout-pill">
                  Input: <strong>{preset.inputPill}</strong>
                </span>
                <span className="sci-readout-pill">
                  Scale: <strong>{preset.scalePill}</strong>
                </span>
                <span className="sci-readout-pill">
                  Output: <strong>{preset.outputPill}</strong>
                </span>
              </>
            )}
          </div>
          <div className="sci-readout-region">
            {info.what}{' '}
            <strong style={{ color: 'var(--text)' }}>{isVla ? 'RL bridge:' : 'VLA contrast:'}</strong>{' '}
            {info.rl}
          </div>
        </div>
      }
      footerNote={
        isVla
          ? 'Illustrative schematic. Pair counts are exact n² arithmetic for 256 (e.g., π₀.₅ SigLIP-224) vs. 64 (SmolVLA after PixelShuffle) visual tokens per camera.'
          : 'Illustrative schematic. Atari screen is a real JAXtari Kangaroo frame (320×420 rendered from native 160×210; bounding boxes match exact sprite pixels). Displayed Q-values, action probabilities, and MuJoCo floats are illustrative; layer sizes match Nature DQN (2015) and IMPALA (2018) on 84×84×4 inputs.'
      }
    >
      {isVla ? (
        <div className="vla-primer-controls">
          <span className="vla-primer-ctrl-label">Camera token budget:</span>
          <button
            type="button"
            className={`vla-primer-pill ${!compressed ? 'is-active' : ''}`}
            onClick={() => {
              setCompressed(false);
              setSelected('vision');
            }}
          >
            256 tok/cam (raw patches)
          </button>
          <button
            type="button"
            className={`vla-primer-pill ${compressed ? 'is-active' : ''}`}
            onClick={() => {
              setCompressed(true);
              setSelected('vision');
            }}
          >
            64 tok/cam (4× folded · 16× fewer pairs)
          </button>
        </div>
      ) : (
        <div className="vla-primer-controls" role="group" aria-label="Classic RL baseline architecture">
          <span className="vla-primer-ctrl-label">Classic RL example:</span>
          {Object.entries(RL_PRESETS).map(([key, item]) => (
            <button
              key={key}
              type="button"
              aria-pressed={rlArch === key}
              className={`vla-primer-pill ${rlArch === key ? 'is-active' : ''}`}
              onClick={() => setRlArch(key)}
            >
              {item.pill}
            </button>
          ))}
        </div>
      )}

      <div className="vla-primer-svg-wrap">
        {isVla ? (
          <svg
            viewBox="0 0 820 238"
            width="100%"
            role="img"
            aria-label="Diagram turning camera images, text, proprioception, and soft prompts into a unified token sequence"
            style={{ touchAction: 'pan-y', display: 'block' }}
          >
            {/* Vision block */}
            <g {...boxProps('vision')} aria-label="Camera Patches">
              <rect
                x="14"
                y="14"
                width="264"
                height="96"
                rx="4"
                fill="var(--bg-elevated)"
                stroke={strokeFor('vision', PAL.cobalt)}
                strokeWidth={swFor('vision')}
              />
              <text x="26" y="34" fontSize="11.5" fontWeight="700" fill={PAL.cobalt}>
                1. Camera RGB → Patches
              </text>
              {/* 4x4 raw patch grid */}
              {[0, 1, 2, 3].map((r) =>
                [0, 1, 2, 3].map((c) => (
                  <rect
                    key={`p-${r}-${c}`}
                    x={28 + c * 13}
                    y={46 + r * 13}
                    width="10.5"
                    height="10.5"
                    rx="1.5"
                    fill={PAL.cobalt}
                    fillOpacity={(r + c) % 2 === 0 ? 0.28 : 0.55}
                    stroke={PAL.cobalt}
                    strokeWidth="0.6"
                  />
                ))
              )}
              <text x="95" y="76" fontSize="14" fill="var(--text-subtle)">
                →
              </text>
              {/* Output grid (4x4 vs folded 2x2) */}
              {compressed ? (
                <>
                  {[0, 1].map((r) =>
                    [0, 1].map((c) => (
                      <rect
                        key={`cp-${r}-${c}`}
                        x={116 + c * 22}
                        y={50 + r * 22}
                        width="18"
                        height="18"
                        rx="2"
                        fill={PAL.cobalt}
                        fillOpacity="0.78"
                        stroke="var(--bg-elevated)"
                        strokeWidth="1"
                      />
                    ))
                  )}
                  <text x="168" y="68" fontSize="10.5" fontWeight="600" fill="var(--text)">
                    64 tokens
                  </text>
                  <text x="168" y="83" fontSize="9.5" fill="var(--text-muted)">
                    folded (2×2 → 1)
                  </text>
                </>
              ) : (
                <>
                  {[0, 1, 2, 3].map((r) =>
                    [0, 1, 2, 3].map((c) => (
                      <rect
                        key={`up-${r}-${c}`}
                        x={114 + c * 11}
                        y={49 + r * 11}
                        width="8.5"
                        height="8.5"
                        rx="1"
                        fill={PAL.cobalt}
                        fillOpacity="0.72"
                      />
                    ))
                  )}
                  <text x="166" y="68" fontSize="10.5" fontWeight="600" fill="var(--text)">
                    256 tokens
                  </text>
                  <text x="166" y="83" fontSize="9.5" fill="var(--text-muted)">
                    no folding
                  </text>
                </>
              )}
            </g>

            {/* Language block */}
            <g {...boxProps('lang')} aria-label="Language Tokens">
              <rect
                x="14"
                y="120"
                width="264"
                height="48"
                rx="4"
                fill="var(--bg-elevated)"
                stroke={strokeFor('lang', PAL.orange)}
                strokeWidth={swFor('lang')}
              />
              <text x="26" y="139" fontSize="11" fontWeight="700" fill={PAL.orange}>
                2. Instruction → Text tokens
              </text>
              <text x="26" y="156" fontSize="10" fill="var(--text-muted)">
                “pick” · “up” · “the” · “blue” · “mug”
              </text>
            </g>

            {/* Proprioception + Soft prompts */}
            <g {...boxProps('proprio')} aria-label="Proprioception">
              <rect
                x="14"
                y="176"
                width="132"
                height="48"
                rx="4"
                fill="var(--bg-elevated)"
                stroke={strokeFor('proprio', PAL.teal)}
                strokeWidth={swFor('proprio')}
              />
              <text x="24" y="195" fontSize="10.5" fontWeight="700" fill={PAL.teal}>
                3. Proprioception
              </text>
              <text x="24" y="211" fontSize="9.5" fill="var(--text-muted)">
                joints + gripper (q)
              </text>
            </g>

            <g {...boxProps('soft')} aria-label="Soft Prompts">
              <rect
                x="154"
                y="176"
                width="124"
                height="48"
                rx="4"
                fill="var(--bg-elevated)"
                stroke={strokeFor('soft', PAL.amber)}
                strokeWidth={swFor('soft')}
              />
              <text x="164" y="195" fontSize="10.5" fontWeight="700" fill={PAL.amber}>
                4. Soft prompts*
              </text>
              <text x="164" y="211" fontSize="9.5" fill="var(--text-muted)">
                optional setup ID
              </text>
            </g>

            {/* Connector lines */}
            <path d="M 278 62 C 312 62, 310 116, 336 116" fill="none" stroke={PAL.cobalt} strokeWidth="1.6" />
            <path d="M 278 144 C 312 144, 310 120, 336 120" fill="none" stroke={PAL.orange} strokeWidth="1.6" />
            <path d="M 278 200 C 312 200, 310 124, 336 124" fill="none" stroke={PAL.teal} strokeWidth="1.4" strokeDasharray="3 2" />

            {/* Unified sequence */}
            <g {...boxProps('seq')} aria-label="Unified Token Sequence">
              <rect
                x="338"
                y="42"
                width="324"
                height="154"
                rx="4"
                fill="var(--bg-subtle)"
                stroke={strokeFor('seq', PAL.violet)}
                strokeWidth={swFor('seq')}
              />
              <text x="352" y="64" fontSize="11.5" fontWeight="700" fill="var(--text)">
                One flat list of equal-width tokens
              </text>
              <text x="352" y="80" fontSize="9.8" fill="var(--text-muted)">
                Projected to shared width d, then concatenated
              </text>

              {/* Vision bars */}
              {Array.from({ length: compressed ? 6 : 16 }).map((_, i) => (
                <rect
                  key={`vb-${i}`}
                  x={352 + i * (compressed ? 14 : 9.5)}
                  y="98"
                  width={compressed ? 10 : 7}
                  height="52"
                  rx="1.5"
                  fill={PAL.cobalt}
                  fillOpacity="0.82"
                />
              ))}
              {/* Text bars */}
              {Array.from({ length: 5 }).map((_, i) => (
                <rect
                  key={`tb-${i}`}
                  x={(compressed ? 444 : 512) + i * 12}
                  y="98"
                  width="8.5"
                  height="52"
                  rx="1.5"
                  fill={PAL.orange}
                  fillOpacity="0.85"
                />
              ))}
              {/* Proprio bar */}
              <rect
                x={compressed ? 512 : 580}
                y="98"
                width="10"
                height="52"
                rx="1.5"
                fill={PAL.teal}
              />
              {/* Soft prompt bars */}
              {[0, 1, 2].map((i) => (
                <rect
                  key={`sb-${i}`}
                  x={(compressed ? 530 : 598) + i * 11}
                  y="98"
                  width="8"
                  height="52"
                  rx="1.5"
                  fill={PAL.amber}
                  fillOpacity="0.85"
                />
              ))}

              {/* Labels under bars */}
              <text x="352" y="166" fontSize="9.5" fontWeight="600" fill={PAL.cobalt}>
                {compressed ? 'Vision (64)' : 'Vision (256)'}
              </text>
              <text x={compressed ? 444 : 512} y="166" fontSize="9.5" fontWeight="600" fill={PAL.orange}>
                Text
              </text>
              <text x={compressed ? 508 : 576} y="166" fontSize="9.5" fontWeight="600" fill={PAL.teal}>
                q
              </text>
              <text x={compressed ? 530 : 598} y="166" fontSize="9.5" fontWeight="600" fill={PAL.amber}>
                Soft*
              </text>
              <text x="352" y="184" fontSize="9" fill="var(--text-subtle)">
                *Illustrative bar counts (not 1-to-1 with 256)
              </text>
            </g>

            {/* Arrow into Transformer */}
            <line x1="662" y1="119" x2="692" y2="119" stroke="var(--text-muted)" strokeWidth="1.8" />
            <polygon points="692,114 700,119 692,124" fill="var(--text-muted)" />

            <rect
              x="702"
              y="66"
              width="104"
              height="106"
              rx="4"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="754" y="108" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
              Transformer
            </text>
            <text x="754" y="125" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
              self-attention
            </text>
            <text x="754" y="140" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
              + action head
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 820 264"
            width="100%"
            role="img"
            aria-label={`Classic RL baseline diagram showing ${preset.pill} mapping ${preset.inputPill} to ${preset.outputPill}`}
            style={{ touchAction: 'pan-y', display: 'block' }}
          >
            <defs>
              <filter id="vla-rl-gray">
                <feColorMatrix type="saturate" values="0.12" />
              </filter>
            </defs>

            {/* Stage 1 · Observation */}
            <g {...boxProps('rl_obs')} aria-label={preset.blocks.rl_obs.label}>
              <rect
                x="12"
                y="14"
                width="178"
                height="236"
                rx="4"
                fill="var(--bg-elevated)"
                stroke={strokeFor('rl_obs', PAL.cobalt)}
                strokeWidth={swFor('rl_obs')}
              />
              <rect x="12" y="14" width="178" height="3" rx="1.5" fill={PAL.cobalt} />

              {(rlArch === 'dqn' || rlArch === 'impala') && (
                <>
                  <text x="101" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill={PAL.cobalt}>
                    1. Frame Stack (4×)
                  </text>
                  <text x="101" y="47" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
                    JAXtari · Kangaroo (real frame)
                  </text>
                  <text
                    x="30"
                    y="58"
                    fontSize="7.6"
                    fontWeight="600"
                    style={{ fontFamily: 'var(--font-mono)' }}
                    fill="var(--text-subtle)"
                  >
                    t−3 … t−1
                  </text>
                  {[0, 1, 2].map((i) => {
                    const fx = 30 + i * 11;
                    const fy = 62 + i * 6;
                    return (
                      <g key={`fs-${i}`}>
                        <rect
                          x={fx}
                          y={fy}
                          width="88"
                          height="116"
                          rx="2"
                          fill="var(--bg-subtle)"
                          stroke="var(--border-strong)"
                          strokeWidth="0.9"
                        />
                        <image
                          href="/images/blogs/hackatari/kangaroo_orig.png"
                          x={fx + 0.5}
                          y={fy + 0.5}
                          width="87"
                          height="115"
                          preserveAspectRatio="xMidYMid meet"
                          filter="url(#vla-rl-gray)"
                          opacity={0.34 + i * 0.14}
                          style={{ imageRendering: 'pixelated' }}
                        />
                      </g>
                    );
                  })}
                  {/* Crisp front frame t */}
                  <g>
                    <rect x="63" y="80" width="88" height="116" rx="2" fill="#000000" />
                    <image
                      href="/images/blogs/hackatari/kangaroo_orig.png"
                      x="63"
                      y="80"
                      width="88"
                      height="116"
                      preserveAspectRatio="xMidYMid meet"
                      style={{ imageRendering: 'pixelated' }}
                    />
                    <rect
                      x="63"
                      y="80"
                      width="88"
                      height="116"
                      rx="2"
                      fill="none"
                      stroke={PAL.cobalt}
                      strokeWidth="1.6"
                    />
                    <rect x="134" y="83" width="14" height="12" rx="2" fill={PAL.cobalt} />
                    <text
                      x="141"
                      y="91.5"
                      textAnchor="middle"
                      fontSize="7.6"
                      fontWeight="700"
                      fill="#ffffff"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      t
                    </text>
                  </g>
                  <text
                    x="101"
                    y="214"
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="600"
                    fill="var(--text)"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    84 × 84 × 4 (grayscale)
                  </text>
                  <text x="101" y="230" textAnchor="middle" fontSize="8.6" fill="var(--text-subtle)">
                    No wrist cam · no language
                  </text>
                </>
              )}

              {rlArch === 'objects' && (
                <>
                  <text x="101" y="34" textAnchor="middle" fontSize="10.8" fontWeight="700" fill={PAL.cobalt}>
                    1. JAXtari Object State
                  </text>
                  <text x="101" y="47" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                    Exact sprite boxes · Kangaroo
                  </text>
                  <rect x="20" y="58" width="90" height="118" rx="2" fill="#000000" />
                  <image
                    href="/images/blogs/hackatari/kangaroo_orig.png"
                    x="20"
                    y="58"
                    width="90"
                    height="118"
                    preserveAspectRatio="xMidYMid meet"
                    style={{ imageRendering: 'pixelated' }}
                  />
                  {JAXTARI_KANGAROO_OBJS.map((o) => {
                    const bx = 20 + (o.x * 90) / 160;
                    const by = 58 + (o.y * 118) / 210;
                    const bw = (o.w * 90) / 160;
                    const bh = (o.h * 118) / 210;
                    return (
                      <rect
                        key={`bb-${o.label}`}
                        x={bx - 1}
                        y={by - 1}
                        width={bw + 2}
                        height={bh + 2}
                        rx="1"
                        fill={o.box}
                        fillOpacity="0.16"
                        stroke={o.box}
                        strokeWidth="1.4"
                      />
                    );
                  })}
                  <rect
                    x="20"
                    y="58"
                    width="90"
                    height="118"
                    rx="2"
                    fill="none"
                    stroke="var(--border-strong)"
                    strokeWidth="1"
                  />
                  {JAXTARI_KANGAROO_OBJS.map((o, i) => {
                    const ry = 67 + i * 21;
                    return (
                      <g key={`row-${o.label}`}>
                        <circle cx="120" cy={ry} r="3" fill={o.color} />
                        <text x="127" y={ry + 2.8} fontSize="8" fontWeight="700" fill="var(--text)">
                          {o.label}
                        </text>
                        <text
                          x="127"
                          y={ry + 12}
                          fontSize="7.2"
                          fill="var(--text-muted)"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          ({o.x},{o.y})
                        </text>
                      </g>
                    );
                  })}
                  <text
                    x="101"
                    y="196"
                    textAnchor="middle"
                    fontSize="8.3"
                    fontWeight="600"
                    fill="var(--text)"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    Δ(Player→Joey): (+98, −135)
                  </text>
                  <text x="101" y="213" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
                    Native 160×210 coords
                  </text>
                  <text x="101" y="230" textAnchor="middle" fontSize="8.4" fill="var(--text-subtle)">
                    Zero vision noise · no text
                  </text>
                </>
              )}

              {rlArch === 'mujoco' && (
                <>
                  <text x="101" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill={PAL.cobalt}>
                    1. State Vector sₜ
                  </text>
                  <text x="101" y="47" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                    e.g., HalfCheetah (17-D)
                  </text>
                  {/* Group indicator bars */}
                  <rect x="24" y="64" width="154" height="92" rx="3.5" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.9" />
                  <line x1="28" y1="110" x2="174" y2="110" stroke="var(--border-strong)" strokeWidth="0.8" />
                  {MUJOCO_STATE_BARS.map((b, i) => {
                    const bx = 30 + i * 8.4;
                    const bh = Math.abs(b.v) * 32;
                    const by = b.v >= 0 ? 110 - bh : 110;
                    const col = b.g === 'torso' ? PAL.amber : b.g === 'q' ? PAL.cobalt : PAL.teal;
                    return (
                      <rect
                        key={`ms-${i}`}
                        x={bx}
                        y={by}
                        width="6.2"
                        height={bh}
                        rx="1"
                        fill={col}
                        fillOpacity="0.86"
                      />
                    );
                  })}
                  <text x="37" y="151" textAnchor="middle" fontSize="7" fontWeight="700" fill={PAL.amber} style={{ fontFamily: 'var(--font-mono)' }}>
                    z,θ
                  </text>
                  <text x="72" y="151" textAnchor="middle" fontSize="7" fontWeight="700" fill={PAL.cobalt} style={{ fontFamily: 'var(--font-mono)' }}>
                    q (6)
                  </text>
                  <text x="136" y="151" textAnchor="middle" fontSize="7" fontWeight="700" fill={PAL.teal} style={{ fontFamily: 'var(--font-mono)' }}>
                    q̇ (9)
                  </text>

                  <rect x="24" y="166" width="154" height="24" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.8" />
                  <text
                    x="101"
                    y="181"
                    textAnchor="middle"
                    fontSize="7.4"
                    fill="var(--text-muted)"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    [0.62, −0.18, −0.34, …, −0.31]
                  </text>
                  <text x="101" y="212" textAnchor="middle" fontSize="8.6" fontWeight="600" fill="var(--text)">
                    Privileged physics state
                  </text>
                  <text x="101" y="229" textAnchor="middle" fontSize="8.4" fill="var(--text-subtle)">
                    No cameras · no language
                  </text>
                </>
              )}
            </g>

            {/* Connector 1 -> 2 */}
            <line x1="190" y1="132" x2="202" y2="132" stroke="var(--text-muted)" strokeWidth="1.6" />
            <polygon points="202,128 208,132 202,136" fill="var(--text-muted)" />

            {/* Stage 2 · Encoder Backbone */}
            <g {...boxProps('rl_enc')} aria-label={preset.blocks.rl_enc.label}>
              <rect
                x="208"
                y="14"
                width="292"
                height="236"
                rx="4"
                fill="var(--bg-elevated)"
                stroke={strokeFor('rl_enc', PAL.teal)}
                strokeWidth={swFor('rl_enc')}
              />
              <rect x="208" y="14" width="292" height="3" rx="1.5" fill={PAL.teal} />

              {rlArch === 'dqn' && (
                <>
                  <text x="354" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill={PAL.teal}>
                    2. Nature DQN CNN
                  </text>
                  <text x="354" y="47" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                    Mnih et al. (2015) · 3 conv layers + ReLU
                  </text>
                  {[
                    { title: 'Conv 1', shape: '32 @ 20×20', spec: '8×8, stride 4', sheets: 4, w: 46, h: 74, cx: 260, dx: 4.5, dy: -3.5, col: PAL.teal },
                    { title: 'Conv 2', shape: '64 @ 9×9', spec: '4×4, stride 2', sheets: 6, w: 34, h: 52, cx: 356, dx: 3.8, dy: -2.8, col: PAL.teal },
                    { title: 'Conv 3', shape: '64 @ 7×7', spec: '3×3, stride 1', sheets: 6, w: 28, h: 42, cx: 448, dx: 3.8, dy: -2.8, col: PAL.cobalt },
                  ].map((ly, idx) => {
                    const totalDx = (ly.sheets - 1) * ly.dx;
                    const x0 = ly.cx - (ly.w + totalDx) / 2;
                    const y0 = 132 - ly.h / 2 + ((ly.sheets - 1) * Math.abs(ly.dy)) / 2;
                    return (
                      <g key={ly.title}>
                        <text x={ly.cx} y="70" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
                          {ly.title}
                        </text>
                        <text
                          x={ly.cx}
                          y="82"
                          textAnchor="middle"
                          fontSize="7.9"
                          fill="var(--text-muted)"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {ly.shape}
                        </text>
                        {Array.from({ length: ly.sheets }).map((_, s) => (
                          <rect
                            key={`sh-${s}`}
                            x={x0 + s * ly.dx}
                            y={y0 + s * ly.dy}
                            width={ly.w}
                            height={ly.h}
                            rx="2"
                            fill="var(--bg-elevated)"
                            stroke={ly.col}
                            strokeWidth={s === ly.sheets - 1 ? 1.5 : 0.95}
                            opacity={0.45 + (s / (ly.sheets - 1)) * 0.55}
                          />
                        ))}
                        <rect
                          x={x0 + totalDx}
                          y={y0 + (ly.sheets - 1) * ly.dy}
                          width={ly.w}
                          height={ly.h}
                          rx="2"
                          fill={ly.col}
                          fillOpacity="0.18"
                        />
                        <text
                          x={ly.cx}
                          y="188"
                          textAnchor="middle"
                          fontSize="7.9"
                          fill="var(--text-muted)"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {ly.spec}
                        </text>
                        {idx < 2 && (
                          <g>
                            <line
                              x1={idx === 0 ? 298 : 390}
                              y1="132"
                              x2={idx === 0 ? 314 : 408}
                              y2="132"
                              stroke="var(--text-subtle)"
                              strokeWidth="1.4"
                            />
                            <polygon
                              points={idx === 0 ? '314,128.5 319,132 314,135.5' : '408,128.5 413,132 408,135.5'}
                              fill="var(--text-subtle)"
                            />
                          </g>
                        )}
                      </g>
                    );
                  })}
                  <text x="354" y="213" textAnchor="middle" fontSize="8.6" fontWeight="600" fill="var(--text)">
                    No skip connections · No web pretraining
                  </text>
                  <text x="354" y="230" textAnchor="middle" fontSize="8.4" fill="var(--text-subtle)">
                    Trained from scratch per game (~1.7M params total)
                  </text>
                </>
              )}

              {rlArch === 'impala' && (
                <>
                  <text x="354" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill={PAL.teal}>
                    2. IMPALA ResNet
                  </text>
                  <text x="354" y="47" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                    Espeholt et al. (2018) · 3 stacks (15 conv layers)
                  </text>
                  {[
                    { name: 'Stack 1', ch: '16 ch', out: '42 × 42', x: 222, col: PAL.teal },
                    { name: 'Stack 2', ch: '32 ch', out: '21 × 21', x: 315, col: PAL.teal },
                    { name: 'Stack 3', ch: '32 ch', out: '11 × 11', x: 408, col: PAL.cobalt },
                  ].map((st, idx) => (
                    <g key={st.name}>
                      <rect
                        x={st.x}
                        y="62"
                        width="78"
                        height="130"
                        rx="3.5"
                        fill="var(--bg-subtle)"
                        stroke={st.col}
                        strokeWidth="1.2"
                      />
                      <rect x={st.x} y="62" width="78" height="20" rx="3" fill={st.col} fillOpacity="0.16" />
                      <text x={st.x + 39} y="75" textAnchor="middle" fontSize="8.4" fontWeight="700" fill={st.col}>
                        {st.name} · {st.ch}
                      </text>
                      {/* Conv 3x3 */}
                      <rect x={st.x + 7} y="88" width="56" height="19" rx="2" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="0.9" />
                      <text x={st.x + 35} y="100.5" textAnchor="middle" fontSize="7.6" fontWeight="600" fill="var(--text)">
                        Conv 3×3
                      </text>
                      {/* MaxPool */}
                      <rect x={st.x + 7} y="112" width="56" height="19" rx="2" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="0.9" />
                      <text x={st.x + 35} y="124.5" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
                        MaxPool /2
                      </text>
                      {/* 2x ResBlock with skip arrow */}
                      <rect x={st.x + 7} y="137" width="50" height="30" rx="2" fill={st.col} fillOpacity="0.15" stroke={st.col} strokeWidth="0.95" strokeDasharray="3 2" />
                      <text x={st.x + 32} y="150" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--text)">
                        ResBlock ×2
                      </text>
                      <text x={st.x + 32} y="160.5" textAnchor="middle" fontSize="6.7" fill="var(--text-muted)">
                        ReLU · 3×3 ×2
                      </text>
                      {/* Residual skip curve + plus circle */}
                      <path
                        d={`M ${st.x + 57} 141 C ${st.x + 69} 141, ${st.x + 69} 152, ${st.x + 67} 159`}
                        fill="none"
                        stroke={st.col}
                        strokeWidth="1.2"
                      />
                      <line x1={st.x + 57} y1="164" x2={st.x + 62} y2="164" stroke={st.col} strokeWidth="1.2" />
                      <circle cx={st.x + 67} cy="164" r="5" fill="var(--bg-elevated)" stroke={st.col} strokeWidth="1" />
                      <text x={st.x + 67} y="166.8" textAnchor="middle" fontSize="7.8" fontWeight="700" fill={st.col}>
                        +
                      </text>
                      <text
                        x={st.x + 39}
                        y="183"
                        textAnchor="middle"
                        fontSize="7.6"
                        fontWeight="600"
                        fill="var(--text-muted)"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        → {st.out}
                      </text>
                      {idx < 2 && (
                        <g>
                          <line x1={st.x + 78} y1="127" x2={st.x + 89} y2="127" stroke="var(--text-subtle)" strokeWidth="1.4" />
                          <polygon
                            points={`${st.x + 89},123.5 ${st.x + 93},127 ${st.x + 89},130.5`}
                            fill="var(--text-subtle)"
                          />
                        </g>
                      )}
                    </g>
                  ))}
                  <text x="354" y="213" textAnchor="middle" fontSize="8.6" fontWeight="600" fill="var(--text)">
                    Skip connections (+) · ReLU after Stack 3
                  </text>
                  <text x="354" y="230" textAnchor="middle" fontSize="8.4" fill="var(--text-subtle)">
                    32 × 11 × 11 = 3,872 features · Stronger visual transfer
                  </text>
                </>
              )}

              {rlArch === 'objects' && (
                <>
                  <text x="354" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill={PAL.teal}>
                    2. Object / Relation Encoder
                  </text>
                  <text x="354" y="47" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                    Skips CNN · Neural MLP or symbolic logic
                  </text>
                  {/* Left: pairwise relations */}
                  <rect x="224" y="64" width="120" height="126" rx="3.5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
                  <text x="284" y="81" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
                    Relations / Features
                  </text>
                  {['Δx(Player, Joey)', 'Δy(Player, Ladder)', 'dist(Player, Mnk)', 'on_floor / velocity'].map((lbl, i) => (
                    <g key={lbl}>
                      <rect x="234" y={92 + i * 22} width="100" height="17" rx="2.5" fill="var(--bg-elevated)" stroke={PAL.teal} strokeWidth="0.85" />
                      <text
                        x="284"
                        y={103.5 + i * 22}
                        textAnchor="middle"
                        fontSize="7.4"
                        fill="var(--text)"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {lbl}
                      </text>
                    </g>
                  ))}
                  <line x1="344" y1="127" x2="360" y2="127" stroke="var(--text-subtle)" strokeWidth="1.4" />
                  <polygon points="360,123.5 365,127 360,130.5" fill="var(--text-subtle)" />
                  {/* Right: MLP or Logic */}
                  <rect x="366" y="68" width="118" height="50" rx="3.5" fill="var(--bg-subtle)" stroke={PAL.teal} strokeWidth="1.2" />
                  <text x="425" y="89" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={PAL.teal}>
                    Tiny 2-Layer MLP
                  </text>
                  <text x="425" y="104" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
                    64 → 64 (PPO / SCoBots)
                  </text>
                  <text x="425" y="131" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-subtle)">
                    — or —
                  </text>
                  <rect x="366" y="139" width="118" height="50" rx="3.5" fill="var(--bg-subtle)" stroke={PAL.amber} strokeWidth="1.2" strokeDasharray="3.5 2.5" />
                  <text x="425" y="159" textAnchor="middle" fontSize="9" fontWeight="700" fill={PAL.amber}>
                    Logic Rules / Trees
                  </text>
                  <text x="425" y="174" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
                    e.g., NUDGE / BlendRL
                  </text>
                  <text x="354" y="213" textAnchor="middle" fontSize="8.6" fontWeight="600" fill="var(--text)">
                    Auditable &amp; ultra-fast (~10–100k params)
                  </text>
                  <text x="354" y="230" textAnchor="middle" fontSize="8.4" fill="var(--text-subtle)">
                    Tied to one environment’s object schema
                  </text>
                </>
              )}

              {rlArch === 'mujoco' && (
                <>
                  <text x="354" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill={PAL.teal}>
                    2. Compact MLP Backbone
                  </text>
                  <text x="354" y="47" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                    Standard PPO / SAC actor · ~70k params
                  </text>
                  {/* Schematic MLP connections */}
                  {[0, 1, 2, 3].map((a) =>
                    [0, 1, 2, 3, 4].map((b) => (
                      <line
                        key={`w1-${a}-${b}`}
                        x1="258"
                        y1={92 + a * 26}
                        x2="354"
                        y2={80 + b * 25}
                        stroke="var(--border-strong)"
                        strokeWidth="0.7"
                        opacity="0.65"
                      />
                    ))
                  )}
                  {[0, 1, 2, 3, 4].map((a) =>
                    [0, 1, 2, 3, 4].map((b) => (
                      <line
                        key={`w2-${a}-${b}`}
                        x1="354"
                        y1={80 + a * 25}
                        x2="450"
                        y2={80 + b * 25}
                        stroke={PAL.teal}
                        strokeWidth="0.7"
                        opacity="0.45"
                      />
                    ))
                  )}
                  {[
                    { x: 258, n: 4, ys: 92, gap: 26, top: 'Obs Norm', bot: '17-D', col: PAL.cobalt },
                    { x: 354, n: 5, ys: 80, gap: 25, top: 'Linear 256', bot: 'tanh / ReLU', col: PAL.teal },
                    { x: 450, n: 5, ys: 80, gap: 25, top: 'Linear 256', bot: 'tanh / ReLU', col: PAL.teal },
                  ].map((col) => (
                    <g key={col.x}>
                      <text x={col.x} y="67" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
                        {col.top}
                      </text>
                      {Array.from({ length: col.n }).map((_, k) => (
                        <circle
                          key={`nd-${k}`}
                          cx={col.x}
                          cy={col.ys + k * col.gap}
                          r="6.2"
                          fill="var(--bg-elevated)"
                          stroke={col.col}
                          strokeWidth="1.5"
                        />
                      ))}
                      <text
                        x={col.x}
                        y="196"
                        textAnchor="middle"
                        fontSize="7.6"
                        fill="var(--text-muted)"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {col.bot}
                      </text>
                    </g>
                  ))}
                  <text x="354" y="213" textAnchor="middle" fontSize="8.6" fontWeight="600" fill="var(--text)">
                    Zero convolutions · Zero attention
                  </text>
                  <text x="354" y="230" textAnchor="middle" fontSize="8.4" fill="var(--text-subtle)">
                    Runs in &lt;0.1 ms · Single morphology
                  </text>
                </>
              )}
            </g>

            {/* Connector 2 -> 3 */}
            <line x1="500" y1="132" x2="512" y2="132" stroke="var(--text-muted)" strokeWidth="1.6" />
            <polygon points="512,128 518,132 512,136" fill="var(--text-muted)" />

            {/* Stage 3 · Head */}
            <g {...boxProps('rl_head')} aria-label={preset.blocks.rl_head.label}>
              <rect
                x="518"
                y="14"
                width="104"
                height="236"
                rx="4"
                fill="var(--bg-elevated)"
                stroke={strokeFor('rl_head', PAL.violet)}
                strokeWidth={swFor('rl_head')}
              />
              <rect x="518" y="14" width="104" height="3" rx="1.5" fill={PAL.violet} />
              <text x="570" y="34" textAnchor="middle" fontSize="10.4" fontWeight="700" fill={PAL.violet}>
                {rlArch === 'impala' ? '3. Actor-Critic' : rlArch === 'mujoco' ? '3. Policy Head' : '3. Head'}
              </text>

              {rlArch === 'dqn' && (
                <>
                  <text x="570" y="47" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                    Q-network
                  </text>
                  {[
                    { y: 68, t: 'Flatten', s: '3,136 dims' },
                    { y: 114, t: 'FC 512', s: 'Linear + ReLU' },
                    { y: 160, t: 'Linear → Q', s: '18 Q-values' },
                  ].map((b, i) => (
                    <g key={b.t}>
                      <rect x="530" y={b.y} width="80" height="32" rx="3" fill="var(--bg-subtle)" stroke={PAL.violet} strokeWidth={i === 2 ? 1.3 : 0.95} />
                      <text x="570" y={b.y + 14} textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
                        {b.t}
                      </text>
                      <text x="570" y={b.y + 25} textAnchor="middle" fontSize="7.3" fill="var(--text-muted)" style={{ fontFamily: 'var(--font-mono)' }}>
                        {b.s}
                      </text>
                      {i < 2 && <line x1="570" y1={b.y + 32} x2="570" y2={b.y + 46} stroke="var(--text-subtle)" strokeWidth="1.2" />}
                    </g>
                  ))}
                  <text x="570" y="218" textAnchor="middle" fontSize="8" fill="var(--text-subtle)">
                    Fixed |𝒜| = 18
                  </text>
                  <text x="570" y="230" textAnchor="middle" fontSize="7.8" fill="var(--text-subtle)">
                    1 forward pass
                  </text>
                </>
              )}

              {rlArch === 'impala' && (
                <>
                  <text x="570" y="47" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                    Policy + baseline
                  </text>
                  <rect x="530" y="64" width="80" height="28" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="0.95" />
                  <text x="570" y="76" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">Flatten</text>
                  <text x="570" y="86" textAnchor="middle" fontSize="7.1" fill="var(--text-muted)" style={{ fontFamily: 'var(--font-mono)' }}>3,872 dims</text>
                  <line x1="570" y1="92" x2="570" y2="103" stroke="var(--text-subtle)" strokeWidth="1.2" />
                  <rect x="530" y="103" width="80" height="28" rx="3" fill="var(--bg-subtle)" stroke={PAL.violet} strokeWidth="1.05" />
                  <text x="570" y="115" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">FC 256</text>
                  <text x="570" y="125" textAnchor="middle" fontSize="7.1" fill="var(--text-muted)">ReLU (+opt LSTM)</text>
                  <line x1="550" y1="131" x2="550" y2="146" stroke={PAL.emerald} strokeWidth="1.2" />
                  <line x1="590" y1="131" x2="590" y2="146" stroke={PAL.slate} strokeWidth="1.2" strokeDasharray="2.5 2" />
                  <rect x="526" y="146" width="42" height="36" rx="2.5" fill={PAL.emerald} fillOpacity="0.12" stroke={PAL.emerald} strokeWidth="1.1" />
                  <text x="547" y="162" textAnchor="middle" fontSize="8.4" fontWeight="700" fill={PAL.emerald}>π(a|s)</text>
                  <text x="547" y="174" textAnchor="middle" fontSize="6.7" fill="var(--text-muted)">18 logits</text>
                  <rect x="572" y="146" width="42" height="36" rx="2.5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="2.5 2" />
                  <text x="593" y="162" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text-muted)">V(s)</text>
                  <text x="593" y="174" textAnchor="middle" fontSize="6.7" fill="var(--text-subtle)">1 scalar</text>
                  <text x="570" y="213" textAnchor="middle" fontSize="7.8" fill="var(--text-subtle)">
                    V(s) for training
                  </text>
                  <text x="570" y="226" textAnchor="middle" fontSize="7.8" fill="var(--text-subtle)">
                    (V-trace / GAE)
                  </text>
                </>
              )}

              {rlArch === 'objects' && (
                <>
                  <text x="570" y="47" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                    Action scorer
                  </text>
                  {[
                    { y: 74, t: 'Rule / MLP', s: 'scores ∈ ℝ¹⁸' },
                    { y: 132, t: 'Softmax π', s: 'discrete dist.' },
                  ].map((b, i) => (
                    <g key={b.t}>
                      <rect x="530" y={b.y} width="80" height="36" rx="3" fill="var(--bg-subtle)" stroke={PAL.violet} strokeWidth={i === 1 ? 1.3 : 0.95} />
                      <text x="570" y={b.y + 16} textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">{b.t}</text>
                      <text x="570" y={b.y + 28} textAnchor="middle" fontSize="7.3" fill="var(--text-muted)" style={{ fontFamily: 'var(--font-mono)' }}>{b.s}</text>
                      {i === 0 && <line x1="570" y1="110" x2="570" y2="132" stroke="var(--text-subtle)" strokeWidth="1.2" />}
                    </g>
                  ))}
                  <text x="570" y="213" textAnchor="middle" fontSize="7.8" fill="var(--text-subtle)">
                    No denoising loop
                  </text>
                  <text x="570" y="226" textAnchor="middle" fontSize="7.8" fill="var(--text-subtle)">
                    No KV cache
                  </text>
                </>
              )}

              {rlArch === 'mujoco' && (
                <>
                  <text x="570" y="47" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                    Gaussian 𝒩(μ, σ)
                  </text>
                  <rect x="530" y="68" width="80" height="30" rx="3" fill="var(--bg-subtle)" stroke={PAL.violet} strokeWidth="1.1" />
                  <text x="570" y="81" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">Linear</text>
                  <text x="570" y="92" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)" style={{ fontFamily: 'var(--font-mono)' }}>→ (μ, log σ)</text>
                  {/* Mini unimodal bell curve */}
                  <rect x="530" y="112" width="80" height="58" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.9" />
                  <line x1="538" y1="156" x2="602" y2="156" stroke="var(--border-strong)" strokeWidth="0.8" />
                  <path
                    d="M 538 156 C 552 156, 558 124, 570 124 C 582 124, 588 156, 602 156"
                    fill={PAL.violet}
                    fillOpacity="0.18"
                    stroke={PAL.violet}
                    strokeWidth="1.6"
                  />
                  <line x1="570" y1="124" x2="570" y2="156" stroke={PAL.violet} strokeWidth="1" strokeDasharray="2 2" />
                  <text x="570" y="166" textAnchor="middle" fontSize="7" fontWeight="600" fill={PAL.violet} style={{ fontFamily: 'var(--font-mono)' }}>
                    1 peak (μ)
                  </text>
                  <text x="570" y="196" textAnchor="middle" fontSize="7.9" fontWeight="600" fill={PAL.rose}>
                    Unimodal only
                  </text>
                  <text x="570" y="213" textAnchor="middle" fontSize="7.7" fill="var(--text-subtle)">
                    + critic V(s)/Q(s,a)
                  </text>
                  <text x="570" y="226" textAnchor="middle" fontSize="7.7" fill="var(--text-subtle)">
                    during training
                  </text>
                </>
              )}
            </g>

            {/* Connector 3 -> 4 */}
            <line x1="622" y1="132" x2="634" y2="132" stroke="var(--text-muted)" strokeWidth="1.6" />
            <polygon points="634,128 640,132 634,136" fill="var(--text-muted)" />

            {/* Stage 4 · Action Output */}
            <g {...boxProps('rl_out')} aria-label={preset.blocks.rl_out.label}>
              <rect
                x="640"
                y="14"
                width="168"
                height="236"
                rx="4"
                fill="var(--bg-elevated)"
                stroke={strokeFor('rl_out', PAL.emerald)}
                strokeWidth={swFor('rl_out')}
              />
              <rect x="640" y="14" width="168" height="3" rx="1.5" fill={PAL.emerald} />

              {rlArch !== 'mujoco' ? (
                <>
                  <text x="724" y="34" textAnchor="middle" fontSize="10.8" fontWeight="700" fill={PAL.emerald}>
                    4. Atari Actions (18)
                  </text>
                  <text x="724" y="47" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
                    {rlArch === 'dqn' ? 'Q(s, a) → argmax (1 step)' : 'Categorical π(a | s) (1 step)'}
                  </text>
                  {ATARI_ACTIONS.map((act, i) => {
                    const ry = 60 + i * 21;
                    const isTop = i === 0;
                    const frac = rlArch === 'dqn' ? act.q / 16 : act.p / 0.5;
                    const valStr = rlArch === 'dqn' ? act.q.toFixed(1) : act.p.toFixed(2);
                    return (
                      <g key={act.name}>
                        <rect
                          x="650"
                          y={ry}
                          width="16"
                          height="16"
                          rx="2.5"
                          fill={isTop ? PAL.emerald : 'var(--bg-subtle)'}
                          stroke={isTop ? PAL.emerald : 'var(--border-strong)'}
                          strokeWidth="0.9"
                        />
                        <text
                          x="658"
                          y={ry + 11.2}
                          textAnchor="middle"
                          fontSize="9"
                          fontWeight="700"
                          fill={isTop ? '#ffffff' : 'var(--text)'}
                        >
                          {act.glyph}
                        </text>
                        <text
                          x="671"
                          y={ry + 11}
                          fontSize="7.8"
                          fontWeight={isTop ? 700 : 500}
                          fill={isTop ? 'var(--text)' : 'var(--text-muted)'}
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {act.name}
                        </text>
                        <rect x="703" y={ry + 4} width="67" height="8" rx="2" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.6" />
                        <rect
                          x="703"
                          y={ry + 4}
                          width={Math.max(4, frac * 67)}
                          height="8"
                          rx="2"
                          fill={isTop ? PAL.emerald : PAL.slate}
                          fillOpacity={isTop ? 0.9 : 0.45}
                        />
                        <text
                          x="800"
                          y={ry + 11}
                          textAnchor="end"
                          fontSize="7.8"
                          fontWeight={isTop ? 700 : 500}
                          fill={isTop ? PAL.emerald : 'var(--text-muted)'}
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {valStr}
                        </text>
                      </g>
                    );
                  })}
                  <rect x="650" y="189" width="148" height="19" rx="2.5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="0.8" strokeDasharray="3 2" />
                  <text
                    x="724"
                    y="201.5"
                    textAnchor="middle"
                    fontSize="7.2"
                    fill="var(--text-muted)"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {rlArch === 'dqn' ? '+ 12 diag. / +FIRE actions' : '+ 12 diag. / +FIRE (0.06)'}
                  </text>
                  <text x="724" y="222" textAnchor="middle" fontSize="8" fill="var(--text-subtle)">
                    Illustrative · 1 action / tick
                  </text>
                  <text x="724" y="234" textAnchor="middle" fontSize="7.8" fill="var(--text-subtle)">
                    Discrete (no mode averaging)
                  </text>
                </>
              ) : (
                <>
                  <text x="724" y="34" textAnchor="middle" fontSize="10.8" fontWeight="700" fill={PAL.emerald}>
                    4. Joint Torques (6-D)
                  </text>
                  <text x="724" y="47" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
                    aₜ ~ 𝒩(μ, σ) ∈ [−1, 1]
                  </text>
                  {MUJOCO_TORQUES.map((tq, i) => {
                    const ry = 60 + i * 21;
                    const cx = 727;
                    const bw = Math.abs(tq.val) * 39;
                    const bx = tq.val >= 0 ? cx : cx - bw;
                    const col = tq.val >= 0 ? PAL.emerald : PAL.orange;
                    const valStr = tq.val >= 0 ? `+${tq.val.toFixed(2)}` : `−${Math.abs(tq.val).toFixed(2)}`;
                    return (
                      <g key={tq.name}>
                        <text
                          x="650"
                          y={ry + 11}
                          fontSize="7.8"
                          fontWeight="600"
                          fill="var(--text-muted)"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {tq.name}
                        </text>
                        <rect x="688" y={ry + 4} width="78" height="8" rx="2" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.6" />
                        <line x1={cx} y1={ry + 2} x2={cx} y2={ry + 14} stroke="var(--border-strong)" strokeWidth="0.9" />
                        <rect x={bx} y={ry + 4} width={bw} height="8" rx="1.5" fill={col} fillOpacity="0.85" />
                        <text
                          x="800"
                          y={ry + 11}
                          textAnchor="end"
                          fontSize="7.7"
                          fontWeight="600"
                          fill={col}
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {valStr}
                        </text>
                      </g>
                    );
                  })}
                  <text x="688" y="196" fontSize="6.8" fill="var(--text-subtle)" style={{ fontFamily: 'var(--font-mono)' }}>−1</text>
                  <text x="727" y="196" textAnchor="middle" fontSize="6.8" fill="var(--text-subtle)" style={{ fontFamily: 'var(--font-mono)' }}>0</text>
                  <text x="766" y="196" textAnchor="end" fontSize="6.8" fill="var(--text-subtle)" style={{ fontFamily: 'var(--font-mono)' }}>+1</text>
                  <text x="724" y="218" textAnchor="middle" fontSize="8" fill="var(--text-subtle)">
                    Illustrative · 1 step / tick
                  </text>
                  <text x="724" y="232" textAnchor="middle" fontSize="7.8" fill="var(--text-subtle)">
                    No chunking · blurs 2 modes
                  </text>
                </>
              )}
            </g>
          </svg>
        )}
      </div>
    </PrimerCard>
  );
}

/* ==========================================================================
   Figure 2 · Interactive Attention Mask & KV-Cache Playground
   ========================================================================== */

const GROUPS = ['Images', 'Text', 'State', 'Actions'];
const VLM_COST = 6;
const ACT_COST = 1;
const MAX_DENOISE_STEPS = 20;
const MAX_TRACE_UNITS = MAX_DENOISE_STEPS * (VLM_COST + ACT_COST);

const STEP_PRESETS = [
  { k: 1, label: '1 · one-shot' },
  { k: 4, label: '4 · few-step' },
  { k: 10, label: '10 · flow' },
  { k: 20, label: '20 · diffusion' },
];

function buildSparklinePaths(k) {
  const n = 24;
  const x0 = 16;
  const x1 = 264;
  const targetPts = [];
  const predPts = [];
  const amp = k <= 1 ? 26 : 18 / Math.pow(k, 0.9);
  const bias = k <= 1 ? 10 : 7 / k;
  for (let i = 0; i <= n; i += 1) {
    const u = i / n;
    const x = x0 + (x1 - x0) * u;
    const smooth = 1 / (1 + Math.exp(-8 * (u - 0.5)));
    const ty = 90 - smooth * 48;
    const wave =
      0.52 * Math.sin(i * 1.9 + 0.4) +
      0.34 * Math.cos(i * 3.1 - 0.7) +
      0.24 * Math.sin(i * 4.7 + 1.1);
    const py = Math.max(30, Math.min(100, ty + wave * amp + bias * u));
    targetPts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${ty.toFixed(1)}`);
    predPts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${py.toFixed(1)}`);
  }
  return { target: targetPts.join(' '), pred: predPts.join(' ') };
}

function getRegimeTag(k) {
  if (k <= 1) return { label: 'Coarse · 1-shot jump', color: PAL.rose };
  if (k <= 4) return { label: 'Rough · visible wobble', color: PAL.amber };
  if (k <= 12) return { label: 'Sweet spot · flow matching', color: PAL.emerald };
  return { label: 'Diminishing returns', color: PAL.slate };
}

function canAttend(maskMode, r, c) {
  if (maskMode === 'bidi') return true;
  if (maskMode === 'causal') return c <= r;
  // block-causal (prefix-LM): Images+Text+State = prefix (0..2), Actions = 3
  if (r <= 2) return c <= 2;
  return true;
}

const MASK_INFO = {
  prefix: {
    label: 'Block-Causal (Prefix-LM)',
    cacheable: true,
    summary:
      'Images, text, and state read each other freely; actions read the prefix plus themselves, never the reverse. Because the prefix never sees noisy actions, you compute the big VLM once and reuse its KV cache for all S denoising steps (used in π₀.₅ and, with an extra causal action step, SmolVLA).',
  },
  causal: {
    label: 'Causal (GPT-style)',
    cacheable: true,
    summary:
      'Every group can only look left at earlier positions. Good for generating tokens one at a time, though it stops images from seeing the task instruction inside the same encoder pass.',
  },
  bidi: {
    label: 'Bidirectional (Full)',
    cacheable: false,
    summary:
      'Every token reads every other token. Maximum cross-modal mixing (like X-VLA’s 24-layer policy transformer), so inside those shared layers, changing noisy actions changes every token’s Keys and Values at every denoising step.',
  },
};

const AR_TOKEN_LABELS = ['Δx', 'Δy', 'Δz', 'Δr', 'Δp', 'Δψ', 'grip'];

const WIRING_ARCH_PRESETS = [
  {
    id: 'pi05',
    group: 'bench',
    name: 'π₀.₅',
    sub: '4.1B',
    color: PAL.violet,
    maskMode: 'prefix',
    step: 10,
    stopGrad: true,
    stepKind: 'denoise',
    stateIsolated: false,
    hasState: true,
    encRunsOnce: true,
    vlmTitle: 'PaliGemma-3B',
    vlmRole: 'Images + Text + State (18L)',
    vlmSub1: 'Gemma-2B + SigLIP-400M',
    vlmSub2: 'Discretized text state',
    actTitle: 'Gemma-300M',
    actRole: 'Joint MoE action expert',
    actFoot: 'Refines H = 50 (exec 10)',
    fwdLabel: 'Cached K, V',
    gradBadge: 'ON (KV .detach)',
    gradNote: 'Noisy flow gradients stop at prefix K, V; FAST + text supervise VLM',
    horizon: 'H = 50 · exec 10',
    linkLabel: 'Joint MoE + adaRMSNorm',
    actionSelfLabel: 'BiDi (50 steps)',
    cellNote: { '3-3': 'bidi', '3-0': '1-way', '3-1': '1-way', '3-2': '1-way' },
    traceTitle: 'Compute per chunk (illustrative · 1× VLM + S× expert)',
    summary:
      'π₀.₅ prefills images, prompt, and discretized text state once in PaliGemma-3B, then runs Gemma-300M inside one shared SDPA call per layer for S = 10 Euler steps over a bidirectional H = 50 chunk (exec 10). During training, Knowledge Insulation calls .detach() on prefix K, V so flow-matching loss never overwrites VLM semantics.',
  },
  {
    id: 'smolvla',
    group: 'bench',
    name: 'SmolVLA',
    sub: '450M',
    color: PAL.cobalt,
    maskMode: 'prefix',
    step: 10,
    stopGrad: false,
    stepKind: 'denoise',
    stateIsolated: true,
    hasState: true,
    encRunsOnce: true,
    vlmTitle: 'SmolVLM2 (16L)',
    vlmRole: 'Images + Text (+ State)',
    vlmSub1: '64 PixelShuffle tok/cam',
    vlmSub2: 'State isolated (att_mask=1)',
    actTitle: '16L Action Expert',
    actRole: '0.75× width · interleaved',
    actFoot: 'Refines H = 50 (exec 10)',
    fwdLabel: 'Cached K, V',
    gradBadge: 'OFF (VLM often frozen)',
    gradNote: 'No KV .detach(); VLM weights are frozen in expert-only tuning',
    gradSvgTop: 'no .detach()',
    gradSvgBot: 'frozen in expert tuning',
    horizon: 'H = 50 · exec 10',
    linkLabel: 'Odd: cross-attn · Even: self',
    actionSelfLabel: 'Causal (aᵢ reads a₁…aᵢ)',
    cellNote: { '3-3': 'causal', '3-0': 'odd L', '3-1': 'odd L', '3-2': 'odd L' },
    traceTitle: 'Compute per chunk (illustrative · 1× VLM + S× expert)',
    summary:
      'SmolVLA caches the bidirectional [Images, Text] prefix plus 1 isolated State token (att_mask = 1) once per chunk in a truncated 16-layer SmolVLM2. Even expert layers run strictly causal self-attention across the 50 action steps (aᵢ sees a₁…aᵢ only), while odd layers cross-attend into the cached prefix K, V for S = 10 flow steps.',
  },
  {
    id: 'xvla',
    group: 'bench',
    name: 'X-VLA',
    sub: '879M',
    color: PAL.teal,
    maskMode: 'bidi',
    step: 10,
    stopGrad: false,
    stepKind: 'denoise',
    stateIsolated: false,
    hasState: true,
    encRunsOnce: true,
    vlmTitle: 'Florence-2 Enc',
    vlmRole: 'Main cam + prompt (1×)',
    vlmSub1: 'DaViT + BART (no decoder)',
    vlmSub2: 'Wrist skips to 24L DiT',
    actTitle: '24L Policy DiT',
    actRole: 'Unmasked BiDi + 32 SP',
    actFoot: 'Predicts â₀ · H = 30 (exec 30)',
    fwdLabel: 'Enc feats (1×)',
    gradBadge: 'OFF (enc. frozen few-shot)',
    gradNote: 'No KV .detach(); few-shot tuning freezes Florence-2, tunes soft prompts + DiT',
    gradSvgTop: 'no .detach()',
    gradSvgBot: 'frozen in few-shot',
    horizon: 'H = 30 · exec 30',
    linkLabel: 'Concat w/ wrist + 32 SP',
    actionSelfLabel: 'Full BiDi (all mix)',
    cellNote: { '3-3': 'bidi' },
    traceTitle: 'Compute per chunk (illustrative · enc 1×, 24L DiT S×)',
    summary:
      'X-VLA runs Florence-2’s encoder once on the main camera and prompt (decoder dropped; wrist camera bypasses it). Every token—encoded features, wrist view, 32 soft prompts, and noisy actions with proprio + t—then enters an unmasked 24-layer bidirectional transformer, so all shared K, V are recomputed at each of the S = 10 steps.',
  },
  {
    id: 'groot',
    group: 'wider',
    name: 'GR00T N1',
    sub: '2.2B',
    color: PAL.emerald,
    maskMode: 'prefix',
    step: 4,
    stopGrad: false,
    stepKind: 'denoise',
    stateIsolated: true,
    hasState: true,
    encRunsOnce: true,
    vlmTitle: 'Eagle-2 VLM',
    vlmRole: 'System 2 · layer-12 tap',
    vlmSub1: 'Images + text embeddings',
    vlmSub2: 'State enters Sys 1 MLP',
    actTitle: 'Flow DiT (Sys 1)',
    actRole: 'Alt. cross / self-attn',
    actFoot: 'Refines H = 16 · 4 steps',
    fwdLabel: 'L12 feats (1×)',
    gradBadge: 'OFF (joint end-to-end)',
    gradNote: 'System 2 and System 1 trained jointly end-to-end (no KV .detach())',
    gradSvgTop: 'joint end-to-end',
    gradSvgBot: 'updates Eagle-2',
    horizon: 'H = 16',
    linkLabel: 'Cross-attn (Eagle-2 L12)',
    actionSelfLabel: 'Self-attn (16 steps)',
    cellNote: { '3-3': 'self', '3-0': 'cross', '3-1': 'cross' },
    traceTitle: 'Compute per chunk (illustrative · 1× L12 + 4× DiT)',
    summary:
      'GR00T-N1-2B taps intermediate layer-12 features from Eagle-2 once per chunk (System 2) and feeds them via cross-attention into an alternating cross/self-attention Flow DiT (System 1) with per-robot MLP adapters. Just S = 4 denoising steps produce an H = 16 chunk, trained jointly end-to-end.',
  },
  {
    id: 'openvla',
    group: 'wider',
    name: 'OpenVLA',
    sub: '7B',
    color: PAL.amber,
    maskMode: 'causal',
    step: 7,
    stopGrad: false,
    stepKind: 'ar',
    stateIsolated: false,
    hasState: false,
    encRunsOnce: true,
    vlmTitle: 'OpenVLA-7B',
    vlmRole: 'Prefill (images + text)',
    vlmSub1: 'SigLIP + DINOv2 + Llama-2',
    vlmSub2: 'No proprioception input',
    actTitle: 'Same 7B LLM',
    actRole: '256-bin AR (1 tok / pass)',
    actFoot: '1 step (H = 1) · 7 tokens',
    fwdLabel: 'Cached K, V',
    gradBadge: 'OFF (single 7B trunk)',
    gradNote: 'Unified 7B LLM trained with next-token cross-entropy (no flow head)',
    gradSvgTop: 'single 7B trunk',
    gradSvgBot: 'CE loss updates LLM',
    horizon: 'H = 1 · exec 1',
    linkLabel: 'Unified causal decoder',
    actionSelfLabel: 'Causal (7 bin tokens)',
    cellNote: { '3-3': 'AR' },
    traceTitle: 'Compute per step (illustrative · prefill 1×, 1-tok × S)',
    summary:
      'Base OpenVLA omits robot proprioception and treats one 7-D action step (H = 1) as 7 sequential 256-bin text tokens inside one unified 7B Llama-2 model. KV caching skips recomputing the image + prompt prefix, yet decoding 7 tokens one by one through a 7B model still caps control at ~3–5 Hz.',
  },
  {
    id: 'openvla_oft',
    group: 'wider',
    name: 'OpenVLA-OFT',
    sub: '7B',
    color: PAL.orange,
    maskMode: 'bidi',
    step: 1,
    stopGrad: false,
    stepKind: 'oneshot',
    stateIsolated: false,
    hasState: true,
    encRunsOnce: true,
    vlmTitle: 'OpenVLA-7B',
    vlmRole: 'Unified 1-pass + LoRA',
    vlmSub1: 'Adds wrist cam + proprio',
    vlmSub2: 'Optional FiLM conditioning',
    actTitle: 'Parallel L₁ MLP',
    actRole: 'Empty [□] action slots',
    actFoot: 'All H steps in 1 pass',
    fwdLabel: 'Hidden states',
    gradBadge: 'OFF (LoRA end-to-end)',
    gradNote: 'Unified 7B trunk adapted with LoRA + continuous L₁ loss (no .detach())',
    gradSvgTop: 'LoRA end-to-end',
    gradSvgBot: 'L₁ loss updates trunk',
    horizon: 'H-step chunk (1 pass)',
    linkLabel: 'Parallel BiDi slots → L₁ MLP',
    actionSelfLabel: 'BiDi (all H slots)',
    cellNote: { '3-3': 'bidi' },
    traceTitle: 'Compute per chunk (illustrative · single 1-pass chunk)',
    summary:
      'OpenVLA-OFT drops the 7-token AR loop and replaces it with empty [□] action slots decoded in parallel under bidirectional attention, regressed through a continuous L₁ MLP head in S = 1 forward pass (~26× faster fine-tuned inference). Because S = 1, bidirectional masking pays zero KV-cache penalty (1.0×).',
  },
];

function getPresetHoverReadout(preset, r, c) {
  if (!preset) return null;
  if (preset.id === 'openvla' && (r === 2 || c === 2)) {
    return 'Base OpenVLA omits robot proprioception (State) and predicts 7 discrete delta-bin tokens from images and language alone. OpenVLA-OFT adds state back.';
  }
  if (preset.id === 'smolvla') {
    if (r <= 1 && c === 2) {
      return 'SmolVLA assigns State att_mask = 1, so Images and Text never attend forward to robot state — keeping the vision-language prefix isolated.';
    }
    if (r === 3 && c === 3) {
      return 'SmolVLA sets att_masks += [1] × 50: in even expert layers (0, 2, …, 14), action step aᵢ attends strictly causally to a₁…aᵢ, never future steps (see Figure 3).';
    }
    if (r === 3 && c <= 2) {
      return 'In odd expert layers (1, 3, …, 15), SmolVLA’s action queries cross-attend into the cached VLM prefix K, V (even layers run causal action self-attention).';
    }
  }
  if (preset.id === 'groot' && r <= 1 && c === 2) {
    return 'In GR00T N1, proprioception enters System 1 (the Flow DiT) via an embodiment-specific MLP, so Eagle-2’s layer-12 vision-language tokens do not attend to state.';
  }
  if (preset.id === 'pi05') {
    if (r === 3 && c <= 2) {
      return 'In π₀.₅, action queries read the cached PaliGemma-3B prefix K, V one-way inside one joint SDPA call. During training, prefix K, V are .detach()ed (Knowledge Insulation).';
    }
    if (r === 3 && c === 3) {
      return 'π₀.₅ sets att_masks += [1] + [0] × 49, so all 50 action tokens attend bidirectionally to each other on every denoising step.';
    }
  }
  if (preset.id === 'xvla') {
    return 'Inside X-VLA’s 24-layer SoftPromptedTransformer, there is zero attention mask: Florence-2 features, wrist tokens, 32 soft prompts, and noisy actions (with proprio + t) all read each other on every step.';
  }
  return null;
}

export function VlaPrimerWiringChart({
  archPresets = null,
  title = 'Figure 2 · Attention Masks, KV Caching & Stopping Gradients',
  subtitle = 'Switch the mask, hover any (Query, Key) cell, and drag S (denoising passes refining one whole H-step chunk) to see why KV caching matters.',
  takeaway = 'KV caching is irrelevant for 1-shot heads (S = 1), yet essential at S = 10–20: blocking “prefix looks at actions” lets the big VLM run once while the tiny action head loops S times to smooth the entire H-step chunk.',
  footerNote = 'Illustrative schematic (not measured ms). S counts iterative denoising passes over one whole H-step chunk (not chunk length H or executed steps H_exec); K denotes attention Keys. The trace assumes 1 VLM pass = 6u and 1 action-head pass = 1u (roughly echoing ~2B vs. ~300M weights); the chunk sparkline is a toy curve showing diminishing refinement error as S grows. In X-VLA, Florence-2 runs once before the 24-layer unmasked policy transformer iterates.',
  dataChartId = 'vla-primer-wiring',
} = {}) {
  const hasPresets = Array.isArray(archPresets) && archPresets.length > 0;
  const initialPreset = hasPresets ? archPresets[0] : null;
  const [presetId, setPresetId] = useState(initialPreset ? initialPreset.id : null);
  const [maskMode, setMaskMode] = useState(initialPreset ? initialPreset.maskMode : 'prefix');
  const [stopGrad, setStopGrad] = useState(initialPreset ? initialPreset.stopGrad : true);
  const [step, setStep] = useState(initialPreset ? initialPreset.step : 10);
  const [playing, setPlaying] = useState(false);
  const [playStep, setPlayStep] = useState(initialPreset ? initialPreset.step : 10);
  const [hoverCell, setHoverCell] = useState(null);

  const basePreset = hasPresets ? archPresets.find((p) => p.id === presetId) || null : null;
  const isModified = Boolean(
    basePreset &&
      (maskMode !== basePreset.maskMode || step !== basePreset.step || stopGrad !== basePreset.stopGrad)
  );
  const activePreset = !isModified ? basePreset : null;

  useEffect(() => {
    if (!playing) return undefined;
    const delay = step > 12 ? 130 : 210;
    let cur = 1;
    const timer = window.setInterval(() => {
      if (cur >= step) {
        window.clearInterval(timer);
        setPlaying(false);
        return;
      }
      cur += 1;
      setPlayStep(cur);
    }, delay);
    return () => window.clearInterval(timer);
  }, [playing, step]);

  const setStepsAndStop = (nextK) => {
    setPlaying(false);
    setStep(nextK);
    setPlayStep(nextK);
  };

  const applyPreset = (preset) => {
    setPlaying(false);
    setPresetId(preset.id);
    setMaskMode(preset.maskMode);
    setStopGrad(preset.stopGrad);
    setStep(preset.step);
    setPlayStep(preset.step);
    setHoverCell(null);
  };

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    setPlayStep(1);
    setPlaying(true);
  };

  const cellAllowed = (r, c) => {
    if (activePreset && !activePreset.hasState && (r === 2 || c === 2)) return false;
    if (activePreset && activePreset.stateIsolated && r <= 1 && c === 2) return false;
    return canAttend(maskMode, r, c);
  };

  const meta = MASK_INFO[maskMode];
  const isXvla = activePreset?.id === 'xvla';
  const isAr = activePreset?.stepKind === 'ar';
  const isOneShot = activePreset?.stepKind === 'oneshot';
  const vlmRuns = meta.cacheable ? 1 : step;
  const cachedCost = VLM_COST + step * ACT_COST;
  const uncachedCost = step * (VLM_COST + ACT_COST);
  const ratio = (uncachedCost / cachedCost).toFixed(1);
  const vlmSavedPct = Math.round(((step - 1) / step) * 100);
  const displayStep = playing ? Math.min(playStep, step) : step;
  const regime = getRegimeTag(displayStep);
  const spark = buildSparklinePaths(displayStep);

  const trackX = 88;
  const trackW = 412;
  const pxPerUnit = trackW / MAX_TRACE_UNITS;
  const cachedEndX = trackX + cachedCost * pxPerUnit;
  const uncachedEndX = trackX + uncachedCost * pxPerUnit;
  const savedSpanW = Math.max(0, uncachedEndX - cachedEndX);
  const vlmBoxW = VLM_COST * pxPerUnit;

  const stepInsight =
    step <= 1
      ? 'At S = 1 (like one-shot ACT or OpenVLA-OFT), the VLM runs once either way, so KV caching saves nothing (1.0×) — while an iterative denoiser gets only one coarse jump over the whole H-step chunk.'
      : step <= 4
      ? `At S = ${step}, caching already drops VLM passes from ${step} to 1 (${vlmSavedPct}% fewer; ${ratio}× less total illustrative work), though the refined H-step chunk still retains noticeable roughness.`
      : step <= 12
      ? `At S = ${step} (typical flow matching), KV caching cuts VLM runs from ${step} to 1 (${vlmSavedPct}% fewer) and shrinks illustrative total work from ${uncachedCost}u to ${cachedCost}u (${ratio}× less) while yielding a smooth H-step chunk.`
      : `At S = ${step} (typical few-step diffusion), smoothness barely improves beyond S ≈ 10, yet uncached work balloons to ${uncachedCost}u while cached work stays compact at ${cachedCost}u (${ratio}× less).`;

  const readoutText = hoverCell
    ? (() => {
        const [r, c] = hoverCell;
        const custom = getPresetHoverReadout(activePreset, r, c);
        if (custom) return custom;
        const ok = cellAllowed(r, c);
        if (ok) {
          return `${GROUPS[r]} CAN read ${GROUPS[c]} under ${meta.label} masking (information flows ${GROUPS[c]} → ${GROUPS[r]}).`;
        }
        return `${GROUPS[r]} CANNOT read ${GROUPS[c]} (masked out). Keeping this cell blocked prevents later blocks from altering ${GROUPS[r]}’s cached Keys and Values.`;
      })()
    : activePreset
    ? activePreset.summary
    : `${stepInsight} ${meta.summary}`;

  const vlmActiveNow = playing && (displayStep === 1 || (!meta.cacheable && !activePreset?.encRunsOnce));
  const vlmBadgeText = isXvla
    ? playing
      ? displayStep === 1
        ? 'Enc pass 1…'
        : `In DiT #${displayStep}/${step}`
      : `Enc 1× (DiT: ${step}×)`
    : isOneShot
    ? playing
      ? 'Single pass…'
      : 'Runs 1× (1-pass)'
    : playing
    ? meta.cacheable
      ? displayStep === 1
        ? 'Running pass 1…'
        : 'Cached ✓ (skipped)'
      : `Re-running #${displayStep}/${step}`
    : `Runs ${vlmRuns}× ${meta.cacheable ? '(cached!)' : '(no cache)'}`;

  const actBadgeText = playing
    ? isAr
      ? `Token ${displayStep} of ${step}`
      : `Step ${displayStep} of ${step}`
    : isXvla
    ? `Re-mixes all ${step}×`
    : isAr
    ? `${step} sequential toks`
    : isOneShot
    ? 'Runs 1× (parallel)'
    : `Loops ${step}× (fast)`;

  const sliderPrefix = isAr ? 'AR token passes' : isOneShot ? 'Forward passes' : 'Denoising steps';
  const benchPresets = hasPresets ? archPresets.filter((p) => p.group === 'bench') : [];
  const widerPresets = hasPresets ? archPresets.filter((p) => p.group === 'wider') : [];
  const maskShort = maskMode === 'prefix' ? 'Block-Causal' : maskMode === 'causal' ? 'Causal' : 'Bidirectional';
  const gradSvgTop = stopGrad ? 'detach() blocks' : activePreset?.gradSvgTop || 'flow grad updates';
  const gradSvgBot = stopGrad ? 'flow gradients' : activePreset?.gradSvgBot || 'VLM weights';
  const presetAccent = activePreset ? activePreset.color : PAL.violet;
  const actColor = presetAccent === PAL.cobalt ? PAL.violet : presetAccent;
  const sparkPredColor =
    presetAccent === PAL.emerald || presetAccent === PAL.teal ? PAL.violet : actColor;

  return (
    <PrimerCard
      dataChartId={dataChartId}
      title={title}
      subtitle={subtitle}
      takeaway={takeaway}
      tabs={[
        { id: 'prefix', label: 'Block-Causal' },
        { id: 'causal', label: 'Causal' },
        { id: 'bidi', label: 'Bidirectional' },
      ]}
      activeTab={maskMode}
      onTabChange={(id) => {
        setPlaying(false);
        setMaskMode(id);
      }}
      readout={
        <div>
          <div className="sci-readout-pills">
            {isXvla ? (
              <span className="sci-readout-pill">
                Shared 24L DiT: <strong>{step}×</strong> (Florence-2: 1×)
              </span>
            ) : (
              <span className="sci-readout-pill">
                {isAr ? 'Prefill runs:' : 'VLM runs:'} <strong>{vlmRuns}×</strong> (
                {step <= 1 ? '1-pass' : meta.cacheable ? `−${vlmSavedPct}%` : 'no cache'})
              </span>
            )}
            <span className="sci-readout-pill">
              {isAr ? 'Token passes:' : isXvla ? 'DiT steps:' : 'Action runs:'}{' '}
              <strong>{step}×</strong>
            </span>
            <span className="sci-readout-pill">
              Illustrative cost:{' '}
              <strong>{meta.cacheable ? `${cachedCost}u` : `${uncachedCost}u`}</strong>
              {step > 1 && meta.cacheable ? ` (${ratio}× less)` : ''}
            </span>
            <span className="sci-readout-pill">
              {isAr || isOneShot ? 'Gradients:' : 'Flow grad to VLM:'}{' '}
              <strong style={{ color: stopGrad ? PAL.rose : PAL.emerald }}>
                {stopGrad ? 'Blocked (detach)' : activePreset?.gradBadge || 'Open'}
              </strong>
            </span>
          </div>
          <div className="sci-readout-region">{readoutText}</div>
        </div>
      }
      footerNote={footerNote}
    >
      {hasPresets && (
        <>
          <div className="vla-wiring-preset-bar" role="group" aria-label="Architecture presets">
            <span className="vla-wiring-preset-group">
              <span className="vla-primer-ctrl-label">Part 2:</span>
              {benchPresets.map((p) => {
                const selected = activePreset?.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    data-arch-preset={p.id}
                    aria-pressed={selected}
                    className={`vla-primer-pill vla-wiring-preset-btn ${selected ? 'is-active' : ''}`}
                    onClick={() => applyPreset(p)}
                  >
                    <i className="vla-wiring-preset-dot" style={{ background: p.color }} />
                    {p.name}
                    <span className="vla-wiring-preset-sub">{p.sub}</span>
                  </button>
                );
              })}
            </span>
            {widerPresets.length > 0 && (
              <>
                <span className="vla-wiring-preset-sep" aria-hidden="true" />
                <span className="vla-wiring-preset-group">
                  <span className="vla-primer-ctrl-label">Wider:</span>
                  {widerPresets.map((p) => {
                    const selected = activePreset?.id === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        data-arch-preset={p.id}
                        aria-pressed={selected}
                        className={`vla-primer-pill vla-wiring-preset-btn ${selected ? 'is-active' : ''}`}
                        onClick={() => applyPreset(p)}
                      >
                        <i className="vla-wiring-preset-dot" style={{ background: p.color }} />
                        {p.name}
                        <span className="vla-wiring-preset-sub">{p.sub}</span>
                      </button>
                    );
                  })}
                </span>
              </>
            )}
            {isModified && basePreset && (
              <span className="vla-wiring-custom-wrap">
                <span className="vla-wiring-custom-badge" data-wiring-custom="true">
                  Custom · edited from {basePreset.name}
                </span>
                <button
                  type="button"
                  className="vla-primer-pill vla-wiring-reset-btn"
                  onClick={() => applyPreset(basePreset)}
                >
                  ↺ Reset
                </button>
              </span>
            )}
          </div>

          <div className="vla-wiring-spec-strip" aria-label="Selected architecture components">
            <span className="vla-wiring-spec-chip">
              <span>Mask:</span> <strong>{maskShort}</strong>
            </span>
            {activePreset ? (
              <>
                <span className="vla-wiring-spec-chip">
                  <span>Actions:</span> <strong>{activePreset.actionSelfLabel}</strong>
                </span>
                <span className="vla-wiring-spec-chip">
                  <span>Wiring:</span> <strong>{activePreset.linkLabel}</strong>
                </span>
                <span className="vla-wiring-spec-chip">
                  <span>Horizon:</span> <strong>{activePreset.horizon}</strong>
                </span>
              </>
            ) : (
              <span className="vla-wiring-spec-chip">
                <span>Mode:</span> <strong>Custom what-if (no fixed architecture)</strong>
              </span>
            )}
            <span className="vla-wiring-spec-chip">
              <span>Stop-grad:</span>{' '}
              <strong style={{ color: stopGrad ? PAL.rose : PAL.emerald }}>
                {stopGrad ? 'ON (.detach)' : activePreset?.gradBadge || 'OFF'}
              </strong>
            </span>
          </div>
        </>
      )}

      <div className="vla-primer-controls">
        <span className="vla-primer-ctrl-label">Inference:</span>
        <label className="vla-primer-slider-label">
          <span>
            {sliderPrefix} <i>S</i> = {step}
          </span>
          <input
            type="range"
            min="1"
            max={MAX_DENOISE_STEPS}
            value={step}
            onChange={(e) => setStepsAndStop(Number(e.target.value))}
          />
        </label>
        {STEP_PRESETS.map((p) => (
          <button
            key={p.k}
            type="button"
            className={`vla-primer-pill ${step === p.k ? 'is-active' : ''}`}
            onClick={() => setStepsAndStop(p.k)}
          >
            {p.label}
          </button>
        ))}
        <button
          type="button"
          className={`vla-primer-pill ${playing ? 'is-active' : ''}`}
          onClick={togglePlay}
        >
          {playing ? `■ Stop (${displayStep}/${step})` : '▶ Play trace'}
        </button>
      </div>

      <div className="vla-primer-controls vla-primer-controls-sub">
        <span className="vla-primer-ctrl-label">Training:</span>
        <button
          type="button"
          className={`vla-primer-pill ${stopGrad ? 'is-active is-rose' : ''}`}
          aria-pressed={stopGrad}
          onClick={() => setStopGrad((v) => !v)}
        >
          {stopGrad ? 'Stop-gradient ON (Knowledge Insulation)' : 'Stop-gradient OFF (end-to-end)'}
        </button>
        {activePreset?.gradNote && (
          <span className="vla-wiring-grad-hint">{activePreset.gradNote}</span>
        )}
      </div>

      <div className="vla-primer-split">
        {/* Left: 4x4 conceptual mask */}
        <svg
          viewBox="0 0 290 235"
          width="100%"
          role="img"
          aria-label="4 by 4 conceptual attention mask matrix"
          style={{ touchAction: 'pan-y', display: 'block', maxWidth: '310px', margin: '0 auto' }}
          onMouseLeave={() => setHoverCell(null)}
        >
          <text x="165" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-subtle)">
            KEY (WHO IS READ) →
          </text>
          {GROUPS.map((g, c) => (
            <text
              key={`col-${g}`}
              x={92 + c * 48}
              y="36"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill={activePreset && !activePreset.hasState && c === 2 ? 'var(--text-subtle)' : 'var(--text-muted)'}
              opacity={activePreset && !activePreset.hasState && c === 2 ? 0.55 : 1}
            >
              {g}
            </text>
          ))}
          {GROUPS.map((g, r) => (
            <g key={`row-${g}`}>
              <text
                x="60"
                y={69 + r * 42}
                textAnchor="end"
                fontSize="10"
                fontWeight="600"
                fill={activePreset && !activePreset.hasState && r === 2 ? 'var(--text-subtle)' : 'var(--text-muted)'}
                opacity={activePreset && !activePreset.hasState && r === 2 ? 0.55 : 1}
              >
                {g}
              </text>
              {GROUPS.map((_, c) => {
                const isAbsentState = Boolean(activePreset && !activePreset.hasState && (r === 2 || c === 2));
                const ok = cellAllowed(r, c);
                const isActionToPrefix = r === 3 && c <= 2;
                const isHov = hoverCell && hoverCell[0] === r && hoverCell[1] === c;
                const fill = isAbsentState || !ok
                  ? 'var(--bg-subtle)'
                  : isActionToPrefix
                  ? PAL.teal
                  : r === 3 && c === 3
                  ? actColor
                  : PAL.cobalt;
                const note = ok && activePreset?.cellNote ? activePreset.cellNote[`${r}-${c}`] : null;
                return (
                  <g
                    key={`cell-${r}-${c}`}
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setHoverCell([r, c])}
                    onClick={() => setHoverCell([r, c])}
                  >
                    <rect
                      x={70 + c * 48}
                      y={46 + r * 42}
                      width="44"
                      height="36"
                      rx="3"
                      fill={fill}
                      fillOpacity={isAbsentState ? 0.45 : ok ? (isHov ? 0.92 : 0.28) : 0.9}
                      stroke={isHov ? 'var(--text)' : ok ? fill : 'var(--border)'}
                      strokeWidth={isHov ? 1.8 : 1}
                      strokeDasharray={isAbsentState ? '2 2' : undefined}
                    />
                    <text
                      x={92 + c * 48}
                      y={note ? 63 + r * 42 : 68 + r * 42}
                      textAnchor="middle"
                      fontSize={isAbsentState ? '8.2' : '11'}
                      fontWeight="700"
                      fill={isAbsentState ? 'var(--text-subtle)' : ok ? (isHov ? '#ffffff' : 'var(--text)') : 'var(--text-subtle)'}
                      opacity={isAbsentState ? 0.7 : 1}
                    >
                      {isAbsentState ? 'n/a' : ok ? '✓' : '—'}
                    </text>
                    {note && (
                      <text
                        x={92 + c * 48}
                        y={74 + r * 42}
                        textAnchor="middle"
                        fontSize="7.3"
                        fontWeight="600"
                        fill={isHov ? '#ffffff' : 'var(--text-muted)'}
                      >
                        {note}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          ))}
        </svg>

        {/* Right: Forward KV-cache & backward stop-gradient flow */}
        <svg
          viewBox="0 0 440 235"
          width="100%"
          role="img"
          aria-label="Dual-stream diagram showing KV cache reuse and optional stop-gradient barrier"
          style={{ touchAction: 'pan-y', display: 'block' }}
        >
          {/* VLM box */}
          <rect
            x="14"
            y="34"
            width="148"
            height="156"
            rx="4"
            fill={vlmActiveNow ? PAL.cobalt : 'var(--bg-elevated)'}
            fillOpacity={vlmActiveNow ? 0.14 : 1}
            stroke={PAL.cobalt}
            strokeWidth={vlmActiveNow ? 2.6 : 1.6}
          />
          <text x="88" y="64" textAnchor="middle" fontSize="11.8" fontWeight="700" fill={PAL.cobalt}>
            {activePreset ? activePreset.vlmTitle : 'Pretrained VLM'}
          </text>
          <text x="88" y="82" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
            {activePreset ? activePreset.vlmRole : 'Images + Text (+ State)'}
          </text>
          <rect x="26" y="98" width="124" height="30" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="88" y="117" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
            {vlmBadgeText}
          </text>
          <text x="88" y="152" textAnchor="middle" fontSize="9" fill="var(--text-subtle)">
            {activePreset ? activePreset.vlmSub1 : 'Big brain · semantic'}
          </text>
          <text x="88" y="166" textAnchor="middle" fontSize="9" fill="var(--text-subtle)">
            {activePreset ? activePreset.vlmSub2 : 'knowledge from web'}
          </text>

          {/* Forward arrow */}
          <line x1="162" y1="86" x2="268" y2="86" stroke={PAL.teal} strokeWidth="2.2" />
          <polygon points="268,80 278,86 268,92" fill={PAL.teal} />
          <rect x="174" y="60" width="90" height="20" rx="3" fill="var(--bg-subtle)" stroke={PAL.teal} strokeWidth="1" />
          <text x="219" y="74" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={PAL.teal}>
            {activePreset ? activePreset.fwdLabel : 'Forward K, V'}
          </text>

          {/* Backward gradient arrow */}
          <line
            x1="278"
            y1="144"
            x2={stopGrad ? 228 : 172}
            y2="144"
            stroke={PAL.rose}
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          {!stopGrad ? (
            <polygon points="172,138 162,144 172,150" fill={PAL.rose} />
          ) : (
            <g>
              <line x1="220" y1="126" x2="220" y2="162" stroke={PAL.rose} strokeWidth="3" />
              <circle cx="220" cy="144" r="10" fill={PAL.rose} />
              <text x="220" y="148" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                ×
              </text>
            </g>
          )}
          <text x="219" y="171" textAnchor="middle" fontSize="8.6" fontWeight="600" fill={PAL.rose}>
            <tspan x="219" dy="0">
              {gradSvgTop}
            </tspan>
            <tspan x="219" dy="11">
              {gradSvgBot}
            </tspan>
          </text>

          {/* Action Expert box */}
          <rect
            x="280"
            y="48"
            width="146"
            height="128"
            rx="4"
            fill={playing ? actColor : 'var(--bg-elevated)'}
            fillOpacity={playing ? 0.1 : 1}
            stroke={actColor}
            strokeWidth={playing ? 2.2 : 1.6}
          />
          <text x="353" y="76" textAnchor="middle" fontSize="11.8" fontWeight="700" fill={actColor}>
            {activePreset ? activePreset.actTitle : 'Action Expert'}
          </text>
          <text x="353" y="94" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
            {activePreset ? activePreset.actRole : 'Denoises noisy chunk'}
          </text>
          <rect x="296" y="106" width="114" height="26" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="353" y="123" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
            {actBadgeText}
          </text>
          {/* S mini pass ticks */}
          {Array.from({ length: step }).map((_, i) => {
            const slotW = 114 / MAX_DENOISE_STEPS;
            const totalW = step * slotW;
            const startX = 353 - totalW / 2;
            const done = !playing || i < displayStep;
            const cur = playing && i === displayStep - 1;
            return (
              <rect
                key={`at-${i}`}
                x={startX + i * slotW + 0.5}
                y={cur ? 139 : 141}
                width={Math.max(2.5, slotW - 1.2)}
                height={cur ? 10 : 7}
                rx="1"
                fill={actColor}
                fillOpacity={done ? (cur ? 1 : 0.78) : 0.2}
              />
            );
          })}
          <text x="353" y="164" textAnchor="middle" fontSize="8.8" fill="var(--text-subtle)">
            {activePreset ? activePreset.actFoot : 'Refines all H steps each pass'}
          </text>
        </svg>
      </div>

      {/* Bottom strip: live proportional compute trace + toy chunk smoothness */}
      <div className="vla-primer-trace-grid">
        <div className="vla-primer-trace-panel">
          <div className="vla-primer-panel-head">
            <span>{activePreset ? activePreset.traceTitle : 'Compute per chunk (illustrative trace)'}</span>
            <span className="vla-primer-panel-legend">
              <span>
                <i style={{ background: PAL.cobalt }} />
                {isXvla ? 'Shared (6u)' : isAr ? 'Prefill (6u)' : 'VLM (6u)'}
              </span>
              <span>
                <i style={{ background: actColor }} />
                {isAr ? '1-tok (1u)' : 'Action (1u)'}
              </span>
            </span>
          </div>
          <svg
            viewBox="0 0 580 112"
            width="100%"
            role="img"
            aria-label="Illustrative compute trace comparing cached KV reuse against running the VLM on every denoising step"
            style={{ touchAction: 'pan-y', display: 'block' }}
          >
            {/* Subtle track gridlines */}
            {[0, 70, 140].map((u) => {
              const gx = trackX + u * pxPerUnit;
              return (
                <g key={`gl-${u}`}>
                  <line x1={gx} y1="12" x2={gx} y2="90" stroke="var(--border)" strokeDasharray="2 3" />
                  <text x={gx} y="104" textAnchor="middle" fontSize="8.8" fill="var(--text-subtle)">
                    {u}u
                  </text>
                </g>
              );
            })}

            {/* Row A: With KV cache */}
            <g opacity={meta.cacheable ? 1 : 0.42}>
              <text x="80" y="29" textAnchor="end" fontSize="10" fontWeight="700" fill={meta.cacheable ? 'var(--text)' : 'var(--text-muted)'}>
                KV cached
              </text>
              <text x="80" y="41" textAnchor="end" fontSize="8.4" fill="var(--text-subtle)">
                {meta.cacheable ? 'active mask' : 'comparison'}
              </text>
              <rect x={trackX} y="19" width={trackW} height="26" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.8" />
              {/* Saved compute shaded span */}
              {savedSpanW > 2 && (
                <g>
                  <rect
                    x={cachedEndX}
                    y="19"
                    width={savedSpanW}
                    height="26"
                    fill={PAL.teal}
                    fillOpacity="0.14"
                    stroke={PAL.teal}
                    strokeWidth="0.9"
                    strokeDasharray="3 2"
                  />
                  {savedSpanW >= 96 && (
                    <text
                      x={cachedEndX + savedSpanW / 2}
                      y="35"
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="700"
                      fill={PAL.teal}
                    >
                      saved ({ratio}× less)
                    </text>
                  )}
                </g>
              )}
              {/* Single VLM block */}
              <rect
                x={trackX + 0.5}
                y="20"
                width={Math.max(4, vlmBoxW - 0.8)}
                height="24"
                rx="2"
                fill={PAL.cobalt}
                stroke={playing && meta.cacheable && displayStep === 1 ? 'var(--text)' : 'none'}
                strokeWidth="1.4"
              />
              {/* S action-head ticks */}
              {Array.from({ length: step }).map((_, i) => {
                const ax = trackX + vlmBoxW + i * pxPerUnit;
                const active = !playing || !meta.cacheable || i < displayStep;
                const cur = playing && meta.cacheable && i === displayStep - 1;
                return (
                  <rect
                    key={`ca-${i}`}
                    x={ax + 0.25}
                    y={cur ? 18 : 20}
                    width={Math.max(1.5, pxPerUnit - 0.5)}
                    height={cur ? 28 : 24}
                    rx="0.8"
                    fill={actColor}
                    fillOpacity={active ? 0.95 : 0.22}
                  />
                );
              })}
              <text x="572" y="36" textAnchor="end" fontSize="10.5" fontWeight="700" fill={PAL.teal}>
                {cachedCost}u
              </text>
            </g>

            {/* Row B: Without KV cache */}
            <g opacity={!meta.cacheable ? 1 : 0.62}>
              <text x="80" y="67" textAnchor="end" fontSize="10" fontWeight="700" fill={!meta.cacheable ? 'var(--text)' : 'var(--text-muted)'}>
                No cache
              </text>
              <text x="80" y="79" textAnchor="end" fontSize="8.4" fill="var(--text-subtle)">
                {!meta.cacheable ? 'active mask' : 'if uncached'}
              </text>
              <rect x={trackX} y="57" width={trackW} height="26" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.8" />
              {Array.from({ length: step }).map((_, i) => {
                const bx = trackX + i * (VLM_COST + ACT_COST) * pxPerUnit;
                const active = !playing || meta.cacheable || i < displayStep;
                const cur = playing && !meta.cacheable && i === displayStep - 1;
                return (
                  <g key={`ua-${i}`} opacity={active ? 1 : 0.24}>
                    <rect
                      x={bx + 0.4}
                      y={cur ? 55 : 58}
                      width={Math.max(4, vlmBoxW - 0.8)}
                      height={cur ? 30 : 24}
                      rx="1.5"
                      fill={PAL.cobalt}
                      fillOpacity="0.88"
                    />
                    <rect
                      x={bx + vlmBoxW + 0.2}
                      y={cur ? 55 : 58}
                      width={Math.max(1.5, pxPerUnit - 0.4)}
                      height={cur ? 30 : 24}
                      rx="0.6"
                      fill={actColor}
                    />
                  </g>
                );
              })}
              <text x="572" y="74" textAnchor="end" fontSize="10.5" fontWeight="700" fill={!meta.cacheable ? PAL.rose : 'var(--text-muted)'}>
                {uncachedCost}u
              </text>
            </g>

          </svg>
        </div>

        <div className="vla-primer-trace-panel">
          {isAr ? (
            <>
              <div className="vla-primer-panel-head">
                <span>Sequential bin decode (H = 1)</span>
                <span className="vla-primer-regime" style={{ color: PAL.amber }}>
                  AR · ~3–5 Hz
                </span>
              </div>
              <svg
                viewBox="0 0 280 112"
                width="100%"
                role="img"
                aria-label="Seven sequential discrete 256-bin action tokens decoded one by one"
                style={{ touchAction: 'pan-y', display: 'block' }}
              >
                <rect x="8" y="14" width="264" height="82" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.8" />
                <text x="140" y="30" textAnchor="middle" fontSize="8.3" fill="var(--text-subtle)">
                  256 discrete bins each · emitted 1-by-1 (not denoising)
                </text>
                {AR_TOKEN_LABELS.map((lbl, idx) => {
                  const bx = 18 + idx * 35.5;
                  const emitted = !playing || idx < displayStep;
                  const cur = playing && idx === displayStep - 1;
                  return (
                    <g key={`ar-${lbl}`}>
                      <rect
                        x={bx}
                        y={cur ? 42 : 45}
                        width="29"
                        height={cur ? 34 : 30}
                        rx="3"
                        fill={PAL.amber}
                        fillOpacity={emitted ? (cur ? 0.92 : 0.24) : 0.06}
                        stroke={emitted ? PAL.amber : 'var(--border)'}
                        strokeWidth={cur ? 1.6 : 1}
                      />
                      <text
                        x={bx + 14.5}
                        y="59"
                        textAnchor="middle"
                        fontSize="8.6"
                        fontWeight="700"
                        fill={cur ? '#ffffff' : emitted ? 'var(--text)' : 'var(--text-subtle)'}
                      >
                        {lbl}
                      </text>
                      <text
                        x={bx + 14.5}
                        y="70"
                        textAnchor="middle"
                        fontSize="7"
                        fill={cur ? '#ffffff' : 'var(--text-subtle)'}
                      >
                        #{idx + 1}
                      </text>
                      {idx < AR_TOKEN_LABELS.length - 1 && (
                        <text x={bx + 32.2} y="62" textAnchor="middle" fontSize="8" fill="var(--text-subtle)">
                          →
                        </text>
                      )}
                    </g>
                  );
                })}
                <text x="140" y="89" textAnchor="middle" fontSize="7.8" fill="var(--text-subtle)">
                  {displayStep} of {step} tokens emitted · no action chunking
                </text>
                <text x="140" y="107" textAnchor="middle" fontSize="8.4" fill="var(--text-subtle)">
                  one 7-D end-effector step (x, y, z, rot, grip)
                </text>
              </svg>
            </>
          ) : isOneShot ? (
            <>
              <div className="vla-primer-panel-head">
                <span>Parallel decode (1 pass)</span>
                <span className="vla-primer-regime" style={{ color: PAL.orange }}>
                  One-shot L₁ · ~26×
                </span>
              </div>
              <svg
                viewBox="0 0 280 112"
                width="100%"
                role="img"
                aria-label="Empty action placeholder slots decoded in parallel through a continuous L1 MLP head"
                style={{ touchAction: 'pan-y', display: 'block' }}
              >
                <rect x="8" y="14" width="264" height="82" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.8" />
                <text x="140" y="28" textAnchor="middle" fontSize="8.2" fill="var(--text-subtle)">
                  ↔ bidirectional across all H empty slots ↔
                </text>
                {['1', '2', '3', '…', 'H'].map((lbl, idx) => {
                  const bx = 26 + idx * 46;
                  return (
                    <g key={`oft-${idx}`}>
                      <rect
                        x={bx}
                        y="35"
                        width="38"
                        height="20"
                        rx="3"
                        fill={PAL.orange}
                        fillOpacity="0.18"
                        stroke={PAL.orange}
                        strokeWidth="1"
                      />
                      <text x={bx + 19} y="48.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
                        {lbl === '…' ? (
                          '…'
                        ) : (
                          <>
                            □<tspan fontSize="6.4" dy="2">{lbl}</tspan>
                          </>
                        )}
                      </text>
                      <line x1={bx + 19} y1="55" x2={bx + 19} y2="66" stroke={PAL.orange} strokeWidth="1.2" />
                    </g>
                  );
                })}
                <rect x="26" y="67" width="222" height="20" rx="3" fill="var(--bg-elevated)" stroke={PAL.orange} strokeWidth="1.3" />
                <text x="137" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={PAL.orange}>
                  Continuous L<tspan fontSize="6.2" dy="1.8">1</tspan>
                  <tspan dy="-1.8"> MLP → a</tspan>
                  <tspan fontSize="6.2" dy="1.8">1</tspan>
                  <tspan dy="-1.8"> … a</tspan>
                  <tspan fontSize="6.2" dy="1.8">H</tspan>
                  <tspan dy="-1.8"> at once</tspan>
                </text>
                <text x="140" y="107" textAnchor="middle" fontSize="8.4" fill="var(--text-subtle)">
                  no denoising loop · KV cache saves 1.0× at S = 1
                </text>
              </svg>
            </>
          ) : (
            <>
              <div className="vla-primer-panel-head">
                <span>Why raise S? (toy H-step chunk)</span>
                <span className="vla-primer-regime" style={{ color: regime.color }}>
                  {regime.label}
                </span>
              </div>
              <svg
                viewBox="0 0 280 112"
                width="100%"
                role="img"
                aria-label="Illustrative 1D action chunk becoming smoother as denoising steps increase"
                style={{ touchAction: 'pan-y', display: 'block' }}
              >
                <rect x="8" y="14" width="264" height="82" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="0.8" />
                <text x="16" y="27" fontSize="8.4" fill="var(--text-subtle)">
                  dashed = clean target · solid = after {displayStep} {displayStep === 1 ? 'step' : 'steps'}
                </text>
                <path d={spark.target} fill="none" stroke={PAL.emerald} strokeWidth="1.6" strokeDasharray="4 3" />
                <path d={spark.pred} fill="none" stroke={sparkPredColor} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
                <text x="140" y="107" textAnchor="middle" fontSize="8.4" fill="var(--text-subtle)">
                  action chunk horizon (1 → H)
                </text>
              </svg>
            </>
          )}
        </div>
      </div>
    </PrimerCard>
  );
}

export function SmallVlaWiringPlayground() {
  return (
    <VlaPrimerWiringChart
      dataChartId="small-vla-wiring"
      archPresets={WIRING_ARCH_PRESETS}
      title="Figure 4 · Attention Masks, KV Caching &amp; Stop-Grad by Model"
      subtitle="Pick a VLA preset to snap its mask, step count S, and stop-gradient wiring into place — then edit any control manually to compare trade-offs."
      takeaway="Only π₀.₅ inserts a KV .detach() stop-gradient barrier; SmolVLA and GR00T N1 rely on cached prefixes (at S = 10 and S = 4), X-VLA gives up caching inside its 24-layer unmasked DiT, and OpenVLA-OFT avoids the cache penalty by decoding in S = 1 pass."
      footerNote={
        <>
          Illustrative schematic (not measured ms; not a latency benchmark). <i>S</i> counts denoising passes over one whole{' '}
          <i>H</i>-step chunk (or sequential AR token passes for OpenVLA, <i>H</i> = 1); <i>K</i> denotes attention Keys. Every preset
          uses the same illustrative 6u / 1u bar scale for easy comparison: in X-VLA, Florence-2 runs once while its 24-layer unmasked
          policy DiT re-attends all tokens every step; in OpenVLA, each 1-token AR step runs through the same 7B LLM weights. Non-VLA
          baselines (ACT and Diffusion Policy) are omitted because they do not use a VLM attention mask.
        </>
      }
    />
  );
}

/* ==========================================================================
   Figure 3 · Toy 2D Schematic: Curved Diffusion vs. Straight Flow Matching
   ========================================================================== */

const SEEDS = [
  { id: 0, label: 'Seed 1 (upper mode)', x1: 72, y1: 68, mode: 'top' },
  { id: 1, label: 'Seed 2 (lower mode)', x1: 86, y1: 186, mode: 'bot' },
  { id: 2, label: 'Seed 3 (near center → upper)', x1: 108, y1: 112, mode: 'top' },
  { id: 3, label: 'Seed 4 (near center → lower)', x1: 102, y1: 146, mode: 'bot' },
];

const TARGET_TOP = { x: 716, y: 66 };
const TARGET_BOT = { x: 716, y: 194 };

function flowPoint(seed, u) {
  // u = 1 - t goes 0 (noise) -> 1 (clean); slight gentle S-bend near start only for seed 2/3
  const tgt = seed.mode === 'top' ? TARGET_TOP : TARGET_BOT;
  const x = seed.x1 + (tgt.x - seed.x1) * u;
  const y = seed.y1 + (tgt.y - seed.y1) * u;
  return { x, y };
}

function diffusionPoint(seed, u) {
  // Smooth S-curved toy trajectory (cubic Bezier) whose tangent shifts sharply
  const tgt = seed.mode === 'top' ? TARGET_TOP : TARGET_BOT;
  const sign = seed.mode === 'top' ? -1 : 1;
  const p0 = { x: seed.x1, y: seed.y1 };
  const p1 = { x: seed.x1 + 185, y: seed.y1 - sign * 118 };
  const p2 = { x: tgt.x - 165, y: tgt.y + sign * 96 };
  const p3 = tgt;
  const m = 1 - u;
  return {
    x: m * m * m * p0.x + 3 * m * m * u * p1.x + 3 * m * u * u * p2.x + u * u * u * p3.x,
    y: m * m * m * p0.y + 3 * m * m * u * p1.y + 3 * m * u * u * p2.y + u * u * u * p3.y,
  };
}

function buildEulerApprox(seed, steps, fn) {
  // Forward-Euler stepping using exact curve tangent evaluated at each coarse knot (amplifies curvature error)
  const pts = [fn(seed, 0)];
  const du = 1 / steps;
  const eps = 1e-3;
  let cur = { ...pts[0] };
  for (let i = 0; i < steps; i += 1) {
    const u = i * du;
    const a = fn(seed, u);
    const b = fn(seed, Math.min(1, u + eps));
    const vx = (b.x - a.x) / Math.max(eps, Math.min(1, u + eps) - u);
    const vy = (b.y - a.y) / Math.max(eps, Math.min(1, u + eps) - u);
    cur = { x: cur.x + vx * du, y: cur.y + vy * du };
    pts.push(cur);
  }
  return pts;
}

function toPath(pts) {
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
}

export function VlaPrimerFlowChart() {
  const [view, setView] = useState('both');
  const [steps, setSteps] = useState(4);
  const [seedIdx, setSeedIdx] = useState(0);
  const [progress, setProgress] = useState(4);
  const [showMse, setShowMse] = useState(true);

  const clampedProg = Math.min(progress, steps);
  const seed = SEEDS[seedIdx];
  const tgt = seed.mode === 'top' ? TARGET_TOP : TARGET_BOT;

  const exactFlow = Array.from({ length: 41 }, (_, i) => flowPoint(seed, i / 40));
  const exactDiff = Array.from({ length: 41 }, (_, i) => diffusionPoint(seed, i / 40));
  const eulerFlow = buildEulerApprox(seed, steps, flowPoint);
  const eulerDiff = buildEulerApprox(seed, steps, diffusionPoint);

  const diffEnd = eulerDiff[eulerDiff.length - 1];
  const diffErr = Math.hypot(diffEnd.x - tgt.x, diffEnd.y - tgt.y);
  const tVal = (1 - clampedProg / steps).toFixed(2);

  const showFlow = view === 'flow' || view === 'both';
  const showDiff = view === 'diff' || view === 'both';

  return (
    <PrimerCard
      title="Figure 3 · Toy 2D Schematic: Why Straight Flow Paths Need Fewer Steps"
      subtitle="Step forward with coarse Euler updates from a random noise sample (t = 1) to one of two valid clean actions (t = 0)."
      takeaway="When you take only 4–10 discrete Euler steps, a curved path accumulates discretization drift from following old tangents, while a straight path lands cleanly on target — and random noise seeds pick one sharp mode instead of averaging into the obstacle."
      tabs={[
        { id: 'both', label: 'Compare both' },
        { id: 'flow', label: 'Flow matching' },
        { id: 'diff', label: 'Diffusion' },
      ]}
      activeTab={view}
      onTabChange={setView}
      readout={
        <div>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              Current time <i>t</i> = <strong>{tVal}</strong> ({clampedProg}/{steps} steps)
            </span>
            <span className="sci-readout-pill">
              Selected: <strong>{seed.mode === 'top' ? 'Mode A (upper)' : 'Mode B (lower)'}</strong>
            </span>
            {showDiff && (
              <span className="sci-readout-pill">
                Curved Euler endpoint drift: <strong>{Math.round(diffErr)} px</strong> (toy units)
              </span>
            )}
          </div>
          <div className="sci-readout-region">
            Notice that at <strong>4 steps</strong> the curved orange Euler polyline lags behind its dashed curve and drifts far from the target, whereas raising the count to <strong>25 steps</strong> tightens it. In real VLAs, crossing training lines still bend flow matching slightly near <i>t</i> = 1, so models typically run ~10 steps instead of 1.
          </div>
        </div>
      }
      footerNote="Illustrative 2D toy geometry (not empirical robot data). Demonstrates forward-Euler discretization error on a curved cubic path versus a straight linear path."
    >
      <div className="vla-primer-controls">
        <span className="vla-primer-ctrl-label">Euler steps:</span>
        {[4, 10, 25].map((n) => (
          <button
            key={n}
            type="button"
            className={`vla-primer-pill ${steps === n ? 'is-active' : ''}`}
            onClick={() => {
              setSteps(n);
              setProgress(n);
            }}
          >
            {n}
          </button>
        ))}
        <label className="vla-primer-slider-label">
          <span>Scrub t:</span>
          <input
            type="range"
            min="0"
            max={steps}
            value={clampedProg}
            onChange={(e) => setProgress(Number(e.target.value))}
          />
        </label>
        <button
          type="button"
          className="vla-primer-pill"
          onClick={() => setSeedIdx((i) => (i + 1) % SEEDS.length)}
        >
          Resample seed
        </button>
        <button
          type="button"
          className={`vla-primer-pill ${showMse ? 'is-active is-rose' : ''}`}
          aria-pressed={showMse}
          onClick={() => setShowMse((v) => !v)}
        >
          {showMse ? 'Hide MSE mean' : 'Show MSE mean'}
        </button>
      </div>

      <div className="vla-primer-svg-wrap">
        <svg
          viewBox="0 0 820 260"
          width="100%"
          role="img"
          aria-label="Toy 2D plot comparing curved diffusion Euler steps, straight flow matching steps, and MSE mode averaging into an obstacle"
          style={{ touchAction: 'pan-y', display: 'block' }}
        >
          {/* Top inline legend */}
          <g fontSize="9.5" fontWeight="600">
            <line x1="170" y1="18" x2="192" y2="18" stroke={PAL.cobalt} strokeWidth="2.6" />
            <text x="198" y="21" fill="var(--text-muted)">Flow matching (Euler)</text>
            <line x1="332" y1="18" x2="354" y2="18" stroke={PAL.orange} strokeWidth="2.4" />
            <text x="360" y="21" fill="var(--text-muted)">Diffusion (Euler)</text>
            <line x1="468" y1="18" x2="490" y2="18" stroke="var(--text-subtle)" strokeWidth="1.4" strokeDasharray="4 3" />
            <text x="496" y="21" fill="var(--text-muted)">Exact curve</text>
            {showMse && (
              <>
                <line x1="576" y1="18" x2="598" y2="18" stroke={PAL.rose} strokeWidth="1.6" strokeDasharray="5 3" />
                <text x="604" y="21" fill={PAL.rose}>MSE mean</text>
              </>
            )}
          </g>

          {/* Time axis backdrop */}
          <line x1="88" y1="234" x2="716" y2="234" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="88" y="250" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text-subtle)">
            t = 1 (pure noise ε)
          </text>
          <text x="402" y="250" textAnchor="middle" fontSize="9.8" fill="var(--text-subtle)">
            t = 0.5 (half-denoised)
          </text>
          <text x="716" y="250" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text-subtle)">
            t = 0 (clean action a)
          </text>

          {/* Noise cloud */}
          <ellipse
            cx="90"
            cy="128"
            rx="46"
            ry="82"
            fill="var(--bg-subtle)"
            stroke="var(--border-strong)"
            strokeDasharray="4 3"
          />
          {SEEDS.map((s, i) => (
            <circle
              key={s.id}
              cx={s.x1}
              cy={s.y1}
              r={i === seedIdx ? 5.5 : 3}
              fill={i === seedIdx ? 'var(--text)' : 'var(--text-subtle)'}
              fillOpacity={i === seedIdx ? 1 : 0.45}
            />
          ))}

          {/* Forbidden / obstacle middle region at t=0 */}
          <rect
            x="674"
            y="104"
            width="84"
            height="52"
            rx="4"
            fill={PAL.rose}
            fillOpacity="0.14"
            stroke={PAL.rose}
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
          <text x="716" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fill={PAL.rose}>
            Obstacle
          </text>
          <text x="716" y="142" textAnchor="middle" fontSize="8.8" fill={PAL.rose}>
            (invalid avg.)
          </text>

          {/* Valid modes */}
          <circle cx={TARGET_TOP.x} cy={TARGET_TOP.y} r="18" fill={PAL.emerald} fillOpacity="0.2" stroke={PAL.emerald} strokeWidth="1.8" />
          <text x={TARGET_TOP.x} y={TARGET_TOP.y - 25} textAnchor="middle" fontSize="10" fontWeight="700" fill={PAL.emerald}>
            Mode A (left / up)
          </text>

          <circle cx={TARGET_BOT.x} cy={TARGET_BOT.y} r="18" fill={PAL.emerald} fillOpacity="0.2" stroke={PAL.emerald} strokeWidth="1.8" />
          <text x={TARGET_BOT.x} y={TARGET_BOT.y + 31} textAnchor="middle" fontSize="10" fontWeight="700" fill={PAL.emerald}>
            Mode B (right / down)
          </text>

          {/* MSE mean crash line */}
          {showMse && (
            <g>
              <line
                x1={seed.x1}
                y1={seed.y1}
                x2="716"
                y2="130"
                stroke={PAL.rose}
                strokeWidth="1.6"
                strokeDasharray="5 4"
                strokeOpacity="0.8"
              />
              <circle cx="716" cy="130" r="4.5" fill={PAL.rose} />
            </g>
          )}

          {/* Diffusion curved reference + Euler polyline */}
          {showDiff && (
            <g>
              <path
                d={toPath(exactDiff)}
                fill="none"
                stroke={PAL.orange}
                strokeWidth="1.4"
                strokeDasharray="4 4"
                strokeOpacity="0.65"
              />
              <path
                d={toPath(eulerDiff.slice(0, clampedProg + 1))}
                fill="none"
                stroke={PAL.orange}
                strokeWidth="2.4"
              />
              {eulerDiff.slice(0, clampedProg + 1).map((p, i) => (
                <circle key={`ed-${i}`} cx={p.x} cy={p.y} r={i === clampedProg ? 5 : 2.8} fill={PAL.orange} />
              ))}
            </g>
          )}

          {/* Flow matching straight reference + Euler polyline */}
          {showFlow && (
            <g>
              <path
                d={toPath(exactFlow)}
                fill="none"
                stroke={PAL.cobalt}
                strokeWidth="1.4"
                strokeDasharray="4 4"
                strokeOpacity="0.5"
              />
              <path
                d={toPath(eulerFlow.slice(0, clampedProg + 1))}
                fill="none"
                stroke={PAL.cobalt}
                strokeWidth="2.6"
              />
              {eulerFlow.slice(0, clampedProg + 1).map((p, i) => (
                <circle key={`ef-${i}`} cx={p.x} cy={p.y} r={i === clampedProg ? 5.5 : 3} fill={PAL.cobalt} />
              ))}
            </g>
          )}
        </svg>
      </div>
    </PrimerCard>
  );
}
