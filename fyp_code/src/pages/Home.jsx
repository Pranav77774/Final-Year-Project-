import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

function HeroIllustration() {
  return (
    <div className="hero-art" role="img" aria-label="Illustration of a calm morning with a medicine reminder">
      <svg viewBox="0 0 520 390" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="115" y="12" width="330" height="330" rx="165" fill="#DCE6D5" />
        <circle cx="278" cy="116" r="48" fill="#F4D98C" />
        <path d="M104 298h365v49H104z" fill="#D7B98F" />
        <path d="M104 298h365" stroke="#B99A70" strokeWidth="2" />
        <path d="M225 253c-12-16 11-19 0-36m24 36c-12-16 11-19 0-36m24 36c-12-16 11-19 0-36" fill="none" stroke="#40574B" strokeWidth="3" strokeLinecap="round" />
        <path d="M202 260h88c0 29-16 43-44 43s-44-14-44-43Z" fill="#F8F5EC" stroke="#40574B" strokeWidth="3" />
        <path d="M290 267c28-3 30 36 0 35" fill="none" stroke="#40574B" strokeWidth="4" />
        <path d="M216 304h60" stroke="#40574B" strokeWidth="3" strokeLinecap="round" />
        <circle cx="340" cy="274" r="22" fill="#FBFAF4" stroke="#40574B" strokeWidth="3" />
        <circle cx="390" cy="274" r="22" fill="#FBFAF4" stroke="#40574B" strokeWidth="3" />
        <rect x="425" y="255" width="48" height="38" rx="5" fill="#F8F5EC" stroke="#40574B" strokeWidth="2" />
        <path d="M441 256v36m17-36v36" stroke="#40574B" strokeWidth="2" />
        <circle cx="434" cy="274" r="3" fill="#B66B55"/><circle cx="450" cy="274" r="3" fill="#B66B55"/><circle cx="466" cy="274" r="3" fill="#B66B55"/>
        <g transform="rotate(-4 175 300)">
          <rect x="12" y="270" width="218" height="88" rx="8" fill="#FFFDF7" stroke="#D9D1C2" strokeWidth="2" />
          <text x="29" y="307" fill="#2F493D" fontFamily="Georgia,serif" fontSize="29" fontWeight="bold">8:00 AM</text>
          <circle cx="194" cy="298" r="15" fill="#B66B55" />
          <path d="m187 298 5 5 10-12" fill="none" stroke="#FFFDF7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <text x="29" y="333" fill="#4F5B50" fontFamily="Arial,sans-serif" fontSize="14">Blood pressure tablet</text>
        </g>
      </svg>
    </div>
  );
}

const features = [
  { number: '01', title: 'Reminders', detail: 'Medicines and visits, on time.', to: '/how-it-works' },
  { number: '02', title: 'Documents', detail: 'Papers explained in Nepali.', to: '/how-it-works' },
  { number: '03', title: 'Diary', detail: 'Speak, and we keep it.', to: '/how-it-works' },
  { number: '04', title: 'Vault', detail: 'Important papers, kept safe.', to: '/how-it-works' },
];

export default function Home() {
  return <><Header activePage="home" /><main>
    <section className="hero page-width">
      <div className="hero-copy">
        <h1>A <span className="quiet-word">quiet</span> helper<br />for your health<br />and papers.</h1>
        <p className="hero-description">Reminders, document help and a voice<br className="desktop-break" /> diary for parents living at home.</p>
        <div className="hero-actions"><Link className="button button-large" to="/login">Log in</Link><Link className="button button-large button-outline" to="/signup">Sign up</Link></div>
      </div>
      <HeroIllustration />
    </section>

    <section className="feature-overview page-width" aria-label="What Saathi does">
      <div className="feature-heading"><span className="eyebrow">WHAT IT DOES</span><h2>Four things,<br />done gently.</h2></div>
      <div className="feature-list">
        {features.map(item => <Link className="feature-line" to={item.to} key={item.number}>
          <span className="feature-number">{item.number}</span><span className="feature-name">{item.title}</span><span className="feature-detail">{item.detail}</span><span className="feature-arrow" aria-hidden="true">→</span>
        </Link>)}
      </div>
    </section>

    <section className="how-teaser page-width">
      <div className="how-teaser-copy"><h2>How it works</h2><p>Four steps. Nothing to install.</p><Link to="/how-it-works" className="button button-outline teaser-button">See how it works</Link></div>
      <div className="teaser-steps">
        <div className="teaser-step"><span>1</span><p>Sign up</p></div>
        <div className="teaser-step"><span>2</span><p>Add reminders</p></div>
        <div className="teaser-step"><span>3</span><p>Upload a paper</p></div>
        <div className="teaser-step"><span>4</span><p>Record and save</p></div>
      </div>
    </section>
  </main><Footer /></>;
}
