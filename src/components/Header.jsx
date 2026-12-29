import React from 'react';

export function Header() {
  return (
    <header className="site-header">
      <div className="brand">
        <div className="brand-mark" aria-hidden="true">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="2.5"
              y="2.5"
              width="19"
              height="19"
              rx="4"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M7.5 8.5H16.5M7.5 12H13.5M7.5 15.5H11"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <circle cx="16.25" cy="15.25" r="2" fill="currentColor" />
          </svg>
        </div>

        <div className="brand-copy">
          <h1 className="brand-title">CIN Checker</h1>
          <p className="brand-subtitle">
            Validate and decode Indian company and LLP identifiers.
          </p>
        </div>
      </div>

      <div className="header-meta">
        <span className="meta-pill">
          <span className="meta-dot" aria-hidden="true" />
          Browser-only format check
        </span>
      </div>
    </header>
  );
}
