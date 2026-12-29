import React from 'react';

export function InputSection({
  inputText,
  onInputChange,
  onValidate,
  onLoadSample,
  onClear,
  hasResults,
}) {
  const nonEmptyCount = inputText
    .split(/\r?\n/)
    .filter((line) => line.trim() !== '').length;

  return (
    <section className="panel input-panel" aria-labelledby="input-heading">
      <div className="panel-header">
        <div>
          <h2 id="input-heading" className="panel-title">
            Identifier Input
          </h2>
          <p className="panel-description">
            Paste one or more identifiers below. Blank lines are ignored, casing and extra
            spaces are normalised, and duplicates are preserved.
          </p>
        </div>

        <span className="line-counter" aria-live="polite">
          {nonEmptyCount} {nonEmptyCount === 1 ? 'identifier' : 'identifiers'}
        </span>
      </div>

      <label htmlFor="identifier-input" className="visually-hidden">
        Enter CINs or LLPINs, one per line
      </label>

      <textarea
        id="identifier-input"
        className="identifier-textarea"
        value={inputText}
        onChange={(event) => onInputChange(event.target.value)}
        placeholder="Enter CINs or LLPINs, one per line..."
        rows={8}
        spellCheck="false"
        autoComplete="off"
        autoCapitalize="characters"
      />

      <div className="input-footer">
        <div className="button-group">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onValidate}
          >
            Validate Identifiers
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={onLoadSample}
          >
            Load Sample
          </button>

          <button
            type="button"
            className="btn btn-ghost"
            onClick={onClear}
            disabled={!inputText && !hasResults}
          >
            Clear
          </button>
        </div>

        <p className="format-hint">
          CIN: <code>21 chars</code> (e.g. <code>L17110MH1973PLC019786</code>) &middot;
          LLPIN (provisional): <code>AAA-1234</code> or <code>AAA1234</code>
        </p>
      </div>
    </section>
  );
}
