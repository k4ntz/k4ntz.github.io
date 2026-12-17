---
title: "MOC: Boosting Object Representation Learning via Motion and Object Continuity"
date: "09/18/2023"
category: "Paper Summaries"
tags: ["Paper Summaries", "Object-Centric RL", "Unsupervised Object Discovery", "Slot Attention", "SPACE", "JAXAtari", "ECML/PKDD 2023"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/moc-object-representation-learning.jpg"
description: "Summary and pure-JAX / JAXAtari reproduction of MOC (ECML/PKDD 2023): a model-agnostic self-supervised training scheme using unsupervised motion priors and contrastive object continuity to fix Type I detection failures and Type II representation clutter for object-centric RL."
---

<div class="paper-callout">
  <div class="paper-callout-label">ECML / PKDD 2023 · Paper Summary &amp; Pure-JAX Reproduction</div>
  <div class="paper-callout-title">Boosting Object Representation Learning via Motion and Object Continuity</div>
  <div class="paper-callout-authors"><strong>Quentin Delfosse*</strong>, Wolfgang Stammer*, Thomas Rothenbächer, Dwarak Vittal &amp; Kristian Kersting · <em>European Conference on Machine Learning &amp; Principles and Practice of Knowledge Discovery in Databases (ECML/PKDD 2023)</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2211.09771" target="_blank" rel="noopener noreferrer">arXiv Paper (2211.09771) ↗</a>
    <a href="https://arxiv.org/pdf/2211.09771" target="_blank" rel="noopener noreferrer">PDF ↗</a>
    <a href="https://github.com/k4ntz/MOC" target="_blank" rel="noopener noreferrer">GitHub &amp; Atari-OCTA ↗</a>
    <a href="https://github.com/k4ntz/JAXtari/tree/feat/animation-exporter/scripts/moc_jax" target="_blank" rel="noopener noreferrer">Pure-JAX Reproduction Code ↗</a>
  </div>
</div>

<div class="nudge-repro-note">
  <strong>Note on Pure-JAX / JAXAtari Reproduction:</strong> To inspect live unsupervised bounding-box detections, 2D PCA latent clusters, and zero-shot concept-bottleneck RL rollouts natively in JAX/Flax, Figure 1 and the three research questions (Q1–Q3) below are reproduced from scratch on <a href="/blogs/jaxatari-high-throughput-arcade/">JAXAtari</a> across <strong>7 exact MOC games</strong> (<strong>Air Raid</strong>, <strong>Boxing</strong>, <strong>Ms. Pacman</strong>, <strong>Pong</strong>, <strong>Riverraid</strong>, <strong>Space Invaders</strong>, <strong>Tennis</strong>) plus <strong>Phoenix</strong> as the fixed-screen vertical gallery-shooter equivalent for Carnival (not yet in JAXAtari). All exact original ECML/PKDD 2023 Atari-OCTA PyTorch results (including Carnival and 5-seed Dueling-DQN scores) remain preserved verbatim in the <a href="#original-results">collapsed Appendix at the end of this post ↓</a>.
</div>

## Motivation & Problem

Decomposing visual scenes into discrete objects and their relations is the perceptual bedrock of interpretable neuro-symbolic agents such as **[SCoBots](/blogs/scobots-concept-bottlenecks/)**, **[NUDGE](/blogs/nudge-differentiable-logic-policies/)**, and **[BlendRL](/blogs/blendrl-neurosymbolic-policy-blending/)**. Yet unsupervised multi-object discovery architectures like **SPACE** and **Slot Attention** optimize strictly for pixel reconstruction, causing two interdependent failure modes when evaluated for real downstream reasoning on Atari environments: **Type I errors** (failing to detect small or fast-moving objects altogether — collapsing to `6.4%` mean F1 on our JAXAtari suite, with `0.0%` on Ms. Pacman, Phoenix, and Tennis, and `0.8%` on Pong) and **Type II errors** (producing tangled, pose-fragmented latent embeddings that fail low-shot semantic classification even when objects are localized). Drawing from human infant perception and the Gestalt law of continuity, **MOC (Motion and Object Continuity)** introduces a model-agnostic, self-supervised temporal training scheme that leverages consecutive video frames to solve both error types while leaving single-frame inference completely unchanged.

<div data-scientific-chart="moc-fig1"></div>

## Method

- **Model-Agnostic Temporal Supervision (Unchanged Single-Frame Inference):** Rather than inventing a custom video architecture, MOC wraps *any* existing object discovery model exposing positional latents `loc` (`z_pres`, `z_where` in **SPACE**; attention masks `α_l` in **Slot Attention**) and identity embeddings `enc` (`z_what` in **SPACE**; slot vectors `z_l` in **Slot Attention**). Temporal sequences (`T = 4` frames) are used **only during training** — at test time, the model runs identically on single frames. In our pure-JAX/Flax port (`SpaceMOC` & `SlotAttentionMOC`), Top-K sparse glimpse rendering preserves the full `16×16` spatial localization grid while cutting CPU training time by `>20×`.
- **Motion Supervision (`L^M`) — Tackling Type I Errors:** Moving foreground entities leave clean silhouettes across consecutive frames. Extracting unsupervised binary motion masks `α̂_t` via background-mode differencing and morphological contours yields pseudo-ground-truth locations `loĉ_t` (`90.6%` mean optical-flow F1 across the 8 JAXAtari environments) that directly supervise `loc` (`z_pres`, `z_where`, `α` in SPACE; class-balanced Soft-Dice + BCE masks in Slot Attention) with zero human labels.
- **Contrastive Object Continuity Loss (`L^OC`) — Tackling Type II Errors:** Physical objects persist across adjacent frames without popping in and out of existence. For every active object `o^i_t` at frame `t`, MOC searches its local spatial neighborhood at frame `t + 1` and verifies agreement between the closest spatial match (`loc*`) and the highest cosine-similarity match (`enc*`). Matched pairs are pulled together (`−(β − 1) · cos`, `β = 5`) while distinct colliding local neighbors are pushed apart, organizing `z_what` into tight, pose-invariant semantic clusters without separating identical instances elsewhere on screen.
- **Scheduled Combined Objective & Native JAXAtari Ground Truth:** The total loss `L^MOC = L^B + (1 − λ_align) · L^M + λ_align · λ_OC · L^OC` schedules motion cooling so early updates lock onto object locations (`L^M`) before ramping up contrastive representation disentanglement (`L^OC`). Evaluation compares predicted boxes and embeddings directly against JAXAtari’s exact native `ObjectObservation` bounding boxes and class IDs (mirroring Atari-OCTA’s relevant-vs.-HUD filtering).

<div data-scientific-chart="moc-architecture"></div>

## Experimental Evaluation

We train and evaluate **SPACE**, **SPACE + MOC (w/o OC)** (motion-only ablation), and full **SPACE + MOC** across **3 random seeds**, alongside **Slot Attention (SLAT)** vs. **SLAT + MOC** across **2 random seeds** (104 trained Flax models in total) on all 8 JAXAtari environments (**Air Raid**, **Boxing**, **Phoenix** [*Carnival eq.*], **Ms. Pacman**, **Pong**, **Riverraid**, **Space Invaders**, **Tennis**).

### Q1: Does MOC benefit object discovery?

Pure-JAX MOC rescues object discovery across both architectures: **SPACE + MOC** lifts 8-game mean relevant F1 from **`6.4%` → `85.3%`** (`+78.9` pts), matching the motion-only ablation (`86.0%`) and even **surpassing its own noisy optical-flow teacher** on **Boxing** (`94.6%` vs. `90.2%`) and **Space Invaders** (`92.8%` vs. `92.0%`). **Slot Attention + MOC** climbs from **`−0.7%` → `49.7%`** foreground ARI (`90.0%` on Pong, `78.3%` on Air Raid, `72.4%` on Tennis). Convergence accelerates dramatically: vanilla SPACE reaches `F1 > 50%` on **`0/8`** games within 450 steps, whereas **SPACE + MOC** reaches `F1 > 50%` on all **`8/8`** games in just **`105.2`** average gradient steps (`25` steps on Space Invaders, `50` on Phoenix, `75` on Air Raid).

<div data-scientific-chart="moc-q1"></div>

### Q2: Does MOC improve latent object representations?

Clustering the learned unsupervised `z_what` encodings with K-Means and measuring **Adjusted Mutual Information (AMI)** against ground-truth object classes confirms that contrastive Object Continuity resolves Type II latent clutter across **every single game (`8/8` wins over motion-only w/o OC)**: mean AMI jumps from **`1.6%`** (SPACE) → **`60.8%`** (`SPACE+MOC w/o OC`) → **`68.9%`** (**SPACE + MOC**, **`+8.1` pts** from `L^OC` alone), with the sharpest gains on visually rich multi-class games — **Tennis** (`56.7% → 80.3%`, `+23.6`), **Ms. Pacman** (`12.0% → 29.8%`, `2.5×`), **Phoenix** (`51.8% → 60.1%`, `+8.3`), and **Space Invaders** (`61.4% → 68.1%`, `+6.7`). **SLAT + MOC** likewise lifts mean AMI from **`0.9%` → `39.5%`** (`62.9%` on Ms. Pacman, `56.9%` on Tennis, `56.4%` on Boxing). Inspect the **2D PCA Latent Clusters** tab below to compare real `z_what` projections side-by-side.

<div data-scientific-chart="moc-q2"></div>

### Q3: Does MOC improve representations for downstream reasoning tasks?

On **few-shot linear probing** (`RidgeClassifier` trained on `1`, `4`, `16`, or `64` labeled object encodings per class), **SPACE + MOC** reaches **`76.0%`** 1-shot accuracy — **`6.0×`** vanilla SPACE (`12.6%`) and **`+4.9` pts** above motion-only `SPACE + MOC (w/o OC)` (`71.1%`) — climbing monotonically to **`85.9%`** (4-shot), **`91.8%`** (16-shot), and **`94.0%`** (64-shot), with **Nearest-Cluster accuracy** rising from `23.3% → 80.4% → 84.0%` (`SLAT + MOC` jumps from `13.3% → 55.8%` at 1-shot and `15.5% → 73.7%` at 16-shot). Finally, we extend the paper’s 2-game downstream concept-bottleneck RL benchmark to **6 JAXAtari games** (**Air Raid**, **Boxing**, **Ms. Pacman**, **Phoenix**, **Pong**, and **Riverraid**; omitting Tennis and Space Invaders where a 2D coordinate-only MLP lacks 3D ball-height or barricade-gap state to beat random play). Training 3-seed MLP PPO policies on exact ground-truth coordinates (`Info*`) and swapping in raw-pixel unsupervised detections + 16-shot labels **zero-shot** across 15 unmodified episodes per backend shows **SPACE + MOC** outperforming vanilla SPACE on all **`6/6`** games and beating motion-only `w/o OC` on **`5/6`** — matching or exceeding the oracle on **Boxing** (`+95.0` vs. `+96.3` oracle; SPACE `−12.7`), **Phoenix** (`+1,101` vs. `+1,085` oracle; SPACE `+289`), and **Riverraid** (`+1,807` vs. `+1,619` oracle; `+513` above `w/o OC`), while achieving `9.8×` SPACE on **Air Raid** (`+2,370` vs. `+242`), `+13.0` avg / `+20.0` best on **Pong** (vs. SPACE `−21.0`), and `+403` on **Ms. Pacman** (vs. `+341` `w/o OC` and `+308` SPACE).

<div data-scientific-chart="moc-q3"></div>

## Conclusion

Reconstruction alone is not enough to produce object representations suited for reasoning and control. Reproducing MOC end-to-end in pure JAX/Flax across 8 **JAXAtari** environments confirms both core physical priors from the ECML/PKDD 2023 paper: **objects move** (`L^M`, lifting SPACE detection F1 `6.4% → 85.3%` and Slot Attention FG-ARI `−0.7% → 49.7%` in `~105` steps) and **objects persist continuously through time** (`L^OC`, improving K-Means AMI on `8/8` games `60.8% → 68.9%` and 1-shot classification `71.1% → 76.0%`), unlocking strong zero-shot object-centric RL directly from raw pixels across **6 Atari environments** (beating vanilla SPACE `6/6` and motion-only `w/o OC` `5/6`, including near- or full-oracle returns on Boxing `+95.0`, Phoenix `+1,101`, and Riverraid `+1,807`, plus `+13.0` avg / `+20.0` best on Pong and `9.8×` SPACE on Air Raid). The complete original ECML/PKDD 2023 PyTorch / Atari-OCTA paper results can be expanded in the Appendix below.

## Read the Paper

- **Paper (arXiv):** [Boosting Object Representation Learning via Motion and Object Continuity (arXiv:2211.09771)](https://arxiv.org/abs/2211.09771)
- **PDF:** [arxiv.org/pdf/2211.09771](https://arxiv.org/pdf/2211.09771)
- **Original PyTorch Code & Atari-OCTA Dataset:** [github.com/k4ntz/MOC](https://github.com/k4ntz/MOC)
- **Pure-JAX / JAXAtari Reproduction Code:** [github.com/k4ntz/JAXtari · scripts/moc_jax](https://github.com/k4ntz/JAXtari/tree/feat/animation-exporter/scripts/moc_jax)

<div data-scientific-chart="moc-original-appendix"></div>
