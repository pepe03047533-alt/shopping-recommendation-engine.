import React, { useState } from 'react';
import RecommendationSearch from './components/RecommendationSearch';
import ResultsList from './components/ResultsList';
import { fetchBestOptions } from './services/api';
import './App.css';

function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastSearch, setLastSearch] = useState(null);

  const handleSearch = async (category) => {
    setLoading(true);
    setError(null);
    setLastSearch(category);

    try {
      const data = await fetchBestOptions(category);
      if (data.success) {
        setResults(data);
      } else {
        setError(data.message || 'Error al obtener recomendaciones');
      }
    } catch (err) {
      setError('Error de conexión con el servidor. Asegurate de que el backend esté corriendo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">
          🛍️ SmartShop Argentina
        </div>
      </header>

      <main className="app-main">
        <RecommendationSearch 
          onSearch={handleSearch} 
          loading={loading} 
        />

        {error && (
          <div className="error-message">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}

        {results && (
          <ResultsList 
            results={results.data} 
            category={lastSearch}
            day={results.day}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>🚀 MVP de recomendaciones de compras | Argentina 2024</p>
      </footer>
    </div>
  );
}

export default App;
