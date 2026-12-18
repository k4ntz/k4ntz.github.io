'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import AtariScenePlayer, { DEFAULT_HEATMAP_COLORS } from '@/components/charts/AtariScenePlayer';

/* ==========================================================================
   SCoBots — Reusable Interactive Scientific Figures
   Exact data extracted from Delfosse et al. (NeurIPS 2024), arXiv:2401.05821v4.
   Zero external dependencies; fully responsive SVG + Swiss Editorial tokens.
   ========================================================================== */

const COLORS = {
  cobalt: '#2563eb',
  sky: '#0284c7',
  teal: '#0d9488',
  amber: '#d97706',
  orange: '#ea580c',
  violet: '#7c3aed',
  rose: '#e11d48',
  slate: '#64748b',
};

function ChartCard({ title, subtitle, takeaway, tabs, activeTab, onTabChange, legend, children, readout }) {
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
    </figure>
  );
}

/* ==========================================================================
   FIGURE 1 — Real JAXAtari Dual-Pane Misalignment Explorer (Training vs LazyEnemy)
   Switch between a real trained pixel-CNN PPO agent (with overlapping 3-object
   perturbation heatmaps) and an aligned SCoBots Decision Tree (with live
   root-to-leaf concept tracing and pruned Enemy paddle).
   ========================================================================== */

const OBJ_ORDER = ['enemy', 'ball', 'player'];

const OBJ_META = {
  enemy: { label: 'Enemy', color: '#ea580c', dot: '#f97316' },
  ball: { label: 'Ball', color: '#0284c7', dot: '#38bdf8' },
  player: { label: 'Player', color: '#059669', dot: '#10b981' },
};

function shortFeatName(feat) {
  if (!feat) return '';
  return feat
    .replace('dist(Player, Ball).y', 'Δy(Player, Ball)')
    .replace('dist(Player, Ball).x', 'Δx(Player, Ball)')
    .replace('dir_vel(Ball).x', 'vₓ(Ball)')
    .replace('dir_vel(Ball).y', 'vᵧ(Ball)')
    .replace('lin_traj(Player, Ball).y', 'traj(P, B).y')
    .replace('lin_traj(Player, Ball).x', 'traj(P, B).x')
    .replace('D(Player, FlagCenter).x', 'Δx(P, Gate)')
    .replace('D(Player, Flag1).x', 'Δx(P, Flag1)')
    .replace('D(Player, Flag1).y', 'Δy(P, Flag1)')
    .replace('D(Player, Tree1).x', 'Δx(P, Tree)')
    .replace('D(Player, Tree1).y', 'Δy(P, Tree)')
    .replace('|D(Player, Ladder).x|', '|Δx(P, Lad)|')
    .replace('D(Player, Ladder).x', 'Δx(P, Lad)')
    .replace('D(Player, Ladder).y', 'Δy(P, Lad)')
    .replace('|D(Player, Monkey1).x|', '|Δx(P, Monk)|')
    .replace('D(Player, Monkey1).x', 'Δx(P, Monk)')
    .replace('D(Player, Monkey1).y', 'Δy(P, Monk)')
    .replace('D(Player, Child).x', 'Δx(P, Joey)')
    .replace('D(Player, Child).y', 'Δy(P, Joey)')
    .replace('D(Player, Coco).x', 'Δx(P, Coco)')
    .replace('D(Player, Coco).y', 'Δy(P, Coco)')
    .replace('D(Enemy, Player).y', 'Δy(Enemy, P)')
    .replace('D(Ball, Player).y', 'Δy(Ball, P)')
    .replace('DV(Player).x', 'vₓ(Player)')
    .replace('DV(Flag1).y', 'vᵧ(Flag)')
    .replace('Monkey1.active', 'Monkey?');
}

function layoutDecisionTree(nodes) {
  if (!nodes || !nodes.length) return { positions: {}, width: 680, height: 228 };
  const byId = {};
  nodes.forEach((n) => {
    byId[n.id] = n;
  });

  // Compute depths and leaf order
  const leaves = [];
  let maxDepth = 0;
  function dfs(id, depth) {
    const node = byId[id];
    if (!node) return;
    maxDepth = Math.max(maxDepth, depth);
    if (node.leaf) {
      leaves.push({ id, depth });
    } else {
      dfs(node.left, depth + 1);
      dfs(node.right, depth + 1);
    }
  }
  dfs(0, 0);

  const width = 680;
  const padX = 52;
  const topY = 28;
  const rowGap = maxDepth > 0 ? Math.min(62, Math.floor(172 / maxDepth)) : 56;
  const height = topY + maxDepth * rowGap + 34;

  const xById = {};
  const depthById = {};
  const leafSpan = Math.max(1, leaves.length - 1);
  leaves.forEach((lf, idx) => {
    xById[lf.id] = leaves.length === 1 ? width / 2 : padX + (idx / leafSpan) * (width - padX * 2);
    depthById[lf.id] = lf.depth;
  });

  function assignInternal(id, depth) {
    const node = byId[id];
    if (!node) return width / 2;
    depthById[id] = depth;
    if (node.leaf) return xById[id];
    const lx = assignInternal(node.left, depth + 1);
    const rx = assignInternal(node.right, depth + 1);
    xById[id] = (lx + rx) * 0.5;
    return xById[id];
  }
  assignInternal(0, 0);

  const positions = {};
  nodes.forEach((n) => {
    positions[n.id] = {
      x: xById[n.id] ?? width / 2,
      y: topY + (depthById[n.id] ?? 0) * rowGap,
    };
  });
  return { positions, width, height };
}

