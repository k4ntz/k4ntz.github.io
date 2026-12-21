import React from 'react';
import Link from 'next/link';

export const SMALL_VLA_SERIES = [
  {
    slug: 'small-vla-foundations',
    short: 'Foundations',
    role: 'RL → VLA intuitive primer',
    title: 'An intuitive primer on Vision-Language-Action models for RL practitioners',
  },
  {
    slug: 'small-vla-architectures',
    short: 'Architectures',
    role: '5 policies & LeRobot internals',
    title: 'How modern small VLAs turn pixels and language into continuous robot motion',
  },
  {
    slug: 'small-vla-benchmark',
    short: 'Benchmark',
    role: 'Coming next · stress-tests',
    title: 'Empirical stress-tests on LIBERO & Meta-World (coming in Part 3)',
    upcoming: true,
  },
];

export default function SmallVlaSeriesStepper({ currentSlug }) {
  const idx = SMALL_VLA_SERIES.findIndex((item) => !item.upcoming && item.slug === currentSlug);
  if (idx === -1) return null;

  const prev = idx > 0 && !SMALL_VLA_SERIES[idx - 1].upcoming ? SMALL_VLA_SERIES[idx - 1] : null;
  const next =
    idx < SMALL_VLA_SERIES.length - 1 && !SMALL_VLA_SERIES[idx + 1].upcoming
      ? SMALL_VLA_SERIES[idx + 1]
      : null;

  return (
    <aside className="alignment-thread-card" aria-label="Small-VLA Series">
      <div className="alignment-thread-eyebrow">
        Part {idx + 1} of {SMALL_VLA_SERIES.length} · The Small-VLA Guide &amp; Benchmark Series
      </div>
      <h2 className="alignment-thread-title">
        From RL Intuition to Compact VLA Architectures and Robustness Stress-Tests
      </h2>

      <div className="alignment-thread-steps is-three-col">
        {SMALL_VLA_SERIES.map((step, i) => {
          const isCurrent = i === idx;
          if (step.upcoming) {
            return (
              <div
                key={step.slug}
                className="alignment-thread-step is-upcoming"
                aria-disabled="true"
                title={step.title}
              >
                <span className="alignment-thread-step-num">0{i + 1}</span>
                <span className="alignment-thread-step-name">{step.short}</span>
                <span className="alignment-thread-step-role">{step.role}</span>
              </div>
            );
          }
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

      {(prev || next) && (
        <div className="alignment-thread-nav">
          <div>
            {prev && (
              <Link href={`/blogs/${prev.slug}/`} className="alignment-thread-nav-link">
                <span className="alignment-thread-nav-dir">← Previous Part ({prev.short})</span>
                <span className="alignment-thread-nav-label">{prev.title}</span>
              </Link>
            )}
          </div>
          <div>
            {next && (
              <Link href={`/blogs/${next.slug}/`} className="alignment-thread-nav-link is-next">
                <span className="alignment-thread-nav-dir">Next Part ({next.short}) →</span>
                <span className="alignment-thread-nav-label">{next.title}</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
