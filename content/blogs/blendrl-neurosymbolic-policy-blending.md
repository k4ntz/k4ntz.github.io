---
title: "BlendRL: Merging Symbolic and Neural Policy Learning"
date: "10/15/2024"
category: "Paper Summaries"
tags: ["Paper Summaries", "Neurosymbolic RL", "Differentiable Logic", "Agent Alignment", "Explainable RL", "BlendRL"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/blendrl-neurosymbolic-policy-blending.jpg"
description: "Summary of BlendRL (ICLR 2025 Spotlight): running differentiable first-order logic policies and reactive neural policies in parallel via a learned symbolic blending module, extended across all 15 JAXAtari-15 environments."
---

<div class="paper-callout">
  <div class="paper-callout-label">ICLR 2025 Spotlight · Paper Summary</div>
  <div class="paper-callout-title">BlendRL: A Framework for Merging Symbolic and Neural Policy Learning</div>
  <div class="paper-callout-authors">Hikaru Shindo, <strong>Quentin Delfosse</strong>, Devendra Singh Dhami &amp; Kristian Kersting · <em>International Conference on Learning Representations (ICLR 2025, Spotlight)</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2410.11689" target="_blank" rel="noopener noreferrer">arXiv Paper (2410.11689) ↗</a>
    <a href="https://arxiv.org/pdf/2410.11689" target="_blank" rel="noopener noreferrer">PDF ↗</a>
    <a href="https://openreview.net/forum?id=60i0ksMAhd" target="_blank" rel="noopener noreferrer">OpenReview ↗</a>
    <a href="https://github.com/ml-research/blendrl" target="_blank" rel="noopener noreferrer">GitHub Code ↗</a>
  </div>
</div>

<div class="nudge-repro-note">
  <strong>Note on JAXAtari-15 Extension:</strong> Alongside the original ICLR 2025 results on <strong>Kangaroo</strong>, <strong>Seaquest</strong>, and <strong>DonkeyKong</strong>, we trained pure-JAX <strong>BlendRL</strong> policies (combining <a href="/blogs/nudge-differentiable-logic-policies/">NUDGE</a> strategic Prolog clauses with neural reactive policies) across all <strong>15 <a href="/blogs/jaxatari-high-throughput-arcade/">JAXAtari-15</a></strong> environments. Exact original paper raw tables, LLM rule-generation ablations, and Prolog rulesets are preserved in the <a href="#original-results">collapsed Appendix at the end of this post ↓</a>.
</div>

## Motivation & Problem

Human intelligence seamlessly combines two complementary modes of control — often described as **System 1** (fast, instinctive motor reactions such as punching an incoming monkey, shooting a shark, or carving around an obstacle) and **System 2** (deliberate, abstract reasoning over identifiable concepts such as climbing ladders toward a captive joey or surfacing before oxygen runs out). Traditional reinforcement learning forces an artificial dichotomy: deep neural policies excel at split-second reactive control but remain opaque black boxes prone to shortcut learning and local optima (for example, endlessly shooting sharks in Seaquest until running out of oxygen), whereas symbolic logic policies like **[NUDGE](/blogs/nudge-differentiable-logic-policies/)** provide transparent reasoning and strong generalization yet struggle to express subtle reactive timing without exhaustive expert rules. Sequential planner-to-RL pipelines also fall short when sudden hazards demand instantaneous reflexes without replanning — motivating **BlendRL**, a model-free neuro-symbolic framework that executes and trains symbolic and neural policies **in parallel**, dynamically merging them per state via a differentiable blending module.

<figure class="blog-figure">
  <img src="/images/blogs/blendrl-neurosymbolic-policy-blending-motivation.jpg" alt="Swiss editorial architectural diagram illustrating deliberate cobalt symbolic pathfinding along multi-tier ladders paired with swift teal-and-amber reactive evasion arcs around dynamic hazards" />
  <figcaption><strong>Reasoning and reacting in parallel:</strong> Complex environments require structured symbolic navigation across long-horizon spatial goals (cobalt pathways) alongside split-second neural reactions whenever dynamic hazards close in (amber/teal reactive arcs).</figcaption>
</figure>

<div data-scientific-chart="blendrl-fig1"></div>

## Method

- **Hybrid Dual State Representations (`s = (x, z)`):** BlendRL processes each state through two parallel channels — sub-symbolic inputs `x` (pixel stacks or kinematic entity deltas) feeding a fast reactive neural policy `π_neural_θ(x)`, and structured object-centric states `z ∈ ℝ^(n×m)` (entity positions, orientations, and states) feeding a differentiable first-order logic policy `π_logic_φ(z)`.
- **Memory-Efficient Graph Forward Reasoning & LLM Rule Discovery:** Rather than relying on hand-engineered rule templates or quadratic `O(C* × G*)` tensor groundings, BlendRL uses few-shot LLM prompting (GPT-4o) to synthesize candidate Prolog action rules, state predicates, and Python valuation functions directly from natural-language task descriptions, then evaluates them via bi-directional message passing on a bipartite **Forward Reasoning Graph** requiring only linear `O(C* + G*)` memory (scaling past `500` parallel environments).
- **Differentiable Symbolic Blending Module (`B_λ(z) → β ∈ [0, 1]`):** A compact, inspectable blending ruleset (e.g., `0.78 neural(X) :- closeby(P, Monkey)` vs. `0.11 logic(X) :- nothing_around(P)`) outputs a continuous state-dependent neural weight `β = B_λ(z)` that combines both action distributions in parallel: `π(a|s) = β · π_neural_θ(x) + (1 − β) · π_logic_φ(z)`.
- **Hybrid Mixed Value Function & Blending Entropy Regularization:** BlendRL trains all three modules (`θ`, `φ`, `λ`) jointly end-to-end with PPO using a hybrid critic `V(s) = β · V_neural_μ(x) + (1 − β) · V_OC_ω(z)` and adds an explicit blending entropy regularizer `R(β) = −β log β − (1 − β) log(1 − β)` so neither branch collapses during training.

<div data-scientific-chart="blendrl-architecture"></div>

## Experimental Evaluation

### Q1: Can BlendRL agents overcome both symbolic and neural agents' shortcomings?

<div data-scientific-chart="blendrl-q1-performance"></div>

### Q2: Can BlendRL produce both neural and symbolic explanations for its action selection?

<div data-scientific-chart="blendrl-q2-explanations"></div>

### Q3: Are BlendRL agents robust to environmental changes?

<div data-scientific-chart="blendrl-q3-robustness"></div>

### Q4: How do the neural and symbolic modules interact to maximize performance?

<div data-scientific-chart="blendrl-q4-interaction"></div>

## Conclusion

BlendRL shows that executing symbolic logic rules and reactive neural policies **in parallel** — governed by a transparent, differentiable blending module — unlocks synergistic gains that neither paradigm achieves in isolation. On the original ICLR 2025 Atari benchmarks, BlendRL surpasses all deep and neuro-symbolic baselines across every tested game (**474.4%** human-normalized score on **Kangaroo**, **94.7%** on **Seaquest**, and **48.4%** on **DonkeyKong**) while surviving enemy-removal and layout shifts where pure Neural PPO collapses to `0.0`. Extending BlendRL natively in pure JAX across all 15 **[JAXAtari-15](/blogs/jaxatari-high-throughput-arcade/)** games (`~1M` frames, 3 seeds on CPU) confirms this complementarity at scale: BlendRL averages **61.6%** normalized return (beating matched Neural OC-PPO on **15/15** games, **[SCoBots](/blogs/scobots-concept-bottlenecks/)** on **11/15**, `10M`-step JAXtari-OC on **9/15**, and pure **[NUDGE](/blogs/nudge-differentiable-logic-policies/)** on **8/15**), delivering standout gains precisely where reactive combat and strategic navigation intersect — **Kangaroo** (`2,000` vs. NUDGE `800`), **Frostbite** (`2,866`, #1 overall), **Phoenix** (`3,197` vs. `2,623`), **Beamrider** (`1,151` vs. `1,079`), **Seaquest** (`473` vs. `445`), **Pong** (`21.0`, #1), and **Montezuma’s Revenge** (`400.0`, #1) — while elevating its neural blending weight `β_reactive > β_calm` during reactive threats on **14/15** environments.

## Paper & Resources

<div class="paper-callout">
  <div class="paper-callout-label">ICLR 2025 Spotlight · Full Paper &amp; Code</div>
  <div class="paper-callout-title">BlendRL: A Framework for Merging Symbolic and Neural Policy Learning</div>
  <div class="paper-callout-authors">Shindo, Delfosse, Dhami &amp; Kersting (2025) · <em>ICLR 2025 (Spotlight)</em> · <em>arXiv:2410.11689</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2410.11689" target="_blank" rel="noopener noreferrer">arXiv Abstract ↗</a>
    <a href="https://arxiv.org/pdf/2410.11689" target="_blank" rel="noopener noreferrer">Download Full PDF ↗</a>
    <a href="https://openreview.net/forum?id=60i0ksMAhd" target="_blank" rel="noopener noreferrer">OpenReview ↗</a>
    <a href="https://github.com/ml-research/blendrl" target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>
  </div>
</div>

<div data-scientific-chart="blendrl-original-appendix"></div>
