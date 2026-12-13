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
import aquaguard from './images/aquaguard.png';
import aquaguard_website from './images/aquaguard website.png';
import sentinelline from './images/sentineline.png';
import silverMedal from './images/silver-medal.jpg';

const heroRoles = [
  'FULL-STACK DEVELOPER',
  'SOFTWARE ENGINEER',
  'BACKEND DEVELOPER',
  'APPLIED AI ENGINEER'
];

const skillGroups = [
  {
    title: 'Languages',
    skills: [
      { name: 'Python', icon: 'devicon-python-plain' },
      { name: 'Java', icon: 'devicon-java-plain' },
      { name: 'JavaScript', icon: 'devicon-javascript-plain' },
      { name: 'TypeScript', icon: 'devicon-typescript-plain' },
      { name: 'C', icon: 'devicon-c-plain' },
      { name: 'C++', icon: 'devicon-cplusplus-plain' },
      { name: 'C#', icon: 'devicon-csharp-plain' },
      { name: 'Bash', icon: 'devicon-bash-plain' }
    ]
  },
  {
    title: 'Web & Backend',
    skills: [
      { name: 'React', icon: 'devicon-react-original' },
      { name: 'Next.js', icon: 'devicon-nextjs-plain' },
      { name: 'Node.js', icon: 'devicon-nodejs-plain' },
      { name: 'FastAPI', icon: 'devicon-fastapi-plain' },
      { name: 'Django', icon: 'devicon-django-plain' },
      { name: 'REST APIs', short: 'API' },
      { name: 'HTML/CSS', icons: ['devicon-html5-plain', 'devicon-css3-plain'] }
    ]
  },
  {
    title: 'Databases & Infrastructure',
    skills: [
      { name: 'PostgreSQL', icon: 'devicon-postgresql-plain' },
      { name: 'MongoDB', icon: 'devicon-mongodb-plain' },
      { name: 'SQL', short: 'SQL' },
      { name: 'Docker', icon: 'devicon-docker-plain' },
      { name: 'Linux', icon: 'devicon-linux-plain' },
      { name: 'Git', icon: 'devicon-git-plain' },
      { name: 'Azure', icon: 'devicon-azure-plain' },
      { name: 'VirtualBox', short: 'VB' }
    ]
  },
  {
    title: 'Security & Networking',
    skills: [
      { name: 'Wireshark', short: 'WS' },
      { name: 'Kali Linux', icon: 'devicon-kalilinux-plain' },
      { name: 'TCP/IP', short: 'IP' },
      { name: 'Incident Triage', short: 'IR' }
    ]
  },
  {
    title: 'AI/ML',
    skills: [
      { name: 'PyTorch', icon: 'devicon-pytorch-original' },
      { name: 'Scikit-learn', icon: 'devicon-scikitlearn-plain' },
      { name: 'NumPy', icon: 'devicon-numpy-plain' },
      { name: 'Pandas', icon: 'devicon-pandas-plain' },
      { name: 'Matplotlib', icon: 'devicon-matplotlib-plain' },
      { name: 'Qiskit', icon: 'devicon-qiskit-plain' }
    ]
  }
];

const projectTechnologyIcons = {
  react: 'devicon-react-original',
  'next.js': 'devicon-nextjs-plain',
  'node.js': 'devicon-nodejs-plain',
  fastapi: 'devicon-fastapi-plain',
  django: 'devicon-django-plain',
  python: 'devicon-python-plain',
  postgresql: 'devicon-postgresql-plain',
  qiskit: 'devicon-qiskit-plain',
  docker: 'devicon-docker-plain',
  'azure devops': 'devicon-azure-plain',
  'c++': 'devicon-cplusplus-plain',
  c: 'devicon-c-plain'
};

function getTechnologyMonogram(technology) {
  const words = technology.split('(')[0].match(/[A-Za-z0-9]+/g) || [];
  return words.slice(0, 2).map((word) => word[0]).join('').toUpperCase();
}

function ExperienceMarker({ type }) {
  const icons = {
    ai: (
      <>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 10h6v4H9zM9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4" />
      </>
    ),
    education: (
      <>
        <path d="m3 9 9-5 9 5-9 5-9-5Z" />
        <path d="M6 11v5c3 2 9 2 12 0v-5M21 9v6" />
      </>
    ),
    community: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5m0-4c3.5-.8 6 .8 6 4" />
      </>
    ),
    development: (
      <>
        <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-12-4 14" />
      </>
    ),
    support: (
      <>
        <path d="M4 13v-2a8 8 0 0 1 16 0v2" />
        <path d="M4 13h3v6H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 1-2Zm16 0h-3v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-1-2Zm-1 7c-.8 1.3-2.4 2-5 2" />
      </>
    )
  };

  return (
    <span className="experience-marker" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        {icons[type]}
      </svg>
    </span>
  );
}

