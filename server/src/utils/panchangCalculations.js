// Panchang Calculations for Hindu Calendar

const TITHIS = [
  'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
  'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
  'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima/Amavasya'
];

const YOGAS = [
  'Vishkumbha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana',
  'Atiganda', 'Sukarma', 'Dhriti', 'Shula', 'Ganda',
  'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra',
  'Siddhi', 'Vyatipata', 'Variyan', 'Parigha', 'Shiva',
  'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma',
  'Indra', 'Vaidhriti'
];

const KARANAS = [
  'Bava', 'Balava', 'Kaulava', 'Taitila', 'Gara',
  'Vanija', 'Vishti', 'Shakuni', 'Chatushpada', 'Naga', 'Kimstughna'
];

const VARAS = [
  { name: 'Ravivara', english: 'Sunday', lord: 'Sun' },
  { name: 'Somavara', english: 'Monday', lord: 'Moon' },
  { name: 'Mangalavara', english: 'Tuesday', lord: 'Mars' },
  { name: 'Budhavara', english: 'Wednesday', lord: 'Mercury' },
  { name: 'Guruvara', english: 'Thursday', lord: 'Jupiter' },
  { name: 'Shukravara', english: 'Friday', lord: 'Venus' },
  { name: 'Shanivara', english: 'Saturday', lord: 'Saturn' }
];

const HINDU_MONTHS = [
  'Chaitra', 'Vaishakha', 'Jyeshtha', 'Ashadha',
  'Shravana', 'Bhadrapada', 'Ashwin', 'Kartik',
  'Margashirsha', 'Pausha', 'Magha', 'Phalguna'
];

// Get Julian Day Number
function getJulianDay(year, month, day, hour = 12) {
  if (month <= 2) {
    year -= 1;
    month += 12;
  }
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + hour / 24 + B - 1524.5;
}

// Calculate Sun and Moon longitudes
function getSunMoonLongitudes(jd) {
  const T = (jd - 2451545.0) / 36525;
  const ayanamsa = 23.85 + 0.0137 * T;

  // Mean longitudes
  let sunLong = (280.46646 + 36000.76983 * T) % 360;
  let moonLong = (218.3165 + 481267.8813 * T) % 360;

  // Convert to sidereal
  sunLong = (sunLong - ayanamsa + 360) % 360;
  moonLong = (moonLong - ayanamsa + 360) % 360;

  return { sunLong, moonLong };
}

// Calculate Tithi (lunar day)
function getTithi(sunLong, moonLong) {
  let diff = moonLong - sunLong;
  if (diff < 0) diff += 360;
  const tithiNum = Math.floor(diff / 12);
  const paksha = tithiNum < 15 ? 'Shukla' : 'Krishna';
  const tithiInPaksha = tithiNum % 15;

  return {
    number: tithiNum + 1,
    name: TITHIS[tithiInPaksha],
    paksha,
    remaining: (12 - (diff % 12)) / 12 * 100 // percentage remaining
  };
}

// Calculate Nakshatra
function getNakshatra(moonLong) {
  const NAKSHATRAS = [
    'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira',
    'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha',
    'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati',
    'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha',
    'Uttara Ashadha', 'Shravana', 'Dhanishtha', 'Shatabhisha',
    'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'
  ];

  const nakshatraSpan = 360 / 27;
  const index = Math.floor(moonLong / nakshatraSpan);
  const pada = Math.floor((moonLong % nakshatraSpan) / (nakshatraSpan / 4)) + 1;

  return {
    name: NAKSHATRAS[index],
    pada,
    remaining: ((nakshatraSpan - (moonLong % nakshatraSpan)) / nakshatraSpan * 100).toFixed(1)
  };
}

// Calculate Yoga
function getYoga(sunLong, moonLong) {
  const yogaLong = (sunLong + moonLong) % 360;
  const yogaNum = Math.floor(yogaLong / (360 / 27));

  return {
    name: YOGAS[yogaNum],
    number: yogaNum + 1
  };
}

// Calculate Karana
function getKarana(sunLong, moonLong) {
  let diff = moonLong - sunLong;
  if (diff < 0) diff += 360;
  const karanaNum = Math.floor(diff / 6) % 60;

  let karanaName;
  if (karanaNum === 0) karanaName = KARANAS[10]; // Kimstughna
  else if (karanaNum >= 57) karanaName = KARANAS[7 + (karanaNum - 57)]; // Fixed karanas
  else karanaName = KARANAS[(karanaNum - 1) % 7];

  return {
    name: karanaName,
    number: karanaNum + 1
  };
}

// Get Vara (weekday)
function getVara(date) {
  const dayIndex = date.getDay();
  return VARAS[dayIndex];
}

// Approximate Hindu month from Sun's position
function getHinduMonth(sunLong) {
  const monthIndex = Math.floor(sunLong / 30);
  return HINDU_MONTHS[monthIndex];
}

