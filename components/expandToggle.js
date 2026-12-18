import React from 'react';

export default function ExpandToggle({ expanded, onToggle, remainingCount = 0, label }) {
  return (
    <div className="section-expand-wrap">
      <button
        type="button"
        className={`section-expand-btn ${expanded ? 'is-expanded' : ''}`}
        onClick={onToggle}
        aria-expanded={expanded}
        aria-label={label ? `${expanded ? 'Collapse' : 'Expand'} ${label}` : undefined}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          fill="currentColor"
          viewBox="0 0 16 16"
          className="section-expand-chevron"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
          />
        </svg>
        <span>{expanded ? 'Collapse' : 'Expand'}</span>
        {!expanded && remainingCount > 0 && (
          <span className="section-expand-count">+{remainingCount}</span>
        )}
      </button>
    </div>
  );
}
