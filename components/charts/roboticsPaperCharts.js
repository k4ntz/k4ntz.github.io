'use client';

import React, { useState } from 'react';

/* ==========================================================================
   Interactive Figures for Robotics Paper Summaries:
   1. SAC-X: Scheduled Auxiliary Control (Riedmiller et al., ICML 2018)
   2. Semantic & Geometric Robotic Grasping (Antanas et al., AURO 2018)
   ========================================================================== */

const PAL = {
  cobalt: '#2563eb',
  teal: '#0d9488',
  emerald: '#059669',
  amber: '#d97706',
  orange: '#ea580c',
  crimson: '#dc2626',
  violet: '#7c3aed',
  slate: '#64748b',
};

function RoboticsChartCard({ title, subtitle, takeaway, tabs, activeTab, onTabChange, children, readout }) {
  return (
    <figure className="sci-chart-card">
      <div className="sci-chart-header">
        <div className="sci-chart-title-row">
          <div>
            <figcaption className="sci-chart-title">{title}</figcaption>
            {subtitle && <p className="sci-chart-subtitle">{subtitle}</p>}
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
      </div>
      <div className="sci-chart-body">
        {takeaway && (
          <div className="sci-chart-takeaway">
            <span className="sci-chart-takeaway-label">Takeaway</span>
            <span>{takeaway}</span>
          </div>
        )}
        {children}
      </div>
      {readout && <div className="sci-chart-readout">{readout}</div>}
    </figure>
  );
}

/* ==========================================================================
   1. SAC-X Interactive Scheduler & Shared Replay Explorer
   ========================================================================== */

const SACX_SKILLS = {
  main: {
    id: 'main',
    short: 'Main Task',
    label: 'Place Book in Box (Main M)',
    color: PAL.slate,
    sensor: 'Sparse binary goal: d(s, s_g) ≤ ε → r_M = 1, else 0',
    desc: 'Without prior skills, random torque exploration almost never stumbles across the complete multi-step sequence, leaving r_M = 0 throughout the episode.',
  },
  touch: {
    id: 'touch',
    short: 'Touch',
    label: 'A₁: Activate Touch Sensor',
    color: PAL.cobalt,
    sensor: 'Fingertip tactile force > τ → r_A1 = 1',
    desc: 'Easy-to-discover proprioceptive trigger that draws the robot gripper straight onto nearby objects on the table.',
  },
  grasp: {
    id: 'grasp',
    short: 'Grasp',
    label: 'A₂: Close Fingers on Object',
    color: PAL.violet,
    sensor: 'Opposing fingertip touch + finger angle → r_A2 = 1',
    desc: 'Starts reliably from states visited by Touch, closing the gripper around the book.',
  },
  lift: {
    id: 'lift',
    short: 'Lift',
    label: 'A₃: Lift Object Off Table',
    color: PAL.teal,
    sensor: 'Object z-height > h_table + Δz → r_A3 = 1',
    desc: 'Elevates the grasped book above the table surface—an essential stepping stone toward placing it inside the box.',
  },
  move: {
    id: 'move',
    short: 'Move',
    label: 'A₄: Move Object in Camera View',
    color: PAL.amber,
    sensor: 'Visual object displacement Δx > δ → r_A4 = 1',
    desc: 'Encourages broad workspace manipulation so every intention learns to act across diverse object poses.',
  },
  openBox: {
    id: 'openBox',
    short: 'Open Box',
    label: 'A₅: Open Box Lid',
    color: PAL.orange,
    sensor: 'Box hinge angle > 45° → r_A5 = 1',
    desc: 'Clears physical access to the container before attempting the final placement skill.',
  },
  place: {
    id: 'place',
    short: 'Place (M)',
    label: 'M: Place Book Inside Box',
    color: PAL.emerald,
    sensor: 'Book inside open box → sparse external reward r_M = +1!',
    desc: 'Because previous intentions left the box open and the book lifted right over the opening, the main intention triggers the sparse external reward cleanly.',
  },
};

