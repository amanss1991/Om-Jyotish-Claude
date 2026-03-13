const express = require('express');
const router = express.Router();
const { generateKundali } = require('../utils/astroCalculations');

// Generate Kundali (Birth Chart)
router.post('/generate', (req, res) => {
  try {
    const { birthDate, birthTime, latitude, longitude, place } = req.body;

    if (!birthDate || !birthTime) {
      return res.status(400).json({ error: 'Birth date and time are required' });
    }

    const lat = parseFloat(latitude) || 28.6139; // Default: Delhi
    const lng = parseFloat(longitude) || 77.2090;
    const placeName = place || 'Unknown';

    const kundali = generateKundali(birthDate, birthTime, lat, lng, placeName);

    res.json({
      success: true,
      data: kundali
    });
  } catch (error) {
    console.error('Kundali generation error:', error);
    res.status(500).json({ error: 'Failed to generate Kundali' });
  }
});

module.exports = router;
