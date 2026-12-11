import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";

export default function Login() {
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");

  function submit(event) {
    event.preventDefault();
    const next = {};
    if (!identity.trim()) next.identity = "Enter your email or mobile number.";
    if (!password.trim()) next.password = "Enter your password.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setFeedback(
      "Your details are ready. Login will be connected when the backend is added.",
    );
  }
  return (
    <div className="auth-page">
      <Header auth activePage="login" />
      <main className="auth-main">
        <section
          className="auth-card login-card"
          aria-labelledby="login-heading"
        >
          <h1 id="login-heading">Welcome back</h1>
          <form id="loginForm" onSubmit={submit} noValidate>
            <div className={`auth-field ${errors.identity ? "invalid" : ""}`}>
              <label htmlFor="loginIdentity">Email or mobile number</label>
              <input
                id="loginIdentity"
                name="identity"
                type="text"
                autoComplete="username"
                placeholder="e.g. sita@email.com"
                value={identity}
                onChange={(e) => {
                  setIdentity(e.target.value);
                  setErrors((v) => ({ ...v, identity: "" }));
                  setFeedback("");
                }}
              />
              <small className="auth-error">{errors.identity}</small>
            </div>
            <div className={`auth-field ${errors.password ? "invalid" : ""}`}>
              <label htmlFor="loginPassword">Password</label>
              <div className="password-wrap">
                <input
                  id="loginPassword"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors((v) => ({ ...v, password: "" }));
                    setFeedback("");
                  }}
                />
                <button
                  className="password-toggle"
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  ◉
                </button>
              </div>
              <small className="auth-error">{errors.password}</small>
            </div>
            <a
              className="forgot-link"
              href="#forgot"
              onClick={(e) => {
                e.preventDefault();
                setFeedback(
                  "Password recovery will be available after backend integration.",
                );
              }}
            >
              Forgot your password?
            </a>
            <button className="auth-submit" type="submit">
              Log In
            </button>
            <p className="auth-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          </form>
          <div className="auth-divider"></div>
          <p className="auth-switch-label">New to Saathi?</p>
          <Link className="auth-secondary" to="/signup">
            Create a new account
          </Link>
        </section>
      </main>
    </div>
  );
}
