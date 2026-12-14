---
title: "Foundational Machine Learning & RL Learning Resources"
date: "10/19/2019"
category: "Learning Guides"
tags: ["Learning Guides", "Deep Learning", "Reinforcement Learning", "Neural Networks"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/ml-and-rl-learning-roadmap.jpg"
description: "A curated roadmap of visual video explainers, interactive playgrounds, blogs, and reinforcement learning resources for building strong AI intuition."
---

Building strong intuition before diving into dense equations makes machine learning and reinforcement learning dramatically easier to retain. Below is a curated collection of the visual explainers, interactive tools, blogs, and RL essays I regularly share with students starting out in deep learning and RL.

## 1. Intuition Behind Neural Networks

Start with these four visual explainers covering perceptrons, internal representations, universal approximation, and the Transformer architecture:

<div class="blog-video-grid">
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="3Blue1Brown — But what is a neural network?" src="https://www.youtube.com/embed/aircAruvnKk" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">But what is a neural network?</div>
      <div class="blog-video-author">3Blue1Brown</div>
    </div>
  </div>
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="vcubingx — What happens inside a neural network?" src="https://www.youtube.com/embed/-at7SLoVK_I" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">What happens inside a neural network?</div>
      <div class="blog-video-author">vcubingx</div>
    </div>
  </div>
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="The AI Hacker — Illustrated Guide to Transformers" src="https://www.youtube.com/embed/4Bdc55j80l8" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">Illustrated Guide to Transformers Neural Network</div>
      <div class="blog-video-author">The AI Hacker</div>
    </div>
  </div>
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="Emergent Garden — Why Neural Networks can learn almost anything" src="https://www.youtube.com/embed/0QczhVg5HaI" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">Why Neural Networks can learn (almost) anything</div>
      <div class="blog-video-author">Emergent Garden</div>
    </div>
  </div>
</div>

> **Hands-on exercise:** Once you have watched the first two videos, open the [**TensorFlow Playground**](https://playground.tensorflow.org/) directly in your browser. Experiment with the **number of hidden layers**, **neurons per layer**, **activation functions**, and **input features** to watch how decision boundaries deform across classification tasks in real time.

## 2. Biological vs. Artificial Intelligence

How do artificial neural networks compare to biological neurons, associative memory, and cortical organization?

<div class="blog-video-grid">
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="Artem Kirsanov — Dendrites: Why Biological Neurons Are Deep Neural Networks" src="https://www.youtube.com/embed/hmtQPrH-gC4" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">Dendrites: Why Biological Neurons Are Deep Neural Networks</div>
      <div class="blog-video-author">Artem Kirsanov</div>
    </div>
  </div>
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="Layerwise Lectures — Hopfield Networks" src="https://www.youtube.com/embed/piF6D6CQxUw" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">Hopfield Networks: How Memories Are Stored</div>
      <div class="blog-video-author">Layerwise Lectures</div>
    </div>
  </div>
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="Artem Kirsanov — How Your Brain Organizes Information" src="https://www.youtube.com/embed/9qOaII_PzGY" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">How Your Brain Organizes Information</div>
      <div class="blog-video-author">Artem Kirsanov</div>
    </div>
  </div>
</div>

## 3. Understanding Reinforcement Learning

Three concise introductions to Markov decision processes, RL algorithm families, and watching an RL agent learn continuous control from scratch:

<div class="blog-video-grid">
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="Arxiv Insights — An introduction to Reinforcement Learning" src="https://www.youtube.com/embed/JgvyzIkgxF0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">An Introduction to Reinforcement Learning</div>
      <div class="blog-video-author">Arxiv Insights</div>
    </div>
  </div>
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="Steve Brunton — Reinforcement Learning Overview of Methods" src="https://www.youtube.com/embed/i7q8bISGwMQ" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">Reinforcement Learning Series: Overview of Methods</div>
      <div class="blog-video-author">Steve Brunton</div>
    </div>
  </div>
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="Yosh — AI Learns to Drive From Scratch in Trackmania" src="https://www.youtube.com/embed/SX08NT55YhA" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">AI Learns to Drive From Scratch in Trackmania</div>
      <div class="blog-video-author">Yosh</div>
    </div>
  </div>
</div>

## 4. My External RL Deep-Dive Articles

I also published a two-part walkthrough on Medium / Towards Data Science unpacking the **Deadly Triad** of reinforcement learning (function approximation + bootstrapping + off-policy learning):

- [**Introduction to the Deadly Triad Issue of Reinforcement Learning**](https://towardsdatascience.com/introduction-to-the-deadly-triad-issue-of-reinforcement-learning-53613d6d11db) — Why combining off-policy learning, bootstrapping, and function approximation can cause value divergence.
- [**Why Is There a Deadly Triad Issue and How to Handle It?**](https://k4ntz.medium.com/why-is-there-a-deadly-triad-issue-and-how-to-handle-it-e1839b1a8b40) — Practical stabilization mechanisms (target networks, replay buffers, double Q-learning, and architectural choices).

## 5. Recommended Blogs & Technical References

- [**Lil'Log (Lilian Weng)**](https://lilianweng.github.io/) — Consistently one of the clearest, deepest technical ML/RL/LLM blogs online.
- [**OpenAI Spinning Up in Deep RL**](https://spinningup.openai.com/) — Concise mathematical and practical guide to modern deep RL algorithms.
- [**Brian Douglas — Control Systems**](https://www.engineeringmediallc.com/) — Outstanding intuition on classical and optimal control theory.
- [**Distill.pub**](https://distill.pub/) — Interactive visual essays on neural networks, interpretability, and optimization.

## About My Paper Summaries

Alongside tutorials, this blog includes detailed **paper summaries** (see the *Paper Summaries* filter on the [Blog index](/blogs/)). Unlike high-level popularizations, these notes aim to preserve the core mathematical formulations, assumptions, and algorithmic structure so you can grasp a foundational paper quickly — with full credit always belonging to the original authors.
