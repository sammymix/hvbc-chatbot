import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, NavLink, Link, useLocation } from "react-router-dom";
import Chatbot from "./components/Chatbot";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Events from "./pages/Events";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Reservations from "./pages/Reservations";
import Gallery from "./pages/Gallery";

const NAV_LINKS = [
  { to: "/",            label: "Home" },
  { to: "/menu",        label: "Menu" },
  { to: "/events",      label: "Events" },
  { to: "/about",       label: "About" },
  { to: "/gallery",     label: "Gallery" },
  { to: "/reservations",label: "Reservations" },
  { to: "/contact",     label: "Contact" },
];

// ── Root — BrowserRouter must wrap everything that uses routing hooks ─────────
export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

// ── AppContent — can use useLocation because it lives inside BrowserRouter ────
function AppContent() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu and scroll to top on every route change
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Source+Serif+4:wght@300;400;600&display=swap');

        :root {
          --color-dark:  #1a0f00;
          --color-gold:  #c9993a;
          --color-bg:    #fdf6e3;
          --nav-height:  68px;
          --font-heading: 'Playfair Display', serif;
          --font-body:    'Source Serif 4', Georgia, serif;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          font-family: var(--font-body);
          background: var(--color-bg);
          min-height: 100vh;
        }

        /* ── Sticky-footer layout ──────────────────────────────────── */
        .site-wrapper {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          padding-top: var(--nav-height);
        }
        .page-content { flex: 1; }

        /* ── Nav bar ───────────────────────────────────────────────── */
        .nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          height: var(--nav-height);
          background: var(--color-dark);
          border-bottom: 2px solid var(--color-gold);
          display: flex;
          align-items: center;
          padding: 0 32px;
          z-index: 900;
          gap: 16px;
        }

        .nav-logo {
          display: flex;
          flex-direction: column;
          text-decoration: none;
          line-height: 1;
          flex-shrink: 0;
        }
        .nav-logo-top {
          font-family: var(--font-heading);
          font-weight: 900;
          font-size: 1.15rem;
          color: var(--color-gold);
          letter-spacing: 0.04em;
          white-space: nowrap;
        }
        .nav-logo-sub {
          font-family: var(--font-body);
          font-size: 0.6rem;
          font-weight: 300;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #a07840;
          margin-top: 3px;
          white-space: nowrap;
        }

        /* Desktop links */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 2px;
          list-style: none;
          margin-left: auto;
        }
        .nav-links a {
          font-family: var(--font-body);
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          color: #b09a72;
          text-decoration: none;
          padding: 6px 13px;
          border-radius: 4px;
          position: relative;
          transition: color 0.15s;
          white-space: nowrap;
        }
        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 13px; right: 13px;
          height: 2px;
          background: var(--color-gold);
          border-radius: 1px;
          transform: scaleX(0);
          transition: transform 0.18s ease;
        }
        .nav-links a:hover { color: #f5e6c8; }
        .nav-links a:hover::after { transform: scaleX(0.5); }
        .nav-links a.active { color: var(--color-gold); }
        .nav-links a.active::after { transform: scaleX(1); }

        /* Hamburger button */
        .nav-hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px 4px;
          margin-left: auto;
          flex-shrink: 0;
        }
        .nav-hamburger-line {
          display: block;
          width: 22px;
          height: 2px;
          background: var(--color-gold);
          border-radius: 1px;
          transition: transform 0.22s ease, opacity 0.22s ease;
          transform-origin: center;
        }
        .nav-hamburger.open .nav-hamburger-line:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
        }
        .nav-hamburger.open .nav-hamburger-line:nth-child(2) {
          opacity: 0;
          transform: scaleX(0);
        }
        .nav-hamburger.open .nav-hamburger-line:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
        }

        /* Mobile menu drawer */
        .nav-mobile-backdrop {
          position: fixed;
          inset: 0;
          top: var(--nav-height);
          background: rgba(10,5,0,0.55);
          z-index: 850;
          animation: mobileBackdropIn 0.18s ease;
        }
        @keyframes mobileBackdropIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .nav-mobile {
          position: fixed;
          top: var(--nav-height);
          left: 0; right: 0;
          background: var(--color-dark);
          border-bottom: 2px solid var(--color-gold);
          z-index: 860;
          padding: 8px 0 16px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.45);
          animation: mobileMenuIn 0.2s cubic-bezier(0.22,1,0.36,1);
        }
        @keyframes mobileMenuIn {
          from { opacity: 0; transform: translateY(-12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .nav-mobile a {
          display: block;
          font-family: var(--font-body);
          font-size: 0.92rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #b09a72;
          text-decoration: none;
          padding: 13px 32px;
          border-left: 3px solid transparent;
          transition: color 0.14s, background 0.14s, border-color 0.14s;
        }
        .nav-mobile a:hover {
          color: #f5e6c8;
          background: rgba(201,153,58,0.06);
        }
        .nav-mobile a.active {
          color: var(--color-gold);
          border-left-color: var(--color-gold);
          background: rgba(201,153,58,0.08);
        }

        /* ── Footer ────────────────────────────────────────────────── */
        .site-footer {
          background: var(--color-dark);
          border-top: 2px solid var(--color-gold);
          color: #f5e6c8;
        }

        .footer-inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 52px 32px 40px;
          display: grid;
          grid-template-columns: 1.6fr 1fr 1fr;
          gap: 48px;
        }

        /* Brand column */
        .footer-logo {
          font-family: var(--font-heading);
          font-weight: 900;
          font-size: 1.25rem;
          color: var(--color-gold);
          letter-spacing: 0.03em;
          line-height: 1.15;
          margin-bottom: 10px;
        }
        .footer-tagline {
          font-family: var(--font-body);
          font-size: 0.8rem;
          font-weight: 300;
          font-style: italic;
          color: #a07840;
          letter-spacing: 0.04em;
          margin-bottom: 18px;
        }
        .footer-address {
          font-family: var(--font-body);
          font-size: 0.83rem;
          font-weight: 300;
          color: #c5b08a;
          line-height: 1.7;
          font-style: normal;
          margin-bottom: 8px;
        }
        .footer-phone {
          font-family: var(--font-body);
          font-size: 0.83rem;
          font-weight: 600;
          color: var(--color-gold);
          text-decoration: none;
          letter-spacing: 0.02em;
          transition: color 0.14s;
        }
        .footer-phone:hover { color: #e0b04a; }

        /* Nav + social columns */
        .footer-col-title {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 0.8rem;
          color: #f5e6c8;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-bottom: 16px;
          padding-bottom: 8px;
          border-bottom: 1px solid #3a2500;
        }
        .footer-nav {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .footer-nav a {
          font-family: var(--font-body);
          font-size: 0.83rem;
          font-weight: 300;
          color: #b09a72;
          text-decoration: none;
          padding: 4px 0;
          display: block;
          transition: color 0.14s;
        }
        .footer-nav a:hover { color: var(--color-gold); }

        .footer-socials {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-social-link {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-body);
          font-size: 0.83rem;
          font-weight: 300;
          color: #b09a72;
          text-decoration: none;
          transition: color 0.14s;
        }
        .footer-social-link:hover { color: var(--color-gold); }
        .footer-social-link svg {
          width: 15px; height: 15px;
          color: var(--color-gold);
          flex-shrink: 0;
        }

        /* Bottom bar */
        .footer-bar {
          border-top: 1px solid #2a1800;
          padding: 16px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          max-width: 100%;
        }
        .footer-bar-copy {
          font-family: var(--font-body);
          font-size: 0.72rem;
          font-weight: 300;
          color: #6a5030;
          letter-spacing: 0.04em;
        }
        .footer-bar-back {
          font-family: var(--font-body);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #6a5030;
          text-decoration: none;
          transition: color 0.14s;
          /* keep right-side padding so chatbot launcher doesn't cover it */
          padding-right: 80px;
        }
        .footer-bar-back:hover { color: var(--color-gold); }

        /* ── Responsive ────────────────────────────────────────────── */
        @media (max-width: 900px) {
          .nav-links     { display: none; }
          .nav-hamburger { display: flex; }
          .nav           { padding: 0 20px; }
        }

        @media (max-width: 720px) {
          .footer-inner {
            grid-template-columns: 1fr;
            gap: 36px;
            padding: 40px 24px 32px;
          }
          .footer-bar { padding: 14px 24px; }
          .footer-bar-back { padding-right: 0; }
        }
      `}</style>

      {/* ── Nav ── */}
      <nav className="nav">
        <NavLink to="/" className="nav-logo">
          <span className="nav-logo-top">Happy Valley Brewing Co.</span>
          <span className="nav-logo-sub">State College, PA</span>
        </NavLink>

        {/* Desktop links */}
        <ul className="nav-links">
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) => isActive ? "active" : undefined}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Hamburger — visible only on mobile */}
        <button
          className={`nav-hamburger${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span className="nav-hamburger-line" />
          <span className="nav-hamburger-line" />
          <span className="nav-hamburger-line" />
        </button>
      </nav>

      {/* ── Mobile menu ── */}
      {menuOpen && (
        <>
          <div className="nav-mobile" role="navigation" aria-label="Mobile navigation">
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) => isActive ? "active" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </div>
          <div
            className="nav-mobile-backdrop"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
        </>
      )}

      {/* ── Page content + footer in flex-column wrapper ── */}
      <div className="site-wrapper">
        <main className="page-content">
          <Routes>
            <Route path="/"             element={<Home />} />
            <Route path="/menu"         element={<Menu />} />
            <Route path="/events"       element={<Events />} />
            <Route path="/about"        element={<About />} />
            <Route path="/contact"      element={<Contact />} />
            <Route path="/reservations" element={<Reservations />} />
            <Route path="/gallery"      element={<Gallery />} />
          </Routes>
        </main>

        <Footer />
      </div>

      {/* Chatbot floats above everything */}
      <Chatbot />
    </>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">

        {/* Brand + contact */}
        <div>
          <h2 className="footer-logo">Happy Valley<br />Brewing Co.</h2>
          <p className="footer-tagline">Craft Beer. Real Food. Good Times.</p>
          <address className="footer-address">
            137 Elmwood Street<br />
            State College, PA 16801
          </address>
          <a href="tel:8142344406" className="footer-phone">814-234-4406</a>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="footer-col-title">Navigate</h3>
          <ul className="footer-nav">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social + web */}
        <div>
          <h3 className="footer-col-title">Follow Us</h3>
          <div className="footer-socials">
            <a
              href="https://www.instagram.com/happyvalleybrewing"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
              @happyvalleybrewing
            </a>
            <a
              href="https://www.facebook.com/happyvalleybeer"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
              /happyvalleybeer
            </a>
            <a
              href="https://www.happyvalleybeer.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
              happyvalleybeer.com
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bar">
        <span className="footer-bar-copy">
          © 2026 Happy Valley Brewing Company · State College, PA · All rights reserved.
        </span>
        <a href="#top" className="footer-bar-back" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          ↑ Back to top
        </a>
      </div>
    </footer>
  );
}
