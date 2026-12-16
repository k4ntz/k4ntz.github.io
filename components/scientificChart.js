'use client';

import React, { useState, useMemo, useRef, useId } from 'react';

const DEFAULT_PADDING = { top: 34, right: 28, bottom: 52, left: 68 };

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function buildPolylinePath(points) {
  if (!points.length) return '';
  return points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`)
    .join(' ');
}

function buildAreaPath(points, baselineY) {
  if (!points.length) return '';
  const first = points[0];
  const last = points[points.length - 1];
  return `${buildPolylinePath(points)} L${last[0].toFixed(2)},${baselineY.toFixed(2)} L${first[0].toFixed(2)},${baselineY.toFixed(2)} Z`;
}

/**
 * Reusable interactive scientific chart component (zero external deps, theme-aware,
 * responsive SVG, pointer/touch scrubbers, shaded regions, vertical guides,
 * toggleable curve overlays, and live parameter sliders).
 */
export default function ScientificChart({
  title,
  subtitle,
  xAxis = { label: 'x', domain: [0, 1], ticks: [0, 0.25, 0.5, 0.75, 1] },
  yAxis = { label: 'y', domain: [-1, 1], ticks: [-1, 0, 1] },
  curves = [],
  regions = [],
  vLines = [],
  controls = [],
  initialProbeX = null,
  height = 340,
  samples = 160,
  renderReadout,
}) {
  const uid = useId().replace(/:/g, '');
  const svgRef = useRef(null);

  const [params, setParams] = useState(() => {
    const init = {};
    controls.forEach((c) => {
      init[c.key] = c.defaultValue;
    });
    return init;
  });

  const [hiddenCurves, setHiddenCurves] = useState(() => {
    const hidden = {};
    curves.forEach((c) => {
      if (c.defaultHidden) hidden[c.id] = true;
    });
    return hidden;
  });

  const [probeX, setProbeX] = useState(initialProbeX);
  const [dragging, setDragging] = useState(false);

  const width = 760;
  const pad = DEFAULT_PADDING;
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const [xMin, xMax] = xAxis.domain || [0, 1];
  const [yMin, yMax] = yAxis.domain || [-1, 1];

  const xToPx = (x) => pad.left + ((x - xMin) / (xMax - xMin)) * plotW;
  const yToPx = (y) => pad.top + ((yMax - y) / (yMax - yMin)) * plotH;
  const pxToX = (px) => clamp(xMin + ((px - pad.left) / plotW) * (xMax - xMin), xMin, xMax);

  const resolvedRegions = useMemo(() => {
    const raw = typeof regions === 'function' ? regions(params) : regions;
    return (raw || [])
      .map((r) => ({
        ...r,
        x0: clamp(r.x0, xMin, xMax),
        x1: clamp(r.x1, xMin, xMax),
      }))
      .filter((r) => r.x1 > r.x0);
  }, [regions, params, xMin, xMax]);

  const resolvedVLines = useMemo(() => {
    const raw = typeof vLines === 'function' ? vLines(params) : vLines;
    return (raw || []).filter((v) => v.x >= xMin && v.x <= xMax);
  }, [vLines, params, xMin, xMax]);

  const activeCurves = useMemo(
    () => curves.filter((c) => !hiddenCurves[c.id]),
    [curves, hiddenCurves]
  );

  const sampledCurves = useMemo(() => {
    return activeCurves.map((curve) => {
      const pts = [];
      for (let i = 0; i <= samples; i += 1) {
        const x = xMin + (i / samples) * (xMax - xMin);
        const y = curve.fn(x, params);
        if (Number.isFinite(y)) {
          pts.push([xToPx(x), yToPx(clamp(y, yMin, yMax))]);
        }
      }
      return {
        ...curve,
        path: buildPolylinePath(pts),
        areaPath: curve.area ? buildAreaPath(pts, yToPx(clamp(0, yMin, yMax))) : null,
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCurves, params, samples, xMin, xMax, yMin, yMax, plotW, plotH]);

  const activeX = probeX !== null ? clamp(probeX, xMin, xMax) : null;

  const activeRegion = useMemo(() => {
    if (activeX === null) return null;
    return resolvedRegions.find((r, i) =>
      i === resolvedRegions.length - 1
        ? activeX >= r.x0 && activeX <= r.x1
        : activeX >= r.x0 && activeX < r.x1
    ) || null;
  }, [activeX, resolvedRegions]);

  const probeValues = useMemo(() => {
    if (activeX === null) return [];
    return activeCurves.map((c) => {
      const y = c.fn(activeX, params);
      return {
        id: c.id,
        label: c.label,
        color: c.color,
        y,
        px: xToPx(activeX),
        py: yToPx(clamp(y, yMin, yMax)),
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeX, activeCurves, params, yMin, yMax]);

  const updateProbeFromClientX = (clientX) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const svgX = ((clientX - rect.left) / rect.width) * width;
    setProbeX(pxToX(svgX));
  };

  const handlePointerDown = (e) => {
    setDragging(true);
    updateProbeFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (dragging || e.pointerType === 'mouse') {
      updateProbeFromClientX(e.clientX);
    }
  };

  const handlePointerUp = () => setDragging(false);

  const handlePointerLeave = () => {
    setDragging(false);
    if (initialProbeX !== null) setProbeX(initialProbeX);
  };

  const toggleCurve = (id) => {
    setHiddenCurves((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      // Ensure at least one curve stays visible
      const visibleCount = curves.filter((c) => !next[c.id]).length;
      if (visibleCount === 0) return prev;
      return next;
    });
  };

  const resetAll = () => {
    const init = {};
    controls.forEach((c) => {
      init[c.key] = c.defaultValue;
    });
    setParams(init);
    setProbeX(initialProbeX);
  };

  const hasZeroLine = yAxis.zeroLine && yMin < 0 && yMax > 0;
  const zeroY = yToPx(0);

  return (
    <figure className="sci-chart-card">
      {(title || subtitle || curves.length > 1) && (
        <div className="sci-chart-head">
          <div>
            {title && <div className="sci-chart-title">{title}</div>}
            {subtitle && <div className="sci-chart-subtitle">{subtitle}</div>}
          </div>
          {curves.length > 1 && (
            <div className="sci-chart-legend" role="group" aria-label="Toggle curves">
              {curves.map((c) => {
                const active = !hiddenCurves[c.id];
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`sci-legend-pill ${active ? 'active' : ''}`}
                    onClick={() => toggleCurve(c.id)}
                    aria-pressed={active}
                  >
                    <span
                      className="sci-legend-swatch"
                      style={{
                        backgroundColor: c.color,
                        opacity: active ? 1 : 0.35,
                      }}
                    />
                    <span>{c.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      <div className="sci-chart-canvas-wrap">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          className="sci-chart-svg"
          role="img"
          aria-label={title || 'Interactive scientific graph'}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerLeave}
        >
          <defs>
            <clipPath id={`clip-${uid}`}>
              <rect x={pad.left} y={pad.top} width={plotW} height={plotH} rx="4" />
            </clipPath>
            <marker
              id={`arrow-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" className="sci-axis-arrow" />
            </marker>
          </defs>

          {/* Horizontal Grid Lines */}
          {(yAxis.ticks || []).map((t) => {
            const py = yToPx(t);
            const isZero = Math.abs(t) < 1e-9;
            return (
              <g key={`yt-${t}`}>
                <line
                  x1={pad.left}
                  y1={py}
                  x2={pad.left + plotW}
                  y2={py}
                  className={isZero && hasZeroLine ? 'sci-zero-line' : 'sci-grid-line'}
                  markerEnd={isZero && hasZeroLine ? `url(#arrow-${uid})` : undefined}
                />
                {!yAxis.hideNumericTicks && (
                  <text
                    x={pad.left - 10}
                    y={py + 4}
                    textAnchor="end"
                    className="sci-tick-label"
                  >
                    {yAxis.tickFormat ? yAxis.tickFormat(t) : t}
                  </text>
                )}
              </g>
            );
          })}

          {/* Shaded Regions */}
          <g clipPath={`url(#clip-${uid})`}>
            {resolvedRegions.map((r) => {
              const rx = xToPx(r.x0);
              const rw = Math.max(0, xToPx(r.x1) - rx);
              const isSelected = activeRegion && activeRegion.id === r.id;
              return (
                <g key={r.id}>
                  <rect
                    x={rx}
                    y={pad.top}
                    width={rw}
                    height={plotH}
                    className={`sci-region sci-region-${r.tone || 'neutral'} ${isSelected ? 'is-active' : ''}`}
                  />
                  {rw > 56 && (
                    <text
                      x={rx + rw / 2}
                      y={hasZeroLine ? zeroY - 10 : pad.top + 18}
                      textAnchor="middle"
                      className={`sci-region-label ${isSelected ? 'is-active' : ''}`}
                    >
                      {r.label}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Curve Areas & Paths */}
            {sampledCurves.map((c) => (
              <g key={c.id}>
                {c.areaPath && (
                  <path
                    d={c.areaPath}
                    fill={c.color}
                    fillOpacity="0.08"
                  />
                )}
                <path
                  d={c.path}
                  fill="none"
                  stroke={c.color}
                  strokeWidth={c.strokeWidth || 2.5}
                  strokeDasharray={c.dashed ? '6 4' : undefined}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            ))}

            {/* Vertical Guide Lines (e.g. Optimal Incongruity E_r^σ) */}
            {resolvedVLines.map((vl) => {
              const vx = xToPx(vl.x);
              return (
                <g key={vl.label || vl.x}>
                  <line
                    x1={vx}
                    y1={pad.top}
                    x2={vx}
                    y2={pad.top + plotH}
                    stroke={vl.color || 'var(--text-subtle)'}
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  {vl.label && (
                    <text
                      x={vx + 6}
                      y={pad.top + 14}
                      className="sci-vline-label"
                      fill={vl.color || 'var(--text-subtle)'}
                    >
                      {vl.label}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Interactive Probe Crosshair & Active Dots */}
            {activeX !== null && (
              <g>
                <line
                  x1={xToPx(activeX)}
                  y1={pad.top}
                  x2={xToPx(activeX)}
                  y2={pad.top + plotH}
                  className="sci-probe-line"
                />
                {probeValues.map((pv) => (
                  <g key={pv.id}>
                    <circle
                      cx={pv.px}
                      cy={pv.py}
                      r="7"
                      fill={pv.color}
                      fillOpacity="0.18"
                    />
                    <circle
                      cx={pv.px}
                      cy={pv.py}
                      r="4.2"
                      fill={pv.color}
                      stroke="var(--bg-elevated)"
                      strokeWidth="2"
                    />
                  </g>
                ))}
              </g>
            )}
          </g>

          {/* Y Axis with optional bidirectional arrows */}
          <line
            x1={pad.left}
            y1={pad.top + plotH}
            x2={pad.left}
            y2={pad.top}
            className="sci-axis-line"
            markerEnd={`url(#arrow-${uid})`}
            markerStart={yAxis.bidirectional ? `url(#arrow-${uid})` : undefined}
          />

          {/* Bottom X Axis (if no zero-line axis) */}
          {!hasZeroLine && (
            <line
              x1={pad.left}
              y1={pad.top + plotH}
              x2={pad.left + plotW}
              y2={pad.top + plotH}
              className="sci-axis-line"
              markerEnd={`url(#arrow-${uid})`}
            />
          )}

          {/* Qualitative Y-Axis Labels (Positive / Zero / Negative Affect) */}
          {yAxis.posLabel && (
            <text x={pad.left - 12} y={pad.top + 14} textAnchor="end" className="sci-axis-qual">
              {yAxis.posLabel}
            </text>
          )}
          {yAxis.zeroLabel && hasZeroLine && (
            <text x={pad.left - 12} y={zeroY + 4} textAnchor="end" className="sci-axis-qual sci-axis-zero-lbl">
              {yAxis.zeroLabel}
            </text>
          )}
          {yAxis.negLabel && (
            <text x={pad.left - 12} y={pad.top + plotH - 6} textAnchor="end" className="sci-axis-qual">
              {yAxis.negLabel}
            </text>
          )}

          {/* X Axis Ticks & Label */}
          {(xAxis.ticks || []).map((t) => {
            const px = xToPx(t);
            return (
              <text
                key={`xt-${t}`}
                x={px}
                y={pad.top + plotH + 18}
                textAnchor="middle"
                className="sci-tick-label"
              >
                {xAxis.tickFormat ? xAxis.tickFormat(t) : t}
              </text>
            );
          })}
          {xAxis.label && (
            <text
              x={pad.left + plotW}
              y={hasZeroLine ? zeroY + 22 : pad.top + plotH + 38}
              textAnchor="end"
              className="sci-axis-title"
            >
              {xAxis.label}
            </text>
          )}
        </svg>
      </div>

      {/* Live Readout Strip */}
      {activeX !== null && (
        <div className="sci-chart-readout">
          {renderReadout ? (
            renderReadout({ x: activeX, values: probeValues, region: activeRegion, params })
          ) : (
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
              <div className="sci-readout-metrics">
                <span className="sci-metric-chip">
                  {xAxis.shortLabel || 'x'} = {activeX.toFixed(2)}
                </span>
                {probeValues.map((pv) => (
                  <span key={pv.id} className="sci-metric-chip">
                    <span className="sci-legend-swatch" style={{ backgroundColor: pv.color }} />
                    {pv.label}: {pv.y >= 0 ? `+${pv.y.toFixed(2)}` : pv.y.toFixed(2)}
                  </span>
                ))}
              </div>
              {activeRegion && (
                <div className="sci-region-note">
                  <strong>{activeRegion.label}:</strong> {activeRegion.description}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Interactive Parameter Sliders */}
      {controls.length > 0 && (
        <div className="sci-chart-controls">
          <div className="sci-controls-grid">
            {controls.map((ctrl) => (
              <label key={ctrl.key} className="sci-slider-field">
                <div className="sci-slider-top">
                  <span>{ctrl.label}</span>
                  <span className="sci-slider-val">
                    {ctrl.format ? ctrl.format(params[ctrl.key]) : params[ctrl.key].toFixed(2)}
                  </span>
                </div>
                <input
                  type="range"
                  min={ctrl.min}
                  max={ctrl.max}
                  step={ctrl.step}
                  value={params[ctrl.key]}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    setParams((prev) => ({ ...prev, [ctrl.key]: val }));
                  }}
                />
              </label>
            ))}
          </div>
          <button type="button" className="sci-reset-btn" onClick={resetAll}>
            Reset
          </button>
        </div>
      )}
    </figure>
  );
}
