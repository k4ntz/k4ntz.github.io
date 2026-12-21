---
title: "Distilling misaligned agents into aligned neurosymbolic logic policies"
date: "06/02/2023"
category: "Paper Summaries"
tags: ["Paper Summaries", "Neurosymbolic RL", "Agent Alignment", "Explainable RL", "Object-Centric RL"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/nudge-differentiable-logic-policies.jpg"
description: "Black-box RL agents frequently hide brittle shortcuts behind high scores; neurally guided symbolic abstraction distills them into compact, verifiable first-order logic rules that generalize zero-shot across counterfactual modifications."
citePaper: "delfosse2023nudge"
---

<div class="paper-callout">
  <div class="paper-callout-label">NeurIPS 2023 · Paper Summary</div>
  <div class="paper-callout-title">Interpretable and Explainable Logical Policies via Neurally Guided Symbolic Abstraction</div>
  <div class="paper-callout-authors"><strong>Quentin Delfosse</strong>*, Hikaru Shindo*, Devendra Singh Dhami &amp; Kristian Kersting · <em>Advances in Neural Information Processing Systems (NeurIPS 2023)</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2306.01439" target="_blank" rel="noopener noreferrer">arXiv Paper (2306.01439) ↗</a>
    <a href="https://arxiv.org/pdf/2306.01439" target="_blank" rel="noopener noreferrer">PDF ↗</a>
    <a href="https://github.com/k4ntz/NUDGE" target="_blank" rel="noopener noreferrer">GitHub Code ↗</a>
    <a href="https://neurips.cc/virtual/2023/poster/71758" target="_blank" rel="noopener noreferrer">NeurIPS Poster ↗</a>
  </div>
</div>

<div class="paper-tldr">
  <div class="paper-tldr-header">At a Glance · Key Takeaways</div>
  <ul class="paper-tldr-list">
    <li><span class="paper-tldr-key">The Idea</span><span>Distill misaligned or opaque neural policies into weighted, human-readable first-order logic rules via neurally guided symbolic search and differentiable forward-chaining PPO.</span></li>
    <li><span class="paper-tldr-key">Zero-Shot Counterfactuals</span><span>Because rules reason over object relations instead of pixel layouts, NUDGE generalizes zero-shot to counterfactual JAXAtari mods where neural policies fail.</span></li>
    <li><span class="paper-tldr-key">Exact Auditability</span><span>Exact input gradients trace every action directly to concrete logic predicates, letting practitioners inspect, verify, and edit policies line by line.</span></li>
  </ul>
</div>

<div class="nudge-repro-note">
  <strong>Note on 19-Game JAXAtari Reproduction:</strong> To provide live playable rollouts and complete benchmark coverage, Figure 1 and the three research questions (Q1–Q3) below are reproduced natively in pure JAX using <a href="/blogs/jaxatari-high-throughput-arcade/">JAXAtari</a> environments across all <strong>15 JAXAtari-15</strong> base games <em>plus</em> both original NUDGE Atari environments (<strong>Asterix</strong> &amp; <strong>Freeway</strong>) and the 3 extra original SCoBots/BlendRL titles (<strong>Bowling</strong>, <strong>Boxing</strong>, <strong>Donkey Kong</strong>) — <strong>19 games total</strong>. All original NeurIPS 2023 results on <strong>GetOut</strong>, <strong>3Fishes</strong>, <strong>Loot</strong>, and <strong>OCAtari</strong> (Figs. 1–6 &amp; Tables 1–2) remain preserved in the <a href="#original-results">collapsed Appendix at the end of this post ↓</a>.
</div>

## Motivation & Problem

Deep reinforcement learning agents rely on neural networks that require minimal prior engineering, yet they remain opaque black boxes that neither articulate why an action was chosen nor adapt gracefully when an environment changes. Existing neurosymbolic approaches like **Neural Logic RL (NLRL)** [@jiang2019nlrl] encode policies as first-order logic rules via differentiable inductive logic programming (`∂ILP`) [@evans2018learning], improving transparency — but template-based rule enumeration scales exponentially with entities and relations, frequently invents meaningless intermediate predicates, and still lacks **explainability** (the ability to adaptively quantify which specific input facts drove a decision in a given state). **NUDGE** (*Neurally gUided Differentiable loGic policiEs*) bridges this gap: it uses a trained neural policy to guide symbolic rule discovery and compiles weighted first-order logic rules into an end-to-end differentiable forward reasoner [@shindo2021nsfr] that is simultaneously **globally interpretable**, **locally explainable via input gradients**, and **robust to environment shifts**.

<div data-scientific-chart="nudge-fig1"></div>

## Method

- **Action-State First-Order Logic Language:** NUDGE separates predicates into **state predicates** `P_S` (e.g., `type(O1, agent)`, `closeby(O1, O2)`, `on_right(O2, O1)`, `¬has_key(O1)`) and purpose-annotated **action predicates** `P_A` (e.g., `right[to_key]`, `right[to_door]`, `jump`), enabling multiple human-readable clauses to express distinct motivations for taking the same game action.
- **Differentiable Forward Reasoning (`sₜ → v⁽⁰⁾ → v_A → p(aₜ|sₜ)`):** A relational perception module converts detected object-centric states into a probabilistic valuation vector `v⁽⁰⁾ ∈ [0,1]^G`. Each candidate rule is compiled into an index tensor; `T`-step differentiable forward chaining conjoins rule bodies via product t-norm, merges existential substitutions with smooth `softor^γ`, softly selects `M` weighted rules via `softmax(W)`, and maps induced action valuations `v_A` into the final action distribution `p(aₜ|sₜ)`.
- **Neurally-Guided Symbolic Abstraction (Top-`k` Search):** To eliminate exponential template explosion and uninterpretable invented predicates, NUDGE queries a pretrained neural policy `π_θ` as an oracle, iteratively refining elementary clauses and scoring candidate rules by their normalized dot-product alignment with `π_θ` to keep only the top-`k` promising clauses per action.
- **Logic Actor – Neural Critic PPO & Gradient Explanations:** Rule weights `W` are optimized end-to-end with PPO [@schulman2017ppo] using a neural critic `v_φ` (automatically driving redundant rule weights toward zero). Because forward chaining is fully differentiable, backpropagating `∂v_A / ∂v⁽⁰⁾` directly attributes any chosen action to the exact probabilistic input atoms that triggered it.

<div data-scientific-chart="nudge-architecture"></div>

## Experimental Evaluation

### Q1: How does NUDGE compare with neural and logic baselines?

<div data-scientific-chart="nudge-rq1-performance"></div>

### Q2: Can NUDGE agents easily adapt to environmental changes?

<div data-scientific-chart="nudge-jax-q2"></div>

### Q3: Are NUDGE agents interpretable and explainable?

<div data-scientific-chart="nudge-jax-q3"></div>

## Conclusion

NUDGE demonstrates that combining **neurally-guided symbolic abstraction** with **differentiable first-order logic** yields policies that match or surpass deep neural baselines while remaining globally interpretable, locally explainable, and naturally robust to shifts. Reproducing Q1–Q3 natively in pure JAX across **all 19 unified JAXAtari environments** [@delfosse2026jaxatari] (all 15 **JAXAtari-15** games plus **Asterix**, **Bowling**, **Boxing**, and **Donkey Kong** — `5–12` weighted Prolog clauses per game at **31k–3.35M frames/s** on CPU, `0.3–23.6s/seed`) confirms these strengths at scale: NUDGE wins **19/19** games against matched Neural OC-PPO at `~1M` frames (**41.4%** median / **118.0%** mean HNS vs. Neural OC `0.9%` median), reaches **62.6%** median HNS across its original Atari-2 (**Asterix** `1,633`, **Freeway** `32.0`), scores **5,300 ± 245** on Donkey Kong, **97.1 ± 0.9** on Boxing, and **80.0 ± 0.0** on Bowling, matches or exceeds published `10M`-step **JAXtari-OC** on **9/15** JAXAtari-15 games (`~10×` fewer frames), and matches or exceeds `10M`-step **JAXtari-Pixel** on **6/15** (**Asteroids** `5,029`, **Frostbite** `2,643`, **Montezuma’s Revenge** `400`, **Freeway** `32.0`, **Pong** `20.7`, **Skiing** `20/20` gates), while pairing NUDGE’s strategic rules with a reactive neural branch in **[BlendRL](/blogs/blendrl-neurosymbolic-policy-blending/)** [@shindo2025blendrl] unlocks further gains on combat- and evasion-heavy titles (**Donkey Kong** `6,133`, **Seaquest** `1,376`, **Kangaroo** `1,800`, **Frostbite** `2,813`, **Asterix** `3,517`, lifting BlendRL to **46.8%** median HNS). Evaluated zero-shot across **19** JAXAtari visual and dynamics modifications without retraining, NUDGE preserves zero-shot generalization under both visual shifts (`Breakout ball_color` `259`, `Freeway black_cars` `32.0`) and layout/dynamics shifts (`Pong lazy_enemy` `21.0`, `Donkey Kong shifted_ladders` `5,500` &amp; `center_ladders` `6,400`, `Boxing center_enemy` `76.5`, `Bowling shifted_down` `70.0`), while producing sparse, faithful `jax.grad` input-atom attributions. The complete original NeurIPS 2023 paper results on **GetOut**, **3Fishes**, **Loot**, and **OCAtari** [@delfosse2024ocatari] can be expanded in the Appendix below.

## Paper & Resources

<div class="paper-callout">
  <div class="paper-callout-label">NeurIPS 2023 · Full Paper &amp; Code</div>
  <div class="paper-callout-title">Interpretable and Explainable Logical Policies via Neurally Guided Symbolic Abstraction</div>
  <div class="paper-callout-authors">Delfosse*, Shindo*, Dhami &amp; Kersting (2023) · <em>NeurIPS 2023</em> · <em>arXiv:2306.01439</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2306.01439" target="_blank" rel="noopener noreferrer">arXiv Abstract ↗</a>
    <a href="https://arxiv.org/pdf/2306.01439" target="_blank" rel="noopener noreferrer">Download Full PDF ↗</a>
    <a href="https://github.com/k4ntz/NUDGE" target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>
    <a href="https://neurips.cc/virtual/2023/poster/71758" target="_blank" rel="noopener noreferrer">NeurIPS 2023 Poster ↗</a>
  </div>
</div>

<div data-scientific-chart="nudge-original-appendix"></div>
