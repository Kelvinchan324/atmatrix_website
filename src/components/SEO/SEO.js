import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

const SITE_URL = 'https://atmatrix-studio.com';
const DEFAULT_IMAGE = `${SITE_URL}/assets/logo2.png`;

const pageMetadata = {
  '/': {
    title: 'A.T.Matrix | STEAM Education & Robotics in Hong Kong',
    description: 'A.T.Matrix Studio Limited provides hands-on STEAM courses, robotics education, 3D printing, engineering services and physical AI research in Hong Kong.',
    keywords: 'A.T.Matrix, Hong Kong STEAM education, Hong Kong robotics, physical AI, robotics courses, 3D printing Hong Kong'
  },
  '/steam-courses': {
    title: 'STEAM & Robotics Courses in Hong Kong | A.T.Matrix',
    description: 'Explore practical Hong Kong STEAM courses in AI, Python, robotics, Raspberry Pi, electronics, 3D printing, CAD modelling and satellite technology.',
    keywords: 'STEAM courses Hong Kong, robotics course Hong Kong, AI course for students, Python course, Raspberry Pi, 3D printing course, CAD course'
  },
  '/services': {
    title: 'Robotics, 3D Printing & Engineering Services | A.T.Matrix',
    description: 'Discover robotic dog rental, STEAM events, professional 3D printing and custom robotic prototyping services from A.T.Matrix in Hong Kong.',
    keywords: 'robot dog rental Hong Kong, 3D printing service Hong Kong, STEAM workshop, robotic prototyping, robotics event'
  },
  '/rnd': {
    title: 'ARGUS & Physical AI Robotics R&D | A.T.Matrix Hong Kong',
    description: 'Explore ARGUS immersive teleoperation, aerial-ground bimanual robotics, embodied AI and companion robot research by A.T.Matrix in Hong Kong.',
    keywords: 'ARGUS robotics, immersive teleoperation, bimanual robot, aerial ground robot, embodied AI Hong Kong, AI companion robot, physical AI research'
  },
  '/about-us': {
    title: 'About A.T.Matrix | Hong Kong STEAM & Robotics Team',
    description: 'Meet the A.T.Matrix team and learn how we combine education, engineering, robotics and hands-on innovation to develop future-ready skills.',
    keywords: 'A.T.Matrix team, Hong Kong robotics company, Hong Kong STEAM company'
  },
  '/news': {
    title: 'Latest News | A.T.Matrix STEAM & Robotics',
    description: 'Read A.T.Matrix news covering robotics exhibitions, awards, physical AI research, STEAM workshops, school events and innovation milestones in Hong Kong.',
    keywords: 'A.T.Matrix news, Hong Kong robotics exhibition, HKU robotics, EMSD exhibition, STEAM workshop news'
  },
  '/contact-us': {
    title: 'Contact & About A.T.Matrix | Hong Kong STEAM & Robotics Team',
    description: 'Contact A.T.Matrix about STEAM courses, robotics projects, investment and collaboration, and meet our Hong Kong co-founders.',
    keywords: 'contact A.T.Matrix, robotics collaboration Hong Kong, STEAM education company Hong Kong'
  }
};

const zhPageMetadata = {
  '/': {
    title: 'A.T.Matrix｜香港 STEAM 教育及機械人科技',
    description: 'A.T.Matrix Studio Limited 在香港提供實作 STEAM 課程、機械人教育、3D 打印、工程服務及實體人工智能研發。',
    keywords: 'A.T.Matrix, 香港 STEAM 教育, 香港機械人, 實體人工智能, 機械人課程, 香港 3D 打印'
  },
  '/steam-courses': {
    title: '香港 STEAM 及機械人課程｜A.T.Matrix',
    description: '探索涵蓋人工智能、Python、機械人、Raspberry Pi、電子技術、3D 打印、CAD 建模及衛星科技的香港實作 STEAM 課程。',
    keywords: '香港 STEAM 課程, 香港機械人課程, 學生人工智能課程, Python 課程, Raspberry Pi, 3D 打印課程, CAD 課程'
  },
  '/services': {
    title: '機械人、3D 打印及工程服務｜A.T.Matrix',
    description: '了解 A.T.Matrix 在香港提供的機械狗租賃、STEAM 活動、專業 3D 打印及訂製機械人原型開發服務。',
    keywords: '香港機械狗租賃, 香港 3D 打印服務, STEAM 工作坊, 機械人原型, 機械人活動'
  },
  '/rnd': {
    title: 'ARGUS 及實體人工智能機械人研發｜A.T.Matrix',
    description: '探索 A.T.Matrix 在香港進行的 ARGUS 沉浸式遙距操控、空地雙臂機械人、實體人工智能及陪伴機械人研發。',
    keywords: 'ARGUS 機械人, 沉浸式遙距操控, 雙臂機械人, 空地機械人, 香港實體人工智能, AI 陪伴機械人'
  },
  '/about-us': {
    title: '關於 A.T.Matrix｜香港 STEAM 及機械人團隊',
    description: '認識 A.T.Matrix 團隊，了解我們如何結合教育、工程、機械人及實作創新，培育面向未來的技能。',
    keywords: 'A.T.Matrix 團隊, 香港機械人公司, 香港 STEAM 公司'
  },
  '/news': {
    title: '最新消息｜A.T.Matrix STEAM 及機械人',
    description: '閱讀 A.T.Matrix 有關機械人展覽、獎項、實體人工智能研發、STEAM 工作坊、學校活動及創新里程碑的最新消息。',
    keywords: 'A.T.Matrix 最新消息, 香港機械人展覽, 港大機械人, 機電署展覽, STEAM 工作坊消息'
  },
  '/contact-us': {
    title: '聯絡及關於 A.T.Matrix｜香港 STEAM 及機械人團隊',
    description: '聯絡 A.T.Matrix，了解 STEAM 課程、機械人項目、投資及合作機會，並認識我們的香港共同創辦人團隊。',
    keywords: '聯絡 A.T.Matrix, 香港機械人合作, 香港 STEAM 教育公司'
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
  const { language, isZh, localize } = useLanguage();

  useEffect(() => {
    const pathname = location.pathname || '/';
    const metadataSource = isZh ? zhPageMetadata : pageMetadata;
    const metadata = localize(metadataSource[pathname] || metadataSource['/']);
    const canonicalUrl = `${SITE_URL}${pathname === '/' ? '/' : pathname}`;
    const isTestSite = window.location.hostname.endsWith('github.io');

    document.documentElement.lang = language === 'zh-Hans'
      ? 'zh-Hans-HK'
      : isZh ? 'zh-Hant-HK' : 'en-HK';
    document.title = metadata.title;
    setMeta('meta[name="description"]', 'content', metadata.description);
    setMeta('meta[name="keywords"]', 'content', metadata.keywords);
    setMeta('meta[name="robots"]', 'content', isTestSite ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    setMeta('meta[property="og:title"]', 'content', metadata.title);
    setMeta('meta[property="og:description"]', 'content', metadata.description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[property="og:image"]', 'content', DEFAULT_IMAGE);
    setMeta('meta[property="og:site_name"]', 'content', 'A.T.Matrix');
    setMeta('meta[property="og:locale"]', 'content', language === 'zh-Hans' ? 'zh_CN' : isZh ? 'zh_HK' : 'en_HK');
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
  }, [location.pathname, language, isZh, localize]);

  return null;
}

export default SEO;
