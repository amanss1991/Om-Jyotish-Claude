const API_BASE = '/api';

export async function generateKundali(data) {
  const response = await fetch(`${API_BASE}/kundali/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function getDailyHoroscope(date) {
  const params = date ? `?date=${date}` : '';
  const response = await fetch(`${API_BASE}/horoscope/daily${params}`);
  return response.json();
}

export async function getRashiHoroscope(rashi, date) {
  const params = date ? `?date=${date}` : '';
  const response = await fetch(`${API_BASE}/horoscope/daily/${rashi}${params}`);
  return response.json();
}

export async function getRashis() {
  const response = await fetch(`${API_BASE}/horoscope/rashis`);
  return response.json();
}

export async function calculateMatching(boyData, girlData) {
  const response = await fetch(`${API_BASE}/matching/gunmilan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ boy: boyData, girl: girlData }),
  });
  return response.json();
}

export async function getPanchang(date, latitude, longitude) {
  const params = new URLSearchParams();
  if (date) params.append('date', date);
  if (latitude) params.append('latitude', latitude);
  if (longitude) params.append('longitude', longitude);
  const response = await fetch(`${API_BASE}/panchang?${params}`);
  return response.json();
}

export async function getPanchangRange(startDate, days, latitude, longitude) {
  const params = new URLSearchParams();
  if (startDate) params.append('start', startDate);
  if (days) params.append('days', days);
  if (latitude) params.append('latitude', latitude);
  if (longitude) params.append('longitude', longitude);
  const response = await fetch(`${API_BASE}/panchang/range?${params}`);
  return response.json();
}
