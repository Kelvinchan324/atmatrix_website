import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaClock, FaUserGraduate, FaSearch, FaPlay, FaPause, FaArrowUp, FaEnvelope } from 'react-icons/fa';
import './SteamCourses.css';
import Footer from '../../components/Footer/Footer';

const SteamCourses = () => {
  const location = useLocation();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const videoRef = useRef(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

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

const courseCategories = [
  {
    id: 'ai-programming',
    title: 'Artificial Intelligence & Programming',
    icon: '🧠',
    description: 'Master AI tools, prompt engineering, Python, and build real-world AI applications',
    color: '#667eea',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    id: 'robotics-autonomous',
    title: 'Robotics & Autonomous Systems',
    icon: '🤖',
    description: 'Design and program robots, robotic dogs, and even satellites',
    color: '#4facfe',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  {
    id: 'iot-embedded',
    title: 'IoT & Embedded Hardware',
    icon: '📡',
    description: 'Connect sensors, build smart devices, and explore computer vision on Raspberry Pi',
    color: '#43e97b',
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
  },
  {
    id: '3d-printing',
    title: '3D Printing & Digital Fabrication',
    icon: '🖨️',
    description: 'Turn digital designs into physical objects with 3D printers and pens',
    color: '#f093fb',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  }
];

  const allCourses = [
  // 1. Basic AI Course
  {
    id: 1,
    category: 'ai-programming',
    title: "Basic AI Course",
    description: "Learn to use different free AI tools to generate various digital content. Create AI-generated art, music, and text.",
    fullDescription: "This introductory course empowers you to harness the power of AI without any coding. Explore a variety of free AI tools to generate stunning images, compose music, produce videos, design posters, and create digital avatars. Through hands-on projects, you'll learn to combine these tools to produce creative multimedia content, such as a poster with a QR code that leads to a music video of a singing digital avatar. Perfect for artists, content creators, and curious beginners.",
    image: "./assets/courses/basic-ai.jpeg",
    duration: "8 lessons",
    level: "Beginner",
    features: ["AI Image Generation", "AI Music Composition", "AI Video Creation", "Digital Avatars", "Multimedia Project Integration"],
    syllabus: [
      "Lesson 1: Introduction to AI Tools and Ethics",
      "Lesson 2: Generating Art and Images with AI",
      "Lesson 3: Creating Music and Sound Effects",
      "Lesson 4: Producing AI-Generated Videos",
      "Lesson 5: Designing Posters and Graphics",
      "Lesson 6: Building and Animating Digital Avatars",
      "Lesson 7: QR Code Generation and Integration",
      "Lesson 8: Final Project – Combined AI Creation"
    ],
    requirements: ["No prior experience needed", "Basic computer skills", "Creative curiosity"]
  },

  // 2. Intermediate AI Course
  {
    id: 2,
    category: 'ai-programming',
    title: "Intermediate AI Course",
    description: "Dive into programming with AI. Build your personal website using AI, learn to use AI agents for real-world tasks, and master prompt engineering.",
    fullDescription: "Take your AI skills to the next level by learning to program with AI assistance (vibe coding). This course covers prompt engineering, using AI agents to automate tasks, and applying design thinking for human-centered problem solving. You'll build a personal website with AI and explore how AI can be integrated into real-world projects. Ideal for those with basic programming knowledge who want to leverage AI in development.",
    image: "./assets/courses/intermediate-ai.jpeg",
    duration: "10 lessons",
    level: "Intermediate",
    features: ["Prompt Engineering", "AI-Assisted Coding", "Design Thinking", "AI Agents", "Personal Website Development"],
    syllabus: [
      "Lesson 1: Advanced Prompt Engineering Techniques",
      "Lesson 2: Design Thinking for AI Solutions",
      "Lesson 3: Building a Personal Website with AI (Part 1)",
      "Lesson 4: Building a Personal Website with AI (Part 2)",
      "Lesson 5: Introduction to AI Agents",
      "Lesson 6: Automating Tasks with AI Agents",
      "Lesson 7: Integrating AI into Web Applications",
      "Lesson 8: Problem Solving with AI",
      "Lesson 9: Project Planning and Design",
      "Lesson 10: Final Project – AI-Powered Solution"
    ],
    requirements: ["Basic programming knowledge", "Familiarity with web concepts", "Creative problem-solving mindset"]
  },

  // 3. Robotic Dog Course
  {
    id: 3,
    category: 'robotics-autonomous',
    title: "Robotic Dog Course",
    description: "Explore the physics of robots and robotic dogs, and learn to program and control the Unitree GO2 robotic dog.",
    fullDescription: "Get hands-on with advanced robotics using the Unitree GO2 robotic dog. This course covers the physics of legged robots, the AI algorithms that enable autonomous behavior, and practical control methods using easy block coding. You'll learn to program the dog to walk, run, perform tricks, and respond to its environment. Perfect for robotics enthusiasts and future engineers.",
    image: "./assets/courses/robotic-dog.jpeg",
    duration: "8 lessons",
    level: "Intermediate",
    features: ["Robot Physics", "Legged Locomotion", "Unitree GO2 Programming", "Block Coding", "Sensor Integration"],
    syllabus: [
      "Lesson 1: Introduction to Quadruped Robots",
      "Lesson 2: Physics of Walking and Stability",
      "Lesson 3: Unitree GO2 Hardware Overview",
      "Lesson 4: Basic Movement Programming",
      "Lesson 5: Sensor Feedback and Environment Interaction",
      "Lesson 6: Autonomous Behaviors with AI",
      "Lesson 7: Advanced Tricks and Maneuvers",
      "Lesson 8: Final Project – Obstacle Course Challenge"
    ],
    requirements: ["Basic programming logic", "Interest in robotics", "No prior robot experience required"]
  },

  // 4. Python Programming Fundamentals
  {
    id: 4,
    category: 'ai-programming',
    title: "Python Programming Fundamentals",
    description: "Learn the basics of Python. Perfect for those with no prior coding experience who want to start their programming journey.",
    fullDescription: "Start your coding journey with Python, the most beginner-friendly and versatile programming language. This course covers core concepts: variables, data types, loops, conditionals, functions, and simple scripts. Through hands-on exercises, you'll build a solid foundation for further study in web development, data science, or automation.",
    image: "./assets/courses/python-basics.jpg",
    duration: "8 weeks",
    level: "Beginner",
    features: ["Python Syntax", "Variables & Data Types", "Control Flow", "Functions", "Basic Scripting"],
    syllabus: [
      "Week 1: Setting Up Python and First Program",
      "Week 2: Variables, Strings, and Numbers",
      "Week 3: Lists and Dictionaries",
      "Week 4: Conditionals and Loops",
      "Week 5: Functions and Modules",
      "Week 6: File Handling",
      "Week 7: Error Handling and Debugging",
      "Week 8: Final Project – Simple Python Application"
    ],
    requirements: ["Basic computer literacy", "No prior programming experience needed"]
  },

  // 5. IoT with Raspberry Pi & Sensor Integration
  {
    id: 5,
    category: 'iot-embedded',
    title: "IoT with Raspberry Pi & Sensor Integration",
    description: "Dive into the Internet of Things using Raspberry Pi. Learn to connect and program various sensors.",
    fullDescription: "Explore the exciting world of IoT with the Raspberry Pi. This course teaches you to connect and program sensors (temperature, humidity, motion, distance) and actuators (LEDs, motors, relays). You'll build real-world projects like a home automation system, weather station, and cloud-connected devices. By the end, you'll have the skills to create your own IoT solutions.",
    image: "./assets/courses/raspberry-pi-iot.jpeg",
    duration: "12 weeks",
    level: "Intermediate",
    features: ["Raspberry Pi Setup", "Sensor Interfacing", "Actuator Control", "IoT Protocols", "Cloud Integration"],
    syllabus: [
      "Week 1: Raspberry Pi Basics and Setup",
      "Week 2: Python for Hardware",
      "Week 3: Digital Input/Output (LEDs, Buttons)",
      "Week 4: Analog Sensors (Temperature, Light)",
      "Week 5: Motion and Distance Sensors",
      "Week 6: Actuators – Motors and Relays",
      "Week 7: IoT Communication Protocols (MQTT, HTTP)",
      "Week 8: Cloud Platforms for IoT",
      "Week 9: Data Logging and Visualization",
      "Week 10: Building a Home Automation Project",
      "Week 11: Troubleshooting and Optimization",
      "Week 12: Capstone IoT Project"
    ],
    requirements: ["Basic Python knowledge", "Familiarity with basic electronics is a plus", "Computer with SD card slot"]
  },

  // 6. AI Computer Vision on Raspberry Pi
  {
    id: 6,
    category: 'iot-embedded',
    title: "AI Computer Vision on Raspberry Pi",
    description: "Explore AI on the Raspberry Pi. Use Python and OpenCV to build computer vision projects.",
    fullDescription: "Combine AI and computer vision on the Raspberry Pi. Learn to use OpenCV with Python to build projects like face detection, object recognition, motion tracking, and even deploy lightweight AI models. This hands-on course will enable you to create intelligent camera systems for surveillance, robotics, or smart devices.",
    image: "./assets/courses/raspberry-pi-vision.jpeg",
    duration: "6 weeks",
    level: "Advanced",
    features: ["OpenCV Basics", "Face Detection", "Object Recognition", "Motion Tracking", "AI Model Deployment"],
    syllabus: [
      "Week 1: Setting Up Raspberry Pi for Computer Vision",
      "Week 2: OpenCV Fundamentals and Image Processing",
      "Week 3: Face Detection and Recognition",
      "Week 4: Object Detection with Pre-trained Models",
      "Week 5: Motion Tracking and Analysis",
      "Week 6: Final Project – Smart Camera System"
    ],
    requirements: ["Intermediate Python", "Raspberry Pi experience", "Basic understanding of AI concepts"]
  },

  // 7. 3D Printing Pen Artistry (adapted from your detailed version, id adjusted, duration to "6 lessons")
  {
    id: 7,
    category: '3d-printing',
    title: "3D Printing Pen Artistry",
    description: "Create stunning 3D artwork and designs using 3D printing pens. Learn freehand 3D modeling and artistic expression.",
    fullDescription: "This comprehensive course teaches you the art of 3D printing pen usage. From basic techniques to advanced artistic expressions, you'll learn how to create stunning 3D artwork, sculptures, and functional designs. Perfect for artists, designers, and hobbyists looking to explore this exciting medium.",
    image: "./assets/courses/3d-pen.jpg",
    duration: "6 lessons",
    level: "Beginner",
    features: ["Freehand 3D Modeling", "Artistic Techniques", "Material Properties", "Creative Projects"],
    syllabus: [
      "Week 1: Introduction to 3D Printing Pens & Safety",
      "Week 2: Basic Shapes & Structural Techniques",
      "Week 3: Advanced Freehand Modeling",
      "Week 4: Sculpture & Artistic Expressions",
      "Week 5: Functional Design & Prototyping",
      "Week 6: Final Project & Portfolio Development"
    ],
    requirements: ["No prior experience needed", "Creative mindset", "Basic hand coordination"]
  },

  // 8. 3D Printing Fundamentals
  {
    id: 8,
    category: '3d-printing',
    title: "3D Printing Fundamentals",
    description: "Master the basics of 3D printing technology, from model slicing to product finishing.",
    fullDescription: "Learn everything you need to know about FDM 3D printing. This course covers printer setup, model preparation, slicing software, troubleshooting, and post-processing techniques. By the end, you'll be able to confidently operate 3D printers and create high-quality prints.",
    image: "./assets/courses/3d-printing.jpg",
    duration: "8 lessons",
    level: "Intermediate",
    features: ["Printer Operation", "Model Slicing", "Troubleshooting", "Quality Control", "Post-processing"],
    syllabus: [
      "Week 1: 3D Printing Technology Overview",
      "Week 2: Printer Setup & Calibration",
      "Week 3: Slicing Software Mastery",
      "Week 4: Material Science & Selection",
      "Week 5: Advanced Printing Techniques",
      "Week 6: Troubleshooting Common Issues",
      "Week 7: Post-processing & Finishing",
      "Week 8: 3D Printing Capstone Project"
    ],
    requirements: ["Basic computer skills", "Interest in technology", "Patience for troubleshooting"]
  },

  // 9. 3D CAD Modeling Mastery
  {
    id: 9,
    category: '3d-printing',
    title: "3D CAD Modeling Mastery",
    description: "Advanced 3D modeling and design using professional CAD software.",
    fullDescription: "Take your 3D modeling skills to the next level with professional CAD software. Learn parametric modeling, assembly design, technical drawing, and preparation for 3D printing. This course is perfect for aspiring engineers and product designers.",
    image: "./assets/courses/cad-modeling.jpg",
    duration: "8 lessons",
    level: "Intermediate",
    features: ["CAD Software", "Parametric Modeling", "Technical Drawing", "3D Printing Preparation"],
    syllabus: [
      "Week 1: CAD Software Fundamentals",
      "Week 2: Sketching & Basic Features",
      "Week 3: Advanced Modeling Techniques",
      "Week 4: Parametric Design & Constraints",
      "Week 5: Assembly Design & Management",
      "Week 6: Technical Drawing & Documentation",
      "Week 7: Design for 3D Printing",
      "Week 8: Professional Portfolio Project"
    ],
    requirements: ["Basic 3D printing knowledge", "Computer literacy", "Interest in technical design"]
  },

  // 10. Electronics & Circuit Design
  {
    id: 10,
    category: 'iot-embedded',
    title: "Electronics & Circuit Design",
    description: "Learn electronic fundamentals, circuit design, and PCB creation.",
    fullDescription: "From basic electronics to complex circuit design, this course covers everything you need to start building your own electronic devices. Learn about components, circuit analysis, PCB design, and prototyping techniques.",
    image: "./assets/courses/electronics.jpg",
    duration: "10 lessons",
    level: "Intermediate",
    features: ["Circuit Analysis", "PCB Design", "Component Selection", "Prototyping", "Testing & Debugging"],
    syllabus: [
      "Week 1: Electronic Components & Theory",
      "Week 2: Basic Circuit Design",
      "Week 3: Analog Electronics Fundamentals",
      "Week 4: Digital Electronics Basics",
      "Week 5: Microcontroller Introduction",
      "Week 6: PCB Design & Layout",
      "Week 7: Soldering & Assembly Techniques",
      "Week 8: Circuit Testing & Debugging",
      "Week 9: Power Supply Design",
      "Week 10: Final Electronic Project"
    ],
    requirements: ["Basic math skills", "Logical thinking", "Interest in technology"]
  },

  // 11. Robotics & Automation Engineering
  {
    id: 11,
    category: 'robotics-autonomous',
    title: "Robotics & Automation Engineering",
    description: "Design, build, and program robotic systems for various applications.",
    fullDescription: "Comprehensive robotics course covering mechanical design, electronics, programming, and automation. Build complete robotic systems and learn industrial automation principles.",
    image: "./assets/courses/robotics.jpg",
    duration: "12 lessons",
    level: "Advanced",
    features: ["Mechanical Design", "Motor Control", "Sensor Integration", "Automation Systems", "AI Programming"],
    syllabus: [
      "Week 1: Robotics Fundamentals & History",
      "Week 2: Mechanical Systems & Design",
      "Week 3: Motor Types & Control Systems",
      "Week 4: Sensor Technology & Integration",
      "Week 5: Basic Robotics Programming",
      "Week 6: Kinematics & Motion Planning",
      "Week 7: Computer Vision Basics",
      "Week 8: AI in Robotics",
      "Week 9: Industrial Automation",
      "Week 10: Mobile Robotics",
      "Week 11: Advanced Control Systems",
      "Week 12: Capstone Robotics Project"
    ],
    requirements: ["Basic programming knowledge", "Electronics fundamentals", "Mechanical aptitude"]
  },

  // 12. DIY Satellite Technology
  {
    id: 12,
    category: 'robotics-autonomous',
    title: "DIY Satellite Technology",
    description: "Build and program your own satellite systems.",
    fullDescription: "Hands-on course in satellite technology. Learn about orbital mechanics, satellite subsystems, ground station setup, and data analysis from space missions. This advanced course takes you through the complete process of designing and building functional satellite systems.",
    image: "./assets/courses/satellite.png",
    duration: "20 lessons",
    level: "Advanced",
    features: ["Orbital Mechanics", "Satellite Design", "Data Analysis", "Space Mission Planning"],
    syllabus: [
      "Week 1-2: Space Technology & Satellite History",
      "Week 3-4: Orbital Mechanics & Mission Planning",
      "Week 5-6: Satellite Subsystems Design",
      "Week 7-8: Power & Communication Systems",
      "Week 9-10: Sensor Payload Integration",
      "Week 11-12: Sensor Data Handling",
      "Week 13-14: IoT Transmission & Processing",
      "Week 15-16: Satellite Programming & Control",
      "Week 17-18: Testing & Validation",
      "Week 19-20: Mission Simulation & Final Project"
    ],
    requirements: ["Advanced programming skills", "Electronics background", "Physics knowledge", "Strong commitment"]
  }
];

  const filteredCourses = allCourses.filter(course => {
    const matchesCategory = activeFilter === 'all' || course.category === activeFilter;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.features.some(feature => feature.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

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

  const openCourseModal = (course) => {
    setSelectedCourse(course);
    document.body.style.overflow = 'hidden';
  };

  const closeCourseModal = () => {
    setSelectedCourse(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="steam-courses-page">
      
      {/* Hero Section */}
      <section className="courses-hero">
        <div className="video-background">
          <video 
            ref={videoRef}
            autoPlay 
            loop 
            muted 
            playsInline
            className="hero-video"
          >
            <source src="./assets/steam_courses_hero.mp4" type="video/mp4" />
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
          <h1>STEAM Courses</h1>
          <p className="hero-subtitle">Get the most hands-on experience with our project-based STEAM courses</p>
          <div className="hero-stats">
          </div>
        </div>
      </section>

     {/* Learning Path Section */}
<section className="learning-path-section">
  <div className="container">
    <div className="section-header">
      <h2>Recommended Learning Path</h2>
      <p>We offer courses in 3 progressive levels</p>
    </div>
    <div className="learning-path">
      <div className="path-step">
        <div className="step-number">1️⃣</div>
        <div className="step-content">
          <h4>🐣 Beginner</h4>
          <p>
            Building Fundamentals<br />— no experience required
          </p>
        </div>
      </div>
      <div className="path-step">
        <div className="step-number">2️⃣</div>
        <div className="step-content">
          <h4>🚀 Intermediate</h4>
          <p>
            Expanding Skills<br />— real‑world projects
          </p>
        </div>
      </div>
      <div className="path-step">
        <div className="step-number">3️⃣</div>
        <div className="step-content">
          <h4>⚡ Advanced</h4>
          <p>
            Mastering Innovation<br />— complex systems
          </p>
        </div>
      </div>
    </div>
    <br /> {/* Adds line space before the notes */}
    <p className="path-note">✨ Start at any level that matches your experience.</p>
    <p className="path-note">💡 We offer flexible learning paths to shape your journey from beginner to advanced.</p>
  </div>
</section>

{/* Course Categories Overview */}
<section className="course-categories-overview">
  <div className="container"> 
    <div className="section-header">
      <h2>Our Course Categories</h2>
      <p>Explore our specialized technology domains</p>  {/* New subtitle */}
    </div>
    <div className="categories-grid">
      {courseCategories.map((category, index) => {
        const categoryCourses = allCourses.filter(course => course.category === category.id);
        return (
          <div 
            key={category.id}
            className="category-card"
            style={{ 
              background: category.gradient,
              animationDelay: `${index * 0.1}s`
            }}
          >
            <div className="category-icon">{category.icon}</div>
            <h3>{category.title}</h3>
            <p>{category.description}</p>
            
            {/* Course list inside the card */}
            <div 
              className="category-courses"
              style={{ 
                marginTop: '1rem', 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '0.5rem' 
              }}
            >
              {categoryCourses.map(course => (
                <span 
                  key={course.id}
                  style={{ 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    background: 'rgba(255,255,255,0.2)', 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '20px', 
                    fontSize: '0.85rem',
                    backdropFilter: 'blur(2px)'
                  }}
                >
                  <span style={{ marginRight: '0.25rem', fontSize: '1rem' }}>
                    {course.icon}
                  </span>
                  {course.title}
                </span>
              ))}
            </div>
            
            {/* Optional: keep the course count if you like */}
            {/* <div className="course-count" style={{ marginTop: '0.5rem' }}>
              {categoryCourses.length} {categoryCourses.length === 1 ? 'Course' : 'Courses'}
            </div> */}
          </div>
        );
      })}
    </div>
  </div>
</section>

{/* Courses Filter & Search */}
<section className="courses-filter-section">
  <div className="container">
    <div className="filter-container">
      <div className="search-box">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
      <div className="filter-buttons">
        <button 
          className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          All Courses
        </button>
        
        {/* Dynamically generate category buttons from courseCategories */}
        {courseCategories.map((category) => (
          <button
            key={category.id}
            className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
            onClick={() => setActiveFilter(category.id)}
          >
            {category.title.replace(' & ', ' & ').split(' ').slice(0, 2).join(' ')} 
            {/* Optional: shorten long names, e.g., "Artificial Intelligence" */}
          </button>
        ))}
      </div>
    </div>
  </div>
</section>

      {/* Courses Grid */}
      <section className="courses-grid-section">
        <div className="container">
          <div className="courses-header">
            <h2>All STEAM Courses</h2>
            <p className="results-count">
              Showing {filteredCourses.length} of {allCourses.length} courses
              {searchTerm && ` for "${searchTerm}"`}
            </p>
          </div>

          {filteredCourses.length === 0 ? (
            <div className="no-results">
              <h3>No courses found</h3>
              <p>Try adjusting your search or filter criteria</p>
              <button 
                className="btn-primary"
                onClick={() => {
                  setSearchTerm('');
                  setActiveFilter('all');
                }}
              >
                Show All Courses
              </button>
            </div>
          ) : (
            <div className={`courses-grid-detailed ${filteredCourses.length === 1 ? 'single-course' : ''}`}>
              {filteredCourses.map((course, index) => (
                <div 
                  key={course.id} 
                  className="course-card-detailed"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="course-image-container">
                    <img 
                      src={course.image} 
                      alt={course.title}
                      className="course-image"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/400x250/667eea/ffffff?text=${encodeURIComponent(course.title)}`;
                      }}
                    />
                    <div className="course-level-badge">{course.level}</div>
                  </div>
                  
                  <div className="course-content-detailed">
                    <div className="course-category-tag">{courseCategories.find(cat => cat.id === course.category)?.title}</div>
                    <h3>{course.title}</h3>
                    <p className="course-description">{course.description}</p>
                    
                    <div className="course-meta-detailed">
                      <div className="meta-item">
                        <FaClock className="meta-icon" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="meta-item">
                        <FaUserGraduate className="meta-icon" />
                        <span>{course.level}</span>
                      </div>
                    </div>

                    <div className="course-features">
                      {course.features.map((feature, idx) => (
                        <span key={idx} className="feature-tag">✓ {feature}</span>
                      ))}
                    </div>

                    <div className="course-actions">
                      <button 
                        className="btn-enroll"
                        onClick={() => openCourseModal(course)}
                      >
                        View Details
                      </button>
                      <Link to="/contact-us" className="btn-contact">
                        <FaEnvelope />
                        Inquire About This Course
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="courses-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your STEAM Journey?</h2>
            <p>Contact us today to learn more about our courses and enrollment</p>
            <div className="cta-buttons">
              <Link to="/contact-us" className="btn-primary">
                <FaEnvelope />
                Contact Us for Course Details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <div className="course-modal-overlay" onClick={closeCourseModal}>
          <div className="course-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeCourseModal}>×</button>
            
            <div className="modal-header">
              <img src={selectedCourse.image} alt={selectedCourse.title} />
              <div className="modal-header-content">
                <div className="course-category-tag">{courseCategories.find(cat => cat.id === selectedCourse.category)?.title}</div>
                <h2>{selectedCourse.title}</h2>
                <div className="modal-meta">
                  <span className="level-badge">{selectedCourse.level}</span>
                  <span className="duration"><FaClock /> {selectedCourse.duration}</span>
                </div>
              </div>
            </div>

            <div className="modal-content">
              <div className="modal-section">
                <h3>Course Description</h3>
                <p>{selectedCourse.fullDescription}</p>
              </div>

              <div className="modal-section">
                <h3>What You'll Learn</h3>
                <div className="features-grid">
                  {selectedCourse.features.map((feature, idx) => (
                    <div key={idx} className="feature-item">✓ {feature}</div>
                  ))}
                </div>
              </div>

              <div className="modal-section">
                <h3>Course Syllabus</h3>
                <div className="syllabus-list">
                  {selectedCourse.syllabus.map((item, idx) => (
                    <div key={idx} className="syllabus-item">
                      <span className="week">{item.split(':')[0]}</span>
                      <span className="topic">{item.split(':')[1]}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-section">
                <h3>Requirements</h3>
                <ul className="requirements-list">
                  {selectedCourse.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="modal-actions">
              <Link to="/contact-us" className="btn-enroll-large">
                <FaEnvelope />
                Contact Us to Enroll
              </Link>
              <button className="btn-outline" onClick={closeCourseModal}>Close</button>
            </div>
          </div>
        </div>
      )}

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

export default SteamCourses;
