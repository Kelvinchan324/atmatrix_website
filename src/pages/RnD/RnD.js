import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import './RnD.css';
import { 
  FaRobot,
  FaDrone,
  FaSatellite,
  FaMicrochip,
  FaCode,
  FaBrain,
  FaArrowLeft,
  FaArrowRight,
  FaUsers,
  FaCalendarAlt,
  FaChartLine,
  FaLightbulb,
  FaCogs,
  FaShieldAlt,
  FaNetworkWired,
  FaMobileAlt,
  FaCloud
} from 'react-icons/fa';

const RnD = () => {
  const location = useLocation();
  const [currentProject, setCurrentProject] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const carouselRef = useRef(null);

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

  const rndProjects = [
    {
      id: 'drone-docking',
      title: 'Autonomous Drone Docking System',
      subtitle: 'Revolutionizing drone operations with autonomous charging and docking',
   
      description: 'Developing a fully autonomous drone docking system that enables continuous operations through automated charging, data transfer, and maintenance. This system allows drones to operate 24/7 without human intervention.',
      image: '/assets/rnd/drone-docking.jpg',
      progress: 85,
      status: 'In Development',
      timeline: '12 months',
      team: '8 Researchers',
      budget: '$500K',
      technologies: ['Computer Vision', 'AI Navigation', 'Wireless Charging', 'IoT Sensors'],
      milestones: [
        { phase: 'Phase 1', progress: 100, description: 'Concept Design & Feasibility Study' },
        { phase: 'Phase 2', progress: 100, description: 'Prototype Development' },
        { phase: 'Phase 3', progress: 85, description: 'Autonomous Navigation System' },
        { phase: 'Phase 4', progress: 60, description: 'Wireless Charging Integration' },
        { phase: 'Phase 5', progress: 30, description: 'Field Testing & Optimization' }
      ],
      challenges: [
        'Precision landing in adverse weather conditions',
        'Battery technology limitations',
        'Regulatory compliance for autonomous operations'
      ],
      innovations: [
        'AI-powered obstacle avoidance',
        'Multi-sensor fusion for precision landing',
        'Self-diagnostic maintenance system'
      ],
      impact: 'Expected to reduce operational costs by 60% and enable 24/7 drone operations'
    },
    {
      id: 'educational-robotics',
      title: 'Modular Educational Robotics Platform',
      subtitle: 'Creating accessible robotics education tools for all age groups',
      icon: <FaRobot />,
      description: 'Building a modular, affordable robotics platform that makes STEM education accessible to students worldwide. The platform supports various programming languages and hardware configurations.',
      image: '/assets/rnd/educational-robotics.jpg',
      progress: 90,
      status: 'Testing Phase',
      timeline: '18 months',
      team: '12 Researchers',
      budget: '$350K',
      technologies: ['Modular Design', 'Block Programming', 'Python SDK', 'Cloud Platform'],
      milestones: [
        { phase: 'Phase 1', progress: 100, description: 'Hardware Design & Prototyping' },
        { phase: 'Phase 2', progress: 100, description: 'Software Framework Development' },
        { phase: 'Phase 3', progress: 90, description: 'Curriculum Integration' },
        { phase: 'Phase 4', progress: 75, description: 'Pilot Testing in Schools' },
        { phase: 'Phase 5', progress: 40, description: 'Mass Production Planning' }
      ],
      challenges: [
        'Cost optimization for mass production',
        'Age-appropriate interface design',
        'Teacher training and support materials'
      ],
      innovations: [
        'Plug-and-play modular components',
        'Cross-platform compatibility',
        'Real-time collaboration features'
      ],
      impact: 'Targeting 10,000+ students in first year, reducing robotics education costs by 70%'
    },
    {
      id: 'satellite-tech',
      title: 'DIY Satellite Technology Kit',
      subtitle: 'Democratizing space technology through educational satellite kits',
      icon: <FaSatellite />,
      description: 'Developing affordable, educational satellite kits that allow students and researchers to conduct real space experiments. The kits include ground station software and launch coordination services.',
      image: '/assets/rnd/satellite-tech.jpg',
      progress: 70,
      status: 'Development Phase',
      timeline: '24 months',
      team: '10 Researchers',
      budget: '$750K',
      technologies: ['CubeSat Design', 'Radio Communication', 'Data Processing', 'Orbital Mechanics'],
      milestones: [
        { phase: 'Phase 1', progress: 100, description: 'Core Satellite Architecture' },
        { phase: 'Phase 2', progress: 100, description: 'Communication System Design' },
        { phase: 'Phase 3', progress: 70, description: 'Ground Station Development' },
        { phase: 'Phase 4', progress: 45, description: 'Educational Materials Creation' },
        { phase: 'Phase 5', progress: 20, description: 'Regulatory Compliance & Testing' }
      ],
      challenges: [
        'Miniaturization of satellite components',
        'Regulatory approval for launch',
        'Data transmission reliability'
      ],
      innovations: [
        'Modular payload system',
        'Web-based ground station interface',
        'Open-source mission control software'
      ],
      impact: 'Making satellite technology accessible to 500+ educational institutions globally'
    },
    {
      id: 'ai-robotics',
      title: 'AI-Powered Industrial Robotics',
      subtitle: 'Next-generation industrial automation with machine learning',
      icon: <FaBrain />,
      description: 'Creating intelligent robotic systems that can learn from their environment and adapt to changing conditions in industrial settings. This reduces setup time and increases flexibility.',
      image: '/assets/rnd/ai-robotics.jpg',
      progress: 65,
      status: 'Research Phase',
      timeline: '36 months',
      team: '15 Researchers',
      budget: '$1.2M',
      technologies: ['Machine Learning', 'Computer Vision', 'Reinforcement Learning', 'Edge Computing'],
      milestones: [
        { phase: 'Phase 1', progress: 100, description: 'AI Framework Development' },
        { phase: 'Phase 2', progress: 85, description: 'Sensor Integration & Data Collection' },
        { phase: 'Phase 3', progress: 65, description: 'Learning Algorithms Implementation' },
        { phase: 'Phase 4', progress: 35, description: 'Industrial Environment Testing' },
        { phase: 'Phase 5', progress: 10, description: 'Commercial Product Development' }
      ],
      challenges: [
        'Real-time decision making in dynamic environments',
        'Safety assurance with learning systems',
        'Integration with existing industrial infrastructure'
      ],
      innovations: [
        'Transfer learning between different tasks',
        'Human-robot collaboration intelligence',
        'Predictive maintenance capabilities'
      ],
      impact: 'Expected to reduce industrial automation setup time by 80% and increase flexibility'
    },
    {
      id: 'iot-platform',
      title: 'Unified IoT Platform',
      subtitle: 'Comprehensive IoT solution for smart cities and industries',
      icon: <FaNetworkWired />,
      description: 'Developing a unified IoT platform that seamlessly connects various devices, sensors, and systems for smart city and industrial applications. The platform provides real-time analytics and predictive insights.',
      image: '/assets/rnd/iot-platform.jpg',
      progress: 55,
      status: 'Development Phase',
      timeline: '30 months',
      team: '14 Researchers',
      budget: '$900K',
      technologies: ['Edge Computing', 'Cloud Architecture', 'Data Analytics', '5G Integration'],
      milestones: [
        { phase: 'Phase 1', progress: 100, description: 'Platform Architecture Design' },
        { phase: 'Phase 2', progress: 80, description: 'Core Platform Development' },
        { phase: 'Phase 3', progress: 55, description: 'Sensor Network Integration' },
        { phase: 'Phase 4', progress: 25, description: 'Analytics Engine Development' },
        { phase: 'Phase 5', progress: 10, description: 'Pilot Deployment' }
      ],
      challenges: [
        'Interoperability between different IoT protocols',
        'Data security and privacy concerns',
        'Scalability for city-wide deployment'
      ],
      innovations: [
        'Unified protocol translation layer',
        'Edge AI for real-time processing',
        'Blockchain-based security framework'
      ],
      impact: 'Targeting 50% reduction in smart city implementation costs and 30% energy savings'
    }
  ];

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      handleNextProject();
    }, 8000);

    return () => clearInterval(interval);
  }, [currentProject]);

  const handleNextProject = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setCurrentProject((prev) => 
      prev === rndProjects.length - 1 ? 0 : prev + 1
    );
    
    setTimeout(() => setIsAnimating(false), 700);
  };

  const handlePrevProject = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setCurrentProject((prev) => 
      prev === 0 ? rndProjects.length - 1 : prev - 1
    );
    
    setTimeout(() => setIsAnimating(false), 700);
  };

  const goToProject = (index) => {
    if (isAnimating || index === currentProject) return;
    
    setIsAnimating(true);
    setCurrentProject(index);
    
    setTimeout(() => setIsAnimating(false), 700);
  };

  const currentProjectData = rndProjects[currentProject];

  return (
    <div className="rnd-page">
      {/* Hero Section */}
      <section className="rnd-hero">
        <div className="rnd-hero-content">
          <h1>Research & Development</h1>
          <p>Pushing the boundaries of technology through innovation and cutting-edge research</p>
          <div className="rnd-stats-overview">
            <div className="rnd-stat">
              <div className="stat-number">{rndProjects.length}+</div>
              <div className="stat-label">Active Projects</div>
            </div>
            <div className="rnd-stat">
              <div className="stat-number">50+</div>
              <div className="stat-label">Researchers</div>
            </div>
            <div className="rnd-stat">
              <div className="stat-number">$3M+</div>
              <div className="stat-label">R&D Investment</div>
            </div>
            <div className="rnd-stat">
              <div className="stat-number">15+</div>
              <div className="stat-label">Patents Filed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Carousel */}
      <section className="project-carousel-section">
        <div className="container">
          <div className="carousel-header">
            <h2>Our R&D Projects</h2>
            <p>Exploring the future of technology through innovative research</p>
          </div>

          <div 
            className="project-carousel"
            ref={carouselRef}
          >
            <div className={`carousel-track ${isAnimating ? 'animating' : ''}`}>
              <div className="project-slide active" id={currentProjectData.id}>
                <div className="project-content">
                  <div className="project-info">
                    <div className="project-header">
                      <div className="project-icon">{currentProjectData.icon}</div>
                      <div>
                        <h3>{currentProjectData.title}</h3>
                        <p className="project-subtitle">{currentProjectData.subtitle}</p>
                      </div>
                    </div>

                    <div className="project-description">
                      <p>{currentProjectData.description}</p>
                    </div>

                    <div className="project-details-grid">
                      <div className="detail-item">
                        <span className="detail-label">Status</span>
                        <span className="detail-value status-badge">{currentProjectData.status}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Timeline</span>
                        <span className="detail-value">{currentProjectData.timeline}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Team Size</span>
                        <span className="detail-value">{currentProjectData.team}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Budget</span>
                        <span className="detail-value">{currentProjectData.budget}</span>
                      </div>
                    </div>

                    {/* Main Progress Bar */}
                    <div className="main-progress-section">
                      <div className="progress-header">
                        <span>Overall Progress</span>
                        <span className="progress-percentage">{currentProjectData.progress}%</span>
                      </div>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${currentProjectData.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Milestones Progress */}
                    <div className="milestones-section">
                      <h4>Project Milestones</h4>
                      <div className="milestones-list">
                        {currentProjectData.milestones.map((milestone, index) => (
                          <div key={index} className="milestone-item">
                            <div className="milestone-header">
                              <span className="milestone-phase">{milestone.phase}</span>
                              <span className="milestone-progress">{milestone.progress}%</span>
                            </div>
                            <div className="milestone-progress-bar">
                              <div 
                                className="milestone-fill" 
                                style={{ width: `${milestone.progress}%` }}
                              ></div>
                            </div>
                            <p className="milestone-description">{milestone.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="project-sidebar">
                    <div className="project-image">
                      <img 
                        src={currentProjectData.image} 
                        alt={currentProjectData.title}
                        onError={(e) => {
                          e.target.src = `https://via.placeholder.com/600x400/667eea/ffffff?text=${encodeURIComponent(currentProjectData.title)}`;
                        }}
                      />
                    </div>

                    <div className="technologies-section">
                      <h4>Technologies Used</h4>
                      <div className="technologies-list">
                        {currentProjectData.technologies.map((tech, index) => (
                          <span key={index} className="tech-tag">{tech}</span>
                        ))}
                      </div>
                    </div>

                    <div className="challenges-section">
                      <h4>Key Challenges</h4>
                      <ul className="challenges-list">
                        {currentProjectData.challenges.map((challenge, index) => (
                          <li key={index}>{challenge}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="innovations-section">
                      <h4>Key Innovations</h4>
                      <ul className="innovations-list">
                        {currentProjectData.innovations.map((innovation, index) => (
                          <li key={index}>
                            <FaLightbulb className="innovation-icon" />
                            {innovation}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="impact-section">
                      <h4>Expected Impact</h4>
                      <p className="impact-text">{currentProjectData.impact}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Controls */}
            <button className="carousel-nav carousel-prev" onClick={handlePrevProject}>
              <FaArrowLeft />
            </button>
            <button className="carousel-nav carousel-next" onClick={handleNextProject}>
              <FaArrowRight />
            </button>

            {/* Project Indicators */}
            <div className="project-indicators">
              {rndProjects.map((project, index) => (
                <button
                  key={project.id}
                  className={`indicator ${index === currentProject ? 'active' : ''}`}
                  onClick={() => goToProject(index)}
                >
                  <div className="indicator-progress">
                    <div 
                      className="indicator-fill" 
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                  <span className="indicator-title">{project.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Projects Overview */}
      <section className="all-projects-section">
        <div className="container">
          <h2>All R&D Projects</h2>
          <div className="projects-grid">
            {rndProjects.map((project, index) => (
              <div 
                key={project.id} 
                className="project-card"
                onClick={() => {
                  goToProject(index);
                  document.querySelector('.project-carousel-section').scrollIntoView({ 
                    behavior: 'smooth' 
                  });
                }}
              >
                <div className="project-card-header">
                  <div className="project-card-icon">{project.icon}</div>
                  <div className="project-card-status">{project.status}</div>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description.substring(0, 120)}...</p>
                
                <div className="project-card-progress">
                  <div className="progress-info">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="project-card-details">
                  <div className="detail">
                    <FaUsers className="detail-icon" />
                    <span>{project.team}</span>
                  </div>
                  <div className="detail">
                    <FaCalendarAlt className="detail-icon" />
                    <span>{project.timeline}</span>
                  </div>
                </div>

                <button className="view-project-btn">
                  View Details <FaArrowRight />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* R&D Capabilities */}
      <section className="capabilities-section">
        <div className="container">
          <h2>Our R&D Capabilities</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <FaCode className="capability-icon" />
              <h3>Software Development</h3>
              <p>Advanced algorithms, AI/ML systems, and robust software architecture</p>
            </div>
            <div className="capability-card">
              <FaCogs className="capability-icon" />
              <h3>Hardware Engineering</h3>
              <p>PCB design, embedded systems, and mechanical prototyping</p>
            </div>
            <div className="capability-card">
              <FaBrain className="capability-icon" />
              <h3>AI & Machine Learning</h3>
              <p>Computer vision, natural language processing, and predictive analytics</p>
            </div>
            <div className="capability-card">
              <FaShieldAlt className="capability-icon" />
              <h3>Testing & Validation</h3>
              <p>Rigorous testing protocols and quality assurance processes</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RnD;