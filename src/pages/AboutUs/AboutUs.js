import React, { useState, useEffect } from 'react'; // Added useState and useEffect imports
import './AboutUs.css';
import Footer from '../../components/Footer/Footer';
import { FaArrowUp, FaAward } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';

const AboutUs = () => {
  const [showScrollTop, setShowScrollTop] = useState(false); // Added useState
  const { isZh, localize } = useLanguage();
  const copy = localize(isZh ? {
    section: '關於 A.T Matrix Studio Limited', title: '關於 A.T Matrix Studio Limited', story: '我們的故事', values: '我們的價值觀', cofounders: '共同創辦人', role: '共同創辦人', scroll: '返回頁首',
    storyOne: 'A.T.Matrix 的成立願景，是連繫 STEAM 教育中的理論知識與實際應用。我們相信，當具創意的人才能夠接觸先進製造技術，並獲得專業指導時，真正的創新便會發生。',
    storyTwo: '我們紮根香港，由一群熱愛教育與工程的夥伴逐步發展成綜合創新團隊，提供由入門課程、專業製造服務，以至前沿機械人研發項目等不同方案。',
    valuesList: ['透過親身實踐推動創新', '跨專業協作']
  } : {
    section: 'About Matrix', title: 'About A.T Matrix Studio Limited', story: 'Our Story', values: 'Our Values', cofounders: 'Co-founders', role: 'Co-founder', scroll: 'Scroll to top',
    storyOne: 'A.T.Matrix was founded with a vision to bridge the gap between theoretical knowledge and practical application in STEAM education. We believe that true innovation happens when creative minds have access to advanced manufacturing technologies and expert guidance.',
    storyTwo: "Based in Hong Kong, we've grown from a passionate team of educators and engineers into a comprehensive innovation hub, offering everything from beginner-friendly courses to professional manufacturing services and cutting-edge research projects.",
    valuesList: ['Innovation through hands-on learning', 'Collaboration across disciplines']
  });

  // Scroll functionality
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

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const companyInfo = { values: copy.valuesList };

  const teamMembers = [
    {   
      id: 1,
      name: "CHUM",
      role: "Co-founder",
      bio: "Creative educator and designer with 5+ years experience in the creative industry. Founder of Chum Studio Limited, working with major clients including HKEX, Tuen Mun District Council, Tunlees Jewellery, Sundick Watch, Shansum, and Riscel. Passionate about bridging the gap between art, design, and technology education.",
      bioZh: "創意教育工作者及設計師，擁有超過五年創意產業經驗，亦是 Chum Studio Limited 創辦人。曾與香港交易所、屯門區議會、Tunlees Jewellery、Sundick Watch、Shansum 及 Riscel 等企業和機構合作，致力連繫藝術、設計與科技教育，創造更有意義的學習體驗。",
      education: [
        "BA(CCA) & BEd(VA) - The Education University of Hong Kong",
        "Associate Degree in Visual Communication Design - Hong Kong Polytechnic University"
      ],
      expertise: ["STEAM Education", "Design Thinking", "Business Development", "Creative Direction"],
      achievements: [
        "Founded successful design studio",
        "Worked with major corporate and government clients",
        "Developed innovative educational approaches"
      ],
      quote: "Bridging the gap between art, design, and technology education to create meaningful learning experiences.",
      image: "./assets/team/chum.jpeg",
    },
    {
      id: 2,
      name: "Kelvin CHAN",
      role: "Co-founder",
      bio: "Physics researcher and robotics expert with extensive experience at CERN and leading the HKUST Robotics Team. Specializes in advancing robotics and AI applications for education and industry. Passionate about transforming complex technology into accessible learning experiences.",
      bioZh: "物理研究員及機械人專家，曾於歐洲核子研究組織（CERN）參與研究，並具備帶領香港科技大學機械人隊的豐富經驗。專長是推動機械人及人工智能在教育與產業上的應用，並將複雜科技轉化成容易理解及具影響力的學習體驗。",
      education: [
        "BSc in Physics with minors in Astrophysics & Cosmology - HKUST",
        "Research experience at CERN (European Organization for Nuclear Research)"
      ],
      expertise: ["Robotics Engineering", "AI & Machine Learning", "Research & Development", "Software Architecture"],
      achievements: [
        "Contributed to cutting-edge research at CERN",
        "Led HKUST Robotics Team to competition successes",
        "Developed multiple robotics and AI projects"
      ],
      quote: "Transforming complex technology into accessible, impactful learning experiences for the next generation.",
      image: "./assets/team/kelvin.jpg",
    },
    {
      id: 3,
      name: "Damon MO",
      role: "Co-founder",
      bio: "Data scientist and STEM educator with 4+ years in the STEAM education industry. Successfully led multiple student teams to championship victories in regional and national robotics competitions. Expert in developing engaging STEM curriculum that combines technical skills with creative problem-solving.",
      bioZh: "數據科學家及 STEM 教育工作者，在 STEAM 教育行業擁有超過四年經驗，曾帶領多支學生隊伍於地區及全國機械人比賽中奪冠。擅長設計兼具技術訓練與創意思維的 STEM 課程，透過實作學習及真實挑戰培育新一代創新人才。",
      education: [
        "BSc in Data Science - Lingnan University",
        "Associate Degree in Information Technology - Hong Kong Polytechnic University"
      ],
      expertise: ["STEM Education", "Competition Strategy", "Data Analysis", "Digital Marketing"],
      achievements: [
        "Led teams to multiple robotics competition wins",
        "Developed comprehensive STEM curricula",
        "4+ years industry experience"
      ],
      quote: "Empowering the next generation of innovators through hands-on learning and real-world challenges.",
      image: "./assets/team/damon.jpg",
    },

    
    {
      id: 4,
      name: "Lucy LU",
      role: "Co-founder",
      bio: "Innovation designer and robotics enthusiast from HKUST with expertise in product design and 3D animation. Designed groundbreaking products including an Independent Steering Wheelchair for enhanced mobility and an AI-powered Shoulder Pet Robot. Specializes in transforming complex technical concepts into accessible, user-friendly designs.",
      bioZh: "畢業於香港科技大學的創新設計師及機械人愛好者，專長涵蓋產品設計及 3D 動畫。曾設計獨立轉向輪椅及 AI 肩膀寵物機械人等創新產品，擅長將複雜技術概念轉化成易用、貼近使用者需要的設計方案。",
      education: [
        "BSc in Innovation, Design and Technology - HKUST"
      ],
      expertise: ["Product Design", "3D Animation", "Innovation Strategy", "Project Management"],
      achievements: [
        "Designed innovative assistive technology products",
        "Created animations for university events and competitions",
        "Active contributor to HKUST Robotics Team" 
      ],
      quote: "Turning innovative ideas into tangible solutions that make a real difference in people's lives.",
      image: "./assets/team/lucy.jpg",
    } 
    
  ];

  return (
    <div className="about-us">
      
      {/* Hero Section with Video Background */}
      <section className="hero" data-section-title={copy.section}>
        <div className="video-background">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="hero-video"
          >
            <source src="./assets/demo_video.mp4" type="video/mp4" />
            {isZh ? localize('您的瀏覽器不支援影片播放。') : 'Your browser does not support the video tag.'}
          </video>
          <div className="video-overlay"></div>
        </div>
        <div className="hero-content">
          <h1>{copy.title}</h1>
        </div>
      </section>

      {/* Company Overview */}
      <section className="company-overview-compact" data-section-nav="false">
        <div className="container">
          <div className="compact-overview-grid">
            <div className="compact-overview-image">
              <img 
                src="./assets/about/company-overview.jpg" 
                alt={isZh ? localize('A.T.Matrix 創新工作室') : 'A.T.Matrix Innovation Hub'}
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/600x400/667eea/ffffff?text=A.T.Matrix+Innovation`;
                }}
              />
            </div>
            
            <div className="compact-overview-content">
              <div className="compact-section">
                <h2>{copy.story}</h2>
                <p>{copy.storyOne}</p>
                <br />
                <p>{copy.storyTwo}</p>
              </div>

              <div className="compact-values">
                <h3>{copy.values}</h3>
                <div className="values-tags">
                  {companyInfo.values.map((value, index) => (
                    <span key={index} className="value-tag">
                      <FaAward className="value-icon" />
                      {value}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Team Member Sections */}
      {teamMembers.map((member, index) => (
        <section 
          key={member.id} 
          className={`detailed-member-section ${index % 2 === 0 ? 'left-image' : 'right-image'}`}
          data-section-title={index === 0 ? copy.cofounders : undefined}
          data-section-nav={index === 0 ? undefined : 'false'}
        >
          <div className="container">
            <div className="detailed-member-grid">
              <div className="detailed-member-image">
                <img 
                  src={member.image} 
                  alt={member.name}
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/400x500/667eea/ffffff?text=${encodeURIComponent(member.name.split(' ')[0])}`;
                  }}
                />
              </div>
              
              <div className="detailed-member-content">
                <div className="member-header-detailed">
                  <h3>{member.name}</h3>
                  <p className="member-role-detailed">{copy.role}</p>
                </div>

                <div className="member-bio-detailed">
                  <p>{isZh ? localize(member.bioZh) : member.bio}</p>
                </div>

              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Footer - Moved outside the team members map */}
      <Footer />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button 
          className="scroll-to-top"
          onClick={scrollToTop}
          aria-label={copy.scroll}
        >
          <FaArrowUp />
        </button>
      )}
    </div>
  );
};

export default AboutUs;
