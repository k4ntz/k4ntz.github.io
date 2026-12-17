---
title: "Allow neural reaction when logic reasoning fails"
date: "10/15/2024"
category: "Paper Summaries"
tags: ["Paper Summaries", "Neurosymbolic RL", "Differentiable Logic", "Agent Alignment", "Explainable RL", "BlendRL"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/blendrl-neurosymbolic-policy-blending.jpg"
description: "When pure logic policies struggle with split-second reflexes and neural agents exploit brittle shortcuts, BlendRL runs both streams in parallel with a transparent symbolic blender that stays robust under counterfactual environment shifts."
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

<div class="paper-tldr">
  <div class="paper-tldr-header">At a Glance · Key Takeaways</div>
  <ul class="paper-tldr-list">
    <li><span class="paper-tldr-key">Why Blend</span><span>Pure logic policies excel at transparent, counterfactual-safe planning but lag on split-second reflexes (punching, dodging, shooting), whereas neural networks react fast yet hide shortcuts.</span></li>
    <li><span class="paper-tldr-key">Parallel Architecture</span><span>BlendRL executes differentiable logic rules and a neural policy in parallel, coordinated by a transparent symbolic blender β(s) that shifts authority by context.</span></li>
    <li><span class="paper-tldr-key">Audit & Robustness</span><span>Delivers dual explanations (rule gradients + pixel saliency) and retains symbolic robustness under counterfactual shifts while matching or beating neural baselines.</span></li>
  </ul>
</div>

<div class="nudge-repro-note">
  <strong>Note on JAXAtari-15 Extension &amp; Evaluation Hygiene:</strong> Alongside the original ICLR 2025 results on <strong>Kangaroo</strong>, <strong>Seaquest</strong>, and <strong>DonkeyKong</strong>, we trained pure-JAX <strong>BlendRL</strong> policies (pairing <a href="/blogs/nudge-differentiable-logic-policies/">NUDGE</a> strategic Prolog clauses with reactive neural networks) across all <strong>15 <a href="/blogs/jaxatari-high-throughput-arcade/">JAXAtari-15</a></strong> environments. On combat- and evasion-heavy games (<strong>Kangaroo</strong>, <strong>Seaquest</strong>, <strong>Frostbite</strong>, and <strong>Montezuma’s Revenge</strong>), we enforce a strict strategic-vs.-reactive separation with <strong>training-only crafted reward shaping</strong> (always evaluated on <strong>100% unmodified sparse Atari scores</strong>) — documented in full in the <a href="#appendix-reward-shaping">Reward Shaping Appendix ↓</a>. Original ICLR 2025 paper raw tables, LLM ablations, and Prolog rulesets are preserved in the <a href="#original-results">collapsed Paper Appendix ↓</a>.
</div>

## Motivation & Problem

Human intelligence seamlessly combines two complementary modes of control — often described as **System 1** (fast, instinctive motor reactions such as punching an incoming monkey, shooting a shark, or carving around an obstacle) and **System 2** (deliberate, abstract reasoning over identifiable concepts such as climbing ladders toward a captive joey or surfacing before oxygen runs out). Traditional reinforcement learning forces an artificial dichotomy: deep neural policies excel at split-second reactive control but remain opaque black boxes prone to shortcut learning and local optima (for example, endlessly shooting sharks in Seaquest until running out of oxygen), whereas symbolic logic policies like **[NUDGE](/blogs/nudge-differentiable-logic-policies/)** provide transparent reasoning and strong generalization yet struggle to express subtle reactive timing without exhaustive expert rules. Sequential planner-to-RL pipelines also fall short when sudden hazards demand instantaneous reflexes without replanning — motivating **BlendRL**, a model-free neuro-symbolic framework that executes and trains symbolic and neural policies **in parallel**, dynamically merging them per state via a differentiable blending module.

<div data-scientific-chart="blendrl-fig1"></div>

## Method

- **Hybrid Dual State Representations (`s = (x, z)`):** BlendRL processes each state through two parallel channels — sub-symbolic inputs `x` (pixel stacks or kinematic entity deltas) feeding a fast reactive neural policy `π_neural_θ(x)`, and structured object-centric states `z ∈ ℝ^(n×m)` (entity positions, orientations, and states) feeding a differentiable first-order logic policy `π_logic_φ(z)`.
- **Memory-Efficient Graph Forward Reasoning & LLM Rule Discovery:** Rather than relying on hand-engineered rule templates or quadratic `O(C* × G*)` tensor groundings, BlendRL uses few-shot LLM prompting (GPT-4o) to synthesize candidate Prolog action rules, state predicates, and Python valuation functions directly from natural-language task descriptions, then evaluates them via bi-directional message passing on a bipartite **Forward Reasoning Graph** requiring only linear `O(C* + G*)` memory (scaling past `500` parallel environments).
- **Differentiable Symbolic Blending Module (`B_λ(z) → β ∈ [0, 1]`):** A compact, inspectable blending ruleset (e.g., `0.78 neural(X) :- closeby(P, Monkey)` vs. `0.11 logic(X) :- nothing_around(P)`) outputs a continuous state-dependent neural weight `β = B_λ(z)` that combines both action distributions in parallel: `π(a|s) = β · π_neural_θ(x) + (1 − β) · π_logic_φ(z)`.
- **Hybrid Mixed Value Function & Blending Entropy Regularization:** BlendRL trains all three modules (`θ`, `φ`, `λ`) jointly end-to-end with PPO using a hybrid critic `V(s) = β · V_neural_μ(x) + (1 − β) · V_OC_ω(z)` and adds an explicit blending entropy regularizer `R(β) = −β log β − (1 − β) log(1 − β)` so neither branch collapses during training.
- **Preventing Early Blender Collapse & Strategic–Reactive Separation (JAXAtari-15):** When `π_logic` starts functional at step 0 while `π_neural` is uniform across 18 Atari actions, unconstrained early gradients can crush `β → 0` and starve `π_neural`. On reactive combat/evasion titles (**Kangaroo**, **Seaquest**, **Frostbite**), we remove combat clauses from `π_logic` (enforcing pure System 2 planning), feed permutation-invariant sorted relational hazard features into `π_neural`, warm up `π_neural` before unfreezing `B_λ(z)`, and pair sparse Atari scores with **training-only** crafted reward shaping (see the [Reward Shaping Appendix](#appendix-reward-shaping); all evaluations use strictly unmodified game scores).

<div data-scientific-chart="blendrl-architecture"></div>

## Experimental Evaluation

### Q1: Can BlendRL agents overcome both symbolic and neural agents' shortcomings?

Enforcing strict strategic-vs.-reactive separation alongside [training-only crafted reward shaping](#appendix-reward-shaping) lifts **Seaquest** nearly **3×** over pure logic (**1,376 ± 458** vs. NUDGE `445`, SCoBots `440`, OCAtari `898`, and ALE `1,237`), lifts **Kangaroo** to **1,800 ± 707** (`2.25×` NUDGE `800`, visibly switching to `π_neural` to punch monkeys for `+200` before climbing to the joey), and achieves **#1 overall** on **Frostbite** (**2,813 ± 45** across 3 seeds, `5,001` zero-shot on `no_enemies`). Every score reported below is evaluated strictly on **unmodified sparse Atari returns**.

<div data-scientific-chart="blendrl-q1-performance"></div>

### Q2: Can BlendRL produce both neural and symbolic explanations for its action selection?

<div data-scientific-chart="blendrl-q2-explanations"></div>

### Q3: Are BlendRL agents robust to environmental changes?

<div data-scientific-chart="blendrl-q3-robustness"></div>

### Q4: How do the neural and symbolic modules interact to maximize performance?

With early blender warmup and [training-only combat/evasion shaping](#appendix-reward-shaping), the symbolic blender cleanly separates calm strategic states from reactive encounters — jumping from `β_calm = 0.19 → β_reactive = 0.85` on **Kangaroo** (punching monkeys with `RIGHTFIRE`), `0.23 → 0.91` on **Seaquest** (blasting sharks/subs while leaving 6-diver & oxygen surfacing to logic), and `0.20 → 0.83` on **Frostbite** (leaping around crabs, clams, snow geese, and the Level 3+ shore polar bear without burning igloo blocks).

<div data-scientific-chart="blendrl-q4-interaction"></div>

## Conclusion

BlendRL shows that executing symbolic logic rules and reactive neural policies **in parallel** — governed by a transparent, differentiable blending module — unlocks synergistic gains that neither paradigm achieves in isolation. On the original ICLR 2025 Atari benchmarks, BlendRL surpasses all deep and neuro-symbolic baselines across every tested game (**474.4%** human-normalized score on **Kangaroo**, **94.7%** on **Seaquest**, and **48.4%** on **DonkeyKong**) while surviving enemy-removal and layout shifts where pure Neural PPO collapses to `0.0`. Extending BlendRL natively in pure JAX across all 15 **[JAXAtari-15](/blogs/jaxatari-high-throughput-arcade/)** games (3 seeds on CPU, with [training-only crafted reward shaping](#appendix-reward-shaping) on combat/evasion titles and strictly unmodified evaluation) places **BlendRL #1 among all `~1M`-frame and `10M`-step object-centric methods** at **64.5%** mean normalized return (surpassing pure **[NUDGE](/blogs/nudge-differentiable-logic-policies/)** `62.1%`, Classic Logic `58.1%`, `10M`-step JAXtari-OC `49.0%`, **[SCoBots](/blogs/scobots-concept-bottlenecks/)** `40.8%`, and matched Neural OC-PPO `14.5%`). BlendRL wins **15/15** games against matched Neural OC, **11/15** against SCoBots, and **9/15** against `10M`-step JAXtari-OC — delivering its largest gains precisely where reactive control and strategic planning intersect: **Seaquest** (`1,376` vs. NUDGE `445`, `3,664` zero-shot on `unlimited_oxygen`), **Kangaroo** (`1,800` vs. `800`), **Frostbite** (`2,813 ± 45`, #1 overall), **Phoenix** (`3,197`), **Beamrider** (`1,151`), **Pong** (`21.0`, #1), and **Montezuma’s Revenge** (`400.0`, #1) — while elevating `β_reactive > β_calm` on **14/15** environments.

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

<a id="appendix-reward-shaping"></a>

## Appendix: Crafted Training-Only Reward Shaping Signals

<div class="nudge-repro-note">
  <strong>Strict Evaluation Hygiene:</strong> All crafted shaping terms below are added <strong>strictly inside training rollouts</strong> (<code>r_train = r_env + r_shape(s_t, a_t, s_{t+1})</code>) to overcome early sparse-credit starvation in the reactive neural branch (<code>π_neural</code>) and multi-stage navigation tasks. <strong>Every benchmark score, learning curve, zero-shot modification result, and Figure 1 score counter reports 100% unmodified sparse JAXAtari game scores (<code>r_eval = r_env</code>).</strong> Source implementation: <code>scripts/nudge_jax15/blendrl_specs.py</code> in <code>k4ntz/JAXtari</code>.
</div>

| Environment | Applied To | Training Shaping Objective `r_shape(s_t, a_t, s_{t+1})` | Why Needed (Failure Mode Prevented) |
| :--- | :--- | :--- | :--- |
| **Kangaroo** | BlendRL | `14·ΔΦ_kg(s) + 250·1[level_up] + 120·1[monkey_KO] + 6·1[facing_punch_in_range] + 18·1[evaded_falling_coco] − 120·1[crash or life_lost]` | Sparse `+2,000` joey & `+200` monkey rewards caused early `π_neural` to flee/ignore monkeys; the SCoBots floor-ladder potential `Φ_kg(s) ∈ [0, 4]` (floor index `0..3` plus `1 − abs(x_P − x_goal)/140` toward next floor ladder or joey) + punch/evasion terms teach `π_neural` crisp `RIGHTFIRE`/`LEFTFIRE` monkey knockouts and coconut evasion. |
| **Seaquest** | BlendRL | `40·1[diver_pickup] + 150·1[6diver_rescue] + 1.6·clip(−Δd_diver/36, ±2) + 2.5·1[aligned_shot] + 10·1[enemy_kill] + 20·1[safe_O2_refill] − 90·1[life_lost]` | Unshaped agents either suffocated at bottom lanes or bobbed vertically without collecting 6 divers; combining diver-pickup & 6-diver rescue incentives with same-lane firing alignment and early oxygen surfacing (`ox < 24`) lifts score `2.9×` (`473 → 1,376`, `3,664` on `unlimited_oxygen`). |
| **Frostbite** | BlendRL | `4.5·Δigloo⁺ − 16·Δigloo⁻ + 90·1[level_up] + 25·1[fish_eaten] + 4·clip(−Δd_door/160, ±2)·1[igloo≥16] + 12·1[evaded_row_enemy] − 65·1[sink or life_lost]` | Unshaped reactive `π_neural` spammed `FIRE` actions (which reverse ice flow at the cost of `-1` igloo block!) and jumped into water; penalizing `Δigloo⁻` and rewarding safe same-row crab/clam/goose/bear evasion yields `2,813 ± 45` (#1 overall) with zero `FIRE` spam. |
| **Montezuma’s Revenge** | NUDGE & BlendRL | `8·(Φ_mz(s_{t+1}) − Φ_mz(s_t)) − 30·1[life_lost]` | Sparse Room-4 rewards (`+100` key, `+300` door) give zero gradient before clearing the skull twice; monotonic waypoint potential `Φ_mz(s)` across ladder descent → skull jump → key grab → return skull jump → rope → top-gap jump → door guides exact `400.0 ± 0.0` (5/5 lives). |

All remaining 11 JAXAtari-15 environments (*Asteroids, Beamrider, Breakout, Enduro, Freeway, Gravitar, MsPacman, Phoenix, Pong, Skiing, Tennis*) train with **zero reward shaping** (`r_train = r_env`).

<div data-scientific-chart="blendrl-original-appendix"></div>
