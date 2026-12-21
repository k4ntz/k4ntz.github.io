---
title: "Building deep intuition for reinforcement learning and the Deadly Triad"
date: "10/19/2019"
category: "Learning Guides"
tags: ["Learning Guides", "Reinforcement Learning", "Deep RL"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/reinforcement-learning-resources.jpg"
description: "Essential visual introductions to reinforcement learning, deep dives into the Deadly Triad, optimal control references, and curated study guides."
---

Reinforcement learning bridges sequential decision-making, control theory, and deep function approximation. Below are the visual introductions, deep-dive essays on RL stability, and reference guides I regularly recommend to students getting started in RL. *(New to neural networks first? Start with [Foundational Machine Learning Resources](/blogs/foundational-ml-resources/).)*

## 1. Understanding Reinforcement Learning

Three concise introductions to Markov decision processes, RL algorithm families, and watching an RL agent learn continuous control from scratch:

<div class="blog-video-grid">
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="Arxiv Insights — An introduction to Reinforcement Learning" src="https://www.youtube.com/embed/JgvyzIkgxF0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">An Introduction to Reinforcement Learning</div>
      <div class="blog-video-author">Arxiv Insights</div>
    </div>
  </div>
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="Steve Brunton — Reinforcement Learning Overview of Methods" src="https://www.youtube.com/embed/i7q8bISGwMQ" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">Reinforcement Learning Series: Overview of Methods</div>
      <div class="blog-video-author">Steve Brunton</div>
    </div>
  </div>
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="Yosh — AI Learns to Drive From Scratch in Trackmania" src="https://www.youtube.com/embed/SX08NT55YhA" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">AI Learns to Drive From Scratch in Trackmania</div>
      <div class="blog-video-author">Yosh</div>
    </div>
  </div>
</div>

## 2. My External RL Deep-Dive Articles

I also published a two-part walkthrough on Medium / Towards Data Science unpacking the **Deadly Triad** of reinforcement learning [@sutton2018reinforcement, @vanhasselt2018deadly] (function approximation + bootstrapping + off-policy learning):

- [**Introduction to the Deadly Triad Issue of Reinforcement Learning**](https://towardsdatascience.com/introduction-to-the-deadly-triad-issue-of-reinforcement-learning-53613d6d11db) — Why combining off-policy learning, bootstrapping, and function approximation can cause value divergence.
- [**Why Is There a Deadly Triad Issue and How to Handle It?**](https://k4ntz.medium.com/why-is-there-a-deadly-triad-issue-and-how-to-handle-it-e1839b1a8b40) — Practical stabilization mechanisms (target networks, replay buffers [@mnih2015human], double Q-learning [@vanhasselt2016deep], and architectural choices).

## 3. Recommended RL & Control References

- [**OpenAI Spinning Up in Deep RL**](https://spinningup.openai.com/) [@achiam2018spinningup] — Concise mathematical and practical guide to modern deep RL algorithms.
- [**Lil'Log (Lilian Weng)**](https://lilianweng.github.io/) [@weng2018lillog] — Deep, crystal-clear walkthroughs of policy gradients, exploration, and RL foundations.
- [**Brian Douglas — Control Systems**](https://www.engineeringmediallc.com/) — Outstanding intuition on classical and optimal control theory.

## Further Reading on This Blog

- [**How Can We Define Intrinsic Motivation? — Oudeyer & Kaplan (2008)**](/blogs/defining-intrinsic-motivation/) [@oudeyer2008how] — Taxonomy of curiosity, empowerment, and learning progress with an interactive Streufert & Driver curve.
- [**Learning by Playing (SAC-X) — Riedmiller et al. (2018)**](/blogs/learning-by-playing-sac-x/) [@riedmiller2018learning] — Scheduled Auxiliary Control for sparse-reward robotic manipulation.
- Browse all [Paper Summaries & Tutorials](/blogs/).
