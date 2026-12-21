# Agent Guide 01 · Parametric Architecture CAD for 3D Printing (Blender `bpy` + `Manifold3D`)

Use this file as a standalone instruction sheet for an AI coding agent (such as Antigravity) building a dimensionally exact, single-shell, multi-color 3D-printable architectural model from code. All steps, formulas, and failure modes come from building the *La Maison qui rend fou* 3/4 cutaway diorama on macOS (Apple M4 Pro, 48 GiB unified memory, Blender 5.2.6 LTS).

> **Scope & license note:** Use your own architectural blueprint and dimensions. Do not distribute copyrighted character artwork or printable files derived from third-party IP.

---

## 1. Prerequisites & Environment

- **Blender:** 5.2.6 LTS (or compatible 4.x/5.x with `bpy`, `bmesh`, Cycles GPU, and OpenImageDenoise).
- **Separate Python virtualenv** (for print post-processing & QA):
  - `numpy`
  - `trimesh`
  - `manifold3d`
  - `pillow` (optional, for labeled contact sheets)
- **Units:** Author dimensions in **millimeters** (matching slicer units) and scale by `S = 0.001` only when placing objects in Blender meters so viewport physics, lighting, and glTF exports stay at true physical scale.

---

## 2. Recommended Repository Layout

```text
project/
  src/
    build_model.py        # Main entry point (collections, assembly, cameras, Cycles render)
    primitives.py         # Reusable closed-solid bmesh helpers + invariant checks
    materials.py          # Procedural Cycles materials (named material keys)
    postprocess_print.py  # Manifold3D STL union, priority-subtracted 3MF, automated QA
    export_web_glb.py     # Shader flattening + Draco glTF web preview export
  exports/
    _raw_parts_mm/        # Per-object .npz (verts, tris in mm) + manifest.json
```

---

## 3. Core Modeling Rules (`bpy` / `bmesh`)

1. **Keep every primitive strictly closed and outward-oriented.**
   - Avoid open sheets, zero-thickness planes, and T-junctions.
   - Export each logical part’s raw millimeter triangle soup (`verts`, `tris`) plus its semantic material key into `exports/_raw_parts_mm/manifest.json` while building.
   - Separate visual scene organization into clean Blender collections (e.g., `01_`–`14_` for structural layers, `15_` for studio lights and cameras, and optional `16_` for scale props kept out of the print export).
2. **Enforce real slicer clearances as shared constants.**
   - Reference dimensions from our cutaway (sized for a 256 × 256 × 256 mm Bambu Lab plate):
     - Target / final STL envelope: `245.5 × 224.7 × 252.6 mm`, grounded at `Z_min = 0 mm`.
     - Interior ceiling clearance: `70 mm`; counter height: `22 mm`; stair widths: `28–32 mm`.
   - Use native Blender 3D text objects (`bpy.ops.object.text_add`, beveled extrusion, converted to mesh) for plaques/inscriptions and light Subdivision Surface only on accents.
3. **Prevent structural supports from penetrating sloped stairs.**
   - **Real bug observed:** Flat-topped arch/pier supports rose above the sloped stair underside and merged steps 3 and 4 on 4 interior flights (`Stair 1` and `Stair 3`: step 3 measured `32.76 mm` vs. `26.67 mm` expected, `+6.09 mm`, step 4 `32.76 mm` vs. `30.89 mm`, `+1.87 mm`; `Stair 2` and `Stair 4`: step 3 `70.76 mm` vs. `64.67 mm`, `+6.09 mm`, step 4 `70.76 mm` vs. `68.89 mm`, `+1.87 mm`).
   - **Invariant to encode in code:** Clamp every support beneath a stair flight starting at `z0` over horizontal run `L` with total rise `dz` to:

     ```python
     z_soffit = z0 + (u / L) * dz - soffit_drop + 1.2  # mm
     ```

     *(The `+1.2 mm` embeds the support slightly into the stair slab for a clean boolean join without ever reaching the tread above.)*
