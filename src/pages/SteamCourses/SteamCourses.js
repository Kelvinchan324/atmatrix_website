import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaArrowUp, FaEnvelope, FaTimes } from 'react-icons/fa';
import './SteamCourses.css';
import Footer from '../../components/Footer/Footer';
import { withManagedTracks } from '../../content/managedContent';
import { useLanguage } from '../../context/LanguageContext';

export const tracks = [
  {
    id: 'steam-car',
    number: '01',
    title: 'STEAM Car Competition Series',
    shortTitle: 'STEAM Car',
    description: 'Build four connected robotic systems, then combine them into one intelligent vehicle for the A.T.Matrix STEAM Car Challenge.',
    color: '#6c63ff',
    courses: [
      {
        title: 'Build Your Own AI YOLO Tracker',
        image: './assets/courses/raspberry-pi-vision.jpeg',
        summary: 'Create a Raspberry Pi vision system that detects and tracks selected objects in real time.',
        outcome: 'A Raspberry Pi vision system that detects and tracks selected objects.',
        audience: 'Basic computer skills; introductory Python is helpful but not compulsory.',
        topics: ['Raspberry Pi and camera setup', 'Digital images and computer vision', 'YOLO object detection', 'Collecting and labelling images', 'Real-time tracking', 'Sharing detection results']
      },
      {
        title: 'Build Your Own Robotic Arm',
        image: './assets/courses/robotics.jpg',
        summary: 'Build and program a robotic arm for vision-guided pick-and-place tasks.',
        outcome: 'A programmable robotic arm capable of completing pick-and-place tasks.',
        audience: 'Level 1 or basic Raspberry Pi and programming experience.',
        topics: ['Arm structures and joints', 'Servo motors and connections', 'Raspberry Pi motor control', 'Movement sequences', 'Forward and inverse kinematics', 'Vision-guided movement']
      },
      {
        title: 'Build Your Own Competition Car: Wheelbase and Navigation',
        image: './assets/courses/robotics.jpg',
        summary: 'Construct a mobile base and develop controlled and autonomous navigation.',
        outcome: 'A mobile robotic platform capable of controlled and autonomous navigation.',
        audience: 'Basic Python and electronics knowledge.',
        topics: ['Chassis and wheelbase design', 'Motors and motor drivers', 'Power management', 'Remote-control driving', 'Obstacle avoidance and line following', 'Route planning']
      },
      {
        title: 'STEAM Car System Integration and Competition',
        image: './assets/courses/robotics.jpg',
        summary: 'Combine vision, robotic-arm and navigation modules into a competition-ready vehicle.',
        outcome: 'A complete intelligent car ready for the A.T.Matrix STEAM Car Challenge.',
        audience: 'Completion of Levels 1–3 or equivalent experience.',
        topics: ['Mechanical and electrical integration', 'Communication between modules', 'Vision-guided navigation', 'Competition strategy', 'Testing and optimization', 'Team project management']
      }
    ]
  },
  {
    id: 'ai-learning',
    number: '02',
    title: 'AI Learning Series',
    shortTitle: 'AI Learning',
    description: 'Progress from everyday AI literacy to content creation, application development and the mathematical foundations of machine learning.',
    color: '#00a8a8',
    courses: [
      {
        title: 'AI in Everyday Life',
        image: './assets/courses/basic-ai.jpeg',
        summary: 'Discover everyday AI and use it safely for stories, images, presentations and school projects.',
        outcome: 'An AI-assisted story, poster, presentation or school project.',
        audience: 'Young beginners, approximately ages 6+.',
        topics: ['What artificial intelligence is', 'AI in everyday technology', 'Useful prompting', 'AI-assisted storytelling', 'Creating images and presentations', 'Safety, privacy and responsible AI']
      },
      {
        title: 'Vibe Coding with AI',
        image: './assets/courses/intermediate-ai.jpeg',
        summary: 'Use natural language and AI assistance to turn an idea into a working digital application.',
        outcome: 'A simple web application, game or productivity tool.',
        audience: 'Ages 9+ with basic computer skills.',
        topics: ['Turning ideas into requirements', 'Prompt engineering for coding', 'HTML, CSS and JavaScript', 'Understanding generated code', 'Debugging with AI', 'Testing and improvement']
      },
      {
        title: 'Build Your Personal Portfolio Website with AI',
        image: './assets/courses/intermediate-ai.jpeg',
        summary: 'Plan, build and publish a polished website showcasing your interests and achievements.',
        outcome: 'A published personal portfolio website.',
        audience: 'Vibe Coding or equivalent basic web-development experience.',
        topics: ['Personal branding', 'Portfolio structure', 'Visual hierarchy', 'Responsive web design', 'Accessibility and privacy', 'Deployment and maintenance']
      },
      {
        title: 'AI Mastery: Algorithms and Mathematics',
        image: './assets/courses/intermediate-ai.jpeg',
        summary: 'Understand how machine-learning systems work and train a small model of your own.',
        outcome: 'A trained AI model with a technical explanation of its data, algorithm and performance.',
        audience: 'Ages 13+ with Python and age-appropriate mathematics.',
        topics: ['Data, features and labels', 'Vectors, matrices and probability', 'Regression and classification', 'Neural-network fundamentals', 'Training and model evaluation', 'Bias, overfitting and responsible AI']
      }
    ]
  },
  {
    id: '3d-printing',
    number: '03',
    title: '3D Printing Series',
    shortTitle: '3D Printing',
    description: 'Develop creative fabrication skills through flexible product design, freehand 3D creation and independent printer operation.',
    color: '#ef6c70',
    courses: [
      {
        title: 'Build Your Own 3D-Printed Flexi Ball',
        image: './assets/courses/3d-printing.jpg',
        summary: 'Learn how geometry and material properties create flexible structures by making a custom flexi ball.',
        outcome: 'A customized 3D-printed flexible ball.',
        audience: 'Beginners, approximately ages 8+.',
        topics: ['Introduction to 3D printing', 'Flexible geometric structures', 'Repeating patterns', 'Model customization', 'Flexible filament', 'Slicing and print settings']
      },
      {
        title: '3D Pen Artistry',
        image: './assets/courses/3d-pen.jpg',
        summary: 'Create three-dimensional art by hand while learning shape, structure and assembly.',
        outcome: 'A collection of 3D artworks and one major final creation.',
        audience: 'Ages 7+; no prior experience required.',
        topics: ['3D pen operation and safety', 'Filament and temperature', 'Templates and freehand modelling', 'Joining and strengthening parts', 'Stable structures', 'Artistic finishing']
      },
      {
        title: '3D Printer Basics',
        image: './assets/courses/3d-printing.jpg',
        summary: 'Learn the complete digital fabrication workflow and operate an FDM printer independently.',
        outcome: 'A prepared, sliced and successfully printed product.',
        audience: 'Basic computer skills; Levels 1 and 2 are helpful but not compulsory.',
        topics: ['FDM printing principles', 'Printer setup and calibration', 'Model-file preparation', 'Supports, infill and layer height', 'Troubleshooting', 'Post-processing and maintenance']
      }
    ]
  },
  {
    id: 'robotics-space',
    number: '04',
    title: 'Robotics and Space Series',
    shortTitle: 'Robotics & Space',
    description: 'Build the programming, design and electronics skills required to create a working satellite-inspired system.',
    color: '#1778b5',
    courses: [
      {
        title: 'Python Programming Basics',
        image: './assets/courses/python-basics.jpg',
        summary: 'Build a programming foundation for electronics, robotics and satellite data processing.',
        outcome: 'A Python program that processes data or simulates a robotic system.',
        audience: 'Ages 10+; no previous programming experience required.',
        topics: ['Python syntax and data types', 'Conditions and loops', 'Lists and dictionaries', 'Functions and modules', 'Sensor-data processing', 'Debugging and control programs']
      },
      {
        title: '3D CAD Design',
        image: './assets/courses/cad-modeling.jpg',
        summary: 'Design printable mechanical components and enclosures using Tinkercad and Autodesk Fusion.',
        outcome: 'A printable engineering component or satellite enclosure.',
        audience: 'Basic computer skills.',
        topics: ['3D coordinates', 'Tinkercad fundamentals', 'Measurements and tolerances', 'Sketches and constraints', 'Parametric modelling', 'Design for 3D printing']
      },
      {
        title: 'Electronics and Circuit Design',
        image: './assets/courses/electronics.jpg',
        summary: 'Learn the physics and practical construction skills behind working electronic systems.',
        outcome: 'A working sensor-based electronic device.',
        audience: 'Basic mathematics and logical thinking.',
        topics: ['Voltage, current and resistance', "Ohm's law", 'Series and parallel circuits', 'Sensors and actuators', 'Breadboard prototyping', 'Soldering and debugging']
      },
      {
        title: 'Build Your Own Satellite',
        image: './assets/courses/satellite.png',
        summary: 'Combine programming, CAD and electronics to build a functional CanSat or educational CubeSat model.',
        outcome: 'A satellite-inspired system that collects, processes and transmits sensor data.',
        audience: 'Python, 3D CAD and electronics courses, or equivalent experience.',
        topics: ['Satellite missions and architecture', 'Mission planning', 'Subsystem integration', 'Sensors and power systems', 'Wireless telemetry', 'Testing and mission simulation']
      }
    ]
  }
];

