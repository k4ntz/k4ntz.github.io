---
title: "MOC: Boosting Object Representation Learning via Motion and Object Continuity"
date: "09/18/2023"
category: "Paper Summaries"
tags: ["Paper Summaries", "Object-Centric RL", "Unsupervised Object Discovery", "Slot Attention", "SPACE", "ECML/PKDD 2023"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/moc-object-representation-learning.jpg"
description: "Summary of MOC (ECML/PKDD 2023): a model-agnostic self-supervised training scheme using optical-flow motion priors and contrastive object continuity to fix Type I detection failures and Type II representation clutter for object-centric RL."
---

<div class="paper-callout">
  <div class="paper-callout-label">ECML / PKDD 2023 · Paper Summary</div>
  <div class="paper-callout-title">Boosting Object Representation Learning via Motion and Object Continuity</div>
  <div class="paper-callout-authors"><strong>Quentin Delfosse*</strong>, Wolfgang Stammer*, Thomas Rothenbächer, Dwarak Vittal &amp; Kristian Kersting · <em>European Conference on Machine Learning &amp; Principles and Practice of Knowledge Discovery in Databases (ECML/PKDD 2023)</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2211.09771" target="_blank" rel="noopener noreferrer">arXiv Paper (2211.09771) ↗</a>
    <a href="https://arxiv.org/pdf/2211.09771" target="_blank" rel="noopener noreferrer">PDF ↗</a>
    <a href="https://github.com/k4ntz/MOC" target="_blank" rel="noopener noreferrer">GitHub &amp; Atari-OCTA ↗</a>
  </div>
</div>

## Motivation & Problem

Decomposing visual scenes into discrete objects and their relations is the perceptual bedrock of interpretable neuro-symbolic agents such as **[SCoBots](/blogs/scobots-concept-bottlenecks/)**, **[NUDGE](/blogs/nudge-differentiable-logic-policies/)**, and **[BlendRL](/blogs/blendrl-neurosymbolic-policy-blending/)**. Yet unsupervised multi-object discovery architectures like **SPACE** and **Slot Attention** optimize strictly for pixel reconstruction, causing two interdependent failure modes when evaluated for real downstream reasoning on Atari environments: **Type I errors** (failing to detect small or fast-moving objects altogether — collapsing to `0.5%` F1 on Ms. Pacman, `0.2%` on Pong, and `0.0%` on Tennis) and **Type II errors** (producing tangled, class-unstructured latent embeddings even when detection succeeds — e.g., SPACE achieves `86.5%` F1 on Space Invaders yet `0.0%` 64-shot linear classification accuracy). Drawing from human infant perception and the Gestalt law of continuity, **MOC (Motion and Object Continuity)** introduces a model-agnostic, self-supervised temporal training scheme that leverages consecutive video frames to solve both error types while leaving single-frame inference completely unchanged.

<div data-scientific-chart="moc-fig1"></div>

## Method

- **Model-Agnostic Temporal Supervision (Unchanged Single-Frame Inference):** Rather than inventing a custom video architecture, MOC wraps *any* existing object discovery model exposing positional latents `loc` (`z_pres`, `z_where` in SPACE; attention masks `α_l` in Slot Attention) and identity embeddings `enc` (`z_what` in SPACE; slot vectors `z_l` in Slot Attention). Temporal sequences (`T = 4` frames) are used **only during training** — at test time, the model runs identically on single frames.
- **Motion Supervision (`L^M`) — Tackling Type I Errors:** Moving foreground entities leave clean silhouettes across consecutive frames. Extracting unsupervised binary motion masks `α̂_t` (via optical flow / background-mode differencing) yields pseudo-ground-truth locations `loĉ_t` that directly supervise `loc` (`z_pres` & `z_where` in SPACE, or attention masks `α_l` in Slot Attention) with zero human annotations.
- **Contrastive Object Continuity Loss (`L^OC`) — Tackling Type II Errors:** Physical objects persist across adjacent frames without popping in and out of existence. For every pair of detected objects `(o^i_t, o^j_{t+1})` across frames `t → t+1`, MOC checks whether `o^j_{t+1}` is simultaneously the **closest in space** (`loc*`) and **most similar in embedding** (`enc*`). Matching pairs are pulled together via cosine similarity (`λ_differ = −β = −5`), while all distinct pairs are pushed apart (`λ_differ = +1`), organizing the latent space into cleanly separable semantic clusters.
- **Scheduled Combined Objective & Atari-OCTA Benchmark:** The total loss `L^MOC = L^B + (1 − λ_align) · L^M + λ_align · λ_OC · L^OC` schedules `λ_align ∈ [0, 1]` so early iterations lock onto object locations (`L^M`) before ramping up contrastive representation disentanglement (`L^OC`). Alongside MOC, we release **Atari-OCTA** — an object-centric, temporally annotated benchmark across 8 Atari games with ground-truth bounding boxes, relevant-vs.-HUD tags, and class labels (extracted via OCAtari).

<div data-scientific-chart="moc-architecture"></div>

## Experimental Evaluation

We evaluate both **SPACE** and **Slot Attention (SLAT)** with and without MOC — plus an ablation removing Object Continuity (**SPACE + MOC w/o OC**) — across 5 random seeds (3 for SLAT) on 8 diverse Atari-OCTA environments (**Air Raid**, **Boxing**, **Carnival**, **Ms. Pacman**, **Pong**, **Riverraid**, **Space Invaders**, **Tennis**).

### Q1: Does MOC benefit object discovery?

Integrating MOC produces dramatic object detection gains across both architectures: **SPACE + MOC** raises average relevant F1 from **`39.2%` → `85.0%`** (rescuing Ms. Pacman `0.5% → 91.5%`, Pong `0.2% → 92.8%`, and Tennis `0.0% → 62.6%`) and even surpasses its own noisy optical-flow teacher on **Air Raid** (`91.5%` vs. `85.4%`) and **Riverraid** (`69.1%` vs. `63.9%`). **Slot Attention + MOC** jumps from **`5.0%` → `95.1%`** foreground ARI. Crucially, MOC also accelerates training by **more than `7×`**: vanilla SPACE reaches `F1 > 0.5` on only `5/8` games in `1,820` average steps (`∞` on 3 games), whereas **SPACE + MOC** reaches `F1 > 0.5` on all **`8/8`** games in just **`280`** average steps.

<div data-scientific-chart="moc-q1"></div>

### Q2: Does MOC improve latent object representations?

Clustering the learned unsupervised object embeddings with K-Means and comparing against ground-truth Atari-OCTA object classes via **Adjusted Mutual Information (AMI)** shows that MOC resolves Type II latent clutter across both models: mean AMI climbs from **`25.8%` → `70.0%`** for **SPACE + MOC** (reaching `93.0%` on Pong, `81.7%` on Boxing, `78.7%` on Ms. Pacman, and `77.2%` on Space Invaders) and from **`16.6%` → `37.1%`** for **SLAT + MOC** (`88.4%` on Pong, `77.9%` on Boxing, `56.1%` on Tennis).

<div data-scientific-chart="moc-q2"></div>

### Q3: Does MOC improve representations for downstream reasoning tasks?

On **few-shot linear probing** (ridge regression trained on just `1`, `4`, `16`, or `64` object encodings per class), **SPACE + MOC** achieves **`64.5%`** 1-shot accuracy — **`3.5×`** baseline SPACE (`18.6%`) and **`+16.6` percentage points** above motion-only `SPACE + MOC (w/o OC)` (`47.9%`), climbing to **`85.7%`** at 64 shots (`SLAT + MOC` likewise rises from `33.3% → 48.3%` at 1-shot and `49.8% → 71.7%` at 64-shot). Finally, plugging SPACE + MOC object coordinates and 16-shot class labels zero-shot into a **concept-bottleneck Dueling-DQN agent** lifts **Boxing** from `−3.5` (SPACE) to **`+8.4 ± 9.9`** average (**surpassing Human `4.3`**, best seed **`+21.9`**) and lifts **Pong** from SPACE’s dead `−21.0` to **`−11.0`** average / **`+4.8`** best seed — cleanly outperforming the motion-only ablation on both games.

<div data-scientific-chart="moc-q3"></div>

## Conclusion

Reconstruction alone is not enough to produce object representations suited for reasoning and control. By encoding two universal physical priors observable directly from unlabeled video — **objects move** (`L^M`) and **objects persist continuously through time** (`L^OC`) — MOC turns brittle object detectors into reliable, fast-converging, semantically structured perception modules for both SPACE and Slot Attention without changing their inference architecture, unlocking practical few-shot classification and object-centric reinforcement learning directly from pixels.

## Read the Paper

- **Paper (arXiv):** [Boosting Object Representation Learning via Motion and Object Continuity (arXiv:2211.09771)](https://arxiv.org/abs/2211.09771)
- **PDF:** [arxiv.org/pdf/2211.09771](https://arxiv.org/pdf/2211.09771)
- **Code & Atari-OCTA Dataset:** [github.com/k4ntz/MOC](https://github.com/k4ntz/MOC)
