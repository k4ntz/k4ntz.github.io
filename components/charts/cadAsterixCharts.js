'use client';
/* eslint-disable @next/next/no-img-element */

import React, { useState } from 'react';
import ModelViewerCard from '@/components/modelViewerCard';

const MODEL_BASE = '/models/ai-assisted-cad-asterix';
const IMG_BASE = '/images/blogs/ai-assisted-cad-asterix';

/* ==========================================================================
   1. Interactive House 3D Viewer (`cad-house-viewer`)
   ========================================================================== */

const HOUSE_MODELS = {
  v1: {
    id: 'v1',
    url: `${MODEL_BASE}/house-v1-trimesh.glb`,
    posterUrl: `${IMG_BASE}/poster-house-v1-trimesh.jpg`,
    alt: 'La Maison qui rend fou v1 Python and trimesh cutaway model',
    trisLabel: '64,432 tris',
    matLabel: '64 flat RGBA mats',
    sizeLabel: '477.2 KiB',
    note: 'Final post-fix v1 trimesh geometry with the 8 ScaleRefs dummy nodes stripped (the earlier 4-flight stair collision was already fixed before this export).',
  },
  v2: {
    id: 'v2',
    url: `${MODEL_BASE}/house-v2-blender.glb`,
    posterUrl: `${IMG_BASE}/poster-house-v2-blender.jpg`,
    alt: 'La Maison qui rend fou v2 native Blender bpy cutaway model',
    trisLabel: '176,652 tris',
    matLabel: '32 materials (clearcoat)',
    sizeLabel: '762.7 KiB',
    note: 'Native Blender bpy/bmesh rebuild (245.4 × 252.6 × 224.6 mm glTF Y-up) with flattened base colors, Copperplate 3D inscriptions, and 101/101 verified stair steps.',
  },
  v3: {
    id: 'v3',
    url: `${MODEL_BASE}/house-v3-sculta.glb`,
    posterUrl: `${IMG_BASE}/poster-house-v3-sculta.jpg`,
    alt: 'La Maison qui rend fou v3 Sculta-Pipe cutaway model',
    trisLabel: '170,220 instanced tris',
    matLabel: '32 flat PBR mats (252 shared meshes)',
    sizeLabel: '667.9 KiB',
    note: 'Standalone 980-line Sculta-Pipe (v0.4.7) rebuild preserving 252 instanced meshes across 914 objects (0/32 missing base colors natively, 101/101 verified stair steps, built-in 5×7 pixel-block text3d).',
  },
};

const HOUSE_GALLERIES = {
  v1: [
    {
      src: `${IMG_BASE}/house-slider-v1.jpg`,
      label: '3/4 cutaway',
      alt: 'La Maison qui rend fou v1 repaired trimesh 3/4 cutaway rendered in Cycles',
      caption: 'Repaired v1 trimesh geometry (64,432 web GLB tris) rendered in Cycles.',
    },
    {
      src: `${IMG_BASE}/house-v1-threejs-original.jpg`,
      label: 'Three.js',
      alt: 'Original v1 Three.js preview render of La Maison qui rend fou cutaway',
      caption: 'Original v1 Three.js preview with flat shading and simpler profiles.',
    },
  ],
  v2: [
    {
      src: `${IMG_BASE}/house-v2-cycles-hero.jpg`,
      label: '3/4 cutaway',
      alt: 'La Maison qui rend fou v2 native Blender Cycles 3/4 cutaway render',
      caption: 'Cycles 3/4 cutaway showing the split-level staircase labyrinth and portico.',
    },
    {
      src: `${IMG_BASE}/house-v2-front.jpg`,
      label: 'Front',
      alt: 'La Maison qui rend fou v2 front cutaway elevation revealing guichets and PLAN board',
      caption: 'Front cutaway revealing the walnut guichet counters and PLAN board.',
    },
    {
      src: `${IMG_BASE}/house-v2-exterior.jpg`,
      label: 'Exterior',
      alt: 'La Maison qui rend fou v2 exterior facade with S·P·Q·R portico and balconies',
      caption: 'Exterior facade with grilled arched windows, balconies, and S·P·Q·R portico.',
    },
    {
      src: `${IMG_BASE}/house-v2-closeup-high.jpg`,
      label: 'Upper atrium',
      alt: 'Close-up Cycles render of the upper stairs, Roman bust, PLAN board, and crimson arrows',
      caption: 'Upper atrium close-up: Roman bust, PLAN board, and crimson directional arrows.',
    },
    {
      src: `${IMG_BASE}/house-v2-right-side.jpg`,
      label: 'Side section',
      alt: 'Right-side cutaway Cycles render showing the Venus de Milo alcove and guichet banks',
      caption: 'Right cutaway showing the Venus de Milo alcove and two-tier guichet banks.',
    },
    {
      src: `${IMG_BASE}/house-v2-top-iso.jpg`,
      label: 'Top iso',
      alt: 'High isometric Cycles render overlooking all 12 stair flights of La Maison qui rend fou',
      caption: 'High isometric overview of all 12 stair flights (101 verified steps).',
    },
  ],
  v3: [
    {
      src: `${IMG_BASE}/house-slider-v3-sculta.jpg`,
      label: '3/4 (Cycles)',
      alt: 'La Maison qui rend fou v3 Sculta-Pipe GLB rendered in Cycles 64 spp',
      caption: 'Sculta v3 GLB rendered in Cycles 64 spp (252 instanced meshes).',
    },
    {
      src: `${IMG_BASE}/sculta-portico-cycles.jpg`,
      label: 'Portico',
      alt: 'Close-up Cycles render of the Sculta portico with twisted porphyry columns and 5×7 lettering',
      caption: 'Twisted sweep porphyry columns, smooth arch rings, and 5×7 block lettering.',
    },
    {
      src: `${IMG_BASE}/house-slider-sculta-native.jpg`,
      label: 'Native raster',
      alt: 'Sculta 0.4.7 native zero-GPU CPU raster render of La Maison qui rend fou',
      caption: 'Sculta 0.4.7 native zero-GPU CPU rasterizer (0.40 s cold).',
    },
    {
      src: `${IMG_BASE}/sculta-native-quad.jpg`,
      label: '4-view quad',
      alt: 'Sculta 0.4.7 built-in four-view orthographic and isometric ligne-claire preview',
      caption: 'Built-in 4-view ligne-claire orthographic and isometric preview.',
      fit: 'contain',
    },
  ],
};

const HOUSE_PRESETS = [
  { id: 'three-quarter', label: '3/4', cameraOrbit: '41deg 72deg 0.80m', cameraTarget: '0m 0.118m 0m', radiusM: 0.80 },
  { id: 'portico', label: 'Portico', cameraOrbit: '-32deg 76deg 0.68m', cameraTarget: '0m 0.118m 0m', radiusM: 0.68 },
  { id: 'guichets', label: 'Guichets', cameraOrbit: '28deg 74deg 0.44m', cameraTarget: '-0.01m 0.105m 0.01m', radiusM: 0.44 },
  { id: 'plan', label: 'Plan', cameraOrbit: '24deg 28deg 0.82m', cameraTarget: '0m 0.110m 0m', radiusM: 0.82 },
];

