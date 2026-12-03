import React, { useState } from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  ExternalLink, 
  Mail, 
  Copy, 
  Check
} from 'lucide-react';
import tictactoeIcon from './assets/tictactoe_icon.jpg';
import cleansnapIcon from './assets/cleansnap_icon.jpg';
import spendlyIcon from './assets/spendly_icon.jpg';
import photorecoveryIcon from './assets/photorecovery_icon.jpg';
import './App.css';

// 100% Vector Inline Studio Logo (Zero 404 on any host or subfolder)
function StudioLogo({ size = 36 }) {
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
          <stop offset="0%" stopColor="#241442" />
          <stop offset="50%" stopColor="#120924" />
          <stop offset="100%" stopColor="#080312" />
        </linearGradient>
        <linearGradient id="logoBorder" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#ff8c00" />
        </linearGradient>
        <linearGradient id="logoA" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="50%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="108" height="108" rx="26" fill="url(#logoBg)" stroke="url(#logoBorder)" strokeWidth="3.5" />
      <path d="M 60 26 L 86 88 L 73 88 L 66 71 L 54 71 L 47 88 L 34 88 Z M 60 45 L 57 60 L 63 60 Z" fill="url(#logoA)" />
      <circle cx="60" cy="56" r="3.5" fill="#ffffff" />
    </svg>
  );
}

