import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaArrowUp, FaPrint, FaRobot, FaCheck, FaDog, FaCalendarAlt } from 'react-icons/fa';
import './Services.css';
import Footer from '../../components/Footer/Footer';
import { withManagedServices } from '../../content/managedContent';

const Services = () => {
  const location = useLocation();
  const [activeService, setActiveService] = useState('3d-printing');
  const [showScrollTop, setShowScrollTop] = useState(false);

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

  // 4. Robotic Prototyping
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
  const displayedServices = withManagedServices(services);


  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="hero-content">
          <h1>Our Services</h1>
          <p className="hero-subtitle">Transforming Your Innovative Ideas into High-Quality Physical Reality</p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="services-overview">
        <div className="container">
          <div className="section-header">
            <h2>Service overview</h2>
          </div>
          
          <div className="services-grid-overview">
            {displayedServices.map((service, index) => (
              <div 
                key={service.id}
                className={`service-overview-card ${activeService === service.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveService(service.id);
                  document.getElementById(service.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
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
      </section>

      {/* Service Details */}
      <section className="service-details-section">
        <div className="container">
          <div className="section-header service-details-heading">
            <h2>Service details</h2>
          </div>
          <div className="all-service-redesign">
            {displayedServices.map((service, serviceIndex) => (
              <article className="service-redesign-card" id={service.id} key={service.id} style={{ '--service-color': service.color }}>
                <div className="service-redesign-image"><img src={service.image} alt={service.title} /></div>
                <div className="service-redesign-body">
                  <header className="service-redesign-header">
                    <div className="service-redesign-label"><span>{String(serviceIndex + 1).padStart(2, '0')}</span><i>{service.icon}</i></div>
                    <h3>{service.title}</h3>
                    <p>{service.fullDescription}</p>
                  </header>
                  <div className="service-redesign-info">
                    <section>
                      <h4>Key Features</h4>
                      <ul className="service-feature-list">{service.features.map(feature => <li key={feature}><FaCheck />{feature}</li>)}</ul>
                    </section>
                    <section>
                      <h4>Technical Specifications</h4>
                      <dl className="service-spec-list">{Object.entries(service.specifications).map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
                    </section>
                  </div>
                  <section className="service-applications">
                    <h4>Common Applications</h4>
                    <ul>{service.applications.map(application => <li key={application}>{application}</li>)}</ul>
                  </section>
                </div>
              </article>
            ))}
          </div>
          {false && (
          <div className="all-service-details">
            {displayedServices.map((service, serviceIndex) => (
              <article className="service-detail-track" id={service.id} key={service.id} style={{ '--service-color': service.color }}>
                <div className="service-details-container">
                  <div className="service-main-content">
              <div className="service-header">
                <div className="service-title-section">
                  <div className="service-detail-number">{String(serviceIndex + 1).padStart(2, '0')}</div>
                  <div className="service-icon-large" style={{ color: service.color }}>
                    {service.icon}
                  </div>
                  <div>
                    <h2>{service.title}</h2>
                    <p className="service-description-full">{service.fullDescription}</p>
                  </div>
                </div>
              </div>

              <div className="service-content-grid">
                <div className="features-section">
                  <h3>Key Features</h3>
                  <div className="features-list">
                    {service.features.map((feature, index) => (
                      <div key={index} className="feature-item">
                        <FaCheck className="check-icon" style={{ color: service.color }} />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="specifications-section">
                  <h3>Technical Specifications</h3>
                  <div className="specs-grid">
                    {Object.entries(service.specifications).map(([key, value], index) => (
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
                    {service.applications.map((application, index) => (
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
                      <img src={service.image} alt={service.title} className="service-detail-image" />
                      <div className="image-overlay" style={{ background: service.gradient }}></div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          )}
        </div>
      </section>

      <section className="services-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Project?</h2>
            <p>Get in touch with our team for a free consultation</p>
            <div className="cta-buttons">
              <Link to="/contact-us" className="btn-primary">Get Free Quote</Link>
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
