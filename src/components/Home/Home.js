import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import Footer from '../Footer/Footer';
import { tracks as steamCourseTracks } from '../../pages/SteamCourses/SteamCourses';
import { newsArticles } from '../../pages/News/News';
import { withManagedTracks, withManagedServices, withManagedRnd, withManagedNews } from '../../content/managedContent';
import { FaArrowUp, FaRocket, FaPrint, FaMicrochip, FaRobot, FaSatellite, FaPalette, FaPlay, FaArrowLeft, FaArrowRight, FaBrain, FaCode, FaDog, FaCamera  } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';

const Home = () => {
  const { language, isZh, localize } = useLanguage();
  const copy = localize(isZh ? {
    welcome: '歡迎來到 A.T.Matrix', hero: '透過 STEAM 與機械人科技，培育明日創新人才', coursesButton: '探索課程', servicesButton: '查看服務', news: '最新消息', readNews: '閱讀完整消息', previousNews: '上一則消息', chooseNews: '選擇消息', nextNews: '下一則消息', showStory: '顯示消息', courses: '我們的 STEAM 課程', choosePath: '選擇您的學習路徑', pathways: 'STEAM 課程系列', level: '學術級別', selectedPath: '已選系列', whyTrack: '為何選擇這個系列？', levels: '項課程', courseDetails: '探索完整課程詳情', services: '我們的服務', servicesLabel: '我們的服務', selectedService: '已選服務', exploreServices: '探索我們的服務', rnd: '研究與開發', rndLabel: '研究與開發項目', selectedRnd: '已選研發項目', exploreProject: '查看項目詳情', videoFallback: '您的瀏覽器不支援這段影片。', exploreRnd: '探索研發項目', partners: '曾與我們合作的機構', logo: '標誌', team: '認識我們的團隊', role: '共同創辦人', scroll: '返回頁首'
  } : {
    welcome: 'Welcome to A.T.Matrix', hero: "Building Tomorrow's Innovators Through STEAM & Robotics", coursesButton: 'Explore Courses', servicesButton: 'View Services', news: 'Latest News', readNews: 'Read the full story', previousNews: 'Previous news story', chooseNews: 'Choose a news story', nextNews: 'Next news story', showStory: 'Show story', courses: 'Our STEAM Courses', choosePath: 'Choose Your Learning Pathway', pathways: 'STEAM course pathways', level: 'Academic level', selectedPath: 'Selected pathway', whyTrack: 'Why choose this track?', levels: 'courses', courseDetails: 'Explore full course details', services: 'Our Services', servicesLabel: 'Our services', selectedService: 'Selected service', exploreServices: 'Explore Our Services', rnd: 'Research & Development', rndLabel: 'Research and development projects', selectedRnd: 'Selected R&D project', exploreProject: 'Explore project details', videoFallback: 'Your browser does not support the video tag.', exploreRnd: 'Explore R&D', partners: 'Organizations We’ve Worked With', logo: 'logo', team: 'Meet Our Team', role: 'Co-founder', scroll: 'Scroll to top'
  });
  // Updated courses data to match your new offerings
  const courses = [
    {
      id: 1,
      title: "Basic AI Course",
      description: "Learn to use different free AI tools to generate various digital content. Create AI-generated art, music, and text.",
      image: "./assets/courses/basic-ai.jpeg",
      duration: "8 lessons",
    level: "Beginner",
    icon: <FaBrain />
    },
    {
    id: 2,
    title: "Intermediate AI Course",
    description: "Dive into programming with AI. Build your personal website using AI, learn to use AI agents for real-world tasks, and master prompt engineering.",
    image: "./assets/courses/intermediate-ai.jpeg",
    duration: "10 lessons",
    level: "Intermediate",
    icon: <FaCode />
    },
    {
    id:3,
    title: "Robotic Dog Course",
    description: "Explore the physics of robots and robotic dogs, and learn to program and control the Unitree GO2 robotic dog.",
    image: "./assets/courses/robotic-dog.jpeg",
    duration: "8 lessons",
    level: "Intermediate",
    icon: <FaDog />
    },
    {
    id: 4,
    title: "Python Programming Fundamentals",
    description: "Learn the basics of Python. Perfect for those with no prior coding experience who want to start their programming journey.",
    image: "./assets/courses/python-basics.jpg",
    duration: "8 weeks",
    level: "Beginner",
    icon: <FaCode />
    },
    {
    id: 5,
    title: "IoT with Raspberry Pi & Sensor Integration",
    description: "Dive into the Internet of Things using Raspberry Pi. Learn to connect and program various sensors.",
    image: "./assets/courses/raspberry-pi-iot.jpeg",
    duration: "12 weeks",
    level: "Intermediate",
    icon: <FaMicrochip />
    },
    {
    id: 6,
    title: "AI Computer Vision on Raspberry Pi",
    description: "Explore AI on the Raspberry Pi. Use Python and OpenCV to build computer vision projects.",
    image: "./assets/courses/raspberry-pi-vision.jpeg",
    duration: "6 weeks",
    level: "Advanced",
    icon: <FaCamera />
    },
    {
      id: 7,
      title: "3D Printing Pen Artistry",
      description: "Create stunning 3D artwork and designs using 3D printing pens. Learn freehand 3D modeling and artistic expression.",
      image: "./assets/courses/3d-pen.jpg",
      duration: "6 lessons",
      level: "Beginner",
      icon: <FaPalette />
    },
    {
      id: 8,
      title: "3D Printing Fundamentals",
      description: "Master the basics of 3D printing technology, from model slicing to product finishing. Perfect for intermediate learners.",
      image: "./assets/courses/3d-printing.jpg",
      duration: "8 lessons",
      level: "Intermediate",
      icon: <FaPrint />
    },
    {
      id: 9,
      title: "3D CAD Modeling Mastery",
      description: "Advanced 3D modeling and design using professional CAD software. Create personalized 3D models and prototypes.",
      image: "./assets/courses/cad-modeling.jpg",
      duration: "8 lessons",
      level: "Intermediate",
      icon: <FaRocket />
    },
    {
      id: 10,
      title: "Electronics & Circuit Design",
      description: "Learn electronic fundamentals, circuit design, and PCB creation. Build your own electronic devices.",
      image: "./assets/courses/electronics.jpg",
      duration: "10 lessons",
      level: "Intermediate",
      icon: <FaMicrochip />
    },
    {
      id: 11,
      title: "Robotics & Automation Engineering",
      description: "Design, build, and program robotic systems. Learn automation principles and industrial applications.",
      image: "./assets/courses/robotics.jpg",
      duration: "12 lessons",
      level: "Advanced",
      icon: <FaRobot />
    },
    {
      id: 12,
      title: "DIY Satellite Technology",
      description: "Build and program your own satellite systems. Understand orbital mechanics and space technology.",
      image: "./assets/courses/satellite.png",
      duration: "20 lessons",
      level: "Advanced",
      icon: <FaSatellite />
    },
    
  ];

  // Video Gallery States
  const [videos, setVideos] = useState([]);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isLoadingVideos, setIsLoadingVideos] = useState(true);
  const mainVideoRef = useRef(null);

