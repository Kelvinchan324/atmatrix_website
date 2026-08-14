import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaPaperPlane, FaTimes } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';
import content from '../../content/content.json';
import { toTraditionalChinese } from '../../content/chineseConversion';
import './Chatbot.css';

const normalise = value => value.toLowerCase().replace(/[^a-z0-9\s&-]/g, ' ');
const welcomeText = isZh => isZh
  ? '您好！我是 A.T.Matrix 網站助理。我可以協助您了解課程、服務、研發項目、最新消息及聯絡資料。'
  : 'Hello! I’m the A.T.Matrix website assistant. I can help you find courses, services, R&D projects, news and contact information.';

function makeChineseAnswer(question) {
  if (/聯絡|電郵|地址|位置|合作|投資|報價/.test(question)) return { text: '您可電郵至 steam@atmatrix-studio.com 聯絡 A.T.Matrix。我們的工作室位於香港九龍旺角煙廠街 9 號興發商業大廈 17 樓 1701 室。', path: '/contact-us', label: '聯絡及關於我們' };
  if (/ARGUS|駕駛艙|虛擬實境|VR|遙距控制|控制平台/i.test(question)) return { text: 'ARGUS 是我們的沉浸式機械人控制平台，結合 VR 視覺回饋、雙臂主手及腳踏控制，讓操作員控制鏡頭、機械臂、移動底盤和升降系統，並可連接不同形態的機械人。', path: '/rnd#argus-control-platform', label: '了解 ARGUS' };
  if (/雙臂|空地|YOLO|輪式底盤|機械臂/.test(question)) return { text: '空地雙臂機械人是 ARGUS 的旗艦測試平台，具備獨立轉向輪式底盤、兩組雙臂操作位置、雙升降系統及兩個 YOLO 追蹤鏡頭，結合移動、伸展、操作及視覺感知能力。', path: '/rnd#aerial-ground-bimanual', label: '查看機械人研發計劃' };
  if (/陪伴|寵物|機械狗|企鵝|情緒|跟隨/.test(question)) return { text: 'AI 陪伴機械人首先以機械狗作測試平台，研究情感互動、主人跟隨及安全社交行為。長遠目標是把陪伴智能移植至機械企鵝等不同形態，並在低電量時保留輕便語言互動模式。', path: '/rnd#ai-companion-robot', label: '查看陪伴機械人研究' };
  if (/研發|研究|項目|科技|機械人/.test(question)) return { text: '我們目前三項主要研發重點是 ARGUS 控制平台、空地雙臂旗艦機械人及 AI 陪伴機械人。機械蜘蛛等支援項目則提供可重用的技術及測試成果。', path: '/rnd', label: '研究與開發' };
  if (/服務|租借|租用|3D|打印|原型|營隊|活動/.test(question)) return { text: '我們提供 Unitree GO2 機械狗租借、STEAM 營隊及活動、3D 打印服務，以及機械人原型開發。', path: '/services', label: '查看所有服務' };
  if (/課程|STEAM|STEM|學習|學生|編程|Python|太空|衛星|電子|智能車/.test(question)) return { text: '我們設有四個 STEAM 課程系列：STEAM 智能車競賽、人工智能學習、3D 打印，以及機械人與太空科技。課程由初次探索逐步進階至實作項目。', path: '/steam-courses', label: '瀏覽所有課程' };
  if (/消息|新聞|展覽|獎項|港大|機電署|HKU|EMSD/.test(question)) return { text: '最新消息包括共同創辦人 Kelvin Chan 於機電工程署總部舉行的港大展覽中示範雙臂機械人、ARGUS 獲得創業資助，以及我們的 STEAM 教育活動。', path: '/news', label: '閱讀最新消息' };
  if (/公司|關於|團隊|創辦人|你們是誰/.test(question)) return { text: 'A.T.Matrix Studio Limited 是香港 STEAM 教育、工程及機械人團隊。我們設計循序漸進的學習路徑、提供實作科技服務，並研發以人為本的實體人工智能系統。', path: '/contact-us', label: '關於 A.T.Matrix' };
  return { text: '我暫時未能在網站資料中找到相符答案。您可以詢問四個 STEAM 課程系列、服務、ARGUS、空地雙臂機械人、AI 陪伴機械人、最新消息或聯絡方法。' };
}

