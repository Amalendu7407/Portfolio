import { useState, useEffect, useRef } from 'react';

// Custom Inline SVG Components
const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const FolderIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
  </svg>
);

const ExternalLinkIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

const LeetCodeIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 16 22 12 18 8"></path>
    <path d="M6 8 2 12 6 16"></path>
    <path d="m14.5 4-5 16"></path>
  </svg>
);

const CodeforcesIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="11" width="4" height="10" rx="1"></rect>
    <rect x="10" y="4" width="4" height="17" rx="1"></rect>
    <rect x="17" y="8" width="4" height="13" rx="1"></rect>
  </svg>
);

const SunIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M12 2v2"></path>
    <path d="M12 20v2"></path>
    <path d="m4.93 4.93 1.41 1.41"></path>
    <path d="m17.66 17.66 1.41 1.41"></path>
    <path d="M2 12h2"></path>
    <path d="M20 12h2"></path>
    <path d="m6.34 17.66-1.41 1.41"></path>
    <path d="m19.07 4.93-1.41 1.41"></path>
  </svg>
);

const MoonIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
  </svg>
);

// Binary Matrix background data (static)
const matrixData = [
  "01101011001101",
  "10010110110010",
  "11011001010110",
  "00110101101101",
  "10101100110100",
  "01101011001101",
  "10010110110010",
  "11011001010110",
  "00110101101101",
  "10101100110100",
  "01101011001101",
  "10010110110010",
  "11011001010110",
  "00110101101101",
  "10101100110100",
  "01101011001101",
  "10010110110010",
  "11011001010110",
  "00110101101101",
  "10101100110100"
];

// Skills data mapped by category
const skillsData = [
  {
    category: "LANGUAGES",
    skills: ["C", "C++", "Python", "JavaScript"]
  },
  {
    category: "WEB DEVELOPMENT",
    skills: ["HTML5", "CSS3", "React.js", "Git", "GitHub"]
  },
  {
    category: "DATABASE",
    skills: ["MySQL"]
  },
  {
    category: "TOOLS & HARDWARE",
    skills: ["VS Code", "Arduino IDE", "Raspberry Pi Imager", "Chrome DevTools"]
  },
  {
    category: "CORE DOMAINS",
    skills: ["Competitive Programming", "IoT", "DSA", "Software Engineering", "CS Research"]
  }
];

interface ProjectItem {
  id: string;
  title: string;
  year: string;
  description: string;
  tags: string[];
  github: string;
  live?: string;
}

// Projects data
const projectsData: ProjectItem[] = [
  {
    id: "proj_edulearn",
    title: "EduLearn - E-Learning Platform",
    year: "2024",
    description: "An interactive and modern e-learning platform designed for intuitive and seamless educational resource delivery. Implements responsive navigation, polished card grids, and a highly user-friendly learning interface.",
    tags: ["React.js", "JavaScript", "HTML5", "CSS3"],
    github: "https://github.com/Amalendu7407/EduLearn.git",
    live: "https://edu-learn-gilt.vercel.app"
  },
  {
    id: "proj_library",
    title: "Library Management System",
    year: "2024",
    description: "A comprehensive web-based platform for organizing library books, monitoring borrowing requests, and checking real-time availability. Built with a responsive interface featuring seamless searching, filtering, and modern design.",
    tags: ["JavaScript", "HTML5", "CSS3"],
    github: "https://github.com/Amalendu7407/Library-Managment-Project",
    live: "https://library-managment-project.vercel.app/"
  },
  {
    id: "proj3",
    title: "Student Management System",
    year: "2024",
    description: "Console-based data management system in C for organizing student records. Implements file handling for persistent structured storage and a menu-driven interface for CRUD operations.",
    tags: ["C Programming", "File I/O", "Data Structures"],
    github: "https://github.com/Amalendu7407/Student-Information-System.git"
  }
];

