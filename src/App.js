import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Home from './components/Home/Home';
import SteamCourses from './pages/SteamCourses/SteamCourses';
import Service from './pages/Services/Services';
import RnD from './pages/RnD/RnD';
import AboutUs from './pages/AboutUs/AboutUs';
import ContactUs from './pages/ContactUs/ContactUs';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer'

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/steam-courses" element={<SteamCourses />} />
          <Route path="/services" element={<Service />} /> 
          <Route path="/rnd" element={<RnD />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;