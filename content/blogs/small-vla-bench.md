---
title: "Leaderboard parity is an illusion: auditing VLAs for shortcuts and hidden brittleness"
date: "12/27/2026"
category: "Paper Summaries"
tags: ["Paper Summaries", "Robotics", "VLAs", "Agent Alignment", "Benchmarks"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/small-vla-bench.jpg"
description: "Part 3 of 3 in the Small-VLA series: VLAs do not get alignment for free from scale, architecture, or transferability—four counterfactual plot twists across 7,800 LIBERO rollouts and 144 Meta-World runs show why we must audit VLAs causally, not just score them."
# citePaper: "TODO(Quentin): add BibTeX key once arXiv preprint is posted"
---

<div class="paper-callout">
  <div class="paper-callout-label">Series · Part 3 of 3 · Causal Alignment Audit</div>
  <div class="paper-callout-title">Leaderboard Parity Is an Illusion: Causal Counterfactual Auditing of Shortcuts in VLAs</div>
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
  <div class="paper-tldr-header">At a Glance · One Thesis, Four Counterfactual Plot Twists</div>
  <ul class="paper-tldr-list">
    <li><span class="paper-tldr-key">Core Claim</span><span><strong>VLAs do not get alignment for free from scale, architecture, or transferability.</strong> Standard benchmarks—even paraphrases, clutter sweeps, and transfer suites—systematically mistake opportunistic shortcuts for genuine grounding; VLAs become invariant only along axes explicitly covered by training, so we must audit them causally.</span></li>
    <li><span class="paper-tldr-key">Language &amp; Visual Illusions</span><span>Larger VLAs look best at paraphrasing (72.5%–74.2% vs. SmolVLA’s 17.5%) mainly because they <em>ignore the prompt</em> via scene shortcuts (<code>generic</code> 40%/63%, <code>cross_scene</code> 25%/33%), while every model breaks on noun swaps. Conversely, apparent compact architectural limits (<code>remove_distractors</code> −30 pp, <code>mask_agentview</code> −66.7 pp, <code>pose_jitter</code> −33.3 pp) vanish completely in identical-architecture <code>SmolVLA-Plus</code> (96.7% / 98.3% / 95.0%), leaving uncovered axes (<code>noun_paraphrase</code> 20%, <code>mask_state</code> 0%) untouched.</span></li>
    <li><span class="paper-tldr-key">Spatial &amp; Transfer Illusions</span><span>X-VLA’s reset jitter crash (31.7%) is not open-loop blindness—it leaps +41.7 pp on mid-episode shifts (73.3%), exposing initial-frame overfitting. And across 144 Meta-World runs, X-VLA leads novel-robot transfer (53.5% vs. ACT 35.8%, SmolVLA 31.2%—unchanged when soft prompts are frozen) despite ranking worst on LIBERO robustness and ignoring text even on identical demonstrations (<code>LRI = 0.00</code>).</span></li>
  </ul>
</div>

## Motivation &amp; Problem

Compact Vision-Language-Action (VLA) policies now rival multi-billion-parameter foundation models on canonical manipulation leaderboards, scoring **84.6%–97.8%** across 40 LIBERO tasks (see [Appendix A](#appendix-efficiency)). Yet as alignment audits in reinforcement learning have repeatedly warned—through [HackAtari](/blogs/hackatari-simplifications-reveal-misalignments/) [@delfosse2024hackatari; @blueml2025simplifications], [SCoBots](/blogs/scobots-concept-bottlenecks/) [@delfosse2024scobots], shortcut learning [@geirhos2020shortcut], and causal confusion [@dehaan2019causal]—**standard benchmark scores are fundamentally unidentifiable**. Even concurrent VLA robustness suites such as **LIBERO-Plus** [@fei2025liberoplus] and **LIBERO-CF** [@fang2026liberocf] risk a second trap if off-the-shelf checkpoints are compared without causal controls, inviting readers to blame architecture or scale for omissions in training data. Following our [foundations primer (Part 1)](/blogs/small-vla-foundations/) and [architecture guide (Part 2)](/blogs/small-vla-architectures/), this study tests one unified claim across **7,800 LIBERO rollouts** and **144 Meta-World runs**: **VLAs default to opportunistic shortcuts and only become robust along axes explicitly covered by training—so every naive reading of nominal, paraphrase, clutter, jitter, or transfer scores flips under causal counterfactual auditing.**

Figure 1 previews the central story: equal nominal scores mask divergent shortcuts across released checkpoints, while identical-architecture `SmolVLA-Plus` reveals at a glance which failures training data cures and which uncovered axes stay broken.

<div data-scientific-chart="small-vla-bench-fig1"></div>

## Common Experimental Setup

Every research question follows the same **Illusion → Counterfactual Plot Twist → Causal Resolution** protocol inside a unified `LeRobot v0.7.1` [@cadene2026lerobot] harness, separating **(A) within-checkpoint and single-factor causal findings** from **(B) cross-checkpoint empirical signatures**:

- **Same LIBERO Demos, Different Training Recipes:** Our three primary LIBERO checkpoints—**SmolVLA** (`smolvla_libero`, 450.0M) [@shukor2025smolvla], **X-VLA** (`xvla-libero`, 879.5M, Florence-2 + 32 soft prompts) [@zheng2025xvla], and **π<sub>0.5</sub>** (`pi05_libero_finetuned_v044`, 4,143.4M / 4.1B BF16) [@intelligence2025pi05; @driess2025ki]—were all fine-tuned on the **exact same 1,693 filtered LIBERO demonstrations** (40 tasks), yet differ in pretraining scale, action coordinates, VLM freezing, state encoding, and camera padding. To de-confound these factors, we pair them with two official **twin Hugging Face controls**—identical-architecture **SmolVLA-Plus** (`smolvla_libero_plus`, trained on 14,347 LIBERO-Plus visual/layout episodes using the same 40 verbatim prompts) and **π<sub>0.5</sub>-Quantiles** (`pi05_libero_finetuned_quantiles_v044`, differing only in `QUANTILES [-1, 1]` normalization)—plus in-house local **Meta-World** training of `smolvla_base`, `xvla-base`, **ACT** (51.6M) [@zhao2023act], and **Diffusion Policy** (262.8M) [@chi2023diffusion].
- **End-Effector Action &amp; Observation Spaces:** Every policy outputs **Cartesian end-effector commands**:
  - *LIBERO (RQ1–RQ3, Appendix A · Franka Panda, 20 Hz) [@liu2023libero]:* **7-DoF actions** (`x, y, z, rx, ry, rz, gripper`) using **relative deltas** (`ΔEEF`) for SmolVLA/π<sub>0.5</sub> and **absolute poses** (6D-rotation EE6D) for X-VLA, from dual `256×256` RGB views (`agentview` + `wrist`) and **8-D proprioception**.
  - *Meta-World v3 (RQ4 &amp; causal ablations · Sawyer, 80 Hz) [@yu2020metaworld]:* **4-DoF end-effector deltas** (`Δx, Δy, Δz, gripper`), from a single `480×480` 3rd-person RGB view (`corner2`, no wrist camera) and **4-D proprioception**, dropping Meta-World’s 39-D oracle `environment_state`.
- **Scale, Hardware &amp; Direct-Effect Metrics:** Across **7,800 LIBERO episodes** (2,400 nominal + 4,536 paired counterfactual/twin probes on a stratified 12-task subset + 864 horizon-sweep episodes), **144 Meta-World transfer runs**, and **3 controlled 3-seed ablations**, all runs execute locally on one **Apple M4 Pro** (20-core integrated GPU, 48 GB unified memory, PyTorch 2.15.0 MPS) with verified MPS-vs-CPU parity (`step-0 max Δ ≤ 3.51×10⁻³`). Figures report **paired ΔSR (pp)** with **95% paired bootstrap CIs**, **95% Wilson CIs**, **LRI = 1 − SR<sub>null</sub> / SR<sub>nom</sub>**, and **3-seed `mean ± SD`**.

Figure 2 maps the four audit stages, the five causal de-confounding controls, and the full Architecture × Training-Recipe Confounder Taxonomy.

<div data-scientific-chart="small-vla-bench-protocol"></div>

## Experimental Evaluation

### RQ1: The Illusion of Language Generalization — Are bigger VLAs really better at rephrasing, or are they ignoring the prompt?

*The illusion:* Under rephrased instructions, SmolVLA collapses (`17.5%`), looking rigidly overfit to exact wording, while X-VLA (`72.5%`) and π<sub>0.5</sub> (`74.2%`) look like strong language generalizers. *The plot twist:* Deleting the prompt (`""`), substituting a non-empty **`generic_prompt`** (`"do the task"`), or supplying an unrelated **`cross_scene_prompt`** still triggers `25%–63%` task completion in X-VLA and π<sub>0.5</sub>—and on shared-scene `LIBERO-Goal`, where vision can no longer guess the goal, their paraphrase scores crash too (`16.7%` / `43.3%`). When forced to read, *every* checkpoint drops sharply on **`noun_paraphrase`** vs. **`verb_paraphrase`** (bag-of-nouns shortcut). *The causal resolution:* Scaling visual data ~8.5× in `SmolVLA-Plus` (still 40 verbatim prompts) gives zero free paraphrase transfer (`20.0%`), and our 3-seed Meta-World **stop-gradient trajectory** (`1k → 3k`) proves freezing SmolVLM2 lets scene shortcuts *grow* (`29.2%–40.8%`) while unfreezing crushes them 9× (`3.3%`).

<div data-scientific-chart="small-vla-bench-rq1-language"></div>

### RQ2: The Illusion of Architectural Bottlenecks — Are clutter, occlusion, and state collapses architectural limits or training omissions?

*The illusion:* Removing distractor clutter paradoxically breaks `smolvla_libero` (`−30.0 pp`, *Simplification Paradox*), masking the third-person camera breaks SmolVLA (`25.0%`) and X-VLA (`6.7%`), and zeroing proprioception (`mask_state`) kills both (`0.0%`) while π<sub>0.5</sub> stays untouched (`98.3%`)—making compact 450M / 64-token architectures look fundamentally handicapped. *The plot twist:* Recoloring tabletops (`table_recolor`) and objects barely moves any model (`88%–98%`), isolating SmolVLA’s clutter drop to object-constellation layout (while `mask_both = 0.0%` rules out blind state+text memorization). Then identical-architecture **`SmolVLA-Plus`** (augmented layouts + `empty_cameras = 2`) **completely cures** both clutter removal (`96.7%`, `0.0 pp`) and third-person occlusion (`98.3%`, beating 4.1B π<sub>0.5</sub>)—falsifying a hard 64-token bottleneck. *The causal resolution:* Yet `SmolVLA-Plus` *still* hits `0.0%` on `mask_state` (no state dropout in its recipe), **`π₀.₅-Quantiles`** (`100.0%`) rules out `MEAN_STD` clipping, and explicit **state dropout** (`p = 0.5`) directionally cushions SmolVLA on Meta-World (`60.4% → 82.9%` retention)—showing models only become invariant along axes training explicitly covers.

<div data-scientific-chart="small-vla-bench-rq2-robustness"></div>

### RQ3: The Illusion of Open-Loop Spatial Blindness — Why do leaderboard leaders fail small object shifts?

*The illusion:* X-VLA leads canonical LIBERO (`97.8%`), yet nudging the target object 3–4 cm at reset (`pose_jitter`) crashes it `−66.7 pp` to `31.7%`—making its long 30-step chunk look open-loop blind to visual feedback. *The plot twist:* Both open-loop predictions fail. In our balanced 864-episode horizon sweep (*H*<sub>exec</sub> ∈ {5, 10, 25, 30/50}) [@black2025rtc], shortening X-VLA’s chunk actually *hurts* nominal accuracy (`100% → 86.1%`) and spikes jerk (`0.344`), whereas nudging the object *mid-approach* (**`mid_episode_jitter`** at `t = 35`) makes X-VLA **leap `+41.7 pp` to `73.3%`** (`66.7%` applied). X-VLA *can* servo visually—its collapse is **initial-frame layout overfitting (`t = 0`)**, not closed-loop blindness. *The causal resolution:* Layout-augmented **`SmolVLA-Plus`** lifts compact reset jitter from `58.3%` to `95.0%` (matching 4.1B π<sub>0.5</sub>), confirming that reset spatial brittleness is predominantly a layout-coverage gap.

<div data-scientific-chart="small-vla-bench-rq3-chunking"></div>

### RQ4: The Illusion That Good Transfer Implies Good Alignment — Does novel-robot adaptation predict robustness?

*The illusion:* Adapting pretrained bases (`smolvla_base`, `xvla-base`) from 7-DoF dual-camera Franka to a novel 4-DoF single-camera Sawyer arm across 144 Meta-World runs (`N ∈ {10, 25, 50}`, 3 seeds, dropping oracle `environment_state`), **X-VLA dominates transfer** (`53.5%` vs. from-scratch **ACT** `35.8%`, **SmolVLA** `31.2%`, and **Diffusion Policy** `14.0%`), tempting practitioners to assume superior cross-embodiment transfer (often credited to soft prompts) implies cleaner, better-aligned representations. *The plot twist:* Plotting transfer directly against LIBERO alignment exposes a **stark dissociation**: the #1 transfer model sits in the high-transfer / brittle-alignment corner while the ideal top-right quadrant stays completely empty—and even when trained on the *exact same 50 Meta-World demos* as SmolVLA, X-VLA still bypasses the prompt (`LRI = 0.00`). *The causal resolution:* Freezing X-VLA’s 0.98M soft prompts (`train_soft_prompts = False`) yields an **exact tie** (`86.7%` / `45.0%`), isolating its transfer edge to multi-robot pretraining and its 310M policy transformer while proving transferability and alignment must be audited independently.

<div data-scientific-chart="small-vla-bench-rq4-transfer"></div>

## Limitations

- **Irreducible Pretraining &amp; Re-Architecting Confounders:** While our five controls isolate LIBERO training data (`SmolVLA-Plus`), state normalization (`π₀.₅-Quantiles`), VLM freezing, state dropout, and soft prompts, four upstream factors require multi-node retraining from scratch to isolate: pretraining corpus scale (~22.9k vs. ~290k vs. proprietary web+robot co-training), symmetric wrist-to-BART routing in X-VLA, identical LIBERO backbones trained with relative ΔEEF vs. absolute EE6D heads, and SmolVLA without 64-token PixelShuffle. Cross-checkpoint gaps are therefore framed as empirical signatures of released systems rather than isolated architectural laws.
- **Policy-Family Breadth &amp; Simulation Scope:** Our current audit covers three flow-matching VLA families plus two twin controls in MuJoCo simulation (granting exact locked-seed counterfactual pairs and ground-truth BDDL compliance while omitting physical camera noise and contact friction); extending the same `LeRobot v0.7.1` suite to discrete autoregressive (`π₀-FAST`), continuous-state 3B (`π₀`), and world-model (`VLA-JEPA` / `Evo-1`) checkpoints is a natural next step.
- **Few-Shot Training Asymmetries:** On Meta-World, all four policies share a uniform constant `lr = 1e-4` AdamW loop with no EMA (explaining Diffusion Policy’s late-step oscillation relative to its 22.1% best-checkpoint peak), and scratch controls use `batch_size = 16` vs. `8` for VLAs within unified MPS memory (normalized by pure GPU minutes in Figure 6).

## Conclusion &amp; Design Guidelines

**Leaderboard parity is an illusion:** across 7,800 LIBERO rollouts, 144 Meta-World transfer runs, and five causal controls, every surface metric—nominal accuracy, naive paraphrases, clutter sweeps, reset pose shifts, and novel-embodiment transfer—can mistake opportunistic shortcuts for genuine grounding. Because VLAs only become invariant along the exact axes explicitly covered by training, we distill four actionable guidelines:

1. **Falsify language grounding beyond paraphrases:** Always pair paraphrases with `null`/`generic`/`cross_scene` bypass checks, shared-scene `LIBERO-Goal` disambiguation, and `verb` vs. `noun` splits; expand lexical noun diversity directly in training rather than assuming visual scaling (`SmolVLA-Plus` stays flat at `20.0%`) or VLM freezing (which lets vision-only shortcuts grow to `29.2%–40.8%`) protects alignment.
2. **Separate data-fixable shortcuts from structural limits with twin &amp; dropout controls:** Before attributing clutter or occlusion drops to compact architectures, test layout/viewpoint augmentation (`SmolVLA-Plus` jumps to `96.7%`/`98.3%`) and explicitly regularize every deployed sensor stream (symmetric multi-view fusion + proprioceptive state dropout).
3. **Audit initial-frame and mid-episode spatial shifts separately:** Reset `pose_jitter` (`t = 0`) and `mid_episode_jitter` (`t = 35`) measure distinct failure modes—exposing initial-layout overfitting in X-VLA (`31.7%` vs. `73.3%`) and opposite horizon–jerk trade-offs across action coordinate frames.
4. **Benchmark transferability and counterfactual alignment jointly:** Fast adaptation to a novel embodiment (X-VLA #1 on Meta-World at `53.5%`, driven by pretrained representations and its 310M policy transformer rather than soft prompts) does not confer spatial or sensory alignment robustness—future generalist VLAs must be audited and regularized along both axes simultaneously.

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