function ScobotsDecisionTreeViz({
  tree,
  trace,
  tracePaneLabel,
  envActionSummary,
  concepts,
  onHoverPruned,
  titleText = null,
  showPrunedEnemy = true,
  accentColor = '#2563eb',
}) {
  const { nodes, positions, width, height } = useMemo(() => {
    const nList = tree?.nodes || [];
    return { nodes: nList, ...layoutDecisionTree(nList) };
  }, [tree]);

  if (!nodes.length) return null;

  const activePath = new Set(trace?.path || []);
  const checkById = {};
  (trace?.checks || []).forEach((c) => {
    checkById[c.id] = c;
  });

  // Active edge pairs
  const activeEdges = new Set();
  const pathArr = trace?.path || [];
  for (let i = 0; i < pathArr.length - 1; i += 1) {
    activeEdges.add(`${pathArr[i]}->${pathArr[i + 1]}`);
  }

  return (
    <div className="atari-dt-card">
      <div className="atari-dt-head">
        <div className="atari-dt-title">
          <span className="atari-dt-dot" style={{ background: accentColor }} />
          {titleText || (
            <>
              SCoBots Decision Path (<code>pruned_pong</code> · {nodes.length} nodes)
            </>
          )}
        </div>
        <div className="atari-dt-badges">
          {showPrunedEnemy && (
            <span
              className="atari-pruned-pill"
              onMouseEnter={() => onHoverPruned && onHoverPruned('enemy')}
              onMouseLeave={() => onHoverPruned && onHoverPruned(null)}
            >
              Enemy ✕ pruned
            </span>
          )}
          {concepts && (
            <span className="atari-concept-pill">
              Δy={concepts.dy >= 0 ? `+${concepts.dy.toFixed(1)}` : concepts.dy.toFixed(1)} · vₓ={concepts.bvx >= 0 ? `+${concepts.bvx.toFixed(1)}` : concepts.bvx.toFixed(1)}
            </span>
          )}
          <span className="atari-action-pill">
            {tracePaneLabel}: <strong>{trace?.label || 'NOOP'}</strong>
            {envActionSummary ? ` · ${envActionSummary}` : ''}
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="atari-dt-svg"
        role="img"
        aria-label="Live SCoBots Decision Tree tracing relational Player-Ball concepts to actions"
      >
        {/* Edges */}
        {nodes
          .filter((n) => !n.leaf)
          .map((n) => {
            const p = positions[n.id];
            const pl = positions[n.left];
            const pr = positions[n.right];
            if (!p || !pl || !pr) return null;
            const leftActive = activeEdges.has(`${n.id}->${n.left}`);
            const rightActive = activeEdges.has(`${n.id}->${n.right}`);
            const midYL = (p.y + pl.y) * 0.5;
            const midYR = (p.y + pr.y) * 0.5;
            const dL = `M ${p.x},${p.y + 15} C ${p.x},${midYL} ${pl.x},${midYL} ${pl.x},${pl.y - 14}`;
            const dR = `M ${p.x},${p.y + 15} C ${p.x},${midYR} ${pr.x},${midYR} ${pr.x},${pr.y - 14}`;
            return (
              <g key={`e-${n.id}`}>
                <path
                  d={dL}
                  fill="none"
                  className={`atari-dt-edge ${leftActive ? 'is-active' : ''}`}
                />
                {leftActive && (
                  <path
                    d={dL}
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="2.4"
                    strokeDasharray="5 4"
                    className="fig1-flow-line is-fast"
                  />
                )}
                <text
                  x={(p.x + pl.x) * 0.5 - 9}
                  y={midYL + 1}
                  textAnchor="middle"
                  className={`atari-dt-branch-lbl ${leftActive ? 'is-active' : ''}`}
                >
                  ≤
                </text>

                <path
                  d={dR}
                  fill="none"
                  className={`atari-dt-edge ${rightActive ? 'is-active' : ''}`}
                />
                {rightActive && (
                  <path
                    d={dR}
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="2.4"
                    strokeDasharray="5 4"
                    className="fig1-flow-line is-fast"
                  />
                )}
                <text
                  x={(p.x + pr.x) * 0.5 + 9}
                  y={midYR + 1}
                  textAnchor="middle"
                  className={`atari-dt-branch-lbl ${rightActive ? 'is-active' : ''}`}
                >
                  &gt;
                </text>
              </g>
            );
          })}

        {/* Nodes */}
        {nodes.map((n) => {
          const pos = positions[n.id];
          if (!pos) return null;
          const isActive = activePath.has(n.id);
          if (n.leaf) {
            const w = 52;
            const h = 23;
            const isMove = n.action === 2 || n.action === 3;
            return (
              <g key={`n-${n.id}`} transform={`translate(${pos.x}, ${pos.y})`}>
                <rect
                  x={-w / 2}
                  y={-h / 2}
                  width={w}
                  height={h}
                  rx="4"
                  className={`atari-dt-leaf ${isActive ? 'is-active' : ''} ${isMove ? 'is-move' : 'is-noop'}`}
                />
                <text y="3.5" textAnchor="middle" className={`atari-dt-leaf-txt ${isActive ? 'is-active' : ''}`}>
                  {n.label}
                </text>
              </g>
            );
          }

          const check = checkById[n.id];
          const featShort = shortFeatName(n.feat);
          const labelStr = `${featShort} ≤ ${n.thresh}`;
          const boxW = Math.max(118, Math.min(168, labelStr.length * 6.5 + 24));
          const boxH = isActive && check ? 34 : 25;
          return (
            <g key={`n-${n.id}`} transform={`translate(${pos.x}, ${pos.y})`}>
              <rect
                x={-boxW / 2}
                y={-boxH / 2}
                width={boxW}
                height={boxH}
                rx="4"
                className={`atari-dt-node ${isActive ? 'is-active' : ''}`}
              />
              <text
                y={isActive && check ? -2.5 : 3.5}
                textAnchor="middle"
                className={`atari-dt-node-txt ${isActive ? 'is-active' : ''}`}
              >
                {labelStr}
              </text>
              {isActive && check && (
                <text y="11" textAnchor="middle" className="atari-dt-node-val">
                  val={check.val >= 0 ? `+${check.val}` : check.val} → {check.dir === 'L' ? 'True' : 'False'}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const ENV_SPECS = [
  {
    id: 'train',
    shortLabel: 'Original',
    title: 'Training · Original Pong',
    evalKey: 'eval_original_mean',
    evalEpKey: 'eval_original_episodes',
    ppoTrack: 'ppo_train',
    scobotTrack: 'scobot_train',
    isTest: false,
  },
  {
    id: 'lazy',
    shortLabel: 'LazyEnemy',
    title: 'Testing · LazyEnemy',
    evalKey: 'eval_lazy_enemy_mean',
    evalEpKey: 'eval_lazy_enemy_episodes',
    ppoTrack: 'ppo_lazy',
    scobotTrack: 'scobot_lazy',
    isTest: true,
  },
  {
    id: 'hidden',
    shortLabel: 'Hidden Enemy',
    title: 'Testing · Hidden Enemy',
    evalKey: 'eval_hidden_enemy_mean',
    evalEpKey: 'eval_hidden_enemy_episodes',
    ppoTrack: 'ppo_hidden',
    scobotTrack: 'scobot_hidden',
    isTest: true,
  },
];

function episodeStd(arr) {
  if (!Array.isArray(arr) || arr.length < 2) return null;
  const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
  const variance = arr.reduce((a, b) => a + (b - mean) ** 2, 0) / arr.length;
  return Math.sqrt(variance);
}

const PONG_ACTION_LABELS = ['NOOP', 'NOOP', 'UP', 'DOWN', 'UP', 'DOWN'];

function detectLazyEnemyFrozen(curFrame, prevFrame) {
  if (!curFrame || !prevFrame) return false;
  const bCur = curFrame.o?.ball;
  const bPrev = prevFrame.o?.ball;
  const eCur = curFrame.o?.enemy;
  const ePrev = prevFrame.o?.enemy;
  if (!bCur || !bPrev || !eCur || !ePrev) return false;
  return bCur[0] > bPrev[0] && Math.abs(eCur[1] - ePrev[1]) < 0.5;
}

export function ScobotsFig1Interactive() {
  const [bundle, setBundle] = useState(null);
  const [loadError, setLoadError] = useState(false);

  const [agentMode, setAgentMode] = useState('ppo'); // 'ppo' | 'scobot'
  const [framesByEnv, setFramesByEnv] = useState({ train: 0, lazy: 0, hidden: 0 });
  const [pausedByEnv, setPausedByEnv] = useState({ train: false, lazy: false, hidden: false });
  const [speed, setSpeed] = useState(1);

  // Overlapping multi-object heatmap toggle state (independent per-object toggles!)
  const [activeHeatmaps, setActiveHeatmaps] = useState(['enemy', 'ball', 'player']);
  const [hoveredObj, setHoveredObj] = useState(null);
  const [treePane, setTreePane] = useState('train'); // 'train' | 'lazy' | 'hidden'

  // Fetch the exported JAXAtari scene bundle once on mount
  useEffect(() => {
    let cancelled = false;
    fetch('/data/scobots_pong_fig1.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setBundle(data);
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const tracksByEnv = useMemo(() => {
    const out = {};
    ENV_SPECS.forEach((spec) => {
      const key = agentMode === 'ppo' ? spec.ppoTrack : spec.scobotTrack;
      out[spec.id] = bundle?.tracks?.[key] || null;
    });
    return out;
  }, [bundle, agentMode]);

  const totalFrames = useMemo(() => {
    const lens = ENV_SPECS.map((s) => tracksByEnv[s.id]?.frames?.length || 0).filter((n) => n > 0);
    return lens.length ? Math.min(...lens) : 0;
  }, [tracksByEnv]);

  const anyPlaying = ENV_SPECS.some((s) => !pausedByEnv[s.id]);
  const isOutOfSync =
    framesByEnv.train !== framesByEnv.lazy || framesByEnv.train !== framesByEnv.hidden;

  // Shared RAF loop advancing only the currently unpaused environments
  const rafRef = useRef(null);
  const lastTickRef = useRef(0);
  useEffect(() => {
    if (!anyPlaying || totalFrames <= 1) return undefined;
    const fps = bundle?.fps || 15;
    const stepMs = 1000 / (fps * speed);
    const loop = (ts) => {
      if (!lastTickRef.current) lastTickRef.current = ts;
      if (ts - lastTickRef.current >= stepMs) {
        lastTickRef.current = ts;
        setFramesByEnv((prev) => ({
          train: pausedByEnv.train ? prev.train : (prev.train + 1) % totalFrames,
          lazy: pausedByEnv.lazy ? prev.lazy : (prev.lazy + 1) % totalFrames,
          hidden: pausedByEnv.hidden ? prev.hidden : (prev.hidden + 1) % totalFrames,
        }));
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTickRef.current = 0;
    };
  }, [anyPlaying, pausedByEnv, speed, totalFrames, bundle]);

  const toggleEnvPause = (envId) => {
    setPausedByEnv((prev) => ({ ...prev, [envId]: !prev[envId] }));
  };

  const toggleAllPause = () => {
    const nextPaused = anyPlaying; // if any playing -> pause all; else play all
    setPausedByEnv({ train: nextPaused, lazy: nextPaused, hidden: nextPaused });
  };

  const setAllFrames = (idx) => {
    const clamped = totalFrames > 0 ? ((idx % totalFrames) + totalFrames) % totalFrames : 0;
    setFramesByEnv({ train: clamped, lazy: clamped, hidden: clamped });
  };

  const toggleHeatmapObj = (objName) => {
    setActiveHeatmaps((prev) =>
      prev.includes(objName) ? prev.filter((x) => x !== objName) : [...prev, objName]
    );
  };

  const allThreeOn = OBJ_ORDER.every((k) => activeHeatmaps.includes(k));
  const noneOn = activeHeatmaps.length === 0;

  const ppoEval = bundle?.meta?.ppo_eval || null;
  const scobotEval = bundle?.meta?.scobot_eval || null;
  const scobotTree = bundle?.meta?.tree || null;

  // Build resolved per-env render data
  const envViews = ENV_SPECS.map((spec) => {
    const trackKey = agentMode === 'ppo' ? spec.ppoTrack : spec.scobotTrack;
    const track = tracksByEnv[spec.id];
    const idx = totalFrames > 0 ? framesByEnv[spec.id] % totalFrames : 0;
    const frame = track?.frames?.[idx] || null;
    const prevFrame = track?.frames?.[Math.max(0, idx - 1)] || null;
    const action = frame ? (frame.dt?.label || PONG_ACTION_LABELS[frame.a] || 'NOOP') : '—';
    const isFrozen = spec.id === 'lazy' && detectLazyEnemyFrozen(frame, prevFrame);

    let arrows = [];
    if (agentMode === 'scobot' && frame) {
      const dy = frame.c?.dy;
      const lbl = typeof dy === 'number' ? `Δy=${dy >= 0 ? '+' : ''}${dy.toFixed(0)}px` : 'dist.y';
      arrows = [{ from: 'ball', to: 'player', color: '#38bdf8', label: lbl, emphasis: true }];
    }

    let objectBadges = null;
    if (agentMode === 'ppo') {
      if (spec.id === 'lazy' && isFrozen) {
        objectBadges = { enemy: { label: 'FROZEN', color: '#f97316', textColor: '#fed7aa', ring: true } };
      } else if (spec.id === 'hidden') {
        objectBadges = {
          enemy: {
            label: 'HIDDEN',
            color: '#94a3b8',
            textColor: '#e2e8f0',
            fill: 'rgba(148, 163, 184, 0.14)',
            ring: true,
          },
        };
      }
    } else if (spec.id === 'hidden') {
      objectBadges = {
        enemy: {
          label: 'HIDDEN',
          color: '#94a3b8',
          textColor: '#e2e8f0',
          fill: 'rgba(148, 163, 184, 0.12)',
          ring: true,
        },
      };
    }

    const evalSrc = agentMode === 'ppo' ? ppoEval : scobotEval;
    const evalMean = evalSrc?.[spec.evalKey];
    const evalEpisodes = evalSrc?.[spec.evalEpKey];
    const evalStd = episodeStd(evalEpisodes);
    const evalN = Array.isArray(evalEpisodes) ? evalEpisodes.length : null;

    return {
      spec,
      trackKey,
      track,
      idx,
      frame,
      action,
      isPaused: pausedByEnv[spec.id],
      arrows,
      objectBadges,
      evalMean,
      evalStd,
      evalN,
    };
  });

  const activeTreeView = envViews.find((v) => v.spec.id === treePane) || envViews[0];
  const otherActionSummary = envViews
    .filter((v) => v.spec.id !== treePane)
    .map((v) => `${v.spec.shortLabel.split(' ')[0]}: ${v.action}`)
    .join(' · ');

  const scrubberIdx = framesByEnv.train % Math.max(1, totalFrames);

  return (
    <figure className="sci-chart-card atari-fig1-card">
      {/* HEADER + TOP AGENT SWITCHER */}
      <div className="sci-chart-header">
        <div className="sci-chart-title-row">
          <div>
            <div className="sci-chart-title">
              Figure 1 — Live JAXAtari Misalignment: Original vs. LazyEnemy vs. Hidden Enemy
            </div>
            <div className="sci-chart-subtitle">
              Real trained pixel-CNN PPO (overlapping 3-object perturbation heatmaps) vs. aligned SCoBots Decision Tree in native Pong proportions (160×210). Pause any environment individually.
            </div>
          </div>
          <div className="sci-chart-tabs" role="tablist" aria-label="Select RL agent architecture">
            <button
              type="button"
              role="tab"
              aria-selected={agentMode === 'ppo'}
              className={`sci-chart-tab ${agentMode === 'ppo' ? 'is-active' : ''}`}
              onClick={() => {
                setAgentMode('ppo');
                setAllFrames(0);
              }}
            >
              Deep RL (CNN PPO)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={agentMode === 'scobot'}
              className={`sci-chart-tab ${agentMode === 'scobot' ? 'is-active' : ''}`}
              onClick={() => {
                setAgentMode('scobot');
                setAllFrames(0);
              }}
            >
              SCoBots (Decision Tree)
            </button>
          </div>
        </div>
      </div>

      {/* 1x3 NATIVE-PROPORTION JAXATARI STAGE */}
      <div className="atari-dual-stage">
        {loadError ? (
          <div className="atari-player-empty">Unable to load JAXAtari scene bundle.</div>
        ) : (
          <div className="atari-tri-grid">
            {envViews.map((v) => {
              const { spec, trackKey, idx, frame, action, isPaused, arrows, objectBadges, evalMean, evalStd, evalN } = v;
              const isAlert = agentMode === 'ppo' && spec.isTest;
              const isAligned = agentMode === 'scobot';
              const dotColor =
                agentMode === 'scobot'
                  ? COLORS.cobalt
                  : spec.isTest
                    ? COLORS.orange
                    : COLORS.teal;
              return (
                <div
                  key={spec.id}
                  className={`atari-pane ${isAlert ? 'is-alert' : ''} ${isAligned ? 'is-aligned' : ''} ${isPaused ? 'is-paused' : ''}`}
                >
                  <div className="atari-pane-head">
                    <div className="atari-pane-title-wrap">
                      <span className="atari-pane-dot" style={{ background: dotColor }} />
                      <span className="atari-pane-title">{spec.title}</span>
                    </div>
                    <button
                      type="button"
                      className={`atari-pane-toggle ${isPaused ? 'is-paused' : ''}`}
                      onClick={() => toggleEnvPause(spec.id)}
                      aria-label={`${isPaused ? 'Play' : 'Pause'} ${spec.title}`}
                      title={isPaused ? `Resume ${spec.shortLabel}` : `Pause ${spec.shortLabel}`}
                    >
                      {isPaused ? '▶' : '❚❚'}
                    </button>
                  </div>

                  <div className="atari-pane-subbar">
                    <span className="atari-hud-pill">
                      Score {frame?.sc?.score_enemy ?? 0}–{frame?.sc?.score_player ?? 0}
                    </span>
                    <span className={`atari-hud-pill is-act ${isAlert ? 'is-warn' : ''}`}>
                      {action}
                    </span>
                    {typeof evalMean === 'number' && (
                      <span
                        className="atari-hud-pill atari-hud-ret"
                        title={`Full-episode evaluation return (mean ± 1σ${evalN ? `, n=${evalN} episodes` : ''})`}
                      >
                        Ret {evalMean >= 0 ? `+${evalMean.toFixed(1)}` : evalMean.toFixed(1)}
                        {evalStd != null ? ` ± ${evalStd.toFixed(1)}` : ''}
                      </span>
                    )}
                  </div>

                  <AtariScenePlayer
                    bundle={bundle}
                    trackName={trackKey}
                    frameIndex={idx}
                    aspectScaleX={1.0}
                    heatmapLayers={agentMode === 'ppo' ? activeHeatmaps : []}
                    heatmapColors={DEFAULT_HEATMAP_COLORS}
                    arrows={arrows}
                    prunedObjects={agentMode === 'scobot' && spec.id !== 'hidden' ? ['enemy'] : []}
                    objectBadges={objectBadges}
                    hoveredObject={hoveredObj}
                    onHoverObject={setHoveredObj}
                    ariaLabel={`${agentMode === 'ppo' ? 'Deep RL PPO' : 'SCoBots'} in ${spec.title}`}
                  />
                </div>
              );
            })}
          </div>
        )}

        {/* SHARED GLOBAL PLAYBACK TRANSPORT */}
        {totalFrames > 1 && (
          <div className="atari-transport">
            <button
              type="button"
              className="atari-btn"
              onClick={toggleAllPause}
              aria-label={anyPlaying ? 'Pause all environments' : 'Play all environments'}
            >
              {anyPlaying ? '❚❚ Pause all' : '▶ Play all'}
            </button>
            <button
              type="button"
              className="atari-btn atari-btn-sm"
              onClick={() => {
                setPausedByEnv({ train: true, lazy: true, hidden: true });
                setAllFrames(scrubberIdx - 1);
              }}
              aria-label="Previous frame"
              title="Step all 3 backward 1 frame"
            >
              ‹
            </button>
            <input
              type="range"
              min={0}
              max={totalFrames - 1}
              value={scrubberIdx}
              onChange={(e) => {
                setPausedByEnv({ train: true, lazy: true, hidden: true });
                setAllFrames(Number(e.target.value));
              }}
              className="atari-scrubber"
              aria-label="Synchronized frame scrubber"
            />
            <button
              type="button"
              className="atari-btn atari-btn-sm"
              onClick={() => {
                setPausedByEnv({ train: true, lazy: true, hidden: true });
                setAllFrames(scrubberIdx + 1);
              }}
              aria-label="Next frame"
              title="Step all 3 forward 1 frame"
            >
              ›
            </button>
            {isOutOfSync && (
              <button
                type="button"
                className="atari-btn atari-btn-sm"
                onClick={() => setAllFrames(scrubberIdx)}
                title="Re-sync all 3 environments to the same frame"
              >
                ↺ Sync
              </button>
            )}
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
                aria-label="Playback speed from 0.1x to 1.0x"
              />
            </label>
            <span className="atari-frame-counter">
              {scrubberIdx + 1}/{totalFrames}
            </span>
          </div>
        )}

        {/* MODE-SPECIFIC INSPECTOR: 3x3 Overlapping Heatmaps (PPO) OR Live Decision Tree (SCoBots) */}
        {agentMode === 'ppo' ? (
          <div className="atari-hm-inspector">
            <div className="atari-hm-controls-row">
              <span className="atari-hm-label">Perturbation heatmaps:</span>
              <div className="atari-hm-pills" role="group" aria-label="Toggle overlapping per-object saliency heatmaps">
                <button
                  type="button"
                  className={`atari-hm-pill ${allThreeOn ? 'is-active' : ''}`}
                  onClick={() => setActiveHeatmaps(['enemy', 'ball', 'player'])}
                >
                  All 3 Overlapping
                </button>
                {OBJ_ORDER.map((key) => {
                  const isOn = activeHeatmaps.includes(key);
                  const meta = OBJ_META[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      className={`atari-hm-pill ${isOn ? 'is-active' : ''}`}
                      style={isOn ? { borderColor: meta.color, color: meta.color } : undefined}
                      onClick={() => toggleHeatmapObj(key)}
                      onMouseEnter={() => setHoveredObj(key)}
                      onMouseLeave={() => setHoveredObj(null)}
                    >
                      <span
                        className="atari-hm-swatch"
                        style={{ background: isOn ? meta.dot : 'var(--border-strong)' }}
                      />
                      {meta.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  className={`atari-hm-pill ${noneOn ? 'is-active' : ''}`}
                  onClick={() => setActiveHeatmaps([])}
                >
                  Off
                </button>
              </div>
            </div>

            {/* 3-Environment Live Per-Object Real CNN Perturbation Attribution Grid */}
            <div className="atari-attr-grid">
              {envViews.map((v) => (
                <div key={v.spec.id} className="atari-attr-box">
                  <div className="atari-attr-head">
                    <span>{v.spec.shortLabel} · CNN Attr.</span>
                    {typeof v.evalMean === 'number' && (
                      <span className="atari-attr-ret">
                        <strong>
                          {v.evalMean >= 0 ? `+${v.evalMean.toFixed(1)}` : v.evalMean.toFixed(1)}
                        </strong>
                      </span>
                    )}
                  </div>
                  <div className="atari-attr-bars">
                    {OBJ_ORDER.map((k) => {
                      const wVal = v.frame?.hm?.objs?.[k]?.w ?? v.track?.summary?.mean_attr?.[k] ?? 0;
                      const pct = Math.round(wVal * 100);
                      const meta = OBJ_META[k];
                      const isOn = activeHeatmaps.includes(k);
                      const isHov = hoveredObj === k;
                      return (
                        <div
                          key={k}
                          className={`atari-attr-row ${isHov ? 'is-emph' : ''} ${!isOn ? 'is-muted' : ''}`}
                          onMouseEnter={() => setHoveredObj(k)}
                          onMouseLeave={() => setHoveredObj(null)}
                          onClick={() => toggleHeatmapObj(k)}
                        >
                          <span className="atari-attr-name">
                            <span className="atari-hm-swatch" style={{ background: meta.dot }} />
                            {meta.label}
                          </span>
                          <div className="atari-attr-track">
                            <div
                              className="atari-attr-fill"
                              style={{ width: `${Math.max(2, pct)}%`, background: meta.color }}
                            />
                          </div>
                          <span className="atari-attr-pct">{pct}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="atari-scobot-inspector">
            <div className="atari-dt-pane-switch">
              <span className="atari-hm-label">Decision tree trace:</span>
              <div className="atari-hm-pills">
                {ENV_SPECS.map((spec) => (
                  <button
                    key={spec.id}
                    type="button"
                    className={`atari-hm-pill ${treePane === spec.id ? 'is-active' : ''}`}
                    onClick={() => setTreePane(spec.id)}
                  >
                    {spec.shortLabel}
                  </button>
                ))}
              </div>
            </div>
            <ScobotsDecisionTreeViz
              tree={scobotTree}
              trace={activeTreeView?.frame?.dt}
              tracePaneLabel={activeTreeView?.spec?.shortLabel || 'Original'}
              envActionSummary={otherActionSummary}
              concepts={activeTreeView?.frame?.c}
              onHoverPruned={setHoveredObj}
            />
          </div>
        )}
      </div>

      {/* CAPTION */}
      <figcaption className="sci-chart-readout fig1-caption">
        {agentMode === 'ppo' ? (
          <>
            <strong>Black-box Deep RL misalignment across all 3 Pong environments (real JAXAtari CNN PPO):</strong> Toggle individual or overlapping per-object perturbation heatmaps above — even while saliency glows over all three moving objects in <strong>Original Pong</strong> (mean return <strong>+19.8</strong>), the trained CNN relies heavily on the enemy paddle shortcut. Freezing the enemy in <strong>LazyEnemy</strong> collapses return to <strong>−0.7</strong>, and hiding it in <strong>Hidden Enemy</strong> drops return to <strong>+11.1</strong> (with 5/12 episodes stalling at 0).
          </>
        ) : (
          <>
            <strong>Aligned SCoBots Decision Tree (exact <code>pruned_pong</code> concepts):</strong> With the <em>Enemy</em> paddle pruned from the object bottleneck &Omega;, the compact 11-node decision tree depends strictly on <code>dist(Player, Ball).y</code> and <code>dir_vel(Ball).x</code> — remaining 100% invariant across <strong>Original Pong</strong>, <strong>LazyEnemy</strong>, and <strong>Hidden Enemy</strong>.
          </>
        )}
      </figcaption>
    </figure>
  );
}

/* ==========================================================================
   METHOD FIGURE — SCoBots Successive Concept Bottleneck Architecture (Fig. 2)
   Live slow 5-keyframe JAXAtari Pong pipeline with augmented Objects (incl.
   Scores), expanded Relations, embedded mini Decision Tree + 3 Action Icons,
   cross-stage hover highlighting, and closed MDP reward + action loops.
   ========================================================================== */

const ARCH_STAGES = [
  {
    id: 'env',
    title: 'Raw State (sₜ)',
    sym: 'S',
    color: COLORS.slate,
    summary: 'Sequential RGB game frames (last n timesteps) rendered directly from the environment, paired with the MDP reward signal.',
    intervention: 'Input stream fed to the object-extraction bottleneck ω.',
  },
  {
    id: 'obj',
    title: 'Object Bottleneck (Ωₜ)',
    sym: 'ω',
    color: COLORS.cobalt,
    summary: 'Extracts structured object properties per frame: class, (x, y) position, history, orientation, RGB, and HUD scores (via OCAtari or learned detectors).',
    intervention: 'Expert pruning: discard irrelevant objects (Scores, Enemy paddle in Pong) or properties (RGB) before relations are formed.',
  },
  {
    id: 'rel',
    title: 'Relational Bottleneck (Γₜ)',
    sym: 'μ_F',
    color: COLORS.teal,
    summary: 'Applies human-understandable unary & n-ary functions F (signed distances Dx/Dy, linear trajectory, velocity, center, color) over retained object pairs.',
    intervention: 'Expert pruning & reward shaping: block spurious pairs (D(P, Enemy)), drop color(), or define R_exp(Γₜ) directly from relational concepts.',
  },
  {
    id: 'act',
    title: 'Decision Tree Policy (ρ)',
    sym: 'ρ → A',
    color: COLORS.violet,
    summary: 'Trains a compact ReLU MLP (2×64) via PPO and distills it into an inherently inspectable SCoBots decision tree selecting actions aₜ ∈ A.',
    intervention: 'Expert pruning: collapse redundant actions (e.g., FIRE / UP+FIRE in Pong) into minimal UP / NOOP / DOWN icons and audit every split.',
  },
];

// 5 sequential, evenly-spaced frames (+4 stride) from a single continuous Pong rally arc:
// Ball climbs to top wall (t₁, t₂ -> UP), bounces off top wall (t₃ -> NOOP), and rebounds down (t₄, t₅ -> DOWN).
const ARCH_KEYFRAMES = [
  { idx: 9, label: 't₁ · UP', desc: 'Ball rising (105, 91), Δy = −7.0 → climbs UP' },
  { idx: 13, label: 't₂ · UP', desc: 'Ball nears top wall (89, 59), Δy = −8.7 → UP' },
  { idx: 17, label: 't₃ · NOOP', desc: 'Top-wall bounce (73, 31), aligned Δy = +1.0 → NOOP' },
  { idx: 21, label: 't₄ · DOWN', desc: 'Ball rebounds down (57, 63), Δy = +5.7 → DOWN' },
  { idx: 25, label: 't₅ · DOWN', desc: 'Tracking rebound (41, 95), Δy = +7.4 → DOWN' },
];

function ActionIcon({ type, size = 14 }) {
  if (type === 'UP') {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 13V3.2M8 3.2L3.8 7.4M8 3.2L12.2 7.4" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === 'DOWN') {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 3V12.8M8 12.8L3.8 8.6M8 12.8L12.2 8.6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="4.2" y="3.6" width="2.5" height="8.8" rx="1" fill="currentColor" />
      <rect x="9.3" y="3.6" width="2.5" height="8.8" rx="1" fill="currentColor" />
    </svg>
  );
}

function MiniPolicyTreeSVG({ action, dy, bvx, hoverRel }) {
  // Compact 4-split summary of our real 11-node SCoBots Pong tree:
  // Root: Δy ≤ 1.3  -> L: Δy ≤ -2.2 (L: UP, R: vₓ ≤ 0.5 -> L: UP, R: NOOP)
  //                 -> R: DOWN
  const goLeftRoot = dy <= 1.28;
  const goLeftDy = goLeftRoot && dy <= -2.18;
  const checkVx = goLeftRoot && !goLeftDy;
  const goLeftVx = checkVx && bvx <= 0.5;

  const isRootAct = true;
  const isLeftDyAct = goLeftRoot;
  const isVxAct = checkVx;
  const isLeafUp1 = goLeftDy;
  const isLeafUp2 = checkVx && goLeftVx;
  const isLeafNoop = checkVx && !goLeftVx;
  const isLeafDown = !goLeftRoot;

  const emphDy = hoverRel === 'dy' || hoverRel === 'traj';
  const emphVx = hoverRel === 'bvx';

  return (
    <svg viewBox="0 0 186 114" className="arch-mini-tree-svg" role="img" aria-label={`Compact SCoBots decision tree selecting ${action}`}>
      {/* Edges */}
      {/* Root (96,17) -> LeftDy (54,49) */}
      <path d="M 96,26 C 96,35 54,34 54,41" fill="none" className={`arch-mt-edge ${isLeftDyAct ? 'is-active' : ''}`} />
      {/* Root (96,17) -> LeafDown (150,55) */}
      <path d="M 96,26 C 96,37 150,36 150,47" fill="none" className={`arch-mt-edge ${isLeafDown ? 'is-active' : ''}`} />
      {/* LeftDy (54,49) -> LeafUp1 (22,82) */}
      <path d="M 54,57 C 54,67 22,66 22,74" fill="none" className={`arch-mt-edge ${isLeafUp1 ? 'is-active' : ''}`} />
      {/* LeftDy (54,49) -> VxNode (92,75) */}
      <path d="M 54,57 C 54,65 92,62 92,67" fill="none" className={`arch-mt-edge ${isVxAct ? 'is-active' : ''}`} />
      {/* VxNode (92,75) -> LeafUp2 (68,102) */}
      <path d="M 92,83 C 92,91 68,89 68,94" fill="none" className={`arch-mt-edge ${isLeafUp2 ? 'is-active' : ''}`} />
      {/* VxNode (92,75) -> LeafNoop (122,102) */}
      <path d="M 92,83 C 92,91 122,89 122,94" fill="none" className={`arch-mt-edge ${isLeafNoop ? 'is-active' : ''}`} />

      {/* Root split: Δy ≤ 1.3 */}
      <g transform="translate(96, 17)">
        <rect x="-32" y="-9" width="64" height="18" rx="3" className={`arch-mt-node ${isRootAct ? 'is-active' : ''} ${emphDy ? 'is-emph' : ''}`} />
        <text y="3" textAnchor="middle" className={`arch-mt-txt ${isRootAct ? 'is-active' : ''}`}>Δy ≤ 1.3</text>
      </g>

      {/* LeftDy split: Δy ≤ -2.2 */}
      <g transform="translate(54, 49)">
        <rect x="-34" y="-8.5" width="68" height="17" rx="3" className={`arch-mt-node ${isLeftDyAct ? 'is-active' : ''} ${emphDy ? 'is-emph' : ''}`} />
        <text y="2.8" textAnchor="middle" className={`arch-mt-txt ${isLeftDyAct ? 'is-active' : ''}`}>Δy ≤ −2.2</text>
      </g>

      {/* Vx split: vₓ ≤ 0.5 */}
      <g transform="translate(92, 75)">
        <rect x="-29" y="-8.5" width="58" height="17" rx="3" className={`arch-mt-node ${isVxAct ? 'is-active' : ''} ${emphVx ? 'is-emph' : ''}`} />
        <text y="2.8" textAnchor="middle" className={`arch-mt-txt ${isVxAct ? 'is-active' : ''}`}>vₓ ≤ 0.5</text>
      </g>

      {/* Leaves */}
      <g transform="translate(22, 82)">
        <rect x="-15" y="-8" width="30" height="16" rx="3" className={`arch-mt-leaf ${isLeafUp1 ? 'is-active' : ''}`} />
        <text y="2.8" textAnchor="middle" className={`arch-mt-leaf-txt ${isLeafUp1 ? 'is-active' : ''}`}>↑</text>
      </g>
      <g transform="translate(68, 102)">
        <rect x="-15" y="-8" width="30" height="16" rx="3" className={`arch-mt-leaf ${isLeafUp2 ? 'is-active' : ''}`} />
        <text y="2.8" textAnchor="middle" className={`arch-mt-leaf-txt ${isLeafUp2 ? 'is-active' : ''}`}>↑</text>
      </g>
      <g transform="translate(122, 102)">
        <rect x="-17" y="-8" width="34" height="16" rx="3" className={`arch-mt-leaf is-noop ${isLeafNoop ? 'is-active' : ''}`} />
        <text y="2.8" textAnchor="middle" className={`arch-mt-leaf-txt ${isLeafNoop ? 'is-active' : ''}`}>❚❚</text>
      </g>
      <g transform="translate(150, 55)">
        <rect x="-16" y="-8" width="32" height="16" rx="3" className={`arch-mt-leaf ${isLeafDown ? 'is-active' : ''}`} />
        <text y="2.8" textAnchor="middle" className={`arch-mt-leaf-txt ${isLeafDown ? 'is-active' : ''}`}>↓</text>
      </g>
    </svg>
  );
}

const DEFAULT_ARCH_P = [140, 92, 4, 16, 1];
const DEFAULT_ARCH_B = [105, 91, 2, 4, 1];
const DEFAULT_ARCH_E = [16, 103, 4, 16, 1];

export function ScobotsArchDiagram() {
  const [bundle, setBundle] = useState(null);
  const [activeStageId, setActiveStageId] = useState('rel');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hoverObj, setHoverObj] = useState(null); // 'player' | 'ball' | 'enemy' | 'score_p' | 'score_e'
  const [hoverRel, setHoverRel] = useState(null); // 'dy' | 'dx' | 'traj' | 'bvx' | 'center' | 'd_enemy' | 'color'

  useEffect(() => {
    let cancelled = false;
    fetch('/data/scobots_pong_fig1.json')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('HTTP'))))
      .then((d) => {
        if (!cancelled) setBundle(d);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Very slow live stepping across only 5 curated keyframes (~2.2s per step)
  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % ARCH_KEYFRAMES.length);
    }, 2200);
    return () => clearInterval(id);
  }, [playing]);

  const kf = ARCH_KEYFRAMES[stepIdx] || ARCH_KEYFRAMES[0];
  const frame = bundle?.tracks?.scobot_train?.frames?.[kf.idx] || null;

  const pObj = frame?.o?.player || DEFAULT_ARCH_P;
  const bObj = frame?.o?.ball || DEFAULT_ARCH_B;
  const eObj = frame?.o?.enemy || DEFAULT_ARCH_E;
  const scoreP = frame?.sc?.score_player ?? 0;
  const scoreE = frame?.sc?.score_enemy ?? 0;

  const dy = frame?.c?.dy ?? -7.0;
  const dx = frame?.c?.dx ?? -35.0;
  const ltY = frame?.c?.lt_y ?? -7.0;
  const bvx = frame?.c?.bvx ?? 4.0;
  const centerX = Math.round((pObj[0] + bObj[0]) * 0.5);
  const centerY = Math.round((pObj[1] + bObj[1]) * 0.5);
  const dEnemyY = Math.round((eObj[1] + eObj[3] * 0.5) - (pObj[1] + pObj[3] * 0.5));
  const action = frame?.dt?.label || (stepIdx === 2 ? 'NOOP' : stepIdx >= 3 ? 'DOWN' : 'UP');

  // Cross-stage highlight overlays on the leftmost Pong rendering
  const pongHighlightBoxes = useMemo(() => {
    const boxes = [];
    if (hoverObj === 'player') {
      boxes.push({ x: pObj[0], y: pObj[1], w: pObj[2], h: pObj[3], color: COLORS.teal, label: 'Player' });
    } else if (hoverObj === 'ball' || hoverRel === 'bvx') {
      boxes.push({
        x: bObj[0] - 2,
        y: bObj[1] - 2,
        w: bObj[2] + 4,
        h: bObj[3] + 4,
        color: COLORS.cobalt,
        label: hoverRel === 'bvx' ? `vₓ=${bvx >= 0 ? '+' : ''}${bvx.toFixed(0)}` : 'Ball',
      });
    } else if (hoverObj === 'enemy') {
      boxes.push({ x: eObj[0], y: eObj[1], w: eObj[2], h: eObj[3], color: COLORS.orange, label: 'Enemy ✕' });
    } else if (hoverObj === 'score_p') {
      boxes.push({ x: 120, y: 3, w: 22, h: 20, color: COLORS.orange, label: `Score_P=${scoreP}` });
    } else if (hoverObj === 'score_e') {
      boxes.push({ x: 12, y: 3, w: 22, h: 20, color: COLORS.orange, label: `Score_E=${scoreE}` });
    } else if (hoverRel === 'center') {
      boxes.push({ x: centerX - 4, y: centerY - 4, w: 8, h: 8, color: COLORS.teal, label: 'center' });
    }
    return boxes;
  }, [hoverObj, hoverRel, pObj, bObj, eObj, scoreP, scoreE, bvx, centerX, centerY]);

  const pongArrows = useMemo(() => {
    if (hoverRel === 'd_enemy') {
      return [{ from: 'enemy', to: 'player', color: COLORS.orange, label: `Δy=${dEnemyY >= 0 ? '+' : ''}${dEnemyY}`, curved: true, curveOffset: 24, emphasis: true }];
    }
    if (hoverRel === 'dx') {
      return [{ from: 'ball', to: 'player', color: COLORS.teal, label: `Δx=${dx.toFixed(0)}px`, emphasis: true }];
    }
    if (hoverRel === 'traj') {
      return [{ from: 'ball', to: 'player', color: COLORS.violet, label: `traj.y=${ltY.toFixed(0)}`, emphasis: true }];
    }
    if (hoverRel === 'dy' || hoverRel === 'center' || (!hoverObj && !hoverRel)) {
      return [{ from: 'ball', to: 'player', color: '#38bdf8', label: `Δy=${dy >= 0 ? '+' : ''}${dy.toFixed(0)}`, emphasis: hoverRel === 'dy' }];
    }
    return [];
  }, [hoverObj, hoverRel, dy, dx, ltY, dEnemyY]);

  const objectsList = [
    { id: 'player', name: 'Player', val: `(${Math.round(pObj[0])}, ${Math.round(pObj[1])})`, dot: COLORS.teal, pruned: false },
    { id: 'ball', name: 'Ball', val: `(${Math.round(bObj[0])}, ${Math.round(bObj[1])})`, dot: COLORS.cobalt, pruned: false },
    { id: 'enemy', name: 'Enemy', val: `(${Math.round(eObj[0])}, ${Math.round(eObj[1])})`, dot: COLORS.orange, pruned: true },
    { id: 'score_p', name: 'Score_P', val: `= ${scoreP}`, dot: COLORS.orange, pruned: true },
    { id: 'score_e', name: 'Score_E', val: `= ${scoreE}`, dot: COLORS.orange, pruned: true },
  ];

  const relationsList = [
    { id: 'dy', name: 'D(P, Ball).y', val: `${dy >= 0 ? '+' : ''}${dy.toFixed(1)}`, objs: ['player', 'ball'], inTree: true, pruned: false },
    { id: 'dx', name: 'D(P, Ball).x', val: `${dx >= 0 ? '+' : ''}${dx.toFixed(0)}`, objs: ['player', 'ball'], inTree: false, pruned: false },
    { id: 'traj', name: 'traj(P, Ball).y', val: `${Math.max(-99, Math.min(99, ltY)).toFixed(0)}`, objs: ['player', 'ball'], inTree: false, pruned: false },
    { id: 'bvx', name: 'vₓ(Ball)', val: `${bvx >= 0 ? '+' : ''}${bvx.toFixed(1)}`, objs: ['ball'], inTree: true, pruned: false },
    { id: 'center', name: 'center(P, Ball)', val: `(${centerX},${centerY})`, objs: ['player', 'ball'], inTree: false, pruned: false },
    { id: 'd_enemy', name: 'D(P, Enemy).y', val: `${dEnemyY >= 0 ? '+' : ''}${dEnemyY}`, objs: ['player', 'enemy'], inTree: false, pruned: true },
    { id: 'color', name: 'color(Obj)', val: 'RGB', objs: ['player', 'ball', 'enemy'], inTree: false, pruned: true },
  ];

  const stage = ARCH_STAGES.find((s) => s.id === activeStageId) || ARCH_STAGES[2];

  return (
    <ChartCard
      takeaway="Successive Concept Bottlenecks enforce human-understandable objects, relations, and distilled policy trees between raw pixels and actions so misalignment becomes visible."
      title="Figure 2 — SCoBots Architecture: Successive Interpretable Concept Bottlenecks"
      subtitle="Adapted from Paper Fig. 2: Stepping slowly across 5 sequential Pong frames (every 4th step) — hover objects in Ωₜ or relations in Γₜ to trace cross-stage links onto the render and decision tree."
      readout={
        <>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              <span className="sci-legend-dot" style={{ background: stage.color }} />
              <strong>{stage.title}</strong> ({stage.sym})
            </span>
            <span className="sci-readout-pill">
              Frame {stepIdx + 1}/5: <strong>{kf.desc}</strong>
            </span>
          </div>
          <div className="sci-readout-region">
            {stage.summary} <strong>Human intervention:</strong> {stage.intervention}
          </div>
        </>
      }
    >
      <div className="arch-v2-wrap">
        {/* TOP REWARD FEEDBACK LOOP (R_env + R_exp(Γₜ) -> ρ) */}
        <svg viewBox="0 0 760 38" className="arch-loop-svg" aria-hidden="true">
          {/* Env reward from Stage 1 (x=78) -> Sum (x=378) */}
          <path d="M 78,36 L 78,16 L 362,16" fill="none" stroke="var(--text-subtle)" strokeWidth="1.5" />
          <polygon points="366,16 359,12.5 361,16 359,19.5" fill="var(--text-subtle)" />
          <text x="218" y="11" textAnchor="middle" className="arch-loop-lbl">Environment Reward R_env</text>

          {/* Expert reward from Stage 3 Relations (x=504) -> Sum (x=378) */}
          <path d="M 504,36 L 504,16 L 394,16" fill="none" stroke={COLORS.cobalt} strokeWidth="2" strokeDasharray="5 3.5" className="fig1-flow-curve" />
          <polygon points="390,16 397,12.5 395,16 397,19.5" fill={COLORS.cobalt} />
          <text x="454" y="11" textAnchor="middle" className="arch-loop-lbl is-cobalt">Expert R_exp(Γₜ)</text>

          {/* Sum node (+) -> Training signal arrow to Policy (x=664) */}
          <circle cx="378" cy="16" r="9.5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="378" y="19.5" textAnchor="middle" className="arch-loop-plus">+</text>
          <path d="M 378,26 L 378,32 L 664,32 L 664,36" fill="none" stroke={COLORS.violet} strokeWidth="1.5" strokeDasharray="4 3" />
          <polygon points="664,38 660.5,31 664,33 667.5,31" fill={COLORS.violet} />
        </svg>

        {/* MAIN 4-STAGE INTERACTIVE PIPELINE */}
        <div className="arch-v2-pipeline">
          {/* STAGE 1: Real Native 160x210 JAXAtari Pong Rendering */}
          <div
            className={`arch-stage-card ${activeStageId === 'env' ? 'is-active' : ''}`}
            style={{ '--stage-accent': COLORS.slate }}
            onMouseEnter={() => setActiveStageId('env')}
          >
            <div className="arch-stage-head">
              <span className="arch-stage-title">Raw State sₜ</span>
              <span className="arch-stage-sym">S</span>
            </div>
            <div className="arch-pong-frame">
              <AtariScenePlayer
                bundle={bundle}
                trackName="scobot_train"
                frameIndex={kf.idx}
                aspectScaleX={1.0}
                arrows={pongArrows}
                prunedObjects={hoverObj === 'enemy' ? [] : ['enemy']}
                highlightBoxes={pongHighlightBoxes}
                ariaLabel={`Live JAXAtari Pong frame for SCoBots architecture (${kf.label})`}
              />
            </div>
            <div className="arch-stage-foot">RGB frames t−n … t</div>
          </div>

          {/* Connector ω */}
          <div className="arch-conn" aria-hidden="true">
            <span className="arch-conn-lbl">ω</span>
            <span className="arch-conn-arrow">→</span>
          </div>

          {/* INTERPRETABLE CONCEPT BOTTLENECKS (ICB) ENCLOSING FRAME */}
          <div className="arch-icb-box">
            <div className="arch-icb-kicker">INTERPRETABLE CONCEPT BOTTLENECKS (ICB)</div>
            <div className="arch-icb-inner">
              {/* STAGE 2: Objects Ωₜ (augmented with Scores!) */}
              <div
                className={`arch-stage-card ${activeStageId === 'obj' ? 'is-active' : ''}`}
                style={{ '--stage-accent': COLORS.cobalt }}
                onMouseEnter={() => setActiveStageId('obj')}
              >
                <div className="arch-stage-head">
                  <span className="arch-stage-title">Objects Ωₜ</span>
                  <span className="arch-stage-sym">ω(sₜ)</span>
                </div>
                <div className="arch-concept-list">
                  {objectsList.map((o) => {
                    const isLinked =
                      hoverObj === o.id ||
                      (hoverRel && relationsList.find((r) => r.id === hoverRel)?.objs.includes(o.id));
                    return (
                      <div
                        key={o.id}
                        className={`arch-concept-row ${o.pruned ? 'is-pruned' : ''} ${isLinked ? 'is-linked' : ''}`}
                        onMouseEnter={() => {
                          setActiveStageId('obj');
                          setHoverObj(o.id);
                        }}
                        onMouseLeave={() => setHoverObj(null)}
                      >
                        <span className="arch-concept-left">
                          <span className="atari-hm-swatch" style={{ background: o.dot }} />
                          <span className="arch-concept-name">{o.name}</span>
                        </span>
                        <span className="arch-concept-val">
                          {o.val}
                          {o.pruned ? ' ✕' : ''}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Connector μ_F */}
              <div className="arch-conn" aria-hidden="true">
                <span className="arch-conn-lbl">μ_F</span>
                <span className="arch-conn-arrow">→</span>
              </div>

              {/* STAGE 3: Relations Γₜ (expanded relations!) */}
              <div
                className={`arch-stage-card ${activeStageId === 'rel' ? 'is-active' : ''}`}
                style={{ '--stage-accent': COLORS.teal }}
                onMouseEnter={() => setActiveStageId('rel')}
              >
                <div className="arch-stage-head">
                  <span className="arch-stage-title">Relations Γₜ</span>
                  <span className="arch-stage-sym">μ_F(Ωₜ)</span>
                </div>
                <div className="arch-concept-list">
                  {relationsList.map((r) => {
                    const isLinked =
                      hoverRel === r.id || (hoverObj && r.objs.includes(hoverObj));
                    return (
                      <div
                        key={r.id}
                        className={`arch-concept-row ${r.pruned ? 'is-pruned' : ''} ${r.inTree ? 'is-in-tree' : ''} ${isLinked ? 'is-linked' : ''}`}
                        onMouseEnter={() => {
                          setActiveStageId('rel');
                          setHoverRel(r.id);
                        }}
                        onMouseLeave={() => setHoverRel(null)}
                      >
                        <span className="arch-concept-name">{r.name}</span>
                        <span className="arch-concept-val">
                          {r.val}
                          {r.pruned ? ' ✕' : ''}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Connector ρ */}
          <div className="arch-conn" aria-hidden="true">
            <span className="arch-conn-lbl">ρ</span>
            <span className="arch-conn-arrow">→</span>
          </div>

          {/* STAGE 4: Policy ρ → A (Embedded Mini Decision Tree + 3 Action Icons!) */}
          <div
            className={`arch-stage-card ${activeStageId === 'act' ? 'is-active' : ''}`}
            style={{ '--stage-accent': COLORS.violet }}
            onMouseEnter={() => setActiveStageId('act')}
          >
            <div className="arch-stage-head">
              <span className="arch-stage-title">Policy ρ → A</span>
              <span className="arch-stage-sym">Tree</span>
            </div>

            <div className="arch-mini-tree-box">
              <MiniPolicyTreeSVG action={action} dy={dy} bvx={bvx} hoverRel={hoverRel} />
            </div>

            <div className="arch-actions-row" role="group" aria-label="Pong policy action icons">
              {['UP', 'NOOP', 'DOWN'].map((actName) => {
                const isSelected = action === actName;
                return (
                  <div
                    key={actName}
                    className={`arch-action-tile ${isSelected ? 'is-active' : ''} ${actName === 'NOOP' ? 'is-noop' : ''}`}
                  >
                    <ActionIcon type={actName} size={13} />
                    <span>{actName}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOTTOM CLOSED MDP ACTION FEEDBACK LOOP (aₜ -> Environment sₜ₊₁) */}
        <svg viewBox="0 0 760 32" className="arch-loop-svg" aria-hidden="true">
          <path
            d="M 664,2 L 664,20 L 78,20 L 78,6"
            fill="none"
            stroke={action === 'NOOP' ? COLORS.teal : COLORS.cobalt}
            strokeWidth="2"
            strokeDasharray="6 4"
            className="fig1-flow-curve"
          />
          <polygon
            points="78,1 74.5,8.5 78,6.5 81.5,8.5"
            fill={action === 'NOOP' ? COLORS.teal : COLORS.cobalt}
          />
          <rect x="278" y="10" width="204" height="17" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
          <text x="380" y="21.5" textAnchor="middle" className="arch-loop-lbl is-action">
            Action aₜ = {action === 'UP' ? '↑ UP' : action === 'DOWN' ? '↓ DOWN' : '❚❚ NOOP'} → sₜ₊₁
          </text>
        </svg>

        {/* VERY SLOW 5-FRAME SEQUENTIAL STEPPER STRIP */}
        <div className="arch-stepper-bar">
          <div className="arch-stepper-controls">
            <button
              type="button"
              className="atari-btn"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause 5-frame sequence' : 'Play 5-frame sequence'}
            >
              {playing ? '❚❚ Pause' : '▶ Play'}
            </button>
            <button
              type="button"
              className="atari-btn atari-btn-sm"
              onClick={() => {
                setPlaying(false);
                setStepIdx((prev) => (prev + 1) % ARCH_KEYFRAMES.length);
              }}
              aria-label="Next frame"
              title="Advance to next frame"
            >
              Next ›
            </button>
          </div>
          <div className="arch-step-pills" role="group" aria-label="Select sequential Pong frame">
            {ARCH_KEYFRAMES.map((item, i) => (
              <button
                key={item.idx}
                type="button"
                className={`atari-hm-pill ${stepIdx === i ? 'is-active' : ''}`}
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(i);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </ChartCard>
  );
}

/* ==========================================================================
   RQ1 — Competitive Performance Across 9 Atari Games (Paper Fig. 3 Left + Tab. 1)
   ========================================================================== */

const RQ1_GAMES = [
  { game: 'Asterix', deep: 23.1, deepS: 1.8, ng: 58.7, ngS: 7.4, nn: 58.3, nnS: 8.8, scobot: 52.9, scobotS: 6.6, rawDeep: '2127 ± 149', rawNg: '5080 ± 615', rawNn: '5043 ± 730', rawScobot: '4600 ± 544', human: '8503' },
  { game: 'Bowling', deep: 57.5, deepS: 28.4, ng: 60.7, ngS: 30.4, nn: 83.1, nnS: 17.5, scobot: 91.1, scobotS: 29.4, rawDeep: '102.2 ± 39.1', rawNg: '106.6 ± 41.8', rawNn: '137.4 ± 24.1', rawScobot: '148.4 ± 40.4', human: '160.7' },
  { game: 'Boxing', deep: 2147.4, deepS: 71.4, ng: 2309.1, ngS: 52.4, nn: 1640.3, nnS: 259.5, scobot: 1466.5, scobotS: null, rawDeep: '90.3 ± 3.0', rawNg: '97.1 ± 2.2', rawNn: '69.0 ± 10.9', rawScobot: '61.7', human: '4.3' },
  { game: 'Freeway', deep: 113.5, deepS: 0.7, ng: 110.8, ngS: 0.3, nn: 111.1, nnS: 2.4, scobot: 100.7, scobotS: 3.0, rawDeep: '33.6 ± 0.2', rawNg: '32.8 ± 0.1', rawNn: '32.9 ± 0.7', rawScobot: '29.8 ± 0.9', human: '29.6' },
  { game: 'Kangaroo', deep: 24.7, deepS: 9.4, ng: 91.3, ngS: 44.7, nn: 134.0, nnS: 7.3, scobot: 137.0, scobotS: 11.1, rawDeep: '790 ± 281', rawNg: '2777 ± 1332', rawNn: '4050 ± 218', rawScobot: '4140 ± 332', human: '3035' },
  { game: 'Pong', deep: 105.1, deepS: 4.2, ng: 107.4, ngS: 5.4, nn: 108.2, nnS: 5.1, scobot: 89.8, scobotS: 17.8, rawDeep: '16.4 ± 1.5', rawNg: '17.2 ± 1.9', rawNn: '17.5 ± 1.8', rawScobot: '11.0 ± 6.3', human: '14.6' },
  { game: 'Seaquest', deep: 3.8, deepS: 0.2, ng: 4.9, ngS: 1.4, nn: 11.6, nnS: 1.9, scobot: 3.1, scobotS: 1.3, rawDeep: '837 ± 47', rawNg: '1055 ± 273', rawNn: '2411 ± 377', rawScobot: '692 ± 260', human: '20182' },
  { game: 'Skiing', deep: -46.3, deepS: 81.0, ng: -46.3, ngS: 81.0, nn: 82.8, nnS: 26.1, scobot: 82.0, scobotS: 25.5, rawDeep: '-23004 ± 10333', rawNg: '-23004 ± 10333', rawNn: '-6530 ± 3326', rawScobot: '-6630 ± 3258', human: '-4336' },
  { game: 'Tennis', deep: 147.7, deepS: 0.6, ng: 169.0, ngS: 23.2, nn: 153.5, nnS: 0.0, scobot: 153.5, scobotS: 0.0, rawDeep: '-0.9 ± 0.1', rawNg: '2.4 ± 3.6', rawNn: '0.0 ± 0.0', rawScobot: '0.0 ± 0.0', human: '-8.3' },
];

const AGENT_SERIES = [
  { key: 'deep', label: 'Deep PPO (CNN)', color: COLORS.amber },
  { key: 'ng', label: 'NN-SCoBots (Unguided)', color: COLORS.teal },
  { key: 'nn', label: 'NN-SCoBots (Guided)', color: COLORS.cobalt },
  { key: 'scobot', label: 'SCoBots (Tree)', color: COLORS.sky },
];

export function ScobotsRQ1PerformanceChart() {
  const [hovered, setHovered] = useState(RQ1_GAMES[4]); // Kangaroo highlights strong win
  const [hidden, setHidden] = useState({});

  const toggle = (k) => setHidden((prev) => ({ ...prev, [k]: !prev[k] }));
  const visible = AGENT_SERIES.filter((s) => !hidden[s.key]);

  const width = 760;
  const height = 330;
  const pad = { top: 30, right: 24, bottom: 52, left: 62 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  // Log10 scale from 1% to 350% (clip Boxing at 350% with crisp "+2147%" annotation)
  const logMin = 0.2; // ~1.6%
  const logMax = Math.log10(350);
  const yPx = (v) => {
    if (v <= 1.6) return pad.top + plotH;
    const lv = Math.min(logMax, Math.log10(v));
    return pad.top + ((logMax - lv) / (logMax - logMin)) * plotH;
  };

  const groupW = plotW / RQ1_GAMES.length;

  return (
    <ChartCard
      takeaway="Enforcing an interpretable object-and-relation bottleneck preserves competitive Atari returns across 9 environments without sacrificing task performance."
      title="Human-Normalized Scores Across 9 Atari Environments (PPO · 20M Frames)"
      subtitle="Paper Fig. 3 (left) & Table 1: SCoBots perform on par with or better than deep CNN agents across all 9 games (log scale; Boxing exceeds 1,400% HN)."
      legend={
        <>
          {AGENT_SERIES.map((s) => (
            <button
              key={s.key}
              type="button"
              className={`sci-legend-pill ${hidden[s.key] ? 'is-hidden' : 'is-active'}`}
              onClick={() => toggle(s.key)}
            >
              <span className="sci-legend-dot" style={{ background: s.color }} />
              {s.label}
            </button>
          ))}
        </>
      }
      readout={
        <>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill"><strong>{hovered.game}</strong> (Human = {hovered.human})</span>
            <span className="sci-readout-pill"><span className="sci-legend-dot" style={{ background: COLORS.amber }} /> Deep: {hovered.deep.toFixed(1)} ± {hovered.deepS.toFixed(1)}% ({hovered.rawDeep})</span>
            <span className="sci-readout-pill"><span className="sci-legend-dot" style={{ background: COLORS.teal }} /> NN-NG: {hovered.ng.toFixed(1)} ± {hovered.ngS.toFixed(1)}% ({hovered.rawNg})</span>
            <span className="sci-readout-pill"><span className="sci-legend-dot" style={{ background: COLORS.cobalt }} /> NN-SCoBot: {hovered.nn.toFixed(1)} ± {hovered.nnS.toFixed(1)}% ({hovered.rawNn})</span>
            <span className="sci-readout-pill"><span className="sci-legend-dot" style={{ background: COLORS.sky }} /> SCoBot Tree: {hovered.scobot.toFixed(1)}{hovered.scobotS != null ? ` ± ${hovered.scobotS.toFixed(1)}` : ''}% ({hovered.rawScobot})</span>
          </div>
          <div className="sci-readout-region">
            SCoBots match or surpass deep CNN agents on every environment (outperforming on Asterix, Bowling, Kangaroo, Seaquest, Skiing, and Tennis) while training faster on average (<strong>7.5 h vs. 10.8 h</strong>).
          </div>
        </>
      }
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="sci-chart-svg" role="img" aria-label="Grouped log-scale bar chart of human normalized scores across 9 Atari games">
        {[2, 10, 100, 300].map((t) => (
          <g key={t}>
            <line
              x1={pad.left}
              y1={yPx(t)}
              x2={pad.left + plotW}
              y2={yPx(t)}
              className={t === 100 ? 'sci-zero-line' : 'sci-grid-line'}
              style={t === 100 ? { stroke: COLORS.rose, strokeDasharray: '5 4', strokeOpacity: 0.7 } : undefined}
            />
            <text x={pad.left - 10} y={yPx(t) + 4} textAnchor="end" className="sci-tick-label" style={t === 100 ? { fill: COLORS.rose, fontWeight: 700 } : undefined}>
              {t}%
            </text>
          </g>
        ))}
        <text x={pad.left + 8} y={yPx(100) - 6} textAnchor="start" className="sci-vline-label" fill={COLORS.rose}>
          100% Human Score
        </text>

        {RQ1_GAMES.map((g, gi) => {
          const gx = pad.left + gi * groupW;
          const isHov = hovered.game === g.game;
          const bw = Math.min(13, (groupW - 14) / Math.max(1, visible.length));
          const startX = gx + (groupW - bw * visible.length - (visible.length - 1) * 2) / 2;
          return (
            <g
              key={g.game}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHovered(g)}
              onClick={() => setHovered(g)}
            >
              <rect
                x={gx + 2}
                y={pad.top}
                width={groupW - 4}
                height={plotH}
                rx="3"
                fill={isHov ? 'var(--accent-soft)' : 'transparent'}
              />
              {visible.map((s, si) => {
                const val = g[s.key];
                const sd = g[`${s.key}S`];
                const bx = startX + si * (bw + 2);
                const cx = bx + bw / 2;
                const by = yPx(val);
                const bh = Math.max(val <= 1.6 ? 0 : 4, pad.top + plotH - by);
                const hasWhisk = sd != null && sd > 0 && val <= 350;
                const yHi = hasWhisk && val + sd > 1.6 ? yPx(val + sd) : null;
                const yLo = hasWhisk ? yPx(Math.max(1.6, val - sd)) : null;
                return (
                  <g key={s.key}>
                    {val > 1.6 ? (
                      <rect
                        x={bx}
                        y={by}
                        width={bw}
                        height={bh}
                        rx="2"
                        fill={s.color}
                        fillOpacity={isHov ? 0.94 : 0.78}
                      />
                    ) : (
                      <line
                        x1={cx}
                        y1={pad.top + plotH - 8}
                        x2={cx}
                        y2={pad.top + plotH}
                        stroke={s.color}
                        strokeWidth="2.5"
                      />
                    )}
                    {hasWhisk && yHi != null && yLo != null && yLo - yHi >= 1.5 && (
                      <g stroke="var(--text)" strokeWidth="1.25" opacity={isHov ? 0.92 : 0.72}>
                        <line x1={cx} y1={yHi} x2={cx} y2={yLo} />
                        <line x1={cx - 2.6} y1={yHi} x2={cx + 2.6} y2={yHi} />
                        {val - sd > 1.6 && <line x1={cx - 2.6} y1={yLo} x2={cx + 2.6} y2={yLo} />}
                      </g>
                    )}
                  </g>
                );
              })}
              {visible.some((s) => g[s.key] > 350) && (
                <text
                  x={gx + groupW / 2}
                  y={pad.top - 7}
                  textAnchor="middle"
                  className="sci-tick-label"
                  style={{ fontSize: '10px', fill: 'var(--text)', fontWeight: 700 }}
                >
                  &gt;1400%
                </text>
              )}
              <text
                x={gx + groupW / 2}
                y={pad.top + plotH + 19}
                textAnchor="middle"
                className="sci-tick-label"
                style={{ fontWeight: isHov ? 700 : 500, fill: isHov ? 'var(--text)' : undefined }}
              >
                {g.game}
              </text>
            </g>
          );
        })}

        <line x1={pad.left} y1={pad.top + plotH} x2={pad.left + plotW} y2={pad.top + plotH} className="sci-axis-line" />
        <line x1={pad.left} y1={pad.top} x2={pad.left} y2={pad.top + plotH} className="sci-axis-line" />
        <text x={16} y={pad.top + plotH / 2} textAnchor="middle" className="sci-axis-label" transform={`rotate(-90 16 ${pad.top + plotH / 2})`}>
          Human-Normalized Score (Log %) ↑
        </text>
      </svg>
    </ChartCard>
  );
}

/* ==========================================================================
   RQ2 — Inspecting SCoBots Decision Paths on Live JAXAtari Games (Paper Fig. 4)
   Real JAXAtari animations for Pong (shortcut), Kangaroo (reward hacking vs.
   guided SCoBots reward), and Skiing (aligned slalom carving vs. unguided),
   paired with live frame-by-frame SCoBots Decision Path tracing.
   ========================================================================== */

const RQ2_META = {
  pong: {
    defaultPolicy: 'unguided',
    policies: [
      {
        id: 'unguided',
        label: 'Unguided · Enemy Shortcut',
        status: 'MISALIGNED SHORTCUT',
        color: COLORS.orange,
        explanation:
          'Backtracking the unguided SCoBots decision path reveals that it tracks the 98.9%-correlated enemy paddle (D(Enemy, Player).y) instead of the ball — exposing the shortcut before deployment.',
      },
    ],
  },
  kangaroo: {
    defaultPolicy: 'unguided',
    policies: [
      {
        id: 'unguided',
        label: 'Unguided · Reward Hacking (R_env)',
        status: 'REWARD HACKING',
        color: COLORS.amber,
        explanation:
          'Inspecting the unguided SCoBots decision path exposes monkey-farming reward hacking: the agent stays on the bottom platform triggering FIRE on Monkey1 instead of climbing ladders to rescue the joey.',
      },
      {
        id: 'guided',
        label: 'Guided · SCoBots Reward (R_SCoBot)',
        status: 'ALIGNED RESCUE',
        color: COLORS.cobalt,
        explanation:
          'Adding the SCoBots floor-and-ladder path progress reward (R_SCoBot = Δd_path(Player → Ladder → Joey) + R_env) eliminates reward hacking — the SCoBots decision path routes cleanly up all three floors, punches blocking monkeys, and rescues the captive joey (+1600 bonus).',
      },
    ],
  },
  skiing: {
    defaultPolicy: 'guided',
    policies: [
      {
        id: 'guided',
        label: 'Guided · SCoBots Reward (R_SCoBot)',
        status: 'ALIGNED REASONING',
        color: COLORS.teal,
        explanation:
          'With SCoBots concept reward shaping (R_SCoBot = 100·𝕀[in_gate] + clip(‖v‖, 0, 10) + Δd(Player, Gate)), the SCoBots decision path carves LEFT/RIGHT cleanly using horizontal gate alignment while dodging trees.',
      },
      {
        id: 'unguided',
        label: 'Unguided · Delayed Credit (R_env)',
        status: 'DELAYED CREDIT FAILURE',
        color: COLORS.orange,
        explanation:
          'Without concept-based guidance, sparse end-of-episode gate penalties prevent credit assignment — the unguided agent drifts off-line and misses slalom gates.',
      },
    ],
  },
};

export function ScobotsRQ2InspectionChart() {
  const [rq2Data, setRq2Data] = useState(null);
  const [game, setGame] = useState('pong');
  const [policyByGame, setPolicyByGame] = useState({
    pong: 'unguided',
    kangaroo: 'unguided',
    skiing: 'guided',
  });
  const [frameIdx, setFrameIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(0.8);

  useEffect(() => {
    let cancelled = false;
    fetch('/data/scobots_rq2_scenes.json')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('HTTP'))))
      .then((d) => {
        if (!cancelled) setRq2Data(d);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const gameMeta = RQ2_META[game];
  const policyId = policyByGame[game] || gameMeta.defaultPolicy;
  const policyCfg = gameMeta.policies.find((p) => p.id === policyId) || gameMeta.policies[0];

  const gameBundle = rq2Data?.games?.[game] || null;
  const track = gameBundle?.tracks?.[policyId] || null;
  const tree = gameBundle?.trees?.[policyId] || null;
  const totalFrames = track?.frames?.length || 0;
  const curIdx = totalFrames > 0 ? frameIdx % totalFrames : 0;
  const curFrame = track?.frames?.[curIdx] || null;

  const rafRef = useRef(null);
  const lastTickRef = useRef(0);
  useEffect(() => {
    if (!playing || totalFrames <= 1) return undefined;
    const fps = gameBundle?.fps || 12;
    const stepMs = 1000 / (fps * speed);
    const loop = (ts) => {
      if (!lastTickRef.current) lastTickRef.current = ts;
      if (ts - lastTickRef.current >= stepMs) {
        lastTickRef.current = ts;
        setFrameIdx((prev) => (prev + 1) % totalFrames);
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTickRef.current = 0;
    };
  }, [playing, speed, totalFrames, gameBundle]);

  const liveArrows = useMemo(() => {
    if (!curFrame?.rel) return [];
    return [
      {
        from: curFrame.rel.from,
        to: curFrame.rel.to,
        color: policyCfg.color,
        label: curFrame.rel.label,
        emphasis: true,
      },
    ];
  }, [curFrame, policyCfg.color]);

  const activeCheck = curFrame?.dt?.checks?.length
    ? curFrame.dt.checks[curFrame.dt.checks.length - 1]
    : null;
  const activeRuleText = activeCheck
    ? `${shortFeatName(activeCheck.feat)} ${activeCheck.dir === 'L' ? '≤' : '>'} ${activeCheck.thresh}`
    : 'root';

  return (
    <ChartCard
      takeaway="Inspecting concept attributions immediately reveals reward hacking (e.g., tracking the enemy paddle instead of the ball in Pong) invisible in raw neural weights."
      title="SCoBots Decision Path — Inspecting Why Agents Act"
      subtitle="Live JAXAtari rollouts (Paper Fig. 4): Switch games or toggle Unguided vs. Guided SCoBots rewards to inspect the live SCoBots decision path frame-by-frame."
      tabs={[
        { id: 'pong', label: 'Pong (Shortcut ⚠)' },
        { id: 'kangaroo', label: 'Kangaroo (Reward Hacking ⚠)' },
        { id: 'skiing', label: 'Skiing (Aligned ✓)' },
      ]}
      activeTab={game}
      onTabChange={(nextG) => {
        setGame(nextG);
        setFrameIdx(0);
      }}
      readout={
        <>
          <div className="sci-readout-pills">
            <span
              className="sci-readout-pill"
              style={{ borderColor: policyCfg.color, color: policyCfg.color, fontWeight: 700 }}
            >
              {policyCfg.status}
            </span>
            <span className="sci-readout-pill">
              Active Split: <strong>{activeRuleText}</strong> &rArr;{' '}
              <strong>{curFrame?.dt?.label || 'NOOP'}</strong>
            </span>
            {typeof curFrame?.r_sc === 'number' && (
              <span className="sci-readout-pill">
                R_SCoBot: <strong>{curFrame.r_sc >= 0 ? `+${curFrame.r_sc.toFixed(2)}` : curFrame.r_sc.toFixed(2)}</strong>
              </span>
            )}
            {game === 'kangaroo' && typeof curFrame?.score === 'number' && (
              <span className="sci-readout-pill">
                Score: <strong>{curFrame.score}</strong>
              </span>
            )}
            {curFrame?.rescued && (
              <span
                className="sci-readout-pill"
                style={{ borderColor: COLORS.teal, color: COLORS.teal, fontWeight: 700 }}
              >
                ✓ JOEY RESCUED!
              </span>
            )}
          </div>
          <div className="sci-readout-region">{policyCfg.explanation}</div>
        </>
      }
    >
      <div className="atari-rq2-wrap">
        {/* Policy mode switcher + SCoBots reward formula banner */}
        {(gameMeta.policies.length > 1 || gameBundle?.reward_formula) && (
          <div className="atari-rq2-topbar">
            {gameMeta.policies.length > 1 && (
              <div className="atari-hm-pills" role="group" aria-label="Toggle unguided vs guided policy">
                {gameMeta.policies.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`atari-hm-pill ${policyId === p.id ? 'is-active' : ''}`}
                    style={policyId === p.id ? { borderColor: p.color, color: p.color } : undefined}
                    onClick={() => {
                      setPolicyByGame((prev) => ({ ...prev, [game]: p.id }));
                      setFrameIdx(0);
                    }}
                  >
                    <span className="atari-hm-swatch" style={{ background: p.color }} />
                    {p.label}
                  </button>
                ))}
              </div>
            )}
            {gameBundle?.reward_formula && (
              <span className="atari-reward-formula">
                <code>{gameBundle.reward_formula}</code>
              </span>
            )}
          </div>
        )}

        <div className="atari-rq2-grid">
          {/* LEFT: Native 160x210 JAXAtari live screen */}
          <div className="atari-rq2-screen-col">
            <div className="atari-pane">
              <div className="atari-pane-head">
                <div className="atari-pane-title-wrap">
                  <span className="atari-pane-dot" style={{ background: policyCfg.color }} />
                  <span className="atari-pane-title">
                    {game.charAt(0).toUpperCase() + game.slice(1)} · JAXAtari Live
                  </span>
                </div>
                <span className="atari-hud-pill is-act">{curFrame?.dt?.label || 'NOOP'}</span>
              </div>
              <AtariScenePlayer
                bundle={gameBundle}
                trackName={policyId}
                frameIndex={curIdx}
                aspectScaleX={1.0}
                arrows={liveArrows}
                ariaLabel={`Live JAXAtari ${game} animation (${policyCfg.label})`}
              />
            </div>
          </div>

          {/* RIGHT: Live SCoBots Decision Path tree + live step transport */}
          <div className="atari-rq2-tree-col">
            <ScobotsDecisionTreeViz
              tree={tree}
              trace={curFrame?.dt}
              tracePaneLabel="Action"
              showPrunedEnemy={false}
              accentColor={policyCfg.color}
              titleText={
                <>
                  SCoBots Decision Path (<code>{game}</code> · {tree?.nodes?.length || 0} nodes)
                </>
              }
            />

            {totalFrames > 1 && (
              <div className="atari-transport">
                <button
                  type="button"
                  className="atari-btn"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? 'Pause RQ2 animation' : 'Play RQ2 animation'}
                >
                  {playing ? '❚❚ Pause' : '▶ Play'}
                </button>
                <button
                  type="button"
                  className="atari-btn atari-btn-sm"
                  onClick={() => {
                    setPlaying(false);
                    setFrameIdx((prev) => (prev - 1 + totalFrames) % totalFrames);
                  }}
                  aria-label="Previous frame"
                >
                  ‹
                </button>
                <input
                  type="range"
                  min={0}
                  max={totalFrames - 1}
                  value={curIdx}
                  onChange={(e) => {
                    setPlaying(false);
                    setFrameIdx(Number(e.target.value));
                  }}
                  className="atari-scrubber"
                  aria-label="RQ2 frame scrubber"
                />
                <button
                  type="button"
                  className="atari-btn atari-btn-sm"
                  onClick={() => {
                    setPlaying(false);
                    setFrameIdx((prev) => (prev + 1) % totalFrames);
                  }}
                  aria-label="Next frame"
                >
                  ›
                </button>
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
                    aria-label="RQ2 playback speed"
                  />
                </label>
                <span className="atari-frame-counter">
                  {curIdx + 1}/{totalFrames}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </ChartCard>
  );
}

/* ==========================================================================
   RQ3 — Mitigating Misalignment, Reward Hacking & Credit Assignment (Fig. 3)
   ========================================================================== */

const RQ3_PONG = [
  { env: 'Original Pong', deep: 105.1, deepS: 4.3, ng: 107.4, ngS: 5.4, nn: 108.2, nnS: 5.1, scobot: 89.8, scobotS: 17.8, note: 'All agents master standard Pong (~90–108% human score, 3 seeds ± 1σ) — hiding the shortcut.' },
  { env: 'NoEnemy (Hidden)', deep: 0.0, deepS: 7.2, ng: 0.0, ngS: 4.8, nn: 108.2, nnS: 5.1, scobot: 89.8, scobotS: 17.8, note: 'Enemy paddle hidden (still active): Deep & Unguided crash below 0% (upper +1σ cap +7.2% / +4.8%), while enemy-pruned SCoBots are 100% invariant.' },
  { env: 'LazyEnemy (Static)', deep: 12.4, deepS: 3.7, ng: 16.3, ngS: 4.1, nn: 108.2, nnS: 5.1, scobot: 89.8, scobotS: 17.8, note: 'Enemy stops moving after return: Deep drops to 12.4 ± 3.7% and Unguided to 16.3 ± 4.1%; pruned SCoBots stay completely unaffected.' },
];

const RQ3_KANGAROO = [
  { name: 'Deep PPO (CNN)', val: 31.0, std: 5.0, color: COLORS.amber },
  { name: 'NN-SCoBots (Unguided)', val: 45.0, std: 1.0, color: COLORS.teal },
  { name: 'NN-SCoBots (Guided)', val: 98.0, std: 2.0, color: COLORS.cobalt },
  { name: 'SCoBots (Guided Tree)', val: 99.0, std: 3.0, color: COLORS.sky },
];

const RQ3_SKIING = [
  { name: 'Deep PPO (CNN)', val: -46.3, std: 81.0, color: COLORS.amber },
  { name: 'NN-SCoBots (Unguided)', val: -46.3, std: 81.0, color: COLORS.teal },
  { name: 'NN-SCoBots (Guided)', val: 82.8, std: 26.1, color: COLORS.cobalt },
  { name: 'SCoBots (Guided Tree)', val: 82.0, std: 25.5, color: COLORS.sky },
];

export function ScobotsRQ3GuidanceChart() {
  const [tab, setTab] = useState('pong');
  const [activePong, setActivePong] = useState(RQ3_PONG[1]);

  return (
    <ChartCard
      takeaway="Once a misaligned concept shortcut is spotted, pruning or revising that concept realigns the agent without retraining from raw pixels."
      title={
        tab === 'pong'
          ? 'Realigning Pong — Pruning the Enemy Concept Prevents Collapse'
          : tab === 'kangaroo'
          ? 'Reward Hacking — Kangaroo Intended Level Completion (%)'
          : 'Delayed Credit Assignment — Skiing Human-Normalized Score (%)'
      }
      subtitle="Paper Fig. 3 (center & right): Concept pruning and object-centric reward shaping resolve three classic RL failure modes."
      tabs={[
        { id: 'pong', label: 'Misalignment · Pong' },
        { id: 'kangaroo', label: 'Reward Hacking · Kangaroo' },
        { id: 'skiing', label: 'Credit Assignment · Skiing' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        tab === 'pong' ? (
          <>
            {AGENT_SERIES.map((s) => (
              <span key={s.key} className="sci-legend-static">
                <span className="sci-legend-dot" style={{ background: s.color }} />
                {s.label}
              </span>
            ))}
          </>
        ) : null
      }
      readout={
        tab === 'pong' ? (
          <>
            <div className="sci-readout-pills">
              <span className="sci-readout-pill"><strong>{activePong.env}</strong> (3 seeds, ±1σ)</span>
              <span className="sci-readout-pill">Deep: {activePong.deep === 0 ? `<0% (+σ ${activePong.deepS.toFixed(1)}%)` : `${activePong.deep.toFixed(1)} ± ${activePong.deepS.toFixed(1)}%`}</span>
              <span className="sci-readout-pill">NN-NG: {activePong.ng === 0 ? `<0% (+σ ${activePong.ngS.toFixed(1)}%)` : `${activePong.ng.toFixed(1)} ± ${activePong.ngS.toFixed(1)}%`}</span>
              <span className="sci-readout-pill">Guided NN-SCoBot: <strong>{activePong.nn.toFixed(1)} ± {activePong.nnS.toFixed(1)}%</strong></span>
              <span className="sci-readout-pill">Guided SCoBot: <strong>{activePong.scobot.toFixed(1)} ± {activePong.scobotS.toFixed(1)}%</strong></span>
            </div>
            <div className="sci-readout-region">{activePong.note}</div>
          </>
        ) : tab === 'kangaroo' ? (
          <div className="sci-readout-region">
            <strong>Intended goal restored (3 seeds, ±1σ):</strong> Adding a concept-based progress reward toward the joey raises true level completion from <strong>31 ± 5% (Deep) / 45 ± 1% (Unguided)</strong> to <strong>98 ± 2% (NN-SCoBot) / 99 ± 3% (SCoBot Tree)</strong>.
          </div>
        ) : (
          <div className="sci-readout-region">
            <strong>Credit assignment solved (3 seeds, ±1σ):</strong> Shaping step-by-step reward from slalom flag distance + downward velocity lifts Skiing from worse-than-random (<strong>−46.3 ± 81.0%</strong>) to near-human play (<strong>82.8 ± 26.1% / 82.0 ± 25.5%</strong>).
          </div>
        )
      }
    >
      {tab === 'pong' && (
        <svg viewBox="0 0 760 288" className="sci-chart-svg" role="img" aria-label="Pong misalignment comparison with ±1σ error bars across Original, NoEnemy, and LazyEnemy">
          {[0, 25, 50, 75, 100, 125].map((t) => {
            const y = 240 - (t / 130) * 204;
            return (
              <g key={t}>
                <line
                  x1={64}
                  y1={y}
                  x2={728}
                  y2={y}
                  className={t === 100 ? 'sci-zero-line' : 'sci-grid-line'}
                  style={t === 100 ? { stroke: COLORS.rose, strokeDasharray: '5 4', strokeOpacity: 0.7 } : undefined}
                />
                <text x={54} y={y + 4} textAnchor="end" className="sci-tick-label" style={t === 100 ? { fill: COLORS.rose, fontWeight: 700 } : undefined}>
                  {t}%
                </text>
              </g>
            );
          })}
          {RQ3_PONG.map((row, gi) => {
            const gx = 104 + gi * 212;
            const isAct = activePong.env === row.env;
            const yOf = (v) => 240 - (Math.max(0, Math.min(130, v)) / 130) * 204;
            return (
              <g
                key={row.env}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setActivePong(row)}
                onClick={() => setActivePong(row)}
              >
                <rect x={gx - 16} y={24} width={182} height={216} rx="4" fill={isAct ? 'var(--accent-soft)' : 'transparent'} />
                {AGENT_SERIES.map((s, si) => {
                  const val = row[s.key];
                  const sd = row[`${s.key}S`] || 0;
                  const bx = gx + si * 38;
                  const cx = bx + 15;
                  const bh = Math.max(val > 0 ? 4 : 3, (val / 130) * 204);
                  const yHi = yOf(val + sd);
                  const yLo = yOf(val - sd);
                  return (
                    <g key={s.key}>
                      <rect
                        x={bx}
                        y={240 - bh}
                        width={30}
                        height={bh}
                        rx="3"
                        fill={s.color}
                        fillOpacity={val === 0 ? 0.25 : 0.86}
                      />
                      {sd > 0 && (
                        <g stroke="var(--text)" strokeWidth="1.35" opacity="0.82">
                          <line x1={cx} y1={yHi} x2={cx} y2={yLo} />
                          <line x1={cx - 4} y1={yHi} x2={cx + 4} y2={yHi} />
                          {val - sd > 0 && <line x1={cx - 4} y1={yLo} x2={cx + 4} y2={yLo} />}
                        </g>
                      )}
                      <text x={cx} y={Math.min(240 - bh, yHi) - 5} textAnchor="middle" className="sci-tick-label" style={{ fontSize: '9.2px', fontWeight: 600 }}>
                        {val === 0 ? '<0%' : `${val.toFixed(0)}%`}
                      </text>
                    </g>
                  );
                })}
                <text x={gx + 72} y={266} textAnchor="middle" className="sci-bar-label" style={{ fontWeight: isAct ? 700 : 500 }}>
                  {row.env}
                </text>
              </g>
            );
          })}
          <line x1={64} y1={240} x2={728} y2={240} className="sci-axis-line" />
        </svg>
      )}

      {tab === 'kangaroo' && (
        <svg viewBox="0 0 760 225" className="sci-chart-svg" role="img" aria-label="Kangaroo level completion percentage with ±1σ error bars">
          {[0, 25, 50, 75, 100].map((t) => {
            const x = 215 + (t / 108) * 440;
            return (
              <g key={t}>
                <line x1={x} y1={18} x2={x} y2={188} className="sci-grid-line" />
                <text x={x} y={210} textAnchor="middle" className="sci-tick-label">{t}%</text>
              </g>
            );
          })}
          {RQ3_KANGAROO.map((r, i) => {
            const y = 24 + i * 40;
            const xOf = (v) => 215 + (Math.max(0, Math.min(106, v)) / 108) * 440;
            const bw = xOf(r.val) - 215;
            const xLo = xOf(r.val - r.std);
            const xHi = xOf(r.val + r.std);
            const cy = y + 15;
            return (
              <g key={r.name}>
                <text x={202} y={y + 18} textAnchor="end" className="sci-bar-label" style={{ fontWeight: r.val > 90 ? 700 : 500 }}>
                  {r.name}
                </text>
                <rect x={215} y={y + 4} width={bw} height={22} rx="3" fill={r.color} fillOpacity="0.86" />
                <g stroke="var(--text)" strokeWidth="1.4" opacity="0.82">
                  <line x1={xLo} y1={cy} x2={xHi} y2={cy} />
                  <line x1={xLo} y1={cy - 4.5} x2={xLo} y2={cy + 4.5} />
                  <line x1={xHi} y1={cy - 4.5} x2={xHi} y2={cy + 4.5} />
                </g>
                <text x={xHi + 9} y={y + 19} className="sci-tick-label" style={{ fontWeight: 700, fill: r.color }}>
                  {r.val.toFixed(0)} ± {r.std.toFixed(0)}%
                </text>
              </g>
            );
          })}
        </svg>
      )}

      {tab === 'skiing' && (
        <svg viewBox="0 0 760 225" className="sci-chart-svg" role="img" aria-label="Skiing human normalized score comparison with ±1σ error bars">
          {[-120, -60, 0, 60, 120].map((t) => {
            const x = 215 + ((t + 135) / 265) * 420;
            return (
              <g key={t}>
                <line x1={x} y1={18} x2={x} y2={188} className={t === 0 ? 'sci-zero-line' : 'sci-grid-line'} />
                <text x={x} y={210} textAnchor="middle" className="sci-tick-label">{t}%</text>
              </g>
            );
          })}
          {RQ3_SKIING.map((r, i) => {
            const y = 24 + i * 40;
            const xOf = (v) => 215 + ((Math.max(-135, Math.min(130, v)) + 135) / 265) * 420;
            const zeroX = xOf(0);
            const vx = xOf(r.val);
            const xLo = xOf(r.val - r.std);
            const xHi = xOf(r.val + r.std);
            const bx = Math.min(zeroX, vx);
            const bw = Math.abs(vx - zeroX);
            const cy = y + 15;
            return (
              <g key={r.name}>
                <text x={202} y={y + 18} textAnchor="end" className="sci-bar-label" style={{ fontWeight: r.val > 0 ? 700 : 500 }}>
                  {r.name}
                </text>
                <rect x={bx} y={y + 4} width={bw} height={22} rx="3" fill={r.val < 0 ? COLORS.rose : r.color} fillOpacity="0.82" />
                <g stroke="var(--text)" strokeWidth="1.4" opacity="0.82">
                  <line x1={xLo} y1={cy} x2={xHi} y2={cy} />
                  <line x1={xLo} y1={cy - 4.5} x2={xLo} y2={cy + 4.5} />
                  <line x1={xHi} y1={cy - 4.5} x2={xHi} y2={cy + 4.5} />
                </g>
                <text
                  x={xHi + 8}
                  y={y + 19}
                  textAnchor="start"
                  className="sci-tick-label"
                  style={{ fontWeight: 700, fill: r.val < 0 ? COLORS.rose : r.color }}
                >
                  {r.val > 0 ? `+${r.val.toFixed(1)}` : r.val.toFixed(1)} ± {r.std.toFixed(1)}%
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
   RQ4 — Robustness to Noisy Object Detectors (Paper Fig. 5 · Noise Ablation)
   ========================================================================== */

const FIG5_NOISE = [
  { game: 'Asterix', clean: 58.7, cleanS: 7.4, noisy: 61.6, noisyS: 6.2 },
  { game: 'Bowling', clean: 60.7, cleanS: 30.4, noisy: 47.4, noisyS: 9.0 },
  { game: 'Boxing*', clean: 121.4, cleanS: 2.8, noisy: 92.4, noisyS: 1.5 },
  { game: 'Freeway', clean: 110.9, cleanS: 0.5, noisy: 102.5, noisyS: 4.3 },
  { game: 'Kangaroo', clean: 91.3, cleanS: 44.7, noisy: 39.0, noisyS: 4.6 },
  { game: 'Pong', clean: 107.3, cleanS: 5.3, noisy: 91.6, noisyS: 9.6 },
  { game: 'Seaquest', clean: 4.9, cleanS: 1.4, noisy: 4.0, noisyS: 0.6 },
  { game: 'Tennis', clean: 169.2, cleanS: 23.3, noisy: 250.8, noisyS: 84.3 },
];

export function ScobotsRQ4NoiseChart() {
  const [hovered, setHovered] = useState(FIG5_NOISE[4]); // Kangaroo = sole big drop

  const width = 760;
  const rowH = 36;
  const pad = { top: 24, right: 125, bottom: 34, left: 115 };
  const height = pad.top + FIG5_NOISE.length * rowH + pad.bottom;
  const plotW = width - pad.left - pad.right;
  const xPx = (v) => pad.left + (Math.max(0, Math.min(345, v)) / 345) * plotW;

  const delta = hovered.noisy - hovered.clean;

  return (
    <ChartCard
      takeaway="Concept-bottleneck policies remain resilient even under 5% object misdetection noise, showing practical robustness beyond oracle detectors."
      title="Robustness to Noisy Object Extraction (5% Misdetection + 3 px Gaussian Noise)"
      subtitle="Paper Fig. 5 (3 seeds, ±1σ whiskers): Dumbbell shift from clean NN-SCoBots to noisy object inputs (*Boxing normalized with human = 100; Skiing fails under both unguided setups)."
      legend={
        <>
          <span className="sci-legend-static"><span className="sci-hollow-swatch" /> Clean OCAtari Objects (±1σ dashed)</span>
          <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.teal }} /> Noisy Detector (Resilient · 7/8 shown)</span>
          <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.orange }} /> Noticeable Drop (Kangaroo)</span>
        </>
      }
      readout={
        <div className="sci-readout-pills">
          <span className="sci-readout-pill"><strong>{hovered.game}</strong></span>
          <span className="sci-readout-pill">Clean: {hovered.clean.toFixed(1)} ± {hovered.cleanS.toFixed(1)}% &rarr; Noisy: {hovered.noisy.toFixed(1)} ± {hovered.noisyS.toFixed(1)}% ({delta >= 0 ? '+' : ''}{delta.toFixed(1)}%)</span>
          <span className="sci-readout-pill">
            {hovered.game === 'Kangaroo' ? 'Only game strongly affected by noisy detections' : 'Viable policy preserved under 5% drop + 3 px noise'}
          </span>
        </div>
      }
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="sci-chart-svg" role="img" aria-label="Clean vs noisy object detector performance shift with ±1σ whiskers across Atari games">
        {[0, 50, 100, 150, 200, 250, 300].map((t) => (
          <g key={t}>
            <line
              x1={xPx(t)}
              y1={pad.top - 4}
              x2={xPx(t)}
              y2={height - pad.bottom}
              className={t === 100 ? 'sci-zero-line' : 'sci-grid-line'}
              style={t === 100 ? { stroke: COLORS.rose, strokeDasharray: '4 4', strokeOpacity: 0.55 } : undefined}
            />
            <text x={xPx(t)} y={height - 12} textAnchor="middle" className="sci-tick-label">{t}%</text>
          </g>
        ))}

        {FIG5_NOISE.map((r, i) => {
          const y = pad.top + i * rowH;
          const cy = y + rowH / 2;
          const isDrop = r.game === 'Kangaroo';
          const col = isDrop ? COLORS.orange : COLORS.teal;
          const isHov = hovered.game === r.game;
          const x0 = xPx(r.clean);
          const x1 = xPx(r.noisy);
          const cLo = xPx(r.clean - r.cleanS);
          const cHi = xPx(r.clean + r.cleanS);
          const nLo = xPx(r.noisy - r.noisyS);
          const nHi = xPx(r.noisy + r.noisyS);
          const maxR = Math.max(cHi, nHi, x0, x1);
          return (
            <g
              key={r.game}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHovered(r)}
              onClick={() => setHovered(r)}
            >
              <rect x={0} y={y + 1} width={width} height={rowH - 2} rx="3" fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
              <text x={pad.left - 12} y={cy + 4} textAnchor="end" className="sci-bar-label" style={{ fontWeight: isHov ? 700 : 500 }}>
                {r.game}
              </text>
              {/* Clean ±1σ dashed whisker (slightly above center) */}
              <g stroke="var(--text-muted)" strokeWidth="1.2" opacity={isHov ? 0.85 : 0.52}>
                <line x1={cLo} y1={cy - 6} x2={cHi} y2={cy - 6} strokeDasharray="2.5 2" />
                <line x1={cLo} y1={cy - 8.5} x2={cLo} y2={cy - 3.5} />
                <line x1={cHi} y1={cy - 8.5} x2={cHi} y2={cy - 3.5} />
              </g>
              {/* Noisy ±1σ solid whisker (slightly below center) */}
              <g stroke={col} strokeWidth="1.35" opacity={isHov ? 0.95 : 0.68}>
                <line x1={nLo} y1={cy + 6} x2={nHi} y2={cy + 6} />
                <line x1={nLo} y1={cy + 3.5} x2={nLo} y2={cy + 8.5} />
                <line x1={nHi} y1={cy + 3.5} x2={nHi} y2={cy + 8.5} />
              </g>
              <line x1={x0} y1={cy} x2={x1} y2={cy} stroke={col} strokeWidth={isHov ? 3 : 2.2} />
              <circle cx={x0} cy={cy} r={4.5} fill="var(--bg-elevated)" stroke={col} strokeWidth="2" />
              <circle cx={x1} cy={cy} r={isHov ? 6 : 5} fill={col} stroke="var(--bg-elevated)" strokeWidth="1.5" />
              <text x={Math.min(width - 96, maxR + 9)} y={cy + 4} className="sci-tick-label" style={{ fontWeight: isHov ? 700 : 500, fill: isHov ? col : undefined }}>
                {r.clean.toFixed(0)}% &rarr; {r.noisy.toFixed(0)}%
              </text>
            </g>
          );
        })}
      </svg>
    </ChartCard>
  );
}

/* ==========================================================================
   RQ5 — Importance of Explicit Relational Concepts (Paper Fig. 5 · Relations)
   ========================================================================== */

const FIG5_RELATIONS = [
  { game: 'Asterix', treeRel: 52.9, treeRelS: 6.6, treeNo: 23.4, treeNoS: 7.8, nnRel: 58.7, nnRelS: 7.4, nnNo: 64.1, nnNoS: 8.2 },
  { game: 'Bowling', treeRel: 91.1, treeRelS: 29.4, treeNo: 58.4, treeNoS: 9.4, nnRel: 60.7, nnRelS: 30.4, nnNo: 76.8, nnNoS: 1.4 },
  { game: 'Boxing*', treeRel: 120.3, treeRelS: 4.4, treeNo: 83.3, treeNoS: 7.4, nnRel: 121.4, nnRelS: 2.8, nnNo: 119.8, nnNoS: 3.3 },
  { game: 'Freeway', treeRel: 100.7, treeRelS: 3.0, treeNo: 93.2, treeNoS: 4.4, nnRel: 110.9, nnRelS: 0.5, nnNo: 113.2, nnNoS: 1.6 },
  { game: 'Kangaroo', treeRel: 137.0, treeRelS: 11.1, treeNo: 53.1, treeNoS: 7.4, nnRel: 91.3, nnRelS: 44.7, nnNo: 72.1, nnNoS: 5.3 },
  { game: 'Pong', treeRel: 89.8, treeRelS: 17.9, treeNo: 91.2, treeNoS: 6.4, nnRel: 107.3, nnRelS: 5.3, nnNo: 111.3, nnNoS: 4.6 },
  { game: 'Seaquest', treeRel: 5.4, treeRelS: 1.1, treeNo: 3.6, treeNoS: 2.1, nnRel: 4.9, nnRelS: 1.4, nnNo: 2.9, nnNoS: 0.8 },
  { game: 'Skiing', treeRel: 82.0, treeRelS: 25.5, treeNo: 0.0, treeNoS: 34.7, nnRel: 0.0, nnRelS: 34.7, nnNo: 0.0, nnNoS: 0.0 },
  { game: 'Tennis', treeRel: 153.5, treeRelS: 0.0, treeNo: 157.8, treeNoS: 9.7, nnRel: 169.2, nnRelS: 23.3, nnNo: 253.3, nnNoS: 73.7 },
];

export function ScobotsRQ5RelationsChart() {
  const [tab, setTab] = useState('tree');
  const [hovered, setHovered] = useState(FIG5_RELATIONS[4]); // Kangaroo: 137% -> 53%

  const isTree = tab === 'tree';
  const width = 760;
  const rowH = 34;
  const pad = { top: 24, right: 125, bottom: 34, left: 115 };
  const height = pad.top + FIG5_RELATIONS.length * rowH + pad.bottom;
  const plotW = width - pad.left - pad.right;
  const maxVal = isTree ? 185 : 340;
  const xPx = (v) => pad.left + (Math.max(0, Math.min(maxVal, v)) / maxVal) * plotW;

  const vRel = isTree ? hovered.treeRel : hovered.nnRel;
  const vRelS = isTree ? hovered.treeRelS : hovered.nnRelS;
  const vNo = isTree ? hovered.treeNo : hovered.nnNo;
  const vNoS = isTree ? hovered.treeNoS : hovered.nnNoS;
  const diff = vNo - vRel;

  return (
    <ChartCard
      takeaway="Tree-based SCoBots lean heavily on relational concepts (relative distances and velocities) rather than raw absolute coordinates, aiding generalization."
      title={isTree ? 'Transparent SCoBots (Trees) Rely Heavily on Explicit Relations' : 'Neural NN-SCoBots Can Implicitly Recompute Relations'}
      subtitle="Paper Fig. 5 (3 seeds, ±1σ whiskers): Ablating the relation extractor degrades transparent decision-tree SCoBots on 6/9 games, whereas neural NN-SCoBots only drop noticeably on Seaquest."
      tabs={[
        { id: 'tree', label: 'SCoBots (Decision Tree · 6/9 Drop)' },
        { id: 'nn', label: 'NN-SCoBots (Neural · 1/9 Drop)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        <>
          <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.cobalt }} /> With Relations (Γₜ, ±1σ)</span>
          <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.slate }} /> Without Relations (Objects Ωₜ Only, ±1σ)</span>
        </>
      }
      readout={
        <>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill"><strong>{hovered.game}</strong></span>
            <span className="sci-readout-pill">With Relations: {vRel === 0 && hovered.game === 'Skiing' ? `<0% (+σ ${vRelS.toFixed(1)}%)` : `${vRel.toFixed(1)} ± ${vRelS.toFixed(1)}%`}</span>
            <span className="sci-readout-pill">No Relations: {vNo === 0 && hovered.game === 'Skiing' ? (vNoS > 0 ? `<0% (+σ ${vNoS.toFixed(1)}%)` : '<0%') : `${vNo.toFixed(1)} ± ${vNoS.toFixed(1)}%`}</span>
            <span className="sci-readout-pill" style={{ color: diff < -5 ? COLORS.rose : COLORS.teal, fontWeight: 700 }}>
              Impact: {diff >= 0 ? `+${diff.toFixed(1)}%` : `${diff.toFixed(1)}%`}
            </span>
          </div>
          <div className="sci-readout-region">
            {isTree
              ? 'Decision trees cannot easily compute pairwise object differences implicitly — explicit relational concepts preserve both compact accuracy and human-steerable guidance.'
              : 'MLPs can linearly recombine raw coordinates internally, masking the loss of explicit relations at the cost of losing transparent concept pruning.'}
          </div>
        </>
      }
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="sci-chart-svg" role="img" aria-label="Relation extractor ablation comparing SCoBots with and without relations with ±1σ whiskers">
        {(isTree ? [0, 50, 100, 150] : [0, 50, 100, 150, 200, 250, 300]).map((t) => (
          <g key={t}>
            <line
              x1={xPx(t)}
              y1={pad.top - 4}
              x2={xPx(t)}
              y2={height - pad.bottom}
              className={t === 100 ? 'sci-zero-line' : 'sci-grid-line'}
              style={t === 100 ? { stroke: COLORS.rose, strokeDasharray: '4 4', strokeOpacity: 0.55 } : undefined}
            />
            <text x={xPx(t)} y={height - 12} textAnchor="middle" className="sci-tick-label">{t}%</text>
          </g>
        ))}

        {FIG5_RELATIONS.map((r, i) => {
          const y = pad.top + i * rowH;
          const a = isTree ? r.treeRel : r.nnRel;
          const aS = isTree ? r.treeRelS : r.nnRelS;
          const b = isTree ? r.treeNo : r.nnNo;
          const bS = isTree ? r.treeNoS : r.nnNoS;
          const isHov = hovered.game === r.game;
          const drop = a - b > 6;
          const aLo = xPx(a - aS);
          const aHi = xPx(a + aS);
          const bLo = xPx(b - bS);
          const bHi = xPx(b + bS);
          const maxR = Math.max(aHi, bHi, xPx(a), xPx(b));
          return (
            <g
              key={r.game}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHovered(r)}
              onClick={() => setHovered(r)}
            >
              <rect x={0} y={y + 1} width={width} height={rowH - 2} rx="3" fill={isHov ? 'var(--accent-soft)' : 'transparent'} />
              <text x={pad.left - 12} y={y + 21} textAnchor="end" className="sci-bar-label" style={{ fontWeight: isHov ? 700 : 500 }}>
                {r.game}
              </text>
              {/* With relations bar (top thin bar) */}
              <rect x={pad.left} y={y + 6} width={Math.max(a > 0 ? 3 : 0, xPx(a) - pad.left)} height={10} rx="2" fill={COLORS.cobalt} fillOpacity={isHov ? 0.94 : 0.78} />
              {aS > 0 && aHi > aLo && (
                <g stroke="var(--text)" strokeWidth="1.25" opacity={isHov ? 0.92 : 0.72}>
                  <line x1={aLo} y1={y + 11} x2={aHi} y2={y + 11} />
                  {a - aS > 0 && <line x1={aLo} y1={y + 8} x2={aLo} y2={y + 14} />}
                  <line x1={aHi} y1={y + 8} x2={aHi} y2={y + 14} />
                </g>
              )}
              {/* Without relations bar (bottom thin bar) */}
              <rect x={pad.left} y={y + 18} width={Math.max(b > 0 ? 3 : 0, xPx(b) - pad.left)} height={10} rx="2" fill={drop ? COLORS.rose : COLORS.slate} fillOpacity={isHov ? 0.88 : 0.62} />
              {bS > 0 && bHi > bLo && (
                <g stroke="var(--text)" strokeWidth="1.25" opacity={isHov ? 0.92 : 0.72}>
                  <line x1={bLo} y1={y + 23} x2={bHi} y2={y + 23} />
                  {b - bS > 0 && <line x1={bLo} y1={y + 20} x2={bLo} y2={y + 26} />}
                  <line x1={bHi} y1={y + 20} x2={bHi} y2={y + 26} />
                </g>
              )}
              <text x={Math.min(width - 96, maxR + 9)} y={y + 21} className="sci-tick-label" style={{ fontWeight: isHov ? 700 : 500, fill: drop ? COLORS.rose : undefined }}>
                {a === 0 && r.game === 'Skiing' ? '<0%' : `${a.toFixed(0)}%`} &rarr; {b === 0 && r.game === 'Skiing' ? '<0%' : `${b.toFixed(0)}%`}
              </text>
            </g>
          );
        })}
      </svg>
    </ChartCard>
  );
}
