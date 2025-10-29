import React from 'react';
import './AboutUs.css';
import { FaLinkedin, FaTwitter, FaEnvelope, FaRocket, FaLightbulb, FaUsers, FaGlobe } from 'react-icons/fa';

const AboutUs = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Dr. Sarah Chen",
      position: "CEO & Founder",
      bio: "Former NASA engineer with 15+ years in aerospace technology and robotics. Passionate about making advanced technology accessible to everyone.",
      image: "/assets/team/sarah-chen.jpg",
      linkedin: "https://linkedin.com/in/sarahchen",
      email: "sarah@atmatrix.com"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      position: "Chief Technology Officer",
      bio: "Expert in autonomous systems and machine learning. Previously led AI research at leading tech companies.",
      image: "/assets/team/michael-rodriguez.jpg",
      linkedin: "https://linkedin.com/in/michaelrodriguez",
      email: "michael@atmatrix.com"
    },
    {
      id: 3,
      name: "Dr. Emily Watson",
      position: "Head of Education",
      bio: "Education specialist with a PhD in STEM curriculum development. Dedicated to creating engaging learning experiences.",
      image: "/assets/team/emily-watson.jpg",
      linkedin: "https://linkedin.com/in/emilywatson",
      email: "emily@atmatrix.com"
    },
    {
      id: 4,
      name: "James Kim",
      position: "Lead Robotics Engineer",
      bio: "Specialized in drone and ground robot systems integration. Brings 10+ years of experience in robotic systems design.",
      image: "/assets/team/james-kim.jpg",
      linkedin: "https://linkedin.com/in/jameskim",
      email: "james@atmatrix.com"
    }
  ];

  const companyGoals = [
    {
      icon: <FaRocket />,
      title: "Innovation",
      description: "Push the boundaries of technology through cutting-edge research and development in robotics and AI."
    },
    {
      icon: <FaLightbulb />,
      title: "Education",
      description: "Make STEAM education accessible to everyone, inspiring the next generation of innovators and creators."
    },
    {
      icon: <FaUsers />,
      title: "Collaboration",
      description: "Work with educational institutions and industries to create solutions that solve real-world problems."
    },
    {
      icon: <FaGlobe />,
      title: "Global Impact",
      description: "Expand our reach to empower communities worldwide with technology and education resources."
    }
  ];

  const milestones = [
    { year: "2020", event: "Company Founded" },
    { year: "2021", event: "First STEAM Course Launched" },
    { year: "2022", event: "Aerial-Ground Robot System Developed" },
    { year: "2023", event: "Expanded to International Markets" },
    { year: "2024", event: "10,000+ Students Trained" }
  ];

  return (
    <div className="about-us-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>About A.T.Matrix</h1>
          <p className="hero-subtitle">Pioneering the future of STEAM education and robotic technology</p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p>
                At A.T.Matrix, we believe in empowering the next generation of innovators through 
                cutting-edge STEAM education and revolutionary robotic technology. Our mission is to 
                bridge the gap between theoretical knowledge and practical application, making advanced 
                technology accessible to everyone.
              </p>
              <p>
                We combine expertise in robotics, artificial intelligence, and educational methodology 
                to create solutions that inspire creativity, foster innovation, and drive technological 
                advancement across industries.
              </p>
            </div>
            <div className="mission-stats">
              <div className="stat">
                <div className="stat-number">10,000+</div>
                <div className="stat-label">Students Trained</div>
              </div>
              <div className="stat">
                <div className="stat-number">50+</div>
                <div className="stat-label">Educational Institutions</div>
              </div>
              <div className="stat">
                <div className="stat-number">15+</div>
                <div className="stat-label">Countries Reached</div>
              </div>
              <div className="stat">
                <div className="stat-number">25+</div>
                <div className="stat-label">Industry Partners</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Goals Section */}
      <section className="goals-section">
        <div className="container">
          <h2>Our Goals & Vision</h2>
          <div className="goals-grid">
            {companyGoals.map((goal, index) => (
              <div key={index} className="goal-card">
                <div className="goal-icon">{goal.icon}</div>
                <h3>{goal.title}</h3>
                <p>{goal.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2>Meet Our Team</h2>
          <p className="section-subtitle">Passionate professionals driving innovation in STEAM education and robotics</p>
          <div className="team-grid">
            {teamMembers.map(member => (
              <div key={member.id} className="team-card">
                <div className="team-image">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/300x300/667eea/ffffff?text=${encodeURIComponent(member.name.split(' ')[0])}`;
                    }}
                  />
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="position">{member.position}</p>
                  <p className="bio">{member.bio}</p>
                  <div className="team-social">
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                      <FaLinkedin />
                    </a>
                    <a href={`mailto:${member.email}`}>
                      <FaEnvelope />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="container">
          <h2>Our Journey</h2>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-year">{milestone.year}</div>
                <div className="timeline-event">{milestone.event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Join Us in Shaping the Future</h2>
            <p>Be part of our mission to revolutionize STEAM education and robotic technology</p>
            <div className="cta-buttons">
              <a href="/contact-us" className="cta-btn-primary">Get In Touch</a>
              <a href="/steam-courses" className="cta-btn-secondary">Explore Courses</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;