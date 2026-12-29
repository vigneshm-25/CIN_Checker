import React, { useState } from 'react';
import { Header } from './components/Header.jsx';
import { InputSection } from './components/InputSection.jsx';
import { ResultTable } from './components/ResultTable.jsx';
import { Disclaimer } from './components/Disclaimer.jsx';
import { processIdentifiers } from './utils/processIdentifiers.js';
import { SAMPLE_IDENTIFIERS } from './data/sampleData.js';
import './App.css';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [results, setResults] = useState([]);
  const [hasValidated, setHasValidated] = useState(false);

  function handleValidate() {
    const processed = processIdentifiers(inputText);
    setResults(processed);
    setHasValidated(true);
  }

  function handleLoadSample() {
    setInputText(SAMPLE_IDENTIFIERS);
    setResults(processIdentifiers(SAMPLE_IDENTIFIERS));
    setHasValidated(true);
  }

  function handleClear() {
    setInputText('');
    setResults([]);
    setHasValidated(false);
  }

  return (
    <div className="app-shell">
      <div className="app-container">
        <Header />

        <main className="app-main">
          <InputSection
            inputText={inputText}
            onInputChange={setInputText}
            onValidate={handleValidate}
            onLoadSample={handleLoadSample}
            onClear={handleClear}
            hasResults={results.length > 0}
          />

          <ResultTable
            results={results}
            hasValidated={hasValidated}
            onLoadSample={handleLoadSample}
          />
        </main>

        <Disclaimer />
      </div>
    </div>
  );
}