export default function App() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Official URLs
  const DEVELOPER_PROFILE_URL = "https://play.google.com/store/apps/developer?id=Aarsh+Tech&hl=en_IN";
  const TICTACTOE_PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.aarsh.tictactoe&hl=en_IN";
  const DUPLICATE_PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.aarsh.duplicatephotofinder&hl=en_IN";
  const SPENDLY_PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.aarsh.spendly&hl=en_IN";
  const PHOTORECOVERY_PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.aarsh.photorecovery&hl=en_IN";

  const TICTACTOE_PRIVACY_URL = "https://sites.google.com/view/tictactoeglow2playerxo/home";
  const DUPLICATE_PRIVACY_URL = "https://sites.google.com/view/duplicate-photo-finder-policy/home";
  const SPENDLY_PRIVACY_URL = "https://sites.google.com/view/aarsh-spendly-privacy-policy/home";
  const PHOTORECOVERY_PRIVACY_URL = "https://sites.google.com/view/privacypolicyforphotorecovery/home";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('aarsh.official.dev@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  // Compact Apps Catalog (Simple descriptions, no badge pills)
  const apps = [
    {
      id: 'tictactoe',
      name: 'Tic Tac Toe : 2 Player XO & AI',
      icon: tictactoeIcon,
      categoryLabel: 'Board & Strategy',
      playStoreUrl: TICTACTOE_PLAY_STORE_URL,
      privacyPolicyUrl: TICTACTOE_PRIVACY_URL,
      shortDesc: 'Neon Tic Tac Toe with Infinity Mode, 3×3 to 6×6 boards, smart AI, and offline 2-player battles.'
    },
    {
      id: 'cleansnap',
      name: 'Duplicate Photos Find & Remove',
      icon: cleansnapIcon,
      categoryLabel: 'Gallery Cleaner',
      playStoreUrl: DUPLICATE_PLAY_STORE_URL,
      privacyPolicyUrl: DUPLICATE_PRIVACY_URL,
      shortDesc: 'Private on-device cleaner to find exact duplicates, similar shots, blurry photos, and old screenshots.'
    },
    {
      id: 'spendly',
      name: 'Expense Tracker : Spendly',
      icon: spendlyIcon,
      categoryLabel: 'Finance & Budget',
      playStoreUrl: SPENDLY_PLAY_STORE_URL,
      privacyPolicyUrl: SPENDLY_PRIVACY_URL,
      shortDesc: '100% offline expense and budget tracker with daily logs, visual spending charts, and Excel export.'
    },
    {
      id: 'photorecovery',
      name: 'Photo Recovery',
      icon: photorecoveryIcon,
      categoryLabel: 'Recovery Utility',
      playStoreUrl: PHOTORECOVERY_PLAY_STORE_URL,
      privacyPolicyUrl: PHOTORECOVERY_PRIVACY_URL,
      playStoreLabel: 'Play Store (Testing)',
      shortDesc: 'Private on-device recovery tool to scan storage and restore deleted photos. Coming soon to Google Play.'
    }
  ];

  return (
    <div className="app-root">
      {/* Studio Header Bar */}
      <nav className="navbar">
        <div className="container nav-container">
          <a href="#home" className="nav-brand">
            <StudioLogo size={36} />
            <span className="brand-title">
              Aarsh Tech
              <small className="brand-sub">Android Apps & Games</small>
            </span>
          </a>

          <div className="studio-nav-actions">
            <a href="#apps" className="studio-nav-link">
              Our Apps
            </a>
            <a href="#support" className="studio-nav-link">
              Support
            </a>
            <a 
              href={DEVELOPER_PROFILE_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-primary studio-nav-profile-btn"
            >
              <ExternalLink size={16} />
              <span className="nav-profile-full">Google Play Profile</span>
              <span className="nav-profile-short">Play Store</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Minimal, Focused Hero */}
      <header id="home" className="container studio-hero">
        <div className="studio-badge">
          <Sparkles size={15} style={{ color: 'var(--color-o-orange)' }} />
          <span>Official Android Developer Showcase</span>
        </div>

        <h1 className="studio-title">
          AARSH TECH <br />
          <span className="studio-title-gradient">ANDROID APPS & GAMES</span>
        </h1>

        <p className="studio-subtitle">
          High-performance, privacy-first, and battery-efficient Android applications published on Google Play.
        </p>

        <div className="studio-hero-actions">
          <a href="#apps" className="btn-primary studio-hero-primary-btn">
            <span>Explore Published Apps</span>
          </a>
          <a 
            href={DEVELOPER_PROFILE_URL} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-secondary studio-hero-secondary-btn"
          >
            <ExternalLink size={17} style={{ color: '#38bdf8' }} />
            <span>Google Play Profile</span>
          </a>
        </div>
      </header>

      {/* PUBLISHED APPS SHOWCASE SECTION */}
      <section id="apps" className="section studio-apps-section">
        <div className="container">
          <div className="studio-section-header">
            <span className="studio-section-eyebrow">PORTFOLIO & PRODUCTS</span>
            <h2>OUR PUBLISHED ANDROID APPS</h2>
            <p>
              Crafted with obsessive attention to user privacy, speed, and sleek modern aesthetics.
            </p>
          </div>

          {/* Apps Cards Compact Showcase */}
          <div className="apps-showcase-grid">
            {apps.map((app) => (
              <div 
                key={app.id} 
                className="app-showcase-card app-card-tictactoe"
              >
                {/* Header with Icon, Name & Category */}
                <div className="app-card-header">
                  <div className="app-card-icon-wrap">
                    <img src={app.icon} alt={`${app.name} Icon`} className="app-card-icon-img" />
                  </div>
                  <div className="app-card-meta">
                    <h3 className="app-card-title">{app.name}</h3>
                    <span className="app-card-category">{app.categoryLabel}</span>
                  </div>
                </div>

                {/* Simple Description */}
                <p className="app-card-desc">
                  {app.shortDesc}
                </p>

                {/* Card Actions */}
                <div className="app-card-actions">
                  <a 
                    href={app.playStoreUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-primary app-card-primary-btn"
                  >
                    <ExternalLink size={16} />
                    <span>{app.playStoreLabel || 'Get on Google Play'}</span>
                  </a>

                  {app.privacyPolicyUrl && (
                    <a 
                      href={app.privacyPolicyUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn-secondary app-card-policy-btn"
                    >
                      <ShieldCheck size={16} />
                      <span>Privacy Policy</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPROVED PREMIUM DEVELOPER SUPPORT & FEEDBACK CARD */}
      <section id="support" className="section studio-support-section">
        <div className="container" style={{ maxWidth: 760 }}>
          <div className="glass-card support-card-box">
            {/* Ambient Background Glow */}
            <div className="support-card-glow" />

            {/* Badge */}
            <div 
              className="studio-badge" 
              style={{ margin: '0 auto 16px auto', width: 'fit-content', background: 'rgba(168, 85, 247, 0.15)', borderColor: 'rgba(168, 85, 247, 0.35)' }}
            >
              <Mail size={14} style={{ color: 'var(--color-x-purple)' }} />
              <span>Direct Developer Channel</span>
            </div>

            {/* Title & Subtitle */}
            <h2 className="support-card-title">
              Have Feedback or Need Support?
            </h2>
            <p className="support-card-desc">
              Encountered a bug, have an idea for a new feature, or have a question? Reach out directly to developer Aarsh.
            </p>

            {/* Clean Centered Email Pill */}
            <div className="support-email-pill">
              <Mail size={16} style={{ color: '#38bdf8', flexShrink: 0 }} />
              <strong className="support-email-text">
                aarsh.official.dev@gmail.com
              </strong>
              <button 
                onClick={handleCopyEmail}
                className={`support-copy-btn ${copiedEmail ? 'copied' : ''}`}
              >
                {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedEmail ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>

            {/* Direct Action Buttons */}
            <div className="support-actions">
              <a 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=aarsh.official.dev@gmail.com&su=Aarsh%20Tech%20Feedback%20or%20Support" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-primary support-gmail-btn"
              >
                <Mail size={16} />
                <span>Open in Gmail ↗</span>
              </a>

              <a 
                href="mailto:aarsh.official.dev@gmail.com?subject=Aarsh%20Tech%20Feedback" 
                className="btn-secondary support-mail-btn"
              >
                <span>Default Mail App</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="studio-footer">
        <div className="container studio-footer-inner">
          <div className="studio-footer-brand">
            <StudioLogo size={24} />
            <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.95rem' }}>Aarsh Tech</span>
          </div>

          <div>
            © {new Date().getFullYear()} Aarsh Tech. All Rights Reserved.
          </div>

          <a 
            href={DEVELOPER_PROFILE_URL} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="studio-footer-link"
          >
            Google Play Profile ↗
          </a>
        </div>
      </footer>
    </div>
  );
}