// Kundali Matching (Gun Milan) Calculations
const { NAKSHATRAS, getNakshatra } = require('./astroCalculations');

// Varna (Caste) - 1 point max
const VARNA_ORDER = ['Brahmin', 'Kshatriya', 'Vaishya', 'Shudra'];
const NAKSHATRA_VARNA = {
  'Ashwini': 'Vaishya', 'Bharani': 'Shudra', 'Krittika': 'Brahmin', 'Rohini': 'Shudra',
  'Mrigashira': 'Vaishya', 'Ardra': 'Shudra', 'Punarvasu': 'Vaishya', 'Pushya': 'Kshatriya',
  'Ashlesha': 'Shudra', 'Magha': 'Shudra', 'Purva Phalguni': 'Brahmin', 'Uttara Phalguni': 'Kshatriya',
  'Hasta': 'Vaishya', 'Chitra': 'Vaishya', 'Swati': 'Shudra', 'Vishakha': 'Brahmin',
  'Anuradha': 'Shudra', 'Jyeshtha': 'Vaishya', 'Mula': 'Shudra', 'Purva Ashadha': 'Brahmin',
  'Uttara Ashadha': 'Kshatriya', 'Shravana': 'Shudra', 'Dhanishtha': 'Vaishya',
  'Shatabhisha': 'Shudra', 'Purva Bhadrapada': 'Brahmin', 'Uttara Bhadrapada': 'Kshatriya', 'Revati': 'Shudra'
};

// Vashya (Dominance) - 2 points max
const NAKSHATRA_VASHYA = {
  'Ashwini': 'Chatushpada', 'Bharani': 'Manushya', 'Krittika': 'Chatushpada', 'Rohini': 'Chatushpada',
  'Mrigashira': 'Chatushpada', 'Ardra': 'Manushya', 'Punarvasu': 'Manushya', 'Pushya': 'Chatushpada',
  'Ashlesha': 'Keet', 'Magha': 'Chatushpada', 'Purva Phalguni': 'Manushya', 'Uttara Phalguni': 'Manushya',
  'Hasta': 'Manushya', 'Chitra': 'Vanchar', 'Swati': 'Manushya', 'Vishakha': 'Vanchar',
  'Anuradha': 'Manushya', 'Jyeshtha': 'Keet', 'Mula': 'Chatushpada', 'Purva Ashadha': 'Manushya',
  'Uttara Ashadha': 'Manushya', 'Shravana': 'Chatushpada', 'Dhanishtha': 'Vanchar',
  'Shatabhisha': 'Jalchar', 'Purva Bhadrapada': 'Manushya', 'Uttara Bhadrapada': 'Manushya', 'Revati': 'Jalchar'
};

// Tara (Star) - 3 points max
function calculateTara(boyNakshatraIndex, girlNakshatraIndex) {
  const diff = (boyNakshatraIndex - girlNakshatraIndex + 27) % 27;
  const tara = (diff % 9) + 1;
  const auspicious = [1, 2, 4, 6, 8, 9].includes(tara);
  return { tara, auspicious, points: auspicious ? 3 : 0 };
}

// Yoni (Animal compatibility) - 4 points max
const NAKSHATRA_YONI = {
  'Ashwini': 'Horse', 'Bharani': 'Elephant', 'Krittika': 'Goat', 'Rohini': 'Serpent',
  'Mrigashira': 'Serpent', 'Ardra': 'Dog', 'Punarvasu': 'Cat', 'Pushya': 'Goat',
  'Ashlesha': 'Cat', 'Magha': 'Rat', 'Purva Phalguni': 'Rat', 'Uttara Phalguni': 'Cow',
  'Hasta': 'Buffalo', 'Chitra': 'Tiger', 'Swati': 'Buffalo', 'Vishakha': 'Tiger',
  'Anuradha': 'Deer', 'Jyeshtha': 'Deer', 'Mula': 'Dog', 'Purva Ashadha': 'Monkey',
  'Uttara Ashadha': 'Mongoose', 'Shravana': 'Monkey', 'Dhanishtha': 'Lion',
  'Shatabhisha': 'Horse', 'Purva Bhadrapada': 'Lion', 'Uttara Bhadrapada': 'Cow', 'Revati': 'Elephant'
};

