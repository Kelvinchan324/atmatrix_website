import React from 'react';
import { BrowserRouter, HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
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
import Chatbot from './components/Chatbot/Chatbot';
import useScrollToTop from './useScrollToTop';
import { LanguageProvider } from './context/LanguageContext';

function SiteShell() {
  useScrollToTop();
  const location = useLocation();
  const localAdmin = process.env.REACT_APP_LOCAL_ADMIN === 'true';
  const adminPage = localAdmin && location.pathname === '/admin';

  return (
    <div className="App">
      {!adminPage && <Header />}
      {!adminPage && <PageSectionNav />}
      {!adminPage && <Chatbot />}
      <Routes>
        <Route path="/" element={localAdmin ? <Navigate to="/admin" replace /> : <Home />} />
        <Route path="/steam-courses" element={<SteamCourses />} />
        <Route path="/services" element={<Service />} />
        <Route path="/rnd" element={<RnD />} />
        <Route path="/contact-us" element={<ContactAbout />} />
        <Route path="/about-us" element={<Navigate to="/contact-us" replace />} />
        <Route path="/news" element={<News />} />
        {localAdmin && <Route path="/admin" element={<Admin />} />}
        <Route path="*" element={<Navigate to={localAdmin ? '/admin' : '/'} replace />} />
      </Routes>
    </div>
  );
}

function App() {
  const Router = window.location.hostname.endsWith('github.io')
    ? HashRouter
    : BrowserRouter;

  return (
    <Router>
      <LanguageProvider>
        <SEO />
        <SiteShell />
      </LanguageProvider>
    </Router>
  );
}

export default App;
