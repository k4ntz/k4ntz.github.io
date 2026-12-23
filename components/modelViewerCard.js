'use client';
/* eslint-disable @next/next/no-img-element */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PhotoLightbox } from '@/components/photoLightbox';

let mvPromise = null;

function ensureModelViewerLoaded() {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.customElements?.get('model-viewer')) return Promise.resolve();
  if (mvPromise) return mvPromise;

  window.ModelViewerElement = window.ModelViewerElement || {};
  window.ModelViewerElement.dracoDecoderLocation = '/vendor/model-viewer/draco/';

  mvPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[data-model-viewer="true"]');
    if (existing) {
      window.customElements.whenDefined('model-viewer').then(resolve, reject);
      return;
    }
    const script = document.createElement('script');
    script.type = 'module';
    script.src = '/vendor/model-viewer/model-viewer.min.js';
    script.dataset.modelViewer = 'true';
    script.addEventListener('load', () => {
      window.customElements.whenDefined('model-viewer').then(resolve, reject);
    });
    script.addEventListener('error', () => {
      mvPromise = null;
      reject(new Error('Failed to load local model-viewer runtime.'));
    });
    document.head.appendChild(script);
  });

  return mvPromise;
}

function easeInOutSine(t) {
  const clamped = Math.min(1, Math.max(0, t));
  return 0.5 - 0.5 * Math.cos(Math.PI * clamped);
}

const INTRO_DURATION_MS = 2800;
const INTRO_AMPLITUDE_RAD = (24 * Math.PI) / 180;

// Smooth C1 sway: 0 -> +24 deg -> -24 deg -> 0 deg so the camera starts and
// finishes cleanly at the hero angle with zero pop from the poster frame.
function computeIntroOffsetRad(u) {
  if (u < 0.34) {
    return INTRO_AMPLITUDE_RAD * easeInOutSine(u / 0.34);
  }
  if (u < 0.72) {
    return INTRO_AMPLITUDE_RAD * (1 - 2 * easeInOutSine((u - 0.34) / 0.38));
  }
  return -INTRO_AMPLITUDE_RAD * (1 - easeInOutSine((u - 0.72) / 0.28));
}

function parseTargetMeters(targetStr) {
  if (!targetStr || typeof targetStr !== 'string') return [0, 0, 0];
  const matches = targetStr.match(/[-+]?\d*\.?\d+/g);
  if (!matches || matches.length < 3) return [0, 0, 0];
  return [
    Number(matches[0]) || 0,
    Number(matches[1]) || 0,
    Number(matches[2]) || 0,
  ];
}

function CubeIcon({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
      <path d="M3 7l9 5 9-5" />
      <path d="M12 22V12" />
    </svg>
  );
}

