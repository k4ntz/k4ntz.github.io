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
  <div class="paper-callout-authors"><strong>Quentin Delfosse</strong> · Built locally on Apple M4 Pro (20-core GPU, 48 GiB unified memory) · Blender 5.2.6 LTS, TripoSG, and TRELLIS.2 · Preview-only interactive 3D (no downloadable STL/3MF files)</div>
  <div class="paper-callout-links">
    <a href="#1-parametric-modeling-la-maison-qui-rend-fou">Part 1: The House</a>
    <a href="#2-organic-modeling-astérix-and-obélix">Part 2: The Figures</a>
    <a href="#3-when-code-wins-and-when-diffusion-wins">Key Takeaways</a>
    <!-- TODO(Quentin): uncomment once the scripts-only repo is public:
    <a href="https://github.com/k4ntz/TODO-REPO" target="_blank" rel="noopener noreferrer">Generation Scripts (GitHub)</a>
    -->
  </div>
</div>

I wanted a concrete project to test what AI-assisted CAD modeling can actually produce for 3D printing today, past trivial desk organizers and smooth clay renders that fail inside a slicer. Because I love the *La Maison qui rend fou* (*The Place That Sends You Mad*, permit A38) sequence from *Les Douze Travaux d’Astérix* (1976), I picked both halves of the scene: a 3/4 open-top architectural cutaway of the building and small printable figurines of Astérix and Obélix sized to stand inside it.

That pair makes an unforgiving benchmark because it splits cleanly along two very different kinds of geometry. One half is strict Euclidean architecture: 12 staircases, 70 mm ceiling clearance, 22 mm guichet counters, and 28–32 mm stair widths packed onto a 256<sup>3</sup> mm Bambu Lab build plate. The other half is stylized organic character sculpting: expressive eyes, a winged helmet, striped trousers, braids, and a rolled *Formulaire bleu*.

The takeaway is stark. The exact same agentic coding workflow produces crisp, dimensionally exact, print-ready architecture through code, yet hits an aesthetic wall when asked to script cartoon characters. Single-image 3D diffusion flips that trade-off—and shifts the real engineering work from *modeling* to UV unwrapping, multi-view color projection, watertight remeshing, and slicer prep.

*Scope note:* All local wall-clock runtimes and peak memory numbers below are single runs (`n = 1`) on an Apple M4 Pro (20-core GPU, 48 GiB unified memory, macOS 26.7.3) with Blender 5.2.6 LTS (Cycles Metal GPU, OpenImageDenoise, `AgX - Punchy`); triangle counts, bounds, volumes, IoUs, and QA counts are deterministic outputs of the final scripts and exported files.

## 1. Parametric Modeling: La Maison qui rend fou

For rigid, repetitive architecture, LLM-written code gives exact dimensional control, trivial rescaling, and unit-testable geometry. Moving from raw `trimesh` [@dawsonhaggerty2024trimesh] in v1 to native Blender `bpy` and `bmesh` in v2 upgrades visual craft—bevels, 3D typography, subdivision details, and organized collections—without sacrificing determinism. Everything in this section covers the empty house itself (the hero image above previews the final figurines standing inside it), constrained to 70 mm interior ceiling clearance, 22 mm guichet counters, and 28–32 mm stair widths.

### v1 (`trimesh`) vs. v2 (Blender `bpy` / `bmesh`)

