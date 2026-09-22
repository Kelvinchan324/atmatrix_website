import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FaChevronRight, FaListUl, FaTimes } from 'react-icons/fa';
import './PageSectionNav.css';
import { useLanguage } from '../../context/LanguageContext';

const makeSectionId = (label, index, usedIds) => {
  const base = label
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || `section-${index + 1}`;
  let id = base;
  let suffix = 2;
  while (usedIds.has(id)) {
    id = `${base}-${suffix}`;
    suffix += 1;
  }
  usedIds.add(id);
  return id;
};

const PageSectionNav = () => {
  const location = useLocation();
  const { isZh, language, localize } = useLanguage();
  const [sections, setSections] = useState([]);
  const [activeId, setActiveId] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
    let observer;
    const timer = window.setTimeout(() => {
      const sectionElements = Array.from(document.querySelectorAll('.App section'))
        .filter(section => section.offsetParent !== null && section.dataset.sectionNav !== 'false');
      const usedIds = new Set(sectionElements.map(section => section.id).filter(Boolean));
      const items = sectionElements.map((section, index) => {
        const heading = section.querySelector('h1, h2, h3');
        const label = section.dataset.sectionTitle || heading?.textContent?.trim();
        if (!label) return null;
        if (!section.id) section.id = makeSectionId(label, index, usedIds);
        section.style.scrollMarginTop = '92px';
        return { id: section.id, label, element: section };
      }).filter(Boolean);

      setSections(items);
      setActiveId(items[0]?.id || '');

      observer = new IntersectionObserver((entries) => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      }, { rootMargin: '-18% 0px -68% 0px', threshold: 0 });

      items.forEach(item => observer.observe(item.element));
    }, 0);

    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [location.pathname, language]);

  if (sections.length < 2) return null;

  const goToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveId(id);
    setIsOpen(false);
  };

  return (
    <>
      <button className="section-nav-mobile-toggle" onClick={() => setIsOpen(open => !open)} aria-expanded={isOpen} aria-controls="page-section-nav">
        {isOpen ? <FaTimes /> : <FaListUl />} <span>{isZh ? localize('本頁內容') : 'On this page'}</span>
      </button>
      <aside className={`page-section-nav ${isOpen ? 'open' : ''}`} id="page-section-nav" aria-label={isZh ? localize('本頁內容') : 'On this page'}>
        <div className="section-nav-title"><FaListUl /><span>{isZh ? localize('本頁內容') : 'On this page'}</span></div>
        <nav>
          {sections.map((section, index) => (
            <button key={section.id} className={activeId === section.id ? 'active' : ''} onClick={() => goToSection(section.id)} aria-current={activeId === section.id ? 'location' : undefined}>
              <span className="section-nav-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="section-nav-label">{section.label}</span>
              <FaChevronRight />
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default PageSectionNav;