export function CadHouseViewer() {
  const [version, setVersion] = useState('v2');
  const activeModel = HOUSE_MODELS[version] || HOUSE_MODELS.v2;
  const activeGallery = HOUSE_GALLERIES[version] || HOUSE_GALLERIES.v2;

  const tabRows = [
    {
      id: 'version',
      label: 'Build',
      mode: 'pipeline',
      activeId: version,
      options: [
        { id: 'v1', label: 'v1 Python / trimesh' },
        { id: 'v2', label: 'v2 Blender bpy' },
      ],
    },
  ];

  return (
    <ModelViewerCard
      id="cad-house-viewer"
      title="Gallery & Interactive 3D · La Maison qui rend fou (v1 vs. v2)"
      subtitle="Browse the studio renders first, then open the 3D tile (or click View 3D) to rotate, pan, and zoom the Draco GLB."
      takeaway="Opening 3D plays a short intro sway and hands over full orbit, pan, and zoom control; switching builds preserves your exact camera."
      tabRows={tabRows}
      activeModel={activeModel}
      gallery={activeGallery}
      presets={HOUSE_PRESETS}
      defaultPresetId="three-quarter"
      minCameraOrbit="auto 0deg 0.25m"
      maxCameraOrbit="auto 92deg 1.40m"
      minRadiusM={0.25}
      maxRadiusM={1.40}
      onSelectTab={(_, nextId) => setVersion(nextId)}
      footerNote="Self-hosted @google/model-viewer 4.4.0 + Draco 1.5.6 · GLB stays unloaded until 3D is opened · inspection preview only (no STL/3MF download)."
    />
  );
}

export function CadScultaViewer() {
  const [version, setVersion] = useState('v3');
  const activeModel = HOUSE_MODELS[version] || HOUSE_MODELS.v3;
  const activeGallery = HOUSE_GALLERIES[version] || HOUSE_GALLERIES.v3;

  const tabRows = [
    {
      id: 'version',
      label: 'Engine',
      mode: 'pipeline',
      activeId: version,
      options: [
        { id: 'v2', label: 'v2 Blender bpy' },
        { id: 'v3', label: 'v3 Sculta-Pipe' },
      ],
    },
  ];

  return (
    <ModelViewerCard
      id="cad-sculta-viewer"
      title="Gallery & Interactive 3D · Blender bpy vs. Sculta-Pipe"
      subtitle="Step through each engine’s renders or jump straight into 3D to compare spiral-fluted columns, arch rings, and typography from the same angle."
      takeaway="Sculta’s 252 instanced meshes compress 12% smaller than Blender’s merged GLB (667.9 vs. 762.7 KiB) while matching dimensions within 0.1 mm."
      tabRows={tabRows}
      activeModel={activeModel}
      gallery={activeGallery}
      presets={HOUSE_PRESETS}
      defaultPresetId="three-quarter"
      minCameraOrbit="auto 0deg 0.25m"
      maxCameraOrbit="auto 92deg 1.40m"
      minRadiusM={0.25}
      maxRadiusM={1.40}
      onSelectTab={(_, nextId) => setVersion(nextId)}
      footerNote="Same verified presets and explicit meter radii as Part 1 · Sculta GLB exported natively with 0/32 missing base colors, then Draco-compressed for web preview."
    />
  );
}

/* ==========================================================================
   2. Interactive Figurine 3D Viewer (`cad-figure-viewer`)
   ========================================================================== */

const FIGURE_MODELS = {
  asterix: {
    primitives: {
      id: 'asterix-primitives',
      url: `${MODEL_BASE}/asterix-primitives.glb`,
      posterUrl: `${IMG_BASE}/poster-asterix-primitives.jpg`,
      alt: 'Astérix procedural Blender primitives figurine',
      trisLabel: '50,388 tris',
      matLabel: '15 materials',
      sizeLabel: '146.7 KiB',
      note: 'Built strictly from scripted primitives in build_figurines.py (44.1 mm tall). Clean 12-color AMS separation, stiff silhouette.',
    },
    clay: {
      id: 'asterix-clay',
      url: `${MODEL_BASE}/asterix-clay.glb`,
      posterUrl: `${IMG_BASE}/poster-asterix-clay.jpg`,
      alt: 'Astérix voxel-remesh clay v2 figurine',
      trisLabel: '164,774 tris',
      matLabel: '16 materials',
      sizeLabel: '443.4 KiB',
      note: '0.16 mm voxel remesh, Laplacian smoothing, and Perlin fold displacement (44.2 mm tall, 13-color AMS split). Softer seams, still boxy anatomy.',
    },
    'triposg-raw': {
      id: 'asterix-triposg-raw',
      url: `${MODEL_BASE}/asterix-triposg-raw.glb`,
      posterUrl: `${IMG_BASE}/poster-asterix-triposg-raw.jpg`,
      alt: 'Astérix raw monochrome TripoSG 505³ figurine',
      trisLabel: '102,762 tris',
      matLabel: '1 clay material',
      sizeLabel: '246.6 KiB',
      note: 'TripoSG 505³ SDF decode (decimated from 853,708 raw tris) with beveled standing base (44.0 mm tall). Sharp silhouette, monochrome only.',
    },
    'triposg-painted': {
      id: 'asterix-triposg-painted',
      url: `${MODEL_BASE}/asterix-triposg-painted.glb`,
      posterUrl: `${IMG_BASE}/poster-asterix-triposg-painted.jpg`,
      alt: 'Astérix painted TripoSG figurine with eye-patch fix',
      trisLabel: '102,762 tris',
      matLabel: '2048² WebP albedo',
      sizeLabel: '761.6 KiB',
      note: 'Same TripoSG mesh with xatlas UVs (0 overlaps > 0.5 mm), 6-view AI matte projection, and the dedicated +22° eye-fix patch (375 KiB WebP).',
    },
    trellis2: {
      id: 'asterix-trellis2',
      url: `${MODEL_BASE}/asterix-trellis2.glb`,
      posterUrl: `${IMG_BASE}/poster-asterix-trellis2.jpg`,
      alt: 'Astérix TRELLIS.2 768 unretouched figurine',
      trisLabel: '130,993 tris',
      matLabel: '2048² WebP albedo',
      sizeLabel: '905.6 KiB',
      note: 'TRELLIS.2-4B 768 (unretouched) after r = 6 voxel-closing remesh and UV-preserving 0.58× web decimation (from 225,850 STL tris). Slight backward knee lean.',
    },
  },
  obelix: {
    primitives: {
      id: 'obelix-primitives',
      url: `${MODEL_BASE}/obelix-primitives.glb`,
      posterUrl: `${IMG_BASE}/poster-obelix-primitives.jpg`,
      alt: 'Obélix procedural Blender primitives figurine',
      trisLabel: '57,352 tris',
      matLabel: '12 materials',
      sizeLabel: '164.9 KiB',
      note: 'Scripted primitives with 12 physical trouser stripes and 10-color AMS split (55.0 mm tall). Crisp color boundaries, geometric silhouette.',
    },
    clay: {
      id: 'obelix-clay',
      url: `${MODEL_BASE}/obelix-clay.glb`,
      posterUrl: `${IMG_BASE}/poster-obelix-clay.jpg`,
      alt: 'Obélix voxel-remesh clay v2 figurine',
      trisLabel: '132,274 tris',
      matLabel: '13 materials',
      sizeLabel: '356.4 KiB',
      note: '0.16 mm voxel-remesh clay pass with 11-color AMS split (55.1 mm tall). Rounds off joints without matching cartoon proportions.',
    },
    'triposg-raw': {
      id: 'obelix-triposg-raw',
      url: `${MODEL_BASE}/obelix-triposg-raw.glb`,
      posterUrl: `${IMG_BASE}/poster-obelix-triposg-raw.jpg`,
      alt: 'Obélix raw monochrome TripoSG 505³ figurine',
      trisLabel: '120,464 tris',
      matLabel: '1 clay material',
      sizeLabel: '284.6 KiB',
      note: 'TripoSG 505³ SDF decode (decimated from 1,099,724 raw tris) with beveled base (54.9 mm tall). Strong pose and braids, monochrome only.',
    },
    'triposg-painted': {
      id: 'obelix-triposg-painted',
      url: `${MODEL_BASE}/obelix-triposg-painted.glb`,
      posterUrl: `${IMG_BASE}/poster-obelix-triposg-painted.jpg`,
      alt: 'Obélix painted TripoSG figurine with eye-patch fix',
      trisLabel: '120,464 tris',
      matLabel: '2048² WebP albedo',
      sizeLabel: '857.2 KiB',
      note: 'Same TripoSG mesh with xatlas UVs, 6-view AI matte projection, and the +22° eye-fix patch (405 KiB WebP). Cleanest face and braid bows.',
    },
    trellis2: {
      id: 'obelix-trellis2',
      url: `${MODEL_BASE}/obelix-trellis2.glb`,
      posterUrl: `${IMG_BASE}/poster-obelix-trellis2.jpg`,
      alt: 'Obélix TRELLIS.2 768 unretouched figurine',
      trisLabel: '149,236 tris',
      matLabel: '2048² WebP albedo',
      sizeLabel: '1,276.2 KiB',
      note: 'TRELLIS.2-4B 768 (unretouched) after r = 3 voxel-closing remesh and 0.42× web decimation (from 355,324 STL tris). Note the stray third bow on the left bicep, speckled pale eyes, slightly grayish brows/forelock, and tiny back-waistband notch.',
    },
  },
};