| Metric | v1 — Python / `trimesh` | v2 — Native Blender `bpy` / `bmesh` |
| :--- | :--- | :--- |
| Core modeling scripts | `build_maison.py` (935) + `geometry_primitives.py` (1,391) = **2,326 LOC** | `build_blender_maison.py` (808) + `blender_primitives.py` (1,496) + `blender_materials.py` (318) = **2,622 LOC** |
| Print post-processing | Integrated (later reused) | `postprocess_print.py` (**346 LOC**) |
| Organization | Flat `(group, material)` buckets | 15 Blender collections (`01_`–`14_` model, `15_` studio lights/cameras) |
| Materials (scene) | Flat RGBA palette (64 exported material slots) | 32 procedural Cycles materials (AO, micro-bump, clearcoat) |
| Web GLB meshes / tris | 64 meshes (8 `ScaleRefs__*` stripped) / **64,432 tris** | 64 meshes / **176,652 tris** |
| Web GLB size (Draco) | 488,616 B (477.2 KiB) | 781,044 B (762.7 KiB) |
| Target / STL dims (W × D × H) | 245 × 223 × 250 mm target | **245.5 × 224.7 × 252.6 mm** (fits 256<sup>3</sup> mm plate; <i>Z</i><sub>min</sub> = 0) |
| `Manifold3D` STL union | 1 shell, 2,722.2 cm<sup>3</sup> (post-fix v1) | **4,195** primitives (0 skipped) → **1 shell**, **242,180 tris**, **2,759.8 cm<sup>3</sup>**, **7,817.3 cm<sup>2</sup>** |
| Bambu `.3mf` | — | **8** non-overlapping priority color groups, 1 `<item objectid="100" />`, 3,036,229 B, **2,759.8 cm<sup>3</sup>** |
| Stair QA | 4/11 interior flights broken pre-fix → fixed | **12/12 flights, 101/101 steps** (15 pts/step = 1,515 samples) |
| Rendering | Three.js preview (`render_previews.py`) | Cycles Metal GPU (8 named studio cameras, 96 spp + OIDN) |

<div data-scientific-chart="cad-house-slider"></div>

Moving into Blender added roughly 300 lines of core modeling code and bought real architectural legibility: extruded Copperplate 3D inscriptions (`S·P·Q·R`, `PLAN`, `LAISSEZ-PASSER A38`), Subdivision Surface accents, 15 named collections, and 32 procedural Cycles materials with ambient occlusion, micro-bump, and clearcoat. Stripping the 8 `ScaleRefs__*` dummy nodes from the raw v1 export (`70,400` tris) left `64,432` triangles aligned cleanly with the `176,652`-triangle v2 web mesh.

<div class="cad-two-up">
  <figure>
    <img src="/images/blogs/ai-assisted-cad-asterix/house-v1-threejs-original.jpg" alt="Original v1 Three.js preview render of La Maison qui rend fou cutaway" loading="lazy" />
    <figcaption>Original v1 Three.js preview (<code>render_previews.py</code>): flat RGBA shading and simpler profiles.</figcaption>
  </figure>
  <figure>
    <img src="/images/blogs/ai-assisted-cad-asterix/house-v2-exterior.jpg" alt="v2 Blender Cycles exterior 3/4 render showing the S·P·Q·R portico and LAISSEZ-PASSER A38 plinth plaque" loading="lazy" />
    <figcaption>v2 Blender Cycles exterior: arched grilled windows, balconies, <code>S·P·Q·R</code> portico, and <code>LAISSEZ-PASSER A38</code> plaque.</figcaption>
  </figure>
</div>

### Real Bugs Between a Nice Render and a Printable Model

Because the whole building is Python, every geometry bug could be turned into a deterministic invariant instead of hand-edited in a viewport:

