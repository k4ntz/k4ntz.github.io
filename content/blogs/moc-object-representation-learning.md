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
  <strong>Note on Pure-JAX / JAXAtari-15 Reproduction:</strong> To inspect live unsupervised bounding-box detections, 2D PCA latent clusters, and zero-shot concept-bottleneck RL rollouts natively in JAX/Flax, Figure 1 and the three research questions (Q1–Q3) below are reproduced from scratch on <a href="/blogs/jaxatari-high-throughput-arcade/">JAXAtari</a> across <strong>all 15 JAXAtari-15 base environments</strong> (<strong>Asteroids</strong>, <strong>Beamrider</strong>, <strong>Breakout</strong>, <strong>Enduro</strong>, <strong>Freeway</strong>, <strong>Frostbite</strong>, <strong>Gravitar</strong>, <strong>Kangaroo</strong>, <strong>Montezuma’s Revenge</strong>, <strong>Ms. Pacman</strong>, <strong>Phoenix*</strong> [Carnival eq.], <strong>Pong</strong>, <strong>Seaquest</strong>, <strong>Skiing</strong>, <strong>Tennis</strong>) <em>plus</em> the 4 additional original MOC environments (<strong>Air Raid</strong>, <strong>Boxing</strong>, <strong>Riverraid</strong>, <strong>Space Invaders</strong>) — <strong>19 unique Atari environments</strong> (247 trained Flax models) with instant scope toggles in every chart. All exact original ECML/PKDD 2023 Atari-OCTA PyTorch results remain preserved verbatim in the <a href="#original-results">collapsed Appendix at the end of this post ↓</a>.
</div>

## Motivation & Problem

Decomposing visual scenes into discrete objects and their relations is the perceptual bedrock of interpretable neuro-symbolic agents such as **[SCoBots](/blogs/scobots-concept-bottlenecks/)**, **[NUDGE](/blogs/nudge-differentiable-logic-policies/)**, and **[BlendRL](/blogs/blendrl-neurosymbolic-policy-blending/)**. Yet unsupervised multi-object discovery architectures like **SPACE** and **Slot Attention** optimize strictly for pixel reconstruction, causing two interdependent failure modes when evaluated for real downstream reasoning on Atari environments: **Type I errors** (failing to detect small or fast-moving objects altogether — collapsing to `5.7%` mean F1 across **JAXAtari-15** and `7.2%` across all 19 games, with `0.0%` on Breakout, Freeway, Gravitar, Ms. Pacman, Phoenix, and Tennis) and **Type II errors** (producing tangled, pose-fragmented latent embeddings that fail low-shot semantic classification even when objects are localized). Drawing from human infant perception and the Gestalt law of continuity, **MOC (Motion and Object Continuity)** introduces a model-agnostic, self-supervised temporal training scheme that leverages consecutive video frames to solve both error types while leaving single-frame inference completely unchanged.

<div data-scientific-chart="moc-fig1"></div>

## Method

- **Model-Agnostic Temporal Supervision (Unchanged Single-Frame Inference):** Rather than inventing a custom video architecture, MOC wraps *any* existing object discovery model exposing positional latents `loc` (`z_pres`, `z_where` in **SPACE**; attention masks `α_l` in **Slot Attention**) and identity embeddings `enc` (`z_what` in **SPACE**; slot vectors `z_l` in **Slot Attention**). Temporal sequences (`T = 4` frames) are used **only during training** — at test time, the model runs identically on single frames. In our pure-JAX/Flax port (`SpaceMOC` & `SlotAttentionMOC`), Top-K sparse glimpse rendering preserves the full `16×16` spatial localization grid while cutting CPU training time by `>20×`.
- **Motion Supervision (`L^M`) — Tackling Type I Errors:** Moving foreground entities leave clean silhouettes across consecutive frames. Extracting unsupervised binary motion masks `α̂_t` via background-mode differencing and morphological contours yields pseudo-ground-truth locations `loĉ_t` (`84.9%` mean optical-flow F1 across JAXAtari-15; `86.0%` across all 19 games) that directly supervise `loc` (`z_pres`, `z_where`, `α` in SPACE — paired with a non-saturating pre-tanh BCE presence term so sparse-object games never suffer dead grid cells — and class-balanced Soft-Dice + BCE masks in Slot Attention) with zero human labels.
- **Contrastive Object Continuity Loss (`L^OC`) — Tackling Type II Errors:** Physical objects persist across adjacent frames without popping in and out of existence. For every active object `o^i_t` at frame `t`, MOC searches its local spatial neighborhood at frame `t + 1` and verifies agreement between the closest spatial match (`loc*`) and the highest cosine-similarity match (`enc*`). Matched pairs are pulled together (`−(β − 1) · cos`, `β = 5`) while distinct colliding local neighbors are pushed apart, organizing `z_what` into tight, pose-invariant semantic clusters without separating identical instances elsewhere on screen.
- **Scheduled Combined Objective & Native JAXAtari Ground Truth:** The total loss `L^MOC = L^B + (1 − λ_align) · L^M + λ_align · λ_OC · L^OC` schedules motion cooling so early updates lock onto object locations (`L^M`) before ramping up contrastive representation disentanglement (`L^OC`). Evaluation compares predicted boxes and embeddings directly against JAXAtari’s exact native `ObjectObservation` bounding boxes and class IDs (mirroring Atari-OCTA’s relevant-vs.-HUD filtering).