const SACX_MODES = {
  extrinsic: {
    id: 'extrinsic',
    label: 'Pure Extrinsic RL',
    slots: ['main', 'main', 'main', 'main', 'main', 'main'],
    auxHits: [0, 0, 0, 0, 0, 0],
    mainHit: false,
    verdict: 'Zero learning signal (R_M = 0.0) — agent stalls in sparse-reward plateau.',
    verdictColor: PAL.crimson,
  },
  sacu: {
    id: 'sacu',
    label: 'SAC-U (Uniform Scheduler)',
    slots: ['move', 'touch', 'openBox', 'touch', 'lift', 'place'],
    auxHits: [1, 1, 1, 1, 1, 0],
    mainHit: false,
    verdict: 'Random switching creates rich exploration & populates the shared buffer; occasionally reaches r_M = 1.',
    verdictColor: PAL.amber,
  },
  sacq: {
    id: 'sacq',
    label: 'SAC-Q (Learned Scheduler)',
    slots: ['openBox', 'touch', 'grasp', 'lift', 'move', 'place'],
    auxHits: [1, 1, 1, 1, 1, 1],
    mainHit: true,
    verdict: 'Boltzmann meta-scheduler chains compatible intentions → reliably triggers sparse main reward r_M = +1!',
    verdictColor: PAL.emerald,
  },
};