- **One “too-deep” stair step → 101-step automated QA:** On an early render and STL, I spotted a single overly deep step between the ground and first floor. A flat-topped arch/pier support underneath had poked up through steps 3 and 4, merging them visually. Writing an automated 15-point-per-step height check across all 12 flights (`101` steps total: Stair 0 has 4 steps, Stairs 1–8 and 11 have 9 steps each, Stairs 9–10 have 8 steps each, yielding `1,515` sample points) caught **four** broken interior flights rather than one: on `Stair 1 (G->M1E)` and `Stair 3 (G->M1W)`, step 3 measured `32.76 mm` vs. `26.67 mm` expected (`+6.09 mm`) and step 4 measured `32.76 mm` vs. `30.89 mm` (`+1.87 mm`); on `Stair 2 (M1E->F1)` and `Stair 4 (M1W->F1)`, step 3 measured `70.76 mm` vs. `64.67 mm` (`+6.09 mm`) and step 4 measured `70.76 mm` vs. `68.89 mm` (`+1.87 mm`), while Stairs 5–11 passed. Clamping every support beneath `z_soffit(u) = z0 + (u / L) · dz − soffit_drop + 1.2 mm` fixed all `101/101` steps. *(Honesty note: the interactive v1 GLB and drag slider use the repaired final v1 `trimesh` export, so its stairs are already fixed and align cleanly with v2.)*
- **64 overlapping visual meshes → 1-shell `Manifold3D` union:** Visual scene graphs leave interpenetrating boxes and hollow internal seams that confuse slicers. `postprocess_print.py` reads raw millimeter triangles and runs `Manifold.batch_boolean(..., Add)` [@lalish2024manifold] across **4,195** solid primitives (`0` skipped) into **1 connected shell** (`242,180` tris, `2,759.8 cm³`, `7,817.3 cm²`, `245.5 × 224.7 × 252.6 mm`, <i>Z</i><sub>min</sub> = 0 mm). *(Float32 STL quirk: at export time, `Manifold3D` reports `Status=No error` and `trimesh` marks the indexed mesh `Watertight=True, is_volume=True`. Reloading the binary STL with `trimesh.load(..., process=True)` merges coincident `float32` vertices and flags `watertight=False` solely from 5 shared pinch edges—363,260 edges of count 2, 5 of count 4, and 0 open boundary edges—while reloading exact unique `float32` vertices into `manifold3d.Manifold` still yields `Status=No error` and 1 shell at `242,184` tris.)*
- **Multi-height Bambu Studio warning → single-assembly 8-color `.3mf`:** Exporting colored parts as separate objects makes Bambu Studio ask whether to drop floating parts onto the build plate or merge them. Subtracting higher-priority color groups sequentially (<i>p</i><sub>c</sub> = <i>p</i><sub>u</sub> − occupied) in strict order—brass/inscriptions (`#E2B23A`), red arrows and colored forms (`#C6241E`), dark iron and plinth (`#2A2624`), walnut wood (`#5C341B`), terracotta (`#94382A`), olive walls and tinted glass (`#6E7E42`), marble (`#E8E0C8`), and ochre stucco (`#DEC076`)—produces 8 non-overlapping watertight components totaling the exact same `2,759.8 cm³`, wrapped inside one `<object id="100"><components>…</components></object>` referenced by a single `<item objectid="100" />`.
- **Blender 5.2 glTF shader drop:** Exporting the house straight to glTF dropped `Base Color` on `32/32` materials (and `16/17` on the combined figure scene) because procedural AO and `Mix` nodes were wired into the socket. The web exporter `blender_src/export_web_handoff.py` (562 LOC) flattens those links first so `0` materials lose color across all 12 web GLBs.

<div data-scientific-chart="cad-house-viewer"></div>

## 2. Organic Modeling: Astérix and Obélix

Procedural code hits an aesthetic ceiling fast on expressive characters. Single-image 3D diffusion jumps straight to recognizable silhouettes at diorama scale (Astérix ~44 mm tall, Obélix ~55 mm tall, with beveled standing bases at `Z = 0 mm`), yet getting clean *color* and a *watertight, smooth* print mesh demands real post-processing. Licensing and repository gating also narrow which models you can legally run locally in Europe.

To keep the comparison fair, both generative pipelines started from the exact same two generated studio reference views on plain white backgrounds. I skipped `Hunyuan3D-2.1` because its license excludes users in the EU, UK, and South Korea. Running `TRELLIS.2` required manual Hugging Face access approval for Meta’s `facebook/dinov3-vitl16-pretrain-lvd1689m` backbone (`briaai/RMBG-2.0` auto-approved, while `trellis2mlx` removed backgrounds locally with `rembg` U2-Net [@qin2020u2net]).

