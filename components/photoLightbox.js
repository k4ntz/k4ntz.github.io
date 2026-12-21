'use client';
/* eslint-disable @next/next/no-img-element */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';

/**
 * Reusable full-screen Photo Lightbox Carousel.
 * Supports keyboard navigation (← / → / Esc / Z), touch swipe, 2× click-to-zoom,
 * and an optional horizontally scrollable bottom thumbnail filmstrip.
 */
export function PhotoLightbox({
  images = [],
  currentIndex = null,
  onClose,
  onSelectIndex,
  showFilmstrip = true,
}) {
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef(null);
  const activeThumbRef = useRef(null);
  const isOpen = currentIndex !== null && images.length > 0 && currentIndex >= 0 && currentIndex < images.length;

  const goPrev = useCallback(() => {
    if (!images.length) return;
    setZoomed(false);
    onSelectIndex((currentIndex - 1 + images.length) % images.length);
  }, [currentIndex, images.length, onSelectIndex]);

  const goNext = useCallback(() => {
    if (!images.length) return;
    setZoomed(false);
    onSelectIndex((currentIndex + 1) % images.length);
  }, [currentIndex, images.length, onSelectIndex]);

  const handleClose = useCallback(() => {
    setZoomed(false);
    onClose();
  }, [onClose]);

  const selectDirect = useCallback((idx) => {
    setZoomed(false);
    onSelectIndex(idx);
  }, [onSelectIndex]);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === 'z') {
        e.preventDefault();
        setZoomed((z) => !z);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, goNext, goPrev, handleClose]);

  // Keep active filmstrip thumbnail centered in view
  useEffect(() => {
    if (isOpen && showFilmstrip && activeThumbRef.current) {
      activeThumbRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [isOpen, showFilmstrip, currentIndex]);

  if (!isOpen || typeof document === 'undefined') return null;

  const current = images[currentIndex];
  const hasMultiple = images.length > 1;

  const onTouchStart = (e) => {
    if (e.touches && e.touches.length === 1) {
      touchStartX.current = e.touches[0].clientX;
    }
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null || !e.changedTouches || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 45 && !zoomed) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  return createPortal(
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Photo carousel viewer"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Top Toolbar */}
      <div className="lightbox-topbar">
        <div className="lightbox-counter">
          {currentIndex + 1} / {images.length}
        </div>
        {current.alt && (
          <div className="lightbox-caption" title={current.alt}>
            {current.alt}
          </div>
        )}
        <div className="lightbox-controls">
          <button
            type="button"
            className="lightbox-icon-btn"
            onClick={() => setZoomed((z) => !z)}
            title={zoomed ? 'Reset zoom (Z)' : 'Zoom in (Z)'}
            aria-label={zoomed ? 'Reset zoom' : 'Zoom in'}
          >
            {zoomed ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3M8 11h6" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3M11 8v6M8 11h6" />
              </svg>
            )}
          </button>
          <button
            type="button"
            className="lightbox-icon-btn"
            onClick={handleClose}
            title="Close (Esc)"
            aria-label="Close photo viewer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Carousel Stage */}
      <div
        className={`lightbox-stage ${zoomed ? 'is-zoomed' : ''}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) handleClose();
        }}
      >
        {hasMultiple && (
          <button
            type="button"
            className="lightbox-nav-btn lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous photo"
            title="Previous (←)"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
        )}

        <img
          key={current.src}
          src={current.src}
          alt={current.alt || `Photo ${currentIndex + 1}`}
          className={`lightbox-image ${zoomed ? 'is-zoomed' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            setZoomed((z) => !z);
          }}
        />

        {hasMultiple && (
          <button
            type="button"
            className="lightbox-nav-btn lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next photo"
            title="Next (→)"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        )}
      </div>

      {/* Optional Thumbnail Filmstrip */}
      {showFilmstrip && hasMultiple && (
        <div className="lightbox-filmstrip" role="tablist" aria-label="Photo thumbnails">
          <div className="lightbox-filmstrip-track">
            {images.map((img, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={`${img.src}-${idx}`}
                  ref={isActive ? activeThumbRef : null}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View photo ${idx + 1}${img.alt ? `: ${img.alt}` : ''}`}
                  className={`lightbox-thumb-btn ${isActive ? 'active' : ''}`}
                  onClick={() => selectDirect(idx)}
                >
                  <img src={img.src} alt="" loading="lazy" />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>,
    document.body
  );
}

/**
 * Reusable Article Wrapper that automatically upgrades all matching images inside its
 * children (e.g. Markdown `.robotics-gallery img`) into an interactive PhotoLightbox carousel.
 */
export default function ArticleLightboxProvider({
  children,
  selector = '.robotics-gallery img, .robotics-markdown img',
  showFilmstrip = true,
}) {
  const containerRef = useRef(null);
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(null);

  const handleContainerClick = (e) => {
    const target = e.target;
    if (!target || target.tagName !== 'IMG') return;
    if (target.closest && target.closest('[data-no-lightbox="true"]')) return;
    if (!containerRef.current) return;

    const matched = Array.from(containerRef.current.querySelectorAll(selector));
    if (!matched.includes(target)) return;

    const clickedSrc = target.getAttribute('src') || target.currentSrc;
    const seen = new Set();
    const collected = [];
    const visitedGalleries = new Set();

    const pushImage = (src, alt) => {
      if (!src || seen.has(src)) return;
      seen.add(src);
      collected.push({ src, alt: alt || '' });
    };

    // Walk DOM images in document order; when an image belongs to an ExpandableGallery
    // with `data-gallery-all`, include its complete photo library even while collapsed.
    matched.forEach((imgEl) => {
      if (imgEl.closest && imgEl.closest('[data-no-lightbox="true"]')) return;
      const galleryEl = imgEl.closest('[data-gallery-all]');
      if (galleryEl && !visitedGalleries.has(galleryEl)) {
        visitedGalleries.add(galleryEl);
        try {
          const fullList = JSON.parse(galleryEl.getAttribute('data-gallery-all') || '[]');
          fullList.forEach((item) => pushImage(item.src, item.alt));
          return;
        } catch {
          // Fall back to DOM element if JSON parsing fails
        }
      } else if (galleryEl && visitedGalleries.has(galleryEl)) {
        return;
      }
      pushImage(imgEl.getAttribute('src') || imgEl.currentSrc, imgEl.getAttribute('alt') || '');
    });

    if (collected.length > 0) {
      const clickedIdx = Math.max(0, collected.findIndex((item) => item.src === clickedSrc));
      setImages(collected);
      setCurrentIndex(clickedIdx);
    }
  };

  return (
    <div ref={containerRef} className="lightbox-scope" onClick={handleContainerClick}>
      {children}
      <PhotoLightbox
        images={images}
        currentIndex={currentIndex}
        onClose={() => setCurrentIndex(null)}
        onSelectIndex={setCurrentIndex}
        showFilmstrip={showFilmstrip}
      />
    </div>
  );
}
