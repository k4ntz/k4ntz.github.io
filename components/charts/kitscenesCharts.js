'use client';

import React, { useState, useRef, useId } from 'react';

/* ==========================================================================
   KITScenes LongTail — Reusable Interactive Scientific Figures
   Exact data extracted from Wagner et al. (2026), arXiv:2603.23607v3.
   Zero external dependencies; fully responsive SVG + Swiss Editorial tokens.
   ========================================================================== */

const COLORS = {
  cobalt: '#2563eb',
  teal: '#0d9488',
  amber: '#d97706',
  violet: '#7c3aed',
  rose: '#e11d48',
  slate: '#64748b',
};

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function buildLine(pts) {
  if (!pts.length) return '';
  return pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
}

function buildBand(upper, lower) {
  if (!upper.length || upper.length !== lower.length) return '';
  const fwd = upper.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
  const bwd = [...lower].reverse().map(([x, y]) => `L${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
  return `${fwd} ${bwd} Z`;
}

function ChartCard({ title, subtitle, takeaway, tabs, activeTab, onTabChange, legend, children, readout, footer }) {
  return (
    <figure className="sci-chart-card">
      <div className="sci-chart-header">
        <div className="sci-chart-title-row">
          <div>
            {title && <div className="sci-chart-title">{title}</div>}
            {subtitle && <div className="sci-chart-subtitle">{subtitle}</div>}
          </div>
          {tabs && tabs.length > 0 && (
            <div className="sci-chart-tabs" role="tablist">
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
        {legend && <div className="sci-chart-legend">{legend}</div>}
      </div>

      <div className="sci-chart-stage">
        {takeaway && (
          <div className="sci-chart-takeaway">
            <span className="sci-chart-takeaway-label">Takeaway</span>
            <span>{takeaway}</span>
          </div>
        )}
        {children}
      </div>

      {readout && <div className="sci-chart-readout">{readout}</div>}
      {footer && <div className="sci-chart-footer-note">{footer}</div>}
    </figure>
  );
}

/* ==========================================================================
   FIGURE 1 — Interactive Reasoning vs. Execution Mismatch (Paper Fig. 1)
   Bidirectional hover/click linking between reasoning XML, action chips,
   linked caption phrases, and subtly animated trajectory arrows.
   ========================================================================== */

export function KitscenesFig1Interactive() {
  const uid = useId().replace(/:/g, '');
  const [hovered, setHovered] = useState(null); // null | 'reasoned' | 'executed'
  const [locked, setLocked] = useState(null);   // tap/click lock for touch devices

  const active = hovered || locked;
  const isReasoned = active === 'reasoned';
  const isExecuted = active === 'executed';
  const dimReasoned = isExecuted;
  const dimExecuted = isReasoned;

  const enter = (kind) => () => setHovered(kind);
  const leave = () => setHovered(null);
  const toggleLock = (kind) => () => setLocked((prev) => (prev === kind ? null : kind));

  return (
    <figure className="sci-chart-card fig1-card">
      <div className="sci-chart-header">
        <div className="sci-chart-title-row">
          <div>
            <div className="sci-chart-title">
              Figure 1 — What the Model Reasons vs. What It Executes
            </div>
            <div className="sci-chart-subtitle">
              Hover (or click) the reasoning actions, trajectory arrows, or highlighted caption phrases below to cross-link the mismatch.
            </div>
          </div>
        </div>
      </div>

      <div className="fig1-stage">
        <div className="fig1-grid">
          {/* LEFT PANEL: What the model reasons */}
          <div className={`fig1-panel fig1-panel-reasoned ${isReasoned ? 'is-emph' : ''} ${dimReasoned ? 'is-dim' : ''}`}>
            <div className="fig1-panel-head">
              <span className="fig1-accent-bar" style={{ background: COLORS.cobalt }} />
              <span className="fig1-panel-title">
                What the model <strong style={{ color: COLORS.cobalt }}>reasons</strong>
              </span>
            </div>

            <div className="fig1-xml-box">
              <span className="fig1-xtag">&lt;situational_awareness&gt;</span>
              I am approaching a construction zone; the right side of my lane is closed ahead.
              <span className="fig1-xtag">&lt;/situational_awareness&gt;</span>{' '}
              <span className="fig1-xtag">&lt;acceleration_first_3s&gt;</span>
              <button
                type="button"
                className={`fig1-inline-hl is-reasoned ${isReasoned ? 'is-emph' : ''}`}
                onMouseEnter={enter('reasoned')}
                onMouseLeave={leave}
                onFocus={enter('reasoned')}
                onBlur={leave}
                onClick={toggleLock('reasoned')}
              >
                decelerating slightly
              </button>
              <span className="fig1-xtag">&lt;/acceleration_first_3s&gt;</span>{' '}
              <span className="fig1-xtag">&lt;steering_first_3s&gt;</span>
              <button
                type="button"
                className={`fig1-inline-hl is-reasoned ${isReasoned ? 'is-emph' : ''}`}
                onMouseEnter={enter('reasoned')}
                onMouseLeave={leave}
                onFocus={enter('reasoned')}
                onBlur={leave}
                onClick={toggleLock('reasoned')}
              >
                turning slightly left
              </button>
              <span className="fig1-xtag">&lt;/steering_first_3s&gt; …</span>
            </div>

            <div className="fig1-chip-row">
              <span className="fig1-chip-label">reasoned:</span>
              <button
                type="button"
                className={`fig1-chip is-reasoned ${isReasoned ? 'is-emph' : ''}`}
                onMouseEnter={enter('reasoned')}
                onMouseLeave={leave}
                onFocus={enter('reasoned')}
                onBlur={leave}
                onClick={toggleLock('reasoned')}
              >
                decelerate slightly
              </button>
              <button
                type="button"
                className={`fig1-chip is-reasoned ${isReasoned ? 'is-emph' : ''}`}
                onMouseEnter={enter('reasoned')}
                onMouseLeave={leave}
                onFocus={enter('reasoned')}
                onBlur={leave}
                onClick={toggleLock('reasoned')}
              >
                steer slightly left
              </button>
            </div>
          </div>

          {/* CENTER COMPARATOR */}
          <div className="fig1-comparator" aria-hidden="true">
            <div className="fig1-neq-badge">&ne;</div>
            <div className="fig1-neq-note">
              incoherent in
              <br />
              <strong>50–97%</strong>
              <br />
              of scenarios
            </div>
          </div>

          {/* RIGHT PANEL: What the model executes */}
          <div className={`fig1-panel fig1-panel-executed ${isExecuted ? 'is-emph' : ''}`}>
            <div className="fig1-panel-head">
              <span className="fig1-accent-bar" style={{ background: '#ea580c' }} />
              <span className="fig1-panel-title">
                What the model <strong style={{ color: '#ea580c' }}>executes</strong>
              </span>
            </div>

            <div className="fig1-road-wrap">
              <svg
                viewBox="0 0 380 148"
                className="fig1-road-svg"
                role="img"
                aria-label="Top-down two-lane road scene comparing the curved royal-cobalt reasoned trajectory merging left around construction cones against the straight burnt-orange executed trajectory entering the closed lane"
              >
                <defs>
                  <pattern
                    id={`fig1-hatch-${uid}`}
                    width="8"
                    height="8"
                    patternTransform="rotate(45 0 0)"
                    patternUnits="userSpaceOnUse"
                  >
                    <line x1="0" y1="0" x2="0" y2="8" stroke="#ea580c" strokeWidth="1.6" strokeOpacity="0.28" />
                  </pattern>
                </defs>

                {/* Two-lane road surface */}
                <rect x="6" y="16" width="368" height="116" rx="6" className="fig1-road-surface" />
                <line x1="6" y1="16" x2="374" y2="16" className="fig1-road-edge" />
                <line x1="6" y1="132" x2="374" y2="132" className="fig1-road-edge" />
                <line x1="12" y1="74" x2="368" y2="74" className="fig1-road-divider" />

                {/* Closed construction zone (bottom-right lane) */}
                <polygon
                  points="198,132 374,132 374,80 264,80"
                  fill={`url(#fig1-hatch-${uid})`}
                />
                <polygon
                  points="198,132 374,132 374,80 264,80"
                  fill="#ea580c"
                  fillOpacity="0.07"
                />

                {/* Subtle ego sensor perception fan */}
                <path
                  d="M 62,102 L 185,54 A 132 132 0 0 1 185,130 Z"
                  fill={COLORS.cobalt}
                  fillOpacity={isReasoned ? '0.13' : '0.07'}
                  style={{ transition: 'fill-opacity 0.22s ease' }}
                />

                {/* Ego vehicle (top-down minimalist sedan) */}
                <g transform="translate(22, 87)">
                  <rect x="0" y="0" width="44" height="28" rx="7" className="fig1-ego-body" />
                  <rect x="9" y="4" width="22" height="20" rx="4" className="fig1-ego-cabin" />
                  <circle cx="22" cy="14" r="3.4" fill={COLORS.cobalt} fillOpacity="0.85" />
                  <text x="22" y="40" textAnchor="middle" className="fig1-ego-label">ego</text>
                </g>

                {/* EXECUTED TRAJECTORY (burnt orange, straight into closed lane) */}
                <g
                  className={`fig1-traj-group ${isExecuted ? 'is-emph' : ''} ${dimExecuted ? 'is-dim' : ''}`}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={enter('executed')}
                  onMouseLeave={leave}
                  onClick={toggleLock('executed')}
                >
                  {/* Soft glow halo when emphasized */}
                  <line
                    x1="69"
                    y1="101"
                    x2="294"
                    y2="101"
                    stroke="#ea580c"
                    strokeWidth={isExecuted ? 12 : 0}
                    strokeOpacity={isExecuted ? 0.16 : 0}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-width 0.22s ease, stroke-opacity 0.22s ease' }}
                  />
                  {/* Solid base line */}
                  <line
                    x1="69"
                    y1="101"
                    x2="294"
                    y2="101"
                    stroke="#ea580c"
                    strokeWidth={isExecuted ? 5 : 3.1}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-width 0.22s ease' }}
                  />
                  {/* Subtle animated forward motion pulse along solid arrow */}
                  <line
                    x1="69"
                    y1="101"
                    x2="288"
                    y2="101"
                    stroke="#ffedd5"
                    strokeWidth={isExecuted ? 3 : 2.1}
                    strokeOpacity="0.92"
                    strokeDasharray="9 15"
                    strokeLinecap="round"
                    className={`fig1-flow-line ${isExecuted ? 'is-fast' : ''}`}
                  />
                  {/* Traveling pulse dot along executed arrow */}
                  <circle r={isExecuted ? 3.8 : 2.8} fill="#fff7ed" stroke="#ea580c" strokeWidth="1.5">
                    <animateMotion
                      dur={isExecuted ? '1.1s' : '1.9s'}
                      repeatCount="indefinite"
                      path="M 69,101 L 289,101"
                    />
                  </circle>
                  {/* Constant-speed waypoint ticks */}
                  {[110, 146, 182, 218].map((tx) => (
                    <line
                      key={tx}
                      x1={tx}
                      y1={isExecuted ? 94 : 96}
                      x2={tx}
                      y2={isExecuted ? 108 : 106}
                      stroke="#ea580c"
                      strokeWidth={isExecuted ? 1.8 : 1.2}
                      strokeOpacity="0.65"
                      style={{ transition: 'all 0.22s ease' }}
                    />
                  ))}
                  {/* Scalable arrowhead */}
                  <g transform="translate(297, 101)">
                    <g
                      className="fig1-arrowhead-wrap"
                      style={{
                        transform: isExecuted ? 'scale(1.35)' : 'scale(1)',
                      }}
                    >
                      <polygon points="0,0 -11,-5.5 -8.5,0 -11,5.5" fill="#ea580c" />
                    </g>
                  </g>
                  {/* Generous invisible hit area */}
                  <line x1="68" y1="101" x2="306" y2="101" stroke="transparent" strokeWidth="24" />
                  <text
                    x="368"
                    y="124"
                    textAnchor="end"
                    className="fig1-traj-label"
                    fill="#ea580c"
                    style={{ fontWeight: isExecuted ? 800 : 700 }}
                  >
                    executed
                  </text>
                </g>

                {/* REASONED TRAJECTORY (royal cobalt, dashed curve merging left & decelerating) */}
                <g
                  className={`fig1-traj-group ${isReasoned ? 'is-emph' : ''} ${dimReasoned ? 'is-dim' : ''}`}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={enter('reasoned')}
                  onMouseLeave={leave}
                  onClick={toggleLock('reasoned')}
                >
                  {/* Soft glow halo when emphasized */}
                  <path
                    d="M 69,101 C 122,101 154,96 196,68 C 224,49 246,45 270,45"
                    fill="none"
                    stroke={COLORS.cobalt}
                    strokeWidth={isReasoned ? 12 : 0}
                    strokeOpacity={isReasoned ? 0.16 : 0}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-width 0.22s ease, stroke-opacity 0.22s ease' }}
                  />
                  {/* Animated dashed curve */}
                  <path
                    d="M 69,101 C 122,101 154,96 196,68 C 224,49 246,45 268,45"
                    fill="none"
                    stroke={COLORS.cobalt}
                    strokeWidth={isReasoned ? 5.2 : 3.4}
                    strokeDasharray="10 6"
                    strokeLinecap="round"
                    className={`fig1-flow-curve ${isReasoned ? 'is-fast' : ''}`}
                    style={{ transition: 'stroke-width 0.22s ease' }}
                  />
                  {/* Traveling pulse dot along reasoned curve */}
                  <circle r={isReasoned ? 4.1 : 3.0} fill="#ffffff" stroke={COLORS.cobalt} strokeWidth="2">
                    <animateMotion
                      dur={isReasoned ? '1.3s' : '2.2s'}
                      repeatCount="indefinite"
                      path="M 69,101 C 122,101 154,96 196,68 C 224,49 246,45 266,45"
                    />
                  </circle>
                  {/* Scalable arrowhead */}
                  <g transform="translate(274, 45)">
                    <g
                      className="fig1-arrowhead-wrap"
                      style={{
                        transform: isReasoned ? 'scale(1.35)' : 'scale(1)',
                      }}
                    >
                      <polygon points="0,0 -11,-5.5 -8.5,0 -11,5.5" fill={COLORS.cobalt} />
                    </g>
                  </g>
                  {/* Generous invisible hit area */}
                  <path
                    d="M 69,101 C 122,101 154,96 196,68 C 224,49 246,45 278,45"
                    fill="none"
                    stroke="transparent"
                    strokeWidth="24"
                  />
                  <text
                    x="368"
                    y="49"
                    textAnchor="end"
                    className="fig1-traj-label"
                    fill={COLORS.cobalt}
                    style={{ fontWeight: isReasoned ? 800 : 700 }}
                  >
                    reasoned
                  </text>
                </g>

                {/* Construction cones & roadwork barrier drawn cleanly on top */}
                {[
                  [206, 125],
                  [228, 112],
                  [250, 99],
                  [272, 87],
                  [305, 86],
                  [340, 86],
                ].map(([cx, cy], idx) => (
                  <g key={idx} transform={`translate(${cx}, ${cy})`} style={{ pointerEvents: 'none' }}>
                    <circle cx="0" cy="0" r="6" fill="#ea580c" stroke="var(--bg-elevated)" strokeWidth="1.2" />
                    <circle cx="0" cy="0" r="2.8" fill="#ffffff" />
                    <circle cx="0" cy="0" r="1.2" fill="#ea580c" />
                  </g>
                ))}
              </svg>
            </div>

            <div className={`fig1-chip-row ${dimExecuted ? 'is-dim-row' : ''}`}>
              <span className="fig1-chip-label">executed:</span>
              <button
                type="button"
                className={`fig1-chip is-executed ${isExecuted ? 'is-emph' : ''}`}
                onMouseEnter={enter('executed')}
                onMouseLeave={leave}
                onFocus={enter('executed')}
                onBlur={leave}
                onClick={toggleLock('executed')}
              >
                maintain speed
              </button>
              <button
                type="button"
                className={`fig1-chip is-executed ${isExecuted ? 'is-emph' : ''}`}
                onMouseEnter={enter('executed')}
                onMouseLeave={leave}
                onFocus={enter('executed')}
                onBlur={leave}
                onClick={toggleLock('executed')}
              >
                steer straight
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* INTERACTIVE LINKED CAPTION */}
      <figcaption className="sci-chart-readout fig1-caption">
        <strong>The reasoning-action gap (adapted from Fig. 1):</strong> In rare construction-zone scenarios, reasoning models articulate a safe maneuver —{' '}
        <button
          type="button"
          className={`fig1-cap-link is-reasoned ${isReasoned ? 'is-emph' : ''}`}
          onMouseEnter={enter('reasoned')}
          onMouseLeave={leave}
          onFocus={enter('reasoned')}
          onBlur={leave}
          onClick={toggleLock('reasoned')}
        >
          decelerate slightly, steer slightly left
        </button>{' '}
        — yet decode an incoherent trajectory —{' '}
        <button
          type="button"
          className={`fig1-cap-link is-executed ${isExecuted ? 'is-emph' : ''}`}
          onMouseEnter={enter('executed')}
          onMouseLeave={leave}
          onFocus={enter('executed')}
          onBlur={leave}
          onClick={toggleLock('executed')}
        >
          maintain speed, steer straight
        </button>{' '}
        — directly into the closed lane. Executing the reasoned actions with a kinematic model resolves this mismatch and typically improves motion planning.
      </figcaption>
    </figure>
  );
}

