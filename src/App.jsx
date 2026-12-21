import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Menu,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCES,
  PERSONAL_APPS,
  PROFESSIONAL_PROJECTS,
  PROFILE,
  SKILLS,
  STATS,
} from './portfolioData';
import './App.css';

function StudioLogo({ size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0, borderRadius: 8 }}
    >
      <defs>
        <linearGradient id="logoBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#172033" />
          <stop offset="100%" stopColor="#0b0e14" />
        </linearGradient>
        <linearGradient id="logoBorder" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#52b0e8" />
          <stop offset="100%" stopColor="#818cf8" />
        </linearGradient>
        <linearGradient id="logoA" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <rect
        x="6"
        y="6"
        width="108"
        height="108"
        rx="26"
        fill="url(#logoBg)"
        stroke="url(#logoBorder)"
        strokeWidth="4"
      />
      <path
        d="M 60 26 L 86 88 L 73 88 L 66 71 L 54 71 L 47 88 L 34 88 Z M 60 45 L 57 60 L 63 60 Z"
        fill="url(#logoA)"
      />
      <circle cx="60" cy="56" r="3.5" fill="#ffffff" />
    </svg>
  );
}

function LinkedInIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-dialog" onClick={(event) => event.stopPropagation()}>
        <div className="modal-top-bar">
          <button type="button" className="modal-back-btn" onClick={onClose}>
            <ArrowLeft size={15} />
            <span>Back to Projects</span>
          </button>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={16} />
          </button>
        </div>

        <div className="modal-project-header">
          {project.icon && (
            <img
              src={project.icon}
              alt={`${project.name} Icon`}
              className="modal-project-icon"
            />
          )}
          <div>
            <span className="category-badge">{project.category}</span>
            <h3 id="project-modal-title" className="modal-title">
              {project.name}
            </h3>
          </div>
        </div>
        <p className="modal-summary">{project.summary}</p>

        <div className="modal-spec-grid">
          <div>
            <span className="modal-spec-lbl">Company</span>
            <span className="modal-spec-val">{project.company}</span>
          </div>
          <div>
            <span className="modal-spec-lbl">Your Role</span>
            <span className="modal-spec-val">{project.role}</span>
          </div>
          <div>
            <span className="modal-spec-lbl">Scope</span>
            <span className="modal-spec-val">
              {project.contributionType || project.platform}
            </span>
          </div>
          <div>
            <span className="modal-spec-lbl">Technology</span>
            <span className="modal-spec-val">{project.techStack.join(', ')}</span>
          </div>
        </div>

        <h4 className="modal-section-heading">Key Contributions</h4>
        <ul className="modal-contributions">
          {project.contributions.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        {project.playStoreUrl && (
          <div className="modal-footer-action">
            <a
              href={project.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sky"
            >
              <ExternalLink size={15} />
              <span>View on Google Play</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [copiedTarget, setCopiedTarget] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const featuredProjects = PROFESSIONAL_PROJECTS.filter((proj) => proj.featured);
  const otherProjects = PROFESSIONAL_PROJECTS.filter((proj) => !proj.featured);

  const handleCopyEmail = (email, key) => {
    navigator.clipboard.writeText(email);
    setCopiedTarget(key);
    setTimeout(() => setCopiedTarget(''), 2000);
  };

  const navItems = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#apps', label: 'Apps' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div className="app-root">
      {/* Minimal Navbar */}
      <nav className="navbar">
        <div className="container nav-container">
          <a href="#home" className="nav-brand">
            <StudioLogo size={32} />
            <span className="brand-title">
              {PROFILE.name}
              <small className="brand-sub">{PROFILE.role}</small>
            </span>
          </a>

          <div className="nav-actions">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="btn-sky nav-cv-btn"
            >
              <Download size={14} />
              <span className="nav-cv-full">Resume</span>
              <span className="nav-cv-short">CV</span>
            </a>

            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-nav-drawer">
            <div className="container mobile-nav-links">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* SECTION 1: HERO */}
      <header id="home" className="container hero-wrapper">
        <p className="hero-kicker">
          <span className="status-dot" />
          {PROFILE.experienceYears} Years Experience · {PROFILE.location}
        </p>

        <h1 className="hero-heading">
          Hi, I&apos;m {PROFILE.name}
          <span className="hero-role-gradient">{PROFILE.role}</span>
        </h1>

        <p className="hero-intro">
          Building scalable, responsive cross-platform mobile applications with
          Flutter and Dart—combining clean architecture, Riverpod &amp; GetX
          state management, and REST API &amp; Firebase integrations.
        </p>

        <div className="hero-cta-row">
          <a href="#projects" className="btn-sky">
            <span>View My Work</span>
            <ArrowRight size={16} />
          </a>

          <a href="#contact" className="btn-dark">
            <span>Get In Touch</span>
          </a>

          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="btn-dark"
          >
            <Download size={15} />
            <span>Resume</span>
          </a>
        </div>

        <div className="hero-inline-links">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-social-link"
          >
            <LinkedInIcon size={15} />
            <span>LinkedIn</span>
          </a>
          <span className="link-sep" aria-hidden="true">·</span>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-social-link"
          >
            <GitHubIcon size={15} />
            <span>GitHub</span>
          </a>
          <span className="link-sep" aria-hidden="true">·</span>
          <a
            href={PROFILE.playStoreProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-social-link"
          >
            <ExternalLink size={14} />
            <span>Google Play</span>
          </a>
        </div>
      </header>

      {/* SECTION 2: ABOUT ME */}
      <section id="about" className="portfolio-section">
        <div className="container">
          <div className="section-header-left">
            <h2 className="section-title">About Me</h2>
          </div>

          <div className="about-simple">
            {PROFILE.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <div className="about-stats-inline">
              {STATS.map((stat) => (
                <div key={stat.label} className="about-stat-item">
                  <span className="about-stat-value">{stat.value}</span>
                  <span className="about-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TECHNICAL SKILLS */}
      <section id="skills" className="portfolio-section">
        <div className="container">
          <div className="section-header-left">
            <h2 className="section-title">Technical Skills</h2>
          </div>

          <div className="skills-unified-grid">
            {SKILLS.map((skill) => (
              <div key={skill} className="skill-item">
                <span className="skill-dot" aria-hidden="true" />
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: PROFESSIONAL EXPERIENCE */}
      <section id="experience" className="portfolio-section">
        <div className="container">
          <div className="section-header-left">
            <h2 className="section-title">Experience</h2>
          </div>

          <div className="exp-list">
            {EXPERIENCES.map((exp) => (
              <article key={exp.id} className="exp-row">
                <div className="exp-meta-col">
                  <span className={`exp-duration ${exp.isLatest ? 'latest' : ''}`}>
                    {exp.duration}
                  </span>
                  <h3 className="exp-company">{exp.company}</h3>
                  <div className="exp-role">{exp.role}</div>
                </div>

                <div className="exp-content-col">
                  <ul className="exp-bullets">
                    {exp.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="exp-project-links">
                    {exp.projects.map((proj) => {
                      const matched = PROFESSIONAL_PROJECTS.find(
                        (p) => p.id === proj.id
                      );
                      return (
                        <button
                          key={proj.id}
                          type="button"
                          className="exp-project-btn"
                          onClick={() => matched && setSelectedProject(matched)}
                        >
                          <span>{proj.name}</span>
                          <ArrowUpRight size={13} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: PROFESSIONAL PROJECTS (Whole Card Clickable, Zero Inner Buttons) */}
      <section id="projects" className="portfolio-section">
        <div className="container">
          <div className="section-header-left">
            <h2 className="section-title">Professional Projects</h2>
            <p className="section-subtitle">
              Click any project to view my role, tech stack, and contributions.
            </p>
          </div>

          <div className="featured-projects-grid">
            {featuredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                className="project-tile"
                onClick={() => setSelectedProject(project)}
              >
                <div className="project-meta-top">
                  <span className="project-company">
                    {project.company} · {project.category}
                  </span>
                  <span className="project-open-hint">
                    Details <ArrowUpRight size={14} />
                  </span>
                </div>

                <div className="project-title-row">
                  {project.icon && (
                    <img
                      src={project.icon}
                      alt={`${project.name} Icon`}
                      className="project-card-icon"
                    />
                  )}
                  <div>
                    <h3 className="project-title">{project.name}</h3>
                    {project.playStoreUrl && (
                      <span className="project-live-lbl">Live on Google Play</span>
                    )}
                  </div>
                </div>
                <p className="project-desc">{project.summary}</p>

                <div className="tech-stack-row">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>

          {otherProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              className="project-tile project-tile-compact"
              onClick={() => setSelectedProject(project)}
            >
              <div className="project-compact-body">
                <span className="project-company">
                  {project.company} · {project.category}
                </span>
                <h3 className="project-title" style={{ marginTop: 4, marginBottom: 6 }}>
                  {project.name}
                </h3>
                <p className="project-desc" style={{ marginBottom: 0 }}>
                  {project.summary}
                </p>
              </div>

              <div className="project-compact-right">
                <div className="tech-stack-row">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="project-open-hint">
                  Details <ArrowUpRight size={14} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 6: PERSONAL APPS — AARSH TECH (Clean 1-Action Rows) */}
      <section id="apps" className="portfolio-section">
        <div className="container">
          <div className="section-header-left">
            <h2 className="section-title">Personal Apps</h2>
            <p className="section-subtitle">
              Independent Android applications published on Google Play.
            </p>
          </div>

          <div className="apps-grid">
            {PERSONAL_APPS.map((app) => (
              <article key={app.id} className="app-row-card">
                <div className="app-head">
                  <img
                    src={app.icon}
                    alt={`${app.name} Icon`}
                    className="app-icon"
                  />
                  <div className="app-meta">
                    <div className="app-title-line">
                      <h3 className="app-title">{app.name}</h3>
                      <span
                        className={`app-status-text ${
                          app.playStoreLabel ? 'testing' : 'live'
                        }`}
                      >
                        {app.status}
                      </span>
                    </div>
                    <span className="app-category-lbl">{app.categoryLabel}</span>
                  </div>
                </div>

                <p className="app-desc">{app.shortDesc}</p>

                <div className="app-links-footer">
                  <a
                    href={app.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="app-play-link"
                  >
                    <ExternalLink size={14} />
                    <span>{app.playStoreLabel || 'Google Play'}</span>
                    <ArrowUpRight size={13} />
                  </a>

                  {app.privacyPolicyUrl && (
                    <a
                      href={app.privacyPolicyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="app-policy-link"
                    >
                      <ShieldCheck size={14} />
                      <span>Privacy Policy</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: EDUCATION */}
      <section id="education" className="portfolio-section">
        <div className="container">
          <div className="section-header-left">
            <h2 className="section-title">Education</h2>
          </div>

          <div className="edu-simple">
            <span className="exp-duration latest">
              Graduated {EDUCATION.graduationYear}
            </span>
            <h3 className="education-degree">{EDUCATION.degree}</h3>
            <p className="education-school">{EDUCATION.college}</p>
            <p className="education-uni">{EDUCATION.university}</p>
          </div>
        </div>
      </section>

      {/* SECTION 8: CONTACT */}
      <section id="contact" className="portfolio-section">
        <div className="container">
          <div className="section-header-left">
            <h2 className="section-title">Contact</h2>
            <p className="section-subtitle">
              Open to Flutter Developer opportunities and technical interviews.
            </p>
          </div>

          <div className="contact-rows">
            <div className="contact-row-item">
              <div className="contact-row-left">
                <span className="contact-row-lbl">Email</span>
                <a
                  href={`mailto:${PROFILE.hiringEmail}?subject=Flutter%20Developer%20Opportunity%20-%20Aarsh%20Patel`}
                  className="contact-row-main"
                >
                  {PROFILE.hiringEmail}
                </a>
              </div>

              <div className="contact-row-actions">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.hiringEmail}&su=Flutter%20Developer%20Opportunity%20-%20Aarsh%20Patel`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-action-link"
                >
                  <span>Open Gmail</span>
                  <ArrowUpRight size={14} />
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyEmail(PROFILE.hiringEmail, 'hiring')}
                  className={`copy-pill-btn ${
                    copiedTarget === 'hiring' ? 'copied' : ''
                  }`}
                >
                  {copiedTarget === 'hiring' ? (
                    <Check size={14} />
                  ) : (
                    <Copy size={14} />
                  )}
                  <span>{copiedTarget === 'hiring' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="contact-row-item">
              <div className="contact-row-left">
                <span className="contact-row-lbl">Resume &amp; Profiles</span>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="contact-row-main"
                >
                  Download Resume (PDF)
                </a>
              </div>

              <div className="contact-row-actions">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-action-link"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-action-link"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href={PROFILE.playStoreProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-action-link"
                >
                  <span>Google Play</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="contact-row-item">
              <div className="contact-row-left">
                <span className="contact-row-lbl">
                  App Support ({PROFILE.studioName})
                </span>
                <span className="contact-row-text">{PROFILE.supportEmail}</span>
              </div>

              <div className="contact-row-actions">
                <span className="contact-location-text">{PROFILE.location}</span>
                <button
                  type="button"
                  onClick={() => handleCopyEmail(PROFILE.supportEmail, 'support')}
                  className={`copy-pill-btn ${
                    copiedTarget === 'support' ? 'copied' : ''
                  }`}
                >
                  {copiedTarget === 'support' ? (
                    <Check size={14} />
                  ) : (
                    <Copy size={14} />
                  )}
                  <span>{copiedTarget === 'support' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <StudioLogo size={22} />
            <span>
              {PROFILE.name} · {PROFILE.studioName}
            </span>
          </div>

          <div>© {new Date().getFullYear()} {PROFILE.name}. All Rights Reserved.</div>

          <div className="footer-links">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              GitHub
            </a>
            <a
              href={PROFILE.playStoreProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              Google Play
            </a>
          </div>
        </div>
      </footer>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
