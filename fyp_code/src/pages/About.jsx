import React from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

export default function About() {
  return (
    <>
      <Header activePage="about" />
      <main className="page-width about-main">
        <section className="about-intro">
          <div className="about-copy">
            <h1>About Saathi</h1>
            <p>
              Many parents live alone while their
              <br className="desktop-break" /> children are far away. Saathi
              helps them
              <br className="desktop-break" /> look after their health and
              papers, simply
              <br className="desktop-break" /> and privately.
            </p>
          </div>
          <div
            className="about-image-placeholder"
            role="img"
            aria-label="Placeholder for a photo or illustration"
          >
            Photo or illustration
          </div>
        </section>
        <section className="values-grid" aria-label="Saathi values">
          <article>
            <h2>Simple</h2>
            <p>Large text and clear steps.</p>
          </article>
          <article>
            <h2>Private</h2>
            <p>
              Only you can open your
              <br />
              papers.
            </p>
          </article>
          <article>
            <h2>Honest</h2>
            <p>Not medical advice.</p>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}
