---
title: "How modern small VLAs turn pixels and language into continuous robot motion"
date: "12/19/2026"
category: "Learning Guides"
tags: ["Learning Guides", "Robotics", "VLAs", "Flow Matching", "Agent Alignment"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/small-vla-architectures.jpg"
description: "Part 2 of a three-part guide on compact Vision-Language-Action (VLA) policies — an intuitive tour of SmolVLA, X-VLA, π₀.₅, ACT, and Diffusion Policy in LeRobot v0.7.1, with hoverable technical details for token budgets, attention masks, Knowledge Insulation, and flow matching."
---

<div class="paper-callout">
  <div class="paper-callout-label">Series · Part 2 of 3 · Small-VLA Architecture &amp; Methods Guide</div>
  <div class="paper-callout-title">How Modern Small VLAs Turn Pixels and Language into Continuous Robot Motion</div>
  <div class="paper-callout-authors"><strong>Quentin Delfosse</strong> · Companion guide to <code>small-vla-bench</code> (<code>LeRobot v0.7.1</code> on Apple Silicon)</div>
  <div class="paper-callout-links">
    <a href="/blogs/small-vla-foundations/">← Part 1: Foundations Primer</a>
    <a href="/blogs/small-vla-bench/">Next: Part 3 (Benchmark) →</a>
    <a href="https://arxiv.org/abs/2506.01844" target="_blank" rel="noopener noreferrer">SmolVLA Paper</a>
    <a href="https://arxiv.org/abs/2510.10274" target="_blank" rel="noopener noreferrer">X-VLA Paper</a>
    <a href="https://www.physicalintelligence.company/blog/pi05" target="_blank" rel="noopener noreferrer">π₀.₅ Blog &amp; Paper</a>
    <a href="https://github.com/huggingface/lerobot" target="_blank" rel="noopener noreferrer">LeRobot Stack</a>
  </div>
</div>

Vision-Language-Action (VLA) models try to marry two very different skills: **web-pretrained Vision-Language Models (VLMs)**, which reason about images and words in discrete text space at a few hertz, and **robot motor control**, which needs smooth, continuous trajectories at 20–50+ Hz. Recently, a wave of **sub-1B compact VLAs**—like Hugging Face’s **SmolVLA (~450M)** [@shukor2025smolvla] and **X-VLA (~879M)** [@zheng2025xvla]—made it possible to run and probe generalist manipulation policies on a single laptop instead of a multi-GPU cluster.

Before we benchmark how these policies hold up under language paraphrases, counterfactual scene edits, and few-shot transfer (now live in [**Part 3**](/blogs/small-vla-bench/)), this guide walks through **how five concrete architectures actually work** inside `LeRobot v0.7.1` [@cadene2026lerobot].

<div class="vla-tip-banner">
  <strong>New to VLAs?</strong> Start with <a href="/blogs/small-vla-foundations/">Part 1: the intuitive primer</a> for tokens, attention masks, KV caching, action chunking, and flow matching from an RL perspective. Here, the main text stays high-level—hover or tap any dotted-underline term (such as <span data-term="kv-cache">KV cache</span>) for exact equations, tensor shapes, and <code>LeRobot</code> code details.
</div>

## 1. Why VLAs Converged on Flow-Matching Heads

Early VLAs such as **RT-2** (55B) [@brohan2023rt2] and **OpenVLA** (7B) [@kim2024openvla] treated robot control just like writing text: round each continuous motor coordinate into 256 buckets, add those buckets to the LLM’s vocabulary, and predict 7+ action tokens <span data-term="autoregressive">one at a time</span>. That brought strong semantic generalization from web pretraining, yet hit two hard walls:

- **Too slow for reactive control:** Predicting 7 tokens sequentially through a 7B transformer caps execution at ~3–5 Hz—far too sluggish for reactive grasping or tight insertions.
- **Coarse bins and jitter:** Rounding smooth motion into 256 discrete steps loses fine-grained precision, and plain next-token prediction struggles with smooth, tightly correlated continuous trajectories.

As a result, **few recent robotics stacks decode actions one discrete bin at a time at inference.** Even OpenVLA’s successor (**<span data-term="oft-l1">OpenVLA-OFT</span>** [@kim2025oft]) predicts an entire block of continuous actions in parallel in one forward pass. Meanwhile, discrete action compression—led by **<span data-term="fast">FAST</span>** [@pertsch2025fast], which compresses smooth trajectories with JPEG-like frequency coding—found a clever second life: **supervising the VLM during training** inside models like **π<sub>0.5</sub>** [@intelligence2025pi05], while a fast continuous **<span data-term="flow-matching">flow-matching</span>** head [@black2024pi0, @lipman2023flow] handles real-time control at test time.

<div data-scientific-chart="small-vla-taxonomy"></div>

## 2. Five Policies Side by Side: Baselines to 4B VLAs

To separate what a pretrained VLM *actually* buys you over classic imitation learning, `small-vla-bench` compares **five LeRobot-native policies** spanning `52M` to `4.1B` measured parameters:

<div data-scientific-chart="small-vla-pipeline"></div>

Every model below maps camera views and robot <span data-term="proprioception">proprioception</span> into a multi-step <span data-term="action-chunking">action chunk</span>, yet each makes a very different bet on visual compression, conditioning, and how motion is generated (hover any underlined term for the exact `LeRobot` details):

| Policy | Params | Vision &amp; Tokens | Language &amp; State | How It Generates Actions | Action Space &amp; Chunk | Role in Study |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| **ACT** [@zhao2023act] | 52M | ResNet-18 CNN [@he2016deep] | None; latent style *z* | 1-pass <span data-term="cvae">CVAE</span> transformer | 4-<span data-term="dof">DoF</span> · 20 (exec 20) | Non-VLA chunking control |
| **Diffusion Policy** [@chi2023diffusion] | 263M | ResNet-18 + <span data-term="spatial-softmax">2D keypoints</span> [@finn2016dsae] | None; injected via <span data-term="film">FiLM</span> | <span data-term="unet-1d">1D U-Net</span> + <span data-term="ddpm-ddim">diffusion</span> | 4-DoF · 16 (exec 8) | Non-VLA generative control |
| **SmolVLA** [@shukor2025smolvla] | 450M | <span data-term="siglip">SigLIP</span> + <span data-term="pixel-shuffle">folded</span> (**64 tok/cam**) | <span data-term="smolvla-trim">16-layer</span> LLM + 1 state token | <span data-term="flow-matching">Flow matching</span> (velocity, 10 steps) | <span data-term="delta-eef">Relative ΔEEF</span> · 50 (**exec 10**) | Edge-first VLA (0.86 GB MPS) |
| **X-VLA** [@zheng2025xvla] | 879M | <span data-term="davit">DaViT</span> (<span data-term="wrist-bypass">wrist skips text enc.</span>) | <span data-term="bart">BART</span> enc. + **32 <span data-term="soft-prompts">soft prompts</span>** | Flow matching (direct *â*<sub>0</sub>, 10 steps) | <span data-term="ee6d">Absolute EE6D</span> · 30 (**exec 30**) | Cross-embodiment VLA (3.28 GB) |
| **π<sub>0.5</sub>** [@intelligence2025pi05, @driess2025ki] | 4.1B | SigLIP-400M (**256 tok/cam**) | <span data-term="pali-florence">PaliGemma-3B</span> + <span data-term="discrete-proprio">text state</span> | Dual-stream flow + <span data-term="adarmsnorm">adaRMSNorm</span> (10 steps) | Relative ΔEEF · 50 (**exec 10**) | 4.1B scaling reference (BF16) |

Three architectural contrasts jump right off the page:

1. **Two opposite ways to stay under 1B (`SmolVLA` vs. `X-VLA`):** **SmolVLA** [@shukor2025smolvla] starts from a tiny decoder-only VLM (`SmolVLM2-500M` [@marafioti2025smolvlm]) and aggressively trims compute everywhere—<span data-term="smolvla-trim">dropping upper LLM layers</span>, folding every camera frame down to just **64 tokens** via <span data-term="pixel-shuffle">PixelShuffle</span> [@shi2016pixelshuffle], and narrowing its action expert. **X-VLA** [@zheng2025xvla] starts from **Florence-2** [@xiao2024florence2, @ding2022davit] (whereas `π₀.₅` builds on **PaliGemma** [@beyer2024paligemma, @zhai2023siglip]), drops its entire text decoder [@lewis2020bart], sends *only* the main camera with the prompt through the encoder, feeds <span data-term="wrist-bypass">wrist cameras straight into a 24-layer policy transformer</span>, and adapts to different robot bodies with **32 learnable <span data-term="soft-prompts">soft prompts</span>** [@lester2021prompt].
2. **Relative steps vs. absolute poses:** `SmolVLA` and `π₀.₅` predict **<span data-term="delta-eef">relative deltas</span>** from the current gripper pose and replan every 10 steps out of a 50-step chunk. `X-VLA` predicts **<span data-term="ee6d">absolute 6D poses (EE6D)</span>**—a continuous rotation format that avoids <span data-term="gimbal-lock">Euler-angle jumps</span> [@zhou2019continuity]—and runs all 30 steps <span data-term="open-loop">open-loop</span> by default.
3. **Why keep non-VLA baselines (`ACT` &amp; `Diffusion Policy`):** Neither baseline reads language or saw internet pretraining. Instead, both pack strong spatial inductive biases (classic CNNs, 2D positional encodings, or <span data-term="spatial-softmax">2D keypoints</span>) into 52M–263M parameters. Testing them beside `SmolVLA` and `X-VLA` on few-shot <span data-term="metaworld">Meta-World</span> [@yu2020metaworld] adaptation shows when pretrained VLM knowledge actually beats a lean, task-specific policy.

## 3. Under the Hood: Masks, Conditioning &amp; Insulation

From afar, `SmolVLA`, `X-VLA`, and `π₀.₅` all look identical: *“VLM backbone + flow-matching transformer.”* Using the four transformer tricks from [Part 1, Section 3](/blogs/small-vla-foundations/#3-the-only-four-transformer-wiring-tricks-you-need) (masks, <span data-term="kv-cache">KV caching</span>, dual-stream experts, and stop-gradients [@vaswani2017attention]), we can see they actually wire tokens, time, and gradients in **three completely different ways**:

<div data-scientific-chart="small-vla-attention"></div>

- **SmolVLA — Causal actions + alternating cross-attention:** Think of a compact specialist that keeps every stream tidy so it stays cheap on a laptop. Images and text read each other freely, followed by one robot-state token that cannot alter them. Inside the 50-step action chunk, attention is **<span data-term="causal-mask">strictly causal</span>**—each future step *a*<sub>*i*</sub> only looks at earlier steps *a*<sub>1</sub>…*a*<sub>*i*</sub>, never ahead. Even-numbered expert layers run this action self-attention, while odd-numbered layers <span data-term="cross-attention">cross-attend</span> straight into the cached VLM prefix. *(Hover for <span data-term="smolvla-mask">exact `LeRobot` mask &amp; layer details</span>.)*
- **X-VLA — Open, unmasked mixing with robot-specific tags:** Instead of designing a clever mask, `X-VLA` puts everything into one shared room and lets **every token talk to every other token** across all 24 layers of its policy transformer. Noisy actions, robot state, and denoising time *t* are mapped through a robot-specific input projection, concatenated with Florence-2’s output, the wrist-camera tokens, and the 32 soft prompts, mixed bidirectionally, and decoded back to 30 clean `EE6D` actions. *(Hover for <span data-term="xvla-mixing">exact `LeRobot` implementation details</span>.)*
- **π<sub>0.5</sub> — Two specialists sharing one attention call + gradient firewall:** `π₀.₅` pairs a large `Gemma-2B` VLM with a nimble `Gemma-300M` action expert. They keep separate weights, yet share the same <span data-term="gqa">attention-head geometry</span> [@ainslie2023gqa] so both streams meet inside one combined attention pass at every layer. Unlike `SmolVLA`, all 50 action tokens attend **bidirectionally** to each other while reading one-way from the cached prefix (`[Images | Prompt | Discretized State]`). The denoising time *t* steers every action block via <span data-term="adarmsnorm">adaRMSNorm</span> [@peebles2023dit]. Most importantly, during training it blocks continuous flow gradients from flowing backward into the VLM prefix—**Knowledge Insulation** [@driess2025ki]—so the VLM keeps its web semantics and learns cleanly from discrete **FAST** [@pertsch2025fast] tokens and subtask text. *(Hover for <span data-term="pi05-moe">joint MoE geometry</span> and <span data-term="pi05-detach">`detach()` gradient code</span>.)*

To compare how those three wiring choices—plus wider VLAs from the taxonomy (`GR00T N1`, `OpenVLA`, and `OpenVLA-OFT`)—affect **KV-cache reuse, compute traces, and gradient flow**, revisit the interactive playground from [Part 1, Figure 2](/blogs/small-vla-foundations/#3-the-only-four-transformer-wiring-tricks-you-need) below. Pick any architecture to snap its mask, step count *S*, and stop-gradient switch into place, or adjust any control by hand to test a custom variant:

<div data-scientific-chart="small-vla-wiring"></div>

## 4. How Action Heads Actually Generate Motion

As we saw in [Part 1, Section 4](/blogs/small-vla-foundations/#4-from-discrete-tokens-to-diffusion-and-flow-matching), human demonstrations are **<span data-term="multimodality">multimodal</span>**: when half the demos arc left around an obstacle and half arc right, a plain regression policy averages them and **drives straight into the obstacle.** *(Chunking also mitigates <span data-term="covariate-shift">compounding error</span> [@ross2011dagger] like short RL options [@sutton1999options].)*

<div data-scientific-chart="small-vla-action-gen"></div>

Each generative family in our benchmark resolves that multimodality differently:

- **One-shot latent style (`ACT` [@zhao2023act]):** During training, a small <span data-term="cvae">CVAE</span> encoder [@kingma2014vae, @sohn2015cvae] compresses the demo chunk into a 32-D “style” vector *z* so the decoder can copy one crisp path instead of averaging. At test time, you drop the encoder and set *z* = 0—ultra-fast (one forward pass), though it can still drift toward the mean under heavy multimodality:

<div class="math-block">
  <i>L</i><sub>ACT</sub> = <i>L</i><sub>1</sub>(<i>a</i>, <i>â</i>) + <i>β</i> · <i>D</i><sub>KL</sub>(<i>q</i><sub>ϕ</sub>(<i>z</i> | <i>a</i>, <i>s</i>) ‖ 𝒩(0, <i>I</i>))
</div>

*In plain English:* reconstruct the demo trajectory accurately (first term) while keeping the style code *z* close to a standard Gaussian so *z* = 0 stays meaningful at test time (second term).

- **Multi-step denoising (`Diffusion Policy` [@chi2023diffusion]):** Corrupts a 16-step action chunk with a multi-step Gaussian noise schedule [@ho2020ddpm] and trains a <span data-term="film">FiLM</span>-conditioned [@perez2018film] <span data-term="unet-1d">1D U-Net</span> [@ronneberger2015unet] to predict the added noise *ε*<sub>*θ*</sub>. At test time, fast <span data-term="ddpm-ddim">DDIM</span> sampling [@song2021ddim] commits each random seed to one sharp mode (left *or* right), though curved paths usually need more steps or careful scheduler tuning than straight flows.
- **Straight-line denoising (`SmolVLA`, `π₀.₅`, and `X-VLA`):** <span data-term="flow-matching">Conditional flow matching</span> [@lipman2023flow, @liu2023rectified, @lipman2024guide] swaps curved diffusion schedules for a **straight line** between a clean chunk *a* (*t* = 0) and random Gaussian noise *ε* (*t* = 1):

<div class="math-block">
  <i>x</i><sub><i>t</i></sub> = <i>t</i> · <i>ε</i> + (1 − <i>t</i>) · <i>a</i>, &nbsp;&nbsp; <i>u</i><sub><i>t</i></sub> = <i>ε</i> − <i>a</i>, &nbsp;&nbsp; <i>L</i><sub>FM</sub> = 𝔼<sub><i>t</i>, <i>ε</i></sub> [ ‖ <i>v</i><sub>θ</sub>(<i>x</i><sub><i>t</i></sub>, <i>t</i> | <i>o</i>, <i>l</i>) − <i>u</i><sub><i>t</i></sub> ‖<sup>2</sup> ]
</div>

*In plain English:* pick a point *x*<sub>*t*</sub> on the straight line from noise to the real action, and train the network with plain MSE to predict the arrow *u*<sub>*t*</sub> pointing along that line. Because straight paths barely bend, **10 small <span data-term="euler-step">Euler steps</span>** suffice for smooth 50-step chunks in `SmolVLA` and `π₀.₅` (hover <span data-term="flow-why-10">why 10 instead of 1</span>). `X-VLA` follows the exact same line, but predicts the **clean target action *â*<sub>0</sub> directly** at each step rather than the velocity arrow—a <span data-term="flow-marginal">closely equivalent choice</span>.

Finally, **executing multiple actions per chunk (`n_action_steps`)** is what makes VLM-scale policies feel fast on a laptop. On an Apple M4 Pro, generating one full `SmolVLA` chunk takes ~184 ms (5.4 Hz if replanning every step), and `X-VLA` takes ~524 ms (~1.9 Hz). Playing back **10** (`SmolVLA`) or **30** (`X-VLA`) actions open-loop before re-querying the VLM lifts effective throughput to **~55–57 Hz**—at the price of a longer blind window if an object slips mid-grasp (try Tab B in Figure 5 above).

## 5. Beyond Our Benchmark: The Wider VLA Landscape

Our five policies sit along the compact-to-medium flow-matching continuum plus non-VLA controls. Three neighboring directions round out the wider 2025–2026 VLA landscape:

- **Discrete &amp; parallel-token VLAs (`RT-2` [@brohan2023rt2], `OpenVLA` [@kim2024openvla], `π₀-FAST` [@pertsch2025fast], `OpenVLA-OFT` [@kim2025oft]):** Early 256-bin tokenization proved web VLMs transfer to robots, then split into two branches: <span data-term="fast">FAST</span> (frequency-compressed discrete tokens used to supervise VLM representations cleanly) and <span data-term="oft-l1">OpenVLA-OFT</span> (parallel continuous chunk decoding for ~26× faster fine-tuned inference).
- **Asynchronous dual-system humanoid stacks (`NVIDIA GR00T N1.x` [@nvidia2025groot], `Figure Helix` [@figure2025helix], `Gemini Robotics` [@gemini2025robotics]):** Production humanoids run <span data-term="system1-system2">two speeds asynchronously</span> [@kahneman2011thinking]—a slow 2B–7B+ VLM (“System 2,” 5–10 Hz) for reasoning, and a tiny 80M–300M flow/diffusion controller (“System 1,” 50–200 Hz). Techniques like **<span data-term="rtc">Real-Time Action Chunking (RTC)</span>** [@black2025rtc] compute the next chunk while the current one finishes so inference delay causes zero pause. *(For an RL reader, this resembles [BlendRL](/blogs/blendrl-neurosymbolic-policy-blending/)’s split between slow logic and fast neural reflexes—with both halves kept neural.)*
- **Latent-action &amp; video world-model VLAs (`LAPA` [@ye2024lapa], `UniVLA` [@bu2025univla], `DreamGen` [@jang2025dreamgen]):** Robot teleoperation is expensive, while unlabeled human video is abundant. These <span data-term="world-model">methods</span> learn a compact vocabulary of *latent pseudo-actions* (for example via an <span data-term="vq-vae">inverse-dynamics VQ-VAE</span> [@vandenoord2017vqvae]) or predict future video frames directly, then map those latent movements onto a real robot using far fewer paired demos.

## 6. From Design Choices to Stress-Tests (Part 3)

Architecture diagrams only tell half the story—what matters for safe robot control is **how these design bets hold up under stress**. Does squeezing each camera down to 64 tokens (`SmolVLA`) hurt spatial precision or language understanding compared to Florence-2 (`X-VLA`)? Does sending wrist cameras around the text encoder make the policy ignore verbal instructions when objects are recolored or cameras are masked? And on an unseen 4-DoF Sawyer arm with just 10–50 demos, do soft prompts and VLM priors actually beat a 52M `ACT` or 263M `Diffusion Policy` trained from scratch?

<div data-scientific-chart="small-vla-bridge"></div>

In [**Part 3: Auditing small VLAs for shortcuts and hidden brittleness**](/blogs/small-vla-bench/), we put all five architectures—plus twin de-confounding controls—through that unified `small-vla-bench` gauntlet on <span data-term="libero">LIBERO</span> [@liu2023libero] and <span data-term="metaworld">Meta-World</span> [@yu2020metaworld], with 95% <span data-term="wilson-bootstrap">Wilson &amp; paired bootstrap confidence intervals</span>, 18 counterfactual probes, five causal de-confounding controls, chunk-horizon sweeps, and multi-seed adaptation curves, all reproducible locally on Apple Silicon.
