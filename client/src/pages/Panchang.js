import React, { useState, useEffect } from 'react';
import { getPanchang } from '../services/api';
import './Panchang.css';

function Panchang() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [panchang, setPanchang] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPanchang();
  }, [date]);

  const fetchPanchang = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getPanchang(date);
      if (response.success) {
        setPanchang(response.data);
      } else {
        setError('Failed to load Panchang');
      }
    } catch (err) {
      setError('Failed to connect to server');
    }
    setLoading(false);
  };

  const formatDate = (dateStr) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-IN', options);
  };

  return (
    <div className="panchang-page">
      <h1 className="page-title">Panchang - Hindu Calendar</h1>

      <div className="date-selector card">
        <label>Select Date:</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      {loading && <div className="loading">Loading Panchang...</div>}
      {error && <div className="error">{error}</div>}

      {panchang && !loading && (
        <div className="panchang-content">
          <div className="panchang-header card">
            <h2>{formatDate(panchang.date)}</h2>
            <p className="hindu-month">{panchang.hinduMonth} Month</p>
          </div>

          <div className="panchang-grid">
            <div className="panchang-item card">
              <div className="item-icon">&#9788;</div>
              <h3>Vara (Day)</h3>
              <p className="item-value">{panchang.vara.name}</p>
              <p className="item-sub">{panchang.vara.english}</p>
              <p className="item-detail">Lord: {panchang.vara.lord}</p>
            </div>

            <div className="panchang-item card">
              <div className="item-icon">&#9789;</div>
              <h3>Tithi</h3>
              <p className="item-value">{panchang.tithi.name}</p>
              <p className="item-sub">{panchang.tithi.paksha} Paksha</p>
              <p className="item-detail">{panchang.tithi.remaining.toFixed(1)}% remaining</p>
            </div>

            <div className="panchang-item card">
              <div className="item-icon">&#9734;</div>
              <h3>Nakshatra</h3>
              <p className="item-value">{panchang.nakshatra.name}</p>
              <p className="item-sub">Pada {panchang.nakshatra.pada}</p>
              <p className="item-detail">{panchang.nakshatra.remaining}% remaining</p>
            </div>

            <div className="panchang-item card">
              <div className="item-icon">&#8734;</div>
              <h3>Yoga</h3>
              <p className="item-value">{panchang.yoga.name}</p>
              <p className="item-sub">Yoga #{panchang.yoga.number}</p>
            </div>

            <div className="panchang-item card">
              <div className="item-icon">&#9670;</div>
              <h3>Karana</h3>
              <p className="item-value">{panchang.karana.name}</p>
              <p className="item-sub">Karana #{panchang.karana.number}</p>
            </div>
          </div>

          <div className="grid-2 mt-2">
            <div className="card sun-times">
              <h3 className="card-title">Sun Timings</h3>
              <div className="time-item">
                <span className="time-label">Sunrise</span>
                <span className="time-value sunrise">{panchang.sunTimes.sunrise}</span>
              </div>
              <div className="time-item">
                <span className="time-label">Sunset</span>
                <span className="time-value sunset">{panchang.sunTimes.sunset}</span>
              </div>
            </div>

            <div className="card rahu-kaal">
              <h3 className="card-title">Rahu Kaal (Inauspicious)</h3>
              <div className="rahu-time">
                <span className="time-start">{panchang.rahuKaal.start}</span>
                <span className="time-separator">to</span>
                <span className="time-end">{panchang.rahuKaal.end}</span>
              </div>
              <p className="rahu-warning">Avoid starting new ventures during this time</p>
            </div>
          </div>

          <div className="card mt-2">
            <h3 className="card-title">Planetary Positions</h3>
            <div className="positions-grid">
              <div className="position-item">
                <span className="planet-name">Sun</span>
                <span className="planet-long">{panchang.sunLongitude}°</span>
              </div>
              <div className="position-item">
                <span className="planet-name">Moon</span>
                <span className="planet-long">{panchang.moonLongitude}°</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Panchang;
