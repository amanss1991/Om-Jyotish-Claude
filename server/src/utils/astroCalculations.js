// Vedic Astrology Constants
const RASHIS = [
  { name: 'Mesha', english: 'Aries', lord: 'Mars', element: 'Fire' },
  { name: 'Vrishabha', english: 'Taurus', lord: 'Venus', element: 'Earth' },
  { name: 'Mithuna', english: 'Gemini', lord: 'Mercury', element: 'Air' },
  { name: 'Karka', english: 'Cancer', lord: 'Moon', element: 'Water' },
  { name: 'Simha', english: 'Leo', lord: 'Sun', element: 'Fire' },
  { name: 'Kanya', english: 'Virgo', lord: 'Mercury', element: 'Earth' },
  { name: 'Tula', english: 'Libra', lord: 'Venus', element: 'Air' },
  { name: 'Vrishchika', english: 'Scorpio', lord: 'Mars', element: 'Water' },
  { name: 'Dhanu', english: 'Sagittarius', lord: 'Jupiter', element: 'Fire' },
  { name: 'Makara', english: 'Capricorn', lord: 'Saturn', element: 'Earth' },
  { name: 'Kumbha', english: 'Aquarius', lord: 'Saturn', element: 'Air' },
  { name: 'Meena', english: 'Pisces', lord: 'Jupiter', element: 'Water' }
];

const NAKSHATRAS = [
  { name: 'Ashwini', lord: 'Ketu', deity: 'Ashwini Kumaras' },
  { name: 'Bharani', lord: 'Venus', deity: 'Yama' },
  { name: 'Krittika', lord: 'Sun', deity: 'Agni' },
  { name: 'Rohini', lord: 'Moon', deity: 'Brahma' },
  { name: 'Mrigashira', lord: 'Mars', deity: 'Soma' },
  { name: 'Ardra', lord: 'Rahu', deity: 'Rudra' },
  { name: 'Punarvasu', lord: 'Jupiter', deity: 'Aditi' },
  { name: 'Pushya', lord: 'Saturn', deity: 'Brihaspati' },
  { name: 'Ashlesha', lord: 'Mercury', deity: 'Nagas' },
  { name: 'Magha', lord: 'Ketu', deity: 'Pitris' },
  { name: 'Purva Phalguni', lord: 'Venus', deity: 'Bhaga' },
  { name: 'Uttara Phalguni', lord: 'Sun', deity: 'Aryaman' },
  { name: 'Hasta', lord: 'Moon', deity: 'Savitar' },
  { name: 'Chitra', lord: 'Mars', deity: 'Tvashtar' },
  { name: 'Swati', lord: 'Rahu', deity: 'Vayu' },
  { name: 'Vishakha', lord: 'Jupiter', deity: 'Indra-Agni' },
  { name: 'Anuradha', lord: 'Saturn', deity: 'Mitra' },
  { name: 'Jyeshtha', lord: 'Mercury', deity: 'Indra' },
  { name: 'Mula', lord: 'Ketu', deity: 'Nirriti' },
  { name: 'Purva Ashadha', lord: 'Venus', deity: 'Apas' },
  { name: 'Uttara Ashadha', lord: 'Sun', deity: 'Vishvadevas' },
  { name: 'Shravana', lord: 'Moon', deity: 'Vishnu' },
  { name: 'Dhanishtha', lord: 'Mars', deity: 'Vasus' },
  { name: 'Shatabhisha', lord: 'Rahu', deity: 'Varuna' },
  { name: 'Purva Bhadrapada', lord: 'Jupiter', deity: 'Aja Ekapada' },
  { name: 'Uttara Bhadrapada', lord: 'Saturn', deity: 'Ahir Budhnya' },
  { name: 'Revati', lord: 'Mercury', deity: 'Pushan' }
];

const PLANETS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];

// Calculate Julian Day Number
function getJulianDay(year, month, day, hour = 12) {
  if (month <= 2) {
    year -= 1;
    month += 12;
  }
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + hour / 24 + B - 1524.5;
}

// Calculate Ayanamsa (Lahiri)
function getAyanamsa(jd) {
  const t = (jd - 2451545.0) / 36525;
  return 23.85 + 0.0137 * t;
}

