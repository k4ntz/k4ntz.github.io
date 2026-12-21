---
title: "Testing agent misalignment with counterfactual modding"
date: "10/16/2026"
category: "Paper Summaries"
tags: ["Paper Summaries", "JAX", "Object-Centric RL", "Agent Alignment", "Benchmarks"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/jaxatari-high-throughput-arcade.jpg"
description: "Pure-JAX Atari environments running up to 479M steps/sec with native object states and one-line counterfactual mods—built to expose shortcut learning and reward hacking in RL agents at scale."
citePaper: "delfosse2026jaxatari"
---

<div class="paper-callout">
  <div class="paper-callout-label">NeurIPS 2026 · Paper Summary</div>
  <div class="paper-callout-title">JAXtari: High-Throughput and Easy-to-Modify Arcade Learning Environment</div>
  <div class="paper-callout-authors"><strong>Quentin Delfosse</strong>*, Raban Emunds*, Paul Seitz*, Sebastian Wette*, Jannis Blüml, Daniel Kirn, Dominik Mandok &amp; Kristian Kersting · <em>Advances in Neural Information Processing Systems (NeurIPS 2026)</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2610.23650" target="_blank" rel="noopener noreferrer">arXiv Paper (2610.23650) ↗</a>
    <a href="https://arxiv.org/pdf/2610.23650" target="_blank" rel="noopener noreferrer">PDF ↗</a>
    <a href="https://github.com/k4ntz/JAXtari" target="_blank" rel="noopener noreferrer">GitHub Code ↗</a>
    <a href="https://github.com/k4ntz/jaxatari-viz" target="_blank" rel="noopener noreferrer">Visualizer ↗</a>
  </div>
</div>

<div class="paper-tldr">
  <div class="paper-tldr-header">At a Glance · Key Takeaways</div>
  <ul class="paper-tldr-list">
    <li><span class="paper-tldr-key">Why It Exists</span><span>Standard ALE Atari runs on CPU and hides internal state, making systematic counterfactual misalignment testing slow and painful to modify.</span></li>
    <li><span class="paper-tldr-key">Speed & Modding</span><span>Pure-JAX reimplementations of 45+ Atari games run up to 479M steps/sec on a single GPU, exposing exact object states and concise source-level mods (hidden enemies, altered physics, reward hacks).</span></li>
    <li><span class="paper-tldr-key">Alignment Impact</span><span>Enables rapid counterfactual shortcut audits and serves as the unified 15-game testbed comparing PPO, SCoBots, NUDGE, and BlendRL head-to-head.</span></li>
  </ul>
</div>

## Motivation & Problem

For over a decade, the **Arcade Learning Environment (ALE)** [@bellemare2013arcade] has anchored deep reinforcement learning research because its Atari 2600 games were designed by professional studios for human players — making them rich in relational, long-horizon tasks and inherently free of experimenter bias. Yet recent studies show that superhuman ALE scores routinely conceal **shortcut learning** [@geirhos2020shortcut], where policies overfit brittle visual cues and collapse under minor visual perturbations or task simplifications. Diagnosing and fixing these failures requires controlled counterfactual interventions and structured object-level state access, both of which ALE obstructs: it emulates closed-source binary ROMs whose internal logic is opaque (limiting RAM-hacking tools like HackAtari [@delfosse2024hackatari] to RAM-exposed bytes) and whose **CPU-bound emulation** saturates at ~280–370k steps per second while forcing continuous CPU–GPU host-device synchronization. **JAXtari** resolves this bottleneck by reimplementing 45+ Atari games from the ground up as pure-JAX [@bradbury2018jax] functional environments — uniting accelerator-native GPU parallelization, native object-centric states, and source-level modifications in a single open-source suite.

<div data-scientific-chart="jaxatari-fig1"></div>

## Method

- **Purely Functional, Stateless JAX Game Logic:** Rather than wrapping legacy binary ROMs, JAXtari reimplements physics, collisions, scoring, and termination rules as pure JAX array transitions `step(state, action) → (obs, next_state, reward, done, info)` over immutable `PyTreeNode` state structs with explicit `PRNGKey` threading. Every step compiles into a single XLA graph and vectorizes across thousands to a million parallel environments via `jax.jit` and `jax.vmap` directly on GPU/TPU.
- **Dual Observation Modes (Native Object-Centric & Differentiable Pixels):** Because every entity's coordinates, velocities, and status already live in the `PyTreeNode` state, `ObjectCentricWrapper` exposes structured object observations natively with **zero rendering overhead** (~4× more parallel environments in VRAM than pixels). Standard convolutional agents remain fully supported via `JAXGameRenderer`, which renders authentic Atari frames (with frame-skipping and native downscaling) entirely on-device — and both modes can be queried jointly for neurosymbolic RL.
- **Modular Source-Level Modification API:** Instead of reverse-engineering 6502 RAM offsets, researchers inject compositional Python/JAX plugins at two hooks: **Internal Mods** (applied at environment construction time to alter fixed geometry like Kangaroo's ladders, paddle sizes, gravity, sprites, or reward rules) and **Post-Step Mods** (applied directly to `stateₜ₊₁` after each step for clean state interventions like freezing enemies or relocating objects).
- **Human + Agentic Validation & JAXtari-15 Benchmark:** To ensure behavioral and learning-task parity with ALE without sacrificing GPU throughput, each environment passes a multi-stage LLM-specification + human audit against ALE manuals and ROMs, benchmarked across **JAXtari-15** (15 games spanning 6 control categories, paired with 44 pre-implemented semantic and visual modifications).

<div data-scientific-chart="jaxatari-architecture"></div>

## Experimental Evaluation

### RQ1: Does JAXtari provide environments that are functionally equivalent to the original ALE?

<div data-scientific-chart="jaxatari-rq1-parity"></div>

### RQ2: Can JAXtari significantly improve training speeds?

<div data-scientific-chart="jaxatari-rq2-throughput"></div>

### RQ3: Does JAXtari's modification system allow probing agent alignment, robustness, and shortcut learning behaviors?

<div data-scientific-chart="jaxatari-rq3-mods"></div>

### Neurosymbolic Evaluations: SCoBots, NUDGE & BlendRL across 19 JAXtari Games

Because `ObjectCentricWrapper` exposes structured entity coordinates and state directly inside the JAX computation graph, JAXtari also serves as a native substrate for **neurosymbolic reinforcement learning** without external vision or RAM-extraction wrappers. Evaluating **[SCoBots](/blogs/scobots-concept-bottlenecks/)** [@delfosse2024scobots] (relational concept bottleneck `2×64` PPO [@schulman2017ppo]), **[NUDGE](/blogs/nudge-differentiable-logic-policies/)** [@delfosse2023nudge] (`5–12` weighted differentiable Prolog clauses), and **[BlendRL](/blogs/blendrl-neurosymbolic-policy-blending/)** [@shindo2025blendrl] (parallel NUDGE strategic rules blended with a reactive neural policy, using training-only reward shaping documented in the [Reward Shaping Appendix](/blogs/blendrl-neurosymbolic-policy-blending/#appendix-reward-shaping) and evaluated strictly on unmodified scores) across **all 15 JAXtari-15 games plus the 4 extra original-paper Atari titles** (**Asterix**, **Bowling**, **Boxing**, **Donkey Kong** — **19 games total**, 3 seeds on CPU) reveals a sharp sample-efficiency ladder: across all 19 games, plain `~1M`-frame Neural OC-PPO sits at `0.9%` median (`37.9%` mean) human-normalized score, **SCoBots** climbs to **19.1%** median (**113.0%** mean — hitting `91.4%` median across its original SCoBots-9 suite, `100.1` on Boxing, and `9,400` on Donkey Kong), **NUDGE** reaches **41.4%** median (**118.0%** mean, beating Neural OC on **19/19** games and `10M`-step JAXtari-OC on **9/15**), and **BlendRL** leads overall at **46.8%** median (**118.6%** mean — ahead of `10M`-step Pixel-PPO at `31.6%` median on JAXtari-15), excelling on hybrid combat and evasion titles such as **Donkey Kong** (`6,133`), **Asterix** (`3,517`), **Frostbite** (`2,813`, #1 overall), **Kangaroo** (`1,800`), **Seaquest** (`1,376`), **Phoenix** (`3,197`), **Beamrider** (`1,151`), **Pong** (`21.0`), and **Montezuma’s Revenge** (`400`).

<div data-scientific-chart="jaxatari-neurosymbolic"></div>

## Conclusion

JAXtari modernizes the Arcade Learning Environment into a fast, transparent, and source-editable benchmark substrate for scalable reinforcement learning and alignment research. Across the **JAXtari-15** suite, pixel-based PPO achieves learning-task parity with ALE while running **5×+ faster on average with pixels (`2.21M` vs. `371k` SPS)** and **up to `28.2M` SPS on average (`479.3M` SPS at 1M parallel Pong environments) using native object-centric observations** — compressing 100M-step PPO runs on a single A100 GPU to **under 17 minutes (OC)** and **under an hour (pixels)**. Crucially, zero-shot evaluation across 44 source-level modifications exposes pervasive shortcut learning: pixel policies suffer systematic drops (`PC = −0.424`) under pure visual shifts like recoloring Breakout's ball (`−86%`) or swapping Kangaroo's sprites (`−95%`), while even OC policies collapse (`−100%`) when tasks are simplified by removing enemies — turning systematic alignment stress-testing from multi-day CPU jobs into interactive single-session experiments.

## Paper & Resources

<div class="paper-callout">
  <div class="paper-callout-label">NeurIPS 2026 · Full Paper &amp; Code</div>
  <div class="paper-callout-title">JAXtari: High-Throughput and Easy-to-Modify Arcade Learning Environment</div>
  <div class="paper-callout-authors">Delfosse*, Emunds*, Seitz*, Wette*, Blüml, Kirn, Mandok &amp; Kersting (2026) · <em>NeurIPS 2026</em> · <em>arXiv:2610.23650</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2610.23650" target="_blank" rel="noopener noreferrer">arXiv Abstract ↗</a>
    <a href="https://arxiv.org/pdf/2610.23650" target="_blank" rel="noopener noreferrer">Download Full PDF ↗</a>
    <a href="https://github.com/k4ntz/JAXtari" target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>
    <a href="https://github.com/k4ntz/jaxatari-viz" target="_blank" rel="noopener noreferrer">JAXtari Visualizer ↗</a>
  </div>
</div>
