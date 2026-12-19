import React from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

const steps = [
  {
    number: '01', title: 'Document summarizer', tag: 'Understand your documents',
    description: 'Upload a complex document, such as a medical report, prescription or bill. Saathi turns the important information into a simple, easy-to-understand summary in Nepali.',
    icon: <><path d="M7 3.8h7l4 4V20H7z"/><path d="M14 4v4h4M10 12h5M10 15h5"/></>,
  },
  {
    number: '02', title: 'Medicine and appointment reminders', tag: 'Keep track of important dates',
    description: 'Add a reminder for your medicine or an upcoming appointment. Saathi helps you keep track of the schedule and sends a notification when it is time.',
    icon: <><rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M8 3.5v4M16 3.5v4M4 10h16M8 14h3M8 17h6"/></>,
  },
  {
    number: '03', title: 'Voice journal', tag: 'Record your thoughts',
    description: 'Use the voice recorder to journal your thoughts and experiences. Record an entry whenever you want to capture something important, without needing to type.',
    icon: <><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M6 11v1a6 6 0 0 0 12 0v-1M12 18v3M9 21h6"/></>,
  },
  {
    number: '04', title: 'Document vault', tag: 'Keep important papers together',
    description: 'Store important documents in one place, so they are easier to organize and find when needed. Your personal vault is designed to keep these records safely together.',
    icon: <><path d="M3.5 7.5h7l2 2h8v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M3.5 7.5v-2a2 2 0 0 1 2-2h5l2 2h6a2 2 0 0 1 2 2v2"/></>,
  },
];

export default function HowItWorks() {
  return <><Header activePage="how"/><main className="how-main page-width">
    <section className="how-intro">
      <span className="eyebrow">A SIMPLE GUIDE TO SAATHI</span>
      <h1>How Saathi <span>works.</span></h1>
      <p>Four simple tools to help you organize your documents, reminders and personal records in one place.</p>
    </section>
    <section className="how-grid" aria-label="How each Saathi feature works">
      {steps.map(step => <article className="how-card" key={step.number}>
        <div className="how-card-top"><span className="how-icon" aria-hidden="true"><svg viewBox="0 0 24 24">{step.icon}</svg></span><span className="how-number">{step.number}</span></div>
        <span className="how-tag">{step.tag}</span>
        <h2>{step.title}</h2>
        <p>{step.description}</p>
      </article>)}
    </section>
  </main><Footer/></>;
}
