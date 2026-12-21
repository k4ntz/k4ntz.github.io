---
title: "Naming GPU training runs with live ETAs on shared lab servers"
date: "07/13/2021"
category: "Tutorials"
tags: ["Tutorials", "ML Infrastructure", "JAX"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/rtpt-shared-gpu-clusters.jpg"
description: "Stop guessing whose mystery python process is hogging GPU 3: rename training runs dynamically with your initials, experiment tag, and live remaining ETA via rtpt."
---

When several researchers share a multi-GPU compute server, running `gpustat` or `nvidia-smi` quickly turns into a wall of anonymous `python` processes. Nobody knows whose job is occupying GPU 3, what experiment it is running, or whether it will finish in ten minutes or three days.

[**`rtpt`**](https://github.com/ml-research/rtpt) [@delfosse2020rtpt] (Remaining Time to Process Title), developed at the AIML Lab, solves this in three lines of Python: it dynamically rewrites your OS process title to show your **initials**, **experiment name**, and **estimated remaining time** right inside `gpustat`, `htop`, and `ps`.

## Before & After on a Shared Server

Without `rtpt`, [`gpustat`](https://github.com/wookayin/gpustat) [@choi2016gpustat] only shows generic `python` processes with no context:

<figure class="blog-figure">
  <img src="/images/blogs/rtpt_off.png" alt="gpustat output on a shared GPU server without rtpt showing anonymous python processes" />
  <figcaption>Without rtpt: anonymous <code>python</code> jobs give no indication of owner, experiment, or ETA.</figcaption>
</figure>

Once the group uses `rtpt`, every GPU line becomes immediately legible at a glance — showing who owns the run, what is training, and how much time remains:

<figure class="blog-figure">
  <img src="/images/blogs/rtpt_on.png" alt="gpustat output with rtpt active showing initials, experiment name, and remaining time" />
  <figcaption>With rtpt active: initials, experiment name, and remaining time appear directly in <code>gpustat</code> (click to enlarge).</figcaption>
</figure>

<figure class="blog-figure">
  <img src="/images/blogs/rtpt_on_filled.png" alt="Busy multi-GPU cluster monitored via gpustat with rtpt process titles" />
  <figcaption>Even on a fully loaded multi-GPU server, every job stays identifiable at a glance.</figcaption>
</figure>

## Installation

Install `rtpt` into your environment using [`uv`](https://docs.astral.sh/uv/) (recommended for fast, reproducible Python environments) or standard `pip`:

```bash
# With uv
uv add rtpt

# Or with pip
pip install rtpt
```

## Minimal Usage Example

Instantiate `RTPT` with your initials, a short experiment name, and the total number of outer iterations (epochs or update steps). Call `rtpt.start()` before the loop and `rtpt.step()` at the end of each iteration:

```python
from rtpt import RTPT
import random
import time

# Create RTPT tracker
rtpt = RTPT(name_initials="QD", experiment_name="TestingRTPT", max_iterations=10)

# Rename process and start timing
rtpt.start()

for epoch in range(10):
    time.sleep(4)
    loss = random.random()

    # Update remaining-time estimate (optional short subtitle)
    rtpt.step(subtitle=f"loss={loss:2.2f}")
```

## Integrating into PyTorch or JAX Training Loops

`rtpt` adds negligible overhead because it only updates the process title once per outer iteration — making it equally clean inside PyTorch epoch loops or JIT-compiled JAX RL rollouts:

```python
from rtpt import RTPT

num_updates = 500
rtpt = RTPT(name_initials="QD", experiment_name="JAXAtari_PPO", max_iterations=num_updates)
rtpt.start()

for update in range(num_updates):
    # train_step can be a PyTorch epoch or a jax.jit-compiled rollout + update
    metrics = train_step(state, rng)
    rtpt.step(subtitle=f"ret={float(metrics['return']):.1f}")
```

## Shared Cluster Best Practices

- **Keep names concise:** Linux caps visible process titles in `gpustat` / `ps`, so short experiment names (`SCoBots_Pong`, `JAXAtari_PPO`) avoid truncation.
- **Pair with `gpustat --watch`:** Running `gpustat -i 2` gives a clean live dashboard of VRAM usage, utilization, and remaining time across all GPUs.
- **Pin GPUs explicitly:** Always launch with `CUDA_VISIBLE_DEVICES=0` (or inside a Docker container with `--gpus '"device=0"'`) so your PyTorch or JAX process never pre-allocates memory on another researcher's GPU. For JAX specifically, set `XLA_PYTHON_CLIENT_PREALLOCATE=false` when sharing a GPU.
- **Run inside `tmux` or `screen`:** Detach safely without interrupting long experiments.
