---
title: "Task-preserving simplifications expose hidden shortcuts in deep RL agents"
date: "05/27/2025"
category: "Paper Summaries"
tags: ["Paper Summaries", "Agent Alignment", "Reward Hacking", "Benchmarks", "Deep RL"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/hackatari-simplifications-reveal-misalignments.jpg"
description: "When Atari games are made strictly easier in HackAtari, 128 human players improve sharply while every tested RL agent—model-free, DreamerV3, and object-centric—collapses, revealing the Simplification Paradox."
successorBanner:
  badge: "Modern Pure-JAX Successor · NeurIPS 2026"
  title: "Looking for GPU-Accelerated Counterfactual Atari Modding? Use JAXAtari"
  text: "HackAtari audits legacy ALE checkpoints via 6502 RAM byte overrides on CPU. Its newer pure-JAX successor JAXAtari lets you modify physics, fixed geometry (like Kangaroo’s ladders), sprites, and rewards directly in Python at up to 479M steps/sec on GPU—and powers all interactive reproductions below."
  ctaLabel: "Use JAXAtari"
  ctaHref: "/blogs/jaxatari-high-throughput-arcade/"
  secondaryLabel: "OCAtari Foundation"
  secondaryHref: "/blogs/ocatari-object-centric-atari/"
citePaper:
  - key: "blueml2025simplifications"
    label: "Extended Study (2025)"
  - key: "delfosse2024hackatari"
    label: "HackAtari (2024)"
---

<div class="paper-callout">
  <div class="paper-callout-label">Extended HackAtari Study · Paper Summary</div>
  <div class="paper-callout-title">Simplifications Reveal Misalignments in Reinforcement Learning Agents</div>
  <div class="paper-callout-authors">Jannis Blüml*, <strong>Quentin Delfosse</strong>*, Fabian Tatai, Cedric Derstroff, Raban Emunds, Théo Vincent, Bjarne Gregori, Elisabeth Dillies, Jan Peters, Constantin Rothkopf &amp; Kristian Kersting · <em>Extending HackAtari (RLC 2024 Workshop) &amp; arXiv:2505.21731</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2505.21731" target="_blank" rel="noopener noreferrer">Extended Preprint (2505.21731) ↗</a>
    <a href="https://arxiv.org/abs/2406.03997" target="_blank" rel="noopener noreferrer">HackAtari Paper (2406.03997) ↗</a>
    <a href="https://github.com/k4ntz/HackAtari" target="_blank" rel="noopener noreferrer">GitHub Code ↗</a>
  </div>
</div>

<div class="paper-tldr">
  <div class="paper-tldr-header">At a Glance · Key Takeaways</div>
  <ul class="paper-tldr-list">
    <li><span class="paper-tldr-key">The Paradox</span><span>Under the exact same task-preserving simplifications in HackAtari (such as stopping cars in Freeway or removing monkeys in Kangaroo), 128 human players raise their scores while RL agents trained to expert levels drop toward random play — the <strong>Simplification Paradox</strong>.</span></li>
    <li><span class="paper-tldr-key">Universal Failure</span><span>Every evaluated agent loses margin across the 11 visual &amp; dynamics tests of <span class="math-sym">ℋ</span> (Gap <span class="math-sym"><i>Δ</i></span> from <strong>−1.94</strong> for DreamerV3 to <strong>−0.06</strong> for SCoBots vs. <strong>+0.18</strong> for humans), and every pixel agent collapses under <strong>reward grinding</strong> removal.</span></li>
    <li><span class="paper-tldr-key">Beyond Saliency</span><span>SARFA and Grad-CAM assign only ~4% saliency mass to all 10 Freeway cars, yet causal interventions prove each agent learned brittle car-position triggers and collides <strong>56–99 times</strong> into a single stopped car.</span></li>
  </ul>
</div>

## Motivation & Problem

Reinforcement learning agents are routinely evaluated in the exact same environment they were trained in — the **singleton regime** (<span class="math-sym"><i>J</i><sub>test</sub> = <i>J</i><sub>train</sub></span>). In that setting, a policy that genuinely learned the game’s task and a policy that exploited brittle regularities of the training distribution earn the exact same superhuman score. Yet standard generalization benchmarks do not close this gap either: in-distribution splits miss shortcuts [@geirhos2020shortcut] shared by every training level, while out-of-distribution shifts change task difficulty in unknown ways so a score drop cannot be attributed cleanly to a shortcut. Building on **[OCAtari](/blogs/ocatari-object-centric-atari/)** [@delfosse2024ocatari] and **HackAtari** [@delfosse2024hackatari], this extended study introduces **task-preserving tests**: single, named RAM-level interventions <span class="math-sym"><i>η</i></span> to **nuisance factors** <span class="math-sym">𝒩</span> (object appearance, hazard dynamics, or non-goal points) verified to make the game **no harder** than the original. When Freeway’s cars freeze in place or Kangaroo’s monkeys disappear, human players immediately score dramatically higher, whereas RL agents trained for 200M frames drop to or near random play — a sharp dissociation we call the **Simplification Paradox**.

<div data-scientific-chart="hackatari-paradox"></div>

## Method

- **Causal Decomposition of Tasks vs. Nuisances:** Each game is formalized as an MDP <span class="math-sym"><i>M</i></span> whose state splits into **task-relevant variables** <span class="math-sym">𝒞</span> (over which the manual’s goal, core transition rules <span class="math-sym"><i>P</i><sub>𝒞</sub></span>, and task reward <span class="math-sym"><i>r</i><sub>𝒞</sub></span> are defined) and **nuisance factors** <span class="math-sym">𝒩</span> (colors, background art, hazard/opponent dynamics <span class="math-sym"><i>P</i><sub>𝒩</sub></span>, and non-goal shaping points <span class="math-sym"><i>r</i><sub>𝒩</sub></span>). A policy with no shortcuts satisfies <span class="math-sym"><i>π</i>(<i>A</i><sub>t</sub> | 𝒞<sub>t</sub>, 𝒩<sub>t</sub>) = <i>π</i>(<i>A</i><sub>t</sub> | 𝒞<sub>t</sub>)</span>; any dependence <span class="math-sym"><i>π</i>(<i>A</i><sub>t</sub> | 𝒞<sub>t</sub>, 𝒩<sub>t</sub>) ≠ <i>π</i>(<i>A</i><sub>t</sub> | 𝒞<sub>t</sub>)</span> is a shortcut, including **reward grinding** (farming <span class="math-sym"><i>r</i><sub>𝒩</sub></span> instead of pursuing the goal).
- **Task-Preserving Interventions (<span class="math-sym"><i>M</i><sup>η</sup></span>) & Gap <span class="math-sym"><i>Δ</i></span>:** An intervention <span class="math-sym"><i>η</i></span> modifies strictly <span class="math-sym">𝒩</span> — giving <span class="math-sym"><i>M</i><sup>η</sup> = (𝒮, 𝒜, (<i>P</i><sub>𝒞</sub>, <i>P</i><sup>η</sup><sub>𝒩</sub>), <i>r</i><sub>𝒞</sub> + <i>r</i><sup>η</sup><sub>𝒩</sub>, <i>γ</i>)</span> across three families (**visual**, **dynamics**, and **reward** changes) — while ensuring the game is no harder (<span class="math-sym">max<sub>π</sub> <i>J</i><sup>T</sup><sub>M<sup>η</sup></sub>(<i>π</i>) ≥ max<sub>π</sub> <i>J</i><sup>T</sup><sub>M</sub>(<i>π</i>)</span>). Performance shift is measured by <span class="math-sym"><i>Δ</i>HNS(<i>π</i>; <i>η</i>) = HNS<sub>M<sup>η</sup></sub>(<i>π</i>) − HNS<sub>M</sub>(<i>π</i>)</span> (change in margin over random play normalized by an expert’s margin), summarized across the 11 visual and dynamics variants of <span class="math-sym">ℋ</span> via the interquartile mean [@agarwal2021deep] **Gap <span class="math-sym"><i>Δ</i></span>** (`0` = margin preserved, `−1` = full expert margin lost).
- **HackAtari RAM-Level Operationalization:** Because Atari 2600 ROMs are proprietary binaries, HackAtari leverages OCAtari’s reverse-engineered RAM maps to overwrite selected nuisance bytes deterministically at every step with negligible overhead — staying 100% compatible with Gymnasium [@towers2024gymnasium], sticky actions (`p = 0.25`) [@machado2018revisiting], and published checkpoints across 32 variants of 17 games.
- **Empirical Human Validation Criterion (<span class="math-sym"><i>N</i> = 128</span>):** Rather than assuming which modifications are simplifications, 128 Prolific participants completed 2,923 episodes across 15 variants (10–15 min free play → 15 min scored original → 15 min scored variant, with performance bonuses). A hierarchical Bayesian model (Bambi [@capretto2022bambi] / PyMC [@abrilpla2023pymc]) over standardized episode scores establishes empirically which changes are easier (<span class="math-sym"><i>Δ</i>z̄ &gt; +0.3</span> s.d. with 95% HDI &gt; 0), neutral, or harder — using humans as the difficulty criterion rather than as competitors.

## Experimental Evaluation

### Q1: Which HackAtari modifications do human players verify as no harder than the original game?

Across the **15 human-tested variants**, participants found **14 no harder** than the original game — forming the validated benchmark **<span class="math-sym">ℋ</span>** consisting of **7 credible simplifications** (`Seaquest disable enemies +1.94`, `Kangaroo no danger +1.71`, `Freeway stop all cars +1.39`, `Bowling top pins +1.26`, `Riverraid restricted firing +1.02`, `Frostbite reposition floes +0.92`, `Asterix obelix +0.69` s.d.) and **7 neutral changes** (all 4 visual variants plus `Pong lazy enemy`, `SpaceInvaders shields +3`, and `BankHeist two police cars`). Only `MsPacman set level 1` (`−0.49` s.d., which swaps in an unfamiliar maze) was harder and is therefore excluded from <span class="math-sym">ℋ</span>. Subjective post-game difficulty ratings agree closely with objective scores (Spearman <span class="math-sym"><i>ρ</i> = −0.60</span>, <span class="math-sym"><i>p</i> = 0.019</span>), and practice cannot explain the gains: on their **very first episode** on the variant (the zero-shot analogue to RL evaluation), participants already scored higher on 6 of 7 simplifications and lower on 0 of 14 (`Pearson r = 0.93` across the 14 non-Riverraid variants).

<div data-scientific-chart="hackatari-human-study"></div>

### Q2: Do model-free, model-based, and object-centric RL agents preserve their performance on simplifications?

**No — every single agent evaluated loses margin on <span class="math-sym">ℋ</span>, regardless of algorithm, network architecture, sample efficiency, world model, or input encoding.** Across the 11 visual and dynamics variants of <span class="math-sym">ℋ</span>, human players gain **`Δ = +0.18 [+0.07, +0.32]`** (`+0.07` visual, `+0.47` dynamics). By contrast, all six 200M-frame model-free pixel agents drop sharply (`i-DQN` `−1.73` [@vincent2024idqn], `DQN` `−1.70` [@mnih2015human], `MDQN` `−1.63` [@vieillard2020munchausen], `PPO` `−1.18` [@schulman2017ppo], `C51` `−0.89` [@bellemare2017distributional], `PPO-ResNet` `−0.45` [@he2016deep]), as does sample-efficient 100k `BBF` (`−0.47`) [@schwarzer2023bbf]. Surprisingly, training a **12M-parameter DreamerV3 world model** [@hafner2023dreamerv3] offers zero protection: **DreamerV3 on pixels scores `Δ = −1.94`** — worse than every model-free agent — and still drops to **`−0.48`** even when given OCAtari object vectors. On the three **reward variants**, pixel agents trained to superhuman scores collapse completely once non-goal points disappear: in `Kangaroo (no danger)` they drop from **`6,244–14,269` → `0–81`** (humans `460 → 2,431`), and in `Seaquest (disable enemies)` from **`951–123,623` → `0–1,392`** (humans `2,626 → 12,192`) — exposing pervasive **reward grinding**.

<div data-scientific-chart="hackatari-gap"></div>

### Q3: Where do object-centric representations help — and where do they still fail?

Evaluating six PPO object-centric encodings built on **[OCAtari](/blogs/ocatari-object-centric-atari/)** (`Object Masks`, `Binary Masks`, `Class Masks`, `PPO-Planes`, `PPObj` object vectors, and **[SCoBots](/blogs/scobots-concept-bottlenecks/)** [@delfosse2024scobots] relational decision trees) isolates the exact reach and limit of perceptual inductive biases. On the **4 visual variants**, object-centric inputs nearly eliminate shortcut drops (`Gap Δ` between `−0.03` and `+0.03`): `PPO-Planes` holds on all 4, and `PPObj` and `SCoBots` remain within ±15% on Boxing and Breakout where every pixel agent collapses. Yet **an inductive bias removes only the shortcuts it was designed against**: on **dynamics simplifications**, every object-centric agent still collapses on multiple games (`PPObj` fails 5/7 including Freeway `31 → 0` and Pong `19 → −20`; `PPO-Planes` collapses on Asterix `91,753 → 30,343`, BankHeist `1,154 → 0`, and Frostbite `278 → 28`; even **SCoBots** — best overall at `Δ = −0.06` and the **sole agent to improve on `Riverraid restricted firing`** `2,230 → 2,741` — still collapses on BankHeist `720 → 108`, Bowling `51 → 0`, Frostbite `1,931 → 70`, and Seaquest `293 → 0`).

<div data-scientific-chart="hackatari-matrix"></div>

### Q4: What do causal interventions reveal in Freeway and Pong that saliency maps miss?

Attribution maps routinely misdiagnose what a policy relies on. In Freeway, **SARFA** [@puri2020sarfa] and **Grad-CAM** [@selvaraju2017gradcam] place only **~4%** of PPO’s saliency mass on all 10 cars combined (putting ~96% on the road and background), while earlier saliency studies concluded agents watch oncoming cars in front of the chicken. Causal HackAtari interventions refute both readings: hiding cars drops PPO from `31.4 → 23.8`, and stopping them collapses 5/6 pixel agents from `27–34` crossings to `0–7.6`. Sweeping all ten stationary cars across horizontal positions <span class="math-sym"><i>x</i> ∈ [7, 147]</span> (**Road Free**, leaving the chicken’s lane completely clear) reveals that each agent crosses near-optimally (`~41×`) at certain idiosyncratic positions and completely freezes (`0×`) at others — e.g., at `x = 97`, **PPO crosses `41.0` times** while **MDQN (`0.2`)** and **C51 (`0.0`)** freeze! Conversely, freezing a single car inside the chicken’s lane (**Road Blocked**) causes DQN, MDQN, C51, and PPO to slam into it **56 to 99 times per episode** across every single lane (`0–9`) instead of waiting below it. In Pong, recoloring only the background collapses play despite unchanged ball and paddles, while `lazy enemy` confirms opponent-paddle tracking across 6/7 pixel agents (`+5..+21` → `−12..−18`).

<div data-scientific-chart="hackatari-diagnostics"></div>

## Conclusion

Reward is the signal from which reinforcement learning agents learn, but **high return in a fixed training environment is not a sufficient measure of what an agent has learned**. By formalizing **task-preserving tests** in HackAtari and validating 14 of 15 modifications with 128 human players, this study shows that the gap between maximizing reward and solving the intended task is systematic across model-free pixel networks, sample-efficient learners, DreamerV3 world models, and even object-centric policies. Because HackAtari operates through 6502 RAM bytes on CPU-bound ALE [@bellemare2013arcade], it excels at auditing legacy checkpoints, while our newer pure-JAX successor **[JAXAtari](/blogs/jaxatari-high-throughput-arcade/)** [@delfosse2026jaxatari] (NeurIPS 2026) extends task-preserving counterfactual modding to full source-level game mechanics, fixed geometry, and GPU speed — making shortcut verification cheap enough to pair alongside every training run.

## Paper & Resources

<div class="paper-callout">
  <div class="paper-callout-label">Extended HackAtari Study · Full Papers &amp; Code</div>
  <div class="paper-callout-title">Simplifications Reveal Misalignments in Reinforcement Learning Agents (HackAtari Extended)</div>
  <div class="paper-callout-authors">Blüml*, Delfosse*, Tatai, Derstroff, Emunds, Vincent, Gregori, Dillies, Peters, Rothkopf &amp; Kersting · <em>Extending arXiv:2406.03997 &amp; arXiv:2505.21731</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2505.21731" target="_blank" rel="noopener noreferrer">Extended Preprint (2505.21731) ↗</a>
    <a href="https://arxiv.org/abs/2406.03997" target="_blank" rel="noopener noreferrer">HackAtari Workshop Paper (2406.03997) ↗</a>
    <a href="https://github.com/k4ntz/HackAtari" target="_blank" rel="noopener noreferrer">HackAtari GitHub ↗</a>
    <a href="/blogs/jaxatari-high-throughput-arcade/">Modern Successor: JAXAtari →</a>
  </div>
</div>
