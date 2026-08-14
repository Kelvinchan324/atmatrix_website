import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaChevronDown, FaGlobe, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';
import './Header.css';

const navigation = {
  en: {
    home: 'Home', courses: 'STEAM Courses', services: 'Services', rnd: 'R&D', news: 'News', contact: 'Contact & About',
    courseLinks: [['steam-car', 'STEAM Car Competition Series'], ['ai-learning', 'AI Learning Series'], ['3d-printing', '3D Printing Series'], ['robotics-space', 'Robotics and Space Series']],
    serviceLinks: [['go2-rental', 'Unitree GO2 Robotic Dog Rental'], ['steam-camps', 'STEAM Camps & Events'], ['3d-printing', '3D Printing Service'], ['robotic-prototyping', 'Robotic Prototyping']],
    rndLinks: [['argus-control-platform', 'ARGUS Control Platform'], ['aerial-ground-bimanual', 'Aerial-Ground Bimanual Robot'], ['ai-companion-robot', 'AI Companion Robot'], ['supporting-robotics', 'Supporting Robotics Portfolio']]
  },
  zh: {
    home: '首頁', courses: 'STEAM 課程', services: '服務', rnd: '研發項目', news: '最新消息', contact: '聯絡及關於我們',
    courseLinks: [['steam-car', 'STEAM 智能車競賽系列'], ['ai-learning', '人工智能學習系列'], ['3d-printing', '3D 打印系列'], ['robotics-space', '機械人與太空科技系列']],
    serviceLinks: [['go2-rental', 'Unitree GO2 機械狗租借'], ['steam-camps', 'STEAM 營隊及活動'], ['3d-printing', '3D 打印服務'], ['robotic-prototyping', '機械人原型開發']],
    rndLinks: [['argus-control-platform', 'ARGUS 沉浸式控制平台'], ['aerial-ground-bimanual', '空地雙臂機械人'], ['ai-companion-robot', 'AI 陪伴機械人'], ['supporting-robotics', '其他機械人研發項目']]
  }
};

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState('');
  const location = useLocation();
  const { language, setLanguage, isZh, localize } = useLanguage();
  const copy = localize(isZh ? navigation.zh : navigation.en);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    handleScroll(); window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => setOpenMenu(''), [location.pathname, language]);

  const closeAfterFocusLeaves = event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(''); };
  const Dropdown = ({ name, label, path, links }) => <div className="dropdown-container" onMouseEnter={() => setOpenMenu(name)} onMouseLeave={() => setOpenMenu('')} onFocus={() => setOpenMenu(name)} onBlur={closeAfterFocusLeaves}>
    <Link to={path} className="dropdown-btn" aria-haspopup="true" aria-expanded={openMenu === name}>{label} <FaChevronDown className="dropdown-arrow" /></Link>
    {openMenu === name && <div className="dropdown-menu">{links.map(([hash, title]) => <Link to={`${path}#${hash}`} className="dropdown-item" key={hash}>{title}</Link>)}</div>}
  </div>;

  return <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
    <div className="logo-section"><Link to="/" className="logo-link"><img src="./assets/logo.png" alt={isZh ? localize('A.T.Matrix 首頁') : 'A.T.Matrix home'} className="logo-image" /></Link></div>
    <nav className="nav-center" aria-label={isZh ? localize('主要導覽') : 'Main navigation'}>
      <Link to="/">{copy.home}</Link>
      <Dropdown name="courses" label={copy.courses} path="/steam-courses" links={copy.courseLinks} />
      <Dropdown name="services" label={copy.services} path="/services" links={copy.serviceLinks} />
      <Dropdown name="rnd" label={copy.rnd} path="/rnd" links={copy.rndLinks} />
      <Link to="/news">{copy.news}</Link>
      <Link to="/contact-us">{copy.contact}</Link>
    </nav>
    <div className="header-right">
      <div className="social-media" aria-label={isZh ? localize('社交媒體') : 'Social media'}>
        <a href="https://www.linkedin.com/company/atmatrix-stu/" target="_blank" rel="noopener noreferrer" aria-label="A.T.Matrix LinkedIn"><FaLinkedin className="social-icon" /></a>
        <a href="https://www.instagram.com/atmatrixstudio/" target="_blank" rel="noopener noreferrer" aria-label="A.T.Matrix Instagram"><FaInstagram className="social-icon" /></a>
        <a href="https://www.youtube.com/@ATMatrix-i8q" target="_blank" rel="noopener noreferrer" aria-label="A.T.Matrix YouTube"><FaYoutube className="social-icon" /></a>
      </div>
      <div className="language-selector"><FaGlobe className="language-icon" /><select className="language-dropdown" aria-label={isZh ? localize('網站語言') : 'Website language'} value={language} onChange={event => setLanguage(event.target.value)}><option value="en">ENG</option><option value="zh-Hant">繁中</option><option value="zh-Hans">简中</option></select></div>
    </div>
  </header>;
};

export default Header;