export function SacxSchedulerChart() {
  const [modeId, setModeId] = useState('sacq');
  const [activeSlot, setActiveSlot] = useState(5);

  const mode = SACX_MODES[modeId];
  const slotSkill = SACX_SKILLS[mode.slots[activeSlot]];

  const W = 820;
  const H = 276;
  const slotW = 118;
  const gap = 10;
  const startX = 30;

  return (
    <RoboticsChartCard
      title="Interactive Explorer · How Scheduled Auxiliary Control (SAC-X) Chains Play into Sparse Goals"
      subtitle="Switch between Pure Extrinsic RL, SAC-U (uniform random), and SAC-Q (learned scheduler), and click any ξ-step episode slot to inspect its sensor reward and replay sharing."
      takeaway="Scheduling simple, sensor-grounded auxiliary intentions within each episode builds stepping-stone states in a single shared replay buffer—unlocking sparse manipulation tasks from scratch."
      tabs={[
        { id: 'extrinsic', label: 'Pure Extrinsic RL' },
        { id: 'sacu', label: 'SAC-U (Uniform)' },
        { id: 'sacq', label: 'SAC-Q (Learned)' },
      ]}
      activeTab={modeId}
      onTabChange={setModeId}
      readout={
        <span>
          <strong>
            Slot h = {activeSlot + 1} ({slotSkill.label}):
          </strong>{' '}
          {slotSkill.sensor}. {slotSkill.desc}
        </span>
      }
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
        role="img"
        aria-label="Scheduled Auxiliary Control episode timeline showing intention switching, sensor rewards, and shared off-policy replay buffer"
      >
        <rect x="0" y="0" width={W} height={H} rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />

        <text x={startX} y="24" fontSize="10.2" fontWeight="700" fill="var(--text-muted)" letterSpacing="0.06em">
          EPISODE TIMELINE (6 SCHEDULER DECISIONS · EACH INTENTION RUNS FOR ξ TIMESTEPS)
        </text>

        {/* 6 horizon slots */}
        {mode.slots.map((skId, idx) => {
          const sk = SACX_SKILLS[skId];
          const x = startX + idx * (slotW + gap);
          const isAct = idx === activeSlot;
          const gotReward = mode.auxHits[idx] === 1;
          return (
            <g
              key={idx}
              style={{ cursor: 'pointer' }}
              onClick={() => setActiveSlot(idx)}
              onMouseEnter={() => setActiveSlot(idx)}
            >
              <rect
                x={x}
                y="38"
                width={slotW}
                height="68"
                rx="4"
                fill={sk.color}
                fillOpacity={isAct ? 0.2 : 0.1}
                stroke={sk.color}
                strokeWidth={isAct ? '2.2' : '1.3'}
              />
              <text x={x + 8} y="54" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                h = {idx + 1}
              </text>
              <text
                x={x + slotW - 8}
                y="54"
                textAnchor="end"
                fontSize="9.2"
                fontWeight="800"
                fontFamily="var(--font-mono)"
                fill={gotReward ? sk.color : 'var(--text-muted)'}
              >
                {skId === 'place' && mode.mainHit ? (
                  <>
                    <tspan fontStyle="italic">r</tspan>
                    <tspan baselineShift="sub" fontSize="6.8">M</tspan>=+1
                  </>
                ) : gotReward ? (
                  '+1'
                ) : (
                  '0'
                )}
              </text>
              <text x={x + slotW / 2} y="76" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={sk.color}>
                {sk.short}
              </text>
              <text x={x + slotW / 2} y="94" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                {skId === 'main' ? 'Random flail' : skId === 'place' ? (mode.mainHit ? 'Goal reached!' : 'Box not ready') : 'Dense aux skill'}
              </text>

              {/* Connector arrow between consecutive slots */}
              {idx < 5 && (
                <path
                  d={`M ${x + slotW + 2} 72 L ${x + slotW + gap - 2} 72`}
                  stroke="var(--text-muted)"
                  strokeWidth="1.6"
                />
              )}

              {/* Downward feed arrow into shared replay buffer */}
              <line
                x1={x + slotW / 2}
                y1="106"
                x2={x + slotW / 2}
                y2="136"
                stroke={sk.color}
                strokeWidth={isAct ? '2' : '1.2'}
                strokeDasharray="3 3"
              />
            </g>
          );
        })}

        {/* Shared Off-Policy Replay Buffer Bar */}
        <rect x={startX} y="138" width={W - 60} height="48" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <text x={startX + 14} y="158" fontSize="10.5" fontWeight="800" fill="var(--text)" letterSpacing="0.03em">
          SHARED OFF-POLICY REPLAY BUFFER <tspan fontStyle="italic">B</tspan>  —  Vectorized Transitions (
          <tspan fontStyle="italic">s</tspan>, <tspan fontStyle="italic">a</tspan>, [<tspan fontStyle="italic">r</tspan>
          <tspan baselineShift="sub" fontSize="7.5">A₁</tspan>, …, <tspan fontStyle="italic">r</tspan>
          <tspan baselineShift="sub" fontSize="7.5">Aₖ</tspan>, <tspan fontStyle="italic">r</tspan>
          <tspan baselineShift="sub" fontSize="7.5">M</tspan>])
        </text>
        <text x={startX + 14} y="175" fontSize="9.6" fill="var(--text-muted)">
          {modeId === 'extrinsic' ? (
            <>
              Buffer contains only <tspan fontStyle="italic">r</tspan>
              <tspan baselineShift="sub" fontSize="7">M</tspan> = 0 transitions — critic{' '}
              <tspan fontStyle="italic">Q</tspan>
              <tspan baselineShift="sub" fontSize="7">M</tspan> has no gradient to improve the policy.
            </>
          ) : (
            <>
              Every trajectory collected under intention <tspan fontStyle="italic">B</tspan> trains ALL intentions{' '}
              <tspan fontStyle="italic">T</tspan> ∈ <tspan fontStyle="italic">A</tspan> ∪ &#123;
              <tspan fontStyle="italic">M</tspan>&#125;, making skills compatible across switch boundaries.
            </>
          )}
        </text>

        {/* Bottom outcome verdict strip */}
        <rect
          x={startX}
          y="202"
          width={W - 60}
          height="54"
          rx="4"
          fill={mode.mainHit ? 'rgba(5,150,105,0.11)' : modeId === 'sacu' ? 'rgba(217,119,6,0.1)' : 'rgba(220,38,38,0.09)'}
          stroke={mode.verdictColor}
          strokeWidth="1.6"
        />
        <text x={startX + 16} y="224" fontSize="11.5" fontWeight="800" fill={mode.verdictColor}>
          {mode.label}:{' '}
          {mode.mainHit ? (
            <>
              SPARSE GOAL SOLVED (<tspan fontStyle="italic">r</tspan>
              <tspan baselineShift="sub" fontSize="8">M</tspan> = +1) ✓
            </>
          ) : modeId === 'sacu' ? (
            'CURRICULUM EMERGES VIA PLAY'
          ) : (
            'STALLED AT ZERO REWARD ✗'
          )}
        </text>
        <text x={startX + 16} y="243" fontSize="10" fill="var(--text-muted)">
          {mode.verdict}
        </text>
      </svg>
    </RoboticsChartCard>
  );
}

/* ==========================================================================
   2. Semantic & Geometric Robotic Grasping Interactive Explorer
   ========================================================================== */