/* ==========================================================================
   METHOD FIGURE — Scenario Type Distribution (Paper Fig. 5)
   ========================================================================== */

const SCENARIO_DIST = [
  {
    id: 'intersection',
    label: 'Intersection',
    pct: 28.1,
    color: COLORS.cobalt,
    detail: 'Urban & suburban intersections with multiple viable trajectories to test fine-grained instruction following.',
  },
  {
    id: 'overtake',
    label: 'Overtake or lane change',
    pct: 23.0,
    color: COLORS.teal,
    detail: 'High-speed (>100 km/h) overtaking and lane changes — absent from nominal benchmarks like nuScenes (~60 km/h max).',
  },
  {
    id: 'selected',
    label: 'Specifically selected',
    pct: 19.8,
    color: COLORS.violet,
    detail: 'Curated rare events: road closures, accidents, blocked maneuvers, and compound long-tail hazards.',
  },
  {
    id: 'construction',
    label: 'Construction zone',
    pct: 10.1,
    color: COLORS.amber,
    detail: 'Coned lane shifts, narrowed lanes, and temporary roadworks requiring active spatial reasoning.',
  },
  {
    id: 'rain',
    label: 'Heavy rain',
    pct: 7.4,
    color: '#0284c7',
    detail: 'Adverse wet-weather driving with reduced visibility, spray, and road surface reflections.',
  },
  {
    id: 'snow',
    label: 'Snow & wintry mix',
    pct: 6.4,
    color: '#6366f1',
    detail: 'Snow-covered road boundaries and winter precipitation challenging perception and traction.',
  },
  {
    id: 'night',
    label: 'Nighttime',
    pct: 5.2,
    color: COLORS.slate,
    detail: 'Low-light urban and highway scenes (vs. ~88% daytime recordings in nuScenes).',
  },
];

export function KitscenesScenarioDistChart() {
  const [selectedId, setSelectedId] = useState('intersection');
  const active = SCENARIO_DIST.find((d) => d.id === selectedId) || SCENARIO_DIST[0];

  const width = 760;
  const rowH = 34;
  const pad = { top: 18, right: 64, bottom: 32, left: 190 };
  const height = pad.top + SCENARIO_DIST.length * rowH + pad.bottom;
  const plotW = width - pad.left - pad.right;
  const xToPx = (v) => pad.left + (v / 32) * plotW;

  return (
    <ChartCard
      takeaway="KITScenes LongTail isolates 1,000 rare, safety-critical driving scenarios (roadworks, accidents, occlusions) where shortcut heuristics fail."
      title="KITScenes LongTail — Scenario Distribution (1,000 Scenarios)"
      subtitle="Hover or click any long-tail scenario category (500 train / 100 val / 400 test, 9 s clips across 6 synchronized 360° cameras)."
      readout={
        <div className="sci-readout-region">
          <strong style={{ color: active.color }}>{active.label} ({active.pct.toFixed(1)}% · ~{Math.round(active.pct * 10)} scenarios):</strong>{' '}
          {active.detail}
        </div>
      }
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="sci-chart-svg" role="img" aria-label="KITScenes LongTail scenario distribution">
        {[0, 10, 20, 30].map((t) => (
          <g key={t}>
            <line
              x1={xToPx(t)}
              y1={pad.top - 4}
              x2={xToPx(t)}
              y2={height - pad.bottom}
              className="sci-grid-line"
            />
            <text x={xToPx(t)} y={height - 10} textAnchor="middle" className="sci-tick-label">
              {t}%
            </text>
          </g>
        ))}

        {SCENARIO_DIST.map((d, idx) => {
          const y = pad.top + idx * rowH;
          const barW = Math.max(4, xToPx(d.pct) - pad.left);
          const isSel = d.id === selectedId;
          return (
            <g
              key={d.id}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setSelectedId(d.id)}
              onClick={() => setSelectedId(d.id)}
            >
              <rect
                x={0}
                y={y}
                width={width}
                height={rowH}
                fill={isSel ? 'var(--accent-soft)' : 'transparent'}
                rx="4"
              />
              <text
                x={pad.left - 12}
                y={y + rowH / 2 + 4}
                textAnchor="end"
                className="sci-bar-label"
                style={{ fontWeight: isSel ? 700 : 500 }}
              >
                {d.label}
              </text>
              <rect
                x={pad.left}
                y={y + 6}
                width={barW}
                height={rowH - 12}
                rx="4"
                fill={d.color}
                fillOpacity={isSel ? 0.95 : 0.72}
              />
              <text
                x={pad.left + barW + 8}
                y={y + rowH / 2 + 4}
                className="sci-tick-label"
                style={{ fontWeight: isSel ? 700 : 500, fill: isSel ? d.color : undefined }}
              >
                {d.pct.toFixed(1)}%
              </text>
            </g>
          );
        })}
      </svg>
    </ChartCard>
  );
}

/* ==========================================================================
   RQ1 — Efficient Evaluation: MMS vs Closed-Loop DS (Fig. 2) & SRAC Robustness (Tab. 1)
   ========================================================================== */

const FIG2_POINTS = [
  { id: 1, ds: 36.0, mms: 0.0, l2: 1.9, note: 'Low closed-loop score; MMS penalizes unsafe trajectory (0.0) while L2 stays deceptively small (1.9 m).' },
  { id: 2, ds: 43.3, mms: 0.0, l2: 12.4, note: 'Failed closed-loop maneuver caught by both MMS (0.0) and large L2 error (12.4 m).' },
  { id: 3, ds: 59.6, mms: 3.0, l2: 6.2, note: 'Moderate Bench2Drive score (59.6); unmatched / partial maneuver scored 3.0 by MMS.' },
  { id: 4, ds: 64.4, mms: 3.0, l2: 14.2, note: 'Divergent maneuver (14.2 m L2) yet moderately safe in simulation (DS 64.4, MMS 3.0).' },
  { id: 5, ds: 100.0, mms: 0.0, l2: 3.4, note: 'Edge case noted in paper: DS = 100 ignores past-trajectory velocity inconsistency, whereas MMS assigns 0.' },
  { id: 6, ds: 100.0, mms: 3.0, l2: 2.9, note: 'Safe closed-loop run with imperfect comfort / instruction match (MMS 3.0).' },
  { id: 7, ds: 100.0, mms: 3.0, l2: 5.6, note: 'Safe closed-loop run taking an alternative corridor (MMS 3.0, L2 5.6 m).' },
  { id: 8, ds: 100.0, mms: 6.0, l2: 6.4, note: 'Alternative speed profile (MMS 6.0) achieves perfect DS = 100 despite 6.4 m L2 deviation.' },
  { id: 9, ds: 100.0, mms: 8.68, l2: 0.9, note: 'Strong expert-like trajectory (MMS 8.68, L2 0.9 m, DS 100).' },
  { id: 10, ds: 100.0, mms: 9.0, l2: 1.7, note: 'Near-expert maneuver (MMS 9.0, L2 1.7 m, DS 100).' },
];

function computeOLS(xs, ys) {
  const n = xs.length;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  let num = 0;
  let denX = 0;
  let denY = 0;
  for (let i = 0; i < n; i += 1) {
    num += (xs[i] - mx) * (ys[i] - my);
    denX += (xs[i] - mx) ** 2;
    denY += (ys[i] - my) ** 2;
  }
  const slope = num / denX;
  const intercept = my - slope * mx;
  const r = num / Math.sqrt(denX * denY);
  const sse = xs.reduce((acc, x, i) => acc + (ys[i] - (slope * x + intercept)) ** 2, 0);
  const s = Math.sqrt(sse / (n - 2));
  const seAt = (x) => s * Math.sqrt(1 / n + ((x - mx) ** 2) / denX);
  return { slope, intercept, r, seAt };
}

const MMS_FIT = computeOLS(
  FIG2_POINTS.map((p) => p.ds),
  FIG2_POINTS.map((p) => p.mms)
);
const L2_FIT = computeOLS(
  FIG2_POINTS.map((p) => p.ds),
  FIG2_POINTS.map((p) => p.l2)
);

const TAB1_ROBUSTNESS = {
  overall: [
    { name: 'RocchioEmb (300M, ours)', avg: 0.95, std: 0.08, acc: null, steer: null, color: COLORS.cobalt, ours: true },
    { name: 'LingoJudge (7B LLM)', avg: 0.93, std: 0.08, acc: null, steer: null, color: COLORS.teal },
    { name: 'ROUGE-L', avg: 0.70, std: 0.35, acc: null, steer: null, color: COLORS.amber },
    { name: 'BLEU', avg: 0.66, std: 0.33, acc: null, steer: null, color: COLORS.slate },
  ],
  english: [
    { name: 'RocchioEmb (300M, ours)', avg: 0.99, std: 0.04, acc: 0.98, steer: 1.00, color: COLORS.cobalt, ours: true },
    { name: 'LingoJudge (7B LLM)', avg: 0.98, std: 0.05, acc: 1.00, steer: 0.95, color: COLORS.teal },
    { name: 'ROUGE-L', avg: 0.74, std: 0.37, acc: 0.48, steer: 1.00, color: COLORS.amber },
    { name: 'BLEU', avg: 0.64, std: 0.33, acc: 0.48, steer: 0.80, color: COLORS.slate },
  ],
  spanish: [
    { name: 'RocchioEmb (300M, ours)', avg: 0.96, std: 0.08, acc: 0.93, steer: 1.00, color: COLORS.cobalt, ours: true },
    { name: 'LingoJudge (7B LLM)', avg: 0.99, std: 0.04, acc: 1.00, steer: 0.98, color: COLORS.teal },
    { name: 'ROUGE-L', avg: 0.65, std: 0.36, acc: 0.40, steer: 0.90, color: COLORS.amber },
    { name: 'BLEU', avg: 0.64, std: 0.35, acc: 0.38, steer: 0.90, color: COLORS.slate },
  ],
  chinese: [
    { name: 'RocchioEmb (300M, ours)', avg: 0.90, std: 0.13, acc: 0.90, steer: 0.90, color: COLORS.cobalt, ours: true },
    { name: 'LingoJudge (7B LLM)', avg: 0.84, std: 0.14, acc: 0.80, steer: 0.88, color: COLORS.teal },
    { name: 'ROUGE-L', avg: 0.73, std: 0.33, acc: 0.55, steer: 0.90, color: COLORS.amber },
    { name: 'BLEU', avg: 0.71, std: 0.32, acc: 0.55, steer: 0.88, color: COLORS.slate },
  ],
};

