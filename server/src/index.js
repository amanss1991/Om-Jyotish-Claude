const express = require('express');
const cors = require('cors');
const kundaliRoutes = require('./routes/kundali');
const horoscopeRoutes = require('./routes/horoscope');
const matchingRoutes = require('./routes/matching');
const panchangRoutes = require('./routes/panchang');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/kundali', kundaliRoutes);
app.use('/api/horoscope', horoscopeRoutes);
app.use('/api/matching', matchingRoutes);
app.use('/api/panchang', panchangRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Jyotish API is running' });
});

app.listen(PORT, () => {
  console.log(`Jyotish API server running on port ${PORT}`);
});