// Competitive Programming Platforms
const cpPlatformsData = [
  {
    platform: "CodeChef",
    class: "codechef",
    color: "#D4A574",
    username: "@arr_ay",
    link: "https://www.codechef.com/users/arr_ay",
    stat: "Max Rank: 1077 (Division 4)",
    desc: "Regular participant in Long Challenges and Cook-Offs. Focus: timed algorithmic problem-solving."
  },
  {
    platform: "AtCoder",
    class: "atcoder",
    color: "#C8C8C8",
    username: "@amalendu",
    link: "https://atcoder.jp/users/amalendu",
    stat: "Gray · ABC & ARC Contestant",
    desc: "Competing in Beginner and Regular Contests to improve implementation speed and accuracy."
  },
  {
    platform: "Codeforces",
    class: "codeforces",
    color: "#5B9BD5",
    username: "@arr_ay",
    link: "https://codeforces.com/profile/arr_ay",
    stat: "Rating: 753 · 56 Problems Solved",
    desc: "Div. 2/3 rounds with focus on greedy, dynamic programming, and graph theory."
  },
  {
    platform: "LeetCode",
    class: "leetcode",
    color: "#FFA116",
    username: "@Amalendu_1235",
    link: "https://leetcode.com/u/Amalendu_1235/",
    stat: "67 Problems · C++ Primary",
    desc: "Consistent practice across arrays, strings, trees, and DP. Advanced: DP, D&C, Backtracking."
  }
];

