---
title: "Formalizing curiosity: how agents explore without external rewards"
date: "10/19/2019"
category: "Paper Summaries"
tags: ["Paper Summaries", "Reinforcement Learning", "Robotics"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/defining-intrinsic-motivation.jpg"
description: "How can an agent stay curious without hand-crafted rewards? A structured guide to Oudeyer & Kaplan’s taxonomy of knowledge-based, competence-based, and morphological intrinsic motivation—with an interactive ILNM explorer."
citePaper:
  key: "oudeyer2008how"
  thirdParty: true
---

<div class="paper-callout">
  <div class="paper-callout-label">Paper Summary · Full Credit to Original Authors</div>
  <div class="paper-callout-title">How Can We Define Intrinsic Motivation?</div>
  <div class="paper-callout-authors">Pierre-Yves Oudeyer &amp; Frédéric Kaplan · <em>Epigenetic Robotics (EpiRob 2008) / Frontiers in Neurorobotics</em></div>
  <div class="paper-callout-links">
    <a href="http://www.pyoudeyer.com/epirob08OudeyerKaplan.pdf" target="_blank" rel="noopener noreferrer">Original Paper (PDF) ↗</a>
    <a href="http://www.pyoudeyer.com/" target="_blank" rel="noopener noreferrer">Pierre-Yves Oudeyer ↗</a>
  </div>
</div>

<div class="paper-tldr">
  <div class="paper-tldr-header">At a Glance · Key Takeaways</div>
  <ul class="paper-tldr-list">
    <li><span class="paper-tldr-key">Core Question</span><span>How do we turn psychological curiosity into formal RL objectives when external rewards are absent or sparse?</span></li>
    <li><span class="paper-tldr-key">Unified Taxonomy</span><span>Organizes intrinsic motivation into knowledge-based (prediction error / novelty), competence-based (learning progress), and morphological models—highlighted interactively via Streufert & Driver’s optimal incongruity curve.</span></li>
  </ul>
</div>

## Overview

**Intrinsic Motivation (IM)** is a foundational mechanism in open-ended cognitive development: it drives spontaneous exploration, curiosity, and skill acquisition in humans — and especially infants — without needing an explicit external task reward.

In this landmark paper, Oudeyer and Kaplan ground a unified definition of intrinsic motivation in Daniel Berlyne's psychological theory of *collative variables* [@berlyne1960conflict, @berlyne1965structure] and use it to organize the landscape of computational IM models for developmental robotics and reinforcement learning into three clean families: **Knowledge-Based**, **Competence-Based**, and **Morphological** models [@oudeyer2007what].

## Intrinsic vs. Extrinsic & Internal vs. External

In psychology, **intrinsic motivation** means performing an activity for its *inherent satisfaction* rather than for a separable outcome it leads to. Crucially, Oudeyer and Kaplan distinguish two orthogonal axes that are frequently confused:

- **Internal vs. External:** *Where* the reward signal is generated (inside the organism vs. outside in the environment).
- **Intrinsic vs. Extrinsic:** *What kind* of reward drives the behavior (inherent enjoyment of the activity vs. an instrumental outcome).

Consider a child doing homework:

| Origin of Motivation | Reward Location | Reason |
| :--- | :--- | :--- |
| **Extrinsic** | **External** | To avoid a potential sanction or receive a tangible prize |
| **Extrinsic** | **Internal** | To get good grades and build a strong career later |
| **Intrinsic** | **External** | *Not applicable* — intrinsic reward cannot originate externally |
| **Intrinsic** | **Internal** | Because the child genuinely finds solving the problems fun |

## Psychological Foundations

Oudeyer and Kaplan review four historical psychological perspectives before selecting Berlyne's framework as the cleanest bridge to computational models:

1. **Drive Reduction** (Hull, 1943 [@hull1943principles]): Motivation arises from reducing homeostatic drives (hunger, pain), extended by hypothesizing innate *drives to manipulate* and *drives to explore*. *(Limitation: struggles to explain secondary reinforcers such as money that do not directly satisfy physiological needs.)*
2. **Cognitive Dissonance Reduction** [@festinger1957theory]: Organisms act to resolve incompatibilities between internal cognitive models and newly perceived situations. *(Limitation: humans also deliberately seek out uncertainty — puzzles, games, art — rather than exclusively minimizing it.)*
3. **Optimal Incongruity** (Hunt [@hunt1965intrinsic], Berlyne [@berlyne1960conflict]): The most rewarding experiences sit at an *intermediate* level of novelty or discrepancy between expectation and perception — neither boringly trivial nor overwhelmingly chaotic.
4. **Effectance, Competence & Flow** (White [@white1959motivation]; Deci & Ryan [@ryan2000intrinsic]; Csikszentmihalyi, 1991 [@csikszentmihalyi1990flow]): Replaces pure novelty with **challenge** and **degree of control** over one's environment, culminating in the psychological state of *Flow*.

### Berlyne's Collative Variables

Berlyne (1965) [@berlyne1965structure] observed that spontaneous exploration depends primarily on **collative variables** — stimulus properties arising from *comparing* information across different stimuli or across expectation vs. observation:

- **Ambiguity & Indistinctiveness:** Gaps in available information.
- **Novelty & Complexity:** Uncertainty about pattern organization, categorization, or what will be perceived next.
- **Surprisingness & Incongruity:** Discrepancy between information embodied in expectations and actual perceived information.

> **Unified Definition (Oudeyer & Kaplan):** An activity is intrinsically motivating for an autonomous entity if its interest depends primarily on the *collation or comparison of information* from different stimuli — evaluated purely on the mathematical structure of the sensorimotor signals, independently of their semantic meaning.

## Formal Notation & Three Computational Classes

Let **e<sup>k</sup> &isin; E** denote an event/situation in the discoverable event space **E**, **t** be the timestep, **r(e<sup>k</sup>, t)** be the intrinsic interestingness (reward), **s<sub>i</sub>** and **m<sub>i</sub>** be sensory and motor channels, and **SM(t)** be the full sensorimotor vector at time *t*.

Computational intrinsic motivation architectures split into three broad classes:

| Model Class | What Is Compared? | Adaptation |
| :--- | :--- | :--- |
| **Knowledge-Based (KB)** | Predicted sensorimotor flow (internal *forward* model) vs. actual experienced flow | Adaptive over development |
| **Competence-Based (CB)** | Self-generated goals in sensorimotor space vs. achieved outcomes (internal *inverse* model) | Adaptive over development |
| **Morphological (M)** | Immediate structural relationships across simultaneous sensorimotor channels | Fixed (no long-term memory) |

---

## 1. Knowledge-Based Models

Knowledge-based models measure the dissonance between experienced situations and the agent's internal world knowledge. They divide into **Information-Theoretic (Distributional)** and **Predictive** sub-families.

### 1.1 Information-Theoretic (Distributional) Models

The agent estimates probabilities over states **P(e<sup>k</sup>)**, transitions **P(e<sup>k</sup>(t), e<sup>l</sup>(t))**, or conditional dynamics **P(e<sup>k</sup>(t+1) | e<sup>l</sup>(t))**, and evaluates discrete Shannon entropy:

<div class="math-block">
  <em>H</em>(<em>E</em>) = &minus;&sum;<sub><em>e</em><sup><em>k</em></sup> &isin; <em>E</em></sub> <em>P</em>(<em>e</em><sup><em>k</em></sup>) &middot; ln <em>P</em>(<em>e</em><sup><em>k</em></sup>)
</div>

#### Uncertainty Motivation (UM)

Rewards rare, novel events inversely with their observed probability:

<div class="math-block">
  <em>r</em>(<em>e</em><sup><em>k</em></sup>, <em>t</em>) = <em>C</em> &middot; (1 &minus; <em>P</em>(<em>e</em><sup><em>k</em></sup>, <em>t</em>))
</div>

#### Information Gain Motivation (IGM)

Models the *"pleasure of learning"* via reduction in world-model entropy after observing **e<sup>k</sup>**:

<div class="math-block">
  <em>r</em>(<em>e</em><sup><em>k</em></sup>, <em>t</em>) = <em>C</em> &middot; (<em>H</em>(<em>E</em>, <em>t</em>) &minus; <em>H</em>(<em>E</em>, <em>t</em>+1))
</div>

*(In practice, estimating exact distributions becomes intractable in high-dimensional continuous spaces.)*

#### Empowerment (EM)

Drives the agent toward states where action sequences **A<sub>t:t+n&minus;1</sub>** transfer maximal mutual information to future sensor observations **S<sub>t+n</sub>** (channel capacity) [@klyubin2005empowerment]:

<div class="math-block">
  <em>r</em>(<em>A</em><sub><em>t</em>:<em>t</em>+<em>n</em>&minus;1</sub> &rarr; <em>S</em><sub><em>t</em>+<em>n</em></sub>) = max<sub><em>p</em>(<em>a</em>)</sub> <em>I</em>(<em>A</em><sub><em>t</em>:<em>t</em>+<em>n</em>&minus;1</sub> ; <em>S</em><sub><em>t</em>+<em>n</em></sub>)
</div>

<figure class="blog-figure">
  <img src="/images/blogs/empowerment-im.jpg" alt="Empowerment illustration: an agent maximizing the breadth of reachable future states and controllable sensor trajectories" />
  <figcaption>Empowerment rewards states from which the agent retains maximal controllable influence over future trajectories and sensor outcomes.</figcaption>
</figure>

> **Personal Note:** Empowerment feels closer in spirit to a *competence-based* notion than a purely distributional one — maximizing controllable sensor influence helps an agent make wiser downstream decisions, almost like seeking local *"omniscience"* over its immediate surroundings.

### 1.2 Predictive Models

Instead of maintaining full probability distributions, the robot trains a forward predictor **&Pi;** (e.g., a neural network) mapping sensorimotor context **SM(&rarr;t)** to predicted next state **&Pi;(SM(&rarr;t)) = e&#771;<sup>k</sup>(t+1)**, with prediction error:

<div class="math-block">
  <em>E</em><sub><em>r</em></sub>(<em>t</em>) = || <em>e&#771;</em><sup><em>k</em></sup>(<em>t</em>+1) &minus; <em>e</em><sup><em>k</em></sup>(<em>t</em>+1) ||
</div>

#### Predictive Novelty Motivation (NM)

Rewards high prediction error directly:

<div class="math-block">
  <em>r</em>(<em>SM</em>(&rarr;<em>t</em>)) = <em>C</em> &middot; <em>E</em><sub><em>r</em></sub>(<em>t</em>)
</div>

*(Vulnerable to the "noisy TV" problem: unpredictable random noise yields permanently maximal reward.)*

#### Intermediate Level of Novelty Motivation (ILNM)

Peaks around an optimal error threshold **E<sub>r</sub><sup>&sigma;</sup>** to avoid both boredom and unlearnable noise — directly echoing **Streufert &amp; Driver's optimal incongruity curve** [@streufert1965conceptual]:

<div class="math-block">
  <em>r</em>(<em>SM</em>(&rarr;<em>t</em>)) = <em>C</em><sub>1</sub> &middot; exp(&minus;<em>C</em><sub>2</sub> &middot; ||<em>E</em><sub><em>r</em></sub>(<em>t</em>) &minus; <em>E</em><sub><em>r</em></sub><sup>&sigma;</sup>||<sup>2</sup>)
</div>

<div data-scientific-chart="streufert-driver"></div>

#### Learning Progress Motivation (LPM)

Avoids manual threshold tuning by rewarding the **decrease in prediction error** over time — either across a single predictor update **E<sub>r</sub>(t) &minus; E'<sub>r</sub>(t)**, or via smoothed regional error derivatives across adaptive sensorimotor regions **R<sub>n</sub>**:

<div class="math-block">
  <em>r</em>(<em>SM</em>(&rarr;<em>t</em>)) = &lang;<em>E</em><sub><em>r</em></sub><sup><em>R</em><sub><em>n</em></sub></sup>(<em>t</em> &minus; &theta;)&rang; &minus; &lang;<em>E</em><sub><em>r</em></sub><sup><em>R</em><sub><em>n</em></sub></sup>(<em>t</em>)&rang;
</div>

Crucially, LPM assigns near-zero reward to *both* completely predictable states (staring at a white wall) and completely unpredictable noise (leaves trembling randomly in the wind), focusing exploration on genuinely learnable niches.

#### Predictive Familiarity Motivation (FM)

The inverse of NM — **r = C / E<sub>r</sub>(t)** — attracting the agent toward highly predictable, familiar states.

---

## 2. Competence-Based Models

Competence-based models shift focus from *predicting* the world to **achieving self-determined goals** **g<sub>k</sub>** in sensorimotor space (such as grasping a ball). Predicting an event and controlling it are often loosely coupled: you can predict leaves falling without knowing how to move them.

These architectures typically operate on **two timescales**:
1. A **high-level goal selector** chooses which goal **g<sub>k</sub>(t<sub>g</sub>)** to pursue next.
2. A **low-level "know-how" module** **KH(t<sub>g</sub>)** plans and learns motor actions to reach **g<sub>k</sub>**, evaluated via goal-reaching error:

<div class="math-block">
  <em>l</em><sub><em>a</em></sub>(<em>g</em><sub><em>k</em></sub>, <em>t</em><sub><em>g</em></sub>) = || <em>g&#770;</em><sub><em>k</em></sub>(<em>t</em><sub><em>g</em></sub>) &minus; <em>g</em><sub><em>k</em></sub>(<em>t</em><sub><em>g</em></sub>) ||
</div>

#### Maximizing Incompetence (IM)

Always selects the hardest, currently least mastered goals:

<div class="math-block">
  <em>r</em>(<em>SM</em>(&rarr;<em>t</em>), <em>g</em><sub><em>k</em></sub>, <em>t</em><sub><em>g</em></sub>) = <em>C</em> &middot; <em>l</em><sub><em>a</em></sub>(<em>g</em><sub><em>k</em></sub>, <em>t</em><sub><em>g</em></sub>)
</div>

#### Maximizing Competence Progress / Flow Motivation (CPM)

Rewards *improvement* in goal-reaching performance over a sliding window **&theta;**, automatically steering the agent into the zone of optimal difficulty without fragile hand-tuned thresholds:

<div class="math-block">
  <em>r</em>(<em>SM</em>(&rarr;<em>t</em>), <em>g</em><sub><em>k</em></sub>, <em>t</em><sub><em>g</em></sub>) = <em>C</em> &middot; (&lang;<em>l</em><sub><em>a</em></sub>(<em>g</em><sub><em>k</em></sub>, <em>t</em><sub><em>g</em></sub> &minus; &theta;)&rang; &minus; &lang;<em>l</em><sub><em>a</em></sub>(<em>g</em><sub><em>k</em></sub>, <em>t</em><sub><em>g</em></sub>)&rang;)
</div>

*(This competence-progress paradigm directly inspired goal-babbling and open-ended skill discovery architectures such as GRAIL [@santucci2016grail] — which I extended for [intrinsically motivated grasping on the Thor robot](/robotics/thor-grasping/).)*

---

## 3. Morphological Models

Whereas knowledge- and competence-based models compare the present against past memory, **morphological models** evaluate *instantaneous* structural relationships across concurrent sensory and motor channels (e.g., correlating vision and audio, or proprioception and touch).

#### Synchronicity Motivation (SyncM)

Rewards high short-term statistical coupling across sensorimotor channels **SM<sub>i</sub>, SM<sub>j</sub>**, formalized via inverse Crutchfield normalized information distance [@crutchfield1990information], mutual information, or normalized Pearson time-series correlation:

<div class="math-block">
  <em>d</em>(<em>SM</em><sub><em>j</em></sub>, <em>SM</em><sub><em>i</em></sub>) = [<em>H</em>(<em>SM</em><sub><em>i</em></sub> | <em>SM</em><sub><em>j</em></sub>) + <em>H</em>(<em>SM</em><sub><em>j</em></sub> | <em>SM</em><sub><em>i</em></sub>)] / <em>H</em>(<em>SM</em><sub><em>i</em></sub>, <em>SM</em><sub><em>j</em></sub>), &nbsp;&nbsp; <em>s</em><sub>1</sub> = <em>C</em> / <em>d</em>
</div>

<div class="math-block">
  <em>s</em><sub>2</sub>(<em>SM</em><sub><em>j</em></sub>, <em>SM</em><sub><em>i</em></sub>) = <em>I</em>(<em>SM</em><sub><em>i</em></sub> ; <em>SM</em><sub><em>j</em></sub>) = <em>H</em>(<em>SM</em><sub><em>i</em></sub>) + <em>H</em>(<em>SM</em><sub><em>j</em></sub>) &minus; <em>H</em>(<em>SM</em><sub><em>i</em></sub>, <em>SM</em><sub><em>j</em></sub>)
</div>

#### Stability Motivation (StabM)

Encourages actions that keep the coupled sensorimotor flow stable near its average operating regime:

<div class="math-block">
  <em>r</em>(<em>SM</em>(&rarr;<em>t</em>)) = <em>C</em> &middot; &sum;<sub><em>i</em></sub> &sum;<sub><em>j</em></sub> <em>s</em>(<em>SM</em><sub><em>j</em></sub>, <em>SM</em><sub><em>i</em></sub>)
</div>