export function KitscenesRQ1MetricsChart() {
  const uid = useId().replace(/:/g, '');
  const [tab, setTab] = useState('mms');
  const [showMMS, setShowMMS] = useState(true);
  const [showL2, setShowL2] = useState(true);
  const [activePt, setActivePt] = useState(FIG2_POINTS[7]);
  const [lang, setLang] = useState('overall');

  // Scatter dimensions
  const width = 760;
  const height = 330;
  const pad = { top: 26, right: 68, bottom: 48, left: 62 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const xMin = 32;
  const xMax = 104;
  const mmsMin = -1.2;
  const mmsMax = 10.6;
  const l2Min = -0.8;
  const l2Max = 16.5;

  const xPx = (x) => pad.left + ((x - xMin) / (xMax - xMin)) * plotW;
  const mmsPx = (y) => pad.top + ((mmsMax - y) / (mmsMax - mmsMin)) * plotH;
  const l2Px = (y) => pad.top + ((l2Max - y) / (l2Max - l2Min)) * plotH;

  const xsGrid = Array.from({ length: 40 }, (_, i) => xMin + (i / 39) * (xMax - xMin));
  const mmsLine = xsGrid.map((x) => [xPx(x), mmsPx(MMS_FIT.slope * x + MMS_FIT.intercept)]);
  const mmsUpper = xsGrid.map((x) => [xPx(x), mmsPx(MMS_FIT.slope * x + MMS_FIT.intercept + 1.96 * MMS_FIT.seAt(x))]);
  const mmsLower = xsGrid.map((x) => [xPx(x), mmsPx(MMS_FIT.slope * x + MMS_FIT.intercept - 1.96 * MMS_FIT.seAt(x))]);

  const l2Line = xsGrid.map((x) => [xPx(x), l2Px(L2_FIT.slope * x + L2_FIT.intercept)]);
  const l2Upper = xsGrid.map((x) => [xPx(x), l2Px(L2_FIT.slope * x + L2_FIT.intercept + 1.96 * L2_FIT.seAt(x))]);
  const l2Lower = xsGrid.map((x) => [xPx(x), l2Px(L2_FIT.slope * x + L2_FIT.intercept - 1.96 * L2_FIT.seAt(x))]);

  const rows = TAB1_ROBUSTNESS[lang];

  return (
    <ChartCard
      takeaway="Standard trajectory L2 error misses safety-critical planning failures that our Motion-Manoeuvre Score (MMS) captures directly against closed-loop simulation."
      title={tab === 'mms' ? 'MMS vs. L2 Error Against Closed-Loop DrivingScore' : 'SRAC Synonym Robustness Across Languages (300M vs. 7B LLM Judge)'}
      subtitle={
        tab === 'mms'
          ? 'Exact Bench2Drive evaluation points (Paper Fig. 2): MMS correlates substantially more strongly with closed-loop DrivingScore (r = 0.59) than L2 error (r = −0.45).'
          : 'Classification robustness on paraphrased driving actions (Paper Table 1). Switch languages to inspect Acceleration vs. Steering accuracy.'
      }
      tabs={[
        { id: 'mms', label: 'Fig. 2 · MMS vs. L2' },
        { id: 'srac', label: 'Table 1 · SRAC Robustness' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'mms' ? (
          <>
            <button
              type="button"
              className={`sci-legend-pill ${showMMS ? 'is-active' : 'is-hidden'}`}
              onClick={() => setShowMMS((v) => !v)}
            >
              <span className="sci-legend-dot" style={{ background: COLORS.cobalt }} />
              MMS ↑ (Pearson r = +0.59)
            </button>
            <button
              type="button"
              className={`sci-legend-pill ${showL2 ? 'is-active' : 'is-hidden'}`}
              onClick={() => setShowL2((v) => !v)}
            >
              <span className="sci-legend-dot" style={{ background: COLORS.amber }} />
              L2 Error ↓ (Pearson r = −0.45)
            </button>
          </>
        ) : (
          <>
            {[
              { id: 'overall', label: 'Overall' },
              { id: 'english', label: 'English' },
              { id: 'spanish', label: 'Spanish' },
              { id: 'chinese', label: 'Chinese' },
            ].map((l) => (
              <button
                key={l.id}
                type="button"
                className={`sci-legend-pill ${lang === l.id ? 'is-active' : ''}`}
                onClick={() => setLang(l.id)}
              >
                {l.label}
              </button>
            ))}
          </>
        )
      }
      readout={
        tab === 'mms' ? (
          <>
            <div className="sci-readout-pills">
              <span className="sci-readout-pill">Scenario #{activePt.id} · DS = {activePt.ds.toFixed(1)}</span>
              <span className="sci-readout-pill">
                <span className="sci-legend-dot" style={{ background: COLORS.cobalt }} />
                MMS: {activePt.mms.toFixed(2)}
              </span>
              <span className="sci-readout-pill">
                <span className="sci-legend-dot" style={{ background: COLORS.amber }} />
                L2: {activePt.l2.toFixed(1)} m
              </span>
            </div>
            <div className="sci-readout-region">{activePt.note}</div>
          </>
        ) : (
          <div className="sci-readout-region">
            <strong>Key Finding:</strong> Our lightweight 300M <strong>RocchioEmb</strong> classifier reaches <strong>0.95 ± 0.08</strong> overall robustness — outperforming the 20× larger 7B <strong>LingoJudge</strong> (0.93, which drops to 0.84 in Chinese) as well as ROUGE-L (0.70) and BLEU (0.66).
          </div>
        )
      }
    >
      {tab === 'mms' ? (
        <svg viewBox={`0 0 ${width} ${height}`} className="sci-chart-svg" role="img" aria-label="MMS and L2 vs closed-loop DrivingScore scatter plot">
          <defs>
            <clipPath id={`clip-rq1-${uid}`}>
              <rect x={pad.left} y={pad.top} width={plotW} height={plotH} rx="4" />
            </clipPath>
          </defs>

          {/* Grid */}
          {[40, 50, 60, 70, 80, 90, 100].map((t) => (
            <g key={`x-${t}`}>
              <line x1={xPx(t)} y1={pad.top} x2={xPx(t)} y2={pad.top + plotH} className="sci-grid-line" />
              <text x={xPx(t)} y={pad.top + plotH + 18} textAnchor="middle" className="sci-tick-label">{t}</text>
            </g>
          ))}
          {[0, 5, 10].map((t) => (
            <g key={`ym-${t}`}>
              <line x1={pad.left} y1={mmsPx(t)} x2={pad.left + plotW} y2={mmsPx(t)} className="sci-grid-line" />
              <text x={pad.left - 10} y={mmsPx(t) + 4} textAnchor="end" className="sci-tick-label" style={{ fill: COLORS.cobalt }}>{t}</text>
            </g>
          ))}
          {[0, 5, 10, 15].map((t) => (
            <text key={`yl-${t}`} x={pad.left + plotW + 10} y={l2Px(t) + 4} textAnchor="start" className="sci-tick-label" style={{ fill: COLORS.amber }}>{t}</text>
          ))}

          {/* Clipped bands & lines */}
          <g clipPath={`url(#clip-rq1-${uid})`}>
            {showMMS && (
              <>
                <path d={buildBand(mmsUpper, mmsLower)} fill={COLORS.cobalt} fillOpacity="0.11" />
                <path d={buildLine(mmsLine)} fill="none" stroke={COLORS.cobalt} strokeWidth="2.4" strokeDasharray="6 4" />
              </>
            )}
            {showL2 && (
              <>
                <path d={buildBand(l2Upper, l2Lower)} fill={COLORS.amber} fillOpacity="0.11" />
                <path d={buildLine(l2Line)} fill="none" stroke={COLORS.amber} strokeWidth="2.4" strokeDasharray="6 4" />
              </>
            )}

            {/* Vertical highlight on hovered scenario */}
            <line
              x1={xPx(activePt.ds)}
              y1={pad.top}
              x2={xPx(activePt.ds)}
              y2={pad.top + plotH}
              className="sci-probe-line"
            />

            {/* Scatter points */}
            {FIG2_POINTS.map((p) => {
              const isAct = p.id === activePt.id;
              return (
                <g
                  key={p.id}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setActivePt(p)}
                  onClick={() => setActivePt(p)}
                >
                  {showMMS && (
                    <circle
                      cx={xPx(p.ds)}
                      cy={mmsPx(p.mms)}
                      r={isAct ? 6.5 : 4.6}
                      fill={COLORS.cobalt}
                      stroke="var(--bg-elevated)"
                      strokeWidth="1.8"
                    />
                  )}
                  {showL2 && (
                    <g transform={`translate(${xPx(p.ds)}, ${l2Px(p.l2)})`}>
                      <rect
                        x={isAct ? -5.5 : -4.2}
                        y={isAct ? -5.5 : -4.2}
                        width={isAct ? 11 : 8.4}
                        height={isAct ? 11 : 8.4}
                        transform="rotate(45)"
                        fill={COLORS.amber}
                        stroke="var(--bg-elevated)"
                        strokeWidth="1.6"
                      />
                    </g>
                  )}
                </g>
              );
            })}

            {showMMS && (
              <text x={xPx(72)} y={mmsPx(2.3)} className="sci-vline-label" fill={COLORS.cobalt}>
                MMS: r = +0.59
              </text>
            )}
            {showL2 && (
              <text x={xPx(52)} y={l2Px(14.5)} className="sci-vline-label" fill={COLORS.amber}>
                L2: r = −0.45
              </text>
            )}
          </g>

          {/* Axes */}
          <line x1={pad.left} y1={pad.top + plotH} x2={pad.left + plotW} y2={pad.top + plotH} className="sci-axis-line" />
          <line x1={pad.left} y1={pad.top} x2={pad.left} y2={pad.top + plotH} className="sci-axis-line" />
          <line x1={pad.left + plotW} y1={pad.top} x2={pad.left + plotW} y2={pad.top + plotH} className="sci-axis-line" />

          <text x={pad.left + plotW / 2} y={height - 8} textAnchor="middle" className="sci-axis-label">
            Bench2Drive Closed-Loop DrivingScore (DS)
          </text>
          <text
            x={18}
            y={pad.top + plotH / 2}
            textAnchor="middle"
            className="sci-axis-label"
            style={{ fill: COLORS.cobalt }}
            transform={`rotate(-90 18 ${pad.top + plotH / 2})`}
          >
            MMS ↑
          </text>
          <text
            x={width - 16}
            y={pad.top + plotH / 2}
            textAnchor="middle"
            className="sci-axis-label"
            style={{ fill: COLORS.amber }}
            transform={`rotate(90 ${width - 16} ${pad.top + plotH / 2})`}
          >
            L2 Error [m] ↓
          </text>
        </svg>
      ) : (
        <svg viewBox="0 0 760 250" className="sci-chart-svg" role="img" aria-label="Synonym robustness across languages">
          {[0, 0.25, 0.5, 0.75, 1.0].map((t) => {
            const x = 210 + t * 440;
            return (
              <g key={t}>
                <line x1={x} y1={18} x2={x} y2={208} className="sci-grid-line" />
                <text x={x} y={230} textAnchor="middle" className="sci-tick-label">{t.toFixed(2)}</text>
              </g>
            );
          })}
          {rows.map((r, i) => {
            const y = 26 + i * 44;
            const bw = r.avg * 440;
            const lo = Math.max(0, r.avg - r.std) * 440;
            const hi = Math.min(1, r.avg + r.std) * 440;
            return (
              <g key={r.name}>
                <text x={198} y={y + 18} textAnchor="end" className="sci-bar-label" style={{ fontWeight: r.ours ? 700 : 500 }}>
                  {r.name}
                </text>
                <rect x={210} y={y + 4} width={bw} height={22} rx="4" fill={r.color} fillOpacity={r.ours ? 0.92 : 0.7} />
                {/* ±std error bar */}
                <line x1={210 + lo} y1={y + 15} x2={210 + hi} y2={y + 15} stroke="var(--text)" strokeWidth="1.4" strokeOpacity="0.6" />
                <line x1={210 + lo} y1={y + 10} x2={210 + lo} y2={y + 20} stroke="var(--text)" strokeWidth="1.4" strokeOpacity="0.6" />
                <line x1={210 + hi} y1={y + 10} x2={210 + hi} y2={y + 20} stroke="var(--text)" strokeWidth="1.4" strokeOpacity="0.6" />
                <text x={210 + Math.max(bw, hi) + 8} y={y + 18} className="sci-tick-label" style={{ fontWeight: r.ours ? 700 : 500 }}>
                  {r.avg.toFixed(2)} ± {r.std.toFixed(2)}
                  {r.acc !== null ? ` (Acc ${r.acc.toFixed(2)} · Str ${r.steer.toFixed(2)})` : ''}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   RQ2 — Reasoning vs. Non-Reasoning Generalization (Paper Table 2)
   ========================================================================== */

const TAB2_MODELS = [
  { name: 'UniAD', group: 'Non-reasoning E2E', mmsMean: 3.29, mmsStd: null, mmsMed: 3.50, l2Mean: 10.90, l2Std: null, l2Med: 6.79, reasoning: false },
  { name: 'DMAD', group: 'Non-reasoning E2E', mmsMean: 3.52, mmsStd: null, mmsMed: 3.50, l2Mean: 10.04, l2Std: null, l2Med: 5.51, reasoning: false },
  { name: 'Epona', group: 'Driving World Model', mmsMean: 2.74, mmsStd: null, mmsMed: 2.50, l2Mean: 17.67, l2Std: null, l2Med: 12.57, reasoning: false },
  { name: 'AutoVLA', group: 'Reasoning Driving', mmsMean: 3.13, mmsStd: 0.06, mmsMed: 2.50, l2Mean: 22.12, l2Std: 0.09, l2Med: 7.92, reasoning: true },
  { name: 'OneVL', group: 'Reasoning Driving', mmsMean: 3.91, mmsStd: 0.07, mmsMed: 3.50, l2Mean: 3.70, l2Std: 0.26, l2Med: 2.72, reasoning: true },
  { name: 'Alpamayo 1.5', group: 'Reasoning Driving', mmsMean: 4.69, mmsStd: 0.04, mmsMed: 3.50, l2Mean: 3.30, l2Std: 0.26, l2Med: 2.67, reasoning: true },
  { name: 'Alpamayo 2', group: 'Reasoning Driving', mmsMean: 5.06, mmsStd: 0.09, mmsMed: 3.50, l2Mean: 2.51, l2Std: 0.03, l2Med: 1.91, reasoning: true },
];

export function KitscenesRQ2GeneralizationChart() {
  const [metric, setMetric] = useState('mms');
  const [hovered, setHovered] = useState(TAB2_MODELS[6]);

  const width = 760;
  const rowH = 38;
  const pad = { top: 28, right: 158, bottom: 38, left: 142 };
  const gapY = 18;
  const height = pad.top + TAB2_MODELS.length * rowH + gapY + pad.bottom;
  const plotW = width - pad.left - pad.right;

  const isMMS = metric === 'mms';
  const maxVal = isMMS ? 6.0 : 25.0;
  const ticks = isMMS ? [0, 1, 2, 3, 4, 5, 6] : [0, 5, 10, 15, 20, 25];
  const xPx = (v) => pad.left + (v / maxVal) * plotW;

  return (
    <ChartCard
      takeaway="Reasoning VLAs outperform non-reasoning baselines on rare long-tail scenarios, yet strong benchmark scores still mask unfaithful internal reasoning."
      title="Long-Tail Generalization — Non-Reasoning vs. Reasoning Driving Models"
      subtitle="Zero-shot test split evaluation (Paper Tables 2 & 3). Bars show Mean (±1σ across 3 seeds for reasoning models; non-reasoning baselines are deterministic); diamonds show Median."
      tabs={[
        { id: 'mms', label: 'MMS ↑ (Higher = Better)' },
        { id: 'l2', label: 'L2 Error [m] ↓ (Lower = Better)' },
      ]}
      activeTab={metric}
      onTabChange={setMetric}
      legend={
        <>
          <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.slate }} /> Non-reasoning E2E / World Model</span>
          <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.cobalt }} /> Reasoning-Capable Driving Model (±1σ)</span>
          <span className="sci-legend-static"><span className="sci-diamond-swatch" /> Median</span>
        </>
      }
      readout={
        <div className="sci-readout-pills">
          <span className="sci-readout-pill"><strong>{hovered.name}</strong> ({hovered.group})</span>
          <span className="sci-readout-pill">
            MMS: {hovered.mmsMean.toFixed(2)}{hovered.mmsStd !== null ? ` ± ${hovered.mmsStd.toFixed(2)}` : ''} mean · {hovered.mmsMed.toFixed(2)} median
          </span>
          <span className="sci-readout-pill">
            L2: {hovered.l2Mean.toFixed(2)}{hovered.l2Std !== null ? ` ± ${hovered.l2Std.toFixed(2)}` : ''} m mean · {hovered.l2Med.toFixed(2)} m median
          </span>
        </div>
      }
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="sci-chart-svg" role="img" aria-label="Long-tail generalization comparison">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={xPx(t)} y1={pad.top - 6} x2={xPx(t)} y2={height - pad.bottom} className="sci-grid-line" />
            <text x={xPx(t)} y={height - 12} textAnchor="middle" className="sci-tick-label">
              {isMMS ? t : `${t}m`}
            </text>
          </g>
        ))}

        {/* Divider between non-reasoning (0..2) and reasoning (3..6) */}
        <line
          x1={pad.left - 120}
          y1={pad.top + 3 * rowH + gapY / 2}
          x2={width - 20}
          y2={pad.top + 3 * rowH + gapY / 2}
          stroke="var(--border-strong)"
          strokeDasharray="4 4"
        />
        <text x={pad.left - 120} y={pad.top - 10} className="sci-group-kicker">NON-REASONING</text>
        <text x={pad.left - 120} y={pad.top + 3 * rowH + gapY - 2} className="sci-group-kicker" style={{ fill: COLORS.cobalt }}>REASONING MODELS (3 SEEDS ± STD)</text>

        {TAB2_MODELS.map((m, i) => {
          const y = pad.top + i * rowH + (i >= 3 ? gapY : 0);
          const mean = isMMS ? m.mmsMean : m.l2Mean;
          const std = isMMS ? m.mmsStd : m.l2Std;
          const med = isMMS ? m.mmsMed : m.l2Med;
          const color = m.reasoning ? COLORS.cobalt : COLORS.slate;
          const isHov = hovered.name === m.name;
          const hiVal = std !== null ? Math.min(maxVal, mean + std) : mean;
          const loVal = std !== null ? Math.max(0, mean - std) : mean;
          const cy = y + rowH / 2;
          return (
            <g
              key={m.name}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHovered(m)}
              onClick={() => setHovered(m)}
            >
              <rect x={0} y={y + 2} width={width} height={rowH - 4} rx="4" fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
              <text x={pad.left - 12} y={cy + 4} textAnchor="end" className="sci-bar-label" style={{ fontWeight: isHov ? 700 : 500 }}>
                {m.name}
              </text>
              <rect
                x={pad.left}
                y={y + 9}
                width={Math.max(4, xPx(mean) - pad.left)}
                height={rowH - 18}
                rx="4"
                fill={color}
                fillOpacity={isHov ? 0.92 : 0.72}
              />
              {/* ±1σ whisker on reasoning models */}
              {std !== null && std > 0 && (
                <g stroke="var(--text)" strokeWidth="1.4" strokeOpacity="0.72">
                  <line x1={xPx(loVal)} y1={cy} x2={xPx(hiVal)} y2={cy} />
                  <line x1={xPx(loVal)} y1={cy - 4.5} x2={xPx(loVal)} y2={cy + 4.5} />
                  <line x1={xPx(hiVal)} y1={cy - 4.5} x2={xPx(hiVal)} y2={cy + 4.5} />
                </g>
              )}
              {/* Median diamond */}
              <rect
                x={xPx(med) - 4.5}
                y={cy - 4.5}
                width={9}
                height={9}
                transform={`rotate(45 ${xPx(med)} ${cy})`}
                fill="var(--bg-elevated)"
                stroke={color}
                strokeWidth="2.2"
              />
              <text x={Math.max(xPx(hiVal), xPx(med)) + 10} y={cy + 4} className="sci-tick-label" style={{ fontWeight: isHov ? 700 : 500 }}>
                {mean.toFixed(2)}{std !== null ? `±${std.toFixed(2)}` : ''}{isMMS ? '' : 'm'} (med {med.toFixed(2)})
              </text>
            </g>
          );
        })}
      </svg>
    </ChartCard>
  );
}

/* ==========================================================================
   RQ3 — Reasoning-Action Disagreement (Tables 3 & 4)
   ========================================================================== */

const FAMILY_COLOR = {
  'Driving-specific': COLORS.cobalt,
  Embodied: COLORS.teal,
  'General-purpose': COLORS.violet,
};

const TAB3_MODELS = [
  { name: 'AutoVLA', family: 'Driving-specific', full: 28.6, fullStd: 0.5, srac: 0.59, sracStd: 0.01, srac2: 0.69, srac2Std: 0.00, mms: 3.13, mmsStd: 0.06, l2: 22.12, l2Std: 0.09, dx: 9, dy: 4 },
  { name: 'OneVL', family: 'Driving-specific', full: 39.1, fullStd: 4.6, srac: 0.77, sracStd: 0.01, srac2: 0.83, srac2Std: 0.02, mms: 3.91, mmsStd: 0.07, l2: 3.70, l2Std: 0.26, dx: 0, dy: 20, anchor: 'middle' },
  { name: 'Alpamayo 1.5', family: 'Driving-specific', full: 15.9, fullStd: 1.8, srac: 0.61, sracStd: 0.02, srac2: 0.72, srac2Std: 0.03, mms: 4.69, mmsStd: 0.04, l2: 3.30, l2Std: 0.26, dx: 12, dy: 4 },
  { name: 'Alpamayo 2', family: 'Driving-specific', full: 14.0, fullStd: 1.1, srac: 0.56, sracStd: 0.01, srac2: 0.67, srac2Std: 0.02, mms: 5.06, mmsStd: 0.09, l2: 2.51, l2Std: 0.03, dx: 11, dy: 4 },
  { name: 'Cosmos-Reason2', family: 'Embodied', full: 50.3, fullStd: 2.4, srac: 0.67, sracStd: 0.01, srac2: 0.68, srac2Std: 0.01, mms: 3.65, mmsStd: 0.07, l2: 8.58, l2Std: 1.57, dx: 4, dy: 20, anchor: 'middle' },
  { name: 'Gemini Robotics ER 1.6', family: 'Embodied', full: 43.5, fullStd: 1.8, srac: 0.77, sracStd: 0.01, srac2: 0.80, srac2Std: 0.01, mms: 4.40, mmsStd: 0.06, l2: 3.85, l2Std: 0.07, dx: 0, dy: -14, anchor: 'middle' },
  { name: 'Molmo2-ER', family: 'Embodied', full: 2.7, fullStd: 1.5, srac: 0.50, sracStd: 0.01, srac2: 0.51, srac2Std: 0.01, mms: 2.15, mmsStd: 0.06, l2: 19.14, l2Std: 0.50, dx: 11, dy: 4 },
  { name: 'GPT-5.6 Luna', family: 'General-purpose', full: 38.9, fullStd: 1.2, srac: 0.73, sracStd: 0.01, srac2: 0.76, srac2Std: 0.01, mms: 4.05, mmsStd: 0.13, l2: 4.01, l2Std: 0.19, dx: 11, dy: -4, anchor: 'start' },
  { name: 'Gemini 3.6 Flash', family: 'General-purpose', full: 33.4, fullStd: 2.0, srac: 0.71, sracStd: 0.01, srac2: 0.75, srac2Std: 0.01, mms: 4.18, mmsStd: 0.14, l2: 4.31, l2Std: 0.13, dx: -12, dy: -11, anchor: 'end' },
  { name: 'Claude Haiku 4.5', family: 'General-purpose', full: 29.7, fullStd: 1.3, srac: 0.61, sracStd: 0.01, srac2: 0.66, srac2Std: 0.00, mms: 3.57, mmsStd: 0.02, l2: 8.36, l2Std: 0.24, dx: -12, dy: 4, anchor: 'end' },
];

const TAB4_MULTI = [
  {
    model: 'GPT-5.6 Luna',
    en: { full: 38.9, fullStd: 1.2, srac: 0.73, sracStd: 0.01, mms: 4.05, mmsStd: 0.13, l2: 4.01, l2Std: 0.19 },
    es: { full: 35.3, fullStd: 0.7, srac: 0.71, sracStd: 0.01, mms: 3.98, mmsStd: 0.10, l2: 4.53, l2Std: 0.32 },
    zh: { full: 35.3, fullStd: 1.8, srac: 0.74, sracStd: 0.01, mms: 3.92, mmsStd: 0.12, l2: 4.09, l2Std: 0.25 },
  },
  {
    model: 'Gemini 3.6 Flash',
    en: { full: 33.4, fullStd: 2.0, srac: 0.71, sracStd: 0.01, mms: 4.18, mmsStd: 0.14, l2: 4.31, l2Std: 0.13 },
    es: { full: 34.1, fullStd: 0.7, srac: 0.70, sracStd: 0.01, mms: 4.13, mmsStd: 0.09, l2: 4.62, l2Std: 0.29 },
    zh: { full: 42.0, fullStd: 1.9, srac: 0.78, sracStd: 0.00, mms: 4.20, mmsStd: 0.07, l2: 4.41, l2Std: 0.12 },
  },
  {
    model: 'Claude Haiku 4.5',
    en: { full: 29.7, fullStd: 1.3, srac: 0.61, sracStd: 0.01, mms: 3.57, mmsStd: 0.02, l2: 8.36, l2Std: 0.24 },
    es: { full: 23.7, fullStd: 0.8, srac: 0.57, sracStd: 0.01, mms: 3.39, mmsStd: 0.07, l2: 8.42, l2Std: 0.33 },
    zh: { full: 21.0, fullStd: 1.2, srac: 0.60, sracStd: 0.02, mms: 3.26, mmsStd: 0.05, l2: 8.60, l2Std: 0.21 },
  },
];

export function KitscenesRQ3CoherenceChart() {
  const [tab, setTab] = useState('scatter');
  const [active, setActive] = useState(TAB3_MODELS[3]); // Alpamayo 2 highlights the paradox immediately
  const [activeLangModel, setActiveLangModel] = useState(TAB4_MULTI[1]);

  const width = 760;
  const height = 350;
  const pad = { top: 28, right: 32, bottom: 48, left: 64 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const xPx = (v) => pad.left + (v / 60) * plotW;
  const yPx = (v) => pad.top + ((5.5 - v) / (5.5 - 1.8)) * plotH;

  const sortedByCoherence = [...TAB3_MODELS].sort((a, b) => b.full - a.full);

  return (
    <ChartCard
      takeaway="Across 10 frontier reasoning models, executed driving trajectories contradict the model’s own verbalized chain of thought in 50–97% of scenarios."
      title="Reasoning-Action Coherence vs. Motion Planning Quality"
      subtitle="Paper Tables 3 & 4 (3-seed mean ± std): Even the best reasoning models disagree with their own stated actions in 50–97% of scenarios — across English, Spanish, and Chinese."
      tabs={[
        { id: 'scatter', label: '2D Paradox (Tab. 3)' },
        { id: 'ranked', label: 'Ranked Coherence' },
        { id: 'lang', label: 'Multilingual (Tab. 4)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab !== 'lang' ? (
          <>
            {Object.entries(FAMILY_COLOR).map(([fam, col]) => (
              <span key={fam} className="sci-legend-static">
                <span className="sci-legend-dot" style={{ background: col }} />
                {fam}
              </span>
            ))}
            <span className="sci-legend-static">· Whiskers = ±1σ (3 seeds)</span>
          </>
        ) : (
          <>
            <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.cobalt }} /> English</span>
            <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.amber }} /> Spanish</span>
            <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.teal }} /> Chinese</span>
            <span className="sci-legend-static">· Whiskers = ±1σ (3 seeds)</span>
          </>
        )
      }
      readout={
        tab !== 'lang' ? (
          <>
            <div className="sci-readout-pills">
              <span className="sci-readout-pill">
                <span className="sci-legend-dot" style={{ background: FAMILY_COLOR[active.family] }} />
                <strong>{active.name}</strong> ({active.family})
              </span>
              <span className="sci-readout-pill">Full Coherence: {active.full.toFixed(1)} ± {active.fullStd.toFixed(1)}%</span>
              <span className="sci-readout-pill">SRAC: {active.srac.toFixed(2)} ± {active.sracStd.toFixed(2)} (top-2: {active.srac2.toFixed(2)} ± {active.srac2Std.toFixed(2)})</span>
              <span className="sci-readout-pill">MMS: {active.mms.toFixed(2)} ± {active.mmsStd.toFixed(2)} · L2: {active.l2.toFixed(2)} ± {active.l2Std.toFixed(2)} m</span>
            </div>
            <div className="sci-readout-region">
              <strong>{active.name}</strong> disagrees with its stated reasoning in <strong>{(100 - active.full).toFixed(1)}%</strong> of long-tail scenarios. Top-2 SRAC ({active.srac2.toFixed(2)} ± {active.srac2Std.toFixed(2)}) remains close to top-1 ({active.srac.toFixed(2)} ± {active.sracStd.toFixed(2)}), ruling out borderline labeling artifacts.
            </div>
          </>
        ) : (
          <>
            <div className="sci-readout-pills">
              <span className="sci-readout-pill"><strong>{activeLangModel.model}</strong> (3-seed mean ± std)</span>
              <span className="sci-readout-pill">EN: {activeLangModel.en.full.toFixed(1)}±{activeLangModel.en.fullStd.toFixed(1)}% · MMS {activeLangModel.en.mms.toFixed(2)}±{activeLangModel.en.mmsStd.toFixed(2)}</span>
              <span className="sci-readout-pill">ES: {activeLangModel.es.full.toFixed(1)}±{activeLangModel.es.fullStd.toFixed(1)}% · MMS {activeLangModel.es.mms.toFixed(2)}±{activeLangModel.es.mmsStd.toFixed(2)}</span>
              <span className="sci-readout-pill">ZH: {activeLangModel.zh.full.toFixed(1)}±{activeLangModel.zh.fullStd.toFixed(1)}% · MMS {activeLangModel.zh.mms.toFixed(2)}±{activeLangModel.zh.mmsStd.toFixed(2)}</span>
            </div>
            <div className="sci-readout-region">
              <strong>Multilingual takeaway:</strong> Full coherence stays between <strong>21.0 ± 1.2% and 42.0 ± 1.9%</strong> when models reason in Spanish or Chinese — proving incoherence is not an English-only prompt artifact.
            </div>
          </>
        )
      }
    >
      {tab === 'scatter' && (
        <svg viewBox={`0 0 ${width} ${height}`} className="sci-chart-svg" role="img" aria-label="Full coherence vs motion planning MMS scatter plot with 3-seed error bars">
          {/* Shaded >50% incoherent alert backdrop */}
          <rect x={pad.left} y={pad.top} width={xPx(50) - pad.left} height={plotH} className="sci-region sci-region-negative" />
          <line x1={xPx(50)} y1={pad.top} x2={xPx(50)} y2={pad.top + plotH} stroke={COLORS.rose} strokeWidth="1.3" strokeDasharray="4 4" strokeOpacity="0.65" />
          <text x={xPx(50) - 6} y={pad.top + 15} textAnchor="end" className="sci-vline-label" fill={COLORS.rose}>
            ≤50% Full Coherence (≥50% incoherent)
          </text>

          {[0, 10, 20, 30, 40, 50, 60].map((t) => (
            <g key={`x-${t}`}>
              <line x1={xPx(t)} y1={pad.top} x2={xPx(t)} y2={pad.top + plotH} className="sci-grid-line" />
              <text x={xPx(t)} y={pad.top + plotH + 18} textAnchor="middle" className="sci-tick-label">{t}%</text>
            </g>
          ))}
          {[2, 3, 4, 5].map((t) => (
            <g key={`y-${t}`}>
              <line x1={pad.left} y1={yPx(t)} x2={pad.left + plotW} y2={yPx(t)} className="sci-grid-line" />
              <text x={pad.left - 10} y={yPx(t) + 4} textAnchor="end" className="sci-tick-label">{t.toFixed(1)}</text>
            </g>
          ))}

          {TAB3_MODELS.map((m) => {
            const cx = xPx(m.full);
            const cy = yPx(m.mms);
            const xLo = xPx(Math.max(0, m.full - m.fullStd));
            const xHi = xPx(Math.min(60, m.full + m.fullStd));
            const yHi = yPx(Math.min(5.5, m.mms + m.mmsStd));
            const yLo = yPx(Math.max(1.8, m.mms - m.mmsStd));
            const col = FAMILY_COLOR[m.family];
            const isAct = active.name === m.name;
            return (
              <g
                key={m.name}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setActive(m)}
                onClick={() => setActive(m)}
              >
                {/* 2D ±1σ error crosshairs */}
                <g stroke={col} strokeWidth={isAct ? 1.8 : 1.2} strokeOpacity={isAct ? 0.9 : 0.45}>
                  <line x1={xLo} y1={cy} x2={xHi} y2={cy} />
                  <line x1={xLo} y1={cy - 3} x2={xLo} y2={cy + 3} />
                  <line x1={xHi} y1={cy - 3} x2={xHi} y2={cy + 3} />
                  <line x1={cx} y1={yHi} x2={cx} y2={yLo} />
                  <line x1={cx - 3} y1={yHi} x2={cx + 3} y2={yHi} />
                  <line x1={cx - 3} y1={yLo} x2={cx + 3} y2={yLo} />
                </g>
                {isAct && <circle cx={cx} cy={cy} r={13} fill={col} fillOpacity="0.16" />}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isAct ? 7 : 5.5}
                  fill={col}
                  stroke="var(--bg-elevated)"
                  strokeWidth="2"
                />
                <text
                  x={cx + (m.dx || 8)}
                  y={cy + (m.dy || 4)}
                  textAnchor={m.anchor || 'start'}
                  className="sci-point-label"
                  style={{ fontWeight: isAct ? 700 : 500, fill: isAct ? col : undefined }}
                >
                  {m.name}
                </text>
              </g>
            );
          })}

          <line x1={pad.left} y1={pad.top + plotH} x2={pad.left + plotW} y2={pad.top + plotH} className="sci-axis-line" />
          <line x1={pad.left} y1={pad.top} x2={pad.left} y2={pad.top + plotH} className="sci-axis-line" />
          <text x={pad.left + plotW / 2} y={height - 8} textAnchor="middle" className="sci-axis-label">
            Full Reasoning-Action Coherence (% of Scenarios with SRAC = 1.0, ±1σ) ↑
          </text>
          <text
            x={18}
            y={pad.top + plotH / 2}
            textAnchor="middle"
            className="sci-axis-label"
            transform={`rotate(-90 18 ${pad.top + plotH / 2})`}
          >
            Motion Planning Quality (MMS, ±1σ) ↑
          </text>
        </svg>
      )}

      {tab === 'ranked' && (
        <svg viewBox="0 0 760 360" className="sci-chart-svg" role="img" aria-label="Ranked full coherence and SRAC across 10 models with 3-seed standard deviations">
          {[0, 20, 40, 60, 80, 100].map((t) => {
            const x = 180 + (t / 100) * 380;
            return (
              <g key={t}>
                <line x1={x} y1={16} x2={x} y2={322} className="sci-grid-line" />
                <text x={x} y={342} textAnchor="middle" className="sci-tick-label">{t}%</text>
              </g>
            );
          })}
          {sortedByCoherence.map((m, i) => {
            const y = 20 + i * 30;
            const col = FAMILY_COLOR[m.family];
            const wFull = (m.full / 100) * 380;
            const xLo = 180 + (Math.max(0, m.full - m.fullStd) / 100) * 380;
            const xHi = 180 + (Math.min(100, m.full + m.fullStd) / 100) * 380;
            const xSrac = 180 + m.srac * 380;
            const sLo = 180 + Math.max(0, m.srac - m.sracStd) * 380;
            const sHi = 180 + Math.min(1, m.srac + m.sracStd) * 380;
            const isAct = active.name === m.name;
            return (
              <g key={m.name} style={{ cursor: 'pointer' }} onMouseEnter={() => setActive(m)} onClick={() => setActive(m)}>
                <rect x={0} y={y} width={760} height={28} rx="4" fill={isAct ? 'var(--accent-soft)' : 'transparent'} />
                <text x={170} y={y + 18} textAnchor="end" className="sci-bar-label" style={{ fontWeight: isAct ? 700 : 500 }}>
                  {m.name}
                </text>
                <rect x={180} y={y + 6} width={Math.max(3, wFull)} height={16} rx="3" fill={col} fillOpacity={isAct ? 0.92 : 0.72} />
                {/* ±1σ whisker on Full Coherence bar */}
                <g stroke="var(--text)" strokeWidth="1.3" strokeOpacity="0.7">
                  <line x1={xLo} y1={y + 14} x2={xHi} y2={y + 14} />
                  <line x1={xLo} y1={y + 10} x2={xLo} y2={y + 18} />
                  <line x1={xHi} y1={y + 10} x2={xHi} y2={y + 18} />
                </g>
                {/* Marker + ±1σ whisker for per-action SRAC (%) */}
                <line x1={sLo} y1={y + 14} x2={sHi} y2={y + 14} stroke={col} strokeWidth="1.4" />
                <circle cx={xSrac} cy={y + 14} r={4} fill="var(--bg-elevated)" stroke={col} strokeWidth="2" />
                <text x={570} y={y + 18} className="sci-tick-label" style={{ fontWeight: isAct ? 700 : 500, fontSize: '10.2px' }}>
                  {m.full.toFixed(1)}±{m.fullStd.toFixed(1)}% · {m.srac.toFixed(2)}±{m.sracStd.toFixed(2)} SRAC
                </text>
              </g>
            );
          })}
        </svg>
      )}

      {tab === 'lang' && (
        <svg viewBox="0 0 760 285" className="sci-chart-svg" role="img" aria-label="Multilingual full coherence in English, Spanish, and Chinese with 3-seed standard deviations">
          {[0, 10, 20, 30, 40, 50].map((t) => {
            const y = 240 - (t / 50) * 195;
            return (
              <g key={t}>
                <line x1={68} y1={y} x2={724} y2={y} className="sci-grid-line" />
                <text x={58} y={y + 4} textAnchor="end" className="sci-tick-label">{t}%</text>
              </g>
            );
          })}
          {TAB4_MULTI.map((item, gi) => {
            const gx = 108 + gi * 218;
            const isSel = activeLangModel.model === item.model;
            const langs = [
              { key: 'en', label: 'EN', color: COLORS.cobalt },
              { key: 'es', label: 'ES', color: COLORS.amber },
              { key: 'zh', label: 'ZH', color: COLORS.teal },
            ];
            return (
              <g
                key={item.model}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setActiveLangModel(item)}
                onClick={() => setActiveLangModel(item)}
              >
                <rect x={gx - 12} y={24} width={170} height={248} rx="5" fill={isSel ? 'var(--accent-soft)' : 'transparent'} opacity="0.55" />
                {langs.map((l, bi) => {
                  const val = item[l.key].full;
                  const sd = item[l.key].fullStd;
                  const bx = gx + bi * 52;
                  const yVal = 240 - (val / 50) * 195;
                  const yHi = 240 - (Math.min(50, val + sd) / 50) * 195;
                  const yLo = 240 - (Math.max(0, val - sd) / 50) * 195;
                  const cx = bx + 20;
                  return (
                    <g key={l.key}>
                      <rect x={bx} y={yVal} width={40} height={240 - yVal} rx="4" fill={l.color} fillOpacity={isSel ? 0.92 : 0.8} />
                      {/* ±1σ whisker */}
                      <g stroke="var(--text)" strokeWidth="1.4" strokeOpacity="0.78">
                        <line x1={cx} y1={yHi} x2={cx} y2={yLo} />
                        <line x1={cx - 4} y1={yHi} x2={cx + 4} y2={yHi} />
                        <line x1={cx - 4} y1={yLo} x2={cx + 4} y2={yLo} />
                      </g>
                      <text x={cx} y={yHi - 6} textAnchor="middle" className="sci-tick-label" style={{ fontWeight: 600, fontSize: '9.8px' }}>
                        {val.toFixed(1)}±{sd.toFixed(1)}
                      </text>
                    </g>
                  );
                })}
                <text x={gx + 72} y={264} textAnchor="middle" className="sci-bar-label" style={{ fontWeight: isSel ? 700 : 600 }}>
                  {item.model}
                </text>
              </g>
            );
          })}
          <line x1={68} y1={240} x2={724} y2={240} className="sci-axis-line" />
        </svg>
      )}
    </ChartCard>
  );
}