export default function ModelViewerCard({
  id,
  title,
  subtitle,
  takeaway,
  tabRows = [],
  activeModel,
  gallery = [],
  introRotate = true,
  presets = [],
  defaultPresetId = 'three-quarter',
  getPresetsForSubject,
  minCameraOrbit,
  maxCameraOrbit,
  minRadiusM = 0.032,
  maxRadiusM = 1.4,
  onSelectTab,
  footerNote,
}) {
  const hasGallery = Array.isArray(gallery) && gallery.length > 0;
  const totalSlides = hasGallery ? gallery.length + 1 : 1;

  const stageRef = useRef(null);
  const viewerRef = useRef(null);
  const stripRef = useRef(null);
  const panOverlayRef = useRef(null);
  const pendingCameraRef = useRef(null);
  const introRafRef = useRef(null);
  const introPendingFrameRef = useRef(null);
  const shouldPlayIntroRef = useRef(false);
  const hasPlayedIntroRef = useRef(false);
  const panDragRef = useRef(null);

  const [viewMode, setViewMode] = useState(hasGallery ? 'gallery' : '3d');
  const [slideIndex, setSlideIndex] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [isLoadingModel, setIsLoadingModel] = useState(false);
  const [activePresetId, setActivePresetId] = useState(defaultPresetId);
  const [dragMode, setDragMode] = useState('orbit');
  const [isPanning, setIsPanning] = useState(false);
  const [isIntroPlaying, setIsIntroPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  const effectiveMode = hasGallery ? viewMode : '3d';
  const safeSlideIndex = hasGallery ? Math.min(slideIndex, gallery.length - 1) : 0;
  const activeSlide = hasGallery ? gallery[safeSlideIndex] : null;
  const is3DActive = effectiveMode === '3d';

  const currentPreset =
    presets.find((p) => p.id === activePresetId) || presets[0] || null;
  const defaultPreset =
    presets.find((p) => p.id === defaultPresetId) || presets[0] || null;

  const currentPresetRef = useRef(currentPreset);
  const defaultPresetRef = useRef(defaultPreset);
  const isRevealedRef = useRef(isRevealed);
  const introRotateRef = useRef(introRotate);
  const is3DActiveRef = useRef(is3DActive);
  const minRadiusRef = useRef(minRadiusM);
  const maxRadiusRef = useRef(maxRadiusM);

  useEffect(() => {
    currentPresetRef.current = currentPreset;
    defaultPresetRef.current = defaultPreset;
    isRevealedRef.current = isRevealed;
    introRotateRef.current = introRotate;
    is3DActiveRef.current = is3DActive;
    minRadiusRef.current = minRadiusM;
    maxRadiusRef.current = maxRadiusM;
  }, [
    currentPreset,
    defaultPreset,
    isRevealed,
    introRotate,
    is3DActive,
    minRadiusM,
    maxRadiusM,
  ]);

  const stopIntroFrames = useCallback(() => {
    if (introPendingFrameRef.current !== null) {
      window.cancelAnimationFrame(introPendingFrameRef.current);
      introPendingFrameRef.current = null;
    }
    if (introRafRef.current !== null) {
      window.cancelAnimationFrame(introRafRef.current);
      introRafRef.current = null;
    }
  }, []);

  const cancelIntroRotation = useCallback(() => {
    shouldPlayIntroRef.current = false;
    stopIntroFrames();
    setIsIntroPlaying(false);
  }, [stopIntroFrames]);

  const startIntroRotation = useCallback(
    (force = false) => {
      if (typeof window === 'undefined') return;
      if (!force && !introRotateRef.current) return;
      if (
        !force &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }
      const el = viewerRef.current;
      if (!el || typeof el.getCameraOrbit !== 'function') return;

      stopIntroFrames();
      setIsIntroPlaying(true);

      // Wait one animation frame so model-viewer paints the exact landing orbit first.
      introPendingFrameRef.current = window.requestAnimationFrame(() => {
        introPendingFrameRef.current = null;
        const targetEl = viewerRef.current;
        if (!targetEl || !is3DActiveRef.current) {
          setIsIntroPlaying(false);
          return;
        }
        const base = targetEl.getCameraOrbit();
        const startTime = performance.now();

        const tick = (now) => {
          const activeEl = viewerRef.current;
          if (!activeEl || !is3DActiveRef.current) {
            introRafRef.current = null;
            setIsIntroPlaying(false);
            return;
          }
          const u = Math.min(1, (now - startTime) / INTRO_DURATION_MS);
          const offset = computeIntroOffsetRad(u);
          activeEl.cameraOrbit = `${base.theta + offset}rad ${base.phi}rad ${base.radius}m`;
          if (typeof activeEl.jumpCameraToGoal === 'function') {
            activeEl.jumpCameraToGoal();
          }
          if (u < 1) {
            introRafRef.current = window.requestAnimationFrame(tick);
          } else {
            introRafRef.current = null;
            setIsIntroPlaying(false);
          }
        };

        introRafRef.current = window.requestAnimationFrame(tick);
      });
    },
    [stopIntroFrames]
  );

  // Cancel any in-flight animation cleanly on unmount without calling setState.
  useEffect(() => stopIntroFrames, [stopIntroFrames]);

  // Track native fullscreen changes for the 3D stage.
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(stageRef.current && document.fullscreenElement === stageRef.current));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Load the self-hosted @google/model-viewer module when this card mounts.
  // GLBs stay unrequested until the reader explicitly opens the 3D view.
  useEffect(() => {
    ensureModelViewerLoaded().catch(() => {
      // Handled with an inline error only if the reader clicks to reveal 3D.
    });
  }, []);

  // Dismiss poster and apply the pending camera once the reader reveals 3D (or reloads).
  useEffect(() => {
    if (!isRevealed) return undefined;
    let cancelled = false;
    ensureModelViewerLoaded()
      .then(() => {
        if (cancelled) return;
        const el = viewerRef.current;
        if (!el) return;
        const pending = pendingCameraRef.current;
        if (pending) {
          el.setAttribute('camera-target', pending.target);
          el.setAttribute('camera-orbit', pending.orbit);
        }
        if (typeof el.dismissPoster === 'function') {
          el.dismissPoster();
        }
      })
      .catch(() => {
        if (cancelled) return;
        setIsRevealed(false);
        setIsLoadingModel(false);
        setErrorMsg('Could not load the local 3D viewer runtime.');
      });
    return () => {
      cancelled = true;
    };
  }, [isRevealed, reloadNonce]);

  // Attach load, error, poster-dismissed, user-interaction, and webglcontextlost listeners.
  useEffect(() => {
    const el = viewerRef.current;
    if (!el) return undefined;
    let attachedCanvas = null;

    const handleContextLost = (event) => {
      if (event && typeof event.preventDefault === 'function') {
        event.preventDefault();
      }
      cancelIntroRotation();
      setIsLoadingModel(false);
      setModelLoaded(false);
      setErrorMsg('WebGL context was lost. Reload to restore the 3D preview.');
    };

    const handleLoad = () => {
      const pending = pendingCameraRef.current;
      pendingCameraRef.current = null;
      if (pending) {
        el.cameraTarget = pending.target;
        el.cameraOrbit = pending.orbit;
        if (typeof el.jumpCameraToGoal === 'function') {
          el.jumpCameraToGoal();
        }
      }
      const canvas = el.shadowRoot?.querySelector('canvas') || null;
      if (canvas && canvas !== attachedCanvas) {
        if (attachedCanvas) {
          attachedCanvas.removeEventListener('webglcontextlost', handleContextLost);
        }
        attachedCanvas = canvas;
        attachedCanvas.addEventListener('webglcontextlost', handleContextLost);
      }
      setErrorMsg(null);
      setModelLoaded(true);
      setIsLoadingModel(false);

      if (shouldPlayIntroRef.current && introRotateRef.current) {
        if (is3DActiveRef.current) {
          shouldPlayIntroRef.current = false;
          hasPlayedIntroRef.current = true;
          startIntroRotation(false);
        }
      }
    };

    const handleError = (event) => {
      const detail = event?.detail?.type;
      if (detail === 'loadfailure' || isRevealedRef.current) {
        cancelIntroRotation();
        setIsLoadingModel(false);
        setModelLoaded(false);
        setErrorMsg('Failed to load or decode this 3D preview.');
      }
    };

    const handlePosterDismissed = () => {
      if (!isRevealedRef.current) {
        const preset = currentPresetRef.current;
        if (preset) {
          pendingCameraRef.current = {
            orbit: preset.cameraOrbit,
            target: preset.cameraTarget,
          };
        }
        if (!hasPlayedIntroRef.current && introRotateRef.current) {
          shouldPlayIntroRef.current = true;
        }
        setErrorMsg(null);
        setIsRevealed(true);
        setIsLoadingModel(true);
      }
    };

    const handleUserInput = () => {
      if (introRafRef.current !== null || introPendingFrameRef.current !== null || shouldPlayIntroRef.current) {
        cancelIntroRotation();
      }
    };

    const handleCameraChange = (event) => {
      if (event?.detail?.source === 'user-interaction') {
        handleUserInput();
      }
    };

    el.addEventListener('load', handleLoad);
    el.addEventListener('error', handleError);
    el.addEventListener('webglcontextlost', handleContextLost);
    el.addEventListener('poster-dismissed', handlePosterDismissed);
    el.addEventListener('camera-change', handleCameraChange);
    el.addEventListener('pointerdown', handleUserInput, { passive: true });
    el.addEventListener('wheel', handleUserInput, { passive: true });
    el.addEventListener('touchstart', handleUserInput, { passive: true });
    el.addEventListener('keydown', handleUserInput);

    return () => {
      el.removeEventListener('load', handleLoad);
      el.removeEventListener('error', handleError);
      el.removeEventListener('webglcontextlost', handleContextLost);
      el.removeEventListener('poster-dismissed', handlePosterDismissed);
      el.removeEventListener('camera-change', handleCameraChange);
      el.removeEventListener('pointerdown', handleUserInput);
      el.removeEventListener('wheel', handleUserInput);
      el.removeEventListener('touchstart', handleUserInput);
      el.removeEventListener('keydown', handleUserInput);
      if (attachedCanvas) {
        attachedCanvas.removeEventListener('webglcontextlost', handleContextLost);
      }
    };
  }, [reloadNonce, cancelIntroRotation, startIntroRotation]);

  // Allow smooth wheel zooming even while the Pan-mode drag overlay is active.
  useEffect(() => {
    if (!is3DActive || dragMode !== 'pan' || !modelLoaded) return undefined;
    const overlay = panOverlayRef.current;
    if (!overlay) return undefined;

    const onWheel = (event) => {
      const el = viewerRef.current;
      if (!el || typeof el.getCameraOrbit !== 'function') return;
      event.preventDefault();
      cancelIntroRotation();
      const orbit = el.getCameraOrbit();
      const factor = event.deltaY > 0 ? 1.1 : 0.91;
      const nextRadius = Math.min(
        maxRadiusRef.current,
        Math.max(minRadiusRef.current, orbit.radius * factor)
      );
      el.cameraOrbit = `${orbit.theta}rad ${orbit.phi}rad ${nextRadius}m`;
    };

    overlay.addEventListener('wheel', onWheel, { passive: false });
    return () => overlay.removeEventListener('wheel', onWheel);
  }, [is3DActive, dragMode, modelLoaded, cancelIntroRotation]);

  const scrollThumbIntoView = (unifiedIdx) => {
    const strip = stripRef.current;
    if (!strip) return;
    const btn = strip.querySelector(`[data-mv-thumb="${unifiedIdx}"]`);
    if (!btn) return;
    const targetLeft = btn.offsetLeft - (strip.clientWidth - btn.clientWidth) / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  };

  const startReveal = (presetOverride = null, allowIntro = true) => {
    const targetPreset = presetOverride || currentPreset;
    if (targetPreset) {
      pendingCameraRef.current = {
        orbit: targetPreset.cameraOrbit,
        target: targetPreset.cameraTarget,
      };
    }
    if (allowIntro && !hasPlayedIntroRef.current && introRotate) {
      shouldPlayIntroRef.current = true;
    }
    setErrorMsg(null);
    setIsRevealed(true);
    setIsLoadingModel(true);
  };

  const enter3D = (presetOverride = null, scrollStrip = false) => {
    setViewMode('3d');
    if (scrollStrip && hasGallery) {
      scrollThumbIntoView(gallery.length);
    }
    if (!isRevealed) {
      startReveal(presetOverride, !presetOverride);
      return;
    }
    if (presetOverride) {
      cancelIntroRotation();
      const el = viewerRef.current;
      if (isLoadingModel || !el) {
        pendingCameraRef.current = {
          orbit: presetOverride.cameraOrbit,
          target: presetOverride.cameraTarget,
        };
      } else {
        pendingCameraRef.current = null;
        el.cameraTarget = presetOverride.cameraTarget;
        el.cameraOrbit = presetOverride.cameraOrbit;
      }
      return;
    }
    if (modelLoaded && shouldPlayIntroRef.current && introRotate) {
      shouldPlayIntroRef.current = false;
      hasPlayedIntroRef.current = true;
      startIntroRotation(false);
    }
  };

  const enterGallerySlide = (idx, scrollStrip = false) => {
    if (!hasGallery) return;
    cancelIntroRotation();
    const clamped = Math.min(gallery.length - 1, Math.max(0, idx));
    setSlideIndex(clamped);
    setViewMode('gallery');
    if (scrollStrip) {
      scrollThumbIntoView(clamped);
    }
  };

  const stepSlide = (delta) => {
    if (!hasGallery) return;
    const currentUnified = is3DActive ? gallery.length : safeSlideIndex;
    const nextUnified = ((currentUnified + delta) % totalSlides + totalSlides) % totalSlides;
    if (nextUnified === gallery.length) {
      enter3D(null, true);
    } else {
      enterGallerySlide(nextUnified, true);
    }
  };

  const handleTabClick = (row, optionId) => {
    if (optionId === row.activeId) return;

    cancelIntroRotation();
    setLightboxIndex(null);
    if (hasGallery && !is3DActive) {
      setSlideIndex(0);
      if (stripRef.current) {
        stripRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      }
    }

    if (isRevealed) {
      const el = viewerRef.current;
      if (row.mode === 'subject') {
        const prevPreset = currentPreset;
        const nextPresets = getPresetsForSubject ? getPresetsForSubject(optionId) : presets;
        const nextPreset =
          nextPresets.find((p) => p.id === activePresetId) || nextPresets[0] || null;
        if (nextPreset) {
          if (!isLoadingModel && el && typeof el.getCameraOrbit === 'function') {
            const orbit = el.getCameraOrbit();
            const ratio =
              prevPreset && prevPreset.radiusM > 0
                ? nextPreset.radiusM / prevPreset.radiusM
                : 1;
            const scaledRadius = Math.min(
              maxRadiusM,
              Math.max(minRadiusM, orbit.radius * ratio)
            );
            pendingCameraRef.current = {
              orbit: `${orbit.theta}rad ${orbit.phi}rad ${scaledRadius}m`,
              target: nextPreset.cameraTarget,
            };
          } else {
            pendingCameraRef.current = {
              orbit: nextPreset.cameraOrbit,
              target: nextPreset.cameraTarget,
            };
          }
        }
      } else if (!isLoadingModel && el && typeof el.getCameraOrbit === 'function') {
        const orbit = el.getCameraOrbit();
        const target = el.getCameraTarget();
        pendingCameraRef.current = {
          orbit: `${orbit.theta}rad ${orbit.phi}rad ${orbit.radius}m`,
          target: `${target.x}m ${target.y}m ${target.z}m`,
        };
      }
      // Keep the user's exact comparison angle instead of re-spinning across builds.
      hasPlayedIntroRef.current = true;
      setErrorMsg(null);
      setIsLoadingModel(true);
    }

    onSelectTab(row.id, optionId);
  };

  const handlePresetClick = (preset) => {
    setActivePresetId(preset.id);
    if (!is3DActive || !isRevealed) {
      enter3D(preset, true);
      return;
    }
    cancelIntroRotation();
    const el = viewerRef.current;
    if (isLoadingModel || !el) {
      pendingCameraRef.current = {
        orbit: preset.cameraOrbit,
        target: preset.cameraTarget,
      };
      return;
    }
    pendingCameraRef.current = null;
    el.cameraTarget = preset.cameraTarget;
    el.cameraOrbit = preset.cameraOrbit;
  };

  const handleReset = () => {
    cancelIntroRotation();
    setDragMode('orbit');
    const def = defaultPreset;
    if (def) handlePresetClick(def);
  };

  const handleZoom = (factor) => {
    const el = viewerRef.current;
    if (!el || !modelLoaded || typeof el.getCameraOrbit !== 'function') return;
    cancelIntroRotation();
    const orbit = el.getCameraOrbit();
    const nextRadius = Math.min(
      maxRadiusM,
      Math.max(minRadiusM, orbit.radius * factor)
    );
    el.cameraOrbit = `${orbit.theta}rad ${orbit.phi}rad ${nextRadius}m`;
  };

  const handleToggleSpin = () => {
    if (!modelLoaded || !is3DActive) return;
    if (isIntroPlaying) {
      cancelIntroRotation();
    } else {
      startIntroRotation(true);
    }
  };

  const handleToggleFullscreen = () => {
    const stageEl = stageRef.current;
    if (!stageEl || typeof document === 'undefined') return;
    if (document.fullscreenElement === stageEl) {
      if (typeof document.exitFullscreen === 'function') {
        document.exitFullscreen().catch(() => {});
      }
    } else if (typeof stageEl.requestFullscreen === 'function') {
      stageEl.requestFullscreen().catch(() => {});
    }
  };

  const handleReload = () => {
    cancelIntroRotation();
    const targetPreset = currentPreset;
    if (targetPreset) {
      pendingCameraRef.current = {
        orbit: targetPreset.cameraOrbit,
        target: targetPreset.cameraTarget,
      };
    }
    setErrorMsg(null);
    setModelLoaded(false);
    setIsRevealed(true);
    setIsLoadingModel(true);
    setReloadNonce((n) => n + 1);
  };

  const handlePanPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const el = viewerRef.current;
    if (!el || typeof el.getCameraOrbit !== 'function' || typeof el.getCameraTarget !== 'function') {
      return;
    }
    event.preventDefault();
    cancelIntroRotation();
    event.currentTarget.setPointerCapture(event.pointerId);

    const orbit = el.getCameraOrbit();
    const target = el.getCameraTarget();
    const fovDeg = typeof el.getFieldOfView === 'function' ? el.getFieldOfView() : 30;
    const rect = el.getBoundingClientRect();
    const heightPx = Math.max(1, rect.height);
    const metersPerPx = (2 * orbit.radius * Math.tan((fovDeg * Math.PI) / 360)) / heightPx;

    const sinT = Math.sin(orbit.theta);
    const cosT = Math.cos(orbit.theta);
    const sinP = Math.sin(orbit.phi);
    const cosP = Math.cos(orbit.phi);

    panDragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startTarget: [target.x, target.y, target.z],
      anchor: parseTargetMeters(defaultPresetRef.current?.cameraTarget),
      right: [cosT, 0, -sinT],
      up: [-cosP * sinT, sinP, -cosP * cosT],
      metersPerPx,
      panLimit: Math.max(0.08, maxRadiusM * 0.55),
    };
    setIsPanning(true);
  };

  const handlePanPointerMove = (event) => {
    const drag = panDragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const el = viewerRef.current;
    if (!el) return;

    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    const sx = -dx * drag.metersPerPx;
    const sy = dy * drag.metersPerPx;

    let nx = drag.startTarget[0] + drag.right[0] * sx + drag.up[0] * sy;
    let ny = drag.startTarget[1] + drag.right[1] * sx + drag.up[1] * sy;
    let nz = drag.startTarget[2] + drag.right[2] * sx + drag.up[2] * sy;

    const ox = nx - drag.anchor[0];
    const oy = ny - drag.anchor[1];
    const oz = nz - drag.anchor[2];
    const dist = Math.hypot(ox, oy, oz);
    if (dist > drag.panLimit && dist > 0) {
      const k = drag.panLimit / dist;
      nx = drag.anchor[0] + ox * k;
      ny = drag.anchor[1] + oy * k;
      nz = drag.anchor[2] + oz * k;
    }

    el.cameraTarget = `${nx.toFixed(5)}m ${ny.toFixed(5)}m ${nz.toFixed(5)}m`;
    if (typeof el.jumpCameraToGoal === 'function') {
      el.jumpCameraToGoal();
    }
  };

  const handlePanPointerEnd = (event) => {
    const drag = panDragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    panDragRef.current = null;
    setIsPanning(false);
  };

  const handleCardKeyDown = (event) => {
    if (!hasGallery || is3DActive || lightboxIndex !== null) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepSlide(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepSlide(-1);
    }
  };

  const handleStopLightbox = (event) => {
    event.stopPropagation();
  };

  const activeBuildLabel =
    tabRows.length > 0
      ? tabRows[tabRows.length - 1].options.find(
          (o) => o.id === tabRows[tabRows.length - 1].activeId
        )?.label || null
      : null;

  return (
    <figure
      className={`sci-chart-card cad-mv-card ${hasGallery ? 'has-gallery' : ''}`}
      data-viewer-id={id}
      data-no-lightbox="true"
      onClick={handleStopLightbox}
      onKeyDown={handleCardKeyDown}
    >
      <div className="sci-chart-header">
        <div className="sci-chart-title-row">
          <div>
            <figcaption className="sci-chart-title">{title}</figcaption>
            {subtitle && <p className="sci-chart-subtitle">{subtitle}</p>}
          </div>
          <span className="cad-mv-size-pill" title="Compressed preview GLB size">
            {activeModel.sizeLabel} · GLB
          </span>
        </div>

        {tabRows.length > 0 && (
          <div className="cad-mv-tab-rows">
            {tabRows.map((row) => (
              <div key={row.id} className="cad-mv-tab-row">
                {row.label && <span className="cad-mv-row-label">{row.label}</span>}
                <div className="sci-chart-tabs" role="tablist" aria-label={row.label || row.id}>
                  {row.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      role="tab"
                      aria-selected={row.activeId === opt.id}
                      className={`sci-chart-tab ${row.activeId === opt.id ? 'is-active' : ''}`}
                      data-mv-row={row.id}
                      data-mv-option={opt.id}
                      onClick={() => handleTabClick(row, opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="sci-chart-body cad-mv-body">
        {takeaway && (
          <div className="sci-chart-takeaway">
            <span className="sci-chart-takeaway-label">Takeaway</span>
            <span>{takeaway}</span>
          </div>
        )}

        <div
          ref={stageRef}
          className={`cad-mv-stage ${is3DActive ? 'is-mode-3d' : 'is-mode-gallery'} ${
            is3DActive && isRevealed && modelLoaded ? 'is-revealed' : ''
          }`}
        >
          {/* Keep model-viewer mounted at full stage size so returning from photos is instant */}
          <div
            className={`cad-mv-canvas-layer ${is3DActive ? '' : 'is-hidden'}`}
            aria-hidden={!is3DActive}
          >
            <model-viewer
              key={reloadNonce}
              ref={viewerRef}
              className="cad-mv-element"
              src={isRevealed ? activeModel.url : undefined}
              poster={activeModel.posterUrl}
              alt={activeModel.alt}
              reveal={isRevealed ? 'auto' : 'manual'}
              loading={isRevealed ? 'eager' : 'lazy'}
              camera-controls=""
              interaction-prompt="none"
              touch-action="pan-y"
              environment-image="neutral"
              tone-mapping="neutral"
              exposure="1.05"
              shadow-intensity="0.55"
              shadow-softness="0.85"
              bounds="tight"
              field-of-view="30deg"
              min-camera-orbit={minCameraOrbit}
              max-camera-orbit={maxCameraOrbit}
            >
              <button
                type="button"
                slot="poster"
                className="cad-mv-poster"
                aria-label={`Click to view ${activeModel.alt} in 3D (${activeModel.sizeLabel})`}
                tabIndex={is3DActive && !isRevealed ? 0 : -1}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!isRevealed) startReveal();
                }}
              >
                <img
                  src={activeModel.posterUrl}
                  alt=""
                  className="cad-mv-poster-img"
                  loading="eager"
                  draggable={false}
                />
                {!isRevealed && (
                  <span className="cad-mv-poster-hint" aria-hidden="true">
                    <CubeIcon size={13} />
                    <span>Click to view in 3D</span>
                  </span>
                )}
              </button>
              <div slot="progress-bar" className="cad-mv-hidden-progress" />
            </model-viewer>

            {is3DActive && modelLoaded && dragMode === 'pan' && (
              <div
                ref={panOverlayRef}
                className={`cad-mv-pan-overlay ${isPanning ? 'is-panning' : ''}`}
                role="presentation"
                onPointerDown={handlePanPointerDown}
                onPointerMove={handlePanPointerMove}
                onPointerUp={handlePanPointerEnd}
                onPointerCancel={handlePanPointerEnd}
              />
            )}
          </div>

          {/* Active gallery photograph slide */}
          {hasGallery && !is3DActive && activeSlide && (
            <button
              type="button"
              className={`cad-mv-photo-stage ${activeSlide.fit === 'contain' ? 'is-contain' : ''}`}
              aria-label={`Open full-screen photo: ${activeSlide.alt}`}
              onClick={() => setLightboxIndex(safeSlideIndex)}
            >
              <img
                key={activeSlide.src}
                src={activeSlide.src}
                alt={activeSlide.alt}
                className="cad-mv-photo-img"
                loading="eager"
                draggable={false}
              />
            </button>
          )}

          {/* Top-left slide counter / mode badge */}
          {hasGallery && !is3DActive && activeSlide && (
            <div className="cad-mv-stage-badge" aria-live="polite">
              <span>
                {safeSlideIndex + 1} / {gallery.length}
              </span>
              {activeSlide.label && (
                <>
                  <span className="cad-mv-badge-sep" aria-hidden="true">·</span>
                  <span>{activeSlide.label}</span>
                </>
              )}
            </div>
          )}

          {is3DActive && (
            <div className="cad-mv-stage-badge is-3d">
              <CubeIcon size={12} />
              <span>{activeBuildLabel ? `3D · ${activeBuildLabel}` : '3D Model'}</span>
            </div>
          )}

          {/* Top-right expand button on photo slides */}
          {hasGallery && !is3DActive && (
            <button
              type="button"
              className="cad-mv-corner-btn cad-mv-expand-btn"
              aria-label="Expand photo in lightbox"
              title="Expand photo"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(safeSlideIndex);
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="15 3 21 3 21 9" />
                <polyline points="9 21 3 21 3 15" />
                <line x1="21" y1="3" x2="14" y2="10" />
                <line x1="3" y1="21" x2="10" y2="14" />
              </svg>
            </button>
          )}

          {/* Previous / Next carousel arrows */}
          {hasGallery && (
            <>
              <button
                type="button"
                className="cad-mv-nav-btn cad-mv-nav-prev"
                data-mv-nav="prev"
                aria-label="Previous slide"
                title="Previous slide"
                onClick={(e) => {
                  e.stopPropagation();
                  stepSlide(-1);
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className="cad-mv-nav-btn cad-mv-nav-next"
                data-mv-nav="next"
                aria-label="Next slide"
                title="Next slide"
                onClick={(e) => {
                  e.stopPropagation();
                  stepSlide(1);
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </>
          )}

          {/* Bottom-right MakerWorld-style View 3D CTA on gallery slides */}
          {hasGallery && !is3DActive && (
            <button
              type="button"
              className="cad-mv-3d-cta"
              data-mv-action="enter-3d"
              onClick={(e) => {
                e.stopPropagation();
                enter3D(null, true);
              }}
            >
              <CubeIcon size={14} />
              <span>View 3D</span>
            </button>
          )}

          {/* Bottom-left return-to-photos pill on 3D slide */}
          {hasGallery && is3DActive && (
            <button
              type="button"
              className="cad-mv-corner-btn cad-mv-photos-btn"
              data-mv-action="enter-gallery"
              aria-label="Back to photo gallery"
              title="Back to photos"
              onClick={(e) => {
                e.stopPropagation();
                enterGallerySlide(safeSlideIndex, true);
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <circle cx="8.5" cy="9.5" r="1.5" />
                <path d="m21 15-5-5L5 20" />
              </svg>
              <span className="cad-mv-photos-label">Photos</span>
            </button>
          )}

          {/* Bottom-right floating 3D control dock */}
          {is3DActive && isRevealed && modelLoaded && !errorMsg && (
            <div
              className="cad-mv-dock"
              role="toolbar"
              aria-label="3D viewer controls"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={`cad-mv-dock-btn ${dragMode === 'orbit' ? 'is-active' : ''}`}
                data-mv-tool="orbit"
                aria-pressed={dragMode === 'orbit'}
                aria-label="Rotate mode"
                title="Rotate (left-drag)"
                onClick={() => setDragMode('orbit')}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                  <polyline points="21 3 21 9 15 9" />
                </svg>
              </button>
              <button
                type="button"
                className={`cad-mv-dock-btn ${dragMode === 'pan' ? 'is-active' : ''}`}
                data-mv-tool="pan"
                aria-pressed={dragMode === 'pan'}
                aria-label="Drag to pan mode"
                title="Pan / move (or right-drag / Shift+drag)"
                onClick={() => setDragMode('pan')}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="5 9 2 12 5 15" />
                  <polyline points="9 5 12 2 15 5" />
                  <polyline points="15 19 12 22 9 19" />
                  <polyline points="19 9 22 12 19 15" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <line x1="12" y1="2" x2="12" y2="22" />
                </svg>
              </button>
              <span className="cad-mv-dock-sep" aria-hidden="true" />
              <button
                type="button"
                className="cad-mv-dock-btn"
                data-mv-tool="zoom-out"
                aria-label="Zoom out"
                title="Zoom out"
                onClick={() => handleZoom(1.25)}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
              <button
                type="button"
                className="cad-mv-dock-btn"
                data-mv-tool="zoom-in"
                aria-label="Zoom in"
                title="Zoom in"
                onClick={() => handleZoom(0.8)}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
              <span className="cad-mv-dock-sep" aria-hidden="true" />
              <button
                type="button"
                className={`cad-mv-dock-btn ${isIntroPlaying ? 'is-active' : ''}`}
                data-mv-tool="spin"
                aria-pressed={isIntroPlaying}
                aria-label={isIntroPlaying ? 'Stop preview rotation' : 'Replay gentle rotation'}
                title={isIntroPlaying ? 'Stop rotation' : 'Preview rotation'}
                onClick={handleToggleSpin}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <ellipse cx="12" cy="12" rx="9" ry="4.5" />
                  <path d="M12 3v3" />
                  <path d="M12 18v3" />
                </svg>
              </button>
              <button
                type="button"
                className="cad-mv-dock-btn"
                data-mv-tool="reset"
                aria-label="Reset camera view"
                title="Reset view"
                onClick={handleReset}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <polyline points="3 3 3 8 8 8" />
                </svg>
              </button>
              <button
                type="button"
                className="cad-mv-dock-btn"
                data-mv-tool="fullscreen"
                aria-pressed={isFullscreen}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen 3D view'}
                title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                onClick={handleToggleFullscreen}
              >
                {isFullscreen ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="4 14 10 14 10 20" />
                    <polyline points="20 10 14 10 14 4" />
                    <line x1="14" y1="10" x2="21" y2="3" />
                    <line x1="3" y1="21" x2="10" y2="14" />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="15 3 21 3 21 9" />
                    <polyline points="9 21 3 21 3 15" />
                    <line x1="21" y1="3" x2="14" y2="10" />
                    <line x1="3" y1="21" x2="10" y2="14" />
                  </svg>
                )}
              </button>
            </div>
          )}

          {is3DActive && isRevealed && isLoadingModel && !errorMsg && (
            <div className="cad-mv-status-pill" role="status" aria-live="polite">
              Loading 3D preview… ({activeModel.sizeLabel})
            </div>
          )}

          {is3DActive && errorMsg && (
            <div className="cad-mv-error-banner" role="alert">
              <span>{errorMsg}</span>
              <button
                type="button"
                className="cad-mv-reload-btn"
                onClick={handleReload}
              >
                Reload 3D preview
              </button>
            </div>
          )}
        </div>

        {/* MakerWorld-style horizontal thumbnail strip: gallery first, 3D model last */}
        {hasGallery && (
          <div
            ref={stripRef}
            className="cad-mv-thumb-strip"
            role="tablist"
            aria-label="Gallery renders and interactive 3D model"
          >
            {gallery.map((slide, idx) => {
              const isSelected = !is3DActive && safeSlideIndex === idx;
              return (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`View photo ${idx + 1}: ${slide.label || slide.alt}`}
                  title={slide.label || slide.alt}
                  data-mv-thumb={idx}
                  className={`cad-mv-thumb ${isSelected ? 'is-active' : ''}`}
                  onClick={() => enterGallerySlide(idx, true)}
                >
                  <img
                    src={slide.src}
                    alt=""
                    className={`cad-mv-thumb-img ${slide.fit === 'contain' ? 'is-contain' : ''}`}
                    loading="eager"
                    draggable={false}
                  />
                </button>
              );
            })}
            <button
              type="button"
              role="tab"
              aria-selected={is3DActive}
              aria-label={`View interactive 3D model (${activeModel.sizeLabel})`}
              title={`Interactive 3D model (${activeModel.sizeLabel})`}
              data-mv-thumb={gallery.length}
              data-mv-thumb-3d="true"
              className={`cad-mv-thumb cad-mv-thumb-3d ${is3DActive ? 'is-active' : ''}`}
              onClick={() => enter3D(null, true)}
            >
              <img
                src={activeModel.posterUrl}
                alt=""
                className="cad-mv-thumb-img"
                loading="eager"
                draggable={false}
              />
              <span className="cad-mv-thumb-3d-badge" aria-hidden="true">
                <CubeIcon size={11} />
                <span>3D</span>
              </span>
            </button>
          </div>
        )}

        <div className="cad-mv-toolbar">
          <div className="cad-mv-presets" role="group" aria-label="Camera presets">
            <span className="cad-mv-row-label">3D View</span>
            {presets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`cad-mv-preset-btn ${
                  is3DActive && activePresetId === preset.id ? 'is-active' : ''
                }`}
                data-mv-preset={preset.id}
                onClick={() => handlePresetClick(preset)}
              >
                {preset.label}
              </button>
            ))}
            <button
              type="button"
              className="cad-mv-preset-btn cad-mv-reset-btn"
              data-mv-preset="reset"
              onClick={handleReset}
            >
              Reset
            </button>
          </div>
          <span className="cad-mv-hint">
            {hasGallery && !is3DActive
              ? activeSlide?.caption || 'Click photo to expand · select 3D tile to orbit'
              : 'Drag to rotate · right-drag or Pan to move · scroll or pinch to zoom'}
          </span>
        </div>
      </div>

      <div className="sci-chart-readout cad-mv-meta">
        <div className="cad-mv-meta-tags">
          <span className="cad-mv-meta-chip">{activeModel.trisLabel}</span>
          <span className="cad-mv-meta-chip">{activeModel.matLabel}</span>
          <span className="cad-mv-meta-chip">{activeModel.sizeLabel}</span>
          <span className="cad-mv-meta-chip">Preview only</span>
        </div>
        {activeModel.note && <p className="cad-mv-meta-note">{activeModel.note}</p>}
      </div>

      {footerNote && <div className="sci-chart-footer-note">{footerNote}</div>}

      {hasGallery && (
        <PhotoLightbox
          images={gallery}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onSelectIndex={(nextIdx) => {
            setLightboxIndex(nextIdx);
            setSlideIndex(nextIdx);
            scrollThumbIntoView(nextIdx);
          }}
        />
      )}
    </figure>
  );
}
