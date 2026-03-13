import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  const features = [
    {
      path: '/kundali',
      title: 'Kundali',
      subtitle: 'Birth Chart',
      description: 'Generate your Vedic birth chart based on date, time and place of birth.',
      icon: 'chart'
    },
    {
      path: '/horoscope',
      title: 'Rashifal',
      subtitle: 'Daily Horoscope',
      description: 'Get daily predictions for all 12 zodiac signs.',
      icon: 'stars'
    },
    {
      path: '/matching',
      title: 'Gun Milan',
      subtitle: 'Compatibility',
      description: 'Calculate marriage compatibility with Ashtakoot matching.',
      icon: 'heart'
    },
    {
      path: '/panchang',
      title: 'Panchang',
      subtitle: 'Hindu Calendar',
      description: 'View tithi, nakshatra, yoga, karana and auspicious timings.',
      icon: 'calendar'
    }
  ];

  return (
    <div className="home">
      <div className="hero">
        <h1 className="hero-title">Jyotish</h1>
        <p className="hero-subtitle">Vedic Astrology</p>
        <p className="hero-description">
          Discover the ancient wisdom of Indian astrology. Get insights into your
          life path, relationships, and future through Vedic astrological analysis.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature) => (
          <Link to={feature.path} key={feature.path} className="feature-card">
            <div className="feature-icon">{feature.icon === 'chart' ? '&#9737;' : feature.icon === 'stars' ? '&#9734;' : feature.icon === 'heart' ? '&#9829;' : '&#9788;'}</div>
            <h2 className="feature-title">{feature.title}</h2>
            <p className="feature-subtitle">{feature.subtitle}</p>
            <p className="feature-description">{feature.description}</p>
          </Link>
        ))}
      </div>

      <div className="info-section">
        <h2>About Vedic Astrology</h2>
        <p>
          Jyotish, also known as Vedic Astrology or Hindu Astrology, is an ancient
          Indian system of astrology that dates back thousands of years. It is based
          on the sidereal zodiac and uses the positions of planets at the time of
          birth to create a birth chart (Kundali) that reveals insights about one's
          life journey, personality, relationships, career, and spiritual growth.
        </p>
      </div>
    </div>
  );
}

export default Home;
