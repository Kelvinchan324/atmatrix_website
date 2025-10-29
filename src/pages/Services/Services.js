import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import './Services.css';
import { 
  FaPrint, 
  FaFire, 
  FaCogs, 
  FaCheck, 
  FaArrowRight, 
  FaCalendarAlt,
  FaUsers,
  FaCertificate,
  FaHeadset,
  FaRuler,
  FaLayerGroup,
  FaPalette,
  FaIndustry,
  FaClock,
  FaDollarSign,
  FaShieldAlt
} from 'react-icons/fa';

const Services = () => {
  const location = useLocation();
  const [activeService, setActiveService] = useState('3d-printing');
  
  // Refs for each service section
  const printingRef = useRef(null);
  const laserRef = useRef(null);
  const cncRef = useRef(null);

  // Scroll to section when hash is present in URL
  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.substring(1);
      setActiveService(sectionId);
      scrollToSection(sectionId);
    }
  }, [location]);

  const scrollToSection = (sectionId) => {
    const refs = {
      '3d-printing': printingRef,
      'laser-engraving': laserRef,
      'cnc-machining': cncRef
    };

    if (refs[sectionId] && refs[sectionId].current) {
      setTimeout(() => {
        refs[sectionId].current.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    }
  };

  const services = [
    {
      id: '3d-printing',
      title: '3D Printing Services',
      subtitle: 'Turn your ideas into reality with our advanced 3D printing solutions',
      icon: <FaPrint />,
      description: 'We offer comprehensive 3D printing services using state-of-the-art technology to bring your concepts to life. From rapid prototyping to production-grade parts, we deliver high-quality results with precision and speed.',
      image: '/assets/services/3d-printing.jpg',
      features: [
        'Rapid Prototyping',
        'Production Parts',
        'Multiple Materials',
        'High Resolution',
        'Fast Turnaround',
        'Design Optimization'
      ],
      materials: ['PLA', 'ABS', 'PETG', 'TPU', 'Nylon', 'Resin'],
      applications: ['Prototypes', 'Functional Parts', 'Architectural Models', 'Medical Models', 'Educational Tools', 'Art Pieces'],
      process: [
        { step: 1, title: 'Design Upload', description: 'Submit your 3D model file' },
        { step: 2, title: 'Material Selection', description: 'Choose the best material for your project' },
        { step: 3, title: 'Print Preparation', description: 'Optimize settings and support structure' },
        { step: 4, title: 'Printing', description: 'High-precision layer-by-layer printing' },
        { step: 5, title: 'Post-Processing', description: 'Cleaning, curing, and finishing' },
        { step: 6, title: 'Quality Check', description: 'Thorough inspection and packaging' }
      ],
      specifications: {
        'Print Technology': 'FDM, SLA, SLS',
        'Maximum Build Size': '300 × 300 × 300 mm',
        'Layer Resolution': '0.05 - 0.3 mm',
        'Lead Time': '1-5 days',
        'File Formats': 'STL, OBJ, 3MF'
      }
    },
    {
      id: 'laser-engraving',
      title: 'Laser Engraving Services',
      subtitle: 'Precise laser engraving and cutting for various materials',
      icon: <FaFire />,
      description: 'Our laser engraving services provide exceptional precision for marking, engraving, and cutting a wide range of materials. Perfect for personalization, branding, and intricate designs.',
      image: '/assets/services/laser-engraving.jpg',
      features: [
        'High Precision',
        'Multiple Materials',
        'Vector Cutting',
        'Raster Engraving',
        'Photo Engraving',
        'Custom Designs'
      ],
      materials: ['Wood', 'Acrylic', 'Glass', 'Metal', 'Leather', 'Fabric'],
      applications: ['Signage', 'Personalized Items', 'Industrial Marking', 'Artwork', 'Electronics', 'Promotional Items'],
      process: [
        { step: 1, title: 'Design Creation', description: 'Create or upload your design file' },
        { step: 2, title: 'Material Setup', description: 'Prepare and position the material' },
        { step: 3, title: 'Laser Calibration', description: 'Set power and speed parameters' },
        { step: 4, title: 'Engraving/Cutting', description: 'Precise laser processing' },
        { step: 5, title: 'Cleaning', description: 'Remove residue and debris' },
        { step: 6, title: 'Quality Inspection', description: 'Verify precision and quality' }
      ],
      specifications: {
        'Laser Type': 'CO2 & Fiber Lasers',
        'Working Area': '500 × 300 mm',
        'Laser Power': '40W - 100W',
        'Engraving Speed': 'Up to 1000 mm/s',
        'File Formats': 'AI, DXF, SVG, PDF'
      }
    },
    {
      id: 'cnc-machining',
      title: 'CNC Machining Services',
      subtitle: 'Precision CNC milling and turning for industrial applications',
      icon: <FaCogs />,
      description: 'Our CNC machining services deliver high-precision parts with tight tolerances. Using advanced CNC mills and lathes, we create complex components for various industries.',
      image: '/assets/services/cnc-machining.jpg',
      features: [
        'High Precision',
        'Complex Geometries',
        'Multiple Materials',
        'Tight Tolerances',
        'Surface Finishing',
        'Quality Assurance'
      ],
      materials: ['Aluminum', 'Steel', 'Brass', 'Copper', 'Plastics', 'Titanium'],
      applications: ['Machine Parts', 'Prototypes', 'Molds & Dies', 'Aerospace Components', 'Automotive Parts', 'Medical Devices'],
      process: [
        { step: 1, title: 'CAD Design', description: 'Create 3D model and technical drawings' },
        { step: 2, title: 'CAM Programming', description: 'Generate toolpaths and G-code' },
        { step: 3, title: 'Material Preparation', description: 'Select and secure raw material' },
        { step: 4, title: 'Machining', description: 'Precision milling and turning operations' },
        { step: 5, title: 'Deburring', description: 'Remove sharp edges and burrs' },
        { step: 6, title: 'Final Inspection', description: 'Verify dimensions and quality' }
      ],
      specifications: {
        'Machine Type': '3-5 Axis CNC Mills & Lathes',
        'Maximum Part Size': '500 × 400 × 300 mm',
        'Tolerance': '±0.025 mm',
        'Surface Finish': 'Ra 0.8 - 3.2 μm',
        'File Formats': 'STEP, IGES, SLDPRT'
      }
    }
  ];

  const serviceStats = [
    { number: "500+", label: "Projects Completed", icon: <FaCertificate /> },
    { number: "50+", label: "Materials Available", icon: <FaLayerGroup /> },
    { number: "99.8%", label: "Accuracy Rate", icon: <FaRuler /> },
    { number: "24/7", label: "Production Capacity", icon: <FaClock /> }
  ];

  const currentService = services.find(service => service.id === activeService);

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="services-hero-content">
          <h1>Manufacturing Services</h1>
          <p>Professional 3D Printing, Laser Engraving, and CNC Machining services with precision and quality</p>
          <div className="hero-stats">
            {serviceStats.map((stat, index) => (
              <div key={index} className="hero-stat">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Navigation */}
      <section className="service-navigation">
        <div className="container">
          <div className="service-tabs">
            {services.map(service => (
              <button
                key={service.id}
                className={`service-tab ${activeService === service.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveService(service.id);
                  scrollToSection(service.id);
                }}
              >
                <div className="tab-icon">{service.icon}</div>
                <span>{service.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="service-details">
        <div className="container">
          {services.map(service => (
            <div
              key={service.id}
              ref={service.id === '3d-printing' ? printingRef : service.id === 'laser-engraving' ? laserRef : cncRef}
              className={`service-section ${activeService === service.id ? 'active' : ''}`}
              id={service.id}
            >
              <div className="service-header">
                <div className="service-title-section">
                  <div className="service-icon-large">{service.icon}</div>
                  <div>
                    <h2>{service.title}</h2>
                    <p className="service-subtitle">{service.subtitle}</p>
                  </div>
                </div>
              </div>

              <div className="service-content">
                <div className="service-overview">
                  <div className="service-image">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/800x500/667eea/ffffff?text=${encodeURIComponent(service.title)}`;
                      }}
                    />
                  </div>
                  <div className="service-description">
                    <p>{service.description}</p>
                    
                    <div className="features-grid">
                      <h3>Key Features</h3>
                      <div className="features-list">
                        {service.features.map((feature, index) => (
                          <div key={index} className="feature-item">
                            <FaCheck className="feature-icon" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="service-specs-grid">
                  <div className="specs-card">
                    <h3>Available Materials</h3>
                    <div className="materials-list">
                      {service.materials.map((material, index) => (
                        <span key={index} className="material-tag">{material}</span>
                      ))}
                    </div>
                  </div>

                  <div className="specs-card">
                    <h3>Common Applications</h3>
                    <div className="applications-list">
                      {service.applications.map((application, index) => (
                        <span key={index} className="application-tag">{application}</span>
                      ))}
                    </div>
                  </div>

                  <div className="specs-card">
                    <h3>Technical Specifications</h3>
                    <div className="specs-list">
                      {Object.entries(service.specifications).map(([key, value], index) => (
                        <div key={index} className="spec-item">
                          <span className="spec-key">{key}:</span>
                          <span className="spec-value">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="process-section">
                  <h3>Our Process</h3>
                  <div className="process-timeline">
                    {service.process.map(step => (
                      <div key={step.step} className="process-step">
                        <div className="step-number">{step.step}</div>
                        <div className="step-content">
                          <h4>{step.title}</h4>
                          <p>{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="service-cta">
                  <div className="cta-content">
                    <h3>Ready to Start Your {service.title} Project?</h3>
                    <p>Get an instant quote or schedule a consultation with our experts</p>
                    <div className="cta-buttons">
                      <button className="btn-primary">
                        Get Instant Quote <FaArrowRight />
                      </button>
                      <button className="btn-outline">
                        Schedule Consultation
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Global CTA Section */}
      <section className="global-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Not Sure Which Service You Need?</h2>
            <p>Our experts will help you choose the right manufacturing solution for your project</p>
            <div className="cta-buttons">
              <button className="cta-btn-primary">
                Contact Our Team <FaHeadset />
              </button>
              <button className="cta-btn-secondary">
                View Portfolio
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;