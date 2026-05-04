import React, { useState, useEffect, useMemo } from 'react';
import './App.css';
import logoLight from './images/purp-profile.png';
import logoDark from './images/purp-profile-dark.png';

// Logos
import ccLogo from './logos/cc-logo.png';
import reactLogo from './logos/react-logo.png';
import nodeLogo from './logos/node.png';
import htmlCssjsLogo from './logos/html-js-css.png';
import javaLogo from './logos/java.png';
import bashLogo from './logos/bash.png';
import pythonLogo from './logos/python.png';
// import sqlLogo from './logos/sql.png';
// import kaliLogo from './logos/kali.png';
// import windowsLogo from './logos/windows.jpg';
// import scikitLogo from './logos/scikit.png';
// import csharpLogo from './logos/c#.jpg';
// import linuxLogo from './logos/linux.webp';


// Images
import Thumbnail from './images/MERN.png';
import Thumbnail1 from './images/shop.png';
import Thumbnail2 from './images/art.png';
import conference1 from './images/conference_pic.png';
import robotics from './images/robotics.png';
import certificate1 from './images/certificate1.png';
import certificate2 from './images/sql.png';
import counter from './images/counter.png';
import bank from './images/bank.jpeg';
import exoplanets from './images/exoplanets.png';
import nasahacks from './images/nasahacks.png'
import stocrates from './images/stocrates.png'
import bb84 from './images/bb84.png';
import bookstore from './images/bookstore.png';
import dramsys from './images/dramsys.png';
import hospital from './images/hospital.png';
import jlr from './images/jlrr.jpg';
import qiskit from './images/qiskit-win.jpg';
// import clubsday from './images/clubsday.png';
// import jarvis from './images/aiclub-minijarvis.jpg';
import sterling from './images/sterling.png';
import winhacks from './images/winhacks.png';
import ym from './images/ym.png';