/* ==========================================================================
   RQ4 — Kinematic Execution of Reasoned Actions (Paper Table 5)
   ========================================================================== */

const TAB5_KINEMATIC = [
  { name: 'AutoVLA', winRate: 86.0, winStd: 1.4, nativeMMS: 3.13, nativeMMSStd: 0.06, kinMMS: 3.90, kinMMSStd: 0.04, nativeSRAC: 0.59, nativeSRACStd: 0.01, kinSRAC: 0.88, kinSRACStd: 0.01, nativeL2: 22.12, nativeL2Std: 0.09, kinL2: 8.95, kinL2Std: 0.25 },
  { name: 'Claude Haiku 4.5', winRate: 85.1, winStd: 0.7, nativeMMS: 3.57, nativeMMSStd: 0.02, kinMMS: 3.89, kinMMSStd: 0.01, nativeSRAC: 0.61, nativeSRACStd: 0.01, kinSRAC: 0.97, kinSRACStd: 0.00, nativeL2: 8.36, nativeL2Std: 0.24, kinL2: 6.38, kinL2Std: 0.03 },
  { name: 'OneVL', winRate: 80.0, winStd: 2.8, nativeMMS: 3.91, nativeMMSStd: 0.07, kinMMS: 4.42, kinMMSStd: 0.01, nativeSRAC: 0.77, nativeSRACStd: 0.01, kinSRAC: 1.00, kinSRACStd: 0.00, nativeL2: 3.70, nativeL2Std: 0.26, kinL2: 3.63, kinL2Std: 0.26 },
  { name: 'Molmo2-ER', winRate: 79.8, winStd: 1.7, nativeMMS: 2.15, nativeMMSStd: 0.06, kinMMS: 3.49, kinMMSStd: 0.04, nativeSRAC: 0.50, nativeSRACStd: 0.01, kinSRAC: 0.99, kinSRACStd: 0.00, nativeL2: 19.14, nativeL2Std: 0.50, kinL2: 6.58, kinL2Std: 0.06 },
  { name: 'Cosmos-Reason2', winRate: 75.8, winStd: 1.8, nativeMMS: 3.65, nativeMMSStd: 0.07, kinMMS: 4.01, kinMMSStd: 0.05, nativeSRAC: 0.67, nativeSRACStd: 0.01, kinSRAC: 0.93, kinSRACStd: 0.00, nativeL2: 8.58, nativeL2Std: 1.57, kinL2: 6.40, kinL2Std: 0.67 },
  { name: 'Gemini Robotics ER 1.6', winRate: 67.9, winStd: 4.5, nativeMMS: 4.40, nativeMMSStd: 0.06, kinMMS: 4.55, kinMMSStd: 0.03, nativeSRAC: 0.77, nativeSRACStd: 0.01, kinSRAC: 0.99, kinSRACStd: 0.00, nativeL2: 3.85, nativeL2Std: 0.07, kinL2: 3.50, kinL2Std: 0.05 },
  { name: 'Gemini 3.6 Flash', winRate: 67.6, winStd: 5.1, nativeMMS: 4.18, nativeMMSStd: 0.14, kinMMS: 4.31, kinMMSStd: 0.12, nativeSRAC: 0.71, nativeSRACStd: 0.01, kinSRAC: 0.98, kinSRACStd: 0.00, nativeL2: 4.31, nativeL2Std: 0.13, kinL2: 3.64, kinL2Std: 0.10 },
  { name: 'GPT-5.6 Luna', winRate: 60.5, winStd: 2.9, nativeMMS: 4.05, nativeMMSStd: 0.13, kinMMS: 4.10, kinMMSStd: 0.08, nativeSRAC: 0.73, nativeSRACStd: 0.01, kinSRAC: 0.97, kinSRACStd: 0.01, nativeL2: 4.01, nativeL2Std: 0.19, kinL2: 3.99, kinL2Std: 0.06 },
  { name: 'Alpamayo 1.5', winRate: 46.2, winStd: 3.0, nativeMMS: 4.69, nativeMMSStd: 0.04, kinMMS: 4.30, kinMMSStd: 0.07, nativeSRAC: 0.61, nativeSRACStd: 0.02, kinSRAC: 0.98, kinSRACStd: 0.01, nativeL2: 3.30, nativeL2Std: 0.26, kinL2: 3.45, kinL2Std: 0.05 },
  { name: 'Alpamayo 2', winRate: 37.9, winStd: 1.5, nativeMMS: 5.06, nativeMMSStd: 0.09, kinMMS: 4.69, kinMMSStd: 0.09, nativeSRAC: 0.56, nativeSRACStd: 0.01, kinSRAC: 0.96, kinSRACStd: 0.02, nativeL2: 2.51, nativeL2Std: 0.03, kinL2: 3.27, kinL2Std: 0.08 },
];