const FIGURE_PRESETS = {
  asterix: [
    { id: 'front', label: 'Front', cameraOrbit: '0deg 82deg 0.128m', cameraTarget: '0m 0.0225m 0m', radiusM: 0.128 },
    { id: 'three-quarter', label: '3/4', cameraOrbit: '16deg 76deg 0.130m', cameraTarget: '0m 0.0225m 0m', radiusM: 0.130 },
    { id: 'back', label: 'Back', cameraOrbit: '180deg 78deg 0.130m', cameraTarget: '0m 0.0225m 0m', radiusM: 0.130 },
    { id: 'face', label: 'Face', cameraOrbit: '8deg 78deg 0.060m', cameraTarget: '0m 0.0325m 0m', radiusM: 0.060 },
  ],
  obelix: [
    { id: 'front', label: 'Front', cameraOrbit: '0deg 82deg 0.158m', cameraTarget: '0m 0.0278m 0m', radiusM: 0.158 },
    { id: 'three-quarter', label: '3/4', cameraOrbit: '16deg 76deg 0.160m', cameraTarget: '0m 0.0278m 0m', radiusM: 0.160 },
    { id: 'back', label: 'Back', cameraOrbit: '180deg 78deg 0.160m', cameraTarget: '0m 0.0278m 0m', radiusM: 0.160 },
    { id: 'face', label: 'Face', cameraOrbit: '8deg 78deg 0.066m', cameraTarget: '0m 0.0435m 0m', radiusM: 0.066 },
  ],
};

function getFigurePresets(subjectId) {
  return FIGURE_PRESETS[subjectId] || FIGURE_PRESETS.asterix;
}

export function CadFigureViewer() {
  const [character, setCharacter] = useState('asterix');
  const [pipeline, setPipeline] = useState('triposg-painted');

  const activeModel =
    (FIGURE_MODELS[character] && FIGURE_MODELS[character][pipeline]) ||
    FIGURE_MODELS.asterix['triposg-painted'];

  const tabRows = [
    {
      id: 'character',
      label: 'Character',
      mode: 'subject',
      activeId: character,
      options: [
        { id: 'asterix', label: 'Astérix' },
        { id: 'obelix', label: 'Obélix' },
      ],
    },
    {
      id: 'pipeline',
      label: 'Pipeline',
      mode: 'pipeline',
      activeId: pipeline,
      options: [
        { id: 'primitives', label: 'Primitives' },
        { id: 'clay', label: 'Clay v2' },
        { id: 'triposg-raw', label: 'TripoSG raw' },
        { id: 'triposg-painted', label: 'TripoSG painted' },
        { id: 'trellis2', label: 'TRELLIS.2' },
      ],
    },
  ];

  const handleSelectTab = (rowId, nextId) => {
    if (rowId === 'character') setCharacter(nextId);
    else if (rowId === 'pipeline') setPipeline(nextId);
  };

  return (
    <ModelViewerCard
      id="cad-figure-viewer"
      title="Interactive 3D · Astérix & Obélix Across All Pipelines"
      subtitle="One character slot at a time (44 mm vs. 55 mm diorama scale). Switching pipelines preserves your orbit; switching characters rescales camera distance."
      takeaway="Try Obélix on the Face and Back presets to compare TripoSG painted against unretouched TRELLIS.2 side by side."
      tabRows={tabRows}
      activeModel={activeModel}
      presets={getFigurePresets(character)}
      defaultPresetId="three-quarter"
      getPresetsForSubject={getFigurePresets}
      minCameraOrbit="auto 0deg 0.032m"
      maxCameraOrbit="auto 95deg 0.36m"
      minRadiusM={0.032}
      maxRadiusM={0.36}
      onSelectTab={handleSelectTab}
      footerNote="Explicit meter radii (not %) prevent stale bounding-sphere zoom jumps across models. TRELLIS.2 previews use UV-preserving decimation (0.58× / 0.42×) for smooth mobile framing."
    />
  );
}

