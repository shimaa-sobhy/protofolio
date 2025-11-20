import React, { useState, useEffect, memo, useCallback } from 'react';
import { Menu, X, Mail, Phone, Github, Linkedin, Download, Code, ChevronRight, ExternalLink, Sun, Moon, Send, Palette, TrendingUp, Calendar, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';

const LoadingScreen = () => (
  <div style={{
    position: 'fixed',
    inset: 0,
    background: 'linear-gradient(135deg, #0a0e1a 0%, #1a2234 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999
  }}>
    <style>{`@keyframes spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}`}</style>
    <div style={{
      width: '60px',
      height: '60px',
      border: '4px solid rgba(78, 113, 255, 0.1)',
      borderTop: '4px solid #4E71FF',
      borderRadius: '50%',
      animation: 'spin 0.8s linear infinite'
    }} />
  </div>
);

const Navbar = memo(({ darkMode, toggleDarkMode, activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Projects', id: 'projects' },
    { name: 'Blog', id: 'blog' },
    { name: 'Contact', id: 'contact' }
  ];

  const scrollToSection = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsOpen(false);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <button onClick={() => scrollToSection('home')} className="brand">
          <div className="brand-icon"><Code size={22} /></div>
          <div className="brand-text">
            <div className="brand-name">Alshimaa Sobhy</div>
            <div className="brand-role">Frontend Developer</div>
          </div>
        </button>

        <div className="nav-menu">
          {navItems.map(item => (
            <button key={item.id} onClick={() => scrollToSection(item.id)} className={`nav-item ${activeSection === item.id ? 'active' : ''}`}>
              {item.name}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <button onClick={toggleDarkMode} className="theme-btn" aria-label="Toggle theme">
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="menu-btn" aria-label="Menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="mobile-menu">
          {navItems.map(item => (
            <button key={item.id} onClick={() => scrollToSection(item.id)} className="mobile-item">{item.name}</button>
          ))}
        </div>
      )}
    </nav>
  );
});

const Hero = memo(() => {
  const downloadCV = useCallback(() => {
    // إنشاء نافذة جديدة لعرض السيرة الذاتية
    const cvWindow = window.open('', '_blank');
    
    cvWindow.document.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Alshimaa Sobhy Ali - CV</title>
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&display=swap" rel="stylesheet">
          <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
          <style>
              @page {
                  size: A4;
                  margin: 0;
              }

              @media print {
                  body {
                      margin: 0;
                      padding: 0;
                      background: white !important;
                      -webkit-print-color-adjust: exact;
                      print-color-adjust: exact;
                  }

                  .no-print {
                      display: none !important;
                  }

                  .cv-container {
                      box-shadow: none !important;
                      margin: 0 !important;
                      page-break-after: auto;
                  }

                  .sidebar {
                      background: #1f1f1f !important;
                      -webkit-print-color-adjust: exact;
                      print-color-adjust: exact;
                  }

                  .profile-photo {
                      background: linear-gradient(135deg, #a7a7a7, #444ca4) !important;
                      -webkit-print-color-adjust: exact;
                      print-color-adjust: exact;
                  }
              }

              * {
                  margin: 0;
                  padding: 0;
                  box-sizing: border-box;
                  font-family: 'Inter', sans-serif;
              }

              body {
                  background: #f4f4f4;
                  padding: 20px;
                  line-height: 1.6;
              }

              .button-container {
                  position: fixed;
                  top: 20px;
                  right: 30px;
                  z-index: 9999;
                  display: flex;
                  gap: 10px;
              }

              .print-btn {
                  background: #444ca4;
                  color: #fff;
                  border: none;
                  padding: 12px 24px;
                  border-radius: 6px;
                  font-size: 14px;
                  font-weight: 600;
                  cursor: pointer;
                  box-shadow: 0 4px 12px rgba(68, 76, 164, 0.3);
                  transition: all 0.3s ease;
              }

              .print-btn:hover {
                  background: #5b59c4;
                  transform: translateY(-2px);
              }

              .cv-container {
                  max-width: 210mm;
                  height: 297mm;
                  margin: 0 auto;
                  background: #fff;
                  box-shadow: 0 0 40px rgba(0, 0, 0, 0.1);
                  display: grid;
                  grid-template-columns: 300px 1fr;
                  overflow: hidden;
              }

              /* Sidebar */
              .sidebar {
                  background: #1f1f1f;
                  color: #e0e0e0;
                  padding: 40px 25px;
                  overflow-y: auto;
              }

              .profile-photo {
                  width: 140px;
                  height: 140px;
                  border-radius: 50%;
                  margin: 0 auto 20px;
                  border: 3px solid #555;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  background: linear-gradient(135deg, #a7a7a7, #444ca4);
                  color: #fff;
                  font-size: 48px;
                  font-weight: 600;
              }

              .profile-name {
                  text-align: center;
                  margin-bottom: 25px;
                  padding-bottom: 20px;
                  border-bottom: 1px solid #555;
              }

              .profile-name h1 {
                  font-size: 20px;
                  font-weight: 600;
                  color: #fff;
                  letter-spacing: 1px;
                  line-height: 1.3;
              }

              .profile-name .role {
                  font-size: 12px;
                  color: #ccc;
                  margin-top: 5px;
              }

              .sidebar-section {
                  margin-bottom: 22px;
              }

              .sidebar-heading {
                  font-size: 11px;
                  font-weight: 600;
                  text-transform: uppercase;
                  margin-bottom: 10px;
                  letter-spacing: 1px;
                  color: #999;
              }

              .contact-item {
                  font-size: 10px;
                  line-height: 1.7;
                  color: #ccc;
                  margin-bottom: 6px;
                  word-break: break-word;
              }

              .skills-list,
              .languages-list {
                  list-style: none;
                  padding-left: 0;
              }

              .skills-list li,
              .languages-list li {
                  font-size: 10px;
                  line-height: 1.6;
                  color: #ccc;
                  margin-bottom: 5px;
              }

              .education-item {
                  font-size: 10px;
                  line-height: 1.5;
                  color: #ccc;
                  margin-bottom: 10px;
              }

              .education-item strong {
                  color: #fff;
                  font-weight: 600;
              }

              /* Main Content */
              .main-content {
                  padding: 40px 35px;
                  background: #fff;
                  overflow-y: auto;
              }

              .main-header {
                  margin-bottom: 25px;
              }

              .main-header h1 {
                  font-family: 'Poppins', sans-serif;
                  font-size: 28px;
                  font-weight: 600;
                  color: #1a1a1a;
                  margin-bottom: 5px;
              }

              .main-header .subtitle {
                  font-family: 'Poppins', sans-serif;
                  font-size: 12px;
                  color: #555;
              }

              .section {
                  margin-bottom: 22px;
              }

              .section-title {
                  font-size: 12px;
                  color: #1a1a1a;
                  font-weight: 600;
                  text-transform: uppercase;
                  margin-bottom: 10px;
                  letter-spacing: 1px;
                  border-bottom: 2px solid #444ca4;
                  padding-bottom: 5px;
              }

              .objective-text {
                  font-size: 11px;
                  color: #444;
                  line-height: 1.7;
                  text-align: justify;
              }

              .entry {
                  margin-bottom: 18px;
              }

              .entry-title {
                  font-size: 11.5px;
                  font-weight: 600;
                  color: #1a1a1a;
                  margin-bottom: 2px;
              }

              .entry-company {
                  font-size: 10px;
                  color: #666;
                  margin-bottom: 6px;
                  font-style: italic;
              }

              .entry-description {
                  padding-left: 15px;
              }

              .entry-description li {
                  margin-bottom: 5px;
                  line-height: 1.6;
                  font-size: 10px;
                  color: #555;
              }

              .project-link {
                  display: inline-block;
                  margin-top: 4px;
                  font-size: 9.5px;
                  color: #444ca4;
                  text-decoration: none;
              }
          </style>
      </head>
      <body>
          <div class="button-container no-print">
              <button class="print-btn" onclick="window.print()">🖨️ Download CV as PDF</button>
          </div>

          <div class="cv-container">
              <!-- Sidebar -->
              <div class="sidebar">
                  <div class="profile-photo">AS</div>
                  <div class="profile-name">
                      <h1>Alshimaa<br>Sobhy Ali</h1>
                      <div class="role">Frontend Developer</div>
                  </div>

                  <div class="sidebar-section">
                      <div class="sidebar-heading">Contact</div>
                      <div class="contact-item">📧 sobhyshimaa2007@gmail.com</div>
                      <div class="contact-item">📞 +20 102 254 2306</div>
                      <div class="contact-item">📍 Ashmon, Menoufia, Egypt</div>
                      <div class="contact-item">💼 linkedin.com/in/shimaa-sobhy-b32860283</div>
                      <div class="contact-item">💻 github.com/shimaa-sobhy</div>
                  </div>

                  <div class="sidebar-section">
                      <div class="sidebar-heading">Skills</div>
                      <ul class="skills-list">
                          <li>React.js</li>
                          <li>JavaScript (ES6+)</li>
                          <li>HTML5 & CSS3</li>
                          <li>Bootstrap</li>
                          <li>Tailwind CSS</li>
                          <li>Responsive Design</li>
                          <li>Laravel & PHP</li>
                          <li>MySQL</li>
                          <li>RESTful APIs</li>
                          <li>Git & GitHub</li>
                          <li>Problem Solving</li>
                      </ul>
                  </div>

                  <div class="sidebar-section">
                      <div class="sidebar-heading">Languages</div>
                      <ul class="languages-list">
                          <li>Arabic</li>
                          <li>English</li>
                      </ul>
                  </div>

                  <div class="sidebar-section">
                      <div class="sidebar-heading">Education</div>
                      <div class="education-item">
                          <strong>October University</strong><br>
                          Bachelor in IT<br>
                          2025 – Present
                      </div>
                      <div class="education-item">
                          <strong>WE Applied Technology</strong><br>
                          Programming Diploma<br>
                          2022 – 2025
                      </div>
                  </div>
              </div>

              <!-- Main Content -->
              <div class="main-content">
                  <div class="main-header">
                      <h1>Alshimaa Sobhy Ali</h1>
                      <div class="subtitle">Frontend Developer specializing in React.js</div>
                  </div>

                  <div class="section">
                      <div class="section-title">Professional Summary</div>
                      <p class="objective-text">
                          Motivated Frontend Developer with expertise in building responsive, user-centric web applications
                          using React.js and modern JavaScript. Passionate about creating seamless digital experiences that
                          combine aesthetic appeal with functional excellence. Seeking to contribute to innovative projects
                          while expanding technical capabilities in a collaborative professional environment.
                      </p>
                  </div>

                  <div class="section">
                      <div class="section-title">Projects</div>

                      <div class="entry">
                          <div class="entry-title">E-Commerce Platform</div>
                          <div class="entry-company">React.js Frontend Development</div>
                          <ul class="entry-description">
                              <li>Architected and developed responsive e-commerce interface using React.js with emphasis on
                                  user experience and performance optimization</li>
                              <li>Implemented dynamic shopping cart system with real-time state management and seamless
                                  checkout flow</li>
                              <li>Ensured cross-device compatibility and accessibility standards compliance</li>
                          </ul>
                          <a href="https://cheery-puffpuff-c714bf.netlify.app/" class="project-link">View Project →</a>
                      </div>

                      <div class="entry">
                          <div class="entry-title">Professional Portfolio</div>
                          <div class="entry-company">Personal Brand Development</div>
                          <ul class="entry-description">
                              <li>Developed a professional portfolio website showcasing technical projects and strong frontend
                                  implementation skills</li>
                              <li>Built using React.js and CSS, applying best practices for performance and search engine
                                  optimization (SEO)</li>
                              <li>Integrated subtle motion effects to enhance user experience and increase engagement</li>
                          </ul>
                          <a href="https://tiny-fairy-5686e8.netlify.app" class="project-link">View Project →</a>
                      </div>
                  </div>

                  <div class="section">
                      <div class="section-title">Certifications</div>
                      <div class="entry">
                          <div class="entry-title">Frontend Web Development</div>
                          <div class="entry-company">Route Academy</div>
                          <ul class="entry-description">
                              <li>Comprehensive professional training in modern frontend development, covering React.js
                                  ecosystem, JavaScript fundamentals, responsive design principles, and industry-standard
                                  development practices.</li>
                              <li>Completed multiple supervised real-world projects demonstrating proficiency in building
                                  production-ready web applications.</li>
                          </ul>
                      </div>
                  </div>
              </div>
          </div>

          <script>
              // طباعة تلقائية بعد تحميل الصفحة
              setTimeout(() => {
                  window.print();
              }, 1000);
          </script>
      </body>
      </html>
    `);
    
    cvWindow.document.close();
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <div className="blob blob1"></div>
        <div className="blob blob2"></div>
      </div>
      <div className="container">
        <div className="hero-content fade-in">
          <div className="hero-badge">
            <span className="status-dot"></span>
            Available for Work
          </div>
          
          <h1 className="hero-title">
            Hi, I'm <span className="gradient">Alshimaa Sobhy</span>
          </h1>
          
          <p className="hero-subtitle">Frontend Developer specializing in React.js</p>
          <p className="hero-text">
            Detail-oriented developer focused on building clean UI and smooth user experiences. 
            Proven track record in e-commerce platforms and modern web applications.
          </p>

          <div className="hero-actions">
            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="btn btn-primary">
              Get in Touch <ChevronRight size={18} />
            </button>
            <button onClick={downloadCV} className="btn btn-outline">
              <Download size={18} /> Download CV
            </button>
          </div>

          <div className="hero-links">
            <a href="https://github.com/shimaa-sobhy" target="_blank" rel="noopener noreferrer" className="social-link">
              <Github size={20} /> GitHub
            </a>
            <a href="https://linkedin.com/in/shimaa-sobhy-b32860283" target="_blank" rel="noopener noreferrer" className="social-link">
              <Linkedin size={20} /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});

// باقي المكونات تبقى كما هي بدون تغيير
const About = memo(() => {
  const skills = [
    { name: 'React.js', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'Tailwind CSS', level: 88 },
    { name: 'HTML5 & CSS3', level: 95 },
    { name: 'Laravel', level: 75 },
    { name: 'PHP', level: 70 }
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">About Me</h2>
          <p className="section-desc">Background & Expertise</p>
        </div>

        <div className="about-grid">
          <div className="about-content scroll-reveal">
            <h3>Frontend Developer</h3>
            <p>I'm a detail-oriented Frontend Developer focused on building clean UI and smooth user experiences. Specialized in React.js with proven track record in developing e-commerce platforms and modern web solutions.</p>
            
            <div className="about-highlights">
              <div className="highlight-item">
                <strong>Education</strong>
                <span>Bachelor in IT - October University</span>
                <span className="dim">Programming Diploma - WE Applied Technology</span>
              </div>
              <div className="highlight-item">
                <strong>Certification</strong>
                <span>Frontend Web Development - Route Academy</span>
              </div>
            </div>
          </div>

          <div className="skills-progress scroll-reveal">
            <h4>Technical Skills</h4>
            {skills.map((skill, i) => (
              <div key={i} className="skill-item">
                <div className="skill-header">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-fill" style={{ width: `${skill.level}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

const Services = memo(() => {
  const services = [
    { icon: Code, title: 'Web Development', description: 'Building responsive web applications with React.js and modern technologies' },
    { icon: Palette, title: 'UI Implementation', description: 'Converting designs into pixel-perfect, interactive user interfaces' },
    { icon: TrendingUp, title: 'Performance Optimization', description: 'Improving load times and user experience through code optimization' }
  ];

  return (
    <section id="services" className="section section-dark">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Services</h2>
          <p className="section-desc">What I offer</p>
        </div>
        <div className="services-grid">
          {services.map((service, i) => (
            <div key={i} className="service-card scroll-reveal">
              <div className="service-icon"><service.icon size={28} /></div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

const Projects = memo(() => {
  const projects = [
    { title: 'E-Commerce Platform', description: 'Comprehensive e-commerce platform with shopping cart', image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop', tech: ['React.js', 'Tailwind CSS', 'JavaScript'], live: 'https://cheery-puffpuff-c714bf.netlify.app/', github: 'https://github.com/shimaa-sobhy/plant_store' },
    { title: 'Mealify Restaurant', description: 'Fully responsive restaurant website with modern UI/UX', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop', tech: ['HTML5', 'CSS3', 'JavaScript'], live: 'https://shimaa-sobhy.github.io/Mealify-Shop/', github: 'https://github.com/shimaa-sobhy/Mealify-Shop' },
    { title: 'DevFolio Portfolio', description: 'Professional portfolio with advanced animations', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop', tech: ['HTML5', 'CSS3', 'JavaScript'], live: 'https://shimaa-sobhy.github.io/DevFolio/', github: 'https://github.com/shimaa-sobhy/DevFolio' }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Projects</h2>
          <p className="section-desc">Featured work</p>
        </div>
        <div className="projects-grid">
          {projects.map((project, i) => (
            <div key={i} className="project-card scroll-reveal">
              <div className="project-image">
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className="project-overlay">
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="overlay-btn">
                    <ExternalLink size={20} /> Live Demo
                  </a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="overlay-btn">
                    <Github size={20} /> GitHub
                  </a>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, j) => <span key={j}>{tech}</span>)}
                </div>
                <div className="project-links">
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-btn">
                    <ExternalLink size={16} /> Live
                  </a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-btn btn-secondary">
                    <Github size={16} /> Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

const Blog = memo(() => {
  const [selectedPost, setSelectedPost] = useState(null);

  const posts = [
    { 
      id: 1,
      title: 'Getting Started with React Hooks', 
      date: 'Nov 15, 2024', 
      excerpt: 'Learn how to use React Hooks to build powerful components',
      content: 'React Hooks revolutionized the way we write React components. In this comprehensive guide, we\'ll explore useState, useEffect, and custom hooks. Hooks allow you to use state and other React features without writing a class. They make your code more reusable and easier to understand. We\'ll build practical examples and learn best practices for using hooks in your applications.',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop' 
    },
    { 
      id: 2,
      title: 'Tailwind CSS Best Practices', 
      date: 'Nov 10, 2024', 
      excerpt: 'Tips and tricks for writing clean Tailwind CSS code',
      content: 'Tailwind CSS is a utility-first framework that speeds up development. In this article, we\'ll cover best practices for organizing your Tailwind classes, creating reusable components, and optimizing your production build. Learn how to use @apply directive, customize your theme, and write maintainable utility-first CSS. We\'ll also explore responsive design patterns and dark mode implementation.',
      image: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=600&h=400&fit=crop' 
    },
    { 
      id: 3,
      title: 'Building Responsive Layouts', 
      date: 'Nov 5, 2024', 
      excerpt: 'Modern approaches to creating responsive web designs',
      content: 'Responsive design is essential in modern web development. This guide covers CSS Grid, Flexbox, and media queries to create layouts that work on any device. We\'ll explore mobile-first design principles, breakpoint strategies, and advanced techniques for building fluid, adaptive interfaces. Learn how to handle images, typography, and navigation across different screen sizes.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop' 
    }
  ];

  if (selectedPost) {
    return (
      <section id="blog" className="section section-dark">
        <div className="container">
          <button onClick={() => setSelectedPost(null)} className="back-btn">
            <ArrowLeft size={20} /> Back to Blog
          </button>
          <article className="blog-post">
            <div className="post-image-wrapper">
              <img src={selectedPost.image} alt={selectedPost.title} className="post-image" />
            </div>
            <div className="post-body">
              <div className="post-header">
                <div className="post-meta">
                  <Calendar size={18} /> {selectedPost.date}
                </div>
                <h1>{selectedPost.title}</h1>
              </div>
              <div className="post-content">
                <p>{selectedPost.content}</p>
              </div>
            </div>
          </article>
        </div>
      </section>
    );
  }

  return (
    <section id="blog" className="section section-dark">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Blog</h2>
          <p className="section-desc">Latest articles & insights</p>
        </div>
        <div className="blog-grid">
          {posts.map((post, i) => (
            <div key={i} className="blog-card scroll-reveal">
              <div className="blog-image">
                <img src={post.image} alt={post.title} loading="lazy" />
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <Calendar size={16} /> {post.date}
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <button onClick={() => setSelectedPost(post)} className="blog-link">
                  Read More <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

const Contact = memo(() => {
  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    message: '' 
  });
  
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  // Validation rules
  const validateField = (name, value) => {
    let error = '';

    switch (name) {
      case 'name':
        if (!value.trim()) {
          error = 'Name is required';
        } else if (value.trim().length < 2) {
          error = 'Name must be at least 2 characters';
        } else if (!/^[a-zA-Z\u0600-\u06FF\s]+$/.test(value)) {
          error = 'Name can only contain letters and spaces';
        }
        break;

      case 'email':
        if (!value.trim()) {
          error = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = 'Please enter a valid email address';
        }
        break;

      case 'message':
        if (!value.trim()) {
          error = 'Message is required';
        } else if (value.trim().length < 10) {
          error = 'Message must be at least 10 characters';
        } else if (value.trim().length > 1000) {
          error = 'Message must be less than 1000 characters';
        }
        break;

      default:
        break;
    }

    return error;
  };

  // Validate all fields
  const validateForm = () => {
    const newErrors = {};
    
    newErrors.name = validateField('name', form.name);
    newErrors.email = validateField('email', form.email);
    newErrors.message = validateField('message', form.message);

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error);
  };

  // Handle input change with validation
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));

    // Validate field if it's been touched
    if (touched[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: validateField(name, value)
      }));
    }
  };

  // Handle blur event
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    setErrors(prev => ({
      ...prev,
      [name]: validateField(name, form[name])
    }));
  };

  // Check if form is valid
  const isFormValid = () => {
    return form.name.trim() && 
           form.email.trim() && 
           form.message.trim() && 
           form.message.trim().length >= 10 &&
           !errors.name && 
           !errors.email && 
           !errors.message;
  };

  const sendEmail = useCallback(async (e) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setTouched({
      name: true,
      email: true,
      message: true
    });

    // Validate form
    if (!validateForm()) {
      setStatus('validation_error');
      return;
    }

    setLoading(true);
    setStatus('');

    try {
      const response = await fetch('https://formspree.io/f/mkgyodbg', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          _subject: `New message from ${form.name.trim()} - Portfolio Contact`
        })
      });

      if (response.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
        setTouched({});
        setErrors({});
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }

    setLoading(false);
    setTimeout(() => setStatus(''), 5000);
  }, [form]);

  const contacts = [
    { icon: Mail, label: 'Email', value: 'sobhyshimaa2007@gmail.com', link: 'mailto:sobhyshimaa2007@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+20 102 254 2306', link: 'tel:+201022542306' },
    { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/shimaa-sobhy', link: 'https://linkedin.com/in/shimaa-sobhy-b32860283' },
    { icon: Github, label: 'GitHub', value: 'github.com/shimaa-sobhy', link: 'https://github.com/shimaa-sobhy' }
  ];

  return (
    <section id="contact" className="section">
      <div className="container container-sm">
        <div className="section-head">
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-desc">Let's work together</p>
        </div>
        <div className="contact-grid scroll-reveal">
          {contacts.map((contact, i) => (
            <a key={i} href={contact.link} target={contact.link.startsWith('http') ? '_blank' : undefined} rel={contact.link.startsWith('http') ? 'noopener noreferrer' : undefined} className="contact-card">
              <contact.icon size={22} />
              <div>
                <div className="contact-label">{contact.label}</div>
                <div className="contact-value">{contact.value}</div>
              </div>
              <ChevronRight size={18} />
            </a>
          ))}
        </div>
        
        <form onSubmit={sendEmail} className="contact-form scroll-reveal" noValidate>
          <div className="form-row">
            <div className="form-group">
              <input 
                type="text" 
                name="name"
                value={form.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Your Name *" 
                className={touched.name && errors.name ? 'error' : touched.name && !errors.name ? 'success' : ''}
                disabled={loading}
              />
              {touched.name && errors.name && (
                <div className="error-message">
                  <AlertCircle size={14} />
                  {errors.name}
                </div>
              )}
              {touched.name && !errors.name && form.name && (
                <div className="success-message">
                  <CheckCircle size={14} />
                  Looks good!
                </div>
              )}
            </div>

            <div className="form-group">
              <input 
                type="email" 
                name="email"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Your Email *" 
                className={touched.email && errors.email ? 'error' : touched.email && !errors.email ? 'success' : ''}
                disabled={loading}
              />
              {touched.email && errors.email && (
                <div className="error-message">
                  <AlertCircle size={14} />
                  {errors.email}
                </div>
              )}
              {touched.email && !errors.email && form.email && (
                <div className="success-message">
                  <CheckCircle size={14} />
                  Valid email!
                </div>
              )}
            </div>
          </div>

          <div className="form-group">
            <textarea 
              rows={5} 
              name="message"
              value={form.message}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Your Message *" 
              className={touched.message && errors.message ? 'error' : touched.message && !errors.message ? 'success' : ''}
              disabled={loading}
            />
            <div className="textarea-info">
              <span className={form.message.length > 1000 ? 'error' : ''}>
                {form.message.length}/1000
              </span>
            </div>
            {touched.message && errors.message && (
              <div className="error-message">
                <AlertCircle size={14} />
                {errors.message}
              </div>
            )}
            {touched.message && !errors.message && form.message && (
              <div className="success-message">
                <CheckCircle size={14} />
                Great message!
              </div>
            )}
          </div>

          {status === 'success' && (
            <div className="form-status success">
              <CheckCircle size={18} />
              <div>
                <strong>Message sent successfully!</strong>
                <p>I'll get back to you as soon as possible.</p>
              </div>
            </div>
          )}
          
          {status === 'error' && (
            <div className="form-status error">
              <AlertCircle size={18} />
              <div>
                <strong>Failed to send message</strong>
                <p>Please try again or contact me directly via email.</p>
              </div>
            </div>
          )}
          
          {status === 'validation_error' && (
            <div className="form-status error">
              <AlertCircle size={18} />
              <div>
                <strong>Please fix the errors above</strong>
                <p>All fields are required and must be valid.</p>
              </div>
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading || !isFormValid()} 
            className={`btn btn-primary btn-full ${!isFormValid() ? 'btn-disabled' : ''}`}
          >
            <Send size={18} /> 
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
});

const Footer = memo(() => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div>
            <div className="footer-brand">Alshimaa Sobhy Ali</div>
            <p className="footer-role">Frontend Developer</p>
            <p className="footer-location">Ashmon, Menoufia, Egypt</p>
          </div>
          <div className="footer-social">
            <a href="https://github.com/shimaa-sobhy" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={20} /></a>
            <a href="https://linkedin.com/in/shimaa-sobhy-b32860283" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
            <a href="mailto:sobhyshimaa2007@gmail.com" aria-label="Email"><Mail size={20} /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Alshimaa Sobhy Ali. All rights reserved.</p>
        </div>
      </div>
      
      {/* السهم يظهر فقط عند التمرير لأسفل */}
      {showScrollTop && (
        <button onClick={scrollToTop} className="back-to-top" aria-label="Back to top">
          <ChevronRight size={24} style={{transform: 'rotate(-90deg)'}} />
        </button>
      )}
    </footer>
  );
});

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Alshimaa Sobhy - Frontend Developer";
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'projects', 'blog', 'contact'];
      const scroll = window.scrollY + 150;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const { offsetTop, offsetHeight } = el;
          if (scroll >= offsetTop && scroll < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }

      const reveals = document.querySelectorAll('.scroll-reveal');
      reveals.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
          el.classList.add('revealed');
        }
      });
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <div className={darkMode ? 'app dark' : 'app light'}>
      {/* CSS Styles هنا */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        *{margin:0;padding:0;box-sizing:border-box}html{scroll-behavior:smooth}body{font-family:'Inter',sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden}
        .app{--primary:#4E71FF;--secondary:#8DD8FF;--accent:#BBFBFF}
        .app.dark{--bg:#0a0e1a;--surface:#111827;--card:#1a2234;--text:#fff;--text-dim:#94a3b8;--text-muted:#64748b;--border:rgba(78,113,255,.12);--hover:rgba(78,113,255,.08)}
        .app.light{--bg:#fff;--surface:#f8fafc;--card:#fff;--text:#0f172a;--text-dim:#475569;--text-muted:#64748b;--border:rgba(15,23,42,.08);--hover:rgba(15,23,42,.04)}
        .app{background:var(--bg);color:var(--text);min-height:100vh;transition:background .3s}
        .scroll-reveal{opacity:0;transform:translateY(40px);transition:all 0.7s cubic-bezier(0.4,0,0.2,1)}.scroll-reveal.revealed{opacity:1;transform:translateY(0)}
        .fade-in{animation:fadeIn 0.8s ease-out}@keyframes fadeIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        .container{max-width:1200px;margin:0 auto;padding:0 1.5rem}@media(min-width:768px){.container{padding:0 2rem}}
        .container-sm{max-width:900px;margin:0 auto;padding:0 1.5rem}@media(min-width:768px){.container-sm{padding:0 2rem}}
        .section{padding:80px 0}@media(min-width:768px){.section{padding:100px 0}}.section-dark{background:var(--surface)}
        .section-head{text-align:center;margin-bottom:48px}@media(min-width:768px){.section-head{margin-bottom:60px}}
        .section-title{font-size:2rem;font-weight:800;margin-bottom:12px}@media(min-width:768px){.section-title{font-size:2.5rem}}
        .section-desc{font-size:1rem;color:var(--text-dim)}@media(min-width:768px){.section-desc{font-size:1.1rem}}
        .navbar{position:fixed;top:0;left:0;right:0;z-index:100;transition:all .3s;background:transparent}.navbar.scrolled{background:var(--surface);backdrop-filter:blur(20px);border-bottom:1px solid var(--border);box-shadow:0 4px 20px rgba(0,0,0,.05)}
        .nav-container{max-width:1400px;margin:0 auto;padding:0 1rem;display:flex;align-items:center;justify-content:space-between;height:70px;gap:1rem}@media(min-width:768px){.nav-container{padding:0 2rem}}@media(min-width:1024px){.nav-container{padding:0 3rem;display:grid;grid-template-columns:auto 1fr auto;gap:2rem}}
        .brand{display:flex;align-items:center;gap:10px;background:none;border:none;cursor:pointer;color:var(--text);flex-shrink:0}
        .brand-icon{width:38px;height:38px;background:linear-gradient(135deg,var(--primary),var(--secondary));border-radius:8px;display:flex;align-items:center;justify-content:center;color:#fff;box-shadow:0 4px 15px rgba(78,113,255,.3);transition:transform .3s}
        .brand:hover .brand-icon{transform:rotate(-10deg) scale(1.05)}
        .brand-text{display:block !important;min-width:120px}
        .brand-name{font-size:0.9rem;font-weight:700;line-height:1.2;white-space:nowrap}@media(min-width:640px){.brand-name{font-size:1rem}}
        .brand-role{font-size:0.6rem;color:var(--primary);font-weight:600;white-space:nowrap}@media(min-width:640px){.brand-role{font-size:.7rem}}
        .nav-menu{display:none;justify-content:center;gap:4px}@media(min-width:1024px){.nav-menu{display:flex}}
        .nav-item{padding:8px 16px;font-size:.9rem;font-weight:500;color:var(--text-dim);background:none;border:none;border-radius:8px;cursor:pointer;transition:all .2s;white-space:nowrap}
        .nav-item:hover{color:var(--text);background:var(--hover)}.nav-item.active{color:var(--primary);background:rgba(78,113,255,.1)}
        .nav-actions{display:flex;align-items:center;gap:10px}
        .theme-btn{padding:9px;background:rgba(78,113,255,.1);border:none;border-radius:8px;color:var(--primary);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s}
        .theme-btn:hover{background:rgba(78,113,255,.2);transform:scale(1.05)}
        .menu-btn{background:none;border:none;color:var(--text);cursor:pointer;display:flex}@media(min-width:1024px){.menu-btn{display:none}}
        .mobile-menu{background:var(--surface);border-top:1px solid var(--border);padding:1rem 0}.mobile-item{width:100%;padding:14px 1.5rem;text-align:left;color:var(--text-dim);background:none;border:none;cursor:pointer;font-size:.95rem;transition:all .2s}
        .mobile-item:hover{color:var(--primary);background:var(--hover)}
        .hero{min-height:100vh;display:flex;align-items:center;padding:90px 0 60px;position:relative;overflow:hidden}@media(min-width:768px){.hero{padding:120px 0 80px}}
        .hero-bg{position:absolute;inset:0;pointer-events:none}.blob{position:absolute;border-radius:50%;filter:blur(100px);opacity:.1;animation:blob 20s ease-in-out infinite}
        .blob1{width:400px;height:400px;background:var(--primary);top:-100px;left:-100px}@media(min-width:768px){.blob1{width:500px;height:500px}}
        .blob2{width:300px;height:300px;background:var(--secondary);bottom:-100px;right:-100px;animation-delay:-10s}@media(min-width:768px){.blob2{width:400px;height:400px}}
        @keyframes blob{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(50px,-50px) scale(1.1)}}
        .hero-content{position:relative;z-index:1;max-width:700px}
        .hero-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 16px;background:rgba(78,113,255,.1);border:1px solid rgba(78,113,255,.2);border-radius:100px;font-size:.85rem;color:var(--primary);font-weight:500;margin-bottom:24px}@media(min-width:768px){.hero-badge{padding:8px 20px;font-size:.9rem;margin-bottom:32px}}
        .status-dot{width:8px;height:8px;background:var(--primary);border-radius:50%;animation:pulse 2s ease-in-out infinite}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
        .hero-title{font-size:2.5rem;font-weight:900;line-height:1.1;margin-bottom:16px}@media(min-width:768px){.hero-title{font-size:4.5rem}}
        .gradient{background:linear-gradient(135deg,var(--primary),var(--secondary));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        .hero-subtitle{font-size:1.2rem;color:var(--text-dim);font-weight:600;margin-bottom:16px}@media(min-width:768px){.hero-subtitle{font-size:1.5rem;margin-bottom:24px}}
        .hero-text{font-size:1rem;line-height:1.7;color:var(--text-dim);margin-bottom:28px;max-width:650px}@media(min-width:768px){.hero-text{font-size:1.15rem;margin-bottom:36px}}
        .hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:24px}@media(min-width:768px){.hero-actions{gap:16px;margin-bottom:32px}}
        .btn{display:inline-flex;align-items:center;gap:8px;padding:12px 24px;font-size:.9rem;font-weight:600;border-radius:10px;cursor:pointer;transition:all .2s;border:none;font-family:inherit}@media(min-width:768px){.btn{padding:14px 28px;font-size:.95rem}}
        .btn-primary{background:linear-gradient(135deg,var(--primary),var(--secondary));color:#fff;box-shadow:0 8px 20px rgba(78,113,255,.25)}
        .btn-primary:hover{transform:translateY(-2px);box-shadow:0 12px 28px rgba(78,113,255,.35)}.btn-primary:disabled{opacity:.6;cursor:not-allowed}
        .btn-outline{background:transparent;color:var(--primary);border:2px solid var(--primary)}.btn-outline:hover{background:var(--primary);color:#fff}
        .btn-full{width:100%;justify-content:center}
        .btn-disabled{opacity:0.6 !important;cursor:not-allowed !important;transform:none !important}
        .hero-links{display:flex;flex-wrap:wrap;gap:12px}@media(min-width:768px){.hero-links{gap:16px}}
        .social-link{display:inline-flex;align-items:center;gap:8px;padding:8px 16px;background:var(--card);border:1px solid var(--border);border-radius:8px;color:var(--text-dim);text-decoration:none;font-size:.85rem;font-weight:500;transition:all .2s}@media(min-width:768px){.social-link{padding:10px 18px;font-size:.9rem}}
        .social-link:hover{border-color:var(--primary);color:var(--primary);transform:translateY(-2px)}
        .about-grid{display:grid;gap:40px}@media(min-width:1024px){.about-grid{grid-template-columns:1fr 1fr;gap:60px}}
        .about-content h3{font-size:1.5rem;font-weight:700;margin-bottom:16px}@media(min-width:768px){.about-content h3{font-size:1.8rem;margin-bottom:20px}}
        .about-content p{font-size:1rem;line-height:1.8;color:var(--text-dim);margin-bottom:24px}@media(min-width:768px){.about-content p{font-size:1.05rem;margin-bottom:32px}}
        .about-highlights{display:flex;flex-direction:column;gap:20px}@media(min-width:768px){.about-highlights{gap:24px}}
        .highlight-item{display:flex;flex-direction:column;gap:6px}
        .highlight-item strong{font-size:.85rem;font-weight:600;color:var(--primary)}@media(min-width:768px){.highlight-item strong{font-size:.9rem}}
        .highlight-item span{font-size:.9rem;color:var(--text)}@media(min-width:768px){.highlight-item span{font-size:.95rem}}
        .highlight-item .dim{font-size:.85rem;color:var(--text-dim)}@media(min-width:768px){.highlight-item .dim{font-size:.9rem}}
        .skills-progress h4{font-size:1.2rem;font-weight:700;margin-bottom:20px}@media(min-width:768px){.skills-progress h4{font-size:1.3rem;margin-bottom:24px}}
        .skill-item{margin-bottom:16px}@media(min-width:768px){.skill-item{margin-bottom:20px}}
        .skill-header{display:flex;justify-content:space-between;margin-bottom:8px;font-size:.85rem;font-weight:600}@media(min-width:768px){.skill-header{font-size:.9rem}}
        .skill-bar{height:8px;background:var(--surface);border-radius:10px;overflow:hidden}@media(min-width:768px){.skill-bar{height:10px}}
        .skill-fill{height:100%;background:linear-gradient(90deg,var(--primary),var(--secondary));border-radius:10px;transition:width 1s ease-out}
        .services-grid{display:grid;gap:24px}@media(min-width:768px){.services-grid{grid-template-columns:repeat(2,1fr);gap:28px}}@media(min-width:1024px){.services-grid{grid-template-columns:repeat(3,1fr);gap:32px}}
        .service-card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:28px;transition:all .3s;text-align:center}@media(min-width:768px){.service-card{padding:32px}}
        .service-card:hover{transform:translateY(-4px);box-shadow:0 12px 32px rgba(0,0,0,.08);border-color:var(--primary)}
        .service-icon{width:56px;height:56px;background:linear-gradient(135deg,rgba(78,113,255,.15),rgba(141,216,255,.15));border-radius:12px;display:flex;align-items:center;justify-content:center;color:var(--primary);margin:0 auto 16px;transition:all .3s}@media(min-width:768px){.service-icon{width:64px;height:64px;margin:0 auto 20px}}
        .service-card:hover .service-icon{transform:scale(1.1) rotate(5deg)}
        .service-card h3{font-size:1.2rem;font-weight:700;margin-bottom:10px}@media(min-width:768px){.service-card h3{font-size:1.3rem;margin-bottom:12px}}
        .service-card p{font-size:.9rem;line-height:1.7;color:var(--text-dim)}@media(min-width:768px){.service-card p{font-size:.95rem}}
        .projects-grid{display:grid;gap:28px}@media(min-width:768px){.projects-grid{grid-template-columns:repeat(2,1fr);gap:32px}}@media(min-width:1024px){.projects-grid{grid-template-columns:repeat(3,1fr);gap:40px}}
        .project-card{background:var(--card);border:1px solid var(--border);border-radius:16px;overflow:hidden;transition:all .3s}
        .project-card:hover{transform:translateY(-6px);box-shadow:0 16px 40px rgba(0,0,0,.08);border-color:var(--primary)}
        .project-image{position:relative;height:200px;overflow:hidden;background:var(--surface)}@media(min-width:768px){.project-image{height:220px}}
        .project-image img{width:100%;height:100%;object-fit:cover;transition:transform .3s}.project-card:hover .project-image img{transform:scale(1.05)}
        .project-overlay{position:absolute;inset:0;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;gap:10px;opacity:0;transition:opacity .3s}@media(min-width:768px){.project-overlay{gap:12px}}
        .project-card:hover .project-overlay{opacity:1}
        .overlay-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;background:#fff;color:#000;border-radius:8px;text-decoration:none;font-size:.8rem;font-weight:600;transition:all .2s}@media(min-width:768px){.overlay-btn{padding:10px 18px;font-size:.85rem}}
        .overlay-btn:hover{transform:translateY(-2px);box-shadow:0 4px 12px rgba(255,255,255,.3)}
        .project-content{padding:24px}@media(min-width:768px){.project-content{padding:28px}}
        .project-content h3{font-size:1.2rem;font-weight:700;margin-bottom:10px}@media(min-width:768px){.project-content h3{font-size:1.4rem;margin-bottom:12px}}
        .project-content p{font-size:.9rem;line-height:1.7;color:var(--text-dim);margin-bottom:16px}@media(min-width:768px){.project-content p{font-size:.95rem;margin-bottom:20px}}
        .project-tech{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}@media(min-width:768px){.project-tech{gap:8px;margin-bottom:20px}}
        .project-tech span{padding:4px 10px;background:var(--hover);border:1px solid var(--border);border-radius:6px;font-size:.75rem;color:var(--text-dim);font-weight:500}@media(min-width:768px){.project-tech span{padding:5px 12px;font-size:.8rem}}
        .project-links{display:flex;gap:10px}@media(min-width:768px){.project-links{gap:12px}}
        .project-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;background:rgba(78,113,255,.1);color:var(--primary);border-radius:8px;text-decoration:none;font-size:.85rem;font-weight:600;transition:all .2s;flex:1;justify-content:center}@media(min-width:768px){.project-btn{padding:10px 18px;font-size:.9rem}}
        .project-btn:hover{background:var(--primary);color:#fff;transform:translateY(-2px)}.project-btn.btn-secondary{background:var(--hover);color:var(--text)}.project-btn.btn-secondary:hover{background:var(--text);color:var(--bg)}
        .blog-grid{display:grid;gap:28px}@media(min-width:768px){.blog-grid{grid-template-columns:repeat(2,1fr);gap:32px}}@media(min-width:1024px){.blog-grid{grid-template-columns:repeat(3,1fr)}}
        .blog-card{background:var(--card);border:1px solid var(--border);border-radius:16px;overflow:hidden;transition:all .3s}
        .blog-card:hover{transform:translateY(-4px);box-shadow:0 12px 32px rgba(0,0,0,.08);border-color:var(--primary)}
        .blog-image{height:180px;overflow:hidden;background:var(--surface)}@media(min-width:768px){.blog-image{height:200px}}
        .blog-image img{width:100%;height:100%;object-fit:cover;transition:transform .3s}.blog-card:hover .blog-image img{transform:scale(1.05)}
        .blog-content{padding:20px}@media(min-width:768px){.blog-content{padding:24px}}
        .blog-meta{display:flex;align-items:center;gap:6px;font-size:.8rem;color:var(--text-muted);margin-bottom:10px}@media(min-width:768px){.blog-meta{gap:8px;font-size:.85rem;margin-bottom:12px}}
        .blog-content h3{font-size:1.1rem;font-weight:700;margin-bottom:10px}@media(min-width:768px){.blog-content h3{font-size:1.2rem;margin-bottom:12px}}
        .blog-content p{font-size:.85rem;line-height:1.6;color:var(--text-dim);margin-bottom:14px}@media(min-width:768px){.blog-content p{font-size:.9rem;margin-bottom:16px}}
        .blog-link{display:inline-flex;align-items:center;gap:6px;color:var(--primary);font-weight:600;font-size:.85rem;background:none;border:none;cursor:pointer;transition:all .2s;padding:0}@media(min-width:768px){.blog-link{font-size:.9rem}}
        .blog-link:hover{gap:10px}
        .back-btn{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;background:var(--card);border:1px solid var(--border);border-radius:8px;color:var(--text);font-weight:600;font-size:.9rem;cursor:pointer;transition:all .2s;margin-bottom:32px}
        .back-btn:hover{border-color:var(--primary);color:var(--primary);transform:translateX(-4px)}
        .blog-post{background:var(--card);border:1px solid var(--border);border-radius:16px;overflow:hidden}
        .post-image{width:100%;height:300px;object-fit:cover}@media(min-width:768px){.post-image{height:400px}}
        .post-header{padding:32px 24px 0}@media(min-width:768px){.post-header{padding:48px 40px 0}}
        .post-meta{display:flex;align-items:center;gap:8px;font-size:.85rem;color:var(--text-muted);margin-bottom:16px}@media(min-width:768px){.post-meta{font-size:.9rem;margin-bottom:20px}}
        .post-header h1{font-size:1.8rem;font-weight:800;margin-bottom:24px;line-height:1.3}@media(min-width:768px){.post-header h1{font-size:2.5rem;margin-bottom:32px}}
        .post-content{padding:0 24px 32px}@media(min-width:768px){.post-content{padding:0 40px 48px}}
        .post-content p{font-size:1rem;line-height:1.8;color:var(--text-dim)}@media(min-width:768px){.post-content p{font-size:1.1rem;line-height:1.9}}
        .contact-grid{display:grid;gap:12px;margin-bottom:36px}@media(min-width:768px){.contact-grid{grid-template-columns:repeat(2,1fr);gap:16px;margin-bottom:48px}}
        .contact-card{display:flex;align-items:center;gap:12px;padding:16px;background:var(--card);border:1px solid var(--border);border-radius:12px;text-decoration:none;color:var(--text);transition:all .2s}@media(min-width:768px){.contact-card{gap:16px;padding:20px}}
        .contact-card:hover{transform:translateY(-2px);border-color:var(--primary);box-shadow:0 8px 20px rgba(0,0,0,.05)}
        .contact-card>svg{color:var(--primary);flex-shrink:0}.contact-label{font-size:.8rem;color:var(--text-muted);margin-bottom:4px}@media(min-width:768px){.contact-label{font-size:.85rem}}
        .contact-value{font-size:.9rem;font-weight:600}@media(min-width:768px){.contact-value{font-size:.95rem}}
        .contact-card>svg:last-child{margin-left:auto;color:var(--text-muted)}
        
        /* Contact Form Styles with Validation */
        .contact-form{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:24px}@media(min-width:768px){.contact-form{padding:32px}}
        .form-row{display:grid;gap:12px;margin-bottom:12px}@media(min-width:768px){.form-row{grid-template-columns:repeat(2,1fr);gap:16px;margin-bottom:16px}}
        .form-group{position:relative;margin-bottom:20px}
        .contact-form input,.contact-form textarea{width:100%;padding:12px 16px;background:var(--surface);border:1px solid var(--border);border-radius:10px;color:var(--text);font-size:.9rem;font-family:inherit;transition:all .2s}@media(min-width:768px){.contact-form input,.contact-form textarea{padding:14px 18px;font-size:.95rem}}
        .contact-form input:focus,.contact-form textarea:focus{outline:none;border-color:var(--primary);box-shadow:0 0 0 3px rgba(78,113,255,.1)}
        
        /* Input States */
        .contact-form input.success,.contact-form textarea.success{border-color:#22c55e;box-shadow:0 0 0 3px rgba(34,197,94,.1)}
        .contact-form input.error,.contact-form textarea.error{border-color:#ef4444;box-shadow:0 0 0 3px rgba(239,68,68,.1)}
        
        /* Error and Success Messages */
        .error-message,.success-message{display:flex;align-items:center;gap:6px;font-size:.75rem;margin-top:6px;font-weight:500}
        .error-message{color:#ef4444}
        .success-message{color:#22c55e}
        
        /* Textarea Info */
        .textarea-info{display:flex;justify-content:flex-end;margin-top:4px}
        .textarea-info span{font-size:.7rem;color:var(--text-muted)}
        .textarea-info span.error{color:#ef4444}
        
        /* Form Status Messages */
        .form-status{padding:16px;border-radius:12px;margin-bottom:16px;display:flex;align-items:flex-start;gap:12px;font-size:.9rem;line-height:1.5}
        .form-status.success{background:rgba(34,197,94,.15);color:#22c55e;border:1px solid rgba(34,197,94,.3)}
        .form-status.error{background:rgba(239,68,68,.15);color:#ef4444;border:1px solid rgba(239,68,68,.3)}
        .form-status strong{display:block;font-weight:600;margin-bottom:4px}
        .form-status p{font-size:.8rem;opacity:.9;margin:0}
        
        .footer{background:var(--surface);border-top:1px solid var(--border);padding:36px 0 24px}@media(min-width:768px){.footer{padding:48px 0 32px}}
        .footer-content{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:24px;flex-wrap:wrap;gap:20px}@media(min-width:768px){.footer-content{margin-bottom:32px;gap:24px}}
        .footer-brand{font-size:1.1rem;font-weight:700;margin-bottom:6px}@media(min-width:768px){.footer-brand{font-size:1.2rem;margin-bottom:8px}}
        .footer-role{font-size:.85rem;color:var(--primary);font-weight:600;margin-bottom:4px}@media(min-width:768px){.footer-role{font-size:.9rem}}
        .footer-location{font-size:.8rem;color:var(--text-muted)}@media(min-width:768px){.footer-location{font-size:.85rem}}
        .footer-social{display:flex;gap:10px}@media(min-width:768px){.footer-social{gap:12px}}
        .footer-social a{width:38px;height:38px;background:rgba(78,113,255,.1);color:var(--primary);border-radius:8px;display:flex;align-items:center;justify-content:center;text-decoration:none;transition:all .2s}@media(min-width:768px){.footer-social a{width:40px;height:40px}}
        .footer-social a:hover{background:var(--primary);color:#fff;transform:translateY(-2px) rotate(5deg)}
        .footer-bottom{padding-top:20px;border-top:1px solid var(--border);text-align:center}@media(min-width:768px){.footer-bottom{padding-top:24px}}
        .footer-bottom p{font-size:.85rem;color:var(--text-muted)}@media(min-width:768px){.footer-bottom p{font-size:.9rem}}
        
        /* Back to Top Button Styles */
        .back-to-top{
          position:fixed;
          bottom:24px;
          right:24px;
          width:50px;
          height:50px;
          background:linear-gradient(135deg,var(--primary),var(--secondary));
          color:#fff;
          border:none;
          border-radius:50%;
          display:flex;
          align-items:center;
          justify-content:center;
          cursor:pointer;
          box-shadow:0 8px 24px rgba(78,113,255,.4);
          transition:all .3s;
          z-index:99;
          opacity:0;
          transform:translateY(20px);
          animation:fadeInUp 0.3s ease-out forwards;
        }
        .back-to-top:hover{
          transform:scale(1.1) translateY(0);
          box-shadow:0 12px 32px rgba(78,113,255,.5);
        }
        .back-to-top:active{
          transform:scale(0.95) translateY(0);
        }
        @keyframes fadeInUp{
          to{
            opacity:1;
            transform:translateY(0);
          }
        }

        /* إصلاح نهائي للنافبار في الموبايل */
        @media (max-width: 480px) {
          .brand-text {
            min-width: 100px;
          }
          .brand-name {
            font-size: 0.8rem !important;
          }
          .brand-role {
            font-size: 0.55rem !important;
          }
          .nav-container {
            gap: 6px !important;
            padding: 0 0.5rem !important;
          }
        }
      `}</style>

      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} activeSection={activeSection} />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
}