import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import { FaLinkedin, FaInstagram, FaYoutube, FaMapMarkerAlt, FaEnvelope, FaRocket, FaRobot, FaFlask } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      {/* First Line */}
      <div className="footer-line footer-line-1">
        <div className="container">
          <div className="footer-line-content">
            {/* Company Info - Left */}
            <div className="footer-section company-info">
              <div className="footer-logo">
                <img src="./assets/logo.png" alt="A.T.Matrix Logo" className="footer-logo-image" />
              </div>
              <p className="company-description">
                Pioneering the future of STEAM education through cutting-edge robotics and innovative technology solutions.
              </p>
              <div className="social-links">
                <a href="https://www.linkedin.com/company/atmatrix-stu/" target="_blank" rel="noopener noreferrer" className="social-link">
                  <FaLinkedin className="social-icon" />
                  <span className="social-text">LinkedIn</span>
                </a>
                <a href="https://www.instagram.com/atmatrixstudio/" target="_blank" rel="noopener noreferrer" className="social-link">
                  <FaInstagram className="social-icon" />
                  <span className="social-text">Instagram</span>
                </a>
                <a href="https://www.youtube.com/@ATMatrix-i8q" target="_blank" rel="noopener noreferrer" className="social-link">
                  <FaYoutube className="social-icon" />
                  <span className="social-text">YouTube</span>
                </a>
              </div>
            </div>

            {/* Contact Info - Center */}
            <div className="footer-section contact-info">
              <h4 className="section-title">Contact Info</h4>
              <div className="contact-items">
                <div className="contact-item">
                  <FaEnvelope className="contact-icon" />
                  <span>steam@atmatrix-studio.com</span>
                </div>
                <div className="contact-item">
                  <FaMapMarkerAlt className="contact-icon" />
                  <span>Unit 1701, 17/F, Prosper Commercial Building, No. 9 Yin Chong Street, Mong Kok, Kowloon, Hong Kong</span>
                </div>
                <div className="contact-item">
                  <FaMapMarkerAlt className="contact-icon" />
                  <span>Room 18, 10/F, Block A, Wah Tat Industrial Centre, 8, Wah Sing Street, Kwai Chung, NT</span>
                </div>
              </div>
            </div>

            {/* Navigation - Right */}
            <div className="footer-section navigation">
              <h4 className="section-title">Quick Navigation</h4>
              <div className="nav-links">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/steam-courses" className="nav-link">Courses</Link>
                <Link to="/services" className="nav-link">Services</Link>
                <Link to="/rnd" className="nav-link">R&D</Link>
                <Link to="/about-us" className="nav-link">About Us</Link>
                <Link to="/contact-us" className="nav-link">Contact Us</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Second Line */}
<div className="footer-line footer-line-2">
  <div className="container">
    <div className="footer-line-content">
      {/* STEAM Courses */}
      <div className="footer-section steam-courses">
        <div className="section-header">
          <FaRocket className="section-icon" />
          <h4 className="section-title">STEAM Courses</h4>
        </div>
        <div className="course-links">
          {/* AI & Programming */}
          <Link to="/steam-courses#ai-programming" className="course-link">Basic AI Course</Link>
          <Link to="/steam-courses#ai-programming" className="course-link">Intermediate AI Course</Link>
          <Link to="/steam-courses#ai-programming" className="course-link">Python Programming Fundamentals</Link>
          
          {/* Robotics & Autonomous Systems */}
          <Link to="/steam-courses#robotics-autonomous" className="course-link">Robotic Dog Course</Link>
          <Link to="/steam-courses#robotics-autonomous" className="course-link">Robotics & Automation Engineering</Link>
          <Link to="/steam-courses#robotics-autonomous" className="course-link">DIY Satellite Technology</Link>
          
          {/* IoT & Embedded Hardware */}
          <Link to="/steam-courses#iot-embedded" className="course-link">IoT with Raspberry Pi & Sensor Integration</Link>
          <Link to="/steam-courses#iot-embedded" className="course-link">AI Computer Vision on Raspberry Pi</Link>
          <Link to="/steam-courses#iot-embedded" className="course-link">Electronics & Circuit Design</Link>
          
          {/* 3D Printing & Digital Fabrication */}
          <Link to="/steam-courses#3d-printing" className="course-link">3D Printing Pen Artistry</Link>
          <Link to="/steam-courses#3d-printing" className="course-link">3D Printing Fundamentals</Link>
          <Link to="/steam-courses#3d-printing" className="course-link">3D CAD Modeling Mastery</Link>
        </div>
      </div>

      {/* Services */}
      <div className="footer-section services">
        <div className="section-header">
          <FaRobot className="section-icon" />
          <h4 className="section-title">Our Services</h4>
        </div>
        <div className="service-links">
          <Link to="/services#go2-rental" className="service-link">Unitree GO2 Robotic Dog Rental</Link>
          <Link to="/services#steam-camps" className="service-link">STEAM Camps & Events</Link>
          <Link to="/services#3d-printing" className="service-link">3D Printing Service</Link>
          <Link to="/services#laser-engraving" className="service-link">Laser Engraving & Cutting</Link>
          <Link to="/services#cnc-machining" className="service-link">CNC Machining</Link>
          <Link to="/services#robotic-prototyping" className="service-link">Robotic Prototyping</Link>
        </div>
      </div>
    
  

            {/* R&D */}
            <div className="footer-section research">
              <div className="section-header">
                <FaFlask className="section-icon" />
                <h4 className="section-title">Research & Development</h4>
              </div>
              <div className="research-links">
                <Link to="/rnd#aerial-ground-robot" className="research-link">Aerial-Ground Integrated Robot</Link>
                <Link to="/rnd#robotic-arm" className="research-link">Advanced Robotic Arm Systems</Link>
                <Link to="/rnd#nano-satellite" className="research-link">Nano-Satellite Technology</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} A.T.Matrix. Pioneering STEAM Education & Robotic Innovation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
