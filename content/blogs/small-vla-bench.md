---
title: "Stress-testing small VLAs: shortcuts, spatial brittleness, and few-shot transfer"
date: "12/25/2026"
category: "Paper Summaries"
tags: ["Paper Summaries", "Robotics", "VLAs", "Agent Alignment", "Benchmarks"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/small-vla-bench.jpg"
description: "Part 3 of 3 in the Small-VLA series: 84.6%–97.8% nominal scores on canonical manipulation tasks mask empty-prompt shortcuts, a HackAtari-style Simplification Paradox, spatial brittleness, and sharp cross-embodiment transfer gaps—all measured locally on an Apple M4 Pro."
# citePaper: "TODO(Quentin): add BibTeX key once arXiv preprint is posted"
---

<div class="paper-callout">
  <div class="paper-callout-label">Series · Part 3 of 3 · Small-VLA Empirical Study</div>
  <div class="paper-callout-title">Stress-Testing Small VLAs: Shortcuts, Spatial Brittleness, and Few-Shot Transfer</div>
  <div class="paper-callout-authors"><strong>Quentin Delfosse</strong> · Empirical benchmark in <code>small-vla-bench</code> (<code>LeRobot v0.7.1</code> on Apple M4 Pro MPS)</div>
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
    <li><span class="paper-tldr-key">Language vs. Shortcuts</span><span>Scale increases empty-prompt visual shortcutting (π<sub>0.5</sub> still scores 60.0% on <code>""</code> and 86.7% on long-horizon scenes; SmolVLA collapses to 0.8%) and habitual execution on swapped targets (63.3% on LIBERO-10 vs. 0.0% for X-VLA), yet SmolVLA shatters on paraphrases (17.5% vs. 72.5% X-VLA and 74.2% π<sub>0.5</sub>).</span></li>
    <li><span class="paper-tldr-key">Counterfactual Brittleness</span><span>Every policy depends heavily on the eye-in-hand wrist view (0.0%–1.7% when masked). Under pose jitter and clutter removal, π<sub>0.5</sub> holds (96.7% / 98.3%), X-VLA drops hardest on ±4 cm shifts (31.7%), and SmolVLA exhibits a HackAtari-style <strong>Simplification Paradox</strong> when distractors vanish (61.7%, −30.0 pp)—while stretching π<sub>0.5</sub>’s horizon to 50 steps (~49 Hz) still dominates both compact VLAs under jitter.</span></li>
    <li><span class="paper-tldr-key">Transfer &amp; Local Speed</span><span>Across all 144/144 three-seed Meta-World transfer runs, X-VLA’s 32 soft prompts lead every demo budget (50.4% → 57.5% macro mean; 96.7% on Drawer Open, 45.0% on Pick &amp; Place), from-scratch ACT is 3.2× faster to train (6.8 vs. 21.9 min) and competitive at <i>N</i> = 50, while SmolVLA and Diffusion stall on contact-rich grasping. Nominally, X-VLA hits 97.8% at 57.3 Hz (3.28 GB) on M4 Pro MPS vs. π<sub>0.5</sub>’s 96.6% at 9.7 Hz (8.73 GB).</span></li>
  </ul>
</div>

## Motivation &amp; Problem

Standard Vision-Language-Action (VLA) leaderboards evaluate policies in a single unmodified regime—where compact and 4B-scale flow-matching VLAs alike already achieve **84.6%–97.8%** across 40 canonical manipulation tasks. As prior alignment audits in reinforcement learning have shown through [HackAtari](/blogs/hackatari-simplifications-reveal-misalignments/) [@delfosse2024hackatari; @blueml2025simplifications], shortcut learning [@geirhos2020shortcut], and [SCoBots](/blogs/scobots-concept-bottlenecks/) [@delfosse2024scobots], high singleton accuracy cannot distinguish grounded, reactive control from memorized visual correlations and habitual trajectories. Following our [foundations primer (Part 1)](/blogs/small-vla-foundations/) and [architecture guide (Part 2)](/blogs/small-vla-architectures/), this study puts compact VLAs through a unified causal stress-test and cross-embodiment few-shot transfer suite running entirely on **modern consumer laptop hardware** (unified-memory integrated GPUs, instantiated on an Apple M4 Pro via PyTorch MPS).

Figure 1 previews the central gap: comparing canonical LIBERO accuracy against five causal interventions alongside synchronized dual-camera rollouts (`ep0`, where every model succeeds nominally) shows how each architecture breaks in a distinct way once the scene or instruction shifts.

<div data-scientific-chart="small-vla-bench-fig1"></div>

## Common Experimental Setup

All five research questions share a single `LeRobot v0.7.1` [@cadene2026lerobot] evaluation and training harness so architectural differences are isolated under identical observations, control interfaces, and hardware:

- **Downloaded vs. In-House Checkpoints:** For all **LIBERO** evaluations (**RQ1, RQ2, RQ3, RQ5**), we evaluate **official off-the-shelf Hugging Face Hub checkpoints** released by LeRobot without local retraining—**SmolVLA** (`lerobot/smolvla_libero`, 450.0M) [@shukor2025smolvla], **X-VLA** (`lerobot/xvla-libero`, 879.5M, Florence-2 + 32 soft prompts) [@zheng2025xvla], and **π<sub>0.5</sub>** (`lerobot/pi05_libero_finetuned_v044`, 4,143.4M / 4.1B BF16, PaliGemma-3B + Gemma-300M expert) [@intelligence2025pi05; @driess2025ki] (exact commit SHAs pinned in the Appendix). For **Meta-World few-shot transfer (RQ4)**, all 144 policies are **trained in-house locally** on the M4 Pro: **SmolVLA** (`99.9M` trainable) and **X-VLA** (`311.0M` trainable) start from their downloaded general pretrained bases (`smolvla_base`, `xvla-base`, frozen VLM backbones), pitted against two lightweight non-VLA visuomotor controls trained **from scratch**—**ACT** (51.6M, ResNet-18 + CVAE transformer) [@zhao2023act] and **Diffusion Policy** (262.8M, ResNet-18 + 1D U-Net, 16-step DDIM) [@chi2023diffusion].
- **End-Effector Action &amp; Observation Spaces:** Every policy commands **Cartesian end-effector control** (never raw joint torques):
  - *LIBERO (RQ1–RQ3, RQ5 · Franka Panda, 20 Hz) [@liu2023libero]:* **7-DoF end-effector actions**—3D translation `(x, y, z)`, 3D axis-angle rotation `(rx, ry, rz)`, and 1D `gripper` open/close—commanded as **relative deltas** (`ΔEEF`) by SmolVLA and π<sub>0.5</sub>, and as **absolute EEF poses** (internally 6D-rotation EE6D) by X-VLA. Observations combine dual `256×256` RGB cameras (3rd-person `agentview` + eye-in-hand `wrist`) and **8-D proprioception** (`eef pos` 3D, `eef axis-angle` 3D, left/right `gripper qpos` 2D).
  - *Meta-World v3 (RQ4 · Sawyer, 80 Hz) [@yu2020metaworld]:* **4-DoF end-effector deltas** (`Δx, Δy, Δz`, 1D `gripper`; fixed wrist orientation), observed from a single `480×480` 3rd-person RGB camera (`corner2`, no wrist view) and **4-D proprioception** (`eef x, y, z`, gripper opening), explicitly dropping Meta-World’s 39-D oracle `environment_state`.
- **Hardware &amp; Statistical Hygiene:** Every rollout and training run executes locally on one **MacBook Pro (Apple M4 Pro, 14-core CPU [10P+4E], 20-core integrated GPU, 48 GB unified memory, macOS 26.7.3)** via **PyTorch 2.15.0 MPS** (`MUJOCO_GL=cgl` for LIBERO, `glfw` for Meta-World), gated on verified MPS-vs-CPU parity (`step-0 max Δ ≤ 3.51×10⁻³`). All plots report **95% Wilson binomial CIs**, **95% paired bootstrap CIs** for matched `ΔSR` and the **Language Reliance Index** `LRI = (SR_nom − SR_null) / max(SR_nom, ε)`, and **3-seed `mean ± SD`** (with pure GPU training minutes, excluding eval overhead) on Meta-World.

Figure 2 maps these shared interfaces across all five experimental stages, episode budgets, and checkpoint scopes.

<div data-scientific-chart="small-vla-bench-protocol"></div>

## Experimental Evaluation

### RQ1: Do compact VLAs genuinely follow language instructions, or exploit visual shortcuts?

On a stratified 12-task LIBERO subset (3 multi-object scenes per suite, `n = 120` episodes/condition, downloaded checkpoints), we hold the initial table state fixed and apply three deterministic prompt edits: semantically equivalent **paraphrases**, an **empty prompt (`""`)** to isolate pure pixel shortcuts via `LRI`, and **swapped targets** requesting a *different* valid object on the table—tracked in MuJoCo for both true compliance and habitual completion of the old unrequested task.

<div data-scientific-chart="small-vla-bench-rq1-language"></div>

### RQ2: Which sensory cues and scene invariants do compact VLAs rely on under counterfactual distribution shift?

Using the same 12 LIBERO tasks and downloaded checkpoints (`n = 60` episodes/condition, paired seed-for-seed against identical nominal resets), we apply seven causal perturbations in MuJoCo and RGB space: zeroing either camera (`mask_wrist`, `mask_agentview`), photometric `color_jitter`, MuJoCo geometry `target_recolor` (solid cyan), native robosuite XML distractor edits (`remove_distractors` to test the HackAtari Simplification Paradox, `add_distractor` inserting a static magenta cube), and `±4 cm` target `pose_jitter`.

<div data-scientific-chart="small-vla-bench-rq2-robustness"></div>

### RQ3: How does action-chunk execution horizon trade off closed-loop reactivity against smoothness and control frequency?

Each flow-matching VLA predicts a full multi-step trajectory chunk (`H = 50` for SmolVLA and π<sub>0.5</sub>, `H = 30` for X-VLA) and executes the first *H*<sub>exec</sub> ∈ {5, 10, 25, 30/50} steps open-loop before re-querying the cameras (`n = 36`/cell across 12 tasks × 3 episodes, 864 rollouts total). Comparing **Nominal** resets (where longer chunks boost throughput) against **±4 cm Pose Jitter** (where stale open-loop actions miss shifted targets) traces the exact speed–reactivity–jerk frontier.

<div data-scientific-chart="small-vla-bench-rq3-chunking"></div>

### RQ4: When adapting to a new robot embodiment from few demonstrations, do compact VLAs outperform lightweight visuomotor policies trained from scratch?

To isolate whether pretrained VLM backbones actually help under tight laptop compute, we adapt **SmolVLA** and **X-VLA** from their downloaded general bases (`smolvla_base`, `xvla-base`, frozen VLMs) to an unseen **4-DoF single-camera Sawyer** arm on four Meta-World v3 tasks (`lerobot/metaworld_mt50`, nested budgets *D*<sub>10</sub> ⊂ *D*<sub>25</sub> ⊂ *D*<sub>50</sub>, 3 seeds, 1,000 steps trained locally). Here **ACT** (51.6M) and **Diffusion Policy** (262.8M) enter as **from-scratch non-VLA controls**, while 4.1B **π<sub>0.5</sub>** remains an eval-only LIBERO scaling anchor (36 local training runs on MPS would exceed practical laptop memory/time budgets). Because switching from 7-DoF dual-camera Franka to 4-DoF single-camera Sawyer requires re-fitting newly initialized 4-D state/action projections (and soft prompts), zero-shot pre-transfer rollouts on Sawyer are incompatible; curves therefore track adaptation from step `250 → 500 → 1,000`, with RQ5’s 84.6%–97.8% providing the source-embodiment baseline.

<div data-scientific-chart="small-vla-bench-rq4-transfer"></div>

### RQ5: How well do compact VLAs trade off nominal manipulation capability against latency and memory on modern consumer laptop hardware?

Finally, we anchor all stress tests against the full unmodified **canonical LIBERO** benchmark—all 4 suites × 10 tasks × 20 episodes (`n = 800` rollouts/model, 2,400 total) using the downloaded checkpoints at their official default execution horizons (*H*<sub>exec</sub> = 10 for SmolVLA/π<sub>0.5</sub>, 30 for X-VLA)—jointly measuring success rate, median chunk latency `[p25, p75]`, effective control Hz, and peak MPS memory on Apple M4 Pro.

<div data-scientific-chart="small-vla-bench-rq5-efficiency"></div>

## Conclusion

Running a controlled 5-axis evaluation suite locally on a single Apple M4 Pro shows that compact VLAs are already practical to deploy and stress-test on consumer laptop hardware—yet exposes sharp trade-offs invisible on nominal leaderboards. **π<sub>0.5</sub>** delivers exceptional spatial robustness (96.7% under ±4 cm pose jitter, 80.6% even at 50-step ~49 Hz open-loop execution) and paraphrase resilience, yet its high capacity also amplifies empty-prompt visual shortcutting (60.0% overall, 86.7% on LIBERO-10) and habitual execution on swapped instructions (63.3% on LIBERO-10). **X-VLA** combines top nominal accuracy (97.8% at 57.3 Hz), strong swapped-target compliance, and the strongest cross-embodiment few-shot transfer on Meta-World (50.4% → 57.5% macro mean across 144/144 runs), yet its absolute EE6D representation and wrist-bypass routing leave it vulnerable to pose jitter (31.7%) and 3rd-person camera masking (6.7%). **SmolVLA** achieves unmatched edge efficiency (0.86 GB, 183.6 ms/chunk) and near-zero empty-prompt shortcutting (`LRI = 0.991`), yet trims away lexical generalization (17.5% on paraphrases) and suffers a HackAtari-style **Simplification Paradox** when distractors vanish (−30.0 pp), while lightweight from-scratch **ACT** trains 3.2× faster than X-VLA and remains competitive on single-embodiment transfer at 50 demos. Ultimately, leaderboard accuracy on unmodified benchmarks cannot distinguish grounded, reactive manipulation from fragile shortcuts—causal counterfactual probing should be standard practice before trusting a VLA on physical hardware.

<details id="appendix-caveats" class="appendix-details">
  <summary>Appendix · Pinned Checkpoints, MPS Parity &amp; Methodological Caveats</summary>
  <div class="appendix-details-body">
    <p><strong>Pinned Hugging Face Checkpoints &amp; Software Stack:</strong></p>
    <ul>
      <li><code>lerobot/smolvla_libero</code> @ <code>1611e7bf8e0769ca05e39c7604fdee32a96dd82d</code> (base <code>lerobot/smolvla_base</code> @ <code>5e8d12a6e2975b0e5e5fce7c8caf47c371d257b6</code>)</li>
      <li><code>lerobot/xvla-libero</code> @ <code>8e6aeef01f634f5d3b5be4340328f19cc2c25a65</code> (base <code>lerobot/xvla-base</code> @ <code>cdb7964e4fe842935d671bfab5a5ebe00a96648c</code>)</li>
      <li><code>lerobot/pi05_libero_finetuned_v044</code> @ <code>7152f13e34c6c115d808aea0e5d08aca74eac14b</code></li>
      <li>Meta-World dataset: <code>lerobot/metaworld_mt50</code> @ <code>b46a1c185a2368660650a82ac5a5083a56722f48</code></li>
      <li>Environment: <code>Python 3.12.13</code>, <code>lerobot==0.7.1</code>, <code>torch==2.15.0</code>, <code>transformers==5.22.2</code>, <code>hf-libero==0.1.6</code>, <code>robosuite==1.4.0</code>, <code>metaworld==3.0.0</code>, <code>mujoco==3.3.7</code>.</li>
    </ul>
    <p><strong>Phase 0 MPS-vs-CPU Numerical Parity:</strong> <code>SmolVLA</code> (<code>fp32</code>) step-0 max Δ = <code>0.00351</code> (chunk max <code>0.01126</code>, mean <code>0.00216</code>); <code>X-VLA</code> (<code>fp32</code>) step-0 max Δ = <code>2.38×10⁻⁷</code> (chunk max <code>4.28×10⁻⁷</code>, mean <code>7.85×10⁻⁸</code>); <code>π₀.₅</code> (<code>bf16</code>) step-0 max Δ = <code>0.00066</code> (chunk max <code>0.00324</code>, mean <code>0.00092</code>).</p>
    <p><strong>Methodological Caveats &amp; Measurement Reconciliation:</strong></p>
    <ul>
      <li><strong>Measured vs. headline parameter counts:</strong> Inspecting the loaded <code>LeRobot v0.7.1</code> checkpoints directly yields <code>π₀.₅ = 4,143.4M</code> (4.1B, rather than the ~3.0B headline), <code>Diffusion Policy = 262.8M</code> (rather than ~80M), <code>X-VLA = 879.5M</code> (311.0M trainable on Meta-World), <code>SmolVLA = 450.0M</code> (99.9M trainable), and <code>ACT = 51.6M</code>.</li>
      <li><strong>Diffusion Policy checkpoint stability:</strong> All four Meta-World policies used the same uniform constant <code>lr = 1e-4</code> AdamW loop with no EMA or cosine decay, causing noticeable checkpoint oscillation for Diffusion Policy (e.g., 55%–60% best vs. 33%–42% final on <code>button-press-v3</code>; see the <em>Final vs. Best Ckpt</em> tab in Figure 6).</li>
      <li><strong>Batch-size asymmetry &amp; wall-clock normalization:</strong> <code>ACT</code> and <code>Diffusion</code> train with <code>batch_size = 16</code>, whereas <code>SmolVLA</code> and <code>X-VLA</code> use <code>batch_size = 8</code> for Apple M4 Pro MPS memory/throughput balance; Figure 6’s <em>Training Curves</em> view normalizes directly by pure GPU training minutes (excluding rollout evaluation time).</li>
      <li><strong>1,000-step cap &amp; normalization stats:</strong> Meta-World runs stop at 1,000 steps (checkpoints 250 / 500 / 1,000) and share full <code>lerobot/metaworld_mt50</code> dataset normalization statistics across all four policies. All four models plateau near 50%–60% on <code>button-press-v3</code> (while ACT and X-VLA reach 100% peak on <code>drawer-open-v3</code>).</li>
      <li><strong>Static distractor geometry &amp; episode budgets:</strong> <code>add_distractor</code> injects a static non-colliding magenta cube via native robosuite XML processing (<code>group="1" contype="0" conaffinity="0"</code>). Episode budgets are <code>n = 120</code>/cond (Blog RQ1), <code>n = 60</code>/cond (Blog RQ2), <code>n = 36</code>/cell (Blog RQ3, filtered to balanced horizons <code>{5, 10, 25, 30, 50}</code>), 3 seeds × 20 eval eps (Blog RQ4), and <code>n = 800</code>/model (Blog RQ5). Five <code>π₀.₅</code> <code>pose_jitter</code> probe episodes ran during an unrelated system swap spike (inflating chunk latency to 3.6–4.4 s without affecting success outcomes; those latencies are excluded from RQ3 and RQ5).</li>
    </ul>
  </div>
</details>
