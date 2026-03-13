const express = require('express');
const router = express.Router();
const { RASHIS } = require('../utils/astroCalculations');

// Daily Horoscope predictions (Rashifal)
const HOROSCOPE_TEMPLATES = {
  career: [
    'Professional growth is indicated. New opportunities may arise.',
    'Focus on completing pending tasks. Avoid starting new projects.',
    'Colleagues will be supportive. Team work brings success.',
    'Financial gains through work are possible. Stay dedicated.',
    'Challenges at workplace need patience. Maintain composure.',
    'Leadership qualities will shine. Take initiative.'
  ],
  love: [
    'Romance is in the air. Express your feelings openly.',
    'Existing relationships strengthen. Show appreciation.',
    'Singles may meet someone special. Keep an open mind.',
    'Minor misunderstandings possible. Communication is key.',
    'Family relationships need attention. Spend quality time.',
    'Harmony in relationships brings joy. Plan something special.'
  ],
  health: [
    'Energy levels are high. Good time for physical activities.',
    'Take care of your diet. Avoid heavy meals.',
    'Mental peace is important. Practice meditation.',
    'Minor ailments may trouble. Rest and recuperate.',
    'Overall health remains stable. Maintain routine.',
    'Stress management is crucial. Find time to relax.'
  ],
  finance: [
    'Financial gains are indicated. Investments may profit.',
    'Avoid unnecessary expenses. Save for future.',
    'Unexpected expenses possible. Budget carefully.',
    'Good time for financial planning. Seek expert advice.',
    'Stable financial period. No major changes expected.',
    'Property related gains possible. Real estate favored.'
  ],
  general: [
    'Overall a positive day. Confidence will be high.',
    'Stay patient and persistent. Good results will come.',
    'Travel may bring new experiences. Stay open to change.',
    'Focus on personal growth. Learning brings rewards.',
    'Social gatherings favor you. Network actively.',
    'Spiritual inclinations increase. Inner peace is found.'
  ]
};

// Generate pseudo-random but consistent prediction for a rashi on a given date
function generateDailyPrediction(rashiIndex, date, templates) {
  const dateNum = new Date(date).getTime();
  const seed = (rashiIndex * 1000 + Math.floor(dateNum / 86400000)) % templates.length;
  return templates[seed];
}

// Get lucky numbers and colors
function getLuckyItems(rashiIndex, date) {
  const dateNum = Math.floor(new Date(date).getTime() / 86400000);
  const seed = rashiIndex + dateNum;

  const colors = ['Red', 'Blue', 'Green', 'Yellow', 'Orange', 'Purple', 'White', 'Pink', 'Gold', 'Silver'];
  const numbers = [];
  for (let i = 0; i < 3; i++) {
    numbers.push(((seed * (i + 1) * 7) % 9) + 1);
  }

  return {
    color: colors[seed % colors.length],
    numbers: [...new Set(numbers)],
    direction: ['North', 'South', 'East', 'West'][(seed * 3) % 4]
  };
}

// Get daily horoscope for all rashis
router.get('/daily', (req, res) => {
  try {
    const date = req.query.date || new Date().toISOString().split('T')[0];

    const horoscopes = RASHIS.map((rashi, index) => ({
      rashi: rashi.name,
      english: rashi.english,
      lord: rashi.lord,
      predictions: {
        career: generateDailyPrediction(index, date, HOROSCOPE_TEMPLATES.career),
        love: generateDailyPrediction(index + 1, date, HOROSCOPE_TEMPLATES.love),
        health: generateDailyPrediction(index + 2, date, HOROSCOPE_TEMPLATES.health),
        finance: generateDailyPrediction(index + 3, date, HOROSCOPE_TEMPLATES.finance),
        general: generateDailyPrediction(index + 4, date, HOROSCOPE_TEMPLATES.general)
      },
      lucky: getLuckyItems(index, date),
      rating: Math.floor(((index * 17 + new Date(date).getDay()) % 5) + 1) // 1-5 stars
    }));

    res.json({
      success: true,
      date,
      data: horoscopes
    });
  } catch (error) {
    console.error('Horoscope error:', error);
    res.status(500).json({ error: 'Failed to generate horoscope' });
  }
});

// Get horoscope for specific rashi
router.get('/daily/:rashi', (req, res) => {
  try {
    const rashiParam = req.params.rashi.toLowerCase();
    const date = req.query.date || new Date().toISOString().split('T')[0];

    const rashiIndex = RASHIS.findIndex(r =>
      r.name.toLowerCase() === rashiParam ||
      r.english.toLowerCase() === rashiParam
    );

    if (rashiIndex === -1) {
      return res.status(404).json({ error: 'Rashi not found' });
    }

    const rashi = RASHIS[rashiIndex];

    res.json({
      success: true,
      date,
      data: {
        rashi: rashi.name,
        english: rashi.english,
        lord: rashi.lord,
        element: rashi.element,
        predictions: {
          career: generateDailyPrediction(rashiIndex, date, HOROSCOPE_TEMPLATES.career),
          love: generateDailyPrediction(rashiIndex + 1, date, HOROSCOPE_TEMPLATES.love),
          health: generateDailyPrediction(rashiIndex + 2, date, HOROSCOPE_TEMPLATES.health),
          finance: generateDailyPrediction(rashiIndex + 3, date, HOROSCOPE_TEMPLATES.finance),
          general: generateDailyPrediction(rashiIndex + 4, date, HOROSCOPE_TEMPLATES.general)
        },
        lucky: getLuckyItems(rashiIndex, date),
        rating: Math.floor(((rashiIndex * 17 + new Date(date).getDay()) % 5) + 1)
      }
    });
  } catch (error) {
    console.error('Horoscope error:', error);
    res.status(500).json({ error: 'Failed to generate horoscope' });
  }
});

// Get list of all rashis
router.get('/rashis', (req, res) => {
  res.json({
    success: true,
    data: RASHIS
  });
});

module.exports = router;
