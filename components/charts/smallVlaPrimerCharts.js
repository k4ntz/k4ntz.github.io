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
}) {
  return (
    <figure className="sci-chart-card vla-primer-card">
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
    rl: 'Replaces a scratch-trained Atari CNN stack — and optionally compresses 2×2 or 4×4 neighboring patches into fewer, thicker tokens (PixelShuffle) to tame quadratic attention cost.',
  },
  lang: {
    label: 'Language Tokens',
    color: PAL.orange,
    what: 'The task instruction (e.g., “put the blue mug on the plate”) is split into standard sub-word tokens and embedded by the LLM’s lookup table, just like any chat prompt.',
    rl: 'Acts as the goal vector g in a goal-conditioned policy π(a | s, g) — except g is open-ended English instead of a fixed one-hot task ID.',
  },
  proprio: {
    label: 'Proprioception',
    color: PAL.teal,
    what: 'The robot’s own internal measurements: joint angles, gripper position/orientation, and jaw width. VLAs either project this vector into 1 continuous token (SmolVLA) or round it into discrete text tokens (π₀.₅).',
    rl: 'Like appending exact player coordinates from RAM alongside raw pixels so the policy does not have to guess where its own hand is.',
  },
  soft: {
    label: 'Soft Prompts',
    color: PAL.amber,
    what: 'A short strip of trainable continuous vectors (e.g., 32 in X-VLA) learned per robot body or dataset. They are not real words, yet act like a persistent instruction telling the model which hardware it is driving.',
    rl: 'Similar to a learned context or task-ID embedding injected at every layer so one policy can span multiple environments.',
  },
  seq: {
    label: 'Unified Token Sequence',
    color: PAL.violet,
    what: 'Once projected into one shared vector width, vision patches, words, robot state, and soft prompts are simply concatenated side by side. The transformer treats all of them as one flat list of tokens.',
    rl: 'No hand-wired fusion between image and text branches: attention itself learns which words should query which image patches.',
  },
  rl_obs: {
    label: 'Raw Frame or Objects',
    color: PAL.cobalt,
    what: 'A classic RL agent sees either an RGB/grayscale frame or a compact list of extracted objects and relations (positions, velocities, distances — as in OCAtari or SCoBots).',
    rl: 'Great spatial precision and interpretability, with zero need for huge web-pretrained weights.',
  },
  rl_enc: {
    label: 'CNN / SpatialSoftmax',
    color: PAL.teal,
    what: 'A compact ResNet or Nature-DQN encoder shrinks the frame into one flat feature vector. Adding SpatialSoftmax turns each feature channel into a soft 2D (x, y) keypoint so coordinates are not pooled away.',
    rl: 'Used by non-VLA baselines like ACT (~50M) and Diffusion Policy (~80M) — very fast, trained from scratch per task.',
  },
  rl_pol: {
    label: 'Single-Task Policy π(a | s)',
    color: PAL.emerald,
    what: 'An MLP, logic-rule module (NUDGE), or compact action head maps that fixed vector straight to actions for the single game or task the agent was trained on.',
    rl: 'Sharp on narrow tasks, yet cannot read a brand-new sentence like “hand me the warm cup” without retraining.',
  },
};

