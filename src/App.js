import React from 'react';
import { BrowserRouter, HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';


import Home from './components/Home/Home';
import SteamCourses from './pages/SteamCourses/SteamCourses';
import Service from './pages/Services/Services';
import RnD from './pages/RnD/RnD';
import ContactAbout from './pages/ContactAbout/ContactAbout';
import News from './pages/News/News';
import Admin from './pages/Admin/Admin';
import Header from './components/Header/Header';
import SEO from './components/SEO/SEO';
import PageSectionNav from './components/PageSectionNav/PageSectionNav';
import useScrollToTop from './useScrollToTop';

function App() {
  useScrollToTop();
  const Router = window.location.hostname.endsWith('github.io')
    ? HashRouter
    : BrowserRouter;

  return (
    <Router>
      <SEO />
      <div className="App">
        <Header />
        <PageSectionNav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/steam-courses" element={<SteamCourses />} />
          <Route path="/services" element={<Service />} /> 
          <Route path="/rnd" element={<RnD />} />
          <Route path="/contact-us" element={<ContactAbout />} />
          <Route path="/about-us" element={<Navigate to="/contact-us" replace />} />
          <Route path="/news" element={<News />} />
          {process.env.REACT_APP_LOCAL_ADMIN === 'true' && <Route path="/admin" element={<Admin />} />}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
