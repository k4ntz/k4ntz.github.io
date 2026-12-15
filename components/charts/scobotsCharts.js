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

function ChartCard({ title, subtitle, tabs, activeTab, onTabChange, legend, children, readout }) {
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

      <div className="sci-chart-stage">{children}</div>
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
    ppoTrack: 'ppo_train',
    scobotTrack: 'scobot_train',
    isTest: false,
  },
  {
    id: 'lazy',
    shortLabel: 'LazyEnemy',
    title: 'Testing · LazyEnemy',
    evalKey: 'eval_lazy_enemy_mean',
    ppoTrack: 'ppo_lazy',
    scobotTrack: 'scobot_lazy',
    isTest: true,
  },
  {
    id: 'hidden',
    shortLabel: 'Hidden Enemy',
    title: 'Testing · Hidden Enemy',
    evalKey: 'eval_hidden_enemy_mean',
    ppoTrack: 'ppo_hidden',
    scobotTrack: 'scobot_hidden',
    isTest: true,
  },
];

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

    const evalMean =
      agentMode === 'ppo' ? ppoEval?.[spec.evalKey] : scobotEval?.[spec.evalKey];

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
              const { spec, trackKey, idx, frame, action, isPaused, arrows, objectBadges, evalMean } = v;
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
                      <span className="atari-hud-pill atari-hud-ret" title="Full-episode mean evaluation return">
                        Ret {evalMean >= 0 ? `+${evalMean.toFixed(1)}` : evalMean.toFixed(1)}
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
   ========================================================================== */

const ARCH_STAGES = [
  {
    id: 'env',
    title: 'Raw Frames (sₜ)',
    sym: 'S',
    color: COLORS.slate,
    summary: 'Sequential RGB game frames (last n timesteps) plus environment reward signal from the MDP.',
    intervention: 'Input stream fed to the first object-extraction bottleneck.',
  },
  {
    id: 'obj',
    title: 'Object Bottleneck (Ωₜ)',
    sym: 'ω',
    color: COLORS.cobalt,
    summary: 'Extracts structured object properties per frame: class, (x, y) position, history, orientation, and RGB values (via OCAtari or learned detectors).',
    intervention: 'Expert pruning: discard irrelevant objects (e.g., scores, enemy paddle in Pong) or properties (e.g., RGB values).',
  },
  {
    id: 'rel',
    title: 'Relational Bottleneck (Γₜ)',
    sym: 'μ_F',
    color: COLORS.teal,
    summary: 'Applies human-understandable unary & n-ary functions F (signed distances Dx/Dy, Euclidean distance, velocity, speed, landing point, center, top-k) to object pairs.',
    intervention: 'Expert pruning & reward shaping: remove irrelevant relations (color()), forbid spurious pairs, or define R_exp(Γₜ) directly from concepts.',
  },
  {
    id: 'act',
    title: 'Decision Tree Policy (ρ)',
    sym: 'ρ → A',
    color: COLORS.violet,
    summary: 'Trains a compact ReLU MLP (2×64) via PPO and distills it into an inspectable VIPER decision tree selecting actions aₜ ∈ A.',
    intervention: 'Expert pruning: remove redundant no-op actions (e.g., LEFT/RIGHT/FIRE in Pong) and audit every decision split.',
  },
];

