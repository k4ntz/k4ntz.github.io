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
    <a href="#4-blender-vs-sculta">Blender vs. Sculta</a>
    <a href="#agent-guides">Agent Guides (.md) ↓</a>
    <!-- TODO(Quentin): uncomment once the scripts-only repo is public:
    <a href="https://github.com/k4ntz/TODO-REPO" target="_blank" rel="noopener noreferrer">Generation Scripts (GitHub)</a>
    -->
  </div>
</div>

I wanted a concrete project to test what AI-assisted CAD can actually produce for 3D printing today, beyond renders that break inside a slicer. I chose *La Maison qui rend fou* (*Les Douze Travaux d’Astérix*, 1976) because it splits cleanly into two opposite problems: a 3/4 cutaway building sized for a 256<sup>3</sup> mm Bambu Lab plate, and printable Astérix and Obélix figurines scaled to stand inside it.

The core result is simple. The same agentic coding workflow produces exact, print-ready architecture through code, yet hits a hard aesthetic ceiling on stylized cartoon characters. Single-image 3D diffusion reverses that trade-off—and shifts the engineering work from *modeling* to UV unwrapping, multi-view painting, watertight remeshing, and slicer prep.

*Scope note:* ML inference and session-level token numbers below are single runs (`n = 1`) on one Apple M4 Pro (48 GiB unified memory, Blender 5.2.6 LTS), while the Blender vs. Sculta build and render timings in Section 4 are medians over `n = 3` runs. Every low-level parameter, code snippet, and measured tolerance for Parts 1–3 lives in the downloadable Markdown guides linked in each section so you can hand any pipeline straight to an Antigravity agent.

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

To embed all 13 previews (12 original plus the Section 4 Sculta follow-up) without bloating the page, each mesh was compressed with Draco and embedded 2048<sup>2</sup> WebP (`7.53 MB` total across all 13 GLBs) and served via self-hosted `@google/model-viewer` 4.4.0 [@google2026modelviewer] (`380.0 KiB` gzipped with Draco, zero external CDN requests, click-to-load, and 0 KB on every other page).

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

## 4. Blender vs. Sculta

After finishing the post above, I recreated the exact same *La Maison qui rend fou* cutaway in **Sculta** `0.4.7` [@wrongnebula2026sculta]—a `2.9 MB` pure-Rust headless 3D engine (GPL-3.0-or-later) built specifically for AI agents as an alternative to headless Blender. It replaces `bpy` Python scripts with a concise declarative pipe language (`Sculta-Pipe`), strict manifold checking, native zero-GPU PNG rendering, and an optional stdio MCP server (`sculta-mcp`).

I kept every architectural datum and element identical to Blender v2: all 12 staircases (`101` steps), 58 diamond-lattice windows, 10 Juliet balconies, 15 spiral-fluted porphyry columns, the triple-arched portico, both guichet banks, Venus de Milo, both Roman busts, the swinging clerk’s alcove, 3 pedimented doors, the `PLAN` tablet, and 10 crimson arrows. The entire building fits in one standalone **980-line** `.sculta` file (`0` warnings, `0` non-manifold edges, `boolean_approximate = false`)—using concave zero-boolean `extrude2d` Roman arches, one-expression twisted `sweep` columns, one-line `intersect()` clipping for the 45° window lattices, and `inst()` mesh sharing across repeated motifs.

*(Runtime note: on macOS, the ad-hoc signed native binary initially hit corporate Santa, so the model was first authored against Sculta’s official 1.8 MB browser WASM build via offline headless Chrome—`572.9 ms` eval—then re-run on the approved native `sculta` and `sculta-mcp` binaries below. Native and WASM matched to the exact byte count on GLB, STL, and 3MF, and `Manifold3D` metrics were identical; two consecutive native runs produced byte-identical GLB SHA-256 hashes.)*

### Geometry &amp; Print Parity

