import React from 'react';
import { ResultCard } from './ResultCard.jsx';

function renderStatusBadge(result) {
  let badgeClass = 'status-badge status-invalid';
  if (result.status === 'valid') {
    badgeClass = 'status-badge status-valid';
  } else if (result.status === 'warning' || result.status === 'unverified') {
    badgeClass = 'status-badge status-warning';
  }

  return (
    <div className="status-stack">
      <span className={badgeClass}>
        <span className="status-dot" aria-hidden="true" />
        {result.statusLabel}
      </span>
      <span className="mca-badge">MCA not checked</span>
    </div>
  );
}

function renderStateCell(result) {
  if (result.type === 'LLPIN' && result.status === 'unverified') {
    return <span className="na-text">Not applicable</span>;
  }
  if (!result.decoded) {
    return <span className="dash-text">&mdash;</span>;
  }

  const { stateCode, stateName, stateIsAlias, stateNote } = result.decoded;

  if (!stateName) {
    return (
      <div className="cell-multiline">
        <code className="code-chip code-chip-warning">{stateCode}</code>
        <span className="sub-label sub-label-warning">Unrecognised code</span>
      </div>
    );
  }

  return (
    <div className="cell-multiline" title={stateNote || undefined}>
      <span>{stateName}</span>
      <span className="sub-label">
        <code>{stateCode}</code>
        {stateIsAlias ? ' · Alias' : ''}
      </span>
    </div>
  );
}

function renderCompanyTypeCell(result) {
  if (result.type === 'LLPIN' && result.status === 'unverified') {
    return <span className="na-text">Not applicable</span>;
  }
  if (!result.decoded) {
    return <span className="dash-text">&mdash;</span>;
  }

  const { companyTypeCode, companyTypeName } = result.decoded;

  if (!companyTypeName) {
    return (
      <div className="cell-multiline">
        <code className="code-chip code-chip-warning">{companyTypeCode}</code>
        <span className="sub-label sub-label-warning">Unrecognised code</span>
      </div>
    );
  }

  return (
    <div className="cell-multiline">
      <span>{companyTypeName}</span>
      <span className="sub-label">
        <code>{companyTypeCode}</code>
      </span>
    </div>
  );
}

function buildSummary(results) {
  return results.reduce(
    (acc, item) => {
      acc.total += 1;
      if (item.status === 'valid') acc.valid += 1;
      else if (item.status === 'warning' || item.status === 'unverified') acc.warning += 1;
      else acc.invalid += 1;
      if (item.isDuplicate) acc.duplicates += 1;
      return acc;
    },
    { total: 0, valid: 0, warning: 0, invalid: 0, duplicates: 0 }
  );
}