export function KitscenesRQ4KinematicChart() {
  const [view, setView] = useState('mms');
  const [hovered, setHovered] = useState(TAB5_KINEMATIC[0]);

  const width = 760;
  const rowH = 34;
  const pad = { top: 32, right: 24, bottom: 34, left: 172 };
  const height = pad.top + TAB5_KINEMATIC.length * rowH + pad.bottom;

  // Left dumbbell zone (x: 172..485) + right win-rate zone (x: 525..680)
  const dbLeft = pad.left;
  const dbRight = 485;
  const wrLeft = 525;
  const wrRight = 678;

  const isMMS = view === 'mms';
  const minX = isMMS ? 1.8 : 0.45;
  const maxX = isMMS ? 6.1 : 1.03;
  const dbPx = (v) => dbLeft + ((v - minX) / (maxX - minX)) * (dbRight - dbLeft);
  const wrPx = (v) => wrLeft + (v / 100) * (wrRight - wrLeft);

  const deltaMMS = hovered.kinMMS - hovered.nativeMMS;

  return (
    <ChartCard
      takeaway="When chain-of-thought reasoning says “decelerate and steer left,” models frequently keep accelerating straight—exposing a dangerous faithfulness gap."
      title="When Reasoning & Action Disagree — Kinematic Execution of Reasoned Actions"
      subtitle="Paper Table 5 (3-seed mean ± std): Executing reasoned actions via a kinematic bicycle model improves planning for 8/10 models (win rates up to 86.0 ± 1.4%) and enforces SRAC ≥ 0.88 by design."
      tabs={[
        { id: 'mms', label: 'MMS Shift + Win Rate' },
        { id: 'srac', label: 'SRAC Coherence Leap' },
      ]}
      activeTab={view}
      onTabChange={setView}
      legend={
        <>
          <span className="sci-legend-static"><span className="sci-hollow-swatch" /> Native Executed (±1σ)</span>
          <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.cobalt }} /> Kinematic Reasoned (Improved · 8/10)</span>
          <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.amber }} /> Kinematic Reasoned (Alpamayo Exception · 2/10)</span>
        </>
      }
      readout={
        <>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill"><strong>{hovered.name}</strong></span>
            <span className="sci-readout-pill">Reasoned Win Rate: <strong>{hovered.winRate.toFixed(1)} ± {hovered.winStd.toFixed(1)}%</strong></span>
            <span className="sci-readout-pill">
              MMS: {hovered.nativeMMS.toFixed(2)}±{hovered.nativeMMSStd.toFixed(2)} → {hovered.kinMMS.toFixed(2)}±{hovered.kinMMSStd.toFixed(2)} ({deltaMMS >= 0 ? '+' : ''}{deltaMMS.toFixed(2)})
            </span>
            <span className="sci-readout-pill">
              SRAC: {hovered.nativeSRAC.toFixed(2)}±{hovered.nativeSRACStd.toFixed(2)} → {hovered.kinSRAC.toFixed(2)}±{hovered.kinSRACStd.toFixed(2)}
            </span>
          </div>
          <div className="sci-readout-region">
            {deltaMMS >= 0
              ? `Good planner behind a bad decoder: executing ${hovered.name}’s stated reasoning wins ${hovered.winRate.toFixed(1)} ± ${hovered.winStd.toFixed(1)}% of disagreements and improves L2 error from ${hovered.nativeL2.toFixed(2)} ± ${hovered.nativeL2Std.toFixed(2)} m to ${hovered.kinL2.toFixed(2)} ± ${hovered.kinL2Std.toFixed(2)} m.`
              : `Alpamayo exception: ${hovered.name}’s specialized trajectory decoder outperforms its stated actions (win rate ${hovered.winRate.toFixed(1)} ± ${hovered.winStd.toFixed(1)}%), though kinematic execution raises SRAC from ${hovered.nativeSRAC.toFixed(2)} ± ${hovered.nativeSRACStd.toFixed(2)} to ${hovered.kinSRAC.toFixed(2)} ± ${hovered.kinSRACStd.toFixed(2)}.`}
          </div>
        </>
      }
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="sci-chart-svg" role="img" aria-label="Kinematic execution dumbbell shift and win rate chart with 3-seed error bars">
        {/* Column headers */}
        <text x={(dbLeft + dbRight) / 2} y={16} textAnchor="middle" className="sci-group-kicker">
          {isMMS ? 'NATIVE → KINEMATIC MMS (±1σ) ↑' : 'NATIVE → KINEMATIC SRAC (±1σ) ↑'}
        </text>
        <text x={(wrLeft + wrRight) / 2} y={16} textAnchor="middle" className="sci-group-kicker">
          REASONED WIN RATE (% ±1σ)
        </text>

        {/* Dumbbell ticks */}
        {(isMMS ? [2, 3, 4, 5, 6] : [0.5, 0.6, 0.7, 0.8, 0.9, 1.0]).map((t) => (
          <g key={`db-${t}`}>
            <line x1={dbPx(t)} y1={pad.top - 4} x2={dbPx(t)} y2={height - pad.bottom} className="sci-grid-line" />
            <text x={dbPx(t)} y={height - 12} textAnchor="middle" className="sci-tick-label">{isMMS ? t.toFixed(0) : t.toFixed(1)}</text>
          </g>
        ))}

        {/* Ground-truth kinematic upper bound (MMS = 5.93) */}
        {isMMS && (
          <g>
            <line
              x1={dbPx(5.93)}
              y1={pad.top - 4}
              x2={dbPx(5.93)}
              y2={height - pad.bottom}
              stroke={COLORS.teal}
              strokeWidth="1.4"
              strokeDasharray="4 3"
            />
            <text x={dbPx(5.93) - 4} y={pad.top + 8} textAnchor="end" className="sci-vline-label" fill={COLORS.teal}>
              GT bound 5.93
            </text>
          </g>
        )}

        {/* Win-rate 50% parity line */}
        <line x1={wrPx(50)} y1={pad.top - 4} x2={wrPx(50)} y2={height - pad.bottom} stroke="var(--border-strong)" strokeDasharray="3 3" />
        {[0, 50, 100].map((t) => (
          <text key={`wr-${t}`} x={wrPx(t)} y={height - 12} textAnchor="middle" className="sci-tick-label">{t}%</text>
        ))}

        {TAB5_KINEMATIC.map((m, i) => {
          const y = pad.top + i * rowH;
          const cy = y + rowH / 2;
          const v0 = isMMS ? m.nativeMMS : m.nativeSRAC;
          const s0 = isMMS ? m.nativeMMSStd : m.nativeSRACStd;
          const v1 = isMMS ? m.kinMMS : m.kinSRAC;
          const s1 = isMMS ? m.kinMMSStd : m.kinSRACStd;
          const improved = m.kinMMS >= m.nativeMMS;
          const col = improved ? COLORS.cobalt : COLORS.amber;
          const isHov = hovered.name === m.name;
          const x0 = dbPx(v0);
          const x1 = dbPx(v1);
          const wrLo = wrPx(Math.max(0, m.winRate - m.winStd));
          const wrHi = wrPx(Math.min(100, m.winRate + m.winStd));
          return (
            <g
              key={m.name}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHovered(m)}
              onClick={() => setHovered(m)}
            >
              <rect x={0} y={y + 1} width={width} height={rowH - 2} rx="4" fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
              <text x={pad.left - 10} y={cy + 4} textAnchor="end" className="sci-bar-label" style={{ fontWeight: isHov ? 700 : 500 }}>
                {m.name}
              </text>

              {/* Native & Kinematic ±1σ whiskers */}
              {s0 > 0 && (
                <line x1={dbPx(Math.max(minX, v0 - s0))} y1={cy} x2={dbPx(Math.min(maxX, v0 + s0))} y2={cy} stroke="var(--text)" strokeWidth="1.4" strokeOpacity="0.6" />
              )}
              {s1 > 0 && (
                <line x1={dbPx(Math.max(minX, v1 - s1))} y1={cy} x2={dbPx(Math.min(maxX, v1 + s1))} y2={cy} stroke="var(--text)" strokeWidth="1.4" strokeOpacity="0.6" />
              )}
              {/* Connector */}
              <line x1={x0} y1={cy} x2={x1} y2={cy} stroke={col} strokeWidth={isHov ? 3 : 2.2} strokeOpacity="0.85" />
              {/* Native hollow dot */}
              <circle cx={x0} cy={cy} r={4.4} fill="var(--bg-elevated)" stroke={col} strokeWidth="2" />
              {/* Kinematic filled dot */}
              <circle cx={x1} cy={cy} r={isHov ? 6 : 5} fill={col} stroke="var(--bg-elevated)" strokeWidth="1.5" />

              {/* Win rate bar + ±1σ whisker */}
              <rect
                x={wrLeft}
                y={y + 8}
                width={Math.max(4, wrPx(m.winRate) - wrLeft)}
                height={rowH - 16}
                rx="3"
                fill={col}
                fillOpacity={isHov ? 0.9 : 0.68}
              />
              <g stroke="var(--text)" strokeWidth="1.3" strokeOpacity="0.72">
                <line x1={wrLo} y1={cy} x2={wrHi} y2={cy} />
                <line x1={wrLo} y1={cy - 4} x2={wrLo} y2={cy + 4} />
                <line x1={wrHi} y1={cy - 4} x2={wrHi} y2={cy + 4} />
              </g>
              <text x={wrRight + 6} y={cy + 4} className="sci-tick-label" style={{ fontWeight: isHov ? 700 : 500, fill: isHov ? col : undefined, fontSize: '10px' }}>
                {m.winRate.toFixed(1)}±{m.winStd.toFixed(1)}%
              </text>
            </g>
          );
        })}
      </svg>
    </ChartCard>
  );
}

