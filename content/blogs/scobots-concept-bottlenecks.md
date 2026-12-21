---
title: "Exposing misaligned RL agents and using concept bottlenecks to align them"
date: "01/11/2024"
category: "Paper Summaries"
tags: ["Paper Summaries", "Agent Alignment", "Concept Bottlenecks", "Object-Centric RL", "Explainable RL"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/scobots-concept-bottlenecks.jpg"
description: "Enforcing an interpretable bottleneck of objects and relations exposes hidden reward hacking—like tracking an enemy paddle instead of the ball—and lets humans realign policies through direct concept guidance."
citePaper: "delfosse2024scobots"
---

<div class="paper-callout">
  <div class="paper-callout-label">NeurIPS 2024 · Paper Summary</div>
  <div class="paper-callout-title">Interpretable Concept Bottlenecks to Align Reinforcement Learning Agents</div>
  <div class="paper-callout-authors"><strong>Quentin Delfosse</strong>*, Sebastian Sztwiertnia*, Mark Rothermel*, Wolfgang Stammer &amp; Kristian Kersting · <em>Advances in Neural Information Processing Systems (NeurIPS 2024)</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2401.05821" target="_blank" rel="noopener noreferrer">arXiv Paper (2401.05821) ↗</a>
    <a href="https://arxiv.org/pdf/2401.05821" target="_blank" rel="noopener noreferrer">PDF ↗</a>
    <a href="https://github.com/k4ntz/SCoBots" target="_blank" rel="noopener noreferrer">GitHub Code ↗</a>
    <a href="https://neurips.cc/virtual/2024/poster/94653" target="_blank" rel="noopener noreferrer">NeurIPS Poster ↗</a>
  </div>
</div>

<div class="paper-tldr">
  <div class="paper-tldr-header">At a Glance · Key Takeaways</div>
  <ul class="paper-tldr-list">
    <li><span class="paper-tldr-key">Exposing Misalignment</span><span>Replacing opaque pixel-to-action maps with successive object and relational bottlenecks exposes reward hacking (e.g., tracking the enemy paddle in Pong or stalling in Kangaroo) that black-box weights hide.</span></li>
    <li><span class="paper-tldr-key">Direct Alignment</span><span>Human feedback can prune or reweight misleading relational concepts directly inside the bottleneck—realigning agents without retraining from raw pixels.</span></li>
    <li><span class="paper-tldr-key">Performance & Robustness</span><span>Maintains competitive Atari scores across 9 environments, stays robust under 5% detector noise, and adapts cleanly to counterfactual environment modifications.</span></li>
  </ul>
</div>

## Motivation & Problem

Deep reinforcement learning (RL) agents routinely suffer from **goal misalignment** [@shah2022goal] (optimizing a training-time proxy instead of the intended task), **reward hacking**, reward sparsity, and difficult credit assignment — failure modes concealed by opaque neural networks and unfaithful post-hoc saliency maps. Even in a game as iconic and simple as **Pong**, deep RL agents whose importance maps highlight all three moving objects and appear entirely sensible secretly track the **enemy paddle's vertical position** (which correlates with the flickering ball at **99.6% Pearson / 99.5% Spearman**) rather than the ball itself, causing them to collapse to random performance the moment the enemy paddle is hidden (`NoEnemy`) or stops moving (`LazyEnemy`). Because standard Concept Bottleneck Models (CBMs) [@koh2020cbm] represent only isolated object attributes in static image classification, RL requires **relational reasoning** over dynamically interacting objects — motivating **Successive Concept Bottleneck Agents (SCoBots)** so human experts can inspect decision rules directly and prune or reshape misaligned concepts.

<div data-scientific-chart="scobots-fig1"></div>

## Method

- **Successive Interpretable Concept Bottlenecks (`sₜ → Ωₜ → Γₜ → aₜ`):** SCoBots decompose a classic black-box policy `π_θ` into three inspectable stages: an **object extractor** (`ω`) mapping raw frames `sₜ` into structured object properties `Ωₜ` (class, `(x, y)` coordinates, position history, orientation, RGB via OCAtari [@delfosse2024ocatari] or learned detectors), a **relation extractor** (`μ_F`) applying transparent unary and `n`-ary relational functions `F` (signed `Dₓ/Dᵧ`, Euclidean distance, speed, velocity, trajectory landing point, center, color, top-`k`) to produce relational concepts `Γₜ`, and an **action selector** (`ρ`).
- **Transparent Action Selection via Decision-Tree Distillation:** To combine gradient-based RL optimization with full inspectability, SCoBots train a compact ReLU MLP action selector (`2×64`) using PPO [@schulman2017ppo] (`20M` frames), then distill it into an inherently interpretable **VIPER decision tree** [@bastani2018viper] `ρ` whose every decision branch can be backtracked to specific object relations.
- **Concept Pruning (`Ω̄, F̄, Γ̄, Ā`):** Because every intermediate bottleneck is human-understandable, experts can directly prune irrelevant objects or properties (e.g., scores, RGB), discard irrelevant relational functions (e.g., `color()` in Pong), block spurious object pairs (e.g., pruning the `enemy` paddle in Pong to eliminate shortcut learning), and remove redundant no-op actions.
- **Object-Centric Expert Reward Shaping** [@ng1999policy]: Extracted relational concepts `Γₜ` enable concise intermediate expert rewards `R_exp(Γₜ) = ∑ α · gₜ` (e.g., progress toward the captive joey in Kangaroo, or slalom flag proximity plus downward velocity in Skiing) to resolve reward hacking, delayed credit assignment, and sparse reward signals.

<div data-scientific-chart="scobots-architecture"></div>

## Experimental Evaluation

### RQ1: Are concept-based agents able to learn competitive policies across diverse RL environments?

<div data-scientific-chart="scobots-rq1-performance"></div>

### RQ2: Does the inspectable nature of SCoBots allow detecting hidden issues in their decision processes?

<div data-scientific-chart="scobots-rq2-inspection"></div>

### RQ3: Can concept-based guidance mitigate goal misalignment, reward hacking, and delayed credit assignment?

<div data-scientific-chart="scobots-rq3-guidance"></div>

### RQ4: Can SCoBots learn effectively with imperfect, noisy object extractors?

<div data-scientific-chart="scobots-rq4-noise"></div>

### RQ5: How crucial is the explicit relation extractor for transparent SCoBots?

<div data-scientific-chart="scobots-rq5-relations"></div>

### Unified 19-Game JAXAtari Neurosymbolic Comparison (Original SCoBots-9 + JAXAtari-15)

To connect the NeurIPS 2024 OCAtari study directly to our pure-JAX benchmark suite [@delfosse2026jaxatari], we reproduce **SCoBots** (`2×64` relational concept-bottleneck PPO + VIPER decision-tree distillation, 3 seeds, `~1M` frames on CPU) across **all 9 original SCoBots Atari environments** (**Asterix**, **Bowling**, **Boxing**, **Freeway**, **Kangaroo**, **Pong**, **Seaquest**, **Skiing**, **Tennis**) *plus* all remaining **JAXAtari-15** games and **Donkey Kong** (**19 unique games total**). On its **Original SCoBots-9** suite, pure-JAX **SCoBots** leads all `~1M`-frame methods at **91.4%** median (**155.5%** mean) human-normalized score — hitting **100.1 ± 0.1** on Boxing (`VIPER Tree 99.8`, fidelity `95.1%`), **86.7 ± 9.4** on Bowling (`VIPER Tree 86.7`, fidelity `100%`), **21.0** on Pong, **32.0** on Freeway, and **−5,440** on Skiing — while achieving **9,400 ± 216** on Donkey Kong. Use the scope toggle below to switch between **All 19 Games**, **JAXAtari-15 (15)**, and **Original SCoBots-9 (9)**.

<div data-scientific-chart="shared-jax15-scobots"></div>

## Conclusion

Successive Concept Bottleneck Agents (SCoBots) demonstrate that decomposing visual RL policies into object and relational concept bottlenecks achieves performance on par with — and frequently superior to — black-box deep CNN agents while training faster on average (`7.5 h` vs. `10.8 h`). Crucially, inspecting SCoBots' transparent decision trees uncovered a previously unknown goal misalignment in **Pong** (relying on the enemy paddle's `99.6%`-correlated position rather than the ball) as well as monkey-farming reward hacking in **Kangaroo**, and enabled experts to correct misalignment, reward hacking, and delayed credit assignment directly through minimal concept pruning and object-centric reward shaping. Explicit relational bottlenecks prove essential for transparent decision-tree policies (preventing drops on `6/9` environments) while remaining resilient to noisy object detection on `8/9` games — charting a practical path toward human-inspectable, human-aligned RL agents.

## Paper & Resources

<div class="paper-callout">
  <div class="paper-callout-label">NeurIPS 2024 · Full Paper &amp; Code</div>
  <div class="paper-callout-title">Interpretable Concept Bottlenecks to Align Reinforcement Learning Agents</div>
  <div class="paper-callout-authors">Delfosse, Sztwiertnia, Rothermel, Stammer &amp; Kersting (2024) · <em>NeurIPS 2024</em> · <em>arXiv:2401.05821</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2401.05821" target="_blank" rel="noopener noreferrer">arXiv Abstract ↗</a>
    <a href="https://arxiv.org/pdf/2401.05821" target="_blank" rel="noopener noreferrer">Download Full PDF ↗</a>
    <a href="https://github.com/k4ntz/SCoBots" target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>
    <a href="https://neurips.cc/virtual/2024/poster/94653" target="_blank" rel="noopener noreferrer">NeurIPS 2024 Poster ↗</a>
  </div>
</div>