4. **Render preview angles headlessly.**
   - Run Blender with `--python-exit-code 1` so script errors fail loudly:

     ```bash
     blender -b --python-exit-code 1 --python src/build_model.py
     ```

   - For Cycles previews on Apple Silicon, enable Metal GPU + OpenImageDenoise + `AgX - Punchy` color management (96 spp for final studio sheets, 48 spp for fast checks).

---

## 4. Print Post-Processing (`Manifold3D` STL + Single-Assembly `.3mf`)

Do **not** export 64 overlapping visual meshes directly to the slicer.

### 4.1 Single-shell watertight STL

1. Load every raw `.npz` part in `exports/_raw_parts_mm/`, split disconnected components if needed, and wrap each as a `manifold3d.Manifold` (ensure positive volume / consistent winding).
2. Run a single batch union:

   ```python
   import manifold3d, numpy as np, trimesh

   united = manifold3d.Manifold.batch_boolean(all_manifolds, manifold3d.OpType.Add)
   shells = united.decompose()
   assert len(shells) == 1, f"Expected 1 shell, got {len(shells)}"

   m_out = united.to_mesh()
   stl_tm = trimesh.Trimesh(
       vertices=np.array(m_out.vert_properties[:, :3], dtype=np.float64),
       faces=np.array(m_out.tri_verts, dtype=np.int64),
       process=False,
   )
   assert stl_tm.is_watertight and stl_tm.is_volume
   stl_tm.export("exports/model_print_mm.stl")
   ```

3. **Important binary-STL `float32` nuance:** Reloading a binary STL with `trimesh.load(..., process=True)` rounds/merges coincident `float32` vertices and can flag `watertight=False` solely from shared pinch edges (count = 4) even when open boundary edges (count = 1 or 3) equal 0. On our house (`242,180` indexed tris), reloading produced `363,260` edges of count 2, `5` of count 4, and `0` open edges; reloading the exact unique `float32` vertices back into `manifold3d.Manifold` still gave `Status=No error` and 1 shell (`242,184` tris). Always assert **0 open edges** and re-check with `manifold3d.Manifold` rather than blindly rejecting on `trimesh.load(..., process=True)`.

### 4.2 Single-assembly multi-color `.3mf` (Bambu Studio)

Exporting multiple top-level `<item>` entries causes Bambu Studio to warn about multi-height floating objects. Instead:

1. Order color groups from **highest visual priority** (small accents, inlays, thin text) to **lowest** (bulk walls/stucco). Example priority order used for our 8-color house:
   1. Brass / inscriptions (`#E2B23AFF`)
   2. Red arrows / accents (`#C6241EFF`)
   3. Dark iron / plinth (`#2A2624FF`)
   4. Walnut wood (`#5C341BFF`)
   5. Terracotta (`#94382AFF`)
   6. Olive walls / tinted glass (`#6E7E42FF`)
   7. Marble treads / floors (`#E8E0C8FF`)
   8. Ochre stucco (`#DEC076FF`)
2. Union each group and subtract all already-claimed volume:

   ```python
   occupied = None
   for name, hex_color, group_manifolds in color_groups:
       pu = manifold3d.Manifold.batch_boolean(group_manifolds, manifold3d.OpType.Add)
       if occupied is None:
           pc, occupied = pu, pu
       else:
           pc = pu - occupied
           occupied = occupied + pu
       # Store pc vertices/faces if not empty
   ```

   Verify `sum(part_volumes)` matches `united.volume()` (on our house, both equal `2,759.8 cm³`).
3. Write a standard 3MF ZIP containing `[Content_Types].xml`, `_rels/.rels`, and `3D/3dmodel.model` (`unit="millimeter"`, namespace `http://schemas.microsoft.com/3dmanufacturing/core/2015/02`):
   - Define colors in `<basematerials id="1">` with `<base name="..." displaycolor="#RRGGBBAA" />`.
   - Give each color group its own `<object id="2..N" type="model" pid="1" pindex="k">` and set `pid="1" p1="k"` on each `<triangle>`.
   - Wrap all of them inside **one** assembly object referenced by **one** `<item>`:

     ```xml
     <object id="100" name="Assembly" type="model">
       <components>
         <component objectid="2" />
         <!-- ... -->
       </components>
     </object>
     ...
     <build>
       <item objectid="100" />
     </build>
     ```

   - Parse `3D/3dmodel.model` back with `xml.etree.ElementTree` and assert `len(build/item) == 1` and `len(object[@id='100']/components/component) == len(final_parts)`.

