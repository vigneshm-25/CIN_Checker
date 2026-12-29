import React from 'react';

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
      <span className="mca-badge">Not verified with MCA</span>
    </div>
  );
}

function renderStateValue(result) {
  if (result.type === 'LLPIN' && result.status === 'unverified') {
    return <span className="na-text">Not applicable</span>;
  }
  if (!result.decoded) {
    return <span className="dash-text">&mdash;</span>;
  }

  const { stateCode, stateName, stateIsAlias, stateNote } = result.decoded;

  if (!stateName) {
    return (
      <span className="warning-inline">
        <code>{stateCode}</code>
        <span className="sub-label sub-label-warning">Unrecognised code</span>
      </span>
    );
  }

  return (
    <div className="cell-multiline">
      <span>{stateName}</span>
      <span className="sub-label">
        Code: <code>{stateCode}</code>
        {stateIsAlias ? ' (historical/alt alias)' : ''}
      </span>
      {stateIsAlias && stateNote && (
        <span className="sub-note">{stateNote}</span>
      )}
    </div>
  );
}

function renderCompanyTypeValue(result) {
  if (result.type === 'LLPIN' && result.status === 'unverified') {
    return <span className="na-text">Not applicable</span>;
  }
  if (!result.decoded) {
    return <span className="dash-text">&mdash;</span>;
  }

  const { companyTypeCode, companyTypeName } = result.decoded;

  if (!companyTypeName) {
    return (
      <span className="warning-inline">
        <code>{companyTypeCode}</code>
        <span className="sub-label sub-label-warning">Unrecognised code</span>
      </span>
    );
  }

  return (
    <div className="cell-multiline">
      <span>{companyTypeName}</span>
      <span className="sub-label">
        Code: <code>{companyTypeCode}</code>
      </span>
    </div>
  );
}

export function ResultCard({ result }) {
  const isValidLLPIN = result.type === 'LLPIN' && result.status === 'unverified';
  const showNormalised =
    result.normalised && result.originalInput.trim() !== result.normalised;
  const trimmedDiffers = result.originalInput !== result.originalInput.trim();

  return (
    <article className={`result-card card-${result.status}`}>
      <div className="result-card-header">
        <div className="result-card-input">
          <div className="input-meta-row">
            <span className="row-index">#{result.rowNumber}</span>
            <span className="type-pill">{result.type}</span>
            {result.isDuplicate && (
              <span className="duplicate-pill">Duplicate</span>
            )}
          </div>
          <div className="mono-value original-text">
            {result.originalInput.trim() || result.originalInput}
          </div>
          {(showNormalised || trimmedDiffers) && (
            <div className="sub-label">
              Normalised: <code>{result.normalised}</code>
            </div>
          )}
        </div>

        <div className="result-card-status">{renderStatusBadge(result)}</div>
      </div>

      <dl className="result-card-grid">
        <div className="card-field">
          <dt>Listing Status</dt>
          <dd>
            {isValidLLPIN ? (
              <span className="na-text">Not applicable</span>
            ) : result.decoded ? (
              <span>
                {result.decoded.listingStatus}{' '}
                <span className="muted-inline">({result.decoded.listingCode})</span>
              </span>
            ) : (
              <span className="dash-text">&mdash;</span>
            )}
          </dd>
        </div>

        <div className="card-field">
          <dt>Incorporation Year</dt>
          <dd>
            {isValidLLPIN ? (
              <span className="na-text">Not applicable</span>
            ) : result.decoded ? (
              <span className="mono-value">{result.decoded.incorporationYear}</span>
            ) : (
              <span className="dash-text">&mdash;</span>
            )}
          </dd>
        </div>

        <div className="card-field">
          <dt>State</dt>
          <dd>{renderStateValue(result)}</dd>
        </div>

        <div className="card-field">
          <dt>Company Type</dt>
          <dd>{renderCompanyTypeValue(result)}</dd>
        </div>

        <div className="card-field">
          <dt>Industry Code</dt>
          <dd>
            {isValidLLPIN ? (
              <span className="na-text">Not applicable</span>
            ) : result.decoded ? (
              <code className="code-chip">{result.decoded.industryCode}</code>
            ) : (
              <span className="dash-text">&mdash;</span>
            )}
          </dd>
        </div>

        <div className="card-field">
          <dt>Registration No.</dt>
          <dd>
            {isValidLLPIN ? (
              <span className="na-text">Not applicable</span>
            ) : result.decoded ? (
              <code className="code-chip">{result.decoded.registrationNumber}</code>
            ) : (
              <span className="dash-text">&mdash;</span>
            )}
          </dd>
        </div>
      </dl>

      <div className="result-card-message">
        <span className="message-label">Validation Message</span>
        <p className={`message-text message-${result.status}`}>{result.message}</p>
      </div>
    </article>
  );
}
