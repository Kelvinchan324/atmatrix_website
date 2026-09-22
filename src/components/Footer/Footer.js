import React from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaFlask, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaRobot, FaRocket, FaYoutube } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';
import './Footer.css';

const footerCopy = {
  en: {
    description: 'Pioneering the future of STEAM education through advanced robotics and innovative technology solutions.', contact: 'Contact Info', navigation: 'Quick Navigation',
    addressOne: 'Unit 1701, 17/F, Prosper Commercial Building, No. 9 Yin Chong Street, Mong Kok, Kowloon, Hong Kong', addressTwo: 'Room 18, 10/F, Block A, Wah Tat Industrial Centre, 8 Wah Sing Street, Kwai Chung, New Territories',
    nav: ['Home', 'Courses', 'Services', 'R&D', 'Latest News', 'Contact & About'], courseTitle: 'STEAM Courses', serviceTitle: 'Our Services', rndTitle: 'Research & Development',
    courses: ['STEAM Car Competition Series', 'AI Learning Series', '3D Printing Series', 'Robotics and Space Series'],
    services: ['Unitree GO2 Robotic Dog Rental', 'STEAM Camps & Events', '3D Printing Service', 'Robotic Prototyping'],
    rnd: ['ARGUS Control Platform', 'Aerial-Ground Bimanual Robot', 'AI Companion Robot', 'Supporting Robotics Portfolio'],
    copyright: 'A.T.Matrix Studio Limited. Pioneering STEAM education and robotic innovation. All rights reserved.'
  },
  zh: {
    description: '以先進機械人技術及創新科技方案，開創 STEAM 教育的未來。', contact: '聯絡資料', navigation: '快速導覽',
    addressOne: '香港九龍旺角煙廠街 9 號興發商業大廈 17 樓 1701 室', addressTwo: '香港新界葵涌華星街 8 號華達工業中心 A 座 10 樓 18 室',
    nav: ['首頁', '課程', '服務', '研發項目', '最新消息', '聯絡及關於我們'], courseTitle: 'STEAM 課程', serviceTitle: '我們的服務', rndTitle: '研究與開發',
    courses: ['STEAM 智能車競賽系列', '人工智能學習系列', '3D 打印系列', '機械人與太空科技系列'],
    services: ['Unitree GO2 機械狗租借', 'STEAM 營隊及活動', '3D 打印服務', '機械人原型開發'],
    rnd: ['ARGUS 沉浸式控制平台', '空地雙臂機械人', 'AI 陪伴機械人', '其他機械人研發項目'],
    copyright: 'A.T.Matrix Studio Limited。致力推動 STEAM 教育及機械人創新。版權所有。'
  }
};

const navPaths = ['/', '/steam-courses', '/services', '/rnd', '/news', '/contact-us'];
const trackIds = ['steam-car', 'ai-learning', '3d-printing', 'robotics-space'];
const serviceIds = ['go2-rental', 'steam-camps', '3d-printing', 'robotic-prototyping'];
const rndIds = ['argus-control-platform', 'aerial-ground-bimanual', 'ai-companion-robot', 'supporting-robotics'];

const Footer = () => {
  const { isZh, localize } = useLanguage();
  const copy = localize(isZh ? footerCopy.zh : footerCopy.en);
  return <footer className="footer">
    <div className="footer-line footer-line-1"><div className="container"><div className="footer-line-content">
      <div className="footer-section company-info"><div className="footer-logo"><img src="./assets/logo.png" alt="A.T.Matrix" className="footer-logo-image" /></div><p className="company-description">{copy.description}</p><div className="social-links">
        <a href="https://www.linkedin.com/company/atmatrix-stu/" target="_blank" rel="noopener noreferrer" className="social-link"><FaLinkedin className="social-icon" /><span className="social-text">LinkedIn</span></a>
        <a href="https://www.instagram.com/atmatrixstudio/" target="_blank" rel="noopener noreferrer" className="social-link"><FaInstagram className="social-icon" /><span className="social-text">Instagram</span></a>
        <a href="https://www.youtube.com/@ATMatrix-i8q" target="_blank" rel="noopener noreferrer" className="social-link"><FaYoutube className="social-icon" /><span className="social-text">YouTube</span></a>
      </div></div>
      <div className="footer-section contact-info"><h4 className="section-title">{copy.contact}</h4><div className="contact-items"><div className="contact-item"><FaEnvelope className="contact-icon" /><span>steam@atmatrix-studio.com</span></div><div className="contact-item"><FaMapMarkerAlt className="contact-icon" /><span>{copy.addressOne}</span></div><div className="contact-item"><FaMapMarkerAlt className="contact-icon" /><span>{copy.addressTwo}</span></div></div></div>
      <div className="footer-section navigation"><h4 className="section-title">{copy.navigation}</h4><div className="nav-links">{copy.nav.map((label, index) => <Link to={navPaths[index]} className="nav-link" key={navPaths[index]}>{label}</Link>)}</div></div>
    </div></div></div>
    <div className="footer-line footer-line-2"><div className="container"><div className="footer-line-content">
      <div className="footer-section steam-courses"><div className="section-header"><FaRocket className="section-icon" /><h4 className="section-title">{copy.courseTitle}</h4></div><div className="course-links">{copy.courses.map((label, index) => <Link to={`/steam-courses#${trackIds[index]}`} className="course-link track-link" key={trackIds[index]}><span>{String(index + 1).padStart(2, '0')}</span>{label}</Link>)}</div></div>
      <div className="footer-section services"><div className="section-header"><FaRobot className="section-icon" /><h4 className="section-title">{copy.serviceTitle}</h4></div><div className="service-links">{copy.services.map((label, index) => <Link to={`/services#${serviceIds[index]}`} className="service-link" key={serviceIds[index]}>{label}</Link>)}</div></div>
      <div className="footer-section research"><div className="section-header"><FaFlask className="section-icon" /><h4 className="section-title">{copy.rndTitle}</h4></div><div className="research-links">{copy.rnd.map((label, index) => <Link to={`/rnd#${rndIds[index]}`} className="research-link" key={rndIds[index]}>{label}</Link>)}</div></div>
    </div></div></div>
    <div className="footer-bottom"><div className="container"><p>&copy; {new Date().getFullYear()} {copy.copyright}</p></div></div>
  </footer>;
};

export default Footer;
