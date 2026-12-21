---
title: "Fixing unsupervised object discovery with motion continuity for aligned RL"
date: "09/18/2023"
category: "Paper Summaries"
tags: ["Paper Summaries", "Object-Centric RL", "Explainable RL", "Deep RL", "JAX"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/moc-object-representation-learning.jpg"
description: "Unsupervised object detectors routinely miss small moving Atari objects and tangle latent identities, crippling downstream aligned RL—adding self-supervised motion and continuity priors rescues both across 19 games."
citePaper: "delfosse2023moc"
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

<div class="paper-tldr">
  <div class="paper-tldr-header">At a Glance · Key Takeaways</div>
  <ul class="paper-tldr-list">
    <li><span class="paper-tldr-key">The Perception Bottleneck</span><span>Reconstruction-only object detectors (SPACE, Slot Attention) miss small moving Atari objects (7.2% F1 across 19 games) and tangle latent embeddings—breaking downstream aligned RL.</span></li>
    <li><span class="paper-tldr-key">Self-Supervised Fix</span><span>MOC leverages consecutive training frames via unsupervised optical-flow motion priors and local temporal object continuity while keeping single-frame inference unchanged.</span></li>
    <li><span class="paper-tldr-key">Pure-JAX Results</span><span>Rescues object detection on 19/19 games (7.2% → 78.7% SPACE F1), lifts 1-shot probing 3.6× (22.6% → 80.9%), and beats vanilla SPACE on 14/19 zero-shot object-centric RL games (15/15 JAXAtari-15 + 8/8 MOC-8).</span></li>
  </ul>
</div>

<div class="nudge-repro-note">
  <strong>Note on Pure-JAX / JAXAtari-15 Reproduction:</strong> To inspect live unsupervised bounding-box detections, 2D PCA latent clusters, and zero-shot concept-bottleneck RL rollouts natively in JAX/Flax, Figure 1 and the three research questions (Q1–Q3) below are reproduced from scratch on <a href="/blogs/jaxatari-high-throughput-arcade/">JAXAtari</a> across <strong>all 15 JAXAtari-15 base environments</strong> (<strong>Asteroids</strong>, <strong>Beamrider</strong>, <strong>Breakout</strong>, <strong>Enduro</strong>, <strong>Freeway</strong>, <strong>Frostbite</strong>, <strong>Gravitar</strong>, <strong>Kangaroo</strong>, <strong>Montezuma’s Revenge</strong>, <strong>Ms. Pacman</strong>, <strong>Phoenix*</strong> [Carnival eq.], <strong>Pong</strong>, <strong>Seaquest</strong>, <strong>Skiing</strong>, <strong>Tennis</strong>) <em>plus</em> the 4 additional original MOC environments (<strong>Air Raid</strong>, <strong>Boxing</strong>, <strong>Riverraid</strong>, <strong>Space Invaders</strong>) — <strong>19 unique Atari environments</strong> (247 trained Flax models) with instant scope toggles in every chart. All exact original ECML/PKDD 2023 Atari-OCTA PyTorch results remain preserved verbatim in the <a href="#original-results">collapsed Appendix at the end of this post ↓</a>.
</div>

## Motivation & Problem

Decomposing visual scenes into discrete objects and their relations is the perceptual bedrock of interpretable neuro-symbolic agents such as **[SCoBots](/blogs/scobots-concept-bottlenecks/)** [@delfosse2024scobots], **[NUDGE](/blogs/nudge-differentiable-logic-policies/)** [@delfosse2023nudge], and **[BlendRL](/blogs/blendrl-neurosymbolic-policy-blending/)** [@shindo2025blendrl]. Yet unsupervised multi-object discovery architectures like **SPACE** [@lin2020space] and **Slot Attention** [@locatello2020slot] optimize strictly for pixel reconstruction, causing two interdependent failure modes when evaluated for real downstream reasoning on Atari environments: **Type I errors** (failing to detect small or fast-moving objects altogether — collapsing to `5.7%` mean F1 across **JAXAtari-15** [@delfosse2026jaxatari] and `7.2%` across all 19 games, with `0.0%` on Breakout, Freeway, Gravitar, Ms. Pacman, Phoenix, and Tennis) and **Type II errors** (producing tangled, pose-fragmented latent embeddings that fail low-shot semantic classification even when objects are localized). Drawing from human infant perception and the Gestalt law of continuity, **MOC (Motion and Object Continuity)** introduces a model-agnostic, self-supervised temporal training scheme that leverages consecutive video frames to solve both error types while leaving single-frame inference completely unchanged.

<div data-scientific-chart="moc-fig1"></div>

## Method

- **Model-Agnostic Temporal Supervision (Unchanged Single-Frame Inference):** Rather than inventing a custom video architecture, MOC wraps *any* existing object discovery model exposing positional latents <span class="math-sym">loc</span> (<span class="math-sym"><i>z</i><sub>pres</sub></span>, <span class="math-sym"><i>z</i><sub>where</sub></span> in **SPACE**; attention masks <span class="math-sym"><i>α</i><sub><i>l</i></sub></span> in **Slot Attention**) and identity embeddings <span class="math-sym">enc</span> (<span class="math-sym"><i>z</i><sub>what</sub></span> in **SPACE**; slot vectors <span class="math-sym"><i>z</i><sub><i>l</i></sub></span> in **Slot Attention**). Temporal sequences (<span class="math-sym"><i>T</i> = 4</span> frames) are used **only during training** — at test time, the model runs identically on single frames. In our pure-JAX/Flax port (`SpaceMOC` &amp; `SlotAttentionMOC`), Top-K sparse glimpse rendering preserves the full `16×16` spatial localization grid while cutting CPU training time by `>20×`.
- **Motion Supervision (<span class="math-sym"><i>L</i><sup>M</sup></span>) — Tackling Type I Errors:** Moving foreground entities leave clean silhouettes across consecutive frames. Extracting unsupervised binary motion masks <span class="math-sym"><i>α̂</i><sub><i>t</i></sub></span> via background-mode differencing and morphological contours yields pseudo-ground-truth locations <span class="math-sym">loĉ<sub><i>t</i></sub></span> (`86.0%` mean optical-flow F1 across all 19 environments; `84.9%` on JAXAtari-15) that directly supervise <span class="math-sym">loc</span> (<span class="math-sym"><i>z</i><sub>pres</sub></span>, <span class="math-sym"><i>z</i><sub>where</sub></span>, <span class="math-sym"><i>α</i></span> in SPACE — paired with a non-saturating pre-tanh BCE presence term so sparse-object games never suffer dead grid cells — and class-balanced Soft-Dice + BCE masks in Slot Attention) with zero human labels.
- **Contrastive Object Continuity Loss (<span class="math-sym"><i>L</i><sup>OC</sup></span>) — Tackling Type II Errors:** Physical objects persist across adjacent frames without popping in and out of existence. For every active object <span class="math-sym"><i>o</i><span class="math-subsup"><span><i>i</i></span><span><i>t</i></span></span></span> at frame <span class="math-sym"><i>t</i></span>, MOC searches its local spatial neighborhood at frame <span class="math-sym"><i>t</i> + 1</span> and verifies agreement between the closest spatial match (<span class="math-sym">loc<sup>&lowast;</sup></span>) and the highest cosine-similarity match (<span class="math-sym">enc<sup>&lowast;</sup></span>). Matched pairs are pulled together (<span class="math-sym">−(<i>β</i> − 1) · cos</span>, <span class="math-sym"><i>β</i> = 5</span>) while distinct colliding local neighbors are pushed apart, organizing <span class="math-sym"><i>z</i><sub>what</sub></span> into tight, pose-invariant semantic clusters without separating identical instances elsewhere on screen.
- **Scheduled Combined Objective & Native JAXAtari Ground Truth:** The total loss <span class="math-sym"><i>L</i><sup>MOC</sup> = <i>L</i><sup>B</sup> + (1 − <i>λ</i><sub>align</sub>) · <i>L</i><sup>M</sup> + <i>λ</i><sub>align</sub> · <i>λ</i><sub>OC</sub> · <i>L</i><sup>OC</sup></span> schedules motion cooling so early updates lock onto object locations (<span class="math-sym"><i>L</i><sup>M</sup></span>) before ramping up contrastive representation disentanglement (<span class="math-sym"><i>L</i><sup>OC</sup></span>). Evaluation compares predicted boxes and embeddings directly against JAXAtari’s exact native `ObjectObservation` bounding boxes and class IDs (mirroring Atari-OCTA’s relevant-vs.-HUD filtering).

<div data-scientific-chart="moc-architecture"></div>

## Experimental Evaluation

We train and evaluate **SPACE**, **SPACE + MOC (w/o OC)** (motion-only ablation), and full **SPACE + MOC** across **3 random seeds**, alongside **Slot Attention (SLAT)** vs. **SLAT + MOC** across **2 random seeds** (**247 trained Flax models** in total) spanning all **15 JAXAtari-15 base environments** and all **8 original MOC environments** (**19 unique games**; every chart below defaults to **All 19 Games** and toggles cleanly to **JAXAtari-15 (15)** or **Original MOC-8 (8)**).

### Q1: Does MOC benefit object discovery?

Pure-JAX MOC rescues object discovery across every single game (**`19/19`** overall, **`15/15`** on JAXAtari-15): **SPACE + MOC** lifts 19-game mean relevant F1 from **`7.2%` → `78.7%`** (`+71.5` pts; **`5.7%` → `76.1%`** on JAXAtari-15 and **`6.4%` → `85.3%`** on MOC-8), matching the motion-only ablation (`78.9%` overall) and reaching **`98.2%`** on Montezuma’s Revenge, **`94.6%`** on Boxing, **`94.2%`** on Freeway, **`92.8%`** on Space Invaders, and **`92.6%`** on Phoenix (surpassing its own optical-flow teacher on Boxing `94.6% vs. 90.2%` and Space Invaders `92.8% vs. 92.0%`). **Slot Attention + MOC** climbs from **`1.2%` → `43.8%`** FG-ARI overall (`1.4% → 44.4%` on JAXAtari-15; peaking at `90.0%` Pong, `82.2%` Breakout, `80.3%` Kangaroo, `78.3%` Air Raid, `73.7%` Beamrider, `73.3%` Montezuma’s Revenge, and `72.4%` Tennis). Convergence accelerates dramatically: vanilla SPACE reaches `F1 > 50%` on only **`1/19`** games (Asteroids) within 450 steps, whereas **SPACE + MOC** solves **`18/19`** games (`14/15` JAXAtari-15) in just **`106.9`** average gradient steps (`25` steps on Space Invaders, `42` on Asteroids, `50` on Frostbite &amp; Phoenix, `75` on Air Raid, Enduro &amp; Montezuma’s Revenge).

<div data-scientific-chart="moc-q1"></div>

### Q2: Does MOC improve latent object representations?

Clustering the learned unsupervised <span class="math-sym"><i>z</i><sub>what</sub></span> encodings with K-Means and measuring **Adjusted Mutual Information (AMI)** [@vinh2010information] against ground-truth object classes confirms that contrastive Object Continuity (<span class="math-sym"><i>L</i><sup>OC</sup></span>) resolves Type II latent clutter across the full 19-game benchmark: mean AMI jumps from **`8.4%`** (SPACE) → **`58.4%`** (`SPACE+MOC w/o OC`) → **`65.1%`** (**SPACE + MOC**, **`+6.7` pts** from <span class="math-sym"><i>L</i><sup>OC</sup></span> alone; **`10.2% → 55.0% → 62.8%`** on JAXAtari-15 and **`8/8`** wins on MOC-8), with dramatic gains on multi-class and pose-varying environments — **Kangaroo** (`31.3% → 89.4%`, `+58.1`), **Tennis** (`56.7% → 80.3%`, `+23.6`), **Ms. Pacman** (`12.0% → 29.8%`, `2.5×`), **Seaquest** (`51.9% → 62.4%`, `+10.5`), **Phoenix** (`51.8% → 60.1%`, `+8.3`), and **Space Invaders** (`61.4% → 68.1%`, `+6.7`), while hitting **`100.0%`** on Enduro &amp; Montezuma’s Revenge and **`97.9%`** on Breakout. **SLAT + MOC** likewise lifts 19-game mean AMI from **`2.1%` → `37.0%`** (`100.0%` Kangaroo &amp; Montezuma’s Revenge, `89.7%` Beamrider, `62.9%` Ms. Pacman). Inspect the **2D PCA Latent Clusters** tab below to compare real <span class="math-sym"><i>z</i><sub>what</sub></span> projections side-by-side across all 19 games.

<div data-scientific-chart="moc-q2"></div>

### Q3: Does MOC improve representations for downstream reasoning tasks?

On **few-shot linear probing** (`RidgeClassifier` trained on `1`, `4`, `16`, or `64` labeled object encodings per class), **SPACE + MOC** reaches **`80.9%`** 1-shot accuracy across all 19 games (`82.3%` on JAXAtari-15) — **`3.6×`** vanilla SPACE (`22.6%`) and **`+5.4` pts** above motion-only `SPACE + MOC (w/o OC)` (`75.5%`, winning/matching on `16/19` games) — climbing monotonically to **`88.6%`** (4-shot), **`93.5%`** (16-shot), and **`95.5%`** (64-shot), with **Nearest-Cluster accuracy** rising from `32.7% → 83.0% → 87.5%` (`+4.5` pts from <span class="math-sym"><i>L</i><sup>OC</sup></span>; `SLAT + MOC` jumps from `7.6% → 53.3%` at 1-shot and `8.7% → 64.6%` at 16-shot). Finally, we expand the paper’s 2-game downstream concept-bottleneck RL benchmark by **`9.5×`** to **all 19 Atari environments** — **15/15 JAXAtari-15** and **8/8 original MOC-8** with zero omissions. Training 3-seed MLP PPO [@schulman2017ppo] policies on exact ground-truth coordinates (`Info*`) and swapping in raw-pixel detections + 16-shot labels **zero-shot** across 15 unmodified episodes per backend shows **SPACE + MOC** outperforming vanilla SPACE on **`14/19`** games (`11/15` JAXAtari-15, `6/8` MOC-8; `15/19` win-or-tie) and beating motion-only `w/o OC` on **`11/19`** games (`8/15` JAXAtari-15, `6/8` MOC-8) — matching or surpassing the oracle on **Enduro** (`+47.3` vs. `+42.3` oracle; SPACE `0.0`), **Boxing** (`+95.0` vs. `+96.3`; SPACE `−12.7`), **Phoenix*** (`+1,101` vs. `+1,085`; SPACE `+289`), **Riverraid** (`+1,807` vs. `+1,619`; `+513` above `w/o OC`), and **Skiing** (`−6,667` exact oracle match vs. SPACE `−7,538`), while achieving **`+575`** avg / **`+812`** best on **Seaquest** (`2.7×` SPACE, `+145` above `w/o OC`), **`+333`** avg / **`+1,000`** best on **Kangaroo** (`2.5×` `w/o OC`, vs. `0.0` SPACE), **`+13.0`** avg / **`+20.0`** best on **Pong** (vs. `−21.0` SPACE), **`4.0×–5.0×`** SPACE on **Frostbite** (`+124` / `+153` `w/o OC` vs. `+31`), and **`+11.7` / `+18.3`** on **Breakout** (vs. `0.0` SPACE). Reporting all 19/19 games also transparently exposes where a 2D `(x, y)` coordinate MLP alone saturates (Space Invaders bunker pixel geometry, Tennis 3D ball elevation, and Montezuma’s sparse key room, despite `89.8%–100.0%` 16-shot MOC label accuracy).

<div data-scientific-chart="moc-q3"></div>

## Conclusion

Reconstruction alone is not enough to produce object representations suited for reasoning and control. Reproducing MOC end-to-end in pure JAX/Flax across **all 15 JAXAtari-15 base environments** and all **8 original MOC environments** (**19 unique games**, 247 trained models) confirms both core physical priors from the ECML/PKDD 2023 paper at broad Atari scale: **objects move** (<span class="math-sym"><i>L</i><sup>M</sup></span>, lifting 19-game SPACE F1 `7.2% → 78.7%` with `19/19` wins and Slot Attention FG-ARI `1.2% → 43.8%` in `~107` steps) and **objects persist continuously through time** (<span class="math-sym"><i>L</i><sup>OC</sup></span>, lifting 19-game K-Means AMI `58.4% → 65.1%`, 1-shot probing `75.5% → 80.9%`, and Nearest-Cluster accuracy `83.0% → 87.5%`), unlocking strong zero-shot object-centric RL directly from raw pixels across **all 19 Atari environments** (`15/15` JAXAtari-15 + `8/8` MOC-8; beating vanilla SPACE `14/19` and motion-only `w/o OC` `11/19`, including oracle-matching returns on Enduro, Boxing, Phoenix, Riverraid, and Skiing, plus major gains on Seaquest, Kangaroo, Pong, Frostbite, Breakout, Gravitar, and Air Raid). The complete original ECML/PKDD 2023 PyTorch / Atari-OCTA paper results can be expanded in the Appendix below.

## Read the Paper

- **Paper (arXiv):** [Boosting Object Representation Learning via Motion and Object Continuity (arXiv:2211.09771)](https://arxiv.org/abs/2211.09771)
- **PDF:** [arxiv.org/pdf/2211.09771](https://arxiv.org/pdf/2211.09771)
- **Original PyTorch Code & Atari-OCTA Dataset:** [github.com/k4ntz/MOC](https://github.com/k4ntz/MOC)
- **Pure-JAX / JAXAtari Reproduction Code:** [github.com/k4ntz/JAXtari · scripts/moc_jax](https://github.com/k4ntz/JAXtari/tree/feat/animation-exporter/scripts/moc_jax)

<div data-scientific-chart="moc-original-appendix"></div>