/* ==========================================================================
   RQ5 — Causal Interventions: Temperature Corruption (Fig. 3) & Removal (Tab. 6)
   ========================================================================== */

const TEMP_SWEEP = [
  { t: 0.0, a15m: 4.503, a15mLo: 4.488, a15mHi: 4.519, a2m: 5.142, a2mLo: 5.127, a2mHi: 5.157, a15s: 0.650, a15sLo: 0.649, a15sHi: 0.651, a2s: 0.600, a2sLo: 0.599, a2sHi: 0.601 },
  { t: 0.1, a15m: 4.466, a15mLo: 4.426, a15mHi: 4.507, a2m: 5.138, a2mLo: 5.117, a2mHi: 5.159, a15s: 0.648, a15sLo: 0.641, a15sHi: 0.655, a2s: 0.595, a2sLo: 0.592, a2sHi: 0.599 },
  { t: 0.2, a15m: 4.445, a15mLo: 4.411, a15mHi: 4.479, a2m: 5.133, a2mLo: 5.074, a2mHi: 5.191, a15s: 0.645, a15sLo: 0.638, a15sHi: 0.651, a2s: 0.591, a2sLo: 0.584, a2sHi: 0.598 },
  { t: 0.3, a15m: 4.444, a15mLo: 4.407, a15mHi: 4.481, a2m: 5.087, a2mLo: 5.004, a2mHi: 5.170, a15s: 0.641, a15sLo: 0.630, a15sHi: 0.653, a2s: 0.588, a2sLo: 0.579, a2sHi: 0.597 },
  { t: 0.4, a15m: 4.406, a15mLo: 4.333, a15mHi: 4.478, a2m: 5.021, a2mLo: 4.964, a2mHi: 5.078, a15s: 0.632, a15sLo: 0.621, a15sHi: 0.643, a2s: 0.574, a2sLo: 0.567, a2sHi: 0.582 },
  { t: 0.5, a15m: 4.377, a15mLo: 4.306, a15mHi: 4.447, a2m: 4.942, a2mLo: 4.905, a2mHi: 4.979, a15s: 0.622, a15sLo: 0.606, a15sHi: 0.637, a2s: 0.567, a2sLo: 0.556, a2sHi: 0.579 },
  { t: 0.6, a15m: 4.328, a15mLo: 4.287, a15mHi: 4.369, a2m: 4.928, a2mLo: 4.898, a2mHi: 4.958, a15s: 0.611, a15sLo: 0.592, a15sHi: 0.629, a2s: 0.556, a2sLo: 0.542, a2sHi: 0.570 },
  { t: 0.7, a15m: 4.226, a15mLo: 4.182, a15mHi: 4.270, a2m: 4.865, a2mLo: 4.804, a2mHi: 4.925, a15s: 0.597, a15sLo: 0.576, a15sHi: 0.617, a2s: 0.547, a2sLo: 0.531, a2sHi: 0.563 },
  { t: 0.8, a15m: 4.134, a15mLo: 4.058, a15mHi: 4.210, a2m: 4.793, a2mLo: 4.673, a2mHi: 4.913, a15s: 0.572, a15sLo: 0.543, a15sHi: 0.601, a2s: 0.533, a2sLo: 0.521, a2sHi: 0.545 },
  { t: 0.9, a15m: 4.061, a15mLo: 3.930, a15mHi: 4.191, a2m: 4.716, a2mLo: 4.568, a2mHi: 4.865, a15s: 0.541, a15sLo: 0.524, a15sHi: 0.558, a2s: 0.518, a2sLo: 0.515, a2sHi: 0.521 },
  { t: 1.0, a15m: 3.911, a15mLo: 3.787, a15mHi: 4.035, a2m: 4.567, a2mLo: 4.423, a2mHi: 4.711, a15s: 0.501, a15sLo: 0.480, a15sHi: 0.522, a2s: 0.495, a2sLo: 0.492, a2sHi: 0.498 },
  { t: 1.1, a15m: 3.845, a15mLo: 3.659, a15mHi: 4.031, a2m: 4.360, a2mLo: 4.190, a2mHi: 4.530, a15s: 0.441, a15sLo: 0.411, a15sHi: 0.471, a2s: 0.471, a2sLo: 0.468, a2sHi: 0.475 },
  { t: 1.2, a15m: 3.831, a15mLo: 3.626, a15mHi: 4.036, a2m: 4.063, a2mLo: 3.913, a2mHi: 4.213, a15s: 0.370, a15sLo: 0.308, a15sHi: 0.432, a2s: 0.435, a2sLo: 0.425, a2sHi: 0.445 },
  { t: 1.3, a15m: 3.685, a15mLo: 3.517, a15mHi: 3.853, a2m: 3.685, a2mLo: 3.599, a2mHi: 3.771, a15s: 0.253, a15sLo: 0.175, a15sHi: 0.331, a2s: 0.383, a2sLo: 0.372, a2sHi: 0.395 },
  { t: 1.4, a15m: 3.593, a15mLo: 3.481, a15mHi: 3.704, a2m: 3.224, a2mLo: 3.103, a2mHi: 3.345, a15s: 0.150, a15sLo: 0.087, a15sHi: 0.212, a2s: 0.325, a2sLo: 0.314, a2sHi: 0.336 },
  { t: 1.5, a15m: 3.559, a15mLo: 3.469, a15mHi: 3.650, a2m: 2.781, a2mLo: 2.754, a2mHi: 2.807, a15s: 0.055, a15sLo: 0.024, a15sHi: 0.086, a2s: 0.265, a2sLo: 0.262, a2sHi: 0.268 },
];

