import React from 'react';
import { Link } from 'react-router-dom';

function FooterMark() {
  return <span className="footer-brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3.5 10.5 12 3.8l8.5 6.7v9a1.5 1.5 0 0 1-1.5 1.5h-14a1.5 1.5 0 0 1-1.5-1.5z"/><path d="M9 21v-7h6v7"/></svg></span>;
}

export default function Footer() {
  return <footer className="site-footer">
    <div className="footer-inner page-width">
      <div className="footer-top">
        <div className="footer-brand"><FooterMark/><span>Saathi</span></div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <Link to="/">Home</Link><Link to="/how-it-works">How it works</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link><Link to="/login">Log in</Link>
        </nav>
      </div>
      <p className="footer-note">A quiet helper for your health and papers.</p>
      <div className="footer-bottom"><span>Saathi supports you. It does not replace your doctor.</span><span>© 2026</span></div>
    </div>
  </footer>;
}
