---
title: "Interpretable and Explainable Logical Policies via Neurally Guided Symbolic Abstraction (NUDGE)"
date: "06/02/2023"
category: "Paper Summaries"
tags: ["Paper Summaries", "Neurosymbolic RL", "Differentiable Logic", "Explainable RL", "Agent Alignment", "NUDGE"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/nudge-differentiable-logic-policies.jpg"
description: "Summary of NUDGE (NeurIPS 2023): using pretrained neural agents to guide top-k first-order rule search, then training weighted differentiable logic policies with PPO for human-readable rules, faithful gradient explanations, and zero-shot adaptation."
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

## Motivation & Problem

Deep reinforcement learning agents rely on neural networks that require minimal prior engineering, yet they remain opaque black boxes that neither articulate why an action was chosen nor adapt gracefully when an environment changes. Existing neurosymbolic approaches like **Neural Logic RL (NLRL)** encode policies as first-order logic rules via differentiable inductive logic programming (`∂ILP`), improving transparency — but template-based rule enumeration scales exponentially with entities and relations, frequently invents meaningless intermediate predicates, and still lacks **explainability** (the ability to adaptively quantify which specific input facts drove a decision in a given state). **NUDGE** (*Neurally gUided Differentiable loGic policiEs*) bridges this gap: it uses a trained neural policy to guide symbolic rule discovery and compiles weighted first-order logic rules into an end-to-end differentiable forward reasoner that is simultaneously **globally interpretable**, **locally explainable via input gradients**, and **robust to environment shifts**.

<div data-scientific-chart="nudge-fig1"></div>

## Method

- **Action-State First-Order Logic Language:** NUDGE separates predicates into **state predicates** `P_S` (e.g., `type(O1, agent)`, `closeby(O1, O2)`, `on_right(O2, O1)`, `¬has_key(O1)`) and purpose-annotated **action predicates** `P_A` (e.g., `right[to_key]`, `right[to_door]`, `jump`), enabling multiple human-readable clauses to express distinct motivations for taking the same game action.
- **Differentiable Forward Reasoning (`sₜ → v⁽⁰⁾ → v_A → p(aₜ|sₜ)`):** A relational perception module converts detected object-centric states into a probabilistic valuation vector `v⁽⁰⁾ ∈ [0,1]^G`. Each candidate rule is compiled into an index tensor; `T`-step differentiable forward chaining conjoins rule bodies via product t-norm, merges existential substitutions with smooth `softor^γ`, softly selects `M` weighted rules via `softmax(W)`, and maps induced action valuations `v_A` into the final action distribution `p(aₜ|sₜ)`.
- **Neurally-Guided Symbolic Abstraction (Top-`k` Search):** To eliminate exponential template explosion and uninterpretable invented predicates, NUDGE queries a pretrained neural policy `π_θ` as an oracle, iteratively refining elementary clauses and scoring candidate rules by their normalized dot-product alignment with `π_θ` to keep only the top-`k` promising clauses per action.
- **Logic Actor – Neural Critic PPO & Gradient Explanations:** Rule weights `W` are optimized end-to-end with PPO using a neural critic `v_φ` (automatically driving redundant rule weights toward zero). Because forward chaining is fully differentiable, backpropagating `∂v_A / ∂v⁽⁰⁾` directly attributes any chosen action to the exact probabilistic input atoms that triggered it.

<div data-scientific-chart="nudge-architecture"></div>

## Experimental Evaluation

### Q1: How does NUDGE compare with neural and logic baselines?

<div data-scientific-chart="nudge-rq1-performance"></div>

### Q2: Can NUDGE agents easily adapt to environmental changes?

<div data-scientific-chart="nudge-rq2-adaptation"></div>

### Q3: Are NUDGE agents interpretable and explainable?

<div data-scientific-chart="nudge-rq3-explainability"></div>

## Conclusion

NUDGE demonstrates that combining **neurally-guided symbolic abstraction** with **differentiable first-order logic** yields policies that match or surpass deep neural baselines while remaining both globally interpretable and locally explainable. Across three relational benchmarks (**GetOut**, **3Fishes**, **Loot**) and two Atari games (**Asterix** `6,259` vs. DQN `124.5`, **Freeway** `21.4` vs. `25.8`), NUDGE learns compact policies of just `5–8` weighted Prolog clauses, converges ~`17×` faster than Neural PPO on **Loot**, and outperforms non-differentiable discrete logic (`w = 1.0`) across every benchmark. Crucially, because policies operate over explicit first-order relations, NUDGE transfers zero-shot to larger entity counts (**GetOut+** `+3.60` vs. PPO `−20.88`), color shifts (**Loot-C** `+5.63` vs. `0.83`), and single-predicate edits (**3Fishes-C** `+3.26` vs. `−0.37`), while producing faithful input-atom gradient explanations where neural gradients attend to spurious features. Reproducing NUDGE natively in pure JAX on **JAXAtari** (see Figure 1 and Q1’s *JAXAtari Reproduction* tab) confirms the same behavior at **192k–1.37M frames/s** on CPU: `32.0 ± 0.0` on **Freeway** in `1.2s/seed` (transferring zero-shot to `black_cars` at `32.0` and `static_cars` at `41.0`) and `1,633 ± 1,390` on **Asterix** (`8×` matched Neural OC-PPO) in `12.8s/seed`.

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
