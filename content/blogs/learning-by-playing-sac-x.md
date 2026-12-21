---
title: "Solving sparse-reward robotic manipulation by scheduling auxiliary play"
date: "10/19/2019"
category: "Paper Summaries"
tags: ["Paper Summaries", "Reinforcement Learning", "Robotics"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/learning-by-playing-sac-x.jpg"
description: "When external manipulation rewards are strictly sparse, random exploration fails; scheduling simple sensor-grounded auxiliary play skills populates one shared replay buffer so robots discover complex tasks from scratch."
citePaper:
  key: "riedmiller2018learning"
  thirdParty: true
---

<div class="paper-callout">
  <div class="paper-callout-label">Paper Summary · Full Credit to Original Authors</div>
  <div class="paper-callout-title">Learning by Playing — Solving Sparse Reward Tasks from Scratch</div>
  <div class="paper-callout-authors">Martin Riedmiller, Roland Hafner, Thomas Lampe, Michael Neunert, Jonas Degrave, Tom Van de Wiele, Volodymyr Mnih, Nicolas Heess &amp; Jost Tobias Springenberg · <em>ICML 2018 (DeepMind)</em></div>
  <div class="paper-callout-links">
    <a href="https://arxiv.org/abs/1802.10567" target="_blank" rel="noopener noreferrer">Paper (arXiv) ↗</a>
    <a href="https://deepmind.google/discover/blog/learning-by-playing/" target="_blank" rel="noopener noreferrer">DeepMind Blog ↗</a>
  </div>
</div>

<div class="paper-tldr">
  <div class="paper-tldr-header">At a Glance · Key Takeaways</div>
  <ul class="paper-tldr-list">
    <li><span class="paper-tldr-key">Sparse-Reward Wall</span><span>Multi-step robotic manipulation (pick up a book and place it in a box) yields zero reward under naive exploration.</span></li>
    <li><span class="paper-tldr-key">Scheduled Play</span><span>SAC-X defines simple sensor-grounded auxiliary skills (touch, grasp, lift, open box) and learns a high-level scheduler that switches skills mid-episode while training every skill off-policy from one shared replay buffer.</span></li>
  </ul>
</div>

## Overview

Tasks like *"pick up a book and place it inside a box"* are notoriously difficult for reinforcement learning when only a **sparse binary reward** is given upon final completion. To ever see a non-zero reward, an agent must stumble upon a long sequence of precise physical interactions from scratch.

Standard workarounds — reward shaping, hand-crafted curricula, sim-to-real transfer, demonstrations, or inverse RL — all inject heavy task-specific prior knowledge and can bias the final policy away from optimal behavior. **Scheduled Auxiliary Control (SAC-X)** takes a different path: equip the robot with a library of simple, sensor-grounded **auxiliary tasks** and learn *both* how to master every auxiliary skill and how to **schedule** them within each episode so the robot discovers the sparse main task on its own.

<div class="video-embed">
  <iframe title="DeepMind — Learning by Playing (SAC-X) Demonstration" src="https://www.youtube.com/embed/mPKyvocNe_M" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
</div>

## Core Principles of SAC-X

SAC-X rests on four interlocking ideas:

1. **Vectorized Rewards:** Every transition **(s, a)** is paired with both the sparse external task reward and a vector of simple internal auxiliary rewards.
2. **Intention Policies:** Each task (main or auxiliary) has its own policy — called an **intention** — trained to maximize that specific reward.
3. **High-Level Scheduler:** A learned meta-controller switches between intentions at regular intervals within an episode to maximize exploration and return on the sparse external task.
4. **Shared Off-Policy Learning:** All intentions learn asynchronously off-policy from a **single shared replay buffer**, so trajectories collected while pursuing one skill simultaneously train all other skills.

The auxiliary rewards are deliberately minimal and grounded directly in the robot's sensors — for instance: activating a fingertip touch sensor, sensing wrist force, moving a joint to an extreme angle, or causing an object to move in the camera view (reward `1` if triggered, `0` otherwise).

### Relation to Prior Work

- **GVFs & UVFAs** (Sutton et al., 2011 [@sutton2011horde]; Schaul et al., 2015 [@schaul2015uvfa]): Learn value functions for collections of pseudo-rewards, but do not actively schedule learned sub-policies to drive exploration for a sparse external task.
- **Hindsight Experience Replay (HER)** [@andrychowicz2017her]: Generates synthetic goals by sampling states randomly along past trajectories. SAC-X can be viewed as extending HER to **semantically grounded, actively scheduled** goals.
- **Intrinsic Motivation** (e.g., GRAIL [@santucci2016grail]): Typically defines rewards via abstract internal measures like learning progress, whereas SAC-X grounds its auxiliary tasks directly in physical sensor events.

## Problem Formulation

Consider a standard MDP **M** with continuous state **s &isin; &Ropf;<sup>S</sup>**, action **a &isin; &Ropf;<sup>A</sup>**, transition dynamics **p(s<sub>t+1</sub> | s<sub>t</sub>, a<sub>t</sub>)**, and parameterized policy **&pi;<sub>&theta;</sub>(a | s)**. In the extreme sparse-reward setting, the main task reward **r<sub>M</sub>(s, a)** is `1` only inside a tiny **&epsilon;**-ball around the goal state **s<sub>g</sub>**, and `0` everywhere else:

<div class="math-block">
  <em>r</em><sub><em>M</em></sub>(<em>s</em>, <em>a</em>) = 1 &nbsp;if <em>d</em>(<em>s</em>, <em>s</em><sub><em>g</em></sub>) &le; &epsilon;, &nbsp;&nbsp;else 0
</div>

Alongside **M**, we define **K** auxiliary MDPs **A = {A<sub>1</sub>, &hellip;, A<sub>K</sub>}** sharing the exact same state space, action space, and dynamics, differing only in their reward functions **r<sub>A<sub>1</sub></sub>, &hellip;, r<sub>A<sub>K</sub></sub>**. Let **T = A &cup; {M}** denote the full set of tasks, and **&pi;<sub>&theta;</sub>(a | s, T)** denote the intention policy conditioned on task **T**.

<div data-scientific-chart="sacx-scheduler"></div>

## Hierarchical Optimization: Intentions & Scheduler

SAC-X splits learning into two coupled objectives:

### 1. Joint Policy Improvement for All Intentions

Every intention **T &isin; T<sub>all</sub>** maximizes its action-value function **Q<sub>T</sub>(s, a)** not only on states visited by itself, but **across the state visitation distributions of every other intention B &isin; T<sub>all</sub>**:

<div class="math-block">
  <em>L</em>(&theta;) = <em>L</em>(&theta;; <em>M</em>) + &sum;<sub><em>k</em>=1..<em>K</em></sub> <em>L</em>(&theta;; <em>A</em><sub><em>k</em></sub>),
  &nbsp;&nbsp;with&nbsp;&nbsp;
  <em>L</em>(&theta;; <em>T</em>) = &sum;<sub><em>B</em></sub> &Eopf;<sub><em>s</em> ~ <em>p</em>(<em>s</em> | <em>B</em>)</sub> [ &Eopf;<sub><em>a</em> ~ &pi;<sub>&theta;</sub>(&middot; | <em>s</em>, <em>T</em>)</sub> <em>Q</em><sub><em>T</em></sub>(<em>s</em>, <em>a</em>) ]
</div>

Training every intention on states produced by all other intentions makes the policies **mutually compatible**: when the scheduler switches from *"touch object"* to *"lift object"* mid-episode, the *"lift"* intention knows how to act reliably from the exact states left behind by *"touch"*.

In practice, **&theta;** is updated off-policy from the shared replay buffer **B** using a learned critic **&hat;Q<sub>T</sub>(s, a; &phi;)** plus entropy regularization via the reparameterization trick:

<div class="math-block">
  &nabla;<sub>&theta;</sub> <em>L</em>(&theta;) &approx; &sum;<sub><em>T</em></sub> &nabla;<sub>&theta;</sub> &Eopf;<sub><em>s</em><sub><em>t</em></sub> ~ <em>B</em>, <em>a</em> ~ &pi;<sub>&theta;</sub></sub> [ &hat;<em>Q</em><sub><em>T</em></sub>(<em>s</em><sub><em>t</em></sub>, <em>a</em>; &phi;) + &alpha; log &pi;<sub>&theta;</sub>(<em>a</em> | <em>s</em><sub><em>t</em></sub>, <em>T</em>) ]
</div>

### 2. High-Level Scheduler Optimization

Every **&xi;** timesteps, the scheduler selects a new intention **T<sub>h</sub>** for a horizon of **H** decisions per episode (**T<sub>0:H&minus;1</sub>**). Executing this schedule induces the episode return on the sparse main task **M**:

<div class="math-block">
  <em>R</em><sub><em>M</em></sub>(<em>T</em><sub>0:<em>H</em>&minus;1</sub>) = &sum;<sub><em>h</em>=0..<em>H</em>&minus;1</sub> &sum;<sub><em>t</em>=<em>h</em>&xi;..(<em>h</em>+1)&xi;&minus;1</sub> &gamma;<sup><em>t</em></sup> <em>r</em><sub><em>M</em></sub>(<em>s</em><sub><em>t</em></sub>, <em>a</em><sub><em>t</em></sub>),
  &nbsp;&nbsp;where <em>a</em><sub><em>t</em></sub> ~ &pi;<sub>&theta;</sub>(&middot; | <em>s</em><sub><em>t</em></sub>, <em>T</em><sub><em>h</em></sub>)
</div>

The scheduler **P<sub>S</sub>(T<sub>h</sub> | T<sub>0:h&minus;1</sub>)** is optimized to maximize expected main-task return **E[R<sub>M</sub>]** while holding the intention parameters **&theta;** fixed (preventing the scheduler from collapsing or distorting individual auxiliary skills needed for exploration). Because intentions evolve rapidly during training, the scheduler uses a fast-adapting Boltzmann policy over estimated schedule returns with temperature **&eta;**:

<div class="math-block">
  <em>P</em><sub><em>S</em></sub>(<em>T</em><sub><em>h</em></sub> | <em>T</em><sub>0:<em>h</em>&minus;1</sub>; &eta;) &prop; exp( &Eopf;<sub><em>P</em><sub><em>S</em></sub></sub>[<em>R</em><sub><em>M</em></sub>] / &eta; )
</div>

## SAC-Q vs. SAC-U

| Variant | Scheduler Strategy | Behavior & Intuition |
| :--- | :--- | :--- |
| **SAC-Q** | Learned Q-table / Boltzmann scheduler conditioned on task sequence history | Actively discovers productive skill chains (e.g., *reach &rarr; touch &rarr; lift &rarr; place*) to trigger the sparse main reward rapidly. |
| **SAC-U** | Uniform random scheduler over intentions within each episode | Surprisingly strong baseline! Switching randomly mid-episode still creates a natural curriculum — a *"move object"* skill leaves the arm near the object, making *"lift"* easy to discover. |

> **Open Question / Note:** Why would optimizing the scheduler jointly with respect to **&theta;** hurt exploration? Because if gradients from the sparse main task dominate **&theta;** before auxiliary skills mature, shared network capacity could suppress seemingly "unhelpful" auxiliary tasks early on — removing the exact stepping-stone skills required to reach the sparse goal later.
