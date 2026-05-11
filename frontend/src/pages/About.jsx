import { Link } from "react-router-dom";

const VALUES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 3h14l-1.5 9H6.5L5 3z"/><path d="M8 21h8"/><path d="M12 12v9"/>
        <path d="M6.5 12a5.5 5.5 0 0 0 11 0"/>
      </svg>
    ),
    title: "Brewed with Intent",
    body: "Every batch we brew starts with a question: what story does this beer tell? From our flagship Blonde to seasonal small-batch releases, craft and quality come first.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a7 7 0 0 1 7 7c0 4-3.5 8-7 11C8.5 17 5 13 5 9a7 7 0 0 1 7-7z"/>
        <circle cx="12" cy="9" r="2.5"/>
      </svg>
    ),
    title: "Rooted in Pennsylvania",
    body: "State College is home — and we cook like it. Local farms, seasonal ingredients, and scratch kitchens. Real food made by real people who care about what's on your plate.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: "A Place for Everyone",
    body: "Whether it's date night, a family dinner, or a casual pint after the game — HVBC is your taproom. We welcome families, regulars, and first-timers with equal warmth.",
  },
];

const JOBS = [
  "Hosts",
  "Food Runners",
  "Servers",
  "Bartenders",
  "Line Cooks",
  "Assistant Kitchen Manager",
];

