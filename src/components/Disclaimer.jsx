import React from 'react';

const MCA_LOOKUP_URL =
  'https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS/company-master-info.html';

export function Disclaimer() {
  return (
    <footer className="disclaimer-box" aria-label="Government verification disclaimer">
      <div className="disclaimer-icon" aria-hidden="true">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M12 10.75V16.25"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="12" cy="7.5" r="1" fill="currentColor" />
        </svg>
      </div>

      <div className="disclaimer-content">
        <p className="disclaimer-text">
          Format validation and decoding do not confirm company registration, existence, or
          current operational status. Government verification has not been performed.
        </p>
        <p className="disclaimer-links">
          Verify directly on the{' '}
          <a
            href={MCA_LOOKUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="disclaimer-link"
          >
            official MCA Master Data lookup &nearr;
          </a>
        </p>
      </div>
    </footer>
  );
}
