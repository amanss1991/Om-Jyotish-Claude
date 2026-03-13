import React, { useState, useEffect } from 'react';
import { getDailyHoroscope } from '../services/api';
import './Horoscope.css';

const RASHI_SYMBOLS = {
  'Mesha': { symbol: 'Aries', icon: 'ram' },
  'Vrishabha': { symbol: 'Taurus', icon: 'bull' },
  'Mithuna': { symbol: 'Gemini', icon: 'twins' },
  'Karka': { symbol: 'Cancer', icon: 'crab' },
  'Simha': { symbol: 'Leo', icon: 'lion' },
  'Kanya': { symbol: 'Virgo', icon: 'maiden' },
  'Tula': { symbol: 'Libra', icon: 'scales' },
  'Vrishchika': { symbol: 'Scorpio', icon: 'scorpion' },
  'Dhanu': { symbol: 'Sagittarius', icon: 'archer' },
  'Makara': { symbol: 'Capricorn', icon: 'goat' },
  'Kumbha': { symbol: 'Aquarius', icon: 'water' },
  'Meena': { symbol: 'Pisces', icon: 'fish' }
};

function Horoscope() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [horoscopes, setHoroscopes] = useState([]);
  const [selectedRashi, setSelectedRashi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHoroscopes();
  }, [date]);

  const fetchHoroscopes = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getDailyHoroscope(date);
      if (response.success) {
        setHoroscopes(response.data);
      } else {
        setError('Failed to load horoscopes');
      }
    } catch (err) {
      setError('Failed to connect to server');
    }
    setLoading(false);
  };

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>&#9733;</span>
    ));
  };

  return (
    <div className="horoscope-page">
      <h1 className="page-title">Rashifal - Daily Horoscope</h1>

      <div className="date-selector card">
        <label>Select Date:</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      {loading && <div className="loading">Loading horoscopes...</div>}
      {error && <div className="error">{error}</div>}

      {!loading && !error && !selectedRashi && (
        <div className="rashi-grid">
          {horoscopes.map((h) => (
            <div
              key={h.rashi}
              className="rashi-card"
              onClick={() => setSelectedRashi(h)}
            >
              <div className="rashi-symbol">{RASHI_SYMBOLS[h.rashi]?.symbol.charAt(0)}</div>
              <h3 className="rashi-name">{h.rashi}</h3>
              <p className="rashi-english">{h.english}</p>
              <div className="rashi-rating">{renderStars(h.rating)}</div>
            </div>
          ))}
        </div>
      )}

      {selectedRashi && (
        <div className="selected-rashi">
          <button className="back-btn" onClick={() => setSelectedRashi(null)}>
            &#8592; Back to all signs
          </button>

          <div className="rashi-header card">
            <div className="rashi-symbol large">{RASHI_SYMBOLS[selectedRashi.rashi]?.symbol.charAt(0)}</div>
            <div>
              <h2>{selectedRashi.rashi} ({selectedRashi.english})</h2>
              <p>Ruled by {selectedRashi.lord}</p>
              <div className="rating-large">{renderStars(selectedRashi.rating)}</div>
            </div>
          </div>

          <div className="predictions-grid">
            {Object.entries(selectedRashi.predictions).map(([category, prediction]) => (
              <div key={category} className="prediction-card card">
                <h3 className="prediction-category">{category.charAt(0).toUpperCase() + category.slice(1)}</h3>
                <p className="prediction-text">{prediction}</p>
              </div>
            ))}
          </div>

          <div className="lucky-section card">
            <h3 className="card-title">Lucky Elements</h3>
            <div className="lucky-grid">
              <div className="lucky-item">
                <span className="lucky-label">Color</span>
                <span className="lucky-value" style={{ color: selectedRashi.lucky.color.toLowerCase() }}>
                  {selectedRashi.lucky.color}
                </span>
              </div>
              <div className="lucky-item">
                <span className="lucky-label">Numbers</span>
                <span className="lucky-value">{selectedRashi.lucky.numbers.join(', ')}</span>
              </div>
              <div className="lucky-item">
                <span className="lucky-label">Direction</span>
                <span className="lucky-value">{selectedRashi.lucky.direction}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Horoscope;