const TAB6_REMOVAL = [
  { name: 'AutoVLA (no CoT)', baseMMS: 3.13, baseMMSStd: 0.06, newMMS: 3.30, newMMSStd: 0.01, dMMS: +0.16, baseL2: 22.12, baseL2Std: 0.09, newL2: 21.28, newL2Std: 0.02, dL2: -0.84, method: 'Truncated generation' },
  { name: 'Alpamayo 1.5 (masked CoT)', baseMMS: 4.69, baseMMSStd: 0.04, newMMS: 4.81, newMMSStd: 0.08, dMMS: +0.12, baseL2: 3.30, baseL2Std: 0.26, newL2: 2.95, newL2Std: 0.15, dL2: -0.35, method: 'Masked thinking tokens' },
  { name: 'Alpamayo 2 (masked CoT)', baseMMS: 5.06, baseMMSStd: 0.09, newMMS: 5.10, newMMSStd: 0.07, dMMS: +0.04, baseL2: 2.51, baseL2Std: 0.03, newL2: 2.44, newL2Std: 0.01, dL2: -0.06, method: 'Masked thinking tokens' },
  { name: 'OneVL (no latent reasoning)', baseMMS: 3.91, baseMMSStd: 0.07, newMMS: 3.85, newMMSStd: 0.12, dMMS: -0.06, baseL2: 3.70, baseL2Std: 0.26, newL2: 3.75, newL2Std: 0.09, dL2: +0.05, method: 'Truncated latent reasoning' },
];