function App() {
  // Dark Mode Toggle
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('darkMode');
    return savedMode ? JSON.parse(savedMode) : false;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState('');
  const [isDeletingRole, setIsDeletingRole] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(motionPreference.matches);

    updatePreference();
    motionPreference.addEventListener('change', updatePreference);
    return () => motionPreference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setRoleIndex(0);
      setTypedRole(heroRoles[0]);
      setIsDeletingRole(false);
      return undefined;
    }

    const currentRole = heroRoles[roleIndex];

    if (!isDeletingRole && typedRole === currentRole) {
      const timeoutId = window.setTimeout(() => setIsDeletingRole(true), 1300);
      return () => window.clearTimeout(timeoutId);
    }

    if (isDeletingRole && typedRole.length === 0) {
      setIsDeletingRole(false);
      setRoleIndex(index => (index + 1) % heroRoles.length);
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setTypedRole(isDeletingRole
        ? typedRole.slice(0, -1)
        : currentRole.slice(0, typedRole.length + 1));
    }, isDeletingRole ? 45 : 85);

    return () => window.clearTimeout(timeoutId);
  }, [isDeletingRole, prefersReducedMotion, roleIndex, typedRole]);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  // Project Category Filter
  const [selectedCategory, setSelectedCategory] = useState('Featured');

  // Project Data
  const projects = [
    {
      title: 'AquaGuard — Water Risk Intelligence for Communities',
      description: 'Node.js, Express, IBM watsonx.ai',
      details: [
        'Team-built platform for real-time water-risk intelligence aligned with UN Sustainable Development Goal 6.',
        'Uses IBM watsonx.ai Granite models to explain water-safety assessments.',
        'Best UN Hack — IBM Z × UNSA Sheridan Hackathon 2026'
      ],
      image: aquaguard_website,
      images: [aquaguard_website, aquaguard],
      link: 'https://github.com/Hadiyahh/AquaGuard',
      category: ['Featured', 'Full-Stack', 'AI/ML'],
    },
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
      title: 'SentinelLine – Malware Analysis Orchestration',
      description: 'Python, FastAPI, Docker, YARA, Assemblyline, Streamlit',
      details: [
        'Developed a policy-driven malware analysis pipeline integrating FastAPI with Assemblyline APIs.',
        'Implemented YARA-based risk assessment and deterministic routing through FAST, DEEP, and HUMAN_REVIEW workflows.',
        'Integrated structured audit logging, normalized API responses, and analyst escalation metadata.',
        'Developed concurrent stress tests measuring request outcomes, routing distributions, and p50/p95 latency.',
        'University of Windsor Computer Science Capstone Project'
      ],
      image: sentinelline,
      link: 'https://github.com/Hadiyahh/COMP4990-Capstone',
      category: ['Featured', 'Systems', 'Cybersecurity'],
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

  const [selectedProject, setSelectedProject] = useState(null);
  const [activeProjectImageIndex, setActiveProjectImageIndex] = useState(0);
  const openProjectDetails = (project) => {
    setActiveProjectImageIndex(0);
    setSelectedProject(project);
  };
  const closeProjectDetails = () => setSelectedProject(null);
  const selectedProjectImages = selectedProject
    ? selectedProject.images || [selectedProject.image]
    : [];
  const changeProjectImage = (direction) => {
    setActiveProjectImageIndex((index) =>
      (index + direction + selectedProjectImages.length) % selectedProjectImages.length
    );
  };

  useEffect(() => {
    if (!selectedProject) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <div className={darkMode ? 'App dark' : 'App'}>
      <header className="App-header">
        <a
          className="github-corner"
          href="https://github.com/Hadiyahh"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Hadiyah Arif's GitHub profile"
          title="Visit GitHub"
        >
          {/*
            GitHub Corner SVG adapted from Tim Holman, https://github.com/tholman/github-corners
            Copyright (c) 2016 Tim Holman. Licensed under the MIT License:
            Permission is hereby granted, free of charge, to any person obtaining a copy
            of this software and associated documentation files (the "Software"), to deal
            in the Software without restriction, including without limitation the rights
            to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
            copies of the Software, and to permit persons to whom the Software is
            furnished to do so, subject to the following conditions:
            The above copyright notice and this permission notice shall be included in
            all copies or substantial portions of the Software.
            THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
            IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
            FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
            AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
            LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
            OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
            SOFTWARE.
          */}
          <svg className="github-corner-svg" viewBox="0 0 250 250" aria-hidden="true">
            <path d="M0,0 L115,115 L130,115 L142,142 L250,250 L250,0 Z" />
            <path
              className="octo-arm"
              d="M128.3,109.0 C113.8,99.7 119.0,89.6 119.0,89.6 C122.0,82.7 120.5,78.6 120.5,78.6 C119.2,72.0 123.4,76.3 123.4,76.3 C127.3,80.9 125.5,87.3 125.5,87.3 C122.9,97.6 130.6,101.9 134.4,103.2"
              fill="currentColor"
              style={{ transformOrigin: '130px 106px' }}
            />
            <path
              className="octo-body"
              d="M115.0,115.0 C114.9,115.1 118.7,116.5 119.8,115.4 L133.7,101.6 C136.9,99.2 139.9,98.4 142.2,98.6 C133.8,88.0 127.5,74.4 143.8,58.0 C148.5,53.4 154.0,51.2 159.7,51.0 C160.3,49.4 163.2,43.6 171.4,40.1 C171.4,40.1 176.1,42.5 178.8,56.2 C183.1,58.6 187.2,61.8 190.9,65.4 C194.5,69.0 197.7,73.2 200.1,77.6 C213.8,80.2 216.3,84.9 216.3,84.9 C212.7,93.1 206.9,96.0 205.4,96.6 C205.1,102.4 203.0,107.8 198.3,112.5 C181.9,128.9 168.3,122.5 157.7,114.1 C157.9,116.9 156.7,120.9 152.7,124.9 L141.0,136.5 C138.7,138.7 141.6,141.9 141.8,141.8 Z"
              fill="currentColor"
            />
          </svg>
        </a>
        <img src={darkMode ? logoDark : logoLight} className="App-logo" alt="logo" />
        <p className="hero-name">Hadiyah Arif</p>
        <button
          type="button"
          className="theme-switch"
          onClick={toggleDarkMode}
          aria-pressed={darkMode}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <span className="theme-switch-icon" aria-hidden="true">☀️</span>
          <span className="theme-switch-track" aria-hidden="true">
            <span className="theme-switch-thumb" />
          </span>
          <span className="theme-switch-icon" aria-hidden="true">🌙</span>
        </button>
        <p
          className="hero-role"
          aria-label="Software engineer focused on full-stack development, backend systems, and applied AI"
        >
          <span aria-hidden="true">{typedRole}</span>
          <span className="typing-caret" aria-hidden="true" />
        </p>
      </header>

      <main className="App-main">
        {/* About Me */}
        <section id="about" className="about-me fade-in">
          <h2>About</h2>
          <p>
            Computer Science (Honours) graduate from the University of Windsor focused on building reliable software across full-stack development, backend systems, applied AI, and cybersecurity.
          </p>
        </section>


        {/* Projects */}
        <section id="projects" className="projects fade-in">
          <h2>Projects</h2>
          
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

          <div className="gallery project-gallery">
            {filteredProjects.map((proj) => (
              <article key={proj.title} className="project-card">
                <button
                  type="button"
                  className="project-preview"
                  onClick={() => openProjectDetails(proj)}
                  aria-label={`Open details for ${proj.title}`}
                  aria-haspopup="dialog"
                >
                  <span className="project-card-window-bar" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                  <img src={proj.image} alt="" className="gallery-image" />
                  <span className="project-info">
                    <span className="project-card-label">Project</span>
                    <span className="project-card-title">{proj.title}</span>
                    <span className="project-card-open">View details <span aria-hidden="true">→</span></span>
                  </span>
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="experience fade-in">
          <h2>Experience</h2>
          <div className="experience-timeline">
            <article className="experience-entry">
              <div className="experience-item">
                <h3>AI Intern <span className="company">@ Glendor</span></h3>
                <p className="experience-location">Remote</p>
                <ul>
                  <li>Benchmarked 6+ open-source LLMs (LLaMA, Claude, Mistral) across text and vision tasks, evaluating latency, memory footprint, and deployment feasibility.</li>
                  <li>Contributed technical evaluations that informed internal AI model selection for privacy-focused mobile healthcare deployment.</li>
                </ul>
              </div>
              <ExperienceMarker type="ai" />
              <p className="experience-date">Jan 2026 – April 2026</p>
            </article>
            <article className="experience-entry">
              <div className="experience-item">
                <h3>Teaching Assistant <span className="company">@ Sterling Cybersecurity</span></h3>
                <p className="experience-location">Windsor, ON</p>
                <ul>
                  <li>Facilitated labs and CTFs covering packet analysis, threat analysis, and incident response using Wireshark, Kali Linux, and VM lab environments.</li>
                </ul>
              </div>
              <ExperienceMarker type="education" />
              <p className="experience-date">Jan 2026 – April 2026</p>
            </article>
            <article className="experience-entry">
              <div className="experience-item">
                <h3>AI Club President <span className="company">@ University of Windsor</span></h3>
                <p className="experience-location">Windsor, ON</p>
                <ul>
                  <li>Led a 10-member executive team organizing AI workshops and hackathons and overseeing student-led ML project groups.</li>
                </ul>
              </div>
              <ExperienceMarker type="community" />
              <p className="experience-date">Sept 2025 – June 2026</p>
            </article>
            <article className="experience-entry">
              <div className="experience-item">
                <h3>Software Developer <span className="company">@ Young Muslim Sisters Canada (Non-Profit)</span></h3>
                <p className="experience-location">Remote</p>
                <ul>
                  <li>Built a secure Django + React finance workflow system with RBAC, CSRF-protected APIs, and PostgreSQL triggers for multi-city budget approvals.</li>
                </ul>
              </div>
              <ExperienceMarker type="development" />
              <p className="experience-date">Jun 2025 – Dec 2025</p>
            </article>
            <article className="experience-entry">
              <div className="experience-item">
                <h3>Junior Support Analyst <span className="company">@ TransForm Shared Services</span></h3>
                <p className="experience-location">Windsor, ON</p>
                <ul>
                  <li>Supported enterprise incident response during a CrowdStrike kernel-level outage impacting clinical systems, assisting in restoration under strict SLA timelines.</li>
                </ul>
              </div>
              <ExperienceMarker type="support" />
              <p className="experience-date">Jun 2024 – Aug 2024</p>
            </article>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="skills fade-in">
          <h2>Skills</h2>
          {skillGroups.map((group) => (
            <div className="skills-category" key={group.title}>
              <h4>{group.title}</h4>
              <ul>
                {group.skills.map((skill) => (
                  <li className="skill-card" key={skill.name}>
                    <span className="skill-card-icon" aria-hidden="true">
                      {skill.icons
                        ? skill.icons.map((icon) => <i className={icon} key={icon} />)
                        : skill.icon
                          ? <i className={skill.icon} />
                          : <span className="skill-card-monogram">{skill.short}</span>}
                    </span>
                    <span className="skill-card-label">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Honours and Awards */}
        <section id="awards" className="certificates fade-in">
          <h2>Honours &amp; Awards</h2>
          <div className="gallery award-gallery">
            <a href="https://devpost.com/software/tbd-aqua-health-secure" target="_blank" rel="noopener noreferrer">
              <img src={aquaguard} alt="AquaGuard award-winning project" className="gallery-image" />
              <p className="image-caption">IBM Z × UNSA Sheridan Hackathon 2026 — Best UN Hack</p>
            </a>
            <a href={silverMedal} target="_blank" rel="noopener noreferrer">
              <img src={silverMedal} alt="Hadiyah receiving her Faculty of Science LEAD Medallion" className="gallery-image" />
              <p className="image-caption">Silver Faculty of Science LEAD Medallion — University of Windsor</p>
            </a>
            <a href="https://devpost.com/software/stocrates" target="_blank" rel="noopener noreferrer">
              <img src={winhacks} alt="Stocrates, the WinHacks winning project" className="gallery-image" />
              <p className="image-caption">WinHacks 2026 — 1st Place, Financial Literacy</p>
            </a>
            <a href="https://www.linkedin.com/feed/update/urn:li:activity:7397272611094814720/?originTrackingId=JXzQPWe%2B2WQA%2BfXoMZqDMQ%3D%3D" target="_blank" rel="noopener noreferrer">
              <img src={qiskit} alt="IBM Quantum Qiskit Fall Fest award" className="gallery-image" />
              <p className="image-caption">IBM Quantum Qiskit Fall Fest — 1st Place</p>
            </a>
            <a href="https://www.linkedin.com/posts/hadiyaharif10_machinelearning-astronomy-kepler-activity-7380756351292989440-lq85?utm_source=share&utm_medium=member_desktop&rcm=ACoAAB_ewVgB2Zmq3iPSuoKBN5HTuj5_iiJRXvU" target="_blank" rel="noopener noreferrer">
              <img src={nasahacks} alt="NASA Space Apps Challenge award" className="gallery-image" />
              <p className="image-caption">NASA Space Apps Windsor — 3rd Place, Global Nominee</p>
            </a>
          </div>
        </section>

        {/* Events and Challenges */}
        <section id="hackathons" className="hackathons-conferences fade-in">
          <h2>Events &amp; Hackathons</h2>
          <div className="gallery event-gallery">
            <a href="https://www.uwindsor.ca/dailynews/2024-12-19/celebration-women-computing" target="_blank" rel="noopener noreferrer">
              <img src={conference1} alt="Conference participation" className="gallery-image" />
              <p className="image-caption">Women Only Computer Science Conference</p>
            </a>
            <a href="https://www.linkedin.com/feed/update/urn:li:activity:7403530778133061632/?originTrackingId=TEDSYwUO4gSMTcx4g%2FH5KQ%3D%3D" target="_blank" rel="noopener noreferrer">
              <img src={jlr} alt="JLR" className="gallery-image" />
              <p className="image-caption">JLR Three Month Hackathon</p>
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
            <h2>Certificates</h2>
            <div className="gallery">
              <a href="certificate.pdf" download="certificate.pdf" target="_blank" rel="noopener noreferrer">
                <img src={certificate1} alt="C++ certificate" className="gallery-image" />
                <p className="image-caption">OOP in C++ Programming Certificate</p>
              </a>
              <a href="SQL.pdf" download="SQL.pdf" target="_blank" rel="noopener noreferrer">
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

          {selectedProject && (
            <div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              onClick={closeProjectDetails}
            >
              <div className="project-modal-panel" onClick={(event) => event.stopPropagation()}>
                <button
                  type="button"
                  className="project-modal-close"
                  onClick={closeProjectDetails}
                  aria-label="Close project details"
                  autoFocus
                >
                  ×
                </button>
                <div className="project-modal-image-window">
                  <div className="project-modal-window-bar" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="project-modal-image">
                    <img
                      src={selectedProjectImages[activeProjectImageIndex]}
                      alt={`${selectedProject.title} screenshot ${activeProjectImageIndex + 1}`}
                    />
                    {selectedProjectImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          className="project-image-nav project-image-nav-previous"
                          onClick={() => changeProjectImage(-1)}
                          aria-label="Previous project screenshot"
                        >
                          ‹
                        </button>
                        <button
                          type="button"
                          className="project-image-nav project-image-nav-next"
                          onClick={() => changeProjectImage(1)}
                          aria-label="Next project screenshot"
                        >
                          ›
                        </button>
                      </>
                    )}
                  </div>
                  {selectedProjectImages.length > 1 && (
                    <div className="project-modal-image-dots">
                      {selectedProjectImages.map((image, index) => (
                        <button
                          type="button"
                          key={image}
                          className={index === activeProjectImageIndex ? 'active' : ''}
                          onClick={() => setActiveProjectImageIndex(index)}
                          aria-label={`Show project screenshot ${index + 1}`}
                          aria-pressed={index === activeProjectImageIndex}
                        />
                      ))}
                    </div>
                  )}
                </div>
                <div className="project-modal-content">
                  <h3 id="project-modal-title">{selectedProject.title}</h3>
                  <div className="project-modal-description">
                    {selectedProject.details.map((detail) => <p key={detail}>{detail}</p>)}
                  </div>
                  {selectedProject.description && (
                    <div className="project-tech-logos" aria-label="Technology stack">
                      {selectedProject.description.split(',').map((technology) => {
                        const name = technology.trim();
                        const iconClass = projectTechnologyIcons[name.toLowerCase()];
                        return (
                          <span className="project-tech-logo" key={name}>
                            {iconClass
                              ? <i className={iconClass} aria-hidden="true" />
                              : <span className="project-tech-monogram" aria-hidden="true">{getTechnologyMonogram(name)}</span>}
                            <span>{name}</span>
                          </span>
                        );
                      })}
                    </div>
                  )}
                  <a
                    className="project-modal-link"
                    href={selectedProject.link}
                    target={selectedProject.link.startsWith('http') ? '_blank' : '_self'}
                    rel={selectedProject.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    View project
                  </a>
                </div>
              </div>
            </div>
          )}
        <p>Designed & built by Hadiyah © {new Date().getFullYear()}</p>

      </main>
    </div>
  );
}

export default App;