<div class="cad-two-up cad-ref-grid">
  <figure>
    <img src="/images/blogs/ai-assisted-cad-asterix/ref-asterix.jpg" alt="Clean studio reference image of Astérix holding the rolled blue form" loading="lazy" />
    <figcaption>Shared input: Astérix (<code>ref-asterix.jpg</code>).</figcaption>
  </figure>
  <figure>
    <img src="/images/blogs/ai-assisted-cad-asterix/ref-obelix.jpg" alt="Clean studio reference image of Obélix with striped trousers and braids" loading="lazy" />
    <figcaption>Shared input: Obélix (<code>ref-obelix.jpg</code>).</figcaption>
  </figure>
</div>

### Four-Pipeline Comparison (`n = 1` for ML timings and memory)

| Pipeline | Code / Model &amp; License | Weights | Color source | Runtime (`n = 1`) | Peak mem (`n = 1`) | Astérix STL (tris / dims mm / vol) | Obélix STL (tris / dims mm / vol) | Print output |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Primitives** | `build_figurines.py` (1,192 LOC) | — | Procedural PBR + physical color splits | Not timed (seconds, CPU) | — | 38,912 / 23.41×17.40×44.13 / 2.39 cm<sup>3</sup> (Ø 17.6 mm base) | 41,722 / 32.85×23.70×55.03 / 13.38 cm<sup>3</sup> (Ø 23.2 mm base) | 1-shell STL + 12- / 10-color `.3mf` |
| **2. Clay v2** | `build_figurines_v2_clay.py` (882 LOC, `0.16 mm` voxel) | — | Procedural PBR + physical color splits | Not timed (tens of seconds, CPU) | — | 120,812 / 23.44×17.41×44.15 / 2.54 cm<sup>3</sup> | 99,036 / 32.98×23.70×55.08 / 13.69 cm<sup>3</sup> | 1-shell STL + 13- / 11-color `.3mf` |
| **3a. `TripoSG` raw** | `VAST-AI/TripoSG` (MIT, ungated; PyTorch MPS; 1.5B DiT `fp16` + SDF VAE `fp32`; 45 steps, CFG 7.0, seed 42, depth 9 / 505<sup>3</sup>) | ~7.95 GB | None (monochrome clay) | **A:** 94.4 s diff. + 120.7 s `505³` decode<sup>†</sup> · **O:** 98.5 s diff. + 141.3 s `505³` decode<sup>†</sup> | Not logged | 102,762 (from 853,708 raw) / 24.87×22.20×44.00 / 3.22 cm<sup>3</sup> (base Ø 22.2, h 2.0 mm) | 120,464 (from 1,099,724 raw) / 37.64×27.68×54.90 / 14.45 cm<sup>3</sup> (base Ø 26.8, h 2.2 mm) | 1-shell watertight STL |
| **3b. `TripoSG` painted** | Same mesh + 6-view AI paint + `xatlas` + `+22°` eye patch (1,843 LOC across 6 scripts) | — (API image gen) | 2048<sup>2</sup> UV albedo (6 ortho views + 1 face patch) | Multi-step iterative (not timed end-to-end) | — | Same geometry as 3a | Same geometry as 3a | Textured GLB (2048<sup>2</sup> PNG) |
| **4. `TRELLIS.2` 768** | `microsoft/TRELLIS.2-4B` (MIT) + `dinov3-vitl16` (gated-manual) via `trellis2mlx` (12 steps, `--max-tokens 24576`, seed 42) + `prepare_trellis2.py` (448 LOC) | 12.23 GB + 148 MB + 1.13 GB | Native 2048<sup>2</sup> PBR re-baked from decoded raw voxels | **A:** 206.0 s · **O:** 333.9 s (inference) | **A:** 9.96 GB RSS / 23.9 GB footprint · **O:** 12.34 GB RSS / 37.1 GB footprint (0 swaps) | 225,850 (from 2,220,718 raw) / 25.79×23.12×44.08 / 3.20 cm<sup>3</sup> (base Ø 23.12 mm) | 355,324 (from 5,039,744 raw) / 37.25×27.68×54.98 / 14.84 cm<sup>3</sup> (base Ø 27.60 mm) | 1-shell watertight STL + 2048<sup>2</sup> GLB |

