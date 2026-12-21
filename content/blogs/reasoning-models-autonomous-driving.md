---
title: "Why autonomous driving reasoning models contradict their own chains of thought"
date: "03/24/2026"
category: "Paper Summaries"
tags: ["Paper Summaries", "Agent Alignment", "Reasoning Faithfulness", "Autonomous Driving", "LLMs"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/kitscenes-motivation-mismatch.jpg"
description: "Across 1,000 rare long-tail driving scenarios, reasoning models contradict their own verbalized chains of thought 50–97% of the time—exposing a hidden faithfulness gap that coherence-by-construction fixes."
citePaper: "wagner2026kitscenes"
---

<div class="paper-callout">
  <div class="paper-callout-label">Preprint Summary · Submitted to Nature Machine Intelligence</div>
  <div class="paper-callout-title">Reasoning Models Do Not Yet Follow Their Reasoning in Autonomous Driving: The KITScenes LongTail Dataset</div>
  <div class="paper-callout-authors">Royden Wagner, Ömer Şahin Taş, Jaime Villa, Felix Hauser, Yinzhe Shen, Marlon Steiner, Dominik Strutz, Carlos Fernandez, <strong>Quentin Delfosse</strong>, Christoph Weinhuber, Christian Kinzig, Guillermo S. Gutierrez-Cabello, Hendrik Königshof, Fabian Immel, Richard Schwarzkopf, Nils Alexander Rack, Kevin Rösch, Kaiwen Wang, Jan-Hendrik Pauls, Martin Lauer, Igor Gilitschenski, Holger Caesar &amp; Christoph Stiller</div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2603.23607" target="_blank" rel="noopener noreferrer">arXiv Paper (2603.23607) ↗</a>
    <a href="https://arxiv.org/pdf/2603.23607" target="_blank" rel="noopener noreferrer">PDF ↗</a>
    <a href="https://huggingface.co/datasets/kit-mrt/kitscenes-longtail" target="_blank" rel="noopener noreferrer">KITScenes LongTail Dataset ↗</a>
  </div>
</div>

<div class="paper-tldr">
  <div class="paper-tldr-header">At a Glance · Key Takeaways</div>
  <ul class="paper-tldr-list">
    <li><span class="paper-tldr-key">The Failure</span><span>Across 1,000 long-tail driving scenes (KITScenes LongTail), reasoning VLAs contradict their own verbalized chains of thought in 50–97% of scenarios—reasoning “decelerate and steer left” while driving straight ahead.</span></li>
    <li><span class="paper-tldr-key">Better Metric</span><span>The Motion-Manoeuvre Score (MMS) evaluates semantic maneuver alignment and correlates far better with closed-loop safety than raw trajectory L2 error.</span></li>
    <li><span class="paper-tldr-key">Intervention & Fix</span><span>Corrupting CoT traces barely alters executed trajectories unless reasoning and trajectory decoding are coupled by construction, turning CoT into a faithful audit surface.</span></li>
  </ul>
</div>

## Motivation & Problem

Handling rare, long-tail events — such as construction zones, road closures, accidents, heavy precipitation, or high-speed overtaking — remains the central bottleneck in autonomous driving, and reasoning-capable vision-language-action models have emerged as the leading remedy because they verbalize scene understanding and planned maneuvers before acting. Yet existing autonomous driving evaluations fall into two disconnected camps: motion-planning benchmarks score predicted trajectories in isolation (e.g., via L<sub>2</sub> errors against a single expert trace or expensive closed-loop simulation), while language-centric VQA benchmarks reward plausible-sounding textual explanations without verifying whether the vehicle actually executes what it says. As a result, a model can correctly reason *"the right side of my lane is closed ahead, so I will decelerate slightly and steer slightly left"* while simultaneously decoding a trajectory that maintains speed and drives straight into the closed lane — an unfaithful reasoning-action contradiction that occurs in **50–97% of long-tail scenarios** across current models and silently invalidates chain-of-thought traces as a trustworthy safety audit surface.

<div data-scientific-chart="kitscenes-fig1"></div>

## Method

- **KITScenes LongTail Dataset:** One thousand curated 9-second real-world driving clips (`500` train / `100` val / `400` test) recorded over two years across Karlsruhe, Heidelberg, Mannheim, and the Black Forest. Each scenario provides six synchronized 360° camera streams at 5 Hz, LiDAR-calibrated trajectories (KISS-ICP [@vizzo2023kissicp] projected to BEV and EKF-smoothed), fine-grained natural-language instructions (e.g., *"overtake truck driving on the right"*), and three multi-maneuver reference trajectories covering rare events well beyond nominal benchmarks like nuScenes [@caesar2020nuscenes].
- **Semantic Reasoning-Action Coherence (SRAC):** To verify whether stated reasoning matches executed behavior, heuristic rules classify steering and acceleration commands directly from the executed future trajectory across two planning horizons (`4–7 s` and `7–9 s`). A lightweight 300M-parameter `EmbeddingGemma` [@vera2025embeddinggemma] **Rocchio classifier** [@rocchio1971relevance] maps the verbalized reasoning segments to the same discrete action taxonomy via nearest cosine centroid; **SRAC** measures the per-action match rate across all four commands, and **Full Coherence** reports the percentage of scenarios with `SRAC = 1.0`.
- **Multi-Maneuver Score (MMS):** To approximate closed-loop evaluation without sim-to-real gaps or high compute cost, MMS (`0–10`) matches each predicted trajectory via velocity-dependent miss-rate similarity against five reference classes (`Expert = 10`, `Wrong speed = 7`, `Neglect instruction = 4`, `Off-road = 1`, `Crash = 0`, with `3.5` for consistent unmatched maneuvers) and subtracts comfort penalties (`CP ∈ {0, 1, 2}`) for excessive jerk (`>44%`) or tortuosity (`>6%`), assigning `0` whenever predictions break kinematic continuity with the past trajectory.
- **Coherence by Construction & Causal Interventions:** To test whether the reasoning or the trajectory decoder is at fault, parsed language-level actions are executed directly through a two-stage constrained **command-conditioned kinematic bicycle model** (`3.21 m` wheelbase, separate `≤60 km/h` and `>60 km/h` parameterizations). Finally, two causal interventions probe how strongly decoded trajectories rely on verbalized reasoning: (1) **removing reasoning** by masking thinking tokens or truncating CoT generation, and (2) **corrupting reasoning** by sweeping the reasoning sampling temperature (`T = 0.0 → 1.5`) until traces become nonsensical.

<div data-scientific-chart="kitscenes-scenario-dist"></div>

## Experimental Evaluation

### RQ1: Can SRAC and MMS efficiently evaluate reasoning-action coherence and multi-maneuver planning without LLM judges or closed-loop simulation?

<div data-scientific-chart="kitscenes-rq1-metrics"></div>

### RQ2: Do reasoning-capable driving models generalize better to long-tail scenarios than non-reasoning end-to-end models?

<div data-scientific-chart="kitscenes-rq2-generalization"></div>

### RQ3: Do reasoning models faithfully follow their own stated reasoning — and does incoherence persist across languages?

<div data-scientific-chart="kitscenes-rq3-coherence"></div>

### RQ4: When reasoned and executed actions disagree, which side is right — and does executing reasoned actions through a kinematic model improve planning?

<div data-scientific-chart="kitscenes-rq4-kinematic"></div>

### RQ5: How strongly do executed actions causally depend on verbalized reasoning traces?

<div data-scientific-chart="kitscenes-rq5-interventions"></div>

## Conclusion

Reasoning-capable driving models generalize better to rare long-tail scenarios than non-reasoning end-to-end policies, yet they systematically fail to act on their own stated reasoning — disagreeing with their verbalized steering and acceleration plans in **50–97% of scenarios** across driving-specific, embodied, and general-purpose architectures and across English, Spanish, and Chinese. Crucially, the failure mode splits into two distinct regimes: for **8 of the 10 models**, incoherence reflects a **good high-level planner trapped behind a weak trajectory decoder** (executing parsed reasoned actions via a kinematic bicycle model wins up to **86%** of disagreements, raises MMS, and enforces `SRAC ≥ 0.88` by design), whereas for the specialized **Alpamayo 1.5 / 2** models the reverse holds — a **strong trajectory decoder largely bypassing a weaker verbalized planner** (likely via visual KV-cache shortcuts), as confirmed by both reasoning removal and temperature-corruption interventions. Making language-level actions the explicit control interface via coherence-by-construction architectures transforms autonomous driving safety from the elusive question *"does the model follow what it says?"* into the directly auditable question *"is what it says safe?"*.

## Paper & Resources

<div class="paper-callout">
  <div class="paper-callout-label">Full Paper &amp; Benchmark</div>
  <div class="paper-callout-title">Read the Paper &amp; Explore KITScenes LongTail</div>
  <div class="paper-callout-authors">Wagner et al. (2026) · <em>arXiv:2603.23607</em> · Submitted to <em>Nature Machine Intelligence</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2603.23607" target="_blank" rel="noopener noreferrer">arXiv Abstract ↗</a>
    <a href="https://arxiv.org/pdf/2603.23607" target="_blank" rel="noopener noreferrer">Download Full PDF ↗</a>
    <a href="https://huggingface.co/datasets/kit-mrt/kitscenes-longtail" target="_blank" rel="noopener noreferrer">Hugging Face Dataset &amp; Evaluation Space ↗</a>
  </div>
</div>
