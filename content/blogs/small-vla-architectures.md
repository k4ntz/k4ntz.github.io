---
title: "How modern small VLAs turn pixels and language into continuous robot motion"
date: "12/19/2026"
category: "Learning Guides"
tags: ["Learning Guides", "Robotics", "VLAs", "Flow Matching", "Agent Alignment"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/small-vla-architectures.jpg"
description: "Part 1 of a two-part guide on compact Vision-Language-Action (VLA) policies — unpacking the exact LeRobot v0.7.1 internals of SmolVLA, X-VLA, π₀.₅, ACT, and Diffusion Policy across token bottlenecks, attention masks, Knowledge Insulation, and flow-matching action chunks."
---

<div class="paper-callout">
  <div class="paper-callout-label">Series · Part 1 of 2 · Small-VLA Architecture &amp; Methods Guide</div>
  <div class="paper-callout-title">How Modern Small VLAs Turn Pixels and Language into Continuous Robot Motion</div>
  <div class="paper-callout-authors"><strong>Quentin Delfosse</strong> · Architectural deep-dive accompanying <code>small-vla-bench</code> (pure LeRobot v0.7.1 stack on Apple Silicon)</div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2506.01844" target="_blank" rel="noopener noreferrer">SmolVLA Paper</a>
    <a href="https://arxiv.org/abs/2510.10274" target="_blank" rel="noopener noreferrer">X-VLA Paper</a>
    <a href="https://www.physicalintelligence.company/blog/pi05" target="_blank" rel="noopener noreferrer">π₀.₅ Blog &amp; Paper</a>
    <a href="https://github.com/huggingface/lerobot" target="_blank" rel="noopener noreferrer">LeRobot Stack</a>
  </div>
</div>

Vision-Language-Action (VLA) models aim to unify two worlds that pull in opposite directions: **web-pretrained Vision-Language Models (VLMs)**, which reason semantically over images and text in discrete token space at a few hertz, and **low-level robotic motor control**, which demands smooth, contact-rich continuous trajectories at 20–50+ Hz. Over the last two years, a new wave of **sub-1B compact VLAs**—such as Hugging Face’s **SmolVLA (~450M)** and **X-VLA (~879M)**—has made it possible to run, probe, and adapt generalist manipulation policies on a single consumer laptop rather than a multi-GPU cluster.

Before benchmarking how these compact policies hold up under language paraphrases, counterfactual scene edits, and cross-embodiment transfer (coming in **Part 2**), this guide dissects **how the underlying architectures actually work**—down to their exact attention masks, camera routing, coordinate spaces, and generative action heads as implemented in `LeRobot v0.7.1`.

## 1. Why the VLA Field Converged on Continuous Flow-Matching Heads

Early VLAs such as **RT-2** (55B) and **OpenVLA** (7B) treated robot control as a pure language-modeling problem: discretize each continuous motor coordinate into 256 bins, append those bin IDs to the LLM vocabulary, and autoregressively generate 7+ action tokens per control step. While this unlocked impressive semantic generalization from web pretraining, sequential discrete decoding ran into two hard physical walls:

- **Control-rate bottleneck:** Generating 7 action tokens sequentially through a 7B transformer caps execution at ~3–5 Hz—far too slow for reactive grasping or contact-rich insertion.
- **Quantization &amp; mode jitter:** Binning smooth continuous trajectories introduces discretization error on tight-tolerance tasks, and standard next-token prediction struggles when demonstrations contain high-frequency continuous correlations.

Because of these limits, **pure autoregressive per-bin decoding is no longer what production robotics is adopting at inference time.** Even OpenVLA’s own successor (**OpenVLA-OFT**) replaced sequential discrete tokens with **parallel bidirectional continuous action chunking**. Meanwhile, discrete trajectory compression—most notably **FAST** (Discrete Cosine Transform + BPE tokenization)—survived in a clever new role: **training-time VLM supervision** inside models like **π<sub>0.5</sub>**, while inference runs exclusively through a fast continuous **flow-matching action expert**.

<div data-scientific-chart="small-vla-taxonomy"></div>

## 2. Five Policies Side by Side: From Visuomotor Controls to 3B VLAs

To isolate what a pretrained vision-language backbone—and its specific wiring—actually buys you over classic imitation learning, `small-vla-bench` evaluates **five LeRobot-native policies** spanning two orders of magnitude in parameter count (`~50M` to `~3.0B`):

<div data-scientific-chart="small-vla-pipeline"></div>

Every model below maps camera observations and robot proprioception to a multi-step continuous action chunk, yet makes fundamentally different bets on visual token compression, language conditioning, and action parameterization:

| Policy | Params | Visual Encoder &amp; Token Budget | Language &amp; State Conditioning | Action Head &amp; Objective | Control Space &amp; Horizon | Role in Study |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| **ACT** | ~50M | ResNet-18 spatial feature map + 2D pos emb | None (single-task); CVAE latent *z* (*z* = 0 at test) | 4L Enc + 7L Cross-Attn Dec (1 pass; L<sub>1</sub> + β·D<sub>KL</sub>) | 4-DoF Sawyer · chunk 20 (exec 20) | Non-VLA chunking control |
| **Diffusion Policy** | ~80M | ResNet-18 + SpatialSoftmax 2D keypoints | None (single-task); flat `global_cond` via FiLM | 1D Conditional U-Net (DDPM/DDIM noise ε<sub>θ</sub>) | 4-DoF Sawyer · horizon 16 (exec 8) | Non-VLA generative control |
| **SmolVLA** | 450M | SigLIP (512<sup>2</sup>) + PixelShuffle (**64 tok/cam**) | SmolLM2 (truncated **16L**) + 1 continuous state token | 16L 0.75× Interleaved Flow Expert (velocity *v*<sub>θ</sub>, 10 Euler) | Relative ΔEEF · chunk 50 (**exec 10**) | Primary edge-first VLA (0.86 GB MPS) |
| **X-VLA** | 879M | Florence-2 DaViT (**wrist skips BART!**) | Florence-2 BART Enc (decoder cut) + **32 soft prompts** | 24L Full-BiDi Policy Transf. (direct clean **â<sub>0</sub>**, 10 steps) | **Absolute EE6D** · chunk 30 (**exec 30**) | Compact cross-embodiment VLA (3.28 GB) |
| **π<sub>0.5</sub>** | ~3.0B | SigLIP-400M (224<sup>2</sup>, **256 tok/cam**) | PaliGemma-3B (18L) + **discretized text proprio** | 18L Gemma-300M Joint MoE + `adaRMSNorm` (*v*<sub>θ</sub>, 10 Euler) | Relative ΔEEF · chunk 50 (**exec 10**) | 3B scaling reference (BF16) |

Three architectural contrasts stand out immediately:

1. **Two opposite paths to sub-1B efficiency (`SmolVLA` vs. `X-VLA`):** **SmolVLA** starts from a generative decoder-only VLM (`SmolVLM2-500M`) and aggressively trims compute vertically and spatially—dropping upper transformer layers (`num_vlm_layers = 16`), compressing every camera view to just **64 tokens** via PixelShuffle, and narrowing its flow expert to `0.75×` width. **X-VLA** takes the opposite route: it starts from **Florence-2**, deletes the entire text decoder, passes *only* the primary camera + text through the bidirectional BART encoder, routes auxiliary wrist cameras straight into a wide 24-layer policy transformer, and absorbs robot-specific morphology differences via **32 learnable soft prompts** per embodiment domain (`domain_id`).
2. **Relative deltas vs. absolute 6D poses:** Both `SmolVLA` and `π₀.₅` predict **relative end-effector deltas** (Δx, Δy, Δz, Δrot, gripper) and replan every 10 steps out of a 50-step chunk. `X-VLA` predicts **absolute end-effector poses in continuous 6D rotation representation (EE6D)**—avoiding Euler-angle gimbal discontinuities—and by default executes its full 30-step chunk open-loop.
3. **Where non-VLA baselines fit (`ACT` &amp; `Diffusion Policy`):** Neither baseline accepts language instructions or benefits from web-scale pretraining. Instead, both encode crisp spatial inductive biases (`ResNet-18` + `SpatialSoftmax` keypoints or 2D positional encodings) in 50M–80M parameters. Comparing them against `SmolVLA` and `X-VLA` on few-shot Meta-World adaptation isolates exactly when pretrained VLM representations outweigh compact task-specific visuomotor priors.

## 3. Under the Hood: Attention Masks, Conditioning &amp; Knowledge Insulation

At a high level, `SmolVLA`, `X-VLA`, and `π₀.₅` all look deceptively similar: *"VLM backbone + flow-matching transformer."* Inspecting their actual `LeRobot v0.7.1` forward passes reveals that they wire tokens, timesteps, and gradients in **three completely different ways**:

<div data-scientific-chart="small-vla-attention"></div>

- **SmolVLA — Strictly Causal Actions + Interleaved Cross-Attention:** In `modeling_smolvla.py`, images and language share a bidirectional prefix (`att_mask = 0`), followed by a continuous proprioception token (`att_mask = 1`) so pixels and text never attend to robot state. Crucially, SmolVLA assigns `att_masks += [1] * chunk_size` to the 50 action tokens, making self-attention across the action chunk **strictly causal** (step *a*<sub>*k*</sub> attends only to *a*<sub>1</sub>…*a*<sub>*k*</sub>, never future steps). Even expert layers (`0, 2, …, 14`) execute this causal action self-attention, while odd layers (`1, 3, …, 15`) cross-attend directly into the cached VLM prefix K/V.
- **X-VLA — Zero Mask + Soft-Prompted Bidirectional Mixing:** In `soft_transformer.py`, there is **no attention mask** inside the 24-layer policy transformer. Noisy actions are concatenated feature-wise with proprioception and sinusoidal time `t`, projected through a per-embodiment `DomainAwareLinear(domain_id)` layer, and concatenated with Florence-2 features, auxiliary wrist tokens, and 32 domain soft prompts (`soft_prompt_hub`). Every token attends bidirectionally to every other token across all 24 blocks, then the first 30 positions are decoded back to clean `EE6D` actions.
- **π<sub>0.5</sub> — Block-Causal Joint MoE + `adaRMSNorm` + Knowledge Insulation:** Both `Gemma-2B` (width 2048) and `Gemma-300M` (width 1024) project to identical attention head geometry (`8` query heads, `1` KV head, `head_dim = 256`), allowing their sequences to merge inside a single joint SDPA call at every layer. Unlike SmolVLA, π<sub>0.5</sub> sets `att_masks += [1] + [0] * 49`, so all 50 action tokens attend **bidirectionally** to each other while reading one-way from the cached `[Images | Prompt | Discretized State]` prefix. Flow time *t* modulates every action layer norm and gated residual via **`adaRMSNorm`**. Most importantly, during training `compute_layer_complete` literally executes `key_states[:, :, :prefix_len].detach()` and `value_states[:, :, :prefix_len].detach()`—**Knowledge Insulation**—allowing forward visual-linguistic context to guide the action expert while blocking noisy continuous flow gradients from overwriting the pretrained VLM (which is supervised cleanly via discrete **FAST** tokens and semantic subtask text).

## 4. How Action Heads Actually Generate Motion

Why did robotics largely abandon simple L<sub>2</sub>/L<sub>1</sub> behavior cloning in favor of CVAEs, Diffusion, and now Flow Matching? Human demonstrations are inherently **multimodal**: if an obstacle sits between the gripper and a bowl, half the demonstrations arc left and half arc right. A deterministic regression policy minimizes error by predicting the **average of both modes—driving straight into the obstacle.**

<div data-scientific-chart="small-vla-action-gen"></div>

Each generative family resolves this multimodality differently:

- **CVAE One-Shot Chunking (`ACT`):** During training, a bidirectional transformer encoder compresses the ground-truth action chunk into a 32-D latent style variable *z*, letting the decoder reconstruct crisp unimodal trajectories conditioned on *z*. At inference, the encoder is dropped and *z* is fixed to **0**—delivering blazing single-pass decoding at the risk of regressing toward the mean whenever strong multimodality persists:

<div class="math-block">
  <i>L</i><sub>ACT</sub> = <i>L</i><sub>1</sub>(<i>a</i>, <i>â</i>) + <i>β</i> · <i>D</i><sub>KL</sub>(<i>q</i><sub>ϕ</sub>(<i>z</i> | <i>a</i>, <i>s</i>) ‖ 𝒩(0, <i>I</i>))
</div>

- **Iterative Denoising Diffusion (`Diffusion Policy`):** Treats an entire 16-step action chunk as a continuous sample corrupted by a multi-step Gaussian noise schedule, training a FiLM-conditioned 1D U-Net to predict the injected noise ε<sub>θ</sub>(*x*<sub>*k*</sub>, *k* | *o*). Reverse DDIM sampling commits stochastically to one sharp mode (left *or* right), eliminating mode-averaging—though curved score trajectories typically require more denoising steps or careful scheduler tuning.
- **Conditional Flow Matching (`SmolVLA`, `π₀.₅`, and `X-VLA`):** Replaces curved diffusion schedules with a **straight-line linear transport path** between clean action chunk *a* and standard Gaussian noise ε (in LeRobot’s `FlowConvention.NOISE_AT_ONE`, *t* = 1 is pure noise and *t* = 0 is the clean action):

<div class="math-block">
  <i>x</i><sub><i>t</i></sub> = <i>t</i> · <i>ε</i> + (1 − <i>t</i>) · <i>a</i>, &nbsp;&nbsp; <i>u</i><sub><i>t</i></sub> = <i>ε</i> − <i>a</i>, &nbsp;&nbsp; <i>L</i><sub>FM</sub> = 𝔼<sub><i>t</i>, <i>ε</i></sub> [ ‖ <i>v</i><sub>θ</sub>(<i>x</i><sub><i>t</i></sub>, <i>t</i> | <i>o</i>, <i>l</i>) − <i>u</i><sub><i>t</i></sub> ‖<sup>2</sup> ]
</div>

Because straight paths have near-zero curvature, **10 forward-Euler steps** (*x* ← *x* + Δ*t* · *v*<sub>θ</sub> with Δ*t* = −0.1) suffice to produce smooth 50-step chunks in `SmolVLA` and `π₀.₅`. **X-VLA** follows the exact same linear interpolation path *x*<sub>*t*</sub> = *t*·*x*<sub>1</sub> + (1 − *t*)·*a*, but parameterizes its network to predict the **clean target action â<sub>0</sub> directly** at each step rather than the velocity vector, re-interpolating *x*<sub>*t*′</sub> = *t*′·*x*<sub>1</sub> + (1 − *t*′)·â<sub>0</sub> down from *t* = 1.0 to 0.1.

Finally, **Action Chunking (`n_action_steps`)** is what makes VLM-scale models viable on edge silicon. On an Apple M4 Pro, running one full `SmolVLA` chunk takes ~180 ms (5.5 Hz if replanning every single step), and `X-VLA` takes ~518 ms (~1.9 Hz). Executing `n_action_steps = 10` (SmolVLA) or `30` (X-VLA) consecutive actions open-loop before re-querying the VLM multiplies effective control throughput to **~56–58 Hz**—at the direct cost of a longer blind window whenever an object slips or shifts mid-grasp (use Tab B in Figure 4 above to feel this trade-off interactively).

## 5. Beyond Our Benchmark: What Else Exists in the VLA Landscape?

Our five evaluated policies anchor the compact-to-medium flow-matching continuum and non-VLA controls, while three neighboring directions round out the broader 2025–2026 VLA field:

- **Discrete &amp; Parallel Token VLAs (`RT-2`, `OpenVLA`, `π₀-FAST`, `OpenVLA-OFT`):** Autoregressive 256-bin tokenization proved semantic transfer from web VLMs, then split into two descendants: **FAST** (DCT+BPE action compression used to train VLM representations cleanly without continuous-gradient interference) and **OpenVLA-OFT** (parallel bidirectional L<sub>1</sub> continuous chunk decoding for ~26× faster fine-tuned inference).
- **Asynchronous Dual-System Humanoid Stacks (`NVIDIA GR00T N1.x`, `Figure Helix`, `Gemini Robotics`):** Production humanoid architectures physically decouple **System 2** (a 2B–7B+ reasoning VLM ticking asynchronously at 5–10 Hz) from **System 1** (a compact 80M–300M Diffusion/Flow Transformer motor policy ticking at 100–200 Hz with Real-Time Action Chunking / RTC to overlap inference delay seamlessly).
- **Latent-Action &amp; Video World-Model VLAs (`LAPA`, `UniVLA`, `DreamGen`):** Rather than relying purely on expensive robot teleoperation, these methods learn embodiment-agnostic *latent action tokens* from massive unlabeled human and egocentric video datasets via inverse-dynamics VQ-VAEs or video world models, mapping latents onto a physical robot’s action space with minimal paired demonstrations.

## 6. From Architectural Choices to Stress-Tests (Preview of Part 2)

Architectural diagrams only tell half the story—what matters for safe, generalizable robot control is **how these design bets behave under stress**. Does compressing every camera frame down to 64 tokens (`SmolVLA`) hurt spatial precision or language paraphrase robustness compared to Florence-2 (`X-VLA`)? Does bypassing the language encoder with wrist-camera frames help or hinder counterfactual robustness when camera views are masked or targets are recolored? And on a brand-new 4-DoF Sawyer arm with only 10–50 demonstrations, do soft prompts and frozen-VLM action experts actually outperform a 50M `ACT` or 80M `Diffusion Policy` trained from scratch?

<div data-scientific-chart="small-vla-bridge"></div>

In **Part 2**, we put all five architectures through this unified `small-vla-bench` gauntlet—complete with 95% Wilson &amp; paired bootstrap confidence intervals, language-shortcut rollouts, MuJoCo counterfactual stress-tests, chunk-horizon sweeps, and multi-seed Meta-World adaptation curves, all reproducible locally on Apple Silicon.

## Key References &amp; Code

<div class="paper-callout">
  <div class="paper-callout-label">Primary Papers &amp; Implementations Referenced in Part 1</div>
  <div class="paper-callout-title">Core Small-VLA &amp; Visuomotor Policy Literature</div>
  <div class="paper-callout-authors">
    Shukor et al. (2025) <em>SmolVLA</em> · Zheng et al. (2025) <em>X-VLA: Soft-Prompted Transformer as Scalable Cross-Embodiment VLA</em> · Physical Intelligence (2025) <em>π<sub>0.5</sub></em>, <em>FAST</em> &amp; <em>Knowledge Insulation</em> · Kim et al. (2025) <em>OpenVLA-OFT</em> · Zhao et al. (2023) <em>ACT</em> · Chi et al. (2023) <em>Diffusion Policy</em>
  </div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2506.01844" target="_blank" rel="noopener noreferrer">SmolVLA (arXiv)</a>
    <a href="https://arxiv.org/abs/2510.10274" target="_blank" rel="noopener noreferrer">X-VLA (arXiv)</a>
    <a href="https://arxiv.org/abs/2504.16054" target="_blank" rel="noopener noreferrer">π₀.₅ (arXiv)</a>
    <a href="https://arxiv.org/abs/2505.23705" target="_blank" rel="noopener noreferrer">Knowledge Insulation</a>
    <a href="https://arxiv.org/abs/2502.19645" target="_blank" rel="noopener noreferrer">OpenVLA-OFT</a>
    <a href="https://arxiv.org/abs/2304.13705" target="_blank" rel="noopener noreferrer">ACT</a>
    <a href="https://arxiv.org/abs/2303.04137" target="_blank" rel="noopener noreferrer">Diffusion Policy</a>
  </div>
</div>