<div data-scientific-chart="moc-architecture"></div>

## Experimental Evaluation

We train and evaluate **SPACE**, **SPACE + MOC (w/o OC)** (motion-only ablation), and full **SPACE + MOC** across **3 random seeds**, alongside **Slot Attention (SLAT)** vs. **SLAT + MOC** across **2 random seeds** (**247 trained Flax models** in total) spanning all **15 JAXAtari-15 base environments** and all **8 original MOC environments** (**19 unique games**; every chart below defaults to **JAXAtari-15 (15)** and toggles cleanly to **Original MOC-8 (8)** or **All 19 Games**).

### Q1: Does MOC benefit object discovery?

Pure-JAX MOC rescues object discovery across every single game (**`15/15`** on JAXAtari-15, **`19/19`** overall): **SPACE + MOC** lifts JAXAtari-15 mean relevant F1 from **`5.7%` → `76.1%`** (`+70.3` pts; **`7.2%` → `78.7%`** across all 19 games and **`6.4%` → `85.3%`** on MOC-8), matching the motion-only ablation (`76.3%` on JAXAtari-15) and reaching **`98.2%`** on Montezuma’s Revenge, **`94.2%`** on Freeway, **`92.6%`** on Phoenix, **`85.9%`** on Frostbite, and **`82.2%`** on Enduro (while surpassing its own optical-flow teacher on Boxing `94.6% vs. 90.2%` and Space Invaders `92.8% vs. 92.0%`). **Slot Attention + MOC** climbs from **`1.4%` → `44.4%`** FG-ARI on JAXAtari-15 (`90.0%` Pong, `82.2%` Breakout, `80.3%` Kangaroo, `73.7%` Beamrider, `73.3%` Montezuma’s Revenge, `72.4%` Tennis). Convergence accelerates dramatically: vanilla SPACE reaches `F1 > 50%` on only **`1/15`** JAXAtari-15 games (Asteroids) within 450 steps, whereas **SPACE + MOC** solves **`14/15`** JAXAtari-15 games (`18/19` overall) in just **`113.7`** average gradient steps (`42` steps on Asteroids, `50` on Frostbite & Phoenix, `75` on Enduro & Montezuma’s Revenge).

<div data-scientific-chart="moc-q1"></div>

### Q2: Does MOC improve latent object representations?

Clustering the learned unsupervised `z_what` encodings with K-Means and measuring **Adjusted Mutual Information (AMI)** against ground-truth object classes confirms that contrastive Object Continuity resolves Type II latent clutter across the full benchmark: on **JAXAtari-15**, mean AMI jumps from **`10.2%`** (SPACE) → **`55.0%`** (`SPACE+MOC w/o OC`) → **`62.8%`** (**SPACE + MOC**, **`+7.7` pts** from `L^OC` alone; **`8.4% → 58.4% → 65.1%`** across all 19 games, and **`8/8`** wins on MOC-8), with dramatic gains on multi-class and pose-varying environments — **Kangaroo** (`31.3% → 89.4%`, `+58.1`), **Tennis** (`56.7% → 80.3%`, `+23.6`), **Ms. Pacman** (`12.0% → 29.8%`, `2.5×`), **Seaquest** (`51.9% → 62.4%`, `+10.5`), and **Phoenix** (`51.8% → 60.1%`, `+8.3`), while hitting **`100.0%`** on Enduro & Montezuma’s Revenge and **`97.9%`** on Breakout. **SLAT + MOC** likewise lifts JAXAtari-15 mean AMI from **`2.6%` → `34.2%`** (`100.0%` Kangaroo & Montezuma’s Revenge, `89.7%` Beamrider, `62.9%` Ms. Pacman). Inspect the **2D PCA Latent Clusters** tab below to compare real `z_what` projections side-by-side across all 19 games.

<div data-scientific-chart="moc-q2"></div>

### Q3: Does MOC improve representations for downstream reasoning tasks?