<sup>†</sup>*`TripoSG` timing separation:* Diffusion (45 steps, CFG 7.0, seed 42, plus `4.2–4.7 s` pipeline load) originally ran with octree depth 8 (`253³`: `141.8 s` total / `214,674` faces for Astérix; `167.7 s` total / `276,468` faces for Obélix). The final `505³` meshes came from re-decoding those cached latents (`DECODE_ONLY=1`, depth 9) in `120.7 s` and `141.3 s`. Both stages are reported separately rather than as one combined wall-clock call (their arithmetic sums are `215.1 s` and `239.8 s`, excluding pipeline load).

<figure class="blog-figure">
  <img src="/images/blogs/ai-assisted-cad-asterix/compare-painted-2x2.jpg" alt="2x2 comparison showing input reference images, Blender primitives baseline, Blender clay v2, and TripoSG with Blender multi-view paint" loading="lazy" />
  <figcaption>From procedural code to diffusion: top-left input references, top-right Blender primitives (12/10-color .3mf), bottom-left Blender clay v2 (13/11-color .3mf), and bottom-right <code>TripoSG</code> 505<sup>3</sup> + 6-view Blender paint.</figcaption>
</figure>

### 1. Procedural Blender Primitives &amp; Voxel-Remesh Clay v2

Scripted figurines are fast, tiny (`146.7–164.9 KiB` Draco GLB for primitives), and unmatched for exact multi-color FDM/AMS separation: `build_figurines.py` (1,192 LOC) outputs 12- and 10-color `.3mf` assemblies, including 12 physical stripes on Obélix’s trousers. Still, both figures read immediately as stacked geometric shapes. `build_figurines_v2_clay.py` (882 LOC) softened the seams via `0.16 mm` voxel remeshing, Laplacian smoothing, and `IMPROVED_PERLIN` fold displacement (13- and 11-color `.3mf`), yet smoothing never fixes underlying cartoon anatomy or facial charm.

### 2. `TripoSG` 505<sup>3</sup> (Geometry-Only, MIT, Ungated)

Switching to `VAST-AI/TripoSG` [@li2025triposg]—a 1.5B rectified-flow DiT (`fp16`) and SDF VAE (`fp32`) conditioned on `DINOv2` [@oquab2024dinov2] (~7.95 GB of weights on PyTorch MPS)—delivered an immediate leap in sculpt fidelity and silhouette charm. At octree depth 9 (`505³`), `run_triposg_mac.py` (110 LOC) yielded `853,708` raw triangles for Astérix and `1,099,724` for Obélix. `prepare_triposg_stl.py` (190 LOC) repaired, decimated, and mounted them on beveled bases to produce `102,762`- and `120,464`-triangle single-shell watertight STLs—at the cost of monochrome output only.

<figure class="blog-figure">
  <img src="/images/blogs/ai-assisted-cad-asterix/triposg-raw-turnaround.jpg" alt="Four-view turnaround of raw monochrome TripoSG 505³ sculpts for Astérix and Obélix" loading="lazy" />
  <figcaption>Monochrome <code>TripoSG</code> 505<sup>3</sup> sculpts (front, 3/4, side 3/4, and back) after base addition and decimation.</figcaption>
</figure>

### 3. Post-Painting `TripoSG` (6-View AI Projection + `xatlas` + Eye Patch)

To add faithful color without leaving `TripoSG`’s clean geometry, I wrote a 6-script post-painting pipeline totaling **1,843 LOC** (`render_paint_views.py` 350, `unwrap_xatlas.py` 78, `bake_multiview_paint.py` 453, `render_face_guides.py` 278, `patch_eyes.py` 329, and `export_and_render_painted.py` 355). Each character gets 6 orthographic `1024×1024` clay views plus float depth maps (front `0°`, back, left, right, top-front `38°`, top-back), painted into 12 flat-matte AI views (via Nano Banana) matching the clay silhouettes at IoU `0.9814–0.9910` (Astérix) and `0.9928–0.9946` (Obélix).