const GRASP_OBJECTS = {
  cup: {
    name: 'Cup / Mug',
    visualPrior: [
      { cls: 'Cup', p: 0.56 },
      { cls: 'Can', p: 0.35 },
      { cls: 'Pan', p: 0.05 },
    ],
    observedPart: 'handle(obj) ✓ → Cans lack handles!',
    plmPosterior: [
      { cls: 'Cup', p: 0.98 },
      { cls: 'Pan', p: 0.02 },
      { cls: 'Can', p: 0.0 },
    ],
    parts: [
      { id: 'handle', label: 'Handle', x: 174, y: 112, w: 34, h: 52 },
      { id: 'body', label: 'Middle / Body', x: 90, y: 108, w: 80, h: 66 },
      { id: 'usable', label: 'Top / Rim', x: 88, y: 84, w: 84, h: 22 },
    ],
    tasks: {
      use: {
        label: 'Pour Liquid',
        scores: { handle: 0.91, body: 0.08, usable: 0.01 },
        winner: 'handle',
        note: 'Pouring requires tilting safely without occluding the open rim or touching hot liquid—PLM strongly selects the handle.',
      },
      handover: {
        label: 'Hand-Over',
        scores: { handle: 0.14, body: 0.81, usable: 0.05 },
        winner: 'body',
        note: 'When handing a cup to a human, grasping the cylindrical body leaves the handle free for the recipient.',
      },
      pickplace: {
        label: 'Pick & Place (Empty)',
        scores: { handle: 0.44, body: 0.36, usable: 0.2 },
        winner: 'handle',
        note: 'For an empty cup, multiple stable pre-grasps are feasible (handle or top rim), with handle slightly preferred for upright stability.',
      },
    },
  },
  knife: {
    name: 'Kitchen Knife',
    visualPrior: [
      { cls: 'Knife', p: 0.62 },
      { cls: 'Screwdriver', p: 0.28 },
      { cls: 'Hammer', p: 0.1 },
    ],
    observedPart: 'flat_blade(obj) ∧ handle(obj) ✓',
    plmPosterior: [
      { cls: 'Knife', p: 0.95 },
      { cls: 'Screwdriver', p: 0.04 },
      { cls: 'Hammer', p: 0.01 },
    ],
    parts: [
      { id: 'handle', label: 'Handle', x: 56, y: 126, w: 68, h: 24 },
      { id: 'body', label: 'Spine / Bolster', x: 126, y: 122, w: 32, h: 28 },
      { id: 'usable', label: 'Sharp Blade', x: 160, y: 120, w: 72, h: 30 },
    ],
    tasks: {
      use: {
        label: 'Cut / Slice',
        scores: { handle: 0.96, body: 0.04, usable: 0.0 },
        winner: 'handle',
        note: 'Active tool use requires firm control of the handle while keeping the usable cutting blade completely free.',
      },
      handover: {
        label: 'Hand-Over Safely',
        scores: { handle: 0.06, body: 0.86, usable: 0.08 },
        winner: 'body',
        note: 'Safe human hand-over flips the pre-grasp: pinch the dull spine/bolster so the human receives the handle rather than the blade.',
      },
      pickplace: {
        label: 'Clear Table',
        scores: { handle: 0.78, body: 0.2, usable: 0.02 },
        winner: 'handle',
        note: 'Clearing clutter favors the stable handle while avoiding the sharp blade edge.',
      },
    },
  },
  hammer: {
    name: 'Hammer',
    visualPrior: [
      { cls: 'Hammer', p: 0.58 },
      { cls: 'Pan', p: 0.22 },
      { cls: 'Screwdriver', p: 0.2 },
    ],
    observedPart: 'heavy_head(obj) ∧ long_handle(obj) ✓',
    plmPosterior: [
      { cls: 'Hammer', p: 0.96 },
      { cls: 'Pan', p: 0.03 },
      { cls: 'Screwdriver', p: 0.01 },
    ],
    parts: [
      { id: 'handle', label: 'Handle', x: 56, y: 128, w: 112, h: 20 },
      { id: 'body', label: 'Neck / Center', x: 168, y: 124, w: 22, h: 28 },
      { id: 'usable', label: 'Hammer Head', x: 190, y: 100, w: 38, h: 74 },
    ],
    tasks: {
      use: {
        label: 'Hammer / Strike',
        scores: { handle: 0.94, body: 0.05, usable: 0.01 },
        winner: 'handle',
        note: 'Task ontology mandates grasping the handle for leverage while leaving the heavy striking head unobstructed.',
      },
      handover: {
        label: 'Hand-Over',
        scores: { handle: 0.12, body: 0.34, usable: 0.54 },
        winner: 'usable',
        note: 'Grasping near the heavy head stabilizes the center of mass and presents the ergonomic handle directly to the human.',
      },
      pickplace: {
        label: 'Pick & Place',
        scores: { handle: 0.42, body: 0.46, usable: 0.12 },
        winner: 'body',
        note: 'Near-CoM neck grasp minimizes torque on the two-finger Schunk WSG gripper during transport.',
      },
    },
  },
};

