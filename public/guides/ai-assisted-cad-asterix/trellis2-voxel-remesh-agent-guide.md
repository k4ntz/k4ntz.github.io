# Agent Guide 04 · `TRELLIS.2-4B` 768 (`trellis2mlx`) + Voxel-Closing Solid Remesh

Use this guide when instructing an AI coding agent to generate a **natively textured** 3D figurine locally on Apple Silicon with `microsoft/TRELLIS.2-4B` and convert its raw decoded O-Voxels into a smooth, 1-shell watertight STL plus a re-baked `2048×2048` GLB.

---

## 1. Prerequisites, Licensing & Weights

- **Hardware tested:** Apple M4 Pro (20-core GPU), 48 GiB unified memory, macOS 26.7.3. *(At resolution 768, peak unified-memory footprint reached `23.9–37.1 GB` with `0` swaps; 48 GiB+ is strongly recommended for 768.)*
- **Licensing / gating note:**
  - `Hunyuan3D-2.1` was skipped because its license excludes users in the EU, UK, and South Korea.
  - `microsoft/TRELLIS.2-4B` is MIT-licensed, but its `DINOv3` backbone (`facebook/dinov3-vitl16-pretrain-lvd1689m`) requires **manual Hugging Face access approval**.
  - `briaai/RMBG-2.0` auto-approves, though `trellis2mlx` removes backgrounds locally via `rembg` U2-Net.
- **Minimal weight downloads (skip unused files in the 16.24 GB repo):**
  - `microsoft/TRELLIS.2-4B` (tested rev `af44b45f2e35a493886929c6d786e563ec68364d`): 6 required `.safetensors` = `12.23 GB`.
  - `microsoft/TRELLIS-image-large`: `ss_dec_conv3d_16l8_fp16.safetensors` = `148 MB`.
  - `facebook/dinov3-vitl16-pretrain-lvd1689m` = `1.13 GB`.
- **Software:** `trellis2mlx` (MLX-native), plus `numpy`, `scipy`, `scikit-image`, `opencv-python`, `pillow`, `trimesh`, `manifold3d`, `xatlas`, and Blender 5.2.6 LTS (for GLB export).

---

## 2. Stage 1 · Run `TRELLIS.2-4B` 768 via `trellis2mlx`

Run inference from a clean square studio reference image and **preserve the raw checkpoint directory** (`mesh_raw.npz`, `texture.npz`, `texture.json`):

```bash
--resolution 768 \
--max-tokens 24576 \
--steps 12 \
--target-faces 200000 \
--texture-size 2048 \
--simplify-first \
--no-hole-fill \
--repair-exterior-surface \
--keep-largest \
--seed 42
```

### Why you must NOT print the default output GLB directly
1. **`fast-simplification` facets smooth surfaces:** `--simplify-first` crushed Obélix’s `5,039,744` raw faces down to `177,465` (Astérix: `2,220,718` → `197,331`), splitting `189,817` vertices across `62,294` non-manifold edges and visibly faceting his nose and belly.
2. **Blender OpenVDB leaks through open O-Voxels:** Raw `TRELLIS.2` meshes contain thin open slits (`47,637` boundary edges on Astérix). Running OpenVDB voxel remesh directly collapsed Astérix to `2.26 mm³` across `9,443` shells.

---

## 3. Stage 2 · Separable 3D Voxel-Closing Solid Remesh

Bypass both failure modes by reconstructing a watertight solid directly from `texture.npz["tex_coords_spatial"]` (at `mesh_grid_size` `G = 768`):

```python
import json, numpy as np, trimesh
from scipy import ndimage
from skimage.measure import marching_cubes

G = int(json.load(open(f"{ckpt_dir}/texture.json"))["mesh_grid_size"])
c = np.load(f"{ckpt_dir}/texture.npz")["tex_coords_spatial"]
V_raw = np.asarray(np.load(f"{ckpt_dir}/mesh_raw.npz")["vertices"], dtype=np.float64)
raw_scale = fig_h_mm / float(V_raw[:, 2].max() - V_raw[:, 2].min())
vox_mm = raw_scale / float(G)

pad = 12
cmin, cmax = c.min(axis=0), c.max(axis=0)
occ = np.zeros(tuple((cmax - cmin + 1 + 2 * pad).tolist()), dtype=bool)
cc = c - cmin + pad
occ[cc[:, 0], cc[:, 1], cc[:, 2]] = True

# Sweep smallest closing radius that achieves the expected minimum interior volume
solid = None
for r in (2, 3, 4, 5, 6, 8):
    k = 2 * r + 1
    dil = ndimage.maximum_filter(occ, size=k)
    filled = ndimage.binary_fill_holes(dil)
    del dil
    er = ndimage.minimum_filter(filled, size=k)
    del filled
    vol_cm3 = float(er.sum()) * (vox_mm ** 3) / 1000.0
    solid = er
    if vol_cm3 >= min_vol_cm3:
        break

# Restore exact outer surface voxels so thin rims (wings, scrolls) do not shrink
solid |= occ
solid = ndimage.binary_fill_holes(solid)

# Keep only the largest 6-connected component
lbl, n = ndimage.label(solid)
if n > 1:
    cnts = np.bincount(lbl.ravel())
    cnts[0] = 0
    solid = (lbl == int(np.argmax(cnts)))
del lbl

# Smooth voxel stair-stepping, then extract isosurface via Lewiner marching cubes
field = ndimage.gaussian_filter(solid.astype(np.float32), sigma=0.95)
del solid
verts_g, faces, _, _ = marching_cubes(
    field, level=0.38, step_size=1, method="lewiner", allow_degenerate=False
)
del field

verts_raw = (verts_g - float(pad) + cmin[None, :].astype(np.float64) + 0.5) / float(G) - 0.5
tm = trimesh.Trimesh(vertices=verts_raw * raw_scale, faces=faces, process=False)
if tm.volume < 0:
    tm.invert()
tm.export(out_stl)
```