<div data-scientific-chart="cad-painting-pipeline"></div>

<figure class="blog-figure diagram-light">
  <img src="/images/blogs/ai-assisted-cad-asterix/paint-clay-grid-asterix.jpg" alt="Six orthographic clay views of Astérix used to drive flat-matte AI post-painting" loading="lazy" />
  <figcaption>The 6 orthographic <code>1024×1024</code> clay renders guiding Astérix’s flat-matte AI paint views (top: front, left, back; bottom: right, top-front 38°, top-back).</figcaption>
</figure>

Two subtle bugs dominated this stage:

- **UV self-overlap:** Blender’s Smart UV Project left **154** overlapping valid faces (`> 0.5 mm`, max `4.56 mm`) on Astérix—printing a stray black tunic smudge straight onto his wrist—and **397** (max `4.08 mm`) on Obélix. Replacing it with `xatlas` [@young2024xatlas] (`2048×2048`, `6 px` padding) plus 3D nearest-texel seeding for `15` Astérix and `31` Obélix isolated sub-pixel orphan triangles dropped valid-face overlaps `> 0.5 mm` to **0** on both (max error `0.069 mm` and `0.158 mm`; `2,121,566` / `50.6%` and `2,210,146` / `52.7%` valid texels).
- **Double-projected eyes:** Blending the `0°` front and `38°` top-front views across the curved nose-occlusion shadow split the pupils and eyelids. Rendering a single dedicated `+22°` `1024×1024` orthographic face guide, repainting it, running supersampled pupil recentering—after swapping quadratic sclera extrapolation for a **planar fit** and fixing a `4 px` hollow-moat dilation bug (`iterations=4` vs. `8` → `10`)—and projecting through a depth mask cleaned up both faces with `0.00 px` alignment shift (gradient NCC `0.9962` across `35,672` texels on Astérix; `0.9491` across `20,105` texels on Obélix).

<div data-scientific-chart="cad-eyes-slider"></div>

<figure class="blog-figure">
  <img src="/images/blogs/ai-assisted-cad-asterix/paint-eye-patch-debug.jpg" alt="Four-panel debug strip of Astérix's +22 degree eye patch from base emission through aligned match, green blend mask, and 4x diff" loading="lazy" />
  <figcaption>Astérix’s <code>+22°</code> eye-patch diagnostics (left to right): base emission, aligned &amp; matched repaint, blended result with the 0.5 mask contour, and 4× amplified difference confirming changes stay inside the eye region.</figcaption>
</figure>

### 4. `TRELLIS.2-4B` 768 (Native Textured 3D, MIT + Gated `DINOv3`)

To test whether native textured 3D removes that 1,843-line painting stack, I ran `microsoft/TRELLIS.2-4B` [@xiang2025trellis2] (rev `af44b45f2e35a493886929c6d786e563ec68364d`, downloading only the 6 required `.safetensors` = `12.23 GB` out of `16.24 GB`), `ss_dec_conv3d_16l8_fp16.safetensors` (`148 MB` from `TRELLIS-image-large`), and `DINOv3` (`1.13 GB`) [@simeoni2025dinov3] locally through MLX-native `trellis2mlx` [@lyons2026trellis2mlx]. Both characters used `--resolution 768 --max-tokens 24576 --steps 12 --target-faces 200000 --texture-size 2048 --simplify-first --no-hole-fill --repair-exterior-surface --keep-largest --seed 42`, finishing with **0 swaps** on 48 GiB unified memory (Astérix: `1,578` LR / `3,721` HR tokens, `1,110,976` voxels, `206.0 s`, `9.96 GB` RSS / `23.9 GB` footprint; Obélix: `2,649` LR / `6,368` HR tokens, `2,385,155` voxels, `333.9 s`, `12.34 GB` RSS / `37.1 GB` footprint; both `n = 1`).

