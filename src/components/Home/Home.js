import React, { useState, useEffect, useRef } from 'react';
import './Home.css';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';

const Home = () => {
  // Sample data - replace with your actual data
  const courses = [
    {
      id: 1,
      title: "3D Printing Fundamentals",
      description: "Learn 3D modeling, printing techniques, and prototyping",
      image: "/assets/courses/3d-printing.jpg",
      duration: "8 weeks",
      level: "Beginner"
    },
    {
      id: 2,
      title: "DIY Satellite Technology",
      description: "Build and program your own satellite systems",
      image: "/assets/courses/satellite.jpg",
      duration: "12 weeks",
      level: "Intermediate"
    },
    {
      id: 3,
      title: "Robotics & Automation",
      description: "Master robotic systems and automation principles",
      image: "/assets/courses/robotics.jpg",
      duration: "10 weeks",
      level: "Beginner"
    },
    {
      id: 4,
      title: "Drone Technology",
      description: "Learn drone design, programming, and applications",
      image: "/assets/courses/drone.jpg",
      duration: "6 weeks",
      level: "Intermediate"
    },
    {
      id: 5,
      title: "AI & Machine Learning",
      description: "Introduction to artificial intelligence and ML concepts",
      image: "/assets/courses/ai-ml.jpg",
      duration: "14 weeks",
      level: "Advanced"
    },
    {
      id: 6,
      title: "IoT Systems",
      description: "Build connected devices and IoT solutions",
      image: "/assets/courses/iot.jpg",
      duration: "8 weeks",
      level: "Intermediate"
    }
  ];

  const products = [
    {
      id: 1,
      name: "Aerial-Ground Robotic System",
      description: "Integrated drone and ground robot system for complex operations",
      image: "🤖"
    },
    {
      id: 2,
      name: "Drone Docking Station",
      description: "Advanced docking solutions for autonomous drone operations",
      image: "🛰️"
    }
  ];

  const rndProjects = [
    {
      id: 1,
      title: "Autonomous Drone Systems",
      description: "Developing fully autonomous drone navigation and docking",
      progress: 85
    },
    {
      id: 2,
      title: "Educational Robotics",
      description: "Creating accessible STEM education tools and platforms",
      progress: 90
    },
    {
      id: 3,
      title: "Satellite Technology",
      description: "DIY satellite kits for educational and research purposes",
      progress: 70
    }
  ];

  const customers = [
    { id: 1, name: "TechCorp", logo: "🏢" },
    { id: 2, name: "Global Bank", logo: "💳" },
    { id: 3, name: "HealthPlus", logo: "🏥" },
    { id: 4, name: "EduNet", logo: "🎓" },
    { id: 5, name: "AutoDrive", logo: "🚗" },
    { id: 6, name: "SmartCity", logo: "🏙️" }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CTO, TechCorp",
      text: "A.T.Matrix's robotic systems revolutionized our operations. Their technology is truly cutting-edge.",
      avatar: "👩‍💼"
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "Director, EduNet",
      text: "The STEAM courses transformed our educational programs. Students are engaged and learning advanced concepts.",
      avatar: "👨‍💼"
    },
    {
      id: 3,
      name: "Emma Davis",
      position: "CEO, HealthPlus",
      text: "Their drone docking technology provided innovative solutions for our medical delivery systems.",
      avatar: "👩‍⚕️"
    },
    {
      id: 4,
      name: "James Wilson",
      position: "Head of R&D, AutoDrive",
      text: "Collaborating with A.T.Matrix on autonomous systems has been groundbreaking for our industry.",
      avatar: "👨‍🏫"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const carouselRef = useRef(null);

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
      handleNextSlide();
    }, 5000); // Increased to 5 seconds for better user experience

    return () => clearInterval(interval);
  }, [totalSlides, isPaused, isAnimating]);

  const handleNextSlide = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setCurrentSlide(current => 
      current === totalSlides - 1 ? 0 : current + 1
    );
    
    // Reset animation state after transition
    setTimeout(() => setIsAnimating(false), 700);
  };

  const handlePrevSlide = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setCurrentSlide(current => 
      current === 0 ? totalSlides - 1 : current - 1
    );
    
    // Reset animation state after transition
    setTimeout(() => setIsAnimating(false), 700);
  };

  const goToSlide = (index) => {
    if (isAnimating || index === currentSlide) return;
    
    setIsAnimating(true);
    setCurrentSlide(index);
    
    // Reset animation state after transition
    setTimeout(() => setIsAnimating(false), 700);
  };

  // Get courses for current slide
  const getCurrentSlideCourses = () => {
    const startIndex = currentSlide * coursesPerSlide;
    return courses.slice(startIndex, startIndex + coursesPerSlide);
  };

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
            <source src="/assets/demo_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="video-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="logo-container">
            <img src="/assets/logo2.png" alt="A.T.Matrix Logo" className="logo" />
          </div>
          <h2>Welcome to A.T.Matrix</h2>
          <p className="hero-subtitle">Building Tomorrow's Innovators Through <span className="highlight">STEAM & Robotics</span></p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Explore Courses</button>
            <button className="btn btn-secondary">View Products</button>
          </div>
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
            <p>Hands-on learning experiences in cutting-edge technology</p>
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
                  <div className="course-image-container">
                    <img 
                      src={course.image} 
                      alt={course.title}
                      className="course-image"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/400x300/667eea/ffffff?text=${encodeURIComponent(course.title)}`;
                      }}
                    />
                    <div className="course-badge">{course.level}</div>
                  </div>
                  <div className="course-content">
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                    <div className="course-meta">
                      <span className="duration">📅 {course.duration}</span>
                      <span className="level">🎯 {course.level}</span>
                    </div>
                    <button className="course-btn">Enroll Now</button>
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
        </div>
      </section>

      {/* Rest of your sections remain the same */}
      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Products</h2>
            <p>Innovative robotic systems built for performance and reliability</p>
          </div>
          <div className="products-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">{product.image}</div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-actions">
                  <button className="btn btn-outline">View Details</button>
                  <button className="btn btn-primary">Request Demo</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rnd-section">
        <div className="container">
          <div className="section-header">
            <h2>Research & Development</h2>
            <p>Pushing the boundaries of technology through innovation</p>
          </div>
          <div className="rnd-projects">
            {rndProjects.map(project => (
              <div key={project.id} className="rnd-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="progress-container">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                  <span className="progress-text">{project.progress}% Complete</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="customers-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Valued Customers</h2>
            <p>Trusted by educational institutions and industry leaders</p>
          </div>
          <div className="customers-grid">
            {customers.map(customer => (
              <div key={customer.id} className="customer-logo">
                <div className="customer-icon">{customer.logo}</div>
                <span>{customer.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>What Our Clients Say</h2>
            <p>Don't just take our word for it</p>
          </div>
          <div className="testimonials-container">
            <div className="testimonials-scroll">
              {testimonials.map(testimonial => (
                <div key={testimonial.id} className="testimonial-card">
                  <div className="testimonial-content">
                    <div className="testimonial-avatar">{testimonial.avatar}</div>
                    <p className="testimonial-text">"{testimonial.text}"</p>
                    <div className="testimonial-author">
                      <strong>{testimonial.name}</strong>
                      <span>{testimonial.position}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;