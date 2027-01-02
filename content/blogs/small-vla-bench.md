---
title: "Pretrained VLMs are not enough: auditing robot policies for modality shortcuts"
date: "12/31/2026"
category: "Paper Summaries"
tags: ["Paper Summaries", "Robotics", "VLAs", "Agent Alignment", "Benchmarks"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/small-vla-bench.jpg"
description: "Part 3 of 3 in the Small-VLA series: across 12,966 episodes and seven Vision-Language-Action policies (450M to 4.1B), benchmark parity hides three incompatible shortcut regimes—including a 4B model that solves two-thirds of tasks completely blind."
---

<div class="paper-callout">
  <div class="paper-callout-label">Series · Part 3 of 3 · Causal Shortcut Audit</div>
  <div class="paper-callout-title">Pretrained VLMs Are Not Enough: Causal Counterfactual Auditing of Modality Shortcuts in VLAs</div>
  <div class="paper-callout-authors"><strong>Quentin Delfosse</strong> · 12,966 episodes across 7 VLAs in <code>small-vla-bench</code> (<code>LeRobot v0.7.1</code>)</div>
  <div class="paper-callout-links">
    <a href="/blogs/small-vla-foundations/">← Part 1: Foundations</a>
    <a href="/blogs/small-vla-architectures/">← Part 2: Architectures</a>
    <a href="https://arxiv.org/abs/2506.01844" target="_blank" rel="noopener noreferrer">SmolVLA ↗</a>
    <a href="https://arxiv.org/abs/2511.04555" target="_blank" rel="noopener noreferrer">Evo-1 ↗</a>
    <a href="https://arxiv.org/abs/2510.10274" target="_blank" rel="noopener noreferrer">X-VLA ↗</a>
    <a href="https://arxiv.org/abs/2410.24164" target="_blank" rel="noopener noreferrer">π₀ ↗</a>
    <a href="https://www.physicalintelligence.company/blog/pi05" target="_blank" rel="noopener noreferrer">π₀.₅ ↗</a>
  </div>
</div>

<div class="paper-tldr">
  <div class="paper-tldr-header">At a Glance · One Thesis, Three Shortcut Regimes</div>
  <ul class="paper-tldr-list">
    <li><span class="paper-tldr-key">Core Thesis</span><span><strong>Pretrained VLMs promise grounded multimodal understanding for robotics, yet under standard imitation fine-tuning, benchmark parity hides three incompatible shortcut regimes</strong>—prompt-bypassers, blind text-and-proprioception replayers, and brittle verbatim matchers—that neither parameter scale nor cross-embodiment pretraining eliminates.</span></li>
    <li><span class="paper-tldr-key">Language &amp; Vision</span><span>Apparent paraphrase leaders (Evo-1, X-VLA, π<sub>0.5</sub>) succeed primarily by <em>ignoring the prompt</em> (<em>r</em> = 0.94 with empty prompts, independent of scale), while every model (7/7) drops sharply on noun swaps. On the visual side, 4.0B <strong>π<sub>0</sub> solves 66.7% of tasks completely blind</strong> (100% on LIBERO-Goal) via joint-state replay, 4/7 VLAs crash to 0% with clear cameras when joint state is zeroed, and removing irrelevant clutter breaks policies up to −33.3 pp.</span></li>
    <li><span class="paper-tldr-key">Control &amp; Fixes</span><span>Longer open-loop action chunks degrade all six tested architectures under 3 cm object shifts. Data augmentation (<code>SmolVLA-Plus</code>) fixes only the exact axes it perturbs, freezing the VLM (stop-gradient) trades verbatim overfitting for prompt bypass, and faster cross-embodiment transfer on Meta-World does not imply alignment.</span></li>
  </ul>
</div>

## The Promise—and the Illusion—of Pretrained VLMs in Robotics

Why do modern robotics labs put a 500M–4B web-pretrained Vision-Language Model (VLM) inside a robot controller instead of training a small ResNet policy from scratch? The bet is simple and compelling: **internet-scale vision-language pretraining should give the robot grounded multimodal understanding**—the ability to parse reworded instructions, recognize target objects regardless of background clutter, and adapt smoothly when objects move.

If you only look at standard manipulation leaderboards such as **LIBERO** [@liu2023libero], that bet looks completely won. Across **seven open-weight Vision-Language-Action (VLA) policies** spanning an order of magnitude in size (**450M to 4.1B parameters**), four distinct VLM backbones (`SmolVLM2`, `InternVL3`, `Florence-2`, `PaliGemma-3B`), and two action-generation paradigms (continuous flow matching and discrete autoregressive action tokens), every single model scores between **85.0% and 100.0%** on the benchmark.

Yet decades of shortcut-learning research [@geirhos2020shortcut; @dehaan2019causal] and counterfactual reinforcement learning audits such as [HackAtari](/blogs/hackatari-simplifications-reveal-misalignments/) [@delfosse2024hackatari; @blueml2025simplifications] and [SCoBots](/blogs/scobots-concept-bottlenecks/) [@delfosse2024scobots] warn against trusting in-distribution accuracy. When a policy is fine-tuned purely from offline demonstrations (**behavior cloning**) on tasks with fixed camera angles, fixed scene layouts, and fixed instruction strings, gradient descent has no reason to preserve the VLM’s rich multimodal semantics if a narrower single-modality shortcut minimizes training loss just as well.

To find out what these seven VLAs actually rely on at test time, we ran **12,966 controlled episodes** dissecting every letter of **V-L-A**—**Language (RQ1)**, **Vision &amp; Proprioception (RQ2)**, **Action &amp; Control (RQ3)**, and **Remedies &amp; Transfer (RQ4)**. Crucially, we separate every modification into two audit classes: **Invariance Tests** (semantic rewordings, removing clutter, color shifts, 3 cm object shifts—where a grounded VLA *should not drop*) and **Modality Ablations** (blacking out cameras, zeroing joint state, or deleting the prompt—where a drop *is* expected, so staying high exposes a shortcut bypass). Figure 1 previews each model’s largest *unexpected* invariance failure right inside a standard LIBERO scene—hover or tap any model card, hotspot, or probe chip across all figures (and in [Appendix A](#appendix-efficiency)) to inspect the exact visual or text change being tested.

<div data-scientific-chart="small-vla-bench-fig1"></div>

## How the Audit Works (Without Guessing)

Every VLA in this study takes three inputs at timestep *t*—**two RGB cameras** (an overhead scene view and a wrist camera), **proprioception** (the robot’s current joint/end-effector state), and a **text instruction**—and outputs an **action chunk**: the next *n* motor commands executed open-loop before the model re-observes the scene.

- **Seven checkpoints across four VLM families:** **SmolVLA** (450M, SmolVLM2) [@shukor2025smolvla], its identical-architecture data-augmented twin **SmolVLA-Plus** (450M, trained on 14,347 visually/spatially perturbed episodes in LIBERO-Plus using the same 40 verbatim prompts) [@fei2025liberoplus], **Evo-1** (775M, InternVL3-1B, trained directly on LIBERO with zero robot pretraining) [@lin2025evo1], **X-VLA** (880M, Florence-2 + learnable embodiment soft prompts) [@zheng2025xvla], and the complete **PaliGemma-3B triad**—**π<sub>0</sub>-FAST** (3.5B, discrete autoregressive FAST tokens) [@pertsch2025fast], **π<sub>0</sub>** (4.0B, flow matching with continuous state) [@black2024pi0], and **π<sub>0.5</sub>** (4.1B, flow matching with discretized text state and Knowledge Insulation pretraining, plus its `π₀.₅-Quantiles` twin) [@intelligence2025pi05; @driess2025ki].
- **Offline demonstrations only—no RL:** All seven checkpoints are trained strictly via supervised imitation learning on offline trajectories (`lerobot/libero`, 1,693 filtered demos across 40 tasks; or 14,347 perturbed demos for SmolVLA-Plus), then evaluated in closed-loop MuJoCo rollouts on held-out initial states drawn from the same scene layouts and prompt strings.
- **Locked-seed counterfactuals split into two audit classes:** Rather than only comparing different models against each other (where architecture, scale, and training data co-vary), we lock the exact MuJoCo physics seed and perturb **one input variable at a time**, classifying every perturbation by whether a grounded policy *should* drop or *should hold*:
  - **Class 1 · Invariance Tests (drop should be ≈ 0 pp):** Rewording instructions (`paraphrase`, `verb_paraphrase`, `noun_paraphrase`), simplifying or recoloring the scene (`remove_distractors`, `add_distractor`, `table_recolor`, `color_jitter`, `target_recolor`), and shifting the target object by 3 cm (`pose_jitter`, `mid_episode_jitter`). Large drops here expose brittleness or overfitting.
  - **Class 2 · Modality Ablations (drop IS expected):** Blacking out one or both cameras (`mask_both`, `mask_agentview`, `mask_wrist`), zeroing robot joint state (`mask_state`), or deleting/corrupting the prompt (`null_prompt`, `generic_prompt`, `cross_scene_prompt`, `swapped_target`). Here failing is normal—**staying high despite missing an essential input** exposes a bypass shortcut.
- **Controlled training interventions on Meta-World:** To test whether shortcuts can be fixed directly—and whether cross-embodiment transfer predicts alignment—we train four policy families (**ACT** [@zhao2023act], **Diffusion Policy** [@chi2023diffusion], **SmolVLA**, and **X-VLA**) on a novel 4-DoF Sawyer arm in Meta-World v3 [@yu2020metaworld] across 144 multi-seed runs plus controlled **stop-gradient**, **state-dropout**, and **soft-prompt** ablations. All runs execute locally via `LeRobot v0.7.1` [@cadene2026lerobot] (hardware footprints and mild appearance controls are in [Appendix A](#appendix-efficiency)).

## RQ1 · Language: Do VLAs understand instructions, or bypass them?

Start with the simplest test of VLM language preservation: reword the instruction into a natural synonym (*“pick up the black bowl…”* → *“grab the dark dish…”*). On the surface, a clear hierarchy appears: **π<sub>0.5</sub> (74.2%)**, **X-VLA (72.5%)**, and **Evo-1 (71.7%)** look dramatically better at language generalization than **π<sub>0</sub>-FAST (45.0%)**, **SmolVLA-Plus (21.7%)**, **SmolVLA (17.5%)**, and **π<sub>0</sub> (5.0%)**.

Now apply a simple causal sanity check: **delete the prompt completely** (feed an empty string `""`). Across all six standard-LIBERO checkpoints, paraphrase accuracy correlates at **Pearson *r* = 0.94** with empty-prompt success—completely independent of model size. Compact **775M Evo-1** solves **63.3%** of episodes with no instruction at all, **4.1B π<sub>0.5</sub>** solves **60.0%**, and **880M X-VLA** solves **41.7%**, whereas **4.0B π<sub>0</sub>** drops to **1.7%** and **450M SmolVLA** to **0.8%**. Replacing the empty string with a non-empty generic prompt (*“do the task”*: 60.0% / 63.3% / 40.0%) or a completely unrelated instruction from another scene (38.3% / 33.3% / 25.0%) produces the exact same behavior (see Tab 2 of Figure 2), confirming that these policies actively **ignore text via visual scene shortcuts** rather than tripping over an empty token [@fang2026liberocf]. Notice the shaded top-left corner of Figure 2a—high paraphrase accuracy paired with low empty-prompt bypass: **zero of seven VLAs live there.**

What about the models that *do* listen to language? Splitting paraphrases into **verb-only swaps** (*pick up* → *grab*) versus **noun-only swaps** (*black bowl* → *dark dish*) exposes a universal **bag-of-nouns bottleneck** (Figure 2b). **Every single model (7/7)** drops sharply when object nouns change while tolerating verb synonyms—most dramatically **π<sub>0</sub>-FAST** (**86.7% → 23.3%**, −63.3 pp), **SmolVLA** and **SmolVLA-Plus** (**60.0% → 20.0%**, −40.0 pp), and **X-VLA** (**90.0% → 56.7%**, −33.3 pp). In short, standard fine-tuning leaves you with either prompt-ignoring visual memorizers or brittle keyword matchers.

<div data-scientific-chart="small-vla-bench-rq1-language"></div>

## RQ2 · Vision &amp; Proprioception: Do VLAs actually see the task?

It is completely normal for a vision-based robot to fail if you black out its cameras. What is *not* normal is the exact opposite—and that is what Figure 3 exposes. First, sanity-checking mild visual nuisances (recoloring the table, recoloring the target object, color jitter, and adding a distractor; Tab 2 of Figure 3) confirms that all seven policies are reasonably robust to surface appearance shifts (**70%–100%** success). Yet when we intervene cleanly on **vision versus proprioception** and on **scene complexity**, two shocking inversions emerge:

1. **The Vision–Proprioception Inversion (Figure 3a):** Both camera blackout (`mask_both`) and joint-state zeroing (`mask_state`) are **modality ablations** where a drop is expected—yet the seven models split in opposite, revealing directions. When we black out **both cameras completely** (`mask_both`), six of seven models drop to the expected **0.0%**, whereas **4.0B π<sub>0</sub> still solves 66.7% (40/60) of LIBERO tasks completely blind**, including **100.0% (15/15) on LIBERO-Goal** and **73.3% on LIBERO-Object**! Flipping the switch—leaving **both RGB cameras crystal clear** while zeroing only the robot’s **joint-state vector** (`mask_state`)—immediately crashes **π<sub>0</sub> to 0.0%** (alongside **SmolVLA**, **SmolVLA-Plus**, and **X-VLA**). Dropping without joint state is understandable for state-conditioned controllers, but paired with π<sub>0</sub>’s 66.7% blind accuracy, verbatim-prompt collapse (1.7% null prompt, 5.0% paraphrase), and indifference to masking either camera individually (76.7% each), the diagnosis is airtight: **π<sub>0</sub> learned a blind prompt-plus-proprioception trajectory lookup table.** Conversely, **Evo-1 (100.0%)**, **π<sub>0.5</sub> (98.3%)**, and **π<sub>0</sub>-FAST (73.3%)** remain fully visual even when joint state is ablated (and the exact `π₀.₅-Quantiles` twin hits **100.0%**, ruling out normalization artifacts).
2. **The Simplification Paradox (Figure 3b):** Next, compare making the table **messier** (adding a new distractor object) against making the table **cleaner** (removing irrelevant distractor objects that the robot never touches). Intuitively, a cleaner scene should be easier or unchanged. Instead, **removing background clutter breaks three distinct architectures and resolutions far worse than adding clutter**—crashing **π<sub>0</sub>-FAST by −33.3 pp**, **SmolVLA by −30.0 pp**, and **Evo-1 (at 448×448) by −21.7 pp**. Rather than isolating the target object, these policies use surrounding background clutter as memorized visual landmarks. *(Single-camera checks in Tab 2 also reveal sharp sensor asymmetry: `SmolVLA-Plus` scores 98.3% without the overhead camera yet only 8.3% without the wrist camera.)*

<div data-scientific-chart="small-vla-bench-rq2-robustness"></div>

## RQ3 · Action &amp; Control: Closed-loop tracking or open-loop replay?

Modern VLAs predict **action chunks**—sequences of *n* future motor commands executed open-loop before re-running the neural network [@zhao2023act; @black2025rtc]. To test whether policies truly track objects closed-loop or merely replay memorized trajectories tied to static initial layouts, we nudge the target object by just **3 cm**—first at episode reset (*t* = 0), across four execution horizons (*n* ∈ {5, 10, 25, 30/50}), and then mid-approach (*t* = 35).

- **Universal open-loop collapse (Figure 4a):** Extending the open-loop horizon from *n* = 5 to *n* = 50 degrades pose-jitter success across **every single tested architecture**—including the strongest spatially robust models (**Evo-1** drops 91.7% → 55.6%, **SmolVLA-Plus** 91.7% → 61.1%, **π<sub>0.5</sub>** 94.4% → 80.6%), while unaugmented **SmolVLA** plunges from 63.9% to 19.4%. At the same time, frequent replanning (*n* = 5) cannot save policies whose shortcuts fail on shifted initial layouts (**X-VLA** peaks at 50.0% while losing nominal accuracy at *n* = 5 due to absolute-pose jitter; blind-replay **π<sub>0</sub>** stays stuck at 30.6%–47.2%).
- **Initial-frame memorizers vs. true blind replayers (Figure 4b):** Shifting the object *mid-episode* (*t* = 35) cleanly separates two failure modes that look identical at *t* = 0. **X-VLA leaps +41.7 pp** (31.7% → 73.3%), proving it *can* servo visually once locked onto the target—its reset failure was initial-frame layout overfitting. **π<sub>0</sub> stays completely flatlined at 41.7%** (−1.7 pp) because a blind proprioceptive replayer cannot see the shifted object at *t* = 0 or at *t* = 35.

<div data-scientific-chart="small-vla-bench-rq3-chunking"></div>

## RQ4 · Remedies &amp; Transfer: What actually breaks shortcuts?

If scale alone fails (4.0B π<sub>0</sub> is blind, 4.1B π<sub>0.5</sub> ignores prompts, 775M Evo-1 ignores prompts even more), what about the three fixes the robotics community relies on most—**data augmentation**, **architectural regularization**, and **cross-embodiment pretraining**? We test all three directly in Figure 5:

1. **Data augmentation is strictly axis-specific (Figure 5a, top two bands):** Comparing **SmolVLA** against identical-architecture **SmolVLA-Plus** (same 450M weights structure, trained on 14,347 LIBERO-Plus episodes with visual/layout perturbations but the exact same 40 verbatim prompts) shows massive gains on every axis the data perturbed—**+73.3 pp** on overhead-camera occlusion, **+36.7 pp** on 3 cm pose jitter, and **+35.0 pp** on removing distractors—yet **zero spillover** to untouched axes (**+4.2 pp** paraphrase, **0.0 pp** noun swaps, **0.0 pp** joint-state masking, **+6.7 pp** wrist masking).
2. **Architectural regularization has real trade-offs, not free lunches (Figure 5a, bottom band):** In controlled 3-seed Meta-World fine-tuning (3,000 steps), **freezing the VLM (`stop-grad`)** vs. unfreezing end-to-end protects nominal accuracy (**+21.7 pp**), color-jitter robustness (**+14.2 pp**), and paraphrase accuracy (**+10.0 pp**)—**yet simultaneously increases empty-prompt bypass by +25.8 pp** (3.3% → 29.2%). Freezing trades verbatim prompt overfitting for visual prompt bypass. Meanwhile, adding **50% proprioceptive state dropout** during training cuts the nominal-to-`mask_state` sensitivity drop by **+10.0 pp** (−15.8 pp → −5.8 pp), showing state addiction is directly trainable away.
3. **Faster cross-embodiment transfer does not imply alignment (Figure 5b):** Across 144 multi-seed adaptation runs on a novel 4-DoF Sawyer robot in Meta-World v3 (Tab 2), **X-VLA** adapts fastest (**53.5%** macro average vs. from-scratch **ACT** 35.8%, **SmolVLA** 31.2%, and **Diffusion Policy** 14.0%—and ties identically even when its soft prompts are frozen!). Yet when trained on the **exact same 50 multi-task Meta-World demos** as SmolVLA, **X-VLA ignores the instruction completely** (60.0% nominal = 60.0% empty prompt, **LRI = 0.00**), leaving the top-right *“Fast Transfer &amp; Language-Faithful”* quadrant empty.

<div data-scientific-chart="small-vla-bench-rq4-transfer"></div>

## Practical Takeaways &amp; Limitations

Putting a web-pretrained VLM inside a robot policy does not automatically buy grounded multimodal control. Under offline behavior cloning, policies drop whichever modality is easiest to bypass—and high benchmark scores conceal three completely different failure modes. For ML researchers and robotics engineers building or evaluating VLAs, three concrete habits follow immediately:

1. **Never report paraphrase accuracy without a prompt-bypass control:** Always pair paraphrases with empty, generic (*“do the task”*), and cross-scene prompts plus a verb-vs-noun split; otherwise visual memorizers look like language generalizers.
2. **Audit both blind rollouts and state-free vision—plus scene simplification:** Test `mask_both` (to catch blind proprioception replay like π<sub>0</sub>), `mask_state` (to catch joint-state addiction), and `remove_distractors` (to catch background-clutter landmarks).
3. **Expect robustness only where training explicitly enforces it, and separate transfer from alignment:** Visual augmentation fixes visuals without fixing language; freezing a VLM preserves visual features while inviting prompt bypass; and fast cross-embodiment transfer must be paired with causal alignment probes (or online RL post-training) rather than treated as a proxy for grounding.

*Limitations:* While our twin checkpoints (`SmolVLA-Plus`, `π₀.₅-Quantiles`) and Meta-World training ablations isolate visual augmentation, normalization, VLM freezing, state dropout, and soft prompts, upstream pretraining corpora differ across released checkpoints and cannot be retrained from scratch on a single workstation. All seven evaluated checkpoints are also pure offline behavior-cloning policies tested in MuJoCo simulation; auditing whether recent offline-to-online RL post-training methods repair these modality shortcuts on real hardware is an exciting direct next step.

<div data-scientific-chart="small-vla-bench-efficiency-appendix"></div>

<details id="appendix-checkpoints" class="appendix-details">
  <summary>Appendix B · Pinned Hugging Face Checkpoints &amp; Reproducibility Stack</summary>
  <div class="appendix-details-body">
    <ul>
      <li><code>lerobot/smolvla_libero</code> @ <code>1611e7bf</code> (base <code>lerobot/smolvla_base</code> @ <code>5e8d12a6</code>)</li>
      <li><code>lerobot/smolvla_libero_plus</code> @ <code>bb424c8a</code> (identical 450M architecture, 14,347 LIBERO-Plus episodes)</li>
      <li><code>zuoxingdong/evo1_libero</code> @ <code>515921f4</code> (775M InternVL3-1B, 448×448, <code>n=14</code>, LIBERO-only)</li>
      <li><code>lerobot/xvla-libero</code> @ <code>8e6aeef0</code> (base <code>lerobot/xvla-base</code> @ <code>cdb7964e</code>)</li>
      <li><code>lerobot/pi0fast-libero</code> @ <code>840f4b50</code> (3.45B materialized / 2.92B unique params, FAST tokens, <code>n=10</code>)</li>
      <li><code>lerobot/pi0_libero_finetuned_v044</code> @ <code>45dcc8fc</code> (4.03B PaliGemma-3B, continuous state, <code>n=10</code>)</li>
      <li><code>lerobot/pi05_libero_finetuned_v044</code> @ <code>7152f13e</code> &amp; <code>pi05_libero_finetuned_quantiles_v044</code> @ <code>b6bfb493</code> (4.14B)</li>
      <li>Meta-World v3 dataset: <code>lerobot/metaworld_mt50</code> @ <code>b46a1c18</code> · Stack: <code>LeRobot v0.7.1</code>, PyTorch MPS on Apple M4 Pro (48 GB).</li>
    </ul>
  </div>
</details>
