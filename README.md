# Om Jyotish - Vedic Astrology Web App

A comprehensive Indian Vedic Astrology (Jyotish) web application built with React and Node.js.

## Features

### Kundali (Birth Chart)
Generate detailed Vedic birth charts based on date, time, and place of birth. Includes:
- Lagna (Ascendant) calculation
- Planetary positions in sidereal zodiac
- 12-house chart visualization
- Moon sign and Nakshatra details

### Rashifal (Daily Horoscope)
Daily predictions for all 12 zodiac signs covering:
- Career
- Love & Relationships
- Health
- Finance
- Lucky colors, numbers, and directions

### Gun Milan (Kundali Matching)
Marriage compatibility analysis using the traditional Ashtakoot (8 Gunas) system:
- Varna (1 point)
- Vashya (2 points)
- Tara (3 points)
- Yoni (4 points)
- Graha Maitri (5 points)
- Gana (6 points)
- Bhakut (7 points)
- Nadi (8 points)

### Panchang (Hindu Calendar)
Daily Hindu calendar information including:
- Tithi (Lunar day)
- Nakshatra (Lunar mansion)
- Yoga
- Karana
- Vara (Weekday)
- Sunrise/Sunset times
- Rahu Kaal (Inauspicious period)

## Tech Stack

- **Frontend**: React 18, React Router
- **Backend**: Node.js, Express
- **Styling**: Custom CSS with modern glassmorphism design

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/amanss1991/Om-Jyotish-Claude.git
cd Om-Jyotish-Claude
```

2. Install server dependencies:
```bash
cd server
npm install
```

3. Install client dependencies:
```bash
cd ../client
npm install
```

### Running the Application

1. Start the backend server (runs on port 5001):
```bash
cd server
npm run dev
```

2. In a new terminal, start the React frontend (runs on port 3000):
```bash
cd client
npm start
```

3. Open http://localhost:3000 in your browser

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/kundali/generate` | POST | Generate birth chart |
| `/api/horoscope/daily` | GET | Get daily horoscope for all signs |
| `/api/horoscope/daily/:rashi` | GET | Get horoscope for specific sign |
| `/api/matching/gunmilan` | POST | Calculate compatibility |
| `/api/panchang` | GET | Get Panchang for a date |

## Project Structure

```
Om-Jyotish-Claude/
├── server/
│   └── src/
│       ├── index.js              # Express server
│       ├── routes/               # API routes
│       │   ├── kundali.js
│       │   ├── horoscope.js
│       │   ├── matching.js
│       │   └── panchang.js
│       └── utils/                # Calculation modules
│           ├── astroCalculations.js
│           ├── panchangCalculations.js
│           └── matchingCalculations.js
│
└── client/
    └── src/
        ├── App.js
        ├── components/           # Reusable components
        ├── pages/                # Page components
        └── services/api.js       # API client
```

## Screenshots

The app features a modern dark theme with gradient accents inspired by the cosmos.

## Disclaimer

This application is for educational and entertainment purposes only. The astrological calculations are simplified approximations and should not be used for important life decisions. For accurate readings, please consult a qualified astrologer.

## License

MIT License

## Author

Built with the assistance of Claude AI