// Calculate sunrise/sunset times (simplified)
function getSunTimes(date, latitude, longitude) {
  const dayOfYear = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / 86400000);

  // Simplified calculation
  const zenith = 90.833;
  const D2R = Math.PI / 180;
  const R2D = 180 / Math.PI;

  const lngHour = longitude / 15;
  const t_rise = dayOfYear + ((6 - lngHour) / 24);
  const t_set = dayOfYear + ((18 - lngHour) / 24);

  const M_rise = (0.9856 * t_rise) - 3.289;
  const M_set = (0.9856 * t_set) - 3.289;

  let L_rise = M_rise + (1.916 * Math.sin(M_rise * D2R)) + (0.020 * Math.sin(2 * M_rise * D2R)) + 282.634;
  let L_set = M_set + (1.916 * Math.sin(M_set * D2R)) + (0.020 * Math.sin(2 * M_set * D2R)) + 282.634;
  L_rise = L_rise % 360;
  L_set = L_set % 360;

  const sinDec_rise = 0.39782 * Math.sin(L_rise * D2R);
  const cosDec_rise = Math.cos(Math.asin(sinDec_rise));
  const sinDec_set = 0.39782 * Math.sin(L_set * D2R);
  const cosDec_set = Math.cos(Math.asin(sinDec_set));

  const cosH_rise = (Math.cos(zenith * D2R) - (sinDec_rise * Math.sin(latitude * D2R))) / (cosDec_rise * Math.cos(latitude * D2R));
  const cosH_set = (Math.cos(zenith * D2R) - (sinDec_set * Math.sin(latitude * D2R))) / (cosDec_set * Math.cos(latitude * D2R));

  const H_rise = (360 - Math.acos(cosH_rise) * R2D) / 15;
  const H_set = Math.acos(cosH_set) * R2D / 15;

  const RA_rise = Math.atan2(0.91764 * Math.tan(L_rise * D2R), 1) * R2D / 15;
  const RA_set = Math.atan2(0.91764 * Math.tan(L_set * D2R), 1) * R2D / 15;

  let T_rise = H_rise + RA_rise - (0.06571 * t_rise) - 6.622;
  let T_set = H_set + RA_set - (0.06571 * t_set) - 6.622;

  let UT_rise = (T_rise - lngHour + 24) % 24;
  let UT_set = (T_set - lngHour + 24) % 24;

  // Convert to local time (IST = UTC + 5:30)
  const offset = 5.5;
  UT_rise = (UT_rise + offset) % 24;
  UT_set = (UT_set + offset) % 24;

  const formatTime = (decimal) => {
    const hours = Math.floor(decimal);
    const minutes = Math.round((decimal - hours) * 60);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  return {
    sunrise: formatTime(UT_rise),
    sunset: formatTime(UT_set)
  };
}

// Get Rahu Kaal (inauspicious time)
function getRahuKaal(vara, sunrise, sunset) {
  const rahuKaalOrder = [7, 1, 6, 4, 5, 3, 2]; // Sun to Sat
  const dayIndex = VARAS.findIndex(v => v.name === vara.name);
  const segment = rahuKaalOrder[dayIndex];

  const [sunriseH, sunriseM] = sunrise.split(':').map(Number);
  const [sunsetH, sunsetM] = sunset.split(':').map(Number);

  const sunriseMin = sunriseH * 60 + sunriseM;
  const sunsetMin = sunsetH * 60 + sunsetM;
  const dayLength = sunsetMin - sunriseMin;
  const segmentLength = dayLength / 8;

  const rahuStart = sunriseMin + (segment - 1) * segmentLength;
  const rahuEnd = rahuStart + segmentLength;

  const formatTime = (minutes) => {
    const h = Math.floor(minutes / 60);
    const m = Math.round(minutes % 60);
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  };

  return {
    start: formatTime(rahuStart),
    end: formatTime(rahuEnd)
  };
}

// Main Panchang calculation
function calculatePanchang(date, latitude = 28.6139, longitude = 77.2090) {
  const dateObj = new Date(date);
  const year = dateObj.getFullYear();
  const month = dateObj.getMonth() + 1;
  const day = dateObj.getDate();

  const jd = getJulianDay(year, month, day, 12);
  const { sunLong, moonLong } = getSunMoonLongitudes(jd);

  const vara = getVara(dateObj);
  const sunTimes = getSunTimes(dateObj, latitude, longitude);
  const rahuKaal = getRahuKaal(vara, sunTimes.sunrise, sunTimes.sunset);

  return {
    date: date,
    gregorian: {
      day: day,
      month: month,
      year: year,
      dayName: vara.english
    },
    vara,
    tithi: getTithi(sunLong, moonLong),
    nakshatra: getNakshatra(moonLong),
    yoga: getYoga(sunLong, moonLong),
    karana: getKarana(sunLong, moonLong),
    hinduMonth: getHinduMonth(sunLong),
    sunTimes,
    rahuKaal,
    sunLongitude: sunLong.toFixed(2),
    moonLongitude: moonLong.toFixed(2)
  };
}

module.exports = {
  calculatePanchang,
  TITHIS,
  YOGAS,
  KARANAS,
  VARAS,
  HINDU_MONTHS
};