// CP Topic tags
const cpTopics = [
  "Dynamic Programming",
  "Divide & Conquer",
  "Backtracking",
  "Binary Search",
  "Graph Theory",
  "Greedy",
  "Hash Table",
  "Arrays",
  "Sorting",
  "Two Pointers"
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });
  const skillsRef = useRef<HTMLDivElement>(null);

  // Apply theme to document element and preserve in localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Monitor scroll for header styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor viewport to activate navbar links
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'cp', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.25, rootMargin: '-70px 0px -30% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Monitor viewport for general fadeInUp reveal sections
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll('.reveal-section');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  // Monitor specifically the skills section for stagger-revealing tags
  useEffect(() => {
    if (!skillsRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSkillsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(skillsRef.current);
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -70; // Height of the navbar
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Variable to help track consecutive indices of skills tags across categories
  let globalTagCounter = 0;

  return (
    <div>
      {/* Navbar */}
      <nav id="navbar" className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="navbar-inner">
            <a href="#home" className="navbar-logo" onClick={(e) => { e.preventDefault(); handleLinkClick('home'); }}>
              AC
            </a>

            <div className="navbar-right">
              <div className="navbar-links">
                <a
                  href="#about"
                  className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); handleLinkClick('about'); }}
                >
                  About
                </a>
                <a
                  href="#skills"
                  className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); handleLinkClick('skills'); }}
                >
                  Skills
                </a>
                <a
                  href="#projects"
                  className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); handleLinkClick('projects'); }}
                >
                  Projects
                </a>
                <a
                  href="#cp"
                  className={`nav-link ${activeSection === 'cp' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); handleLinkClick('cp'); }}
                >
                  CP
                </a>
                <a
                  href="#contact"
                  className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); handleLinkClick('contact'); }}
                >
                  Contact
                </a>
              </div>

              <button
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                id="theme-toggle-btn"
              >
                {theme === 'dark' ? <SunIcon size={20} /> : <MoonIcon size={20} />}
              </button>

              <button
                className="hamburger"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                id="hamburger-btn"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {mobileMenuOpen ? (
                    <path d="M18 6L6 18M6 6l12 12" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`} id="mobile-menu-dropdown">
          <a
            href="#about"
            className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleLinkClick('about'); }}
          >
            About
          </a>
          <a
            href="#skills"
            className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleLinkClick('skills'); }}
          >
            Skills
          </a>
          <a
            href="#projects"
            className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleLinkClick('projects'); }}
          >
            Projects
          </a>
          <a
            href="#cp"
            className={`nav-link ${activeSection === 'cp' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleLinkClick('cp'); }}
          >
            CP
          </a>
          <a
            href="#contact"
            className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleLinkClick('contact'); }}
          >
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="home" className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <h1 className="hero-name hero-fade-in" style={{ animationDelay: '120ms' }}>
                Amalendu Chakraborty<span className="cursor-char">█</span>
              </h1>
              <div className="hero-role hero-fade-in" style={{ animationDelay: '240ms' }}>
                BCA Student · Web Developer · Competitive Programmer
              </div>
              <p className="hero-bio hero-fade-in" style={{ animationDelay: '360ms' }}>
                Third-year BCA student at Brainware University with an 8.0 SGPA, building web applications with React and solving algorithmic problems across Codeforces, LeetCode, CodeChef, and AtCoder.
              </p>
              
              <div className="hero-actions hero-fade-in" style={{ animationDelay: '500ms' }}>
                <a href="#projects" className="btn btn-filled" onClick={(e) => { e.preventDefault(); handleLinkClick('projects'); }}>
                  View Projects
                </a>
                <a href="#contact" className="btn btn-outline" onClick={(e) => { e.preventDefault(); handleLinkClick('contact'); }}>
                  Contact Me
                </a>
              </div>

              <div className="hero-socials hero-fade-in" style={{ animationDelay: '600ms' }}>
                <a
                  href="https://github.com/Amalendu7407"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  title="GitHub"
                  id="hero-github-link"
                >
                  <GithubIcon size={22} />
                </a>
                <a
                  href="https://linkedin.com/in/amalendu-chakraborty"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  title="LinkedIn"
                  id="hero-linkedin-link"
                >
                  <LinkedinIcon size={22} />
                </a>
              </div>
            </div>

            {/* Decorative Grid - Faint atmosphere (static) */}
            <div className="decorative-grid hero-fade-in" style={{ animationDelay: '360ms' }}>
              {matrixData.map((row, idx) => (
                <div key={idx} style={{ letterSpacing: '4px' }}>
                  {row}
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="section reveal-section">
        <div className="container">
          <span className="section-label">about_me</span>
          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm a third-year BCA student at Brainware University, West Bengal, maintaining an 8.0 SGPA. My academic foundation spans Data Structures, Algorithms, Software Engineering, IoT, and Computer Science Research.
              </p>
              <p>
                On the web side, I build responsive interfaces using HTML5, CSS3, JavaScript, and React.js — from personal portfolios to interactive forms. I use Git and GitHub for version control in every project.
              </p>
              <p>
                Alongside web development, I actively compete on Codeforces, LeetCode, CodeChef, and AtCoder — sharpening my problem-solving with C++ and Python. I also work with Arduino and Raspberry Pi for IoT projects.
              </p>
            </div>

            {/* Terminal Styled Card */}
            <div className="terminal-card">
              <div className="terminal-header">
                <span className="terminal-dot red"></span>
                <span className="terminal-dot yellow"></span>
                <span className="terminal-dot green"></span>
              </div>
              <div className="terminal-body">
                <div className="terminal-line">
                  <span className="terminal-prompt">$</span>
                  <span className="terminal-cmd">cat profile.txt</span>
                </div>
                
                <div className="terminal-info-row">
                  <span className="terminal-key">Name</span>
                  <span className="terminal-val">: Amalendu Chakraborty</span>
                </div>
                <div className="terminal-info-row">
                  <span className="terminal-key">Degree</span>
                  <span className="terminal-val">: BCA (3rd Year)</span>
                </div>
                <div className="terminal-info-row">
                  <span className="terminal-key">SGPA</span>
                  <span className="terminal-val">: 8.0</span>
                </div>
                <div className="terminal-info-row">
                  <span className="terminal-key">Uni</span>
                  <span className="terminal-val">: Brainware University, WB</span>
                </div>
                <div className="terminal-info-row">
                  <span className="terminal-key">Status</span>
                  <span className="terminal-val">: Open to Opportunities</span>
                </div>
                <div className="terminal-info-row">
                  <span className="terminal-key">Focus</span>
                  <span className="terminal-val">: Web Dev + CP + IoT</span>
                </div>

                <div className="terminal-line" style={{ marginTop: '16px', marginBottom: 0 }}>
                  <span className="terminal-prompt">$</span>
                  <span className="terminal-cmd"><span className="terminal-blink">_</span></span>
                </div>
              </div>
            </div>
          </div>

          {/* Education Subsection inside About */}
          <div style={{ marginTop: '64px' }} className="reveal-section">
            <span className="section-label">education</span>
            <div className="edu-grid">
              
              {/* Card 1 - University */}
              <div className="edu-card university" id="edu-card-university">
                <div className="edu-header">
                  <h3 className="edu-institution">Brainware University</h3>
                  <span className="edu-badge green">SGPA 8.0</span>
                </div>
                <div className="edu-details">
                  <div className="edu-degree">Bachelor of Computer Applications (BCA)</div>
                  <div className="text-muted">Specialization: Computer Applications</div>
                  <div className="edu-year">2024 – Present (3rd Year)</div>
                  <div className="edu-location">West Bengal, India</div>
                </div>
              </div>

              {/* Card 2 - High School */}
              <div className="edu-card" id="edu-card-highschool">
                <div className="edu-header">
                  <h3 className="edu-institution">Higher Secondary Education</h3>
                  <span className="edu-badge blue">88%</span>
                </div>
                <div className="edu-details">
                  <div className="edu-degree">12th Grade</div>
                  <div className="text-muted">West Bengal Council of Higher Secondary Education</div>
                  <div className="edu-year">Year of Passing: 2024</div>
                  <div className="edu-location">West Bengal, India</div>
                </div>
              </div>

            </div>

            {/* Certifications row below */}
            <div className="certifications-section">
              <h4 className="certifications-title">Certifications</h4>
              <div className="cert-pill">
                <span>📜</span>
                <span>Web Development Basics — 2024</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section reveal-section" ref={skillsRef}>
        <div className="container">
          <span className="section-label">skills</span>
          <div className="skills-container">
            {skillsData.map((categoryGroup, catIndex) => (
              <div className="skills-row" key={catIndex}>
                <div className="skills-category-label">
                  {categoryGroup.category}
                </div>
                <div className="skills-list">
                  {categoryGroup.skills.map((skill, skillIndex) => {
                    const delay = globalTagCounter * 40;
                    globalTagCounter++;
                    return (
                      <span
                        key={skillIndex}
                        className={`skill-tag ${skillsVisible ? 'animate-in' : ''}`}
                        style={{ animationDelay: `${delay}ms` }}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section reveal-section">
        <div className="container">
          <span className="section-label">projects</span>
          <div className="projects-grid">
            {projectsData.map((project) => (
              <div
                key={project.id}
                onClick={() => window.open(project.live || project.github, '_blank', 'noopener,noreferrer')}
                className="project-card"
                style={{ cursor: 'pointer' }}
                id={`project-card-${project.id}`}
              >
                <div className="project-top">
                  <span className="project-icon">
                    <FolderIcon />
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} onClick={(e) => e.stopPropagation()}>
                    <span className="project-year">{project.year}</span>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-icon"
                      title="View Source Code"
                    >
                      <GithubIcon size={18} />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-icon"
                        title="View Live Demo"
                      >
                        <ExternalLinkIcon size={18} />
                      </a>
                    )}
                  </div>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Programming Section */}
      <section id="cp" className="section reveal-section">
        <div className="container">
          <div className="cp-header">
            <span className="section-label">competitive_programming</span>
            <p className="cp-sub-label">Active across 4 platforms · C++ & Python</p>
          </div>

          <div className="cp-grid">
            {cpPlatformsData.map((platform, idx) => (
              <a
                key={idx}
                href={platform.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`cp-card ${platform.class}`}
                id={`cp-card-${platform.class}`}
              >
                <div className="cp-card-top">
                  <span className="cp-platform-name" style={{ color: platform.color }}>
                    {platform.platform}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>
                    <ExternalLinkIcon size={16} />
                  </span>
                </div>
                <div className="cp-username">{platform.username}</div>
                <hr className="cp-divider" />
                <div className="cp-stat">{platform.stat}</div>
                <p className="cp-desc">{platform.desc}</p>
              </a>
            ))}
          </div>

          {/* Topic Tags Below Grid */}
          <div className="cp-topics-title">Focus Areas & Topics</div>
          <div className="cp-topics">
            {cpTopics.map((topic, index) => (
              <span key={index} className="cp-topic-tag">
                {topic} {index < cpTopics.length - 1 ? ' · ' : ''}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section reveal-section">
        <div className="container">
          <span className="section-label" style={{ display: 'block', textAlign: 'center' }}>
            contact
          </span>
          <div className="contact-content">
            <h2 className="contact-heading">Let's Work Together</h2>
            <p className="contact-sub-text">
              I'm actively looking for internships and entry-level opportunities in web development and software engineering. My inbox is always open.
            </p>
            <a
              href="mailto:amalenduchakraborty2004@gmail.com"
              className="contact-btn"
              id="contact-email-btn"
            >
              Send an Email →
            </a>

            <div className="contact-socials">
              <a
                href="https://github.com/Amalendu7407"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title="GitHub Profile"
                id="contact-github-link"
              >
                <GithubIcon size={22} />
              </a>
              <a
                href="https://linkedin.com/in/amalendu-chakraborty"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title="LinkedIn Profile"
                id="contact-linkedin-link"
              >
                <LinkedinIcon size={22} />
              </a>
              <a
                href="https://leetcode.com/u/Amalendu_1235/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title="LeetCode Profile"
                id="contact-leetcode-link"
              >
                <LeetCodeIcon size={22} />
              </a>
              <a
                href="https://codeforces.com/profile/arr_ay"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title="Codeforces Profile"
                id="contact-codeforces-link"
              >
                <CodeforcesIcon size={22} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p className="footer-text">
            Designed & Built by Amalendu Chakraborty · 2025
          </p>
        </div>
      </footer>
    </div>
  );
}