export function VlaPrimerTokensChart() {
  const [mode, setMode] = useState('vla');
  const [compressed, setCompressed] = useState(true);
  const [selected, setSelected] = useState('vision');

  const isVla = mode === 'vla';
  const activeKey =
    isVla && selected.startsWith('rl_')
      ? 'vision'
      : !isVla && !selected.startsWith('rl_')
      ? 'rl_obs'
      : selected;
  const info = TOKEN_BLOCKS[activeKey] || TOKEN_BLOCKS.vision;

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
      subtitle="Compare a classic single-task RL encoder with how a VLA converts every modality into one flat list of vectors."
      takeaway="Transformers only speak in lists of tokens. Compressing each camera from 256 to 64 tokens (4× fewer) cuts pairwise visual self-attention work by 16× (65,536 → 4,096 pairs per camera)."
      tabs={[
        { id: 'vla', label: 'VLA (Token Stream)' },
        { id: 'rl', label: 'Classic RL Baseline' },
      ]}
      activeTab={mode}
      onTabChange={(id) => {
        setMode(id);
        setSelected(id === 'vla' ? 'vision' : 'rl_obs');
      }}
      readout={
        <div>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              <strong style={{ color: info.color }}>{info.label}</strong>
            </span>
            {isVla && (
              <span className="sci-readout-pill">
                Visual pairs / cam: <strong>{pairs.toLocaleString('en-US')}</strong> ({tokPerCam}²)
              </span>
            )}
          </div>
          <div className="sci-readout-region">
            {info.what}{' '}
            <strong style={{ color: 'var(--text)' }}>RL bridge:</strong> {info.rl}
          </div>
        </div>
      }
      footerNote="Illustrative schematic. Pair counts are exact n² arithmetic for 256 (e.g., π₀.₅ SigLIP-224) vs. 64 (SmolVLA after PixelShuffle) visual tokens per camera."
    >
      {isVla && (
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
                optional robot ID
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
            viewBox="0 0 820 180"
            width="100%"
            role="img"
            aria-label="Classic single-task RL encoder mapping pixels or objects through a CNN into a policy"
            style={{ touchAction: 'pan-y', display: 'block' }}
          >
            <g {...boxProps('rl_obs')} aria-label="Raw Frame or Objects">
              <rect
                x="24"
                y="32"
                width="210"
                height="112"
                rx="4"
                fill="var(--bg-elevated)"
                stroke={strokeFor('rl_obs', PAL.cobalt)}
                strokeWidth={swFor('rl_obs')}
              />
              <text x="129" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill={PAL.cobalt}>
                Frame or Object State s
              </text>
              <text x="129" y="88" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                Atari pixels, camera RGB,
              </text>
              <text x="129" y="104" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                or OCAtari / RAM objects
              </text>
              <text x="129" y="126" textAnchor="middle" fontSize="9.5" fill="var(--text-subtle)">
                No language prompt
              </text>
            </g>

            <line x1="234" y1="88" x2="294" y2="88" stroke="var(--text-muted)" strokeWidth="1.8" />
            <polygon points="294,83 302,88 294,93" fill="var(--text-muted)" />

            <g {...boxProps('rl_enc')} aria-label="CNN or SpatialSoftmax">
              <rect
                x="304"
                y="32"
                width="210"
                height="112"
                rx="4"
                fill="var(--bg-elevated)"
                stroke={strokeFor('rl_enc', PAL.teal)}
                strokeWidth={swFor('rl_enc')}
              />
              <text x="409" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill={PAL.teal}>
                ResNet / SpatialSoftmax
              </text>
              <text x="409" y="88" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                Compresses pixels into one
              </text>
              <text x="409" y="104" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                compact vector or 2D keypoints
              </text>
              <text x="409" y="126" textAnchor="middle" fontSize="9.5" fill="var(--text-subtle)">
                Trained from scratch (50–80M)
              </text>
            </g>

            <line x1="514" y1="88" x2="574" y2="88" stroke="var(--text-muted)" strokeWidth="1.8" />
            <polygon points="574,83 582,88 574,93" fill="var(--text-muted)" />

            <g {...boxProps('rl_pol')} aria-label="Single-Task Policy">
              <rect
                x="584"
                y="32"
                width="210"
                height="112"
                rx="4"
                fill="var(--bg-elevated)"
                stroke={strokeFor('rl_pol', PAL.emerald)}
                strokeWidth={swFor('rl_pol')}
              />
              <text x="689" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill={PAL.emerald}>
                Policy π(a | s)
              </text>
              <text x="689" y="88" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                MLP, logic rules (NUDGE),
              </text>
              <text x="689" y="104" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                or compact chunk head
              </text>
              <text x="689" y="126" textAnchor="middle" fontSize="9.5" fill="var(--text-subtle)">
                Fast, one fixed task
              </text>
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
      'Images, text, and state read each other freely; actions read the prefix plus themselves, never the reverse. Because the prefix never sees noisy actions, you compute the big VLM once and reuse its KV cache for all 10 denoising steps (used in π₀.₅ and, with an extra causal action step, SmolVLA).',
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

export function VlaPrimerWiringChart() {
  const [maskMode, setMaskMode] = useState('prefix');
  const [stopGrad, setStopGrad] = useState(true);
  const [step, setStep] = useState(10);
  const [playing, setPlaying] = useState(false);
  const [playStep, setPlayStep] = useState(10);
  const [hoverCell, setHoverCell] = useState(null);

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

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    setPlayStep(1);
    setPlaying(true);
  };

  const meta = MASK_INFO[maskMode];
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
      ? 'At K = 1 (like one-shot ACT or OpenVLA-OFT), the VLM runs once either way, so KV caching saves nothing (1.0×) — while an iterative denoiser gets only one coarse jump.'
      : step <= 4
      ? `At K = ${step}, caching already drops VLM passes from ${step} to 1 (${vlmSavedPct}% fewer; ${ratio}× less total illustrative work), though a flow/diffusion chunk still retains noticeable roughness.`
      : step <= 12
      ? `At K = ${step} (typical flow matching), KV caching cuts VLM runs from ${step} to 1 (${vlmSavedPct}% fewer) and shrinks illustrative total work from ${uncachedCost}u to ${cachedCost}u (${ratio}× less) while yielding a smooth chunk.`
      : `At K = ${step} (typical few-step diffusion), smoothness barely improves beyond K ≈ 10, yet uncached work balloons to ${uncachedCost}u while cached work stays compact at ${cachedCost}u (${ratio}× less).`;

  const readoutText = hoverCell
    ? (() => {
        const [r, c] = hoverCell;
        const ok = canAttend(maskMode, r, c);
        if (ok) {
          return `${GROUPS[r]} CAN read ${GROUPS[c]} under ${meta.label} masking (information flows ${GROUPS[c]} → ${GROUPS[r]}).`;
        }
        return `${GROUPS[r]} CANNOT read ${GROUPS[c]} (masked out). Keeping this cell blocked prevents later blocks from altering ${GROUPS[r]}’s cached Keys and Values.`;
      })()
    : `${stepInsight} ${meta.summary}`;

  const vlmActiveNow = playing && (displayStep === 1 || !meta.cacheable);
  const vlmBadgeText = playing
    ? meta.cacheable
      ? displayStep === 1
        ? 'Running pass 1…'
        : 'Cached ✓ (skipped)'
      : `Re-running #${displayStep}/${step}`
    : `Runs ${vlmRuns}× ${meta.cacheable ? '(cached!)' : '(no cache)'}`;

  return (
    <PrimerCard
      title="Figure 2 · Attention Masks, KV Caching &amp; Stopping Gradients"
      subtitle="Switch the mask, hover any (Query, Key) cell, and drag K to see why KV caching matters as denoising steps grow."
      takeaway="KV caching is irrelevant for 1-shot heads (K = 1), yet essential at K = 10–20: blocking “prefix looks at actions” lets the big VLM run once while the tiny action head loops K times to smooth the trajectory."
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
            <span className="sci-readout-pill">
              VLM runs: <strong>{vlmRuns}×</strong> ({meta.cacheable ? `−${vlmSavedPct}%` : 'no cache'})
            </span>
            <span className="sci-readout-pill">
              Action runs: <strong>{step}×</strong>
            </span>
            <span className="sci-readout-pill">
              Illustrative cost:{' '}
              <strong>{meta.cacheable ? `${cachedCost}u` : `${uncachedCost}u`}</strong>
              {step > 1 && meta.cacheable ? ` (${ratio}× less)` : ''}
            </span>
            <span className="sci-readout-pill">
              Flow grad to VLM:{' '}
              <strong style={{ color: stopGrad ? PAL.rose : PAL.emerald }}>
                {stopGrad ? 'Blocked (detach)' : 'Open'}
              </strong>
            </span>
          </div>
          <div className="sci-readout-region">{readoutText}</div>
        </div>
      }
      footerNote="Illustrative schematic (not measured ms). The trace assumes 1 VLM pass = 6u and 1 action-head pass = 1u (roughly echoing ~2B vs. ~300M weights); the chunk sparkline is a toy curve showing diminishing refinement error as K grows. In X-VLA, Florence-2 runs once before the 24-layer unmasked policy transformer iterates."
    >
      <div className="vla-primer-controls">
        <span className="vla-primer-ctrl-label">Inference:</span>
        <label className="vla-primer-slider-label">
          <span>
            Denoising steps <i>K</i> = {step}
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
              fill="var(--text-muted)"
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
                fill="var(--text-muted)"
              >
                {g}
              </text>
              {GROUPS.map((_, c) => {
                const ok = canAttend(maskMode, r, c);
                const isActionToPrefix = r === 3 && c <= 2;
                const isHov = hoverCell && hoverCell[0] === r && hoverCell[1] === c;
                const fill = !ok
                  ? 'var(--bg-subtle)'
                  : isActionToPrefix
                  ? PAL.teal
                  : r === 3 && c === 3
                  ? PAL.violet
                  : PAL.cobalt;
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
                      fillOpacity={ok ? (isHov ? 0.92 : 0.28) : 0.9}
                      stroke={isHov ? 'var(--text)' : ok ? fill : 'var(--border)'}
                      strokeWidth={isHov ? 1.8 : 1}
                    />
                    <text
                      x={92 + c * 48}
                      y={68 + r * 42}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill={ok ? (isHov ? '#ffffff' : 'var(--text)') : 'var(--text-subtle)'}
                    >
                      {ok ? '✓' : '—'}
                    </text>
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
          <text x="88" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill={PAL.cobalt}>
            Pretrained VLM
          </text>
          <text x="88" y="82" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
            Images + Text (+ State)
          </text>
          <rect x="26" y="98" width="124" height="30" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="88" y="117" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
            {vlmBadgeText}
          </text>
          <text x="88" y="152" textAnchor="middle" fontSize="9.3" fill="var(--text-subtle)">
            Big brain · semantic
          </text>
          <text x="88" y="166" textAnchor="middle" fontSize="9.3" fill="var(--text-subtle)">
            knowledge from web
          </text>

          {/* Forward arrow */}
          <line x1="162" y1="86" x2="268" y2="86" stroke={PAL.teal} strokeWidth="2.2" />
          <polygon points="268,80 278,86 268,92" fill={PAL.teal} />
          <rect x="180" y="60" width="78" height="20" rx="3" fill="var(--bg-subtle)" stroke={PAL.teal} strokeWidth="1" />
          <text x="219" y="74" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={PAL.teal}>
            Forward K, V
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
          <text x="219" y="171" textAnchor="middle" fontSize="8.8" fontWeight="600" fill={PAL.rose}>
            <tspan x="219" dy="0">
              {stopGrad ? 'detach() blocks' : 'flow grad updates'}
            </tspan>
            <tspan x="219" dy="11">
              {stopGrad ? 'flow gradients' : 'VLM weights'}
            </tspan>
          </text>

          {/* Action Expert box */}
          <rect
            x="280"
            y="48"
            width="146"
            height="128"
            rx="4"
            fill={playing ? PAL.violet : 'var(--bg-elevated)'}
            fillOpacity={playing ? 0.1 : 1}
            stroke={PAL.violet}
            strokeWidth={playing ? 2.2 : 1.6}
          />
          <text x="353" y="76" textAnchor="middle" fontSize="12" fontWeight="700" fill={PAL.violet}>
            Action Expert
          </text>
          <text x="353" y="94" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
            Denoises noisy chunk
          </text>
          <rect x="296" y="106" width="114" height="26" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="353" y="123" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
            {playing ? `Step ${displayStep} of ${step}` : `Loops ${step}× (fast)`}
          </text>
          {/* K mini pass ticks */}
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
                fill={PAL.violet}
                fillOpacity={done ? (cur ? 1 : 0.78) : 0.2}
              />
            );
          })}
          <text x="353" y="164" textAnchor="middle" fontSize="9" fill="var(--text-subtle)">
            Small, nimble · outputs H steps
          </text>
        </svg>
      </div>

      {/* Bottom strip: live proportional compute trace + toy chunk smoothness */}
      <div className="vla-primer-trace-grid">
        <div className="vla-primer-trace-panel">
          <div className="vla-primer-panel-head">
            <span>Compute per chunk (illustrative trace)</span>
            <span className="vla-primer-panel-legend">
              <span>
                <i style={{ background: PAL.cobalt }} />
                VLM (6u)
              </span>
              <span>
                <i style={{ background: PAL.violet }} />
                Action (1u)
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
              {/* K action-head ticks */}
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
                    fill={PAL.violet}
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
                      fill={PAL.violet}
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
          <div className="vla-primer-panel-head">
            <span>Why raise K? (toy chunk)</span>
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
            <path d={spark.pred} fill="none" stroke={PAL.violet} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
            <text x="140" y="107" textAnchor="middle" fontSize="8.4" fill="var(--text-subtle)">
              action chunk horizon (1 → H)
            </text>
          </svg>
        </div>
      </div>
    </PrimerCard>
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
