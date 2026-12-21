'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

export default function ExpandableFigure({ name, children }) {
  const anchorRef = useRef(null);
  const btnRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [placeholderH, setPlaceholderH] = useState(null);

  const openFullscreen = useCallback(() => {
    const h = anchorRef.current?.getBoundingClientRect().height || 0;
    setPlaceholderH(h > 0 ? Math.round(h) : null);
    setExpanded(true);
  }, []);

  const closeFullscreen = useCallback(() => {
    setExpanded(false);
    setPlaceholderH(null);
    window.requestAnimationFrame(() => {
      btnRef.current?.focus({ preventScroll: true });
    });
  }, []);

  const handleToggle = (event) => {
    event.stopPropagation();
    if (expanded) closeFullscreen();
    else openFullscreen();
  };

  useEffect(() => {
    if (!expanded) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      if (
        document.querySelector('.lightbox-backdrop') ||
        document.querySelector('.vla-node-popover.is-pinned')
      ) {
        return;
      }
      event.preventDefault();
      closeFullscreen();
    };

    window.addEventListener('keydown', onKeyDown);
    const raf = window.requestAnimationFrame(() => {
      window.dispatchEvent(new Event('resize'));
    });

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      window.requestAnimationFrame(() => {
        window.dispatchEvent(new Event('resize'));
      });
    };
  }, [expanded, closeFullscreen]);

  return (
    <div
      ref={anchorRef}
      className={`sci-figure-anchor ${expanded ? 'is-expanded' : ''}`}
      data-expandable-figure={name}
      style={expanded && placeholderH ? { minHeight: `${placeholderH}px` } : undefined}
    >
      {expanded && (
        <div
          className="sci-figure-backdrop"
          aria-hidden="true"
          onClick={(event) => {
            event.stopPropagation();
            closeFullscreen();
          }}
        />
      )}
      <div
        className={`sci-figure-shell ${expanded ? 'is-fullscreen' : ''}`}
        role={expanded ? 'dialog' : undefined}
        aria-modal={expanded ? 'true' : undefined}
        aria-label={expanded ? 'Expanded figure view' : undefined}
        onClick={
          expanded
            ? (event) => {
                if (event.target === event.currentTarget) {
                  event.stopPropagation();
                  closeFullscreen();
                }
              }
            : undefined
        }
      >
        <div className="sci-figure-frame">
          <button
            ref={btnRef}
            type="button"
            className="sci-figure-expand-btn"
            aria-expanded={expanded}
            aria-label={expanded ? 'Exit full-screen figure' : 'Expand figure to full screen'}
            title={expanded ? 'Exit full screen (Esc)' : 'Expand to full screen'}
            onClick={handleToggle}
          >
            {expanded ? (
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="4 14 10 14 10 20" />
                <polyline points="20 10 14 10 14 4" />
                <line x1="14" y1="10" x2="21" y2="3" />
                <line x1="3" y1="21" x2="10" y2="14" />
              </svg>
            ) : (
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="15 3 21 3 21 9" />
                <polyline points="9 21 3 21 3 15" />
                <line x1="21" y1="3" x2="14" y2="10" />
                <line x1="3" y1="21" x2="10" y2="14" />
              </svg>
            )}
          </button>
          {children}
        </div>
      </div>
    </div>
  );
}