export function GraspSemanticExplorer() {
  const [objId, setObjId] = useState('knife');
  const [taskId, setTaskId] = useState('handover');

  const obj = GRASP_OBJECTS[objId];
  const task = obj.tasks[taskId];
  const winnerPart = obj.parts.find((p) => p.id === task.winner) || obj.parts[0];

  return (
    <RoboticsChartCard
      title="Interactive Explorer · Task-Dependent Semantic & Geometric Pre-Grasp Selection"
      subtitle="Select an object and downstream manipulation task to see how the Probabilistic Logic Module (PLM) refines noisy visual priors and shifts the target semantic part for the low-level gripper."
      takeaway="Visual geometry alone cannot tell a robot where to grasp—switching from Use to Hand-Over flips the optimal grasp from Handle to Spine/Body without retraining the low-level gripper."
      readout={
        <span>
          <strong>
            {obj.name} · {task.label}:
          </strong>{' '}
          PLM selects <strong>{winnerPart.label}</strong> (P = {(task.scores[winnerPart.id] * 100).toFixed(0)}%).{' '}
          {task.note}
        </span>
      }
    >
      {/* Object + Task selector row */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.55rem', marginBottom: '0.7rem' }}>
        <div className="jax-scale-toggle" role="group" aria-label="Select object">
          {Object.entries(GRASP_OBJECTS).map(([id, item]) => (
            <button
              key={id}
              type="button"
              className={`jax-scale-btn ${objId === id ? 'is-active' : ''}`}
              onClick={() => setObjId(id)}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="jax-scale-toggle" role="group" aria-label="Select manipulation task">
          {[
            { id: 'use', label: 'Task: Use / Pour' },
            { id: 'handover', label: 'Task: Hand-Over' },
            { id: 'pickplace', label: 'Task: Pick & Place' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              className={`jax-scale-btn ${taskId === t.id ? 'is-active' : ''}`}
              onClick={() => setTaskId(t.id)}
              style={taskId === t.id ? { background: PAL.teal, borderColor: PAL.teal, color: '#ffffff' } : undefined}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 820 256"
        style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
        role="img"
        aria-label="Interactive semantic and geometric grasping pipeline showing part segmentation, PLM belief update, and task-conditioned pre-grasp probabilities"
      >
        <rect x="0" y="0" width="820" height="256" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />

        {/* Panel 1: 3D Shape Completion & Semantic Parts */}
        <text x="18" y="24" fontSize="10" fontWeight="700" fill="var(--text-muted)" letterSpacing="0.05em">
          1. 3D SHAPE COMPLETION &amp; PARTS
        </text>
        <rect x="18" y="34" width="244" height="204" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />

        {/* Table plane */}
        <line x1="34" y1="196" x2="246" y2="196" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="140" y="212" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
          Planar supporting table (PCA symmetry frame)
        </text>

        {/* Semantic object part bounding boxes + mini part labels */}
        {obj.parts.map((pt) => {
          const isWin = pt.id === task.winner;
          const col = isWin ? PAL.teal : PAL.slate;
          const shortLbl = pt.label.split(' ')[0];
          return (
            <g key={pt.id}>
              <rect
                x={pt.x}
                y={pt.y}
                width={pt.w}
                height={pt.h}
                rx="3"
                fill={col}
                fillOpacity={isWin ? 0.24 : 0.1}
                stroke={col}
                strokeWidth={isWin ? '2.4' : '1.3'}
                strokeDasharray={isWin ? 'none' : '4 3'}
              />
              <text
                x={pt.x + pt.w / 2}
                y={pt.y + pt.h / 2 + 3.5}
                textAnchor="middle"
                fontSize="8.2"
                fontWeight={isWin ? '800' : '600'}
                fill={isWin ? PAL.teal : 'var(--text-muted)'}
              >
                {shortLbl}
              </text>
              {isWin && (
                <g>
                  {/* Gripper approach indicator above winning semantic part */}
                  <line
                    x1={pt.x + pt.w / 2}
                    y1={pt.y - 26}
                    x2={pt.x + pt.w / 2}
                    y2={pt.y - 5}
                    stroke={PAL.teal}
                    strokeWidth="2.4"
                  />
                  <polygon
                    points={`${pt.x + pt.w / 2 - 5},${pt.y - 11} ${pt.x + pt.w / 2 + 5},${pt.y - 11} ${pt.x + pt.w / 2},${pt.y - 2}`}
                    fill={PAL.teal}
                  />
                  <text
                    x={pt.x + pt.w / 2}
                    y={pt.y - 32}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontWeight="800"
                    fill={PAL.teal}
                  >
                    PRE-GRASP ✓
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Compact part legend inside Panel 1 */}
        <text x="140" y="230" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={PAL.teal}>
          Selected Part: {winnerPart.label}
        </text>

        {/* Panel 2: Visual Prior -> PLM Posterior */}
        <text x="282" y="24" fontSize="10" fontWeight="700" fill="var(--text-muted)" letterSpacing="0.05em">
          2. PROBABILISTIC LOGIC BELIEF UPDATE
        </text>
        <rect x="282" y="34" width="246" height="204" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />

        <text x="296" y="54" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
          Visual 3D Graph-Kernel Prior:
        </text>
        {obj.visualPrior.map((row, idx) => {
          const y = 64 + idx * 18;
          return (
            <g key={row.cls}>
              <text x="296" y={y + 10} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
                {row.cls}
              </text>
              <rect x="378" y={y + 2} width={Math.max(4, row.p * 96)} height="9" rx="2" fill={PAL.cobalt} fillOpacity="0.65" />
              <text x={384 + row.p * 96} y={y + 10} fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {(row.p * 100).toFixed(0)}%
              </text>
            </g>
          );
        })}

        {/* Symbolic constraint pill */}
        <rect x="296" y="124" width="218" height="26" rx="3" fill="rgba(37,99,235,0.09)" stroke="var(--accent-border)" />
        <text x="405" y="140" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          {obj.observedPart}
        </text>

        <text x="296" y="169" fontSize="9.5" fontWeight="700" fill={PAL.teal}>
          PLM Refined Category Posterior:
        </text>
        {obj.plmPosterior.map((row, idx) => {
          const y = 179 + idx * 17;
          return (
            <g key={row.cls}>
              <text x="296" y={y + 9} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
                {row.cls}
              </text>
              <rect x="378" y={y + 1} width={Math.max(2, row.p * 96)} height="9" rx="2" fill={PAL.teal} />
              <text x={384 + row.p * 96} y={y + 9} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={PAL.teal}>
                {(row.p * 100).toFixed(0)}%
              </text>
            </g>
          );
        })}

        {/* Panel 3: Task Affordance Pre-Grasp Ranking */}
        <text x="548" y="24" fontSize="10" fontWeight="700" fill="var(--text-muted)" letterSpacing="0.05em">
          3. PRE-GRASP PART AFFORDANCE
        </text>
        <rect x="548" y="34" width="254" height="204" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="562" y="56" fontSize="10.2" fontWeight="800" fill="var(--text)">
          Task: {task.label}
        </text>
        <text x="562" y="72" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          P(grasp_part | {obj.name.toLowerCase()}, {taskId})
        </text>

        {obj.parts.map((pt, idx) => {
          const p = task.scores[pt.id];
          const isWin = pt.id === task.winner;
          const y = 94 + idx * 44;
          return (
            <g key={pt.id}>
              <text x="562" y={y} fontSize="10.5" fontWeight={isWin ? '800' : '600'} fill={isWin ? PAL.teal : 'var(--text)'}>
                {pt.label} {isWin ? '★' : ''}
              </text>
              <text x="788" y={y} textAnchor="end" fontSize="10.5" fontWeight="800" fontFamily="var(--font-mono)" fill={isWin ? PAL.teal : 'var(--text-muted)'}>
                {(p * 100).toFixed(0)}%
              </text>
              <rect x="562" y={y + 7} width="226" height="12" rx="2" fill="var(--bg-elevated)" stroke="var(--border)" />
              <rect
                x="562"
                y={y + 7}
                width={Math.max(3, p * 226)}
                height="12"
                rx="2"
                fill={isWin ? PAL.teal : PAL.slate}
                fillOpacity={isWin ? 0.9 : 0.4}
              />
            </g>
          );
        })}
      </svg>
    </RoboticsChartCard>
  );
}
