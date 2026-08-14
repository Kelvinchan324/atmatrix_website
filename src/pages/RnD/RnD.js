import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaArrowRight, FaChartLine, FaCheck, FaDog, FaEye, FaHandPaper, FaRobot, FaRoute, FaShieldAlt, FaVrCardboard } from 'react-icons/fa';
import './RnD.css';
import Footer from '../../components/Footer/Footer';
import { withManagedRnd } from '../../content/managedContent';
import { useLanguage } from '../../context/LanguageContext';

const iconFor = id => {
  if (id.includes('argus')) return <FaVrCardboard />;
  if (id.includes('companion')) return <FaDog />;
  if (id.includes('bimanual')) return <FaHandPaper />;
  return <FaRobot />;
};
const defaultProjects = [{ id: 'argus-control-platform', title: 'ARGUS Immersive Robot Control Platform', description: 'A human-centred cockpit for controlling different robot bodies.', image: './assets/rnd/portfolio/generated/argus-cockpit.webp', priority: 'Priority 01', status: 'Core platform development', color: '#35d0df' }];
const list = value => Array.isArray(value) ? value : [];

const translations = {
  en: {
    section: 'Research & Development', kicker: 'Physical AI · Human-centred robotics', title: 'Research & Development', subtitle: 'One human-centred control platform. Multiple robot forms. A disciplined path from prototype to deployment.', explore: 'Explore the portfolio', discuss: 'Discuss investment or collaboration', investment: 'Investment focus', strategy: 'Focused development strategy', strategyTitle: 'Build the platform, prove it in hardware, then scale the intelligence', thesis: [['Shared control platform', 'ARGUS is the reusable interface, software and operator experience that can connect to many robot bodies.'], ['Flagship validation', 'The aerial-ground bimanual robot demonstrates mobility, reach, perception and manipulation in one system.'], ['Scalable companion AI', 'The robotic dog is the first testbed for an emotional-support and owner-following intelligence layer.']], why: 'Why the portfolio fits together', whyText: 'Each priority strengthens the others. A shared platform reduces duplicated engineering, the flagship creates credible demonstrations, and the companion program opens a longer-term product pathway.', portfolioSection: 'Project portfolio', interactive: 'Interactive overview', portfolio: 'Our robotics portfolio', projects: 'Research projects', program: 'Research program', developing: 'In development', view: 'View project plan', demoSection: 'ARGUS demonstration', action: 'System in action', motion: 'Human movement becomes robot movement', demoText: 'VR visual feedback, leader arms and foot controls give one operator an intuitive way to command cameras, manipulators, mobile bases and lifting systems.', demoItems: ['Immersive visual awareness through robot-mounted cameras', 'Leader-follower mapping for two-arm manipulation', 'Foot controls for driving, rotation and platform height', 'Human judgement combined with AI assistance'], videoFallback: 'Your browser does not support this video.', plansSection: 'Project plans', evidence: 'Evidence, milestones and commercial paths', plans: 'Project plans', project: 'Project', core: 'Core system', milestones: 'Next milestones', support: 'Investment supports', commercial: 'Commercial paths', measures: 'Evidence we will measure', roadmapSection: '24-month roadmap', execution: 'Execution plan', roadmap: 'A milestone-led 24-month roadmap', roadmapItems: [['0–6 months', 'Integrate', 'Complete ARGUS cockpit integration, stabilise the flagship robot and define measurable pilot scenarios.'], ['6–12 months', 'Validate', 'Demonstrate repeatable bimanual tasks, vision tracking and safe operation with research and industry partners.'], ['12–18 months', 'Pilot', 'Deploy targeted pilots, package robot adapters and test companion behaviours with representative users.'], ['18–24 months', 'Commercialise', 'Convert validated work into licensing, integration, training and product partnership opportunities.']], collaborate: 'Collaborate with us', modes: 'Invest · Pilot · Co-develop', cta: 'Help move human-centred robotics from the lab into meaningful use.', start: 'Start a conversation'
  },
  zh: {
    section: '研究與開發', kicker: '實體人工智能 · 以人為本的機械人技術', title: '研究與開發', subtitle: '一個以人為本的控制平台，多種機械人形態，從原型驗證有系統地走向實際部署。', explore: '探索研發組合', discuss: '商討投資或合作', investment: '投資重點', strategy: '聚焦發展策略', strategyTitle: '先建立平台，以實體硬件驗證，再擴展智能能力', thesis: [['共用控制平台', 'ARGUS 是可重用的介面、軟件及操作體驗，能夠連接不同機械人。'], ['旗艦項目驗證', '空地雙臂機械人以一套系統展示移動、伸展、感知及操作能力。'], ['可擴展陪伴 AI', '機械狗是情感支援、主人跟隨及陪伴智能的首個測試平台。']], why: '為何各項研發能夠互相配合', whyText: '每個優先項目都能強化其他項目。共用平台減少重複工程，旗艦機械人提供可信示範，而陪伴機械人則開拓較長遠的產品發展路徑。', portfolioSection: '研發項目組合', interactive: '互動概覽', portfolio: '我們的機械人研發項目', projects: '研發項目', program: '研究項目', developing: '開發中', view: '查看項目計劃', demoSection: 'ARGUS 示範', action: '系統實際操作', motion: '人體動作轉化成機械人動作', demoText: 'VR 視覺回饋、雙臂主手及腳踏控制，讓一位操作員直觀控制鏡頭、機械臂、移動底盤及升降系統。', demoItems: ['透過機械人鏡頭取得沉浸式視覺感知', '以主從映射方式進行雙臂操作', '利用腳踏控制駕駛、旋轉及平台高度', '把人類判斷與 AI 輔助結合'], videoFallback: '您的瀏覽器不支援這段影片。', plansSection: '項目計劃', evidence: '驗證成果、里程碑及商業路徑', plans: '項目計劃', project: '項目', core: '核心系統', milestones: '下一步里程碑', support: '投資用途', commercial: '商業路徑', measures: '評估指標', roadmapSection: '24 個月發展路線', execution: '執行計劃', roadmap: '以里程碑推動的 24 個月發展路線', roadmapItems: [['0–6 個月', '整合', '完成 ARGUS 駕駛艙整合、穩定旗艦機械人，並制定可量度的試點場景。'], ['6–12 個月', '驗證', '與研究及業界夥伴示範可重複的雙臂任務、視覺追蹤及安全操作。'], ['12–18 個月', '試點', '部署針對性試點、整理機械人轉接方案，並與代表性使用者測試陪伴行為。'], ['18–24 個月', '商業化', '把已驗證成果轉化成授權、系統整合、培訓及產品合作機會。']], collaborate: '與我們合作', modes: '投資 · 試點 · 共同開發', cta: '協助以人為本的機械人技術由實驗室走向具意義的實際應用。', start: '展開對話'
  }
};

