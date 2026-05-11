import { Link } from "react-router-dom";

const HIGHLIGHTS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 3h14l-1.5 9H6.5L5 3z" />
        <path d="M8 21h8" />
        <path d="M12 12v9" />
        <path d="M6.5 12a5.5 5.5 0 0 0 11 0" />
      </svg>
    ),
    title: "Craft Beer",
    body: "Brewed in-house in the heart of State College. From hoppy IPAs to smooth stouts, every pint is made with local ingredients and serious craft.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a7 7 0 0 1 7 7c0 4-3.5 8-7 11C8.5 17 5 13 5 9a7 7 0 0 1 7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
    title: "Farm Fresh Food",
    body: "Our menu celebrates Pennsylvania's best farms. Seasonal ingredients, scratch-made sauces, and hearty portions made to pair perfectly with your pint.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18V6l12-3v12" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="15" r="3" />
      </svg>
    ),
    title: "Live Events",
    body: "Trivia nights, live music, tap takeovers, and the legendary Mt. Nittany Challenge. There's always something happening at the taproom.",
  },
];

export default function Home() {
  return (
    <>
      <style>{`
        /* ── Hero ── */
        .hero {
          position: relative;
          height: calc(100vh - 68px);
          min-height: 540px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: #0e0900;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse at 60% 40%, rgba(201, 153, 58, 0.18) 0%, transparent 60%),
            radial-gradient(ellipse at 20% 80%, rgba(201, 153, 58, 0.08) 0%, transparent 50%),
            linear-gradient(160deg, #1a0f00 0%, #0a0500 55%, #1a0f00 100%);
        }

        /* Subtle grain texture overlay */
        .hero-bg::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
          opacity: 0.6;
          pointer-events: none;
        }

        .hero-content {
          position: relative;
          text-align: center;
          padding: 0 24px;
          max-width: 760px;
          animation: heroFadeIn 0.9s ease both;
        }
        @keyframes heroFadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .hero-eyebrow {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.7rem;
          font-weight: 300;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: #c9993a;
          margin-bottom: 20px;
        }

        .hero-title {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: clamp(2.4rem, 6vw, 4.2rem);
          line-height: 1.12;
          color: #f5e6c8;
          letter-spacing: -0.01em;
          margin-bottom: 28px;
        }
        .hero-title em {
          font-style: italic;
          color: #c9993a;
        }

        .hero-tagline {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: clamp(1rem, 2.2vw, 1.25rem);
          font-weight: 300;
          color: #c5b08a;
          letter-spacing: 0.04em;
          margin-bottom: 44px;
          line-height: 1.5;
        }

        .hero-ctas {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-primary {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          background: #c9993a;
          color: #1a0f00;
          padding: 14px 32px;
          border-radius: 4px;
          transition: background 0.18s, transform 0.15s, box-shadow 0.18s;
          box-shadow: 0 4px 20px rgba(201, 153, 58, 0.35);
          white-space: nowrap;
        }
        .btn-primary:hover {
          background: #e0b04a;
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(201, 153, 58, 0.45);
        }
        .btn-primary:active { transform: translateY(0); }

        .btn-secondary {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          background: transparent;
          color: #f5e6c8;
          padding: 13px 32px;
          border-radius: 4px;
          border: 1.5px solid rgba(197, 176, 138, 0.5);
          transition: border-color 0.18s, color 0.18s, transform 0.15s;
          white-space: nowrap;
        }
        .btn-secondary:hover {
          border-color: #c9993a;
          color: #c9993a;
          transform: translateY(-2px);
        }
        .btn-secondary:active { transform: translateY(0); }

        /* Scroll cue */
        .hero-scroll {
          position: absolute;
          bottom: 32px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          opacity: 0.45;
          animation: scrollBob 2s ease-in-out infinite;
        }
        @keyframes scrollBob {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50%       { transform: translateX(-50%) translateY(6px); }
        }
        .hero-scroll span {
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #c9993a;
          font-family: 'Source Serif 4', Georgia, serif;
        }
        .hero-scroll svg {
          width: 18px;
          height: 18px;
          color: #c9993a;
        }

        /* ── Highlights ── */
        .highlights {
          background: #fdf6e3;
          padding: 80px 32px;
        }

        .highlights-inner {
          max-width: 1080px;
          margin: 0 auto;
        }

        .highlights-header {
          text-align: center;
          margin-bottom: 60px;
        }
        .highlights-eyebrow {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.68rem;
          font-weight: 300;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #c9993a;
          margin-bottom: 12px;
        }
        .highlights-title {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          color: #1a0f00;
          letter-spacing: -0.01em;
        }

        .highlights-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }
        @media (max-width: 720px) {
          .highlights-grid { grid-template-columns: 1fr; gap: 24px; }
        }

        .highlight-card {
          background: #fff;
          border: 1px solid #e8d5b0;
          border-radius: 8px;
          padding: 40px 32px 36px;
          text-align: center;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .highlight-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 36px rgba(26, 15, 0, 0.1);
        }

        .highlight-icon {
          width: 52px;
          height: 52px;
          margin: 0 auto 20px;
          color: #c9993a;
        }
        .highlight-icon svg {
          width: 100%;
          height: 100%;
        }

        .highlight-title {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: 1.15rem;
          color: #1a0f00;
          margin-bottom: 12px;
          letter-spacing: 0.01em;
        }

        .highlight-body {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.88rem;
          font-weight: 300;
          color: #5a3e1b;
          line-height: 1.7;
        }

        /* Gold divider under card title */
        .highlight-title::after {
          content: '';
          display: block;
          width: 32px;
          height: 2px;
          background: #c9993a;
          margin: 10px auto 0;
          border-radius: 1px;
        }
      `}</style>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <p className="hero-eyebrow">Happy Valley Brewing Company &nbsp;·&nbsp; State College, PA</p>
          <h1 className="hero-title">
            Where Every Pint<br />Tells a <em>Story</em>.
          </h1>
          <p className="hero-tagline">Craft Beer. Real Food. Good Times.</p>
          <div className="hero-ctas">
            <Link to="/reservations" className="btn-primary">Make a Reservation</Link>
            <Link to="/menu" className="btn-secondary">View Menu</Link>
          </div>
        </div>
        <div className="hero-scroll">
          <span>Scroll</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </section>

      {/* ── Highlights ── */}
      <section className="highlights">
        <div className="highlights-inner">
          <div className="highlights-header">
            <p className="highlights-eyebrow">What We're About</p>
            <h2 className="highlights-title">More Than a Brewery</h2>
          </div>
          <div className="highlights-grid">
            {HIGHLIGHTS.map(({ icon, title, body }) => (
              <div className="highlight-card" key={title}>
                <div className="highlight-icon">{icon}</div>
                <h3 className="highlight-title">{title}</h3>
                <p className="highlight-body">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
