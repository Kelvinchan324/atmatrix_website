import React, { useEffect, useState } from 'react';
import './ContactUs.css';
import Footer from '../../components/Footer/Footer';
import { FaArrowUp, FaEnvelope, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';

const Contact = ({ showFooter = true, showScrollTopButton = true }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { isZh, localize } = useLanguage();
  const copy = localize(isZh ? {
    section: '聯絡 A.T.Matrix',
    heading: '聯絡 A.T.Matrix',
    instagram: '關注我們的最新項目和動態',
    linkedin: '與我們聯繫，探索專業合作機會',
    youtube: '觀看我們的項目示範',
    connect: '前往',
    instagramAction: '直接透過 Instagram 聯絡我們',
    instagramHint: '適合快速查詢和了解項目動態',
    emailAction: '直接電郵至',
    emailHint: '適合詳細討論項目和索取報價',
    scroll: '返回頁首'
  } : {
    section: 'Contact A.T.Matrix',
    heading: 'Contact A.T.Matrix',
    instagram: 'Follow our latest projects and updates',
    linkedin: 'Connect with us for professional collaborations',
    youtube: 'Watch our project demonstrations',
    connect: 'Connect on',
    instagramAction: 'Message us directly on Instagram',
    instagramHint: 'Perfect for quick questions and project updates',
    emailAction: 'Email us directly at',
    emailHint: 'Ideal for detailed project discussions and quotations',
    scroll: 'Scroll to top'
  });

  const socialMedia = [
    {
      platform: 'Instagram',
      icon: <FaInstagram />,
      url: 'https://instagram.com/atmatrixstudio',
      handle: '@atmatrixstudio',
      description: copy.instagram
    },
    {
      platform: 'LinkedIn',
      icon: <FaLinkedin />,
      url: 'https://linkedin.com/company/109608377/',
      handle: 'ATMatrix',
      description: copy.linkedin
    },
    {
      platform: 'YouTube',
      icon: <FaYoutube />,
      url: 'https://youtube.com/@ATMatrix-i8q',
      handle: '@ATMatrix-i8q',
      description: copy.youtube
    }
  ];

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="contact-page">
      <section className="social-media-section" data-section-title={copy.section}>
        <div className="container">
          <div className="section-header contact-mascot-header"><img src="./assets/assistant/pose-celebrating.png" alt="" aria-hidden="true" /><h1>{copy.heading}</h1></div>

          <div className="social-platforms-grid">
            {socialMedia.map((platform, index) => (
              <div key={platform.platform} className="social-platform-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="platform-icon">{platform.icon}</div>
                <h3>{platform.platform}</h3>
                <p className="platform-handle">{platform.handle}</p>
                <p className="platform-description">{platform.description}</p>
                <a href={platform.url} target="_blank" rel="noopener noreferrer" className={`platform-btn ${platform.platform.toLowerCase()}`}>
                  {copy.connect} {platform.platform}
                </a>
              </div>
            ))}
          </div>

          <div className="quick-actions">
            <div className="action-card">
              <div className="action-icon instagram"><FaInstagram /></div>
              <h4>{copy.instagramAction}</h4>
              <p>{copy.instagramHint}</p>
            </div>
            <div className="action-card">
              <div className="action-icon email"><FaEnvelope /></div>
              <h4>{copy.emailAction} <span className="email-address">steam@atmatrix-studio.com</span></h4>
              <p>{copy.emailHint}</p>
            </div>
          </div>
        </div>
      </section>

      {showFooter && <Footer />}

      {showScrollTopButton && showScrollTop && (
        <button className="scroll-to-top" onClick={scrollToTop} aria-label={copy.scroll}><FaArrowUp /></button>
      )}
    </div>
  );
};

export default Contact;
