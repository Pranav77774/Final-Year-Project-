import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

export default function Home() {
  return (
    <>
      <Header activePage="home" />
      <main>
        <section className="hero page-width">
          <div className="hero-copy">
            <h1>
              Your health and papers,
              <br />
              <span>in one calm place.</span>
            </h1>
            <p className="hero-description">
              Reminders, document help and a voice
              <br className="desktop-break" /> diary, made simple.
            </p>
            <div className="hero-actions">
              <Link className="button button-large" to="/login">
                Log in
              </Link>
              <Link className="button button-large button-outline" to="/signup">
                Sign up
              </Link>
            </div>
          </div>
          <div
            className="preview-frame"
            aria-label="Preview of the Saathi daily reminders"
          >
            <div className="preview-card">
              <h2>Today</h2>
              <div className="reminder-row">
                <time>8:00</time>
                <span>Blood pressure tablet</span>
              </div>
              <div className="reminder-row">
                <time>1:00</time>
                <span>Vitamin D</span>
              </div>
              <div className="reminder-row">
                <time>6:00</time>
                <span>Calcium tablet</span>
              </div>
            </div>
          </div>
        </section>
        <section className="features page-width" aria-label="Saathi features">
          <article className="feature-item">
            <h2>Reminders</h2>
            <p>
              Never miss a medicine
              <br />
              or visit.
            </p>
          </article>
          <article className="feature-item">
            <h2>Documents</h2>
            <p>
              Understand papers in
              <br />
              Nepali.
            </p>
          </article>
          <article className="feature-item">
            <h2>Diary</h2>
            <p>
              Speak instead of
              <br />
              typing.
            </p>
          </article>
          <article className="feature-item">
            <h2>Vault</h2>
            <p>
              Keep important papers
              <br />
              safe.
            </p>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}
