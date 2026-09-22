import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCalendarAlt, FaEnvelope, FaTimes } from 'react-icons/fa';
import './News.css';
import Footer from '../../components/Footer/Footer';
import { withManagedNews } from '../../content/managedContent';
import { useLanguage } from '../../context/LanguageContext';

export const newsArticles = [
  {
    id: 'sensory-ai-companion-robot',
    date: 'August 2026',
    category: 'Awards',
    title: 'Lucy Lu Takes First Place at HKUST Firebird Hackathon with Sensory AI Companion Robot',
    excerpt: 'A multi-sensory AI companion robot combining vision, touch, language processing and physical hardware earned the top prize.',
    body: 'A.T.Matrix Co-founder Lucy Lu and her team won First Place at the HKUST Firebird Hackathon with their submission, the “Sensory AI Companion Robot.” Developed during an intensive hackathon build window, the prototype fuses multi-sensory perception—including vision, tactile inputs, and natural language processing—with physical hardware to deliver intuitive, real-time companionship interactions. The winning project highlights A.T.Matrix’s technical depth in hardware-software co-design, rapid enclosure prototyping, and edge-AI execution for interactive robotic devices.',
    image: './assets/news/sensory-ai-companion-robot.jpg',
    alt: 'Sensory AI companion robot displayed at the HKUST Firebird Hackathon',
    tags: ['Physical AI', 'Robotics', 'Hackathon']
  },
  {
    id: 'argus-ideation-funding',
    date: 'June 2026',
    category: 'R&D',
    title: 'Flagship Robotic Project “Argus” Awarded HKU x HKSTP Ideation Funding',
    excerpt: 'Seed funding from the HKU x HKSTP Ideation Programme will accelerate development of the Argus multi-robot platform.',
    body: 'A.T.Matrix achieved a major corporate milestone as its flagship robotics platform, Argus, officially secured seed funding through the HKU x HKSTP Ideation Programme. Jointly supported by The University of Hong Kong and the Hong Kong Science and Technology Parks Corporation, this backing validates the engineering viability and commercial potential of the Argus system in the field of physical AI and multi-robot operations. The resources and incubator network provided through the programme will accelerate A.T.Matrix’s development cycle, supporting rapid hardware iteration, sensor integration, and future deployment trials.',
    image: './assets/news/argus-ideation-funding.jpg',
    alt: 'A.T.Matrix presenting the Argus robotics platform',
    tags: ['Argus', 'Physical AI', 'Innovation']
  },
  {
    id: 'cas-3d-printing-workshop',
    date: 'March 2026',
    category: 'Workshops',
    title: 'A.T.Matrix Delivers 3D Printing and Rapid Prototyping Workshop for CAS Cadet Corps',
    excerpt: 'Cadets explored FDM printing, slicing workflows and hands-on spatial design using 3D pens.',
    body: 'In March 2026, A.T.Matrix hosted a specialized technology workshop for the Civil Aid Service (CAS) Cadet Corps, focusing on additive manufacturing and 3D spatial design. Instructors guided cadets through the core engineering principles behind FDM 3D printing, slicing software workflows, and material properties. Cadets then engaged in hands-on design sessions using 3D pens to translate two-dimensional ideas into structural three-dimensional models. The workshop emphasized problem-solving, engineering logic, and creative execution, supporting A.T.Matrix’s mission to make advanced manufacturing concepts accessible to youth organizations across Hong Kong.',
    image: './assets/news/cas-3d-printing-workshop.jpg',
    alt: 'CAS Cadet Corps participants at an A.T.Matrix 3D printing workshop',
    tags: ['3D Printing', 'Youth Education', 'Prototyping']
  },
  {
    id: 'ai-activity-day',
    date: 'February 2026',
    category: 'Education',
    title: 'Interactive Quadruped Robotic Dog and AI Booth Highlighted at Kiangsu-Chekiang School AI Activity Day',
    excerpt: 'Students experienced agile quadruped robotics, computer vision and real-time AI interaction through live demonstrations.',
    body: 'A.T.Matrix participated in the annual AI Activity Day at Kiangsu-Chekiang School to advocate for practical technology literacy among students. The team delivered a live demonstration featuring the Unitree Go2 quadruped robotic dog, highlighting agile mobility, obstacle navigation, and dynamic motion control. Alongside the live showcase, A.T.Matrix operated an interactive AI experience booth, providing students with hands-on exposure to computer vision and real-time robotic interactions. The event successfully demonstrated how emerging AI and physical robotics converge in educational applications, leaving an inspiring impact on both students and faculty.',
    image: './assets/news/ai-activity-day.png',
    alt: 'A.T.Matrix team at Kiangsu-Chekiang School AI Activity Day',
    tags: ['AI Education', 'Unitree Go2', 'School Events']
  },
  {
    id: 'low-altitude-challenge',
    date: 'October 2025',
    category: 'Awards',
    title: 'A.T.Matrix Founders Win Champion Title at Meituan’s 3rd Low-Altitude Economy Challenge',
    excerpt: 'The team’s aerial-ground logistics system earned the Creativity Category championship among leading university competitors.',
    body: 'A team led by A.T.Matrix founders Kelvin Chan and Lucy Lu was crowned Champion in the Creativity Category at the 3rd Low-Altitude Economy Intelligent Flight Management Challenge, co-organized by the Meituan Academy of Robotics Shenzhen and Tsinghua Shenzhen International Graduate School. The team stood out among top university competitors by presenting an “Aerial-Ground Integrated Logistics Robot System.” The winning solution uniquely combined hybrid VTOL (Vertical Take-Off and Landing) drones with specialized ground-based wheeled and legged platforms, connected via an automated docking station to solve last-mile delivery challenges in dense urban environments. This recognized technology serves as a foundational pillar for A.T.Matrix’s ongoing robotic platform research.',
    image: './assets/news/low-altitude-challenge.png',
    alt: 'Winning aerial-ground robotics team with its drone and ground platforms',
    tags: ['Competition', 'Aerial-Ground Robotics', 'Logistics']
  }
];

