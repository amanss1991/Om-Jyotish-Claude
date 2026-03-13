import React from 'react';
import './KundaliChart.css';

function KundaliChart({ houses, lagna }) {
  if (!houses) return null;

  // North Indian chart layout (diamond shaped houses)
  const housePositions = [
    { house: 12, x: 0, y: 0 },
    { house: 1, x: 1, y: 0 },
    { house: 2, x: 2, y: 0 },
    { house: 3, x: 3, y: 0 },
    { house: 11, x: 0, y: 1 },
    { house: 4, x: 3, y: 1 },
    { house: 10, x: 0, y: 2 },
    { house: 5, x: 3, y: 2 },
    { house: 9, x: 0, y: 3 },
    { house: 8, x: 1, y: 3 },
    { house: 7, x: 2, y: 3 },
    { house: 6, x: 3, y: 3 },
  ];

  const getPlanetAbbr = (name) => {
    const abbrs = {
      'Sun': 'Su', 'Moon': 'Mo', 'Mars': 'Ma', 'Mercury': 'Me',
      'Jupiter': 'Ju', 'Venus': 'Ve', 'Saturn': 'Sa', 'Rahu': 'Ra', 'Ketu': 'Ke'
    };
    return abbrs[name] || name.substring(0, 2);
  };

  return (
    <div className="kundali-chart">
      <div className="chart-title">Birth Chart (Lagna Kundali)</div>
      <div className="chart-grid">
        {/* Center area */}
        <div className="chart-center">
          <div className="center-text">
            <span>Lagna</span>
            <span>{lagna?.rashi?.name}</span>
          </div>
        </div>

        {housePositions.map(({ house, x, y }) => {
          const houseData = houses[house];
          return (
            <div
              key={house}
              className={`chart-house house-${house}`}
              style={{
                gridColumn: x + 1,
                gridRow: y + 1
              }}
            >
              <div className="house-number">{house}</div>
              <div className="house-rashi">{houseData?.rashi?.name}</div>
              <div className="house-planets">
                {houseData?.planets?.map((p, i) => (
                  <span key={i} className="planet" title={`${p.name}: ${p.degrees.toFixed(1)}°`}>
                    {getPlanetAbbr(p.name)}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default KundaliChart;
