import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import './RnD.css';
import Footer from '../../components/Footer/Footer';
import { withManagedRnd } from '../../content/managedContent';
import { 
  FaRobot,
  FaSatellite,
  FaArrowLeft,
  FaArrowRight,
  FaLightbulb,
  FaCogs,
  FaShieldAlt,
  FaNetworkWired,
  FaPlane
} from 'react-icons/fa';

const RnD = () => {
  const location = useLocation();
  const [currentProject, setCurrentProject] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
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

  // Auto-play video when component mounts
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log('Auto-play prevented:', error);
        // Fallback: let user start the video manually
      });
    }
  }, []);

  const rndProjects = [
    {
      id: 'aerial-ground-robot',
      title: 'Aerial-Ground Integrated Robotic System',
      subtitle: 'Hybrid drone and ground robot for complex environment navigation',
      icon: <FaPlane />,
      description: 'Developing an innovative robotic system that seamlessly integrates aerial and ground capabilities. This hybrid platform can fly over obstacles and drive through tight spaces, making it ideal for search and rescue, inspection, and surveillance missions in complex environments.',
      image: './assets/rnd/aerial-ground-robot.jpg',
      status: 'Prototype Phase',
      technologies: ['Computer Vision', 'Sensor Fusion', 'Autonomous Navigation', 'Wireless Communication'],
      challenges: [
        'Seamless transition between aerial and ground modes',
        'Battery life optimization for multi-modal operation',
        'Real-time environment mapping and obstacle avoidance'
      ],
      innovations: [
        'Proprietary transition mechanism between flight and ground movement',
        'AI-based path planning for optimal mode selection',
        'Lightweight composite materials for enhanced durability'
      ]
    },
    {
      id: 'robotic-arm',
      title: 'Robotic Arm System with AI Integration',
      subtitle: 'Intelligent robotic arm with advanced computer vision and learning capabilities',
      icon: <FaRobot />,
      description: 'Creating a next-generation robotic arm system that combines precision mechanics with artificial intelligence. The system can learn from demonstrations, adapt to new tasks, and work safely alongside humans in industrial and research environments.',
      image: './assets/rnd/robotic-arm.jpg',
      status: 'Development Phase',
      technologies: ['Machine Learning', 'Computer Vision', 'Force Feedback', 'ROS 2'],
      challenges: [
        'High-precision motion control under varying payload conditions',
        'Real-time object recognition and grasping strategy adaptation',
        'Safe human-robot collaboration in dynamic environments'
      ],
      innovations: [
        'Imitation learning from human demonstrations',
        'Adaptive grip force control for fragile objects',
        'Predictive collision avoidance system'
      ]
    },
    {
      id: 'nano-satellite',
      title: 'Nano-Satellite Educational Kit Development',
      subtitle: 'Democratizing space technology through accessible educational platforms',
      icon: <FaSatellite />,
      description: 'Developing an affordable, comprehensive nano-satellite kit that enables students and researchers to design, build, and operate their own satellite missions. The kit includes hardware, software, and educational materials for hands-on space technology learning.',
      image: './assets/rnd/nano-satellite.png',
      status: 'Testing Phase',
      technologies: ['CubeSat Standards', 'Radio Communication', 'Data Processing', 'Orbital Mechanics'],
      challenges: [
        'Miniaturization of satellite subsystems while maintaining functionality',
        'Ensuring reliability in space environment conditions',
        'Developing intuitive educational interface for diverse user groups'
      ],
      innovations: [
        'Modular design allowing customizable mission configurations',
        'Web-based mission control and data visualization platform',
        'Open-source software stack for extended community development'
      ]
    }
  ];
  const displayedProjects = withManagedRnd(rndProjects);

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProject(prev => prev === displayedProjects.length - 1 ? 0 : prev + 1);
    }, 8000);

    return () => clearInterval(interval);
  }, [displayedProjects.length]);

  const handleNextProject = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setCurrentProject((prev) => 
      prev === displayedProjects.length - 1 ? 0 : prev + 1
    );
    
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handlePrevProject = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setCurrentProject((prev) => 
      prev === 0 ? displayedProjects.length - 1 : prev - 1
    );
    
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToProject = (index) => {
    if (isAnimating || index === currentProject) return;
    
    setIsAnimating(true);
    setCurrentProject(index);
    
    setTimeout(() => setIsAnimating(false), 500);
  };

  const currentProjectData = displayedProjects[currentProject];

  return (
    <div className="rnd-page">
      {/* Hero Section */}
      <section className="rnd-hero">
        <div className="rnd-hero-content">
          <h1>Research & Development</h1>
          <p>Pioneering innovative solutions through cutting-edge research and advanced technology development</p>
        </div>
      </section>

      {/* Video Demo Section */}
      <section className="rnd-video-section">
        <div className="container">
          <div className="video-demo-container">
            <div className="video-wrapper">
              <video 
                ref={videoRef}
                className="rnd-demo-video"
                autoPlay
                muted
                loop
                playsInline
                controls
              >
                <source src="./videos/testing-demo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="video-caption">
              <p>Testing and development footage from our R&D laboratory showcasing prototype functionality and performance validation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* R&D Capabilities */}
      <section className="capabilities-section">
        <div className="container">
          <h2>Our R&D Capabilities</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <FaNetworkWired className="capability-icon" />
              <h3>Robotics & Automation</h3>
              <p>Advanced robotic systems, autonomous navigation, and intelligent automation solutions</p>
            </div>
            <div className="capability-card">
              <FaCogs className="capability-icon" />
              <h3>Hardware Prototyping</h3>
              <p>Rapid prototyping, PCB design, embedded systems, and mechanical engineering</p>
            </div>
            <div className="capability-card">
              <FaShieldAlt className="capability-icon" />
              <h3>AI Integration</h3>
              <p>Machine learning, computer vision, and intelligent system development</p>
            </div>
            <div className="capability-card">
              <FaSatellite className="capability-icon" />
              <h3>Space Technology</h3>
              <p>Satellite systems, communication technology, and space mission development</p>
            </div>
          </div>
        </div>
      </section>

      {/* All Projects Overview */}
      <section className="all-projects-section">
        <div className="container">
          <h2>Our R&D Projects</h2>
          <div className="projects-grid">
            {displayedProjects.map((project, index) => (
              <div 
                key={project.id} 
                className="project-card"
                onClick={() => {
                  goToProject(index);
                  document.querySelector('.project-details-section').scrollIntoView({ 
                    behavior: 'smooth' 
                  });
                }}
              >
                <div className="project-card-header">
                  <div className="project-card-icon">{project.icon}</div>
                  <div className="project-card-status">{project.status}</div>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description.substring(0, 100)}...</p>
                
                <div className="project-card-details">
                </div>

                <button className="view-project-btn">
                  View Details <FaArrowRight />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Details Section */}
      <section className="project-details-section">
        <div className="container">
          <div className="project-navigation">
            <button className="nav-arrow prev-arrow" onClick={handlePrevProject}>
              <FaArrowLeft />
            </button>
            <div className="project-indicator">
              {currentProject + 1} / {displayedProjects.length}
            </div>
            <button className="nav-arrow next-arrow" onClick={handleNextProject}>
              <FaArrowRight />
            </button>
          </div>

          <div className="project-details-container">
            <div className="project-main-content">
              <div className="project-header">
                <div className="project-title-section">
                  <div className="project-icon-large">
                    {currentProjectData.icon}
                  </div>
                  <div>
                    <h2>{currentProjectData.title}</h2>
                    <p className="project-subtitle">{currentProjectData.subtitle}</p>
                    <p className="project-description-full">{currentProjectData.description}</p>
                  </div>
                </div>
              </div>

              <div className="project-content-grid">
                <div className="status-section">
                  <h3>Project Status</h3>
                  <div className="status-info">
                    <div className="status-badge">{currentProjectData.status}</div>
                    <div className="status-details">

                    </div>
                  </div>
                </div>

                <div className="technologies-section">
                  <h3>Technologies Used</h3>
                  <div className="technologies-grid">
                    {currentProjectData.technologies.map((tech, index) => (
                      <div key={index} className="tech-item">
                        {tech}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="challenges-section">
                  <h3>Key Challenges</h3>
                  <div className="challenges-list">
                    {currentProjectData.challenges.map((challenge, index) => (
                      <div key={index} className="challenge-item">
                        <div className="challenge-number">{index + 1}</div>
                        <span>{challenge}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="innovations-section">
                  <h3>Key Innovations</h3>
                  <div className="innovations-list">
                    {currentProjectData.innovations.map((innovation, index) => (
                      <div key={index} className="innovation-item">
                        <FaLightbulb className="innovation-icon" />
                        <span>{innovation}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="project-image-sidebar">
              <div className="project-image-container">
                <img 
                  src={currentProjectData.image} 
                  alt={currentProjectData.title}
                  className="project-detail-image"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/600x800/667eea/ffffff?text=${encodeURIComponent(currentProjectData.title)}`;
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RnD;
