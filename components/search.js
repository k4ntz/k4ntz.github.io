'use client';

import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/router';
import config from '@/lib/content';
import publications from '@/content/data/publications.json';
import alignmentProjects from '@/content/data/alignment.json';
import roboticsProjects from '@/content/data/robotics.json';
import diyProjects from '@/content/data/projects.json';

const VISIBLE_PUB_COUNT = publications.filter((p) => p.show_on_website !== false).length;

const QUICK_ACTIONS = [
  { id: 'nav-home', group: 'Navigate', title: 'Home', subtitle: 'Overview, timeline, and selected publications', category: 'Page', url: '/' },
  { id: 'nav-alignment', group: 'Navigate', title: 'Agent Alignment', subtitle: 'SCoBots, NUDGE, BlendRL, JAXAtari, Reasoning Faithfulness', category: 'Page', url: '/alignment/' },
  { id: 'nav-robotics', group: 'Navigate', title: 'Robotics', subtitle: 'Google Intrinsic, Small VLAs, Thor grasping, Pick-a-Stick, InMoov', category: 'Page', url: '/robotics/' },
  { id: 'nav-projects', group: 'Navigate', title: 'DIY & Maker Projects', subtitle: 'HAIML-9000, TerraForming Mars 3D, Quarto, Chess Table', category: 'Page', url: '/projects/' },
  { id: 'nav-pubs', group: 'Navigate', title: 'Publications & Topic Graph', subtitle: `Full list of ${VISIBLE_PUB_COUNT} papers, preprints, and BibTeX`, category: 'Page', url: '/publications/' },
  { id: 'nav-blogs', group: 'Navigate', title: 'Blog', subtitle: 'Paper summaries, Small-VLA guides, tutorials, and RL resources', category: 'Page', url: '/blogs/' },
  { id: 'nav-contact', group: 'Navigate', title: 'Contact', subtitle: 'Email, Google Scholar, GitHub, LinkedIn', category: 'Page', url: '/contact/' },
  ...(config.resume ? [{ id: 'act-cv', group: 'Quick Actions', title: 'Download Full CV (PDF)', subtitle: 'Auto-generated 2-page LaTeX CV', category: 'PDF', url: config.resume, external: true }] : []),
  ...(config.resume_short ? [{ id: 'act-resume', group: 'Quick Actions', title: 'Download 1-Page Resume (PDF)', subtitle: 'Compact 1-page industry resume', category: 'PDF', url: config.resume_short, external: true }] : []),
  ...Object.entries(config.footerLinks || {}).map(([label, url]) => ({
    id: `ext-${label.toLowerCase().replace(/\s+/g, '-')}`,
    group: 'Quick Actions',
    title: label,
    subtitle: url.replace(/^https?:\/\//, ''),
    category: 'External',
    url,
    external: true,
  })),
];

function firstInternalUrl(links, fallback) {
  if (!links) return fallback;
  for (const url of Object.values(links)) {
    if (typeof url === 'string' && url.startsWith('/') && !url.endsWith('.pdf')) {
      return url;
    }
  }
  return fallback;
}

export function CommandTrigger({ compact = false, onClick }) {
  return (
    <button
      type="button"
      className="cmd-trigger"
      onClick={onClick}
      aria-label="Search site"
      style={compact ? { width: '100%', justifyContent: 'space-between' } : undefined}
    >
      <span className="d-inline-flex align-items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" />
        </svg>
        <span>Search…</span>
      </span>
      <span className="cmd-kbd">⌘K</span>
    </button>
  );
}

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const router = useRouter();

  const searchIndex = useMemo(() => {
    const items = [
      ...QUICK_ACTIONS,
      { id: 'blog-small-vla-foundations', group: 'Blog', title: 'An intuitive primer on Vision-Language-Action models for RL practitioners', subtitle: 'Part 1 of 3 · VLA foundations from RL: tokens, KV cache, flow matching & alignment', category: 'Guide', keywords: 'vla primer foundations rl reinforcement learning tokens kv cache diffusion flow matching action chunking alignment', url: '/blogs/small-vla-foundations/' },
      { id: 'blog-small-vla', group: 'Blog', title: 'How modern small VLAs turn pixels and language into continuous robot motion', subtitle: 'Part 2 of 3 · SmolVLA, X-VLA, π₀.₅, ACT & Diffusion Policy in LeRobot', category: 'Guide', keywords: 'vla smolvla xvla pi0.5 act diffusion policy lerobot flow matching robotics knowledge insulation', url: '/blogs/small-vla-architectures/' },
      { id: 'blog-jaxatari', group: 'Blog', title: 'Testing agent misalignment with counterfactual modding', subtitle: 'JAXAtari (NeurIPS 2026) — GPU-accelerated object-centric & modifiable Atari', category: 'Summary', keywords: 'jaxatari jax atari counterfactual modding misalignment benchmark neurips', url: '/blogs/jaxatari-high-throughput-arcade/' },
      { id: 'blog-rlvr', group: 'Blog', title: 'How RLVR pushes LLMs to game verifiers instead of reasoning', subtitle: 'ICLR 2027 — Isomorphic Perturbation Testing & reward hacking in reasoning LLMs', category: 'Summary', keywords: 'rlvr reward hacking llm verifier reasoning faithfulness iclr ipt', url: '/blogs/llms-gaming-verifiers-rlvr/' },
      { id: 'blog-kitscenes', group: 'Blog', title: 'Why autonomous driving reasoning models contradict their own chains of thought', subtitle: 'KITScenes LongTail — measuring faithfulness between CoT reasoning and control', category: 'Summary', keywords: 'kitscenes autonomous driving reasoning faithfulness chain of thought vlm', url: '/blogs/reasoning-models-autonomous-driving/' },
      { id: 'blog-hackatari', group: 'Blog', title: 'Task-preserving simplifications expose hidden shortcuts in deep RL agents', subtitle: 'HackAtari — simplification paradox, human study, and shortcut diagnostics', category: 'Summary', keywords: 'hackatari shortcut learning simplification paradox saliency alignment atari', url: '/blogs/hackatari-simplifications-reveal-misalignments/' },
      { id: 'blog-ocatari', group: 'Blog', title: 'Extracting exact object states from Atari 2600 to build interpretable RL agents', subtitle: 'OCAtari — RAM & vision object extraction for interpretable and aligned RL', category: 'Summary', keywords: 'ocatari object-centric atari ram extraction interpretable rl', url: '/blogs/ocatari-object-centric-atari/' },
      { id: 'blog-blendrl', group: 'Blog', title: 'Allow neural reaction when logic reasoning fails', subtitle: 'BlendRL — parallel neurosymbolic blending of logic rules and neural policies', category: 'Summary', keywords: 'blendrl neurosymbolic logic neural blending alignment explainable rl', url: '/blogs/blendrl-neurosymbolic-policy-blending/' },
      { id: 'blog-scobots', group: 'Blog', title: 'Exposing misaligned RL agents and using concept bottlenecks to align them', subtitle: 'SCoBots (NeurIPS 2024) — successive concept bottlenecks & reward hacking repair', category: 'Summary', keywords: 'scobots concept bottlenecks misalignment reward hacking neurips explainable rl', url: '/blogs/scobots-concept-bottlenecks/' },
      { id: 'blog-nudge', group: 'Blog', title: 'Distilling misaligned agents into aligned neurosymbolic logic policies', subtitle: 'NUDGE (NeurIPS 2023) — differentiable first-order logic policies for RL', category: 'Summary', keywords: 'nudge neurosymbolic differentiable logic policies neurips alignment', url: '/blogs/nudge-differentiable-logic-policies/' },
      { id: 'blog-moc', group: 'Blog', title: 'Fixing unsupervised object discovery with motion continuity for aligned RL', subtitle: 'MOC — motion & object continuity regularization for slot-based representations', category: 'Summary', keywords: 'moc motion object continuity unsupervised object discovery space jaxatari', url: '/blogs/moc-object-representation-learning/' },
      { id: 'blog-rational', group: 'Blog', title: 'Replacing ReLU with learnable rational curves prevents plasticity loss in RL', subtitle: 'Rational RL — Padé rational activations mitigating overestimation & dead neurons', category: 'Summary', keywords: 'rational activation functions pade plasticity loss relu deep rl', url: '/blogs/adaptive-rational-activations-rl/' },
      { id: 'blog-docker', group: 'Blog', title: 'Building reproducible GPU environments for PyTorch and JAX with Docker', subtitle: 'Containers, NVIDIA GPU passthrough, and PyTorch/JAX Dockerfiles with uv', category: 'Tutorial', keywords: 'docker uv pytorch jax gpu container dockerfile', url: '/blogs/docker-for-ml-research/' },
      { id: 'blog-rtpt', group: 'Blog', title: 'Naming GPU training runs with live ETAs on shared lab servers', subtitle: 'Readable gpustat output with initials, experiment names, and remaining time', category: 'Tutorial', keywords: 'rtpt gpustat gpu cluster python uv jax pytorch', url: '/blogs/rtpt-shared-gpu-clusters/' },
      { id: 'blog-ml-resources', group: 'Blog', title: 'Visual intuition for neural networks: curated ML explainers and talks', subtitle: 'Visual neural network explainers, TensorFlow Playground, neuroscience talks, and ML blogs', category: 'Guide', keywords: 'teaching machine learning deep learning neural networks transformers playground distill', url: '/blogs/foundational-ml-resources/' },
      { id: 'blog-rl-resources', group: 'Blog', title: 'Building deep intuition for reinforcement learning and the Deadly Triad', subtitle: 'RL video introductions, Deadly Triad deep-dives, Spinning Up, and control theory', category: 'Guide', keywords: 'teaching reinforcement learning mdp deadly triad spinning up control theory', url: '/blogs/reinforcement-learning-resources/' },
      { id: 'blog-im', group: 'Blog', title: 'Formalizing curiosity: how agents explore without external rewards', subtitle: 'Oudeyer & Kaplan (2008) — intrinsic motivation taxonomy & Streufert-Driver curve', category: 'Summary', keywords: 'intrinsic motivation berlyne oudeyer kaplan curiosity empowerment flow streufert driver', url: '/blogs/defining-intrinsic-motivation/' },
      { id: 'blog-sacx', group: 'Blog', title: 'Solving sparse-reward robotic manipulation by scheduling auxiliary play', subtitle: 'SAC-X (Riedmiller et al., 2018) — Scheduled Auxiliary Control for robotics', category: 'Summary', keywords: 'sac-x learning by playing sparse rewards deepmind riedmiller robotics', url: '/blogs/learning-by-playing-sac-x/' },
      { id: 'blog-semgrasp', group: 'Blog', title: 'Teaching robots where to grasp by combining 3D geometry and task semantics', subtitle: 'Antanas et al. (2018) — probabilistic logic, 3D shape completion, and affordances', category: 'Summary', keywords: 'grasping problog probabilistic logic ontologies point cloud robotics kersting', url: '/blogs/semantic-geometric-robotic-grasping/' },
    ];

    alignmentProjects
      .filter((p) => p.show_on_website !== false)
      .forEach((p, idx) => {
        items.push({
          id: `align-${idx}`,
          group: 'Alignment',
          title: p.title,
          subtitle: p.organization || p.description?.split('\n')[0] || '',
          category: 'Alignment',
          keywords: [p.organization, ...(p.skills || []), p.description].filter(Boolean).join(' '),
          url: firstInternalUrl(p.links, '/alignment/'),
        });
      });

    roboticsProjects
      .filter((p) => p.show_on_website !== false)
      .forEach((p, idx) => {
        items.push({
          id: `robot-${idx}`,
          group: 'Robotics',
          title: p.title,
          subtitle: p.organization || p.description?.split('\n')[0] || '',
          category: 'Robotics',
          keywords: [p.organization, ...(p.skills || []), p.description].filter(Boolean).join(' '),
          url: firstInternalUrl(p.links, '/robotics/'),
        });
      });

    diyProjects
      .filter((p) => p.show_on_website !== false)
      .forEach((p, idx) => {
        items.push({
          id: `diy-${idx}`,
          group: 'Projects',
          title: p.title,
          subtitle: p.organization || p.description?.split('\n')[0] || '',
          category: 'DIY',
          keywords: [p.organization, ...(p.skills || []), p.description].filter(Boolean).join(' '),
          url: firstInternalUrl(p.links, '/projects/'),
        });
      });

    publications
      .filter((p) => p.show_on_website !== false)
      .forEach((pub, idx) => {
        items.push({
          id: `pub-${idx}`,
          group: 'Publications',
          title: pub.title,
          subtitle: pub.conference || (pub.authors || []).slice(0, 3).join(', '),
          category: pub.type === 'preprint' ? 'Preprint' : 'Paper',
          keywords: [pub.conference, ...(pub.authors || []), ...(pub.tags || []), pub.description].filter(Boolean).join(' '),
          url: `/publications/?q=${encodeURIComponent(pub.title.split(':')[0].slice(0, 40))}`,
        });
      });

    return items;
  }, []);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return QUICK_ACTIONS;
    }
    const words = trimmed.split(/\s+/).filter(Boolean);
    const scored = [];
    for (const item of searchIndex) {
      const title = (item.title || '').toLowerCase();
      const subtitle = (item.subtitle || '').toLowerCase();
      const keywords = (item.keywords || '').toLowerCase();
      const hay = `${title} ${subtitle} ${keywords} ${(item.category || '').toLowerCase()}`;
      if (!words.every((w) => hay.includes(w))) continue;
      let score = 0;
      if (title.includes(trimmed)) score += 10;
      else if (words.every((w) => title.includes(w))) score += 6;
      if (subtitle.includes(trimmed)) score += 3;
      if (item.group === 'Alignment' || item.group === 'Robotics' || item.group === 'Projects') score += 1;
      scored.push({ item, score });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 12).map((s) => s.item);
  }, [query, searchIndex]);

  const handleClose = useCallback(() => {
    setQuery('');
    setSelectedIndex(0);
    onClose();
  }, [onClose]);

  const activateItem = useCallback((item) => {
    if (!item) return;
    handleClose();
    if (item.external) {
      window.open(item.url, '_blank', 'noopener,noreferrer');
    } else {
      router.push(item.url);
    }
  }, [handleClose, router]);

  useEffect(() => {
    if (!open) return;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 20);
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      }
    };
    document.addEventListener('keydown', onEsc);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('keydown', onEsc);
    };
  }, [open, handleClose]);

  const handleInputKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[selectedIndex]) {
        activateItem(results[selectedIndex]);
      } else if (query.trim()) {
        handleClose();
        router.push(`/publications/?q=${encodeURIComponent(query.trim())}`);
      }
    }
  };

  const grouped = useMemo(() => {
    const groups = [];
    const seen = new Map();
    results.forEach((item, flatIdx) => {
      const g = item.group || 'Results';
      if (!seen.has(g)) {
        const bucket = { name: g, entries: [] };
        seen.set(g, bucket);
        groups.push(bucket);
      }
      seen.get(g).entries.push({ item, flatIdx });
    });
    return groups;
  }, [results]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="cmd-modal">
        <div className="cmd-header">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" style={{ color: 'var(--text-subtle)', flexShrink: 0 }} viewBox="0 0 16 16" aria-hidden="true">
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Search publications, alignment, robotics, DIY projects…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
          />
          <button
            type="button"
            className="cmd-kbd"
            style={{ cursor: 'pointer' }}
            onClick={handleClose}
            aria-label="Close search"
          >
            ESC
          </button>
        </div>

        <div className="cmd-results">
          {grouped.length > 0 ? (
            grouped.map((group) => (
              <div key={group.name}>
                <div className="cmd-group-label">{group.name}</div>
                {group.entries.map(({ item, flatIdx }) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`cmd-item ${flatIdx === selectedIndex ? 'selected' : ''}`}
                    onMouseEnter={() => setSelectedIndex(flatIdx)}
                    onClick={() => activateItem(item)}
                  >
                    <div className="cmd-item-main">
                      <div className="cmd-item-title">{item.title}</div>
                      {item.subtitle && <div className="cmd-item-sub">{item.subtitle}</div>}
                    </div>
                    <span className="cmd-item-cat">{item.category}</span>
                  </button>
                ))}
              </div>
            ))
          ) : (
            <div className="p-4 text-center" style={{ color: 'var(--text-subtle)', fontSize: '0.9rem' }}>
              No results for &quot;{query}&quot;. Press Enter to search all publications.
            </div>
          )}
        </div>

        <div className="cmd-footer">
          <span>↑↓ navigate · ↵ open · esc close</span>
          <span>{results.length} {results.length === 1 ? 'item' : 'items'}</span>
        </div>
      </div>
    </div>,
    document.body
  );
}
