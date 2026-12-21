'use client';

import React, { useState } from 'react';

export default function BlogReferences({
  references,
  bibUrl,
  rawBib,
  isOpen,
  onToggle,
  highlightedKey,
  compactTop = false,
}) {
  const [copied, setCopied] = useState(false);

  if (!Array.isArray(references) || references.length === 0) {
    return null;
  }

  const handleCopy = async () => {
    if (!rawBib || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(rawBib);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <section
      id="references"
      className={`blog-refs-section ${compactTop ? 'mt-3' : 'mt-5'}`}
      aria-label="References"
    >
      <details className="blog-refs-details" open={isOpen}>
        <summary
          className="blog-refs-summary"
          onClick={(e) => {
            e.preventDefault();
            onToggle(!isOpen);
          }}
          aria-expanded={isOpen}
        >
          <span className="blog-refs-summary-left">
            <span className={`blog-refs-chevron ${isOpen ? 'is-open' : ''}`} aria-hidden="true">
              ▸
            </span>
            <span className="blog-refs-heading">References</span>
            <span className="blog-refs-count">
              {references.length === 1 ? '1 entry' : `${references.length} entries`}
            </span>
          </span>
          <span className="blog-refs-toggle-label">
            {isOpen ? 'Collapse ▴' : 'Expand ▾'}
          </span>
        </summary>

        <div className="blog-refs-body">
          {(bibUrl || rawBib) && (
            <div className="blog-refs-toolbar">
              <span className="blog-refs-toolbar-note">
                Generated from BibTeX · click any title to open the paper
              </span>
              <div className="blog-refs-toolbar-actions">
                {rawBib && (
                  <button
                    type="button"
                    className="blog-refs-action-btn"
                    onClick={handleCopy}
                  >
                    {copied ? 'Copied .bib ✓' : 'Copy BibTeX'}
                  </button>
                )}
                {bibUrl && (
                  <a href={bibUrl} download className="blog-refs-action-btn">
                    Download .bib ↓
                  </a>
                )}
              </div>
            </div>
          )}

          <ol className="blog-refs-list">
            {references.map((ref) => {
              const isHighlighted = highlightedKey === ref.key;
              return (
                <li
                  key={ref.key}
                  id={`ref-${ref.key}`}
                  className={`blog-ref-item${isHighlighted ? ' is-highlighted' : ''}`}
                >
                  <span className="blog-ref-num">[{ref.num}]</span>
                  <div className="blog-ref-content">
                    {ref.authors && (
                      <span className="blog-ref-authors">
                        {ref.authors.endsWith('.') ? `${ref.authors} ` : `${ref.authors}. `}
                      </span>
                    )}
                    {ref.url ? (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="blog-ref-title"
                      >
                        {ref.title}
                      </a>
                    ) : (
                      <span className="blog-ref-title">{ref.title}</span>
                    )}
                    {ref.venue ? (
                      <span className="blog-ref-venue">
                        {ref.title && /[.?!]$/.test(ref.title) ? ' ' : '. '}
                        {ref.venue.replace(/\.$/, '')}.
                      </span>
                    ) : (
                      ref.title && !/[.?!]$/.test(ref.title) && <span>.</span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </details>
    </section>
  );
}
