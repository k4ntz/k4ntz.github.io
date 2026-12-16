'use client';

import React, { useEffect, useId, useMemo, useRef, useState } from 'react';

/* ==========================================================================
   <AtariScenePlayer> — Reusable Layered Vector Player for JAXAtari Bundles
   Consumes JSON scene bundles exported by `jaxatari.animation` (`atlas` +
   `tracks`). Renders crisp authentic Atari 2600 pixel sprites in exact 4:3
   CRT aspect ratio, layered with interactive Swiss Editorial overlays:
     • Overlapping per-object spatial perturbation saliency heatmaps
     • Live animated relational concept arrows between semantic objects
     • Pruned / frozen / highlighted semantic object annotations
     • Optional standalone playback controls or external frame sync
   ========================================================================== */

export const DEFAULT_HEATMAP_COLORS = {
  enemy: { core: '#ff5a1f', halo: '#fb923c', label: 'Enemy' },
  ball: { core: '#0ea5e9', halo: '#38bdf8', label: 'Ball' },
  player: { core: '#10b981', halo: '#34d399', label: 'Player' },
};

function getObjectCenter(objArr, sx) {
  if (!objArr || objArr[4] === 0) return null;
  const [x, y, w, h] = objArr;
  return {
    x: x * sx,
    y,
    w: w * sx,
    h,
    cx: (x + w * 0.5) * sx,
    cy: y + h * 0.5,
  };
}

function buildArrowGeometry(fromPt, toPt, curved = false, curveOffset = 22) {
  const dx = toPt.cx - fromPt.cx;
  const dy = toPt.cy - fromPt.cy;
  const dist = Math.hypot(dx, dy) || 1;
  // Pull endpoints slightly off sprite centers so arrows kiss sprite edges cleanly
  const padStart = Math.min(8, dist * 0.18);
  const padEnd = Math.min(11, dist * 0.22);
  const ux = dx / dist;
  const uy = dy / dist;

  const x1 = fromPt.cx + ux * padStart;
  const y1 = fromPt.cy + uy * padStart;
  const x2 = toPt.cx - ux * padEnd;
  const y2 = toPt.cy - uy * padEnd;

  if (!curved) {
    const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
    return {
      d: `M ${x1.toFixed(1)},${y1.toFixed(1)} L ${x2.toFixed(1)},${y2.toFixed(1)}`,
      tipX: x2,
      tipY: y2,
      angle,
      midX: (x1 + x2) * 0.5,
      midY: (y1 + y2) * 0.5 - 8,
    };
  }

  // Quadratic curve arched neatly toward bottom/top of playfield
  const mx = (x1 + x2) * 0.5;
  const my = (y1 + y2) * 0.5 + curveOffset;
  const angle = (Math.atan2(y2 - my, x2 - mx) * 180) / Math.PI;
  return {
    d: `M ${x1.toFixed(1)},${y1.toFixed(1)} Q ${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`,
    tipX: x2,
    tipY: y2,
    angle,
    midX: mx,
    midY: (y1 + 2 * my + y2) * 0.25 + (curveOffset > 0 ? 11 : -8),
  };
}