const SteamCourses = () => {
  const { language, isZh, localize } = useLanguage();
  const courseTracks = withManagedTracks(tracks, language);
  const copy = localize(isZh ? {
    title: '我們的 STEAM 課程', subtitle: '四個循序漸進的系列，從好奇探索走向親手創造。', pathway: '課程系列路徑', pathways: 'STEAM 課程系列', level: '學術級別', selected: '已選系列', details: '系列及課程詳情', tracks: '課程系列', track: '課程系列', levels: '項課程', view: '查看課程詳情', start: '開始學習', ready: '準備展開您的 STEAM 學習旅程？', cta: '告訴我們學員的興趣及經驗，我們會協助選擇最合適的課程及級別。', contact: '查詢課程', close: '關閉課程詳情', learn: '學生將會學習', outcome: '完成成果', audience: '建議入學基礎', courseNumber: '課程編號', targetAge: '建議年齡', schoolForm: '建議年級', prerequisite: '先修要求', duration: '參考時數', inquire: '查詢這項課程', scroll: '返回頁首'
  } : {
    title: 'Our STEAM Courses', subtitle: 'Four progressive tracks. One pathway from curiosity to creation.', pathway: 'Course track pathway', pathways: 'STEAM course pathways', level: 'Academic level', selected: 'Selected pathway', details: 'Track and course details', tracks: 'Course tracks', track: 'Course track', levels: 'courses', view: 'View course details', start: 'Start learning', ready: 'Ready to begin your STEAM journey?', cta: "Tell us about the learner's interests and experience, and we'll help identify the best course and level.", contact: 'Contact us about courses', close: 'Close course details', learn: 'What students will learn', outcome: 'Final outcome', audience: 'Recommended starting point', courseNumber: 'Course number', targetAge: 'Target age', schoolForm: 'School form', prerequisite: 'Prerequisite', duration: 'Reference duration', inquire: 'Inquire about this course', scroll: 'Scroll to top'
  });
  const location = useLocation();
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeTrack, setActiveTrack] = useState(courseTracks[0].id);
  const selectedTrack = courseTracks.find(track => track.id === activeTrack) || courseTracks[0];

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  }, [location]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedCourse ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selectedCourse]);
  useEffect(() => setSelectedCourse(null), [language]);

  return (
    <div className="steam-courses-page">
      <section className="courses-hero">
        <div className="hero-content">
          <h1>{copy.title}</h1>
          <p className="hero-subtitle">{copy.subtitle}</p>
        </div>
      </section>

      <main id="course-pathways" className="pathways-section">
        <div className="container">
          <section className="course-pathway-overview" aria-labelledby="pathway-overview-title">
            <div className="section-header pathways-heading">
              <h2 id="pathway-overview-title">{copy.pathway}</h2>
            </div>

            <div className="course-pathway-lines" role="tablist" aria-label={copy.pathways}>
              {courseTracks.map(track => (
                <div
                  className={`course-pathway-line ${activeTrack === track.id ? 'active' : ''}`}
                  key={track.id}
                  role="tab"
                  tabIndex="0"
                  aria-selected={activeTrack === track.id}
                  style={{ '--track-color': track.color }}
                  onMouseEnter={() => setActiveTrack(track.id)}
                  onFocus={() => setActiveTrack(track.id)}
                  onClick={() => setActiveTrack(track.id)}
                >
                  <span className="course-pathway-name"><small>{track.number}</small>{track.title}</span>
                  <span className="course-pathway-levels">
                    {track.courses.map((course) => (
                      <span className="course-pathway-level" key={course.title} tabIndex="0" aria-label={`${course.academicLevel}: ${course.title}`}>
                        <i /><b>{course.levelCode}</b>
                        <span className="course-pathway-popover">
                          <img src={course.image} alt={course.title} />
                          <span><small>{course.academicLevel}</small><strong>{course.title}</strong><em>{course.summary}</em></span>
                        </span>
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>

            <div className="course-pathway-intro" style={{ '--track-color': selectedTrack.color }}>
              <span>{selectedTrack.number} / {copy.selected}</span>
              <h3>{selectedTrack.title}</h3>
              <p>{selectedTrack.description}</p>
            </div>

          </section>

          <div className="section-header pathways-heading">
            <h2>{copy.details}</h2>
          </div>

          <nav className="track-jump-nav" aria-label={copy.tracks}>
            {courseTracks.map(track => <a key={track.id} href={`#${track.id}`}><span>{track.number}</span>{track.shortTitle}</a>)}
          </nav>

          <div className="tracks-list">
            {courseTracks.map((track) => (
              <section className="track-section" id={track.id} key={track.id} style={{ '--track-color': track.color }}>
                <header className="track-header">
                  <div className="track-number">{track.number}</div>
                  <div>
                    <p className="track-label">{copy.track}</p>
                    <h2>{track.title}</h2>
                    <p>{track.description}</p>
                  </div>
                  <div className="track-count">{track.courses.length}<span>{copy.levels}</span></div>
                </header>

                <div className="track-course-grid">
                  {track.courses.map((course, index) => (
                    <article className="pathway-course-card" key={course.title}>
                      <div className="pathway-course-image"><img src={course.image} alt={course.title} /><span>{course.academicLevel}</span></div>
                      <div className="pathway-course-body">
                        <p className="course-sequence">{String(index + 1).padStart(2, '0')} / {String(track.courses.length).padStart(2, '0')}</p>
                        <h3>{course.title}</h3>
                        <p>{course.summary}</p>
                        <button type="button" onClick={() => setSelectedCourse({ ...course, trackTitle: track.title, color: track.color })}>{copy.view} <span aria-hidden="true">→</span></button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      <section className="courses-cta">
        <div className="container cta-content">
          <span className="section-kicker">{copy.start}</span>
          <h2>{copy.ready}</h2>
          <p>{copy.cta}</p>
          <Link to="/contact-us" className="btn-primary"><FaEnvelope /> {copy.contact}</Link>
        </div>
      </section>

      {selectedCourse && (
        <div className="course-modal-overlay" onClick={() => setSelectedCourse(null)} role="presentation">
          <div className="course-modal pathway-modal" role="dialog" aria-modal="true" aria-labelledby="course-modal-title" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedCourse(null)} aria-label={copy.close}><FaTimes /></button>
            <div className="pathway-modal-banner" style={{ '--modal-color': selectedCourse.color }}>
              <span>{selectedCourse.trackTitle} · {selectedCourse.academicLevel}{selectedCourse.courseNumber ? ` · ${selectedCourse.courseNumber}` : ''}</span>
              <h2 id="course-modal-title">{selectedCourse.title}</h2>
            </div>
            <div className="modal-content">
              <div className="modal-section"><h3>{copy.learn}</h3><div className="topics-grid">{selectedCourse.topics.map(topic => <div key={topic}>✓ {topic}</div>)}</div></div>
              <div className="modal-info-grid">
                <div><h3>{copy.level}</h3><p>{selectedCourse.academicLevel}</p></div>
                <div><h3>{copy.targetAge}</h3><p>{selectedCourse.targetAge}{selectedCourse.schoolForm ? ` · ${selectedCourse.schoolForm}` : ''}</p></div>
                <div><h3>{copy.prerequisite}</h3><p>{selectedCourse.prerequisite}</p></div>
                <div><h3>{copy.duration}</h3><p>{selectedCourse.duration}{selectedCourse.courseNumber ? ` · ${copy.courseNumber} ${selectedCourse.courseNumber}` : ''}</p></div>
                <div><h3>{copy.outcome}</h3><p>{selectedCourse.outcome}</p></div>
                <div><h3>{copy.audience}</h3><p>{selectedCourse.audience}</p></div>
              </div>
              <Link to="/contact-us" className="btn-contact modal-contact"><FaEnvelope /> {copy.inquire}</Link>
            </div>
          </div>
        </div>
      )}

      {showScrollTop && <button className="scroll-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label={copy.scroll}><FaArrowUp /></button>}
      <Footer />
    </div>
  );
};

export default SteamCourses;
