---
title: "Replacing ReLU with learnable rational activations to tame RL overestimation"
date: "05/07/2024"
category: "Paper Summaries"
tags: ["Paper Summaries", "Deep RL", "Neural Plasticity", "Reinforcement Learning"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/adaptive-rational-activations-rl.jpg"
description: "Swapping rigid ReLU units for 10-parameter learnable Safe Padé rational activations embeds smooth residual paths, curbs Q-value overestimation, and lifts vanilla DQN past DDQN and Rainbow."
citePaper: "delfosse2024adaptive"
---

<div class="paper-callout">
  <div class="paper-callout-label">ICLR 2024 Spotlight · Paper Summary</div>
  <div class="paper-callout-title">Adaptive Rational Activations to Boost Deep Reinforcement Learning</div>
  <div class="paper-callout-authors"><strong>Quentin Delfosse</strong>, Patrick Schramowski, Martin Mundt, Alejandro Molina &amp; Kristian Kersting · <em>International Conference on Learning Representations (ICLR 2024, Spotlight)</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/2102.09407" target="_blank" rel="noopener noreferrer">arXiv Paper (2102.09407) ↗</a>
    <a href="https://openreview.net/pdf?id=g90ysX1sVs" target="_blank" rel="noopener noreferrer">OpenReview PDF ↗</a>
    <a href="https://github.com/k4ntz/rational_rl" target="_blank" rel="noopener noreferrer">Experiments Code ↗</a>
    <a href="https://github.com/k4ntz/activation-functions" target="_blank" rel="noopener noreferrer">Rational Library ↗</a>
  </div>
</div>

<div class="paper-tldr">
  <div class="paper-tldr-header">At a Glance · Key Takeaways</div>
  <ul class="paper-tldr-list">
    <li><span class="paper-tldr-key">Core Mechanism</span><span>Replace fixed ReLU activations with 10-parameter learnable Safe Padé Rational units that adapt shape per layer and embed smooth residual-like identity paths.</span></li>
    <li><span class="paper-tldr-key">Key Result</span><span>Curbs Q-value overestimation bias and boosts Atari-15 returns across algorithms—lifting vanilla Rational DQN past DDQN and even Rainbow while enabling 3.5× smaller backbones.</span></li>
  </ul>
</div>

## Motivation & Problem

Deep reinforcement learning faces an inherent non-stationarity that supervised learning rarely encounters: as an agent improves, it uncovers harder regions of the environment (**input drift**) while its own bootstrapped targets shift continuously (**output drift**). Yet nearly all deep RL architectures still rely on **static, rigid activation functions** such as ReLU [@nair2010rectified], Leaky ReLU [@maas2013rectifier], or SiLU [@elfwing2018sigmoid] — fixing every neuron’s computational response from step zero. Inspired by recent neuroscientific findings showing that individual dendritic compartments compute complex nonlinear operations (such as XOR) and adapt plastically over time [@gidon2020dendritic], we categorize Atari environments into **stationary** (e.g., Breakout, Kangaroo, Pong, Space Invaders, Tennis), **dynamic** (e.g., Asterix, Battlezone, Enduro, Q*bert), and **progressive** regimes (e.g., Jamesbond, Seaquest, Time Pilot — where mastering early levels unlocks wholly new stages) and show that augmenting neurons with lightweight, trainable **rational activation functions** supplies the continuous **neural and residual plasticity** needed to adapt across all three regimes without expensive architectural search or heavy algorithmic complexity.

<div data-scientific-chart="rational-fig1"></div>

## Method

- **Safe Padé Rational Activations (`(m, n) = (5, 4)`):** Every static activation is replaced by a learnable ratio of polynomials `R(x) = P(x) / (1 + |Q(x)|)` [@molina2020pade] with `m = 5` numerator degree and `n = 4` denominator degree (`10` learnable coefficients `{a₀…a₅, b₁…b₄}` per function, initialized to approximate Leaky ReLU). Wrapping `Q(x)` in an absolute value eliminates vertical poles, guaranteeing smooth continuity and stable gradients with negligible runtime overhead via a custom CUDA kernel.
- **Theorem 1 — Residual Plasticity (`m > n`):** We prove that a rational function `R(x)` of order `(m, n)` is **closed under residual connections** (`R(x) + x = R̃(x)` of the exact same order) if and only if **`m > n`**. Consequently, `(5, 4)` rational units can dynamically embed or smoothly turn off identity skip paths during training — mitigating vanishing gradients and even recovering full accuracy when replacing entire excised residual blocks in pretrained ResNet-101 [@he2016deep].
- **Natural Regularization via Joint-Rationals (`+10` total params):** While full layer-wise rational plasticity (`+40` parameters across DQN’s 3 convolutional + 1 fully connected layers) excels on dynamic and progressive environments, unconstrained capacity can overfit stationary tasks. Inspired by weight sharing in Highway [@srivastava2015highway] and Residual Networks [@he2016deep], **Joint-Rational** networks share a **single 10-parameter rational activation** across every layer — preserving plasticity on progressive shifts while boosting generalization on stationary games.
- **Online Adaptation Matters Beyond Task-Specific Shapes:** Freezing an already-converged rational activation and retraining a fresh agent (**Tempered Rational Plasticity**) still beats rigid baselines on stationary games (e.g., Kangaroo `360.9%`), but drops sharply on progressive environments (Jamesbond `75.0%` vs. `312.0%`, Time Pilot `129.2%` vs. `341.5%`), proving that *continuous adaptation alongside shifting input distributions* drives the gain.

## Experimental Evaluation

All Atari experiments follow the standard Nature-DQN convolutional backbone [@mnih2015human] (`84×84×4` grayscale frames, Adam optimizer [@kingma2015adam], no reward clipping, 5 random seeds per agent, `30,000` V100 GPU hours) evaluated across 15 diverse Atari 2600 games, complemented by Rainbow comparisons [@hessel2018rainbow], Permuted-MNIST continual learning [@goodfellow2013empirical], CIFAR-10/100 [@krizhevsky2009learning] VGG scaling [@simonyan2015vgg], and ResNet-101 lesioning.

### Q1: Do neural networks equipped with rational plasticity outperform rigid baselines?

Across 15 Atari games (75 total runs per method), rigid activations designed for or standard in RL (`LReLU`, `SiLU`, `SiLU+dSiLU`, and even `DDQN` [@vanhasselt2016deep]) win **0/15** games and reach superhuman scores on only **9.3%–21.3%** of runs. Learnable **PELU** [@trottier2017pelu] lifts superhuman probability to **40.0%** (`6/15` games), whereas **Rational** and **Joint-Rational** sweep **15/15** games (`6/15` and `9/15` wins respectively), achieve superhuman mean scores on **11/15** games, and reach **69.3%** and **76.0%** run-level superhuman probability.

<div data-scientific-chart="rational-q1"></div>

### Q2: Can neural plasticity make up for heavy algorithmic RL advancements?

We compare vanilla DQN enhanced with rational plasticity against **Rainbow** [@hessel2018rainbow] — which combines Double Q-learning [@vanhasselt2016deep], prioritized experience replay [@schaul2016prioritized], dueling heads [@wang2016dueling], multi-step returns, distributional C51 [@bellemare2017distributional], and NoisyNets [@fortunato2018noisy] at roughly **`8×`** the compute cost (`>40` V100 days per run). Rigid Rainbow never beats plastic vanilla DQN across all 7 tested games (losing dramatically on Breakout `52` vs. `336`, Kangaroo `40` vs. `5,266`, Q*bert `149` vs. `14,080`, Seaquest `82` vs. `7,461`, and Time Pilot `3,926` vs. `13,261`). Equally importantly, plugging rational activations **into Rainbow itself** boosts Rainbow on **7/7** games (e.g., Q*bert `149 → 11,931`, Enduro `844 → 1,473`).

<div data-scientific-chart="rational-q2"></div>

### Q3: Can plasticity directly address the Q-value overestimation problem?

Evaluating relative overestimation `(Q − R) / R` over 100 completed episodes × 5 seeds reveals that rigid DQN suffers catastrophic value explosions (`1,120` on Kangaroo, `7×10⁴` on Tennis, `417` on Asterix, `2×10⁶` on Jamesbond, `150` on Time Pilot), causing late-training collapses that Double DQN only delays past epoch 200. Single-network **Rational** and **Joint-Rational** DQN cut overestimation by **2–6 orders of magnitude** down to `0.5–3.1` — matching or beating DDQN on 7/9 games without requiring a second Q-network. On **Permuted-MNIST** continual learning, rationals also outperform both ReLU and CReLU [@shang2016crelu] in forward adaptation (`92.4%` vs. `82.5%` / `79.2%` on Task 2) and past-task retention (`46.0%` vs. `24.3%` / `21.2%` on Task 1).

<div data-scientific-chart="rational-q3"></div>

### Q4: How many more parameters would rigid networks need to match rational ones?

Because rational functions locally approximate smooth nonlinearities far more efficiently than piecewise-linear units, shallow rational networks match much deeper rigid networks: on **CIFAR-10**, **Rational VGG4** (`1.37M` params, `84.3%` test Acc@1) outperforms rigid **LReLU VGG6** (`4.71M` params, `83.1%`) using **`3.5×` fewer parameters**, and **Rational VGG6** (`85.4%`) beats rigid **LReLU VGG8** (`9.27M` params, `85.0%`) at half the size. Furthermore, in **ResNet-101** (`44M` params) lesioning experiments, replacing an entire removed residual block (up to `10%` of total weights in `L4B2`) with a single `10`-parameter `(5,4)` rational surpasses Veit et al.’s identity lesioning [@veit2016residual] across **4/4** training and **3/4** test recoveries.

<div data-scientific-chart="rational-q4"></div>

## Conclusion

Individual neurons need not remain frozen throughout reinforcement learning. By introducing lightweight `(5,4)` safe Padé rational activations — proven to be closed under residual connections — and their `10`-parameter weight-shared **Joint-Rational** regularization, we equip standard deep RL networks with continuous neural and residual plasticity. Vanilla DQN becomes a fast, overestimation-resistant alternative competitive with Double DQN and Rainbow, automatically tailoring activation complexity to stationary, dynamic, and progressive environments while using up to `3.5×` fewer parameters than rigid equivalents.

## Read the Paper

- **Paper (arXiv):** [Adaptive Rational Activations to Boost Deep Reinforcement Learning (arXiv:2102.09407)](https://arxiv.org/abs/2102.09407)
- **OpenReview (ICLR 2024 Spotlight):** [openreview.net/pdf?id=g90ysX1sVs](https://openreview.net/pdf?id=g90ysX1sVs)
- **Experiments & Rational Library:** [github.com/k4ntz/rational_rl](https://github.com/k4ntz/rational_rl) · [github.com/k4ntz/activation-functions](https://github.com/k4ntz/activation-functions)