const YONI_ENEMIES = {
  'Horse': 'Buffalo', 'Elephant': 'Lion', 'Goat': 'Monkey', 'Serpent': 'Mongoose',
  'Dog': 'Deer', 'Cat': 'Rat', 'Cow': 'Tiger', 'Buffalo': 'Horse',
  'Rat': 'Cat', 'Tiger': 'Cow', 'Deer': 'Dog', 'Monkey': 'Goat',
  'Mongoose': 'Serpent', 'Lion': 'Elephant'
};

// Graha Maitri (Planetary friendship) - 5 points max
const NAKSHATRA_LORD = {
  'Ashwini': 'Ketu', 'Bharani': 'Venus', 'Krittika': 'Sun', 'Rohini': 'Moon',
  'Mrigashira': 'Mars', 'Ardra': 'Rahu', 'Punarvasu': 'Jupiter', 'Pushya': 'Saturn',
  'Ashlesha': 'Mercury', 'Magha': 'Ketu', 'Purva Phalguni': 'Venus', 'Uttara Phalguni': 'Sun',
  'Hasta': 'Moon', 'Chitra': 'Mars', 'Swati': 'Rahu', 'Vishakha': 'Jupiter',
  'Anuradha': 'Saturn', 'Jyeshtha': 'Mercury', 'Mula': 'Ketu', 'Purva Ashadha': 'Venus',
  'Uttara Ashadha': 'Sun', 'Shravana': 'Moon', 'Dhanishtha': 'Mars',
  'Shatabhisha': 'Rahu', 'Purva Bhadrapada': 'Jupiter', 'Uttara Bhadrapada': 'Saturn', 'Revati': 'Mercury'
};

const PLANETARY_FRIENDSHIP = {
  'Sun': { friends: ['Moon', 'Mars', 'Jupiter'], neutral: ['Mercury'], enemies: ['Venus', 'Saturn', 'Rahu', 'Ketu'] },
  'Moon': { friends: ['Sun', 'Mercury'], neutral: ['Mars', 'Jupiter', 'Venus', 'Saturn'], enemies: ['Rahu', 'Ketu'] },
  'Mars': { friends: ['Sun', 'Moon', 'Jupiter'], neutral: ['Venus', 'Saturn'], enemies: ['Mercury', 'Rahu', 'Ketu'] },
  'Mercury': { friends: ['Sun', 'Venus'], neutral: ['Mars', 'Jupiter', 'Saturn'], enemies: ['Moon', 'Rahu', 'Ketu'] },
  'Jupiter': { friends: ['Sun', 'Moon', 'Mars'], neutral: ['Saturn'], enemies: ['Mercury', 'Venus', 'Rahu', 'Ketu'] },
  'Venus': { friends: ['Mercury', 'Saturn'], neutral: ['Mars', 'Jupiter'], enemies: ['Sun', 'Moon', 'Rahu', 'Ketu'] },
  'Saturn': { friends: ['Mercury', 'Venus'], neutral: ['Jupiter'], enemies: ['Sun', 'Moon', 'Mars', 'Rahu', 'Ketu'] },
  'Rahu': { friends: ['Mercury', 'Venus', 'Saturn'], neutral: ['Jupiter'], enemies: ['Sun', 'Moon', 'Mars', 'Ketu'] },
  'Ketu': { friends: ['Mercury', 'Venus', 'Saturn'], neutral: ['Jupiter'], enemies: ['Sun', 'Moon', 'Mars', 'Rahu'] }
};

