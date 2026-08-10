import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://atmatrix-studio.com';
const DEFAULT_IMAGE = `${SITE_URL}/assets/logo2.png`;

const pageMetadata = {
  '/': {
    title: 'A.T.Matrix | STEAM Education & Robotics in Hong Kong',
    description: 'A.T.Matrix provides hands-on STEAM courses, robotics education, engineering services, digital fabrication, and technology R&D in Hong Kong.'
  },
  '/steam-courses': {
    title: 'STEAM & Robotics Courses in Hong Kong | A.T.Matrix',
    description: 'Explore practical Hong Kong STEAM courses in AI, Python, robotics, Raspberry Pi, electronics, 3D printing, CAD modelling, and satellite technology.'
  },
  '/services': {
    title: 'Robotics, 3D Printing & Engineering Services | A.T.Matrix',
    description: 'Discover robotic dog rental, STEAM events, professional 3D printing, and robotic prototyping services from A.T.Matrix.'
  },
  '/rnd': {
    title: 'Robotics Research & Development | A.T.Matrix',
    description: 'See A.T.Matrix research in aerial-ground robotics, AI-powered robotic arms, autonomous systems, and educational nano-satellite technology.'
  },
  '/about-us': {
    title: 'About A.T.Matrix | Hong Kong STEAM & Robotics Team',
    description: 'Meet the A.T.Matrix team and learn how we combine education, engineering, robotics, and hands-on innovation to develop future-ready skills.'
  },
  '/news': {
    title: 'Latest News | A.T.Matrix STEAM & Robotics',
    description: 'Read the latest A.T.Matrix news covering robotics awards, physical AI research, STEAM workshops, school events, and innovation milestones in Hong Kong.'
  },
  '/contact-us': {
    title: 'Contact & About A.T.Matrix | Hong Kong STEAM & Robotics Team',
    description: 'Contact A.T.Matrix about STEAM courses, robotics projects and collaborations, then meet the Hong Kong team combining education, engineering, design and innovation.'
  }
};

function setMeta(selector, attribute, value) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    const match = selector.match(/meta\[(name|property)="([^"]+)"\]/);
    if (match) element.setAttribute(match[1], match[2]);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

function SEO() {
  const location = useLocation();

  useEffect(() => {
    const pathname = location.pathname || '/';
    const metadata = pageMetadata[pathname] || pageMetadata['/'];
    const canonicalUrl = `${SITE_URL}${pathname === '/' ? '/' : pathname}`;
    const isTestSite = window.location.hostname.endsWith('github.io');

    document.title = metadata.title;
    setMeta('meta[name="description"]', 'content', metadata.description);
    setMeta('meta[name="robots"]', 'content', isTestSite ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    setMeta('meta[property="og:title"]', 'content', metadata.title);
    setMeta('meta[property="og:description"]', 'content', metadata.description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[property="og:image"]', 'content', DEFAULT_IMAGE);
    setMeta('meta[property="og:site_name"]', 'content', 'A.T.Matrix');
    setMeta('meta[property="og:locale"]', 'content', 'en_HK');
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'content', metadata.title);
    setMeta('meta[name="twitter:description"]', 'content', metadata.description);
    setMeta('meta[name="twitter:image"]', 'content', DEFAULT_IMAGE);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [location.pathname]);

  return null;
}

export default SEO;