| Metric | v2 — Blender `bpy` / `bmesh` | v3 — Sculta-Pipe (`0.4.7` native) |
| :--- | :--- | :--- |
| **Core source LOC** *(code-only)* | 2,622 *(2,210)* | **980** *(749 — 2.95× fewer)* |
| **Core source bytes** | 129,872 B *(49.5 B/line)* | **94,488 B** *(96.4 B/line — 1.37× smaller)* |
| **Cold build + export** *(no render, `n = 3`)* | 2,193.0 ms *(376.1 MiB RSS)* | **335.2 ms** *(**46.3 MiB** RSS — 6.5× faster)* |
| **GLB missing `baseColor`** | 32/32 raw → 0 flattened | **0/32 raw** *(core glTF 2.0)* |
| **Raw / Draco web GLB** | 7.59 MB / 762.7 KiB | **3.09 MB / 667.9 KiB** *(252 shared meshes / 914 objects)* |
| **Dimensions (W × D × H)** | 245.5 × 224.7 × 252.6 mm | **245.6 × 224.6 × 252.5 mm** *(fits 256<sup>3</sup> plate)* |
| **`Manifold3D` 1-shell STL** | 242,180 tris · 2,759.8 cm<sup>3</sup> | **168,002 tris · 2,751.86 cm<sup>3</sup>** *(0.29% vol. delta)* |
| **8-color Bambu `.3mf`** *(1 build item)* | 3.04 MB | **2.50 MB** *(10.85 MB raw uncolored, 914 items)* |
| **Stair QA** *(12 flights, 15 pts/step)* | **101/101 PASS** | **101/101 PASS** *(first run)* |

<div data-scientific-chart="cad-sculta-viewer"></div>

### Rendering Speed &amp; Visual Quality

All `1280×960` renders below share the exact same camera (`fov_y = 40.09°`) on the Apple M4 Pro (`n = 3` medians, excluding one-time installation). Blender’s empty cold start alone takes `564.4 ms` (`227.9 MiB` RSS)—longer than Sculta takes to evaluate the entire 914-object house and write a GLB.

| Mode / task | Median wall (`n = 3`) | Peak RSS | PNG size | Notes |
| :--- | :---: | :---: | :---: | :--- |
| **Blender Cycles** 64 spp (`1280×960`, Metal GPU) | 8.99 s | 2,859.9 MiB | 1.66 MB | Best lighting, soft shadows, procedural AO/bump, gold brass |
| **Hybrid:** Sculta GLB → Cycles 64 spp (`1280×960`) | 5.76 s | 2,914.4 MiB | 1.66 MB | 1.56× faster than procedural Cycles; flat PBR + block font |
| **Blender EEVEE** 32 spp (`1280×960`, Metal GPU) | 1.33 s | 523.5 MiB | 1.81 MB | Run 1 took 4.48 s (shader compile), then 1.33 / 1.31 s |
| **Sculta CLI** CPU raster (`1280×960`, cold) | **0.40 s** | **149.3 MiB** | **682 KB** | **22.5×** faster than Cycles, **3.3×** vs. warm EEVEE; incl. re-eval |
| **Sculta CLI** cold: `iso 512` / `1024` / `quad 1024` | 393 / 400 / 415 ms | ~149 MiB | 226–663 KB | Zero GPU, silhouette outlines |
| **Sculta MCP** warm: `iso 512` / `1024` / `quad 1024` | **77 / 85 / 102 ms** | — | 226–663 KB | **4.1×–5.1×** faster than CLI; byte-identical PNG SHA-256 |

<figure class="blog-figure">
  <img src="/images/blogs/ai-assisted-cad-asterix/sculta-render-benchmark-2x2.jpg" alt="2x2 aligned 1280x960 rendering comparison of Blender Cycles 64 spp, Blender EEVEE 32 spp, hybrid Sculta GLB rendered in Cycles, and Sculta 0.4.7 native CPU rasterizer" loading="lazy" />
  <figcaption>Pixel-aligned 1280×960 comparison (Apple M4 Pro, median of 3 runs). Top-left: Blender Cycles 64 spp (8.99 s). Top-right: Blender EEVEE 32 spp (1.33 s warm). Bottom-left: Sculta GLB rendered in Cycles (5.76 s). Bottom-right: Sculta native zero-GPU rasterizer (0.40 s, same engine as <code>sculta-mcp</code>).</figcaption>