On **few-shot linear probing** (`RidgeClassifier` trained on `1`, `4`, `16`, or `64` labeled object encodings per class), **SPACE + MOC** reaches **`82.3%`** 1-shot accuracy on **JAXAtari-15** (`80.9%` across all 19 games) — **`3.4×`** vanilla SPACE (`24.6%`) and **`+5.6` pts** above motion-only `SPACE + MOC (w/o OC)` (`76.6%`, winning/matching on `13/15` JAXAtari-15 games) — climbing monotonically to **`88.9%`** (4-shot), **`93.4%`** (16-shot), and **`95.3%`** (64-shot), with **Nearest-Cluster accuracy** rising from `33.8% → 82.7% → 87.6%` (`+4.9` pts from `L^OC`; `SLAT + MOC` jumps from `4.4% → 48.7%` at 1-shot and `5.2% → 57.6%` at 16-shot). Finally, we expand the paper’s 2-game downstream concept-bottleneck RL benchmark by **`7.5×`** to **15 Atari environments** — **12/15 JAXAtari-15 games** (**Asteroids**, **Beamrider**, **Breakout**, **Enduro**, **Freeway**, **Frostbite**, **Gravitar**, **Kangaroo**, **Ms. Pacman**, **Phoenix***, **Pong**, **Seaquest**) plus **3 extra MOC-8 games** (**Air Raid**, **Boxing**, **Riverraid**), omitting only the 4 environments where an unshaped 2D `(x, y)` coordinate MLP cannot beat random play (Montezuma’s Revenge sparse key-room exploration, Skiing hidden skier orientation & delayed gate penalties, Tennis 3D ball height, and Space Invaders bunker pixel gaps). Training 3-seed unshaped MLP PPO policies on exact ground-truth coordinates (`Info*`) and swapping in raw-pixel detections + 16-shot labels **zero-shot** across 15 unmodified episodes per backend shows **SPACE + MOC** outperforming vanilla SPACE on **`13/15`** games (`10/12` JAXAtari-15) and beating motion-only `w/o OC` on **`10/15`** games (`8/12` JAXAtari-15) — matching or surpassing the oracle on **Enduro** (`+47.3` vs. `+42.3` oracle; SPACE `0.0`), **Boxing** (`+95.0` vs. `+96.3`; SPACE `−12.7`), **Phoenix*** (`+1,101` vs. `+1,085`; SPACE `+289`), and **Riverraid** (`+1,807` vs. `+1,619`; `+513` above `w/o OC`), while achieving **`+575`** avg / **`+812`** best on **Seaquest** (`2.7×` SPACE, `+145` above `w/o OC`), **`+333`** avg / **`+1,000`** best on **Kangaroo** (`2.5×` `w/o OC`, vs. `0.0` SPACE), **`+13.0`** avg / **`+20.0`** best on **Pong** (vs. `−21.0` SPACE), **`4.0×–5.0×`** SPACE on **Frostbite** (`+124` / `+153` `w/o OC` vs. `+31`), and **`+11.7` / `+18.3`** on **Breakout** (vs. `0.0` SPACE).

<div data-scientific-chart="moc-q3"></div>

## Conclusion

Reconstruction alone is not enough to produce object representations suited for reasoning and control. Reproducing MOC end-to-end in pure JAX/Flax across **all 15 JAXAtari-15 base environments** and all **8 original MOC environments** (**19 unique games**, 247 trained models) confirms both core physical priors from the ECML/PKDD 2023 paper at broad Atari scale: **objects move** (`L^M`, lifting JAXAtari-15 SPACE F1 `5.7% → 76.1%` with `15/15` wins and Slot Attention FG-ARI `1.4% → 44.4%` in `~114` steps) and **objects persist continuously through time** (`L^OC`, lifting JAXAtari-15 K-Means AMI `55.0% → 62.8%`, 1-shot probing `76.6% → 82.3%`, and Nearest-Cluster accuracy `82.7% → 87.6%`), unlocking strong zero-shot object-centric RL directly from raw pixels across **15 Atari environments** (`12/15` JAXAtari-15; beating vanilla SPACE `13/15` and motion-only `w/o OC` `10/15`, including oracle-matching returns on Enduro, Boxing, Phoenix, and Riverraid, plus major gains on Seaquest, Kangaroo, Pong, Frostbite, Breakout, Gravitar, and Air Raid). The complete original ECML/PKDD 2023 PyTorch / Atari-OCTA paper results can be expanded in the Appendix below.

## Read the Paper

- **Paper (arXiv):** [Boosting Object Representation Learning via Motion and Object Continuity (arXiv:2211.09771)](https://arxiv.org/abs/2211.09771)
- **PDF:** [arxiv.org/pdf/2211.09771](https://arxiv.org/pdf/2211.09771)
- **Original PyTorch Code & Atari-OCTA Dataset:** [github.com/k4ntz/MOC](https://github.com/k4ntz/MOC)
- **Pure-JAX / JAXAtari Reproduction Code:** [github.com/k4ntz/JAXtari · scripts/moc_jax](https://github.com/k4ntz/JAXtari/tree/feat/animation-exporter/scripts/moc_jax)

<div data-scientific-chart="moc-original-appendix"></div>
