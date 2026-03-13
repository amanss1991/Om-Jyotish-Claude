import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Kundali from './pages/Kundali';
import Horoscope from './pages/Horoscope';
import Matching from './pages/Matching';
import Panchang from './pages/Panchang';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/kundali" element={<Kundali />} />
            <Route path="/horoscope" element={<Horoscope />} />
            <Route path="/matching" element={<Matching />} />
            <Route path="/panchang" element={<Panchang />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
