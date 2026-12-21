'use client';

import React, { useCallback, useContext, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { GLOSSARY } from '@/lib/glossary';
import { BlogCitationsContext } from '@/lib/citationsContext';

const OPEN_EVENT = 'vla-glossary-open';

function computePopoverPosition(el) {
  const rect = el.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const width = Math.min(340, vw - 24);
  const centerX = rect.left + rect.width / 2;
  const left = Math.max(12, Math.min(vw - width - 12, centerX - width / 2));
  const caretLeft = Math.max(14, Math.min(width - 14, centerX - left));
  const spaceAbove = rect.top - 72; // account for sticky top navbar
  const spaceBelow = vh - rect.bottom;
  const place = spaceAbove >= 190 || spaceAbove >= spaceBelow ? 'top' : 'bottom';
  const top = place === 'top' ? rect.top - 8 : rect.bottom + 8;
  return { top, left, width, caretLeft, place };
}

export default function GlossaryTerm({ term, children, className = '' }) {
  const entry = GLOSSARY[term];
  const tipId = useId();
  const router = useRouter();
  const { citationMap, openReference } = useContext(BlogCitationsContext);

  const triggerRef = useRef(null);
  const popoverRef = useRef(null);
  const closeTimerRef = useRef(null);

  const [state, setState] = useState({ open: false, pinned: false, pos: null });

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeNow = useCallback(() => {
    clearCloseTimer();
    setState((prev) => (prev.open || prev.pinned ? { open: false, pinned: false, pos: null } : prev));
  }, [clearCloseTimer]);

  const openWith = useCallback(
    (pinned) => {
      clearCloseTimer();
      const el = triggerRef.current;
      if (!el || typeof window === 'undefined') return;
      const pos = computePopoverPosition(el);
      window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: tipId }));
      setState((prev) => ({ open: true, pinned: pinned || prev.pinned, pos }));
    },
    [clearCloseTimer, tipId]
  );

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setState((prev) => (prev.pinned ? prev : { open: false, pinned: false, pos: null }));
    }, 150);
  }, [clearCloseTimer]);

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  useEffect(() => {
    if (!state.open) return undefined;

    const onOtherOpen = (event) => {
      if (event.detail !== tipId) closeNow();
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeNow();
        triggerRef.current?.focus();
      }
    };
    const onPointerDown = (event) => {
      const target = event.target;
      if (triggerRef.current?.contains(target) || popoverRef.current?.contains(target)) {
        return;
      }
      closeNow();
    };
    const onViewportChange = () => {
      if (!state.pinned) {
        closeNow();
        return;
      }
      const el = triggerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 48 || rect.top > window.innerHeight - 24) {
        closeNow();
        return;
      }
      setState((prev) => (prev.open ? { ...prev, pos: computePopoverPosition(el) } : prev));
    };

    window.addEventListener(OPEN_EVENT, onOtherOpen);
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('scroll', onViewportChange, { passive: true });
    window.addEventListener('resize', onViewportChange, { passive: true });

    return () => {
      window.removeEventListener(OPEN_EVENT, onOtherOpen);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onViewportChange);
      window.removeEventListener('resize', onViewportChange);
    };
  }, [state.open, state.pinned, tipId, closeNow]);

  if (!entry) {
    return <span className={className || undefined}>{children}</span>;
  }

  const isOnPrimer = (router?.asPath || '').startsWith('/blogs/small-vla-foundations');
  const showPrimerLink = Boolean(entry.primerHref && !isOnPrimer);
  const resolvedCites = Array.isArray(entry.cite)
    ? entry.cite.map((k) => citationMap?.[k]).filter(Boolean)
    : [];

  const handleClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    clearCloseTimer();
    if (state.pinned) {
      closeNow();
    } else {
      const el = triggerRef.current;
      if (!el) return;
      window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: tipId }));
      setState({ open: true, pinned: true, pos: computePopoverPosition(el) });
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      handleClick(event);
    }
  };

  const handleBlur = (event) => {
    const next = event.relatedTarget;
    if (next && (triggerRef.current?.contains(next) || popoverRef.current?.contains(next))) {
      return;
    }
    if (!state.pinned) {
      scheduleClose();
    }
  };

  const accent = entry.accent || 'var(--accent)';
  const pos = state.pos;

  return (
    <>
      <span
        ref={triggerRef}
        role="button"
        tabIndex={0}
        className={`term-tip-trigger ${state.open ? 'is-open' : ''} ${className}`.trim()}
        style={{ '--tip-accent': accent }}
        aria-expanded={state.open}
        aria-describedby={state.open ? tipId : undefined}
        data-glossary-term={term}
        onMouseEnter={() => openWith(false)}
        onMouseLeave={scheduleClose}
        onFocus={() => openWith(false)}
        onBlur={handleBlur}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        {children}
      </span>

      {state.open &&
        pos &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popoverRef}
            id={tipId}
            role="tooltip"
            className={`vla-node-popover term-tip-popover is-${pos.place} ${state.pinned ? 'is-pinned' : ''}`}
            style={{
              top: `${pos.top}px`,
              left: `${pos.left}px`,
              width: `${pos.width}px`,
              '--tip-accent': accent,
            }}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleClose}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="vla-node-popover-head">
              <div className="vla-node-popover-titles">
                <span className="vla-node-popover-title">{entry.title}</span>
              </div>
              <div className="vla-node-popover-actions">
                {entry.badge && <span className="vla-node-popover-badge">{entry.badge}</span>}
                {state.pinned && (
                  <button
                    type="button"
                    className="vla-node-popover-close"
                    aria-label="Close term explanation"
                    onClick={closeNow}
                  >
                    ×
                  </button>
                )}
              </div>
            </div>

            <p className="vla-node-popover-body">{entry.detail}</p>

            {entry.analogy && (
              <p className="term-tip-analogy">
                <strong>Intuition:</strong> {entry.analogy}
              </p>
            )}

            {Array.isArray(entry.specs) && entry.specs.length > 0 && (
              <div className="vla-node-popover-specs">
                {entry.specs.map((item) => (
                  <span key={item} className="vla-node-popover-spec">
                    {item}
                  </span>
                ))}
              </div>
            )}

            {(resolvedCites.length > 0 || showPrimerLink) && (
              <div className="term-tip-footer">
                {resolvedCites.length > 0 && (
                  <span className="term-tip-cites">
                    Refs:{' '}
                    {resolvedCites.map((ref, idx) => (
                      <React.Fragment key={ref.key}>
                        {idx > 0 && ', '}
                        <a
                          href={`#ref-${ref.key}`}
                          className="term-tip-cite-link"
                          title={`${ref.shortAuthor} (${ref.year}) — ${ref.title}`}
                          onClick={(e) => {
                            e.preventDefault();
                            closeNow();
                            if (openReference) openReference(ref.key);
                          }}
                        >
                          [{ref.num}]
                        </a>
                      </React.Fragment>
                    ))}
                  </span>
                )}
                {showPrimerLink && (
                  <Link href={entry.primerHref} className="term-tip-primer-link" onClick={closeNow}>
                    {entry.primerLabel || 'Part 1'} →
                  </Link>
                )}
              </div>
            )}

            <svg
              className="vla-node-popover-caret"
              style={{ left: `${pos.caretLeft}px` }}
              width="14"
              height="8"
              viewBox="0 0 14 8"
              aria-hidden="true"
            >
              {pos.place === 'top' ? (
                <path
                  d="M1 0 L7 7 L13 0"
                  fill="var(--bg-elevated)"
                  stroke="var(--tip-accent, var(--border-strong))"
                  strokeWidth="1.25"
                />
              ) : (
                <path
                  d="M1 8 L7 1 L13 8"
                  fill="var(--bg-elevated)"
                  stroke="var(--tip-accent, var(--border-strong))"
                  strokeWidth="1.25"
                />
              )}
            </svg>
          </div>,
          document.body
        )}
    </>
  );
}
