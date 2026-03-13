import React, { useState } from 'react';
import KundaliChart from '../components/KundaliChart';
import { generateKundali } from '../services/api';
import './Kundali.css';

function Kundali() {
  const [formData, setFormData] = useState({
    name: '',
    birthDate: '',
    birthTime: '',
    place: '',
    latitude: '28.6139',
    longitude: '77.2090'
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await generateKundali(formData);
      if (response.success) {
        setResult(response.data);
      } else {
        setError(response.error || 'Failed to generate Kundali');
      }
    } catch (err) {
      setError('Failed to connect to server');
    }

    setLoading(false);
  };

  return (
    <div className="kundali-page">
      <h1 className="page-title">Kundali - Birth Chart</h1>

      <div className="grid-2">
        <div className="card">
          <h2 className="card-title">Enter Birth Details</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label>Birth Date *</label>
              <input
                type="date"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Birth Time *</label>
              <input
                type="time"
                name="birthTime"
                value={formData.birthTime}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Birth Place</label>
              <input
                type="text"
                name="place"
                value={formData.place}
                onChange={handleChange}
                placeholder="City, Country"
              />
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label>Latitude</label>
                <input
                  type="number"
                  name="latitude"
                  value={formData.latitude}
                  onChange={handleChange}
                  step="0.0001"
                />
              </div>
              <div className="form-group">
                <label>Longitude</label>
                <input
                  type="number"
                  name="longitude"
                  value={formData.longitude}
                  onChange={handleChange}
                  step="0.0001"
                />
              </div>
            </div>

            <button type="submit" className="btn" disabled={loading}>
              {loading ? 'Generating...' : 'Generate Kundali'}
            </button>
          </form>

          {error && <p className="error mt-1">{error}</p>}
        </div>

        {result && (
          <KundaliChart houses={result.houses} lagna={result.lagna} />
        )}
      </div>

      {result && (
        <div className="results-section">
          <div className="grid-3">
            <div className="card">
              <h3 className="card-title">Lagna (Ascendant)</h3>
              <div className="info-item">
                <span className="label">Rashi:</span>
                <span className="value">{result.lagna.rashi.name} ({result.lagna.rashi.english})</span>
              </div>
              <div className="info-item">
                <span className="label">Degree:</span>
                <span className="value">{result.lagna.degrees.toFixed(2)}°</span>
              </div>
              <div className="info-item">
                <span className="label">Lord:</span>
                <span className="value">{result.lagna.rashi.lord}</span>
              </div>
            </div>

            <div className="card">
              <h3 className="card-title">Moon Sign (Rashi)</h3>
              <div className="info-item">
                <span className="label">Rashi:</span>
                <span className="value">{result.moonSign.name} ({result.moonSign.english})</span>
              </div>
              <div className="info-item">
                <span className="label">Element:</span>
                <span className="value">{result.moonSign.element}</span>
              </div>
              <div className="info-item">
                <span className="label">Lord:</span>
                <span className="value">{result.moonSign.lord}</span>
              </div>
            </div>

            <div className="card">
              <h3 className="card-title">Nakshatra</h3>
              <div className="info-item">
                <span className="label">Name:</span>
                <span className="value">{result.nakshatra.name}</span>
              </div>
              <div className="info-item">
                <span className="label">Pada:</span>
                <span className="value">{result.nakshatra.pada}</span>
              </div>
              <div className="info-item">
                <span className="label">Lord:</span>
                <span className="value">{result.nakshatra.lord}</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="card-title">Planetary Positions</h3>
            <div className="planet-grid">
              {Object.entries(result.planetaryPositions).map(([planet, longitude]) => (
                <div key={planet} className="planet-item">
                  <span className="planet-name">{planet}</span>
                  <span className="planet-rashi">{result.rashis[Math.floor(longitude / 30)].name}</span>
                  <span className="planet-degree">{(longitude % 30).toFixed(2)}°</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Kundali;