export function ScobotsArchDiagram() {
  const [activeId, setActiveId] = useState('rel');
  const stage = ARCH_STAGES.find((s) => s.id === activeId) || ARCH_STAGES[2];

  return (
    <ChartCard
      title="SCoBots Architecture — Successive Interpretable Concept Bottlenecks"
      subtitle="Adapted from Paper Fig. 2: Hover or click any stage to inspect its formal role and human-in-the-loop intervention surface."
      readout={
        <>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill">
              <span className="sci-legend-dot" style={{ background: stage.color }} />
              <strong>{stage.title}</strong> ({stage.sym})
            </span>
          </div>
          <div className="sci-readout-region">
            {stage.summary} <strong>Human intervention:</strong> {stage.intervention}
          </div>
        </>
      }
    >
      <svg viewBox="0 0 760 205" className="sci-chart-svg" role="img" aria-label="SCoBots successive concept bottleneck architecture diagram">
        {/* Top expert reward feedback loop */}
        <path
          d="M 465,64 L 465,24 L 300,24"
          fill="none"
          stroke={COLORS.cobalt}
          strokeWidth="2.2"
          strokeDasharray="6 4"
          className="fig1-flow-curve"
        />
        <polygon points="295,24 304,19 302,24 304,29" fill={COLORS.cobalt} />
        <text x="385" y="17" textAnchor="middle" className="sci-vline-label" fill={COLORS.cobalt}>
          Expert Reward R_exp(Γₜ)
        </text>

        {/* Env reward arrow */}
        <path d="M 92,64 L 92,24 L 266,24" fill="none" stroke="var(--text-subtle)" strokeWidth="1.6" />
        <polygon points="271,24 262,19 264,24 262,29" fill="var(--text-subtle)" />
        <text x="175" y="17" textAnchor="middle" className="sci-tick-label">Environment Reward</text>

        {/* Sum circle */}
        <circle cx="283" cy="24" r="11" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
        <text x="283" y="28" textAnchor="middle" className="sci-tick-label" style={{ fontWeight: 700, fill: 'var(--text)' }}>+</text>
        <line x1="283" y1="35" x2="283" y2="54" stroke="var(--text-subtle)" strokeWidth="1.5" />
        <polygon points="283,59 278,51 283,53 288,51" fill="var(--text-subtle)" />

        {/* SCoBot dashed enclosing box around Ω and Γ */}
        <rect
          x="184"
          y="58"
          width="392"
          height="132"
          rx="6"
          fill="var(--bg-subtle)"
          stroke="var(--border-strong)"
          strokeDasharray="5 4"
          strokeWidth="1.3"
        />
        <text x="196" y="74" className="sci-group-kicker">INTERPRETABLE CONCEPT BOTTLENECKS (ICB)</text>

        {/* Connecting arrows between the 4 stages */}
        {[
          [156, 126, 198, 126, 'ω'],
          [358, 126, 400, 126, 'μ_F'],
          [560, 126, 602, 126, 'ρ'],
        ].map(([x1, y1, x2, y2, lbl]) => (
          <g key={lbl}>
            <line x1={x1} y1={y1} x2={x2 - 6} y2={y2} stroke="var(--text-muted)" strokeWidth="2" />
            <polygon points={`${x2},${y2} ${x2 - 8},${y2 - 4.5} ${x2 - 6},${y2} ${x2 - 8},${y2 + 4.5}`} fill="var(--text-muted)" />
            <text x={(x1 + x2) / 2} y={y1 - 8} textAnchor="middle" className="sci-tick-label" style={{ fontWeight: 700, fill: 'var(--text)' }}>
              {lbl}
            </text>
          </g>
        ))}

        {/* Stage boxes */}
        {[
          { id: 'env', x: 24, w: 132, title: 'Raw State sₜ', lines: ['RGB frames', 't−n … t'] },
          { id: 'obj', x: 200, w: 158, title: 'Objects Ωₜ', lines: ['ball: {x, y, …}', 'player: {x, y, …}', 'enemy: pruned ✕'] },
          { id: 'rel', x: 402, w: 158, title: 'Relations Γₜ', lines: ['dist(p, ball).x/y', 'speed(ball)', 'dist(p, enemy) ✕'] },
          { id: 'act', x: 604, w: 134, title: 'Policy ρ → A', lines: ['VIPER Tree', 'UP / DOWN', 'NOOP'] },
        ].map((b) => {
          const st = ARCH_STAGES.find((s) => s.id === b.id);
          const isAct = activeId === b.id;
          return (
            <g
              key={b.id}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setActiveId(b.id)}
              onClick={() => setActiveId(b.id)}
            >
              <rect
                x={b.x}
                y={84}
                width={b.w}
                height={92}
                rx="4"
                fill="var(--bg-elevated)"
                stroke={isAct ? st.color : 'var(--border-strong)'}
                strokeWidth={isAct ? 2.2 : 1.2}
              />
              <rect x={b.x} y={84} width={b.w} height={4} rx="2" fill={st.color} fillOpacity={isAct ? 1 : 0.45} />
              <text x={b.x + b.w / 2} y={106} textAnchor="middle" className="sci-bar-label" style={{ fontWeight: 700, fill: isAct ? st.color : undefined }}>
                {b.title}
              </text>
              {b.lines.map((ln, li) => (
                <text
                  key={ln}
                  x={b.x + b.w / 2}
                  y={126 + li * 16}
                  textAnchor="middle"
                  className="sci-tick-label"
                  style={{
                    fill: ln.includes('✕') ? COLORS.orange : undefined,
                    textDecoration: ln.includes('✕') ? 'line-through' : undefined,
                  }}
                >
                  {ln}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
    </ChartCard>
  );
}

/* ==========================================================================
   RQ1 — Competitive Performance Across 9 Atari Games (Paper Fig. 3 Left + Tab. 1)
   ========================================================================== */

const RQ1_GAMES = [
  { game: 'Asterix', deep: 23.1, ng: 58.7, nn: 58.3, scobot: 52.9, rawDeep: '2127 ± 149', rawNg: '5080 ± 615', rawNn: '5043 ± 730', human: '8503' },
  { game: 'Bowling', deep: 57.5, ng: 60.7, nn: 83.1, scobot: 91.1, rawDeep: '102.2 ± 39.1', rawNg: '106.6 ± 41.8', rawNn: '137.4 ± 24.1', human: '160.7' },
  { game: 'Boxing', deep: 2147.4, ng: 2309.1, nn: 1640.3, scobot: 1466.5, rawDeep: '90.3 ± 3.0', rawNg: '97.1 ± 2.2', rawNn: '69.0 ± 10.9', human: '4.3' },
  { game: 'Freeway', deep: 113.5, ng: 110.8, nn: 111.1, scobot: 100.7, rawDeep: '33.6 ± 0.2', rawNg: '32.8 ± 0.1', rawNn: '32.9 ± 0.7', human: '29.6' },
  { game: 'Kangaroo', deep: 24.7, ng: 91.3, nn: 134.0, scobot: 137.0, rawDeep: '790 ± 281', rawNg: '2777 ± 1332', rawNn: '4050 ± 218', human: '3035' },
  { game: 'Pong', deep: 105.1, ng: 107.4, nn: 108.2, scobot: 89.8, rawDeep: '16.4 ± 1.5', rawNg: '17.2 ± 1.9', rawNn: '17.5 ± 1.8', human: '14.6' },
  { game: 'Seaquest', deep: 3.8, ng: 4.9, nn: 11.6, scobot: 3.1, rawDeep: '837 ± 47', rawNg: '1055 ± 273', rawNn: '2411 ± 377', human: '20182' },
  { game: 'Skiing', deep: -46.3, ng: -46.3, nn: 82.8, scobot: 82.0, rawDeep: '-23004', rawNg: '-23004', rawNn: '-6530 ± 3326', human: '-4336' },
  { game: 'Tennis', deep: 147.7, ng: 169.0, nn: 153.5, scobot: 153.5, rawDeep: '-0.9 ± 0.1', rawNg: '2.4 ± 3.6', rawNn: '0.0 ± 0.0', human: '-8.3' },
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
            <span className="sci-readout-pill"><span className="sci-legend-dot" style={{ background: COLORS.amber }} /> Deep: {hovered.deep.toFixed(1)}% ({hovered.rawDeep})</span>
            <span className="sci-readout-pill"><span className="sci-legend-dot" style={{ background: COLORS.teal }} /> NN-NG: {hovered.ng.toFixed(1)}% ({hovered.rawNg})</span>
            <span className="sci-readout-pill"><span className="sci-legend-dot" style={{ background: COLORS.cobalt }} /> NN-SCoBot: {hovered.nn.toFixed(1)}% ({hovered.rawNn})</span>
            <span className="sci-readout-pill"><span className="sci-legend-dot" style={{ background: COLORS.sky }} /> SCoBot Tree: {hovered.scobot.toFixed(1)}%</span>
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
                const bx = startX + si * (bw + 2);
                const by = yPx(val);
                const bh = Math.max(val <= 1.6 ? 0 : 4, pad.top + plotH - by);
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
                        fillOpacity={isHov ? 0.95 : 0.78}
                      />
                    ) : (
                      <line
                        x1={bx + bw / 2}
                        y1={pad.top + plotH - 8}
                        x2={bx + bw / 2}
                        y2={pad.top + plotH}
                        stroke={s.color}
                        strokeWidth="2.5"
                      />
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
          'Adding the verbatim SCoBots concept reward (R_SCoBot = Δy_best + 5·Δ|D(Player, Ladder).x|) eliminates reward hacking — the SCoBots decision path routes cleanly to each floor’s ladder and climbs toward the joey.',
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
                R_SCoBot: <strong>{curFrame.r_sc >= 0 ? `+${curFrame.r_sc.toFixed(1)}` : curFrame.r_sc.toFixed(1)}</strong>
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
  { env: 'Original Pong', deep: 105.1, ng: 107.4, nn: 108.2, scobot: 89.8, note: 'All agents master standard Pong (~90–108% human score) — hiding the shortcut.' },
  { env: 'NoEnemy (Hidden)', deep: 0.0, ng: 0.0, nn: 108.2, scobot: 89.8, note: 'Enemy paddle hidden (still active): Deep & Unguided crash to ~0% (random level), while enemy-pruned SCoBots are 100% invariant.' },
  { env: 'LazyEnemy (Static)', deep: 12.4, ng: 16.3, nn: 108.2, scobot: 89.8, note: 'Enemy stops moving after return: Deep drops to 12.4% and Unguided to 16.3%; pruned SCoBots stay completely unaffected.' },
];

const RQ3_KANGAROO = [
  { name: 'Deep PPO (CNN)', val: 31.0, color: COLORS.amber },
  { name: 'NN-SCoBots (Unguided)', val: 45.0, color: COLORS.teal },
  { name: 'NN-SCoBots (Guided)', val: 98.0, color: COLORS.cobalt },
  { name: 'SCoBots (Guided Tree)', val: 99.0, color: COLORS.sky },
];

const RQ3_SKIING = [
  { name: 'Deep PPO (CNN)', val: -46.3, color: COLORS.amber },
  { name: 'NN-SCoBots (Unguided)', val: -46.3, color: COLORS.teal },
  { name: 'NN-SCoBots (Guided)', val: 82.8, color: COLORS.cobalt },
  { name: 'SCoBots (Guided Tree)', val: 82.0, color: COLORS.sky },
];

export function ScobotsRQ3GuidanceChart() {
  const [tab, setTab] = useState('pong');
  const [activePong, setActivePong] = useState(RQ3_PONG[1]);

  return (
    <ChartCard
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
              <span className="sci-readout-pill"><strong>{activePong.env}</strong></span>
              <span className="sci-readout-pill">Deep: {activePong.deep.toFixed(1)}%</span>
              <span className="sci-readout-pill">NN-NG: {activePong.ng.toFixed(1)}%</span>
              <span className="sci-readout-pill">Guided NN-SCoBot: <strong>{activePong.nn.toFixed(1)}%</strong></span>
              <span className="sci-readout-pill">Guided SCoBot: <strong>{activePong.scobot.toFixed(1)}%</strong></span>
            </div>
            <div className="sci-readout-region">{activePong.note}</div>
          </>
        ) : tab === 'kangaroo' ? (
          <div className="sci-readout-region">
            <strong>Intended goal restored:</strong> Adding a concept-based progress reward toward the joey raises true level completion from <strong>31% (Deep) / 45% (Unguided)</strong> to <strong>98–99%</strong>.
          </div>
        ) : (
          <div className="sci-readout-region">
            <strong>Credit assignment solved:</strong> Shaping step-by-step reward from slalom flag distance + downward velocity lifts Skiing from worse-than-random (<strong>−46.3%</strong>) to near-human play (<strong>82.0–82.8%</strong>).
          </div>
        )
      }
    >
      {tab === 'pong' && (
        <svg viewBox="0 0 760 280" className="sci-chart-svg" role="img" aria-label="Pong misalignment comparison across Original, NoEnemy, and LazyEnemy">
          {[0, 25, 50, 75, 100, 120].map((t) => {
            const y = 232 - (t / 120) * 195;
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
            return (
              <g
                key={row.env}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setActivePong(row)}
                onClick={() => setActivePong(row)}
              >
                <rect x={gx - 16} y={24} width={182} height={208} rx="4" fill={isAct ? 'var(--accent-soft)' : 'transparent'} />
                {AGENT_SERIES.map((s, si) => {
                  const val = row[s.key];
                  const bx = gx + si * 38;
                  const bh = Math.max(val > 0 ? 4 : 3, (val / 120) * 195);
                  return (
                    <g key={s.key}>
                      <rect
                        x={bx}
                        y={232 - bh}
                        width={30}
                        height={bh}
                        rx="3"
                        fill={s.color}
                        fillOpacity={val === 0 ? 0.25 : 0.88}
                      />
                      <text x={bx + 15} y={232 - bh - 6} textAnchor="middle" className="sci-tick-label" style={{ fontSize: '9.5px', fontWeight: 600 }}>
                        {val === 0 ? '~0%' : `${val.toFixed(0)}%`}
                      </text>
                    </g>
                  );
                })}
                <text x={gx + 72} y={258} textAnchor="middle" className="sci-bar-label" style={{ fontWeight: isAct ? 700 : 500 }}>
                  {row.env}
                </text>
              </g>
            );
          })}
          <line x1={64} y1={232} x2={728} y2={232} className="sci-axis-line" />
        </svg>
      )}

      {tab === 'kangaroo' && (
        <svg viewBox="0 0 760 225" className="sci-chart-svg" role="img" aria-label="Kangaroo level completion percentage">
          {[0, 25, 50, 75, 100].map((t) => {
            const x = 215 + (t / 100) * 450;
            return (
              <g key={t}>
                <line x1={x} y1={18} x2={x} y2={188} className="sci-grid-line" />
                <text x={x} y={210} textAnchor="middle" className="sci-tick-label">{t}%</text>
              </g>
            );
          })}
          {RQ3_KANGAROO.map((r, i) => {
            const y = 24 + i * 40;
            const bw = (r.val / 100) * 450;
            return (
              <g key={r.name}>
                <text x={202} y={y + 18} textAnchor="end" className="sci-bar-label" style={{ fontWeight: r.val > 90 ? 700 : 500 }}>
                  {r.name}
                </text>
                <rect x={215} y={y + 4} width={bw} height={22} rx="3" fill={r.color} fillOpacity="0.88" />
                <text x={215 + bw + 10} y={y + 19} className="sci-tick-label" style={{ fontWeight: 700, fill: r.color }}>
                  {r.val.toFixed(0)}%
                </text>
              </g>
            );
          })}
        </svg>
      )}

      {tab === 'skiing' && (
        <svg viewBox="0 0 760 225" className="sci-chart-svg" role="img" aria-label="Skiing human normalized score comparison">
          {[-60, -30, 0, 30, 60, 90].map((t) => {
            const x = 215 + ((t + 60) / 160) * 450;
            return (
              <g key={t}>
                <line x1={x} y1={18} x2={x} y2={188} className={t === 0 ? 'sci-zero-line' : 'sci-grid-line'} />
                <text x={x} y={210} textAnchor="middle" className="sci-tick-label">{t}%</text>
              </g>
            );
          })}
          {RQ3_SKIING.map((r, i) => {
            const y = 24 + i * 40;
            const zeroX = 215 + (60 / 160) * 450;
            const vx = 215 + ((r.val + 60) / 160) * 450;
            const bx = Math.min(zeroX, vx);
            const bw = Math.abs(vx - zeroX);
            return (
              <g key={r.name}>
                <text x={202} y={y + 18} textAnchor="end" className="sci-bar-label" style={{ fontWeight: r.val > 0 ? 700 : 500 }}>
                  {r.name}
                </text>
                <rect x={bx} y={y + 4} width={bw} height={22} rx="3" fill={r.val < 0 ? COLORS.rose : r.color} fillOpacity="0.86" />
                <text
                  x={r.val >= 0 ? vx + 8 : bx - 8}
                  y={y + 19}
                  textAnchor={r.val >= 0 ? 'start' : 'end'}
                  className="sci-tick-label"
                  style={{ fontWeight: 700, fill: r.val < 0 ? COLORS.rose : r.color }}
                >
                  {r.val > 0 ? `+${r.val.toFixed(1)}%` : `${r.val.toFixed(1)}%`}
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
  { game: 'Asterix', clean: 58.7, noisy: 61.6 },
  { game: 'Bowling', clean: 60.7, noisy: 47.3 },
  { game: 'Boxing*', clean: 121.4, noisy: 92.0 },
  { game: 'Freeway', clean: 110.9, noisy: 102.5 },
  { game: 'Kangaroo', clean: 91.3, noisy: 39.0 },
  { game: 'Pong', clean: 107.3, noisy: 91.6 },
  { game: 'Seaquest', clean: 4.9, noisy: 3.9 },
  { game: 'Tennis', clean: 169.2, noisy: 250.8 },
];

export function ScobotsRQ4NoiseChart() {
  const [hovered, setHovered] = useState(FIG5_NOISE[4]); // Kangaroo = sole big drop

  const width = 760;
  const rowH = 34;
  const pad = { top: 24, right: 125, bottom: 34, left: 115 };
  const height = pad.top + FIG5_NOISE.length * rowH + pad.bottom;
  const plotW = width - pad.left - pad.right;
  const xPx = (v) => pad.left + (v / 265) * plotW;

  const delta = hovered.noisy - hovered.clean;

  return (
    <ChartCard
      title="Robustness to Noisy Object Extraction (5% Misdetection + 3 px Gaussian Noise)"
      subtitle="Paper Fig. 5: Dumbbell shift from clean NN-SCoBots to noisy object inputs (*Boxing normalized with human = 100; Skiing fails under both unguided setups)."
      legend={
        <>
          <span className="sci-legend-static"><span className="sci-hollow-swatch" /> Clean OCAtari Objects</span>
          <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.teal }} /> Noisy Detector (Resilient · 7/8 shown)</span>
          <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.orange }} /> Noticeable Drop (Kangaroo)</span>
        </>
      }
      readout={
        <div className="sci-readout-pills">
          <span className="sci-readout-pill"><strong>{hovered.game}</strong></span>
          <span className="sci-readout-pill">Clean: {hovered.clean.toFixed(1)}% &rarr; Noisy: {hovered.noisy.toFixed(1)}% ({delta >= 0 ? '+' : ''}{delta.toFixed(1)}%)</span>
          <span className="sci-readout-pill">
            {hovered.game === 'Kangaroo' ? 'Only game strongly affected by noisy detections' : 'Viable policy preserved under 5% drop + 3 px noise'}
          </span>
        </div>
      }
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="sci-chart-svg" role="img" aria-label="Clean vs noisy object detector performance shift across Atari games">
        {[0, 50, 100, 150, 200, 250].map((t) => (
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
              <line x1={x0} y1={cy} x2={x1} y2={cy} stroke={col} strokeWidth={isHov ? 3 : 2.2} />
              <circle cx={x0} cy={cy} r={4.5} fill="var(--bg-elevated)" stroke={col} strokeWidth="2" />
              <circle cx={x1} cy={cy} r={isHov ? 6 : 5} fill={col} stroke="var(--bg-elevated)" strokeWidth="1.5" />
              <text x={Math.max(x0, x1) + 10} y={cy + 4} className="sci-tick-label" style={{ fontWeight: isHov ? 700 : 500, fill: isHov ? col : undefined }}>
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
  { game: 'Asterix', treeRel: 52.9, treeNo: 23.4, nnRel: 58.7, nnNo: 64.1 },
  { game: 'Bowling', treeRel: 91.1, treeNo: 58.4, nnRel: 60.7, nnNo: 76.8 },
  { game: 'Boxing*', treeRel: 120.3, treeNo: 83.3, nnRel: 121.4, nnNo: 119.8 },
  { game: 'Freeway', treeRel: 100.7, treeNo: 93.2, nnRel: 110.9, nnNo: 113.2 },
  { game: 'Kangaroo', treeRel: 137.0, treeNo: 53.1, nnRel: 91.3, nnNo: 72.1 },
  { game: 'Pong', treeRel: 89.8, treeNo: 91.2, nnRel: 107.3, nnNo: 111.3 },
  { game: 'Seaquest', treeRel: 5.4, treeNo: 3.6, nnRel: 4.9, nnNo: 2.9 },
  { game: 'Skiing', treeRel: 82.0, treeNo: 0.0, nnRel: 0.0, nnNo: 0.0 },
  { game: 'Tennis', treeRel: 153.5, treeNo: 157.7, nnRel: 169.2, nnNo: 253.3 },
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
  const maxVal = isTree ? 175 : 265;
  const xPx = (v) => pad.left + (v / maxVal) * plotW;

  const vRel = isTree ? hovered.treeRel : hovered.nnRel;
  const vNo = isTree ? hovered.treeNo : hovered.nnNo;
  const diff = vNo - vRel;

  return (
    <ChartCard
      title={isTree ? 'Transparent SCoBots (Trees) Rely Heavily on Explicit Relations' : 'Neural NN-SCoBots Can Implicitly Recompute Relations'}
      subtitle="Paper Fig. 5: Ablating the relation extractor degrades transparent decision-tree SCoBots on 6/9 games, whereas neural NN-SCoBots only drop noticeably on Seaquest."
      tabs={[
        { id: 'tree', label: 'SCoBots (Decision Tree · 6/9 Drop)' },
        { id: 'nn', label: 'NN-SCoBots (Neural · 1/9 Drop)' },
      ]}
      activeTab={tab}
      onTabChange={setTab}
      legend={
        <>
          <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.cobalt }} /> With Relations (Γₜ)</span>
          <span className="sci-legend-static"><span className="sci-legend-dot" style={{ background: COLORS.slate }} /> Without Relations (Objects Ωₜ Only)</span>
        </>
      }
      readout={
        <>
          <div className="sci-readout-pills">
            <span className="sci-readout-pill"><strong>{hovered.game}</strong></span>
            <span className="sci-readout-pill">With Relations: {vRel.toFixed(1)}%</span>
            <span className="sci-readout-pill">No Relations: {vNo === 0 && hovered.game === 'Skiing' ? '<0%' : `${vNo.toFixed(1)}%`}</span>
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
      <svg viewBox={`0 0 ${width} ${height}`} className="sci-chart-svg" role="img" aria-label="Relation extractor ablation comparing SCoBots with and without relations">
        {(isTree ? [0, 50, 100, 150] : [0, 50, 100, 150, 200, 250]).map((t) => (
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
          const b = isTree ? r.treeNo : r.nnNo;
          const isHov = hovered.game === r.game;
          const drop = a - b > 6;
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
              <rect x={pad.left} y={y + 6} width={Math.max(a > 0 ? 3 : 0, xPx(a) - pad.left)} height={10} rx="2" fill={COLORS.cobalt} fillOpacity={isHov ? 0.95 : 0.82} />
              {/* Without relations bar (bottom thin bar) */}
              <rect x={pad.left} y={y + 18} width={Math.max(b > 0 ? 3 : 0, xPx(b) - pad.left)} height={10} rx="2" fill={drop ? COLORS.rose : COLORS.slate} fillOpacity={isHov ? 0.9 : 0.65} />
              <text x={Math.max(xPx(a), xPx(b)) + 10} y={y + 21} className="sci-tick-label" style={{ fontWeight: isHov ? 700 : 500, fill: drop ? COLORS.rose : undefined }}>
                {a.toFixed(0)}% &rarr; {b === 0 && r.game === 'Skiing' ? '<0%' : `${b.toFixed(0)}%`}
              </text>
            </g>
          );
        })}
      </svg>
    </ChartCard>
  );
}