const services = [
  {
    id: 1,
    title: "Unitree GO2 Robotic Dog Rental",
    description: "Rent the latest Unitree GO2 robotic dog for events or hands‑on learning.",
    image: "./assets/services/generated/robotic-dog-rental.webp",
    features: ["Hourly/Daily Rates", "Training Included", "Technical Support", "Perfect for Demos"]
  },
  {
    id: 2,
    title: "STEAM Camps & Events",
    description: "Customizable STEAM programs for all ages – from half‑day workshops to week‑long summer camps.",
    image: "./assets/services/generated/steam-camps-events.webp",
    features: ["Custom Programs", "All Materials Provided", "Certified Instructors", "Flexible Duration"]
  },
  {
    id: 3,
    title: "3D Printing Service",
    description: "Bring your designs to life with our professional FDM printing using PLA, PETG, and TPU filaments, plus high-resolution resin printing for detailed prototypes and production parts.",
    image: "./assets/services/generated/3d-printing-service.webp",
    features: ["FDM Printing", "Resin Printing", "Custom 3D Models", "Prototyping & Production"]
  },
  {
    id: 4,
    title: "Robotic Prototyping",
    description: "We develop automated systems & robotic solutions designed to your operational requirements from concept to integration.",
    image: "./assets/services/generated/robotic-prototyping.webp",
    features: ["Custom Designs", "System Integration", "Operational Solutions", "Automation"]
  }
];

  const rndProjects = [
    {
      id: 1,
      title: "Aerial-Ground Integrated Robotic System",
      description: "Hybrid robotic platforms that transition between aerial flight and ground operations for versatile mission capabilities.",
      image: "./assets/rnd/aerial-ground-robot.jpg",
    },
    {
      id: 2,
      title: "Robotic Arm System with AI Integration",
      description: "Intelligent robotic arms with precision control and AI-driven automation for various applications",
      image: "./assets/rnd/robotic-arm.jpg",
    },
    {
      id: 3,
      title: "Nano-Satellite Educational Kit Development",
      description: "Educational satellite kits that enable hands-on learning and research in space technology.",
      image: "./assets/rnd/nano-satellite.png",
    }
  ];

  const teamMembers = [
    {
      id: 1,
      name: "CHUM",
      role: "Co-founder",
      bio: [
        "BA(CCA) & BEd(VA) (EDUHK)",
        "AD in Visual Communication Design (PolyU)", 
        "Founder of Chum Studio Limited",
        "5 years working experience in design (HKEX, Tun Mun Councillor, Tunlees Jewellery Ltd, Sundick Watch Ltd, Shansum, Riscel)"
      ],
      image: "./assets/team/chum.jpeg",
      skills: ["Education", "Design", "Business Development"],
    },
    {
      id: 2,
      name: "Kelvin CHAN",
      role: "Co-founder",
      bio: [
        "BSc in Physics, minor in Astrophysics & Cosmology (HKUST)",
        "Former Student Researcher at European Organization for Nuclear Research (CERN)", 
        "Former Student Intern at Hong Kong Observatory (HKO)",
        "Former Team Leader at HKUST Robotics Team"
      ],
      image: "./assets/team/kelvin.jpg",
      skills: ["Mechatronics", "Web Development", "AI & Robotics"],
    },
    {
      id: 3,
      name: "Damon MO",
      role: "Co-founder",
      bio: [
        "BSc in Data Science (LU)",
        "AD in Information Technology (PolyU)", 
        "4 years experience in steam education industry",
        "Lead multiple student teams to win robotics competitions"
      ],
      image: "./assets/team/damon.jpg",
      skills: ["STEM Education", "Robotics Competitions", "Data Science"],
    },

     
    {
      id: 4,
      name: "Lucy LU",
      role: "Co-founder",
      bio: [
        "BSc in Innovation, Design and Technology (HKUST)",
        "Team member of HKUST Robotics Team", 
        "Designed Innovative products such as Independent Steering Wheelchair & AI shoulder pet robot",
        "Design 3D animations for University events & competitions"
      ],
      image: "./assets/team/lucy.jpg",
      skills: ["Education", "Design", "Innovation", "3D Animation"],
    }
    
  ];
  void courses; // Legacy source list retained temporarily for content reference.
  const displayedTracks = withManagedTracks(steamCourseTracks, language);
  const displayedServices = withManagedServices(services, language);
  const displayedRnd = withManagedRnd(rndProjects, language);
  const displayedNews = withManagedNews(newsArticles, language);

  const zhTeam = {
    1: { bio: ['香港教育大學文化與創意藝術及視覺藝術教育雙學位', '香港理工大學視覺傳意設計副學士', 'Chum Studio Limited 創辦人', '擁有五年設計工作經驗，曾服務企業及政府機構'], skills: ['教育', '設計', '業務發展'] },
    2: { bio: ['香港科技大學物理學學士，副修天體物理及宇宙學', '曾任歐洲核子研究組織（CERN）學生研究員', '曾於香港天文台實習', '前香港科技大學機械人隊隊長'], skills: ['機電一體化', '網頁開發', '人工智能與機械人'] },
    3: { bio: ['嶺南大學數據科學學士', '香港理工大學資訊科技副學士', '擁有四年 STEAM 教育行業經驗', '曾帶領多支學生隊伍於機械人比賽獲獎'], skills: ['STEM 教育', '機械人比賽', '數據科學'] },
    4: { bio: ['香港科技大學創新、設計與科技學士', '香港科技大學機械人隊隊員', '曾設計獨立轉向輪椅及 AI 肩膀寵物機械人等創新產品', '為大學活動及比賽製作 3D 動畫'], skills: ['教育', '設計', '創新', '3D 動畫'] }
  };
  const displayedTeam = teamMembers.map(member => isZh
    ? localize({ ...member, role: copy.role, ...zhTeam[member.id] })
    : member);

  const partnerOrganizations = [
    { name: isZh ? localize('香港民安隊') : 'Civil Aid Service', logo: './assets/partners/civil-aid-service.png' },
    { name: 'CapyWise Labs', logo: './assets/partners/capywise-labs.png' },
    { name: isZh ? localize('九龍塘學校') : 'Kowloon Tong School', logo: './assets/partners/kowloon-tong-school.png' },
    { name: isZh ? localize('香港大學') : 'The University of Hong Kong', logo: './assets/partners/hku.png', wide: true },
    { name: isZh ? localize('香港科技園公司') : 'Hong Kong Science and Technology Parks Corporation', logo: './assets/partners/hkstp.png', wide: true },
    { name: 'Chum Studio Limited', logo: './assets/partners/chum-studio.png', wide: true },
    { name: isZh ? localize('蘇浙小學') : 'Kiangsu-Chekiang School', logo: './assets/partners/kiangsu-chekiang-school.png' }
  ];

  const partnerRows = [
    partnerOrganizations.slice(0, 4),
    partnerOrganizations.slice(4)
  ];

  const trackBenefits = localize(isZh ? {
    'steam-car': '透過完整機械人挑戰，把電腦視覺、機械設計、導航及團隊競賽連結起來。',
    'ai-learning': '由掌握日常 AI 應用開始，逐步建立應用程式並理解機器學習的運作原理。',
    '3d-printing': '把創意構思轉化成實體作品，同時培養實用設計及製作技能。',
    'robotics-space': '在具挑戰性的衛星概念工程項目中，整合編程、CAD 及電子技術。'
  } : {
    'steam-car': 'Choose this pathway for a complete robotics challenge that connects computer vision, mechanical design, navigation and team competition.',
    'ai-learning': 'Choose this pathway to progress from confident everyday AI use to building applications and understanding how machine learning works.',
    '3d-printing': 'Choose this pathway to turn creative ideas into physical objects while developing practical design and fabrication skills.',
    'robotics-space': 'Choose this pathway to combine programming, CAD and electronics in an ambitious satellite-inspired engineering project.'
  });

  const [showScrollTop, setShowScrollTop] = useState(false);
  const [currentHomeNews, setCurrentHomeNews] = useState(0);
  const [isNewsPaused, setIsNewsPaused] = useState(false);
  const [activeTrackIntro, setActiveTrackIntro] = useState(displayedTracks[0].id);
  const [activeServiceIntro, setActiveServiceIntro] = useState(displayedServices[0].id);
  const [activeRndIntro, setActiveRndIntro] = useState(displayedRnd[0].id);
  const selectedTrackIntro = displayedTracks.find(track => track.id === activeTrackIntro) || displayedTracks[0];
  const selectedServiceIntro = displayedServices.find(service => service.id === activeServiceIntro) || displayedServices[0];
  const selectedRndIntro = displayedRnd.find(project => project.id === activeRndIntro) || displayedRnd[0];

  useEffect(() => {
    if (isNewsPaused) return undefined;
    const newsTimer = window.setInterval(() => {
      setCurrentHomeNews(current => (current + 1) % displayedNews.length);
    }, 6000);
    return () => window.clearInterval(newsTimer);
  }, [isNewsPaused, displayedNews.length]);

  // Load videos from JSON file
  useEffect(() => {
    const loadVideos = async () => {
      try {
        const response = await fetch('./videos/video-list.json');
        const data = await response.json();
        setVideos(data.videos || []);
      } catch (error) {
        console.error('Error loading videos:', error);
        setVideos([]);
      } finally {
        setIsLoadingVideos(false);
      }
    };
    
    loadVideos();
  }, []);

  // Video Gallery Functions
  const handleNextVideo = () => {
    setCurrentVideoIndex(prev => 
      prev === videos.length - 1 ? 0 : prev + 1
    );
  };

  const handlePrevVideo = () => {
    setCurrentVideoIndex(prev => 
      prev === 0 ? videos.length - 1 : prev - 1
    );
  };

  const handleThumbnailClick = (index) => {
    setCurrentVideoIndex(index);
  };

  const handleVideoEnded = () => {
    handleNextVideo();
  };

  const getVideoUrl = (filename) => {
    return `./videos/${filename}`;
  };

  const getThumbnailUrl = (thumbnail) => {
    return `./videos/thumbnails/${thumbnail}`;
  };

  // Update video source when currentVideoIndex changes
  useEffect(() => {
    if (mainVideoRef.current && videos.length > 0) {
      mainVideoRef.current.load();
    }
  }, [currentVideoIndex, videos]);

  // Show scroll-to-top button when scrolling down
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

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  

  // R&D video playback state
  const isServiceAnimating = false;
  const currentServiceSlide = 0;
  const totalServiceSlides = 0;
  const setIsServicePaused = () => {};
  const getCurrentSlideServices = () => [];
  const handlePrevServiceSlide = () => {};
  const handleNextServiceSlide = () => {};
  const goToServiceSlide = () => {};
  const rndRef = useRef(null);
  const videoRef = useRef(null);

  // Animation when section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Play video when section is visible
            if (videoRef.current) {
              videoRef.current.play().catch(error => {
                console.log('Video autoplay failed:', error);
              });
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    const section = rndRef.current;
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []);

  // Team Animation State
  const [teamVisible, setTeamVisible] = useState(false);
  const teamRef = useRef(null);

  // Team section animation when in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTeamVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    const section = teamRef.current;
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []);

  return (
    <div className="home">
      {/* Hero Section with Video Background */}
      <section className="hero">
        <div className="video-background">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="hero-video"
          >
            <source src="./assets/demo_video.webm" type="video/webm" />
            <source src="./assets/demo_video.mp4" type="video/mp4" />
            {copy.videoFallback}
          </video>
          <div className="video-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="logo-container">
            <img src="./assets/logo2.png" alt="A.T.Matrix Logo" className="logo" />
          </div>
          <h1>{copy.welcome}</h1>
          <p className="hero-subtitle">{copy.hero}</p>
          <div className="hero-buttons">
            <Link to="/steam-courses" className="btn btn-primary">{copy.coursesButton}</Link>
            <Link to="/services" className="btn btn-secondary">{copy.servicesButton}</Link>
          </div>
        </div>
      </section>

      {false && <>
      {/* Legacy video gallery retained for future use */}
      <section className="video-gallery-section">
        <div className="video-bg-pattern"></div>
        <div className="video-bg-overlay"></div>
        
        <div className="container">
          <div className="section-header">
            <h2>Our Video Gallery</h2>
          </div>

          {isLoadingVideos ? (
            <div className="video-loading">
              <div className="loading-spinner"></div>
              <p>Loading videos...</p>
            </div>
          ) : videos.length > 0 ? (
            <>
              {/* Main Video Player */}
              <div className="main-video-container">
                <div className="main-video-wrapper">
                  <video
                    ref={mainVideoRef}
                    key={videos[currentVideoIndex]?.id}
                    className="main-video-player"
                    onEnded={handleVideoEnded}
                    poster={getThumbnailUrl(videos[currentVideoIndex]?.thumbnail)}
                    controls
                  >
                    <source 
                      src={getVideoUrl(videos[currentVideoIndex]?.filename)} 
                      type="video/mp4" 
                    />
                    {copy.videoFallback}
                  </video>
                  
                  {/* Video Navigation Overlay */}
                  <div className="video-navigation-overlay">
                    <button 
                      className="video-nav-btn prev-btn"
                      onClick={handlePrevVideo}
                      aria-label="Previous video"
                    >
                      <FaArrowLeft />
                    </button>
                    
                    <div className="video-info">
                      <h3>{videos[currentVideoIndex]?.title}</h3>
                      <p>{videos[currentVideoIndex]?.description}</p>
                      <div className="video-meta">
                        <span className="video-duration">
                          ⏱️ {videos[currentVideoIndex]?.duration}
                        </span>
                        <span className="video-counter">
                          {currentVideoIndex + 1} / {videos.length}
                        </span>
                      </div>
                    </div>
                    
                    <button 
                      className="video-nav-btn next-btn"
                      onClick={handleNextVideo}
                      aria-label="Next video"
                    >
                      <FaArrowRight />
                    </button>
                  </div>
                </div>
              </div>

              {/* Video Thumbnails Grid */}
              <div className="video-thumbnails-grid">
                {videos.map((video, index) => (
                  <div 
                    key={video.id}
                    className={`video-thumbnail ${index === currentVideoIndex ? 'active' : ''}`}
                    onClick={() => handleThumbnailClick(index)}
                  >
                    <div className="thumbnail-image-container">
                      <img 
                        src={getThumbnailUrl(video.thumbnail)}
                        alt={video.title}
                        className="thumbnail-image"
                        onError={(e) => {
                          e.target.src = `https://via.placeholder.com/300x170/667eea/ffffff?text=${encodeURIComponent(video.title)}`;
                        }}
                      />
                      <div className="thumbnail-overlay">
                        <div className="play-icon">
                          <FaPlay />
                        </div>
                        <span className="duration-badge">{video.duration}</span>
                      </div>
                    </div>
                    <div className="thumbnail-info">
                      <h4>{video.title}</h4>
                      <p>{video.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="no-videos">
              <p>No videos available at the moment. Check back soon!</p>
            </div>
          )}
        </div>
      </section>
      </>}

      <section className="home-news-section" aria-labelledby="home-news-heading">
        <div className="container">
          <div className="section-header">
            <h2 id="home-news-heading">{copy.news}</h2>
          </div>

          <div
            className="home-news-loop"
            onMouseEnter={() => setIsNewsPaused(true)}
            onMouseLeave={() => setIsNewsPaused(false)}
            onFocus={() => setIsNewsPaused(true)}
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsNewsPaused(false); }}
          >
            <article className="home-news-feature" key={displayedNews[currentHomeNews].id}>
              <div className="home-news-image">
                <img src={displayedNews[currentHomeNews].image} alt={displayedNews[currentHomeNews].alt} />
                <span>{displayedNews[currentHomeNews].category}</span>
              </div>
              <div className="home-news-content">
                <time>{displayedNews[currentHomeNews].date}</time>
                <h3>{displayedNews[currentHomeNews].title}</h3>
                <p>{displayedNews[currentHomeNews].excerpt}</p>
                <Link to="/news">{copy.readNews} <FaArrowRight /></Link>
              </div>
            </article>

            <div className="home-news-controls">
              <button onClick={() => setCurrentHomeNews(current => current === 0 ? displayedNews.length - 1 : current - 1)} aria-label={copy.previousNews}><FaArrowLeft /></button>
              <div className="home-news-dots" aria-label={copy.chooseNews}>
                {displayedNews.map((article, index) => (
                  <button key={article.id} className={index === currentHomeNews ? 'active' : ''} onClick={() => setCurrentHomeNews(index)} aria-label={`${copy.showStory} ${index + 1}: ${article.title}`} aria-current={index === currentHomeNews ? 'true' : undefined}></button>
                ))}
              </div>
              <button onClick={() => setCurrentHomeNews(current => (current + 1) % displayedNews.length)} aria-label={copy.nextNews}><FaArrowRight /></button>
            </div>
          </div>
        </div>
        <img className="home-hero-mascot" src="./assets/assistant/pose-presenting.png" alt="" aria-hidden="true" />
      </section>

      {/* Current STEAM course tracks */}
      <section id="courses" className="courses-section">
        <div className="courses-bg-pattern"></div>
        <div className="courses-bg-overlay"></div>

        <div className="container">
          <div className="section-header">
            <h2>{copy.courses}</h2>
          </div>

          <div className="track-introduction">
            <h3>{copy.choosePath}</h3>
            <div className="track-timeline-list" role="tablist" aria-label={copy.pathways}>
              {displayedTracks.map((track) => (
                <div
                  role="tab"
                  tabIndex="0"
                  aria-selected={activeTrackIntro === track.id}
                  aria-controls="track-introduction-panel"
                  className={`track-timeline ${activeTrackIntro === track.id ? 'active' : ''}`}
                  key={track.id}
                  onClick={() => setActiveTrackIntro(track.id)}
                  onMouseEnter={() => setActiveTrackIntro(track.id)}
                  onFocus={() => setActiveTrackIntro(track.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setActiveTrackIntro(track.id);
                    }
                  }}
                  style={{ '--timeline-color': track.color }}
                >
                  <span className="timeline-track-name"><small>{track.number}</small>{track.title}</span>
                  <span className="timeline-levels">
                    {track.courses.map((course) => (
                      <span className="timeline-level" key={course.title} tabIndex="0" aria-label={`${course.academicLevel}: ${course.title}`}>
                        <i></i><b>{course.levelCode}</b>
                        <span className="timeline-course-popover" role="tooltip">
                          <img src={course.image} alt="" />
                          <span><small>{course.academicLevel}</small><strong>{course.title}</strong><em>{course.summary}</em></span>
                        </span>
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>

            <div className="track-introduction-panel" id="track-introduction-panel" role="tabpanel" style={{ '--timeline-color': selectedTrackIntro.color }}>
              <div><span>{copy.selectedPath}</span><h3>{selectedTrackIntro.title}</h3></div>
              <p>{selectedTrackIntro.description}</p>
              <div className="track-why"><strong>{copy.whyTrack}</strong><p>{trackBenefits[selectedTrackIntro.id]}</p></div>
            </div>
          </div>

          <div className="home-course-tracks">
            {displayedTracks.map((track) => (
              <article className="home-course-track" key={track.id} style={{ '--home-track-color': track.color }}>
                <header className="home-track-header">
                  <span>{track.number}</span>
                  <h3>{track.title}</h3>
                  <p>{track.courses.length} {copy.levels}</p>
                </header>

                <div className="home-track-courses">
                  {track.courses.map((course, index) => (
                    <Link className="home-track-course" to={`/steam-courses#${track.id}`} key={course.title}>
                      <div className="home-track-course-image">
                        <img src={course.image} alt="" loading="lazy" />
                        <span>{course.academicLevel}</span>
                      </div>
                      <div>
                        <h4>{course.title}</h4>
                        <p>{course.summary}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="view-all-courses">
            <Link to="/steam-courses" className="btn-view-all">{copy.courseDetails}</Link>
          </div>
        </div>
      </section>

      <section id="services" className="services-section dark-theme">
        <div className="services-bg-pattern"></div>
        <div className="services-bg-overlay"></div>
        
        <div className="container">
          <div className="section-header">
            <h2>{copy.services}</h2>
          </div>

          <div className="home-interactive-overview home-interactive-overview-large">
            <div className="home-interactive-tabs" role="tablist" aria-label={copy.servicesLabel}>
              {displayedServices.map((service, index) => (
                <div
                  key={service.id}
                  className={`home-interactive-tab ${activeServiceIntro === service.id ? 'active' : ''}`}
                  role="tab"
                  tabIndex="0"
                  aria-selected={activeServiceIntro === service.id}
                  onMouseEnter={() => setActiveServiceIntro(service.id)}
                  onFocus={() => setActiveServiceIntro(service.id)}
                  onClick={() => setActiveServiceIntro(service.id)}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{service.title}</strong>
                </div>
              ))}
            </div>
            <div className="home-interactive-panel" role="tabpanel">
              <img src={selectedServiceIntro.image} alt="" />
              <div><small>{copy.selectedService}</small><h3>{selectedServiceIntro.title}</h3><p>{selectedServiceIntro.description}</p></div>
              <ul>{selectedServiceIntro.features.map(feature => <li key={feature}>✓ {feature}</li>)}</ul>
            </div>
          </div>
          
          <div 
            className="services-carousel"
            onMouseEnter={() => setIsServicePaused(true)}
            onMouseLeave={() => setIsServicePaused(false)}
          >
            <div className={`services-slide-container ${isServiceAnimating ? 'animating' : ''}`}>
              {getCurrentSlideServices().map((service, index) => (
                <div 
                  key={service.id} 
                  className="service-card"
                  style={{ 
                    animationDelay: `${index * 0.1}s`,
                    transition: 'transform 0.7s ease, opacity 0.7s ease'
                  }}
                >
                  <div className="service-image-container">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="service-image"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/400x300/374151/9ca3af?text=${encodeURIComponent(service.title)}`;
                      }}
                    />
                  </div>
                  <div className="service-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <div className="service-features">
                      {service.features.map((feature, idx) => (
                        <span key={idx} className="feature-tag">✓ {feature}</span>
                      ))}
                    </div>
                    
                  </div>
                </div>
              ))}
            </div>
            
            {/* Navigation Arrows */}
            <button className="carousel-btn carousel-prev" onClick={handlePrevServiceSlide}>
              ‹
            </button>
            <button className="carousel-btn carousel-next" onClick={handleNextServiceSlide}>
              ›
            </button>

            {/* Navigation Arrows - positioned further away */}
            <button className="carousel-btn service-carousel-prev" onClick={handlePrevServiceSlide}>
              ‹
            </button>
            <button className="carousel-btn service-carousel-next" onClick={handleNextServiceSlide}>
              ›
            </button>

            {/* Indicators */}
            <div className="carousel-indicators">
              {Array.from({ length: totalServiceSlides }).map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentServiceSlide ? 'active' : ''}`}
                  onClick={() => goToServiceSlide(index)}
                />
              ))}
            </div>
          </div>

          {/* View All Services Button */}
          <div className="view-all-services">
            <Link to="/services" className="btn-view-all">
              {copy.exploreServices} <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section ref={rndRef} className="rnd-section with-video">
        {/* Background Elements */}
        <div className="rnd-bg-pattern"></div>
        <div className="rnd-bg-overlay"></div>
        
        <div className="container">
          <div className="section-header">
            <h2>{copy.rnd}</h2>
          </div>

          <div className="home-interactive-overview home-interactive-overview-large">
            <div className="home-interactive-tabs" role="tablist" aria-label={copy.rndLabel}>
              {displayedRnd.map((project, index) => (
                <div
                  key={project.id}
                  className={`home-interactive-tab ${activeRndIntro === project.id ? 'active' : ''}`}
                  role="tab"
                  tabIndex="0"
                  aria-selected={activeRndIntro === project.id}
                  onMouseEnter={() => setActiveRndIntro(project.id)}
                  onFocus={() => setActiveRndIntro(project.id)}
                  onClick={() => setActiveRndIntro(project.id)}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{project.title}</strong>
                </div>
              ))}
            </div>
            <div className="home-interactive-panel rnd-interactive-panel" role="tabpanel">
              <img src={selectedRndIntro.image} alt="" />
              <div><small>{copy.selectedRnd}</small><h3>{selectedRndIntro.title}</h3><p>{selectedRndIntro.description}</p></div>
              <Link to="/rnd">{copy.exploreProject} <FaArrowRight /></Link>
            </div>
          </div>

          {/* R&D Testing Video - Directly after section header */}
          <div className="rnd-video-container">
            <div className="video-wrapper">
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                className="rnd-video"
                poster="./videos/thumbnails/real_AG.png"
              >
                <source src="./videos/testing-demo.mp4" type="video/mp4" />
                {copy.videoFallback}
              </video>
            </div>
          </div>

          {/* View More Details Button */}
          <div className="view-all-rnd">
            <Link to="/rnd" className="btn-view-all">
              {copy.exploreRnd} <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="partners-section" aria-labelledby="partners-heading">
        <div className="container partners-container">
          <div className="section-header partners-header">
            <h2 id="partners-heading">{copy.partners}</h2>
          </div>

          <div className="partner-marquees">
            {partnerRows.map((row, rowIndex) => (
              <div className="partner-marquee" key={rowIndex}>
                <div className={`partner-marquee-track ${rowIndex === 1 ? 'partner-marquee-reverse' : ''}`}>
                  {[...row, ...row].map((organization, index) => (
                    <div className="partner-logo-item" key={`${organization.name}-${index}`} aria-hidden={index >= row.length}>
                      <img src={organization.logo} alt={index < row.length ? `${organization.name} ${copy.logo}` : ''} loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={teamRef} className="team-section">
        <div className="container">
          <div className="section-header">
            <h2>{copy.team}</h2>
          </div>
          
          <div className="team-grid">
            {displayedTeam.map((member, index) => (
              <div 
                key={member.id} 
                className={`team-card ${teamVisible ? 'visible' : ''}`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="team-image-container">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="team-image"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/300x300/667eea/ffffff?text=${encodeURIComponent(member.name.split(' ')[0])}`;
                    }}
                  />
                </div>
                
                <div className="team-content">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <div className="team-bio">
                    <ul>
                      {member.bio.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="team-skills">
                    {member.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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

      <Footer />
    </div>
  );
};

export default Home;
