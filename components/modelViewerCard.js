'use client';
/* eslint-disable @next/next/no-img-element */

import React, { useEffect, useRef, useState } from 'react';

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

export default function ModelViewerCard({
  id,
  title,
  subtitle,
  takeaway,
  tabRows = [],
  activeModel,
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
  const viewerRef = useRef(null);
  const pendingCameraRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [isLoadingModel, setIsLoadingModel] = useState(false);
  const [activePresetId, setActivePresetId] = useState(defaultPresetId);
  const [errorMsg, setErrorMsg] = useState(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  const currentPreset =
    presets.find((p) => p.id === activePresetId) || presets[0] || null;
  const currentPresetRef = useRef(currentPreset);

  useEffect(() => {
    currentPresetRef.current = currentPreset;
  }, [currentPreset]);

  // Load the self-hosted @google/model-viewer module only when this card mounts.
  // GLBs stay unrequested until the reader explicitly clicks to interact.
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

  // Attach load, error, poster-dismissed, and webglcontextlost listeners.
  useEffect(() => {
    const el = viewerRef.current;
    if (!el) return undefined;
    let attachedCanvas = null;

    const handleContextLost = (event) => {
      if (event && typeof event.preventDefault === 'function') {
        event.preventDefault();
      }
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
    };

    const handleError = (event) => {
      const detail = event?.detail?.type;
      if (detail === 'loadfailure' || isRevealed) {
        setIsLoadingModel(false);
        setModelLoaded(false);
        setErrorMsg('Failed to load or decode this 3D preview.');
      }
    };

    const handlePosterDismissed = () => {
      if (!isRevealed) {
        const preset = currentPresetRef.current;
        if (preset) {
          pendingCameraRef.current = {
            orbit: preset.cameraOrbit,
            target: preset.cameraTarget,
          };
        }
        setErrorMsg(null);
        setIsRevealed(true);
        setIsLoadingModel(true);
      }
    };

    el.addEventListener('load', handleLoad);
    el.addEventListener('error', handleError);
    el.addEventListener('webglcontextlost', handleContextLost);
    el.addEventListener('poster-dismissed', handlePosterDismissed);

    return () => {
      el.removeEventListener('load', handleLoad);
      el.removeEventListener('error', handleError);
      el.removeEventListener('webglcontextlost', handleContextLost);
      el.removeEventListener('poster-dismissed', handlePosterDismissed);
      if (attachedCanvas) {
        attachedCanvas.removeEventListener('webglcontextlost', handleContextLost);
      }
    };
  }, [reloadNonce, isRevealed]);

  const startReveal = (presetOverride = null) => {
    const targetPreset = presetOverride || currentPreset;
    if (targetPreset) {
      pendingCameraRef.current = {
        orbit: targetPreset.cameraOrbit,
        target: targetPreset.cameraTarget,
      };
    }
    setErrorMsg(null);
    setIsRevealed(true);
    setIsLoadingModel(true);
  };

  const handleTabClick = (row, optionId) => {
    if (optionId === row.activeId) return;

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
      setErrorMsg(null);
      setIsLoadingModel(true);
    }

    onSelectTab(row.id, optionId);
  };

  const handlePresetClick = (preset) => {
    setActivePresetId(preset.id);
    if (!isRevealed) {
      startReveal(preset);
      return;
    }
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
    const def = presets.find((p) => p.id === defaultPresetId) || presets[0];
    if (def) handlePresetClick(def);
  };

  const handleReload = () => {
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

  const handleStopLightbox = (event) => {
    event.stopPropagation();
  };

  return (
    <figure
      className="sci-chart-card cad-mv-card"
      data-viewer-id={id}
      data-no-lightbox="true"
      onClick={handleStopLightbox}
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

        <div className={`cad-mv-stage ${isRevealed && modelLoaded ? 'is-revealed' : ''}`}>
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
              tabIndex={isRevealed ? -1 : 0}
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
                  <svg
                    width="13"
                    height="13"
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
                  <span>Click to view in 3D</span>
                </span>
              )}
            </button>
            <div slot="progress-bar" className="cad-mv-hidden-progress" />
          </model-viewer>

          {isRevealed && isLoadingModel && !errorMsg && (
            <div className="cad-mv-status-pill" role="status" aria-live="polite">
              Loading 3D preview… ({activeModel.sizeLabel})
            </div>
          )}

          {errorMsg && (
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

        <div className="cad-mv-toolbar">
          <div className="cad-mv-presets" role="group" aria-label="Camera presets">
            <span className="cad-mv-row-label">View</span>
            {presets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`cad-mv-preset-btn ${activePresetId === preset.id ? 'is-active' : ''}`}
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
            Drag to orbit · scroll or pinch to zoom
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
    </figure>
  );
}
