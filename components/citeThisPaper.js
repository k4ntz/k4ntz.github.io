'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function CiteThisPaper({ papers }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [copiedKey, setCopiedKey] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (!Array.isArray(papers) || papers.length === 0) {
    return null;
  }

  const paper = papers[activeIdx] || papers[0];
  const isCopied = copiedKey === paper.key;

  const handleCopy = async () => {
    if (!paper.bibtex || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(paper.bibtex);
      setCopiedKey(paper.key);
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <section id="cite-this-paper" className="blog-cite-section mt-5" aria-label="Cite this paper">
      <div className="blog-cite-card">
        <div className="blog-cite-header">
          <div className="blog-cite-header-left">
            <h2 className="blog-cite-heading">Cite This Paper</h2>
            <span className="blog-refs-count">
              {paper.thirdParty ? 'Original Paper' : 'BibTeX'}
            </span>
          </div>
          <div className="blog-cite-actions">
            {paper.url && (
              <a
                href={paper.url}
                target="_blank"
                rel="noopener noreferrer"
                className="blog-refs-action-btn blog-cite-paper-link"
              >
                Read full paper ↗
              </a>
            )}
            <button
              type="button"
              className="blog-refs-action-btn"
              onClick={handleCopy}
            >
              {isCopied ? 'Copied ✓' : 'Copy BibTeX'}
            </button>
          </div>
        </div>

        {papers.length > 1 && (
          <div className="blog-cite-tabs" role="tablist" aria-label="Select paper to cite">
            {papers.map((item, idx) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className={`blog-cite-tab${idx === activeIdx ? ' is-active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                {item.label || item.key}
              </button>
            ))}
          </div>
        )}

        <pre className="blog-cite-pre">
          <code>{paper.bibtex}</code>
        </pre>
      </div>
    </section>
  );
}
