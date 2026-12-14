'use client';
/* eslint-disable @next/next/no-img-element */

import React, { useState, useMemo, useRef, useEffect, useLayoutEffect } from 'react';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Picks `count` evenly spaced indices spanning [0 .. total - 1] so a collapsed
 * preview represents the full sequence from start to finish.
 */
export function getEvenlySpacedIndices(total, count) {
  if (total <= 0) return [];
  if (count >= total) return Array.from({ length: total }, (_, i) => i);
  if (count <= 1) return [0];
  const indices = new Set();
  for (let k = 0; k < count; k += 1) {
    indices.add(Math.round((k * (total - 1)) / (count - 1)));
  }
  return Array.from(indices).sort((a, b) => a - b);
}

/**
 * Reusable expandable photo gallery.
 * - Shows `initialCount` evenly-spaced photos by default (e.g. 6 diverse shots across 35).
 * - Clicking "Show all N photos" smoothly FLIP-glides the initial anchor photos to their
 *   true chronological slots while the intermediate photos bloom in between them.
 */
export default function ExpandableGallery({
  images = [],
  initialCount = 6,
  className = 'robotics-gallery',
}) {
  const [expanded, setExpanded] = useState(false);
  const [hasAnimatedExpand, setHasAnimatedExpand] = useState(false);
  const itemRefs = useRef(new Map());
  const prevRectsRef = useRef(null);

  const canExpand = images.length > initialCount;

  const previewIndexSet = useMemo(
    () => new Set(getEvenlySpacedIndices(images.length, initialCount)),
    [images.length, initialCount]
  );

  const visibleEntries = useMemo(() => {
    if (!canExpand || expanded) {
      let revealRank = 0;
      return images.map((img, idx) => {
        const isAnchor = previewIndexSet.has(idx);
        const order = isAnchor ? 0 : revealRank++;
        return { img, idx, isAnchor, revealOrder: order };
      });
    }
    return images
      .map((img, idx) => ({ img, idx, isAnchor: true, revealOrder: 0 }))
      .filter((entry) => previewIndexSet.has(entry.idx));
  }, [images, canExpand, expanded, previewIndexSet]);

  const remainingCount = Math.max(0, images.length - previewIndexSet.size);

  const handleToggle = () => {
    // Capture current viewport positions of visible tiles for FLIP glide
    const snapshot = new Map();
    itemRefs.current.forEach((el, src) => {
      if (el) snapshot.set(src, el.getBoundingClientRect());
    });
    prevRectsRef.current = snapshot;

    if (!expanded) {
      setHasAnimatedExpand(true);
      setExpanded(true);
    } else {
      setExpanded(false);
    }
  };

  // FLIP animation: smoothly glide anchor images from preview positions into full-grid positions
  useIsomorphicLayoutEffect(() => {
    const prevRects = prevRectsRef.current;
    if (!prevRects || prevRects.size === 0) return;
    prevRectsRef.current = null;

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const animating = [];
    itemRefs.current.forEach((el, src) => {
      if (!el) return;
      const prev = prevRects.get(src);
      if (!prev) return;
      const next = el.getBoundingClientRect();
      const dx = prev.left - next.left;
      const dy = prev.top - next.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;

      el.style.transition = 'none';
      el.style.transform = `translate(${dx}px, ${dy}px)`;
      animating.push(el);
    });

    if (animating.length === 0) return;

    // Force reflow so browser registers inverted start positions
    void animating[0].getBoundingClientRect();

    const rafId = requestAnimationFrame(() => {
      animating.forEach((el) => {
        el.style.transition = 'transform 440ms cubic-bezier(0.22, 1, 0.36, 1)';
        el.style.transform = 'translate(0, 0)';
      });
    });

    const cleanupTimer = setTimeout(() => {
      animating.forEach((el) => {
        el.style.transition = '';
        el.style.transform = '';
      });
    }, 480);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(cleanupTimer);
    };
  }, [expanded]);

  const galleryPayload = useMemo(
    () => JSON.stringify(images.map(({ src, alt }) => ({ src, alt: alt || '' }))),
    [images]
  );

  return (
    <div className="expandable-gallery-wrap">
      <div className={className} data-gallery-all={galleryPayload}>
        {visibleEntries.map(({ img, idx, isAnchor, revealOrder }) => {
          const isNewFill = expanded && hasAnimatedExpand && !isAnchor;
          return (
            <div
              key={`${img.src}-${idx}`}
              ref={(el) => {
                if (el) itemRefs.current.set(img.src, el);
                else itemRefs.current.delete(img.src);
              }}
              className={`gallery-tile ${isNewFill ? 'gallery-tile-enter' : ''}`}
              style={
                isNewFill
                  ? { animationDelay: `${Math.min(revealOrder * 20, 380)}ms` }
                  : undefined
              }
            >
              <img
                src={img.src}
                alt={img.alt || ''}
                loading={img.loading || 'lazy'}
              />
            </div>
          );
        })}
      </div>

      {canExpand && (
        <div className="gallery-expand-bar">
          <button
            type="button"
            className="gallery-expand-btn"
            onClick={handleToggle}
            aria-expanded={expanded}
          >
            {expanded ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m18 15-6-6-6 6" />
                </svg>
                <span>Show fewer ({previewIndexSet.size} highlights)</span>
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                <span>Show all {images.length} photos</span>
                <span className="gallery-expand-count">+{remainingCount}</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
