---
title: "Extracting exact object states from Atari 2600 to build interpretable RL agents"
date: "08/10/2024"
category: "Paper Summaries"
tags: ["Paper Summaries", "Object-Centric RL", "Agent Alignment", "Benchmarks", "Atari", "OCAtari"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/ocatari-object-centric-atari.jpg"
description: "OCAtari extracts structured (x, y, w, h, rgb) object states across 44 Atari 2600 games via 51× faster RAM decoding (REM) and vision extraction (VEM)—and paved the way for its pure-JAX GPU successor, JAXAtari."
---

<div class="paper-callout">
  <div class="paper-callout-label">RLC / RLJ 2024 · Paper Summary</div>
  <div class="paper-callout-title">OCAtari: Object-Centric Atari 2600 Reinforcement Learning Environments</div>
  <div class="paper-callout-authors"><strong>Quentin Delfosse</strong>*, Jannis Blüml*, Bjarne Gregori, Sebastian Sztwiertnia &amp; Kristian Kersting · <em>Reinforcement Learning Conference / Reinforcement Learning Journal (RLC 2024)</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2306.08649" target="_blank" rel="noopener noreferrer">arXiv Paper (2306.08649) ↗</a>
    <a href="https://arxiv.org/pdf/2306.08649" target="_blank" rel="noopener noreferrer">PDF ↗</a>
    <a href="https://github.com/k4ntz/OC_Atari" target="_blank" rel="noopener noreferrer">GitHub Code ↗</a>
    <a href="https://oc-atari.readthedocs.io" target="_blank" rel="noopener noreferrer">Docs ↗</a>
  </div>
</div>

<div class="paper-callout" style="border-left: 4px solid #2563eb;">
  <div class="paper-callout-label">Modern Pure-JAX Successor Available</div>
  <div class="paper-callout-title">Looking for GPU-Accelerated Object-Centric Atari? Use JAXAtari</div>
  <div class="paper-callout-authors">OCAtari wraps the legacy CPU-bound Arcade Learning Environment (ALE) by reverse-engineering 6502 emulator RAM. For new research, we built <strong><a href="/blogs/jaxatari-high-throughput-arcade/">JAXAtari (NeurIPS 2026)</a></strong> — pure-JAX reimplementations of 45+ Atari games that expose native structured object states directly inside the GPU computation graph at up to <strong>479M steps/sec</strong> alongside one-line source-level counterfactual modifications.</div>
  <div class="paper-callout-links">
    <a href="/blogs/jaxatari-high-throughput-arcade/">Read JAXAtari Summary →</a>
    <a href="/blogs/hackatari-simplifications-reveal-misalignments/">See HackAtari Counterfactual Study →</a>
  </div>
</div>

<div class="paper-tldr">
  <div class="paper-tldr-header">At a Glance · Key Takeaways</div>
  <ul class="paper-tldr-list">
    <li><span class="paper-tldr-key">Why It Exists</span><span>Deep RL agents trained on raw Atari pixels hide shortcut learning and make it impossible to separate visual misdetection from faulty reasoning — yet ALE lacked an object-centric state API.</span></li>
    <li><span class="paper-tldr-key">Dual Extraction</span><span>OCAtari wraps Gymnasium/ALE with both Vision Extraction Mode (VEM, 44 games) and reverse-engineered RAM Extraction Mode (REM, 42/43 games) that runs <strong>51× faster</strong> and tracks blinking or occluded objects.</span></li>
    <li><span class="paper-tldr-key">Impact &amp; Successor</span><span>Enabled interpretable RL pipelines (<a href="/blogs/scobots-concept-bottlenecks/">SCoBots</a>, <a href="/blogs/nudge-differentiable-logic-policies/">NUDGE</a>, <a href="/blogs/blendrl-neurosymbolic-policy-blending/">BlendRL</a>) and <a href="/blogs/hackatari-simplifications-reveal-misalignments/">HackAtari</a> — now succeeded at GPU scale by <a href="/blogs/jaxatari-high-throughput-arcade/">JAXAtari</a>.</span></li>
  </ul>
</div>

## Motivation & Problem

Humans solve complex visual tasks by decomposing scenes into **objects and their relations**, allowing us to reason about cause and effect, ignore irrelevant textures, and transfer knowledge rapidly. Yet on the **Arcade Learning Environment (ALE)** — the most widely used benchmark in deep reinforcement learning — policies are trained almost exclusively on flat pixel stacks. Without explicit object representations, researchers cannot tell whether an agent’s failure stems from misdetecting a tiny sprite or from a misaligned policy shortcut, nor can they train neurosymbolic, relational, or concept-bottleneck agents without first running slow unsupervised object extractors. Prior RAM wrappers such as **AtariARI** exposed raw memory indices for only 16 complete games (22 partial) without decoding rendering offsets, presence flags, or bounding boxes. **OCAtari** fills this gap by providing fast, exact, human-interpretable object-centric states across 44 ALE games alongside an **Object-centric Dataset for Atari (ODA)** to benchmark visual object discovery methods.

## Method

- **Unified Object Schema with HUD Filtering:** Every detected entity is represented cleanly as an object with its semantic category (e.g., `Player`, `Enemy`, `Ball`), screen position (`x`, `y`), size (`w`, `h`), `RGB` color, and optional attributes like orientation (Skiing) or value (oxygen bar, scores). Gameplay entities are separated from Head-Up Display (`HUD`) counters via a single boolean toggle so agents can be tested with or without score digits.
- **Two Extraction Pipelines — REM vs. VEM:** **VEM (Vision Extraction Mode)** applies deterministic RGB color filters and positional priors directly to rendered `210×160` frames across 44 games — capturing only currently visible pixels. **REM (RAM Extraction Mode)** decodes Atari’s 128-byte 6502 emulator RAM (applying exact game-specific offsets such as `−49` and `−14` in Pong, bitmaps, and presence indicators) to return the identical object schema **51× faster on average** while deterministically tracking blinking, overlapping, or briefly occluded objects.
- **Drop-In ALE Compatibility & ODA Dataset:** OCAtari mirrors standard Gymnasium/ALE interfaces (`step`, `render`, `seed`) while adding `get_ram`, `set_ram`, and simultaneous frame-stack access — directly enabling the RAM-level counterfactual modifications later formalized in **[HackAtari](/blogs/hackatari-simplifications-reveal-misalignments/)**. To benchmark neural vision extractors like SPACE and **[MOC](/blogs/moc-object-representation-learning/)**, the accompanying **ODA** dataset pairs sequential RGB frames (30% Random, 70% DQN) with aligned REM and VEM ground-truth object lists.

<div data-scientific-chart="ocatari-pipeline"></div>

## Experimental Evaluation

### Q1: How accurate and fast is OCAtari’s RAM extraction compared to vision priors and unsupervised object discovery?

Validating REM against VEM across **43 games** (500 frames per game collected with Random, DQN, and C51 agents; match threshold within 5 pixels of object center) yields **89.7% mean F1** and **90.7% mean IoU** on DQN trajectories (**91.3% F1** on Random trajectories), with games such as Breakout, Montezuma’s Revenge, Pitfall, Bowling, and Donkey Kong reaching **98.6–100% F1**. Where REM precision appears lower (e.g., MsPacman `72.1%`, Alien `51.2%`, Venture `57.6%`), REM deliberately continues tracking blinking or temporarily unrendered sprites directly in RAM — an asset for temporal tracking rather than a bug. On the 7-game unsupervised discovery benchmark (Table 2), REM reaches **93.9% average F1**, far ahead of **SPOC/MOC (`77.3%`)** and **SPACE (`31.5%`)**, while running **51.3× faster than VEM** (`1.27 s` vs. `63.07 s` per 10,000 steps across 24 games, peaking at **141×** on Atlantis).

### Q2: Can compact object-centric RL policies trained with OCAtari match pixel-based CNNs?

Training simple **`2×64` MLP PPO** agents for 20M frames (3 seeds, zero hyperparameter tuning) on two consecutive frames of REM object `(x, y)` coordinates matches or outperforms standard 4-frame CNN Pixel-PPO across **all 8 evaluated Atari games** (Figure 4): OC-PPO achieves **58.7% vs. 23.1% HNS** on Asterix, **91.3% vs. 24.7% HNS** on Kangaroo, **169.0% vs. 147.7% HNS** on Tennis, **107.4% vs. 105.1% HNS** on Pong, and **2,309% vs. 2,148% HNS** on Boxing — proving that structured object states let tiny, transparent policies learn complex Atari control without visual convolutional backbones.

<div data-scientific-chart="ocatari-eval"></div>

## Conclusion

OCAtari bridged the long-standing gap between the Arcade Learning Environment and object-centric reinforcement learning, delivering **51× faster** structured object extraction across 44 games and powering downstream alignment frameworks including **[SCoBots](/blogs/scobots-concept-bottlenecks/)**, **[NUDGE](/blogs/nudge-differentiable-logic-policies/)**, **[BlendRL](/blogs/blendrl-neurosymbolic-policy-blending/)**, and **[HackAtari](/blogs/hackatari-simplifications-reveal-misalignments/)**. Because OCAtari wraps legacy CPU-bound ALE ROMs, static background structures (like MsPacman’s maze) are absent from RAM and throughput remains capped by single-core emulation. For modern, large-scale object-centric RL and alignment research, we recommend its pure-JAX successor **[JAXAtari](/blogs/jaxatari-high-throughput-arcade/)** (NeurIPS 2026), which exposes native object observations and source-editable game logic directly on GPU at up to **479M steps/sec**.

## Paper & Resources

<div class="paper-callout">
  <div class="paper-callout-label">RLC / RLJ 2024 · Full Paper &amp; Code</div>
  <div class="paper-callout-title">OCAtari: Object-Centric Atari 2600 Reinforcement Learning Environments</div>
  <div class="paper-callout-authors">Delfosse*, Blüml*, Gregori, Sztwiertnia &amp; Kersting (2024) · <em>Reinforcement Learning Journal, Vol. 1</em> · <em>arXiv:2306.08649</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2306.08649" target="_blank" rel="noopener noreferrer">arXiv Abstract ↗</a>
    <a href="https://arxiv.org/pdf/2306.08649" target="_blank" rel="noopener noreferrer">Download Full PDF ↗</a>
    <a href="https://github.com/k4ntz/OC_Atari" target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>
    <a href="/blogs/jaxatari-high-throughput-arcade/">Modern Successor: JAXAtari →</a>
  </div>
</div>