const RnD = () => {
  const location = useLocation();
  const { language, isZh, localize } = useLanguage();
  const copy = localize(isZh ? translations.zh : translations.en);
  const projects = useMemo(() => withManagedRnd(defaultProjects, language), [language]);
  const [activeId, setActiveId] = useState(projects[0]?.id || '');
  const activeProject = projects.find(project => project.id === activeId) || projects[0];

  useEffect(() => {
    if (!location.hash) return undefined;
    const timer = window.setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return <div className="rnd-page">
    <section className="rnd-hero" data-section-title={copy.section}><div className="rnd-hero-grid" aria-hidden="true" /><div className="container rnd-hero-content"><span className="rnd-kicker">{copy.kicker}</span><h1>{copy.title}</h1><p>{copy.subtitle}</p><div className="rnd-hero-actions"><a href="#project-portfolio">{copy.explore} <FaArrowRight /></a><Link to="/contact-us">{copy.discuss}</Link></div></div></section>

    <section className="rnd-thesis" data-section-title={copy.investment}><div className="container"><header className="rnd-section-heading"><span className="rnd-kicker">{copy.strategy}</span><h2>{copy.strategyTitle}</h2></header><div className="rnd-thesis-grid">
      <article><span>01</span><FaVrCardboard /><h3>{copy.thesis[0][0]}</h3><p>{copy.thesis[0][1]}</p></article>
      <article><span>02</span><FaRobot /><h3>{copy.thesis[1][0]}</h3><p>{copy.thesis[1][1]}</p></article>
      <article><span>03</span><FaDog /><h3>{copy.thesis[2][0]}</h3><p>{copy.thesis[2][1]}</p></article>
    </div><aside className="rnd-investor-note"><FaChartLine /><div><strong>{copy.why}</strong><p>{copy.whyText}</p></div></aside></div></section>

    <section className="rnd-portfolio" id="project-portfolio" data-section-title={copy.portfolioSection}><div className="container"><header className="rnd-section-heading"><span className="rnd-kicker">{copy.interactive}</span><h2>{copy.portfolio}</h2></header><div className="rnd-portfolio-tabs" role="tablist" aria-label={copy.projects}>{projects.map((project, index) => <button key={project.id} type="button" role="tab" aria-selected={activeProject?.id === project.id} className={activeProject?.id === project.id ? 'active' : ''} onMouseEnter={() => setActiveId(project.id)} onFocus={() => setActiveId(project.id)} onClick={() => setActiveId(project.id)} style={{ '--project-color': project.color || '#35d0df' }}><span>{String(index + 1).padStart(2, '0')}</span><i>{iconFor(project.id)}</i><strong>{project.title}</strong></button>)}</div>
      {activeProject && <article className="rnd-portfolio-preview" style={{ '--project-color': activeProject.color || '#35d0df' }}><div className="rnd-preview-image"><img src={activeProject.image} alt={activeProject.title} /></div><div><span>{activeProject.priority || copy.program} · {activeProject.status || copy.developing}</span><h3>{activeProject.title}</h3><p>{activeProject.investmentCase || activeProject.description}</p><a href={`#${activeProject.id}`}>{copy.view} <FaArrowRight /></a></div></article>}
    </div></section>

    <section className="rnd-demo" data-section-title={copy.demoSection}><div className="container rnd-demo-grid"><div><span className="rnd-kicker">{copy.action}</span><h2>{copy.motion}</h2><p>{copy.demoText}</p><ul><li><FaEye /> {copy.demoItems[0]}</li><li><FaHandPaper /> {copy.demoItems[1]}</li><li><FaRoute /> {copy.demoItems[2]}</li><li><FaShieldAlt /> {copy.demoItems[3]}</li></ul></div><div className="rnd-video-frame"><video controls muted playsInline preload="metadata" poster="./assets/rnd/portfolio/argus-demo.webp"><source src="./videos/testing-demo.mp4" type="video/mp4" />{copy.videoFallback}</video></div></div></section>

    <section className="rnd-details" data-section-title={copy.plansSection}><div className="container"><header className="rnd-section-heading"><span className="rnd-kicker">{copy.evidence}</span><h2>{copy.plans}</h2></header><div className="rnd-project-list">{projects.map((project, index) => <article className="rnd-project" id={project.id} key={project.id} style={{ '--project-color': project.color || '#35d0df' }}><div className="rnd-project-media"><img src={project.image} alt={project.title} /></div><div className="rnd-project-copy"><header><span>{project.priority || `${copy.project} ${index + 1}`} · {project.status || copy.developing}</span><h3>{project.title}</h3><p className="rnd-project-subtitle">{project.subtitle || project.description}</p><p>{project.investmentCase || project.description}</p></header><div className="rnd-project-facts"><section><h4>{copy.core}</h4><ul>{list(project.technologies).map(item => <li key={item}><FaCheck />{item}</li>)}</ul></section><section><h4>{copy.milestones}</h4><ol>{list(project.milestones).map(item => <li key={item}>{item}</li>)}</ol></section><section><h4>{copy.support}</h4><ul>{list(project.capitalNeeds).map(item => <li key={item}>{item}</li>)}</ul></section><section><h4>{copy.commercial}</h4><ul>{list(project.commercialPaths).map(item => <li key={item}>{item}</li>)}</ul></section></div>{list(project.metrics).length > 0 && <div className="rnd-metrics"><strong>{copy.measures}</strong>{list(project.metrics).map(item => <span key={item}>{item}</span>)}</div>}</div></article>)}</div></div></section>

    <section className="rnd-roadmap" data-section-title={copy.roadmapSection}><div className="container"><header className="rnd-section-heading"><span className="rnd-kicker">{copy.execution}</span><h2>{copy.roadmap}</h2></header><div className="rnd-roadmap-line">{copy.roadmapItems.map(item => <article key={item[0]}><span>{item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p></article>)}</div></div></section>
    <section className="rnd-cta" data-section-title={copy.collaborate}><div className="container"><span className="rnd-kicker">{copy.modes}</span><h2>{copy.cta}</h2><Link to="/contact-us">{copy.start} <FaArrowRight /></Link></div></section>
    <Footer />
  </div>;
};

export default RnD;