Native color came free, yet the raw meshes could not go straight to a slicer:

- **Faceting and open O-Voxels:** Enabling `--simplify-first` crushed Obélix’s `5,039,744` raw faces down to `177,465` faces via `fast-simplification` (Astérix: `2,220,718` → `197,331`), splitting `189,817` vertices across **62,294** non-manifold edges and faceting his nose and belly. Meanwhile, Blender’s OpenVDB voxel remesh leaked straight through Astérix’s **47,637** open O-Voxel boundary edges, collapsing the mesh to `2.26 mm³` across `9,443` shells.
- **Voxel-closing solid remesh (`prepare_trellis2.py`, 448 LOC):** Bypassing both with separable 3D morphological closing (`scipy.ndimage.maximum_filter` → `binary_fill_holes` → `minimum_filter`, radius `r = 6` on Astérix, `r = 3` on Obélix), `gaussian_filter`, Lewiner marching cubes (`level = 0.38`) [@lewiner2003marching], `Manifold3D` simplification (`0.015 mm`), beveled base union, `xatlas` UVs, and an MLX `2048×2048` texture re-bake straight from the raw decoded voxels recovered smooth, 1-shell watertight meshes (`225,850` and `355,324` STL triangles).
- **Unretouched visual flaws (kept as-is):** On Obélix, `TRELLIS.2` hallucinates a stray third brown bow on his left bicep, leaves speckled pale eyes, paints slightly grayish brows and forelock, and opens a tiny back-waistband notch. Astérix shows a slight backward knee lean.
- **Discarded 512 ablation:** I also tested Obélix at resolution 512 with `--no-cascade` (`seed 7`, `156.1 s`, `2,511` tokens, `1,067,344` voxels, `2,405,726` raw faces, `16.4 GB` peak RSS / `24.7 GB` footprint, `0` swaps, `n = 1`). It produced cleaner eyes and brows, but softer geometry, nose-tip contour rings, a larger elbow blob, a blue-gray forelock, and a small brown dot on the back belt, so I discarded it and kept it out of the 3D viewer.

<figure class="blog-figure">
  <img src="/images/blogs/ai-assisted-cad-asterix/compare-triposg-vs-trellis2.jpg" alt="Side-by-side comparison of painted TripoSG on top row and unretouched TRELLIS.2 768 on bottom row across front, heads, and back views" loading="lazy" />
  <figcaption>Top row: eye-fixed <code>TripoSG</code> + Blender multi-view paint (front, heads, back). Bottom row: unretouched <code>TRELLIS.2</code> 768 after voxel-closing remesh — note Obélix’s stray bicep bow, speckled pale eyes, grayish forelock, and small back-waistband notch.</figcaption>
</figure>

<figure class="blog-figure">
  <img src="/images/blogs/ai-assisted-cad-asterix/compare-triposg-vs-trellis2-mono.jpg" alt="Clay-only geometry comparison of TripoSG 505³ on left and TRELLIS.2 768³ on right across front and back views" loading="lazy" />
  <figcaption>Geometry without texture: <code>TripoSG</code> (505<sup>3</sup>, left) versus remeshed <code>TRELLIS.2</code> (768<sup>3</sup>, right) from front and back.</figcaption>
</figure>

<div data-scientific-chart="cad-figure-viewer"></div>

## 3. When Code Wins and When Diffusion Wins

Neither paradigm replaces the other. The practical rule for AI-assisted 3D printing today is to match the pipeline to whether your bottleneck is *constraints* or *expression*:

