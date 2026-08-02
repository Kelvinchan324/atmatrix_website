import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaArrowUp, FaPrint, FaFire, FaCogs, FaRobot, FaCheck, FaPlay, FaPause, FaMousePointer, FaArrowLeft, FaArrowRight, FaDog, FaCalendarAlt } from 'react-icons/fa';
import './Services.css';
import Footer from '../../components/Footer/Footer';

const Services = () => {
  const location = useLocation();
  const [activeService, setActiveService] = useState('3d-printing');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef(null);

  // Scroll to section when hash is present in URL
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          });
        }, 100);
      }
    }
  }, [location]);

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


const services = [
  // 1. Unitree GO2 Robotic Dog Rental
  {
    id: 'go2-rental',
    title: 'Unitree GO2 Robotic Dog Rental',
    icon: <FaDog />,
    description: 'Rent the latest Unitree GO2 robotic dog for events or hands‑on learning',
    fullDescription: 'Experience cutting‑edge robotics with our Unitree GO2 rental service. Perfect for tech demonstrations, educational workshops, corporate events, and research projects. Includes a brief training session and full technical support.',
    image: "./assets/courses/robotic-dog.jpeg",
    features: [
      'Hourly/Daily/Weekly Rates',
      'Training Session Included',
      'Technical Support',
      'Perfect for Demos & Events'
    ],
    specifications: {
      'Model': 'Unitree GO2 Pro',
      'Capabilities': 'Walking, Running, Dancing, Obstacle Avoidance',
      'Programming': 'Block coding'
    },
    applications: ['Corporate Events', 'Educational Workshops', 'Research', 'Trade Shows', 'STEM Outreach'],
    color: '#ff6b6b',
    gradient: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)'
  },

  // 2. STEAM Camps & Events
  {
    id: 'steam-camps',
    title: 'STEAM Camps & Events',
    icon: <FaCalendarAlt />,
    description: 'Organize and facilitate engaging STEAM camps and events for schools, corporations, and communities',
    fullDescription: 'We design and run custom STEAM programs for all ages – from half‑day workshops to week‑long summer camps. Activities include robotics, 3D printing, coding, electronics, and more. Our experienced instructors make learning fun and hands‑on.',
    image: "./assets/services/steam_event.jpeg",
    features: [
      'Customizable Programs',
      'All Materials Provided',
      'Certified Instructors',
      'Flexible Duration'
    ],
    specifications: {
      'Formats': 'Half‑day, Full‑day, Multi‑day Camps',
      'Group Size': 'Up to 30 participants',
      'Ages': '6–18 (customizable)'
    },
    applications: ['Summer Camps', 'School Workshops', 'Corporate Team Building', 'Community Outreach', 'Birthday Parties'],
    color: '#f39c12',
    gradient: 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)'
  },

  // 3. 3D Printing Service
  {
    id: '3d-printing',
    title: '3D Printing Service',
    icon: <FaPrint />,
    description: 'Bring your designs to life with our professional 3D printing services',
    fullDescription: 'We offer comprehensive 3D printing solutions using state-of-the-art FDM and resin printing technologies. Whether you need rapid prototypes, functional parts, or detailed models, our expert team ensures the highest quality results.',
    image: "./assets/services/3d-printing-service.jpg",
    features: [
      'FDM & Resin Printing',
      'Rapid Prototyping', 
      'Quality Post-Processing'
    ],
    specifications: {
      'Technology': 'FDM & SLA',
      'Materials': 'PLA, PETG, TPU, Resins',
      'File Formats': 'STL, OBJ, 3MF'
    },
    applications: ['Prototyping', 'Functional Parts', 'Architectural Models', 'Art & Design', 'Educational Models'],
    color: '#667eea',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },

  // 4. Laser Engraving 
  {
    id: 'laser-engraving',
    title: 'Laser Engraving',
    icon: <FaFire />,
    description: 'Precise, permanent markings on various materials with laser technology',
    fullDescription: 'Our laser engraving service delivers exceptional precision and quality on a wide range of materials. From custom gifts and branding to industrial applications, we provide clean, permanent markings with incredible detail.',
    image: "./assets/services/laser-engraving.jpg",
    features: [
      'High-Precision Marking',
      'Multiple Material Compatibility',
      'Fast Turnaround Times'
    ],
    specifications: {
      'Technology': ' Laser',
      'Materials': 'Wood, Leather, Cloth',
      'File Formats': 'SVG, JPG, PNG'
    },
    applications: ['Custom Gifts', 'Product Branding', 'Signage', 'Personalized Items', 'Industrial Marking'],
    color: '#f093fb',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },

  // 5. CNC Machining 
  {
    id: 'cnc-machining',
    title: 'CNC Machining',
    icon: <FaCogs />,
    description: 'Precision parts fabrication from wood and metal materials',
    fullDescription: 'Our 3-axis CNC machining service delivers precise, high-quality parts from both wood and metal materials. With advanced CNC technology and expert craftsmanship, we transform your designs into perfectly machined components.',
    image: "./assets/services/cnc-machining.jpg",
    features: [
      '3-Axis Precision Milling',
      'Wood & Metal Expertise',
      'Professional Finishing'
    ],
    specifications: {
      'Technology': '3-Axis CNC Router',
      'Materials': 'Wood, Aluminum, Brass, Plastics',
      'File Formats': 'STEP, DXF'
    },
    applications: ['Custom Mechanical Parts', 'Architectural Components', 'Product Prototypes', 'Signage & Displays'],
    color: '#4facfe',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },

  // 6. Robotic Prototyping
  {
    id: 'robotic-prototyping',
    title: 'Robotic Prototyping',
    icon: <FaRobot />,
    description: 'Custom automated systems and robotic solutions development',
    fullDescription: 'We specialize in developing custom robotic systems and automation solutions tailored to your specific requirements. From initial concept to final integration, our team designs and builds intelligent robotic systems.',
    image: "./assets/services/robotic-prototyping.jpg",
    features: [
      'Custom System Design',
      'AI & Automation',
      'Testing & Validation'
    ],
    specifications: {
      'Technology': 'Robotics, AI, Automation',
      'Materials': 'Custom Components',
      'File Formats': 'Custom Requirements'
    },
    applications: ['Industrial Automation', 'Research & Education', 'Custom Robotics', 'Process Optimization'],
    color: '#43e97b',
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
  }
];


  const toggleVideoPlayback = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const selectedService = services.find(service => service.id === activeService);
  const currentIndex = services.findIndex(service => service.id === activeService);

  const nextService = () => {
    const nextIndex = (currentIndex + 1) % services.length;
    setActiveService(services[nextIndex].id);
  };

  const prevService = () => {
    const prevIndex = (currentIndex - 1 + services.length) % services.length;
    setActiveService(services[prevIndex].id);
  };

 

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="video-background">
          <video 
            ref={videoRef}
            autoPlay 
            loop 
            muted 
            playsInline
            className="hero-video"
          >
            <source src="./assets/service_hero.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="video-overlay"></div>
          <div className="video-controls">
            <button onClick={toggleVideoPlayback} className="video-control-btn">
              {isVideoPlaying ? <FaPause /> : <FaPlay />}
            </button>
          </div>
        </div>
        <div className="hero-content">
          <h1>Manufacturing Services</h1>
          <p className="hero-subtitle">Transforming Your Innovative Ideas into High-Quality Physical Reality</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Project?</h2>
            <p>Get in touch with our team for a free consultation</p>
            <div className="cta-buttons">
              <Link to="/contact-us" className="btn-primary">
                Get Free Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="services-overview">
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p>From prototyping to production with cutting-edge technology</p>
          </div>
          
          <div className="services-grid-overview">
            {services.map((service, index) => (
              <div 
                key={service.id}
                className={`service-overview-card ${activeService === service.id ? 'active' : ''}`}
                onClick={() => setActiveService(service.id)}
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  borderLeft: `4px solid ${service.color}`
                }}
              >
                <div className="service-icon" style={{ color: service.color }}>
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
        <br />
        {/* Guidance Text */}
        <div className="service-guidance">
          <FaMousePointer className="guidance-icon" />
          <p>Click the above buttons to view details below</p>
        </div>
      </section>

      {/* Service Details */}
      <section className="service-details-section">
        <div className="container">
          <div className="service-navigation">
            <button className="nav-arrow prev-arrow" onClick={prevService}>
              <FaArrowLeft />
            </button>
            <div className="service-indicator">
              {currentIndex + 1} / {services.length}
            </div>
            <button className="nav-arrow next-arrow" onClick={nextService}>
              <FaArrowRight />
            </button>
          </div>

          <div className="service-details-container">
            <div className="service-main-content">
              <div className="service-header">
                <div className="service-title-section">
                  <div className="service-icon-large" style={{ color: selectedService.color }}>
                    {selectedService.icon}
                  </div>
                  <div>
                    <h2>{selectedService.title}</h2>
                    <p className="service-description-full">{selectedService.fullDescription}</p>
                  </div>
                </div>
              </div>

              <div className="service-content-grid">
                <div className="features-section">
                  <h3>Key Features</h3>
                  <div className="features-list">
                    {selectedService.features.map((feature, index) => (
                      <div key={index} className="feature-item">
                        <FaCheck className="check-icon" style={{ color: selectedService.color }} />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="specifications-section">
                  <h3>Technical Specifications</h3>
                  <div className="specs-grid">
                    {Object.entries(selectedService.specifications).map(([key, value], index) => (
                      <div key={index} className="spec-item">
                        <span className="spec-key">{key}</span>
                        <span className="spec-value">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="applications-section">
                  <h3>Common Applications</h3>
                  <div className="applications-tags">
                    {selectedService.applications.map((application, index) => (
                      <span key={index} className="application-tag">
                        {application}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="service-image-sidebar">
              <div className="service-image-container">
                <img 
                  src={selectedService.image} 
                  alt={selectedService.title}
                  className="service-detail-image"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/500x400/667eea/ffffff?text=${encodeURIComponent(selectedService.title)}`;
                  }}
                />
                <div className="image-overlay" style={{ background: selectedService.gradient }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
                  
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
    </div>
  );
};

export default Services;
