import React from "react";
import { useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");

  function update(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setFeedback("");
  }
  function submit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = "Please enter your name.";
    if (!emailPattern.test(values.email.trim()))
      nextErrors.email = "Please enter a valid email address.";
    if (!values.message.trim()) nextErrors.message = "Please enter a message.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const first = Object.keys(nextErrors)[0];
      event.currentTarget.elements[first]?.focus();
      return;
    }
    setFeedback("Thank you. Your message has been validated.");
    setValues({ name: "", email: "", message: "" });
  }

  return (
    <>
      <Header activePage="contact" />
      <main className="page-width contact-main">
        <section className="contact-intro">
          <h1>Contact us</h1>
          <p>We are happy to help.</p>
          <div className="contact-details">
            <div>
              <h2>Email</h2>
              <a href="mailto:support@saathi.example">support@saathi.example</a>
            </div>
            <div>
              <h2>Phone</h2>
              <a href="tel:+97701XXXXXXX">+977-01-XXXXXXX</a>
            </div>
          </div>
        </section>
        <form className="contact-form" onSubmit={submit} noValidate>
          <div className={`form-field ${errors.name ? "has-error" : ""}`}>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              autoComplete="name"
              value={values.name}
              onChange={update}
            />
            <small className="field-error" aria-live="polite">
              {errors.name}
            </small>
          </div>
          <div className={`form-field ${errors.email ? "has-error" : ""}`}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Your email"
              autoComplete="email"
              value={values.email}
              onChange={update}
            />
            <small className="field-error" aria-live="polite">
              {errors.email}
            </small>
          </div>
          <div
            className={`form-field message-field ${errors.message ? "has-error" : ""}`}
          >
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Type here"
              value={values.message}
              onChange={update}
            />
            <small className="field-error" aria-live="polite">
              {errors.message}
            </small>
          </div>
          <button className="button send-button" type="submit">
            Send
          </button>
          <p className="form-feedback" role="status" aria-live="polite">
            {feedback}
          </p>
        </form>
      </main>
      <Footer />
    </>
  );
}
