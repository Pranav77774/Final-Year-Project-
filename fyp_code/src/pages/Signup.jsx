import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mobilePattern = /^[0-9+\-\s]{7,15}$/;
const initialValues = {
  fullName: "",
  email: "",
  mobile: "",
  password: "",
  confirmPassword: "",
  familyName: "",
  familyContact: "",
};

export default function Signup() {
  const [values, setValues] = useState(initialValues);
  const [visible, setVisible] = useState({});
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
    const next = {};
    if (!values.fullName.trim()) next.fullName = "Enter your full name.";
    if (!emailPattern.test(values.email.trim()))
      next.email = "Enter a valid email address.";
    if (!mobilePattern.test(values.mobile.trim()))
      next.mobile = "Enter your mobile number.";
    if (values.password.length < 8)
      next.password = "Use at least 8 characters.";
    if (values.confirmPassword !== values.password || !values.confirmPassword)
      next.confirmPassword = "Passwords do not match.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setFeedback(
      "Your details are valid. Account creation will be connected when the backend is added.",
    );
  }
  const passwordField = (name, label, placeholder) => (
    <div className={`auth-field ${errors[name] ? "invalid" : ""}`} key={name}>
      <label htmlFor={name}>{label}</label>
      <div className="password-wrap">
        <input
          id={name}
          name={name}
          type={visible[name] ? "text" : "password"}
          autoComplete="new-password"
          placeholder={placeholder}
          value={values[name]}
          onChange={update}
        />
        <button
          className="password-toggle"
          type="button"
          aria-label={visible[name] ? "Hide password" : "Show password"}
          aria-pressed={!!visible[name]}
          onClick={() => setVisible((v) => ({ ...v, [name]: !v[name] }))}
        >
          ◉
        </button>
      </div>
      <small className="auth-error">{errors[name]}</small>
    </div>
  );

  return (
    <div className="auth-page signup-page">
      <Header auth activePage="signup" />
      <main className="auth-main signup-main">
        <section
          className="auth-card signup-card"
          aria-labelledby="signup-heading"
        >
          <h1 id="signup-heading">Create your account</h1>
          <form id="signupForm" onSubmit={submit} noValidate>
            <div className={`auth-field ${errors.fullName ? "invalid" : ""}`}>
              <label htmlFor="fullName">Your full name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="e.g. Sita Devi Sharma"
                value={values.fullName}
                onChange={update}
              />
              <small className="auth-error">{errors.fullName}</small>
            </div>
            <div className={`auth-field ${errors.email ? "invalid" : ""}`}>
              <label htmlFor="signupEmail">Email address</label>
              <input
                id="signupEmail"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="e.g. sita@email.com"
                value={values.email}
                onChange={update}
              />
              <small className="auth-error">{errors.email}</small>
            </div>
            <div className={`auth-field ${errors.mobile ? "invalid" : ""}`}>
              <label htmlFor="mobile">Mobile number</label>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                autoComplete="tel"
                placeholder="98XXXXXXXXX"
                value={values.mobile}
                onChange={update}
              />
              <small className="auth-hint">
                We use this to send SMS reminders.
              </small>
              <small className="auth-error">{errors.mobile}</small>
            </div>
            {passwordField(
              "password",
              "Choose a password",
              "At least 8 characters",
            )}
            {passwordField(
              "confirmPassword",
              "Type the password again",
              "Same password",
            )}
            <div className="family-section">
              <h2>Who should we tell if you miss something?</h2>
              <p>
                Optional. A son, daughter or friend gets an SMS or email if you
                miss a medicine or run low.
              </p>
            </div>
            <div className="auth-field">
              <label htmlFor="familyName">Family member's name</label>
              <input
                id="familyName"
                name="familyName"
                type="text"
                placeholder="e.g. Ramesh Sharma"
                value={values.familyName}
                onChange={update}
              />
              <small className="auth-error"></small>
            </div>
            <div className="auth-field">
              <label htmlFor="familyContact">
                Their mobile number or email
              </label>
              <input
                id="familyContact"
                name="familyContact"
                type="text"
                placeholder="e.g. 98XXXXXXXXX"
                value={values.familyContact}
                onChange={update}
              />
              <small className="auth-error"></small>
            </div>
            <button className="auth-submit" type="submit">
              Create My Account
            </button>
            <p className="auth-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </form>
          <p className="auth-bottom-link">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </section>
      </main>
    </div>
  );
}
