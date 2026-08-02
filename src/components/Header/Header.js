import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Header.css';
import { FaLinkedin, FaInstagram, FaYoutube, FaGlobe, FaChevronDown } from 'react-icons/fa';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSteamOpen, setIsSteamOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isRdOpen, setIsRdOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate(); // Add this hook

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

  // Simplified navigation handler
  const handleNavClick = (path, isHashLink = false) => {
    if (isHashLink) {
      // For hash links, let the browser handle them naturally
      return;
    }
    
    // For regular navigation, scroll to top and navigate
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Use React Router's navigate instead of window.location.href
    if (location.pathname !== path) {
      navigate(path);
    }
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      {/* Left: Clickable Logo */}
      <div className="logo-section">
        <Link 
          to="/" 
          className="logo-link"
          onClick={() => handleNavClick('/')}
        >
          <img src="./assets/logo.png" alt="A.T.Matrix Logo" className="logo-image" />
        </Link>
      </div>

      {/* Center: Navigation */}
      <nav className="nav-center">
        <Link 
          to="/" 
          onClick={() => handleNavClick('/')}
        >
          Home
        </Link>
        
       {/* STEAM Courses Dropdown */}
<div 
  className="dropdown-container"
  onMouseEnter={() => setIsSteamOpen(true)}
  onMouseLeave={() => setIsSteamOpen(false)}
>
  <Link 
    to="/steam-courses" 
    className="dropdown-btn"
    onClick={() => handleNavClick('/steam-courses')}
  >
    STEAM Courses <FaChevronDown className="dropdown-arrow" />
  </Link>
  {isSteamOpen && (
    <div className="dropdown-menu">
      {/* AI & Programming */}
      <Link 
        to="/steam-courses#ai-programming" 
        className="dropdown-item"
        onClick={() => handleNavClick('/steam-courses#ai-programming', true)}
      >
        🤖 Basic AI Course
      </Link>
      <Link 
        to="/steam-courses#ai-programming" 
        className="dropdown-item"
        onClick={() => handleNavClick('/steam-courses#ai-programming', true)}
      >
        🧠 Intermediate AI Course
      </Link>
      <Link 
        to="/steam-courses#ai-programming" 
        className="dropdown-item"
        onClick={() => handleNavClick('/steam-courses#ai-programming', true)}
      >
        🐍 Python Programming Fundamentals
      </Link>

      {/* Robotics & Autonomous Systems */}
      <Link 
        to="/steam-courses#robotics-autonomous" 
        className="dropdown-item"
        onClick={() => handleNavClick('/steam-courses#robotics-autonomous', true)}
      >
        🦮 Robotic Dog Course
      </Link>
      <Link 
        to="/steam-courses#robotics-autonomous" 
        className="dropdown-item"
        onClick={() => handleNavClick('/steam-courses#robotics-autonomous', true)}
      >
        ⚙️ Robotics & Automation Engineering
      </Link>
      <Link 
        to="/steam-courses#robotics-autonomous" 
        className="dropdown-item"
        onClick={() => handleNavClick('/steam-courses#robotics-autonomous', true)}
      >
        🛰️ DIY Satellite Technology
      </Link>

      {/* IoT & Embedded Hardware */}
      <Link 
        to="/steam-courses#iot-embedded" 
        className="dropdown-item"
        onClick={() => handleNavClick('/steam-courses#iot-embedded', true)}
      >
        📡 IoT with Raspberry Pi & Sensors
      </Link>
      <Link 
        to="/steam-courses#iot-embedded" 
        className="dropdown-item"
        onClick={() => handleNavClick('/steam-courses#iot-embedded', true)}
      >
        👁️ AI Computer Vision on Raspberry Pi
      </Link>
      <Link 
        to="/steam-courses#iot-embedded" 
        className="dropdown-item"
        onClick={() => handleNavClick('/steam-courses#iot-embedded', true)}
      >
        🔌 Electronics & Circuit Design
      </Link>

      {/* 3D Printing & Digital Fabrication */}
      <Link 
        to="/steam-courses#3d-printing" 
        className="dropdown-item"
        onClick={() => handleNavClick('/steam-courses#3d-printing', true)}
      >
        🖊️ 3D Printing Pen Artistry
      </Link>
      <Link 
        to="/steam-courses#3d-printing" 
        className="dropdown-item"
        onClick={() => handleNavClick('/steam-courses#3d-printing', true)}
      >
        🖨️ 3D Printing Fundamentals
      </Link>
      <Link 
        to="/steam-courses#3d-printing" 
        className="dropdown-item"
        onClick={() => handleNavClick('/steam-courses#3d-printing', true)}
      >
        🎨 3D CAD Modeling Mastery
      </Link>
    </div>
  )}
</div>

{/* Services Dropdown */}
<div 
  className="dropdown-container"
  onMouseEnter={() => setIsServicesOpen(true)}
  onMouseLeave={() => setIsServicesOpen(false)}
>
  <Link 
    to="/services" 
    className="dropdown-btn"
    onClick={() => handleNavClick('/services')}
  >
    Services <FaChevronDown className="dropdown-arrow" />
  </Link>
  {isServicesOpen && (
    <div className="dropdown-menu">
      {/* ID 1 */}
      <Link 
        to="/services#go2-rental" 
        className="dropdown-item"
        onClick={() => handleNavClick('/services#go2-rental', true)}
      >
        🐕 Unitree GO2 Robotic Dog Rental
      </Link>
      
      {/* ID 2 - New STEAM Camps & Events */}
      <Link 
        to="/services#steam-camps" 
        className="dropdown-item"
        onClick={() => handleNavClick('/services#steam-camps', true)}
      >
        🏕️ STEAM Camps & Events
      </Link>

      {/* Rest of the services (original order) */}
      <Link 
        to="/services#3d-printing" 
        className="dropdown-item"
        onClick={() => handleNavClick('/services#3d-printing', true)}
      >
        🖨️ 3D Printing Service
      </Link>
      <Link 
        to="/services#laser-engraving" 
        className="dropdown-item"
        onClick={() => handleNavClick('/services#laser-engraving', true)}
      >
        🔥 Laser Engraving & Cutting
      </Link>
      <Link 
        to="/services#cnc-machining" 
        className="dropdown-item"
        onClick={() => handleNavClick('/services#cnc-machining', true)}
      >
        ⚙️ CNC Machining
      </Link>
      <Link 
        to="/services#robotic-prototyping" 
        className="dropdown-item"
        onClick={() => handleNavClick('/services#robotic-prototyping', true)}
      >
        🤖 Robotic Prototyping
      </Link>
      
    </div>
  )}
</div>

        {/* R&D Dropdown */}
        <div 
          className="dropdown-container"
          onMouseEnter={() => setIsRdOpen(true)}
          onMouseLeave={() => setIsRdOpen(false)}
        >
          <Link 
            to="/rnd" 
            className="dropdown-btn"
            onClick={() => handleNavClick('/rnd')}
          >
            R&D <FaChevronDown className="dropdown-arrow" />
          </Link>
          {isRdOpen && (
            <div className="dropdown-menu">
              <Link 
                to="/rnd#aerial-ground-robot" 
                className="dropdown-item"
                onClick={() => handleNavClick('/rnd#aerial-ground-robot', true)}
              >
                Aerial-Ground Integrated Robot
              </Link>
              <Link 
                to="/rnd#robotic-arm" 
                className="dropdown-item"
                onClick={() => handleNavClick('/rnd#robotic-arm', true)}
              >
                Advanced Robotic Arm System
              </Link>
              <Link 
                to="/rnd#nano-satellite" 
                className="dropdown-item"
                onClick={() => handleNavClick('/rnd#nano-satellite', true)}
              >
                Nano-Satellite Technology
              </Link>
            </div>
          )}
        </div>

        <Link 
          to="/about-us" 
          onClick={() => handleNavClick('/about-us')}
        >
          About Us
        </Link>
        <Link 
          to="/contact-us" 
          onClick={() => handleNavClick('/contact-us')}
        >
          Contact Us
        </Link>
      </nav>

      {/* Right: Social Media + Language Selector */}
      <div className="header-right">
        {/* Social Media Icons */}
        <div className="social-media">
          <a href="https://www.linkedin.com/company/atmatrix-stu/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="social-icon" />
          </a>
          <a href="https://www.instagram.com/atmatrixstudio/" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="social-icon" />
          </a>
          <a href="https://www.youtube.com/@ATMatrix-i8q" target="_blank" rel="noopener noreferrer">
            <FaYoutube className="social-icon" />
          </a>
        </div>

        {/* Language Selector */}
        <div className="language-selector">
          <FaGlobe className="language-icon" />
          <select className="language-dropdown">
            <option value="en">ENG</option>
          </select>
        </div>
      </div>
    </header>
  );
};

export default Header;