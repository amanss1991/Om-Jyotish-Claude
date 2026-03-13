const express = require('express');
const router = express.Router();
const { calculatePanchang, TITHIS, VARAS, HINDU_MONTHS } = require('../utils/panchangCalculations');

// Get Panchang for a specific date
router.get('/', (req, res) => {
  try {
    const date = req.query.date || new Date().toISOString().split('T')[0];
    const latitude = parseFloat(req.query.latitude) || 28.6139; // Default: Delhi
    const longitude = parseFloat(req.query.longitude) || 77.2090;

    const panchang = calculatePanchang(date, latitude, longitude);

    res.json({
      success: true,
      data: panchang
    });
  } catch (error) {
    console.error('Panchang error:', error);
    res.status(500).json({ error: 'Failed to calculate Panchang' });
  }
});

// Get Panchang for a date range (week/month)
router.get('/range', (req, res) => {
  try {
    const startDate = req.query.start || new Date().toISOString().split('T')[0];
    const days = Math.min(parseInt(req.query.days) || 7, 31);
    const latitude = parseFloat(req.query.latitude) || 28.6139;
    const longitude = parseFloat(req.query.longitude) || 77.2090;

    const panchangList = [];
    const start = new Date(startDate);

    for (let i = 0; i < days; i++) {
      const currentDate = new Date(start);
      currentDate.setDate(start.getDate() + i);
      const dateStr = currentDate.toISOString().split('T')[0];
      panchangList.push(calculatePanchang(dateStr, latitude, longitude));
    }

    res.json({
      success: true,
      data: panchangList
    });
  } catch (error) {
    console.error('Panchang range error:', error);
    res.status(500).json({ error: 'Failed to calculate Panchang range' });
  }
});

// Get reference data
router.get('/reference', (req, res) => {
  res.json({
    success: true,
    data: {
      tithis: TITHIS,
      varas: VARAS,
      hinduMonths: HINDU_MONTHS
    }
  });
});

// Find specific tithi dates
router.get('/find-tithi', (req, res) => {
  try {
    const tithiName = req.query.tithi;
    const startDate = req.query.start || new Date().toISOString().split('T')[0];
    const days = Math.min(parseInt(req.query.days) || 30, 90);
    const latitude = parseFloat(req.query.latitude) || 28.6139;
    const longitude = parseFloat(req.query.longitude) || 77.2090;

    if (!tithiName) {
      return res.status(400).json({ error: 'Tithi name is required' });
    }

    const results = [];
    const start = new Date(startDate);

    for (let i = 0; i < days; i++) {
      const currentDate = new Date(start);
      currentDate.setDate(start.getDate() + i);
      const dateStr = currentDate.toISOString().split('T')[0];
      const panchang = calculatePanchang(dateStr, latitude, longitude);

      if (panchang.tithi.name.toLowerCase().includes(tithiName.toLowerCase())) {
        results.push({
          date: dateStr,
          tithi: panchang.tithi,
          paksha: panchang.tithi.paksha,
          vara: panchang.vara
        });
      }
    }

    res.json({
      success: true,
      searchedFor: tithiName,
      found: results.length,
      data: results
    });
  } catch (error) {
    console.error('Find tithi error:', error);
    res.status(500).json({ error: 'Failed to find tithi dates' });
  }
});

module.exports = router;