function makeEnglishAnswer(question) {
  const query = normalise(question);
  const trackNames = (content.tracks || []).map(track => track.title);
  const serviceNames = (content.services || []).map(service => service.title);
  if (/contact|email|address|location|where|reach|collaborat|invest/.test(query)) return { text: 'Contact A.T.Matrix at steam@atmatrix-studio.com. Our studio is at Unit 1701, 17/F, Prosper Commercial Building, 9 Yin Chong Street, Mong Kok, Kowloon, Hong Kong.', path: '/contact-us', label: 'Contact & About Us' };
  if (/argus|cockpit|vr|teleop|leader arm|foot pedal/.test(query)) return { text: 'ARGUS combines VR visual feedback, bimanual leader arms and foot controls so one operator can control cameras, robot arms, a mobile base and lifting systems.', path: '/rnd#argus-control-platform', label: 'Explore ARGUS' };
  if (/bimanual|aerial ground|wheelbase|yolo|two arm/.test(query)) return { text: 'Our aerial-ground bimanual robot combines an independently steered wheelbase, two bimanual arm positions, dual lifting systems and two YOLO tracking heads.', path: '/rnd#aerial-ground-bimanual', label: 'View the robot plan' };
  if (/companion|robot pet|robot dog|penguin|emotion|follow owner/.test(query)) return { text: 'The AI Companion Robot begins with a robotic dog testbed for emotional interaction, owner following and safe social behaviour, with future support for other portable robot forms.', path: '/rnd#ai-companion-robot', label: 'View companion research' };
  if (/research|r&d|r and d|project|technology/.test(query)) return { text: 'Our main R&D priorities are ARGUS, the aerial-ground bimanual robot and the AI Companion Robot.', path: '/rnd', label: 'Research & Development' };
  if (/service|rental|3d print|prototype|camp|event/.test(query)) return { text: `Our current services are ${serviceNames.join(', ')}.`, path: '/services', label: 'View services' };
  if (/course|steam|stem|learn|class|track|student|coding|python|robotic|satellite|cad|electronic/.test(query)) return { text: `Our four STEAM tracks are ${trackNames.join('; ')}.`, path: '/steam-courses', label: 'Explore all courses' };
  if (/news|latest|exhibition|award|hku|emsd|hkust/.test(query)) return { text: 'Our latest stories include Kelvin Chan’s bimanual robotics demonstration at an HKU exhibition in EMSD Headquarters, ARGUS funding and STEAM education activities.', path: '/news', label: 'Read latest news' };
  if (/who|company|about|team|founder/.test(query)) return { text: 'A.T.Matrix Studio Limited is a Hong Kong STEAM education, engineering and robotics team.', path: '/contact-us', label: 'About A.T.Matrix' };
  return { text: 'Try asking about our four STEAM tracks, services, ARGUS, the bimanual robot, AI companion research, news or contact details.' };
}

export default function Chatbot() {
  const location = useLocation();
  const { isZh, language, localize } = useLanguage();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ role: 'assistant', text: localize(welcomeText(isZh)) }]);
  const inputRef = useRef(null);
  const suggestions = useMemo(() => localize(isZh ? ['甚麼是 ARGUS？', '介紹四個課程系列', '你們提供哪些服務？', '如何聯絡你們？'] : ['What is ARGUS?', 'Show the four course tracks', 'What services do you offer?', 'How can I contact you?']), [isZh, localize]);

  useEffect(() => { setMessages([{ role: 'assistant', text: localize(welcomeText(isZh)) }]); setInput(''); }, [language, isZh, localize]);
  if (location.pathname === '/admin') return null;

  const ask = question => {
    const value = question.trim(); if (!value) return;
    const answer = isZh
      ? localize(makeChineseAnswer(toTraditionalChinese(value)))
      : makeEnglishAnswer(value);
    setMessages(current => [...current, { role: 'user', text: value }, { role: 'assistant', ...answer }]);
    setInput('');
  };
  const submit = event => { event.preventDefault(); ask(input); };
  const ui = localize(isZh ? { title: 'A.T.Matrix 網站助理', note: '根據本網站儲存的資料回答', close: '關閉網站助理', open: '開啟網站助理', ask: '詢問 A.T.Matrix', field: '輸入問題', placeholder: '查詢 A.T.Matrix…', send: '傳送問題' } : { title: 'A.T.Matrix Assistant', note: 'Uses information stored on this website', close: 'Close website assistant', open: 'Open website assistant', ask: 'Ask A.T.Matrix', field: 'Ask a question', placeholder: 'Ask about A.T.Matrix…', send: 'Send question' });

  return <div className={`site-assistant ${open ? 'open' : ''}`}>
    {open && <section className="assistant-panel" aria-label={ui.title} data-section-nav="false">
      <header><div><span className="assistant-avatar assistant-avatar-header"><img src="./assets/assistant/atmatrix-assistant-character.png" alt="" /></span><div><strong>{ui.title}</strong><small>{ui.note}</small></div></div><button onClick={() => setOpen(false)} aria-label={ui.close}><FaTimes /></button></header>
      <div className="assistant-messages" aria-live="polite">{messages.length === 1 && <div className="assistant-character-welcome" aria-hidden="true"><span className="assistant-character-glow"></span><img src="./assets/assistant/atmatrix-assistant-character.png" alt="" /></div>}{messages.map((message, index) => <div className={`assistant-message-row ${message.role}`} key={`${message.role}-${index}`}>{message.role === 'assistant' && messages.length > 1 && <img className="assistant-message-character" src={message.path ? './assets/assistant/pose-presenting.png' : './assets/assistant/pose-thinking.png'} alt="" />}<div className={`assistant-message ${message.role}`}><p>{message.text}</p>{message.path && <Link to={message.path} onClick={() => setOpen(false)}>{message.label}</Link>}</div></div>)}</div>
      {messages.length === 1 && <div className="assistant-suggestions">{suggestions.map(item => <button key={item} onClick={() => ask(item)}>{item}</button>)}</div>}
      <form onSubmit={submit}><label className="sr-only" htmlFor="assistant-question">{ui.field}</label><input id="assistant-question" ref={inputRef} value={input} onChange={event => setInput(event.target.value)} placeholder={ui.placeholder} /><button aria-label={ui.send}><FaPaperPlane /></button></form>
    </section>}
    <button className="assistant-toggle" onClick={() => { setOpen(current => !current); window.setTimeout(() => inputRef.current?.focus(), 50); }} aria-expanded={open} aria-label={open ? ui.close : ui.open}>{open ? <FaTimes /> : <span className="assistant-avatar assistant-avatar-toggle"><img src="./assets/assistant/atmatrix-assistant-character.png" alt="" /></span>}<span>{open ? (isZh ? localize('關閉') : 'Close') : ui.ask}</span></button>
  </div>;
}
