import React, { useState, useEffect } from 'react'; // Added useState and useEffect imports
import './AboutUs.css';
import Footer from '../../components/Footer/Footer';
import { FaArrowUp, FaAward } from 'react-icons/fa';

const AboutUs = () => {
  const [showScrollTop, setShowScrollTop] = useState(false); // Added useState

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

  const companyInfo = {
    values: [
      "Innovation through hands-on learning",
      "Collaboration across disciplines",
    ]
  };

  const teamMembers = [
    {   
      id: 1,
      name: "CHUM",
      role: "Co-founder",
      bio: "Creative educator and designer with 5+ years experience in the creative industry. Founder of Chum Studio Limited, working with major clients including HKEX, Tuen Mun District Council, Tunlees Jewellery, Sundick Watch, Shansum, and Riscel. Passionate about bridging the gap between art, design, and technology education.",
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
      <section className="hero" data-section-title="About Matrix">
        <div className="video-background">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="hero-video"
          >
            <source src="./assets/demo_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="video-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="logo-container">
            <img src="./assets/logo2.png" alt="A.T.Matrix Logo" className="logo" />
          </div>
          <h1>About A.T.Matrix</h1>
          <p>Innovating STEAM Education and Advanced Manufacturing in Hong Kong</p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="company-overview-compact" data-section-nav="false">
        <div className="container">
          <div className="compact-overview-grid">
            <div className="compact-overview-image">
              <img 
                src="./assets/about/company-overview.jpg" 
                alt="A.T.Matrix Innovation Hub"
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/600x400/667eea/ffffff?text=A.T.Matrix+Innovation`;
                }}
              />
            </div>
            
            <div className="compact-overview-content">
              <div className="compact-section">
                <h2>Our Story</h2>
                <p>
                  A.T.Matrix was founded with a vision to bridge the gap between theoretical knowledge 
                  and practical application in STEAM education. We believe that true innovation happens 
                  when creative minds have access to advanced manufacturing technologies and expert guidance.
                </p>
                <br />
                <p>
                  Based in Hong Kong, we've grown from a passionate team of educators and engineers into 
                  a comprehensive innovation hub, offering everything from beginner-friendly courses to 
                  professional manufacturing services and cutting-edge research projects.
                </p>
              </div>

              <div className="compact-values">
                <h3>Our Values</h3>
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
          data-section-title={index === 0 ? 'Co-founders' : undefined}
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
                  <p className="member-role-detailed">{member.role}</p>
                </div>

                <div className="member-bio-detailed">
                  <p>{member.bio}</p>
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
          aria-label="Scroll to top"
        >
          <FaArrowUp />
        </button>
      )}
    </div>
  );
};

export default AboutUs;
