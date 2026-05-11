const TOAST_URL =
  "https://tables.toasttab.com/restaurants/6d5fbda7-7e07-480b-822a-69591ad0573f/findTime";
const ORDER_URL =
  "https://order.toasttab.com/online/happy-valley-brewing-company";

const PERKS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    label: "Guaranteed seating",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    label: "Skip the wait",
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
    label: "Perfect for groups",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    label: "Special occasions welcome",
  },
];

export default function Reservations() {
  return (
    <>
      <style>{`
        .res-page { background: #fdf6e3; min-height: 100vh; }

        /* ── Page header ── */
        .res-hero {
          background: #1a0f00;
          padding: 56px 32px 52px;
          text-align: center;
          border-bottom: 2px solid #c9993a;
          position: relative;
          overflow: hidden;
        }
        .res-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            45deg, transparent, transparent 18px,
            rgba(201,153,58,0.03) 18px, rgba(201,153,58,0.03) 36px
          );
        }
        .res-hero-inner { position: relative; }
        .res-eyebrow {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.68rem;
          font-weight: 300;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: #c9993a;
          margin-bottom: 12px;
        }
        .res-page-title {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: clamp(2rem, 5vw, 3rem);
          color: #f5e6c8;
          letter-spacing: -0.01em;
          margin-bottom: 14px;
        }
        .res-page-sub {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.9rem;
          font-weight: 300;
          color: #a07840;
        }

        /* ── Perks strip ── */
        .res-perks {
          background: #fff;
          border-bottom: 1px solid #e8d5b0;
          padding: 20px 32px;
          display: flex;
          justify-content: center;
          gap: 40px;
          flex-wrap: wrap;
        }
        .res-perk {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.8rem;
          font-weight: 600;
          color: #3a2500;
        }
        .res-perk svg {
          width: 16px;
          height: 16px;
          color: #c9993a;
          flex-shrink: 0;
        }

        /* ── Body ── */
        .res-body {
          max-width: 900px;
          margin: 0 auto;
          padding: 52px 32px 80px;
          display: flex;
          flex-direction: column;
          gap: 36px;
        }

        /* ── Iframe card ── */
        .res-iframe-card {
          background: #fff;
          border: 1px solid #e8d5b0;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 24px rgba(26,15,0,0.07);
        }
        .res-iframe-header {
          background: #1a0f00;
          padding: 14px 22px;
          border-bottom: 2px solid #c9993a;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .res-iframe-header svg {
          width: 15px; height: 15px;
          color: #c9993a;
          flex-shrink: 0;
        }
        .res-iframe-header span {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: 0.92rem;
          color: #f5e6c8;
        }
        .res-iframe-card iframe {
          display: block;
          width: 100%;
          height: 600px;
          border: none;
        }

        /* ── Order online card ── */
        .res-order-card {
          background: #1a0f00;
          border: 1px solid #3a2500;
          border-radius: 8px;
          padding: 32px 36px;
          display: flex;
          align-items: center;
          gap: 24px;
          flex-wrap: wrap;
        }
        .res-order-icon { font-size: 2rem; flex-shrink: 0; }
        .res-order-text h3 {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: 1.05rem;
          color: #f5e6c8;
          margin-bottom: 6px;
        }
        .res-order-text p {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.83rem;
          font-weight: 300;
          color: #a07840;
          line-height: 1.6;
        }
        .res-order-btn {
          margin-left: auto;
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          text-decoration: none;
          background: #c9993a;
          color: #1a0f00;
          padding: 11px 24px;
          border-radius: 4px;
          white-space: nowrap;
          transition: background 0.15s;
          flex-shrink: 0;
        }
        .res-order-btn:hover { background: #e0b04a; }

        /* ── Note ── */
        .res-note {
          background: #fff;
          border: 1px solid #e8d5b0;
          border-left: 4px solid #c9993a;
          border-radius: 6px;
          padding: 18px 24px;
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.84rem;
          font-weight: 300;
          color: #5a3e1b;
          line-height: 1.7;
        }
        .res-note strong {
          font-weight: 600;
          color: #1a0f00;
        }
        .res-note a {
          color: #c9993a;
          text-decoration: none;
        }
        .res-note a:hover { text-decoration: underline; }

        @media (max-width: 600px) {
          .res-body { padding: 36px 20px 60px; }
          .res-hero { padding: 40px 20px 36px; }
          .res-perks { gap: 16px; padding: 16px 20px; }
          .res-order-card { flex-direction: column; align-items: flex-start; padding: 24px 22px; }
          .res-order-btn { margin-left: 0; }
          .res-iframe-card iframe { height: 520px; }
        }
      `}</style>

      <div className="res-page">
        <div className="res-hero">
          <div className="res-hero-inner">
            <p className="res-eyebrow">Happy Valley Brewing Company</p>
            <h1 className="res-page-title">Reservations</h1>
            <p className="res-page-sub">Book your table online — quick, easy, no phone tag</p>
          </div>
        </div>

        <div className="res-perks">
          {PERKS.map(({ icon, label }) => (
            <div className="res-perk" key={label}>
              {icon}
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="res-body">
          <div className="res-iframe-card">
            <div className="res-iframe-header">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span>Reserve a Table</span>
            </div>
            <iframe
              src={TOAST_URL}
              title="Reserve a table at Happy Valley Brewing Company"
              loading="lazy"
            />
          </div>

          <div className="res-order-card">
            <span className="res-order-icon">🍺</span>
            <div className="res-order-text">
              <h3>Prefer to order ahead?</h3>
              <p>
                Skip the wait entirely — place your order online through Toast and pick it up
                or have it ready when you arrive.
              </p>
            </div>
            <a href={ORDER_URL} target="_blank" rel="noopener noreferrer" className="res-order-btn">
              Order Online
            </a>
          </div>

          <p className="res-note">
            <strong>Walk-ins always welcome.</strong> Reservations guarantee your spot, especially on
            Thursday–Sunday evenings and during events. For large parties or special occasions, call us
            directly at <a href="tel:8142344406">814-234-4406</a> and we'll make it work.
            Gift cards are also available at{" "}
            <a href="https://www.happyvalleybeer.com" target="_blank" rel="noopener noreferrer">
              happyvalleybeer.com
            </a>.
          </p>
        </div>
      </div>
    </>
  );
}