export default function AtariScenePlayer({
  bundle,
  trackName = 'main',
  frameIndex: controlledFrameIndex,
  onFrameChange,
  aspectScaleX = 1.0,
  paletteOverrides = null,
  heatmapLayers = [],
  heatmapColors = DEFAULT_HEATMAP_COLORS,
  heatmapOpacity = 0.88,
  arrows = [],
  prunedObjects = [],
  objectBadges = null,
  highlightBoxes = [],
  hoveredObject = null,
  onHoverObject = null,
  showControls = false,
  autoPlay = true,
  fpsOverride = null,
  ariaLabel = 'Interactive JAXAtari animation',
  className = '',
}) {
  const uid = useId().replace(/:/g, '');
  const blurFilterId = `atari-hm-blur-${uid}`;
  const glowFilterId = `atari-glow-${uid}`;
  const sheetClipId = `atari-sheet-clip-${uid}`;

  const track = bundle?.tracks?.[trackName] || null;
  const activeSheets = track?.sheets || bundle?.sheets || null;

  // Preload WebP sprite sheets so transitions across sheet boundaries (e.g. f255 -> f256) are instant
  const sheetUrlsKey = activeSheets?.urls ? activeSheets.urls.join('|') : '';
  useEffect(() => {
    if (!sheetUrlsKey || typeof window === 'undefined') return;
    sheetUrlsKey.split('|').forEach((u) => {
      if (u) {
        const img = new window.Image();
        img.src = u;
      }
    });
  }, [sheetUrlsKey]);

  const frames = track?.frames || [];
  const totalFrames = frames.length;
  const isControlled = typeof controlledFrameIndex === 'number';

  const [internalFrame, setInternalFrame] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  const [speed, setSpeed] = useState(1);

  const curIdx = isControlled
    ? Math.max(0, Math.min(totalFrames - 1, controlledFrameIndex))
    : Math.max(0, Math.min(totalFrames - 1, internalFrame));

  const targetFps = fpsOverride || bundle?.fps || 15;

  // Standalone playback loop when not controlled by a parent synchronizer
  const rafRef = useRef(null);
  const lastTickRef = useRef(0);
  useEffect(() => {
    if (isControlled || !playing || totalFrames <= 1) return undefined;
    const stepMs = 1000 / (targetFps * speed);
    const loop = (ts) => {
      if (!lastTickRef.current) lastTickRef.current = ts;
      if (ts - lastTickRef.current >= stepMs) {
        lastTickRef.current = ts;
        setInternalFrame((prev) => {
          const next = (prev + 1) % totalFrames;
          if (onFrameChange) onFrameChange(next);
          return next;
        });
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTickRef.current = 0;
    };
  }, [isControlled, playing, speed, targetFps, totalFrames, onFrameChange]);

  const frame = frames[curIdx] || null;
  const nativeW = bundle?.w || 160;
  const nativeH = bundle?.h || 210;
  const viewW = Math.round(nativeW * aspectScaleX);
  const viewH = nativeH;

  // Resolve active palette (authentic Atari 2600 + dynamic per-frame updates + optional overrides)
  const resolvedPalette = useMemo(() => {
    const base = bundle?.atlas?.palette ? [...bundle.atlas.palette] : [];
    if (frame?.pu) {
      for (const [idx, newCid] of frame.pu) {
        if (base[newCid]) base[idx] = base[newCid];
      }
    }
    if (paletteOverrides) {
      for (const [idxStr, hex] of Object.entries(paletteOverrides)) {
        base[Number(idxStr)] = hex;
      }
    }
    return base;
  }, [bundle, frame, paletteOverrides]);

  const sprites = bundle?.atlas?.sprites || {};

  if (!bundle || !track || !frame) {
    return (
      <div className={`atari-player-empty ${className}`}>
        <span>Loading JAXAtari scene…</span>
      </div>
    );
  }

  const bgSprite = frame.bg ? sprites[frame.bg] : null;
  const objects = frame.o || {};
  const activeHeatmaps = heatmapLayers.filter((name) => frame.hm?.objs?.[name]);
  const hasHeatmaps = activeHeatmaps.length > 0;

  const blurStd = aspectScaleX < 1.2 ? 4.0 : 5.5;
  const labelScale = aspectScaleX < 1.2 ? 0.88 : 1.0;

  return (
    <div className={`atari-player-wrap ${className}`}>
      <svg
        viewBox={`0 0 ${viewW} ${viewH}`}
        className="atari-player-svg"
        style={{ aspectRatio: `${viewW} / ${viewH}` }}
        role="img"
        aria-label={ariaLabel}
      >
        <defs>
          <clipPath id={sheetClipId}>
            <rect x="0" y="0" width={viewW} height={viewH} />
          </clipPath>
          <filter id={blurFilterId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation={blurStd} />
          </filter>
          <filter id={glowFilterId} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* LAYER 1: Authentic JAXAtari Pixel Frames (WebP sprite sheets, PNG raster, or vector sprites) */}
        {activeSheets?.urls?.length ? (
          (() => {
            const perSheet = activeSheets.perSheet || 256;
            const cols = activeSheets.cols || 16;
            const rows = activeSheets.rows || 16;
            const sIdx = Math.min(activeSheets.urls.length - 1, Math.floor(curIdx / perSheet));
            const localIdx = curIdx % perSheet;
            const col = localIdx % cols;
            const row = Math.floor(localIdx / cols);
            return (
              <g clipPath={`url(#${sheetClipId})`}>
                <image
                  href={activeSheets.urls[sIdx]}
                  x={-col * viewW}
                  y={-row * viewH}
                  width={cols * viewW}
                  height={rows * viewH}
                  preserveAspectRatio="none"
                  style={{ imageRendering: 'pixelated' }}
                />
              </g>
            );
          })()
        ) : frame.img ? (
          <image
            href={frame.img}
            x="0"
            y="0"
            width={viewW}
            height={viewH}
            preserveAspectRatio="none"
            style={{ imageRendering: 'pixelated' }}
          />
        ) : (
          <g transform={`scale(${aspectScaleX}, 1)`} shapeRendering="crispEdges">
            {/* Background */}
            {bgSprite &&
              bgSprite.p.map(([cid, d], i) => (
                <path key={`bg-${i}`} d={d} fill={resolvedPalette[cid] || '#000000'} />
              ))}

            {/* Dynamic sprites & primitives */}
            {(frame.d || []).map((draw, i) => {
              if (draw.k === 'rect') {
                return (
                  <rect
                    key={`r-${i}`}
                    x={draw.x}
                    y={draw.y}
                    width={draw.w}
                    height={draw.h}
                    fill={resolvedPalette[draw.c] || '#ffffff'}
                  />
                );
              }
              const sp = sprites[draw.s];
              if (!sp) return null;
              const tag = draw.t || null;
              const isPruned = tag && prunedObjects.includes(tag);
              const isHovered = tag && hoveredObject === tag;
              return (
                <g
                  key={`s-${i}`}
                  transform={`translate(${draw.x}, ${draw.y})`}
                  data-object-tag={tag || undefined}
                  opacity={isPruned ? 0.34 : 1}
                  style={{ cursor: tag && onHoverObject ? 'pointer' : 'default' }}
                  onMouseEnter={tag && onHoverObject ? () => onHoverObject(tag) : undefined}
                  onMouseLeave={tag && onHoverObject ? () => onHoverObject(null) : undefined}
                >
                  {sp.p.map(([cid, d], j) => (
                    <path key={j} d={d} fill={resolvedPalette[cid] || '#ffffff'} />
                  ))}
                  {/* Generous invisible hit area for hovering tiny sprites like the Pong ball */}
                  {tag && onHoverObject && (
                    <rect
                      x={-6}
                      y={-6}
                      width={(sp.w || 4) + 12}
                      height={(sp.h || 4) + 12}
                      fill="transparent"
                    />
                  )}
                  {isHovered && (
                    <rect
                      x={-1.5}
                      y={-1.5}
                      width={(sp.w || 4) + 3}
                      height={(sp.h || 4) + 3}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="0.9"
                      strokeDasharray="2 1.5"
                    />
                  )}
                </g>
              );
            })}
          </g>
        )}

        {/* LAYER 2: Subtle Contrast Scrim + Real Overlapping Per-Object Perturbation Heatmaps */}
        {hasHeatmaps && (
          <g className="atari-hm-root" pointerEvents="none">
            <rect
              x="0"
              y="0"
              width={viewW}
              height={viewH}
              fill="#0b1120"
              fillOpacity={0.22}
            />
            {activeHeatmaps.map((objName) => {
              const hmObj = frame.hm.objs[objName];
              const gs = frame.hm.gs || 7;
              const [bx0, by0, bx1, by1] = hmObj.box;
              const grid = hmObj.g || [];
              const palette = heatmapColors[objName] || DEFAULT_HEATMAP_COLORS.enemy;
              const isDimmed = hoveredObject && hoveredObject !== objName;
              const isFocused = hoveredObject === objName;
              const cellStepX = ((bx1 - bx0) * aspectScaleX) / Math.max(1, gs - 1);
              const cellStepY = (by1 - by0) / Math.max(1, gs - 1);
              const baseR = Math.max(cellStepX, cellStepY) * 0.82;

              // Boost intensity slightly so individual or overlapping maps look rich and faithful
              const layerAlpha =
                (isDimmed ? 0.25 : isFocused ? 1.0 : heatmapOpacity) *
                Math.min(1.0, 0.52 + (hmObj.w || 0.3) * 0.95);

              return (
                <g
                  key={`hm-${objName}`}
                  style={{ mixBlendMode: 'screen', transition: 'opacity 0.16s ease' }}
                  opacity={layerAlpha}
                >
                  <g filter={`url(#${blurFilterId})`}>
                    {grid.map((val, idx) => {
                      if (val < 7) return null;
                      const gy = Math.floor(idx / gs);
                      const gx = idx % gs;
                      const cx = bx0 * aspectScaleX + gx * cellStepX;
                      const cy = by0 + gy * cellStepY;
                      const norm = val / 100;
                      const r = baseR * (0.62 + 0.55 * norm);
                      return (
                        <g key={idx}>
                          <circle
                            cx={cx}
                            cy={cy}
                            r={r}
                            fill={palette.halo}
                            fillOpacity={Math.min(0.85, norm * 0.78)}
                          />
                          {norm > 0.42 && (
                            <circle
                              cx={cx}
                              cy={cy}
                              r={r * 0.52}
                              fill={palette.core}
                              fillOpacity={Math.min(0.95, (norm - 0.25) * 1.1)}
                            />
                          )}
                        </g>
                      );
                    })}
                  </g>

                  {/* Subtle crisp attribution peak reticle when object is hovered or soloed */}
                  {(isFocused || activeHeatmaps.length === 1) && hmObj.peak && (
                    <g>
                      <circle
                        cx={hmObj.peak[0] * aspectScaleX}
                        cy={hmObj.peak[1]}
                        r={10.5}
                        fill="none"
                        stroke={palette.halo}
                        strokeWidth="1.2"
                        strokeDasharray="3 2.5"
                        opacity="0.85"
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </g>
        )}

        {/* LAYER 3: Pruned Object Strikethrough Annotations */}
        {prunedObjects.map((name) => {
          const box = getObjectCenter(objects[name], aspectScaleX);
          if (!box) return null;
          const pad = 3.5;
          const rx = box.x - pad;
          const ry = box.y - pad;
          const rw = box.w + pad * 2;
          const rh = box.h + pad * 2;
          const isHov = hoveredObject === name;
          const bw = 36;
          const bx = Math.max(3, Math.min(viewW - bw - 3, box.cx - bw * 0.5));
          const by = Math.min(viewH - 14, ry + rh + 4);
          return (
            <g
              key={`pruned-${name}`}
              style={{ cursor: onHoverObject ? 'pointer' : 'default' }}
              onMouseEnter={onHoverObject ? () => onHoverObject(name) : undefined}
              onMouseLeave={onHoverObject ? () => onHoverObject(null) : undefined}
            >
              <rect
                x={rx}
                y={ry}
                width={rw}
                height={rh}
                rx="2"
                fill="rgba(234, 88, 12, 0.14)"
                stroke="#f97316"
                strokeWidth={isHov ? 1.8 : 1.25}
                strokeDasharray="3 2"
              />
              <line
                x1={rx - 1.5}
                y1={ry + rh + 1.5}
                x2={rx + rw + 1.5}
                y2={ry - 1.5}
                stroke="#f97316"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <rect
                x={bx}
                y={by}
                width={bw}
                height="11.5"
                rx="2"
                fill="rgba(15, 23, 42, 0.88)"
                stroke="#f97316"
                strokeWidth="0.75"
              />
              <text
                x={bx + bw * 0.5}
                y={by + 8.3}
                textAnchor="middle"
                fill="#fdba74"
                style={{ fontSize: `${7.2 * labelScale}px`, fontWeight: 700, fontFamily: 'var(--font-mono)' }}
              >
                PRUNED
              </text>
            </g>
          );
        })}

        {/* LAYER 4: Custom Semantic Object Micro-Badges (e.g. "FROZEN", "HIDDEN") */}
        {objectBadges &&
          Object.entries(objectBadges).map(([name, cfg]) => {
            if (!cfg) return null;
            const box = getObjectCenter(objects[name], aspectScaleX);
            if (!box) return null;
            const label = cfg.label || name;
            const badgeW = Math.max(32, label.length * 4.5 + 8);
            const bx = Math.max(3, Math.min(viewW - badgeW - 3, box.cx - badgeW * 0.5));
            const by = box.y > 50 ? box.y - 16 : box.y + box.h + 5;
            return (
              <g key={`badge-${name}`} pointerEvents="none">
                {cfg.ring && (
                  <rect
                    x={box.x - 2.5}
                    y={box.y - 2.5}
                    width={box.w + 5}
                    height={box.h + 5}
                    rx="2"
                    fill={cfg.fill || 'none'}
                    stroke={cfg.color || '#f97316'}
                    strokeWidth="1.2"
                    strokeDasharray="3 2"
                  />
                )}
                <rect
                  x={bx}
                  y={by}
                  width={badgeW}
                  height="11.5"
                  rx="2"
                  fill="rgba(15, 23, 42, 0.88)"
                  stroke={cfg.color || '#f97316'}
                  strokeWidth="0.8"
                />
                <text
                  x={bx + badgeW * 0.5}
                  y={by + 8.3}
                  textAnchor="middle"
                  fill={cfg.textColor || '#ffffff'}
                  style={{ fontSize: `${7.1 * labelScale}px`, fontWeight: 700, fontFamily: 'var(--font-mono)' }}
                >
                  {label}
                </text>
              </g>
            );
          })}

        {/* LAYER 4b: Arbitrary Coordinate Highlight Boxes (for cross-stage hover e.g. Score digits) */}
        {highlightBoxes &&
          highlightBoxes.map((hb, idx) => {
            if (!hb) return null;
            const hx = hb.x * aspectScaleX;
            const hy = hb.y;
            const hw = hb.w * aspectScaleX;
            const hh = hb.h;
            const col = hb.color || '#38bdf8';
            const lbl = hb.label || '';
            const bw = lbl ? Math.max(30, lbl.length * 4.6 + 8) : 0;
            const bx = Math.max(3, Math.min(viewW - bw - 3, hx + hw * 0.5 - bw * 0.5));
            const by = hy > 22 ? hy - 14 : hy + hh + 3;
            return (
              <g key={`hb-${idx}`} pointerEvents="none">
                <rect
                  x={hx - 2.5}
                  y={hy - 2.5}
                  width={hw + 5}
                  height={hh + 5}
                  rx="2.5"
                  fill={col}
                  fillOpacity="0.18"
                  stroke={col}
                  strokeWidth="1.6"
                  filter={`url(#${glowFilterId})`}
                />
                {lbl && (
                  <>
                    <rect
                      x={bx}
                      y={by}
                      width={bw}
                      height="11.5"
                      rx="2"
                      fill="rgba(15, 23, 42, 0.9)"
                      stroke={col}
                      strokeWidth="0.8"
                    />
                    <text
                      x={bx + bw * 0.5}
                      y={by + 8.3}
                      textAnchor="middle"
                      fill="#f8fafc"
                      style={{ fontSize: `${7.0 * labelScale}px`, fontWeight: 700, fontFamily: 'var(--font-mono)' }}
                    >
                      {lbl}
                    </text>
                  </>
                )}
              </g>
            );
          })}

        {/* LAYER 5: Live Animated Relational Concept Arrows */}
        {arrows.map((arr, idx) => {
          const fromPt = getObjectCenter(objects[arr.from], aspectScaleX);
          const toPt = getObjectCenter(objects[arr.to], aspectScaleX);
          if (!fromPt || !toPt) return null;
          const geom = buildArrowGeometry(fromPt, toPt, arr.curved, arr.curveOffset ?? 26);
          const color = arr.color || '#38bdf8';
          const isEmph = Boolean(arr.emphasis);
          const pillW = Math.max(46, (arr.label?.length || 0) * 4.7 + 10);
          const lx = Math.max(4, Math.min(viewW - pillW - 4, geom.midX - pillW * 0.5));
          const ly = Math.max(36, Math.min(viewH - 18, geom.midY - 8));
          return (
            <g key={`arr-${idx}`} pointerEvents="none">
              <path
                d={geom.d}
                fill="none"
                stroke="rgba(15, 23, 42, 0.65)"
                strokeWidth={isEmph ? 4.4 : 3.4}
                strokeLinecap="round"
              />
              <path
                d={geom.d}
                fill="none"
                stroke={color}
                strokeWidth={isEmph ? 2.4 : 1.9}
                strokeDasharray="5 3.5"
                strokeLinecap="round"
                className={`fig1-flow-line ${isEmph ? 'is-fast' : ''}`}
                filter={`url(#${glowFilterId})`}
              />
              <g transform={`translate(${geom.tipX.toFixed(1)}, ${geom.tipY.toFixed(1)}) rotate(${geom.angle.toFixed(1)})`}>
                <polygon points="0,0 -6.5,-3.2 -4.8,0 -6.5,3.2" fill={color} />
              </g>
              {arr.label && (
                <g>
                  <rect
                    x={lx}
                    y={ly}
                    width={pillW}
                    height="11.5"
                    rx="2"
                    fill="rgba(15, 23, 42, 0.88)"
                    stroke={color}
                    strokeWidth="0.75"
                  />
                  <text
                    x={lx + pillW * 0.5}
                    y={ly + 8.3}
                    textAnchor="middle"
                    fill="#f8fafc"
                    style={{ fontSize: `${7.0 * labelScale}px`, fontWeight: 700, fontFamily: 'var(--font-mono)' }}
                  >
                    {arr.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>

      {/* Optional standalone playback transport */}
      {showControls && totalFrames > 1 && (
        <div className="atari-transport">
          <button
            type="button"
            className="atari-btn"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause animation' : 'Play animation'}
          >
            {playing ? '❚❚ Pause' : '▶ Play'}
          </button>
          <input
            type="range"
            min={0}
            max={totalFrames - 1}
            value={curIdx}
            onChange={(e) => {
              setPlaying(false);
              const idx = Number(e.target.value);
              setInternalFrame(idx);
              if (onFrameChange) onFrameChange(idx);
            }}
            className="atari-scrubber"
            aria-label="Animation frame scrubber"
          />
          <label className="atari-speed-wrap" title="Adjust playback speed (0.1× to 1.0×)">
            <span className="atari-speed-lbl">{speed.toFixed(1)}×</span>
            <input
              type="range"
              min={0.1}
              max={1.0}
              step={0.1}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="atari-speed-slider"
              aria-label="Playback speed"
            />
          </label>
          <span className="atari-frame-counter">
            {curIdx + 1}/{totalFrames}
          </span>
        </div>
      )}
    </div>
  );
}