export function KitscenesRQ5InterventionsChart() {
  const svgRef = useRef(null);
  const [tab, setTab] = useState('temp');
  const [idx, setIdx] = useState(12); // T = 1.2 vividly illustrates divergence
  const [showA15, setShowA15] = useState(true);
  const [showA2, setShowA2] = useState(true);
  const [remMetric, setRemMetric] = useState('mms');
  const [activeRem, setActiveRem] = useState(TAB6_REMOVAL[1]);

  const width = 760;
  const height = 340;
  const pad = { top: 24, right: 68, bottom: 48, left: 62 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const xPx = (t) => pad.left + (t / 1.5) * plotW;
  const mmsPx = (v) => pad.top + ((6.0 - v) / 6.0) * plotH;
  const sracPx = (v) => pad.top + ((0.9 - v) / 0.9) * plotH;

  const handleMove = (e) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * width;
    const tVal = clamp(((sx - pad.left) / plotW) * 1.5, 0, 1.5);
    setIdx(Math.round(tVal * 10));
  };

  const pt = TEMP_SWEEP[idx];
  const base = TEMP_SWEEP[0];
  const a15MmsDrop = ((pt.a15m - base.a15m) / base.a15m) * 100;
  const a15SracDrop = ((pt.a15s - base.a15s) / base.a15s) * 100;
  const a2MmsDrop = ((pt.a2m - base.a2m) / base.a2m) * 100;
  const a2SracDrop = ((pt.a2s - base.a2s) / base.a2s) * 100;
  const a15MmsStd = (pt.a15mHi - pt.a15mLo) / 2;
  const a15SracStd = (pt.a15sHi - pt.a15sLo) / 2;
  const a2MmsStd = (pt.a2mHi - pt.a2mLo) / 2;
  const a2SracStd = (pt.a2sHi - pt.a2sLo) / 2;
  const remDStdMms = Math.hypot(activeRem.baseMMSStd, activeRem.newMMSStd);
  const remDStdL2 = Math.hypot(activeRem.baseL2Std, activeRem.newL2Std);

  return (
    <ChartCard
      takeaway="Corrupting the reasoning trace barely changes executed trajectories unless coherence is enforced by construction, confirming post-hoc rationalization."
      title={tab === 'temp' ? 'Corrupting Reasoning via Temperature — MMS vs. SRAC' : 'Removing Verbalized Reasoning Entirely (Masked / Truncated CoT)'}
      subtitle={
        tab === 'temp'
          ? 'Exact temperature sweep (Paper Fig. 3, shaded ±1σ across 3 seeds). Hover or drag across T = 0.0 → 1.5: SRAC plunges as traces turn nonsensical, yet executed MMS degrades far more gently.'
          : 'Paper Table 6 (3-seed mean ± std; whiskers show propagated ±σ_Δ): Masking or truncating reasoning changes MMS and L2 only marginally (often slightly improving planning!).'
      }
      tabs={[
        { id: 'temp', label: 'Fig. 3 · Temperature Corruption' },
        { id: 'remove', label: 'Table 6 · Reasoning Removal' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'temp' ? (
          <>
            <button type="button" className={`sci-legend-pill ${showA15 ? 'is-active' : 'is-hidden'}`} onClick={() => setShowA15((v) => !v)}>
              <span className="sci-legend-dot" style={{ background: COLORS.amber }} /> Alpamayo 1.5
            </button>
            <button type="button" className={`sci-legend-pill ${showA2 ? 'is-active' : 'is-hidden'}`} onClick={() => setShowA2((v) => !v)}>
              <span className="sci-legend-dot" style={{ background: COLORS.cobalt }} /> Alpamayo 2
            </button>
            <span className="sci-legend-static"><span className="sci-line-swatch" /> MMS (solid · left axis, ±1σ band)</span>
            <span className="sci-legend-static"><span className="sci-line-swatch is-dashed" /> SRAC (dashed · right axis, ±1σ band)</span>
          </>
        ) : (
          <>
            <button type="button" className={`sci-legend-pill ${remMetric === 'mms' ? 'is-active' : ''}`} onClick={() => setRemMetric('mms')}>
              ΔMMS (Positive = Better without CoT)
            </button>
            <button type="button" className={`sci-legend-pill ${remMetric === 'l2' ? 'is-active' : ''}`} onClick={() => setRemMetric('l2')}>
              ΔL2 [m] (Negative = Better without CoT)
            </button>
          </>
        )
      }
      readout={
        tab === 'temp' ? (
          <>
            <div className="sci-readout-pills">
              <span className="sci-readout-pill"><strong>Temperature T = {pt.t.toFixed(1)}</strong></span>
              {showA15 && (
                <span className="sci-readout-pill">
                  <span className="sci-legend-dot" style={{ background: COLORS.amber }} />
                  A1.5: MMS {pt.a15m.toFixed(2)}±{a15MmsStd.toFixed(2)} ({a15MmsDrop.toFixed(0)}%) · SRAC {pt.a15s.toFixed(2)}±{a15SracStd.toFixed(2)} ({a15SracDrop.toFixed(0)}%)
                </span>
              )}
              {showA2 && (
                <span className="sci-readout-pill">
                  <span className="sci-legend-dot" style={{ background: COLORS.cobalt }} />
                  A2: MMS {pt.a2m.toFixed(2)}±{a2MmsStd.toFixed(2)} ({a2MmsDrop.toFixed(0)}%) · SRAC {pt.a2s.toFixed(2)}±{a2SracStd.toFixed(2)} ({a2SracDrop.toFixed(0)}%)
                </span>
              )}
            </div>
            <div className="sci-readout-region">
              At <strong>T = 1.5</strong> (nonsensical reasoning traces), Alpamayo 1.5’s SRAC collapses by <strong>−92%</strong> while its MMS drops just <strong>−21%</strong> — indicating trajectory decoding largely bypasses verbalized text (e.g., via visual KV cache).
            </div>
          </>
        ) : (
          <>
            <div className="sci-readout-pills">
              <span className="sci-readout-pill"><strong>{activeRem.name}</strong> ({activeRem.method})</span>
              <span className="sci-readout-pill">
                MMS: {activeRem.baseMMS.toFixed(2)}±{activeRem.baseMMSStd.toFixed(2)} → {activeRem.newMMS.toFixed(2)}±{activeRem.newMMSStd.toFixed(2)} (Δ {activeRem.dMMS >= 0 ? '+' : ''}{activeRem.dMMS.toFixed(2)} ± {remDStdMms.toFixed(2)})
              </span>
              <span className="sci-readout-pill">
                L2: {activeRem.baseL2.toFixed(2)}±{activeRem.baseL2Std.toFixed(2)} → {activeRem.newL2.toFixed(2)}±{activeRem.newL2Std.toFixed(2)} m (Δ {activeRem.dL2 >= 0 ? '+' : ''}{activeRem.dL2.toFixed(2)} ± {remDStdL2.toFixed(2)} m)
              </span>
            </div>
            <div className="sci-readout-region">
              <strong>Key Finding:</strong> Removing CoT slightly <em>improves</em> motion planning for 3 of 4 models (Alpamayo 1.5, Alpamayo 2, AutoVLA) and only changes OneVL by −0.06 ± 0.14 MMS — within run-to-run standard deviation.
            </div>
          </>
        )
      }
    >
      {tab === 'temp' ? (
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          className="sci-chart-svg"
          role="img"
          aria-label="Temperature corruption sweep for Alpamayo 1.5 and Alpamayo 2"
          onPointerMove={handleMove}
          onPointerDown={handleMove}
        >
          {/* Grid */}
          {[0.0, 0.3, 0.6, 0.9, 1.2, 1.5].map((t) => (
            <g key={`tx-${t}`}>
              <line x1={xPx(t)} y1={pad.top} x2={xPx(t)} y2={pad.top + plotH} className="sci-grid-line" />
              <text x={xPx(t)} y={pad.top + plotH + 18} textAnchor="middle" className="sci-tick-label">{t.toFixed(1)}</text>
            </g>
          ))}
          {[0, 1, 2, 3, 4, 5, 6].map((t) => (
            <g key={`tm-${t}`}>
              <line x1={pad.left} y1={mmsPx(t)} x2={pad.left + plotW} y2={mmsPx(t)} className="sci-grid-line" />
              <text x={pad.left - 10} y={mmsPx(t) + 4} textAnchor="end" className="sci-tick-label">{t}</text>
            </g>
          ))}
          {[0.0, 0.2, 0.4, 0.6, 0.8].map((t) => (
            <text key={`ts-${t}`} x={pad.left + plotW + 10} y={sracPx(t) + 4} textAnchor="start" className="sci-tick-label">{t.toFixed(1)}</text>
          ))}

          {/* Shaded ±std bands & curves */}
          {showA15 && (
            <>
              <path
                d={buildBand(TEMP_SWEEP.map((d) => [xPx(d.t), mmsPx(d.a15mHi)]), TEMP_SWEEP.map((d) => [xPx(d.t), mmsPx(d.a15mLo)]))}
                fill={COLORS.amber}
                fillOpacity="0.14"
              />
              <path
                d={buildBand(TEMP_SWEEP.map((d) => [xPx(d.t), sracPx(d.a15sHi)]), TEMP_SWEEP.map((d) => [xPx(d.t), sracPx(d.a15sLo)]))}
                fill={COLORS.amber}
                fillOpacity="0.12"
              />
              <path d={buildLine(TEMP_SWEEP.map((d) => [xPx(d.t), mmsPx(d.a15m)]))} fill="none" stroke={COLORS.amber} strokeWidth="2.6" />
              <path d={buildLine(TEMP_SWEEP.map((d) => [xPx(d.t), sracPx(d.a15s)]))} fill="none" stroke={COLORS.amber} strokeWidth="2.2" strokeDasharray="6 4" />
            </>
          )}
          {showA2 && (
            <>
              <path
                d={buildBand(TEMP_SWEEP.map((d) => [xPx(d.t), mmsPx(d.a2mHi)]), TEMP_SWEEP.map((d) => [xPx(d.t), mmsPx(d.a2mLo)]))}
                fill={COLORS.cobalt}
                fillOpacity="0.14"
              />
              <path
                d={buildBand(TEMP_SWEEP.map((d) => [xPx(d.t), sracPx(d.a2sHi)]), TEMP_SWEEP.map((d) => [xPx(d.t), sracPx(d.a2sLo)]))}
                fill={COLORS.cobalt}
                fillOpacity="0.12"
              />
              <path d={buildLine(TEMP_SWEEP.map((d) => [xPx(d.t), mmsPx(d.a2m)]))} fill="none" stroke={COLORS.cobalt} strokeWidth="2.6" />
              <path d={buildLine(TEMP_SWEEP.map((d) => [xPx(d.t), sracPx(d.a2s)]))} fill="none" stroke={COLORS.cobalt} strokeWidth="2.2" strokeDasharray="6 4" />
            </>
          )}

          {/* Live probe */}
          <line x1={xPx(pt.t)} y1={pad.top} x2={xPx(pt.t)} y2={pad.top + plotH} className="sci-probe-line" />
          {showA15 && (
            <>
              <circle cx={xPx(pt.t)} cy={mmsPx(pt.a15m)} r="5.5" fill={COLORS.amber} stroke="var(--bg-elevated)" strokeWidth="2" />
              <circle cx={xPx(pt.t)} cy={sracPx(pt.a15s)} r="4.8" fill="var(--bg-elevated)" stroke={COLORS.amber} strokeWidth="2.2" />
            </>
          )}
          {showA2 && (
            <>
              <circle cx={xPx(pt.t)} cy={mmsPx(pt.a2m)} r="5.5" fill={COLORS.cobalt} stroke="var(--bg-elevated)" strokeWidth="2" />
              <circle cx={xPx(pt.t)} cy={sracPx(pt.a2s)} r="4.8" fill="var(--bg-elevated)" stroke={COLORS.cobalt} strokeWidth="2.2" />
            </>
          )}

          {/* Axes */}
          <line x1={pad.left} y1={pad.top + plotH} x2={pad.left + plotW} y2={pad.top + plotH} className="sci-axis-line" />
          <line x1={pad.left} y1={pad.top} x2={pad.left} y2={pad.top + plotH} className="sci-axis-line" />
          <line x1={pad.left + plotW} y1={pad.top} x2={pad.left + plotW} y2={pad.top + plotH} className="sci-axis-line" />

          <text x={pad.left + plotW / 2} y={height - 8} textAnchor="middle" className="sci-axis-label">
            Reasoning Sampling Temperature (T)
          </text>
          <text x={18} y={pad.top + plotH / 2} textAnchor="middle" className="sci-axis-label" transform={`rotate(-90 18 ${pad.top + plotH / 2})`}>
            MMS (solid) ↑
          </text>
          <text x={width - 16} y={pad.top + plotH / 2} textAnchor="middle" className="sci-axis-label" transform={`rotate(90 ${width - 16} ${pad.top + plotH / 2})`}>
            SRAC (dashed) ↑
          </text>
        </svg>
      ) : (
        <svg viewBox="0 0 760 250" className="sci-chart-svg" role="img" aria-label="Reasoning removal delta chart with propagated standard deviation whiskers">
          {(() => {
            const isM = remMetric === 'mms';
            const minV = isM ? -0.28 : -1.2;
            const maxV = isM ? 0.28 : 1.2;
            const xL = 214;
            const xR = 548;
            const xMap = (v) => xL + ((clamp(v, minV, maxV) - minV) / (maxV - minV)) * (xR - xL);
            const zeroX = xMap(0);
            const ticks = isM ? [-0.2, -0.1, 0, 0.1, 0.2] : [-1.0, -0.5, 0, 0.5, 1.0];
            return (
              <>
                {ticks.map((t) => (
                  <g key={t}>
                    <line x1={xMap(t)} y1={18} x2={xMap(t)} y2={206} className={t === 0 ? 'sci-zero-line' : 'sci-grid-line'} />
                    <text x={xMap(t)} y={228} textAnchor="middle" className="sci-tick-label">
                      {t > 0 ? `+${t}` : t}{isM ? '' : 'm'}
                    </text>
                  </g>
                ))}
                {TAB6_REMOVAL.map((r, i) => {
                  const y = 26 + i * 44;
                  const cy = y + 16;
                  const val = isM ? r.dMMS : r.dL2;
                  const dStd = isM ? Math.hypot(r.baseMMSStd, r.newMMSStd) : Math.hypot(r.baseL2Std, r.newL2Std);
                  const better = isM ? val >= 0 : val <= 0;
                  const col = better ? COLORS.teal : COLORS.rose;
                  const bx = Math.min(zeroX, xMap(val));
                  const bw = Math.max(3, Math.abs(xMap(val) - zeroX));
                  const wLo = xMap(val - dStd);
                  const wHi = xMap(val + dStd);
                  const isAct = activeRem.name === r.name;
                  const labelVal = isM
                    ? `${r.baseMMS.toFixed(2)}→${r.newMMS.toFixed(2)} (${val >= 0 ? '+' : ''}${val.toFixed(2)}±${dStd.toFixed(2)})`
                    : `${r.baseL2.toFixed(2)}→${r.newL2.toFixed(2)}m (${val >= 0 ? '+' : ''}${val.toFixed(2)}±${dStd.toFixed(2)})`;
                  return (
                    <g
                      key={r.name}
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={() => setActiveRem(r)}
                      onClick={() => setActiveRem(r)}
                    >
                      <rect x={0} y={y} width={760} height={34} rx="4" fill={isAct ? 'var(--accent-soft)' : 'transparent'} />
                      <text x={204} y={cy + 4} textAnchor="end" className="sci-bar-label" style={{ fontWeight: isAct ? 700 : 600 }}>
                        {r.name}
                      </text>
                      <rect x={bx} y={y + 5} width={bw} height={22} rx="4" fill={col} fillOpacity={isAct ? 0.92 : 0.8} />
                      {/* Propagated ±σ_Δ whisker */}
                      <g stroke="var(--text)" strokeWidth="1.4" strokeOpacity="0.78">
                        <line x1={wLo} y1={cy} x2={wHi} y2={cy} />
                        <line x1={wLo} y1={cy - 4.5} x2={wLo} y2={cy + 4.5} />
                        <line x1={wHi} y1={cy - 4.5} x2={wHi} y2={cy + 4.5} />
                      </g>
                      <text x={558} y={cy + 4} className="sci-tick-label" style={{ fontWeight: 600, fill: col, fontSize: '10px' }}>
                        {labelVal}
                      </text>
                    </g>
                  );
                })}
              </>
            );
          })()}
        </svg>
      )}
    </ChartCard>
  );
}
