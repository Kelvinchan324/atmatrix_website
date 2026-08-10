import React, { useState, useEffect } from 'react';
import './ContactUs.css';
import Footer from '../../components/Footer/Footer';
import { FaArrowUp, FaEnvelope, FaLinkedin, FaInstagram, FaYoutube } from 'react-icons/fa';

const Contact = ({ showFooter = true, showScrollTopButton = true }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  // Social media links
  const socialMedia = [
    {
      platform: "Instagram",
      icon: <FaInstagram />,
      url: "https://instagram.com/atmatrixstudio",
      handle: "@atmatrixstudio",
      description: "Follow our lastest projects and updates"
    },
    {
      platform: "LinkedIn",
      icon: <FaLinkedin />,
      url: "https://linkedin.com/company/109608377/",
      handle: "ATMatrix",
      description: "Connect for professional collaborations"
    },
    {
      platform: "YouTube",
      icon: <FaYoutube />,
      url: "https://youtube.com/@ATMatrix-i8q",
      handle: "@ATMatrix-i8q",
      description: "Watch our project demos"
    }
  ];

  // Show scroll-to-top button when scrolling down
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="contact-page">
      {/* Social Media Section */}
      <section className="social-media-section" data-section-title="Contact A.T.Matrix">
        <div className="container">
          <div className="section-header">
            <h1>Contact A.T.Matrix</h1>
            <p>Follow our journey and reach out through your preferred platform</p>
          </div>
          
          <div className="social-platforms-grid">
            {socialMedia.map((platform, index) => (
              <div 
                key={platform.platform}
                className="social-platform-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="platform-icon">
                  {platform.icon}
                </div>
                <h3>{platform.platform}</h3>
                <p className="platform-handle">{platform.handle}</p>
                <p className="platform-description">{platform.description}</p>
                <a 
                  href={platform.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`platform-btn ${platform.platform.toLowerCase()}`}
                >
                  Connect on {platform.platform}
                </a>
              </div>
            ))}
          </div>

          {/* Quick Action*/}
          <div className="quick-actions">
            <div className="action-card">
              <div className="action-icon instagram">
                <FaInstagram />
              </div>
              <h4>Message us directly on Instagram</h4>
              <p>Perfect for quick questions and project updates</p>
            </div>
            
            <div className="action-card">
              <div className="action-icon email">
                <FaEnvelope />
              </div>
              <h4>Email us directly to "<span className="email-address">steam@atmatrix-studio.com</span>" </h4>
              <p>Ideal for detailed project discussions and quotes</p>
            </div>
          </div>
        </div>
      </section>
      {showFooter && <Footer />}


      {/* Scroll to Top Button */}
      {showScrollTopButton && showScrollTop && (
        <button 
          className="scroll-to-top"
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          <FaArrowUp />
        </button>
      )}

      
    </div>

  );
};

export default Contact;