| Criterion | Parametric Code (`trimesh` / Blender `bpy`) | Single-Image 3D Diffusion (`TripoSG` / `TRELLIS.2`) |
| :--- | :--- | :--- |
| **Dimensional tolerances** | **Exact** (70 mm ceilings, 22 mm counters, 101/101 steps verified by script). | **Approximate** (global height rescaling and added base only; internal proportions follow the image). |
| **Editability &amp; diffs** | **Clean** (readable Git diffs, one-line parameter changes, repeatable QA). | **Regenerate or patch** (seed changes shift unrelated features; localized fixes need projection scripts). |
| **Watertightness** | **Deterministic** via `Manifold3D` boolean unions of known solid primitives. | **Fragile without repair** (open O-Voxels and non-manifold simplification need voxel closing or SDF cleanup). |
| **Multi-color FDM / AMS** | **Native** (crisp discrete `.3mf` regions via priority subtraction: 8 house / 10–13 figure colors). | **Extra step** (outputs continuous 2048<sup>2</sup> UV textures suited to full-color printing or manual/quantized re-painting). |
| **Organic silhouette &amp; charm** | **Weak** (even `0.16 mm` voxel-remesh clay looks like stacked geometric shapes). | **Strong** (expressive poses, folds, braids, and silhouettes from a single reference image). |
| **Licensing &amp; local compute** | **Open &amp; lightweight** (runs on CPU in seconds; zero model weights). | **Mixed** (`TripoSG` is MIT and ~7.95 GB; `TRELLIS.2` needs gated `DINOv3` and 23.9–37.1 GB footprint at 768; `Hunyuan3D-2.1` excludes EU/UK/KR). |

### Putting the Models on the Web Without Bloat

Archival textured GLBs with embedded 2048<sup>2</sup> PNGs were far too heavy for a blog post (`5.61 MB` and `6.41 MB` for painted `TripoSG`; `11.29 MB` and `16.67 MB` for remeshed `TRELLIS.2`; `17.91 MB` and `23.18 MB` for raw `TRELLIS.2` PBR exports). Compressing all 12 previews in meters (glTF Y-up, `+Z` front, Draco level 6 with `pos=14, norm=10, uv=12`) with embedded `2048×2048` WebP (`q=88`)—plus gentle UV-preserving collapse decimation on `TRELLIS.2` (`0.58×` Astérix / `0.42×` Obélix)—brought the entire 12-model set down to **6.84 MB** (`146.7 KiB` to `1,276.2 KiB` each). The page self-hosts `@google/model-viewer` 4.4.0 [@google2026modelviewer] and Draco 1.5.6 (`380.0 KiB` gzipped combined), fetches zero external CDN files, shares one WebGL context across both viewers, and loads a GLB only after you click `Interact in 3D`—adding 0 KB to every other page on this site.

### The Staged Diorama

Placing the final eye-fixed painted `TripoSG` figurines inside the v2 Blender cutaway checks whether both halves hold together at matching diorama scale (click any render to open the lightbox filmstrip):

<div class="robotics-gallery cad-gallery-2x2" data-initial-count="4">
  <img src="/images/blogs/ai-assisted-cad-asterix/staged-entrance.jpg" alt="Astérix and Obélix (eye-fixed painted TripoSG) standing beneath the S·P·Q·R entrance portico of the v2 Blender house" loading="lazy" />
  <img src="/images/blogs/ai-assisted-cad-asterix/staged-guichets.jpg" alt="Astérix and Obélix facing the walnut guichet counters sized to 22 mm height inside the cutaway" loading="lazy" />
  <img src="/images/blogs/ai-assisted-cad-asterix/staged-stairs.jpg" alt="Astérix and Obélix crossing the multi-level stair atrium with 101 verified steps across 12 flights" loading="lazy" />
  <img src="/images/blogs/ai-assisted-cad-asterix/staged-plan.jpg" alt="Astérix and Obélix near the upper-level PLAN directory board" loading="lazy" />
</div>

> *Attribution &amp; scope note:* Astérix, Obélix, and *La Maison qui rend fou* (*Les Douze Travaux d’Astérix*, 1976) are the intellectual property of Les Éditions Albert René. This project is strictly a non-commercial, educational fan-art engineering study; no printable STL/3MF files are distributed here, and the embedded web previews are low-footprint Draco/WebP inspection models only.