export function ResultTable({ results, hasValidated, onLoadSample }) {
  if (results.length === 0) {
    return (
      <section className="panel results-panel" aria-labelledby="results-heading">
        <div className="empty-state">
          <div className="empty-icon" aria-hidden="true">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <rect
                x="9"
                y="3"
                width="6"
                height="4"
                rx="1"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M9 12H15M9 16H13"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h2 id="results-heading" className="empty-title">
            {hasValidated ? 'No identifiers to validate' : 'Validation results will appear here'}
          </h2>
          <p className="empty-description">
            {hasValidated
              ? 'Your input only contained empty lines or spaces. Enter at least one CIN or LLPIN and click "Validate Identifiers".'
              : 'Enter one or more CINs or LLPINs above and click "Validate Identifiers", or try the sample test set to explore how formats, warnings, and errors are displayed.'}
          </p>
          {!hasValidated && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onLoadSample}
            >
              Load Sample Identifiers
            </button>
          )}
        </div>
      </section>
    );
  }

  const summary = buildSummary(results);

  return (
    <section className="panel results-panel" aria-labelledby="results-heading">
      <div className="panel-header results-header">
        <div>
          <h2 id="results-heading" className="panel-title">
            Validation Results
          </h2>
          <p className="panel-description">
            Structural format check only. Registration status is not checked against MCA records.
          </p>
        </div>

        <div className="summary-area">
          <div className="summary-strip" aria-label="Validation summary">
            <span className="summary-item">
              <strong className="summary-count">{summary.total}</strong>
              Total
            </span>
            <span className="summary-item summary-valid">
              <strong className="summary-count">{summary.valid}</strong>
              Valid
            </span>
            <span className="summary-item summary-warning">
              <strong className="summary-count">{summary.warning}</strong>
              Warning / Unverified
            </span>
            <span className="summary-item summary-invalid">
              <strong className="summary-count">{summary.invalid}</strong>
              Invalid
            </span>
            {summary.duplicates > 0 && (
              <span className="summary-item summary-duplicate">
                <strong className="summary-count">{summary.duplicates}</strong>
                {summary.duplicates === 1 ? 'Duplicate kept' : 'Duplicates kept'}
              </span>
            )}
          </div>
          <p className="summary-note">
            Valid means structurally valid only. MCA registration and active status have not been verified.
          </p>
        </div>
      </div>

      {/* Desktop / wide-screen responsive table */}
      <div className="table-wrapper">
        <table className="results-table">
          <thead>
            <tr>
              <th scope="col">Original Input</th>
              <th scope="col">Identifier Type</th>
              <th scope="col">Format Status</th>
              <th scope="col">Listing Status</th>
              <th scope="col">State</th>
              <th scope="col">Incorporation Year</th>
              <th scope="col">Company Type</th>
              <th scope="col">Industry Code</th>
              <th scope="col">Validation Message</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => {
              const isValidLLPIN =
                result.type === 'LLPIN' && result.status === 'unverified';
              const showNormalised =
                result.normalised &&
                result.originalInput.trim() !== result.normalised;
              const trimmedDiffers =
                result.originalInput !== result.originalInput.trim();

              return (
                <tr key={result.id} className={`row-${result.status}`}>
                  <td className="col-input">
                    <div className="cell-multiline">
                      <div className="input-value-row">
                        <span className="row-index">#{result.rowNumber}</span>
                        <span className="mono-value original-text">
                          {result.originalInput.trim()}
                        </span>
                      </div>
                      <div className="input-sub-tags">
                        {result.isDuplicate && (
                          <span className="duplicate-pill">Duplicate</span>
                        )}
                        {(showNormalised || trimmedDiffers) && (
                          <span className="sub-label">
                            &rarr; <code>{result.normalised}</code>
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="col-type">
                    <span className="type-pill">{result.type}</span>
                  </td>

                  <td className="col-status">{renderStatusBadge(result)}</td>

                  <td className="col-listing">
                    {isValidLLPIN ? (
                      <span className="na-text">Not applicable</span>
                    ) : result.decoded ? (
                      <div className="cell-multiline">
                        <span>{result.decoded.listingStatus}</span>
                        <span className="sub-label">
                          <code>{result.decoded.listingCode}</code>
                        </span>
                      </div>
                    ) : (
                      <span className="dash-text">&mdash;</span>
                    )}
                  </td>

                  <td className="col-state">{renderStateCell(result)}</td>

                  <td className="col-year">
                    {isValidLLPIN ? (
                      <span className="na-text">Not applicable</span>
                    ) : result.decoded ? (
                      <span className="mono-value">
                        {result.decoded.incorporationYear}
                      </span>
                    ) : (
                      <span className="dash-text">&mdash;</span>
                    )}
                  </td>

                  <td className="col-company-type">
                    {renderCompanyTypeCell(result)}
                  </td>

                  <td className="col-industry">
                    {isValidLLPIN ? (
                      <span className="na-text">Not applicable</span>
                    ) : result.decoded ? (
                      <code className="code-chip">
                        {result.decoded.industryCode}
                      </code>
                    ) : (
                      <span className="dash-text">&mdash;</span>
                    )}
                  </td>

                  <td className="col-message">
                    <div className="cell-multiline">
                      <span className={`message-text message-${result.status}`}>
                        {result.message}
                      </span>
                      {result.decoded && (
                        <span className="sub-label">
                          Reg. No.: <code>{result.decoded.registrationNumber}</code>
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Tablet / mobile stacked cards */}
      <div className="cards-list">
        {results.map((result) => (
          <ResultCard key={`card-${result.id}`} result={result} />
        ))}
      </div>
    </section>
  );
}
