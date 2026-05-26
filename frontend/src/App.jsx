import React, { useState, useEffect } from 'react';
import Select from 'react-select';
import './App.css';

function App() {
  const [jsonInput, setJsonInput] = useState('{"data":["M","1","334","4","B","Z","a","7"]}');
  const [apiUrl, setApiUrl] = useState('http://localhost:5000/bfhl');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState(null);
  
  // Options for react-select
  const filterOptions = [
    { value: 'numbers', label: 'Numbers' },
    { value: 'alphabets', label: 'Alphabets' },
    { value: 'highest_lowercase_alphabet', label: 'Highest lowercase alphabet' }
  ];

  // Selected filters default to all
  const [selectedOptions, setSelectedOptions] = useState([
    { value: 'numbers', label: 'Numbers' },
    { value: 'alphabets', label: 'Alphabets' },
    { value: 'highest_lowercase_alphabet', label: 'Highest lowercase alphabet' }
  ]);

  // Set page title to Roll Number
  useEffect(() => {
    document.title = "0827RL231058";
  }, []);

  const handleJsonChange = (e) => {
    setJsonInput(e.target.value);
    setError('');
  };

  const hasFilter = (value) => {
    return selectedOptions.some(option => option.value === value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setApiResponse(null);

    // Validate JSON format
    let parsedJson;
    try {
      parsedJson = JSON.parse(jsonInput);
    } catch (err) {
      setError(`Invalid JSON: ${err.message}`);
      return;
    }

    if (!parsedJson.data || !Array.isArray(parsedJson.data)) {
      setError("Input JSON must contain a 'data' array.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(parsedJson),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Server error: ${response.status}`);
      }

      const data = await response.json();
      setApiResponse(data);
    } catch (err) {
      setError(`Connection failed: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Custom styling for react-select to match the look in the screenshot
  const selectStyles = {
    control: (provided) => ({
      ...provided,
      border: 'none',
      boxShadow: 'none',
      backgroundColor: 'transparent',
      minHeight: '38px',
    }),
    valueContainer: (provided) => ({
      ...provided,
      padding: '2px 8px',
    }),
    multiValue: (provided) => ({
      ...provided,
      backgroundColor: '#e5e7eb',
      borderRadius: '4px',
    }),
    multiValueLabel: (provided) => ({
      ...provided,
      color: '#374151',
    }),
    multiValueRemove: (provided) => ({
      ...provided,
      color: '#9ca3af',
      ':hover': {
        backgroundColor: '#d1d5db',
        color: '#1f2937',
      },
    }),
  };

  return (
    <div className="app-wrapper">
      {/* Header and Developer Info */}
      <header className="main-header">
        <h1>BFHL Challenge Portal</h1>
        <p className="subtitle">
          Student: <strong>Shalini Bhadouriya</strong> | Roll: <strong>0827RL231058</strong> | Email: <strong>shalinibhadouriya230308@acropolis.in</strong>
        </p>
      </header>

      {/* API Endpoint Configuration */}
      <div className="api-config-card">
        <label htmlFor="apiUrl">API Endpoint URL:</label>
        <input
          id="apiUrl"
          type="text"
          value={apiUrl}
          onChange={(e) => setApiUrl(e.target.value)}
          placeholder="http://localhost:5000/bfhl"
        />
      </div>

      {/* Main Challenge Layout */}
      <main className="challenge-container">
        <form onSubmit={handleSubmit} className="challenge-form">
          {/* API Input Fieldset */}
          <fieldset className="custom-fieldset">
            <legend>API Input</legend>
            <input
              type="text"
              value={jsonInput}
              onChange={handleJsonChange}
              placeholder='{"data":["M","1","334","4","B"]}'
              className="api-text-input"
            />
          </fieldset>

          {error && <div className="error-message">{error}</div>}

          {/* Submit Button */}
          <button type="submit" disabled={isLoading} className="submit-btn">
            {isLoading ? 'Submitting...' : 'Submit'}
          </button>
        </form>

        {/* Multi-Select Filter and Filtered Response */}
        {apiResponse && (
          <div className="results-container">
            {/* Multi Filter Fieldset */}
            <fieldset className="custom-fieldset">
              <legend>Multi Filter</legend>
              <Select
                isMulti
                name="filters"
                options={filterOptions}
                value={selectedOptions}
                onChange={setSelectedOptions}
                styles={selectStyles}
                className="react-select-container"
                classNamePrefix="select"
                placeholder="Select filters..."
              />
            </fieldset>

            {/* Filtered Response Area */}
            <div className="filtered-response-box">
              <h3>Filtered Response</h3>
              
              {hasFilter('numbers') && apiResponse.numbers && (
                <div className="response-item">
                  Numbers: {apiResponse.numbers.join(',')}
                </div>
              )}

              {hasFilter('alphabets') && apiResponse.alphabets && (
                <div className="response-item">
                  Alphabets: {apiResponse.alphabets.join(',')}
                </div>
              )}

              {hasFilter('highest_lowercase_alphabet') && apiResponse.highest_lowercase_alphabet && (
                <div className="response-item">
                  Highest lowercase alphabet: {apiResponse.highest_lowercase_alphabet.join(',')}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="main-footer">
        <p>© 2026 Bajaj Finserv Health Limited Challenge. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