---

## 5. Automated Geometry QA (Stair & Clearance Example)

Never inspect only one rendered angle. Write a programmatic height/clearance check over the **final unioned STL**:

- For every stair flight `(x0, y0, z0, dir, L, W, z1, n_steps)`:
  - Sample a `5 × 3` grid (**15 points per step**): longitudinal fractions `(0.18, 0.35, 0.50, 0.65, 0.82)` and lateral fractions `(0.28, 0.50, 0.72)`.
  - Intersect a vertical ray `(x, y)` inside `[z0 - 2.0, z1 + 10.0]` using 2D barycentric coordinates and take the maximum hit `actual_z`.
  - Compare against `expected_z = z0 + (i + 1) * ((z1 - z0) / n_steps)` and assert `abs(actual_z - expected_z) <= 0.35` mm.
- On our house, summing the 12 flights (`4 + 9×9 + 2×8 = 101` steps) yields `1,515` checked sample points (`101/101` passed).

---

## 6. Optional Web GLB Export (Blender 5.2)

- **Real bug observed:** Blender 5.2’s glTF exporter drops `Base Color` when procedural Ambient Occlusion or `Mix` nodes are wired into `Principled BSDF` (`32/32` house materials lost color).
- **Fix before exporting:**
  1. Strip any dummy scale-reference objects (e.g., `ScaleRefs__*`).
  2. For every material whose `Base Color` socket is linked to a node other than `TEX_IMAGE`, read the upstream `MIX` (`data_type == 'RGBA'`, `blend_type == 'MIX'`) inputs `A` and `B` and compute a representative linear midtone (`0.55 * A + 0.45 * B`), or fall back to `mat.diffuse_color` if `default_value` is still Blender’s `0.8` grey. Remove the link and assign `bc_in.default_value`.
  3. Unlink procedural `Roughness`, `Metallic`, `Normal`, `Specular IOR Level`, `Coat Weight`, and `Subsurface Weight` (keeping `TEX_IMAGE`, `SEPARATE_COLOR`, `NORMAL_MAP`). Set `Subsurface Weight = 0.0`, `Specular IOR Level = 0.5`, and zero `Coat Weight` when `< 0.35`.
  4. Unparent keeping world transforms, apply scale/rotation, center in `XY`, and shift so `Z_min = 0` (meters).
  5. Export via `bpy.ops.export_scene.gltf` with `export_format='GLB'`, `export_yup=True`, `export_apply=True`, `export_draco_mesh_compression_enable=True`, `export_draco_mesh_compression_level=6`, `export_draco_position_quantization=14`, `export_draco_normal_quantization=10`, `export_draco_texcoord_quantization=12`.
  6. Parse the exported GLB JSON chunk and assert `0` materials are missing `baseColorFactor` (or `baseColorTexture`).

---

## 7. Reference Metrics (This Project)

- **v1 (`trimesh`):** `2,326` core LOC (`935 + 1,391`), `64` meshes, `64,432` web GLB tris (`70,400` before stripping 8 `ScaleRefs__*`), `488,616 B` (`477.2 KiB`) Draco GLB, `2,722.2 cm³` post-fix STL.
- **v2 (Blender `bpy`/`bmesh`):** `2,622` core LOC (`808 + 1,496 + 318`) + `346` LOC post-process, `15` collections, `32` procedural materials, `64` meshes, `176,652` web GLB tris, `781,044 B` (`762.7 KiB`) Draco GLB.
- **Final v2 print outputs:** `4,195` primitives (`0` skipped) → `1` shell, `242,180` STL tris, `2,759.8 cm³`, `7,817.3 cm²`, `245.5 × 224.7 × 252.6 mm`; 8-color `.3mf` = `3,036,229 B` (`2,759.8 cm³`).