- On our figures, the sweep selected **`r = 6`** for Astérix and **`r = 3`** for Obélix.
- Delete intermediate 3D arrays (`dil`, `filled`, `lbl`, `solid`, `field`) immediately to keep peak RAM low.

---

## 4. Stage 3 · `Manifold3D` Simplify & Beveled Base

1. Load the remeshed STL, keep the largest component, and convert to `manifold3d.Manifold`.
2. Simplify with tolerance `0.015 mm` (preserves curved noses, bellies, and braids without faceting).
3. Union with a beveled circular standing base grounded at `Z = 0 mm` (same helper as Guide 03; Ø `23.12 mm` Astérix / Ø `27.60 mm` Obélix).
4. Record the exact affine transform (`raw_scale`, `trans_mm`, `base_h_mm`) in a JSON sidecar so Stage 4 maps vertices cleanly back to `TRELLIS.2`’s `[-0.5, 0.5]` Z-up voxel grid.
5. Assert `len(decompose()) == 1`, `is_watertight`, and `is_volume`.

---

## 5. Stage 4 · `xatlas` UV Unwrap & MLX Texture Re-Bake

1. Unwrap the final STL with `xatlas` (`resolution = 2048`, `padding = 4`, `bilinear = True`, `ChartOptions.max_iterations = 0`).
2. Separate base triangles from figure triangles before baking so the plinth never samples shoe voxels:

   ```python
   is_base_f = (fc_z < base_h - 0.04) | ((fc_z <= base_h + 0.08) & (np.abs(fn[:, 2]) > 0.95))
   V_raw = ((V_mm[vmapping].astype(np.float64) - trans_mm[None, :]) / raw_scale).astype(np.float32)

   base_color, mr = bake_texture(
       V_raw, indices[~is_base_f], uvs, vmapping,
       voxel_coords, voxel_attrs, grid_size,
       texture_size=2048, backend="gpu",
   )[:2]
   ```

3. Verify the vertical UV orientation (`v = 0` bottom vs. top) by comparing where the highest-`Z` triangle lands in `base_color`, then rasterize the base triangle mask (`cv2.fillPoly` + 1-iteration `5×5` dilation) and paint the base a clean uniform matte stone color (e.g., RGB `(150, 142, 130)`).
4. Pack the `2048×2048` sRGB PNG onto `Principled BSDF.Base Color` and export.

---

## 6. Stage 5 · Web GLB Export (Optional)

- To keep mobile GPU framing smooth without tearing UV seams, apply Blender’s `DECIMATE` modifier (`decimate_type = 'COLLAPSE'`, `delimit = {'UV'}`): we used ratio **`0.58`** on Astérix (`225,850` → `130,993` tris) and **`0.42`** on Obélix (`355,324` → `149,236` tris).
- Export with Draco level 6 (`pos=14, norm=10, uv=12`) and `export_image_format='WEBP'`, `export_image_quality=88` (meters, glTF Y-up, `+Z` front, grounded `Y_min = 0`).

---

## 7. Known Artifacts & Reference Metrics (This Project, `n = 1`)

- **Astérix 768 (`seed 42`):** `206.0 s`, `1,578` LR / `3,721` HR tokens, `1,110,976` voxels, `2,220,718` raw faces, `9.96 GB` peak RSS / `23.9 GB` footprint (`0` swaps). Final STL: `225,850` tris, `25.79 × 23.12 × 44.08 mm`, `3.20 cm³`. GLB sizes: `17,907,832 B` raw PBR → `11,293,852 B` remeshed PNG (`4,047,429 B` PNG) → `927,364 B` (`905.6 KiB`, `319,458 B` WebP).
- **Obélix 768 (`seed 42`):** `333.9 s`, `2,649` LR / `6,368` HR tokens, `2,385,155` voxels, `5,039,744` raw faces, `12.34 GB` peak RSS / `37.1 GB` footprint (`0` swaps). Final STL: `355,324` tris, `37.25 × 27.68 × 54.98 mm`, `14.84 cm³`. GLB sizes: `23,180,820 B` raw PBR → `16,666,372 B` remeshed PNG (`4,937,083 B` PNG) → `1,306,796 B` (`1,276.2 KiB`, `444,550 B` WebP).
- **Unretouched visual flaws observed:** Obélix had a stray third brown bow on his left bicep, speckled pale eyes, slightly grayish brows/forelock, and a tiny back-waistband notch; Astérix leaned slightly backward at the knees.
- **Discarded ablation — Obélix 512 `--no-cascade` (`seed 7`):** `156.1 s`, `2,511` tokens, `1,067,344` voxels, `2,405,726` raw faces, `16.4 GB` peak RSS / `24.7 GB` footprint (`0` swaps). Cleaner eyes/brows, but softer geometry, nose-tip contour rings, larger elbow blob, blue-gray forelock, and a small brown back-belt dot.
- **Remesh & bake script:** `prepare_trellis2.py` (`448` LOC).
