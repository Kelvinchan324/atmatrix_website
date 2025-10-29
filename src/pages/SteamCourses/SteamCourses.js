import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './SteamCourses.css';

const SteamCourses = () => {
  const location = useLocation();

  // Scroll to section when hash is present in URL
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        // Small timeout to ensure the page is fully rendered
        setTimeout(() => {
          element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          });
        }, 100);
      }
    }
  }, [location]);

  const courses = [
    {
      id: 1,
      title: "3D Printing Fundamentals",
      description: "Learn 3D modeling, printing techniques, and prototyping. Master the skills needed to bring your ideas to life.",
      image: "/assets/courses/3d-printing.jpg",
      duration: "8 weeks",
      level: "Beginner",
      price: "$299",
      features: ["3D Modeling", "Prototyping", "Material Science", "Hands-on Projects"]
    },
    {
      id: 2,
      title: "DIY Satellite Technology",
      description: "Build and program your own satellite systems. Understand orbital mechanics and space technology.",
      image: "/assets/courses/satellite.jpg",
      duration: "12 weeks",
      level: "Intermediate",
      price: "$499",
      features: ["Orbital Mechanics", "Satellite Design", "Ground Station Setup", "Data Analysis"]
    },
    // ... other courses
  ];

  return (
    <div className="steam-courses-page">
      {/* Hero Section */}
      <section className="courses-hero">
        <div className="container">
          <h1>STEAM Courses</h1>
          <p>Comprehensive learning programs in Science, Technology, Engineering, Arts, and Mathematics</p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="courses-grid-section">
        <div className="container">
          <div className="courses-filters">
            <button className="filter-btn active">All Courses</button>
            <button className="filter-btn">Beginner</button>
            <button className="filter-btn">Intermediate</button>
            <button className="filter-btn">Advanced</button>
          </div>
          
          {/* 3D Printing Section */}
          <div id="3d-printing" className="course-category-section">
            <h2 className="category-title">3D Printing Courses</h2>
            <div className="courses-grid">
              {courses.filter(course => course.title.includes('3D Printing')).map(course => (
                <div key={course.id} className="course-card-detailed">
                  <div className="course-image">
                    <img 
                      src={course.image} 
                      alt={course.title}
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/400x250/667eea/ffffff?text=${encodeURIComponent(course.title)}`;
                      }}
                    />
                    <div className="course-level-badge">{course.level}</div>
                  </div>
                  <div className="course-info">
                    <h3>{course.title}</h3>
                    <p className="course-description">{course.description}</p>
                    <div className="course-details">
                      <span className="duration">⏱️ {course.duration}</span>
                      <span className="price">{course.price}</span>
                    </div>
                    <div className="course-features">
                      {course.features.map((feature, index) => (
                        <span key={index} className="feature-tag">✓ {feature}</span>
                      ))}
                    </div>
                    <div className="course-actions">
                      <button className="btn-enroll">Enroll Now</button>
                      <button className="btn-outline">Learn More</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DIY Satellite Section */}
          <div id="diy-satellite" className="course-category-section">
            <h2 className="category-title">DIY Satellite Courses</h2>
            <div className="courses-grid">
              {courses.filter(course => course.title.includes('Satellite')).map(course => (
                <div key={course.id} className="course-card-detailed">
                  <div className="course-image">
                    <img 
                      src={course.image} 
                      alt={course.title}
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/400x250/667eea/ffffff?text=${encodeURIComponent(course.title)}`;
                      }}
                    />
                    <div className="course-level-badge">{course.level}</div>
                  </div>
                  <div className="course-info">
                    <h3>{course.title}</h3>
                    <p className="course-description">{course.description}</p>
                    <div className="course-details">
                      <span className="duration">⏱️ {course.duration}</span>
                      <span className="price">{course.price}</span>
                    </div>
                    <div className="course-features">
                      {course.features.map((feature, index) => (
                        <span key={index} className="feature-tag">✓ {feature}</span>
                      ))}
                    </div>
                    <div className="course-actions">
                      <button className="btn-enroll">Enroll Now</button>
                      <button className="btn-outline">Learn More</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add more sections for other course categories */}
          <div id="robotics" className="course-category-section">
            <h2 className="category-title">Robotics & Automation</h2>
            {/* ... robotics courses */}
          </div>

          <div id="drone-technology" className="course-category-section">
            <h2 className="category-title">Drone Technology</h2>
            {/* ... drone courses */}
          </div>

          <div id="ai-ml" className="course-category-section">
            <h2 className="category-title">AI & Machine Learning</h2>
            {/* ... AI/ML courses */}
          </div>

          <div id="iot" className="course-category-section">
            <h2 className="category-title">IoT Systems</h2>
            {/* ... IoT courses */}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="courses-cta">
        <div className="container">
          <h2>Ready to Start Your STEAM Journey?</h2>
          <p>Join thousands of students who have transformed their skills with our courses</p>
          <button className="cta-button">View All Course Details</button>
        </div>
      </section>
    </div>
  );
};

export default SteamCourses;