// Gana (Temperament) - 6 points max
const NAKSHATRA_GANA = {
  'Ashwini': 'Deva', 'Bharani': 'Manushya', 'Krittika': 'Rakshasa', 'Rohini': 'Manushya',
  'Mrigashira': 'Deva', 'Ardra': 'Manushya', 'Punarvasu': 'Deva', 'Pushya': 'Deva',
  'Ashlesha': 'Rakshasa', 'Magha': 'Rakshasa', 'Purva Phalguni': 'Manushya', 'Uttara Phalguni': 'Manushya',
  'Hasta': 'Deva', 'Chitra': 'Rakshasa', 'Swati': 'Deva', 'Vishakha': 'Rakshasa',
  'Anuradha': 'Deva', 'Jyeshtha': 'Rakshasa', 'Mula': 'Rakshasa', 'Purva Ashadha': 'Manushya',
  'Uttara Ashadha': 'Manushya', 'Shravana': 'Deva', 'Dhanishtha': 'Rakshasa',
  'Shatabhisha': 'Rakshasa', 'Purva Bhadrapada': 'Manushya', 'Uttara Bhadrapada': 'Manushya', 'Revati': 'Deva'
};

// Bhakut (Moon sign compatibility) - 7 points max
function calculateBhakut(boyRashiIndex, girlRashiIndex) {
  const diff = Math.abs(boyRashiIndex - girlRashiIndex);
  const ratio = Math.min(diff, 12 - diff) + 1;
  // Inauspicious: 2/12, 5/9, 6/8
  const inauspicious = [2, 5, 6].includes(ratio);
  return { ratio: `${ratio}/${13 - ratio}`, auspicious: !inauspicious, points: inauspicious ? 0 : 7 };
}

// Nadi (Health/Genes) - 8 points max
const NAKSHATRA_NADI = {
  'Ashwini': 'Vata', 'Bharani': 'Pitta', 'Krittika': 'Kapha', 'Rohini': 'Vata',
  'Mrigashira': 'Pitta', 'Ardra': 'Kapha', 'Punarvasu': 'Vata', 'Pushya': 'Pitta',
  'Ashlesha': 'Kapha', 'Magha': 'Vata', 'Purva Phalguni': 'Pitta', 'Uttara Phalguni': 'Kapha',
  'Hasta': 'Vata', 'Chitra': 'Pitta', 'Swati': 'Kapha', 'Vishakha': 'Vata',
  'Anuradha': 'Pitta', 'Jyeshtha': 'Kapha', 'Mula': 'Vata', 'Purva Ashadha': 'Pitta',
  'Uttara Ashadha': 'Kapha', 'Shravana': 'Vata', 'Dhanishtha': 'Pitta',
  'Shatabhisha': 'Kapha', 'Purva Bhadrapada': 'Vata', 'Uttara Bhadrapada': 'Pitta', 'Revati': 'Kapha'
};

