---
title: "Code vs. Diffusion for 3D Printing: Building La Maison qui rend fou and Its Heroes with AI"
date: "12/21/2026"
category: "Case Studies"
tags: ["Case Studies", "3D Modeling", "CAD", "Blender", "Generative 3D", "3D Printing", "Apple Silicon"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/ai-assisted-cad-asterix.jpg"
description: "An engineering case study testing AI-assisted 3D modeling on an Apple M4 Pro: parametric Python and Blender scripts for La Maison qui rend fou versus procedural, clay, TripoSG, and TRELLIS.2 pipelines for Astérix and Obélix — complete with interactive 3D models and real print-prep failures."
---

<div class="paper-callout">
  <div class="paper-callout-label">Case Study · AI-Assisted 3D Modeling &amp; Print Prep · n = 1</div>
  <div class="paper-callout-title">Code vs. Diffusion: La Maison qui rend fou &amp; Astérix and Obélix</div>
  <div class="paper-callout-authors"><strong>Quentin Delfosse</strong> · Built locally on Apple M4 Pro (20-core GPU, 48 GiB unified memory) · Blender 5.2.6 LTS, Sculta 0.4.7, TripoSG, and TRELLIS.2 · Preview-only interactive 3D (no downloadable STL/3MF files)</div>
  <div class="paper-callout-links">
    <a href="#1-parametric-modeling-la-maison-qui-rend-fou">Part 1: The House</a>
    <a href="#2-organic-modeling-astérix-and-obélix">Part 2: The Figures</a>
    <a href="#3-when-code-wins-and-when-diffusion-wins">Key Takeaways</a>
    <a href="#bonus-blender-vs-sculta">Bonus: Sculta</a>
    <a href="#agent-guides">Agent Guides (.md) ↓</a>
    <!-- TODO(Quentin): uncomment once the scripts-only repo is public:
    <a href="https://github.com/k4ntz/TODO-REPO" target="_blank" rel="noopener noreferrer">Generation Scripts (GitHub)</a>
    -->
  </div>
</div>

I wanted a concrete project to test what AI-assisted CAD can actually produce for 3D printing today, beyond renders that break inside a slicer. I chose *La Maison qui rend fou* (*Les Douze Travaux d’Astérix*, 1976) because it splits cleanly into two opposite problems: a 3/4 cutaway building sized for a 256<sup>3</sup> mm Bambu Lab plate, and printable Astérix and Obélix figurines scaled to stand inside it.

The core result is simple. The same agentic coding workflow produces exact, print-ready architecture through code, yet hits a hard aesthetic ceiling on stylized cartoon characters. Single-image 3D diffusion reverses that trade-off—and shifts the engineering work from *modeling* to UV unwrapping, multi-view painting, watertight remeshing, and slicer prep.

*Scope note:* ML inference and session-level token numbers below are single runs (`n = 1`) on one Apple M4 Pro (48 GiB unified memory, Blender 5.2.6 LTS), while the Bonus Blender vs. Sculta build and render timings are medians over `n = 3` runs. Every low-level parameter, code snippet, and measured tolerance for Parts 1–3 lives in the downloadable Markdown guides linked in each section so you can hand any pipeline straight to an Antigravity agent.

## 1. Parametric Modeling: La Maison qui rend fou

For rigid, repetitive architecture, LLM-written code gives exact tolerances, effortless rescaling, and automated geometry checks. Moving from `trimesh` [@dawsonhaggerty2024trimesh] (v1) to native Blender `bpy`/`bmesh` (v2) upgraded the visual craft—3D extruded inscriptions (`S·P·Q·R`, `PLAN`, `LAISSEZ-PASSER A38`), subdivision details, organized collections, and procedural Cycles materials—without losing determinism. Everything here covers the empty house (with the hero image above previewing the final figurines inside).

| Metric | v1 — Python / `trimesh` | v2 — Native Blender `bpy` / `bmesh` |
| :--- | :--- | :--- |
| Scene structure | Flat material buckets | 15 collections, 32 procedural Cycles materials |
| Web GLB triangles | 64,432 (scale refs stripped) | 176,652 |
| Print STL triangles | 1 watertight shell (post-fix) | **242,180** (1 shell from 4,195 primitives) |
| Multi-color output | — | Single-assembly `.3mf` (**8 colors**) |
| Stair QA | 4/11 interior flights failed pre-fix → fixed | **12/12 flights, 101/101 steps** |
| Preview renderer | Three.js | Cycles Metal GPU (8 studio cameras) |

<div data-scientific-chart="cad-house-slider"></div>

<div class="cad-two-up">
  <figure>
    <img src="/images/blogs/ai-assisted-cad-asterix/house-v1-threejs-original.jpg" alt="Original v1 Three.js preview render of La Maison qui rend fou cutaway" loading="lazy" />
    <figcaption>Original v1 Three.js preview: flat shading and simpler profiles.</figcaption>
  </figure>
  <figure>
    <img src="/images/blogs/ai-assisted-cad-asterix/house-v2-exterior.jpg" alt="v2 Blender Cycles exterior 3/4 render showing the S·P·Q·R portico and LAISSEZ-PASSER A38 plinth plaque" loading="lazy" />
    <figcaption>v2 Blender Cycles exterior: arched grilled windows, balconies, <code>S·P·Q·R</code> portico, and plinth plaque.</figcaption>
  </figure>
</div>

### Real Bugs Between a Nice Render and a Printable Model

- **Hidden stair collisions → automated step QA:** Flat-topped arch supports poked up through lower treads and merged steps across 4 interior flights. Clamping every support beneath the sloped stair underside and running a 15-point-per-step check across all 12 flights (`101/101` steps) fixed all four. *(The interactive v1 preview uses the already-fixed final export.)*
- **Overlapping meshes → one-shell boolean union:** Interpenetrating visual boxes confuse slicers. Batch-unioning all solid primitives with `Manifold3D` [@lalish2024manifold] merges 64 visual meshes into a single watertight shell.
- **Floating-part slicer warnings → single-assembly `.3mf`:** Subtracting higher-priority color groups sequentially creates 8 non-overlapping parts. Wrapping them under one assembly build item stops Bambu Studio from asking to drop floating parts onto the plate.
- **Blank glTF colors in Blender 5.2:** Procedural ambient-occlusion and mix nodes cause Blender to drop `Base Color` on export. Flatten those shader links before exporting web GLBs.

<div class="cad-guide-strip">
  <span class="cad-guide-label">Reproduce Part 1</span>
  <a class="cad-guide-btn" href="/guides/ai-assisted-cad-asterix/parametric-blender-cad-agent-guide.md" download="parametric-blender-cad-agent-guide.md">Download Parametric CAD Agent Guide (.md) ↓</a>
</div>

<div data-scientific-chart="cad-house-viewer"></div>

## 2. Organic Modeling: Astérix and Obélix

Procedural code stalls quickly on expressive characters. Single-image 3D diffusion jumps straight to recognizable silhouettes (Astérix ~44 mm tall, Obélix ~55 mm tall, each on a beveled standing base), but clean *color* and *watertight* geometry still require real post-processing.

Both generative pipelines started from the exact same two studio reference views below. I skipped `Hunyuan3D-2.1` due to its EU/UK/South Korea restriction, and `TRELLIS.2` required manual Hugging Face approval for its `DINOv3` backbone (while `trellis2mlx` handled background removal locally with `rembg` U2-Net [@qin2020u2net]).

<div class="cad-two-up cad-ref-grid">
  <figure>
    <img src="/images/blogs/ai-assisted-cad-asterix/ref-asterix.jpg" alt="Clean studio reference image of Astérix holding the rolled blue form" loading="lazy" />
    <figcaption>Shared input: Astérix.</figcaption>
  </figure>
  <figure>
    <img src="/images/blogs/ai-assisted-cad-asterix/ref-obelix.jpg" alt="Clean studio reference image of Obélix with striped trousers and braids" loading="lazy" />
    <figcaption>Shared input: Obélix.</figcaption>
  </figure>
</div>

### Four-Pipeline Comparison (`n = 1` for ML runtimes)

| Pipeline | Model / Method | Weights | Runtime (n = 1) | Astérix STL (tris) | Obélix STL (tris) | Output formats | Colors |
| :--- | :--- | :---: | :--- | :---: | :---: | :--- | :--- |
| **1. Primitives** | Scripted Blender `bmesh` | — | Seconds (CPU, untimed) | 38,912 | 41,722 | STL, 3MF | 12 (A) / 10 (O) |
| **2. Clay v2** | Per-material voxel remesh + smooth | — | Tens of s (CPU, untimed) | 120,812 | 99,036 | STL, 3MF | 13 (A) / 11 (O) |
| **3a. `TripoSG` raw** | `VAST-AI/TripoSG` (505<sup>3</sup> SDF) | ~7.95 GB | A: 94.4 + 120.7 s<sup>†</sup> · O: 98.5 + 141.3 s<sup>†</sup> | 102,762 | 120,464 | STL | 1 (monochrome) |
| **3b. `TripoSG` painted** | 3a mesh + 6-view paint + eye patch | — (API) | Iterative (untimed) | 102,762 | 120,464 | GLB | Full RGB (2048<sup>2</sup> UV) |
| **4. `TRELLIS.2` 768** | `TRELLIS.2-4B` (`trellis2mlx`) + remesh | ~13.5 GB | A: 206.0 s · O: 333.9 s | 225,850 | 355,324 | STL, GLB | Full RGB (2048<sup>2</sup> PBR) |

<sup>†</sup>*`TripoSG` stages:* Diffusion (45 steps, CFG 7.0, seed 42) and cached-latent 505<sup>3</sup> decoding ran as two separate commands (`94.4 s` / `98.5 s` diffusion plus `120.7 s` / `141.3 s` decode, excluding ~4.5 s load time). Discrete counts in *Colors* reflect separate `.3mf` regions (`A` = Astérix, `O` = Obélix); `TripoSG` painted and `TRELLIS.2` store continuous RGB textures rather than quantized filament counts.

<figure class="blog-figure">
  <img src="/images/blogs/ai-assisted-cad-asterix/compare-painted-2x2.jpg" alt="2x2 comparison showing input reference images, Blender primitives baseline, Blender clay v2, and TripoSG with Blender multi-view paint" loading="lazy" />
  <figcaption>Top-left: input references. Top-right: Blender primitives (12/10-color .3mf). Bottom-left: Blender clay v2 (13/11-color .3mf). Bottom-right: <code>TripoSG</code> 505<sup>3</sup> + 6-view Blender paint.</figcaption>
</figure>

### 1. Procedural Primitives &amp; Voxel-Remesh Clay v2

Scripted figurines run in seconds on CPU and produce crisp, discrete AMS color splits (including 12 physical stripes on Obélix’s trousers), yet read immediately as stacked geometric shapes. Adding per-material voxel remeshing, volume-preserving Laplacian smoothing, and procedural cloth-fold displacement softens the seams without solving cartoon anatomy or facial charm.

<div class="cad-guide-strip">
  <span class="cad-guide-label">Reproduce Pipelines 1–2</span>
  <a class="cad-guide-btn" href="/guides/ai-assisted-cad-asterix/procedural-clay-figurines-agent-guide.md" download="procedural-clay-figurines-agent-guide.md">Download Procedural &amp; Clay Agent Guide (.md) ↓</a>
</div>

### 2. `TripoSG` 505<sup>3</sup> (Geometry-Only)

Running `VAST-AI/TripoSG` [@li2025triposg] (`fp16` DiT, `fp32` SDF VAE, `DINOv2` [@oquab2024dinov2]) locally on PyTorch MPS immediately jumped to expressive, film-faithful silhouettes. Caching diffusion latents lets you preview at depth 8 before re-decoding at depth 9 (`505³`), then simplifying and unioning onto a beveled base with `Manifold3D`—leaving only one missing piece: color.

<figure class="blog-figure">
  <img src="/images/blogs/ai-assisted-cad-asterix/triposg-raw-turnaround.jpg" alt="Four-view turnaround of raw monochrome TripoSG 505³ sculpts for Astérix and Obélix" loading="lazy" />
  <figcaption>Monochrome <code>TripoSG</code> 505<sup>3</sup> sculpts (front, 3/4, side 3/4, and back) after simplification and base union.</figcaption>
</figure>

### 3. Post-Painting `TripoSG` (6-View AI Projection + Eye Patch)

To paint the clean `TripoSG` meshes, I rendered 6 orthographic clay views plus float depth maps per character, repainted them into flat-matte images (via Nano Banana, silhouette IoU `0.981–0.995`), and projected them back using normal- and depth-weighted blending.

<div data-scientific-chart="cad-painting-pipeline"></div>

<figure class="blog-figure diagram-light">
  <img src="/images/blogs/ai-assisted-cad-asterix/paint-clay-grid-asterix.jpg" alt="Six orthographic clay views of Astérix used to drive flat-matte AI post-painting" loading="lazy" />
  <figcaption>The 6 orthographic clay renders driving Astérix’s flat-matte AI paint views (top: front, left, back; bottom: right, top-front 38°, top-back).</figcaption>
</figure>

Two fixes made the projection hold up close:

- **Eliminate UV self-overlap:** Blender’s Smart UV Project left `154` (Astérix) and `397` (Obélix) overlapping faces, smudging Astérix’s black tunic onto his wrist. Switching to `xatlas` [@young2024xatlas] plus 3D nearest-texel seeding for orphan triangles dropped overlaps to **0** on both.
- **Stop double-projected eyes:** Blending `0°` front and `38°` top-front views across the nose shadow split the pupils. Re-projecting one dedicated `+22°` close-up repaint—aligned outside the eye mask, color-matched along the skin perimeter, and recentered with a planar sclera fit—fixed both faces cleanly.

<div data-scientific-chart="cad-eyes-slider"></div>

<figure class="blog-figure">
  <img src="/images/blogs/ai-assisted-cad-asterix/paint-eye-patch-debug.jpg" alt="Four-panel debug strip of Astérix's +22 degree eye patch from base emission through aligned match, green blend mask, and 4x diff" loading="lazy" />
  <figcaption>Astérix’s <code>+22°</code> eye-patch diagnostics (left to right): base emission, aligned &amp; matched repaint, blended mask contour, and 4× amplified diff.</figcaption>
</figure>

<div class="cad-guide-strip">
  <span class="cad-guide-label">Reproduce Pipelines 3a–3b</span>
  <a class="cad-guide-btn" href="/guides/ai-assisted-cad-asterix/triposg-multiview-paint-agent-guide.md" download="triposg-multiview-paint-agent-guide.md">Download TripoSG + Paint Agent Guide (.md) ↓</a>
</div>

### 4. `TRELLIS.2-4B` 768 (Native Textured 3D)

`microsoft/TRELLIS.2-4B` [@xiang2025trellis2] with `DINOv3` [@simeoni2025dinov3] via MLX-native `trellis2mlx` [@lyons2026trellis2mlx] generates geometry and texture in one local run with zero swaps on 48 GiB unified memory. It avoids the multi-view painting stack, though the raw mesh still needed repair:

- **Bypassing faceting and leaks:** Default fast simplification flattened Obélix’s nose and belly and introduced non-manifold edges, while Blender’s OpenVDB leaked through Astérix’s open O-Voxel seams. Reconstructing directly from the decoded occupancy voxels via separable 3D morphological closing, hole filling, Gaussian smoothing, Lewiner marching cubes [@lewiner2003marching], `Manifold3D` simplification, and an MLX 2048<sup>2</sup> texture re-bake yielded smooth, single-shell watertight STLs.
- **Unretouched flaws (kept for fair comparison):** Obélix shows a stray third brown bow on his left bicep, speckled pale eyes, slightly grayish brows and forelock, and a tiny back-waistband notch; Astérix leans slightly backward at the knees. A discarded 512 `--no-cascade` ablation (`seed 7`, `156.1 s`, `n = 1`) gave cleaner eyes but softer geometry, contour rings on the nose, and a larger elbow artifact.

<div class="cad-guide-strip">
  <span class="cad-guide-label">Reproduce Pipeline 4</span>
  <a class="cad-guide-btn" href="/guides/ai-assisted-cad-asterix/trellis2-voxel-remesh-agent-guide.md" download="trellis2-voxel-remesh-agent-guide.md">Download TRELLIS.2 Remesh Agent Guide (.md) ↓</a>
</div>

<figure class="blog-figure">
  <img src="/images/blogs/ai-assisted-cad-asterix/compare-triposg-vs-trellis2.jpg" alt="Side-by-side comparison of painted TripoSG on top row and unretouched TRELLIS.2 768 on bottom row across front, heads, and back views" loading="lazy" />
  <figcaption>Top row: eye-fixed <code>TripoSG</code> + Blender paint (front, heads, back). Bottom row: unretouched <code>TRELLIS.2</code> 768 after voxel-closing remesh.</figcaption>
</figure>

<figure class="blog-figure">
  <img src="/images/blogs/ai-assisted-cad-asterix/compare-triposg-vs-trellis2-mono.jpg" alt="Clay-only geometry comparison of TripoSG 505³ on left and TRELLIS.2 768³ on right across front and back views" loading="lazy" />
  <figcaption>Geometry without texture: <code>TripoSG</code> (505<sup>3</sup>, left) versus remeshed <code>TRELLIS.2</code> (768<sup>3</sup>, right).</figcaption>
</figure>

<div data-scientific-chart="cad-figure-viewer"></div>

## 3. When Code Wins and When Diffusion Wins

Match the pipeline to whether your bottleneck is *constraints* or *expression*:

| Criterion | Parametric Code (`trimesh` / Blender `bpy`) | Single-Image 3D Diffusion (`TripoSG` / `TRELLIS.2`) |
| :--- | :--- | :--- |
| **Dimensional tolerances** | **Exact** (scripted clearances and automated QA). | **Approximate** (global rescaling plus added base only). |
| **Editability &amp; diffs** | **Clean** (Git diffs and repeatable parameter tweaks). | **Regenerate or patch** (seeds shift unrelated details). |
| **Watertightness** | **Deterministic** via `Manifold3D` boolean unions. | **Needs repair** (SDF cleanup or voxel closing). |
| **Multi-color FDM / AMS** | **Native** (crisp discrete `.3mf` filament regions). | **Extra step** (continuous RGB UV textures). |
| **Organic silhouette** | **Weak** (reads as stacked geometric shapes). | **Strong** (expressive poses, folds, and charm). |
| **Local compute &amp; access** | **Lightweight &amp; open** (CPU, zero weights). | **Heavier** (GPU/MPS; some models gated or region-restricted). |

To embed all 13 previews (12 original plus the Bonus Sculta follow-up) without bloating the page, each mesh was compressed with Draco and embedded 2048<sup>2</sup> WebP (`7.53 MB` total across all 13 GLBs) and served via self-hosted `@google/model-viewer` 4.4.0 [@google2026modelviewer] (`380.0 KiB` gzipped with Draco, zero external CDN requests, click-to-load, and 0 KB on every other page).

<div id="agent-guides" class="cad-guides-box">
  <div class="cad-guides-box-title">Downloadable Antigravity Agent Instruction Files</div>
  <p class="cad-guides-box-desc">Drop any guide below directly into a coding agent workspace. Each self-contained Markdown file includes the full CLI flags, parameters, exact tolerances, code patterns, web GLB export settings, and verification assertions omitted from this article.</p>
  <div class="paper-callout-links">
    <a href="/guides/ai-assisted-cad-asterix/parametric-blender-cad-agent-guide.md" download="parametric-blender-cad-agent-guide.md">01 · Parametric Blender CAD (.md) ↓</a>
    <a href="/guides/ai-assisted-cad-asterix/procedural-clay-figurines-agent-guide.md" download="procedural-clay-figurines-agent-guide.md">02 · Procedural &amp; Clay Figurines (.md) ↓</a>
    <a href="/guides/ai-assisted-cad-asterix/triposg-multiview-paint-agent-guide.md" download="triposg-multiview-paint-agent-guide.md">03 · TripoSG + 6-View Paint (.md) ↓</a>
    <a href="/guides/ai-assisted-cad-asterix/trellis2-voxel-remesh-agent-guide.md" download="trellis2-voxel-remesh-agent-guide.md">04 · TRELLIS.2 Voxel Remesh (.md) ↓</a>
  </div>
</div>

### The Staged Diorama

The final eye-fixed painted `TripoSG` figurines placed inside the v2 Blender cutaway, across duo, solo, and full-labyrinth views (click any render to open the lightbox filmstrip):

<div class="robotics-gallery cad-gallery-2x2" data-initial-count="8">
  <img src="/images/blogs/ai-assisted-cad-asterix/staged-entrance.jpg" alt="Astérix and Obélix (eye-fixed painted TripoSG) standing beneath the S·P·Q·R entrance portico of the v2 Blender house" loading="lazy" />
  <img src="/images/blogs/ai-assisted-cad-asterix/staged-guichets.jpg" alt="Astérix and Obélix facing the walnut guichet counters inside the cutaway" loading="lazy" />
  <img src="/images/blogs/ai-assisted-cad-asterix/staged-stairs.jpg" alt="Astérix and Obélix crossing the multi-level stair atrium with 101 verified steps across 12 flights" loading="lazy" />
  <img src="/images/blogs/ai-assisted-cad-asterix/staged-plan.jpg" alt="Astérix and Obélix near the upper-level PLAN directory board" loading="lazy" />
  <img src="/images/blogs/ai-assisted-cad-asterix/staged-prefect.jpg" alt="Astérix alone in the second-floor prefect's gallery beside the walnut desk stacked with scrolls and colored forms, Roman bust, and arched diamond-lattice windows" loading="lazy" />
  <img src="/images/blogs/ai-assisted-cad-asterix/staged-a38-swing.jpg" alt="Astérix alone on the first floor holding his rolled blue form between pedimented door A38 and the swinging clerk's arched rope-swing alcove" loading="lazy" />
  <img src="/images/blogs/ai-assisted-cad-asterix/staged-b65.jpg" alt="Obélix alone shrugging outside pedimented door B65 along the first-floor colonnade next to the walnut guichet bank" loading="lazy" />
  <img src="/images/blogs/ai-assisted-cad-asterix/staged-atrium-overview.jpg" alt="High-angle isometric cutaway overview of the entire staircase labyrinth with Astérix on the upper sky catwalk and Obélix on the ground floor" loading="lazy" />
</div>

## Bonus: Blender vs. Sculta

As a follow-up, I rebuilt the exact same 12-staircase, 914-object *La Maison qui rend fou* cutaway in **Sculta** `0.4.7` [@wrongnebula2026sculta]—a `2.9 MB` pure-Rust headless CAD engine for AI agents (`Sculta-Pipe` DSL, zero-GPU CPU renders, optional `sculta-mcp`). It matched Blender v2 within `0.1 mm` (`0.29%` STL volume delta) and passed `101/101` stair QA on the first run in **980 lines** (first authored via its `1.8 MB` WASM build, then benchmarked on the native binaries with byte-identical outputs; `n = 3` medians on M4 Pro):

| Metric | Blender `bpy` (v2) | Sculta `0.4.7` (CLI / MCP) |
| :--- | :--- | :--- |
| **Source &amp; cold build** | 2,622 LOC (`129.9 KB`) · `2.19 s` (`376 MiB`) | **980 LOC** (`94.5 KB`) · **`0.34 s`** (`46 MiB` — **6.5× faster**) |
| **1280×960 render** | Cycles `8.99 s` · EEVEE `1.33 s` warm | CPU raster **`0.40 s`** cold (**22.5×** vs. Cycles) · Hybrid Cycles `5.76 s` |
| **Warm preview** | — *(cold-starts per CLI call)* | CLI `393–415 ms` · **MCP `77–102 ms`** (`iso 512` / `quad 1024`) |
| **Web GLB &amp; stairs** | `762.7 KiB` Draco (`32/32` raw mats dropped) · `101/101` | **`667.9 KiB`** Draco (`252` shared meshes, `0/32` dropped) · `101/101` |
| **Payload per agent edit** | `330 B` render / `8.8 KB` build stdout | Clean 5-part MCP: **`254 B`** (`~64` est. tok) · Full house MCP: **`269 KB`** *(98.5% auto-lint)* |
| **Session effort (`n = 1`)** | `16.1 min`, `86K` out tok *(no install)* | **`4.6 min`** authoring (`9.4 min` w/ setup), `108K` out tok total |

### Should You Use Sculta Instead of Blender?

**Not as a full replacement—use Sculta as a faster parametric CAD engine, and keep Blender for final renders and organic work.**

- **Use Sculta CLI** for agentic rigid-body CAD loops: sub-second builds, strict manifold checks, clean glTF colors, and `0.40 s` zero-GPU previews (pipe stdout to `head -n 1` to keep context tiny).
- **Use Sculta MCP** for small, clearance-clean assemblies (`~64` est. tokens/edit, `0.09 ms` checkpoints); on large overlapping builds, `v0.4.7`’s `265 KB` auto-lint payload makes the CLI much cheaper.
- **Keep Blender** for studio lighting, procedural shaders, gleaming metals, real fonts (vs. Sculta’s 5×7 block `text3d`), and organic/sculpted meshes.
- **Keep `Manifold3D` for printing:** Sculta `0.4.7`’s raw `.3mf` writes 914 separate uncolored items, so multi-color Bambu `.3mf` and 1-shell STL prep stay shared.

<div data-scientific-chart="cad-sculta-slider"></div>

<div data-scientific-chart="cad-sculta-viewer"></div>

> *Attribution &amp; scope note:* Astérix, Obélix, and *La Maison qui rend fou* (*Les Douze Travaux d’Astérix*, 1976) are the intellectual property of Les Éditions Albert René. This project is strictly a non-commercial, educational fan-art engineering study; no printable STL/3MF files are distributed here, and the embedded web previews are low-footprint Draco/WebP inspection models only.
