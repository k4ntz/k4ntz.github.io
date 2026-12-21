# Agent Guide 03 · `TripoSG` 505³ + `xatlas` + 6-View AI Post-Painting & Eye-Patch Repair

Use this guide when instructing an AI coding agent to turn a single clean studio reference image into a watertight, printable monochrome STL and a crisp, textured 2048² GLB locally on Apple Silicon using `VAST-AI/TripoSG` (MIT, ungated).

---

## 1. Prerequisites & Weights

- **Hardware tested:** Apple M4 Pro (20-core GPU), 48 GiB unified memory, macOS 26.7.3.
- **Model:** `VAST-AI/TripoSG` (~7.95 GB, MIT license, ungated via `huggingface_hub.snapshot_download`).
- **Python packages:** `torch` (MPS), `transformers`, `huggingface_hub`, `numpy`, `scipy`, `pillow`, `opencv-python`, `trimesh`, `manifold3d`, `xatlas`, `rembg` (U2-Net).
- **Blender:** 5.2.6 LTS (for orthographic clay/depth/UV-position renders and GLB export).
- **Image generator:** An external image-editing/generation model (we used Nano Banana) capable of repainting orthographic clay renders into flat-matte color images while preserving exact silhouettes on a pure `#FFFFFF` background.

---

## 2. Stage 1 · Geometry Generation (`TripoSG` on MPS)

1. Prepare a clean, square-padded studio reference image on a plain white background (front view, good contrast, unobstructed pose).
2. Load the **VAE strictly in `float32`** and the DiT transformer + `DINOv2` encoder in `float16` on `mps` (loading the SDF VAE in `float16` risks precision/artifact issues):

   ```python
   vae = TripoSGVAEModel.from_pretrained(weights_dir, subfolder="vae", torch_dtype=torch.float32)
   transformer = TripoSGDiTModel.from_pretrained(weights_dir, subfolder="transformer", torch_dtype=torch.float16)
   scheduler = RectifiedFlowScheduler.from_pretrained(weights_dir, subfolder="scheduler")
   image_encoder = Dinov2Model.from_pretrained(weights_dir, subfolder="image_encoder_dinov2", torch_dtype=torch.float16)
   feature_extractor = BitImageProcessor.from_pretrained(weights_dir, subfolder="feature_extractor_dinov2")
   ```

3. Run diffusion with `num_inference_steps=45`, `guidance_scale=7.0`, `seed=42`, and **cache the final `latents` tensor** on the last step via `callback_on_step_end` (`callback_on_step_end_tensor_inputs=["latents"]`).
4. **Fast iteration tip:** Preview at `flash_octree_depth=8` (`253³`), then re-decode the cached latent at `octree_depth=9` (`505³`) without re-running diffusion:

   ```python
   from triposg.inference_utils import flash_extract_geometry
   lat = torch.load(lat_path, map_location=device).to(torch.float32)
   pipe.vae.set_flash_decoder()
   with torch.no_grad():
       verts, faces = flash_extract_geometry(lat, pipe.vae, bounds=1.01, octree_depth=9)[0]
   ```

5. Check signed volume (`if mesh.volume < 0: mesh.invert()`), export raw GLB, and call `torch.mps.empty_cache()` between characters.

---

## 3. Stage 2 · Repair, Simplify & Add Beveled Base (STL)

1. Load the raw GLB, rotate to Z-up front `-Y` (e.g., Euler `90, 0, -18` deg for Astérix), keep the largest connected shell, and scale to target figure height in mm (we used `44.00 mm` total for Astérix, `54.90 mm` for Obélix).
2. Simplify in `manifold3d` (`simplify_tol = 0.018` mm default, target ~100K–120K tris) to preserve sharp creases while cutting ~850K–1.1M raw faces down.
3. Build a revolved beveled circular plinth (`segs = 48`, flat bottom at `Z = 0.0`, 2-step top chamfer `bevel = 0.35` mm, bottom bevel `min(0.25, bevel)`), sink the figurine feet slightly (`sink = 0.6` mm) into the top of the base, and union with `Manifold3D`.
4. Assert `is_watertight`, `is_volume`, `len(decompose()) == 1`, and `Z_min == 0.0`.