</figure>

<div data-scientific-chart="cad-sculta-slider"></div>

<div class="cad-two-up">
  <figure>
    <img src="/images/blogs/ai-assisted-cad-asterix/sculta-portico-cycles.jpg" alt="Close-up Cycles render of the Sculta portico showing twisted spiral-fluted columns, straight travertine columns, smooth arch rings, and 5x7 pixel-block S.P.Q.R lettering" loading="lazy" />
    <figcaption>Sculta portico rendered in Cycles: crisp twisted <code>sweep</code> flutes and gleaming brass, paired with smooth arch rings and the built-in 5×7 block font (<code>S.P.Q.R</code>, no middle dot).</figcaption>
  </figure>
  <figure>
    <img src="/images/blogs/ai-assisted-cad-asterix/sculta-native-quad.jpg" alt="Sculta 0.4.7 native four-view zero-GPU studio render showing front, right, top, and isometric views of La Maison qui rend fou" loading="lazy" />
    <figcaption>Sculta’s built-in 4-view <em>ligne-claire</em> raster preview: instant geometry QA with crisp depth silhouettes, though metallic brass renders dark brown without an environment map.</figcaption>
  </figure>
</div>

### Token &amp; Payload Consumption

Line count alone exaggerates code compression here: dense one-line `Sculta-Pipe` expressions pack nearly twice as many bytes per line as Python (`96.4` vs. `49.5 B/line`), so the standalone source is **1.37× smaller** (`1.65×`, or `78,642 B`, if the 313 inline `mat(...)` calls were reused by name). On the wire, the real differentiator is **tool-response overhead** *(exact UTF-8 bytes plus rough `chars / 4` estimates; no local `tiktoken` was installed)*:

| Call / artifact | UTF-8 bytes | `chars / 4` est. | Notes |
| :--- | :---: | :---: | :--- |
| One-time schema: `sculta spec` / `sculta-mcp` `tools/list` | 1,873 B / 3,582 B | ~468 / ~896 | Blender uses existing shell/file tools (`0 B` extra) |
| **Blender CLI** — full build / 1 render stdout | 8,843 B / **330 B** | ~2.2K / **~82** | 151 lines / 5 lines (images read separately) |
| **Sculta CLI** — `eval` full house stdout (`--json`) | 56,098 B (191.7 KB) | ~14.0K (~47.9K) | 485 lines; trimmable to ~40 B via `head -n 1` |
| **Sculta MCP** — clean 5-part `eval` / 1-part delta (`0` lint) | 979 B / **254 B** | ~245 / **~64** | `0.29 ms` / `0.25 ms` — ideal case |
| **Sculta MCP** — `tx(checkpoint)` / `inspect(port_sp_c)` | **46 B** / 1,021 B | **~12** / ~255 | `0.09 ms` / `0.11 ms` (CoW snapshot + CAD facts) |
| **Sculta MCP** — `tx(rollback)` on full house | 50,295 B | ~12.6K | `0.61 ms`; re-lists all 241 parts (no lint) |
| **Sculta MCP** — full house `eval` *(auto-lint)* | 321,209 B | ~80.3K | `56.1 KB` scene + **`265.1 KB`** (2,250 lint lines) |
| **Sculta MCP** — 1-part delta on full house *(auto-lint)* | 269,099 B | ~67.3K | `4.0 KB` delta + **`265.1 KB`** (**98.5%** lint) |