const News = () => {
  const { language, isZh, localize } = useLanguage();
  const copy = localize(isZh ? { all: '全部', empty: '暫時未有已發佈的消息。', journal: 'A.T.Matrix 動態', title: '最新消息', intro: '了解我們在比賽、學習體驗、STEAM 教育、實體人工智能及機械人研發方面的最新里程碑。', latest: '最新消息', readFull: '閱讀全文', studio: '工作室動態', more: '更多消息', filter: '按主題篩選消息', read: '閱讀消息', noMore: '這個主題暫時未有其他消息。', work: '與我們合作', cta: '正在構思項目、工作坊或合作計劃？', ctaText: '聯絡 A.T.Matrix，與我們共同創造 STEAM 及機械人領域的下一個故事。', contact: '聯絡我們的團隊', close: '關閉文章' } : { all: 'All', empty: 'No news stories have been published yet.', journal: 'A.T.Matrix Journal', title: 'Latest News', intro: 'Competition milestones, learning experiences and progress from our work across STEAM education, physical AI and robotics.', latest: 'Latest story', readFull: 'Read full story', studio: 'From the studio', more: 'More stories', filter: 'Filter news by topic', read: 'Read story', noMore: 'No additional stories in this topic yet.', work: 'Work with us', cta: 'Have a project, workshop or collaboration in mind?', ctaText: 'Connect with A.T.Matrix and help shape the next story in STEAM and robotics.', contact: 'Contact our team', close: 'Close article' });
  const displayedNews = withManagedNews(newsArticles, language);
  const [activeCategory, setActiveCategory] = useState(copy.all);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const featuredArticle = displayedNews[0];
  const categories = [copy.all, ...new Set(displayedNews.map(article => article.category))];
  const visibleArticles = displayedNews.slice(1).filter(article => activeCategory === copy.all || article.category === activeCategory);

  useEffect(() => {
    document.body.style.overflow = selectedArticle ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selectedArticle]);
  useEffect(() => { setActiveCategory(copy.all); setSelectedArticle(null); }, [language, copy.all]);

  if (!featuredArticle) {
    return <div className="news-page"><main className="news-main"><div className="container"><p className="news-empty">{copy.empty}</p></div></main><Footer /></div>;
  }

  return (
    <div className="news-page">
      <section className="news-hero">
        <div className="news-hero-grid" aria-hidden="true" />
        <div className="container news-hero-content">
          <span className="news-kicker">{copy.journal}</span>
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
        </div>
      </section>

      <main className="news-main">
        <div className="container">
          <article className="featured-news">
            <div className="featured-image"><img src={featuredArticle.image} alt={featuredArticle.alt} /><span>{copy.latest}</span></div>
            <div className="featured-content">
              <div className="news-meta"><span>{featuredArticle.category}</span><span><FaCalendarAlt /> {featuredArticle.date}</span></div>
              <h2>{featuredArticle.title}</h2>
              <p>{featuredArticle.excerpt}</p>
              <div className="news-tags">{(featuredArticle.tags || []).map(tag => <span key={tag}>{tag}</span>)}</div>
              <button onClick={() => setSelectedArticle(featuredArticle)}>{copy.readFull} <FaArrowRight /></button>
            </div>
          </article>

          <section className="news-archive" aria-labelledby="news-archive-title">
            <header className="news-section-header">
              <div><span className="news-kicker">{copy.studio}</span><h2 id="news-archive-title">{copy.more}</h2></div>
              <div className="news-filters" aria-label={copy.filter}>
                {categories.map(category => <button key={category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)}>{category}</button>)}
              </div>
            </header>

            <div className="news-grid">
              {visibleArticles.map(article => (
                <article className="news-card" key={article.id}>
                  <div className="news-card-image"><img src={article.image} alt={article.alt} /><span>{article.category}</span></div>
                  <div className="news-card-content">
                    <time><FaCalendarAlt /> {article.date}</time>
                    <h3>{article.title}</h3>
                    <p>{article.excerpt}</p>
                    <button onClick={() => setSelectedArticle(article)}>{copy.read} <FaArrowRight /></button>
                  </div>
                </article>
              ))}
            </div>
            {visibleArticles.length === 0 && <p className="news-empty">{copy.noMore}</p>}
          </section>
        </div>
      </main>

      <section className="news-cta">
        <div className="container">
          <span className="news-kicker">{copy.work}</span>
          <h2>{copy.cta}</h2>
          <p>{copy.ctaText}</p>
          <Link to="/contact-us"><FaEnvelope /> {copy.contact}</Link>
        </div>
      </section>

      {selectedArticle && (
        <div className="news-modal-overlay" onClick={() => setSelectedArticle(null)} role="presentation">
          <article className="news-modal" role="dialog" aria-modal="true" aria-labelledby="news-modal-title" onClick={event => event.stopPropagation()}>
            <button className="news-modal-close" onClick={() => setSelectedArticle(null)} aria-label={copy.close}><FaTimes /></button>
            <img src={selectedArticle.image} alt={selectedArticle.alt} />
            <div className="news-modal-content">
              <div className="news-meta"><span>{selectedArticle.category}</span><span><FaCalendarAlt /> {selectedArticle.date}</span></div>
              <h2 id="news-modal-title">{selectedArticle.title}</h2>
              <p>{selectedArticle.body}</p>
              <div className="news-tags">{(selectedArticle.tags || []).map(tag => <span key={tag}>{tag}</span>)}</div>
            </div>
          </article>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default News;
