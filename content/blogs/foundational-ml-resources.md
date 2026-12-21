---
title: "Visual intuition for neural networks: curated ML explainers and talks"
date: "10/19/2019"
category: "Learning Guides"
tags: ["Learning Guides", "Deep RL", "Reinforcement Learning"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/foundational-ml-resources.jpg"
description: "Hand-picked visual explainers, interactive neural network sandboxes, and neuroscience-inspired talks for building deep intuition in modern machine learning."
---

Building strong intuition before diving into dense equations makes machine learning and deep learning dramatically easier to retain. Below is a curated collection of the visual explainers, interactive playgrounds, neuroscience-inspired talks, and essays I regularly share with students starting out in ML. *(Looking specifically for RL? See the companion [Reinforcement Learning Resources](/blogs/reinforcement-learning-resources/) guide.)*

## 1. Intuition Behind Neural Networks

Start with these four visual explainers covering perceptrons [@rosenblatt1958perceptron], internal representations, universal approximation [@hornik1989multilayer], and the Transformer architecture [@vaswani2017attention]:

<div class="blog-video-grid">
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="3Blue1Brown — But what is a neural network?" src="https://www.youtube.com/embed/aircAruvnKk" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">But what is a neural network?</div>
      <div class="blog-video-author">3Blue1Brown</div>
    </div>
  </div>
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="vcubingx — What happens inside a neural network?" src="https://www.youtube.com/embed/-at7SLoVK_I" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">What happens inside a neural network?</div>
      <div class="blog-video-author">vcubingx</div>
    </div>
  </div>
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="The AI Hacker — Illustrated Guide to Transformers" src="https://www.youtube.com/embed/4Bdc55j80l8" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">Illustrated Guide to Transformers Neural Network</div>
      <div class="blog-video-author">The AI Hacker</div>
    </div>
  </div>
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="Emergent Garden — Why Neural Networks can learn almost anything" src="https://www.youtube.com/embed/0QczhVg5HaI" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">Why Neural Networks can learn (almost) anything</div>
      <div class="blog-video-author">Emergent Garden</div>
    </div>
  </div>
</div>

> **Hands-on exercise:** Once you have watched the first two videos, open the [**TensorFlow Playground**](https://playground.tensorflow.org/) [@smilkov2017direct] directly in your browser. Experiment with the **number of hidden layers**, **neurons per layer**, **activation functions**, and **input features** to watch how decision boundaries deform across classification tasks in real time.

## 2. Biological vs. Artificial Intelligence

How do artificial neural networks compare to biological neurons, associative memory [@hopfield1982neural], and cortical organization?

<div class="blog-video-grid">
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="Artem Kirsanov — Dendrites: Why Biological Neurons Are Deep Neural Networks" src="https://www.youtube.com/embed/hmtQPrH-gC4" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">Dendrites: Why Biological Neurons Are Deep Neural Networks</div>
      <div class="blog-video-author">Artem Kirsanov</div>
    </div>
  </div>
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="Layerwise Lectures — Hopfield Networks" src="https://www.youtube.com/embed/piF6D6CQxUw" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">Hopfield Networks: How Memories Are Stored</div>
      <div class="blog-video-author">Layerwise Lectures</div>
    </div>
  </div>
  <div class="blog-video-card">
    <div class="video-embed">
      <iframe title="Artem Kirsanov — How Your Brain Organizes Information" src="https://www.youtube.com/embed/9qOaII_PzGY" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" loading="lazy"></iframe>
    </div>
    <div class="blog-video-meta">
      <div class="blog-video-title">How Your Brain Organizes Information</div>
      <div class="blog-video-author">Artem Kirsanov</div>
    </div>
  </div>
</div>

## 3. Recommended ML Blogs & Next Steps

- [**Lil'Log (Lilian Weng)**](https://lilianweng.github.io/) [@weng2018lillog] — Consistently one of the clearest, deepest technical ML, deep learning, and LLM blogs online.
- [**Distill.pub**](https://distill.pub/) — Interactive visual essays on neural networks, interpretability, and optimization.
- [**Reinforcement Learning Resources**](/blogs/reinforcement-learning-resources/) — Companion guide covering RL fundamentals, the Deadly Triad, and control theory references.

Alongside these learning guides, this blog features detailed **paper summaries** (see the *Paper Summaries* filter on the [Blog index](/blogs/)) preserving core mathematical formulations, experimental findings, and interactive figures — with full credit always belonging to the original authors.
