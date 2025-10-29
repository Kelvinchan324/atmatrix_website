import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import { FaLinkedin, FaInstagram, FaYoutube, FaGlobe, FaChevronDown } from 'react-icons/fa';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSteamOpen, setIsSteamOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isRdOpen, setIsRdOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      {/* Left: Clickable Logo */}
      <div className="logo-section">
        <Link to="/" className="logo-link">
          <img src="/assets/logo.png" alt="A.T.Matrix Logo" className="logo-image" />
        </Link>
      </div>

      {/* Center: Navigation */}
      <nav className="nav-center">
        <Link to="/">Home</Link>
        
        {/* STEAM Courses Dropdown */}
        <div 
          className="dropdown-container"
          onMouseEnter={() => setIsSteamOpen(true)}
          onMouseLeave={() => setIsSteamOpen(false)}
        >
          <Link to="/steam-courses" className="dropdown-btn">
            STEAM Courses <FaChevronDown className="dropdown-arrow" />
          </Link>
          {isSteamOpen && (
            <div className="dropdown-menu">
              <Link to="/steam-courses" className="dropdown-item">All Courses</Link>
              <Link to="/steam-courses#3d-printing" className="dropdown-item">3D Printing</Link>
              <Link to="/steam-courses#diy-satellite" className="dropdown-item">DIY Satellite</Link>
              <Link to="/steam-courses#robotics" className="dropdown-item">Robotics & Automation</Link>
              <Link to="/steam-courses#drone-technology" className="dropdown-item">Drone Technology</Link>
              <Link to="/steam-courses#ai-ml" className="dropdown-item">AI & ML</Link>
              <Link to="/steam-courses#iot" className="dropdown-item">IoT Systems</Link>
            </div>
          )}
        </div>

        {/* Services Dropdown */}
        <div 
          className="dropdown-container"
          onMouseEnter={() => setIsServicesOpen(true)}
          onMouseLeave={() => setIsServicesOpen(false)}
        >
          <Link to="/services" className="dropdown-btn">
            Services <FaChevronDown className="dropdown-arrow" />
          </Link>
          {isServicesOpen && (
            <div className="dropdown-menu">
              <Link to="/services" className="dropdown-item">All Services</Link>
              <Link to="/services#3d-printing" className="dropdown-item">3D Printing</Link>
              <Link to="/services#cnc-machining" className="dropdown-item">CNC Machining</Link>
            </div>
          )}
        </div>

        {/* R&D Dropdown */}
        <div 
          className="dropdown-container"
          onMouseEnter={() => setIsRdOpen(true)}
          onMouseLeave={() => setIsRdOpen(false)}
        >
          <Link to="/rnd" className="dropdown-btn">
            R&D <FaChevronDown className="dropdown-arrow" />
          </Link>
          {isRdOpen && (
            <div className="dropdown-menu">
              <Link to="/rnd" className="dropdown-item">All R&D Projects</Link>
              <Link to="/rnd#drone-docking" className="dropdown-item">Drone Docking</Link>
            </div>
          )}
        </div>

        <Link to="/about-us">About Us</Link>
        <Link to="/contact-us">Contact Us</Link>
      </nav>

      {/* Right: Social Media + Language Selector */}
      <div className="header-right">
        {/* Social Media Icons */}
        <div className="social-media">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="social-icon" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="social-icon" />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
            <FaYoutube className="social-icon" />
          </a>
        </div>

        {/* Language Selector */}
        <div className="language-selector">
          <FaGlobe className="language-icon" />
          <select className="language-dropdown">
            <option value="en">ENG</option>
            <option value="zh">中文</option>
          </select>
        </div>
      </div>
    </header>
  );
};

export default Header;