function App() {
  // Dark Mode Toggle
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('darkMode');
    return savedMode ? JSON.parse(savedMode) : false;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  // Project Category Filter
  const [selectedCategory, setSelectedCategory] = useState('Featured');

  // Project Data
  const projects = [
    {
      title: 'Stocrates – AI Financial Literacy Platform (WinHacks 2026 Winner)',
      description: 'Next.js, FastAPI, Groq (Llama 3.3-70B)',
      details: [
        'Built a full-stack AI-powered platform integrating multiple financial data APIs with fallback logic for reliability.',
        'Designed deterministic chart-pattern analysis engine using historical market data.',
        'Integrated LLM inference with Socratic prompt guardrails to ensure educational-only responses.',
        '1st Place — WinHacks 2026 (Financial Literacy Category)'
      ],
      image: stocrates,
      link: 'https://devpost.com/software/stocrates',
      category: ['Featured', 'Full-Stack', 'AI/ML'],
    },
    {
      title: 'Quantum Key Distribution (BB84 Simulator)',
      description: 'Python, Qiskit',
      details: [
        'Implemented BB84 protocol with depolarizing noise models and QBER computation.',
        '1st Place — IBM Quantum Qiskit Fall Fest'
      ],
      image: bb84,
      link: 'https://github.com/Hadiyahh/quantum-key-distribution-bb84',
      category: ['Featured', 'AI/ML'],
    },
    {
      title: 'Non-Profit Database Management System',
      description: 'React, Django, PostgreSQL, Python',
      details: [
        'Built centralized financial management system for YM Sisters Canada serving 18+ cities, streamlining budget requests and expense tracking.',
        'Designed normalized PostgreSQL database with 15 tables, stored procedures, triggers, and role-based access control for treasurers and national board members.',
        'Developed React frontend with Django backend supporting CRUD operations: budget request submission, approval workflows, monthly financial reports, and audit logs.',
        'Implemented secure authentication, dashboard analytics, and automated petty cash reconciliation to reduce process errors and approval times.',
        'Project documentation available in public/Non-Profit Database Management System.pdf'
      ],
      image: ym,
      link: './Non-Profit Database Management System.pdf',
      category: ['Featured', 'Full-Stack'],
    },
    {
      title: 'DRAM Configuration Generation & Validation Pipeline',
      description: 'Python, DRAMSys',
      details: [
        'Developed automated pipeline for generating and validating DRAM configurations across 7 memory families (DDR3/4, HBM2, LPDDR4, MRAM, WIDEIO).',
        'Implemented validation engine with row/bank/column bit rules, power-of-two constraints, and family compatibility checks.',
        'Built simulation framework with DRAMSys integration for performance analysis, extracting metrics including power consumption, bandwidth, and energy efficiency.',
        'Created TDB analysis tools to compute energy-per-GB metrics for EV thermal optimization and Pareto tradeoff analysis.',
        'Project documentation available in public/DRAMSys and ResNet DRAM Optimization JLR Challenge #2.pdf'
      ],
      image: dramsys,
      link: './DRAMSys and ResNet DRAM Optimization JLR Challenge #2.pdf',
      category: ['Featured', 'Systems'],
    },
    {
      title: 'BookStore System – Agile Full-Stack Development',
      description: 'React, .NET, Azure DevOps, Scrum/XP',
      details: [
        'Led full-stack development using Scrum methodology with Azure Boards for sprint planning and backlog management.',
        'Built comprehensive e-commerce features: user authentication, cart/checkout with coupon system, wishlist, genre-based recommendations, and pre-order functionality.',
        'Developed admin dashboard with full CRUD operations for books, categories, suppliers, coupons, users, and order management with FK-safe deletion logic.',
        'Migrated entire frontend to React SPA with modern UI components, dark/light themes, and HTTPS-secured backend API integration with comprehensive MSTest coverage.'
      ],
      image: bookstore,
      link: 'https://github.com/Hadiyahh/COMP-4220-Group-Project',
      category: ['Full-Stack'],
    },
    {
      title: 'Hospital Management System',
      description: 'C++, SQLite, SQLiteCpp',
      details: [
        'Developed modular hospital management system with integrated SQLite database for patient, doctor, nurse, and pharmacy operations.',
        'Implemented pharmacy and nurse modules with inventory tracking, prescription management, and patient care workflows.',
        'Built cross-platform compilation support for Codespaces and local development (WSL/Debian).',
        'Collaborative team project with role-based module development and database integration.'
      ],
      image: hospital,
      link: 'https://github.com/Hadiyahh/3400-hospital',
      category: ['Systems'],
    },
    {
      title: 'Exoplanet Transit Classifier (NASA Space Apps)',
      description: 'FastAPI, React, Random Forest',
      details: [
        'Built an ML pipeline to classify Kepler/TESS light curves; developed backend API and dashboard visualizations.',
        '3rd Place Local, Global Nominee'
      ],
      image: exoplanets,
      link: 'https://nasa-exo-planets.vercel.app/',
      category: ['Featured', 'Full-Stack', 'AI/ML'],
    },
    {
      title: 'Bank Management System',
      description: 'C, Data Structures, Systems Programming',
      details: [
        'Developed command-line banking system using custom structs and singly linked lists for account management.',
        'Implemented secure transaction processing with password verification, balance checking, and XOR-based encryption.',
        'Built blockchain-inspired transaction grouping system organizing operations in blocks of 5 transactions.',
        'Features include customer creation with random ID generation, deposit/transfer operations, and password-protected account deletion.'
      ],
      image: bank,
      link: 'https://github.com/Hadiyahh/c-bank-system',
      category: ['Systems'],
    }
  ];

  // Filter projects by category
  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter(proj => proj.category.includes(selectedCategory));
  }, [selectedCategory, projects]);

  // Image Modal
  const [modalImage, setModalImage] = useState(null);
  const handleImageClick = (src) => setModalImage(src);
  const closeModal = () => setModalImage(null);

  return (
    <div className={darkMode ? 'App dark' : 'App'}>
      <header className="App-header">
        <button className="mode-toggle" onClick={toggleDarkMode}>
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>

        <img src={darkMode ? logoDark : logoLight} className="App-logo" alt="logo" />
        <p>Hadiyah Arif</p>
        
        <div className="App-links">
          <a className="App-link" href="https://www.linkedin.com/in/hadiyaharif10" target="_blank" rel="noopener noreferrer">LinkedIn |</a>
          <a className="App-link" href="https://github.com/Hadiyahh" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="App-link" href="./Hadiyah_Arif_Resume.pdf" download>| Resume</a>
        </div>
      </header>

      <main className="App-main">
        {/* About Me */}
        <section id="about" className="about-me fade-in">
          <h2>About Me</h2>
          <p>
            I'm a Computer Science (Honours) student at the University of Windsor focused on full-stack engineering, cybersecurity, and AI/ML.
          </p>
        </section>


        {/* Experience */}
        <section id="experience" className="experience fade-in">
          <h2>Experience</h2>
          <div className="experience-item">
            <h3>AI Intern <span className="company">@ Glendor</span></h3>
            <p className="date">Jan 2026 – April 2026 | Remote</p>
            <ul>
              <li>Benchmarked 6+ open-source LLMs (LLaMA, Claude, Mistral) across text and vision tasks, evaluating latency, memory footprint, and deployment feasibility.</li>
              <li>Contributed technical evaluations that informed internal AI model selection for privacy-focused mobile healthcare deployment.</li>
            </ul>
          </div>
          <div className="experience-item">
            <h3>Teaching Assistant <span className="company">@ Sterling Cybersecurity</span></h3>
            <p className="date">Jan 2026 – April 2026 | Windsor, ON</p>
            <ul>
              <li>Facilitated labs and CTFs covering packet analysis, threat analysis, and incident response using Wireshark, Kali Linux, and VM lab environments.</li>
            </ul>
          </div>
          <div className="experience-item">
            <h3>AI Club President <span className="company">@ University of Windsor</span></h3>
            <p className="date">Sept 2025 – June 2026  | Windsor, ON</p>
            <ul>
              <li>Lead a 10-member executive team organizing AI workshops and hackathons; oversee student-led ML project groups.</li>
            </ul>
          </div>
          <div className="experience-item">
            <h3>Software Developer <span className="company">@ Young Muslim Sisters Canada (Non-Profit)</span></h3>
            <p className="date">Jun 2025 – Dec 2025 | Remote</p>
            <ul>
              <li>Built a secure Django + React finance workflow system with RBAC, CSRF-protected APIs, and PostgreSQL triggers for multi-city budget approvals.</li>
            </ul>
          </div>
          <div className="experience-item">
            <h3>Junior Support Analyst <span className="company">@ TransForm Shared Services</span></h3>
            <p className="date">Jun 2024 – Aug 2024 | Windsor, ON</p>
            <ul>
              <li>Supported enterprise incident response during a CrowdStrike kernel-level outage impacting clinical systems, assisting in restoration under strict SLA timelines.</li>
            </ul>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="skills fade-in">
          <h2>Technical Skills</h2>
          <div className="skills-category">
            <h4>Languages</h4>
            <ul>
              <li className="skill-tag">Python</li>
              <li className="skill-tag">Java</li>
              <li className="skill-tag">JavaScript</li>
              <li className="skill-tag">TypeScript</li>
              <li className="skill-tag">C</li>
              <li className="skill-tag">C++</li>
              <li className="skill-tag">C#</li>
              <li className="skill-tag">Bash</li>
            </ul>
          </div>
          <div className="skills-category">
            <h4>Web & Backend</h4>
            <ul>
              <li className="skill-tag">React</li>
              <li className="skill-tag">Next.js</li>
              <li className="skill-tag">Node.js</li>
              <li className="skill-tag">FastAPI</li>
              <li className="skill-tag">Django</li>
              <li className="skill-tag">REST APIs</li>
              <li className="skill-tag">HTML/CSS</li>
            </ul>
          </div>
          <div className="skills-category">
            <h4>Databases & Infrastructure</h4>
            <ul>
              <li className="skill-tag">PostgreSQL</li>
              <li className="skill-tag">MongoDB</li>
              <li className="skill-tag">SQL</li>
              <li className="skill-tag">Docker</li>
              <li className="skill-tag">Linux</li>
              <li className="skill-tag">Git</li>
              <li className="skill-tag">Azure</li>
              <li className="skill-tag">VirtualBox</li>
            </ul>
          </div>
          <div className="skills-category">
            <h4>Security & Networking</h4>
            <ul>
              <li className="skill-tag">Wireshark</li>
              <li className="skill-tag">Kali Linux</li>
              <li className="skill-tag">TCP/IP</li>
              <li className="skill-tag">Incident Triage</li>
            </ul>
          </div>
          <div className="skills-category">
            <h4>AI/ML</h4>
            <ul>
              <li className="skill-tag">PyTorch</li>
              <li className="skill-tag">Scikit-learn</li>
              <li className="skill-tag">NumPy</li>
              <li className="skill-tag">Pandas</li>
              <li className="skill-tag">Matplotlib</li>
              <li className="skill-tag">Qiskit</li>
            </ul>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="projects fade-in">
          <h2>Featured Projects</h2>
          
          {/* Category Filter Tabs */}
          <div className="project-tabs" style={{
            display: 'flex',
            gap: '10px',
            marginBottom: '30px',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            {['All', 'Featured', 'Full-Stack', 'AI/ML', 'Systems'].map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={{
                  padding: '10px 20px',
                  border: selectedCategory === category ? '2px solid #61dafb' : '2px solid transparent',
                  background: selectedCategory === category ? 'rgba(97, 218, 251, 0.1)' : 'transparent',
                  color: selectedCategory === category ? '#61dafb' : 'inherit',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: selectedCategory === category ? 'bold' : 'normal',
                  transition: 'all 0.3s ease'
                }}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="gallery">
          {filteredProjects.map((proj, index) => (
            <div key={index} className="project-card">
              <img
                src={proj.image}
                alt={proj.title}
                className="gallery-image"
                onClick={() => handleImageClick(proj.image)}
                style={{ cursor: 'pointer' }}
              />
              <div className="project-info">
                <h3>{proj.title}</h3>
                {proj.description && <p className="project-description">{proj.description}</p>}
                {proj.details && (
                  <ul className="project-details">
                    {proj.details.map((detail, i) => (
                      <li key={i}>{detail}</li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="project-actions">
                <a 
                  href={proj.link} 
                  target={proj.link.startsWith('http') ? '_blank' : '_self'} 
                  rel={proj.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  View Project →
                </a>
              </div>
            </div>
          ))}

          </div>
        </section>

        {/* Hackathons */}
        <section id="hackathons" className="hackathons-conferences fade-in">
          <h2>Hackathons and Conferences</h2>
          <div className="gallery">
            <a href="https://www.uwindsor.ca/dailynews/2024-12-19/celebration-women-computing" target="_blank" rel="noopener noreferrer">
              <img src={conference1} alt="Conference participation" className="gallery-image" />
              <p className="image-caption">Women Only Computer Science Conference</p>
            </a>
            <a href="https://www.linkedin.com/posts/hadiyaharif10_machinelearning-astronomy-kepler-activity-7380756351292989440-lq85?utm_source=share&utm_medium=member_desktop&rcm=ACoAAB_ewVgB2Zmq3iPSuoKBN5HTuj5_iiJRXvU" target="_blank" rel="noopener noreferrer">
              <img src={nasahacks} alt="NasaHacks Third Place" className="gallery-image" />
              <p className="image-caption">NasaHacks - 3rd Place + Global Nominee</p>
            </a>
            <a href="https://www.linkedin.com/feed/update/urn:li:activity:7403530778133061632/?originTrackingId=TEDSYwUO4gSMTcx4g%2FH5KQ%3D%3D" target="_blank" rel="noopener noreferrer">
              <img src={jlr} alt="JLR" className="gallery-image" />
              <p className="image-caption">JLR Three Month Hackathon</p>
            </a>
            <a href="https://www.linkedin.com/feed/update/urn:li:activity:7397272611094814720/?originTrackingId=JXzQPWe%2B2WQA%2BfXoMZqDMQ%3D%3D" target="_blank" rel="noopener noreferrer">
              <img src={qiskit} alt="qiskit" className="gallery-image" />
              <p className="image-caption">IBM Qiskit Fallfest - 1st Place</p>
            </a>
          <a href="https://devpost.com/software/stocrates" target="_blank" rel="noopener noreferrer">
              <img src={winhacks} alt="Winhacks" className="gallery-image" />
              <p className="image-caption">Winhacks 2026 - Financial Literacy Winner</p>
            </a>
          </div>
        </section>
          
        {/* Volunteer */}
        {/* <section id="volunteer" className="volunteer fade-in">
          <h2>Volunteer & Speaking</h2>
          <div className="gallery">
            <a href="https://www.linkedin.com/posts/activity-7317713648615845888-72ol?utm_source=share&utm_medium=member_desktop&rcm=ACoAAB_ewVgB2Zmq3iPSuoKBN5HTuj5_iiJRXvU " target="_blank" rel="noopener noreferrer">
              <img src={robotics} alt="First Robotics Canada" className="gallery-image" />
              <p className="image-caption">Safety Attendant at First Robotics Canada</p>
            </a>
            <a href="https://www.linkedin.com/feed/update/urn:li:activity:7419901263036964864/?originTrackingId=r6%2BdysYh98iL%2FpHpLvnvNw%3D%3D " target="_blank" rel="noopener noreferrer">
              <img src={jarvis} alt="Mini Jarvis Workshop" className="gallery-image" />
              <p className="image-caption">Speaker at the Mini Jarvis Workshop</p>
            </a>
            <a href=" " target="_blank" rel="noopener noreferrer">
              <img src={clubsday} alt="Clubs Day" className="gallery-image" />
              <p className="image-caption">Winter 2026 Clubs Day</p>
            </a>
          </div>
        </section> */}

          {/* Certificates */}
          <section id="certificates" className="certificates fade-in">
            <h2>Certificates & Achievements</h2>
            <div className="gallery">
              <a href="certificate.pdf" download="certificate.pdf" target="_blank" rel="noopener noreferrer">
                <img src={certificate1} alt="C++ certificate" className="gallery-image" />
                <p className="image-caption">OOP in C++ Programming Certificate</p>
              </a>
              <a href="sql.pdf" download="SQL.pdf" target="_blank" rel="noopener noreferrer">
                <img src={certificate2} alt="Intro to SQL certificate" className="gallery-image" />
                <p className="image-caption">Introduction to SQL Certificate</p>
              </a>
              <a href="sterling.pdf" download="sterling.pdf" target="_blank" rel="noopener noreferrer">
                <img src={sterling} alt="Completion Sterling Certificate" className="gallery-image" />
                <p className="image-caption">Sterling's Cybersecurity Workshop Certificate</p>
              </a>
            </div>
          </section>

          {/* <section className="timeline-section journey-section fade-in">
            <h2>My Journey Through Computer Science </h2>
            <div className="timeline">
              {[
                {
                  year: 'Winter 2024',
                  title: 'COMP‑1000: Key Concepts in Computer Science',
                  description: 'Introduction to the basics of computing and problem-solving.'
                },
                {
                  year: 'Winter 2024',
                  title: 'COMP‑1400: Introduction to Algorithms and Programming I',
                  description: 'Learned foundational programming in C.'
                },
                {
                  year: 'Intersession 2024',
                  title: 'COMP‑1410: Introduction to Algorithms and Programming II',
                  description: 'Introduced recursion, pointers, files, and dynamic memory in C.'
                },
                {
                  year: 'Intersession 2024',
                  title: 'COMP‑2067: Programming for Beginners',
                  description: 'Built basic programming skills — primarily for early-stage or non-majors.'
                },
                {
                  year: 'Intersession 2024',
                  title: 'COMP‑2650: Computer Architecture I',
                  description: 'Focused on digital logic, CPU basics, and low-level computer structure.'
                },
                {
                  year: 'Fall 2024',
                  title: 'COMP‑2120: Object-Oriented Programming (Java)',
                  description: 'Explored OOP concepts using Java, including classes, inheritance, and polymorphism.'
                },
                {
                  year: 'Fall 2024',
                  title: 'COMP‑2540: Data Structures and Algorithms',
                  description: 'Covered trees, hash tables, sorting, and greedy algorithms.'
                },
                {
                  year: 'Fall 2024',
                  title: 'COMP‑2560: Systems Programming',
                  description: 'Worked with Unix systems, the shell, memory management, processes, and networking.'
                },
                {
                  year: 'Fall 2024',
                  title: 'COMP‑2660: Computer Architecture II',
                  description: 'Examined x86 assembly, memory mapping, and program tracing.'
                },
                {
                  year: 'Winter 2025',
                  title: 'COMP‑3150: Database Management Systems',
                  description: 'Explored SQL, relational schema, and DB design.'
                },
                {
                  year: 'Winter 2025',
                  title: 'COMP‑3220: Object-Oriented Software Analysis & Design',
                  description: 'Focused on UML, software development lifecycles, and design patterns.'
                },
                {
                  year: 'Winter 2025',
                  title: 'COMP‑3300: Operating Systems Fundamentals',
                  description: 'Covered processes, concurrency, memory, scheduling, and file systems.'
                },
                {
                  year: 'Winter 2025',
                  title: 'COMP‑3340: World Wide Web Information System Development',
                  description: 'Learned about modern web tech, server/client architecture, and frameworks.'
                },
                {
                  year: 'Winter 2025',
                  title: 'COMP‑3400: Advanced Object‑Oriented System Design Using C++',
                  description: 'Advanced OOP, design patterns, templates, and large-scale software structure.'
                },
                {
                  year: 'Summer 2025',
                  title: 'COMP-3670: Computer Networks',
                  description: 'Explored Internet architecture, protocols, performance, and security in modern computer networks.'
                } }
              ].map((event, i) => (
                <div className="timeline-item" key={i}>
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <h3>{event.year}</h3>
                    <h4>{event.title}</h4>
                    <p>{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>*/}

          {/* Modal */}
        {modalImage && (
          <div className="image-modal" onClick={closeModal}>
            <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
              <span className="image-modal-close" onClick={closeModal}>×</span>
              <img src={modalImage} alt="Enlarged view" />
            </div>
          </div>
        )}
        <p>Designed & built by Hadiyah © {new Date().getFullYear()}</p>

      </main>
    </div>
  );
}

export default App;