---

## 4. Stage 3 · Non-Overlapping UV Unwrap (`xatlas`)

- **Real bug observed:** Blender’s Smart UV Project created same-island self-overlaps on concave geometry — `154` overlapping valid faces `> 0.5 mm` on Astérix (max `4.56 mm`, printing a black tunic spot onto his wrist) and `397` on Obélix (max `4.08 mm`).
- **Fix:** Unwrap the exact watertight STL topology with `xatlas`:

  ```python
  import xatlas, numpy as np, trimesh

  m = trimesh.load(stl_path, process=True)
  assert m.is_watertight and m.is_volume
  V_mm = np.asarray(m.vertices, dtype=np.float32)
  F = np.asarray(m.faces, dtype=np.uint32)

  atlas = xatlas.Atlas()
  atlas.add_mesh(V_mm, F)
  co = xatlas.ChartOptions()
  po = xatlas.PackOptions()
  po.resolution = 2048
  po.padding = 6
  po.bilinear = True
  po.blockAlign = False
  po.bruteForce = False
  atlas.generate(chart_options=co, pack_options=po, verbose=False)
  vmapping, indices, uvs = atlas[0]
  ```

- Verify `len(indices) == len(F)` and exact vertex correspondence (`max_diff < 1e-6`), normalize `uvs` to `[0, 1]` if `uvs.max() > 1.001`, and save `verts_m`, `faces`, and `loop_uvs` (`(F, 3, 2)`).
- After baking 3D position/normal UV maps (`2048×2048` float32) in Blender, **QA for overlaps**: check for faces whose baked UV positions deviate by `> 0.5 mm` from their triangle centroid/plane (our `xatlas` runs hit **0** overlaps `> 0.5 mm`, max `0.069 mm` Astérix / `0.158 mm` Obélix; `2,121,566` / `50.6%` and `2,210,146` / `52.7%` valid texels).
- **Orphan triangles:** Isolated sub-pixel triangles can receive zero rasterized UV texels (`15` Astérix / `31` Obélix). Seed them from their nearest valid 3D UV texel via `scipy.spatial.cKDTree`.

---

## 5. Stage 4 · 6-View AI Post-Painting & Depth-Weighted Bake

1. Render **6 orthographic `1024×1024` clay guides** plus 32-bit float Z-depth maps and camera metadata JSON from Blender:

   | View | Elevation | Azimuth | Weight bias |
   | :--- | :---: | :---: | :---: |
   | `front` | `0°` | `0°` (`-Y`) | `1.8` |
   | `left` | `0°` | `90°` (`+X`) | `1.0` |
   | `back` | `0°` | `180°` (`+Y`) | `1.2` |
   | `right` | `0°` | `270°` (`-X`) | `1.0` |
   | `top_front` | `38°` | `0°` | `0.7` |
   | `top_back` | `38°` | `180°` | `0.6` |

2. Generate 6 **flat-matte, shadow-free** painted views per character (12 total) conditioned on the original reference image and matching each clay guide’s exact silhouette on a pure `#FFFFFF` background.
3. Extract each foreground mask via border-connected near-white flood fill (`rgb.min(axis=-1) >= 244`), also catching enclosed interior white holes (e.g., between an arm and waist) when `>= 20 px` and `> 65%` outside the known ground-truth clay mask.
4. Fit a small affine alignment `(sx, sy, cx, cy)` to maximize silhouette IoU against the clay mask (our runs reached `0.9814–0.9910` on Astérix and `0.9928–0.9946` on Obélix) and save an overlay debug image (`align_debug.png`).
5. Project in **linear RGB** onto every valid UV texel using `uv_pos` and `uv_norm`:
   - Reject occluded pixels by comparing projected depth against the view’s 32-bit float Z-depth map.
   - Attenuate weights near silhouette/depth discontinuities (`jump_m = 0.0018`, `fade_px = 6.0`) so background bleed never creeps across seams.
   - Weight by `weight_bias * max(0, dot(n, view_dir)) ** sharpness` (`sharpness = 6.0`).
   - Fill unseen crevices via 3D `cKDTree` kNN, dilate UV margins across the `6 px` padding, convert back to sRGB, and save `albedo_full.png` (`2048×2048`).
   - Preserve a copy as `albedo_base.png` on first run so Stage 5 stays idempotent.