export default function About() {
  return (
    <>
      <style>{`
        .about-page { background: #fdf6e3; min-height: 100vh; }

        /* ── Hero ── */
        .about-hero {
          background: #1a0f00;
          padding: 72px 32px 68px;
          text-align: center;
          border-bottom: 2px solid #c9993a;
          position: relative;
          overflow: hidden;
        }
        .about-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 50% 120%, rgba(201,153,58,0.14) 0%, transparent 65%);
        }
        .about-hero-inner { position: relative; max-width: 680px; margin: 0 auto; }
        .about-eyebrow {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.68rem;
          font-weight: 300;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: #c9993a;
          margin-bottom: 16px;
        }
        .about-hero-title {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: clamp(2rem, 5vw, 3rem);
          color: #f5e6c8;
          letter-spacing: -0.01em;
          margin-bottom: 18px;
          line-height: 1.15;
        }
        .about-hero-body {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 1rem;
          font-weight: 300;
          color: #c5b08a;
          line-height: 1.75;
        }

        /* ── Sections ── */
        .about-body {
          max-width: 1000px;
          margin: 0 auto;
          padding: 72px 32px 80px;
          display: flex;
          flex-direction: column;
          gap: 72px;
        }

        /* Story */
        .about-story {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          align-items: center;
        }
        @media (max-width: 700px) {
          .about-story { grid-template-columns: 1fr; gap: 32px; }
        }
        .about-section-label {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.68rem;
          font-weight: 300;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: #c9993a;
          margin-bottom: 12px;
        }
        .about-section-title {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: clamp(1.5rem, 3vw, 2rem);
          color: #1a0f00;
          line-height: 1.2;
          margin-bottom: 20px;
        }
        .about-section-body {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.92rem;
          font-weight: 300;
          color: #3a2500;
          line-height: 1.8;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        /* Story graphic placeholder */
        .about-story-graphic {
          background: #1a0f00;
          border-radius: 8px;
          border: 1px solid #3a2500;
          aspect-ratio: 4/3;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 32px;
        }
        .about-story-graphic-icon {
          font-size: 3.5rem;
          opacity: 0.9;
        }
        .about-story-graphic-text {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: 1rem;
          color: #c9993a;
          text-align: center;
          letter-spacing: 0.04em;
        }
        .about-story-graphic-sub {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.7rem;
          font-weight: 300;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #7a6040;
          text-align: center;
        }

        /* Values */
        .about-values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media (max-width: 700px) {
          .about-values-grid { grid-template-columns: 1fr; }
        }
        .about-value-card {
          background: #fff;
          border: 1px solid #e8d5b0;
          border-radius: 8px;
          padding: 32px 28px;
          text-align: center;
          transition: transform 0.18s, box-shadow 0.18s;
        }
        .about-value-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 32px rgba(26,15,0,0.09);
        }
        .about-value-icon {
          width: 44px;
          height: 44px;
          color: #c9993a;
          margin: 0 auto 16px;
        }
        .about-value-icon svg { width: 100%; height: 100%; }
        .about-value-title {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: 1rem;
          color: #1a0f00;
          margin-bottom: 10px;
        }
        .about-value-body {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.83rem;
          font-weight: 300;
          color: #5a3e1b;
          line-height: 1.7;
        }

        /* Divider */
        .about-divider {
          width: 48px;
          height: 2px;
          background: #c9993a;
          border-radius: 1px;
          margin: 0 auto;
        }

        /* Family policy */
        .about-policy {
          background: #fff;
          border: 1px solid #e8d5b0;
          border-left: 4px solid #c9993a;
          border-radius: 6px;
          padding: 28px 32px;
          display: flex;
          gap: 20px;
          align-items: flex-start;
        }
        .about-policy-icon {
          font-size: 1.8rem;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .about-policy-title {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: 1rem;
          color: #1a0f00;
          margin-bottom: 8px;
        }
        .about-policy-body {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.86rem;
          font-weight: 300;
          color: #3a2500;
          line-height: 1.7;
        }

        /* MUG Club */
        .about-mug {
          background: #1a0f00;
          border-radius: 8px;
          padding: 44px 40px;
          text-align: center;
          border: 1px solid #3a2500;
        }
        .about-mug-title {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: clamp(1.4rem, 3vw, 1.8rem);
          color: #f5e6c8;
          margin-bottom: 14px;
        }
        .about-mug-body {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.9rem;
          font-weight: 300;
          color: #a07840;
          line-height: 1.75;
          max-width: 560px;
          margin: 0 auto 28px;
        }
        .about-mug-body a {
          color: #c9993a;
          text-decoration: none;
        }
        .about-mug-body a:hover { text-decoration: underline; }
        .btn-gold {
          display: inline-block;
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          background: #c9993a;
          color: #1a0f00;
          padding: 12px 28px;
          border-radius: 4px;
          transition: background 0.18s, transform 0.15s;
        }
        .btn-gold:hover { background: #e0b04a; transform: translateY(-1px); }

        /* Hiring */
        .about-hiring {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          align-items: start;
        }
        @media (max-width: 700px) {
          .about-hiring { grid-template-columns: 1fr; gap: 28px; }
          .about-body { padding: 48px 20px 60px; }
          .about-hero { padding: 48px 20px 44px; }
          .about-mug { padding: 36px 24px; }
          .about-policy { padding: 22px 22px; }
        }
        .about-jobs-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 20px;
        }
        .about-job-pill {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.78rem;
          font-weight: 600;
          color: #7a5c20;
          background: #fff;
          border: 1px solid #c9993a;
          border-radius: 20px;
          padding: 5px 14px;
        }
        .about-hiring-cta {
          display: inline-block;
          margin-top: 20px;
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #c9993a;
          text-decoration: none;
          border: 1px solid #c9993a;
          padding: 10px 22px;
          border-radius: 4px;
          transition: background 0.15s, color 0.15s;
        }
        .about-hiring-cta:hover { background: #c9993a; color: #1a0f00; }
      `}</style>

      <div className="about-page">
        {/* Hero */}
        <div className="about-hero">
          <div className="about-hero-inner">
            <p className="about-eyebrow">Our Story</p>
            <h1 className="about-hero-title">Born in Happy Valley,<br />Brewed with Heart.</h1>
            <p className="about-hero-body">
              Happy Valley Brewing Company is State College's taproom — a place where craft beer meets
              honest food, and every visit feels like you've come home.
            </p>
          </div>
        </div>

        <div className="about-body">

          {/* Story */}
          <div className="about-story">
            <div>
              <p className="about-section-label">Who We Are</p>
              <h2 className="about-section-title">Craft Beer &amp; Real Food, Under One Roof</h2>
              <div className="about-section-body">
                <p>
                  Happy Valley Brewing Company opened its doors in State College, PA with a simple mission:
                  brew exceptional beer, cook food worth talking about, and build a gathering place the community
                  could call its own.
                </p>
                <p>
                  From our house-brewed Blonde and rotating IPA to slow-braised short ribs and
                  scratch-made pizzas, everything we do is rooted in quality. We source from local Pennsylvania
                  farms whenever possible and believe a great meal starts long before it hits your table.
                </p>
                <p>
                  Find us at 137 Elmwood Street — the taproom is always pouring, the kitchen is always cooking,
                  and there's always a seat for you.
                </p>
              </div>
            </div>
            <div className="about-story-graphic">
              <span className="about-story-graphic-icon">🍺</span>
              <span className="about-story-graphic-text">Happy Valley<br />Brewing Co.</span>
              <span className="about-story-graphic-sub">Est. State College, PA</span>
            </div>
          </div>

          {/* Values */}
          <div>
            <p className="about-section-label" style={{textAlign:"center",marginBottom:"8px"}}>What Drives Us</p>
            <h2 className="about-section-title" style={{textAlign:"center",marginBottom:"32px"}}>Our Commitments</h2>
            <div className="about-values-grid">
              {VALUES.map(({ icon, title, body }) => (
                <div className="about-value-card" key={title}>
                  <div className="about-value-icon">{icon}</div>
                  <h3 className="about-value-title">{title}</h3>
                  <p className="about-value-body">{body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="about-divider" />

          {/* Family policy */}
          <div className="about-policy">
            <span className="about-policy-icon">👨‍👩‍👧‍👦</span>
            <div>
              <h3 className="about-policy-title">Families Welcome</h3>
              <p className="about-policy-body">
                HVBC is a family-friendly taproom and we love seeing the whole crew. For everyone's safety and comfort,
                children under 18 must remain <strong>seated at the table</strong> at all times. We have kids' menu
                options, plenty of room, and staff who genuinely enjoy having little ones here.
              </p>
            </div>
          </div>

          {/* MUG Club */}
          <div className="about-mug">
            <h2 className="about-mug-title">Mug &amp; Friends of Happy Valley Club</h2>
            <p className="about-mug-body">
              Our members program rewards the regulars. Mug Club and Friends of Happy Valley members receive
              exclusive access to ticketed events like Crust &amp; Craft, member pricing, year-round discounts,
              and perks behind the bar. Ask your bartender how to join, or visit{" "}
              <a href="https://www.happyvalleybeer.com" target="_blank" rel="noopener noreferrer">
                happyvalleybeer.com
              </a>.
              Gift cards are also available — perfect for the craft beer lover in your life.
            </p>
            <a href="https://www.happyvalleybeer.com" target="_blank" rel="noopener noreferrer" className="btn-gold">
              Learn More
            </a>
          </div>

          {/* Hiring */}
          <div className="about-hiring">
            <div>
              <p className="about-section-label">Careers</p>
              <h2 className="about-section-title">We're Hiring</h2>
              <div className="about-section-body">
                <p>
                  HVBC is growing and we're looking for people who care — about food, about beer, and about
                  creating a great experience for every guest. We're currently hiring for all front- and back-of-house
                  positions.
                </p>
                <p>
                  The Assistant Kitchen Manager role requires prior management experience. All other positions
                  are open to motivated applicants with the right attitude.
                </p>
              </div>
              <a
                href="https://www.happyvalleybeer.com"
                target="_blank"
                rel="noopener noreferrer"
                className="about-hiring-cta"
              >
                Apply at happyvalleybeer.com
              </a>
            </div>
            <div>
              <p className="about-section-label" style={{marginTop:"4px"}}>Open Positions</p>
              <div className="about-jobs-list">
                {JOBS.map((j) => (
                  <span className="about-job-pill" key={j}>{j}</span>
                ))}
              </div>
              <p style={{
                fontFamily:"'Source Serif 4',Georgia,serif",
                fontSize:"0.78rem",
                fontWeight:300,
                color:"#9a7a50",
                marginTop:"16px",
                fontStyle:"italic"
              }}>
                You can also leave your info with any server or bartender at the taproom.
              </p>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
