# Agent Guide 02 · Procedural Primitives & Voxel-Remesh Clay Figurines (Blender `bpy`)

Use this guide when instructing an AI coding agent to build small, multi-color 3D-printable figurines using **pure Blender Python** (zero AI model weights, runs on CPU in seconds to tens of seconds, exact discrete AMS filament color regions).

> **When to skip this method:** For expressive, film-accurate cartoon anatomy, procedural primitives and voxel-remesh clay hit a hard aesthetic ceiling. Use **Guide 03 (`TripoSG`)** or **Guide 04 (`TRELLIS.2`)** instead when organic silhouette matters more than discrete multi-color filament regions.

---

## 1. Prerequisites

- Blender 5.2.6 LTS (or compatible `bpy` / `bmesh` + OpenVDB `REMESH` modifier).
- Separate Python venv with `numpy`, `trimesh`, and `manifold3d` (for single-shell STL and priority-subtracted `.3mf` assembly, as in Guide 01).

---

## 2. Method A · Scripted Primitives Baseline

1. **Author in millimeters, store in meters (`S = 0.001`).**
   - Build a small `FigurineBuilder` helper wrapping `bmesh` primitives (ellipsoids, tapered cylinders, lofted Catmull-Rom tubes for limbs/braids/mustaches, revolved profiles for torsos/helmets/trousers, beveled circular standing bases at `Z = 0 mm`).
2. **Keep every color in its own geometry bucket.**
   - Tag every added mesh with a semantic material key (e.g., `skin`, `nose_pink`, `hair_blonde`, `eye_white`, `eye_pupil`, `base_stone`).
   - For repeating patterns such as striped trousers, generate **physical wedge shells** (e.g., `n_stripes = 12`, `sub_ang = 5`, alternating blue and white material tags) rather than painted UV textures so each stripe stays crisp in Bambu Studio.
   - Overlap adjacent limbs/parts slightly (0.3–1.0 mm) so `Manifold3D` unions them cleanly into 1 connected shell with zero floating pieces.
3. **Export raw millimeter parts** and run the exact same `Manifold3D` union + priority-subtracted single-assembly `.3mf` pipeline from **Guide 01** (put tiny details like pupils, sclera, buckles, and studs highest in color priority; put bulk skin/garments and the base last).

---

## 3. Method B · Voxel-Remesh Clay Upgrade (Per-Material)

To melt hard primitive seams into softer clay **without** losing discrete multi-color `.3mf` boundaries, apply the modifier stack below **per material object** (never join different colors before remeshing!):

1. **Optional boolean cutters (before final smoothing):**
   - Add a pre-remesh modifier (`mode = 'VOXEL'`, `voxel_size = voxel_mm * S * 1.15`, `use_smooth_shade = True`) so the operand is strictly manifold.
   - Subtract ellipsoid cutters (e.g., ear hollows, subtle mouth recesses) with `BOOLEAN` (`operation = 'DIFFERENCE'`, `solver = 'EXACT'`).
2. **Main OpenVDB voxel remesh:**
   - `REMESH` modifier: `mode = 'VOXEL'`, `voxel_size = 0.16 * S` (0.16 mm for ~44–55 mm figurines), `adaptivity = 0.0`, `use_smooth_shade = True`.
3. **Volume-preserving Laplacian smoothing:**
   - `LAPLACIANSMOOTH`: `iterations = 4`, `lambda_factor = 0.45`, `use_volume_preserve = True`, `use_normalized = True`.
   - Optional standard `SMOOTH` pass (`factor = 0.4`) on parts needing extra rounding.
4. **Optional procedural cloth-fold displacement (tunics/trousers):**
   - Create a `CLOUDS` texture (`noise_basis = 'IMPROVED_PERLIN'`, `noise_scale = 0.0028`, `noise_depth = 2`).
   - Add `DISPLACE` (`texture_coords = 'LOCAL'`, `mid_level = 0.5`, `strength = displace_mm * S`).
   - Follow with a gentle `SMOOTH` pass (`iterations = 2`, `factor = 0.45`) to soften fold crests.
5. **Gentle collapse decimation & bake:**
   - `DECIMATE`: `decimate_type = 'COLLAPSE'`, `ratio = 0.55`, `use_collapse_triangulate = True`.
   - Evaluate via `bpy.context.evaluated_depsgraph_get()`, write `bpy.data.meshes.new_from_object(eval_obj)` back onto `obj.data`, enable smooth shading on polygons, re-attach the material, clear modifiers, and delete temporary cutter objects/meshes.
6. **Optional tactile Cycles micro-bump (renders only; not in STL):**
   - Wire `ShaderNodeTexCoord.Object` → `ShaderNodeTexNoise` (`Scale = 420.0`, `Detail = 4.0`, `Roughness = 0.55`) → `ShaderNodeBump` (`Distance = 0.00018`, `Strength = 0.028` for skin/nose, `0.045` for matte clothing/hair; skip eyes, gold, and stone base).
   - Flatten procedural sockets before exporting a web GLB (see Guide 01, Section 6).

---

## 4. Verification Checklist

1. Run Blender headlessly with `--python-exit-code 1` and verify 0 errors.
2. Run `Manifold3D` post-processing and assert:
   - `len(united.decompose()) == 1` (single connected shell, grounded at `Z_min = 0 mm`).
   - `.3mf` has exactly `1` `<item objectid="100" />` and `sum(part_volumes)` matches the STL volume.
3. Render front, 3/4, and back turnarounds and inspect silhouettes before committing to a print.
4. For web GLBs, verify `0` materials dropped `baseColor` after flattening procedural AO/Mix links (`16/17` materials dropped color before flattening on our unflattened combined scene).

---

## 5. Reference Metrics (This Project)

- **Primitives (`build_figurines.py`, 1,192 LOC):**
  - Astérix: `38,912` STL tris, `23.41 × 17.40 × 44.13 mm`, `2.39 cm³` (Ø `17.6 mm` base), 12-color `.3mf`, `50,388` web GLB tris (`150,268 B` / `146.7 KiB`).
  - Obélix: `41,722` STL tris, `32.85 × 23.70 × 55.03 mm`, `13.38 cm³` (Ø `23.2 mm` base), 10-color `.3mf`, `57,352` web GLB tris (`168,864 B` / `164.9 KiB`).
- **Clay v2 (`build_figurines_v2_clay.py`, 882 LOC, `0.16 mm` voxel):**
  - Astérix: `120,812` STL tris, `23.44 × 17.41 × 44.15 mm`, `2.54 cm³`, 13-color `.3mf`, `164,774` web GLB tris (`454,056 B` / `443.4 KiB`).
  - Obélix: `99,036` STL tris, `32.98 × 23.70 × 55.08 mm`, `13.69 cm³`, 11-color `.3mf`, `132,274` web GLB tris (`364,928 B` / `356.4 KiB`).
