---
title: "Building reproducible GPU environments for PyTorch and JAX with Docker"
date: "11/12/2020"
category: "Tutorials"
tags: ["Tutorials", "Docker", "ML Infrastructure", "PyTorch", "JAX", "uv"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/docker-for-ml-research.jpg"
description: "Ship reproducible GPU experiments across lab servers and clusters with practical Docker patterns, NVIDIA GPU passthrough, and fast PyTorch/JAX builds powered by uv."
---

Docker lets you package code together with its exact OS libraries, CUDA runtime, and Python packages inside an isolated **container** — without modifying the host operating system. You can think of it as a *generalized virtual environment*: whereas `venv` or `uv` isolates Python dependencies, Docker also pins system-level dependencies (`apt` packages, compilers, rendering libraries, CUDA/cuDNN).

Unlike a full virtual machine — which emulates an entire guest OS and carries substantial overhead — a Docker container shares the host Linux kernel directly, making startup near-instant and allowing direct, full-speed access to NVIDIA GPUs.

## Why Use Docker in an ML Lab?

- **Exact reproducibility:** Pin system libraries, CUDA versions, and Python dependencies in one plain-text `Dockerfile` that teammates and reviewers can rebuild identically.
- **Fast cluster deployment:** Build once and move effortlessly between your workstation and shared GPU servers.
- **Zero host breakage:** Experiment with system packages or framework upgrades without breaking anyone else's code (or your own).

## Images vs. Containers

The single most important mental model in Docker is the distinction between an **image** and a **container**:

- An **image** is an immutable blueprint (analogous to compiled source code or a class definition) bundling the OS userland, system tools, and Python stack (e.g. PyTorch, JAX, OpenCV).
- A **container** is a live **instance** created from an image (analogous to a running process or object). You can launch multiple independent containers simultaneously from the same image.

### Getting an Image

There are two standard ways to obtain an image:

1. **Pull a pre-built image** from [Docker Hub](https://hub.docker.com/) or the NVIDIA NGC catalog:
   ```bash
   docker pull python:3.11-slim
   # Or an official CUDA runtime image for GPU experiments
   docker pull nvidia/cuda:12.4.1-cudnn-runtime-ubuntu22.04
   ```
2. **Build your own image** from a `Dockerfile` in your project directory:
   ```bash
   docker build -t my-rl-env:latest .
   ```

## Running Containers (`docker run`)

`docker run` instantiates a container from an image and executes a command inside it. If the image is not present locally, Docker automatically pulls it first.

```bash
docker run [OPTIONS] IMAGE[:TAG] [COMMAND]
```

For example, running a Python script baked into an image named `cvdetect`:

```bash
docker run --rm cvdetect python3 /workspace/detection.py --camera 1
```

To open an interactive shell inside a container, pass `-it` (interactive + pseudo-TTY):

```bash
docker run --rm -it \
  --gpus all \
  -v "$(pwd):/workspace" \
  -w /workspace \
  --name jax-exp \
  my-rl-env:latest bash
```

### Essential `docker run` Flags

| Flag | Purpose |
| :--- | :--- |
| `-it` | Attach an interactive terminal (`bash` / `zsh`) inside the container. |
| `--rm` | Automatically remove the container once it exits so dead containers don't pile up on shared servers. |
| `-v host/dir:/container/dir` | Bind-mount a host directory so datasets, code edits, and checkpoints persist after the container exits. |
| `--gpus all` (or `--gpus '"device=0,1"'`) | Expose NVIDIA GPUs via the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html). Pin specific GPU IDs on shared servers! |
| `--name my_run` | Assign a human-readable container name instead of a random one. |
| `--shm-size=16g` | Increase `/dev/shm` size — crucial for multi-worker PyTorch `DataLoader`s. |

## Everyday Management Cheat Sheet

| Task | Command |
| :--- | :--- |
| List local images | `docker images` |
| Remove an image *(stop/remove its containers first)* | `docker rmi IMAGE_NAME` |
| List running containers | `docker ps` |
| List **all** containers (running + stopped) | `docker ps -a` |
| Attach a second shell to a running container | `docker exec -it CONTAINER_NAME bash` |
| View container stdout/stderr logs | `docker logs -f CONTAINER_NAME` |
| Remove a stopped container | `docker rm CONTAINER_NAME` |

## Writing a Modern ML `Dockerfile` (PyTorch / JAX + `uv`)

Writing a [`Dockerfile`](https://docs.docker.com/reference/dockerfile/) is by far the best way to create images: it is lightweight, version-controlled in Git, and completely transparent. Pairing Docker with [`uv`](https://docs.astral.sh/uv/) makes dependency installation orders of magnitude faster than legacy `pip` builds.

```dockerfile
# Start from an official CUDA + Ubuntu base image
FROM nvidia/cuda:12.4.1-cudnn-runtime-ubuntu22.04

# Copy the standalone uv binary directly from Astral's official image
COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

# Prevent interactive apt prompts and keep Python output unbuffered
ENV DEBIAN_FRONTEND=noninteractive \
    PYTHONUNBUFFERED=1 \
    UV_LINK_MODE=copy

# Install minimal system tools (e.g. git, ffmpeg, OpenGL libs for RL rendering)
RUN apt-get update && apt-get install -y --no-install-recommends \
    git build-essential libgl1 libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /workspace

# Install Python + dependencies first so Docker caches this layer when only code changes
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev

# Copy project source code
COPY . .

# Default command (e.g. run a PyTorch or JAX training script via uv)
CMD ["uv", "run", "python", "train.py"]
```

> **Tip for JAX & PyTorch:** Putting `COPY pyproject.toml uv.lock ./` and `RUN uv sync` *before* `COPY . .` lets Docker reuse the cached dependency layer (including heavy CUDA wheels like `torch` or `jax[cuda12]`) every time you tweak your training scripts, cutting rebuilds from minutes to seconds.

### Core `Dockerfile` Instructions

- **`FROM`** — Selects the base image to build upon.
- **`RUN`** — Executes shell commands at build time (installing system packages or Python wheels).
- **`ENV`** — Sets persistent environment variables inside the image.
- **`WORKDIR`** — Sets the working directory for subsequent instructions and container startup.
- **`COPY`** — Copies local files or directories into the image (prefer `COPY` over `ADD` unless you specifically need automatic tar extraction).

### What About `docker commit`?

Docker also allows snapshotting a modified running container into a new image:

```bash
docker commit my_container_test my_snapshot:latest
```

While handy in an emergency, **prefer updating your `Dockerfile` over `docker commit`**. Because committed images hide the exact sequence of commands used to build them, they quickly become unmaintainable "black boxes" that cannot be audited or reproduced cleanly months later.