On a **clean 5-part scene** with zero overlaps, `sculta-mcp` is remarkably lean (`~64` est. tokens per edit). On our **914-object architectural house**—where trim, walls, and window jambs intentionally overlap prior to `Manifold3D` union—`sculta-mcp` `0.4.7` appends all **2,250** `lint[WARN|...]` lines (`265.1 KB`) to *every* `eval` reply, even a `0.19 ms` single-part tweak (and `export` returns `145–151 B` of text plus an inline base64 PNG of `302K–884K` chars, billed as vision image tokens in VLM clients rather than raw text).

For **actual session cost**, the table below sums the exact API tokens logged in the conversation transcript (`n = 1`). Here *uncached new input* excludes both `cache_read_tokens` and each task’s single cold cache-miss turn (`379,846` for Blender v2; `163,942` for Sculta v3). Both v2 and v3 started from existing millimeter coordinates rather than from scratch, `output_tokens` includes reasoning tokens, and Sculta v3 was authored via CLI/WASM because `sculta-mcp` was approved afterward.

| Session task *(exact API log, `n = 1`)* | Turns | Wall time | Includes install? | Output tokens | Uncached new input |
| :--- | :---: | :---: | :--- | :---: | :---: |
| `v1 trimesh` *(from scratch + web search)* | 87 | 33.6 min | Yes (~91 s `brew` for Blender) | 200,645 | 411,966 |
| **`v2 Blender` rewrite** *(from v1)* | 23 | 16.1 min | **No** (Blender already installed) | **86,098** | **128,637** |
| **`v3 Sculta` turn** *(from v2, total)* | 24 | **9.4 min** | **Yes** (55 s download + 1.8 min WASM setup) | 107,869 | 221,023 |
| ↳ *Sculta setup, docs, Santa hit &amp; WASM runner* | *12* | *2.7 min* | *One-time onboarding* | *20,042* | *107,630* |
| ↳ *Author 6 `.sculta` files + eval + 7 views* | *5* | **4.6 min** | *No* | *67,195* | *74,308* |
| ↳ *`Manifold3D` post-process + Cycles compare* | *7* | *2.0 min* | *No* | *20,632* | *39,085* |

### Where Each Tool Wins

- **Sculta CLI** shines for rapid parametric iteration on complex buildings: sub-second builds (`0.34 s`), strict `WT=ok NM=0 B=0` guarantees, clean glTF exports with `0/32` dropped colors, `0.40 s` custom-camera QA renders, and full control over stdout filtering (piping to `head -n 1` keeps context tiny).
- **Sculta MCP** shines for small, clearance-clean mechanical assemblies (`~64` est. tokens per delta, `0.09 ms` checkpoints, `77 ms` inline previews), but on large overlapping architectural scenes `v0.4.7`’s unconditional `265 KB` lint output makes the CLI far cheaper per turn—and note `sculta-mcp` `0.4.7` omits `--camera FILE` and uses `units("mm")` inside the script rather than a `unit` argument.
- **Blender (`bpy` + Cycles / EEVEE)** remains unmatched for final beauty rendering (global illumination, procedural AO/bump shaders, soft shadows, gleaming metallic brass) and real system typography (Copperplate serif vs. Sculta’s 5×7 pixel-block `text3d`).
- **Slicer prep stays shared:** Sculta `0.4.7`’s raw `.3mf` (`10.85 MB`) writes 914 separate `<build><item>` entries with no `<components>` wrapper and no `<basematerials>` colors (and raw `.stl` emits 1,556 overlapping bodies), so both Blender and Sculta still pass through `Manifold3D` for the 1-shell STL and 1-item 8-color Bambu `.3mf`.

> *Attribution &amp; scope note:* Astérix, Obélix, and *La Maison qui rend fou* (*Les Douze Travaux d’Astérix*, 1976) are the intellectual property of Les Éditions Albert René. This project is strictly a non-commercial, educational fan-art engineering study; no printable STL/3MF files are distributed here, and the embedded web previews are low-footprint Draco/WebP inspection models only.