// Simplified planetary position calculation
function calculatePlanetaryPositions(birthDate, birthTime) {
  const [year, month, day] = birthDate.split('-').map(Number);
  const [hour, minute] = birthTime.split(':').map(Number);
  const decimalHour = hour + minute / 60;

  const jd = getJulianDay(year, month, day, decimalHour);
  const ayanamsa = getAyanamsa(jd);
  const T = (jd - 2451545.0) / 36525;

  // Simplified mean longitudes (tropical)
  const sunLong = (280.46646 + 36000.76983 * T) % 360;
  const moonLong = (218.3165 + 481267.8813 * T) % 360;
  const marsLong = (355.433 + 19140.2993 * T) % 360;
  const mercuryLong = (252.251 + 149472.6746 * T) % 360;
  const jupiterLong = (34.351 + 3034.9057 * T) % 360;
  const venusLong = (181.979 + 58517.8156 * T) % 360;
  const saturnLong = (50.077 + 1222.1138 * T) % 360;

  // Mean lunar node (Rahu)
  const rahuLong = (125.04 - 1934.136 * T) % 360;
  const ketuLong = (rahuLong + 180) % 360;

  // Convert to sidereal (subtract ayanamsa)
  const toSidereal = (tropical) => {
    let sidereal = (tropical - ayanamsa) % 360;
    if (sidereal < 0) sidereal += 360;
    return sidereal;
  };

  const positions = {
    Sun: toSidereal(sunLong),
    Moon: toSidereal(moonLong),
    Mars: toSidereal(marsLong),
    Mercury: toSidereal(mercuryLong),
    Jupiter: toSidereal(jupiterLong),
    Venus: toSidereal(venusLong),
    Saturn: toSidereal(saturnLong),
    Rahu: toSidereal(rahuLong),
    Ketu: toSidereal(ketuLong)
  };

  return positions;
}

// Get Rashi (zodiac sign) from longitude
function getRashi(longitude) {
  const index = Math.floor(longitude / 30);
  return RASHIS[index];
}

// Get Nakshatra from Moon's longitude
function getNakshatra(moonLongitude) {
  const index = Math.floor(moonLongitude / (360 / 27));
  const pada = Math.floor((moonLongitude % (360 / 27)) / (360 / 108)) + 1;
  return { ...NAKSHATRAS[index], pada };
}

// Calculate Lagna (Ascendant) - simplified
function calculateLagna(birthDate, birthTime, latitude, longitude) {
  const [year, month, day] = birthDate.split('-').map(Number);
  const [hour, minute] = birthTime.split(':').map(Number);
  const decimalHour = hour + minute / 60;

  const jd = getJulianDay(year, month, day, decimalHour);
  const ayanamsa = getAyanamsa(jd);

  // Local Sidereal Time approximation
  const T = (jd - 2451545.0) / 36525;
  const gmst = 280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T;
  const lst = (gmst + longitude) % 360;

  // Simplified ascendant calculation
  const obliquity = 23.439 - 0.0000004 * (jd - 2451545.0);
  const latRad = latitude * Math.PI / 180;
  const oblRad = obliquity * Math.PI / 180;
  const lstRad = lst * Math.PI / 180;

  let ascendant = Math.atan2(Math.cos(lstRad), -Math.sin(lstRad) * Math.cos(oblRad) - Math.tan(latRad) * Math.sin(oblRad));
  ascendant = (ascendant * 180 / Math.PI + 360) % 360;

  // Convert to sidereal
  ascendant = (ascendant - ayanamsa + 360) % 360;

  return ascendant;
}

// Generate birth chart data
function generateKundali(birthDate, birthTime, latitude, longitude, place) {
  const positions = calculatePlanetaryPositions(birthDate, birthTime);
  const lagna = calculateLagna(birthDate, birthTime, latitude, longitude);
  const moonNakshatra = getNakshatra(positions.Moon);
  const lagnaRashi = getRashi(lagna);
  const moonRashi = getRashi(positions.Moon);

  // Build house positions (whole sign houses from Lagna)
  const lagnaIndex = Math.floor(lagna / 30);
  const houses = {};
  for (let i = 0; i < 12; i++) {
    const houseNum = i + 1;
    const rashiIndex = (lagnaIndex + i) % 12;
    houses[houseNum] = {
      rashi: RASHIS[rashiIndex],
      planets: []
    };
  }

  // Place planets in houses
  Object.entries(positions).forEach(([planet, long]) => {
    const planetRashiIndex = Math.floor(long / 30);
    const houseNum = ((planetRashiIndex - lagnaIndex + 12) % 12) + 1;
    houses[houseNum].planets.push({
      name: planet,
      longitude: long,
      rashi: RASHIS[planetRashiIndex],
      degrees: long % 30
    });
  });

  return {
    birthDetails: { date: birthDate, time: birthTime, place, latitude, longitude },
    lagna: { longitude: lagna, rashi: lagnaRashi, degrees: lagna % 30 },
    moonSign: moonRashi,
    nakshatra: moonNakshatra,
    planetaryPositions: positions,
    houses,
    rashis: RASHIS
  };
}

module.exports = {
  RASHIS,
  NAKSHATRAS,
  PLANETS,
  getRashi,
  getNakshatra,
  calculatePlanetaryPositions,
  calculateLagna,
  generateKundali
};
