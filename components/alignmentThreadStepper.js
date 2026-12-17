import React from 'react';
import Link from 'next/link';

export const ALIGNMENT_THREAD = [
  {
    slug: 'jaxatari-high-throughput-arcade',
    short: 'JAXAtari',
    role: 'Counterfactual modding',
    title: 'Testing agent misalignment with counterfactual modding at 479M steps/sec in JAX',
  },
  {
    slug: 'moc-object-representation-learning',
    short: 'MOC',
    role: 'Object perception',
    title: 'Fixing unsupervised object discovery with motion continuity for aligned RL',
  },
  {
    slug: 'scobots-concept-bottlenecks',
    short: 'SCoBots',
    role: 'Concept bottlenecks',
    title: 'Exposing misaligned RL agents and using concept bottlenecks to align them',
  },
  {
    slug: 'nudge-differentiable-logic-policies',
    short: 'NUDGE',
    role: 'Logic distillation',
    title: 'Distilling misaligned agents into aligned neurosymbolic logic policies',
  },
  {
    slug: 'blendrl-neurosymbolic-policy-blending',
    short: 'BlendRL',
    role: 'Neural + logic blend',
    title: 'Allow neural reaction when logic reasoning fails',
  },
  {
    slug: 'reasoning-models-autonomous-driving',
    short: 'KITScenes',
    role: 'CoT faithfulness',
    title: 'Why autonomous driving reasoning models contradict their own chains of thought',
  },
  {
    slug: 'llms-gaming-verifiers-rlvr',
    short: 'RLVR & IPT',
    role: 'Verifier gaming',
    title: 'How RLVR pushes LLMs to game verifiers instead of reasoning',
  },
];

export default function AlignmentThreadStepper({ currentSlug }) {
  const idx = ALIGNMENT_THREAD.findIndex((item) => item.slug === currentSlug);
  if (idx === -1) return null;

  const prev = idx > 0 ? ALIGNMENT_THREAD[idx - 1] : null;
  const next = idx < ALIGNMENT_THREAD.length - 1 ? ALIGNMENT_THREAD[idx + 1] : null;

  return (
    <aside className="alignment-thread-card" aria-label="Agent Alignment Research Thread">
      <div className="alignment-thread-eyebrow">
        Part {idx + 1} of {ALIGNMENT_THREAD.length} · The Agent Alignment Research Thread
      </div>
      <h2 className="alignment-thread-title">
        From Counterfactual Modding &amp; Object Perception to Faithful Verifiable Reasoning
      </h2>

      <div className="alignment-thread-steps">
        {ALIGNMENT_THREAD.map((step, i) => {
          const isCurrent = i === idx;
          return (
            <Link
              key={step.slug}
              href={`/blogs/${step.slug}/`}
              className={`alignment-thread-step ${isCurrent ? 'is-current' : ''}`}
              aria-current={isCurrent ? 'page' : undefined}
              title={step.title}
            >
              <span className="alignment-thread-step-num">0{i + 1}</span>
              <span className="alignment-thread-step-name">{step.short}</span>
              <span className="alignment-thread-step-role">{step.role}</span>
            </Link>
          );
        })}
      </div>

      <div className="alignment-thread-nav">
        <div>
          {prev && (
            <Link href={`/blogs/${prev.slug}/`} className="alignment-thread-nav-link">
              <span className="alignment-thread-nav-dir">← Previous in Thread ({prev.short})</span>
              <span className="alignment-thread-nav-label">{prev.title}</span>
            </Link>
          )}
        </div>
        <div>
          {next && (
            <Link href={`/blogs/${next.slug}/`} className="alignment-thread-nav-link is-next">
              <span className="alignment-thread-nav-dir">Next in Thread ({next.short}) →</span>
              <span className="alignment-thread-nav-label">{next.title}</span>
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
}
