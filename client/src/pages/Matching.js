import React, { useState } from 'react';
import { calculateMatching } from '../services/api';
import './Matching.css';

function Matching() {
  const [boyData, setBoyData] = useState({
    name: '',
    birthDate: '',
    birthTime: ''
  });
  const [girlData, setGirlData] = useState({
    name: '',
    birthDate: '',
    birthTime: ''
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await calculateMatching(boyData, girlData);
      if (response.success) {
        setResult(response.data);
      } else {
        setError(response.error || 'Failed to calculate matching');
      }
    } catch (err) {
      setError('Failed to connect to server');
    }

    setLoading(false);
  };

  const renderGunaBar = (points, max) => {
    const percentage = (points / max) * 100;
    return (
      <div className="guna-bar">
        <div
          className="guna-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    );
  };

  return (
    <div className="matching-page">
      <h1 className="page-title">Gun Milan - Kundali Matching</h1>

      <form onSubmit={handleSubmit} className="matching-form">
        <div className="grid-2">
          <div className="card person-card">
            <h2 className="card-title">Boy's Details</h2>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={boyData.name}
                onChange={(e) => setBoyData({ ...boyData, name: e.target.value })}
                placeholder="Boy's name"
              />
            </div>
            <div className="form-group">
              <label>Birth Date *</label>
              <input
                type="date"
                value={boyData.birthDate}
                onChange={(e) => setBoyData({ ...boyData, birthDate: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Birth Time *</label>
              <input
                type="time"
                value={boyData.birthTime}
                onChange={(e) => setBoyData({ ...boyData, birthTime: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="card person-card">
            <h2 className="card-title">Girl's Details</h2>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={girlData.name}
                onChange={(e) => setGirlData({ ...girlData, name: e.target.value })}
                placeholder="Girl's name"
              />
            </div>
            <div className="form-group">
              <label>Birth Date *</label>
              <input
                type="date"
                value={girlData.birthDate}
                onChange={(e) => setGirlData({ ...girlData, birthDate: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Birth Time *</label>
              <input
                type="time"
                value={girlData.birthTime}
                onChange={(e) => setGirlData({ ...girlData, birthTime: e.target.value })}
                required
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-2">
          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Calculating...' : 'Calculate Compatibility'}
          </button>
        </div>

        {error && <p className="error mt-1">{error}</p>}
      </form>

      {result && (
        <div className="results-section">
          <div className="score-card card">
            <div className="score-circle" style={{ '--percentage': result.total.percentage }}>
              <span className="score-value">{result.total.points}</span>
              <span className="score-max">/ {result.total.max}</span>
            </div>
            <div className="score-info">
              <h2 style={{ color: result.recommendation.color }}>{result.recommendation.verdict}</h2>
              <p>{result.recommendation.description}</p>
              <p className="percentage">{result.total.percentage}% Compatibility</p>
            </div>
          </div>

          <div className="grid-2 mt-2">
            <div className="card">
              <h3 className="card-title">{result.boy.name || 'Boy'}</h3>
              <p><strong>Moon Sign:</strong> {result.boy.moonSign.name} ({result.boy.moonSign.english})</p>
              <p><strong>Nakshatra:</strong> {result.boy.nakshatra}</p>
            </div>
            <div className="card">
              <h3 className="card-title">{result.girl.name || 'Girl'}</h3>
              <p><strong>Moon Sign:</strong> {result.girl.moonSign.name} ({result.girl.moonSign.english})</p>
              <p><strong>Nakshatra:</strong> {result.girl.nakshatra}</p>
            </div>
          </div>

          <div className="card mt-2">
            <h3 className="card-title">Ashtakoot (8 Gunas) Analysis</h3>
            <div className="gunas-list">
              {Object.entries(result.gunas).map(([guna, data]) => (
                <div key={guna} className="guna-item">
                  <div className="guna-header">
                    <span className="guna-name">{guna.charAt(0).toUpperCase() + guna.slice(1)}</span>
                    <span className="guna-points">{data.points} / {data.max}</span>
                  </div>
                  {renderGunaBar(data.points, data.max)}
                  <div className="guna-details">
                    {data.boy && data.girl && (
                      <span>Boy: {data.boy} | Girl: {data.girl}</span>
                    )}
                    {data.boyLord && data.girlLord && (
                      <span>Boy Lord: {data.boyLord} | Girl Lord: {data.girlLord}</span>
                    )}
                    {data.ratio && <span>Ratio: {data.ratio}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Matching;
