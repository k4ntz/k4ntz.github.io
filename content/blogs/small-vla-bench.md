---
title: "Auditing small VLAs for shortcuts and hidden brittleness"
date: "12/27/2026"
category: "Paper Summaries"
tags: ["Paper Summaries", "Robotics", "VLAs", "Agent Alignment", "Benchmarks"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/small-vla-bench.jpg"
description: "Part 3 of 3 in the Small-VLA series: a 7,800-episode counterfactual audit and five causal de-confounding controls reveal how nominal parity (84.6%–97.8%) masks divergent shortcuts, which failures data and regularization fix, and why cross-embodiment transfer dissociates from robustness."
# citePaper: "TODO(Quentin): add BibTeX key once arXiv preprint is posted"
---

<div class="paper-callout">
  <div class="paper-callout-label">Series · Part 3 of 3 · Small-VLA Causal Audit</div>
  <div class="paper-callout-title">Auditing Small VLAs for Shortcuts: Counterfactual Probes and Causal De-Confounding</div>
  <div class="paper-callout-authors"><strong>Quentin Delfosse</strong> · Counterfactual audit &amp; causal controls in <code>small-vla-bench</code> (<code>LeRobot v0.7.1</code> on Apple M4 Pro MPS)</div>
  <div class="paper-callout-links">
    <a href="/blogs/small-vla-foundations/">← Part 1: Foundations</a>
    <a href="/blogs/small-vla-architectures/">← Part 2: Architectures</a>
    <!-- TODO(Quentin): uncomment once public
    <a href="https://arxiv.org/abs/XXXX.XXXXX" target="_blank" rel="noopener noreferrer">Full Paper (arXiv) ↗</a>
    <a href="https://github.com/k4ntz/small-vla-bench" target="_blank" rel="noopener noreferrer">GitHub Code ↗</a>
    -->
    <a href="https://arxiv.org/abs/2506.01844" target="_blank" rel="noopener noreferrer">SmolVLA ↗</a>
    <a href="https://arxiv.org/abs/2510.10274" target="_blank" rel="noopener noreferrer">X-VLA ↗</a>
    <a href="https://www.physicalintelligence.company/blog/pi05" target="_blank" rel="noopener noreferrer">π₀.₅ ↗</a>
    <a href="https://github.com/huggingface/lerobot" target="_blank" rel="noopener noreferrer">LeRobot ↗</a>
  </div>
</div>

<div class="paper-tldr">
  <div class="paper-tldr-header">At a Glance · Key Takeaways</div>
  <ul class="paper-tldr-list">
    <li><span class="paper-tldr-key">Beyond Scoreboards</span><span>Across 7,800 LIBERO rollouts, nominal parity (84.6%–97.8%) masks divergent alignment failures: non-empty <code>generic</code> (40%/63%) and unrelated <code>cross_scene</code> shortcuts (25%/33%) in X-VLA/π<sub>0.5</sub>, a universal 16.7–40.0 pp bag-of-nouns gap, a 0.0% vs. 98.3% proprioception divide (<code>mask_state</code>), and reset vs. mid-approach spatial brittleness in X-VLA (31.7% vs. 73.3%).</span></li>
    <li><span class="paper-tldr-key">Causal De-Confounding</span><span>Five targeted controls split failures cleanly into <em>training-fixable shortcuts</em>—<code>SmolVLA-Plus</code> (identical 450M/64-token SmolVLA fine-tuned on LIBERO-Plus) cures the Simplification Paradox (61.7%→96.7%), <code>pose_jitter</code> (58.3%→95.0%), and <code>mask_agentview</code> (25.0%→98.3%)—versus <em>uncovered axes</em>: visual scaling leaves <code>noun_paraphrase</code> frozen at 20.0% and <code>mask_state</code> at 0.0%, <code>π<sub>0.5</sub>-Quantiles</code> (100.0%) rules out normalization clipping, and freezing SmolVLM2 lets scene shortcuts grow while unfreezing suppresses <code>null_prompt</code> 9×.</span></li>
    <li><span class="paper-tldr-key">Transfer vs. Robustness</span><span>Across 144 multi-seed Meta-World runs, X-VLA leads novel-embodiment transfer (53.5% vs. ACT 35.8%, SmolVLA 31.2%, Diffusion 14.0%) despite ranking worst on LIBERO jitter and occlusion—and freezing its soft prompts yields an exact tie (86.7% / 45.0%), isolating the gain to pretrained representations and its 310M policy transformer rather than few-shot soft-prompt tuning.</span></li>
  </ul>
</div>

## Motivation &amp; Problem

Compact Vision-Language-Action (VLA) policies are rapidly closing the nominal performance gap with multi-billion-parameter baselines, reaching **84.6%–97.8%** across 40 canonical LIBERO manipulation tasks (see [Appendix A](#appendix-efficiency)). Yet as alignment audits in reinforcement learning and imitation learning have long warned—through [HackAtari](/blogs/hackatari-simplifications-reveal-misalignments/) [@delfosse2024hackatari; @blueml2025simplifications], [SCoBots](/blogs/scobots-concept-bottlenecks/) [@delfosse2024scobots], shortcut learning [@geirhos2020shortcut], and causal confusion [@dehaan2019causal]—high singleton accuracy cannot separate grounded multimodal control from memorized scene layouts or proprioceptive habits. Concurrent VLA robustness suites such as **LIBERO-Plus** [@fei2025liberoplus] and **LIBERO-CF** [@fang2026liberocf] demonstrate severe language ignorance and visual overrides across released checkpoints, yet comparing heterogeneous checkpoints alone confounds architecture, scale, normalization, and training data. Following our [foundations primer (Part 1)](/blogs/small-vla-foundations/) and [architecture guide (Part 2)](/blogs/small-vla-architectures/), this study pairs **18 fine-grained MuJoCo counterfactuals** with **five explicit causal de-confounding controls** running natively on modern consumer laptop hardware (unified-memory integrated GPUs, instantiated on an Apple M4 Pro via PyTorch MPS).

To read the figures below without guessing what differs across checkpoints, here are the **four official LIBERO VLAs** audited throughout RQ1–RQ3:

| Model (Checkpoint) | Size | Key Architectural &amp; Action Traits | Fine-Tuning Data &amp; Role in Audit |
| :--- | :---: | :--- | :--- |
| **SmolVLA** (`smolvla_libero`) [@shukor2025smolvla] | **450M** | SmolVLM2 · **64 visual tokens/cam** · continuous `state_proj` · relative ΔEEF | Standard LIBERO (~1.7k eps, 40 prompts, `empty_cameras=0`); primary compact baseline |
| **SmolVLA-Plus** (`smolvla_libero_plus`) | **450M** | **100% identical architecture** to SmolVLA (same base &amp; 64 tokens) | **LIBERO-Plus** (14.3k visual/layout-randomized eps, `empty_cameras=2`, **same 40 verbatim prompts**, no state dropout); isolates what data fixes |
| **X-VLA** (`xvla-libero`) [@zheng2025xvla] | **880M** | Florence-2 + **32 soft prompts** · **wrist skips text enc.** · **absolute EE6D** | Standard LIBERO (from ~290k multi-robot pretraining); cross-embodiment compact VLA |
| **π<sub>0.5</sub>** (`pi05_libero_ft_v044`) [@intelligence2025pi05; @driess2025ki] | **4.1B** | PaliGemma-3B + Gemma-300M · **text-discretized state** · relative ΔEEF | Standard LIBERO (web + robot co-training); 4B scaling reference *(paired with `π₀.₅-Quantiles` norm twin in RQ2)* |

In RQ4 (cross-embodiment transfer to Meta-World), we additionally train two non-VLA visuomotor baselines from scratch—**ACT** (51.6M) [@zhao2023act] and **Diffusion Policy** (262.8M) [@chi2023diffusion]—against the base versions of SmolVLA and X-VLA. Figure 1 previews the central finding across the four LIBERO checkpoints above: nominal accuracy masks sharply different failure profiles, while identical-architecture `SmolVLA-Plus` shows immediately which shortcuts visual/layout data cures and which axes remain untouched.

<div data-scientific-chart="small-vla-bench-fig1"></div>

## Common Experimental Setup

All four research questions share a single `LeRobot v0.7.1` [@cadene2026lerobot] evaluation and training harness, explicitly separating **(A) within-checkpoint and single-factor causal claims** from **(B) cross-checkpoint empirical signatures** where architecture, scale, and training recipes co-vary:

- **Downloaded vs. In-House Checkpoints:** All **LIBERO** evaluations (**RQ1–RQ3** and [Appendix A](#appendix-efficiency)) audit the **four downloaded Hugging Face Hub checkpoints** in the table above—plus the exact quantile-normalized twin **π<sub>0.5</sub>-Quantiles** (`pi05_libero_finetuned_quantiles_v044`, differing from π<sub>0.5</sub> only in `QUANTILES [-1, 1]` state/action normalization)—with zero local LIBERO retraining (commit SHAs pinned in Appendix B). All **Meta-World** runs (**RQ4** transfer + three controlled causal ablations) are **trained in-house locally** on the M4 Pro, adapting downloaded general bases (`smolvla_base`, `xvla-base`) against from-scratch **ACT** and **Diffusion Policy**.
- **End-Effector Action &amp; Observation Spaces:** Every policy commands **Cartesian end-effector control** (never raw joint torques):
  - *LIBERO (RQ1–RQ3, Appendix A · Franka Panda, 20 Hz) [@liu2023libero]:* **7-DoF end-effector actions**—3D translation `(x, y, z)`, 3D axis-angle rotation `(rx, ry, rz)`, and 1D `gripper` open/close—using **relative deltas** (`ΔEEF`) for SmolVLA/π<sub>0.5</sub> and **absolute EEF poses** (internally 6D-rotation EE6D) for X-VLA, from dual `256×256` RGB views (`agentview` + eye-in-hand `wrist`) and **8-D proprioception** (`eef pos` 3D, `axis-angle` 3D, left/right `gripper qpos` 2D).
  - *Meta-World v3 (RQ4 &amp; causal ablations · Sawyer, 80 Hz) [@yu2020metaworld]:* **4-DoF end-effector deltas** (`Δx, Δy, Δz`, 1D `gripper`; fixed wrist orientation), from a single `480×480` 3rd-person RGB view (`corner2`, no wrist camera) and **4-D proprioception** (`eef x, y, z`, gripper opening), explicitly dropping Meta-World’s 39-D oracle `environment_state`.
- **Scale, Hardware &amp; Statistical Hygiene:** Across **7,800 LIBERO episodes** (2,400 nominal + 4,536 paired counterfactual/twin probes on a stratified 12-task multi-object subset + 864 horizon-sweep episodes), **144 Meta-World transfer runs**, and **3 controlled 3-seed causal training ablations**, every run executes locally on one **Apple M4 Pro** (20-core integrated GPU, 48 GB unified memory, PyTorch 2.15.0 MPS) gated on verified MPS-vs-CPU parity (`step-0 max Δ ≤ 3.51×10⁻³`). All plots report **95% Wilson CIs**, **95% paired bootstrap CIs** for matched `ΔSR` and `LRI = 1 − SR_null / SR_nom`, and **3-seed `mean ± SD`**.

Figure 2 summarizes the four audit stages, the five causal de-confounding controls, and the full Architecture × Training-Recipe Confounder Taxonomy across all audited checkpoints.

<div data-scientific-chart="small-vla-bench-protocol"></div>

## Experimental Evaluation

### RQ1: Do released VLAs genuinely follow language, and how do data diversity and VLM freezing govern shortcuts?

On the 12-task LIBERO subset (downloaded checkpoints, including `SmolVLA-Plus`), we go beyond empty strings (`null_prompt`) with non-empty **`generic_prompt`** (`"do the task"`) and fluent unrelated **`cross_scene_prompt`** edits to rule out tokenizer artifacts, split paraphrases into **`verb_paraphrase`** vs. **`noun_paraphrase`** on Object + Goal tasks (`n = 30`), and verify **`swapped_target`** compliance via exact MuJoCo BDDL goals. To causally de-confound VLM freezing, we pair these probes with a controlled 3-seed Meta-World **stop-gradient trajectory** (`1,000 → 3,000` steps) comparing `frozen_vlm` against `unfrozen_vlm` SmolVLA on identical demonstrations.

<div data-scientific-chart="small-vla-bench-rq1-language"></div>

### RQ2: Which sensory and visual failures stem from architecture versus fixable training-recipe omissions?

Across the same 12 LIBERO tasks (`n = 60`/condition, matched seed-for-seed to nominal resets), we apply nine sensory, proprioceptive, and visual edits—adding **`mask_both`** (ruling out blind state+text memorization), **`mask_state`** (zeroing the 8-D proprioceptive vector), and **`table_recolor`** (isolating object-constellation dependence from tabletop texture in `remove_distractors`). To separate architectural limits from training recipes, we evaluate three direct causal controls: identical-architecture **`SmolVLA-Plus`** (`empty_cameras = 2` + layout augmentation), the exact normalization twin **`π₀.₅-Quantiles`** (`QUANTILES [-1, 1]` vs. `MEAN_STD`), and a 3-seed Meta-World **proprioceptive state-dropout ablation** (`p = 0.0` vs. `0.5`).

<div data-scientific-chart="small-vla-bench-rq2-robustness"></div>

### RQ3: How do execution horizon, perturbation timing, and layout augmentation shape spatial reactivity?

Each flow-matching VLA predicts a full trajectory chunk (`H = 50` for SmolVLA/π<sub>0.5</sub>, `H = 30` for X-VLA) and executes the first *H*<sub>exec</sub> ∈ {5, 10, 25, 30/50} steps open-loop before replanning (`n = 36`/cell, 864 balanced rollouts) [@black2025rtc]. To pinpoint *where* X-VLA’s spatial collapse originates—and test whether compact models suffer from capacity or layout coverage—we pair that horizon sweep with a **`mid_episode_jitter`** timing control (nudging the target ±3–4 cm at step `t = 35` mid-approach vs. `t = 0` at reset) and compare against layout-augmented **`SmolVLA-Plus`**.

<div data-scientific-chart="small-vla-bench-rq3-chunking"></div>

### RQ4: Does superior cross-embodiment transfer predict stronger alignment, and do soft prompts drive the gain?

Adapting downloaded general bases (`smolvla_base`, `xvla-base`, frozen VLMs) from 7-DoF dual-camera Franka to 4-DoF single-camera Sawyer on four Meta-World v3 tasks (`N ∈ {10, 25, 50}`, 3 seeds, 1,000 steps trained locally) tests whether pretrained VLM backbones beat from-scratch **ACT** (51.6M) and **Diffusion Policy** (262.8M) controls (while 4.1B **π<sub>0.5</sub>** stays eval-only on LIBERO due to local laptop training cost, and zero-shot step-0 Sawyer rollouts are incompatible prior to re-fitting the 4-D state/action heads). Crucially, we add two single-factor controls: freezing X-VLA’s 0.98M soft prompts (`train_soft_prompts = False`) and evaluating multi-task **X-VLA vs. SmolVLA on the exact same 50 demonstrations** across six alignment probes.

<div data-scientific-chart="small-vla-bench-rq4-transfer"></div>

## Limitations

- **Irreducible Pretraining &amp; Re-Architecting Confounders:** While our five controls isolate LIBERO training data (`SmolVLA-Plus`), state normalization (`π₀.₅-Quantiles`), VLM freezing, state dropout, and soft prompts, four upstream factors require multi-node retraining from scratch to isolate: pretraining corpus scale (~22.9k vs. ~290k vs. proprietary web+robot co-training), symmetric wrist-to-BART routing in X-VLA, identical LIBERO backbones trained with relative ΔEEF vs. absolute EE6D heads, and SmolVLA without 64-token PixelShuffle. Cross-checkpoint gaps are therefore framed as empirical signatures of released systems rather than isolated architectural laws.
- **Simulation-Only Scope:** Running in MuJoCo grants exact locked-seed counterfactual pairs and ground-truth BDDL compliance checks unattainable on physical hardware, yet omits real-camera optical noise, unmodeled contact friction, and asynchronous real-robot control lag.
- **Few-Shot Training Asymmetries:** On Meta-World, all four policies share a uniform constant `lr = 1e-4` AdamW loop with no EMA (explaining Diffusion Policy’s late-step oscillation relative to its 22.1% best-checkpoint peak), and scratch controls use `batch_size = 16` vs. `8` for VLAs within unified MPS memory (normalized by pure GPU minutes in Figure 6).

## Conclusion &amp; Design Guidelines

Nominal leaderboard parity hides sharply different shortcut regimes—and our causal controls prove that **training recipes matter as much as architecture**. Synthesizing all 7,800 LIBERO episodes, 144 Meta-World transfer runs, and five de-confounding controls yields four actionable guidelines for building and auditing aligned generalist VLAs:

1. **Audit language on high-entropy scenes and noun substitutions—and do not assume VLM freezing preserves alignment:** Report `LIBERO-Goal` disambiguation, `cross_scene_prompt`, `noun_paraphrase`, and `swapped_target` compliance; expand lexical noun diversity directly during fine-tuning rather than relying on visual scaling (`SmolVLA-Plus` stays flat at 20.0%) or stop-gradient VLM freezing (which lets vision-only shortcuts grow to 29.2%–40.8%).
2. **Pair symmetric multi-view fusion with explicit sensor-dropout regularization:** Unregularized proprioception (`mask_state` 0.0%) and asymmetric camera routing (`mask_agentview` −91.7 pp in X-VLA) create single-sensor points of failure; data augmentation (`SmolVLA-Plus` 98.3%) and state dropout (`p = 0.5`, raising retention 60.4% → 82.9%) provide direct levers to test what is training-fixable.
3. **Separate initial-frame from mid-episode spatial audits when calibrating chunk horizons:** Reset `pose_jitter` and `mid_episode_jitter` measure distinct failure modes—exposing initial-layout overfitting in X-VLA (`31.7%` vs. `73.3%`) and opposite horizon–jerk trade-offs across action coordinate frames.
4. **Benchmark cross-embodiment transferability and counterfactual alignment independently:** Fast adaptation to a novel embodiment (X-VLA #1 on Meta-World at `53.5%`, driven by pretrained representations and its 310M policy transformer rather than soft prompts) does not confer spatial or sensory alignment robustness—future VLAs must be audited and regularized jointly along both axes.

<div data-scientific-chart="small-vla-bench-efficiency-appendix"></div>

<details id="appendix-caveats" class="appendix-details">
  <summary>Appendix B · Pinned Hugging Face Checkpoints, MPS Parity &amp; Methodological Caveats</summary>
  <div class="appendix-details-body">
    <p><strong>Pinned Hugging Face Checkpoints &amp; Software Stack:</strong></p>
    <ul>
      <li><code>lerobot/smolvla_libero</code> @ <code>1611e7bf8e0769ca05e39c7604fdee32a96dd82d</code> (base <code>lerobot/smolvla_base</code> @ <code>5e8d12a6e2975b0e5e5fce7c8caf47c371d257b6</code>)</li>
      <li><code>lerobot/smolvla_libero_plus</code> @ <code>bb424c8a430f483a7e9aafb24a1a47f5c951eae5</code> (same 450.0M/64-token architecture, LIBERO-Plus data control)</li>
      <li><code>lerobot/xvla-libero</code> @ <code>8e6aeef01f634f5d3b5be4340328f19cc2c25a65</code> (base <code>lerobot/xvla-base</code> @ <code>cdb7964e4fe842935d671bfab5a5ebe00a96648c</code>)</li>
      <li><code>lerobot/pi05_libero_finetuned_v044</code> @ <code>7152f13e34c6c115d808aea0e5d08aca74eac14b</code> (<code>MEAN_STD</code> / <code>non_q</code>)</li>
      <li><code>lerobot/pi05_libero_finetuned_quantiles_v044</code> @ <code>b6bfb493bc0f21c4ab24d816409ea3cebf5e43bd</code> (<code>QUANTILES [-1, 1]</code> twin control)</li>
      <li>Meta-World dataset: <code>lerobot/metaworld_mt50</code> @ <code>b46a1c185a2368660650a82ac5a5083a56722f48</code></li>
      <li>Environment: <code>Python 3.12.13</code>, <code>lerobot==0.7.1</code>, <code>torch==2.15.0</code>, <code>transformers==5.22.2</code>, <code>hf-libero==0.1.6</code>, <code>robosuite==1.4.0</code>, <code>metaworld==3.0.0</code>, <code>mujoco==3.3.7</code>.</li>
    </ul>
    <p><strong>Phase 0 MPS-vs-CPU Numerical Parity:</strong> <code>SmolVLA</code> (<code>fp32</code>) step-0 max Δ = <code>0.00351</code> (chunk max <code>0.01126</code>, mean <code>0.00216</code>); <code>X-VLA</code> (<code>fp32</code>) step-0 max Δ = <code>2.38×10⁻⁷</code> (chunk max <code>4.28×10⁻⁷</code>, mean <code>7.85×10⁻⁸</code>); <code>π₀.₅</code> (<code>bf16</code>) step-0 max Δ = <code>0.00066</code> (chunk max <code>0.00324</code>, mean <code>0.00092</code>).</p>
    <p><strong>Measurement Reconciliation &amp; Episode Budgets:</strong></p>
    <ul>
      <li><strong>Measured vs. headline parameter counts:</strong> Inspecting the loaded <code>LeRobot v0.7.1</code> checkpoints yields <code>π₀.₅ = 4,143.4M</code> (4.1B, not ~3.0B), <code>Diffusion Policy = 262.8M</code> (not ~80M), <code>X-VLA = 879.5M</code> (311.0M trainable on Meta-World; 310.0M with soft prompts frozen), <code>SmolVLA = 450.0M</code> (99.9M frozen-VLM / 392.9M unfrozen-VLM trainable), and <code>ACT = 51.6M</code>.</li>
      <li><strong>Episode budgets:</strong> Canonical LIBERO (Appendix A) uses <code>n = 800</code>/model (40 tasks × 20 eps); core language probes use <code>n = 120</code>/cond (primary) &amp; <code>n = 60</code> (<code>SmolVLA-Plus</code>, <code>generic</code>, <code>cross_scene</code>); verb/noun split uses <code>n = 30</code> (6 Object+Goal tasks × 5 eps); visual/sensory/spatial counterfactuals and <code>pi05_quantiles</code> use <code>n = 60</code>/cond (<code>SmolVLA-Plus</code> <code>mask_wrist</code> verified at 0/20); horizon sweeps use <code>n = 36</code>/cell across balanced <code>{5, 10, 25, 30, 50}</code>; Meta-World runs evaluate 3 seeds × 20 held-out eps per checkpoint.</li>
      <li><strong>Static distractor &amp; timing notes:</strong> <code>add_distractor</code> injects a static non-colliding magenta cube via robosuite XML (<code>group="1" contype="0" conaffinity="0"</code>). Five <code>π₀.₅</code> <code>pose_jitter</code> episodes ran during an unrelated system swap spike (inflating chunk latency to 3.6–4.4 s without affecting success; excluded from RQ3 and Appendix A latencies).</li>
    </ul>
  </div>
</details>
