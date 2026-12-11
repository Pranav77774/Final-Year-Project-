import React from "react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M3.5 10.5 12 3.8l8.5 6.7v9a1.5 1.5 0 0 1-1.5 1.5h-14a1.5 1.5 0 0 1-1.5-1.5z" />
        <path d="M9 21v-7h6v7M8 10.5h.01M16 10.5h.01" />
      </svg>
    </span>
  );
}

export default function Header({ activePage, auth = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { to: "/", label: auth ? "Home" : "Home", key: "home" },
    { to: "/about", label: auth ? "About" : "About", key: "about" },
    { to: "/contact", label: auth ? "Contact" : "Contact", key: "contact" },
  ];

  if (auth) {
    return (
      <header className="auth-header">
        <Link className="auth-brand" to="/" aria-label="Saathi home">
          <BrandMark />
          <span>Saathi</span>
        </Link>
        <nav className="auth-nav" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink key={link.key} to={link.to}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="auth-nav-actions">
          <NavLink
            className={`auth-nav-login ${activePage === "login" ? "current" : ""}`}
            to="/login"
          >
            Log In
          </NavLink>
          <NavLink
            className={`auth-nav-signup ${activePage === "signup" ? "current" : ""}`}
            to="/signup"
          >
            Sign Up
          </NavLink>
        </div>
      </header>
    );
  }

  return (
    <header className="site-header">
      <Link className="brand" to="/">
        Saathi
      </Link>
      <button
        className="menu-toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      <nav
        className={`main-nav ${menuOpen ? "open" : ""}`}
        aria-label="Main navigation"
      >
        {links.map((link) => (
          <NavLink
            key={link.key}
            to={link.to}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="header-actions">
        <Link className="login-link" to="/login">
          Log in
        </Link>
        <Link className="button button-small" to="/signup">
          Sign up
        </Link>
      </div>
    </header>
  );
}
