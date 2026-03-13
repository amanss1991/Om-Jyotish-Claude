const express = require('express');
const router = express.Router();
const { calculatePlanetaryPositions, getRashi } = require('../utils/astroCalculations');
const { calculateGunMilan } = require('../utils/matchingCalculations');

// Kundali Matching (Gun Milan)
router.post('/gunmilan', (req, res) => {
  try {
    const { boy, girl } = req.body;

    if (!boy?.birthDate || !boy?.birthTime || !girl?.birthDate || !girl?.birthTime) {
      return res.status(400).json({
        error: 'Birth date and time required for both boy and girl'
      });
    }

    // Calculate planetary positions for both
    const boyPositions = calculatePlanetaryPositions(boy.birthDate, boy.birthTime);
    const girlPositions = calculatePlanetaryPositions(girl.birthDate, girl.birthTime);

    // Get Moon longitudes and Rashi indices
    const boyMoonLong = boyPositions.Moon;
    const girlMoonLong = girlPositions.Moon;
    const boyRashiIndex = Math.floor(boyMoonLong / 30);
    const girlRashiIndex = Math.floor(girlMoonLong / 30);

    const boyRashi = getRashi(boyMoonLong);
    const girlRashi = getRashi(girlMoonLong);

    // Calculate Gun Milan
    const matching = calculateGunMilan(boyMoonLong, girlMoonLong, boyRashiIndex, girlRashiIndex);

    res.json({
      success: true,
      data: {
        boy: {
          name: boy.name || 'Boy',
          birthDate: boy.birthDate,
          moonSign: boyRashi,
          nakshatra: matching.boy.nakshatra
        },
        girl: {
          name: girl.name || 'Girl',
          birthDate: girl.birthDate,
          moonSign: girlRashi,
          nakshatra: matching.girl.nakshatra
        },
        gunas: matching.gunas,
        total: matching.total,
        recommendation: getRecommendation(matching.total.points)
      }
    });
  } catch (error) {
    console.error('Matching error:', error);
    res.status(500).json({ error: 'Failed to calculate matching' });
  }
});

function getRecommendation(points) {
  if (points >= 28) {
    return {
      verdict: 'Highly Recommended',
      description: 'This is an excellent match. The couple is likely to have a harmonious and fulfilling relationship.',
      color: 'green'
    };
  } else if (points >= 21) {
    return {
      verdict: 'Recommended',
      description: 'This is a good match. Minor adjustments may be needed, but overall compatibility is favorable.',
      color: 'lightgreen'
    };
  } else if (points >= 18) {
    return {
      verdict: 'Average',
      description: 'Compatibility is moderate. The couple should work on understanding and compromise.',
      color: 'yellow'
    };
  } else {
    return {
      verdict: 'Needs Consideration',
      description: 'Compatibility score is below average. Consult a learned astrologer for detailed analysis and remedies.',
      color: 'orange'
    };
  }
}

module.exports = router;
