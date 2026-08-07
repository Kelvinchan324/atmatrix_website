import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import { FaArrowUp, FaRocket, FaPrint, FaMicrochip, FaRobot, FaSatellite, FaPalette, FaPlay, FaArrowLeft, FaArrowRight, FaBrain, FaCode, FaDog, FaCamera  } from 'react-icons/fa';

const Home = () => {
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
    image: "./assets/courses/robotic-dog.jpeg",
    features: ["Hourly/Daily Rates", "Training Included", "Technical Support", "Perfect for Demos"]
  },
  {
    id: 2,
    title: "STEAM Camps & Events",
    description: "Customizable STEAM programs for all ages – from half‑day workshops to week‑long summer camps.",
    image: "./assets/services/steam_event.jpeg",
    features: ["Custom Programs", "All Materials Provided", "Certified Instructors", "Flexible Duration"]
  },
  {
    id: 3,
    title: "3D Printing Service",
    description: "Bring your designs to life with our professional FDM printing using PLA, PETG, and TPU filaments, plus high-resolution resin printing for detailed prototypes and production parts.",
    image: "./assets/services/3d-printing-service.jpg",
    features: ["FDM Printing", "Resin Printing", "Custom 3D Models", "Prototyping & Production"]
  },
  {
    id: 4,
    title: "Laser Engraving",
    description: "Create precise, permanent markings on various materials including wood, fabric, and leather. Ideal for custom gifts, branding, and industrial applications.",
    image: "./assets/services/laser-engraving.jpg",
    features: ["Permanent Markings", "Custom Branding", "Wood/Fabric/Leather"]
  },
  {
    id: 5,
    title: "CNC Machining",
    description: "Our 3-axis CNC machining capabilities deliver precision parts from both wood and metal materials.",
    image: "./assets/services/cnc-machining.jpg",
    features: ["3-Axis Milling", "Wood / Metal", "Custom Part Fabrication"]
  },
  {
    id: 6,
    title: "Robotic Prototyping",
    description: "We develop automated systems & robotic solutions designed to your operational requirements from concept to integration.",
    image: "./assets/services/robotic-prototyping.jpg",
    features: ["Custom Designs", "System Integration", "Operational Solutions", "Automation"]
  }
];

  const rndProjects = [
    {
      id: 1,
      title: "Aerial-Ground Integrated Robotic System",
      description: "Hybrid robotic platforms that transition between aerial flight and ground operations for versatile mission capabilities.",
    },
    {
      id: 2,
      title: "Robotic Arm System with AI Integration",
      description: "Intelligent robotic arms with precision control and AI-driven automation for various applications",
    },
    {
      id: 3,
      title: "Nano-Satellite Educational Kit Development",
      description: "Educational satellite kits that enable hands-on learning and research in space technology.",
    }
  ];

  const teamMembers = [
    {
      id: 1,
      name: "CHUM",
      role: "Chief Executive Officer",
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
      role: "Chief Technology Officer",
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
      role: "Chief Marketing Officer",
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
      role: "Chief Operating Officer",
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

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const carouselRef = useRef(null);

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
  

  // Courses per slide based on screen size
  const getCoursesPerSlide = () => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  };

  const [coursesPerSlide, setCoursesPerSlide] = useState(getCoursesPerSlide());

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setCoursesPerSlide(getCoursesPerSlide());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate total slides
  const totalSlides = Math.ceil(courses.length / coursesPerSlide);

  // Smooth auto-scroll functionality
  useEffect(() => {
    if (isPaused || isAnimating) return;

    const interval = setInterval(() => {
      setIsAnimating(true);
      setCurrentSlide(current => current === totalSlides - 1 ? 0 : current + 1);
      setTimeout(() => setIsAnimating(false), 700);
    }, 5000);

    return () => clearInterval(interval);
  }, [totalSlides, isPaused, isAnimating]);

  const handleNextSlide = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setCurrentSlide(current => 
      current === totalSlides - 1 ? 0 : current + 1
    );
    
    setTimeout(() => setIsAnimating(false), 700);
  };

  const handlePrevSlide = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setCurrentSlide(current => 
      current === 0 ? totalSlides - 1 : current - 1
    );
    
    setTimeout(() => setIsAnimating(false), 700);
  };

  const goToSlide = (index) => {
    if (isAnimating || index === currentSlide) return;
    
    setIsAnimating(true);
    setCurrentSlide(index);
    
    setTimeout(() => setIsAnimating(false), 700);
  };

  // Get courses for current slide
  const getCurrentSlideCourses = () => {
    const startIndex = currentSlide * coursesPerSlide;
    return courses.slice(startIndex, startIndex + coursesPerSlide);
  };

  // Services per slide based on screen size
  const getServicesPerSlide = () => {
    if (typeof window === 'undefined') return 2;
    if (window.innerWidth < 768) return 1;
    return 2;
  };

  // Services carousel state
  const [currentServiceSlide, setCurrentServiceSlide] = useState(0);
  const [isServicePaused, setIsServicePaused] = useState(false);
  const [isServiceAnimating, setIsServiceAnimating] = useState(false);
  const [servicesPerSlide, setServicesPerSlide] = useState(getServicesPerSlide());

  // Handle window resize for services
  useEffect(() => {
    const handleResize = () => {
      setServicesPerSlide(getServicesPerSlide());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate total service slides
  const totalServiceSlides = Math.ceil(services.length / servicesPerSlide);

  // Smooth auto-scroll functionality for services
  useEffect(() => {
    if (isServicePaused || isServiceAnimating) return;

    const interval = setInterval(() => {
      setIsServiceAnimating(true);
      setCurrentServiceSlide(current => current === totalServiceSlides - 1 ? 0 : current + 1);
      setTimeout(() => setIsServiceAnimating(false), 700);
    }, 5000);

    return () => clearInterval(interval);
  }, [totalServiceSlides, isServicePaused, isServiceAnimating]);

  const handleNextServiceSlide = () => {
    if (isServiceAnimating) return;
    
    setIsServiceAnimating(true);
    setCurrentServiceSlide(current => 
      current === totalServiceSlides - 1 ? 0 : current + 1
    );
    
    setTimeout(() => setIsServiceAnimating(false), 700);
  };

  const handlePrevServiceSlide = () => {
    if (isServiceAnimating) return;
    
    setIsServiceAnimating(true);
    setCurrentServiceSlide(current => 
      current === 0 ? totalServiceSlides - 1 : current - 1
    );
    
    setTimeout(() => setIsServiceAnimating(false), 700);
  };

  const goToServiceSlide = (index) => {
    if (isServiceAnimating || index === currentServiceSlide) return;
    
    setIsServiceAnimating(true);
    setCurrentServiceSlide(index);
    
    setTimeout(() => setIsServiceAnimating(false), 700);
  };

  // Get services for current slide
  const getCurrentSlideServices = () => {
    const startIndex = currentServiceSlide * servicesPerSlide;
    return services.slice(startIndex, startIndex + servicesPerSlide);
  };

  // R&D Animation State
  const [isVisible, setIsVisible] = useState(false);
  const rndRef = useRef(null);
  const videoRef = useRef(null);

  // Animation when section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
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
      <Header />
      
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
            Your browser does not support the video tag.
          </video>
          <div className="video-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="logo-container">
            <img src="./assets/logo2.png" alt="A.T.Matrix Logo" className="logo" />
          </div>
          <h1>Welcome to A.T.Matrix</h1>
          <p className="hero-subtitle">Building Tomorrow's Innovators Through <span className="highlight">STEAM & Robotics</span></p>
          <div className="hero-buttons">
            <Link to="/steam-courses" className="btn btn-primary">Explore Courses</Link>
            <Link to="/services" className="btn btn-secondary">View Services</Link>
          </div>
        </div>
      </section>

      {/* Video Gallery Section - Added before Courses */}
      <section className="video-gallery-section">
        <div className="video-bg-pattern"></div>
        <div className="video-bg-overlay"></div>
        
        <div className="container">
          <div className="section-header">
            <h2>Our Video Gallery</h2>
            <p>See our work in action through our latest videos (Click to play)</p>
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
                    Your browser does not support the video tag.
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

      {/* Courses Carousel Section with Background */}
      <section id="courses" className="courses-section">
        {/* Background Elements */}
        <div className="courses-bg-pattern"></div>
        <div className="courses-bg-overlay"></div>
        
        <div className="container">
          <div className="section-header">
            <h2>Our STEAM Courses</h2>
            <p>Where theory meets hands-on learning for real-world innovation</p>
          </div>
          
          <div 
            className="courses-carousel"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            ref={carouselRef}
          >
            <div className={`courses-slide-container ${isAnimating ? 'animating' : ''}`}>
              {getCurrentSlideCourses().map((course, index) => (
                <div 
                  key={course.id} 
                  className="course-card"
                  style={{ 
                    animationDelay: `${index * 0.1}s`,
                    transition: 'transform 0.7s ease, opacity 0.7s ease'
                  }}
                >
                  <div className="course-icon-header">
                    <div className="course-main-icon">
                      {course.icon}
                    </div>
                    <div className="course-badge">{course.level}</div>
                  </div>
                  <div className="course-image-container">
                    <img 
                      src={course.image} 
                      alt={course.title}
                      className="course-image"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/400x300/667eea/ffffff?text=${encodeURIComponent(course.title)}`;
                      }}
                    />
                  </div>
                  <div className="course-content">
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                    <div className="course-meta">
                      <span className="duration">📅 {course.duration}</span>
                      <span className="level">🎯 {course.level}</span>
                    </div>
                    <Link to="/steam-courses" className="course-btn">Learn More</Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button className="carousel-btn carousel-prev" onClick={handlePrevSlide}>
              ‹
            </button>
            <button className="carousel-btn carousel-next" onClick={handleNextSlide}>
              ›
            </button>

            {/* Indicators */}
            <div className="carousel-indicators">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                />
              ))}
            </div>
          </div>

          {/* View All Courses Button */}
          <div className="view-all-courses">
            <Link to="/steam-courses" className="btn-view-all">
              View All Courses 
            </Link>
          </div>
        </div>
      </section>

      <section id="services" className="services-section dark-theme">
        <div className="services-bg-pattern"></div>
        <div className="services-bg-overlay"></div>
        
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p>Transforming your innovative ideas into reality with our manufacturing services</p>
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
              View All Services 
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
            <h2>Research & Development</h2>
            <p>Innovation Driven by Research</p>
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
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          {/* R&D Projects Cards */}
          <div className="rnd-projects">
            {rndProjects.map((project, index) => (
              <div 
                key={project.id} 
                className={`rnd-card ${isVisible ? 'visible' : ''}`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="rnd-icon">
                  {project.icon}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            ))}
          </div>
          
          {/* View More Details Button */}
          <div className="view-all-rnd">
            <Link to="/rnd" className="btn-view-all">
              View R&D Details
            </Link>
          </div>
        </div>
      </section>

      <section ref={teamRef} className="team-section">
        <div className="container">
          <div className="section-header">
            <h2>Meet Our Team</h2>
          </div>
          
          <div className="team-grid">
            {teamMembers.map((member, index) => (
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
          aria-label="Scroll to top"
        >
          <FaArrowUp />
        </button>
      )}

      <Footer />
    </div>
  );
};

export default Home;