/* ==========================================================================
   3. Reusable Before / After Drag Slider (`cad-house-slider`, `cad-eyes-slider`)
   ========================================================================== */

function BeforeAfterSlider({
  id,
  title,
  subtitle,
  takeaway,
  tabs,
  activeTab,
  onTabChange,
  tabAriaLabel = 'Select character',
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  beforeAlt,
  afterAlt,
  ariaLabel,
  aspectRatio = '4 / 3',
  maxWidth = '100%',
  footerNote,
}) {
  const [pct, setPct] = useState(50);

  return (
    <figure
      className="sci-chart-card cad-ba-card"
      data-slider-id={id}
      data-no-lightbox="true"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="sci-chart-header">
        <div className="sci-chart-title-row">
          <div>
            <figcaption className="sci-chart-title">{title}</figcaption>
            {subtitle && <p className="sci-chart-subtitle">{subtitle}</p>}
          </div>
          {tabs && tabs.length > 0 && (
            <div className="sci-chart-tabs" role="tablist" aria-label={tabAriaLabel}>
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  className={`sci-chart-tab ${activeTab === t.id ? 'is-active' : ''}`}
                  onClick={() => onTabChange(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="sci-chart-body cad-ba-body">
        {takeaway && (
          <div className="sci-chart-takeaway">
            <span className="sci-chart-takeaway-label">Takeaway</span>
            <span>{takeaway}</span>
          </div>
        )}

        <div
          className="cad-ba-stage"
          style={{ aspectRatio, maxWidth }}
        >
          <img
            src={afterSrc}
            alt={afterAlt}
            className="cad-ba-img"
            loading="lazy"
            draggable={false}
          />
          <img
            src={beforeSrc}
            alt={beforeAlt}
            className="cad-ba-img cad-ba-before"
            style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
            loading="lazy"
            draggable={false}
          />
          <span className="cad-ba-badge cad-ba-badge-left">{beforeLabel}</span>
          <span className="cad-ba-badge cad-ba-badge-right">{afterLabel}</span>

          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={pct}
            aria-label={ariaLabel}
            className="cad-ba-range"
            onChange={(e) => setPct(Number(e.target.value))}
          />

          <div
            className="cad-ba-divider"
            style={{ left: `${pct}%` }}
            aria-hidden="true"
          >
            <span className="cad-ba-handle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m8 7-5 5 5 5" />
                <path d="m16 7 5 5-5 5" />
              </svg>
            </span>
          </div>
        </div>
      </div>

      {footerNote && <div className="sci-chart-footer-note">{footerNote}</div>}
    </figure>
  );
}

export function CadHouseSlider() {
  return (
    <BeforeAfterSlider
      id="cad-house-slider"
      title="Before / After · House v1 (trimesh) vs. v2 (Blender bpy)"
      subtitle="Drag the divider or use left/right arrow keys across the pixel-locked 1280×960 comparison."
      beforeSrc={`${IMG_BASE}/house-slider-v1.jpg`}
      afterSrc={`${IMG_BASE}/house-slider-v2.jpg`}
      beforeLabel="v1 trimesh"
      afterLabel="v2 Blender bpy"
      beforeAlt="La Maison qui rend fou v1 Python trimesh build"
      afterAlt="La Maison qui rend fou v2 native Blender bpy build"
      ariaLabel="Compare house v1 trimesh and v2 Blender bpy renders"
      aspectRatio="4 / 3"
      footerNote="Both frames use the repaired final geometry (64,432 vs. 176,652 web GLB tris) so the stair flights line up at the exact same coordinates."
    />
  );
}

const SCULTA_SLIDER_PAIRS = {
  cycles: {
    beforeSrc: `${IMG_BASE}/house-slider-v2.jpg`,
    afterSrc: `${IMG_BASE}/house-slider-v3-sculta.jpg`,
    beforeLabel: 'v2 Blender bpy',
    afterLabel: 'v3 Sculta-Pipe',
    beforeAlt: 'La Maison qui rend fou v2 native Blender bpy build rendered in Cycles',
    afterAlt: 'La Maison qui rend fou v3 Sculta-Pipe build rendered in Cycles',
    note: 'Same Cycles 64 spp studio rig on both flattened web GLBs: compare the spiral-fluted columns, arch rings, and S·P·Q·R / PLAN inscriptions.',
  },
  raster: {
    beforeSrc: `${IMG_BASE}/house-slider-sculta-hybrid.jpg`,
    afterSrc: `${IMG_BASE}/house-slider-sculta-native.jpg`,
    beforeLabel: 'Cycles (5.76 s)',
    afterLabel: 'Sculta (0.40 s)',
    beforeAlt: 'Sculta GLB rendered with Blender Cycles 64 spp Metal GPU',
    afterAlt: 'Sculta model rendered with Sculta native zero-GPU software rasterizer',
    note: 'Exact same Sculta geometry and 1280×960 camera: Sculta’s zero-GPU rasterizer renders 14.4× faster (0.40 s incl. re-eval vs. 5.76 s) in a crisp ligne-claire style, without soft GI shadows.',
  },
};

export function CadScultaSlider() {
  const [mode, setMode] = useState('raster');
  const pair = SCULTA_SLIDER_PAIRS[mode] || SCULTA_SLIDER_PAIRS.raster;

  return (
    <BeforeAfterSlider
      id="cad-sculta-slider"
      title="Before / After · Sculta Native Raster vs. Blender Cycles"
      subtitle="Drag the divider or use left/right arrow keys across the aligned 1280×960 renders; toggle to compare geometry parity in Cycles."
      tabs={[
        { id: 'raster', label: 'Cycles vs. raster' },
        { id: 'cycles', label: 'Blender vs. Sculta' },
      ]}
      activeTab={mode}
      onTabChange={setMode}
      tabAriaLabel="Select comparison mode"
      beforeSrc={pair.beforeSrc}
      afterSrc={pair.afterSrc}
      beforeLabel={pair.beforeLabel}
      afterLabel={pair.afterLabel}
      beforeAlt={pair.beforeAlt}
      afterAlt={pair.afterAlt}
      ariaLabel={
        mode === 'raster'
          ? 'Compare Blender Cycles and Sculta native CPU raster renders'
          : 'Compare Blender v2 and Sculta v3 geometry under Cycles'
      }
      aspectRatio="4 / 3"
      footerNote={pair.note}
    />
  );
}

const EYE_SLIDER_PAIRS = {
  asterix: {
    beforeSrc: `${IMG_BASE}/asterix-eyes-before.jpg`,
    afterSrc: `${IMG_BASE}/asterix-eyes-after.jpg`,
    beforeAlt: 'Astérix eyes before dedicated +22° patch showing double-projected pupils',
    afterAlt: 'Astérix eyes after dedicated +22° patch with crisp recentered pupils',
    note: 'Astérix +22° eye patch: gradient NCC 0.9962 across 35,672 texels, 0.00 px alignment shift.',
  },
  obelix: {
    beforeSrc: `${IMG_BASE}/obelix-eyes-before.jpg`,
    afterSrc: `${IMG_BASE}/obelix-eyes-after.jpg`,
    beforeAlt: 'Obélix eyes before dedicated +22° patch',
    afterAlt: 'Obélix eyes after dedicated +22° patch with recentered pupils',
    note: 'Obélix +22° eye patch: gradient NCC 0.9491 across 20,105 texels, 0.00 px alignment shift.',
  },
};

export function CadEyesSlider() {
  const [character, setCharacter] = useState('asterix');
  const pair = EYE_SLIDER_PAIRS[character] || EYE_SLIDER_PAIRS.asterix;

  return (
    <BeforeAfterSlider
      id="cad-eyes-slider"
      title="Before / After · Dedicated +22° Eye-Patch Repair (TripoSG)"
      subtitle="Blending 0° front and 38° top-front projections across the nose shadow split the pupils; one dedicated +22° guide fixes both faces."
      tabs={[
        { id: 'asterix', label: 'Astérix' },
        { id: 'obelix', label: 'Obélix' },
      ]}
      activeTab={character}
      onTabChange={setCharacter}
      beforeSrc={pair.beforeSrc}
      afterSrc={pair.afterSrc}
      beforeLabel="Before (6-view blend)"
      afterLabel="After (+22° eye patch)"
      beforeAlt={pair.beforeAlt}
      afterAlt={pair.afterAlt}
      ariaLabel={`Compare ${character === 'asterix' ? 'Astérix' : 'Obélix'} eyes before and after the +22 degree patch`}
      aspectRatio="1 / 1"
      maxWidth="520px"
      footerNote={pair.note}
    />
  );
}

/* ==========================================================================
   4. Interactive SVG Pipeline Diagram (`cad-painting-pipeline`)
   ========================================================================== */

const PIPELINE_NODES = {
  input: {
    id: 'input',
    track: 'shared',
    kicker: 'INPUT',
    title: 'Shared Studio Ref',
    script: 'ref-asterix.jpg / ref-obelix.jpg',
    params: '1 clean front studio view per character (800×800 px web copy), isolated on a plain white background.',
    output: 'Identical conditioning input fed into both TripoSG and TRELLIS.2.',
    fix: 'Holding the input image fixed isolates geometry, color, and mesh-repair trade-offs between the two 3D models.',
  },
  a1: {
    id: 'a1',
    track: 'triposg',
    kicker: 'A1 · DIFFUSE',
    title: 'TripoSG 1.5B + 505³ SDF',
    script: 'run_triposg_mac.py (110 LOC)',
    params: 'VAST-AI/TripoSG (MIT, ungated) on PyTorch MPS · 1.5B DiT (fp16) + SDF VAE (fp32) + DINOv2 · 45 steps, CFG 7.0, seed 42 · cached latents re-decoded at octree depth 9 (505³).',
    output: '853,708 raw tris (Astérix: 94.4 s diff. + 120.7 s decode, n = 1) · 1,099,724 raw tris (Obélix: 98.5 s diff. + 141.3 s decode, n = 1).',
    fix: 'Re-decoding cached latents at depth 9 lifted raw detail roughly 4× over depth 8 (214,674 / 276,468 faces) without re-running diffusion.',
  },
  a2: {
    id: 'a2',
    track: 'triposg',
    kicker: 'A2 · REPAIR',
    title: 'Repair, Decimate & Base',
    script: 'prepare_triposg_stl.py (190 LOC)',
    params: 'Scales to diorama height (44.00 mm Astérix, 54.90 mm Obélix), grounds at Z = 0, and adds beveled circular standing bases (Ø 22.2 × 2.0 mm / Ø 26.8 × 2.2 mm).',
    output: '1-shell watertight STLs: 102,762 tris / 3.22 cm³ (Astérix) and 120,464 tris / 14.45 cm³ (Obélix).',
    fix: 'Turns raw floating SDF output into a printable single shell with a stable base; geometry stays monochrome at this stage.',
  },
  a3: {
    id: 'a3',
    track: 'triposg',
    kicker: 'A3 · UNWRAP',
    title: 'xatlas UV Unwrap',
    script: 'unwrap_xatlas.py (78 LOC)',
    params: '2048×2048 atlas with 6 px chart padding, followed by 3D nearest-texel seeding for isolated sub-pixel orphan triangles (15 Astérix / 31 Obélix).',
    output: '2,121,566 valid texels (50.6%) on Astérix · 2,210,146 (52.7%) on Obélix.',
    fix: 'Blender Smart UV Project left 154 overlapping valid faces > 0.5 mm on Astérix (max 4.56 mm, black tunic smudge on his wrist) and 397 on Obélix (max 4.08 mm). xatlas dropped both to 0 (max 0.069 mm / 0.158 mm).',
  },
  a4: {
    id: 'a4',
    track: 'triposg',
    kicker: 'A4 · PAINT',
    title: '6-View AI Paint & Bake',
    script: 'render_paint_views.py (350 LOC) + bake_multiview_paint.py (453 LOC)',
    params: '6 orthographic 1024×1024 clay + float-depth views per character (front 0°, back, left, right, top-front 38°, top-back) → 12 flat-matte AI-painted views → depth-weighted UV projection.',
    output: 'Silhouette IoU 0.9814–0.9910 (Astérix) and 0.9928–0.9946 (Obélix).',
    fix: 'Flat-matte prompting avoids baking harsh studio shadows into albedo, while float depth maps reject occluded pixels behind arms or helmets.',
  },
  a5: {
    id: 'a5',
    track: 'triposg',
    kicker: 'A5 · PATCH',
    title: 'Dedicated +22° Eye Patch',
    script: 'render_face_guides.py (278 LOC) + patch_eyes.py (329 LOC) + export_and_render_painted.py (355 LOC)',
    params: 'Single 1024×1024 orthographic +22° face guide, AI repaint, depth-masked projection, and supersampled pupil recentering.',
    output: '0.00 px alignment shift on both · gradient NCC 0.9962 (35,672 texels, Astérix) and 0.9491 (20,105 texels, Obélix).',
    fix: 'Fixed double-projected pupils caused by blending 0° and 38° views across the nose shadow, replaced quadratic sclera extrapolation with a planar fit, and closed a 4 px hollow-moat dilation bug (iterations 4 vs. 8 → 10).',
  },
  b1: {
    id: 'b1',
    track: 'trellis2',
    kicker: 'B1 · GENERATE',
    title: 'TRELLIS.2-4B 768 Cascade',
    script: 'trellis2mlx CLI (MLX-native)',
    params: 'rembg U2-Net matting + gated-manual DINOv3 (1.13 GB) + TRELLIS.2-4B (12.23 GB) + ss_dec (148 MB) · 768 cascade, 12 steps, --max-tokens 24576, seed 42.',
    output: 'Astérix: 206.0 s, 9.96 GB RSS / 23.9 GB footprint · Obélix: 333.9 s, 12.34 GB RSS / 37.1 GB footprint (0 swaps, n = 1).',
    fix: 'Produces native joint geometry and PBR color in one MLX run, eliminating 12 external image-painting calls, at the cost of manual DINOv3 gating and higher memory.',
  },
  b2: {
    id: 'b2',
    track: 'trellis2',
    kicker: 'B2 · VOXELS',
    title: 'Raw Decoded O-Voxels',
    script: 'prepare_trellis2.py (448 LOC, stage 1)',
    params: 'Reads decoded occupancy directly before fast-simplification runs.',
    output: 'Astérix: 1,110,976 voxels / 2,220,718 raw faces (1,578 LR, 3,721 HR tokens) · Obélix: 2,385,155 voxels / 5,039,744 raw faces (2,649 LR, 6,368 HR tokens).',
    fix: 'Using --simplify-first crushed Obélix to 177,465 faces with 62,294 non-manifold edges and faceted his nose/belly; OpenVDB leaked through 47,637 open boundary edges on Astérix (2.26 mm³, 9,443 shells).',
  },
  b3: {
    id: 'b3',
    track: 'trellis2',
    kicker: 'B3 · REMESH',
    title: 'Voxel-Closing Solid Remesh',
    script: 'prepare_trellis2.py (SciPy ndimage + scikit-image)',
    params: 'Separable 3D morphological closing (maximum_filter → binary_fill_holes → minimum_filter; r = 6 Astérix, r = 3 Obélix) → Gaussian smoothing → Lewiner marching cubes (level = 0.38).',
    output: 'Closed, smooth, watertight isosurface free of open O-Voxel slits.',
    fix: 'Bridges thin open seams in voxel space before meshing so interior cavities fill reliably without eroding fine silhouette features.',
  },
  b4: {
    id: 'b4',
    track: 'trellis2',
    kicker: 'B4 · SOLID',
    title: 'Manifold3D Simplify & Base',
    script: 'prepare_trellis2.py (Manifold3D)',
    params: 'Manifold3D tolerance simplification (0.015 mm) + boolean union with beveled circular base (Ø 23.12 mm Astérix / Ø 27.60 mm Obélix).',
    output: '1-shell watertight STLs: 225,850 tris / 3.20 cm³ (Astérix, 44.08 mm) and 355,324 tris / 14.84 cm³ (Obélix, 54.98 mm).',
    fix: 'Guarantees a single manifold shell ready for slicing while keeping nose, belly, and braid curves smooth.',
  },
  b5: {
    id: 'b5',
    track: 'trellis2',
    kicker: 'B5 · RE-BAKE',
    title: 'xatlas + MLX Texture Re-Bake',
    script: 'prepare_trellis2.py (xatlas + MLX bake_texture)',
    params: 'Fresh xatlas UV unwrap paired with MLX 2048×2048 texture re-baking straight from the raw decoded O-Voxels.',
    output: '2048×2048 PBR-baked textured GLB (11.29 MB / 16.67 MB source PNG GLB before web compression).',
    fix: 'Transfers native TRELLIS.2 colors onto the repaired watertight mesh without manual touch-ups (preserving Obélix’s unretouched artifacts for a fair comparison).',
  },
  output: {
    id: 'output',
    track: 'shared',
    kicker: 'EXPORT',
    title: 'Shared Web GLB Export',
    script: 'blender_src/export_web_handoff.py (562 LOC)',
    params: 'Meters, glTF Y-up (+Z front), centered XZ, grounded at Y = 0, Draco level 6 (pos = 14, norm = 10, uv = 12), 2048×2048 WebP (q = 88). TRELLIS.2 meshes get UV-preserving decimation (0.58× / 0.42×).',
    output: 'TripoSG painted: 761.6 / 857.2 KiB (down from 5.61 / 6.41 MB) · TRELLIS.2: 905.6 / 1,276.2 KiB (down from 11.29 / 16.67 MB).',
    fix: 'Cuts multi-megabyte archival GLBs to mobile-friendly previews and flattens Blender shader nodes so 0 materials drop baseColor.',
  },
};

const TRACK_A_BOXES = [
  { id: 'a1', x: 124, title: 'TripoSG 1.5B', lines: ['45 steps, CFG 7.0', '505³ SDF decode', '854K / 1.10M tris'] },
  { id: 'a2', x: 265, title: 'Clean & Base', lines: ['Decimate + repair', 'Beveled stand', '103K / 120K tris'] },
  { id: 'a3', x: 406, title: 'xatlas UVs', lines: ['2048², 6 px pad', '0 overlaps >0.5mm', '(was 154 / 397)'] },
  { id: 'a4', x: 547, title: '6-View Bake', lines: ['6 ortho 1024²', 'IoU 0.981–0.995', 'Depth-weighted'] },
  { id: 'a5', x: 688, title: '+22° Eye Fix', lines: ['Planar sclera fit', '0.00 px shift', '35.7K / 20.1K px'] },
];

const TRACK_B_BOXES = [
  { id: 'b1', x: 124, title: 'TRELLIS.2 768', lines: ['rembg + DINOv3', 'trellis2mlx, 12 st.', 'Seed 42 cascade'] },
  { id: 'b2', x: 265, title: 'Raw O-Voxels', lines: ['1.11M / 2.39M vox', '2.22M / 5.04M tris', 'Skip fast-simplify'] },
  { id: 'b3', x: 406, title: 'Voxel Closing', lines: ['Close r=6 / r=3', 'Fill + Gaussian', 'Lewiner MC 0.38'] },
  { id: 'b4', x: 547, title: 'Manifold3D', lines: ['Simplify 0.015 mm', 'Beveled stand', '226K / 355K tris'] },
  { id: 'b5', x: 688, title: 'xatlas + MLX', lines: ['2048² UV unwrap', 'Raw-voxel re-bake', 'Native PBR color'] },
];

function onActivateKey(event, fn) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    fn();
  }
}

export function CadPaintingPipeline() {
  const [trackFilter, setTrackFilter] = useState('both');
  const [selectedId, setSelectedId] = useState('a3');

  const selected = PIPELINE_NODES[selectedId] || PIPELINE_NODES.a3;

  const isDimmed = (track) => {
    if (trackFilter === 'both' || track === 'shared') return false;
    return trackFilter !== track;
  };

  const handleTrackChange = (next) => {
    setTrackFilter(next);
    if (next === 'triposg' && selected.track === 'trellis2') {
      setSelectedId('a3');
    } else if (next === 'trellis2' && selected.track === 'triposg') {
      setSelectedId('b3');
    }
  };

  const renderStepBox = (box, y, track, accentColor, softFill) => {
    const meta = PIPELINE_NODES[box.id];
    const active = selectedId === box.id;
    const dimmed = isDimmed(track);
    return (
      <g
        key={box.id}
        role="button"
        tabIndex={0}
        aria-pressed={active}
        aria-label={`${meta.kicker}: ${meta.title}`}
        className={`cad-pipe-node ${active ? 'is-active' : ''}`}
        style={{ opacity: dimmed ? 0.28 : 1, cursor: 'pointer' }}
        onClick={() => setSelectedId(box.id)}
        onKeyDown={(e) => onActivateKey(e, () => setSelectedId(box.id))}
      >
        <rect
          x={box.x}
          y={y}
          width={124}
          height={98}
          rx={4}
          fill={active ? softFill : 'var(--bg-elevated)'}
          stroke={active ? accentColor : 'var(--border-strong)'}
          strokeWidth={active ? 2 : 1}
        />
        <rect
          x={box.x}
          y={y}
          width={124}
          height={3}
          rx={1.5}
          fill={accentColor}
          opacity={active ? 1 : 0.65}
        />
        <text
          x={box.x + 62}
          y={y + 20}
          textAnchor="middle"
          fontSize="8.2"
          fontWeight="700"
          letterSpacing="0.06em"
          fontFamily="var(--font-mono)"
          fill={accentColor}
        >
          {meta.kicker}
        </text>
        <text
          x={box.x + 62}
          y={y + 39}
          textAnchor="middle"
          fontSize="10.8"
          fontWeight="700"
          fontFamily="var(--font-sans)"
          fill="var(--text)"
        >
          {box.title}
        </text>
        {box.lines.map((line, idx) => (
          <text
            key={line}
            x={box.x + 62}
            y={y + 57 + idx * 14}
            textAnchor="middle"
            fontSize="9.1"
            fontFamily="var(--font-sans)"
            fill={idx === 2 ? 'var(--text-muted)' : 'var(--text-subtle)'}
          >
            {line}
          </text>
        ))}
      </g>
    );
  };

  const trackAColor = 'var(--accent)';
  const trackASoft = 'var(--accent-soft)';
  const trackBColor = '#0d9488';
  const trackBSoft = 'rgba(13, 148, 136, 0.10)';

  const mobileGroups = [
    ...(trackFilter !== 'trellis2'
      ? [{ key: 'triposg', label: 'Track A · TripoSG + 6-View Paint', color: trackAColor, items: TRACK_A_BOXES }]
      : []),
    ...(trackFilter !== 'triposg'
      ? [{ key: 'trellis2', label: 'Track B · TRELLIS.2-4B 768 + Remesh', color: trackBColor, items: TRACK_B_BOXES }]
      : []),
  ];

  return (
    <figure className="sci-chart-card cad-pipe-card" data-chart-id="cad-painting-pipeline">
      <div className="sci-chart-header">
        <div className="sci-chart-title-row">
          <div>
            <figcaption className="sci-chart-title">
              Interactive Pipeline · TripoSG vs. TRELLIS.2 768 Remesh
            </figcaption>
            <p className="sci-chart-subtitle">
              Click any stage to inspect the exact script, parameters, and failure mode it resolved.
            </p>
          </div>
          <div className="sci-chart-tabs" role="tablist" aria-label="Filter pipeline track">
            {[
              { id: 'both', label: 'Both' },
              { id: 'triposg', label: 'TripoSG' },
              { id: 'trellis2', label: 'TRELLIS.2' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={trackFilter === t.id}
                className={`sci-chart-tab ${trackFilter === t.id ? 'is-active' : ''}`}
                onClick={() => handleTrackChange(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="sci-chart-body">
        <div className="sci-chart-takeaway">
          <span className="sci-chart-takeaway-label">Takeaway</span>
          <span>
            TripoSG trades 1,843 LOC of UV unwrapping, 6-view projection, and eye patching for crisp faces; TRELLIS.2 delivers native color in one run, shifting the engineering work into watertight voxel remeshing.
          </span>
        </div>

        {/* Desktop / tablet crisp horizontal SVG */}
        <div className="cad-pipe-svg-wrap">
          <svg
            viewBox="0 0 842 352"
            width="100%"
            role="img"
            aria-label="Comparison diagram of the TripoSG post-painting pipeline and the TRELLIS.2 768 voxel-closing remesh pipeline"
            style={{ display: 'block', touchAction: 'pan-y' }}
          >
            <defs>
              <marker id="cad-arrow-a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0,1 L7,4 L0,7 z" fill="var(--accent)" />
              </marker>
              <marker id="cad-arrow-b" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0,1 L7,4 L0,7 z" fill="#0d9488" />
              </marker>
              <marker id="cad-arrow-n" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0,1 L7,4 L0,7 z" fill="var(--text-subtle)" />
              </marker>
            </defs>

            {/* Track lane titles */}
            <text
              x={124}
              y={19}
              fontSize="9"
              fontWeight="700"
              letterSpacing="0.06em"
              fontFamily="var(--font-mono)"
              fill={trackAColor}
              opacity={isDimmed('triposg') ? 0.3 : 1}
            >
              TRACK A · TRIPOSG 505³ + 6-VIEW BLENDER PAINT (MIT, UNGATED)
            </text>
            <text
              x={124}
              y={159}
              fontSize="9"
              fontWeight="700"
              letterSpacing="0.06em"
              fontFamily="var(--font-mono)"
              fill={trackBColor}
              opacity={isDimmed('trellis2') ? 0.3 : 1}
            >
              TRACK B · TRELLIS.2-4B 768 + VOXEL-CLOSING REMESH (MIT + GATED DINOV3)
            </text>

            {/* Shared input node */}
            <g
              role="button"
              tabIndex={0}
              aria-pressed={selectedId === 'input'}
              aria-label="INPUT: Shared Studio Ref"
              className={`cad-pipe-node ${selectedId === 'input' ? 'is-active' : ''}`}
              style={{ cursor: 'pointer' }}
              onClick={() => setSelectedId('input')}
              onKeyDown={(e) => onActivateKey(e, () => setSelectedId('input'))}
            >
              <rect
                x={8}
                y={100}
                width={94}
                height={96}
                rx={4}
                fill={selectedId === 'input' ? 'var(--bg-subtle)' : 'var(--bg-elevated)'}
                stroke={selectedId === 'input' ? 'var(--text)' : 'var(--border-strong)'}
                strokeWidth={selectedId === 'input' ? 2 : 1}
              />
              <text x={55} y={122} textAnchor="middle" fontSize="8.2" fontWeight="700" letterSpacing="0.06em" fontFamily="var(--font-mono)" fill="var(--text-subtle)">
                INPUT
              </text>
              <text x={55} y={142} textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-sans)" fill="var(--text)">
                1 Studio Ref
              </text>
              <text x={55} y={160} textAnchor="middle" fontSize="9.1" fontFamily="var(--font-sans)" fill="var(--text-subtle)">
                800×800 px
              </text>
              <text x={55} y={174} textAnchor="middle" fontSize="9.1" fontFamily="var(--font-sans)" fill="var(--text-subtle)">
                Astérix / Obélix
              </text>
            </g>

            {/* Split connectors from Input -> A1 and B1 */}
            <path
              d="M102 138 L113 138 L113 77 L122 77"
              fill="none"
              stroke={trackAColor}
              strokeWidth={1.6}
              opacity={isDimmed('triposg') ? 0.25 : 0.85}
              markerEnd="url(#cad-arrow-a)"
            />
            <path
              d="M102 158 L113 158 L113 217 L122 217"
              fill="none"
              stroke={trackBColor}
              strokeWidth={1.6}
              opacity={isDimmed('trellis2') ? 0.25 : 0.85}
              markerEnd="url(#cad-arrow-b)"
            />

            {/* Track A step arrows */}
            {TRACK_A_BOXES.slice(0, -1).map((b) => (
              <line
                key={`arr-${b.id}`}
                x1={b.x + 124}
                y1={77}
                x2={b.x + 139}
                y2={77}
                stroke={trackAColor}
                strokeWidth={1.5}
                opacity={isDimmed('triposg') ? 0.25 : 0.85}
                markerEnd="url(#cad-arrow-a)"
              />
            ))}

            {/* Track B step arrows */}
            {TRACK_B_BOXES.slice(0, -1).map((b) => (
              <line
                key={`arr-${b.id}`}
                x1={b.x + 124}
                y1={217}
                x2={b.x + 139}
                y2={217}
                stroke={trackBColor}
                strokeWidth={1.5}
                opacity={isDimmed('trellis2') ? 0.25 : 0.85}
                markerEnd="url(#cad-arrow-b)"
              />
            ))}

            {/* Track A & B step boxes */}
            {TRACK_A_BOXES.map((b) => renderStepBox(b, 28, 'triposg', trackAColor, trackASoft))}
            {TRACK_B_BOXES.map((b) => renderStepBox(b, 168, 'trellis2', trackBColor, trackBSoft))}

            {/* Converging right-side bus from A5 and B5 to shared Web Export */}
            <path
              d="M812 77 L828 77 L828 318 L722 318"
              fill="none"
              stroke={trackAColor}
              strokeWidth={1.5}
              opacity={isDimmed('triposg') ? 0.25 : 0.75}
              markerEnd="url(#cad-arrow-n)"
            />
            <path
              d="M812 217 L828 217"
              fill="none"
              stroke={trackBColor}
              strokeWidth={1.5}
              opacity={isDimmed('trellis2') ? 0.25 : 0.85}
            />
            <path
              d="M828 217 L828 318 L722 318"
              fill="none"
              stroke={trackBColor}
              strokeWidth={1.5}
              strokeDasharray="4 3"
              opacity={isDimmed('trellis2') ? 0.2 : 0.75}
            />

            {/* Shared Web Export node */}
            <g
              role="button"
              tabIndex={0}
              aria-pressed={selectedId === 'output'}
              aria-label="EXPORT: Shared Web GLB Export"
              className={`cad-pipe-node ${selectedId === 'output' ? 'is-active' : ''}`}
              style={{ cursor: 'pointer' }}
              onClick={() => setSelectedId('output')}
              onKeyDown={(e) => onActivateKey(e, () => setSelectedId('output'))}
            >
              <rect
                x={186}
                y={296}
                width={534}
                height={44}
                rx={4}
                fill={selectedId === 'output' ? 'var(--bg-subtle)' : 'var(--bg-elevated)'}
                stroke={selectedId === 'output' ? 'var(--text)' : 'var(--border-strong)'}
                strokeWidth={selectedId === 'output' ? 2 : 1}
              />
              <text x={453} y={314} textAnchor="middle" fontSize="8.5" fontWeight="700" letterSpacing="0.07em" fontFamily="var(--font-mono)" fill="var(--text-subtle)">
                WEB EXPORT · EXPORT_WEB_HANDOFF.PY
              </text>
              <text x={453} y={330} textAnchor="middle" fontSize="10.4" fontWeight="600" fontFamily="var(--font-sans)" fill="var(--text)">
                Draco level 6 + 2048² WebP (q = 88) · 762–1,276 KiB per textured figure GLB
              </text>
            </g>
          </svg>
        </div>

        {/* Mobile readable stacked buttons */}
        <div className="cad-pipe-mobile">
          <button
            type="button"
            className={`cad-pipe-m-btn ${selectedId === 'input' ? 'is-active' : ''}`}
            onClick={() => setSelectedId('input')}
          >
            <span className="cad-pipe-m-kicker">INPUT</span>
            <span className="cad-pipe-m-title">1 Studio Ref · 800×800 px</span>
          </button>

          {mobileGroups.map((grp) => (
            <div key={grp.key} className="cad-pipe-m-group">
              <div className="cad-pipe-m-heading" style={{ color: grp.color }}>
                {grp.label}
              </div>
              <div className="cad-pipe-m-list">
                {grp.items.map((box) => {
                  const meta = PIPELINE_NODES[box.id];
                  const active = selectedId === box.id;
                  return (
                    <button
                      key={box.id}
                      type="button"
                      className={`cad-pipe-m-btn ${active ? 'is-active' : ''}`}
                      style={{ borderLeftColor: grp.color }}
                      onClick={() => setSelectedId(box.id)}
                    >
                      <span className="cad-pipe-m-kicker" style={{ color: grp.color }}>
                        {meta.kicker}
                      </span>
                      <span className="cad-pipe-m-title">{box.title}</span>
                      <span className="cad-pipe-m-sub">{box.lines.join(' · ')}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <button
            type="button"
            className={`cad-pipe-m-btn ${selectedId === 'output' ? 'is-active' : ''}`}
            onClick={() => setSelectedId('output')}
          >
            <span className="cad-pipe-m-kicker">WEB EXPORT</span>
            <span className="cad-pipe-m-title">Draco level 6 + 2048² WebP (q = 88)</span>
          </button>
        </div>
      </div>

      {/* Selected stage detail panel */}
      <div className="sci-chart-readout cad-pipe-detail" aria-live="polite">
        <div className="cad-pipe-detail-head">
          <span className="cad-pipe-detail-badge">{selected.kicker}</span>
          <strong className="cad-pipe-detail-title">{selected.title}</strong>
          <code className="cad-pipe-detail-script">{selected.script}</code>
        </div>
        <dl className="cad-pipe-detail-grid">
          <div>
            <dt>Parameters</dt>
            <dd>{selected.params}</dd>
          </div>
          <div>
            <dt>Measured Output</dt>
            <dd>{selected.output}</dd>
          </div>
          <div>
            <dt>Failure Mode Addressed</dt>
            <dd>{selected.fix}</dd>
          </div>
        </dl>
      </div>
    </figure>
  );
}
