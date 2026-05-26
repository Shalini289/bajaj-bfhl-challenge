import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [jsonInput, setJsonInput] = useState('{\n  "data": ["M", "1", "334", "4", "B", "Z", "a", "7"],\n  "file_b64": ""\n}');
  const [apiUrl, setApiUrl] = useState('http://localhost:5000/bfhl');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState(null);
  
  // Multi-select filters
  const [selectedFilters, setSelectedFilters] = useState(['numbers', 'alphabets', 'highest_lowercase_alphabet']);
  
  // Custom multi-select dropdown options
  const filterOptions = [
    { value: 'numbers', label: 'Numbers' },
    { value: 'alphabets', label: 'Alphabets' },
    { value: 'highest_lowercase_alphabet', label: 'Highest lowercase alphabet' }
  ];

  // Set the document title to the user's roll number
  useEffect(() => {
    document.title = "0827RL231058";
  }, []);

  const handleJsonChange = (e) => {
    setJsonInput(e.target.value);
    setError('');
  };

  const handleFilterToggle = (value) => {
    if (selectedFilters.includes(value)) {
      setSelectedFilters(selectedFilters.filter(item => item !== value));
    } else {
      setSelectedFilters([...selectedFilters, value]);
    }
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
      setError(`Invalid JSON format: ${err.message}`);
      return;
    }

    // Validate JSON has data array
    if (!parsedJson.data || !Array.isArray(parsedJson.data)) {
      setError("JSON must contain a 'data' array. E.g. { \"data\": [\"A\", \"1\"] }");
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
        throw new Error(errorData.message || `Server responded with status ${response.status}`);
      }

      const data = await response.json();
      setApiResponse(data);
    } catch (err) {
      setError(`Failed to connect to API: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper to render filtered arrays
  const renderFilteredData = () => {
    if (!apiResponse) return null;

    return (
      <div className="response-data-container">
        {selectedFilters.includes('numbers') && (
          <div className="data-card">
            <h3>🔢 Numbers</h3>
            {apiResponse.numbers && apiResponse.numbers.length > 0 ? (
              <div className="tag-list">
                {apiResponse.numbers.map((num, index) => (
                  <span key={index} className="tag tag-number">{num}</span>
                ))}
              </div>
            ) : (
              <span className="no-data">No numbers found</span>
            )}
          </div>
        )}

        {selectedFilters.includes('alphabets') && (
          <div className="data-card">
            <h3>🔤 Alphabets</h3>
            {apiResponse.alphabets && apiResponse.alphabets.length > 0 ? (
              <div className="tag-list">
                {apiResponse.alphabets.map((char, index) => (
                  <span key={index} className="tag tag-alphabet">{char}</span>
                ))}
              </div>
            ) : (
              <span className="no-data">No alphabets found</span>
            )}
          </div>
        )}

        {selectedFilters.includes('highest_lowercase_alphabet') && (
          <div className="data-card">
            <h3>✨ Highest Lowercase Alphabet</h3>
            {apiResponse.highest_lowercase_alphabet && apiResponse.highest_lowercase_alphabet.length > 0 ? (
              <div className="tag-list">
                {apiResponse.highest_lowercase_alphabet.map((char, index) => (
                  <span key={index} className="tag tag-highest">{char}</span>
                ))}
              </div>
            ) : (
              <span className="no-data">No lowercase alphabets found</span>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-badge">Bajaj Finserv Health Challenge</div>
        <h1>BFHL Web Interface</h1>
        <p className="developer-info">
          Developed by: <strong>Shalini Bhadouriya</strong> | Roll Number: <strong>0827RL231058</strong>
        </p>
      </header>

      <main className="app-content">
        <section className="config-section card">
          <div className="card-header">
            <h2>⚙️ Endpoint Configuration</h2>
          </div>
          <div className="input-group">
            <label htmlFor="apiUrl">API POST/GET URL</label>
            <input
              id="apiUrl"
              type="text"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
              placeholder="e.g. http://localhost:5000/bfhl"
            />
          </div>
        </section>

        <div className="grid-layout">
          <section className="input-section card">
            <div className="card-header">
              <h2>📥 JSON Input Data</h2>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label htmlFor="jsonInput">Request Body (JSON)</label>
                <textarea
                  id="jsonInput"
                  rows="8"
                  value={jsonInput}
                  onChange={handleJsonChange}
                  placeholder='{"data": ["A", "1", "B"]}'
                />
              </div>
              
              {error && (
                <div className="error-alert">
                  <strong>⚠️ Error:</strong> {error}
                </div>
              )}

              <button type="submit" disabled={isLoading} className="btn-primary">
                {isLoading ? (
                  <span className="spinner-container">
                    <span className="spinner"></span> Processing...
                  </span>
                ) : 'Submit Request'}
              </button>
            </form>
          </section>

          <section className="output-section card">
            <div className="card-header">
              <h2>📤 API Response</h2>
            </div>

            {!apiResponse && !isLoading && (
              <div className="empty-state">
                <p>Submit a valid JSON payload to view the API response details here.</p>
              </div>
            )}

            {isLoading && (
              <div className="loading-state">
                <div className="spinner-large"></div>
                <p>Waiting for response from {apiUrl}...</p>
              </div>
            )}

            {apiResponse && (
              <div className="response-content">
                <div className="metadata-grid">
                  <div className="meta-item">
                    <span className="meta-label">User ID</span>
                    <span className="meta-value font-mono">{apiResponse.user_id}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Roll Number</span>
                    <span className="meta-value font-mono">{apiResponse.roll_number}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">College Email</span>
                    <span className="meta-value">{apiResponse.email}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Is Success</span>
                    <span className={`status-badge ${apiResponse.is_success ? 'status-success' : 'status-fail'}`}>
                      {apiResponse.is_success ? 'Success' : 'Failed'}
                    </span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Prime Found</span>
                    <span className={`status-badge ${apiResponse.is_prime_found ? 'status-success' : 'status-neutral'}`}>
                      {apiResponse.is_prime_found ? 'Yes (Prime Present)' : 'No Primes'}
                    </span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">File Valid</span>
                    <span className={`status-badge ${apiResponse.file_valid ? 'status-success' : 'status-fail'}`}>
                      {apiResponse.file_valid ? 'Valid File' : 'Invalid / No File'}
                    </span>
                  </div>
                </div>

                {apiResponse.file_valid && (
                  <div className="file-details-card">
                    <h4>📁 Attached File Details</h4>
                    <div className="file-grid">
                      <div>
                        <strong>MIME Type:</strong> {apiResponse.file_mime_type}
                      </div>
                      <div>
                        <strong>File Size:</strong> {apiResponse.file_size_kb} KB
                      </div>
                    </div>
                  </div>
                )}

                <div className="filter-controls">
                  <h3>Filter Response View:</h3>
                  <div className="filter-tags">
                    {filterOptions.map(option => {
                      const isSelected = selectedFilters.includes(option.value);
                      return (
                        <button
                          key={option.value}
                          type="button"
                          className={`filter-tag-btn ${isSelected ? 'active' : ''}`}
                          onClick={() => handleFilterToggle(option.value)}
                        >
                          {option.label}
                          {isSelected && <span className="close-icon">×</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {renderFilteredData()}
              </div>
            )}
          </section>
        </div>
      </main>
      
      <footer className="app-footer">
        <p>© 2026 Bajaj Finserv Health Limited Challenge Portal. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