---

## 6. Stage 5 · Dedicated `+22°` Eye-Patch Repair

- **Real bug observed:** Blending `0°` front and `38°` top-front views across the curved nose-occlusion shadow split pupils and eyelids into double-projected ghosts.
- **Fix:**
  1. Render one dedicated **`1024×1024` orthographic close-up** from an unobstructed elevated front angle (`elev_deg = 22.0`, slight azimuth `3°–4°`, `ortho_scale = 0.0135` Astérix / `0.0155` Obélix): clay, 32-bit float depth (`face_depth.npy`), and unlit current albedo (`face_emit.png`).
  2. Repaint strictly the eyes/brows/nose bridge while keeping surrounding skin, helmet, and mustache locked.
  3. Align `face_paint` to `face_emit.png` via **gradient-NCC strictly outside the edit polygon** so intentional eye changes do not pull alignment (`0.00 px` shift on both; NCC `0.9962` Astérix / `0.9491` Obélix).
  4. Match linear skin RGB gain (clamped to `[0.92, 1.08]`) on a clean skin perimeter ring around the edit polygon so seams disappear.
  5. Build a feathered mask over the eyes/brows/bridge while masking out the closer nose bulb using `face_depth.npy` (3 px feather at the nose crease).
  6. **Pupil recentering pitfalls:** If running supersampled pupil recentering, use a **planar fit** (not quadratic extrapolation, which overshoots on curved sclera) and dilate cleanly (`iterations = 10` rather than mismatched `4` vs. `8`, which leaves a `4 px` hollow moat).
  7. Project back into `albedo_base.png` (`35,672` texels Astérix / `20,105` Obélix), re-seed orphan triangles, dilate margins, and save `albedo_full.png` plus a 4-panel debug strip (`Base`, `Aligned`, `Blended + mask 0.5`, `Diff ×4`).

---

## 7. Stage 6 · Web GLB Export

- Attach `albedo_full.png` (`colorspace_settings.name = 'sRGB'`, packed) directly to `Principled BSDF.Base Color` (`Roughness = 0.56`, `Specular IOR Level = 0.5`, no procedural mix/AO links).
- Export in meters, glTF Y-up, centered `XZ`, grounded `Y_min = 0`, Draco level 6 (`pos=14, norm=10, uv=12`), `export_image_format='WEBP'`, `export_image_quality=88`.

---

## 8. Reference Metrics (This Project, `n = 1` for Runtimes)

- **Diffusion (`45` steps, CFG `7.0`, seed `42`, plus `4.2–4.7 s` load):** Astérix `94.4 s` (`141.8 s` total at depth 8 / `214,674` faces); Obélix `98.5 s` (`167.7 s` total at depth 8 / `276,468` faces).
- **Cached-latent `505³` decode (`DECODE_ONLY=1`, depth 9):** Astérix `120.7 s` (`853,708` raw tris); Obélix `141.3 s` (`1,099,724` raw tris). *(Two separate runs; not one combined call.)*
- **Watertight STLs:** Astérix `102,762` tris (`24.87 × 22.20 × 44.00 mm`, `3.22 cm³`, base Ø `22.2 × 2.0 mm`); Obélix `120,464` tris (`37.64 × 27.68 × 54.90 mm`, `14.45 cm³`, base Ø `26.8 × 2.2 mm`).
- **Source PNG GLBs → Web Draco/WebP GLBs:** Astérix `5,605,008 B` (`2,273,103 B` PNG) → `779,884 B` (`761.6 KiB`, `375,146 B` WebP); Obélix `6,406,364 B` (`2,477,811 B` PNG) → `877,752 B` (`857.2 KiB`, `405,426 B` WebP).
- **Post-painting script suite:** `1,843` LOC across 6 scripts (`350 + 78 + 453 + 278 + 329 + 355`), plus `110` LOC inference and `190` LOC STL prep.
