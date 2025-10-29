import React from 'react';
import './Footer.css';
import { FaLinkedin, FaInstagram, FaYoutube, FaMapMarkerAlt, FaPhone, FaEnvelope, FaRocket, FaRobot, FaFlask } from 'react-icons/fa';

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
                <img src="/assets/logo.png" alt="A.T.Matrix Logo" className="footer-logo-image" />
              </div>
              <p className="company-description">
                Pioneering the future of STEAM education through cutting-edge robotics and innovative technology solutions.
              </p>
              <div className="social-links">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
                  <FaLinkedin className="social-icon" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
                  <FaInstagram className="social-icon" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-link">
                  <FaYoutube className="social-icon" />
                </a>
              </div>
            </div>

            {/* Contact Info - Center */}
            <div className="footer-section contact-info">
              <h4 className="section-title">Contact Info</h4>
              <div className="contact-items">
                <div className="contact-item">
                  <FaEnvelope className="contact-icon" />
                  <span>atmatrixstudio@gmail.com</span>
                </div>
                <div className="contact-item">
                  <FaPhone className="contact-icon" />
                  <span>+852 5545-6324</span>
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
                <a href="/" className="nav-link">Home</a>
                <a href='/steam' className="nav-link">Courses</a>
                <a href='/products' className="nav-link">Products</a>
                <a href='/rnd' className="nav-link">R&D</a>
                <a href="/about" className="nav-link">About Us</a>
                <a href="/contact" className="nav-link">Contact Us</a>
                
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
                <a href="#3d-printing" className="course-link">3D Printing</a>
                <a href="#diy-satellite" className="course-link">DIY Satellite</a>
                <a href="#robotics-basics" className="course-link">Robotics Basics</a>
                <a href="#ai-ml" className="course-link">AI & Machine Learning</a>
              </div>
            </div>

            {/* Products */}
            <div className="footer-section products">
              <div className="section-header">
                <FaRobot className="section-icon" />
                <h4 className="section-title">Products</h4>
              </div>
              <div className="product-links">
                <a href="#aerial-ground-robotic" className="product-link">Aerial-Ground Robotic System</a>
                <a href="#drone-docking" className="product-link">Drone Docking Station</a>
                <a href="#edu-kits" className="product-link">Educational Kits</a>
                <a href="#custom-solutions" className="product-link">Custom Solutions</a>
              </div>
            </div>

            {/* R&D */}
            <div className="footer-section research">
              <div className="section-header">
                <FaFlask className="section-icon" />
                <h4 className="section-title">Research & Development</h4>
              </div>
              <div className="research-links">
                <a href="#autonomous-drones" className="research-link">Autonomous Drone Systems</a>
                <a href="#educational-robotics" className="research-link">Educational Robotics</a>
                <a href="#satellite-tech" className="research-link">Satellite Technology</a>
                <a href="#ai-research" className="research-link">AI Research</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; 2025 A.T.Matrix. Pioneering STEAM Education & Robotic Innovation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;