// Main Gun Milan function
function calculateGunMilan(boyMoonLong, girlMoonLong, boyRashiIndex, girlRashiIndex) {
  const boyNakshatra = getNakshatra(boyMoonLong);
  const girlNakshatra = getNakshatra(girlMoonLong);

  const boyNakshatraName = boyNakshatra.name;
  const girlNakshatraName = girlNakshatra.name;

  const boyNakshatraIndex = NAKSHATRAS.findIndex(n => n.name === boyNakshatraName);
  const girlNakshatraIndex = NAKSHATRAS.findIndex(n => n.name === girlNakshatraName);

  const results = {
    boy: { nakshatra: boyNakshatraName, rashi: boyRashiIndex },
    girl: { nakshatra: girlNakshatraName, rashi: girlRashiIndex },
    gunas: {}
  };

  // 1. Varna (1 point)
  const boyVarna = NAKSHATRA_VARNA[boyNakshatraName] || 'Shudra';
  const girlVarna = NAKSHATRA_VARNA[girlNakshatraName] || 'Shudra';
  const boyVarnaIndex = VARNA_ORDER.indexOf(boyVarna);
  const girlVarnaIndex = VARNA_ORDER.indexOf(girlVarna);
  const varnaPoints = boyVarnaIndex <= girlVarnaIndex ? 1 : 0;
  results.gunas.varna = { boy: boyVarna, girl: girlVarna, points: varnaPoints, max: 1 };

  // 2. Vashya (2 points)
  const boyVashya = NAKSHATRA_VASHYA[boyNakshatraName] || 'Manushya';
  const girlVashya = NAKSHATRA_VASHYA[girlNakshatraName] || 'Manushya';
  let vashyaPoints = 0;
  if (boyVashya === girlVashya) vashyaPoints = 2;
  else if (boyVashya === 'Manushya' || girlVashya === 'Manushya') vashyaPoints = 1;
  results.gunas.vashya = { boy: boyVashya, girl: girlVashya, points: vashyaPoints, max: 2 };

  // 3. Tara (3 points)
  const tara = calculateTara(boyNakshatraIndex, girlNakshatraIndex);
  results.gunas.tara = { ...tara, max: 3 };

  // 4. Yoni (4 points)
  const boyYoni = NAKSHATRA_YONI[boyNakshatraName] || 'Horse';
  const girlYoni = NAKSHATRA_YONI[girlNakshatraName] || 'Horse';
  let yoniPoints = 0;
  if (boyYoni === girlYoni) yoniPoints = 4;
  else if (YONI_ENEMIES[boyYoni] === girlYoni) yoniPoints = 0;
  else yoniPoints = 2;
  results.gunas.yoni = { boy: boyYoni, girl: girlYoni, points: yoniPoints, max: 4 };

  // 5. Graha Maitri (5 points)
  const boyLord = NAKSHATRA_LORD[boyNakshatraName] || 'Sun';
  const girlLord = NAKSHATRA_LORD[girlNakshatraName] || 'Sun';
  let maitriPoints = 0;
  if (boyLord === girlLord) maitriPoints = 5;
  else if (PLANETARY_FRIENDSHIP[boyLord]?.friends?.includes(girlLord)) maitriPoints = 5;
  else if (PLANETARY_FRIENDSHIP[boyLord]?.neutral?.includes(girlLord)) maitriPoints = 3;
  else maitriPoints = 0;
  results.gunas.grahaMaitri = { boyLord, girlLord, points: maitriPoints, max: 5 };

  // 6. Gana (6 points)
  const boyGana = NAKSHATRA_GANA[boyNakshatraName] || 'Manushya';
  const girlGana = NAKSHATRA_GANA[girlNakshatraName] || 'Manushya';
  let ganaPoints = 0;
  if (boyGana === girlGana) ganaPoints = 6;
  else if (boyGana === 'Deva' && girlGana === 'Manushya') ganaPoints = 5;
  else if (boyGana === 'Manushya' && girlGana === 'Deva') ganaPoints = 5;
  else if (boyGana === 'Rakshasa' || girlGana === 'Rakshasa') ganaPoints = 0;
  else ganaPoints = 3;
  results.gunas.gana = { boy: boyGana, girl: girlGana, points: ganaPoints, max: 6 };

  // 7. Bhakut (7 points)
  const bhakut = calculateBhakut(boyRashiIndex, girlRashiIndex);
  results.gunas.bhakut = { ...bhakut, max: 7 };

  // 8. Nadi (8 points)
  const boyNadi = NAKSHATRA_NADI[boyNakshatraName] || 'Vata';
  const girlNadi = NAKSHATRA_NADI[girlNakshatraName] || 'Vata';
  const nadiPoints = boyNadi !== girlNadi ? 8 : 0;
  results.gunas.nadi = { boy: boyNadi, girl: girlNadi, points: nadiPoints, max: 8 };

  // Calculate total
  const totalPoints = varnaPoints + vashyaPoints + tara.points + yoniPoints +
                      maitriPoints + ganaPoints + bhakut.points + nadiPoints;
  const maxPoints = 36;

  let compatibility;
  if (totalPoints >= 28) compatibility = 'Excellent';
  else if (totalPoints >= 21) compatibility = 'Good';
  else if (totalPoints >= 18) compatibility = 'Average';
  else compatibility = 'Below Average';

  results.total = { points: totalPoints, max: maxPoints, percentage: ((totalPoints / maxPoints) * 100).toFixed(1), compatibility };

  return results;
}

module.exports = {
  calculateGunMilan
};
